/* Chapter 4 videos ("orbit types"): the shared kit, loaded after core.js and ch01_kit.js and before a video's scene file.
   The page also loads the chapter's coastline data, courses/apollo/chapters/04-orbit-types/sims/00-land.js, which only sets
   window.ApolloCh4Land (flat [lon, lat, ...] rings). The orbit math is copied from sims/00-common.js (window.ApolloCh4 there)
   into K4 here: core.js already has a global K (the render scale), so the chapter's K is K4 in the videos.
   Everything draws with the global ctx of core.js, in the 1280 x 720 design space, with the tokens C and fonts F.
   Angles: "math" angles are counter-clockwise from +x with the screen's y pointing down (P = [cx + r cos a, cy - r sin a]).
   Diagrams are never mirrored (east to the right, the Earth of the ruler at the left); reading-order layouts use X() / AL().
   Two languages (the timeline's lang): every on-screen string is written in English and goes through T(); its Hebrew is in a DICT
   block (the kit's own below, a video's at the top of its scene file). The helpers that draw a label (tagPad, iconChip, clockChip,
   runText, idCard, shells, missionTable, ladder, dealScale) apply T() themselves, so a caller may pass the English key (or an
   already translated string: T() leaves a Hebrew string as it is). Numbers with a unit that changes: unitStr(v, 'km').
   Colours of the chapter (plan.md): LEO and coverage C.c, MEO and a second satellite C.a, GEO ring, orbit ring on a globe and
   ground track C.b, HEO C.e, the followed satellite and the site C.star, the price C.d, the Sun C.flare, frozen C.ice,
   land C.panel with a C.muted coastline.

   HELPERS (one line each; options in the comment above each function):
   K4                    orbit math (constants MU RE RE_EQ T_SID T_SOL H_GEO R_GEO J2 ROT SUN_RATE YEAR C_LIGHT, A_MOL E_MOL I_MOL)
                         period vcirc vis lam capFrac elev range central kepler trueAnom ellPoint sub track ring3 nodeRate apsRate
                         nodalPeriod ssoInc eclipse wrap fmt hm; fig8Track(inc, ecc, lon) the one-sidereal-day track; MOLNIYA, TUNDRA,
                         QZSS presets; sso(h) lockAlt(Q, h0) returns(Q) familyRevs(d) (repeat tracks); passStats(inc) (passes over
                         the site); cells() walker(P, S, h, star) coverage(sats, h, t) (constellations)
   worldMap(x, y, w, h, o)   equirectangular map with land; o.lon0/lat0/scale zoom into a region. Returns M: X(lon) Y(lat) xy(lat, lon)
                         track(pts, col, w, dash) cap(lat, lon, lamRad, fill, stroke, lw, dash) dot(lat, lon, r, col) cell(la1, lo1,
                         la2, lo2, fill) parallel(lat, col, w, dash) clip(fn) (draw inside the map)
   globe(cx, cy, R, o)   orthographic globe with land (o.lat0, o.lon0, o.land, o.grid, o.bare). Returns G: V P(lat, lon, rho) path(pts,
                         col, w, {rho, dash, back, vary}) cap(lat, lon, radDeg, fill, stroke, lw) band(la1, la2, fill) parallel(lat, col,
                         w, dash) ring(inc, node, rho, col, w, back) (an orbit ring) dot(lat, lon, rho, r, col)
   altRuler(o)           the altitude ruler to scale (Earth at the left, LEO shell, MEO zone, GEO ring, HEO ellipse, ticks), or upright
                         (o.vertical). Returns {cx, cy, k, R, X(km), Y(km)}
   footprintSide(cx, cy, R, dist, ang, o)  the Earth with a satellite at dist px from the centre: tangent sight lines, the visible cap,
                         the half line, right angles. Returns {P, T1, T2, lam}
   sceneTile(kind, x, y, s, o)  "what the camera sees", s x s px: 'lot' (parking lot, cars, airliner; lotCars() lists the cars), 'field' (o.hour: shadows),
                         'terrain' (o.dark, o.radar), 'street' (two tall buildings and a person); o.blocks coarsens it into pixels
   poleView(o)           the Earth from above the north pole (land), turning; station tick, dashed spoke, orbit ring, satellites.
                         Returns {P(ang, km), stAng, R}
   geoBelt(o)            the geostationary belt as a ring of dots (dense over some longitudes, o.jitter spreads them). Returns the dots
   fig8(M, o)            the daily ground track of a one-sidereal-day orbit on a map: a point, a figure 8, an east-west swing,
                         the asymmetric 8 of Tundra / QZSS. Returns the satellite's [lat, lon]
   elevSection(o)        section through the satellite's meridian: station, horizon, sight line, elevation arc, the 81.3° limit
   geoCoverage(M, o)     n geostationary satellites and their coverage caps on a map (o.union: one fill, growing caps); the polar strips left out (pink)
   orbitFace(o)          an orbit face-on, the Earth at the focus: half-hour dots, the two halves, swept sectors, the satellite
   molniyaTrack(M, o)    the Molniya ground track with half-hour dots, a station, satellites; serviceBar(...) the 24-hour bar
   planeView(o)          the orbit plane face-on, north up: launch-day ellipse dashed, the turned ellipse solid; critGraph(...) 4 − 5 sin² i
   polarStripes(cx, cy, R, o)  a fixed ring, the globe turning under it, the band of covered latitudes, the track / swath stripes
   yearView(o)           the Earth's year from above: Earth discs by month, the orbit plane as a line, the crossing dot, local time
   rateGraph(x, y, w, h, o)  degrees a day the plane turns against inclination, the Sun's rate dashed, the meeting point
   sunScene(cx, cy, R, o)    the Earth lit from one side, the sun-synchronous ring bright in sunlight and dim in the shadow
   zoomBar(x, y, w, h, o)    the zoom window on the first equator crossing: the gold line of day 0, one numbered line per day
   trackGrid(x, y, w, h, o)  a stretch of the equator from above: the tracks of one cycle with day numbers, swaths green, holes pink
   frozenGraph(x, y, w, h, o)  altitude over one latitude against time (wave or flat line)
   passesMap(M, o)       one day of tracks, the site and its circle, the passes that cut it; latBars(...) time per latitude;
                         passCurve(...) passes a day against inclination
   lightChart(x, y, w, h, o)  local time of the daily pass series over months, day / night band, the green and pink strips
   walkerMap(M, o)       a constellation on the map: a dot per satellite, a colour per plane, covered green, holes pink
   shells(ruler, list)   constellations as rings of dots on altRuler
   missionTable(o)       the table "mission needs · orbit · what you give up", rows lit one by one (mirrored)
   ladder(o)             the summary's ladder of six needs: need, orbit glyph, price (mirrored)
   dealScale(cx, cy, o)  a balance: a "gives" pan (green, reading-order first) and a "costs" pan (pink)
   orbitGlyph(kind, x, y, s, t)  the six silhouettes of the chapter: 'ruler' 'geo' 'heo' 'sso' 'repeat' 'const'
   glyphs                dishIcon flatAntenna phoneIcon clockChip lockIcon calendarStrip idCard houseIcon tvIcon motorIcon coinStack
                         signalBars pixelGlyph sunDisc moonIcon rocketIcon cameraIcon batteryIcon qMark hillIcon
   misc                  tagPad (a label on a dark plate) · lensInset (a magnifier circle) · countTo (a number that counts) ·
                         curveArrow (a bowed arrow that grows) · iconChip (a pill with an icon at its reading-order start) ·
                         runText (Hebrew and Latin runs such as '×10' laid out in reading order, each drawn on its own) ·
                         glide (seconds of motion that slow to a stop: smooth halts of orbiting things) · orbDot (a coloured satellite dot) ·
                         unitStr (a number and its unit in the language of the video: unitStr('35,786', 'km') -> '35,786 km' / '35,786 ק״מ')
*/
'use strict';

/* ================================================================== the kit's strings (English -> Hebrew) */
Object.assign(DICT, {
  'gives': 'נותן', 'takes': 'לוקח'
});
// a number and its unit in the language of the video; u: 'km' 'km/s' 'km/h' 'min' 'min.' 'h' 'h.' 'days' 'day' 'm' 'cm' 'ms' 'laps' '%' '°'
const UNIT_HE = { 'km': 'ק״מ', 'km/s': 'ק״מ/ש׳', 'km/h': 'קמ״ש', 'min': 'דקות', 'min.': 'דק׳', 'h': 'שעות', 'h.': 'שע׳', 'days': 'ימים', 'day': 'יום',
  'm': 'מ׳', 'cm': 'ס״מ', 'ms': 'אלפיות שנייה', 'laps': 'הקפות', 'years': 'שנים', 'year': 'שנה' };
const UNIT_EN = { 'min.': 'min', 'h.': 'h' };
function unitStr(v, u) {
  if (u === '%' || u === '°') return v + u;
  return HE ? v + ' ' + (UNIT_HE[u] || u) : v + ' ' + (UNIT_EN[u] || u);
}

/* ================================================================== orbit math (from sims/00-common.js) */
const K4 = (function () {
  const M = {}, D = Math.PI / 180, R2 = 180 / Math.PI, TAU = 2 * Math.PI;
  M.MU = 398600.4418; M.RE = 6371; M.RE_EQ = 6378.137; M.T_SID = 86164.0905; M.T_SOL = 86400; M.H_GEO = 35786;
  M.J2 = 1.08263e-3; M.YEAR = 365.2422; M.C_LIGHT = 299792.458;
  M.R_GEO = Math.pow(M.MU * M.T_SID * M.T_SID / (4 * Math.PI * Math.PI), 1 / 3);
  M.ROT = 360 / M.T_SID; M.SUN_RATE = 360 / M.YEAR;
  M.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  M.wrap = (l) => ((l + 180) % 360 + 360) % 360 - 180;
  M.fmt = (n, d) => n.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  M.hm = (h) => { const m = Math.round(((h % 24) + 24) % 24 * 60) % 1440; return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + (m % 60)).slice(-2); };
  M.period = (a) => TAU * Math.sqrt(a * a * a / M.MU);
  M.rOf = (h) => (Math.abs(h - M.H_GEO) < 0.5 ? M.R_GEO : M.RE + h);
  M.vcirc = (r) => Math.sqrt(M.MU / r);
  M.vis = (r, a) => Math.sqrt(M.MU * (2 / r - 1 / a));
  M.lam = (h, el) => { const e = (el || 0) * D; return Math.acos(M.RE / (M.RE + h) * Math.cos(e)) - e; };
  M.capFrac = (h, el) => (1 - Math.cos(M.lam(h, el))) / 2;
  M.elev = (h, g) => Math.atan2(Math.cos(g) - M.RE / (M.RE + h), Math.sin(g)) * R2;
  M.range = (h, g) => { const r = M.RE + h; return Math.sqrt(M.RE * M.RE + r * r - 2 * M.RE * r * Math.cos(g)); };
  M.central = (la1, lo1, la2, lo2) => { const a = la1 * D, b = la2 * D; return Math.acos(M.clamp(Math.sin(a) * Math.sin(b) + Math.cos(a) * Math.cos(b) * Math.cos((lo1 - lo2) * D), -1, 1)); };
  M.kepler = (Mm, e) => {
    Mm = Mm % TAU; if (Mm > Math.PI) Mm -= TAU; else if (Mm < -Math.PI) Mm += TAU;
    let E = Mm + e * Math.sin(Mm);
    for (let k = 0; k < 14; k++) { const d = (E - e * Math.sin(E) - Mm) / (1 - e * Math.cos(E)); E -= d; if (Math.abs(d) < 1e-11) break; }
    return E;
  };
  M.trueAnom = (E, e) => 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
  M.ellPoint = (a, e, E) => [a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E)];   // km, focus at the origin, perigee on +x
  /* sub-satellite point t s after epoch: [lat, lon, r km, u rad]; o: {a, e, inc, node, argp, M0, rot, nodeRate, argpRate} (deg, deg/s) */
  M.sub = (o, t) => {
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
  M.eclipse = (h, beta) => { const r = M.RE + h, x = Math.sqrt(r * r - M.RE * M.RE) / (r * Math.cos((beta || 0) * D)); return x >= 1 ? 0 : Math.acos(x) / Math.PI; };
  /* one-sidereal-day orbits (topic 2 and 3): centred on lon, apogee in the north; n points over one sidereal day */
  M.fig8Orbit = (inc, ecc, lon) => ({ a: M.R_GEO, e: ecc, inc: Math.max(inc, 1e-6), node: lon + 90, argp: 270, M0: 0 });
  M.fig8Track = (inc, ecc, lon, n) => M.track(M.fig8Orbit(inc, ecc, lon), 0, M.T_SID, n || 288);
  M.A_MOL = Math.pow(M.MU * Math.pow(M.T_SID / 2 / TAU, 2), 1 / 3); M.E_MOL = 0.737; M.I_MOL = 63.4;
  M.MOLNIYA = { a: M.A_MOL, e: M.E_MOL, inc: M.I_MOL, node: 0, argp: 270, M0: 180 };   // apogee over 90 E at t = 0, over 90 W half a day later
  M.TUNDRA = { inc: 63.4, ecc: 0.27, lon: -96 }; M.QZSS = { inc: 43, ecc: 0.075, lon: 135 };   // as sims/topic-03.js
  /* repeat ground tracks (sims/topic-05.js) */
  M.EQ_KM = TAU * M.RE_EQ;
  M.sso = (h) => { const a = M.RE_EQ + h, inc = M.ssoInc(h), Tn = M.nodalPeriod(a, inc); return { a: a, inc: inc, Tn: Tn, Q: M.T_SOL / Tn }; };
  M.lockAlt = (target, h0) => { let lo = h0 - 80, hi = h0 + 80; for (let k = 0; k < 48; k++) { const m = (lo + hi) / 2; if (M.sso(m).Q > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  M.returns = (Q, maxDays) => { const out = []; for (let d = 1; d <= (maxDays || 16); d++) { const n = Math.round(Q * d); out.push({ d: d, n: n, miss: (d - n / Q) * M.EQ_KM }); } return out; };
  M.gcd = (a, b) => (b ? M.gcd(b, a % b) : a);
  M.familyRevs = (d, Q) => { const r = Math.round((Q || 14.3) * d); for (let k = 0; k < 6; k++) { if (M.gcd(r + k, d) === 1) return r + k; if (M.gcd(r - k, d) === 1) return r - k; } return r; };
  M.ssoOrbit = (h, node) => { const S = M.sso(h), aEff = Math.pow(M.MU * Math.pow(S.Tn / TAU, 2), 1 / 3); return { o: { a: aEff, e: 0, inc: S.inc, node: node || 20, M0: 0, rot: 360 / M.T_SOL }, S: S }; };
  /* passes over a site (sims/topic-06.js): mean passes a day and minutes in view a day */
  const PASS = {};
  M.passStats = (inc, siteLat, h, el) => {
    siteLat = siteLat === undefined ? 32 : siteLat; h = h || 550; el = el === undefined ? 10 : el;
    const key = inc + '|' + siteLat + '|' + h + '|' + el; if (PASS[key]) return PASS[key];
    const a = M.RE + h, n = Math.sqrt(M.MU / (a * a * a)), cl = Math.cos(M.lam(h, el)), DAYS = 60, STEP = 30, SITES = 3, GAP = 8 * D;
    const ci = Math.cos(inc * D), si = Math.sin(inc * D), w = (M.ROT - M.nodeRate(a, 0, inc) / 86400) * D;
    const cs = Math.cos(siteLat * D), ss = Math.sin(siteLat * D), cg = Math.cos(GAP), sg = Math.sin(GAP), on = [];
    let count = 0, inView = 0;
    for (let t = 0; t < DAYS * 86400; t += STEP) {
      const u = n * t, th = 1 + w * t, cu = Math.cos(u) * cs, su = Math.sin(u); let ct = Math.cos(th), st = Math.sin(th);
      for (let k = 0; k < SITES; k++) {
        const now = cu * ct + ci * su * cs * st + si * su * ss >= cl;
        if (now) { inView++; if (!on[k]) count++; }
        on[k] = now; const x = ct * cg - st * sg; st = st * cg + ct * sg; ct = x;
      }
    }
    return (PASS[key] = { passes: count / DAYS / SITES, minutes: inView * STEP / 60 / DAYS / SITES });
  };
  /* constellations (sims/topic-06.js): a 6-degree grid, Walker-like patterns, satellites in view per cell */
  let CELLS = null;
  M.cells = () => {
    if (CELLS) return CELLS; CELLS = { v: [], w: [], la: [], lo: [], sum: 0 };
    for (let la = -87; la <= 87; la += 6) for (let lo = -177; lo <= 177; lo += 6) { const c = Math.cos(la * D); CELLS.v.push([c * Math.cos(lo * D), c * Math.sin(lo * D), Math.sin(la * D)]); CELLS.w.push(c); CELLS.la.push(la); CELLS.lo.push(lo); CELLS.sum += c; }
    return CELLS;
  };
  M.walker = (P, S, h, star, inc) => {
    const sats = [];
    for (let k = 0; k < P; k++) for (let j = 0; j < S; j++) sats.push({ a: M.RE + h, e: 0, inc: inc || (star ? 86.4 : 55), plane: k,
      node: star ? k * 189.6 / P : 360 * k / P, M0: 360 * j / S + (star ? (k % 2 ? 180 / S : 0) : 360 * k / (P * S)) });
    return sats;
  };
  M.coverage = (sats, h, t, el) => {
    const G = M.cells(), cl = Math.cos(M.lam(h, el === undefined ? 8.2 : el)), pos = [], n = []; let covered = 0, kmin = 1e9;
    for (const s of sats) { const p = M.sub(s, t), c = Math.cos(p[0] * D); pos.push([c * Math.cos(p[1] * D), c * Math.sin(p[1] * D), Math.sin(p[0] * D), p[0], p[1]]); }
    for (let k = 0; k < G.v.length; k++) {
      const v = G.v[k]; let c = 0;
      for (const q of pos) if (v[0] * q[0] + v[1] * q[1] + v[2] * q[2] >= cl) c++;
      n.push(c); if (c) covered += G.w[k]; if (c < kmin) kmin = c;
    }
    return { n: n, frac: covered / G.sum, kmin: kmin, pos: pos };
  };
  return M;
})();

/* coastlines as [lat, lon] polylines (the globe strokes them; the flat map fills the rings), built on first use */
let CH4_COAST = null, CH4_GRAT = null;
function ch4Land() { return window.ApolloCh4Land || []; }
function ch4Prep() {
  if (CH4_COAST) return;
  CH4_COAST = []; CH4_GRAT = [];
  for (const g of ch4Land()) {
    const n = g.length / 2; let seg = [];
    for (let j = 0; j <= n; j++) {
      const a = (j % n) * 2, b = ((j + n - 1) % n) * 2;
      const seam = j > 0 && ((Math.abs(g[a]) >= 179.5 && Math.abs(g[b]) >= 179.5) || (g[a + 1] <= -89.5 && g[b + 1] <= -89.5));
      if (seam) { if (seg.length > 1) CH4_COAST.push(seg); seg = []; }
      seg.push([g[a + 1], g[a]]);
    }
    if (seg.length > 1) CH4_COAST.push(seg);
  }
  for (let la = -60; la <= 60; la += 30) { const p = []; for (let lo = -180; lo <= 180; lo += 6) p.push([la, lo]); CH4_GRAT.push(p); }
  for (let lo = -180; lo < 180; lo += 30) { const p = []; for (let la = -84; la <= 84; la += 6) p.push([la, lo]); CH4_GRAT.push(p); }
}

/* ================================================================== small shared pieces */
function tagPad(s, x, y, col, font, align, a) {      // a label on a dark plate, for labels over maps and busy drawings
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
// a pill with a small icon at its reading-order start: icon(x, y) draws it centred on (x, y). anchor 'center' | 'start' (x = the reading-order start edge)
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
// a line made of runs laid out in reading order, each drawn on its own (so '×10' or 'c = 300,000' never reorders inside Hebrew):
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

/* ================================================================== the flat map */
// o: {lon0 0, lat0 0, scale w/360 px per degree, land 1 (alpha of the land), grid 1, labels false, sea 1}
function worldMap(x, y, w, h, o) {
  o = o || {};
  const s = o.scale || w / 360, lon0 = o.lon0 || 0, lat0 = o.lat0 || 0, D = D2R, R2 = 180 / Math.PI;
  const M = { x: x, y: y, w: w, h: h, s: s, lon0: lon0, lat0: lat0 };
  M.X = (lon) => x + w / 2 + K4.wrap(lon - lon0) * s;
  M.Y = (lat) => y + h / 2 - (lat - lat0) * s;
  M.xy = (lat, lon) => [M.X(lon), M.Y(lat)];
  M.clip = (fn) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn(); ctx.restore(); };
  const full = Math.abs(s * 360 - w) < 1 && !lon0;
  M.clip(() => {
    ctx.fillStyle = rgba(C.bg2, o.sea === undefined ? 0.92 : o.sea); ctx.fillRect(x, y, w, h);
    ctx.fillStyle = rgba(C.a, 0.05); ctx.fillRect(x, y, w, h);
    const la = o.land === undefined ? 1 : o.land;
    if (la > 0) {
      ctx.globalAlpha *= la;
      ctx.fillStyle = C.panel3; ctx.strokeStyle = hx(C.muted, 'cc'); ctx.lineWidth = 1; ctx.lineJoin = 'round';
      const offs = full ? [0] : [-360, 0, 360];
      for (const off of offs) for (const g of ch4Land()) {
        ctx.beginPath();
        for (let k = 0; k < g.length; k += 2) { const X0 = x + w / 2 + (g[k] + off - lon0) * s, Y0 = M.Y(g[k + 1]); k ? ctx.lineTo(X0, Y0) : ctx.moveTo(X0, Y0); }
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.globalAlpha /= la;
    }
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
  /* a line through [lat, lon] points; crossing the map's edge continues on the other side; a jump across a pole is not joined */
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
        if (end > 180 || end < -180) {
          const edge = end > 180 ? 180 : -180, f = (edge - rel) / d, latE = A[0] + (B[0] - A[0]) * f;
          ctx.lineTo(x + w / 2 + edge * s, M.Y(latE)); ctx.moveTo(x + w / 2 - edge * s, M.Y(latE));
        }
        ctx.lineTo(M.X(B[1]), M.Y(B[0]));
      }
      ctx.stroke();
    });
  };
  /* a circle on the globe (all points within central angle lam rad of lat0, lon0), as it looks on the map */
  M.cap = (la0, lo0, lam, fill, stroke, lw, dash) => {
    const s0 = Math.sin(la0 * D), c0 = Math.cos(la0 * D), cl = Math.cos(lam);
    if (fill) M.clip(() => {
      ctx.fillStyle = fill;
      const span = (lo) => { const a = M.X(lo); return a; };
      for (let row = 0; row < h; row += 2) {
        const la = (lat0 + (h / 2 - row - 1) / s) * D;
        if (Math.abs(la) > Math.PI / 2) continue;
        const c = (cl - Math.sin(la) * s0) / (Math.cos(la) * c0 + 1e-9);
        if (c >= 1) continue;
        if (c <= -1) { ctx.fillRect(x, y + row, w, 2); continue; }
        const d = Math.acos(c) * R2, rel = K4.wrap(lo0 - lon0), a = rel - d, b = rel + d, X0 = x + w / 2;
        const seg = (p, q) => { const L = Math.max(p, -180), Rr = Math.min(q, 180); if (Rr > L) ctx.fillRect(X0 + L * s, y + row, (Rr - L) * s, 2); };
        seg(a, b); if (a < -180) seg(a + 360, 180); if (b > 180) seg(-180, b - 360);
        void span;
      }
    });
    if (stroke) {
      const pts = [];
      for (let th = 0; th <= 360; th += 3) {
        const lat = Math.asin(K4.clamp(s0 * cl + c0 * Math.sin(lam) * Math.cos(th * D), -1, 1));
        pts.push([lat * R2, K4.wrap(lo0 + Math.atan2(Math.sin(th * D) * Math.sin(lam) * c0, cl - s0 * Math.sin(lat)) * R2)]);
      }
      M.track(pts, stroke, lw || 2, dash);
    }
  };
  M.dot = (lat, lon, r, col) => dot(M.X(lon), M.Y(lat), r, col);
  M.cell = (la1, lo1, la2, lo2, fill) => M.clip(() => { ctx.fillStyle = fill; const xa = M.X(lo1); ctx.fillRect(xa, M.Y(la2), (lo2 - lo1) * s + 0.6, (la2 - la1) * s + 0.6); });
  M.parallel = (lat, col, lw, dash) => M.clip(() => line(x, M.Y(lat), x + w, M.Y(lat), col, lw || 1.5, dash));
  M.meridian = (lon, col, lw, dash) => M.clip(() => line(M.X(lon), y, M.X(lon), y + h, col, lw || 1.5, dash));
  return M;
}

/* ================================================================== the globe */
// o: {lat0 0, lon0 0, land 1, grid 1, bare false (no drawing, only the projection), atm true}
function globe(cx, cy, R, o) {
  o = o || {}; ch4Prep();
  const D = D2R, la0 = (o.lat0 || 0) * D, s0 = Math.sin(la0), c0 = Math.cos(la0), lon0 = o.lon0 || 0;
  const G = { cx: cx, cy: cy, R: R };
  G.V = (lat, lon) => { const la = lat * D, dl = (lon - lon0) * D, cl = Math.cos(la), sl = Math.sin(la); return [cl * Math.sin(dl), c0 * sl - s0 * cl * Math.cos(dl), s0 * sl + c0 * cl * Math.cos(dl)]; };
  G.P = (lat, lon, rho) => { const u = G.V(lat, lon), k = rho || 1, X0 = u[0] * k, Y0 = u[1] * k, Z = u[2] * k; return { x: cx + R * X0, y: cy - R * Y0, z: Z, hid: Z < 0 && X0 * X0 + Y0 * Y0 < 1 }; };
  G.path = (pts, col, lw, q) => {
    q = q || {}; const rho = q.rho || 1, P = pts.map((p) => G.P(p[0], p[1], q.vary ? p[2] : rho));
    for (let pass = 0; pass < 2; pass++) {
      if (pass === 0 && !q.back) continue;
      ctx.save(); ctx.strokeStyle = pass ? col : q.back; ctx.lineWidth = lw || 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (q.dash) ctx.setLineDash(q.dash);
      ctx.beginPath(); let pen = false;
      for (let n = 1; n < P.length; n++) {
        const a = P[n - 1], b = P[n], seen = !a.hid && !b.hid;     // in front of the Earth, or behind it but outside its disc
        const ok = pass ? seen : !seen;
        if (ok) { if (!pen) ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); pen = true; } else pen = false;
      }
      ctx.stroke(); ctx.restore();
    }
  };
  G.cap = (lat, lon, radDeg, fill, stroke, lw) => {
    const c = G.V(lat, lon), cr = Math.cos(radDeg * D), sr = Math.sin(radDeg * D), n = 144, B = []; let vis = 0;
    const ref = Math.abs(c[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    let e1 = [c[1] * ref[2] - c[2] * ref[1], c[2] * ref[0] - c[0] * ref[2], c[0] * ref[1] - c[1] * ref[0]];
    const l1 = Math.hypot(e1[0], e1[1], e1[2]); e1 = e1.map((v) => v / l1);
    const e2 = [c[1] * e1[2] - c[2] * e1[1], c[2] * e1[0] - c[0] * e1[2], c[0] * e1[1] - c[1] * e1[0]];
    for (let k = 0; k < n; k++) { const a = 2 * Math.PI * k / n; B.push([0, 1, 2].map((i) => c[i] * cr + sr * (e1[i] * Math.cos(a) + e2[i] * Math.sin(a)))); if (B[k][2] >= 0) vis++; }
    const sx = (p) => cx + R * p[0], sy = (p) => cy - R * p[1];
    const limb = (p, q) => { const f = p[2] / (p[2] - q[2]), X0 = p[0] + (q[0] - p[0]) * f, Y0 = p[1] + (q[1] - p[1]) * f, l = Math.hypot(X0, Y0) || 1; return [X0 / l, Y0 / l, 0]; };
    ctx.save();
    if (vis === n) {
      ctx.beginPath(); B.forEach((p, k) => (k ? ctx.lineTo(sx(p), sy(p)) : ctx.moveTo(sx(p), sy(p)))); ctx.closePath();
      if (fill) { if (c[2] < 0) { ctx.moveTo(cx + R, cy); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fillStyle = fill; ctx.fill('evenodd'); } else { ctx.fillStyle = fill; ctx.fill(); } }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
    } else if (vis === 0) {
      if (fill && c[2] > 0 && radDeg > 90) { ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fillStyle = fill; ctx.fill(); }
    } else {
      let s = 0; while (!(B[s][2] >= 0 && B[(s + n - 1) % n][2] < 0)) s++;
      const run = [limb(B[(s + n - 1) % n], B[s])]; let j = s;
      while (B[j % n][2] >= 0 && j < s + n) { run.push(B[j % n]); j++; }
      run.push(limb(B[(j - 1) % n], B[j % n]));
      const p0 = run[0], p1 = run[run.length - 1], a0 = Math.atan2(p0[1], p0[0]), a1 = Math.atan2(p1[1], p1[0]);
      let d = ((a0 - a1) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI); const mid = a1 + d / 2;
      if (Math.cos(mid) * c[0] + Math.sin(mid) * c[1] < cr) d -= 2 * Math.PI;
      if (fill) {
        ctx.beginPath(); run.forEach((p, k) => (k ? ctx.lineTo(sx(p), sy(p)) : ctx.moveTo(sx(p), sy(p))));
        for (let k = 1; k <= 48; k++) { const a = a1 + d * k / 48; ctx.lineTo(cx + R * Math.cos(a), cy - R * Math.sin(a)); }
        ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
      }
      if (stroke) { ctx.beginPath(); run.forEach((p, k) => (k ? ctx.lineTo(sx(p), sy(p)) : ctx.moveTo(sx(p), sy(p)))); ctx.strokeStyle = stroke; ctx.lineWidth = lw || 2; ctx.stroke(); }
    }
    ctx.restore();
  };
  G.band = (la1, la2, fill) => {
    const edge = (la) => {
      la = K4.clamp(la, -89.9, 89.9);
      const t = -Math.tan(la0) * Math.tan(la * D), pts = [];
      if (t >= 1) return pts;
      const lm = t <= -1 ? 180 : Math.acos(t) * 180 / Math.PI;
      for (let k = 0; k <= 36; k++) pts.push(G.P(la, lon0 - lm + 2 * lm * k / 36, 1));
      return pts;
    };
    ctx.save(); ctx.fillStyle = fill; ctx.beginPath();
    for (let la = la1; la < la2 - 1e-6; la += 2) {
      const A = edge(la), B = edge(Math.min(la2, la + 2)); if (!A.length || !B.length) continue;
      ctx.moveTo(A[0].x, A[0].y); A.forEach((p) => ctx.lineTo(p.x, p.y)); for (let k = B.length - 1; k >= 0; k--) ctx.lineTo(B[k].x, B[k].y); ctx.closePath();
    }
    ctx.fill(); ctx.restore();
  };
  G.parallel = (lat, col, lw, dash) => { const p = []; for (let lo = -180; lo <= 180; lo += 4) p.push([lat, lo]); G.path(p, col, lw || 1.5, { dash: dash }); };
  G.ring = (inc, node, rho, col, lw, back, dash) => G.path(K4.ring3(inc, node, 180), col, lw || 2.5, { rho: rho, back: back, dash: dash });
  G.dot = (lat, lon, rho, r, col) => { const p = G.P(lat, lon, rho); if (rho > 1 ? !p.hid : p.z >= 0) dot(p.x, p.y, r, col); return p; };
  if (!o.bare) {
    earth(cx, cy, R);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.clip();
    const ga = o.grid === undefined ? 1 : o.grid, la = o.land === undefined ? 1 : o.land;
    if (la > 0) {                                     // land: hidden points are pushed onto the limb, so a ring cut by the limb still fills
      ctx.globalAlpha *= la;
      ctx.fillStyle = rgba(C.panel, 0.72); ctx.beginPath();
      for (const g of ch4Land()) {
        for (let k = 0; k < g.length; k += 2) {
          const u = G.V(g[k + 1], g[k]); let X0 = u[0], Y0 = u[1];
          if (u[2] < 0) { const l = Math.hypot(X0, Y0) || 1; X0 /= l; Y0 /= l; }
          k ? ctx.lineTo(cx + R * X0, cy - R * Y0) : ctx.moveTo(cx + R * X0, cy - R * Y0);
        }
        ctx.closePath();
      }
      ctx.fill('nonzero');
      ctx.globalAlpha /= la;
    }
    if (ga > 0) for (const g of CH4_GRAT) G.path(g, rgba('#ffffff', 0.09 * ga), 1);
    if (la > 0) for (const g of CH4_COAST) G.path(g, rgba(C.muted, 0.85 * la), 1.1);
    ctx.restore();
  }
  return G;
}

/* ================================================================== the altitude ruler, to scale */
// o: {cx, cy (Earth centre), k px/km, maxKm 40000, grow 0..1 (line drawn), ticks 1 (alpha), earth 1, ball 0 (basketball cross-fade),
//     leo 0, meo 0 (meoA fill alpha 0.12), geo 0, geoW 2, heo 0 (dashed Molniya-like ellipse: perigee 600, apogee 39,767 km), line 1, clip [x, y, w, h] (default above the captions),
//     labelEvery 10000, tickEvery 5000, vertical false (then: x, y0 (0 km), y1 (maxKm), width, the Earth's rim as an arc at the bottom)}
function altRuler(o) {
  const k = o.k, cx = o.cx, cy = o.cy, R = RE * k, maxKm = o.maxKm || 40000, g = o.grow === undefined ? 1 : o.grow;
  if (o.vertical) {
    const x = o.x, y0 = o.y0, y1 = o.y1, Y = (km) => y0 + (y1 - y0) * km / maxKm;
    const r = { Y: Y, x: x, X: () => x };
    grp(o.earth === undefined ? 1 : o.earth, () => { ctx.save(); ctx.beginPath(); ctx.rect(x - 80, y0, 160, 40); ctx.clip(); earth(x, y0 + 900, 900); ctx.restore(); });
    if (o.leo) grp(o.leo, () => { ctx.fillStyle = rgba(C.c, 0.35); ctx.fillRect(x - 14, Y(2000), 28, Y(0) - Y(2000)); });
    if (o.meo) grp(o.meo, () => { ctx.fillStyle = rgba(C.a, 0.14); ctx.fillRect(x - 14, Y(35786), 28, Y(2000) - Y(35786)); });
    grp(o.line === undefined ? 1 : o.line, () => partLine(x, y0, x, y1, g, C.muted, 1.6));
    grp(o.ticks === undefined ? 1 : o.ticks, () => { for (let km = 0; km <= maxKm; km += (o.tickEvery || 5000)) { if (km / maxKm > g + 1e-6) break; const yy = Y(km), big = km % (o.labelEvery || 10000) === 0; line(x - (big ? 7 : 4), yy, x + (big ? 7 : 4), yy, C.muted, 1.5); if (big) text(K4.fmt(km), x - 14, yy, C.muted, F.SN(15), 'right'); } });
    if (o.geo) grp(o.geo, () => line(x - 40, Y(35786), x + 40, Y(35786), C.b, o.geoW || 2.5, [6, 5]));
    return r;
  }
  const X = (km) => cx + (RE + km) * k;
  const clipR = o.clip || [0, 0, W, 604];
  ctx.save(); ctx.beginPath(); ctx.rect(clipR[0], clipR[1], clipR[2], clipR[3]); ctx.clip();
  if (o.meo) grp(o.meo, () => { ctx.beginPath(); ctx.arc(cx, cy, (RE + 35786) * k, 0, 2 * Math.PI); ctx.arc(cx, cy, (RE + 2000) * k, 0, 2 * Math.PI); ctx.fillStyle = rgba(C.a, o.meoA || 0.12); ctx.fill('evenodd'); });
  if (o.leo) grp(o.leo, () => { ctx.beginPath(); ctx.arc(cx, cy, (RE + 2000) * k, 0, 2 * Math.PI); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.fillStyle = rgba(C.c, 0.33); ctx.fill('evenodd'); circle(cx, cy, (RE + 2000) * k, hx(C.c, '99'), 1.2); });
  if (o.geo) grp(o.geo, () => circle(cx, cy, (RE + 35786) * k, C.b, o.geoW || 2));
  if (o.heo) grp(o.heo, () => {
    const rp = RE + 600, ra = RE + 39767, a = (rp + ra) / 2, c = a - rp, b = Math.sqrt(rp * ra);
    ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = o.heoW || 2; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.ellipse(cx + c * k, cy, a * k, b * k, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
  });
  const ea = o.earth === undefined ? 1 : o.earth, ba = o.ball || 0;
  if (ea > 0) grp(ea * (1 - ba), () => earth(cx, cy, R));
  if (ba > 0) grp(ea * ba, () => basketball(cx, cy, R));
  ctx.restore();
  grp(o.line === undefined ? 1 : o.line, () => partLine(cx + R, cy, cx + R + maxKm * k, cy, g, C.muted, 1.6));
  grp(o.ticks === undefined ? 1 : o.ticks, () => {
    for (let km = 0; km <= maxKm; km += (o.tickEvery || 5000)) {
      if (km / maxKm > g + 1e-6) break;
      const xx = X(km), big = km % (o.labelEvery || 10000) === 0;
      line(xx, cy - (big ? 6 : 4), xx, cy + (big ? 6 : 4), C.muted, 1.5);
      if (big && km) text(K4.fmt(km), xx, cy + 20, C.muted, F.SN(16));
    }
  });
  return { cx: cx, cy: cy, k: k, R: R, X: X, Y: () => cy };
}

/* ================================================================== the footprint seen from the side */
// The Earth (cx, cy, R) and a satellite dist px from the centre in the direction ang (math angle).
// o: {cap 1 (fill of the cone and the rim arc, C.c), lines 1, sat 1, half 0 (dashed half line through the centre), dots 0 (tangent dots),
//     right 0 (right-angle marks), col C.c, earth true, satCol}
function footprintSide(cx, cy, R, dist, ang, o) {
  o = o || {};
  const col = o.col || C.c, lam = Math.acos(clamp(R / dist, 0, 1)), u = [Math.cos(ang), -Math.sin(ang)];
  const P = [cx + u[0] * dist, cy + u[1] * dist];
  const T = (s) => { const a = ang + s * lam; return [cx + R * Math.cos(a), cy - R * Math.sin(a)]; };
  const T1 = T(1), T2 = T(-1);
  const ca = o.cap === undefined ? 1 : o.cap;
  if (ca > 0) grp(ca, () => { ctx.save(); ctx.fillStyle = rgba(col, 0.16); ctx.beginPath(); ctx.moveTo(P[0], P[1]); ctx.lineTo(T1[0], T1[1]); ctx.arc(cx, cy, R, -(ang + lam), -(ang - lam)); ctx.closePath(); ctx.fill(); ctx.restore(); });
  if (o.earth !== false) earth(cx, cy, R);
  if (ca > 0) grp(ca, () => {
    ctx.save(); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, R, -(ang + lam), -(ang - lam)); ctx.closePath(); ctx.fillStyle = rgba(col, 0.3); ctx.fill(); ctx.restore();
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, R, -(ang + lam), -(ang - lam)); ctx.stroke(); ctx.restore();
  });
  if (o.half) grp(o.half, () => { const n = [-u[1], u[0]]; line(cx + n[0] * (R + 22), cy + n[1] * (R + 22), cx - n[0] * (R + 22), cy - n[1] * (R + 22), C.muted, 1.6, [5, 5]); });
  const la = o.lines === undefined ? 1 : o.lines;
  if (la > 0) grp(la, () => { line(P[0], P[1], T1[0], T1[1], col, 1.8); line(P[0], P[1], T2[0], T2[1], col, 1.8); });
  if (o.right) grp(o.right, () => [T1, T2].forEach((Tp) => {
    const r = [(Tp[0] - cx) / R, (Tp[1] - cy) / R], s = [(P[0] - Tp[0]), (P[1] - Tp[1])], sl = Math.hypot(s[0], s[1]);
    rightAngle(Tp[0], Tp[1], -r[0], -r[1], s[0] / sl, s[1] / sl, 13, C.star);
  }));
  if (o.dots) grp(o.dots, () => { dot(T1[0], T1[1], 5, C.star); dot(T2[0], T2[1], 5, C.star); });
  if (o.sat !== 0 && o.sat !== false) grp(o.sat === undefined ? 1 : o.sat, () => sat(P[0], P[1], 1));
  return { P: P, T1: T1, T2: T2, lam: lam };
}

/* ================================================================== "what the camera sees" */
// the cars of the 'lot' tile (as sim t1-cost): [x, y, w, h (metres in the 128 m scene), grey], three on the road and the parked ones
let LOT_CARS = null;
function lotCars() {
  if (LOT_CARS) return LOT_CARS;
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  LOT_CARS = [[20, 59.4, 4.5, 1.8, 0.92], [88, 64.6, 4.5, 1.8, 0.75], [54, 64.8, 4.5, 1.8, 0.5]];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 22; i++) if (rnd() > 0.25) LOT_CARS.push([10.5 + i * 2.85, 80 + j * 14, 1.8, 4.5, 0.42 + 0.55 * rnd()]);
  return LOT_CARS;
}
const TILE_CACHE = {};
function tileBase(kind, o) {
  const key = kind + '|' + (o.hour || '') + '|' + (o.radar ? 'r' : '');
  if (TILE_CACHE[key]) return TILE_CACHE[key];
  const N = 512, cv = document.createElement('canvas'); cv.width = N; cv.height = N; const g = cv.getContext('2d');
  const q = N / 128;   // px per metre for the 128 m scenes
  const gray = (v) => { const c = Math.round(12 + 238 * v); return 'rgb(' + c + ',' + c + ',' + c + ')'; };
  const rect = (x, y, w, h, v) => { g.fillStyle = typeof v === 'number' ? gray(v) : v; g.fillRect(x * q, y * q, w * q, h * q); };
  if (kind === 'lot') {                  // the synthetic scene of sim t1-cost: a road, a parking lot, buildings and an airliner (128 m)
    rect(0, 0, 128, 128, 0.15); rect(0, 58, 128, 10, 0.3);
    for (let i = 2; i < 126; i += 8) rect(i, 62.75, 3, 0.5, 0.85);
    for (let i = 0; i < 4; i++) rect(6 + i * 12, 49, 5, 5, 0.05);
    rect(8, 76, 66, 46, 0.23);
    lotCars().forEach((c) => rect(c[0], c[1], c[2], c[3], c[4]));
    rect(120, 80, 4, 40, 0.04); rect(82, 78, 38, 40, 0.56);
    rect(88, 84, 3, 3, 0.85); rect(96, 84, 3, 3, 0.85); rect(88, 104, 26, 6, 0.4);
    rect(40, 12, 3, 30, 0.04); rect(8, 10, 32, 30, 0.5); rect(13, 15, 22, 20, 0.64);
    rect(58, 4, 68, 48, 0.25);
    rect(70, 26, 37, 4, 0.97); rect(86, 11, 6, 34, 0.93); rect(70, 21, 3.5, 14, 0.93);
  } else if (kind === 'field') {         // a field seen from above, a tree and a shed with their shadows; o.hour sets the sun
    const hr = o.hour || 10, el = Math.max(8, 72 - Math.abs(hr - 12) * 13) * D2R, az = (hr < 12 ? -1 : 1);   // shadows west in the morning, east later
    const L = 1 / Math.tan(el);
    rect(0, 0, 128, 128, '#4d5a2e');
    for (let i = 0; i < 128; i += 8) rect(i, 0, 4, 128, '#566535');
    rect(0, 96, 128, 32, '#6b5a3a');
    for (let i = 2; i < 128; i += 6) rect(0, 98 + (i % 24), 128, 1, 'rgba(0,0,0,0.12)');
    const shadow = (x, y, w, hgt) => { g.save(); g.fillStyle = 'rgba(8,10,6,0.62)'; g.beginPath(); g.moveTo(x * q, y * q); g.lineTo((x - az * hgt * L) * q, (y - hgt * L * 0.35) * q); g.lineTo((x - az * hgt * L + w) * q, (y - hgt * L * 0.35) * q); g.lineTo((x + w) * q, y * q); g.closePath(); g.fill(); g.restore(); };
    shadow(36, 40, 18, 10); shadow(36, 58, 18, 10); g.fillStyle = 'rgba(8,10,6,0.62)'; g.fillRect(36 * q, 40 * q, 18 * q, 18 * q);
    g.fillStyle = '#8b8f96'; g.fillRect(38 * q, 42 * q, 16 * q, 14 * q); g.fillStyle = '#6d7178'; g.fillRect(38 * q, 42 * q, 16 * q, 3 * q);
    g.save(); g.fillStyle = 'rgba(8,10,6,0.6)'; g.beginPath(); g.ellipse((88 - az * 12 * L * 0.9) * q, (60 - 1) * q, (7 + 10 * L * 0.45) * q, 7 * q, 0, 0, 2 * Math.PI); g.fill(); g.restore();
    g.fillStyle = '#2f4a22'; g.beginPath(); g.arc(88 * q, 60 * q, 8 * q, 0, 2 * Math.PI); g.fill(); g.fillStyle = '#3d5e2b'; g.beginPath(); g.arc(86 * q, 58 * q, 5 * q, 0, 2 * Math.PI); g.fill();
    if (hr >= 15) { g.fillStyle = 'rgba(254,132,75,0.16)'; g.fillRect(0, 0, N, N); }
  } else if (kind === 'terrain') {       // ridges and valleys with short, crisp shadows (morning sun from the east)
    const grd = g.createLinearGradient(0, 0, N, N); grd.addColorStop(0, '#6b6150'); grd.addColorStop(1, '#4e4a3c'); g.fillStyle = grd; g.fillRect(0, 0, N, N);
    let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 22; i++) {
      const x = rnd() * N, y = rnd() * N, rx = 30 + rnd() * 70, ry = 12 + rnd() * 30;
      g.save(); g.translate(x, y); g.rotate(-0.5 + rnd() * 0.4);
      g.fillStyle = 'rgba(20,16,10,0.45)'; g.beginPath(); g.ellipse(-rx * 0.25, ry * 0.15, rx, ry * 0.8, 0, 0, 2 * Math.PI); g.fill();
      g.fillStyle = 'rgba(190,176,140,0.35)'; g.beginPath(); g.ellipse(rx * 0.12, -ry * 0.1, rx * 0.8, ry * 0.6, 0, 0, 2 * Math.PI); g.fill();
      g.restore();
    }
    g.strokeStyle = 'rgba(160,211,238,0.35)'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 380); g.bezierCurveTo(140, 330, 250, 420, 512, 300); g.stroke();
    if (o.radar) { const im = g.getImageData(0, 0, N, N); for (let i = 0; i < im.data.length; i += 4) { const v = (im.data[i] + im.data[i + 1] + im.data[i + 2]) / 3 * (0.55 + 0.9 * rnd()); im.data[i] = im.data[i + 1] = im.data[i + 2] = Math.min(255, v * 0.9); } g.putImageData(im, 0, 0); }
  } else if (kind === 'street') {        // a street canyon seen from the side: two tall buildings, a strip of sky, a person between them
    g.fillStyle = '#0d1630'; g.fillRect(0, 0, N, N);
    const bld = (x, w, top, c) => { g.fillStyle = c; g.fillRect(x, top, w, N - top); g.fillStyle = 'rgba(244,199,103,0.55)'; for (let yy = top + 16; yy < N - 40; yy += 26) for (let xx = x + 12; xx < x + w - 16; xx += 22) if (((xx * 7 + yy * 3) % 5) > 1) g.fillRect(xx, yy, 9, 12); };
    bld(0, 190, 20, '#26304a'); bld(322, 190, 36, '#222b42');
    g.fillStyle = '#1a2133'; g.fillRect(0, N - 40, N, 40);
  }
  return (TILE_CACHE[key] = cv);
}
const TILE_DOWN = {};
function tileDown(kind, o, n) {           // the base tile averaged down to n x n blocks (progressive halving, then the last step)
  const key = kind + '|' + (o.hour || '') + '|' + (o.radar ? 'r' : '') + '|' + n;
  if (TILE_DOWN[key]) return TILE_DOWN[key];
  let src = tileBase(kind, o), size = src.width;
  while (size / 2 >= n * 1.5) { const c = document.createElement('canvas'); c.width = c.height = size / 2; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, size / 2, size / 2); src = c; size /= 2; }
  const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, n, n);
  return (TILE_DOWN[key] = c);
}
// kind 'lot' | 'field' | 'terrain' | 'street'; (x, y) top-left; s side in px. o: {blocks (pixels across; omit for sharp), hour (field), dark 0..1, radar, frame true, a}
function sceneTile(kind, x, y, s, o) {
  o = o || {};
  grp(o.a === undefined ? 1 : o.a, () => {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, s, s); ctx.clip();
    if (o.blocks && o.blocks < 256) { ctx.imageSmoothingEnabled = false; ctx.drawImage(tileDown(kind, o, Math.max(1, Math.round(o.blocks))), x, y, s, s); }
    else { ctx.imageSmoothingEnabled = true; ctx.drawImage(tileBase(kind, o), x, y, s, s); }
    if (kind === 'street' && o.person !== false) { const px = x + s * 0.5, py = y + s * 0.92; stick(px, py); }
    if (o.dark) { ctx.fillStyle = rgba('#000000', 0.88 * o.dark); ctx.fillRect(x, y, s, s); }
    ctx.restore();
    if (o.frame !== false) { ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, s, s); ctx.restore(); }
  });
}

/* ================================================================== the Earth from above the north pole */
// o: {cx, cy, k px/km, earthAng (math angle of the station), view 0 (angle subtracted from everything: the ground's frame),
//     land 1, station 1, spoke 0 (alpha of the dashed line from the centre through the station), spokeKm 50000, spokeSolid false,
//     rings: [{km, col, w, a, dash}], sats: [{ang, km, col, a, r, halo}]}   km = altitude above the equatorial radius
function poleView(o) {
  const k = o.k, cx = o.cx, cy = o.cy, v = o.view || 0, R = K4.RE_EQ * k;
  const P = (ang, km) => { const r = (K4.RE_EQ + km) * k; return [cx + r * Math.cos(ang - v), cy - r * Math.sin(ang - v)]; };
  (o.rings || []).forEach((r) => grp(r.a === undefined ? 1 : r.a, () => circle(cx, cy, (K4.RE_EQ + r.km) * k, r.col || C.b, r.w || 2, r.dash)));
  const st = o.earthAng || 0;
  if (o.spoke) grp(o.spoke, () => { const A = P(st, 0), B = P(st, o.spokeKm || 60000); line(A[0], A[1], B[0], B[1], o.spokeCol || hx(C.star, 'cc'), o.spokeW || 1.8, o.spokeSolid ? null : [6, 6]); });
  globe(cx, cy, R, { lat0: 90, lon0: 35 - (st - v + Math.PI / 2) / D2R, land: o.land === undefined ? 1 : o.land, grid: 0.6 });
  if (o.station !== 0) grp(o.station === undefined ? 1 : o.station, () => { const A = P(st, 0), u = [Math.cos(st - v), -Math.sin(st - v)]; line(A[0] - u[0] * 5, A[1] - u[1] * 5, A[0] + u[0] * 6, A[1] + u[1] * 6, C.star, 3.5); dot(A[0], A[1], 3.2, C.starHot); });
  (o.sats || []).forEach((s) => grp(s.a === undefined ? 1 : s.a, () => {
    const p = P(s.ang, s.km);
    if (s.halo !== false) { const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 16); g.addColorStop(0, rgba(C.star, 0.4)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], 16, 0, 2 * Math.PI); ctx.fill(); }
    dot(p[0], p[1], s.r || 5.5, s.col || C.b); circle(p[0], p[1], s.r || 5.5, hx(C.text, 'aa'), 1);
  }));
  return { P: P, stAng: st, R: R };
}
// the belt: o {cx, cy, r px, ang0 (math angle of longitude 0), n, seed, show 0..1 (share of dots shown), dotR, col, jitter 0 (px of radial spread, so a
//   crowded belt reads as many dots and not as a thicker ring)}. Returns [[x, y, lon], ...]
function geoBelt(o) {
  const rnd = prng(o.seed || 2026), n = o.n || 580, out = [];
  const zones = [[-100, -60, 0.2], [-30, 60, 0.34], [60, 150, 0.32], [150, 180, 0.04], [-180, -100, 0.1]];
  for (let i = 0; i < n; i++) {
    let u = rnd(), z = zones[0]; for (const q of zones) { if (u < q[2]) { z = q; break; } u -= q[2]; }
    out.push(z[0] + (z[1] - z[0]) * rnd() + (rnd() - 0.5) * 2);
  }
  const show = o.show === undefined ? 1 : o.show, pts = [], jr = prng(7), jit = o.jitter || 0;
  out.forEach((lon, i) => {
    const a = o.ang0 + lon * D2R, rr = o.r + (jr() - 0.5) * 2 * jit, p = [o.cx + rr * Math.cos(a), o.cy - rr * Math.sin(a)];
    pts.push([p[0], p[1], lon]);
    if (i / n < show) dot(p[0], p[1], o.dotR || 1.7, rgba(o.col || C.b, 0.85));
  });
  return pts;
}

/* ================================================================== one-sidereal-day tracks on a map */
// o: {inc, ecc, lon, col C.b, w 2.6, upTo 1 (fraction of the day drawn), dots false (hour dots), sat (fraction of the day, or null), satCol C.star, a 1}
const FIG8_CACHE = {};
function fig8(M, o) {
  const inc = o.inc || 0, ecc = o.ecc || 0, lon = o.lon || 0, key = inc.toFixed(3) + '|' + ecc.toFixed(4) + '|' + lon;
  const pts = FIG8_CACHE[key] || (FIG8_CACHE[key] = K4.fig8Track(inc, ecc, lon, 288));
  let res = null;
  grp(o.a === undefined ? 1 : o.a, () => {
    const up = o.upTo === undefined ? 1 : o.upTo, n = Math.max(2, Math.round(288 * up) + 1);
    if (inc < 0.05 && ecc < 0.001) M.dot(0, lon, 4, o.col || C.b);
    else M.track(pts.slice(0, n), o.col || C.b, o.w || 2.6);
    if (o.dots) for (let i = 0; i < 288 * up; i += 12) M.dot(pts[i][0], pts[i][1], 2.4, hx(C.text, 'bb'));
    if (o.sat !== undefined && o.sat !== null) {
      const p = K4.sub(K4.fig8Orbit(inc, ecc, lon), ((o.sat % 1) + 1) % 1 * K4.T_SID), xy = M.xy(p[0], p[1]); res = p;
      sat(xy[0], xy[1], 1); dot(xy[0], xy[1], 5, o.satCol || C.star);
    }
  });
  return res;
}

/* ================================================================== the elevation section (topic 2) */
// o: {cx, cy, R, lat (station, deg), cap 0 (visible cap, C.c), station 1, horizon 1, sight 1, arc 1, label true (the angle), limit 0 (hatched polar caps),
//     limitLines 0, sat 1, satCol C.b}. Satellite on the equator's line at R x R_GEO / RE. Returns {S (station), P (satellite), el}
function elevSection(o) {
  const cx = o.cx, cy = o.cy, R = o.R, rs = R * K4.R_GEO / K4.RE, sx = cx + rs, g = o.lat * D2R, lim = Math.acos(K4.RE / K4.R_GEO);
  const el = K4.elev(K4.H_GEO + (K4.R_GEO - K4.RE - K4.H_GEO), g), up = el >= -0.05;
  if (o.cap) grp(o.cap, () => {
    ctx.save(); ctx.fillStyle = rgba(C.c, 0.14); ctx.beginPath(); ctx.moveTo(sx, cy); ctx.lineTo(cx + R * Math.cos(lim), cy - R * Math.sin(lim)); ctx.arc(cx, cy, R, -lim, lim); ctx.closePath(); ctx.fill(); ctx.restore();
  });
  if (o.limitLines) grp(o.limitLines, () => { line(sx, cy, cx + R * Math.cos(lim), cy - R * Math.sin(lim), hx(C.b, '88'), 1.3, [3, 4]); line(sx, cy, cx + R * Math.cos(lim), cy + R * Math.sin(lim), hx(C.b, '88'), 1.3, [3, 4]); });
  line(cx - R - 30, cy, sx + 20, cy, hx(C.muted, '88'), 1, [3, 5]);
  earth(cx, cy, R);
  line(cx, cy - R - 14, cx, cy + R + 14, hx(C.muted, 'aa'), 1);
  if (o.cap) grp(o.cap, () => { ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, R, -lim, lim); ctx.stroke(); ctx.restore(); });
  if (o.limit) grp(o.limit, () => [1, -1].forEach((sg) => {
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.clip();
    const yc = cy - sg * R * Math.sin(lim); ctx.beginPath(); ctx.rect(cx - R, sg > 0 ? cy - R - 2 : yc, 2 * R, sg > 0 ? yc - (cy - R - 2) : cy + R + 2 - yc); ctx.clip();
    ctx.fillStyle = rgba(C.d, 0.35); ctx.fillRect(cx - R, cy - R - 2, 2 * R, 2 * R + 4);
    ctx.strokeStyle = C.d; ctx.lineWidth = 1.5; for (let q = -R; q < R; q += 6) { ctx.beginPath(); ctx.moveTo(cx + q, cy - R); ctx.lineTo(cx + q + 2 * R, cy + R); ctx.stroke(); }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, R, sg > 0 ? -Math.PI / 2 - (Math.PI / 2 - lim) : Math.PI / 2 - (Math.PI / 2 - lim), sg > 0 ? -Math.PI / 2 + (Math.PI / 2 - lim) : Math.PI / 2 + (Math.PI / 2 - lim)); ctx.stroke(); ctx.restore();
  }));
  const px = cx + R * Math.cos(g), py = cy - R * Math.sin(g), tx = Math.sin(g), ty = Math.cos(g), L = Math.max(52, R * 0.8);
  if (o.horizon !== 0) grp(o.horizon === undefined ? 1 : o.horizon, () => line(px - tx * L * 0.55, py - ty * L * 0.55, px + tx * L, py + ty * L, C.text, 1.8));
  if (o.sight !== 0) grp(o.sight === undefined ? 1 : o.sight, () => line(px, py, sx, cy, up ? (o.sightCol || C.b) : C.d, 2.2, up ? null : [6, 5]));
  const a0 = Math.atan2(ty, tx), a1 = Math.atan2(cy - py, sx - px);
  if (o.arc !== 0 && up && el > 0.5) grp(o.arc === undefined ? 1 : o.arc, () => { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(px, py, o.arcR || 40, a0, a1, true); ctx.stroke(); ctx.restore(); });
  if (o.station !== 0) grp(o.station === undefined ? 1 : o.station, () => { dot(px, py, 6, C.star); circle(px, py, 6, C.starHot, 1.2); });
  if (o.sat !== 0) grp(o.sat === undefined ? 1 : o.sat, () => { sat(sx, cy, 0); dot(sx, cy, 6, o.satCol || C.b); });
  return { S: [px, py], P: [sx, cy], el: el, a0: a0, a1: a1, tan: [tx, ty] };
}

/* ================================================================== geostationary coverage on the map */
const GEOCOV = {};
function geoHoles(n, lon0, el) {
  const key = n + '|' + lon0 + '|' + (el || 0); if (GEOCOV[key]) return GEOCOV[key];
  const cl = Math.cos(K4.lam(K4.H_GEO, el || 0)), holes = []; let tot = 0, cov = 0;
  for (let la = -89; la < 90; la += 2) {
    const wgt = Math.cos(la * D2R);
    for (let lo = -179; lo < 180; lo += 2) {
      let ok = false; for (let q = 0; q < n && !ok; q++) ok = wgt * Math.cos((lo - lon0 - q * 360 / n) * D2R) >= cl;
      tot += wgt; if (ok) cov += wgt; else holes.push(la, lo);
    }
  }
  return (GEOCOV[key] = { holes: holes, frac: cov / tot, lam: Math.acos(cl) });
}
// o: {n, lon0 0, caps [alphas per satellite], holes alpha, sats alpha, el 0, union false}. Returns {frac}
// union: the covered area is filled once (1-px row spans, no darker overlaps) and caps[q] grows satellite q's cap radius from 0 to full;
// without it every cap is filled and stroked on its own (the overlaps then read as lenses).
function geoCoverage(M, o) {
  const n = o.n, lon0 = o.lon0 || 0, c = geoHoles(n, lon0, o.el), caps = o.caps || [];
  if (o.union) {
    // one path of 1-px row spans of every cap, filled once: overlaps are not darker, edges are smooth
    const lams = [], cent = [];
    for (let q = 0; q < n; q++) { const g = caps[q] === undefined ? 1 : caps[q]; lams.push(g > 0.001 ? c.lam * Math.min(1, g) : 0); cent.push(lon0 + q * 360 / n); }
    M.clip(() => {
      ctx.save(); ctx.beginPath();
      const X0 = M.x + M.w / 2;
      for (let row = 0; row < M.h; row += 1) {
        const la = (M.lat0 + (M.h / 2 - row - 0.5) / M.s) * D2R;
        if (Math.abs(la) > Math.PI / 2) continue;
        for (let q = 0; q < n; q++) {
          if (!lams[q]) continue;
          const cc = Math.cos(lams[q]) / (Math.cos(la) + 1e-9);
          if (cc >= 1) continue;
          const d = cc <= -1 ? 180 : Math.acos(cc) * 180 / Math.PI, rel = K4.wrap(cent[q] - M.lon0), a = rel - d, b = rel + d;
          const seg = (p0, p1) => { const L = Math.max(p0, -180), Rr = Math.min(p1, 180); if (Rr > L) ctx.rect(X0 + L * M.s, M.y + row, (Rr - L) * M.s, 1.2); };
          seg(a, b); if (a < -180) seg(a + 360, 180); if (b > 180) seg(-180, b - 360);
        }
      }
      ctx.fillStyle = rgba(C.b, 0.26); ctx.fill('nonzero'); ctx.restore();
    });
  } else for (let q = 0; q < n; q++) { const a = caps[q] === undefined ? 1 : caps[q]; if (a > 0) grp(a, () => M.cap(0, K4.wrap(lon0 + q * 360 / n), c.lam, rgba(C.b, 0.2), hx(C.b, 'cc'), 1.5)); }
  if (o.holes) grp(o.holes, () => M.clip(() => {
    // the uncovered parts, as 1-px row spans in one path (the complement of the full caps on each row)
    ctx.save(); ctx.beginPath();
    const X0 = M.x + M.w / 2, cl = Math.cos(c.lam);
    for (let row = 0; row < M.h; row += 1) {
      const la = (M.lat0 + (M.h / 2 - row - 0.5) / M.s) * D2R;
      if (Math.abs(la) > Math.PI / 2) continue;
      const cc = cl / (Math.cos(la) + 1e-9), iv = [];
      if (cc < 1) {
        const d = cc <= -1 ? 180 : Math.acos(cc) * 180 / Math.PI;
        for (let q = 0; q < n; q++) {
          const rel = K4.wrap(lon0 + q * 360 / n - M.lon0), a = rel - d, b = rel + d;
          iv.push([Math.max(a, -180), Math.min(b, 180)]); if (a < -180) iv.push([a + 360, 180]); if (b > 180) iv.push([-180, b - 360]);
        }
      }
      iv.sort((u, v) => u[0] - v[0]);
      let at = -180;
      for (const u of iv) { if (u[0] > at) ctx.rect(X0 + at * M.s, M.y + row, (u[0] - at) * M.s, 1.2); at = Math.max(at, u[1]); }
      if (at < 180) ctx.rect(X0 + at * M.s, M.y + row, (180 - at) * M.s, 1.2);
    }
    ctx.fillStyle = rgba(C.d, 0.5); ctx.fill('nonzero'); ctx.restore();
  }));
  for (let q = 0; q < n; q++) { const a = (o.sats === undefined ? 1 : o.sats) * (caps[q] === undefined ? 1 : Math.min(1, caps[q] * 3)); if (a > 0) grp(a, () => { const p = M.xy(0, lon0 + q * 360 / n); sat(p[0], p[1], 1); }); }
  return { frac: c.frac };
}

/* ================================================================== an orbit seen face-on */
// o: {fx, fy (the focus: the Earth's centre), k px/km, a km, e, dir (math angle of the apogee from the focus, default π: to the left), exag 1 (display factor on e),
//     earth true, earthR (px), orbit 1, col C.e, w 2.4, dash, dots 0 (alpha of 24 half-hour dots), nDots 24, dotCol, halves 0 (the divider and the two halves),
//     sectors [{M0, M1, col}] (mean anomalies, swept areas), sat (mean anomaly, or null), satA 1, glow 0 (C.ice)}
// Returns {pt(M) [x, y], ptE(E), centre [x, y], apo [x, y], peri [x, y], ax (unit vector focus -> apogee)}
function orbitFace(o) {
  const a = o.a, e = Math.min(0.97, (o.e || 0) * (o.exag || 1)), k = o.k, dir = o.dir === undefined ? Math.PI : o.dir;
  const ax = [Math.cos(dir), -Math.sin(dir)], ay = [-ax[1], ax[0]];
  const ptE = (E) => { const q = K4.ellPoint(a, e, E); return [o.fx - (q[0] * ax[0] + q[1] * ay[0]) * k, o.fy - (q[0] * ax[1] + q[1] * ay[1]) * k]; };   // perigee opposite to dir
  const pt = (Mm) => ptE(K4.kepler(Mm, e));
  const centre = [o.fx + ax[0] * a * e * k, o.fy + ax[1] * a * e * k];
  const path = (E0, E1, n) => { ctx.beginPath(); for (let j = 0; j <= n; j++) { const p = ptE(E0 + (E1 - E0) * j / n); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } };
  if (o.glow) grp(o.glow, () => { ctx.save(); ctx.strokeStyle = rgba(C.ice, 0.35); ctx.lineWidth = 12; ctx.shadowColor = C.ice; ctx.shadowBlur = 14; path(0, 2 * Math.PI, 120); ctx.stroke(); ctx.restore(); });
  (o.sectors || []).forEach((s) => { ctx.save(); ctx.fillStyle = s.col || rgba(C.star, 0.35); ctx.beginPath(); ctx.moveTo(o.fx, o.fy); for (let j = 0; j <= 24; j++) { const p = pt(s.M0 + (s.M1 - s.M0) * j / 24); ctx.lineTo(p[0], p[1]); } ctx.closePath(); ctx.fill(); ctx.restore(); });
  if (o.halves) grp(o.halves, () => {
    const L = a * Math.sqrt(1 - e * e) * k + 26; line(centre[0] - ay[0] * L, centre[1] - ay[1] * L, centre[0] + ay[0] * L, centre[1] + ay[1] * L, C.muted, 1.4, [5, 5]);
  });
  if (o.orbit !== 0) grp(o.orbit === undefined ? 1 : o.orbit, () => { ctx.save(); ctx.strokeStyle = o.col || C.e; ctx.lineWidth = o.w || 2.4; if (o.dash) ctx.setLineDash(o.dash); path(0, 2 * Math.PI, 160); ctx.stroke(); ctx.restore(); });
  if (o.earth !== false) earth(o.fx, o.fy, o.earthR || RE * k);
  if (o.dots) grp(o.dots, () => { const n = o.nDots || 24; for (let j = 0; j < n; j++) { const p = pt(2 * Math.PI * (j + 0.5) / n); dot(p[0], p[1], o.dotR || 4, o.dotCol ? o.dotCol(j, K4.kepler(2 * Math.PI * (j + 0.5) / n, e)) : C.e); } });
  if (o.sat !== undefined && o.sat !== null) grp(o.satA === undefined ? 1 : o.satA, () => { const p = pt(o.sat); sat(p[0], p[1], 1); });
  return { pt: pt, ptE: ptE, centre: centre, apo: ptE(Math.PI), peri: ptE(0), ax: ax, ay: ay, e: e };
}

/* ================================================================== the Molniya track (topic 3) */
let MOL_TRACK = null;
// o: {upTo 1 (fraction of a sidereal day drawn), col C.e, w 2.2, dots 1 (half-hour dots), sats [{t (s), col}], site {lat, lon} or null, siteA 1, a 1}
function molniyaTrack(M, o) {
  o = o || {};
  if (!MOL_TRACK) MOL_TRACK = K4.track(K4.MOLNIYA, 0, K4.T_SID, 576);
  grp(o.a === undefined ? 1 : o.a, () => {
    const n = Math.max(2, Math.round(576 * (o.upTo === undefined ? 1 : o.upTo)) + 1);
    M.track(MOL_TRACK.slice(0, n), o.col || C.e, o.w || 2.2);
    if (o.dots !== 0) grp(o.dots === undefined ? 1 : o.dots, () => { for (let j = 0; j < 48 && j * 12 < n; j++) { const p = MOL_TRACK[j * 12]; M.dot(p[0], p[1], 2.8, hx(C.text, 'cc')); } });
    if (o.site) grp(o.siteA === undefined ? 1 : o.siteA, () => { M.dot(o.site.lat, o.site.lon, 6, C.star); circle(M.X(o.site.lon), M.Y(o.site.lat), 6, C.starHot, 1.2); });
    (o.sats || []).forEach((s) => { const p = K4.sub(K4.MOLNIYA, s.t), xy = M.xy(p[0], p[1]); sat(xy[0], xy[1], s.col ? 0 : 1); if (s.col) dot(xy[0], xy[1], 5.5, s.col); });
  });
  return MOL_TRACK;
}
// the 24-hour bar of a station: which of N satellites (8 h apart for 3) is higher than elMin; colours per satellite
const SERVICE = {};
function serviceBar(x, y, w, h, o) {
  const N = o.n || 1, site = o.site || { lat: 65, lon: 90 }, elMin = o.elMin || 40, key = N + '|' + site.lat + '|' + site.lon + '|' + elMin;
  if (!SERVICE[key]) {
    const bar = [], elevOf = (p) => K4.elev(p[2] - K4.RE, K4.central(p[0], p[1], site.lat, site.lon));
    for (let k = 0; k < 288; k++) { let who = -1; for (let j = 0; j < N && who < 0; j++) if (elevOf(K4.sub(K4.MOLNIYA, k * K4.T_SID / 288 - j * K4.T_SID / N)) >= elMin) who = j; bar.push(who); }
    SERVICE[key] = bar;
  }
  const bar = SERVICE[key], cols = o.cols || [C.star, C.a, C.c, C.e], upTo = o.upTo === undefined ? 1 : o.upTo;
  ctx.save(); ctx.fillStyle = rgba(C.d, 0.55); ctx.fillRect(x, y, w * upTo, h);
  for (let k = 0; k < 288 * upTo; k++) if (bar[k] >= 0) { ctx.fillStyle = cols[bar[k]]; ctx.fillRect(x + w * k / 288, y, w / 288 + 0.6, h); }
  ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h); ctx.restore();
  for (let hr = 0; hr <= 24; hr += 6) text(String(hr), x + w * hr / 24, y + h + 13, C.muted, F.SN(13));
  return bar;
}

/* ================================================================== the orbit plane face-on (topic 3 d, topic 5 c) */
// o: {cx, cy, k, a, e, rot (math angle of the apogee, default π/2: up, over the north), ghost 0 (dashed ellipse at π/2), squash 0 (exaggerated flattening),
//     equator 1, col C.b, w 2.6, sat (mean anomaly or null), earth true}
function planeView(o) {
  const rot = o.rot === undefined ? Math.PI / 2 : o.rot, R = RE * o.k;
  if (o.equator !== 0) grp(o.equator === undefined ? 1 : o.equator, () => { line(o.cx - (o.eqHalf || 300), o.cy, o.cx + (o.eqHalf || 300), o.cy, hx(C.muted, 'aa'), 1.2, [5, 6]); });
  if (o.ghost) grp(o.ghost, () => orbitFace({ fx: o.cx, fy: o.cy, k: o.k, a: o.a, e: o.e, dir: Math.PI / 2, earth: false, col: C.muted, w: 1.4, dash: [5, 6] }));
  const f = orbitFace({ fx: o.cx, fy: o.cy, k: o.k, a: o.a, e: o.e, dir: rot, earth: false, col: o.col || C.b, w: o.w || 2.6, sat: o.sat });
  if (o.earth !== false) {
    const sq = o.squash || 0;
    ctx.save(); ctx.translate(o.cx, o.cy); ctx.scale(1 + 0.18 * sq, 1 - 0.18 * sq); earth(0, 0, R); ctx.restore();
    if (sq > 0) grp(sq, () => { ctx.save(); ctx.translate(o.cx, o.cy); ctx.scale(1 + 0.18 * sq, 1 - 0.18 * sq); ctx.strokeStyle = rgba(C.b, 0.8); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, R - 2, -0.35, 0.35); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, R - 2, Math.PI - 0.35, Math.PI + 0.35); ctx.stroke(); ctx.restore(); });
  }
  return f;
}
// the turning rate of the ellipse against inclination, 0 to 90°: the curve 4 − 5 sin² i, zero at 63.4°. o: {inc (marker), a 1, col C.b}
function critGraph(x, y, w, h, o) {
  o = o || {};
  const X0 = (i) => x + i / 90 * w, Y0 = (v) => y + h / 2 - v / 5 * (h / 2 - 4);
  ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h); ctx.restore();
  line(x, Y0(0), x + w, Y0(0), hx(C.text, '55'), 1.2);
  for (let i = 0; i <= 90; i += 30) text(i + '°', X0(i), y + h + 14, C.muted, F.SN(13));
  ctx.save(); ctx.strokeStyle = o.col || C.b; ctx.lineWidth = 2.5; ctx.beginPath();
  for (let i = 0; i <= 90; i += 1) { const s = Math.sin(i * D2R), v = 4 - 5 * s * s; i ? ctx.lineTo(X0(i), Y0(v)) : ctx.moveTo(X0(i), Y0(v)); }
  ctx.stroke(); ctx.restore();
  if (o.inc !== undefined) { const s = Math.sin(o.inc * D2R), v = 4 - 5 * s * s; dot(X0(o.inc), Y0(v), 6, C.star); circle(X0(o.inc), Y0(v), 6, C.text, 1.4); }
  return { X: X0, Y: Y0 };
}

/* ================================================================== a globe turning under a fixed ring (topic 4) */
// o: {lat0 20, tSim (s), lonView 0, inc, node -50, alt 800, trail 0 (seconds of ground track drawn, ending now), trailFrom (s) (alternative start),
//     stripeW 0 (px: a swath stripe along the track), stripeCol C.c, trackCol C.star, band 0 (alpha of the covered latitudes), ring 1, sat 1, home {lat, lon, a}}
function polarStripes(cx, cy, R, o) {
  const lat0 = o.lat0 === undefined ? 20 : o.lat0, lonV = o.lonView || 0, t = o.tSim || 0, inc = o.inc, node = o.node === undefined ? -50 : o.node;
  const A = K4.RE + (o.alt || 800), orb = { a: A, e: 0, inc: Math.max(inc, 1e-4), node: node, M0: 0 }, rho = A / K4.RE, lm = inc <= 90 ? inc : 180 - inc;
  const G = globe(cx, cy, R, { lat0: lat0, lon0: lonV - K4.ROT * t });
  if (o.band && lm > 0.3) grp(o.band, () => { G.band(-lm, lm, rgba(C.c, 0.22)); G.parallel(lm, hx(C.c, 'cc'), 1.5, [5, 4]); G.parallel(-lm, hx(C.c, 'cc'), 1.5, [5, 4]); });
  const from = o.trailFrom !== undefined ? o.trailFrom : t - (o.trail || 0);
  if (t - from > 60) {
    const n = Math.ceil((t - from) / K4.period(A) * 72), pts = K4.track(orb, from, t, n);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.clip();
    if (o.stripeW) G.path(pts, rgba(o.stripeCol || C.c, 0.5), o.stripeW);
    G.path(pts, o.trackCol || hx(C.star, 'dd'), o.trackW || 1.6);
    ctx.restore();
  }
  if (o.home) grp(o.home.a === undefined ? 1 : o.home.a, () => { const p = G.P(o.home.lat, o.home.lon); if (p.z > 0.05) { dot(p.x, p.y, 5, C.star); circle(p.x, p.y, 5, C.starHot, 1.2); } });
  const GI = globe(cx, cy, R, { lat0: lat0, lon0: lonV, bare: true });
  if (o.ring !== 0) grp(o.ring === undefined ? 1 : o.ring, () => GI.ring(inc, node, rho, o.ringCol || C.b, o.ringW || 2.6, rgba(o.ringCol || C.b, 0.35)));
  const s = K4.sub(orb, t), q = G.P(s[0], s[1], rho);
  if (o.sat !== 0 && !q.hid) grp(o.sat === undefined ? 1 : o.sat, () => sat(q.x, q.y, 1));
  return { G: G, GI: GI, satP: q, sub: s, orb: orb };
}

/* ================================================================== the year from above (topic 4) */
// o: {cx, cy, D (Earth's orbit radius px), day, sso 0..1 (the plane turns with the Sun), months 1 (alpha of the 12 small Earths), ghosts [days] (extra small Earths),
//     earthR 20, ltan0 10.5, sunLine 0, plane 1, cross 1, clock 0 (local time tag), sunR 15}
function yearView(o) {
  const cx = o.cx, cy = o.cy, D = o.D, ltan0 = o.ltan0 === undefined ? 10.5 : o.ltan0, ss = o.sso || 0;
  const turn = (d) => ss * 360 * d / K4.YEAR, lt = (d) => ((ltan0 + (turn(d) - 360 * d / K4.YEAR) / 15) % 24 + 24) % 24;
  const one = (d, r, strong, a) => grp(a, () => {
    const lam = 2 * Math.PI * d / K4.YEAR, ex = cx + D * Math.cos(lam), ey = cy - D * Math.sin(lam), sun = lam + Math.PI;
    const nd = Math.PI + (ltan0 - 12) * 15 * D2R + turn(d) * D2R, L = r + (strong ? 18 : 9);
    ctx.save(); ctx.fillStyle = strong ? '#10203c' : '#0b1526'; ctx.beginPath(); ctx.arc(ex, ey, r, 0, 2 * Math.PI); ctx.fill();
    ctx.fillStyle = rgba(C.a, strong ? 0.92 : 0.45); ctx.beginPath(); ctx.arc(ex, ey, r, -sun - Math.PI / 2, -sun + Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.restore();
    if (o.sunLine) grp(o.sunLine * (strong ? 1 : 0.6), () => line(ex + Math.cos(sun) * (r + 4), ey - Math.sin(sun) * (r + 4), ex + Math.cos(sun) * (D * 0.42), ey - Math.sin(sun) * (D * 0.42), rgba(C.flare, 0.7), 1.3, [3, 4]));
    if (o.plane !== 0) grp(o.plane === undefined ? 1 : o.plane, () => line(ex - L * Math.cos(nd), ey + L * Math.sin(nd), ex + L * Math.cos(nd), ey - L * Math.sin(nd), strong ? C.b : hx(C.b, 'aa'), strong ? 3.2 : 2));
    if (o.cross !== 0) grp(o.cross === undefined ? 1 : o.cross, () => dot(ex + r * Math.cos(nd), ey - r * Math.sin(nd), strong ? 4.5 : 2.5, strong ? (lt(d) < 6 || lt(d) > 18 ? C.d : C.star) : hx(C.b, 'cc')));
    if (strong) res = { x: ex, y: ey, nd: nd, sun: sun, lt: lt(d), r: r };
  });
  let res = null;
  circle(cx, cy, D, hx(C.muted, '55'), 1, [3, 6]);
  sunDisc(cx, cy, o.sunR || 15);
  if (o.months !== 0) for (let m = 0; m < 12; m++) one(m * K4.YEAR / 12, 9, false, o.months === undefined ? 1 : o.months);
  (o.ghosts || []).forEach((d) => one(d, 9, false, 1));
  one(o.day || 0, o.earthR || 20, true, 1);
  if (o.clock && res) grp(o.clock, () => tagPad(K4.hm(res.lt), res.x + 58 * Math.cos(res.nd), res.y - 58 * Math.sin(res.nd), res.lt < 6 || res.lt > 18 ? C.d : C.star, F.SN(18)));
  return res;
}

/* ================================================================== the plane's turning rate against inclination (topic 4) */
// o: {alts [700], inc (marker, or null), ymax 9, sun 1 (the dashed Sun line), retro 0 (shading of the retrograde half), meet 0 (ring at the meeting point), cols}
function rateGraph(x, y, w, h, o) {
  o = o || {};
  const ym = o.ymax || 9, X0 = (i) => x + i / 180 * w, Y0 = (v) => y + h / 2 - clamp(v, -ym, ym) / ym * h / 2;
  ctx.save(); ctx.fillStyle = rgba(C.panel, 0.85); ctx.fillRect(x, y, w, h); if (o.retro) { ctx.fillStyle = rgba(C.e, 0.12 * o.retro); ctx.fillRect(X0(90), y, w / 2, h); } ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x, y, w, h); ctx.restore();
  for (let v = -8; v <= 8; v += 4) { line(x, Y0(v), x + w, Y0(v), v ? rgba('#ffffff', 0.07) : rgba('#ffffff', 0.32), 1); text((v > 0 ? '+' : '') + v + '°', x - 8, Y0(v), C.muted, F.SN(13), 'right'); }
  for (let i = 0; i <= 180; i += 30) { line(X0(i), y + h, X0(i), y + h + 5, C.muted, 1); text(i + '°', X0(i), y + h + 16, C.muted, F.SN(13)); }
  if (o.sun !== 0) grp(o.sun === undefined ? 1 : o.sun, () => line(x, Y0(K4.SUN_RATE), x + w, Y0(K4.SUN_RATE), C.star, 1.6, [7, 5]));
  (o.alts || [700]).forEach((alt, j) => {
    const a = K4.RE_EQ + alt; ctx.save(); ctx.strokeStyle = (o.cols && o.cols[j]) || C.b; ctx.lineWidth = j ? 1.8 : 2.6; ctx.beginPath();
    for (let i = 0; i <= 180; i += 2) { const p = [X0(i), Y0(K4.nodeRate(a, 0, i))]; i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
    ctx.stroke(); ctx.restore();
    if (o.meet) grp(o.meet, () => circle(X0(K4.ssoInc(alt)), Y0(K4.SUN_RATE), 8, C.star, 2.2));
  });
  if (o.inc !== undefined && o.inc !== null) { const v = K4.nodeRate(K4.RE_EQ + (o.alts || [700])[0], 0, o.inc); dot(X0(o.inc), Y0(v), 7, C.b); circle(X0(o.inc), Y0(v), 7, C.text, 1.6); }
  return { X: X0, Y: Y0 };
}

/* ================================================================== the Earth lit by the Sun, with a sun-synchronous ring (topic 4) */
// o: {lat0 18, sunLon 55 (view longitude of the sub-solar point), ltan (h), tSim (s, Earth's turn), alt 786, inc 98.6, ring 1, sat (u, argument of latitude rad, or null),
//     shadow 0 (the shadow cylinder behind the Earth), terminator 0 (gold dashed), lonView 0}
function sunScene(cx, cy, R, o) {
  const lat0 = o.lat0 === undefined ? 18 : o.lat0, SUN = o.sunLon === undefined ? 55 : o.sunLon, lv = o.lonView || 0, rho = (K4.RE + (o.alt || 786)) / K4.RE, inc = o.inc || 98.6;
  const frame = (lat, lon, r) => { const la = lat * D2R, dl = (lon - SUN) * D2R; return [Math.cos(la) * Math.cos(dl) * r, Math.cos(la) * Math.sin(dl) * r, Math.sin(la) * r]; };
  const inShadow = (lat, lon, r) => { const v = frame(lat, lon, r); return v[0] < 0 && v[1] * v[1] + v[2] * v[2] < 1; };
  if (o.shadow) grp(o.shadow, () => {
    const S0 = globe(cx, cy, R, { lat0: lat0, lon0: lv, bare: true }), sv = S0.V(0, SUN), sl = Math.hypot(sv[0], sv[1]) || 1, ux = -sv[0] / sl, uy = sv[1] / sl;
    ctx.save(); ctx.fillStyle = rgba('#000006', 0.55); ctx.beginPath(); ctx.moveTo(cx - uy * R, cy + ux * R); ctx.lineTo(cx - uy * R + ux * R * 4, cy + ux * R + uy * R * 4); ctx.lineTo(cx + uy * R + ux * R * 4, cy - ux * R + uy * R * 4); ctx.lineTo(cx + uy * R, cy - ux * R); ctx.closePath(); ctx.fill(); ctx.restore();
  });
  globe(cx, cy, R, { lat0: lat0, lon0: lv - K4.ROT * (o.tSim || 0), land: 0.9 });
  const S = globe(cx, cy, R, { lat0: lat0, lon0: lv, bare: true });
  S.cap(0, SUN + 180, 90, rgba('#000006', 0.66));
  if (o.terminator) grp(o.terminator, () => S.cap(0, SUN, 90, null, C.star, 2));
  const cross = SUN + ((o.ltan === undefined ? 10.5 : o.ltan) - 12) * 15, node = cross + 180, ring = K4.ring3(inc, node, 180);
  if (o.ring !== 0) grp(o.ring === undefined ? 1 : o.ring, () => {
    let run = [ring[0]], dark = inShadow(ring[0][0], ring[0][1], rho);
    const flush = () => { if (run.length > 1) S.path(run, dark ? C.muted : C.b, 2.6, { rho: rho, back: rgba(dark ? C.muted : C.b, 0.35), dash: dark ? [3, 4] : null }); };
    for (let k = 1; k < ring.length; k++) { const d = inShadow(ring[k][0], ring[k][1], rho); run.push(ring[k]); if (d !== dark) { flush(); run = [ring[k]]; dark = d; } }
    flush();
  });
  let satP = null;
  if (o.sat !== undefined && o.sat !== null) {
    const u = o.sat, i = inc * D2R, la = Math.asin(Math.sin(i) * Math.sin(u)) / D2R, lo = node + Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) / D2R, p = S.P(la, lo, rho);
    if (!p.hid) { const dk = inShadow(la, lo, rho); sat(p.x, p.y, dk ? 0 : 1); if (dk) dot(p.x, p.y, 5, C.muted); }
    satP = p;
  }
  const sv = S.V(0, SUN), sl = Math.hypot(sv[0], sv[1]) || 1;
  return { S: S, cross: cross, node: node, sunDir: [sv[0] / sl, -sv[1] / sl], inShadow: inShadow, satP: satP, crossP: S.P(0, cross, 1) };
}

/* ================================================================== repeat ground tracks (topic 5) */
// the zoom window on the equator crossing of the first track. o: {spanKm 600, lines [{d, miss km, a, col}], gold 1, card true, label}
function zoomBar(x, y, w, h, o) {
  const span = o.spanKm || 600, Xk = (km) => x + w / 2 + km / span * w;
  if (o.card !== false) card(x - 10, y - 30, w + 20, h + 56, C.line, 'ee');
  ctx.save(); ctx.fillStyle = rgba(C.bg2, 0.9); ctx.fillRect(x, y, w, h); ctx.strokeStyle = C.line; ctx.strokeRect(x, y, w, h); ctx.restore();
  for (let km = -span / 2; km <= span / 2 + 1; km += span / 6) { line(Xk(km), y + h, Xk(km), y + h + 5, C.muted, 1); text((km > 0 ? '+' : '') + K4.fmt(km), Xk(km), y + h + 17, C.muted, F.SN(13)); }
  ctx.save(); ctx.beginPath(); ctx.rect(x, y - 24, w, h + 26); ctx.clip();
  (o.lines || []).forEach((q) => grp(q.a === undefined ? 1 : q.a, () => { const xx = Xk(q.miss); line(xx, y + 4, xx, y + h - 4, q.col || C.a, 2.2); text(String(q.d), xx, y - 12, q.col || C.a, F.SN(15)); }));
  ctx.restore();
  grp(o.gold === undefined ? 1 : o.gold, () => { line(Xk(0), y - 2, Xk(0), y + h + 2, C.star, 3.2); text('0', Xk(0), y - 12, C.star, F.SN(15)); });
  return { X: Xk };
}
// o: {days, swath km, revs (default familyRevs), lines 1, swaths 0, holes 0, labels 1, upTo (number of lines drawn), dayCol}
function trackGrid(x, y, w, h, o) {
  const D0 = o.days, R0 = o.revs || K4.familyRevs(D0), sp = K4.EQ_KM / R0, Wk = o.swath || 290, span = sp * D0, Xk = (km) => x + km / span * w;
  const dayAt = []; for (let n = 0; n < R0; n++) { const j = (n * D0) % R0; if (j < D0) dayAt[j] = Math.floor(n * D0 / R0) + 1; } dayAt[D0] = 1;
  ctx.save(); ctx.fillStyle = rgba(C.bg2, 0.92); ctx.fillRect(x, y, w, h); ctx.restore();
  if (o.holes) grp(o.holes, () => { ctx.fillStyle = rgba(C.d, 0.5); ctx.fillRect(x, y, w, h); });
  const upTo = o.upTo === undefined ? D0 + 1 : o.upTo;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  if (o.swaths) grp(o.swaths, () => { for (let j = 0; j <= D0 && j < upTo; j++) { ctx.fillStyle = Wk < sp ? '#1f5a48' : rgba(C.c, 0.4); ctx.fillRect(Xk(j * sp - Wk / 2), y, Xk(Wk) - Xk(0), h); } });
  ctx.restore();
  for (let j = 0; j <= D0 && j < upTo; j++) {
    const xx = Xk(j * sp), first = dayAt[j] === 1;
    line(xx, y, xx, y + h, first ? C.star : hx(C.text, 'cc'), first ? 2.6 : 1.6);
    if (o.labels !== 0) grp(o.labels === undefined ? 1 : o.labels, () => text(String(dayAt[j]), xx, y - 14, first ? C.star : C.text, F.SN(16)));
  }
  ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(x, y, w, h); ctx.restore();
  return { X: Xk, sp: sp, revs: R0, span: span, dayAt: dayAt };
}
// altitude over latitude 32° N against time. o: {ecc 0.003 (start), frozen 0.00115, flat 0..1 (blend to the frozen orbit), span 240, upTo (days drawn), now (marker day), col C.b}
function frozenGraph(x, y, w, h, o) {
  const A = K4.RE_EQ + 786, RATE = Math.abs(K4.apsRate(A, 0, 98.6)), U = Math.asin(Math.sin(32 * D2R) / Math.sin(98.6 * D2R)), EF = o.frozen || 0.00115;
  const e0 = mixN(o.ecc === undefined ? 0.003 : o.ecc, EF, o.flat || 0), span = o.span || 240;
  const altAt = (day) => { const d = e0 - EF, th = RATE * day * D2R, v = [d * Math.sin(th), EF + d * Math.cos(th)]; return 786 - A * (v[0] * Math.cos(U) + v[1] * Math.sin(U)); };
  const X0 = (d) => x + d / span * w, Y0 = (a) => y + h / 2 - (a - 786) / 34 * h / 2;
  ctx.save(); ctx.fillStyle = rgba(C.panel, 0.85); ctx.fillRect(x, y, w, h); ctx.strokeStyle = C.line; ctx.strokeRect(x, y, w, h); ctx.restore();
  for (let k = -30; k <= 30; k += 15) { line(x, Y0(786 + k), x + w, Y0(786 + k), rgba('#ffffff', 0.07), 1); text(K4.fmt(786 + k), x - 8, Y0(786 + k), C.muted, F.SN(13), 'right'); }
  for (let d = 0; d <= span; d += 60) text(String(d), X0(d), y + h + 15, C.muted, F.SN(13));
  const up = o.upTo === undefined ? span : o.upTo;
  ctx.save(); ctx.strokeStyle = o.col || C.b; ctx.lineWidth = 2.6; ctx.beginPath();
  for (let d = 0; d <= up; d += 2) { d ? ctx.lineTo(X0(d), Y0(altAt(d))) : ctx.moveTo(X0(d), Y0(altAt(d))); }
  ctx.stroke(); ctx.restore();
  if (o.now !== undefined) dot(X0(o.now), Y0(altAt(o.now)), 5.5, C.star);
  return { X: X0, Y: Y0, altAt: altAt };
}

/* ================================================================== passes over a site (topic 6) */
// o: {inc, site {lat 32, lon 35}, h 550, el 10, tracks 1, cap 1, flash 0 (the passes that cut the circle, gold), satT (s) or null}
const PASS_TRK = {};
function passesMap(M, o) {
  const site = o.site || { lat: 32, lon: 35 }, h = o.h || 550, lam = K4.lam(h, o.el === undefined ? 10 : o.el), key = o.inc + '|' + h;
  const orb = { a: K4.RE + h, e: 0, inc: o.inc, node: 10, M0: 0 };
  const trk = PASS_TRK[key] || (PASS_TRK[key] = K4.track(orb, 0, K4.T_SID, 15 * 60));
  if (o.tracks !== 0) M.track(trk, rgba(C.b, 0.75 * (o.tracks === undefined ? 1 : o.tracks)), 1.3);
  if (o.cap !== 0) grp(o.cap === undefined ? 1 : o.cap, () => { M.cap(site.lat, site.lon, lam, rgba(C.star, 0.16), C.star, 1.6); M.dot(site.lat, site.lon, 5, C.star); });
  let n = 0;
  if (o.flash) {                                     // runs of the track inside the circle
    let run = [];
    const flush = () => { if (run.length > 1) { n++; grp(o.flash, () => M.track(run, C.star, 3.2)); } run = []; };
    for (const p of trk) { if (K4.central(p[0], p[1], site.lat, site.lon) <= lam) run.push(p); else flush(); }
    flush();
  }
  if (o.satT !== undefined && o.satT !== null) { const p = K4.sub(orb, o.satT), xy = M.xy(p[0], p[1]); dot(xy[0], xy[1], 5, C.b); }
  return { count: n, lam: lam };
}
// time spent in each 5° band of latitude, as horizontal bars beside a map (y from M.Y). o: {inc, siteLat 32, a 1}
function latBars(M, x, w, o) {
  const im = Math.max(o.inc <= 90 ? o.inc : 180 - o.inc, 0.01), F0 = (la) => 0.5 + Math.asin(clamp(Math.sin(la * D2R) / Math.sin(im * D2R), -1, 1)) / Math.PI, fr = [];
  let fmax = 0; for (let k = -90; k < 90; k += 5) { fr.push(F0(k + 5) - F0(k)); fmax = Math.max(fmax, fr[fr.length - 1]); }
  for (let k = 0; k < 36; k++) if (fr[k] > 0) { const la = -90 + k * 5, mine = (o.siteLat || 32) >= la && (o.siteLat || 32) < la + 5; ctx.fillStyle = mine ? C.star : rgba(C.b, 0.8); ctx.fillRect(x, M.Y(la + 5) + 1, Math.max(2, fr[k] / Math.max(fmax, 0.12) * w), M.Y(la) - M.Y(la + 5) - 2); }
}
// passes a day against inclination 0 to 100° (computed once, cached). o: {inc (marker), site latitude line}
let PASS_CURVE = null;
function passCurve(x, y, w, h, o) {
  if (!PASS_CURVE) { PASS_CURVE = []; for (let i = 0; i <= 100; i += 2) PASS_CURVE.push(K4.passStats(i).passes); }
  const X0 = (i) => x + i / 100 * w, Y0 = (v) => y + h - Math.min(v, 8) / 8 * h;
  ctx.save(); ctx.fillStyle = rgba(C.panel, 0.85); ctx.fillRect(x, y, w, h); ctx.strokeStyle = C.line; ctx.strokeRect(x, y, w, h); ctx.restore();
  for (let v = 0; v <= 8; v += 2) text(String(v), x - 8, Y0(v), C.muted, F.SN(13), 'right');
  for (let i = 0; i <= 100; i += 20) text(i + '°', X0(i), y + h + 15, C.muted, F.SN(13));
  ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.beginPath(); PASS_CURVE.forEach((v, j) => (j ? ctx.lineTo(X0(j * 2), Y0(v)) : ctx.moveTo(X0(0), Y0(v)))); ctx.stroke(); ctx.restore();
  if (o && o.inc !== undefined) { const v = K4.passStats(Math.round(o.inc)).passes; dot(X0(o.inc), Y0(v), 6, C.star); circle(X0(o.inc), Y0(v), 6, C.text, 1.4); }
  return { X: X0, Y: Y0 };
}

/* ================================================================== light and dark of the passes (topic 6) */
// o: {days 120, gap 0 (deg between the planes of satellites 1 and 2), sats 1 or 2, upTo (days drawn), strips 1, cols [C.b, C.a]}
function lightChart(x, y, w, h, o) {
  const DAYS = o.days || 120, a = K4.RE + 500, inc = 51.6, drift = (K4.nodeRate(a, 0, inc) - K4.SUN_RATE) / 15;
  const u1 = Math.asin(Math.sin(32 * D2R) / Math.sin(inc * D2R)), d1 = Math.atan2(Math.cos(inc * D2R) * Math.sin(u1), Math.cos(u1)) / D2R / 15, SER = [d1, 12 - d1], BASE = 9 - d1;
  const lt = (day, s, r) => (((BASE + SER[r] + drift * day + (s ? (o.gap || 0) / 15 : 0)) % 24) + 24) % 24, lit = (v) => v >= 6 && v <= 18;
  const X0 = (d) => x + d / DAYS * w, Y0 = (v) => y + (24 - v) / 24 * h, up = o.upTo === undefined ? DAYS : o.upTo, cols = o.cols || [C.b, C.a];
  ctx.save(); ctx.fillStyle = rgba(C.skySunk, 0.9); ctx.fillRect(x, y, w, h); ctx.fillStyle = rgba(C.star, 0.14); ctx.fillRect(x, Y0(18), w, Y0(6) - Y0(18)); ctx.strokeStyle = C.line; ctx.strokeRect(x, y, w, h); ctx.restore();
  for (let v = 0; v <= 24; v += 6) text(K4.hm(v === 24 ? 0 : v), x - 8, Y0(v), C.muted, F.SN(13), 'right');
  for (let d = 0; d <= DAYS; d += 30) text(String(d), X0(d), y + h + 15, C.muted, F.SN(13));
  const ns = o.sats || 1;
  for (let s = ns - 1; s >= 0; s--) for (let r = 0; r < 2; r++) for (let d = 0; d < up; d++) { const v = lt(d, s, r); dot(X0(d + 0.5), Y0(v), 2.4, lit(v) ? cols[s] : rgba(cols[s], 0.35)); }
  const strip = (yy, okf, a) => grp(a, () => { for (let d = 0; d < up; d++) { ctx.fillStyle = okf(d) ? rgba(C.c, 0.85) : rgba(C.d, 0.85); ctx.fillRect(X0(d), yy, w / DAYS + 0.5, 14); } });
  const ok = (d, s) => lit(lt(d, s, 0)) || lit(lt(d, s, 1));
  if (o.strips !== 0) { strip(y + h + 30, (d) => ok(d, 0), o.strips === undefined ? 1 : o.strips); if (ns > 1 && o.strip2) strip(y + h + 50, (d) => ok(d, 0) || ok(d, 1), o.strip2); }
  return { X: X0, Y: Y0, lt: lt };
}

/* ================================================================== constellations (topic 6) */
// o: {planes, per, h, star true, inc, t (s), shown (number of planes drawn, fractional), el 8.2, cover 1, dots 1, cols}. Returns the coverage {frac, kmin, n}
function walkerMap(M, o) {
  const P = o.planes, S = o.per, h = o.h, key = P + '|' + S + '|' + h + '|' + o.star + '|' + o.inc;
  walkerMap.cache = walkerMap.cache || {};
  const sats0 = walkerMap.cache[key] || (walkerMap.cache[key] = K4.walker(P, S, h, o.star !== false, o.inc));
  const shown = o.shown === undefined ? P : o.shown, sats = sats0.filter((s) => s.plane < Math.ceil(shown));
  const c = K4.coverage(sats, h, o.t || 0, o.el), G = K4.cells(), cols = o.cols || [C.a, C.b, C.c, C.e, C.ice, C.star], SH = [0, 0.18, 0.28, 0.38, 0.48];
  if (o.cover !== 0) grp(o.cover === undefined ? 1 : o.cover, () => { for (let k = 0; k < c.n.length; k++) M.cell(G.la[k] - 3, G.lo[k] - 3, G.la[k] + 3, G.lo[k] + 3, c.n[k] ? rgba(C.c, SH[Math.min(c.n[k], 4)] + 0.1) : rgba(C.d, 0.45)); });
  if (o.dots !== 0) sats.forEach((s, k) => grp(Math.min(1, (shown - s.plane) * 2), () => M.dot(c.pos[k][3], c.pos[k][4], sats.length > 40 ? 3 : 4, cols[s.plane % cols.length])));
  return c;
}
// constellations as rings of dots on altRuler: list [{km, n, col, label, a, r, seed, spread}] (n dots spread on the ring's arc inside the clip)
function shells(ruler, list) {
  list.forEach((s) => grp(s.a === undefined ? 1 : s.a, () => {
    const r = (RE + s.km) * ruler.k, rnd = prng(s.seed || 7), n = s.n;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 604); ctx.clip();
    for (let i = 0; i < n; i++) {
      const a = (s.spread ? (rnd() - 0.5) * 2 * Math.PI : 2 * Math.PI * i / n) + (s.phase || 0), rr = r + (s.thick ? (rnd() - 0.5) * s.thick * ruler.k : 0);
      dot(ruler.cx + rr * Math.cos(a), ruler.cy - rr * Math.sin(a), s.r || 2.4, s.col || C.text);
    }
    ctx.restore();
    if (s.label) tagPad(T(s.label), ruler.X(s.km), ruler.cy - (s.ly || 40), s.col || C.text, F.UI(18, 700));
  }));
}

/* ================================================================== tables, ladders, balances */
// o: {x, y, colW [3 widths], rowH 64, head [3 strings], rows [[need, orbit, price, col]], lit [alpha per row], headA 1, priceGlow 0, glyph (row, x, y) optional}
function missionTable(o) {
  const cw = o.colW || [330, 300, 330], rh = o.rowH || 64, x0 = o.x, y0 = o.y, tw = cw[0] + cw[1] + cw[2];
  const cx = (c) => { let s = x0; for (let i = 0; i < c; i++) s += cw[i]; return s; };
  grp(o.headA === undefined ? 1 : o.headA, () => { (o.head || []).forEach((hd, c) => text(T(hd), X(cx(c) + cw[c] / 2), y0, c === 2 ? C.d : C.muted, F.UI(20, 700))); line(X(x0), y0 + 20, X(x0 + tw), y0 + 20, C.line, 1.5); });
  (o.rows || []).forEach((r, i) => grp(o.lit ? (o.lit[i] || 0) : 1, () => {
    const y = y0 + 24 + rh * (i + 0.5);
    if (o.priceGlow) grp(o.priceGlow, () => { ctx.save(); ctx.fillStyle = rgba(C.d, 0.14); rrect(RX(cx(2) + 4, cw[2] - 8), y - rh / 2 + 4, cw[2] - 8, rh - 8, 10); ctx.fill(); ctx.restore(); });
    text(T(r[0]), X(cx(0) + 12), y, C.text, F.UI(22, 600), AL('left'));
    text(T(r[1]), X(cx(1) + cw[1] / 2), y, r[3] || C.b, F.UI(22, 700));
    text(T(r[2]), X(cx(2) + 12), y, C.d, F.UI(20, 600), AL('left'));
    if (o.glyph) o.glyph(i, X(cx(1) + 24), y);
    line(X(x0), y + rh / 2, X(x0 + tw), y + rh / 2, rgba('#ffffff', 0.07), 1);
  }));
  return { colX: (c) => X(cx(c) + cw[c] / 2), rowY: (i) => y0 + 24 + rh * (i + 0.5) };
}
// o: {x, y, w, h (the box before mirroring, rungs from the bottom), rungs [{need, glyph (kind for orbitGlyph), price, col}], lit [alphas], need 1, price 1, glyph 1, t,
//     needGlow 0, priceGlow 0, rails 1}. Columns in reading order: need, glyph, price.
function ladder(o) {
  const n = o.rungs.length, rh = o.h / n, x0 = o.x, w = o.w, cN = x0 + w * 0.02, cG = x0 + w * 0.5, cP = x0 + w * 0.64;
  grp(o.rails === undefined ? 1 : o.rails, () => { line(X(x0), o.y, X(x0), o.y + o.h, C.line, 2); line(X(x0 + w), o.y, X(x0 + w), o.y + o.h, C.line, 2); });
  o.rungs.forEach((r, i) => {
    const y = o.y + o.h - rh * (i + 0.5), lit = o.lit ? (o.lit[i] || 0) : 1;
    line(X(x0), y + rh / 2 - 2, X(x0 + w), y + rh / 2 - 2, rgba('#ffffff', 0.12), 1.5);
    text(String(i + 1), X(x0 - 22), y, lit > 0.5 ? C.star : C.muted, F.NUM(26));
    grp(0.35 + 0.65 * lit, () => {
      if (o.needGlow) grp(o.needGlow, () => { ctx.save(); ctx.fillStyle = rgba(C.c, 0.18); rrect(RX(cN, w * 0.44), y - rh / 2 + 5, w * 0.44, rh - 10, 8); ctx.fill(); ctx.restore(); });
      if (o.priceGlow) grp(o.priceGlow, () => { ctx.save(); ctx.fillStyle = rgba(C.d, 0.18); rrect(RX(cP - 6, w * 0.37), y - rh / 2 + 5, w * 0.37, rh - 10, 8); ctx.fill(); ctx.restore(); });
      if (r.need) grp(o.need === undefined ? 1 : o.need, () => text(T(r.need), X(cN + 6), y, C.text, F.UI(o.font || 19, 700), AL('left')));
      if (r.glyph) grp(o.glyph === undefined ? 1 : o.glyph, () => orbitGlyph(r.glyph, X(cG), y, rh / 120, o.t || 0));
      if (r.price) grp(o.price === undefined ? 1 : o.price, () => text(T(r.price), X(cP), y, C.d, F.UI((o.font || 19) - 2, 600), AL('left')));
    });
  });
  return { rowY: (i) => o.y + o.h - rh * (i + 0.5), rh: rh };
}
// o: {s 1, gives 'gives' (T()), costs 'takes' (T()), givesA 1, costsA 1 (the weights landing, 0..1), tilt 0 (rad, + = the gives pan down), base true, gCol C.c, cCol C.d, text true}
function dealScale(cx, cy, o) {
  o = o || {};
  const s = o.s || 1, tilt = o.tilt || 0, L = 150 * s, sg = HE ? -1 : 1;           // the gives pan sits at the reading-order start
  ctx.save(); ctx.translate(cx, cy);
  if (o.base !== false) { ctx.fillStyle = C.panel3; ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; tri([0, -6 * s], [-26 * s, 130 * s], [26 * s, 130 * s], C.panel3, C.ink2, 2); ctx.fillRect(-60 * s, 128 * s, 120 * s, 8 * s); }
  ctx.rotate(-sg * tilt);
  line(-L, 0, L, 0, C.ink2, 5 * s); dot(0, 0, 7 * s, C.star);
  ctx.restore();
  const end = (side) => [cx + side * L * Math.cos(tilt), cy + side * sg * L * Math.sin(tilt)];
  [[-sg, 'gives'], [sg, 'costs']].forEach(([side, which]) => {
    const p = end(side), pw = 64 * s, py = p[1] + 70 * s, a = which === 'gives' ? (o.givesA === undefined ? 1 : o.givesA) : (o.costsA === undefined ? 1 : o.costsA);
    const col = which === 'gives' ? (o.gCol || C.c) : (o.cCol || C.d);
    line(p[0], p[1], p[0] - pw * 0.8, py, C.muted, 1.5 * s); line(p[0], p[1], p[0] + pw * 0.8, py, C.muted, 1.5 * s);
    ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(p[0] - pw, py); ctx.quadraticCurveTo(p[0], py + 26 * s, p[0] + pw, py); ctx.stroke(); ctx.restore();
    if (a > 0) {
      const drop = (1 - eo3(clamp(a))) * 120 * s, wy = py - 22 * s - drop;
      grp(clamp(a * 2), () => {
        ctx.save(); ctx.fillStyle = rgba(col, 0.92); rrect(p[0] - 52 * s, wy - 20 * s, 104 * s, 40 * s, 10 * s); ctx.fill(); ctx.restore();
        if (o.text !== false) text(T(which === 'gives' ? (o.gives || 'gives') : (o.costs || 'takes')), p[0], wy + 1, C.sky, F.UI(Math.round(22 * s), 800));
      });
    }
  });
}

/* ================================================================== the six silhouettes of the chapter */
// kind 'ruler' | 'geo' | 'heo' | 'sso' | 'repeat' | 'const'; (x, y) centre; s scale (1: about 110 px wide); t seconds (motion); o {col}
function orbitGlyph(kind, x, y, s, t, o) {
  o = o || {}; t = t || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (kind === 'ruler') {
    earth(-44, 0, 14); line(-30, 0, 56, 0, C.muted, 2);
    for (let i = 0; i <= 4; i++) line(-30 + i * 21.5, -4, -30 + i * 21.5, 4, C.muted, 1.6);
    ctx.save(); ctx.beginPath(); ctx.arc(-44, 0, 19, 0, 2 * Math.PI); ctx.arc(-44, 0, 14, 0, 2 * Math.PI); ctx.fillStyle = rgba(C.c, 0.5); ctx.fill('evenodd'); ctx.restore();
    const u = (Math.sin(t * 1.4) + 1) / 2; dot(-26 + u * 80, -12, 4, C.star);
  } else if (kind === 'geo') {
    circle(0, 0, 44, C.b, 2); const a = t * 0.9; earth(0, 0, 13);
    line(13 * Math.cos(a), -13 * Math.sin(a), 44 * Math.cos(a), -44 * Math.sin(a), hx(C.star, 'cc'), 1.6, [3, 3]); dot(44 * Math.cos(a), -44 * Math.sin(a), 4.5, C.star); dot(13 * Math.cos(a), -13 * Math.sin(a), 2.5, C.star);
  } else if (kind === 'heo') {
    const f = orbitFace({ fx: 0, fy: 16, k: 1, a: 36, e: 0.7, dir: Math.PI / 2 - 0.25, earth: false, col: C.e, w: 2.2 / s });
    earth(0, 16, 10); const p = f.pt(2 * Math.PI * ((t / 5) % 1)); dot(p[0], p[1], 4, C.star);
  } else if (kind === 'sso') {
    earth(0, 0, 26); ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(0, 0, 10, 40, 0.14, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
    sunDisc(52, -20, 7);
    const a = t * 2.2, c = Math.cos(0.14), sn = Math.sin(0.14), ex = 10 * Math.cos(a), ey = 40 * Math.sin(a); dot(ex * c - ey * sn, ex * sn + ey * c, 3.5, C.star);
  } else if (kind === 'repeat') {
    ctx.save(); ctx.fillStyle = rgba(C.bg2, 0.9); ctx.fillRect(-52, -30, 104, 60); ctx.strokeStyle = C.line; ctx.strokeRect(-52, -30, 104, 60); ctx.beginPath(); ctx.rect(-52, -30, 104, 60); ctx.clip();
    for (let i = -3; i <= 3; i++) line(-20 + i * 22, -34, 20 + i * 22, 34, hx(C.a, '88'), 1.6);
    line(-20, -34, 20, 34, C.star, 3); const u = (t * 0.45) % 1; dot(-20 + 40 * u, -34 + 68 * u, 4.5, C.starHot); ctx.restore();
  } else if (kind === 'const') {
    earth(0, 0, 18);
    [[0, 34, 0.0, C.a], [1, 34, 1.05, C.c], [2, 34, 2.1, C.b]].forEach(([j, r, rot, col]) => {
      ctx.save(); ctx.rotate(rot); ctx.strokeStyle = rgba(col, 0.5); ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(0, 0, r + 8, 12, 0, 0, 2 * Math.PI); ctx.stroke();
      for (let i = 0; i < 4; i++) { const a = t * 0.8 + i * Math.PI / 2 + j; dot((r + 8) * Math.cos(a), 12 * Math.sin(a), 2.8, col); }
      ctx.restore();
    });
  }
  ctx.restore();
}

/* ================================================================== small glyphs */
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
function flatAntenna(x, y, s) {             // a flat user terminal (constellation internet), centre (x, y)
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-0.35);
  ctx.fillStyle = '#d9dde6'; rrect(-18, -12, 36, 24, 3); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = rgba(C.sky, 0.25); for (let i = -12; i <= 12; i += 6) { ctx.beginPath(); ctx.moveTo(i, -10); ctx.lineTo(i, 10); ctx.stroke(); }
  ctx.restore(); line(x, y + 6 * s, x, y + 22 * s, C.ink2, 3 * s);
}
function phoneIcon(x, y, s, o) {            // a phone held in a hand; o {bars 0..4, glow 0..1, screen col}
  o = o || {}; s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (o.hand !== false) { ctx.fillStyle = '#c99a7a'; ctx.beginPath(); ctx.moveTo(-26, 50); ctx.quadraticCurveTo(-30, 14, -20, 8); ctx.lineTo(20, 8); ctx.quadraticCurveTo(30, 18, 22, 50); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = C.skySunk; rrect(-18, -40, 36, 72, 7); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = o.screen || rgba(C.a, 0.25 + 0.4 * (o.glow || 0)); rrect(-14, -34, 28, 58, 3); ctx.fill();
  if (o.hand !== false) { ctx.fillStyle = '#c99a7a'; rrect(-24, 6, 10, 26, 5); ctx.fill(); rrect(14, 0, 10, 22, 5); ctx.fill(); }
  const nb = o.bars || 0; for (let i = 0; i < 4; i++) { ctx.fillStyle = i < nb ? C.text : rgba(C.text, 0.25); ctx.fillRect(-10 + i * 6, -14 - i * 4, 4, 6 + i * 4); }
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
  s = s || 1; col = col || C.ink2; const o = (open || 0) * 9 * s;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.6 * s; ctx.beginPath(); ctx.arc(x + (open ? 4 * s * open : 0), y - 8 * s - o, 7 * s, Math.PI, 0); ctx.lineTo(x + 7 * s + (open ? 4 * s * open : 0), y - 4 * s - o + (open ? 0 : 0)); ctx.moveTo(x - 7 * s + (open ? 4 * s * open : 0), y - 8 * s - o); ctx.lineTo(x - 7 * s + (open ? 4 * s * open : 0), y - 4 * s - o); ctx.stroke();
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
function idCard(x, y, w, h, title, a) {      // an identity card frame with a title line; returns the inner box (fields are drawn by the video)
  grp(a === undefined ? 1 : a, () => {
    card(x, y, w, h, C.line, 'f0');
    ctx.save(); ctx.fillStyle = rgba(C.star, 0.12); rrect(x + 1, y + 1, w - 2, 40, 15); ctx.fill(); ctx.restore();
    if (title) text(T(title), HE ? x + w - 22 : x + 22, y + 21, C.star, F.UI(20, 700), HE ? 'right' : 'left');
  });
  return { x: x + 20, y: y + 52, w: w - 40, h: h - 64 };
}
function houseIcon(x, y, s, o) {             // a low house, (x, y) the middle of its floor line; o {lit 0..1 (window glow), wall col}
  o = o || {}; s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#1b2438'; ctx.fillRect(-110, -96, 220, 96); ctx.strokeStyle = C.line; ctx.lineWidth = 2; ctx.strokeRect(-110, -96, 220, 96);
  ctx.fillStyle = '#232e47'; ctx.beginPath(); ctx.moveTo(-128, -94); ctx.lineTo(0, -150); ctx.lineTo(128, -94); ctx.closePath(); ctx.fill(); ctx.stroke();
  const lit = o.lit || 0; ctx.fillStyle = mix('#0b1223', '#f4c767', 0.25 + 0.55 * lit); ctx.fillRect(-82, -70, 50, 38); ctx.fillRect(32, -70, 50, 38);
  ctx.strokeStyle = '#1b2438'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-57, -70); ctx.lineTo(-57, -32); ctx.moveTo(57, -70); ctx.lineTo(57, -32); ctx.stroke();
  ctx.fillStyle = '#121a2c'; ctx.fillRect(-14, -52, 28, 52);
  ctx.restore();
}
function tvIcon(x, y, s, on) {               // a small TV, centre (x, y); on 0..1 lights the screen
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = C.ink2; rrect(-20, -14, 40, 28, 4); ctx.fill();
  ctx.fillStyle = mix('#0b1223', '#77c9f3', 0.2 + 0.7 * (on || 0)); rrect(-16, -10, 32, 20, 2); ctx.fill();
  if (on) { ctx.fillStyle = rgba('#ffffff', 0.5 * on); ctx.fillRect(-12, -6, 10, 3); }
  line(-6, 14, -10, 20, C.ink2, 2); line(6, 14, 10, 20, C.ink2, 2); ctx.restore();
}
function motorIcon(x, y, s) {               // an engine nozzle (a small rocket motor), centre (x, y)
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = C.ink2;
  rrect(-12, -16, 24, 16, 3); ctx.fill(); ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-14, 16); ctx.lineTo(14, 16); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill(); ctx.restore();
}
function coinStack(x, y, s, n) {             // a stack of n coins, (x, y) the bottom centre
  s = s || 1; for (let i = 0; i < (n || 4); i++) { const yy = y - i * 7 * s; ctx.save(); ctx.fillStyle = '#c9952e'; ctx.beginPath(); ctx.ellipse(x, yy, 16 * s, 6 * s, 0, 0, 2 * Math.PI); ctx.fill(); ctx.fillStyle = C.star; ctx.beginPath(); ctx.ellipse(x, yy - 2 * s, 16 * s, 6 * s, 0, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = C.starDeep; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
}
function signalBars(x, y, s, n, col) {        // 5 bars, n lit (fractional n fades the next bar in); (x, y) the bottom left
  s = s || 1; for (let i = 0; i < 5; i++) { const a = clamp(n - i); ctx.fillStyle = rgba(C.text, 0.18); ctx.fillRect(x + i * 9 * s, y - (8 + i * 6) * s, 6 * s, (8 + i * 6) * s); if (a > 0) { ctx.fillStyle = rgba(col || C.c, a); ctx.fillRect(x + i * 9 * s, y - (8 + i * 6) * s, 6 * s, (8 + i * 6) * s); } }
}
function pixelGlyph(x, y, s, col) {          // a small grid of pixels (detail), centre (x, y)
  s = s || 1; const v = [0.9, 0.4, 0.7, 0.2, 0.6, 1, 0.3, 0.8, 0.5];
  for (let i = 0; i < 9; i++) { ctx.fillStyle = rgba(col || C.text, 0.2 + 0.7 * v[i]); ctx.fillRect(x + ((i % 3) - 1.5) * 9 * s, y + (Math.floor(i / 3) - 1.5) * 9 * s, 8 * s, 8 * s); }
}
function rocketIcon(x, y, s, col) {          // a small rocket, nose up, centre (x, y)
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col || '#d9dde6';
  ctx.beginPath(); ctx.moveTo(0, -22); ctx.quadraticCurveTo(8, -12, 7, 10); ctx.lineTo(-7, 10); ctx.quadraticCurveTo(-8, -12, 0, -22); ctx.fill();
  ctx.fillStyle = C.d; ctx.beginPath(); ctx.moveTo(-7, 4); ctx.lineTo(-12, 14); ctx.lineTo(-7, 12); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(7, 4); ctx.lineTo(12, 14); ctx.lineTo(7, 12); ctx.closePath(); ctx.fill();
  dot(0, -6, 3, C.a); ctx.restore();
}
function cameraIcon(x, y, s, col) {          // a camera body with a lens, centre (x, y)
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col || C.ink2; rrect(-18, -11, 36, 24, 4); ctx.fill(); ctx.fillRect(-8, -16, 14, 6);
  dot(0, 1, 8, C.sky); circle(0, 1, 8, C.text, 2); dot(0, 1, 3, C.a); ctx.restore();
}
function batteryIcon(x, y, s, level, col) {  // a battery, centre (x, y), level 0..1
  s = s || 1; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; rrect(-16, -9, 30, 18, 3); ctx.stroke(); ctx.fillStyle = C.ink2; ctx.fillRect(14, -4, 4, 8);
  ctx.fillStyle = col || C.c; ctx.fillRect(-13, -6, 24 * clamp(level === undefined ? 1 : level), 12); ctx.restore();
}
function qMark(x, y, size, col, a) { grp(a === undefined ? 1 : a, () => text('?', x, y, col || C.star, F.DISP(size || 120))); }
function hillIcon(x, y, s, col) {            // a small hill on a horizon line, (x, y) the foot centre
  s = s || 1; ctx.save(); ctx.fillStyle = col || C.d; ctx.beginPath(); ctx.moveTo(x - 22 * s, y); ctx.quadraticCurveTo(x, y - 30 * s, x + 22 * s, y); ctx.closePath(); ctx.fill(); ctx.restore();
}
