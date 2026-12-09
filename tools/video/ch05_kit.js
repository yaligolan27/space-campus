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
   pictures
     globe(cx, cy, R, o)            orthographic globe with a graticule (no land); o.flat squashes the disc (oblateness); returns G
     orbit3d(G, inc, node, o)       an orbit ring on a globe: far half dimmed, node dot, faint plane disc, satellite, trail of
                                    earlier rings; returns {pt(u), vel(u), up(u), nodeP}
     beltEarth(cx, cy, R, o)        the Earth from the side: flattening (exaggerated), sphere + belt, the satellite's two pulls
     spinTop(x, y, s, t, o)         a spinning top pushed sideways: its axis sweeps a cone instead of falling
     nodeRateGraph(x, y, w, h, o)   degrees a day the plane turns: against altitude (o.mode 'alt') or inclination ('inc')
     orbitFace(o) planeView(o)      an orbit face-on (chapter 4's)
     rosette(cx, cy, o)             the orbit plane face-on: laps around an oblate Earth, perigee dots, the line of apsides sweeping
     bracketGraph(x, y, w, h, o)    (4 − 5 sin² i) against inclination 0–180°: zeros, forward/backward fills, the cosine overlay
     whoGraph(x, y, w, h, o)        who rules at which altitude: perturbing accelerations against altitude (log-log), a marker
     sweepTube(x, y, len, t, o)     the tube of air a satellite sweeps in one second, with molecules
     densityGraph(x, y, w, h, o)    air density (log) against altitude, the band from a quiet to a stormy Sun
     decayView(cx, cy, k, o) decayGraph(x, y, w, h, o)  an elliptical orbit decaying, and its apogee and perigee against time
     lifeGraph(x, y, w, h, o)       lifetime (log) against altitude, the Sun's band, dashed lines at 25 and 5 years
     fuelGraph(x, y, w, h, o)       share of the mass that is fuel against delta-v (rocket equation), a moving dot, a mass bar
     transferView(cx, cy, k, o)     two circular orbits to scale, the transfer half ellipse, the two burns, the satellite
     velTriangle(x, y, s, o)        the velocity triangle of a plane change: before, after, the burn
     priceLadder(x, y, w, rungs, o) maneuvers as rungs on a log delta-v scale, each with its fuel share
     sawtooth(x, y, w, h, o)        a low satellite's altitude over a year: drag sinks it, reboosts step it up
     geoBox(x, y, w, h, o)          the sky from the ground: the ±0.1° box, the daily north-south swing, the drift, the burns
     budgetBar(x, y, w, slices, o)  the delta-v budget as a bar of labelled slices that empty
     disposalView(cx, cy, k, o) disposalGraph(x, y, w, h, o)  a braking burn into the air, and years left against the burn
     poleView(o) ssoView(cx, cy, R, o) ltGraph(x, y, w, h, o)  the Earth from above the north pole, the plane line, the Sun ray,
                                    and the local time of the crossing over a year
     lockLadder(x, y, w, o)         lock altitudes on a sphere and on the real Earth at one inclination, slanted lines between
     frozenPushes(cx, cy, k, o)     the orbit from the side, perigee over the north, the two pushes as arrows and bars
     planeFan(cx, cy, R, o)         node lines of satellites at different altitudes opening like a fan (pole view)
     fightUseTable(x, y, w, o)      the table of the whole chapter: perturbation, what it changes, fight or use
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
  const P = alt ? plotBox(x, y, w, h, { x0: 200, x1: 36000, xlog: true, y0: 0, y1: 7 }) : plotBox(x, y, w, h, { x0: 0, x1: 180, y0: -7, y1: 7 });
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
        for (let v = -6; v <= 6; v += 3) { line(x, P.Y(v), x + w, P.Y(v), rgba('#ffffff', v ? 0.06 : 0.3), v ? 1 : 1.4); text(signed(v, 0) + '°', x - 8, P.Y(v), C.muted, F.SN(13), 'right'); }
        text(T('inclination'), x + w / 2, y + h + 38, C.muted, F.UI(16, 600));
        grp(o.words === undefined ? 1 : o.words, () => { text(T('eastward'), x + w - 12, y + 18, C.c, F.UI(16, 700), 'right'); text(T('westward'), x + 12, y + h - 18, C.d, F.UI(16, 700), 'left'); });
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
      text(T('forward'), P.X(22), P.Y(1.1), C.c, F.UI(16, 700)); text(T('forward'), P.X(158), P.Y(1.1), C.c, F.UI(16, 700));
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
      const at = { j2: [1500, 1, 'right'], moon: [600, 1, 'left'], sun: [600, -1, 'left'], srp: [2600, -1, 'left'], drag: [330, -1, 'right'] };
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
    ctx.save(); ctx.translate(x, y); ctx.rotate((o.dir === undefined ? Math.PI / 2 : o.dir) - Math.PI / 2); flame(0, -2, 0.55 * s * (0.7 + 0.3 * a)); ctx.restore();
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
