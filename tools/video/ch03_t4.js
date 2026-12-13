/* Apollo chapter 3, topic 4 summary video, "Pass, silence and imaging pass" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch03_t4_script.py; storyboard: courses/apollo/chapters/03-ground-track-and-passes/
   videos/plan.md, section 5.5 (English terms: section 8.3). Timeline: courses/apollo/chapters/03-ground-track-and-passes/videos/t4/
   timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js, the chapter library sims/00-shared.js and ch03_kit.js.
   Scenes: S title · A one lap from the side, to scale (the layout of t4-rev-ring): the pass (the arc above the station, 15.84° each
   side at 5° minimum elevation), commands up and data down, the silence, the lap bar (8.2 of 92.8 min, less than 9 %), commands
   sent in advance · B one pass from above the station and on its sky (t4-pass-map): three tracks, the zenith pass (10.4 min, 90°),
   the track 1,390 km away (10°, 8.3 min); the range against time (t4-pass-time: 420 km against about 1,500 km); a low pass is a
   weak pass · C the imaging pass: the target, a cone of view, a little more than a minute (68 s), elsewhere on the lap; upload,
   capture and store, download · D one day over a station at latitude 32 (t4-series): the track shifts 23° a lap, two or three laps
   cross the circle, a series, short and long silence, two series a day (about five passes, about 33 min), three things set the
   number, 486 km against 698 km, Sentinel-2 over latitude 78 on every lap · E three things to take away, night on the map, the
   next topic.
   Colours: green the pass, pink the silence, orange the imaging pass (and, on the map, the ground track as in the chapter).
   The side view, the local map, the sky disc, the plot, the world map and the 24-hour strips are diagrams (not mirrored); the
   reading-side panels (lap bar, timer, the steps, the chips of b6 and d5, the two columns of d6, the readouts of d4) and the
   takeaways follow the reading order (X() / RX() / AL()): in English the side views stand on the right, their panels on the left. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 3 · TOPIC 4 · SUMMARY': 'פרק 3 · נושא 4 · סיכום', 'Pass, silence and imaging pass': 'חליפה, דממה ויעף',
  'When is there contact with the satellite, for how long, and how many times a day?': 'מתי יש קשר עם הלוויין, לכמה זמן, וכמה פעמים ביום?',
  'ground station': 'תחנת קרקע', 'pass': 'חליפה', 'silence': 'דממה', 'commands': 'פקודות', 'data': 'מידע',
  'one lap · 92.8 min': 'הקפה אחת · 92.8 דקות', '8.2 min': '8.2 דקות', 'less than 9%': 'פחות מ-9%', 'above 5°': 'מעל 5°',
  'commands sent in advance': 'פקודות מראש',
  'from above the station': 'מבט מלמעלה על התחנה', "the station's sky": 'השמיים של התחנה', 'station': 'תחנה',
  'zenith pass': 'חליפת זניט', 'horizon to horizon': 'מאופק לאופק', 'max elevation': 'גובה שיא', '1,390 km': '1,390 ק״מ',
  'max elevation: 10°': 'גובה שיא: 10°', 'range, km': 'טווח, ק״מ', 'minutes from the closest moment': 'דקות מהרגע הקרוב ביותר',
  '420 km': '420 ק״מ', '≈ 1,500 km': '≈ 1,500 ק״מ', '10° pass': 'חליפה של 10°',
  'little usable time': 'מעט זמן שמיש', 'weak signal': 'אות חלש', 'a lot of atmosphere': 'הרבה אטמוספרה',
  'target': 'מטרה', 'imaging pass': 'יעף', 'near the target, enlarged': 'ליד המטרה, מוגדל', 'just over a minute': 'קצת יותר מדקה',
  'upload a plan': 'מעלים תוכנית', 'capture and store': 'מצלם ושומר', 'download the pictures': 'מורידים תמונות',
  'space station': 'תחנת החלל', 'series of passes': 'סדרת חליפות', 'series': 'סדרה',
  'short silence: one lap': 'דממה קצרה: הקפה אחת', 'long silence: hours': 'דממה ארוכה: שעות',
  'heading north': 'בדרך צפונה', 'heading south': 'בדרך דרומה', '≈ 5 passes a day': '≈ 5 חליפות ביממה',
  '≈ 33 min of contact': '≈ 33 דקות קשר', "the orbit's height": 'גובה המסלול', 'the inclination': 'הנטייה',
  'the latitude of the station': 'קו הרוחב של התחנה', '486 km': '486 ק״מ', '698 km': '698 ק״מ',
  '15.3 laps a day': '15.3 הקפות ביממה', '14.6 laps a day': '14.6 הקפות ביממה', '5.5 passes a day': '5.5 חליפות ביממה',
  '7.2 passes a day': '7.2 חליפות ביממה', '14 or 15 passes a day': '14 או 15 חליפות ביממה', 'orbit height': 'גובה המסלול', '78° north': '78° צפון', 'hours of the day': 'שעות היממה',
  'pass: inside the coverage circle': 'חליפה: בתוך תחום התקשורת', 'silence: everything else': 'דממה: כל השאר',
  'imaging pass: the satellite photographs the target': 'יעף: הלוויין מצלם את המטרה',
  'and downloads it in a later pass': 'ומוריד בחליפה מאוחרת', 'passes come in series': 'חליפות באות בסדרות',
  'a higher satellite: more passes': 'לוויין גבוה יותר: יותר חליפות',
  'Satellite day and night, and light periods': 'יום ולילה לווייני ותקופות אור'
});
const t4LM = LAM5 / D2R, t4L0 = LAM0 / D2R;         // 15.84° and 20.26°: the half-arc of a pass above 5°, and above the horizon
const t4Min = (v) => v.toFixed(1) + (HE ? ' דקות' : ' min');
function t4Plin(t, knots) {        // piecewise-linear value through [time, value] knots (clamped at both ends)
  if (t <= knots[0][0]) return knots[0][1];
  for (let i = 1; i < knots.length; i++) if (t <= knots[i][0]) return mixN(knots[i - 1][1], knots[i][1], (t - knots[i - 1][0]) / Math.max(1e-6, knots[i][0] - knots[i - 1][0]));
  return knots[knots.length - 1][1];
}
function t4Ping(x, y, t, t0, col, r) { const u = lin(t, t0, 0.8); if (u <= 0 || u >= 1) return; circle(x, y, 8 + (r || 30) * u, rgba(col || C.star, 1 - u), 2.5); }

/* ------------------------------------------------------------------ S: title */
function t4SceneS(t) {
  topicTitleFit(t, 0.3, S('a1') - 0.1, 'CHAPTER 3 · TOPIC 4 · SUMMARY', 'Pass, silence and imaging pass', 'When is there contact with the satellite, for how long, and how many times a day?');
  // under the question: a 24-hour strip, its passes light up one by one (the theme of the topic)
  grp(window01(t, S('s1') + 1.0, S('a1') - 0.1, 0.6, 0.5), () => {
    const x0 = 380, w = 520, y = 546, n = t4DAY.length;
    t4Strip(x0, y, w, 22, t4DAY, { lit: t4DAY.map((p, i) => fade(t, S('s1') + 1.6 + i * (DD('s1') - 2.6) / n, 0.3)), hours: false });
  });
}

/* ------------------------------------------------------------------ the lap from the side (A and C) */
const t4R = 200, t4r = 200 * (RE + 420) / RE, t4CY = 320;
const t4CX = () => X(800);
function t4Dish(L) {                // the station at the top of the Earth (a dish would not fit under an orbit drawn to scale)
  const D = [L.cx, L.cy - t4R];
  dot(D[0], D[1], 5.5, C.c); circle(D[0], D[1], 9, rgba(C.sky, 0.85), 1.6);
  return D;
}
function t4Packet(from, to, t, t0, dur, col, label, side) {     // a packet along a line, its label beside it
  const u = lin(t, t0, dur); if (u <= 0) return;
  const px = mixN(from[0], to[0], eio3(u)), py = mixN(from[1], to[1], eio3(u));
  if (u < 1) packet(px, py, col, 1.1);
  if (label) grp(fade(t, t0, 0.3) * fadeOut(t, t0 + dur + 0.9, 0.4), () => plate(label, px + side * 22, py, col, 20, side > 0 ? 'left' : 'right'));
}
function t4ThA(t) {                 // the satellite's angle in A (deg, clockwise from the station's zenith)
  return t4Plin(t, [[S('a1') - 0.4, -58], [cue('a1', 0), -t4LM], [cue('a2', 0), t4LM + 1], [cue('a2', 1), t4L0 + 4], [E('a4'), 150]]);
}
function t4SceneA(t) {
  const cx = t4CX(), L = lapRing(cx, t4CY, t4R, t4r), th = t4ThA(t), a1 = S('a1');
  const gA = fade(t, cue('a1', 0) - 0.1, 0.5), pA = fade(t, cue('a2', 0) - 0.1, 0.5);
  const pulseG = window01(t, cue('a1', 0) - 0.1, cue('a1', 0) + 1.4, 0.2, 0.6);
  L.draw(rgba(C.you, 0.35), 1.6);
  // the coverage of the station: lines from the dish to the ends of the arc
  grp(gA, () => [-t4LM, t4LM].forEach((a) => { const q = L.P(a); line(cx, t4CY - t4R, q[0], q[1], rgba(C.c, 0.6), 1.3, [4, 4]); }));
  grp(pA, () => L.arc(t4LM, 360 - t4LM, C.d, 3.5));
  grp(gA, () => L.arc(-t4LM, t4LM, mix(C.c, '#d8fff0', pulseG), 6 + 3 * pulseG));
  grp(fade(t, cue('a1', 1) - 0.1, 0.35), () => plate('pass', cx, t4CY - t4r - 26, C.c, 22));
  grp(pA, () => plate('silence', cx, t4CY + t4r + 24, C.d, 22));
  // the line of sight (above the horizon), then broken at the horizon
  const S1 = L.P(th), vis = Math.abs(th) < t4L0, inPass = Math.abs(th) <= t4LM, D0 = [cx, t4CY - t4R];
  if (vis) grp(fade(t, a1 + 0.6, 0.4), () => line(D0[0], D0[1], S1[0], S1[1], inPass && t >= cue('a1', 0) - 0.1 ? C.c : rgba(C.ink2, 0.5), inPass ? 2.4 : 1.4));
  if (!vis && th > 0 && th < 60) {
    const dx = D0[0] - S1[0], dy = D0[1] - S1[1], Ln = Math.hypot(dx, dy), ux = dx / Ln, uy = dy / Ln;
    const fx = S1[0] - cx, fy = S1[1] - t4CY, b = fx * ux + fy * uy, c = fx * fx + fy * fy - t4R * t4R, disc = b * b - c;
    const s = disc > 0 ? -b - Math.sqrt(disc) : Ln, hit = [S1[0] + ux * s, S1[1] + uy * s];
    grp(fade(t, cue('a2', 1) - 0.15, 0.25) * fadeOut(t, cue('a2', 1) + 1.6, 0.5), () => { line(S1[0], S1[1], hit[0], hit[1], C.d, 2.4, [6, 5]); crossMark(hit[0], hit[1], 1, C.d); });
  }
  L.sat(th);
  t4Dish(L);
  grp(fade(t, a1 + 0.4, 0.4), () => plate('ground station', cx, t4CY - t4R + 22, C.c, 17));
  // a1: commands up, data down
  t4Packet(D0, L.P(t4ThA(cue('a1', 2) + 0.6)), t, cue('a1', 2) - 0.1, 1.2, C.a, 'commands', -1);
  t4Packet(L.P(t4ThA(cue('a1', 3) + 0.6)), D0, t, cue('a1', 3) - 0.1, 1.2, C.b, 'data', 1);
  // a3: the lap bar on the reading side
  const px = RX(80, 420), bw = 420, by = 300;
  grp(fade(t, S('a3') + 0.1, 0.5), () => {
    const g = smooth(t, cue('a3', 0) - 0.1, 0.8), fP = t4LM * 2 / 360;
    lapBar(px, by, bw, [{ f0: 0, f1: 1, col: rgba(C.d, 0.55) }, { f0: 0, f1: fP * g, col: C.c }], { h: 32 });
    grp(fade(t, cue('a3', 0) + 0.2, 0.35), () => text(T('8.2 min'), px, by + 36, C.c, F.UI(22, 700), 'left'));
    grp(fade(t, cue('a3', 1) - 0.1, 0.4), () => {
      text(T('one lap · 92.8 min'), px + bw / 2, by - 52, C.text, F.UI(26, 700));
      line(px, by - 26, px + bw, by - 26, C.ink2, 1.4); line(px, by - 32, px, by - 20, C.ink2, 1.4); line(px + bw, by - 32, px + bw, by - 20, C.ink2, 1.4);
    });
    // where the satellite is now, along the lap (from the start of the pass)
    const f = (((th + t4LM) % 360) + 360) % 360 / 360, mx = px + bw * f;
    tri([mx - 7, by + 26], [mx + 7, by + 26], [mx, by + 16], C.you, null);
    const cp = pop(t, cue('a3', 2) - 0.05, 0.4);
    popAt(cp, px + bw / 2, by + 108, () => { numChip(T('less than 9%'), px + bw / 2, by + 108, C.c); text(T('above 5°'), px + bw / 2, by + 156, C.muted, F.UI(18, 600)); });
  });
  // a4: the satellite works alone, by commands sent in advance
  const la = fade(t, cue('a4', 0) - 0.1, 0.4);
  if (la > 0) grp(la, () => {
    const x0 = S1[0] + 22, y0 = S1[1] + 12, k = t - cue('a4', 0);
    card(x0, y0, 76, 62, C.hair2, 'f0');
    for (let i = 0; i < 3; i++) {
      const y = y0 + 15 + i * 16, done = k > 0.5 + i * 0.6;
      line(x0 + 28, y, x0 + 64, y, C.ink2, 2.4);
      if (done) checkMark(x0 + 16, y, 0.6, C.ok); else circle(x0 + 16, y, 4.5, C.muted, 1.4);
    }
    plate('commands sent in advance', x0 + 38, y0 + 84, C.text, 18);
  });
}

/* ------------------------------------------------------------------ B: one pass, from above the station and on its sky */
const t4B = { mx: 300, my: 310, rH: 172, dx: 900, dy: 310, dr: 180 };
const t4Rg = () => t4B.rH / Math.sin(LAM0);
const t4D1 = 1390 / RE;                               // rad: the track of b4
function t4Sh(delta) { return Math.acos(clamp(Math.cos(LAM0) / Math.cos(delta), -1, 1)); }   // half the pass (rad along the track)
function t4Gnd(delta, s) { const Rg = t4Rg(); return [t4B.mx + Rg * Math.sin(delta), t4B.my - Rg * Math.sin(s)]; }
function t4DeltaB(t) {              // the distance of the followed track (rad): 0 from b2, 1,390 km in b4
  return t4D1 * smooth(t, S('b4') + 0.1, Math.max(0.6, cue('b4', 0) - S('b4') - 0.2));
}
function t4LocalMap(t, tracks) {    // tracks: [{d (rad), a, p (drawn part)}]
  const { mx, my, rH } = t4B, Rg = t4Rg(), rM = Rg * Math.sin(LAM5), x0 = mx - 210, y0 = my - 210;
  ctx.save(); rrect(x0, y0, 420, 420, 12); ctx.clip();
  ctx.fillStyle = C.sky; ctx.fillRect(x0, y0, 420, 420);
  const G = G3.globe(ctx, mx, my, Rg, C, { lat0: HERE[0], lon0: HERE[1] }, { bare: true });     // dark, like the world maps
  GRAT3.forEach((q) => G.path(q, 'rgba(255,255,255,0.07)', 1));
  COAST3.forEach((q) => G.path(q, rgba(C.a, 0.5), 1.3));
  ctx.beginPath(); ctx.arc(mx, my, rH, 0, 2 * Math.PI); ctx.moveTo(mx + rM, my); ctx.arc(mx, my, rM, 0, 2 * Math.PI, true); ctx.fillStyle = rgba(C.d, 0.2); ctx.fill();
  ctx.beginPath(); ctx.arc(mx, my, rM, 0, 2 * Math.PI); ctx.fillStyle = rgba(C.c, 0.12); ctx.fill();
  circle(mx, my, rM, C.c, 2); circle(mx, my, rH, C.d, 1.5, [6, 5]);
  tracks.forEach((k) => grp(k.a, () => {
    const n0 = -40, n1 = n0 + 80 * clamp(k.p === undefined ? 1 : k.p);
    for (let n = n0; n < n1; n++) {
      const a = t4Gnd(k.d, n * D2R), b = t4Gnd(k.d, (n + 1) * D2R), g = Math.acos(Math.cos(k.d) * Math.cos((n + 0.5) * D2R));
      line(a[0], a[1], b[0], b[1], g <= LAM5 ? C.c : g <= LAM0 ? C.d : rgba(C.b, 0.7), g <= LAM0 ? 3.5 : 2.2);
    }
    if (n1 >= 40) { const a = t4Gnd(k.d, 30 * D2R), b = t4Gnd(k.d, 33 * D2R); G3.head(ctx, b[0], b[1], Math.atan2(b[1] - a[1], b[0] - a[0]), C.b, 8); }
  }));
  ctx.restore();
  ctx.save(); rrect(x0, y0, 420, 420, 12); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
  dot(mx, my, 5, C.c); circle(mx, my, 8, rgba(C.sky, 0.8), 1.5);
  plate('station', mx - 10, my + 18, C.c, 16, 'right');
}
function t4PassP(t, t0, t1) { return -0.12 + 1.24 * lin(t, t0, t1 - t0); }     // the pass runs a little before and after the horizon
function t4SceneB(t) {
  const b1 = S('b1'), b2 = S('b2'), b4 = S('b4'), { dx, dy, dr } = t4B;
  text(T('from above the station'), t4B.mx, 80, C.muted, F.UI(18, 700));
  text(T("the station's sky"), dx, 80, C.muted, F.UI(18, 700));
  const dB = t4DeltaB(t), others = fadeOut(t, b2, 0.5);
  const tracks = [{ d: dB, a: fade(t, b1 + 0.1, 0.4), p: smooth(t, b1 + 0.1, 1.0) },
    { d: 600 / RE, a: fade(t, b1 + 0.4, 0.4) * others, p: smooth(t, b1 + 0.4, 1.0) },
    { d: t4D1, a: fade(t, b1 + 0.7, 0.4) * others, p: smooth(t, b1 + 0.7, 1.0) }];
  t4LocalMap(t, tracks);
  // [distance]: from the station to the middle track
  const Rg = t4Rg();
  grp(fade(t, cue('b1', 0) - 0.1, 0.3) * fadeOut(t, b2, 0.4), () => dim(t4B.mx, t4B.my + 46, t4B.mx + Rg * Math.sin(600 / RE), t4B.my + 46, smooth(t, cue('b1', 0) - 0.1, 0.5), null, 0, 0, null, null, C.star));
  grp(fade(t, cue('b4', 0) - 0.1, 0.3), () => {
    const xe = t4B.mx + Rg * Math.sin(t4D1);
    dim(t4B.mx, t4B.my + 46, xe, t4B.my + 46, smooth(t, cue('b4', 0) - 0.1, 0.5), null, 0, 0, null, null, C.star);
    grp(smooth(t, cue('b4', 0) + 0.2, 0.3), () => plate('1,390 km', (t4B.mx + xe) / 2, t4B.my + 72, C.star, 18));
  });
  // the sky disc: the three paths faintly in b1, then the followed pass
  skyDome(dx, dy, dr, 5);
  const b1p = smooth(t, b1 + 0.2, 1.0);
  grp(0.4 * fade(t, b1 + 0.2, 0.4) * fadeOut(t, b2, 0.5), () => [0, 600 / RE, t4D1].forEach((d) => domePath(dx, dy, dr, 420, d, LAM0, 5, b1p, 2)));
  const pZ = t4PassP(t, cue('b2', 0) - 0.3, cue('b2', 2) + 0.25), pL = t4PassP(t, cue('b4', 0), cue('b4', 2) + 0.25);
  if (t >= b2 - 0.1 && t < b4) {      // the zenith pass
    const atZ = domePath(dx, dy, dr, 420, 0, LAM0, 5, clamp(pZ), 3.2);
    t4PassDot(t, 0, pZ, atZ, cue('b2', 0) - 0.3, cue('b2', 2) + 0.25);
  }
  if (t >= b4) {
    grp(1 - 0.65 * fade(t, b4, 0.5), () => domePath(dx, dy, dr, 420, 0, LAM0, 5, 1, 3.2));
    const atL = domePath(dx, dy, dr, 420, t4D1, LAM0, 5, clamp(pL), 3.2);
    t4PassDot(t, t4D1, pL, atL, cue('b4', 0), cue('b4', 2) + 0.25);
  }
  // b2: the name of the pass; the timer stops at 10.4 min
  grp(fade(t, cue('b2', 1) - 0.1, 0.35) * fadeOut(t, b4, 0.4), () => plate('zenith pass', dx + 14, dy - 112, C.c, 20, 'left'));
  const tz = window01(t, cue('b2', 0) - 0.2, b4 + 0.2, 0.3, 0.3), tl = fade(t, cue('b4', 0) - 0.1, 0.3);
  if (tz > 0) grp(tz, () => t4Timer(t, cue('b2', 0) - 0.3, cue('b2', 2), passTime(T_ISS, LAM0, 0) / 60, dx, 548));
  if (tl > 0) grp(tl, () => t4Timer(t, cue('b4', 0), cue('b4', 2), passTime(T_ISS, LAM0, t4D1) / 60, dx, 548));
  grp(fade(t, cue('b2', 2) - 0.05, 0.35), () => text(T('horizon to horizon'), dx, 588, C.muted, F.UI(17, 600)));
  // b3: the maximum elevation, 90°
  grp(fade(t, cue('b3', 0) - 0.1, 0.35) * fadeOut(t, b4, 0.4), () => {
    circle(dx, dy, 11, C.star, 2.2); plate('max elevation', dx + 20, dy - 22, C.star, 19, 'left');
    grp(fade(t, cue('b3', 1) - 0.1, 0.3), () => plate('90°', dx + 20, dy + 12, C.star, 22, 'left'));
  });
  // b4: 10°
  grp(fade(t, cue('b4', 1) - 0.1, 0.35), () => {
    const pk = domePath(dx, dy, dr, 420, t4D1, LAM0, 5, 0)(0);
    circle(pk.x, pk.y, 11, C.star, 2.2); line(pk.x - 12, pk.y - 8, pk.x - 40, pk.y - 44, rgba(C.star, 0.8), 1.4); plate('max elevation: 10°', pk.x - 44, pk.y - 58, C.star, 19, 'right');
  });
}
function t4PassDot(t, delta, p, at, t0, t1) {     // the gold dot on the local map and on the sky disc
  if (t < t0 - 0.2 || t > t1 + 0.8) return;
  const sH = t4Sh(delta), s = sH * (2 * p - 1), g = t4Gnd(delta, s), a = fade(t, t0 - 0.2, 0.3) * fadeOut(t, t1 + 0.3, 0.5);
  grp(a, () => {
    ctx.save(); rrect(t4B.mx - 210, t4B.my - 210, 420, 420, 12); ctx.clip();
    line(t4B.mx, t4B.my, g[0], g[1], rgba(C.text, 0.5), 1.2, [3, 4]); subDot(g[0], g[1]);
    ctx.restore();
    const q = at(s); if (q.el >= 0) sat(q.x, q.y, 1);
  });
}
function t4Timer(t, t0, t1, mins, x, y) {       // a clock chip that counts minutes and stops at the value
  const v = mins * clamp((t - t0) / (t1 - t0));
  clockChip(t4Min(v), x, y, t >= t1 ? C.c : C.text);
}
// b5: the range against time, zero at the closest moment (the lower graph of t4-pass-time)
const t4P = { x: 260, y: 116, w: 740, h: 300 };
function t4RangePts(delta, Pf) {
  const half = passTime(T_ISS, LAM0, delta) / 120, pts = [];
  for (let n = 0; n <= 80; n++) { const m = -half + 2 * half * n / 80, g = Math.acos(clamp(Math.cos(delta) * Math.cos(2 * Math.PI * m * 60 / T_ISS), -1, 1)); pts.push([Pf.X(m), Pf.Y(G3.range(420, g)), m]); }
  return pts;
}
function t4SceneB5(t) {
  const b5 = S('b5'), { x, y, w, h } = t4P;
  const Pf = plotFrame(x, y, w, h, { x0: -6, x1: 6, y0: 0, y1: 3000, xt: [-6, -4, -2, 0, 2, 4, 6], yt: [0, 1000, 2000, 3000], fmtX: (v) => (v > 0 ? '+' : '') + v, fmtY: (v) => G3.fmt(v), xl: 'minutes from the closest moment' });
  grp(fade(t, cue('b5', 0) - 0.1, 0.35), () => { text(T('range, km'), x, y - 22, C.text, F.UI(20, 700), 'left'); t4Ping(x + 40, y - 22, t, cue('b5', 0) - 0.1, C.star, 30); });
  const z = t4RangePts(0, Pf), l = t4RangePts(t4D1, Pf);
  const pz = smooth(t, cue('b5', 1) - 1.4, 2.8), pl = smooth(t, cue('b5', 2) - 1.4, 2.8);
  curve(z, pz, C.c, 3.2);
  curve(l, pl, mix(C.c, C.text, 0.35), 3.2, [10, 6]);
  grp(fade(t, cue('b5', 1) - 1.4, 0.4), () => plate('zenith pass', z[0][0], z[0][1] - 24, C.c, 18));
  grp(fade(t, cue('b5', 2) - 1.4, 0.4), () => plate('10° pass', l[l.length - 1][0], l[l.length - 1][1] - 24, mix(C.c, C.text, 0.35), 18));
  grp(fade(t, cue('b5', 1) - 0.05, 0.35), () => { dot(Pf.X(0), Pf.Y(420), 5, C.c); plate('420 km', Pf.X(0), Pf.Y(420) + 26, C.c, 20); });
  grp(fade(t, cue('b5', 2) - 0.05, 0.35), () => { dot(Pf.X(0), Pf.Y(1493), 5, C.text); line(Pf.X(0) + 70, Pf.Y(1493), Pf.X(6), Pf.Y(1493), rgba(C.text, 0.35), 1.2, [4, 5]); plate('≈ 1,500 km', Pf.X(0), Pf.Y(1493) - 26, C.text, 20); });
}
// b6: a low pass is a weak pass
function t4IconClock(x, y, k) { clockFace(x, y, 20, 0.12, C.ink2); ctx.save(); ctx.fillStyle = rgba(C.c, 0.5); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 17, -Math.PI / 2, -Math.PI / 2 + 0.7 * k); ctx.closePath(); ctx.fill(); ctx.restore(); }
function t4IconAir(x, y) {
  ctx.save(); ctx.strokeStyle = rgba(C.ice, 0.55); ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x, y + 60, 44 + i * 9, -Math.PI * 0.72, -Math.PI * 0.28); ctx.stroke(); }
  ctx.restore();
  line(x - 24, y + 18, x + 24, y + 18, C.ink2, 2); line(x - 18, y + 16, x + 22, y - 18, rgba(C.c, 0.8), 1.6, [3, 3]);
}
function t4SceneB6(t) {
  const b6 = S('b6'), dx = X(890), dy = 310, dr = 180;
  skyDome(dx, dy, dr, 5);
  const pulse = window01(t, cue('b6', 0) - 0.1, cue('b6', 0) + 1.6, 0.2, 0.6);
  const at = domePath(dx, dy, dr, 420, t4D1, LAM0, 5, smooth(t, b6, 0.8), 3 + 3 * pulse);
  const u = ((t - b6) / 4) % 1, q = at(t4Sh(t4D1) * (2 * u - 1)); if (t > b6 + 0.8) sat(q.x, q.y, 1);
  grp(fade(t, b6 + 0.3, 0.4), () => plate('above 5°', dx, dy + dr - 46, C.d, 17));
  const rows = [['little usable time', (x, y) => t4IconClock(x, y, smooth(t, cue('b6', 0), 0.8))], ['weak signal', (x, y) => signalBars(x - 26, y + 18, 1.4, 0.9)], ['a lot of atmosphere', (x, y) => t4IconAir(x, y)]];
  rows.forEach(([s, ic], i) => {
    const y = 200 + i * 110, a = fade(t, cue('b6', i) - 0.1, 0.4); if (a <= 0) return;
    grp(a, () => { ic(X(150), y); text(T(s), X(200), y + 1, C.text, F.UI(30, 700), AL('left')); });
  });
}

/* ------------------------------------------------------------------ C: the imaging pass */
const t4TG = 140, t4RUN = offNadirReach(420, 30) / D2R;     // the target (deg along the lap from the station) and half the imaging pass (2.2°)
function t4ThC(t) {
  return t4Plin(t, [[S('T2'), 62], [cue('c2', 0) - 1.7, t4TG - t4RUN - 0.4], [cue('c2', 0) - 0.15, t4TG + t4RUN + 0.4], [E('c2'), 205],
    [cue('c3', 0), 360], [cue('c3', 1), 360 + t4TG], [cue('c3', 2), 720], [E('c3') + 1.0, 736]]);
}
function t4SceneC(t) {
  const cx = t4CX(), L = lapRing(cx, t4CY, t4R, t4r), thR = t4ThC(t), th = ((thR % 360) + 360) % 360;
  const c1 = S('c1'), c3 = S('c3');
  L.draw(rgba(C.you, 0.35), 1.6);
  // the pass over the station (dim until [completely]) and the imaging pass
  const talk = window01(t, c1 + 0.2, cue('c1', 0) - 0.3, 0.4, 0.5);     // "not only to talk to the station": the pass first, then it dims
  const gl = 0.35 + 0.65 * Math.max(talk, fade(t, cue('c2', 1) - 0.1, 0.4)), pulse = window01(t, cue('c2', 1) - 0.1, cue('c2', 1) + 1.5, 0.2, 0.6);
  grp(gl, () => L.arc(-t4LM, t4LM, mix(C.c, '#d8fff0', pulse), 6 + 3 * pulse));
  grp(talk, () => plate('pass', cx, t4CY - t4r - 26, C.c, 22));
  const yA = fade(t, cue('c1', 2) - 0.1, 0.4), yPulse = window01(t, cue('c1', 2) - 0.1, cue('c1', 2) + 1.4, 0.2, 0.6);
  grp(yA, () => { L.arc(t4TG - t4RUN, t4TG + t4RUN, C.b, 7 + 4 * yPulse); const q = L.P(t4TG, t4r + 30); plate('imaging pass', q[0] + 6, q[1] + 10, C.b, 20, 'left'); });
  // the target, and a dashed circle around it that matches the enlarged view
  const tgP = L.P(t4TG, t4R);
  grp(fade(t, cue('c1', 1) - 0.1, 0.35), () => { targetMark(tgP[0], tgP[1], 0.8, C.b); t4Ping(tgP[0], tgP[1], t, cue('c1', 1) - 0.1, C.b, 26); plate('target', tgP[0] - 18, tgP[1] - 18, C.b, 18, 'right'); });
  grp(fade(t, cue('c1', 0) - 0.1, 0.4) * fadeOut(t, c3, 0.4), () => circle(tgP[0], tgP[1], 24, rgba(C.b, 0.8), 1.5, [4, 4]));
  // [completely]: how far apart the two are
  grp(fade(t, cue('c2', 1) + 0.2, 0.4) * fadeOut(t, c3 + 0.2, 0.4), () => { const a = L.P(0, t4r + 12), b = L.P(t4TG, t4r + 12); line(a[0], a[1], b[0], b[1], rgba(C.text, 0.55), 1.4, [5, 6]); });
  // the cone of view (to scale it is small: the enlarged view shows it)
  const sp = L.P(th), coneA = fade(t, cue('c1', 0) - 0.1, 0.4) * fadeOut(t, c3, 0.3);
  if (coneA > 0) grp(coneA, () => { const ga = L.P(th - t4RUN, t4R), gb = L.P(th + t4RUN, t4R); coneOfView(sp[0], sp[1], ga[0], ga[1], gb[0], gb[1], C.b, 1); });
  // c3: the three steps, on the ring in the order of the motion
  const D0 = [cx, t4CY - t4R];
  [[cue('c3', 0) - 0.1, -11, 1], [cue('c3', 1) - 0.1, t4TG + 10, 2], [cue('c3', 2) - 0.1, 11, 3]].forEach(([t0, ang, n]) => {
    const p = pop(t, t0, 0.4), q = L.P(ang, t4r + 34);
    popAt(p, q[0], q[1], () => { dot(q[0], q[1], 15, C.star); text(String(n), q[0], q[1] + 1, C.onStar, F.SN(18)); });
  });
  if (t >= cue('c3', 0) - 0.2) t4Packet(D0, L.P(t4ThC(cue('c3', 0) + 0.5)), t, cue('c3', 0) - 0.1, 0.8, C.a, null, -1);
  if (t >= cue('c3', 2) - 0.2) t4Packet(L.P(t4ThC(cue('c3', 2) + 0.4)), D0, t, cue('c3', 2) - 0.1, 0.9, C.b, null, 1);
  grp(fade(t, cue('c3', 1) - 0.1, 0.3), () => { const q = L.P(t4TG + 10, t4r + 76); memoryIcon(q[0], q[1], smooth(t, cue('c3', 1), 1.0)); });
  const vis = th < t4L0 || th > 360 - t4L0, inPass = th <= t4LM || th >= 360 - t4LM;
  if (vis && inPass && t > c3) line(D0[0], D0[1], sp[0], sp[1], C.c, 2.2);
  const fl = t >= cue('c2', 0) - 1.0 && t < cue('c2', 0) ? 1 - ((t - cue('c2', 0) + 1.0) % 0.33) / 0.33 : 0;
  if (fl > 0 && Math.abs(th - t4TG) <= t4RUN) { const g = ctx.createRadialGradient(sp[0], sp[1], 0, sp[0], sp[1], 26); g.addColorStop(0, rgba(C.starHot, 0.7 * fl)); g.addColorStop(1, rgba(C.starHot, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sp[0], sp[1], 26, 0, 2 * Math.PI); ctx.fill(); }
  sat(sp[0], sp[1], 1);
  t4Dish(L);
  // the reading-side panel: the enlarged view and the timer (c1, c2), then the steps (c3)
  const px = RX(80, 420), pcx = px + 210;
  grp(fade(t, cue('c1', 0) - 0.1, 0.5) * fadeOut(t, c3 - 0.1, 0.4), () => t4Zoom(t, pcx, 220, 112, thR));
  const tA = fade(t, cue('c2', 0) - 1.9, 0.3) * fadeOut(t, c3 - 0.1, 0.4);
  if (tA > 0) grp(tA, () => {
    const t0 = cue('c2', 0) - 1.7, t1 = cue('c2', 0) - 0.15, k = clamp((t - t0) / (t1 - t0)), s = Math.round(68 * k);
    if (t < cue('c2', 0) - 0.05) clockChip(Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'), pcx, 400, C.b);
    else { const p = pop(t, cue('c2', 0) - 0.05, 0.4); popAt(p, pcx, 400, () => clockChip(T('just over a minute'), pcx, 400, C.b)); }
  });
  const steps = ['upload a plan', 'capture and store', 'download the pictures'];
  const ys = [190, 290, 390], nx = HE ? px + 400 : px + 20;
  stepList(t, { x: nx, tx: nx + (HE ? -42 : 42), ys: ys, items: steps.map((s) => ({ text: s })), appear: [0, 1, 2].map((i) => cue('c3', i) - 0.1),
    state: (i) => (i < 2 && t >= cue('c3', i + 1) - 0.1) ? 2 : 1, size: 28, r: 22 });
}
function t4Zoom(t, cx, cy, r, thR) {      // the target enlarged (×8): ground, the orbit, the imaging pass, the cone of view
  const k = 8, s = t4r * k * D2R;        // px per degree along the orbit, in the enlarged view
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.fillStyle = C.sky; ctx.fill(); ctx.clip();
  const gy = cy + 52, oy = gy - (t4r - t4R) * k, Rz = t4R * k;
  ctx.beginPath(); ctx.arc(cx, gy + Rz, Rz, 0, 2 * Math.PI); ctx.fillStyle = rgba(C.a, 0.35); ctx.fill(); ctx.strokeStyle = rgba(C.a, 0.8); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = rgba(C.you, 0.45); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, gy + Rz, Rz + (t4r - t4R) * k, 0, 2 * Math.PI); ctx.stroke();
  const ya = fade(t, cue('c1', 2) - 0.1, 0.4);
  grp(ya, () => { ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(cx, gy + Rz, Rz + (t4r - t4R) * k, -Math.PI / 2 - t4RUN * D2R, -Math.PI / 2 + t4RUN * D2R); ctx.stroke(); ctx.restore(); });
  grp(fade(t, cue('c1', 1) - 0.1, 0.35), () => targetMark(cx, gy, 1, C.b));
  const th = ((thR % 360) + 360) % 360, d = th - t4TG;
  if (Math.abs(d) < 9) {
    const ang = d * D2R, sx = cx + (Rz + (t4r - t4R) * k) * Math.sin(ang), sy = gy + Rz - (Rz + (t4r - t4R) * k) * Math.cos(ang);
    const ga = [cx + Rz * Math.sin(ang - t4RUN * D2R), gy + Rz - Rz * Math.cos(ang - t4RUN * D2R)], gb = [cx + Rz * Math.sin(ang + t4RUN * D2R), gy + Rz - Rz * Math.cos(ang + t4RUN * D2R)];
    coneOfView(sx, sy, ga[0], ga[1], gb[0], gb[1], C.b, 1);
    if (Math.abs(d) <= t4RUN) { const f = 1 - ((t * 3) % 1); cameraFrame(cx, gy, 0.9, 1, f); }
    sat(sx, sy, 1);
  }
  ctx.restore();
  circle(cx, cy, r, rgba(C.b, 0.8), 1.5, [4, 4]);
  text(T('near the target, enlarged'), cx, cy - r - 18, C.muted, F.UI(17, 700));
}

/* ------------------------------------------------------------------ D: series of passes, and how many a day */
const t4MD = { x: 200, y: 36, w: 880, h: 440 }, t4SY = 494, t4SH = 28;
const t4O = { T: T_ISS, inc: INC_ISS, lon0: 120 };                  // one day: five passes in two series (6.3, 7.9, 9.6 h north; 14.5, 16.1 h south)
let t4DAY = [], t4LAP = [];                                          // the passes of the day; the lap of each pass
const t4SX = (s) => t4MD.x + s / 86400 * t4MD.w;
function t4Strip(x, y, w, h, passes, o) {     // a 24-hour strip; o: {lit: [0..1], col, k (widths ×k), hours, silence: [[s0, s1, a]]}
  o = o || {};
  const Xs = (s) => x + s / 86400 * w;
  ctx.save(); rrect(x, y, w, h, 5); ctx.fillStyle = hx(C.panel3, 'cc'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  (o.silence || []).forEach(([s0, s1, a]) => { if (a > 0) { ctx.fillStyle = rgba(C.d, 0.55 * a); ctx.fillRect(Xs(s0), y + 2, Xs(s1) - Xs(s0), h - 4); } });
  if (o.hours !== false) [0, 6, 12, 18, 24].forEach((v) => { const xx = Xs(v * 3600); line(xx, y + h, xx, y + h + 6, C.muted, 1.2); text(String(v), xx, y + h + 17, C.muted, F.SN(14)); });
  passes.forEach((p, i) => {
    const lit = o.lit ? clamp(o.lit[i] === undefined ? 1 : o.lit[i]) : 1; if (lit <= 0) return;
    const bw = Math.max(o.minW || 5, (Xs(p.t1) - Xs(p.t0)) * (o.k || 1)), m = (Xs(p.t0) + Xs(p.t1)) / 2;
    grp(lit, () => { ctx.fillStyle = o.col || C.c; ctx.fillRect(m - bw / 2, y + 3, bw, h - 6); });
  });
  return Xs;
}
function t4HoursLabel() { text(T('hours of the day'), t4MD.x - 12, t4SY + t4SH / 2 + 1, C.muted, F.UI(15, 600), 'right'); }     // the strip is a time axis: not mirrored
function t4Brace(x0, x1, y, col, a) { brace(x0, x1, y, null, col, true, a); }
function t4Chord(M, i, col, w) { const p = t4DAY[i]; trackOn(M, t4O, p.t0, p.t1, 1, col || C.c, w || 4); }
function t4LapP(t, k) {             // the drawn part of lap k in d1 and d2
  const sched = { 3: [S('T3') + 0.25, 1.1], 4: [S('d1') + 0.3, Math.max(0.9, cue('d1', 0) - S('d1') - 0.5)], 5: [S('d2') + 0.05, Math.max(0.9, cue('d2', 0) - S('d2') - 0.15)],
    6: [cue('d2', 0) + 0.05, 1.0], 7: [cue('d2', 0) + 1.2, Math.max(0.9, cue('d2', 1) - cue('d2', 0) - 1.3)] }[k];
  return sched ? lin(t, sched[0], sched[1]) : 0;
}
function t4ChordAt(t, i) {          // when the chord of pass i turns green (d1, d2), or 0 before
  const k = t4LAP[i], P = t4DAY[i], s = { 3: null, 4: [S('d1') + 0.3, Math.max(0.9, cue('d1', 0) - S('d1') - 0.5)], 5: [S('d2') + 0.05, Math.max(0.9, cue('d2', 0) - S('d2') - 0.15)], 6: [cue('d2', 0) + 0.05, 1.0] }[k];
  if (!s) return 1e9;
  const f = (P.t1 - k * T_ISS) / T_ISS;
  const not = { 4: cue('d1', 2) - 0.1, 5: cue('d2', 0) - 0.1, 6: cue('d2', 0) + 0.8 }[k];     // [pass], [two], [three]
  return Math.max(s[0] + s[1] * f, not);
}
function t4WorldD(t, o) {           // the world map of D with the station and its circle; o: {lat, lam, a}
  const M = worldMap(t4MD.x, t4MD.y, t4MD.w, t4MD.h, { landA: 0.6 });
  return M;
}
function t4StationOn(M, lat, lam, pulse, a) {
  grp(a === undefined ? 1 : a, () => {
    M.cap(lat, HERE[1], lam, rgba(C.c, 0.16 + 0.14 * pulse), mix(C.c, '#d8fff0', pulse), 2 + 2 * pulse);
    const x = M.X(HERE[1]), y = M.Y(lat); dot(x, y, 5, C.c); circle(x, y, 8, rgba(C.sky, 0.8), 1.5);
  });
}
function t4SceneD(t) {
  const d1 = S('d1'), d2 = S('d2'), d3 = S('d3'), d4 = S('d4'), d5 = S('d5'), M = t4WorldD(t);
  const d4all = fade(t, d4 + 0.1, 0.8);
  // the laps: drawn one by one in d1 and d2, the whole day from d4
  if (d4all > 0) grp(d4all * 0.35 * (1 - 0.5 * fade(t, d5, 0.5)), () => trackOn(M, t4O, 0, 86400, 1, C.b, 1.6));
  let latest = 0; [3, 4, 5, 6, 7].forEach((k) => { if (t4LapP(t, k) > 0) latest = k; });
  [3, 4, 5, 6, 7].forEach((k) => {
    const p = t4LapP(t, k); if (p <= 0) return;
    grp(1 - 0.6 * d4all, () => { const e = trackOn(M, t4O, k * T_ISS, (k + 1) * T_ISS, p, rgba(C.b, k === latest ? 1 : 0.5), 2.6); if (p < 1 && e) subDot(M.X(e[1]), M.Y(e[0])); });
  });
  const pulse = window01(t, cue('d1', 1) - 0.1, cue('d1', 1) + 1.6, 0.25, 0.6) + window01(t, cue('d5', 0) - 0.1, cue('d5', 0) + 1.4, 0.2, 0.5);
  t4StationOn(M, HERE[0], LAM5, clamp(pulse));
  // chords in the circle, green
  t4DAY.forEach((p, i) => {
    const a = i < 3 ? fade(t, t4ChordAt(t, i) - 0.05, 0.25) : d4all; if (a <= 0) return;
    const hi = (i < 3 ? window01(t, cue('d4', 1) - 0.1, cue('d4', 1) + 1.8, 0.2, 0.5) : window01(t, cue('d4', 2) - 0.1, cue('d4', 2) + 1.8, 0.2, 0.5));
    grp(a, () => {
      t4Chord(M, i, mix(C.c, '#d8fff0', hi), 4 + 2 * hi);
      const hA = i < 3 ? fade(t, cue('d4', 1) - 0.1, 0.3) : fade(t, cue('d4', 2) - 0.1, 0.3);
      if (hA > 0) grp(hA, () => { const pts = trackPts(t4O, p.t0, p.t1, 10); arrowHeads(M, pts, C.text, 1, 8); });
    });
  });
  // d1: the shift between laps 3 and 4 at the equator
  grp(fade(t, cue('d1', 0) - 0.1, 0.35) * fadeOut(t, d2 + 0.6, 0.5), () => {
    const l3 = G3.wrap(t4O.lon0 - G3.ROT * 3 * T_ISS), l4 = G3.wrap(t4O.lon0 - G3.ROT * 4 * T_ISS), y = M.Y(0) + 16;
    arrowP(M.X(l3), y, M.X(l4), y, smooth(t, cue('d1', 0) - 0.1, 0.5), C.star, 3);
    plate('23°', (M.X(l3) + M.X(l4)) / 2, y + 22, C.star, 20);
  });
  // the satellite chip
  grp(fade(t, S('T3') + 0.3, 0.4) * fadeOut(t, S('d6'), 0.3), () => chip(T('space station'), HE ? t4MD.x + t4MD.w - 10 : t4MD.x + 10, t4MD.y + 28, C.you, HE ? 'right' : 'left'));
  // the strip of the day
  const lit = t4DAY.map((p, i) => i < 3 ? fade(t, t4ChordAt(t, i) - 0.05, 0.25) : fade(t, d3 + 0.3 + (i - 3) * 0.25, 0.3));
  const gS = window01(t, cue('d3', 0) - 0.1, d4 + 0.2, 0.35, 0.4), gL = window01(t, cue('d3', 1) - 0.1, d4 + 0.2, 0.35, 0.4);
  const P = t4DAY;
  const Xs = t4Strip(t4MD.x, t4SY, t4MD.w, t4SH, P, { lit: lit, minW: 5, silence: [[P[0].t1, P[1].t0, gS], [P[2].t1, P[3].t0, gL]] });
  grp(fade(t, S('T3') + 0.4, 0.4), () => t4HoursLabel());
  // d2: the series; d3: the short and the long silence; d4: two series, north and south
  const sA = fade(t, cue('d2', 2) - 0.1, 0.35) * fadeOut(t, d3, 0.4);
  if (sA > 0) { t4Brace(Xs(P[0].t0) - 4, Xs(P[2].t1) + 4, t4SY + t4SH + 30, C.c, sA); grp(sA, () => text(T('series of passes'), (Xs(P[0].t0) + Xs(P[2].t1)) / 2, t4SY + t4SH + 78, C.c, F.UI(19, 700))); }
  grp(gS, () => { const m = (Xs(P[0].t1) + Xs(P[1].t0)) / 2; t4Brace(Xs(P[0].t1), Xs(P[1].t0), t4SY + t4SH + 30, C.d, 1); text(T('short silence: one lap'), m + 14, t4SY + t4SH + 78, C.d, F.UI(19, 700), 'right'); });
  grp(gL, () => { const a = Xs(P[2].t1), b = Xs(P[3].t0); t4Brace(a, b, t4SY + t4SH + 30, C.d, 1); text(T('long silence: hours'), (a + b) / 2 - 20, t4SY + t4SH + 78, C.d, F.UI(19, 700), 'left'); });
  const tA = fade(t, cue('d4', 0) - 0.1, 0.35);
  if (tA > 0) [[0, 2, 1], [3, 4, 2]].forEach(([i0, i1, c]) => {
    const a = Xs(P[i0].t0) - 4, b = Xs(P[i1].t1) + 4;
    t4Brace(a, b, t4SY + t4SH + 30, C.c, tA);
    grp(tA * fade(t, cue('d4', c) - 0.1, 0.35), () => text(T(c === 1 ? 'heading north' : 'heading south'), (a + b) / 2, t4SY + t4SH + 78, C.c, F.UI(19, 700)));
  });
  // d4: the readouts, on the reading side (over the southern ocean of the map)
  const rp = pop(t, cue('d4', 3) - 0.05, 0.45), rx = RX(t4MD.x + 14, 300), ry = 330;
  popAt(rp, rx + 150, ry + 60, () => grp(fadeOut(t, d5 - 0.1, 0.4), () => {
    card(rx, ry, 300, 122, C.hair2, 'f0');
    text(T('≈ 5 passes a day'), rx + 150, ry + 38, C.c, F.UI(28, 700)); text(T('≈ 33 min of contact'), rx + 150, ry + 84, C.text, F.UI(26, 700));
  }));
  // d5: three things set the number
  if (t >= d5 - 0.2) grp(fade(t, d5 - 0.1, 0.4), () => {
    const inA = fade(t, cue('d5', 1) - 0.1, 0.4), laA = fade(t, cue('d5', 2) - 0.1, 0.4);
    grp(inA, () => { latLine(M, INC_ISS, null, C.a, 'right'); latLine(M, -INC_ISS, null, C.a, 'right'); plate('51.6°', t4MD.x + t4MD.w - 10, M.Y(INC_ISS) - 16, C.a, 17, 'right'); });
    grp(laA, () => { line(t4MD.x, M.Y(HERE[0]), t4MD.x + t4MD.w, M.Y(HERE[0]), C.c, 1.8, [8, 6]); plate('32°', t4MD.x + 10, M.Y(HERE[0]) - 16, C.c, 17, 'left'); });
    [["the orbit's height", C.you], ['the inclination', C.a], ['the latitude of the station', C.c]].forEach(([s, col], i) => {
      const p = pop(t, cue('d5', i) - 0.05, 0.4), x = [X(300), 640, X(980)][i];
      popAt(p, x, 300, () => chip(T(s), x, 300, col));
    });
  });
}
// d6: a higher satellite
const t4COLS = [{ h: 486, laps: '15.3 laps a day', n: '5.5 passes a day' }, { h: 698, laps: '14.6 laps a day', n: '7.2 passes a day' }];
function t4SceneD6(t) {
  const d6 = S('d6');
  t4COLS.forEach((c, j) => {
    const cx = X(j === 0 ? 330 : 950), mw = 440, mh = 220, x0 = cx - mw / 2, y0 = 108, a = fade(t, d6 + 0.1 + j * 0.3, 0.5);
    grp(a, () => {
      text(T(c.h + ' km'), cx, 80, C.you, F.UI(32, 700));
      text(T('orbit height'), cx, 80 + (HE ? 0 : 0) - 34, C.muted, F.UI(16, 600));
      const M = worldMap(x0, y0, mw, mh, { window: { lon0: -10, lon1: 80, lat0: 10, lat1: 55 }, landA: 0.6 });
      M.clip(() => c.day.forEach((p) => { M.track(trackPts(c.o, p.t0 - 900, p.t1 + 900, 30), rgba(C.b, 0.45), 1.6); }));
      const wide = j === 1 ? window01(t, cue('d6', 1) - 0.1, cue('d6', 1) + 1.8, 0.2, 0.6) : 0;
      M.cap(HERE[0], HERE[1], c.lam, rgba(C.c, 0.16 + 0.14 * wide), mix(C.c, '#d8fff0', wide), 2 + 2 * wide);
      M.clip(() => c.day.forEach((p) => M.track(trackPts(c.o, p.t0, p.t1, 10), C.c, 3.5)));
      dot(M.X(HERE[1]), M.Y(HERE[0]), 4.5, C.c);
      if (j === 1) grp(fade(t, cue('d6', 1) - 0.05, 0.35), () => {     // the circle of 486 km inside, dashed, and how much wider this one is
        const k = mw / 90, cl = Math.cos(HERE[0] * D2R), r0 = t4COLS[0].lam / D2R * k, r1 = c.lam / D2R * k;
        ctx.save(); ctx.beginPath(); ctx.ellipse(M.X(HERE[1]), M.Y(HERE[0]), r0 / cl, r0, 0, 0, 2 * Math.PI); ctx.setLineDash([6, 5]); ctx.strokeStyle = rgba(C.text, 0.7); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
        plate('+23%', M.X(HERE[1]) + r1 / cl + 8, M.Y(HERE[0]), C.c, 20, 'left');
      });
      grp(fade(t, cue('d6', 0) - 0.1 + j * 0.25, 0.35), () => text(T(c.laps), cx, 360, j === 1 ? C.text : C.ink2, F.UI(24, 700)));
      const pulse = j === 1 ? window01(t, cue('d6', 2) + 0.1, cue('d6', 2) + 1.8, 0.2, 0.6) : 0;
      t4Strip(x0, 400, mw, 26, c.day, { k: 4, minW: 4, col: mix(C.c, '#d8fff0', pulse) });
      grp(fade(t, cue('d6', 2) - 0.1 + j * 0.25, 0.35), () => text(T(c.n), cx, 486, j === 1 ? C.c : C.ink2, F.UI(28, 700)));
    });
  });
}
// d7: Sentinel-2 over latitude 78
const t4S2 = { T: 100.6 * 60, inc: 98.62, lon0: 0 }, t4LS2 = G3.lam(786, 5);
let t4DAY2 = [];
function t4SceneD7(t) {
  const d7 = S('d7'), M = worldMap(t4MD.x, t4MD.y, t4MD.w, t4MD.h, { landA: 0.6 });
  const up = smooth(t, d7 + 0.3, Math.max(1.0, cue('d7', 0) - d7 - 0.4)), lat = mixN(HERE[0], 78, up), lam = mixN(LAM5, t4LS2, up);
  const every = cue('d7', 1) - 0.1, n = t4DAY2.length, dur = Math.max(2.0, E('d7') - every - 0.2);
  // the near-polar laps, one after the other, and their chords in the band
  const pAll = lin(t, every, dur);
  if (pAll > 0) {
    trackOn(M, t4S2, 0, 86400, pAll, rgba(C.b, 0.55), 1.8);
    t4DAY2.forEach((p) => { if (p.t1 <= 86400 * pAll) trackOn(M, t4S2, p.t0, p.t1, 1, C.c, 3.5); });
  }
  t4StationOn(M, lat, lam, window01(t, cue('d7', 0) - 0.1, cue('d7', 0) + 1.4, 0.2, 0.5));
  grp(fade(t, cue('d7', 0) - 0.1, 0.35), () => plate('78° north', M.X(HERE[1]) + 14, M.Y(lat) + 20, C.c, 19, 'left'));
  const swap = fade(t, d7 + 0.4, 0.4);
  chip(swap > 0.5 ? 'Sentinel-2' : T('space station'), HE ? t4MD.x + t4MD.w - 10 : t4MD.x + 10, t4MD.y + 28, C.you, HE ? 'right' : 'left');
  t4Strip(t4MD.x, t4SY, t4MD.w, t4SH, t4DAY2, { lit: t4DAY2.map((p) => fade(t, every + dur * p.t1 / 86400, 0.2)), minW: 5 });
  t4HoursLabel();
  const cp = pop(t, every + dur * 0.98, 0.4);
  popAt(cp, 640, 440, () => chip(T('14 or 15 passes a day'), 640, 440, C.c));
}

/* ------------------------------------------------------------------ E: three things to take away, night on the map */
function t4IconRing(x, y, k, imaging) {
  const R = 18, r = 27;
  circle(x, y, r, rgba(C.you, 0.35), 1.4); earth(x, y, R);
  ctx.save(); ctx.lineWidth = 4;
  if (!imaging) { ctx.strokeStyle = C.d; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2 + 0.28, 1.5 * Math.PI - 0.28); ctx.stroke(); }
  ctx.strokeStyle = imaging ? rgba(C.c, 0.5) : C.c; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2 - 0.28, -Math.PI / 2 + 0.28); ctx.stroke();
  if (imaging) { ctx.strokeStyle = C.b; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2 + 2.3, -Math.PI / 2 + 2.6); ctx.stroke(); }
  ctx.restore();
  if (imaging) { const q = polar(x, y, R, 2.45); targetMark(q[0], q[1], 0.45, C.b); }
  const a = -Math.PI / 2 + ((k * 0.25) % 1) * 2 * Math.PI; dot(x + r * Math.cos(a), y + r * Math.sin(a), 3.5, C.you);
}
function t4IconStrip(x, y, k) {
  ctx.save(); rrect(x - 56, y - 10, 112, 20, 4); ctx.fillStyle = C.panel3; ctx.fill(); ctx.restore();
  [0.12, 0.2, 0.28, 0.6, 0.68].forEach((f, i) => grp(fade(k, 0.2 + i * 0.15, 0.2), () => { ctx.fillStyle = C.c; ctx.fillRect(x - 56 + f * 112 - 2, y - 7, 4, 14); }));
}
function t4SceneE(t) {
  const e5 = S('e5');
  const items = [
    (x, y) => { itemText('pass: inside the coverage circle', x, y - 20, C.text, 30); itemText('silence: everything else', x, y + 24, C.ink2, 26); t4IconRing(X(1130), y, t - S('e2'), false); },
    (x, y) => { itemText('imaging pass: the satellite photographs the target', x, y - 20, C.text, 30); itemText('and downloads it in a later pass', x, y + 24, C.ink2, 26); t4IconRing(X(1130), y, t - S('e3'), true); },
    (x, y) => { itemText('passes come in series', x, y - 20, C.text, 30); itemText('a higher satellite: more passes', x, y + 24, C.ink2, 26); t4IconStrip(X(1130), y, t - S('e4')); }
  ];
  takeaways(t, S('e1') + 0.1, e5 + 0.2, items, [S('e2') + 0.1, S('e3') + 0.1, S('e4') + 0.1]);
  if (t < e5 - 0.2) return;
  grp(fade(t, e5, 0.6), () => {
    const M = worldMap(330, 56, 620, 310, { landA: 0.6 }), go = cue('e5', 0) - 0.1;
    const sunLon = mixN(10, -85, smooth(t, go, 2.4));
    if (t >= go - 0.05) mapNight(M, sunLon, fade(t, go - 0.05, 0.3));
    trackOn(M, t4O, 4 * T_ISS, 5 * T_ISS, 1, rgba(C.b, 0.55), 2);
    t4Chord(M, 0, C.c, 4);
    t4StationOn(M, HERE[0], LAM5, 0);
    grp(fade(t, go + 1.8, 0.4), () => qmark(M.X(HERE[1]) + 58, M.Y(HERE[0]) - 6, 80));
    nextUp(t, cue('e5', 1) - 0.1, 'NEXT TOPIC', 'Satellite day and night, and light periods', 476);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    t4DAY = G3.scan(t4O, HERE[0], HERE[1], LAM5, 86400, 10);
    t4LAP = t4DAY.map((p) => Math.floor(p.t0 / T_ISS));
    t4COLS.forEach((c) => { c.o = { T: G3.period(c.h), inc: INC_ISS, lon0: 120 }; c.lam = G3.lam(c.h, 5); c.day = G3.scan(c.o, HERE[0], HERE[1], c.lam, 86400, 10); });
    t4DAY2 = G3.scan(t4S2, 78, HERE[1], t4LS2, 86400, 10);
    TAGS.push([S('a1') + 0.3, S('T1'), ['altitude to scale']]);
    TAGS.push([S('c1') + 0.1, S('T3'), ['altitude to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) t4SceneS(t);
    if (t >= S('a1') - 0.4 && t < S('T1') + 0.6) grp(fade(t, S('a1') - 0.4, 0.5) * fadeOut(t, S('T1'), 0.5), () => t4SceneA(t));
    if (t >= S('T1') && t < S('b5') + 0.6) grp(fade(t, S('T1'), 0.5) * fadeOut(t, S('b5') - 0.1, 0.5), () => t4SceneB(t));
    if (t >= S('b5') - 0.1 && t < S('b6') + 0.6) grp(fade(t, S('b5'), 0.5) * fadeOut(t, S('b6') - 0.1, 0.5), () => t4SceneB5(t));
    if (t >= S('b6') - 0.1 && t < S('T2') + 0.6) grp(fade(t, S('b6'), 0.5) * fadeOut(t, S('T2'), 0.5), () => t4SceneB6(t));
    if (t >= S('T2') + 0.1 && t < S('T3') + 0.6) grp(fade(t, S('T2') + 0.1, 0.5) * fadeOut(t, S('T3'), 0.5), () => t4SceneC(t));
    if (t >= S('T3') && t < S('d6') + 0.6) grp(fade(t, S('T3'), 0.5) * fadeOut(t, S('d6') - 0.1, 0.5), () => t4SceneD(t));
    if (t >= S('d6') - 0.1 && t < S('d7') + 0.6) grp(fade(t, S('d6'), 0.5) * fadeOut(t, S('d7') - 0.1, 0.5), () => t4SceneD6(t));
    if (t >= S('d7') - 0.1 && t < S('T4') + 0.6) grp(fade(t, S('d7'), 0.5) * fadeOut(t, S('T4'), 0.5), () => t4SceneD7(t));
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => t4SceneE(t));
  }
});
window.VIDEO = VIDEO;
