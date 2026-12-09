/* Chapter 2 videos ("גאומטריית מסלולים"): the shared kit, loaded after core.js and ch01_kit.js and before a video's scene file
   (ch02_opening.js, ch02_t1.js ...). Classic script: the scene file sees everything declared here. Storyboard and colours:
   courses/apollo/chapters/02-orbital-elements/videos/plan.md (sections 2 and 3). Maths and geometry follow the chapter's sims
   (courses/apollo/chapters/02-orbital-elements/sims/topic-0N.js), so that the numbers on screen are the chapter's numbers.
   Nothing here edits core.js or ch01_kit.js; new helpers only. Angles are radians unless a name ends in Deg.

   CONSTANTS AND KEPLER MATHS (km, s; RE and H_ISS come from ch01_kit.js)
     MU, R_ISS (6,791 km), V_ISS (7.66 km/s), T_SID, H_ATM (120 km), RP_MOL / RA_MOL / A_MOL / E_MOL (Molniya 500 x 39,880 km)
     kepE(M, e) -> E · nuOfE(E, e) -> ν in [0, 2π) · eOfNu(ν, e) · mOfNu(ν, e) -> M in [0, 2π) · nuOfM(M, e) (any M, continuous)
     rOf(a, e, ν) · periodS(a) (s) · speedAt(r, a) (vis-viva, km/s) · orbitFromBurn(h, v) -> {a, e, rp, ra, other, up, T}
     (a horizontal speed v at height h: the burn point stays, the other side is at `other` km from the centre)
     periodMin(n) (n revs a day -> minutes) · aOfN(n) (km) · fmtN(v, d) ('26,561' / '7.66') · rollNum(t, t0, d, v0, v1, dec)
     mAnchors(t, pts): a mean anomaly (or any angle) that runs piecewise-linearly through [[t, M], ...], extrapolated at the ends:
     use it to make a satellite reach the perigee or the apogee exactly at a cue while it keeps the true (Kepler) timing.
   THE 2D ELLIPSE (screen pixels; the Earth sits at the focus; perigee direction `rot` counter-clockwise from +x; dir +1 = CCW)
     orb2(fx, fy, a, e, rot, dir) -> o · ellXY(o, ν) -> [x, y] · ellAtM(o, M) -> [x, y] (true timing) · ellCentre(o) · ellFocus2(o)
     ellB(o) · ellTan(o, ν) -> unit direction of motion · ellPath(o, ν0, ν1) (path only) · ellStroke(o, col, w, dash, ν0, ν1)
     ellSector(o, M0, M1, fill, stroke): the slice swept from the focus between two mean anomalies (equal ΔM = equal time)
     ellParts(o, s): labelled parts, each entry an alpha or a progress 0..1: s.axis (major axis), s.centre (cross), s.f2 (empty focus
     ring), s.a (semi-major axis, centre -> apogee end, C.a), s.c (centre -> Earth's focus, C.b), s.b (semi-minor, C.c), s.labels
   THE 3D SCENE (Earth radii; the equator is the xy-plane, north +z, +x the vernal equinox; orthographic, as api.project of the sims)
     view3(cx, cy, scale, yawDeg, pitchDeg) · proj3(p, v) -> {x, y, d} (d > 0: farther than the Earth's centre)
     pos3(r, i, Om, u) (u from the ascending node) · ringPts(r, i, Om, n) · orbPts(a, e, i, Om, w, n) · planeArc(r, i, Om, u0, u1, n)
     arcPts(r, a0, a1, n) (in the equator) · linePts(p, q, n) · ellCentre3(a, e, i, Om, w) · planeAxes(i, Om, w) -> {U, V} (in-plane)
     Every 3D drawer takes `back`: draw the scene twice, back = true first (dimmer), then earth3, then back = false.
     line3(v, pts, back, col, w, dash) · disc3(v, i, Om, rIn, rOut, back, fill) · arrow3(v, p, q, back, col, w, dash)
     dot3(v, p, back, r, col, hollow) · earth3(v, R, rot, mark) (opaque ball, turning meridians, marked meridian = Greenwich, C.d)
     incArc3(v, i, Om, rNode, rho, back, col, w, p) (the inclination i at the ascending node, between the equator and the orbit)
     label3(v, p, s, col, font, push, dy) (a label pushed away from the Earth's centre on the screen)
     stars3(v, R, a, mark) (fixed stars; mark: the vernal-equinox star on +x) · vernal3(v, r0, r1, back, col, a) (the arrow to it)
     quad3(v, pts, fill, stroke, w) · sheetPts(c, U, V, hw, hh) -> 4 corners · spinArrow3(v, r, lon0, span, col, w) (east, front)
   THE SIX-SLOT STRIP AND THE LINE OF DIGITS
     SIX: [{k: 'a', cap: 'size'} ...] in the chapter's order (a, e, i, Ω, ω, ν), caps in English (DICT gives the Hebrew); slotCol(k)
     sixSlots(t, cx, y, st, opt) -> boxes: six chips in reading order (from the right), in pairs. st[k] = {s: 'empty' | 'lit' |
     'locked' | 'run', p: pulse 0..1, a: alpha}; opt = {w, h, gap, pairGap, letters (bool), caps (array or bool), a}
     LINE6 (the NOAA 14 line), CAP6 (the capstone line), lineCols() (element colour of each group, as sim t5-tle)
     digitLine(cx, y, cw, o) -> group boxes: six groups of digits, left to right, never mirrored; o = {groups, typed (characters,
     may be fractional), cols (per group, null = C.text), ga (per-group alpha), size, weight, cursor (alpha), noise (0..1 flicker), t}
     groupBrackets(boxes, ps, cols, dy) (thin brackets under the groups, ps = per-group progress)
   THE TLE CARD (69 columns, never mirrored; spans and colours of FIELDS in sims/topic-05.js)
     TLE2 (the two lines), TLE_F (fields: {id, he, col, spans}), tleLayout(cx, y, w) -> L {cw, rowH, x0, y0, cell(line, i), rect(span)}
     tleCard(L, o): o = {a, lineA: [a0, a1], typed: [n0, n1], cols: {fieldId: colour}, dim: 0..1 (unnamed fields), ruler (alpha),
     card (alpha), nums (line numbers glow)} · tleBox(L, id, col, a) · tleName(L, id, s, col, a, dy)
   FORMULAS WITH COLOURS (the ch01 renderer, plus colour nodes and the operators ∝ ÷)
     formula2(items, x, y, sz, col, align) · formulaCard2(items, x, y, sz, col, a): as formula / formulaCard of ch01_kit.js, and an
     item ['#', colour, [items]] sets the colour of its part (e = c/a with c orange and a blue)
   CARDS
     topicTitle2(t, t0, t1, kick, title, sub, tSub, motif): topicTitle of ch01_kit.js with the question line fading in at tSub and an
     optional motif(t, a) drawn under it (something keeps moving while the title holds)
   SMALL PROPS (2D)
     pushPin(x, y, s, col) · slackString(x1, y1, x2, y2, sag, col, w) · pencil(x, y, ang, s) (tip at x, y) · paperSheet(cx, cy, w, h, a)
     tableTop(y, a) · clockFace(x, y, r, ang, col, ticks) · stopwatch(x, y, r, frac, col, run) · dayBar(x, y, w, h, n, fill, col, a)
     periodBar(x, y, w, h, frac, col, a) · calLeaf(x, y, w, h, s, flip, col) · lockIcon(x, y, s, col, open)
     lens(x, y, r, a, draw) (a magnifier: draw() runs clipped to the glass) · radarDish(x, y, ang, s) · telescope(x, y, ang, s)
     capsule(x, y, ang, s) · doorIcon(x, y, s, ang) (revolving door from above) · predRing(x, y, a) (the prediction, C.d)
     axes2(box, xr, yr, xt, yt, xTitle, yTitle) -> {X, Y} · curve2(g, f, x0, x1, col, w, p) · maskIcon(x, y, s) · flagIcon(x, y, s, col)
     flameDir(x, y, ang, s) (core flame, its tip along the canvas angle ang) · spiralPts(cx, cy, r0, r1, th0, turns, n)
     dashedFrame(x, y, w, h, col, a) · bubble(x, y, w, h, tailX, tailY, col, a) (speech bubble) · warmFonts() (call in init)
     itemTextFit(s, x, y, col, size, maxW): itemText of ch01_kit.js with the font made smaller (down to 18) to fit maxW
   ENGLISH AND HEBREW (the timeline's lang picks the words; core.js sets HE in init, so nothing here reads HE at load time)
     Every string the kit draws goes through T(): SIX caps, TLE_F names (field en; he kept), topicTitle2, calLeaf, axes2 titles,
     label3, the caps given to sixSlots. Callers may pass English (a DICT key) or Hebrew (passed through unchanged).
     The kit's DICT keys (below) belong to the kit: a scene file must not give one of them another Hebrew text.
     fmtU(v, d, unit) -> '7.66 km/s' / '7.66 ק״מ/ש׳' (units: km, km/s, min, h, °) · unitW(unit) -> the unit word alone
*/
'use strict';
Object.assign(DICT, {
  'size': 'גודל', 'shape': 'צורה', 'tilt': 'נטייה', 'direction': 'כיוון', 'where the ellipse points': 'לאן האליפסה פונה', 'where the satellite is': 'איפה הלוויין',
  'catalog number': 'מספר קטלוגי', 'classification': 'סיווג', 'international designator': 'מזהה בין-לאומי', 'epoch': 'זמן הייחוס',
  'rate of change of n': 'קצב השינוי של n', 'drag term': 'מקדם הגרר', 'element set number': 'מספר הסט', 'inclination': 'אינקלינציה',
  'eccentricity': 'אקסצנטריות', 'argument of perigee': 'ארגומנט הפריגיאה', 'mean anomaly': 'אנומליה ממוצעת', 'mean motion': 'תנועה ממוצעת',
  'revolution number': 'מספר ההקפה', 'checksum': 'ספרת ביקורת'
});
const UNIT_HE = { 'km': 'ק״מ', 'km/s': 'ק״מ/ש׳', 'min': 'דקות', 'h': 'שעות', '°': '°' };
function unitW(u) { return HE && UNIT_HE[u] ? UNIT_HE[u] : u; }
function fmtU(v, d, u) { return fmtN(v, d) + (u === '°' ? '°' : ' ' + unitW(u)); }
const MU = 398600.4418, R_ISS = RE + H_ISS, V_ISS = Math.sqrt(MU / (RE + H_ISS)), T_SID = 86164.0905, H_ATM = 120;
const RP_MOL = RE + 500, RA_MOL = RE + 39880, A_MOL = (RP_MOL + RA_MOL) / 2, E_MOL = (RA_MOL - RP_MOL) / (RA_MOL + RP_MOL);
const TAU = 2 * Math.PI;

/* ------------------------------------------------------------------ Kepler maths (as the chapter's sims) */
function kepE(M, e) {                          // Kepler's equation M = E − e sin E, Newton's method; M any real, E in [0, 2π)
  M = M % TAU; if (M < 0) M += TAU;
  let E1 = e < 0.8 ? M : Math.PI;
  for (let i = 0; i < 40; i++) { const d = (E1 - e * Math.sin(E1) - M) / (1 - e * Math.cos(E1)); E1 -= d; if (Math.abs(d) < 1e-10) break; }
  return E1;
}
function nuOfE(E1, e) { const nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E1 / 2), Math.sqrt(1 - e) * Math.cos(E1 / 2)); return nu < 0 ? nu + TAU : nu; }
function eOfNu(nu, e) { return 2 * Math.atan2(Math.sqrt(1 - e) * Math.sin(nu / 2), Math.sqrt(1 + e) * Math.cos(nu / 2)); }
function mOfNu(nu, e) { const E1 = eOfNu(nu, e), M = E1 - e * Math.sin(E1); return M < 0 ? M + TAU : M; }
function nuOfM(M, e) { const k = Math.floor(M / TAU); return k * TAU + nuOfE(kepE(M - k * TAU, e), e); }   // continuous in M (laps add 2π)
function rOf(a, e, nu) { return a * (1 - e * e) / (1 + e * Math.cos(nu)); }
function periodS(a) { return TAU * Math.sqrt(a * a * a / MU); }
function speedAt(r, a) { return Math.sqrt(MU * (2 / r - 1 / a)); }
function orbitFromBurn(h, v) {                 // a horizontal speed v (km/s) at height h (km): the burn point is one apsis
  const r0 = RE + h, a = 1 / (2 / r0 - v * v / MU), other = 2 * a - r0, rp = Math.min(r0, other), ra = Math.max(r0, other);
  return { a: a, e: (ra - rp) / (ra + rp), rp: rp, ra: ra, other: other, up: other >= r0, T: periodS(a), r0: r0 };
}
function periodMin(n) { return 1440 / n; }
function aOfN(n) { return Math.pow(MU * Math.pow(periodMin(n) * 60 / TAU, 2), 1 / 3); }
function fmtN(v, d) { return (+v).toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
function rollNum(t, t0, d, v0, v1, dec) { return fmtN(mixN(v0, v1, eio3(lin(t, t0, d))), dec); }
function mAnchors(t, pts) {
  if (t <= pts[0][0]) { const r = (pts[1][1] - pts[0][1]) / (pts[1][0] - pts[0][0]); return pts[0][1] + r * (t - pts[0][0]); }
  for (let k = 1; k < pts.length; k++) if (t <= pts[k][0]) return mixN(pts[k - 1][1], pts[k][1], (t - pts[k - 1][0]) / (pts[k][0] - pts[k - 1][0]));
  const n = pts.length, r = (pts[n - 1][1] - pts[n - 2][1]) / (pts[n - 1][0] - pts[n - 2][0]);
  return pts[n - 1][1] + r * (t - pts[n - 1][0]);
}

/* ------------------------------------------------------------------ the 2D ellipse */
function orb2(fx, fy, a, e, rot, dir) { return { fx: fx, fy: fy, a: a, e: e, rot: rot || 0, dir: dir || 1 }; }
function ellXY(o, nu) { const r = rOf(o.a, o.e, nu), th = o.rot + o.dir * nu; return [o.fx + r * Math.cos(th), o.fy - r * Math.sin(th)]; }
function ellAtM(o, M) { return ellXY(o, nuOfE(kepE(M, o.e), o.e)); }
function ellB(o) { return o.a * Math.sqrt(1 - o.e * o.e); }
function ellCentre(o) { const c = o.a * o.e; return [o.fx - c * Math.cos(o.rot), o.fy + c * Math.sin(o.rot)]; }
function ellFocus2(o) { const c = 2 * o.a * o.e; return [o.fx - c * Math.cos(o.rot), o.fy + c * Math.sin(o.rot)]; }
function ellTan(o, nu) {
  const p = o.a * (1 - o.e * o.e), r = rOf(o.a, o.e, nu), dr = r * r * o.e * Math.sin(nu) / p, th = o.rot + o.dir * nu;
  const dx = dr * Math.cos(th) - r * Math.sin(th) * o.dir, dy = dr * Math.sin(th) + r * Math.cos(th) * o.dir, l = Math.hypot(dx, dy) || 1;
  return [dx / l, -dy / l];
}
function ellPath(o, nu0, nu1, n) {
  nu0 = nu0 === undefined ? 0 : nu0; nu1 = nu1 === undefined ? TAU : nu1; n = n || Math.max(24, Math.ceil(Math.abs(nu1 - nu0) * 40));
  ctx.beginPath();
  for (let k = 0; k <= n; k++) { const P = ellXY(o, nu0 + (nu1 - nu0) * k / n); k ? ctx.lineTo(P[0], P[1]) : ctx.moveTo(P[0], P[1]); }
}
function ellStroke(o, col, w, dash, nu0, nu1) {
  if (nu1 !== undefined && Math.abs(nu1 - (nu0 || 0)) < 1e-4) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
  ellPath(o, nu0, nu1); ctx.stroke(); ctx.restore();
}
function ellSector(o, M0, M1, fill, stroke) {
  let E0 = kepE(M0, o.e), E1 = kepE(M1, o.e); if (E1 <= E0) E1 += TAU;
  ctx.save(); ctx.beginPath(); ctx.moveTo(o.fx, o.fy);
  for (let j = 0; j <= 36; j++) { const Ej = E0 + (E1 - E0) * j / 36, P = ellXY(o, nuOfE(Ej % TAU, o.e)); ctx.lineTo(P[0], P[1]); }
  ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
  ctx.restore();
}
function ellParts(o, s) {        // see the header; the a segment runs from the centre to the apogee end, c from the centre to the Earth
  const Cc = ellCentre(o), ux = Math.cos(o.rot), uy = -Math.sin(o.rot), b = ellB(o), c = o.a * o.e, vx = -uy, vy = ux;
  const A0 = [Cc[0] - ux * o.a, Cc[1] - uy * o.a], A1 = [Cc[0] + ux * o.a, Cc[1] + uy * o.a];
  if (s.axis > 0) { const p = clamp(s.axis);
    line(Cc[0], Cc[1], Cc[0] + (A1[0] - Cc[0]) * p, Cc[1] + (A1[1] - Cc[1]) * p, hx(C.ink2, '77'), 1.3, [5, 5]);
    line(Cc[0], Cc[1], Cc[0] + (A0[0] - Cc[0]) * p, Cc[1] + (A0[1] - Cc[1]) * p, hx(C.ink2, '77'), 1.3, [5, 5]); }
  if (s.b > 0) partLine(Cc[0], Cc[1], Cc[0] - vx * b, Cc[1] - vy * b, s.b, C.c, 4);
  if (s.a > 0) partLine(Cc[0], Cc[1], A0[0], A0[1], s.a, C.a, 5);
  if (s.c > 0) partLine(Cc[0], Cc[1], o.fx, o.fy, s.c, C.b, 5);
  if (s.f2 > 0) grp(s.f2, () => { const F2 = ellFocus2(o); circle(F2[0], F2[1], 7, C.b, 2, [3, 3]); });
  if (s.centre > 0) grp(s.centre, () => { line(Cc[0] - 7, Cc[1] - 7, Cc[0] + 7, Cc[1] + 7, C.text, 2); line(Cc[0] - 7, Cc[1] + 7, Cc[0] + 7, Cc[1] - 7, C.text, 2); });
  if (s.labels > 0) grp(s.labels, () => {
    if (s.a > 0.6) vlabel('a', (Cc[0] + A0[0]) / 2 - vx * 22, (Cc[1] + A0[1]) / 2 - vy * 22, C.a, 30);
    if (s.c > 0.6 && c > 18) vlabel('c', (Cc[0] + o.fx) / 2 + vx * 22, (Cc[1] + o.fy) / 2 + vy * 22, C.b, 30);
    if (s.b > 0.6 && b > 30) vlabel('b', Cc[0] - vx * b / 2 + ux * 18, Cc[1] - vy * b / 2 + uy * 18, C.c, 30);
  });
}

/* ------------------------------------------------------------------ the 3D scene (as sims/topic-03.js and topic-04.js) */
function view3(cx, cy, scale, yawDeg, pitchDeg) { return { cx: cx, cy: cy, scale: scale, yaw: yawDeg * D2R, pitch: pitchDeg * D2R }; }
function proj3(p, v) {
  const cy = Math.cos(v.yaw), sy = Math.sin(v.yaw), cp = Math.cos(v.pitch), sp = Math.sin(v.pitch);
  const x = p[0] * cy - p[1] * sy, y = p[0] * sy + p[1] * cy, z = p[2];
  return { x: v.cx + v.scale * x, y: v.cy - v.scale * (y * sp + z * cp), d: y * cp - z * sp };
}
function pos3(r, i, Om, u) {
  const cu = Math.cos(u), su = Math.sin(u), ci = Math.cos(i), si = Math.sin(i), cO = Math.cos(Om), sO = Math.sin(Om);
  return [r * (cO * cu - sO * su * ci), r * (sO * cu + cO * su * ci), r * su * si];
}
function ringPts(r, i, Om, n) { const p = []; for (let k = 0; k <= n; k++) p.push(pos3(r, i, Om, TAU * k / n)); return p; }
function orbPts(a, e, i, Om, w, n) { const p = []; for (let k = 0; k <= n; k++) { const nu = TAU * k / n; p.push(pos3(rOf(a, e, nu), i, Om, w + nu)); } return p; }
function planeArc(r, i, Om, u0, u1, n) { const p = []; n = n || 60; for (let k = 0; k <= n; k++) p.push(pos3(r, i, Om, u0 + (u1 - u0) * k / n)); return p; }
function arcPts(r, a0, a1, n) { const p = []; n = n || 60; for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * k / n; p.push([r * Math.cos(a), r * Math.sin(a), 0]); } return p; }
function linePts(p, q, n) { const o = []; n = n || 30; for (let k = 0; k <= n; k++) { const u = k / n; o.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u]); } return o; }
function ellCentre3(a, e, i, Om, w) { return pos3(a * e, i, Om, w + Math.PI); }
function planeAxes(i, Om, w) { return { U: pos3(1, i, Om, w || 0), V: pos3(1, i, Om, (w || 0) + Math.PI / 2) }; }
function line3(v, pts, back, col, w, dash) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); let on = false, pq = null;
  const cut = (a, b) => { const f = a.d / (a.d - b.d); return [a.x + (b.x - a.x) * f, a.y + (b.y - a.y) * f]; };   // where d = 0
  for (let k = 0; k < pts.length; k++) {      // a segment that crosses d = 0 is split there, so the two passes meet without a gap
    const q = proj3(pts[k], v);
    if ((q.d > 0) === back) {
      if (on) ctx.lineTo(q.x, q.y); else if (pq) { const c = cut(pq, q); ctx.moveTo(c[0], c[1]); ctx.lineTo(q.x, q.y); } else ctx.moveTo(q.x, q.y);
      on = true;
    } else { if (on) { const c = cut(pq, q); ctx.lineTo(c[0], c[1]); } on = false; }
    pq = q;
  }
  ctx.stroke(); ctx.restore();
}
function disc3(v, i, Om, rIn, rOut, back, fill) {
  const A = proj3(pos3(1, i, Om, 0), v).d, B = proj3(pos3(1, i, Om, Math.PI / 2), v).d, phi = Math.atan2(B, A);
  const u0 = back ? phi - Math.PI / 2 : phi + Math.PI / 2, n = 48;
  ctx.save(); ctx.fillStyle = fill; ctx.beginPath();
  for (let k = 0; k <= n; k++) { const q = proj3(pos3(rOut, i, Om, u0 + Math.PI * k / n), v); k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }
  for (let k = n; k >= 0; k--) { const q = proj3(pos3(rIn, i, Om, u0 + Math.PI * k / n), v); ctx.lineTo(q.x, q.y); }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function arrow3(v, p0, p1, back, col, w, dash) { const a = proj3(p0, v), b = proj3(p1, v); if ((b.d > 0) === back) arrow(a.x, a.y, b.x, b.y, col, w, dash); }
function dot3(v, p, back, r, col, hollow) {
  const q = proj3(p, v); if ((q.d > 0) !== back) return;
  if (hollow) { dot(q.x, q.y, r, C.sky); circle(q.x, q.y, r, col, 2); } else dot(q.x, q.y, r, col);
}
function earth3(v, R, rot, mark) {
  const c = proj3([0, 0, 0], v), rad = v.scale * R;
  earth(c.x, c.y, rad);
  if (rot !== undefined && rot !== null) for (let m = 0; m < 12; m++) {
    const lon = rot + m * Math.PI / 6, pts = [];
    for (let lat = -90; lat <= 90; lat += 6) pts.push([R * Math.cos(lat * D2R) * Math.cos(lon), R * Math.cos(lat * D2R) * Math.sin(lon), R * Math.sin(lat * D2R)]);
    if (m || !mark) line3(v, pts, false, hx(C.a, '55'), 1); else line3(v, pts, false, C.d, 2.6);
  }
  line3(v, ringPts(R, 0, 0, 72), false, hx(C.a, 'dd'), 1.5);
}
function incArc3(v, i, Om, rNode, rho, back, col, w, p) {   // at the ascending node: from the equator's direction up to the orbit's
  p = p === undefined ? 1 : p; if (p <= 0) return;
  const N = pos3(rNode, 0, Om, 0), Eq = [-Math.sin(Om), Math.cos(Om), 0], pts = [];
  for (let k = 0; k <= 30; k++) { const s = i * p * k / 30; pts.push([N[0] + rho * (Math.cos(s) * Eq[0]), N[1] + rho * (Math.cos(s) * Eq[1]), N[2] + rho * Math.sin(s)]); }
  line3(v, pts, back, col, w || 2.5);
}
function label3(v, p, s, col, font, push, dy) {
  const q = proj3(p, v), c = proj3([0, 0, 0], v), dx = q.x - c.x, dyy = q.y - c.y, l = Math.hypot(dx, dyy) || 1;
  text(T(s), q.x + dx / l * (push || 0) * 1.4, q.y + dyy / l * (push || 0) + (dy || 0), col, font || F.UI(20, 700));
}
const SKY3 = (() => { const r = prng(2002), o = []; for (let k = 0; k < 18; k++) { const lon = r() * TAU, lat = (r() - 0.5) * 1.6; o.push([Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat), 0.4 + 0.6 * r()]); } return o; })();
function starShape(x, y, r, col) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, rr = k % 2 ? r * 0.38 : r; k ? ctx.lineTo(x + rr * Math.sin(a), y - rr * Math.cos(a)) : ctx.moveTo(x, y - rr); } ctx.closePath(); ctx.fill(); ctx.restore(); }
function stars3(v, R, a, mark) {
  grp(a === undefined ? 1 : a, () => {
    SKY3.forEach((s) => { const q = proj3([s[0] * R, s[1] * R, s[2] * R], v); starShape(q.x, q.y, 3 + 3 * s[3], rgba(C.text, 0.35 + 0.4 * s[3])); });
    if (mark) { const q = proj3([R, 0, 0], v); starShape(q.x, q.y, 10, C.b); }
  });
}
function vernal3(v, r0, r1, back, col, a) { grp(a === undefined ? 1 : a, () => arrow3(v, [r0, 0, 0], [r1, 0, 0], back, col || C.b, 3)); }
function quad3(v, pts, fill, stroke, w) {
  ctx.save(); ctx.beginPath(); pts.forEach((p, k) => { const q = proj3(p, v); k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }); ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w || 1.5; ctx.stroke(); } ctx.restore();
}
function sheetPts(c, U, V, hw, hh) {
  const P = (su, sv) => [c[0] + U[0] * hw * su + V[0] * hh * sv, c[1] + U[1] * hw * su + V[1] * hh * sv, c[2] + U[2] * hw * su + V[2] * hh * sv];
  return [P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)];
}
function spinArrow3(v, r, lon0, span, col, w) {
  const pts = arcPts(r, lon0, lon0 + span, 24); line3(v, pts, false, col, w || 2.5);
  const a = proj3(pts[pts.length - 2], v), b = proj3(pts[pts.length - 1], v);
  if (b.d <= 0) { const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1; arrow(b.x - dx / l * 10, b.y - dy / l * 10, b.x + dx / l * 4, b.y + dy / l * 4, col, w || 2.5); }
}

/* ------------------------------------------------------------------ the six-slot strip, the line of digits */
const SIX = [{ k: 'a', cap: 'size' }, { k: 'e', cap: 'shape' }, { k: 'i', cap: 'tilt' }, { k: 'Ω', cap: 'direction' }, { k: 'ω', cap: 'where the ellipse points' }, { k: 'ν', cap: 'where the satellite is' }];
function slotCol(k) { return [C.a, C.text, C.c, C.b, C.d, C.you][k]; }
function lockIcon(x, y, s, col, open) {
  s = s || 1; col = col || C.ink2;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2 * s; ctx.lineCap = 'round';
  ctx.beginPath(); if (open) ctx.arc(x + 4 * s, y - 4 * s, 4.5 * s, Math.PI, Math.PI * 2.05); else ctx.arc(x, y - 4 * s, 4.5 * s, Math.PI, 0); ctx.stroke();
  ctx.fillStyle = col; rrect(x - 6.5 * s, y - 3 * s, 13 * s, 10 * s, 2 * s); ctx.fill(); dot(x, y + 1.5 * s, 1.6 * s, C.panel); ctx.restore();
}
function sixSlots(t, cx, y, st, opt) {
  opt = opt || {};
  const w = opt.w || 150, h = opt.h || (opt.letters ? 64 : 46), gap = opt.gap || 10, pg = opt.pairGap || 30;
  const total = 6 * w + 3 * gap + 2 * pg, boxes = [];
  for (let k = 0; k < 6; k++) {
    const off = k * w + (k - Math.floor(k / 2)) * gap + Math.floor(k / 2) * pg;   // in reading order from the start
    const x0 = RX(cx - total / 2 + off, w), s = st[k] || {}, col = slotCol(k), a = (s.a === undefined ? 1 : s.a) * (opt.a === undefined ? 1 : opt.a);
    const box = { x: x0, y: y - h / 2, w: w, h: h, cx: x0 + w / 2, cy: y };
    boxes.push(box);
    if (a <= 0.002) continue;
    grp(a, () => {
      const state = s.s || 'empty', lit = state !== 'empty', p = s.p || 0;
      if (p > 0) grp(p * 0.8, () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; rrect(x0 - 6 * p, y - h / 2 - 6 * p, w + 12 * p, h + 12 * p, 14); ctx.stroke(); ctx.restore(); });
      ctx.save(); rrect(x0, y - h / 2, w, h, 12);
      ctx.fillStyle = lit ? rgba(col, 0.14 + 0.12 * p) : hx(C.panel, 'cc'); ctx.fill();
      ctx.strokeStyle = lit ? col : hx(C.muted, 'aa'); ctx.lineWidth = lit ? 2 : 1.4; if (!lit) ctx.setLineDash([5, 5]); ctx.stroke(); ctx.restore();
      const capOn = opt.caps === true || (Array.isArray(opt.caps) && opt.caps[k]);
      const cap = T(Array.isArray(opt.caps) && typeof opt.caps[k] === 'string' ? opt.caps[k] : SIX[k].cap);
      const tc = lit ? col : C.muted;
      if (opt.letters) {
        const two = !HE && capOn && measure(cap, F.UI(14, 600)) > w - 12, cl = two ? fitLines(cap, F.UI(14, 600), w - 12) : [cap];
        text(SIX[k].k, x0 + w / 2, y + (capOn ? (two ? -13 : -8) : 0), lit ? col : hx(C.muted, 'cc'), 'italic 600 ' + (capOn ? (two ? 26 : 30) : 34) + 'px "STIX Two Text"');
        if (capOn && !two) text(cap, x0 + w / 2, y + 19, lit ? C.text : C.muted, F.UI(HE ? (cap.length > 10 ? 14 : 16) : (measure(cap, F.UI(16, 600)) > w - 12 ? 14 : 16), 600));
        if (two) cl.forEach((s, j) => text(s, x0 + w / 2, y + 11 + 14 * j, lit ? C.text : C.muted, F.UI(14, 600)));
      } else if (capOn) {
        const f = F.UI(measure(cap, F.UI(20, 700)) > w - 16 ? 16 : 20, 700);
        if (!HE && measure(cap, f) > w - 12) fitLines(cap, F.UI(16, 700), w - 12).forEach((s, j, a2) => text(s, x0 + w / 2, y + 1 + 18 * (j - (a2.length - 1) / 2), lit ? C.text : tc, F.UI(16, 700)));
        else text(cap, x0 + w / 2, y + 1, lit ? C.text : tc, f);
      }
      if (state === 'locked') lockIcon(x0 + w - 14, y - h / 2 + 12, 0.85, col);
      if (state === 'run') { const ang = (t || 0) * 3; circle(x0 + w - 15, y - h / 2 + 14, 8, col, 1.6); line(x0 + w - 15, y - h / 2 + 14, x0 + w - 15 + 6 * Math.sin(ang), y - h / 2 + 14 - 6 * Math.cos(ang), col, 1.8); }
    });
  }
  return boxes;
}
const LINE6 = ['99.0090', '272.6745', '0008546', '223.1686', '136.8816', '14.11711747'];
const CAP6 = ['63.4000', '120.0000', '7400000', '270.0000', '180.0000', '2.00600000'];
function lineCols() { return [C.c, C.b, C.text, C.d, C.e, C.a]; }
function digitLine(cx, y, cw, o) {
  o = o || {};
  const g = o.groups || LINE6, n = g.reduce((s, x) => s + x.length, 0) + g.length - 1, x0 = cx - n * cw / 2;
  const size = o.size || Math.round(cw * 1.72), font = (o.weight || 600) + ' ' + size + 'px "Handjet"', typed = o.typed === undefined ? 1e9 : o.typed;
  const boxes = []; let k = 0;
  g.forEach((s, gi) => {
    const bx = x0 + k * cw, col = (o.cols && o.cols[gi]) || C.text, ga = o.ga ? o.ga[gi] : 1;
    for (let j = 0; j < s.length; j++, k++) {
      const vis = clamp(typed - k); if (vis <= 0 || ga <= 0) continue;
      let ch = s[j];
      if (o.noise > 0 && /\d/.test(ch)) { const r = prng(Math.floor((o.t || 0) * 14) * 97 + k * 13)(); if (r < o.noise * 0.8) ch = String(Math.floor(r * 12.5) % 10); }
      ctx.save(); ctx.globalAlpha *= vis * ga; ctx.font = font; ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'ltr';
      ctx.fillText(ch, x0 + (k + 0.5) * cw, y + 1); ctx.restore();
    }
    boxes.push({ x0: bx, x1: x0 + k * cw, cx: (bx + x0 + k * cw) / 2, y: y, h: size, w: x0 + k * cw - bx });
    k++;
  });
  if (o.cursor > 0) { const cxr = x0 + Math.min(typed, n) * cw + 3; grp(o.cursor, () => { ctx.fillStyle = C.text; ctx.fillRect(cxr, y - size * 0.42, 3, size * 0.84); }); }
  return boxes;
}
function groupBrackets(boxes, ps, cols, dy) {
  boxes.forEach((b, k) => {
    const p = ps[k]; if (!p || p <= 0) return;
    const col = (cols && cols[k]) || C.ink2, yb = b.y + (dy || b.h * 0.62), m = (b.x0 + b.x1) / 2, hw = (b.w / 2 - 2) * eo3(clamp(p));
    grp(clamp(p * 2), () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath();
      ctx.moveTo(m - hw, yb - 6); ctx.lineTo(m - hw, yb); ctx.lineTo(m + hw, yb); ctx.lineTo(m + hw, yb - 6); ctx.stroke(); ctx.restore(); });
  });
}

/* ------------------------------------------------------------------ the TLE card */
const TLE2 = ['1 23455U 94089A   97320.90946019  .00000140  00000-0  10191-3 0  2621',
              '2 23455  99.0090 272.6745 0008546 223.1686 136.8816 14.11711747148495'];
const TLE_F = [   // spans: line (0 or 1), first and last character (0-based), as FIELDS of sims/topic-05.js; en: the name (T() gives he)
  { id: 'cat', en: 'catalog number', he: 'מספר קטלוגי', col: 'text', spans: [[0, 2, 6], [1, 2, 6]] }, { id: 'cls', en: 'classification', he: 'סיווג', col: 'text', spans: [[0, 7, 7]] },
  { id: 'intl', en: 'international designator', he: 'מזהה בין-לאומי', col: 'text', spans: [[0, 9, 14]] }, { id: 'epoch', en: 'epoch', he: 'זמן הייחוס', col: 'you', spans: [[0, 18, 31]] },
  { id: 'ndot', en: 'rate of change of n', he: 'קצב השינוי של n', col: 'text', spans: [[0, 33, 42], [0, 44, 51]] }, { id: 'bstar', en: 'drag term', he: 'מקדם הגרר', col: 'text', spans: [[0, 53, 60]] },
  { id: 'set', en: 'element set number', he: 'מספר הסט', col: 'text', spans: [[0, 62, 67]] }, { id: 'inc', en: 'inclination', he: 'אינקלינציה', col: 'c', spans: [[1, 8, 15]] },
  { id: 'raan', en: 'Ω', he: 'Ω', col: 'b', spans: [[1, 17, 24]] }, { id: 'ecc', en: 'eccentricity', he: 'אקסצנטריות', col: 'text', spans: [[1, 26, 32]] },
  { id: 'argp', en: 'argument of perigee', he: 'ארגומנט הפריגיאה', col: 'd', spans: [[1, 34, 41]] }, { id: 'M', en: 'mean anomaly', he: 'אנומליה ממוצעת', col: 'e', spans: [[1, 43, 50]] },
  { id: 'n', en: 'mean motion', he: 'תנועה ממוצעת', col: 'a', spans: [[1, 52, 62]] }, { id: 'rev', en: 'revolution number', he: 'מספר ההקפה', col: 'text', spans: [[1, 63, 67]] },
  { id: 'chk', en: 'checksum', he: 'ספרת ביקורת', col: 'text', spans: [[0, 68, 68], [1, 68, 68]] }
];
function tleF(id) { return TLE_F.find((f) => f.id === id); }
function tleLayout(cx, y, w, rowH) {
  const pad = 22, cw = (w - 2 * pad) / 69, L = { cw: cw, rowH: rowH || Math.max(30, cw * 2.2), x0: cx - w / 2 + pad, y0: y, w: w, cx: cx };
  L.cell = (line, i) => ({ x: L.x0 + (i + 0.5) * cw, y: y + (line - 0.5) * L.rowH });
  L.rect = (sp) => { const p = L.cell(sp[0], sp[1]), q = L.cell(sp[0], sp[2]); return { x: p.x - cw / 2 - 2, y: p.y - L.rowH / 2 + 3, w: q.x - p.x + cw + 4, h: L.rowH - 6 }; };
  return L;
}
function tleCard(L, o) {
  o = o || {};
  grp(o.a === undefined ? 1 : o.a, () => {
    grp(o.card === undefined ? 1 : o.card, () => card(L.cx - L.w / 2, L.y0 - L.rowH - 18, L.w, 2 * L.rowH + 36, null, 'ee'));
    if (o.ruler > 0) grp(o.ruler, () => {
      const yr = L.y0 - L.rowH - 30;
      line(L.x0, yr, L.x0 + 69 * L.cw, yr, hx(C.ink2, '88'), 1);
      for (let i = 0; i <= 69; i++) line(L.x0 + i * L.cw, yr, L.x0 + i * L.cw, yr - (i % 10 === 0 ? 9 : i % 5 === 0 ? 6 : 3), hx(C.ink2, '88'), 1);
      [1, 10, 20, 30, 40, 50, 60, 69].forEach((c) => text(String(c), L.x0 + (c - 0.5) * L.cw, yr - 18, C.muted, F.SN(13)));
    });
    const size = Math.round(Math.min(L.cw * 1.8, L.rowH * 0.8)), font = '500 ' + size + 'px "Handjet"';
    const colOf = (line, i) => {
      for (const f of TLE_F) for (const sp of f.spans) if (sp[0] === line && i >= sp[1] && i <= sp[2]) return o.cols && o.cols[f.id] ? o.cols[f.id] : null;
      return null;
    };
    for (let line2 = 0; line2 < 2; line2++) {
      const la = o.lineA ? o.lineA[line2] : 1, ty = o.typed ? o.typed[line2] : 1e9; if (la <= 0) continue;
      for (let i = 0; i < 69; i++) {
        const vis = clamp(ty - i); if (vis <= 0) continue;
        const ch = TLE2[line2][i]; if (ch === ' ') continue;
        const fc = colOf(line2, i), P = L.cell(line2, i), first = i === 0;
        const col = fc || (first && o.nums > 0 ? mix(C.muted, C.star, o.nums) : o.dim > 0 ? mix(C.text, C.muted, o.dim) : C.text);
        ctx.save(); ctx.globalAlpha *= la * vis; ctx.font = font; ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'ltr';
        ctx.fillText(ch, P.x, P.y + 1); ctx.restore();
      }
    }
  });
}
function tleBox(L, id, col, a, lw) {
  const f = tleF(id); if (!f || a <= 0) return;
  grp(a, () => f.spans.forEach((sp) => { const r = L.rect(sp); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw || 2; rrect(r.x, r.y, r.w, r.h, 6); ctx.stroke(); ctx.restore(); }));
}
function tleName(L, id, s, col, a, dy) {
  const f = tleF(id); if (!f || a <= 0) return;
  const r = L.rect(f.spans[0]); grp(a, () => text(T(s || f.en), r.x + r.w / 2, r.y + r.h + (dy || 18), col || C.text, F.UI(16, 700)));
}

/* ------------------------------------------------------------------ formulas with coloured parts */
function mBox2(n, sz, col) {
  if (Array.isArray(n) && n[0] === '#') { const b = mRow2(n[2], sz, n[1]); return { w: b.w, up: b.up, dn: b.dn, draw: (x, y) => b.draw(x, y, n[1]) }; }
  if (Array.isArray(n) && n[0] === '/') {
    const a = mRow2(n[1], sz * 0.92), b = mRow2(n[2], sz * 0.92), g = sz * 0.16, w = Math.max(a.w, b.w) + sz * 0.36;
    return { w: w, up: a.up + a.dn + g, dn: b.up + b.dn + g, draw: (x, y, c) => {
      a.draw(x + (w - a.w) / 2, y - g - a.dn, c); b.draw(x + (w - b.w) / 2, y + g + b.up, c);
      line(x + sz * 0.08, y, x + w - sz * 0.08, y, c, Math.max(1.6, sz * 0.045));
    } };
  }
  if (n[0] === '^' || n[0] === '_') {
    const sup = n[0] === '^', b = mBox2(n.slice(1), sz * 0.62), dy = sup ? -sz * 0.4 : sz * 0.26;
    return { w: b.w + sz * 0.05, up: sup ? b.up - dy : 0, dn: sup ? 0 : b.dn + dy, draw: (x, y, c) => b.draw(x + sz * 0.03, y + dy, c) };
  }
  if (Array.isArray(n)) return mRow2(n, sz);
  let op = false;
  if (n[0] === '~') n = n.slice(1); else op = /^[=+−×·≈<>∝÷]$/.test(n);
  const latin = /^[A-Za-z]+$/.test(n), greek = /^[α-ωΑ-Ω]+$/.test(n), font = latin || greek ? FX_I(sz) : FX_R(sz), px = op ? sz * 0.26 : latin ? sz * 0.03 : 0;
  const w = measure(n, font) + 2 * px;
  return { w: w, up: sz * 0.46, dn: sz * 0.3, draw: (x, y, c) => {
    ctx.save(); ctx.font = font; ctx.fillStyle = c; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.direction = 'ltr';
    ctx.fillText(n, x + px, y + sz * 0.3); ctx.restore();
  } };
}
function mRow2(items, sz, fixed) {
  const bs = items.map((n) => mBox2(n, sz));
  return { w: bs.reduce((s, b) => s + b.w, 0), up: Math.max(0, ...bs.map((b) => b.up)), dn: Math.max(0, ...bs.map((b) => b.dn)),
    draw: (x, y, c) => { let cx = x; bs.forEach((b) => { b.draw(cx, y, fixed || c); cx += b.w; }); } };
}
function formula2(items, x, y, sz, col, align) {
  const b = mRow2(items, sz), x0 = align === 'left' ? x : align === 'right' ? x - b.w : x - b.w / 2;
  b.draw(x0, y, col || C.text); return { x: x0, w: b.w, up: b.up, dn: b.dn };
}
function formulaCard2(items, x, y, sz, col, a) {
  const b = mRow2(items, sz), w = b.w + sz * 1.1, h = b.up + b.dn + sz * 0.7;
  grp(a === undefined ? 1 : a, () => { card(x - w / 2, y - b.up - sz * 0.35, w, h, null, 'e6'); b.draw(x - b.w / 2, y, col || C.text); });
  return { w: w, h: h };
}

/* ------------------------------------------------------------------ the title card of a topic video */
function topicTitle2(t, t0, t1, kick, title, sub, tSub, motif) {
  grp(window01(t, t0, t1, 0.7, 0.5), () => {
    kick = T(kick); title = T(title); sub = sub ? T(sub) : sub;
    kicker(kick, 640, 212, C.a);
    text(title, 640, 296, C.text, F.DISP(HE ? (title.length > 22 ? 92 : 108) : Math.min(108, Math.max(60, Math.floor(108 * 1160 / measure(title, F.DISP(108)))))));
    const p = smooth(t, t0 + 0.5, 1.3), x0 = X(452), x1 = X(828);
    if (p > 0) arrow(x0, 366, x0 + (x1 - x0) * p, 366, C.star, 3);
    if (sub) grp(fade(t, tSub === undefined ? t0 : tSub, 0.6), () => text(sub, 640, 424, C.ink2, F.UI(measure(sub, F.UI(30, 600)) > 1100 ? 26 : 30, 600)));
    if (motif) motif(t, 1);
  });
}

/* ------------------------------------------------------------------ small props */
function pushPin(x, y, s, col) {        // a pin seen slightly from the side; (x, y) = where it enters the paper
  s = s || 1; col = col || C.b;
  ctx.save(); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(x + 5 * s, y + 2 * s, 7 * s, 3 * s, 0, 0, TAU); ctx.fill(); ctx.restore();
  line(x, y, x, y - 9 * s, C.ink2, 2 * s);
  const g = ctx.createRadialGradient(x - 3 * s, y - 15 * s, 1, x, y - 13 * s, 8 * s); g.addColorStop(0, mix(col, '#ffffff', 0.45)); g.addColorStop(1, col);
  ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y - 13 * s, 7.5 * s, 0, TAU); ctx.fill(); ctx.restore();
}
function slackString(x1, y1, x2, y2, sag, col, w) {
  ctx.save(); ctx.strokeStyle = col || C.text; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + sag, x2, y2); ctx.stroke(); ctx.restore();
}
function pencil(x, y, ang, s) {          // tip at (x, y), the body along the canvas angle ang
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.fillStyle = '#e8c9a0'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(16, -6); ctx.lineTo(16, 6); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.ink2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(5, -1.9); ctx.lineTo(5, 1.9); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.star; ctx.fillRect(16, -6, 62, 12); ctx.fillStyle = C.starDeep; ctx.fillRect(16, -1, 62, 2);
  ctx.fillStyle = C.muted; ctx.fillRect(78, -6, 8, 12); ctx.fillStyle = C.d; rrect(86, -6, 10, 12, 3); ctx.fill();
  ctx.restore();
}
function paperSheet(cx, cy, w, h, a) {
  grp(a === undefined ? 1 : a, () => {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6; rrect(cx - w / 2, cy - h / 2, w, h, 10);
    ctx.fillStyle = mix(C.panel, C.panel3, 0.5); ctx.fill(); ctx.restore();
    ctx.save(); rrect(cx - w / 2, cy - h / 2, w, h, 10); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.clip();
    for (let yy = cy - h / 2 + 34; yy < cy + h / 2; yy += 34) line(cx - w / 2, yy, cx + w / 2, yy, 'rgba(160,211,238,.07)', 1);
    ctx.restore();
  });
}
function tableTop(y, a) {
  grp(a === undefined ? 1 : a, () => {
    const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#16203a'); g.addColorStop(1, C.skySunk);
    ctx.fillStyle = g; ctx.fillRect(0, y, W, H - y); line(0, y, W, y, C.line, 2);
  });
}
function clockFace(x, y, r, ang, col, ticks) {
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  const n = ticks || 12;
  for (let k = 0; k < n; k++) { const a = k * TAU / n; line(x + Math.sin(a) * r * 0.78, y - Math.cos(a) * r * 0.78, x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92, hx(C.ink2, 'cc'), k % 3 ? 1.5 : 2.5); }
  line(x, y, x + Math.sin(ang) * r * 0.72, y - Math.cos(ang) * r * 0.72, col || C.star, 3); dot(x, y, 3.5, col || C.star);
}
function stopwatch(x, y, r, frac, col, run) {
  ctx.save(); ctx.fillStyle = C.ink2; rrect(x - 6, y - r - 12, 12, 9, 2); ctx.fill(); ctx.fillRect(x - 2, y - r - 4, 4, 5);
  ctx.translate(x, y); ctx.rotate(0.7); ctx.fillRect(-3, -r - 6, 6, 6); ctx.restore();
  clockFace(x, y, r, frac * TAU, col || C.star, 12);
  if (run) grp(0.35, () => { ctx.save(); ctx.fillStyle = col || C.star; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.7, -Math.PI / 2, -Math.PI / 2 + (frac % 1) * TAU); ctx.closePath(); ctx.fill(); ctx.restore(); });
}
function dayBar(x, y, w, h, n, fill, col, a) {   // a 24-hour bar cut into n laps (n may be fractional), (x, y) = left, middle
  grp(a === undefined ? 1 : a, () => {
    ctx.save(); rrect(x, y - h / 2, w, h, 6); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
    if (fill > 0) { ctx.save(); rrect(x, y - h / 2, w, h, 6); ctx.clip(); ctx.fillStyle = rgba(col || C.a, 0.45); ctx.fillRect(x, y - h / 2, w * clamp(fill), h); ctx.restore(); }
    for (let k = 1; k < n; k++) line(x + w * k / n, y - h / 2 + 2, x + w * k / n, y + h / 2 - 2, hx(C.text, 'aa'), 1.4);
  });
}
function periodBar(x, y, w, h, frac, col, a) {
  grp(a === undefined ? 1 : a, () => {
    ctx.save(); rrect(x, y - h / 2, w, h, h / 2); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.4; ctx.stroke(); ctx.clip();
    ctx.fillStyle = rgba(col || C.e, 0.55); ctx.fillRect(x, y - h / 2, w * clamp(frac), h); ctx.restore();
  });
}
function calLeaf(x, y, w, h, s, flip, col) {   // a calendar leaf centred at (x, y); flip 0..1 folds it up and away
  const f = clamp(flip || 0), sy = Math.cos(f * Math.PI / 2);
  if (sy <= 0.02) return;
  ctx.save(); ctx.translate(x, y - h / 2); ctx.scale(1, sy); ctx.translate(-x, -(y - h / 2));
  ctx.globalAlpha *= 1 - 0.6 * f;
  rrect(x - w / 2, y - h / 2, w, h, 10); ctx.fillStyle = mix(C.panel, C.panel3, 0.6); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = col || C.d; rrect(x - w / 2, y - h / 2, w, h * 0.26, 10); ctx.fill(); ctx.fillRect(x - w / 2, y - h / 2 + h * 0.14, w, h * 0.12);
  dot(x - w * 0.25, y - h / 2 + 2, 4, C.ink2); dot(x + w * 0.25, y - h / 2 + 2, 4, C.ink2);
  text(T(s), x, y + h * 0.13, C.text, F.UI(Math.round(h * 0.24), 700));
  ctx.restore();
}
function lens(x, y, r, a, draw) {
  grp(a === undefined ? 1 : a, () => {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = hx(C.skySunk, 'f2'); ctx.fill(); ctx.clip(); if (draw) draw(); ctx.restore();
    circle(x, y, r, C.ink2, 4); circle(x, y, r + 3, hx(C.text, '33'), 1.5);
    const a1 = Math.PI * 0.25; line(x + Math.cos(a1) * (r + 2), y + Math.sin(a1) * (r + 2), x + Math.cos(a1) * (r + 34), y + Math.sin(a1) * (r + 34), C.ink2, 9);
  });
}
function radarDish(x, y, ang, s) {        // base at (x, y), looking along the canvas angle ang
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = C.ink2; ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.lineTo(3, -14); ctx.lineTo(-3, -14); ctx.closePath(); ctx.fill();
  ctx.translate(0, -16); ctx.rotate(ang + Math.PI / 2);
  ctx.strokeStyle = C.text; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 16, 6, 0, 0, Math.PI); ctx.stroke();
  line(0, 4, 0, -12, C.ink2, 1.6); dot(0, -12, 2.2, C.star); ctx.restore();
}
function telescope(x, y, ang, s) {
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(0, 0, -8, 14, C.ink2, 2); line(0, 0, 8, 14, C.ink2, 2); line(0, 0, 0, 14, C.ink2, 2);
  ctx.rotate(ang); ctx.fillStyle = C.text; rrect(-10, -5, 34, 10, 3); ctx.fill(); ctx.fillStyle = C.ink2; ctx.fillRect(22, -6.5, 5, 13); ctx.restore();
}
function capsule(x, y, ang, s) {         // a re-entry capsule, heat shield forward along the canvas angle ang
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.fillStyle = C.ink2; ctx.beginPath(); ctx.moveTo(6, -10); ctx.lineTo(-10, -5); ctx.lineTo(-10, 5); ctx.lineTo(6, 10); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.flare; ctx.beginPath(); ctx.ellipse(7, 0, 3.5, 10.5, 0, -Math.PI / 2, Math.PI / 2); ctx.fill(); ctx.restore();
}
function doorIcon(x, y, s, ang) {       // a revolving door from above: a circle and four turning wings
  s = s || 1; circle(x, y, 26 * s, C.ink2, 2);
  for (let k = 0; k < 4; k++) { const a = ang + k * Math.PI / 2; line(x, y, x + Math.cos(a) * 24 * s, y + Math.sin(a) * 24 * s, C.text, 3); }
  dot(x, y, 3.5 * s, C.star);
}
function predRing(x, y, a) { grp(a === undefined ? 1 : a, () => { circle(x, y, 11, C.d, 2.5); circle(x, y, 15, hx(C.d, '44'), 1.2); }); }
function axes2(box, xr, yr, xt, yt, xTitle, yTitle) {
  const Xf = (v) => box.x + (v - xr[0]) / (xr[1] - xr[0]) * box.w, Yf = (v) => box.y + box.h - (v - yr[0]) / (yr[1] - yr[0]) * box.h;
  (yt || []).forEach((v) => { line(box.x, Yf(v), box.x + box.w, Yf(v), C.line, 1); text(String(v), box.x - 8, Yf(v), C.muted, F.SN(14), 'right'); });
  (xt || []).forEach((v) => { line(Xf(v), box.y + box.h, Xf(v), box.y + box.h + 4, C.muted, 1.2); text(String(v), Xf(v), box.y + box.h + 16, C.muted, F.SN(14)); });
  line(box.x, box.y, box.x, box.y + box.h, C.muted, 1.4); line(box.x, box.y + box.h, box.x + box.w, box.y + box.h, C.muted, 1.4);
  if (xTitle) text(T(xTitle), box.x + box.w / 2, box.y + box.h + 40, C.muted, F.UI(16, 600));
  if (yTitle) text(T(yTitle), box.x, box.y - 18, C.muted, F.UI(16, 600), 'left');
  return { X: Xf, Y: Yf };
}
function curve2(g, f, x0, x1, col, w, p) {
  p = p === undefined ? 1 : p; if (p <= 0) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let k = 0; k <= 80; k++) { const xx = x0 + (x1 - x0) * p * k / 80; k ? ctx.lineTo(g.X(xx), g.Y(f(xx))) : ctx.moveTo(g.X(xx), g.Y(f(xx))); }
  ctx.stroke(); ctx.restore();
}
function maskIcon(x, y, s) {
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = C.e;
  ctx.beginPath(); ctx.moveTo(-26, -8); ctx.quadraticCurveTo(0, -16, 26, -8); ctx.quadraticCurveTo(28, 12, 8, 10); ctx.quadraticCurveTo(0, 2, -8, 10); ctx.quadraticCurveTo(-28, 12, -26, -8); ctx.fill();
  ctx.fillStyle = C.sky; ctx.beginPath(); ctx.ellipse(-12, -1, 6, 4, 0.15, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(12, -1, 6, 4, -0.15, 0, TAU); ctx.fill(); ctx.restore();
}
function flagIcon(x, y, s, col) { s = s || 1; line(x, y, x, y - 26 * s, C.ink2, 2); ctx.save(); ctx.fillStyle = col || C.star; ctx.beginPath(); ctx.moveTo(x, y - 26 * s); ctx.lineTo(x + 16 * s, y - 21 * s); ctx.lineTo(x, y - 16 * s); ctx.closePath(); ctx.fill(); ctx.restore(); }
function flameDir(x, y, ang, s) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.PI / 2); flame(0, 0, s || 1); ctx.restore(); }
function spiralPts(cx, cy, r0, r1, th0, turns, n) {   // counter-clockwise on screen from the angle th0 (y up), radius r0 -> r1
  const o = []; n = n || 160;
  for (let k = 0; k <= n; k++) { const u = k / n, th = th0 + turns * TAU * u, r = r0 + (r1 - r0) * u; o.push([cx + r * Math.cos(th), cy - r * Math.sin(th)]); }
  return o;
}
function polyStroke(pts, p, col, w, dash) {
  if (p <= 0) return; const n = Math.max(1, Math.round((pts.length - 1) * clamp(p)));
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); for (let k = 0; k <= n; k++) k ? ctx.lineTo(pts[k][0], pts[k][1]) : ctx.moveTo(pts[k][0], pts[k][1]); ctx.stroke(); ctx.restore();
}
function dashedFrame(x, y, w, h, col, a) { grp(a === undefined ? 1 : a, () => { ctx.save(); rrect(x, y, w, h, 14); ctx.strokeStyle = col || C.muted; ctx.lineWidth = 2; ctx.setLineDash([7, 6]); ctx.stroke(); ctx.restore(); }); }
function bubble(x, y, w, h, tx, ty, col, a) {
  grp(a === undefined ? 1 : a, () => {
    ctx.save(); ctx.strokeStyle = col || C.star; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
    rrect(x, y, w, h, 18); ctx.stroke();
    const bx = Math.max(x + 24, Math.min(x + w - 24, tx)), by = ty > y + h ? y + h : y;
    ctx.fillStyle = C.sky; ctx.beginPath(); ctx.moveTo(bx - 12, by); ctx.lineTo(tx, ty); ctx.lineTo(bx + 12, by); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  });
}
function itemTextFit(s, x, y, col, size, maxW) {   // itemText of ch01_kit.js (T(s) in reading order from x), smaller when wider than maxW
  const str = T(s), f = (z) => F.UI(z, 600); let z = size || 30;
  while (z > 18 && measure(str, f(z)) > maxW) z -= 1;
  text(str, x, y, col || C.text, f(z), AL('left')); return measure(str, f(z));
}
function warmFonts() {     // the Greek letters and the lighter Handjet are separate font files: touch them once so that they load with the page
  ['italic 600 30px "STIX Two Text"', '400 30px "STIX Two Text"', 'italic 400 30px "STIX Two Text"', '500 20px "Handjet"', '600 20px "Handjet"'].forEach((f) => {
    if (document.fonts && document.fonts.load) document.fonts.load(f, 'ΩωνΔπ0123456789');
    ctx.save(); ctx.font = f; ctx.fillStyle = 'rgba(0,0,0,0)'; ctx.fillText('ΩωνΔ 0.5', -100, -100); ctx.restore();
  });
}
