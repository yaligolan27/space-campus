/* Apollo chapter 4, topic 4 summary video: "Polar and sun-synchronous", in English and Hebrew. Storyboard: videos/plan.md, ch04_t4.
   Narration rows and cue words: tools/video/ch04_t4_script.py. Timeline: courses/apollo/chapters/04-orbit-types/videos/t4/timeline.<lang>.json.
   Every on-screen string is written in English and goes through T() (the kit's label helpers apply it themselves); its Hebrew
   is in the DICT block below. Loaded after core.js, ch01_kit.js, the chapter's sims/00-land.js and ch04_kit.js. Every frame is a pure function of t.
   Layout: the globes, the year seen from above (the Sun at the centre, the Earth going counter-clockwise), the graph of the turning rate
   and the side view with the Sun at the right are never mirrored; the readout column of every section stands at the reading-order end,
   and the pictures move over to leave it room (positions set in setup(), since X() needs HE). */
'use strict';
Object.assign(DICT, {
  'CHAPTER 4 · TOPIC 4 · SUMMARY': 'פרק 4 · נושא 4 · סיכום', 'Polar and sun-synchronous': 'קוטבי והליוסינכרוני',
  'How do you see the whole Earth up close, and always in the same light?': 'איך רואים את כל כדור הארץ מקרוב, ותמיד באותו אור?',
  'inclination': 'נטייה', 'Israel': 'ישראל', 'space station · 51.6° · 78% of the surface': 'תחנת החלל · 51.6° · 78% מהשטח',
  'polar orbit': 'מסלול קוטבי', 'lap': 'הקפה', 'about 100 min': 'כ-100 דקות', 'laps': 'הקפות', 'about 2,800 km': 'כ-2,800 ק״מ',
  'the plane is fixed': 'המישור קבוע', 'scans': 'סורק', 'local time': 'שעה מקומית', 'the Sun': 'השמש',
  'about 1° a day': 'כמעלה ביום', 'as in the sidereal day': 'כמו ביממה הכוכבית', 'local time over the equator': 'שעה מקומית מעל קו המשווה',
  '4 min a day': '4 דקות ביום', 'sun-synchronous orbit': 'מסלול הליוסינכרוני', 'exaggerated': 'מוגזם', 'altitude': 'גובה',
  'turn rate · east': 'קצב הסיבוב · מזרחה', '0.986° a day': '0.986° ביום', 'east': 'מזרחה', 'west': 'מערבה', 'degrees a day': 'מעלות ביום',
  "the Sun's rate": 'קצב השמש', '5° a day west · space station': '5° ביום מערבה · תחנת החלל', '0° a day': '0° ביום',
  'retrograde orbit': 'מסלול נסוג', 'latitudes': 'קווי רוחב', 'up to 82°': 'עד 82°', 'imaging satellites': 'לווייני צילום',
  'short shadows': 'צללים קצרים', 'dawn-dusk orbit': 'מסלול דמדומים', 'radar satellites': 'לווייני מכ״ם', "the Earth's shadow": 'צל כדור הארץ',
  'in shadow': 'בצל', '34 min of 100': '34 דקות מתוך 100', 'day 1': 'יום 1', 'day 2': 'יום 2', 'day 3': 'יום 3',
  'Repeat ground track and frozen orbits': 'מסלול נעול ומסלול קפוא',
  'Only latitudes up to the inclination': 'רק קווי רוחב עד הנטייה', 'Polar orbit:': 'מסלול קוטבי:', 'the whole Earth in a day': 'כל כדור הארץ ביממה',
  '14 laps': '14 הקפות', 'Fixed plane:': 'מישור קבוע:', 'angle to the Sun shifts about 1° a day': 'הזווית לשמש משתנה כמעלה ביום',
  'local time drifts': 'השעה המקומית נודדת', 'Sun-synchronous:': 'הליוסינכרוני:', 'the flattening turns the plane east': 'הפחיסות מסובבת את המישור מזרחה',
  'local time stays fixed': 'השעה המקומית קבועה', 'about 98°': 'כ-98°', '10:30 · imaging': '10:30 · צילום', '6:00 / 18:00 · radar': '6:00 / 18:00 · מכ״ם'
});

const ease = (t, t0, d) => eio3(lin(t, t0, d));
const TAU = 2 * Math.PI, YEAR = K4.YEAR;
const A_A = K4.RE + 800, T_A = K4.period(A_A), RHO_A = A_A / K4.RE;   // section A: the demonstration orbit of sim t4-polar (800 km, 100.7 min)
const RA = K4.T_SID / 24;                                             // sim seconds per second of video while the globe turns in A (a turn in 24 s)
const H_C = 700, I_C = 98.2, RHO_C = (K4.RE + H_C) / K4.RE;           // section C: the sun-synchronous ring at 700 km
const YV = { cx: 640, cy: 318, D: 228 };                              // the year from above (B, C): the Sun at the centre
let COL, GA, GC, GD, GR, SCX, COLT, TTURN = 0, LV0 = 0, NODE_I = 0, M0A = 0, TE_A4 = 0, SEG = [], LAST = null;
function setup() {
  COL = X(1075); GA = { x: 640, y: 318 }; GC = { x: HE ? 760 : 520, y: 330 }; GD = { x: HE ? 760 : 520, y: 330 };
  GR = { x: HE ? 430 : 110, y: 118, w: 730, h: 360 }; SCX = X(330); COLT = { x: COL - 85, y: 250, s: 170 };
  buildA();
}
const sdir = () => (HE ? -1 : 1);
const latLbl = (v, north) => Math.round(v) + '° ' + (HE ? (north ? 'צפון' : 'דרום') : (north ? 'N' : 'S'));
const wrapPi = (a) => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
// an arc (math angles, counter-clockwise, screen y down) grown to p, with an arrowhead at its end
function arcArrow(cx, cy, r, a0, a1, col, w, p) {
  if (p <= 0) return;
  const n = 28, pts = []; for (let k = 0; k <= n; k++) { const a = a0 + (a1 - a0) * p * k / n; pts.push([cx + r * Math.cos(a), cy - r * Math.sin(a)]); }
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.4; ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach((q, k) => (k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); ctx.restore();
  const q0 = pts[n - 3], q1 = pts[n]; arrow(q0[0], q0[1], q1[0], q1[1], col, w || 2.4);
}
function pinIcon(x, y, s, col) {                       // a map pin, its point at (x, y)
  s = s || 1; ctx.save(); ctx.fillStyle = col || C.star; ctx.beginPath(); ctx.arc(x, y - 13 * s, 7 * s, Math.PI * 0.85, Math.PI * 0.15); ctx.lineTo(x, y); ctx.closePath(); ctx.fill(); ctx.restore(); dot(x, y - 13 * s, 2.6 * s, C.sky);
}
function miniClock(x, y, r, h, col) {                 // a small clock face at h hours
  dot(x, y, r, hx(C.panel, 'ee')); circle(x, y, r, col, 1.8);
  const ah = TAU * (h % 12) / 12, am = TAU * ((h * 60) % 60) / 60;
  line(x, y, x + r * 0.55 * Math.sin(ah), y - r * 0.55 * Math.cos(ah), col, 2); line(x, y, x + r * 0.8 * Math.sin(am), y - r * 0.8 * Math.cos(am), C.text, 1.4);
}
function dialClock(x, y, h, col) {                    // the column's dial: local time of the equator crossing
  col = col || C.star;
  text(T('local time over the equator'), x, y - 62, C.muted, F.SMALL);
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, 44, 0, TAU); ctx.fillStyle = hx(C.panel, 'e6'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  for (let k = 0; k < 12; k++) { const a = TAU * k / 12; line(x + 35 * Math.sin(a), y - 35 * Math.cos(a), x + 41 * Math.sin(a), y - 41 * Math.cos(a), C.muted, k % 3 ? 1 : 2.2); }
  const ah = TAU * (h % 12) / 12, am = TAU * ((h * 60) % 60) / 60;
  line(x, y, x + 22 * Math.sin(ah), y - 22 * Math.cos(ah), col, 3.6); line(x, y, x + 33 * Math.sin(am), y - 33 * Math.cos(am), C.text, 2); dot(x, y, 3.6, col);
  text(Math.abs(h - 6) < 0.03 ? '06:00 / 18:00' : K4.hm(h), x, y + 66, col, F.SN(24));
}
function fieldTile(x, y, s, h, o) {                   // the field at h hours, cross-faded between half hours
  o = o || {}; const h0 = Math.floor(h * 2) / 2, f = (h - h0) * 2;
  sceneTile('field', x, y, s, Object.assign({}, o, { hour: h0 }));
  if (f > 0.01) sceneTile('field', x, y, s, Object.assign({}, o, { hour: h0 + 0.5, a: f * (o.a === undefined ? 1 : o.a), frame: false }));
}

/* ------------------------------------------------------------------ section A: a fixed ring, the globe turning under it */
// simulated time of section A: frozen until the globe starts to turn, then laps paced on the cue words (the satellite starts lap 1 at the south pole in a4)
function buildA() {
  TTURN = cue('a1', 1); SEG = []; let s = 0;
  const add = (t0, t1, s1, ez) => { SEG.push({ t0: t0, t1: t1, s0: s, s1: s1, ez: !!ez }); s = s1; };
  add(TTURN, S('a4'), RA * (S('a4') - TTURN));
  TE_A4 = s;
  const L2 = cue('a4', 1) - 0.9;                                       // lap 2 crosses the equator on the cue word "twenty-five"
  add(S('a4'), L2, s + T_A);
  add(L2, cue('a4', 2) + 0.2, s + T_A);
  const q = S('a5') + 0.2; add(cue('a4', 2) + 0.2, q, s + 420 * (q - cue('a4', 2) - 0.2));
  add(q, cue('a5', 1) - 0.2, TE_A4 + K4.T_SID + 0.02 * T_A, true);    // fourteen laps: one turn of the Earth
  LAST = { t: cue('a5', 1) - 0.2, s: s, r: 900 };
  LV0 = 10 + K4.ROT * simA(cue('a2', 2));                              // Israel 25° east of the centre on the cue word "Israel"
  NODE_I = LV0 - 50; M0A = -90 - 360 * TE_A4 / T_A;
}
function simA(t) {
  if (t <= TTURN) return 0;
  for (const g of SEG) if (t < g.t1) { const u = clamp((t - g.t0) / (g.t1 - g.t0)); return mixN(g.s0, g.s1, g.ez ? eio3(u) : u); }
  return LAST.s + LAST.r * (t - LAST.t);
}
function incA(t) {                                    // 30°, up to 51.6° (a beat), up to 90°
  const c0 = cue('a3', 0), w = cue('a3', 1) - c0;
  if (t < c0) return 30;
  if (t < c0 + 0.3 * w) return mixN(30, 51.6, eio3((t - c0) / (0.3 * w)));
  if (t < c0 + 0.55 * w) return 51.6;
  return mixN(51.6, 90, eio3(clamp((t - c0 - 0.55 * w) / (0.45 * w))));
}
function trackPath(G, orb, t0, t1, col, w) { if (t1 - t0 < 30) return; const n = Math.max(8, Math.ceil((t1 - t0) / T_A * 72)); G.path(K4.track(orb, t0, t1, n), col, w); }
function sceneA(t) {
  if (t < S('a1') - 0.05 || t > S('b1') + 0.3) return;
  const a = Math.min(fade(t, S('a1'), 0.6), fadeOut(t, S('T1'), 0.6));
  if (a <= 0) return;
  const k = mixN(1, 0.6, ease(t, S('T1'), 0.7)), R = 150 * k, cx = GA.x, cy = GA.y;
  grp(a, () => {
    const tE = simA(t), inc = incA(t), lm = Math.min(inc, 90), lonC = LV0 - K4.ROT * tE;
    const G = globe(cx, cy, R, { lat0: 20, lon0: lonC });
    const orb = { a: A_A, e: 0, inc: Math.max(inc, 1e-4), node: NODE_I, M0: M0A };
    // «צפון»: the band of latitudes the satellite passes over, between the two parallels
    const bd = Math.min(fade(t, cue('a2', 1), 0.6), fadeOut(t, S('a4') + 0.2, 0.6));
    if (bd > 0) grp(bd, () => { G.band(-lm, lm, rgba(C.c, 0.22)); if (lm < 89.5) { G.parallel(lm, hx(C.c, 'cc'), 1.5, [5, 4]); G.parallel(-lm, hx(C.c, 'cc'), 1.5, [5, 4]); } });
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
    const tr = Math.min(fade(t, TTURN + 0.2, 0.5), fadeOut(t, S('a4') - 0.3, 0.4));     // a1-a3: the track of the last lap and a bit
    if (tr > 0) grp(tr, () => trackPath(G, orb, Math.max(0, tE - 1.3 * T_A), tE, hx(C.star, 'dd'), 1.6));
    if (t >= S('a4') && tE > TE_A4) {                                                  // a4-a5: the camera's strips, one per lap
      const sw = 20 * k, sc = rgba(C.c, 0.5), p2 = ease(t, cue('a4', 2), 0.8);
      trackPath(G, orb, TE_A4, Math.min(tE, TE_A4 + T_A), sc, sw);
      trackPath(G, orb, TE_A4 + T_A, Math.min(tE, TE_A4 + T_A + T_A * p2), sc, sw);      // «רצועה»: the second strip is laid beside the first
      if (tE > TE_A4 + 2 * T_A) trackPath(G, orb, TE_A4 + 2 * T_A, tE, sc, sw);
      trackPath(G, orb, TE_A4, tE, hx(C.star, 'dd'), 1.6);
    }
    ctx.restore();
    if (bd > 0 && lm < 84) {                                                           // the two parallels, labelled at the right of the globe
      const pN = G.P(lm, lonC), pS = G.P(-lm, lonC), lx = cx + R * RHO_A + 12;
      grp(bd * fadeOut(t, cue('a3', 1) - 0.4, 0.3), () => { tagPad(latLbl(lm, true), lx, pN.y, C.c, F.SN(17), 'left'); tagPad(latLbl(lm, false), lx, pS.y, C.c, F.SN(17), 'left'); });
    }
    // «ישראל»: just outside the band's northern edge
    const il = window01(t, cue('a2', 2), S('a3') + 1.4, 0.4, 0.5);
    if (il > 0) { const p = G.P(32, 35); if (p.z > 0.05) grp(il * clamp((p.z - 0.05) * 6), () => {
      dot(p.x, p.y, 5, C.you); circle(p.x, p.y, 8, hx(C.you, '88'), 1.4); tagPad('Israel', p.x + 14, p.y - 18, C.you, F.UI(18, 700), 'left');
      const cm = fade(t, cue('a2', 2) + 0.4, 0.3); if (cm > 0) grp(cm, () => crossMark(p.x, p.y, 1.1, C.d));
    }); }
    // the ring (fixed in space) and the satellite
    const GI = globe(cx, cy, R, { lat0: 20, lon0: LV0, bare: true });
    const rd = ease(t, cue('a1', 0) - 0.1, 0.9), fl = window01(t, cue('a5', 1), cue('a5', 1) + 1.5, 0.25, 0.6);
    if (rd > 0) {
      const pts = K4.ring3(Math.max(inc, 1e-4), NODE_I, 180), n = Math.max(2, Math.round(180 * rd));
      GI.path(pts.slice(0, n + 1), fl > 0 ? mix(C.b, C.starHot, 0.45 * fl) : C.b, 2.6 + 2.4 * fl, { rho: RHO_A, back: rgba(C.b, 0.35) });
    }
    const pm = Math.min(fade(t, cue('a3', 2), 0.4), fadeOut(t, S('a4') + 0.6, 0.4));     // «קוטבי»: over both poles
    if (pm > 0) grp(pm, () => [90, -90].forEach((la) => { const p = GI.P(la, NODE_I, RHO_A); star5(p.x, p.y, 7, C.star); }));
    const sv = fade(t, cue('a1', 0) + 0.3, 0.4);
    if (sv > 0) { const tS = t < TTURN ? RA * (t - TTURN) : tE, s = K4.sub(Object.assign({}, orb, { rot: 0 }), tS), q = GI.P(s[0], s[1], RHO_A); if (!q.hid) grp(sv, () => sat(q.x, q.y, 1)); }
    // «עשרים»: the angle the Earth turned between two passes, measured along latitude 60
    const ar = ease(t, cue('a4', 1) + 0.6, 0.6), arA = fadeOut(t, S('a5') + 0.3, 0.5);
    if (ar > 0 && arA > 0) {
      const l1 = K4.sub(orb, TE_A4 + T_A * (0.25 + 1 / 6))[1], d = K4.wrap(K4.sub(orb, TE_A4 + T_A * (1.25 + 1 / 6))[1] - l1), pts = [];
      for (let j = 0; j <= 24; j++) pts.push([60, l1 + d * ar * j / 24]);
      grp(arA, () => { G.path(pts, C.star, 2.6); if (ar > 0.85) { const m = G.P(60, l1 + d / 2); tagPad('25°', m.x, m.y - 30, C.star, F.SN(19)); } });
    }
    // «כאלפיים»: the gap on the equator between the two strips
    const dm = ease(t, cue('a4', 3), 0.6), dA = fadeOut(t, S('a5') + 0.3, 0.5);
    if (dm > 0 && dA > 0) {
      const p1 = G.P(0, K4.sub(orb, TE_A4 + 0.25 * T_A)[1]), p2 = G.P(0, K4.sub(orb, TE_A4 + 1.25 * T_A)[1]);
      if (p1.z > 0 && p2.z > 0) grp(dA, () => { dim(p1.x, p1.y, p2.x, p2.y, dm, null); if (dm > 0.6) tagPad('about 2,800 km', (p1.x + p2.x) / 2, (p1.y + p2.y) / 2 + 26, C.text, F.SN(17)); });
    }
    // «המישור»: the ring has not moved
    const fp = window01(t, cue('a5', 1), S('T1'), 0.4, 0.3);
    if (fp > 0) grp(fp, () => {
      const lx = HE ? cx + R * RHO_A + 26 : cx - R * RHO_A - 26, ly = cy - R + 12, top = GI.P(90, NODE_I, RHO_A);
      line(top.x, top.y, lx, ly, hx(C.b, 'aa'), 1.2, [3, 4]); pinIcon(top.x, top.y - 2, 1, C.b);
      tagPad('the plane is fixed', lx, ly, C.b, F.UI(20, 700), HE ? 'left' : 'right');
    });
    const sc = window01(t, cue('a5', 2), S('T1'), 0.45, 0.3);                         // «סורק»
    if (sc > 0) grp(sc, () => text(T('scans'), SCX, cy, C.c, F.DISP(72)));
  });
}
function columnA(t) {
  if (t < cue('a2', 0) || t > S('b1')) return;
  grp(fadeOut(t, S('T1'), 0.5), () => {
    const inc = incA(t), r1 = pop(t, cue('a2', 0), 0.4);
    if (r1.on) popAt(r1, COL, 165, () => readout(T('inclination'), (Math.abs(inc - 51.6) < 0.05 ? '51.6' : K4.fmt(inc)) + '°', COL, 165, inc > 89.95 ? C.b : C.text));
    const w = cue('a3', 1) - cue('a3', 0), st = window01(t, cue('a3', 0) + 0.3 * w, cue('a3', 2) - 0.1, 0.3, 0.3);
    if (st > 0) grp(st, () => tagPad('space station · 51.6° · 78% of the surface', COL, 246, C.c, F.UI(17, 700)));
    const pt = pop(t, cue('a3', 2), 0.45);
    if (pt.on) popAt(pt, COL, 262, () => text(T('polar orbit'), COL, 262, C.b, F.DISP(56)));
    const r2 = pop(t, cue('a4', 0), 0.4);
    if (r2.on) popAt(r2, COL, 370, () => readout(T('lap'), T('about 100 min'), COL, 370));
    const r3 = pop(t, cue('a5', 0), 0.4);
    if (r3.on) { const n = clamp(Math.ceil((simA(t) - TE_A4) / T_A - 1e-6), 1, 14); popAt(r3, COL, 480, () => readout(T('laps'), String(n), COL, 480, C.c)); }
  });
}

/* ------------------------------------------------------------------ section B: in what light; the year from above */
function sceneB1(t) {
  if (t < S('b1') || t > S('b2') + 1.0) return;
  const s = 230, y = 128, x1 = RX(370, s), x2 = RX(680, s), sd = sdir();
  const mv = ease(t, S('b2') + 0.1, 0.85), out = fadeOut(t, S('b2') - 0.25, 0.35);
  // the field comes in dim; «אור»: it lights up, the Sun climbing to 10:00
  const a1 = fade(t, S('b1') + 0.15, 0.5), lit = ease(t, cue('b1', 0), 0.8), hr = 7 + 3 * ease(t, cue('b1', 0), 2.6);
  if (a1 > 0 && t < S('b2') + 0.95) {
    fieldTile(mixN(x1, COLT.x, mv), mixN(y, COLT.y, mv), mixN(s, COLT.s, mv), hr, { a: a1, dark: 0.75 * (1 - lit) });
    grp(a1 * lit * (1 - mv), () => text(K4.hm(hr), x1 + s / 2, y + s + 28, C.star, F.SN(28)));
  }
  grp(out, () => {
    // «מקומית»: the term and a small dial of the Sun's height
    const lt = fade(t, cue('b1', 1), 0.4);
    if (lt > 0) grp(lt, () => {
      const f = F.UI(32, 700), w = measure(T('local time'), f), tx = 640 + sd * 30, dx = 640 - sd * (w / 2 + 16);
      text(T('local time'), tx, 456, C.text, f);
      line(dx - 24, 468, dx + 24, 468, C.muted, 1.6); ctx.save(); ctx.strokeStyle = hx(C.muted, '99'); ctx.lineWidth = 1.2; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.arc(dx, 468, 20, Math.PI, 0); ctx.stroke(); ctx.restore();
      const e = (0.25 + 0.5 * ease(t, cue('b1', 1), 1.2)) * Math.PI; dot(dx + 20 * Math.cos(e), 468 - 20 * Math.sin(e), 5, C.flare);
    });
    // «צללים»: tile 2 at 16:00, and they are not the same picture
    const a2 = fade(t, cue('b1', 2), 0.4);
    if (a2 > 0) grp(a2, () => {
      sceneTile('field', x2, y, s, { hour: 16 }); text('16:00', x2 + s / 2, y + s + 28, C.flare, F.SN(28));
      const ne = pop(t, cue('b1', 2) + 0.2, 0.4);
      if (ne.on) popAt(ne, 640, y + s / 2, () => { line(628, y + s / 2 - 8, 652, y + s / 2 - 8, C.d, 3.4); line(628, y + s / 2 + 8, 652, y + s / 2 + 8, C.d, 3.4); line(632, y + s / 2 + 20, 648, y + s / 2 - 20, C.d, 3.4); });
    });
  });
}
const ltOf = (d, ss) => ((10.5 + (ss * 360 * d / YEAR - 360 * d / YEAR) / 15) % 24 + 24) % 24;
// the day of the year shown: 0 to 45 days on «מחט» and a slow drift; rewound and run again to day 91 in b4; rewound in T2; a whole year in c1
function dayY(t) {
  const c0 = cue('b2', 2), rw = cue('b4', 1) - 0.5, p1 = (tt) => (tt < c0 ? 0 : 45 * ease(tt, c0, 2.0) + 1.0 * Math.max(0, tt - c0 - 2.0));
  if (t < rw) return p1(t);
  if (t < cue('b4', 1)) return mixN(p1(rw), 0, ease(t, rw, 0.5));
  if (t < S('T2')) return 91.3 * ease(t, cue('b4', 1) + 0.15, cue('b4', 2) - cue('b4', 1) - 0.15);
  if (t < S('c1')) return mixN(91.3, 0, ease(t, S('T2'), DD('T2')));
  return YEAR * ease(t, cue('c1', 0), at('c1', 0.9) - cue('c1', 0));
}
// one Earth of the year view (as yearView in the kit, with its own alpha per part)
function earthAt(d, ss, r, strong, sunL, pl) {
  const lam = TAU * d / YEAR, ex = YV.cx + YV.D * Math.cos(lam), ey = YV.cy - YV.D * Math.sin(lam), sun = lam + Math.PI;
  const nd = Math.PI + (10.5 - 12) * 15 * D2R + ss * lam, L = r + (strong ? 18 : 9), lt = ltOf(d, ss), night = lt < 6 || lt > 18;
  ctx.save(); ctx.fillStyle = strong ? '#10203c' : '#0b1526'; ctx.beginPath(); ctx.arc(ex, ey, r, 0, TAU); ctx.fill();
  ctx.fillStyle = rgba(C.a, strong ? 0.92 : 0.45); ctx.beginPath(); ctx.arc(ex, ey, r, -sun - Math.PI / 2, -sun + Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.restore();
  if (sunL > 0) grp(sunL * (strong ? 1 : 0.6), () => line(ex + Math.cos(sun) * (r + 4), ey - Math.sin(sun) * (r + 4), ex + Math.cos(sun) * YV.D * 0.42, ey - Math.sin(sun) * YV.D * 0.42, rgba(C.flare, 0.75), 1.3, [3, 4]));
  if (pl > 0) grp(pl, () => {
    line(ex - L * Math.cos(nd), ey + L * Math.sin(nd), ex + L * Math.cos(nd), ey - L * Math.sin(nd), strong ? C.b : hx(C.b, 'aa'), strong ? 3.2 : 2);
    dot(ex + r * Math.cos(nd), ey - r * Math.sin(nd), strong ? 4.5 : 2.5, strong ? (night ? C.d : C.star) : hx(C.b, 'cc'));
  });
  return { x: ex, y: ey, nd: nd, sun: sun, lt: lt, r: r, night: night, L: L };
}
function sceneYear(t) {
  if (t < cue('b2', 0) - 0.1 || t > S('c2') + 0.6) return;
  const a = Math.min(fade(t, cue('b2', 0), 0.6), fadeOut(t, S('c2'), 0.5));
  if (a <= 0) return;
  grp(a, () => {
    const d = dayY(t), ss = t >= S('c1') ? 1 : 0, sunL = fade(t, cue('b3', 0), 0.5), pl = fade(t, cue('b2', 1), 0.4);
    circle(YV.cx, YV.cy, YV.D, hx(C.muted, '55'), 1, [3, 6]);
    sunDisc(YV.cx, YV.cy, 15); text(T('the Sun'), YV.cx, YV.cy + 36, C.flare, F.SMALL);
    for (let m = 0; m < 12; m++) {                    // the months: dim discs, and a ghost (with its plane) once the Earth has passed
      const dm = m * YEAR / 12, ga = clamp((d - dm - 3) / 6);
      if (ga < 1) grp(0.45 * (1 - ga), () => earthAt(dm, ss, 9, false, 0, 0));
      if (ga > 0) grp(ga, () => earthAt(dm, ss, 9, false, sunL, pl));
    }
    const e = earthAt(d, ss, 20, true, sunL, pl);
    // the satellite going up and down its plane (a polar orbit seen from above the pole is a line)
    if (pl > 0) grp(pl, () => { const s = Math.cos(TAU * (t - cue('b2', 1)) / 2.2) * (e.r + 10); dot(e.x + s * Math.cos(e.nd), e.y - s * Math.sin(e.nd), 3.2, C.star); });
    // the local time of the crossing, beside the Earth (until the column's clock takes over in b4)
    const ck = Math.min(pl, fadeOut(t, cue('b4', 0), 0.4));
    if (ck > 0) grp(ck, () => { const ox = (e.x - YV.cx) / YV.D, oy = (e.y - YV.cy) / YV.D; tagPad(K4.hm(e.lt), e.x + 62 * ox, e.y + 50 * oy, e.night ? C.d : C.star, F.SN(19)); });
    // «כמעלה»: the angle between the plane and the Sun's direction opens
    const aa = Math.min(fade(t, cue('b3', 1), 0.5), fadeOut(t, cue('b4', 1) - 0.6, 0.4));
    if (aa > 0) grp(aa, () => {
      const rr = e.r + 30, dl = wrapPi(e.sun - e.nd), pts = [];
      for (let k = 0; k <= 30; k++) { const q = e.nd + dl * k / 30; pts.push([e.x + rr * Math.cos(q), e.y - rr * Math.sin(q)]); }
      ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.4; ctx.beginPath(); pts.forEach((q, k) => (k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); ctx.restore();
      const mq = e.nd + dl / 2, lx = e.x + (rr + 56) * Math.cos(mq), ly = e.y - (rr + 40) * Math.sin(mq);
      tagPad('about 1° a day', lx, ly, C.star, F.UI(19, 700));
      const pn = fade(t, cue('b3', 2), 0.4);       // «הכוכבית»: the same degree as in the sidereal day
      if (pn > 0) grp(pn, () => { const f = F.UI(16, 700), w = measure(T('as in the sidereal day'), f); pinIcon(lx - sdir() * (w / 2 + 12), ly + 34, 0.8, C.star); tagPad('as in the sidereal day', lx + sdir() * 6, ly + 28, C.ink2, f); });
    });
    // «בארבע»: the crossing is on the night side now
    const pu = window01(t, cue('b4', 3), S('T2'), 0.2, 0.3);
    if (pu > 0) grp(pu, () => { const u = ((t - cue('b4', 3)) / 0.9) % 1, cx = e.x + e.r * Math.cos(e.nd), cy = e.y - e.r * Math.sin(e.nd); circle(cx, cy, 7 + 14 * u, rgba(C.d, 1 - u), 2.2); });
    // «מזרחה»: the plane turns with the Sun
    const ca = Math.min(fade(t, cue('c1', 0), 0.4), fadeOut(t, S('c2'), 0.4));
    if (ca > 0) grp(ca, () => arcArrow(e.x, e.y, e.r + 30, e.nd + 0.45, e.nd + 1.45, C.b, 2.4, ease(t, cue('c1', 0), 0.7)));
  });
}
function columnYear(t) {
  if (t < S('b2') + 0.9 || t > S('c2') + 0.6) return;
  grp(fadeOut(t, S('c2'), 0.5), () => {
    const d = dayY(t), ss = t >= S('c1') ? 1 : 0, lt = ltOf(d, ss), night = lt < 6 || lt > 18;
    const dk = lt < 12 ? clamp((6.3 - lt) / 1.6) : 0;
    fieldTile(COLT.x, COLT.y, COLT.s, Math.max(6, Math.min(10, lt < 12 ? lt : 10)), { dark: dk });
    const ck = pop(t, cue('b4', 0), 0.4);
    if (ck.on) popAt(ck, COL, 165, () => readout(T('local time over the equator'), K4.hm(lt), COL, 165, night ? C.d : C.star, 250));
    const ch = Math.min(fade(t, cue('b4', 0) + 0.4, 0.4), fadeOut(t, S('T2'), 0.4));
    if (ch > 0) grp(ch, () => iconChip('4 min a day', COL, 466, C.d, null, { stroke: C.d, font: F.UI(21, 700) }));
    const ok = pop(t, cue('c1', 1), 0.4);           // «מעלה»: the clock stays at 10:30
    if (ok.on) popAt(ok, COL + sdir() * 148, 165, () => checkMark(COL + sdir() * 148, 165, 1.4, C.ok));
    const tm = pop(t, cue('c1', 2), 0.45);          // «הליוסינכרוני»
    if (tm.on) popAt(tm, COL, 470, () => { text(T('sun-synchronous orbit'), COL, 470, C.star, F.DISP(50)); chip('SSO', COL, 522, C.star, 'center'); });
  });
}

/* ------------------------------------------------------------------ section C: what turns the plane; the rate against inclination; the near-polar ring */
function sceneC2(t) {
  if (t < S('c2') - 0.05 || t > S('c3') + 0.6) return;
  const a = Math.min(fade(t, S('c2') + 0.1, 0.5), fadeOut(t, S('c3'), 0.5));
  if (a <= 0) return;
  grp(a, () => {
    const cx = GC.x, cy = GC.y, R = 140, sq = window01(t, cue('c2', 1), cue('c2', 2) + 0.4, 0.5, 0.6);
    const node = 20 + 14 * Math.max(0, t - cue('c2', 1) - 0.2);               // the ring turns slowly about the axis
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1 + 0.07 * sq, 1 - 0.17 * sq); ctx.translate(-cx, -cy);   // «הפחיסות»: squashed for a moment
    const G = globe(cx, cy, R, { lat0: 20, lon0: 10 - 6 * (t - S('c2')) });
    if (sq > 0) grp(sq, () => G.band(-22, 22, rgba(C.b, 0.34)));
    ctx.restore();
    if (sq > 0) grp(sq, () => tagPad('exaggerated', cx, cy + R + 44, C.b, F.UI(18, 700)));
    const GI = globe(cx, cy, R, { lat0: 20, lon0: 0, bare: true });
    GI.ring(I_C, node, RHO_C, C.b, 2.6, rgba(C.b, 0.35));
    const u = -0.6 + 0.15 * (t - S('c2')), i = I_C * D2R, la = Math.asin(Math.sin(i) * Math.sin(u)) / D2R, lo = node + Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) / D2R, p = GI.P(la, lo, RHO_C);
    if (!p.hid) sat(p.x, p.y, 1);
    const en = window01(t, cue('c2', 0), cue('c2', 1) + 0.6, 0.35, 0.4);        // «מנועים»: not engines
    if (en > 0 && !p.hid) grp(en, () => { motorIcon(p.x - 26, p.y + 2, 0.7); flame(p.x - 26, p.y + 30, 0.55); const cm = fade(t, cue('c2', 0) + 0.35, 0.3); if (cm > 0) grp(cm, () => crossMark(p.x - 26, p.y + 8, 1.5, C.d)); });
    const ra = fade(t, cue('c2', 1) + 0.2, 0.4);                                 // a curved arrow round the axis, over the north pole
    if (ra > 0) grp(ra, () => {
      const N = GI.P(90, 0, 1.2), pts = []; for (let k = 0; k <= 24; k++) { const q = (165 - 150 * k / 24) * D2R; pts.push([N.x + 52 * Math.cos(q), N.y + 15 * Math.sin(q)]); }
      line(N.x, N.y + 18, N.x, N.y - 30, hx(C.muted, 'aa'), 1.4, [3, 3]);
      ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 3; ctx.beginPath(); pts.forEach((q, k) => (k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); ctx.restore();
      arrow(pts[21][0], pts[21][1], pts[24][0], pts[24][1], C.b, 3);
    });
  });
}
function columnC2(t) {
  if (t < cue('c2', 2) - 0.05 || t > S('c3') + 0.8) return;
  const c = cue('c2', 2), sd = sdir(), xa = COL - sd * 92, xi = COL + sd * 92;
  grp(fadeOut(t, S('c3') - 0.1, 0.4), () => {   // gone before the rate column pops in
    const p1 = pop(t, c, 0.4), p2 = pop(t, c + 0.25, 0.4), p3 = pop(t, c + 0.75, 0.4), ar = ease(t, c + 0.45, 0.4);
    if (p1.on) popAt(p1, xa, 190, () => readout(T('altitude'), unitStr(K4.fmt(H_C), 'km'), xa, 190, C.text, 176));
    if (p2.on) popAt(p2, xi, 190, () => readout(T('inclination'), '98.2°', xi, 190, C.text, 176));
    arrowP(xa, 244, COL - sd * 18, 314, ar, C.muted, 2); arrowP(xi, 244, COL + sd * 18, 314, ar, C.muted, 2);
    if (p3.on) popAt(p3, COL, 368, () => readout(T('turn rate · east'), T('0.986° a day'), COL, 368, C.b, 260));
  });
}
function altC4(t) {                                   // c4: the altitude slider, 700 -> 500 -> 1,000 -> 700
  const c = cue('c4', 1), w = cue('c4', 2) + 0.5 - c;
  if (t < c) return H_C;
  const u = (t - c) / w;
  if (u < 0.3) return mixN(700, 500, eio3(u / 0.3));
  if (u < 0.75) return mixN(500, 1000, eio3((u - 0.3) / 0.45));
  return mixN(1000, 700, eio3(clamp((u - 0.75) / 0.25)));
}
function incM(t) {                                    // the marker riding the curve
  if (t >= cue('c4', 1)) return K4.ssoInc(altC4(t));
  let v = 0;
  v = mixN(v, 51.6, ease(t, S('c3') + 0.5, cue('c3', 0) - S('c3') - 0.5));
  v = mixN(v, 90, ease(t, cue('c3', 0) + 0.15, cue('c3', 1) - cue('c3', 0) - 0.15));
  v = mixN(v, 125, ease(t, cue('c3', 1) + 0.5, cue('c3', 2) + 0.3 - cue('c3', 1) - 0.5));
  v = mixN(v, K4.ssoInc(H_C), ease(t, cue('c4', 0), 0.9));
  return v;
}
function sceneRate(t) {
  if (t < S('c3') - 0.05 || t > S('c5') + 0.6) return;
  const a = Math.min(fade(t, S('c3') + 0.1, 0.5), fadeOut(t, S('c5'), 0.5));
  if (a <= 0) return;
  grp(a, () => {
    const x = GR.x, y = GR.y, w = GR.w, h = GR.h, alt = altC4(t), inc = incM(t), ym = 9;
    const g = rateGraph(x, y, w, h, { alts: [alt], inc: t >= S('c3') + 0.5 ? inc : null, ymax: ym, sun: fade(t, S('c3') + 0.4, 0.5), retro: fade(t, cue('c3', 2), 0.5), meet: fade(t, cue('c4', 0) + 0.5, 0.4) });
    text(T('degrees a day'), x, y - 18, C.muted, F.UI(17, 700), 'left');
    text(T('inclination'), x + w / 2, y + h + 44, C.muted, F.UI(17, 700));
    text(T('east'), x + 14, y + 24, C.ink2, F.UI(19, 700), 'left'); text(T('west'), x + 14, y + h - 22, C.ink2, F.UI(19, 700), 'left');
    grp(fade(t, S('c3') + 0.4, 0.5), () => text(T("the Sun's rate"), x + w - 10, g.Y(K4.SUN_RATE) - 16, C.star, F.UI(17, 700), 'right'));
    const rl = fade(t, cue('c3', 2), 0.5);
    if (rl > 0) grp(rl, () => text(T('retrograde orbit'), g.X(135), y + 26, C.e, F.UI(20, 700)));
    // «מערבה»: the space station, lower and less inclined (its own curve, 420 km)
    const st = window01(t, cue('c3', 0), cue('c3', 2) + 0.4, 0.4, 0.5);
    if (st > 0) grp(st, () => {
      ctx.save(); ctx.strokeStyle = rgba(C.a, 0.6); ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath();
      for (let i = 0; i <= 180; i += 2) { const q = [g.X(i), g.Y(K4.nodeRate(K4.RE_EQ + 420, 0, i))]; i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
      ctx.stroke(); ctx.restore();
      const sx = g.X(51.6), sy = g.Y(K4.nodeRate(K4.RE_EQ + 420, 0, 51.6)); dot(sx, sy, 6, C.a); circle(sx, sy, 6, C.text, 1.4);
      tagPad('5° a day west · space station', sx + 16, sy + 30, C.a, F.UI(18, 700), 'left');
    });
    const z = window01(t, cue('c3', 1), cue('c3', 1) + 2.0, 0.3, 0.4);          // «בדיוק»: zero at 90°
    if (z > 0) grp(z, () => tagPad('0° a day', g.X(90), g.Y(0) - 28, C.text, F.UI(18, 700)));
    // c4: the other altitudes, faint, once the slider has passed them
    const c = cue('c4', 1), ww = cue('c4', 2) + 0.5 - c;
    [[500, c + 0.3 * ww], [1000, c + 0.75 * ww]].forEach(([h1, t1]) => {
      const fa = fade(t, t1 - 0.1, 0.3); if (fa <= 0) return;
      grp(fa, () => { ctx.save(); ctx.strokeStyle = rgba(C.b, 0.4); ctx.lineWidth = 1.5; ctx.beginPath(); for (let i = 0; i <= 180; i += 2) { const q = [g.X(i), g.Y(K4.nodeRate(K4.RE_EQ + h1, 0, i))]; i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
        circle(g.X(K4.ssoInc(h1)), g.Y(K4.SUN_RATE), 6, hx(C.star, 'aa'), 1.6); });
    });
    const mt = fade(t, cue('c4', 0) + 0.6, 0.4);   // «כתשעים»: where the curve meets the Sun's rate
    if (mt > 0) grp(mt, () => tagPad(K4.fmt(K4.ssoInc(alt), 1) + '° · ' + unitStr(K4.fmt(Math.round(alt / 10) * 10), 'km'), g.X(K4.ssoInc(alt)), g.Y(K4.SUN_RATE) - 34, C.star, F.SN(19)));
  });
}
function columnRate(t) {
  if (t < S('c3') + 0.2 || t > S('c5') + 0.6) return;
  const sd = sdir();
  grp(fadeOut(t, S('c5'), 0.5), () => {
    const alt = altC4(t), r1 = pop(t, S('c3') + 0.4, 0.4), r2 = pop(t, S('c3') + 0.6, 0.4);
    if (r1.on) popAt(r1, COL, 165, () => readout(T('inclination'), K4.fmt(incM(t), 1) + '°', COL, 165, t >= cue('c4', 0) + 0.6 ? C.star : C.text, 190));
    if (r2.on) popAt(r2, COL, 285, () => readout(T('altitude'), unitStr(K4.fmt(Math.round(alt / 10) * 10), 'km'), COL, 285, C.text, 190));
    const sl = fade(t, cue('c4', 1) - 0.2, 0.3);    // the slider under the altitude
    if (sl > 0) grp(sl, () => { line(COL - 90, 348, COL + 90, 348, C.line, 4); const kx = COL + sd * (-90 + 180 * (alt - 500) / 500); dot(kx, 348, 8, C.star); circle(kx, 348, 8, C.text, 1.4); });
    const rows = [[500, cue('c4', 1) + 0.3 * (cue('c4', 2) + 0.5 - cue('c4', 1))], [700, cue('c4', 0) + 0.6], [1000, cue('c4', 1) + 0.75 * (cue('c4', 2) + 0.5 - cue('c4', 1))]];
    rows.forEach(([h1, t1], j) => { const p = pop(t, t1, 0.35); if (p.on) popAt(p, COL, 410 + 42 * j, () => runText([[K4.fmt(K4.ssoInc(h1), 1) + '°', C.star, F.SN(23)], ['·', C.muted], [unitStr(K4.fmt(h1), 'km'), C.text]], COL, 410 + 42 * j, F.UI(21, 700), 'center')); });
    const fo = window01(t, cue('c4', 2), S('c5') + 0.4, 0.3, 0.4);   // «נקבעת»: the inclination follows the altitude
    if (fo > 0) grp(fo, () => { curveArrow(COL + sd * 112, 270, COL + sd * 112, 182, sd * 26, ease(t, cue('c4', 2), 0.5), C.star, 2.4); ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; rrect(COL - 97, 116, 194, 98, 18); ctx.stroke(); ctx.restore(); });
  });
}
function sceneC5(t) {
  if (t < S('c5') - 0.05 || t > S('d1')) return;
  const a = Math.min(fade(t, S('c5') + 0.15, 0.5), fadeOut(t, S('T3'), 0.5));
  if (a <= 0) return;
  grp(a, () => {
    const cx = GC.x, cy = GC.y, R = 140, tS = 1800 * (t - S('c5')), node = 30, bd = fade(t, cue('c5', 0), 0.6);
    const r = polarStripes(cx, cy, R, { lat0: 20, tSim: tS, inc: I_C, alt: H_C, node: node, band: bd, trail: Math.min(tS, 1.3 * K4.period(K4.RE + H_C)) });
    if (bd > 0) grp(bd, () => {
      r.G.cap(90, 0, 90 - (180 - I_C), rgba(C.d, 0.22), hx(C.d, 'cc'), 1.2); r.G.cap(-90, 0, 90 - (180 - I_C), rgba(C.d, 0.22), hx(C.d, 'cc'), 1.2);
      const pN = r.G.P(180 - I_C, -K4.ROT * tS); tagPad(latLbl(82, true), cx + R * RHO_C + 12, pN.y, C.c, F.SN(17), 'left');
    });
    const ck = pop(t, cue('c5', 1), 0.4);           // «שעה»: the crossing pinned to 10:30
    if (ck.on) { const p = r.GI.P(0, node, RHO_C), lx = cx + R + 64, ly = p.y + 46; grp(ck.a, () => { line(p.x, p.y, lx, ly, hx(C.star, 'aa'), 1.2, [3, 3]); dot(p.x, p.y, 4, C.star); }); popAt(ck, lx, ly, () => clockChip('10:30', lx, ly, C.star, 10.5 / 12, 'left')); }
    [-1.15, -0.45, 0.45, 1.15].forEach((u, j) => {  // «הצילום»: imaging satellites gather on the ring
      const p = pop(t, cue('c5', 2) + 0.15 * j, 0.4); if (!p.on) return;
      const i = I_C * D2R, la = Math.asin(Math.sin(i) * Math.sin(u)) / D2R, lo = node + Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) / D2R, q = r.GI.P(la, lo, RHO_C);
      if (!q.hid) popAt(p, q.x, q.y, () => cameraIcon(q.x, q.y, 0.55, C.ink2));
    });
    const il = fade(t, cue('c5', 2) + 0.5, 0.4);
    if (il > 0) grp(il, () => tagPad('imaging satellites', cx, cy + R + 52, C.ink2, F.UI(19, 700)));
  });
}
function columnC5(t) {
  if (t < S('c5') || t > S('d1')) return;
  grp(Math.min(fade(t, S('c5') + 0.3, 0.4), fadeOut(t, S('T3'), 0.5)), () => {
    readout(T('inclination'), '98.2°', COL, 165, C.b, 190);
    const r2 = pop(t, cue('c5', 0) + 0.2, 0.4);
    if (r2.on) popAt(r2, COL, 285, () => readout(T('latitudes'), T('up to 82°'), COL, 285, C.c, 190));
  });
}

/* ------------------------------------------------------------------ section D: which hour (the Earth lit from the right) */
function ltanD(t) {
  let v = 10.5;
  v = mixN(v, 6, ease(t, cue('d2', 0), 1.6));
  v = mixN(v, 10.5, ease(t, cue('d4', 0), 1.4));
  return v;
}
function uD(t) {                                      // the satellite: slowly down the front of the ring (in front of the Earth when the radar lights the ground), then round and round from «לצל»
  const t1 = cue('d4', 1), base = Math.PI - 0.3 + 0.045 * (Math.min(t, t1) - cue('d3', 1));
  return t < t1 ? base : base + TAU * (t - t1) / 5;
}
function sceneD(t) {
  if (t < S('T3') || t > S('e1')) return;
  const a = Math.min(fade(t, S('T3') + 0.2, 0.6), fadeOut(t, S('T4'), 0.5));
  if (a <= 0) return;
  grp(a, () => {
    const gl = ctx.createRadialGradient(1290, 330, 0, 1290, 330, 440); gl.addColorStop(0, rgba(C.flare, 0.14)); gl.addColorStop(1, rgba(C.flare, 0));
    ctx.fillStyle = gl; ctx.fillRect(840, 0, 440, 720);
    sunDisc(1236, 330, 22); text(T('the Sun'), 1236, 374, C.flare, F.SMALL);
    const cx = GD.x, cy = GD.y, R = 150, lt = ltanD(t), u = uD(t), tm = window01(t, cue('d2', 1), cue('d4', 0) + 0.6, 0.5, 0.6);
    ctx.save(); ctx.beginPath(); ctx.rect(HE ? 345 : 0, 0, HE ? 935 : 960, 720); ctx.clip();          // the shadow cylinder stays out of the column
    const sc = sunScene(cx, cy, R, { ltan: lt, sat: u, shadow: fade(t, cue('d4', 1), 0.6), terminator: tm, tSim: 300 * (t - S('d1')) });
    ctx.restore();
    const rho = (K4.RE + 786) / K4.RE, sp = sc.satP;
    // «עשר»: the 10:30 crossing, like Sentinel-2
    const sn = window01(t, cue('d1', 1), cue('d2', 0), 0.4, 0.4);
    if (sn > 0) grp(sn, () => { const p = sc.S.P(0, sc.cross, rho), lx = cx + R * 0.7, ly = cy + R + 36; line(p.x, p.y, lx + 20, ly - 16, hx(C.star, 'aa'), 1.2, [3, 3]); dot(p.x, p.y, 4, C.star); clockChip('Sentinel-2 · 10:30', lx, ly, C.star, 10.5 / 12, 'left'); });
    const vis = sp && !sp.hid;
    // «באור»: the satellite of the dawn-dusk orbit is always lit; its panels glow
    const gw = window01(t, cue('d2', 3), cue('d4', 0) + 0.3, 0.4, 0.4);
    if (gw > 0 && vis) grp(gw, () => { const g = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, 34); g.addColorStop(0, rgba(C.star, 0.5)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sp.x, sp.y, 34, 0, TAU); ctx.fill(); saticon(sp.x, sp.y, 0.9, 0.3, C.star); });
    // «שמאירים»: the radar lights the dark ground itself
    const bm = window01(t, cue('d3', 1), cue('d4', 0), 0.4, 0.4);
    if (bm > 0 && vis) grp(bm, () => {
      const dx = cx - sp.x, dy = cy - sp.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, gx = sp.x + ux * 58, gy = sp.y + uy * 58, nx = -uy, ny = ux;
      const pulse = 0.75 + 0.25 * Math.sin(TAU * (t - cue('d3', 1)) / 0.8);
      tri([sp.x, sp.y], [gx + nx * 24, gy + ny * 24], [gx - nx * 24, gy - ny * 24], rgba(C.a, 0.4 * pulse), hx(C.a, 'cc'), 1.2);
      ctx.save(); ctx.translate(gx, gy); ctx.rotate(Math.atan2(ny, nx)); ctx.beginPath(); ctx.ellipse(0, 0, 25, 8, 0, 0, TAU); ctx.fillStyle = rgba(C.a, 0.5 * pulse); ctx.fill(); ctx.restore();
    });
    const bt = window01(t, cue('d3', 2), cue('d4', 0), 0.3, 0.4);   // «חשמל»: the battery stays full
    if (bt > 0 && vis) grp(bt, () => batteryIcon(sp.x + 40, sp.y - 26, 0.9, 1, C.ok));
    const sh = fade(t, cue('d4', 1) + 0.3, 0.4);    // «לצל»
    if (sh > 0) grp(sh, () => tagPad("the Earth's shadow", cx - R - 120, cy - 40, C.ink2, F.UI(18, 700)));
  });
}
function columnD(t) {
  if (t < cue('d1', 0) - 0.05 || t > S('e1')) return;
  grp(fadeOut(t, S('T4'), 0.5), () => {
    const lt = ltanD(t), dp = pop(t, cue('d1', 0), 0.45);
    if (dp.on) popAt(dp, COL, 175, () => dialClock(COL, 175, lt));
    const ti = fade(t, cue('d1', 2), 0.45);         // «השמש»: what the camera sees
    if (ti > 0) grp(ti, () => {
      const x0 = COL - 80, y0 = 290, s = 160, rd = window01(t, cue('d3', 1), cue('d4', 0) + 0.2, 0.5, 0.6);
      sceneTile('terrain', x0, y0, s, { dark: clamp((10.5 - lt) / 4.5) * 0.92 });
      if (rd > 0) sceneTile('terrain', x0, y0, s, { radar: true, a: rd });
    });
    const ss = window01(t, cue('d1', 3), cue('d2', 0), 0.4, 0.4);
    if (ss > 0) grp(ss, () => text(T('short shadows'), COL, 474, C.ink2, F.UI(19, 700)));
    const dd = window01(t, cue('d2', 2), cue('d4', 0), 0.4, 0.4);   // «דמדומים»
    if (dd > 0) grp(dd, () => text(T('dawn-dusk orbit'), COL, 500, C.star, F.DISP(50)));
    const rs = window01(t, cue('d3', 0), cue('d4', 0), 0.4, 0.4);   // «המסלול»: radar satellites
    if (rs > 0) grp(rs, () => iconChip('radar satellites', COL, 554, C.a, null, { stroke: C.a, font: F.UI(20, 700) }));
    const sh = pop(t, cue('d4', 2), 0.4);           // «כשליש»
    if (sh.on) popAt(sh, COL, 522, () => readout(T('in shadow'), T('34 min of 100'), COL, 522, C.d, HE ? 316 : 250));
  });
}

/* ------------------------------------------------------------------ section E: three things to take away, the next topic */
let TNOW = 0;
function miniYear(cx, cy, D, day, ss) {
  circle(cx, cy, D, hx(C.muted, '77'), 1, [2, 4]); sunDisc(cx, cy, 6);
  const lam = TAU * day / YEAR, ex = cx + D * Math.cos(lam), ey = cy - D * Math.sin(lam), sun = lam + Math.PI, nd = Math.PI - 22.5 * D2R + ss * lam;
  line(ex + Math.cos(sun) * 8, ey - Math.sin(sun) * 8, ex + Math.cos(sun) * D * 0.55, ey - Math.sin(sun) * D * 0.55, rgba(C.flare, 0.75), 1.2, [2, 3]);
  ctx.save(); ctx.fillStyle = '#10203c'; ctx.beginPath(); ctx.arc(ex, ey, 6, 0, TAU); ctx.fill(); ctx.fillStyle = rgba(C.a, 0.9); ctx.beginPath(); ctx.arc(ex, ey, 6, -sun - Math.PI / 2, -sun + Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.restore();
  line(ex - 14 * Math.cos(nd), ey + 14 * Math.sin(nd), ex + 14 * Math.cos(nd), ey - 14 * Math.sin(nd), C.b, 2.4);
}
function takeawayItems() {
  const sd = sdir(), f1 = F.UI(26, 700), f2 = F.UI(23, 700), gap = (f) => measure(' ', f) * 1.1;
  return [
    (x, y) => grp(fade(TNOW, S('e2'), 0.4), () => {
      const t = TNOW, inc = mixN(30, 90, ease(t, cue('e2', 1), 1.0)), fl = ease(t, cue('e2', 2), 2.4);
      polarStripes(x + sd * 50, y + 2, 38, { lat0: 20, tSim: fl * K4.T_SID, inc: inc, alt: 800, band: 1 - 0.5 * fl, trailFrom: 0, stripeW: 5, sat: 0, ringW: 1.8 });
      runText([['Only latitudes up to the inclination', C.text]], x + sd * 112, y - 16, f1, 'start');
      const l2 = fade(t, cue('e2', 1), 0.4);
      if (l2 > 0) grp(l2, () => {
        const w = runText([['Polar orbit:', C.b], ['the whole Earth in a day', C.ink2]], x + sd * 112, y + 24, f2, 'start');
        const l3 = fade(t, cue('e2', 2), 0.4); if (l3 > 0) grp(l3, () => runText([['·', C.muted], ['14 laps', C.c]], x + sd * (112 + w + gap(f2)), y + 24, f2, 'start'));
      });
    }),
    (x, y) => grp(fade(TNOW, S('e3'), 0.4), () => {
      const t = TNOW; miniYear(x + sd * 50, y + 2, 34, (40 * Math.max(0, t - S('e3'))) % YEAR, 0);
      runText([['Fixed plane:', C.b], ['angle to the Sun shifts about 1° a day', C.text]], x + sd * 112, y - 16, f1, 'start');
      const l2 = fade(t, cue('e3', 1), 0.4);
      if (l2 > 0) grp(l2, () => { miniClock(x + sd * 124, y + 24, 11, 10.5 - 6 * ease(t, cue('e3', 1), 3.0), C.d); runText([['local time drifts', C.ink2], ['4 min a day', C.d]], x + sd * 146, y + 24, f2, 'start'); });
    }),
    (x, y) => grp(fade(TNOW, S('e4'), 0.4), () => {
      const t = TNOW; miniYear(x + sd * 50, y + 2, 34, (40 * Math.max(0, t - S('e4'))) % YEAR, 1);
      runText([['Sun-synchronous:', C.star], ['the flattening turns the plane east', C.text]], x + sd * 112, y - 16, f1, 'start');
      const l2 = fade(t, cue('e4', 1), 0.4);
      if (l2 > 0) grp(l2, () => {
        miniClock(x + sd * 124, y + 24, 11, 10.5, C.star);
        const w = runText([['local time stays fixed', C.ink2]], x + sd * 146, y + 24, f2, 'start');
        const l3 = fade(t, cue('e4', 2), 0.4); if (l3 > 0) grp(l3, () => runText([['·', C.muted], ['about 98°', C.text, F.SN(23)]], x + sd * (146 + w + gap(f2)), y + 24, f2, 'start'));
      });
      const l4 = fade(t, cue('e4', 3), 0.4);         // «המשימה»: the hour is the mission's choice
      if (l4 > 0) grp(l4, () => { const y3 = y + 70, an = HE ? 'right' : 'left', c1 = clockChip('10:30 · imaging', x + sd * 112, y3, C.star, 10.5 / 12, an); clockChip('6:00 / 18:00 · radar', x + sd * (112 + c1.w + 14), y3, C.a, 0.5, an); });
    })
  ];
}
function sceneE5(t) {
  if (t < S('e5')) return;
  grp(fade(t, S('e5') + 0.3, 0.6), () => {
    const M = worldMap(340, 92, 600, 300, { lon0: 35, lat0: 31, scale: 7, grid: 0.6 }), fx = M.X(35), fy = M.Y(31);
    const days = [[0, S('e5') + 1.2], [-10, cue('e5', 0)], [10, cue('e5', 0) + 1.6]], lk = ease(t, cue('e5', 2) + 0.2, 0.5);
    const hit = fade(t, S('e5') + 1.2 + 0.85, 0.3);
    M.clip(() => {
      days.forEach(([off, t0], j) => {
        const p = ease(t, t0, 1.4); if (p <= 0) return;
        const xa = M.X(35 + off + 3.6), ya = M.Y(50), xb = M.X(35 + off - 3.6), yb = M.Y(12);   // a descending pass, through the field on day 1
        line(xa, ya, xa + (xb - xa) * p, ya + (yb - ya) * p, j ? hx(C.b, 'cc') : C.b, j ? 2.2 : 3);
        if (p < 1) sat(xa + (xb - xa) * p, ya + (yb - ya) * p, 1);
      });
    });
    // the field (the site, gold), lit when the first day's track passes over it
    ctx.save(); ctx.fillStyle = rgba(C.you, 0.35 + 0.4 * hit); ctx.fillRect(fx - 9, fy - 9, 18, 18); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.strokeRect(fx - 9, fy - 9, 18, 18); ctx.restore();
    days.forEach(([off, t0], j) => { const la = fade(t, t0 + 0.2, 0.4); if (la > 0) grp(la, () => tagPad(['day 1', 'day 2', 'day 3'][j], M.X(35 + off + 3.2), M.Y(48), j ? C.ink2 : C.b, F.UI(16, 700))); });
    const q = fade(t, cue('e5', 1), 0.4);           // «שדה»: does it come back over the same field?
    const la = fade(t, cue('e5', 2) + 0.1, 0.3);    // «ננעל»: a lock closes on the track, and the question steps back
    if (q > 0) qMark(fx + 36, fy - 30, 80, C.star, q * (1 - 0.5 * la));
    if (la > 0) grp(la, () => lockIcon(M.X(35 + 1.1), M.Y(37), 1.3, 1 - lk, C.star));
  });
  nextUp(t, cue('e5', 2) - 0.2, 'NEXT TOPIC', 'Repeat ground track and frozen orbits', 458);
}

/* ------------------------------------------------------------------ the video */
window.VIDEO = makeVideo({
  init: () => {
    setup();
    TAGS.push([S('a1') + 0.3, S('T1') + 0.3, ['altitude to scale']]);
    TAGS.push([S('b1'), S('b2') + 0.4, ['illustration']]);
    TAGS.push([cue('b2', 0), S('c2'), ['not to scale']]);
    TAGS.push([S('c2') + 0.2, S('c3'), ['altitude to scale']]);
    TAGS.push([S('c5') + 0.2, S('T3') + 0.3, ['altitude to scale']]);
    TAGS.push([S('d1'), S('T4') + 0.3, ['altitude to scale']]);
    TAGS.push([S('e5') + 0.4, DUR, ['illustration']]);
  },
  scenes: (t) => {
    TNOW = t;
    topicTitle(t, S('S0'), E('s1'), 'CHAPTER 4 · TOPIC 4 · SUMMARY', 'Polar and sun-synchronous', 'How do you see the whole Earth up close, and always in the same light?');
    sceneA(t); columnA(t);
    sceneB1(t); sceneYear(t); columnYear(t);
    sceneC2(t); columnC2(t); sceneRate(t); columnRate(t); sceneC5(t); columnC5(t);
    sceneD(t); columnD(t);
    takeaways(t, S('e1'), S('e5') + 0.3, takeawayItems(), [at('e1', 0.15), at('e1', 0.45), at('e1', 0.75)]);
    sceneE5(t);
  }
});
