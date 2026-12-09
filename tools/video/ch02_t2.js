/* Chapter 2, topic 2 summary video: "Kepler's laws: the motion along the orbit" / "חוקי קפלר: התנועה לאורך המסלול", in English
   and Hebrew. Storyboard: plan.md section 5.3. Timeline: courses/apollo/chapters/02-orbital-elements/videos/t2/timeline.<lang>.json.
   Drawn with core.js, ch01_kit.js and ch02_kit.js. Every time is a row start S(), a cue() or a row end: no absolute seconds.
   The followed satellite always moves with the true timing (equal steps of the mean anomaly, kepE); where it must be at a
   perigee or an apogee on a word, the mean anomaly runs piecewise-linearly between anchors (mAnchors), never off the ellipse.
   A: the bare ellipse and the timeline of the three laws (left half, running right to left).
   B, C: the Molniya ellipse to scale (a = 360 px, the Earth at the right focus, perigee to the right, counter-clockwise).
   D: the third law: nested orbits, three examples, the race of a circle and an ellipse with the same a.
   E: three takeaways, then the sheet that lifts into space (topic 3).
   The coordinates are the Hebrew layout's. In English the column is on the right: reading-order layouts are mirrored with MX()
   (the timeline of A runs left to right, the bars of c2 grow to the right), and each picture is moved whole (dxA(), dxM(),
   dxN(), dxR()), never flipped. Every string on screen is English in the code, through T(); the Hebrew is in DICT below. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 2 · TOPIC 2 · SUMMARY': 'פרק 2 · נושא 2 · סיכום', "Kepler's laws: the motion along the orbit": 'חוקי קפלר: התנועה לאורך המסלול',
  'Where is the satellite fast, where is it slow, and how long does a lap take?': 'איפה הלוויין מהיר, איפה הוא איטי, וכמה זמן נמשכת הקפה?',
  'Johannes Kepler': 'יוהנס קפלר', 'Newton': 'ניוטון', 'law 1': 'חוק 1', 'law 2': 'חוק 2', 'law 3': 'חוק 3', 'the planets': 'כוכבי הלכת',
  'law of gravity': 'חוק הכבידה', 'already met': 'כבר פגשנו', 'minutes': 'דקות', 'hours': 'שעות', '12 equal time intervals': '12 פרקי זמן שווים',
  "Kepler's second law": 'החוק השני של קפלר', 'equal areas in equal times': 'שטחים שווים בזמנים שווים', 'the same area': 'אותו שטח',
  'fast': 'מהיר', 'slow': 'איטי', 'on a circle: the same speed': 'במעגל: אותה מהירות', 'at perigee': 'בפריגיאה', 'at apogee': 'באפוגיאה',
  'h since perigee': 'שעות מהפריגיאה', 'near the Earth: minutes': 'ליד כדור הארץ: דקות', 'near apogee: hours': 'ליד האפוגיאה: שעות',
  '× 6.7': 'פי 6.7', 'speed (km/s)': 'מהירות (ק״מ/ש׳)', "distance from the Earth's center (km)": 'מרחק ממרכז כדור הארץ (ק״מ)',
  'one lap: 12 hours': 'הקפה אחת: 12 שעות', 'almost 9 hours above 20,000 km': 'כמעט 9 שעות מעל 20,000 ק״מ', 'period': 'זמן המחזור',
  'the third law': 'החוק השלישי', 'space station': 'תחנת החלל', '93 min': '93 דקות', 'GPS satellites': 'לווייני GPS', 'almost 12 hours': 'כמעט 12 שעות',
  'an orbit almost 4 times larger': 'מסלול גדול כמעט פי 4', 'the Moon': 'הירח', 'about 27 days': 'כ-27 ימים',
  'same semi-major axis': 'אותו חצי ציר ראשי', 'circle': 'מעגל', 'elongated ellipse': 'אליפסה מוארכת', 'one lap': 'הקפה אחת', 'ahead': 'מקדים',
  'behind': 'מפגר', 'semi-major axis': 'חצי הציר הראשי', 'mass': 'מסה',
  'The second law: equal areas in equal times': 'החוק השני: שטחים שווים בזמנים שווים', 'fast at perigee, slow at apogee': 'מהיר בפריגיאה, איטי באפוגיאה',
  'The third law: a larger orbit takes longer': 'החוק השלישי: מסלול גדול יותר נמשך יותר זמן',
  'the period squared grows like the semi-major axis cubed': 'זמן המחזור בריבוע גדל כמו חצי הציר הראשי בשלישית',
  'The period depends only on the semi-major axis': 'זמן המחזור תלוי רק בחצי הציר הראשי', 'same size, same time, whatever the shape': 'אותו גודל, אותו זמן, בכל צורה',
  'The orbital plane': 'מישור המסלול'
});
const LC = () => X(980);                       // centre of the left column (300 in Hebrew)
const SG = () => (HE ? -1 : 1), MX = (x) => (HE ? x : W - x);   // reading direction; a Hebrew-layout x, mirrored in English
const dxA = () => (HE ? 0 : -580), dxM = () => (HE ? 0 : -462), dxN = () => (HE ? 0 : -630), dxR = () => (HE ? 0 : -538), dxS = () => (HE ? 0 : 754);
const KM = 360 / A_MOL, MF = [1137, 325];      // B and C: px per km, the Earth (the focus)
const bump = (t, t0, d) => Math.sin(Math.PI * lin(t, t0, d));
const T_MOL = periodS(A_MOL) / 3600;           // 11.97 h

/* ------------------------------------------------------------------ the main ellipse and its satellite (A, B, C) */
function mainGeom(t) {
  const m = eio3(lin(t, S('T1'), 1.0));
  return { fx: mixN(1050 + dxA(), MF[0] + dxM(), m), fy: mixN(300, MF[1], m), a: mixN(200, A_MOL * KM, m), e: mixN(0.6, E_MOL, m), er: mixN(22, RE * KM, m) };
}
function mainOrb(t) { const g = mainGeom(t); return orb2(g.fx, g.fy, g.a, g.e, 0, 1); }
function bLap() { const t0 = cue('b1', 0) - 0.1; return { t0: t0, P: Math.max(4, E('b1') - 0.2 - t0) }; }
function cAnchors() {
  const t0 = cue('c1', 0), P = 2 * (cue('c1', 1) - t0), t3 = cue('c3', 0) + 0.3;
  return [[t0, 0], [cue('c1', 1), Math.PI], [t3, TAU], [t3 + P / 2, 3 * Math.PI]];
}
function mainM(t) {          // the mean anomaly of the followed satellite (laps add 2π)
  const tA = cue('a1', 1) - 0.1, PA = 6;
  let M = Math.max(0, t - tA) / PA * TAU;
  const kA = Math.max(1, Math.ceil((S('T1') - tA) / PA - 1e-6));
  if (t >= S('T1')) M = Math.min(M, kA * TAU);
  const B = bLap();
  if (t >= B.t0) M = kA * TAU + TAU * (t - B.t0) / B.P;
  const kB = Math.max(1, Math.ceil((S('T2') - B.t0) / B.P - 1e-6)), base = (kA + kB) * TAU;
  if (t >= S('T2')) M = Math.min(M, base);
  if (t >= cue('c1', 0)) M = base + mAnchors(t, cAnchors());
  return M;
}
function cHours(t) { return Math.max(0, mainM(t) - mainM(cue('c1', 0))) / TAU * T_MOL; }   // orbit time since the perigee of c1
function hm(h) { const H = Math.floor(h + 1e-6), m = Math.floor((h - H) * 60); return H + ':' + String(m).padStart(2, '0'); }

/* ------------------------------------------------------------------ title */
function titleMotif(t, a) {
  grp(a * fade(t, 1.0, 0.6), () => {
    const o = orb2(640 + 0.6 * 70, 530, 70, 0.6, 0, 1), P = ellAtM(o, TAU * t / 5);
    ellStroke(o, hx(C.ink2, 'cc'), 1.6); earth(o.fx, o.fy, 12); sat(P[0], P[1], 1);
  });
}

/* ------------------------------------------------------------------ A · three laws */
const TLY = 250, TLX = { y1609: 520, y1619: 400, y1687: 170 };
function curveArrow(x1, y1, cx, cy, x2, y2, p, col, w) {
  if (p <= 0) return; const n = 30, m = Math.max(2, Math.round(n * p)); let px = x1, py = y1, qx = x1, qy = y1;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1);
  for (let k = 1; k <= m; k++) { const u = k / n; qx = px; qy = py; px = (1 - u) * (1 - u) * x1 + 2 * u * (1 - u) * cx + u * u * x2; py = (1 - u) * (1 - u) * y1 + 2 * u * (1 - u) * cy + u * u * y2; ctx.lineTo(px, py); }
  ctx.stroke(); ctx.restore(); arrow(qx, qy, px, py, col, w);
}
function sceneA(t) {
  const lc = LC(), o = mainOrb(t), tl = fade(t, S('a2') + 0.2, 0.5) * fadeOut(t, S('a4') - 0.1, 0.5);
  // the timeline: right to left, with a break between 1619 and 1687
  if (tl > 0) grp(tl, () => {
    const p = smooth(t, S('a2') + 0.2, 1.2), x0 = 600, x1 = 80, xe = x0 + (x1 - x0) * p;
    line(MX(x0), TLY, MX(Math.max(xe, 300)), TLY, C.ink2, 2.5);
    if (xe < 280) { line(MX(280), TLY, MX(xe), TLY, C.ink2, 2.5); line(MX(296), TLY - 9, MX(286), TLY + 9, C.ink2, 2); line(MX(306), TLY - 9, MX(296), TLY + 9, C.ink2, 2); }
    if (p >= 1) arrow(MX(100), TLY, MX(x1 - 4), TLY, C.ink2, 2.5);
    const tick = (x, t0, yr, name) => grp(fade(t, t0, 0.3), () => {
      line(x, TLY - 10, x, TLY + 10, C.star, 3); text(yr, x, TLY + 30, C.star, F.SN(22)); if (name) text(T(name), x, TLY + 58, C.text, F.UI(22, 700));
    });
    tick(MX(TLX.y1609), cue('a2', 0) - 0.15, '1609', null);
    grp(fade(t, cue('a2', 0) - 0.15, 0.3), () => text(T('Johannes Kepler'), MX((TLX.y1609 + TLX.y1619) / 2), TLY + 58, C.text, F.UI(22, 700)));
    tick(MX(TLX.y1619), cue('a2', 1) - 0.15, '1619', null);
    tick(MX(TLX.y1687), cue('a3', 0) - 0.15, '1687', 'Newton');
    // the laws
    const law = (s, x, y, t0) => { const pp = pop(t, t0, 0.35); popAt(pp, x, y, () => chip(T(s), x, y, C.star)); };
    law('law 1', MX(TLX.y1609), TLY + 100, cue('a2', 0) - 0.05); law('law 2', MX(TLX.y1609), TLY + 146, cue('a2', 0) + 0.25);
    law('law 3', MX(TLX.y1619), TLY + 100, cue('a2', 1) - 0.05);
    // the Sun and the planets that Kepler measured
    grp(fade(t, cue('a2', 0) + 0.9, 0.5), () => {
      const x = MX(TLX.y1609), y = 160; [22, 36].forEach((r, k) => { circle(x, y, r, hx(C.ink2, '88'), 1.2, [3, 4]); const th = TAU * (t - S('a2')) / (3 + 3 * k) + k * 2; dot(x + r * Math.cos(th), y - r * Math.sin(th), 3.5, [C.d, C.a][k]); });
      const gl = ctx.createRadialGradient(x, y, 0, x, y, 20); gl.addColorStop(0, rgba(C.you, 0.6)); gl.addColorStop(1, rgba(C.you, 0)); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, 20, 0, TAU); ctx.fill(); dot(x, y, 8, C.you);
      text(T('the planets'), MX(TLX.y1609 - 70), y - 30, C.muted, F.UI(18, 700));
    });
    // a3: gravity behind all three; and so for a satellite too
    grp(fade(t, cue('a3', 0) + 0.2, 0.4), () => {
      const xh = TLX.y1687, x = MX(xh), y = TLY + 106, cw = HE ? 160 : Math.max(160, measure(T('law of gravity'), F.UI(22, 700)) + 30);
      card(x - cw / 2, y - 28, cw, 56, C.c, 'e6'); text(T('law of gravity'), x, y + 1, C.c, F.UI(22, 700));
      const q = smooth(t, cue('a3', 0) + 0.6, 0.8), q2 = smooth(t, cue('a3', 0) + 0.9, 0.8), q3 = smooth(t, cue('a3', 0) + 1.2, 0.8), ex = cw / 2 - 80;
      arrowP(MX(xh + 82 + ex), y - 6, MX(TLX.y1619 - 40), TLY + 100, q, hx(C.c, 'dd'), 2.5);
      curveArrow(MX(xh + 70 + ex), y - 30, MX(360), TLY + 40, MX(TLX.y1609 - 40), TLY + 92, q2, hx(C.c, 'dd'), 2.5);
      arrowP(MX(xh + 82 + ex), y + 14, MX(TLX.y1609 - 40), TLY + 146, q3, hx(C.c, 'dd'), 2.5);
    });
    grp(fade(t, cue('a3', 1) - 0.15, 0.4), () => arrowP(MX(TLX.y1609 + 46), TLY + 122, HE ? o.fx - o.a - o.a * o.e - 16 : o.fx + o.a * (1 - o.e) + 16, o.fy + 30, smooth(t, cue('a3', 1) - 0.15, 0.6), C.star, 3));
  });
  // a4: the chip "law 1" opens into a card: the ellipse is traced, lights on its word, then the Earth on a focus
  grp(window01(t, S('a4') + 0.1, S('T1') + 0.3, 0.3, 0.4), () => {
    const g = eio3(lin(t, S('a4') + 0.1, 0.6)), sc = mixN(0.2, 1, g);
    ctx.save(); ctx.translate(mixN(MX(TLX.y1609), lc, g), mixN(TLY + 100, 320, g)); ctx.scale(sc, sc); ctx.translate(-lc, -320);
    card(lc - 180, 170, 360, 300, null, 'e6'); text(T('law 1'), lc, 210, C.star, F.UI(26, 700));
    ctx.restore();
    const so = orb2(lc + 60, 322, 100, 0.6, 0, 1), lit = fade(t, cue('a4', 0) - 0.15, 0.3);
    if (g >= 1) ellStroke(so, mix(C.ink2, C.text, lit), 2 + 1.2 * lit, null, 0, TAU * smooth(t, S('a4') + 0.7, cue('a4', 0) - S('a4') - 0.5));
    grp(fade(t, cue('a4', 1) - 0.15, 0.4), () => { dot(ellFocus2(so)[0], ellFocus2(so)[1], 3, hx(C.b, 'aa')); earth(so.fx, so.fy, 12); });
    grp(fade(t, cue('a4', 1) + 0.3, 0.4), () => { checkMark(lc + SG() * 70, 434, 1.2, C.ok); text(T('already met'), lc - SG() * 10, 436, C.text, F.UI(22, 700)); });
  });
}

/* ------------------------------------------------------------------ the main picture (A, B, C) */
function mainPic(t) {
  const o = mainOrb(t), g = mainGeom(t), pa = fadeOut(t, S('T3'), 0.5), M = mainM(t);
  if (pa <= 0) return;
  grp(pa, () => {
    const tr = smooth(t, S('a1') + 0.1, cue('a1', 0) + 0.4 - S('a1'));
    // B: the slices (equal steps of M)
    const B = bLap(), slA = fade(t, S('b2') + 0.1, 0.6) * fadeOut(t, S('T2'), 0.5);
    const radii = fade(t, cue('b1', 1) - 0.15, 0.3) * fadeOut(t, S('T2'), 0.5);
    const glP = window01(t, cue('b2', 0) - 0.15, cue('b2', 1) + 0.2, 0.3, 0.4), glA = window01(t, cue('b2', 1) - 0.15, cue('b2', 2) - 0.1, 0.3, 0.4);
    const eqL = window01(t, cue('b2', 2) - 0.15, S('b4') + 0.2, 0.3, 0.3);     // the two slices compared at (3)
    // c4: the ring 20,000 km above the ground and the part of the orbit above it
    const r20 = (RE + 20000) * KM, ring = fade(t, S('c4') + 0.3, 0.5) * fadeOut(t, S('T3'), 0.4);
    if (ring > 0) grp(ring, () => {     // clipped to the stage: it must not run into the caption band
      ctx.save(); ctx.beginPath(); ctx.rect(0, 70, HE ? 1262 : 770, 528); ctx.clip(); circle(o.fx, o.fy, r20, hx(C.muted, 'ee'), 1.6, [6, 6]); ctx.restore(); const th = 2.55; pad(fmtU(20000, 0, 'km'), o.fx + r20 * Math.cos(th), o.fy - r20 * Math.sin(th), F.SN(18), C.ink2); });
    ellStroke(o, t < S('T1') ? C.ink2 : C.text, 2.4, null, 0, TAU * tr);
    if (ring > 0) {
      const p = o.a * (1 - o.e * o.e) / KM, c1 = (p / (RE + 20000) - 1) / o.e, nu1 = Math.acos(clamp(c1, -1, 1));
      grp(fade(t, S('c4') + 1.0, 0.5) * fadeOut(t, S('T3'), 0.4), () => ellStroke(o, C.e, 5, null, nu1, TAU - nu1));
    }
    earth(o.fx, o.fy, g.er);
    if (slA > 0 || radii > 0) {
      for (let k = 0; k < 12; k++) {
        const M0 = k * TAU / 12, M1 = (k + 1) * TAU / 12, lit = Math.max((k === 11 || k === 0) ? glP : (k === 5 || k === 6) ? glA : 0, k === 0 || k === 6 ? eqL : 0);
        const lift = k === 0 || k === 6 ? fadeOut(t, S('b4') + 0.1, 0.3) : 1;
        grp(slA * lift, () => ellSector(o, M0, M1, rgba(k % 2 ? C.e : C.a, 0.16 + 0.22 * lit), lit > 0 ? rgba(C.text, 0.6 * lit) : null));
      }
      for (let k = 0; k < 12; k++) {     // the radius lines, drawn as the satellite passes each twelfth (b1)
        const tk = B.t0 + k * B.P / 12, P = ellAtM(o, k * TAU / 12);
        grp(radii * fade(t, Math.max(tk, cue('b1', 1) - 0.15 + 0.04 * k), 0.25), () => line(o.fx, o.fy, P[0], P[1], hx(C.ink2, 'dd'), 1.6));
      }
    }
    // b2 (3): the same area
    grp(window01(t, cue('b2', 2) - 0.15, S('b4') + 0.1, 0.4, 0.4), () => {
      const Pa = ellXY(o, 1.75), Pb = ellXY(o, Math.PI + 0.052);
      const la = [o.fx + (Pa[0] - o.fx) * 0.62, o.fy + (Pa[1] - o.fy) * 0.62], lb = [o.fx + (Pb[0] - o.fx) * 0.62, o.fy + (Pb[1] - o.fy) * 0.62 + 2];
      line(la[0] - 26, la[1], lb[0] + 26, lb[1], hx(C.text, '55'), 1.2, [3, 5]);
      pad('1/12', la[0], la[1], F.SN(18), C.text); pad('1/12', lb[0], lb[1], F.SN(18), C.text);
      const m = [(la[0] + lb[0]) / 2, (la[1] + lb[1]) / 2]; chip('=', m[0], m[1], C.star);
    });
    // b5: the speed at the two ends
    const Pp = ellXY(o, 0), Pa = ellXY(o, Math.PI), vs = 9;
    grp(window01(t, cue('b5', 0) - 0.15, S('T2') + 0.2, 0.3, 0.4), () => { dot(Pp[0], Pp[1], 7, C.d); arrow(Pp[0], Pp[1] - 8, Pp[0], Pp[1] - 8 - vs * speedAt(RP_MOL, A_MOL), hx(C.b, 'aa'), 3); });
    grp(window01(t, cue('b5', 1) - 0.15, S('T2') + 0.2, 0.3, 0.4), () => { dot(Pa[0], Pa[1], 7, C.e); arrow(Pa[0], Pa[1] + 8, Pa[0], Pa[1] + 8 + vs * speedAt(RA_MOL, A_MOL) + 4, hx(C.b, 'aa'), 3); });
    grp(window01(t, cue('c1', 0) - 0.2, S('T3'), 0.3, 0.4), () => { dot(Pp[0], Pp[1], 7, C.d); dot(Pa[0], Pa[1], 7, C.e); });
    // c3: minutes near the Earth (the half of the orbit on the Earth's side), hours near the apogee
    grp(window01(t, cue('c3', 0) - 0.4, cue('c3', 1) - 0.1, 0.3, 0.5), () => ellStroke(o, rgba(C.d, 0.85), 5, null, -Math.PI / 2, Math.PI / 2));
    grp(window01(t, cue('c3', 1) - 0.2, E('c3') + 0.2, 0.3, 0.5), () => ellStroke(o, rgba(C.e, 0.85), 5, null, Math.PI / 2, 3 * Math.PI / 2));
    grp(window01(t, cue('c3', 0) - 0.15, E('c3') + 0.3, 0.3, 0.4), () => chip(T('minutes'), o.fx, o.fy + g.er + 30, C.d));
    grp(window01(t, cue('c3', 1) - 0.15, E('c3') + 0.3, 0.3, 0.4), () => chip(T('hours'), Pa[0] + 70, Pa[1], C.e));
    // c4 (2): an antenna in the north, looking up
    grp(fade(t, cue('c4', 1) - 0.15, 0.4) * fadeOut(t, S('T3'), 0.4), () => radarDish(o.fx - 8, o.fy - g.er + 2, -Math.PI / 2 - 0.25, 1.3));
    // the satellite and (from b5) its velocity
    const sa = fade(t, cue('a1', 1) - 0.15, 0.4);
    if (sa > 0) grp(sa, () => {
      const P = ellAtM(o, M), nu = nuOfE(kepE(((M % TAU) + TAU) % TAU, o.e), o.e), d = ellTan(o, nu), v = speedAt(rOf(A_MOL, E_MOL, nu), A_MOL);
      const va = fade(t, S('b5') + 0.1, 0.4) * fadeOut(t, S('T3'), 0.4) * (t >= S('T1') ? 1 : 0);
      if (va > 0) grp(va, () => arrow(P[0] + d[0] * 8, P[1] + d[1] * 8, P[0] + d[0] * (10 + vs * v), P[1] + d[1] * (10 + vs * v), C.b, 3.5));
      sat(P[0], P[1], 1);
    });
  });
}

/* ------------------------------------------------------------------ B · the left column: the clock, the law, the lifted slices, the circle */
function sceneB(t) {
  const lc = LC(), o = mainOrb(t), B = bLap();
  // b1-b2: a clock with twelve equal steps
  grp(fade(t, S('b1') + 0.1, 0.4) * fadeOut(t, S('b3') - 0.1, 0.4), () => {
    const x = lc, y = 220, r = 84, u = clamp((t - B.t0) / B.P);
    clockFace(x, y, r, TAU * u, C.star, 12);
    for (let k = 0; k < 12; k++) { const a = k * TAU / 12, on = fade(t, B.t0 + k * B.P / 12, 0.15); if (on > 0) grp(on, () => dot(x + Math.sin(a) * r * 0.85, y - Math.cos(a) * r * 0.85, 4.5, C.star)); }
    text(T('12 equal time intervals'), x, y + r + 40, C.text, F.UI(24, 700));
  });
  // b3: the second law
  grp(window01(t, cue('b3', 0) - 0.15, S('b4') + 0.2, 0.4, 0.4), () => {
    card(lc - 200, 170, 400, 160, null, 'e6'); text(T("Kepler's second law"), lc, 220, C.text, F.UI(32, 700));
    grp(fade(t, cue('b3', 1) - 0.15, 0.4), () => text(T('equal areas in equal times'), lc, 278, C.star, F.UI(26, 700)));
  });
  // b4: one perigee slice and one apogee slice, lifted out side by side at the same scale (the same area)
  const lf = window01(t, S('b4') + 0.1, cue('b5', 2) - 0.3, 0.4, 0.4);
  if (lf > 0) {
    const u = eio3(lin(t, S('b4') + 0.1, 1.0)), sc = mixN(1, 0.62, u), same = bump(t, S('b4') + 2.7, 1.4);
    const one = (M0, M1, tx, ty, col, arcT) => {
      const x = mixN(o.fx, tx, u), y = mixN(o.fy, ty, u);
      ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.translate(-o.fx, -o.fy);
      ellSector(o, M0, M1, rgba(col, 0.38 + 0.25 * same), rgba(C.text, 0.5 + 0.4 * same));
      const hA = smooth(t, arcT, 0.6);
      if (hA > 0) {
        const n0 = nuOfE(kepE(M0, o.e), o.e), n1r = nuOfE(kepE(M1, o.e), o.e), n1 = n1r < n0 ? n1r + TAU : n1r;
        ctx.lineWidth = 9; ctx.strokeStyle = C.you; ctx.lineCap = 'round'; ellPath(o, n0, n0 + (n1 - n0) * hA); ctx.stroke();
      }
      ctx.restore(); dot(x, y, 4, C.text);
    };
    grp(lf, () => {
      one(0, TAU / 12, 330 + dxS(), 300, C.a, cue('b4', 0) - 0.15);
      one(TAU / 2, TAU / 2 + TAU / 12, 450 + dxS(), 420, C.e, cue('b4', 2) - 0.3);
      grp(fade(t, S('b4') + 2.7, 0.4), () => text(T('the same area'), 250 + dxS(), 372, C.text, F.UI(22, 700)));
      grp(fade(t, cue('b4', 1) - 0.15, 0.3), () => chip(T('fast'), 432 + dxS(), 214, C.d));
      grp(fade(t, cue('b4', 2) - 0.15, 0.3), () => chip(T('slow'), 78 + dxS(), 508, C.e));
    });
  }
  // b5 (3): only on a circle is the speed the same everywhere
  grp(window01(t, cue('b5', 2) - 0.15, S('T2') + 0.3, 0.4, 0.4), () => {
    const x = lc, y = 300, r = 92, th = TAU * (t - cue('b5', 2)) / 6;
    for (let k = 0; k < 12; k++) { ctx.save(); ctx.fillStyle = rgba(k % 2 ? C.e : C.a, 0.2); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -k * TAU / 12, -(k + 1) * TAU / 12, true); ctx.closePath(); ctx.fill(); ctx.restore(); }
    circle(x, y, r, C.text, 2); earth(x, y, 22);
    const P = [x + r * Math.cos(th), y - r * Math.sin(th)]; arrow(P[0], P[1], P[0] - Math.sin(th) * 44, P[1] - Math.cos(th) * 44, C.b, 3.5); sat(P[0], P[1], 1);
    text(T('on a circle: the same speed'), x, y + r + 40, C.text, F.UI(22, 700));
  });
}

/* ------------------------------------------------------------------ C · the Molniya orbit in numbers (left column) */
function speedCard(lbl, val, y, col, a) {
  grp(a, () => { readout(lbl, val, LC(), y, C.text, 260); ctx.save(); rrect(LC() - 130, y - 47, 260, 94, 16); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); });
}
function sceneC(t) {
  const lc = LC();
  // c1: the two speeds, six hours apart
  const ra = fade(t, S('T2') + 0.2, 0.4) * fadeOut(t, S('c2') - 0.1, 0.4);
  speedCard(T('at perigee'), t >= cue('c1', 0) - 0.15 ? fmtU(10.05, 2, 'km/s') : '—', 170, C.d, ra * fade(t, S('T2') + 0.2, 0.4));
  speedCard(T('at apogee'), t >= cue('c1', 1) - 0.15 ? fmtU(1.49, 2, 'km/s') : '—', 290, C.e, ra * fade(t, cue('c1', 0) + 0.4, 0.4));
  // the orbit clock (c1); in c3 a bigger one, with the time spent near the Earth (pink) and around the apogee (purple)
  const ck = window01(t, cue('c1', 0) - 0.3, S('c2') + 0.1, 0.4, 0.4), ck3 = window01(t, S('c3') + 0.02, S('c4') + 0.1, 0.3, 0.4);
  grp(ck, () => { const h = cHours(t); clockFace(lc, 450, 58, TAU * h / 12, C.star, 12); text(hm(h) + (HE ? ' שעות' : ' h'), lc, 450 + 58 + 28, C.text, F.SN(22)); });
  if (ck3 > 0) grp(ck3, () => {
    const x = lc, y = 250, r = 104, t3 = cue('c3', 0) + 0.3, hr = (mainM(t) - mainM(t3)) / TAU * T_MOL;      // hours from the perigee of c3
    const hIn = (mOfNu(Math.PI / 2, E_MOL)) / TAU * T_MOL;                                                     // ν = ±90°: 0.46 h each side
    const wedge = (h0, h1, col) => { if (h1 <= h0) return; ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.74, -Math.PI / 2 + TAU * h0 / 12, -Math.PI / 2 + TAU * h1 / 12); ctx.closePath(); ctx.fill(); ctx.restore(); };
    const hand = TAU * (((hr % 12) + 12) % 12) / 12;
    clockFace(x, y, r, hand, C.star, 12);
    grp(fade(t, cue('c3', 0) - 0.3, 0.3), () => wedge(-hIn, Math.min(hr, hIn), rgba(C.d, 0.55)));
    grp(fade(t, cue('c3', 1) - 0.3, 0.4), () => wedge(hIn, hr, rgba(C.e, 0.45)));
    line(x, y, x + Math.sin(hand) * r * 0.72, y - Math.cos(hand) * r * 0.72, C.star, 3); dot(x, y, 3.5, C.star);
    text(hm(((hr % T_MOL) + T_MOL) % T_MOL) + ' ' + T('h since perigee'), x, y + r + 30, C.ink2, F.UI(20, 700));
    grp(fade(t, cue('c3', 0) - 0.15, 0.3), () => text(T('near the Earth: minutes'), x, y + r + 76, C.d, F.UI(24, 700)));
    grp(fade(t, cue('c3', 1) - 0.15, 0.3), () => text(T('near apogee: hours'), x, y + r + 116, C.e, F.UI(24, 700)));
  });
  // c2: two pairs of bars, the long and the short swapped (bars start at the reading start, on the right)
  grp(window01(t, S('c2') + 0.05, S('c3') - 0.02, 0.4, 0.4), () => {
    const x0 = 460, W0 = 250;
    const bar = (y, frac, col, val, t0) => { const p = smooth(t, t0, 0.6), w = W0 * frac * p; ctx.save(); ctx.fillStyle = col; ctx.fillRect(HE ? x0 - w : MX(x0), y - 11, w, 22); ctx.restore(); grp(fade(t, t0 + 0.4, 0.3), () => text(val, MX(x0 - w - 10), y + 1, C.text, F.SN(20), AL('left'))); };
    const times = (y, t0) => grp(fade(t, t0, 0.3), () => { line(MX(118), y - 22, MX(110), y - 22, C.star, 1.5); line(MX(110), y - 22, MX(110), y + 22, C.star, 1.5); line(MX(110), y + 22, MX(118), y + 22, C.star, 1.5); chip(T('× 6.7'), MX(100), y, C.star, HE ? 'right' : 'left'); });
    text(T('speed (km/s)'), MX(x0), 160, C.ink2, F.UI(20, 700), AL('left'));
    bar(198, 1, C.d, '10.05', S('c2') + 0.1); bar(234, 1.49 / 10.05, C.e, '1.49', S('c2') + 0.3);
    times(216, cue('c2', 0) + 0.2);
    text(T("distance from the Earth's center (km)"), MX(x0), 300, C.ink2, F.UI(20, 700), AL('left'));
    bar(338, RP_MOL / RA_MOL, C.d, '6,871', cue('c2', 1) - 0.6); bar(374, 1, C.e, '46,251', cue('c2', 1) - 0.4);
    times(356, cue('c2', 1) + 0.1);
  });
  // c4: almost 9 of the 12 hours above 20,000 km
  grp(window01(t, S('c4') + 0.3, S('T3') + 0.1, 0.4, 0.4), () => {
    const o = mainOrb(t), p = o.a * (1 - o.e * o.e) / KM, nu1 = Math.acos(clamp((p / (RE + 20000) - 1) / o.e, -1, 1)), M1 = mOfNu(nu1, o.e);
    const w = 400, x0 = lc - w / 2 + (HE ? 0 : 36), y = 300, xh = (h) => HE ? x0 + w - w * h / T_MOL : x0 + w * h / T_MOL, h1 = M1 / TAU * T_MOL;
    text(T('one lap: 12 hours'), x0 + w / 2, y - 52, C.ink2, F.UI(20, 700));
    ctx.save(); rrect(x0, y - 15, w, 30, 8); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
    const q = eio3(lin(t, cue('c4', 0) - 0.15, 0.8)), hm1 = T_MOL / 2 - (T_MOL / 2 - h1) * q, hm2 = T_MOL / 2 + (T_MOL / 2 - h1) * q;
    if (q > 0) { ctx.save(); ctx.fillStyle = rgba(C.e, 0.6); ctx.fillRect(Math.min(xh(hm1), xh(hm2)), y - 15, Math.abs(xh(hm2) - xh(hm1)), 30); ctx.restore(); }
    for (let k = 1; k < 12; k++) line(xh(k * T_MOL / 12), y - 15, xh(k * T_MOL / 12), y - 9, hx(C.text, '66'), 1.2);
    text('0', xh(0), y + 34, C.muted, F.SN(18)); text('12', xh(T_MOL), y + 34, C.muted, F.SN(18));
    grp(fade(t, cue('c4', 0) + 0.5, 0.4), () => text(T('almost 9 hours above 20,000 km'), x0 + w / 2, y + 74, C.e, F.UI(22, 700)));
    const hn = cHours(t) % T_MOL; line(xh(hn), y - 22, xh(hn), y + 22, C.star, 3);
  });
}

/* ------------------------------------------------------------------ D · the third law */
function sceneD(t) {
  const lc = LC();
  // d1-d2: the period: a small circular orbit timed by the stopwatch (one turn of the hand = one lap); the third law;
  // then the orbit 4 times bigger, whose lap takes 8 turns
  const P1 = 3.0, t0 = S('d1') + 0.3, NX = 900 + dxN(), NY = 318, r1 = 55, r4 = 220, lap = (tt) => Math.max(0, tt - t0) / P1;
  const d12 = window01(t, S('d1') + 0.1, S('d3') + 0.2, 0.4, 0.4);
  if (d12 > 0) grp(d12, () => {
    stopwatch(lc, 170, 54, lap(t), C.star, true);
    text(T('period'), lc, 262, C.text, F.UI(30, 700));
    grp(fade(t, cue('d1', 0) - 0.15, 0.4), () => chip(T('the third law'), lc, 312, C.star));
    const l1 = fade(t, cue('d2', 0) - 0.15, 0.3), l2 = fade(t, cue('d2', 1) - 0.15, 0.3);
    grp(fade(t, S('d2') + 0.1, 0.4), () => formulaCard2([['#', mix(C.text, C.you, l1), ['T', ['^', '2']]], '∝', ['#', mix(C.text, C.a, l2), ['a', ['^', '3']]]], lc, 430, 52, C.text));
    // the orbits
    circle(NX, NY, r1, hx(C.a, 'cc'), 1.8, [4, 4]); earth(NX, NY, 22);
    const g4 = fade(t, S('d2') + 0.2, 0.5);
    if (g4 > 0) grp(g4, () => { circle(NX, NY, r4, hx(C.a, 'cc'), 1.8, [6, 6]); const a4 = TAU * lap(t) / 8 + 0.6; sat(NX + r4 * Math.cos(a4), NY - r4 * Math.sin(a4), 1); });
    const a1 = TAU * lap(t); sat(NX + r1 * Math.cos(a1), NY - r1 * Math.sin(a1), 1);
    grp(fade(t, cue('d2', 2) - 0.6, 0.4), () => {
      const ya = NY + r4 + 18, yb = NY + r4 + 46, q = smooth(t, cue('d2', 2) - 0.6, 0.5);
      line(NX, NY + 26, NX, yb + 8, hx(C.ink2, '88'), 1.2, [3, 4]);
      dim(NX, ya, NX + r1, ya, q); dim(NX, yb, NX + r4, yb, q);
      text('1', NX + r1 + 16, ya + 1, C.text, F.SN(20), 'left'); text('4', NX + r4 + 16, yb + 1, C.text, F.SN(22), 'left');
    });
    grp(fade(t, cue('d2', 2) - 0.15, 0.4), () => {
      stopwatch(NX + r1 + 40, NY - 70, 20, lap(t), C.star, false); text('× 1', NX + r1 + 82, NY - 68, C.star, F.SN(22));
      stopwatch(NX + r4 + 46, NY - 150, 24, lap(t) / 8, C.star, false); text('× 8', NX + r4 + 94, NY - 148, C.star, F.SN(24));
    });
  });
  // d3: three examples in reading order, orbits on a log scale
  grp(window01(t, S('d3') + 0.1, S('d4') + 0.1, 0.4, 0.4), () => {
    const ex = [
      ['space station', '93 min', null, R_ISS, 1.6, cue('d3', 0) - 0.15],
      ['GPS satellites', 'almost 12 hours', 'an orbit almost 4 times larger', 26560, 5, cue('d3', 1) - 0.15],
      ['the Moon', 'about 27 days', null, 384400, 16, cue('d3', 2) - 0.15]
    ];
    ex.forEach(([nm, val, note, a, per, t0], k) => {
      const x = X(250 + k * 390), y = 270, pp = pop(t, t0, 0.4);
      popAt(pp, x, 330, () => {
        card(x - 170, 150, 340, 340, null, 'e0');
        const r = 24 + 38 * Math.log10(a / R_ISS), th = TAU * (t - t0) / per;
        circle(x, y, r, hx(C.a, 'cc'), 1.6, [4, 4]); earth(x, y, 13);
        if (k === 2) dot(x + r * Math.cos(th), y - r * Math.sin(th), 7, C.ink2); else sat(x + r * Math.cos(th), y - r * Math.sin(th), 1);
        text(T(nm), x, 396, C.text, F.UI(26, 700));
        grp(fade(t, k === 1 ? t0 + 2.6 : t0 + 0.3, 0.4), () => text(T(val), x, 436, C.star, F.UI(26, 700)));
        if (note) grp(fade(t, t0 + 1.2, 0.4), () => text(T(note), x, 470, C.ink2, F.UI(18, 700)));
      });
    });
  });
  // d4-d6: the race of a circle and an ellipse with the same a
  const ra = fade(t, S('d4') + 0.1, 0.4) * fadeOut(t, S('T4'), 0.5);
  if (ra > 0) grp(ra, () => {
    const ex = 960 + dxR(), ey = 300, a = 170, e = 0.6, oc = orb2(ex, ey, a, 0, 0, 1), oe = orb2(ex, ey, a, e, 0, 1), ce = ellCentre(oe);
    const ts = cue('d4', 2) - 0.1, te = cue('d5', 2) - 0.05, P = te - ts;
    grp(fade(t, S('d4') + 0.3, 0.5) * fadeOut(t, cue('d4', 1) + 0.6, 0.4), () => { ellStroke(oc, hx(C.a, '66'), 1.5, [4, 6]); ellStroke(oe, hx(C.you, '66'), 1.5, [4, 6]); });
    earth(ex, ey, 18);
    if (t >= cue('d4', 0) - 0.15) ellStroke(oc, C.a, 2.4, null, 0, TAU * smooth(t, cue('d4', 0) - 0.15, 0.8));
    if (t >= cue('d4', 1) - 0.15) ellStroke(oe, C.you, 2.4, null, 0, TAU * smooth(t, cue('d4', 1) - 0.15, 0.8));
    grp(fade(t, S('d4') + 1.6, 0.4), () => {
      const y1 = 510; dim(ex, y1, ex + a, y1, smooth(t, S('d4') + 1.6, 0.5)); dim(ce[0] - a, y1, ce[0], y1, smooth(t, S('d4') + 1.8, 0.5));
      vlabel('a', ex + a / 2, y1 - 22, C.a, 26); vlabel('a', ce[0] - a / 2, y1 - 22, C.you, 26);
      text(T('same semi-major axis'), (ce[0] - a + ex + a) / 2, y1 + 36, C.text, F.UI(22, 700));
    });
    // the start marks, then one lap (and on) with the true timing
    grp(fade(t, ts - 0.3, 0.3), () => { line(ex + a - 14, ey, ex + a + 14, ey, C.text, 2.5); line(ex + a * (1 - e) - 14, ey, ex + a * (1 - e) + 14, ey, C.text, 2.5); });
    const M = t < ts ? 0 : TAU * (t - ts) / P, Pc = ellAtM(oc, M), Pe = ellAtM(oe, M);
    grp(fade(t, ts - 0.4, 0.3), () => { sat(Pc[0], Pc[1], 0.35); sat(Pe[0], Pe[1], 1); });
    grp(window01(t, cue('d5', 0) - 0.15, cue('d5', 1) - 0.1, 0.3, 0.3), () => chip(T('ahead'), Pe[0] - 20, Pe[1] - 34, C.you));
    grp(window01(t, cue('d5', 1) - 0.15, cue('d5', 2) - 0.2, 0.3, 0.3), () => chip(T('behind'), Pe[0] + 54, Pe[1] + 4, C.you));
    grp(window01(t, te, te + 1.6, 0.05, 0.6), () => { const u = lin(t, te, 1.2); circle(ex + a, ey, 10 + 26 * u, C.a, 2.5); circle(ex + a * (1 - e), ey, 10 + 26 * u, C.you, 2.5); });
    // the shared stopwatch (left column), frozen at the finish
    const fr = t < ts ? 0 : Math.min(1, (t - ts) / P);
    grp(window01(t, cue('d4', 0) - 0.15, S('d6') - 0.1, 0.35, 0.4), () => {
      const lg = (s1, col, y, t1) => grp(fade(t, t1, 0.35), () => { line(lc - SG() * 70, y, lc - SG() * 120, y, col, 3); text(T(s1), lc - SG() * 52, y + 1, C.text, F.UI(24, 700), AL('left')); });
      lg('circle', C.a, 350, cue('d4', 0) - 0.15); lg('elongated ellipse', C.you, 400, cue('d4', 1) - 0.15);
    });
    grp(fade(t, S('d4') + 0.3, 0.4), () => { stopwatch(lc, 180, 60, fr, C.star, t >= ts && t < te); grp(fade(t, te, 0.3), () => text(T('one lap'), lc, 272, C.star, F.UI(24, 700))); });
    // d6: what the period depends on
    const row = (s, y, t0, ok) => grp(fade(t, t0, 0.35), () => { chip(T(s), lc - SG() * 20, y, C.text); grp(fade(t, t0 + 0.3, 0.3), () => ok ? checkMark(lc + SG() * 110, y, 1.3, C.ok) : crossMark(lc + SG() * 110, y, 1.3, C.d)); });
    row('semi-major axis', 340, cue('d6', 0) - 0.15, true); row('eccentricity', 400, cue('d6', 1) - 0.15, false); row('mass', 460, cue('d6', 2) - 0.15, false);
  });
}

/* ------------------------------------------------------------------ E · three takeaways, next topic */
function sceneE(t) {
  const mx = X(1110);
  const items = [
    (x, y) => {
      itemTextFit('The second law: equal areas in equal times', x, y - 18, C.text, 30, 680);
      itemTextFit('fast at perigee, slow at apogee', x, y + 26, C.ink2, 24, 680);
      const o = orb2(mx + 36, y, 62, 0.6, 0, 1);
      for (let k = 0; k < 8; k++) ellSector(o, k * TAU / 8, (k + 1) * TAU / 8, rgba(k % 2 ? C.e : C.a, 0.25), null);
      ellStroke(o, C.text, 1.6); earth(o.fx, o.fy, 8); const P = ellAtM(o, TAU * (t - S('e2')) / 4); sat(P[0], P[1], 1);
    },
    (x, y) => {
      itemTextFit('The third law: a larger orbit takes longer', x, y - 18, C.text, 30, 680);
      itemTextFit('the period squared grows like the semi-major axis cubed', x, y + 26, C.ink2, 24, 680);
      formula2([['#', C.you, ['T', ['^', '2']]], '∝', ['#', C.a, ['a', ['^', '3']]]], mx, y + 4, 38, C.text);
    },
    (x, y) => {
      itemTextFit('The period depends only on the semi-major axis', x, y - 18, C.text, 30, 680);
      itemTextFit('same size, same time, whatever the shape', x, y + 26, C.ink2, 24, 680);
      const oc = orb2(mx + 30, y, 44, 0, 0, 1), oe = orb2(mx + 30, y, 44, 0.6, 0, 1), M = TAU * (t - S('e4')) / 4;
      ellStroke(oc, hx(C.a, 'cc'), 1.6); ellStroke(oe, hx(C.you, 'cc'), 1.6); earth(mx + 30, y, 7);
      const Pc = ellAtM(oc, M), Pe = ellAtM(oe, M); sat(Pc[0], Pc[1], 0.35); sat(Pe[0], Pe[1], 1);
    }
  ];
  takeaways(t, S('e1'), S('e5') + 0.2, items, [S('e2'), S('e3'), S('e4')]);
  // e5: the ellipse on a sheet; the sheet lifts into space around the Earth; topic 3
  const ea = fade(t, S('e5') + 0.4, 0.5);
  if (ea > 0) grp(ea, () => {
    const lift = smooth(t, cue('e5', 1) - 0.2, 1.4), inc = 40 * D2R * lift, a = 2.5, e = 0.5;
    const v = view3(640, 270, 56, mixN(0, -20, lift), mixN(90, 24, lift)), ax = planeAxes(inc, 0, 0), c3 = ellCentre3(a, e, inc, 0, 0), b = a * Math.sqrt(1 - e * e);
    quad3(v, sheetPts(c3, ax.U, ax.V, a + 0.5, b + 0.5), rgba(mix(C.panel, C.panel3, 0.5), 1 - 0.45 * lift), hx(C.hair2, 'cc'), 1);
    const pts = orbPts(a, e, inc, 0, 0, 160), dr = smooth(t, S('e5') + 0.6, cue('e5', 0) - S('e5') - 0.4), sub = pts.slice(0, Math.max(2, Math.round(160 * dr)) + 1);
    const ec = fade(t, cue('e5', 1) - 0.1, 0.6);
    // a satellite runs on the drawn ellipse (true timing), from the word "דף"
    const sa = fade(t, cue('e5', 0) - 0.1, 0.4), Ms = TAU * Math.max(0, t - cue('e5', 0) + 0.1) / 5, nuS = nuOfM(Ms, e);
    const qs = proj3(pos3(rOf(a, e, nuS), inc, 0, nuS), v), satS = () => grp(sa, () => sat(qs.x, qs.y, 1));
    line3(v, sub, true, hx(C.you, '88'), 1.8);
    if (qs.d > 0) satS();
    if (ec > 0) grp(ec, () => { disc3(v, 0, 0, 1, 3.4, true, rgba(C.a, 0.07)); earth3(v, 1, 0.4 * (t - cue('e5', 1)), false); disc3(v, 0, 0, 1, 3.4, false, rgba(C.a, 0.07)); });
    line3(v, sub, false, C.you, 2.6);
    if (qs.d <= 0) satS();
    nextUp(t, cue('e5', 2), 'NEXT TOPIC', 'The orbital plane', 486);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    warmFonts();
    TAGS.push([S('a1') + 0.2, S('T1'), ['not to scale']]);
    TAGS.push([S('T1') + 0.4, S('T3'), ['distances to scale']]);
    TAGS.push([S('d2') + 0.2, S('T4'), ['not to scale']]);
    TAGS.push([S('e5') + 0.4, DUR, ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) topicTitle2(t, 0.3, S('a1') - 0.1, 'CHAPTER 2 · TOPIC 2 · SUMMARY', "Kepler's laws: the motion along the orbit",
      'Where is the satellite fast, where is it slow, and how long does a lap take?', S('s1') + 0.3, titleMotif);
    if (t >= S('a1') - 0.3 && t < S('T3') + 0.6) grp(fade(t, S('a1') - 0.3, 0.4), () => mainPic(t));
    if (t >= S('a1') && t < S('T1') + 0.6) sceneA(t);
    if (t >= S('T1') && t < S('T2') + 0.6) sceneB(t);
    if (t >= S('T2') && t < S('T3') + 0.6) grp(fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t >= S('T3') && t < S('T4') + 0.6) grp(fadeOut(t, S('T4'), 0.5), () => sceneD(t));
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => sceneE(t));
  }
});
window.VIDEO = VIDEO;
