/* Apollo chapter 4, topic 2 summary video: "Geosynchronous and geostationary orbits", in English and Hebrew. Storyboard: videos/plan.md, ch04_t2.
   Narration rows and cue words: tools/video/ch04_t2_script.py. Timeline: courses/apollo/chapters/04-orbit-types/videos/t2/timeline.<lang>.json.
   Every on-screen string is written in English and goes through T() (the kit's label helpers apply it themselves); its Hebrew
   is in the DICT block below. Loaded after core.js, ch01_kit.js, the chapter's sims/00-land.js and ch04_kit.js. Every frame is a pure function of t.
   Layout: the diagrams and maps are never mirrored; the readout column (COL, COLB) stands at the reading-order end, set in setup() (X() needs HE);
   section C keeps its column at the right in both languages (the cross-section needs the left two thirds). */
'use strict';
Object.assign(DICT, {
  'North Pole': 'הקוטב הצפוני', 'above the station': 'מה שמעל התחנה', 'altitude': 'גובה', 'lap': 'הקפה', 'pulls ahead': 'מקדים',
  'falls behind': 'מפגר', 'neither ahead nor behind': 'לא מקדים ולא מפגר', 'seen from the ground': 'מבט מהקרקע', 'seen from space': 'מבט מהחלל',
  "the dish doesn't move": 'הצלחת לא זזה', 'Geostationary orbit': 'מסלול גאוסטציונרי', 'speed': 'מהירות', 'the station: 0.47 km/s': 'התחנה: 0.47 ק״מ/ש׳',
  'sidereal day': 'יממה כוכבית', 'today': 'היום', 'tomorrow': 'מחר', 'a day': 'ביום', '4 min': '4 דקות', 'Israel': 'ישראל', 'east': 'מזרחה',
  'west': 'מערבה', 'T = sidereal day': 'T = יממה כוכבית', 'inclination': 'נטייה', 'eccentricity': 'אקסצנטריות', 'one sidereal day': 'יממה כוכבית אחת',
  "Earth's center": 'מרכז כדור הארץ', 'Geosynchronous': 'גאוסינכרוני', 'Geostationary': 'גאוסטציונרי', 'period = sidereal day': 'זמן מחזור = יממה כוכבית',
  'circular orbit': 'מסלול מעגלי', 'zero inclination': 'נטייה אפס', 'north': 'צפון', 'equator': 'קו המשווה',
  'geostationary satellite': 'לוויין גאוסטציונרי', 'footprint': 'שטח כיסוי', 'south': 'דרום', 'three satellites': 'שלושה לוויינים',
  'add longitudes, not latitudes': 'מוסיפים קווי אורך, לא קווי רוחב', 'above 81° N': 'מעל 81°', 'below 81° S': 'מתחת ל-81°',
  'GEO belt': 'חגורת GEO', '13° E': '13° מזרח', '28° E': '28° מזרח', '4° W': '4° מערב', 'same frequency: interference': 'אותו תדר: הפרעה',
  'circumference': 'היקף', 'active satellites, end of 2026': 'לוויינים פעילים, סוף 2026', 'about 580': 'כ-580', 'orbital slot': 'נקודת שמיים',
  'International Telecommunication Union': 'איגוד הטלקומוניקציה הבין-לאומי', 'slot': 'עמדה', 'frequencies': 'תדרים',
  '35,786 km': '35,786 ק״מ', 'moves at 3.07 km/s, only looks still': 'נע ב-3.07 ק״מ/ש׳, ורק נראה עומד', 'Geosynchronous:': 'גאוסינכרוני:',
  'Geostationary:': 'גאוסטציונרי:', 'also circular, zero inclination': 'גם מעגלי, גם נטייה אפס', '42% of the Earth': '42% מכדור הארץ',
  '· beyond 81°: not seen': '· מעבר ל-81°: לא נראה', 'NEXT TOPIC': 'הנושא הבא', 'Highly elliptical orbits': 'מסלולים אליפטיים גבוהים',
  'view from above the North Pole': 'מבט מעל הקוטב הצפוני', 'CHAPTER 4 · TOPIC 2 · SUMMARY': 'פרק 4 · נושא 2 · סיכום',
  'Geosynchronous and geostationary': 'גאוסינכרוני וגאוסטציונרי',
  'How do you make a satellite stand still in the sky?': 'איך גורמים ללוויין לעמוד במקום בשמיים?'
});
const latLbl = (n) => HE ? 'קו רוחב ' + n + '°' : 'latitude ' + n + '°';   // «latitude 60°»

const ease = (t, t0, d) => eio3(lin(t, t0, d));
const KA = 40 / K4.RE_EQ;                                   // the top view: the Earth's radius is 40 px, the geostationary ring 264 px
const OM_E = 2 * Math.PI / 8;                               // section A: the Earth turns once every 8 s of video
const DAY_B2 = 3.76, DAY_B4 = 2.82;                         // seconds of video for one sidereal day on the map (b2-b3, b4)
const GHOST_KM = 40000;                                     // a4: the ring just outside, which falls behind
let EC, COL, COLB, MB, TH0, SKY;
function setup() {
  EC = [HE ? 760 : 520, 306]; COL = X(1060); COLB = X(1090);
  MB = { x: HE ? 340 : 40, y: 80, w: 900, h: 450 };
  const tStar = cue('a7', 2) + 1.0;                         // the station's line points at the star (straight up) one second after «לכוכבים»
  TH0 = Math.PI / 2 - OM_E * (tStar - S('a1')) + viewA(tStar);
  const r = prng(404); SKY = [];
  for (let i = 0; i < 120; i++) SKY.push({ r: 60 + 820 * Math.sqrt(r()), a: r() * 2 * Math.PI, s: 0.7 + r() * 1.2, l: 0.35 + r() * 0.5 });
}

/* ------------------------------------------------------------------ section A: the turning Earth and the satellite */
function viewA(t) {                                         // a5: the ground's frame (the picture turns back with the Earth), a6: the space frame again
  const ts = cue('a5', 0), te = cue('a6', 0), d = 0.6, I = (x) => (x <= 0 ? 0 : x < d ? x * x / (2 * d) : x - d / 2);
  return OM_E * (I(t - ts) - I(t - te));
}
function stA(t) { return TH0 + OM_E * (t - S('a1')) - viewA(t); }   // the station's math angle on screen
function altA(t) {                                          // the ring's altitude (km): 20,200, the climb over a3, the lock at «שלושים»
  const h = mixN(20200, 34770, ease(t, cue('a3', 0), E('a3') - cue('a3', 0)));
  return mixN(h, K4.H_GEO, ease(t, cue('a4', 0), 0.8));
}
const omA = (h) => OM_E * Math.pow(K4.R_GEO / (K4.RE_EQ + h), 1.5);   // Kepler: the satellite's rate on screen
let LEAD = null;
function leadA(t) {                                         // the satellite's lead on the station (rad), 0 at the lock
  if (!LEAD) {
    const t0 = S('a2') - 1, t1 = cue('a4', 0) + 0.8, dt = 0.01, tab = [0]; let L = 0;
    for (let s = t0; s < t1; s += dt) { L += (omA(altA(s + dt / 2)) - OM_E) * dt; tab.push(L); }
    LEAD = { t0: t0, t1: t1, dt: dt, tab: tab, end: L };
  }
  if (t >= LEAD.t1) return 0;
  const i = Math.max(0, Math.min(LEAD.tab.length - 1, Math.round((t - LEAD.t0) / LEAD.dt)));
  return LEAD.tab[i] - LEAD.end;
}
function skyField(t, v, a) {                                // stars around the Earth, fixed in space: they turn only in the ground's frame
  grp(a, () => SKY.forEach((s) => {
    const x = EC[0] + s.r * Math.cos(s.a - v), y = EC[1] - s.r * Math.sin(s.a - v);
    if (x > 0 && x < W && y > 0 && y < 600 && Math.hypot(x - EC[0], y - EC[1]) > 46) dot(x, y, s.s, rgba('#e8ecf6', s.l));
  }));
}
function satB(x, y, r) {                                   // the followed satellite of the top view: C.b body, gold halo, light rim
  const g = ctx.createRadialGradient(x, y, 0, x, y, 18); g.addColorStop(0, rgba(C.star, 0.5)); g.addColorStop(1, rgba(C.star, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 18, 0, 2 * Math.PI); ctx.fill(); dot(x, y, r || 6, C.b); circle(x, y, r || 6, C.text, 1.3);
}
function tangentArc(r, a0, a1, col, w) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(EC[0], EC[1], r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore(); }
function sceneA(t) {
  const a = Math.min(fade(t, S('a1'), 0.7), fadeOut(t, S('T1'), 0.5));
  if (a <= 0) return;
  const st = stA(t), h = altA(t), lead = leadA(t), on = fade(t, cue('a2', 0), 0.5), r = (K4.RE_EQ + h) * KA, P = (ang, rr) => [EC[0] + rr * Math.cos(ang), EC[1] - rr * Math.sin(ang)];
  grp(a, () => {
    skyField(t, viewA(t), 1);
    // a4: the ghost ring just outside, whose satellite falls behind
    const gh = window01(t, cue('a4', 1) - 0.2, cue('a4', 2) + 0.6, 0.4, 0.6), rg = (K4.RE_EQ + GHOST_KM) * KA;
    const gAng = st - OM_E * (1 - Math.pow(K4.R_GEO / (K4.RE_EQ + GHOST_KM), 1.5)) * Math.max(0, t - cue('a4', 1));
    if (gh > 0) grp(gh, () => { circle(EC[0], EC[1], rg, rgba(C.d, 0.5), 1.4, [5, 6]); const q = P(gAng, rg); dot(q[0], q[1], 5, rgba(C.d, 0.8)); circle(q[0], q[1], 5, C.text, 1); });
    const rigid = fade(t, cue('a4', 2), 0.4) * fadeOut(t, cue('a5', 0), 0.4);
    poleView({ cx: EC[0], cy: EC[1], k: KA, earthAng: st, station: fade(t, cue('a1', 1), 0.4), spoke: fade(t, cue('a1', 1) + 0.2, 0.5), spokeKm: 70000,
      rings: on > 0 ? [{ km: h, col: C.b, w: 2.2 + 1.2 * fade(t, cue('a4', 0) + 0.6, 0.4), a: on }] : [], sats: [] });
    // a1: the north pole in the middle; «מסתובב»: the turn, counter-clockwise
    const np = window01(t, S('a1') + 0.6, cue('a2', 0), 0.4, 0.5);
    if (np > 0) grp(np, () => { dot(EC[0], EC[1], 3, C.text); line(EC[0], EC[1] - 4, EC[0] + 70, EC[1] - 66, hx(C.text, '77'), 1.2); tagPad('North Pole', EC[0] + 70, EC[1] - 80, C.text, F.UI(19, 700)); });
    const rot = window01(t, cue('a1', 0), cue('a2', 0) + 0.5, 0.3, 0.5);
    if (rot > 0) grp(rot, () => { const g = clamp((t - cue('a1', 0)) / 0.9), a0 = st - 0.3, a1 = a0 + 2.2 * g; tangentArc(62, a0, a1, C.ink2, 3); const q = [EC[0] + 62 * Math.cos(a1), EC[1] - 62 * Math.sin(a1)], u = [-Math.sin(a1), -Math.cos(a1)]; if (g > 0.2) arrow(q[0] - u[0] * 8, q[1] - u[1] * 8, q[0] + u[0] * 4, q[1] + u[1] * 4, C.ink2, 3); });
    // a1: what is above the station
    const lb = window01(t, cue('a1', 1) + 0.4, cue('a2', 0) + 0.4, 0.4, 0.5);
    if (lb > 0) { const q = P(st, 150); tagPad('above the station', q[0], q[1] - 18, C.star, F.UI(19, 700), 'center', lb); }
    // a2-a3: the lead of the last 1.5 s, a green arc ahead of the satellite's trail (it shrinks as the satellite climbs)
    if (on > 0 && t < cue('a4', 0) + 0.8) {
      const l0 = leadA(t - 1.2), tr = fade(t, cue('a2', 0) + 1.2, 0.5) * fadeOut(t, cue('a4', 0) + 0.4, 0.4);
      if (tr > 0 && lead - l0 > 0.02) grp(tr, () => { tangentArc(r + 13, st + l0, st + lead, rgba(C.c, 0.85), 4); });
    }
    if (rigid > 0) grp(rigid, () => { const q = P(st, r); line(EC[0], EC[1], q[0], q[1], C.star, 3); });
    if (on > 0) grp(on, () => { const q = P(st + lead, r); satB(q[0], q[1]); });
    // a4: the satellite meets the station's line; a flash
    const fl = window01(t, cue('a4', 0) + 0.7, cue('a4', 0) + 1.6, 0.1, 0.6);
    if (fl > 0) grp(fl, () => { const q = P(st, r); circle(q[0], q[1], 10 + 16 * fl, C.starHot, 2.5); });
    // a6: the velocity arrows (the satellite and, 6.6 times shorter, the station)
    const va = window01(t, cue('a6', 1), S('a7') + 0.4, 0.4, 0.5);
    if (va > 0) grp(va, () => {
      const q = P(st, r), u = [-Math.sin(st), -Math.cos(st)], s = P(st, 40);
      arrow(q[0], q[1], q[0] + u[0] * 70, q[1] + u[1] * 70, C.c, 3.5); arrow(s[0], s[1], s[0] + u[0] * 11, s[1] + u[1] * 11, C.muted, 2.5);
    });
    // a6: «מסתובבים»: the spoke sweeps on, a soft gold flash along it
    const sw = window01(t, cue('a6', 2), cue('a6', 2) + 1.6, 0.3, 0.8);
    if (sw > 0) grp(sw * 0.8, () => { const q = P(st, r); line(EC[0], EC[1], q[0], q[1], C.star, 3); });
    // a7: a far star straight above; a tick flashes when the station's line points at it
    const sa = fade(t, cue('a7', 2), 0.5) * fadeOut(t, S('T1'), 0.4);
    if (sa > 0) grp(sa, () => {
      line(EC[0], EC[1] - 44, EC[0], 40, rgba(C.text, 0.35), 1.2, [2, 5]); star5(EC[0], 26, 9, C.starHot);
      const d = Math.abs(Math.atan2(Math.sin(st - Math.PI / 2), Math.cos(st - Math.PI / 2))), f = clamp(1 - d / 0.25);
      if (f > 0) grp(f, () => { circle(EC[0], 26, 14 + 10 * f, C.starHot, 2); line(EC[0] - 16, EC[1] - r, EC[0] + 16, EC[1] - r, C.starHot, 3); });
    });
  });
  columnA(t);
}
function columnA(t) {                                       // the readouts at the reading-order end
  const h = altA(t), Tp = K4.period(K4.RE + h + (K4.RE_EQ - K4.RE) * clamp((h - 20200) / (K4.H_GEO - 20200))) / 3600, locked = t > cue('a4', 0) + 0.7;
  const ra = window01(t, cue('a2', 1), cue('a6', 1), 0.45, 0.4);
  if (ra > 0) grp(ra, () => {
    readout(T('altitude'), unitStr(locked ? '35,786' : K4.fmt(Math.round(h / 10) * 10), 'km'), COL, 130, locked ? C.star : C.text, 240);
    readout(T('lap'), unitStr(K4.hm(Tp), 'h'), COL, 240, t > cue('a4', 2) ? C.star : C.text, 240);
  });
  // a2-a3: leads, a4: lags
  const c1 = window01(t, cue('a2', 2), cue('a4', 0) + 0.6, 0.4, 0.4), sh = mixN(1, 0.72, ease(t, cue('a3', 1), 1.0));
  if (c1 > 0) grp(c1, () => { ctx.save(); ctx.translate(COL, 340); ctx.scale(sh, sh); ctx.translate(-COL, -340); iconChip('pulls ahead', COL, 340, C.c, (x, y) => { ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y + 8, 12, -2.6, -0.5); ctx.stroke(); ctx.restore(); }, { stroke: C.c }); ctx.restore(); });
  const c2 = window01(t, cue('a4', 1), cue('a4', 2) + 0.6, 0.4, 0.6);
  if (c2 > 0) grp(c2, () => iconChip('falls behind', COL, 340, C.d, (x, y) => dot(x, y, 6, C.d), { stroke: C.d }));
  const c3 = window01(t, cue('a4', 0) + 0.8, cue('a4', 1) - 0.2, 0.4, 0.4);
  if (c3 > 0) grp(c3, () => iconChip('neither ahead nor behind', COL, 340, C.star, (x, y) => checkMark(x, y, 1, C.star), { stroke: C.star }));
  // a5: the ground's frame, the rooftop dish, the term
  const g = window01(t, cue('a5', 0), cue('a6', 0), 0.4, 0.4), sp = window01(t, cue('a6', 0), S('T1'), 0.4, 0.4);
  if (g > 0) tagPad('seen from the ground', EC[0], 588, C.star, F.UI(22, 800), 'center', g);
  if (sp > 0) tagPad('seen from space', EC[0], 588, C.ink2, F.UI(22, 800), 'center', sp * 0.9);
  const di = window01(t, cue('a5', 0) + 0.2, cue('a6', 0), 0.5, 0.4);
  if (di > 0) grp(di, () => {
    card(COL - 150, 320, 300, 150, null, 'e8');
    const hx0 = COL - (HE ? 50 : 90), hy = 452; houseIcon(hx0, hy, 0.42, { lit: 0.6 });
    const ang = -0.9, fx = hx0 + 30, fy = hy - 63; dishIcon(fx, fy, ang, 0.9);
    const bl = HE ? 110 : 90;                               // English: a shorter beam, clear of the period readout above the card
    line(fx + 18 * Math.cos(ang) * 0.9, fy - 14 + 18 * Math.sin(ang) * 0.9, fx + bl * Math.cos(ang), fy - 14 + bl * Math.sin(ang), hx(C.b, 'dd'), 2, [6, 5]);
    if (HE) text(T("the dish doesn't move"), COL + 88, 446, C.ink2, F.UI(17, 700)); else { text('the dish', COL + 72, 434, C.ink2, F.UI(17, 700)); text("doesn't move", COL + 72, 456, C.ink2, F.UI(17, 700)); }
  });
  const tm = window01(t, cue('a5', 1), cue('a6', 0) + 0.2, 0.5, 0.4);
  if (tm > 0) grp(tm, () => { text(T('Geostationary orbit'), COL, 516, C.text, F.DISP(46)); chip('GEO', COL, 568, C.b, 'center'); });
  // a6: the speeds
  const vr = window01(t, cue('a6', 1), S('a7') + 0.3, 0.45, 0.4);
  if (vr > 0) grp(vr, () => { readout(T('speed'), unitStr('3.07', 'km/s'), COL, 130, C.c, 240); text(T('the station: 0.47 km/s'), COL, 206, C.muted, F.UI(19, 700)); });
  // a7: not 24 hours: a sidereal day
  const k1 = window01(t, cue('a7', 0), S('T1'), 0.4, 0.4), k2 = window01(t, cue('a7', 0) + 1.2, S('T1'), 0.4, 0.4), k3 = window01(t, cue('a7', 1), S('T1'), 0.4, 0.4);
  if (k1 > 0) grp(k1, () => { text('24:00', COL, 120, C.d, F.SN(44)); const s = smooth(t, cue('a7', 0) + 0.6, 0.5); if (s > 0) line(COL - 70, 122, COL - 70 + 140 * s, 116, C.d, 3.5); });
  if (k2 > 0) grp(k2, () => text('23:56:04', COL, 194, C.star, F.SN(54)));
  if (k3 > 0) grp(k3, () => text(T('sidereal day'), COL, 256, C.text, F.UI(30, 800)));
  // a8: the missing four minutes (not to scale)
  const ia = window01(t, S('a8') + 0.1, S('T1'), 0.5, 0.4);
  if (ia > 0) grp(ia, () => dayInset(t, COL - 185, 300, 370, 290));
}
function dayInset(t, x0, y0, w, h) {                        // the Sun, the Earth on two days (the angle exaggerated): the line to the star stays parallel,
  card(x0, y0, w, h, null, 'ea');                            // the line to the Sun has to turn a little more
  text(T('not to scale'), HE ? x0 + w - 16 : x0 + 16, y0 + h - 18, C.muted, F.UI(15, 700), HE ? 'right' : 'left');
  const S0 = [x0 + 62, y0 + 186], rho = 230, a2 = 24 * D2R, E1 = [S0[0] + rho, S0[1]], E2 = [S0[0] + rho * Math.cos(a2), S0[1] - rho * Math.sin(a2)];
  ctx.save(); ctx.strokeStyle = rgba(C.muted, 0.6); ctx.lineWidth = 1.3; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.arc(S0[0], S0[1], rho, 0.18, -0.6, true); ctx.stroke(); ctx.restore();
  const sun = fade(t, cue('a8', 0) - 0.5, 0.5);
  grp(0.4 + 0.6 * sun, () => sunDisc(S0[0], S0[1], 16));
  // today: the station's noon line points at the Sun and at the far star behind it
  line(E1[0], E1[1], E1[0] - 80, E1[1], C.flare, 2.2); earth(E1[0], E1[1], 12); text(T('today'), E1[0] + 2, E1[1] + 28, C.ink2, F.UI(16, 700));
  // tomorrow: one turn against the stars (the dashed line is parallel), the Sun needs a little more
  const L = 82, u = [(S0[0] - E2[0]) / rho, (S0[1] - E2[1]) / rho];
  line(E2[0], E2[1], E2[0] - L, E2[1], rgba(C.text, 0.8), 1.8, [5, 4]); star5(E2[0] - L - 9, E2[1], 6, C.starHot);
  if (sun > 0) grp(sun, () => line(E2[0], E2[1], E2[0] + u[0] * L, E2[1] + u[1] * L, C.flare, 2.2));
  earth(E2[0], E2[1], 12); text(T('tomorrow'), E2[0] + 2, E2[1] - 26, C.ink2, F.UI(16, 700));
  const ang = fade(t, cue('a8', 1), 0.5);
  if (ang > 0) grp(ang, () => {
    const c0 = Math.PI, c1 = Math.atan2(u[1], u[0]);
    ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(E2[0], E2[1], 44, c1, c0, false); ctx.stroke(); ctx.restore();
    const f = F.UI(21, 700), lx = x0 + w / 2, ly = y0 + 34;
    const wl = runText([['≈', C.star, F.SN(22)], ['1°', C.star, F.SN(22)], ['a day', C.text], ['=', C.muted], ['4 min', C.text]], lx, ly, f, 'center');
    const px = HE ? lx - wl / 2 - 16 : lx + wl / 2 + 16; dot(px, ly - 4, 5, C.star); line(px, ly + 1, px, ly + 12, C.star, 2);    // a pin: the same degree comes back in topic 4
    line(E2[0] - 50, E2[1] + 10, lx - 20, ly + 16, hx(C.star, '66'), 1.2);
  });
}

/* ------------------------------------------------------------------ section B: the map, the 8, the swing, the two names */
function mapB(t) { return worldMap(MB.x, MB.y, MB.w, MB.h, { grid: 1 }); }
function incB(t) { return mixN(0, 31.5, ease(t, cue('b2', 0), 2.0)) * (1 - ease(t, S('b4'), 0.6)); }
function eccB(t) { return mixN(0, 0.1, ease(t, cue('b4', 0), 1.2)); }
function sceneB(t) {
  const a = Math.min(fade(t, S('T1') + 0.45, 0.45), fadeOut(t, S('b5'), 0.5));
  if (a <= 0) return;
  grp(a, () => {
    const M = mapB(t), inc = incB(t), ecc = eccB(t), il = M.xy(31.8, 35.0);
    // Israel
    dot(il[0], il[1], 5, C.you); circle(il[0], il[1], 5, C.text, 1.2); tagPad('Israel', il[0] + 40, il[1] - 18, C.you, F.UI(18, 800));
    const pulse = window01(t, cue('b1', 2), cue('b1', 2) + 1.2, 0.2, 0.8);
    if (pulse > 0) grp(pulse, () => circle(il[0], il[1], 8 + 16 * pulse, C.you, 2));
    // the track and the satellite
    const inB4 = t > cue('b4', 0), fr = inB4 ? 0.25 + (t - cue('b4', 1)) / DAY_B4 : 0.5 + (t - cue('b2', 1)) / DAY_B2;
    const moving = inc > 0.05 || ecc > 0.002;
    fig8(M, { inc: inc, ecc: ecc, lon: 35, sat: moving ? fr : null });
    if (!moving) { const q = M.xy(0, 35); orbDot(q[0], q[1], C.star, 6); }
    // b1: north to Israel?
    const ar = window01(t, cue('b1', 1), cue('b2', 0) + 0.3, 0.4, 0.4);
    if (ar > 0) grp(ar, () => { const q = M.xy(0, 35); arrowP(q[0], q[1] - 10, il[0], il[1] + 12, smooth(t, cue('b1', 1), 0.7), C.star, 3); qMark(q[0] - 34, (q[1] + il[1]) / 2, 54, C.star); });
    // b2: a flash each time the satellite is over Israel
    if (!inB4 && inc > 30 && t > cue('b2', 1) - 0.2) { const ph = ((fr - 0.5) % 1 + 1) % 1, d = Math.min(ph, 1 - ph) * DAY_B2; if (d < 0.6) grp(1 - d / 0.6, () => circle(il[0], il[1], 10 + 18 * (d / 0.6), C.starHot, 2.5)); }
    // b4: the swing, east and west
    const sw = window01(t, cue('b4', 3), S('b5'), 0.4, 0.3);
    if (sw > 0) grp(sw, () => {
      const y = M.Y(0) - 30, xa = M.X(35 - 11.5), xb = M.X(35 + 11.5);
      arrow((xa + xb) / 2, y, xb + 6, y, C.text, 2.5); arrow((xa + xb) / 2, y, xa - 6, y, C.text, 2.5);
      tagPad('east', xb + 44, y, C.text, F.UI(18, 700)); tagPad('west', xa - 44, y, C.text, F.UI(18, 700));
    });
  });
  columnB(t);
}
function columnB(t) {
  const out = fadeOut(t, S('b5'), 0.5);
  const c1 = Math.min(fade(t, cue('b1', 0), 0.4), out);
  if (c1 > 0) grp(c1, () => iconChip('T = sidereal day', COLB, 110, C.text, (x, y) => checkMark(x, y, 1, C.c), { stroke: C.c }));
  const r1 = window01(t, cue('b2', 0), S('b4') + 0.3, 0.4, 0.4);
  if (r1 > 0) grp(r1, () => readout(T('inclination'), incB(t).toFixed(1) + '°', COLB, 204, C.b, 210));
  const r2 = Math.min(fade(t, cue('b4', 0), 0.4), out);
  if (r2 > 0) grp(r2, () => readout(T('eccentricity'), eccB(t).toFixed(2), COLB, 204, C.b, 210));
  // the day dial: one turn per sidereal day of the map
  const dl = Math.min(fade(t, cue('b2', 0) + 0.4, 0.4), out) * (t > S('b4') && t < cue('b4', 0) + 0.3 ? 0.4 : 1);
  if (dl > 0) grp(dl, () => {
    const inB4 = t > S('b4'), fr = inB4 ? 0.25 + (t - cue('b4', 1)) / DAY_B4 : 0.5 + (t - cue('b2', 1)) / DAY_B2, y = 312, ang = 2 * Math.PI * fr;
    circle(COLB, y, 34, C.ink2, 2); for (let k = 0; k < 12; k++) { const q = k * Math.PI / 6; line(COLB + 28 * Math.sin(q), y - 28 * Math.cos(q), COLB + 33 * Math.sin(q), y - 33 * Math.cos(q), C.muted, 1.4); }
    line(COLB, y, COLB + 26 * Math.sin(ang), y - 26 * Math.cos(ang), C.star, 3); dot(COLB, y, 3.5, C.star);
    text(T('one sidereal day'), COLB, y + 50, C.muted, F.UI(17, 700));
  });
  // b3: the plane always goes through the Earth's centre
  const gi = window01(t, S('b3') + 0.2, S('b4') + 0.2, 0.5, 0.5);
  if (gi > 0) grp(gi, () => planeInset(t, COLB, 486));
}
function planeInset(t, cx, cy) {                             // a tilted globe, the equatorial plane and the inclined ring (not to scale)
  const R = 46, rho = 1.7, G = globe(cx, cy, R, { lat0: 20, lon0: 35, grid: 0.5 });
  const eq = K4.ring3(0, 0, 120), ring = K4.ring3(31.5, 35, 180);
  ctx.save(); ctx.fillStyle = rgba(C.ink2, 0.12); ctx.beginPath(); ctx.ellipse(cx, cy, R * rho, R * rho * Math.sin(20 * D2R), 0, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
  G.path(eq, rgba(C.ink2, 0.6), 1.4, { rho: rho, back: rgba(C.ink2, 0.25) });
  G.path(ring, C.b, 2.2, { rho: rho, back: rgba(C.b, 0.3) });
  const N = ring.filter((p) => p[0] >= -0.01), Sth = ring.filter((p) => p[0] <= 0.01);
  const ln = window01(t, cue('b3', 1), cue('b3', 2), 0.3, 0.3), ls = fade(t, cue('b3', 2), 0.3);
  if (ln > 0) grp(ln, () => G.path(N, C.starHot, 4, { rho: rho }));
  if (ls > 0) grp(ls, () => G.path(Sth, C.starHot, 4, { rho: rho }));
  const c = pop(t, cue('b3', 0), 0.4);
  popAt(c, cx, cy, () => { dot(cx, cy, 6, C.star); circle(cx, cy, 6, C.starHot, 1.4); });
  if (c.on) grp(c.a, () => text(T("Earth's center"), cx, cy + R + 46, C.star, F.UI(17, 700)));
  text(T('not to scale'), cx, cy - R - 44, C.muted, F.UI(15, 700));
}
function panelsB(t) {
  const a = Math.min(fade(t, S('b5') + 0.4, 0.45), fadeOut(t, S('T2'), 0.5));
  if (a <= 0) return;
  const w = 520, h = 340, y0 = 136, xa = HE ? 1220 - w : 60, xb = HE ? 60 : 1220 - w;   // reading order: the first panel at the start side
  grp(a, () => {
    // the first: geosynchronous
    const p1 = pop(t, S('b5') + 0.2, 0.45);
    popAt(p1, xa + w / 2, y0 + h / 2, () => {
      card(xa, y0, w, h, null, 'ec');
      const f = fade(t, cue('b5', 0), 0.4);
      grp(1 - f, () => qMark(xa + w / 2, y0 + h / 2, 90, C.muted));
      grp(f, () => {
        text(T('Geosynchronous'), xa + w / 2, y0 + 44, C.b, F.DISP(46));
        const m1 = worldMap(xa + 30, y0 + 86, 220, 160, { lon0: 35, lat0: 0, scale: 1.9, grid: 0.6 });
        m1.clip(() => fig8(m1, { inc: 31.5, ecc: 0, lon: 35, sat: 0.5 + (t - cue('b2', 1)) / DAY_B2, w: 2.2 }));
        const m2 = worldMap(xa + w - 250, y0 + 86, 220, 160, { lon0: 35, lat0: 0, scale: 3.6, grid: 0.6 });
        m2.clip(() => fig8(m2, { inc: 0, ecc: 0.1, lon: 35, sat: 0.25 + (t - cue('b4', 1)) / DAY_B4, w: 2.2 }));
        text(T('period = sidereal day'), xa + w / 2, y0 + 292, C.text, F.UI(24, 700));
      });
    });
    // the second: geostationary
    const p2 = pop(t, S('b5') + 0.35, 0.45);
    popAt(p2, xb + w / 2, y0 + h / 2, () => {
      card(xb, y0, w, h, null, 'ec');
      const f = fade(t, cue('b6', 0), 0.4);
      grp(1 - f, () => qMark(xb + w / 2, y0 + h / 2, 90, C.muted));
      grp(f, () => {
        text(T('Geostationary'), xb + w / 2, y0 + 44, C.star, F.DISP(46));
        const sh = ease(t, cue('b6', 1), 1.3), inc = 31.5 * (1 - sh);
        const m = worldMap(xb + (w - 230) / 2, y0 + 80, 230, 140, { lon0: 35, lat0: 0, scale: 1.75, grid: 0.6 });
        m.clip(() => { if (inc > 0.3) fig8(m, { inc: inc, ecc: 0, lon: 35, sat: 0.5 + (t - cue('b2', 1)) / DAY_B2, w: 2.2 }); else { const q = m.xy(0, 35); orbDot(q[0], q[1], C.star, 6); } });
        [['sidereal day', 2], ['circular orbit', 3], ['zero inclination', 4]].forEach(([s, k], i) => checkLine(s, (HE ? 1280 - xb - w : xb) + 150, y0 + 250 + 34 * i, fade(t, cue('b6', k), 0.35), C.star));
      });
    });
  });
}

/* ------------------------------------------------------------------ section C: the elevation from the ground */
const SEC = { cx: 262, cy: 312, R: 72 };
function latC(t) {
  let la = 32;
  la = mixN(la, 60, ease(t, cue('c3', 0), cue('c3', 1) - cue('c3', 0) - 0.2));
  la = mixN(la, 70, ease(t, cue('c3', 1) + 0.9, cue('c3', 2) - cue('c3', 1) - 1.1));
  la = mixN(la, 81.3, ease(t, cue('c4', 0) - 0.6, 0.9));
  la = mixN(la, 86, ease(t, cue('c4', 0) + 1.0, 1.4));
  return la;
}
function sceneC(t) {
  const a = Math.min(fade(t, S('T2') + 0.45, 0.45), fadeOut(t, S('c5'), 0.5));
  if (a <= 0) return;
  const la = latC(t);
  grp(a, () => {
    const st = fade(t, cue('c1', 1), 0.4);
    const r = elevSection({ cx: SEC.cx, cy: SEC.cy, R: SEC.R, lat: la, cap: fade(t, cue('c1', 0), 0.5), limitLines: fade(t, S('c1') + 0.6, 0.6), station: st, horizon: st, sight: st, arc: st,
      limit: fade(t, cue('c4', 0) + 0.3, 0.6), sat: 1 });
    text(T('north'), SEC.cx, SEC.cy - SEC.R - 28, C.muted, F.UI(17, 700)); text(T('equator'), SEC.cx - SEC.R - 70, SEC.cy - 14, C.muted, F.UI(15, 700));
    text(T('geostationary satellite'), r.P[0], r.P[1] + 34, C.b, F.UI(17, 700));
    // the angle's number beside the arc
    if (st > 0 && r.el > 0.4) grp(st, () => { const m = (r.a0 + r.a1) / 2, q = [r.S[0] + 62 * Math.cos(m), r.S[1] + 62 * Math.sin(m)]; tagPad(Math.round(r.el) + '°', q[0], q[1], C.star, F.SN(20)); });
    const il = window01(t, cue('c1', 1) + 0.3, cue('c3', 0) + 0.4, 0.4, 0.4);
    if (il > 0) tagPad('Israel', r.S[0] - 46, r.S[1] - 22, C.you, F.UI(18, 800), 'center', il);
    // c3: a hill on the horizon is enough to hide it at 70°
    const hl = window01(t, cue('c3', 2) + 0.3, cue('c4', 0), 0.4, 0.4);
    if (hl > 0) grp(hl, () => { const tx = Math.sin(la * D2R), ty = Math.cos(la * D2R); hillIcon(r.S[0] + tx * 30, r.S[1] + ty * 30, 0.7, C.d); });
  });
  columnC(t, la);
}
function columnC(t, la) {
  const x = 1010, out = fadeOut(t, S('c5'), 0.5);
  const r1 = Math.min(fade(t, cue('c1', 0), 0.45), out);
  if (r1 > 0) grp(r1, () => readout(T('footprint'), '42%', x, 130, C.c, 240));
  const r2 = Math.min(fade(t, cue('c2', 0), 0.45), out);
  if (r2 > 0) grp(r2, () => {
    const el = Math.max(0, K4.elev(K4.R_GEO - K4.RE, la * D2R)), isr = t < cue('c3', 0);
    const lbl = isr ? T('Israel') + ' · ' + latLbl(32) : latLbl(Math.round(Math.min(la, 81.3)));
    readout(lbl, (la > 81.2 ? 0 : Math.round(el)) + '°', x, 246, la > 81.2 ? C.d : C.star, 260);
  });
  const di = window01(t, cue('c2', 1), cue('c3', 0) + 0.3, 0.45, 0.4);
  if (di > 0) grp(di, () => {
    card(x - 150, 330, 300, 180, null, 'e8');
    const hx0 = x - 40, hy = 482; houseIcon(hx0, hy, 0.44, { lit: 0.6 });
    const ang = -53 * D2R, fx = hx0 + 30, fy = hy - 66; dishIcon(fx, fy, ang, 0.95);
    line(fx + 14, fy - 30, fx + 14 + 80 * Math.cos(ang), fy - 30 + 80 * Math.sin(ang), hx(C.b, 'cc'), 1.6, [5, 5]);
    text('53°', fx + 56, fy - 14, C.star, F.SN(18));
    arrow(x + 70, 360, x + 128, 360, C.ink2, 2.5); text(T('south'), x + 99, 382, C.ink2, F.UI(17, 700));
  });
  const lb = [[cue('c3', 1), '22°', 60], [cue('c3', 2), '11°', 70], [cue('c4', 0), '0°', 81]];
  const sd = HE ? -1 : 1;
  lb.forEach(([t0, v, l], i) => { const f = Math.min(fade(t, t0, 0.4), out); if (f > 0) grp(f, () => { const y = 372 + 52 * i; text(latLbl(l), x - sd * 120, y, C.ink2, F.UI(20, 700), AL('left')); text(v, x + sd * 90, y, i === 2 ? C.d : C.star, F.SN(26)); }); });
}
function sceneC5(t) {
  const a = Math.min(fade(t, S('c5') + 0.35, 0.45), fadeOut(t, S('T3'), 0.5));
  if (a <= 0) return;
  grp(a, () => {
    const M = mapB(t), add = fade(t, cue('c5', 2), 0.4);
    const c0 = cue('c5', 0) + 0.3, caps = [ease(t, c0, 0.9), ease(t, c0 + 0.8, 0.9), ease(t, c0 + 1.6, 0.9)];
    geoCoverage(M, { n: 3, lon0: 35, caps: caps, holes: fade(t, cue('c5', 1), 0.5), sats: 1, union: true });
    [95, 215, -25].forEach((lon, i) => { const p = pop(t, cue('c5', 2) + 0.15 * i, 0.4); popAt(p, M.X(lon), M.Y(0), () => { sat(M.X(lon), M.Y(0), 1); circle(M.X(lon), M.Y(0), 9, C.d, 2); }); });
    const ch = pop(t, cue('c5', 2) + 0.6, 0.45);
    popAt(ch, MB.x + MB.w / 2, 568, () => iconChip('add longitudes, not latitudes', MB.x + MB.w / 2, 568, C.d, null, { stroke: C.d }));
    const lb = fade(t, cue('c5', 1) + 0.3, 0.4);
    if (lb > 0) { tagPad('above 81° N', M.X(-150), M.Y(85), C.d, F.UI(18, 800), 'center', lb); tagPad('below 81° S', M.X(-150), M.Y(-85), C.d, F.UI(18, 800), 'center', lb); }
  });
  const r = Math.min(fade(t, cue('c5', 0) + 2.0, 0.45), fadeOut(t, S('T3'), 0.5));
  if (r > 0) grp(r, () => readout(T('three satellites'), '98%', COLB, 140, C.b, 220));
}

/* ------------------------------------------------------------------ section D: the belt */
function stD(t) { return 42 * D2R + 2 * Math.PI * (t - cue('d2', 2)) / 120; }   // slower here: one turn in 120 s; the picked slot (13° E) up and to the right at «אורך»
function sceneD(t) {
  const a = Math.min(fade(t, S('T3') + 0.45, 0.45), fadeOut(t, S('T4'), 0.5));
  if (a <= 0) return;
  const st = stD(t), r = K4.R_GEO * KA, ang0 = st - 35 * D2R, br = fade(t, cue('d1', 0), 0.5), P = (lon, rr) => [EC[0] + rr * Math.cos(ang0 + lon * D2R), EC[1] - rr * Math.sin(ang0 + lon * D2R)];
  grp(a, () => {
    skyField(t, 0, 1);
    if (br > 0) grp(br, () => { ctx.save(); ctx.strokeStyle = rgba(C.b, 0.25); ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(EC[0], EC[1], r, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); });
    poleView({ cx: EC[0], cy: EC[1], k: KA, earthAng: st, station: 0, rings: [] });
    const dr = ease(t, S('d1') + 0.1, 2.2);
    if (dr > 0) tangentArc(r, Math.PI / 2, Math.PI / 2 + 2 * Math.PI * dr - 0.001, C.b, 1.6 + 1.6 * br);
    const show = lin(t, cue('d2', 0), 1.6);
    if (show > 0) geoBelt({ cx: EC[0], cy: EC[1], r: r, ang0: ang0, n: 580, show: show, dotR: 1.7, col: '#e4eaf5', jitter: 4 });
    const lb = fade(t, cue('d1', 1), 0.4);
    if (lb > 0) { const q = [EC[0] - r * 0.74, EC[1] + (HE ? -1 : 1) * r * 0.74]; tagPad('GEO belt', q[0] - 30, q[1] + (HE ? -20 : 20), C.b, F.UI(24, 800), 'center', lb); }   // English: lower left, clear of the tags
    // the picked slot
    const pk = fade(t, cue('d2', 1), 0.4);
    if (pk > 0) grp(pk, () => {
      const ln = fade(t, cue('d2', 2), 0.4);
      if (ln > 0) grp(ln, () => { const A = P(13, 44), B = P(13, r + 30); line(A[0], A[1], B[0], B[1], hx(C.star, 'aa'), 1.6, [6, 5]); const c = P(13, r - 96); tagPad('13° E', c[0], c[1] - 18, C.star, F.UI(20, 800)); });
      const q = P(13, r); orbDot(q[0], q[1], C.star, 6.5);
      const fq = fade(t, cue('d2', 3), 0.4);
      if (fq > 0) grp(fq, () => {
        freqBars(P(13, r - 26), [C.c, C.a, C.e]);
        const flash = window01(t, cue('d2', 3) + 0.5, cue('d2', 3) + 1.6, 0.15, 0.4), change = ease(t, cue('d2', 3) + 1.5, 0.4), n = P(17, r);
        orbDot(n[0], n[1], flash > 0.3 ? C.d : C.b, 5);
        freqBars(P(17, r - 26), change > 0.5 ? [C.flare, C.you, C.ink2] : [C.c, C.a, C.e], flash);
        if (flash > 0) grp(flash, () => { circle(n[0], n[1], 12 + 10 * flash, C.d, 2.5); const m = P(19, r + 60); tagPad('same frequency: interference', m[0], m[1], C.d, F.UI(19, 800)); });
      });
    });
  });
  columnD(t);
}
function freqBars(p, cols, flash) {                         // three small coloured bars: a satellite's frequencies
  cols.forEach((c, i) => { ctx.save(); ctx.fillStyle = c; ctx.fillRect(p[0] - 11 + i * 8, p[1] - 6, 6, 12); if (flash) { ctx.strokeStyle = C.d; ctx.lineWidth = 2 * flash; ctx.strokeRect(p[0] - 13, p[1] - 8, 26, 16); } ctx.restore(); });
}
function columnD(t) {
  const out = fadeOut(t, S('T4'), 0.5);
  const r1 = Math.min(fade(t, cue('d1', 1), 0.45), out);
  if (r1 > 0) grp(r1, () => readout(T('circumference'), unitStr('265,000', 'km'), COL, 130, C.b, 240));
  const r2 = Math.min(fade(t, cue('d2', 0), 0.45), out);
  if (r2 > 0) grp(r2, () => readout(T('active satellites, end of 2026'), T('about 580'), COL, 240, C.b, 260));
  const tm = Math.min(fade(t, cue('d2', 1), 0.45), fadeOut(t, S('d3') + 0.3, 0.4));
  if (tm > 0) grp(tm, () => text(T('orbital slot'), COL, 330, C.star, F.UI(32, 800)));
  const rc = Math.min(pop(t, cue('d3', 0), 0.45).a, out), pc = pop(t, cue('d3', 0), 0.45);
  if (pc.on) popAt(pc, COL, 450, () => grp(rc, () => registerCard(t, COL - 185, 312, 370, 280)));
}
function registerCard(t, x0, y0, w, h) {
  card(x0, y0, w, h, null, 'f0');
  text('ITU', x0 + w / 2, y0 + 34, C.b, F.NUM(34));
  text(T('International Telecommunication Union'), x0 + w / 2, y0 + 70, C.ink2, F.UI(HE ? 19 : 17, 700));   // English: the long name at 17 px stays inside the card
  text(T('slot'), HE ? x0 + w - 100 : x0 + 100, y0 + 112, C.muted, F.UI(18, 800)); text(T('frequencies'), HE ? x0 + 110 : x0 + w - 110, y0 + 112, C.muted, F.UI(18, 800));
  line(x0 + 20, y0 + 128, x0 + w - 20, y0 + 128, C.hair2, 1);
  [['13° E', [C.c, C.a, C.e]], ['28° E', [C.flare, C.you, C.ink2]], ['4° W', [C.a, C.c, C.flare]]].forEach(([pos, cols], i) => {
    const f = fade(t, cue('d3', 0) + 0.5 + 0.35 * i, 0.3); if (f <= 0) return;
    grp(f, () => { const y = y0 + 158 + 36 * i; text(T(pos), HE ? x0 + w - 100 : x0 + 100, y, C.text, F.UI(20, 700)); freqBars([HE ? x0 + 110 : x0 + w - 110, y], cols); });
  });
}

/* ------------------------------------------------------------------ section E: three things to take away, the next topic */
let TNOW = 0;
function takeawayItems() {
  const sd = HE ? -1 : 1;
  return [
    (x, y) => {
      const gx = x + sd * 40, t = TNOW, a = 2 * Math.PI * (t - S('e2')) / 6;
      circle(gx, y, 34, C.b, 1.8); earth(gx, y, 10);
      const q = [gx + 34 * Math.cos(a), y - 34 * Math.sin(a)]; line(gx, y, q[0], q[1], C.star, 2); orbDot(q[0], q[1], C.b, 4.5);
      runText([['35,786 km', C.text], ['·', C.muted], ['23:56', C.star, F.SN(28)]], x + sd * 100, y - 16, F.UI(28, 700), 'start');
      const v = fade(t, cue('e2', 1), 0.4);
      if (v > 0) grp(v, () => { const u = [-Math.sin(a), -Math.cos(a)]; arrow(q[0], q[1], q[0] + u[0] * 24, q[1] + u[1] * 24, C.c, 2.5); runText([['moves at 3.07 km/s, only looks still', C.c]], x + sd * 100, y + 24, F.UI(22, 700), 'start'); });
    },
    (x, y) => {
      const gx = x + sd * 40, t = TNOW, sh = ease(t, cue('e3', 1), 1.0), pts = K4.fig8Track(31.5, 0, 0, 96);
      if (sh < 0.97) { ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.2; ctx.beginPath(); pts.forEach((p, i) => { const px = gx + p[1] * 3.2 * (1 - sh), py = y - p[0] * 1.1 * (1 - sh); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.stroke(); ctx.restore(); }
      if (sh > 0.5) grp((sh - 0.5) * 2, () => orbDot(gx, y, C.star, 5));
      const eq = fade(t, cue('e3', 2), 0.4); if (eq > 0) grp(eq, () => line(gx - 32, y + 2, gx + 32, y + 2, C.ink2, 1.6, [4, 3]));
      runText([['Geosynchronous:', C.b], ['sidereal day', C.text]], x + sd * 100, y - 18, F.UI(26, 700), 'start');
      const g = fade(t, cue('e3', 1), 0.4);
      if (g > 0) grp(g, () => runText([['Geostationary:', C.star], ['also circular, zero inclination', C.text]], x + sd * 100, y + 22, F.UI(26, 700), 'start'));
    },
    (x, y) => {
      const gx = x + sd * 40, t = TNOW, R = 18, lim = Math.acos(K4.RE / K4.R_GEO);
      earth(gx, y, R);
      ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(gx, y, R, -lim, lim); ctx.stroke(); ctx.restore();
      const pc = fade(t, cue('e4', 2), 0.4);
      if (pc > 0) grp(pc, () => { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(gx, y, R, -Math.PI / 2 - (Math.PI / 2 - lim), -Math.PI / 2 + (Math.PI / 2 - lim)); ctx.stroke(); ctx.restore(); });
      runText([['42% of the Earth', C.c]], x + sd * 100, y - 18, F.UI(26, 700), 'start');
      const e = fade(t, cue('e4', 1), 0.4), w1 = e > 0 ? runText([['53°', C.text, F.SN(24)], ['·', C.muted], ['22°', C.text, F.SN(24)], ['·', C.muted], ['11°', C.text, F.SN(24)]], x + sd * 100, y + 22, F.UI(24, 700), 'start') : 0;
      if (e > 0 && pc > 0) grp(pc, () => runText([['· beyond 81°: not seen', C.d]], x + sd * (100 + w1 + 12), y + 22, F.UI(24, 700), 'start'));
    }
  ];
}
function sceneE5(t) {
  const a = fade(t, S('e5') + 0.2, 0.6);
  if (t < S('e5')) return;
  grp(a, () => {
    const cx = 640, cy = 306, R = 98, G = globe(cx, cy, R, { lat0: 50, lon0: 35, grid: 0.6 });
    const lim = 90 - Math.acos(K4.RE / K4.R_GEO) / D2R, pl = 0.75 + 0.25 * Math.sin((t - S('e5')) * 4) * fadeOut(t, cue('e5', 1), 0.5);
    G.cap(90, 0, lim, rgba(C.d, 0.6 * pl), C.d, 2.5);
    const gp = mixN(1, 0.3, ease(t, cue('e5', 1), 0.8)); grp(gp, () => G.dot(0, 35, 1, 6, C.star));
    G.parallel(0, rgba(C.ink2, 0.5), 1.2, [3, 4]);
    const dr = ease(t, cue('e5', 2), 1.4);
    if (dr > 0) {
      const f = orbitFace({ fx: cx, fy: cy, k: 1, a: 200, e: 0.43, dir: Math.PI / 2, earth: false, orbit: 0 });
      ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = 2.6; ctx.beginPath();
      for (let j = 0; j <= 120 * dr; j++) { const p = f.ptE(Math.PI + 2 * Math.PI * j / 120); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
      ctx.stroke(); ctx.restore();
      if (dr > 0.98) { const Mm = Math.PI * 0.6 + 2 * Math.PI * (t - cue('e5', 2) - 1.4) / 7; const p = f.pt(Mm); sat(p[0], p[1], 1); }
    }
  });
  nextUp(t, cue('e5', 1) - 0.4, 'NEXT TOPIC', 'Highly elliptical orbits', 492);
}

/* ------------------------------------------------------------------ the video */
window.VIDEO = makeVideo({
  init: () => {
    setup();
    TAGS.push([S('a1') + 0.5, S('T1'), ['distances to scale', 'view from above the North Pole']]);
    TAGS.push([S('c1'), S('c5'), ['distances to scale']]);
    TAGS.push([S('d1'), S('T4'), ['distances to scale', 'view from above the North Pole']]);
    TAGS.push([S('e5') + 0.4, DUR, ['not to scale']]);
  },
  scenes: (t) => {
    TNOW = t;
    topicTitle(t, S('S0'), E('s1'), 'CHAPTER 4 · TOPIC 2 · SUMMARY', 'Geosynchronous and geostationary', 'How do you make a satellite stand still in the sky?');
    sceneA(t);
    sceneB(t); panelsB(t);
    sceneC(t); sceneC5(t);
    sceneD(t);
    takeaways(t, S('e1'), S('e5') + 0.3, takeawayItems(), [S('e2'), S('e3'), S('e4')]);
    sceneE5(t);
  }
});
