/* Apollo chapter 1 summary video, "From the first arrow to the orbit" (2026-12-08): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch01_summary_script.py.
   Timeline: courses/apollo/chapters/01-orbital-mechanics/videos/summary/timeline.<lang>.json. Loaded after core.js and ch01_kit.js.
   Scenes: S title (the first arrow curls into an orbit, which grows into the diagram of scenes A to D) · A the chapter's
   question and its answer: it does fall, and keeps missing; the four steps (they shrink into a bar that follows the steps)
   · B step 1, vectors: a size and a direction; the speed stays while the direction turns; a change in velocity is an
   acceleration, toward the Earth · C step 2, Newton's laws: F = m a; without a force, a straight line; something pulls toward
   the centre · D step 3, gravity: 88 % of its strength at 420 km; Newton's cannon: 4.9 m of fall in the first second against
   4.9 m of curve over 7.9 km, a fall that keeps missing · E step 4, how fast: needs = gives, v = √(GM/r) and T = 2πr/v
   (7.66 km/s, 92.8 min); higher is slower (to scale); the geostationary orbit; the mass is not in it · F two common mistakes
   · G what we assumed, and where the course drops it (chapters 2 and 5); your turn.
   Numbers follow the chapter: R = 6,371 km, GM = 398,600.4418 km³/s²; the station at 420 km (7.66 km/s, 92.8 min, 88 % of g,
   about 420 t); 35,786 km (r = 42,164 km): 23 h 56 min at 3.07 km/s; 4.9 m of fall in 1 s, 4.9 m of curve over 7.9 km. */
'use strict';
const MYTH_1 = '“Astronauts float because there’s no gravity”', FIX_1 = 'They float because they fall together with the station';
const MYTH_2 = '“A satellite needs an engine to keep moving”';
Object.assign(DICT, {
  'CHAPTER 1 · SUMMARY': 'פרק 1 · סיכום', 'From the first arrow to the orbit': 'מהחץ הראשון ועד המסלול',
  "THE CHAPTER'S QUESTION": 'השאלה של הפרק', "Why doesn't the space station fall?": 'למה תחנת החלל לא נופלת?',
  'It does fall': 'היא כן נופלת', 'all the time': 'כל הזמן', 'and keeps missing the Earth': 'ומחטיאה את כדור הארץ',
  'Vectors and motion': 'וקטורים ותנועה', "Forces and Newton's laws": 'כוחות וחוקי ניוטון', 'Gravity and free fall': 'כבידה ונפילה חופשית',
  'Circular motion': 'תנועה מעגלית', 'Vectors': 'וקטורים', "Newton's laws": 'חוקי ניוטון', 'Gravity': 'כבידה',
  'size': 'גודל', 'direction': 'כיוון', 'speed: constant': 'גודל המהירות: קבוע', 'direction: keeps turning': 'הכיוון: מסתובב כל הזמן',
  'a change in velocity': 'שינוי במהירות', 'that is acceleration': 'זו תאוצה', 'all the time, toward the Earth': 'כל הזמן, לעבר כדור הארץ',
  'acceleration needs a force': 'תאוצה דורשת כוח', 'without a force: a straight line': 'בלי כוח: קו ישר',
  'so something must pull it': 'אז משהו חייב למשוך אותה', 'toward the center, all the time': 'אל המרכז, כל הזמן',
  'That force is gravity': 'הכוח הזה הוא הכבידה', 'gravity': 'כבידה', 'on the ground': 'על הקרקע', 'at 420 km': 'בגובה 420 ק״מ',
  "Newton's cannon": 'התותח של ניוטון', 'mountain not to scale': 'ההר לא בקנה מידה', '1 second': 'שנייה אחת',
  '4.9 m': '4.9 מ׳', '7.9 km': '7.9 ק״מ', 'falls 4.9 m in the first second': 'נופל 4.9 מ׳ בשנייה הראשונה',
  'the ground curves away 4.9 m over 7.9 km': 'הקרקע מתעקלת 4.9 מ׳ לאורך 7.9 ק״מ', 'ORBIT': 'מסלול', 'a fall that keeps missing': 'נפילה שמחטיאה',
  'the circle needs': 'המעגל דורש', 'gravity gives': 'הכבידה נותנת', 'orbital velocity': 'המהירות המסלולית',
  'period: the time of one lap': 'זמן המחזור: הזמן של הקפה אחת', '7.66 km/s': '7.66 ק״מ/ש׳', 'one lap': 'הקפה אחת', '92.8 min': '92.8 דק׳',
  'higher: weaker gravity': 'גבוה יותר: כבידה חלשה יותר', 'low orbit · 420 km': 'מסלול נמוך · 420 ק״מ', 'high orbit': 'מסלול גבוה',
  '· 35,786 km': '· 35,786 ק״מ', '3.07 km/s': '3.07 ק״מ/ש׳', 'one lap: 92.8 min': 'הקפה: 92.8 דק׳', 'one lap: 23 h 56 min': 'הקפה: 23 שע׳ 56 דק׳',
  'above the equator': 'מעל קו המשווה', '1 lap = 1 turn of the Earth': 'הקפה אחת = סיבוב אחד של כדור הארץ', 'same spot': 'אותה נקודה',
  "the satellite's mass isn't in it": 'המסה של הלוויין לא מופיעה בה', 'tiny satellite': 'לוויין זעיר',
  'space station · about 420 t': 'תחנת החלל · כ-420 טון', 'same height, same speed': 'אותו גובה, אותה מהירות',
  'TWO COMMON MISTAKES': 'שתי טעויות נפוצות', [MYTH_1]: '"אסטרונאוטים מרחפים כי אין כבידה"',
  [FIX_1]: 'הם מרחפים כי הם נופלים יחד עם התחנה', [MYTH_2]: '"לוויין צריך מנוע כדי להמשיך לנוע"',
  'almost no air up there to slow it': 'כמעט אין שם אוויר שיאט אותו', 'it simply keeps going': 'הוא פשוט ממשיך',
  'WHAT WE ASSUMED': 'מה הנחנו בדרך', 'a perfectly circular orbit': 'מסלול מעגלי מושלם', 'a perfectly uniform, round Earth': 'כדור ארץ עגול ואחיד לגמרי',
  'no force but its gravity': 'שום כוח מלבד הכבידה שלו', 'not exact': 'לא מדויק', 'chapter 2 · the ellipse': 'פרק 2 · האליפסה', 'chapter 5': 'פרק 5',
  'thin air': 'שאריות אטמוספרה', 'flattening': 'פחיסות', 'Moon': 'ירח', 'Sun': 'שמש', 'flattening exaggerated': 'הפחיסות מוגזמת',
  'YOUR TURN': 'תורכם', 'Explain it to a friend': 'הסבירו את זה לחבר', 'without a single formula': 'בלי אף נוסחה'
});
const COL_V = C.c, COL_A = C.d, COL_F = C.b;   // velocity, acceleration, force (as in the topic videos)
const SG = () => (HE ? -1 : 1);               // +1 when the reading order runs to the right
const LX = () => X(96), CXC = () => X(356);   // the text column of scenes A to E: reading-order start, centre
const MD = { x: 880, cy: 360, re: 110, ro: 180 };   // the diagram of scenes A to D and of e5 (not to scale); x before mirroring
const tgAt = (th) => [SG() * Math.cos(th), SG() * Math.sin(th)];   // direction of motion on a circle at the polar angle th
function colText(s, y, col, font, a) { grp(a === undefined ? 1 : a, () => text(T(s), LX(), y, col || C.text, font || F.UI(26, 600), AL('left'))); }

/* ------------------------------------------------------------------ title: the first arrow curls into an orbit */
const EMB = { cx: 640, y: 404, L: 380 }, ER = EMB.L / (2 * Math.PI);   // the arrow: centre, height, length (= the circle's length)
let T_CURL = 0, P_ST = 12;            // when the arrow closes into a circle (the satellite starts there, at the top); seconds per lap
function curlPts(k) {                 // the arrow bent to a fraction k of a full turn, drawn in reading order; centred on EMB when
  const sg = SG(), n = 120, kap = k * 2 * Math.PI / EMB.L, raw = [];   // straight, a circle centred 40 px lower when closed
  for (let i = 0; i <= n; i++) {
    const s = EMB.L * i / n;
    raw.push(kap < 1e-6 ? [sg * s, 0] : [sg * Math.sin(kap * s) / kap, (1 - Math.cos(kap * s)) / kap]);
  }
  let mx = 0, my = 0;
  for (let i = 0; i < n; i++) { mx += raw[i][0]; my += raw[i][1]; }
  mx /= n; my /= n;
  const yc = EMB.y + 40 * k;
  return raw.map((p) => [EMB.cx + p[0] - mx, yc + p[1] - my]);
}
function polyArrow(pts, p, col, w, ha) {   // a polyline drawn to the fraction p, with an arrowhead of alpha ha at its end
  if (p <= 0) return;
  const n = pts.length - 1, f = Math.min(p, 1) * n, m = Math.min(n - 1, Math.floor(f)), fr = f - m;
  const end = [mixN(pts[m][0], pts[m + 1][0], fr), mixN(pts[m][1], pts[m + 1][1], fr)];
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= m; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.lineTo(end[0], end[1]); ctx.stroke(); ctx.restore();
  if (ha <= 0) return;
  const b = pts[Math.max(0, m - 3)], dx = end[0] - b[0], dy = end[1] - b[1], d = Math.hypot(dx, dy);
  if (d < 0.5) return;
  const ux = dx / d, uy = dy / d, hs = 15, tip = [end[0] + ux * 6, end[1] + uy * 6];
  grp(ha, () => tri(tip, [tip[0] - ux * hs - uy * hs * 0.55, tip[1] - uy * hs + ux * hs * 0.55], [tip[0] - ux * hs + uy * hs * 0.55, tip[1] - uy * hs - ux * hs * 0.55], col));
}
function titleCard(t) {
  grp(fade(t, 0.3, 0.7) * fadeOut(t, S('a1') - 0.2, 0.5), () => {
    kicker(T('CHAPTER 1 · SUMMARY'), 640, 214, C.a);
    text(T('From the first arrow to the orbit'), 640, 300, C.text, F.DISP(HE ? 104 : 92));
  });
  if (t < T_CURL + 0.3) polyArrow(curlPts(smooth(t, T_CURL - 1.0, 1.0)), smooth(t, cue('s1', 0) - 0.3, 0.8), C.star, 3, fadeOut(t, T_CURL, 0.3));
}

/* ------------------------------------------------------------------ the diagram of scenes A to D: the Earth, the orbit, the station */
function orbitGeom(t) {               // the title's circle grows into the diagram in a1
  const u = smooth(t, S('a1') - 0.1, 1.3);
  return { cx: mixN(EMB.cx, X(MD.x), u), cy: mixN(EMB.y + 40, MD.cy, u), ro: mixN(ER, MD.ro, u), re: mixN(26, MD.re, u), u: u };
}
const stTheta = (t) => SG() * 2 * Math.PI * (t - T_CURL) / P_ST;
function fallConstruction(t, g) {     // a2: the straight line from the top of the orbit, and the fall below it
  const a = fade(t, cue('a2', 0) - 0.1, 0.4) * fadeOut(t, S('a3') + 0.2, 0.4);
  if (a <= 0) return;
  const sg = SG(), x0 = g.cx, y0 = g.cy - g.ro;
  grp(a, () => {
    partLine(x0, y0, x0 + sg * 250, y0, smooth(t, cue('a2', 0) - 0.1, 0.6), hx(C.text, '99'), 1.6, [6, 6]);
    [80, 130, 172].forEach((d, i) => {
      const drop = g.ro - Math.sqrt(g.ro * g.ro - d * d), q = smooth(t, cue('a2', 0) + 0.35 + i * 0.18, 0.4);
      if (q > 0) arrow(x0 + sg * d, y0, x0 + sg * d, y0 + drop * q, COL_F, 3);
    });
  });
}
function flyOff(t, g) {               // c1: without a force the station would go straight on, along the tangent
  const tw = cue('c1', 1);
  if (t < tw - 0.05 || t > S('c2') + 1.0) return;
  const th = stTheta(tw), P0 = polar(g.cx, g.cy, g.ro, th), d = tgAt(th), s = Math.max(0, t - tw) * 2 * Math.PI * g.ro / P_ST;
  grp(fade(t, tw - 0.05, 0.3) * fadeOut(t, S('c2') + 0.3, 0.5), () => {
    partLine(P0[0], P0[1], P0[0] + d[0] * 600, P0[1] + d[1] * 600, smooth(t, tw, 0.6), hx(C.d, 'bb'), 2, [6, 6]);
    const Q = [P0[0] + d[0] * s, P0[1] + d[1] * s];
    grp(0.55, () => { saticon(Q[0], Q[1], 1.1, th); dot(Q[0], Q[1], 4.5, C.text); arrow(Q[0] + d[0] * 16, Q[1] + d[1] * 16, Q[0] + d[0] * 100, Q[1] + d[1] * 100, COL_V, 4); });
  });
}
function mainOrbit(t) {
  const g = orbitGeom(t), sg = SG();
  grp(fade(t, T_CURL - 0.5, 0.45), () => earth(g.cx, g.cy, g.re));
  if (t < T_CURL) return;
  grp(1 - g.u, () => circle(g.cx, g.cy, g.ro, C.star, 3));
  grp(g.u, () => circle(g.cx, g.cy, g.ro, hx(C.ink2, '66'), 1.4, [4, 6]));
  const gp = smooth(t, cue('a2', 1) - 0.1, 1.2);                    // a2: the orbit traced in gold on "missing"
  if (gp > 0) grp(fadeOut(t, S('T1'), 0.6), () => {
    ctx.save(); ctx.strokeStyle = hx(C.star, 'dd'); ctx.lineWidth = 3; ctx.beginPath();
    ctx.arc(g.cx, g.cy, g.ro, -Math.PI / 2, -Math.PI / 2 + sg * 2 * Math.PI * gp, sg < 0); ctx.stroke(); ctx.restore();
  });
  fallConstruction(t, g);
  // inside the Earth: "?" (c2), then "gravity" (d1)
  const qOut = fadeOut(t, cue('d1', 0) - 0.15, 0.3);
  if (qOut > 0) popAt(pop(t, cue('c2', 0) - 0.1, 0.45), g.cx, g.cy, () => grp(qOut, () => text('?', g.cx, g.cy + 6, C.star, F.DISP(120))));
  grp(fade(t, cue('d1', 0) - 0.1, 0.4), () => text(T('gravity'), g.cx, g.cy + 2, COL_F, F.UI(34, 700)));
  const th = stTheta(t), P = polar(g.cx, g.cy, g.ro, th), tg = tgAt(th), inn = [(g.cx - P[0]) / g.ro, (g.cy - P[1]) / g.ro];
  // b2: earlier velocities, all as long as the present one
  grp(window01(t, S('b2') + 0.2, S('b3') + 0.2, 0.5, 0.4) * 0.4, () => {
    for (let k = 1; k <= 5; k++) {
      const a = th - sg * k * 0.75, Q = polar(g.cx, g.cy, g.ro, a), d = tgAt(a);
      dot(Q[0], Q[1], 3.5, C.ink2); arrow(Q[0] + d[0] * 12, Q[1] + d[1] * 12, Q[0] + d[0] * 100, Q[1] + d[1] * 100, COL_V, 3);
    }
  });
  flyOff(t, g);
  grp(g.u, () => saticon(P[0], P[1], 1.1, th)); sat(P[0], P[1], 1);
  grp(fade(t, cue('b1', 0) - 0.1, 0.4), () => {
    arrow(P[0] + tg[0] * 16, P[1] + tg[1] * 16, P[0] + tg[0] * 100, P[1] + tg[1] * 100, COL_V, 4);
    vlabel('v', P[0] + tg[0] * 122, P[1] + tg[1] * 122, COL_V, 28);
  });
  grp(fade(t, cue('b3', 1) - 0.15, 0.4) * fadeOut(t, cue('c2', 0) - 0.1, 0.4), () => {
    arrow(P[0] + inn[0] * 16, P[1] + inn[1] * 16, P[0] + inn[0] * 80, P[1] + inn[1] * 80, COL_A, 4);
    vlabel('a', P[0] + inn[0] * 56 - tg[0] * 26, P[1] + inn[1] * 56 - tg[1] * 26, COL_A, 28);
  });
  grp(fade(t, cue('c2', 0) - 0.1, 0.4), () => {
    arrow(P[0] + inn[0] * 16, P[1] + inn[1] * 16, P[0] + inn[0] * 90, P[1] + inn[1] * 90, COL_F, 5);
    vlabel('F', P[0] + inn[0] * 60 - tg[0] * 28, P[1] + inn[1] * 60 - tg[1] * 28, COL_F, 28);
  });
}

/* ------------------------------------------------------------------ scene A: the question, and its answer */
function sceneAText(t) {
  grp(fadeOut(t, S('a3') - 0.1, 0.35), () => {
    grp(fade(t, S('a1') + 0.4, 0.4), () => text(T("THE CHAPTER'S QUESTION"), LX(), 176, C.star, F.NUM(26), AL('left'), { ls: '0.14em' }));
    grp(fade(t, cue('a1', 0) - 0.15, 0.45), () => fitLines(T("Why doesn't the space station fall?"), F.DISP(68), 520).forEach((s, i) => text(s, LX(), 240 + i * 64, C.text, F.DISP(68), AL('left'))));
    colText('It does fall', 410, COL_F, F.UI(44, 700), fade(t, cue('a2', 0) - 0.1, 0.35));
    colText('all the time', 460, C.text, F.UI(28, 600), fade(t, cue('a2', 0) + 0.7, 0.35));
    colText('and keeps missing the Earth', 506, C.text, F.UI(28, 600), fade(t, cue('a2', 1) - 0.1, 0.35));
  });
}

/* ------------------------------------------------------------------ the four steps: cards in a3, then a bar that follows the steps */
const STEPS = [['Vectors and motion', 'Vectors'], ["Forces and Newton's laws", "Newton's laws"], ['Gravity and free fall', 'Gravity'], ['Circular motion', 'Circular motion']];
const CARD = (i) => ({ x: RX(96, 440), y: 150 + i * 100, w: 440, h: 82 });
function barRects() {
  const f = F.UI(18, 700), gap = 12, ws = STEPS.map((s) => measure(T(s[1]), f) + 64), total = ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1);
  let x = 640 - total / 2; const out = [];
  ws.forEach((w) => { out.push({ x: RX(x, w), y: 44, w: w, h: 40 }); x += w + gap; });
  return out;
}
function stepIndex(t) { return t < S('b1') ? -1 : t < S('c1') ? 0 : t < S('d1') ? 1 : t < S('e1') ? 2 : t < S('T5') ? 3 : 4; }
function stepPill(i, r, big, state) {   // big: 1 = the card of a3, 0 = the pill of the bar
  const on = state === 'on', done = state === 'done', cy = r.y + r.h / 2, sg = SG();
  grp(state === 'off' ? 0.45 : 1, () => {
    ctx.save(); rrect(r.x, r.y, r.w, r.h, mixN(20, 16, big)); ctx.fillStyle = hx(C.panel, 'e6'); ctx.fill();
    ctx.strokeStyle = on ? C.star : C.hair2; ctx.lineWidth = on ? 2 : 1; ctx.stroke(); ctx.clip();
    const off = mixN(22, 40, big), nx = HE ? r.x + r.w - off : r.x + off, tx = nx + sg * mixN(22, 34, big);
    if (done) checkMark(nx, cy, mixN(0.8, 1.1, big), C.ok);
    else { circle(nx, cy, mixN(13, 20, big), on ? C.star : C.ink2, 2); text(String(i + 1), nx, cy + 2, on ? C.star : C.text, F.NUM(Math.round(mixN(20, 30, big)))); }
    grp(clamp((0.5 - big) * 2), () => text(T(STEPS[i][1]), tx, cy + 1, done ? C.ink2 : C.text, F.UI(18, 700), AL('left')));
    grp(clamp((big - 0.5) * 2), () => text(T(STEPS[i][0]), tx, cy + 1, C.text, F.UI(22, 700), AL('left')));
    ctx.restore();
  });
}
function stepBar(t) {
  const mv = smooth(t, S('T1') - 0.15, 0.8), bars = barRects(), st = stepIndex(t);
  grp(fadeOut(t, S('T5') + 0.7, 0.5), () => STEPS.forEach((s, i) => {
    const p = pop(t, cue('a3', 0) - 0.1 + i * 0.15, 0.4); if (!p.on) return;
    const A = CARD(i), B = bars[i], r = { x: mixN(A.x, B.x, mv), y: mixN(A.y, B.y, mv), w: mixN(A.w, B.w, mv), h: mixN(A.h, B.h, mv) };
    const state = st < 0 ? 'idle' : i < st ? 'done' : i === st ? 'on' : 'off';
    popAt(p, r.x + r.w / 2, r.y + r.h / 2, () => stepPill(i, r, 1 - mv, state));
  }));
}

/* ------------------------------------------------------------------ scene B: step 1, vectors */
function dvDemo(t) {                  // b3: two velocities a moment apart; the change between them points to the centre
  const sg = SG(), O = [X(170), 268], L = 230, rot = 38 * D2R, b3 = S('b3');
  const t1 = [O[0] + sg * L, O[1]], t2 = [O[0] + sg * L * Math.cos(rot), O[1] + L * Math.sin(rot)];
  colText('a change in velocity', 182, C.text, F.UI(27, 700), fade(t, b3 + 0.1, 0.35));
  arrowP(O[0], O[1], t1[0], t1[1], smooth(t, b3 + 0.2, 0.5), COL_V, 4);
  arrowP(O[0], O[1], t2[0], t2[1], smooth(t, b3 + 0.6, 0.5), COL_V, 4);
  dot(O[0], O[1], 4, COL_V);
  grp(fade(t, b3 + 0.5, 0.3), () => formula(['v', '_1'], (O[0] + t1[0]) / 2, O[1] - 26, 30, COL_V));
  grp(fade(t, b3 + 0.9, 0.3), () => formula(['v', '_2'], (O[0] + t2[0]) / 2 - sg * 24, (O[1] + t2[1]) / 2 + 22, 30, COL_V));
  arrowP(t1[0], t1[1], t2[0], t2[1], smooth(t, cue('b3', 0) - 0.2, 0.5), COL_A, 4);
  grp(fade(t, cue('b3', 0) + 0.2, 0.3), () => formula(['Δ', 'v'], (t1[0] + t2[0]) / 2 + sg * 36, (t1[1] + t2[1]) / 2, 30, COL_A));
  colText('that is acceleration', 470, COL_A, F.UI(30, 700), fade(t, cue('b3', 0) - 0.1, 0.35));
  colText('all the time, toward the Earth', 520, C.text, F.UI(26, 600), fade(t, cue('b3', 1) - 0.15, 0.35));
}
function colB(t) {
  const sg = SG(), b2 = S('b2'), b3 = S('b3');
  grp(fadeOut(t, b3 - 0.2, 0.35), () => {
    // b1: an arrow with a size and a direction
    const A = [X(150), 336], d = [sg * 290, -120], L = Math.hypot(d[0], d[1]), u = [d[0] / L, d[1] / L], B = [A[0] + d[0], A[1] + d[1]];
    let n = [u[1], -u[0]]; if (n[1] > 0) n = [-n[0], -n[1]];             // the normal that points up
    arrowP(A[0], A[1], B[0], B[1], smooth(t, cue('b1', 0) - 0.2, 0.6), COL_V, 5);
    grp(fade(t, cue('b1', 0) + 0.3, 0.3), () => vlabel('v', B[0] + u[0] * 30, B[1] + u[1] * 30, COL_V, 32));
    grp(fade(t, cue('b1', 1) - 0.15, 0.35), () => {
      dim(A[0] + n[0] * 30, A[1] + n[1] * 30, B[0] + n[0] * 30, B[1] + n[1] * 30, 1, null);
      text(T('size'), (A[0] + B[0]) / 2 + n[0] * 60, (A[1] + B[1]) / 2 + n[1] * 60, C.ink2, F.UI(22, 700));
    });
    grp(fade(t, cue('b1', 2) - 0.15, 0.35), () => {
      line(A[0], A[1], A[0] + sg * 240, A[1], hx(C.ink2, '88'), 1.4, [5, 5]);
      angleArc(A[0], A[1], 124, sg * Math.PI / 2, Math.atan2(u[0], -u[1]), C.star);
      text(T('direction'), A[0] + sg * 170, A[1] + 28, C.star, F.UI(22, 700));
    });
    // b2: the speed stays, the direction turns
    grp(fade(t, b2 + 0.2, 0.35), () => { dot(LX() + sg * 8, 440, 6, COL_V); text(T('speed: constant'), LX() + sg * 26, 441, COL_V, F.UI(27, 700), AL('left')); });
    grp(fade(t, cue('b2', 0) - 0.15, 0.35), () => { dot(LX() + sg * 8, 492, 6, C.star); text(T('direction: keeps turning'), LX() + sg * 26, 493, C.star, F.UI(27, 700), AL('left')); });
  });
  if (t >= b3 - 0.3) grp(fade(t, b3 - 0.1, 0.4), () => dvDemo(t));
}

/* ------------------------------------------------------------------ scene C: step 2, Newton's laws */
function colC(t) {
  const c2 = S('c2');
  grp(fade(t, cue('c1', 0) - 0.2, 0.4), () => formulaCard(['F', '=', 'm', 'a'], CXC(), 222, 64, C.text));
  colText('acceleration needs a force', 320, C.text, F.UI(27, 700), fade(t, cue('c1', 0) + 0.2, 0.35));
  colText('without a force: a straight line', 410, C.d, F.UI(27, 700), fade(t, cue('c1', 1) - 0.1, 0.35) * fadeOut(t, c2 - 0.1, 0.35));
  colText('so something must pull it', 410, C.text, F.UI(27, 700), fade(t, cue('c2', 0) - 0.4, 0.35));
  colText('toward the center, all the time', 458, COL_F, F.UI(27, 700), fade(t, cue('c2', 0) + 0.2, 0.35));
}

/* ------------------------------------------------------------------ scene D: step 3, gravity; Newton's cannon */
function colD1(t) {
  const sg = SG(), bx = LX(), Lmax = 400;
  colText('That force is gravity', 222, C.text, F.UI(36, 700), fade(t, cue('d1', 0) - 0.15, 0.4));
  [['on the ground', 1, '100%', cue('d1', 1) - 1.3, 340], ['at 420 km', 0.88, '88%', cue('d1', 1) - 0.2, 440]].forEach(([lbl, f, val, t0, y]) => grp(fade(t, t0, 0.35), () => {
    text(T(lbl), bx, y - 32, C.ink2, F.UI(22, 700), AL('left'));
    const L = Lmax * f * smooth(t, t0, 0.7);
    ctx.save(); ctx.fillStyle = hx(COL_F, 'bb'); rrect(HE ? bx - L : bx, y - 11, Math.max(L, 1), 22, 5); ctx.fill(); ctx.restore();
    text(val, bx + sg * (L + 14), y + 1, C.text, F.SN(24), AL('left'));
  }));
}
const EC = { x: 880, cy: 392, r: 150 }, R0 = 1.25;    // the cannon sits 1.25 Earth radii from the centre (the mountain is not to scale)
const SHOTS = [{ f: 0.6 }, { f: 0.84 }];             // too slow: they land 31 and 66 degrees on
let SECC = 1, LAPC = 7, T_CIRC = 0;
function orbitPath(f) {           // Kepler: r(th) = p / (1 - e cos th), launched horizontally at th = 0, r = R0 (GM = 1, Earth radius = 1)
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
const shotT = () => [cue('d2', 0) + 0.3, cue('d2', 0) + 1.3];
function cannonInit() {
  SHOTS.forEach((s) => { s.pts = orbitPath(s.f); });
  T_CIRC = cue('d2', 1) - 0.1;                                  // "sideways": the shot that keeps missing
  LAPC = cue('d3', 0) + 0.2 - T_CIRC;                           // it closes its lap on "never"
  SECC = LAPC / (2 * Math.PI * Math.pow(R0, 1.5));              // seconds of video per unit of time: the same clock for every shot
}
function cannonScene(t) {
  const cx = X(EC.x), cy = EC.cy, r = EC.r, st = shotT(), goldA = smooth(t, cue('d3', 0) - 0.1, 0.6);
  earth(cx, cy, r);
  ctx.save(); if (HE) { ctx.translate(2 * cx, 0); ctx.scale(-1, 1); }   // the shots fly in reading order
  grp(fade(t, cue('d2', 0) - 0.35, 0.4), () => { mountain(cx, cy, r, r * (R0 - 1) - 9, 0.34); cannon(cx + 2, cy - r * R0); });
  SHOTS.forEach((s, k) => {
    if (t < st[k]) return;
    const [th, rr, landed] = onPath(s.pts, (t - st[k]) / SECC);
    grp(fadeOut(t, cue('d3', 0) - 0.3, 0.5), () => {
      ctx.save(); ctx.strokeStyle = hx(C.ink2, 'aa'); ctx.lineWidth = 1.8; ctx.setLineDash([4, 6]); ctx.beginPath();
      for (const q of s.pts) { if (q[1] > th) break; const P = polar(cx, cy, r * q[2], q[1]); q === s.pts[0] ? ctx.moveTo(P[0], P[1]) : ctx.lineTo(P[0], P[1]); }
      const B = polar(cx, cy, r * rr, th); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.restore();
      if (!landed) dot(B[0], B[1], 5, C.star);
      else { puff(B[0], B[1], t, st[k] + s.pts[s.pts.length - 1][0] * SECC, COL_F); dot(B[0], B[1], 4, hx(COL_F, 'cc')); }
    });
    grp(1 - lin(t, st[k], 0.25), () => dot(cx + 6, cy - r * R0, 9, hx(C.flare, 'cc')));   // muzzle flash
  });
  if (t >= T_CIRC) {
    const th = 2 * Math.PI * (t - T_CIRC) / LAPC;
    grp(1 - lin(t, T_CIRC, 0.25), () => dot(cx + 6, cy - r * R0, 9, hx(C.flare, 'cc')));
    ctx.save(); ctx.strokeStyle = mix(C.ink2, C.star, goldA); ctx.lineWidth = 1.8 + 1.4 * goldA; if (goldA < 1) ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.arc(cx, cy, r * R0, -Math.PI / 2, -Math.PI / 2 + Math.min(th, 2 * Math.PI)); ctx.stroke(); ctx.restore();
    const B = polar(cx, cy, r * R0, th); sat(B[0], B[1], 1);
  }
  ctx.restore();
  grp(fade(t, cue('d2', 0) - 0.1, 0.4), () => text(T("Newton's cannon"), cx, cy - r * R0 - 44, C.star, F.UI(26, 700)));
  grp(fade(t, cue('d3', 0) - 0.1, 0.5), () => { text(T('ORBIT'), cx, cy - 18, C.star, F.DISP(70)); text(T('a fall that keeps missing'), cx, cy + 36, C.text, F.UI(24, 600)); });
}
function fallInset(t) {               // the column: 4.9 m of fall in the first second; the ground curves away 4.9 m over 7.9 km
  const sg = SG(), x0 = RX(76, 548), y0 = 140, w = 548, h = 330, xs = X(136), xe = X(556), yL = 240, D = 100, yG = 350;
  const tf = cue('d2', 2) - 0.2, tgr = cue('d2', 3) - 0.1;
  grp(fade(t, tf - 0.2, 0.4), () => {
    ctx.save(); rrect(x0, y0, w, h, 18); ctx.fillStyle = hx(C.sky, 'f0'); ctx.fill(); ctx.strokeStyle = hx(C.star, '66'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.clip();
    const bend = smooth(t, tgr, 1.0), gy = (x) => yG + bend * D * Math.pow(Math.max(0, (x - xs) / (xe - xs)), 2);
    const ground = () => { ctx.beginPath(); for (let x = x0; x <= x0 + w + 6; x += 6) { const y = gy(x); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } };
    ground(); ctx.lineTo(x0 + w + 6, y0 + h); ctx.lineTo(x0, y0 + h); ctx.closePath();
    const gr = ctx.createLinearGradient(0, yG, 0, y0 + h); gr.addColorStop(0, hx(C.a, '66')); gr.addColorStop(1, hx(C.a, '18')); ctx.fillStyle = gr; ctx.fill();
    ground(); ctx.strokeStyle = hx(C.a, 'cc'); ctx.lineWidth = 2; ctx.stroke();
    if (bend > 0) grp(bend, () => line(xs, yG, xe + sg * 24, yG, hx(C.text, '55'), 1.2, [4, 6]));
    line(xs - sg * 18, yL, xe + sg * 26, yL, hx(C.text, '77'), 1.5, [6, 6]);
    const u = clamp((t - tf) / 1.6), bx = xs + (xe - xs) * u, by = yL + D * u * u;
    ctx.save(); ctx.strokeStyle = hx(C.star, 'bb'); ctx.lineWidth = 2; ctx.setLineDash([2, 5]); ctx.beginPath();
    for (let i = 0; i <= 40; i++) { const v = u * i / 40, x = xs + (xe - xs) * v, y = yL + D * v * v; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke(); ctx.restore();
    if (u > 0 && u < 1) grp(0.45, () => circle(bx, yL, 7, C.text, 1.5, [2, 3]));
    dot(bx, by, 7, C.star);
    chip(T('1 second'), x0 + (HE ? w - 92 : 92), y0 + 30, C.text);
    grp(fade(t, tf + 1.6, 0.4), () => { dim(xe + sg * 22, yL, xe + sg * 22, yL + D, 1, null, 0, 0, null, null, COL_F); pad(T('4.9 m'), xe - sg * 46, yL + D / 2, F.SN(22), COL_F); });
    grp(fade(t, tgr, 0.4), () => { dim(xs, yL - 38, xe, yL - 38, 1, null); pad(T('7.9 km'), (xs + xe) / 2, yL - 38, F.SN(22), C.text); });
    grp(fade(t, tgr + 0.9, 0.4), () => { dim(xe + sg * 22, yG, xe + sg * 22, yG + D, 1, null, 0, 0, null, null, C.c); pad(T('4.9 m'), xe - sg * 46, yG + 34, F.SN(22), C.c); });
    ctx.restore();
  });
  colText('falls 4.9 m in the first second', 512, COL_F, F.UI(25, 700), fade(t, tf, 0.35));
  colText('the ground curves away 4.9 m over 7.9 km', 552, C.c, F.UI(25, 700), fade(t, tgr, 0.35));
}

/* ------------------------------------------------------------------ scene E: step 4, how fast */
function sceneE12(t) {                // e1-e2: needs = gives; the orbital velocity and the period, with the numbers of a low orbit
  const sz = 54, y = 226, needs = cue('e1', 0) - 0.15, gives = cue('e1', 1) - 0.15;
  const Lb = mRow([['/', ['v', '^2'], ['r']]], sz), Rb = mRow([['/', ['G', 'M'], ['r', '^2']]], sz), gap = 150, x0 = 640 - (Lb.w + gap + Rb.w) / 2;
  const ly = y - Math.max(Lb.up, Rb.up) - 28;
  grp(fade(t, needs, 0.4), () => { Lb.draw(x0, y, C.text); text(T('the circle needs'), x0 + Lb.w / 2, ly, C.ink2, F.UI(22, 700)); });
  grp(fade(t, gives, 0.4), () => { Rb.draw(x0 + Lb.w + gap, y, C.text); text(T('gravity gives'), x0 + Lb.w + gap + Rb.w / 2, ly, COL_F, F.UI(22, 700)); });
  grp(fade(t, gives + 0.5, 0.3), () => text('=', x0 + Lb.w + gap / 2, y + 1, C.ok, FX_R(sz)));
  const vx = X(400), px = X(880), fy = 380;
  grp(fade(t, cue('e1', 2) - 0.15, 0.4), () => { formulaCard(['v', '=', ['√', [['/', ['G', 'M'], ['r']]]]], vx, fy, 50, C.star); text(T('orbital velocity'), vx, fy + 82, C.star, F.UI(24, 700)); });
  grp(fade(t, cue('e1', 3) - 0.15, 0.4), () => { formulaCard(['T', '=', ['/', ['2', 'π', 'r'], ['v']]], px, fy, 50, C.text); text(T('period: the time of one lap'), px, fy + 82, C.text, F.UI(24, 700)); });
  grp(fade(t, cue('e2', 0) - 0.15, 0.4), () => readout(T('at 420 km'), T('7.66 km/s'), vx, 548, COL_V, 250));
  grp(fade(t, cue('e2', 1) - 0.15, 0.4), () => readout(T('one lap'), T('92.8 min'), px, 548, C.star, 250));
}
const EO = { x: 430, cy: 350, re: 28 };    // e3-e4: the orbits to scale
function scaleOrbits(t) {
  const cx = X(EO.x), cy = EO.cy, re = EO.re, rL = re * K_ISS, rG = re * R_GEO / RE, sg = SG();
  const t3 = S('e3'), tHi = cue('e3', 0) - 0.15, tSlow = cue('e3', 1) - 0.15, tLong = cue('e3', 2) - 0.15, t4 = S('e4'), tLap = cue('e4', 0) - 0.2, tStay = cue('e4', 1) - 0.15;
  const lapL = 2.4, lapG = lapL * 1436.07 / 92.82, fast = 2 * Math.PI / 6;   // to scale: one lap of the station, one of the high orbit; from "lap" one turn of the Earth in 6 s
  const dl = t - tLap, spin = dl <= 0 ? 0 : sg * fast * (dl < 1 ? 0.5 * dl * dl : dl - 0.5);
  const thG = sg * (0.5 + 2 * Math.PI * (Math.min(t, tLap) - t3) / lapG) + spin;
  earth(cx, cy, re);
  grp(fade(t, tLap + 0.1, 0.4), () => { const m = polar(cx, cy, re - 3, thG); dot(m[0], m[1], 4, C.c); });
  circle(cx, cy, rL, hx(C.star, '99'), 1.2, [3, 4]);
  const geoA = fade(t, tHi, 0.5);
  grp(geoA, () => circle(cx, cy, rG, hx(C.e, '99'), 1.5, [4, 6]));
  const thL = sg * 2 * Math.PI * (t - t3) / lapL, PL = polar(cx, cy, rL, thL), dL = tgAt(thL);
  grp(fadeOut(t, tLap, 0.5), () => {
    dot(PL[0], PL[1], 4, C.star);
    grp(fade(t, tSlow, 0.4), () => arrow(PL[0], PL[1], PL[0] + dL[0] * 69, PL[1] + dL[1] * 69, C.star, 2.5));
  });
  grp(geoA, () => {
    const G = polar(cx, cy, rG, thG), dG = tgAt(thG);
    grp(fade(t, tSlow, 0.4), () => arrow(G[0] + dG[0] * 31, G[1] + dG[1] * 31, G[0] + dG[0] * 58.6, G[1] + dG[1] * 58.6, C.e, 2.5));
    saticon(G[0], G[1], 1.1, thG, C.text); dot(G[0], G[1], 4.5, C.e);
    grp(fade(t, tStay, 0.4), () => {
      const m = polar(cx, cy, re, thG), q = polar(cx, cy, re + 30, thG);
      line(m[0], m[1], G[0], G[1], hx(C.c, 'aa'), 1.5, [4, 5]); pad(T('same spot'), q[0], q[1], F.UI(18, 700), C.c);
    });
  });
  // the column: speeds and laps of the two orbits
  const bx = X(720), al = AL('left'), anc = HE ? 'right' : 'left', cw = (s) => measure(T(s), F.LABEL) + 28;
  grp(fade(t, tHi, 0.4), () => { arrow(bx + sg * 10, 196, bx + sg * 10, 160, C.star, 3); text(T('higher: weaker gravity'), bx + sg * 32, 178, C.text, F.UI(25, 700), al); });
  grp(fade(t, t3 + 0.1, 0.4), () => text(T('low orbit · 420 km'), bx, 240, C.star, F.UI(24, 700), al));
  grp(fade(t, tSlow, 0.4), () => chip(T('7.66 km/s'), bx, 284, C.star, anc));
  grp(fade(t, tLong, 0.4), () => chip(T('one lap: 92.8 min'), bx + sg * (cw('7.66 km/s') + 12), 284, C.star, anc));
  grp(fade(t, tHi + 0.3, 0.4), () => text(T('high orbit'), bx, 360, C.e, F.UI(24, 700), al));
  grp(fade(t, t4 + 0.1, 0.4), () => text(T('· 35,786 km'), bx + sg * (measure(T('high orbit'), F.UI(24, 700)) + 10), 360, C.e, F.UI(24, 700), al));
  grp(fade(t, tSlow + 0.3, 0.4), () => chip(T('3.07 km/s'), bx, 404, C.e, anc));
  grp(fade(t, tLong + 0.3, 0.4), () => chip(T('one lap: 23 h 56 min'), bx + sg * (cw('3.07 km/s') + 12), 404, C.e, anc));
  grp(fade(t, t4 + 0.6, 0.4), () => text(T('above the equator'), bx, 452, C.ink2, F.UI(22, 600), al));
  grp(fade(t, tLap, 0.4), () => chip(T('1 lap = 1 turn of the Earth'), bx, 520, C.c, anc));
}
function massScene(t) {               // e5: a tiny satellite and the station, same height, same speed
  const cx = X(MD.x), cy = MD.cy, sg = SG(), t5 = S('e5'), tt = cue('e5', 0) - 0.3, ex = cue('e5', 1) - 0.15;
  earth(cx, cy, MD.re); circle(cx, cy, MD.ro, hx(C.ink2, '66'), 1.4, [4, 6]);
  const th = sg * (0.15 + 2 * Math.PI * (t - t5) / 12), th2 = th - sg * 0.95, P = polar(cx, cy, MD.ro, th), Q = polar(cx, cy, MD.ro, th2);
  grp(fade(t, ex, 0.4), () => [[P, th, 28], [Q, th2, 12]].forEach(([p, a, o]) => { const d = tgAt(a); arrow(p[0] + d[0] * o, p[1] + d[1] * o, p[0] + d[0] * (o + 80), p[1] + d[1] * (o + 80), COL_V, 4); }));
  issTop(P[0], P[1], 0.42, th + (sg > 0 ? Math.PI : 0));
  saticon(Q[0], Q[1], 0.6, th2); dot(Q[0], Q[1], 2.5, C.star);
  grp(fade(t, t5 + 0.1, 0.4), () => formulaCard(['v', '=', ['√', [['/', ['G', 'M'], ['r']]]]], CXC(), 222, 54, C.text));
  grp(fade(t, t5 + 0.9, 0.4), () => text(T("the satellite's mass isn't in it"), CXC(), 322, COL_A, F.UI(26, 700)));
  grp(fade(t, tt, 0.4), () => { saticon(X(126), 400, 0.75, 0); text(T('tiny satellite'), X(170), 401, C.text, F.UI(24, 600), AL('left')); });
  grp(fade(t, tt + 0.9, 0.4), () => { issTop(X(126), 458, 0.3, 0); text(T('space station · about 420 t'), X(170), 459, C.text, F.UI(24, 600), AL('left')); });
  grp(fade(t, ex, 0.4), () => chip(T('same height, same speed'), CXC(), 540, C.ok));
}

/* ------------------------------------------------------------------ scene F: two common mistakes */
const MC = (i) => ({ x: RX(70 + i * 600, 540), y: 150, w: 540, h: 430 });
function badge(x, y, ok) { dot(x, y, 17, ok ? C.ok : C.d); if (ok) checkMark(x, y, 0.95, C.sky); else crossMark(x, y, 0.85, C.sky); }
function cardLines(lines, x, y0, col, font) { lines.forEach((s, i) => text(s, x, y0 + i * 32, col, font, AL('left'))); }
function strike(lines, x, y0, font, p, col) { lines.forEach((s, i) => { const w = measure(s, font), y = y0 + i * 32 + 2; partLine(x, y, x + SG() * w, y, clamp(p * lines.length - i), col, 3); }); }
function mistakeText(c) { return { tx: HE ? c.x + c.w - 74 : c.x + 74, bx: HE ? c.x + c.w - 38 : c.x + 38 }; }
function mistake1(t) {                // f2: astronauts float because they fall together with the station
  const c = MC(0), cx = c.x + c.w / 2, sg = SG(), f2 = S('f2'), tn = cue('f2', 0) - 0.1, tf = cue('f2', 1) - 0.15, m = mistakeText(c), mf = F.UI(23, 700);
  popAt(pop(t, S('f1') + 0.3, 0.45), cx, c.y + c.h / 2, () => {
    card(c.x, c.y, c.w, c.h, null, 'e6');
    grp(fadeOut(t, f2 - 0.3, 0.35), () => text('1', cx, c.y + c.h / 2, hx(C.ink2, '55'), F.NUM(140)));
    grp(fade(t, f2 - 0.1, 0.4), () => mistake1Body(t, c, cx, sg, f2, tn, tf, m, mf));
  });
}
function mistake1Body(t, c, cx, sg, f2, tn, tf, m, mf) {   // the myth, the cabin, the correction
  const myth = fitLines(T(MYTH_1), mf, 420);
  grp(fade(t, f2 + 0.1, 0.35), () => cardLines(myth, m.tx, 200, C.text, mf));
  grp(fade(t, tn, 0.3), () => { strike(myth, m.tx, 200, mf, smooth(t, tn, 0.5), C.d); badge(m.bx, 200 + (myth.length - 1) * 16, false); });
  const ky = 352, kw = 300, kh = 130, kx = cx - kw / 2, tt = t - f2;
  ctx.save(); rrect(kx, ky - kh / 2, kw, kh, 40); ctx.fillStyle = hx(C.panel3, 'ee'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  [kx + 46, kx + kw - 46].forEach((x) => { circle(x, ky - 28, 12, C.ink2, 2); dot(x, ky - 28, 10, '#060a17'); });
  astronaut(cx - sg * 34 + 6 * Math.sin(tt * 0.9), ky + 6 + 5 * Math.sin(tt * 1.3), 0.6, 0.5 + 0.15 * Math.sin(tt * 0.7), false);
  grp(fade(t, tf, 0.4), () => {
    arrow(cx + sg * 50, ky - 24, cx + sg * 50, ky + 26, COL_F, 3.5); sym('g', cx + sg * 68, ky + 2, COL_F, 26);
    arrow(cx + sg * 104, ky + kh / 2 + 6, cx + sg * 104, ky + kh / 2 + 54, COL_F, 3.5); sym('g', cx + sg * 124, ky + kh / 2 + 32, COL_F, 26);
  });
  const fix = fitLines(T(FIX_1), mf, 420);
  grp(fade(t, tf, 0.35), () => { cardLines(fix, m.tx, 498, C.text, mf); badge(m.bx, 498 + (fix.length - 1) * 16, true); });
}
function mistake2(t) {                // f3: no engine needed; almost no air slows it, so it simply keeps going
  const c = MC(1), cx = c.x + c.w / 2, sg = SG(), f3 = S('f3'), te = cue('f3', 0) - 0.1, ta = cue('f3', 1) - 0.15, tsm = cue('f3', 2) - 0.15, m = mistakeText(c), mf = F.UI(23, 700);
  popAt(pop(t, S('f1') + 0.5, 0.45), cx, c.y + c.h / 2, () => {
    card(c.x, c.y, c.w, c.h, null, 'e6');
    grp(fadeOut(t, f3 - 0.3, 0.35), () => text('2', cx, c.y + c.h / 2, hx(C.ink2, '55'), F.NUM(140)));
    grp(fade(t, f3 - 0.1, 0.4), () => mistake2Body(t, c, cx, sg, f3, te, ta, tsm, m, mf));
  });
}
function mistake2Body(t, c, cx, sg, f3, te, ta, tsm, m, mf) {   // the myth, the satellite coasting, the correction
  const myth = fitLines(T(MYTH_2), mf, 420);
  grp(fade(t, f3 + 0.1, 0.35), () => cardLines(myth, m.tx, 200, C.text, mf));
  grp(fade(t, te, 0.3), () => { strike(myth, m.tx, 200, mf, smooth(t, te, 0.5), C.d); badge(m.bx, 200 + (myth.length - 1) * 16, false); });
  // a little of a very large circle, and the satellite on it at a constant speed
  const half = c.w / 2 - 40, py = 352, yAt = (x) => py + 34 * Math.pow((x - cx) / half, 2);
  ctx.save(); ctx.strokeStyle = hx(C.ink2, '77'); ctx.lineWidth = 1.5; ctx.setLineDash([5, 7]); ctx.beginPath();
  for (let k = 0; k <= 40; k++) { const x = cx - half + 2 * half * k / 40; k ? ctx.lineTo(x, yAt(x)) : ctx.moveTo(x, yAt(x)); }
  ctx.stroke(); ctx.restore();
  grp(fade(t, ta, 0.5) * 0.7, () => { const rnd = prng(7); for (let k = 0; k < 9; k++) dot(cx - half + rnd() * 2 * half, 286 + rnd() * 120, 1.8, C.ice); });   // thin air: a few molecules
  const u = 0.12 + 0.76 * lin(t, f3, DD('f3')), sx = cx + sg * (2 * u - 1) * half, sy = yAt(sx), slope = 68 * (sx - cx) / (half * half), ang = Math.atan2(sg * slope, sg), dir = [Math.cos(ang), Math.sin(ang)];
  grp(window01(t, te - 0.1, tsm + 0.3, 0.3, 0.4), () => {   // the engine people imagine, crossed out
    ctx.save(); ctx.translate(sx - dir[0] * 34, sy - dir[1] * 34); ctx.rotate(ang - Math.PI / 2); flame(0, 0, 0.75); ctx.restore();
    grp(fade(t, te + 0.4, 0.3), () => crossMark(sx - dir[0] * 48, sy - dir[1] * 48, 1.4, C.d));
  });
  saticon(sx, sy, 1.2, ang); sat(sx, sy, 1);
  grp(fade(t, tsm, 0.4), () => arrow(sx + dir[0] * 34, sy + dir[1] * 34, sx + dir[0] * 104, sy + dir[1] * 104, COL_V, 4));
  grp(fade(t, ta, 0.4), () => text(T('almost no air up there to slow it'), cx, 446, C.ink2, F.UI(22, 600)));
  const fix = fitLines(T('it simply keeps going'), mf, 420);
  grp(fade(t, tsm, 0.35), () => { cardLines(fix, m.tx, 512, C.text, mf); badge(m.bx, 512 + (fix.length - 1) * 16, true); });
}

/* ------------------------------------------------------------------ scene G: what we assumed; your turn */
function kepler(Mn, e) { let E1 = Mn; for (let i = 0; i < 14; i++) E1 -= (E1 - e * Math.sin(E1) - Mn) / (1 - e * Math.cos(E1)); return E1; }
function sunIcon(x, y, r) {
  dot(x, y, r, C.star);
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(x + Math.cos(a) * (r + 2.5), y + Math.sin(a) * (r + 2.5), x + Math.cos(a) * (r + 6), y + Math.sin(a) * (r + 6), C.star, 1.6); }
}
function moonIcon(x, y, r) {
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#d8dce6'); g.addColorStop(1, '#7d8496');
  ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
}
function bracket(xa, xb, y, col) {
  ctx.save(); ctx.strokeStyle = col || C.ink2; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.moveTo(xa, y - 10); ctx.lineTo(xa, y); ctx.lineTo(xb, y); ctx.lineTo(xb, y - 10); ctx.moveTo((xa + xb) / 2, y); ctx.lineTo((xa + xb) / 2, y + 8);
  ctx.stroke(); ctx.restore();
}
function tileOrbit(t, tx, ty) {       // a circle that becomes an ellipse in g2, the Earth moving to a focus
  const sg = SG(), k = smooth(t, cue('g2', 1) - 0.2, 0.9), e = 0.5 * k, a = 96, b = a * Math.sqrt(1 - e * e);
  ctx.save(); ctx.strokeStyle = mix(C.ink2, C.star, k); ctx.lineWidth = 1.6 + 1.2 * k; ctx.beginPath(); ctx.ellipse(tx, ty, a, b, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
  earth(tx + sg * a * e, ty, 22);
  const E1 = kepler(2 * Math.PI * (t - S('T6')) / 5, e);
  sat(tx + sg * a * Math.cos(E1), ty + b * Math.sin(E1), 1);
}
function tileEarth(t, tx, ty) {       // a round, uniform Earth that flattens in g2 (exaggerated)
  const k = smooth(t, cue('g2', 4) - 0.2, 0.8);
  ctx.save(); ctx.translate(tx, ty); ctx.scale(1 + 0.08 * k, 1 - 0.16 * k); earth(0, 0, 76); ctx.restore();
  grp(k, () => { line(tx - 96, ty, tx + 96, ty, hx(C.ice, '88'), 1.4, [4, 5]); text(T('flattening'), tx, ty - 76 * 0.84 - 24, C.ice, F.UI(20, 700)); });
}
function tileForces(t, tx, ty) {      // the Earth's gravity only; in g2 thin air, then the Moon and the Sun
  const sg = SG(), ex = tx - sg * 46, ey = ty + 20, sx = tx + sg * 64, sy = ty - 50;
  const air = fade(t, cue('g2', 3) - 0.2, 0.5), mo = fade(t, cue('g2', 5) - 0.2, 0.5);
  grp(air, () => {
    const g = ctx.createRadialGradient(ex, ey, 28, ex, ey, 70); g.addColorStop(0, rgba(C.ice, 0.32)); g.addColorStop(1, rgba(C.ice, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, 70, 0, 2 * Math.PI); ctx.fill();
  });
  earth(ex, ey, 30);
  grp(air, () => text(T('thin air'), ex, ey + 52, C.ice, F.UI(19, 700)));
  const dx = ex - sx, dy = ey - sy, dd = Math.hypot(dx, dy), u = [dx / dd, dy / dd];
  arrow(sx + u[0] * 12, sy + u[1] * 12, sx + u[0] * 58, sy + u[1] * 58, COL_F, 3.5);
  saticon(sx, sy, 0.9, Math.atan2(u[1], u[0]) + Math.PI / 2); dot(sx, sy, 3.5, C.star);
  grp(mo, () => {
    const M = [tx + sg * 122, ty + 64], Sn = [tx - sg * 118, ty - 92];
    moonIcon(M[0], M[1], 12); text(T('Moon'), M[0], M[1] + 26, C.ink2, F.UI(18, 700));
    sunIcon(Sn[0], Sn[1], 11); text(T('Sun'), Sn[0], Sn[1] + 30, C.ink2, F.UI(18, 700));
    [M, Sn].forEach((q) => { const vx = q[0] - sx, vy = q[1] - sy, dv = Math.hypot(vx, vy); arrow(sx + vx / dv * 12, sy + vy / dv * 12, sx + vx / dv * 36, sy + vy / dv * 36, C.ink2, 2.2); });
  });
}
const TILE = (i) => ({ x: RX(100 + i * 370, 340), y: 158, w: 340, h: 296 });
const TILE_TEXT = ['a perfectly circular orbit', 'a perfectly uniform, round Earth', 'no force but its gravity'];
function assumptions(t) {
  grp(fade(t, S('T6') + 0.3, 0.4), () => kicker(T('WHAT WE ASSUMED'), 640, 104, C.star));
  const draw = [tileOrbit, tileEarth, tileForces];
  for (let i = 0; i < 3; i++) {
    const r = TILE(i), tx = r.x + r.w / 2, tc = cue('g1', i) - 0.25;   // the three cards wait, numbered, until each is named
    popAt(pop(t, S('g1') + 0.2 + i * 0.15, 0.45), tx, r.y + r.h / 2, () => {
      card(r.x, r.y, r.w, r.h, null, 'e6');
      grp(fadeOut(t, tc - 0.3, 0.3), () => text(String(i + 1), tx, r.y + r.h / 2, hx(C.ink2, '55'), F.NUM(110)));
      grp(fade(t, tc, 0.4), () => {
        draw[i](t, tx, 286);
        const ls = fitLines(T(TILE_TEXT[i]), F.UI(22, 700), 300);
        ls.forEach((s, j) => text(s, tx, 410 + (j - (ls.length - 1) / 2) * 28, C.text, F.UI(22, 700)));
      });
    });
    popAt(pop(t, cue('g2', 0) + i * 0.15, 0.4), tx, r.y, () => chip(T('not exact'), tx, r.y, C.d));
  }
  grp(fade(t, cue('g2', 1) - 0.1, 0.4), () => { const r = TILE(0); bracket(r.x + 24, r.x + r.w - 24, 476); chip(T('chapter 2 · the ellipse'), r.x + r.w / 2, 512, C.star); });
  grp(fade(t, cue('g2', 2) - 0.1, 0.4), () => {
    const r1 = TILE(1), r2 = TILE(2), xa = Math.min(r1.x, r2.x) + 24, xb = Math.max(r1.x + r1.w, r2.x + r2.w) - 24;
    bracket(xa, xb, 476); chip(T('chapter 5'), (xa + xb) / 2, 512, C.a);
  });
}
function yourTurn(t) {
  const g3 = S('g3'), te = cue('g3', 0) - 0.2, tw = cue('g3', 1) - 0.15;
  grp(fade(t, g3 + 0.1, 0.4), () => kicker(T('YOUR TURN'), 640, 132, C.star));
  grp(fade(t, te, 0.5), () => text(T('Explain it to a friend'), 640, 214, C.text, F.DISP(100)));
  grp(fade(t, tw, 0.4), () => text(T('without a single formula'), 640, 292, C.ink2, F.UI(30, 600)));
  const py = 516, bc = [X(640), 384];
  grp(fade(t, te + 0.2, 0.5), () => {
    [X(500), X(780)].forEach((x) => { ctx.save(); ctx.translate(x, py); ctx.scale(1.7, 1.7); person(0, 0, C.ink2); ctx.restore(); });
    ctx.save(); rrect(bc[0] - 100, bc[1] - 56, 200, 112, 22); ctx.fillStyle = hx(C.panel, 'f0'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X(568), bc[1] + 55); ctx.lineTo(X(526), py - 46); ctx.lineTo(X(604), bc[1] + 55); ctx.closePath(); ctx.fillStyle = hx(C.panel, 'f0'); ctx.fill();
    ctx.beginPath(); ctx.moveTo(X(568), bc[1] + 56); ctx.lineTo(X(526), py - 46); ctx.lineTo(X(604), bc[1] + 56); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
    earth(bc[0], bc[1], 15); circle(bc[0], bc[1], 36, hx(C.star, '88'), 1.2, [3, 4]);
    const P = polar(bc[0], bc[1], 36, SG() * 2 * Math.PI * (t - te) / 4); sat(P[0], P[1], 1);
  });
  grp(fade(t, tw + 0.2, 0.4), () => {
    const fy = 430, b = formula(['v', '=', ['√', [['/', ['G', 'M'], ['r']]]]], X(1010), fy, 34, C.muted);
    line(b.x - 8, fy + 26, b.x + b.w + 8, fy - 26, C.d, 3);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    T_CURL = E('s1') - 0.45;
    const tw = cue('c1', 1) - T_CURL, n = Math.max(1, Math.floor(tw / 12));
    P_ST = tw / (n + 0.3 / (2 * Math.PI));   // about 12 s a lap, timed so that on "without" (c1) the station is just past the top, flying away from the text
    cannonInit();
    TAGS.push([S('a1') + 0.6, S('d2') - 0.1, ['not to scale']]);
    TAGS.push([S('d2') + 0.3, S('T4'), ['mountain not to scale']]);
    TAGS.push([S('e3') - 0.1, S('e5') - 0.3, ['distances to scale']]);
    TAGS.push([S('e5'), S('T5') + 0.2, ['not to scale']]);
    TAGS.push([cue('g2', 4) - 0.2, S('g3') - 0.1, ['flattening exaggerated']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.4) titleCard(t);
    if (t >= T_CURL - 0.6 && t < S('d2') + 0.4) grp(fadeOut(t, S('d2') - 0.1, 0.45), () => mainOrbit(t));
    if (t >= S('a1') && t < S('a3') + 0.4) sceneAText(t);
    if (t >= cue('a3', 0) - 0.2 && t < S('T5') + 1.3) stepBar(t);
    if (t >= S('b1') - 0.2 && t < S('T2') + 0.5) grp(fade(t, S('b1') - 0.1, 0.4) * fadeOut(t, S('T2'), 0.4), () => colB(t));
    if (t >= S('c1') - 0.2 && t < S('T3') + 0.5) grp(fade(t, S('c1') - 0.1, 0.4) * fadeOut(t, S('T3'), 0.4), () => colC(t));
    if (t >= S('d1') - 0.2 && t < S('d2') + 0.4) grp(fade(t, S('d1') - 0.1, 0.4) * fadeOut(t, S('d2') - 0.1, 0.4), () => colD1(t));
    if (t >= S('d2') && t < S('T4') + 0.6) grp(fade(t, S('d2') + 0.1, 0.5) * fadeOut(t, S('T4'), 0.5), () => { cannonScene(t); fallInset(t); });
    if (t >= S('T4') + 0.1 && t < S('e3') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5) * fadeOut(t, S('e3') - 0.3, 0.4), () => sceneE12(t));
    if (t >= S('e3') - 0.3 && t < S('e5') + 0.2) grp(fade(t, S('e3') - 0.2, 0.5) * fadeOut(t, S('e5') - 0.3, 0.4), () => scaleOrbits(t));
    if (t >= S('e5') - 0.3 && t < S('T5') + 0.6) grp(fade(t, S('e5') - 0.2, 0.5) * fadeOut(t, S('T5'), 0.5), () => massScene(t));
    if (t >= S('T5') + 0.1 && t < S('T6') + 0.6) grp(fade(t, S('T5') + 0.2, 0.5) * fadeOut(t, S('T6'), 0.5), () => {
      grp(fade(t, S('f1') + 0.1, 0.4), () => kicker(T('TWO COMMON MISTAKES'), 640, 104, C.star));
      mistake1(t); mistake2(t);
    });
    if (t >= S('T6') + 0.1 && t < S('g3') + 0.5) grp(fade(t, S('T6') + 0.2, 0.5) * fadeOut(t, S('g3') - 0.1, 0.45), () => assumptions(t));
    if (t >= S('g3') - 0.2) grp(fade(t, S('g3') - 0.1, 0.5), () => yourTurn(t));
  }
});
window.VIDEO = VIDEO;
