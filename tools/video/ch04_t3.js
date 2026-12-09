/* Apollo chapter 4, topic 3 summary video: "Highly elliptical orbits", in English and Hebrew. Storyboard: videos/plan.md, ch04_t3.
   Narration rows and cue words: tools/video/ch04_t3_script.py. Timeline: courses/apollo/chapters/04-orbit-types/videos/t3/timeline.<lang>.json.
   Every on-screen string is written in English and goes through T() (the kit's label helpers apply it themselves); its Hebrew
   is in the DICT block below. Loaded after core.js, ch01_kit.js, the chapter's sims/00-land.js and ch04_kit.js. Every frame is a pure function of t.
   Layout: the diagrams, maps and graphs are never mirrored (the face-on orbit keeps the Earth at the right focus and the apogee at the left,
   as sim t3-dwell; the plane view of section D keeps north up, as sim t3-critical); the readout column of every section stands at the
   reading-order end, and the pictures move over to leave it room (positions set in setup(), since X() needs HE). */
'use strict';
Object.assign(DICT, {
  'CHAPTER 4 · TOPIC 3 · SUMMARY': 'פרק 4 · נושא 3 · סיכום', 'Highly elliptical orbits': 'מסלולים אליפטיים גבוהים',
  'How do you serve the far north?': 'איך משרתים את הצפון הרחוק?', 'linger': 'להתעכב', 'equal areas in equal times': 'שטחים שווים בזמנים שווים',
  'fast': 'מהיר', 'slow': 'איטי', 'period': 'זמן מחזור', 'eccentricity': 'אקסצנטריות', 'far half': 'החצי הרחוק', 'near half': 'החצי הקרוב',
  'same length': 'אותו אורך', 'in the far half': 'בחצי הרחוק', 'almost 9 h': 'כמעט 9 שעות', 'perigee': 'פריגיאה', 'apogee': 'אפוגיאה',
  'dwell time': 'זמן שהייה', 'highly elliptical orbit': 'מסלול אליפטי גבוה', 'Molniya orbit': 'מסלול מולניה', 'inclination': 'נטייה',
  'apogee over the north': 'אפוגיאה מעל הצפון', '= half a sidereal day': '= חצי יממה כוכבית', 'laps': 'הקפות',
  'turns of the Earth': 'סיבובים של כדור הארץ', 'the track repeats every day': 'העקבה חוזרת בכל יום', '500 to 1,000 km': '500 עד 1,000 ק״מ',
  'about 39,700 km': 'כ-39,700 ק״מ', 'GEO · 35,786 km': 'GEO · 35,786 ק״מ', '63° N': '63° צפון', 'Siberia': 'סיביר',
  'northern Canada': 'צפון קנדה', 'station': 'תחנה', 'three satellites': 'שלושה לוויינים', 'antennas that follow': 'אנטנות שעוקבות',
  'communications': 'תקשורת', 'television broadcasts': 'שידורי טלוויזיה', 'weather · the Arctic': 'מזג אוויר · האזור הארקטי',
  'altitude': 'גובה', 'shape': 'צורה', 'chosen by the designer': 'בחירת המתכנן', 'exaggerated': 'מוגזם', 'turn rate': 'קצב הסיבוב',
  '63° a year': '63° בשנה', '0° a year': '0° בשנה', 'since launch': 'מאז השיגור', 'over the equator': 'מעל קו המשווה',
  'the satellite lingers over the south': 'הלוויין מתעכב מעל הדרום', 'critical inclination · 63.4°': 'הנטייה הקריטית · 63.4°',
  'tracking antenna': 'אנטנה עוקבת', 'the distance changes': 'המרחק משתנה', 'radiation belts · 4 a day': 'חגורות הקרינה · 4 ביממה',
  'Tundra orbit': 'מסלול טונדרה', 'in the northern loop': 'בלולאה הצפונית', "QZSS · Japan's regional navigation system": 'QZSS · מערכת הניווט האזורית של יפן',
  'about 43°': 'כ-43°', 'Tokyo': 'טוקיו', 'almost at zenith · about 8 h': 'כמעט בזנית · כ-8 שעות',
  'Polar and sun-synchronous orbits': 'מסלול קוטבי ומסלול הליוסינכרוני', 'Slow when far away:': 'נע לאט כשהוא רחוק:',
  'most of the time near apogee': 'רוב הזמן ליד האפוגיאה', 'Molniya orbit:': 'מסלול מולניה:', 'lingers but does not stand: three satellites': 'מתעכב אבל לא עומד: שלושה לוויינים',
  'Critical inclination': 'הנטייה הקריטית', 'the ellipse does not turn': 'האליפסה לא מסתובבת', 'Tundra · QZSS:': 'טונדרה · QZSS:',
  'the same idea, a one-day period': 'אותו רעיון, זמן מחזור של יממה', 'half-hour dots': 'נקודה כל חצי שעה', 'THE PRICE': 'המחיר', 'about 16 h': 'כ-16 שעות', 'about 8 h': 'כ-8 שעות', 'what the camera sees': 'מה המצלמה רואה'
});

const ease = (t, t0, d) => eio3(lin(t, t0, d));
const A_M = K4.A_MOL, E_M = K4.E_MOL, I_M = K4.I_MOL, TAU = 2 * Math.PI;
const KF = 0.0075;                                          // the face-on view (A, B): px per km; the Earth 48 px, the 12-hour circle 199 px
const KP = 260 / (A_M * (1 + E_M));                         // the plane view (D): the apogee 260 px from the Earth's centre
const HR = K4.T_SID / 24;                                   // one hour of the sidereal clock: the Molniya track repeats after 24 of them
const TAU0 = -0.34 * K4.T_SID, DTK = K4.T_SID / 576;        // section C: the drawn track starts 8 h before the Siberian apogee
let COL, FX, FY, GX, GY, MB, COLC, RL, PVX, PVY, COLD, TRK = null, TUN = null, QZ = null;
function setup() {
  COL = X(1080); FX = HE ? 840 : 690; FY = 330; GX = HE ? 720 : 560; GY = 440;
  MB = { x: HE ? 340 : 30, y: 70, w: 910, h: 455 }; COLC = X(1110); RL = HE ? 96 : 1046;
  PVX = HE ? 800 : 480; PVY = 318; COLD = X(1070);
  TRK = K4.track(K4.MOLNIYA, TAU0, TAU0 + K4.T_SID, 576);
  TUN = K4.fig8Track(K4.TUNDRA.inc, K4.TUNDRA.ecc, K4.TUNDRA.lon, 288); QZ = K4.fig8Track(K4.QZSS.inc, K4.QZSS.ecc, K4.QZSS.lon, 288);
}
const sdir = () => (HE ? -1 : 1);
function eAt(Mm, e) { let E = K4.kepler(Mm, e); if (Mm > Math.PI && E < 0) E += TAU; return E; }   // E on the same turn as Mm (0 .. 2π)
function pencil(x, y, s, col) {                             // a small pencil, its tip at (x, y)
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.75); ctx.scale(s, s);
  ctx.fillStyle = col || C.star; ctx.fillRect(6, -4, 26, 8); ctx.fillStyle = C.d; ctx.fillRect(32, -4, 5, 8);
  ctx.fillStyle = '#e8d2a8'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(6, -4); ctx.lineTo(6, 4); ctx.closePath(); ctx.fill(); ctx.restore();
}
function stationMark(x, y, col) { tri([x, y - 10], [x - 8, y + 5], [x + 8, y + 5], col || C.you, C.sky, 1.6); }

/* ------------------------------------------------------------------ section A, a1: the globe, the Arctic, the point that cannot sit there */
function sceneA1(t) {
  const a = Math.min(fade(t, S('a1'), 0.6), fadeOut(t, S('a2') + 0.1, 0.5));
  if (a <= 0) return;
  grp(a, () => {
    const cx = 640, cy = 316, R = 150, lon = 40, G = globe(cx, cy, R, { lat0: 35, lon0: lon, grid: 0.6 });
    G.cap(90, 0, 90 - 81.3, rgba(C.d, 0.5), C.d, 2);       // beyond 81.3° N no geostationary satellite is seen (the end of topic 2)
    G.parallel(0, rgba(C.ink2, 0.55), 1.2, [3, 4]);
    const q = G.P(0, lon, 1); orbDot(q.x, q.y, C.star, 6); tagPad('GEO', q.x, q.y + 28, C.star, F.UI(17, 800));
    // «הצפון»: a ghost of the point tries to climb to the north and slides back
    const c0 = cue('a1', 0), up = ease(t, c0, 0.8), back = ease(t, c0 + 1.2, 0.8), la = 78 * up * (1 - back);
    const gh = window01(t, c0, c0 + 2.2, 0.2, 0.3);
    if (gh > 0) grp(gh, () => {
      const pts = []; for (let k = 0; k <= 20; k++) pts.push([la * k / 20, lon]);
      G.path(pts, rgba(C.star, 0.6), 2, { dash: [4, 4] });
      const g = G.P(la, lon, 1); dot(g.x, g.y, 7, rgba(C.star, 0.55)); circle(g.x, g.y, 7, rgba(C.starHot, 0.7), 1.4);
    });
    const cr = window01(t, c0 + 0.75, c0 + 2.6, 0.2, 0.5);
    if (cr > 0) grp(cr, () => { const n = G.P(80, lon, 1); crossMark(n.x + 26, n.y - 6, 1.3, C.d); });
    // «להתעכב»: a clock over the north, the word
    const ln = fade(t, cue('a1', 1), 0.45);
    if (ln > 0) grp(ln, () => {
      const n = G.P(90, 0, 1), y = n.y, r = 17, h = 2 * Math.PI * (t - cue('a1', 1)) / 4;
      dot(cx, y, r + 3, hx(C.panel, 'ee')); circle(cx, y, r, C.e, 2.4);
      line(cx, y, cx + 12 * Math.sin(h), y - 12 * Math.cos(h), C.e, 2.4); line(cx, y, cx, y - 8, C.e, 2.4);
      text(T('linger'), cx, 104, C.e, F.DISP(64));
    });
  });
}

/* ------------------------------------------------------------------ sections A-B: the orbit face-on (a2-b3) */
function eccF(t) { let e = 0.5; e = mixN(e, 0, ease(t, cue('a3', 0), 0.9)); return mixN(e, E_M, ease(t, cue('a4', 0) + 0.15, 2.4)); }
const MJ = (j) => TAU * (j + 0.5) / 24;
function dotE(j, e, t) { const m = MJ(j); return mixN(m, eAt(m, e), ease(t, cue('a4', 1), 1.8)); }   // E uniform while stretched, then Kepler («נודדות»)
function dropT(j) { const d = Math.min(2.4, cue('a3', 2) - cue('a3', 1) - 0.3); return cue('a3', 1) + d * (j < 24 ? MJ(j) / TAU : 1); }   // the lap of a3 drops dot j
function arcE(f, E0, E1, col, w) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); for (let j = 0; j <= 60; j++) { const p = f.ptE(E0 + (E1 - E0) * j / 60); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); ctx.restore(); }
function sceneFace(t) {
  const a = Math.min(fade(t, S('a2'), 0.6), fadeOut(t, S('b4') + 0.1, 0.5));
  if (a <= 0) return;
  const e = eccF(t), bk = A_M * Math.sqrt(1 - e * e) * KF, ak = A_M * KF;
  grp(a, () => {
    const secA = window01(t, cue('a2', 0), S('a3') + 0.3, 0.5, 0.5);
    const sectors = secA > 0 ? [{ M0: -0.42, M1: 0.42, col: rgba(C.star, 0.35 * secA) }, { M0: Math.PI - 0.42, M1: Math.PI + 0.42, col: rgba(C.star, 0.35 * secA) }] : [];
    const xa = fade(t, S('b4') - 0.2, 0.4);                  // the extras leave first when the globe takes over
    const f = orbitFace({ fx: FX, fy: FY, k: KF, a: A_M, e: e, dir: Math.PI, sectors: sectors, halves: fade(t, cue('a3', 2), 0.5) * (1 - xa), earthR: RE * KF });
    const cc = f.centre;
    if (secA > 0) grp(secA, () => text(T('equal areas in equal times'), cc[0], FY - bk - 40, C.star, F.UI(24, 700)));
    // the satellite of a2 (perigee at «מהיר», apogee at «איטי»), and the one lap of a3 that leaves the dots
    const sA = window01(t, S('a2') + 0.3, cue('a3', 0) + 0.3, 0.4, 0.4);
    if (sA > 0) { const P = 2 * (cue('a2', 2) - cue('a2', 1)), p = f.pt(TAU * (t - cue('a2', 1)) / P); grp(sA, () => sat(p[0], p[1], 1)); }
    const d0 = cue('a3', 1), dD = dropT(24) - d0, sL = window01(t, d0 - 0.2, d0 + dD + 0.4, 0.2, 0.4);
    if (sL > 0) { const p = f.pt(TAU * clamp((t - d0) / dD)); grp(sL, () => sat(p[0], p[1], 1)); }
    const ch1 = window01(t, cue('a2', 1), S('a3') + 0.2, 0.3, 0.4), ch2 = window01(t, cue('a2', 2), S('a3') + 0.3, 0.3, 0.4);
    if (ch1 > 0) grp(ch1, () => chip(T('fast'), f.peri[0] + 66, FY + 62, C.c));
    if (ch2 > 0) grp(ch2, () => chip(T('slow'), f.apo[0] - 56, FY - 70, C.d));
    // b1: the two halves flash, one after the other
    const h1 = window01(t, cue('b1', 0), cue('b1', 0) + 1.0, 0.2, 0.5), h2 = window01(t, cue('b1', 0) + 0.7, cue('b1', 0) + 1.7, 0.2, 0.5);
    if (h1 > 0) grp(h1, () => arcE(f, Math.PI / 2, 3 * Math.PI / 2, C.starHot, 5));
    if (h2 > 0) grp(h2, () => arcE(f, -Math.PI / 2, Math.PI / 2, C.starHot, 5));
    const sl = window01(t, cue('b1', 0) + 0.3, S('b2') + 0.4, 0.4, 0.4);
    if (sl > 0) tagPad('same length', cc[0], FY - bk - 36, C.starHot, F.UI(20, 700), 'center', sl);
    // the 24 half-hour dots
    const glow = window01(t, cue('b3', 2), S('b4'), 0.5, 0.4), pulse = 0.75 + 0.25 * Math.sin(6 * (t - cue('b3', 2)));
    let far = 0;
    for (let j = 0; j < 24; j++) {
      const td = dropT(j); if (t < td) continue;
      const E = dotE(j, e, t), p = f.ptE(E), isFar = Math.cos(E) < 0; if (isFar) far++;
      if (glow > 0 && Math.cos(E) < -0.55) grp(glow * pulse, () => { const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 13); g.addColorStop(0, rgba(C.starHot, 0.6)); g.addColorStop(1, rgba(C.starHot, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], 13, 0, TAU); ctx.fill(); });
      dot(p[0], p[1], 4.2 * (0.5 + 0.5 * eo3(lin(t, td, 0.25))), C.e);
    }
    // b3: a bracket around the crowd near the apogee
    const br = fade(t, cue('b3', 2) + 0.2, 0.5) * (1 - xa);
    if (br > 0) grp(br, () => {
      ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = 2.4; ctx.beginPath();
      const off = (E) => { const p = f.ptE(E), dx = p[0] - cc[0], dy = p[1] - cc[1], L = Math.hypot(dx, dy) || 1; return [p[0] + dx / L * 20, p[1] + dy / L * 20]; };
      for (let j = 0; j <= 40; j++) { const q = off(Math.PI - 1.15 + 2.3 * j / 40); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
      ctx.stroke(); ctx.restore();
      [Math.PI - 1.15, Math.PI + 1.15].forEach((E) => { const p = f.ptE(E), q = off(E); line(p[0] + (q[0] - p[0]) * 0.4, p[1] + (q[1] - p[1]) * 0.4, q[0], q[1], C.e, 2.4); });
    });
    // the counters and the names of the halves
    const cn = fade(t, cue('a3', 2), 0.4) * (1 - xa);
    if (cn > 0) grp(cn, () => {
      const big = ease(t, cue('a4', 2), 0.5), six = pop(t, cue('a4', 3), 0.45);
      text(String(far), cc[0] - 96, FY - 64, big > 0 ? C.e : C.ink2, F.SN(Math.round(38 + 18 * big)));
      ctx.save(); const s6 = six.on ? six.s : 1; ctx.translate(cc[0] + 66, FY - 68); ctx.scale(s6, s6);
      text(String(24 - far), 0, 0, six.on ? C.text : C.ink2, F.SN(38)); ctx.restore();
      const hl = mixN(0.6, 1, fade(t, cue('a4', 1), 0.5)), ly = FY + bk + 34;
      grp(hl, () => { text(T('far half'), cc[0] - ak * 0.5, ly, C.ink2, F.UI(19, 700)); text(T('near half'), cc[0] + ak * 0.5, ly, C.ink2, F.UI(19, 700)); });
    });
    // b1: the 12-hour bar under the picture
    const tb = fade(t, cue('b1', 1), 0.4) * (1 - xa);
    if (tb > 0) grp(tb, () => halfBar(t, cc[0] - 180, 532, 360, 24));
    // b2: perigee, apogee and the two velocity arrows, to scale with each other (9.96 and 1.51 km/s)
    const pe = fade(t, cue('b2', 0), 0.35) * (1 - xa), ap = fade(t, cue('b2', 2), 0.35) * (1 - xa), sc = 13.2;
    if (pe > 0) grp(pe, () => { dot(f.peri[0], f.peri[1], 6, C.star); tagPad('perigee', f.peri[0] + 10, FY - 30, C.star, F.UI(19, 700), 'left'); });
    if (ap > 0) grp(ap, () => { dot(f.apo[0], f.apo[1], 6, C.star); tagPad('apogee', f.apo[0] - 10, FY + 30, C.star, F.UI(19, 700), 'right'); });
    const v1 = smooth(t, cue('b2', 1), 0.6) * (1 - xa), v2 = smooth(t, cue('b2', 3), 0.5) * (1 - xa);
    if (v1 > 0) { arrowP(f.peri[0], FY, f.peri[0], FY + 9.96 * sc, v1, C.c, 3.5); grp(v1, () => tagPad(unitStr('10', 'km/s'), f.peri[0] + 14, FY + 96, C.c, F.UI(19, 800), 'left')); }
    if (v2 > 0) { arrowP(f.apo[0], FY, f.apo[0], FY - 1.51 * sc, v2, C.c, 3.5); grp(v2, () => tagPad(unitStr('1.5', 'km/s'), f.apo[0] - 14, FY - 30, C.c, F.UI(19, 800), 'right')); }
  });
}
function halfBar(t, x, y, w, h) {                           // 12 hours: the far half 8:47 (C.e), the near half 3:11
  const fr = 8.79 / 11.97, p1 = ease(t, cue('b1', 1), 1.0), p2 = ease(t, cue('b1', 1) + 0.9, 0.5);
  ctx.save(); ctx.fillStyle = rgba(C.panel3, 0.9); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = C.e; ctx.fillRect(x, y, w * fr * p1, h); ctx.fillStyle = C.muted; ctx.fillRect(x + w * fr, y, w * (1 - fr) * p2, h);
  ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h); ctx.restore();
  if (p1 > 0.6) text('8:47', x + w * fr / 2, y + h / 2 + 1, C.sky, F.SN(17));
  if (p2 > 0.6) text('3:11', x + w * fr + w * (1 - fr) / 2, y + h / 2 + 1, C.sky, F.SN(17));
  text('0', x, y + h + 14, C.muted, F.SN(13)); text(unitStr('12', 'h'), x + w, y + h + 14, C.muted, F.SN(13));
}
function columnFace(t, e) {
  const pr = Math.min(fade(t, cue('a3', 0) + 0.2, 0.45), fadeOut(t, S('T2'), 0.5));
  if (pr > 0) grp(pr, () => readout(T('period'), unitStr('11:58', 'h'), COL, 130, t > cue('b5', 0) ? C.star : C.text, 250));
  const ec = window01(t, cue('a4', 0), S('b4') + 0.3, 0.4, 0.45);
  if (ec > 0) grp(ec, () => readout(T('eccentricity'), e.toFixed(3), COL, 240, C.e, 250));
  const fh = window01(t, cue('b1', 1) + 0.3, S('b3') + 0.3, 0.4, 0.4);
  if (fh > 0) grp(fh, () => readout(T('in the far half'), T('almost 9 h'), COL, 350, C.e, 250));
  const dw = window01(t, cue('b3', 0), S('b4') + 0.3, 0.45, 0.45);
  if (dw > 0) grp(dw, () => text(T('dwell time'), COL, 354, C.text, F.DISP(64)));
  const he = window01(t, cue('b3', 1), S('b4') + 0.3, 0.4, 0.45);
  if (he > 0) grp(he, () => { text(T('highly elliptical orbit'), COL, 424, C.e, F.UI(22, 700)); chip('HEO', COL, 466, C.e); });
}

/* ------------------------------------------------------------------ section B, b4-b5: the ellipse around a globe, tilted and turned */
function camB(t) { return ease(t, S('b4') + 0.2, 1.3); }
function rotB(t) { return clamp((t - cue('b5', 1)) / (E('b5') - cue('b5', 1) - 0.25)); }   // b5: the Earth's one turn (fraction)
function orbitPts(G, lon0, inc, argp, n) {                  // the Molniya ellipse in space: [lat, lon, rho], node fixed on screen (lon0 + 90)
  const pts = [], node = lon0 + 90, ci = Math.cos(inc * D2R), si = Math.sin(inc * D2R);
  for (let j = 0; j <= n; j++) {
    const E = TAU * j / n, r = A_M * (1 - E_M * Math.cos(E)), u = argp * D2R + K4.trueAnom(E, E_M);
    pts.push([Math.asin(clamp(si * Math.sin(u), -1, 1)) / D2R, node + Math.atan2(ci * Math.sin(u), Math.cos(u)) / D2R, r / RE]);
  }
  return pts;
}
function posB(lon0, inc, argp, Mm) {
  const E = K4.kepler(Mm, E_M), r = A_M * (1 - E_M * Math.cos(E)), u = argp * D2R + K4.trueAnom(E, E_M), node = lon0 + 90;
  return [Math.asin(clamp(Math.sin(inc * D2R) * Math.sin(u), -1, 1)) / D2R, node + Math.atan2(Math.cos(inc * D2R) * Math.sin(u), Math.cos(u)) / D2R, r / RE];
}
function sceneB4(t) {
  const a = Math.min(fade(t, S('b4') - 0.1, 0.5), fadeOut(t, S('T2'), 0.5));
  if (a <= 0) return;
  const u = camB(t), lat0 = mixN(90, 30, u), cx = mixN(FX, GX, u), cy = mixN(FY, GY, u), R = RE * KF;
  const inc = I_M * ease(t, cue('b4', 1), 1.2), argp = 360 - 90 * ease(t, cue('b4', 2), 1.6), rf = rotB(t), lon0 = -90 - 360 * rf;
  grp(a, () => {
    const G = globe(cx, cy, R, { lat0: lat0, lon0: lon0, grid: 0.6 });
    // b5: the ground track (Earth-fixed: the topic's Molniya orbit, apogee over Siberia at the start), drawn as the Earth turns
    const tr = fade(t, cue('b5', 2), 0.5);
    if (tr > 0 && rf > 0) grp(tr, () => G.path(K4.track(K4.MOLNIYA, 0, rf * K4.T_SID, Math.max(4, Math.round(240 * rf))), C.e, 2.2));
    G.path(orbitPts(G, lon0, inc, argp, 160), C.e, 2.4, { vary: true, back: rgba(C.e, 0.28) });
    // b5: the satellite, two laps for one turn
    const sa = window01(t, cue('b5', 1) - 0.3, S('T2') + 0.2, 0.3, 0.3);
    if (sa > 0) { const q = posB(lon0, inc, argp, Math.PI + 4 * Math.PI * rf), p = G.P(q[0], q[1], q[2]); if (!p.hid) grp(sa, () => sat(p.x, p.y, 1)); }
    const nl = fade(t, cue('b4', 3), 0.45);
    if (nl > 0) grp(nl, () => {
      const pa = G.P(...posB(lon0, inc, argp, Math.PI)), pp = G.P(...posB(lon0, inc, argp, 0));
      dot(pa.x, pa.y, 5.5, C.star); tagPad('apogee over the north', pa.x + 18, pa.y + 4, C.star, F.UI(20, 700), 'left');
      dot(pp.x, pp.y, 4.5, C.star); tagPad('perigee', pp.x + 16, pp.y + 10, C.ink2, F.UI(17, 700), 'left');
    });
    const ch = fade(t, cue('b5', 2) + 0.2, 0.45);
    if (ch > 0) grp(ch, () => iconChip('the track repeats every day', cx, 556, C.e, (x, y) => circle(x, y, 9, C.e, 2.4), { stroke: C.e, font: F.UI(20, 700) }));
  });
  columnB4(t, inc, rf);
}
function columnB4(t, inc, rf) {
  const out = fadeOut(t, S('T2'), 0.5);
  const tl = Math.min(fade(t, cue('b4', 0), 0.45), out);
  if (tl > 0) grp(tl, () => text(T('Molniya orbit'), COL, 248, C.e, F.DISP(60)));
  const ri = Math.min(fade(t, cue('b4', 1), 0.4), out);
  if (ri > 0) grp(ri, () => readout(T('inclination'), inc.toFixed(1) + '°', COL, 350, inc > 63.3 ? C.star : C.text, 250));
  const hs = Math.min(fade(t, cue('b5', 0), 0.4), out);
  if (hs > 0) grp(hs, () => text(T('= half a sidereal day'), COL, 194, C.star, F.UI(21, 700)));
  const cn = Math.min(fade(t, cue('b5', 1), 0.4), out);
  if (cn > 0) grp(cn, () => {
    const laps = Math.min(2, Math.floor(2 * rf + 1e-6)), turns = rf >= 1 ? 1 : 0, sd = sdir();
    readout(T('laps'), String(laps), COL - sd * 80, 470, C.e, 150); readout(T('turns of the Earth'), String(turns), COL + sd * 80, 470, C.a, 150);
  });
}

/* ------------------------------------------------------------------ section C: the altitude strip, the track on the map, three shifts, the uses */
function mapC(t, o) { return worldMap(MB.x, MB.y, MB.w, MB.h, o || { grid: 1 }); }
function tauC(t) { const t0 = cue('c2', 0), t1 = cue('c2', 3), r = 0.76 * K4.T_SID / (t1 - t0); return clamp(-0.26 * K4.T_SID + (t - t0) * r, TAU0, TAU0 + K4.T_SID); }
function trackUpTo(M, tau, col, w) {
  const n = clamp((tau - TAU0) / DTK, 0, 576), k = Math.floor(n), pts = TRK.slice(0, k + 1);
  if (n > k) pts.push(K4.sub(K4.MOLNIYA, tau));
  M.track(pts, col, w);
}
function halfHourDots(M, t0, t1, col) { for (let j = Math.ceil(t0 / (HR / 2)); j * HR / 2 <= t1; j++) { const p = K4.sub(K4.MOLNIYA, j * HR / 2); M.dot(p[0], p[1], 2.8, col); } }
function hC(t) { return Math.max(0, (t - S('c3')) * 8 / (cue('c3', 0) - S('c3'))); }   // c3-c4: the station's clock (hours), 0 when the first satellite enters the hook
const satC = (j, h) => K4.sub(K4.MOLNIYA, (h - 4 - 8 * j) * HR);
const elevSt = (p) => K4.elev(p[2] - K4.RE, K4.central(p[0], p[1], 65, 90));
const SATCOL = () => [C.star, C.a, C.c];
function sceneC(t) {
  const a = Math.min(fade(t, S('T2') + 0.2, 0.5), fadeOut(t, S('T3'), 0.5));
  if (a <= 0) return;
  grp(a, () => {
    const M = mapC(t);
    // c1: the perigee over the south, the apogee over Siberia
    const pe = window01(t, cue('c1', 0), S('c2') + 0.3, 0.4, 0.4), ap = window01(t, cue('c1', 1), S('c2') + 0.3, 0.4, 0.4);
    if (pe > 0) grp(pe, () => { const p = K4.sub(K4.MOLNIYA, -K4.T_SID / 4), q = M.xy(p[0], p[1]); orbDot(q[0], q[1], C.star, 5); tagPad('perigee', q[0], q[1] - 24, C.star, F.UI(18, 700)); });
    if (ap > 0) grp(ap, () => { const q = M.xy(I_M, 90); circle(q[0], q[1], 9, C.e, 2.5); tagPad('apogee', q[0], q[1] - 26, C.e, F.UI(18, 700)); });
    // c2: the track draws with the satellite, a dot every half hour
    const tau = tauC(t), on = t > S('c2') - 0.05;
    const hook = fade(t, S('c4'), 0.5);                      // c4: the Siberian hook stays lit
    if (hook > 0) grp(hook, () => M.track(K4.track(K4.MOLNIYA, -4 * HR, 4 * HR, 48), rgba(C.e, 0.45), 9));
    if (on) { trackUpTo(M, tau, C.e, 2.2); halfHourDots(M, TAU0, tau, hx(C.text, 'cc')); }
    const sv = window01(t, S('c2'), S('c3') + 0.3, 0.2, 0.4);
    if (on && sv > 0) { const p = K4.sub(K4.MOLNIYA, tau), q = M.xy(p[0], p[1]); grp(sv, () => sat(q[0], q[1], 1)); }
    const cl = window01(t, cue('c2', 1), cue('c2', 2) + 0.4, 0.3, 0.4);
    if (cl > 0) grp(cl, () => { arrowP(M.X(104), M.Y(8), M.X(104), M.Y(52), smooth(t, cue('c2', 1), 0.6), C.text, 3); });
    const st = fade(t, cue('c2', 2), 0.4);
    if (st > 0) grp(st, () => { M.parallel(63.4, rgba(C.ink2, 0.8), 1.4, [6, 5]); tagPad('63° N', M.X(-160), M.Y(63.4), C.ink2, F.UI(17, 700)); tagPad('Siberia', M.X(90), M.Y(74), C.text, F.UI(17, 700)); });
    const ca = fade(t, cue('c2', 3), 0.4);
    if (ca > 0) tagPad('northern Canada', M.X(-90), M.Y(74), C.text, F.UI(17, 700), 'center', ca);
    // c3: the station, three satellites 8 hours apart, the dish that follows
    const c3 = fade(t, S('c3'), 0.4);
    if (c3 > 0) grp(c3, () => {
      const s = M.xy(65, 90); stationMark(s[0] + 0, s[1] + 22); tagPad('station', s[0] + 54, s[1] + 26, C.you, F.UI(16, 700));
      const h = hC(t), n3 = fade(t, cue('c3', 1), 0.4), cols = SATCOL();
      for (let j = 0; j < 3; j++) {
        const al = j === 0 ? 1 : n3; if (al <= 0) continue;
        const p = satC(j, h), q = M.xy(p[0], p[1]);
        grp(al, () => { if (j === 0) sat(q[0], q[1], 1); else orbDot(q[0], q[1], cols[j], 5); });
      }
      const fl = fade(t, cue('c3', 2), 0.4);
      if (fl > 0) { const j = activeSat(t, h), p = satC(j, h), q = M.xy(p[0], p[1]); grp(fl, () => line(s[0], s[1] + 14, q[0], q[1], hx(cols[j], 'cc'), 1.8, [5, 5])); }
      shiftBar(t, MB.x + 60, 540, MB.w - 120, 20);
    });
  });
  columnC(t);
}
function activeSat(t, h) { if (t < cue('c3', 1)) return 0; let b = 0, be = -99; for (let j = 0; j < 3; j++) { const e = elevSt(satC(j, h)); if (e > be) { be = e; b = j; } } return b; }
function shiftBar(t, x, y, w, h) {                          // the station's 24 hours: the first shift (8 h, gold), the gap, then three shifts
  const hc = hC(t), cols = SATCOL(), p3 = ease(t, cue('c3', 1), 1.0), pk = fade(t, cue('c3', 0), 0.4);
  ctx.save(); ctx.fillStyle = rgba(C.panel3, 0.95); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = cols[0]; ctx.fillRect(x, y, w * Math.min(hc, 8) / 24, h);
  if (pk > 0) { ctx.fillStyle = rgba(C.d, 0.6 * pk); ctx.fillRect(x + w / 3, y, w * 2 / 3, h); }
  if (p3 > 0) { ctx.fillStyle = cols[1]; ctx.fillRect(x + w / 3, y, w / 3 * clamp(2 * p3), h); ctx.fillStyle = cols[2]; ctx.fillRect(x + 2 * w / 3, y, w / 3 * clamp(2 * p3 - 1), h); }
  ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h); ctx.restore();
  [0, 8, 16].forEach((hr) => text(String(hr), x + w * hr / 24, y + h + 13, C.muted, F.SN(13))); text(unitStr('24', 'h'), x + w, y + h + 13, C.muted, F.SN(13));
  const l1 = fade(t, cue('c3', 0), 0.4);
  if (l1 > 0) grp(l1, () => text(unitStr('8', 'h'), x + w / 6, y + h / 2 + 1, C.onStar, F.UI(15, 800)));
  if (p3 > 0.5) grp((p3 - 0.5) * 2, () => { text(unitStr('8', 'h'), x + w / 2, y + h / 2 + 1, C.sky, F.UI(15, 800)); text(unitStr('8', 'h'), x + 5 * w / 6, y + h / 2 + 1, C.sky, F.UI(15, 800)); });
  if (hc > 0) { const xm = x + w * (hc % 24) / 24; line(xm, y - 5, xm, y + h + 5, C.text, 2.2); }
}
function columnC(t) {
  // c1: the altitude strip, upright and to scale (0 to 42,000 km)
  const ra = Math.min(fade(t, S('T2') + 0.3, 0.5), fadeOut(t, S('c3'), 0.5));
  if (ra > 0) grp(ra, () => {
    const r = altRuler({ vertical: true, x: RL, y0: 520, y1: 100, maxKm: 42000, k: 0, cx: 0, cy: 0, geo: fade(t, cue('c1', 2), 0.4), labelEvery: 10000, tickEvery: 5000 });
    const lx = RL + 22, pe = fade(t, cue('c1', 0), 0.4), ap = fade(t, cue('c1', 1), 0.4), ge = fade(t, cue('c1', 2), 0.4);
    // the satellite's marker climbs from the perigee to the apogee
    const up = ease(t, cue('c1', 1) - 0.3, 1.2), km = mixN(615, 39767, up);
    if (pe > 0) grp(pe, () => { line(RL - 9, r.Y(500), RL + 9, r.Y(500), C.star, 2); line(RL - 9, r.Y(1000), RL + 9, r.Y(1000), C.star, 2); text(T('perigee'), lx, 470, C.star, F.UI(19, 700), 'left'); text(T('500 to 1,000 km'), lx, 494, C.star, F.UI(17, 700), 'left'); orbDot(RL, r.Y(km), C.e, 5.5); });
    if (ap > 0) grp(ap, () => { line(RL - 12, r.Y(39700), RL + 12, r.Y(39700), C.e, 2.6); text(T('apogee'), lx, 104, C.e, F.UI(19, 700), 'left'); text(T('about 39,700 km'), lx, 128, C.e, F.UI(17, 700), 'left'); });
    if (ge > 0) grp(ge, () => text(T('GEO · 35,786 km'), lx, 182, C.b, F.UI(17, 700), 'left'));
  });
  // c3: three shifts and the dish that follows
  const out = fadeOut(t, S('c4'), 0.45);
  const n3 = Math.min(fade(t, cue('c3', 1) + 0.3, 0.4), out);
  if (n3 > 0) grp(n3, () => {
    const cols = SATCOL();
    text(T('three satellites'), COLC, 150, C.text, F.UI(22, 700));
    runText([['8', cols[0], F.SN(40)], ['+', C.muted], ['8', cols[1], F.SN(40)], ['+', C.muted], ['8', cols[2], F.SN(40)]], COLC, 204, F.SN(34), 'center');
  });
  const da = Math.min(fade(t, cue('c3', 2), 0.4), out);
  if (da > 0) grp(da, () => {
    const h = hC(t), j = activeSat(t, h), el = Math.max(5, elevSt(satC(j, h))), x0 = COLC - 140;
    card(x0, 270, 280, 210, null, 'e8');
    line(x0 + 24, 436, x0 + 256, 436, C.muted, 1.5);
    const dx = COLC - 44, dy = 436, s = 1.3, ang = -el * D2R; dishIcon(dx, dy, ang, s);
    const hx0 = dx, hy0 = dy - 16 * s, L = 120; line(hx0, hy0, hx0 + L * Math.cos(ang), hy0 + L * Math.sin(ang), hx(SATCOL()[j], 'aa'), 1.6, [5, 5]);
    orbDot(hx0 + (L + 10) * Math.cos(ang), hy0 + (L + 10) * Math.sin(ang), SATCOL()[j], 5.5);
    text(T('antennas that follow'), COLC, 460, C.ink2, F.UI(18, 700));
  });
  // c4: the uses, in reading order
  const us = [[cue('c4', 0), 'communications', (x, y) => dishIcon(x - 4, y + 12, -0.8, 0.55)], [cue('c4', 1), 'television broadcasts', (x, y) => tvIcon(x, y, 0.62, 1)],
    [cue('c4', 2), 'weather · the Arctic', (x, y) => { const G = globe(x, y, 13, { lat0: 90, lon0: 0, grid: 0 }); G.cap(90, 0, 24, rgba(C.c, 0.75), C.c, 1.4); }]];
  us.forEach(([t0, s, ic], i) => { const p = pop(t, t0, 0.4), y = 190 + 86 * i; if (p.on) popAt(p, COLC, y, () => grp(fadeOut(t, S('T3'), 0.5), () => iconChip(s, COLC, y, C.text, ic, { stroke: i === 2 ? C.c : null, iconW: 34, font: F.UI(20, 700) }))); });
}

/* ------------------------------------------------------------------ section D: the critical inclination */
function sceneD1(t) {
  const a = Math.min(fade(t, S('T3') + 0.4, 0.4), fadeOut(t, S('d2'), 0.45));
  if (a <= 0) return;
  grp(a, () => {
    const p1 = pop(t, S('d1') + 0.25, 0.4), p2 = pop(t, S('d1') + 0.8, 0.4), p3 = pop(t, cue('d1', 0), 0.45), pc = fade(t, S('d1') + 1.7, 0.4);
    const x1 = X(250), x2 = X(560), x3 = X(910), y = 290;
    popAt(p1, x1, y, () => { readout(T('altitude'), unitStr('39,700', 'km'), x1, y, C.text, 250); if (pc > 0) grp(pc, () => pencil(x1 + 104, y - 40, 0.8)); });
    popAt(p2, x2, y, () => {
      card(x2 - 125, y - 47, 250, 94, null, 'e0'); text(T('shape'), x2, y - 22, C.muted, F.SMALL);
      ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(x2 - 40, y + 16, 34, 18, 0, 0, TAU); ctx.stroke(); ctx.restore(); earth(x2 - 40 + 25, y + 16, 5);
      text('e = 0.737', x2 + 52, y + 16, C.text, F.SN(24));
      if (pc > 0) grp(pc, () => pencil(x2 + 104, y - 40, 0.8));
    });
    if (pc > 0) grp(pc, () => text(T('chosen by the designer'), (x1 + x2) / 2, y + 82, C.muted, F.UI(19, 700)));
    popAt(p3, x3, y, () => { ctx.save(); ctx.translate(x3, y); ctx.scale(1.35, 1.35); ctx.translate(-x3, -y); readout(T('inclination'), '63.4°', x3, y, C.star, 250); ctx.restore(); });
    const q = pop(t, cue('d1', 1), 0.45);
    popAt(q, x3 + sdir() * 220, y, () => qMark(x3 + sdir() * 220, y + 30, 120, C.star));
  });
}
function yearsD(t) {                                         // years since launch: d2 turns slowly, d3 runs to 1.5 and 3, d4 runs on (the ellipse locked)
  let y = 0.2 * lin(t, cue('d2', 1), E('d2') - cue('d2', 1));
  y += 1.3 * lin(t, cue('d3', 0) + 0.3, cue('d3', 1) - cue('d3', 0) - 0.3);
  y += 1.5 * ease(t, cue('d3', 1), cue('d3', 2) - cue('d3', 1));
  y += 0.5 * Math.max(0, t - cue('d4', 0) - 0.6);
  return y;
}
function rotD(t) { const lock = ease(t, cue('d4', 0), 0.8), y = Math.min(yearsD(t), 3.0); return 63 * y * (1 - lock); }   // degrees the apogee has turned (counter-clockwise)
function shapeD(t) { const u1 = ease(t, cue('d4', 2), 0.6), u2 = ease(t, cue('d4', 2) + 1.3, 0.6); return { a: mixN(mixN(A_M, 20500, u1), 15000, u2), e: mixN(mixN(E_M, 0.55, u1), 0.25, u2) }; }
function sceneD(t) {
  const a = Math.min(fade(t, S('d2') - 0.1, 0.5), fadeOut(t, S('T4'), 0.5));
  if (a <= 0) return;
  const rot = rotD(t), sh = shapeD(t), R = RE * KP;
  grp(a, () => {
    const sq = window01(t, cue('d2', 0), cue('d2', 0) + 1.8, 0.4, 0.6);
    const f = planeView({ cx: PVX, cy: PVY, k: KP, a: sh.a, e: sh.e, rot: Math.PI / 2 + rot * D2R, ghost: 0, squash: sq, eqHalf: 300 });
    // the launch-day ghost (dashed, apogee up): drawn over the solid one, so it shows when they meet
    orbitFace({ fx: PVX, fy: PVY, k: KP, a: sh.a, e: sh.e, dir: Math.PI / 2, earth: false, col: rgba(C.text, 0.75), w: 1.4, dash: [5, 6] });
    if (sq > 0) tagPad('exaggerated', PVX + 70, PVY + 48, C.b, F.UI(17, 700), 'left', sq);
    // d2: the slow turn (a curved arrow past the apogee)
    const ca = window01(t, cue('d2', 1), cue('d3', 1), 0.4, 0.5);
    if (ca > 0) grp(ca, () => {                              // an arc just outside the apogee, growing counter-clockwise, with its head
      const r0 = sh.a * (1 + sh.e) * KP + 18, a0 = Math.PI / 2 + rot * D2R + 0.2, a1 = a0 + 0.42 * smooth(t, cue('d2', 1), 0.8);
      ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(PVX, PVY, r0, -a0, -(a1 - 0.06), true); ctx.stroke(); ctx.restore();
      const h0 = [PVX + r0 * Math.cos(a1 - 0.1), PVY - r0 * Math.sin(a1 - 0.1)], h1 = [PVX + r0 * Math.cos(a1), PVY - r0 * Math.sin(a1)];
      if (a1 - a0 > 0.12) arrow(h0[0], h0[1], h1[0], h1[1], C.star, 3.5);
    });
    // the station in the north: served while the apogee is up, pink once it is over the south
    const so = fade(t, cue('d3', 0), 0.4);
    if (so > 0) grp(so, () => {
      const bad = fade(t, cue('d3', 2), 0.4) * (1 - fade(t, cue('d4', 0) + 0.5, 0.4));
      stationMark(PVX, PVY - R - 7, mix(C.you, C.d, bad));
      if (bad > 0) tagPad('the satellite lingers over the south', PVX, PVY - 96, C.d, F.UI(20, 700), 'center', bad);
    });
    const ma = window01(t, cue('d3', 1) - 0.1, cue('d3', 1) + 1.6, 0.3, 0.4);   // at a year and a half the apogee is over the equator
    if (ma > 0) grp(ma, () => { const r = A_M * (1 + E_M) * KP, an = Math.PI / 2 + 63 * 1.5 * D2R, p = [PVX + r * Math.cos(an), PVY - r * Math.sin(an)]; circle(p[0], p[1], 12, C.starHot, 2.5); tagPad('over the equator', p[0] + 6, p[1] - 34, C.starHot, F.UI(18, 700)); });
    const ct = fade(t, cue('d4', 1), 0.45);
    if (ct > 0) grp(ct, () => text(T('critical inclination · 63.4°'), PVX, 500, C.star, F.DISP(58)));
  });
  columnD(t, rot);
}
function columnD(t, rot) {
  const out = fadeOut(t, S('T4'), 0.5), lockI = ease(t, cue('d4', 0), 0.8), inc = mixN(50, 63.4, lockI);
  const r1 = Math.min(fade(t, cue('d3', 0), 0.4), out);
  if (r1 > 0) grp(r1, () => readout(T('inclination'), inc.toFixed(1) + '°', COLD, 130, lockI > 0.99 ? C.star : C.text, 250));
  const r2 = Math.min(fade(t, cue('d3', 0) + 0.5, 0.4), out);
  if (r2 > 0) grp(r2, () => readout(T('turn rate'), T(t > cue('d4', 0) + 0.6 ? '0° a year' : '63° a year'), COLD, 240, t > cue('d4', 0) + 0.6 ? C.star : C.b, 250));
  const r3 = Math.min(fade(t, cue('d3', 0) + 0.3, 0.4), out);
  if (r3 > 0) grp(r3, () => readout(T('since launch'), unitStr(yearsD(t).toFixed(1), 'years'), COLD, 350, C.text, 250));
  const g = Math.min(fade(t, S('d4') + 0.1, 0.45), out);
  if (g > 0) grp(g, () => critGraph(COLD - 130, 418, 260, 108, { inc: inc }));
}

/* ------------------------------------------------------------------ section E: the price; Tundra and QZSS */
function sceneE1(t) {
  const a = Math.min(fade(t, S('e1') - 0.2, 0.3), fadeOut(t, S('e2'), 0.45));
  if (a <= 0) return;
  const w = 350, h = 330, y0 = 112, xs = [0, 1, 2].map((i) => RX(75 + 390 * i, w));
  grp(a, () => {
    kicker(T('THE PRICE'), 640, 80, C.d);
    // 1 · the tracking antenna
    const p1 = pop(t, cue('e1', 0), 0.45), c1 = xs[0] + w / 2;
    popAt(p1, c1, y0 + h / 2, () => {
      card(xs[0], y0, w, h, C.d, 'e6');
      const th = (90 + 52 * Math.sin(TAU * (t - cue('e1', 0)) / 3.4)) * D2R, dx = c1, dy = y0 + 250, s = 1.5, hx0 = dx, hy0 = dy - 16 * s;
      ctx.save(); ctx.strokeStyle = rgba(C.muted, 0.5); ctx.setLineDash([3, 6]); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(hx0, hy0, 160, -Math.PI + 0.6, -0.6); ctx.stroke(); ctx.restore();
      line(xs[0] + 30, dy, xs[0] + w - 30, dy, C.muted, 1.5);
      dishIcon(dx, dy, -th, s); orbDot(hx0 + 160 * Math.cos(th), hy0 - 160 * Math.sin(th), C.star, 5.5);
      text(T('tracking antenna'), c1, y0 + h - 34, C.d, F.UI(22, 700));
    });
    // 2 · the distance that changes
    const p2 = pop(t, cue('e1', 1), 0.45), c2 = xs[1] + w / 2;
    popAt(p2, c2, y0 + h / 2, () => {
      card(xs[1], y0, w, h, C.d, 'e6');
      const k = 0.0042, Mm = Math.PI + TAU * (t - cue('e1', 1)) / 3.2, f = orbitFace({ fx: c2 + 70, fy: y0 + 160, k: k, a: A_M, e: E_M, dir: Math.PI, w: 2, earthR: RE * k }), p = f.pt(Mm);
      const dd = Math.hypot(p[0] - (c2 + 70), p[1] - (y0 + 160)), alt = dd / k - RE;
      const ux = (p[0] - c2 - 70) / dd, uy = (p[1] - y0 - 160) / dd;
      line(c2 + 70 + ux * RE * k, y0 + 160 + uy * RE * k, p[0], p[1], C.d, 2, [5, 4]); sat(p[0], p[1], 1);
      text(unitStr(K4.fmt(Math.max(600, Math.round(alt / 100) * 100)), 'km'), c2, y0 + 44, C.text, F.SN(30));
      text(T('the distance changes'), c2, y0 + h - 34, C.d, F.UI(22, 700));
    });
    // 3 · four crossings of the radiation belts a day (two laps: out and back through the belts each lap)
    const p3 = pop(t, cue('e1', 2), 0.45), c3 = xs[2] + w / 2;
    popAt(p3, c3, y0 + h / 2, () => {
      card(xs[2], y0, w, h, C.d, 'e6');
      const k = 0.0042, fx = c3 + 30, fy = y0 + 160, ring = (r1, r2, al) => { ctx.save(); ctx.fillStyle = rgba(C.d, al); ctx.beginPath(); ctx.arc(fx, fy, r2, 0, TAU); ctx.arc(fx, fy, r1, 0, TAU, true); ctx.fill(); ctx.restore(); };
      ring((RE + 1000) * k, (RE + 6000) * k, 0.3); ring((RE + 13000) * k, (RE + 20000) * k, 0.22);
      const Mm = Math.PI + 4 * Math.PI * clamp((t - cue('e1', 2)) / (E('e1') - cue('e1', 2) - 0.1)), f = orbitFace({ fx: fx, fy: fy, k: k, a: A_M, e: E_M, dir: Math.PI, w: 2, earthR: RE * k, sat: Mm });
      void f;
      const n = [2 * Math.PI - 1.104, 2 * Math.PI + 1.104, 4 * Math.PI - 1.104, 4 * Math.PI + 1.104].filter((m) => Mm >= m).length;
      text(String(n), c3, y0 + 44, n ? C.d : C.muted, F.SN(34));
      text(T('radiation belts · 4 a day'), c3, y0 + h - 34, C.d, F.UI(22, 700));
    });
  });
}
function viewE(t) { const v = ease(t, S('e4'), 1.2); return { lon0: mixN(0, 132, v), lat0: mixN(0, 2, v), scale: mixN(MB.w / 360, 4.6, v) }; }
function sceneE(t) {
  const a = Math.min(fade(t, S('e2') - 0.2, 0.45), fadeOut(t, S('T5'), 0.5));
  if (a <= 0) return;
  grp(a, () => {
    const v = viewE(t), M = mapC(t, { grid: 1, lon0: v.lon0, lat0: v.lat0, scale: v.scale });
    // e2: the two Molniya hooks; Siberia struck out, the Canadian hook kept
    const mo = Math.min(fade(t, S('e2') - 0.2, 0.4), mixN(1, 0.3, fade(t, cue('e2', 1), 0.5)), fadeOut(t, cue('e3', 1), 0.5));
    if (mo > 0) grp(mo, () => { M.track(TRK, C.e, 2); halfHourDots(M, TAU0, TAU0 + K4.T_SID, hx(C.text, '99')); });
    const kc = window01(t, cue('e2', 0) - 0.2, cue('e3', 1) + 0.2, 0.4, 0.5);
    if (kc > 0) grp(kc * (0.75 + 0.25 * Math.sin(5 * (t - cue('e2', 0)))), () => M.track(K4.track(K4.MOLNIYA, 8 * HR, 16 * HR, 48), rgba(C.e, 0.5), 8));   // the hook that is kept, pulsing
    const xs = window01(t, cue('e2', 0), cue('e3', 1) + 0.2, 0.3, 0.5);
    if (xs > 0) grp(xs, () => { const q = M.xy(52, 90); crossMark(q[0], q[1], 3.2, C.d); });
    // e3: the Tundra figure 8 over North America, half-hour dots crowded in the north
    const tu = Math.min(fade(t, cue('e3', 1) - 0.1, 0.3), fadeOut(t, S('e4') + 0.2, 0.5));
    if (tu > 0) grp(tu, () => { fig8Dots(M, TUN, ease(t, cue('e3', 1), 1.6), C.e); fig8Sat(M, K4.TUNDRA, t, cue('e3', 1) + 1.6); });
    const nb = window01(t, cue('e3', 2), S('e4') + 0.3, 0.4, 0.4);
    if (nb > 0) grp(nb, () => dayBar(MB.x + 60, 540, MB.w - 120, 20));
    // e4: QZSS over Japan, Tokyo, the street
    const qz = fade(t, cue('e4', 1) - 0.1, 0.3);
    if (qz > 0) grp(qz, () => { fig8Dots(M, QZ, ease(t, cue('e4', 1), 1.6), C.e); fig8Sat(M, K4.QZSS, t, cue('e4', 1) + 1.6); });
    const tk = fade(t, cue('e4', 2), 0.4);
    if (tk > 0) grp(tk, () => { const q = M.xy(35.7, 139.7); stationMark(q[0], q[1] + 8, C.you); tagPad('Tokyo', q[0] + 44, q[1] + 8, C.you, F.UI(17, 700)); });
    const jc = pop(t, cue('e4', 0), 0.45);
    if (jc.on) popAt(jc, MB.x + MB.w / 2, MB.y + 34, () => iconChip("QZSS · Japan's regional navigation system", MB.x + MB.w / 2, MB.y + 34, C.text, null, { font: F.UI(20, 700) }));
  });
  columnE(t);
}
function fig8Dots(M, pts, up, col) {
  const n = Math.max(2, Math.round(288 * up) + 1);
  M.track(pts.slice(0, n), col, 2.6);
  for (let i = 0; i < n; i += 6) M.dot(pts[i][0], pts[i][1], 2.6, hx(C.text, 'cc'));
}
function fig8Sat(M, P, t, t0) {                           // once the 8 is drawn: a satellite on it, one sidereal day in 7 s (it lingers in the north)
  const a = fade(t, t0, 0.4); if (a <= 0) return;
  const p = K4.sub(K4.fig8Orbit(P.inc, P.ecc, P.lon), (0.62 + (t - t0) / 7) % 1 * K4.T_SID), q = M.xy(p[0], p[1]);
  grp(a, () => sat(q[0], q[1], 1));
}
function dayBar(x, y, w, h) {                               // 24 hours: about 16 h in the northern loop (C.e), 8 h elsewhere
  const fr = 16.1 / 24;
  ctx.save(); ctx.fillStyle = C.e; ctx.fillRect(x, y, w * fr, h); ctx.fillStyle = C.muted; ctx.fillRect(x + w * fr, y, w * (1 - fr), h);
  ctx.strokeStyle = C.line; ctx.strokeRect(x, y, w, h); ctx.restore();
  runText([['about 16 h', C.sky], ['·', C.sky], ['in the northern loop', C.sky]], x + w * fr / 2, y + h / 2 + 1, F.UI(15, 800), 'center');
  text(T('about 8 h'), x + w * fr + w * (1 - fr) / 2, y + h / 2 + 1, C.sky, F.UI(15, 800));
  text('0', x, y + h + 13, C.muted, F.SN(13)); text(unitStr('24', 'h'), x + w, y + h + 13, C.muted, F.SN(13));
}
function columnE(t) {
  const out = fadeOut(t, S('T5'), 0.5);
  const r1 = Math.min(fade(t, cue('e2', 1), 0.4), out);
  if (r1 > 0) grp(r1, () => readout(T('period'), unitStr('23:56', 'h'), COLC, 140, C.star, 250));
  const tl = Math.min(fade(t, cue('e2', 2), 0.45), fadeOut(t, S('e4'), 0.4));
  if (tl > 0) grp(tl, () => text(T('Tundra orbit'), COLC, 262, C.e, F.DISP(60)));
  const r2 = Math.min(fade(t, cue('e3', 0), 0.4), out), qz = fade(t, cue('e4', 1) + 0.3, 0.4);
  if (r2 > 0) grp(r2, () => readout(T('inclination'), qz > 0.5 ? T('about 43°') : '63.4°', COLC, 490, C.text, 250));
  // e4: the street in Tokyo; the line of sight almost straight up
  const st = Math.min(fade(t, cue('e4', 2), 0.45), out);
  if (st > 0) grp(st, () => {
    const s = 190, x0 = COLC - s / 2, y0 = 206; sceneTile('street', x0, y0, s);
    const ov = fade(t, cue('e4', 3), 0.45);
    if (ov > 0) grp(ov, () => {
      const px = x0 + s / 2, py = y0 + s * 0.92 - 40, sx = px + 6, sy = y0 + 18;
      line(px, py, sx, sy + 6, C.star, 2, [5, 4]); orbDot(sx, sy, C.star, 5);
      tagPad('almost at zenith · about 8 h', COLC, y0 + s + 22, C.star, F.UI(17, 700));
    });
  });
}

/* ------------------------------------------------------------------ section F: three things to take away, the next topic */
let TNOW = 0;
function takeawayItems() {
  const sd = sdir();
  return [
    (x, y) => grp(fade(TNOW, S('f2'), 0.4), () => {
      const t = TNOW, k = 0.0015, fx = (HE ? x - 8 - 2 * A_M * k : x + 8) + A_M * (1 + E_M) * k;   // the apogee at the left in both languages
      const f = orbitFace({ fx: fx, fy: y, k: k, a: A_M, e: E_M, dir: Math.PI, w: 1.6, earthR: 6 });
      const g = fade(t, cue('f2', 1), 0.4);
      for (let j = 0; j < 24; j++) { const E = eAt(MJ(j), E_M), p = f.ptE(E); if (g > 0 && Math.cos(E) < -0.55) grp(g, () => dot(p[0], p[1], 4.5, rgba(C.starHot, 0.45))); dot(p[0], p[1], 2.2, C.e); }
      const sm = fade(t, cue('f2', 0), 0.4);                // «לאט»: a satellite on the mini orbit, slow far away, quick near the Earth
      if (sm > 0) { const q = f.pt(Math.PI + TAU * (t - cue('f2', 0)) / 4); grp(sm, () => { dot(q[0], q[1], 4, C.star); circle(q[0], q[1], 4, C.text, 1); }); }
      runText([['Slow when far away:', C.text], ['most of the time near apogee', C.e]], x + sd * 120, y - 16, F.UI(27, 700), 'start');
      runText([['18', C.e, F.SN(26)], ['|', C.muted], ['6', C.ink2, F.SN(26)], ['half-hour dots', C.muted]], x + sd * 120, y + 24, F.UI(22, 700), 'start');
    }),
    (x, y) => grp(fade(TNOW, S('f3'), 0.4), () => {
      const t = TNOW, w = 136, h = 68, x0 = HE ? x - w : x, m = worldMap(x0, y - h / 2, w, h, { grid: 0.4 });
      m.track(TRK, C.e, 1.3);
      const cr = fade(t, cue('f3', 1), 0.3), th = fade(t, cue('f3', 2), 0.3);
      if (th > 0) grp(th, () => [0, 1, 2].forEach((j) => { const p = K4.sub(K4.MOLNIYA, (t - cue('f3', 2)) * 1.2 * HR - 8 * j * HR); m.dot(p[0], p[1], 3.8, SATCOL()[j]); circle(m.X(p[1]), m.Y(p[0]), 3.8, C.text, 1); }));
      else if (cr > 0) grp(cr, () => { const p = K4.sub(K4.MOLNIYA, -4 * HR + (t - cue('f3', 1)) * 1.6 * HR); m.dot(p[0], p[1], 3.8, C.star); circle(m.X(p[1]), m.Y(p[0]), 3.8, C.text, 1); });
      runText([['Molniya orbit:', C.e], [unitStr('11:58', 'h'), C.text], ['·', C.muted], ['63.4°', C.text, F.SN(26)], ['·', C.muted], ['about 39,700 km', C.text]], x + sd * 156, y - 16, F.UI(26, 700), 'start');
      const l2 = fade(t, cue('f3', 1), 0.4);
      if (l2 > 0) grp(l2, () => runText([['lingers but does not stand: three satellites', C.ink2]], x + sd * 156, y + 24, F.UI(23, 700), 'start'));
    }),
    (x, y) => grp(fade(TNOW, S('f4'), 0.4), () => {
      const t = TNOW, k = 0.00104, cx = x + sd * 50;
      planeView({ cx: cx, cy: y + 14, k: k, a: A_M, e: E_M, ghost: 1, equator: 0.7, eqHalf: 40, w: 2 });
      const lk = pop(t, cue('f4', 1), 0.4);                  // «נשארת»: locked in the north
      if (lk.on) popAt(lk, x + sd * 92, y - 18, () => lockIcon(x + sd * 92, y - 18, 0.75, 0, C.star));
      runText([['Critical inclination', C.star], ['63.4°', C.star, F.SN(27)], ['·', C.muted], ['the ellipse does not turn', C.text]], x + sd * 120, y - 16, F.UI(27, 700), 'start');
      const l2 = fade(t, cue('f4', 2), 0.4);
      if (l2 > 0) grp(l2, () => {
        const wl = runText([['Tundra · QZSS:', C.e], ['the same idea, a one-day period', C.ink2]], x + sd * 120, y + 24, F.UI(23, 700), 'start');
        [TUN, QZ].forEach((pts, i) => {
          const gx = x + sd * (120 + wl + 30 + 34 * i), gy = y + 18;
          ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = 1.6; ctx.beginPath();
          pts.forEach((p, n) => { const px = gx + K4.wrap(p[1] - (i ? 135 : -96)) * 0.32, py = gy - p[0] * 0.32; n ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.stroke(); ctx.restore();
        });
      });
    })
  ];
}
function sceneF5(t) {
  if (t < S('f5')) return;
  const a = fade(t, S('f5') + 0.2, 0.6);
  grp(a, () => {
    const k = 0.0185, cx = 120, cy = 292, dn = ease(t, cue('f5', 1), 1.6), km = Math.exp(mixN(Math.log(39700), Math.log(700), dn));
    const r = altRuler({ cx: cx, cy: cy, k: k, maxKm: 40000, leo: fade(t, cue('f5', 1) + 0.6, 0.6) });
    // «אור»: the Sun at the left lights the Earth; the far side in shadow
    const sl = fade(t, cue('f5', 2), 0.6);
    if (sl > 0) grp(sl, () => {
      sunDisc(52, 120, 18);
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r.R, 0, TAU); ctx.clip();
      const g = ctx.createLinearGradient(cx - r.R * 0.2, cy - r.R * 0.4, cx + r.R, cy + r.R * 0.6); g.addColorStop(0, rgba(C.skySunk, 0)); g.addColorStop(0.55, rgba(C.skySunk, 0.5)); g.addColorStop(1, rgba(C.skySunk, 0.78));
      ctx.fillStyle = g; ctx.fillRect(cx - r.R, cy - r.R, 2 * r.R, 2 * r.R); ctx.restore();
    });
    const mx = r.X(km); sat(mx, cy - 26, 1); line(mx, cy - 18, mx, cy - 6, C.star, 1.6);
    text(unitStr(K4.fmt(Math.round(km / 100) * 100), 'km'), mx, cy - 52, C.star, F.SN(20));
    // what the camera sees: blurred from 40,000 km, sharp from a low orbit
    const bl = Math.round(mixN(6, 256, Math.pow(dn, 2.2)));
    sceneTile('lot', 1050, 196, 180, { blocks: bl });
    const dq = window01(t, cue('f5', 0), cue('f5', 1) + 0.8, 0.4, 0.5);   // «פרטים»: what the camera sees, and no detail in it
    if (dq > 0) grp(dq, () => { qMark(1140, 312, 110, C.star); text(T('what the camera sees'), 1140, 404, C.ink2, F.UI(18, 700)); });
    line(mx + 12, cy - 30, 1046, 290, hx(C.star, '44'), 1.2, [4, 5]);
  });
  nextUp(t, cue('f5', 1) - 0.2, 'NEXT TOPIC', 'Polar and sun-synchronous orbits', 476);
}

/* ------------------------------------------------------------------ the video */
window.VIDEO = makeVideo({
  init: () => {
    setup();
    TAGS.push([S('a2') + 0.3, S('b4') + 0.3, ['distances to scale']]);
    TAGS.push([S('b4') + 0.3, S('T2'), ['distances to scale']]);
    TAGS.push([S('c1'), S('c2'), ['altitude to scale']]);
    TAGS.push([S('d2'), S('T4'), ['distances to scale']]);
    TAGS.push([S('e1'), S('T4'), ['illustration']]);
    TAGS.push([S('f5') + 0.4, DUR, ['altitude to scale']]);
  },
  scenes: (t) => {
    TNOW = t;
    topicTitle(t, S('S0'), E('s1'), 'CHAPTER 4 · TOPIC 3 · SUMMARY', 'Highly elliptical orbits', 'How do you serve the far north?');
    sceneA1(t);
    sceneFace(t); columnFace(t, eccF(t)); sceneB4(t);
    sceneC(t);
    sceneD1(t); sceneD(t);
    sceneE1(t); sceneE(t);
    takeaways(t, S('f1'), S('f5') + 0.3, takeawayItems(), [at('f1', 0.15), at('f1', 0.45), at('f1', 0.75)]);   // the numbers pop during f1; each item's content waits for its row
    sceneF5(t);
  }
});
