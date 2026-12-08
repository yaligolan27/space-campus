/* Apollo chapter 1, topic 4 summary video, "Circular motion and satellite motion" (2026-12-08): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch01_t4_script.py.
   Timeline: courses/apollo/chapters/01-orbital-mechanics/videos/t4/timeline.<lang>.json. Loaded after core.js and ch01_kit.js.
   Scenes: S title · A uniform circular motion: the stone on a string on ice (speed and distance constant, v along the circle,
   a to the centre), the string cut (straight on, along the tangent, not outward), the turning car · B the centripetal
   acceleration a = v²/r (twice the speed: ×4; twice the radius: ×½; the station: 8.64 m/s²), the centripetal force as a job
   (string, tire, gravity), always at right angles to the velocity · C the orbital velocity: needs v²/r, gravity gives GM/r²,
   too slow (drops), too fast (climbs away), equal: v = √(GM/r); 7.66 km/s at 420 km; the mass is not in it (the station and a
   screwdriver) · D higher is slower (GPS 3.87 km/s, about half), the period T = 2πr/v (93 min, almost 12 h), 15.5 laps and
   16 sunrises a day · E the geostationary orbit (35,786 km above the equator, a dish aimed once, 3.07 km/s); three things to
   take away; the ellipse as the next chapter.
   Numbers (GM = 398,600.4418 km³/s², R = 6,371 km): the station r = 6,791 km, v = 7.66 km/s (27,580 km/h), a = 8.64 m/s²,
   T = 92.8 min, 15.5 laps a day; GPS r = 26,571 km, v = 3.87 km/s (0.51 of the station's), T = 11 h 58 min; geostationary
   r = 42,164 km, v = 3.07 km/s (11,070 km/h), T = 23 h 56 min; the station's mass is about 420 t (NASA). */
'use strict';
Object.assign(DICT, {
  'CHAPTER 1 · TOPIC 4 · SUMMARY': 'פרק 1 · נושא 4 · סיכום', 'Circular motion and satellite motion': 'תנועה מעגלית ותנועת לוויין',
  'How fast must you move to stay in orbit?': 'באיזו מהירות צריך לנוע כדי להישאר במסלול?',
  'UNIFORM CIRCULAR MOTION': 'תנועה מעגלית קצובה', 'speed: constant': 'גודל המהירות: קבוע',
  'distance from the center: constant': 'המרחק מהמרכז: קבוע', 'velocity: along the circle': 'המהירות: משיקה למעגל',
  'acceleration: toward the center': 'התאוצה: אל המרכז', 'string cut': 'החוט נחתך', 'tangent': 'משיק',
  'straight on, along the tangent': 'ממשיכה ישר, לאורך המשיק', 'not outward': 'לא החוצה',
  'no force: the velocity stops changing': 'בלי כוח: המהירות מפסיקה להשתנות',
  'not thrown out': 'שום דבר לא זורק החוצה', 'your body goes straight': 'הגוף ממשיך ישר', 'the door pushes you in': 'הדלת דוחפת פנימה',
  'CENTRIPETAL ACCELERATION': 'תאוצה צנטריפטלית', 'speed': 'גודל המהירות', 'radius of the circle': 'רדיוס המעגל',
  'twice the speed': 'מהירות כפולה', 'twice the radius, same speed': 'רדיוס כפול, אותה מהירות',
  "the station's speed": 'המהירות של התחנה', "the station's radius": 'הרדיוס של התחנה',
  'the same value as in topic 3': 'אותו ערך כמו בנושא 3',
  'CENTRIPETAL FORCE': 'כוח צנטריפטלי', 'not a new kind of force': 'לא סוג חדש של כוח', 'a job that other forces do': 'תפקיד שכוחות אחרים ממלאים',
  'string tension': 'מתיחות החוט', 'tire friction': 'חיכוך הצמיגים', 'gravity': 'כבידה',
  'always at right angles to the velocity': 'תמיד בניצב למהירות', 'it only turns the velocity': 'הוא רק מסובב את המהירות',
  'the speed stays the same': 'גודל המהירות נשאר קבוע',
  'SATELLITE MOTION': 'תנועת לוויין', 'the circle needs': 'המעגל דורש', 'gravity gives': 'הכבידה נותנת',
  'too slow': 'לאט מדי', 'too fast': 'מהר מדי', 'drops': 'יורד', 'climbs away': 'מתרחק', 'orbital velocity': 'המהירות המסלולית',
  '420 km': '420 ק״מ', 'speed at 420 km': 'המהירות בגובה 420 ק״מ', '7.66 km/s': '7.66 ק״מ/ש׳', '≈ 27,600 km/h': '≈ 27,600 קמ״ש',
  "the satellite's mass isn't in it": 'המסה של הלוויין לא מופיעה בה', 'space station · about 420 t': 'תחנת החלל · כ-420 טון',
  'a screwdriver': 'מברג', 'same orbit, same speed': 'אותו מסלול, אותה מהירות',
  'HIGHER IS SLOWER': 'גבוה יותר, לאט יותר', 'r in the denominator': 'הרדיוס במכנה', 'space station': 'תחנת החלל',
  'GPS satellites': 'לווייני GPS', '20,200 km': '20,200 ק״מ', '3.87 km/s': '3.87 ק״מ/ש׳', '≈ half': 'כמחצית',
  'THE PERIOD': 'זמן המחזור', 'the length of the circle': 'היקף המעגל', 'a longer path': 'דרך ארוכה יותר', 'a slower speed': 'מהירות נמוכה יותר',
  '93 min': '93 דק׳', '≈ 12 h': '≈ 12 שע׳', '≈ 15.5 laps a day': '≈ 15.5 הקפות ביממה', '≈ 16 sunrises a day': '≈ 16 זריחות ביום',
  'GEOSTATIONARY ORBIT': 'מסלול גאוסטציונרי', 'one lap = one turn of the Earth': 'הקפה אחת = סיבוב אחד של כדור הארץ',
  'period': 'זמן מחזור', '23 h 56 min': '23 שע׳ 56 דק׳', '35,786 km': '35,786 ק״מ', 'above the equator': 'מעל קו המשווה',
  'hangs still in the sky': 'נראה תלוי במקום', 'a dish is aimed at it once': 'מכוונים אליו צלחת פעם אחת', 'its speed': 'המהירות שלו',
  '3.07 km/s': '3.07 ק״מ/ש׳', 'over 11,000 km/h': 'יותר מ-11,000 קמ״ש',
  'Circular motion: acceleration to the center': 'בתנועה מעגלית: תאוצה אל המרכז', 'a force must provide it': 'נדרש כוח שייתן אותה',
  'In orbit, that force is gravity': 'במסלול, הכוח הזה הוא הכבידה', "the orbital velocity doesn't depend on the mass": 'המהירות המסלולית לא תלויה במסה',
  'Higher is slower, and a lap takes longer': 'גבוה יותר: לאט יותר, והקפה ארוכה יותר', 'about 90 min low, almost a day at 35,786 km': 'כ-90 דקות נמוך, כמעט יממה בגובה 35,786 ק״מ',
  'ellipse': 'אליפסה', 'circle': 'מעגל', 'Orbit geometry': 'גאומטריית מסלולים', "Kepler's laws and the orbital elements": 'חוקי קפלר והאלמנטים המסלוליים'
});
const COL_V = C.c, COL_A = C.d, COL_F = C.b;   // velocity, acceleration, force (the string, the tire, gravity)
const SG = () => (HE ? -1 : 1);               // +1 when the reading order runs to the right
const LX = () => X(760);                      // reading-order start of the text column

/* ------------------------------------------------------------------ props and helpers */
function iceRink(cx, cy, w, h) {
  ctx.save(); rrect(cx - w / 2, cy - h / 2, w, h, 44);
  const g = ctx.createLinearGradient(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2);
  g.addColorStop(0, rgba(C.ice, 0.17)); g.addColorStop(1, rgba(C.ice, 0.05));
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = rgba(C.ice, 0.38); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  [[-0.36, 0.30, 0.16], [0.12, 0.36, 0.2], [0.22, -0.34, 0.12], [-0.30, -0.18, 0.08]].forEach(([dx, dy, L]) =>
    line(cx + dx * w, cy + dy * h, cx + (dx + L) * w, cy + (dy - L * 0.5) * h, rgba(C.ice, 0.2), 2));
}
function pinIcon(x, y) { dot(x, y, 8, C.panel3); circle(x, y, 8, C.ink2, 2); dot(x, y, 2.6, C.ink2); }
function burst(x, y, t, t0) {             // a few sparks where a string snaps
  const u = lin(t, t0, 0.5); if (u <= 0 || u >= 1) return;
  grp(1 - u, () => { for (let k = 0; k < 7; k++) { const a = k * 0.9, d = 6 + 34 * u; dot(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7, 2.2, C.star); } });
}
function carTop(x, y, rot, s, col) {      // a car from above, nose along rot (canvas radians, 0 = +x), centre (x, y)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = C.skySunk; [[-17, -16], [10, -16], [-17, 13], [10, 13]].forEach(([wx, wy]) => ctx.fillRect(wx, wy, 10, 3));
  ctx.fillStyle = col || C.a; rrect(-27, -14, 54, 28, 8); ctx.fill();
  ctx.fillStyle = hx(C.sky, 'cc'); rrect(5, -11, 10, 22, 3); ctx.fill(); rrect(-19, -11, 8, 22, 3); ctx.fill();
  ctx.restore();
}
function screwdriverIcon(x, y, rot, s) {  // centre (x, y), tip along rot
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s || 1, s || 1);
  ctx.fillStyle = C.star; rrect(-24, -5.5, 22, 11, 4); ctx.fill();
  ctx.fillStyle = C.ink2; ctx.fillRect(-3, -1.7, 21, 3.4); ctx.fillRect(17, -2.6, 5, 5.2);
  ctx.restore();
}
function dishIcon(x, y, ang) {            // a ground dish at (x, y), looking along ang (canvas radians)
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  line(0, 0, 8, 0, C.ink2, 3);
  ctx.strokeStyle = C.text; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(22, 0, 14, Math.PI * 0.64, Math.PI * 1.36); ctx.stroke();
  line(9, 0, 16, 0, C.ink2, 1.5); dot(16, 0, 2.2, C.star);
  ctx.restore();
}
function sunIcon(x, y, r) {
  dot(x, y, r, C.star);
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(x + Math.cos(a) * (r + 2.5), y + Math.sin(a) * (r + 2.5), x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6), C.star, 1.6); }
}
function colLine(t, t0, t1, s, y, col, size) {   // a line of the text column, in reading order from LX()
  grp(fade(t, t0, 0.35) * (t1 === undefined ? 1 : fadeOut(t, t1, 0.3)), () => text(T(s), LX(), y, col || C.text, F.UI(size || 25, 600), AL('left')));
}
function bullet(t, t0, t1, y, col) {     // a small coloured dot before a column line
  grp(fade(t, t0, 0.35) * (t1 === undefined ? 1 : fadeOut(t, t1, 0.3)), () => dot(LX() - SG() * 18, y, 5, col));
}
function onCircle(cx, cy, r, th) { return { P: polar(cx, cy, r, th), u: [-Math.sin(th), Math.cos(th)] }; }   // u: unit vector toward the centre

/* ------------------------------------------------------------------ title */
function titleCard(t) {   // topicTitle() of the kit, with the title set smaller: the English title is long
  const t0 = 0.3, t1 = S('a1') - 0.1;
  grp(window01(t, t0, t1, 0.7, 0.5), () => {
    kicker(T('CHAPTER 1 · TOPIC 4 · SUMMARY'), 640, 232, C.a);
    text(T('Circular motion and satellite motion'), 640, 316, C.text, F.DISP(HE ? 108 : 92));
    const p = smooth(t, t0 + 0.5, 1.3), x0 = X(452), x1 = X(828);
    if (p > 0) arrow(x0, 386, x0 + (x1 - x0) * p, 386, C.star, 3);
    text(T('How fast must you move to stay in orbit?'), 640, 446, C.ink2, F.UI(30, 600));
  });
}
function bigStone(x, y, rot, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s || 1.5, s || 1.5); stoneIcon(0, 0, rot); ctx.restore(); }

/* ------------------------------------------------------------------ scene A: the stone on a string, the turning car */
const A1 = { cy: 340, r: 150, P: 5.6 };   // the stone's circle; P = seconds per turn on screen
const cutT = () => cue('a3', 0) + 0.25;
function stoneScene(t) {
  const cx = X(380), cy = A1.cy, r = A1.r, sg = SG(), tc = cutT(), v = 2 * Math.PI * r / A1.P, cut = t >= tc;
  iceRink(cx, cy, 520, 420);
  circle(cx, cy, r, hx(C.ink2, cut ? '26' : '4a'), 1.4, [4, 7]);
  const th = -sg * 2 * Math.PI * (t - tc) / A1.P;              // at the top at the cut; turns against the reading order there
  const P = cut ? [cx - sg * v * (t - tc), cy - r] : polar(cx, cy, r, th);
  const vd = cut ? [-sg, 0] : [-sg * Math.cos(th), -sg * Math.sin(th)];
  if (!cut) line(cx, cy, P[0], P[1], C.ink2, 2.8);
  else grp(1 - lin(t, tc, 0.9), () => line(cx, cy, cx, cy - r * 0.45 * (1 - 0.6 * lin(t, tc, 0.9)), C.ink2, 2.8));
  burst(cx, cy - r * 0.6, t, tc);
  pinIcon(cx, cy);
  // a1: the distance r, on the string
  grp(fade(t, cue('a1', 1) - 0.2, 0.3) * fadeOut(t, tc - 0.3, 0.3), () => {
    const u = [(P[0] - cx) / r, (P[1] - cy) / r], n = [-u[1], u[0]];
    vlabel('r', (cx + P[0]) / 2 + n[0] * 22, (cy + P[1]) / 2 + n[1] * 22, C.text, 28);
  });
  // after the cut: equal steps along the tangent (constant velocity), the tangent, not outward
  if (cut) for (let k = 0; 0.4 * k <= t - tc; k++) { const gx = cx - sg * v * 0.4 * k; if (gx < -40 || gx > W + 40) break; grp(0.26, () => bigStone(gx, cy - r, 0.4)); }
  const tt = cue('a3', 1) - 0.15;
  grp(fade(t, tt, 0.3), () => {
    const p = smooth(t, tt, 0.8), x0 = cx + sg * 150, x1 = sg > 0 ? -10 : W + 10;
    partLine(x0, cy - r, x0 + (x1 - x0) * p, cy - r, hx(C.text, '77'), 1.6, [6, 6]);
    text(T('tangent'), cx + sg * 92, cy - r + 26, C.ink2, F.UI(20, 600));
  });
  const to = cue('a3', 2) - 0.15;
  grp(fade(t, to, 0.3), () => { arrow(cx, cy - r - 22, cx, cy - r - 96, hx(C.d, 'bb'), 3, [5, 5]); crossMark(cx, cy - r - 60, 1.3, C.d); });
  // a2: the velocity along the circle, the acceleration to the centre (gone with the string)
  const tv = cue('a2', 0) - 0.15, ta = cue('a2', 1) - 0.15;
  if (!cut) grp(fade(t, ta, 0.3), () => {
    const u = [(cx - P[0]) / r, (cy - P[1]) / r], n = [-u[1], u[0]], p = smooth(t, ta, 0.4);
    arrowP(P[0] + u[0] * 26, P[1] + u[1] * 26, P[0] + u[0] * 100, P[1] + u[1] * 100, p, COL_A, 5);
    grp(fade(t, ta + 0.3, 0.3), () => vlabel('a', P[0] + u[0] * 64 + n[0] * 24 * sg, P[1] + u[1] * 64 + n[1] * 24 * sg, COL_A, 28));
  });
  grp(fade(t, tv, 0.3), () => {
    const p = smooth(t, tv, 0.4), L = 112;
    arrowP(P[0] + vd[0] * 24, P[1] + vd[1] * 24, P[0] + vd[0] * L, P[1] + vd[1] * L, p, COL_V, 5);
    grp(fade(t, tv + 0.3, 0.3), () => vlabel('v', P[0] + vd[0] * (L + 22), P[1] + vd[1] * (L + 22), COL_V, 28));
  });
  bigStone(P[0], P[1], cut ? 0.4 : th);
  // the text column
  const off = tc - 0.45;
  bullet(t, cue('a1', 0) - 0.25, off, 228, C.text); colLine(t, cue('a1', 0) - 0.25, off, 'speed: constant', 228);
  bullet(t, cue('a1', 1) - 0.25, off, 276, C.text); colLine(t, cue('a1', 1) - 0.25, off, 'distance from the center: constant', 276);
  bullet(t, tv, off, 348, COL_V); colLine(t, tv, off, 'velocity: along the circle', 348, COL_V);
  bullet(t, ta, off, 396, COL_A); colLine(t, ta, off, 'acceleration: toward the center', 396, COL_A);
  grp(fade(t, tc - 0.1, 0.3), () => chip(T('string cut'), LX() - SG() * 14, 232, C.star, AL('left')));
  colLine(t, cue('a3', 1) - 0.1, undefined, 'straight on, along the tangent', 300);
  grp(fade(t, cue('a3', 2) - 0.1, 0.35), () => crossMark(LX() - SG() * 18, 348, 0.9, C.d));
  colLine(t, cue('a3', 2) - 0.1, undefined, 'not outward', 348, C.d);
  colLine(t, cue('a3', 2) + 0.9, undefined, 'no force: the velocity stops changing', 396);
}
function carScene(t) {
  const sg = SG(), cx = X(380), cy = 600, R = 300, t0 = S('a4') - 0.1;
  const phi = (tt) => -Math.PI / 2 + sg * (clamp((tt - t0) / (DD('a4') + 0.6)) - 0.5) * 1.9;
  // the road
  ctx.save(); ctx.lineCap = 'butt';
  ctx.strokeStyle = hx(C.panel3, 'f0'); ctx.lineWidth = 72; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI + 0.13, -0.13); ctx.stroke();
  ctx.strokeStyle = hx(C.ink2, '77'); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(cx, cy, R + 36, -Math.PI + 0.13, -0.13); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, R - 36, -Math.PI + 0.13, -0.13); ctx.stroke();
  ctx.setLineDash([14, 16]); ctx.strokeStyle = hx(C.star, '55'); ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI + 0.13, -0.13); ctx.stroke(); ctx.restore();
  // a4, second cue: the body would go straight on, from where the car was
  const ts = cue('a4', 1) - 0.15;
  if (t >= ts) {
    const ph = phi(ts), Q = [cx + R * Math.cos(ph), cy + R * Math.sin(ph)], hd = ph + sg * Math.PI / 2, d = [Math.cos(hd), Math.sin(hd)];
    grp(fade(t, ts, 0.3), () => arrowP(Q[0], Q[1], Q[0] + d[0] * 280, Q[1] + d[1] * 280, smooth(t, ts, 0.9), hx(COL_V, 'dd'), 3, [7, 7]));
  }
  const ph = phi(t), P = [cx + R * Math.cos(ph), cy + R * Math.sin(ph)], o = [Math.cos(ph), Math.sin(ph)];
  carTop(P[0], P[1], ph + sg * Math.PI / 2, 1.5, C.a);
  dot(P[0] - o[0] * 9, P[1] - o[1] * 9, 4.5, hx(C.sky, 'aa')); dot(P[0] + o[0] * 9, P[1] + o[1] * 9, 5.5, C.star);   // the driver's seat, you
  const td = cue('a4', 2) - 0.15;
  grp(fade(t, td, 0.3), () => arrowP(P[0] + o[0] * 70, P[1] + o[1] * 70, P[0] + o[0] * 24, P[1] + o[1] * 24, smooth(t, td, 0.4), COL_F, 5));
  // the text column
  grp(fade(t, cue('a4', 0) + 0.3, 0.35), () => crossMark(LX() - SG() * 18, 252, 0.9, C.d));
  colLine(t, cue('a4', 0) + 0.3, undefined, 'not thrown out', 252, C.ink2);
  bullet(t, ts, undefined, 304, COL_V); colLine(t, ts, undefined, 'your body goes straight', 304, COL_V);
  bullet(t, td, undefined, 356, COL_F); colLine(t, td, undefined, 'the door pushes you in', 356, COL_F);
}
function sceneA(t) {
  kicker(T('UNIFORM CIRCULAR MOTION'), 640, 76, C.star);
  if (t < S('a4') + 0.1) grp(fadeOut(t, S('a4') - 0.45, 0.35), () => stoneScene(t));
  if (t >= S('a4') - 0.1) grp(fade(t, S('a4') - 0.1, 0.4), () => carScene(t));
}

/* ------------------------------------------------------------------ scene B: the centripetal acceleration and force */
function miniTurn(cx, cy, r, period, t, t0) {   // a stone turning on a circle with its v and a (no string); returns the angle
  const sg = SG(), th = sg * 2 * Math.PI * (t - t0) / period, q = onCircle(cx, cy, r, th), vd = [sg * Math.cos(th), sg * Math.sin(th)];
  circle(cx, cy, r, hx(C.ink2, '55'), 1.4, [4, 6]); dot(cx, cy, 3.5, C.ink2);
  line(cx, cy, q.P[0], q.P[1], hx(C.ink2, '66'), 1.4, [3, 4]);
  arrow(q.P[0], q.P[1], q.P[0] + vd[0] * 70, q.P[1] + vd[1] * 70, COL_V, 4);
  arrow(q.P[0], q.P[1], q.P[0] + q.u[0] * 50, q.P[1] + q.u[1] * 50, COL_A, 4);
  bigStone(q.P[0], q.P[1], th, 1.0);
  vlabel('v', q.P[0] + vd[0] * 88, q.P[1] + vd[1] * 88, COL_V, 24);
  vlabel('r', (cx + q.P[0]) / 2 - q.u[1] * 16, (cy + q.P[1]) / 2 + q.u[0] * 16, C.text, 24);
  return th;
}
function accelPart(t) {
  const b2 = S('b2'), b3 = S('b3');
  formulaCard(['a', '=', ['/', ['v', '^2'], ['r']]], 640, 212, 64, C.text);
  // b1: v and r; a stone turning
  grp(fadeOut(t, b2 - 0.15, 0.35), () => {
    miniTurn(X(300), 226, 82, 4.6, t, S('b1'));
    const lx = X(900), sg = SG();
    grp(fade(t, S('b1') + 0.5, 0.4), () => { sym('v', lx, 190, COL_V, 32); text(T('speed'), lx + sg * 28, 191, C.ink2, F.UI(24, 600), AL('left')); });
    grp(fade(t, S('b1') + 0.9, 0.4), () => { sym('r', lx, 240, C.text, 32); text(T('radius of the circle'), lx + sg * 28, 241, C.ink2, F.UI(24, 600), AL('left')); });
  });
  // b2: twice the speed, twice the radius
  grp(fadeOut(t, b3 - 0.45, 0.35), () => {
    [[X(350), 'twice the speed', ['a', '=', ['/', ['(', '2', 'v', ')', '^2'], ['r']], '=', '4', '·', ['/', ['v', '^2'], ['r']]], '× 4', b2 + 0.1, cue('b2', 0) - 0.1],
     [X(930), 'twice the radius, same speed', ['a', '=', ['/', ['v', '^2'], ['2', 'r']], '=', ['/', ['1'], ['2']], '·', ['/', ['v', '^2'], ['r']]], '× ½', cue('b2', 1) - 0.3, cue('b2', 1) + 1.6]
    ].forEach(([x, lbl, f, res, t0, t1]) => {
      grp(fade(t, t0, 0.4), () => {
        card(x - 210, 330, 420, 232, null, 'cc');
        text(T(lbl), x, 366, C.ink2, F.UI(24, 700));
        formula(f, x, 438, 40, C.text);
        grp(fade(t, t1, 0.3), () => numChip(res, x, 516, C.star));
      });
    });
  });
  // b3: the station's numbers
  grp(fade(t, b3 - 0.1, 0.4), () => {
    const lx = X(400), rx = X(880);
    formula(['v', '=', '7.66', ' km/s'], lx, 352, 34, COL_V); text(T("the station's speed"), lx, 398, C.muted, F.UI(20, 600));
    formula(['r', '=', '6,371', '+', '420', '=', '6,791', ' km'], rx, 352, 34, C.text); text(T("the station's radius"), rx, 398, C.muted, F.UI(20, 600));
    const sz = 44, A = mRow(['a', '=', ['/', ['(', '7.66', ' km/s', ')', '^2'], ['6,791', ' km']]], sz), B = mRow(['≈', '8.64', ' m/s²'], sz), x0 = 640 - (A.w + B.w) / 2;
    A.draw(x0, 478, C.text);
    grp(fade(t, cue('b3', 0) - 0.15, 0.3), () => B.draw(x0 + A.w, 478, C.star));
    grp(fade(t, cue('b3', 0) + 0.6, 0.4), () => chip(T('the same value as in topic 3'), 640, 566, C.star));
  });
}
function forcePart(t) {
  const b4 = S('b4'), b5 = S('b5'), sg = SG();
  formulaCard(['F', '=', 'm', ['/', ['v', '^2'], ['r']]], 640, 196, 54, COL_F);
  grp(fade(t, b4 + 0.3, 0.4) * fadeOut(t, cue('b4', 0) - 0.25, 0.3), () => text(T('not a new kind of force'), 640, 292, C.ink2, F.UI(26, 700)));
  grp(fade(t, cue('b4', 0) - 0.15, 0.4) * fadeOut(t, b5 - 0.45, 0.35), () => text(T('a job that other forces do'), 640, 292, C.star, F.UI(26, 700)));
  // b4: three forces doing the job
  grp(fadeOut(t, b5 - 0.45, 0.35), () => {
    const xs = [X(300), 640, X(980)], y = 428, ts = [cue('b4', 1), cue('b4', 2), cue('b4', 3)].map((x) => x - 0.2);
    // the string
    grp(fade(t, ts[0], 0.4), () => {
      const x = xs[0], th = sg * 2 * Math.PI * (t - ts[0]) / 3.6, q = onCircle(x, y, 68, th);
      circle(x, y, 68, hx(C.ink2, '44'), 1.3, [4, 6]); line(x, y, q.P[0], q.P[1], C.ink2, 2.2); pinIcon(x, y);
      arrow(q.P[0] + q.u[0] * 14, q.P[1] + q.u[1] * 14, q.P[0] + q.u[0] * 50, q.P[1] + q.u[1] * 50, COL_F, 4.5); bigStone(q.P[0], q.P[1], th, 1.2);
      text(T('string tension'), x, 530, COL_F, F.UI(22, 700));
    });
    // the tire
    grp(fade(t, ts[1], 0.4), () => {
      const x = xs[1], th = sg * 2 * Math.PI * (t - ts[1]) / 4.4, q = onCircle(x, y, 68, th);
      ctx.save(); ctx.strokeStyle = hx(C.panel3, 'f0'); ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(x, y, 68, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      circle(x, y, 68, hx(C.star, '44'), 1.2, [6, 7]);
      carTop(q.P[0], q.P[1], th + (sg > 0 ? 0 : Math.PI), 0.72, C.a);
      arrow(q.P[0] + q.u[0] * 10, q.P[1] + q.u[1] * 10, q.P[0] + q.u[0] * 52, q.P[1] + q.u[1] * 52, COL_F, 4.5);
      text(T('tire friction'), x, 530, COL_F, F.UI(22, 700));
    });
    // gravity
    grp(fade(t, ts[2], 0.4), () => {
      const x = xs[2], th = sg * 2 * Math.PI * (t - ts[2]) / 5, q = onCircle(x, y, 72, th);
      circle(x, y, 72, hx(C.ink2, '44'), 1.3, [4, 6]); earth(x, y, 32);
      arrow(q.P[0] + q.u[0] * 6, q.P[1] + q.u[1] * 6, q.P[0] + q.u[0] * 36, q.P[1] + q.u[1] * 36, COL_F, 4.5); sat(q.P[0], q.P[1], 1);
      text(T('gravity'), x, 530, COL_F, F.UI(22, 700));
    });
  });
  // b5: always at right angles to the velocity
  grp(fade(t, b5 - 0.1, 0.4), () => {
    const cx = X(380), cy = 440, r = 140, th = sg * 2 * Math.PI * (t - b5) / 9 + sg * 0.5, q = onCircle(cx, cy, r, th), vd = [sg * Math.cos(th), sg * Math.sin(th)];
    circle(cx, cy, r, hx(C.ink2, '55'), 1.4, [4, 7]); pinIcon(cx, cy); line(cx, cy, q.P[0], q.P[1], C.ink2, 2);
    arrow(q.P[0] + vd[0] * 22, q.P[1] + vd[1] * 22, q.P[0] + vd[0] * 116, q.P[1] + vd[1] * 116, COL_V, 5);
    arrow(q.P[0] + q.u[0] * 22, q.P[1] + q.u[1] * 22, q.P[0] + q.u[0] * 96, q.P[1] + q.u[1] * 96, COL_F, 5);
    const ra = cue('b5', 0) - 0.15;
    bigStone(q.P[0], q.P[1], th);
    grp(fade(t, ra, 0.3), () => rightAngle(q.P[0], q.P[1], vd[0], vd[1], q.u[0], q.u[1], 40, C.star));
    vlabel('v', q.P[0] + vd[0] * 138, q.P[1] + vd[1] * 138, COL_V, 28);
    vlabel('F', q.P[0] + q.u[0] * 72 - vd[0] * 26, q.P[1] + q.u[1] * 72 - vd[1] * 26, COL_F, 28);
    const lx = X(720);
    grp(fade(t, ra, 0.35), () => text(T('always at right angles to the velocity'), lx, 380, C.star, F.UI(25, 700), AL('left')));
    grp(fade(t, ra + 1.4, 0.35), () => text(T('it only turns the velocity'), lx, 428, C.text, F.UI(25, 600), AL('left')));
    grp(fade(t, cue('b5', 1) - 0.15, 0.35), () => text(T('the speed stays the same'), lx, 476, COL_V, F.UI(25, 700), AL('left')));
  });
}
function sceneB(t) {
  const b4 = S('b4');
  if (t < b4 + 0.1) grp(fadeOut(t, b4 - 0.45, 0.35), () => { kicker(T('CENTRIPETAL ACCELERATION'), 640, 96, C.star); accelPart(t); });
  if (t >= b4 - 0.1) grp(fade(t, b4 - 0.1, 0.4), () => { kicker(T('CENTRIPETAL FORCE'), 640, 96, C.star); forcePart(t); });
}

/* ------------------------------------------------------------------ scene C: the orbital velocity */
const EC = { cy: 360, r: 118, ro: 196 }, R0 = EC.ro / EC.r;
const TRY = [{ f: 0.8 }, { f: 1.12 }];
let SEC4 = 1, W4 = 1;
function orbitPath(f) {           // r(th) = p / (1 - e cos th), launched horizontally at th = 0, r = R0 (GM = 1, Earth radius = 1)
  const v = f / Math.sqrt(R0), p = R0 * R0 * v * v, e = 1 - R0 * v * v, h = R0 * v, pts = [];
  let th = 0, tau = 0;
  for (;;) {
    const r = p / (1 - e * Math.cos(th));
    pts.push([tau, th, r]);
    if (r <= 1 || th >= 2 * Math.PI) break;
    const d = 0.002; tau += d * r * r / h; th += d;
  }
  return pts;
}
function onPath(pts, tau) {        // [th, r, landed]
  if (tau <= 0) return [0, pts[0][2], false];
  const last = pts[pts.length - 1];
  if (tau >= last[0]) return [last[1], Math.max(1, last[2]), true];
  let lo = 0, hi = pts.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (pts[m][0] < tau) lo = m; else hi = m; }
  const u = (tau - pts[lo][0]) / (pts[hi][0] - pts[lo][0]);
  return [mixN(pts[lo][1], pts[hi][1], u), mixN(pts[lo][2], pts[hi][2], u), false];
}
const tryTimes = () => [cue('c2', 0) + 0.25, cue('c2', 2) + 0.15];
const exactT = () => cue('c3', 0) - 0.2;
function orbitInit() {
  TRY.forEach((s) => { s.pts = orbitPath(s.f); });
  const st = tryTimes(), land = TRY[0].pts[TRY[0].pts.length - 1][0];
  SEC4 = (cue('c2', 1) + 0.05 - st[0]) / land;             // the slow try lands on "drops"
  W4 = 1 / (Math.pow(R0, 1.5) * SEC4);                       // the circle's angular speed on screen, rad/s
}
function satTheta(t) {           // the satellite on the circle: at the top when c2 starts, launched again from the top at exactT
  const sg = SG();
  if (t < S('c2')) return sg * W4 * (t - S('c2'));
  return sg * W4 * Math.max(0, t - exactT());
}
function needsGives(cx, y, sz, sign, signCol) {
  const L = mRow([['/', ['v', '^2'], ['r']]], sz), Rr = mRow([['/', ['G', 'M'], ['r', '^2']]], sz), gap = 150, w = L.w + gap + Rr.w, x0 = cx - w / 2;
  return { L: L, Rr: Rr, lx: x0 + L.w / 2, rx: x0 + L.w + gap + Rr.w / 2, sx: x0 + L.w + gap / 2, x0: x0, gap: gap, up: Math.max(L.up, Rr.up),
    draw: (la, ra, sa) => {
      grp(la, () => L.draw(x0, y, C.text)); grp(ra, () => Rr.draw(x0 + L.w + gap, y, C.text));
      grp(sa, () => text(sign, x0 + L.w + gap / 2, y + 1, signCol, FX_R(sz)));
    } };
}
function orbitScene(t) {
  const cx = X(330), cy = EC.cy, sg = SG(), st = tryTimes(), M = [cx, cy - EC.ro], te = exactT();
  earth(cx, cy, EC.r);
  circle(cx, cy, EC.ro, hx(C.ink2, '44'), 1.4, [4, 7]);
  // c2: the two tries, flown in reading order (mirrored in Hebrew)
  const trailA = fadeOut(t, te - 0.2, 0.5);
  ctx.save(); if (HE) { ctx.translate(2 * cx, 0); ctx.scale(-1, 1); }
  TRY.forEach((s, k) => {
    if (t < st[k] || trailA <= 0) return;
    const [th, r, landed] = onPath(s.pts, (t - st[k]) / SEC4), col = k ? C.a : COL_F;
    grp(trailA, () => {
      ctx.save(); ctx.strokeStyle = hx(col, 'cc'); ctx.lineWidth = 2.2; ctx.setLineDash([5, 6]); ctx.beginPath();
      for (const q of s.pts) { if (q[1] > th) break; const P = polar(cx, cy, EC.r * q[2], q[1]); q === s.pts[0] ? ctx.moveTo(P[0], P[1]) : ctx.lineTo(P[0], P[1]); }
      const B = polar(cx, cy, EC.r * r, th); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.restore();
      if (!landed) dot(B[0], B[1], 6, col); else { puff(B[0], B[1], t, st[k] + s.pts[s.pts.length - 1][0] * SEC4, COL_F); dot(B[0], B[1], 4.5, hx(COL_F, 'cc')); }
      grp(1 - lin(t, st[k], 0.6), () => arrow(M[0], M[1], M[0] + 70 * s.f, M[1], k ? C.a : COL_F, 4));
    });
  });
  // c3 onward: the exact speed, the circle traced in gold
  if (t >= te) {
    const th = satTheta(t), ga = smooth(t, te, 0.4);
    ctx.save(); ctx.strokeStyle = hx(C.star, 'cc'); ctx.lineWidth = 3 * ga; ctx.beginPath(); ctx.arc(cx, cy, EC.ro, -Math.PI / 2, -Math.PI / 2 + Math.min(Math.abs(th), 2 * Math.PI)); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
  // the labels of the tries (unmirrored)
  grp(fade(t, cue('c2', 1) - 0.1, 0.3) * trailA, () => {
    const P = TRY[0].pts[TRY[0].pts.length - 1], B = polar(cx, cy, EC.r * P[2], sg * P[1]);
    text(T('drops'), B[0] + sg * 46, B[1] + 6, COL_F, F.UI(24, 700), AL('left'));
  });
  grp(fade(t, st[1] + 1.2, 0.3) * trailA, () => {
    const [th, r] = onPath(TRY[1].pts, 1.2 / SEC4), B = polar(cx, cy, EC.r * r, sg * th), o = [(B[0] - cx) / (EC.r * r), (B[1] - cy) / (EC.r * r)];
    text(T('climbs away'), B[0] + o[0] * 34 + sg * 10, B[1] + o[1] * 34, C.a, F.UI(24, 700), AL('left'));
  });
  // the satellite: circling in c1, waiting at the top in c2, circling again from c3
  const showSat = t < S('c2') - 0.05 || t >= te;
  if (showSat) {
    const th = satTheta(t), q = onCircle(cx, cy, EC.ro, th), vd = [sg * Math.cos(th), sg * Math.sin(th)], c5s = cue('c5', 0) - 0.2;
    const a = t < S('c2') ? fadeOut(t, S('c2') - 0.35, 0.3) : fade(t, te, 0.3);
    grp(a, () => {
      arrow(q.P[0], q.P[1], q.P[0] + vd[0] * 74, q.P[1] + vd[1] * 74, COL_V, 4);
      grp(1 - fade(t, S('c4'), 0.4), () => arrow(q.P[0], q.P[1], q.P[0] + q.u[0] * 58, q.P[1] + q.u[1] * 58, COL_F, 4));
      grp(1 - fade(t, c5s, 0.4), () => sat(q.P[0], q.P[1], 1));
      grp(fade(t, c5s, 0.4), () => {
        issTop(q.P[0], q.P[1], 0.42, th + (sg > 0 ? Math.PI / 2 : -Math.PI / 2) + Math.PI / 2);
        const q2 = onCircle(cx, cy, EC.ro, th - sg * 0.3);
        screwdriverIcon(q2.P[0], q2.P[1], th + (sg > 0 ? 0 : Math.PI), 1.0);
      });
    });
  } else grp(fade(t, S('c2') - 0.2, 0.3), () => dot(M[0], M[1], 6, hx(C.text, 'aa')));   // the launch point
  // c4: 420 km (not to scale)
  grp(fade(t, S('c4') + 0.1, 0.4) * fadeOut(t, S('c5') - 0.3, 0.3), () => {
    const ph = -sg * 0.62, A = polar(cx, cy, EC.r + 2, ph), B = polar(cx, cy, EC.ro - 2, ph);
    dim(A[0], A[1], B[0], B[1], 1, T('420 km'), (A[0] + B[0]) / 2 - sg * 52, (A[1] + B[1]) / 2 - 10, 'center', F.SN(22), C.text);
  });
}
function orbitColumn(t) {
  const cx = X(900), sg = SG(), te = exactT();
  // c1–c3: what the circle needs, what gravity gives
  const s1 = cue('c1', 0) - 0.15, s2 = cue('c1', 1) - 0.15, slow = cue('c2', 0) + 0.3, fast = cue('c2', 2) + 0.25, one = cue('c3', 0);
  const sign = t < slow ? '?' : t < fast ? '<' : t < one ? '>' : '=', scol = sign === '?' ? C.star : sign === '<' ? COL_F : sign === '>' ? C.a : C.ok;
  const ng = needsGives(cx, 270, 52, sign, scol), off = fadeOut(t, S('c4') - 0.45, 0.35);
  grp(off, () => {
    ng.draw(fade(t, s1, 0.4), fade(t, s2, 0.4), fade(t, s2 + 0.5, 0.3));
    grp(fade(t, s1, 0.4), () => text(T('the circle needs'), ng.lx, 270 - ng.up - 26, C.ink2, F.UI(22, 700)));
    grp(fade(t, s2, 0.4), () => text(T('gravity gives'), ng.rx, 270 - ng.up - 26, COL_F, F.UI(22, 700)));
    grp(window01(t, slow - 0.1, fast, 0.3, 0.25), () => text(T('too slow'), ng.sx, 270 + 64, COL_F, F.UI(22, 700)));
    grp(window01(t, fast - 0.1, one, 0.3, 0.25), () => text(T('too fast'), ng.sx, 270 + 64, C.a, F.UI(22, 700)));
  });
  // c3: the orbital velocity; it moves up in c4
  const up = smooth(t, S('c4') - 0.3, 0.7), fy = mixN(430, 214, up), ov = cue('c3', 1) - 0.15;
  grp(fade(t, ov, 0.4), () => {
    formulaCard(['v', '=', ['√', [['/', ['G', 'M'], ['r']]]]], cx, fy, 54, C.star);
    text(T('orbital velocity'), cx, fy + 78, C.star, F.UI(24, 700));
  });
  // c4: the numbers at 420 km
  grp(fadeOut(t, S('c5') - 0.4, 0.35), () => {
    grp(fade(t, cue('c4', 0) - 0.15, 0.4), () => readout(T('speed at 420 km'), T('7.66 km/s'), cx, 410, COL_V, 300));
    grp(fade(t, cue('c4', 1) - 0.15, 0.4), () => chip(T('≈ 27,600 km/h'), cx, 500, C.text));
  });
  // c5: the mass is not in it
  grp(fade(t, S('c5') + 0.1, 0.4), () => text(T("the satellite's mass isn't in it"), cx, 396, COL_A, F.UI(25, 700)));
  grp(fade(t, cue('c5', 0) - 0.15, 0.4), () => {
    issTop(X(700), 458, 0.3, 0); text(T('space station · about 420 t'), X(740), 459, C.text, F.UI(22, 600), AL('left'));
    screwdriverIcon(X(700), 504, 0, 1.0); text(T('a screwdriver'), X(740), 505, C.text, F.UI(22, 600), AL('left'));
  });
  grp(fade(t, cue('c5', 1) - 0.15, 0.4), () => chip(T('same orbit, same speed'), cx, 562, C.ok));
}
function sceneC(t) {
  kicker(T('SATELLITE MOTION'), 640, 84, C.star);
  orbitScene(t); orbitColumn(t);
}

/* ------------------------------------------------------------------ scene D: higher is slower, the period */
const ED = { cy: 356, r: 54 };
const rStation = ED.r * (RE + H_ISS) / RE, rGps = ED.r * (RE + 20200) / RE, P_ST = 3.2, P_GPS = P_ST * Math.pow((RE + 20200) / (RE + H_ISS), 1.5);
function periodDiagram(t) {
  const cx = X(330), cy = ED.cy, sg = SG(), t0 = S('T3');
  const hiS = window01(t, cue('d3', 1) - 0.15, cue('d3', 2) - 0.1, 0.3, 0.3), hiG = fade(t, cue('d3', 2) - 0.15, 0.3) * fadeOut(t, S('d4') + 0.4, 0.4);
  const ghA = fade(t, cue('d1', 0) - 0.2, 0.5), trace = smooth(t, cue('d2', 1) - 0.1, 1.6);
  grp(ghA, () => circle(cx, cy, rGps, hx(C.ink2, '55'), 1.4, [4, 7]));
  if (trace > 0) grp(fadeOut(t, cue('d3', 0) - 0.1, 0.5), () => { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(cx, cy, rGps, -Math.PI / 2, -Math.PI / 2 + sg * 2 * Math.PI * trace, sg < 0); ctx.stroke(); ctx.restore(); });
  if (hiG > 0) grp(hiG, () => circle(cx, cy, rGps, C.star, 3));
  earth(cx, cy, ED.r);
  circle(cx, cy, rStation, hiS > 0 ? mix(C.ink2, C.star, hiS) : hx(C.ink2, '88'), 1.2 + 1.8 * hiS);
  // the station, close above the Earth
  const ts = sg * 2 * Math.PI * (t - t0) / P_ST, qs = onCircle(cx, cy, rStation, ts), vs = [sg * Math.cos(ts), sg * Math.sin(ts)];
  arrow(qs.P[0], qs.P[1], qs.P[0] + vs[0] * 70, qs.P[1] + vs[1] * 70, COL_V, 3.5); sat(qs.P[0], qs.P[1], 1);
  text(T('space station'), cx, cy + ED.r + 56, C.ink2, F.UI(20, 700));   // low enough to clear the station's arrow tip, which reaches √(rStation² + 70²) ≈ 91 below the centre
  // GPS
  grp(fade(t, cue('d1', 1) - 0.2, 0.4), () => {
    const tg = -sg * 0.9 + sg * 2 * Math.PI * (t - cue('d1', 1)) / P_GPS, qg = onCircle(cx, cy, rGps, tg), vg = [sg * Math.cos(tg), sg * Math.sin(tg)];
    arrow(qg.P[0], qg.P[1], qg.P[0] + vg[0] * 35, qg.P[1] + vg[1] * 35, COL_V, 3.5); sat(qg.P[0], qg.P[1], 1);
    // the label names the outer orbit and stays put, outside the ring by its upper corner, where the satellite starts
    // (a label riding with the satellite ran into the station label and the Earth in the lower half)
    const pl = polar(cx, cy, rGps + 14, -sg * Math.PI / 5);
    text(T('GPS satellites'), pl[0] - sg * 4, pl[1] - 8, C.ink2, F.UI(20, 700), sg > 0 ? 'right' : 'left');
  });
}
function periodColumn(t) {
  const cx = X(930), sg = SG(), d2 = S('d2'), d4 = S('d4');
  // d1: r in the denominator; the speeds
  grp(fadeOut(t, d2 - 0.45, 0.35), () => {
    const sz = 50, fy = 196, items = ['v', '=', ['√', [['/', ['G', 'M'], ['r']]]]];
    formulaCard(items, cx, fy, sz, C.text);
    const hl = fade(t, S('d1') + 0.5, 0.4);
    if (hl > 0) grp(hl, () => {   // a gold frame around the denominator r
      const box = mRow(items, sz), x0 = cx - box.w / 2, wv = mRow(['v', '='], sz).w, rw = sz * 0.62;
      const num = mRow(['G', 'M'], sz * 0.92), den = mRow(['r'], sz * 0.92), fw = Math.max(num.w, den.w) + sz * 0.36;
      const dx = x0 + wv + rw + sz * 0.04 + fw / 2, dy = fy + sz * 0.16 + den.up - sz * 0.1;
      ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.5; rrect(dx - 18, dy - 22, 36, 40, 8); ctx.stroke(); ctx.restore();
      text(T('r in the denominator'), cx, fy + 92, C.star, F.UI(22, 700));
    });
    const bx = X(700), Lmax = 330, rows = [['space station', 7.66, '7.66 km/s', cue('d1', 1) - 0.1], ['GPS satellites', 3.87, '3.87 km/s', cue('d1', 1) + 0.6]];
    rows.forEach(([nm, v, val, t0], i) => {
      const y = 372 + i * 82;
      grp(fade(t, t0, 0.4), () => {
        text(T(nm), bx, y - 18, C.text, F.UI(22, 700), AL('left'));
        const L = Lmax * v / 7.66 * smooth(t, t0, 0.7);
        ctx.save(); ctx.fillStyle = hx(COL_V, 'bb'); rrect(HE ? bx - L : bx, y + 2, Math.max(L, 1), 18, 4); ctx.fill(); ctx.restore();
        text(T(val), bx + sg * (L + 12), y + 11, C.text, F.SN(20), AL('left'));
      });
    });
    grp(fade(t, cue('d1', 2) - 0.15, 0.4), () => {
      chip(T('≈ half'), bx + sg * Lmax * 3.87 / 7.66 / 2, 510, C.star);
    });
  });
  // d2: the period
  grp(fade(t, d2 - 0.1, 0.4), () => {
    formulaCard(['T', '=', ['/', ['2', 'π', 'r'], ['v']]], cx, 196, 54, C.text);
    grp(fade(t, cue('d2', 1) - 0.1, 0.4), () => text(T('the length of the circle'), cx, 290, C.star, F.UI(22, 700)));
  });
  // d3: twice slower; the table
  grp(fade(t, cue('d3', 0) - 0.15, 0.4) * fadeOut(t, d4 - 0.4, 0.35), () => {
    const lx = X(760);
    arrow(lx, 352, lx, 330, C.star, 3); text(T('a longer path'), lx + sg * 22, 342, C.text, F.UI(23, 600), AL('left'));
    arrow(lx, 382, lx, 404, COL_V, 3); text(T('a slower speed'), lx + sg * 22, 394, C.text, F.UI(23, 600), AL('left'));
  });
  [['space station', '420 km', '93 min', cue('d3', 1) - 0.15], ['GPS satellites', '20,200 km', '≈ 12 h', cue('d3', 2) - 0.15]].forEach(([nm, h, p, t0], i) => {
    const y = 470 + i * 52;
    grp(fade(t, t0, 0.4), () => {
      ctx.save(); ctx.fillStyle = hx(C.panel, 'd0'); rrect(RX(700, 470), y - 22, 470, 44, 10); ctx.fill(); ctx.restore();
      text(T(nm), X(720), y + 1, C.text, F.UI(22, 700), AL('left'));
      text(T(h), X(950), y + 1, C.muted, F.SN(20), 'center');
      text(T(p), X(1100), y + 1, C.star, F.SN(24), 'center');
    });
  });
  // d4: laps and sunrises
  grp(fade(t, d4 + 0.1, 0.4), () => text(T('≈ 15.5 laps a day'), cx, 330, C.text, F.UI(26, 700)));
  const tsun = cue('d4', 0) - 0.4;
  for (let k = 0; k < 16; k++) { const p = pop(t, tsun + k * 0.07, 0.3); popAt(p, cx + (k - 7.5) * 27, 378, () => sunIcon(cx + (k - 7.5) * 27, 378, 6)); }
  grp(fade(t, tsun + 1.0, 0.4), () => text(T('≈ 16 sunrises a day'), cx, 418, C.star, F.UI(24, 700)));
}
function sceneD(t) {
  grp(fadeOut(t, S('d2') - 0.45, 0.35), () => kicker(T('HIGHER IS SLOWER'), 640, 84, C.star));
  grp(fade(t, S('d2') - 0.1, 0.4), () => kicker(T('THE PERIOD'), 640, 84, C.star));
  periodDiagram(t); periodColumn(t);
}

/* ------------------------------------------------------------------ scene E: the geostationary orbit, three things, the ellipse */
const EG = { cy: 330, r: 40 }, R_G = EG.r * R_GEO / RE, P_E = 14;
function geoAngle(t) { return -0.9 - 2 * Math.PI * (t - S('T4')) / P_E; }   // canvas angle; the Earth turns anticlockwise seen from above the north pole
function geoScene(t) {
  const cx = X(420), cy = EG.cy, sg = SG(), ph = geoAngle(t), o = [Math.cos(ph), Math.sin(ph)];
  circle(cx, cy, R_G, hx(C.ink2, '88'), 1.6, [5, 7]);
  earth(cx, cy, EG.r);
  for (let k = 0; k < 6; k++) { const a = ph + k * Math.PI / 3; line(cx + Math.cos(a) * 8, cy + Math.sin(a) * 8, cx + Math.cos(a) * (EG.r - 3), cy + Math.sin(a) * (EG.r - 3), hx(C.text, '33'), 1.2); }
  const G = [cx + o[0] * EG.r, cy + o[1] * EG.r], Sat = [cx + o[0] * R_G, cy + o[1] * R_G];
  dot(G[0], G[1], 5, C.ok);
  const so = cue('e1', 0) - 0.2;
  grp(fade(t, so, 0.4), () => {
    const vd = [o[1], -o[0]];
    grp(fade(t, cue('e2', 1) - 0.15, 0.4), () => arrow(Sat[0], Sat[1], Sat[0] + vd[0] * 56, Sat[1] + vd[1] * 56, COL_V, 4));
    saticon(Sat[0], Sat[1], 1.0, ph + Math.PI / 2); sat(Sat[0], Sat[1], 1);
    grp(fadeOut(t, cue('e2', 0) - 0.3, 0.3), () => dim(G[0] + o[0] * 8, G[1] + o[1] * 8, Sat[0] - o[0] * 16, Sat[1] - o[1] * 16, smooth(t, so + 0.2, 0.6), T('35,786 km'), (G[0] + Sat[0]) / 2, (G[1] + Sat[1]) / 2, 'center', F.SN(22), C.text));
  });
  grp(fadeOut(t, so - 0.1, 0.3), () => text('?', cx + 0.7 * R_G, cy - 0.7 * R_G, C.star, F.DISP(64)));
  // e2: the dish, aimed once
  grp(fade(t, cue('e2', 0) - 0.15, 0.4), () => {
    line(G[0] + o[0] * 24, G[1] + o[1] * 24, Sat[0] - o[0] * 14, Sat[1] - o[1] * 14, hx(C.star, '99'), 1.6, [5, 6]);
    dishIcon(G[0], G[1], ph);
  });
}
function geoColumn(t) {
  const cx = X(1000), e2 = S('e2');
  text(T('GEOSTATIONARY ORBIT'), cx, 112, C.star, F.NUM(26), 'center', { ls: '0.14em' });
  grp(fade(t, S('e1') + 0.3, 0.4), () => text(T('one lap = one turn of the Earth'), cx, 176, C.text, F.UI(24, 700)));
  grp(fade(t, cue('e1', 0) + 0.2, 0.4), () => readout(T('period'), T('23 h 56 min'), cx, 262, C.star, 260));
  grp(fade(t, cue('e1', 1) - 0.25, 0.4) * fadeOut(t, e2 - 0.3, 0.35), () => {   // a side view: the orbit lies in the equator's plane
    const y = 400;
    ctx.save(); ctx.strokeStyle = hx(C.ink2, '88'); ctx.lineWidth = 1.4; ctx.setLineDash([4, 6]); ctx.beginPath(); ctx.ellipse(cx, y, 150, 22, 0, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore();
    earth(cx, y, 30);
    ctx.save(); ctx.strokeStyle = C.ok; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, y, 30, 7, 0, 0, Math.PI); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.strokeStyle = hx(C.ink2, '88'); ctx.lineWidth = 1.4; ctx.setLineDash([4, 6]); ctx.beginPath(); ctx.ellipse(cx, y, 150, 22, 0, 0, Math.PI); ctx.stroke(); ctx.restore();
    sat(cx + SG() * 150, y, 1);
    text(T('above the equator'), cx, y + 58, C.ok, F.UI(24, 700));
  });
  grp(fade(t, e2 + 0.2, 0.4), () => text(T('hangs still in the sky'), cx, 350, C.text, F.UI(24, 700)));
  grp(fade(t, cue('e2', 0) - 0.1, 0.4), () => text(T('a dish is aimed at it once'), cx, 394, C.ink2, F.UI(23, 600)));
  grp(fade(t, cue('e2', 1) - 0.1, 0.4), () => readout(T('its speed'), T('3.07 km/s'), cx, 478, COL_V, 260));
  grp(fade(t, cue('e2', 1) + 0.7, 0.4), () => chip(T('over 11,000 km/h'), cx, 560, C.text));
}
function kepler(Mn, e) { let E1 = Mn; for (let i = 0; i < 14; i++) E1 -= (E1 - e * Math.sin(E1) - Mn) / (1 - e * Math.cos(E1)); return E1; }
const EL = { cy: 258, rp: 120, e: 0.3, Pc: 7.5 };
function closing(t) {
  const sg = SG(), cx = 640, cy = EL.cy, rp = EL.rp, e = EL.e, a = rp / (1 - e), b = a * Math.sqrt(1 - e * e);
  const psiP = HE ? Math.PI : 0, dir = sg, tb = cue('e7', 0) - 1.8, Pe = EL.Pc * Math.pow(1 - e, -1.5);
  const ellA = fade(t, cue('e7', 0) - 0.2, 0.5);
  circle(cx, cy, rp, hx(C.ink2, t < tb ? '88' : '44'), 1.6, t < tb ? null : [4, 7]);
  grp(ellA, () => { ctx.save(); ctx.strokeStyle = hx(C.star, 'cc'); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(cx + (HE ? 1 : -1) * a * e, cy, a, b, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); });
  earth(cx, cy, 56);
  let P, ang;
  if (t < tb) { ang = psiP + dir * 2 * Math.PI * (t - tb) / EL.Pc; P = [cx + rp * Math.cos(ang), cy + rp * Math.sin(ang)]; }
  else {
    const E1 = kepler(2 * Math.PI * (t - tb) / Pe, e), nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E1 / 2), Math.sqrt(1 - e) * Math.cos(E1 / 2)), r = a * (1 - e * Math.cos(E1));
    ang = psiP + dir * nu; P = [cx + r * Math.cos(ang), cy + r * Math.sin(ang)];
  }
  grp(1 - lin(t, tb, 0.6), () => { if (t >= tb - 0.05) { const back = [-Math.sin(psiP) * dir, Math.cos(psiP) * dir]; flame(P[0] - back[0] * 10, P[1] - back[1] * 10 + 18, 0.7); } });
  sat(P[0], P[1], 1);
  grp(fade(t, S('e7') + 0.6, 0.4) * fadeOut(t, tb + 0.4, 0.3), () => text(T('circle'), cx - sg * (rp + 52), cy, C.ink2, F.UI(26, 700)));
  grp(fade(t, cue('e7', 0) - 0.1, 0.4), () => chip(T('ellipse'), cx - sg * (a + a * e + 70), cy, C.star));
  grp(fade(t, cue('e7', 1) - 0.1, 0.6), () => {
    kicker(T('NEXT CHAPTER'), 640, 462, C.a);
    text(T('Orbit geometry'), 640, 514, C.text, F.DISP(64));
    text(T("Kepler's laws and the orbital elements"), 640, 562, C.ink2, F.UI(24, 600));
  });
}
function sceneE(t) {
  const e3 = S('e3');
  if (t < e3 + 0.2) grp(fadeOut(t, e3 - 0.4, 0.4), () => { geoScene(t); geoColumn(t); });
  const items = [
    (x, y) => {
      itemText('Circular motion: acceleration to the center', x, y - 18, C.text, 30);
      itemText('a force must provide it', x, y + 26, C.ink2, 24);
      formula(['a', '=', ['/', ['v', '^2'], ['r']]], X(1130), y, 38, COL_A);
    },
    (x, y) => {
      itemText('In orbit, that force is gravity', x, y - 18, C.text, 30);
      itemText("the orbital velocity doesn't depend on the mass", x, y + 26, C.ink2, 24);
      formula(['v', '=', ['√', [['/', ['G', 'M'], ['r']]]]], X(1130), y, 34, C.star);
    },
    (x, y) => {
      itemText('Higher is slower, and a lap takes longer', x, y - 18, C.text, 30);
      itemText('about 90 min low, almost a day at 35,786 km', x, y + 26, C.ink2, 24);
      const ix = X(1130); circle(ix, y, 44, hx(C.ink2, '88'), 1.4, [3, 4]); circle(ix, y, 22, hx(C.ink2, '88'), 1.4); earth(ix, y, 13); dot(ix + 44 * 0.7, y - 44 * 0.7, 4, C.star); dot(ix - 22, y, 4, C.star);
    }
  ];
  takeaways(t, e3 - 0.1, S('e7') + 0.2, items, [S('e4'), S('e5'), S('e6')]);
  if (t >= S('e7')) grp(fade(t, S('e7') + 0.2, 0.6), () => closing(t));
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    orbitInit();
    TAGS.push([S('T2') + 0.3, S('T3'), ['not to scale']]);
    TAGS.push([S('T3') + 0.3, S('T4'), ['distances to scale']]);
    TAGS.push([S('T4') + 0.3, S('e3') - 0.2, ['distances to scale']]);
    TAGS.push([S('e7') + 0.3, DUR, ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) titleCard(t);
    if (t >= S('a1') - 0.3 && t < S('T1') + 0.6) grp(fade(t, S('a1') - 0.3, 0.4) * fadeOut(t, S('T1'), 0.5), () => sceneA(t));
    if (t >= S('T1') + 0.2 && t < S('T2') + 0.6) grp(fade(t, S('T1') + 0.2, 0.5) * fadeOut(t, S('T2'), 0.5), () => sceneB(t));
    if (t >= S('T2') + 0.2 && t < S('T3') + 0.6) grp(fade(t, S('T2') + 0.2, 0.5) * fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t >= S('T3') + 0.2 && t < S('T4') + 0.6) grp(fade(t, S('T3') + 0.2, 0.5) * fadeOut(t, S('T4'), 0.5), () => sceneD(t));
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => sceneE(t));
  }
});
window.VIDEO = VIDEO;
