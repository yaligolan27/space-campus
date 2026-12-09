/* Apollo chapter 3 opening video, "When does the satellite pass over me?" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch03_opening_script.py; storyboard: courses/apollo/chapters/03-ground-track-and-passes/
   videos/plan.md, section 5.1 (English terms: section 8.3). Timeline: courses/apollo/chapters/03-ground-track-and-passes/videos/
   opening/timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js, the chapter library sims/00-shared.js and ch03_kit.js.
   Scenes: S/A the evening sky looking north-west: a point of light crosses the whole sky (the station: 420 km, 27,600 km/h, a lap
   in an hour and a half) · B it does not come back the same way: a low pass 1:30 later, a grazing one 3:00 later, then hours; the
   flat map (it passes over an ocean, a far continent, the other side of the world), the same ring 15.5 times a day, a day strip
   with a few ticks; the question of the chapter (poster) · C for an operator it is the whole job: the line of sight, a few
   minutes, beyond the horizon · D the five questions of the chapter · E what is needed, what the learner will be able to do, the
   first question.
   The sky is computed with the chapter model (circular orbit, 420 km, 51.6°, rotating spherical Earth) for an observer at 32° N,
   35° E whose first pass goes through the zenith (docs/ch03_opening.py, facts f4 to f9): 10.8 min overhead; 98 min later 10.8° at
   azimuth 330°; then 1.5°; then 1.8° and 12.3°; then 72.3° about 8 h after the first; the strip shows one day of such passes.
   The sky, the map, the globe and the ground are diagrams (not mirrored); cards, chips, the panels of C, the list of D and the
   cards of E follow the reading order (X() / RX() / AL()). */
'use strict';
Object.assign(DICT, {
  'space station': 'תחנת החלל', 'height': 'גובה', '≈ 420 km': '≈ 420 ק״מ', 'speed': 'מהירות', '≈ 27,600 km/h': '≈ 27,600 קמ״ש',
  '≈ 1.5 h': '≈ שעה וחצי', '11° above the horizon': '11° מעל האופק', 'here': 'כאן', 'the other side of the world': 'הצד השני של העולם',
  'the same orbit': 'אותו מסלול', '15.5 laps a day': '15.5 הקפות ביממה', 'hours of the day': 'שעות היממה', 'up to about 10 min': 'עד כ-10 דקות',
  'CHAPTER 3 · THE ORBIT RELATIVE TO THE GROUND': 'פרק 3 · המסלול ביחס לקרקע', 'When does the satellite pass over me,': 'מתי הלוויין עובר מעליי,',
  'and for how long?': 'ולכמה זמן?', 'When does the satellite pass over me, and for how long?': 'מתי הלוויין עובר מעליי, ולכמה זמן?',
  'curiosity': 'סקרנות', 'work': 'עבודה', 'direct line of sight': 'קו ראייה ישיר', 'commands': 'פקודות', 'pictures': 'תמונות',
  'a few minutes': 'דקות ספורות', 'when?': 'מתי?', 'Chapter 2: relative to the stars': 'פרק 2: ביחס לכוכבים',
  'What line does it draw on the ground?': 'איזה קו הלוויין משרטט על הקרקע?', 'Why does the line shift from lap to lap?': 'למה הקו זז מהקפה להקפה?',
  'How far does it see, and from where is it seen?': 'כמה רחוק הוא רואה, ומאיפה רואים אותו?',
  'When is there contact, how long, how often?': 'מתי יש קשר, לכמה זמן, וכמה פעמים ביום?',
  'When is it light? Why does the pass time drift?': 'מתי יש אור, ולמה שעת המעבר נודדת?',
  'FROM EARLIER CHAPTERS': 'מהפרקים הקודמים', 'Orbital period': 'זמן המחזור', 'Inclination': 'הנטייה', 'equator': 'קו המשווה',
  'inclination': 'נטייה', 'deep dive': 'העמקה', 'Orbit': 'מסלול', 'Ground station': 'תחנת קרקע', 'Pass table': 'לוח חליפות',
  'start': 'התחלה', 'end': 'סיום', 'max elevation': 'גובה שיא', 'TOPIC 1': 'נושא 1', 'Nadir, zenith and the ground track': 'נדיר, זניט ועקבת הקרקע'
});
const minuteLbl = (m) => HE ? 'דקה ' + m : 'minute ' + m, lapLbl = (n) => HE ? 'הקפה ' + n : 'lap ' + n;
const OB = orbitOver(HERE[0], HERE[1], 420, INC_ISS);     // OB.at(t): the sub-satellite point t seconds after the overhead moment
const CLOCK0 = 19.5;                                      // local hour of the overhead moment (an evening pass)
let PS = [], DAYP = [];                                    // the passes over the observer (t in s from the overhead moment); one day of them
const subN = (min) => G3.sub(OB.o, min * 60);             // the sub-satellite point at node-time minutes (overhead at OB.t0)
const hm = (h) => { const m = Math.round(h * 60); return '+' + Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0'); };
function ping(x, y, t, t0, col, r) { const u = lin(t, t0, 0.8); if (u <= 0 || u >= 1) return; circle(x, y, 8 + (r || 30) * u, rgba(col || C.star, 1 - u), 2.5); }
function plin(t, knots) {         // piecewise-linear value through [time, value] knots (clamped at both ends)
  if (t <= knots[0][0]) return knots[0][1];
  for (let i = 1; i < knots.length; i++) if (t <= knots[i][0]) return mixN(knots[i - 1][1], knots[i][1], (t - knots[i - 1][0]) / (knots[i][0] - knots[i - 1][0]));
  return knots[knots.length - 1][1];
}

/* ------------------------------------------------------------------ S, A: the evening sky */
let U_TOP = 0.5;                                          // the fraction of the first arc at its highest point
const p1Knots = () => [[cue('s1', 0), 0], [cue('a1', 0), U_TOP], [cue('a2', 0) + 0.15, 1]];
function skyDim(t) {             // the card of a3 and a4 dims the sky to 40 %
  return fade(t, cue('a3', 0) - 0.2, 0.5) * fadeOut(t, S('a5'), 0.5);
}
function firstPass(t, a) {
  const P = PS[0], u = plin(t, p1Knots());
  if (t < cue('s1', 0) - 0.05) return;
  skyPath(P, u, { a: a });
  const q = skyAt(P, u), vis = fade(t, cue('s1', 0) - 0.05, 0.3) * fadeOut(t, cue('a2', 0) - 0.15, 0.45);
  if (vis > 0) grp(vis * a, () => sat(q.x, q.y, 1));
  // the timer: minutes since it rose, from "בתוך"
  const tt = cue('a1', 1) - 0.15;
  grp(fade(t, tt, 0.3) * fadeOut(t, cue('a2', 0) + 0.4, 0.4) * a, () => {
    const m = Math.min(10, Math.floor((q.t - P.t0) / 60) + 1);
    if (HE) clockChip(minuteLbl(m), q.x - 70, q.y + 62, C.star);
    else { const cy = Math.min(q.y + 62, 466); clockChip(minuteLbl(m), q.x - 70 - 1.5 * (q.y + 62 - cy), cy, C.star); }   // the wider English chip stays clear of the compass labels
  });
}
function stationCard(t) {
  const a3 = S('a3'), out = smooth(t, S('a5') - 0.1, 0.6), inn = smooth(t, cue('a3', 0) - 0.2, 0.6);
  if (inn <= 0 || out >= 1) return;
  const dx = ((1 - inn) * 260 + out * 420) * (HE ? 1 : -1), x0 = RX(50, 470) + dx, cx = x0 + 235;   // on the reading side, sliding in from the edge
  grp(Math.min(inn, 1 - out), () => {
    card(x0, 84, 470, mixN(292, 512, smooth(t, S('a4') - 0.2, 0.6)), C.hair2, 'f0');
    issTop(cx, 146, 1.0, 0);
    lbl('space station', cx, 212, C.text, 30);
    grp(fade(t, cue('a3', 1) - 0.15, 0.35), () => readout(T('height'), T('≈ 420 km'), x0 + (HE ? 372 : 98), 300, C.text, 170));
    grp(fade(t, cue('a3', 2) - 0.15, 0.35), () => readout(T('speed'), T('≈ 27,600 km/h'), x0 + (HE ? 141 : 329), 300, C.text, 262));
    // a4: one lap and the clock
    const a4 = S('a4'), tc = cue('a4', 0) - 0.1, k = lin(t, a4 + 0.3, tc - a4 - 0.3);
    grp(fade(t, a4 - 0.1, 0.4), () => {
      const ex = x0 + 130, ey = 478;
      circle(ex, ey, 86, rgba(C.you, 0.55), 1.6); earth(ex, ey, 54);
      const q = polar(ex, ey, 86, 2 * Math.PI * k); sat(q[0], q[1], 1);
      clockFace(x0 + 352, 462, 46, 1.5 * k, k >= 1 ? C.star : C.text);
      grp(fade(t, tc, 0.3), () => chip(T('≈ 1.5 h'), x0 + 352, 548, C.star));
    });
  });
}
const DUSK_STARS = [[190, 170], [470, 262], [822, 178], [1118, 236], [652, 384], [1010, 92]];
function duskStars(t) {          // a few bright stars come out as the evening darkens (S0, s1), and stay
  DUSK_STARS.forEach(([x, y], i) => brightStar(x, y, 2.6 + (i % 3) * 0.5, 0.85 * fade(t, 0.5 + i * 0.42, 0.6)));
}
function sceneA(t) {
  const dim = skyDim(t), dusk = 1 - 0.6 * smooth(t, S('s1'), DD('s1'));
  skyPanorama(t, { dusk: dusk, glow: 0.55 + 0.25 * (1 - smooth(t, 0, S('a1'))) });
  duskStars(t);
  firstPass(t, 1);
  if (dim > 0) { ctx.fillStyle = rgba(C.sky, 0.6 * dim); ctx.fillRect(0, 0, W, H); }
  stationCard(t);
  // a5: the expected return: the clock "+1:30", a ghost point along the old arc, the question
  const a5 = S('a5');
  grp(fade(t, a5 + 0.4, 0.4) * fadeOut(t, S('T1') + 0.2, 0.4), () => {
    const P = PS[0], g = smooth(t, a5 + 1.0, cue('a5', 0) - a5 - 1.2), q = skyAt(P, g);
    circle(q.x, q.y, 8, rgba(C.you, 0.8), 2); circle(q.x, q.y, 14, rgba(C.you, 0.3), 1.5);
  });
  const qp = pop(t, cue('a5', 0) - 0.05, 0.4);
  if (t < S('T1') + 0.6) grp(fadeOut(t, S('T1'), 0.5), () => popAt(qp, 640, 300, () => qmark(640, 300, 120)));
}

/* ------------------------------------------------------------------ B: it does not come back the same way */
const P5AT = () => E('b3') - 0.7;  // when the high pass of b3 begins
function clockValue(t) {          // hours since the first pass (its highest moment), as the chip shows them: the real times of the passes
  const h = (i, k) => PS[i][k] / 3600, b3 = S('b3'), e = P5AT();
  if (t < b3) return plin(t, [[S('b1') + 0.1, 0], [cue('b1', 0), h(1, 't0')], [E('b1') - 0.3, h(1, 't1')],
    [S('b2') + 0.1, h(1, 't1')], [cue('b2', 0) - 0.1, h(2, 't0')], [cue('b2', 0) + 1.4, h(2, 't1')]]);
  const a = h(2, 't1'), b = h(5, 't0');
  if (t < e) return a + (b - a) * eio3(lin(t, b3 + 0.1, e - b3 - 0.1));
  return b + (h(5, 't1') - b) * 0.22 * smooth(t, e, E('b3') + 0.4 - e);
}
function lowPass(t, P, t0, t1, col, label) {     // a pass drawn from t0 to t1, its point fading at the end
  if (t < t0 - 0.05) return;
  const u = smooth(t, t0, t1 - t0);
  skyPath(P, u, { col: col });
  const q = skyAt(P, u);
  grp(fade(t, t0 - 0.05, 0.25) * fadeOut(t, t1 - 0.1, 0.4), () => sat(q.x, q.y, 1));
}
function sceneB(t) {
  const b1 = S('b1'), b4 = S('b4');
  skyPanorama(t, { dusk: 0.4, glow: 0.4 });
  duskStars(t);
  skyPath(PS[0], 1);
  // b1: the low pass, 11° above the horizon
  lowPass(t, PS[1], cue('b1', 0), E('b1') - 0.3, rgba(C.you, 0.45));
  grp(fade(t, cue('b1', 1), 0.4), () => {
    const P = skyPrep(PS[1]); let m = P.scr[0]; P.scr.forEach((q) => { if (q.y < m.y) m = q; });
    plate('11° above the horizon', m.x, m.y - 30, C.you, 19);
  });
  // b2: barely over the horizon
  lowPass(t, PS[2], cue('b2', 0) - 0.1, cue('b2', 0) + 1.4, rgba(C.you, 0.7));
  // b3: hours go by; two more low passes flash by while the clock spins, then a high one begins
  const hrs = clockValue(t);
  [PS[3], PS[4]].forEach((P) => {
    const h0 = P.t0 / 3600, h1 = P.t1 / 3600;
    if (hrs < h0 || t < S('b3')) return;
    const u = clamp((hrs - h0) / (h1 - h0)), fa = hrs > h1 ? fadeOut(t, timeAtHrs(h1), 0.6) : 1;
    grp(0.55 * fa, () => { skyPath(P, u, { col: rgba(C.you, 0.5) }); const q = skyAt(P, u); if (u < 1) sat(q.x, q.y, 0.6); });
  });
  if (t >= P5AT()) {
    const u = 0.22 * smooth(t, P5AT(), E('b3') + 0.4 - P5AT());
    skyPath(PS[5], u, { col: rgba(C.you, 0.5) }); const q = skyAt(PS[5], u); sat(q.x, q.y, 1);
  }
  // the clock chip
  grp(fade(t, S('b1') - 0.1, 0.4), () => clockChip(hm(hrs), X(65), 62, C.star, AL('left')));
}
function timeAtHrs(h) {           // when the chip of b3 reaches h hours (inverse of clockValue, by bisection)
  let lo = S('b3'), hi = P5AT();
  for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (clockValue(m) < h) lo = m; else hi = m; }
  return (lo + hi) / 2;
}

/* the flat map of b4 to b6 */
const MAPB = { x: 140, y: 60, w: 1000, h: 500 }, MAPS = { x: 40, y: 150, w: 560, h: 280 };   // MAPS.x is mirrored (mapSX)
const mapSX = () => RX(MAPS.x, MAPS.w);
function mapTime(t) {             // node-time minutes of the dot on the map
  const b4 = S('b4');
  const k = [[b4 - 0.2, 214], [cue('b4', 0), 232], [cue('b4', 1), 240], [cue('b4', 2), 256], [E('b4'), 263]];
  if (t < S('b5')) return plin(t, k);
  const f0 = cue('b5', 1) - 0.2;
  return 263 + 1440 * smooth(t, f0, E('b5') - f0 + 0.2) + 6 * lin(t, S('b5'), f0 - S('b5'));
}
function sceneMap(t) {
  const b5 = S('b5'), s = smooth(t, b5 + 0.1, 0.8);
  const x = mixN(MAPB.x, mapSX(), s), y = mixN(MAPB.y, MAPS.y, s), w = mixN(MAPB.w, MAPS.w, s), h = w / 2;
  const M = worldMap(x, y, w, h, { landA: 1 });
  const tm = mapTime(t), t0 = 214;
  // the path behind the dot, in orange at 60 %
  M.track(trackPts(OB.o, t0 * 60, tm * 60, 45), rgba(C.b, 0.6), mixN(3, 2, s));
  const d = G3.sub(OB.o, tm * 60), dx = M.X(d[1]), dy = M.Y(d[0]);
  pinMark(M.X(HERE[1]), M.Y(HERE[0]), C.c, 'here');
  sat(dx, dy, 1);
  [0, 1, 2].forEach((k) => ping(dx, dy, t, cue('b4', k) - 0.05, C.star, 34));
  grp(fade(t, cue('b4', 2), 0.4) * fadeOut(t, b5, 0.4), () => {
    const an = [M.X(HERE[1] - 180), M.Y(-HERE[0])];
    circle(an[0], an[1], 7, rgba(C.c, 0.8), 1.5, [3, 3]);
    plate('the other side of the world', dx, dy + 40, C.text, 20);
  });
  return M;
}
function globeRing(t) {           // b5: the same ring, the Earth turning under it
  const b5 = S('b5'), a = fade(t, b5 + 0.3, 0.5), gx = X(930), gy = 300, r = 150;
  grp(a, () => {
    const spin = (t - b5) * 26, G = globe3(gx, gy, r, { lat0: 22, lon0: 40 - spin });
    const node = -10 - spin, pulse = window01(t, cue('b5', 0) - 0.1, cue('b5', 0) + 1.2, 0.2, 0.5);
    ringOn(G, INC_ISS, node, RHO_RING, mix(C.you, C.starHot, pulse), 2 + 2 * pulse);
    const u = (t - b5) * 360 / 2.4, s = G3.sub({ T: 360, inc: INC_ISS, lon0: node, rot: 0 }, u);
    satOn(G, s[0], s[1], RHO_RING);
    grp(fade(t, cue('b5', 0) - 0.1, 0.4), () => lbl('the same orbit', gx, 106, C.star, 26));
    // the lap counter
    const f0 = cue('b5', 1) - 0.2, k = smooth(t, f0, E('b5') - f0 + 0.2), laps = 15.5 * k;
    grp(fade(t, f0, 0.3), () => {
      if (k < 0.995) chip(lapLbl(clamp(Math.ceil(laps), 1, 15)), gx, 520, C.text);
      else grp(fade(t, E('b5') - 0.05, 0.3), () => chip(T('15.5 laps a day'), gx, 520, C.star));
    });
  });
}
function dayStripB(t) {
  const b6 = S('b6'), x = mapSX(), y = 470, w = MAPS.w;
  grp(fade(t, b6 - 0.1, 0.4), () => {
    const lit = DAYP.map((p, i) => fade(t, cue('b6', 0) - 0.1 + i * 0.22, 0.25));
    const D = dayStrip(x, y, w, 32, DAYP, { lit: lit, minW: 6 });
    text(T('hours of the day'), x + w / 2, y + 76, C.muted, F.UI(16, 600));
    let wi = DAYP[0]; DAYP.forEach((p) => { if (p.t1 - p.t0 > wi.t1 - wi.t0) wi = p; });
    const xm = D.X((wi.t0 + wi.t1) / 2);
    grp(fade(t, cue('b6', 1) - 0.1, 0.4), () => brace(xm - 16, xm + 16, y - 6, 'up to about 10 min', C.c));
  });
}
function question(t, y0, big) {
  const b7 = S('b7');
  kicker(T('CHAPTER 3 · THE ORBIT RELATIVE TO THE GROUND'), 640, y0 - 80, C.a);
  text(T('When does the satellite pass over me,'), 640, y0, C.text, F.DISP(84));
  grp(fade(t, cue('b7', 0) - 0.1, 0.4), () => text(T('and for how long?'), 640, y0 + 90, C.text, F.DISP(84)));
}
function sceneB2(t) {           // b4 to b7
  const b4 = S('b4'), b7 = S('b7');
  if (t < b7 + 0.3) grp(fade(t, b4 - 0.2, 0.6) * fadeOut(t, b7 - 0.2, 0.5), () => {
    sceneMap(t);
    if (t >= S('b5')) globeRing(t);
    if (t >= S('b6') - 0.2) dayStripB(t);
  });
  if (t >= b7 - 0.3) grp(fade(t, b7 - 0.2, 0.6), () => {
    skyPanorama(t, { dusk: 0.4, glow: 0.4 });
    [0, 1, 2].forEach((i) => skyPath(PS[i], 1, { col: rgba(C.you, 0.45) }));
    const up = smooth(t, S('T2'), 0.7);
    grp(1 - up, () => { ctx.save(); ctx.translate(0, -60 * up); question(t, 300); ctx.restore(); });
  });
}

/* ------------------------------------------------------------------ C: for an operator this is the whole job */
const GR = { cx: 640, cy: 1000, R: 560, r: 740 };
const VIS = Math.acos(GR.R / GR.r) / D2R;                  // the dish at the top sees the satellite while |angle| < 40.8°
function thC(t) {               // the satellite's angle from the dish's zenith: steady until it is beyond the horizon at [מעבר], then it slows
  const ta = S('c2') - 0.3, tb = cue('c4', 0) + 0.1, a = -(VIS - 6), b = VIS + 5;
  return t < tb ? a + (b - a) * (t - ta) / (tb - ta) : b + 3 * eo3(lin(t, tb, 2.5));
}
function groundFade() {         // the planet of section C sinks into the dark under the caption band (pictures stay above y 600)
  const g = ctx.createLinearGradient(0, 548, 0, 626); g.addColorStop(0, 'rgba(4,7,20,0)'); g.addColorStop(1, 'rgba(4,7,20,1)');
  ctx.fillStyle = g; ctx.fillRect(0, 548, W, H - 548);
}
function topLine(t) {           // the question, small, at the top of section C
  grp(fade(t, S('T2') + 0.45, 0.4) * fadeOut(t, S('T3'), 0.4), () => text(T('When does the satellite pass over me, and for how long?'), 640, 40, C.ink2, F.UI(22, 700)));
}
function panels(t) {             // c1: curiosity (first, on the right) and work
  const c1 = S('c1');
  const R1 = { x: RX(80, 520), y: 96, w: 520, h: 470 }, R2 = { x: RX(680, 520), y: 96, w: 520, h: 470 };
  grp(fade(t, c1 - 0.1, 0.5), () => {
    card(R1.x, R1.y, R1.w, R1.h, null, 'e6');
    ctx.save(); rrect(R1.x, R1.y, R1.w, R1.h, 16); ctx.clip();
    const g = ctx.createLinearGradient(0, R1.y, 0, R1.y + 380); g.addColorStop(0, rgba('#0a1030', 0.9)); g.addColorStop(1, rgba('#2a3a78', 0.6));
    ctx.fillStyle = g; ctx.fillRect(R1.x, R1.y, R1.w, 380);
    const hy = R1.y + 380, cx = R1.x + R1.w / 2;
    ctx.fillStyle = C.bg2; ctx.fillRect(R1.x, hy, R1.w, R1.h - 380); line(R1.x, hy, R1.x + R1.w, hy, hx(C.ink2, '66'), 1.2);
    const k = lin(t, c1, DD('c1') + 1.2), th = -1.25 + 2.5 * k, ax = cx + 230 * Math.sin(th), ay = hy - 300 * Math.cos(th) + 40;
    ctx.save(); ctx.strokeStyle = rgba(C.you, 0.4); ctx.lineWidth = 2; ctx.setLineDash([5, 6]); ctx.beginPath();
    for (let s = -1.25; s <= th; s += 0.02) { const px = cx + 230 * Math.sin(s), py = hy - 300 * Math.cos(s) + 40; s === -1.25 ? ctx.moveTo(px, py) : ctx.lineTo(px, py); }
    ctx.stroke(); ctx.restore();
    sat(ax, ay, 1);
    stick(cx - 120, hy);
    ctx.restore();
    grp(fade(t, cue('c1', 0) - 0.15, 0.35), () => lbl('curiosity', cx, R1.y + R1.h - 40, C.star, 32));
  });
  grp(fade(t, cue('c1', 1) - 0.2, 0.5), () => {
    card(R2.x, R2.y, R2.w, R2.h, null, 'e6');
    const cx = R2.x + R2.w / 2, gy = R2.y + 380;
    line(R2.x + 20, gy, R2.x + R2.w - 20, gy, hx(C.ink2, '66'), 1.4);
    const ang = -Math.PI / 2 - 0.5 + 0.25 * Math.sin((t - c1) * 1.3);
    dish(cx + 70, gy, 2.2, ang, C.c);
    person(cx - 110, gy - 46, C.ink2);
    ctx.save(); rrect(cx - 175, gy - 100, 60, 40, 5); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.c; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    for (let i = 0; i < 3; i++) line(cx - 165, gy - 88 + i * 9, cx - 165 + 20 + 16 * ((i + Math.floor((t - c1) * 3)) % 2), gy - 88 + i * 9, C.c, 2);
    lbl('work', cx, R2.y + R2.h - 40, C.c, 32);
  });
}
function groundScene(t) {
  const c2 = S('c2'), c3 = S('c3'), c4 = S('c4'), c5 = S('c5'), cx = GR.cx, cy = GR.cy;
  const th = thC(t), S1 = polar(cx, cy, GR.r, th * D2R), D0 = [cx, cy - GR.R];
  // the orbit arc: neutral, then green where the dish sees it (c3)
  const gA = fade(t, c3 - 0.1, 0.5), pulse = window01(t, cue('c3', 0) - 0.1, cue('c3', 0) + 1.4, 0.2, 0.6);
  ctx.save(); ctx.strokeStyle = rgba(C.ink2, 0.45); ctx.lineWidth = 2; ctx.setLineDash([5, 7]); ctx.beginPath(); ctx.arc(cx, cy, GR.r, -Math.PI, 0); ctx.stroke(); ctx.restore();
  if (gA > 0) grp(gA, () => {
    ctx.save(); ctx.strokeStyle = rgba(C.muted, 0.8); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, GR.r, -Math.PI, (-90 - VIS) * D2R); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, GR.r, (-90 + VIS) * D2R, 0); ctx.stroke();
    ctx.strokeStyle = mix(C.c, '#d8fff0', pulse); ctx.lineWidth = 5 + 3 * pulse; ctx.beginPath(); ctx.arc(cx, cy, GR.r, (-90 - VIS) * D2R, (-90 + VIS) * D2R); ctx.stroke(); ctx.restore();
  });
  earth(cx, cy, GR.R);
  // the line of sight
  const vis = Math.abs(th) < VIS, cut = cue('c4', 0) - 0.1;
  const tl = cue('c2', 2) - 0.15, glow = fade(t, tl, 0.35);
  if (vis && t < c5) {
    const col = mix(C.ink2, C.c, glow);
    line(D0[0], D0[1] - 30, S1[0], S1[1], rgba(col, 0.5 + 0.5 * glow), 2 + 2 * glow);
    grp(fade(t, tl, 0.35) * fadeOut(t, c3 + 0.4, 0.4), () => plate('direct line of sight', (D0[0] + S1[0]) / 2 + 20, (D0[1] - 30 + S1[1]) / 2, C.c, 20, 'left'));
    [[cue('c2', 0) - 0.1, C.a, 1, 'commands'], [cue('c2', 1) - 0.1, C.b, -1, 'pictures']].forEach(([t0, col2, dir, nm]) => {
      const u = lin(t, t0, 1.6); if (u <= 0) return;
      const f = dir > 0 ? u : 1 - u, px = mixN(D0[0], S1[0], f), py = mixN(D0[1] - 30, S1[1], f);
      if (u < 1) packet(px, py, col2, 1.1);
      grp(fade(t, t0, 0.3) * fadeOut(t, t0 + 2.6, 0.4), () => plate(nm, px - 26, py, col2, 20, 'right'));
    });
  }
  if (!vis && th > 0 && t < c5 + 0.4) {          // c4: beyond the horizon: the line meets the ground
    const dx = D0[0] - S1[0], dy = D0[1] - S1[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
    const fx = S1[0] - cx, fy = S1[1] - cy, b = fx * ux + fy * uy, c = fx * fx + fy * fy - GR.R * GR.R, disc = b * b - c;
    const s = disc > 0 ? -b - Math.sqrt(disc) : L, hit = [S1[0] + ux * s, S1[1] + uy * s];
    grp(fade(t, cut, 0.3) * fadeOut(t, c5, 0.4), () => { line(S1[0], S1[1], hit[0], hit[1], C.d, 2.5, [6, 6]); crossMark(hit[0], hit[1], 1.1, C.d); });
  }
  // the satellite
  if (th < 75) sat(S1[0], S1[1], 1);
  groundFade();
  // the dish follows it while it is up, then stands idle
  const look = vis ? Math.atan2(S1[1] - D0[1], S1[0] - D0[0]) : -Math.PI / 2;
  dish(D0[0], D0[1] + 2, 1.5, look, C.c);
  grp(fade(t, cue('c3', 0) - 0.1, 0.35) * fadeOut(t, c4 + 0.6, 0.4), () => chip(T('a few minutes'), cx, cy - GR.r - 46, C.c));
  // c5: a day strip with question marks
  grp(fade(t, c5 + 0.2, 0.5), () => {
    dayStrip(340, 150, 600, 34, [], { q: [2.3 * 3600, 5 * 3600, 9.5 * 3600, 14 * 3600, 19.5 * 3600, 22 * 3600] });
    text(T('when?'), 640, 108, C.star, F.UI(24, 700));
  });
}
function sceneC(t) {
  topLine(t);
  const c2 = S('c2');
  if (t < c2 + 0.2) grp(fadeOut(t, c2 - 0.35, 0.4), () => panels(t));
  if (t >= c2 - 0.3) grp(fade(t, c2 - 0.3, 0.5), () => groundScene(t));
}

/* ------------------------------------------------------------------ D: the five questions */
const ROWS5 = [
  'What line does it draw on the ground?', 'Why does the line shift from lap to lap?', 'How far does it see, and from where is it seen?',
  'When is there contact, how long, how often?', 'When is it light? Why does the pass time drift?'
];
const LY = [150, 240, 330, 420, 510];
const LNX = () => X(HE ? 250 : 170), LTX = () => X(HE ? 292 : 212), LIX = () => X(880);     // the number, the text, the icon (mirrored at draw time; the English questions are longer)
function waveIcon(x, y, t, t0, t1, shift, col) {       // a small map with a lap drawn from t0 to t1 (a wave)
  const M = { X: (lon) => x - 56 + (lon + 180) / 360 * 112, Y: (lat) => y - (lat / 90) * 26 };
  const st = stillTrack(51.6, shift || 0), p = lin(t, t0, t1 - t0), n = Math.round((st.pts.length - 1) * p);
  ctx.save(); ctx.strokeStyle = col || C.b; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let i = 0; i <= n; i++) { const q = st.pts[i], px = M.X(q[1]); if (i && Math.abs(q[1] - st.pts[i - 1][1]) > 180) ctx.moveTo(px, M.Y(q[0])); else i ? ctx.lineTo(px, M.Y(q[0])) : ctx.moveTo(px, M.Y(q[0])); }
  ctx.stroke(); ctx.restore();
}
function iconBox(x, y) { ctx.save(); rrect(x - 62, y - 36, 124, 72, 8); ctx.fillStyle = hx(C.panel, 'cc'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
const ICONS = [
  (x, y, t) => { iconBox(x, y); ctx.save(); rrect(x - 56, y - 28, 112, 56, 4); ctx.clip(); line(x - 56, y, x + 56, y, 'rgba(255,255,255,0.18)', 1); waveIcon(x, y, t, cue('d1', 0) - 0.1, cue('d1', 1) - 0.1); ctx.restore(); },
  (x, y, t) => {
    iconBox(x, y); ctx.save(); rrect(x - 56, y - 28, 112, 56, 4); ctx.clip(); line(x - 56, y, x + 56, y, 'rgba(255,255,255,0.18)', 1);
    waveIcon(x, y, t, S('d2') - 1, S('d2'), 0, rgba(C.b, 0.5)); grp(fade(t, cue('d2', 0) - 0.15, 0.3), () => waveIcon(x, y, t, cue('d2', 0) - 0.15, cue('d2', 0) + 0.6, -60)); ctx.restore();
    grp(fade(t, cue('d2', 1) - 0.1, 0.3), () => arrow(x + 4, y + 8, x - 26, y + 8, C.star, 2.5));
  },
  (x, y, t) => {
    iconBox(x, y); line(x - 56, y + 24, x + 56, y + 24, C.ink2, 1.5);
    grp(fade(t, cue('d3', 0) - 0.1, 0.3), () => { coneOfView(x - 18, y - 22, x - 40, y + 24, x + 4, y + 24, C.b, 1); sat(x - 18, y - 22, 1); });
    grp(fade(t, cue('d3', 1) - 0.1, 0.3), () => { dish(x + 34, y + 24, 0.5, -2.1, C.c); line(x + 30, y + 10, x - 14, y - 20, C.c, 1.6); });
  },
  (x, y, t) => {
    iconBox(x, y);
    const ps = [[0.08], [0.16], [0.24], [0.62], [0.7], [0.78]], n = cue('d4', 1) - 0.1;
    ctx.save(); rrect(x - 52, y - 9, 104, 18, 4); ctx.fillStyle = C.panel3; ctx.fill(); ctx.restore();
    ps.forEach(([f], i) => { const a = i === 0 ? fade(t, cue('d4', 0) - 0.1, 0.3) : fade(t, n + i * 0.08, 0.25); grp(a, () => { ctx.fillStyle = C.c; ctx.fillRect(x - 52 + f * 104 - 2, y - 7, 4, 14); }); });
  },
  (x, y, t) => {
    iconBox(x, y);
    grp(fade(t, cue('d5', 0) - 0.1, 0.3), () => { dot(x - 44, y - 16, 7, C.star); line(x - 34, y - 16, x - 8, y - 16, rgba(C.starHot, 0.6), 1.2, [2, 3]); sat(x - 2, y - 16, 1); });
    grp(fade(t, cue('d5', 1) - 0.1, 0.3), () => { earth(x - 10, y + 14, 15); ctx.save(); ctx.beginPath(); ctx.arc(x - 10, y + 14, 15, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = 'rgba(5,7,18,0.65)'; ctx.fill(); ctx.restore(); });
    grp(fade(t, cue('d5', 2) - 0.1, 0.3), () => { const k = smooth(t, cue('d5', 2) + 0.2, 0.5); clockFace(x + 34, y + 4, 20, 0.35 - 0.08 * k, C.star); });
  }
];
function sceneD(t) {
  const d0 = S('d0'), five = cue('d0', 2) - 0.1, sh = smooth(t, five, 0.8);
  const gx = mixN(640, X(1135), sh), gy = 330, gr = mixN(170, 92, sh);
  const G = globe3(gx, gy, gr, { lat0: 22, lon0: 15 + (t - d0) * 3 });
  const node = -30 - (t - d0) * 3;
  // the ring among the stars; it is cast down onto the ground
  [[-0.95, -0.85], [1.05, -0.7], [-1.1, 0.55], [0.95, 0.8]].forEach(([dx, dy], i) => brightStar(gx + dx * gr * 1.45, gy + dy * gr * 1.2, 3.2 * gr / 170, fade(t, cue('d0', 0) - 0.3 + i * 0.12, 0.4)));
  const down = smooth(t, cue('d0', 1) - 0.15, 1.0);
  if (down > 0) {
    const pts = ringPts(INC_ISS, node);
    grp(window01(t, cue('d0', 1) - 0.15, cue('d0', 1) + 1.6, 0.3, 0.6), () => pts.forEach((q, i) => {
      if (i % 4) return; const A = G.P(q[0], q[1], 1.35), B = G.P(q[0], q[1], mixN(1.35, 1, down));
      if (A.z >= 0) line(A.x, A.y, B.x, B.y, rgba(C.b, 0.6), 1.2);
    }));
    grp(down, () => G.path(pts, C.b, 2.5, { rho: 1 }));
  }
  ringOn(G, INC_ISS, node, 1.35, C.you, 2.2);
  grp(fade(t, cue('d0', 0) - 0.1, 0.4) * fadeOut(t, five, 0.3), () => plate('Chapter 2: relative to the stars', gx, gy - gr * 1.35 - 34, C.ink2, 20));
  // the list
  ROWS5.forEach((s, i) => {
    const y = LY[i], ap = fade(t, five + 0.15 + i * 0.1, 0.4), id = 'd' + (i + 1), on = t >= S(id) - 0.1, cur = on && (i === 4 || t < S('d' + (i + 2)) - 0.1);
    grp(ap, () => {
      const nc = cur ? C.star : on ? C.ink2 : C.muted;
      circle(LNX(), y, 24, nc, 2); text(String(i + 1), LNX(), y + 1, nc, F.SN(24));
      grp(fade(t, S(id) - 0.1, 0.4), () => {
        text(T(s), LTX(), y + 1, cur ? C.text : C.ink2, F.UI(25, cur ? 700 : 600), AL('left'));
        ICONS[i](LIX(), y, t);
      });
    });
  });
}

/* ------------------------------------------------------------------ E: what is needed, what you will do, the first question */
function cardTitle(s, x, y, col) { text(T(s), x, y, col || C.text, F.UI(26, 700)); }
function sceneE(t) {
  const e1 = S('e1'), e3 = S('e3'), e4 = S('e4'), e5 = S('e5');
  const e3in = cue('e3', 0) - 0.55;
  if (t < e3in + 0.4) grp(fadeOut(t, e3in, 0.4), () => {
    grp(fade(t, e1 + 0.1, 0.4), () => kicker(T('FROM EARLIER CHAPTERS'), 640, 112, C.a));
    const A = { x: RX(110, 330), y: 170, w: 330, h: 300 }, B = { x: RX(475, 330), y: 170, w: 330, h: 300 }, Cc = { x: RX(840, 300), y: 205, w: 300, h: 230 };
    // "שני דברים": two empty slots wait for them
    [A, B].forEach((R, i) => grp(fade(t, e1 + 0.5 + i * 0.35, 0.4) * fadeOut(t, cue('e1', i) - 0.1, 0.3), () => {
      ctx.save(); rrect(R.x, R.y, R.w, R.h, 16); ctx.strokeStyle = rgba(C.ink2, 0.5); ctx.lineWidth = 2; ctx.setLineDash([8, 8]); ctx.stroke(); ctx.restore();
      text(String(i + 1), R.x + R.w / 2, R.y + R.h / 2, rgba(C.ink2, 0.6), F.SN(48));
    }));
    grp(fade(t, cue('e1', 0) - 0.15, 0.4), () => {
      card(A.x, A.y, A.w, A.h, null, 'e6'); cardTitle('Orbital period', A.x + A.w / 2, A.y + 40);
      const cx = A.x + 110, cy = A.y + 170, k = ((t - cue('e1', 0)) / 3) % 1;
      circle(cx, cy, 70, rgba(C.you, 0.55), 1.6); earth(cx, cy, 36);
      const q = polar(cx, cy, 70, 2 * Math.PI * k); sat(q[0], q[1], 1);
      clockFace(A.x + 250, cy, 40, k, C.text);
    });
    grp(fade(t, cue('e1', 1) - 0.15, 0.4), () => {
      card(B.x, B.y, B.w, B.h, null, 'e6'); cardTitle('Inclination', B.x + B.w / 2, B.y + 40);
      const cx = B.x + B.w / 2, cy = B.y + 175, inc = 0.6 * smooth(t, cue('e1', 1), 0.9);
      line(cx - 130, cy, cx + 130, cy, C.ink2, 1.5, [5, 5]); text(T('equator'), HE ? cx + 120 : cx - 124, HE ? cy + 18 : cy - 16, C.muted, F.UI(15, 600), HE ? 'right' : 'left');   // English: the longer angle label takes the right
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-inc); ctx.strokeStyle = C.you; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(0, 0, 120, 26, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      earth(cx, cy, 34);
      ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 92, -inc, 0); ctx.stroke(); ctx.restore();
      grp(fade(t, cue('e1', 1) + 0.6, 0.3), () => text(T('inclination'), HE ? cx + 100 : B.x + B.w - 14, HE ? cy - 30 : cy + 20, C.star, F.UI(18, 700), HE ? 'left' : 'right'));
    });
    grp(fade(t, S('e2') + 0.1, 0.4), () => {
      card(Cc.x, Cc.y, Cc.w, Cc.h, null, 'e6');
      const bx = Cc.x + Cc.w / 2, by = Cc.y + 152, open = window01(t, cue('e2', 0) - 0.1, cue('e2', 0) + 1.5, 0.35, 0.45);
      ctx.save(); rrect(bx - 90, by - 50, 180, 90, 8); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      grp(0.25 + 0.75 * open, () => formula(['T', '=', '2', 'π', ['√', [['/', ['r', '^3'], ['μ']]]]], bx, by, 26, C.text));
      ctx.save(); ctx.translate(bx - 92, by - 50 - 10 * open); ctx.rotate(-0.16 * open); rrect(0, -10, 184, 12, 4); ctx.fillStyle = C.a; ctx.fill(); ctx.restore();
      lbl('deep dive', bx, Cc.y + 36, C.a, 26);
    });
  });
  // e3: an orbit and a station lead to a table of passes
  if (t >= e3in && t < e4 + 0.3) grp(fade(t, e3in + 0.1, 0.4) * fadeOut(t, e4 - 0.3, 0.4), () => {
    const O = { x: RX(110, 250), y: 170, w: 250, h: 210 }, D = { x: RX(390, 250), y: 170, w: 250, h: 210 };
    grp(fade(t, e3in + 0.1, 0.4), () => {
      card(O.x, O.y, O.w, O.h, null, 'e6'); cardTitle('Orbit', O.x + O.w / 2, O.y + 36);
      const cx = O.x + O.w / 2, cy = O.y + 125, k = (t - e3) / 3;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-0.5); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, 90, 30, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      earth(cx, cy, 30); const a = 2 * Math.PI * k, px = 90 * Math.cos(a), py = 30 * Math.sin(a); sat(cx + px * Math.cos(-0.5) - py * Math.sin(-0.5), cy + px * Math.sin(-0.5) + py * Math.cos(-0.5), 1);
      card(D.x, D.y, D.w, D.h, null, 'e6'); cardTitle('Ground station', D.x + D.w / 2, D.y + 36);
      line(D.x + 30, D.y + 170, D.x + D.w - 30, D.y + 170, hx(C.ink2, '66'), 1.4);
      dish(D.x + D.w / 2, D.y + 170, 1.5, -Math.PI / 2 - 0.4, C.c);
      const ya = O.y + O.h + 40, xa = O.x + O.w / 2, xb = D.x + D.w / 2;
      line(xa, O.y + O.h + 6, xa, ya, C.ink2, 2); line(xb, D.y + D.h + 6, xb, ya, C.ink2, 2); line(xa, ya, xb, ya, C.ink2, 2);
      arrowP(xb, ya, X(800), ya, smooth(t, cue('e3', 0) + 0.3, 0.8), C.star, 3);
    });
    grp(fade(t, cue('e3', 1) - 0.15, 0.4), () => {
      const tx = RX(800, 400), ty = 190;
      softwareWindow(tx, ty, 400, 300, 'Pass table', 1);
      ctx.save(); ctx.filter = 'blur(3.5px)';
      passTable(tx + 30, ty + 60, [{ label: '', w: 120 }, { label: '', w: 120 }, { label: '', w: 100 }], [['19:24:08', '19:34:57', '89°'], ['21:02:31', '21:11:20', '11°'], ['22:43:02', '22:47:14', '2°']], smooth(t, cue('e3', 1), 1.0), { rh: 52, size: 24 });
      ctx.restore();
      ['start', 'end', 'max elevation'].forEach((s, j) => text(T(s), tx + (HE ? [310, 190, 80] : [90, 210, 320])[j], ty + 86, C.muted, F.UI(18, 700)));   // the columns of passTable, in reading order
    });
  });
  // e4: the sky again, the Sun's glow under the horizon
  if (t >= e4 - 0.3 && t < e5 + 0.3) grp(fade(t, e4 - 0.2, 0.5) * fadeOut(t, e5 - 0.3, 0.4), () => {
    const pulse = window01(t, cue('e4', 0) - 0.1, cue('e4', 0) + 1.6, 0.3, 0.6);
    skyPanorama(t, { dusk: 0.6 + 0.3 * pulse, glow: 1.0 + 0.6 * pulse });
    const u = 0.16 + 0.15 * lin(t, e4, DD('e4') + 0.4), q = skyAt(PS[0], u);
    skyPath(PS[0], u); sat(q.x, q.y, 1);
    grp(fade(t, cue('e4', 0) - 0.05, 0.35), () => text('?', q.x + 44, q.y - 30, C.star, F.DISP(64)));
  });
  // e5: where is it now? and the next topic
  if (t >= e5 - 0.3) grp(fade(t, e5 - 0.2, 0.5), () => {
    const G = globe3(640, 262, 150, { lat0: 15, lon0: 10 + (t - e5) * 2 }), lat = 40, lon = 72, node = 72 - Math.asin(Math.tan(40 * D2R) / Math.tan(INC_ISS * D2R)) / D2R;   // the ring goes through (40, 72)
    ringOn(G, INC_ISS, node, 1.45, C.you, 2);
    const P = G.P(lat, lon, 1.45), Q = G.P(lat, lon, 1);
    line(P.x, P.y, Q.x, Q.y, C.a, 2, [5, 5]);
    sat(P.x, P.y, 1);
    const pu = window01(t, cue('e5', 0) - 0.1, cue('e5', 0) + 1.6, 0.2, 0.5);
    ping(Q.x, Q.y, t, cue('e5', 0) - 0.05, C.star, 40);
    text('?', Q.x, Q.y - 4, mix(C.star, C.starHot, pu), F.DISP(52 + 14 * pu));
    nextUp(t, cue('e5', 0) + 0.7, 'TOPIC 1', 'Nadir, zenith and the ground track', 482);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    PS = skyPasses(OB.at, HERE[0], HERE[1], 420, -12 * 60, 10.5 * 3600, 10);
    skyPrep(PS[0]); let top = PS[0].scr[0]; PS[0].scr.forEach((q) => { if (q.y < top.y) top = q; }); U_TOP = top.s / PS[0].len;
    // one day of passes on the clock of the observer (0:00 to 24:00 of the evening's date)
    const day = skyPasses(OB.at, HERE[0], HERE[1], 420, -CLOCK0 * 3600, (24 - CLOCK0) * 3600, 20);
    DAYP = day.map((p) => ({ t0: p.t0 + CLOCK0 * 3600, t1: p.t1 + CLOCK0 * 3600 }));
    TAGS.push([S('a4') - 0.1, S('a5') + 0.2, ['not to scale']]);
    TAGS.push([S('b5') + 0.3, S('b7') - 0.2, ['not to scale']]);
    TAGS.push([S('c2') + 0.2, S('T3'), ['not to scale']]);
    TAGS.push([S('d0') + 0.3, S('T4'), ['not to scale']]);
    TAGS.push([S('e5') + 0.3, DUR, ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('b4') + 0.4) grp(fadeOut(t, S('b4') - 0.2, 0.6), () => { if (t < S('T1') + 0.3) sceneA(t); else sceneB(t); });
    if (t >= S('T1') && t < S('b4') + 0.4 && t < S('T1') + 0.3) grp(fade(t, S('T1'), 0.3), () => sceneB(t));
    if (t >= S('b4') - 0.3 && t < S('T2') + 0.8) sceneB2(t);
    if (t >= S('T2') && t < S('T3') + 0.5) grp(fade(t, S('T2') + 0.2, 0.5) * fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t >= S('T3') + 0.1 && t < S('T4') + 0.5) grp(fade(t, S('T3') + 0.2, 0.5) * fadeOut(t, S('T4'), 0.5), () => sceneD(t));
    if (t >= S('T4') + 0.1) grp(fade(t, S('T4') + 0.2, 0.5), () => sceneE(t));
  }
});
window.VIDEO = VIDEO;
