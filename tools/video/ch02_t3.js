/* Chapter 2, topic 3 summary video: "The orbital plane in space" / "מישור המסלול במרחב", in English and Hebrew.
   Storyboard: plan.md section 5.4. Timeline: courses/apollo/chapters/02-orbital-elements/videos/t3/timeline.<lang>.json.
   Drawn with core.js, ch01_kit.js and ch02_kit.js. Every time is a row start S(), a cue() or a row end: no absolute seconds.
   Layout: one 3D picture (orthographic, as the chapter's sims: equator = xy-plane, north +z, +x = the vernal equinox), never
   mirrored; in Hebrew it stands on the right (x = 860) with the column of chips, readouts and words on the left (X(980));
   in English the picture is moved whole to the left (x = 420) and the column is on the right.
   The view looks from yaw -135: the vernal equinox points to the front left, the ascending node (Ω = 90°) to the front right,
   so that the Ω arc runs across the front of the Earth. Circular orbit r = 1.9 Earth radii (not to scale).
   A: a sheet with an ellipse on a table; one edge lifts about a line through the focus; the table becomes the equator.
   B: the inclination (0 -> 51.6 -> 90 -> 98.6), the 0-180 scale, two small rings at 80 and 100 degrees.
   C: the revolving door (Ω swings, i stays), the line of nodes, the ascending node, GPS (six planes at 55, 60 apart).
   D: Ω measured from the stars: the Greenwich angle keeps changing, the vernal equinox does not; the Ω arc; i and Ω together.
   E: three takeaways, then the six-slot strip with four slots lit and the next topic.
   Every string on screen is English in the code, through T(); the Hebrew is in the DICT block below. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 2 · TOPIC 3 · SUMMARY': 'פרק 2 · נושא 3 · סיכום', 'The orbital plane in space': 'מישור המסלול במרחב',
  'What page is the ellipse drawn on, and which way does that page face?': 'על איזה דף מצוירת האליפסה, ולאן הדף הזה פונה?',
  'same ellipse, another place': 'אותה אליפסה, מקום אחר', 'orbital plane': 'מישור המסלול', 'the page is the orbital plane': 'הדף הוא מישור המסלול',
  'pulled toward the center': 'נמשך אל המרכז', 'no sideways push': 'אין דחיפה הצידה',
  "so the plane passes through the Earth's center": 'לכן המישור עובר דרך מרכז כדור הארץ',
  'fixed direction': 'כיוון קבוע', 'the Earth turns inside it': 'כדור הארץ מסתובב בתוכו', 'a ball inside a hoop': 'כדור בתוך חישוק',
  'two numbers': 'שני מספרים', 'how much?': 'כמה?', 'which direction?': 'לאיזה כיוון?',
  'prograde': 'פרוגרדי', "with the Earth's rotation": 'עם כיוון הסיבוב של כדור הארץ', 'polar': 'קוטבי', 'over both poles': 'מעל שני הקטבים',
  'retrograde': 'רטרוגרדי', 'against the rotation': 'נגד כיוון הסיבוב', 'with the rotation': 'עם כיוון הסיבוב',
  'space station': 'תחנת החלל', 'Sentinel-2': 'סנטינל 2', 'revolving door': 'דלת מסתובבת', 'the angle does not change': 'הזווית לא משתנה',
  'line of nodes': 'קו הצמתים', 'south → north': 'דרום ← צפון', 'ascending node': 'הצומת העולה',
  '6 planes': '6 מישורים', 'nodes 60° apart': 'הצמתים במרחק 60 מעלות',
  'measured from where?': 'מאיפה מודדים?', 'Greenwich meridian': 'קו גריניץ׳', '15° an hour': '15 מעלות בשעה',
  'from Greenwich to the node': 'מגריניץ׳ עד הצומת', 'stays in place': 'נשאר במקום', 'needed: a fixed direction': 'צריך כיוון קבוע',
  'among the stars': 'בין הכוכבים', 'vernal equinox': 'נקודת האביב', 'from the vernal equinox': 'מנקודת האביב', 'eastward': 'מזרחה',
  'to the ascending node': 'עד הצומת העולה', 'right ascension of the ascending node': 'אומגה גדולה',
  "how much it's tilted": 'כמה נטוי', 'which direction': 'לאיזה כיוון', 'together they fix the plane': 'יחד הן קובעות את המישור',
  "The orbital plane passes through the Earth's center": 'מישור המסלול עובר דרך מרכז כדור הארץ',
  'and keeps its direction among the stars; the Earth turns inside it': 'ושומר על הכיוון שלו ביחס לכוכבים; כדור הארץ מסתובב בתוכו',
  'Inclination: the angle between the plane and the equator': 'אינקלינציה: הזווית בין המישור למשווה',
  'prograde up to 90°, retrograde above 90°': 'עד 90 מעלות פרוגרדי, מעל 90 מעלות רטרוגרדי',
  'Capital omega: the direction of the ascending node': 'אומגה גדולה: הכיוון של הצומת העולה',
  'measured from the vernal equinox, not from the ground': 'נמדדת מנקודת האביב, לא מהקרקע', 'The six elements': 'ששת האלמנטים'
});
const PX = () => X(420), PY = 330;          // centre of the 3D picture (860 in Hebrew, 420 in English)
const LC = () => X(980);                    // centre of the column (300 in Hebrew)
const SG = () => (HE ? -1 : 1);             // +1 when the reading order runs to the right
const SC = 100, YAW = -135, RO = 1.9, RDISC = 2.45, OM0 = 90, OM_A = 90;
const I_LIFT = 50, I_ISS = 51.6, I_POL = 90, I_S2 = 98.6, I_GPS = 55;
const EA = { a: 1.7, e: 0.35, w: 0 };       // section A: the drawn ellipse (its long axis on the hinge, the perigee to the front right)
const bump = (t, t0, d) => Math.sin(Math.PI * lin(t, t0, d));
let U_ANCH = null;                          // the satellite's u (degrees) through B and C: over the pole at b3 (2), at the node at c3 (1)

/* ------------------------------------------------------------------ the state of the picture */
function runAng(t, t0, t1, w, e) {         // the angle turned at rate w, ramped up after t0 and down before t1 over e seconds
  const I = (x) => x <= 0 ? 0 : x < e ? x * x / (2 * e) : x - e / 2;
  return w * (I(t - t0) - I(t - t1 + e));
}
function incDeg(t) {
  let i = I_LIFT * smooth(t, cue('a1', 2) - 0.1, 1.4);
  i += 15 * bump(t, cue('a5', 0) - 0.1, 1.6);
  i = mixN(i, 0, smooth(t, S('T1') - 0.3, 0.9));
  i = mixN(i, I_ISS, smooth(t, cue('b1', 1) - 0.1, 1.8));
  i = mixN(i, I_POL, smooth(t, cue('b3', 0) - 1.3, 1.3));
  i = mixN(i, I_S2, smooth(t, cue('b4', 0) - 1.1, 1.1));
  i = mixN(i, I_ISS, smooth(t, S('T2') - 0.3, 0.8));
  i = mixN(i, I_GPS, smooth(t, cue('c4', 0) - 0.3, 0.9));
  i = mixN(i, I_ISS, smooth(t, S('T3') - 0.2, 0.7));
  return i;
}
function omDeg(t) {             // A: the hinge runs across the screen (OM_A); the flat ring of b1 (i = 0) takes OM0 unseen
  return (t < S('b1') + 0.05 ? OM_A : OM0) + 40 * bump(t, cue('a5', 1) - 0.1, 1.8) + 360 * smooth(t, cue('c1', 1) - 0.1, E('c1') - 0.3 - cue('c1', 1));
}
function pitchDeg(t) {
  let p = 30;
  p = mixN(p, 55, smooth(t, cue('c4', 0) - 0.4, 1.0));
  p = mixN(p, 60, smooth(t, S('T3') - 0.2, 0.8));
  p = mixN(p, 30, smooth(t, cue('d3', 2) + 0.4, 1.6));
  return p;
}
const RATE_A = 0.9, RATE_D = 15 * D2R, GAP0 = 140;     // the Earth turns in a4 (rad/s) and in D (15° a second: one hour a second)
function rotE(t) {                          // the Greenwich meridian; it reaches the node minus GAP0 when D starts
  const a0 = cue('a4', 1) - 0.1, a1 = S('T1') + 0.3;
  return (OM0 - GAP0) * D2R - runAng(1e9, a0, a1, RATE_A, 0.6) + runAng(t, a0, a1, RATE_A, 0.6) + dRun(t);
}
function dRun(t) { return runAng(t, cue('d1', 1) - 0.1, 1e9, RATE_D, 0.6); }
function st3(t) {
  const am = smooth(t, S('a4') - 0.1, 1.2), off = 42 * (1 - smooth(t, S('a4') - 0.1, 1.4));
  return {
    inc: incDeg(t) * D2R, Om: omDeg(t) * D2R, w: EA.w * D2R, a: mixN(EA.a, RO, am), e: mixN(EA.e, 0, am),
    zo: 0.5 * (1 - smooth(t, cue('a1', 1) - 0.15, 0.5)), rot: rotE(t), v: view3(PX() + off, PY, SC, YAW, pitchDeg(t))
  };
}
function sheet3(s) {                       // a page around the ellipse, its edges parallel to the hinge (the line of nodes)
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let k = 0; k < 72; k++) { const nu = TAU * k / 72, r = rOf(s.a, s.e, nu), x = r * Math.cos(s.w + nu), y = r * Math.sin(s.w + nu);
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const N = pos3(1, s.inc, s.Om, 0), M = pos3(1, s.inc, s.Om, Math.PI / 2), pd = 0.32;
  return [[x0 - pd, y0 - pd], [x1 + pd, y0 - pd], [x1 + pd, y1 + pd], [x0 - pd, y1 + pd]].map((c) => [N[0] * c[0] + M[0] * c[1], N[1] * c[0] + M[1] * c[1], N[2] * c[0] + M[2] * c[1] + s.zo]);
}
function orb3(s, n) { return orbPts(s.a, s.e, s.inc, s.Om, s.w, n || 160).map((p) => [p[0], p[1], p[2] + s.zo]); }
function satState(t, s) {                  // A: true (Kepler) timing on the ellipse; B-C: the anchored u on the ring
  if (t < S('T1') + 0.2) {
    const nu = nuOfM(TAU * Math.max(0, t - S('a3') + 0.3) / 7, s.e);
    return { P: pos3(rOf(s.a, s.e, nu), s.inc, s.Om, s.w + nu), a: window01(t, S('a3') - 0.3, S('T1') + 0.2, 0.4, 0.4) };
  }
  const u = mAnchors(t, U_ANCH) * D2R;
  return { P: pos3(RO, s.inc, s.Om, u), u: u, a: window01(t, S('b2') - 0.3, S('T3') + 0.2, 0.4, 0.4) };
}
function normal3(i, Om) { return [Math.sin(i) * Math.sin(Om), -Math.sin(i) * Math.cos(Om), Math.cos(i)]; }
const add3 = (p, q, k) => [p[0] + q[0] * k, p[1] + q[1] * k, p[2] + q[2] * k];

/* ------------------------------------------------------------------ 3D drawing with a split function (f > 0: the far / lower side) */
function clipPoly(pts, f) {                 // the part of a closed 3D polygon where f <= 0 (f linear: one cut)
  const o = [];
  for (let k = 0; k < pts.length; k++) {
    const P = pts[k], Q = pts[(k + 1) % pts.length], fp = f(P), fq = f(Q);
    if (fp <= 0) o.push(P);
    if ((fp <= 0) !== (fq <= 0)) { const u = fp / (fp - fq); o.push([P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u, P[2] + (Q[2] - P[2]) * u]); }
  }
  return o;
}
function lineS(v, pts, f, back, col, w, dash) {   // line3 with any split function
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); let on = false, pq = null, pf = 0;
  for (let k = 0; k < pts.length; k++) {
    const q = proj3(pts[k], v), fv = f(pts[k]);
    if ((fv > 0) === back) {
      if (on) ctx.lineTo(q.x, q.y);
      else if (pq) { const u = pf / (pf - fv); ctx.moveTo(pq.x + (q.x - pq.x) * u, pq.y + (q.y - pq.y) * u); ctx.lineTo(q.x, q.y); }
      else ctx.moveTo(q.x, q.y);
      on = true;
    } else { if (on) { const u = pf / (pf - fv); ctx.lineTo(pq.x + (q.x - pq.x) * u, pq.y + (q.y - pq.y) * u); } on = false; }
    pq = q; pf = fv;
  }
  ctx.stroke(); ctx.restore();
}
function polyPath(v, pts) { pts.forEach((p, k) => { const q = proj3(p, v); k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }); ctx.closePath(); }
function polyS(v, pts, f, back, fill, stroke, hole) {   // the far (back) or near part of a flat polygon; hole: a polygon cut out of it
  const part = clipPoly(pts, back ? (p) => -f(p) : f); if (part.length < 3) return;
  ctx.save(); ctx.beginPath(); polyPath(v, part);
  if (hole) { const hp = clipPoly(hole, back ? (p) => -f(p) : f); if (hp.length > 2) polyPath(v, hp); }
  if (fill) { ctx.fillStyle = fill; ctx.fill('evenodd'); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.4; ctx.stroke(); }
  ctx.restore();
}
function arcArrow(v, pts, col, w) {        // a polyline seen from the front with an arrowhead at its end
  const q = pts.map((p) => proj3(p, v));
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  q.forEach((p, k) => k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke(); ctx.restore();
  const a = q[q.length - 2], b = q[q.length - 1], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
  arrow(b.x - dx / l * 10, b.y - dy / l * 10, b.x + dx / l * 5, b.y + dy / l * 5, col, w || 3);
}
function frontU(v, i, Om) {                // the angle u of the lowest ring point on the near side (where the motion arrow goes)
  let best = 0, by = -1e9;
  for (let k = 0; k < 72; k++) { const u = TAU * k / 72, q = proj3(pos3(RO, i, Om, u), v); if (q.d < 0 && q.y > by) { by = q.y; best = u; } }
  return best;
}
function tableQuad(v, cxp) {               // a table top in the equator, aligned with the screen (view coordinates x', y')
  const cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), P = (x, y) => [x * cy + y * sy, -x * sy + y * cy, 0];
  return [P(cxp - 3.1, -2.6), P(cxp + 3.1, -2.6), P(cxp + 3.1, 3.5), P(cxp - 3.1, 3.5)];
}

/* ------------------------------------------------------------------ small 2D pieces */
function colText(t, s, y, col, t0, t1, size) {   // a line (or two) of the column
  grp(window01(t, t0, t1, 0.4, 0.4), () => {
    const f = F.UI(size || 26, 700), ls = fitLines(T(s), f, 360);
    ls.forEach((l, k) => text(l, LC(), y + (k - (ls.length - 1) / 2) * (size || 26) * 1.35, col || C.text, f));
  });
}
function qChip(x, y, k, fill, pulse) {     // k 0: "how much?" -> i, inclination; k 1: "which direction?" -> Ω, RAAN
  const col = k ? C.b : C.c, w = 220, h = 48, x0 = x - w / 2;
  if (pulse > 0) grp(pulse * 0.8, () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; rrect(x0 - 7 * pulse, y - h / 2 - 7 * pulse, w + 14 * pulse, h + 14 * pulse, 30); ctx.stroke(); ctx.restore(); });
  ctx.save(); rrect(x0, y - h / 2, w, h, 24); ctx.fillStyle = hx(C.panel, 'e0'); ctx.fill(); ctx.restore();
  grp(1 - fill, () => { ctx.save(); rrect(x0, y - h / 2, w, h, 24); ctx.strokeStyle = hx(C.muted, 'bb'); ctx.lineWidth = 1.6; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.restore();
    text(T(k ? 'which direction?' : 'how much?'), x, y + 1, C.muted, F.UI(22, 700)); });
  grp(fill, () => {
    ctx.save(); rrect(x0, y - h / 2, w, h, 24); ctx.fillStyle = rgba(col, 0.14); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    const rs = HE ? x0 + w : x0, dir = HE ? -1 : 1;
    sym(k ? 'Ω' : 'i', rs + dir * 32, y + 1, col, 30);
    text(k ? 'RAAN' : T('inclination'), rs + dir * 58, y + 1, C.text, F.UI(22, 700), AL('left'));
  });
}
function pairChip(name, val, x, y, col) {  // a pill: a name and a value, in reading order (the value is set left to right)
  const fn = F.UI(22, 700), fv = F.SN(24), n = T(name), wn = measure(n, fn), wv = measure(val, fv), w = wn + wv + 70, h = 46, x0 = x - w / 2;
  ctx.save(); rrect(x0, y - h / 2, w, h, 23); ctx.fillStyle = hx(C.panel, 'e6'); ctx.fill(); ctx.strokeStyle = hx(col, 'aa'); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  const xa = HE ? x0 + w - 24 : x0 + 24, xb = HE ? x0 + 24 : x0 + w - 24;
  text(n, xa, y + 1, C.text, fn, AL('left')); text(val, xb, y + 1, col, fv, AL('right'));
  dot((xa + (HE ? -wn : wn) + xb + (HE ? wv : -wv)) / 2, y + 1, 2.5, C.muted);
}
function scale180(cx, cy, r, lw, words) {   // a half dial 0-180 (0 on the right, never mirrored): prograde zone C.c, retrograde C.d
  const P = (deg, rr) => [cx + rr * Math.cos(deg * D2R), cy - rr * Math.sin(deg * D2R)];
  ctx.save(); ctx.lineWidth = lw; ctx.lineCap = 'butt';
  ctx.strokeStyle = rgba(C.c, 0.8); ctx.beginPath(); ctx.arc(cx, cy, r, -Math.PI / 2, 0); ctx.stroke();
  ctx.strokeStyle = rgba(C.d, 0.8); ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 1.5 * Math.PI); ctx.stroke(); ctx.restore();
  line(cx - r - 6, cy, cx + r + 6, cy, C.line, 1.5);
  [0, 90, 180].forEach((d) => { const a = P(d, r - lw / 2 - 3), b = P(d, r + lw / 2 + 5); line(a[0], a[1], b[0], b[1], C.text, 2); });
  if (words) {
    text('0°', cx + r + 30, cy, C.ink2, F.SN(18)); text('180°', cx - r - 36, cy, C.ink2, F.SN(18)); text('90°', cx, cy - r - lw / 2 - 22, C.ink2, F.SN(18));
    text(T('prograde'), cx + r * 0.52, cy + 24, C.c, F.UI(17, 700)); text(T('retrograde'), cx - r * 0.52, cy + 24, C.d, F.UI(17, 700));
  }
}
function needle(cx, cy, r, deg, col, w) { line(cx, cy, cx + r * Math.cos(deg * D2R), cy - r * Math.sin(deg * D2R), col, w || 3); dot(cx, cy, 4.5, col); }

/* ------------------------------------------------------------------ title */
function titleMotif(t, a) {
  grp(a * fade(t, 1.0, 0.6), () => {
    const v = view3(640, 540, 28, YAW, 26), i = 50 * D2R, Om = OM0 * D2R, ring = ringPts(RO, i, Om, 72);
    const q = proj3(pos3(RO, i, Om, 1.1 * t), v);
    line3(v, ring, true, hx(C.you, '66'), 1.4); if (q.d > 0) sat(q.x, q.y, 0.6);
    earth3(v, 1, 0.8 * t, true);
    line3(v, ring, false, C.you, 2); if (q.d <= 0) sat(q.x, q.y, 1);
  });
}

/* ------------------------------------------------------------------ A, before the Earth: the table */
function worldA(t, s) {
  const v = s.v, fz = (p) => -p[2], sh = sheet3(s), pts = orb3(s), n = pts.length - 1;
  const sub = pts.slice(0, Math.max(2, Math.round(n * smooth(t, S('a1') + 0.3, 1.6))) + 1);
  const sa = fade(t, S('a1') - 0.1, 0.5), paper = '#27324f';
  const hp = smooth(t, S('a2') + 0.1, 1.4), ha = window01(t, S('a2') + 0.1, S('a2') + 2.3, 0.2, 0.6), hl = pts.slice(0, Math.max(2, Math.round(n * hp)) + 1);
  grp(sa, () => { polyS(v, sh, fz, true, paper, hx(C.hair2, '88')); lineS(v, sub, fz, true, hx(C.you, 'aa'), 2.2); if (ha > 0) grp(ha, () => lineS(v, hl, fz, true, C.starHot, 3.5)); });
  quad3(v, tableQuad(v, -0.42), rgba('#16203a', 0.9), C.line, 1.5);
  if (s.zo > 0.01) grp(sa * s.zo / 0.5 * 0.5, () => quad3(v, sheet3(Object.assign({}, s, { zo: 0 })).map((p) => [p[0] + 0.1, p[1] - 0.1, 0]), 'rgba(0,0,0,.6)', null));
  const ga = fade(t, cue('a1', 2) - 0.1, 0.8);
  if (ga > 0) grp(ga * 0.7, () => lineS(v, orbPts(EA.a, EA.e, 0, s.Om, s.w, 160), (p) => -1, false, hx(C.you, '88'), 1.6, [6, 6]));
  grp(sa, () => { polyS(v, sh, fz, false, paper, hx(C.hair2, 'cc')); lineS(v, sub, fz, false, C.you, 2.8); if (ha > 0) grp(ha, () => lineS(v, hl, fz, false, C.starHot, 4)); });
}

/* ------------------------------------------------------------------ A-D, around the Earth */
function worldB(t, s, mA) {
  const v = s.v, fd = (p) => proj3(p, v).d, inc = s.inc, Om = s.Om, ss = satState(t, s);
  const shA = fadeOut(t, S('a4') + 0.1, 1.0);
  const axA = window01(t, S('b3'), S('T4') + 0.3, 0.6, 0.4), axHi = window01(t, cue('c1', 1) - 0.2, E('c1'), 0.4, 0.5);
  const swDeg = (Om / D2R - OM0) % 360, ghA = window01(t, cue('c1', 1), S('c2') + 0.6, 0.2, 0.6);
  const sixA = window01(t, cue('c4', 0) - 0.2, S('T3') + 0.2, 0.5, 0.4), nodeDots6 = window01(t, cue('c4', 2) - 0.15, S('T3') + 0.2, 0.4, 0.4);
  const glow = window01(t, cue('c2', 0) - 0.1, cue('c2', 1) + 0.6, 0.3, 0.5), nlA = window01(t, cue('c2', 1) - 0.1, S('T4') + 0.3, 0.5, 0.4);
  const ascA = window01(t, cue('c3', 1) - 0.1, S('T4') + 0.3, 0.3, 0.4);
  const incA = Math.max(window01(t, cue('b1', 1) - 0.1, cue('c2', 0) - 0.1, 0.4, 0.5), window01(t, cue('c4', 1) - 0.25, S('T3') + 0.1, 0.4, 0.5), window01(t, cue('d4', 0) - 0.15, S('T4') + 0.3, 0.4, 0.4));
  const incW = 3 + 2 * bump(t, cue('c4', 1) - 0.1, 0.9) + 2 * bump(t, cue('d4', 0) - 0.1, 1.0);
  const grA = window01(t, cue('d1', 0) - 0.15, S('d4') + 0.3, 0.5, 0.5) * (1 - 0.55 * smooth(t, S('d3'), 0.8));
  const pkA = window01(t, cue('d1', 1) - 0.1, S('d2') + 1.8, 0.5, 0.5);
  const veA = window01(t, cue('d2', 1) - 0.15, S('T4') + 0.3, 0.5, 0.4), stA = window01(t, cue('d2', 0) - 0.2, S('T4') + 0.3, 0.6, 0.4);
  const omP = smooth(t, cue('d3', 0) - 0.1, Math.max(0.8, cue('d3', 1) - cue('d3', 0))), omA = window01(t, cue('d3', 0) - 0.15, S('T4') + 0.3, 0.3, 0.4);
  const omW = 4.5 + 2.5 * bump(t, cue('d4', 1) - 0.1, 1.0);
  const flash = bump(t, cue('d4', 2) - 0.1, 1.1);
  const mvA = window01(t, cue('b2', 0) - 0.1, cue('b5', 1) - 0.3, 0.4, 0.4), spA = Math.max(mvA, window01(t, cue('a4', 1) - 0.1, S('T1'), 0.4, 0.4));
  const pullA = window01(t, cue('a3', 0) - 0.1, S('a4') + 0.3, 0.4, 0.4), sideA = window01(t, cue('a3', 1) - 0.1, S('a4') + 0.3, 0.4, 0.4);
  const G = s.rot, gap = (((Om - G) % TAU) + TAU) % TAU, nU = [Math.cos(Om), Math.sin(Om), 0], OmM = ((Om % TAU) + TAU) % TAU;
  if (stA > 0) stars3(v, 2.9, stA, true);
  const pass = (back) => {
    disc3(v, 0, 0, 1, RDISC, back, rgba(C.a, 0.08)); line3(v, ringPts(RDISC, 0, 0, 96), back, hx(C.a, back ? '33' : '66'), 1.2);
    if (axA > 0) grp(axA, () => line3(v, linePts([0, 0, -1.4], [0, 0, 1.4], 30), back, axHi > 0 ? mix(C.ink2, C.a, axHi) : hx(C.ink2, back ? '66' : 'aa'), 1.5 + axHi, [4, 4]));
    if (shA > 0) grp(shA, () => { const sh = sheet3(s), edge = [];
      sh.forEach((p, k) => edge.push(...linePts(p, sh[(k + 1) % 4], 16)));
      polyS(v, sh, fd, back, back ? rgba(C.you, 0.06) : rgba(C.you, 0.1), null, back ? null : ringPts(1, inc, Om, 48));
      line3(v, edge, back, rgba(C.you, back ? 0.25 : 0.42), 1.4); });
    if (ghA > 0) for (let k = 1; k < 6; k++) { const ga = ghA * clamp((swDeg - 60 * k) / 18); if (ga > 0) grp(ga * 0.5, () => line3(v, ringPts(RO, inc, (OM0 + 60 * k) * D2R, 96), back, hx(C.you, back ? '55' : 'aa'), 1.4)); }
    if (sixA > 0) grp(sixA, () => { for (let k = 1; k < 6; k++) line3(v, ringPts(RO, inc, Om + k * Math.PI / 3, 96), back, hx(C.you, back ? '55' : 'bb'), back ? 1.2 : 1.7); });
    if (glow > 0) grp(glow, () => line3(v, linePts(add3([0, 0, 0], nU, -RDISC), add3([0, 0, 0], nU, RDISC), 40), back, rgba(C.b, 0.3 + 0.15 * Math.sin(t * 9)), 11));
    if (nlA > 0) grp(nlA, () => line3(v, linePts(add3([0, 0, 0], nU, -RDISC), add3([0, 0, 0], nU, RDISC), 40), back, back ? hx(C.b, '77') : C.b, back ? 2 : 3));
    line3(v, orb3(s, 160), back, back ? hx(C.you, '77') : (flash > 0 ? mix(C.you, C.starHot, flash) : C.you), back ? 1.8 : 2.6 + 2 * flash);
    if (incA > 0) grp(incA, () => incArc3(v, inc, Om, RO, 0.55, back, C.c, incW));
    if (pkA > 0) grp(pkA, () => line3(v, arcPts(1.5, G, G + gap, 48), back, back ? hx(C.d, '88') : C.d, 3));
    if (grA > 0) grp(grA, () => line3(v, linePts([Math.cos(G), Math.sin(G), 0], [2.15 * Math.cos(G), 2.15 * Math.sin(G), 0], 20), back, back ? hx(C.d, '88') : C.d, 3.2));
    if (veA > 0) vernal3(v, 1.05, 2.6, back, back ? hx(C.b, '99') : C.b, veA);
    if (omA > 0 && omP > 0) grp(omA, () => line3(v, arcPts(1.32, 0, OmM * omP, 48), back, back ? hx(C.b, '99') : C.b, omW));
    if (nodeDots6 > 0) grp(nodeDots6, () => { for (let k = 0; k < 6; k++) dot3(v, pos3(RO, 0, Om + k * Math.PI / 3, 0), back, 6, C.b); line3(v, arcPts(RO, Om - Math.PI / 3, Om, 30), back, C.b, 3); });
    if (ascA > 0) grp(ascA, () => { dot3(v, add3([0, 0, 0], nU, RO), back, 7.5, C.b); dot3(v, add3([0, 0, 0], nU, -RO), back, 6, hx(C.b, '88'), true); });
    if (sixA > 0) grp(sixA, () => { for (let k = 1; k < 6; k++) { const q = proj3(pos3(RO, inc, Om + k * Math.PI / 3, (ss.u || 0) + 0.6 * k), v); if ((q.d > 0) === back) dot(q.x, q.y, back ? 3 : 4.5, back ? hx(C.you, '88') : C.you); } });
    if (ss.a > 0) { const q = proj3(ss.P, v); if ((q.d > 0) === back) grp(ss.a * (back ? 0.55 : 1), () => sat(q.x, q.y, 1)); }
    if (pullA > 0 && ss.a > 0) grp(pullA * ss.a, () => arrow3(v, ss.P, add3(ss.P, ss.P, -0.48), back, C.d, 3.5));
    if (sideA > 0 && ss.a > 0) grp(sideA * ss.a, () => arrow3(v, ss.P, add3(ss.P, normal3(inc, Om), 1.25), back, C.ink2, 3));
  };
  pass(true);
  earth3(v, 1, s.rot, false);
  const mkA = Math.max(window01(t, S('a4') - 0.2, S('T1') + 0.8, 0.5, 0.5), fade(t, S('T3') - 0.2, 0.5));   // the marked meridian (Greenwich)
  if (mkA > 0) { const mp = []; for (let la = -90; la <= 90; la += 6) mp.push([Math.cos(la * D2R) * Math.cos(s.rot), Math.cos(la * D2R) * Math.sin(s.rot), Math.sin(la * D2R)]); grp(mkA, () => line3(v, mp, false, C.d, 2.6)); }
  // a3 (3): the plane passes through the centre: the cut across the Earth and the centre
  const cutA = window01(t, cue('a3', 2) - 0.15, S('a4') + 1.0, 0.4, 0.6);
  if (cutA > 0) grp(cutA, () => { line3(v, ringPts(1, inc, Om, 72), false, C.you, 2, [6, 5]); const c = proj3([0, 0, 0], v); dot(c.x, c.y, 6, C.text); circle(c.x, c.y, 11 + 6 * bump(t, cue('a3', 2) - 0.1, 0.9), hx(C.text, '88'), 1.5); });
  pass(false);
  // arrows and marks in front of everything
  if (sideA > 0 && ss.a > 0) grp(sideA * ss.a * fade(t, cue('a3', 1) + 0.4, 0.3), () => { const m = proj3(add3(ss.P, normal3(inc, Om), 0.7), v); crossMark(m.x, m.y, 1.3, C.d); });
  if (spA > 0) grp(spA, () => spinArrow3(v, 1.1, -Math.PI / 2 - v.yaw - 0.6, 1.2, C.a, 3));
  if (mvA > 0) { const uf = frontU(v, inc, Om); grp(mvA, () => arcArrow(v, planeArc(RO + 0.24, inc, Om, uf - 0.42, uf + 0.42, 24), C.you, 3)); }
  // poles: flags (b3)
  const flA = window01(t, cue('b3', 1) - 0.15, cue('b5', 1) - 0.3, 0.4, 0.4);
  if (flA > 0) grp(flA, () => { const n = proj3([0, 0, 1.0], v), sp = proj3([0, 0, -1.0], v); flagIcon(n.x, n.y - 2, 1, C.star); flagIcon(sp.x, sp.y + 26, 1, C.star); });
  // c3: south -> north at the ascending node
  const snA = window01(t, cue('c3', 0) - 0.15, S('c4') + 0.2, 0.4, 0.4);
  if (snA > 0) grp(snA, () => { const N = add3([0, 0, 0], nU, RO), a = proj3(add3(N, [0, 0, 1], -0.38), v), b = proj3(add3(N, [0, 0, 1], 0.5), v);
    arrow(a.x, a.y, b.x, b.y, C.text, 3); text(T('south → north'), b.x + 18, (a.y + b.y) / 2 - 4, C.text, F.UI(19, 700), 'left'); });
  // the inclination symbol
  if (incA > 0 && inc > 0.15) grp(incA * clamp((inc / D2R - 8) / 10), () => {
    const N = add3([0, 0, 0], nU, RO), Eq = [-Math.sin(Om), Math.cos(Om), 0], h = inc / 2, P = [N[0] + 0.85 * Math.cos(h) * Eq[0], N[1] + 0.85 * Math.cos(h) * Eq[1], 0.85 * Math.sin(h)];
    const q = proj3(P, v); vlabel('i', q.x, q.y, C.c, 28);
  });
  // labels
  const lab = (p, s2, col, a, push, dy, font) => { if (a > 0) grp(a, () => label3(v, p, s2, col, font || F.UI(20, 700), push, dy)); };
  lab(pos3(2.3, inc, Om, 2.0), 'orbital plane', C.you, window01(t, cue('a2', 1) - 0.1, S('a4') + 0.4, 0.4, 0.4) * mA, 6, 0, F.UI(22, 700));
  lab(add3([0, 0, 0], nU, -RDISC - 0.1), 'line of nodes', C.b, window01(t, cue('c2', 1) - 0.1, cue('c4', 0) - 0.2, 0.4, 0.4), 30, -6);
  lab(add3([0, 0, 0], nU, RO), 'ascending node', C.b, Math.max(window01(t, cue('c3', 1) - 0.1, cue('c4', 0) - 0.2, 0.3, 0.4), window01(t, S('T3') + 0.3, S('d2') + 0.3, 0.4, 0.4)), 36, 22);
  lab([2.15 * Math.cos(G), 2.15 * Math.sin(G), 0], 'Greenwich meridian', C.d, window01(t, cue('d1', 0) - 0.1, S('d3') - 0.2, 0.4, 0.4), 30, 0);
  if (veA > 0) grp(veA, () => { const q = proj3([2.9, 0, 0], v); text(T('vernal equinox'), q.x, q.y + 30, C.b, F.UI(20, 700)); });
  if (pkA > 0) { const q = proj3([1.5 * Math.cos(G + gap / 2), 1.5 * Math.sin(G + gap / 2), 0], v); grp(pkA * (1 - fade(t, S('d2') + 0.5, 0.4) * 0.6), () => pad(fmtU(gap / D2R, 0, '°'), q.x, q.y + 2, F.SN(18), C.d)); }
  if (omA > 0 && omP > 0.05) grp(omA, () => { const a = proj3([1.32 * Math.cos(OmM * omP - 0.06), 1.32 * Math.sin(OmM * omP - 0.06), 0], v), b = proj3([1.32 * Math.cos(OmM * omP), 1.32 * Math.sin(OmM * omP), 0], v);
    if (b.d <= 0) { const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1; arrow(b.x - dx / l * 12, b.y - dy / l * 12, b.x + dx / l * 6, b.y + dy / l * 6, C.b, omW); } });
  if (omA > 0) grp(omA * fade(t, cue('d3', 2) - 0.15, 0.4), () => { const q = proj3([1.66 * Math.cos(OmM / 2), 1.66 * Math.sin(OmM / 2), 0], v); vlabel('Ω', q.x, q.y, C.b, 32); });
  if (nodeDots6 > 0) grp(nodeDots6, () => { const q = proj3(pos3(2.2, 0, Om - Math.PI / 6, 0), v); pad('60°', q.x, q.y, F.SN(20), C.b); });
  // locks: the ring keeps its direction (a4), the node stays in place (d1)
  const lkA = window01(t, cue('a4', 0) - 0.1, S('a5') + 0.3, 0.4, 0.4);
  if (lkA > 0) grp(lkA, () => { const q = proj3(pos3(RO, inc, Om, 1.9), v); lockIcon(q.x, q.y - 26, 1.3, C.you); });
  const lnA = window01(t, cue('d1', 2) - 0.15, S('d2') + 0.6, 0.4, 0.4);
  if (lnA > 0) grp(lnA, () => { const q = proj3(add3([0, 0, 0], nU, RO), v); lockIcon(q.x + 22, q.y - 22, 1.3, C.b); text(T('stays in place'), q.x + 40, q.y - 20, C.b, F.UI(19, 700), 'left'); });
}

/* ------------------------------------------------------------------ b5: two small rings at 80 and 100 degrees */
function smallViews(t, a) {
  grp(a, () => {
    [80, 100].forEach((deg, k) => {
      const cx = PX() + (k ? 1 : -1) * SG() * 175, v = view3(cx, PY - 20, 56, k ? -30 : 30, 22), i = deg * D2R, Om = -Math.PI / 2, col = k ? C.d : C.c;
      const ring = ringPts(RO, i, Om, 96), u = 1.1 * Math.max(0, t - cue('b5', 1)), q = proj3(pos3(RO, i, Om, u), v), sa = fade(t, cue('b5', 1) + 0.2, 0.4);
      const pass = (back) => {
        disc3(v, 0, 0, 1, 2.2, back, rgba(C.a, 0.08)); line3(v, ringPts(2.2, 0, 0, 72), back, hx(C.a, back ? '33' : '66'), 1.1);
        line3(v, ring, back, back ? hx(C.you, '77') : C.you, back ? 1.6 : 2.4); incArc3(v, i, Om, RO, 0.62, back, C.c, 3);
        if ((q.d > 0) === back) grp(sa * (back ? 0.55 : 1), () => sat(q.x, q.y, 1));
      };
      pass(true); earth3(v, 1, 0.5 * t, false); pass(false);
      text(deg + '°', cx, PY + 140, col, F.SN(30));
      grp(fade(t, cue('b5', 2) - 0.15, 0.4), () => {
        const uf = frontU(v, i, Om); arcArrow(v, planeArc(RO + 0.28, i, Om, uf - 0.5, uf + 0.5, 20), C.you, 3.2);
        spinArrow3(v, 1.1, -Math.PI / 2 - v.yaw - 0.6, 1.2, C.a, 3);
        text(T(k ? 'against the rotation' : 'with the rotation'), cx, PY + 178, col, F.UI(20, 700));
      });
    });
  });
}

/* ------------------------------------------------------------------ the column */
function column(t, s) {
  const lc = LC(), inc = s.inc / D2R;
  // A
  colText(t, 'same ellipse, another place', 250, C.text, cue('a2', 0) - 0.15, E('a2'));
  colText(t, 'the page is the orbital plane', 312, C.you, cue('a2', 1) - 0.1, E('a2'));
  colText(t, 'pulled toward the center', 230, C.d, cue('a3', 0) - 0.1, E('a3'));
  grp(window01(t, cue('a3', 1) - 0.1, E('a3'), 0.4, 0.4), () => { text(T('no sideways push'), lc, 296, C.ink2, F.UI(26, 700));
 });
  colText(t, "so the plane passes through the Earth's center", 380, C.text, cue('a3', 2) - 0.15, E('a3'), 28);
  const a4e = Math.max(S('a5') + 0.4, cue('a5', 0) - 0.25);
  grp(window01(t, cue('a4', 0) - 0.1, a4e, 0.4, 0.4), () => { const w = measure(T('fixed direction'), F.UI(26, 700));
    lockIcon(lc - SG() * (w / 2 + 22), 248, 1.2, C.you); text(T('fixed direction'), lc + SG() * 12, 250, C.you, F.UI(26, 700)); });
  colText(t, 'the Earth turns inside it', 312, C.a, cue('a4', 1) - 0.1, a4e);
  colText(t, 'a ball inside a hoop', 380, C.text, cue('a4', 2) - 0.15, a4e, 28);
  colText(t, 'two numbers', 196, C.ink2, S('a5') + 0.3, S('T1') + 0.2);
  // the two chips: A (a5) -> top of the column (B-D) -> lower again (d4)
  let cy = mixN(260, 140, smooth(t, S('T1') - 0.3, 0.8)); cy = mixN(cy, 250, smooth(t, S('d4') - 0.2, 0.8));
  const ca = fadeOut(t, S('T4'), 0.4);
  [0, 1].forEach((k) => {
    const p = pop(t, cue('a5', k) - 0.15, 0.4), x = lc + (k ? 1 : -1) * SG() * 118;
    const fill = k ? fade(t, cue('d3', 2) - 0.15, 0.4) : fade(t, cue('b1', 0) - 0.15, 0.4);
    const pulse = k ? Math.max(bump(t, cue('d3', 2) - 0.15, 1.0), bump(t, cue('d4', 1) - 0.1, 1.0)) : Math.max(bump(t, cue('b1', 0) - 0.15, 1.0), bump(t, cue('d4', 0) - 0.1, 1.0));
    grp(ca, () => popAt(p, x, cy, () => qChip(x, cy, k, fill, pulse)));
  });
  // B: the inclination readout (also in C, with a lock from c1)
  const ra = Math.max(window01(t, cue('b1', 1) - 0.15, cue('b5', 1) - 0.2, 0.4, 0.4), window01(t, S('T2'), S('T3') + 0.2, 0.4, 0.4));
  if (ra > 0) grp(ra, () => {
    readout(T('inclination'), fmtU(inc, 1, '°'), lc, 272, C.c, 230);
    const lk = window01(t, cue('c1', 0) - 0.15, S('c4') + 0.2, 0.3, 0.4); if (lk > 0) grp(lk, () => lockIcon(lc + SG() * 88, 287, 1.2, C.c));
  });
  const tagW = (s1, s2, col, t0, t1) => grp(window01(t, t0, t1, 0.35, 0.35), () => { text(T(s1), lc, 392, col, F.UI(38, 700)); text(T(s2), lc, 434, C.ink2, F.UI(21, 700)); });
  tagW('prograde', "with the Earth's rotation", C.c, cue('b2', 0) - 0.15, cue('b3', 0) - 0.1);
  tagW('polar', 'over both poles', C.text, cue('b3', 0) - 0.1, cue('b4', 0) - 0.1);
  tagW('retrograde', 'against the rotation', C.d, cue('b4', 0) - 0.1, S('b5') + 0.3);
  grp(window01(t, cue('b2', 1) - 0.15, cue('b3', 0) - 0.1, 0.4, 0.35), () => pairChip('space station', '51.6°', lc, 500, C.c));
  grp(window01(t, cue('b4', 1) - 0.15, S('b5') + 0.3, 0.4, 0.35), () => pairChip('Sentinel-2', '98.6°', lc, 500, C.d));
  // b5: the 0-180 dial
  const da = window01(t, S('b5') + 0.2, S('T2') + 0.2, 0.5, 0.4);
  if (da > 0) grp(da, () => {
    const cx = lc, cy2 = 480, r = 118;
    scale180(cx, cy2, r, 10, true);
    grp(fadeOut(t, cue('b5', 1) - 0.2, 0.3), () => needle(cx, cy2, r - 16, mixN(I_S2, 180, smooth(t, cue('b5', 0) - 0.15, 1.0)), C.text, 3));
    grp(fade(t, cue('b5', 1) - 0.15, 0.4), () => { needle(cx, cy2, r - 16, 80, C.c, 3); needle(cx, cy2, r - 16, 100, C.d, 3); });
  });
  // C
  grp(window01(t, cue('c1', 2) - 0.15, S('c2') + 0.3, 0.4, 0.4), () => {
    doorIcon(lc, 418, 1.3, (s.Om - OM0 * D2R) * 1.0); text(T('revolving door'), lc, 472, C.text, F.UI(24, 700));
    text(T('the angle does not change'), lc, 508, C.c, F.UI(20, 700));
  });
  grp(window01(t, cue('c4', 0) - 0.15, S('T3') + 0.1, 0.4, 0.4), () => text('GPS', lc, 392, C.text, F.UI(40, 700)));
  colText(t, '6 planes', 444, C.you, cue('c4', 0) - 0.05, S('T3') + 0.1, 26);
  colText(t, 'nodes 60° apart', 492, C.b, cue('c4', 2) - 0.15, S('T3') + 0.1, 24);
  // D
  colText(t, 'measured from where?', 214, C.text, S('d1') + 0.3, S('d2') + 1.9, 28);
  const hrs = dRun(t) / RATE_D;
  grp(window01(t, cue('d1', 1) - 0.15, S('d2') + 1.9, 0.4, 0.4), () => {
    const kx = lc - SG() * 92; clockFace(kx, 312, 44, hrs * TAU / 12, C.d, 12);
    text(fmtU(hrs, 1, 'h'), lc + SG() * 66, 296, C.text, F.SN(28)); text(T('15° an hour'), lc + SG() * 66, 334, C.d, F.UI(19, 700));
  });
  grp(window01(t, cue('d1', 1) + 0.2, S('d2') + 1.9, 0.4, 0.4), () => {
    const gap = ((((s.Om - s.rot) % TAU) + TAU) % TAU) / D2R;
    readout(T('from Greenwich to the node'), fmtU(gap, 0, '°'), lc, 446, C.d, 270);
    grp(fade(t, S('d2') + 0.4, 0.3), () => crossMark(lc, 455, 3.2, C.d));
  });
  colText(t, 'needed: a fixed direction', 240, C.text, S('d2') + 2.2, S('d3') + 0.1, 28);
  colText(t, 'among the stars', 292, C.ink2, cue('d2', 0) - 0.2, S('d3') + 0.1, 24);
  grp(window01(t, cue('d2', 1) - 0.15, S('d3') + 0.1, 0.4, 0.4), () => { starShape(lc, 352, 12, C.b); text(T('vernal equinox'), lc, 392, C.b, F.UI(30, 700)); });
  colText(t, 'from the vernal equinox', 222, C.b, S('d3') + 0.2, S('d4') + 0.1, 24);
  colText(t, 'eastward', 264, C.text, cue('d3', 0) - 0.15, S('d4') + 0.1, 24);
  colText(t, 'to the ascending node', 306, C.b, cue('d3', 1) - 0.15, S('d4') + 0.1, 24);
  grp(window01(t, cue('d3', 2) - 0.15, S('d4') + 0.1, 0.4, 0.4), () => {
    sym('Ω', lc, 388, C.b, 58); text('RAAN', lc, 444, C.b, F.UI(28, 700));
    const sub = T('right ascension of the ascending node'); text(sub, lc, 480, C.ink2, F.UI(measure(sub, F.UI(20, 600)) > 360 ? 17 : 20, 600));
  });
  // d4: what each number says
  grp(window01(t, cue('d4', 0) - 0.15, S('T4'), 0.4, 0.4), () => text(T("how much it's tilted"), lc - SG() * 118, 306, C.c, F.UI(21, 700)));
  grp(window01(t, cue('d4', 1) - 0.15, S('T4'), 0.4, 0.4), () => text(T('which direction'), lc + SG() * 118, 306, C.b, F.UI(21, 700)));
  grp(window01(t, cue('d4', 2) - 0.15, S('T4'), 0.4, 0.4), () => {
    ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(lc - 200, 332); ctx.lineTo(lc - 200, 344); ctx.lineTo(lc + 200, 344); ctx.lineTo(lc + 200, 332); ctx.stroke(); ctx.restore();
    lockIcon(lc, 380, 1.4, C.you); text(T('together they fix the plane'), lc, 418, C.you, F.UI(26, 700));
  });
}

/* ------------------------------------------------------------------ the stage of A-D */
function stage(t) {
  const s = st3(t), mB = smooth(t, cue('a2', 1) - 0.1, 0.9);
  const mainA = 1 - window01(t, cue('b5', 1) - 0.3, S('T2') + 0.3, 0.5, 0.5);
  if (mB < 1) grp(1 - mB, () => worldA(t, s));
  if (mB > 0) grp(mB * mainA, () => worldB(t, s, mB));
  const sv = window01(t, cue('b5', 1) - 0.2, S('T2') + 0.2, 0.5, 0.5);
  if (sv > 0) smallViews(t, sv);
  column(t, s);
}

/* ------------------------------------------------------------------ E · three takeaways, next topic */
function sceneE(t) {
  const mx = X(1110);
  const items = [
    (x, y) => {
      itemTextFit("The orbital plane passes through the Earth's center", x, y - 18, C.text, 30, 700);
      itemTextFit('and keeps its direction among the stars; the Earth turns inside it', x, y + 26, C.ink2, 24, 700);
      const v = view3(mx + 20, y, 24, YAW, 24), ring = ringPts(RO, 50 * D2R, OM0 * D2R, 72);
      line3(v, ring, true, hx(C.you, '77'), 1.4); earth3(v, 1, 1.2 * (t - S('e2')), true); line3(v, ring, false, C.you, 2.2);
    },
    (x, y) => {
      itemTextFit('Inclination: the angle between the plane and the equator', x, y - 18, C.text, 30, 700);
      itemTextFit('prograde up to 90°, retrograde above 90°', x, y + 26, C.ink2, 24, 700);
      const cx = mx + 20, cy = y + 22; scale180(cx, cy, 44, 6, false); needle(cx, cy, 36, 90 + 70 * Math.sin(TAU * (t - S('e3')) / 5), C.text, 2.5);
    },
    (x, y) => {
      itemTextFit('Capital omega: the direction of the ascending node', x, y - 18, C.text, 30, 700);
      itemTextFit('measured from the vernal equinox, not from the ground', x, y + 26, C.ink2, 24, 700);
      const v = view3(mx + 20, y + 4, 26, YAW, 50), Om = OM0 * D2R;
      line3(v, ringPts(2.1, 0, 0, 72), true, hx(C.a, '44'), 1); earth3(v, 1, 1.2 * (t - S('e4')), false); line3(v, ringPts(2.1, 0, 0, 72), false, hx(C.a, '77'), 1.2);
      vernal3(v, 1.05, 2.5, false, C.b); line3(v, arcPts(1.45, 0, Om * smooth(t, S('e4') + 0.6, 1.0), 30), false, C.b, 3);
      dot3(v, [0, RO, 0], false, 5, C.b);
    }
  ];
  takeaways(t, S('e1'), S('e5') + 0.2, items, [S('e2'), S('e3'), S('e4')]);
  // e5: four of the six numbers are known
  grp(fade(t, S('e5') + 0.35, 0.5), () => {
    const t0 = Math.max(cue('e5', 0) - 0.1, S('e5') + 0.45), st = [];
    for (let k = 0; k < 6; k++) {
      if (k < 4) { const tk = t0 + 0.18 * k; st.push(t >= tk ? { s: 'lit', p: bump(t, tk, 0.6) } : { s: 'empty' }); }
      else st.push({ s: 'empty', p: t >= cue('e5', 1) - 0.1 ? 0.5 + 0.5 * Math.sin(TAU * (t - cue('e5', 1)) / 1.4 - Math.PI / 2) : 0 });
    }
    sixSlots(t, 640, 290, st, { w: 150, h: 70, letters: true, caps: true });
    nextUp(t, cue('e5', 2), 'NEXT TOPIC', 'The six elements', 470);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    warmFonts();
    const t1 = cue('b3', 1), t2 = cue('c3', 0), u1 = 90, u2 = 360 * Math.round((u1 + 50 * (t2 - t1)) / 360);
    U_ANCH = [[t1, u1], [t2, u2]];
    TAGS.push([cue('a2', 1), S('T4'), ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) topicTitle2(t, 0.3, S('a1') - 0.1, 'CHAPTER 2 · TOPIC 3 · SUMMARY', 'The orbital plane in space',
      'What page is the ellipse drawn on, and which way does that page face?', S('s1') + 0.3, titleMotif);
    if (t >= S('a1') - 0.3 && t < S('T4') + 0.6) grp(fade(t, S('a1') - 0.3, 0.5) * fadeOut(t, S('T4'), 0.5), () => stage(t));
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => sceneE(t));
  }
});
window.VIDEO = VIDEO;
