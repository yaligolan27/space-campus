/* Apollo chapter 4 opening video, "Orbit types" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch04_opening_script.py. Timeline: courses/apollo/chapters/04-orbit-types/videos/opening/timeline.<lang>.json.
   Every on-screen string is written in English and goes through T() (the kit's label helpers apply it themselves); its Hebrew
   is in the DICT block below. Reading-order layouts are mirrored with X() / HE (set in setup()); the Earth views are not.
   Loaded after core.js, ch01_kit.js, sims/00-land.js and ch04_kit.js.
   Scenes: S the dish that never moves · A three satellites, three orbits (the Earth from above the pole, to scale) · B the orbit is
   the first decision, raising and lowering, every orbit is a deal · C the ladder of the chapter and its six questions · D what you
   will be able to do, and the altitude ruler of topic 1.
   Numbers (FACTS of docs/ch04_opening.py): 35,786 km; a crossing under ten minutes (the timer stops at 9:30); 786 km and about
   100 minutes; 20,200 km against 420 km, ×48 ≈ 50; 786 km, sun-synchronous, 10:30, a 10-day cycle. */
'use strict';
Object.assign(DICT, {
  'imaging satellite': 'לוויין צילום', 'TV satellite': 'לוויין שידור', 'low orbit': 'מסלול נמוך', 'space station': 'תחנת החלל',
  'lap: about 100 min': 'הקפה: כ-100 דקות', 'your phone': 'הטלפון שלכם', 'imaging': 'צילום', 'navigation': 'ניווט', 'TV': 'שידור',
  'no motor': 'בלי מנוע', 'no tracking': 'לא עוקבת', 'broadcast never stops': 'השידור לא נפסק', 'Mission': 'משימה', 'orbit': 'מסלול',
  'satellite': 'לוויין', 'camera': 'מצלמה', 'ground station': 'תחנת קרקע', 'what it sees': 'מה רואים', 'how much detail': 'באיזה פירוט',
  'how often': 'כל כמה זמן', 'what light': 'באיזה אור', 'how many satellites': 'כמה לוויינים', 'what it costs': 'כמה זה עולה',
  'what the camera sees': 'מה המצלמה רואה', 'sees more': 'רואה יותר', 'details are lost': 'הפרטים נעלמים', 'strong signal': 'אות חזק',
  'the dish loses it': 'הצלחת מאבדת אותו', 'Every orbit is a deal': 'כל מסלול הוא עסקה', 'sharp view': 'רואה חד',
  'little, and briefly': 'מעט, ולזמן קצר',
  'What does altitude buy, and what does it cost?': 'מה קונים בגובה, ומה משלמים עליו?',
  'How do you make a satellite stand still in the sky?': 'איך גורמים ללוויין לעמוד במקום בשמיים?',
  'How do you serve the far north?': 'איך משרתים את הצפון הרחוק?',
  'How do you see the whole Earth up close, and always in the same light?': 'איך רואים את כל כדור הארץ מקרוב, ותמיד באותו אור?',
  'How do you return to exactly the same point?': 'איך חוזרים בדיוק לאותה נקודה?',
  "And what do you do when one satellite isn't enough?": 'ומה עושים כשלוויין אחד לא מספיק?',
  'six questions on the way': 'שש שאלות בדרך', '786 km': '786 ק״מ', 'sun-synchronous': 'הליוסינכרוני', '10-day cycle': 'מחזור של 10 ימים',
  "a line from a satellite's identity card": 'שורה מתעודת הזהות של לוויין', 'What does it give?': 'מה הוא נותן?',
  'What was given up?': 'על מה ויתרו?', 'Mission: requirements': 'משימה: דרישות', 'Orbit proposal': 'הצעת מסלול',
  'Chapter 1': 'פרק 1', 'Chapter 2': 'פרק 2', 'Chapter 3': 'פרק 3', 'speed and period': 'מהירות וזמן מחזור', 'ellipse': 'אליפסה',
  'ground track': 'עקבת קרקע', 'deep dive': 'העמקה', 'FIRST TOPIC': 'הנושא הראשון', 'Orbits by altitude': 'סיווג מסלולים לפי גובה'
});

/* ------------------------------------------------------------------ the Earth from above the pole, to scale */
const KE = 26 / 6371;                                   // px per km: Earth r = 26 px, the geostationary ring r = 172 px
const EC = [640, 330];                                  // the centre in section A (EB, section B: set in setup())
const SPIN = 2 * Math.PI / 40;                          // the Earth turns once in 40 s of video; the other rates follow it
const W_LEO = SPIN * K4.T_SID / K4.period(6371 + 786), W_MEO = SPIN * 2;   // 14.3 laps a day, 2 laps a day
const H_LEO = 786, H_MEO = 20200, H_GEO = 35786;
const ST0 = 60 * D2R;
const NMEO = 10;

const ease = (t, t0, d) => eio3(lin(t, t0, d));
function wrapPi(a) { return Math.atan2(Math.sin(a), Math.cos(a)); }

// the station (the dish's house) as a math angle on the Earth: still, a rigid 40° turn at "תלוי", then the Earth turns from a4 on;
// in section B an extra turn during the move to EB brings the station to ST_B when the broadcast satellite starts to drop
function stA(t) {
  let a = ST0 + 40 * D2R * ease(t, cue('a2', 1), 1.6);
  if (t > S('a4')) a += (t - S('a4')) * SPIN;
  if (t > S('T1')) {
    const a1 = ST0 + 40 * D2R + (cue('b6', 0) - S('a4')) * SPIN, corr = wrapPi(ST_B - a1);
    a += corr * ease(t, S('T1'), 0.9);
  }
  return a;
}
// the imaging satellite on the low ring: it starts at "ומקיף", and slows to a stop at L_B5 when b5 begins
function leoGl(t) { return glide(t, cue('a4', 1), S('b5') - 1.0, S('b5')); }
function leoA(t) { return L_B5 - W_LEO * leoGl(S('b5')) + W_LEO * leoGl(t); }
function meoA(t, j) { return 2 * Math.PI * j / NMEO + 0.3 + W_MEO * Math.max(0, t - S('a5')); }

function centreAt(t) { const u = ease(t, S('T1'), 0.9); return [mixN(EC[0], EB[0], u), EC[1]]; }
function PP(c, ang, km) { const r = (K4.RE_EQ + km) * KE; return [c[0] + r * Math.cos(ang), c[1] - r * Math.sin(ang)]; }
const rOf = (km) => (K4.RE_EQ + km) * KE;

/* ------------------------------------------------------------------ the roof */
// positions that depend on the language (X() needs HE, known only at init): set by setup()
let EB, ST_B, L_B5, HOUSE, SIDE, DISH, DISH_C, SKY, LENS, INSET, BAL_SMALL;
function setup() {
  EB = [X(900), 330]; ST_B = (HE ? 30 : 150) * D2R; L_B5 = (HE ? 75 : 105) * D2R;
  HOUSE = [X(300), 590]; SIDE = HE ? -1 : 1;            // the house floor centre; SIDE points from the house toward the middle of the frame
  DISH = [HOUSE[0] + SIDE * 40, 457];                   // the dish's foot, on the roof slope near the ridge
  DISH_C = [DISH[0], DISH[1] - 16 * 1.3];               // the dish's centre (dishIcon scale 1.3)
  SKY = [X(640), 128];                                  // the point in the sky it looks at
  LENS = [X(1010), 318]; INSET = [X(330), 268]; BAL_SMALL = [X(1172), 86];
}
function roofZoom(t) {                                   // a1: close on the dish
  if (t >= S('a3') || t < S('a1')) return { z: 1, ox: 0, oy: 0 };
  const u = ease(t, S('a1') + 0.1, 1.2), z = 1 + 0.7 * u, dx = mixN(DISH[0], X(560), u), dy = mixN(DISH[1], 400, u);
  return { z: z, ox: dx - DISH[0] * z, oy: dy - DISH[1] * z };
}
function rz(Z, p) { return [Z.ox + p[0] * Z.z, Z.oy + p[1] * Z.z]; }
function skyGlow(a) {
  grp(a, () => { const g = ctx.createLinearGradient(0, 300, 0, 600); g.addColorStop(0, rgba(C.flare, 0)); g.addColorStop(1, rgba(C.flare, 0.13)); ctx.fillStyle = g; ctx.fillRect(0, 300, W, 300); });
}
const NSTAR = (() => { const r = prng(404), s = []; for (let i = 0; i < 70; i++) s.push([r() * 1500 - 110, r() * 520, 0.6 + r() * 1.1, 0.3 + r() * 0.6]); return s; })();
function driftStars(t, a) {                              // "ten years": the sky turns about a pole above the frame
  const ang = 0.9 * ease(t, cue('s1', 1), 3.6) + 0.02 * Math.max(0, t - cue('s1', 1) - 3.6), px = X(420), py = -260;
  grp(a, () => NSTAR.forEach((s) => {
    const dx = s[0] - px, dy = s[1] - py, c = Math.cos(ang * SIDE * -1), sn = Math.sin(ang * SIDE * -1);
    const x = px + dx * c - dy * sn, y = py + dx * sn + dy * c; if (y < 560) dot(x, y, s[2], rgba('#ffffff', s[3]));
  }));
}
function rooftops() {                                     // the neighbours' roofs, a dark strip
  ctx.save(); ctx.fillStyle = '#0a1122'; ctx.beginPath(); ctx.moveTo(HE ? W : 0, 720);
  [[0, 540], [90, 540], [150, 500], [210, 540], [330, 540], [330, 515], [470, 515], [470, 548], [560, 548], [620, 506], [690, 548], [800, 548], [800, 528], [1280, 528], [1280, 720]]
    .forEach((p) => ctx.lineTo(HE ? W - p[0] : p[0], p[1]));
  ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
}
function roof(t, a) {
  if (a <= 0) return;
  const Z = roofZoom(t), lineP = smooth(t, S('s1') + 0.3, 1.3);
  grp(a, () => {
    skyGlow(1); driftStars(t, fade(t, S('S0'), 0.6));
    ctx.save(); ctx.translate(Z.ox, Z.oy); ctx.scale(Z.z, Z.z);
    rooftops();
    houseIcon(HOUSE[0], HOUSE[1], 1, { lit: 0.6 });
    const ang = Math.atan2(SKY[1] - DISH_C[1], SKY[0] - DISH_C[0]);
    // the sight line, gold, dashed; after "השידור" a C.b wave runs down it into the dish
    ctx.restore();
    const A = rz(Z, DISH_C), B = rz(Z, SKY);
    partLine(A[0], A[1], B[0], B[1], lineP, hx(C.star, 'cc'), 1.8, [7, 6]);
    const wave = fade(t, cue('a1', 1), 0.5) * fadeOut(t, S('a2'), 0.3);
    if (wave > 0) grp(wave, () => line(B[0], B[1], A[0], A[1], C.b, 3, [14, 12], -(t - cue('a1', 1)) * 70));
    ctx.save(); ctx.translate(Z.ox, Z.oy); ctx.scale(Z.z, Z.z);
    dishIcon(DISH[0], DISH[1], ang, 1.3);
    // the TV in the house window, lit while the broadcast runs
    const win = [HOUSE[0] + SIDE * 57, HOUSE[1] - 51];
    tvIcon(win[0], win[1] + 4, 0.75, Math.max(fade(t, S('s1'), 0.5) * 0.5, fade(t, cue('a1', 1) + 0.4, 0.5)));
    ctx.restore();
    // the point in the sky: a gold ring that pulses once at "נקודה"
    if (t >= S('a1') && Z.z > 1.01) { /* off frame while zoomed */ }
    else {
      const pr = pop(t, cue('s1', 0), 0.5);
      if (pr.on) {
        popAt(pr, B[0], B[1], () => circle(B[0], B[1], 13, C.star, 2.5));
        const pu = lin(t, cue('s1', 0), 1.1); if (pu > 0 && pu < 1) circle(B[0], B[1], 13 + 34 * pu, rgba(C.star, 0.8 * (1 - pu)), 2);
      }
    }
  });
}
function yearChip(t) {                                   // "ten years": 1 .. 10
  const t0 = cue('s1', 1), n = Math.min(10, 1 + Math.floor(9 * lin(t, t0 + 0.2, 3.2)));
  const a = fade(t, t0, 0.4) * fadeOut(t, E('s1') - 0.1, 0.5);
  grp(a, () => numChip((HE ? 'שנה ' : 'year ') + n, X(170), 372, C.star));
}

/* ------------------------------------------------------------------ section A: the Earth view */
function ringA(t, which) {                               // alpha of the three rings (and their satellites)
  if (which === 'geo') {
    if (t < S('a3')) return 1;
    if (t < S('a6')) return 0.5;
    if (t < S('T1')) return 1;
    if (t < S('b4')) return mixN(1, 0.4, lin(t, S('T1'), 0.5));
    return mixN(0.4, 1, lin(t, S('b4'), 0.5));
  }
  if (which === 'leo') {
    if (t < cue('a4', 0)) return 0;
    if (t < S('a5')) return fade(t, cue('a4', 0), 0.5);
    if (t < S('a6')) return mixN(1, 0.55, lin(t, S('a5'), 0.5));
    if (t < S('T1')) return mixN(0.55, 1, lin(t, S('a6'), 0.5));
    if (t < S('b4')) return mixN(1, 0.4, lin(t, S('T1'), 0.5));
    return mixN(0.4, 1, lin(t, S('b4'), 0.5));
  }
  if (t < S('a5')) return 0;
  if (t < S('T1')) return fade(t, S('a5'), 0.6);
  if (t < S('b4')) return mixN(1, 0.4, lin(t, S('T1'), 0.5));
  return fadeOut(t, S('b4'), 0.5) * 0.4;
}
function brighten(t, k) { const t0 = S('a7') + 0.4 + 1.1 * k; return lin(t, t0, 0.35) * (1 - lin(t, t0 + 0.9, 0.8)); }   // a7: outwards, one by one

function earthScene(t) {
  // visibility: a2 (pull back), a4 .. b6
  const a = Math.max(Math.min(fade(t, S('a2'), 1.0), fadeOut(t, S('a3'), 0.8)), Math.min(fade(t, S('a4'), 0.8), fadeOut(t, S('b7'), 0.6)));
  if (a <= 0) return;
  const zIn = t < S('a3') ? mixN(2.0, 1, ease(t, S('a2'), 1.2)) : t < S('a4') ? 1 : mixN(1.25, 1, ease(t, S('a4'), 0.8));
  const c = centreAt(t), st = stA(t);
  grp(a, () => {
    ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(zIn, zIn); ctx.translate(-c[0], -c[1]);
    const gA = ringA(t, 'geo'), lA = ringA(t, 'leo'), mA = ringA(t, 'meo');
    const bw = (k) => 2 + 2.5 * brighten(t, k);
    // rings
    if (lA > 0) grp(lA, () => circle(c[0], c[1], rOf(H_LEO), C.c, bw(0)));
    if (mA > 0) grp(mA, () => circle(c[0], c[1], rOf(H_MEO), C.a, bw(1)));
    grp(gA, () => circle(c[0], c[1], rOf(H_GEO), C.b, bw(2)));
    // the Earth (land, turning), the station tick
    poleView({ cx: c[0], cy: c[1], k: KE, earthAng: st, land: 1, station: 1 });
    // a5: the MEO satellites, their signals to the station
    if (mA > 0) navSats(t, c, st, mA);
    // the imaging satellite (low ring); in b5 it climbs; in b6 it is gone
    imagingSat(t, c, lA);
    // the broadcast satellite (geostationary ring) with its gold spoke
    broadcastSat(t, c, st, gA);
    ctx.restore();
  });
}
function navSats(t, c, st, mA) {
  const sig = fade(t, cue('a5', 0), 0.5) * fadeOut(t, S('a6'), 0.5), lim = Math.acos(K4.RE_EQ / (K4.RE_EQ + H_MEO)) - 0.05;
  const S0 = PP(c, st, 0);
  for (let j = 0; j < NMEO; j++) {
    const aj = meoA(t, j), p = PP(c, aj, H_MEO), d = Math.abs(wrapPi(aj - st));
    if (sig > 0 && d < lim) {
      const vis = sig * clamp((lim - d) / 0.25);
      grp(vis, () => {
        line(p[0], p[1], S0[0], S0[1], rgba(C.a, 0.75), 1.4);
        const u = ((t - cue('a5', 0)) * 0.9 + j * 0.37) % 1; dot(p[0] + (S0[0] - p[0]) * u, p[1] + (S0[1] - p[1]) * u, 3, C.a);
      });
    }
    grp(mA, () => orbDot(p[0], p[1], C.a, 4));
  }
}
function imagingSat(t, c, lA) {
  if (lA <= 0 || t >= S('b6') + 0.6) return;
  const climb = ease(t, cue('b5', 0), 2.0), km = mixN(H_LEO, H_GEO, climb), ang = leoA(t);
  const a = lA * fade(t, cue('a4', 0) + 0.2, 0.4) * fadeOut(t, S('b6'), 0.5);
  const p = PP(c, ang, km);
  // b5: its footprint, growing as it climbs
  const fp = fade(t, S('b5'), 0.4) * fadeOut(t, S('b6'), 0.5);
  if (fp > 0) grp(fp, () => footprintSide(c[0], c[1], K4.RE_EQ * KE, rOf(km), ang, { earth: false, sat: 0, lines: 1, cap: 0.8 + 0.6 * window01(t, cue('b5', 1), cue('b5', 1) + 1.2, 0.3, 0.5) }));
  grp(a, () => orbDot(p[0], p[1], C.c, 5));
  // b4: its label
  const lb = window01(t, S('b4') + 0.4, S('b6'), 0.4, 0.4), q = PP(c, ang, km + 2600);
  if (lb > 0) tagPad('imaging satellite', q[0] + 34 * Math.cos(ang), q[1] - 14 * Math.sin(ang), C.c, F.UI(17, 700), 'center', lb);
}
function broadcastSat(t, c, st, gA) {
  // b6: it drops to the low ring at "נוריד", races at "חולף"
  const drop = ease(t, cue('b6', 0), 2.0), km = mixN(H_GEO, H_LEO, drop);
  const rel = t > cue('b6', 2) ? (W_LEO - SPIN) * (t - cue('b6', 2)) * lin(t, cue('b6', 2), 0.8) : 0;
  const ang = st + rel, p = PP(c, ang, km), T0 = PP(c, st, 0);
  const lost = fade(t, cue('b6', 3), 0.4);
  // the spoke: the dish's line of sight, fixed in the Earth's frame
  const spokeA = (t < S('a3') ? 1 : 0.6) * gA;
  const far = PP(c, st, H_GEO + 4000);
  grp(spokeA, () => line(T0[0], T0[1], far[0], far[1], lost > 0 ? mix(C.star, C.d, lost) : C.star, t < S('a3') ? 2.6 : 2, lost > 0.5 ? [6, 5] : null));
  // the link from the station to the satellite while the satellite is above its horizon (b6)
  if (t > cue('b6', 2)) {
    const lim = Math.acos(K4.RE_EQ / (K4.RE_EQ + km)), d = Math.abs(wrapPi(ang - st)), vis = clamp((lim - d) / 0.2);
    if (vis > 0) grp(vis * gA, () => line(T0[0], T0[1], p[0], p[1], C.b, 2));
  }
  grp(gA, () => orbDot(p[0], p[1], C.b, 5.5));
  // a2: 35,786 km on the radius
  const ch = window01(t, cue('a2', 0), S('a3'), 0.4, 0.4);
  if (ch > 0) {
    const m = PP(c, st, H_GEO * 0.55), n = [Math.cos(st + Math.PI / 2), -Math.sin(st + Math.PI / 2)];
    grp(ch, () => numChip(unitStr('35,786', 'km'), m[0] + n[0] * 92, m[1] + n[1] * 92, C.b));
  }
  // b4: its label
  const lb = window01(t, S('b4') + 0.6, cue('b6', 2), 0.4, 0.4), q = PP(c, ang, km + 2600);
  if (lb > 0) tagPad('TV satellite', q[0] + 34 * Math.cos(ang), q[1] - 14 * Math.sin(ang), C.b, F.UI(17, 700), 'center', lb);
}

/* the lens on the ground and the low orbit (a4: 786 km; a5: the station's 420 km) */
const LENS_R = 112;
function heightLens(t) {
  const a = window01(t, cue('a4', 0), S('a6'), 0.5, 0.5);
  if (a <= 0) return;
  const kz = 78 / 786, gy = LENS[1] + 48, Rz = 6371 * kz, cx = LENS[0], cy = gy + Rz;
  const sw = lin(t, S('a5'), 0.6);                       // a5: the station instead of the low orbit
  grp(a, () => {
    const c = centreAt(t), dir = Math.atan2(c[1] - LENS[1], c[0] - LENS[0]) + Math.PI;
    lensInset(LENS[0], LENS[1], LENS_R, () => {
      earth(cx, cy, Rz);
      grp(1 - sw, () => { circle(cx, cy, Rz + 786 * kz, C.c, 2.5); dim(cx - 40, gy, cx - 40, gy - 786 * kz, 1, null); });
      grp(sw, () => { circle(cx, cy, Rz + 420 * kz, C.text, 2, [6, 5]); dim(cx - 40, gy, cx - 40, gy - 420 * kz, 1, null); saticon(cx + 30, gy - 420 * kz, 0.9); });
    }, { from: [c[0] + Math.cos(dir) * 26, c[1] + Math.sin(dir) * 26, 6] });
    const lab = unitStr(sw < 0.5 ? '786' : '420', 'km'), sub = T(sw < 0.5 ? 'low orbit' : 'space station');
    grp(Math.abs(sw - 0.5) * 2, () => { numChip(lab, LENS[0], LENS[1] + LENS_R + 36, sw < 0.5 ? C.c : C.text); text(sub, LENS[0], LENS[1] - LENS_R - 22, C.ink2, F.UI(20, 700)); });
  });
}
function a4Chip(t) {
  const a = window01(t, cue('a4', 1), S('a5'), 0.4, 0.4);
  if (a > 0) grp(a, () => iconChip('lap: about 100 min', X(255), 330, C.c, (x, y) => { circle(x, y, 9, C.c, 2); arrow(x + 9, y, x + 9, y - 2, C.c, 2); }));
}
function a5Phone(t) {
  const a = window01(t, S('a5') + 0.3, S('a6'), 0.5, 0.5);
  if (a <= 0) return;
  const c = centreAt(t), T0 = PP(c, stA(t), 0), ph = [X(300), 420], bars = 4 * lin(t, cue('a5', 0) + 0.3, 1.2);
  grp(a, () => {
    line(T0[0], T0[1], ph[0], ph[1] - 50, hx(C.star, '88'), 1.4, [4, 5]);
    phoneIcon(ph[0], ph[1], 1.25, { bars: Math.floor(bars), glow: lin(t, cue('a5', 0), 0.8) });
    text(T('your phone'), ph[0], ph[1] + 88, C.ink2, F.UI(20, 700));
  });
  // "fifty times": the dim to the navigation ring and the ratio
  const d = fade(t, cue('a5', 1), 0.8);
  if (d > 0) {
    const ang = -50 * D2R, A = PP(c, ang, 0), B = PP(c, ang, H_MEO);
    grp(fadeOut(t, S('a6') - 0.4, 0.4), () => {
      dim(A[0], A[1], B[0], B[1], d, unitStr('20,200', 'km'), (A[0] + B[0]) / 2 + 74, (A[1] + B[1]) / 2 + 22, 'center', F.SN(22), C.a);
      grp(fade(t, cue('a5', 1) + 0.6, 0.4), () => numChip('×48 ≈ 50', LENS[0], LENS[1] + LENS_R + 96, C.star));
    });
  }
}
function a6Chips(t) {
  const a = fadeOut(t, S('T1'), 0.5);
  [['imaging', C.c], ['navigation', C.a], ['TV', C.b]].forEach(([s, col], i) => {
    const p = pop(t, S('a6') + 0.2 + 0.35 * i, 0.4); if (!p.on) return;
    const x = X(HE ? 470 + 170 * i : 430 + 205 * i);   // English: the longer words need more room
    grp(a, () => popAt(p, x, 76, () => iconChip(s, x, 76, col, (xx, yy) => orbDot(xx, yy, col, 5))));
  });
  // "חוקים": reminders of chapters 1 to 3, ghosted beside the Earth
  const g = (k) => window01(t, cue('a6', 1) + 0.25 * k, E('a6') + 0.4, 0.5, 0.6) * 0.9;
  const gx = X(1060);
  grp(g(0), () => formula(['v', '=', ['√', [['/', ['G', 'M'], ['r']]]]], gx, 210, 30, C.ink2));
  grp(g(1), () => { ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(gx, 330, 64, 36, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); dot(gx + 44, 330, 4, C.ink2); });
  grp(g(2), () => { ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.strokeRect(gx - 70, 420, 140, 64); ctx.beginPath(); for (let k = 0; k <= 40; k++) { const x = gx - 70 + 140 * k / 40, y = 452 - 22 * Math.sin(k / 40 * 4 * Math.PI); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); });
}
function a7Question(t) {
  const p = pop(t, cue('a7', 0), 0.5); if (!p.on) return;
  grp(fadeOut(t, S('T1'), 0.5), () => popAt(p, X(1010), 330, () => qMark(X(1010), 330, 140, C.star)));
}

/* the roof again (a3): the imaging satellite crosses the sky in under ten minutes */
function a3Pass(t) {
  const t0 = S('a3') + 0.9, t1 = cue('a3', 1), u = lin(t, t0, t1 - t0);
  const a = fade(t, S('a3') + 0.5, 0.4) * fadeOut(t, t1 + 0.4, 0.7);
  if (a <= 0) return;
  const P = (v) => { const th = Math.PI * (1 - v), x0 = 40, x1 = W - 40; return [mixN(x0, x1, (1 + Math.cos(th)) / 2), 548 - 470 * Math.sin(th)]; };
  grp(a, () => {
    ctx.save(); ctx.strokeStyle = rgba(C.star, 0.45); ctx.lineWidth = 2; ctx.setLineDash([3, 6]); ctx.beginPath();
    for (let k = 0; k <= 60; k++) { const q = P(u * k / 60); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
    if (u < 1 && t >= t0) { const q = P(u); sat(q[0], q[1], 1); tagPad('imaging satellite', q[0], q[1] + 30, C.star, F.UI(18, 700)); }
    const sec = Math.round(570 * u), lab = Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2);
    clockChip(lab, 640, 70, C.star, u * 9.5 / 12, 'center');
  });
}
/* a1: no motor, no tracking */
function a1Notes(t) {
  const a = fadeOut(t, S('a2'), 0.3);
  const Z = roofZoom(t), D = rz(Z, DISH);
  const p1 = pop(t, cue('a1', 0), 0.45), p2 = pop(t, cue('a1', 0) + 1.6, 0.45);
  const x1 = D[0] + SIDE * 190, y1 = D[1] - 150, y2 = D[1] - 40;
  grp(a, () => {
    popAt(p1, x1, y1, () => iconChip('no motor', x1, y1, C.d, (x, y) => { motorIcon(x, y, 0.8); crossMark(x, y, 1.1, C.d); }));
    popAt(p2, x1, y2, () => iconChip('no tracking', x1, y2, C.d, (x, y) => { ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x, y + 4, 10, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.restore(); crossMark(x, y, 1.1, C.d); }));
    const p3 = pop(t, cue('a1', 1) + 0.3, 0.45);
    popAt(p3, x1, y2 + 100, () => iconChip('broadcast never stops', x1, y2 + 100, C.b, (x, y) => tvIcon(x, y, 0.7, 1)));
  });
}

/* ------------------------------------------------------------------ section B */
function missionCard(t) {
  const a = window01(t, S('b1') + 0.1, S('b4'), 0.5, 0.5);
  if (a <= 0) return;
  const x0 = RX(200, 360), y0 = 78, w = 360, h = 250, xs = HE ? x0 + w - 28 : x0 + 28, al = AL('left');
  grp(a, () => {
    card(x0, y0, w, h, C.line, 'f0');
    text(T('Mission'), xs, y0 + 34, C.star, F.UI(26, 800), al);
    line(x0 + 20, y0 + 60, x0 + w - 20, y0 + 60, C.line, 1.2);
    // line 1: the orbit, the first decision
    const f = fade(t, cue('b1', 0), 0.4), y1 = y0 + 96;
    grp(1 - f, () => line(HE ? xs - 210 : xs + 48, y1 + 12, HE ? xs - 48 : xs + 210, y1 + 12, C.muted, 1.5, [5, 5]));
    grp(f, () => {
      const bx = HE ? xs - 14 : xs + 14; dot(bx, y1, 15, C.star); text('1', bx, y1 + 1, C.onStar, F.SN(18));
      text(T('orbit'), HE ? xs - 42 : xs + 42, y1, C.text, F.UI(26, 700), al);
    });
    ['satellite', 'camera', 'ground station'].forEach((s, i) => {
      const yy = y1 + 46 * (i + 1), la = fade(t, S('b1') + 0.9 + 0.25 * i, 0.4);
      grp(la * 0.75, () => { lockIcon(HE ? xs - 14 : xs + 14, yy, 0.85, 0, C.muted); text(T(s), HE ? xs - 42 : xs + 42, yy, C.muted, F.UI(22, 600), al); });
    });
  });
}
const B_CHIPS = [
  ['what it sees', (x, y) => { earth(x, y, 9); ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 9, -1.1, -0.2); ctx.stroke(); ctx.restore(); }],
  ['how much detail', (x, y) => pixelGlyph(x + 4, y + 4, 0.72)],
  ['how often', (x, y) => { circle(x, y, 10, C.text, 2); line(x, y, x, y - 6, C.text, 2); line(x, y, x + 5, y + 3, C.text, 2); }],
  ['what light', (x, y) => sunDisc(x, y, 6)],
  ['how many satellites', null],
  ['what it costs', (x, y) => coinStack(x, y + 9, 0.62, 3)]
];
function bChips(t) {
  const a = fadeOut(t, S('b4'), 0.5);
  const starts = [cue('b2', 0), cue('b2', 1), cue('b2', 2), cue('b2', 3), cue('b3', 0), cue('b3', 1)];
  B_CHIPS.forEach(([s, icon], i) => {
    const p = pop(t, starts[i], 0.4); if (!p.on) return;
    const x = X(i % 2 ? (HE ? 560 : 580) : (HE ? 330 : 300)), y = 396 + 64 * Math.floor(i / 2);
    let ic = icon, o = {};
    if (i === 4) {                                       // one satellite that multiplies to five
      const n = 1 + Math.floor(4.99 * lin(t, starts[4] + 0.3, 1.4));
      ic = (xx, yy) => { for (let k = 0; k < n; k++) dot(xx + (k - 2) * 13, yy, 4.2, C.a); }; o = { iconW: 64 };
    }
    grp(a, () => popAt(p, x, y, () => iconChip(s, x, y, C.text, ic, o)));
  });
  // "מה רואים": a small footprint on the Earth under the low satellite
  const fp = window01(t, cue('b2', 0), S('b4'), 0.4, 0.4);
  if (fp > 0) { const c = centreAt(t); grp(fp * 0.9, () => footprintSide(c[0], c[1], K4.RE_EQ * KE, rOf(H_LEO), leoA(t), { earth: false, sat: 0, lines: 0.6 })); }
}
function swapArrows(t) {
  const p = smooth(t, cue('b4', 0), 0.8), a = fadeOut(t, cue('b5', 0), 0.4);
  if (p <= 0 || a <= 0) return;
  const c = EB, a1 = (HE ? 50 : 130) * D2R, a2 = (HE ? 18 : 162) * D2R;
  const A = PP(c, a1, H_LEO + 1200), B = PP(c, a1, H_GEO - 2500), C2 = PP(c, a2, H_GEO - 2500), D = PP(c, a2, H_LEO + 1200);
  grp(a, () => { curveArrow(A[0], A[1], B[0], B[1], HE ? 26 : -26, p, C.c, 3); curveArrow(C2[0], C2[1], D[0], D[1], HE ? 26 : -26, p, C.b, 3); });
}
const INSET_S = 220;
function b5Inset(t) {
  const a = window01(t, S('b5') + 0.4, S('b6'), 0.5, 0.4);
  if (a <= 0) return;
  const st = [128, 48, 24, 14, 8], k = Math.min(4, Math.floor(lin(t, cue('b5', 2), 1.4) * 5));
  grp(a, () => {
    text(T('what the camera sees'), INSET[0], INSET[1] - INSET_S / 2 - 22, C.ink2, F.UI(20, 700));
    sceneTile('lot', INSET[0] - INSET_S / 2, INSET[1] - INSET_S / 2, INSET_S, { blocks: k ? st[k] : 0 });
    const p1 = pop(t, cue('b5', 1), 0.4), p2 = pop(t, cue('b5', 2) + 0.2, 0.4);
    popAt(p1, INSET[0], 434, () => iconChip('sees more', INSET[0], 434, C.c, (x, y) => checkMark(x, y, 1.1, C.c)));
    popAt(p2, INSET[0], 494, () => iconChip('details are lost', INSET[0], 494, C.d, (x, y) => crossMark(x, y, 1.1, C.d)));
  });
}
function b6Inset(t) {
  const a = window01(t, S('b6') + 0.4, S('b7'), 0.5, 0.5);
  if (a <= 0) return;
  const x0 = INSET[0] - 130, y0 = INSET[1] - 110, lost = fade(t, cue('b6', 3), 0.4);
  const bars = lost > 0 ? 5 * (1 - lost) : 1 + 4 * lin(t, cue('b6', 1), 0.9);
  grp(a, () => {
    card(x0, y0, 260, 220, C.line, 'ee');
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, 260, 220); ctx.clip();
    houseIcon(INSET[0] + 20, y0 + 210, 0.55, { lit: 0.5 });
    const dp = [INSET[0] + 20 + SIDE * 22, y0 + 210 - 72];
    dishIcon(dp[0], dp[1], -Math.PI / 2 + SIDE * 0.55, 0.9);
    if (lost > 0) grp(lost, () => crossMark(dp[0] + SIDE * 6, dp[1] - 30, 1.4, C.d));
    ctx.restore();
    signalBars(HE ? x0 + 16 : x0 + 200, y0 + 70, 1, bars, lost > 0 ? C.d : C.c);
    const p1 = pop(t, cue('b6', 1), 0.4), p2 = pop(t, cue('b6', 3), 0.4);
    popAt(p1, INSET[0], 434, () => iconChip('strong signal', INSET[0], 434, C.c, (x, y) => checkMark(x, y, 1.1, C.c)));
    popAt(p2, INSET[0], 494, () => iconChip('the dish loses it', INSET[0], 494, C.d, (x, y) => crossMark(x, y, 1.1, C.d)));
  });
}
// the balance: b7 full size, from T2 on a small icon in the reading-order end corner; d2 tips it once
function balance(t) {
  if (t < S('b7')) return;
  const sm = ease(t, S('T2'), 0.6), a = fade(t, S('b7') + 0.1, 0.5) * fadeOut(t, S('d6'), 0.6);
  const cx = mixN(640, BAL_SMALL[0], sm), cy = mixN(268, BAL_SMALL[1], sm), s = mixN(1.1, 0.24, sm);
  const g = lin(t, cue('b7', 0), 0.6), c = lin(t, cue('b7', 1), 0.6);
  let tilt = 0.16 * eo3(g) * (1 - eo3(c)) + (c > 0 ? 0.05 * Math.sin((t - cue('b7', 1)) * 9) * Math.exp(-(t - cue('b7', 1)) * 3) : 0);
  if (t > cue('d2', 1)) { const u = t - cue('d2', 1); tilt += 0.22 * Math.sin(u * 5) * Math.exp(-u * 2.2); }
  grp(a, () => dealScale(cx, cy, { s: s, gives: 'gives', costs: 'takes', givesA: g, costsA: c, tilt: tilt, text: s > 0.5 }));
  // "כל מסלול הוא עסקה"
  const sa = fade(t, cue('b7', 2), 0.5) * fadeOut(t, S('T2'), 0.4);
  if (sa > 0) grp(sa, () => {
    text(T('Every orbit is a deal'), 640, 512, C.text, F.DISP(84));
    const w = measure(T('Every orbit is a deal'), F.DISP(84)), p = smooth(t, cue('b7', 2) + 0.3, 0.9);
    partLine(HE ? 640 + w / 2 : 640 - w / 2, 566, HE ? 640 - w / 2 : 640 + w / 2, 566, p, C.star, 4);
  });
}

/* ------------------------------------------------------------------ section C: the stairs and the six questions */
const KINDS = ['ruler', 'geo', 'heo', 'sso', 'repeat', 'const'];
const STEP = (i) => [X(230 + 165 * i), 545 - 70 * i];
const LISTP = (i) => [X(520), 128 + 72 * i];
function stairsXform(t) {                               // c4: small, in the reading-order start corner
  const u = ease(t, S('c4'), 1.0), s = mixN(1, 0.3, u);
  const bx = HE ? W - 40 : 40, by = 46;                 // where the stairs' reading-order start top corner goes
  const ax = X(148), ay = 120;
  return { s: s, ox: mixN(0, bx - ax * s, u) + (1 - u) * 0, oy: mixN(0, by - ay * s, u), u: u };
}
function stepMark(t, i) {                               // gap (pink) and check (green) on step i
  const gapT = i === 0 ? cue('c2', 2) : i === 1 ? cue('c3', 1) : cue('c3', 2) + 0.28 * (i - 2) + 0.25;
  const okT = i === 0 ? cue('c3', 0) + 0.4 : i < 5 ? cue('c3', 2) + 0.28 * (i - 1) + 0.15 : 1e9;
  return { gap: fade(t, gapT, 0.3) * fadeOut(t, okT, 0.25), ok: fade(t, okT, 0.3), gapT: gapT };
}
function stairs(t) {
  const a = Math.min(fade(t, S('c1') + 0.2, 0.5), t > S('T3') ? mixN(1, 0.3, lin(t, S('T3'), 0.5)) : 1, fadeOut(t, S('d6'), 0.6));
  if (a <= 0) return;
  const XF = stairsXform(t);
  grp(a, () => {
    ctx.save(); ctx.translate(XF.ox, XF.oy); ctx.scale(XF.s, XF.s);
    for (let i = 0; i < 6; i++) {
      const p = ease(t, cue('c1', 0) + 0.12 * i, 1.0), L = LISTP(i), Sp = STEP(i);
      // the list row (grey bar) and the step block
      grp(1 - p, () => { ctx.save(); ctx.fillStyle = rgba(C.panel3, 0.9); rrect(RX(590, 240), L[1] - 12, 240, 24, 8); ctx.fill(); ctx.restore(); });
      grp(p, () => {
        ctx.save(); ctx.fillStyle = rgba(C.panel3, 0.85); ctx.fillRect(RX(230 + 165 * i - 82, 164), Sp[1], 164, 575 - Sp[1]); ctx.restore();
        line(RX(230 + 165 * i - 82, 164), Sp[1], RX(230 + 165 * i - 82, 164) + 164, Sp[1], C.ink2, 3);
        text(String(i + 1), Sp[0], Sp[1] + 26, C.muted, F.SN(20));
      });
      const g = [mixN(L[0], Sp[0], p), mixN(L[1], Sp[1] - 46, p)];
      ctx.save(); ctx.filter = p < 1 ? 'grayscale(' + (1 - p).toFixed(2) + ')' : 'none';
      grp(0.55 + 0.45 * p, () => orbitGlyph(KINDS[i], g[0], g[1], 0.62 + 0.06 * p, t));
      ctx.restore();
      // marks
      const m = stepMark(t, i), mx = X(230 + 165 * i + 58), my = Sp[1] - 84;
      if (m.gap > 0) grp(m.gap, () => { dot(mx, my, 13, rgba(C.d, 0.25)); circle(mx, my, 13, C.d, 2); line(mx - 6, my, mx + 6, my, C.d, 3); });
      if (m.ok > 0) grp(m.ok, () => { dot(mx, my, 13, rgba(C.c, 0.2)); checkMark(mx, my, 0.9, C.c); });
      // c4 ..: the current step lit
      const cur = qIndex(t);
      if (cur === i && XF.u > 0.5 && t < S('T3')) { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 6; ctx.strokeRect(RX(230 + 165 * i - 82, 164), Sp[1] - 100, 164, 100); ctx.restore(); }
    }
    // the climbing arrows (c3)
    for (let i = 0; i < 5; i++) {
      const t0 = i === 0 ? cue('c3', 0) : cue('c3', 2) + 0.28 * (i - 1), p = smooth(t, t0, i === 0 ? 0.7 : 0.3);
      const A = STEP(i), B = STEP(i + 1);
      if (p > 0) curveArrow(A[0] + SIDE * -10, A[1] - 96, B[0] - SIDE * 40, B[1] - 100, HE ? -30 : 30, p, C.star, 3);
    }
    ctx.restore();
  });
}
// c2: the low satellite, close up
function c2Detail(t) {
  const a = window01(t, cue('c2', 0), S('c3') + 0.3, 0.5, 0.5);
  if (a <= 0) return;
  const c = [X(330), 196], R = 54, rr = R * (6371 + 786) / 6371, ang = 0.6 + (t - cue('c2', 0)) * 1.6 * (HE ? 1 : 1);
  const pr = fade(t, cue('c2', 2), 0.5);
  grp(a, () => {
    const s0 = STEP(0); line(s0[0], s0[1] - 100, c[0], c[1] + rr + 12, hx(C.muted, 'aa'), 1.4, [4, 5]);
    earth(c[0], c[1], R);
    if (pr > 0) grp(pr, () => {               // the rest of the Earth, hatched: what it does not see
      ctx.save(); ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, 2 * Math.PI); const lam = Math.acos(R / rr);
      ctx.moveTo(c[0], c[1]); ctx.arc(c[0], c[1], R, -(ang + lam), -(ang - lam)); ctx.closePath(); ctx.clip('evenodd');
      ctx.strokeStyle = rgba(C.d, 0.7); ctx.lineWidth = 2; for (let q = -2 * R; q < 2 * R; q += 8) { ctx.beginPath(); ctx.moveTo(c[0] + q, c[1] - R); ctx.lineTo(c[0] + q + R, c[1] + R); ctx.stroke(); }
      ctx.restore();
    });
    circle(c[0], c[1], rr, C.c, 1.6);
    footprintSide(c[0], c[1], R, rr, ang, { earth: false, sat: 0, lines: 0.8, cap: 1 });
    const p = [c[0] + rr * Math.cos(ang), c[1] - rr * Math.sin(ang)]; sat(p[0], p[1], 1);
    const p1 = pop(t, cue('c2', 1), 0.4), p2 = pop(t, cue('c2', 2), 0.4), cx = X(620);
    popAt(p1, cx, 112, () => { const ch = iconChip('sharp view', cx, 112, C.c, (x, y) => checkMark(x, y, 1, C.c)); sceneTile('lot', HE ? ch.x - 72 : ch.x + ch.w + 12, 112 - 30, 60, {}); });
    popAt(p2, cx, 196, () => iconChip('little, and briefly', cx, 196, C.d, (x, y) => crossMark(x, y, 1, C.d)));
  });
}
const QUESTIONS = ['What does altitude buy, and what does it cost?', 'How do you make a satellite stand still in the sky?', 'How do you serve the far north?',
  'How do you see the whole Earth up close, and always in the same light?', 'How do you return to exactly the same point?', "And what do you do when one satellite isn't enough?"];
function qStart(i) { return i === 0 ? cue('c4', 0) : S('c' + (4 + i)); }
function qIndex(t) { if (t < S('c4')) return -1; let k = -1; for (let i = 0; i < 6; i++) if (t >= qStart(i)) k = i; return k; }
function questions(t) {
  const a = fade(t, S('c4') + 0.5, 0.5) * fadeOut(t, S('T3'), 0.5);
  if (a <= 0) return;
  const cur = qIndex(t);
  grp(a, () => {
    text(T('six questions on the way'), X(156), 204, C.star, F.UI(28, 800), AL('left'));
    for (let i = 0; i < 6; i++) {
      const y = 256 + 57 * i, on = fade(t, qStart(i), 0.35), bx = X(122);
      dot(bx, y, 17, i <= cur ? C.star : rgba(C.panel3, 0.9)); text(String(i + 1), bx, y + 1, i <= cur ? C.onStar : C.muted, F.SN(19));
      if (on > 0) grp(on, () => text(T(QUESTIONS[i]), X(156), y, i === cur ? C.text : C.muted, F.UI(HE ? 26 : 22, i === cur ? 700 : 600), AL('left')));   // English: the longest question needs 22 px
    }
    // the silhouette of the current question, large
    for (let i = 0; i < 6; i++) {
      const w = window01(t, qStart(i), i < 5 ? qStart(i + 1) + 0.25 : S('T3'), 0.4, 0.35);
      const sx = HE ? X(1000) : 1115, sr = HE ? 150 : 130, sg = HE ? 2.3 : 2.0;   // English: smaller and closer to the edge, clear of the longest question
      if (w > 0) grp(w, () => { ctx.save(); circle(sx, 340, sr, rgba(C.line, 0.9), 1.5); ctx.restore(); orbitGlyph(KINDS[i], sx, 340, sg, t); });
    }
  });
}

/* ------------------------------------------------------------------ section D */
const FIELDS = ['786 km', 'sun-synchronous', '10:30', '10-day cycle'];
function typed(s, t, t0) { const n = Math.round(s.length * lin(t, t0, 0.5)); return s.slice(0, n); }
function idLine(t) {
  const a = window01(t, S('d1') + 0.1, cue('d3', 1) + 0.4, 0.5, 0.5);
  if (a <= 0) return;
  const lift = ease(t, cue('d3', 1), 0.5) * 30;
  grp(a, () => {
    const x0 = 190, y0 = 176 - lift, w = 900, h = 120;
    text(T("a line from a satellite's identity card"), 640, y0 - 28, C.muted, F.UI(20, 700));
    card(x0, y0, w, h, C.line, 'f0');
    const cw = HE ? [190, 250, 160, 300] : [170, 290, 150, 290], times = [cue('d1', 0), cue('d1', 1), cue('d1', 2), cue('d1', 3)];
    let xx = 0;
    cw.forEach((c, i) => {
      const cx = X(x0 + xx + c / 2), s = typed(T(FIELDS[i]), t, times[i]);
      if (i) line(X(x0 + xx), y0 + 24, X(x0 + xx), y0 + h - 24, C.line, 1.5);
      if (s) text(s, cx, y0 + h / 2, C.ink2, F.UI(32, 700));
      else if (t > S('d1') + 0.5 && Math.floor(t * 2) % 2 === 0 && i === times.findIndex((q) => t < q)) line(cx, y0 + 40, cx, y0 + h - 40, C.ink2, 2);
      // d2: a gold scan in reading order
      const sc = window01(t, S('d2') + 0.2 + 0.35 * i, S('d2') + 1.1 + 0.35 * i, 0.2, 0.3);
      if (sc > 0) grp(sc, () => line(X(x0 + xx + 16), y0 + h - 14, X(x0 + xx + c - 16), y0 + h - 14, C.star, 3));
      xx += c;
    });
  });
}
function d2Chips(t) {
  const a = fadeOut(t, cue('d3', 1), 0.5);
  if (a <= 0 || t < cue('d2', 0)) return;
  const flip = ease(t, cue('d3', 0), 0.6), y0 = 312, y1 = 392, cx = 640;
  grp(a, () => {
    const ap = smooth(t, cue('d2', 0), 0.5);
    const tail = mixN(y0, y1 - 14, flip), head = mixN(y1 - 14, y0, flip);
    if (Math.abs(head - tail) > 4) arrowP(cx, tail, cx, head, ap, C.star, 3.2);
    const p1 = pop(t, cue('d2', 0) + 0.2, 0.4), p2 = pop(t, cue('d2', 1), 0.4), xa = X(HE ? 500 : 465), xb = X(HE ? 780 : 815);
    popAt(p1, xa, y1 + 26, () => iconChip('What does it give?', xa, y1 + 26, C.c, null, { font: F.UI(26, 700), h: 54, stroke: C.c }));
    popAt(p2, xb, y1 + 26, () => iconChip('What was given up?', xb, y1 + 26, C.d, null, { font: F.UI(26, 700), h: 54, stroke: C.d }));
  });
}
function d3Proposal(t) {
  const a = window01(t, cue('d3', 1), S('d4') + 0.2, 0.5, 0.5);
  if (a <= 0) return;
  const sl = ease(t, cue('d3', 1), 0.7), x0 = RX(130, 300) + (HE ? 1 : -1) * 260 * (1 - sl), y0 = 200;
  const ec = [640, 268], rr = 84;
  grp(a, () => {
    card(x0, y0, 300, 150, C.line, 'f0');
    const xs = HE ? x0 + 300 - 24 : x0 + 24;
    text(T('Mission: requirements'), xs, y0 + 32, C.star, F.UI(HE ? 24 : 22, 800), AL('left'));
    for (let k = 0; k < 3; k++) { ctx.save(); ctx.fillStyle = rgba(C.muted, 0.45); rrect(HE ? xs - 230 + 30 * k : xs, y0 + 66 + 26 * k, 230 - 30 * k, 10, 5); ctx.fill(); ctx.restore(); }
    const ap = smooth(t, cue('d3', 1) + 0.6, 0.7), ax0 = HE ? x0 - 14 : x0 + 314, ax1 = HE ? ec[0] + rr + 20 : ec[0] - rr - 20;
    arrowP(ax0, y0 + 75, ax1, ec[1], ap, C.star, 3.2);
    earth(ec[0], ec[1], 30);
    const rp = smooth(t, cue('d3', 1) + 1.2, 1.4);
    if (rp > 0) { ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.ellipse(ec[0], ec[1], rr, rr * 0.62, -0.25, Math.PI, Math.PI + 2 * Math.PI * rp); ctx.stroke(); ctx.restore(); }
    // the sheet: an orbit proposal with five empty lines
    const sp = ease(t, cue('d3', 2), 0.6);
    if (sp > 0) grp(sp, () => {
      const sx = 470, sy = 380 + 40 * (1 - sp), sw = 340, sh = 200;
      ctx.save(); ctx.fillStyle = '#e9e6dc'; rrect(sx, sy, sw, sh, 8); ctx.fill(); ctx.restore();
      text(T('Orbit proposal'), 640, sy + 30, C.sky, F.UI(24, 800));
      for (let k = 0; k < 5; k++) line(sx + 30, sy + 62 + 28 * k, sx + sw - 30, sy + 62 + 28 * k, rgba(C.sky, 0.35), 1.6);
    });
  });
}
function tiles(t) {
  const a = Math.min(fade(t, S('d4') + 0.1, 0.5), fadeOut(t, S('d6'), 0.6));
  if (a <= 0) return;
  const labs = [['Chapter 1', 'speed and period'], ['Chapter 2', 'ellipse'], ['Chapter 3', 'ground track']], cs = [cue('d4', 0), cue('d4', 1), cue('d4', 2)];
  const up = 0;
  grp(a, () => labs.forEach(([k, s], i) => {
    const x0 = RX(160 + 330 * i, 300), y0 = 130 - up, cx = x0 + 150, cy = y0 + 132, fr = fade(t, S('d4') + 0.1 + 0.2 * i, 0.4);
    grp(fr, () => { card(x0, y0, 300, 270, C.line, 'e6'); text(T(k), cx, y0 + 30, C.a, F.UI(22, 800)); });
    const p = pop(t, cs[i], 0.45);
    popAt(p, cx, cy, () => {
      if (i === 0) {
        earth(cx, cy, 30); circle(cx, cy, 78, C.c, 2); const th = (t - cs[0]) * 1.1, px = cx + 78 * Math.cos(th), py = cy - 78 * Math.sin(th);
        arrow(px, py, px - 46 * Math.sin(th), py - 46 * Math.cos(th), C.c, 3); sat(px, py, 1);
      } else if (i === 1) {
        const f = orbitFace({ fx: cx + 46, fy: cy, k: 1, a: 100, e: 0.55, dir: Math.PI, earth: false, col: C.e, w: 2.4 });
        earth(cx + 46, cy, 16); const q = f.pt((t - cs[1]) * 1.2); sat(q[0], q[1], 1);
      } else {
        const M = worldMap(cx - 125, cy - 62, 250, 125, { grid: 0.6 });
        const pts = []; for (let k = 0; k <= 120; k++) { const lo = -180 + 3 * k; pts.push([42 * Math.sin((lo + 60) * D2R), lo]); }
        M.track(pts.slice(0, Math.max(2, Math.round(121 * clamp((t - cs[2]) / 1.6)))), C.b, 2.4);
      }
    });
    grp(fade(t, cs[i] + 0.2, 0.4), () => text(T(s), cx, y0 + 244, C.text, F.UI(22, 700)));
  }));
}
function drawer(t) {
  const a = Math.min(fade(t, S('d5') + 0.2, 0.5), fadeOut(t, S('d6'), 0.5));
  if (a <= 0) return;
  const open = ease(t, cue('d5', 0), 0.6) * (1 - ease(t, cue('d5', 0) + 1.9, 0.6));
  const cx = X(1000), y = 490;
  grp(a, () => {
    // the formula card, behind the drawer's front, rises as it opens
    ctx.save(); ctx.beginPath(); ctx.rect(cx - 160, y - 92, 320, 92); ctx.clip();
    formulaCard(['T', '=', '2', 'π', ['√', [['/', ['a', '^3'], ['G', 'M']]]]], cx, y + 60 - 108 * open, 26, C.text);
    ctx.restore();
    ctx.save(); ctx.fillStyle = C.panel3; rrect(cx - 150, y, 300, 70, 10); ctx.fill(); ctx.strokeStyle = C.e; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    line(cx - 34, y + 50, cx + 34, y + 50, C.e, 4);
    text(T('deep dive'), cx, y + 24, C.e, F.UI(24, 800));
  });
}
function rulerEnd(t) {
  const a = fade(t, S('d6') + 0.3, 0.6);
  if (a <= 0) return;
  grp(a, () => {
    const g = ease(t, S('d6') + 0.4, 2.4);
    altRuler({ cx: 60, cy: 300, k: 0.024, maxKm: 40000, grow: g, labelEvery: 10000, tickEvery: 5000 });
  });
  nextUp(t, S('d6') + 1.2, 'FIRST TOPIC', 'Orbits by altitude', 492);
}

/* ------------------------------------------------------------------ the video */
window.VIDEO = makeVideo({
  init: () => {
    setup();
    TAGS.push([S('a2') + 0.6, S('a3'), ['distances to scale']]);
    TAGS.push([S('a4') + 0.4, S('b7'), ['distances to scale']]);
    TAGS.push([S('d6') + 0.6, DUR, ['altitude to scale']]);
  },
  scenes: (t) => {
    // S, a1, a3: the roof
    const roofA = Math.max(t < S('a2') + 1.2 ? fadeOut(t, S('a2'), 1.0) : 0, t >= S('a3') && t < S('a4') + 0.8 ? Math.min(fade(t, S('a3'), 0.8), fadeOut(t, S('a4'), 0.8)) : 0);
    if (roofA > 0) {
      if (t < S('a3')) {
        const shrink = ease(t, S('a2'), 1.2), Z = roofZoom(t), D = rz(Z, DISH);
        ctx.save(); ctx.translate(D[0], D[1]); ctx.scale(1 - 0.7 * shrink, 1 - 0.7 * shrink); ctx.translate(-D[0], -D[1]);
        roof(t, roofA); ctx.restore();
      } else roof(t, roofA);
    }
    yearChip(t);
    if (t > S('a1') && t < S('a2') + 0.4) a1Notes(t);
    if (t > S('a3') && t < S('a4') + 0.5) a3Pass(t);
    earthScene(t);
    heightLens(t); a4Chip(t); a5Phone(t);
    if (t > S('a6') && t < S('b1')) a6Chips(t);
    a7Question(t);
    missionCard(t); bChips(t); swapArrows(t); b5Inset(t); b6Inset(t);
    balance(t);
    stairs(t); c2Detail(t); questions(t);
    idLine(t); d2Chips(t); d3Proposal(t); tiles(t); drawer(t); rulerEnd(t);
  }
});
