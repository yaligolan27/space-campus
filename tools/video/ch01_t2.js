/* Apollo chapter 1, topic 2 summary video, "Forces and Newton's laws" (2026-12-08): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch01_t2_script.py.
   Timeline: courses/apollo/chapters/01-orbital-mechanics/videos/t2/timeline.<lang>.json. Loaded after core.js and ch01_kit.js.
   Scenes: S title · A force, the net force · B inertia: Galileo's surfaces, the first law, Voyager 1 · C the second law, Dawn ·
   D the third law: an astronaut and a tool bag, a rocket, Falcon 9 · E mass and weight, three things to take away, the question
   that leads to topic 3.
   Numbers: two forces of 40 N give 80 cos(θ/2): 80, 57, 0 N; Voyager 1 at about 17 km/s (61,000 km/h), one light-day (25.9 billion
   km) from the Earth in November 2026; Dawn 0.091 N on about 1,218 kg: 0.000075 m/s², 0 to 100 km/h in 4.3 days, 5.9 years of
   thrust; Falcon 9 first stage 7,607 kN at sea level, about 2.75 t of gas a second; 80 kg weighs 785 N (9.81) and 130 N (1.62). */
'use strict';
Object.assign(DICT, {
  'CHAPTER 1 · TOPIC 2 · SUMMARY': 'פרק 1 · נושא 2 · סיכום', "Forces and Newton's laws": 'כוחות וחוקי ניוטון',
  'What makes motion change?': 'מה גורם לתנועה להשתנות?',
  'FORCE': 'כוח', 'push': 'דחיפה', 'pull': 'משיכה', 'size = length': 'גודל = אורך', 'direction': 'כיוון', 'a vector': 'וקטור',
  'unit of force': 'יחידת הכוח', 'newton': 'ניוטון', 'a small apple': 'תפוח קטן', 'net force': 'כוח שקול', 'balanced': 'מאוזנים',
  'rough': 'מחוספס', 'smooth': 'חלק', 'ice': 'קרח', 'no friction': 'בלי חיכוך', 'it stops': 'נעצרת', 'never slows down': 'לא מאטה לעולם',
  'net force = 0?': 'כוח שקול = 0?', 'How much does the motion change?': 'בכמה התנועה משתנה?', 'GALILEO': 'גלילאו', 'What stops it is a force: friction': 'מה שעוצר אותה הוא כוח: חיכוך',
  "NEWTON'S FIRST LAW": 'החוק הראשון של ניוטון', 'The law of inertia': 'חוק ההתמדה', 'net force = 0': 'כוח שקול = 0',
  'constant velocity': 'מהירות קבועה', 'A force to keep moving': 'כוח כדי להמשיך לנוע', 'A force to change the motion': 'כוח כדי לשנות את התנועה',
  'Sun': 'השמש', 'Earth': 'כדור הארץ', 'Voyager 1': 'וויאג׳ר 1', 'launched 1977': 'שוגרה ב-1977',
  'no engine push for over 40 years': 'יותר מ-40 שנה בלי דחיפה של מנוע', 'speed': 'מהירות', '≈ 17 km/s': '≈ 17 ק״מ/ש׳',
  '≈ 61,000 km/h': '≈ 61,000 קמ״ש', 'November 2026': 'נובמבר 2026', '1 light-day ≈ 26 billion km': 'יום אור אחד ≈ 26 מיליארד ק״מ',
  'a radio signal takes 24 hours': 'אות רדיו עובר את הדרך ב-24 שעות',
  "NEWTON'S SECOND LAW": 'החוק השני של ניוטון', 'net force = mass × acceleration': 'כוח שקול = מסה × תאוצה',
  'same direction': 'באותו כיוון', 'ion engine': 'מנוע יונים', 'thrust': 'כוח הדחף', '≈ a sheet of paper on your hand': '≈ דף נייר על כף היד',
  'mass': 'מסה', 'over 1 t': 'יותר מטון', 'from 0 to 100 km/h': 'מ-0 עד 100 קמ״ש', 'more than 4 days': 'יותר מ-4 ימים',
  'thrust time': 'זמן הדחיפה', 'almost 6 years': 'כמעט 6 שנים',
  "NEWTON'S THIRD LAW": 'החוק השלישי של ניוטון', 'forces come in pairs': 'כוחות באים בזוגות', 'on the bag': 'על התיק',
  'on the astronaut': 'על האסטרונאוט', 'equal and opposite': 'שווים והפוכים', 'light: fast': 'קל: מהר', 'heavy: slow': 'כבד: לאט',
  'two different bodies': 'שני גופים שונים', 'rocket pushes gas': 'הרקטה דוחפת את הגז', 'gas pushes rocket': 'הגז דוחף את הרקטה',
  'works in a vacuum': 'פועל גם בריק', 'FALCON 9 · FIRST STAGE': 'השלב הראשון של Falcon 9', 'gas thrown out every second': 'גז שנזרק בכל שנייה',
  'over 2.5 t': 'יותר מ-2.5 טון',
  'MASS AND WEIGHT': 'מסה ומשקל', 'Moon': 'הירח', 'same everywhere': 'זהה בכל מקום',
  "Zero net force: velocity doesn't change": 'שקול אפס: המהירות לא משתנה', 'A body responds only to the net force': 'גוף מגיב רק לכוח השקול',
  'acceleration along the net force': 'התאוצה בכיוון הכוח השקול', 'Forces come in pairs, on two bodies': 'כוחות באים בזוגות, על שני גופים',
  'Mass stays the same, weight changes': 'המסה קבועה, המשקל משתנה', 'nothing touches it': 'שום דבר לא נוגע בה',
  'Gravity and free fall': 'כבידה ונפילה חופשית'
});
const COL_F = C.b, COL_NET = C.star, COL_V = C.c, COL_A = C.d, COL_P = C.e;   // force, net force, velocity, acceleration, a pair
const SG = () => (HE ? -1 : 1);                                              // +1 when the reading order runs to the right
function seg(t, t0, t1) { return t1 <= t0 ? (t >= t1 ? 1 : 0) : eio3(clamp((t - t0) / (t1 - t0))); }

/* ------------------------------------------------------------------ props */
function crate(cx, by, w, h, lbl) {       // a box standing on y = by, centred on cx; an optional italic symbol on it
  ctx.save(); rrect(cx - w / 2, by - h, w, h, 7); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke();
  rrect(cx - w / 2 + 7, by - h + 7, w - 14, h - 14, 4); ctx.strokeStyle = hx(C.ink2, '55'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  if (lbl) sym(lbl, cx, by - h / 2, C.text, 30);
}
function puck(x, y) {                     // a puck seen from the side; (x, y) = the middle of its base
  ctx.save(); ctx.fillStyle = '#56627e'; rrect(x - 24, y - 14, 48, 14, 4); ctx.fill();
  ctx.fillStyle = '#8d9ab6'; ctx.beginPath(); ctx.ellipse(x, y - 14, 24, 5.5, 0, 0, 2 * Math.PI); ctx.fill();
  ctx.strokeStyle = hx(C.text, '88'); ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
}
function hand(x, y, s) {                  // an open hand, palm up, seen from the side, fingers to +x; (x, y) = the top of the palm
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.fillStyle = C.panel3; ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.6 / s; rrect(-98, -3, 32, 32, 6); ctx.fill(); ctx.stroke();   // the cuff
  ctx.fillStyle = '#d6a68a'; ctx.strokeStyle = '#94634a';
  ctx.beginPath(); ctx.moveTo(-68, 0); ctx.lineTo(58, 0); ctx.quadraticCurveTo(74, 0, 74, 8); ctx.quadraticCurveTo(74, 15, 58, 15);
  ctx.lineTo(10, 16); ctx.quadraticCurveTo(-30, 27, -68, 25); ctx.closePath(); ctx.fill(); ctx.stroke();                                   // palm, fingers
  ctx.beginPath(); ctx.moveTo(-44, 1); ctx.quadraticCurveTo(-38, -12, -22, -13); ctx.quadraticCurveTo(-12, -13, -14, -7); ctx.quadraticCurveTo(-24, -5, -28, 1); ctx.closePath(); ctx.fill(); ctx.stroke();   // the thumb
  ctx.strokeStyle = hx('#94634a', 'aa'); ctx.lineWidth = 1 / s;
  [5, 10].forEach((yy) => { ctx.beginPath(); ctx.moveTo(16, yy); ctx.lineTo(66, yy); ctx.stroke(); });
  ctx.restore();
}
function paperSheet(x, y, s) {            // a sheet of paper lying on a surface at y, seen at a slant, centred on x
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-46, 0); ctx.lineTo(34, 0); ctx.lineTo(50, -13); ctx.lineTo(-30, -13); ctx.closePath();
  ctx.fillStyle = '#f3f0e7'; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1 / s; ctx.stroke();
  ctx.strokeStyle = hx(C.a, '99'); [-4, -8].forEach((yy) => { const k = -yy / 13; ctx.beginPath(); ctx.moveTo(-40 + 16 * k, yy); ctx.lineTo(30 + 16 * k, yy); ctx.stroke(); });
  ctx.restore();
}
function toolBag(x, y, s) {               // a tool bag, centre (x, y)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = C.ink2; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, -22, 13, Math.PI, 2 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#c9cfdb'; rrect(-32, -22, 64, 44, 8); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#7d879b'; ctx.fillRect(-32, -4, 64, 7); ctx.restore();
}
function sunGlow(x, y, r) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r * 3); g.addColorStop(0, rgba(C.starHot, 1)); g.addColorStop(0.3, rgba(C.star, 0.8)); g.addColorStop(1, rgba(C.star, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, 2 * Math.PI); ctx.fill(); dot(x, y, r, C.starHot);
}
function voyager(x, y, s, flip) {         // Voyager from the side: the dish (facing -x; +x when flipped) centred at (x, y)
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s); ctx.lineCap = 'round';
  line(14, -6, 96, -60, C.ink2, 1.1);                                                   // the magnetometer boom
  line(14, 8, 50, 38, C.ink2, 2.2); ctx.fillStyle = C.muted; ctx.fillRect(42, 32, 16, 10);   // the power source on its boom
  line(14, -8, 42, -28, C.ink2, 2.2); ctx.fillStyle = C.panel3; ctx.fillRect(38, -36, 14, 11); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1; ctx.strokeRect(38, -36, 14, 11);
  ctx.fillStyle = C.panel3; ctx.fillRect(6, -11, 16, 22); ctx.strokeRect(6, -11, 16, 22);  // the body
  ctx.fillStyle = '#e9e6dc'; ctx.beginPath(); ctx.ellipse(0, 0, 8, 32, 0, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#bfc4cf'; ctx.beginPath(); ctx.ellipse(-2, 0, 4.5, 25, 0, 0, 2 * Math.PI); ctx.fill();
  line(-2, 0, -18, 0, C.ink2, 1.4); ctx.restore();
}
function dawnProbe(x, y, s, t) {          // Dawn from the side: thrust to +x, its ion beam to -x, the wings up and down; (x, y) = the body
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createLinearGradient(-26, 0, -200, 0); g.addColorStop(0, rgba(C.ice, 0.85)); g.addColorStop(1, rgba(C.a, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-26, -7); ctx.lineTo(-200, -30); ctx.lineTo(-200, 30); ctx.lineTo(-26, 7); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 12; i++) { const u = (t * 1.2 + i / 12) % 1, xx = -30 - u * 165, yy = ((i % 3) - 1) * 3.5 * (1 + u * 3); dot(xx, yy, 1.7, rgba(C.starHot, 0.85 * (1 - u))); }
  [-1, 1].forEach((sg) => {
    line(0, sg * 18, 0, sg * 30, C.ink2, 2.5);
    const y0 = sg < 0 ? -130 : 30; ctx.fillStyle = hx(C.a, 'aa'); ctx.fillRect(-12, y0, 24, 100);
    ctx.strokeStyle = hx(C.a, 'ee'); ctx.lineWidth = 1; ctx.strokeRect(-12, y0, 24, 100);
    for (let k = 1; k < 5; k++) line(-12, y0 + k * 20, 12, y0 + k * 20, hx(C.sky, '88'), 1);
  });
  ctx.fillStyle = C.panel3; ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.5; rrect(-18, -18, 36, 36, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink2; ctx.beginPath(); ctx.moveTo(-18, -6); ctx.lineTo(-27, -9); ctx.lineTo(-27, 9); ctx.lineTo(-18, 6); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function rocket(x, y, s) {                // nose up; (x, y) = the middle of the nozzle exit
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.fillStyle = C.ink2; ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(13, 0); ctx.lineTo(9, -14); ctx.lineTo(-9, -14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2a3247'; [-1, 1].forEach((sg) => { ctx.beginPath(); ctx.moveTo(sg * 17, -56); ctx.lineTo(sg * 31, -14); ctx.lineTo(sg * 17, -14); ctx.closePath(); ctx.fill(); });
  ctx.fillStyle = '#e9e6dc'; ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.2; ctx.fillRect(-17, -214, 34, 200); ctx.strokeRect(-17, -214, 34, 200);
  ctx.fillStyle = '#2a3247'; ctx.fillRect(-17, -150, 34, 14);
  ctx.fillStyle = '#e9e6dc'; ctx.beginPath(); ctx.moveTo(-17, -214); ctx.quadraticCurveTo(-15, -246, 0, -262); ctx.quadraticCurveTo(15, -246, 17, -214); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function exhaust(x, y, t, s) {            // gas thrown out of a nozzle at (x, y), downward
  const r = prng(77);
  for (let i = 0; i < 80; i++) {
    const ph = r(), ang = (r() - 0.5) * 0.45, sp = 120 + r() * 80, P = 0.75, age = (t + ph * P) % P, u = age / P;
    const col = u < 0.22 ? C.starHot : u < 0.5 ? C.star : C.flare;
    dot(x + Math.sin(ang) * sp * age * s, y + Math.cos(ang) * sp * age * s, (2 + 6 * u) * s, rgba(col, 0.7 * (1 - u)));
  }
}
function groundPatch(cx, y, w, moon) {    // a strip of ground with its top at y
  ctx.save(); rrect(cx - w / 2, y, w, 24, 8); ctx.fillStyle = moon ? '#4b505c' : hx(C.c, '40'); ctx.fill(); ctx.restore();
  line(cx - w / 2 + 6, y, cx + w / 2 - 6, y, moon ? '#a4a9b4' : C.c, 2);
  if (moon) [[-96, 10, 13], [44, 14, 9], [112, 8, 7]].forEach(([dx, dy, rr]) => { ctx.save(); ctx.beginPath(); ctx.ellipse(cx + dx, y + dy, rr, rr * 0.35, 0, 0, 2 * Math.PI); ctx.strokeStyle = '#a4a9b4'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); });
}

/* ------------------------------------------------------------------ scene A: force, the net force */
function pushPull(t) {
  const fy = 440, t0 = cue('a1', 2), w = 100, h = 80, my = fy - h / 2;
  const slide = (u) => (u <= 0 ? 0 : 0.5 * 110 * u * u);   // the force keeps acting: the box speeds up
  [[X(380), 'push', 0], [X(900), 'pull', 1]].forEach(([cx, lbl, k]) => {
    grp(fade(t, S('a1') + 0.1 + 0.25 * k, 0.4), () => {
      line(cx - 245, fy, cx + 245, fy, C.line, 3);
      const bx = cx - 70 + slide(t - t0), pa = smooth(t, cue('a1', k) - 0.15, 0.5);
      if (k === 0) arrowP(bx - w / 2 - 146, my, bx - w / 2 - 6, my, pa, COL_F, 6);
      else { grp(pa, () => line(bx + w / 2, my, bx + w / 2 + 150, my, C.ink2, 2)); arrowP(bx + w / 2 + 6, my, bx + w / 2 + 150, my, pa, COL_F, 6); }
      crate(bx, fy, w, h);
      grp(fade(t, cue('a1', k) - 0.1, 0.4), () => text(T(lbl), cx, fy + 42, COL_F, F.UI(30, 700)));
      const v = t > t0 ? 110 * (t - t0) : 0;
      if (v > 4) { arrow(bx - 34, fy - h - 26, bx - 34 + Math.min(140, v * 0.9), fy - h - 26, COL_V, 4); vlabel('v', bx - 56, fy - h - 26, COL_V, 26); }
    });
  });
}
function forceArrow(t) {
  const a2 = S('a2'), x1 = X(210), y1 = 450, x2 = X(600), y2 = 270, p = smooth(t, a2 + 0.1, 0.7);
  arrowP(x1, y1, x2, y2, p, COL_F, 6);
  const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
  let nx = uy, ny = -ux; if (ny > 0) { nx = -nx; ny = -ny; }                    // the normal that points up
  const off = 34, pd = smooth(t, a2 + 0.6, 0.7);                                // the dimension below the arrow, its label further below
  dim(x1 - nx * off, y1 - ny * off, x2 - nx * off, y2 - ny * off, pd, T('size = length'), (x1 + x2) / 2 - nx * (off + 44), (y1 + y2) / 2 - ny * (off + 44), 'center', F.UI(24, 700), C.text);
  grp(fade(t, a2 + 1.3, 0.4), () => {
    const q = smooth(t, a2 + 1.3, 0.8);
    line(x2 + ux * 16, y2 + uy * 16, x2 + ux * (16 + 120 * q), y2 + uy * (16 + 120 * q), COL_F, 2, [6, 7]);
    text(T('direction'), x2 + ux * 70 + nx * 38, y2 + uy * 70 + ny * 38, COL_F, F.UI(24, 700));
  });
  grp(fade(t, cue('a2', 0) - 0.2, 0.4), () => {
    const mx = (x1 + x2) / 2 + nx * 40, my = (y1 + y2) / 2 + ny * 40;
    vlabel('F', mx, my, COL_F, 34);
    chip(T('a vector'), mx + nx * 48, my + ny * 48, COL_F, 'center');
  });
  const rx = X(980);
  grp(fade(t, cue('a2', 1) - 0.2, 0.4), () => {
    text(T('unit of force'), rx, 150, C.muted, F.UI(22, 600));
    text('N', rx, 222, C.text, F.DISP(110));
    text(T('newton'), rx, 294, C.ink2, F.UI(26, 700));
  });
  grp(fade(t, cue('a2', 2) - 0.3, 0.4), () => {
    const hy = 470, ax = rx + 20;
    hand(rx - 34, hy, 1.6);
    ctx.save(); ctx.translate(ax, hy - 24); ctx.scale(1.75, 1.75); appleIcon(0, 0); ctx.restore();
    arrowP(ax, hy - 22, ax, hy + 44, smooth(t, cue('a2', 2) + 0.15, 0.4), COL_F, 4.5);
    grp(fade(t, cue('a2', 2) + 0.4, 0.3), () => text('≈ 1 N', ax + 16, hy + 58, COL_F, F.SN(28), 'left'));
    text(T('a small apple'), rx - 30, hy + 94, C.ink2, F.UI(22, 700));
  });
}
const BX = () => X(400), BY = 330, LF = 156;
function thetaAt(t) {                      // the angle between the two forces: 60° in a3, then 0°, 90°, 180° as their sums are named
  const c0 = cue('a4', 0), c1 = cue('a4', 1), c2 = cue('a4', 2);
  let th = mixN(60 * D2R, 0, seg(t, c0 - 0.7, c0 - 0.05));
  th = mixN(th, 90 * D2R, seg(t, Math.max(c0, c1 - 0.5), c1 - 0.02));
  return mixN(th, 180 * D2R, seg(t, c2 - 0.7, c2 - 0.02));
}
function probeForces(t) {
  const bx = BX(), by = BY, th = thetaAt(t), h = th / 2;
  const d1 = [Math.cos(h), -Math.sin(h)], d2 = [Math.cos(h), Math.sin(h)], n1 = [d1[1], -d1[0]], n2 = [-d2[1], d2[0]];
  const off = 7 * (1 - clamp(th / (30 * D2R)));                                   // two parallel arrows stay apart
  const s1 = [bx + n1[0] * off, by + n1[1] * off], s2 = [bx + n2[0] * off, by + n2[1] * off];
  const H1 = [s1[0] + d1[0] * LF, s1[1] + d1[1] * LF], H2 = [s2[0] + d2[0] * LF, s2[1] + d2[1] * LF];
  saticon(bx, by, 2.0, 0, C.text);
  // tail to head, and the net force
  const ts = cue('a3', 1) - 0.2, netL = 2 * LF * Math.cos(h);
  grp(fade(t, ts, 0.3), () => arrowP(H1[0], H1[1], H1[0] + d2[0] * LF, H1[1] + d2[1] * LF, smooth(t, ts, 0.7), hx(COL_F, '88'), 3, [8, 6]));
  grp(fade(t, ts + 0.5, 0.3), () => arrowP(bx, by, bx + netL, by, smooth(t, ts + 0.5, 0.6), COL_NET, 7));
  arrowP(s1[0], s1[1], H1[0], H1[1], smooth(t, cue('a3', 0) - 0.1, 0.6), COL_F, 4.5);
  arrowP(s2[0], s2[1], H2[0], H2[1], smooth(t, cue('a3', 0) + 0.25, 0.6), COL_F, 4.5);
  // labels: F1 and F2 in a3, 40 N from a4
  const k = fade(t, S('a4') - 0.2, 0.4), m = (s, d, n, o) => [s[0] + d[0] * LF * 0.55 + n[0] * o, s[1] + d[1] * LF * 0.55 + n[1] * o];
  grp(fade(t, cue('a3', 0) + 0.4, 0.4) * (1 - k), () => { const p1 = m(s1, d1, n1, 26), p2 = m(s2, d2, n2, 26); vlabel('F₁', p1[0], p1[1], COL_F, 28); vlabel('F₂', p2[0], p2[1], COL_F, 28); });
  grp(k, () => { const p1 = m(s1, d1, n1, 34), p2 = m(s2, d2, n2, 34); pad('40 N', p1[0], p1[1], F.SN(22), COL_F); pad('40 N', p2[0], p2[1], F.SN(22), COL_F); });
  grp(fade(t, ts + 0.8, 0.3) * fadeOut(t, S('a4') - 0.2, 0.3), () => text(T('net force'), bx + netL / 2 + 30, by + 30, COL_NET, F.UI(22, 700)));
  // the angle between them
  grp(fade(t, S('a4'), 0.4) * clamp(th / (8 * D2R)), () => {
    angleArc(bx, by, 52, Math.PI / 2 - h, Math.PI / 2 + h, C.ink2);
    const L = polar(bx, by, 84, Math.PI / 2 - h / 2);
    text(Math.round(th / D2R) + '°', L[0], L[1] - 4, C.ink2, F.SN(20));
  });
  // how much: 80 cos(θ/2)
  const rx = X(1010);
  grp(fade(t, S('a4') - 0.1, 0.4), () => readout(T('net force'), Math.round(80 * Math.cos(h)) + ' N', rx, 300, COL_NET, 250));
  grp(fade(t, S('a5') + 0.1, 0.4), () => formulaCard(['F', '_1', '+', 'F', '_2', '=', '0'], rx, 450, 38, C.text));
  grp(fade(t, cue('a5', 0) - 0.1, 0.4), () => chip(T('balanced'), rx, 540, C.ok, 'center'));
}
function sceneA(t) {
  grp(fadeOut(t, S('a3') - 0.2, 0.45), () => kicker(T('FORCE'), 640, 110, COL_F));
  grp(fadeOut(t, S('a2') - 0.1, 0.45), () => pushPull(t));
  grp(window01(t, S('a2'), S('a3') + 0.1, 0.4, 0.45), () => forceArrow(t));
  grp(fade(t, S('a3'), 0.4), () => probeForces(t));
}

/* ------------------------------------------------------------------ scene B: inertia */
const LANES = [['rough', 420, 238], ['smooth', 190, 332], ['ice', 110, 426], ['no friction', 0, 520]];   // label, deceleration (px/s²), surface y
const V0 = 430, LX0 = 300, LX1 = 1240;
function laneT0(i) { return [cue('b1', 0) + 0.2, S('b2') + 0.3, cue('b2', 0) + 0.4, cue('b3', 0)][i]; }
function puckState(i, t) {
  const a = LANES[i][1], tt = t - laneT0(i);
  if (tt <= 0) return { d: 0, v: 0, on: false, stopped: false };
  if (!a) return { d: V0 * tt, v: V0, on: true, stopped: false };
  const ts = V0 / a, u = Math.min(tt, ts);
  return { d: V0 * u - 0.5 * a * u * u, v: V0 - a * u, on: true, stopped: tt >= ts, ts: ts };
}
function laneSurface(i, x0, x1, y) {
  ctx.save(); rrect(x0, y, x1 - x0, 14, 5); ctx.fillStyle = [hx(C.b, '30'), hx(C.ink2, '22'), hx(C.ice, '38'), hx(C.ink2, '0c')][i]; ctx.fill(); ctx.restore();
  line(x0, y, x1, y, [hx(C.b, 'aa'), C.ink2, C.ice, hx(C.ink2, '88')][i], 2, i === 3 ? [8, 8] : null);
  const r = prng(5 + i);
  if (i === 0) for (let k = 0; k < 110; k++) dot(x0 + r() * (x1 - x0), y + 3 + r() * 9, 1.3, hx(C.b, '99'));
  if (i === 1) for (let k = 0; k < 34; k++) dot(x0 + r() * (x1 - x0), y + 3 + r() * 9, 1.1, hx(C.ink2, '77'));
  if (i === 2) for (let k = 0; k < 16; k++) { const xx = x0 + r() * (x1 - x0 - 20); line(xx, y + 5, xx + 16, y + 5, hx(C.text, '66'), 1.4); }
}
function lanes(t) {
  const sg = SG();
  LANES.forEach(([lbl, a, y], i) => {
    const t0 = laneT0(i);
    grp(fade(t, i === 0 ? S('b1') + 0.3 : t0 - 0.9, 0.4), () => {
      const xa = X(LX0 - 40), xb = X(LX1);
      laneSurface(i, Math.min(xa, xb), Math.max(xa, xb), y);
      text(T(lbl), X(LX0 - 62), y - 12, i === 3 ? C.text : C.ink2, F.UI(22, 700), AL('right'));
      const st = puckState(i, t), px = X(LX0) + sg * st.d;
      grp(window01(t, t0 - 0.3, t0 + 0.25, 0.1, 0.15), () => arrow(X(LX0) - sg * 96, y - 8, X(LX0) - sg * 30, y - 8, COL_F, 4));   // the same push
      if (st.on && !st.stopped) {
        arrow(px, y - 40, px + sg * st.v * 0.16, y - 40, COL_V, 3.5);
        if (a) arrow(px - sg * 26, y - 7, px - sg * (26 + a * 0.12), y - 7, COL_F, 3.5);
      }
      if (a) grp(fade(t, cue('b3', 2) + 0.15 * i, 0.4), () => {            // where friction acted, all along the way
        const stopD = V0 * V0 / (2 * a);
        for (let d = 46; d < stopD - 24; d += 72) arrow(X(LX0) + sg * d, y - 7, X(LX0) + sg * (d - a * 0.12), y - 7, hx(COL_F, 'bb'), 3);
      });
      puck(px, y);
      if (i === 0 && st.stopped) grp(fade(t, t0 + st.ts + 0.1, 0.3), () => chip(T('it stops'), px + sg * 40, y - 38, C.ink2, HE ? 'right' : 'left'));
      if (i === 3) grp(fade(t, t0 + 1.9, 0.4), () => chip(T('never slows down'), X(1130), y - 40, COL_V, 'center'));
    });
  });
  grp(window01(t, S('b1') + 0.1, cue('b3', 1) - 0.2, 0.4, 0.4), () => text(T('net force = 0?'), 640, 132, C.text, F.UI(34, 700)));
  grp(fade(t, cue('b3', 1) - 0.1, 0.4), () => kicker(T('GALILEO'), 640, 98, C.star));
  grp(fade(t, cue('b3', 2) - 0.2, 0.4), () => text(T('What stops it is a force: friction'), 640, 142, C.text, F.UI(30, 700)));
}
function inertia(t) {
  const b4 = S('b4'), sg = SG();
  kicker(T("NEWTON'S FIRST LAW"), 640, 126, C.star);
  grp(fade(t, cue('b4', 0) - 0.4, 0.5), () => text(T('The law of inertia'), 640, 196, C.text, F.DISP(84)));
  grp(fadeOut(t, S('b5') - 0.1, 0.4), () => {                           // equal steps in equal times, in a straight line
    const y = 390, t0 = b4 + 0.7, v = 130, x0 = X(150), tt = t - t0, step = 0.7;
    line(X(100), y, X(1180), y, C.line, 2);
    if (tt > 0) {
      for (let k = 1; k * step < tt; k++) {
        const xk = x0 + sg * v * k * step; if (Math.abs(xk - x0) > 1000) break;
        grp(0.38, () => { puck(xk, y); arrow(xk, y - 34, xk + sg * 64, y - 34, COL_V, 2.5); });
      }
      const d = v * tt, px = x0 + sg * d;
      grp(1 - clamp((d - 960) / 60), () => { arrow(px, y - 40, px + sg * 64, y - 40, COL_V, 4); puck(px, y); });
    } else puck(x0, y);
    grp(fade(t, cue('b4', 1) - 0.2, 0.4), () => { chip(T('net force = 0'), X(440), 480, COL_NET, 'center'); chip(T('constant velocity'), X(840), 480, COL_V, 'center'); });
  });
  grp(fade(t, S('b5') + 0.1, 0.4), () => {                              // a force changes the motion; it doesn't keep it going
    const x = X(372), y1 = 340, y2 = 432, f = F.UI(36, 700), w = measure(T('A force to keep moving'), f);
    crossMark(X(330), y1, 1.4, C.flare); text(T('A force to keep moving'), x, y1 + 1, C.ink2, f, AL('left'));
    line(x, y1 + 2, x + sg * w, y1 + 2, hx(C.flare, 'cc'), 2.5);
    grp(fade(t, cue('b5', 0) - 0.3, 0.4), () => { checkMark(X(330), y2, 1.6, C.ok); text(T('A force to change the motion'), x, y2 + 1, C.text, f, AL('left')); });
  });
}
function voyagerScene(t) {
  const b6 = S('b6'), b7 = S('b7'), sx = X(118), sy = 330, ex = X(196), ey = 330, vx = X(990), vy = 214;
  sunGlow(sx, sy, 16); text(T('Sun'), sx, sy + 54, C.star, F.UI(20, 700));
  grp(fade(t, b6 + 0.2, 0.6), () => {                                   // its path, drifting outward
    ctx.save(); ctx.strokeStyle = hx(C.ink2, '99'); ctx.lineWidth = 2; ctx.setLineDash([3, 9]); ctx.lineDashOffset = -t * 18;
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.quadraticCurveTo(X(560), 390, vx - SG() * 22, vy); ctx.stroke(); ctx.restore();
  });
  dot(ex, ey, 6, C.a); text(T('Earth'), ex, ey - 24, C.a, F.UI(20, 700));
  voyager(vx, vy, 1.5, HE);                                             // the dish faces the Earth
  text(T('Voyager 1'), vx, vy + 74, C.text, F.UI(28, 700));
  grp(fade(t, b6 + 1.2, 0.4), () => chip(T('launched 1977'), X(250), 412, C.ink2, 'center'));
  grp(fade(t, cue('b6', 0) - 0.2, 0.4), () => chip(T('no engine push for over 40 years'), vx, vy + 124, COL_F, 'center'));
  grp(fade(t, cue('b6', 1) - 0.1, 0.4), () => {
    readout(T('speed'), T('≈ 17 km/s'), vx, vy + 232, COL_V, 250);
    text(T('≈ 61,000 km/h'), vx, vy + 304, C.ink2, F.UI(24, 700));
  });
  // one light-day away
  grp(fade(t, b7 + 0.1, 0.4), () => chip(T('November 2026'), 640, 110, C.star, 'center'));
  grp(fade(t, cue('b7', 0) - 0.3, 0.4), () => {
    const p = smooth(t, cue('b7', 0) - 0.3, 0.8), ax = vx - SG() * 34, ay = vy;
    dim(ex + SG() * 10, ey - 6, ax, ay + 4, p, null);
    const mx = (ex + ax) / 2, my = (ey + ay) / 2;
    grp(fade(t, cue('b7', 0) + 0.2, 0.4), () => text(T('1 light-day ≈ 26 billion km'), mx, my - 36, C.text, F.UI(24, 700)));
    const u = ((t - cue('b7', 0)) % 1.8) / 1.6;                          // a radio signal on its way home
    if (t > cue('b7', 0) && u < 1) { const q = [ax + (ex - ax) * u, ay + (ey - ay) * u], g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], 14); g.addColorStop(0, rgba(C.starHot, 0.95)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q[0], q[1], 14, 0, 2 * Math.PI); ctx.fill(); }
    grp(fade(t, cue('b7', 0) + 1.0, 0.4), () => text(T('a radio signal takes 24 hours'), 640, 528, C.ink2, F.UI(22, 600)));
  });
}
function sceneB(t) {
  grp(fadeOut(t, S('b4') - 0.1, 0.45), () => lanes(t));
  grp(window01(t, S('b4'), S('b6') + 0.1, 0.4, 0.45), () => inertia(t));
  grp(fade(t, S('b6'), 0.5), () => voyagerScene(t));
}

/* ------------------------------------------------------------------ scene C: the second law */
const ROWS = [{ F: 1, m: 1, a: 1, y: 300 }, { F: 2, m: 1, a: 2, y: 410 }, { F: 1, m: 2, a: 0.5, y: 520 }];
function lawRows(t) {
  const t0s = [S('c2') + 0.1, S('c2') + 0.5, cue('c2', 1) - 0.1], ta = [S('c2') + 0.5, cue('c2', 0) - 0.1, cue('c2', 1) + 0.8];
  const UF = 80, UA = 84, BS = 64, xL = 590;
  ROWS.forEach((r, i) => grp(fade(t, t0s[i], 0.4), () => {
    const bw = BS * r.m + (r.m - 1) * 6, y = r.y;
    arrowP(xL - UF * r.F - 8, y, xL - 8, y, smooth(t, t0s[i] + 0.1, 0.5), COL_F, 5);
    vlabel(r.F === 1 ? 'F' : '2F', xL - UF * r.F / 2 - 8, y - 28, COL_F, 28);
    for (let j = 0; j < r.m; j++) crate(xL + BS / 2 + j * (BS + 6), y + BS / 2, BS, BS, 'm');
    const ax = xL + bw + 26;
    arrowP(ax, y, ax + UA * r.a, y, smooth(t, ta[i], 0.5), COL_A, 5);
    grp(fade(t, ta[i] + 0.2, 0.3), () => vlabel(r.a === 1 ? 'a' : r.a === 2 ? '2a' : 'a/2', ax + UA * r.a / 2, y - 28, COL_A, 28));
  }));
}
function alongNet(t) {                     // the acceleration points along the net force: drawn under it, on the free side
  const bx = 500, by = 392, c3 = S('c3'), dir = (deg) => [Math.cos(deg * D2R), -Math.sin(deg * D2R)];
  const v1 = dir(50).map((c) => c * 150), v2 = dir(-20).map((c) => c * 185);
  const H1 = [bx + v1[0], by + v1[1]], H2 = [bx + v2[0], by + v2[1]], N = [H1[0] + v2[0], H1[1] + v2[1]];
  saticon(bx, by, 2.0, 0, C.text);
  grp(fade(t, c3 + 0.5, 0.3), () => arrowP(H1[0], H1[1], N[0], N[1], smooth(t, c3 + 0.5, 0.6), hx(COL_F, '88'), 3, [8, 6]));
  grp(fade(t, c3 + 0.9, 0.3), () => arrowP(bx, by, N[0], N[1], smooth(t, c3 + 0.9, 0.6), COL_NET, 7));
  arrowP(bx, by, H1[0], H1[1], smooth(t, c3 + 0.05, 0.5), COL_F, 4.5);
  arrowP(bx, by, H2[0], H2[1], smooth(t, c3 + 0.2, 0.5), COL_F, 4.5);
  grp(fade(t, c3 + 1.2, 0.3), () => text(T('net force'), N[0] + 18, N[1] - 4, COL_NET, F.UI(22, 700), 'left'));
  const nl = Math.hypot(N[0] - bx, N[1] - by), u = [(N[0] - bx) / nl, (N[1] - by) / nl], n = [-u[1], u[0]];   // n: the lower side
  const t0 = cue('c3', 0) - 0.2, o = 34, A0 = [bx + n[0] * o + u[0] * 96, by + n[1] * o + u[1] * 96], A1 = [A0[0] + u[0] * 170, A0[1] + u[1] * 170];
  grp(fade(t, t0, 0.3), () => {
    line(bx + u[0] * 96, by + u[1] * 96, A0[0], A0[1], hx(COL_A, '66'), 1.5, [4, 5]);
    arrowP(A0[0], A0[1], A1[0], A1[1], smooth(t, t0, 0.6), COL_A, 5);
    vlabel('a', A1[0] + u[0] * 22 + n[0] * 4, A1[1] + u[1] * 22 + n[1] * 4, COL_A, 30);
  });
  grp(fade(t, t0 + 0.6, 0.4), () => chip(T('same direction'), A1[0] + 30, A1[1] + 40, COL_A, 'left'));
}
function dawnScene(t) {
  const dx = X(400), dy = 330, c4 = S('c4'), c5 = S('c5'), rx = X(1000);
  dawnProbe(dx, dy, 1.0, t);
  grp(fade(t, c4 + 0.3, 0.4), () => {
    arrowP(dx + 22, dy, dx + 128, dy, smooth(t, c4 + 0.3, 0.5), COL_F, 5);
    vlabel('F', dx + 76, dy - 28, COL_F, 28);
    text(T('ion engine'), dx - 110, dy + 44, C.ice, F.UI(20, 700));
  });
  text('Dawn', dx, dy + 162, C.text, F.UI(28, 700));
  grp(fadeOut(t, c5 - 0.1, 0.4), () => {
    grp(fade(t, cue('c4', 0) - 0.2, 0.4), () => readout(T('thrust'), '0.091 N', rx, 200, COL_F, 250));
    grp(fade(t, cue('c4', 1) - 0.3, 0.4), () => {
      const hy = 430; hand(rx - 34, hy, 1.6); paperSheet(rx + 18, hy, 1.5);
      text(T('≈ a sheet of paper on your hand'), rx - 14, hy + 84, C.ink2, F.UI(22, 700));
    });
  });
  grp(fade(t, c5 + 0.3, 0.4), () => readout(T('mass'), T('over 1 t'), rx, 168, C.text, 300));
  grp(fade(t, cue('c5', 0) - 0.4, 0.4), () => {
    readout(T('from 0 to 100 km/h'), T('more than 4 days'), rx, 300, COL_V, 300);
    const fx = X(400), fy = 552, items = ['a', '=', ['/', ['F'], ['m']]], w = mRow(items, 30).w;
    formula(items, fx - 90, fy, 30, C.text, 'center');                    // mathematics reads left to right, also in Hebrew
    text('≈ 0.000075 m/s²', fx - 90 + w / 2 + 16, fy, C.ink2, F.SN(24), 'left');
  });
  grp(fade(t, cue('c5', 1) - 0.3, 0.4), () => readout(T('thrust time'), T('almost 6 years'), rx, 432, COL_F, 300));
}
function sceneC(t) {
  const k = smooth(t, S('c2') - 0.3, 0.7);
  grp(fadeOut(t, S('c4') - 0.1, 0.45), () => {
    kicker(T("NEWTON'S SECOND LAW"), 640, 104, C.star);
    grp(window01(t, S('c1') + 0.4, cue('c1', 0) - 0.8, 0.4, 0.4), () => text(T('How much does the motion change?'), 640, 276, C.ink2, F.UI(34, 700)));
    grp(fade(t, cue('c1', 0) - 0.8, 0.5), () => formulaCard(['F', '=', 'm', 'a'], 640, mixN(276, 184, k), mixN(88, 50, k), C.text));
    grp(fade(t, cue('c1', 0) + 0.8, 0.4) * fadeOut(t, S('c2') - 0.3, 0.3), () => text(T('net force = mass × acceleration'), 640, 400, C.ink2, F.UI(30, 700)));
    grp(window01(t, S('c2'), S('c3') + 0.1, 0.3, 0.4), () => lawRows(t));
    grp(fade(t, S('c3'), 0.4), () => alongNet(t));
  });
  grp(fade(t, S('c4'), 0.5), () => dawnScene(t));
}

/* ------------------------------------------------------------------ scene D: the third law */
const AST = [520, 380], AS = 1.25;
function pushApart(t) {
  const t0 = S('d2') + 0.2, tt = Math.max(0, t - t0);
  const ax = AST[0] - 12 * tt, bx = AST[0] + 48 * AS + 36 + 64 * tt, by = AST[1] - 12;
  grp(pop(t, cue('d1', 0) - 0.3, 0.5).a, () => {
    astronaut(ax, AST[1], AS, -0.02 * tt, true);
    toolBag(bx, by, 1.0);
  });
  // the pair: on the bag, on the astronaut (only while they touch)
  grp(fadeOut(t, t0, 0.3), () => {
    const L = 120;
    grp(fade(t, cue('d1', 1) - 0.1, 0.3), () => { arrowP(bx, by, bx + L, by, smooth(t, cue('d1', 1) - 0.1, 0.5), COL_P, 5); text(T('on the bag'), bx + 60, by + 46, COL_P, F.UI(22, 700)); });
    grp(fade(t, cue('d1', 2) - 0.1, 0.3), () => { arrowP(ax, AST[1] + 4, ax - L, AST[1] + 4, smooth(t, cue('d1', 2) - 0.1, 0.5), COL_P, 5); text(T('on the astronaut'), ax - 128, AST[1] + 46, COL_P, F.UI(22, 700)); });
    grp(fade(t, cue('d1', 2) + 0.7, 0.4), () => chip(T('equal and opposite'), 560, 520, COL_P, 'center'));
  });
  // and what each one does with it
  grp(fade(t, t0 + 0.3, 0.4), () => {
    arrow(bx + 40, by, bx + 160, by, COL_V, 4); arrow(ax - 34, AST[1] + 4, ax - 58, AST[1] + 4, COL_V, 4);
    grp(fade(t, cue('d2', 0) - 0.1, 0.4), () => text(T('light: fast'), bx, by - 62, C.text, F.UI(24, 700)));
    grp(fade(t, cue('d2', 1) - 0.1, 0.4), () => text(T('heavy: slow'), ax, AST[1] - 104, C.text, F.UI(24, 700)));
  });
}
function twoBodies(t) {
  const y0 = 186, h = 290, d3 = S('d3');
  [[400, 'on the astronaut', -1], [880, 'on the bag', 1]].forEach(([cx, lbl, sg], i) => {
    grp(fade(t, d3 + 0.15 * i, 0.4), () => {
      card(cx - 200, y0, 400, h, null, 'cc');
      text(T(lbl), cx, y0 + 38, COL_P, F.UI(24, 700));
      if (i === 0) astronaut(cx + 50, y0 + 176, 0.95, 0, true); else toolBag(cx - 50, y0 + 170, 1.15);
      const sx = i === 0 ? cx + 50 : cx - 50;
      arrowP(sx, y0 + 172, sx + sg * 130, y0 + 172, smooth(t, d3 + 0.3 + 0.15 * i, 0.5), COL_P, 5);
      rrectDraw(cx - 200, y0, 400, h, 16, smooth(t, cue('d3', 0) - 0.2 + 0.2 * i, 0.8), COL_P, 2.5);
    });
  });
  grp(fade(t, cue('d3', 0) - 0.1, 0.4), () => text(T('two different bodies'), 640, 526, C.text, F.UI(30, 700)));
}
function rocketScene(t) {
  const rx = X(470), ny = 430, side = HE ? 1 : -1, ax = rx + side * 62;
  exhaust(rx, ny + 2, t, 1);
  rocket(rx, ny, 0.9);
  grp(fade(t, cue('d4', 0) - 0.1, 0.3), () => {
    arrowP(ax, ny + 12, ax, ny + 112, smooth(t, cue('d4', 0) - 0.1, 0.5), COL_P, 5);
    text(T('rocket pushes gas'), ax + side * 18, ny + 62, COL_P, F.UI(22, 700), HE ? 'left' : 'right');
  });
  grp(fade(t, cue('d4', 1) - 0.1, 0.3), () => {
    arrowP(ax, ny - 12, ax, ny - 112, smooth(t, cue('d4', 1) - 0.1, 0.5), COL_P, 5);
    text(T('gas pushes rocket'), ax + side * 18, ny - 62, COL_P, F.UI(22, 700), HE ? 'left' : 'right');
  });
  grp(fade(t, cue('d4', 2) - 0.1, 0.4), () => chip(T('works in a vacuum'), rx, 120, C.text, 'center'));
  const cx = X(960);
  grp(fade(t, S('d5') + 0.1, 0.4), () => kicker(T('FALCON 9 · FIRST STAGE'), cx, 172, C.star));
  grp(fade(t, cue('d5', 0) - 0.3, 0.4), () => readout(T('gas thrown out every second'), T('over 2.5 t'), cx, 270, C.flare, 330));
  grp(fade(t, cue('d5', 1) - 0.2, 0.4), () => readout(T('thrust'), '≈ 7,600,000 N', cx, 400, COL_P, 330));
}
function sceneD(t) {
  grp(fadeOut(t, S('d3') - 0.1, 0.45), () => {
    kicker(T("NEWTON'S THIRD LAW"), 640, 112, C.star);
    grp(fade(t, S('d1') + 1.0, 0.5), () => text(T('forces come in pairs'), 640, 160, C.text, F.UI(30, 700)));
    pushApart(t);
  });
  grp(window01(t, S('d3') - 0.1, S('d4') + 0.1, 0.4, 0.45), () => twoBodies(t));
  grp(fade(t, S('d4'), 0.5), () => rocketScene(t));
}

/* ------------------------------------------------------------------ scene E: mass and weight, three things, next */
function massWeight(t) {
  const gy = 500, e1 = S('e1');
  kicker(T('MASS AND WEIGHT'), 640, 100, C.star);
  [[X(400), 'Earth', false, '785 N', 785, 'g = 9.81 m/s²', cue('e2', 1) + 1.1], [X(880), 'Moon', true, '130 N', 130, 'g = 1.62 m/s²', cue('e2', 2) - 1.1]].forEach(([cx, lbl, moon, wv, wn, gs, tw], i) => {
    grp(fade(t, e1 + 0.3 + 0.2 * i, 0.5), () => {
      groundPatch(cx, gy, 320, moon);
      text(T(lbl), cx, 272, moon ? C.ink2 : C.c, F.UI(26, 700));
      astronaut(cx, gy - 64, 1.15, 0, false);
      grp(fade(t, cue('e2', 0) - 0.2, 0.4), () => text(gs, cx, gy + 50, C.muted, F.UI(20, 600)));
      grp(fade(t, cue('e1', 0) - 0.2, 0.4), () => chip('m = 80 kg', cx, 326, C.text, 'center'));
      grp(fade(t, tw, 0.3), () => {
        const L = wn * 0.115, p = smooth(t, tw, 0.5);
        arrowP(cx, gy - 64, cx, gy - 64 + L, p, COL_F, 5);
        grp(fade(t, tw + 0.3, 0.3), () => chip(wv, cx + 100, gy - 50, COL_F, 'center'));
      });
    });
  });
  grp(fade(t, cue('e1', 1) - 0.2, 0.4), () => { text('=', 640, 326, C.text, F.UI(34, 700)); chip(T('same everywhere'), 640, 380, C.text, 'center'); });
  grp(fade(t, cue('e2', 0) - 0.3, 0.4), () => formulaCard(['W', '=', 'm', 'g'], 640, 184, 48, C.text));
}
function sceneE(t) {
  grp(fadeOut(t, S('e3') - 0.1, 0.45), () => massWeight(t));
  const sg = SG(), items = [
    (x, y) => {
      itemText("Zero net force: velocity doesn't change", x, y - 18, C.text, 30);
      itemText('A body responds only to the net force', x, y + 26, C.ink2, 24);
      const ix = X(1090); for (let k = 0; k < 3; k++) arrow(ix - sg * (60 - k * 44), y, ix - sg * (24 - k * 44), y, COL_V, 3);
    },
    (x, y) => {
      const f = ['F', '=', 'm', 'a'], w = mRow(f, 40).w;
      formula(f, x, y, 40, C.text, HE ? 'right' : 'left');
      itemText('acceleration along the net force', x + sg * (w + 34), y, C.ink2, 26);
    },
    (x, y) => {
      itemText('Forces come in pairs, on two bodies', x, y - 18, C.text, 30);
      itemText('Mass stays the same, weight changes', x, y + 26, C.ink2, 24);
      const ix = X(1100); arrow(ix - 6, y, ix - 56, y, COL_P, 3.5); arrow(ix + 6, y, ix + 56, y, COL_P, 3.5);
    }
  ];
  takeaways(t, S('e3'), S('e7') + 0.2, items, [S('e4'), S('e5'), S('e6')]);
  // the question that leads to topic 3
  grp(fade(t, S('e7') + 0.2, 0.6), () => {
    const cx = 640, cy = 290, r = 88, R = 160, th = 2 * Math.PI * (t - S('e7')) / 9, P = polar(cx, cy, R, th);
    circle(cx, cy, R, hx(C.ink2, '55'), 1.5, [4, 7]); earth(cx, cy, r);
    const u = [(cx - P[0]) / R, (cy - P[1]) / R], v = [Math.cos(th), Math.sin(th)], n = [-u[1], u[0]];
    arrow(P[0], P[1], P[0] + v[0] * 84, P[1] + v[1] * 84, COL_V, 4);
    grp(fade(t, S('e7') + 0.8, 0.4), () => arrow(P[0] - n[0] * 9, P[1] - n[1] * 9, P[0] - n[0] * 9 + u[0] * 56, P[1] - n[1] * 9 + u[1] * 56, COL_A, 4));
    grp(fade(t, cue('e7', 0) - 2.3, 0.4), () => arrow(P[0] + n[0] * 9, P[1] + n[1] * 9, P[0] + n[0] * 9 + u[0] * 70, P[1] + n[1] * 9 + u[1] * 70, COL_NET, 4.5));
    sat(P[0], P[1], 1);
    grp(fade(t, cue('e7', 0) - 0.1, 0.4), () => chip(T('nothing touches it'), 640, 92, C.text, 'center'));
    grp(fade(t, cue('e7', 1) - 0.1, 0.4), () => text('?', P[0] + u[0] * 36 - v[0] * 44, P[1] + u[1] * 36 - v[1] * 44, C.star, F.DISP(60)));
    nextUp(t, cue('e7', 2), 'NEXT TOPIC', 'Gravity and free fall', 500);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    TAGS.push([S('b6'), S('T2'), ['not to scale']]);
    TAGS.push([S('e7') + 0.3, DUR, ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) topicTitle(t, 0.3, S('a1') - 0.1, 'CHAPTER 1 · TOPIC 2 · SUMMARY', "Forces and Newton's laws", 'What makes motion change?');
    if (t >= S('a1') - 0.3 && t < S('T1') + 0.6) grp(fade(t, S('a1') - 0.3, 0.4) * fadeOut(t, S('T1'), 0.5), () => sceneA(t));
    if (t >= S('T1') + 0.2 && t < S('T2') + 0.6) grp(fade(t, S('T1') + 0.2, 0.5) * fadeOut(t, S('T2'), 0.5), () => sceneB(t));
    if (t >= S('T2') + 0.2 && t < S('T3') + 0.6) grp(fade(t, S('T2') + 0.2, 0.5) * fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t >= S('T3') + 0.2 && t < S('T4') + 0.6) grp(fade(t, S('T3') + 0.2, 0.5) * fadeOut(t, S('T4'), 0.5), () => sceneD(t));
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => sceneE(t));
  }
});
window.VIDEO = VIDEO;
