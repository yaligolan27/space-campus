/* Chapter 2, topic 1 summary video: "The ellipse: the shape of the orbit" / "האליפסה: צורת המסלול", in English and Hebrew.
   Storyboard: plan.md section 5.2. Timeline: courses/apollo/chapters/02-orbital-elements/videos/t1/timeline.<lang>.json.
   Drawn with core.js, ch01_kit.js and ch02_kit.js. Every time is a row start S(), a cue() or a row end: no absolute seconds.
   Layout: in Hebrew the picture on the right (diagrams are never mirrored), readouts and cards in the left column (X(980));
   in English the column is on the right and each picture is moved whole to the left (dxA(), dxB(), dxD()), never flipped.
   Every string on screen is English in the code, through T(); the Hebrew is in the DICT block below.
   A: one push at 420 km stretches the circle (to scale; heights exaggerated only in a6). The push point stays fixed on the
      screen (right of the Earth); the view zooms around it, so the far side always has room on the left.
   B: a sheet of paper, two pins, a string and a pencil; the Earth goes to a focus (Kepler's first law).
   C: a and e on the same ellipse, the e slider, two sketches, the station and Molniya rows (to scale).
   D: the Molniya ellipse to scale: perigee, apogee, distances from the centre, heights.
   E: three takeaways, then the question that leads to topic 2. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 2 · TOPIC 1 · SUMMARY': 'פרק 2 · נושא 1 · סיכום', 'The ellipse: the shape of the orbit': 'האליפסה: צורת המסלול',
  "What happens to an orbit when the speed isn't exactly the circular speed?": 'מה קורה למסלול כשהמהירות אינה בדיוק המהירות המעגלית?',
  'atmosphere': 'אטמוספרה', '420 km, as before': '420 ק״מ, כמו קודם', '≈ 4,500 km': '≈ 4,500 ק״מ', 'more than 32,000 km': 'יותר מ-32,000 ק״מ',
  '≈ 200 km': '≈ 200 ק״מ', 'climbing': 'עולה', 'falling back': 'נופל חזרה', 'height now': 'גובה עכשיו', 'height': 'גובה', 'speed now': 'מהירות עכשיו',
  'speed': 'מהירות', 'like a ball': 'כמו כדור', 'ellipse': 'אליפסה', 'focus': 'מוקד', 'circle': 'מעגל',
  'sum of the distances to the pins (cm)': 'סכום המרחקים מהנעצים (ס״מ)', "Kepler's first law": 'החוק הראשון של קפלר',
  'the Earth at one of the foci': 'כדור הארץ באחד המוקדים', 'nothing here': 'כאן אין שום דבר', 'semi-major axis': 'חצי הציר הראשי',
  'long and narrow': 'ארוכה וצרה', 'width: 0.5% less': 'קטן ב-0.5% מהאורך', 'squashed?': 'מעוכה?', 'focus off-center': 'המוקד רחוק מהמרכז',
  'space station': 'תחנת החלל', 'less than 0.001': 'קטן מ-0.001', 'Molniya': 'מולניה', 'perigee': 'פריגיאה', 'apogee': 'אפוגיאה',
  'a = the average of the two': 'a = הממוצע של השניים', 'half of the sum': 'חצי מהסכום', "the Earth's radius": 'הרדיוס של כדור הארץ',
  "from the Earth's center": 'ממרכז כדור הארץ', 'height = ?': 'גובה = ?',
  'A change of speed at one point changes the opposite side': 'שינוי מהירות בנקודה אחת משנה את הצד הנגדי',
  'and the orbit stays closed: an ellipse': 'והמסלול נשאר סגור: אליפסה', 'The Earth is at a focus, not at the center': 'כדור הארץ נמצא במוקד, לא במרכז',
  'Semi-major axis: the size. Eccentricity: the shape': 'חצי הציר הראשי: הגודל. אקסצנטריות: הצורה',
  'Perigee: the nearest point. Apogee: the farthest': 'פריגיאה: הנקודה הקרובה. אפוגיאה: הרחוקה', 'fast?': 'מהר?', 'slow?': 'לאט?', "Kepler's laws": 'חוקי קפלר'
});
const LC = () => X(980);                   // centre of the left column (300 in Hebrew)
const SG = () => (HE ? -1 : 1);            // +1 when the reading order runs to the right
const dxA = () => (HE ? 0 : -430), dxB = () => (HE ? 0 : -520), dxD = () => (HE ? 0 : -500);   // English: the pictures of A, B-C, c6-D moved left
const AY = 330, PUSH_X = 1150, K0 = 150 / RE, K1 = 0.0130, XG6 = 8;   // section A: px per km, the height exaggeration of a6
const PXCM = 17;                            // section B: the string, 340 px = 20.0 cm
const bump = (t, t0, d) => Math.sin(Math.PI * lin(t, t0, d));

/* ------------------------------------------------------------------ title */
function titleMotif(t, a) {
  grp(a * fade(t, 1.0, 0.6), () => {
    const cx = 640, cy = 530, r = 44, th = TAU * t / 5.5, P = [cx + r * Math.cos(th), cy - r * Math.sin(th)];
    circle(cx, cy, r, hx(C.a, 'aa'), 1.6, [5, 5]); earth(cx, cy, 22);
    arrow(P[0], P[1], P[0] - Math.sin(th) * 36, P[1] - Math.cos(th) * 36, C.b, 3); sat(P[0], P[1], 1);
  });
}

/* ------------------------------------------------------------------ A · one push stretches the circle */
function tTrace() { return cue('a3', 2) - 0.1; }
function tA4b() { return cue('a4b', 0) - 0.1; }
function lapsA() { const span = tA4b() - tTrace(); return { n: Math.max(1, Math.round(span / 4.5)), span: span }; }
function a5Lap() {           // a5: uniform mean motion, apogee exactly at "איטי", back at the push point at "בלימה"
  const P = clamp(2 * (cue('a6', 0) - cue('a5', 2)), 3.5, 9);
  const n = Math.max(0, Math.floor((cue('a5', 2) - 0.5 * P - S('a5') - 0.8) / P));
  return { P: P, tP: cue('a6', 0) - (n + 1) * P };
}
function aSpeed(t) {         // the burn speed that shapes the drawn orbit, km/s
  let v = t < tTrace() ? V_ISS : 8.5;
  v = mixN(v, 10, eio3(lin(t, tA4b(), 1.6)));
  v = mixN(v, 8.5, eio3(lin(t, S('a5'), 0.8)));
  v = mixN(v, V_ISS, eio3(lin(t, S('a6') - 0.45, 0.6)));
  v = mixN(v, 7.6, eio3(lin(t, cue('a6', 0), 0.9)));
  v = mixN(v, 7.5, eio3(lin(t, cue('a6', 1) + 1.4, 0.9)));
  return v;
}
function aGeom(t) {
  const z = eio3(lin(t, tA4b(), 1.6)) * (1 - eio3(lin(t, S('a5'), 0.8))), k = mixN(K0, K1, z);
  const xg = 1 + (XG6 - 1) * eio3(lin(t, S('a6') - 0.45, 0.9)), v = aSpeed(t), o = orbitFromBurn(H_ISS, v);
  return { k: k, xg: xg, v: v, o: o, rot: o.up ? 0 : Math.PI, cx: PUSH_X + dxA() - k * (RE + H_ISS * xg) };
}
function aRad(g, r) { return g.k * (RE + (r - RE) * g.xg); }
function aPt(g, r, th) { const q = aRad(g, r); return [g.cx + q * Math.cos(th), AY - q * Math.sin(th)]; }
function aXY(g, nu) { return aPt(g, rOf(g.o.a, g.o.e, nu), g.rot + nu); }
function aPath(g, nu0, nu1, col, w, dash) {     // the orbit from ν0 to ν1, cut where it meets the ground
  const n = Math.max(12, Math.ceil(Math.abs(nu1 - nu0) * 50));
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  for (let j = 0; j <= n; j++) {
    const nu = nu0 + (nu1 - nu0) * j / n, r = rOf(g.o.a, g.o.e, nu); if (r < RE) break;
    const P = aXY(g, nu); j ? ctx.lineTo(P[0], P[1]) : ctx.moveTo(P[0], P[1]);
  }
  ctx.stroke(); ctx.restore();
}
function nuPush(g) { return g.o.up ? 0 : Math.PI; }
function aSat(t, g) {        // where the satellite is: {P, dir (unit, screen), spd (km/s), nu or null when parked at the push point}
  const tp = cue('a2', 0), tt = tTrace(), tb = tA4b(), L = lapsA(), L5 = a5Lap();
  let M = null;
  if (t < tp) { const th = TAU * (t - tp) / 6; return { P: [g.cx + aRad(g, R_ISS) * Math.cos(th), AY - aRad(g, R_ISS) * Math.sin(th)], dir: [-Math.sin(th), -Math.cos(th)], spd: V_ISS, nu: null }; }
  if (t >= tt && t < tb) M = TAU * L.n * (t - tt) / L.span;
  if (t >= L5.tP && t < cue('a6', 0)) M = TAU * (t - L5.tP) / L5.P;
  if (M === null) return { P: aPt(g, R_ISS, 0), dir: [0, -1], spd: null, nu: null };
  const nu = nuOfM(M, g.o.e) % TAU, P = aXY(g, nu), Q = aXY(g, nu + 0.004), l = Math.hypot(Q[0] - P[0], Q[1] - P[1]) || 1;
  return { P: P, dir: [(Q[0] - P[0]) / l, (Q[1] - P[1]) / l], spd: speedAt(rOf(g.o.a, g.o.e, nu), g.o.a), nu: nu, M: M };
}
function vRead(t) {          // the speed readout
  let v = V_ISS;
  v = mixN(v, 8.5, eio3(lin(t, cue('a2', 1) - 0.1, 0.7)));
  v = mixN(v, 10, eio3(lin(t, tA4b(), 1.6)));
  v = mixN(v, 8.5, eio3(lin(t, S('a5'), 0.8)));
  v = mixN(v, V_ISS, eio3(lin(t, S('a6') - 0.45, 0.6)));
  v = mixN(v, 7.6, eio3(lin(t, cue('a6', 0), 0.9)));
  v = mixN(v, 7.5, eio3(lin(t, cue('a6', 1) + 1.4, 0.9)));
  return v;
}
function sceneA(t) {
  const g = aGeom(t), lc = LC(), s = aSat(t, g), live = t >= a5Lap().tP - 0.2 && t < S('a6') - 0.45;
  // the atmosphere band of a6 (under everything)
  const band = fade(t, cue('a6', 1) + 0.8, 0.5);
  if (band > 0) grp(band, () => {
    const r0 = aRad(g, RE), r1 = aRad(g, RE + H_ATM);
    ctx.save(); ctx.fillStyle = rgba(C.d, 0.22); ctx.beginPath(); ctx.arc(g.cx, AY, r1, 0, TAU); ctx.arc(g.cx, AY, r0, 0, TAU, true); ctx.fill(); ctx.restore();
    const ang = -2.3, Pm = [g.cx + (r0 + r1) / 2 * Math.cos(ang), AY - (r0 + r1) / 2 * Math.sin(ang)];
    line(Pm[0], Pm[1], Pm[0] - 52, Pm[1] + 70, hx(C.d, 'cc'), 1.4); text(T('atmosphere'), Pm[0] - 60, Pm[1] + 88, C.d, F.UI(20, 700));
  });
  earth(g.cx, AY, g.k * RE);
  // the 420 km circle (dashed, the reference)
  const cp = smooth(t, cue('a1', 0) - 0.15, 0.9);
  if (cp > 0) { ctx.save(); ctx.strokeStyle = hx(C.a, 'cc'); ctx.lineWidth = 2; ctx.setLineDash([7, 7]); ctx.beginPath(); ctx.arc(g.cx, AY, aRad(g, R_ISS), 0, -TAU * cp, true); ctx.stroke(); ctx.restore(); }
  // a3: the two wrong guesses, crossed
  const ga = fadeOut(t, cue('a3', 2) - 0.1, 0.5), R0 = aRad(g, R_ISS);
  grp(ga * fade(t, cue('a3', 0) - 0.15, 0.3), () => {
    const R1 = R0 + 70, p = smooth(t, cue('a3', 0) - 0.15, 0.7);
    ctx.save(); ctx.strokeStyle = hx(C.muted, 'ee'); ctx.lineWidth = 2; ctx.setLineDash([6, 7]); ctx.beginPath(); ctx.arc(g.cx, AY, R1, 0, -TAU * p, true); ctx.stroke(); ctx.restore();
    grp(fade(t, cue('a3', 0) + 0.6, 0.25), () => crossMark(g.cx - R1 * 0.71, AY - R1 * 0.71, 1.6, C.d));
  });
  grp(ga * fade(t, cue('a3', 1) - 0.15, 0.3), () => {
    const pts = spiralPts(g.cx, AY, R0, R0 + 150, 0, 1.15, 220), p = smooth(t, cue('a3', 1) - 0.15, 0.9);
    polyStroke(pts, p, hx(C.muted, 'ee'), 2, [2, 6]);
    const q = pts[pts.length - 1]; grp(fade(t, cue('a3', 1) + 0.75, 0.25), () => crossMark(q[0], q[1], 1.6, C.d));
  });
  // the real orbit, traced by the satellite on its first lap
  const tt = tTrace();
  if (t >= tt) {
    const first = s.nu !== null && s.M !== undefined && s.M < TAU && t < tA4b();
    if (first) aPath(g, 0, s.nu, C.you, 2.6);
    else { const np = nuPush(g); aPath(g, np, np + Math.PI + 0.02, C.you, 2.6); aPath(g, np, np - Math.PI - 0.02, C.you, 2.6); }
  }
  // a4: the push point keeps its height; the far side rises
  grp(window01(t, cue('a4', 0) - 0.1, tA4b() + 0.3, 0.3, 0.4), () => {
    const Pp = aPt(g, R_ISS, 0), pr = 13 + 4 * bump(t, cue('a4', 0) - 0.1, 0.9);
    circle(Pp[0], Pp[1], pr, C.text, 2.2);
    line(Pp[0] + 4, Pp[1] - 18, 1166 + dxA(), 166, hx(C.text, '88'), 1.3); text(T('420 km, as before'), 1160 + dxA(), 150, C.text, F.UI(20, 700));
  });
  const far = (yes) => { const Pf = aXY(g, nuPush(g) + Math.PI), Ps = [g.cx - aRad(g, RE), AY]; return yes ? Pf : Ps; };
  grp(window01(t, cue('a4', 1) - 0.15, tA4b() + 0.2, 0.3, 0.3), () => { const Pf = far(true); dot(Pf[0], Pf[1], 7, C.e); circle(Pf[0], Pf[1], 12, hx(C.e, '88'), 1.6); });
  grp(window01(t, cue('a4', 2) - 0.15, tA4b() + 0.1, 0.3, 0.3), () => {
    const Pf = far(true), Ps = far(false); dim(Ps[0], AY + 2, Pf[0], AY + 2, smooth(t, cue('a4', 2) - 0.15, 0.5), T('≈ 4,500 km'), Pf[0] - 24, AY + 1, 'right', F.SN(22));
  });
  grp(window01(t, cue('a4b', 1) - 0.15, S('a5') + 0.2, 0.3, 0.4), () => {
    const Pf = far(true), Ps = far(false); dot(Pf[0], Pf[1], 7, C.e);
    dim(Ps[0], AY + 2, Pf[0], AY + 2, smooth(t, cue('a4b', 1) - 0.15, 0.7), T('more than 32,000 km'), (Ps[0] + Pf[0]) / 2, AY - 30, 'center', F.SN(22));
  });
  // a5: the apogee is the slowest point
  grp(window01(t, cue('a5', 2) - 0.3, E('a5') - 0.2, 0.3, 0.5), () => { const Pf = far(true), pr = 14 + 6 * bump(t, cue('a5', 2) - 0.2, 0.9); circle(Pf[0], Pf[1], pr, C.e, 2.2); });
  // a6: the far side sinks
  grp(window01(t, cue('a6', 1) - 0.15, cue('a6', 1) + 1.5, 0.3, 0.4), () => {
    const Pf = far(true), Ps = far(false); dim(Ps[0], AY + 2, Pf[0], AY + 2, smooth(t, cue('a6', 1) - 0.15, 0.5), T('≈ 200 km'), g.cx - aRad(g, R_ISS) - 12, AY + 1, 'right', F.SN(22));
  });
  // a6 (3): the capsule rides the 7.5 km/s path down
  const tc = cue('a6', 2) - 0.1;
  if (t >= tc && g.o.other < RE) {
    let nuH = Math.PI; for (let k = 0; k < 400; k++) { const nu = Math.PI + Math.PI * k / 400; if (rOf(g.o.a, g.o.e, nu) < RE) { nuH = nu; break; } }
    const Mh = mOfNu(nuH, g.o.e), u = eio3(lin(t, tc, 1.8)), M = mixN(Math.PI, Mh, u), nu = nuOfE(kepE(M, g.o.e), g.o.e);
    const P = aXY(g, nu), Q = aXY(g, nu + 0.01);
    aPath(g, Math.PI, nu, hx(C.d, 'cc'), 2, [3, 5]);
    capsule(P[0], P[1], Math.atan2(Q[1] - P[1], Q[0] - P[0]), 1.2);
    if (u >= 1) grp(window01(t, tc + 1.8, tc + 3.4, 0.1, 0.6), () => circle(P[0], P[1], 10 + 18 * lin(t, tc + 1.8, 0.9), C.flare, 2));
  }
  // the satellite and its velocity
  const sa = fade(t, cue('a1', 0) - 0.1, 0.4);
  if (sa > 0) grp(sa, () => {
    const vv = s.spd !== null && s.spd !== undefined ? s.spd : (t < cue('a2', 0) - 0.1 ? V_ISS : mixN(V_ISS, 8.5, smooth(t, cue('a2', 0) - 0.1, 0.6)) + (vRead(t) - mixN(V_ISS, 8.5, eio3(lin(t, cue('a2', 1) - 0.1, 0.7)))));
    const L = 10 * vv, P = s.P, d = s.dir;
    const push = window01(t, cue('a2', 0) - 0.1, cue('a2', 0) + 1.0, 0.1, 0.4), brake = window01(t, cue('a6', 0) - 0.05, cue('a6', 0) + 1.2, 0.1, 0.4) + window01(t, cue('a6', 1) + 1.35, cue('a6', 1) + 2.4, 0.1, 0.4);
    if (push > 0) grp(push, () => flameDir(P[0] - d[0] * 10, P[1] - d[1] * 10, Math.atan2(-d[1], -d[0]), 0.7));
    if (brake > 0) grp(brake, () => flameDir(P[0] + d[0] * 10, P[1] + d[1] * 10, Math.atan2(d[1], d[0]), 0.6));
    arrow(P[0] + d[0] * 8, P[1] + d[1] * 8, P[0] + d[0] * (8 + L), P[1] + d[1] * (8 + L), C.b, 3.5);
    if (live && s.nu !== null) {   // a5: gravity pulls back; the tags of the way out and of the way back
      const ux = g.cx - P[0], uy = AY - P[1], ul = Math.hypot(ux, uy); arrow(P[0], P[1], P[0] + ux / ul * 40, P[1] + uy / ul * 40, C.d, 3);
      const out = Math.sin(s.nu) > 0 === (g.rot === 0), tg = T(out ? 'climbing' : 'falling back');
      grp(fade(t, out ? cue('a5', 0) - 0.15 : cue('a5', 2) + 0.2, 0.3) * clamp(Math.abs(Math.sin(s.nu)) * 3), () => text(tg, P[0] - ux / ul * 34, P[1] - uy / ul * 34 - 4, C.text, F.UI(19, 700)));
    }
    sat(P[0], P[1], 1);
  });
  // the readouts
  grp(fade(t, S('a1') + 0.2, 0.4), () => {
    const h = live && s.nu !== null ? fmtU(rOf(g.o.a, g.o.e, s.nu) - RE, 0, 'km') : fmtU(420, 0, 'km');
    readout(T(live ? 'height now' : 'height'), h, lc, 170, C.text, 236);
  });
  grp(fade(t, cue('a1', 1) - 0.15, 0.4), () => {
    const vv = live && s.spd ? s.spd : vRead(t);
    readout(T(live ? 'speed now' : 'speed'), fmtU(vv, 2, 'km/s'), lc, 290, C.text, 236);
    const hl = window01(t, cue('a2', 1) - 0.15, cue('a2', 1) + 1.4, 0.2, 0.5) + window01(t, tA4b(), tA4b() + 2.0, 0.2, 0.5) + window01(t, cue('a6', 0) - 0.1, cue('a6', 0) + 1.3, 0.2, 0.5);
    if (hl > 0) grp(Math.min(1, hl), () => { ctx.save(); rrect(lc - 118, 243, 236, 94, 14); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); });
  });
  // a5 (2): a ball thrown up, slowing, stopping, falling
  grp(window01(t, cue('a5', 1) - 0.2, E('a5') - 0.1, 0.4, 0.5), () => {
    const x0 = lc - 150, y0 = 372, w = 300, h = 210, gy = y0 + h - 26, T0 = 2.6, tau = ((t - cue('a5', 1) + 0.2) % T0 + T0) % T0, bx = lc - SG() * 40;
    card(x0, y0, w, h, null, 'd0'); line(x0 + 30, gy, x0 + w - 30, gy, C.ink2, 2);
    const v0 = 2 * 140 / (T0 / 2), gg = v0 / (T0 / 2), yb = gy - 10 - (v0 * tau - 0.5 * gg * tau * tau), vb = v0 - gg * tau;
    for (let k = 1; k <= 4; k++) { const tk = tau - k * 0.12; if (tk < 0) break; dot(bx, gy - 10 - (v0 * tk - 0.5 * gg * tk * tk), 7 - k, rgba(C.text, 0.12 * (5 - k))); }
    if (Math.abs(vb) > 4) arrow(bx, yb + Math.sign(-vb) * 12, bx, yb - vb * 0.22, C.b, 3);
    dot(bx, yb, 10, C.star); text(T('like a ball'), lc + SG() * 60, y0 + 40, C.ink2, F.UI(20, 700));
  });
}

/* ------------------------------------------------------------------ B · the ellipse and its foci; C · a and e */
const SB = { cx: 900, cy: 330, a: 170 };
function bC(t) {             // the half distance between the pins, px
  const close = eio3(lin(t, cue('b3', 0), cue('b3', 1) - cue('b3', 0) - 0.1)), open = eio3(lin(t, cue('b3', 1) + 0.7, 1.0));
  return 100 * (1 - close + open * close);
}
function cE(t) {             // the eccentricity of the picture in section C (the slider)
  let e = 0.6;
  e = mixN(e, 0, eio3(lin(t, cue('c3', 0) - 0.65, 0.6)));
  e = mixN(e, 0.9, eio3(lin(t, cue('c3', 0) + 0.4, cue('c3', 1) - cue('c3', 0) - 0.3)));
  e = mixN(e, 0.1, eio3(lin(t, S('c4') + 0.2, 1.0)));
  e = mixN(e, 0.6, eio3(lin(t, S('c5') + 0.1, 0.8)));
  return e;
}
function ellBC(t) {          // the ellipse of sections B and C: {cx, cy, a, e, er (the Earth's radius)}
  const m = eio3(lin(t, S('T2'), 0.9)), c = bC(t);
  const b = { cx: SB.cx + dxB(), cy: SB.cy, a: SB.a, e: c / SB.a }, k = { cx: 880 + dxB(), cy: 300, a: 210, e: cE(t) };
  const sc = 1 + 0.14 * bump(t, cue('c1', 1) - 0.15, 1.3);
  return { cx: mixN(b.cx, k.cx, m), cy: mixN(b.cy, k.cy, m), a: mixN(b.a, k.a, m) * sc, e: mixN(b.e, k.e, m), er: mixN(24, 14, m) };
}
function ellPsi(cx, cy, a, b, psi0, psi1, col, w) {   // part of an ellipse by the eccentric anomaly (a pencil's path)
  if (Math.abs(psi1 - psi0) < 1e-3) return;
  const n = Math.ceil(Math.abs(psi1 - psi0) * 40); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath();
  for (let j = 0; j <= n; j++) { const p = psi0 + (psi1 - psi0) * j / n, x = cx + a * Math.cos(p), y = cy - b * Math.sin(p); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
}
function pinDrop(t, t0, x, y) { const u = lin(t, t0, 0.35); if (u <= 0) return; grp(clamp(u * 2), () => pushPin(x, y - 40 * (1 - eo3(u)), 1.2, C.b)); }
function sceneB(t) {
  const lc = LC(), G = ellBC(t), c = G.a * G.e, b = G.a * Math.sqrt(1 - G.e * G.e), FA = [G.cx + c, G.cy], FB = [G.cx - c, G.cy];
  const sheet = fade(t, S('T1') + 0.1, 0.5) * fadeOut(t, cue('b4', 1) + 0.6, 0.8);
  paperSheet(SB.cx + dxB(), SB.cy, 620, 420, sheet);
  // b1: the word; the faint curve of section A
  grp(window01(t, S('b1') + 0.2, cue('b1', 1) + 0.3, 0.5, 0.5), () => ellPsi(G.cx, G.cy, G.a, b, 0, TAU, hx(C.you, '77'), 2));
  grp(fade(t, cue('b1', 0) - 0.15, 0.4) * fadeOut(t, S('b4') - 0.1, 0.5), () => text(T('ellipse'), SB.cx + dxB() - 200, 92, C.text, F.UI(34, 700)));
  // the pencil's path: from the top, counter-clockwise, one lap during b1-b2
  const d0 = cue('b1', 3) + 0.6, d1 = cue('b2', 1) - 0.3, inB3 = t >= S('b3') - 0.2;
  const psi = Math.PI / 2 + TAU * (0.5 - 0.5 * Math.cos(Math.PI * lin(t, d0, d1 - d0))), drawn = t < d0 ? 0 : psi - Math.PI / 2;
  const tool = fade(t, cue('b1', 2) - 0.15, 0.3) * fadeOut(t, S('b4') + 0.1, 0.5);
  if (t >= d0 && !inB3) ellPsi(G.cx, G.cy, G.a, b, Math.PI / 2, psi, C.text, 2.4);
  if ((inB3 || t >= S('b4')) && t < S('T2')) ellPsi(G.cx, G.cy, G.a, b, 0, TAU, mix(C.text, C.ink2, fade(t, cue('b4', 1) + 0.6, 0.8)), 2.4);
  // the pins
  const pinsA = fadeOut(t, cue('b4', 1) + 0.3, 0.5);
  grp(pinsA, () => {
    if (c < 2) { pinDrop(t, cue('b1', 1) - 0.15, G.cx, G.cy); }
    else { pinDrop(t, cue('b1', 1) - 0.15, FB[0], FB[1]); pinDrop(t, cue('b1', 1) + 0.05, FA[0], FA[1]); }
    grp(fade(t, cue('b2', 1) - 0.15, 0.4) * fadeOut(t, cue('b3', 0) - 0.1, 0.4), () => { text(T('focus'), FA[0], FA[1] + 30, C.b, F.UI(20, 700)); text(T('focus'), FB[0], FB[1] + 30, C.b, F.UI(20, 700)); });
    grp(window01(t, cue('b3', 1) - 0.1, cue('b3', 1) + 0.9, 0.3, 0.3), () => text(T('circle'), G.cx, G.cy + 70, C.text, F.UI(26, 700)));
  });
  // the string: slack between the pins, then held tight by the pencil
  const tight = smooth(t, cue('b1', 3) - 0.1, 0.5), Pp = [G.cx + G.a * Math.cos(t < d0 || inB3 ? Math.PI / 2 : psi), G.cy - b * Math.sin(t < d0 || inB3 ? Math.PI / 2 : psi)];
  grp(tool, () => {
    if (tight < 1) grp(1 - tight, () => slackString(FB[0], FB[1] - 2, FA[0], FA[1] - 2, 70, C.text, 2));
    if (tight > 0) {
      const top = [G.cx, G.cy - b], Q = [mixN(G.cx, Pp[0], 1), mixN(top[1] + 60 * (1 - tight), Pp[1], tight)];
      const colA = mix(C.text, C.a, fade(t, S('b2'), 0.5)), colB = mix(C.text, C.c, fade(t, S('b2'), 0.5));
      grp(tight, () => { line(FA[0], FA[1] - 2, Q[0], Q[1], colA, 2.2); line(FB[0], FB[1] - 2, Q[0], Q[1], colB, 2.2); });
      pencil(Q[0], Q[1], -0.75, 1.0);
      // b2: the two lengths, live
      grp(fade(t, S('b2') + 0.2, 0.4), () => {
        const dA = Math.hypot(Q[0] - FA[0], Q[1] - FA[1]) / PXCM, dAs = dA.toFixed(1), dBs = (20 - +dAs).toFixed(1);
        const mA = [(Q[0] + FA[0]) / 2, (Q[1] + FA[1]) / 2], mB = [(Q[0] + FB[0]) / 2, (Q[1] + FB[1]) / 2];
        const out = (m) => { const dx = m[0] - G.cx, dy = m[1] - G.cy, l = Math.hypot(dx, dy) || 1; return [m[0] + dx / l * 18, m[1] + dy / l * 18]; };
        const la = out(mA), lb = out(mB); pad(dAs, la[0], la[1], F.SN(18), C.a); pad(dBs, lb[0], lb[1], F.SN(18), C.c);
        // the sum on the left
        grp(fade(t, cue('b2', 0) - 0.15, 0.4), () => {
          const cw = HE ? 350 : Math.max(350, measure(T('sum of the distances to the pins (cm)'), F.UI(20, 700)) + 44); card(lc - cw / 2, 210, cw, 130, null, 'e0');
          text(T('sum of the distances to the pins (cm)'), lc, 240, C.muted, F.UI(20, 700));
          const f = F.SN(36), parts = [[dAs, C.a], [' + ', C.ink2], [dBs, C.c], [' = ', C.ink2], ['20.0', C.star]];
          let w = 0; parts.forEach((p) => { w += measure(p[0], f); }); let x = lc - w / 2;
          parts.forEach((p) => { text(p[0], x, 294, p[1], f, 'left'); x += measure(p[0], f); });
        });
      });
    }
  });
  // b4: the Earth tries the centre, then a focus; Kepler's first law
  const te = fade(t, S('b4') + 0.2, 0.4);
  if (te > 0) {
    const pc = eio3(lin(t, cue('b4', 0) - 0.75, 0.7)), pf = eio3(lin(t, cue('b4', 1) - 0.75, 0.7));
    const ex = t < cue('b4', 1) - 0.75 ? mixN(520 + dxB(), G.cx, pc) : mixN(G.cx, G.cx + c, pf), ey = t < cue('b4', 1) - 0.75 ? mixN(500, G.cy, pc) : G.cy;
    if (t < S('T2')) grp(te, () => earth(ex, ey, G.er));
    grp(window01(t, cue('b4', 0) + 0.1, cue('b4', 1) - 0.6, 0.2, 0.3), () => crossMark(G.cx + 34, G.cy - 34, 1.5, C.d));
    grp(window01(t, cue('b4', 1) + 0.1, cue('b4', 2) + 0.6, 0.2, 0.4), () => checkMark(G.cx + c + 36, G.cy - 36, 1.5, C.ok));
  }
  grp(window01(t, cue('b4', 2) - 0.15, S('T2') + 0.1, 0.4, 0.4), () => {
    card(lc - 190, 200, 380, 140, null, 'e0');
    text(T("Kepler's first law"), lc, 246, C.text, F.UI(30, 700));
    text(T('the Earth at one of the foci'), lc, 294, C.ink2, F.UI(22, 600));
  });
  // b5: the other focus is empty; a satellite goes around
  grp(window01(t, S('b5') + 0.2, S('T2') + 0.2, 0.4, 0.4), () => {
    const pr = 9 + 5 * bump(t, S('b5') + 0.3, 0.9) + 5 * bump(t, cue('b5', 0) - 0.1, 0.9);
    circle(FB[0], FB[1], pr, C.b, 2, [3, 3]);
    grp(fade(t, cue('b5', 0) - 0.1, 0.4), () => { line(FB[0], FB[1] + 12, FB[0], G.cy + 44, hx(C.text, '77'), 1.3); text(T('nothing here'), FB[0] - (HE ? 0 : 20), G.cy + 62, C.text, F.UI(21, 700), HE ? 'center' : 'left'); });
  });
  grp(window01(t, S('b5') + 0.1, S('T2') + 0.3, 0.4, 0.3), () => {
    const o = orb2(G.cx + c, G.cy, G.a, G.e, 0, 1), P = ellAtM(o, TAU * (t - S('b5') - 0.1) / 6); sat(P[0], P[1], 1);
  });
}
function twoSlots(t, y, a1, a2, lit1, lit2) {     // the two numbers of an ellipse, in reading order: a (size), then e (shape)
  const lc = LC(), items = [['a', T('size'), C.a, a1, lit1], ['e', T('shape'), C.text, a2, lit2]];
  items.forEach(([k, cap, col, a, lit], i) => {
    if (a <= 0) return;
    const x = lc + (i === 0 ? -82 : 82) * SG();
    grp(a, () => {
      ctx.save(); rrect(x - 72, y - 36, 144, 72, 12); ctx.fillStyle = lit > 0 ? rgba(col, 0.08 + 0.1 * lit) : hx(C.panel, 'cc'); ctx.fill();
      ctx.strokeStyle = lit > 0 ? mix(C.muted, col, lit) : hx(C.muted, 'aa'); ctx.lineWidth = lit > 0 ? 2 : 1.4; if (lit <= 0) ctx.setLineDash([5, 5]); ctx.stroke(); ctx.restore();
      if (lit > 0) grp(lit, () => { text(k, x, y - 9, col, 'italic 600 32px "STIX Two Text"'); text(cap, x, y + 21, C.text, F.UI(16, 700)); });
      else text('?', x, y + 2, C.muted, F.UI(30, 700));
    });
  });
}
function sceneC(t) {
  const lc = LC(), G = ellBC(t), o = orb2(G.cx + G.a * G.e, G.cy, G.a, G.e, 0, 1), Cc = ellCentre(o), b = ellB(o), c = G.a * G.e;
  const pic = fadeOut(t, S('c6') - 0.1, 0.5);
  grp(pic, () => {
    // c4: the true circle of radius a, faint, behind
    grp(window01(t, cue('c4', 1) - 0.15, E('c4') + 0.2, 0.4, 0.4), () => circle(Cc[0], Cc[1], G.a, hx(C.ink2, '77'), 1.4, [4, 6]));
    ellStroke(o, C.text, 2.4);
    ellParts(o, {
      centre: fade(t, S('T2') + 0.3, 0.4), axis: smooth(t, cue('c1', 0) - 1.5, 0.8), f2: fade(t, S('T2') + 0.3, 0.4) * (c > 16 ? 1 : 0),
      a: smooth(t, cue('c1', 0) - 0.1, 0.6), c: smooth(t, cue('c2', 1) - 0.1, 0.5) * (c > 6 ? 1 : 0), labels: fade(t, cue('c1', 0) + 0.3, 0.4)
    });
    earth(o.fx, o.fy, G.er);
    grp(window01(t, cue('c1', 0) + 0.3, S('c3') + 0.2, 0.4, 0.4), () => text(T('semi-major axis'), Cc[0] - G.a / 2 + (HE ? 0 : 12), Cc[1] - 58, C.a, F.UI(22, 700)));
    // c3: circle, then long and narrow
    grp(window01(t, cue('c3', 0) - 0.1, cue('c3', 0) + 1.2, 0.2, 0.4), () => text(T('circle'), Cc[0], Cc[1] + 70, C.text, F.UI(26, 700)));
    grp(window01(t, cue('c3', 1) - 0.1, E('c3') + 0.2, 0.3, 0.4), () => text(T('long and narrow'), Cc[0], Cc[1] + b + 34, C.text, F.UI(24, 700)));
    // c4: a tenth of a off the centre; half a percent narrower
    grp(window01(t, cue('c4', 0) - 0.15, S('c5') + 0.1, 0.3, 0.4), () => {
      line(Cc[0], Cc[1] + 6, Cc[0], Cc[1] + 40, hx(C.ink2, 'aa'), 1.2); line(o.fx, o.fy + 6, o.fx, o.fy + 40, hx(C.ink2, 'aa'), 1.2);
      dim(Cc[0], Cc[1] + 34, o.fx, o.fy + 34, smooth(t, cue('c4', 0) - 0.15, 0.4));
      grp(fade(t, cue('c4', 0) + 0.2, 0.3), () => formula2([['/', ['a'], ['10']]], (Cc[0] + o.fx) / 2, Cc[1] + 76, 24, C.text));
    });
    grp(window01(t, cue('c4', 1) - 0.15, S('c5') + 0.1, 0.3, 0.4), () => {
      dim(Cc[0] + 40, Cc[1] - b, Cc[0] + 40, Cc[1] + b, smooth(t, cue('c4', 1) - 0.15, 0.6));
      grp(fade(t, cue('c4', 1) + 0.4, 0.4), () => pad(T('width: 0.5% less'), Cc[0] + 28, Cc[1] - b / 2, F.UI(20, 700), C.text, 'right'));
    });
  });
  // the e slider (c3, c4); a number line, not mirrored
  grp(window01(t, S('c3') + 0.1, S('c5') + 0.2, 0.4, 0.4), () => {
    const x0 = 710 + dxB(), x1 = 1050 + dxB(), y = 556, xe = x0 + (x1 - x0) * G.e;
    line(x0, y, x1, y, C.ink2, 3); line(x0, y, xe, y, C.text, 3);
    [[0, '0'], [0.5, '0.5'], [1, '1']].forEach(([v, s]) => { line(x0 + (x1 - x0) * v, y - 6, x0 + (x1 - x0) * v, y + 6, C.ink2, 2); text(s, x0 + (x1 - x0) * v, y + 22, C.muted, F.SN(16)); });
    dot(xe, y, 9, C.text); text('e = ' + G.e.toFixed(2), xe, y - 26, C.text, F.SN(20));
  });
  // the two numbers of an ellipse (left column)
  const sa = fade(t, S('c1') + 0.4, 0.4) * fadeOut(t, S('c6') - 0.1, 0.5);
  twoSlots(t, 150, sa, sa, fade(t, cue('c1', 0) - 0.1, 0.4) + 0.6 * bump(t, cue('c1', 1) - 0.15, 1.3), fade(t, cue('c2', 0) - 0.1, 0.4));
  grp(fade(t, cue('c2', 0) - 0.1, 0.4) * fadeOut(t, S('c3') - 0.1, 0.4), () => chip(T('eccentricity'), lc + SG() * 82, 216, C.text));
  grp(fade(t, cue('c2', 2) - 0.15, 0.4) * fadeOut(t, S('c5') - 0.1, 0.4), () => formulaCard2(['e', '=', ['/', [['#', C.b, ['c']]], [['#', C.a, ['a']]]]], lc, 320, 48, C.text));
  grp(window01(t, S('c4') + 0.3, S('c5') + 0.1, 0.4, 0.4), () => numChip('e = 0.1', lc, 450, C.text));
  // c5: two sketches, in reading order
  const sk = fadeOut(t, S('c6') - 0.1, 0.5);
  grp(sk * fade(t, cue('c5', 0) - 0.15, 0.4), () => {
    const x = X(870), y = 360; card(x - 105, y - 95, 210, 190, null, 'e0');
    ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2.2; ctx.beginPath();
    for (let k = 0; k <= 80; k++) { const p = TAU * k / 80, cs = Math.cos(p), sn = Math.sin(p), xx = x + 70 * Math.sign(cs) * Math.pow(Math.abs(cs), 0.45), yy = y - 18 - 30 * Math.sign(sn) * Math.pow(Math.abs(sn), 0.45); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.closePath(); ctx.stroke(); ctx.restore();
    text(T('squashed?'), x, y + 52, C.text, F.UI(22, 700));
    grp(fade(t, cue('c5', 0) + 0.4, 0.3), () => crossMark(x + 70, y - 60, 1.4, C.d));
  });
  grp(sk * fade(t, cue('c5', 1) - 0.15, 0.4), () => {
    const x = X(1100), y = 360; card(x - 105, y - 95, 210, 190, null, 'e0');
    const so = orb2(x + 26, y - 18, 58, 0.6, 0, 1), sc = ellCentre(so); ellStroke(so, C.ink2, 2);
    line(sc[0], sc[1], so.fx, so.fy, C.b, 4); dot(so.fx, so.fy, 5, C.a); line(sc[0] - 5, sc[1] - 5, sc[0] + 5, sc[1] + 5, C.text, 1.6); line(sc[0] - 5, sc[1] + 5, sc[0] + 5, sc[1] - 5, C.text, 1.6);
    text(T('focus off-center'), x, y + 52, C.text, F.UI(19, 700));
    grp(fade(t, cue('c5', 1) + 0.4, 0.3), () => checkMark(x + 72, y - 62, 1.4, C.ok));
  });
}

/* ------------------------------------------------------------------ c6 and D · the station, Molniya, perigee and apogee (to scale) */
const KD = 320 / A_MOL, DX = 560 + RA_MOL * KD;     // D: 2a = 640 px; the apogee end at x = 560
function molGeom(t) {        // c6: the small Molniya row (same scale as the station); T3: it grows into the picture of D
  const k6 = 40 / RE, m = eio3(lin(t, S('T3') - 0.1, 1.0));
  return { k: mixN(k6, KD, m), x: mixN(1100, DX, m) + dxD(), y: mixN(440, AY, m) };
}
function sceneD(t) {
  const lc = LC(), g = molGeom(t), o = orb2(g.x, g.y, A_MOL * g.k, E_MOL, 0, 1), Cc = ellCentre(o), b = ellB(o), re = RE * g.k;
  const Pp = ellXY(o, 0), Pa = ellXY(o, Math.PI), inD = t >= S('T3');
  // c6: the station row and the Molniya row
  grp(window01(t, cue('c6', 0) - 0.15, S('T3') + 0.2, 0.4, 0.5), () => {
    const x = 1100 + dxD(), y = 190, r = 40, rs = r * R_ISS / RE, th = TAU * (t - S('c6')) / 3;
    earth(x, y, r); circle(x, y, rs, hx(C.a, 'cc'), 1.4); sat(x + rs * Math.cos(th), y - rs * Math.sin(th), 1);
    text(T('space station'), lc, y - 18, C.text, F.UI(28, 700)); text(T('less than 0.001'), lc, y + 22, C.ink2, F.SN(24));
  });
  const ma = fade(t, cue('c6', 1) - 0.15, 0.4) * fadeOut(t, S('T4'), 0.5);
  if (ma <= 0) return;
  grp(ma, () => {
    grp(fadeOut(t, S('T3') - 0.1, 0.4), () => { text(T('Molniya'), lc, g.y - 18, C.text, F.UI(28, 700)); text('0.74', lc, g.y + 22, C.ink2, F.SN(24)); });
    // d1: the major axis and its two ends
    grp(fade(t, S('d1') + 0.5, 0.4), () => partLine(Pa[0], Pa[1], Pp[0], Pp[1], smooth(t, S('d1') + 0.5, 1.0), hx(C.ink2, '99'), 1.4, [5, 5]));
    ellStroke(o, C.text, 2.4);
    // d3: the parts inside the Earth (under the Earth's disc they would not show: drawn after it)
    earth(o.fx, o.fy, re);
    grp(window01(t, S('d1') + 1.4, cue('d1', 1) + 0.2, 0.3, 0.3), () => { circle(Pp[0], Pp[1], 9 + 3 * bump(t, S('d1') + 1.4, 0.8), C.text, 1.8); circle(Pa[0], Pa[1], 9 + 3 * bump(t, S('d1') + 1.6, 0.8), C.text, 1.8); });
    // d2: arrows from the Earth's centre to both ends
    const inner = smooth(t, cue('d3', 1) - 0.1, 0.6);
    const arr = (P, col, p) => {
      const dx = P[0] - o.fx, dl = Math.abs(dx), sx = Math.sign(dx), xs = o.fx + sx * re;
      if (p <= 0) return;
      const xe = o.fx + dx * p; line(o.fx, o.fy, sx * (xe - xs) > 0 ? xs : xe, o.fy, mix(col, C.muted, inner), 3.5);
      if (sx * (xe - xs) > 0) arrow(xs, o.fy, xe, o.fy, col, 3.5);
      void dl;
    };
    arr(Pp, C.d, smooth(t, S('d2') + 0.2, 0.5)); arr(Pa, C.e, smooth(t, S('d2') + 0.5, 0.8));
    grp(fade(t, S('d2') + 0.2, 0.3), () => dot(o.fx, o.fy, 4, C.text));
    // the perigee and the apogee
    grp(fade(t, cue('d1', 0) - 0.15, 0.3), () => { dot(Pp[0], Pp[1], 7, C.d); text(T('perigee'), Pp[0] + (HE ? 22 : 34), Pp[1] - 62, C.d, F.UI(22, 700)); line(Pp[0] + 4, Pp[1] - 8, Pp[0] + 18, Pp[1] - 46, hx(C.d, 'aa'), 1.3); });
    grp(fade(t, cue('d1', 1) - 0.15, 0.3), () => { dot(Pa[0], Pa[1], 7, C.e); text(T('apogee'), Pa[0] + (HE ? -14 : 14), Pa[1] + 44, C.e, F.UI(22, 700), HE ? 'right' : 'left'); });
    // d3 (2): the heights are the parts outside the Earth
    grp(fade(t, cue('d3', 1) + 1.2, 0.4) * fadeOut(t, S('d5') - 0.1, 0.4), () => {
      const xs = o.fx - re; line(xs, o.fy - 10, xs, o.fy + 10, C.e, 2);
      grp(fade(t, cue('d4', 1) - 0.15, 0.4), () => pad(fmtU(39880, 0, 'km'), (xs + Pa[0]) / 2, o.fy - 26, F.SN(24), C.e));
      grp(1 - fade(t, cue('d4', 1) - 0.15, 0.4), () => text(T('height'), (xs + Pa[0]) / 2, o.fy - 22, C.e, F.UI(20, 700)));
    });
    // the satellite (true timing, through the perigee at "הפריגיאה")
    if (inD) grp(fade(t, S('d1') + 0.3, 0.4) * fadeOut(t, S('d3') - 0.2, 0.4), () => { const P = ellAtM(o, TAU * (t - cue('d1', 0)) / 8); sat(P[0], P[1], 1); });
    // d1: the near end comes first
    grp(window01(t, cue('d1', 0) - 2.4, cue('d1', 0) + 0.3, 0.3, 0.3), () => circle(Pp[0], Pp[1], 14 + 8 * bump(t, cue('d1', 0) - 2.4, 1.0), C.text, 2));
  });
  // d2: a is the average of the two distances (left column)
  grp(window01(t, S('d2') + 0.4, S('d3') + 0.5, 0.4, 0.4), () => {
    text(T('a = the average of the two'), lc, 190, C.text, F.UI(26, 700));
    grp(fade(t, cue('d2', 0) - 0.15, 0.4), () => {
      const w = HE ? 420 : 360, x0 = lc - w / 2, wp = w * RP_MOL / (RP_MOL + RA_MOL), y = 250, sg = SG();
      ctx.save(); ctx.fillStyle = C.e; ctx.fillRect(HE ? x0 : x0 + wp, y - 8, w - wp, 16); ctx.fillStyle = C.d; ctx.fillRect(HE ? x0 + w - wp : x0, y - 8, wp, 16); ctx.restore();
      const p = smooth(t, cue('d2', 0) + 0.4, 0.6);
      line(lc, y - 20, lc, y + 20 + 40 * p, C.text, 1.6, [4, 4]);
      ctx.save(); ctx.fillStyle = C.a; ctx.fillRect(HE ? lc : lc - w / 2 * p, y + 34, w / 2 * p, 12); ctx.restore();
      grp(fade(t, cue('d2', 0) + 0.9, 0.3), () => { vlabel('a', lc - sg * w / 4, y + 66, C.a, 28); text(T('half of the sum'), lc + sg * w / 4, y + 42, C.ink2, F.UI(18, 700)); });
    });
  });
  // d3-d4: a magnifier on the Earth: the distances start at the centre; 6,371 km inside; 500 km outside
  const la = window01(t, cue('d3', 0) - 0.15, S('d5') + 0.2, 0.4, 0.4);
  if (la > 0) {
    const Lx = lc, Ly = 360, Lr = 150, z = 1.75, W0 = [o.fx + 10, o.fy];
    lens(Lx, Ly, Lr, la, () => {
      ctx.translate(Lx, Ly); ctx.scale(z, z); ctx.translate(-W0[0], -W0[1]);
      earth(o.fx, o.fy, re);
      const inner = smooth(t, cue('d3', 1) - 0.1, 0.6), xsP = o.fx + re, xsA = o.fx - re;
      line(o.fx, o.fy, xsP, o.fy, mix(C.d, C.muted, inner), 3.5 / z * 1.4); arrow(xsP, o.fy, Pp[0], Pp[1], C.d, 2.2);
      line(o.fx, o.fy, xsA, o.fy, mix(C.e, C.muted, inner), 3.5 / z * 1.4); line(xsA, o.fy, xsA - 60, o.fy, C.e, 3.5 / z * 1.4);
      dot(o.fx, o.fy, 3.2, C.text); dot(Pp[0], Pp[1], 4, C.d);
      grp(fade(t, cue('d3', 1) - 0.1, 0.4), () => { pad(fmtU(6371, 0, 'km'), o.fx - re / 2, o.fy + 16, F.SN(12), C.text); });
      grp(fade(t, cue('d4', 0) - 0.15, 0.4), () => { line(Pp[0] - 2, o.fy - 5, Pp[0] - 14, o.fy - 22, C.d, 1); pad(fmtU(500, 0, 'km'), Pp[0] - 24, o.fy - 30, F.SN(12), C.d); });
    });
    grp(la, () => text(T(cue('d3', 1) - 0.1 <= t ? "the Earth's radius" : "from the Earth's center"), Lx, Ly + Lr + 34, C.ink2, F.UI(20, 700)));
  }
  // d5: one height is not enough; two numbers are
  grp(fade(t, S('d5') + 0.3, 0.4) * fadeOut(t, S('T4'), 0.4), () => {
    chip(T('height = ?'), lc, 200, C.text);
    grp(fade(t, S('d5') + 1.6, 0.3), () => line(lc - 70, 200, lc + 70, 200, C.d, 3));
    const sl = (y, s, col, t0) => { const f = fade(t, t0, 0.4); ctx.save(); rrect(lc - 140, y - 30, 280, 60, 30); ctx.fillStyle = rgba(col, 0.06 * f); ctx.fill(); ctx.strokeStyle = f > 0 ? col : hx(C.muted, 'aa'); ctx.lineWidth = 1.6; if (f <= 0) ctx.setLineDash([5, 5]); ctx.stroke(); ctx.restore(); grp(f, () => text(s, lc, y + 1, col, F.SN(28))); };
    grp(fade(t, cue('d5', 0) - 0.15, 0.4), () => { sl(300, 'a = ' + fmtU(26561, 0, 'km'), C.a, cue('d5', 1) - 0.15); sl(390, 'e = 0.74', C.text, cue('d5', 1) + 0.9); });
  });
  // d5 (2): a on the picture
  grp(fade(t, cue('d5', 1) - 0.15, 0.4) * fadeOut(t, S('T4'), 0.4), () => { partLine(Cc[0], Cc[1], Pa[0], Pa[1], smooth(t, cue('d5', 1) - 0.15, 0.6), C.a, 5); vlabel('a', (Cc[0] + Pa[0]) / 2, Cc[1] - 26, C.a, 30); });
}

/* ------------------------------------------------------------------ E · three takeaways, next topic */
function sceneE(t) {
  const mx = X(1110);
  const items = [
    (x, y) => {
      itemTextFit('A change of speed at one point changes the opposite side', x, y - 18, C.text, 30, 700);
      itemTextFit('and the orbit stays closed: an ellipse', x, y + 26, C.ink2, 24, 700);
      const cx = mx + 26, r = 30, ee = 0.38 * (0.5 - 0.5 * Math.cos(TAU * (t - S('e2')) / 4)), aa = r / (1 - ee);
      circle(cx, y, r, hx(C.a, 'aa'), 1.4, [4, 4]); earth(cx, y, 12);
      ellStroke(orb2(cx, y, aa, ee, 0, 1), C.you, 2.2); arrow(cx + r, y - 4, cx + r, y - 38, C.b, 3); sat(cx + r, y, 1);
    },
    (x, y) => {
      itemTextFit('The Earth is at a focus, not at the center', x, y - 18, C.text, 30, 700);
      itemTextFit("Kepler's first law", x, y + 26, C.ink2, 24, 700);
      const o = orb2(mx + 36, y, 62, 0.6, 0, 1), cc = ellCentre(o); ellStroke(o, C.text, 2); earth(o.fx, o.fy, 10);
      crossMark(cc[0], cc[1], 0.8, C.d); const P = ellAtM(o, TAU * (t - S('e3')) / 4); sat(P[0], P[1], 1);
    },
    (x, y) => {
      itemTextFit('Semi-major axis: the size. Eccentricity: the shape', x, y - 18, C.text, 30, 700);
      itemTextFit('Perigee: the nearest point. Apogee: the farthest', x, y + 26, C.ink2, 24, 700);
      const o = orb2(mx + 36, y, 62, 0.6, 0, 1), cc = ellCentre(o), Pp = ellXY(o, 0), Pa = ellXY(o, Math.PI); ellStroke(o, C.text, 2);
      line(cc[0], cc[1] + 1, Pa[0], Pa[1] + 1, C.a, 4); line(cc[0], cc[1] - 1, o.fx, o.fy - 1, C.b, 4); earth(o.fx, o.fy, 9);
      dot(Pp[0], Pp[1], 6, C.d); dot(Pa[0], Pa[1], 6, C.e);
    }
  ];
  takeaways(t, S('e1'), S('e5') + 0.2, items, [S('e2'), S('e3'), S('e4')]);
  // the question that leads to topic 2
  grp(fade(t, S('e5') + 0.35, 0.6), () => {
    const o = orb2(640 + 0.6 * 200, 270, 200, 0.6, 0, 1), cc = ellCentre(o), Pp = ellXY(o, 0), Pa = ellXY(o, Math.PI);
    ellStroke(o, C.text, 2.4, null, 0, TAU * smooth(t, S('e5') + 0.35, 1.2)); earth(o.fx, o.fy, 20);
    void cc;
    const P = ellXY(o, 1.9); grp(fade(t, S('e5') + 1.5, 0.4), () => sat(P[0], P[1], 1));
    grp(fade(t, cue('e5', 0) - 0.15, 0.4), () => { text(T('fast?'), Pp[0] + 6, Pp[1] - 48, C.d, F.UI(28, 700)); dot(Pp[0], Pp[1], 5, C.d); });
    grp(fade(t, cue('e5', 0) + 0.45, 0.4), () => { text(T('slow?'), Pa[0] - 10, Pa[1] - 48, C.e, F.UI(28, 700)); dot(Pa[0], Pa[1], 5, C.e); });
    nextUp(t, cue('e5', 1), 'NEXT TOPIC', "Kepler's laws", 486);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    warmFonts();
    TAGS.push([S('a1') + 0.2, S('a6') - 0.45, ['distances to scale']]);
    TAGS.push([S('a6') - 0.3, S('T1') + 0.2, ['heights exaggerated']]);
    TAGS.push([cue('b4', 0) - 0.6, S('c6') - 0.1, ['not to scale']]);
    TAGS.push([S('c6') + 0.2, S('T4'), ['distances to scale']]);
    TAGS.push([S('e5') + 0.4, DUR, ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) topicTitle2(t, 0.3, S('a1') - 0.1, 'CHAPTER 2 · TOPIC 1 · SUMMARY', 'The ellipse: the shape of the orbit',
      "What happens to an orbit when the speed isn't exactly the circular speed?", S('s1') + 0.3, titleMotif);
    if (t >= S('a1') - 0.3 && t < S('T1') + 0.6) grp(fade(t, S('a1') - 0.3, 0.4) * fadeOut(t, S('T1'), 0.5), () => sceneA(t));
    if (t >= S('T1') && t < S('T2') + 1.0) sceneB(t);
    if (t >= S('T2') && t < S('T3') + 0.6) sceneC(t);
    if (t >= S('c6') - 0.3 && t < S('T4') + 0.6) sceneD(t);
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => sceneE(t));
  }
});
window.VIDEO = VIDEO;
