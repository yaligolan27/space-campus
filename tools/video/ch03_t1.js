/* Apollo chapter 3, topic 1 summary video, "Nadir, zenith and the ground track" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch03_t1_script.py; storyboard: courses/apollo/chapters/03-ground-track-and-passes/
   videos/plan.md, section 5.2 (English terms: section 8.3). Timeline: courses/apollo/chapters/03-ground-track-and-passes/videos/t1/
   timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js, the chapter library sims/00-shared.js and ch03_kit.js.
   Scenes: S title · A side view: nadir, sub-satellite point (inset of Cyprus), zenith, the off-nadir angle (786 km, 25°, 372 km)
   · B the address of a point: latitude and longitude, Tel Aviv 32° N 35° E, meridians on the globe and on the flat map
   · C the ground track: one tilted circle on a still globe, unrolled into a wave on the map (poster c3), hill and valley, due
   east at the top · D the inclination sets the band: 51.6° (London on the edge, Oslo outside), 0°, 90°, 120° (180° − 120° = 60°)
   · E three things to take away, the Earth let go, the next topic. Globe on the left and map on the right are diagrams (not
   mirrored); reading-order layouts (the address card, readouts, the inset, the takeaways) use X() / RX(); in English the side view
   of A stands on the right of the frame, its readouts on the left. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 3 · TOPIC 1 · SUMMARY': 'פרק 3 · נושא 1 · סיכום', 'Nadir, zenith and the ground track': 'נדיר, זניט ועקבת הקרקע',
  'Where is the satellite relative to the ground, and what line does it draw on it?': 'איפה הלוויין נמצא ביחס לקרקע, ואיזה קו הוא משרטט עליה?',
  'off-nadir angle': 'זווית מהנדיר', '372 km': '372 ק״מ', 'nadir': 'נדיר', 'zenith': 'זניט', 'sub-satellite point': 'נקודת תת-הלוויין',
  'height': 'גובה', '786 km': '786 ק״מ',
  'address': 'כתובת', 'latitude': 'קו רוחב', 'longitude': 'קו אורך', '32° north': '32° צפון', '35° east': '35° מזרח',
  'ground track': 'עקבת הקרקע', 'Earth stopped': 'כדור הארץ נעצר', 'Earth turning': 'כדור הארץ מסתובב',
  'north of the equator': 'צפונה מקו המשווה', 'south of the equator': 'דרומה מקו המשווה', 'northernmost point': 'הנקודה הצפונית ביותר',
  'due east': 'מזרחה', 'equatorial plane': 'מישור קו המשווה', 'orbital plane': 'מישור המסלול', 'inclination': 'נטייה',
  'highest latitude = inclination': 'קו הרוחב הגבוה ביותר = הנטייה', 'south': 'דרום',
  'space station · 51.6°': 'תחנת החלל · 51.6°', 'polar orbit': 'מסלול קוטבי', 'retrograde orbit': 'מסלול נסוג',
  'nadir: straight down from the satellite': 'נדיר: מהלוויין ישר למטה', 'zenith: straight up from the observer': 'זניט: מהצופה ישר למעלה',
  'ground track: a tilted circle on the globe': 'עקבת הקרקע: עיגול נטוי על הכדור', 'and a wave on the flat map': 'וגל על המפה השטוחה',
  'inclination = highest latitude': 'הנטייה = קו הרוחב הגבוה ביותר', 'retrograde orbit: 180° minus the inclination': 'במסלול נסוג: 180° פחות הנטייה',
  "The Earth's rotation and the shift of the track": 'סיבוב כדור הארץ והזזת העקבה'
});
const ST = stillTrack(INC_ISS, -40);                 // the track of section C: northbound over the equator at 40° W, top of the hill at 50° E
const EA = { cx: 760, cy: 430, R: 170, rs: 300 };    // the side view of A: the Earth (centre at X(cx)) and the satellite's distance from the centre (px)
const OFF = 25;                                      // the off-nadir angle of a5 (drawn as is; the tag says not to scale)
const on = (cx, cy, r, deg) => polar(cx, cy, r, deg * D2R);
const fmtInc = (v) => Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1);
const latLbl = (v, ns) => fmtInc(v) + '° ' + T(ns > 0 ? 'north' : 'south');
function ping(x, y, t, t0, col, r) { const u = lin(t, t0, 0.8); if (u <= 0 || u >= 1) return; circle(x, y, 8 + (r || 30) * u, rgba(col || C.star, 1 - u), 2.5); }
function plin(t, knots) {
  if (t <= knots[0][0]) return knots[0][1];
  for (let i = 1; i < knots.length; i++) if (t <= knots[i][0]) return mixN(knots[i - 1][1], knots[i][1], (t - knots[i - 1][0]) / (knots[i][0] - knots[i - 1][0]));
  return knots[knots.length - 1][1];
}

/* ------------------------------------------------------------------ S: title */
function sceneS(t) {
  topicTitleFit(t, 0.3, S('a1') - 0.1, 'CHAPTER 3 · TOPIC 1 · SUMMARY', 'Nadir, zenith and the ground track', 'Where is the satellite relative to the ground, and what line does it draw on it?');
  // under the question, one lap of a still track draws from west to east: the line of this topic
  grp(window01(t, S('s1') + 0.8, S('a1') - 0.1, 0.6, 0.5), () => {
    const p = smooth(t, S('s1') + 1.0, DD('s1') - 1.6), N = ST.pts.length - 1, n = Math.round(N * p), x0 = 300, w = 680, y0 = 548, amp = 34;
    const P = (i) => [x0 + w * i / N, y0 - amp * ST.pts[i][0] / INC_ISS];
    line(x0, y0, x0 + w, y0, rgba(C.ink2, 0.35), 1);
    ctx.save(); ctx.strokeStyle = rgba(C.b, 0.8); ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath();
    for (let i = 0; i <= n; i++) { const q = P(i); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
    ctx.stroke(); ctx.restore();
    const q = P(n); subDot(q[0], q[1]);
  });
}

/* ------------------------------------------------------------------ A: nadir, sub-satellite point, zenith, the off-nadir angle */
const OBS = [   // the observers of a3 and a4: [angle from the sub-satellite point (deg, + to the right), appears at, slides to 0]
  () => [45, S('a3') + 0.3, false], () => [-20, cue('a4', 0) - 0.1, true], () => [70, cue('a4', 0) + 0.05, false]
];
function obsAngle(t, i) {
  const [a0, , slide] = OBS[i]();
  return slide ? a0 * (1 - smooth(t, cue('a4', 1), 2.2)) : a0;
}
function viewAngle(t) {           // the line of view: straight down, swings 25° right in a5, then 20° left in a7
  return OFF * smooth(t, cue('a5', 0) - 0.05, 1.3) - (OFF + 20) * smooth(t, S('a7') + 1.5, 1.1);
}
function hitPoint(ang) {          // where a line from the satellite, ang degrees off the nadir (+ right), meets the Earth
  const { cy, R, rs } = EA, cx = X(EA.cx), ux = Math.sin(ang * D2R), uy = Math.cos(ang * D2R);
  const b = -rs * uy, s = -b - Math.sqrt(Math.max(0, b * b - (rs * rs - R * R)));
  return [cx + ux * s, cy - rs + uy * s];
}
function sceneA(t) {
  const { cy, R, rs } = EA, cx = X(EA.cx), a1 = S('a1'), a5 = S('a5'), a6 = S('a6'), a7 = S('a7');
  const th = -24 * (1 - smooth(t, a1 + 0.1, cue('a1', 0) - a1 - 0.4)), SP = on(cx, cy, rs, th);
  // the orbit (its top) and the Earth
  ctx.save(); ctx.strokeStyle = rgba(C.you, 0.35); ctx.lineWidth = 1.6; ctx.setLineDash([5, 7]); ctx.beginPath(); ctx.arc(cx, cy, rs, (-90 - 62) * D2R, (-90 + 62) * D2R); ctx.stroke(); ctx.restore();
  earth(cx, cy, R);
  const G0 = [cx, cy - R];
  // a5 to a7: the line of view and its angle
  const va = viewAngle(t), vis = fade(t, a5 + 0.7, 0.4);
  if (vis > 0) grp(vis, () => {
    const hp = hitPoint(va);
    line(SP[0], SP[1] + 6, hp[0], hp[1], C.b, 2.6);
    const ap = fade(t, cue('a5', 0) + 0.1, 0.3) * fadeOut(t, a7 + 1.3, 0.3);
    grp(ap, () => {
      angleArc(SP[0], SP[1], 62, Math.PI - va * D2R, Math.PI, C.star);
      plate('off-nadir angle', SP[0] + 82, SP[1] + 50, C.star, 20, 'left');
    });
    grp(fade(t, a7 + 2.4, 0.3), () => { angleArc(SP[0], SP[1], 62, Math.PI, Math.PI - va * D2R, C.star); });
    // a6: the distance along the ground, 372 km
    grp(fade(t, cue('a6', 1) - 0.1, 0.4) * fadeOut(t, a7 + 1.2, 0.4), () => {
      const g1 = Math.atan2(hp[0] - cx, cy - hp[1]) / D2R, k = smooth(t, cue('a6', 1) - 0.1, 0.7), rr = R + 16;
      ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(cx, cy, rr, -Math.PI / 2, (-90 + g1 * k) * D2R); ctx.stroke(); ctx.restore();
      const e0 = on(cx, cy, rr, 0), e1 = on(cx, cy, rr, g1 * k);
      G3.head(ctx, e0[0], e0[1], Math.PI, C.text, 8); if (k > 0.9) G3.head(ctx, e1[0], e1[1], g1 * D2R, C.text, 8);
      line(hp[0], hp[1], e1[0], e1[1], rgba(C.text, 0.5), 1);
      grp(k, () => { const lp = on(cx, cy, R - 46, 22); plate('372 km', lp[0], lp[1], C.text, 19); });
    });
    // a7: a picture is taken where the view meets the ground, also on the other side
    [[a7 + 0.3, OFF], [a7 + 2.75, -20]].forEach(([t0, ang]) => {
      const q = hitPoint(ang), fl = 1 - lin(t, t0, 0.9);
      grp(fade(t, t0, 0.15), () => cameraFrame(q[0], q[1] - 2, 0.9, 1, t >= t0 ? fl : 0));
    });
  });
  // the nadir: from the satellite straight down to the centre of the Earth
  const np = smooth(t, cue('a1', 0) - 0.1, 1.1);
  arrowP(SP[0], SP[1] + 8, cx, cy, np, C.a, 3);
  if (np > 0.95) dot(cx, cy, 4, C.a);
  grp(fade(t, cue('a1', 1) - 0.1, 0.35) * fadeOut(t, a7 + 1.2, 0.4), () => plate('nadir', cx - 14, 196, C.a, 22, 'right'));
  // the observers and their zeniths (a3, a4); they leave in a5 (the first stays, dimmed)
  OBS.forEach((f, i) => {
    const [, t0] = f(), ang = obsAngle(t, i);
    const a = fade(t, t0, 0.4) * (i === 0 ? 1 - 0.6 * smooth(t, a5, 0.6) : fadeOut(t, a5, 0.5));
    if (a <= 0) return;
    grp(a, () => {
      const F0 = on(cx, cy, R, ang);
      if (i === 0) grp(fade(t, t0 + 0.9, 0.3), () => { const k = smooth(t, t0 + 0.9, 1.0), q = on(cx, cy, R * (1 - k), ang); line(F0[0], F0[1], q[0], q[1], rgba(C.ink2, 0.45), 1.4, [4, 5]); dot(cx, cy, 3.5, C.ink2); });
      observer(F0[0], F0[1], ang, C.c, 1);
      const ts = i === 0 ? cue('a3', 0) - 0.1 : t0 + 0.1, k = smooth(t, ts, 0.8);
      const A = on(cx, cy, R + 48, ang), B = on(cx, cy, R + 156, ang), al = i === 1 ? smooth(t, cue('a4', 1) + 1.6, 0.6) : 0;
      arrowP(A[0], A[1], B[0], B[1], k, mix(C.c, '#d8fff0', al), 3 + al);
      if (i === 0) grp(fade(t, cue('a3', 1) - 0.1, 0.35) * fadeOut(t, a5, 0.4), () => plate('zenith', B[0] + 14, B[1] - 4, C.c, 22, 'left'));
      if (i === 1) ping(SP[0], SP[1], t, cue('a4', 1) + 2.2, C.c, 34);
    });
  });
  // a2: a pulse runs down the nadir, then the sub-satellite point
  if (t > S('a2') && t < cue('a2', 0)) { const u = ((t - S('a2')) / 1.0) % 1; dot(cx, mixN(SP[1] + 10, G0[1], u), 4, rgba(C.a, 1 - u * 0.6)); }
  const sp = pop(t, cue('a2', 0) - 0.05, 0.4);
  popAt(sp, G0[0], G0[1], () => subDot(G0[0], G0[1]));
  ping(G0[0], G0[1], t, cue('a2', 0) - 0.05, C.star, 26);
  grp(fade(t, cue('a2', 0) + 0.1, 0.35) * fadeOut(t, a5 + 0.2, 0.4), () => plate('sub-satellite point', cx + 22, G0[1] - 26, C.star, 19, 'left'));
  // a2: the inset of Cyprus, the same gold dot
  const ip = pop(t, cue('a2', 1) - 0.1, 0.45);
  const ix0 = RX(980, 260), iy0 = HE ? 40 : 28;      // the inset, on the side away from the readouts (in English, a little higher: the zenith label)
  popAt(ip, ix0 + 130, iy0 + 73, () => grp(fadeOut(t, S('a5'), 0.5), () => {
    const M = worldMap(ix0, iy0, 260, 146, { window: { lon0: 8, lon1: 58, lat0: 20, lat1: 48 }, landA: 1 });
    const c = CITY.cyprus, x = M.X(c[1]), y = M.Y(c[0]);
    subDot(x, y); plate(c[2], x, y + 26, C.text, 17);
  }));
  // the satellite
  sat(SP[0], SP[1], 1);
  // a6: the readouts, on the reading side
  grp(fade(t, a6 + 0.3, 0.4) * fadeOut(t, S('T1'), 0.3), () => readout(T('height'), T('786 km'), X(260), 210, C.text, 210));
  grp(fade(t, cue('a6', 0) - 0.1, 0.4) * fadeOut(t, a7 + 1.3, 0.3), () => readout(T('off-nadir angle'), '25°', X(260), 330, C.star, 210));
}

/* ------------------------------------------------------------------ B: the address of a point */
const GB = { x: 640, y: 320, r: 210 };
function gbPos(t) {               // b1 to b3: the globe in the middle; b4: it moves left and the map comes in
  const k = smooth(t, S('b4') - 0.1, 1.0);
  return { x: mixN(GB.x, 300, k), y: mixN(GB.y, 320, k), r: mixN(GB.r, 180, k), lon0: mixN(6, 30, smooth(t, S('T1'), cue('b1', 0) - S('T1') - 0.3)) };
}
function bDot(t) {                // the point of b1 and b2 (Cyprus) moves to Tel Aviv in b3
  const k = smooth(t, S('b3') + 0.1, cue('b3', 0) - S('b3') - 0.3), c = CITY.cyprus, v = CITY.telaviv;
  return [mixN(c[0], v[0], k), mixN(c[1], v[1], k)];
}
const parallel = (lat, l0, l1) => { const p = []; for (let lo = l0; lo <= l1 + 1e-6; lo += 2) p.push([lat, lo]); return p; };
const meridian = (lon, a0, a1) => { const p = []; const st = a1 >= a0 ? 2 : -2; for (let la = a0; st > 0 ? la <= a1 + 1e-6 : la >= a1 - 1e-6; la += st) p.push([la, lon]); if (p.length && p[p.length - 1][0] !== a1) p.push([a1, lon]); return p; };
const part = (pts, p) => pts.slice(0, Math.max(0, Math.round((pts.length - 1) * clamp(p))) + 1);
function sceneB(t) {
  if (t >= S('T2')) { grp(fadeOut(t, S('T2'), 0.5), () => worldMap(560, 165, 620, 310, {})); return; }
  const P = gbPos(t), b4 = S('b4');
  const merA = window01(t, cue('b4', 0) - 0.2, S('T2') + 0.1, 0.4, 0.5);
  const G = globe3(P.x, P.y, P.r, { lat0: 25, lon0: P.lon0 }, { gridA: 1 + 1.4 * merA });
  const d = bDot(t), outB = fadeOut(t, b4, 0.5);
  // b2: the equator and the parallel (latitude), Greenwich and the meridian (longitude)
  const la = smooth(t, cue('b2', 0) - 0.1, 1.0), lo = smooth(t, cue('b2', 1) - 0.1, 1.0);
  grp(outB, () => {
    ctx.save(); ctx.beginPath(); ctx.arc(P.x, P.y, P.r, 0, 2 * Math.PI); ctx.clip();
    if (la > 0) { G.path(part(parallel(0, -180, 180), la), rgba(C.ink2, 0.9), 2); G.path(part(parallel(d[0], -180, 180), la), rgba(C.a, 0.85), 2); }
    if (lo > 0) { G.path(part(meridian(0, -88, 88), lo), rgba(C.ink2, 0.9), 2); G.path(part(meridian(d[1], -88, 88), lo), rgba(C.c, 0.85), 2); }
    ctx.restore();
    if (la > 0) G.path(part(meridian(d[1], 0, d[0]), smooth(t, cue('b2', 0) + 0.5, 0.8)), C.a, 4.5);
    if (lo > 0) G.path(part(parallel(0, 0, d[1]), smooth(t, cue('b2', 1) + 0.5, 0.8)), C.c, 4.5);
    grp(fade(t, cue('b2', 0) + 1.1, 0.4), () => { const q = G.P(d[0] * 0.5, d[1], 1); plate('latitude', q.x + 16, q.y, C.a, 20, 'left'); });
    grp(fade(t, cue('b2', 1) + 1.1, 0.4), () => { const q = G.P(0, d[1] * 0.5, 1); plate('longitude', q.x, q.y + 26, C.c, 20); });
  });
  // the point (Cyprus, then Tel Aviv)
  const q = G.P(d[0], d[1], 1);
  grp(outB, () => {
    subDot(q.x, q.y);
    grp(fade(t, cue('b3', 0) - 0.3, 0.4), () => plate(CITY.telaviv[2], q.x - 16, q.y + 22, C.text, 17, 'right'));
  });
  // the address card, on the reading side
  const cp = pop(t, cue('b1', 0) - 0.1, 0.4), cw = 300, cx0 = RX(95, cw), cy0 = 150;
  if (t < b4 + 0.6) popAt(cp, cx0 + cw / 2, cy0 + 90, () => grp(outB, () => {
    line(HE ? cx0 : cx0 + cw, cy0 + 96, q.x + (HE ? 12 : -12), q.y, rgba(C.star, 0.6), 1.5, [4, 4]);
    card(cx0, cy0, cw, 180, C.hair2, 'f0');
    lbl('address', cx0 + cw / 2, cy0 + 36, C.text, 26);
    const rows = [[T('latitude'), C.a, T('32° north'), cue('b2', 0), cue('b3', 0)], [T('longitude'), C.c, T('35° east'), cue('b2', 1), cue('b3', 1)]];
    rows.forEach(([nm, col, val, tn, tv], i) => {
      const y = cy0 + 92 + i * 52, xr = HE ? cx0 + cw - 24 : cx0 + 24, xv = HE ? cx0 + 24 : cx0 + cw - 24;
      grp(0.35 + 0.65 * fade(t, tn, 0.4), () => text(nm, xr, y, fade(t, tn, 0.4) > 0.5 ? col : C.muted, F.UI(22, 700), AL('left')));
      const vp = pop(t, tv - 0.05, 0.4);
      if (t < tv - 0.05) text('?', xv, y, C.star, F.UI(26, 800), AL('right'));
      else popAt(vp, xv + (HE ? 50 : -50), y, () => text(val, xv, y, C.star, F.UI(24, 700), AL('right')));
    });
  }));
  // b4: the meridians meet at the pole on the globe, stay parallel on the map; a small circle near 70° is stretched
  const mp = fade(t, b4 + 0.5, 0.6);
  if (mp > 0) {
    const M = worldMap(560, 165, 620, 310, { a: mp });
    grp(mp * fadeOut(t, S('T2') - 0.3, 0.3), () => {
      const k1 = smooth(t, cue('b4', 0), 1.4), k2 = smooth(t, cue('b4', 1), 1.2);
      [0, 60].forEach((lon) => {
        grp(fade(t, cue('b4', 0) - 0.2, 0.4), () => {
          G.path(meridian(lon, 0, 90), C.text, 2);
          const g = G.P(90 * k1, lon, 1); dot(g.x, g.y, 5, C.star);
        });
        grp(fade(t, cue('b4', 1) - 0.2, 0.4), () => {
          line(M.X(lon), M.Y(84), M.X(lon), M.Y(0), C.text, 2);
          dot(M.X(lon), M.Y(84 * k2), 5, C.star);
        });
      });
      ping(G.P(90, 0, 1).x, G.P(90, 0, 1).y, t, cue('b4', 0) + 1.35, C.star, 26);
      grp(fade(t, cue('b4', 1) + 0.6, 0.4), () => [0, 60].forEach((lat) => dim(M.X(0), M.Y(lat), M.X(60), M.Y(lat), smooth(t, cue('b4', 1) + 0.6, 0.6), null, 0, 0, null, null, C.star)));
      // the circle near latitude 70: small on the globe, a wide oval on the map
      grp(fade(t, cue('b4', 2) - 0.1, 0.4), () => {
        const cap = G3.capPts(70, 115, 7 * D2R, 6);
        ctx.save(); ctx.beginPath(); cap.forEach((c, i) => { const g = G.P(c[0], c[1], 1); i ? ctx.lineTo(g.x, g.y) : ctx.moveTo(g.x, g.y); }); ctx.closePath();
        ctx.fillStyle = rgba(C.you, 0.3); ctx.fill(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        const sm = smooth(t, cue('b4', 2) + 0.2, 0.8);
        M.clip(() => { ctx.save(); ctx.beginPath(); cap.forEach((c, i) => { const x = M.X(c[1]), y = M.Y(c[0]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath();
          ctx.globalAlpha *= sm; ctx.fillStyle = rgba(C.you, 0.3); ctx.fill(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); });
        const xs = cap.map((c) => M.X(c[1])), x0 = Math.min(...xs), x1 = Math.max(...xs);
        grp(sm, () => { arrow((x0 + x1) / 2, M.Y(60) + 4, x0 - 6, M.Y(60) + 4, C.star, 2); arrow((x0 + x1) / 2, M.Y(60) + 4, x1 + 6, M.Y(60) + 4, C.star, 2); });
      });
    });
  }
}

/* ------------------------------------------------------------------ C: the ground track, a circle on the globe and a wave on the map */
const CW = 12;                    // degrees of the orbit per second of video while the satellite runs (c1, c2)
const uC = (t) => -30 + CW * (t - S('c1'));
const MAPC = { x: 560, y: 165, w: 620, h: 310 };
function gcPos(t) {               // the globe of C: in the middle (c1, c2), then on the left for the unrolling (c3 to c5)
  const k = smooth(t, E('c2') - 1.0, 0.9), from = smooth(t, S('T2'), 0.8);
  const x0 = mixN(300, 640, from), r0 = mixN(180, 200, from);
  return { x: mixN(x0, 300, k), y: 320, r: mixN(r0, 180, k), lon0: mixN(30, 0, from), lat0: mixN(25, 20, from) };
}
function trackSoFar(t) {          // the part of the still track the sub-satellite point has drawn: from [נעה] on, closing at [עיגול]
  const u0 = uC(cue('c1', 0)), tc = cue('c2', 1) - 0.1;
  if (t < cue('c1', 0)) return null;
  const uh = uC(Math.min(t, tc)), close = smooth(t, tc, 1.3), u1 = mixN(uh, u0 + 360, close), pts = [];
  for (let u = u0; u <= u1 + 1e-6; u += 2) pts.push(G3.sub(ST.o, u));
  pts.push(G3.sub(ST.o, u1));
  return pts;
}
const ptsU = (u0, u1) => { const p = []; for (let u = u0; u <= u1 + 1e-6; u += 2) p.push(G3.sub(ST.o, u)); return p; };
function sceneC(t) {
  const P = gcPos(t), c3 = S('c3'), c5 = S('c5');
  const G = globe3(P.x, P.y, P.r, { lat0: P.lat0, lon0: P.lon0 });
  const tp = trackSoFar(t), done = t >= cue('c2', 1) + 1.3;
  const node = ST.o.lon0, rho = 1.12;
  // the ring and the satellite (c1 to c3), with its nadir down to the gold dot
  const ringA = fade(t, S('c1') + 0.1, 0.5) * fadeOut(t, cue('c3', 0) - 0.2, 0.5);
  const u = uC(Math.min(t, c3 + 0.5)), s = G3.sub(ST.o, u);
  // equator, bright in c4
  const eqA = 0.35 + 0.65 * window01(t, S('c4') + 0.1, E('c5') + 1, 0.4, 0.4);
  ctx.save(); ctx.beginPath(); ctx.arc(P.x, P.y, P.r, 0, 2 * Math.PI); ctx.clip(); G.path(parallel(0, -180, 180), rgba(C.ink2, eqA), 1.6); ctx.restore();
  if (tp) surfPath(G, tp, C.b, 3, done ? 0.4 : 0.0);
  // c4: the northern half, then the southern half, light up
  const hN = window01(t, cue('c4', 0) - 0.1, cue('c4', 0) + 2.8, 0.3, 0.5), hS = window01(t, cue('c4', 1) - 0.1, cue('c4', 1) + 2.6, 0.3, 0.5);
  if (hN > 0) grp(hN, () => surfPath(G, ptsU(0, 180), C.star, 4.5, 0.6));
  if (hS > 0) grp(hS, () => surfPath(G, ptsU(180, 360), C.star, 4.5, 0.6));
  if (ringA > 0) grp(ringA, () => {
    ringOn(G, INC_ISS, node, rho, rgba(C.you, 0.5), 1.6, 0.25);
    const Q = G.P(s[0], s[1], 1);
    if (t >= cue('c1', 0) - 0.2 && Q.z >= 0) nadirOn(G, s[0], s[1], rho, C.a, fade(t, cue('c1', 0) - 0.2, 0.3));
    satOn(G, s[0], s[1], rho);
  });
  grp(fade(t, cue('c1', 1) - 0.1, 0.4) * fadeOut(t, cue('c2', 1), 0.4), () => {
    const m = G3.sub(ST.o, (uC(cue('c1', 0)) + uC(cue('c1', 1))) / 2), g = G.P(m[0], m[1], 1);
    plate('ground track', g.x, g.y + 28, C.b, 21);
  });
  // c2: the Earth is held still
  const pc = pop(t, cue('c2', 0) - 0.05, 0.4);
  popAt(pc, P.x, 56, () => grp(fadeOut(t, c3 + 0.2, 0.4), () => stateChip('Earth stopped', P.x, 56, 'pause')));
  // c3: the globe opens into the map (the globe stays); the real map takes over when the copy lands
  const t0 = cue('c3', 0) - 0.05, up = lin(t, t0, 1.5), landed = fade(t, t0 + 1.3, 0.4);
  let M = null;
  if (t >= t0 - 0.05) {
    if (landed > 0) M = worldMap(MAPC.x, MAPC.y, MAPC.w, MAPC.h, { a: landed });
    else M = { X: (lon) => MAPC.x + (lon + 180) / 360 * MAPC.w, Y: (lat) => MAPC.y + (90 - lat) / 180 * MAPC.h, box: MAPC };
    if (landed < 1) grp(1 - landed, () => unroll(up, G, M, UNROLL_BASE().concat([{ pts: ST.pts, col: C.b, w: 3 }])));
    if (landed > 0) grp(landed, () => {
      const eq = 0.35 + 0.65 * window01(t, S('c4') + 0.1, E('c5') + 1, 0.4, 0.4);
      line(MAPC.x, M.Y(0), MAPC.x + MAPC.w, M.Y(0), rgba(C.ink2, eq), 1.6);
      M.track(ST.pts, C.b, 3);
      if (hN > 0) grp(hN, () => M.track(ptsU(0, 180), C.star, 4.5));
      if (hS > 0) grp(hS, () => M.track(ptsU(180, 360), C.star, 4.5));
      grp(hN, () => plate('north of the equator', M.X(50), M.Y(INC_ISS) - 26, C.star, 19));
      grp(hS, () => plate('south of the equator', M.X(-130), M.Y(-INC_ISS) + 26, C.star, 19));
    });
    // [גל]: three matching points on the circle and on the wave
    const cn = fade(t, cue('c3', 1) - 0.1, 0.3) * fadeOut(t, S('c4') + 0.4, 0.5);
    if (cn > 0) [0, 60, 112].forEach((uu, i) => {
      const k = smooth(t, cue('c3', 1) - 0.1 + i * 0.25, 0.6), q = G3.sub(ST.o, uu), g = G.P(q[0], q[1], 1), mx = M.X(q[1]), my = M.Y(q[0]);
      grp(cn, () => { line(g.x, g.y, mixN(g.x, mx, k), mixN(g.y, my, k), rgba(C.text, 0.55), 1.4, [4, 5]); dot(g.x, g.y, 5, C.b); circle(g.x, g.y, 8, C.text, 1.2); if (k > 0.95) { dot(mx, my, 5, C.b); circle(mx, my, 8, C.text, 1.2); } });
    });
  }
  // c5: the gold dot runs up the wave and slows at the top of the hill; there it moves due east
  if (t >= c5 - 0.2 && M) {
    const k = eo3(lin(t, cue('c5', 0), 3.6)), uu = mixN(-40, 90, k), q = G3.sub(ST.o, uu), a = fade(t, c5 - 0.1, 0.3);
    grp(a, () => {
      const g = G.P(q[0], q[1], 1); if (g.z >= 0) subDot(g.x, g.y);
      subDot(M.X(q[1]), M.Y(q[0]));
      const top = [M.X(50), M.Y(INC_ISS)];
      grp(fade(t, cue('c5', 0) + 3.0, 0.4), () => { line(top[0], MAPC.y - 10, top[0], top[1] - 14, rgba(C.star, 0.6), 1.2, [3, 4]); plate('northernmost point', top[0], MAPC.y - 28, C.star, 20); });
      grp(fade(t, cue('c5', 1) - 0.1, 0.3), () => { arrowP(top[0] + 12, top[1], top[0] + 86, top[1], smooth(t, cue('c5', 1) - 0.1, 0.5), C.text, 3); plate('due east', top[0] + 96, top[1], C.text, 20, 'left'); });
    });
  }
}

/* ------------------------------------------------------------------ D: the inclination sets the band */
const MD = { x: 160, y: 70, w: 960, h: 480 };
function incD(t) {                // the inclination on the map: 51.6 (d2 to d4), 0, 90 (d5), 120 (d6, d7)
  return plin(t, [[cue('d5', 0) - 0.1, INC_ISS], [cue('d5', 0) + 1.2, 0], [cue('d5', 1) - 0.1, 0], [cue('d5', 1) + 1.7, 90],
    [S('d6') + 0.2, 90], [cue('d6', 0) + 0.6, 120]]);
}
const reachD = (inc) => inc <= 90 ? inc : 180 - inc;
function sideD(t) {               // d1: the two planes seen edge-on
  const cx = 640, cy = 330, R = 150, L = 330, i = INC_ISS * D2R, ux = Math.cos(i), uy = -Math.sin(i);
  const k1 = smooth(t, S('d1') + 0.2, 0.8), k2 = smooth(t, S('d1') + 1.0, 0.9);
  line(cx, cy - R - 60, cx, cy + R + 50, rgba(C.muted, 0.5), 1.2, [4, 6]);
  // the far half of the orbit line (behind the Earth), then the Earth, then the near half
  grp(k2, () => line(cx - L * ux * k2, cy - L * uy * k2, cx, cy, rgba(C.you, 0.35), 2.2));
  earth(cx, cy, R);
  line(cx - L * k1, cy, cx + L * k1, cy, C.ink2, 2);
  grp(k2, () => line(cx, cy, cx + L * ux * k2, cy + L * uy * k2, C.you, 2.4));
  grp(fade(t, S('d1') + 0.6, 0.4), () => lbl('equatorial plane', cx + L, cy + 26, C.ink2, 19, 'right'));
  grp(fade(t, S('d1') + 1.6, 0.4), () => lbl('orbital plane', cx + L * ux + 16, cy + L * uy + 4, C.you, 19, 'left'));
  // the satellite goes round, seen edge-on: back and forth along the line, hidden behind the Earth
  const ph = (t - S('d1')) * 1.1, sx = 290 * Math.cos(ph), depth = Math.sin(ph);
  if (!(Math.abs(sx) < R && depth < 0)) grp(fade(t, S('d1') + 1.6, 0.4), () => sat(cx + sx * ux, cy + sx * uy, 1));
  const ap = smooth(t, cue('d1', 0) - 0.1, 0.8);
  grp(ap, () => { angleArc(cx, cy, 100, Math.PI / 2, Math.PI / 2 - i, C.star, ap); const q = on(cx, cy, 128, 90 - INC_ISS / 2); plate('inclination', q[0] + 4, q[1], C.star, 22, 'left'); });
}
function mapD(t) {
  const d2 = S('d2'), inc = incD(t), r = reachD(inc), st = stillTrack(Math.min(inc, 179.9), -90);
  st.pts = st.pts.filter((q) => Math.abs(q[0]) < 88.5);   // near a pole the track turns through every longitude: break it there
  const M = worldMap(MD.x, MD.y, MD.w, MD.h, {});
  const hatch = fade(t, cue('d2', 1) - 0.1, 0.5) * fadeOut(t, S('d5'), 0.5) + fade(t, cue('d7', 0) - 0.1, 0.5);
  if (hatch > 0) hatchBeyond(M, r, C.d, hatch);
  const band = fade(t, cue('d3', 0) - 0.1, 0.6);
  if (band > 0) latBand(M, r, C.b, 0.11 * band);
  line(MD.x, M.Y(0), MD.x + MD.w, M.Y(0), rgba(C.ink2, 0.5), 1.2);
  // the track and its direction
  const tw = smooth(t, d2 - 0.1, 1.0), n = Math.max(2, Math.round((st.pts.length - 1) * tw));
  M.track(st.pts.slice(0, n), C.b, 3);
  const ah = fade(t, S('d3') + 0.4, 0.5), flip = window01(t, cue('d6', 1) - 0.1, cue('d6', 1) + 1.6, 0.2, 0.5);
  if (ah > 0 && tw >= 1) grp(ah, () => arrowHeads(M, st.pts, mix(C.b, C.star, flip), 8, 9 + 5 * flip));
  // the gold dot runs along the track (d3 on)
  const dA = fade(t, S('d3') + 0.2, 0.4);
  if (dA > 0 && tw >= 1) { const q = G3.sub(st.o, ((t - S('d3')) * 40) % 360); grp(dA, () => subDot(M.X(q[1]), M.Y(q[0]))); }
  // the highest latitude: dashed lines and their labels
  const lp = fade(t, cue('d2', 0) - 0.1, 0.4);
  if (lp > 0) {
    const pulse = window01(t, cue('d7', 0) - 0.1, cue('d7', 0) + 1.4, 0.2, 0.5);
    grp(lp, () => { latLine(M, r, null, mix(C.a, C.text, pulse), 'right'); latLine(M, -r, null, mix(C.a, C.text, pulse), 'right'); });
    const xr = HE ? MD.x + MD.w - 10 : MD.x + 10, al = AL('left');     // the labels sit at the reading side of the map
    grp(lp * fadeOut(t, cue('d3', 0) - 0.3, 0.3), () => plate('highest latitude = inclination', xr, M.Y(r) - 17, C.a, 18, al));
    grp(fade(t, cue('d3', 0) - 0.1, 0.4) * fadeOut(t, S('d5'), 0.3), () => { plate(latLbl(r, 1), xr, M.Y(r) - 17, C.a, 18, al); plate(latLbl(r, -1), xr, M.Y(-r) + 17, C.a, 18, al); });
    grp(fade(t, cue('d7', 0) - 0.1, 0.4), () => { plate(latLbl(r, 1), xr, M.Y(r) - 17, C.text, 18, al); plate(latLbl(r, -1), xr, M.Y(-r) + 17, C.text, 18, al); });
  }
  // d4: London on the edge, Oslo outside
  grp(fade(t, cue('d4', 0) - 0.1, 0.35) * fadeOut(t, S('d5') + 0.2, 0.4), () => cityDot(M, 'london', 'left'));
  grp(fade(t, cue('d4', 1) - 0.1, 0.35) * fadeOut(t, S('d5') + 0.2, 0.4), () => cityDot(M, 'oslo', 'right'));
  // the inclination chip, on the reading side
  grp(fade(t, S('d3') + 0.2, 0.4), () => {
    const s = t < S('d5') ? T('space station · 51.6°') : T('inclination') + ' · ' + fmtInc(inc) + '°';
    chip(s, HE ? MD.x + MD.w - 12 : MD.x + 12, MD.y + 34, C.star, HE ? 'right' : 'left');
  });
  // labels of d5 and d6, low in the middle
  grp(fade(t, cue('d5', 1) + 1.5, 0.4) * fadeOut(t, S('d6') + 0.3, 0.3), () => plate('polar orbit', 640, 522, C.text, 22));
  grp(fade(t, cue('d6', 2) - 0.1, 0.4), () => plate('retrograde orbit', 640, 522, C.text, 22));
  // d7: 180° − 120° = 60°
  grp(fade(t, cue('d7', 0) + 0.1, 0.4), () => formulaCard(['180°', '−', '120°', '=', '60°'], 640, 114, 32, C.text));
}
function sceneD(t) {
  const d2 = S('d2');
  if (t < d2 + 0.3) grp(fadeOut(t, d2 - 0.3, 0.5), () => sideD(t));
  if (t >= d2 - 0.4) grp(fade(t, d2 - 0.3, 0.5), () => mapD(t));
}

/* ------------------------------------------------------------------ E: three things to take away, the Earth let go */
function iconNadir(x, y, k) {
  sat(x - 22, y - 30, 1); arrowP(x - 22, y - 22, x - 22, y + 30, smooth(k, 0, 0.7), C.a, 2.5);
  observer(x + 24, y + 30, 0, C.c, 0.8); arrowP(x + 24, y - 4, x + 24, y - 42, smooth(k, 0.6, 0.7), C.c, 2.5);
  line(x - 46, y + 31, x + 46, y + 31, C.ink2, 1.4);
}
function iconTrack(x, y, k) {
  const G = globe3(x - 22, y, 26, { lat0: 20, lon0: 0 }, { gridA: 0.6, coastA: 0.5 });
  surfPath(G, ST.pts, C.b, 2, 0.35);
  const w = 46, x0 = x + 8;
  ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath();
  ST.pts.forEach((q, i) => { const px = x0 + w * i / (ST.pts.length - 1), py = y - 16 * q[0] / INC_ISS; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); });
  ctx.stroke(); ctx.restore(); line(x0, y, x0 + w, y, rgba(C.ink2, 0.5), 1);
  const i = Math.floor(((k * 0.35) % 1) * (ST.pts.length - 1)), q = ST.pts[i];
  dot(x0 + w * i / (ST.pts.length - 1), y - 16 * q[0] / INC_ISS, 3.5, C.you);
}
function iconBand(x, y, k) {
  ctx.save(); rrect(x - 50, y - 28, 100, 56, 4); ctx.fillStyle = C.sky; ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  ctx.fillStyle = rgba(C.b, 0.2); ctx.fillRect(x - 50, y - 16, 100, 32);
  line(x - 50, y - 16, x + 50, y - 16, C.a, 1.4, [4, 3]); line(x - 50, y + 16, x + 50, y + 16, C.a, 1.4, [4, 3]);
  ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const px = x - 50 + 100 * i / 40, py = y - 16 * Math.sin(i / 40 * 2 * Math.PI); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.stroke(); ctx.restore();
  const f = (k * 0.35) % 1; dot(x - 50 + 100 * f, y - 16 * Math.sin(f * 2 * Math.PI), 3.5, C.you);
}
function sceneE(t) {
  const e5 = S('e5');
  const items = [
    (x, y) => { itemText('nadir: straight down from the satellite', x, y - 20, C.text, 30); itemText('zenith: straight up from the observer', x, y + 24, C.ink2, 26); iconNadir(X(1130), y, t - S('e2')); },
    (x, y) => { itemText('ground track: a tilted circle on the globe', x, y - 20, C.text, 30); itemText('and a wave on the flat map', x, y + 24, C.ink2, 26); iconTrack(X(1130), y, t - S('e3')); },
    (x, y) => { itemText('inclination = highest latitude', x, y - 20, C.text, 30); itemText('retrograde orbit: 180° minus the inclination', x, y + 24, C.ink2, 26); iconBand(X(1130), y, t - S('e4')); }
  ];
  takeaways(t, S('e1') + 0.1, e5 + 0.2, items, [S('e2') + 0.1, S('e3') + 0.1, S('e4') + 0.1]);
  if (t < e5 - 0.2) return;
  grp(fade(t, e5, 0.6), () => {
    const go = cue('e5', 0) - 0.05, spin = Math.max(0, t - go) * 14 * smooth(t, go, 1.0);
    const G = globe3(640, 250, 150, { lat0: 20, lon0: -spin });
    const node = ST.o.lon0 - spin;            // the ring stays in space; the ground turns under it
    // the old track is painted on the ground and turns with it; the satellite keeps going round
    surfPath(G, ST.pts, C.b, 3, 0.3);
    ringOn(G, INC_ISS, node, 1.16, C.you, 2);
    const u = (t - e5) * 40, ring = { T: 360, inc: INC_ISS, lon0: node, rot: 0 }, s = G3.sub(ring, u);
    satOn(G, s[0], s[1], 1.16);
    const k = cue('e5', 0) - 0.05;
    if (t < k + 0.2) grp(fadeOut(t, k, 0.3), () => stateChip('Earth stopped', 640, 56, 'pause'));
    const pp = pop(t, k, 0.4);
    popAt(pp, 640, 56, () => stateChip('Earth turning', 640, 56, 'play', C.c));
    grp(fade(t, k + 0.5, 0.4), () => qmark(842, 236, 96));
    nextUp(t, cue('e5', 1) - 0.1, 'NEXT TOPIC', "The Earth's rotation and the shift of the track", 486);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    TAGS.push([S('a1') + 0.3, S('T1'), ['not to scale']]);
    TAGS.push([S('c1') + 0.3, cue('c3', 0), ['not to scale']]);
    TAGS.push([S('d1') + 0.3, S('d2') - 0.2, ['not to scale']]);
    TAGS.push([S('e5') + 0.4, DUR, ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) sceneS(t);
    if (t >= S('a1') - 0.3 && t < S('T1') + 0.6) grp(fade(t, S('a1') - 0.3, 0.4) * fadeOut(t, S('T1'), 0.5), () => sceneA(t));
    if (t >= S('T1') && t < S('T2') + 0.6) grp(fade(t, S('T1'), 0.5), () => sceneB(t));
    if (t >= S('T2') - 0.1 && t < S('T3') + 0.6) grp(fade(t, S('T2') - 0.1, 0.1) * fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t >= S('T3') + 0.2 && t < S('T4') + 0.6) grp(fade(t, S('T3') + 0.2, 0.5) * fadeOut(t, S('T4'), 0.5), () => sceneD(t));
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => sceneE(t));
  }
});
window.VIDEO = VIDEO;
