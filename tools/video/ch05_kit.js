/* Chapter 5 videos ("perturbations and maneuvers"): the shared kit, loaded after core.js and ch01_kit.js and before a video's
   scene file (ch05_opening.js, ch05_t1.js ...). Classic script: the scene file sees everything declared here.
   Chapter 4's kit is NOT loaded on chapter 5 pages: what the chapter needs from it (the orbit math K4, the globe, the face-on
   orbit, the pole view, the map, the glyphs) is copied here, without coastlines (the chapter's own sims draw no land either).
   The chapter's physics (sims/00-shared.js, window.CH05 there) is copied into K5: the videos are pure functions of time.
   Everything draws with the global ctx of core.js, in the 1280 x 720 design space, with the tokens C and fonts F.
   Bilingual: every word a helper draws goes through T(); the kit's Hebrew is in the DICT block below. Hebrew values that hold a
   number with a sign or a unit symbol wrap that run in ltr() (a left-to-right isolate), so '−5°' never reorders inside Hebrew.
   Nothing here reads HE or calls X() / T() at load time. Diagrams are never mirrored (east to the right, north up, time and
   altitude grow to the right); reading-order layouts (lists, tables, cards, the life line) use X() / AL() inside the helpers.
   Colours of the chapter (plan.md): the planned orbit, the model, gravity's main pull C.a; the oblateness (belt, its pull, the
   plane and the ellipse it turns, Ω) C.b; a burn and what it buys C.c; drag and loss C.d; the Moon and the tilt C.e; the Sun
   and sunlight C.flare; the satellite or the number to look at C.star; footnotes C.muted.

   HELPERS (one line each; options in the comment above each function)
   text and numbers
     ltr(s)                         a left-to-right isolate, for numbers with signs or units inside Hebrew strings
     FG(size, weight)               a UI font that falls back to STIX Two Text for Greek letters (Ω ω Δ ρ µ)
     k5Fonts()                      call in a video's init: starts loading the Greek subset before the first frame
     uw(num, en, he)                "4.95° a day" / "4.95° ביום": a number and a unit word, per language
     degDay(v, d)                   '−4.95° a day' (per language), degDayAbs(v, d) without the sign
     runText(parts, x, y, font, anchor)  runs laid out in reading order, each drawn on its own (copied from chapter 4)
     tagPad(s, x, y, col, font, align, a)  a label on a dark plate · countTo(v0, v1, u, d) · glide(t, t0, t1, t2) · orbDot(x, y, col, r)
     lensInset(cx, cy, r, fn, o) · curveArrow(x0, y0, x1, y1, bend, p, col, w, dash) · iconChip(label, x, y, col, icon, o)
     term(s, x, y, col, size, a, underline)  a chapter term in F.DISP with an optional underline that draws
     bigFormula(items, x, y, sz, col, align, hl)  ch01 formula() with per-item colours/boxes (hl: {index: {col, box, under}}); returns item boxes
   math
     K4                             chapter 4's orbit math (MU RE RE_EQ T_SID T_SOL H_GEO R_GEO J2 ROT SUN_RATE YEAR; period vcirc vis
                                    kepler trueAnom ellPoint sub track ring3 nodeRate apsRate nodalPeriod ssoInc wrap fmt hm clamp)
     K5                             chapter 5 physics: RE_POL J3 G0 GM_MOON GM_SUN D_MOON AU P_SUN CD H_END GEO_DI GEO_ACC GEO_STABLE
                                    F_LOW F_MID F_HIGH; rho dragForce decayRate life decayPath hohmann planeDv propFrac perigeeDv
                                    integrate nodeState bulgePull revsPerNodalDay lockAlt frozenE accels(h, f) bookNode(a, i, e)
                                    bookAps(a, i, e) hpFor(alt, dv) stay(alt, hp) climbFor(dv) I_CRIT ISP_HYD ISP_EL B_TYP
   glyphs
     sunDisc moonIcon dishIcon lockIcon motorIcon rocketIcon batteryIcon qMark calendarStrip clockChip (chapter 4's)
     fuelGauge(x, y, s, level, o)   a fuel gauge, needle from E to F · priceTag(label, x, y, col, o) a hanging price tag
     burnFlash(x, y, t, t0, o)      a short burn flash · stopwatch(x, y, r, frac, o) · tankCutaway(x, y, s, o) a satellite cut-away
     timetable(x, y, rows, o)       rows of rates with clock glyphs (closes t5, opens t6) · bucketDrip(x, y, s, fill, t) (t1 a5)
     crosshairIcon wrenchIcon bookIcon drawerIcon pumpIcon gearDots · strike(x0, y0, x1, y1, p, col) a strike-through line
   graphs
     pow10(e, x, y, col, size, align) a power-of-ten tick label · plotBox(x, y, w, h, {x0, x1, y0, y1, xlog, ylog}) returns
                                    {X, Y, XI, frame(a), clip(fn), curve(f, a, b, n, col, lw, dash, upTo)}: every graph is drawn on it
   pictures
     globe(cx, cy, R, o)            orthographic globe with a graticule (no land); o.flat squashes the disc (oblateness); returns G
     orbit3d(G, inc, node, o)       an orbit ring on a globe: far half dimmed, node dot, faint plane disc, satellite, trail of
                                    earlier rings; returns {pt(u), vel(u), up(u), nodeP}
     beltEarth(cx, cy, R, o)        the Earth from the side: flattening (exaggerated), sphere + belt, the satellite's two pulls
     spinTop(x, y, s, o)            a spinning top pushed sideways (o.phi, tilt, spin, cone, push, table): its axis sweeps a cone
     nodeRateGraph(x, y, w, h, o)   degrees a day the plane turns: against altitude (o.mode 'alt') or inclination ('inc')
     orbitFace(o) planeView(o)      an orbit face-on (chapter 4's)
     rosette(cx, cy, o)             the orbit plane face-on: laps around an oblate Earth, perigee dots, the line of apsides sweeping
     bracketGraph(x, y, w, h, o)    (4 − 5 sin² i) against inclination 0–180°: zeros, forward/backward fills, the cosine overlay
     whoGraph(x, y, w, h, o)        who rules at which altitude: perturbing accelerations against altitude (log-log), a marker
     sweepTube(x, y, len, o)        the tube of air a satellite sweeps in one second, with molecules; returns {sx, sy}
     densityGraph(x, y, w, h, o)    air density (log) against altitude, the band from a quiet to a stormy Sun
     decayView(cx, cy, k, o) decayGraph(x, y, w, h, o)  an elliptical orbit decaying, and its apogee and perigee against time
                                    (k = px per km; decayGraph returns {P, life, at(u)}; the path is cached in K5_DECAY)
     lifeGraph(x, y, w, h, o)       lifetime (log) against altitude, the Sun's band, dashed lines at 25 and 5 years
     fuelGraph(x, y, w, h, o)       share of the mass that is fuel against delta-v (rocket equation), a moving dot, a mass bar
     transferView(cx, cy, k, o)     two circular orbits to scale, the transfer half ellipse, the two burns, the satellite
     velTriangle(x, y, o)           the velocity triangle of a plane change: before, after, the burn; returns {tipB, tipA}
     priceLadder(x, y, w, rungs, o) maneuvers as rungs on a log delta-v scale, each with its fuel share
     sawtooth(x, y, w, h, o)        a low satellite's altitude over a year: drag sinks it, reboosts step it up
     geoBox(x, y, w, h, o)          the sky from the ground: the ±0.1° box, the daily north-south swing, the drift, the burns
     budgetBar(x, y, w, slices, o)  the delta-v budget as a bar of labelled slices that empty
     disposalView(cx, cy, k, o) disposalGraph(x, y, w, h, o)  a braking burn into the air, and years left against the burn
                                    (caches K5_DISP, K5_STAY; YR5 = seconds in a year)
     poleView(o) ssoView(cx, cy, R, o) ltGraph(x, y, w, h, o)  the Earth from above the north pole, the plane line, the Sun ray,
                                    and the local time of the crossing over a year
     lockLadder(x, y, w, o)         lock altitudes on a sphere and on the real Earth at one inclination, slanted lines between
     frozenPushes(cx, cy, A, o)     the orbit from the side, perigee over the north, the two pushes as arrows and bars
     planeFan(cx, cy, R, o)         node lines of satellites at different altitudes opening like a fan (pole view)
     fightUseTable(x, y, w, o)      the table of the whole chapter (rows FIGHT_ROWS): perturbation, what it changes, fight or use
     lifeLine(x0, x1, y, o)         the life of one satellite: year ticks, stations, burn ticks below, pictures above, a fuel bar
     questionList(items, o)         numbered lines that light one by one, each with a glyph (the opening's six questions)
     worldMap(x, y, w, h, o)        an equirectangular map with a graticule (no land)
     altRulerMini(x, y, w, o)       a small altitude ruler with LEO, MEO and the GEO ring (a reminder tile) */
'use strict';

/* ================================================================== the kit's words */
const ltr = (s) => '⁦' + s + '⁩';
Object.assign(DICT, {
  'exaggerated': 'מוגזם', 'much exaggerated': 'מוגזם מאוד', 'schematic': 'סכמטי', 'to scale': 'בקנה מידה',
  'altitude, km': 'גובה, ק״מ', 'inclination': 'נטייה', 'degrees a day': 'מעלות ביום', 'westward': 'מערבה', 'eastward': 'מזרחה',
  'perigee': 'פריגיאה', 'apogee': 'אפוגיאה', 'line of apsides': 'קו האפסידים', 'forward': 'קדימה', 'backward': 'אחורה',
  'north': 'צפון', 'equatorial plane': 'מישור המשווה', 'equator': 'קו המשווה',
  'oblateness': 'פחיסות', 'the Moon': 'הירח', 'the Sun': 'השמש', 'radiation pressure': 'לחץ קרינה', 'drag': 'גרר',
  'size relative to gravity': 'גודל ביחס לכבידה', 'air density, kg/m³': 'צפיפות האוויר, ק״ג למ״ק',
  'quiet Sun': 'שמש שקטה', 'stormy Sun': 'שמש סוערת', 'lifetime in orbit': 'זמן חיים במסלול',
  'day': 'יום', 'month': 'חודש', 'year': 'שנה', '10 years': '10 שנים', '100 years': '100 שנים', '1,000 years': '1,000 שנים',
  'fuel, share of the mass': 'הדלק, חלק מהמסה', 'Δv, m/s': 'Δv, מטר בשנייה', 'before': 'לפני', 'after': 'אחרי',
  'the burn': 'הפעימה', 'days of one year': 'ימים בשנה אחת', 'altitude': 'גובה', 'time': 'זמן',
  'local time of the crossing': 'שעת המעבר המקומית', 'months': 'חודשים', 'a perfect sphere': 'כדור מושלם',
  'the real Earth': 'כדור הארץ האמיתי', 'laps a day': 'הקפות ביום', 'perturbation': 'הפרעה', 'what it changes': 'מה היא משנה',
  'fight or use': 'נלחמים או משתמשים', 'years left in orbit': 'שנים שנשארו במסלול', 'braking burn, m/s': 'פעימת בלימה, מטר בשנייה',
  'sunlight': 'אור השמש', 'E': 'ר', 'F': 'מ'
});
const FG = (size, weight) => (weight || 600) + ' ' + size + 'px "Noto Sans Hebrew", "STIX Two Text"';   // Greek falls back to STIX
function k5Fonts() {                 // call in init(): the snapshot tools await document.fonts.ready after init
  if (typeof document === 'undefined' || !document.fonts) return;
  ['400 20px "STIX Two Text"', 'italic 400 20px "STIX Two Text"', '600 20px "STIX Two Text"'].forEach((f) => document.fonts.load(f, 'ΩωΔρµπ'));
}
const uw = (num, en, he) => HE ? ltr(num) + ' ' + he : num + ' ' + en;
function signed(v, d) { return (v < 0 ? '−' : v > 0 ? '+' : '') + K4.fmt(Math.abs(v), d === undefined ? 1 : d); }
const degDay = (v, d) => uw(signed(v, d) + '°', 'a day', 'ביום');
const degDayAbs = (v, d) => uw(K4.fmt(Math.abs(v), d === undefined ? 1 : d) + '°', 'a day', 'ביום');

/* ================================================================== chapter 4's orbit math (copied from ch04_kit.js, K4) */
const K4 = (function () {
  const M = {}, D = Math.PI / 180, R2 = 180 / Math.PI, TAU = 2 * Math.PI;
  M.MU = 398600.4418; M.RE = 6371; M.RE_EQ = 6378.137; M.T_SID = 86164.0905; M.T_SOL = 86400; M.H_GEO = 35786;
  M.J2 = 1.08263e-3; M.YEAR = 365.2422;
  M.R_GEO = Math.pow(M.MU * M.T_SID * M.T_SID / (4 * Math.PI * Math.PI), 1 / 3);
  M.ROT = 360 / M.T_SID; M.SUN_RATE = 360 / M.YEAR;
  M.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  M.wrap = (l) => ((l + 180) % 360 + 360) % 360 - 180;
  M.fmt = (n, d) => n.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  M.hm = (h) => { const m = Math.round(((h % 24) + 24) % 24 * 60) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); };
  M.period = (a) => TAU * Math.sqrt(a * a * a / M.MU);
  M.vcirc = (r) => Math.sqrt(M.MU / r);
  M.vis = (r, a) => Math.sqrt(M.MU * (2 / r - 1 / a));
  M.kepler = (Mm, e) => {
    Mm = Mm % TAU; if (Mm > Math.PI) Mm -= TAU; else if (Mm < -Math.PI) Mm += TAU;
    let E = Mm + e * Math.sin(Mm);
    for (let k = 0; k < 14; k++) { const d = (E - e * Math.sin(E) - Mm) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-11) break; }
    return E;
  };
  M.trueAnom = (E, e) => 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
  M.ellPoint = (a, e, E) => [a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E)];   // km, focus at the origin, perigee on +x
  M.sub = (o, t) => {               // sub-satellite point t s after epoch: [lat, lon, r km, u rad]; o: {a, e, inc, node, argp, M0, rot, nodeRate}
    const n = Math.sqrt(M.MU / (o.a * o.a * o.a)), e = o.e || 0, Mm = (o.M0 || 0) * D + n * t;
    let E = Mm, nu = Mm;
    if (e) { E = M.kepler(Mm, e); nu = M.trueAnom(E, e); }
    const u = ((o.argp || 0) + (o.argpRate || 0) * t) * D + nu, i = o.inc * D, su = Math.sin(u), cu = Math.cos(u);
    const lat = Math.asin(M.clamp(Math.sin(i) * su, -1, 1));
    const lon = (o.node || 0) + Math.atan2(Math.cos(i) * su, cu) * R2 - (o.rot == null ? M.ROT : o.rot) * t + (o.nodeRate || 0) * t;
    return [lat * R2, M.wrap(lon), o.a * (1 - e * Math.cos(E)), u];
  };
  M.track = (o, t0, t1, n) => { const p = []; for (let k = 0; k <= n; k++) p.push(M.sub(o, t0 + (t1 - t0) * k / n)); return p; };
  M.ring3 = (inc, node, n) => {
    const p = [], i = inc * D; n = n || 90;
    for (let k = 0; k <= n; k++) { const u = TAU * k / n; p.push([Math.asin(M.clamp(Math.sin(i) * Math.sin(u), -1, 1)) * R2, node + Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) * R2]); }
    return p;
  };
  M.nodeRate = (a, e, inc) => { const n = Math.sqrt(M.MU / (a * a * a)), p = a * (1 - e * e); return -1.5 * n * M.J2 * Math.pow(M.RE_EQ / p, 2) * Math.cos(inc * D) * R2 * 86400; };
  M.apsRate = (a, e, inc) => { const n = Math.sqrt(M.MU / (a * a * a)), p = a * (1 - e * e), s = Math.sin(inc * D); return 0.75 * n * M.J2 * Math.pow(M.RE_EQ / p, 2) * (4 - 5 * s * s) * R2 * 86400; };
  M.nodalPeriod = (a, inc) => { const s = Math.sin(inc * D); return M.period(a) / (1 + 1.5 * M.J2 * Math.pow(M.RE_EQ / a, 2) * (3 - 4 * s * s)); };
  M.ssoInc = (h) => { const a = M.RE_EQ + h, n = Math.sqrt(M.MU / (a * a * a)), c = -(M.SUN_RATE * D / 86400) / (1.5 * n * M.J2 * Math.pow(M.RE_EQ / a, 2)); return c < -1 ? null : Math.acos(c) * R2; };
  return M;
})();

/* ================================================================== chapter 5's physics (copied from sims/00-shared.js, window.CH05) */
const K5 = (function () {
  const P = {}, D = Math.PI / 180, R2 = 180 / Math.PI, TAU = 2 * Math.PI, KK = K4;
  P.RE_POL = 6356.752; P.J3 = -2.5327e-6; P.G0 = 9.80665; P.GM_MOON = 4902.8; P.GM_SUN = 1.32712440018e11; P.D_MOON = 384400;
  P.AU = 149597870.7; P.P_SUN = 1361 / 299792458; P.CD = 2.2; P.H_END = 120; P.GEO_DI = 0.85; P.GEO_ACC = 0.00168; P.GEO_STABLE = 75.1;
  P.I_CRIT = Math.asin(Math.sqrt(0.8)) * R2; P.ISP_HYD = 220; P.ISP_EL = 1600; P.B_TYP = 100;
  const T = [
    [100, 5.31e-7, 5.47e-7, 5.44e-7], [120, 2.18e-8, 2.40e-8, 2.45e-8], [140, 3.12e-9, 3.98e-9, 4.32e-9], [160, 9.17e-10, 1.36e-9, 1.54e-9], [180, 3.45e-10, 6.15e-10, 7.40e-10],
    [200, 1.47e-10, 3.17e-10, 4.10e-10], [220, 6.96e-11, 1.77e-10, 2.46e-10], [240, 3.54e-11, 1.05e-10, 1.56e-10], [260, 1.88e-11, 6.47e-11, 1.04e-10], [280, 1.03e-11, 4.12e-11, 7.12e-11],
    [300, 5.86e-12, 2.69e-11, 5.00e-11], [320, 3.40e-12, 1.80e-11, 3.59e-11], [340, 2.02e-12, 1.23e-11, 2.61e-11], [360, 1.22e-12, 8.48e-12, 1.93e-11], [380, 7.46e-13, 5.95e-12, 1.44e-11],
    [400, 4.63e-13, 4.22e-12, 1.09e-11], [420, 2.92e-13, 3.02e-12, 8.32e-12], [440, 1.87e-13, 2.18e-12, 6.40e-12], [460, 1.21e-13, 1.59e-12, 4.96e-12], [480, 8.04e-14, 1.17e-12, 3.87e-12],
    [500, 5.44e-14, 8.60e-13, 3.04e-12], [520, 3.77e-14, 6.39e-13, 2.40e-12], [540, 2.68e-14, 4.77e-13, 1.91e-12], [560, 1.96e-14, 3.58e-13, 1.52e-12], [580, 1.47e-14, 2.71e-13, 1.22e-12],
    [600, 1.14e-14, 2.06e-13, 9.82e-13], [620, 9.10e-15, 1.57e-13, 7.93e-13], [640, 7.41e-15, 1.20e-13, 6.43e-13], [660, 6.16e-15, 9.28e-14, 5.22e-13], [680, 5.22e-15, 7.19e-14, 4.25e-13],
    [700, 4.50e-15, 5.60e-14, 3.47e-13], [720, 3.93e-15, 4.40e-14, 2.84e-13], [740, 3.48e-15, 3.48e-14, 2.34e-13], [760, 3.10e-15, 2.79e-14, 1.92e-13], [780, 2.79e-15, 2.26e-14, 1.59e-13],
    [800, 2.53e-15, 1.85e-14, 1.32e-13], [820, 2.30e-15, 1.53e-14, 1.10e-13], [840, 2.11e-15, 1.28e-14, 9.21e-14], [860, 1.94e-15, 1.08e-14, 7.72e-14], [880, 1.78e-15, 9.27e-15, 6.50e-14], [900, 1.65e-15, 8.01e-15, 5.49e-14]];
  const LT = T.map((r) => [r[0], Math.log(r[1]), Math.log(r[2]), Math.log(r[3])]);
  P.F_LOW = 65; P.F_MID = 140; P.F_HIGH = 250;
  P.rho = (h, f) => {                // kg/m^3 at altitude h km for solar activity f (F10.7, 65 to 250)
    if (h < 100) h = 100;
    const k = Math.min(LT.length - 2, Math.max(0, Math.floor((h - 100) / 20))), a = LT[k], b = LT[k + 1], u = (h - a[0]) / 20;
    const col = (j) => a[j] + (b[j] - a[j]) * u;
    f = KK.clamp(f == null ? P.F_MID : f, P.F_LOW, P.F_HIGH);
    if (f <= P.F_MID) { const w = (f - P.F_LOW) / (P.F_MID - P.F_LOW); return Math.exp(col(1) * (1 - w) + col(2) * w); }
    const w = (f - P.F_MID) / (P.F_HIGH - P.F_MID); return Math.exp(col(2) * (1 - w) + col(3) * w);
  };
  P.dragForce = (rho, v, cdA) => 0.5 * rho * v * v * 1e6 * cdA;
  P.decayRate = (h, f, B) => { const a = (KK.RE + h) * 1000; return P.rho(h, f) * Math.sqrt(KK.MU * 1e9 * a) / B; };   // m/s of altitude
  const lifeCache = {};
  function lifeTable(f) {
    const key = Math.round(f); let tb = lifeCache[key], s = 0; const dh = 2;
    if (tb) return tb;
    tb = [0];
    for (let h = P.H_END; h < 1500; h += dh) { s += dh * 1000 / (P.rho(h + dh / 2, key) * Math.sqrt(KK.MU * 1e9 * (KK.RE + h + dh / 2) * 1000)); tb.push(s); }
    lifeCache[key] = tb; return tb;
  }
  P.life = (h0, f, B) => { const tb = lifeTable(f), x = KK.clamp((h0 - P.H_END) / 2, 0, tb.length - 1.001), n = Math.floor(x); return B * (tb[n] + (tb[n + 1] - tb[n]) * (x - n)); };   // seconds
  P.decayPath = (hp, ha, f, B, stepKm) => {        // [[t s, hp, ha], ...] until the perigee reaches H_END (King-Hele, orbit-averaged)
    let a = (2 * KK.RE + hp + ha) / 2 * 1000, x = (ha - hp) / 2 * 1000, t = 0, guard = 0; const out = [[0, hp, ha]], N = 72;
    stepKm = stepKm || 3;
    while (guard++ < 6000) {
      const e = x / a; let da = 0, dx = 0;
      for (let k = 0; k < N; k++) {
        const E = TAU * (k + 0.5) / N, c = Math.cos(E), r = a * (1 - e * c), rho = P.rho(r / 1000 - KK.RE, f), w = Math.sqrt((1 + e * c) / (1 - e * c));
        da += rho * (1 + e * c) * w; dx += rho * w * (c + e);
      }
      da *= -a * a / B * TAU / N; dx *= -a * a / B * TAU / N;
      const per = TAU * Math.sqrt(a * a * a / (KK.MU * 1e9)), m = Math.max(Math.abs(da + dx), Math.abs(da - dx), 1e-9), n = Math.max(1, stepKm * 1000 / m);
      a += da * n; x = Math.max(0, x + dx * n); t += per * n;
      hp = (a - x) / 1000 - KK.RE; ha = (a + x) / 1000 - KK.RE;
      out.push([t, hp, ha]);
      if (hp <= P.H_END || t > 3.2e11) break;
    }
    return out;
  };
  P.hohmann = (r1, r2) => {
    const at = (r1 + r2) / 2, v1 = KK.vcirc(r1), v2 = KK.vcirc(r2), vp = KK.vis(r1, at), va = KK.vis(r2, at);
    return { at: at, v1: v1, v2: v2, vp: vp, va: va, dv1: Math.abs(vp - v1), dv2: Math.abs(v2 - va), dv: Math.abs(vp - v1) + Math.abs(v2 - va), time: KK.period(at) / 2 };
  };
  P.planeDv = (v, deg) => 2 * v * Math.sin(Math.abs(deg) * D / 2);
  P.propFrac = (dv, isp) => 1 - Math.exp(-dv / (isp * P.G0));
  P.perigeeDv = (h, hp) => { const r = KK.RE + h; return KK.vcirc(r) - KK.vis(r, (2 * KK.RE + h + hp) / 2); };
  function acc(s, k) {
    const x = s[0], y = s[1], z = s[2], r2 = x * x + y * y + z * z, r = Math.sqrt(r2), g = -KK.MU / (r2 * r);
    const q = -1.5 * KK.J2 * k * KK.MU * KK.RE_EQ * KK.RE_EQ / (r2 * r2 * r), zz = 5 * z * z / r2;
    return [g * x + q * x * (1 - zz), g * y + q * y * (1 - zz), g * z + q * z * (3 - zz)];
  }
  P.integrate = (s0, Ttot, n, k) => {             // RK4 around an Earth whose J2 is multiplied by k; states [x y z vx vy vz]
    const dt = Ttot / n, out = [s0.slice()], s = s0.slice();
    for (let i = 0; i < n; i++) {
      const a1 = acc(s, k);
      const p2 = [s[0] + s[3] * dt / 2, s[1] + s[4] * dt / 2, s[2] + s[5] * dt / 2, s[3] + a1[0] * dt / 2, s[4] + a1[1] * dt / 2, s[5] + a1[2] * dt / 2], a2 = acc(p2, k);
      const p3 = [s[0] + p2[3] * dt / 2, s[1] + p2[4] * dt / 2, s[2] + p2[5] * dt / 2, s[3] + a2[0] * dt / 2, s[4] + a2[1] * dt / 2, s[5] + a2[2] * dt / 2], a3 = acc(p3, k);
      const p4 = [s[0] + p3[3] * dt, s[1] + p3[4] * dt, s[2] + p3[5] * dt, s[3] + a3[0] * dt, s[4] + a3[1] * dt, s[5] + a3[2] * dt], a4 = acc(p4, k);
      for (let j = 0; j < 3; j++) s[j] += dt / 6 * (s[3 + j] + 2 * p2[3 + j] + 2 * p3[3 + j] + p4[3 + j]);
      for (let j = 0; j < 3; j++) s[3 + j] += dt / 6 * (a1[j] + 2 * a2[j] + 2 * a3[j] + a4[j]);
      out.push(s.slice());
    }
    return out;
  };
  P.nodeState = (rp, v, incDeg) => { const i = incDeg * D; return [rp, 0, 0, 0, v * Math.cos(i), v * Math.sin(i)]; };
  P.bulgePull = (r, latDeg) => { const la = latDeg * D; return { side: 3 * KK.J2 * KK.MU * KK.RE_EQ * KK.RE_EQ / Math.pow(r, 4) * Math.sin(la) * Math.cos(la) * 1000, centre: KK.MU / (r * r) * 1000 }; };
  P.revsPerNodalDay = (h, inc, j2) => {
    const a = KK.RE_EQ + h;
    if (j2 === false) return KK.T_SID / KK.period(a);
    const nodeDay = KK.T_SID / (1 - KK.nodeRate(a, 0, inc) / 86400 * KK.T_SID / 360);
    return nodeDay / KK.nodalPeriod(a, inc);
  };
  P.lockAlt = (Rv, Dd, inc, j2) => {
    let lo = 150, hi = 3000; const target = Rv / Dd;
    if (P.revsPerNodalDay(lo, inc, j2) < target || P.revsPerNodalDay(hi, inc, j2) > target) return null;
    for (let k = 0; k < 50; k++) { const mid = (lo + hi) / 2; if (P.revsPerNodalDay(mid, inc, j2) > target) lo = mid; else hi = mid; }
    return (lo + hi) / 2;
  };
  P.frozenE = (a, incDeg) => -P.J3 / (2 * KK.J2) * (KK.RE_EQ / a) * Math.sin(incDeg * D);
  P.accels = (hkm, f, am, cr) => {                 // m/s^2 of each perturbation (t2-who): a typical satellite, 1 m^2 per 100 kg
    am = am || 0.01; cr = cr || 1.3;
    const r = KK.RE + hkm, v = KK.vcirc(r);
    return { g: KK.MU / (r * r) * 1000, j2: P.bulgePull(r, 45).side, moon: 2 * P.GM_MOON * r / Math.pow(P.D_MOON, 3) * 1000, sun: 2 * P.GM_SUN * r / Math.pow(P.AU, 3) * 1000,
      drag: 0.5 * P.rho(hkm, f) * v * v * 1e6 * P.CD * am, srp: P.P_SUN * cr * am };
  };
  P.bookNode = (a, inc, e) => -2.06474e14 * Math.pow(a, -3.5) * Math.cos(inc * D) * Math.pow(1 - (e || 0) * (e || 0), -2);   // deg/day, the course book's formula
  P.bookAps = (a, inc, e) => { const s = Math.sin(inc * D); return 1.032e14 * Math.pow(a, -3.5) * (4 - 5 * s * s) * Math.pow(1 - (e || 0) * (e || 0), -2); };
  P.hpFor = (alt, dv) => { let lo = -3000, hi = alt; for (let k = 0; k < 44; k++) { const m = (lo + hi) / 2; if (P.perigeeDv(alt, m) * 1000 > dv) lo = m; else hi = m; } return (lo + hi) / 2; };
  P.stay = (alt, hp) => { if (hp >= alt - 0.5) return P.life(alt, P.F_MID, P.B_TYP); if (hp <= P.H_END + 5) return 0; const p = P.decayPath(hp, alt, P.F_MID, P.B_TYP, 8); return p[p.length - 1][0]; };
  P.climbFor = (dv) => { const r0 = KK.RE + 420; let lo = 420, hi = 400000; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (P.hohmann(r0, KK.RE + m).dv * 1000 < dv) lo = m; else hi = m; } return lo; };
  return P;
})();

/* ================================================================== small shared pieces (chapter 4's, plus term and bigFormula) */
function tagPad(s, x, y, col, font, align, a) {      // a label on a dark plate, for labels over busy drawings; returns the plate's width
  s = T(s); font = font || F.UI(18, 600); align = align || 'center';
  const w = measure(s, font), h = parseInt(fontFor(s, font).match(/(\d+)px/)[1], 10) + 8, x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
  grp(a === undefined ? 1 : a, () => { ctx.save(); ctx.fillStyle = rgba(C.sky, 0.78); rrect(x0 - 7, y - h / 2, w + 14, h, 6); ctx.fill(); ctx.restore(); text(s, x, y + 1, col || C.text, font, align); });
  return w + 14;
}
function countTo(v0, v1, u, d) { const v = v0 + (v1 - v0) * clamp(u); return K4.fmt(v, d || 0); }
function lensInset(cx, cy, r, fn, o) {              // a round magnifier: fn() draws inside the circle; o.from = [x, y, r] draws the two connecting lines
  o = o || {};
  if (o.from) {
    const [fx, fy, fr] = o.from, d = Math.hypot(cx - fx, cy - fy), a = Math.atan2(cy - fy, cx - fx), b = Math.asin(clamp((r - fr) / d, -1, 1));
    [1, -1].forEach((s) => { const p = a + s * (Math.PI / 2 + b); line(fx + fr * Math.cos(p), fy + fr * Math.sin(p), cx + r * Math.cos(p), cy + r * Math.sin(p), hx(C.ink2, '66'), 1.2, [4, 4]); });
    circle(fx, fy, fr, hx(C.ink2, 'aa'), 1.4);
  }
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.fillStyle = hx(C.skySunk, 'f2'); ctx.fill(); ctx.clip(); fn(); ctx.restore();
  circle(cx, cy, r, o.col || C.ink2, 2);
}
// a curved arrow from (x0, y0) to (x1, y1), bowed sideways by bend px (+ = to the left of the direction of travel), grown to p
function curveArrow(x0, y0, x1, y1, bend, p, col, w, dash) {
  if (p <= 0) return;
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0) || 1, cx = mx + (y1 - y0) / L * bend, cy = my - (x1 - x0) / L * bend;
  const Q = (u) => [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1];
  const m = Math.max(2, Math.round(28 * p));
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x0, y0); for (let k = 1; k < m; k++) { const q = Q(p * k / m); ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
  const a = Q(Math.max(0, p - 0.12)), b = Q(p); arrow(a[0], a[1], b[0], b[1], col, w || 3);
}
// a pill with a small icon at its reading-order start: icon(x, y) draws it centred on (x, y). o.anchor 'center' | 'start' (x = the reading-order start edge)
function iconChip(label, x, y, col, icon, o) {
  o = o || {}; label = T(label);
  const f = o.font || F.UI(22, 700), tw = measure(label, f), iw = icon ? (o.iconW || 34) : 0, w = tw + iw + 40, h = o.h || 46;
  const x0 = o.anchor === 'start' ? (HE ? x - w : x) : x - w / 2;
  ctx.save(); rrect(x0, y - h / 2, w, h, 999); ctx.fillStyle = hx(C.panel, 'e6'); ctx.fill(); ctx.strokeStyle = o.stroke || C.hair2; ctx.lineWidth = o.stroke ? 1.6 : 1; ctx.stroke(); ctx.restore();
  const ix = HE ? x0 + w - 18 - iw / 2 : x0 + 18 + iw / 2;
  if (icon) icon(ix, y);
  text(label, HE ? x0 + w - 22 - iw : x0 + 22 + iw, y + 1, col || C.text, f, HE ? 'right' : 'left');
  return { x: x0, w: w, h: h };
}
// a line made of runs laid out in reading order, each drawn on its own (so '×10' or 'a = 6,798' never reorders inside Hebrew):
// parts [[s, col, font?], ...]; x the reading-order start (anchor 'start') or the centre ('center'). Returns the width.
function runText(parts, x, y, font, anchor) {
  parts = parts.map((p) => [T(p[0]), p[1], p[2]]);
  const gap = measure(' ', font) * 1.1, ws = parts.map((p) => measure(p[0], p[2] || font)), w = ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  let cur = anchor === 'center' ? (HE ? x + w / 2 : x - w / 2) : x;
  parts.forEach((p, i) => { text(p[0], cur, y, p[1] || C.text, p[2] || font, HE ? 'right' : 'left'); cur += (HE ? -1 : 1) * (ws[i] + gap); });
  return w;
}
// seconds of motion since t0, slowing to a stop between t1 and t2 (linear ramp of the speed): angle = a0 + rate * glide(t, t0, t1, t2)
function glide(t, t0, t1, t2) {
  if (t <= t0) return 0;
  if (t2 === undefined || t <= t1) return t - t0;
  const r = t2 - t1, u = Math.min(t, t2) - t1;
  return (t1 - t0) + u - u * u / (2 * r);
}
// a satellite as a coloured dot with a soft glow of its own colour and a thin light rim
function orbDot(x, y, col, r) { r = r || 5; const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, rgba(col, 0.45)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, 2 * Math.PI); ctx.fill(); dot(x, y, r, col); circle(x, y, r, hx(C.text, 'cc'), 1.2); }
// a chapter term in F.DISP(size), centred on (x, y), with an underline (col) that draws from the reading-order start to fraction `underline`
function term(s, x, y, col, size, a, underline) {
  s = T(s); size = size || 52; const f = F.DISP(size), w = measure(s, f);
  grp(a === undefined ? 1 : a, () => {
    text(s, x, y, C.text, f);
    if (underline > 0) { const x0 = HE ? x + w / 2 : x - w / 2, x1 = HE ? x - w / 2 : x + w / 2; line(x0, y + size * 0.42, x0 + (x1 - x0) * clamp(underline), y + size * 0.42, col || C.star, 4); }
  });
  return w;
}
// ch01 formula() with per-item colours and marks. hl: {index: {col, box (colour of a rounded box around the item), under (colour of an underline),
// a (alpha of the item)}}. Always left to right. Returns {x, w, up, dn, items: [{x, w}]} (item boxes in canvas x).
function bigFormula(items, x, y, sz, col, align, hl) {
  hl = hl || {}; col = col || C.text;
  const bs = items.map((n) => mBox(n, sz)), w = bs.reduce((s, b) => s + b.w, 0), up = Math.max(0, ...bs.map((b) => b.up)), dn = Math.max(0, ...bs.map((b) => b.dn));
  const x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2, out = [];
  let cx = x0;
  bs.forEach((b, i) => {
    const h = hl[i] || {};
    grp(h.a === undefined ? 1 : h.a, () => {
      if (h.box) { ctx.save(); ctx.strokeStyle = h.box; ctx.lineWidth = 2.2; rrect(cx - 4, y - b.up - 6, b.w + 8, b.up + b.dn + 12, 8); ctx.stroke(); ctx.fillStyle = rgba(h.box.slice(0, 7), 0.12); ctx.fill(); ctx.restore(); }
      b.draw(cx, y, h.col || col);
      if (h.under) line(cx + 2, y + b.dn + 6, cx + b.w - 2, y + b.dn + 6, h.under, 3.5);
    });
    out.push({ x: cx, w: b.w }); cx += b.w;
  });
  return { x: x0, w: w, up: up, dn: dn, items: out };
}
// '10' with a raised exponent (any integer), drawn without the superscript glyphs the campus fonts lack; align of the whole label
function pow10(e, x, y, col, size, align) {
  size = size || 15; const f = F.SN(size), fe = F.SN(Math.round(size * 0.72)), es = (e < 0 ? '−' : '') + Math.abs(e);
  if (e === 0) { text('1', x, y, col, f, align); return; }
  const w1 = measure('10', f), w2 = measure(es, fe), w = w1 + w2 + 1, x0 = align === 'right' ? x - w : align === 'left' ? x : x - w / 2;
  text('10', x0, y, col, f, 'left'); text(es, x0 + w1 + 1, y - size * 0.4, col, fe, 'left');
}
// a framed plot box: o {x0, x1 (data range), y0, y1, xlog, ylog}; returns {X, Y, XI} (data -> canvas)
function plotBox(x, y, w, h, o) {
  const tx = (v) => o.xlog ? Math.log10(v) : v, ty = (v) => o.ylog ? Math.log10(v) : v;
  const P = { x: x, y: y, w: w, h: h };
  P.X = (v) => x + (tx(v) - tx(o.x0)) / (tx(o.x1) - tx(o.x0)) * w;
  P.Y = (v) => y + h - (ty(v) - ty(o.y0)) / (ty(o.y1) - ty(o.y0)) * h;
  P.XI = (px) => { const u = tx(o.x0) + (px - x) / w * (tx(o.x1) - tx(o.x0)); return o.xlog ? Math.pow(10, u) : u; };
  P.frame = () => { ctx.save(); ctx.fillStyle = rgba(C.bg2, 0.72); ctx.fillRect(x, y, w, h); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); ctx.restore(); };
  P.clip = (fn) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y - 2, w, h + 4); ctx.clip(); fn(); ctx.restore(); };
  P.curve = (f, a, b, n, col, lw, dash, upTo) => {           // y = f(v) for v from a to b (log steps on a log axis); upTo 0..1 draws part
    n = n || 120; const m = Math.max(1, Math.round(n * (upTo === undefined ? 1 : clamp(upTo))));
    P.clip(() => {
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw || 2.5; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); ctx.beginPath(); let pen = false;
      for (let k = 0; k <= m; k++) {
        const v = o.xlog ? a * Math.pow(b / a, k / n) : a + (b - a) * k / n, yv = f(v);
        if (!isFinite(yv) || (o.ylog && yv <= 0)) { pen = false; continue; }
        const X0 = P.X(v), Y0 = P.Y(o.ylog ? Math.max(yv, o.y0 / 100) : yv);
        pen ? ctx.lineTo(X0, Y0) : ctx.moveTo(X0, Y0); pen = true;
      }
      ctx.stroke(); ctx.restore();
    });
  };
  return P;
}

/* ================================================================== the globe (chapter 4's, without land) */
let K5_GRAT = null;
// o: {lat0 0, lon0 0, grid 1, bare false (no drawing, only the projection), flat 0 (0..0.3: the disc squashed top to bottom, an exaggerated oblateness)}
// G: V(lat, lon) unit vector, P(lat, lon, rho) -> {x, y, z, hid}, path(pts, col, lw, {rho, back, dash, vary}), cap, band, parallel, ring, dot
function globe(cx, cy, R, o) {
  o = o || {};
  if (!K5_GRAT) {
    K5_GRAT = [];
    for (let la = -60; la <= 60; la += 30) { const p = []; for (let lo = -180; lo <= 180; lo += 6) p.push([la, lo]); K5_GRAT.push(p); }
    for (let lo = -180; lo < 180; lo += 30) { const p = []; for (let la = -84; la <= 84; la += 6) p.push([la, lo]); K5_GRAT.push(p); }
  }
  const D = D2R, la0 = (o.lat0 || 0) * D, s0 = Math.sin(la0), c0 = Math.cos(la0), lon0 = o.lon0 || 0, sq = 1 - (o.flat || 0);
  const G = { cx: cx, cy: cy, R: R, sq: sq };
  G.V = (lat, lon) => { const la = lat * D, dl = (lon - lon0) * D, cl = Math.cos(la), sl = Math.sin(la); return [cl * Math.sin(dl), c0 * sl - s0 * cl * Math.cos(dl), s0 * sl + c0 * cl * Math.cos(dl)]; };
  G.P = (lat, lon, rho) => { const u = G.V(lat, lon), k = rho || 1, X0 = u[0] * k, Y0 = u[1] * k, Z = u[2] * k; return { x: cx + R * X0, y: cy - R * Y0 * sq, z: Z, hid: Z < 0 && X0 * X0 + Y0 * Y0 < 1 }; };
  G.path = (pts, col, lw, q) => {
    q = q || {}; const rho = q.rho || 1, P = pts.map((p) => G.P(p[0], p[1], q.vary ? p[2] : rho));
    for (let pass = 0; pass < 2; pass++) {
      if (pass === 0 && !q.back) continue;
      ctx.save(); ctx.strokeStyle = pass ? col : q.back; ctx.lineWidth = lw || 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (q.dash) ctx.setLineDash(q.dash);
      ctx.beginPath(); let pen = false;
      for (let n = 1; n < P.length; n++) {
        const a = P[n - 1], b = P[n], seen = !a.hid && !b.hid;
        const ok = pass ? seen : !seen;
        if (ok) { if (!pen) ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); pen = true; } else pen = false;
      }
      ctx.stroke(); ctx.restore();
    }
  };
  G.cap = (lat, lon, radDeg, fill, stroke, lw) => {           // a round patch on the surface (front part only, cut at the limb)
    const pts = [], c = G.V(lat, lon), ref = Math.abs(c[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    let e1 = [c[1] * ref[2] - c[2] * ref[1], c[2] * ref[0] - c[0] * ref[2], c[0] * ref[1] - c[1] * ref[0]];
    const l1 = Math.hypot(e1[0], e1[1], e1[2]); e1 = e1.map((v) => v / l1);
    const e2 = [c[1] * e1[2] - c[2] * e1[1], c[2] * e1[0] - c[0] * e1[2], c[0] * e1[1] - c[1] * e1[0]], cr = Math.cos(radDeg * D), sr = Math.sin(radDeg * D);
    for (let k = 0; k < 72; k++) {
      const a = 2 * Math.PI * k / 72, p = [0, 1, 2].map((i) => c[i] * cr + sr * (e1[i] * Math.cos(a) + e2[i] * Math.sin(a)));
      if (p[2] < 0) { const l = Math.hypot(p[0], p[1]) || 1; p[0] /= l; p[1] /= l; }
      pts.push([cx + R * p[0], cy - R * p[1] * sq]);
    }
    ctx.save(); ctx.beginPath(); pts.forEach((p, k) => (k ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
    ctx.restore();
  };
  G.parallel = (lat, col, lw, dash) => { const p = []; for (let lo = -180; lo <= 180; lo += 4) p.push([lat, lo]); G.path(p, col, lw || 1.5, { dash: dash }); };
  G.ring = (inc, node, rho, col, lw, back, dash) => G.path(K4.ring3(inc, node, 180), col, lw || 2.5, { rho: rho, back: back, dash: dash });
  G.dot = (lat, lon, rho, r, col) => { const p = G.P(lat, lon, rho); if (rho > 1 ? !p.hid : p.z >= 0) dot(p.x, p.y, r, col); return p; };
  G.disc = (fn) => { ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, R, R * sq, 0, 0, 2 * Math.PI); ctx.clip(); fn(); ctx.restore(); };
  if (!o.bare) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1, sq); earth(0, 0, R); ctx.restore();
    const ga = o.grid === undefined ? 1 : o.grid;
    if (ga > 0) G.disc(() => { for (const g of K5_GRAT) G.path(g, rgba('#ffffff', 0.09 * ga), 1); G.parallel(0, rgba('#ffffff', 0.22 * ga), 1.2); });
  }
  return G;
}

/* ================================================================== an orbit ring on the globe */
// o: {rho 1.3 (ring radius in Earth radii), col C.b, w 2.6, a 1, far 0.4 (alpha of the far half outside the disc; behind the disc it is 0.12),
//     disc 0 (alpha of the plane as a faint disc), node 0 (alpha of the ascending-node dot, C.star), eq 0 (alpha of the equatorial ring at rho, dashed),
//     sat (argument of latitude u, radians, or null), satGold 1, p 1 (share of the ring drawn from the node), trail [nodes] (earlier rings), trailA 0.3, dash}
// Returns {pt(u) -> {x, y, z, hid}, nodeP}. The scene turns the ring by changing node (degrees of longitude).
function orbit3d(G, inc, node, o) {
  o = o || {};
  const rho = o.rho || 1.3, col = o.col || C.b, i = inc * D2R, far = o.far === undefined ? 0.4 : o.far;
  const ptN = (u, nd) => { const su = Math.sin(u), cu = Math.cos(u); return G.P(Math.asin(clamp(Math.sin(i) * su, -1, 1)) / D2R, nd + Math.atan2(Math.cos(i) * su, cu) / D2R, rho); };
  const pt = (u) => ptN(u, node);
  const ring = (nd, c, lw, alpha, p, dash) => {
    const n = 160, m = Math.max(2, Math.round(n * (p === undefined ? 1 : clamp(p)))), P = [];
    for (let k = 0; k <= m; k++) P.push(ptN(2 * Math.PI * k / n, nd));
    const style = (a, b) => (a.z >= 0 && b.z >= 0) || (!a.hid && !b.hid && (a.z >= 0 || b.z >= 0)) ? 1 : (a.hid || b.hid) ? 0.12 : far;
    grp(alpha, () => {
      let k = 1;
      while (k < P.length) {
        const st = style(P[k - 1], P[k]); ctx.save(); ctx.strokeStyle = c; ctx.globalAlpha *= st; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
        ctx.beginPath(); ctx.moveTo(P[k - 1].x, P[k - 1].y);
        while (k < P.length && style(P[k - 1], P[k]) === st) { ctx.lineTo(P[k].x, P[k].y); k++; }
        ctx.stroke(); ctx.restore();
      }
    });
  };
  const a = o.a === undefined ? 1 : o.a;
  grp(a, () => {
    if (o.eq) grp(o.eq, () => { const P = []; for (let lo = -180; lo <= 180; lo += 3) P.push([0, lo]); G.path(P, hx(C.muted, 'aa'), 1.4, { rho: rho, dash: [5, 6], back: rgba(C.muted, 0.15) }); });
    if (o.disc) grp(o.disc, () => { ctx.save(); ctx.fillStyle = rgba(col, 0.13); ctx.beginPath(); for (let k = 0; k <= 96; k++) { const p = pt(2 * Math.PI * k / 96); k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y); } ctx.fill(); ctx.restore(); });
    (o.trail || []).forEach((nd, j, arr) => ring(nd, col, 1.6, (o.trailA === undefined ? 0.3 : o.trailA) * (0.4 + 0.6 * (j + 1) / arr.length)));
    ring(node, col, o.w || 2.6, 1, o.p, o.dash);
    if (o.node) grp(o.node, () => { const p = pt(0); if (!p.hid) { dot(p.x, p.y, 6.5, C.star); circle(p.x, p.y, 6.5, C.text, 1.4); } });
    if (o.sat !== undefined && o.sat !== null) { const p = pt(o.sat); if (!p.hid) sat(p.x, p.y, o.satGold === undefined ? 1 : o.satGold); }
  });
  return { pt: pt, nodeP: pt(0) };
}

/* ================================================================== the Earth with its belt, from the side */
// o: {flat 0..1 (the squashed Earth, exaggerated: 1 = 20 % wider than tall), belt 0..1 (the squashed Earth shown as a sphere plus a belt, C.b),
//     axis 1, eqLine 0 (alpha of the dashed equatorial plane), satLat (deg) null = no satellite, satR 1.55 (orbit radius / R), orbit 0 (alpha of the ring, edge-on: a line),
//     pullA 0 (the long pull toward the centre, C.a), pullB 0 (the small sideways pull toward the equatorial plane, C.b), lenA 74, lenB from the latitude}
// Returns {sat: [x, y], A: [x, y] (tip of the centre pull), B: [x, y] (tip of the sideways pull), ex (half width of the squashed Earth)}
function beltEarth(cx, cy, R, o) {
  o = o || {};
  const f = 0.2 * (o.flat || 0), ex = R * (1 + f), belt = o.belt || 0;
  if (o.eqLine) grp(o.eqLine, () => line(cx - R * 2.3, cy, cx + R * 2.3, cy, hx(C.muted, 'bb'), 1.4, [6, 6]));
  if (o.axis !== 0) grp(o.axis === undefined ? 1 : o.axis, () => { line(cx, cy - R * 1.32, cx, cy + R * 1.32, hx(C.ink2, '88'), 1.4, [3, 5]); arrow(cx, cy - R * 1.2, cx, cy - R * 1.36, hx(C.ink2, 'aa'), 1.6); });
  if (o.orbit) grp(o.orbit, () => { const rs = R * (o.satR || 1.55); circle(cx, cy, rs, rgba(C.a, 0.5), 1.4, [4, 6]); });
  // the squashed Earth: an ellipse; with belt > 0 the part outside the sphere turns into the orange belt
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1 + f, 1); earth(0, 0, R); ctx.restore();
  if (belt > 0 && f > 0) grp(belt, () => {
    ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, ex, R, 0, 0, 2 * Math.PI); ctx.moveTo(cx + R, cy); ctx.arc(cx, cy, R, 0, 2 * Math.PI, true);
    ctx.fillStyle = rgba(C.b, 0.75); ctx.fill('evenodd'); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.clip();
    const g = ctx.createLinearGradient(0, cy - R * 0.22, 0, cy + R * 0.22); g.addColorStop(0, rgba(C.b, 0)); g.addColorStop(0.5, rgba(C.b, 0.42)); g.addColorStop(1, rgba(C.b, 0));
    ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R * 0.22, 2 * R, R * 0.44); ctx.restore();
    circle(cx, cy, R, hx(C.a, 'aa'), 1.5, [5, 4]);
  });
  const out = { ex: ex };
  if (o.satLat !== undefined && o.satLat !== null) {
    const la = o.satLat * D2R, rs = R * (o.satR || 1.55), sx = cx + rs * Math.cos(la), sy = cy - rs * Math.sin(la);
    out.sat = [sx, sy];
    const lA = o.lenA || 74, ua = [(cx - sx) / rs, (cy - sy) / rs];
    out.A = [sx + ua[0] * lA, sy + ua[1] * lA];
    if (o.pullA) grp(o.pullA, () => arrow(sx, sy, out.A[0], out.A[1], C.a, 3.5));
    const lB = o.lenB === undefined ? 46 * Math.abs(Math.sin(2 * la)) : o.lenB, ub = [Math.sin(la), Math.cos(la)], sgn = o.satLat >= 0 ? 1 : -1;
    out.B = [sx + ub[0] * lB * sgn, sy + ub[1] * lB * sgn];
    if (o.pullB && lB > 1) grp(o.pullB, () => arrow(sx, sy, out.B[0], out.B[1], C.b, 3.5));
    sat(sx, sy, 1);
  }
  return out;
}

/* ================================================================== a spinning top */
// (x, y) the tip on the table; s scale. o: {phi (rad, where the axis leans: the precession angle), tilt 22 (deg from upright), spin (rad, turns the stripes),
//     cone 0 (alpha of the dashed circle the axis top traces), push 0 (alpha of the sideways push at the top, C.b), table 1, col C.a}
function spinTop(x, y, s, o) {
  o = o || {}; s = s || 1;
  const L = 96 * s, tl = (o.tilt === undefined ? 22 : o.tilt) * D2R, ph = o.phi || 0, col = o.col || C.a;
  const P = (u) => [x + u * L * Math.sin(tl) * Math.cos(ph), y - u * L * Math.cos(tl) + u * L * Math.sin(tl) * Math.sin(ph) * 0.28];
  if (o.table !== 0) line(x - 110 * s, y + 2, x + 110 * s, y + 2, hx(C.ink2, '88'), 2);
  if (o.cone) grp(o.cone, () => { ctx.save(); ctx.strokeStyle = rgba(C.star, 0.7); ctx.lineWidth = 1.6; ctx.setLineDash([4, 5]); ctx.beginPath(); ctx.ellipse(x, y - L * Math.cos(tl), L * Math.sin(tl), L * Math.sin(tl) * 0.28, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); });
  const top = P(1), mid = P(0.58), ang = Math.atan2(top[1] - y, top[0] - x), rx = 40 * s, ry = 40 * s * (0.3 + 0.25 * Math.abs(Math.sin(ph) * Math.sin(tl)));
  const nx = Math.cos(ang + Math.PI / 2), ny = Math.sin(ang + Math.PI / 2);
  ctx.save();
  const g = ctx.createLinearGradient(mid[0] - nx * rx, mid[1] - ny * rx, mid[0] + nx * rx, mid[1] + ny * rx); g.addColorStop(0, mix(col, C.sky, 0.55)); g.addColorStop(0.5, col); g.addColorStop(1, mix(col, C.sky, 0.6));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(mid[0] - nx * rx, mid[1] - ny * rx); ctx.lineTo(mid[0] + nx * rx, mid[1] + ny * rx); ctx.closePath(); ctx.fill();
  ctx.translate(mid[0], mid[1]); ctx.rotate(ang + Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, 2 * Math.PI); ctx.fillStyle = mix(col, '#ffffff', 0.25); ctx.fill();
  ctx.strokeStyle = rgba(C.sky, 0.5); ctx.lineWidth = 1.2; ctx.stroke();
  for (let k = 0; k < 3; k++) { const a = (o.spin || 0) + k * 2 * Math.PI / 3; if (Math.sin(a) < 0) continue; dot(rx * 0.8 * Math.cos(a), ry * 0.8 * Math.sin(a), 3 * s, rgba(C.sky, 0.7)); }
  ctx.restore();
  line(mid[0], mid[1], top[0], top[1], C.ink2, 4 * s);
  if (o.push) grp(o.push, () => { const d = [-Math.sin(ph), Math.cos(ph) * 0.28], l = Math.hypot(d[0], d[1]) || 1; arrow(top[0], top[1], top[0] + d[0] / l * 34 * s, top[1] + d[1] / l * 34 * s, C.b, 3); });
  return { top: top, mid: mid };
}

/* ================================================================== how fast the plane turns (topic 1) */
// o: {mode 'alt' (|degrees a day| against altitude 200..36,000 km, log) | 'inc' (signed, against inclination 0..180°), inc 51.6, h 420,
//     upTo 1 (share of the curve drawn), col C.b, a 1, axes 1, words 1 (alpha of 'westward' / 'eastward' in 'inc' mode)}
// The book's formula (K5.bookNode, a = 6,378 km + altitude). Returns the plot P (P.X, P.Y) and P.rate(h, inc).
function nodeRateGraph(x, y, w, h, o) {
  o = o || {};
  const alt = o.mode !== 'inc', rate = (hh, ii) => K5.bookNode(K4.RE_EQ + hh, ii, 0);
  const P = alt ? plotBox(x, y, w, h, { x0: 200, x1: 36000, xlog: true, y0: 0, y1: 7 }) : plotBox(x, y, w, h, { x0: 0, x1: 180, y0: -9, y1: 9 });
  P.rate = rate;
  grp(o.a === undefined ? 1 : o.a, () => {
    grp(o.axes === undefined ? 1 : o.axes, () => {
      P.frame();
      if (alt) {
        [200, 500, 1000, 2000, 5000, 10000, 20000, 36000].forEach((v) => { line(P.X(v), y + h, P.X(v), y + h + 5, C.muted, 1); text(K4.fmt(v), P.X(v), y + h + 16, C.muted, F.SN(13)); });
        for (let v = 0; v <= 6; v += 2) { line(x, P.Y(v), x + w, P.Y(v), rgba('#ffffff', 0.06), 1); text(v + '°', x - 8, P.Y(v), C.muted, F.SN(13), 'right'); }
        text(T('altitude, km'), x + w / 2, y + h + 38, C.muted, F.UI(16, 600));
      } else {
        for (let v = 0; v <= 180; v += 30) { line(P.X(v), y + h, P.X(v), y + h + 5, C.muted, 1); text(v + '°', P.X(v), y + h + 16, C.muted, F.SN(13)); }
        for (let v = -8; v <= 8; v += 4) { line(x, P.Y(v), x + w, P.Y(v), rgba('#ffffff', v ? 0.06 : 0.3), v ? 1 : 1.4); text(signed(v, 0) + '°', x - 8, P.Y(v), C.muted, F.SN(13), 'right'); }
        text(T('inclination'), x + w / 2, y + h + 38, C.muted, F.UI(16, 600));
        grp(o.words === undefined ? 1 : o.words, () => { text(T('eastward'), x + w * 0.56, y + 18, C.c, F.UI(16, 700), 'left'); text(T('westward'), x + w * 0.44, y + h - 18, C.d, F.UI(16, 700), 'right'); });
      }
      ctx.save(); ctx.translate(x - 44, y + h / 2); ctx.rotate(-Math.PI / 2); text(T('degrees a day'), 0, 0, C.muted, F.UI(16, 600)); ctx.restore();
    });
    const inc = o.inc === undefined ? 51.6 : o.inc, hh = o.h === undefined ? 420 : o.h;
    if (alt) P.curve((v) => Math.abs(rate(v, inc)), 200, 36000, 160, o.col || C.b, 3, null, o.upTo);
    else P.curve((v) => rate(hh, v), 0, 180, 160, o.col || C.b, 3, null, o.upTo);
  });
  return P;
}

/* ================================================================== an orbit seen face-on (chapter 4's) */
// o: {fx, fy (the focus), k px/km, a km, e, dir (math angle of the apogee from the focus, default π), exag 1, earth true, earthR, orbit 1, col C.e, w 2.4, dash,
//     dots 0, nDots 24, dotCol, halves 0, sectors [{M0, M1, col}], sat (mean anomaly or null), satA 1, glow 0}
function orbitFace(o) {
  const a = o.a, e = Math.min(0.97, (o.e || 0) * (o.exag || 1)), k = o.k, dir = o.dir === undefined ? Math.PI : o.dir;
  const ax = [Math.cos(dir), -Math.sin(dir)], ay = [-ax[1], ax[0]];
  const ptE = (E) => { const q = K4.ellPoint(a, e, E); return [o.fx - (q[0] * ax[0] + q[1] * ay[0]) * k, o.fy - (q[0] * ax[1] + q[1] * ay[1]) * k]; };
  const pt = (Mm) => ptE(K4.kepler(Mm, e));
  const centre = [o.fx + ax[0] * a * e * k, o.fy + ax[1] * a * e * k];
  const path = (E0, E1, n) => { ctx.beginPath(); for (let j = 0; j <= n; j++) { const p = ptE(E0 + (E1 - E0) * j / n); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } };
  if (o.glow) grp(o.glow, () => { ctx.save(); ctx.strokeStyle = rgba(C.ice, 0.35); ctx.lineWidth = 12; ctx.shadowColor = C.ice; ctx.shadowBlur = 14; path(0, 2 * Math.PI, 120); ctx.stroke(); ctx.restore(); });
  (o.sectors || []).forEach((s) => { ctx.save(); ctx.fillStyle = s.col || rgba(C.star, 0.35); ctx.beginPath(); ctx.moveTo(o.fx, o.fy); for (let j = 0; j <= 24; j++) { const p = pt(s.M0 + (s.M1 - s.M0) * j / 24); ctx.lineTo(p[0], p[1]); } ctx.closePath(); ctx.fill(); ctx.restore(); });
  if (o.halves) grp(o.halves, () => { const L = a * Math.sqrt(1 - e * e) * k + 26; line(centre[0] - ay[0] * L, centre[1] - ay[1] * L, centre[0] + ay[0] * L, centre[1] + ay[1] * L, C.muted, 1.4, [5, 5]); });
  if (o.orbit !== 0) grp(o.orbit === undefined ? 1 : o.orbit, () => { ctx.save(); ctx.strokeStyle = o.col || C.e; ctx.lineWidth = o.w || 2.4; if (o.dash) ctx.setLineDash(o.dash); path(0, 2 * Math.PI, 160); ctx.stroke(); ctx.restore(); });
  if (o.earth !== false) earth(o.fx, o.fy, o.earthR || RE * k);
  if (o.dots) grp(o.dots, () => { const n = o.nDots || 24; for (let j = 0; j < n; j++) { const p = pt(2 * Math.PI * (j + 0.5) / n); dot(p[0], p[1], o.dotR || 4, o.dotCol ? o.dotCol(j, K4.kepler(2 * Math.PI * (j + 0.5) / n, e)) : C.e); } });
  if (o.sat !== undefined && o.sat !== null) grp(o.satA === undefined ? 1 : o.satA, () => { const p = pt(o.sat); sat(p[0], p[1], 1); });
  return { pt: pt, ptE: ptE, centre: centre, apo: ptE(Math.PI), peri: ptE(0), ax: ax, ay: ay, e: e };
}
// the orbit plane face-on with the equator's line (chapter 4's). o: {cx, cy, k, a, e, rot (math angle of the apogee, default π/2), ghost 0, squash 0,
//     equator 1, eqHalf 300, col C.b, w 2.6, sat, earth true}
function planeView(o) {
  const rot = o.rot === undefined ? Math.PI / 2 : o.rot, Rr = RE * o.k;
  if (o.equator !== 0) grp(o.equator === undefined ? 1 : o.equator, () => { line(o.cx - (o.eqHalf || 300), o.cy, o.cx + (o.eqHalf || 300), o.cy, hx(C.muted, 'aa'), 1.2, [5, 6]); });
  if (o.ghost) grp(o.ghost, () => orbitFace({ fx: o.cx, fy: o.cy, k: o.k, a: o.a, e: o.e, dir: Math.PI / 2, earth: false, col: C.muted, w: 1.4, dash: [5, 6] }));
  const f = orbitFace({ fx: o.cx, fy: o.cy, k: o.k, a: o.a, e: o.e, dir: rot, earth: false, col: o.col || C.b, w: o.w || 2.6, sat: o.sat });
  if (o.earth !== false) {
    const sq = o.squash || 0;
    ctx.save(); ctx.translate(o.cx, o.cy); ctx.scale(1 + 0.18 * sq, 1 - 0.18 * sq); earth(0, 0, Rr); ctx.restore();
    if (sq > 0) grp(sq, () => { ctx.save(); ctx.translate(o.cx, o.cy); ctx.scale(1 + 0.18 * sq, 1 - 0.18 * sq); ctx.strokeStyle = rgba(C.b, 0.8); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, Rr - 2, -0.35, 0.35); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, Rr - 2, Math.PI - 0.35, Math.PI + 0.35); ctx.stroke(); ctx.restore(); });
  }
  return f;
}

/* ================================================================== the rosette (topic 2): the ellipse turning inside its plane */
// The plane face-on, the Earth at the focus (cx, cy). o: {a px, e, w0 (deg, math angle of the first perigee), step (deg the perigee moves per lap; 0 = a closed
//     ellipse), laps (how far the satellite has gone, in laps), from 0, col C.a, lw 2.2, trail 1 (alpha of the path; older laps fade), keep 1 (how many laps stay bright),
//     ghost 0 (alpha of the first ellipse, dashed), peri 0 (alpha of the perigee dots, C.d), nums true, apsides 0 (alpha of the line of apsides now, C.star),
//     earthR 40, belt 0 (alpha of the belt on the Earth), flat 0, sat true}
// Returns {pos(s) [x, y], peri(k) [x, y], w(s) (deg), apo(s)}
function rosette(cx, cy, o) {
  const a = o.a, e = o.e, w0 = o.w0 === undefined ? -25 : o.w0, step = o.step || 0, laps = o.laps || 0, from = o.from || 0, col = o.col || C.a;
  const wOf = (s) => w0 + step * s;
  const pos = (s) => { const E = K4.kepler(2 * Math.PI * s, e), nu = K4.trueAnom(E, e), r = a * (1 - e * Math.cos(E)), an = wOf(s) * D2R + nu; return [cx + r * Math.cos(an), cy - r * Math.sin(an)]; };
  const periAt = (k) => { const an = wOf(k) * D2R, r = a * (1 - e); return [cx + r * Math.cos(an), cy - r * Math.sin(an)]; };
  const apoAt = (s) => { const an = wOf(s) * D2R + Math.PI, r = a * (1 + e); return [cx + r * Math.cos(an), cy - r * Math.sin(an)]; };
  const ell = (s, c, lw, dash, al) => grp(al, () => { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); for (let j = 0; j <= 120; j++) { const E = 2 * Math.PI * j / 120, q = K4.ellPoint(a, e, E), an = wOf(s) * D2R; const X0 = cx + q[0] * Math.cos(an) - q[1] * Math.sin(an), Y0 = cy - (q[0] * Math.sin(an) + q[1] * Math.cos(an)); j ? ctx.lineTo(X0, Y0) : ctx.moveTo(X0, Y0); } ctx.closePath(); ctx.stroke(); ctx.restore(); });
  if (o.ghost) ell(from, C.muted, 1.4, [5, 6], o.ghost);
  const tr = o.trail === undefined ? 1 : o.trail, keep = o.keep || 1;
  if (tr > 0 && laps > from) {
    const n0 = Math.floor(from * 120), n1 = Math.floor(laps * 120);
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = o.lw || 2.2; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    for (let j = n0; j < n1; j += 6) {
      const age = (laps - (j + 6) / 120), al = age < keep ? 1 : Math.max(0.28, 1 - 0.3 * (age - keep));
      ctx.globalAlpha = tr * al; ctx.beginPath(); const p0 = pos(j / 120); ctx.moveTo(p0[0], p0[1]);
      for (let q = j + 1; q <= Math.min(j + 6, n1); q++) { const p = pos(q / 120); ctx.lineTo(p[0], p[1]); }
      if (j + 6 > n1) { const p = pos(laps); ctx.lineTo(p[0], p[1]); }
      ctx.stroke();
    }
    ctx.restore();
  }
  if (o.apsides) grp(o.apsides, () => { const p = periAt(laps), q = apoAt(laps); line(p[0], p[1], q[0], q[1], C.star, 2.2, [7, 5]); });
  const sq = 1 - 0.16 * (o.flat || 0), er = o.earthR || 40;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(1 / sq, sq); earth(0, 0, er); ctx.restore();
  if (o.belt) grp(o.belt, () => { ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = rgba(C.b, 0.85); ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, er / sq + 3, er * 0.22, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); });
  if (o.peri) grp(o.peri, () => {
    for (let k = Math.ceil(from); k <= Math.floor(laps + 1e-6); k++) {
      const p = periAt(k); dot(p[0], p[1], 6, C.d); circle(p[0], p[1], 6, C.text, 1.2);
      if (o.nums !== false && step) { const an = wOf(k) * D2R; text(String(k - Math.ceil(from) + 1), p[0] + 20 * Math.cos(an), p[1] - 20 * Math.sin(an), C.d, F.SN(15)); }
    }
  });
  if (o.sat !== false && laps > 0) { const p = pos(laps); sat(p[0], p[1], 1); }
  return { pos: pos, peri: periAt, apo: apoAt, w: wOf };
}

/* ================================================================== the bracket (4 − 5 sin² i) against inclination (topic 2) */
// o: {upTo 180 (the curve drawn up to this inclination), inc (a dot on the curve) or null, zeros 0 (alpha of the 63.4° line), zeros2 0 (the 116.6° line),
//     fills 0 (alpha: forward stretches C.c, the backward one C.d, with their words), cos 0 (alpha of the plane's cosine curve, C.b, scaled), extra [{k, col, a}],
//     col C.a, a 1}
function bracketGraph(x, y, w, h, o) {
  o = o || {};
  const P = plotBox(x, y, w, h, { x0: 0, x1: 180, y0: -2.4, y1: 4.6 }), br = (i) => { const s = Math.sin(i * D2R); return 4 - 5 * s * s; };
  P.br = br;
  grp(o.a === undefined ? 1 : o.a, () => {
    P.frame();
    for (let v = 0; v <= 180; v += 30) { line(P.X(v), y + h, P.X(v), y + h + 5, C.muted, 1); text(v + '°', P.X(v), y + h + 16, C.muted, F.SN(13)); }
    [4, 2, 0, -2].forEach((v) => { line(x, P.Y(v), x + w, P.Y(v), rgba('#ffffff', v ? 0.06 : 0.32), v ? 1 : 1.5); text((v < 0 ? '−' : '') + Math.abs(v), x - 8, P.Y(v), C.muted, F.SN(13), 'right'); });
    text(T('inclination'), x + w / 2, y + h + 38, C.muted, F.UI(16, 600));
    if (o.fills) grp(o.fills, () => {
      P.clip(() => {
        const band = (i0, i1, c) => { ctx.save(); ctx.fillStyle = rgba(c, 0.28); ctx.beginPath(); ctx.moveTo(P.X(i0), P.Y(0)); for (let v = i0; v <= i1 + 1e-6; v += 0.5) ctx.lineTo(P.X(v), P.Y(br(v))); ctx.lineTo(P.X(i1), P.Y(0)); ctx.closePath(); ctx.fill(); ctx.restore(); };
        band(0, K5.I_CRIT, C.c); band(K5.I_CRIT, 180 - K5.I_CRIT, C.d); band(180 - K5.I_CRIT, 180, C.c);
      });
      text(T('forward'), P.X(22), P.Y(0.45), C.c, F.UI(16, 700)); text(T('forward'), P.X(158), P.Y(0.45), C.c, F.UI(16, 700));
      text(T('backward'), P.X(90), P.Y(-1.6), C.d, F.UI(16, 700));
    });
    (o.extra || []).forEach((c) => grp(c.a === undefined ? 1 : c.a, () => P.curve((v) => c.k * br(v), 0, 180, 120, c.col || C.ink2, 2, c.dash || [6, 5])));
    if (o.cos) grp(o.cos, () => P.curve((v) => 2 * Math.cos(v * D2R), 0, 180, 120, C.b, 2.5));
    [[o.zeros, K5.I_CRIT], [o.zeros2, 180 - K5.I_CRIT]].forEach((z) => { if (z[0]) grp(z[0], () => { line(P.X(z[1]), y, P.X(z[1]), y + h, hx(C.star, 'cc'), 1.6, [6, 5]); tagPad(ltr(K4.fmt(z[1], 1) + '°'), P.X(z[1]), y + 16, C.star, F.SN(15)); }); });
    P.curve(br, 0, 180, 180, o.col || C.a, 3, null, (o.upTo === undefined ? 180 : o.upTo) / 180);
    if (o.inc !== undefined && o.inc !== null) { const X0 = P.X(o.inc), Y0 = P.Y(br(o.inc)); dot(X0, Y0, 7, C.star); circle(X0, Y0, 7, C.text, 1.4); }
  });
  return P;
}

/* ================================================================== who rules at which altitude (topic 2) */
// Accelerations relative to the Earth's gravity at that altitude, for a typical satellite (1 m² per 100 kg), both axes log (each y tick a factor of 100).
// o: {upTo 1 (curves drawn from the left), lit {j2, moon, sun, srp, drag} (alphas, default 1), names 1, marker (altitude km) or null, markerA 1, sum 0 (alpha of the
//     dashed 'Moon + Sun' curve), f K5.F_MID, a 1}. Returns the plot P with P.rel(key, h).
const WHO_ROWS = [['j2', 'oblateness', 'b'], ['moon', 'the Moon', 'e'], ['sun', 'the Sun', 'flare'], ['srp', 'radiation pressure', 'muted'], ['drag', 'drag', 'd']];
function whoGraph(x, y, w, h, o) {
  o = o || {};
  const P = plotBox(x, y, w, h, { x0: 200, x1: 40000, xlog: true, y0: 1e-14, y1: 1e-2, ylog: true }), f = o.f || K5.F_MID;
  P.rel = (key, hh) => { const A = K5.accels(hh, f); return key === 'sum' ? (A.moon + A.sun) / A.g : A[key] / A.g; };
  const lit = o.lit || {};
  grp(o.a === undefined ? 1 : o.a, () => {
    P.frame();
    [200, 500, 1000, 2000, 5000, 10000, 20000, 40000].forEach((v) => { line(P.X(v), y + h, P.X(v), y + h + 5, C.muted, 1); text(K4.fmt(v), P.X(v), y + h + 16, C.muted, F.SN(13)); });
    for (let e = -14; e <= -2; e += 2) { line(x, P.Y(Math.pow(10, e)), x + w, P.Y(Math.pow(10, e)), rgba('#ffffff', 0.06), 1); pow10(e, x - 8, P.Y(Math.pow(10, e)), C.muted, 14, 'right'); }
    text(T('altitude, km'), x + w / 2, y + h + 38, C.muted, F.UI(16, 600));
    tagPad('size relative to gravity', x + 10, y + 18, C.muted, F.UI(15, 600), 'left');
    if (o.sum) grp(o.sum, () => P.curve((v) => P.rel('sum', v), 200, 40000, 140, C.e, 2, [6, 5], o.upTo));
    WHO_ROWS.forEach((r) => { const al = lit[r[0]] === undefined ? 1 : lit[r[0]]; grp(al, () => P.curve((v) => P.rel(r[0], v), 200, 40000, 160, C[r[2]], r[0] === 'srp' ? 2.2 : 3, null, o.upTo)); });
    if (o.names !== 0) grp(o.names === undefined ? 1 : o.names, () => {
      const at = { j2: [2500, -1, 'left'], moon: [600, 1, 'left'], sun: [600, -1, 'left'], srp: [2600, -1, 'left'], drag: [330, -1, 'right'] };
      WHO_ROWS.forEach((r) => {
        const al = lit[r[0]] === undefined ? 1 : lit[r[0]], q = at[r[0]], X0 = P.X(q[0]), Y0 = P.Y(P.rel(r[0], q[0])) - q[1] * 18;
        if (al > 0.05) tagPad(r[1], X0, Y0, C[r[2]] === C.muted ? C.ink2 : C[r[2]], F.UI(15, 700), q[2] === 'right' ? 'right' : 'left', Math.min(1, al * 1.2) * (o.upTo === undefined ? 1 : clamp((o.upTo - 0.1) * 3)));
      });
    });
    if (o.marker !== undefined && o.marker !== null) grp(o.markerA === undefined ? 1 : o.markerA, () => {
      const X0 = P.X(o.marker); line(X0, y, X0, y + h, hx(C.star, 'cc'), 2, [6, 5]);
      WHO_ROWS.forEach((r) => { const al = lit[r[0]] === undefined ? 1 : lit[r[0]], v = P.rel(r[0], o.marker); if (al > 0.3 && v > 1e-14) { dot(X0, P.Y(v), 5.5, C[r[2]]); circle(X0, P.Y(v), 5.5, C.text, 1.2); } });
    });
  });
  return P;
}

/* ================================================================== the Earth from above the north pole (chapter 4's) */
// o: {cx, cy, k px/km, earthAng, view 0, station 1, spoke 0, spokeKm, spokeSolid, spokeCol, spokeW, rings [{km, col, w, a, dash}], sats [{ang, km, col, a, r, halo}]}
function poleView(o) {
  const k = o.k, cx = o.cx, cy = o.cy, v = o.view || 0, Rr = K4.RE_EQ * k;
  const P = (ang, km) => { const r = (K4.RE_EQ + km) * k; return [cx + r * Math.cos(ang - v), cy - r * Math.sin(ang - v)]; };
  (o.rings || []).forEach((r) => grp(r.a === undefined ? 1 : r.a, () => circle(cx, cy, (K4.RE_EQ + r.km) * k, r.col || C.b, r.w || 2, r.dash)));
  const st = o.earthAng || 0;
  if (o.spoke) grp(o.spoke, () => { const A = P(st, 0), B = P(st, o.spokeKm || 60000); line(A[0], A[1], B[0], B[1], o.spokeCol || hx(C.star, 'cc'), o.spokeW || 1.8, o.spokeSolid ? null : [6, 6]); });
  globe(cx, cy, Rr, { lat0: 90, lon0: 35 - (st - v + Math.PI / 2) / D2R, grid: 0.6 });
  if (o.station) grp(o.station, () => { const A = P(st, 0), u = [Math.cos(st - v), -Math.sin(st - v)]; line(A[0] - u[0] * 5, A[1] - u[1] * 5, A[0] + u[0] * 6, A[1] + u[1] * 6, C.star, 3.5); dot(A[0], A[1], 3.2, C.starHot); });
  (o.sats || []).forEach((s) => grp(s.a === undefined ? 1 : s.a, () => {
    const p = P(s.ang, s.km);
    if (s.halo !== false) { const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 16); g.addColorStop(0, rgba(C.star, 0.4)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], 16, 0, 2 * Math.PI); ctx.fill(); }
    dot(p[0], p[1], s.r || 5.5, s.col || C.b); circle(p[0], p[1], s.r || 5.5, hx(C.text, 'aa'), 1);
  }));
  return { P: P, stAng: st, R: Rr };
}

/* ================================================================== the flat map (chapter 4's, without land) */
// o: {lon0 0, lat0 0, scale w/360, grid 1, labels false, sea 1}. M: X(lon), Y(lat), xy, clip, track(pts, col, lw, dash, alpha), dot, parallel, meridian
function worldMap(x, y, w, h, o) {
  o = o || {};
  const s = o.scale || w / 360, lon0 = o.lon0 || 0, lat0 = o.lat0 || 0;
  const M = { x: x, y: y, w: w, h: h, s: s, lon0: lon0, lat0: lat0 };
  M.X = (lon) => x + w / 2 + K4.wrap(lon - lon0) * s;
  M.Y = (lat) => y + h / 2 - (lat - lat0) * s;
  M.xy = (lat, lon) => [M.X(lon), M.Y(lat)];
  M.clip = (fn) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn(); ctx.restore(); };
  M.clip(() => {
    ctx.fillStyle = rgba(C.bg2, o.sea === undefined ? 0.92 : o.sea); ctx.fillRect(x, y, w, h);
    ctx.fillStyle = rgba(C.a, 0.05); ctx.fillRect(x, y, w, h);
    const ga = o.grid === undefined ? 1 : o.grid;
    if (ga > 0) {
      ctx.lineWidth = 1; ctx.strokeStyle = rgba('#ffffff', 0.07 * ga); ctx.beginPath();
      for (let v = -180; v <= 180; v += 30) { const X0 = M.X(v); ctx.moveTo(X0, y); ctx.lineTo(X0, y + h); }
      for (let v = -60; v <= 60; v += 30) if (v) { ctx.moveTo(x, M.Y(v)); ctx.lineTo(x + w, M.Y(v)); }
      ctx.stroke();
      ctx.strokeStyle = rgba('#ffffff', 0.26 * ga); ctx.beginPath(); ctx.moveTo(x, M.Y(0)); ctx.lineTo(x + w, M.Y(0)); ctx.stroke();
    }
  });
  ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); ctx.restore();
  if (o.labels) for (let v = -60; v <= 60; v += 30) if (M.Y(v) > y + 10 && M.Y(v) < y + h - 10) text(Math.abs(v) + '°', x + 6, M.Y(v) - 10, C.muted, F.SN(13), 'left');
  M.track = (pts, col, lw, dash, alpha) => {
    if (!pts || pts.length < 2) return;
    M.clip(() => {
      if (alpha !== undefined) ctx.globalAlpha *= alpha;
      ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(M.X(pts[0][1]), M.Y(pts[0][0]));
      for (let q = 1; q < pts.length; q++) {
        const A = pts[q - 1], B = pts[q]; let d = B[1] - A[1];
        if (d > 180) d -= 360; else if (d < -180) d += 360;
        if (Math.abs(d) > 100) { ctx.moveTo(M.X(B[1]), M.Y(B[0])); continue; }
        const rel = K4.wrap(A[1] - lon0), end = rel + d;
        if (end > 180 || end < -180) { const edge = end > 180 ? 180 : -180, f = (edge - rel) / d, latE = A[0] + (B[0] - A[0]) * f; ctx.lineTo(x + w / 2 + edge * s, M.Y(latE)); ctx.moveTo(x + w / 2 - edge * s, M.Y(latE)); }
        ctx.lineTo(M.X(B[1]), M.Y(B[0]));
      }
      ctx.stroke();
    });
  };
  M.dot = (lat, lon, r, col) => dot(M.X(lon), M.Y(lat), r, col);
  M.parallel = (lat, col, lw, dash) => M.clip(() => line(x, M.Y(lat), x + w, M.Y(lat), col, lw || 1.5, dash));
  M.meridian = (lon, col, lw, dash) => M.clip(() => line(M.X(lon), y, M.X(lon), y + h, col, lw || 1.5, dash));
  return M;
}
// a small altitude ruler (a reminder tile): the Earth's edge at x, LEO, MEO and the GEO ring along w px (square-root scale, not to scale)
function altRulerMini(x, y, w, o) {
  o = o || {}; const Xh = (hk) => x + 18 + (w - 30) * Math.sqrt(hk / 36000);
  ctx.save(); ctx.beginPath(); ctx.arc(x - 60, y, 78, -0.5, 0.5); ctx.fillStyle = rgba(C.a, 0.35); ctx.fill(); ctx.strokeStyle = hx(C.a, '88'); ctx.stroke(); ctx.restore();
  line(x + 18, y, x + w, y, C.line, 2);
  [[1000, 'LEO', C.a], [20200, 'MEO', C.c], [35786, 'GEO', C.e]].forEach((q) => { line(Xh(q[0]), y - 7, Xh(q[0]), y + 7, q[2], 2.5); text(q[1], Xh(q[0]), y - 22, q[2], F.SN(15)); });
  return Xh;
}

/* ================================================================== glyphs (chapter 4's) */
function sunDisc(x, y, r, col) {             // the Sun (C.flare core, gold rays)
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, rgba(C.flare, 0.45)); g.addColorStop(1, rgba(C.flare, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, 2 * Math.PI); ctx.fill();
  dot(x, y, r, col || C.flare); dot(x - r * 0.25, y - r * 0.25, r * 0.55, rgba(C.starHot, 0.6));
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(x + Math.cos(a) * (r + 3), y + Math.sin(a) * (r + 3), x + Math.cos(a) * (r + 3 + r * 0.6), y + Math.sin(a) * (r + 3 + r * 0.6), C.star, 1.6); }
}
function moonIcon(x, y, r) { dot(x, y, r, '#c9ced8'); dot(x - r * 0.3, y - r * 0.2, r * 0.22, '#a9aeb8'); dot(x + r * 0.35, y + r * 0.3, r * 0.15, '#a9aeb8'); }
function dishIcon(x, y, ang, s, col) {      // a parabolic dish on a short mount; (x, y) the mount's foot, looking along ang (canvas radians, 0 = +x)
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(0, 0, 0, -14, C.ink2, 4); line(-8, 0, 8, 0, C.ink2, 3);
  ctx.translate(0, -16); ctx.rotate(ang);
  ctx.fillStyle = col || '#d9dde6'; ctx.beginPath(); ctx.moveTo(2, -20); ctx.quadraticCurveTo(-14, 0, 2, 20); ctx.quadraticCurveTo(-4, 0, 2, -20); ctx.fill();
  ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-4, -13); ctx.lineTo(18, 0); ctx.lineTo(-4, 13); ctx.stroke();
  dot(19, 0, 3, C.star);
  ctx.restore();
}
function clockChip(label, x, y, col, frac, anchor) {   // a pill with a small clock face and a label; frac turns the hand (0..1 of a turn)
  label = T(label); const f = F.UI(20, 700), tw = measure(label, f), w = tw + 62, h = 42, x0 = anchor === 'right' ? x - w : anchor === 'left' ? x : x - w / 2;
  ctx.save(); rrect(x0, y - h / 2, w, h, 999); ctx.fillStyle = hx(C.panel, 'e6'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.stroke(); ctx.restore();
  const cxk = HE ? x0 + w - 24 : x0 + 24; circle(cxk, y, 12, col || C.text, 2);
  const a = 2 * Math.PI * (frac || 0) - Math.PI / 2; line(cxk, y, cxk + 8 * Math.cos(a), y + 8 * Math.sin(a), col || C.text, 2); line(cxk, y, cxk, y - 6, col || C.text, 2);
  text(label, HE ? x0 + w - 44 : x0 + 44, y + 1, col || C.text, f, HE ? 'right' : 'left');
  return { x: x0, w: w };
}
function lockIcon(x, y, s, open, col) {      // a padlock, centre of the body (x, y); open 0..1 lifts the shackle
  s = s || 1; col = col || C.ink2; const o = (open || 0) * 9 * s, dx = (open || 0) * 4 * s;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.6 * s; ctx.beginPath(); ctx.arc(x + dx, y - 8 * s - o, 7 * s, Math.PI, 0); ctx.lineTo(x + 7 * s + dx, y - 4 * s - o); ctx.moveTo(x - 7 * s + dx, y - 8 * s - o); ctx.lineTo(x - 7 * s + dx, y - 4 * s - o); ctx.stroke();
  ctx.fillStyle = col; rrect(x - 10 * s, y - 5 * s, 20 * s, 15 * s, 3 * s); ctx.fill(); dot(x, y + 2 * s, 2.2 * s, C.sky); ctx.restore();
}
function calendarStrip(x, y, w, n, marked, col) {   // n day cells from x (reading order), marked: list of day indices (0-based) or a function
  const cw = w / n, f = typeof marked === 'function' ? marked : (i) => (marked || []).indexOf(i) >= 0;
  for (let i = 0; i < n; i++) {
    const xx = HE ? x - (i + 1) * cw : x + i * cw;
    ctx.save(); rrect(xx + 2, y, cw - 4, 30, 5); ctx.fillStyle = f(i) ? (col || C.star) : hx(C.panel3, 'ee'); ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke(); ctx.restore();
    text(String(i + 1), xx + cw / 2, y + 16, f(i) ? C.sky : C.muted, F.SN(13));
  }
}
function motorIcon(x, y, s) {               // an engine nozzle (a small rocket motor), centre (x, y)
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = C.ink2;
  rrect(-12, -16, 24, 16, 3); ctx.fill(); ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-14, 16); ctx.lineTo(14, 16); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill(); ctx.restore();
}
function rocketIcon(x, y, s, col) {          // a small rocket, nose up, centre (x, y)
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col || '#d9dde6';
  ctx.beginPath(); ctx.moveTo(0, -22); ctx.quadraticCurveTo(8, -12, 7, 10); ctx.lineTo(-7, 10); ctx.quadraticCurveTo(-8, -12, 0, -22); ctx.fill();
  ctx.fillStyle = C.d; ctx.beginPath(); ctx.moveTo(-7, 4); ctx.lineTo(-12, 14); ctx.lineTo(-7, 12); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(7, 4); ctx.lineTo(12, 14); ctx.lineTo(7, 12); ctx.closePath(); ctx.fill();
  dot(0, -6, 3, C.a); ctx.restore();
}
function batteryIcon(x, y, s, level, col) {  // a battery, centre (x, y), level 0..1
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; rrect(-16, -9, 30, 18, 3); ctx.stroke(); ctx.fillStyle = C.ink2; ctx.fillRect(14, -4, 4, 8);
  ctx.fillStyle = col || C.c; ctx.fillRect(-13, -6, 24 * clamp(level === undefined ? 1 : level), 12); ctx.restore();
}
function qMark(x, y, size, col, a) { grp(a === undefined ? 1 : a, () => text('?', x, y, col || C.star, F.DISP(size || 120))); }

/* ================================================================== glyphs (new) */
// a fuel gauge: a half dial with E and F, the needle at level 0..1, centre of the dial's foot (x, y); o {col (needle), label, labelCol}
function fuelGauge(x, y, s, level, o) {
  o = o || {}; s = s || 1; const r = 40 * s, lv = clamp(level), a = Math.PI + lv * Math.PI;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 2 * Math.PI); ctx.closePath(); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = rgba(C.d, 0.8); ctx.lineWidth = 5 * s; ctx.beginPath(); ctx.arc(x, y, r - 6 * s, Math.PI, Math.PI * 1.22); ctx.stroke(); ctx.restore();
  for (let k = 0; k <= 4; k++) { const b = Math.PI + k * Math.PI / 4; line(x + Math.cos(b) * (r - 4 * s), y + Math.sin(b) * (r - 4 * s), x + Math.cos(b) * (r - 11 * s), y + Math.sin(b) * (r - 11 * s), C.ink2, 1.5); }
  text(T('E'), x - r * 0.62, y - 9 * s, C.d, F.SN(Math.round(13 * s))); text(T('F'), x + r * 0.62, y - 9 * s, C.c, F.SN(Math.round(13 * s)));
  line(x, y, x + Math.cos(a) * (r - 9 * s), y + Math.sin(a) * (r - 9 * s), o.col || (lv < 0.22 ? C.d : C.star), 3 * s); dot(x, y, 4 * s, C.ink2);
  if (o.label) text(T(o.label), x, y + 18 * s, o.labelCol || C.ink2, F.UI(Math.round(15 * s), 700));
}
// a price tag hanging from (x, y - 26) on a string; o {swing (rad), font, a}. Returns the tag's width.
function priceTag(label, x, y, col, o) {
  o = o || {}; label = T(label); const f = o.font || F.UI(20, 700), w = measure(label, f) + 44, h = 38;
  grp(o.a === undefined ? 1 : o.a, () => {
    ctx.save(); ctx.translate(x, y - 26); ctx.rotate(o.swing || 0);
    line(0, 0, 0, 26 - h / 2 + 2, C.ink2, 1.5);
    ctx.translate(0, 26); ctx.beginPath(); ctx.moveTo(-w / 2 + 14, -h / 2); ctx.lineTo(w / 2, -h / 2); ctx.lineTo(w / 2, h / 2); ctx.lineTo(-w / 2 + 14, h / 2); ctx.lineTo(-w / 2, 0); ctx.closePath();
    ctx.fillStyle = hx(C.panel, 'f2'); ctx.fill(); ctx.strokeStyle = col || C.d; ctx.lineWidth = 2; ctx.stroke();
    dot(-w / 2 + 12, 0, 3.5, C.sky); circle(-w / 2 + 12, 0, 3.5, col || C.d, 1.2);
    ctx.restore();
    text(label, x + 7, y + 1, col || C.d, f);
  });
  return w;
}
// a short burn: a flame along dir (canvas radians: the direction the exhaust goes) and a flash that grows and fades over o.dur s; o {dur 0.6, s 1}
function burnFlash(x, y, t, t0, o) {
  o = o || {}; const d = o.dur || 0.6, u = (t - t0) / d; if (u < 0 || u > 1) return;
  const a = Math.sin(Math.PI * u), s = o.s || 1;
  grp(a, () => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, 30 * s); g.addColorStop(0, rgba(C.starHot, 0.9)); g.addColorStop(0.4, rgba(C.star, 0.45)); g.addColorStop(1, rgba(C.flare, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 30 * s, 0, 2 * Math.PI); ctx.fill();
    ctx.save(); ctx.translate(x, y); ctx.rotate((o.dir === undefined ? Math.PI / 2 : o.dir) + Math.PI / 2); flame(0, -2, 0.55 * s * (0.7 + 0.3 * a)); ctx.restore();
  });
}
// a stopwatch, centre (x, y), radius r; frac 0..1 turns the hand; o {col C.star, label}
function stopwatch(x, y, r, frac, o) {
  o = o || {}; const col = o.col || C.star;
  dot(x, y, r, hx(C.panel, 'f2')); circle(x, y, r, col, 2.4); line(x, y - r, x, y - r - 7, col, 3); line(x - 5, y - r - 8, x + 5, y - r - 8, col, 3);
  for (let k = 0; k < 12; k++) { const b = k * Math.PI / 6; line(x + Math.sin(b) * r * 0.78, y - Math.cos(b) * r * 0.78, x + Math.sin(b) * r * 0.9, y - Math.cos(b) * r * 0.9, C.ink2, 1.2); }
  const b = 2 * Math.PI * (frac || 0); line(x, y, x + Math.sin(b) * r * 0.75, y - Math.cos(b) * r * 0.75, col, 2.6); dot(x, y, 3, col);
  if (o.label) text(T(o.label), x, y + r + 20, col, F.UI(17, 700));
}
// a satellite cut away: the body, two panels, a tank inside; o {level 1 (fuel), col C.c (the fuel), engine 0 (alpha of a burning nozzle)}
function tankCutaway(x, y, s, o) {
  o = o || {}; s = s || 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = hx(C.a, 'cc'); ctx.fillRect(-118, -16, 66, 32); ctx.fillRect(52, -16, 66, 32);
  line(-52, 0, -40, 0, C.ink2, 2); line(40, 0, 52, 0, C.ink2, 2);
  ctx.fillStyle = C.panel3; rrect(-40, -40, 80, 80, 8); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke();
  ctx.save(); rrect(-24, -28, 48, 56, 18); ctx.clip(); ctx.fillStyle = rgba(C.sky, 0.9); ctx.fillRect(-24, -28, 48, 56);
  const lv = clamp(o.level === undefined ? 1 : o.level); ctx.fillStyle = o.col || C.c; ctx.fillRect(-24, 28 - 56 * lv, 48, 56 * lv); ctx.restore();
  rrect(-24, -28, 48, 56, 18); ctx.strokeStyle = C.text; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.restore();
  if (o.engine) grp(o.engine, () => { motorIcon(x, y + 52 * s, 0.7 * s); ctx.save(); ctx.translate(x, y + 64 * s); ctx.rotate(Math.PI); flame(0, 0, 0.6 * s); ctx.restore(); });
}
// a timetable of rates: rows [{label, val, col}], each with a clock glyph at its reading-order start; x the reading-order start edge, y the first row;
// o {gap 58, spin 0 (turns the clock hands), w 420, font}
function timetable(x, y, rows, o) {
  o = o || {}; const gap = o.gap || 58, w = o.w || 420, f = o.font || FG(24, 700);
  rows.forEach((r, i) => grp(r.a === undefined ? 1 : r.a, () => {
    const yy = y + i * gap, x0 = HE ? x - w : x;
    ctx.save(); rrect(x0, yy - 24, w, 48, 12); ctx.fillStyle = hx(C.panel, 'e6'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.stroke(); ctx.restore();
    const cxk = x + (HE ? -28 : 28); circle(cxk, yy, 13, r.col || C.text, 2);
    const b = 2 * Math.PI * ((o.spin || 0) * (i + 1) * 0.37); line(cxk, yy, cxk + 9 * Math.sin(b), yy - 9 * Math.cos(b), r.col || C.text, 2); line(cxk, yy, cxk, yy - 7, r.col || C.text, 2);
    text(T(r.label), x + (HE ? -54 : 54), yy + 1, r.col || C.text, f, AL('left'));
    if (r.val) text(r.val, HE ? x0 + 16 : x0 + w - 16, yy + 1, C.star, f, AL('right'));
  }));
}
// a bucket filling drop by drop (small effects add up): (x, y) the bottom centre, fill 0..1, t the time (the drops fall once a second)
function bucketDrip(x, y, s, fill, t) {
  s = s || 1; const w0 = 46 * s, w1 = 34 * s, h = 56 * s, lv = clamp(fill);
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - w0, y - h); ctx.lineTo(x - w1, y); ctx.lineTo(x + w1, y); ctx.lineTo(x + w0, y - h); ctx.clip();
  ctx.fillStyle = rgba(C.a, 0.75); ctx.fillRect(x - w0, y - h * lv, 2 * w0, h * lv); ctx.restore();
  ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x - w0, y - h); ctx.lineTo(x - w1, y); ctx.lineTo(x + w1, y); ctx.lineTo(x + w0, y - h); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y - h, w0, 6 * s, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
  const u = ((t % 1) + 1) % 1, dy = y - h - 70 * s + u * (70 * s + h * (1 - lv));
  if (lv < 1) { dot(x, dy, 4.5 * s, C.a); ctx.save(); ctx.fillStyle = C.a; ctx.beginPath(); ctx.moveTo(x - 4.5 * s, dy); ctx.lineTo(x, dy - 9 * s); ctx.lineTo(x + 4.5 * s, dy); ctx.fill(); ctx.restore(); }
}
function crosshairIcon(x, y, s, col) { s = s || 1; col = col || C.a; circle(x, y, 16 * s, col, 2); circle(x, y, 7 * s, col, 1.6); [[0, -1], [0, 1], [-1, 0], [1, 0]].forEach((d) => line(x + d[0] * 10 * s, y + d[1] * 10 * s, x + d[0] * 22 * s, y + d[1] * 22 * s, col, 2)); }
function wrenchIcon(x, y, s, col) {
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 4); ctx.scale(s, s); ctx.fillStyle = col || C.ink2;
  rrect(-4, -6, 8, 30, 3); ctx.fill(); ctx.beginPath(); ctx.arc(0, -12, 11, 0, 2 * Math.PI); ctx.fill(); ctx.fillStyle = C.sky; ctx.fillRect(-4, -26, 8, 13); ctx.restore();
}
function bookIcon(x, y, s, col) {           // an open book, centre (x, y)
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = hx(C.panel3, 'ff'); ctx.strokeStyle = col || C.ink2; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -14); ctx.quadraticCurveTo(-14, -20, -30, -16); ctx.lineTo(-30, 16); ctx.quadraticCurveTo(-14, 12, 0, 18); ctx.quadraticCurveTo(14, 12, 30, 16); ctx.lineTo(30, -16); ctx.quadraticCurveTo(14, -20, 0, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
  line(0, -14, 0, 18, col || C.ink2, 1.5); for (let k = 0; k < 3; k++) { line(-24, -8 + k * 8, -6, -6 + k * 8, rgba(C.ink2, 0.6), 1.2); line(6, -6 + k * 8, 24, -8 + k * 8, rgba(C.ink2, 0.6), 1.2); }
  ctx.restore();
}
function drawerIcon(x, y, s, col, open) {    // a drawer (a cabinet with one drawer pulled out by open 0..1), centre (x, y)
  s = s || 1; const o = (open || 0) * 16 * s; ctx.save(); ctx.strokeStyle = col || C.ink2; ctx.lineWidth = 2;
  ctx.strokeRect(x - 26 * s, y - 22 * s, 52 * s, 44 * s); ctx.fillStyle = hx(C.panel3, 'ff'); ctx.fillRect(x - 22 * s, y - 4 * s + o, 44 * s, 20 * s); ctx.strokeRect(x - 22 * s, y - 4 * s + o, 44 * s, 20 * s);
  line(x - 7 * s, y + 6 * s + o, x + 7 * s, y + 6 * s + o, col || C.ink2, 2.4); ctx.restore();
}
function pumpIcon(x, y, s, col) {           // a hand pump (reboost: pumping the orbit back up), (x, y) the foot centre
  s = s || 1; col = col || C.c; ctx.save(); ctx.fillStyle = col; rrect(x - 9 * s, y - 40 * s, 18 * s, 40 * s, 4 * s); ctx.fill(); ctx.fillRect(x - 18 * s, y - 3 * s, 36 * s, 5 * s);
  line(x, y - 40 * s, x, y - 56 * s, col, 3 * s); line(x - 14 * s, y - 56 * s, x + 14 * s, y - 56 * s, col, 4 * s); ctx.restore();
}
function gearDots(x, y, s, t, col) {        // a small gear turning with t, centre (x, y)
  s = s || 1; col = col || C.ink2; ctx.save(); ctx.translate(x, y); ctx.rotate(t || 0); ctx.fillStyle = col;
  for (let k = 0; k < 8; k++) { ctx.save(); ctx.rotate(k * Math.PI / 4); ctx.fillRect(-3.5 * s, -17 * s, 7 * s, 7 * s); ctx.restore(); }
  ctx.beginPath(); ctx.arc(0, 0, 12 * s, 0, 2 * Math.PI); ctx.fill(); dot(0, 0, 4.5 * s, C.sky); ctx.restore();
}
function strike(x0, y0, x1, y1, p, col) { partLine(x0, y0, x1, y1, clamp(p), col || C.d, 4); }   // a strike-through line drawn to fraction p

/* ================================================================== the kit's words, part 2 (the helpers below) */
Object.assign(DICT, {
  'one second': 'שנייה אחת', 'days': 'ימים', 'apogee altitude': 'גובה האפוגיאה', 'perigee altitude': 'גובה הפריגיאה',
  'start': 'התחלה', 'energy': 'אנרגיה', '25 years': '25 שנים', '5 years': '5 שנים', 'one ton of satellite': 'טון אחד של לוויין',
  'fuel': 'דלק', 'everything else': 'כל השאר', 'Δi': 'Δi', 'm/s': 'מטר בשנייה', 'Δv budget': 'תקציב Δv',
  'east': 'מזרח', 'west': 'מערב', 'south': 'דרום', 'months': 'חודשים', 'lock altitude': 'גובה הנעילה',
  'backward': 'אחורה', 'forward': 'קדימה', 'north-south asymmetry': 'אי-סימטריה בין צפון לדרום',
  'oblateness (J2)': 'פחיסות (J2)', 'north-south asymmetry (J3)': 'אי-סימטריה צפון-דרום (J3)', 'uneven gravity field': 'שדה כבידה לא אחיד',
  'the Sun and the Moon': 'השמש והירח', 'solar radiation pressure': 'לחץ קרינת השמש',
  'drift along the equator (GEO)': 'סחיפה לאורך קו המשווה (GEO)', 'fight': 'נלחמים', 'use': 'משתמשים',
  'use: sun-synchronous, repeat track, frozen, spreading planes': 'משתמשים: הליוסינכרוני, נעול, קפוא, פריסת מישורים',
  'and at the end of life: clears the orbit': 'ובסוף החיים: מפנה את המסלול', 'years': 'שנים', 'not to scale': 'לא בקנה מידה'
});

/* ================================================================== the air a satellite sweeps in one second (topic 3) */
// (x, y) the satellite's front face at the start of the tube; the tube runs len px along dir (+1 right, −1 left: pass HE ? −1 : 1 for reading order).
// o: {r 30 (tube radius, px; the satellite's cross-section), n 16 (molecules), run 0..1 (how far the satellite has gone along the tube), tube 1 (alpha of the tube),
//     hits 1 (alpha of the flashes where a molecule meets the front face), face 0 (alpha of the front face outlined in C.star), pulse 0 (0..1: the molecules swell),
//     label (string under the tube, T()), col C.d (the molecules), s 1.1 (satellite scale), mols 1 (alpha of the molecules), jig (time, s: the molecules
//     jiggle a little; omitted: still), a 1}
// Returns {sx, sy} (the satellite's centre now).
function sweepTube(x, y, len, o) {
  o = o || {};
  const r = o.r || 30, n = o.n || 16, dir = o.dir || 1, run = clamp(o.run || 0), col = o.col || C.d, s = o.s || 1.1;
  const rnd = prng(515), mols = []; for (let k = 0; k < n; k++) mols.push([0.05 + 0.92 * (k + rnd() * 0.8) / n, (rnd() * 2 - 1) * 0.78]);
  const x1 = x + dir * len, fx = x + dir * len * run, out = { sx: fx - dir * 14 * s, sy: y };
  grp(o.a === undefined ? 1 : o.a, () => {
    grp(o.tube === undefined ? 1 : o.tube, () => {
      ctx.save(); ctx.fillStyle = rgba(C.a, 0.07); ctx.fillRect(Math.min(x, x1), y - r, len, 2 * r); ctx.restore();
      line(x, y - r, x1, y - r, hx(C.ink2, '88'), 1.4, [6, 5]); line(x, y + r, x1, y + r, hx(C.ink2, '88'), 1.4, [6, 5]);
      ctx.save(); ctx.strokeStyle = hx(C.ink2, '88'); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(x1, y, r * 0.28, r, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      if (o.label) text(T(o.label), (x + x1) / 2, y + r + 22, C.ink2, F.UI(18, 600));
    });
    mols.forEach((m) => {
      const k = mols.indexOf(m), mx = x + dir * len * m[0] + (o.jig !== undefined ? 2.2 * Math.sin(2.3 * o.jig + 1.9 * k) : 0), my = y + m[1] * r + (o.jig !== undefined ? 2.2 * Math.cos(2.9 * o.jig + 2.7 * k) : 0), d = run - m[0];
      if (d < 0) grp(o.mols === undefined ? 1 : o.mols, () => dot(mx, my, 3.2 + 2 * (o.pulse || 0), col));
      else if (d < 0.07) grp((o.hits === undefined ? 1 : o.hits) * (1 - d / 0.07), () => { const g = ctx.createRadialGradient(fx, my, 0, fx, my, 11); g.addColorStop(0, rgba(C.starHot, 0.95)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fx, my, 11, 0, 2 * Math.PI); ctx.fill(); });
    });
    saticon(out.sx, y, s, Math.PI / 2);
    if (o.face) grp(o.face, () => line(fx, y - r, fx, y + r, C.star, 3));
  });
  return out;
}

/* ================================================================== air density against altitude (topic 3) */
// Air density (log axis, 10⁻¹⁵ to 10⁻⁸ kg/m³) against altitude (h0 150 .. h1 1,000 km), K5.rho (averaged over the Earth).
// o: {f K5.F_MID (solar activity of the line), band 0 (alpha of the band from a quiet to a stormy Sun, C.d), upTo 1 (share of the line from the low end), col C.d,
//     steps 0 (alpha of the halving staircase from 340 km: steps of 45 km, '½' on each), marks [{h, label, col}] (dots on the line), axes 1, a 1, h0, h1,
//     boost (h -> factor on the line's density, e.g. a storm; default none)}
// Returns the plot P with P.rho(h).
function densityGraph(x, y, w, h, o) {
  o = o || {};
  const h0 = o.h0 || 150, h1 = o.h1 || 1000, f = o.f || K5.F_MID, col = o.col || C.d;
  const P = plotBox(x, y, w, h, { x0: h0, x1: h1, y0: 1e-15, y1: 1e-8, ylog: true });
  P.rho = (hh) => K5.rho(hh, f) * (o.boost ? o.boost(hh) : 1);
  grp(o.a === undefined ? 1 : o.a, () => {
    grp(o.axes === undefined ? 1 : o.axes, () => {
      P.frame();
      for (let e = -15; e <= -8; e++) { line(x, P.Y(Math.pow(10, e)), x + w, P.Y(Math.pow(10, e)), rgba('#ffffff', 0.06), 1); if (e % 2 === 0) pow10(e, x - 8, P.Y(Math.pow(10, e)), C.muted, 14, 'right'); }
      for (let q = 200; q <= h1; q += 100) { line(P.X(q), y + h, P.X(q), y + h + 5, C.muted, 1); if (q % 200 === 0) text(K4.fmt(q), P.X(q), y + h + 16, C.muted, F.SN(13)); }
      text(T('altitude, km'), x + w / 2, y + h + 38, C.muted, F.UI(16, 600));
      tagPad('air density, kg/m³', x + w - 10, y + 18, C.muted, F.UI(15, 600), 'right');
    });
    if (o.band) grp(o.band, () => P.clip(() => {
      ctx.save(); ctx.fillStyle = rgba(col, 0.2); ctx.beginPath();
      for (let q = h0; q <= h1; q += 10) (q === h0 ? ctx.moveTo(P.X(q), P.Y(K5.rho(q, K5.F_HIGH))) : ctx.lineTo(P.X(q), P.Y(K5.rho(q, K5.F_HIGH))));
      for (let q = h1; q >= h0; q -= 10) ctx.lineTo(P.X(q), P.Y(K5.rho(q, K5.F_LOW)));
      ctx.closePath(); ctx.fill(); ctx.restore();
      tagPad('stormy Sun', P.X(h0 + 0.72 * (h1 - h0)), P.Y(K5.rho(h0 + 0.72 * (h1 - h0), K5.F_HIGH)) - 22, col, F.UI(15, 700));
      tagPad('quiet Sun', P.X(h0 + 0.6 * (h1 - h0)), P.Y(K5.rho(h0 + 0.6 * (h1 - h0), K5.F_LOW)) + 22, C.ink2, F.UI(15, 700));
    }));
    P.curve(P.rho, h0, h1, 170, col, 3, null, o.upTo);
    if (o.steps) grp(o.steps, () => {
      for (let k = 0; k < 3; k++) {
        const ha = 340 + 45 * k, hb = ha + 45, ya = P.Y(P.rho(ha)), yb = P.Y(P.rho(hb));
        line(P.X(ha), ya, P.X(hb), ya, C.star, 2.2); line(P.X(hb), ya, P.X(hb), yb, C.star, 2.2);
        text('½', P.X(hb) + 13, (ya + yb) / 2, C.star, F.SN(16));
      }
    });
    (o.marks || []).forEach((m) => { const X0 = P.X(m.h), Y0 = P.Y(P.rho(m.h)); dot(X0, Y0, 6.5, m.col || C.star); circle(X0, Y0, 6.5, C.text, 1.3); if (m.label) tagPad(m.label, X0 + 12, Y0 - 20, m.col || C.star, F.UI(16, 700), 'left'); });
  });
  return P;
}

/* ================================================================== an elliptical orbit decaying (topic 3) */
// The Earth (to scale, k px/km) at (cx, cy) and the orbit now; the perigee points along dir (math angle, default 0: to the right), the satellite moves counter-clockwise.
// o: {hp, ha (km, the orbit now), hp0, ha0 (the starting orbit, dashed C.muted; omitted: none), dir 0, air 1 (alpha of the air shell, C.d), airKm 300 (its height; drawn
//     airExag times thicker), airExag 1, sat (mean anomaly from perigee, rad) or null, drag 0 (alpha of the C.d drag arrow, shown only near perigee), flash 0 (alpha of a braking
//     flash at perigee), col C.star (the orbit now), w 2.4, labels 0 (alpha of 'perigee' / 'apogee'), hexag 1 (the orbit's heights drawn hexag times higher; the Earth stays to scale)}
// Returns {pt(M) [x, y], peri, apo, a (km), e}.
function decayView(cx, cy, k, o) {
  o = o || {};
  const dir = o.dir || 0, ux = Math.cos(dir), uy = -Math.sin(dir), RE0 = K4.RE;
  const hk = o.hexag || 1, geo = (hp, ha) => { hp *= hk; ha *= hk; const a = RE0 + (hp + ha) / 2, e = (ha - hp) / (2 * RE0 + hp + ha); return { a: a, e: e, b: a * Math.sqrt(1 - e * e) }; };
  const ellAt = (g, E) => { const px = g.a * (Math.cos(E) - g.e), py = g.b * Math.sin(E); return [cx + (px * ux + py * uy) * k, cy + (px * uy - py * ux) * k]; };
  const ell = (hp, ha, col, lw, dash) => { const g = geo(hp, ha); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); for (let j = 0; j <= 160; j++) { const p = ellAt(g, 2 * Math.PI * j / 160); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.closePath(); ctx.stroke(); ctx.restore(); };
  const ex = o.airExag || 1, airR = (RE0 + (o.airKm || 300) * ex) * k, er = RE0 * k;
  if (o.air !== 0) grp(o.air === undefined ? 1 : o.air, () => { const g = ctx.createRadialGradient(cx, cy, er, cx, cy, airR); g.addColorStop(0, rgba(C.d, 0.5)); g.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, airR, 0, 2 * Math.PI); ctx.fill(); });
  earth(cx, cy, er);
  if (o.hp0 !== undefined) ell(o.hp0, o.ha0, hx(C.muted, 'aa'), 1.4, [5, 6]);
  const g = geo(o.hp, o.ha);
  ell(o.hp, o.ha, o.col || C.star, o.w || 2.4);
  const pt = (M) => ellAt(g, K4.kepler(M, g.e)), peri = ellAt(g, 0), apo = ellAt(g, Math.PI);
  if (o.labels) grp(o.labels, () => { tagPad('perigee', peri[0] + ux * 46, peri[1] + uy * 46 + 18, C.d, F.UI(15, 700)); tagPad('apogee', apo[0] - ux * 44, apo[1] - uy * 44 + 18, C.a, F.UI(15, 700)); });
  if (o.flash) grp(o.flash, () => { const gg = ctx.createRadialGradient(peri[0], peri[1], 0, peri[0], peri[1], 24); gg.addColorStop(0, rgba(C.starHot, 0.95)); gg.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(peri[0], peri[1], 24, 0, 2 * Math.PI); ctx.fill(); });
  if (o.sat !== undefined && o.sat !== null) {
    const E = K4.kepler(o.sat, g.e), p = ellAt(g, E), q = ellAt(g, E + 0.01), L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const near = Math.cos(E);                                       // 1 at perigee, −1 at apogee
    if (o.drag && near > 0.55) grp(o.drag * clamp((near - 0.55) / 0.3), () => arrow(p[0], p[1], p[0] - (q[0] - p[0]) / L * 34, p[1] - (q[1] - p[1]) / L * 34, C.d, 3.2));
    sat(p[0], p[1], 1);
  }
  return { pt: pt, peri: peri, apo: apo, a: g.a, e: g.e };
}
// apogee (C.a) and perigee (C.d) altitudes against time, from K5.decayPath(hp0, ha0, f, B) until re-entry. o: {hp0 250, ha0 1500, f K5.F_MID, B 100, upTo 1 (share of the life
// drawn), dots 1, labels 1 ('apogee' / 'perigee' at the lines' start), axes 1, a 1}. Returns {P, life (s), at(u) -> [hp, ha] (u = share of the life)}.
const K5_DECAY = {};
function decayGraph(x, y, w, h, o) {
  o = o || {};
  const hp0 = o.hp0 || 250, ha0 = o.ha0 || 1500, f = o.f || K5.F_MID, B = o.B || 100, key = [hp0, ha0, f, B].join(':');
  const path = K5_DECAY[key] || (K5_DECAY[key] = K5.decayPath(hp0, ha0, f, B, Math.max(2, ha0 / 150))), life = path[path.length - 1][0];
  const at = (u) => { const t = life * clamp(u); let j = 1; while (j < path.length - 1 && path[j][0] < t) j++; const A = path[j - 1], Bq = path[j], v = Bq[0] > A[0] ? clamp((t - A[0]) / (Bq[0] - A[0])) : 0; return [A[1] + (Bq[1] - A[1]) * v, A[2] + (Bq[2] - A[2]) * v]; };
  const ymax = Math.ceil(ha0 * 1.08 / 250) * 250, P = plotBox(x, y, w, h, { x0: 0, x1: life, y0: 0, y1: ymax }), up = o.upTo === undefined ? 1 : clamp(o.upTo);
  grp(o.a === undefined ? 1 : o.a, () => {
    grp(o.axes === undefined ? 1 : o.axes, () => {
      P.frame();
      const st = ymax > 1200 ? 500 : 250;
      for (let v = 0; v <= ymax; v += st) { line(x, P.Y(v), x + w, P.Y(v), rgba('#ffffff', 0.06), 1); text(K4.fmt(v), x - 8, P.Y(v), C.muted, F.SN(13), 'right'); }
      text(T('altitude, km'), x + 8, y - 14, C.muted, F.UI(15, 600), 'left');
      text(T('time'), x + w / 2, y + h + 20, C.muted, F.UI(16, 600));
    });
    const draw = (j, col) => P.clip(() => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.lineJoin = 'round'; ctx.beginPath(); let pen = false; for (const q of path) { if (q[0] > life * up) break; pen ? ctx.lineTo(P.X(q[0]), P.Y(q[j])) : ctx.moveTo(P.X(q[0]), P.Y(q[j])); pen = true; } const n = at(up); ctx.lineTo(P.X(life * up), P.Y(n[j - 1])); ctx.stroke(); ctx.restore(); });
    draw(2, C.a); draw(1, C.d);
    if (o.labels !== 0) grp(o.labels === undefined ? 1 : o.labels, () => { tagPad('apogee', x + 12, P.Y(ha0) + 20, C.a, F.UI(15, 700), 'left'); tagPad('perigee', x + 12, P.Y(hp0) - 20, C.d, F.UI(15, 700), 'left'); });
    if (o.dots !== 0) { const n = at(up); [[n[1], C.a], [n[0], C.d]].forEach((q) => { dot(P.X(life * up), P.Y(q[0]), 5.5, q[1]); circle(P.X(life * up), P.Y(q[0]), 5.5, C.text, 1.2); }); }
  });
  return { P: P, life: life, at: at };
}

/* ================================================================== lifetime in orbit against altitude (topics 3 and 5) */
// Lifetime (log axis, 12 hours to 5,000 years) of a satellite nobody corrects, against altitude (h0 200 .. h1 800 km), K5.life (circular orbit, ballistic coefficient B).
// o: {f K5.F_MID, B 100, upTo 1 (share of the curve from the low end), band 0 (alpha of the band from a stormy Sun (below) to a quiet Sun (above), C.d), lines 0 (alpha of the
//     dashed lines at 25 years and 5 years), labels25 / labels5 (their labels; default '25 years' / '5 years'), dots [{h, label, col}], col C.d, axes 1, a 1, h0, h1}
// Returns the plot P with P.life(h) (seconds).
const YR5 = 365.25 * 86400;
function lifeGraph(x, y, w, h, o) {
  o = o || {};
  const h0 = o.h0 || 200, h1 = o.h1 || 800, f = o.f || K5.F_MID, B = o.B || 100, col = o.col || C.d;
  const P = plotBox(x, y, w, h, { x0: h0, x1: h1, y0: 0.5 * 86400, y1: 5000 * YR5, ylog: true });
  P.life = (hh, ff) => K5.life(hh, ff || f, B);
  grp(o.a === undefined ? 1 : o.a, () => {
    grp(o.axes === undefined ? 1 : o.axes, () => {
      P.frame();
      [[86400, 'day'], [30.44 * 86400, 'month'], [YR5, 'year'], [10 * YR5, '10 years'], [100 * YR5, '100 years'], [1000 * YR5, '1,000 years']].forEach((q) => { line(x, P.Y(q[0]), x + w, P.Y(q[0]), rgba('#ffffff', 0.06), 1); text(T(q[1]), x - 8, P.Y(q[0]), C.muted, F.UI(14, 600), 'right'); });
      const st = h1 - h0 > 500 ? 100 : 50;
      for (let q = h0; q <= h1; q += st) { line(P.X(q), y + h, P.X(q), y + h + 5, C.muted, 1); text(K4.fmt(q), P.X(q), y + h + 16, C.muted, F.SN(13)); }
      text(T('altitude, km'), x + w / 2, y + h + 38, C.muted, F.UI(16, 600));
    });
    if (o.lines) grp(o.lines, () => [[25, o.labels25 || '25 years', C.ink2], [5, o.labels5 || '5 years', C.text]].forEach((q) => { line(x, P.Y(q[0] * YR5), x + w, P.Y(q[0] * YR5), hx(q[2], 'bb'), 1.6, [7, 5]); tagPad(q[1], x + 10, P.Y(q[0] * YR5) - 14, q[2], F.UI(14, 700), 'left'); }));
    if (o.band) grp(o.band, () => P.clip(() => {
      ctx.save(); ctx.fillStyle = rgba(col, 0.22); ctx.beginPath();
      for (let q = h0; q <= h1; q += 10) (q === h0 ? ctx.moveTo(P.X(q), P.Y(P.life(q, K5.F_LOW))) : ctx.lineTo(P.X(q), P.Y(P.life(q, K5.F_LOW))));
      for (let q = h1; q >= h0; q -= 10) ctx.lineTo(P.X(q), P.Y(P.life(q, K5.F_HIGH)));
      ctx.closePath(); ctx.fill(); ctx.restore();
    }));
    P.curve((hh) => P.life(hh), h0, h1, 150, col, 3, null, o.upTo);
    (o.dots || []).forEach((d) => { const X0 = P.X(d.h), Y0 = P.Y(P.life(d.h)); grp(d.a === undefined ? 1 : d.a, () => { dot(X0, Y0, 6.5, d.col || C.star); circle(X0, Y0, 6.5, C.text, 1.3); if (d.label) tagPad(d.label, X0 - 12, Y0 - 22, d.col || C.star, F.UI(16, 700), 'right'); }); });
  });
  return P;
}

/* ================================================================== fuel against delta-v: the rocket equation (topic 4) */
// The share of the satellite's mass that is fuel (0 .. 100 %) against Δv (0 .. dvMax m/s, linear), K5.propFrac(dv, isp).
// o: {isp K5.ISP_HYD, dvMax 4000, upTo 1, dot (m/s) or null, dotLabel, bar 0 (alpha of the bar 'one ton of satellite' over the plot: the fuel part C.d from its reading-order end),
//     barDv (the bar's Δv; default dot), col C.d, axes 1, a 1}. Returns P with P.frac(dv).
function fuelGraph(x, y, w, h, o) {
  o = o || {};
  const isp = o.isp || K5.ISP_HYD, dm = o.dvMax || 4000, col = o.col || C.d, P = plotBox(x, y, w, h, { x0: 0, x1: dm, y0: 0, y1: 1 });
  P.frac = (dv) => K5.propFrac(dv, isp);
  grp(o.a === undefined ? 1 : o.a, () => {
    grp(o.axes === undefined ? 1 : o.axes, () => {
      P.frame();
      for (let v = 0; v <= 1.001; v += 0.25) { line(x, P.Y(v), x + w, P.Y(v), rgba('#ffffff', 0.06), 1); text(Math.round(v * 100) + '%', x - 8, P.Y(v), C.muted, F.SN(13), 'right'); }
      for (let q = 0; q <= dm; q += 1000) { line(P.X(q), y + h, P.X(q), y + h + 5, C.muted, 1); text(K4.fmt(q), P.X(q), y + h + 16, C.muted, F.SN(13)); }
      text(T('Δv, m/s'), x + w / 2, y + h + 38, C.muted, FG(16, 600));
      tagPad('fuel, share of the mass', x + 10, y + 18, C.muted, F.UI(15, 600), 'left');
    });
    P.curve(P.frac, 0, dm, 120, col, 3, null, o.upTo);
    const bd = o.barDv === undefined ? o.dot : o.barDv;
    if (o.bar && bd !== undefined && bd !== null) grp(o.bar, () => {
      const by = y - 58, fr = P.frac(bd), x0 = x, x1 = x + w, cut = HE ? x0 + (x1 - x0) * fr : x1 - (x1 - x0) * fr;
      ctx.save(); ctx.fillStyle = rgba(C.a, 0.45); if (HE) ctx.fillRect(cut, by, x1 - cut, 24); else ctx.fillRect(x0, by, cut - x0, 24);
      ctx.fillStyle = col; if (HE) ctx.fillRect(x0, by, cut - x0, 24); else ctx.fillRect(cut, by, x1 - cut, 24); ctx.strokeStyle = C.line; ctx.strokeRect(x0, by, x1 - x0, 24); ctx.restore();
      text(T('one ton of satellite'), HE ? x1 : x0, by - 14, C.ink2, F.UI(15, 600), AL('left'));
      text(T('fuel'), HE ? x0 : x1, by - 14, col, F.UI(15, 700), AL('right'));
    });
    if (o.dot !== undefined && o.dot !== null) { const X0 = P.X(o.dot), Y0 = P.Y(P.frac(o.dot)); line(X0, y + h, X0, Y0, hx(C.text, '55'), 1, [3, 4]); dot(X0, Y0, 6.5, C.star); circle(X0, Y0, 6.5, C.text, 1.3); if (o.dotLabel) tagPad(o.dotLabel, X0 + (X0 > x + w * 0.7 ? -12 : 12), Y0 - 22, C.star, F.SN(18), X0 > x + w * 0.7 ? 'right' : 'left'); }
  });
  return P;
}

/* ================================================================== the Hohmann transfer to scale (topic 4) */
// Two circular orbits (h1, h2 km) around the Earth (k px/km) at (cx, cy) and the transfer half ellipse along the bottom: the first burn at the left point (perigee), the second at
// the right (apogee); the satellite moves counter-clockwise, so forward is down at the left point and up at the right one.
// o: {h1 420, h2 4500, inner 1, outer 1 (alpha; dashed C.c until outerSolid), outerSolid 0..1, ell 0..1 (share of the half ellipse drawn from the perigee, C.b),
//     full 0 (alpha of the whole transfer ellipse, dashed: where one burn alone leads), b1 0..1, b2 0..1 (the forward burn arrows growing, C.c), arrowLen 54,
//     sat {on: 'in' | 'tr' | 'out', M (mean anomaly from the left point, rad)} or null, earth true, innerCol C.a}
// Returns {r1, r2 (px), at (km), e, pIn(M), pOut(M), pTr(M), peri, apo}.
function transferView(cx, cy, k, o) {
  o = o || {};
  const h1 = o.h1 === undefined ? 420 : o.h1, h2 = o.h2 === undefined ? 4500 : o.h2, R1 = K4.RE + h1, R2 = K4.RE + h2, r1 = R1 * k, r2 = R2 * k, at = (R1 + R2) / 2, e = (R2 - R1) / (R1 + R2);
  const pc = (r, M) => [cx + r * Math.cos(Math.PI + M), cy - r * Math.sin(Math.PI + M)];
  const pTr = (M) => { const E = K4.kepler(M, e), nu = K4.trueAnom(E, e), r = at * (1 - e * Math.cos(E)) * k; return [cx - r * Math.cos(nu), cy + r * Math.sin(nu)]; };
  const halfE = (p, dash, col, lw, from, to) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash); ctx.beginPath(); const n = 90; for (let j = 0; j <= n; j++) { const E = from + (to - from) * p * j / n, nu = K4.trueAnom(E, e), r = at * (1 - e * Math.cos(E)) * k; const X0 = cx - r * Math.cos(nu), Y0 = cy + r * Math.sin(nu); j ? ctx.lineTo(X0, Y0) : ctx.moveTo(X0, Y0); } ctx.stroke(); ctx.restore(); };
  if (o.full) grp(o.full, () => halfE(1, [6, 6], hx(C.b, 'aa'), 1.8, 0, 2 * Math.PI));
  if (o.earth !== false) earth(cx, cy, K4.RE * k);
  grp(o.inner === undefined ? 1 : o.inner, () => circle(cx, cy, r1, o.innerCol || C.a, 2.4));
  grp(o.outer === undefined ? 1 : o.outer, () => { const s = clamp(o.outerSolid || 0); if (s < 1) grp(1 - s, () => circle(cx, cy, r2, hx(C.c, 'bb'), 1.8, [6, 6])); if (s > 0) grp(s, () => circle(cx, cy, r2, C.c, 2.6)); });
  if (o.ell) halfE(clamp(o.ell), null, C.b, 2.8, 0, Math.PI);
  const L = o.arrowLen || 54;
  if (o.b1) arrowP(cx - r1, cy, cx - r1, cy + L, clamp(o.b1), C.c, 3.6);
  if (o.b2) arrowP(cx + r2, cy, cx + r2, cy - L, clamp(o.b2), C.c, 3.6);
  if (o.sat) { const s = o.sat, p = s.on === 'tr' ? pTr(s.M) : pc(s.on === 'out' ? r2 : r1, s.M); sat(p[0], p[1], 1); }
  return { r1: r1, r2: r2, at: at, e: e, pIn: (M) => pc(r1, M), pOut: (M) => pc(r2, M), pTr: pTr, peri: [cx - r1, cy], apo: [cx + r2, cy] };
}

/* ================================================================== the velocity triangle of a plane change (topic 4) */
// (x, y) the common tail; 'before' along +x (C.a), 'after' turned up by deg (C.a, dashed), the burn (C.c) from the tip of 'before' to the tip of 'after'. A diagram: not mirrored.
// o: {v 7.66 (km/s), deg 10, L 260 (px for v), before 1, after 1 (0..1 alpha), burn 0..1 (grows from the tip of 'before'), arc 1, labels 1 ('before' / 'after' and 'Δi'),
//     burnLabel (string drawn beside the burn, T()), burnCol C.c}. The tail dot shows with 'before' or 'after'; the label 'Δi' fades out below 7°.
// Returns {tipB, tipA}.
function velTriangle(x, y, o) {
  o = o || {};
  const L = o.L || 260, a = (o.deg === undefined ? 10 : o.deg) * D2R, tipB = [x + L, y], tipA = [x + L * Math.cos(a), y - L * Math.sin(a)], bc = o.burnCol || C.c;
  grp(o.before === undefined ? 1 : o.before, () => { arrow(x, y, tipB[0], tipB[1], C.a, 3.6); if (o.labels !== 0) text(T('before'), x + L * 0.5, y + 22, C.a, F.UI(17, 700)); });
  grp(o.after === undefined ? 1 : o.after, () => {
    arrow(x, y, tipA[0], tipA[1], C.a, 3.2, [9, 6]);
    if (o.labels !== 0) { const m = [x + L * 0.5 * Math.cos(a), y - L * 0.5 * Math.sin(a)]; tagPad('after', m[0] - 26 * Math.sin(a) - 8, m[1] - 26 * Math.cos(a) - 6, C.a, F.UI(17, 700)); }
    if (o.arc !== 0 && a > 0.004) { const rr = Math.min(70, L * 0.3); ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, rr, -a, 0); ctx.stroke(); ctx.restore(); grp(clamp((a / D2R - 3) / 4), () => text('Δi', x + rr + 16, y - Math.max(10, rr * Math.sin(a / 2) + 2), C.ink2, FG(17, 600), 'left')); }
  });
  if (o.burn) { arrowP(tipB[0], tipB[1], tipA[0], tipA[1], clamp(o.burn), bc, 3.6); if (o.burnLabel) grp(clamp((o.burn - 0.6) * 3), () => tagPad(o.burnLabel, Math.max(tipB[0], tipA[0]) + 14, (tipB[1] + tipA[1]) / 2, bc, F.UI(18, 700), 'left')); }
  grp(Math.max(o.before === undefined ? 1 : o.before, o.after === undefined ? 1 : o.after), () => dot(x, y, 4, C.text));
  return { tipB: tipB, tipA: tipA };
}

/* ================================================================== the price ladder (topics 4, 5, 6 and the summary) */
// Maneuvers as bars on one Δv scale growing to the right (a log scale from dv0 to dv1 m/s, or linear with o.linear): x the scale's zero, w its length; each rung a bar
// from x to its Δv, its label above the bar at the reading-order start of the row (left in English, at x + w in Hebrew), its value at the bar's tip.
// rungs [{label, val (string at the tip), dv, col, a (alpha), lit 0..1 (dim to bright), note (a second small line under the bar, e.g. the fuel share)}];
// o: {dv0 0.5, dv1 4000, linear false, gap 62, barH 16, axis 1 (alpha of the tick row under the ladder), a 1}. Returns {X(dv), y(k) (bar centre of rung k)}.
function priceLadder(x, y, w, rungs, o) {
  o = o || {};
  const d0 = o.dv0 || 0.5, d1 = o.dv1 || 4000, lin0 = !!o.linear, gap = o.gap || 62, bh = o.barH || 16;
  const Xd = (dv) => x + (lin0 ? clamp(dv / d1) : clamp(Math.log(Math.max(dv, d0) / d0) / Math.log(d1 / d0))) * w;
  const yk = (k) => y + k * gap;
  grp(o.a === undefined ? 1 : o.a, () => {
    if (o.axis !== 0) grp(o.axis === undefined ? 1 : o.axis, () => {
      const ya = yk(rungs.length - 1) + gap * 0.62;
      line(x, ya, x + w, ya, C.line, 1.5);
      (lin0 ? [0, d1 / 4, d1 / 2, 3 * d1 / 4, d1] : [1, 10, 100, 1000].filter((v) => v >= d0 && v <= d1)).forEach((v) => { line(Xd(v), ya, Xd(v), ya + 5, C.muted, 1); text(K4.fmt(v), Xd(v), ya + 16, C.muted, F.SN(13)); });
      text(T('Δv, m/s'), HE ? x - 14 : x + w, ya + 16, C.muted, FG(15, 600), 'right');   // in Hebrew before the scale's start, clear of the tick '1'
    });
    rungs.forEach((r, k) => grp(r.a === undefined ? 1 : r.a, () => {
      const yy = yk(k), lt = r.lit === undefined ? 1 : r.lit, col = mix(C.muted, r.col || C.c, lt), xe = Xd(r.dv);
      ctx.save(); ctx.fillStyle = rgba(col, 0.35 + 0.55 * lt); rrect(x, yy - bh / 2, Math.max(4, xe - x), bh, 4); ctx.fill(); ctx.restore();
      if (r.label) text(T(r.label), HE ? x + w : x, yy - bh / 2 - 14, mix(C.ink2, C.text, lt), F.UI(18, 600), AL('left'));
      if (r.val) { const right = xe + 12 + measure(T(r.val), FG(18, 700)) > x + w + 70; text(T(r.val), right ? xe - 10 : xe + 12, yy + 1, right ? C.sky : col, FG(18, 700), right ? 'right' : 'left'); }
      if (r.note) text(T(r.note), HE ? x + w : x, yy + bh / 2 + 14, C.muted, F.UI(15, 600), AL('left'));
    }));
  });
  return { X: Xd, y: yk };
}

/* ================================================================== the sawtooth: a low satellite's altitude over a year (topic 5) */
// Altitude (alt ± 9 km) against the days of one year: drag sinks it from alt + 5 to alt − 5 (K5.decayRate), then a reboost steps it straight up (a Hohmann climb of 10 km).
// o: {alt 420, f K5.F_MID (solar activity; K5.F_HIGH for a peak year), B 191 (the station's ballistic coefficient), upTo 365 (days drawn), arrows 1 (alpha of the C.c reboost
//     arrows), band 1 (alpha of the kept band), axes 1 (0 for a mini version with no labels), col C.star, w 2.4, a 1}
// Returns {P, rate (m a day), every (days between reboosts), one (m/s a reboost), perYear (m/s), boosts [days], now (altitude at upTo)}.
function sawtooth(x, y, w, h, o) {
  o = o || {};
  const alt = o.alt || 420, f = o.f || K5.F_MID, B = o.B || 191, up = o.upTo === undefined ? 365 : o.upTo, P = plotBox(x, y, w, h, { x0: 0, x1: 365, y0: alt - 9, y1: alt + 9 });
  const rate = K5.decayRate(alt, f, B) * 86400, every = 10000 / rate, one = K5.hohmann(K4.RE + alt - 5, K4.RE + alt + 5).dv * 1000, res = { P: P, rate: rate, every: every, one: one, perYear: one * 365.25 / every, boosts: [] };
  grp(o.a === undefined ? 1 : o.a, () => {
    const ax = o.axes === undefined ? 1 : o.axes;
    if (o.band !== 0) grp(o.band === undefined ? 1 : o.band, () => { ctx.save(); ctx.fillStyle = rgba(C.a, 0.1); ctx.fillRect(x, P.Y(alt + 5), w, P.Y(alt - 5) - P.Y(alt + 5)); ctx.restore(); });
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); ctx.restore();
    if (ax) grp(ax, () => {
      for (let v = -5; v <= 5; v += 5) { line(x, P.Y(alt + v), x + w, P.Y(alt + v), rgba('#ffffff', 0.06), 1); text(K4.fmt(alt + v), x - 8, P.Y(alt + v), C.muted, F.SN(13), 'right'); }
      for (let m = 0; m <= 12; m += 3) { line(P.X(m * 30.44), y + h, P.X(m * 30.44), y + h + 5, C.muted, 1); text(String(m), P.X(m * 30.44), y + h + 16, C.muted, F.SN(13)); }
      text(T('months'), x + w / 2, y + h + 36, C.muted, F.UI(15, 600));
      text(T('altitude, km'), x + 8, y - 14, C.muted, F.UI(15, 600), 'left');
    });
    let hh = alt + 5, now = hh; const pts = [[0, hh]];
    for (let d = 0; d <= Math.min(365, up) + 1e-9; d += 0.25) {
      const nh = hh - K5.decayRate(hh, f, B) * 86400 * 0.25 / 1000;
      if (nh <= alt - 5) { pts.push([d, alt - 5]); res.boosts.push(d); pts.push([d, alt + 5]); hh = alt + 5; } else { hh = nh; pts.push([d + 0.25, hh]); }
      now = hh;
    }
    res.now = now;
    P.clip(() => { ctx.save(); ctx.strokeStyle = o.col || C.star; ctx.lineWidth = o.w || 2.4; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach((p, j) => { if (p[0] > up) return; const X0 = P.X(p[0]), Y0 = P.Y(p[1]); j ? ctx.lineTo(X0, Y0) : ctx.moveTo(X0, Y0); }); ctx.stroke(); ctx.restore(); });
    if (o.arrows !== 0) grp(o.arrows === undefined ? 1 : o.arrows, () => res.boosts.forEach((b) => { if (b <= up && res.boosts.length <= 40) arrow(P.X(b), P.Y(alt - 5) + 18, P.X(b), P.Y(alt - 5) + 3, C.c, 2.2); }));
  });
  return res;
}

/* ================================================================== the geostationary box seen from the ground (topic 5) */
// A sky panel around one geostationary slot (a diagram: east to the right, north up), a grid in tenths of a degree, the box of ±0.1° (C.c) and the satellite's path (C.star).
// The inclination grows K5.GEO_DI a year (the daily north-south swing), the longitude drifts with the acceleration −GEO_ACC·sin(2(lon − 75.1°)) (K5.GEO_ACC, K5.GEO_STABLE).
// o: {days 0 (since the corrections stopped), ns 1, ew 1 (multipliers of the two effects: 0 switches one off), lon 0 (the slot's longitude), keep 0 (0..1: station keeping on),
//     trail 1 (alpha of the path), span 0.5 (degrees from the centre to the panel's side; the panel's height is h), grid 1, labels 1 ('north', 'east', 'west'), box 1, a 1}
// Returns {sat [x, y], XY(lonDeg, latDeg), sc (px per degree), inc (deg now), drift (deg now)}.
function geoBox(x, y, w, h, o) {
  o = o || {};
  const span = o.span || 0.5, sc = w / 2 / span, cx = x + w / 2, cy = y + h / 2, XY = (lo, la) => [cx + lo * sc, cy - la * sc];
  const acc = -K5.GEO_ACC * Math.sin(2 * ((o.lon || 0) - K5.GEO_STABLE) * D2R) * (o.ew === undefined ? 1 : o.ew), rate = K5.GEO_DI / 365.25 * (o.ns === undefined ? 1 : o.ns);
  const T0 = o.days || 0, keep = clamp(o.keep || 0), EDGE = 0.08, sg = acc >= 0 ? 1 : -1, tc = Math.abs(acc) > 1e-7 ? Math.sqrt(16 * EDGE / Math.abs(acc)) : 1e9;
  const state = (t, kp) => {
    let lo, inc;
    if (!kp) { lo = 0.5 * acc * t * t; inc = rate * t; }
    else { const u = (t % tc) - tc / 2; lo = Math.abs(acc) > 1e-7 ? sg * (0.5 * Math.abs(acc) * u * u - EDGE) : 0; inc = rate > 0 ? Math.abs(-EDGE + rate * (t % (2 * EDGE / rate))) : 0; }
    return [lo, inc * Math.sin(2 * Math.PI * t), inc];
  };
  const res = { XY: XY, sc: sc };
  grp(o.a === undefined ? 1 : o.a, () => {
    ctx.save(); ctx.fillStyle = rgba(C.bg2, 0.9); ctx.fillRect(x, y, w, h); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    if (o.grid !== 0) for (let v = -Math.floor(span * 10) / 10; v <= span + 1e-6; v += 0.1) { line(cx + v * sc, y, cx + v * sc, y + h, rgba('#ffffff', 0.06), 1); line(x, cy - v * sc, x + w, cy - v * sc, rgba('#ffffff', 0.06), 1); }
    if (o.box !== 0) grp(o.box === undefined ? 1 : o.box, () => { ctx.save(); ctx.fillStyle = rgba(C.c, 0.1); ctx.fillRect(cx - 0.1 * sc, cy - 0.1 * sc, 0.2 * sc, 0.2 * sc); ctx.strokeStyle = C.c; ctx.lineWidth = 2; ctx.strokeRect(cx - 0.1 * sc, cy - 0.1 * sc, 0.2 * sc, 0.2 * sc); ctx.restore(); });
    const pts = [], pk = []; let cur = [0, 0, 0], ck = [0, 0, 0];
    for (let t = 0; t <= T0 + 1e-9; t += 1 / 24) { cur = state(t, false); pts.push(XY(cur[0], cur[1])); if (keep > 0) { ck = state(t, true); pk.push(XY(ck[0], ck[1])); } }
    const path = (pp, al) => { if (pp.length < 2) return; ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = rgba(C.star, 0.75); ctx.lineWidth = 1.3; ctx.beginPath(); pp.forEach((p, j) => (j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); ctx.restore(); };
    const tr = o.trail === undefined ? 1 : o.trail;
    if (keep < 1) path(pts, tr * (1 - keep)); if (keep > 0) path(pk, tr * keep);
    ctx.restore();
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); ctx.restore();
    const lo = mixN(cur[0], ck[0], keep), la = mixN(cur[1], ck[1], keep);
    res.inc = mixN(cur[2], ck[2], keep); res.drift = lo;
    const p = XY(clamp(lo, -span, span), clamp(la, -h / 2 / sc, h / 2 / sc)); res.sat = p;
    if (Math.abs(lo) <= span) sat(p[0], p[1], 1); else arrow(cx + Math.sign(lo) * (w / 2 - 40), cy, cx + Math.sign(lo) * (w / 2 - 6), cy, C.star, 3);
    if (o.labels !== 0) grp(o.labels === undefined ? 1 : o.labels, () => { text(T('north'), cx, y + 14, C.muted, F.UI(14, 600)); text(T('east'), x + w - 8, y + h - 14, C.muted, F.UI(14, 600), 'right'); text(T('west'), x + 8, y + h - 14, C.muted, F.UI(14, 600), 'left'); });
  });
  return res;
}

/* ================================================================== the delta-v budget (topic 5 and the summary) */
// A bar of labelled slices in reading order: x the bar's reading-order start edge (already mirrored by the caller, as calendarStrip), w its length.
// slices [{label, frac (share of the bar), col, empty 0..1 (share of the slice already used: it empties from its reading-order end), sub (n thin dividers: yearly cells), a}];
// o: {h 36, title (string over the bar at its reading-order start), labels 1 (alpha of the labels under the slices), a 1}. Returns {x0(k), x1(k) (canvas x of slice k's ends), y}.
function budgetBar(x, y, w, slices, o) {
  o = o || {};
  const h = o.h || 36, sgn = HE ? -1 : 1, ends = [];
  let cur = 0;
  slices.forEach((s) => { ends.push([cur, cur + s.frac]); cur += s.frac; });
  const px = (f) => x + sgn * f * w;
  grp(o.a === undefined ? 1 : o.a, () => {
    if (o.title) text(T(o.title), x, y - h / 2 - 18, C.text, FG(19, 700), AL('left'));
    ctx.save(); rrect(Math.min(x, px(1)), y - h / 2, w, h, 8); ctx.fillStyle = rgba(C.bg2, 0.9); ctx.fill(); ctx.restore();
    slices.forEach((s, k) => grp(s.a === undefined ? 1 : s.a, () => {
      const [f0, f1] = ends[k], used = clamp(s.empty || 0), fFull = f0 + (f1 - f0) * (1 - used);
      const xa = px(f0), xb = px(fFull), xc = px(f1);
      ctx.save(); ctx.fillStyle = s.col || C.c; ctx.fillRect(Math.min(xa, xb), y - h / 2 + 2, Math.abs(xb - xa), h - 4); ctx.restore();
      ctx.save(); ctx.strokeStyle = hx(s.col || C.c, '88'); ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.strokeRect(Math.min(xb, xc), y - h / 2 + 2, Math.abs(xc - xb), h - 4); ctx.restore();
      if (s.sub) for (let j = 1; j < s.sub; j++) { const xx = px(f0 + (f1 - f0) * j / s.sub); line(xx, y - h / 2 + 3, xx, y + h / 2 - 3, rgba(C.sky, 0.7), 1.2); }
      line(xc, y - h / 2, xc, y + h / 2, C.sky, 2);
      if (s.label && o.labels !== 0) grp(o.labels === undefined ? 1 : o.labels, () => text(T(s.label), (xa + xc) / 2, y + h / 2 + 18, mix(C.ink2, s.col || C.c, 0.4), F.UI(15, 700)));
    }));
    ctx.save(); rrect(Math.min(x, px(1)), y - h / 2, w, h, 8); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  });
  return { x0: (k) => px(ends[k][0]), x1: (k) => px(ends[k][1]), y: y };
}

/* ================================================================== clearing a low orbit (topic 5) */
// The Earth (k px/km) with a circular orbit at alt; after a braking burn of dv m/s at the left point the orbit is an ellipse whose right side (perigee) dips toward the air;
// with decay (0..1) the apogee comes down along K5.decayPath until the path ends in the air. The satellite moves counter-clockwise.
// o: {alt 800, dv 0 (m/s), decay 0, ring 1 (alpha of the original ring; dashed once dv > 0), air 1, airKm 120 (drawn airExag times thicker), airExag 3, sat (mean anomaly from
//     the burn point) or null, burn 0 (alpha of the braking arrow at the burn point, C.d), flash 0 (a drag flash at perigee), labels 0 ('perigee'), col C.star}
// Returns {hp, ha, pt(M), peri, apo}.
const K5_DISP = {};
function disposalView(cx, cy, k, o) {
  o = o || {};
  const alt = o.alt || 800, dv = o.dv || 0, key = alt + ':' + dv;
  let hp = alt, ha = alt;
  if (dv > 0) {
    const c = K5_DISP[key] || (K5_DISP[key] = (() => { const h0 = K5.hpFor(alt, dv); return { hp: h0, path: h0 > K5.H_END + 5 ? K5.decayPath(h0, alt, K5.F_MID, K5.B_TYP, 8) : [[0, h0, alt]] }; })());
    const p = c.path, u = clamp(o.decay || 0) * (p.length - 1), j = Math.min(p.length - 2, Math.floor(u)), v = u - j;
    hp = p.length > 1 ? mixN(p[j][1], p[j + 1][1], v) : c.hp; ha = p.length > 1 ? mixN(p[j][2], p[j + 1][2], v) : alt;
  }
  const a = K4.RE + (hp + ha) / 2, e = (ha - hp) / (2 * K4.RE + hp + ha), b = a * Math.sqrt(1 - e * e), ex = o.airExag || 3, er = K4.RE * k;
  const at = (E) => [cx + a * (Math.cos(E) - e) * k, cy - b * Math.sin(E) * k];   // perigee to the right
  if (o.air !== 0) grp(o.air === undefined ? 1 : o.air, () => { const R2 = (K4.RE + (o.airKm || 120) * ex) * k, g = ctx.createRadialGradient(cx, cy, er, cx, cy, R2); g.addColorStop(0, rgba(C.d, 0.55)); g.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R2, 0, 2 * Math.PI); ctx.fill(); });
  earth(cx, cy, er);
  grp(o.ring === undefined ? 1 : o.ring, () => circle(cx, cy, (K4.RE + alt) * k, dv > 0 ? hx(C.muted, 'aa') : (o.col || C.star), dv > 0 ? 1.4 : 2.4, dv > 0 ? [5, 6] : null));
  if (dv > 0) { ctx.save(); ctx.strokeStyle = o.col || C.star; ctx.lineWidth = 2.4; ctx.beginPath(); for (let j = 0; j <= 160; j++) { const p = at(2 * Math.PI * j / 160); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); ctx.restore(); }
  const peri = at(0), apo = at(Math.PI);
  if (o.burn) grp(o.burn, () => arrow(apo[0], apo[1], apo[0], apo[1] - 46, C.d, 3.4));     // against the motion: the satellite goes down at the left point
  if (o.labels && dv > 0) grp(o.labels, () => tagPad('perigee', peri[0] + 14, peri[1] + 18, C.d, F.UI(15, 700), 'left'));
  if (o.flash) grp(o.flash, () => { const g = ctx.createRadialGradient(peri[0], peri[1], 0, peri[0], peri[1], 22); g.addColorStop(0, rgba(C.starHot, 0.95)); g.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(peri[0], peri[1], 22, 0, 2 * Math.PI); ctx.fill(); });
  const pt = (M) => at(Math.PI + K4.kepler(M, e) * 1);
  if (o.sat !== undefined && o.sat !== null) { const E = K4.kepler(o.sat, e), p = [cx + a * (Math.cos(E + Math.PI) - e) * k, cy - b * Math.sin(E + Math.PI) * k]; sat(p[0], p[1], 1); }
  return { hp: hp, ha: ha, peri: peri, apo: apo, pt: pt };
}
// years left in orbit (log, half a day to 5,000 years) against the braking burn (0 .. 320 m/s) for a satellite at alt; dashed lines at 25 and 5 years.
// o: {alt 800, upTo 320 (m/s drawn), dot (m/s) or null, dotLabel, lines 1, labels25, labels5, col C.d, axes 1, a 1}. Returns P with P.stay(dv) (seconds; cached per alt).
const K5_STAY = {};
function disposalGraph(x, y, w, h, o) {
  o = o || {};
  const alt = o.alt || 800, col = o.col || C.d, P = plotBox(x, y, w, h, { x0: 0, x1: 320, y0: 0.5 * 86400, y1: 5000 * YR5, ylog: true });
  const tab = K5_STAY[alt] || (K5_STAY[alt] = (() => { const r = []; for (let d = 0; d <= 320; d += 8) r.push([d, K5.stay(alt, K5.hpFor(alt, d))]); return r; })());
  P.stay = (dv) => { const u = clamp(dv / 320) * (tab.length - 1), j = Math.min(tab.length - 2, Math.floor(u)), v = u - j, A = Math.max(tab[j][1], 1), B = Math.max(tab[j + 1][1], 1); return Math.exp(Math.log(A) * (1 - v) + Math.log(B) * v); };
  grp(o.a === undefined ? 1 : o.a, () => {
    grp(o.axes === undefined ? 1 : o.axes, () => {
      P.frame();
      [[86400, 'day'], [30.44 * 86400, 'month'], [YR5, 'year'], [10 * YR5, '10 years'], [100 * YR5, '100 years'], [1000 * YR5, '1,000 years']].forEach((q) => { line(x, P.Y(q[0]), x + w, P.Y(q[0]), rgba('#ffffff', 0.06), 1); text(T(q[1]), x - 8, P.Y(q[0]), C.muted, F.UI(14, 600), 'right'); });
      for (let q = 0; q <= 300; q += 50) { line(P.X(q), y + h, P.X(q), y + h + 5, C.muted, 1); text(String(q), P.X(q), y + h + 16, C.muted, F.SN(13)); }
      text(T('braking burn, m/s'), x + w / 2, y + h + 38, C.muted, F.UI(16, 600));
      tagPad('years left in orbit', x + w - 10, y + 18, C.muted, F.UI(15, 600), 'right');
    });
    if (o.lines !== 0) grp(o.lines === undefined ? 1 : o.lines, () => [[25, o.labels25 || '25 years', C.ink2], [5, o.labels5 || '5 years', C.text]].forEach((q) => { line(x, P.Y(q[0] * YR5), x + w, P.Y(q[0] * YR5), hx(q[2], 'bb'), 1.6, [7, 5]); tagPad(q[1], x + w - 10, P.Y(q[0] * YR5) - 14, q[2], F.UI(14, 700), 'right'); }));
    P.curve(P.stay, 0, 320, 80, col, 3, null, (o.upTo === undefined ? 320 : o.upTo) / 320);
    if (o.dot !== undefined && o.dot !== null) { const X0 = P.X(o.dot), Y0 = P.Y(P.stay(o.dot)); dot(X0, Y0, 6.5, C.star); circle(X0, Y0, 6.5, C.text, 1.3); if (o.dotLabel) tagPad(o.dotLabel, X0 + 12, Y0 - 22, C.star, F.UI(16, 700), 'left'); }
  });
  return P;
}

/* ================================================================== the sun-synchronous view from above the north pole (topic 6) */
// The Earth seen from above the north pole (east is counter-clockwise), the day side toward the Sun, the orbit plane as a line through it (C.b) with its ascending end
// marked, and the direction to the Sun as a gold ray. o: {sun Math.PI (math angle of the direction to the Sun, rad), plane (math angle of the line's ascending end; default
// sun + (10.5 − 12) · 15° on the day side... the local time lt of o.lt), lt 10.5, ghost (angle of a dashed start line) or null, arc 0 (alpha of the arc from the Sun ray to the
// line), lock 0, L 1.9 (half length of the line / R), ray 1, labels 1 ('sunlight'), planeCol C.b}. Returns {end [x, y] (the ascending end), sunTip [x, y]}.
function ssoView(cx, cy, R, o) {
  o = o || {};
  const sun = o.sun === undefined ? Math.PI : o.sun, plane = o.plane === undefined ? sun + ((o.lt === undefined ? 10.5 : o.lt) - 12) * 15 * D2R : o.plane, L = (o.L || 1.9) * R;
  const P = (ang, r) => [cx + r * Math.cos(ang), cy - r * Math.sin(ang)];
  if (o.ray !== 0) grp(o.ray === undefined ? 1 : o.ray, () => { const a = P(sun, R * 3.1), b = P(sun, R + 10); arrow(a[0], a[1], b[0], b[1], C.star, 2.6); sunDisc(P(sun, R * 3.35)[0], P(sun, R * 3.35)[1], 13); if (o.labels !== 0) { const m = P(sun, R * 2.2); tagPad('sunlight', m[0], m[1] + 20, C.star, F.UI(15, 700)); } });
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fillStyle = '#0d1a33'; ctx.fill();
  ctx.fillStyle = rgba(C.a, 0.75); ctx.beginPath(); ctx.arc(cx, cy, R, -sun - Math.PI / 2, -sun + Math.PI / 2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = hx(C.a, 'aa'); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
  dot(cx, cy, 2.5, C.text);
  if (o.ghost !== undefined && o.ghost !== null) { const a = P(o.ghost, L), b = P(o.ghost + Math.PI, L); line(a[0], a[1], b[0], b[1], hx(C.muted, 'cc'), 1.6, [5, 5]); }
  if (o.arc) grp(o.arc, () => { const rr = R * 1.45; let d = ((plane - sun) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI; ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, rr, -sun, -(sun + d), d > 0); ctx.stroke(); ctx.restore(); if (o.lock) { const m = P(sun + d / 2, rr + 16); lockIcon(m[0], m[1] + 3, 0.8, 0, C.star); } });
  const a = P(plane, L), b = P(plane + Math.PI, L);
  line(b[0], b[1], a[0], a[1], o.planeCol || C.b, 3);
  dot(a[0], a[1], 5.5, o.planeCol || C.b); circle(a[0], a[1], 5.5, C.text, 1.2);
  return { end: a, sunTip: P(sun, R + 10) };
}
// the local time of the crossing against the months of one year (a graph: months to the right). o: {lt0 10.5, perMonth 0 (hours a month the crossing slips; −2 for a polar plane),
// upTo 12, dot 1, ref 1 (dashed line at lt0), col C.b, axes 1, a 1}. Returns P with P.lt(m).
function ltGraph(x, y, w, h, o) {
  o = o || {};
  const lt0 = o.lt0 === undefined ? 10.5 : o.lt0, pm = o.perMonth || 0, P = plotBox(x, y, w, h, { x0: 0, x1: 12, y0: lt0 - 6.5, y1: lt0 + 6.5 }), up = o.upTo === undefined ? 12 : o.upTo;
  P.lt = (m) => lt0 + pm * m;
  grp(o.a === undefined ? 1 : o.a, () => {
    grp(o.axes === undefined ? 1 : o.axes, () => {
      P.frame();
      for (let v = Math.ceil(lt0 - 6); v <= lt0 + 6; v += 2) { line(x, P.Y(v), x + w, P.Y(v), rgba('#ffffff', 0.06), 1); text(K4.hm(v), x - 8, P.Y(v), C.muted, F.SN(13), 'right'); }
      for (let m = 0; m <= 12; m += 3) { line(P.X(m), y + h, P.X(m), y + h + 5, C.muted, 1); text(String(m), P.X(m), y + h + 16, C.muted, F.SN(13)); }
      text(T('months'), x + w / 2, y + h + 36, C.muted, F.UI(15, 600));
      tagPad('local time of the crossing', x + w - 10, y + 18, C.muted, F.UI(15, 600), 'right');
    });
    if (o.ref !== 0) grp(o.ref === undefined ? 1 : o.ref, () => line(x, P.Y(lt0), x + w, P.Y(lt0), hx(C.muted, 'cc'), 1.4, [5, 5]));
    P.curve(P.lt, 0, 12, 60, o.col || C.b, 3, null, up / 12);
    if (o.dot !== 0) { const v = P.lt(up); if (v > lt0 - 6.5 && v < lt0 + 6.5) { dot(P.X(up), P.Y(v), 6.5, C.star); circle(P.X(up), P.Y(v), 6.5, C.text, 1.3); } }
  });
  return P;
}

/* ================================================================== the ladders of lock altitudes (topic 6) */
// Two altitude ladders (x: 200 .. 1,250 km over w px, a diagram): above, 'a perfect sphere' (no precession); below, 'the real Earth' at inclination inc; a slanted dashed
// line joins each tick (12 to 16 laps a day) to its corrected place. o: {inc 98, gap 120, lines 1, labels 1, hl 15 (the laps a day marked in gold with its altitude), a 1}
// Returns {X(km), sphere(R), real(R)}.
function lockLadder(x, y, w, o) {
  o = o || {};
  const inc = o.inc === undefined ? 98 : o.inc, gap = o.gap || 120, X0 = (km) => x + (km - 200) / 1050 * w, y2 = y + gap;
  const sph = (R) => K5.lockAlt(R, 1, 0, false), real = (R) => K5.lockAlt(R, 1, inc, true);
  grp(o.a === undefined ? 1 : o.a, () => {
    line(x, y, x + w, y, hx(C.muted, 'aa'), 1.6); line(x, y2, x + w, y2, hx(C.b, 'aa'), 1.6);
    text(T('a perfect sphere'), HE ? x + w : x, y - 40, C.ink2, F.UI(17, 700), AL('left'));
    text(T('the real Earth'), HE ? x + w : x, y2 - 40, C.b, F.UI(17, 700), AL('left'));
    for (let q = 200; q <= 1200; q += 200) { line(X0(q), y2 + 34, X0(q), y2 + 39, C.muted, 1); text(K4.fmt(q), X0(q), y2 + 50, C.muted, F.SN(13)); }
    line(x, y2 + 34, x + w, y2 + 34, C.line, 1); text(T('altitude, km'), HE ? x : x + w, y2 + 66, C.muted, F.UI(15, 600), HE ? 'left' : 'right');
    for (let R = 12; R <= 16; R++) {
      const hs = sph(R), hr = real(R), big = R === (o.hl === undefined ? 15 : o.hl);
      if (hs == null || hr == null || hs < 200 || hs > 1250) continue;
      const col = big ? C.star : C.ink2;
      if (o.lines !== 0) grp(o.lines === undefined ? 1 : o.lines, () => line(X0(hs), y + 8, X0(hr), y2 - 8, hx(col, big ? 'cc' : '66'), big ? 1.8 : 1.2, [3, 4]));
      line(X0(hs), y - 9, X0(hs), y + 9, col, big ? 2.6 : 1.6); line(X0(hr), y2 - 9, X0(hr), y2 + 9, big ? C.star : C.b, big ? 3 : 1.8);
      if (o.labels !== 0) { text(String(R), X0(hs), y - 20, col, F.SN(big ? 17 : 14)); text(String(R), X0(hr), y2 + 20, big ? C.star : C.b, F.SN(big ? 17 : 14)); }
    }
  });
  return { X: X0, sphere: sph, real: real };
}

/* ================================================================== the frozen orbit: two pushes on the perigee (topic 6) */
// The orbit seen from the side, north up (a diagram): an exaggerated near-polar ellipse around the Earth at (cx, cy), semi-major axis A px (eDraw 0.28), the perigee at the
// top turned by ang (rad, counter-clockwise); the satellite moves counter-clockwise, so 'backward' at the top is to the right. The bulge turns the perigee backward at
// rate j2 (K4.apsRate of a 786 km, 98.6° orbit: 2.94° a day); the north-south asymmetry pushes it forward at j2 · eF / e (eF = K5.frozenE, 0.00103).
// o: {e eF, ang 0, push2 1, push3 1 (alphas of the two arrows at the perigee: C.b backward, C.a forward), bars 0 (alpha of the two bars under the picture, degrees a day), barY (cy + A + 70),
//     unit 34 (px per degree a day), pear 0 (0..1: the Earth's outline as a pear, much exaggerated), mirror 0 (alpha of the dashed mirror line), sat (eccentric anomaly) or null, lock 0, earthR (A · 0.5)}
// Returns {peri [x, y], j2, j3 (degrees a day)}.
function frozenPushes(cx, cy, A, o) {
  o = o || {};
  const eF = K5.frozenE(K4.RE_EQ + 786, 98.62), e = o.e || eF, j2 = Math.abs(K4.apsRate(K4.RE_EQ + 786, 0, 98.62)), j3 = j2 * eF / e;
  const ed = 0.28, B = A * Math.sqrt(1 - ed * ed), th = Math.PI / 2 + (o.ang || 0), c = Math.cos(th), s = Math.sin(th), er = o.earthR || A * 0.5;
  const XY = (x, y) => [cx + x * c - y * s, cy - (x * s + y * c)], at = (E) => XY(A * (Math.cos(E) - ed), B * Math.sin(E));
  if (o.mirror) grp(o.mirror, () => line(cx - er * 1.6, cy, cx + er * 1.6, cy, hx(C.muted, 'cc'), 1.4, [6, 5]));
  const pr = clamp(o.pear || 0);
  ctx.save(); ctx.beginPath();
  for (let j = 0; j <= 96; j++) { const q = 2 * Math.PI * j / 96, rr = er * (1 + pr * 0.12 * Math.sin(q) * (1 - 0.4 * Math.cos(2 * q)) + pr * 0.05 * Math.cos(2 * q)); const X1 = cx + rr * Math.cos(q), Y1 = cy - rr * Math.sin(q); j ? ctx.lineTo(X1, Y1) : ctx.moveTo(X1, Y1); }
  ctx.closePath(); ctx.fillStyle = C.sky; ctx.fill(); const g = ctx.createRadialGradient(cx - er * 0.3, cy - er * 0.3, er * 0.1, cx, cy, er * 1.1); g.addColorStop(0, hx(C.a, 'cc')); g.addColorStop(1, hx(C.a, '33')); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = hx(C.a, '88'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  text(T('north'), cx, cy - er + 14, C.text, F.UI(14, 600));
  ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.2; ctx.beginPath(); for (let j = 0; j <= 120; j++) { const p = at(2 * Math.PI * j / 120); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); ctx.restore();
  const peri = at(0); dot(peri[0], peri[1], 6.5, C.d); circle(peri[0], peri[1], 6.5, C.text, 1.2);
  if (o.lock) grp(o.lock, () => lockIcon(peri[0] + 24, peri[1] - 14, 0.75, 0, C.star));
  const tang = [-s, -c];                                            // direction of motion at the perigee (counter-clockwise); its opposite is 'backward'
  const L2 = Math.min(90, j2 * (o.unit || 34)), L3 = Math.min(140, j3 * (o.unit || 34));
  if (o.push2 !== 0) grp(o.push2 === undefined ? 1 : o.push2, () => arrow(peri[0], peri[1] - 12, peri[0] - tang[0] * L2, peri[1] - 12 - tang[1] * L2, C.b, 3.4));
  if (o.push3) grp(o.push3, () => arrow(peri[0], peri[1] - 26, peri[0] + tang[0] * L3, peri[1] - 26 + tang[1] * L3, C.a, 3.4));
  if (o.sat !== undefined && o.sat !== null) { const p = at(o.sat); sat(p[0], p[1], 1); }
  if (o.bars) grp(o.bars, () => {
    const by = o.barY || cy + A + 70, u = o.unit || 34;
    line(cx, by - 30, cx, by + 30, C.ink2, 2);
    ctx.save(); ctx.fillStyle = C.b; ctx.fillRect(cx, by - 22, Math.min(200, j2 * u), 16); ctx.fillStyle = C.a; ctx.fillRect(cx - Math.min(200, j3 * u), by + 6, Math.min(200, j3 * u), 16); ctx.restore();
    text(T('backward'), cx + 8, by - 40, C.b, F.UI(15, 700), 'left'); text(T('forward'), cx - 8, by + 40, C.a, F.UI(15, 700), 'right');
  });
  return { peri: peri, j2: j2, j3: j3 };
}

/* ================================================================== node lines opening like a fan (topic 6) */
// The Earth seen from above the north pole with the node lines of several orbit planes through its centre. o: {lines [{ang (math angle of the ascending end, rad), col, a, label}],
// arcs 0 (alpha of the arcs between consecutive lines, with the angle in degrees), L 2.1 (half length / R), grid 0.6}. Returns {end(i) [x, y]}.
function planeFan(cx, cy, R, o) {
  o = o || {};
  const L = (o.L || 2.1) * R, ls = o.lines || [], P = (ang, r) => [cx + r * Math.cos(ang), cy - r * Math.sin(ang)];
  globe(cx, cy, R, { lat0: 90, grid: o.grid === undefined ? 0.6 : o.grid });
  ls.forEach((q) => grp(q.a === undefined ? 1 : q.a, () => { const a = P(q.ang, L), b = P(q.ang + Math.PI, L); line(b[0], b[1], a[0], a[1], q.col || C.b, 2.6); dot(a[0], a[1], 5, q.col || C.b); if (q.label) tagPad(q.label, P(q.ang, L + 30)[0], P(q.ang, L + 30)[1], q.col || C.b, F.UI(15, 700)); }));
  if (o.arcs) grp(o.arcs, () => { for (let k = 1; k < ls.length; k++) { const a0 = ls[k - 1].ang, a1 = ls[k].ang, rr = L * 0.72; ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, rr, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore(); const m = P((a0 + a1) / 2, rr + 18); text(K4.fmt(Math.abs(a1 - a0) / D2R, 0) + '°', m[0], m[1], C.star, F.SN(16)); } });
  return { end: (i) => P(ls[i].ang, L) };
}

/* ================================================================== the table of the whole chapter (topic 6) */
// perturbation · what it changes · fight or use, in reading order (x the table's left edge in design coordinates, mirrored inside; w its width).
// o: {rows [alpha per row] (default all 1), fight 0 (alpha of the 'fight' marks: a fuel gauge, C.d), use 0 (alpha of the 'use' mark over the J2 and J3 rows, C.b), works 0
//     (alpha of drag's second mark), rowH 54, head 1}. Rows: oblateness (J2) · north-south asymmetry (J3) · uneven gravity field · drag · the Sun and the Moon · radiation pressure.
const FIGHT_ROWS = [['oblateness (J2)', 'Ω, ω', 'use', C.b], ['north-south asymmetry (J3)', 'e, ω', 'use', C.a], ['uneven gravity field', 'drift along the equator (GEO)', 'fight', C.ink2],
  ['drag', 'a, e', 'fight', C.d], ['the Sun and the Moon', 'i', 'fight', C.e], ['solar radiation pressure', 'e', 'fight', C.flare]];
function fightUseTable(x, y, w, o) {
  o = o || {};
  const rh = o.rowH || 54, cw = [0.36, 0.25, 0.39].map((f) => f * w), cs = [0, cw[0], cw[0] + cw[1]];
  const cx0 = (j) => HE ? x + w - cs[j] : x + cs[j], tx = (j) => cx0(j) + (HE ? -16 : 16), rows = o.rows || [];
  card(x - 10, y - rh * 0.9, w + 20, rh * (FIGHT_ROWS.length + 1) + 8, C.line, 'ee');
  grp(o.head === undefined ? 1 : o.head, () => ['perturbation', 'what it changes', 'fight or use'].forEach((s, j) => text(T(s), tx(j), y - rh * 0.35, C.muted, F.UI(17, 700), AL('left'))));
  line(x, y, x + w, y, C.line, 1.5);
  FIGHT_ROWS.forEach((r, k) => grp(rows[k] === undefined ? 1 : rows[k], () => {
    const yy = y + rh * (k + 0.5);
    if (k) line(x + 8, yy - rh / 2, x + w - 8, yy - rh / 2, rgba('#ffffff', 0.06), 1);
    dot(cx0(0) + (HE ? -10 : 10), yy, 5, r[3]);
    text(T(r[0]), tx(0) + (HE ? -10 : 10), yy, C.text, F.UI(19, 600), AL('left'));
    text(T(r[1]), tx(1), yy, C.ink2, FG(19, 600), AL('left'));
    if (r[2] === 'fight' && o.fight) grp(o.fight, () => { fuelGauge(tx(2) + (HE ? -22 : 22), yy + 10, 0.5, 0.4); text(T('fight'), tx(2) + (HE ? -54 : 54), yy, C.d, F.UI(19, 700), AL('left')); });
    if (k === 3 && o.works) grp(o.works, () => text(T('and at the end of life: clears the orbit'), tx(2) + (HE ? -130 : 130), yy, C.c, F.UI(15, 700), AL('left')));
  }));
  if (o.use) grp(o.use, () => {
    const y0 = y + 6, y1 = y + rh * 2 - 6, bx = tx(2) + (HE ? -6 : 6);
    ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(bx + (HE ? -8 : 8), y0); ctx.lineTo(bx, y0); ctx.lineTo(bx, y1); ctx.lineTo(bx + (HE ? -8 : 8), y1); ctx.stroke(); ctx.restore();
    const lines = fitLines(T('use: sun-synchronous, repeat track, frozen, spreading planes'), F.UI(17, 700), cw[2] - 40);
    lines.forEach((s, j) => text(s, bx + (HE ? -18 : 18), (y0 + y1) / 2 + (j - (lines.length - 1) / 2) * 24, C.b, F.UI(17, 700), AL('left')));
  });
  return { rowY: (k) => y + rh * (k + 0.5), colX: tx };
}

/* ================================================================== the life of one satellite (the summary) */
// A line in reading order from xs (its start, under a small rocket) to xe (already mirrored by the caller), at height y, with year ticks.
// o: {p 1 (share drawn), years 5 (ticks), ticks 1, rocket 1, stations [{f (0..1 along the line), label, col, a}] (a dot on the line, the label under it),
//     burns [{f, big, a, col}] (ticks below the line: small C.c, big C.e by default), end 0 (0..1: the last tenth of the line bends down into the air, C.d),
//     fuel (0..1 or null: a vertical fuel bar at fuelX), fuelX (default xe + 70 in reading order), col C.ink2}
// Returns {pos(f) [x, y]}.
function lifeLine(xs, xe, y, o) {
  o = o || {};
  const p = o.p === undefined ? 1 : clamp(o.p), endB = clamp(o.end || 0), sg = xe > xs ? 1 : -1;
  const pos = (f) => { const x0 = xs + (xe - xs) * f; if (f <= 0.88 || endB <= 0) return [x0, y]; const u = (f - 0.88) / 0.12; return [x0, y + endB * 70 * u * u]; };
  const col = o.col || C.ink2;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath();
  for (let j = 0; j <= 80; j++) { const f = p * j / 80, q = pos(f); j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
  ctx.stroke(); ctx.restore();
  if (endB > 0 && p > 0.88) grp(endB, () => { const q = pos(Math.min(p, 1)); const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], 26); g.addColorStop(0, rgba(C.d, 0.6)); g.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q[0], q[1], 26, 0, 2 * Math.PI); ctx.fill(); });
  if (o.rocket !== 0) grp(o.rocket === undefined ? 1 : o.rocket, () => rocketIcon(xs - sg * 4, y - 28, 1.1));
  const yrs = o.years || 5;
  if (o.ticks !== 0) grp(o.ticks === undefined ? 1 : o.ticks, () => { for (let k = 0; k <= yrs; k++) { const f = k / yrs; if (f > p + 1e-6) break; const q = pos(f); line(q[0], q[1] - 7, q[0], q[1] + 7, col, 2); if (k > 0 && k < yrs) text(String(k), q[0], q[1] + 22, C.muted, F.SN(13)); } });
  (o.burns || []).forEach((b) => { if (b.f > p) return; grp(b.a === undefined ? 1 : b.a, () => { const q = pos(b.f), L = b.big ? 26 : 14; line(q[0], q[1] + 6, q[0], q[1] + 6 + L, b.col || (b.big ? C.e : C.c), b.big ? 3 : 2); }); });
  (o.stations || []).forEach((s) => { if (s.f > p + 1e-6) return; grp(s.a === undefined ? 1 : s.a, () => { const q = pos(s.f); dot(q[0], q[1], 7, s.col || C.star); circle(q[0], q[1], 7, C.text, 1.3); if (s.label) tagPad(s.label, q[0], q[1] - 26, s.col || C.star, F.UI(16, 700)); }); });
  if (o.fuel !== undefined && o.fuel !== null) {
    const fx = o.fuelX === undefined ? xe + sg * 70 : o.fuelX, fh = 140, lv = clamp(o.fuel);
    ctx.save(); rrect(fx - 13, y - fh / 2, 26, fh, 6); ctx.fillStyle = rgba(C.bg2, 0.9); ctx.fill(); ctx.restore();
    ctx.save(); ctx.fillStyle = lv < 0.15 ? C.d : C.c; ctx.fillRect(fx - 10, y + fh / 2 - 3 - (fh - 6) * lv, 20, (fh - 6) * lv); ctx.restore();
    ctx.save(); rrect(fx - 13, y - fh / 2, 26, fh, 6); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
    text(T('fuel'), fx, y + fh / 2 + 18, C.ink2, F.UI(15, 700));
  }
  return { pos: pos };
}

/* ================================================================== a numbered list that lights line by line (the opening's six questions) */
// items [{text, glyph(x, y) (draws a glyph about 56 px wide centred on (x, y)), a (alpha), lit 0..1}]; reading order: the number chip at the start, then the glyph, then the text.
// o: {x 150 (the start in English coordinates; mirrored inside with X()), y0 150, gap 66, size 24, numCol C.star}. Returns {y(k)}.
function questionList(items, o) {
  o = o || {};
  const x0 = X(o.x === undefined ? 150 : o.x), y0 = o.y0 || 150, gap = o.gap || 66, sz = o.size || 24, sg = HE ? -1 : 1;
  items.forEach((it, k) => grp(it.a === undefined ? 1 : it.a, () => {
    const yy = y0 + k * gap, lt = it.lit === undefined ? 1 : clamp(it.lit), dim = 0.42 + 0.58 * lt;
    grp(dim, () => {
      if (lt > 0.02) { ctx.save(); ctx.globalAlpha *= lt; rrect(Math.min(x0 - sg * 30, x0 + sg * 990), yy - gap * 0.45, 1020, gap * 0.9, 14); ctx.fillStyle = rgba(C.panel, 0.85); ctx.fill(); ctx.strokeStyle = rgba(C.star, 0.5); ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore(); }
      circle(x0, yy, 19, mix(C.muted, o.numCol || C.star, lt), 2); text(String(k + 1), x0, yy + 2, mix(C.muted, o.numCol || C.star, lt), F.NUM(26));
      if (it.glyph) it.glyph(x0 + sg * 72, yy);
      text(T(it.text), x0 + sg * 118, yy + 1, mix(C.ink2, C.text, lt), F.UI(sz, 600), AL('left'));
    });
  }));
  return { y: (k) => y0 + k * gap };
}
