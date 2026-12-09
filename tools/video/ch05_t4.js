/* Chapter 5, topic 4 summary video ("maneuvers"): the scenes, on core.js, ch01_kit.js and ch05_kit.js.
   Storyboard: courses/apollo/chapters/05-perturbations-and-maneuvers/videos/plan.md (ch05_t4). Times come only from rows and cue
   words. Bilingual: every word through T(), the Hebrew below; reading-order layouts mirrored with X(); the orbits, the transfer
   picture (to scale) with its labels, the globe, the velocity triangle, the graphs and the ladder's scale are not mirrored; the
   formulas read left to right in both versions. Names of this file start with v4. */
'use strict';
Object.assign(DICT, {
  'Chapter 5 · Topic 4 · Summary': 'פרק 5 · נושא 4 · סיכום', 'Maneuvers': 'תמרונים',
  'How do you move a satellite from orbit to orbit, and what does it cost?': 'איך מעבירים לוויין ממסלול למסלול, וכמה זה עולה?',
  'maneuver': 'תמרון', 'in the course book: orbit correction': 'בספר הקורס: תיקון מסלול', 'engine: minutes': 'מנוע: דקות',
  'one lap: 92 minutes': 'הקפה: ' + ltr('92') + ' דקות', 'burn': 'פעימה', 'three rules for a burn': 'שלושה כללים לפעימה',
  'again an ellipse': 'שוב אליפסה', 'the burn point stays on it': 'נקודת הפעימה נשארת', 'the change shows opposite': 'השינוי בצד הנגדי',
  'up': 'למעלה', 'the currency': 'המטבע', 'speed': 'מהירות', 'it has': 'יש לו', 'a circle needs': 'מעגל דורש',
  'Hohmann transfer': 'מעבר הוהמן', 'half a lap': 'חצי הקפה', 'more than 5 hours': 'יותר מחמש שעות', 'node': 'צומת',
  'same size': 'אותו גודל', 'what the engine adds': 'מה שהמנוע מוסיף', 'a new launch': 'שיגור מחדש', 'set at launch': 'נקבעת בשיגור',
  'low orbit': 'מסלול נמוך', 'geostationary altitude': 'גובה גאוסטציונרי', 'apogee of a transfer orbit': 'אפוגיאה של מסלול מעבר',
  'one kilometer up': 'קילומטר אחד למעלה', 'cheap: hundreds of them': 'זול: מאות כאלה', 'left to the launcher': 'משאירים למשגר',
  'avoided': 'נמנעים', 'a short burn changes the velocity': 'פעימה קצרה משנה את המהירות', 'fuel grows faster than Δv': 'הדלק גדל מהר יותר מה-Δv',
  'two forward burns, half a lap apart': 'שתי פעימות קדימה, בהפרש של חצי הקפה', 'Topic 5': 'נושא 5',
  'Station keeping and end-of-life disposal': 'תחזוקת מסלול וסילוק בסוף החיים', 'the price': 'המחיר', 'at the node, at right angles': 'בצומת, בניצב'
});

/* ------------------------------------------------------------------ shared bits */
const v4km = (n) => uw(n, 'km', 'ק״מ');
const v4kms = (n) => uw(n, 'km/s', 'ק״מ בשנייה');
const v4ms = (n) => uw(n, 'm/s', 'מטר בשנייה');
const v4min = (n) => uw(n, 'min', 'דקות');
const V4_DISP = (n) => '700 ' + n + 'px "Karantina", "STIX Two Text"';
// ch01_kit's topicTitle, the title shrunk to fit the frame
function v4title(t, t0, t1, kick, title, sub) {
  grp(window01(t, t0, t1, 0.7, 0.5), () => {
    kicker(T(kick), 640, 232, C.a);
    const tt = T(title), sz = Math.min(108, Math.floor(108 * 1160 / measure(tt, F.DISP(108))));
    text(tt, 640, 316, C.text, F.DISP(sz));
    const p = smooth(t, t0 + 0.5, 1.3), x0 = X(452), x1 = X(828);
    if (p > 0) arrow(x0, 386, x0 + (x1 - x0) * p, 386, C.star, 3);
    text(T(sub), 640, 446, C.ink2, F.UI(30, 600));
  });
}
function v4next(t, t0, kick, title, y) {
  grp(fade(t, t0, 0.6), () => {
    kicker(T(kick), 640, y, C.a);
    const s = T(title), w = measure(s, V4_DISP(64)), sz = w > 1160 ? Math.floor(64 * 1160 / w) : 64;
    text(s, 640, y + 52, C.text, V4_DISP(sz));
  });
}
// a gold pin standing on (x, y)
function v4pin(x, y, a) { grp(a, () => { line(x, y, x, y - 30, C.star, 2.4); dot(x, y - 34, 7, C.star); circle(x, y - 34, 7, C.text, 1.3); dot(x, y, 3, C.star); }); }
// a double arrow between two points
function v4dbl(x0, y0, x1, y1, col, p) { if (p <= 0) return; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2; arrowP(mx, my, x0, y0, p, col, 2.6); arrowP(mx, my, x1, y1, p, col, 2.6); }

/* ------------------------------------------------------------------ A: a burn and delta-v */
const V4A = { r0: 165, re: 70, oy: 330, w: 2 * Math.PI / 9 };
// the new orbit after a forward burn at the left point: perigee r0 there, apogee ra on the right; point at eccentric anomaly ea (counter-clockwise)
function v4ellPt(ox, oy, r0, ra, ea) { const a = (r0 + ra) / 2, e = (ra - r0) / (ra + r0), b = a * Math.sqrt(1 - e * e); return [ox - a * (Math.cos(ea) - e), oy + b * Math.sin(ea)]; }
function v4ell(ox, oy, r0, ra, p, col, lw, dash) {
  if (p <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  for (let j = 0; j <= 120; j++) { const q = v4ellPt(ox, oy, r0, ra, 2 * Math.PI * p * j / 120); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
  ctx.stroke(); ctx.restore();
}
function sceneA(t) {
  const sg = HE ? -1 : 1, ox = X(350), oy = V4A.oy, r0 = V4A.r0, tb = cue('a1', 2), cx = X(960), c0 = X(760), cw = 400;
  // the picture: the Earth, the circle, the satellite (parked at the burn point after the burn)
  const th = t < tb ? Math.PI - V4A.w * (tb - t) : Math.PI, sx = ox + r0 * Math.cos(th), sy = oy - r0 * Math.sin(th), vx = -Math.sin(th), vy = -Math.cos(th);
  const g3 = smooth(t, cue('a3', 1), Math.max(1.2, cue('a3', 2) - cue('a3', 1) + 0.8)), ra = 250 + 40 * g3;
  earth(ox, oy, V4A.re);
  circle(ox, oy, r0, C.a, 2.4);
  // a2: the new orbit, its pin, the far side lifted
  const ea = fade(t, cue('a2', 0), 0.3);
  if (ea > 0) {
    v4ell(ox, oy, r0, ra, smooth(t, cue('a2', 0), 1.4), C.b, 2.6);
    v4pin(ox - r0, oy, fade(t, cue('a2', 1), 0.4) * fadeOut(t, S('a4'), 0.5));
    grp(fadeOut(t, S('a4'), 0.5), () => v4dbl(ox + r0 + 4, oy, ox + ra - 4, oy, C.b, smooth(t, cue('a2', 2), 0.6)));
    if (t > cue('a2', 2)) { const q = v4ellPt(ox, oy, r0, ra, 2 * Math.PI * ((t - cue('a2', 2)) / 4.5 % 1)); grp(0.8 * fade(t, cue('a2', 2), 0.4), () => orbDot(q[0], q[1], C.b, 4)); }
  }
  // the velocity arrow (C.a) and, from the burn, its added part (C.c), longer as the push grows (a3)
  const L0 = 64, add = t < tb ? 0 : 34 * pop(t, tb, 0.35).s + 30 * g3;
  arrow(sx + vx * 12, sy + vy * 12, sx + vx * (12 + L0), sy + vy * (12 + L0), C.a, 3.4);
  if (add > 1) arrow(sx + vx * (12 + L0), sy + vy * (12 + L0), sx + vx * (12 + L0 + add), sy + vy * (12 + L0 + add), C.c, 4);
  burnFlash(sx, sy, t, tb, { dur: 0.7, s: 1.4, dir: Math.atan2(-vy, -vx) });
  sat(sx, sy, 1);
  // a3: not up (struck through); forward
  grp(fade(t, cue('a3', 0), 0.3) * fadeOut(t, S('a4') + 0.5, 0.5), () => {
    arrow(sx - 14, sy, sx - 92, sy, rgba(C.muted, 0.9), 3, [6, 5]); text(T('up'), sx - 104, sy + 1, C.muted, F.UI(20, 700), 'right');
    strike(sx - 76, sy - 16, sx - 34, sy + 16, smooth(t, cue('a3', 0) + 0.5, 0.4), C.d);
  });
  grp(fade(t, cue('a3', 1), 0.3) * fadeOut(t, S('a4') + 0.5, 0.5), () => text(T('forward'), sx - 20, sy + 70 + 0.5 * add, C.c, F.UI(22, 700), 'right'));
  // a4: the price tag on the push
  grp(fade(t, cue('a4', 1), 0.4), () => priceTag('Δv', sx - 64, sy + 78 + 0.5 * add, C.star, { font: FG(22, 700), swing: 0.08 * Math.sin(2.4 * (t - cue('a4', 1))) }));

  // the column at the reading-order end
  const col1 = fadeOut(t, S('a2'), 0.5);
  if (col1 > 0) grp(col1, () => {
    term('maneuver', cx, 140, C.c, 60, fade(t, cue('a1', 0), 0.4), smooth(t, cue('a1', 0) + 0.2, 0.6));
    grp(fade(t, cue('a1', 0) + 0.5, 0.4), () => text(T('in the course book: orbit correction'), cx, 198, C.muted, F.UI(18, 600)));
    grp(fade(t, cue('a1', 1), 0.4), () => {
      const bar = (y, w, col, lbl) => { text(T(lbl), c0, y - 24, C.ink2, F.UI(18, 700), AL('left')); ctx.save(); ctx.fillStyle = col; rrect(HE ? c0 - w : c0, y - 9, w, 18, 4); ctx.fill(); ctx.restore(); };
      bar(286, Math.max(6, cw * 5 / 92 * smooth(t, cue('a1', 1), 0.5)), C.c, 'engine: minutes');
      bar(352, cw * smooth(t, cue('a1', 1) + 0.25, 0.9), rgba(C.a, 0.8), 'one lap: 92 minutes');
    });
    term('burn', cx, 450, C.c, 60, fade(t, tb, 0.4), smooth(t, tb + 0.2, 0.6));
  });
  // a2, a3: the three rules
  const col2 = fade(t, S('a2') + 0.4, 0.5) * fadeOut(t, S('a4'), 0.5);
  if (col2 > 0) grp(col2 * (1 - 0.5 * fade(t, S('a3'), 0.6)), () => {
    text(T('three rules for a burn'), cx, 120, C.star, F.UI(24, 700));
    ['again an ellipse', 'the burn point stays on it', 'the change shows opposite'].forEach((s, k) => grp(fade(t, cue('a2', k), 0.4), () => {
      const y = 200 + 100 * k; card(c0 - (HE ? cw : 0), y - 36, cw, 72, null, 'e6');
      circle(X(796), y, 20, C.star, 2); text(String(k + 1), X(796), y + 2, C.star, F.NUM(28));
      text(T(s), X(830), y, k === 1 ? C.star : C.b, F.UI(21, 700), AL('left'));
    }));
  });
  // a4: delta-v, the currency, the same price for any size
  const col3 = fade(t, cue('a4', 0), 0.4);
  if (col3 > 0) grp(col3, () => {
    const p = pop(t, cue('a4', 0), 0.5);
    popAt(p, cx, 200, () => { text('Δv', cx, 200, C.c, V4_DISP(120)); text(T('m/s'), cx, 280, C.ink2, F.UI(26, 700)); });
    term('the currency', cx, 360, C.star, 52, fade(t, cue('a4', 1), 0.4), smooth(t, cue('a4', 1) + 0.2, 0.6));
    grp(fade(t, cue('a4', 2), 0.3), () => {
      [[cx - sg * 100, 0.75], [cx + sg * 90, 1.7]].forEach((q, j) => {
        saticon(q[0], 460, q[1], 0); arrowP(q[0] + sg * 14 * q[1], 460, q[0] + sg * (14 * q[1] + 46), 460, smooth(t, cue('a4', 2) + 0.1 * j, 0.4), C.c, 3);
        priceTag('Δv', q[0], 520, C.star, { font: FG(18, 700), swing: 0.06 * Math.sin(2.6 * t + j) });
      });
      text('=', cx - sg * 5, 520, C.text, F.SN(28));
    });
  });
}

/* ------------------------------------------------------------------ B: the Hohmann transfer, to scale (1 px = 50 km) */
const V4B = { cx: 640, cy: 300, k: 0.02 };
function v4times() {   // the satellite's clock: the second burn half a transfer orbit after the first one comes round again
  const tb1 = cue('b2', 0), tb2 = cue('b4', 0), hT = (tb2 - tb1) / 3, R1 = K4.RE + 420, R2 = K4.RE + 4500, sc = hT / (K4.period((R1 + R2) / 2) / 2);
  return { tb1: tb1, tb2: tb2, hT: hT, P1: K4.period(R1) * sc, P2: K4.period(R2) * sc };
}
function sceneB(t) {
  const sg = HE ? -1 : 1, { cx, cy } = V4B, Q = v4times(), z38 = cue('b6', 1) - 0.8, zoom = smooth(t, z38, 1.1), keep = fadeOut(t, z38 - 0.2, 0.4);
  const k = Math.exp(Math.log(V4B.k) + (Math.log(250 / K4.R_GEO) - Math.log(V4B.k)) * zoom);
  const lifts = smooth(t, cue('b4', 1), 1.4), b5 = fade(t, cue('b5', 0), 0.5);
  // the satellite now
  let sat0 = null;
  if (t < Q.tb1) sat0 = { on: 'in', M: 2 * Math.PI * (t - Q.tb1) / Q.P1 };
  else if (t < Q.tb2) sat0 = { on: 'tr', M: Math.PI * (t - Q.tb1) / Q.hT };
  else sat0 = { on: 'out', M: Math.PI + 2 * Math.PI * (t - Q.tb2) / Q.P2 };
  // the 4,500 km picture (fades as the view zooms out)
  let V = null;
  grp(keep, () => {
    const ellA = (1 - fade(t, cue('b4', 1), 0.4)) + b5;
    V = transferView(cx, cy, k, {
      h1: 420, h2: 4500, outer: fade(t, cue('b1', 1), 0.5), outerSolid: smooth(t, cue('b4', 2), 0.6),
      ell: ellA > 0.01 ? clamp((t - Q.tb1) / Q.hT) * Math.min(1, ellA) : 0, full: fade(t, Math.min(Q.tb1 + Q.hT, cue('b3', 0)), 0.5) * (1 - fade(t, cue('b4', 1), 0.4)),
      b1: t > Q.tb1 ? smooth(t, Q.tb1, 0.4) : 0, b2: t > Q.tb2 ? smooth(t, Q.tb2, 0.4) : 0, sat: sat0
    });
    // b4: the perigee side lifts onto the outer ring
    if (lifts > 0 && t < cue('b4', 2) + 0.7) grp(fade(t, cue('b4', 1), 0.25) * (1 - smooth(t, cue('b4', 2), 0.6)), () => {
      const R1 = K4.RE + 420 + (4500 - 420) * lifts, R2 = K4.RE + 4500, a = (R1 + R2) / 2, e = (R2 - R1) / (R1 + R2), b = a * Math.sqrt(1 - e * e);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(cx + (R2 - a) * k, cy, a * k, b * k, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
    });
  });
  if (!V) V = transferView(cx, cy, k, { h1: 420, h2: 4500, inner: 0, outer: 0, earth: false });
  burnFlash(V.peri[0], V.peri[1], t, Q.tb1, { dur: 0.7, s: 1.3, dir: -Math.PI / 2 });
  burnFlash(V.apo[0], V.apo[1], t, Q.tb2, { dur: 0.7, s: 1.3, dir: Math.PI / 2 });
  // b1: readouts by the inner ring (at the burn point's side) and the outer one
  grp(fade(t, cue('b1', 0), 0.4) * fadeOut(t, Q.tb1, 0.5), () => {
    const rw = HE ? measure(v4kms('7.66'), F.SN(34)) + 52 : 220, w1 = readout(T('altitude'), v4km('420'), 190, 230, C.a, rw); readout(T('speed'), v4kms('7.66'), 190, 350, C.a, rw);
    line(190 + w1 / 2, 290, V.peri[0] - 10, 290, hx(C.a, '66'), 1.2, [3, 4]);
  });
  grp(fade(t, cue('b1', 1), 0.4) * fadeOut(t, cue('b2', 3), 0.5), () => readout(T('altitude'), v4km('4,500'), 1090, 150, C.c, HE ? undefined : 220));
  // b2: the first burn, its price, perigee and apogee
  grp(keep * fade(t, Q.tb1 + 0.2, 0.4), () => {
    tagPad(HE ? ltr('Δv₁ = 839') + ' מטר בשנייה' : 'Δv₁ = 839 m/s', V.peri[0] - 14, V.peri[1] + 44, C.c, FG(18, 700), 'right');
    grp(fade(t, cue('b2', 2), 0.4) * fadeOut(t, S('b6'), 0.5), () => tagPad('perigee', V.peri[0] - 14, V.peri[1] - 26, C.d, F.UI(17, 700), 'right'));
  });
  grp(keep * fade(t, cue('b2', 3), 0.4), () => tagPad(HE ? 'אפוגיאה, ' + ltr('4,500') + ' ק״מ' : 'apogee, 4,500 km', V.apo[0] + 14, V.apo[1] + 26, C.a, F.UI(17, 700), 'left'));
  // b3: back down each lap; too slow at apogee
  grp(fade(t, cue('b3', 1), 0.4) * fadeOut(t, Q.tb2 + 0.6, 0.5), () => {
    const rw = HE ? measure(v4kms('5.31'), F.SN(34)) + 52 : 220;
    readout(T('it has'), v4kms('5.31'), 1090, 394, C.d, rw); readout(T('a circle needs'), v4kms('6.06'), 1090, 506, C.c, rw);
    dot(V.apo[0], V.apo[1], 5, C.star);
  });
  // b4: the second burn
  grp(keep * fade(t, Q.tb2 + 0.2, 0.4), () => tagPad(HE ? ltr('Δv₂ = 745') + ' מטר בשנייה' : 'Δv₂ = 745 m/s', V.apo[0] + 14, V.apo[1] - 44, C.c, FG(18, 700), 'left'));
  // b5: the name, half a lap, the sum, the time
  grp(keep * b5, () => {
    term('Hohmann transfer', 640, 40, C.b, 50, 1, smooth(t, cue('b5', 0) + 0.2, 0.6));
    const bot = V.pTr(Math.PI / 2);
    line(bot[0], bot[1] + 8, bot[0], 528, hx(C.b, '99'), 1.2, [3, 4]); tagPad('half a lap', bot[0], 548, C.b, F.UI(18, 700));
    grp(fade(t, cue('b5', 1), 0.4), () => {   // in Hebrew the unit goes under the sum, clear of the outer ring
      numChip(HE ? ltr('839 + 745 = 1,584') : '839 + 745 = 1,584 m/s', 1272, 400, C.c, 'right');
      if (HE) text('מטר בשנייה', 1250, 446, C.c, F.UI(19, 700), 'right');
    });
    grp(fade(t, cue('b5', 2), 0.4), () => clockChip(v4min('69'), 1272, HE ? 500 : 476, C.star, (t - cue('b5', 2)) * 0.3, 'right'));
  });
  // b6: a kilometer of altitude in low orbit, then out to the geostationary orbit
  grp(fade(t, cue('b6', 0), 0.4) * fadeOut(t, z38 - 0.2, 0.4), () => {
    const lx = 175, ly = 280, lr = 112;
    lensInset(lx, ly, lr, () => {
      const R0 = 900, cyE = ly + R0 + 50, yA = (h) => (x) => cyE - Math.sqrt((R0 + h) * (R0 + h) - (x - lx) * (x - lx));
      ctx.save(); ctx.beginPath(); ctx.arc(lx, cyE, R0, 0, 2 * Math.PI); ctx.fillStyle = C.panel; ctx.fill(); ctx.restore();
      [[0, C.a, null], [70, C.c, [6, 5]]].forEach((q) => { ctx.save(); ctx.strokeStyle = q[1]; ctx.lineWidth = 2.4; if (q[2] && t < cue('b6', 0) + 1.0) ctx.setLineDash(q[2]); ctx.beginPath(); for (let x = lx - lr; x <= lx + lr; x += 8) { const y = yA(q[0])(x) - 30; x === lx - lr ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore(); });
      const st = smooth(t, cue('b6', 0) + 0.3, 0.8), y0 = yA(0)(lx) - 30, y1 = yA(70)(lx) - 30;
      arrowP(lx, y0 - 4, lx, y1 + 4, st, C.c, 3);
      text(v4km('420'), lx + 12, y0 + 18, C.a, F.SN(15), 'left'); text(v4km('440'), lx + 12, y1 - 16, C.c, F.SN(15), 'left');
    }, { col: C.ink2, from: [V.pIn(-0.5)[0], V.pIn(-0.5)[1], 10] });
    tagPad(HE ? ltr('20') + ' ק״מ = ' + ltr('11') + ' מטר בשנייה' : '20 km = 11 m/s', lx, ly + lr + 28, C.c, FG(19, 700));
    text(HE ? ltr('1') + ' ק״מ ≈ ' + ltr('0.5') + ' מטר בשנייה' : '1 km ≈ 0.5 m/s', lx, ly + lr + 66, C.text, FG(21, 700));
  });
  if (zoom > 0) grp(fade(t, z38, 0.3), () => {
    const G = transferView(cx, cy, k, { h1: 420, h2: K4.R_GEO - K4.RE, outer: 1, ell: smooth(t, z38 + 0.5, 0.9), b1: smooth(t, z38 + 0.5, 0.3), b2: smooth(t, z38 + 1.3, 0.3), arrowLen: 40 });
    circle(cx, cy, (K4.RE + 4500) * k, rgba(C.c, 0.5 * (1 - zoom)), 1.6);
    grp(fade(t, cue('b6', 1), 0.3), () => { tagPad(v4ms('3,849'), G.apo[0] + 16, G.apo[1] - 28, C.c, FG(20, 700), 'left'); clockChip(T('more than 5 hours'), G.apo[0] + 10, G.apo[1] + 40, C.star, (t - z38) * 0.4, 'left'); });
  });
}

/* ------------------------------------------------------------------ C: changing inclination */
const V4C = { inc1: 30, inc2: 48, node: 20, rho: 1.35 };
function sceneC(t) {
  const sg = HE ? -1 : 1, gx = X(300), gy = 280, tb = cue('c1', 2) + 0.5;
  const G = globe(gx, gy, 130, { lat0: 22, lon0: 0, grid: 0.8 });
  const r1 = orbit3d(G, V4C.inc1, V4C.node, { rho: V4C.rho, col: C.a, w: 2.4, far: 0.35 });
  const r2 = orbit3d(G, V4C.inc2, V4C.node, { rho: V4C.rho, col: C.c, w: 2.2, far: 0.3, dash: [7, 6], a: fade(t, cue('c1', 0), 0.5) });
  const np = r1.nodeP;
  // c5: the launch trail bending into the ring
  grp(fade(t, cue('c5', 0), 0.3), () => {
    const p = smooth(t, cue('c5', 0), 1.2), q0 = G.P(18, V4C.node - 45, 1), pts = [];
    for (let j = 0; j <= 30; j++) { const s = j / 30 * Math.max(0.03, p), u = -2.1 + 1.15 * s, q = r1.pt(u), w = Math.pow(1 - s, 1.6); pts.push([q.x * (1 - w) + q0.x * w, q.y * (1 - w) + q0.y * w]); }
    ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach((q, j) => j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); ctx.restore();
    const e = pts[pts.length - 1], e0 = pts[pts.length - 2];
    grp(fadeOut(t, cue('c5', 0) + 1.3, 0.5), () => { ctx.save(); ctx.translate(e[0], e[1]); ctx.rotate(Math.atan2(e[1] - e0[1], e[0] - e0[0]) + Math.PI / 2); rocketIcon(0, 0, 0.8); ctx.restore(); });
    grp(fade(t, cue('c5', 0) + 0.6, 0.4), () => chip(T('set at launch'), gx, gy + 196, C.star));
  });
  // the satellite: along ring 1 to the node, the burn, then along ring 2
  const u1 = -2.4 * (1 - clamp((t - S('T2')) / (cue('c1', 1) - S('T2'))));
  const sp = t < tb ? r1.pt(u1) : r2.pt(2 * Math.PI * (t - tb) / 9);
  // c1: the node, the burn at right angles
  grp(fade(t, cue('c1', 1), 0.4), () => { dot(np.x, np.y, 7, C.star); circle(np.x, np.y, 7, C.text, 1.4); tagPad('node', np.x - 26, np.y + 28, C.star, F.UI(17, 700), 'right'); });
  const q1 = r1.pt(0.04), q2 = r2.pt(0.04), d1 = [q1.x - np.x, q1.y - np.y], l1 = Math.hypot(d1[0], d1[1]) || 1, v = [d1[0] / l1, d1[1] / l1];
  const s2 = Math.sign(v[0] * (q2.y - np.y) - v[1] * (q2.x - np.x)) || 1, nrm = [-v[1] * s2, v[0] * s2];
  grp(fade(t, cue('c1', 2), 0.4) * fadeOut(t, S('c3'), 0.6), () => {
    arrow(np.x, np.y, np.x + v[0] * 74, np.y + v[1] * 74, C.a, 3.2);
    arrowP(np.x, np.y, np.x - nrm[0] * 60, np.y - nrm[1] * 60, smooth(t, cue('c1', 2) + 0.2, 0.5), C.c, 3.6);
    rightAngle(np.x, np.y, v[0], v[1], -nrm[0], -nrm[1], 13, C.ink2);
  });
  burnFlash(np.x, np.y, t, tb - 0.2, { dur: 0.6, s: 1.1, dir: Math.atan2(nrm[1], nrm[0]) });
  if (!sp.hid) sat(sp.x, sp.y, 1);
  // the velocity triangle (a diagram: not mirrored)
  const tx = HE ? 310 : 590, ty = 410, L = 300, tri = fadeOut(t, cue('c5', 0), 0.5);
  const deg = 20 * smooth(t, cue('c2', 1), 0.8) - 19 * smooth(t, cue('c3', 1), 1.2) + 59 * smooth(t, cue('c4', 1), 1.4);
  if (tri > 0) grp(tri, () => {
    const VT = velTriangle(tx, ty, { v: 7.66, deg: Math.max(0.01, deg), L: L, before: fade(t, cue('c2', 0), 0.4), after: fade(t, cue('c2', 1), 0.4), burn: smooth(t, cue('c3', 0), 0.8) });
    const blx = Math.max(VT.tipB[0], VT.tipA[0]) + 14, bly = (VT.tipB[1] + VT.tipA[1]) / 2;
    [['what the engine adds', fade(t, cue('c3', 0) + 0.5, 0.4) * fadeOut(t, cue('c3', 1), 0.3)], [v4ms('134'), fade(t, cue('c3', 1) + 1.2, 0.3) * fadeOut(t, cue('c4', 1), 0.3)],
     [v4kms('7.66'), fade(t, cue('c4', 1) + 1.4, 0.3)]].forEach((b) => { if (b[1] > 0) tagPad(b[0], blx, bly, C.c, F.UI(18, 700), 'left', b[1]); });
    grp(fade(t, cue('c2', 0) + 0.3, 0.4), () => text(v4kms('7.66'), tx + L * 0.5, ty + 50, C.a, F.SN(20)));
    grp(fade(t, cue('c2', 1) + 0.6, 0.4) * fadeOut(t, cue('c3', 0), 0.4), () => chip(T('same size'), tx + L * 0.55, ty - 168, C.a));
    grp(fade(t, cue('c3', 0) + 0.4, 0.5), () => bigFormula(['Δ', 'v', '=', '2', '·', 'v', '·', 'sin ', '(', 'Δ', 'i', '/', '2', ')'], tx + L * 0.5, ty + 104, 32, C.text, 'center', { 0: { col: C.c }, 1: { col: C.c } }));
    // c4: the same price raises the orbit by more than 200 km; sixty degrees: a new launch
    const gx2 = HE ? 165 : tx + L + 240;
    grp(fade(t, cue('c4', 0), 0.4) * fadeOut(t, cue('c4', 2) - 0.2, 0.4), () => {
      const cyg = 200; earth(gx2, cyg, 16); circle(gx2, cyg, 30, C.a, 1.8); circle(gx2, cyg, 46, C.c, 1.8);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(gx2 + 8, cyg, 38, 37, 0, 0, Math.PI); ctx.stroke(); ctx.restore();
      text(v4ms('134'), gx2, cyg + 72, C.c, FG(19, 700)); text(HE ? '= ' + ltr('+200') + ' ק״מ ויותר' : '= +200 km and more', gx2, cyg + 102, C.c, FG(18, 700));
    });
    grp(fade(t, cue('c4', 2), 0.3), () => { rocketIcon(gx2, 238, 1.6); line(gx2 - 30, 274, gx2 + 30, 274, C.ink2, 3); text(T('a new launch'), gx2, 302, C.text, F.UI(19, 700)); });
  });
  // c5: ten degrees, three places: slower is cheaper
  grp(fade(t, cue('c5', 1), 0.4), () => {
    const x0 = HE ? 720 : 560, hd = HE ? 'שינוי נטייה של ' + ltr('10°') : '10° plane change';
    text(hd, HE ? x0 : x0, 120, C.star, F.UI(24, 700), AL('left'));
    [['low orbit', 7.66, '1,335'], ['geostationary altitude', 3.07, '536'], ['apogee of a transfer orbit', 1.62, '282']].forEach((r, j) => grp(fade(t, cue('c5', 1) + 0.35 * j, 0.4), () => {
      const y = 200 + 120 * j, len = 38 * r[1];
      text(T(r[0]), x0, y - 26, C.ink2, F.UI(19, 700), AL('left'));
      arrow(x0, y + 4, x0 + sg * len, y + 4, C.a, 3.2);
      priceTag(v4ms(r[2]), x0 + sg * (len + 66), y + 4 + 22, C.d, { font: FG(18, 700) });
    }));
  });
}

/* ------------------------------------------------------------------ D: what is cheap and what is expensive */
const V4_RUNGS = () => [
  { label: 'one kilometer up', val: v4ms('0.56'), note: HE ? 'דלק ' + ltr('0.03%') : 'fuel 0.03%', dv: 0.56 },
  { label: HE ? ltr('420 → 440') + ' ק״מ' : '420 → 440 km', val: v4ms('11'), note: HE ? 'דלק ' + ltr('0.5%') : 'fuel 0.5%', dv: 11.26 },
  { label: HE ? 'שינוי נטייה של ' + ltr('1°') : '1° plane change', val: v4ms('134'), note: HE ? 'דלק ' + ltr('6%') : 'fuel 6%', dv: 134 },
  { label: HE ? ltr('420 → 800') + ' ק״מ' : '420 → 800 km', val: v4ms('206'), note: HE ? 'דלק ' + ltr('9%') : 'fuel 9%', dv: 206 },
  { label: HE ? ltr('10°') + ' במסלול נמוך' : '10° in low orbit', val: v4ms('1,335'), note: HE ? 'דלק ' + ltr('46%') : 'fuel 46%', dv: 1335 },
  { label: HE ? ltr('420') + ' ק״מ ← מסלול גאוסטציונרי' : '420 km → GEO', val: v4ms('3,849'), note: HE ? 'דלק ' + ltr('83%') : 'fuel 83%', dv: 3849 }];
function sceneD(t) {
  const sg = HE ? -1 : 1, fold = smooth(t, S('d2') - 0.1, 0.8);
  // d1: the fuel curve
  if (fold < 1) grp(1 - fold, () => {
    const dv = 100 + 3900 * smooth(t, cue('d1', 2) - 0.7, 1.3);
    fuelGraph(250, 200, 780, 290, { upTo: smooth(t, cue('d1', 0), 1.4), dot: t > cue('d1', 1) ? dv : null, dotLabel: dv < 150 ? '4.5%' : dv > 3950 ? '84%' : Math.round(K5.propFrac(dv, K5.ISP_HYD) * 100) + '%', bar: fade(t, cue('d1', 1), 0.5), barDv: t > cue('d1', 1) ? dv : 0 });
  });
  // d2 to d4: the ladder; the verdicts at the reading-order end
  if (fold > 0) grp(fold, () => {
    const lx = HE ? 440 : 200, lw = 640, ly = 106, gap = 74, rungs = V4_RUNGS(), half = cue('d3', 1);
    const show = [S('d2') + 0.3, cue('d2', 0), S('d3') - 0.4, S('d3') - 0.2, cue('d3', 0), cue('d3', 2)];
    const lit = [[cue('d4', 0), C.c], [cue('d2', 1), C.c], [cue('d4', 2), C.d], [cue('d4', 1), C.b], [cue('d3', 0), C.d], [cue('d3', 2), C.b]];
    rungs.forEach((r, j) => { r.a = fade(t, show[j], 0.4); r.col = lit[j][1]; r.lit = 0.25 + 0.75 * fade(t, lit[j][0], 0.4); });
    const note4 = rungs[4].note; if (t > half) rungs[4].note = null;
    const PL = priceLadder(lx, ly, lw, rungs, { gap: gap, axis: fade(t, S('d2') + 0.3, 0.5) });
    // d2: the scale's steps, each ten times the one before
    const ya = PL.y(rungs.length - 1) + gap * 0.62;
    grp(fadeOut(t, S('d3') - 0.3, 0.5), () => [1, 10, 100].forEach((v, j) => {
      const t0 = cue('d2', 1) + 0.7 + 0.55 * j, p = smooth(t, t0, 0.45), xa = PL.X(v), xb = PL.X(v * 10), mx = (xa + xb) / 2, r = (xb - xa) / 2;
      if (p <= 0) return;
      ctx.save(); ctx.strokeStyle = hx(C.star, 'cc'); ctx.lineWidth = 1.8; ctx.beginPath();
      ctx.ellipse(mx, ya + 28, r - 4, 18, 0, Math.PI, Math.PI * (1 - p), true);
      ctx.stroke(); ctx.restore();
      grp(fade(t, t0 + 0.3, 0.3), () => text('×10', mx, ya + 62, C.star, F.SN(15)));
    }));
    // d3: nearly half the satellite
    if (t > half) { const nx = HE ? lx + lw : lx, ny = PL.y(4) + 8 + 14; grp(1 - fade(t, half, 0.3), () => text(T(note4), nx, ny, C.muted, F.UI(15, 600), AL('left'))); popAt(pop(t, half, 0.4), nx + sg * 30, ny, () => text(T(note4), nx, ny, C.d, F.UI(17, 800), AL('left'))); }
    // d4: three verdicts
    const vx = HE ? 215 : 1065, ends = rungs.map((r, j) => { const xe = PL.X(r.dv), vw = measure(T(r.val), FG(18, 700)); return HE ? lx - 10 : (xe + 12 + vw > lx + lw + 70 ? lx + lw : xe + 12 + vw) + 10; });
    [['cheap: hundreds of them', C.c, [0, 1], 0.5], ['left to the launcher', C.b, [3, 5], 4.4], ['avoided', C.d, [2, 4], 2.6]].forEach((v, j) => grp(fade(t, cue('d4', j === 0 ? 0 : j === 1 ? 1 : 2), 0.4), () => {
      const yc = ly + v[3] * gap, c = chip(T(v[0]), vx, yc, v[1]), xe = HE ? c.x + c.w : c.x;
      v[2].forEach((jj) => { const p = smooth(t, cue('d4', j) + 0.1, 0.5); partLine(xe, yc, ends[jj], PL.y(jj), p, hx(v[1], 'cc'), 1.6); dot(ends[jj], PL.y(jj), 3, v[1]); });
    }));
  });
}

/* ------------------------------------------------------------------ E: three things to take away; the next topic */
function sceneE(t) {
  const sg = HE ? -1 : 1;
  takeaways(t, S('e1'), S('e4'), [
    (x, y) => {
      const ex = x + sg * 46; earth(ex, y, 8); circle(ex, y, 26, C.a, 1.8);
      const fl = (t - cue('e1', 0)) % 2.2, px = ex - 26;
      if (fl < 0.6) burnFlash(px, y, fl, 0, { dur: 0.6, s: 0.6, dir: -Math.PI / 2 });
      arrow(px, y + 2, px, y + 22, C.c, 2.4); sat(px, y, 1);
      const w1 = itemText('a short burn changes the velocity', x + sg * 104, y, C.text, 28);
      priceTag('Δv', x + sg * (104 + w1 + 50), y + 14, C.star, { font: FG(18, 700), swing: 0.06 * Math.sin(2.2 * t) });
      const w2 = itemText('fuel grows faster than Δv', x + sg * 104, y + 40, C.ink2, 20);
      const bx = HE ? x - 104 - w2 - 66 : x + 104 + w2 + 14, P = plotBox(bx, y + 28, 52, 26, { x0: 0, x1: 4000, y0: 0, y1: 1 });
      line(bx, y + 24, bx, y + 54, C.muted, 1.2); line(bx, y + 54, bx + 56, y + 54, C.muted, 1.2);
      P.curve((dv) => K5.propFrac(dv, K5.ISP_HYD), 0, 4000, 30, C.d, 2.2, null, smooth(t, cue('e1', 0) + 0.8, 1.0));
    },
    (x, y) => {
      const ex = x + sg * 46, r1 = 16, r2 = 30, at = (r1 + r2) / 2, e = (r2 - r1) / (r1 + r2), p = smooth(t, cue('e2', 0) + 0.3, 1.2);
      earth(ex, y, 8); circle(ex, y, r1, C.a, 1.6); circle(ex, y, r2, C.c, 1.6);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.2; ctx.beginPath();
      for (let j = 0; j <= 30; j++) { const ea = Math.PI * p * j / 30, nu = K4.trueAnom(ea, e), r = at * (1 - e * Math.cos(ea)); j ? ctx.lineTo(ex - r * Math.cos(nu), y + r * Math.sin(nu)) : ctx.moveTo(ex - r * Math.cos(nu), y + r * Math.sin(nu)); }
      ctx.stroke(); ctx.restore();
      arrowP(ex - r1, y, ex - r1, y + 14, smooth(t, cue('e2', 0) + 0.3, 0.3), C.c, 2.2); arrowP(ex + r2, y, ex + r2, y - 14, smooth(t, cue('e2', 1), 0.3), C.c, 2.2);
      const w1 = itemText('two forward burns, half a lap apart', x + sg * 104, y, C.text, 28);
      grp(fade(t, cue('e2', 2), 0.4), () => chip(T('Hohmann transfer'), x + sg * (104 + w1 + 22), y, C.b, AL('left')));
      itemText(HE ? ltr('1') + ' ק״מ ≈ ' + ltr('0.5') + ' מטר בשנייה' : '1 km ≈ 0.5 m/s', x + sg * 104, y + 40, C.ink2, 20);
    },
    (x, y) => {
      const bx = HE ? x - 86 : x + 6, a = 24 * D2R, L2 = 70, yy = y + 18;
      arrow(bx, yy, bx + L2, yy, C.a, 2.2); arrow(bx, yy, bx + L2 * Math.cos(a), yy - L2 * Math.sin(a), C.a, 2, [5, 4]);
      arrowP(bx + L2, yy, bx + L2 * Math.cos(a), yy - L2 * Math.sin(a), smooth(t, cue('e3', 0) + 0.3, 0.6), C.c, 2.4);
      const f = ['Δ', 'v', '=', '2', '·', 'v', '·', 'sin ', '(', 'Δ', 'i', '/', '2', ')'], fw = mRow(f, 28).w;
      bigFormula(f, HE ? x - 104 - fw : x + 104, y, 28, C.text, 'left', { 0: { col: C.c }, 1: { col: C.c } });
      grp(fade(t, cue('e3', 1), 0.4), () => itemText('at the node, at right angles', x + sg * 104, y + 40, C.ink2, 20));
      const pl = HE ? ltr('1° = 134') + ' מטר בשנייה' : '1° = 134 m/s', pw = measure(pl, FG(18, 700)) + 44;
      grp(fade(t, cue('e3', 2), 0.4), () => priceTag(pl, x + sg * (104 + fw + 30 + pw / 2), y + 14, C.d, { font: FG(18, 700), swing: 0.06 * Math.sin(2.2 * (t - cue('e3', 2))) }));
    }
  ], [cue('e1', 0), cue('e2', 0), cue('e3', 0)]);
  // e4, e5: a satellite and its fuel gauge, burn after burn; the days run on
  const e4 = fade(t, S('e4') + 0.2, 0.5);
  if (e4 > 0) grp(e4, () => {
    const up = smooth(t, S('e5'), 0.8), sx = 640 - sg * 70, sy = 240 - 60 * up, gx = 640 + sg * 90;
    const n = t < cue('e4', 0) ? 0 : Math.floor((t - cue('e4', 0)) / 0.75) + 1, last = cue('e4', 0) + 0.75 * (n - 1);
    const lvl = Math.max(0, 0.85 - 0.11 * Math.min(n, 7) - 0.12 * smooth(t, cue('e5', 1) - 0.3, 0.6));
    saticon(sx, sy, 2.2, 0);
    if (n > 0 && t < cue('e5', 1) + 0.3) burnFlash(sx - 40, sy, t, last, { dur: 0.5, s: 0.9, dir: Math.PI });
    fuelGauge(gx, sy + 26, 1.4, lvl, { label: 'fuel', labelCol: lvl < 0.1 ? C.d : C.ink2 });
    grp(fade(t, cue('e4', 1), 0.4) * fadeOut(t, S('e5'), 0.5), () => {
      const days = Math.min(14, Math.floor((t - cue('e4', 1)) * 6)), w = 560, x0 = X(640 - w / 2 - 30);
      calendarStrip(x0, 400, w, 14, (i) => i < days, C.a);
      qMark(X(640 + w / 2 + 10), 400, 70, C.star, fade(t, cue('e4', 1) + 1.0, 0.4));
    });
  });
  v4next(t, cue('e5', 0), 'Topic 5', 'Station keeping and end-of-life disposal', 440);
}

const VIDEO = makeVideo({
  init() {
    k5Fonts();
    TAGS.push([S('a1'), S('T1'), ['not to scale']]);
    TAGS.push([S('T1'), S('T2'), ['distances to scale']]);
    TAGS.push([S('T2'), S('T3'), ['not to scale']]);
  },
  scenes(t) {
    v4title(t, 0, S('a1') + 0.2, 'Chapter 5 · Topic 4 · Summary', 'Maneuvers', 'How do you move a satellite from orbit to orbit, and what does it cost?');
    if (t > S('a1') - 0.1 && t < S('T1') + 0.7) grp(fade(t, S('a1'), 0.5) * fadeOut(t, S('T1'), 0.5), () => sceneA(t));
    if (t > S('T1') && t < S('T2') + 0.7) grp(fade(t, S('T1') + 0.1, 0.5) * fadeOut(t, S('T2'), 0.5), () => sceneB(t));
    if (t > S('T2') && t < S('T3') + 0.7) grp(fade(t, S('T2') + 0.1, 0.5) * fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t > S('T3') && t < S('T4') + 0.7) grp(fade(t, S('T3') + 0.1, 0.5) * fadeOut(t, S('T4'), 0.5), () => sceneD(t));
    if (t > S('T4')) sceneE(t);
  }
});
window.VIDEO = VIDEO;
