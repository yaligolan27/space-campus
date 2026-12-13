/* Apollo chapter 3, topic 3 summary video, "The footprint and the elevation angle" (2026-12-09): the scenes, in English and
   Hebrew. Narration rows and cue words: tools/video/ch03_t3_script.py; storyboard: courses/apollo/chapters/
   03-ground-track-and-passes/videos/plan.md, section 5.4 (English terms: section 8.3). Timeline: courses/apollo/chapters/
   03-ground-track-and-passes/videos/t3/timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js, the chapter library sims/00-shared.js and ch03_kit.js.
   Scenes: S title · A the satellite's horizon: the top of the Earth to scale (seven lines of sight, the two tangents, the
   footprint, its radius of 2,252 km), a small globe with the cap, the regional map (Tel Aviv, Rome on the rim, Madrid beyond,
   poster a4), the whole Earth to scale (420 km is 6.6% of the radius; the satellite climbs to GPS and geostationary height,
   the cap grows to 38% and 42%, never half) · B the elevation angle: the observer close-up (the angle, 0° and 90°, not the
   height; 23° at 800 km and 10° at 1,390 km with a plot; the slant range from 420 to 2,351 km; the signal 31 times weaker) ·
   C minimum elevation: hills, air and range near the horizon, the pink band, then the view from above the station (the
   circle shrinks from 2,252 to 1,761 and 1,390 km, 38% of the area) · D the station's coverage circle: the satellite's cap and
   the station's circle side by side (sees and is seen; contact inside the circle), then globe and flat map (the circle
   stretches with latitude: 3 times as wide at 68°, a band at 78°) · E three things to take away, the next topic.
   Globes, maps, the limb view and the top view are diagrams (not mirrored: east is to the right). The observer close-up of
   B and C stands beside the reading column, so in English it moves to the right (positions only); the top view of C and the
   two panels of D are laid out in reading order with X() / RX(); globe-and-map keeps the chapter's order (globe left).
   Cards, chips and readouts use X() / RX() / AL(). */
'use strict';
Object.assign(DICT, {
  'CHAPTER 3 · TOPIC 3 · SUMMARY': 'פרק 3 · נושא 3 · סיכום', 'The footprint and the elevation angle': 'תחום הכיסוי וזווית ההגבהה',
  'How far does the satellite see, and from where can you see it?': 'כמה רחוק הלוויין רואה, ומאיפה רואים אותו?',
  'to scale': 'בקנה מידה',
  // A
  'the horizon of the satellite': 'האופק של הלוויין', 'footprint': 'תחום הכיסוי', "3% of the Earth's surface": '3% מפני כדור הארץ',
  'beyond the horizon': 'מעבר לאופק', "Earth's radius": 'רדיוס כדור הארץ', 'height': 'גובה',
  'geostationary · 42%': 'גאוסטציונרי · 42%', 'to infinity': 'עד אינסוף',
  // B
  'elevation angle': 'זווית ההגבהה', 'zenith': 'זניט', 'satellite height: 420 km': 'גובה הלוויין: 420 ק״מ',
  'ground distance (km)': 'מרחק על הקרקע (ק״מ)', 'slant range': 'טווח', '5.6 times': 'פי 5.6', '31 times weaker': 'חלש פי 31',
  // C
  'a lot of atmosphere': 'הרבה אטמוספרה', 'long range': 'טווח ארוך',
  'minimum elevation angle: 5° to 10°': 'זווית הגבהה מינימלית: ' + ltr('5°') + ' עד ' + ltr('10°'),
  'minimum elevation 5°': 'הגבהה מינימלית ' + ltr('5°'), 'minimum elevation 10°': 'הגבהה מינימלית ' + ltr('10°'), '38% of the area': '38% מהשטח',
  // D
  'sees ⇄ is seen': 'רואה ⇄ נראה', 'coverage circle': 'תחום התקשורת', 'contact': 'יש קשר',
  'always a circle': 'תמיד עיגול', 'stretches sideways': 'נמתח לרוחב', 'width': 'רוחב', 'width ≈ 3 × height': 'רוחב ≈ 3 × גובה',
  'North Pole': 'הקוטב הצפוני',
  // E
  'a satellite sees a cap': 'הלוויין רואה כיפה', "from 420 km: 3% of the Earth's surface": 'מגובה 420 ק״מ: 3% מפני כדור הארץ',
  'elevation angle: 0° on the horizon, 90° at the zenith': 'זווית ההגבהה: ' + ltr('0°') + ' באופק, ' + ltr('90°') + ' בזניט', 'it drops fast with distance': 'יורדת מהר עם המרחק',
  'above a minimum elevation (5° to 10°)': 'מעל הגבהה מינימלית (' + ltr('5°') + ' עד ' + ltr('10°') + ')', 'what is left: the coverage circle': 'מה שנשאר: תחום התקשורת',
  'Pass, silence and imaging pass': 'חליפה, דממה ויעף'
});
const km = (v) => G3.fmt(Math.round(v)) + (HE ? ' ק״מ' : ' km');
const latLbl = (v) => HE ? 'קו רוחב ' + ltr(Math.round(v) + '°') : 'latitude ' + Math.round(v) + '°';
function win(t, t0, t1, fn, fi, fo) { if (t < t0 || t > t1) return; grp(window01(t, t0, t1, fi === undefined ? 0.5 : fi, fo === undefined ? 0.5 : fo), () => fn(t)); }
function arcStroke(cx, cy, r, a0, a1, col, w, dash) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); ctx.stroke(); ctx.restore();
}
function arcDim(cx, cy, r, a0, a1, p, col) {           // a dimension along an arc (canvas angles, a1 > a0), heads at both ends, drawn to p
  if (p <= 0) return;
  const a = a0 + (a1 - a0) * p;
  arcStroke(cx, cy, r, a0, a, col, 1.5);
  G3.head(ctx, cx + r * Math.cos(a), cy + r * Math.sin(a), a + Math.PI / 2, col, 9);
  G3.head(ctx, cx + r * Math.cos(a0), cy + r * Math.sin(a0), a0 - Math.PI / 2, col, 9);
}
function capOn(G, lat, lon, lam, col, fa, w) {         // a cap on a globe: all points within lam (rad) of (lat, lon), filled and rimmed
  if (lam <= 0.001) return;
  const pts = G3.capPts(lat, lon, lam, 4);
  if (fa > 0) {
    ctx.save(); ctx.beginPath(); ctx.arc(G.cx, G.cy, G.R, 0, 2 * Math.PI); ctx.clip();
    ctx.beginPath(); pts.forEach((q, i) => { const P = G.P(q[0], q[1], 1); if (i) ctx.lineTo(P.x, P.y); else ctx.moveTo(P.x, P.y); });
    ctx.closePath(); ctx.fillStyle = rgba(col, fa); ctx.fill(); ctx.restore();
  }
  G.path(pts, col, w || 2);
}
function bars5(x, y, n, s) {                           // five signal bars, lit to n (fractions light part of a bar from its foot); (x, y) = bottom left
  s = s || 1;
  for (let k = 0; k < 5; k++) {
    const h = (8 + k * 7) * s, f = clamp(n - k);
    ctx.fillStyle = C.panel3; ctx.fillRect(x + k * 11 * s, y - h, 8 * s, h);
    if (f > 0) { ctx.fillStyle = C.c; ctx.fillRect(x + k * 11 * s, y - h * f, 8 * s, h * f); }
  }
}
const elevAt = (dkm) => G3.elev(420, Math.min(dkm, 2252) / RE);     // elevation (deg) at a ground distance from the sub-satellite point
const rangeAt = (e) => G3.range(420, G3.lam(420, e));                // slant range (km) at an elevation (deg)
function elevPlot(x, y, w, h, a) {
  return plotFrame(x, y, w, h, { x0: 0, x1: 2500, y0: 0, y1: 90, xt: [0, 1000, 2000], yt: [0, 30, 60, 90], fmtX: (v) => G3.fmt(v),
    fmtY: (v) => v + '°', xl: 'ground distance (km)', yl: 'elevation angle', a: a });
}
function elevPts(P, d0, d1) { const p = []; for (let d = d0; d < d1; d += 25) p.push([P.X(d), P.Y(elevAt(d))]); p.push([P.X(d1), P.Y(elevAt(d1))]); return p; }

/* ------------------------------------------------------------------ S: title */
function sceneS(t) {
  topicTitleFit(t, 0.3, S('a1') - 0.1, 'CHAPTER 3 · TOPIC 3 · SUMMARY', 'The footprint and the elevation angle', 'How far does the satellite see, and from where can you see it?');
  // under the question: a satellite over a piece of the Earth, its two lines to the horizon and the cap between them
  grp(window01(t, S('s1') + 0.8, S('a1') - 0.1, 0.6, 0.5), () => {
    const cx = 640, Rr = 400, cy = 540 + Rr, sy = 496, lam = Math.acos(Rr / (cy - sy));
    const L = [cx - Rr * Math.sin(lam), cy - Rr * Math.cos(lam)], Q = [cx + Rr * Math.sin(lam), cy - Rr * Math.cos(lam)];
    arcStroke(cx, cy, Rr, -Math.PI / 2 - lam - 0.22, -Math.PI / 2 + lam + 0.22, hx(C.a, '99'), 2);
    const p = smooth(t, S('s1') + 1.3, 1.1), q = smooth(t, S('s1') + 2.6, 1.0);
    if (q > 0) arcStroke(cx, cy, Rr, -Math.PI / 2 - lam * q, -Math.PI / 2 + lam * q, C.you, 5);
    partLine(cx, sy, L[0], L[1], p, C.b, 2); partLine(cx, sy, Q[0], Q[1], p, C.b, 2);
    sat(cx, sy, 1);
  });
}

/* ------------------------------------------------------------------ A1: the top of the Earth to scale */
const LV = { cx: 640, top: 242, R: 1400 };            // Earth radius 1,400 px: 420 km ≈ 92 px, the horizon points ≈ 485 px left and right
const SG = { x: 160, y: 150, r: 80 };                 // the small globe (x: English; X() on screen)
function sceneA(t) {
  const V = limbView(LV.cx, LV.top, LV.R), a1 = S('a1'), a2 = S('a2'), a3 = S('a3');
  const SP = V.P(0, 420), sx = SP[0], sy = SP[1], tn = V.tan(420), lam = tn[2], up = -Math.PI / 2;
  const k0 = cue('a1', 0), k1 = cue('a1', 1), k2 = cue('a1', 2), f0 = cue('a2', 0), f1 = cue('a2', 1), r0 = cue('a3', 0), r1 = cue('a3', 1);
  // the Earth rises into the frame, then the satellite on its orbit
  const rise = smooth(t, a1 - 0.3, 1.3);
  ctx.save(); ctx.translate(0, 160 * (1 - rise)); V.draw(); ctx.restore();
  const aS = fade(t, a1 + 0.8, 0.5);
  grp(aS, () => arcStroke(V.cx, V.cy, V.R + 420 * V.k, up - 0.42, up + 0.42, rgba(C.you, 0.35), 1.5, [6, 6]));
  // a2 [footprint]: the soft gold fill between the two tangents and the ground
  if (t > f0 - 0.1) grp(fade(t, f0 - 0.1, 0.5), () => {
    ctx.save(); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(tn[0][0], tn[0][1]); ctx.arc(V.cx, V.cy, V.R, up - lam, up + lam); ctx.closePath();
    ctx.fillStyle = rgba(C.you, 0.22); ctx.fill(); ctx.restore();
  });
  // a1 [lines]: seven lines of sight, from the middle outwards; [touch]: the outer two are tangent to the ground
  for (let i = -3; i <= 3; i++) {
    const P = V.P(lam * RE * i / 3, 0), d = Math.abs(i), p = smooth(t, k0 - 0.1 + 0.28 * d, 0.5);
    if (p <= 0) continue;
    if (d === 3) { const o = fade(t, k1 - 0.1, 0.4); partLine(sx, sy, P[0], P[1], p, mix(C.text, C.b, o), 1.6 + 1.2 * o); }
    else { const a = mixN(0.6, 0.3, fade(t, k1, 0.4)) * fadeOut(t, f0 - 0.1, 0.4); if (a > 0) partLine(sx, sy, P[0], P[1], p, rgba(C.text, a), 1.5); }
  }
  if (t > k1 - 0.1) grp(fade(t, k1 - 0.1, 0.4), () => [tn[0], tn[1]].forEach((P) => {
    const ux = (V.cx - P[0]) / V.R, uy = (V.cy - P[1]) / V.R, L = Math.hypot(sx - P[0], sy - P[1]), vx = (sx - P[0]) / L, vy = (sy - P[1]) / L;
    line(P[0], P[1], P[0] + ux * 40, P[1] + uy * 40, rgba(C.ink2, 0.75), 1.4, [4, 4]);
    rightAngle(P[0], P[1], ux, uy, vx, vy, 13, C.b);
    dot(P[0], P[1], 5, C.b);
  }));
  if (t > k2 - 0.1) grp(fade(t, k2 - 0.1, 0.4), () => plate('the horizon of the satellite', tn[1][0], tn[1][1] + 62, C.b, 20));
  // a2 [footprint]: the gold band on the ground between the touching points
  if (t > f0 - 0.1) {
    const p = smooth(t, f0 - 0.1, 0.8);
    arcStroke(V.cx, V.cy, V.R, up - lam * p, up + lam * p, C.you, 6);
    grp(fade(t, f0 + 0.4, 0.4), () => plate('footprint', LV.cx, 300, C.you, 22));
  }
  if (t > f1 - 0.1) subDot(LV.cx, LV.top, fade(t, f1 - 0.1, 0.3));
  // a3: the height, [radius] the radius along the ground
  if (t > a3 - 0.2) grp(fade(t, a3 - 0.2, 0.4), () => dim(sx - 22, sy + 9, sx - 22, LV.top - 4, smooth(t, a3 - 0.2, 0.6), km(420), sx - 34, (sy + LV.top) / 2 + 2, 'right', F.NUM(28)));
  if (t > r0 - 0.1) {
    arcDim(V.cx, V.cy, V.R - 24, up, up + lam, smooth(t, r0 - 0.1, 0.8), C.text);
    const m = up + lam / 2;
    grp(fade(t, r0 + 0.4, 0.4), () => pad(km(2252), V.cx + (V.R - 58) * Math.cos(m), V.cy + (V.R - 58) * Math.sin(m), F.NUM(30), C.text));
  }
  grp(aS, () => sat(sx, sy, 1));
  // the small globe on the reading side: [cap] the same region as a gold circle, [only] its share of the surface
  const aG = fade(t, a2, 0.5);
  if (aG > 0) grp(aG, () => {
    const gx = X(SG.x), G = globe3(gx, SG.y, SG.r, { lat0: 32, lon0: 35 }, { gridA: 0.8 });
    const p = smooth(t, f1 - 0.1, 0.7);
    if (p > 0) capOn(G, 32, 35, LAM0 * p, C.you, 0.3, 2);
    if (t > f1 - 0.1) subDot(gx, SG.y, fade(t, f1 - 0.1, 0.3));
  });
  if (t > r1 - 0.1) popAt(pop(t, r1 - 0.1, 0.4), X(SG.x + 100), SG.y, () => chip(T("3% of the Earth's surface"), X(SG.x + 100), SG.y, C.you, AL('left')));
}

/* ------------------------------------------------------------------ A4: the regional map (poster) */
const A4W = { lon0: -15, lon1: 50, lat0: 20, lat1: 60 };
function sceneA4(t) {
  const a4 = S('a4'), k0 = cue('a4', 0), k1 = cue('a4', 1), k2 = cue('a4', 2), w = 880, h = w * 40 / 65;
  const M = worldMap(200, 40, w, h, { window: A4W }), ta = CITY.telaviv, ov = orbitOver(ta[0], ta[1], 420, INC_ISS);
  // the station comes up from the south-west and is over Tel Aviv on [Tel]
  const tau = -700 * (1 - eo3(lin(t, a4 - 0.1, k0 - a4)));
  trackOn(M, ov.o, ov.t0 - 700, ov.t0 + tau, 1, C.b, 3);
  if (t > k0 - 0.1) {
    const p = smooth(t, k0 - 0.1, 0.9);
    M.cap(ta[0], ta[1], LAM0 * p, rgba(C.you, 0.2), C.you, 2.5);
    cityDot(M, 'telaviv', 'right', fade(t, k0 - 0.1, 0.3));
  }
  // [Rome] on the rim, with a short tick across it; [Madrid] beyond it
  if (t > k1 - 0.1) {
    const q = cityDot(M, 'rome', 'left', fade(t, k1 - 0.1, 0.3)), c = geoPt(M, ta[0], ta[1]), L = Math.hypot(q.x - c.x, q.y - c.y), ux = (q.x - c.x) / L, uy = (q.y - c.y) / L;
    grp(fade(t, k1 + 0.1, 0.3), () => line(q.x - ux * 13, q.y - uy * 13, q.x + ux * 13, q.y + uy * 13, C.you, 3));
  }
  if (t > k2 - 0.1) {
    const q = cityDot(M, 'madrid', 'left', fade(t, k2 - 0.1, 0.3));
    grp(fade(t, k2 + 0.3, 0.4), () => plate('beyond the horizon', q.x, q.y + 30, C.d, 17));
  }
  const s = ov.at(tau), x = M.X(s[1]), y = M.Y(s[0]), b = M.box;
  if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) subDot(x, y);
}

/* ------------------------------------------------------------------ A5–A7: the whole Earth to scale, the satellite climbs */
const EA = { x: 330, y: 360, R: 150, dmax: 820 };     // the Earth (r = 150 px at 420 km); the camera pulls back so the satellite stays within dmax
function eR(h) { const q = (1 + h / RE) / EA.dmax; return Math.pow(1 / Math.pow(EA.R, 4) + q * q * q * q, -0.25); }
function hA(t) {                                      // the height of the satellite (km): 420, then GPS on [thirty-eight], geostationary on [forty-two]
  const a6 = S('a6'), k1 = cue('a6', 1), k2 = cue('a6', 2), L = Math.log;
  const u1 = smooth(t, a6 + 0.2, k1 - a6 - 0.5), u2 = smooth(t, k1 + 0.5, k2 - k1 - 0.7);
  return Math.exp(u2 > 0 ? mixN(L(20200), L(G3.H_GEO), u2) : mixN(L(420), L(20200), u1));
}
function sceneA5(t) {
  const a5 = S('a5'), l0 = cue('a5', 0), l1 = cue('a5', 1), a6 = S('a6'), g1 = cue('a6', 1), g2 = cue('a6', 2), hk = cue('a7', 0);
  const h = hA(t), Re = eR(h), d = Re * (1 + h / RE), cx = EA.x, cy = EA.y, lam = Math.acos(RE / (RE + h));
  const phi = -50 * D2R * (1 - smooth(t, l1 - 0.2, 2.6)), sx = cx + d * Math.cos(phi), sy = cy + d * Math.sin(phi);
  grp(fade(t, a6, 0.5), () => line(cx + Re + 4, cy, 1240, cy, rgba(C.ink2, 0.3), 1.2, [3, 6]));     // the line the satellite climbs along
  earth(cx, cy, Re);
  // a5: the orbit at 420 km, just above the ground; [skims] the satellite runs along it
  const aRing = fadeOut(t, a6 + 0.3, 0.8);
  if (aRing > 0) grp(aRing, () => {
    circle(cx, cy, Re * (1 + 420 / RE), rgba(C.you, 0.7), 1.5);
    const run = smooth(t, l1 - 0.2, 2.6);
    if (run > 0 && run < 1) arcStroke(cx, cy, Re * (1 + 420 / RE), phi - 0.35 * Math.min(1, run * 4), phi, rgba(C.you, 0.9), 3.5);
  });
  // the cap: the ground the satellite sees, and the cone of its lines of sight to the horizon
  const P = (a) => [cx + Re * Math.cos(a), cy + Re * Math.sin(a)], A0 = P(phi - lam), A1 = P(phi + lam);
  grp(fade(t, a5 + 0.4, 0.5), () => {
    ctx.save(); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(A0[0], A0[1]); ctx.arc(cx, cy, Re, phi - lam, phi + lam); ctx.closePath();
    ctx.fillStyle = rgba(C.you, 0.22); ctx.fill(); ctx.restore();
    line(sx, sy, A0[0], A0[1], C.b, 1.6); line(sx, sy, A1[0], A1[1], C.b, 1.6);
    arcStroke(cx, cy, Re, phi - lam, phi + lam, C.you, 5);
  });
  // a6: the share of the surface, live; [thirty-eight] GPS, [forty-two] geostationary
  grp(fade(t, a6, 0.4), () => plate(Math.round(100 * capShare(lam)) + '%', cx + Re * 0.5, cy, C.you, 24));
  const xG = cx + Re * (1 + 20200 / RE), xE = cx + Re * (1 + G3.H_GEO / RE);
  if (t > g1 - 0.1) {
    grp(fade(t, g1 - 0.1, 0.3), () => line(xG, cy - 9, xG, cy + 9, C.ink2, 1.6));
    popAt(pop(t, g1 - 0.1, 0.4), xG, cy - 80, () => chip('GPS · 38%', xG, cy - 80, C.you));
  }
  if (t > g2 - 0.1) {
    grp(fade(t, g2 - 0.1, 0.3), () => line(xE, cy - 9, xE, cy + 9, C.ink2, 1.6));
    popAt(pop(t, g2 - 0.1, 0.4), xE, cy + 72, () => chip(T('geostationary · 42%'), xE, cy + 72, C.you));
  }
  // a7 [half]: the line of half the globe; the cap stops short of it; the satellite would have to go on forever
  if (t > hk - 0.1) {
    grp(fade(t, hk - 0.1, 0.4), () => { line(cx, cy - Re - 16, cx, cy + Re + 16, C.text, 1.8, [7, 6]); plate('50%', cx, cy - Re - 34, C.text, 22); });
    arrowP(sx + 22, cy, sx + 150, cy, smooth(t, hk + 0.4, 0.8), C.you, 3);
    grp(fade(t, hk + 0.9, 0.4), () => plate('to infinity', sx + 86, cy - 28, C.you, 20));
  }
  sat(sx, sy, 1);
  // a5 [less]: the height against the radius, a formula and a bar (in reading order)
  if (t > l0 - 0.1 && t < a6 + 0.6) grp(fade(t, l0 - 0.1, 0.4) * fadeOut(t, a6 + 0.1, 0.4), () => {
    const x = 870, y = 200, bw = 300, s = HE ? -1 : 1, x0 = x - s * bw / 2, by = 222;
    card(x - 200, y - 72, 400, 152, null, 'e0');
    text('420 ÷ 6,371 = 6.6%', x, y - 34, C.text, F.SN(34));
    ctx.fillStyle = hx(C.ink2, 'aa'); ctx.fillRect(Math.min(x0, x0 + s * bw), by - 6, bw, 12);
    ctx.fillStyle = C.you; ctx.fillRect(Math.min(x0 + s * bw, x0 + s * (bw + 20)), by - 6, 20, 12);
    text(T("Earth's radius") + ' · ' + km(6371), x0 + s * bw / 2, by + 28, C.ink2, F.UI(16, 700));
    text(km(420), x0 + s * (bw + 10), by - 22, C.you, F.UI(16, 700));
  });
}

/* ------------------------------------------------------------------ B and C1–C2: the observer close-up */
const OB = { x: 360, y: 470, rs: 300, kr: 85 / 420, kg: 0.3 };   // x: the observer in Hebrew (obX() on screen); sky circle; px per km of range (b5) and of ground (b3, b4)
const obX = () => HE ? OB.x : OB.x + 200;
const colB = () => X(180);                            // the reading column: readouts, the plot, the cards
function skyPt(e, m) { const r = mixN(OB.rs, OB.kr * rangeAt(e), m || 0); return [obX() + r * Math.cos(e * D2R), OB.y - r * Math.sin(e * D2R)]; }
function dB(t) {                                      // b3, b4: the ground distance of the sub-satellite point (km)
  const b3 = S('b3'), b4 = S('b4');
  if (t < b4) return mixN(324, 800, smooth(t, b3 + 0.3, cue('b3', 0) - b3 - 0.4));
  return mixN(800, 1390, smooth(t, b4 + 0.1, cue('b4', 0) - b4 - 0.2));
}
function eB(t) {                                      // the elevation of the satellite (deg) through B
  const b1 = S('b1'), b2 = S('b2'), b3 = S('b3'), b5 = S('b5');
  if (t < b2 - 0.4) return 30 + 10 * smooth(t, b1, b2 - 0.4 - b1);
  if (t < b3) {
    const z0 = cue('b2', 0), z1 = cue('b2', 1), z2 = cue('b2', 2);
    let e = mixN(40, 0, smooth(t, b2 - 0.4, z0 - b2 + 0.6));
    e = mixN(e, 90, smooth(t, z1 - 1.1, 1.2));
    return mixN(e, 50, smooth(t, z2 + 0.2, 1.4));
  }
  if (t < b5) return elevAt(dB(t));
  const q1 = cue('b5', 1), q2 = cue('b5', 2);
  const e = mixN(elevAt(1390), 90, smooth(t, q1 - 1.6, 1.6));
  return mixN(e, 0, smooth(t, q2 - 1.6, 1.6));
}
function sceneB(t) {
  const ox = obX(), oy = OB.y, cx = colB(), b1 = S('b1'), b2 = S('b2'), b3 = S('b3'), b4 = S('b4'), b5 = S('b5'), b6 = S('b6');
  const T2 = S('T2'), c1 = S('c1'), c2 = S('c2');
  horizonScene(oy);
  // c1 [signal]: the layer of air over the ground
  const s1 = cue('c1', 1), m0 = cue('c2', 0), aAir = fade(t, s1 - 0.1, 0.5) * fadeOut(t, m0 - 0.5, 0.5);
  if (aAir > 0) grp(aAir, () => { ctx.fillStyle = rgba(C.a, 0.25); ctx.fillRect(0, oy - 110, W, 110); });
  // c1 [mountains]: hills and buildings rise on the horizon
  const sk = smooth(t, cue('c1', 0) - 0.1, 0.9);
  if (sk > 0) { ctx.save(); ctx.translate(0, oy); ctx.scale(1, sk); ctx.translate(0, -oy); skyline(11, oy, 34, 0, ox - 46, 1); skyline(23, oy, 34, ox + 46, W, 1); ctx.restore(); }
  // c2 [minimum]: the pink band of the lowest degrees, both sides; the label sits outside the circle the satellite rises on
  const aM = fade(t, m0 - 0.1, 0.5);
  if (aM > 0) { maskWedge(ox, oy, 10, 560, aM); grp(aM, () => plate('minimum elevation angle: 5° to 10°', ox + 480, oy - 130, C.d, 20)); }
  // b3–b4: the distance scale on the ground, the sub-satellite point and its distance
  const aG = fade(t, b3, 0.5) * fadeOut(t, b5, 0.4), d = dB(t);
  if (aG > 0) grp(aG, () => {
    [0, 500, 1000, 1500].forEach((v) => { const x = ox + v * OB.kg; line(x, oy, x, oy + 8, C.ink2, 1.4); text(v === 1500 ? km(v) : G3.fmt(v), x, oy + 22, C.muted, F.SN(14)); });
    const xd = ox + Math.max(d, 0) * OB.kg;
    subDot(xd, oy);
    const q0 = cue('b3', 0);
    if (t > q0 - 0.1) dim(ox, oy + 50, xd, oy + 50, smooth(t, q0 - 0.1, 0.5), km(t < b4 ? 800 : d), (ox + xd) / 2, oy + 76, 'center', F.NUM(28));
  });
  // the satellite and the line of sight (b1 to b6); in b5 the line becomes the slant range
  const e = eB(t), m = smooth(t, cue('b5', 0) - 0.2, 1.0), aSat = fade(t, b1 - 0.2, 0.5) * fadeOut(t, T2, 0.4);
  const Pz = skyPt(90, 1), q1 = cue('b5', 1), q2 = cue('b5', 2), q3 = cue('b5', 3);
  if (aSat > 0) grp(aSat, () => {
    const P = skyPt(e, m), a1 = cue('b1', 1), lit = fade(t, a1 - 0.1, 0.4), sl = fade(t, cue('b5', 0) - 0.1, 0.4);
    // [angle]: the horizon and the line of sight light up, the arc grows between them
    if (lit > 0 && sl < 1) grp(lit * (1 - sl), () => line(ox, oy, ox + 300, oy, C.b, 2.5));
    // the ghost of the zenith line, kept once the satellite leaves the zenith (b5)
    if (t > q1) grp(fade(t, q1 + 0.2, 0.4), () => { line(ox, oy, Pz[0], Pz[1], rgba(C.text, 0.7), 2, [7, 6]); sat(Pz[0], Pz[1], 0); dim(ox + 16, oy, ox + 16, Pz[1], 1, km(420), ox + 28, (oy + Pz[1]) / 2, 'left', F.NUM(26)); });
    if (sl < 1) grp(1 - sl, () => { if (lit < 1) line(ox, oy, P[0], P[1], rgba(C.text, 0.35 * (1 - lit)), 1.5); if (lit > 0) line(ox, oy, P[0], P[1], rgba(C.b, lit), 2.5); });
    if (sl > 0) grp(sl, () => line(ox, oy, P[0], P[1], C.text, 2, [7, 6]));
    if (lit > 0 && t < b5 + 0.4) angleArc(ox, oy, 64, Math.PI / 2 - e * D2R, Math.PI / 2, C.b, smooth(t, a1 - 0.1, 0.6) * fadeOut(t, b5, 0.4));
    // [elevation]: the name of the angle (b1)
    const n2 = cue('b1', 2);
    if (t > n2 - 0.1 && t < b2 + 0.5) grp(fade(t, n2 - 0.1, 0.4) * fadeOut(t, b2, 0.4), () => plate('elevation angle', ox + 82, oy - 24, C.b, 20, 'left'));
    // b3 [twenty-three]: the arc reads its value (b3, b4)
    const w1 = cue('b3', 1);
    if (t > w1 - 0.1 && t < b5 + 0.4) { const u = (e + 12) * D2R; grp(fade(t, w1 - 0.1, 0.4) * fadeOut(t, b5, 0.4), () => pad(Math.round(e) + '°', ox + 100 * Math.cos(u), oy - 100 * Math.sin(u), F.NUM(30), C.b)); }
    // b5 [slant]: the name of the range, beside the line
    if (sl > 0) {
      const mx = (ox + P[0]) / 2, my = (oy + P[1]) / 2;
      grp(sl, () => e > 45 ? plate('slant range', mx - 22, my, C.text, 19, 'right') : plate('slant range', mx - 24 * Math.sin(e * D2R), my - 26 * Math.cos(e * D2R), C.text, 19));
    }
    // [horizon]: the long range on the horizon
    if (t > q2 - 0.2) dim(ox, oy + 20, P[0], oy + 20, smooth(t, q2 - 0.2, 0.5), km(Math.min(2351, rangeAt(e))), (ox + P[0]) / 2, oy + 46, 'center', F.NUM(28));
    sat(P[0], P[1], 1);
  });
  // b2 [ninety]: the zenith, straight up
  const z1 = cue('b2', 1), aZ = fade(t, z1 - 0.1, 0.4) * fadeOut(t, T2, 0.4);
  if (aZ > 0) grp(aZ, () => { line(ox, oy - 50, ox, oy - OB.rs - 18, rgba(C.c, 0.6), 1.4, [3, 5]); plate('zenith', ox, oy - OB.rs - 32, C.c, 20); });
  // b5 [five]: the ratio between the two lines
  if (t > q3 - 0.1 && t < T2 + 0.5) popAt(pop(t, q3 - 0.1, 0.4), ox + 170, oy - 120, () => grp(fadeOut(t, T2, 0.4), () => numChip(T('5.6 times'), ox + 170, oy - 120, C.text)));
  // b6 [thirty-one]: five bars at the zenith, a sliver on the horizon
  const v1 = cue('b6', 1);
  if (t > v1 - 0.1 && t < T2 + 0.5) grp(fadeOut(t, T2, 0.4), () => {
    const hx0 = skyPt(0, 1)[0];
    popAt(pop(t, v1 - 0.1, 0.4), ox + 48, oy - 100, () => bars5(ox + 22, oy - 70, 5, 1));
    popAt(pop(t, v1 + 0.3, 0.4), hx0 - 44, oy - 32, () => bars5(hx0 - 70, oy - 14, 5 / 31, 1));
    popAt(pop(t, v1 + 0.7, 0.4), hx0 - 44, oy - 84, () => chip(T('31 times weaker'), hx0 - 44, oy - 84, C.c));
  });
  // the observer (b1 to b5), then the dish (from b6), which looks where it is told
  const dishA = fade(t, b6 - 0.1, 0.5);
  const g1 = cue('c2', 1), eC = 75 * smooth(t, g1 - 0.1, 2.8), look = t < c1 ? 0 : t < g1 ? 10 : Math.max(eC, 3);
  popAt(pop(t, cue('b1', 0) - 0.1, 0.4), ox, oy, () => grp(1 - dishA, () => observer(ox, oy, 0, C.c, 1)));
  if (dishA > 0) grp(dishA, () => dish(ox, oy, 1.1, -look * D2R, C.c));
  // c1: a satellite low over the horizon, the dish looks at it; [signal]: its line of sight crosses much air, a high line
  // little; [range]: the low line is long
  const r2 = cue('c1', 2), aL = fade(t, c1, 0.5) * fadeOut(t, m0 - 0.5, 0.5);
  if (aL > 0) grp(aL, () => {
    const o = [ox, oy - 20], lo = 10 * D2R, hi = 60 * D2R, Llo = (W - 70 - ox) / Math.cos(lo), inLo = 90 / Math.sin(lo), inHi = 90 / Math.sin(hi);
    const E1 = [o[0] + Llo * Math.cos(lo), o[1] - Llo * Math.sin(lo)], A1 = [o[0] + Math.min(inLo, Llo) * Math.cos(lo), o[1] - Math.min(inLo, Llo) * Math.sin(lo)];
    const E2 = [o[0] + 330 * Math.cos(hi), o[1] - 330 * Math.sin(hi)], A2 = [o[0] + inHi * Math.cos(hi), o[1] - inHi * Math.sin(hi)], aS = fade(t, s1 - 0.1, 0.5);
    if (aS < 1) grp(1 - aS, () => line(o[0], o[1], E1[0], E1[1], rgba(C.text, 0.5), 1.6, [6, 6]));
    if (aS > 0) grp(aS, () => {
      line(o[0], o[1], A1[0], A1[1], rgba(C.a, 0.6), 11); line(o[0], o[1], A2[0], A2[1], rgba(C.a, 0.6), 11);
      line(o[0], o[1], E1[0], E1[1], C.text, 2); line(o[0], o[1], E2[0], E2[1], C.text, 2);
      plate('a lot of atmosphere', o[0] + 255, oy - 128, C.a, 19);
    });
    if (t > r2 - 0.1) {
      const nx = -Math.sin(lo) * 24, ny = -Math.cos(lo) * 24;
      dim(o[0] + nx, o[1] + ny, E1[0] + nx, E1[1] + ny, smooth(t, r2 - 0.1, 0.6), T('long range'), o[0] + 0.68 * (E1[0] - o[0]) + 2.2 * nx, o[1] + 0.68 * (E1[1] - o[1]) + 2.2 * ny, 'center', F.UI(20, 700));
    }
    sat(E1[0], E1[1], 1);
  });
  // c2 [only]: the satellite rises; its line of sight is green only above the band
  if (t > g1 - 0.1) grp(fade(t, g1 - 0.1, 0.3), () => {
    const P = skyPt(eC, 0), ok = eC >= 10;
    line(ox, oy - 22, P[0], P[1], ok ? C.c : C.d, ok ? 3 : 1.6, ok ? null : [5, 5]);
    sat(P[0], P[1], 1);
  });
  // the reading column: [zero] the elevation readout (b2 to b6), [not] it is not the height, the plot (b3, b4), the range (b5, b6)
  const aR = fade(t, cue('b2', 0) - 0.2, 0.4) * fadeOut(t, T2, 0.4);
  if (aR > 0) grp(aR, () => readout(T('elevation angle'), Math.round(e) + '°', cx, 150, C.b, 230));
  const n3 = cue('b2', 2);
  if (t > n3 - 0.1 && t < b3 + 0.5) grp(fade(t, n3 - 0.1, 0.4) * fadeOut(t, b3 + 0.1, 0.4), () => {
    text('≠', cx, 224, C.muted, F.SN(44));
    chip(T('satellite height: 420 km'), cx, 288, C.you);
  });
  const aP = fade(t, b3 + 0.2, 0.5) * fadeOut(t, b5, 0.4);
  if (aP > 0) grp(aP, () => {
    const P = elevPlot(cx - 115, 250, 240, 130, 1), w4 = cue('b4', 0);
    curve(elevPts(P, 0, Math.max(d, 1)), 1, C.b, 2.5);
    if (t > w4 - 0.1) curve(elevPts(P, 1390, 2252), smooth(t, w4 - 0.1, 1.0), C.b, 2, [5, 5]);
    dot(P.X(d), P.Y(elevAt(d)), 4.5, C.b);
  });
  const aRg = fade(t, cue('b5', 0) - 0.1, 0.4) * fadeOut(t, T2, 0.4);
  if (aRg > 0) grp(aRg, () => readout(T('slant range'), km(rangeAt(e)), cx, 262, C.text, 230));
  // b6 [square]: the square of the ratio
  const v0 = cue('b6', 0);
  if (t > v0 - 0.1 && t < T2 + 0.5) popAt(pop(t, v0 - 0.1, 0.4), cx, 372, () => grp(fadeOut(t, T2, 0.4), () => { card(cx - 125, 340, 250, 64, null, 'e0'); text('5.6 × 5.6 ≈ 31', cx, 373, C.text, F.SN(30)); }));
}

/* ------------------------------------------------------------------ C3–C4: the view from above the station */
const TV = { x: 760, y: 320, k: 1 / 9 };              // the station (x: English; X() on screen, 520 in Hebrew); 1 px = 9 km
const colC = () => X(230);
function sceneC3(t) {
  const x = X(TV.x), y = TV.y, c3 = S('c3'), n0 = cue('c3', 0), n1 = cue('c3', 1), l0 = cue('c4', 0), l1 = cue('c4', 1), l2 = cue('c4', 2), cc = colC();
  const r0 = 2252 * TV.k, r5 = 1761 * TV.k, r10 = 1390 * TV.k;
  ctx.save(); const g = ctx.createRadialGradient(x, y, 0, x, y, r0 + 50); g.addColorStop(0, rgba(C.a, 0.13)); g.addColorStop(1, rgba(C.a, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r0 + 50, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
  // the horizon circle (0°), dashed pink, with its radius
  const ph = smooth(t, c3 - 0.1, 0.9);
  arcStroke(x, y, r0, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * ph, C.d, 2, [8, 6]);
  const ua = -40 * D2R;
  grp(fade(t, c3 + 0.5, 0.4), () => {
    line(x, y, x + r0 * Math.cos(ua), y + r0 * Math.sin(ua), rgba(C.d, 0.8), 1.4);
    pad(km(2252), x + 0.62 * r0 * Math.cos(ua) + 22, y + 0.62 * r0 * Math.sin(ua) - 16, F.NUM(28), C.d);
    plate('0°', x, y - r0 - 16, C.d, 18);
  });
  // [only] (c4): the ring that is lost, hatched
  if (t > l1 - 0.1) grp(fade(t, l1 - 0.1, 0.5), () => {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r0, 0, 2 * Math.PI); ctx.arc(x, y, r10, 0, 2 * Math.PI, true); ctx.clip();
    ctx.fillStyle = rgba(C.d, 0.12); ctx.fillRect(x - r0, y - r0, 2 * r0, 2 * r0);
    ctx.strokeStyle = rgba(C.d, 0.5); ctx.lineWidth = 1.5; ctx.beginPath();
    for (let k = -2 * r0; k < 2 * r0; k += 14) { ctx.moveTo(x - r0 + k, y + r0); ctx.lineTo(x - r0 + k + 2 * r0, y - r0); }
    ctx.stroke(); ctx.restore();
  });
  // [no] the green circle starts on the pink one; [cuts] it shrinks to 5°, then [leave] (c4) to 10°
  const rg = mixN(mixN(r0, r5, smooth(t, n1 - 0.1, 1.2)), r10, smooth(t, l0 - 0.1, 1.2));
  if (t > n0 - 0.1) grp(fade(t, n0 - 0.1, 0.5), () => {
    ctx.save(); ctx.fillStyle = rgba(C.c, 0.14); ctx.beginPath(); ctx.arc(x, y, rg, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
    circle(x, y, rg, C.c, 2.6);
    const ub = 35 * D2R;
    line(x, y, x + rg * Math.cos(ub), y + rg * Math.sin(ub), rgba(C.c, 0.85), 1.4);
    pad(km(rg / TV.k), x + 0.6 * rg * Math.cos(ub) + 26, y + 0.6 * rg * Math.sin(ub) + 18, F.NUM(28), C.c);
  });
  if (t > n1 - 0.1) grp(fade(t, n1 - 0.1, 0.4), () => plate(t < l0 ? '5°' : '10°', x, y - rg - 16, C.c, 18));
  // the station
  dot(x, y, 5, C.c); dish(x, y + 2, 0.7, -Math.PI / 2, C.c);
  // the reading column: the minimum elevation, the share of the area, [every] a degree near the horizon is a long way on the ground
  if (t > n1 - 0.1) popAt(pop(t, n1 - 0.1, 0.4), cc, 200, () => {
    const s = fade(t, l0 - 0.1, 0.4);
    if (s < 1) grp(1 - s, () => chip(T('minimum elevation 5°'), cc, 200, C.c));
    if (s > 0) grp(s, () => chip(T('minimum elevation 10°'), cc, 200, C.c));
  });
  if (t > l1 - 0.1) popAt(pop(t, l1 - 0.1, 0.4), cc, 262, () => chip(T('38% of the area'), cc, 262, C.d));
  if (t > l2 - 0.1) grp(fade(t, l2 - 0.1, 0.5), () => {
    const P = elevPlot(cc - 112, 336, 240, 120, 1), xa = P.X(1390), xb = P.X(1761);
    ctx.fillStyle = rgba(C.d, 0.25); ctx.fillRect(xa, 336, xb - xa, 120);
    curve(elevPts(P, 0, 2252), 1, C.b, 2.5);
    dot(xa, P.Y(10), 4, C.c); dot(xb, P.Y(5), 4, C.c);
    text('5°', xb + 8, P.Y(5) - 16, C.d, F.SN(18), 'left');
    grp(fade(t, l2 + 0.4, 0.4), () => pad(km(371), (xa + xb) / 2, 382, F.NUM(26), C.d));
  });
}

/* ------------------------------------------------------------------ D1–D2: the satellite's cap and the station's circle */
const PA = { x: 340, y: 320, r: 190 }, PB = { x: 960 };   // the two panels (x: English; X() on screen): the satellite's view first, then the station's
const VD = { lat0: 30, lon0: 35 }, RATE_D = 180;       // the view of both globes; seconds of orbit per second of video
let OVD = null, TIN = null;
function ovD() { return OVD || (OVD = orbitOver(26, 40, 420, INC_ISS)); }
function tauIn() {                                    // time from the pass over (26° N, 40° E) at which the sub-satellite point enters the station's circle
  if (TIN !== null) return TIN;
  const o = ovD(); let lo = -900, hi = 0;
  for (let i = 0; i < 40; i++) { const md = (lo + hi) / 2, q = o.at(md); if (G3.central(HERE[0], HERE[1], q[0], q[1]) > LAM5) lo = md; else hi = md; }
  return (TIN = hi);
}
function sceneD12(t) {
  const d1 = S('d1'), d2 = S('d2'), i0 = cue('d1', 0), i1 = cue('d1', 1), j0 = cue('d2', 0), j1 = cue('d2', 1), o = ovD();
  const tau = t < d2 ? tauIn() + (t - i1) * RATE_D : tauIn() + (t - j1) * RATE_D, q = o.at(tau);
  const reset = t < d2 ? fadeOut(t, d2 - 0.4, 0.4) : fade(t, d2 + 0.1, 0.4), inside = G3.central(HERE[0], HERE[1], q[0], q[1]) <= LAM5;
  const trail = trackPts(o.o, o.t0 + tau - 600, o.t0 + tau, 15);
  // the satellite's view: the gold cap moves with the satellite; the station is a green dot
  const ax = X(PA.x), bx = X(PB.x), aA = 1 - 0.6 * fade(t, d2, 0.6);
  grp(aA, () => {
    const G = globe3(ax, PA.y, PA.r, VD, { gridA: 0.8 });
    grp(reset, () => { G.path(trail, rgba(C.b, 0.7), 2.5); capOn(G, q[0], q[1], LAM5, C.you, 0.24, 2); });
    const S0 = G.P(HERE[0], HERE[1], 1), lit = inside && t < d2 ? 1 : 0;
    dot(S0.x, S0.y, 6 + 3 * lit, C.c); circle(S0.x, S0.y, 10 + 3 * lit, rgba(C.c, 0.7), 1.5);
    grp(reset, () => satOn(G, q[0], q[1], 1 + 420 / RE));
  });
  // [around] the station's view: a green circle stands around the dish; the sub-satellite point moves along its track
  if (t > i0 - 0.1) grp(fade(t, i0 - 0.1, 0.5), () => {
    const G = globe3(bx, PA.y, PA.r, VD, { gridA: 0.8 });
    capOn(G, HERE[0], HERE[1], LAM5 * smooth(t, i0 - 0.1, 0.9), C.c, 0.16, 2.2);
    const S0 = G.P(HERE[0], HERE[1], 1), Q = G.P(q[0], q[1], 1), P = G.P(q[0], q[1], 1 + 420 / RE);
    grp(reset, () => {
      G.path(trail, C.b, 3);
      // d2 [contact]: the line of sight while the point is inside the circle
      if (t > d2 && inside) line(S0.x, S0.y - 14, P.x, P.y, C.c, 3);
      if (Q.z > 0) subDot(Q.x, Q.y);
    });
    dish(S0.x, S0.y + 4, 0.7, -Math.PI / 2, C.c);
    // d2 [coverage]: the name of the circle
    if (t > j0 - 0.1) { const B = G.P(HERE[0] - LAM5 / D2R - 3, HERE[1], 1); grp(fade(t, j0 - 0.1, 0.4), () => plate('coverage circle', B.x, B.y + 16, C.c, 20)); }
  });
  // [If]: sees and is seen, both ways
  if (t > i1 - 0.1 && t < d2 + 0.5) grp(fade(t, i1 - 0.1, 0.4) * fadeOut(t, d2, 0.4), () => {
    const xa = Math.min(ax, bx) + PA.r + 34, xb = Math.max(ax, bx) - PA.r - 34;
    dim(xa, PA.y, xb, PA.y, smooth(t, i1 - 0.1, 0.5), null, 0, 0, 'center', F.NUM(20), C.text);
    plate('sees ⇄ is seen', 640, PA.y - 30, C.text, 20);
  });
  // d2 [contact]: the chip while the point is inside
  const c = t > j1 - 0.2 && inside ? 1 : 0;
  if (t > d2) grp(window01(t, j1 - 0.1, j1 + 30, 0.3, 0.3) * (c ? 1 : 0), () => chip(T('contact'), bx, 548, C.c));
}

/* ------------------------------------------------------------------ D3–D4: the same circle on the globe and on the flat map */
function stLat(t) {                                   // the latitude of the station: 0°, then 32° and 50° around [stretches], 68° in d4, 78° on [smears]
  const s1 = cue('d3', 1), d4 = S('d4'), q1 = cue('d4', 1);
  let la = mixN(0, 32, smooth(t, s1 - 0.3, 0.8));
  la = mixN(la, 50, smooth(t, s1 + 1.7, 0.8));
  la = mixN(la, 68, smooth(t, d4 + 0.1, 1.0));
  return mixN(la, 78, smooth(t, q1 - 0.7, 0.8));
}
function sceneD34(t) {
  const d3 = S('d3'), c0 = cue('d3', 0), s1 = cue('d3', 1), d4 = S('d4'), q0 = cue('d4', 0), q1 = cue('d4', 1), la = stLat(t), lo = 35;
  const pc = smooth(t, c0 - 0.1, 0.9);
  // the globe, turned so the station is in the middle: the circle stays a circle
  const G = globe3(300, 320, 180, { lat0: la, lon0: lo }, { gridA: 0.9 });
  capOn(G, la, lo, LAM5 * pc, C.c, 0.16, 2.2);
  dot(300, 320, 4.5, C.c);
  // [smears] (d4): the North Pole is inside the circle
  if (t > q1 - 0.2) { const Pp = G.P(90, 0, 1); grp(fade(t, q1 - 0.2, 0.4), () => { dot(Pp.x, Pp.y, 4, C.text); plate('North Pole', Pp.x, Pp.y - 24, C.text, 17); }); }
  // the flat map: the same circle, stretched sideways away from the equator
  const M = worldMap(560, 165, 620, 310);
  if (pc > 0) M.cap(la, lo, LAM5 * pc, rgba(C.c, 0.18), C.c, 2);
  dot(M.X(lo), M.Y(la), 4, C.c);
  // the station's latitude, and the words of [circle] and [stretches]
  grp(fade(t, d3, 0.5), () => chip(latLbl(la), 870, 130, C.c));
  if (t > c0 - 0.1) grp(fade(t, c0 + 0.3, 0.4), () => plate('always a circle', 300, 536, C.c, 20));
  if (t > s1 - 0.1 && t < d4 + 0.5) grp(fade(t, s1 - 0.1, 0.4) * fadeOut(t, d4, 0.4), () => plate('stretches sideways', 870, 504, C.c, 20));
  // d4 [three]: the width and the height of the shape at 68°
  if (t > q0 - 0.1 && t < q1 + 0.2) grp(fade(t, q0 - 0.1, 0.4) * fadeOut(t, q1 - 0.7, 0.4), () => {
    const dl = Math.asin(Math.sin(LAM5) / Math.cos(68 * D2R)) / D2R, la0 = 68 - LAM5 / D2R, la1 = 68 + LAM5 / D2R;
    const xa = M.X(lo - dl), xb = M.X(lo + dl), ya = M.Y(la1), yb = M.Y(la0), p = smooth(t, q0 - 0.1, 0.6);
    dim(xa, yb + 16, xb, yb + 16, p, null); dim(xb + 16, ya, xb + 16, yb, p, null);
    text(T('width'), (xa + xb) / 2, yb + 36, C.text, F.UI(17, 700)); text(T('height'), xb + 28, (ya + yb) / 2, C.text, F.UI(17, 700), 'left');
    popAt(pop(t, q0 + 0.4, 0.4), 870, 520, () => chip(T('width ≈ 3 × height'), 870, 520, C.c));
  });
}

/* ------------------------------------------------------------------ E: three things to take away, the next topic */
function iconCap(x, y) {                              // a satellite over a piece of ground, its two lines to the horizon, the gold cap
  const Rr = 60, cy = y + 72, sy = y - 24, lam = Math.acos(Rr / (cy - sy)), up = -Math.PI / 2;
  arcStroke(x, cy, Rr, up - 1.0, up + 1.0, hx(C.a, 'aa'), 2);
  arcStroke(x, cy, Rr, up - lam, up + lam, C.you, 4);
  [-1, 1].forEach((s) => line(x, sy, x + s * Rr * Math.sin(lam), cy - Rr * Math.cos(lam), C.b, 1.6));
  sat(x, sy, 1);
}
function iconElev(x, y) {                             // an observer, the horizon, a line of sight and the orange arc
  line(x - 46, y + 24, x + 46, y + 24, C.ink2, 1.6);
  line(x - 30, y + 24, x + 36, y - 22, C.b, 2);
  angleArc(x - 30, y + 24, 26, Math.PI / 2 - Math.atan2(46, 66), Math.PI / 2, C.b);
  observer(x - 36, y + 24, 0, C.c, 0.6); sat(x + 36, y - 22, 1);
}
function iconRange(x, y) {                            // a dish inside its green circle
  ctx.save(); ctx.fillStyle = rgba(C.c, 0.16); ctx.beginPath(); ctx.ellipse(x, y + 20, 46, 16, 0, 0, 2 * Math.PI); ctx.fill();
  ctx.strokeStyle = C.c; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  dish(x, y + 20, 0.8, -Math.PI / 2 - 0.5, C.c);
}
let OVE = null, QE = null;
function ovE() { return OVE || (OVE = orbitOver(32, 61, 420, INC_ISS)); }     // the lap that will touch the station's circle passes over (32° N, 61° E)
function touchE() {                                   // the point of that lap nearest to the station
  if (QE) return QE;
  const o = ovE(); let best = null;
  for (let s = -900; s <= 900; s += 5) { const q = o.at(s), c = G3.central(HERE[0], HERE[1], q[0], q[1]); if (!best || c < best.c) best = { c: c, q: q }; }
  return (QE = best.q);
}
function sceneE5(t) {
  const e5 = S('e5'), k0 = cue('e5', 0), k1 = cue('e5', 1), M = worldMap(240, 58, 800, 400), o = ovE();
  M.cap(HERE[0], HERE[1], LAM5, rgba(C.c, 0.16), C.c, 2.2);
  dot(M.X(HERE[1]), M.Y(HERE[0]), 4.5, C.c);
  // the laps east of the station, each one a step to the west of the one before
  for (let n = 3; n >= 1; n--) {
    const p = smooth(t, e5 + 0.2 + (3 - n) * 0.8, 0.9), a = [0.45, 0.6, 0.75][3 - n];
    trackOn(M, o.o, o.t0 - n * o.o.T - 900, o.t0 - n * o.o.T + 900, p, rgba(C.b, a), 3);
  }
  grp(fade(t, e5 + 2.0, 0.4), () => arrowP(M.X(118), M.Y(-12), M.X(70), M.Y(-12), smooth(t, e5 + 2.0, 0.7), C.b, 3));
  // [What]: the next lap reaches the circle
  if (t > k0 - 0.2) {
    trackOn(M, o.o, o.t0 - 900, o.t0 + 900, smooth(t, k0 - 0.2, 1.2), C.b, 3.5);
    const q = touchE(), x = M.X(q[1]), y = M.Y(q[0]);
    popAt(pop(t, k0 + 0.6, 0.4), x + 34, y - 40, () => qmark(x + 34, y - 40, 64, C.star));
  }
  nextUp(t, k1 - 0.1, 'NEXT TOPIC', 'Pass, silence and imaging pass', 506);
}
function sceneE(t) {
  const e5 = S('e5');
  const items = [
    (x, y) => { itemText('a satellite sees a cap', x, y - 20, C.text, 30); itemText("from 420 km: 3% of the Earth's surface", x, y + 24, C.ink2, 26); iconCap(X(1150), y); },
    (x, y) => { itemText('elevation angle: 0° on the horizon, 90° at the zenith', x, y - 20, C.text, 30); itemText('it drops fast with distance', x, y + 24, C.ink2, 26); iconElev(X(1150), y); },
    (x, y) => { itemText('above a minimum elevation (5° to 10°)', x, y - 20, C.text, 30); itemText('what is left: the coverage circle', x, y + 24, C.ink2, 26); iconRange(X(1150), y); }
  ];
  takeaways(t, S('e1') + 0.1, e5 + 0.2, items, [S('e2') + 0.1, S('e3') + 0.1, S('e4') + 0.1]);
  if (t >= e5 - 0.2) grp(fade(t, e5, 0.6), () => sceneE5(t));
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    TAGS.push([S('a1') + 0.3, S('a4'), ['to scale']]);
    TAGS.push([S('a5') + 0.3, S('T1'), ['to scale']]);
    TAGS.push([S('b1') + 0.3, S('c3'), ['not to scale']]);
    TAGS.push([S('c3') + 0.3, S('T3'), ['distances to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) sceneS(t);
    win(t, S('a1') - 0.3, S('a4') + 0.4, sceneA, 0.6, 0.5);
    win(t, S('a4') - 0.1, S('a5') + 0.4, sceneA4, 0.5, 0.5);
    win(t, S('a5') - 0.1, S('T1') + 0.5, sceneA5, 0.5, 0.5);
    win(t, S('T1'), S('c3') + 0.4, sceneB, 0.5, 0.5);
    win(t, S('c3') - 0.1, S('T3') + 0.35, sceneC3, 0.5, 0.4);
    win(t, S('T3') + 0.25, S('d3') + 0.4, sceneD12, 0.5, 0.5);
    win(t, S('d3') - 0.1, S('T4') + 0.5, sceneD34, 0.5, 0.5);
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => sceneE(t));
  }
});
window.VIDEO = VIDEO;
