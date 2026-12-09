/* Chapter 3 videos (English and Hebrew): the shared kit. Loaded after core.js, ch01_kit.js and the chapter library
   courses/apollo/chapters/03-ground-track-and-passes/sims/00-shared.js (window.ApolloCh3, aliased G3 here; never K, which is
   core's render scale), and before a video's scene file (ch03_opening.js, ch03_t1.js ...). Classic script: the scene file sees
   everything declared here. All drawing is in the 1280 x 720 design space of core.js; the caption band takes y = 614 to 702, so
   pictures stay above y = 600. Diagrams (map, globe, sky, side views, time axes) are never mirrored; reading-order layouts use
   X() / RX() / AL(). Colours per concept follow plan.md section 2 (CC below). Angles in degrees unless a name says rad.
   LANGUAGE: the timeline's lang picks every word on screen. Strings are written in English and passed through T(); their Hebrew
   is in DICT (the kit's own strings in the block below, a scene's strings in an Object.assign(DICT, {...}) at the top of the
   scene file; English terms: plan.md section 8.3). Every kit helper that draws a label it is given (lbl, plate, wordFormula,
   cityDot, latLine, pinMark, lapBar, brace, vbrace, plotFrame, clockChip, lamp, stateChip, softwareWindow, passTable, stepList)
   passes it through T() itself, so a caller may give the English string or T(English): both come out right (T of a Hebrew string
   is the string). Never call T(), X() or HE at file load time: the language is set in init. Reading-order helpers lay out from
   the reading start (wordFormula left to right in English, right to left in Hebrew; stateChip and clockChip put their icon first).

   CONSTANTS
     G3            the chapter library (ApolloCh3): G3.sub, G3.lam, G3.elev, G3.range, G3.scan, G3.capPts, G3.map, G3.globe ...
     INC_ISS, T_ISS, H_S2   the station's inclination (51.6) and period (5,569 s); Sentinel-2's altitude (786 km)
     KM_DEG        km of ground per degree of a great circle (111.19)
     LAM0, LAM5    Earth central angle (rad) of the station's footprint at 0° and at 5° minimum elevation (2,252 km, 1,761 km)
     HERE          [32, 35]: the observer / ground station of the chapter (32° N, 35° E)
     CITY          the seven civil places of the chapter: key -> [lat, lon, English name] (T(CITY[key][2]) is the name on screen)
     CC            colour per concept: sat, ring, track, nadir, zenith, station, view, foot, horizon, cmd, image, shadow, day, sun, slant
     RHO_RING      orbit radius of the globe pictures, in Earth radii (not to scale)
   TEXT
     lbl(s, x, y, col, size, align, weight)      a label in Noto Sans Hebrew (size px, default 22 / 700); returns its width
     plate(s, x, y, col, size, align)            a label on a dark plate (readable over a map or lines)
     ltr(s)                                      wraps s in a left-to-right isolate (for "+⅓°" and the like inside Hebrew text; use it in DICT values)
     RLM                                         put it after a Latin word that a number follows in Hebrew text ('GPS' + RLM + ' · 20,200 ק״מ'),
                                                 or the number sticks to the Latin word and the unit ends up beside it (in DICT values)
     wordFormula(items, x, y, sz, col, align)    a formula in words, items in reading order (the first on the left in English, on the right in
                                                 Hebrew): words (English, through T()), numbers ('360°'), operators ('=' '×' '÷' '−' '+'),
                                                 fractions ['/', 'orbital period', 'sidereal day'];
                                                 an item may be {v: item, a: alpha, col}; align 'center' | 'right' | 'left'; returns {x, w, up, dn}
                                                 (the width counts every item, so items can appear one by one without the formula moving)
     wordFormulaCard(items, x, y, sz, col, a)    the same, centred on (x, y), on a card; returns {w, h} of the card
   ORBIT MATH (pure)
     stillTrack(inc, lon0)        one lap on an Earth that does not turn: {o, pts}; "time" is the angle along the orbit (sims/topic-01.js)
     trackPts(o, t0, t1, dt)      points [lat, lon] of the real track between two times (s) (sims/topic-02.js)
     issOrbit(lon0)               the station's orbit {T, inc, lon0} with a northbound equator crossing at lon0 at t = 0
     orbitOver(lat, lon, h, inc)  {o, t0, at(t)}: an orbit whose northbound track passes over (lat, lon) at G3.sub(o, t0); at(t) counts from then
     lookAngles(latO, lonO, latS, lonS, h)       {az, el, rng} of a satellite seen from an observer (deg, deg, km)
     skyPasses(o, lat, lon, h, t0, t1, dt)       the passes above the horizon: [{t0, t1, pts: [{t, az, el}], max, azMax}]
     capShare(lam) · passTime(T, lam, delta) · offNadirReach(h, eta)     copied from sims/topic-03.js and topic-04.js
     lightDays(inc)               the passes of 60 days over latitude 32 with their local hour, in series (sims/topic-05.js)
   FLAT MAP (equirectangular, east to the right, never mirrored)
     worldMap(x, y, w, h, o)      G3.map, plain; returns M (M.X, M.Y, M.track, M.cap, M.dot, M.box). o: {window: {lon0, lon1, lat0, lat1},
                                  lats: [labels], a (alpha), night: {sunLon, a}, landA (extra land tint)}
                                  M.track nudges points that sit exactly on lon ±180 (G3's edge test is strict and would draw a line across
                                  the map); near a pole a track turns through every longitude: drop points above |lat| 88.5 before M.track
     mapLats(M, lats, side)       latitude labels ("30°") outside the map edge
     mapNight(M, sunLon, a)       the night half of the map in C.e at 25 % (equinox: more than 90° from the Sun's longitude)
     trackOn(M, o, t0, t1, p, col, w, dash)      the fraction p of a track between two times; returns the last point [lat, lon]
     lapBadge(M, o, n, col, a, lit)              a numbered badge at the n-th northbound equator crossing (n = 0 for the first)
     latBand(M, lat, col, a) · latLine(M, lat, label, col, side, a) · hatchBeyond(M, lat, col, a)   the band ±lat, a dashed parallel, a hatch outside ±lat
     cityDot(MG, key, side, a, col)              a city dot with its name, on a map M or a globe G; side 'left' | 'right' | 'none'
     subDot(x, y, a) · pinMark(x, y, col, label, a)      the sub-satellite point (gold dot, thin ring); a map pin
     arrowHeads(M, pts, col, n, s)               small arrowheads along a track, in its direction of travel
   GLOBE (orthographic, the same coastline)
     globe3(cx, cy, r, view, o)   an opaque Earth with grid and coast; returns G (G.P(lat, lon, rho), G.path(pts, col, w, {rho, dash, back})).
                                  o: {gridA, coastA, merA (meridian highlight)}
     ringPts(inc, node) · ringOn(G, inc, node, rho, col, w, backA)       the orbit ring in space, far side dimmed
     satOn(G, lat, lon, rho, a)   the satellite above a ground point; returns the projected point
     nadirOn(G, lat, lon, rho, col, a)           the nadir line from the satellite down to its sub-satellite point
     unroll(p, G, M, layers, o)   the globe opening into the flat map: every point moves from G to M as p goes 0 -> 1, the far side fades in
     surfPath(G, pts, col, w, backA)             a line on the surface seen through the globe: front solid, far side dashed at backA
   SIDE VIEWS
     lapRing(cx, cy, R, r)        one lap from the side: L.P(ang, rr), L.arc(a0, a1, col, w), L.sat(ang, a), L.ground(ang), L.draw(ringCol)
                                  (ang in degrees clockwise from the top, where the station is)
     limbView(cx, topY, Rpx)      the top of the Earth to scale as a wide arc: V.k (px per km), V.P(gkm, hkm), V.draw(), V.tan(hkm)
   OBSERVER
     observer(x, y, rot, col, s)  a stick figure in a colour (the observer, C.c), feet at (x, y), tilted rot degrees: stands on a side view
     horizonScene(y, o)           a flat local horizon with the ground below; o: {skyline: seed, hMax, a}
     skyline(seed, y, hMax, x0, x1, a)           hills and roofs along the horizon
     maskWedge(ox, oy, deg, len, a)              the band from the horizon up to deg elevation on both sides of an observer
   SKY OF THE OBSERVER
     SKY, skyP(az, el)            the evening panorama looking north-west: a stereographic view centred on the north-west horizon, so a
                                  zenith pass arcs over the top of the frame and a low pass hugs the skyline; horizon at y = 520
     skyPanorama(t, o)            the panorama: ground, skyline, compass ticks; o: {dusk (0..1), glow (0..1), a}
     skyPrep(pass)                screen points and arc lengths of a pass; skyAt(pass, u) -> {x, y, t, el} at the fraction u of its length
     skyPath(pass, u, o)          the dashed trace up to u; returns the point. o: {col, a, w, dash}
     skyDome(cx, cy, r, mask) · domePath(cx, cy, r, h, delta, lamH, mask, p)     the sky disc of topic 4 and a pass on it (sims/topic-04.js)
   STRIPS AND PLOTS
     lapBar(x, y, w, parts, o)    a bar as long as one lap, split into parts [{f0, f1, col, label}]
     dayStrip(x, y, w, h, passes, o)             the 24-hour strip: hours left to right, a tick per pass [{t0, t1} in s]; returns {X}
     brace(x0, x1, y, label, col, down)          a curly brace over (or under) a span, with a label
     vbrace(x, y0, y1, label, col, side, a)      a vertical curly brace beside a column; side 'left' (the tip and the label to the left) | 'right'
     plotFrame(x, y, w, h, o) -> {X, Y} · curve(pts, p, col, w, dash)    small plots
     driftPlot(x, y, w, h, inc, p) · seriesRow(x, y, w, inc, p)          the 60-day plot of pass hours, the row of periods
   LIGHT
     sunGlow(a, y) · sunRays(x0, x1, ys, a) · shadowBand(cx, cy, R, x1, a)
     betaView(cx, cy, Rk, rk, beta, th, a)       the orbit as the Sun sees it (sims/topic-05.js, t5-beta)
     poleView(cx, cy, R, o)       the Earth from above the north pole, Sun on the left; o: {hour (observer's local hour), night, spin};
                                  returns {P(hour, rr): point at a local hour}
   PROPS
     dish(x, y, s, ang, col) · packet(x, y, col, s) · coneOfView(x, y, xa, ya, xb, yb, col, a) · cameraFrame(x, y, s, a, flash)
     targetMark(x, y, s, col) · turntable(cx, cy, r, ang) · pen(x, y, ang, s) · clockChip(label, x, y, col, anchor) · clockFace(x, y, r, f, col)
     battery(x, y, level, s) · thermo(x, y, level, s) · lamp(x, y, on, label) · memoryIcon(x, y, level) · signalBars(x, y, n, s)
     lockIcon(x, y, s, col) · stateChip(label, x, y, kind, col) ('pause' | 'play', icon first) · qmark(x, y, size, col) · brightStar(x, y, r, a)
   LISTS AND WINDOWS
     stepList(t, o)               numbered rows in reading order, each waiting / on / done (opening D, summary)
     softwareWindow(x, y, w, h, title, a) · passTable(x, y, cols, rows, p, o)
   CARDS
     topicTitleFit(t, t0, t1, kick, title, sub)  topicTitle() of ch01_kit.js (same arguments, English strings), but the title is set smaller
                                                 and the question on two lines when they are too wide (the English ones often are);
                                                 when both fit it is topicTitle() itself, so the Hebrew card is unchanged
*/
'use strict';
const G3 = window.ApolloCh3;
const INC_ISS = 51.6, H_S2 = 786, T_ISS = G3.period(420);
const KM_DEG = 2 * Math.PI * RE / 360;
const LAM0 = G3.lam(420, 0), LAM5 = G3.lam(420, 5);
const HERE = [32, 35];
const CITY = {
  telaviv: [32.08, 34.78, 'Tel Aviv'], rome: [41.90, 12.50, 'Rome'], madrid: [40.42, -3.70, 'Madrid'], milan: [45.46, 9.19, 'Milan'],
  london: [51.51, -0.13, 'London'], oslo: [59.91, 10.75, 'Oslo'], cyprus: [35.17, 33.36, 'Cyprus']
};
Object.assign(DICT, {      // the kit's own strings (a scene file adds its own block)
  'Tel Aviv': 'תל אביב', 'Rome': 'רומא', 'Madrid': 'מדריד', 'Milan': 'מילאנו', 'London': 'לונדון', 'Oslo': 'אוסלו', 'Cyprus': 'קפריסין',
  'southwest': 'דרום-מערב', 'west': 'מערב', 'northwest': 'צפון-מערב', 'north': 'צפון', 'northeast': 'צפון-מזרח',
  'N': 'צ', 'S': 'ד', 'E': 'מז', 'W': 'מע'
});
const CC = { sat: C.you, ring: C.you, track: C.b, nadir: C.a, zenith: C.c, station: C.c, view: C.b, foot: C.you, horizon: C.d,
  cmd: C.a, image: C.b, shadow: C.e, day: C.b, sun: C.star, slant: C.text };
const RHO_RING = 1.16;

/* ------------------------------------------------------------------ text */
function lbl(s, x, y, col, size, align, weight) { s = T(s); text(s, x, y, col || C.text, F.UI(size || 22, weight || 700), align || 'center'); return measure(s, F.UI(size || 22, weight || 700)); }
function plate(s, x, y, col, size, align) {
  s = T(s);
  const f = F.UI(size || 18, 700), w = measure(s, f), h = (size || 18) * 1.5;
  const x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
  ctx.save(); ctx.fillStyle = rgba(C.sky, 0.78); rrect(x0 - 7, y - h / 2, w + 14, h, 6); ctx.fill(); ctx.restore();
  text(s, x, y + 1, col || C.text, f, align || 'center');
  return w;
}
const ltr = (s) => '\u2066' + s + '\u2069', RLM = '\u200F';
function wfBox(n, sz) {
  if (n && n.v !== undefined) { const b = wfBox(n.v, sz); return { w: b.w, up: b.up, dn: b.dn, draw: (x, y, col) => { if ((n.a === undefined ? 1 : n.a) > 0) grp(n.a === undefined ? 1 : n.a, () => b.draw(x, y, n.col || col)); } }; }
  if (Array.isArray(n) && n[0] === '/') {
    const a = wfBox(n[1], sz * 0.82), b = wfBox(n[2], sz * 0.82), g = sz * 0.2, w = Math.max(a.w, b.w) + sz * 0.5;
    return { w: w, up: a.up + a.dn + g, dn: b.up + b.dn + g, draw: (x, y, col) => {
      a.draw(x + (w - a.w) / 2, y - g - a.dn, col); b.draw(x + (w - b.w) / 2, y + g + b.up, col);
      line(x + sz * 0.12, y, x + w - sz * 0.12, y, col, Math.max(1.6, sz * 0.05));
    } };
  }
  n = T(n);
  const op = /^[=×÷−+≈·]$/.test(n), font = op ? FX_R(sz) : /[A-Za-z\u0590-\u05ff]/.test(n) ? F.UI(sz, 600) : F.SN(sz), px = op ? sz * 0.32 : sz * 0.06;
  const w = measure(n, font) + 2 * px;
  return { w: w, up: sz * 0.62, dn: sz * 0.5, draw: (x, y, col) => text(n, x + w / 2, y + (op ? -sz * 0.04 : 0), col, font) };
}
function wordFormula(items, x, y, sz, col, align) {
  const bs = items.map((n) => wfBox(n, sz)), w = bs.reduce((s, b) => s + b.w, 0);
  const up = Math.max(...bs.map((b) => b.up)), dn = Math.max(...bs.map((b) => b.dn));
  const x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
  let cx = HE ? x0 + w : x0;
  bs.forEach((b) => { if (HE) { cx -= b.w; b.draw(cx, y, col || C.text); } else { b.draw(cx, y, col || C.text); cx += b.w; } });
  return { x: x0, w: w, up: up, dn: dn };
}
function wordFormulaCard(items, x, y, sz, col, a) {   // wordFormula() centred on (x, y), on a card
  const bs = items.map((n) => wfBox(n, sz)), w = bs.reduce((s, b) => s + b.w, 0), up = Math.max(...bs.map((b) => b.up)), dn = Math.max(...bs.map((b) => b.dn));
  grp(a === undefined ? 1 : a, () => { card(x - w / 2 - sz * 0.6, y - up - sz * 0.4, w + sz * 1.2, up + dn + sz * 0.8, null, 'e6'); wordFormula(items, x, y, sz, col); });
  return { w: w + sz * 1.2, h: up + dn + sz * 0.8 };
}

/* ------------------------------------------------------------------ orbit math */
function stillTrack(inc, lon0) {
  const o = { T: 360, inc: inc, lon0: lon0 === undefined ? -30 : lon0, rot: 0 }, pts = [];
  for (let u = 0; u <= 360; u += 2) pts.push(G3.sub(o, u));
  return { o: o, pts: pts };
}
function trackPts(o, t0, t1, dt) { const p = []; for (let t = t0; t < t1; t += dt) p.push(G3.sub(o, t)); p.push(G3.sub(o, t1)); return p; }
function issOrbit(lon0) { return { T: T_ISS, inc: INC_ISS, lon0: lon0 }; }
// an orbit whose northbound track passes over (lat, lon); returns {o, t0, at(t)}: o is an orbit for G3.sub, the pass over the
// place is at G3.sub(o, t0), and at(t) = G3.sub(o, t0 + t) counts time from that moment
function orbitOver(lat, lon, h, inc) {
  const o = { T: G3.period(h), inc: inc, lon0: 0 }, u = Math.asin(clamp(Math.sin(lat * D2R) / Math.sin(inc * D2R), -1, 1));
  const t0 = u / (2 * Math.PI) * o.T, p = G3.sub(o, t0);
  o.lon0 = lon - p[1];
  return { o: o, t0: t0, at: (t) => G3.sub(o, t0 + t) };
}
function lookAngles(latO, lonO, latS, lonS, h) {
  const v = (la, lo, r) => [r * Math.cos(la * D2R) * Math.cos(lo * D2R), r * Math.cos(la * D2R) * Math.sin(lo * D2R), r * Math.sin(la * D2R)];
  const o = v(latO, lonO, RE), s = v(latS, lonS, RE + h), d = [s[0] - o[0], s[1] - o[1], s[2] - o[2]], la = latO * D2R, lo = lonO * D2R;
  const de = -Math.sin(lo) * d[0] + Math.cos(lo) * d[1];
  const dn = -Math.sin(la) * Math.cos(lo) * d[0] - Math.sin(la) * Math.sin(lo) * d[1] + Math.cos(la) * d[2];
  const du = Math.cos(la) * Math.cos(lo) * d[0] + Math.cos(la) * Math.sin(lo) * d[1] + Math.sin(la) * d[2];
  const rng = Math.hypot(de, dn, du);
  return { az: ((Math.atan2(de, dn) / D2R) % 360 + 360) % 360, el: Math.asin(du / rng) / D2R, rng: rng };
}
// the passes above the horizon of (lat, lon); at(t) gives the sub-satellite point at time t (s)
function skyPasses(at, lat, lon, h, t0, t1, dt) {
  const out = []; let cur = null;
  for (let t = t0; t <= t1; t += dt) {
    const p = at(t), q = lookAngles(lat, lon, p[0], p[1], h);
    if (q.el > 0) { if (!cur) cur = { t0: t, pts: [] }; cur.pts.push({ t: t, az: q.az, el: q.el }); cur.t1 = t; }
    else if (cur) { out.push(cur); cur = null; }
  }
  if (cur) out.push(cur);
  out.forEach((P) => { let m = P.pts[0]; P.pts.forEach((q) => { if (q.el > m.el) m = q; }); P.max = m.el; P.azMax = m.az; });
  return out;
}
function capShare(lam) { return (1 - Math.cos(lam)) / 2; }
function passTime(Tp, lam, delta) { return delta >= lam ? 0 : Tp / Math.PI * Math.acos(clamp(Math.cos(lam) / Math.cos(delta), -1, 1)); }
function offNadirReach(h, eta) {
  const rho = Math.asin(RE / (RE + h)), e = eta * D2R;
  return Math.PI / 2 - e - Math.acos(clamp(Math.sin(e) / Math.sin(rho), -1, 1));
}
const LIGHT_DAYS = 60, LIGHT_LAT = 32, DAY_START = 6, DAY_END = 18;
const lightMemo = {};
function lightDays(incDeg) {      // copied from sims/topic-05.js (420 km, minimum elevation 5°, a station at latitude 32)
  const key = String(incDeg); if (lightMemo[key]) return lightMemo[key];
  const node = G3.nodeRate(420, incDeg), o = { T: G3.period(420), inc: incDeg, lon0: 0, node: node };
  const list = G3.scan(o, LIGHT_LAT, 0, G3.lam(420, 5), LIGHT_DAYS * G3.T_SOL, 30), series = [], pts = [];
  list.forEach((p) => {
    const tm = (p.t0 + p.t1) / 2, lt = (tm % G3.T_SOL) / 3600, lit = lt >= DAY_START && lt < DAY_END;
    if (tm >= LIGHT_DAYS * G3.T_SOL) return;
    const q = { d: tm / G3.T_SOL, lt: lt, lit: lit, north: G3.sub(o, tm + 30)[0] > G3.sub(o, tm - 30)[0] };
    pts.push(q);
    const last = series[series.length - 1];
    if (last && p.t0 - last.end < 1.6 * o.T) { last.p.push(q); last.end = p.t1; } else series.push({ p: [q], end: p.t1 });
  });
  const cnt = { dark: 0, light: 0, peak: 0 };
  series.forEach((s) => {
    let nl = 0, nn = 0;
    s.p.forEach((q) => { if (q.lit) nl++; if (q.north) nn++; });
    s.kind = !nl ? 'dark' : nl === s.p.length ? 'peak' : 'light';
    s.d0 = s.p[0].d; s.north = nn > 0; s.south = nn < s.p.length; cnt[s.kind]++;
  });
  lightMemo[key] = { pts: pts, series: series, cnt: cnt, rate: (node * G3.T_SOL - 360 / G3.YEAR) * 4 };
  return lightMemo[key];
}
function kindColor(kind) { return kind === 'dark' ? C.e : kind === 'peak' ? C.b : kind === 'light' ? hx(C.b, '59') : 'rgba(255,255,255,0.06)'; }

/* ------------------------------------------------------------------ flat map */
function worldMap(x, y, w, h, o) {
  o = o || {};
  let M;
  const a = o.a === undefined ? 1 : o.a;
  ctx.save(); ctx.globalAlpha *= a;
  ctx.fillStyle = C.sky; ctx.fillRect(x, y, w, h);               // opaque: no stars through the map
  if (o.window) {
    const wd = o.window, fw = w * 360 / (wd.lon1 - wd.lon0), fh = h * 180 / (wd.lat1 - wd.lat0);
    const fx = x - (wd.lon0 + 180) / 360 * fw, fy = y - (90 - wd.lat1) / 180 * fh;
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); M = G3.map(ctx, fx, fy, fw, fh, C, { plain: true }); ctx.restore();
    const clipW = (fn) => function () { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn.apply(null, arguments); ctx.restore(); };
    M.track = clipW(M.track); M.cap = clipW(M.cap); M.dot = clipW(M.dot);
  } else M = G3.map(ctx, x, y, w, h, C, { plain: true });
  // G3's track draws a line across the whole map when a point sits exactly on lon ±180 (its edge test is strict): nudge such points
  const tr = M.track;
  M.track = (pts, col, wd, dash) => tr(pts.map((q) => Math.abs(Math.abs(q[1]) - 180) < 1e-7 ? [q[0], 179.99999] : q), col, wd, dash);
  M.box = { x: x, y: y, w: w, h: h };
  M.clip = (fn) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn(); ctx.restore(); };
  if (o.landA) M.clip(() => { ctx.fillStyle = rgba(C.a, 0.12 * o.landA); G3.LAND.forEach((g) => { ctx.beginPath(); for (let k = 0; k < g.length; k += 2) { if (k) ctx.lineTo(M.X(g[k]), M.Y(g[k + 1])); else ctx.moveTo(M.X(g[k]), M.Y(g[k + 1])); } ctx.closePath(); ctx.fill(); }); });
  ctx.save(); ctx.strokeStyle = hx(C.ink2, '55'); ctx.lineWidth = 1.2; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); ctx.restore();
  if (o.night) mapNight(M, o.night.sunLon, o.night.a === undefined ? 1 : o.night.a);
  if (o.lats) mapLats(M, o.lats, o.latSide);
  ctx.restore();
  M.a = a;
  return M;
}
function mapLats(M, lats, side) {            // latitude labels outside the map edge; side 'left' (default) or 'right'
  const b = M.box, r = side === 'right';
  lats.forEach((v) => {
    const y = M.Y(v); if (y < b.y - 1 || y > b.y + b.h + 1) return;
    text(Math.abs(v) + '°', r ? b.x + b.w + 8 : b.x - 8, y + 1, C.muted, F.SN(14), r ? 'left' : 'right');
  });
}
function mapNight(M, sunLon, a) {
  const b = M.box;
  M.clip(() => {
    ctx.fillStyle = rgba(C.e, 0.25 * a);
    const l0 = sunLon + 90, l1 = sunLon + 270;
    for (let k = -1; k <= 1; k++) { const xa = M.X(l0 + 360 * k), xb = M.X(l1 + 360 * k); ctx.fillRect(xa, b.y, xb - xa, b.h); }
    for (let k = -1; k <= 1; k++) [l0, l1].forEach((l) => line(M.X(l + 360 * k), b.y, M.X(l + 360 * k), b.y + b.h, rgba(C.e, 0.7 * a), 1.5, [5, 5]));
  });
}
function trackOn(M, o, t0, t1, p, col, w, dash) {
  if (p <= 0) return null;
  const te = t0 + (t1 - t0) * clamp(p), n = Math.max(2, Math.ceil(Math.abs(te - t0) / ((o.T || 5569) / 180))), pts = [];
  for (let i = 0; i <= n; i++) pts.push(G3.sub(o, t0 + (te - t0) * i / n));
  M.track(pts, col, w || 3, dash);
  return pts[pts.length - 1];
}
function lapBadge(M, o, n, col, a, lit) {
  const lon = G3.wrap(o.lon0 - (o.rot === undefined ? G3.ROT : o.rot) * n * o.T + (o.node || 0) * n * o.T), x = M.X(lon), y = M.Y(0);
  grp(a === undefined ? 1 : a, () => {
    if (lit) { const g = ctx.createRadialGradient(x, y, 0, x, y, 26); g.addColorStop(0, rgba(col || C.b, 0.5 * lit)); g.addColorStop(1, rgba(col || C.b, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 26, 0, 2 * Math.PI); ctx.fill(); }
    dot(x, y, 13, col || C.b); circle(x, y, 13, C.sky, 1.5); text(String(n + 1), x, y + 1, C.sky, F.SN(16));
  });
  return [x, y];
}
function latBand(M, lat, col, a) { const b = M.box; M.clip(() => { ctx.fillStyle = rgba(col, a); ctx.fillRect(b.x, M.Y(lat), b.w, M.Y(-lat) - M.Y(lat)); }); }
function latLine(M, lat, label, col, side, a) {
  const b = M.box, y = M.Y(lat);
  grp(a === undefined ? 1 : a, () => {
    line(b.x, y, b.x + b.w, y, col, 1.8, [8, 6]);
    if (label) plate(label, side === 'left' ? b.x + 10 : b.x + b.w - 10, y + (lat >= 0 ? -16 : 16), col, 18, side === 'left' ? 'left' : 'right');
  });
}
function hatchBeyond(M, lat, col, a) {      // a hatch over the strips beyond +lat and -lat
  const b = M.box;
  M.clip(() => {
    ctx.fillStyle = rgba(C.sky, 0.45 * a); ctx.fillRect(b.x, b.y, b.w, M.Y(lat) - b.y); ctx.fillRect(b.x, M.Y(-lat), b.w, b.y + b.h - M.Y(-lat));
    ctx.beginPath(); ctx.rect(b.x, b.y, b.w, M.Y(lat) - b.y); ctx.rect(b.x, M.Y(-lat), b.w, b.y + b.h - M.Y(-lat)); ctx.clip();
    ctx.strokeStyle = rgba(col, 0.25 * a * 2); ctx.lineWidth = 2;
    ctx.beginPath(); for (let k = -b.h; k < b.w; k += 16) { ctx.moveTo(b.x + k, b.y + b.h); ctx.lineTo(b.x + k + b.h, b.y); } ctx.stroke();
  });
}
function geoPt(MG, lat, lon) { if (MG.P) { const q = MG.P(lat, lon); return { x: q.x, y: q.y, vis: q.z >= 0, z: q.z }; } return { x: MG.X(lon), y: MG.Y(lat), vis: true, z: 1 }; }
function cityDot(MG, key, side, a, col) {
  const c = CITY[key], q = geoPt(MG, c[0], c[1]);
  if (!q.vis) return q;
  grp(a === undefined ? 1 : a, () => {
    dot(q.x, q.y, 4.5, col || C.text); circle(q.x, q.y, 7, rgba(C.sky, 0.8), 1.5);
    if (side !== 'none') plate(T(c[2]), side === 'left' ? q.x - 12 : q.x + 12, q.y, col || C.text, 17, side === 'left' ? 'right' : 'left');
  });
  return q;
}
function subDot(x, y, a) { grp(a === undefined ? 1 : a, () => { circle(x, y, 10, rgba(C.you, 0.7), 1.5); dot(x, y, 5, C.you); }); }
function pinMark(x, y, col, label, a) {       // a map pin with its tip at (x, y)
  grp(a === undefined ? 1 : a, () => {
    ctx.save(); ctx.fillStyle = col || C.c; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x - 4, y - 9, x - 11, y - 14, x - 11, y - 22);
    ctx.arc(x, y - 22, 11, Math.PI, 0); ctx.bezierCurveTo(x + 11, y - 14, x + 4, y - 9, x, y); ctx.fill(); ctx.restore();
    dot(x, y - 22, 4, C.sky);
    if (label) plate(label, x, y - 46, col || C.c, 18);
  });
}
function arrowHeads(M, pts, col, n, s) {      // n arrowheads spread along a list of [lat, lon] points, in the direction of travel
  for (let k = 0; k < n; k++) {
    const i = Math.floor((k + 0.5) / n * (pts.length - 2)), A = pts[i], B = pts[i + 1];
    if (Math.abs(B[1] - A[1]) > 90) continue;
    const x0 = M.X(A[1]), y0 = M.Y(A[0]), x1 = M.X(B[1]), y1 = M.Y(B[0]), b = M.box;
    if (x1 < b.x + 8 || x1 > b.x + b.w - 8 || y1 < b.y + 4 || y1 > b.y + b.h - 4) continue;
    G3.head(ctx, x1, y1, Math.atan2(y1 - y0, x1 - x0), col, s || 9);
  }
}

/* ------------------------------------------------------------------ globe */
const COAST3 = [], GRAT3 = [];
(function () {
  G3.LAND.forEach((g) => {
    const n = g.length / 2; let seg = [];
    for (let j = 0; j <= n; j++) {
      const a = (j % n) * 2, b = ((j + n - 1) % n) * 2;
      const seam = j > 0 && ((Math.abs(g[a]) >= 179.5 && Math.abs(g[b]) >= 179.5) || (g[a + 1] <= -89.5 && g[b + 1] <= -89.5));
      if (seam) { if (seg.length > 1) COAST3.push(seg); seg = []; }
      seg.push([g[a + 1], g[a]]);
    }
    if (seg.length > 1) COAST3.push(seg);
  });
  for (let la = -60; la <= 60; la += 30) { const p = []; for (let lo = -180; lo <= 180; lo += 6) p.push([la, lo]); p.lat = la; GRAT3.push(p); }
  for (let lo = -180; lo < 180; lo += 30) { const p = []; for (let la = -84; la <= 84; la += 6) p.push([la, lo]); p.lon = lo; GRAT3.push(p); }
})();
function globe3(cx, cy, r, view, o) {
  o = o || {};
  const G = G3.globe(ctx, cx, cy, r, C, view, { bare: true });
  G.view = view;
  earth(cx, cy, r);
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.clip();
  const ga = o.gridA === undefined ? 1 : o.gridA, ca = o.coastA === undefined ? 1 : o.coastA;
  if (ga > 0) GRAT3.forEach((p) => G.path(p, 'rgba(255,255,255,' + (0.11 * ga).toFixed(3) + ')', 1));
  if (ca > 0) COAST3.forEach((p) => G.path(p, 'rgba(255,255,255,' + (0.5 * ca).toFixed(3) + ')', 1.3));
  ctx.restore();
  return G;
}
function ringPts(inc, node) { const o = { T: 360, inc: inc, lon0: node, rot: 0 }, p = []; for (let u = 0; u <= 360; u += 3) p.push(G3.sub(o, u)); return p; }
function ringOn(G, inc, node, rho, col, w, backA) {
  G.path(ringPts(inc, node), col || C.you, w || 2, { rho: rho || RHO_RING, back: rgba(col || C.you, backA === undefined ? 0.35 : backA) });
}
function satOn(G, lat, lon, rho, a) {
  const P = G.P(lat, lon, rho || RHO_RING);
  if (!P.hid) grp((a === undefined ? 1 : a) * (P.z < 0 ? 0.45 : 1), () => sat(P.x, P.y, 1));
  return P;
}
function nadirOn(G, lat, lon, rho, col, a) {
  const P = G.P(lat, lon, rho || RHO_RING), Q = G.P(lat, lon, 1);
  if (P.hid || Q.z < 0) return null;
  grp(a === undefined ? 1 : a, () => { line(P.x, P.y, Q.x, Q.y, col || C.a, 2, [4, 4]); subDot(Q.x, Q.y); });
  return Q;
}
// layers: [{pts: [[lat, lon], ...] or a list of such lists, col, w}]. The globe stays where it is; a copy flies to the map.
function unroll(p, G, M, layers, o) {
  o = o || {};
  if (p <= 0) return;
  const e = eio3(clamp(p)), farA = clamp((p - 0.05) / 0.6);
  const b = M.box, gx = G.cx, gy = G.cy, gr = G.R;
  // the outline: the globe's disc opening into the map's rectangle
  ctx.save();
  const fx = mixN(gx - gr, b.x, e), fy = mixN(gy - gr, b.y, e), fw = mixN(2 * gr, b.w, e), fh = mixN(2 * gr, b.h, e), fr = mixN(gr, 3, e);
  rrect(fx, fy, fw, fh, fr); ctx.fillStyle = rgba(C.a, 0.08 * (o.fillA === undefined ? 1 : o.fillA)); ctx.fill();
  ctx.strokeStyle = rgba(C.ink2, 0.5); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
  layers.forEach((L) => {
    const lists = Array.isArray(L.pts[0][0]) ? L.pts : [L.pts];
    lists.forEach((pts) => {
      const S2 = pts.map((q) => { const g = G.P(q[0], q[1], 1); return { x: mixN(g.x, M.X(q[1]), e), y: mixN(g.y, M.Y(q[0]), e), front: g.z >= 0, lon: q[1] }; });
      [false, true].forEach((front) => {
        const al = front ? 1 : farA; if (al <= 0.01) return;
        ctx.save(); ctx.strokeStyle = L.col; ctx.globalAlpha *= al * (L.a === undefined ? 1 : L.a); ctx.lineWidth = L.w || 1.3; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        ctx.beginPath(); let pen = false;
        for (let i = 1; i < S2.length; i++) {
          const A = S2[i - 1], B = S2[i], ok = (A.front && B.front) === front && Math.abs(B.lon - A.lon) < 90;
          if (ok) { if (!pen) ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); pen = true; } else pen = false;
        }
        ctx.stroke(); ctx.restore();
      });
    });
  });
}
function surfPath(G, pts, col, w, backA) {
  const P = pts.map((q) => G.P(q[0], q[1], 1));
  [false, true].forEach((front) => {
    const a = front ? 1 : (backA === undefined ? 0.3 : backA); if (a <= 0 || P.length < 2) return;
    ctx.save(); ctx.strokeStyle = col; ctx.globalAlpha *= a; ctx.lineWidth = front ? (w || 3) : Math.max(1.5, (w || 3) * 0.6); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    if (!front) ctx.setLineDash([5, 6]);
    ctx.beginPath(); let pen = false;
    for (let i = 1; i < P.length; i++) {
      const ok = (P[i - 1].z >= 0 && P[i].z >= 0) === front && Math.abs(pts[i][1] - pts[i - 1][1]) < 180;
      if (ok) { if (!pen) ctx.moveTo(P[i - 1].x, P[i - 1].y); ctx.lineTo(P[i].x, P[i].y); pen = true; } else pen = false;
    }
    ctx.stroke(); ctx.restore();
  });
}
const UNROLL_BASE = () => [{ pts: GRAT3, col: 'rgba(255,255,255,0.16)', w: 1 }, { pts: COAST3, col: 'rgba(255,255,255,0.55)', w: 1.3 }];

/* ------------------------------------------------------------------ side views */
function lapRing(cx, cy, R, r) {
  const L = { cx: cx, cy: cy, R: R, r: r };
  L.P = (ang, rr) => polar(cx, cy, rr === undefined ? r : rr, ang * D2R);
  L.ground = (ang) => L.P(ang, R);
  L.draw = (ringCol, ringW) => { circle(cx, cy, r, ringCol || rgba(C.you, 0.45), ringW || 1.6); earth(cx, cy, R); };
  L.arc = (a0, a1, col, w, rr) => {
    if (a1 <= a0) return;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, rr === undefined ? r : rr, (a0 - 90) * D2R, (a1 - 90) * D2R); ctx.stroke(); ctx.restore();
  };
  L.sat = (ang, a) => { const q = L.P(ang); grp(a === undefined ? 1 : a, () => sat(q[0], q[1], 1)); return q; };
  return L;
}
function limbView(cx, topY, Rpx) {
  const k = Rpx / RE, cy = topY + Rpx;
  const V = { k: k, cx: cx, cy: cy, R: Rpx };
  V.P = (gkm, hkm) => { const a = gkm / RE, rr = Rpx + (hkm || 0) * k; return [cx + rr * Math.sin(a), cy - rr * Math.cos(a)]; };
  V.draw = () => earth(cx, cy, Rpx);
  V.tan = (hkm) => { const lam = Math.acos(RE / (RE + hkm)); return [V.P(-lam * RE, 0), V.P(lam * RE, 0), lam]; };   // the two horizon points of a satellite above the middle
  return V;
}

/* ------------------------------------------------------------------ the observer's ground */
function skyline(seed, y, hMax, x0, x1, a) {
  const rnd = prng(seed);
  grp(a === undefined ? 1 : a, () => {
    ctx.save(); ctx.fillStyle = C.bg2; ctx.strokeStyle = hx(C.ink2, '44'); ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x0, y + 1);
    let x = x0;
    while (x < x1) {
      const kind = rnd(), w = 18 + rnd() * 46;
      if (kind < 0.35) { const hh = hMax * (0.15 + 0.35 * rnd()); ctx.quadraticCurveTo(x + w / 2, y - hh * 2, x + w, y); }   // a hill
      else if (kind < 0.85) { const hh = hMax * (0.25 + 0.75 * rnd()); ctx.lineTo(x, y - hh); ctx.lineTo(x + w * 0.8, y - hh); ctx.lineTo(x + w * 0.8, y); ctx.lineTo(x + w, y); }   // a roof
      else ctx.lineTo(x + w, y);
      x += w;
    }
    ctx.lineTo(x1, y + 1); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  });
}
function observer(x, y, rot, col, s) {
  ctx.save(); ctx.translate(x, y); ctx.rotate((rot || 0) * D2R); ctx.scale(s || 1, s || 1);
  ctx.strokeStyle = col || C.c; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(1, -35, 5, 0, 2 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, -14); ctx.lineTo(-6, 0); ctx.moveTo(0, -14); ctx.lineTo(6, 0);
  ctx.moveTo(0, -25); ctx.lineTo(-8, -17); ctx.moveTo(0, -25); ctx.lineTo(8, -18); ctx.stroke(); ctx.restore();
}
function horizonScene(y, o) {
  o = o || {};
  const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#0e1730'); g.addColorStop(1, C.skySunk);
  ctx.fillStyle = g; ctx.fillRect(0, y, W, H - y);
  if (o.skyline) skyline(o.skyline, y, o.hMax || 40, 0, W, o.a);
  line(0, y, W, y, hx(C.ink2, '88'), 1.6);
}
function maskWedge(ox, oy, deg, len, a) {
  if (deg <= 0) return;
  ctx.save(); ctx.fillStyle = rgba(C.d, 0.25 * a);
  ctx.beginPath(); ctx.moveTo(ox, oy); ctx.arc(ox, oy, len, -deg * D2R, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(ox, oy); ctx.arc(ox, oy, len, Math.PI, Math.PI + deg * D2R); ctx.closePath(); ctx.fill();
  ctx.restore();
  grp(a, () => { [0, Math.PI].forEach((b) => { const an = b === 0 ? -deg * D2R : Math.PI + deg * D2R; line(ox, oy, ox + len * Math.cos(an), oy + len * Math.sin(an), C.d, 1.6, [6, 5]); }); });
}

/* ------------------------------------------------------------------ the sky of the observer */
const SKY = { cx: 640, cy: 520, f2: 510, az0: 315 };
function skyP(az, el) {             // stereographic, centred on the north-west horizon; east (larger azimuth) to the right
  const a = (az - SKY.az0) * D2R, e = el * D2R;
  const x = Math.cos(e) * Math.sin(a), y = Math.sin(e), z = Math.cos(e) * Math.cos(a), k = 1 / (1 + z);
  return [SKY.cx + SKY.f2 * x * k, SKY.cy - SKY.f2 * y * k];
}
const COMPASS = [[225, 'southwest'], [270, 'west'], [315, 'northwest'], [360, 'north'], [405, 'northeast']];
function skyPanorama(t, o) {
  o = o || {};
  const y = SKY.cy, dusk = o.dusk || 0, glow = o.glow === undefined ? 0.6 : o.glow;
  if (dusk > 0) { const g = ctx.createLinearGradient(0, 0, 0, y); g.addColorStop(0, rgba('#1a2350', 0.0)); g.addColorStop(1, rgba('#2a3a78', 0.55 * dusk)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, y); }
  if (glow > 0) {      // the Sun just under the horizon in the west (left)
    const gx = skyP(285, 0)[0];
    let g = ctx.createRadialGradient(gx, y + 30, 0, gx, y + 30, 520);
    g.addColorStop(0, rgba(C.flare, 0.42 * glow)); g.addColorStop(0.35, rgba(C.starDeep, 0.16 * glow)); g.addColorStop(1, rgba(C.starDeep, 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, y);
  }
  const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#0b1328'); g.addColorStop(1, C.skySunk);
  ctx.fillStyle = g; ctx.fillRect(0, y, W, H - y);
  // a plain, low skyline: roofs on the left and on the right, open ground around north, where the low passes come
  const rnd = prng(31);
  ctx.save(); ctx.fillStyle = C.bg2; ctx.beginPath(); ctx.moveTo(0, y + 1);
  let x = 0;
  while (x < W) {
    const open = x > 610 && x < 1000, w = 14 + rnd() * 40, hh = open ? 1 + rnd() * 1.5 : 6 + rnd() * (x < 300 || x > 1100 ? 26 : 14);
    if (rnd() < 0.3 && !open) { ctx.quadraticCurveTo(x + w / 2, y - hh * 1.4, x + w, y - 1); }
    else { ctx.lineTo(x, y - hh); ctx.lineTo(x + w * 0.85, y - hh); ctx.lineTo(x + w * 0.85, y - 1); }
    x += w;
  }
  ctx.lineTo(W, y + 1); ctx.closePath(); ctx.fill(); ctx.restore();
  line(0, y, W, y, hx(C.ink2, '66'), 1.2);
  COMPASS.forEach(([az, nm]) => {
    const p = skyP(az, 0);
    line(p[0], y + 4, p[0], y + 14, C.muted, 1.5);
    text(T(nm), p[0], y + 30, C.muted, F.SMALL, 'center');
  });
}
function skyPrep(P) {
  if (P.scr) return P;
  let s = 0; P.scr = P.pts.map((q, i) => { const p = skyP(q.az, q.el); if (i) { const r = P.scr_last; s += Math.hypot(p[0] - r[0], p[1] - r[1]); } P.scr_last = p; return { x: p[0], y: p[1], s: s, t: q.t, el: q.el }; });
  P.len = s; return P;
}
function skyAt(P, u) {
  skyPrep(P); const s = clamp(u) * P.len, A = P.scr;
  let i = 1; while (i < A.length - 1 && A[i].s < s) i++;
  const a = A[i - 1], b = A[i], f = b.s > a.s ? clamp((s - a.s) / (b.s - a.s)) : 0;
  return { x: mixN(a.x, b.x, f), y: mixN(a.y, b.y, f), t: mixN(a.t, b.t, f), el: mixN(a.el, b.el, f) };
}
function skyPath(P, u, o) {
  o = o || {};
  skyPrep(P); const s = clamp(u) * P.len, A = P.scr;
  ctx.save(); ctx.strokeStyle = o.col || rgba(C.you, 0.4); ctx.globalAlpha *= o.a === undefined ? 1 : o.a; ctx.lineWidth = o.w || 2; ctx.setLineDash(o.dash || [6, 7]); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(A[0].x, A[0].y);
  for (let i = 1; i < A.length && A[i - 1].s < s; i++) { if (A[i].s <= s) ctx.lineTo(A[i].x, A[i].y); else { const q = skyAt(P, u); ctx.lineTo(q.x, q.y); } }
  ctx.stroke(); ctx.restore();
  return skyAt(P, u);
}
function skyDome(cx, cy, r, maskDeg, a) {       // from skyDisc in sims/topic-04.js: zenith in the middle, horizon on the rim, north up, east right
  const rm = r * (90 - maskDeg) / 90;
  grp(a === undefined ? 1 : a, () => {
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.moveTo(cx + rm, cy); ctx.arc(cx, cy, rm, 0, 2 * Math.PI, true); ctx.fillStyle = hx(C.d, '30'); ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, rm, 0, 2 * Math.PI); ctx.fillStyle = hx(C.c, '14'); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, r * 2 / 3, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, r / 3, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
    ctx.strokeStyle = C.d; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(cx, cy, rm, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = C.c; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
    ctx.restore();
    dot(cx, cy, 3.5, C.c);
    text(T('N'), cx, cy - r - 16, C.muted, F.UI(18, 700)); text(T('S'), cx, cy + r + 16, C.muted, F.UI(18, 700));
    text(T('E'), cx + r + 18, cy, C.muted, F.UI(18, 700)); text(T('W'), cx - r - 18, cy, C.muted, F.UI(18, 700));
    text('30°', cx + 5, cy - r * 2 / 3 - 9, C.muted, F.SN(12), 'left'); text('60°', cx + 5, cy - r / 3 - 9, C.muted, F.SN(12), 'left');
  });
}
// a pass on the sky disc (from skyPass in sims/topic-04.js): delta = Earth central angle of closest approach (rad, east of the
// station), the satellite heading north; draws the part p (0..1) of the path; returns at(s) for s = angle along the track (rad)
function domePath(cx, cy, r, h, delta, lamH, maskDeg, p, w) {
  function at(s) {
    const g = Math.acos(clamp(Math.cos(delta) * Math.cos(s), -1, 1)), el = G3.elev(h, g), az = Math.atan2(Math.sin(delta) * Math.cos(s), Math.sin(s)), rr = r * (90 - el) / 90;
    return { x: cx + rr * Math.sin(az), y: cy - rr * Math.cos(az), el: el, g: g };
  }
  if (delta < lamH && p > 0) {
    const sH = Math.acos(clamp(Math.cos(lamH) / Math.cos(delta), -1, 1)), N = 80, nEnd = Math.round(N * clamp(p));
    for (let n = 0; n < nEnd; n++) {
      const a = at(sH * (n / 40 - 1)), b = at(sH * ((n + 1) / 40 - 1));
      line(a.x, a.y, b.x, b.y, (a.el + b.el) / 2 >= maskDeg ? C.c : C.d, w || 3);
    }
  }
  return at;
}

/* ------------------------------------------------------------------ strips and plots */
function lapBar(x, y, w, parts, o) {     // parts: [{f0, f1, col, label}] as fractions of the lap; o: {h, a, total (label under the end)}
  o = o || {};
  const h = o.h || 24;
  grp(o.a === undefined ? 1 : o.a, () => {
    ctx.save(); rrect(x, y - h / 2, w, h, 6); ctx.fillStyle = hx(C.panel3, 'ee'); ctx.fill(); ctx.clip();
    parts.forEach((q) => { if (q.f1 > q.f0) { ctx.fillStyle = q.col; ctx.fillRect(x + q.f0 * w, y - h / 2, (q.f1 - q.f0) * w, h); } });
    ctx.restore();
    ctx.save(); rrect(x, y - h / 2, w, h, 6); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    parts.forEach((q) => { if (q.label && q.f1 > q.f0) text(T(q.label), x + (q.f0 + q.f1) / 2 * w, y + h / 2 + 18, q.col, F.UI(18, 700)); });
    if (o.total) text(T(o.total), x + w / 2, y - h / 2 - 16, C.ink2, F.UI(18, 700));
  });
}
function dayStrip(x, y, w, h, passes, o) {    // passes: [{t0, t1}] seconds from 0:00; o: {n (ticks shown), col, a, hours, minW, lit: [0..1 per tick], q (question marks), bg}
  o = o || {};
  const X = (s) => x + s / 86400 * w;
  grp(o.a === undefined ? 1 : o.a, () => {
    ctx.save(); rrect(x, y, w, h, 5); ctx.fillStyle = o.bg || hx(C.panel3, 'cc'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    if (o.hours !== false) [0, 6, 12, 18, 24].forEach((v) => {
      const xx = X(v * 3600); line(xx, y + h, xx, y + h + 6, C.muted, 1.2);
      text(String(v), xx, y + h + 18, C.muted, F.SN(14));
    });
    const n = o.n === undefined ? passes.length : o.n;
    passes.forEach((p, i) => {
      if (i >= n) return;
      const lit = o.lit ? clamp(o.lit[i] === undefined ? 1 : o.lit[i]) : 1;
      const bw = Math.max(o.minW || 5, X(p.t1) - X(p.t0));
      ctx.fillStyle = mix(C.muted, o.col || C.c, lit); ctx.fillRect((X(p.t0) + X(p.t1)) / 2 - bw / 2, y + 3, bw, h - 6);
    });
    if (o.q) o.q.forEach((s) => text('?', X(s), y + h / 2 + 1, C.star, F.UI(h * 0.8, 800)));
  });
  return { X: X, y: y, h: h };
}
function brace(x0, x1, y, label, col, down, a) {    // a curly brace over the span (opening down) or under it (down = true: opening up)
  const s = down ? -1 : 1, m = (x0 + x1) / 2, d = 9 * s;
  grp(a === undefined ? 1 : a, () => {
    ctx.save(); ctx.strokeStyle = col || C.text; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath();
    ctx.moveTo(x0, y); ctx.quadraticCurveTo(x0, y - d, x0 + 8, y - d); ctx.lineTo(m - 8, y - d); ctx.quadraticCurveTo(m, y - d, m, y - 2 * d);
    ctx.quadraticCurveTo(m, y - d, m + 8, y - d); ctx.lineTo(x1 - 8, y - d); ctx.quadraticCurveTo(x1, y - d, x1, y); ctx.stroke(); ctx.restore();
    if (label) text(T(label), m, y - 2 * d - 15 * s, col || C.text, F.UI(19, 700));
  });
}
function vbrace(x, y0, y1, label, col, side, a) {   // a vertical curly brace at x over y0..y1; its tip and label on the side 'left' (default) or 'right'
  const s = side === 'right' ? 1 : -1, m = (y0 + y1) / 2, d = 9 * s;
  grp(a === undefined ? 1 : a, () => {
    ctx.save(); ctx.strokeStyle = col || C.text; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath();
    ctx.moveTo(x, y0); ctx.quadraticCurveTo(x + d, y0, x + d, y0 + 8); ctx.lineTo(x + d, m - 8); ctx.quadraticCurveTo(x + d, m, x + 2 * d, m);
    ctx.quadraticCurveTo(x + d, m, x + d, m + 8); ctx.lineTo(x + d, y1 - 8); ctx.quadraticCurveTo(x + d, y1, x, y1); ctx.stroke(); ctx.restore();
    if (label) text(T(label), x + 2 * d + 10 * s, m + 1, col || C.text, F.SN(30), s > 0 ? 'left' : 'right');
  });
}
function plotFrame(x, y, w, h, o) {      // o: {x0, x1, y0, y1, xl, yl, xt: [ticks], yt: [ticks], fmtX, fmtY, a}
  const X = (v) => x + (v - o.x0) / (o.x1 - o.x0) * w, Y = (v) => y + h - (v - o.y0) / (o.y1 - o.y0) * h;
  grp(o.a === undefined ? 1 : o.a, () => {
    line(x, y + h, x + w, y + h, C.ink2, 1.5); line(x, y, x, y + h, C.ink2, 1.5);
    (o.xt || []).forEach((v) => { line(X(v), y + h, X(v), y + h + 5, C.ink2, 1.2); text(o.fmtX ? o.fmtX(v) : String(v), X(v), y + h + 17, C.muted, F.SN(13)); });
    (o.yt || []).forEach((v) => { line(x - 5, Y(v), x, Y(v), C.ink2, 1.2); line(x, Y(v), x + w, Y(v), 'rgba(255,255,255,0.06)', 1); text(o.fmtY ? o.fmtY(v) : String(v), x - 9, Y(v), C.muted, F.SN(13), 'right'); });
    if (o.xl) text(T(o.xl), x + w / 2, y + h + 40, C.ink2, F.UI(17, 700));
    if (o.yl) text(T(o.yl), x, y - 18, C.ink2, F.UI(17, 700), 'left');
  });
  return { X: X, Y: Y };
}
function curve(pts, p, col, w, dash) {   // a polyline through screen points [x, y], drawn to the fraction p of its points
  if (p <= 0 || pts.length < 2) return;
  const n = (pts.length - 1) * clamp(p), k = Math.floor(n), f = n - k;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i <= k; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  if (k < pts.length - 1) ctx.lineTo(mixN(pts[k][0], pts[k + 1][0], f), mixN(pts[k][1], pts[k + 1][1], f));
  ctx.stroke(); ctx.restore();
}
function driftPlot(x, y, w, h, inc, p, o) {     // the 60-day plot (sims/topic-05.js, t5-periods): day 0..60 left to right, hour 0..24 up
  o = o || {};
  const m = lightDays(inc), X = (d) => x + d / LIGHT_DAYS * w, Y = (hr) => y + h - hr / 24 * h;
  grp(o.a === undefined ? 1 : o.a, () => {
    ctx.fillStyle = rgba(C.e, 0.16); ctx.fillRect(x, Y(DAY_START), w, Y(0) - Y(DAY_START)); ctx.fillRect(x, Y(24), w, Y(DAY_END) - Y(24));
    ctx.fillStyle = rgba(C.b, 0.07); ctx.fillRect(x, Y(DAY_END), w, Y(DAY_START) - Y(DAY_END));
    ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); ctx.restore();
    [0, 6, 12, 18, 24].forEach((v) => text(String(v).padStart(2, '0') + ':00', x - 10, Y(v), C.muted, F.SN(13), 'right'));
    [0, 10, 20, 30, 40, 50, 60].forEach((d) => text(String(d), X(d), y + h + 16, C.muted, F.SN(13)));
    const dEnd = LIGHT_DAYS * clamp(p === undefined ? 1 : p);
    m.pts.forEach((q) => { if (q.d <= dEnd) dot(X(q.d), Y(q.lt), o.r || 2.6, q.lit ? C.b : C.e); });
  });
  return { X: X, Y: Y, m: m };
}
function seriesRow(x, y, w, inc, p, o) {        // the periods of each series (two rows, northbound on top), as in t5-periods
  o = o || {};
  const m = lightDays(inc), X = (d) => x + d / LIGHT_DAYS * w, rh = o.rh || 12, dEnd = LIGHT_DAYS * clamp(p === undefined ? 1 : p);
  ['north', 'south'].forEach((dir, row) => {
    const ss = m.series.filter((s) => s[dir]);
    for (let n = 0; n < ss.length; n++) {
      if (ss[n].d0 > dEnd) break;
      const x0 = X(ss[n].d0), x1 = Math.min(X(n + 1 < ss.length ? ss[n + 1].d0 : LIGHT_DAYS), X(ss[n].d0 + 1.1), X(dEnd));
      ctx.fillStyle = (o.only && o.only !== ss[n].kind) ? 'rgba(255,255,255,0.06)' : kindColor(ss[n].kind);
      ctx.fillRect(x0 + 0.5, y + row * (rh + 2), Math.max(1, x1 - x0 - 1), rh);
    }
  });
  return { X: X, m: m };
}

/* ------------------------------------------------------------------ light and shadow */
function sunGlow(a, y) {             // the Sun at the left edge of the frame
  y = y === undefined ? 320 : y;
  grp(a === undefined ? 1 : a, () => {
    const g = ctx.createRadialGradient(-30, y, 0, -30, y, 260); g.addColorStop(0, rgba(C.starHot, 0.95)); g.addColorStop(0.25, rgba(C.star, 0.55)); g.addColorStop(1, rgba(C.star, 0));
    ctx.fillStyle = g; ctx.fillRect(0, y - 260, 260, 520);
  });
}
function sunRays(x0, x1, ys, a) { grp(a === undefined ? 1 : a, () => ys.forEach((y) => line(x0, y, x1, y, rgba(C.starHot, 0.35), 1.2, [2, 6]))); }
function shadowBand(cx, cy, R, x1, a) {
  grp(a === undefined ? 1 : a, () => {
    ctx.fillStyle = rgba(C.e, 0.25); ctx.fillRect(cx, cy - R, x1 - cx, 2 * R);
    line(cx, cy - R, x1, cy - R, rgba(C.e, 0.7), 1.4, [6, 5]); line(cx, cy + R, x1, cy + R, rgba(C.e, 0.7), 1.4, [6, 5]);
  });
}
function betaView(cx, cy, Rk, rk, beta, th, a) {      // t5-beta: the orbit as the Sun sees it; th = the satellite's angle (rad)
  const b = beta * D2R, sb = Math.sin(b), cb = Math.cos(b), q = Rk / rk, N = 240;
  function P(u) { const Xx = Math.cos(u), s = Math.sin(u), Y = s * sb, far = s * cb < -1e-9; return { x: cx + rk * Xx, y: cy - rk * Y, far: far, hid: far && Xx * Xx + Y * Y < q * q }; }
  function part(kind, color, width, dash) {
    let pen = false;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
    ctx.beginPath();
    for (let n = 0; n < N; n++) {
      const m = P((n + 0.5) / N * 2 * Math.PI);
      if ((m.hid ? 1 : m.far ? 0 : 2) !== kind) { pen = false; continue; }
      if (!pen) { const p = P(n / N * 2 * Math.PI); ctx.moveTo(p.x, p.y); pen = true; }
      const p = P((n + 1) / N * 2 * Math.PI); ctx.lineTo(p.x, p.y);
    }
    ctx.stroke(); ctx.restore();
  }
  grp(a === undefined ? 1 : a, () => {
    part(0, hx(C.b, '99'), 2.5); earth(cx, cy, Rk); part(1, C.e, 4, [3, 6]); part(2, C.b, 4);
    if (th !== undefined) { const p = P(th); grp(p.hid ? 0.4 : 1, () => sat(p.x, p.y, 1)); }
  });
  return P;
}
function poleView(cx, cy, R, o) {     // the Earth from above the north pole, Sun on the left; local hour h sits at canvas angle -h·15°
  o = o || {};
  const spin = o.spin || 0, P = (hr, rr) => { const a = -(hr * 15 + spin) * D2R; return [cx + (rr === undefined ? R : rr) * Math.cos(a), cy + (rr === undefined ? R : rr) * Math.sin(a)]; };
  earth(cx, cy, R);
  if (o.marks !== false) for (let k = 0; k < 12; k++) { const q1 = P(k * 2, R * 0.25), q2 = P(k * 2, R - 3); line(q1[0], q1[1], q2[0], q2[1], 'rgba(255,255,255,0.10)', 1); }
  const n = o.night === undefined ? 1 : o.night;
  if (n > 0) { ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2, Math.PI / 2); ctx.closePath(); ctx.fillStyle = 'rgba(5,7,18,' + (0.6 * n).toFixed(3) + ')'; ctx.fill(); ctx.restore(); }
  dot(cx, cy, 3, C.ink2);
  return { P: P };
}

/* ------------------------------------------------------------------ props */
function dish(x, y, s, ang, col) {    // a ground-station dish standing at (x, y); ang = canvas angle of where it looks (default up)
  s = s || 1; ang = ang === undefined ? -Math.PI / 2 : ang; col = col || C.c;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.fillStyle = C.panel3; ctx.strokeStyle = col; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(-5, -18); ctx.lineTo(5, -18); ctx.lineTo(13, 0); ctx.closePath(); ctx.fill(); ctx.stroke();   // the pedestal
  ctx.translate(0, -20); ctx.rotate(ang);                    // from here +x is the boresight
  ctx.beginPath(); ctx.moveTo(2, -24); ctx.quadraticCurveTo(-14, 0, 2, 24); ctx.quadraticCurveTo(-4, 0, 2, -24); ctx.closePath();
  ctx.fillStyle = hx(col, '66'); ctx.fill(); ctx.stroke();                                          // the bowl, seen from the side
  ctx.beginPath(); ctx.moveTo(2, -22); ctx.lineTo(18, 0); ctx.lineTo(2, 22); ctx.lineWidth = 1.3; ctx.stroke();   // the feed struts
  dot(18, 0, 3, col); dot(-4, 0, 3.2, col);
  ctx.restore();
}
function packet(x, y, col, s) {
  s = s || 1;
  const g = ctx.createRadialGradient(x, y, 0, x, y, 16 * s); g.addColorStop(0, rgba(col, 0.55)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 16 * s, 0, 2 * Math.PI); ctx.fill();
  ctx.save(); rrect(x - 7 * s, y - 7 * s, 14 * s, 14 * s, 3 * s); ctx.fillStyle = col; ctx.fill(); ctx.restore();
}
function coneOfView(x, y, xa, ya, xb, yb, col, a) {
  grp(a === undefined ? 1 : a, () => { tri([x, y], [xa, ya], [xb, yb], rgba(col || C.b, 0.18), null); line(x, y, xa, ya, rgba(col || C.b, 0.8), 1.5); line(x, y, xb, yb, rgba(col || C.b, 0.8), 1.5); });
}
function cameraFrame(x, y, s, a, flash) {
  s = s || 1;
  grp(a === undefined ? 1 : a, () => {
    if (flash > 0) { const g = ctx.createRadialGradient(x, y, 0, x, y, 40 * s); g.addColorStop(0, rgba(C.starHot, 0.8 * flash)); g.addColorStop(1, rgba(C.starHot, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 40 * s, 0, 2 * Math.PI); ctx.fill(); }
    const d = 18 * s, l = 8 * s;
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => { ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + sx * d, y + sy * (d - l)); ctx.lineTo(x + sx * d, y + sy * d); ctx.lineTo(x + sx * (d - l), y + sy * d); ctx.stroke(); ctx.restore(); });
  });
}
function targetMark(x, y, s, col) { s = s || 1; col = col || C.b; circle(x, y, 12 * s, col, 2); circle(x, y, 6 * s, col, 2); dot(x, y, 2.2 * s, col); }
function turntable(cx, cy, r, ang) {     // a record from above; ang = its turn (rad, canvas sense)
  dot(cx, cy, r, '#0c1222'); circle(cx, cy, r, hx(C.ink2, '88'), 1.6);
  for (let k = 1; k <= 7; k++) circle(cx, cy, r * (0.38 + k * 0.085), 'rgba(255,255,255,0.05)', 1);
  dot(cx, cy, r * 0.3, hx(C.b, '55')); circle(cx, cy, r * 0.3, hx(C.b, '99'), 1.2);
  const q = [cx + r * 0.2 * Math.cos(ang), cy + r * 0.2 * Math.sin(ang)]; dot(q[0], q[1], 4, C.text);
  dot(cx, cy, 4, C.ink2);
}
function pen(x, y, ang, s) {             // a pen whose tip is at (x, y), pointing along ang (canvas angle)
  s = s || 1;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.fillStyle = C.star; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-12, -5); ctx.lineTo(-12, 5); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.text; rrect(-62, -6, 50, 12, 3); ctx.fill(); ctx.fillStyle = C.a; ctx.fillRect(-48, -6, 6, 12);
  ctx.restore();
}
function clockFace(x, y, r, f, col) {    // f = the hand's fraction of a turn (0 = up)
  dot(x, y, r, hx(C.panel, 'ee')); circle(x, y, r, col || C.ink2, 2);
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; line(x + Math.sin(a) * r * 0.78, y - Math.cos(a) * r * 0.78, x + Math.sin(a) * r * 0.9, y - Math.cos(a) * r * 0.9, C.muted, 1.4); }
  const a = 2 * Math.PI * f; line(x, y, x + Math.sin(a) * r * 0.72, y - Math.cos(a) * r * 0.72, col || C.text, 3); dot(x, y, 3, col || C.text);
}
function clockChip(label, x, y, col, anchor) {   // a pill with a small clock and a label; anchor as chip(); the clock is on the label's reading start
  label = T(label);
  const f = F.SN(24), tw = measure(label, f), w = tw + 62, h = 44, x0 = anchor === 'right' ? x - w : anchor === 'left' ? x : x - w / 2;
  ctx.save(); rrect(x0, y - h / 2, w, h, 999); ctx.fillStyle = hx(C.panel, 'e6'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  const cxk = HEB.test(label) ? x0 + w - 24 : x0 + 24;
  circle(cxk, y, 11, col || C.star, 2); line(cxk, y, cxk, y - 7, col || C.star, 2); line(cxk, y, cxk + 5, y + 2, col || C.star, 2);
  text(label, HEB.test(label) ? x0 + (w - 30) / 2 : x0 + 30 + (w - 30) / 2 - 2, y + 1, col || C.text, f);
  return { x: x0, w: w };
}
function battery(x, y, level, s) {
  s = s || 1; const w = 30 * s, h = 54 * s, col = level < 0.25 ? C.d : level < 0.5 ? C.star : C.ok;
  ctx.save(); rrect(x - w / 2, y - h / 2, w, h, 5 * s); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  ctx.fillStyle = C.ink2; ctx.fillRect(x - 6 * s, y - h / 2 - 5 * s, 12 * s, 5 * s);
  const fh = (h - 8 * s) * clamp(level); ctx.fillStyle = col; ctx.fillRect(x - w / 2 + 4 * s, y + h / 2 - 4 * s - fh, w - 8 * s, fh);
}
function thermo(x, y, level, s) {
  s = s || 1; const h = 54 * s, col = mix(C.a, C.b, clamp(level));
  ctx.save(); rrect(x - 6 * s, y - h / 2, 12 * s, h, 6 * s); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  circle(x, y + h / 2 + 4 * s, 9 * s, C.ink2, 2); dot(x, y + h / 2 + 4 * s, 6.5 * s, col);
  const fh = (h - 6 * s) * clamp(level); ctx.fillStyle = col; ctx.fillRect(x - 3 * s, y + h / 2 - fh, 6 * s, fh);
}
function lamp(x, y, on, label) {         // on: 0..1
  if (on > 0) { const g = ctx.createRadialGradient(x, y, 0, x, y, 34); g.addColorStop(0, rgba(C.starHot, 0.7 * on)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 34, 0, 2 * Math.PI); ctx.fill(); }
  dot(x, y, 13, mix(C.panel3, C.starHot, on)); circle(x, y, 13, C.ink2, 2);
  ctx.fillStyle = C.ink2; ctx.fillRect(x - 6, y + 13, 12, 8);
  if (label) text(T(label), x, y + 40, mix(C.muted, C.text, on), F.UI(18, 700));
}
function memoryIcon(x, y, level) {       // a memory chip that fills up
  ctx.save(); rrect(x - 22, y - 16, 44, 32, 4); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  for (let k = 0; k < 5; k++) { line(x - 16 + k * 8, y - 16, x - 16 + k * 8, y - 22, C.ink2, 2); line(x - 16 + k * 8, y + 16, x - 16 + k * 8, y + 22, C.ink2, 2); }
  ctx.fillStyle = C.b; ctx.fillRect(x - 17, y - 11, 34 * clamp(level), 22);
}
function signalBars(x, y, n, s) {         // five bars, n of them lit (n may be fractional); (x, y) = bottom left
  s = s || 1;
  for (let k = 0; k < 5; k++) { const h = (8 + k * 7) * s, lit = clamp(n - k); ctx.fillStyle = mix(C.panel3, C.c, lit); ctx.fillRect(x + k * 11 * s, y - h, 8 * s, h); }
}
function lockIcon(x, y, s, col) {
  s = s || 1; col = col || C.star;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.6 * s; ctx.beginPath(); ctx.arc(x, y - 6 * s, 7 * s, Math.PI, 0); ctx.lineTo(x + 7 * s, y); ctx.moveTo(x - 7 * s, y - 6 * s); ctx.lineTo(x - 7 * s, y); ctx.stroke(); ctx.restore();
  ctx.save(); rrect(x - 11 * s, y - 1 * s, 22 * s, 17 * s, 3 * s); ctx.fillStyle = col; ctx.fill(); ctx.restore(); dot(x, y + 7 * s, 2.4 * s, C.sky);
}
function stateChip(label, x, y, kind, col) {   // a pill with a pause (two bars) or play (triangle) icon at its reading start, centred on (x, y)
  label = T(label);
  const f = F.UI(22, 700), w = measure(label, f) + 72, h = 46, x0 = x - w / 2;
  col = col || C.star;
  ctx.save(); rrect(x0, y - h / 2, w, h, 999); ctx.fillStyle = hx(C.panel, 'e6'); ctx.fill(); ctx.strokeStyle = hx(col, '88'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  const ix = HE ? x0 + w - 28 : x0 + 28;
  if (kind === 'play') tri([ix - 7, y - 10], [ix - 7, y + 10], [ix + 10, y], col, null);
  else { ctx.fillStyle = col; ctx.fillRect(ix - 8, y - 10, 6, 20); ctx.fillRect(ix + 2, y - 10, 6, 20); }
  text(label, HE ? x0 + (w - 44) / 2 + 4 : x0 + 44 + (w - 44) / 2 - 4, y + 1, C.text, f);
}
function qmark(x, y, size, col) { text('?', x, y, col || C.star, F.DISP(size || 120)); }
function brightStar(x, y, r, a) {
  grp(a === undefined ? 1 : a, () => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 4); g.addColorStop(0, rgba(C.starHot, 0.7)); g.addColorStop(1, rgba(C.starHot, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 4, 0, 2 * Math.PI); ctx.fill();
    star5(x, y, r * 1.6, C.starHot);
  });
}

/* ------------------------------------------------------------------ cards */
function topicTitleFit(t, t0, t1, kick, title, sub) {
  const tt = T(title), ss = T(sub), tw = measure(tt, F.DISP(108)), sl = fitLines(ss, F.UI(30, 600), 1100);
  if (tw <= 1120 && sl.length === 1) { topicTitle(t, t0, t1, kick, title, sub); return; }
  const tf = Math.min(108, Math.floor(108 * 1120 / tw));
  grp(window01(t, t0, t1, 0.7, 0.5), () => {
    kicker(T(kick), 640, 232, C.a);
    text(tt, 640, 316, C.text, F.DISP(tf));
    const p = smooth(t, t0 + 0.5, 1.3), x0 = X(452), x1 = X(828);
    if (p > 0) arrow(x0, 386, x0 + (x1 - x0) * p, 386, C.star, 3);
    sl.forEach((q, i) => text(q, 640, 446 + 40 * i, C.ink2, F.UI(30, 600)));
  });
}

/* ------------------------------------------------------------------ lists and windows */
// o: {x: number column (screen x), tx: start of the text (screen x, the text runs in reading order from it), ys: [y], items: [{text, icon(x, y)}],
//     ix: icon centre x, appear: [t] (row shown), state(i): 0 waiting, 1 on, 2 done, size (text px), r (number circle)}
function stepList(t, o) {
  const size = o.size || 26, rr = o.r || 22;
  o.items.forEach((it, i) => {
    const y = o.ys[i], ap = o.appear ? fade(t, o.appear[i], 0.4) : 1; if (ap <= 0) return;
    const st = o.state ? o.state(i) : 1, on = st === 1, done = st === 2;
    grp(ap, () => {
      const nc = on ? C.star : done ? C.ok : C.muted;
      circle(o.x, y, rr, nc, 2); text(String(i + 1), o.x, y + 1, nc, F.SN(Math.round(rr * 1.05)));
      if (it.text) grp(it.textA === undefined ? 1 : it.textA, () => text(T(it.text), o.tx, y + 1, on ? C.text : done ? C.ink2 : C.muted, F.UI(size, on ? 700 : 600), AL('left')));
      if (done && o.checks !== false) checkMark(o.x + (HE ? -rr - 16 : rr + 16), y - rr + 2, 0.8, C.ok);
      if (it.icon) it.icon(o.ix, y);
    });
  });
}
function softwareWindow(x, y, w, h, title, a) {
  grp(a === undefined ? 1 : a, () => {
    card(x, y, w, h, C.hair2, 'f2');
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, 44, [16, 16, 0, 0]); ctx.fillStyle = hx(C.panel3, 'ff'); ctx.fill(); ctx.restore();
    [0, 1, 2].forEach((k) => dot(HE ? x + 24 + k * 20 : x + w - 24 - k * 20, y + 22, 5.5, [C.d, C.star, C.ok][k]));
    if (title) text(T(title), HE ? x + w - 24 : x + 24, y + 23, C.text, F.UI(20, 700), HE ? 'right' : 'left');
  });
}
// cols: [{label, w}] in reading order; rows: [[cell, ...]]; p: rows printed (0..1); o: {rh, hl: (i) => colour or null, size}
function passTable(x, y, cols, rows, p, o) {
  o = o || {};
  const rh = o.rh || 40, size = o.size || 20, tw = cols.reduce((s, c) => s + c.w, 0), n = rows.length * clamp(p), out = [];
  const cx = (j) => { let s = 0; for (let k = 0; k < j; k++) s += cols[k].w; return HE ? x + tw - s - cols[j].w / 2 : x + s + cols[j].w / 2; };
  cols.forEach((c, j) => text(T(c.label), cx(j), y + rh / 2, C.muted, F.UI(18, 700)));
  line(x, y + rh, x + tw, y + rh, C.hair2, 1);
  rows.forEach((r, i) => {
    const a = clamp(n - i); if (a <= 0) return;
    const yy = y + rh * (i + 1);
    grp(a, () => {
      const hl = o.hl ? o.hl(i) : null;
      if (hl) { ctx.save(); ctx.fillStyle = rgba(hl, 0.14); ctx.fillRect(x, yy + 2, tw, rh - 4); ctx.restore(); }
      r.forEach((s, j) => text(T(s), cx(j), yy + rh / 2 + 1, C.text, F.SN(size)));
    });
    out.push({ x: x, y: yy, w: tw, h: rh });
  });
  return out;
}
