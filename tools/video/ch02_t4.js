/* Apollo chapter 2, topic 4 summary video, "The six orbital elements" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch02_t4_script.py. Storyboard: courses/apollo/chapters/02-orbital-elements/videos/
   plan.md, section 5.5. Timeline: courses/apollo/chapters/02-orbital-elements/videos/t4/timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js and ch02_kit.js. Every time is a row start S(), a cue() or a row end: no absolute seconds.
   Layout: the picture at X(410) (left in English, right in Hebrew; the diagrams themselves are never mirrored), cards and
   readouts in the column at X(990); the six-slot strip (a, e, i, Ω, ω, ν) along the bottom (y = 566) through sections A to C.
   Scenes: S title · A the argument of perigee: the ellipse turns on its sheet about the focus (two ghosts), ω from the ascending
   node to perigee in the direction of motion, Molniya (ω = 270°, the apogee at the northernmost point), the two omegas ·
   B the anomaly on the face-on Molniya ellipse (e = 0.74, true timing): a track and a train, ν = 0° at perigee and 180° at
   apogee, 157° a quarter of a period after perigee, the mean anomaly as a steady hand, they meet only at perigee and apogee,
   a circular orbit keeps them together, five constant and one changing: the epoch · C all six on one orbit (the poster); GPS
   and Molniya: the same size and period (about half a day), the rest different · D the state vector (r and v, six numbers);
   from r = 8,000 km, 6, 7.06, 8.5 and 10 km/s give four different paths (geometry of sim t4-state); elements or state
   vector, the same information · E three takeaways; a wall of published element lines; next topic.
   Numbers: R = 6,371 km, μ = 398,600.4418 km³/s². Molniya e = 0.74, i = 63.4°, ω = 270°; ν = 157° at a quarter period
   (M = 90°); GPS a = 26,560 km, i = 55°, Molniya a = 26,561 km; from 8,000 km: 7.06 km/s circular, 9.98 km/s escape. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 2 · TOPIC 4 · SUMMARY': 'פרק 2 · נושא 4 · סיכום', 'The six orbital elements': 'ששת האלמנטים המסלוליים',
  'Two last numbers, then all six together': 'שני מספרים אחרונים, ואז כל השישה יחד',
  'size': 'גודל', 'shape': 'צורה', 'tilt': 'נטייה', 'plane direction': 'כיוון המישור', 'ellipse direction': 'כיוון האליפסה',
  'satellite position': 'מקום הלוויין', 'the ellipse': 'האליפסה', 'its plane': 'המישור שלה',
  'turns about the focus, as if on a pin': 'מסתובבת סביב המוקד, כמו סביב נעץ', 'a different orbit, in the same plane': 'מסלול אחר, באותו מישור',
  'argument of perigee': 'ארגומנט הפריגיאה', 'in the orbital plane, in the direction of motion': 'במישור המסלול, בכיוון התנועה',
  'from the ascending node': 'מהצומת העולה', 'to perigee': 'אל הפריגיאה', 'ascending node': 'צומת עולה', 'perigee': 'פריגיאה',
  'apogee': 'אפוגיאה', 'north': 'צפון', 'MOLNIYA ORBIT': 'מסלול מולניה', 'apogee: the northernmost point': 'האפוגיאה: הנקודה הצפונית ביותר',
  'TWO OMEGAS': 'שתי אומגות', 'capital omega': 'אומגה גדולה', 'small omega': 'אומגה קטנה', 'in the equatorial plane': 'במישור המשווה', 'in the orbital plane': 'במישור המסלול',
  'turns the page': 'מסובבת את הדף', 'turns the drawing on the page': 'מסובבת את הציור שעל הדף',
  'five numbers: a fixed track': 'חמישה מספרים: מסילה קבועה', 'where is the satellite?': 'איפה הלוויין?',
  'true anomaly': 'אנומליה אמיתית', 'mean anomaly': 'אנומליה ממוצעת', 'time since perigee': 'הזמן מאז הפריגיאה',
  'a quarter of the period': 'רבע מזמן המחזור', 'a clock': 'שעון', 'they meet': 'נפגשים', 'circular orbit': 'מסלול מעגלי',
  'always together': 'תמיד יחד', 'reference time · epoch': 'זמן הייחוס · epoch', 'constant': 'קבועים',
  'semi-major axis': 'חצי הציר הראשי', 'eccentricity': 'אקסצנטריות', 'inclination': 'אינקלינציה', 'anomaly': 'אנומליה',
  'Molniya': 'מולניה', 'about half a day': 'כחצי יממה', 'position': 'מיקום', 'velocity': 'מהירות', 'state vector': 'וקטור המצב',
  'position alone is not enough': 'המיקום לבדו לא מספיק', 'hits the ground': 'פוגע בקרקע', 'circle': 'מעגל', 'ellipse': 'אליפסה',
  'open path': 'מסלול פתוח', 'six elements': 'שישה אלמנטים', 'position and velocity': 'מיקום ומהירות', 'the same information': 'אותו מידע',
  'Argument of perigee: where the ellipse points': 'ארגומנט הפריגיאה: לאן האליפסה פונה', 'anomaly: where the satellite is on it': 'האנומליה: איפה הלוויין עליה',
  'Five elements are constant, one changes': 'חמישה אלמנטים קבועים, ואחד משתנה', 'so they always come with their epoch': 'לכן תמיד מצרפים אליהם את זמן הייחוס',
  'Six elements, or position and velocity': 'שישה אלמנטים, או מיקום ומהירות', 'the same information: six numbers, no more, no less': 'אותו מידע: שישה מספרים, לא פחות ולא יותר',
  'tens of thousands of objects': 'עשרות אלפי עצמים', 'every day': 'כל יום', 'TLE and propagators': 'TLE ופרופגטורים'
});
const T4CAPS = ['size', 'shape', 'tilt', 'plane direction', 'ellipse direction', 'satellite position'];
const T4NAMES = ['semi-major axis', 'eccentricity', 'inclination', 'capital omega', 'argument of perigee', 'anomaly'];
const t4PX = () => X(410), t4LC = () => X(990), t4SG = () => (HE ? -1 : 1);
const t4V = { cy: 285, sc: 58, yaw: 185, pitch: 24, eqR: 3.6, sheetR: 3.45 };   // the 3D view of A and C (orbit in Earth radii)
const t4G = { a: 2.3, e: 0.42, i: 50, Om: 120, w: 55 };                          // the generic orbit (not to scale), degrees
const t4GC = { a: 3.0, e: 0.35, w: 75, sc: 50, nu: 60, rW: 1.4, rNu: 1.75 };          // C: a larger, more open orbit for the six elements
const t4MOL = { a: A_MOL / RE, e: E_MOL, i: 63.4, sc: 30, cy: 345 };            // a4: Molniya, to scale with the Earth
const t4B = { cy: 285, a: 250, e: E_MOL, re: 28 };                               // B: the face-on ellipse, centre X(380), perigee right
const t4SY = 566;                                                                // the strip
const t4D = { k: 0.0155, cy: 300, r0: 8000, pxv: 16 };                          // D: px per km, the point, px per km/s
const t4bump = (t, t0, d) => Math.sin(Math.PI * lin(t, t0, d));
const t4Km = (s) => s + (HE ? ' ק״מ' : ' km'), t4Kms = (s) => s + (HE ? ' ק״מ/ש׳' : ' km/s');
let t4Anch = [], t4Wall = [];

/* ------------------------------------------------------------------ small helpers */
function t4Lines(s, x, y, col, size, maxW, lh) {     // a centred text, split into two lines when it is too wide
  const f = F.UI(size || 24, 700), L = fitLines(T(s), f, maxW || 320);
  L.forEach((l, k) => text(l, x, y + (k - (L.length - 1) / 2) * (lh || size * 1.3 || 31), col || C.text, f));
}
function t4FitSize(s, size, maxW) { let z = size; while (z > 15 && measure(s, F.UI(z, 700)) > maxW) z -= 1; return z; }
function t4Sym(s, x, y, col, size, align) { text(s, x, y, col, 'italic 600 ' + (size || 30) + 'px "STIX Two Text"', align || 'center'); return measure(s, 'italic 600 ' + (size || 30) + 'px "STIX Two Text"'); }
function t4SymChip(name, sym, x, y, col, size) {      // a pill: the name, then its symbol, in reading order, centred on x
  const f = F.UI(size || 22, 700), nw = measure(T(name), f), sw = measure(sym, 'italic 600 28px "STIX Two Text"'), w = nw + sw + 50, sg = t4SG();
  ctx.save(); rrect(x - w / 2, y - 21, w, 42, 999); ctx.fillStyle = hx(C.panel, 'e6'); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  const x0 = x - sg * (w / 2 - 18);
  text(T(name), x0, y + 1, C.text, f, AL('left'));
  t4Sym(sym, x0 + sg * (nw + 12 + sw / 2), y - 1, col, 28);
  return w;
}
function t4Read(sym, val, x, y, col, w, lbl) {         // a readout: an optional label, then "sym = value" (always left to right)
  w = w || 170; card(x - w / 2, y - 32, w, 64, null, 'e0');
  const vf = F.SN(30), sw = measure(sym, 'italic 600 32px "STIX Two Text"'), ew = measure(' = ', vf), vw = measure(val, vf), x0 = x - (sw + ew + vw) / 2;
  t4Sym(sym, x0 + sw / 2, y - 1, col, 32); text(' = ' + val, x0 + sw, y + 1, col, vf, 'left');
  if (lbl) text(T(lbl), x, y - 48, C.muted, F.UI(17, 700));
}
function t4Quad(v, pts, back, fill, stroke) {        // the part of a flat quad behind (back) or in front of the Earth's centre
  const P = pts.map((p) => proj3(p, v)), out = [], n = P.length;
  for (let k = 0; k < n; k++) {
    const A = P[k], B = P[(k + 1) % n], inA = (A.d > 0) === back, inB = (B.d > 0) === back;
    if (inA) out.push([A.x, A.y]);
    if (inA !== inB) { const f = A.d / (A.d - B.d); out.push([A.x + (B.x - A.x) * f, A.y + (B.y - A.y) * f]); }
  }
  if (out.length < 3) return;
  ctx.save(); ctx.beginPath(); out.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill(); ctx.restore();
  if (stroke) for (let k = 0; k < n; k++) line3(v, [pts[k], pts[(k + 1) % n]], back, stroke, 1.2);
}
function t4At(v, p) { const q = proj3(p, v); return [q.x, q.y]; }
function t4Out(v, p, d) {                             // a screen point pushed d px away from the Earth's centre
  const q = proj3(p, v), c = proj3([0, 0, 0], v), dx = q.x - c.x, dy = q.y - c.y, l = Math.hypot(dx, dy) || 1;
  return [q.x + dx / l * d, q.y + dy / l * d];
}
function t4MiniRing(x, y, sc, a) {                    // a small tilted ring around a small Earth
  grp(a, () => {
    const v = view3(x, y, sc, t4V.yaw, t4V.pitch), pts = ringPts(2.3, 50 * D2R, 40 * D2R, 90);
    line3(v, ringPts(2.6, 0, 0, 90), true, hx(C.a, '55'), 1.2); line3(v, pts, true, hx(C.text, '77'), 1.6);
    earth3(v, 1, null, false);
    line3(v, ringPts(2.6, 0, 0, 90), false, hx(C.a, '88'), 1.2); line3(v, pts, false, C.text, 2.2);
  });
}

/* ------------------------------------------------------------------ the six-slot strip */
function t4Strip(t) {
  const A = fade(t, S('s1') + 0.8, 0.5) * fadeOut(t, S('T2') - 0.2, 0.4) + fade(t, S('T2') + 0.2, 0.4) * fadeOut(t, S('c3') - 0.1, 0.5);
  if (A <= 0.002) return null;
  const inC = t >= S('T2') - 0.1, s1 = S('s1');
  const lightT = inC ? [cue('c1', 1), cue('c1', 1) + 0.15, cue('c2', 0), cue('c2', 0) + 0.15, cue('c2', 1), cue('c2', 2)]
    : [s1 + 1.3, s1 + 1.55, s1 + 1.8, s1 + 2.05, cue('a3', 0), cue('b2', 0)];
  const pul = inC ? lightT.map((x) => [x]) : [[cue('a1', 0), S('b1') + 0.4], [cue('a1', 0), S('b1') + 0.5], [cue('a1', 1), S('b1') + 0.6],
    [cue('a1', 1), S('b1') + 0.7], [cue('a3', 0), S('b1') + 0.8], [cue('b1', 2), cue('b2', 0)]];
  const st = [], caps = [];
  for (let k = 0; k < 6; k++) {
    const on = t >= lightT[k] - 0.05;
    let p = 0; pul[k].forEach((x) => { p = Math.max(p, t4bump(t, x - 0.1, 1.0)); });
    let s = on ? 'lit' : 'empty';
    if (!inC && k < 5 && t >= cue('b6', 0) - 0.1) { s = 'locked'; p = Math.max(p, t4bump(t, cue('b6', 0) - 0.1 + 0.08 * k, 0.8)); }
    if (!inC && k === 5 && t >= cue('b6', 1) - 0.1) s = 'run';
    st.push({ s: s, p: p });
    caps.push(on ? T(T4CAPS[k]) : false);
  }
  return sixSlots(t, 640, t4SY, st, { w: 124, h: 66, letters: true, caps: caps, a: A, gap: 10, pairGap: 28 });
}

/* ------------------------------------------------------------------ the 3D scene of A and C */
function t4S(t) {                     // the orbit and the view at time t (A, the morph of T1, C)
  const s = { a: t4G.a, e: t4G.e, i: t4G.i, Om: t4G.Om, w: t4G.w, sc: t4V.sc, cx: t4PX(), cy: t4V.cy, yaw: t4V.yaw, pitch: t4V.pitch };
  if (t >= S('T2') - 0.3) { s.a = t4GC.a; s.e = t4GC.e; s.w = t4GC.w; s.sc = t4GC.sc; return s; }
  s.w = t4G.w - 100 + 50 * smooth(t, cue('a2', 0) - 0.1, 1.0) + 50 * smooth(t, cue('a2', 0) + 1.4, 1.0);
  const m = smooth(t, S('a4') - 0.25, 1.0) * (1 - smooth(t, S('a5') - 0.25, 1.0));
  s.a = mixN(s.a, t4MOL.a, m); s.e = mixN(s.e, t4MOL.e, m); s.i = mixN(s.i, t4MOL.i, m); s.sc = mixN(s.sc, t4MOL.sc, m); s.cy = mixN(s.cy, t4MOL.cy, m);
  s.w = mixN(s.w, 270, smooth(t, cue('a4', 0) - 0.1, 1.3) * (1 - smooth(t, S('a5') - 0.25, 1.0)));
  s.Om += 24 * t4bump(t, cue('a5', 0) + 0.1, 2.2); s.w += 28 * t4bump(t, cue('a5', 1) + 0.1, 2.2);
  const f = smooth(t, S('T1') - 0.25, 1.1);
  if (f > 0) {                        // T1: turn face-on and flatten into the ellipse of B (same size, same place)
    s.i = mixN(s.i, 0, f); s.pitch = mixN(s.pitch, 90, f); s.yaw = mixN(s.yaw, 360 - (s.Om + s.w), f);
    s.a = mixN(s.a, t4B.a / t4B.re, f); s.e = mixN(s.e, t4B.e, f); s.sc = mixN(s.sc, t4B.re, f);
    s.cx = mixN(s.cx, X(380) + t4B.a * t4B.e, f); s.cy = mixN(s.cy, t4B.cy, f);
  }
  return s;
}
function t4Draw3(s, o) {              // one orbit in 3D with its parts; o holds an alpha or a progress per part
  const v = view3(s.cx, s.cy, s.sc, s.yaw, s.pitch), i = s.i * D2R, Om = s.Om * D2R, w = s.w * D2R, a = s.a, e = s.e;
  const Pp = pos3(a * (1 - e), i, Om, w), Pa = pos3(a * (1 + e), i, Om, w + Math.PI), N = pos3(rOf(a, e, -w), i, Om, 0);
  const Dn = pos3(rOf(a, e, Math.PI - w), i, Om, Math.PI), Cc = ellCentre3(a, e, i, Om, w), ax = planeAxes(i, Om, 0);
  const nuS = o.sat === undefined ? null : o.sat, Ps = nuS === null ? null : pos3(rOf(a, e, nuS), i, Om, w + nuS);
  const sheet = sheetPts([0, 0, 0], ax.U, ax.V, t4V.sheetR, t4V.sheetR);
  const rW = o.rW || 1.5, rNu = o.rNu || 1.85;
  const L = (back) => {
    const dm = back ? (o.dimBack || 0.4) : 1;
    if (o.eq > 0) grp(o.eq, () => { disc3(v, 0, 0, 1, t4V.eqR, back, rgba(C.a, 0.09)); line3(v, ringPts(t4V.eqR, 0, 0, 96), back, hx(C.a, '66'), 1.2); });
    if (o.vernal > 0) grp(o.vernal * dm, () => vernal3(v, 1.05, t4V.eqR + 0.55, back, C.b));
    if (o.arcOm > 0) grp(dm, () => line3(v, arcPts(1.3, 0, Om * clamp(o.arcOm), 60), back, C.b, 3.2));
    if (o.sheet > 0) grp(o.sheet, () => t4Quad(v, sheet, back, rgba(mix(C.panel, C.panel3, 0.7), 0.5), hx(C.text, '55')));
    if (o.nodeLine > 0) grp(o.nodeLine * dm, () => line3(v, linePts(Dn, N, 40), back, hx(C.b, 'bb'), 1.6, [6, 5]));
    (o.ghosts || []).forEach((g) => { if (g.a > 0) grp(g.a * dm, () => line3(v, orbPts(a, e, i, Om, g.w * D2R, 160), back, hx(C.ink2, 'aa'), 1.6, [5, 5])); });
    if (o.axis > 0) grp(o.axis * dm, () => line3(v, linePts(Pp, Pa, 40), back, hx(C.ink2, '99'), 1.4, [5, 5]));
    if (o.aSeg > 0) grp(dm, () => line3(v, linePts(Cc, Pa, 30).slice(0, Math.max(2, Math.round(31 * clamp(o.aSeg)))), back, C.a, 4.5));
    if (o.cSeg > 0) grp(dm, () => line3(v, linePts(Cc, [0, 0, 0], 20).slice(0, Math.max(2, Math.round(21 * clamp(o.cSeg)))), back, C.b, 4.5));
    if (o.arcI > 0) grp(dm, () => incArc3(v, i, Om, rOf(a, e, -w), 0.8, back, C.c, 3.2, clamp(o.arcI)));
    if (o.periLine > 0) grp(o.periLine * dm, () => line3(v, linePts([0, 0, 0], Pp, 20), back, hx(C.d, 'cc'), 2));
    if (o.arcW > 0) grp(dm, () => line3(v, planeArc(rW, i, Om, 0, w * clamp(o.arcW), 90), back, C.d, o.wW || 3.2));
    if (o.orbit > 0) grp(o.orbit * dm, () => { const pts = orbPts(a, e, i, Om, w, 220); line3(v, o.draw < 1 ? pts.slice(0, Math.max(2, Math.round(221 * o.draw))) : pts, back, o.orbCol || C.text, back ? 1.8 : 2.6); });
    if (o.arcNu > 0 && Ps) grp(dm, () => { line3(v, linePts([0, 0, 0], Ps, 20), back, hx(C.you, 'aa'), 1.6); line3(v, planeArc(rNu, i, Om, w, w + nuS * clamp(o.arcNu), 80), back, C.you, 3.2); });
    if (o.node > 0) grp(o.node, () => dot3(v, N, back, 6 + 4 * (o.nodePulse || 0), C.b));
    if (o.peri > 0) grp(o.peri, () => dot3(v, Pp, back, 6, C.d));
    if (o.apo > 0) grp(o.apo, () => dot3(v, Pa, back, 6.5, C.e));
    if (Ps && o.satA > 0) { const q = proj3(Ps, v); if ((q.d > 0) === back) grp(o.satA * (back ? 0.5 : 1), () => sat(q.x, q.y, 1)); }
  };
  L(true); earth3(v, 1, null, false); L(false);
  return { v: v, Pp: Pp, Pa: Pa, N: N, Ps: Ps, Cc: Cc, i: i, Om: Om, w: w };
}

/* ------------------------------------------------------------------ S · title; A · the argument of perigee */
function t4A1(t) {                    // a1: "4 / 6", a mini ellipse over the first pair, a mini ring over the second
  const a = fade(t, S('a1') - 0.2, 0.4) * fadeOut(t, S('a2') - 0.3, 0.4), boxes = t4Strip.last;
  if (a <= 0 || !boxes) return;
  grp(a, () => {
    const p = pop(t, S('a1') + 0.1, 0.45);
    popAt(p, 640, 200, () => { text('4', 640 - 40, 200, C.star, F.NUM(130)); text('/ 6', 640 + 48, 220, C.muted, F.NUM(64)); });
    const x0 = (boxes[0].cx + boxes[1].cx) / 2, x1 = (boxes[2].cx + boxes[3].cx) / 2, y = 448;
    grp(fade(t, cue('a1', 0) - 0.15, 0.4), () => {
      const o = orb2(x0 + 40, y, 78, 0.55, 0, 1); ellStroke(o, C.text, 2.4, null, 0, TAU * smooth(t, cue('a1', 0) - 0.15, 0.8)); earth(o.fx, o.fy, 9);
      text(T('the ellipse'), x0, 372, C.text, F.UI(22, 700));
    });
    grp(fade(t, cue('a1', 1) - 0.15, 0.4), () => { t4MiniRing(x1, y, 20, 1); text(T('its plane'), x1, 372, C.text, F.UI(22, 700)); });
  });
}
function t4Mt(t) { return TAU * (t - S('a3')) / 7.5; }      // A: the satellite's mean anomaly (steady)
function t4SceneA(t) {
  const s = t4S(t), lc = t4LC(), f = smooth(t, S('T1') - 0.25, 1.1), molA = window01(t, S('a4') - 0.3, S('a5') + 0.1, 0.5, 0.5);
  const in3 = fade(t, S('a2') - 0.35, 0.6), gone = 1 - f;
  const nuA = nuOfE(kepE(t4Mt(t), s.e), s.e);
  const o = {
    eq: in3 * gone, sheet: in3 * gone * (1 - window01(t, S('a4') - 0.35, S('a5') + 0.35, 0.5, 0.6)), orbit: in3,
    ghosts: [{ w: t4G.w - 100, a: fade(t, cue('a2', 0) - 0.1, 0.3) * fadeOut(t, S('a3') + 0.2, 0.5) }, { w: t4G.w - 50, a: fade(t, cue('a2', 0) + 1.4, 0.3) * fadeOut(t, S('a3') + 0.2, 0.5) }],
    node: fade(t, S('a3') + 0.2, 0.4) * gone, nodePulse: t4bump(t, cue('a5', 1) + 0.7, 0.9) + t4bump(t, cue('a5', 0) + 0.7, 0.9) + t4bump(t, cue('a3', 1) - 0.1, 0.7),
    nodeLine: 0.75 * fade(t, S('a3') + 0.2, 0.4) * gone * (1 - molA),
    arcW: fade(t, cue('a3', 1) - 0.1, 0.2) * (t < S('a4') ? smooth(t, cue('a3', 1) - 0.1, Math.max(0.6, cue('a3', 2) - cue('a3', 1) + 0.1)) : 1) * gone,
    wW: 3.2 + 2.5 * t4bump(t, cue('a5', 1) - 0.1, 1.2), periLine: fade(t, cue('a3', 2) - 0.1, 0.3) * gone,
    peri: fade(t, cue('a3', 2) - 0.1, 0.3) * gone, apo: fade(t, cue('a4', 1) - 0.1, 0.3) * fadeOut(t, S('a5') - 0.2, 0.4),
    vernal: fade(t, cue('a5', 0) - 0.15, 0.4) * gone, arcOm: smooth(t, cue('a5', 0) - 0.1, 0.8) * gone,
    sat: nuA, satA: fade(t, S('a3') + 0.3, 0.4) * fadeOut(t, S('T1') - 0.3, 0.3), rW: mixN(1.5, 1.7, molA)
  };
  const g = t4Draw3(s, o), v = g.v;
  // the pin at the focus
  grp(fade(t, S('a2') + 0.2, 0.4) * fadeOut(t, S('a3') + 0.1, 0.4), () => { const c = t4At(v, [0, 0, 0]); pushPin(c[0], c[1], 1.5, C.b); });
  // labels on the picture
  grp(o.node, () => { const q = t4Out(v, g.N, 30); text(T('ascending node'), q[0], q[1] + 14, C.b, F.UI(19, 700)); });
  grp(o.peri * (1 - molA), () => { const q = t4Out(v, g.Pp, 26); text(T('perigee'), q[0], q[1] + 8, C.d, F.UI(19, 700)); });
  grp(o.arcW * fade(t, cue('a3', 1) + 0.3, 0.3), () => { const q = t4At(v, pos3(o.rW + 0.32, g.i, g.Om, g.w / 2)); vlabel('ω', q[0], q[1], C.d, 28); });
  grp(o.apo, () => { const q = t4Out(v, g.Pa, 20); text(T('apogee'), q[0] + 50, q[1], C.e, F.UI(20, 700), 'left'); circle(t4At(v, g.Pa)[0], t4At(v, g.Pa)[1], 12 + 6 * t4bump(t, cue('a4', 1), 0.9), C.e, 2); });
  grp(fade(t, cue('a4', 1) - 0.1, 0.4) * fadeOut(t, S('a5') - 0.2, 0.4), () => {
    const p0 = t4At(v, [0, 0, 1.04]), p1 = t4At(v, [0, 0, 2.3]); arrow(p0[0], p0[1], p1[0], p1[1], C.text, 3); text(T('north'), p1[0], p1[1] - 16, C.text, F.UI(19, 700));
  });
  grp(o.vernal, () => { const q = t4At(v, [t4V.eqR + 0.55, 0, 0]); starShape(q[0] - 14, q[1] + 2, 8, C.b); });
  grp(o.arcOm * fade(t, cue('a5', 0) + 0.3, 0.3), () => { const q = t4At(v, [1.62 * Math.cos(g.Om / 2), 1.62 * Math.sin(g.Om / 2), 0]); vlabel('Ω', q[0], q[1] + 4, C.b, 28); });
  // the motion arrow after the node
  grp(fade(t, (cue('a3', 0) + cue('a3', 1)) / 2, 0.4) * fadeOut(t, S('a4') - 0.2, 0.3), () => {
    const u0 = 18 * D2R, p0 = t4At(v, pos3(rOf(s.a, s.e, u0 - g.w) + 0.25, g.i, g.Om, u0)), p1 = t4At(v, pos3(rOf(s.a, s.e, u0 + 0.35 - g.w) + 0.25, g.i, g.Om, u0 + 0.35));
    arrow(p0[0], p0[1], p1[0], p1[1], C.star, 3);
  });
  // the column
  const cA = fade(t, S('a2') - 0.1, 0.4) * fadeOut(t, S('a3') - 0.2, 0.4);
  if (cA > 0) grp(cA, () => {
    grp(fade(t, cue('a2', 0) - 0.15, 0.4), () => t4Lines('turns about the focus, as if on a pin', lc, 200, C.text, 26, 330));
    grp(fade(t, cue('a2', 1) - 0.15, 0.4), () => t4Lines('a different orbit, in the same plane', lc, 320, C.star, 26, 330));
  });
  const c3 = fade(t, S('a3') - 0.1, 0.3) * fadeOut(t, S('a4') - 0.2, 0.4);
  if (c3 > 0) grp(c3, () => {
    grp(fade(t, cue('a3', 0) - 0.15, 0.4), () => { t4SymChip('argument of perigee', 'ω', lc, 150, C.d, 24); });
    grp(fade(t, cue('a3', 0) + 0.8, 0.4), () => t4Lines('in the orbital plane, in the direction of motion', lc, 222, C.muted, 19, 330));
    grp(fade(t, cue('a3', 1) - 0.15, 0.4), () => text(T('from the ascending node'), lc, 300, C.b, F.UI(25, 700)));
    grp(fade(t, cue('a3', 2) - 0.15, 0.4), () => text(T('to perigee'), lc, 345, C.d, F.UI(25, 700)));
  });
  const c4 = fade(t, S('a4') - 0.1, 0.3) * fadeOut(t, S('a5') - 0.2, 0.4);
  if (c4 > 0) grp(c4, () => {
    kicker(T('MOLNIYA ORBIT'), lc, 150, C.a);
    grp(fade(t, cue('a4', 0) - 0.15, 0.4), () => t4Read('ω', Math.round(s.w) + '°', lc, 240, C.d, 190));
    grp(fade(t, cue('a4', 1) - 0.15, 0.4), () => t4Lines('apogee: the northernmost point', lc, 340, C.e, 24, 330));
  });
  const c5 = fade(t, S('a5') - 0.1, 0.3) * fadeOut(t, S('T1') - 0.2, 0.3);
  if (c5 > 0) grp(c5, () => {
    kicker(T('TWO OMEGAS'), lc, 120, C.star);
    const cardW = (y, sym, col, n1, n2, n3, t0) => grp(fade(t, t0 - 0.15, 0.4), () => {
      const sg = t4SG(), x0 = lc - 195; card(x0, y - 62, 390, 124, col, 'e6');
      const xs = lc - sg * 155; t4Sym(sym, xs, y - 4, col, 52);
      const xt = lc - sg * 115, fz = t4FitSize(T(n3), 21, 290); text(T(n1), xt, y - 34, col, F.UI(22, 700), AL('left')); text(T(n2), xt, y - 2, C.ink2, F.UI(18, 600), AL('left'));
      text(T(n3), xt, y + 32, C.text, F.UI(fz, 700), AL('left'));
    });
    cardW(222, 'Ω', C.b, 'capital omega', 'in the equatorial plane', 'turns the page', cue('a5', 0));
    cardW(380, 'ω', C.d, 'small omega', 'in the orbital plane', 'turns the drawing on the page', cue('a5', 1));
  });
}

/* ------------------------------------------------------------------ B · the anomaly: where the satellite is */
function t4OB() { return orb2(X(380) + t4B.a * t4B.e, t4B.cy, t4B.a, t4B.e, 0, 1); }
function t4AnchInit() {
  const t0 = cue('b1', 1), t1 = cue('b2', 1), L1 = Math.max(1, Math.round((t1 - t0) / 5.5)), t3 = cue('b3', 0) - 0.6;
  t4Anch = [[t0, 0], [t1, TAU * L1], [cue('b2', 2), TAU * L1 + Math.PI], [Math.max(t3, cue('b2', 2) + 1.2), TAU * (L1 + 1)],
    [cue('b3', 1), TAU * (L1 + 1) + Math.PI / 2], [cue('b4', 1), TAU * (L1 + 1) + Math.PI / 2], [cue('b4', 2), TAU * (L1 + 2)], [cue('b5', 0), TAU * (L1 + 3)]];
}
function t4Rail(o, a) {               // the ellipse as a track: two rails and sleepers
  grp(a, () => {
    const b = ellB(o), Cc = ellCentre(o), n = 220, R1 = [], R2 = [];
    for (let k = 0; k <= n; k++) {
      const E1 = TAU * k / n, x = Cc[0] + o.a * Math.cos(E1), y = Cc[1] - b * Math.sin(E1), nx = b * Math.cos(E1), ny = -o.a * Math.sin(E1), l = Math.hypot(nx, ny);
      R1.push([x + nx / l * 5, y + ny / l * 5]); R2.push([x - nx / l * 5, y - ny / l * 5]);
      if (k % 4 === 0) line(x + nx / l * 9, y + ny / l * 9, x - nx / l * 9, y - ny / l * 9, hx(C.ink2, '99'), 2);
    }
    polyStroke(R1, 1, C.text, 2); polyStroke(R2, 1, C.text, 2);
  });
}
function t4Passes() {                 // b5: the times the clock and the satellite meet (perigee, apogee)
  const t0 = cue('b5', 0), n = t4Anch.length, rate = (t4Anch[n - 1][1] - t4Anch[n - 2][1]) / (t4Anch[n - 1][0] - t4Anch[n - 2][0]), out = [];
  for (let k = 0; k < 4; k++) { const tk = t0 + k * Math.PI / rate; if (tk < E('b5')) out.push([tk, k % 2]); }
  return out;
}
function t4SceneB(t) {
  const o = t4OB(), lc = t4LC(), sg = t4SG(), Pp = ellXY(o, 0), Pa = ellXY(o, Math.PI), M = mAnchors(t, t4Anch), nu = nuOfM(M, o.e);
  const P = ellXY(o, nu), nuD = ((nu % TAU) + TAU) % TAU, MD = ((M % TAU) + TAU) % TAU, showSat = t >= cue('b1', 1) - 0.15;
  const rail = window01(t, cue('b1', 0) - 0.15, S('b2') + 0.3, 0.4, 0.6), endA = fadeOut(t, S('T2') - 0.3, 0.4);
  grp(endA, () => {
    grp(1 - rail, () => ellStroke(o, C.text, 2.4));
    t4Rail(o, rail);
    earth(o.fx, o.fy, t4B.re);
    dot(Pp[0], Pp[1], 6, C.d); text(T('perigee'), Pp[0] + 12, Pp[1] - 24, C.d, F.UI(19, 700), 'left');
    grp(fade(t, cue('b2', 2) - 0.15, 0.4), () => { dot(Pa[0], Pa[1], 6, C.e); text(T('apogee'), Pa[0] + 12, Pa[1] - 26, C.e, F.UI(19, 700), 'left'); });
    // the true anomaly: the gold line and arc
    const nuA = fade(t, cue('b2', 0) - 0.15, 0.4);
    if (nuA > 0 && showSat) grp(nuA, () => {
      line(o.fx, o.fy, P[0], P[1], hx(C.you, 'bb'), 2);
      line(o.fx, o.fy, Pp[0], Pp[1], hx(C.d, 'aa'), 1.6, [4, 4]);
      if (nuD > 0.02) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(o.fx, o.fy, t4B.re + 18, 0, -nuD, true); ctx.stroke(); ctx.restore(); }
      const mid = nuD / 2, lr = t4B.re + 40; grp(clamp(nuD * 3), () => vlabel('ν', o.fx + lr * Math.cos(mid), o.fy - lr * Math.sin(mid), C.you, 26));
    });
    // the mean anomaly: a dashed purple hand turning at a steady rate
    const hA = fade(t, cue('b4', 1) - 0.15, 0.4);
    if (hA > 0) grp(hA, () => {
      const L = 205, hx2 = o.fx + L * Math.cos(MD), hy = o.fy - L * Math.sin(MD);
      line(o.fx, o.fy, hx2, hy, C.e, 3, [8, 6]); dot(hx2, hy, 5, C.e);
      grp(fade(t, cue('b4', 1) + 0.2, 0.3), () => vlabel('M', o.fx + (L + 20) * Math.cos(MD), o.fy - (L + 20) * Math.sin(MD), C.e, 24));
    });
    // b5: the two meet at perigee and at apogee
    if (t >= S('b5') - 0.2 && t < E('b5') + 0.6) t4Passes().forEach(([tk, apo]) => {
      const w = window01(t, tk - 0.15, tk + 1.1, 0.1, 0.4); if (w <= 0) return;
      const Q = apo ? Pa : Pp; grp(w, () => { circle(Q[0], Q[1], 12 + 16 * lin(t, tk - 0.15, 0.7), C.star, 2.5); text(T('they meet'), Q[0] + (apo ? 0 : -10), Q[1] + 38, C.star, F.UI(20, 700), apo ? 'left' : 'right'); });
    });
    // the satellite (a small train on the track in b1)
    if (showSat) { const pp = pop(t, cue('b1', 1) - 0.15, 0.4); popAt(pp, P[0], P[1], () => { sat(P[0], P[1], 1); if (t < cue('b3', 1) + 0.1 || t > cue('b4', 1)) return; circle(P[0], P[1], 11 + 3 * Math.sin(t * 5), hx(C.you, '88'), 1.5); }); }
  });
  // the column
  const colA = endA * fadeOut(t, S('b6') - 0.1, 0.4);
  grp(colA, () => {
    grp(window01(t, cue('b1', 0) - 0.15, S('b2') + 0.2, 0.4, 0.4), () => t4Lines('five numbers: a fixed track', lc, 200, C.text, 26, 330));
    grp(window01(t, cue('b1', 2) - 0.15, S('b2') + 0.2, 0.4, 0.4), () => text(T('where is the satellite?'), lc, 300, C.star, F.UI(28, 700)));
    grp(fade(t, cue('b2', 0) - 0.15, 0.4), () => t4SymChip('true anomaly', 'ν', lc, 110, C.you, 22));
    grp(fade(t, cue('b4', 0) - 0.15, 0.4), () => t4SymChip('mean anomaly', 'M', lc, 162, C.e, 22));
    const two = smooth(t, cue('b4', 1) - 0.15, 0.5), xn = lc - sg * 92 * two;
    grp(fade(t, cue('b2', 0) - 0.15, 0.4), () => {
      t4Read('ν', Math.round(nuD * 180 / Math.PI) % 360 + '°', xn, 250, C.you, 170);
      const hl = t4bump(t, cue('b3', 2) - 0.1, 1.2) + t4bump(t, cue('b2', 1) - 0.1, 1.0) + t4bump(t, cue('b2', 2) - 0.1, 1.0);
      if (hl > 0) grp(Math.min(1, hl), () => { ctx.save(); rrect(xn - 85, 218, 170, 64, 16); ctx.strokeStyle = C.you; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); });
    });
    grp(fade(t, cue('b4', 1) - 0.15, 0.4), () => t4Read('M', Math.round(MD * 180 / Math.PI) % 360 + '°', lc + sg * 92, 250, C.e, 170));
    // b3: the period bar
    grp(fade(t, S('b3') + 0.2, 0.4) * fadeOut(t, cue('b4', 1) - 0.3, 0.4), () => {
      const x0 = lc - 140, w = 280, y = 368, t3 = t4Anch[3][0], fr = clamp((M - t4Anch[3][1]) / TAU, 0, 0.25) * (t >= t3 ? 1 : 0);
      text(T('time since perigee'), lc, y - 34, C.muted, F.UI(18, 700));
      periodBar(x0, y, w, 18, fr, C.e, 1);
      line(x0 + w / 4, y - 14, x0 + w / 4, y + 14, C.text, 2); text('¼', x0 + w / 4, y + 30, C.text, F.SN(20));
      grp(fade(t, cue('b3', 1) - 0.1, 0.4), () => text(T('a quarter of the period'), lc, y + 66, C.text, F.UI(21, 700)));
    });
    // b4: the clock face with the same hand
    grp(fade(t, cue('b4', 1) - 0.15, 0.4) * fadeOut(t, cue('b5', 1) - 0.3, 0.4), () => {
      clockFace(lc, 375, 54, Math.PI / 2 - MD, C.e, 12); text(T('a clock'), lc, 450, C.e, F.UI(21, 700));
    });
    // b5: a circular orbit keeps them together
    grp(fade(t, cue('b5', 1) - 0.15, 0.4), () => {
      const y = 420; card(lc - 165, y - 70, 330, 140, null, 'e6');
      const cx = lc - sg * 92, th = TAU * (t - cue('b5', 1)) / 4, r = 46;
      circle(cx, y, r, C.text, 2); earth(cx, y, 11);
      line(cx, y, cx + (r + 14) * Math.cos(th), y - (r + 14) * Math.sin(th), C.e, 3, [6, 4]); line(cx, y, cx + r * Math.cos(th), y - r * Math.sin(th), hx(C.you, 'cc'), 2);
      sat(cx + r * Math.cos(th), y - r * Math.sin(th), 1);
      text(T('circular orbit'), lc + sg * 52, y - 16, C.text, F.UI(21, 700)); text(T('always together'), lc + sg * 52, y + 18, C.star, F.UI(20, 700));
    });
  });
  // b6: the sixth number runs; the epoch
  const boxes = t4Strip.last;
  if (boxes && t >= cue('b6', 1) - 0.2) grp(endA * fade(t, cue('b6', 1) - 0.15, 0.4), () => {
    const b = boxes[5];
    line(b.cx, b.y - 2, b.cx, 494, hx(C.you, '99'), 1.5);
    t4Read('ν', Math.round(nuD * 180 / Math.PI) % 360 + '°', b.cx, 470, C.you, 150);
    grp(fade(t, cue('b6', 2) - 0.15, 0.4), () => {
      const w = measure(T('reference time · epoch'), F.UI(21, 700)) + 76, x0 = b.cx - w / 2, y = 384;
      ctx.save(); rrect(x0, y - 24, w, 48, 999); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      const xc = HE ? x0 + w - 24 : x0 + 24; clockFace(xc, y, 13, TAU * (t - cue('b6', 2)) / 3, C.star, 4);
      text(T('reference time · epoch'), HE ? xc - 20 : xc + 20, y + 1, C.star, F.UI(21, 700), AL('left'));
      line(b.cx, y + 24, b.cx, 438, hx(C.star, 'aa'), 1.5);
    });
  });
  grp(endA * window01(t, cue('b6', 0) - 0.1, E('b6') + 0.2, 0.4, 0.4), () => {
    const bx = t4Strip.last; if (!bx) return;
    const x0 = Math.min(bx[0].x, bx[4].x), x1 = Math.max(bx[0].x + bx[0].w, bx[4].x + bx[4].w), y = t4SY - 44, m = (x0 + x1) / 2;
    ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x0, y + 8); ctx.lineTo(x0, y); ctx.lineTo(x1, y); ctx.lineTo(x1, y + 8); ctx.stroke(); ctx.restore();
    text(T('constant'), m, y - 18, C.text, F.UI(21, 700));
  });
}

/* ------------------------------------------------------------------ C · all six together; GPS and Molniya */
function t4SceneC(t) {
  const s = t4S(t), lc = t4LC(), sg = t4SG(), leave = fadeOut(t, S('c3') - 0.15, 0.5), nuS = t4GC.nu * D2R;
  const o = {
    eq: fade(t, S('T2') - 0.1, 0.5), orbit: fade(t, S('c1') + 0.2, 0.3), draw: smooth(t, S('c1') + 0.2, 0.9),
    axis: fade(t, cue('c1', 0) + 0.2, 0.4), aSeg: smooth(t, cue('c1', 0) + 0.4, 0.6), cSeg: smooth(t, cue('c1', 0) + 0.9, 0.5),
    vernal: fade(t, cue('c2', 0) - 0.15, 0.4), arcOm: smooth(t, cue('c2', 0) - 0.1, 0.7), arcI: smooth(t, cue('c2', 0) + 0.2, 0.7),
    node: fade(t, cue('c2', 0) - 0.15, 0.3), nodeLine: 0.6 * fade(t, cue('c2', 0) - 0.15, 0.4),
    arcW: smooth(t, cue('c2', 1) - 0.1, 0.7), periLine: fade(t, cue('c2', 1) - 0.1, 0.3), peri: fade(t, cue('c2', 1) - 0.1, 0.3),
    arcNu: smooth(t, cue('c2', 2) - 0.1, 0.7), sat: nuS, satA: fade(t, cue('c2', 2) - 0.1, 0.3), rW: t4GC.rW, rNu: t4GC.rNu, dimBack: 0.65
  };
  grp(leave, () => {
    const g = t4Draw3(s, o), v = g.v;
    grp(o.aSeg * fade(t, cue('c1', 0) + 0.8, 0.3), () => { const p = t4At(v, [(g.Cc[0] + g.Pa[0]) / 2, (g.Cc[1] + g.Pa[1]) / 2, (g.Cc[2] + g.Pa[2]) / 2]); vlabel('a', p[0], p[1] - 22, C.a, 28); });
    grp(o.cSeg * fade(t, cue('c1', 0) + 1.2, 0.3), () => { const p = t4At(v, [g.Cc[0] / 2, g.Cc[1] / 2, g.Cc[2] / 2]); vlabel('c', p[0], p[1] + 22, C.b, 26); });
    grp(o.arcI * fade(t, cue('c2', 0) + 0.6, 0.3), () => { const p = t4At(v, pos3(rOf(s.a, s.e, -g.w) + 0.25, 0, g.Om, 0.32)); vlabel('i', p[0] + 6, p[1] - 14, C.c, 28); });
    grp(o.arcOm * fade(t, cue('c2', 0) + 0.4, 0.3), () => { const p = t4At(v, [1.62 * Math.cos(g.Om / 2), 1.62 * Math.sin(g.Om / 2), 0]); vlabel('Ω', p[0], p[1] + 4, C.b, 28); });
    grp(o.arcW * fade(t, cue('c2', 1) + 0.4, 0.3), () => { const p = t4At(v, pos3(t4GC.rW + 0.32, g.i, g.Om, g.w / 2)); vlabel('ω', p[0], p[1], C.d, 28); });
    grp(o.arcNu * fade(t, cue('c2', 2) + 0.4, 0.3), () => { const p = t4At(v, pos3(t4GC.rNu + 0.32, g.i, g.Om, g.w + nuS / 2)); vlabel('ν', p[0], p[1], C.you, 28); });
    grp(o.vernal, () => { const q = t4At(v, [t4V.eqR + 0.55, 0, 0]); starShape(q[0] - 14, q[1] + 2, 8, C.b); });
    // the column: the title and the six names, lit as they are named
    grp(fade(t, cue('c1', 0) - 0.15, 0.4), () => {
      text(T('The six orbital elements'), lc, 118, C.text, F.UI(30, 700));
      const lt = [cue('c1', 1), cue('c1', 1) + 0.15, cue('c2', 0), cue('c2', 0) + 0.15, cue('c2', 1), cue('c2', 2)];
      SIX.forEach((sl, k) => {
        const y = 190 + k * 54, on = fade(t, lt[k] - 0.1, 0.35), col = slotCol(k), xs = lc - sg * 150;
        grp(0.3 + 0.7 * on, () => { t4Sym(sl.k, xs, y - 2, on > 0 ? col : C.muted, 32); text(T(T4NAMES[k]), xs + sg * 34, y, on > 0 ? C.text : C.muted, F.UI(24, 700), AL('left')); });
      });
    });
  });
  // c3: GPS and Molniya side by side, to scale with each other: the same size, everything else different
  if (t >= S('c3') - 0.3) t4C3(t);
}
function t4C3(t) {
  const a0 = fade(t, S('c3') - 0.1, 0.5) * fadeOut(t, S('T3') - 0.1, 0.4), aR = 26560 / RE, sc = 92 / aR, P = 6.5, ts = S('c3') - 0.1;
  if (a0 <= 0) return;
  grp(a0, () => {
    const xs = [X(330), X(950)], names = ['GPS', 'Molniya'], el = [{ e: 0, i: 55, w: 0 }, { e: E_MOL, i: 63.4, w: 270 }], cys = [240, 262];
    el.forEach((q, k) => {
      const v = view3(xs[k], cys[k], sc, t4V.yaw, t4V.pitch), pts = orbPts(aR, q.e, q.i * D2R, 40 * D2R, q.w * D2R, 200);
      const M = TAU * (t - ts) / P, nu = nuOfE(kepE(M, q.e), q.e), Ps = pos3(rOf(aR, q.e, nu), q.i * D2R, 40 * D2R, q.w * D2R + nu), qs = proj3(Ps, v);
      line3(v, ringPts(1.6, 0, 0, 60), true, hx(C.a, '55'), 1); line3(v, pts, true, hx(C.text, '66'), 1.6); if (qs.d > 0) sat(qs.x, qs.y, 0.6);
      earth3(v, 1, null, false);
      line3(v, ringPts(1.6, 0, 0, 60), false, hx(C.a, '88'), 1); line3(v, pts, false, C.text, 2.3); if (qs.d <= 0) sat(qs.x, qs.y, 1);
      kicker(T(names[k]), xs[k], 96, k ? C.e : C.a);
    });
    // the shared stopwatch
    grp(fade(t, cue('c3', 1) - 0.15, 0.4), () => { stopwatch(640, 214, 34, (t - cue('c3', 1)) / P, C.star, true); text(T('about half a day'), 640, 274, C.star, F.UI(22, 700)); });
    // the table: a, e, i, Ω, ω, ν for each
    const sg = t4SG(), vals = [[t4Km('26,560'), t4Km('26,561')], ['≈ 0', '0.74'], ['55°', '63.4°'], ['', ''], ['', ''], ['', '']];
    for (let k = 0; k < 6; k++) {
      const y = 384 + k * 34, tk = k === 0 ? cue('c3', 0) : cue('c3', 2) + (k - 1) * 0.3, gl = k === 0 ? t4bump(t, cue('c3', 0) - 0.1, 1.4) : t4bump(t, tk - 0.1, 0.9);
      grp(fade(t, S('c3') + 0.3 + 0.08 * k, 0.4), () => {
        xs.forEach((x, j) => {
          const w = 196, col = slotCol(k);
          ctx.save(); rrect(x - w / 2, y - 14, w, 28, 8); ctx.fillStyle = gl > 0 ? rgba(col, 0.1 + 0.25 * gl) : hx(C.panel, 'd8'); ctx.fill(); ctx.strokeStyle = gl > 0 ? mix(C.line, col, gl) : C.line; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
          const has = vals[k][j] !== '';
          t4Sym(SIX[k].k, has ? x - sg * 76 : x, y - 1, col, 21);
          if (has) text(vals[k][j], x + sg * 16, y + 1, C.text, F.SN(17));
        });
        const same = k === 0, show = k === 0 ? fade(t, cue('c3', 0) - 0.1, 0.3) : fade(t, tk - 0.1, 0.3);
        grp(show, () => text(same ? '≈' : '≠', 640, y, same ? C.star : C.d, FX_R(26)));
      });
    }
  });
}

/* ------------------------------------------------------------------ D · why six: the state vector */
function t4DPath(vk) {                // screen points of the path from the point (r0 to the right of the Earth) with a speed vk upward
  const k = t4D.k, ex = X(440), ey = t4D.cy, r0 = t4D.r0, q = r0 * vk * vk / MU - 1, e = Math.abs(q), thp = q >= 0 ? 0 : Math.PI, p = r0 * r0 * vk * vk / MU;
  const pts = []; let end = 'closed';
  for (let j = 0; j <= 400; j++) {
    const th = TAU * j / 400, r = p / (1 + e * Math.cos(th - thp));
    if (r <= 0 || r > 60000) { end = 'open'; break; }
    if (r < RE) { end = 'ground'; pts.push([ex + RE * k * Math.cos(th), ey - RE * k * Math.sin(th)]); break; }
    const P = [ex + r * k * Math.cos(th), ey - r * k * Math.sin(th)]; pts.push(P);
    if (P[1] < -40 || P[0] < -60) { end = 'open'; break; }
  }
  return { pts: pts, end: end };
}
const T4V = [6, 7.06, 8.5, 10];
function t4SceneD(t) {
  const lc = t4LC(), sg = t4SG(), k = t4D.k, ex = X(440), ey = t4D.cy, re = RE * k, sx = ex + t4D.r0 * k, sy = ey, sA = fadeOut(t, S('d4') - 0.25, 0.4);
  const a = fade(t, S('T3') + 0.1, 0.5) * fadeOut(t, S('T4') - 0.1, 0.4);
  if (a <= 0) return;
  grp(a, () => {
    grp(sA, () => {
      // d1: the satellite on its orbit (8.5 km/s at the point), arriving at the point
      const ob = orb2(ex, ey, 14545 * k, 0.45, 0, 1), M = Math.min(0, -TAU + TAU * lin(t, S('d1') + 0.3, E('d1') - 0.6 - S('d1')));
      grp(window01(t, S('d1') + 0.2, S('d2') + 0.3, 0.5, 0.5), () => ellStroke(ob, hx(C.ink2, '88'), 1.6, [5, 6]));
      earth(ex, ey, re);
      const P = ellAtM(ob, M);
      // d3: the paths
      const g1 = window01(t, cue('d3', 0) - 0.1, cue('d3', 1) + 0.3, 0.4, 0.4), tp = (j) => cue('d3', 1) - 0.1 + j * 0.55;
      if (g1 > 0) grp(g1, () => { T4V.forEach((vk) => polyStroke(t4DPath(vk).pts, 1, hx(C.muted, 'aa'), 1.6, [3, 7])); text('?', sx + 40, sy - 70, C.muted, F.DISP(64)); });
      T4V.forEach((vk, j) => {
        const p = smooth(t, tp(j), 0.8); if (p <= 0) return;
        const D = t4DPath(vk), col = D.end === 'ground' ? C.d : j === 1 ? C.text : j === 2 ? C.ink2 : C.ink2, dash = D.end === 'open' ? [8, 6] : null;
        polyStroke(D.pts, p, col, 2.2, dash);
        grp(fade(t, tp(j) + 0.5, 0.3), () => {          // the speed at a point of its path; the names are in the column
          const n = D.pts.length, L = j === 0 ? D.pts[n - 1] : j === 1 ? D.pts[Math.round(n * 0.36)] : j === 2 ? D.pts[Math.round(n * 0.5)] : D.pts[Math.min(n - 1, Math.round(n * 0.62))];
          const dx = j === 0 ? -16 : j === 1 ? -12 : j === 2 ? -12 : 14, dy = j === 0 ? -14 : j === 1 ? -12 : j === 2 ? 0 : 0;
          if (L[1] > 30) pad(fmtN(vk, vk % 1 ? 2 : 0), L[0] + dx, L[1] + dy, F.SN(18), col, j === 3 ? 'left' : 'right');
        });
      });
      // the satellite, its position and its velocity
      const r = fade(t, cue('d2', 0) - 0.15, 0.3), vA = fade(t, cue('d2', 1) - 0.15, 0.3) * fadeOut(t, cue('d3', 0) - 0.15, 0.3);
      grp(r, () => { arrow(ex, ey, sx - 8, sy, C.text, 3.5); vlabel('r', (ex + sx) / 2 + 20, sy + 20, C.text, 28); });
      grp(vA, () => { arrow(sx, sy - 6, sx, sy - 8.5 * t4D.pxv, C.b, 4); vlabel('v', sx + 24, sy - 8.5 * t4D.pxv + 12, C.b, 28); });
      grp(fade(t, cue('d3', 1) - 0.15, 0.3), () => {      // the four speeds on one arrow: a ruler
        const n = T4V.filter((vk, j) => t >= tp(j)).length, top = n ? T4V[n - 1] : 0;
        if (n) arrow(sx, sy - 6, sx, sy - top * t4D.pxv, C.b, 4);
        T4V.forEach((vk, j) => { if (t < tp(j)) return; const y = sy - vk * t4D.pxv; line(sx - 7, y, sx + 7, y, C.b, 2); text(fmtN(vk, vk % 1 ? 2 : 0), sx + 14, y, C.b, F.SN(16), 'left'); });
        grp(fade(t, tp(3) + 0.3, 0.3), () => text(T4KMS(), sx + 14, sy - 10.0 * t4D.pxv - 22, C.b, F.UI(16, 700), 'left'));
      });
      sat(t >= E('d1') - 0.6 ? sx : P[0], t >= E('d1') - 0.6 ? sy : P[1], 1);
    });
    // the column
    grp(window01(t, S('d1') - 0.1, S('d2') + 0.4, 0.4, 0.4), () => { const pp = pop(t, S('d1') + 0.05, 0.5); const s2 = 1 + 0.14 * t4bump(t, cue('d1', 0) - 0.1, 0.8); popAt(pp, lc, 250, () => { ctx.save(); ctx.translate(lc, 250); ctx.scale(s2, s2); text('6?', 0, 0, C.star, F.DISP(170)); ctx.restore(); }); });
    grp(fade(t, S('d2') + 0.1, 0.4) * fadeOut(t, S('d3') - 0.1, 0.4), () => t4Boxes(t, lc, 300, fade(t, cue('d2', 0) - 0.15, 0.3), fade(t, cue('d2', 1) - 0.15, 0.3), smooth(t, cue('d2', 2) - 0.15, 0.5)));
    grp(fade(t, S('d3') + 0.1, 0.4) * fadeOut(t, S('d4') - 0.25, 0.4), () => {
      numChip('r = ' + t4Km('8,000'), lc, 170, C.text);
      grp(fade(t, cue('d3', 0) - 0.15, 0.4), () => t4Lines('position alone is not enough', lc, 250, C.text, 26, 330));
      T4V.forEach((vk, j) => grp(fade(t, cue('d3', 1) - 0.1 + j * 0.55 + 0.3, 0.3), () => {   // the legend: speed, then what the path does
        const y = 330 + j * 40, sg = t4SG(), col = j === 0 ? C.d : j === 1 ? C.text : C.ink2, x0 = lc - sg * 150;
        if (j === 3) line(x0, y, x0 + sg * 26, y, col, 2.2, [6, 4]); else line(x0, y, x0 + sg * 26, y, col, 2.2);
        const sv = fmtN(vk, vk % 1 ? 2 : 0) + ' ' + T4KMS(), w = measure(sv, F.SN(19));
        text(sv, x0 + sg * 38, y, col, F.SN(19), AL('left'));
        text(T(['hits the ground', 'circle', 'ellipse', 'open path'][j]), x0 + sg * (52 + w), y, col, F.UI(19, 700), AL('left'));
      }));
    });
    // d4: six elements or position and velocity
    grp(fade(t, S('d4') - 0.05, 0.4), () => t4D4(t));
  });
}
function T4KMS() { return HE ? 'ק״מ/ש׳' : 'km/s'; }
function t4Boxes(t, cx, y, aR, aV, brace, small) {   // six number boxes: x, y, z of the position, then of the velocity (reading order)
  const sg = t4SG(), bw = small ? 40 : 50, gap = small ? 5 : 7, gw = 3 * bw + 2 * gap, gg = small ? 16 : 26, items = [['x', 'y', 'z'], [['v', '_x'], ['v', '_y'], ['v', '_z']]];
  [0, 1].forEach((g) => {
    const al = g ? aV : aR; if (al <= 0) return;
    const gc = cx + sg * (g ? 1 : -1) * (gw + gg) / 2, col = g ? C.b : C.text;
    grp(al, () => {
      for (let j = 0; j < 3; j++) {
        const bx = gc - gw / 2 + j * (bw + gap); ctx.save(); rrect(bx, y - bw / 2, bw, bw, 8); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
        formula2(g ? items[1][j] : [items[0][j]], bx + bw / 2, y, small ? 20 : 24, col);
      }
      if (!small) text(T(g ? 'velocity' : 'position'), gc, y + bw / 2 + 24, col, F.UI(21, 700));
    });
  });
  if (brace > 0) {
    const w = (2 * gw + gg) / 2 * brace, yb = y - bw / 2 - 14;
    ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - w, yb + 8); ctx.lineTo(cx - w, yb); ctx.lineTo(cx + w, yb); ctx.lineTo(cx + w, yb + 8); ctx.stroke(); ctx.restore();
    if (!small) grp(fade(t, cue('d2', 2), 0.3), () => text(T('state vector'), cx, yb - 28, C.star, F.UI(28, 700)));
  }
}
function t4D4(t) {
  const sg = t4SG(), xa = X(330), xb = X(950), y = 300;
  grp(fade(t, cue('d4', 0) - 0.15, 0.4), () => {
    text(T('six elements'), xa, 196, C.text, F.UI(28, 700));
    sixSlots(t, X(xa), y, [0, 1, 2, 3, 4, 5].map(() => ({ s: 'lit' })), { w: 56, h: 62, letters: true, gap: 6, pairGap: 14 });
  });
  grp(fade(t, cue('d4', 1) - 0.15, 0.4), () => {
    text(T('position and velocity'), xb, 196, C.text, F.UI(28, 700));
    const ex = xb - 50, sx = xb + 40, sy = 282; earth(ex, sy, 24);
    arrow(ex, sy, sx - 7, sy, C.text, 3); vlabel('r', (ex + sx) / 2 + 8, sy + 17, C.text, 22); arrow(sx, sy - 5, sx + 6, sy - 62, C.b, 3.5); vlabel('v', sx + 26, sy - 50, C.b, 22); sat(sx, sy, 1);
    t4Boxes(t, xb, 380, 1, 1, 0, true);
  });
  grp(fade(t, cue('d4', 2) - 0.15, 0.4), () => {
    const p = smooth(t, cue('d4', 2) - 0.15, 0.6), x0 = X(545), x1 = X(745), m = (x0 + x1) / 2, hw = (x1 - x0) / 2 * p;
    arrow(m, y + 30, m + hw, y + 30, C.star, 4); arrow(m, y + 30, m - hw, y + 30, C.star, 4);
    text(T('the same information'), m, y - 12, C.star, F.UI(26, 700));
  });
}

/* ------------------------------------------------------------------ E · three takeaways; the next topic */
function t4WallInit() {
  const r = prng(4404), d = (n) => { let s = ''; for (let k = 0; k < n; k++) s += Math.floor(r() * 10); return s; };
  const incs = ['51.6416', '97.4521', '55.0123', '98.7012', '63.4123', '28.4712', '86.3990', '74.0371', '82.5622', '99.1974', '53.0541', '0.0512'];
  t4Wall = [];
  for (let j = 0; j < 30; j++) t4Wall.push([incs[Math.floor(r() * incs.length)].padStart(7, ' '), (r() * 360).toFixed(4).padStart(8, '0'), d(7), (r() * 360).toFixed(4).padStart(8, '0'), (r() * 360).toFixed(4).padStart(8, '0'), (1 + r() * 15).toFixed(8).padStart(11, '0')]);
}
function t4SceneE(t) {
  const mx = X(1110);
  const items = [
    (x, y) => {
      itemText('Argument of perigee: where the ellipse points', x, y - 18, C.text, 28); itemText('anomaly: where the satellite is on it', x, y + 24, C.ink2, 23);
      const o = orb2(mx + 20, y + 4, 52, 0.55, 0.7, 1), Pp = ellXY(o, 0), M = TAU * (t - S('e2')) / 5, nu = nuOfE(kepE(M, o.e), o.e), P = ellXY(o, nu);
      ellStroke(o, C.text, 2); earth(o.fx, o.fy, 8); const N = ellXY(o, -0.9); dot(N[0], N[1], 4, C.b);
      ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = C.d; ctx.beginPath(); ctx.arc(o.fx, o.fy, 15, 0.9 - o.rot, -o.rot, true); ctx.stroke();
      ctx.strokeStyle = C.you; ctx.beginPath(); ctx.arc(o.fx, o.fy, 22, -o.rot, -o.rot - nu % TAU, true); ctx.stroke(); ctx.restore();
      dot(Pp[0], Pp[1], 4, C.d); sat(P[0], P[1], 1);
    },
    (x, y) => {
      itemText('Five elements are constant, one changes', x, y - 18, C.text, 28); itemText('so they always come with their epoch', x, y + 24, C.ink2, 23);
      for (let k = 0; k < 6; k++) {
        const bx = mx - 80 + k * 26 + Math.floor(k / 2) * 6, col = slotCol(k);
        ctx.save(); rrect(bx, y - 12, 22, 24, 5); ctx.fillStyle = rgba(col, 0.18); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
        if (k < 5) lockIcon(bx + 11, y + 1, 0.62, col); else { const an = TAU * (t - S('e3')) / 2; line(bx + 11, y, bx + 11 + 7 * Math.sin(an), y - 7 * Math.cos(an), col, 2); }
      }
      clockFace(mx + 108, y, 16, TAU * (t - S('e3')) / 4, C.star, 4);
    },
    (x, y) => {
      itemText('Six elements, or position and velocity', x, y - 18, C.text, 28); itemText('the same information: six numbers, no more, no less', x, y + 24, C.ink2, 23);
      for (let k = 0; k < 6; k++) { const bx = mx - 92 + (k % 3) * 18, by = y - 18 + Math.floor(k / 3) * 18; ctx.save(); rrect(bx, by, 14, 14, 3); ctx.fillStyle = rgba(slotCol(k), 0.25); ctx.fill(); ctx.strokeStyle = slotCol(k); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }
      arrow(mx - 14, y, mx + 22, y, C.star, 2.5); arrow(mx + 4, y, mx - 32, y, C.star, 2.5);
      earth(mx + 50, y + 10, 9); arrow(mx + 50, y + 10, mx + 82, y + 10, C.text, 2.2); arrow(mx + 86, y + 6, mx + 88, y - 22, C.b, 2.5); sat(mx + 86, y + 10, 1);
    }
  ];
  grp(window01(t, S('e1') + 0.4, S('e5') + 0.2, 0.5, 0.5), () => [0, 1, 2].forEach((i) => {   // three quiet number circles wait for their rows
    const y = 206 + i * 132, cx = X(270), p = fade(t, S('e1') + 0.5 + 0.25 * i, 0.4) * (1 - fade(t, [S('e2'), S('e3'), S('e4')][i], 0.3));
    grp(p, () => { circle(cx, y, 27, hx(C.muted, '99'), 1.5); text(String(i + 1), cx, y + 2, hx(C.muted, 'cc'), F.NUM(36)); line(X(324), y, X(324) + t4SG() * 560, y, hx(C.muted, '44'), 1.5); });
  }));
  takeaways(t, S('e1'), S('e5') + 0.2, items, [S('e2'), S('e3'), S('e4')]);
  // e5: a wall of published lines; one of them is opened in the next topic
  const wa = fade(t, cue('e5', 0) - 0.3, 0.6);
  if (wa > 0) grp(wa, () => {
    const t0 = cue('e5', 0) - 0.3, pick = smooth(t, cue('e5', 1) - 0.2, 0.6), y0 = 120 - 9 * (t - t0);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 70, W, 380); ctx.clip();
    for (let j = 0; j < 30; j++) {
      const y = ((y0 + j * 28 - 70) % 840 + 840) % 840 + 70; if (y > 470) continue;
      const pk = j === 12, edge = Math.min(clamp((y - 70) / 50), clamp((450 - y) / 50)), al = edge * lin(t, t0 + j * 0.03, 0.4) * (pk ? 1 : 1 - 0.75 * pick);
      if (al <= 0) continue;
      grp(al, () => digitLine(640, y, 11, { groups: t4Wall[j], cols: pk && pick > 0 ? lineCols().map((c) => mix(C.muted, c, pick)) : [C.muted, C.muted, C.muted, C.muted, C.muted, C.muted], weight: 500 }));
      if (pk && pick > 0) grp(pick, () => { ctx.save(); rrect(640 - 300, y - 17, 600, 34, 8); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); });
    }
    ctx.restore();
    grp(fade(t, cue('e5', 0) + 0.2, 0.4) * (1 - pick), () => chip(T('tens of thousands of objects'), 640, 500, C.star));
    nextUp(t, cue('e5', 1) + 0.2, 'NEXT TOPIC', 'TLE and propagators', 478);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    warmFonts(); t4AnchInit(); t4WallInit();
    TAGS.push([S('a2') - 0.2, S('T1') + 0.2, ['not to scale']]);
    TAGS.push([S('b1') + 0.6, S('T2'), ['not to scale']]);
    TAGS.push([S('T2') + 0.2, S('c3') - 0.15, ['not to scale']]);
    TAGS.push([S('c3') + 0.2, S('T3'), ['distances to scale']]);
    TAGS.push([S('d1') + 0.2, S('d4') - 0.2, ['distances to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) topicTitle2(t, 0.3, S('a1') - 0.1, T('CHAPTER 2 · TOPIC 4 · SUMMARY'), T('The six orbital elements'), T('Two last numbers, then all six together'), S('s1') + 0.3);
    if (t >= S('a2') - 0.5 && t < S('b1') + 0.9) t4SceneA(t);
    if (t >= S('b1') + 0.85 && t < S('T2') + 0.3) t4SceneB(t);
    if (t >= S('T2') - 0.3 && t < S('T3') + 0.2) t4SceneC(t);
    if (t >= S('T3') && t < S('T4') + 0.2) t4SceneD(t);
    t4Strip.last = t < S('c3') + 0.6 ? t4Strip(t) : null;
    if (t < S('a2')) t4A1(t);
    if (t >= S('T4') + 0.1) grp(fade(t, S('T4') + 0.1, 0.5), () => t4SceneE(t));
  }
});
window.VIDEO = VIDEO;
