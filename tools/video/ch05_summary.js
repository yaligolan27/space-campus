/* Chapter 5 summary video ("an orbit is something you maintain"): the scenes, on core.js, ch01_kit.js and ch05_kit.js.
   Storyboard: courses/apollo/chapters/05-perturbations-and-maneuvers/videos/plan.md (ch05_summary). Times come only from rows and
   cue words. Bilingual: every word through T(), the Hebrew below; reading-order layouts mirrored with X() (the chips beside a picture,
   the three columns and their strip, the price bars' place, the life line, the mission card, the closing phrases); the pictures
   (the ellipse, the globes, the rosette, the edge-on ring, the transfer, the velocity triangle, the sawtooth, the sky box, the pole
   view, the side view of the frozen orbit) are not mirrored. Names of this file start with qs. Pictures copied from the topic
   videos are redrawn here small (the kit's helpers, or a few lines of this file); no new fact: every number is one of the topics'. */
'use strict';
Object.assign(DICT, {
  'Chapter 5 · Summary': 'פרק 5 · סיכום', 'An orbit is something you maintain': 'מסלול הוא דבר שמתחזקים',
  'Why doesn\'t an orbit stay as we planned it, and how do you correct it?': 'למה מסלול לא נשאר כמו שתכננו אותו, ואיך מתקנים אותו?',
  'Kepler\'s orbit': 'המסלול של קפלר', 'a model': 'מודל', 'a spherical Earth': 'כדור ארץ כדורי', 'a perfect vacuum': 'ריק מוחלט', 'no other body': 'אין גוף אחר',
  'the oblateness': 'הפחיסות', 'air': 'אוויר', '1 : 700': ltr('1 : 700'), 'the orbit\'s elements keep moving': 'האלמנטים של המסלול זזים כל הזמן',
  'position': 'מיקום', 'turn': 'מסובבות', 'tilt': 'מטות', 'lower': 'מורידות',
  'topic 1': 'נושא 1', 'topic 2': 'נושא 2', 'topic 3': 'נושא 3', 'topic 4': 'נושא 4', 'topic 5': 'נושא 5', 'topic 6': 'נושא 6', 'topics 2 and 5': 'נושאים 2 ו-5',
  'the plane turns': 'המישור מסתובב', 'ΔΩ ≈ −5° a day': ltr('ΔΩ ≈ −5°') + ' ביום', 'the ellipse turns': 'האליפסה מסתובבת',
  'critical inclination': 'נטייה קריטית', 'the ellipse stops': 'האליפסה עוצרת', 'the plane tilts': 'המישור נוטה', 'i: +0.85° a year': ltr('i: +0.85°') + ' בשנה',
  'the only one that takes energy': 'היחיד שלוקח אנרגיה', 'energy kept': 'האנרגיה נשמרת', '−70 m a day': ltr('−70') + ' מ׳ ביום',
  '400 km': ltr('400') + ' ק״מ', 'GEO': 'GEO', 'altitude, 10 days': 'גובה, 10 ימים', '−5° a day · 63.4°': ltr('−5°') + ' ביום · ' + ltr('63.4°'),
  '+0.85° a year': ltr('+0.85°') + ' בשנה', 'months at 400 km': 'חודשים ב-' + ltr('400') + ' ק״מ',
  'every correction is Δv': 'כל תיקון הוא Δv', 'm/s': 'מטר בשנייה', '1 km of altitude': 'קילומטר של גובה', '≈ 0.5 m/s': 'כחצי מטר בשנייה',
  '1° of inclination': 'מעלה אחת של נטייה', '134 m/s': ltr('134') + ' מטר בשנייה', '× 270': ltr('× 270'),
  'two small burns': 'שתי פעימות קטנות', 'one burn: the costliest': 'פעימה אחת: היקרה מכולן', 'again and again': 'שוב ושוב',
  'the mission ends': 'המשימה נגמרת', 'sun-synchronous': 'הליוסינכרוני', 'repeat ground track': 'נעול', 'frozen': 'קפוא',
  '0 m/s · for free': ltr('0') + ' מטר בשנייה · בחינם',
  'the life of one imaging satellite': 'החיים של לוויין צילום אחד', 'launch · i ≈ 98°': 'שיגור · נטייה של כ-' + ltr('98°'), '10:30': ltr('10:30'),
  'repeat ground track orbit': 'מסלול נעול', 'frozen · e ≈ 0.001': 'קפוא · ' + ltr('e ≈ 0.001'), 'the oblateness works for it': 'הפחיסות עובדת בשבילו',
  'against drag': 'נגד הגרר', 'inclination: the Sun and the Moon': 'נטייה: השמש והירח', 'end of the mission': 'סוף המשימה',
  'post-mission disposal': 'סילוק בסוף החיים', 'passivation': 'פסיבציה',
  'An orbit is a state you hold': 'מסלול הוא מצב שמחזיקים', 'harness': 'רותמים', 'keep fuel for the end': 'משאירים דלק לסוף',
  'Your turn': 'תורכם', 'a small imaging satellite': 'לוויין צילום קטן', '≈ 590 km': 'כ-' + ltr('590') + ' ק״מ',
  'the same local time: 10:30': 'אותה שעה מקומית: ' + ltr('10:30'), 'the same angle': 'אותה זווית', 'the same altitude': 'אותו גובה',
  'a life plan for a satellite': 'תוכנית חיים ללוויין', 'inclination? shape?': 'נטייה? צורה?', 'use?': 'משתמשים?', 'fight?': 'נלחמים?',
  'Δv = ?': ltr('Δv = ?'), 'and at the end?': 'ובסוף?',
  'all through the chapter we said:': 'בכל הפרק אמרנו:', 'a burn forward': 'פעימה קדימה', 'perigee over the north': 'פריגיאה מעל הצפון',
  'a crossing at 10:30': 'מעבר ב-' + ltr('10:30'), 'forward relative to what?': 'קדימה ביחס למה?', 'by which clock?': 'לפי איזה שעון?',
  'pointing where?': 'לאן הוא פונה?', 'what time is it?': 'מה השעה?', 'where am I?': 'איפה אני?', 'where am I looking?': 'לאן אני מסתכל?',
  'Chapter 6': 'פרק 6', 'Time, reference frames and attitude': 'זמן, מערכות צירים והכוונת הלוויין'
});

/* ------------------------------------------------------------------ shared bits */
function qsTitle(t, t0, t1, kick, title, sub) {                     // the title card of ch01_kit, shrunk to fit the frame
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
function qsRead(lbl, val, x, y, col, w) {                            // a value card (label over value), centred on (x, y); both already translated
  const vf = F.UI(26, 700); w = w || Math.max(220, measure(val, vf) + 48, measure(lbl, F.SMALL) + 40);
  card(x - w / 2, y - 42, w, 84, null, 'e0'); text(lbl, x, y - 19, C.muted, F.SMALL); text(val, x, y + 14, col || C.text, vf);
}
function qsEll(fx, fy, a, e, p, col, lw) {                           // a face-on ellipse, the focus at (fx, fy), perigee to the right; p share drawn; returns pos(M)
  const b = a * Math.sqrt(1 - e * e), cx = fx - a * e;
  const at = (E) => [cx + a * Math.cos(E), fy - b * Math.sin(E)];
  if (p > 0) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw || 2.4; ctx.beginPath(); for (let j = 0; j <= 120; j++) { const q = at(2 * Math.PI * p * j / 120); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore(); }
  return (M) => at(K4.kepler(M, e));
}
function qsDial(x, y, r, ang, lbl, col, lblFont) {                   // a dial: ring, ticks, a needle at ang (rad, 0 = up, clockwise), its label under it
  dot(x, y, r, hx(C.panel, 'f0')); circle(x, y, r, C.ink2, 2);
  for (let k = 0; k < 12; k++) { const b = k * Math.PI / 6; line(x + Math.sin(b) * (r - 6), y - Math.cos(b) * (r - 6), x + Math.sin(b) * (r - 2), y - Math.cos(b) * (r - 2), C.muted, 1.2); }
  line(x, y, x + Math.sin(ang) * (r - 8), y - Math.cos(ang) * (r - 8), col, 3); dot(x, y, 3, col);
  text(lbl, x, y + r + 20, C.text, lblFont || FG(22, 700));
}
function qsClock(x, y, r, h, col) {                                  // a clock face with its hands at h hours
  dot(x, y, r, hx(C.panel, 'f0')); circle(x, y, r, col || C.star, 2.4);
  for (let k = 0; k < 12; k++) { const b = k * Math.PI / 6; line(x + Math.sin(b) * (r - 8), y - Math.cos(b) * (r - 8), x + Math.sin(b) * (r - 3), y - Math.cos(b) * (r - 3), C.ink2, k % 3 ? 1.2 : 2); }
  const ah = 2 * Math.PI * (h % 12) / 12, am = 2 * Math.PI * (h % 1);
  line(x, y, x + Math.sin(ah) * r * 0.5, y - Math.cos(ah) * r * 0.5, C.text, 3.2); line(x, y, x + Math.sin(am) * r * 0.78, y - Math.cos(am) * r * 0.78, C.text, 2); dot(x, y, 3.5, col || C.star);
}
function qsFrozen(x, y, s) {                                          // the side view of a frozen orbit, small: the perigee on top, two equal bars under it
  ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y + 3 * s, 22 * s, 28 * s, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
  earth(x, y + 2 * s, 11 * s); dot(x, y - 25 * s, 4.5, C.d); circle(x, y - 25 * s, 4.5, C.text, 1.1);
  ctx.save(); ctx.fillStyle = C.b; ctx.fillRect(x, y + 40 * s, 26 * s, 7); ctx.fillStyle = C.a; ctx.fillRect(x - 26 * s, y + 50 * s, 26 * s, 7); ctx.restore();
  line(x, y + 36 * s, x, y + 60 * s, C.ink2, 1.6);
}
function qsBracket(x0, x1, y, col, label, a) {                        // a bracket over a stretch of the life line, its label above
  grp(a, () => {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x0, y + 10); ctx.lineTo(x0, y); ctx.lineTo(x1, y); ctx.lineTo(x1, y + 10); ctx.stroke(); ctx.restore();
    if (label) tagPad(label, (x0 + x1) / 2, y - 18, col, F.UI(17, 700));
  });
}

/* ------------------------------------------------------------------ the three columns: big cards (a3), a strip at the top (B, C) */
const QS_CX = [240, 640, 1040];
const QS_V = [['turn', C.b], ['tilt', C.e], ['lower', C.d]];
function qsGlyph(k, x, y, r, t) {                                     // turn: a ring turning about the axis; tilt: a ring tipping; lower: a spiral
  if (k < 2) {
    const G = globe(x, y, r * 0.62, { lat0: 20, grid: 0.4 });
    orbit3d(G, k === 0 ? 55 : 32 + 20 * Math.sin(1.6 * t), k === 0 ? -60 * t : 30, { rho: 1.5, col: QS_V[k][1], w: 2.2, far: 0.3 });
  } else {
    earth(x, y, r * 0.55);
    ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2.2; ctx.beginPath();
    for (let j = 0; j <= 90; j++) { const u = j / 90, a = -2.2 * t + 4 * Math.PI * u, rr = r * (1.0 - 0.38 * u); const X1 = x + rr * Math.cos(a), Y1 = y - rr * Math.sin(a); j ? ctx.lineTo(X1, Y1) : ctx.moveTo(X1, Y1); }
    ctx.stroke(); ctx.restore();
  }
}
// k the column, m 0 (big card) .. 1 (strip), a its alpha, hd the header's alpha, lit 0..1 (its colour on the frame), key (a short line under the verb in the strip)
function qsCol(k, m, a, hd, lit, t, key, pre) {                        // pre: the glyph's alpha before its verb comes (a3: the cards are not empty while they wait)
  const x = X(QS_CX[k]), col = QS_V[k][1], sg = HE ? -1 : 1, y0 = mixN(110, 24, m), h = mixN(430, 72, m), w = 340;
  grp(a, () => {
    ctx.save(); rrect(x - w / 2, y0, w, h, 16); ctx.fillStyle = hx(C.panel, 'd8'); ctx.fill(); ctx.strokeStyle = lit > 0.01 ? col : C.hair2; ctx.lineWidth = 1 + 1.8 * lit; ctx.globalAlpha *= lit > 0.01 ? 0.4 + 0.6 * lit : 1; ctx.stroke(); ctx.restore();
    const gx = mixN(x, x - sg * 128, m), gy = mixN(230, y0 + 36, m), gr = mixN(56, 20, m);
    grp(Math.max(hd, pre || 0), () => qsGlyph(k, gx, gy, gr, t));
    grp(hd, () => {
      const vy = mixN(350, key ? y0 + 24 : y0 + 36, m), vx = mixN(x, x + sg * 14, m);
      text(T(QS_V[k][0]), vx, vy, col, F.DISP(Math.round(mixN(50, 28, m))));
      if (key && m > 0.9) text(key, vx, y0 + 52, C.text, F.UI(15, 700));
    });
  });
}

/* ------------------------------------------------------------------ A: the answer: Kepler's orbit is a model */
const QSA = { x: 400, y: 320, R: 64, a: 176, e: 0.34, col: 960 };
function qsA(t) {
  const sg = HE ? -1 : 1, ex = X(QSA.x), ey = QSA.y, R = QSA.R, colX = X(QSA.col);
  const c1 = (k) => cue('a1', k), c2 = (k) => cue('a2', k), c3 = (k) => cue('a3', k);
  const pic = fadeOut(t, S('a3') + 0.1, 0.5);
  if (pic > 0) grp(pic, () => {
    // a2: the Sun and the Moon enter at the edge; the haze of air
    const sm = fade(t, c2(0) + 0.7, 0.5);
    if (sm > 0) grp(sm, () => { const dx = 60 * (1 - sm); sunDisc(X(110) - sg * dx, 130, 22); moonIcon(X(690) + sg * dx, 520, 15); });
    const G = globe(ex, ey, R, { lat0: 16, grid: 0.5 });
    const belt = fade(t, c2(0), 0.5), air = fade(t, c2(0) + 0.35, 0.5);
    if (belt > 0) grp(belt, () => G.disc(() => G.parallel(0, rgba(C.b, 0.9), 8)));
    if (air > 0) grp(air, () => { ctx.save(); ctx.strokeStyle = rgba(C.d, 0.35); ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(ex, ey, R + 6, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); });
    // the model's ellipse, drawn from the row's start; the satellite retraces it
    const p = smooth(t, S('a1') + 0.2, 1.6), pos = qsEll(ex, ey, QSA.a, QSA.e, p, C.a, 2.6);
    if (p >= 1) {
      const M = 2 * Math.PI * (t - S('a1') - 1.8) / 7, s = pos(M);
      // a2 'small': the long pull to the centre (C.a) and the tiny sideways one (C.b), '1 : 700'
      const sm2 = fade(t, c2(1), 0.4);
      if (sm2 > 0) grp(sm2, () => {
        const d = Math.hypot(ex - s[0], ey - s[1]), ux = (ex - s[0]) / d, uy = (ey - s[1]) / d;
        arrow(s[0], s[1], s[0] + ux * 78, s[1] + uy * 78, C.a, 3); arrow(s[0], s[1], s[0] - uy * 9, s[1] + ux * 9, C.b, 2.4);
        tagPad('1 : 700', s[0] + (s[0] > ex ? 18 : -18), s[1] - 24, C.b, F.UI(16, 700), s[0] > ex ? 'left' : 'right');
      });
      sat(s[0], s[1], 1);
    }
    grp(fade(t, c1(0), 0.4), () => tagPad('a model', ex - QSA.a * QSA.e, ey - QSA.a * Math.sqrt(1 - QSA.e * QSA.e) - 20, C.a, F.UI(20, 700)));
    // the three assumptions, then what breaks each of them
    const ch = fadeOut(t, c2(2) - 0.3, 0.4);
    if (ch > 0) grp(ch, () => [['a spherical Earth', 'the oblateness', C.b], ['a perfect vacuum', 'air', C.d], ['no other body', 'the Sun and the Moon', C.e]].forEach((q, k) => {
      const y = 214 + 96 * k, crack = smooth(t, c2(0) + 0.35 * k, 0.4);
      grp(fade(t, c1(k + 1), 0.4), () => {
        const w = measure(T(q[0]), F.UI(22, 700)) + 36;
        chip(T(q[0]), colX, y, crack > 0.5 ? C.muted : C.a, 'center', false);
        if (crack > 0) strike(colX - w / 2, y + 8, colX + w / 2, y - 8, crack, C.d);
        grp(fade(t, c2(0) + 0.35 * k + 0.2, 0.3), () => text(T(q[1]), colX, y + 34, q[2], F.UI(17, 700)));
      });
    }));
    grp(fade(t, S('a1') + 0.4, 0.4) * fadeOut(t, c2(0) - 0.3, 0.3), () => term('Kepler\'s orbit', colX, 112, C.a, 46, 1, smooth(t, S('a1') + 0.6, 0.6)));
    grp(fade(t, c2(0), 0.4), () => term('perturbation', colX, 112, C.star, 46, 1, smooth(t, c2(0) + 0.2, 0.6)));
    // a2 'elements': six dials in reading order; five creep, the position runs
    const dl = fade(t, c2(2), 0.4);
    if (dl > 0) grp(dl, () => {
      text(T('the orbit\'s elements keep moving'), colX, 190, C.ink2, F.UI(19, 700));
      ['a', 'e', 'i', 'Ω', 'ω', 'position'].forEach((s, k) => {
        const x = colX + sg * (-130 + 130 * (k % 3)), y = 270 + 128 * Math.floor(k / 3), rate = k === 5 ? 2.4 : 0.05 + 0.03 * k;
        qsDial(x, y, 34, 0.6 * k + rate * (t - c2(2)), k === 5 ? T(s) : s, k === 5 ? C.star : (k === 3 || k === 4 ? C.b : C.a), k === 5 ? F.UI(17, 700) : (k < 3 ? FX_I(24) : FG(22, 700)));
      });
    });
  });
  // a3: three empty columns, then a verb on each
  const cl = fade(t, S('a3') + 0.15, 0.4);
  if (cl > 0) for (let k = 0; k < 3; k++) qsCol(k, smooth(t, S('T1'), 0.8), cl * fade(t, S('a3') + 0.15 + 0.3 * k, 0.4), fade(t, c3(k), 0.35), 0, t, null, 0.3 * fade(t, S('a3') + 0.6 + 0.3 * k, 0.5));
}

/* ------------------------------------------------------------------ B: who turns, who tilts, who lowers */
function qsStrip(t, act) {                                            // the strip of three columns at the top, act the column in focus (or -1: all lit)
  const b2 = (k) => cue('b2', k), b3 = (k) => cue('b3', k), b4 = (k) => cue('b4', k);
  const keys = [t > b2(1) + 0.6 ? T('−5° a day · 63.4°') : null, t > b3(2) + 0.6 ? T('+0.85° a year') : null, t > b4(2) + 0.6 ? T('−70 m a day') : null];
  for (let k = 0; k < 3; k++) {                                        // in C (act −1) every column is shown; at 'always' the 'turn' column lights
    const on = act >= 0 ? (k === act ? 1 : 0) : (k === 0 ? fade(t, cue('c4', 0), 0.4) : 0);
    qsCol(k, 1, act >= 0 && k !== act ? 0.5 : 1, 1, on, t, keys[k]);
  }
  grp(fade(t, b4(1) + 0.3, 0.4) * fadeOut(t, S('T2'), 0.4), () => [0, 1].forEach((k) => text(T('energy kept'), X(QS_CX[k]), 112, C.c, F.UI(15, 700))));
}
function qsB(t) {
  const sg = HE ? -1 : 1, gx = X(400), gy = 340, colX = X(940);
  const b1 = (k) => cue('b1', k), b2 = (k) => cue('b2', k), b3 = (k) => cue('b3', k), b4 = (k) => cue('b4', k);
  // b1: the globe with its belt; the station's ring turning about the axis
  const g1 = fade(t, S('T1') + 0.3, 0.5) * fadeOut(t, S('b2') + 0.2, 0.5);
  if (g1 > 0) grp(g1, () => {
    const G = globe(gx, gy, 108, { lat0: 18, grid: 0.6 });
    grp(fade(t, b1(0), 0.4), () => G.disc(() => G.parallel(0, rgba(C.b, 0.9), 9)));
    const node = 40 - 24 * Math.max(0, t - b1(1));
    orbit3d(G, 51.6, node, { rho: 1.34, col: C.b, w: 2.8, node: fade(t, b1(1), 0.3), eq: fade(t, b1(1), 0.4), sat: 2 * Math.PI * (t - S('T1')) / 3 });
  });
  // b2: the ellipse turning inside its plane (a rosette), stopping at 63.4°
  const g2 = fade(t, S('b2') + 0.2, 0.5) * fadeOut(t, S('b3'), 0.5);
  if (g2 > 0) grp(g2, () => {
    const Lc = 1.1 * Math.max(0, b2(1) - S('b2') - 0.2), L = 1.1 * Math.max(0, t - S('b2') - 0.2), st = 26;
    if (t < b2(1)) rosette(gx, gy, { a: 132, e: 0.42, w0: 70, step: st, laps: L, from: Math.max(0, L - 3), keep: 2, peri: fade(t, b2(0), 0.4), apsides: fade(t, b2(0), 0.4), earthR: 34, belt: 1 });
    else rosette(gx, gy, { a: 132, e: 0.42, w0: 70 + st * Lc, step: 0, laps: L - Lc, from: Math.max(0, L - Lc - 1), keep: 1, peri: 1, apsides: 1, earthR: 34, belt: 1 });
  });
  // b1 and b2: the column
  const cA = fadeOut(t, S('b3'), 0.4);
  if (cA > 0) grp(cA, () => {
    grp(fade(t, b1(0), 0.4), () => term('oblateness (J2)', colX, 160, C.b, 44, 1, smooth(t, b1(0) + 0.2, 0.6)));
    grp(fade(t, b1(1), 0.4), () => chip(T('topic 1'), colX - sg * 64, 228, C.b));
    grp(fade(t, b2(0), 0.4), () => chip(T('topic 2'), colX + sg * 64, 228, C.b));
    grp(fade(t, b1(2), 0.4), () => qsRead(T('the plane turns'), T('ΔΩ ≈ −5° a day'), colX, 318, C.b, 280));
    grp(fade(t, b2(0), 0.4), () => qsRead(T('the ellipse turns'), 'Δω', colX, 420, C.b, 280));
    grp(fade(t, b2(1), 0.4), () => {
      const inc = mixN(51.6, 63.4, smooth(t, b2(1), 0.9));
      chip(ltr('i = ' + K4.fmt(inc, 1) + '°'), colX, 512, inc > 63.3 ? C.star : C.text);
      grp(fade(t, b2(1) + 0.9, 0.4), () => text(T('critical inclination'), colX, 552, C.star, F.UI(18, 700)));
    });
  });
  // b3: the Sun and the Moon; the geostationary ring edge-on, tipping slowly
  const g3 = fade(t, S('b3') + 0.2, 0.5) * fadeOut(t, S('b4'), 0.5);
  if (g3 > 0) grp(g3, () => {
    grp(fade(t, b3(0), 0.4), () => { sunDisc(colX - sg * 60, 150, 24); moonIcon(colX + sg * 20, 152, 16); text(T('the Sun and the Moon'), colX, 206, C.e, F.UI(26, 700)); });
    const hi = fade(t, b3(1), 0.5);
    if (hi > 0) grp(hi, () => {
      const tilt = (1.5 + 9 * smooth(t, b3(1) + 0.4, 4.0)) * D2R, L = 250, ca = Math.cos(tilt), sa = Math.sin(tilt);
      line(gx - L - 20, gy, gx + L + 20, gy, hx(C.muted, 'aa'), 1.4, [6, 5]);
      earth(gx, gy, 26);
      line(gx - L * ca, gy + L * sa, gx + L * ca, gy - L * sa, C.e, 3);
      const u = Math.cos(2 * Math.PI * (t - b3(1)) / 4); sat(gx + L * ca * u, gy - L * sa * u, 1);
      tagPad('GEO', gx + L * ca + 12, gy - L * sa - 22, C.e, F.UI(16, 700), 'left');
      grp(fade(t, b3(1) + 0.6, 0.4), () => { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(gx, gy, 190, -tilt, 0); ctx.stroke(); ctx.restore(); });
    });
    grp(fade(t, b3(2), 0.4), () => { qsRead(T('the plane tilts'), T('i: +0.85° a year'), colX, 320, C.e, 280); chip(T('topics 2 and 5'), colX, 410, C.e); });
  });
  // b4: drag: the haze, a low satellite with a backward arrow; the sinking line; a satellite left at 400 km spirals in
  const g4 = fade(t, S('b4') + 0.2, 0.5);
  if (g4 > 0) grp(g4, () => {
    const R = 104, sp = smooth(t, b4(3), 1.1), r = mixN(R * 1.16, R * 0.99, sp), ang = 2 * Math.PI * (t - S('b4')) / 3.4 + 4 * sp;
    earth(gx, gy, R);
    ctx.save(); ctx.strokeStyle = rgba(C.d, 0.4); ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(gx, gy, R + 8, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
    circle(gx, gy, R * 1.16, hx(C.muted, '88'), 1.2, [4, 4]);
    const s = [gx + r * Math.cos(ang), gy - r * Math.sin(ang)], tg = [-Math.sin(ang), -Math.cos(ang)];
    if (sp < 0.98) {
      grp(fade(t, b4(0), 0.4) * (1 - sp), () => arrow(s[0], s[1], s[0] - tg[0] * 40, s[1] - tg[1] * 40, C.d, 3));
      sat(s[0], s[1], 1);
    } else burnFlash(s[0], s[1], t, b4(3) + 1.1, { dur: 0.6, s: 0.8 });
    grp(fade(t, b4(3), 0.4), () => tagPad('400 km', gx + R * 1.16 + 10, gy - R * 0.5, C.text, F.UI(16, 700), 'left'));
    grp(fade(t, b4(0), 0.4), () => { term('drag', colX, 160, C.d, 44, 1, smooth(t, b4(0) + 0.2, 0.6)); chip(T('topic 3'), colX, 228, C.d); });
    grp(fade(t, b4(1), 0.4), () => tagPad('the only one that takes energy', colX, 286, C.d, F.UI(19, 700)));
    grp(fade(t, b4(2), 0.4), () => {                                  // the station's altitude over ten days (a graph: days to the right)
      const x0 = colX - 150, x1 = colX + 150, y0 = 350, y1 = 420, u = smooth(t, b4(2), 2.0);
      line(x0, y1 + 14, x1, y1 + 14, C.line, 1.4); text(T('altitude, 10 days'), colX, y1 + 32, C.muted, F.UI(14, 600));
      line(x0, y0, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, C.star, 3); dot(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, 5, C.star);
      tagPad('−70 m a day', x1, y0 - 4, C.d, F.UI(18, 700), 'right');
    });
    grp(fade(t, b4(3), 0.4), () => { const mo = Math.min(4, 1 + Math.floor(3.2 * clamp((t - b4(3)) / 1.1))); text(T('month') + ' ' + mo, colX, 512, C.d, F.UI(22, 700)); });
  });
}

/* ------------------------------------------------------------------ C: delta-v, a budget, and what comes free */
function qsC(t) {
  const sg = HE ? -1 : 1;
  const c1 = (k) => cue('c1', k), c2 = (k) => cue('c2', k), c3 = (k) => cue('c3', k), c4 = (k) => cue('c4', k);
  // c1: a satellite with an engine; the price tag; two prices
  const p1 = fade(t, S('T2') + 0.2, 0.5) * fadeOut(t, S('c2'), 0.5);
  if (p1 > 0) grp(p1, () => {
    const sx = X(250), sy = 300, eng = fade(t, c1(0), 0.2) * (1 - fade(t, c1(0) + 1.4, 0.4));
    tankCutaway(sx, sy, 0.95, { level: 0.85, engine: eng });
    grp(fade(t, S('c1') + 0.3, 0.4) * fadeOut(t, c1(0), 0.3), () => qMark(sx, 170, 84, C.star));
    burnFlash(sx, sy + 56, t, c1(0), { dur: 0.9, s: 1.1, dir: -Math.PI / 2 });
    grp(fade(t, c1(0), 0.4), () => { priceTag('Δv', sx, 150, C.c, { swing: 0.05 * Math.sin(2 * (t - c1(0))) }); text(T('m/s'), sx, 206, C.c, F.UI(17, 700)); chip(T('topic 4'), sx, 420, C.c); text(T('every correction is Δv'), sx, 472, C.text, F.UI(20, 700)); });
    const L = priceLadder(RX(470, 640), 250, 640, [
      { label: '1 km of altitude', val: '≈ 0.5 m/s', dv: 0.55 * smooth(t, c1(1), 0.5) + 0.0001, col: C.c, a: fade(t, c1(1), 0.3) },
      { label: '1° of inclination', val: '134 m/s', dv: Math.max(0.1, 134 * smooth(t, c1(2), 1.0)), col: C.d, a: fade(t, c1(2), 0.3) }
    ], { dv0: 0.1, dv1: 300, gap: 120, barH: 22, axis: fade(t, c1(1), 0.4) });
    grp(fade(t, c1(2) + 1.0, 0.4), () => text(T('× 270'), L.X(134), L.y(1) + 40, C.d, F.UI(24, 700), 'right'));
  });
  // c2: two burns for altitude, one costly burn for the plane
  const p2 = fade(t, S('c2') + 0.2, 0.5) * fadeOut(t, S('c3'), 0.5);
  if (p2 > 0) grp(p2, () => {
    const tx = X(330), ty = 360, k = 140 / (K4.RE + 4500), tw = fade(t, c2(0), 0.4);
    transferView(tx, ty, k, { h1: 420, h2: 4500, outer: tw, ell: smooth(t, c2(0), 1.4), b1: smooth(t, c2(0), 0.3), b2: smooth(t, c2(0) + 1.3, 0.3), arrowLen: 40 });
    grp(tw, () => text(T('two small burns'), tx, 150, C.c, F.UI(22, 700)));
    const on = fade(t, c2(1), 0.4);
    if (on > 0) grp(on, () => {
      const vx = RX(700, 320), vy = 430;
      velTriangle(vx, vy, { v: 7.66, deg: 40, L: 300, before: 1, after: 1, burn: smooth(t, c2(1), 0.8), burnCol: C.d, labels: 1 });
      text(T('one burn: the costliest'), X(860), 150, C.d, F.UI(22, 700));
    });
  });
  // c3: again and again: a mini sawtooth and a mini sky box; the budget that empties; the end
  const p3 = fade(t, S('c3') + 0.2, 0.5) * (1 - 0.7 * fade(t, c4(0), 0.5)) * fadeOut(t, c4(1) - 0.2, 0.5);
  if (p3 > 0) grp(p3, () => {
    const ag = fade(t, c3(0), 0.4), d = clamp((t - S('c3') - 0.3) / Math.max(1, c3(2) - S('c3') - 0.3));
    sawtooth(RX(150, 440), 150, 440, 150, { alt: 420, upTo: 365 * d, axes: 0, col: C.star });
    geoBox(RX(700, 430), 140, 430, 170, { days: 300 * d, keep: 1, labels: 0, trail: 1 });
    grp(ag, () => { text(T('again and again'), 640, 360, C.c, F.UI(20, 700)); chip(T('topic 5'), X(640), 132, C.c); });
    const bu = fade(t, c3(1), 0.4);
    if (bu > 0) grp(bu, () => {
      const n = 6, used = clamp((t - c3(1)) / Math.max(0.8, c3(2) - c3(1))) * (n - 1) + smooth(t, c3(2), 0.6);
      const sl = []; for (let j = 0; j < n; j++) sl.push({ label: '', frac: 1 / n, col: C.c, empty: clamp(used - j) });
      budgetBar(X(150), 450, 980, sl, { title: 'Δv budget', labels: 0 });
      const yr = Math.min(10, Math.floor(10 * clamp((t - c3(1)) / Math.max(0.8, c3(2) + 0.6 - c3(1)))));
      calendarStrip(X(150), 530, 520, 10, (i) => i < yr, C.star);
      grp(fade(t, c3(2) + 0.5, 0.4), () => tagPad('the mission ends', X(1130), 530, C.d, F.UI(18, 700), AL('right')));
    });
  });
  // c4: the 'turn' column lights; three orbits rise from it; 'for free'
  const sy = mixN(110, 330, smooth(t, c4(1), 1.0));
  [['sun-synchronous', 0], ['repeat ground track', 1], ['frozen', 2]].forEach((q, k) => grp(fade(t, c4(1) + 0.3 * k, 0.4), () => {
    const x = mixN(X(QS_CX[0]), X(280 + 360 * k), smooth(t, c4(1) + 0.3 * k, 1.0)), y = sy;
    card(x - 150, y - 90, 300, 180, C.b, 'e6');
    if (k === 0) ssoView(x, y - 22, 26, { sun: Math.PI * 0.9 + 0.5 * Math.sin(0.8 * (t - c4(1))), labels: 0, L: 1.7, lock: 1 });
    if (k === 1) { lockIcon(x, y - 22, 1.6, 0, C.b); }
    if (k === 2) qsFrozen(x, y - 44, 1.1);
    text(T(q[0]), x, y + 52, C.b, F.UI(21, 700));
    grp(fade(t, c4(2) + 0.2 * k, 0.4), () => tagPad('0 m/s · for free', x, y + 112, C.c, F.UI(18, 700)));
  }));
  grp(fade(t, c4(1) + 0.9, 0.4), () => chip(T('topic 6'), 640, 540, C.b));
}

/* ------------------------------------------------------------------ D and E: the life of one satellite */
const QS_L = { xs: 170, xe: 1010, y: 400 };
// the finished picture of D, with every part's alpha or progress in o
function qsLife(t, o) {
  const sg = HE ? -1 : 1, xs = X(QS_L.xs), xe = X(QS_L.xe), y = QS_L.y;
  const burns = [];
  for (let f = 0.05; f <= 0.861; f += 0.03) burns.push({ f: f, a: fade(o.burnT || 0, f * 1.6, 0.1) });
  [0.32, 0.58, 0.82].forEach((f, k) => burns.push({ f: f + 0.012, big: true, a: fade(o.bigT || 0, 0.3 * k, 0.2) }));
  burns.push({ f: 0.9, big: true, col: C.d, a: o.brake || 0 });
  const nB = burns.filter((b) => !b.big && b.a > 0.5).length;
  const fuel = o.fuel !== undefined ? o.fuel : Math.max(0, (1 - 0.012 * nB - 0.05 * (o.bigN || 0) - 0.25 * (o.brake || 0)) * (1 - (o.empty || 0)));
  const L = lifeLine(xs, xe, y, { p: o.p, years: 5, burns: burns, end: o.end || 0, fuel: o.fuelA > 0 ? fuel : null,
    stations: [{ f: 0, label: 'launch · i ≈ 98°', col: C.star, a: o.st0 || 0 }, { f: 0.9, label: 'end of the mission', col: C.d, a: o.st1 || 0 }] });
  const P = (f) => L.pos(f);
  if (o.nowA > 0) grp(o.nowA, () => { const q = P(o.now); sat(q[0], q[1] - 1, 1); });
  // above the line, what works for free
  const x1 = P(0.18)[0], x2 = P(0.48)[0], x3 = P(0.76)[0], py = 252;
  if (o.pic0 > 0) grp(o.pic0, () => {                                 // over the launch: a small globe, the near-polar orbit it is launched to
    const G = globe(P(0)[0], py + 8, 24, { lat0: 20, grid: 0.5 });
    orbit3d(G, 98, 30, { rho: 1.55, col: C.a, w: 2, far: 0.3, sat: 2 * Math.PI * (t - (o.pic0T || 0)) / 3 });
  });
  if (o.pic1 > 0) grp(o.pic1, () => {
    const sun = Math.PI * 0.82 + 0.3 * Math.sin(0.6 * (t - (o.pic1T || 0)));
    ssoView(x1 + (HE ? -10 : 10), py + 6, 18, { sun: sun, labels: 0, L: 1.8 }); clockChip('10:30', x1, 322, C.star, 10.5 / 12);
  });
  if (o.pic2 > 0) grp(o.pic2, () => {
    const mw = 150, mh = 84, M = worldMap(x2 - mw / 2, py - mh / 2 - 6, mw, mh, {});
    const pts = []; for (let j = 0; j <= 80; j++) { const u = j / 80; pts.push([x2 - mw / 2 + mw * u, py - 6 - 34 * Math.sin(2 * Math.PI * u + 0.6)]); }
    ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach((q, j) => j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); ctx.restore();
    const u = ((t - (o.pic2T || 0)) / 2.4) % 1, q = pts[Math.floor(u * 80)]; orbDot(q[0], q[1], C.star, 4);
    lockIcon(x2 + mw / 2 - 2, py - mh / 2 - 12, 0.8, 0, C.b);
    text(T('repeat ground track orbit'), x2, 322, C.b, F.UI(16, 700));
  });
  if (o.pic3 > 0) grp(o.pic3, () => { qsFrozen(x3, py - 18, 1); text(T('frozen · e ≈ 0.001'), x3, 322, C.b, F.UI(16, 700)); });
  qsBracket(P(0.08)[0], P(0.86)[0], 172, C.b, null, o.bracket || 0);
  if (o.bracket > 0) tagPad('the oblateness works for it', (P(0.08)[0] + P(0.86)[0]) / 2, 154, C.b, F.UI(17, 700), 'center', o.bracket * (1 - (o.harness || 0)));
  // below the line, what is paid for
  if (o.saw > 0) grp(o.saw, () => {
    const f0 = 0.05, f1 = 0.86, n = Math.round((f1 - f0) / 0.03);
    ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 1.8; ctx.beginPath();
    for (let k = 0; k <= n * o.saw; k++) { const xa = P(f0 + 0.03 * k)[0], xb = P(Math.min(f1, f0 + 0.03 * (k + 1)))[0]; if (k) ctx.lineTo(xa, 438); else ctx.moveTo(xa, 438); ctx.lineTo(xb, 450); }
    ctx.stroke(); ctx.restore();
    text(T('against drag'), P(0.45)[0], 472, C.d, F.UI(17, 700));
  });
  if (o.bigL > 0) grp(o.bigL, () => text(T('inclination: the Sun and the Moon'), P(0.45)[0], 502, C.e, F.UI(17, 700)));
  // the end: the braking burn's picture, passivation, drag above the line
  if (o.dispo > 0) grp(Math.min(1, o.dispo * 3), () => {
    const dx = X(925), dy = 506, R = 22, dv = smooth(o.dispo, 0.1, 0.4), dec = clamp((o.dispo - 0.5) / 0.5);
    earth(dx, dy, R); ctx.save(); ctx.strokeStyle = rgba(C.d, 0.4); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(dx, dy, R + 4, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
    const ra = mixN(40, 34, dec), rp = mixN(40, R + 4, dv), a = (ra + rp) / 2, cxe = dx - a + rp;   // the burn at the left point (apogee), perigee at the right
    circle(dx, dy, 40, hx(C.muted, '99'), 1.4, [4, 4]);
    ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cxe, dy, a, Math.sqrt(ra * rp), 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
    grp(fade(o.dispo, 0, 0.1) * (1 - fade(o.dispo, 0.5, 0.1)), () => arrow(dx - 40, dy, dx - 40, dy + 22, C.d, 2.6));
    text(T('post-mission disposal'), dx, dy + 54, C.d, F.UI(15, 700));
  });
  if (o.pass > 0) grp(o.pass, () => {
    const bx = xe + sg * 70, by = 528;
    batteryIcon(bx, by, 0.9, 1 - smooth(o.pass, 0.3, 0.5), C.c);
    text(T('passivation'), bx, by + 34, C.c, F.UI(15, 700));
  });
  if (o.dragUp > 0) {
    const u = smooth(o.dragUp, 0, 1), x = mixN(P(0.45)[0], (P(0.9)[0] + P(1)[0]) / 2, u), yy = mixN(472, 154, u);
    qsBracket(P(0.9)[0], P(1)[0], 172, C.d, null, fade(o.dragUp, 0.7, 0.3));
    grp(fade(o.dragUp, 0, 0.25), () => tagPad('drag', x, yy, C.d, F.UI(18, 700)));
  }
  return { P: P, fuel: fuel, xs: xs, xe: xe, y: y };
}
function qsD(t) {
  const d1 = (k) => cue('d1', k), d2 = (k) => cue('d2', k), d3 = (k) => cue('d3', k), d4 = (k) => cue('d4', k);
  const e1 = (k) => cue('e1', k), e2 = (k) => cue('e2', k);
  const out = fade(t, S('T4'), 0.6), slide = smooth(t, S('T4'), 0.8);
  if (out >= 1) return;
  grp(fade(t, S('T3') + 0.1, 0.5) * (1 - out), () => {
    ctx.save(); ctx.translate(0, -140 * slide);
    grp(fade(t, S('d1') + 0.2, 0.4) * fadeOut(t, e1(1) - 0.3, 0.4), () => kicker(T('the life of one imaging satellite'), 640, 74, C.star));
    const o = {
      p: smooth(t, d1(0), 2.0), st0: fade(t, d1(1), 0.4), pic0: fade(t, d1(1) + 0.2, 0.4), pic0T: d1(1), pic1: fade(t, d1(2), 0.4), pic1T: d1(2),
      pic2: fade(t, d2(0), 0.4), pic2T: d2(0), pic3: fade(t, d2(1), 0.4), bracket: fade(t, d2(1) + 1.4, 0.5),
      burnT: Math.max(0, t - d3(0)), saw: smooth(t, d3(1), 1.4), bigT: Math.max(0, t - d3(2)), bigN: [0, 1, 2].filter((k) => t > d3(2) + 0.3 * k + 0.1).length,
      bigL: fade(t, d3(2) + 0.6, 0.4), fuelA: fade(t, d3(0), 0.4), st1: fade(t, S('d4') + 0.2, 0.4), brake: fade(t, d4(0), 0.3),
      dispo: clamp((t - d4(0)) / 2.2), empty: fade(t, d4(1), 0.8), pass: clamp((t - d4(1)) / 1.6), end: smooth(t, d4(2), 1.2), dragUp: clamp((t - d4(2)) / 1.2),
      harness: fade(t, e2(1), 0.3),
      now: mixN(0, 0.9, clamp((t - d1(1)) / (d4(0) - d1(1)))) + 0.1 * smooth(t, d4(2), 1.2), nowA: fade(t, d1(1), 0.4) * fadeOut(t, d4(2) + 1.0, 0.4)
    };
    const Lf = qsLife(t, o);
    // e1: the ghost rail along the line fades at 'rail'; the sentence at 'state'
    grp(fade(t, S('e1'), 0.4) * (1 - fade(t, e1(0), 0.9)), () => {
      ctx.save(); ctx.strokeStyle = rgba(C.ink2, 0.6); ctx.lineWidth = 2;
      [-9, 9].forEach((d) => { ctx.beginPath(); ctx.moveTo(Lf.xs, Lf.y + d); ctx.lineTo(Lf.xe, Lf.y + d); ctx.stroke(); });
      for (let k = 0; k <= 40; k++) { const x = mixN(Lf.xs, Lf.xe, k / 40); line(x, Lf.y - 14, x, Lf.y + 14, rgba(C.ink2, 0.45), 2); }
      ctx.restore();
    });
    grp(fade(t, e1(1), 0.5), () => text(T('An orbit is a state you hold'), 640, 82, C.text, F.DISP(Math.min(52, Math.floor(52 * 1100 / measure(T('An orbit is a state you hold'), F.DISP(52)))))));
    // e2: fight, harness, keep fuel for the end
    grp(fade(t, e2(0), 0.4), () => chip(T('fight'), Lf.P(0.45)[0], 546, C.d));
    grp(fade(t, e2(1), 0.4), () => chip(T('harness'), Lf.P(0.47)[0], 150, C.b));
    grp(fade(t, e2(2), 0.4), () => {
      const fx = Lf.xe + (HE ? -70 : 70), y0 = Lf.y + 70;
      ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 2.4; ctx.strokeRect(fx - 16, y0 - 26, 32, 26); ctx.restore();
      tagPad('keep fuel for the end', fx, Lf.y - 92, C.c, F.UI(17, 700));
      line(fx, Lf.y - 80, fx, Lf.y - 72, C.c, 2);
    });
    ctx.restore();
  });
}
function qsE(t) {
  const e3 = (k) => cue('e3', k), e4 = (k) => cue('e4', k);
  const a = fade(t, S('T4') + 0.3, 0.6) * fadeOut(t, S('T5'), 0.5);
  if (a <= 0) return;
  grp(a, () => {
    const xs = X(QS_L.xs), xe = X(QS_L.xe), y = 440;
    const L = lifeLine(xs, xe, y, { p: 1, years: 5, fuel: 1, stations: [] });
    grp(fade(t, e3(0), 0.4), () => term('Your turn', 640, 92, C.star, 52, 1, smooth(t, e3(0) + 0.2, 0.6)));
    const pt = (k) => e3(1) + [0, 0.32, 0.62][k] * (e3(2) - e3(1));
    grp(fade(t, e3(1), 0.4), () => {
      const parts = ['a small imaging satellite', '5 years', '≈ 590 km'].map((s) => T(s)), f = F.UI(24, 700), gap = 54;
      const ws = parts.map((s) => measure(s, f)), tot = ws.reduce((p, q) => p + q, 0) + gap * 2;
      card(640 - tot / 2 - 30, 140, tot + 60, 64, C.hair2, 'e6');
      let x = HE ? 640 + tot / 2 : 640 - tot / 2;
      // the three parts as they are said: the satellite, its five years, its altitude
      parts.forEach((s, k) => { grp(fade(t, pt(k), 0.35), () => text(s, x, 172, k ? C.star : C.text, f, HE ? 'right' : 'left')); x += (HE ? -1 : 1) * (ws[k] + gap); if (k < 2) grp(fade(t, pt(k + 1), 0.35), () => dot(x - (HE ? -1 : 1) * gap / 2, 172, 3, C.muted)); });
    });
    // 'five years': a dot runs the blank line from launch to its end
    const sw = clamp((t - pt(1)) / 1.8);
    if (sw > 0 && sw < 1) grp(fade(t, pt(1), 0.2) * fadeOut(t, pt(1) + 1.6, 0.2), () => { const q = L.pos(sw); sat(q[0], q[1] - 1, 1); });
    ['the same local time: 10:30', 'the same angle', 'the same altitude'].forEach((s, k) => grp(fade(t, e3(2) + 0.35 * k, 0.4), () => chip(T(s), X(300 + 340 * k), 250, C.b)));
    grp(fade(t, S('e4') + 0.3, 0.4), () => kicker(T('a life plan for a satellite'), 640, 318, C.star));
    const slot = (s, x, yy, col, k) => grp(fade(t, e4(k), 0.4), () => { const w = measure(T(s), F.UI(18, 700)) + 26; ctx.save(); rrect(x - w / 2, yy - 17, w, 34, 8); ctx.setLineDash([5, 4]); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.stroke(); ctx.restore(); text(T(s), x, yy + 1, col, F.UI(18, 700)); });
    slot('inclination? shape?', L.pos(0)[0] + (HE ? -30 : 30), y - 84, C.star, 0);
    slot('use?', L.pos(0.45)[0], y - 50, C.b, 1); slot('fight?', L.pos(0.45)[0], y + 50, C.d, 1);
    slot('Δv = ?', xe + (HE ? -70 : 70), y - 100, C.c, 2);
    slot('and at the end?', L.pos(0.92)[0], y - 50, C.d, 3);
  });
}

/* ------------------------------------------------------------------ F: what we took for granted; chapter 6 */
function qsF(t) {
  const sg = HE ? -1 : 1, f1 = (k) => cue('f1', k), f2 = (k) => cue('f2', k), f3 = (k) => cue('f3', k);
  const pa = fade(t, S('T5') + 0.3, 0.5) * fadeOut(t, f3(0) - 0.4, 0.5);
  if (pa > 0) grp(pa, () => {
    text(T('all through the chapter we said:'), 640, 120, C.ink2, F.UI(24, 700));
    const py = 320, xs = [X(250), X(640), X(1030)];
    xs.forEach((x, k) => grp(fade(t, S('f1') + 0.5 + 0.5 * k, 0.4) * (1 - fade(t, f1(k), 0.4)), () => {   // the dashes creep round while it waits
      ctx.save(); ctx.strokeStyle = hx(C.muted, '99'); ctx.lineWidth = 1.6; ctx.setLineDash([5, 5]); ctx.lineDashOffset = -9 * t; ctx.beginPath(); ctx.arc(x, py - 20, 56, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      text('?', x, py - 18, C.muted, F.DISP(40));
    }));
    // a burn forward: the satellite on its orbit, the forward arrow; f2: the orbit goes, three faint axes and a question
    grp(fade(t, f1(0), 0.4), () => {
      const x = xs[0], loseO = fade(t, f2(0), 0.6), ax = fade(t, f2(0) + 0.4, 0.5);
      grp(1 - loseO, () => { ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, py + 150, 170, -Math.PI * 0.72, -Math.PI * 0.28); ctx.stroke(); ctx.restore(); });
      if (ax > 0) grp(ax * 0.5, () => { [[1, 0], [0, -1], [-0.6, 0.5]].forEach((d) => line(x - d[0] * 60, py - 20 - d[1] * 60, x + d[0] * 60, py - 20 + d[1] * 60, C.ink2, 1.6, [4, 4])); });
      sat(x, py - 20, 1); arrow(x + 8, py - 20, x + 78, py - 20, C.c, 3.2);
      grp(ax, () => { qMark(x + sg * 0 - 60, py - 70, 54, C.star); text(T('forward relative to what?'), x, py + 90, C.star, F.UI(17, 700)); });
      text(T('a burn forward'), x, py + 60, C.text, F.UI(22, 700));
    });
    // perigee over the north; f2 'engine': a satellite turning about itself, its nozzle sweeping
    grp(fade(t, f1(1), 0.4), () => {
      const x = xs[1], en = fade(t, f2(2), 0.5);
      grp(1 - en, () => qsFrozen(x, py - 40, 1.6));
      if (en > 0) grp(en, () => {
        const a = 0.9 * (t - f2(2));
        ctx.save(); ctx.translate(x, py - 20); ctx.rotate(a);
        ctx.fillStyle = hx(C.a, 'cc'); ctx.fillRect(-62, -9, 34, 18); ctx.fillRect(28, -9, 34, 18);
        ctx.fillStyle = C.panel3; rrect(-24, -24, 48, 48, 6); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-9, 24); ctx.lineTo(9, 24); ctx.lineTo(14, 40); ctx.lineTo(-14, 40); ctx.closePath(); ctx.fillStyle = C.ink2; ctx.fill();
        ctx.restore();
        qMark(x + 74, py - 70, 54, C.star); text(T('pointing where?'), x, py + 90, C.star, F.UI(17, 700));
      });
      text(T('perigee over the north'), x, py + 60, C.text, F.UI(22, 700));
    });
    // a crossing at 10:30; f2 'clock': the clock splits into clocks that disagree a little
    grp(fade(t, f1(2), 0.4), () => {
      const x = xs[2], sp = smooth(t, f2(1), 0.8);
      if (sp > 0) [[-1, -0.06], [1, 0.05]].forEach((q) => grp(sp, () => qsClock(x + q[0] * 70 * sp, py - 20 + 10 * sp, 34, 10.5 + q[1], C.ink2)));
      qsClock(x, py - 20 - 14 * sp, 44, 10.5, C.star);
      grp(fade(t, f2(1) + 0.5, 0.4), () => { qMark(x + 82, py - 84, 54, C.star); text(T('by which clock?'), x, py + 90, C.star, F.UI(17, 700)); });
      text(T('a crossing at 10:30'), x, py + 60, C.text, F.UI(22, 700));
    });
  });
  // f3: the three questions in one line; the next chapter
  const qa = fade(t, S('f3') + 0.3, 0.4);
  if (qa > 0) grp(qa, () => {
    // each question with a small moving picture under it: a clock running, a satellite going round a globe, a satellite turning its view
    ['what time is it?', 'where am I?', 'where am I looking?'].forEach((s, k) => grp(fade(t, f3(k), 0.4), () => {
      const x = X(260 + 380 * k), y = 270, u = Math.max(0, t - f3(k));
      text(T(s), x, 176, C.star, F.UI(30, 700));
      if (k === 0) qsClock(x, y, 36, 10.5 + 0.08 * u, C.star);
      else if (k === 1) { const G = globe(x, y, 28, { lat0: 20, grid: 0.5 }); orbit3d(G, 62, 30, { rho: 1.55, col: C.a, w: 2, far: 0.3, sat: 2 * Math.PI * u / 4 }); }
      else {
        const r = 0.38 * Math.sin(1.1 * u), dx = Math.sin(-r), dy = Math.cos(r);
        [-0.26, 0.26].forEach((w) => line(x, y - 12, x + 54 * Math.sin(-r + w), y - 12 + 54 * Math.cos(-r + w), C.star, 1.6, [4, 4]));
        dot(x + 54 * dx, y - 12 + 54 * dy, 3.5, C.star);
        saticon(x, y - 12, 1.5, r, C.ink2);
      }
    }));
    grp(fade(t, f3(3), 0.6), () => {
      kicker(T('Chapter 6'), 640, 380, C.a);
      const tt = T('Time, reference frames and attitude'), sz = Math.min(64, Math.floor(64 * 1160 / measure(tt, F.DISP(64))));
      text(tt, 640, 438, C.text, F.DISP(sz));
    });
  });
}

const VIDEO = makeVideo({
  init() {
    k5Fonts();
  },
  scenes(t) {
    qsTitle(t, 0, S('a1') + 0.2, 'Chapter 5 · Summary', 'An orbit is something you maintain', 'Why doesn\'t an orbit stay as we planned it, and how do you correct it?');
    if (t > S('a1') - 0.1 && t < S('T1') + 0.9) qsA(t);
    if (t > S('T1') && t < S('T3') + 0.7) grp(fadeOut(t, S('T3'), 0.5), () => {
      const act = t < S('b3') ? 0 : t < S('b4') ? 1 : t < S('T2') ? 2 : -1;
      grp(fade(t, S('T1') + 0.75, 0.15), () => qsStrip(t, act));
      if (t < S('T2') + 0.7) grp(fadeOut(t, S('T2'), 0.5), () => qsB(t));
      if (t > S('T2')) qsC(t);
    });
    if (t > S('T3') && t < S('T5') + 0.7) { qsD(t); qsE(t); }
    if (t > S('T5')) qsF(t);
    // the 'exaggerated' notes of B and C, under the strip (the core's tag layer would sit on the strip)
    [[cue('b1', 1), S('b3'), 'exaggerated'], [cue('b3', 1), S('b4'), 'not to scale'], [S('b4') + 0.2, S('T2'), 'exaggerated'], [S('c2') + 0.2, S('c3'), 'exaggerated']].forEach((g) => {
      const a = window01(t, g[0], g[1], 0.3, 0.3); if (a > 0) grp(a, () => { circle(X(52), 134, 3.2, C.muted, 1.4); text(T(g[2]), X(52) + (HE ? -10 : 10), 135, C.muted, F.SMALL, AL('left')); });
    });
  }
});
window.VIDEO = VIDEO;
