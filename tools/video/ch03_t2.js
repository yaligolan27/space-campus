/* Apollo chapter 3, topic 2 summary video, "The Earth's rotation and the shift of the track" (2026-12-09): the scenes, in English
   and Hebrew. Narration rows and cue words: tools/video/ch03_t2_script.py; storyboard: courses/apollo/chapters/
   03-ground-track-and-passes/videos/plan.md, section 5.3 (English terms: section 8.3). Timeline: courses/apollo/chapters/
   03-ground-track-and-passes/videos/t2/timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js, the chapter library sims/00-shared.js and ch03_kit.js.
   Scenes: S title · A the orbit stands, the ground runs east: the globe seen from a fixed point in space (the ring tied to three
   stars, one lap, the ground point moved east, the new one west of it), the flat map (laps 1 to 3, poster a6), the pen over the
   record, the Earth from above the pole beside the map · B how far: the angle of one lap from above the pole, the period and
   the sidereal day (readouts), the Sun and Earth sketch (24 h is a bit more than one turn), the formula in words with the bar of
   the sidereal day, 23.3° and its 2,600 km on a globe (Tel Aviv to Milan), the three low orbits (22° to 32°), the drift of
   the plane · C laps per day: one day of the station (15.5 laps), the second day in the gaps, GPS (two laps, 180°, the same
   track every day), the geostationary point, the rule and Sentinel-2 · D three things to take away, the next topic.
   Globe, map, record and sketches are diagrams (not mirrored: east is to the right, so the westward shift moves left);
   reading-order layouts (readouts, cards and chips on the reading side, the takeaways) use X() / RX() / AL(). The pictures stand
   beside the reading column, so in English they move to the other side of the frame (positions through X() / RX(), the drawing
   itself unchanged): the globe of A, the pole view and the other pictures of B, the map of C; the small map of a8 and the pole
   view swap places. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 3 · TOPIC 2 · SUMMARY': 'פרק 3 · נושא 2 · סיכום', "The Earth's rotation and the shift of the track": 'סיבוב כדור הארץ והזזת העקבה',
  "Why doesn't the satellite come back over the same place on its next lap?": 'למה הלוויין לא חוזר מעל אותו מקום בהקפה הבאה?',
  'fixed relative to the stars': 'קבוע ביחס לכוכבים', 'eastward': 'מזרחה', 'the same point in space': 'אותה נקודה בחלל',
  'moved on, eastward': 'התרחקה מזרחה', 'farther west': 'מערבית יותר', 'the map is tied to the ground': 'המפה מחוברת לקרקע',
  "the track's westward shift": 'הזזת העקבה מערבה', 'the hand = the orbit': 'היד = המסלול', 'the record = the Earth': 'התקליט = כדור הארץ',
  'always west': 'תמיד מערבה', 'the angle the Earth turns in one lap': 'הזווית שכדור הארץ הסתובב בהקפה אחת',
  'orbital period': 'זמן המחזור', '92.8 min': '92.8 דקות', 'sidereal day': 'יממה כוכבית', '23 h · 56 min · 4 s': '23 שעות · 56 דקות · 4 שניות',
  'the Sun': 'השמש', '24 h: relative to the Sun': '24 שעות: ביחס לשמש', 'one turn': 'סיבוב אחד', '≈ 1° more': '≈ 1° יותר',
  'shift': 'הזזה', '92.8 min: one lap': '92.8 דקות: הקפה אחת', '1,436 min: sidereal day': '1,436 דקות: יממה כוכבית',
  'space station': 'תחנת החלל', 'for the space station': 'בתחנת החלל', '≈ 2,600 km': '≈ 2,600 ק״מ',
  '200 km · 22.1°': '200 ק״מ · 22.1°', '420 km · 23.3°': '420 ק״מ · 23.3°', '2,000 km · 31.8°': '2,000 ק״מ · 31.8°', '22° to 32°': '22° עד 32°',
  'westward': 'מערבה', '+⅓° per lap': ltr('+⅓°') + ' בכל הקפה', 'more on that in topic 5': 'נחזור לזה בנושא 5',
  'min per day': 'דקות ביממה', 'min per lap': 'דקות בהקפה', 'laps per day': 'הקפות ביממה',
  'GPS · 20,200 km': 'GPS' + RLM + ' · 20,200 ק״מ', '2 laps per sidereal day': '2 הקפות ביממה כוכבית', 'the same track every day': 'אותה עקבה בכל יום',
  'always above the same point': 'תמיד מעל אותה נקודה', 'the track: a single point': 'העקבה: נקודה אחת', 'geostationary · 35,786 km': 'גאוסטציונרי · 35,786 ק״מ',
  'THE RULE': 'הכלל', 'a whole number of laps': 'מספר שלם של הקפות', '= a whole number of days': '= מספר שלם של ימים',
  '→ the track repeats itself': '← העקבה חוזרת על עצמה', 'Sentinel-2': 'Sentinel-2' + RLM, '143 laps = 10 days': '143 הקפות = 10 ימים',
  'the orbit stays fixed, the Earth turns east': 'המסלול קבוע, כדור הארץ מסתובב מזרחה', 'so each lap lies west of the last': 'ולכן כל הקפה מערבית לקודמת',
  'shift = 360° × orbital period ÷ sidereal day': 'הזזה = 360° × זמן המחזור ÷ היממה הכוכבית', 'space station: 23.3°': 'בתחנת החלל: 23.3°',
  '14 to 16 laps a day': '14 עד 16 הקפות ביממה', 'whole laps in whole days: the track repeats': 'הקפות שלמות בימים שלמים: העקבה חוזרת',
  'The footprint and the elevation angle': 'תחום הכיסוי וזווית ההגבהה'
});
const SHIFT = G3.ROT * T_ISS;                         // 23.27°: how far the Earth turns in one lap of the station
const T_GPS = G3.T_SID / 2;
function ping(x, y, t, t0, col, r) { const u = lin(t, t0, 0.8); if (u <= 0 || u >= 1) return; circle(x, y, 8 + (r || 30) * u, rgba(col || C.star, 1 - u), 2.5); }
const ramp = (x, d) => x <= 0 ? 0 : x < d ? x * x / (2 * d) : x - d / 2;      // the distance covered when a speed of 1 is reached in d seconds
const XC = () => X(330);                              // the reading column of section B
const XC2 = () => X(220);                             // the reading column of section C
function surfArrow(G, pts, col, w, p) {               // an arrow along the surface of a globe, drawn to the fraction p
  const n = Math.max(2, Math.round(pts.length * clamp(p))), q = pts.slice(0, n).map((a) => G.P(a[0], a[1], 1));
  if (n < 2) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.lineCap = 'round'; ctx.beginPath();
  q.forEach((a, i) => i ? ctx.lineTo(a.x, a.y) : ctx.moveTo(a.x, a.y)); ctx.stroke(); ctx.restore();
  const A = q[n - 2], B = q[n - 1]; G3.head(ctx, B.x, B.y, Math.atan2(B.y - A.y, B.x - A.x), col, 11);
}
function latArc(lat, lon0, lon1, n) { const p = []; for (let i = 0; i <= (n || 24); i++) p.push([lat, lon0 + (lon1 - lon0) * i / (n || 24)]); return p; }
function arcPts(cx, cy, r, a0, a1, n) { const p = []; for (let i = 0; i <= (n || 40); i++) { const a = a0 + (a1 - a0) * i / (n || 40); p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return p; }
function polyArrow(pts, col, w, p, dash) {            // an arrow along screen points, drawn to the fraction p
  const n = Math.max(2, Math.round(pts.length * clamp(p)));
  if (p <= 0) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  for (let i = 0; i < n; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]); ctx.stroke(); ctx.restore();
  const A = pts[n - 2], B = pts[n - 1]; G3.head(ctx, B[0], B[1], Math.atan2(B[1] - A[1], B[0] - A[0]), col, 11);
}
function wedge(cx, cy, r, a0, a1, col, a) {           // a filled sector between two canvas angles (rad)
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, Math.min(a0, a1), Math.max(a0, a1)); ctx.closePath(); ctx.fill(); ctx.restore();
}
function valueCard(lbl, val, x, y, col, w, aL, aV, font) {   // a readout whose label and value can appear separately
  card(x - w / 2, y - 47, w, 94, null, 'e0');
  if (aL > 0) grp(aL, () => text(lbl, x, y - 22, C.muted, F.SMALL));
  if (aV > 0) grp(aV, () => text(val, x, y + 15, col || C.text, font || F.SN(34)));
}

/* ------------------------------------------------------------------ S: title */
function sceneS(t) {
  topicTitleFit(t, 0.3, S('a1') - 0.1, 'CHAPTER 3 · TOPIC 2 · SUMMARY', "The Earth's rotation and the shift of the track", "Why doesn't the satellite come back over the same place on its next lap?");
  // under the question, three laps of a track, each one a step to the left of the one before
  grp(window01(t, S('s1') + 0.8, S('a1') - 0.1, 0.6, 0.5), () => {
    const x0 = 360, w = 600, y0 = 548, amp = 30, dx = 44;
    line(x0 - 2 * dx - 10, y0, x0 + w + 10, y0, rgba(C.ink2, 0.35), 1);
    for (let i = 0; i < 3; i++) {
      const p = smooth(t, S('s1') + 1.0 + i * 1.7, 1.5); if (p <= 0) continue;
      const a = i === 2 ? 1 : mixN(1, i ? 0.7 : 0.45, fade(t, S('s1') + 1.0 + (i + 1) * 1.7, 0.4)), n = Math.round(60 * p), P = (k) => [x0 - i * dx + w * k / 60, y0 - amp * Math.sin(2 * Math.PI * k / 60)];
      ctx.save(); ctx.strokeStyle = rgba(C.b, a); ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath();
      for (let k = 0; k <= n; k++) { const q = P(k); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
      ctx.stroke(); ctx.restore();
      if (p < 1) { const q = P(n); subDot(q[0], q[1]); }
      grp(a, () => { dot(x0 - i * dx, y0, 4, C.b); });
    }
  });
}

/* ------------------------------------------------------------------ A1: the globe from a fixed point in space */
// The camera is fixed in space; the Earth turns by spinA(t) under it. Inertial longitudes: the view centre VC, the ring's node NI.
const GA = { cx: 800, cy: 322, R: 212, VC: 90, NI: 30, rho: 1.16 };     // cx: the centre in English; X(cx) on screen (480 in Hebrew)
const U_M = 40;                                       // the mark: where the satellite is when the lap of a3 starts (lat ≈ 30° N)
const STARS_A = () => HE ? [[70, 486], [852, 64], [960, 520]] : [[390, 486], [1172, 64], [1236, 520]];   // three bright stars (they move with the globe), each tied to the nearest visible point of the ring
function lapA(t) { return smooth(t, S('a3') + 0.15, cue('a3', 0) - S('a3') - 0.1); }
function spinA(t) { return 40 * smooth(t, cue('a2', 1), E('a2') - cue('a2', 1) - 0.3) + SHIFT * lapA(t); }
function uA(t) { const p = lin(t, S('a1'), S('a3') - S('a1')); return U_M - 480 * (1 - p) * (1 - p) + 360 * lapA(t); }
const ringA = (sp) => ({ T: 360, inc: INC_ISS, lon0: GA.NI - sp, rot: 0 });
const PIN_A = () => G3.sub(ringA(40), U_M);          // the ground point under the mark when the lap starts (attached to the ground)
function sceneAglobe(t) {
  const sp = spinA(t), G = globe3(X(GA.cx), GA.cy, GA.R, { lat0: 25, lon0: GA.VC - sp }), ring = ringA(sp);
  const a1 = S('a1'), a3 = S('a3'), a4 = S('a4');
  // the ring tied to three stars
  const kq = cue('a1', 0);
  STARS_A().forEach(([x, y], i) => {
    let P = null;
    for (let u = 0; u < 360; u += 4) { const q = G3.sub(ring, u), Q = G.P(q[0], q[1], GA.rho); if (!Q.hid && (!P || Math.hypot(Q.x - x, Q.y - y) < Math.hypot(P.x - x, P.y - y))) P = Q; }
    const p = smooth(t, kq + 0.1 + 0.2 * i, 0.6);
    brightStar(x, y, 5, 0.55 + 0.45 * fade(t, kq + 0.1 + 0.2 * i, 0.3));
    if (p > 0) grp(mixN(1, 0.45, fade(t, E('a1'), 0.6)), () => { line(P.x, P.y, P.x + (x - P.x) * p, P.y + (y - P.y) * p, rgba(C.star, 0.55), 1.4, [3, 5]); dot(P.x, P.y, 3.5, C.star); });
  });
  grp(fade(t, kq + 0.6, 0.4) * mixN(1, 0.6, fade(t, E('a1'), 0.6)), () => {
    lockIcon(X(118), 296, 1.1, C.star); text(T('fixed relative to the stars'), X(146), 302, C.star, F.UI(26, 700), AL('left'));
  });
  // the ring (a pulse on [טבעת]) and the satellite
  const kr = cue('a2', 0), pu = lin(t, kr, 1.2);
  if (pu > 0 && pu < 1) G.path(ringPts(INC_ISS, ring.lon0), rgba(C.you, 0.5 * (1 - pu)), 2 + 10 * pu, { rho: GA.rho });
  ringOn(G, INC_ISS, ring.lon0, GA.rho, C.you, 2.4 + 1.2 * Math.sin(Math.PI * pu));
  // the mark in space and the ground point (pin) under it when the lap starts
  const m = G3.sub(ring, U_M), MP = G.P(m[0], m[1], GA.rho), pin = PIN_A(), PP = G.P(pin[0], pin[1], 1);
  if (t > a3 - 0.3) grp(fade(t, a3 - 0.2, 0.3), () => circle(MP.x, MP.y, 14, C.you, 2, [4, 3]));
  const s = G3.sub(ring, uA(t)), SP = satOn(G, s[0], s[1], GA.rho);
  // a2: the continents slide east under the ring
  const ke = cue('a2', 1);
  if (t > ke - 0.1 && t < a3 + 0.4) grp(window01(t, ke, a3 + 0.4, 0.3, 0.5), () => {
    const pts = latArc(-6, GA.VC - 34 - sp, GA.VC + 26 - sp);
    surfArrow(G, pts, C.star, 3.5, smooth(t, ke, 0.8));
    const Q = G.P(-6, GA.VC + 26 - sp, 1); plate('eastward', Q.x + 18, Q.y + 26, C.star, 20, 'left');
  });
  // a3: the pin, the lap, back at the same point in space, the ground went east
  if (t > a3 - 0.25) {
    const pp = pop(t, a3 - 0.25, 0.35);
    if (!PP.hid && PP.z > 0) popAt(pp, PP.x, PP.y, () => pinMark(PP.x, PP.y, C.c, null, 1));
    grp(fade(t, cue('a3', 0) - 0.05, 0.4) * fadeOut(t, a4 + 0.4, 0.5), () => plate('the same point in space', MP.x - 22, MP.y - 30, C.you, 19, 'right'));
    ping(MP.x, MP.y, t, cue('a3', 0) - 0.05, C.you, 26);
    ping(PP.x, PP.y - 22, t, cue('a3', 1), C.c, 34);
    grp(fade(t, cue('a3', 1) + 0.1, 0.4), () => plate('moved on, eastward', PP.x + 18, PP.y - 52, C.c, 19, 'left'));
    // where the pin was, and the way the ground took it east
    const k = cue('a3', 1), q = G3.sub(ring, U_M), Q = G.P(q[0], q[1], 1);
    if (t > k - 0.1) {
      grp(fade(t, k, 0.3) * fadeOut(t, cue('a4', 0) - 0.2, 0.3), () => circle(Q.x, Q.y, 7, C.c, 1.6, [3, 3]));
      grp(mixN(1, 0.7, fade(t, cue('a4', 0), 0.4)), () => surfArrow(G, latArc(q[0], q[1] + 1.4, pin[1] - 2.2, 24), C.c, 3, smooth(t, k + 0.4, E('a3') - k - 0.9)));
    }
  }
  // a4: the nadir now meets the ground west of the pin
  if (t > a4) {
    const q = G3.sub(ring, U_M), Q = G.P(q[0], q[1], 1), p = smooth(t, a4 + 0.15, 0.7);
    line(MP.x, MP.y, MP.x + (Q.x - MP.x) * p, MP.y + (Q.y - MP.y) * p, C.a, 2.6, [5, 4]);
    const kw = cue('a4', 0);
    if (t > kw - 0.1) {
      popAt(pop(t, kw - 0.1, 0.35), Q.x, Q.y, () => subDot(Q.x, Q.y));
      grp(fade(t, kw, 0.4), () => plate('farther west', Q.x - 16, Q.y + 30, C.you, 20, 'right'));
    }
  }
}

/* ------------------------------------------------------------------ A2: the flat map, laps 1 to 3 */
const MA = { x: 160, y: 70, w: 960, h: 480 };
const L1 = 10, OA = () => issOrbit(L1);
function lapP(t, n) { return n === 0 ? smooth(t, S('a5') + 0.15, 1.6) : n === 1 ? smooth(t, cue('a5', 1), 1.6) : smooth(t, S('a6') + 0.05, 1.5); }
function lapStart(n) { return n === 0 ? S('a5') + 0.15 : n === 1 ? cue('a5', 1) : S('a6') + 0.05; }
function laps3(M, t, o, w, badges) {                  // laps 1 to 3 with their alpha (the newest at 100 %), the satellite at the drawing head
  for (let n = 0; n < 3; n++) {
    const p = lapP(t, n); if (p <= 0) continue;
    const a = n === 2 ? 1 : n === 1 ? mixN(1, 0.7, fade(t, lapStart(2), 0.4)) : mixN(mixN(1, 0.7, fade(t, lapStart(1), 0.4)), 0.45, fade(t, lapStart(2), 0.4));
    const end = trackOn(M, o, n * o.T, (n + 1) * o.T, p, rgba(C.b, a), w || 3);
    if (p < 1 && end) subDot(M.X(end[1]), M.Y(end[0]));
    if (badges) { const pb = pop(t, lapStart(n), 0.35), x = M.X(G3.wrap(o.lon0 - G3.ROT * n * o.T)), y = M.Y(0); popAt(pb, x, y, () => lapBadge(M, o, n, C.b, 1, badges(n))); }
  }
}
function sceneAmap(t) {
  const M = worldMap(MA.x, MA.y, MA.w, MA.h), o = OA();
  const kl = cue('a6', 0);
  laps3(M, t, o, 3, (n) => { const u = lin(t, kl + 0.35 * n, 0.9); return u > 0 && u < 1 ? Math.sin(Math.PI * u) : (t > kl + 0.35 * n + 0.45 ? 0.35 : 0); });
  // a5: the map is attached to the ground
  const kp = cue('a5', 0), PQ = [M.X(100), M.Y(46)];
  popAt(pop(t, kp, 0.4), PQ[0], PQ[1], () => pinMark(PQ[0], PQ[1], C.c, 'the map is tied to the ground'));
  // a6: the westward shift
  const ks = cue('a6', 1), xa = M.X(L1) - 4, xb = M.X(L1 - 2 * SHIFT) + 4, y = M.Y(0) + 40;
  if (t > ks) {
    grp(fade(t, ks, 0.3), () => { card(xb - 18, y - 20, xa - xb + 36, 40, null, 'cc'); });
    arrowP(xa, y, xb, y, smooth(t, ks, 0.6), C.star, 3.5);
    grp(fade(t, ks + 0.35, 0.4), () => plate("the track's westward shift", (xa + xb) / 2, y + 40, C.star, 22));
  }
}

/* ------------------------------------------------------------------ A3: the pen over the record */
const TT = { cx: 640, cy: 330, r: 222, r0: 0.34, r1: 0.93, Pp: 1.3, w: 0.32 };
const penT0 = () => cue('a7', 0) + 0.35, recT0 = () => cue('a7', 1) - 0.5;
const recAng = (t) => -TT.w * ramp(t - recT0(), 1.0);          // the record's turn (canvas rad; negative: counter-clockwise)
const penR = (tau) => TT.r * (TT.r0 + (TT.r1 - TT.r0) * (0.5 - 0.5 * Math.cos(2 * Math.PI * Math.max(0, tau - penT0()) / TT.Pp)));
function sceneArecord(t) {
  const { cx, cy, r } = TT, th = -Math.PI / 2, psi = recAng(t), k0 = cue('a7', 0);
  turntable(cx, cy, r, psi);
  // the strokes left on the record: a point drawn at tau has turned with the record since then
  const t0 = penT0();
  if (t > t0) {
    ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.beginPath();
    for (let tau = t0, i = 0; tau <= t + 1e-6; tau += 1 / 40, i++) {
      const tt = Math.min(tau, t), a = th + psi - recAng(tt), rr = penR(tt), x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.stroke(); ctx.restore();
    // [קו]: two outer ends of strokes, one a little turned from the other
    const kq = cue('a7', 2);
    if (t > kq - 0.1) {
      const kPeak = Math.floor((t - t0) / TT.Pp - 0.5), tA = t0 + TT.Pp * (kPeak + 0.5), tB = tA - TT.Pp;
      const aA = th + psi - recAng(tA), aB = th + psi - recAng(tB), ra = TT.r1 * r + 16;
      grp(window01(t, kq - 0.1, E('a7') + 0.2, 0.3, 0.4), () => {
        ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, ra, Math.min(aA, aB), Math.max(aA, aB)); ctx.stroke(); ctx.restore();
        [aA, aB].forEach((a) => line(cx + (TT.r1 * r - 6) * Math.cos(a), cy + (TT.r1 * r - 6) * Math.sin(a), cx + (ra + 8) * Math.cos(a), cy + (ra + 8) * Math.sin(a), C.star, 2));
      });
    }
  }
  // the hand: a rail fixed above the record (the orbit), and the pen going back and forth on it
  if (t > k0 - 0.1) {
    const a = fade(t, k0 - 0.1, 0.4);
    grp(a, () => line(cx, cy - TT.r0 * r + 4, cx, cy - TT.r1 * r - 18, rgba(C.you, 0.75), 3, [8, 6]));
    const rr = penR(Math.max(t, t0)), x = cx, y = cy - rr;
    grp(a, () => pen(x, y, Math.PI * 0.72, 1.25));
  }
  // the legend on the reading side: the key first, then its words
  const kx = X(89), lx = X(114);
  grp(fade(t, k0 + 0.5, 0.4), () => { line(kx - 11, 236, kx + 11, 236, C.you, 3, [6, 4]); plate('the hand = the orbit', lx, 236, C.you, 24, AL('left')); });
  grp(fade(t, cue('a7', 1) + 0.2, 0.4), () => { dot(kx, 300, 9, hx(C.ink2, '88')); plate('the record = the Earth', lx, 300, C.text, 24, AL('left')); });
}

/* ------------------------------------------------------------------ A4 + B: the Earth from above the north pole */
const PV = { cx: 320, cy: 330, R: 175, rho: 1.16, NI: 20 };            // cx is the Hebrew centre; pvX() on screen (960 in English)
const pvX = () => X(W - PV.cx);
const PHI0 = -20 * D2R;                                // the direction in space (canvas angle) of the satellite at the top of its track
function lapB1(t) { return smooth(t, S('b1') + 0.25, E('b1') - 0.6 - S('b1') - 0.25); }
function spinP(t) {                                    // the Earth's turn (deg) from above the pole: a8 turning, stop in T1, one lap in b1, turns in b3
  const a8 = S('a8'), t1 = S('T1'), d = S('b1') + 0.2 - t1;
  let s = 15 * (Math.min(t, t1) - a8);
  if (t > t1) { const u = Math.min(1, (t - t1) / d); s += 15 * d * (u - u * u / 2); }
  s += SHIFT * lapB1(t);
  const b0 = S('b3') + 0.3, rate = 360 / (cue('b3', 0) - b0 - 0.25);
  s += rate * ramp(t - b0, 0.5);
  return s;
}
const SPIN_B1 = () => spinP(S('b2'));
const ringP = (sp) => ({ T: 360, inc: INC_ISS, lon0: PV.NI - sp, rot: 0 });
const PIN_B = () => G3.sub(ringP(spinP(S('b1') + 0.25)), 90);
function pole(sp, o) { o = o || {}; return globe3(pvX(), PV.cy, PV.R, { lat0: 90, lon0: -sp }, { gridA: 0.9, coastA: o.coastA }); }
function sceneA8(t) {
  const M = worldMap(RX(90, 580), 186, 580, 290), o = OA();      // beside the pole view, on the other side (610 in Hebrew)
  for (let n = 0; n < 3; n++) trackOn(M, o, n * o.T, (n + 1) * o.T, 1, rgba(C.b, [0.45, 0.7, 1][n]), 2.5);
  for (let n = 0; n < 3; n++) lapBadge(M, o, n, C.b, 1, 0);
  const km = cue('a8', 1), xa = M.X(L1) - 4, xb = M.X(L1 - 2 * SHIFT) - 30, y = M.Y(0) + 34;
  if (t > km - 0.1) {
    grp(fade(t, km - 0.1, 0.3), () => card(xb - 16, y - 18, xa - xb + 32, 36, null, 'cc'));
    arrowP(xa, y, xb, y, smooth(t, km - 0.1, 0.6), C.star, 3.5);
    grp(fade(t, km + 0.3, 0.4), () => plate('always west', (xa + xb) / 2, y + 38, C.star, 22));
  }
}
function poleScene(t) {                                // a8 to b3: the turning Earth seen from above the north pole
  const sp = spinP(t), G = pole(sp), ke = cue('a8', 0);
  // a8: east is counter-clockwise
  if (t < S('b1') + 0.3) grp(fade(t, ke - 0.1, 0.3) * fadeOut(t, S('b1'), 0.4), () => {
    // English: the map stands on the left, so the arrow and its label go on the right (still counter-clockwise)
    const pts = HE ? arcPts(pvX(), PV.cy, PV.R + 24, 218 * D2R, 142 * D2R, 30) : arcPts(pvX(), PV.cy, PV.R + 24, 38 * D2R, -38 * D2R, 30);
    polyArrow(pts, C.star, 3.5, smooth(t, ke - 0.1, 0.8));
    if (HE) plate('eastward', pvX() - PV.R - 40, PV.cy, C.star, 22, 'right');
    else plate('eastward', pvX() + 168, PV.cy - PV.R + 22, C.star, 22, 'left');   // above the arrowhead, clear of the frame edge
  });
  if (t < S('b1') - 0.3) return;
  // b1 to b3: the ring, the satellite, the pin; the wedge of one lap
  const ring = ringP(sp), aR = fade(t, S('b1') - 0.2, 0.5), b2 = S('b2'), b3 = S('b3');
  const uSat = 90 + 360 * lapB1(t) + 360 * smooth(t, S('b2') + 0.3, cue('b2', 1) - S('b2') - 0.3), aSat = aR * mixN(1, 0.25, fade(t, b3, 0.6));
  grp(aSat, () => {
    ringOn(G, INC_ISS, ring.lon0, PV.rho, C.you, 2, 0.3);
    // b2: the lap of the period, traced on the ring
    const k0 = S('b2') + 0.3, k1 = cue('b2', 1);
    if (t > k0 && t < E('b2') + 0.6) {
      const u1 = 90 + 360 * smooth(t, k0, k1 - k0), pts = []; for (let u = 90; u <= u1; u += 3) pts.push(G3.sub(ring, u));
      grp(fadeOut(t, E('b2'), 0.6), () => { if (pts.length > 1) G.path(pts, C.you, 5, { rho: PV.rho, back: rgba(C.you, 0.4) }); });
    }
    const s = G3.sub(ring, uSat); satOn(G, s[0], s[1], PV.rho);
    const Q = G.P(s[0], s[1], 1); if (Q.z > 0.05) subDot(Q.x, Q.y, 0.9);
  });
  const pin = PIN_B(), PP = G.P(pin[0], pin[1], 1), phiPin = Math.atan2(PP.y - PV.cy, PP.x - pvX());
  // the direction in space where the lap started (fixed) and the direction of the pin (turns with the ground)
  const aW = aR * mixN(1, 0.55, fade(t, b2, 0.6)) * fadeOut(t, b3, 0.5);
  if (aW > 0) grp(aW, () => {
    line(pvX(), PV.cy, pvX() + (PV.R + 34) * Math.cos(PHI0), PV.cy + (PV.R + 34) * Math.sin(PHI0), rgba(C.text, 0.8), 1.6, [6, 5]);
    if (t > S('b1') + 0.3) line(pvX(), PV.cy, pvX() + PV.R * Math.cos(phiPin), PV.cy + PV.R * Math.sin(phiPin), C.c, 2.4);
    const kw = cue('b1', 0);
    wedge(pvX(), PV.cy, PV.R, PHI0, phiPin, C.star, 0.3 * fade(t, kw - 0.1, 0.5));
    if (t > kw - 0.1) angleArc(pvX(), PV.cy, PV.R * 0.55, PHI0 + Math.PI / 2, phiPin + Math.PI / 2, C.star, fade(t, kw - 0.1, 0.5));
  });
  if (PP.z > 0) popAt(pop(t, S('b1') + 0.0, 0.35), PP.x, PP.y, () => pinMark(PP.x, PP.y, C.c, null, 1));
  // b3: one turn against a fixed star
  if (t > b3 - 0.2) {
    const phiS = PHI0 - SHIFT * D2R, sx = pvX() + (PV.R + 74) * Math.cos(phiS), sy = PV.cy + (PV.R + 74) * Math.sin(phiS), a = fade(t, b3 - 0.2, 0.5);
    grp(a, () => { line(pvX(), PV.cy, sx, sy, rgba(C.star, 0.7), 1.6, [6, 5]); brightStar(sx, sy, 6, 1); });
    const b0 = b3 + 0.3, turned = (spinP(t) - spinP(b0)) * D2R;
    if (turned > 0) grp(a, () => {
      ctx.save(); ctx.strokeStyle = rgba(C.c, 0.85); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(pvX(), PV.cy, PV.R + 14, phiS - Math.min(turned, 2 * Math.PI), phiS); ctx.stroke(); ctx.restore();
    });
    ping(sx, sy, t, cue('b3', 0) - 0.05, C.star, 30); ping(PP.x, PP.y - 22, t, cue('b3', 0) - 0.05, C.c, 30);
  }
}
function sceneBcol(t) {                                // the reading column of b1 to b4: the label of the wedge, the two readouts
  const x = XC(), b1 = S('b1');
  grp(window01(t, cue('b1', 0) - 0.05, S('b3') + 0.5, 0.4, 0.5), () => {
    const w = plate('the angle the Earth turns in one lap', x, 128, C.star, 22), a = PHI0 - SHIFT * D2R / 2, ex = pvX() + PV.R * 0.8 * Math.cos(a), ey = PV.cy + PV.R * 0.8 * Math.sin(a);
    line(HE ? x - w / 2 - 12 : x + w / 2 + 12, 128, ex, ey, rgba(C.star, 0.6), 1.4, [4, 4]); dot(ex, ey, 3, C.star);     // from the end that faces the picture
  });
  grp(window01(t, cue('b2', 0) - 0.1, S('b5') + 0.3, 0.4, 0.5), () => valueCard(T('orbital period'), T('92.8 min'), x, 262, C.you, 300, 1, fade(t, cue('b2', 1) - 0.05, 0.35)));
  grp(window01(t, cue('b3', 0) - 0.15, S('b5') + 0.3, 0.4, 0.5), () =>
    valueCard(T('sidereal day'), T('23 h · 56 min · 4 s'), x, 408, C.c, 460, fade(t, cue('b3', 1) - 0.05, 0.4), fade(t, cue('b3', 0) - 0.05, 0.35), F.SN(30)));
}

/* ------------------------------------------------------------------ B: 24 hours, a bit more than one turn (the Sun and Earth sketch) */
const SK = { sx: 92, sy: 330, Ro: 400, th1: 24, th2: -24, re: 44 };     // sx: the Sun in Hebrew; skX() on screen (the Sun stays on the left of the sketch)
const skX = () => HE ? SK.sx : SK.sx + 640;
function sceneB4(t) {
  const { sy, Ro, re } = SK, sx = skX(), b4 = S('b4'), k0 = cue('b4', 0), k1 = cue('b4', 1);
  const P = (th) => [sx + Ro * Math.cos(th * D2R), sy + Ro * Math.sin(th * D2R)];
  // the Sun and a piece of the Earth's path around it
  const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 120); g.addColorStop(0, rgba(C.starHot, 0.9)); g.addColorStop(0.35, rgba(C.star, 0.45)); g.addColorStop(1, rgba(C.star, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, 120, 0, 2 * Math.PI); ctx.fill(); dot(sx, sy, 34, C.starHot);
  plate('the Sun', sx, sy + 62, C.star, 19);
  ctx.save(); ctx.strokeStyle = rgba(C.ink2, 0.5); ctx.lineWidth = 1.6; ctx.setLineDash([5, 7]); ctx.beginPath(); ctx.arc(sx, sy, Ro, -46 * D2R, 46 * D2R); ctx.stroke(); ctx.restore();
  // the Earth goes one day along its path and turns a bit more than once (the angles are exaggerated)
  const f = smooth(t, b4 + 0.5, k0 - b4 - 0.4), th = SK.th1 + (SK.th2 - SK.th1) * f, E1 = P(SK.th1), E2 = P(th);
  const pinAng = (SK.th1 + 180 - (360 + SK.th1 - SK.th2) * f) * D2R;
  const drawEarth = (c, ang, a) => grp(a, () => { earth(c[0], c[1], re); line(c[0], c[1], c[0] + (re + 10) * Math.cos(ang), c[1] + (re + 10) * Math.sin(ang), C.c, 3); dot(c[0] + (re + 10) * Math.cos(ang), c[1] + (re + 10) * Math.sin(ang), 5, C.c); });
  if (f > 0.02) drawEarth(E1, (SK.th1 + 180) * D2R, 0.45);
  if (f > 0 && f < 1) polyArrow(arcPts(sx, sy, Ro + 26, SK.th1 * D2R - 0.02, th * D2R, 20), rgba(C.ink2, 0.8), 2, 1);
  drawEarth(E2, pinAng, 1);
  // [שהשמש]: both pins face the Sun
  if (t > k0 - 0.1) grp(fade(t, k0 - 0.1, 0.5), () => {
    [[E1, SK.th1], [P(SK.th2), SK.th2]].forEach(([c, a]) => { const ang = (a + 180) * D2R; line(c[0] + (re + 14) * Math.cos(ang), c[1] + (re + 14) * Math.sin(ang), sx + 40 * Math.cos(a * D2R), sy + 40 * Math.sin(a * D2R), rgba(C.star, 0.75), 1.6, [5, 5]); });
    plate('24 h: relative to the Sun', sx + 340, sy, C.star, 21, 'right');
  });
  // [קצת]: where the pin points after exactly one turn, and the extra bit
  const c2 = P(SK.th2), aSid = (SK.th1 + 180) * D2R, aSun = (SK.th2 + 180) * D2R;
  if (t > k1 - 1.8) grp(fade(t, k1 - 1.8, 0.5), () => {
    line(c2[0], c2[1], c2[0] + (re + 58) * Math.cos(aSid), c2[1] + (re + 58) * Math.sin(aSid), rgba(C.text, 0.85), 2, [5, 4]);
    plate('one turn', c2[0] + (re + 50) * Math.cos(aSid) - 8, c2[1] + (re + 50) * Math.sin(aSid) - 18, C.text, 17, 'right');
  });
  if (t > k1 - 0.1) {
    const p = smooth(t, k1 - 0.1, 0.6);
    ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c2[0], c2[1], re + 30, aSun, aSun + (aSid - aSun) * p); ctx.stroke(); ctx.restore();
    grp(fade(t, k1 + 0.2, 0.4), () => plate('≈ 1° more', c2[0] - re - 46, c2[1] + 4, C.star, 22, 'right'));
  }
}

/* ------------------------------------------------------------------ B: the formula, 23.3°, 2,600 km */
function sceneB5pole(t) {                              // the Earth from above the pole again, with the wedge of one lap
  const sp = SPIN_B1(), G = pole(sp), pin = PIN_B(), PP = G.P(pin[0], pin[1], 1), phiPin = Math.atan2(PP.y - PV.cy, PP.x - pvX());
  line(pvX(), PV.cy, pvX() + (PV.R + 34) * Math.cos(PHI0), PV.cy + (PV.R + 34) * Math.sin(PHI0), rgba(C.text, 0.8), 1.6, [6, 5]);
  line(pvX(), PV.cy, pvX() + PV.R * Math.cos(phiPin), PV.cy + PV.R * Math.sin(phiPin), C.c, 2.4);
  const kx = cue('b5', 1), pu = lin(t, kx, 1.0);
  wedge(pvX(), PV.cy, PV.R, PHI0, phiPin, C.star, 0.3 + 0.35 * Math.sin(Math.PI * pu));
  angleArc(pvX(), PV.cy, PV.R * 0.55, PHI0 + Math.PI / 2, phiPin + Math.PI / 2, C.star, 1);
  pinMark(PP.x, PP.y, C.c, null, 1);
  // [כפול]: the whole turn, 360°
  if (t > kx - 0.1) { const p = smooth(t, kx - 0.1, 1.0); ctx.save(); ctx.strokeStyle = rgba(C.star, 0.8); ctx.lineWidth = 2.5; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.arc(pvX(), PV.cy, PV.R + 16, PHI0, PHI0 - 2 * Math.PI * p, true); ctx.stroke(); ctx.restore();
    grp(fade(t, kx + 0.6, 0.4), () => plate('360°', pvX() - PV.R - 28, PV.cy - 70, C.star, 22, 'right')); }
  // b6 [עשרים]: the wedge is 23.3°
  const k3 = cue('b6', 0);
  grp(fade(t, k3, 0.4), () => { const a = (PHI0 + phiPin) / 2; plate('23.3°', pvX() + (PV.R + 46) * Math.cos(a), PV.cy + (PV.R + 46) * Math.sin(a), C.star, 22); });
}
function formulaItems(t) {      // the Hebrew denominator takes the article (היממה הכוכבית); the card label of b3 does not
  const a = fade(t, cue('b5', 1) - 0.05, 0.4);
  return ['shift', '=', ['/', 'orbital period', HE ? 'היממה הכוכבית' : 'sidereal day'], { v: '×', a: a }, { v: '360°', a: a }];
}
function sceneB5col(t) {
  const x = XC(), b5 = S('b5'), k0 = cue('b5', 0);
  grp(window01(t, b5 - 0.1, S('b7') + 0.2, 0.5, 0.5), () => {
    wordFormulaCard(formulaItems(t), x, 160, 32, C.text);
    // [החלק]: the sidereal day as a bar, the lap a slice of it (time runs left to right)
    if (t > k0 - 0.2) grp(fade(t, k0 - 0.2, 0.4), () => {
      const w = 440, x0 = x - w / 2, y = 330, f = 92.8 / 1436.07 * smooth(t, k0, 0.7);
      ctx.save(); rrect(x0, y - 13, w, 26, 6); ctx.fillStyle = hx(C.panel3, 'ee'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      ctx.fillStyle = C.you; ctx.fillRect(x0 + 1, y - 12, Math.max(0, w * f - 1), 24);
      line(x0 + w * 92.8 / 1436.07, y - 22, x0 + w * 92.8 / 1436.07, y + 18, C.you, 1.5);
      grp(fade(t, k0 + 0.3, 0.4), () => text(T('92.8 min: one lap'), x0, y - 38, C.you, F.UI(19, 700), 'left'));
      text(T('1,436 min: sidereal day'), x0 + w, y + 36, C.ink2, F.UI(19, 700), 'right');
    });
  });
  // b6 [עשרים]: the result
  const k3 = cue('b6', 0);
  grp(window01(t, k3 - 0.05, S('b7') + 0.2, 0.4, 0.5), () => {
    popAt(pop(t, k3 - 0.05, 0.4), x, 452, () => { text('23.3°', x, 452, C.star, F.SN(64)); text(T('for the space station'), x, 504, C.ink2, F.UI(20, 700)); });
  });
}
const GB6 = { cx: 320, cy: 330, R: 220, view: { lat0: 24, lon0: 22 } };   // cx: Hebrew; X(W - cx) on screen
function sceneB6globe(t) {
  const G = globe3(X(W - GB6.cx), GB6.cy, GB6.R, GB6.view), o = issOrbit(33.3), k0 = cue('b6', 0) + 1.5;
  const lapsPts = [trackPts(o, -0.2 * o.T, 0.2 * o.T, 20), trackPts(o, 0.8 * o.T, 1.2 * o.T, 20)];
  lapsPts.forEach((pts, i) => {
    const p = smooth(t, k0 + 0.2 + 0.9 * i, 1.0), n = Math.max(2, Math.round(pts.length * p));
    if (p > 0) surfPath(G, pts.slice(0, n), rgba(C.b, i ? 1 : 0.7), 3, 0);
  });
  [0, 1].forEach((n) => { const lon = G3.wrap(33.3 - SHIFT * n), Q = G.P(0, lon, 1); popAt(pop(t, k0 + 0.2 + 0.9 * n, 0.35), Q.x, Q.y, () => { dot(Q.x, Q.y, 11, C.b); circle(Q.x, Q.y, 11, C.sky, 1.5); text(String(n + 1), Q.x, Q.y + 1, C.sky, F.SN(14)); }); });
  // [כאלפיים]: the distance between the two crossings on the equator
  const A = G.P(0, 33.3 - 1.2, 1), B = G.P(0, 33.3 - SHIFT + 1.2, 1), k1 = cue('b6', 1);
  if (t > k1 - 0.1) dim(A.x, A.y + 24, B.x, B.y + 24, smooth(t, k1 - 0.1, 0.6), T('≈ 2,600 km'), (A.x + B.x) / 2, (A.y + B.y) / 2 + 52, 'center', F.SN(24), C.star);
  // [מתל]: about the distance from Tel Aviv to Milan
  const k2 = cue('b6', 2);
  if (t > k2 - 0.1) {
    const a = CITY.telaviv, b = CITY.milan, p = smooth(t, k2, 0.8), pts = [];
    for (let i = 0; i <= 30 * p; i++) pts.push([a[0] + (b[0] - a[0]) * i / 30, a[1] + (b[1] - a[1]) * i / 30]);
    if (pts.length > 1) surfPath(G, pts, C.star, 3, 0);
    cityDot(G, 'telaviv', 'right', fade(t, k2 - 0.1, 0.3));
    cityDot(G, 'milan', 'left', fade(t, k2 + 0.6, 0.3));
  }
}

/* ------------------------------------------------------------------ B: the low orbits, the drift of the plane */
const SV = { cx: 300, cy: 330, R: 105, rr: [140, 168, 222] };      // cx: Hebrew; X(W - cx) on screen
function sceneB7(t) {
  const k0 = cue('b7', 0), k1 = cue('b7', 1), x = XC(), ys = [400, 304, 208], cx = X(W - SV.cx);
  const labels = ['200 km · 22.1°', '420 km · 23.3°', '2,000 km · 31.8°'];
  earth(cx, SV.cy, SV.R);
  SV.rr.forEach((r, i) => {
    const a = fade(t, k0 + 0.8 * i - 0.1, 0.4); if (a <= 0) return;
    grp(a, () => {
      circle(cx, SV.cy, r, rgba(C.you, i === 1 ? 0.75 : 0.4), i === 1 ? 2.2 : 1.6, i === 1 ? null : [5, 5]);
      const w = 70 * Math.pow(r / SV.rr[0], -1.5) * D2R, th = -Math.PI / 2 + w * (t - k0) + i * 2.1;
      sat(cx + r * Math.cos(th), SV.cy + r * Math.sin(th), i === 1 ? 1 : 0.4);
    });
    popAt(pop(t, k0 + 0.8 * i - 0.1, 0.4), x, ys[i], () => numChip(T(labels[i]), x, ys[i], i === 1 ? C.you : C.text));
  });
  vbrace(HE ? x - 152 : x + 152, ys[2] - 30, ys[0] + 30, '22° to 32°', C.star, HE ? 'left' : 'right', fade(t, k1 - 0.05, 0.5));   // between the chips and the picture
}
const GB8 = { cx: 320, cy: 330, R: 200, N0: 40 };                      // cx: Hebrew; X(W - cx) on screen
function sceneB8(t) {
  const k0 = cue('b8', 0), k1 = cue('b8', 1), G = globe3(X(W - GB8.cx), GB8.cy, GB8.R, { lat0: 25, lon0: 20 });
  const drift = 30 * smooth(t, k0, 3.2), node = GB8.N0 - drift;
  if (t > k0) grp(fade(t, k0, 0.4), () => G.path(ringPts(INC_ISS, GB8.N0), rgba(C.you, 0.4), 1.6, { rho: RHO_RING, dash: [5, 6] }));
  ringOn(G, INC_ISS, node, RHO_RING, C.you, 2.4);
  const s = G3.sub({ T: 360, inc: INC_ISS, lon0: node, rot: 0 }, 60 * (t - S('b8')) + 20); satOn(G, s[0], s[1], RHO_RING);
  if (t > k0 - 0.1) grp(fade(t, k0 - 0.1, 0.3), () => {
    surfArrow(G, latArc(-8, GB8.N0 + 4, GB8.N0 - 34), C.star, 3.5, smooth(t, k0, 1.2));
    const Q = G.P(-8, GB8.N0 - 34, 1); plate('westward', Q.x - 14, Q.y + 28, C.star, 20, 'right');
  });
  const x = XC();
  popAt(pop(t, k1 - 0.05, 0.4), x, 262, () => numChip(T('+⅓° per lap'), x, 262, C.star));
  const k5 = E('b8') - 2.1;
  popAt(pop(t, k5, 0.4), x, 352, () => { chip(T('more on that in topic 5'), x, 352, C.ink2); });
}

/* ------------------------------------------------------------------ C: laps per day, GPS, the geostationary point, the rule */
const MC = { x: 440, y: 130, w: 800, h: 400 };                         // x: English; RX(x, w) on screen (40 in Hebrew)
const mcX = () => RX(MC.x, MC.w);
const LC = 140, OC = () => issOrbit(LC);
function tauC(t) {                                     // satellite time (s) of the station's day in c1 and c2
  const c1 = S('c1'), kt = cue('c1', 2);
  if (t < kt) return 0.65 * T_ISS * smooth(t, c1 + 0.3, kt - c1 - 0.3);
  return 0.65 * T_ISS + (86400 - 0.65 * T_ISS) * smooth(t, kt, 3.0);
}
function dayTrack(M, o, d, p, col, w) {
  if (p <= 0) return null;
  return trackOn(M, o, d * 86400, (d + 1) * 86400, p, col, w);
}
function sceneC12(t) {
  const M = worldMap(mcX(), MC.y, MC.w, MC.h), o = OC(), tau = tauC(t);
  const end = trackOn(M, o, 0, Math.max(1, tau), 1, C.b, 2.4);
  const k0 = cue('c2', 0), k1 = cue('c2', 1);
  const p2 = smooth(t, k0 - 0.4, 2.6), p34 = smooth(t, k1, 2.4);
  const e2 = dayTrack(M, o, 1, p2, rgba(C.b, 0.45), 2.2);
  dayTrack(M, o, 2, p34, rgba(C.b, 0.3), 2); const e4 = dayTrack(M, o, 3, p34, rgba(C.b, 0.3), 2);
  const head = p34 > 0 && p34 < 1 ? e4 : p2 > 0 && p2 < 1 ? e2 : tau < 86400 - 1 ? end : null;
  if (head) subDot(M.X(head[1]), M.Y(head[0]));
  // [בתוך]: the crossings of the second day fall in the gaps of the first
  if (t > k0 + 0.6) {
    const y = M.Y(0);
    for (let k = 0; k < 16; k++) { const x = M.X(G3.wrap(LC - SHIFT * k)); popAt(pop(t, k0 + 0.6 + 0.03 * k, 0.3), x, y, () => line(x, y - 11, x, y + 11, C.b, 3)); }
    for (let k = 16; k < 31; k++) { const x = M.X(G3.wrap(LC - SHIFT * k)); popAt(pop(t, k0 + 1.4 + 0.03 * (k - 16), 0.3), x, y, () => line(x, y - 11, x, y + 11, mix(C.b, C.text, 0.55), 3)); }
  }
}
function sceneC1col(t) {
  const x = XC2(), k0 = cue('c1', 0), k1 = cue('c1', 1), kd = k0 + 0.42 * (k1 - k0);
  grp(window01(t, S('c1') - 0.4, S('c3') + 0.3, 0.4, 0.5), () => chip(T('space station'), X(40), 160, C.you, AL('left')));
  grp(window01(t, k0 - 0.1, S('c3') + 0.3, 0.4, 0.5), () => {
    const cw = HE ? 404 : 356;                       // the Hebrew labels are wider
    card(x - cw / 2, 214, cw, 150, null, 'e0');
    const f = F.SN(36), parts = [['1,440', 1, T('min per day')], ['÷', fade(t, kd, 0.35)], ['92.8', fade(t, kd, 0.35), T('min per lap')], ['=', fade(t, k1 - 0.05, 0.35)], ['15.5', fade(t, k1 - 0.05, 0.35), T('laps per day')]];
    const ws = parts.map((q) => measure(q[0], f) + (q[2] ? 0 : 0)), gap = 18, W = ws.reduce((s, w) => s + w, 0) + gap * (parts.length - 1);
    let cx = x - W / 2;
    parts.forEach((q, i) => {
      const mx = cx + ws[i] / 2; cx += ws[i] + gap;
      if (q[1] <= 0) return;
      grp(q[1], () => { text(q[0], mx, 270, i === 4 ? C.star : C.text, f); if (q[2]) text(q[2], mx, 318, i === 4 ? C.star : C.muted, F.UI(15, 700)); });
    });
  });
}
function sceneC3(t) {
  const M = worldMap(mcX(), MC.y, MC.w, MC.h), o = { T: T_GPS, inc: 55, lon0: 60 };
  const k0 = cue('c3', 0), k1 = cue('c3', 1), k2 = cue('c3', 2), k3 = cue('c3', 3);
  const p1 = smooth(t, k0 + 0.3, k1 - k0 - 0.3), p2 = smooth(t, k1, 2.8);
  const pu = lin(t, k3, 2.6), glow = pu > 0 && pu < 1 ? Math.sin(Math.PI * pu) : 0;
  if (glow > 0) { trackOn(M, o, 0, T_GPS, 1, rgba(C.b, 0.35 * glow), 3 + 8 * glow); trackOn(M, o, T_GPS, 2 * T_GPS, 1, rgba(C.b, 0.35 * glow), 3 + 8 * glow); }
  const e1 = trackOn(M, o, 0, T_GPS, p1, C.b, 3), e2 = trackOn(M, o, T_GPS, 2 * T_GPS, p2, C.b, 3);
  [0, 1].forEach((n) => { const x = M.X(G3.wrap(60 - 180 * n)), y = M.Y(0); popAt(pop(t, n ? k1 : k0 + 0.3, 0.35), x, y, () => lapBadge(M, o, n, C.b, 1, 0)); });
  const head = p2 > 0 && p2 < 1 ? e2 : p1 > 0 && p1 < 1 ? e1 : null;
  if (head) subDot(M.X(head[1]), M.Y(head[0]));
  // [חוזר]: the next day runs on the same line
  if (pu > 0 && pu < 1) { const q = G3.sub(o, 2 * T_GPS * eio3(pu)); subDot(M.X(q[1]), M.Y(q[0])); }
  // [חצי]: half a turn between the two laps
  if (t > k2 - 0.1) {
    const xa = M.X(60) - 14, xb = M.X(-120) + 14, y = M.Y(0) + 34;
    grp(fade(t, k2 - 0.1, 0.3), () => card(xb - 14, y - 18, xa - xb + 28, 36, null, 'cc'));
    arrowP(xa, y, xb, y, smooth(t, k2 - 0.1, 0.7), C.star, 3.5);
    grp(fade(t, k2 + 0.3, 0.4), () => plate('180°', (xa + xb) / 2, y + 36, C.star, 24));
  }
  const xc = XC2();
  popAt(pop(t, k0, 0.4), X(40), 160, () => chip(T('GPS · 20,200 km'), X(40), 160, C.you, AL('left')));
  popAt(pop(t, k1 + 0.1, 0.4), xc, 262, () => numChip(T('2 laps per sidereal day'), xc, 262, C.text));
  popAt(pop(t, k3 + 0.2, 0.4), xc, 352, () => chip(T('the same track every day'), xc, 352, C.b));
}
const LG = 25;
function sceneC4(t) {
  const c4 = S('c4'), k1 = cue('c4', 1), k2 = cue('c4', 2);
  const G = globe3(262, 340, 160, { lat0: 12, lon0: LG + 50 - 10 * (t - c4) });
  ringOn(G, 0, 0, 1.6, C.you, 2, 0.3);
  const SP = satOn(G, 0, LG, 1.6);
  if (t > k1 - 0.1) {
    const Q = G.P(0, LG, 1), p = smooth(t, k1 - 0.1, 0.6);
    line(SP.x, SP.y, SP.x + (Q.x - SP.x) * p, SP.y + (Q.y - SP.y) * p, C.a, 2.6, [5, 4]);
    if (p > 0.9) subDot(Q.x, Q.y);
    for (let k = 0; k < 4; k++) ping(Q.x, Q.y, t, k1 + 0.5 + 1.1 * k, C.you, 22);
    grp(fade(t, k1 + 0.3, 0.4), () => HE ? plate('always above the same point', Q.x, Q.y + 40, C.you, 19)
      : plate('always above the same point', Q.x + 24, Q.y + 40, C.you, 19, 'right'));   // the longer English label ends before the map
  }
  const am = fade(t, k1 + 0.4, 0.6);
  if (am > 0) grp(am, () => {
    const M = worldMap(540, 210, 640, 320);
    if (t > k2 - 0.1) {
      const x = M.X(LG), y = M.Y(0);
      popAt(pop(t, k2 - 0.1, 0.4), x, y, () => { const g = ctx.createRadialGradient(x, y, 0, x, y, 30); g.addColorStop(0, rgba(C.you, 0.5)); g.addColorStop(1, rgba(C.you, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 30, 0, 2 * Math.PI); ctx.fill(); subDot(x, y); });
      ping(x, y, t, k2 + 0.3, C.you, 30);
      grp(fade(t, k2 + 0.2, 0.4), () => plate('the track: a single point', x, y - 40, C.you, 20));
    }
  });
  popAt(pop(t, cue('c4', 0), 0.4), X(40), 160, () => chip(T('geostationary · 35,786 km'), X(40), 160, C.you, AL('left')));
}
function loopIcon(x, y, r, ang, col) {                 // a circular arrow (the track repeats)
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, ang, ang + 1.65 * Math.PI); ctx.stroke(); ctx.restore();
  const a = ang + 1.65 * Math.PI; G3.head(ctx, x + r * Math.cos(a), y + r * Math.sin(a), a + Math.PI / 2, col, 9);
}
function sceneC56(t) {
  const c5 = S('c5'), k0 = cue('c5', 0), k1 = cue('c5', 1), k2 = cue('c5', 2);
  kicker(T('THE RULE'), 640, 126, C.star);
  card(250, 162, 780, 252, null, 'e0');
  grp(fade(t, k0 - 0.05, 0.4), () => text(T('a whole number of laps'), 640, 214, C.text, F.UI(36, 700)));
  grp(fade(t, k1 - 0.05, 0.4), () => text(T('= a whole number of days'), 640, 284, C.text, F.UI(36, 700)));
  grp(fade(t, k2 - 0.05, 0.4), () => { const s3 = T('→ the track repeats itself'), w = measure(s3, F.UI(36, 700)); text(s3, 640, 358, C.b, F.UI(36, 700)); loopIcon(X(640 + w / 2 + 34), 358, 17, 2.4 * (t - k2), C.b); });
  // c6: Sentinel-2, 143 laps in 10 days
  const c6 = S('c6'), km = cue('c6', 0);
  if (t > c6) {
    // the two chips in reading order: the satellite first, then its numbers
    const f = F.SN(30), s1 = T('Sentinel-2'), s2 = T('143 laps = 10 days'), w1 = measure(s1, F.LABEL) + 28, w2 = measure(s2, f) + 44, gap = 18, hw = (w1 + gap + w2) / 2;
    const xr = 640 + hw, xl = 640 - hw, an = HE ? 'right' : 'left';
    const x1 = HE ? xr : xl, x2 = HE ? xr - w1 - gap : xl + w1 + gap, c1x = HE ? xr - w1 / 2 : xl + w1 / 2, c2x = HE ? xr - w1 - gap - w2 / 2 : xl + w1 + gap + w2 / 2;
    popAt(pop(t, c6 + 0.15, 0.4), c1x, 466, () => chip(s1, x1, 466, C.you, an));
    popAt(pop(t, km - 0.05, 0.4), c2x, 466, () => numChip(s2, x2, 466, C.text, an));
    // ten days fill as the laps are counted (time runs left to right)
    if (t > km) grp(fade(t, km, 0.4), () => {
      const x0 = 440, w = 400, y = 538, p = smooth(t, km + 0.2, 2.4);
      for (let d = 0; d < 10; d++) {
        const xa = x0 + w * d / 10 + 2, ww = w / 10 - 4, fill = clamp(p * 10 - d);
        ctx.save(); rrect(xa, y - 12, ww, 24, 4); ctx.fillStyle = hx(C.panel3, 'ee'); ctx.fill(); ctx.restore();
        if (fill > 0) { ctx.fillStyle = rgba(C.b, 0.85); ctx.fillRect(xa, y - 12, ww * fill, 24); }
      }
      text(String(Math.round(143 * p)), x0 + w * p, y - 30, C.text, F.SN(18));
      if (p >= 1) { loopIcon(x0 + w + 30, y, 13, 2.4 * (t - km), C.b); }
    });
  }
}

/* ------------------------------------------------------------------ D: three things to take away, the next topic */
function iconFixed(x, y, k) {
  const sp = 30 * k, G = globe3(x, y - 6, 26, { lat0: 20, lon0: -sp }, { gridA: 0.6, coastA: 0.6 });
  ringOn(G, INC_ISS, 10 - sp, 1.3, C.you, 1.8, 0.35);
  arrowP(x - 30, y + 34, x + 30, y + 34, smooth(k, 0.2, 0.7), C.star, 2.5);
}
function iconWedge(x, y, k) {
  earth(x, y, 28);
  const a0 = -Math.PI / 2, a1 = a0 - SHIFT * D2R * smooth(k, 0.2, 0.8);
  wedge(x, y, 28, a0, a1, C.star, 0.5); line(x, y, x + 28 * Math.cos(a0), y + 28 * Math.sin(a0), C.text, 1.6, [3, 3]); line(x, y, x + 28 * Math.cos(a1), y + 28 * Math.sin(a1), C.c, 2);
}
function iconRepeat(x, y, k) {
  ctx.save(); rrect(x - 50, y - 28, 100, 56, 4); ctx.fillStyle = C.sky; ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  const o = { T: T_GPS, inc: 55, lon0: 60 }, P = (q) => [x - 50 + 100 * (q[1] + 180) / 360, y - 28 + 56 * (90 - q[0]) / 180], pts = [];
  for (let s = 0; s <= 2 * T_GPS; s += T_GPS / 60) pts.push(G3.sub(o, s));
  ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath();
  pts.forEach((q, i) => { const a = P(q); if (i && Math.abs(q[1] - pts[i - 1][1]) > 180) ctx.moveTo(a[0], a[1]); else i ? ctx.lineTo(a[0], a[1]) : ctx.moveTo(a[0], a[1]); });
  ctx.stroke(); ctx.restore();
  const q = G3.sub(o, ((k * 0.25) % 1) * 2 * T_GPS), a = P(q); dot(a[0], a[1], 3.5, C.you);
}
const OD = () => issOrbit(5);
function sceneD5(t) {
  const d5 = S('d5'), k0 = cue('d5', 0), M = worldMap(240, 58, 800, 400), o = OD();
  trackOn(M, o, 0, o.T, 1, C.b, 3);
  const tau = o.T * (0.02 + 0.1 * eo3(lin(t, d5 + 0.1, k0 - d5 - 0.1)) + 0.03 * lin(t, k0 + 1.6, E('d5') - k0 - 1.6)), q = G3.sub(o, tau), x = M.X(q[1]), y = M.Y(q[0]);
  const lift = smooth(t, k0 - 0.05, 0.9), sy = y - 110 * lift, r = 46 * smooth(t, k0 + 0.4, 0.8);
  if (r > 1) {
    grp(fade(t, k0 + 0.4, 0.3), () => {
      ctx.save(); ctx.fillStyle = rgba(C.you, 0.22); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.42, 0, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      coneOfView(x, sy, x - r, y, x + r, y, C.b, 1);
      dim(x - r, y + r * 0.42 + 18, x + r, y + r * 0.42 + 18, smooth(t, k0 + 1.0, 0.6), '?', x, y + r * 0.42 + 46, 'center', F.SN(34), C.star);
    });
  }
  if (lift > 0) line(x, sy, x, y, C.a, 2, [4, 4]);
  subDot(x, y);
  sat(x, sy, 1);
  nextUp(t, cue('d5', 1) - 0.1, 'NEXT TOPIC', 'The footprint and the elevation angle', 506);
}
function sceneD(t) {
  const d5 = S('d5');
  const items = [
    (x, y) => { itemText('the orbit stays fixed, the Earth turns east', x, y - 20, C.text, 30); itemText('so each lap lies west of the last', x, y + 24, C.ink2, 26); iconFixed(X(1130), y, t - S('d2')); },
    (x, y) => { itemText('shift = 360° × orbital period ÷ sidereal day', x, y - 20, C.text, 30); itemText('space station: 23.3°', x, y + 24, C.ink2, 26); iconWedge(X(1130), y, t - S('d3')); },
    (x, y) => { itemText('14 to 16 laps a day', x, y - 20, C.text, 30); itemText('whole laps in whole days: the track repeats', x, y + 24, C.ink2, 26); iconRepeat(X(1130), y, t - S('d4')); }
  ];
  takeaways(t, S('d1') + 0.1, d5 + 0.2, items, [S('d2') + 0.1, S('d3') + 0.1, S('d4') + 0.1]);
  if (t >= d5 - 0.2) grp(fade(t, d5, 0.6), () => sceneD5(t));
}

/* ------------------------------------------------------------------ timeline of the scenes */
function win(t, t0, t1, fn, fi, fo) { if (t < t0 || t > t1) return; grp(window01(t, t0, t1, fi === undefined ? 0.5 : fi, fo === undefined ? 0.5 : fo), () => fn(t)); }
const VIDEO = makeVideo({
  init: function () {
    TAGS.push([S('a1') + 0.3, S('a5'), ['not to scale']]);
    TAGS.push([S('b1') + 0.3, S('b5'), ['not to scale']]);
    TAGS.push([S('b7') + 0.3, S('T2'), ['not to scale']]);
    TAGS.push([S('c4') + 0.3, S('c5'), ['not to scale']]);
    TAGS.push([cue('d5', 0), DUR, ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) sceneS(t);
    win(t, S('a1') - 0.3, S('a5') + 0.4, sceneAglobe, 0.5, 0.5);
    win(t, S('a5') - 0.1, S('a7') + 0.4, sceneAmap, 0.5, 0.5);
    win(t, S('a7') - 0.1, S('a8') + 0.4, sceneArecord, 0.5, 0.5);
    win(t, S('a8') - 0.1, S('T1') + 0.5, sceneA8, 0.5, 0.5);
    win(t, S('a8') - 0.1, S('b4') + 0.5, poleScene, 0.5, 0.5);
    win(t, S('b1') - 0.2, S('b5') + 0.4, sceneBcol, 0.01, 0.01);
    win(t, S('b4') - 0.1, S('b5') + 0.4, sceneB4, 0.5, 0.5);
    win(t, S('b5') - 0.2, cue('b6', 0) + 1.9, sceneB5pole, 0.5, 0.5);
    win(t, S('b5') - 0.2, S('b7') + 0.2, sceneB5col, 0.01, 0.01);
    win(t, cue('b6', 0) + 1.4, S('b7') + 0.3, sceneB6globe, 0.5, 0.5);
    win(t, S('b7') - 0.1, S('b8') + 0.4, sceneB7, 0.5, 0.5);
    win(t, S('b8') - 0.1, S('T2') + 0.5, sceneB8, 0.5, 0.5);
    win(t, S('T2') - 0.1, S('c3') + 0.5, sceneC12, 0.5, 0.5);
    win(t, S('T2') - 0.1, S('c3') + 0.5, sceneC1col, 0.01, 0.01);
    win(t, S('c3') - 0.1, S('c4') + 0.4, sceneC3, 0.5, 0.5);
    win(t, S('c4') - 0.1, S('c5') + 0.4, sceneC4, 0.5, 0.5);
    win(t, S('c5') - 0.1, S('T3') + 0.5, sceneC56, 0.5, 0.5);
    if (t >= S('T3') + 0.2) grp(fade(t, S('T3') + 0.2, 0.5), () => sceneD(t));
  }
});
window.VIDEO = VIDEO;
