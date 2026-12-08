/* Apollo chapter 1, topic 3 summary video, "Gravity and free fall" (2026-12-08): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch01_t3_script.py.
   Timeline: courses/apollo/chapters/01-orbital-mechanics/videos/t3/timeline.<lang>.json. Loaded after core.js and ch01_kit.js.
   Scenes: S title · A the hammer and the feather (the Moon, the Earth), g, why the acceleration is the same · B the law of
   gravitation: the apple and the Moon, two masses, the inverse square, the tiny constant, g = GM/r² · C gravity at a satellite's
   height: the Earth to scale, 88 %, the plate, the table up to the Moon · D free fall, a sideways throw, Newton's cannon, no
   engine · E weightlessness: the cabin, the elevator, the station; three things to take away; the question that leads to topic 4.
   Numbers: hammer 1.32 kg (12.9 N on the Earth); the feather gets no number (the 0.03 kg of the 1971 report is too high, NASA NSSDC);
   g = 9.81 m/s² (35, 71, 106 km/h after 1, 2, 3 s); G = 6.674e-11, two 1 t satellites 10 m apart: 6.7e-7 N; Earth 6e24 kg;
   g = 9.82 at the ground, 8.64 (88 %) at 420 km, 0.56 at 20,200 km, 0.22 at 35,786 km, 0.0027 at the Moon (about 378,000 km);
   a 30 cm plate puts the station 1 cm above the rim; 25 m/s from a 20 m tower lands about 50 m away; 7.66 km/s at 420 km;
   80 kg weighs 785 N on the ground and 691 N at 420 km. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 1 · TOPIC 3 · SUMMARY': 'פרק 1 · נושא 3 · סיכום', 'Gravity and free fall': 'כבידה ונפילה חופשית',
  'How can you fall without reaching the ground?': 'איך אפשר ליפול בלי להגיע לקרקע?',
  'Moon · no air': 'ירח · בלי אוויר', 'Earth · with air': 'כדור הארץ · עם אוויר', 'Apollo 15 · 1971': 'אפולו 15 · 1971',
  'hammer': 'פטיש', 'feather': 'נוצה', 'together': 'נוחתים יחד', 'the feather lags': 'הנוצה מפגרת', 'air': 'אוויר',
  'FREE-FALL ACCELERATION': 'תאוצת הכובד', 'same acceleration for every body': 'אותה תאוצה לכל גוף',
  "near the Earth's surface": 'ליד פני כדור הארץ', 'no air': 'בלי אוויר',
  'after 1 s: 35 km/h': 'אחרי שנייה: 35 קמ״ש', 'after 2 s: 71 km/h': 'אחרי 2 שניות: 71 קמ״ש', 'after 3 s: 106 km/h': 'אחרי 3 שניות: 106 קמ״ש',
  'WHY THE SAME?': 'למה זהה?', 'tiny mass': 'מסה זעירה', 'tiny force': 'כוח זעיר', 'force in proportion to mass': 'הכוח ביחס ישר למסה', 'same acceleration': 'אותה תאוצה',
  'THE LAW OF GRAVITATION': 'חוק הכבידה', 'the same force': 'אותו כוח', 'Earth': 'כדור הארץ', 'Moon': 'הירח',
  'any two bodies': 'כל שני גופים', 'grows with each mass': 'גדל עם כל אחת מהמסות', 'falls with the distance squared': 'קטן עם ריבוע המרחק',
  'in SI units': 'ביחידות התקניות', '1 t': '1 טון', '10 m': '10 מ׳', 'less than a millionth of a newton': 'פחות ממיליונית ניוטון',
  "the falling body's mass cancels": 'המסה של הגוף הנופל מצטמצמת', "the Earth's mass": 'המסה של כדור הארץ',
  "distance from the Earth's center": 'המרחק ממרכז כדור הארץ',
  "GRAVITY AT A SATELLITE'S HEIGHT": 'הכבידה בגובה לוויין', 'no gravity up here?': 'אין כאן כבידה?',
  'ground': 'פני הקרקע', 'space station': 'תחנת החלל', 'GPS satellites': 'לווייני GPS', 'far communication satellites': 'לווייני תקשורת רחוקים',
  'the Moon': 'הירח', '0 km': '0 ק״מ', '420 km': '420 ק״מ', '20,200 km': '20,200 ק״מ', '35,786 km': '35,786 ק״מ', '≈ 378,000 km': '≈ 378,000 ק״מ',
  '9.82 m/s² · 100%': '9.82 מ׳/ש² · 100%', '8.64 m/s² · 88%': '8.64 מ׳/ש² · 88%', '0.56 m/s² · ≈ 6%': '0.56 מ׳/ש² · כ-6%',
  '0.22 m/s² · ≈ 2%': '0.22 מ׳/ש² · כ-2%', '0.0027 m/s² · 0.03%': '0.0027 מ׳/ש² · 0.03%',
  "the station's acceleration from topic 1": 'התאוצה של התחנה מנושא 1', '6,371 km': '6,371 ק״מ',
  'a plate 30 cm across': 'צלחת בקוטר 30 ס״מ', '30 cm': '30 ס״מ', '1 cm': '1 ס״מ', 'Gravity has no edge': 'לכבידה אין קצה',
  'it falls': 'היא נופלת', 'FREE FALL': 'נפילה חופשית', 'gravity is the only force': 'הכבידה היא הכוח היחיד',
  'dropped': 'נשמט', 'thrown sideways': 'נזרק הצידה', 'land together': 'נוחתים יחד', 'slower: closer': 'לאט יותר: קרוב יותר',
  '50 m': '50 מ׳', '20 m': '20 מ׳', '25 m/s': '25 מ׳/ש׳', "Newton's cannon": 'התותח של ניוטון', '7.66 km/s': '7.66 ק״מ/ש׳',
  'keeps falling': 'ממשיך ליפול', 'never lands': 'ולא נוחת', 'ORBIT': 'מסלול', 'a fall that keeps missing the Earth': 'נפילה שמחטיאה את כדור הארץ',
  'no engine': 'בלי מנוע', 'engine: to reach orbit': 'מנוע: כדי להגיע למסלול', 'not to stay in it': 'לא כדי להישאר בו',
  'weight at 420 km': 'המשקל בגובה 420 ק״מ', '88% of the weight on the ground': '88% מהמשקל על הקרקע',
  'gravity': 'כוח הכבידה', 'floor push': 'דחיפת הרצפה', 'cable cut': 'הכבל נקרע', 'unchanged': 'לא משתנה',
  'WEIGHTLESSNESS': 'חוסר משקל', 'not a lack of gravity: falling together': 'לא היעדר כבידה: נפילה משותפת',
  'an elevator falling sideways': 'מעלית שנופלת הצידה',
  'Without air, all bodies fall alike': 'בלי אוויר, כל הגופים נופלים באותה תאוצה', 'gravity falls with the distance squared': 'הכבידה קטנה עם ריבוע המרחק',
  "Gravity doesn't vanish in space": 'הכבידה לא נעלמת בחלל', '88% of it at the station': '88% ממנה בגובה התחנה',
  'An orbit: a fall that keeps missing': 'מסלול: נפילה שמחטיאה את כדור הארץ', 'weightlessness: falling together': 'חוסר משקל: נפילה משותפת',
  'one exact speed: a circle': 'מהירות אחת בדיוק: מעגל', 'Circular motion and satellite motion': 'תנועה מעגלית ותנועת לוויין'
});
const COL_G = C.b, COL_V = C.c, COL_A = C.d, COL_N = C.e;   // gravity (a force), velocity, acceleration, the floor's push
const SG = () => (HE ? -1 : 1);                            // +1 when the reading order runs to the right

/* ------------------------------------------------------------------ props */
function groundPatch(cx, y, w, moon) {    // a strip of ground with its top at y
  ctx.save(); rrect(cx - w / 2, y, w, 24, 8); ctx.fillStyle = moon ? '#4b505c' : hx(C.c, '40'); ctx.fill(); ctx.restore();
  line(cx - w / 2 + 6, y, cx + w / 2 - 6, y, moon ? '#a4a9b4' : C.c, 2);
  if (moon) [[-96, 10, 13], [44, 14, 9], [112, 8, 7]].forEach(([dx, dy, rr]) => { ctx.save(); ctx.beginPath(); ctx.ellipse(cx + dx, y + dy, rr, rr * 0.35, 0, 0, 2 * Math.PI); ctx.strokeStyle = '#a4a9b4'; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); });
}
function moonDisc(x, y, r) {
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#c9cdd6'); g.addColorStop(1, '#6d7384');
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill();
  ctx.fillStyle = 'rgba(40,44,56,.35)'; [[-0.3, -0.2, 0.22], [0.25, 0.15, 0.16], [-0.05, 0.4, 0.12]].forEach(([dx, dy, rr]) => { ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, rr * r, 0, 2 * Math.PI); ctx.fill(); });
  ctx.restore();
}
function ball(x, y, r, col, lbl) {        // a body with an italic label (m₁, m₂)
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r); g.addColorStop(0, hx(col, 'ee')); g.addColorStop(1, hx(col, '55'));
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = C.sky; ctx.fill(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = hx(col, 'cc'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  if (lbl) sym(lbl, x, y + 1, C.text, Math.min(30, r * 0.8));
}
function scaled(x, y, s, fn) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fn(); ctx.restore(); }
function personStand(x, fy, s) {          // a person standing, feet at (x, fy); about 150 s px tall
  ctx.save(); ctx.translate(x, fy); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.fillStyle = '#5f6f92'; rrect(-15, -70, 12, 70, 5); ctx.fill(); rrect(3, -70, 12, 70, 5); ctx.fill();            // legs
  ctx.fillStyle = C.ink2; rrect(-20, -128, 40, 64, 10); ctx.fill();                                                  // body
  ctx.strokeStyle = C.ink2; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-16, -120); ctx.lineTo(-24, -78); ctx.moveTo(16, -120); ctx.lineTo(24, -78); ctx.stroke();
  ctx.fillStyle = '#d6a68a'; ctx.beginPath(); ctx.arc(0, -146, 15, 0, 2 * Math.PI); ctx.fill();                      // head
  ctx.fillStyle = '#3a2c24'; ctx.beginPath(); ctx.arc(0, -150, 15, Math.PI * 1.05, Math.PI * 1.95); ctx.fill();
  ctx.restore();
}
function bathScale(x, y, val, hot) {      // a bathroom scale whose top is at y; the reading in its window
  ctx.save(); rrect(x - 58, y, 116, 20, 6); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  ctx.save(); rrect(x - 30, y + 3, 60, 14, 3); ctx.fillStyle = hot ? hx(C.star, '33') : '#060a17'; ctx.fill(); ctx.restore();
  text(val, x, y + 10.5, hot ? C.star : C.ok, '700 12px "Noto Sans Hebrew"');
}
function flameCrossed(x, y) { flame(x, y + 18, 0.9); crossMark(x, y, 2.1, C.d); }

/* ------------------------------------------------------------------ scene A: the hammer and the feather, g */
function dropMoon(t) {
  const cx = X(330), gy = 468, s = 1.6, hy = gy - 66 * s - 4, d = gy - 2 - hy - 46;
  groundPatch(cx, gy, 430, true);
  text(T('Moon · no air'), cx, 140, C.ink2, F.UI(26, 700));
  chip(T('Apollo 15 · 1971'), cx, 188, C.star);
  astronaut(cx, gy - 56 * s, s, 0, true);
  const t0 = cue('a1', 0) + 0.2, T1 = 1.35, u = clamp((t - t0) / T1), yy = d * u * u;
  hammerIcon(cx - 48 * s, hy + yy); featherIcon(cx + 48 * s, hy + yy);
  grp(fadeOut(t, t0, 0.3), () => { text(T('hammer'), cx - 48 * s - 26, hy + 22, C.ink2, F.SMALL, 'right'); text(T('feather'), cx + 48 * s + 20, hy + 22, C.ink2, F.SMALL, 'left'); });
  if (u >= 1) { puff(cx - 48 * s, gy - 2, t, t0 + T1); puff(cx + 48 * s, gy - 2, t, t0 + T1); }
  grp(fade(t, cue('a2', 0) - 0.15, 0.4), () => chip(T('together'), cx, gy + 66, C.ok));
}
function dropEarth(t) {
  const cx = X(950), gy = 468, top = 238, hxp = cx - 62, fxp = cx + 62;
  groundPatch(cx, gy, 430, false);
  text(T('Earth · with air'), cx, 140, C.ink2, F.UI(26, 700));
  line(cx - 132, gy, cx - 132, top - 22, C.ink2, 3); line(cx + 132, gy, cx + 132, top - 22, C.ink2, 3); line(cx - 146, top - 22, cx + 146, top - 22, C.ink2, 4);
  line(hxp, top - 22, hxp, top - 6, C.muted, 2); line(fxp, top - 22, fxp, top - 6, C.muted, 2);
  const t0 = cue('a2', 1) + 0.35, TH = 0.75, uh = clamp((t - t0) / TH);
  hammerIcon(hxp, top + (gy - 2 - 43 - top) * uh * uh);
  const tf = Math.max(0, t - t0), yf = Math.min(gy - 2 - 46, top + 44 * tf), sw = yf < gy - 48 ? 9 * Math.sin(tf * 3.1) : 0;
  featherIcon(fxp + sw, yf);
  if (uh >= 1) puff(hxp, gy - 2, t, t0 + TH);
  grp(fade(t, t0 + 0.6, 0.4), () => {
    for (let k = -1; k <= 1; k += 2) arrow(fxp + sw + 9 * k, yf + 74, fxp + sw + 9 * k, yf + 54, hx(C.a, 'cc'), 2.2);
    text(T('air'), fxp + sw + 30, yf + 66, C.a, F.SMALL, 'left');
    chip(T('the feather lags'), cx, gy + 66, COL_G);
  });
}
const STROBE = { y0: 136, k: 8.0, TF: 2.4 };
function strobeG(t) {
  const t0 = S('a3') + 0.45, xh = X(286), xf = X(366), xl = X(422), sg = SG();
  text(T('no air'), (xh + xf) / 2, 92, C.ink2, F.UI(22, 700));
  const u = clamp((t - t0) / STROBE.TF);
  for (let i = 1; i <= 3; i++) {
    const ti = t0 + STROBE.TF * i / 3, y = STROBE.y0 + STROBE.k * 4.905 * i * i;
    if (t < ti || (i === 3 && u >= 1)) continue;
    grp(0.38, () => { hammerIcon(xh, y); featherIcon(xf, y); });
  }
  for (let i = 1; i <= 3; i++) {
    const ti = t0 + STROBE.TF * i / 3, y = STROBE.y0 + STROBE.k * 4.905 * i * i;
    grp(fade(t, ti, 0.3), () => {
      line(xl - sg * 30, y + 22, xl - sg * 6, y + 22, C.muted, 1.5, [3, 4]);
      text(T(['after 1 s: 35 km/h', 'after 2 s: 71 km/h', 'after 3 s: 106 km/h'][i - 1]), xl, y + 22, C.text, F.UI(22, 600), AL('left'));
    });
  }
  const tt = 3 * u, y = STROBE.y0 + STROBE.k * 4.905 * tt * tt;
  hammerIcon(xh, y); featherIcon(xf, y);
  // the shared acceleration
  const cx = X(900);
  grp(fade(t, S('a3') + 0.4, 0.4), () => text(T('same acceleration for every body'), cx, 438, C.text, F.UI(26, 700)));
  grp(fade(t, cue('a3', 0) - 0.15, 0.4), () => { kicker(T('FREE-FALL ACCELERATION'), cx, 196, C.star); formulaCard(['g', '≈', '9.81', ' m/s²'], cx, 276, 62, C.text); });
  grp(fade(t, cue('a3', 1), 0.4), () => text(T("near the Earth's surface"), cx, 360, C.muted, F.UI(24, 600)));
}
function whySame(t) {
  const a4 = S('a4');
  kicker(T('WHY THE SAME?'), 640, 96, C.star);
  [[X(400), 'hammer', 'm = 1.32 kg', 'F = 12.9 N', 120], [X(880), 'feather', T('tiny mass'), T('tiny force'), 7]].forEach(([cx, nm, m, f, L], i) => {
    grp(fade(t, a4 + 0.15 + 0.15 * i, 0.4), () => {
      text(T(nm), cx, 150, C.ink2, F.UI(24, 700));
      scaled(cx, 176, 1.8, () => (i ? featherIcon(0, 0) : hammerIcon(0, 0)));
      chip(m, cx, 446, C.text);
    });
    grp(fade(t, cue('a4', 0) - 0.15 + 0.35 * i, 0.3), () => {
      arrowP(cx, 268, cx, 268 + L, smooth(t, cue('a4', 0) - 0.15 + 0.35 * i, 0.5), COL_G, 5);
      chip(f, cx + (cx < 640 ? -112 : 112), 318, COL_G);
    });
    grp(fade(t, cue('a4', 1) - 1.0 + 0.15 * i, 0.4), () => formulaCard(['a', '=', ['/', ['F'], ['m']], '=', 'g'], cx, 528, 34, C.text));
  });
  grp(fade(t, cue('a4', 0) + 1.1, 0.4), () => chip(T('force in proportion to mass'), 640, 382, COL_G));
  grp(fade(t, cue('a4', 1) - 0.2, 0.4), () => chip(T('same acceleration'), 640, 528, C.ok));
}
function sceneA(t) {
  grp(fadeOut(t, S('a3') - 0.2, 0.4), () => { dropMoon(t); grp(fade(t, cue('a2', 1) - 0.5, 0.4), () => dropEarth(t)); });
  if (t >= S('a3') - 0.1) grp(fade(t, S('a3') - 0.1, 0.4) * fadeOut(t, S('a4') - 0.15, 0.4), () => strobeG(t));
  if (t >= S('a4') - 0.1) grp(fade(t, S('a4') - 0.1, 0.4), () => whySame(t));
}

/* ------------------------------------------------------------------ scene B: the law of gravitation */
function appleMoon(t) {
  const cx = X(330), cy = 380, r = 112, sg = SG(), R = 300;
  earth(cx, cy, r);
  text(T('Earth'), cx, cy + r + 28, C.ink2, F.SMALL);
  const ta = cue('b1', 0) - 0.35;
  grp(fade(t, ta, 0.3), () => {
    const u = clamp((t - ta - 0.25) / 0.9), y = cy - r - 78 + 42 * u * u;
    appleIcon(cx, y);
    grp(fade(t, ta + 0.5, 0.3), () => arrow(cx + 28, y - 6, cx + 28, y + 40, COL_G, 3.5));
  });
  const tm = cue('b1', 1) - 0.35;
  grp(fade(t, tm, 0.5), () => {
    ctx.save(); ctx.strokeStyle = hx(C.ink2, '55'); ctx.lineWidth = 1.5; ctx.setLineDash([4, 7]); ctx.beginPath();
    for (let a = 40; a <= 116; a += 2) { const P = polar(cx, cy, R, sg * a * D2R); a === 40 ? ctx.moveTo(P[0], P[1]) : ctx.lineTo(P[0], P[1]); }
    ctx.stroke(); ctx.restore();
    const th = sg * (60 + 2.4 * Math.max(0, t - tm)) * D2R, P = polar(cx, cy, R, th), u = [(cx - P[0]) / R, (cy - P[1]) / R];
    moonDisc(P[0], P[1], 26);
    arrow(P[0] + u[0] * 32, P[1] + u[1] * 32, P[0] + u[0] * 100, P[1] + u[1] * 100, COL_G, 4);
    text(T('Moon'), P[0] + sg * 44, P[1] - 34, C.ink2, F.SMALL);
  });
  grp(fade(t, tm + 1.0, 0.4), () => chip(T('the same force'), X(860), 236, COL_G));
}
const B2 = { y: 340, x1: 300, D0: 230 };
function distK(t) { return 1 + smooth(t, cue('b3', 0) - 0.55, 0.9) + smooth(t, cue('b3', 1) - 0.45, 0.9); }
function twoMasses(t) {
  const y = B2.y, x1 = B2.x1, k = distK(t), x2 = x1 + B2.D0 * k, L = 118 / (k * k);
  ball(x1, y, 46, C.e, 'm₁'); ball(x2, y, 32, C.a, 'm₂');
  arrow(x1 + 50, y, x1 + 50 + L, y, COL_G, 4.5); arrow(x2 - 36, y, x2 - 36 - L, y, COL_G, 4.5);
  grp(fade(t, S('b2') - 0.2, 0.4), () => {
    dim(x1, y + 76, x2, y + 76, 1, k < 1.5 ? 'r' : k < 2.5 ? '2r' : '3r', (x1 + x2) / 2, y + 104, 'center', F_SYM, C.ink2);
    const lb = k < 1.5 ? 'F' : k < 2.5 ? 'F/4' : 'F/9';
    chip(lb, (x1 + 50 + x2 - 36) / 2, y - 64, COL_G);
  });
  grp(fade(t, cue('b1', 2) + 0.2, 0.4) * fadeOut(t, S('b2') - 0.2, 0.3), () => text(T('any two bodies'), 640, y + 112, C.text, F.UI(26, 700)));
}
function lawCard(t) {
  formulaCard(['F', '=', ['/', ['G', 'm', '_1', 'm', '_2'], ['r', '^2']]], 640, 182, 46, C.text);
  grp(fade(t, cue('b2', 0) - 0.1, 0.4), () => text(T('grows with each mass'), 640, 486, C.text, F.UI(24, 700)));
  grp(fade(t, cue('b2', 1) - 0.1, 0.4), () => text(T('falls with the distance squared'), 640, 528, C.star, F.UI(24, 700)));
}
function tinyG(t) {
  const b4 = S('b4'), lx = X(330), rx = X(930);
  grp(fade(t, b4 - 0.1, 0.4), () => {
    formulaCard(['G', '=', '6.674', '×', '10', '^−11'], lx, 186, 42, C.text);
    text(T('in SI units'), lx, 246, C.muted, F.SMALL);
    saticon(lx - 74, 336, 1.5, 0); saticon(lx + 74, 336, 1.5, 0);
    arrow(lx - 30, 336, lx - 24, 336, COL_G, 2.4); arrow(lx + 30, 336, lx + 24, 336, COL_G, 2.4);
    text(T('1 t'), lx - 74, 370, C.ink2, F.SMALL); text(T('1 t'), lx + 74, 370, C.ink2, F.SMALL);
    dim(lx - 74, 400, lx + 74, 400, 1, T('10 m'), lx, 424, 'center', F.SN(20), C.ink2);
    text(T('less than a millionth of a newton'), lx, 474, COL_G, F.UI(24, 700));
  });
  grp(fade(t, cue('b4', 0) - 0.35, 0.5), () => {
    const cy = 404, r = 120;
    earth(rx, cy, r); appleIcon(rx, cy - r - 22);
    arrow(rx + 30, cy - r - 36, rx + 30, cy - r + 50, COL_G, 6);
    formulaCard(['M', '≈', '6', '×', '10', '^24', ' kg'], rx, 194, 40, C.text);
  });
}
function cancelMass(t) {
  const b5 = S('b5'), cx = 640, sz = 50, y = 206;
  const A = mRow(['m', 'a'], sz), EQ = mRow(['='], sz), FR = mBox(['/', ['G', 'M', 'm'], ['r', '^2']], sz), w = A.w + EQ.w + FR.w, x0 = cx - w / 2;
  grp(fade(t, b5 - 0.1, 0.4), () => {
    A.draw(x0, y, C.text); EQ.draw(x0 + A.w, y, C.text); FR.draw(x0 + A.w + EQ.w, y, C.text);
    const p = smooth(t, cue('b5', 0) - 0.1, 0.5);
    if (p > 0) {
      const mw = mRow(['m'], sz).w, by = y + sz * 0.3;
      partLine(x0 + 2, by - 3, x0 + mw - 2, by - sz * 0.48, p, COL_A, 3.5);
      const nsz = sz * 0.92, nr = mRow(['G', 'M', 'm'], nsz), dr = mRow(['r', '^2'], nsz), fw = Math.max(nr.w, dr.w) + sz * 0.36;
      const nx = x0 + A.w + EQ.w + (fw - nr.w) / 2 + mRow(['G', 'M'], nsz).w, nby = y - sz * 0.16 - nr.dn + nsz * 0.3, mw2 = mRow(['m'], nsz).w;
      partLine(nx + 2, nby - 3, nx + mw2 - 2, nby - nsz * 0.48, p, COL_A, 3.5);
      grp(fade(t, cue('b5', 0) + 0.2, 0.4), () => text(T("the falling body's mass cancels"), cx, 290, COL_A, F.UI(24, 700)));
    }
  });
  grp(fade(t, cue('b5', 0) + 0.8, 0.5), () => formulaCard(['g', '=', ['/', ['G', 'M'], ['r', '^2']]], cx, 384, 60, C.star));
  grp(fade(t, cue('b5', 1) - 0.15, 0.4), () => {
    const sx = X(470), tx0 = X(500);
    sym('M', sx, 498, C.text, 30); text(T("the Earth's mass"), tx0, 498, C.ink2, F.UI(24, 600), AL('left'));
    sym('r', sx, 540, C.text, 30); text(T("distance from the Earth's center"), tx0, 540, C.ink2, F.UI(24, 600), AL('left'));
  });
}
function sceneB(t) {
  kicker(T('THE LAW OF GRAVITATION'), 640, 96, C.star);
  const any = cue('b1', 2);
  if (t < any + 0.6) grp(fadeOut(t, any - 0.1, 0.5), () => appleMoon(t));
  if (t >= any - 0.1 && t < S('b4') + 0.4) grp(fade(t, any - 0.1, 0.5) * fadeOut(t, S('b4') - 0.15, 0.4), () => { twoMasses(t); grp(fade(t, S('b2') - 0.3, 0.4), () => lawCard(t)); });
  if (t >= S('b4') - 0.2 && t < S('b5') + 0.4) grp(fadeOut(t, S('b5') - 0.15, 0.4), () => tinyG(t));
  if (t >= S('b5') - 0.2) cancelMass(t);
}

/* ------------------------------------------------------------------ scene C: gravity at a satellite's height */
const C3 = { cy: 334, r: 205 };
function stationAngle(t) { return SG() * (24 + 0.9 * (t - S('T2'))) * D2R; }
function earthToScale(t) {
  const cx = X(330), cy = C3.cy, r = C3.r, rs = r * K_ISS, sg = SG(), plate = smooth(t, cue('c2', 1) - 0.2, 0.7);
  earth(cx, cy, r);
  if (plate > 0) grp(plate, () => { circle(cx, cy, r * 0.8, hx(C.text, '55'), 2); circle(cx, cy, r - 2, hx(C.text, '77'), 3); });
  circle(cx, cy, rs, hx(C.star, '77'), 1.3, [3, 5]);
  const th = stationAngle(t), P = polar(cx, cy, rs, th), o = [(P[0] - cx) / rs, (P[1] - cy) / rs];
  saticon(P[0], P[1], 0.9, th); sat(P[0], P[1], 1);
  // c1: no gravity up here? 88 % of it
  const e88 = cue('c1', 0);
  grp(fade(t, S('c1') + 0.3, 0.4) * fadeOut(t, e88 - 0.1, 0.3), () => text(T('no gravity up here?'), P[0] + sg * 36, P[1] + 4, C.text, F.UI(24, 700), AL('left')));
  grp(fade(t, e88 - 0.1, 0.4) * fadeOut(t, S('c2') - 0.1, 0.4), () => {
    const ph = -sg * 38 * D2R, G = polar(cx, cy, r, ph), ug = [(cx - G[0]) / r, (cy - G[1]) / r], us = [-o[0], -o[1]];
    arrowP(G[0], G[1], G[0] + ug[0] * 100, G[1] + ug[1] * 100, smooth(t, e88 - 0.1, 0.5), COL_G, 4);
    arrowP(P[0], P[1], P[0] + us[0] * 88, P[1] + us[1] * 88, smooth(t, e88 + 0.3, 0.5), COL_G, 4);
    grp(fade(t, e88 + 0.2, 0.3), () => pad('100%', G[0] - ug[0] * 40, G[1] - ug[1] * 40, F.SN(26), COL_G));
    grp(fade(t, e88 + 0.6, 0.3), () => pad('88%', P[0] + o[0] * 44, P[1] + o[1] * 44, F.SN(26), COL_G));
  });
  // c2: the distance from the centre; the plate
  const c2c = S('c2') + 0.3;
  grp(fade(t, c2c - 0.1, 0.4) * fadeOut(t, S('T3') - 0.4, 0.4), () => {
    const ph = -sg * 34 * D2R, G = polar(cx, cy, r, ph), Q = polar(cx, cy, rs, ph);
    arrowP(cx, cy, G[0], G[1], smooth(t, c2c - 0.1, 0.6), C.text, 2.5);
    dot(cx, cy, 4, C.text);
    grp(fade(t, c2c + 0.4, 0.3) * (1 - plate), () => pad(T('6,371 km'), (cx + G[0]) / 2 - sg * 26, (cy + G[1]) / 2 - 20, F.SN(22), C.text));
    grp(fade(t, c2c + 0.7, 0.3), () => {
      line(G[0], G[1], Q[0], Q[1], C.star, 3);
      const lx = Q[0] - sg * 70, ly = Q[1] - 34;
      line(Q[0] - sg * 4, Q[1] - 4, lx + sg * 26, ly + 10, hx(C.star, 'aa'), 1.2);
      grp(1 - plate, () => pad(T('420 km'), lx, ly, F.SN(22), C.star));
      grp(plate, () => pad(T('1 cm'), lx, ly, F.SN(22), C.star));
    });
  });
  grp(plate * fadeOut(t, S('T3') - 0.4, 0.4), () => {
    dim(cx - r, cy + r + 24, cx + r, cy + r + 24, 1, T('a plate 30 cm across'), cx, cy + r + 24, 'center', F.SN(22), C.text);
  });
}
const GROWS = [['ground', '0 km', 9.82, '9.82 m/s² · 100%'], ['space station', '420 km', 8.64, '8.64 m/s² · 88%'],
  ['GPS satellites', '20,200 km', 0.56, '0.56 m/s² · ≈ 6%'], ['far communication satellites', '35,786 km', 0.22, '0.22 m/s² · ≈ 2%'],
  ['the Moon', '≈ 378,000 km', 0.0027, '0.0027 m/s² · 0.03%']];
function gBars(t) {
  const bx = X(660), y0 = 150, dy = 80, Lmax = 330, sg = SG();
  const st = [cue('c1', 0) + 0.1, cue('c1', 0) + 0.7, cue('c3', 0) - 0.15, cue('c3', 0) + 0.8, cue('c3', 1) - 0.15];
  GROWS.forEach(([nm, h, g, val], i) => {
    const y = y0 + i * dy, a = fade(t, st[i], 0.4); if (a <= 0) return;
    grp(a, () => {
      const nf = F.UI(22, 700), nw = measure(T(nm), nf);
      text(T(nm), bx, y - 16, i === 1 ? C.star : C.text, nf, AL('left'));
      text(T(h), bx + sg * (nw + 14), y - 15, C.muted, F.UI(19, 600), AL('left'));
      const L = Math.max(3, Lmax * g / 9.82) * smooth(t, st[i], 0.7);
      ctx.save(); ctx.fillStyle = i === 1 ? hx(C.star, 'dd') : hx(COL_G, 'bb'); rrect(HE ? bx - L : bx, y + 4, Math.max(L, 1), 18, 4); ctx.fill(); ctx.restore();
      text(T(val), bx + sg * (Math.max(L, 3) + 12), y + 13, C.text, F.SN(19), AL('left'));
    });
  });
  const bc = X(880);
  grp(fade(t, cue('c1', 1) - 0.15, 0.4) * fadeOut(t, cue('c3', 0) - 0.4, 0.4), () => chip(T("the station's acceleration from topic 1"), bc, 300, C.star));
  grp(fade(t, cue('c3', 2) - 0.15, 0.5), () => text(T('Gravity has no edge'), bc, 566, C.star, F.UI(34, 700)));
}
function sceneC(t) {
  kicker(T("GRAVITY AT A SATELLITE'S HEIGHT"), 640, 70, C.star);
  earthToScale(t); gBars(t);
}

/* ------------------------------------------------------------------ scene D: free fall, a sideways throw, Newton's cannon */
function stationFalls(t) {
  const cx = 640, cy = 352, r = 176, rs = r * K_ISS, sg = SG(), th = sg * (18 + 4 * (t - S('T3'))) * D2R;
  earth(cx, cy, r); circle(cx, cy, rs, hx(C.star, '66'), 1.3, [3, 5]);
  const P = polar(cx, cy, rs, th), u = [(cx - P[0]) / rs, (cy - P[1]) / rs];
  saticon(P[0], P[1], 1.1, th); sat(P[0], P[1], 1);
  const td = cue('d1', 0);
  grp(fadeOut(t, td - 0.1, 0.3), () => { const p = pop(t, S('d1') + 0.4, 0.4); popAt(p, P[0] - u[0] * 46, P[1] - u[1] * 46, () => text('?', P[0] - u[0] * 46, P[1] - u[1] * 46, C.star, F.DISP(64))); });
  grp(fade(t, td - 0.1, 0.3), () => {
    arrowP(P[0], P[1], P[0] + u[0] * 76, P[1] + u[1] * 76, smooth(t, td - 0.1, 0.5), COL_A, 4.5);
    chip(T('it falls'), P[0] - u[0] * 58 + sg * 40, P[1] - u[1] * 58 - 16, COL_A);
  });
  grp(fade(t, cue('d1', 1) - 0.1, 0.4), () => {
    card(640 - 300, 64, 600, 74, null, 'e6');
    text(T('FREE FALL'), 640, 88, C.star, F.NUM(30), 'center', { ls: '0.1em' });
    text(T('gravity is the only force'), 640, 118, C.text, F.UI(22, 600));
  });
}
const TW = { gy: 500, top: 236, TF: 1.45, dx: 667 };
function towerThrow(t) {
  const sg = SG(), ex = X(236), gy = TW.gy, top = TW.top, t0 = cue('d2', 0) + 0.1;
  ctx.save(); const g = ctx.createLinearGradient(0, gy, 0, gy + 90); g.addColorStop(0, hx(C.c, '30')); g.addColorStop(1, hx(C.c, '00'));
  ctx.fillStyle = g; ctx.fillRect(0, gy, W, 90); ctx.restore(); line(0, gy, W, gy, C.c, 2);
  ctx.save(); ctx.fillStyle = C.panel3; ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; const tx0 = HE ? ex : ex - 64;
  ctx.fillRect(tx0, top, 64, gy - top); ctx.strokeRect(tx0, top, 64, gy - top); ctx.restore();
  for (let k = 1; k < 6; k++) line(tx0 + 6, top + k * (gy - top) / 6, tx0 + 58, top + k * (gy - top) / 6, hx(C.ink2, '44'), 1.2);
  const ya = (u) => top - 11 + (gy - 11 - (top - 11)) * u * u, xa = ex + sg * 12, xb = (u, f) => ex + sg * (12 + TW.dx * f * u);
  const u = clamp((t - t0) / TW.TF);
  // the slower throw (d2, third cue): same fall, closer
  grp(fade(t, cue('d2', 2) - 0.2, 0.4), () => {
    ctx.save(); ctx.strokeStyle = hx(C.ink2, '99'); ctx.lineWidth = 1.6; ctx.setLineDash([4, 6]); ctx.beginPath();
    for (let i = 0; i <= 30; i++) { const v = i / 30; i ? ctx.lineTo(xb(v, 0.5), ya(v)) : ctx.moveTo(xb(v, 0.5), ya(v)); } ctx.stroke(); ctx.restore();
    dot(xb(1, 0.5), gy - 11, 9, hx(C.ink2, 'aa'));
    text(T('slower: closer'), xb(1, 0.5), gy + 30, C.ink2, F.UI(20, 600));
  });
  // ghosts at quarter times, with the shared heights
  for (let k = 1; k <= 3; k++) {
    const v = k / 4; if (u < v) continue;
    line(xa, ya(v), xb(v, 1), ya(v), hx(C.text, '44'), 1.2, [3, 5]);
    dot(xa, ya(v), 9, hx(C.text, '55')); dot(xb(v, 1), ya(v), 9, hx(C.star, '66'));
  }
  if (u > 0) { ctx.save(); ctx.strokeStyle = hx(C.star, '88'); ctx.lineWidth = 1.6; ctx.setLineDash([2, 5]); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const v = u * i / 40; i ? ctx.lineTo(xb(v, 1), ya(v)) : ctx.moveTo(xb(v, 1), ya(v)); } ctx.stroke(); ctx.restore(); }
  dot(xa, ya(u), 10, C.text); dot(xb(u, 1), ya(u), 10, C.star);
  if (u >= 1) { puff(xa, gy, t, t0 + TW.TF, C.text); puff(xb(1, 1), gy, t, t0 + TW.TF, C.star); }
  grp(fade(t, t0 - 0.2, 0.3) * fadeOut(t, t0 + 1.0, 0.4), () => {
    text(T('dropped'), xa + sg * 8, top - 46, C.text, F.UI(22, 700), AL('right'));
    text(T('thrown sideways'), xa + sg * 40, top - 46, C.star, F.UI(22, 700), AL('left'));
    arrow(xa + sg * 26, top - 12, xa + sg * 86, top - 12, COL_V, 3.5);
  });
  grp(fade(t, cue('d2', 1) - 0.1, 0.4), () => chip(T('land together'), X(700), 150, C.ok));
  grp(fade(t, cue('d2', 2) + 0.3, 0.4), () => {
    dim(xa, gy + 64, xb(1, 1), gy + 64, 1, T('50 m'), (xa + xb(1, 1)) / 2 + sg * 120, gy + 64, 'center', F.SN(20), C.star);
    const hx0 = HE ? tx0 + 64 + 22 : tx0 - 22;
    dim(hx0, top, hx0, gy, 1, T('20 m'), hx0 - sg * 8, (top + gy) / 2, AL('right'), F.SN(20), C.ink2);
    text(T('25 m/s'), xa + sg * 56, top - 40, C.star, F.SN(22), 'center');
    arrow(xa + sg * 26, top - 14, xa + sg * 86, top - 14, COL_V, 3);
  });
}
/* Newton's cannon: Kepler paths as in the chapter opening video */
const EC = { cx: 640, cy: 374, r: 158 }, R0 = 1.24;
const SHOTS = [{ f: 0.55 }, { f: 0.8 }, { f: 0.93 }];
let SEC = 1, W4 = 1;
function orbitPath(f) {           // r(th) = p / (1 - e cos th), launched horizontally at th = 0, r = R0; time from dth/dtau = h / r^2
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
function shotTimes() { return [cue('d3', 1) - 0.15, cue('d3', 1) + 1.15, cue('d3', 2) - 0.15, cue('d4', 0) - 0.1]; }
function cannonInit() { SHOTS.forEach((s) => { s.pts = orbitPath(s.f); }); SEC = 1.3 / SHOTS[0].pts[SHOTS[0].pts.length - 1][0]; W4 = 2 * Math.PI / 6.5; }
function cannonScene(t) {
  const cx = EC.cx, cy = EC.cy, sg = SG(), st = shotTimes(), M = [cx, cy - EC.r * R0], rr = EC.r * R0;
  earth(cx, cy, EC.r);
  ctx.save(); if (HE) { ctx.translate(2 * cx, 0); ctx.scale(-1, 1); }   // the shots fly in reading order
  mountain(cx, cy, EC.r, EC.r * (R0 - 1) - 9, 0.34); cannon(cx + 2, M[1]);
  const trailA = fadeOut(t, st[3] + 1.2, 0.6);
  SHOTS.forEach((s, k) => {
    if (t < st[k]) return;
    const [th, r, landed] = onPath(s.pts, (t - st[k]) / SEC);
    grp(trailA * 0.85, () => {
      ctx.save(); ctx.strokeStyle = hx(C.ink2, 'aa'); ctx.lineWidth = 1.8; ctx.setLineDash([4, 6]); ctx.beginPath();
      for (const q of s.pts) { if (q[1] > th) break; const P = polar(cx, cy, EC.r * q[2], q[1]); q === s.pts[0] ? ctx.moveTo(P[0], P[1]) : ctx.lineTo(P[0], P[1]); }
      const B = polar(cx, cy, EC.r * r, th); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.restore();
    });
    const B = polar(cx, cy, EC.r * r, th);
    if (!landed) dot(B[0], B[1], 5.5, C.star);
    else { puff(B[0], B[1], t, st[k] + s.pts[s.pts.length - 1][0] * SEC, C.b); grp(trailA, () => dot(B[0], B[1], 4, hx(C.b, 'cc'))); }
    grp(1 - lin(t, st[k], 0.25), () => dot(cx + 6, M[1], 9, hx(C.flare, 'cc')));
  });
  // the fourth shot: 7.66 km/s, all the way round, again and again
  let B4 = null, th4 = 0;
  if (t >= st[3]) {
    th4 = W4 * (t - st[3]);
    grp(1 - lin(t, st[3], 0.25), () => dot(cx + 6, M[1], 9, hx(C.flare, 'cc')));
    const ga = smooth(t, cue('d4', 2) - 0.2, 0.6);
    ctx.save(); ctx.strokeStyle = mix(C.ink2, C.star, ga); ctx.lineWidth = 1.8 + 1.2 * ga; if (ga < 1) ctx.setLineDash([4, 6]);
    ctx.beginPath(); ctx.arc(cx, cy, rr, -Math.PI / 2, -Math.PI / 2 + Math.min(th4, 2 * Math.PI)); ctx.stroke(); ctx.restore();
    B4 = polar(cx, cy, rr, th4);
  }
  ctx.restore();
  if (B4) {                        // drawn unmirrored, at the mirrored place
    const B = HE ? [2 * cx - B4[0], B4[1]] : B4, u = [(cx - B[0]) / rr, (cy - B[1]) / rr];
    grp(fade(t, st[3] + 1.2, 0.4), () => arrow(B[0], B[1], B[0] + u[0] * 62, B[1] + u[1] * 62, COL_A, 4));
    dot(B[0], B[1], 6, C.star);
    grp(fade(t, S('d5') - 0.1, 0.4), () => { const q = [B[0] - u[0] * 36, B[1] - u[1] * 36]; flameCrossed(q[0], q[1]); });
  }
  grp(fade(t, cue('d3', 0) - 0.15, 0.4) * fadeOut(t, st[3] - 0.2, 0.4), () => text(T("Newton's cannon"), cx, M[1] - 50, C.star, F.UI(28, 700)));
  grp(fade(t, st[3], 0.4), () => chip(T('7.66 km/s'), cx + sg * 160, M[1] - 74, C.star));
  grp(fade(t, cue('d4', 1) - 0.15, 0.4) * fadeOut(t, cue('d4', 2) - 0.2, 0.3), () => { text(T('keeps falling'), cx, cy - 18, C.text, F.UI(28, 700)); text(T('never lands'), cx, cy + 22, C.ink2, F.UI(24, 600)); });
  grp(fade(t, cue('d4', 2) - 0.15, 0.4), () => { text(T('ORBIT'), cx, cy - 14, C.star, F.DISP(76)); text(T('a fall that keeps missing the Earth'), cx, cy + 40, C.text, F.UI(19, 600)); });
  // d5: no engine to stay there
  const lx = X(1044);
  grp(fade(t, S('d5') + 0.2, 0.4), () => chip(T('no engine'), lx, 248, C.d));
  grp(fade(t, cue('d5', 0) - 0.15, 0.4), () => {
    checkMark(X(924), 318, 1.2, C.ok); text(T('engine: to reach orbit'), X(948), 319, C.text, F.UI(22, 600), AL('left'));
    crossMark(X(924), 364, 1.1, C.d); text(T('not to stay in it'), X(948), 365, C.text, F.UI(22, 600), AL('left'));
  });
}
function sceneD(t) {
  if (t < S('d2')) grp(fadeOut(t, S('d2') - 0.45, 0.35), () => stationFalls(t));
  if (t >= S('d2') - 0.1 && t < S('d3')) grp(fade(t, S('d2') - 0.1, 0.4) * fadeOut(t, S('d3') - 0.45, 0.35), () => towerThrow(t));
  if (t >= S('d3') - 0.1) grp(fade(t, S('d3') - 0.1, 0.4), () => cannonScene(t));
}

/* ------------------------------------------------------------------ scene E: weightlessness, three things, the next topic */
function cabinFloat(t) {
  const cx = X(420), cy = 330, w = 420, h = 250, x0 = cx - w / 2, y0 = cy - h / 2 - 20, tt = t - S('e1');
  ctx.save(); rrect(x0, y0, w, h, 60); ctx.fillStyle = hx(C.panel3, 'ee'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  [x0 + 70, x0 + w - 70].forEach((x) => { circle(x, y0 + 60, 16, C.ink2, 2); dot(x, y0 + 60, 14, '#060a17'); });
  const ax = cx + 8 * Math.sin(tt * 0.9), ay = cy - 24 + 6 * Math.sin(tt * 1.3);
  astronaut(ax, ay, 1.0, 0.45 + 0.12 * Math.sin(tt * 0.7), false);
  const te = cue('e1', 0);
  grp(fade(t, te - 0.15, 0.3), () => { arrowP(ax, ay + 10, ax, ay + 10 + 84, smooth(t, te - 0.15, 0.5), COL_G, 5); chip('691 N', ax + 96, ay + 64, COL_G); });
  const rx = X(930);
  grp(fade(t, te - 0.3, 0.4), () => chip('m = 80 kg', rx, 214, C.text));
  grp(fade(t, te + 0.3, 0.4), () => readout(T('weight at 420 km'), '691 N', rx, 320, COL_G, 300));
  grp(fade(t, te + 0.9, 0.4), () => text(T('88% of the weight on the ground'), rx, 410, C.ink2, F.UI(22, 600)));
}
function elevator(t) {
  const cx = X(400), sg = SG(), tc = cue('e2', 1) + 0.25, fall = t > tc ? Math.min(40, 0.5 * 300 * (t - tc) * (t - tc)) : 0;
  const top = 150 + fall, fl = 476 + fall, N = 1 - lin(t, tc, 0.15), hot = t >= cue('e2', 2) - 0.1;
  // the cable, cut at tc
  if (t < tc) line(cx, 30, cx, top, C.ink2, 3);
  else {
    line(cx, 30, cx, 108, C.ink2, 3); line(cx, top - 26, cx, top, C.ink2, 3);
    grp(1 - lin(t, tc, 0.5), () => { for (let k = 0; k < 6; k++) { const a = k * 1.05, d = 10 + 40 * lin(t, tc, 0.5); dot(cx + Math.cos(a) * d, 116 + Math.sin(a) * d * 0.6, 2.2, C.star); } });
    for (let k = 0; k < 3; k++) line(cx - 90 + k * 90, top - 30 - 30 * ((t * 2 + k * 0.3) % 1), cx - 90 + k * 90, top - 8 - 30 * ((t * 2 + k * 0.3) % 1), hx(C.ink2, '55'), 2);
  }
  ctx.save(); rrect(cx - 130, top, 260, fl - top + 14, 8); ctx.fillStyle = hx(C.panel3, 'cc'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2.2; ctx.stroke(); ctx.restore();
  line(cx - 124, fl, cx + 124, fl, C.ink2, 3);
  bathScale(cx, fl - 20, Math.round(785 * N) + ' N', hot);
  personStand(cx, fl - 20, 1.0);
  const pc = fl - 20 - 92;
  grp(fade(t, S('e2') + 0.2, 0.4), () => { arrow(cx + 4, pc, cx + 4, pc + 94, COL_G, 5); });
  grp(fade(t, cue('e2', 0) - 0.15, 0.3), () => { if (N > 0.02) arrow(cx - 34, fl - 20, cx - 34, fl - 20 - 94 * N, COL_N, 5); });
  grp(fade(t, tc - 0.1, 0.3) * fadeOut(t, tc + 2.2, 0.4), () => chip(T('cable cut'), cx + sg * 170, 96, C.star));
  // the two forces, side by side
  const rx = X(900);
  grp(fade(t, S('e2') + 0.3, 0.4), () => readout(T('gravity'), '785 N', rx, 236, COL_G, 260));
  grp(fade(t, tc + 0.5, 0.4), () => text(T('unchanged'), rx, 300, COL_G, F.UI(20, 700)));
  grp(fade(t, cue('e2', 0) - 0.15, 0.4), () => readout(T('floor push'), Math.round(785 * N) + ' N', rx, 392, hot ? C.star : COL_N, 260));
}
function weightless(t) {
  const e3 = S('e3');
  grp(fade(t, e3 - 0.1, 0.4), () => {
    text(T('WEIGHTLESSNESS'), 640, 116, C.star, F.DISP(84));
    grp(fade(t, cue('e3', 0) + 0.3, 0.4), () => text(T('not a lack of gravity: falling together'), 640, 180, C.text, F.UI(28, 600)));
  });
  grp(fade(t, cue('e3', 1) - 0.2, 0.5), () => {
    const cx = 640, cy = 404, r = 92, R = 150, th = SG() * 2 * Math.PI * (t - cue('e3', 1)) / 10, P = polar(cx, cy, R, th);
    circle(cx, cy, R, hx(C.ink2, '55'), 1.5, [4, 7]); earth(cx, cy, r);
    const u = [(cx - P[0]) / R, (cy - P[1]) / R], v = [SG() * Math.cos(th), SG() * Math.sin(th)];
    arrow(P[0], P[1], P[0] + v[0] * 70, P[1] + v[1] * 70, COL_V, 4); arrow(P[0], P[1], P[0] + u[0] * 52, P[1] + u[1] * 52, COL_A, 4);
    saticon(P[0], P[1], 1.0, th); sat(P[0], P[1], 1);
    text(T('an elevator falling sideways'), X(872), 404, C.text, F.UI(24, 700), AL('left'));
  });
}
function sceneE(t) {
  if (t < S('e2') + 0.4) grp(fadeOut(t, S('e2') - 0.15, 0.4), () => cabinFloat(t));
  if (t >= S('e2') - 0.2 && t < S('e3') + 0.4) grp(fade(t, S('e2') - 0.2, 0.4) * fadeOut(t, S('e3') - 0.15, 0.4), () => elevator(t));
  if (t >= S('e3') - 0.2 && t < S('e4') + 0.4) grp(fadeOut(t, S('e4') - 0.15, 0.4), () => weightless(t));
  const sg = SG(), items = [
    (x, y) => {
      itemText('Without air, all bodies fall alike', x, y - 18, C.text, 30);
      itemText('gravity falls with the distance squared', x, y + 26, C.ink2, 24);
      const ix = X(1130); hammerIcon(ix - 18, y - 30); featherIcon(ix + 18, y - 30);
    },
    (x, y) => {
      itemText("Gravity doesn't vanish in space", x, y - 18, C.text, 30);
      itemText('88% of it at the station', x, y + 26, C.ink2, 24);
      const ix = X(1150), L = 88; ctx.save(); ctx.fillStyle = hx(C.star, 'dd'); rrect(HE ? ix : ix - L, y - 9, L, 18, 4); ctx.fill(); ctx.restore();
      ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.5; rrect(HE ? ix : ix - 100, y - 9, 100, 18, 4); ctx.stroke(); ctx.restore();
    },
    (x, y) => {
      itemText('An orbit: a fall that keeps missing', x, y - 18, C.text, 30);
      itemText('weightlessness: falling together', x, y + 26, C.ink2, 24);
      const ix = X(1120); circle(ix, y, 34, hx(C.star, 'aa'), 2, [3, 4]); earth(ix, y, 16); dot(ix + 24, y - 24, 4, C.star);
    }
  ];
  takeaways(t, S('e4') - 0.1, S('e8') + 0.2, items, [S('e5'), S('e6'), S('e7')]);
  // the question that leads to topic 4
  grp(fade(t, S('e8') + 0.2, 0.6), () => {
    const cx = 640, cy = 290, r = 88, R = 160, th = sg * 2 * Math.PI * (t - S('e8')) / 9, P = polar(cx, cy, R, th);
    circle(cx, cy, R, hx(C.star, '88'), 2); earth(cx, cy, r);
    const u = [(cx - P[0]) / R, (cy - P[1]) / R], v = [sg * Math.cos(th), sg * Math.sin(th)];
    arrow(P[0], P[1], P[0] + v[0] * 84, P[1] + v[1] * 84, COL_V, 4);
    arrow(P[0], P[1], P[0] + u[0] * 52, P[1] + u[1] * 52, COL_A, 4);
    sat(P[0], P[1], 1);
    grp(fade(t, S('e8') + 0.6, 0.4), () => chip(T('one exact speed: a circle'), X(1010), 210, C.text));
    grp(fade(t, cue('e8', 0) - 0.1, 0.4), () => text('?', P[0] - u[0] * 40 - v[0] * 40, P[1] - u[1] * 40 - v[1] * 40, C.star, F.DISP(60)));
    nextUp(t, cue('e8', 1), 'NEXT TOPIC', 'Circular motion and satellite motion', 500);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    cannonInit();
    TAGS.push([S('b1') + 0.3, cue('b1', 2) + 0.3, ['not to scale']]);
    TAGS.push([S('T2') + 0.3, S('T3'), ['altitude to scale']]);
    TAGS.push([S('T3') + 0.3, S('d2'), ['altitude to scale']]);
    TAGS.push([S('d3'), S('T4'), ['not to scale']]);
    TAGS.push([cue('e3', 1), S('e4'), ['not to scale']]);
    TAGS.push([S('e8') + 0.3, DUR, ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) topicTitle(t, 0.3, S('a1') - 0.1, 'CHAPTER 1 · TOPIC 3 · SUMMARY', 'Gravity and free fall', 'How can you fall without reaching the ground?');
    if (t >= S('a1') - 0.3 && t < S('T1') + 0.6) grp(fade(t, S('a1') - 0.3, 0.4) * fadeOut(t, S('T1'), 0.5), () => sceneA(t));
    if (t >= S('T1') + 0.2 && t < S('T2') + 0.6) grp(fade(t, S('T1') + 0.2, 0.5) * fadeOut(t, S('T2'), 0.5), () => sceneB(t));
    if (t >= S('T2') + 0.2 && t < S('T3') + 0.6) grp(fade(t, S('T2') + 0.2, 0.5) * fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t >= S('T3') + 0.2 && t < S('T4') + 0.6) grp(fade(t, S('T3') + 0.2, 0.5) * fadeOut(t, S('T4'), 0.5), () => sceneD(t));
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => sceneE(t));
  }
});
window.VIDEO = VIDEO;
