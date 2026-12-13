/* Apollo chapter 2 summary video, "From the numbers to the orbit" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch02_summary_script.py. Storyboard: courses/apollo/chapters/02-orbital-elements/
   videos/plan.md, section 5.7. Timeline: courses/apollo/chapters/02-orbital-elements/videos/summary/timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js and ch02_kit.js. Every time is a row start S(), a cue() or a row end: no absolute seconds.
   Layout (reading order, mirrored in Hebrew): the four question chips in a column at X(130), the picture at X(575), the
   readouts in a column at X(1045). The line of digits (never mirrored) stays at the top (y = 110) through sections A to D;
   each group takes its colour when it is read. Diagrams, the 3D scene, bars and the TLE card are never mirrored.
   Scenes: S title, the line types in · A the line goes up, the question, four questions (1 or 2 numbers each), a small Earth
   and a placeholder orbit · B size and shape (2D): a generic ellipse with the Earth at a focus; n = 14.12 laps a day, one
   lap in 102 min; the third law: a = 7,232 km, the orbit to scale (about 860 km up); e = 0.0008546, the focus about 6 km
   from the centre (a magnifier), almost a circle; an inset with the second law · C the plane (3D, not to scale, the ring at
   1.6 Earth radii): i = 99.0 degrees, nearly polar and retrograde; Omega = 272.7 degrees east of the vernal equinox; fixed
   relative to the stars, the Earth turns inside · D omega = 223.2 degrees to the perigee; M = 136.9 degrees, 38% of the
   period; 223 + 137 = 360: at the epoch (Nov 16, 1997) the satellite was at the ascending node, heading north; locks on five
   groups; the poster (d4); position and velocity · E the line is line 2 of a TLE: one moment; a propagator; the prediction
   drifts along the orbit, an expiration date; the ideal model (no flattening, atmosphere, Sun, Moon); five constant
   elements drift in reality: chapter 5 · F your turn: another line, an identity card; a seventh, empty slot; the Earth turns
   under the fixed ring: which place is under the satellite? A person looks up; next chapter: the orbit relative to the ground.
   Numbers: NOAA 14 (CelesTrak documentation): i 99.0090, Omega 272.6745, e 0.0008546, omega 223.1686, M 136.8816 degrees,
   n 14.11711747 laps a day; a = aOfN(n) = 7,232 km; c = e a = 6.2 km; 136.8816 / 360 = 38%; epoch 97320.909 = Nov 16, 1997. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 2 · SUMMARY': 'פרק 2 · סיכום', 'From the numbers to the orbit': 'מהמספרים אל המסלול',
  'How do you describe a whole orbit in six numbers?': 'איך מתארים מסלול שלם בשישה מספרים?', 'questions': 'שאלות',
  'size and shape': 'גודל וצורה', 'the line that opened the chapter': 'השורה שפתחה את הפרק', 'the plane': 'המישור', '1 or 2 numbers': '1 או 2 מספרים', 'focus': 'מוקד', 'center': 'מרכז',
  'laps per day': 'הקפות ביממה', "Kepler's third law": 'החוק השלישי של קפלר', 'period': 'זמן המחזור', 'height': 'גובה',
  'under one thousandth': 'קטן מאלפית', 'almost a circle': 'כמעט מעגל', 'second law': 'החוק השני', 'perigee': 'פריגיאה',
  'apogee': 'אפוגיאה', 'fast': 'מהר', 'slow': 'לאט', 'almost polar': 'כמעט קוטבי', 'retrograde': 'רטרוגרדי',
  'vernal equinox': 'נקודת האביב', 'ascending node': 'צומת עולה', 'east of the vernal equinox': 'מזרחה מנקודת האביב',
  'how much it is tilted': 'כמה נטוי', 'which direction': 'לאיזה כיוון', 'fixed relative to the stars': 'קבוע ביחס לכוכבים',
  '38% of the period': '38% מזמן המחזור', 'north': 'צפונה', 'epoch · Nov 16, 1997': 'זמן הייחוס · 16 בנובמבר 1997',
  'Six groups of digits,': 'שש קבוצות של ספרות,', 'and a whole orbit': 'ומסלול שלם', 'state vector · the same information': 'וקטור מצב · אותו מידע',
  'one moment': 'רגע אחד', 'propagator': 'פרופגטור', 'prediction': 'תחזית', 'along the orbit': 'לאורך המסלול',
  'expiration date': 'תאריך תפוגה', 'the ideal model': 'המודל האידאלי', 'flattening': 'פחיסות', 'atmosphere': 'אטמוספרה',
  'Sun': 'שמש', 'Moon': 'ירח', 'constant forever': 'קבועים לנצח', 'in reality: a slow drift': 'במציאות: זזים לאט',
  'what moves them?': 'מה מזיז אותם?', 'chapter 5': 'פרק 5', "NOW IT'S YOUR TURN": 'ועכשיו תורכם', 'Your turn': 'תורכם', 'the final exercise': 'התרגיל המסכם', 'another satellite': 'לוויין אחר',
  'identity card': 'תעודת זהות', 'fixed in space': 'קבוע בחלל',
  'When does the satellite pass over me, and for how long?': 'מתי הלוויין עובר מעליי, ולכמה זמן?',
  'The orbit relative to the ground': 'המסלול ביחס לקרקע'
});
(function () { for (let d = 16; d <= 30; d++) DICT['Nov ' + d] = d + ' בנובמבר'; })();   // the leaves of the calendar (e1, e2)

const SM = { ly: 110, lcw: 18.5, qw: 212, qh: 60, qy: 240, qdy: 82, py: 366, re2: 158, sc: 112, yaw: 59, pitch: 29 };
const smQX = () => X(130), smPX = () => X(575), smLC = () => X(1045), smSG = () => (HE ? -1 : 1);
const SM_N = 14.11711747, SM_E = 0.0008546, SM_I = 99.009 * D2R, SM_OM = 272.6745 * D2R, SM_W = 223.1686 * D2R, SM_M = 136.8816 * D2R;
const SM_QTXT = ['size and shape', 'the plane', 'where the ellipse points', 'where the satellite is'];
const SM_QG = [[5, 2], [0, 1], [3], [4]];          // the groups of the line that answer each question
const SM_RING = 179.4;                             // the orbit's radius on the screen, in 2D (to scale) and in 3D (1.6 Earth radii)

/* ------------------------------------------------------------------ small helpers */
function smGT(g) { return [cue('c1', 1), S('c2') + 0.1, cue('b4', 0), cue('d1', 1), cue('d2', 0), cue('b2', 0)][g]; }   // group g is read
function smGBox(g) {                               // group g of the line at the top
  const x0 = 640 - 54 * SM.lcw / 2, st = [0, 8, 17, 25, 34, 43], len = [7, 8, 7, 8, 8, 11];
  return { cx: x0 + (st[g] + len[g] / 2) * SM.lcw, x0: x0 + st[g] * SM.lcw, x1: x0 + (st[g] + len[g]) * SM.lcw };
}
function smSymF(size) { return 'italic 600 ' + Math.round(size) + 'px "STIX Two Text"'; }
function smVal(sym, val, unit, x, y, col, size) {   // "sym = val unit", the formula left to right; in Hebrew the unit word stands to its left
  size = size || 30; const sf = smSymF(size * 1.08), vf = F.SN(size), uf = F.UI(Math.round(size * 0.78), 700);
  const s2 = (sym ? ' = ' : '') + val, sw = sym ? measure(sym, sf) : 0, vw = measure(s2, vf), u = unit ? unitW(unit) : '', gap = size * 0.28, uw = u ? measure(u, uf) + gap : 0;
  let x0 = x - (sw + vw + uw) / 2;
  if (HE && u) { text(u, x0, y + 1, col, uf, 'left'); x0 += uw; }
  if (sym) text(sym, x0 + sw / 2, y - 1, col, sf);
  text(s2, x0 + sw, y + 1, col, vf, 'left');
  if (!HE && u) text(u, x0 + sw + vw + gap, y + 1, col, uf, 'left');
  return sw + vw + uw;
}
function smValCard(sym, val, unit, x, y, col, size, lbl, w) {   // smVal on a card, with an optional small label above
  size = size || 30;
  ctx.save(); ctx.globalAlpha *= 0; const tw = smVal(sym, val, unit, x, y, col, size); ctx.restore();
  const cw = Math.max(w || 0, tw + 48), ch = size * 2.1;
  card(x - cw / 2, y - ch / 2, cw, ch, null, 'e6'); smVal(sym, val, unit, x, y, col, size);
  if (lbl) text(T(lbl), x, y - ch / 2 - 16, C.muted, F.UI(17, 700));
}
function smLines(s, x, y, col, size, maxW) {
  const f = F.UI(size, 700), L = fitLines(T(s), f, maxW);
  L.forEach((l, k) => text(l, x, y + (k - (L.length - 1) / 2) * size * 1.25, col, f));
}
function smFly(t, g, t0, x1, y1, col) {            // a copy of group g flies from the line to (x1, y1) and fades as it lands
  const p = smooth(t, t0, 0.7); if (t < t0 || p >= 1) return;
  const b = smGBox(g), x = mixN(b.cx, x1, p), y = mixN(SM.ly, y1, p);
  grp(Math.min(1, 4 * (1 - p)), () => { ctx.save(); ctx.font = '600 32px "Handjet"'; ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'ltr'; ctx.fillText(LINE6[g], x, y); ctx.restore(); });
}
function smLink(t, g, t0, x1, y1) {                // a thin line from group g of the line to the part of the picture it builds
  const a = window01(t, t0, t0 + 2.4, 0.3, 0.5); if (a <= 0) return;
  const b = smGBox(g), col = lineCols()[g], p = smooth(t, t0, 0.5), y0 = SM.ly + 24;
  grp(a * 0.85, () => { line(b.cx, y0, mixN(b.cx, x1, p), mixN(y0, y1, p), col, 1.6, [5, 5]); if (p >= 1) circle(x1, y1, 10, col, 2); });
}
function smSum(x, y) {                             // 223° + 137° = 360°, left to right, in the colours of the two arcs
  const parts = [['223°', C.d], [' + ', C.text], ['137°', C.e], [' = 360°', C.text]], f = F.SN(30);
  const ws = parts.map((p) => measure(p[0], f)); let cx = x - ws.reduce((s, w) => s + w, 0) / 2;
  parts.forEach((p, k) => { text(p[0], cx, y, p[1], f, 'left'); cx += ws[k]; });
}
function smLabel3(v, p, s, col, font, push, dy) {   // label3 on a backing pad, so the lines under it do not cross the letters
  const q = proj3(p, v), c = proj3([0, 0, 0], v), dx = q.x - c.x, dyy = q.y - c.y, l = Math.hypot(dx, dyy) || 1;
  pad(T(s), q.x + dx / l * (push || 0) * 1.4, q.y + dyy / l * (push || 0) + (dy || 0), font || F.UI(20, 700), col);
}
function smCardL() { return tleLayout(640, 128, 1100); }

/* ------------------------------------------------------------------ S · title; the line of digits */
function smTitle(t) {
  if (t > cue('a1', 0) + 0.3) return;
  topicTitle2(t, 0.3, cue('a1', 0) + 0.1, 'CHAPTER 2 · SUMMARY', 'From the numbers to the orbit', null);
}
function smLine(t) {
  if (t < S('s1') || t > S('T4') + 0.8) return;
  const mv = smooth(t, cue('a1', 0) - 0.1, 0.8), mo = smooth(t, S('T4') - 0.15, 0.7), L = smCardL();
  let y = mixN(452, SM.ly, mv), cw = mixN(15, SM.lcw, mv), cx = 640;
  if (mo > 0) { y = mixN(y, L.y0 + 0.5 * L.rowH, mo); cw = mixN(cw, L.cw, mo); cx = mixN(640, L.x0 + 36 * L.cw, mo); }   // into line 2 of the card (columns 10-63)
  const t0 = S('s1') + 0.3, rate = 54 / Math.max(1.5, DD('s1') - 1.2), typed = (t - t0) * rate, lc6 = lineCols();
  const cols = [0, 1, 2, 3, 4, 5].map((g) => mix(C.muted, lc6[g], smooth(t, smGT(g) - 0.1, 0.4)));
  grp(1 - fade(t, S('T4') + 0.5, 0.2), () => {
    const boxes = digitLine(cx, y, cw, { typed: typed, cols: cols, weight: 600, cursor: typed < 56 ? (Math.floor(t * 2.4) % 2 ? 0.15 : 0.8) : 0 });
    if (mo <= 0) {
      groupBrackets(boxes, [0, 1, 2, 3, 4, 5].map((g) => window01(t, smGT(g) - 0.1, smGT(g) + 1.8, 0.3, 0.4)), lc6, 22);
      // a1: the line that opened the chapter; then its six numbers, one by one
      grp(window01(t, cue('a1', 0) + 0.6, cue('a1', 1) - 0.1, 0.4, 0.4), () => text(T('the line that opened the chapter'), 640, y + 54, C.ink2, F.UI(20, 700)));
      const nb = [0, 1, 2, 3, 4, 5].map((g) => window01(t, cue('a1', 1) + 0.6 + 0.3 * g, S('a2') + 0.5, 0.3, 0.4));
      groupBrackets(boxes, nb, [0, 1, 2, 3, 4, 5].map(() => C.text), 22);
      boxes.forEach((b, g) => { if (nb[g] > 0) grp(nb[g], () => text(String(g + 1), (b.x0 + b.x1) / 2, b.y + 38, C.text, F.NUM(20))); });
    }
    // d3: five groups get locks, the mean anomaly a running clock
    grp(fade(t, cue('d3', 0) - 0.15, 0.4) * fadeOut(t, S('T4') - 0.15, 0.3), () => boxes.forEach((b, g) => {
      const p = pop(t, cue('d3', 0) - 0.15 + 0.07 * g, 0.4);
      if (g === 4) popAt(p, b.cx, y - 34, () => clockFace(b.cx, y - 34, 12, TAU * (t - cue('d3', 0)) / 2.5, C.e, 4));
      else popAt(p, b.cx, y - 32, () => lockIcon(b.cx, y - 32, 1.2, lc6[g]));
    }));
  });
}

/* ------------------------------------------------------------------ A · the question; four questions */
function smA(t) {
  grp(fade(t, cue('a1', 1) - 0.15, 0.5) * fadeOut(t, S('a3') - 0.2, 0.4), () => text(T('How do you describe a whole orbit in six numbers?'), 640, 198, C.text, F.UI(30, 700)));
  grp(fadeOut(t, S('a3') - 0.2, 0.4), () => {
    const p = pop(t, cue('a2', 0) - 0.2, 0.45), x = smPX(), y = 322;
    popAt(p, x, y, () => { text('4', x, y, C.star, F.NUM(150)); text(T('questions'), x, y + 96, C.ink2, F.UI(26, 700)); });
  });
}
function smChips(t) {
  const qx = smQX(), sg = smSG(), cols = [C.a, C.c, C.d, C.e], lc6 = lineCols(), out = fadeOut(t, S('T4') - 0.1, 0.5);
  const txtT = [cue('a2b', 0), cue('a2b', 1), cue('a2b', 2), cue('a2b', 3)], pulseT = [cue('b1', 0), cue('c1', 0), cue('d1', 0), cue('d2', 0)];
  const rng = [[S('T1'), S('T2')], [S('T2'), S('T3')], [S('T3'), S('d2')], [S('d2'), S('d4')]], w = SM.qw, h = SM.qh;
  grp(out, () => {
    for (let k = 0; k < 4; k++) {
      const y = SM.qy + k * SM.qdy, p = pop(t, cue('a2', 0) - 0.1 + 0.12 * k, 0.4); if (!p.on) continue;
      const act = window01(t, rng[k][0] - 0.1, rng[k][1] + 0.1, 0.4, 0.4), lit = Math.max(act, 0.55 * fade(t, rng[k][1], 0.4)), col = cols[k];
      const tx = fade(t, txtT[k] - 0.15, 0.35), pl = Math.sin(Math.PI * lin(t, pulseT[k] - 0.1, 0.8)), x0 = qx - w / 2;
      popAt(p, qx, y, () => {
        if (pl > 0) grp(pl * 0.8, () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; rrect(x0 - 6 * pl, y - h / 2 - 6 * pl, w + 12 * pl, h + 12 * pl, 18); ctx.stroke(); ctx.restore(); });
        ctx.save(); rrect(x0, y - h / 2, w, h, 14); ctx.fillStyle = lit > 0 ? rgba(col, 0.05 + 0.13 * lit) : hx(C.panel, 'dd'); ctx.fill();
        ctx.strokeStyle = mix(C.muted, col, lit); ctx.lineWidth = 1.4 + lit; if (tx < 0.5 && lit <= 0) ctx.setLineDash([5, 5]); ctx.stroke(); ctx.restore();
        const nx = qx - sg * (w / 2 - 22);
        text(String(k + 1), nx, y + 1, lit > 0 ? col : C.muted, F.NUM(30));
        grp(tx, () => {
          const f = F.UI(18, 700), ls = fitLines(T(SM_QTXT[k]), f, w - 56), tc = mix(C.ink2, C.text, act);
          ls.forEach((s, j) => text(s, nx + sg * 22, y + 1 + (j - (ls.length - 1) / 2) * 21, tc, f, AL('left')));
        });
      });
      // a2 (2): one or two numbers answer each question; each fills when its group is read
      const sA = fade(t, cue('a2', 1) - 0.15 + 0.08 * k, 0.4);
      if (sA > 0) grp(sA, () => SM_QG[k].forEach((g, j) => {
        const sx = qx + sg * (w / 2 + 22 + j * 27), fl = smooth(t, smGT(g) - 0.1, 0.4);
        ctx.save(); rrect(sx - 10, y - 10, 20, 20, 5); if (fl > 0) { ctx.fillStyle = rgba(lc6[g], 0.6 * fl); ctx.fill(); }
        ctx.strokeStyle = mix(C.muted, lc6[g], fl); ctx.lineWidth = 1.5; if (fl < 0.5) ctx.setLineDash([3, 3]); ctx.stroke(); ctx.restore();
      }));
    }
    grp(fade(t, cue('a2', 1) + 0.2, 0.4) * fadeOut(t, S('T1') - 0.2, 0.4), () => text(T('1 or 2 numbers'), qx + sg * 40, SM.qy + 3 * SM.qdy + 58, C.muted, F.UI(18, 700)));
  });
}

/* ------------------------------------------------------------------ B · size and shape (2D) */
function smO2(t) {                                 // generic (e = 0.5, the ellipse centred on the picture) until b3, then to scale
  const px = smPX(), m = smooth(t, cue('b3', 1) - 0.1, 1.4);
  const a = mixN(190, SM_RING, m), e = mixN(0.5, SM_E, m), re = mixN(36, SM.re2, m), fx = mixN(px + 95, px, m);
  return { o: orb2(fx, SM.py, a, e, 0, 1), re: re, m: m };
}
function smB2D(t) {
  if (t < S('a3') - 0.2 || t >= S('T2') - 0.1) return;
  const px = smPX(), py = SM.py, O = smO2(t), o = O.o;
  grp(fade(t, S('a3') - 0.1, 0.4), () => {
    const ph = smooth(t, cue('a3', 0) - 0.15, 0.9), so = fade(t, cue('b1', 1) - 0.15, 0.4), fl = Math.sin(Math.PI * lin(t, cue('b4', 2) - 0.15, 1.0));
    if (ph > 0 && so < 1) grp(1 - so, () => ellStroke(o, hx(C.muted, 'cc'), 2, [3, 7], 0, TAU * ph));
    if (so > 0) grp(so, () => { if (fl > 0) grp(fl * 0.45, () => ellStroke(o, C.you, 12)); ellStroke(o, mix(C.ink2, C.you, O.m), 2.6 + 1.5 * fl); });
    earth(o.fx, o.fy, O.re);
    // b1 (3): the Earth at one focus, the other focus empty
    grp(fade(t, cue('b1', 2) - 0.15, 0.4) * (1 - O.m), () => {
      const F2 = ellFocus2(o); circle(F2[0], F2[1], 8, C.b, 2, [3, 3]); circle(o.fx, o.fy, O.re + 8, hx(C.b, 'bb'), 2);
      text(T('focus'), F2[0], F2[1] + 30, C.b, F.UI(18, 700)); text(T('focus'), o.fx, o.fy + O.re + 28, C.b, F.UI(18, 700));
    });
    // the satellite, with true timing
    if (t >= cue('b1', 1) - 0.15) { const P = ellAtM(o, TAU * (t - cue('b1', 1)) / 5.5); grp(so * fadeOut(t, S('T2') - 0.5, 0.4), () => sat(P[0], P[1], 1)); }
    // b3: about 860 km up, to scale
    grp(fade(t, cue('b3', 1) + 1.2, 0.4) * fadeOut(t, cue('b4', 1) - 0.2, 0.3), () => {
      const ang = 0.75, ux = Math.cos(ang), uy = -Math.sin(ang), ro = o.a;
      dim(px + O.re * ux, py + O.re * uy, px + ro * ux, py + ro * uy, 1, null);
      line(px + ro * ux, py + ro * uy, px + (ro + 30) * ux, py + (ro + 30) * uy, hx(C.text, '88'), 1.2);
      pad('≈ ' + fmtU(860, 0, 'km'), px + (ro + 36) * ux + 4, py + (ro + 36) * uy - 10, F.SN(22), C.text, 'left');
      text(T('height'), px + (ro + 36) * ux + 4, py + (ro + 36) * uy + 14, C.ink2, F.UI(17, 700), 'left');
    });
    // b4 (2): the centre of the orbit and the focus, through a magnifier
    grp(fade(t, cue('b4', 1) - 0.15, 0.4) * fadeOut(t, S('b5') + 0.6, 0.4), () => lens(px, py, 84, 1, () => {
      const d = 60, y0 = py - 6;
      line(px - d / 2 - 9, y0 - 9, px - d / 2 + 9, y0 + 9, C.text, 2.5); line(px - d / 2 - 9, y0 + 9, px - d / 2 + 9, y0 - 9, C.text, 2.5); dot(px + d / 2, y0, 6, C.b);
      text(T('center'), px - d / 2, y0 - 26, C.text, F.UI(14, 700)); text(T('focus'), px + d / 2, y0 - 26, C.b, F.UI(14, 700));
      dim(px - d / 2, y0 + 22, px + d / 2, y0 + 22, 1, null); text('≈ ' + fmtU(6, 0, 'km'), px, y0 + 44, C.text, F.SN(17));
    }));
    // b4 (3): almost a circle
    grp(fade(t, cue('b4', 2) - 0.1, 0.4) * fadeOut(t, S('T2') - 0.3, 0.3), () => { text(T('almost a circle'), px, py - SM_RING - 24, C.you, F.UI(22, 700)); });
    smColB(t);
  });
}
function smColB(t) {                               // the column of B: the mean motion, the third law, the eccentricity, the second law
  const lc = smLC(), bx = lc - 170;
  // b2: n = 14.12 laps a day, one lap in 102 min
  smFly(t, 5, cue('b2', 0) - 0.1, lc, 222, C.a);
  grp(fade(t, cue('b2', 0) + 0.45, 0.3) * fadeOut(t, S('b3') - 0.1, 0.4), () => {
    smValCard('n', '14.12', null, lc, 222, C.a, 30, 'mean motion', 240);
    const f = lin(t, cue('b2', 0) + 0.6, 2.2); dayBar(bx, 302, 340, 30, SM_N, f, C.a);
    text(T('laps per day'), lc, 336, C.a, F.UI(19, 700));
    grp(fade(t, cue('b2', 1) - 0.15, 0.4), () => {
      const x1 = bx + 340 / SM_N; ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 3; rrect(bx - 2, 285, x1 - bx + 4, 34, 6); ctx.stroke(); ctx.restore();
      line((bx + x1) / 2, 320, (bx + x1) / 2 + 24, 372, hx(C.star, 'aa'), 1.4); numChip(fmtU(102, 0, 'min'), (bx + x1) / 2 + 24, 398, C.star, 'left');
    });
  });
  // b3: the third law; b4: a and e
  const up = smooth(t, S('b4') - 0.1, 0.6);
  grp(fade(t, S('b3') - 0.05, 0.4) * fadeOut(t, S('b4') - 0.15, 0.3), () => {
    smValCard('T', '102', 'min', lc, 222, C.text, 28, 'period', 240);
    grp(fade(t, cue('b3', 0) - 0.15, 0.4), () => {
      arrowP(lc, 254, lc, 280, smooth(t, cue('b3', 0) - 0.15, 0.4), C.ink2, 2.5);
      formulaCard2([['#', C.text, ['T', '^2']], '∝', ['#', C.a, ['a', '^3']]], lc, 318, 36, C.text, 1);
      text(T("Kepler's third law"), lc, 364, C.ink2, F.UI(17, 700));
    });
    grp(fade(t, cue('b3', 1) - 0.15, 0.4), () => arrowP(lc, 376, lc, 402, smooth(t, cue('b3', 1) - 0.15, 0.4), C.ink2, 2.5));
  });
  grp(fade(t, cue('b3', 1) - 0.15, 0.4) * fadeOut(t, S('b5') - 0.1, 0.4), () => smValCard('a', '7,232', 'km', lc, mixN(440, 222, up), C.a, 30, null, 260));
  smFly(t, 2, cue('b4', 0) - 0.1, lc, 322, C.text);
  grp(fade(t, cue('b4', 0) + 0.45, 0.3) * fadeOut(t, S('b5') - 0.1, 0.4), () => {
    smValCard('e', '0.0008546', null, lc, 322, C.text, 30, 'eccentricity', 260);
    text(T('under one thousandth'), lc, 372, C.star, F.UI(20, 700));
  });
  // b5: an elongated orbit and the second law (true timing)
  grp(fade(t, cue('b5', 0) - 0.15, 0.4) * fadeOut(t, S('T2') - 0.1, 0.4), () => {
    card(lc - 190, 196, 380, 300, null, 'e6'); text(T('second law'), lc, 226, C.text, F.UI(22, 700));
    const o = orb2(lc + 66, 362, 110, 0.6, 0, 1), Pp = ellXY(o, 0), Pa = ellXY(o, Math.PI);
    ellStroke(o, C.ink2, 2); earth(o.fx, o.fy, 14); dot(Pp[0], Pp[1], 6, C.d); dot(Pa[0], Pa[1], 6, C.e);
    text(T('perigee'), Pp[0] + 12, Pp[1] + 26, C.d, F.UI(16, 700), 'left'); text(T('apogee'), Pa[0] - 12, Pa[1] + 26, C.e, F.UI(16, 700), 'right');
    const P = ellAtM(o, TAU * (t - cue('b5', 0)) / 3.6); sat(P[0], P[1], 1);
    grp(fade(t, cue('b5', 1) - 0.15, 0.4), () => text(T('fast'), Pp[0] + 10, Pp[1] - 56, C.d, F.UI(26, 700), 'left'));
    grp(fade(t, cue('b5', 2) - 0.15, 0.4), () => text(T('slow'), Pa[0] - 10, Pa[1] - 56, C.e, F.UI(26, 700), 'right'));
  });
}

/* ------------------------------------------------------------------ C, D, E1-E2 · the orbit in 3D */
function sm3State(t) {
  const m = smooth(t, S('T2') - 0.1, 1.0), sc = mixN(SM.re2, SM.sc, m);
  return { m: m, v: view3(smPX(), SM.py, sc, SM.yaw, mixN(90, SM.pitch, m)), rr: SM_RING / sc,
    inc: SM_I * smooth(t, cue('c1', 1) - 0.1, 2.0), rot: 0.45 * Math.max(0, t - cue('c3', 1) + 0.1) };
}
function sm3D(t) {
  const s = sm3State(t), v = s.v, rr = s.rr, inc = s.inc, Om = SM_OM, P = (r, u) => pos3(r, inc, Om, u);
  const cA = fade(t, S('T2') + 0.2, 0.4) * (1 - 0.65 * fade(t, S('T3'), 0.5)) * fadeOut(t, S('T4') - 0.1, 0.4);   // C overlays: dimmed in D, gone in E
  const dA = fadeOut(t, S('T4') - 0.1, 0.4);                                                                      // D overlays
  const tW = cue('d1', 2) - 0.1, pW = smooth(t, tW, 2.2), tM = cue('d2', 1) - 0.1, pM = smooth(t, tM, 1.8), tGo = cue('e1', 2) - 0.1;
  const uSat = SM_W + SM_M * pM + (t > tGo ? TAU * (t - tGo) / 7 : 0), satOn = fade(t, tM, 0.3);
  const lag = 0.55 * smooth(t, cue('e2', 0) - 0.1, 3.5), predOn = fade(t, cue('e2', 0) - 0.15, 0.3) * fadeOut(t, S('e3') - 0.15, 0.3);
  const po = smooth(t, cue('c2', 1) - 0.1, 2.2);
  grp(fadeOut(t, S('e3') - 0.15, 0.4), () => {
    grp(fade(t, cue('c3', 0) - 0.2, 0.6) * (1 - 0.5 * fade(t, S('T3'), 0.5)) * fadeOut(t, S('T4') - 0.1, 0.4), () => stars3(v, 2.7, 1, true));
    [true, false].forEach((back) => {
      if (!back) earth3(v, 1, s.rot, false);
      const k = back ? 0.5 : 1;
      grp(s.m * k, () => { disc3(v, 0, 0, 1, 2.3, back, rgba(C.a, 0.07)); line3(v, ringPts(2.3, 0, 0, 90), back, hx(C.a, '44'), 1.2); });
      line3(v, ringPts(rr, inc, Om, 140), back, back ? hx(C.you, '77') : C.you, back ? 1.8 : 2.6);
      grp(cA * k, () => {
        grp(fade(t, cue('c1', 1) - 0.1, 0.3), () => incArc3(v, inc, Om, rr, 0.55, back, C.c, 3, 1));
        grp(fade(t, cue('c1', 2) - 0.15, 0.4), () => arrow3(v, P(rr + 0.16, 0.2), P(rr + 0.16, 0.62), back, C.star, 3));
        grp(fade(t, S('c2') - 0.1, 0.4), () => vernal3(v, 1.0, 2.7, back, C.ink2));
        grp(fade(t, cue('c2', 0) - 0.15, 0.3), () => { line3(v, linePts([Math.cos(Om), Math.sin(Om), 0], [2.3 * Math.cos(Om), 2.3 * Math.sin(Om), 0], 12), back, hx(C.b, '99'), 1.4, [5, 5]); dot3(v, P(rr, 0), back, 7, C.b); });
        if (po > 0) line3(v, arcPts(2.15, 0, Om * po, 90), back, C.b, 3);
      });
      grp(dA * k, () => {
        if (pW > 0) line3(v, planeArc(rr + 0.17, inc, Om, 0, SM_W * pW, 90), back, C.d, 3);
        grp(fade(t, tW + 2.0, 0.3), () => line3(v, [P(rr - 0.13, SM_W), P(rr + 0.13, SM_W)], back, C.d, 3.5));
        if (pM > 0) line3(v, planeArc(rr + 0.17, inc, Om, SM_W, SM_W + SM_M * pM, 60), back, C.e, 3);
      });
      if (predOn > 0) {                                  // e2: the prediction, left behind along the orbit
        const q = proj3(P(rr, uSat - lag), v); if ((q.d > 0) === back) predRing(q.x, q.y, predOn * k);
        if (lag > 0.04) grp(predOn * k, () => line3(v, planeArc(rr + 0.24, inc, Om, uSat - lag, uSat, 30), back, C.d, 2));
      }
      if (satOn > 0) { const q = proj3(P(rr, uSat), v); if ((q.d > 0) === back) grp(satOn * k, () => sat(q.x, q.y, 1)); }
    });
    // labels, on top
    const qn = proj3(P(rr, 0), v);
    grp(cA, () => {
      grp(fade(t, cue('c1', 2) - 0.15, 0.4), () => spinArrow3(v, 1.12, 3.16, 1.1, C.a, 2.5));
      grp(fade(t, S('c2') + 0.1, 0.4), () => smLabel3(v, [2.75, 0, 0], 'vernal equinox', C.ink2, F.UI(18, 700), 18));
      grp(fade(t, cue('c2', 0) - 0.1, 0.4), () => smLabel3(v, P(rr, 0), 'ascending node', C.b, F.UI(18, 700), 36));
      grp(window01(t, cue('c2b', 0) - 0.15, S('T3') + 0.1, 0.4, 0.4), () => chip(T('how much it is tilted'), qn.x, qn.y + 62, C.c));
      const qm = proj3([-2.15, 0, 0], v);
      grp(window01(t, cue('c2b', 1) - 0.15, S('T3') + 0.1, 0.4, 0.4), () => chip(T('which direction'), qm.x, qm.y + 36, C.b));
      grp(fade(t, cue('c3', 0) - 0.15, 0.4), () => { const q = proj3(P(rr, Math.PI / 2), v); lockIcon(q.x, q.y - 22, 1.5, C.you); });
    });
    grp(dA, () => {
      grp(fade(t, tW + 2.0, 0.4), () => smLabel3(v, P(rr, SM_W), 'perigee', C.d, F.UI(18, 700), 30));
      grp(window01(t, cue('d2b', 1) - 0.15, S('d4') + 0.2, 0.4, 0.4), () => {   // on the node, heading north
        const q0 = proj3(P(rr + 0.3, 0.05), v), q1 = proj3(P(rr + 0.3, 0.55), v);
        arrowP(q0.x, q0.y, q1.x, q1.y, smooth(t, cue('d2b', 1) - 0.15, 0.5), C.star, 3.5); text(T('north'), q1.x + 34, q1.y + 4, C.star, F.UI(18, 700));
        circle(qn.x, qn.y, 15 + 4 * Math.sin(Math.PI * lin(t, cue('d2b', 1) - 0.15, 0.8)), C.b, 2.2);
      });
      grp(fade(t, cue('d3', 1) - 0.15, 0.4), () => { line(qn.x - 6, qn.y + 14, qn.x - 28, qn.y + 44, hx(C.you, 'aa'), 1.4); chip(T('epoch · Nov 16, 1997'), qn.x - 40, qn.y + 64, C.you); });
      grp(fade(t, cue('d5', 0) - 0.15, 0.4), () => {                            // d5: position and velocity
        const c = proj3([0, 0, 0], v), V = P(rr, uSat), q = proj3(V, v), Tn = pos3(1, inc, Om, uSat + Math.PI / 2), qv = proj3([V[0] + 0.85 * Tn[0], V[1] + 0.85 * Tn[1], V[2] + 0.85 * Tn[2]], v);
        arrowP(c.x, c.y, q.x, q.y, smooth(t, cue('d5', 0) - 0.15, 0.5), C.text, 3.5); arrowP(q.x, q.y, qv.x, qv.y, smooth(t, cue('d5', 0) + 0.2, 0.5), C.b, 4);
        vlabel('r', (c.x + q.x) / 2 + 4, (c.y + q.y) / 2 + 20, C.text, 28); vlabel('v', qv.x + 20, qv.y, C.b, 28);
      });
    });
    grp(fade(t, cue('e1', 2) - 0.1, 0.4), () => circle(qn.x, qn.y, 9, hx(C.you, 'aa'), 2, [3, 3]));   // e1: where it was at the epoch
    grp(predOn * fade(t, cue('e2', 0) + 0.6, 0.4), () => {   // e2: mostly along the orbit (a still label, a thin link to the moving arc)
      const q = proj3(P(rr + 0.24, uSat - lag / 2), v), s2 = T('along the orbit'), lx = X(170), ly = 470, w2 = measure(s2, F.LABEL) + 28;
      line(lx + smSG() * w2 / 2, ly, q.x, q.y, hx(C.d, '88'), 1.4, [4, 4]); chip(s2, lx, ly, C.d);
    });
    // the groups of the line, linked to what they build
    smLink(t, 0, smGT(0), qn.x, qn.y);
    const qe = proj3([2.15 * Math.cos(Om), 2.15 * Math.sin(Om), 0], v); smLink(t, 1, smGT(1), qe.x, qe.y);
    const qp = proj3(P(rr, SM_W), v); smLink(t, 3, smGT(3), qp.x, qp.y);
    const qs = proj3(P(rr, SM_W + SM_M), v); smLink(t, 4, smGT(4), qs.x, qs.y);
    smColC(t, inc); smColD(t);
  });
}
function smColC(t, inc) {
  const lc = smLC(), a = fade(t, S('T2') + 0.2, 0.4) * fadeOut(t, S('T3') - 0.1, 0.4); if (a <= 0) return;
  const po = smooth(t, cue('c2', 1) - 0.1, 2.2);
  grp(a, () => {
    grp(fade(t, cue('c1', 1) - 0.15, 0.4), () => smValCard('i', (inc / D2R).toFixed(1) + '°', null, lc, 240, C.c, 30, 'inclination', 250));
    grp(fade(t, cue('c1', 2) - 0.15, 0.4), () => chip(T('almost polar'), lc, 318, C.c));
    grp(fade(t, cue('c1', 2) + 0.35, 0.4), () => chip(T('retrograde'), lc, 364, C.c));
    grp(fade(t, cue('c2', 1) - 0.15, 0.4), () => smValCard('Ω', (272.6745 * po).toFixed(1) + '°', null, lc, 452, C.b, 30, 'east of the vernal equinox', 250));
    grp(fade(t, cue('c3', 0) - 0.15, 0.4), () => smLines('fixed relative to the stars', lc, 540, C.you, 22, 340));
  });
}
function smColD(t) {
  const lc = smLC(), pW = smooth(t, cue('d1', 2) - 0.1, 2.2), pM = smooth(t, cue('d2', 1) - 0.1, 1.8);
  grp(fade(t, S('T3') + 0.1, 0.4) * fadeOut(t, S('d4') - 0.15, 0.4), () => {
    grp(fade(t, cue('d1', 2) - 0.15, 0.4), () => smValCard('ω', (223.1686 * pW).toFixed(1) + '°', null, lc, 240, C.d, 30, 'argument of perigee', 250));
    grp(fade(t, cue('d2', 1) - 0.15, 0.4), () => smValCard('M', (136.8816 * pM).toFixed(1) + '°', null, lc, 348, C.e, 30, 'mean anomaly', 250));
    grp(fade(t, cue('d2', 2) - 0.15, 0.4), () => { periodBar(lc - 150, 432, 300, 20, 0.38 * smooth(t, cue('d2', 2) - 0.1, 1.2), C.e); text(T('38% of the period'), lc, 464, C.e, F.UI(20, 700)); });
    grp(fade(t, cue('d2b', 0) - 0.15, 0.4), () => smSum(lc, 532));
  });
  grp(fade(t, S('d4') - 0.05, 0.5) * fadeOut(t, S('T4') - 0.1, 0.4), () => { text(T('Six groups of digits,'), lc, 290, C.text, F.UI(32, 700)); text(T('and a whole orbit'), lc, 338, C.star, F.UI(32, 700)); });
  grp(fade(t, cue('d5', 1) - 0.15, 0.4) * fadeOut(t, S('T4') - 0.1, 0.4), () => chip(T('state vector · the same information'), lc, 430, C.text));
}

/* ------------------------------------------------------------------ E · one moment only; the ideal model */
function smE(t) {
  const L = smCardL(), lc = smLC(), sg = smSG(), cA = fade(t, S('T4') - 0.1, 0.5) * fadeOut(t, S('e3') - 0.15, 0.4);
  if (cA <= 0) return;
  grp(cA, () => {
    const ep = fade(t, cue('e1', 0) - 0.1, 0.4), cols = { inc: C.c, raan: C.b, ecc: C.text, argp: C.d, M: C.e, n: C.a };
    if (ep > 0.5) cols.epoch = C.you;
    tleCard(L, { lineA: [mixN(0.4, 0.95, ep), fade(t, S('T4') + 0.45, 0.2)], cols: cols, dim: 0.35 });
    const pl = Math.sin(Math.PI * lin(t, cue('e1', 0) - 0.15, 0.8));
    if (pl > 0) grp(pl, () => { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 3; rrect(L.cx - L.w / 2 - 5 * pl, L.y0 - L.rowH - 18 - 5 * pl, L.w + 10 * pl, 2 * L.rowH + 36 + 10 * pl, 18); ctx.stroke(); ctx.restore(); });
    grp(ep, () => { tleBox(L, 'epoch', C.you, 1, 2.5); const r = L.rect(tleF('epoch').spans[0]); chip(T('one moment'), r.x + r.w / 2 + 30, 212, C.you, 'right'); });
    // e1 (2): the calendar; e2: the leaves keep flipping
    const tf = cue('e1', 1) - 0.1, step = 0.9, k = t < tf ? 0 : Math.min(14, Math.floor((t - tf) / step) + 1), fl = t < tf ? 1 : lin(t, tf + (k - 1) * step, 0.3);
    grp(fade(t, cue('e1', 1) - 0.45, 0.4), () => {
      calLeaf(lc, 296, 200, 140, 'Nov ' + (16 + k), 0, C.d);
      if (k > 0 && fl < 1) calLeaf(lc, 296, 200, 140, 'Nov ' + (15 + k), fl, C.d);
    });
    // e1 (3): the propagator moves the satellite on
    grp(fade(t, cue('e1', 2) - 0.15, 0.4), () => {
      card(lc - 125, 420, 250, 64, C.e, 'ee'); text(T('propagator'), lc, 452, C.e, F.UI(24, 700));
      arrowP(lc - sg * 135, 452, lc - sg * 205, 452, smooth(t, cue('e1', 2) - 0.1, 0.4), C.e, 3);
    });
    // e2 (2): an expiration date, stamped on the card
    const sp = pop(t, cue('e2', 1) - 0.15, 0.4), sx = X(1000), sy = 132;
    popAt(sp, sx, sy, () => {
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(-0.12); const s = T('expiration date'), w = measure(s, F.UI(24, 800)) + 40;
      rrect(-w / 2, -26, w, 52, 8); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = C.d; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(-0.12); text(s, 0, 1, C.d, F.UI(24, 800)); ctx.restore();
    });
  });
}
function smIcon(k, x, y, t) {                      // e3: what the ideal model leaves out
  if (k === 0) { ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.74); earth(0, 0, 40); ctx.restore(); }
  else if (k === 1) { ctx.save(); ctx.fillStyle = rgba(C.ice, 0.16); ctx.beginPath(); ctx.arc(x, y, 44, 0, TAU); ctx.fill(); ctx.restore(); circle(x, y, 44, hx(C.ice, '88'), 1.5); earth(x, y, 31); }
  else if (k === 2) { for (let j = 0; j < 12; j++) { const a = j * TAU / 12 + 0.2 * t; line(x + 31 * Math.cos(a), y + 31 * Math.sin(a), x + 43 * Math.cos(a), y + 43 * Math.sin(a), C.star, 3); } dot(x, y, 24, C.star); }
  else { ctx.save(); ctx.fillStyle = '#ddd6c6'; ctx.beginPath(); ctx.arc(x, y, 32, -Math.PI / 2, Math.PI / 2, true); ctx.ellipse(x, y, 15, 32, 0, Math.PI / 2, Math.PI * 1.5, false); ctx.fill(); ctx.restore(); }
}
function smE3(t) {
  const a = fade(t, S('e3') + 0.05, 0.5) * fadeOut(t, S('e4') - 0.15, 0.4); if (a <= 0) return;
  grp(a, () => {
    const cx = 640, cy = 316, nm = ['flattening', 'atmosphere', 'Sun', 'Moon'], cs = [cue('e3', 0), cue('e3', 1), cue('e3', 2), cue('e3', 3)];
    earth(cx, cy, 92); text(T('the ideal model'), cx, cy + 130, C.text, F.UI(28, 700));
    [[X(370), 236], [X(910), 236], [X(370), 420], [X(910), 420]].forEach(([x, y], k) => {
      const p = pop(t, S('e3') + 0.5 + 0.35 * k, 0.4), cr = smooth(t, cs[k] - 0.15, 0.35);
      popAt(p, x, y, () => grp(1 - 0.55 * cr, () => { smIcon(k, x, y, t); text(T(nm[k]), x, y + 64, C.ink2, F.UI(20, 700)); }));
      if (cr > 0) grp(cr, () => crossMark(x, y, 3.4, C.d));
    });
  });
}
function smE4(t) {
  const a = fade(t, S('e4') + 0.05, 0.5) * fadeOut(t, S('T5') - 0.1, 0.4); if (a <= 0) return;
  grp(a, () => {
    const op = smooth(t, cue('e4', 1) - 0.15, 0.5), dt = Math.max(0, t - cue('e4', 1)), dr = smooth(t, cue('e4', 1), 1.0);
    const st = [0, 1, 2, 3, 4, 5].map((k) => ({ s: k < 5 ? (op > 0.5 ? 'lit' : 'locked') : 'run', p: k < 5 ? Math.sin(Math.PI * lin(t, cue('e4', 0) - 0.1 + 0.07 * k, 0.7)) : 0 }));
    const boxes = sixSlots(t, 640, 292, st, { w: 100, h: 74, letters: true, gap: 12, pairGap: 30 });
    const vals = [fmtU(7232, 0, 'km'), '0.000855', '99.01°', '272.67°', '223.17°'];   // the values of the line; the drift is drawn, not numbered
    vals.forEach((s, k) => text(s, boxes[k].cx, 292 + 64, C.text, F.SN(18)));
    if (dr > 0) grp(dr, () => boxes.slice(0, 5).forEach((b, k) => {   // a slow wave under each of the five
      ctx.save(); ctx.strokeStyle = hx(C.star, 'cc'); ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath();
      for (let x = b.x + 12; x <= b.x + b.w - 12; x += 3) { const y = 292 + 90 + 4 * Math.sin((x - b.x) / 9 - 1.6 * dt - k); x === b.x + 12 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke(); ctx.restore();
    }));
    if (op > 0 && op < 1) grp(Math.sin(Math.PI * op), () => boxes.slice(0, 5).forEach((b, k) => lockIcon(b.x + b.w - 14, b.y + 14, 1.1, slotCol(k), true)));
    // the bracket over the five constant elements
    const b0 = boxes[0], b4 = boxes[4], xl = Math.min(b0.x, b4.x), xr = Math.max(b0.x + b0.w, b4.x + b4.w), yb = 292 - 37 - 16;
    grp(fade(t, cue('e4', 0) - 0.15, 0.4), () => {
      ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(xl, yb + 8); ctx.lineTo(xl, yb); ctx.lineTo(xr, yb); ctx.lineTo(xr, yb + 8); ctx.stroke(); ctx.restore();
      grp(1 - op, () => text(T('constant forever'), (xl + xr) / 2, yb - 26, C.text, F.UI(26, 700)));
      grp(op, () => text(T('in reality: a slow drift'), (xl + xr) / 2, yb - 26, C.star, F.UI(26, 700)));
    });
    grp(fade(t, cue('e4', 2) - 0.15, 0.4), () => { text(T('what moves them?'), 640, 430, C.ink2, F.UI(22, 700)); chip(T('chapter 5'), 640, 474, C.a); });
  });
}

/* ------------------------------------------------------------------ F · your turn; the next chapter */
function smF(t) {
  const lc = X(980), xr = X(380), sg = smSG();
  // f1-f2: another line, an identity card; the six slots and a seventh, empty one
  const fa = fade(t, cue('f1', 0) - 0.3, 0.4) * fadeOut(t, S('f3') - 0.2, 0.4);
  if (fa > 0) grp(fa, () => {
    const ks = smooth(t, cue('f1', 1) - 0.7, 0.6);   // f1 (1): your turn, big; it becomes the kicker as the line comes in
    grp(ks, () => kicker(T("NOW IT'S YOUR TURN"), 640, 110, C.a));
    if (ks < 1) grp(1 - ks, () => {
      popAt(pop(t, cue('f1', 0) - 0.3, 0.5), 640, 300, () => text(T('Your turn'), 640, 300, C.text, F.DISP(76)));
      grp(fade(t, cue('f1', 0) + 0.9, 0.4), () => chip(T('the final exercise'), 640, 386, C.a));
    });
    const sh = smooth(t, S('f2') - 0.1, 0.6);
    grp(1 - sh, () => {
      ctx.save(); ctx.translate(640, 340); ctx.scale(1 - 0.4 * sh, 1 - 0.4 * sh); ctx.translate(-640, -340);
      grp(fade(t, cue('f1', 1) - 0.15, 0.4), () => {
        card(xr - 300, 222, 600, 84, null, 'e6'); text(T('another satellite'), xr, 198, C.muted, F.UI(18, 700));
        digitLine(xr, 264, 10.6, { groups: CAP6, cols: [C.text, C.text, C.text, C.text, C.text, C.text], weight: 500, typed: (t - cue('f1', 1) + 0.15) * 90 });
      });
      grp(fade(t, cue('f1', 2) - 0.15, 0.4), () => {
        card(lc - 210, 180, 420, 340, null, 'e6'); text(T('identity card'), lc, 220, C.text, F.UI(28, 700));
        for (let k = 0; k < 6; k++) { const y = 272 + k * 40, p = lin(t, cue('f1', 2) + 0.1 * k, 0.3); grp(p, () => { dot(lc - sg * 180, y, 5, slotCol(k)); line(lc - sg * 166, y + 6, lc + sg * 170, y + 6, hx(C.ink2, '77'), 1.4); }); }
        arrowP(xr + sg * 310, 264, lc - sg * 222, 264, smooth(t, cue('f1', 2) - 0.1, 0.6), C.star, 3);
      });
      ctx.restore();
    });
    grp(fade(t, S('f2') + 0.2, 0.4), () => {
      const w = 92, h = 74, gap = 12, pg = 30, boxes = sixSlots(t, 640 - (pg + w) / 2, 330, [0, 1, 2, 3, 4, 5].map(() => ({ s: 'lit' })), { w: w, h: h, letters: true, gap: gap, pairGap: pg });
      const b5 = boxes[5], x7 = HE ? b5.x - pg - w : b5.x + b5.w + pg, p7 = pop(t, S('f2') + 0.9, 0.45);
      popAt(p7, x7 + w / 2, 330, () => { ctx.save(); rrect(x7, 330 - h / 2, w, h, 12); ctx.fillStyle = rgba(C.star, 0.08); ctx.fill(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.restore(); text('?', x7 + w / 2, 332, C.star, F.NUM(52)); });
    });
  });
  // f3: the orbit is fixed in space, the Earth turns under it
  const f3a = fade(t, S('f3') - 0.1, 0.5) * fadeOut(t, S('f4') - 0.1, 0.4);
  if (f3a > 0) grp(f3a, () => {
    const v = view3(640, 352, 118, SM.yaw, SM.pitch), rr = 1.6, rot = 0.7 * Math.max(0, t - cue('f3', 1) + 0.1), u = TAU * (t - S('f3')) / 6.5;
    const Ps = pos3(rr, SM_I, SM_OM, u), G = [Ps[0] / rr, Ps[1] / rr, Ps[2] / rr], qs = proj3(Ps, v), qg = proj3(G, v), gA = fade(t, cue('f3', 2) - 0.15, 0.4);
    [true, false].forEach((back) => {
      if (!back) earth3(v, 1, rot, true);
      line3(v, ringPts(rr, SM_I, SM_OM, 140), back, back ? hx(C.you, '77') : C.you, back ? 1.8 : 2.6);
      if ((qs.d > 0) === back) grp(back ? 0.5 : 1, () => sat(qs.x, qs.y, 1));
    });
    grp(fade(t, cue('f3', 0) - 0.15, 0.4), () => { const q = proj3(pos3(rr, SM_I, SM_OM, Math.PI / 2), v); lockIcon(q.x, q.y - 22, 1.5, C.you); chip(T('fixed in space'), q.x, q.y - 58, C.you); });
    grp(fade(t, cue('f3', 1) - 0.15, 0.4), () => spinArrow3(v, 1.12, 3.16, 1.3, C.a, 3));
    if (gA > 0) grp(gA * (qg.d <= 0 ? 1 : 0.35), () => { line(qs.x, qs.y, qg.x, qg.y, hx(C.star, 'aa'), 1.5, [4, 4]); dot(qg.x, qg.y, 7, C.star); chip('?', qg.x + (qg.x > 640 ? 34 : -34), qg.y + 28, C.star); });
  });
  // f4: a person looks up as the satellite passes; the next chapter
  grp(fade(t, S('f4') + 0.05, 0.5), () => {
    const title = T('When does the satellite pass over me, and for how long?'), sz = Math.min(60, Math.floor(60 * 1120 / measure(title, F.DISP(60))));
    text(title, 640, 138, C.text, F.DISP(sz));
    const gy = 400, ph = ((t - S('f4')) / 4.6) % 1, phi = Math.PI * ph, sx = 640 - 430 * Math.cos(phi), sy = gy - 12 - 172 * Math.sin(phi);
    ctx.save(); ctx.strokeStyle = hx(C.a, 'aa'); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(640, gy + 1600, 1600, -Math.PI / 2 - 0.36, -Math.PI / 2 + 0.36); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.strokeStyle = hx(C.ink2, '33'); ctx.lineWidth = 1.4; ctx.setLineDash([3, 7]); ctx.beginPath(); ctx.ellipse(640, gy - 12, 430, 172, 0, Math.PI, TAU); ctx.stroke(); ctx.restore();
    grp(Math.sin(phi), () => line(640, gy - 36, sx, sy, hx(C.star, '88'), 1.4, [5, 5]));
    person(640, gy - 22, C.ink2); sat(sx, sy, 1);
    nextUp(t, S('f4') + 1.0, 'NEXT CHAPTER', 'The orbit relative to the ground', 470);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    warmFonts();
    TAGS.push([S('a3') + 0.2, cue('b3', 1) + 0.4, ['not to scale']]);
    TAGS.push([cue('b3', 1) + 1.0, S('T2') - 0.1, ['distances to scale']]);
    TAGS.push([S('T2') + 0.4, S('e3') - 0.2, ['not to scale']]);
    TAGS.push([S('f3') + 0.1, S('f4') - 0.1, ['not to scale']]);
  },
  scenes: function (t) {
    smTitle(t);
    smLine(t);
    if (t >= S('a1') && t < S('T1') + 0.5) smA(t);
    if (t >= cue('a2', 0) - 0.3 && t < S('T4') + 0.6) smChips(t);
    smB2D(t);
    if (t >= S('T2') - 0.1 && t < S('e3') + 0.5) sm3D(t);
    if (t >= S('T4') - 0.2 && t < S('e3') + 0.5) smE(t);
    if (t >= S('e3') && t < S('T5') + 0.5) { smE3(t); smE4(t); }
    if (t >= S('T5')) smF(t);
  }
});
window.VIDEO = VIDEO;
