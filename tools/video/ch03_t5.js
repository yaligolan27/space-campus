/* Apollo chapter 3, topic 5 summary video, "Satellite day and night, and light periods" (2026-12-09): the scenes, in English and
   Hebrew. Narration rows and cue words: tools/video/ch03_t5_script.py; storyboard: courses/apollo/chapters/03-ground-track-and-passes/
   videos/plan.md, section 5.6 (English terms: section 8.3). Timeline: courses/apollo/chapters/03-ground-track-and-passes/videos/t5/
   timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js, the chapter library sims/00-shared.js and ch03_kit.js.
   Scenes: S title · A the side view to scale (t5-shadow): the Sun on the left, the shadow is a cylinder as wide as the Earth, the
   station's orbit runs through it: satellite day (orange) and night (purple), 36 min of dark and 57 of light, 15 or 16 times a day;
   a close-up of the satellite (panels, batteries, temperature) · B the camera pulls back to three orbits drawn to scale (station 39 %,
   GPS 7.7 %, geostationary 4.8 %; about 35 min in all low orbits, 69 min in the geostationary orbit); the orbit seen from the Sun
   (t5-beta): the beta angle, the night shrinks and vanishes above about 70°; the eclipse seasons of a geostationary satellite
   · C the Earth from above the pole (t5-twilight), Sun on the left: two lamps, light on the ground and on the satellite; noon,
   midnight, an hour after sunset (the shadow reaches 225 km above the observer, the satellite is at 420 km: an enlargement); the
   twilight window (81 min after sunset and before sunrise); the camera needs a lit target · D the pass time drifts: the orbital plane
   5° a day west, the Sun 1° a day east, about 6° a day, about 24 min earlier each day; the 60-day plot (t5-periods): dark period,
   light period, peak light period; the sun-synchronous orbit at about 97° · E three things to take away, five pictures of the
   chapter, the question of the chapter summary.
   Colours: purple the shadow and everything dark, orange the satellite in sunlight (and the passes in daylight), gold the satellite
   and its orbit, the Sun's colour for the Sun.
   The side views, the view from the Sun, the pole view, the enlargement, the year bar and the 60-day plot are diagrams (not mirrored;
   the Sun stays on the left). Reading-order layouts follow X() / RX() / AL(): the lap bar of a4, the readouts under the close-up,
   the chips of b2 and b3, the beta sketch and its readout, the lamps of C and its two cases (c5), the readouts of d1 and d2, the
   inclination chip of d5, the takeaways and the five pictures of e5. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 3 · TOPIC 5 · SUMMARY': 'פרק 3 · נושא 5 · סיכום', 'Satellite day and night, and light periods': 'יום ולילה לווייני ותקופות אור',
  'When is the satellite in sunlight, and when is the ground below it?': 'מתי הלוויין באור, ומתי הקרקע שמתחתיו באור?',
  'shadow': 'צל', 'shadow width = Earth width': 'רוחב הצל = רוחב כדור הארץ', 'satellite day': 'יום לווייני', 'satellite night': 'לילה לווייני',
  'eclipse': 'ליקוי', '36 min': '36 דקות', '57 min': '57 דקות', 'one lap': 'הקפה אחת', '15 or 16 times a day': '15 או 16 פעמים ביממה',
  'solar panels': 'פאנלים סולריים', 'batteries': 'סוללות', 'temperature': 'טמפרטורה',
  'space station · 39%': 'תחנת החלל · 39%', 'geostationary · 4.8%': 'גאוסטציונרי · 4.8%', '≈ 35 min': '≈ 35 דקות',
  'in all low orbits': 'בכל המסלולים הנמוכים', '69 min': '69 דקות', 'seen from the Sun': 'מבט מהשמש',
  'Sun in the orbital plane': 'השמש במישור המסלול', 'beta angle': 'זווית β', 'orbital plane': 'מישור המסלול', 'Sun': 'שמש',
  'from the side': 'מבט מהצד', 'no night': 'בלי לילה', 'geostationary: eclipse seasons': 'גאוסטציונרי: עונות ליקוי', 'equinox': 'יום שוויון',
  'Jan': 'ינו׳', 'Feb': 'פבר׳', 'Mar': 'מרץ', 'Apr': 'אפר׳', 'May': 'מאי', 'Jun': 'יוני', 'Jul': 'יולי', 'Aug': 'אוג׳', 'Sep': 'ספט׳',
  'Oct': 'אוק׳', 'Nov': 'נוב׳', 'Dec': 'דצמ׳',
  'light on the ground': 'אור על הקרקע', 'light on the satellite': 'אור על הלוויין', 'noon': 'צהריים', 'midnight': 'חצות',
  'an hour after sunset': 'שעה אחרי השקיעה', 'around the observer, enlarged': 'סביב הצופה, מוגדל', 'dark ground': 'קרקע חשוכה',
  'sunlight': 'אור שמש', '225 km': '225 ק״מ', '420 km': '420 ק״מ', 'twilight window': 'חלון הדמדומים', '81 min': '81 דקות',
  'visible to the eye': 'נראה בעין', 'visible light': 'אור נראה', 'lit satellite, dark ground': 'לוויין מואר, קרקע חשוכה',
  'lit ground': 'קרקע מוארת',
  'orbital plane: 5° a day west': 'מישור המסלול: 5° ביום מערבה', "Sun's direction: 1° a day east": 'כיוון השמש: 1° ביום מזרחה',
  '≈ 6° a day': '≈ 6° ביום', '1° = 4 min': '1° = 4 דקות', '≈ 24 min earlier each day': '≈ 24 דקות מוקדם יותר בכל יום',
  'the Earth turns': 'כדור הארץ מסתובב', '≈ 60 days': '≈ 60 יום', 'local time': 'שעה מקומית', 'days': 'ימים',
  'heading north': 'בדרך צפונה', 'heading south': 'בדרך דרומה', 'dark period': 'תקופת חושך', 'light period': 'תקופת אור',
  'peak light period': 'תקופת שיא אור', 'inclination': 'נטייה', 'same local time': 'אותה שעה מקומית',
  'sun-synchronous orbit': 'המסלול ההליוסינכרוני', 'chapter 4': 'פרק 4',
  'day and night on every lap': 'יום ולילה בכל הקפה', 'space station: up to 39% night': 'בתחנת החלל, עד 39% לילה',
  'light on the satellite, light on the ground': 'אור על הלוויין ואור על הקרקע', 'two different things': 'שני דברים שונים',
  'the pass time drifts': 'שעת החליפות נודדת', 'dark, light and peak light periods': 'תקופת חושך, תקופת אור, תקופת שיא אור',
  'CHAPTER SUMMARY': 'סיכום הפרק', 'When does the satellite pass over me, and for how long?': 'מתי הלוויין עובר מעליי, ולכמה זמן?'
});
function t5Plin(t, knots) {        // piecewise-linear value through [time, value] knots (clamped at both ends)
  if (t <= knots[0][0]) return knots[0][1];
  for (let i = 1; i < knots.length; i++) if (t <= knots[i][0]) return mixN(knots[i - 1][1], knots[i][1], (t - knots[i - 1][0]) / Math.max(1e-6, knots[i][0] - knots[i - 1][0]));
  return knots[knots.length - 1][1];
}
const t5Min = (v) => Math.round(v) + (HE ? ' דקות' : ' min');
const t5Sh = (R, r) => Math.asin(Math.min(1, R / r));       // half the arc of an orbit inside the shadow band (rad), Sun in the plane
function t5InShadow(phi, R, r) { return Math.cos(phi) > 0 && Math.abs(r * Math.sin(phi)) < R; }
function t5Arc(cx, cy, r, phi0, phi1, col, w) {              // an arc from phi0 to phi1, math angles (counterclockwise on screen)
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, r, -phi0, -phi1, true); ctx.stroke(); ctx.restore();
}
function t5NightHalf(cx, cy, R, a, ang) {                    // the night half of the Earth, away from the Sun (ang: canvas angle of the Sun, default left)
  const s = ang === undefined ? Math.PI : ang;
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, s + Math.PI / 2, s + 1.5 * Math.PI); ctx.closePath(); ctx.fillStyle = 'rgba(5,7,18,' + (0.6 * a).toFixed(3) + ')'; ctx.fill(); ctx.restore();
}
function t5Rays(cx, cy, R, a, x0, step) {                    // sunlight from the left: dashed rays that stop on the Earth or run past it
  grp(a, () => { for (let y = cy - 6 * (step || 34); y <= cy + 6 * (step || 34) + 1; y += step || 34) { const dy = y - cy, x1 = Math.abs(dy) < R ? cx - Math.sqrt(R * R - dy * dy) : W; line(x0 || 24, y, x1, y, rgba(C.starHot, 0.32), 1.2, [2, 6]); } });
}
function t5SatDot(x, y, dark) {                              // the satellite: gold in sunlight, dim purple in the shadow
  if (dark) { dot(x, y, 5, mix(C.e, C.sky, 0.25)); circle(x, y, 8.5, rgba(C.e, 0.7), 1.4); } else sat(x, y, 1);
}
function t5Ping(x, y, t, t0, col, r) { const u = lin(t, t0, 0.8); if (u <= 0 || u >= 1) return; circle(x, y, 8 + (r || 30) * u, rgba(col || C.star, 1 - u), 2.5); }

/* ------------------------------------------------------------------ S: title */
function t5Mini(cx, cy, R, r, phi, a) {     // a small side view: rays from the left, the Earth, its shadow, the orbit, the satellite
  grp(a, () => {
    ctx.fillStyle = rgba(C.e, 0.25); ctx.fillRect(cx, cy - R, R * 6, 2 * R);
    for (let k = -2; k <= 2; k++) { const y = cy + k * R * 0.42, x1 = cx - Math.sqrt(R * R - (y - cy) * (y - cy)); line(cx - r - 3 * R, y, x1, y, rgba(C.starHot, 0.4), 1.1, [2, 5]); }
    earth(cx, cy, R); t5NightHalf(cx, cy, R, 1);
    const sh = t5Sh(R, r);
    t5Arc(cx, cy, r, sh, 2 * Math.PI - sh, C.b, 2.5); t5Arc(cx, cy, r, -sh, sh, C.e, 2.5);
    t5SatDot(cx + r * Math.cos(phi), cy - r * Math.sin(phi), t5InShadow(phi, R, r));
  });
}
function t5SceneS(t) {
  topicTitleFit(t, 0.3, S('a1') - 0.1, 'CHAPTER 3 · TOPIC 5 · SUMMARY', 'Satellite day and night, and light periods', 'When is the satellite in sunlight, and when is the ground below it?');
  t5Mini(600, 548, 28, 40, 1.2 + 1.1 * (t - S('s1')), window01(t, S('s1') + 1.0, S('a1') - 0.1, 0.6, 0.5));
}

/* ------------------------------------------------------------------ A: the shadow, satellite day and night (side view, to scale) */
const t5A = { cx: 560, cy: 320, R: 150 }, t5Ar = 150 * (RE + 420) / RE;
function t5PhiA(t) { return D2R * t5Plin(t, [[S('a2'), 115], [E('a2'), 115 + 540], [E('a4') + 0.8, 115 + 540 + 40 * (E('a4') + 0.8 - E('a2'))]]); }
function t5SceneA(t) {
  const { cx, cy, R } = t5A, r = t5Ar, a1 = S('a1'), sh = t5Sh(R, r);
  sunGlow(fade(t, a1 - 0.4, 0.6), cy);
  const g = smooth(t, cue('a1', 0) - 0.1, 1.3);
  if (g > 0) shadowBand(cx, cy, R, cx + (W - cx) * g, 1);
  t5Rays(cx, cy, R, fade(t, a1 - 0.2, 0.6));
  earth(cx, cy, R); t5NightHalf(cx, cy, R, 1);
  // [shadow] its name; [cylinder] its edges and its width
  grp(fade(t, cue('a1', 0) + 0.5, 0.4), () => plate('shadow', 1010, cy - 46, C.e, 22));
  const cyl = fade(t, cue('a1', 1) - 0.1, 0.4);
  if (cyl > 0) grp(cyl, () => {
    const pulse = window01(t, cue('a1', 1) - 0.1, cue('a1', 1) + 1.5, 0.2, 0.6), col = mix(C.e, '#ffffff', 0.35 * pulse);
    line(cx, cy - R, W, cy - R, col, 2 + 1.5 * pulse); line(cx, cy + R, W, cy + R, col, 2 + 1.5 * pulse);
    dim(1186, cy - R, 1186, cy + R, smooth(t, cue('a1', 1), 0.6), null, 0, 0, null, null, C.e);
    grp(fade(t, cue('a1', 1) + 0.4, 0.4), () => plate('shadow width = Earth width', 1168, cy + 46, C.e, 20, 'right'));
  });
  // the orbit: gold, then orange in the light [lit] and purple in the shadow [night]
  const oA = fade(t, S('a2') - 0.1, 0.5);
  if (oA > 0) grp(oA, () => {
    circle(cx, cy, r, rgba(C.you, 0.65), 2);
    grp(fade(t, cue('a3', 0) - 0.1, 0.5), () => t5Arc(cx, cy, r, sh, 2 * Math.PI - sh, C.b, 4));
    grp(fade(t, cue('a3', 2) - 0.1, 0.5), () => t5Arc(cx, cy, r, -sh, sh, C.e, 4));
    const phi = t5PhiA(t), x = cx + r * Math.cos(phi), y = cy - r * Math.sin(phi);
    t5SatDot(x, y, t5InShadow(phi, R, r));
    t5Ping(x, y, t, cue('a2', 0) - 0.1, C.star, 26);
  });
  grp(fade(t, cue('a3', 1) - 0.1, 0.35), () => plate('satellite day', cx - r - 16, cy, C.b, 22, 'right'));
  grp(fade(t, cue('a3', 2) - 0.1, 0.35), () => plate('satellite night', cx + r + 16, cy - 16, C.e, 22, 'left'));
  grp(fade(t, cue('a3', 3) - 0.1, 0.35), () => plate('eclipse', cx + r + 16, cy + 18, C.e, 17, 'left'));
  // a4: one lap as a bar on the reading side (dark first, then light), then its copies through the day
  const px = RX(60, 400), by = 100, fD = 36 / 92.8;
  grp(fade(t, S('a4') + 0.1, 0.4), () => {
    const gD = smooth(t, cue('a4', 0) - 0.1, 0.6), gL = smooth(t, cue('a4', 1) - 0.1, 0.8);
    lapBar(px, by, 400, [{ f0: 0, f1: fD * gD, col: C.e }, { f0: fD, f1: fD + (1 - fD) * gL, col: C.b }], { h: 28 });
    grp(fade(t, cue('a4', 0) + 0.2, 0.3), () => text(T('36 min'), px + 400 * fD / 2, by + 34, C.e, F.UI(20, 700)));
    grp(fade(t, cue('a4', 1) + 0.3, 0.3), () => text(T('57 min'), px + 400 * (fD + 1) / 2, by + 34, C.b, F.UI(20, 700)));
    grp(fade(t, S('a4') + 0.3, 0.4), () => text(T('one lap'), px + 200, by - 30, C.ink2, F.UI(18, 700)));
    const c2 = cue('a4', 2);
    for (let i = 0; i < 16; i++) {
      const a = fade(t, c2 - 0.1 + i * 0.08, 0.2); if (a <= 0) continue;
      grp(a, () => { const x = px + i * 25, y = by + 62; ctx.fillStyle = C.e; ctx.fillRect(x, y, 22 * fD, 8); ctx.fillStyle = C.b; ctx.fillRect(x + 22 * fD, y, 22 * (1 - fD), 8); });
    }
    grp(fade(t, c2 + 1.2, 0.4), () => plate('15 or 16 times a day', px + 200, by + 92, C.text, 20));
  });
}
// a5: the satellite up close, in and out of the shadow
function t5LightA5(t) { return clamp(1 - smooth(t, cue('a5', 0) - 0.1, 0.7) + smooth(t, cue('a5', 2) + 1.7, 0.7)); }
function t5BigSat(x, y, L) {
  const bw = 76, pw = 150, ph = 66, st = 16;
  [[-1], [1]].forEach(([s]) => {
    const x0 = s < 0 ? x - bw / 2 - st - pw : x + bw / 2 + st;
    line(x + s * bw / 2, y, x + s * (bw / 2 + st), y, C.ink2, 3);
    if (L > 0) { const g = ctx.createRadialGradient(x0 + pw / 2, y, 0, x0 + pw / 2, y, pw * 0.8); g.addColorStop(0, rgba(C.starHot, 0.22 * L)); g.addColorStop(1, rgba(C.starHot, 0)); ctx.fillStyle = g; ctx.fillRect(x0 - 40, y - 100, pw + 80, 200); }
    ctx.save(); rrect(x0, y - ph / 2, pw, ph, 4); ctx.fillStyle = mix('#18213a', C.a, 0.2 + 0.55 * L); ctx.fill(); ctx.strokeStyle = mix(C.ink2, C.starHot, 0.5 * L); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    for (let k = 1; k < 5; k++) line(x0 + k * pw / 5, y - ph / 2, x0 + k * pw / 5, y + ph / 2, rgba('#ffffff', 0.14), 1);
    line(x0, y, x0 + pw, y, rgba('#ffffff', 0.14), 1);
  });
  ctx.save(); rrect(x - bw / 2, y - bw / 2, bw, bw, 8); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  line(x, y - bw / 2, x, y - bw / 2 - 18, C.ink2, 2.5); dot(x, y - bw / 2 - 20, 4, C.ink2);
  circle(x, y, 14, rgba(C.you, 0.8), 2);
}
function t5SceneA5(t) {
  const L = t5LightA5(t), c0 = cue('a5', 0), c1 = cue('a5', 1), c2 = cue('a5', 2), sx = 640, sy = 270;
  ctx.fillStyle = rgba(C.e, 0.16 * (1 - L)); ctx.fillRect(0, 0, W, H);
  sunGlow(L, sy);
  grp(L, () => [-24, 0, 24].forEach((d) => line(30, sy + d, sx - 38 - 16 - 150 - 6, sy + d, rgba(C.starHot, 0.45), 1.4, [3, 6])));
  t5BigSat(sx, sy, L);
  grp(fade(t, S('a5') + 0.4, 0.4), () => plate('solar panels', sx + 38 + 16 + 75, sy + 56, C.a, 18));
  // satellite day or night, as a chip over it
  grp(L, () => chip(T('satellite day'), sx, 112, C.b));
  grp(1 - L, () => chip(T('satellite night'), sx, 112, C.e));
  t5Ping(sx - 130, sy, t, c0 - 0.1, C.e, 40);
  // the readouts, in reading order under the satellite
  const lev = t5Plin(t, [[S('a5'), 0.72], [c0, 0.92], [c1 - 0.1, 0.92], [c2 + 1.7, 0.42], [E('a5'), 0.7]]);
  const tem = t5Plin(t, [[S('a5'), 0.72], [c2 - 0.1, 0.72], [c2 + 1.4, 0.22], [c2 + 1.8, 0.22], [E('a5'), 0.66]]);
  grp(fade(t, S('a5') + 0.6, 0.4), () => {
    const bx = X(560), tx = X(720), y = 470;
    battery(bx, y, lev, 1.3); text(T('batteries'), bx, y + 62, C.ink2, F.UI(18, 700));
    thermo(tx, y - 4, tem, 1.3); text(T('temperature'), tx, y + 62, C.ink2, F.UI(18, 700));
    t5Ping(bx, y, t, c1 - 0.1, C.d, 30); t5Ping(tx, y, t, c2 - 0.1, C.a, 30);
  });
}

/* ------------------------------------------------------------------ B: the altitude (to scale), the beta angle, eclipse seasons */
const t5RG = 26560, t5RGEO = 42164;     // the orbit radii of GPS and of the geostationary orbit (km)
function t5ZB(t) { return smooth(t, S('b1') + 0.1, Math.max(1.0, cue('b1', 0) - S('b1') - 0.5)); }
function t5SceneB(t) {
  const z = t5ZB(t), R = mixN(150, 34, z), cx = mixN(560, 640, z), cy = mixN(320, 330, z), b1 = S('b1');
  const radii = [R * (RE + 420) / RE, R * t5RG / RE, R * t5RGEO / RE];
  sunGlow(1, cy);
  shadowBand(cx, cy, R, W, 1);
  t5Rays(cx, cy, R, 1, 24, Math.max(12, 34 * R / 150 + 8 * z));
  earth(cx, cy, R); t5NightHalf(cx, cy, R, 1);
  const show = [1, fade(t, cue('b1', 0) - 0.1, 0.5), fade(t, cue('b1', 0) + 0.7, 0.5)];
  const chipT = [cue('b2', 0), cue('b2', 1), cue('b2', 2)], speed = [40, 40 * 92.8 / 718, 40 * 92.8 / 1436];
  radii.forEach((r, k) => {
    if (show[k] <= 0) return;
    const sh = t5Sh(R, r), pulse = window01(t, chipT[k] - 0.1, chipT[k] + 1.6, 0.2, 0.6);
    grp(show[k], () => {
      circle(cx, cy, r, rgba(C.you, 0.45 + 0.3 * pulse), 1.6 + pulse);
      if (k === 0) t5Arc(cx, cy, r, sh, 2 * Math.PI - sh, C.b, 3);
      const pA = k === 0 ? 1 : smooth(t, cue('b1', 1) - 0.1 + (k - 1) * 0.35, 0.6);
      if (pA > 0) t5Arc(cx, cy, r, -sh * pA, sh * pA, mix(C.e, '#ffffff', 0.3 * pulse), 4 + 3 * pulse);
      const phi = D2R * (150 + k * 70 + speed[k] * (t - b1)), x = cx + r * Math.cos(phi), y = cy - r * Math.sin(phi);
      t5SatDot(x, y, t5InShadow(phi, R, r));
    });
  });
  // b2, b3: the share of the lap in the shadow, then the minutes (a column on the reading side)
  const cx0 = HE ? 1220 : 60, anc = HE ? 'right' : 'left', ys = [170, 300, 430];
  ['space station · 39%', 'GPS · 7.7%', 'geostationary · 4.8%'].forEach((s, k) => {
    const p = pop(t, chipT[k] - 0.05, 0.4);
    popAt(p, cx0, ys[k], () => chip(T(s), cx0, ys[k], C.e, anc));
  });
  grp(fade(t, cue('b3', 0) - 0.1, 0.4), () => {
    const w = plate('≈ 35 min', cx0 + (HE ? -6 : 6), ys[0] + 42, C.e, 22, anc);
    text(T('in all low orbits'), cx0 + (HE ? -1 : 1) * (w + 26), ys[0] + 43, C.muted, F.UI(16, 600), anc);
  });
  grp(fade(t, cue('b3', 1) - 0.1, 0.4), () => plate('69 min', cx0 + (HE ? -6 : 6), ys[2] + 42, C.e, 22, anc));
}
// b4, b5: the orbit as the Sun sees it, and the beta angle
const t5BV = { cy: 312, rk: 210 };
function t5Beta(t) {
  return t5Plin(t, [[S('b4'), 2.5], [cue('b4', 1) - 0.1, 2.5], [cue('b4', 1) + 1.0, 20], [S('b5') + 0.2, 20], [cue('b5', 0) + 0.6, 50],
    [cue('b5', 1) - 0.2, 70], [cue('b5', 1) + 0.9, 76]]);
}
function t5SceneB4(t) {
  const b4 = S('b4'), beta = t5Beta(t), cx = X(770), { cy, rk } = t5BV, Rk = rk * RE / (RE + 420);
  text(T('seen from the Sun'), cx, 58, C.muted, F.UI(18, 700));
  betaView(cx, cy, Rk, rk, beta, 0.9 * (t - b4) + 2.2, 1);
  grp(window01(t, cue('b4', 0) - 0.1, S('b5') + 0.3, 0.35, 0.4), () => plate('Sun in the orbital plane', cx, cy + Rk + 30, C.star, 20));
  t5Ping(cx + rk, cy, t, cue('b4', 0) - 0.1, C.b, 30);
  // [beta]: the sketch from the side, on the reading side
  const px = RX(70, 300), sA = fade(t, cue('b4', 1) - 0.15, 0.4);
  if (sA > 0) grp(sA, () => {
    const ex = px + 190, ey = 250, b = beta * D2R, L = 130;
    text(T('from the side'), px + 150, 82, C.muted, F.UI(17, 700));
    line(ex - L, ey, ex + 110, ey, C.you, 2.5); dot(ex + 110, ey, 4, C.you);
    text(T('orbital plane'), ex + 10, ey + 26, C.you, F.UI(16, 700));
    const sx = ex - L * Math.cos(b), sy = ey - L * Math.sin(b);
    line(sx, sy, ex - 20 * Math.cos(b), ey - 20 * Math.sin(b), rgba(C.starHot, 0.75), 2, [3, 5]);
    dot(sx, sy, 10, C.star); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(sx + 13 * Math.cos(a), sy + 13 * Math.sin(a), sx + 18 * Math.cos(a), sy + 18 * Math.sin(a), C.star, 1.6); }
    earth(ex, ey, 16);
    if (beta > 1) { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ex, ey, 62, Math.PI, Math.PI + b); ctx.stroke(); ctx.restore(); }
    const lx = -90 + 85 * clamp(b / 1.3);             // above the line to the Sun, clear of the Sun at every angle
    text('β = ' + Math.round(beta) + '°', ex + lx, ey + lx * Math.tan(Math.min(b, 1.35)) - 22, C.star, F.SN(20), 'left');
    plate('beta angle', px + 150, ey + 66, C.star, 20);
  });
  // b5: the night of the lap, as the angle grows
  const rA = fade(t, S('b5') + 0.1, 0.4);
  if (rA > 0) grp(rA, () => readout(T('satellite night'), t5Min(G3.eclipse(420, beta) * T_ISS / 60), px + 150, 440, C.e, 220));
  const nA = pop(t, cue('b5', 1) + 0.15, 0.4);
  popAt(nA, cx, cy + rk + 48, () => chip(T('no night'), cx, cy + rk + 48, C.b));
}
// b6: the year of a geostationary satellite
const t5MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], t5MD = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function t5SceneB6(t) {
  const b6 = S('b6'), x0 = 140, w = 1000, y = 300, h = 44, Xd = (d) => x0 + d / 365 * w, p = smooth(t, b6 + 0.1, 1.2);
  ctx.save(); rrect(x0, y - h / 2, w * p, h, 6); ctx.fillStyle = hx(C.panel3, 'ee'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  let d = 0;
  t5MON.forEach((m, i) => {
    const a = fade(t, b6 + 0.1 + i * 0.09, 0.3);
    if (a > 0) grp(a, () => { if (i) line(Xd(d), y - h / 2, Xd(d), y + h / 2, C.line, 1); text(T(m), Xd(d + t5MD[i] / 2), y + h / 2 + 20, C.muted, F.UI(16, 600)); });
    d += t5MD[i];
  });
  const sA = smooth(t, cue('b6', 0) - 0.1, 0.8);
  [[79, 57, 103], [265, 243, 289]].forEach(([eq, d0, d1]) => {
    grp(fade(t, b6 + 1.0, 0.4), () => { line(Xd(eq), y - h / 2 - 12, Xd(eq), y + h / 2, rgba(C.text, 0.6), 1.4, [3, 3]); text(T('equinox'), Xd(eq), y - h / 2 - 26, C.ink2, F.UI(16, 600)); });
    if (sA > 0) { ctx.fillStyle = rgba(C.e, 0.85); ctx.fillRect(Xd(eq - (eq - d0) * sA), y - h / 2 + 4, Xd(eq + (d1 - eq) * sA) - Xd(eq - (eq - d0) * sA), h - 8); }
  });
  grp(fade(t, cue('b6', 0) + 0.3, 0.4), () => plate('geostationary: eclipse seasons', 640, y - 110, C.e, 24));
}

/* ------------------------------------------------------------------ C: light on the ground, light on the satellite (above the pole) */
const t5PC = { cx: 330, cy: 320, R: 170 }, t5Pr = 170 * (RE + 420) / RE;
function t5HourC(t) {          // the observer's local hour: noon, round to midnight, then (a cut) an hour after sunset
  if (t >= S('c3') + 0.25) return 19;
  return t5Plin(t, [[S('T2'), 10.6], [cue('c2', 0) - 0.2, 12], [cue('c2', 0) + 0.5, 12], [cue('c2', 1) - 0.1, 24]]);
}
function t5GroundLit(h) { const hh = ((h % 24) + 24) % 24; return hh >= 6 && hh <= 18 ? 1 : 0; }
function t5SatLit(h) { const a = -h * 15 * D2R, x = t5Pr * Math.cos(a), y = t5Pr * Math.sin(a); return x > 0 && Math.abs(y) < t5PC.R ? 0 : 1; }
function t5Lamp(t, fn) { let s = 0; for (let k = 0; k < 6; k++) s += fn(t5HourC(t - k * 0.06)); return s / 6; }
const t5EN = { x: 680, y: 164, w: 520, h: 396, ox: 940, oy: 520, k: 0.55 };
function t5EnlP(gx, gy) {      // km around the Earth's centre (canvas axes) -> the enlargement; the observer at local hour 19, its zenith up
  const al = 75 * D2R, ex = Math.cos(al), ey = Math.sin(al), dx = gx - RE * ex, dy = gy - RE * ey;
  return [t5EN.ox + t5EN.k * (dx * ey - dy * ex), t5EN.oy - t5EN.k * (dx * ex + dy * ey)];
}
function t5Enlarge(t, a) {
  const { x, y, w, h, ox, oy, k } = t5EN, c3 = S('c3');
  grp(a, () => {
    ctx.save(); rrect(x, y, w, h, 12); ctx.fillStyle = C.sky; ctx.fill(); ctx.clip();
    // the shadow cylinder (purple), the ground (dark), rays of sunlight above the edge of the shadow
    const q = [[0, -RE], [9000, -RE], [9000, RE], [0, RE]].map((p) => t5EnlP(p[0], p[1]));
    ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = rgba(C.e, 0.22); ctx.fill();
    const e0 = t5EnlP(-2000, RE), e1 = t5EnlP(9000, RE);
    line(e0[0], e0[1], e1[0], e1[1], mix(C.e, '#ffffff', 0.25 * window01(t, cue('c3', 2) - 0.1, cue('c3', 2) + 1.5, 0.2, 0.6)), 2);
    [70, 330, 450, 570, 700].forEach((d) => { const r0 = t5EnlP(-2000, RE + d), r1 = t5EnlP(9000, RE + d); line(r0[0], r0[1], r1[0], r1[1], rgba(C.starHot, 0.3), 1.2, [2, 6]); });
    const gc = t5EnlP(0, 0); ctx.beginPath(); ctx.arc(gc[0], gc[1], RE * k, 0, 2 * Math.PI); ctx.fillStyle = '#0b1020'; ctx.fill(); ctx.strokeStyle = rgba(C.a, 0.7); ctx.lineWidth = 2; ctx.stroke();
    const sP = t5EnlP((RE + 420) * Math.cos(75 * D2R), (RE + 420) * Math.sin(75 * D2R));
    // [satellite] a ray reaches it
    const pr = smooth(t, cue('c3', 1) - 0.1, 0.7);
    if (pr > 0) { const r0 = t5EnlP(-1500, (RE + 420) * Math.sin(75 * D2R)); line(r0[0], r0[1], mixN(r0[0], sP[0], pr), mixN(r0[1], sP[1], pr), rgba(C.starHot, 0.9), 2.2); }
    grp(fade(t, c3 + 0.6, 0.4), () => { plate('shadow', x + 80, oy - 34, C.e, 18); plate('sunlight', x + 90, y + 70, C.star, 18); });
    grp(fade(t, cue('c3', 0) - 0.1, 0.35), () => plate('dark ground', x + 120, oy + 26, C.e, 18));
    // [shadow] 225 km up to the edge of the shadow; [four] 420 km up to the satellite
    const d1 = smooth(t, cue('c3', 2) - 0.1, 0.6), d2 = smooth(t, cue('c3', 3) - 0.1, 0.6), eY = oy - 225 * k;
    if (d1 > 0) { dim(ox, oy, ox, eY, d1, null, 0, 0, null, null, C.e); grp(clamp(d1 * 2 - 1), () => plate('225 km', ox + 14, (oy + eY) / 2, C.e, 20, 'left')); }
    if (d2 > 0) {
      const xx = ox + 120; line(sP[0] + 12, sP[1], xx + 8, sP[1], rgba(C.text, 0.45), 1.2, [3, 4]);
      dim(xx, oy, xx, sP[1], d2, null, 0, 0, null, null, C.you); grp(clamp(d2 * 2 - 1), () => plate('420 km', xx + 14, (oy + sP[1]) / 2, C.you, 20, 'left'));
    }
    observer(ox - 30, oy, 0, C.c, 1);
    // c4 [only]: seen by eye, a bright point
    const vA = fade(t, cue('c4', 3) - 0.1, 0.4);
    if (vA > 0) grp(vA, () => { line(ox - 29, oy - 36, sP[0], sP[1], rgba(C.text, 0.75), 1.4, [4, 4]); brightStar(sP[0], sP[1], 7, 1); plate('visible to the eye', ox - 120, oy - 150, C.text, 18); });
    if (vA < 1) sat(sP[0], sP[1], 1);
    ctx.restore();
    ctx.save(); rrect(x, y, w, h, 12); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
    text(T('around the observer, enlarged'), x + w / 2, y - 18, C.muted, F.UI(17, 700));
  });
}
function t5Case(t, yc, lit, a, aP, mark) {     // c5: one case in the right half: the ground, the satellite and its cone (a), the picture (aP)
  const pX = (x) => HE ? 1880 - x : x;
  grp(a, () => {
    const gx0 = Math.min(pX(700), pX(940)), sx = pX(820), sy = yc - 52, gy = yc + 46;
    ctx.fillStyle = lit ? rgba(C.star, 0.35) : rgba(C.e, 0.3); ctx.fillRect(gx0, gy, 240, 16);
    line(gx0, gy, gx0 + 240, gy, lit ? rgba(C.star, 0.8) : rgba(C.e, 0.8), 1.5);
    coneOfView(sx, sy, sx - 44, gy, sx + 44, gy, C.b, 1);
    sat(sx, sy, 1);
    const px = pX(1062), pw = 124, ph = 84;
    if (aP <= 0) return;
    ctx.globalAlpha *= aP;
    ctx.save(); rrect(px - pw / 2, yc - ph / 2, pw, ph, 6); ctx.clip();
    if (lit) {
      const g = ctx.createLinearGradient(0, yc - ph / 2, 0, yc + ph / 2); g.addColorStop(0, '#5d8fbf'); g.addColorStop(1, '#a9c8de'); ctx.fillStyle = g; ctx.fillRect(px - pw / 2, yc - ph / 2, pw, ph);
      ctx.fillStyle = '#4f7d55'; ctx.beginPath(); ctx.moveTo(px - pw / 2, yc + 14); ctx.quadraticCurveTo(px - 20, yc - 12, px + 10, yc + 10); ctx.quadraticCurveTo(px + 40, yc - 4, px + pw / 2, yc + 12); ctx.lineTo(px + pw / 2, yc + ph / 2); ctx.lineTo(px - pw / 2, yc + ph / 2); ctx.fill();
      ctx.fillStyle = '#c9a66b'; ctx.fillRect(px - 24, yc + 18, 18, 10); ctx.fillRect(px + 14, yc + 22, 14, 8);
    } else { ctx.fillStyle = '#05070c'; ctx.fillRect(px - pw / 2, yc - ph / 2, pw, ph); }
    ctx.restore();
    ctx.save(); rrect(px - pw / 2, yc - ph / 2, pw, ph, 6); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    const mx = pX(1150);
    popAt(mark, mx, yc, () => { if (lit) checkMark(mx, yc, 1.6, C.ok); else crossMark(mx, yc, 1.5, C.d); });
    text(T(lit ? 'visible light' : 'lit satellite, dark ground'), (Math.min(gx0, px - pw / 2) + Math.max(gx0 + 240, px + pw / 2)) / 2, gy + 40, C.ink2, F.UI(17, 700));
  });
}
function t5SceneC(t) {
  const { cx, cy, R } = t5PC, c3 = S('c3'), c5 = S('c5'), h = t5HourC(t);
  sunGlow(1, cy);
  const PV = poleView(cx, cy, R, { night: 1 });
  // the observer and the satellite above it (a short cut at the start of c3)
  const jA = 1 - window01(t, c3 - 0.05, c3 + 0.6, 0.3, 0.3);
  const markers = (hr, a) => grp(a, () => { const g = PV.P(hr, R), s = PV.P(hr, t5Pr); dot(g[0], g[1], 4.5, C.c); sat(s[0], s[1], 1); });
  if (t < c5) markers(h, jA * fadeOut(t, c5 - 0.3, 0.3));
  // the lamps, on the reading side
  const lg = t5Lamp(t, t5GroundLit), ls = t5Lamp(t, t5SatLit);
  const lA = fadeOut(t, c5 - 0.1, 0.4);
  grp(lA * fade(t, cue('c1', 0) - 0.1, 0.4), () => lamp(X(100), 70, lg, 'light on the ground'));
  grp(lA * fade(t, cue('c1', 1) - 0.1, 0.4), () => lamp(X(300), 70, ls, 'light on the satellite'));
  t5Ping(X(100), 70, t, cue('c3', 0) - 0.1, C.e, 30); t5Ping(X(300), 70, t, cue('c3', 1) - 0.1, C.b, 30);
  // c2: noon and midnight
  grp(window01(t, cue('c2', 0) - 0.1, cue('c2', 1) - 0.3, 0.3, 0.4), () => chip(T('noon'), cx - R - 26, cy, C.star, 'right'));
  grp(window01(t, cue('c2', 1) - 0.1, c3 + 0.2, 0.3, 0.3), () => chip(T('midnight'), cx + R + 26, cy, C.ink2, 'left'));
  // c3: an hour after sunset, and the enlargement
  grp(window01(t, c3 + 0.4, S('c4') + 0.4, 0.4, 0.4), () => chip(T('an hour after sunset'), cx + 44, 552, C.text));
  const eA = fade(t, c3 + 0.3, 0.5) * fadeOut(t, c5 - 0.1, 0.4);
  if (eA > 0) {
    const g = PV.P(19, R); grp(eA, () => { circle(g[0], g[1], 15, rgba(C.text, 0.6), 1.3, [3, 3]); line(g[0] + 15, g[1] - 4, t5EN.x, t5EN.y + t5EN.h - 140, rgba(C.text, 0.25), 1.2, [3, 5]); });
    t5Enlarge(t, eA);
  }
  // c4: the twilight window, after sunset and before sunrise
  const arcAt = (h0, h1, p, col) => { const a0 = -h0 * 15 * D2R, a1 = -(h0 + (h1 - h0) * p) * 15 * D2R; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, R + 28, a0, a1, a1 < a0); ctx.stroke(); ctx.restore(); };
  const wA = fadeOut(t, c5 - 0.1, 0.4), w1 = smooth(t, cue('c4', 0) - 0.1, 0.8), w2 = smooth(t, cue('c4', 2) - 0.1, 0.8), hw = 81 / 60;
  if (w1 > 0) grp(wA, () => { arcAt(18, 18 + hw, w1, C.b); grp(fade(t, cue('c4', 0) + 0.3, 0.4), () => { const q = PV.P(18.6, R + 62); plate('twilight window', q[0], q[1], C.b, 20); }); });
  grp(wA * fade(t, cue('c4', 1) - 0.1, 0.35), () => { const q = PV.P(18 + hw, R + 44); plate('81 min', q[0] + 6, q[1] - 6, C.b, 19, 'left'); });
  if (w2 > 0) grp(wA, () => { arcAt(6, 6 - hw, w2, C.b); grp(fade(t, cue('c4', 2) + 0.3, 0.35), () => { const q = PV.P(6 - hw, R + 44); plate('81 min', q[0] + 6, q[1] + 6, C.b, 19, 'left'); }); });
  // c5: the camera needs daylight at the target
  if (t >= c5 - 0.2) {
    const m1 = pop(t, cue('c5', 0) + 0.3, 0.4), m2 = pop(t, cue('c5', 1) + 0.3, 0.4);
    [[14, m1, true, cue('c5', 0)], [19, m2, false, cue('c5', 1)]].forEach(([hr, mk, lit, t0]) => {
      const a = fade(t, t0 - 0.1, 0.4); if (a <= 0) return;
      markers(hr, a);
      const q = PV.P(hr, R + 40); popAt(mk, q[0], q[1], () => { if (lit) checkMark(q[0], q[1], 1.2, C.ok); else crossMark(q[0], q[1], 1.1, C.d); });
    });
    t5Case(t, 250, true, fade(t, c5 + 0.2, 0.5), fade(t, cue('c5', 0) - 0.1, 0.4), m1);
    t5Case(t, 460, false, fade(t, c5 + 0.8, 0.5), fade(t, cue('c5', 1) - 0.1, 0.4), m2);
  }
}

/* ------------------------------------------------------------------ D: the pass time drifts; dark, light and peak light periods */
function t5DayF(t) { return t5Plin(t, [[cue('d1', 0) - 0.2, 1], [E('d1'), 9], [cue('d2', 1) + 1.2, 12]]); }
function t5SceneD(t) {
  const cx = X(880), cy = 320, R = 170, df = t5DayF(t), sig = Math.PI - df * D2R, psi = (-28 + 5 * df) * D2R;
  poleView(cx, cy, R, { night: 0 });
  t5NightHalf(cx, cy, R, 1, sig);
  // the orbital plane (drawn larger than the Earth, not to scale) turns clockwise; the Sun's direction turns the other way
  const pP = window01(t, cue('d1', 1) - 0.1, cue('d1', 1) + 1.6, 0.2, 0.6), pS = window01(t, cue('d1', 2) - 0.1, cue('d1', 2) + 1.6, 0.2, 0.6);
  const a = R * 1.28, b = a * Math.cos(INC_ISS * D2R);
  ctx.save(); ctx.strokeStyle = rgba(C.you, 0.55 + 0.35 * pP); ctx.lineWidth = 2 + 1.5 * pP; ctx.beginPath(); ctx.ellipse(cx, cy, a, b, psi, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
  line(cx - (a + 18) * Math.cos(psi), cy - (a + 18) * Math.sin(psi), cx + (a + 18) * Math.cos(psi), cy + (a + 18) * Math.sin(psi), mix(C.you, '#ffffff', 0.3 * pP), 2 + pP, [8, 6]);
  const sx = cx + (R + 120) * Math.cos(sig), sy = cy + (R + 120) * Math.sin(sig);
  arrowP(cx + (R + 98) * Math.cos(sig), cy + (R + 98) * Math.sin(sig), cx + (R + 18) * Math.cos(sig), cy + (R + 18) * Math.sin(sig), 1, mix(C.star, '#ffffff', 0.3 * pS), 2.5 + pS);
  dot(sx, sy, 14 + 2 * pS, C.star); for (let k = 0; k < 8; k++) { const q = k * Math.PI / 4; line(sx + 18 * Math.cos(q), sy + 18 * Math.sin(q), sx + 25 * Math.cos(q), sy + 25 * Math.sin(q), C.star, 2); }
  // the readouts, on the reading side
  const px = RX(80, 440) + 220, j = smooth(t, cue('d2', 0) - 0.1, 0.6);
  const day = Math.max(1, Math.floor(df)), hrs = 19 + 40 / 60 - 0.4 * (day - 1);
  grp(fade(t, cue('d1', 0) - 0.1, 0.4), () => { clockChip((HE ? 'יום ' : 'day ') + day + ' · ' + G3.hm(hrs), px, 120, C.text); t5Ping(px, 120, t, cue('d1', 0) - 0.1, C.star, 40); });
  grp(fade(t, cue('d1', 1) - 0.1, 0.4) * (1 - j), () => chip(T('orbital plane: 5° a day west'), px, mixN(220, 260, j), C.you));
  grp(fade(t, cue('d1', 2) - 0.1, 0.4) * (1 - j), () => chip(T("Sun's direction: 1° a day east"), px, mixN(290, 260, j), C.star));
  const sum = pop(t, cue('d2', 0) + 0.3, 0.4);
  popAt(sum, px, 255, () => numChip(T('≈ 6° a day'), px, 255, C.text));
  grp(fade(t, cue('d2', 0) + 1.4, 0.4), () => { text(T('the Earth turns'), px, 330, C.muted, F.UI(17, 700)); numChip(T('1° = 4 min'), px, 368, C.ink2); });
  const res = pop(t, cue('d2', 1) - 0.05, 0.45);
  popAt(res, px, 462, () => { card(px - 210, 430, 420, 64, C.b, 'f0'); text(T('≈ 24 min earlier each day'), px, 463, C.b, F.UI(26, 700)); });
}
// from the middle of d2: the 60-day plot of the pass hours, and the periods of each series
const t5PL = { x: 180, y: 80, w: 920, h: 390 }, t5SY = 500;
function t5SeriesRow(x, y, w, m, k, a) {     // the periods of each series (northbound on top); k: {dark, light, peak} alphas of the colours
  const X = (d) => x + d / LIGHT_DAYS * w, rh = 12;
  grp(a, () => ['north', 'south'].forEach((dir, row) => {
    const ss = m.series.filter((s) => s[dir]);
    for (let n = 0; n < ss.length; n++) {
      const x0 = X(ss[n].d0), x1 = Math.min(X(n + 1 < ss.length ? ss[n + 1].d0 : LIGHT_DAYS), X(ss[n].d0 + 1.1)), yy = y + row * (rh + 2);
      ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(x0 + 0.5, yy, Math.max(1, x1 - x0 - 1), rh);
      const ka = k[ss[n].kind] || 0;
      if (ka > 0) grp(ka, () => { ctx.fillStyle = kindColor(ss[n].kind); ctx.fillRect(x0 + 0.5, yy, Math.max(1, x1 - x0 - 1), rh); });
    }
  }));
}
function t5SceneD2(t) {
  const { x, y, w, h } = t5PL, tX = cue('d2', 1) + 1.2;
  const s = smooth(t, cue('d5', 0) - 1.2, 1.4), p = lin(t, tX + 0.1, cue('d2', 2) - tX + 0.8);
  if (s < 1) driftPlot(x, y, w, h, 51.6, p, { a: 1 - s });
  if (s > 0) driftPlot(x, y, w, h, 97, 1, { a: s });
  const X = (d) => x + d / LIGHT_DAYS * w;
  text(T('local time'), x - 10, y - 20, C.muted, F.UI(16, 700), 'right');
  text(T('days'), x + w + 14, y + h + 16, C.muted, F.UI(16, 700), 'left');
  // [return]: about 60 days
  grp(window01(t, cue('d2', 2) - 0.1, S('d3') + 0.6, 0.4, 0.5), () => brace(X(0), X(60), y - 8, '≈ 60 days', C.text, false));
  // d3, d4: the series row and the periods
  const m51 = lightDays(51.6), m97 = lightDays(97);
  const rA = fade(t, cue('d3', 0) - 0.1, 0.4), kD = fade(t, cue('d3', 1) - 0.1, 0.5), kL = fade(t, cue('d4', 0) - 0.1, 0.5), kP = fade(t, cue('d4', 1) - 0.1, 0.5);
  if (rA > 0) {
    t5SeriesRow(x, t5SY, w, m51, { dark: kD, light: kL, peak: kP }, rA * (1 - s));
    if (s > 0) t5SeriesRow(x, t5SY, w, m97, { dark: 1, light: 1, peak: 1 }, rA * s);
    grp(rA, () => { text(T('heading north'), x - 10, t5SY + 6, C.muted, F.UI(14, 600), 'right'); text(T('heading south'), x - 10, t5SY + 20, C.muted, F.UI(14, 600), 'right'); });
  }
  [['dark period', 8.6, kD, C.e], ['light period', 20.7, kL, mix(C.b, C.text, 0.3)], ['peak light period', 36, kP, C.b]].forEach(([lb, d, a, col]) => {
    grp(a * (1 - s), () => { line(X(d), t5SY + 14, X(d), t5SY + 34, rgba(col, 0.8), 1.3); text(T(lb), X(d), t5SY + 50, col, F.UI(19, 700)); });
  });
  // d5: the inclination of about 97°: the same local time every day
  const cA = fade(t, cue('d5', 0) - 1.4, 0.4);
  if (cA > 0) grp(cA, () => { const v = mixN(INC_ISS, 97, s); chip((HE ? 'נטייה ' : 'inclination ') + (s >= 1 ? '97' : v.toFixed(1)) + '°', HE ? x + w : x, 40, C.a, HE ? 'right' : 'left'); });
  const sc = pop(t, cue('d5', 1) - 0.05, 0.4);
  popAt(sc, 900, 190, () => clockChip(T('same local time'), 900, 190, C.text));
  const so = pop(t, cue('d5', 2) - 0.05, 0.45);
  popAt(so, 640, 372, () => { const wS = plate('sun-synchronous orbit', 640, 372, C.star, 28); chip(T('chapter 4'), 640 + (HE ? -1 : 1) * (wS / 2 + 70), 372, C.a); });
}

/* ------------------------------------------------------------------ E: three things to take away, the chapter's pictures */
function t5IconRing(x, y, k) { t5Mini(x, y, 17, 26, 1.0 + 1.2 * k, 1); }
function t5IconLamps(x, y, k) { const u = (k * 0.5) % 2 < 1; lamp(x - 22, y - 4, u ? 1 : 0.15, null); lamp(x + 22, y - 4, u ? 0.15 : 1, null); }
function t5IconBand(x, y) {
  ctx.save(); rrect(x - 44, y - 26, 88, 52, 6); ctx.fillStyle = hx(C.panel3, 'cc'); ctx.fill(); ctx.restore();
  for (let i = 0; i < 9; i++) { const xx = x - 38 + i * 9.5, yy = y - 20 + i * 4.6; dot(xx, yy, 2.6, i > 3 && i < 8 ? C.b : C.e); dot(xx, yy + 14, 2.6, i < 3 ? C.b : C.e); }
}
function t5Thumb(i, x, y) {            // the five pictures of the chapter (one per topic)
  const w = 150, h = 96;
  ctx.save(); rrect(x - w / 2, y - h / 2, w, h, 10); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.clip();
  const wave = (ph, col, wd) => { ctx.strokeStyle = col; ctx.lineWidth = wd; ctx.beginPath(); for (let k = 0; k <= 40; k++) { const xx = x - w / 2 + k * w / 40, yy = y + 26 * Math.sin(k / 40 * 2 * Math.PI + ph); if (k) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); };
  if (i === 0) { ctx.fillStyle = rgba(C.a, 0.12); ctx.fillRect(x - w / 2, y - h / 2, w, h); line(x - w / 2, y, x + w / 2, y, 'rgba(255,255,255,0.12)', 1); wave(0, C.b, 2.5); }
  if (i === 1) { ctx.fillStyle = rgba(C.a, 0.12); ctx.fillRect(x - w / 2, y - h / 2, w, h); [0, 0.8, 1.6].forEach((ph, k) => wave(ph, rgba(C.b, 1 - k * 0.3), 2)); }
  if (i === 2) { earth(x, y, 34); ctx.fillStyle = rgba(C.you, 0.3); ctx.beginPath(); ctx.ellipse(x + 6, y - 8, 18, 13, 0, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.stroke(); }
  if (i === 3) { ctx.fillStyle = C.panel3; ctx.fillRect(x - 60, y - 10, 120, 20); [0.14, 0.22, 0.3, 0.62, 0.7].forEach((f) => { ctx.fillStyle = C.c; ctx.fillRect(x - 60 + f * 120 - 2, y - 7, 4, 14); }); }
  if (i === 4) t5Mini(x, y, 22, 33, 0.6, 1);
  ctx.restore();
}
function t5SceneE(t) {
  const e5 = S('e5');
  const items = [
    (x, y) => { itemText('day and night on every lap', x, y - 20, C.text, 30); itemText('space station: up to 39% night', x, y + 24, C.ink2, 26); t5IconRing(X(1130), y, t - S('e2')); },
    (x, y) => { itemText('light on the satellite, light on the ground', x, y - 20, C.text, 30); itemText('two different things', x, y + 24, C.ink2, 26); t5IconLamps(X(1130), y, t - S('e3')); },
    (x, y) => { itemText('the pass time drifts', x, y - 20, C.text, 30); itemText('dark, light and peak light periods', x, y + 24, C.ink2, 26); t5IconBand(X(1130), y); }
  ];
  takeaways(t, S('e1') + 0.1, e5 + 0.2, items, [S('e2') + 0.1, S('e3') + 0.1, S('e4') + 0.1]);
  if (t < e5 - 0.2) return;
  grp(fade(t, e5, 0.6), () => {
    const j = smooth(t, cue('e5', 0) - 0.1, 1.0);
    for (let i = 0; i < 5; i++) {
      const a = fade(t, e5 + 0.2 + i * 0.25, 0.4); if (a <= 0) continue;
      const xx = X(mixN(200 + i * 220, 640 + (i - 2) * 172, j)), yy = mixN(260, 250, j);
      grp(a, () => t5Thumb(i, xx, yy));
    }
    grp(fade(t, cue('e5', 1) - 0.1, 0.6), () => { kicker(T('CHAPTER SUMMARY'), 640, 410, C.a); text(T('When does the satellite pass over me, and for how long?'), 640, 466, C.text, F.DISP(52)); });
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    lightDays(51.6); lightDays(97);
    TAGS.push([S('a1') + 0.3, S('T1'), ['altitude to scale']]);
    TAGS.push([S('b1') + 0.3, S('b4'), ['distances to scale']]);
    TAGS.push([S('b4') + 0.3, S('b6'), ['altitude to scale']]);
    TAGS.push([S('d1') + 0.1, cue('d2', 1) + 1.2, ['not to scale']]);
  },
  scenes: function (t) {
    const tX = cue('d2', 1) + 1.2;
    if (t < S('a1') + 0.2) t5SceneS(t);
    if (t >= S('a1') - 0.4 && t < S('a5') + 0.6) grp(fade(t, S('a1') - 0.4, 0.5) * fadeOut(t, S('a5'), 0.5), () => t5SceneA(t));
    if (t >= S('a5') && t < S('T1') + 0.6) grp(fade(t, S('a5'), 0.5) * fadeOut(t, S('T1'), 0.5), () => t5SceneA5(t));
    if (t >= S('T1') && t < S('b4') + 0.6) grp(fade(t, S('T1'), 0.5) * fadeOut(t, S('b4'), 0.5), () => t5SceneB(t));
    if (t >= S('b4') && t < S('b6') + 0.6) grp(fade(t, S('b4'), 0.5) * fadeOut(t, S('b6'), 0.5), () => t5SceneB4(t));
    if (t >= S('b6') && t < S('T2') + 0.6) grp(fade(t, S('b6'), 0.5) * fadeOut(t, S('T2'), 0.5), () => t5SceneB6(t));
    if (t >= S('T2') + 0.1 && t < S('T3') + 0.6) grp(fade(t, S('T2') + 0.1, 0.5) * fadeOut(t, S('T3'), 0.5), () => t5SceneC(t));
    if (t >= S('T3') && t < tX + 0.6) grp(fade(t, S('T3'), 0.5) * fadeOut(t, tX, 0.5), () => t5SceneD(t));
    if (t >= tX && t < S('T4') + 0.6) grp(fade(t, tX, 0.5) * fadeOut(t, S('T4'), 0.5), () => t5SceneD2(t));
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => t5SceneE(t));
  }
});
window.VIDEO = VIDEO;
