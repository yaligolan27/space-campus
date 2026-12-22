/* Chapter 6, topic 2 summary video (how the Earth turns, and a direction that does not move): the scenes, on hq.js, space3d.js and ch06_kit.js.
   Storyboard: courses/apollo/chapters/06-time-frames-attitude/videos/plan.md (ch06_t2), drawn in the look of hq.js. Names here start with a62.
   One picture carries the video: the Earth from above its north pole. It turns counter-clockwise, and it goes counter-clockwise around the Sun.
   Angles in these views are counter-clockwise from the right of the frame (a62pt), so east is always counter-clockwise. In the views from the
   side the axes are those of the ecliptic (a62e): X to the vernal equinox, Y to the Sun of June, Z the perpendicular to the orbit plane; the
   direction from the Earth to the Sun at longitude L is (cos L, sin L, 0), and the Earth is on the other side of the Sun. */
'use strict';
Object.assign(DICT, {
  'Chapter 6 · Topic 2 · Summary': 'פרק 6 · נושא 2 · סיכום', "The Earth's rotation,": 'סיבוב כדור הארץ,', 'the seasons and': 'עונות השנה', 'the vernal equinox': 'ונקודת האביב',
  'It turns. Relative to what?': 'מסתובב. ביחס למה?', 'A direction that does not move?': 'כיוון שלא זז?',
  'one full turn': 'סיבוב שלם', 'the same star': 'אותו כוכב', 'not noon yet': 'עדיין לא צהריים', 'noon': 'צהריים', 'angles exaggerated': 'הזוויות מוגזמות',
  'almost 1°': 'כמעט מעלה', 'around the Sun': 'סביב השמש', '1° more': 'עוד מעלה', 'to face the Sun again': 'כדי לחזור אל מתחת לשמש', 'almost 4 minutes': 'כמעט 4 דקות',
  'sidereal day': 'יממה כוכבית', 'solar day': 'יממה שמשית', 'star to star': 'מכוכב לכוכב', 'noon to noon': 'מצהריים עד צהריים',
  'turns': 'סיבובים', 'sunrises': 'זריחות', 'one lap = one turn more': 'הקפה אחת = סיבוב אחד יותר',
  'tilt of the axis': 'נטיית הציר', 'orbit plane': 'מישור המסלול', 'perpendicular': 'אנך למישור', 'the axis keeps': 'הציר שומר', 'one direction': 'על כיוון אחד',
  'March': 'מרץ', 'June': 'יוני', 'September': 'ספטמבר', 'December': 'דצמבר', 'January': 'ינואר', 'July': 'יולי', 'Tel Aviv': 'תל אביב',
  '14 hours': '14 שעות', 'under 10 hours': 'פחות מ-10 שעות', 'of daylight': 'של אור יום', 'noon Sun': 'השמש בצהריים',
  'the distance?': 'המרחק?', 'the tilt': 'הנטייה', 'closest': 'הכי קרוב', 'winter in Israel': 'חורף בישראל', '147.1 million km': '147.1 מיליון ק״מ', '152.1 million km': '152.1 מיליון ק״מ',
  'COURSE BOOK': 'ספר הקורס', 'tilt from the equator': 'נטייה ביחס לקו המשווה', 'axis and equator:': 'הציר והמשווה:', 'always 90°': 'תמיד 90 מעלות',
  '1° a day': 'מעלה ביום', 'the ecliptic': 'המילקה', 'celestial equator': 'המשווה השמימי', 'one line': 'קו אחד', '20 March': '20 במרץ', '23 September': '23 בספטמבר',
  'vernal equinox': 'נקודת האביב', 'south to north': 'מדרום לצפון', 'a point': 'נקודה', 'a direction': 'כיוון', 'like north': 'כמו צפון',
  "the course book's line": 'הקו של ספר הקורס', 'one moment a year': 'רגע אחד בשנה', 'always fixed': 'קבוע תמיד',
  'sidereal time': 'הזמן הכוכבי', 'Greenwich': 'גריניץ׳', 'an hour': 'בשעה', 'in 24 hours': 'ב-24 שעות', 'one turn and 1° more': 'סיבוב ועוד מעלה',
  'at J2000': 'ב-J2000', 'every day': 'בכל יום', 'days since J2000': 'ימים מאז J2000', '7 December 2027': '7 בדצמבר 2027', '8 December 2027': '8 בדצמבר 2027', 'whole turns': 'סיבובים שלמים',
  'the orbit': 'המסלול', 'among the stars': 'בין הכוכבים', 'the target': 'המטרה', 'on the ground': 'על הקרקע', 'connects': 'מחבר',
  'THREE THINGS TO TAKE AWAY': 'שלושה דברים לקחת מהנושא', '4 minutes shorter': 'קצרה ב-4 דקות', 'the tilt makes the seasons': 'הנטייה יוצרת את העונות', 'a fixed direction': 'כיוון קבוע',
  'a clock': 'שעון', 'where?': 'איפה?', 'Next topic': 'הנושא הבא', 'Four sets of axes': 'ארבע מערכות צירים', 'stands still': 'עומד במקום', 'flies': 'טס'
});
const a62PI = Math.PI, a62EPS = 23.44 * D2R;

/* ------------------------------------------------------------------ tools */
const a62pt = (c, r, a) => [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)];                 // a point at the angle a, counter-clockwise from the right
const a62e = (x, y, z, eps) => { const e = eps === undefined ? a62EPS : eps, c = Math.cos(e), s = Math.sin(e); return G3.eci(x, y * c - z * s, y * s + z * c); };   // ecliptic axes -> world
const a62sun = (L, eps) => a62e(Math.cos(L), Math.sin(L), 0, eps);
const a62fov = (D, R) => 2 * Math.atan(Math.tan(Math.asin(1 / D)) * 360 / R) / D2R;           // the field of view that shows the globe with radius R px from the distance D
const a62ease = (u) => u * u * (3 - 2 * u);
function a62arc(c, r, a0, a1, col, w, dash) { if (Math.abs(a1 - a0) < 0.002) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 5; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.shadowColor = 'rgba(2,5,14,.7)'; ctx.shadowBlur = 6 * K; ctx.beginPath(); ctx.arc(c[0], c[1], r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore(); }
function a62wedge(c, r, a0, a1, col, al) { if (al <= 0 || Math.abs(a1 - a0) < 0.002) return; ctx.save(); ctx.fillStyle = rgba(col, al); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.arc(c[0], c[1], r, -a0, -a1, a1 > a0); ctx.closePath(); ctx.fill(); ctx.restore(); }
function a62ray(c, r0, r1, a, col, w, dash) { const p = a62pt(c, r0, a), q = a62pt(c, r1, a); line(p[0], p[1], q[0], q[1], col, w, dash); }
function a62star(x, y, r, a) {                    // a distant star: a small four-pointed light, white-blue so that it is never taken for the Sun
  if (a !== undefined && a <= 0) return; ctx.save(); ctx.globalAlpha *= a === undefined ? 1 : a; ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, 'rgba(190,225,255,.75)'); g.addColorStop(0.3, 'rgba(130,190,255,.25)'); g.addColorStop(1, 'rgba(120,180,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#f4faff'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const an = i * a62PI / 4, q = i % 2 ? r * 0.2 : r; ctx.lineTo(x + q * Math.cos(an), y + q * Math.sin(an)); } ctx.closePath(); ctx.fill(); ctx.restore();
}
function a62sunIcon(x, y, r) { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = r * K; dot(x, y, r * 0.58, C.star); for (let i = 0; i < 8; i++) { const a = i * a62PI / 4; line(x + r * 0.8 * Math.cos(a), y + r * 0.8 * Math.sin(a), x + r * 1.12 * Math.cos(a), y + r * 1.12 * Math.sin(a), C.star, r * 0.17); } ctx.restore(); }
function a62person(p, a, s, col) {                // the observer: stands at p, head in the direction a; s = height in px
  ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a62PI / 2 - a); ctx.scale(s / 50, s / 50); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; col = col || C.c;
  const body = (c, w) => { ctx.strokeStyle = c; ctx.fillStyle = c; ctx.lineWidth = 6.5 + w; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(-3, -17); ctx.lineTo(3, -17); ctx.lineTo(6, 0); ctx.stroke(); ctx.lineWidth = 11 + w; ctx.beginPath(); ctx.moveTo(0, -19); ctx.lineTo(0, -29); ctx.stroke(); ctx.lineWidth = 5 + w; ctx.beginPath(); ctx.moveTo(-5, -30); ctx.lineTo(-11, -17); ctx.moveTo(5, -30); ctx.lineTo(11, -17); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -43, 7 + w / 2, 0, 7); ctx.fill(); };
  body('rgba(3,8,22,.9)', 5); body(col, 0); ctx.restore();
}
function a62lens(cx, cy, r, from, fr, fn) {       // a magnifying circle at (cx, cy) with a thin cone from the small place it enlarges
  ctx.save(); ctx.strokeStyle = 'rgba(243,240,231,.45)'; ctx.lineWidth = 2; const a = Math.atan2(cy - from[1], cx - from[0]) + a62PI / 2; [1, -1].forEach((s) => { ctx.beginPath(); ctx.moveTo(from[0] + s * fr * Math.cos(a), from[1] + s * fr * Math.sin(a)); ctx.lineTo(cx + s * r * Math.cos(a), cy + s * r * Math.sin(a)); ctx.stroke(); }); circle(from[0], from[1], fr, 'rgba(243,240,231,.7)', 2); ctx.restore();
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 24 * K; dot(cx, cy, r, '#0a1228'); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); fn(); ctx.restore(); circle(cx, cy, r, C.text, 3.5);
}
function a62stop(x, y, r, min, a) {               // a stopwatch of 5 minutes: the hand and the wedge show the minutes
  ctx.save(); line(x, y - r, x, y - r - r * 0.24, '#c9d2e4', r * 0.2); rrect(x - r * 0.26, y - r * 1.42, r * 0.52, r * 0.22, r * 0.08); ctx.fillStyle = '#dfe6f2'; ctx.fill(); line(x + r * 0.70, y - r * 0.78, x + r * 0.84, y - r * 0.94, '#c9d2e4', r * 0.16);
  const g = ctx.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, '#eef2fa'); g.addColorStop(0.5, '#4a5876'); g.addColorStop(1, '#b4c0d6'); ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 16 * K; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.shadowBlur = 0; dot(x, y, r * 0.88, '#0b1430');
  const A = (m) => a62PI / 2 - m / 5 * 2 * a62PI; a62wedge([x, y], r * 0.84, A(0), A(min), C.star, 0.34); for (let i = 0; i < 20; i++) a62ray([x, y], r * (i % 4 ? 0.74 : 0.62), r * 0.82, A(i / 4), i % 4 ? C.ink2 : C.text, i % 4 ? 2 : 4); a62ray([x, y], -r * 0.14, r * 0.74, A(min), C.star, r * 0.07); dot(x, y, r * 0.08, C.star); ctx.restore();
}
const a62count = (s, full, x, y, z, col) => say(s, x + measure(full, F.SN(z)) / 2, y, z, col, 'right', { shadow: 24 });     // a running number: its right edge stays, so it never jumps when a digit is added
const a62note = (s, x, y) => say(T(s), x, y, 26, C.ink2, 'center', { w: 600 });
/* the Earth seen from above the north pole, at any size, cheap: a picture of the lit globe and one of its city lights are turned about the
   pole, and the day side is laid over them (with the Sun over the equator the light depends only on the distance from the terminator).
   spin: direction of the Greenwich meridian, sun: direction to the Sun, both radians counter-clockwise from the right of the frame. */
const a62cv = {};
function a62buf(k, n) { let c = a62cv[k]; if (!c) c = a62cv[k] = document.createElement('canvas'); if (c.width !== n) c.width = c.height = n; const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, n, n); g.imageSmoothingQuality = 'high'; return g; }
function a62polar(cx, cy, r, spin, sun, o) {
  o = o || {}; const base = { cam: [0, 14, 0], up: [0, 0, -1], fov: 8.9, sky: false, air: 0, bloom: 0 };
  const D = still('a62day', Object.assign({ sun: [0, 1, 0], amb: 0.85 }, base)), N = still('a62night', Object.assign({ sun: [0, -1, 0], amb: 0 }, base));
  const n = Math.max(8, Math.ceil(2 * r * K) + 2), m = n / 2, R = r * K, s = R / (D.r * K), w = D.cv.width * s, h = D.cv.height * s;
  const put = (g, S0) => { g.translate(m, m); g.rotate(-spin); g.drawImage(S0.cv, -w / 2, -h / 2, w, h); g.setTransform(1, 0, 0, 1, 0, 0); };
  const ax = Math.cos(sun), ay = -Math.sin(sun), grad = (g) => g.createLinearGradient(m - R * ax, m - R * ay, m + R * ax, m + R * ay);
  const g = a62buf('d', n); put(g, D); g.globalCompositeOperation = 'multiply'; const L = grad(g);
  [[-1, 5, 8, 20], [-0.10, 6, 9, 22], [-0.02, 34, 22, 26], [0.05, 112, 78, 62], [0.14, 160, 136, 118], [0.3, 200, 188, 178], [0.55, 232, 228, 224], [1, 255, 255, 255]].forEach(([p, a, b, c]) => L.addColorStop((p + 1) / 2, 'rgb(' + a + ',' + b + ',' + c + ')')); g.fillStyle = L; g.fillRect(0, 0, n, n);
  const g2 = a62buf('n', n); put(g2, N); g2.globalCompositeOperation = 'destination-in'; const M2 = grad(g2); M2.addColorStop(0, 'rgba(0,0,0,1)'); M2.addColorStop(0.43, 'rgba(0,0,0,1)'); M2.addColorStop(0.52, 'rgba(0,0,0,0)'); g2.fillStyle = M2; g2.fillRect(0, 0, n, n);
  g.globalCompositeOperation = 'lighter'; g.drawImage(a62cv.n, 0, 0); g.globalCompositeOperation = 'destination-in'; g.fillStyle = '#000'; g.beginPath(); g.arc(m, m, R - 0.5, 0, 7); g.fill();
  // the air: a thin blue ring on the day side
  const q = 1.16, n3 = Math.ceil(2 * r * q * K) + 2, m3 = n3 / 2, g3 = a62buf('a', n3), A = g3.createRadialGradient(m3, m3, R * 0.9, m3, m3, R * q); A.addColorStop(0, 'rgba(90,160,255,0)'); A.addColorStop(0.36, 'rgba(120,185,255,.62)'); A.addColorStop(0.46, 'rgba(90,160,255,.40)'); A.addColorStop(0.7, 'rgba(60,130,255,.10)'); A.addColorStop(1, 'rgba(60,130,255,0)'); g3.fillStyle = A; g3.fillRect(0, 0, n3, n3);
  g3.globalCompositeOperation = 'destination-in'; const M3 = g3.createLinearGradient(m3 - R * ax, m3 - R * ay, m3 + R * ax, m3 + R * ay); M3.addColorStop(0.36, 'rgba(0,0,0,0)'); M3.addColorStop(0.72, 'rgba(0,0,0,1)'); g3.fillStyle = M3; g3.fillRect(0, 0, n3, n3);
  ctx.drawImage(a62cv.d, cx - m / K, cy - m / K, n / K, n / K); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(a62cv.a, cx - m3 / K, cy - m3 / K, n3 / K, n3 / K); ctx.restore();
}

/* ------------------------------------------------------------------ S · title */
function a62title(t) {
  const dx = SX(292), P = G3.earth({ cam: G3.mul(a62e(Math.cos(0.12), 0, Math.sin(0.12)), 6), up: a62e(0, 0, 1), fov: a62fov(6, 232), spin: 0.5 + 0.55 * t, sun: a62e(0.42, SX(0.85), 0.25), dx: dx, dy: -34 });
  return P;
}
function a62titleTop(t, P) {
  const cT = cue('s1', 0), cD = cue('s1', 1), a = 1 - lin(t, cT - 0.45, 0.3), x = X(84), L = AL('left');
  if (a > 0) grp(a, () => { rise(t, 0.35, () => say(T('Chapter 6 · Topic 2 · Summary'), x, 146, 32, C.star, L, { ls: '0.06em' })); ["The Earth's rotation,", 'the seasons and', 'the vernal equinox'].forEach((s, i) => rise(t, 0.5 + i * 0.12, () => head(T(s), x, 236 + i * 94, 94, C.text, L))); });
  const p = io(t, cT - 0.2, 0.9), n0 = P([0, 1, 0]), n1 = P([0, 1.34, 0]), m = P([0, 1.17, 0]);
  if (p > 0) { grp(p, () => line(n0.x, n0.y, n1.x, n1.y, C.a, 6)); arcArrow(m.x, m.y, 84, 26, a62PI * 0.92, -a62PI * 0.78, C.a, 7, p, 0.36); }
  rise(t, cT - 0.1, () => say(T('It turns. Relative to what?'), x, 190, fitText(T('It turns. Relative to what?'), 560, 44), C.a, L));
  const d = io(t, cD - 0.35, 1.0); if (d > 0) { const o = P([0, 0, 0]), e = [X(150), 400]; glowArrow(o.x, o.y, e[0], e[1], C.star, 9, d); if (d > 0.9) a62star(X(104), 396, 20, lin(d, 0.9, 0.1)); }
  rise(t, cD - 0.05, () => say(T('A direction that does not move?'), x, 500, fitText(T('A direction that does not move?'), 560, 44), C.star, L));
}

/* ------------------------------------------------------------------ A · one turn is not a day */
/* The Sun, the Earth on its orbit and an observer, from above the north pole. dl: how far the Earth went around the Sun; turn: how far it turned. */
const a62A = { S: [330, 112], Ro: 356, R: 100, step: 38 * D2R, lon: 35 * D2R, col: 965 };
const a62at = (dl) => [a62A.S[0] + a62A.Ro * Math.sin(dl), a62A.S[1] + a62A.Ro * Math.cos(dl)];
function a62day(t, o) {
  const S0 = a62A.S, R0 = a62A.R, E0 = a62at(0), E1 = a62at(o.dl), up = a62PI / 2, sd = up + o.dl, ob = up + o.turn; skyBack(t, { key: 2 });
  circle(S0[0], S0[1], a62A.Ro, rgba(C.b, 0.55), 3); sunGlow(S0[0], S0[1], 27, 1);
  if (o.ghost > 0) grp(o.ghost, () => { a62ray(E0, R0 + 56, a62A.Ro - 44, up, rgba(C.star, 0.9), 3, [4, 10]); grp(0.42, () => { a62polar(E0[0], E0[1], R0, up - a62A.lon, up); a62person(a62pt(E0, R0, up), up, 48); }); });
  if (o.angS > 0) { const q = o.angS; a62wedge(S0, 206, -up, -up + o.dl * q, C.b, 0.30); a62arc(S0, 206, -up, -up + o.dl * q, C.b, 6); }
  if (o.sunL > 0) { const a = a62pt(E1, R0 + 4, sd), z = a62pt(S0, 46, sd - a62PI); glowLine(a[0], a[1], a[0] + (z[0] - a[0]) * o.sunL, a[1] + (z[1] - a[1]) * o.sunL, C.star, 4.5); }
  if (o.gap > 0) { a62wedge(E1, R0 + 74, up, sd, o.gapCol || C.d, 0.34 * o.gap); a62arc(E1, R0 + 74, up, up + o.dl * o.gap, o.gapCol || C.d, 6); if (o.done > 0) a62wedge(E1, R0 + 74, up, up + o.dl * o.done, C.star, 0.40); }
  const sl = o.star === undefined ? 0 : o.star; line(E1[0], E1[1] - R0 - (sl > 0 ? 4 : 4), E1[0], 52, rgba('#cfe6ff', 0.40 + 0.6 * sl), 3 + 1.5 * sl, [12, 9]); a62star(E1[0], 30, 15 + 6 * sl, 0.7 + 0.3 * sl);
  a62polar(E1[0], E1[1], R0, ob - a62A.lon, sd); a62ray(E1, 0, R0, ob, C.c, 4.5); dot(E1[0], E1[1], 5, C.text);
  if (o.arc !== undefined && o.arc > 0.02) arcArrow(E1[0], E1[1], 66, 66, -up, -up - o.arc, C.star, 7);
  a62person(a62pt(E1, R0, ob), ob, 50); return { E: E1, S: S0 };
}
function a62a1(t) {
  const c0 = cue('a1', 0) - 0.2, c1 = cue('a1', 1) - 0.3, c2 = cue('a1', 2) - 0.25, u = a62ease(lin(t, c0, c1 - c0)), tw = 2 * a62PI;
  const st = a62day(t, { dl: a62A.step * u, turn: tw * u, arc: tw * u * 0.985, star: io(t, c1 + 0.1, 0.4), sunL: io(t, c2, 0.5), gap: io(t, c2 + 0.25, 0.5) }); st.u = u; return st;
}
function a62a1Top(t, st) {
  const x = a62A.col, c1 = cue('a1', 1) - 0.2, c2 = cue('a1', 2) - 0.15, n = 1 - lin(st.u, 0.02, 0.1); grp(n, () => say(T('noon'), st.S[0] + 60, st.S[1] + 4, 36, C.star, 'left'));
  rise(t, cue('a1', 0) - 0.3, () => { a62count(Math.round(360 * st.u) + '°', '360°', x, 196, 150, C.star); say(T('one full turn'), x, 296, 38, C.text); });
  rise(t, c1, () => { const w = measure(T('the same star'), F.SN(44)); a62star(x + SX(-w / 2 - 34), 400, 24); say(T('the same star'), x + SX(6), 400, 44, '#cfe6ff'); });
  rise(t, c2, () => { const w = measure(T('not noon yet'), F.SN(44)); a62sunIcon(x + SX(-w / 2 - 34), 484, 22); say(T('not noon yet'), x + SX(6), 484, 44, C.d); });
  grp(lin(st.u, 0.05, 0.2), () => a62note('angles exaggerated', 148, 588));
}
function a62a2(t) {
  const d = cue('a2', 0) - 0.3, m = cue('a2', 1) - 0.25, u = a62ease(lin(t, m, 1.5)); const st = a62day(t, { dl: a62A.step, turn: 2 * a62PI + a62A.step * u, ghost: io(t, S('a2') + 0.2, 0.8), angS: io(t, d, 1.0), star: 1 - 0.6 * io(t, d, 0.8), sunL: 1, gap: 1, gapCol: C.d, done: u }); st.u = u; return st;
}
function a62a2Top(t, st) {
  const x = a62A.col, d = cue('a2', 0) - 0.2, m = cue('a2', 1) - 0.2, f = cue('a2', 2) - 0.2, L = AL('left');
  rise(t, d, () => { say(T('almost 1°'), x, 142, 72, C.b); say(T('around the Sun'), x, 204, 34, C.text); });
  rise(t, m, () => { say(T('1° more'), x, 300, 72, C.star); say(T('to face the Sun again'), x, 362, fitText(T('to face the Sun again'), 420, 34), C.text); });
  rise(t, f, () => { a62stop(x + SX(-190), 502, 58, 3.93 * io(t, f + 0.1, 0.85)); say(T('almost 4 minutes'), x + SX(-112), 502, fitText(T('almost 4 minutes'), 330, 44), C.star, L); });
  grp(lin(st.u, 0.8, 0.2), () => say(T('noon'), st.S[0] + 60, st.S[1] + 4, 36, C.star, 'left')); a62note('angles exaggerated', 148, 588);
}
/* the same turn again, against a clock: it stops once under the star and once under the Sun */
function a62a3(t) {
  const c0 = S('a3') + 1.2, c1 = cue('a3', 0) + 2.7, s0 = cue('a3', 1) - 0.3, u = a62ease(lin(t, c0, c1 - c0)), v = a62ease(lin(t, s0, 1.0)), tw = 2 * a62PI;
  const st = a62day(t, { dl: a62A.step * u, turn: tw * u + a62A.step * v, ghost: 0.8 * lin(u, 0.3, 0.4), star: io(t, c1 - 0.1, 0.4) * (1 - 0.7 * v), sunL: io(t, s0 - 0.2, 0.5), gap: io(t, s0 - 0.2, 0.4), done: v, gapCol: C.star }); st.u = u; st.v = v; return st;
}
function a62hm(min) { const h = Math.floor(min / 60), m = Math.floor(min - h * 60); return HE ? h + ' שעות ' + (m ? 'ו-' + m + ' דק׳' : '') : h + ' h' + (m ? ' ' + m + ' min' : ''); }
function a62a3Top(t, st) {
  const x0 = 700, w = 530, k = [cue('a3', 0) - 0.2, cue('a3', 1) - 0.2], L = AL('left'), xi = (d) => (HE ? x0 + w - d : x0 + d);
  [['sidereal day', 'star to star', '#cfe6ff', 0], ['solar day', 'noon to noon', C.star, 1]].forEach(([n, s, col, i]) => { const y = 92 + i * 240; ghostCard(t, k[i], x0, y, w, 212); rise(t, k[i], () => {
    glass(x0, y, w, 212, { a: 0.84, edge: hx(col, 'aa') }); if (i) a62sunIcon(xi(64), y + 58, 27); else a62star(xi(64), y + 58, 30);
    say(T(n), xi(114), y + 48, 42, col, L, { shadow: 0 }); say(T(s), xi(114), y + 92, 28, C.ink2, L, { w: 600, shadow: 0 });
    const min = i ? 1436 + 4 * st.v : 1436 * st.u; say(i && st.v >= 1 ? (HE ? '24 שעות' : '24 h') : a62hm(min), xi(34), y + 158, HE ? 58 : 66, C.text, L, { shadow: 0 });
  }); });
  a62note('angles exaggerated', 148, 588);
}
/* a year: one lap around the Sun takes one turn away from the sunrises */
function a62a4(t) {
  skyBack(t, { key: 2 }); const c = [360, 312], Ro = 216, u = a62ease(lin(t, S('a4') + 0.15, cue('a4', 1) - 0.1 - S('a4') - 0.15)), a = -a62PI / 2 + 2 * a62PI * u, E = a62pt(c, Ro, a), sd = a + a62PI, ob = a62PI / 2 + 2 * a62PI * 9 * u;
  a62wedge(c, Ro, -a62PI / 2, a, C.b, 0.22); circle(c[0], c[1], Ro, rgba(C.b, 0.75), 3.5); a62ray(c, 0, Ro, -a62PI / 2, rgba(C.b, 0.8), 3, [6, 8]); a62ray(c, 0, Ro, a, C.b, 4); sunGlow(c[0], c[1], 24, 1);
  if (u > 0.02) arcArrow(c[0], c[1], 112, 112, a62PI / 2, a62PI / 2 - 2 * a62PI * Math.min(u, 0.985), C.b, 8);
  a62polar(E[0], E[1], 44, ob - a62A.lon, sd); a62person(a62pt(E, 44, ob), ob, 34); return { u: u, c: c };
}
function a62a4Top(t, st) {
  const b = cue('a4', 2) - 0.2, x = [820, 1090], r = S('a4') + 0.3;
  rise(t, r, () => { a62star(a62X(x[0]), 132, 34); a62count(String(Math.round(366 * st.u)), '366', a62X(x[0]), 250, 136, '#cfe6ff'); say(T('turns'), a62X(x[0]), 352, 40, C.text); });
  rise(t, b, () => { a62sunIcon(a62X(x[1]), 132, 32); say('365', a62X(x[1]), 250, 136, C.star); say(T('sunrises'), a62X(x[1]), 352, 40, C.text); });
  rise(t, cue('a4', 1) + 1.0, () => { const s = T('one lap = one turn more'), w = 560; glass(955 - w / 2, 440, w, 84, { a: 0.84, edge: hx(C.b, 'aa') }); say(s, 955, 483, fitText(s, w - 50, 38), C.b, 'center', { shadow: 0 }); });
  a62note('not to scale', 610, 572);
}
const a62X = (x) => (HE ? 1910 - x : x);                                                                         // the two counters of the year swap places in reading order

/* ------------------------------------------------------------------ B · the tilt of the axis and the seasons */
/* a projector for a camera that looks at the centre of the Earth, known before the globe is drawn (the same numbers as G3.earth gives) */
function a62P(o) {
  const f = G3.unit(G3.mul(o.cam, -1)), r = G3.unit(G3.cross(f, o.up)), u = G3.cross(r, f), q = 360 / Math.tan(o.fov * D2R / 2), c = o.cam;
  return (v) => { const w = G3.add(v, c, -1), d = G3.dot(w, f), L = G3.len(w), n = G3.mul(w, 1 / L), tc = -G3.dot(c, n), b2 = G3.dot(c, c) - tc * tc; return { x: 640 + o.dx + q * G3.dot(w, r) / d, y: 360 + o.dy - q * G3.dot(w, u) / d, d: d, hid: tc > 0 && b2 < 1 && L > tc - Math.sqrt(1 - b2) + 1e-3 }; };
}
/* the globe seen from the side, from the direction of the equinoxes: the Sun of June is on the right, the Sun of December on the left */
function a62view(cx, cy, R, el, eps) { return { cam: G3.mul(a62e(Math.cos(el), 0, Math.sin(el), eps), 14), up: a62e(0, 0, 1, eps), fov: a62fov(14, R), dx: cx - 640, dy: cy - 360, sky: false, bloom: 0.2 }; }
const a62axis = (P, r, col, w, back) => [1, -1].forEach((s) => G3.path3(P, Array.from({ length: 24 }, (_, i) => [0, s * r * i / 23, 0]), col, w, { back: back === undefined ? 0.4 : back, glow: 4 }));
const a62ringE = (r, n) => Array.from({ length: (n || 120) + 1 }, (_, k) => a62e(r * Math.cos(k / (n || 120) * 2 * a62PI), r * Math.sin(k / (n || 120) * 2 * a62PI), 0));
const a62poly = (P, pts, col) => { ctx.fillStyle = col; ctx.beginPath(); pts.forEach((v, i) => { const q = P(v); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }); ctx.closePath(); ctx.fill(); };
function a62tilt(t) {
  skyBack(t, { key: 3 }); const V = a62view(420, 326, 168, 0.27), P = a62P(V), rr = 2.25, pl = u01(t, S('T1') + 0.3, 1.0), h = Array.from({ length: 61 }, (_, k) => -a62PI / 2 + k / 60 * a62PI);
  grp(pl, () => { a62poly(P, a62ringE(rr), rgba(C.b, 0.13)); G3.path3(P, a62ringE(1.62), rgba(C.b, 0.35), 2); });
  G3.earth(Object.assign({ sun: a62sun(a62PI / 2), spin: 0.3 + 0.3 * (t - S('T1')) }, V));
  grp(pl, () => { ctx.save(); ctx.beginPath(); ctx.arc(420, 326, 168.5, 0, 7); ctx.clip(); a62poly(P, h.map((a) => a62e(rr * Math.cos(a), rr * Math.sin(a), 0)).concat(h.slice().reverse().map((a) => a62e(Math.cos(a), Math.sin(a), 0))), rgba(C.b, 0.20)); ctx.restore(); G3.path3(P, a62ringE(rr), C.b, 4, { glow: 6 }); G3.path3(P, a62ringE(1.004), rgba(C.b, 0.9), 3, { back: 0 }); });
  const a = io(t, cue('b1', 0) - 0.3, 0.8), p = io(t, cue('b1', 1) - 0.3, 0.8), z = (r) => P(a62e(0, 0, r)); grp(a, () => a62axis(P, 1.0 + 0.72 * a, C.a, 7));
  if (p > 0) { const q0 = z(0), q1 = z(1.86 * p); line(q0.x, q0.y, q1.x, q1.y, C.text, 4, [12, 10]); }
  const g = io(t, cue('b1', 0) + 0.5, 0.9), pt = (e) => P(a62e(0, 1.42 * Math.sin(e), 1.42 * Math.cos(e))); if (g > 0) { const o = P([0, 0, 0]), A = Array.from({ length: 20 }, (_, i) => pt(a62EPS * (1 - g * i / 19))); ctx.save(); ctx.fillStyle = rgba(C.star, 0.35 * g); ctx.beginPath(); ctx.moveTo(o.x, o.y); A.forEach((q) => ctx.lineTo(q.x, q.y)); ctx.closePath(); ctx.fill(); ctx.restore(); G3.path3(P, Array.from({ length: 20 }, (_, i) => a62e(0, 1.42 * Math.sin(a62EPS * (1 - g * i / 19)), 1.42 * Math.cos(a62EPS * (1 - g * i / 19)))), C.star, 7, { glow: 6 }); }
  return { P: P, up: z(1.86), rim: P(a62e(0.35 * rr, -0.94 * rr, 0)) };
}
function a62tiltTop(t, st) {
  const x = 1015; rise(t, cue('b1', 0) - 0.15, () => { say('23.44°', x, 232, 112, C.star, 'center', { shadow: 24 }); say(T('tilt of the axis'), x, 322, 42, C.text); });
  rise(t, cue('b1', 1) - 0.1, () => say(T('perpendicular'), st.up.x - 18, st.up.y + 26, 32, C.text, 'right')); const op = S('T1') + 0.9; rise(t, op, () => say(T('orbit plane'), x, 452, 42, C.b));
  rise(t, op, () => { const e = st.P(a62e(0.5, 2.2, 0)); glowLine(x - measure(T('orbit plane'), F.SN(42)) / 2 - 16, 452, e.x + 8, e.y, C.b, 2.5); });
}
/* the year from the side: four places on the orbit, one direction of the axis. Orthographic, the Sun in the middle. */
const a62Y = { c: [640, 326], A: 430, el: 0.42 };
const a62yr = (L) => { const x = -Math.cos(L), y = -Math.sin(L); return [a62Y.c[0] + a62Y.A * y, a62Y.c[1] + a62Y.A * Math.sin(a62Y.el) * x, x]; };          // the Earth's place when the Sun is at the longitude L
function a62globeAt(key, cx, cy, R, L, el, spin) { return globeStill(key, cx, cy, R, { cam: G3.mul(a62e(Math.cos(el), 0, Math.sin(el)), 14), up: a62e(0, 0, 1), fov: 9.4, sun: a62sun(L), spin: spin, bloom: 0.15 }); }
function a62four(t) {
  skyBack(t, { key: 3 }); const c = a62Y.c, t0 = cue('b1', 2) - 0.45; ctx.save(); ctx.fillStyle = rgba(C.b, 0.08); ctx.strokeStyle = C.b; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(c[0], c[1], a62Y.A, a62Y.A * Math.sin(a62Y.el), 0, 0, 7); ctx.fill(); ctx.shadowColor = C.b; ctx.shadowBlur = 8 * K; ctx.stroke(); ctx.restore();
  const Q = [[0, 'March', 56], [90, 'June', 68], [180, 'September', 78], [270, 'December', 68]]; let done = false; const sunNow = () => { if (!done) { sunGlow(c[0], c[1], 26, 1); done = true; } };
  Q.map((q, i) => ({ q: q, i: i, p: a62yr(q[0] * D2R) })).sort((a, b) => a.p[2] - b.p[2]).forEach(({ q, i, p }) => {
    if (p[2] > -0.5) sunNow(); const u = u01(t, t0 + 0.15 + i * 0.36, 0.5), P = a62globeAt('a62y' + i, p[0], p[1], q[2], q[0] * D2R, a62Y.el, -0.6 + i * 1.4), o = P([0, 0, 0]);
    const z1 = P(a62e(0, 0, 1.75)); grp(0.8 * u, () => line(o.x, o.y - q[2] * 1.0, z1.x, z1.y, C.text, 2.5, [6, 7])); grp(0.35 + 0.65 * u, () => a62axis(P, 1.25 + 0.5 * u, mix(C.a, C.star, u), 6, 0.35));
    if (i % 2) say(T(q[1]), p[0] - 16, p[1] + q[2] + 32, 32, C.text, 'left'); else say(T(q[1]), p[0] + q[2] + 18, p[1] + (i ? 34 : -26), 32, C.text, 'left');
  });
}
function a62fourTop(t) { rise(t, cue('b1', 2) - 0.15, () => { [['the axis keeps', 0, C.text], ['one direction', 1, C.star]].forEach(([s, i, col]) => say(T(s), 230, 104 + i * 54, 42, col)); }); }
/* June and December: the same globe and the same axis, only the Sun is on the other side */
const a62sea = { b2: { L: a62PI / 2, cx: 790, side: 1, px: 44, nm: 'June', h: '14 hours', fr: 14.1 / 24, alt: 81.4, txt: '81°' }, b3: { L: -a62PI / 2, cx: 490, side: -1, px: 836, nm: 'December', h: 'under 10 hours', fr: 9.9 / 24, alt: 34.5, txt: '34.5°' } };
function a62season(t, id) {
  const q = a62sea[id], u = t - S(id), phi = 32.08 * D2R, V = a62view(q.cx, 318, 212, 0.10); skyBack(t, { key: 4 });
  const ra = (id === 'b2' ? -78 + 25.5 * u : -92 + 25.5 * u) * D2R, sun = a62sun(q.L), P = G3.earth(Object.assign({ sun: sun, spin: ra - 34.78 * D2R }, V));
  const cir = Array.from({ length: 181 }, (_, k) => { const a = k * 2 * D2R; return G3.eci(1.004 * Math.cos(phi) * Math.cos(a), 1.004 * Math.cos(phi) * Math.sin(a), 1.004 * Math.sin(phi)); }), lit = (v) => G3.dot(v, sun) > 0;
  let run = [cir[0]]; for (let k = 1; k < cir.length; k++) { run.push(cir[k]); if (k === cir.length - 1 || lit(cir[k]) !== lit(cir[k - 1])) { G3.path3(P, run, lit(run[0]) ? C.star : C.e, 6, { back: 0 }); run = [cir[k]]; } }
  a62axis(P, 1.42, C.a, 7, 0.0); const n = P([0, 1.5, 0]); const g = u01(t, S(id) + 0.1, 0.8);
  const x1 = q.cx + q.side * 262, x0 = q.cx + q.side * 262 + q.side * 190; for (let k = -2; k <= 2; k++) glowArrow(x0, 318 + k * 88, x0 + (x1 - x0) * g, 318 + k * 88, C.star, 6);
  const s = P(G3.eci(1.01 * Math.cos(phi) * Math.cos(ra), 1.01 * Math.cos(phi) * Math.sin(ra), 1.01 * Math.sin(phi))); if (!s.hid) { ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 14 * K; dot(s.x, s.y, 11, C.c); ctx.restore(); circle(s.x, s.y, 11, C.text, 3); }
  return { s: s, n: n };
}
function a62seasonTop(t, id, st) {
  const q = a62sea[id], w = 400, x0 = q.px, cx = x0 + w / 2, L = AL('left'), xi = (d) => (HE ? x0 + w - d : x0 + d), c0 = cue(id, 0) - 0.1, c1 = cue(id, 1) - 0.2, c2 = cue(id, 2) - 0.25, col = id === 'b2' ? C.star : '#cfe6ff';
  if (!st.s.hid) { const z = measure(T('Tel Aviv'), F.SN(30)) + 26; ctx.save(); ctx.fillStyle = 'rgba(6,12,30,.72)'; rrect(st.s.x - z / 2, st.s.y - 60, z, 42, 12); ctx.fill(); ctx.restore(); say(T('Tel Aviv'), st.s.x, st.s.y - 38, 30, C.c, 'center', { shadow: 0 }); }
  rise(t, c0, () => { glass(x0, 50, w, 536, { a: 0.84 }); head(T(q.nm), xi(34), 106, 76, col, L); });
  rise(t, c1, () => { const f = io(t, c1 + 0.1, 0.9), bw = w - 68; say(T(q.h), xi(34), 194, fitText(T(q.h), w - 68, 54), C.star, L, { shadow: 0 }); say(T('of daylight'), xi(34), 244, 30, C.text, L, { w: 600, shadow: 0 }); say(T('Tel Aviv'), xi(w - 34), 244, 30, C.c, AL('right'), { shadow: 0 }); rrect(x0 + 34, 272, bw, 26, 13); ctx.fillStyle = rgba(C.e, 0.55); ctx.fill(); ctx.save(); rrect(x0 + 34, 272, bw, 26, 13); ctx.clip(); ctx.fillStyle = C.star; const gw = bw * q.fr * f; ctx.fillRect(x0 + 34 + (bw - gw) / 2, 272, gw, 26); ctx.restore(); });
  rise(t, c2, () => {
    const f = io(t, c2 + 0.1, 0.8), gy = 556, px = x0 + 214, a = q.alt * D2R * f, R0 = 160, s = a62pt([px, gy], R0, a); say(T('noon Sun'), xi(34), 346, 30, C.text, L, { w: 600, shadow: 0 });
    a62arc([px, gy], R0, 0, 105 * D2R, 'rgba(182,190,204,.45)', 2.5, [5, 8]); ctx.fillStyle = 'rgba(103,218,178,.20)'; ctx.fillRect(x0 + 22, gy, w - 44, 14); line(x0 + 22, gy, x0 + w - 22, gy, C.c, 4); a62wedge([px, gy], 70, 0, a, C.star, 0.32); a62arc([px, gy], 70, 0, a, C.star, 5); a62ray([px, gy], 0, R0 - 24, a, C.star, 4); a62sunIcon(s[0], s[1], 24); a62person([px, gy], a62PI / 2, 44, C.c);
    say(q.txt, x0 + 108, 462, 60, C.star, 'center', { shadow: 0 });
  });
}
/* the distance: both globes and the lengths of the two lines are true to each other, 3 px to a million km */
function a62dist(t) {
  skyBack(t, { key: 5 }); const c = [640, 306], xJ = c[0] - 152.1 * 3, xD = c[0] + 147.1 * 3, k = io(t, cue('b4', 2) - 0.15, 0.6), j = io(t, cue('b4', 1) - 0.3, 0.7), g = io(t, S('b4') + 0.1, 0.9); sunGlow(c[0], c[1], 34, 1);
  [[xJ, 'j', a62PI / 2, C.b], [xD, 'd', -a62PI / 2, C.b]].forEach(([x, n, L]) => { const s = Math.sign(x - c[0]), col = mix(C.b, '#5b6378', k); grp(1 - 0.35 * k, () => { glowArrow(c[0] + s * 210, c[1], c[0] + s * (210 - 150 * g), c[1], col, 6); glowArrow(c[0] + s * 210, c[1], c[0] + s * (210 + (Math.abs(x - c[0]) - 82 - 210) * g), c[1], col, 6); }); });
  if (j > 0) { ctx.save(); ctx.globalAlpha *= j * (1 - 0.6 * k); circle(xD, c[1], 96 + 4 * Math.sin((t - S('b4')) * 4), C.star, 4); ctx.restore(); }
  [[xJ, 'a62dj', a62PI / 2, 0.2], [xD, 'a62dd', -a62PI / 2, 0.2]].forEach(([x, n, L, sp]) => { const P = a62globeAt(n, x, c[1], 72, L, 0.10, sp); a62axis(P, 1.5, mix(C.a, C.star, k), 6 + 3 * k, 0.35); });
  return { c: c, xJ: xJ, xD: xD, k: k };
}
function a62distTop(t, st) {
  const y = 92, k = cue('b4', 2) - 0.2, f = fitText(T('the distance?'), 460, 64), w = measure(T('the distance?'), F.SN(f)), dx = SX(-250) * io(t, k, 0.5);
  rise(t, cue('b4', 0) - 0.2, () => { ctx.save(); ctx.translate(dx, 0); grp(1 - 0.3 * lin(t, k, 0.4), () => say(T('the distance?'), 640, y, f, t > k ? C.d : C.text)); strikeOut(640 - w / 2 - 14, 640 + w / 2 + 14, y + 4, lin(t, k + 0.05, 0.3), C.d); ctx.restore(); });
  rise(t, k + 0.45, () => { const s = T('the tilt'), wt = measure(s, F.SN(76)); say(s, 640 + SX(250), y, 76, C.star); checkMark(640 + SX(250 + wt / 2 + 46), y, 2.6, C.ok); });
  rise(t, S('b4') + 0.9, () => { say(T('July'), st.xJ, 470, 40, C.text); say(T('152.1 million km'), 424, 364, 30, C.b); });
  rise(t, cue('b4', 1) - 0.2, () => { say(T('January') + ': ' + T('closest'), st.xD, 470, fitText(T('January') + ': ' + T('closest'), 330, 40), C.star); say(T('winter in Israel'), st.xD, 520, 32, '#cfe6ff'); say(T('147.1 million km'), 852, 364, 30, C.b); });
  a62note('distances to scale', 640, 566);
}
/* the course book's sentence: the axis and the equator make 90 degrees whatever the tilt */
function a62book(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; [-1, 1].forEach((k) => { ctx.beginPath(); ctx.moveTo(0, -16); ctx.quadraticCurveTo(k * 12, -24, k * 28, -18); ctx.lineTo(k * 28, 16); ctx.quadraticCurveTo(k * 12, 10, 0, 18); ctx.closePath(); ctx.fillStyle = rgba(col, 0.22); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); }); ctx.restore(); }
function a62equator(t) {
  skyBack(t, { key: 6 }); const c1 = cue('b5', 1), rock = t > c1 + 0.5 ? 17 * D2R * Math.sin((t - c1 - 0.5) * 2.1) * io(t, c1 + 0.5, 0.6) : 0, eps = a62EPS + rock, V = a62view(X(900), 322, 196, 0.20, eps), P = G3.earth(Object.assign({ sun: a62e(0.55, SX(-0.75), 0.35, eps), spin: 1.2 + 0.25 * (t - S('b5')), dim: 0.85 }, V));
  const e = io(t, cue('b5', 0) - 0.3, 0.8), r = io(t, c1 - 0.2, 0.6), Ye = [0, 0, -1], o = P([0, 0, 0]), z0 = P(a62e(0, 0, 1.0, eps)), z1 = P(a62e(0, 0, 1.72, eps)); line(o.x, o.y, z1.x, z1.y, rgba(C.text, 0.55), 3, [9, 10]);
  G3.path3(P, G3.ring([0, 0, -1], [1, 0, 0], 1.004).pts, C.a, 4 + 4 * e, { back: 0.35, glow: 8 * e }); a62axis(P, 1.55, C.a, 7, 0.75);
  if (r > 0) { const q = P(G3.mul(Ye, 1.32 * r)), s = 0.30, a = P([0, s, 0]), b = P([0, s, -s]), d = P([0, 0, -s]); glowLine(o.x, o.y, q.x, q.y, C.a, 6); grp(r, () => { ctx.save(); ctx.strokeStyle = C.star; ctx.fillStyle = rgba(C.star, 0.35); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(d.x, d.y); ctx.lineTo(o.x, o.y); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); const m = P([0, 0.52, -0.52]); ctx.save(); ctx.fillStyle = 'rgba(6,12,30,.72)'; rrect(m.x - 56, m.y - 34, 116, 66, 14); ctx.fill(); ctx.restore(); say('90°', m.x + 2, m.y, 50, C.star, 'center', { shadow: 0 }); }); }
  return { P: P, e: P(G3.eci(0.9, -0.44, 0)) };
}
function a62equatorTop(t, st) {
  const c0 = cue('b5', 0), c1 = cue('b5', 1), x0 = RX(64, 540), L = AL('left'); rise(t, S('b5') + 0.1, () => {
    glass(x0, 118, 540, 168, { a: 0.84, edge: hx(C.ink2, '88') }); a62book(X(122), 200, 1.15, C.ink2); const s = T('tilt from the equator'), z = fitText(s, 400, 40), w = measure(s, F.SN(z)); say(T('COURSE BOOK'), X(180), 166, 28, C.ink2, L, { ls: '0.1em', shadow: 0 }); say(s, X(180), 224, z, C.text, L, { shadow: 0 }); const a = X(172), b = X(188 + w); strikeOut(Math.min(a, b), Math.max(a, b), 226, lin(t, c0 + 0.1, 0.4), C.d);
  });
  rise(t, c1 - 0.15, () => { say(T('axis and equator:'), X(74), 392, 42, C.text, L); say(T('always 90°'), X(74), 474, fitText(T('always 90°'), 480, 76), C.star, L); });
}

/* ------------------------------------------------------------------ C · the ecliptic and the vernal equinox */
/* the real sky around the Sun of May and June as it stands behind it: Taurus, Orion and the Milky Way. East is on the left, as when looking south. */
function a62sky(t) {
  const L0 = 79 * D2R, look = a62e(Math.cos(L0) * Math.cos(0.09), Math.sin(L0) * Math.cos(0.09), -Math.sin(0.09)), P = G3.earth({ cam: [0, 0, 0], look: look, up: a62e(0, 0, 1), fov: 43, earth: false, stars: 1.15, bloom: 0.25 });
  const at = (deg, lat) => P(a62e(Math.cos(deg * D2R) * Math.cos((lat || 0) * D2R), Math.sin(deg * D2R) * Math.cos((lat || 0) * D2R), Math.sin((lat || 0) * D2R))), L = 60 + 4.4 * Math.max(0, t - S('c1') - 0.3), pa = io(t, cue('c1', 2) - 2.0, 0.8), ex = io(t, cue('c1', 2) - 0.35, 0.8);
  const seg = (a, b, col, w) => { const n = 40, z = []; for (let i = 0; i <= n; i++) z.push(at(a + (b - a) * i / n)); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.shadowColor = C.e; ctx.shadowBlur = 12 * K; ctx.beginPath(); z.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.stroke(); ctx.restore(); };
  if (pa > 0) seg(L + (60 - L) * pa, L, C.e, 6); if (ex > 0) { seg(60 - 26 * ex, 60, C.e, 6); seg(L, L + (124 - L) * ex, C.e, 6); }
  const k = io(t, cue('c1', 1) - 0.6, 0.6); if (k > 0) grp(k, () => { for (let d = 60; d <= L; d++) { const q = at(d, -0.9), z = at(d, d % 5 ? -1.6 : -2.2); line(q.x, q.y, z.x, z.y, d % 5 ? C.text : C.star, 3); } });
  const s = at(L); sunGlow(s.x, s.y, 19, 1); return { s: s, at: at, L: L };
}
function a62skyTop(t, st) {
  rise(t, cue('c1', 0) + 0.2, () => {               // why: the Earth goes around, so the line of sight to the Sun sweeps over the stars by the same angle
    const c = [1082, 442], a = (st.L - 270) * D2R - 0.6, b = (60 - 270) * D2R - 0.6, E = a62pt(c, 72, a), F0 = a62pt(c, 142, a + a62PI); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 24 * K; dot(c[0], c[1], 150, 'rgba(8,14,34,.9)'); ctx.restore(); circle(c[0], c[1], 150, 'rgba(190,215,255,.45)', 2);
    for (let i = 0; i < 26; i++) { const q = a62pt(c, 136 + 5 * Math.sin(i * 5), i * 2 * a62PI / 26); dot(q[0], q[1], 1.6 + (i % 3) * 0.7, '#dfeaff'); } circle(c[0], c[1], 72, rgba(C.b, 0.8), 3.5); a62wedge(c, 137, b + a62PI, a + a62PI, C.star, 0.22); a62wedge(c, 72, b, a, C.b, 0.34); a62arc(c, 137, b + a62PI, a + a62PI, C.e, 8); line(E[0], E[1], F0[0], F0[1], C.star, 3.5, [9, 8]); sunGlow(c[0], c[1], 10, 1); a62polar(E[0], E[1], 20, st.L / 3, a + a62PI);
  });
  rise(t, cue('c1', 1) - 0.15, () => say(T('1° a day'), st.s.x, st.s.y - 104, 60, C.star)); const p = cue('c1', 2) - 0.15; rise(t, p, () => { const q = st.at(64); say(T('the ecliptic'), q.x + 70, q.y - 62, 56, C.e); });
}
/* the sky as a sphere around the Earth, from outside. The equator is the Earth's own, grown to the sky; the Sun goes around on the ecliptic. */
const a62rho = 6.3;
function a62lam(t) {                               // where the Sun is on the ecliptic, in degrees from the vernal equinox
  const m = cue('c3', 1) - 0.05, s = cue('c3', 2) + 0.1, x = cue('c4', 1) + 0.05, a = S('c3') + 0.4;
  if (t < a) return -78 + 2.2 * (t - S('T2')) * 0.6; const l0 = -78 + 2.2 * (a - S('T2')) * 0.6; if (t < m) return l0 * (1 - a62ease(lin(t, a, m - a))); if (t < s) return 180 * a62ease(lin(t, m, s - m));
  if (t < x) return 180 + 180 * a62ease(lin(t, s + 0.3, x - s - 0.3)); return 360 + 2.2 * (t - x);
}
function a62sphere(t) {
  skyBack(t, { key: 7 }); const el = 20 * D2R, az = (-62 + 0.35 * (t - S('c2'))) * D2R, V = { cam: G3.mul(G3.eci(Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)), 70), up: [0, 1, 0], fov: 2 * Math.atan(360 / (70 * 61)) / D2R, dx: -20, dy: -38, sky: false, bloom: 0.2 }, P = a62P(V);
  const q = io(t, cue('c2', 0) - 0.35, 1.3), ln = io(t, cue('c2', 2) - 0.45, 0.8), g = io(t, cue('c2', 1) - 0.4, 0.8), L = a62lam(t), sun = a62sun(L * D2R), rq = 1 + (a62rho - 1) * q, eq = G3.ring([1, 0, 0], [0, 0, -1], rq).pts, ec = a62ringE(a62rho);
  a62poly(P, ec, rgba(C.e, 0.10)); if (q > 0) a62poly(P, eq, rgba(C.a, 0.10 * q));
  if (ln > 0) { const A = P([-a62rho, 0, 0]), o = P([0, 0, 0]), B = P([a62rho, 0, 0]); glowLine(o.x, o.y, o.x + (A.x - o.x) * ln, o.y + (A.y - o.y) * ln, C.star, 5); if (t < cue('c4', 1)) glowLine(o.x, o.y, o.x + (B.x - o.x) * ln, o.y + (B.y - o.y) * ln, C.star, 5); }
  G3.earth(Object.assign({ sun: sun, spin: 0.5 * (t - S('c2')) }, V));
  if (ln > 0) { const o = P([0, 0, 0]), a = P([-1, 0, 0]), b = P([1, 0, 0]); line(a.x, a.y, b.x, b.y, rgba(C.star, 0.8 * ln), 4); }
  G3.path3(P, ec, C.e, 6, { back: 0, glow: 8 }); if (q > 0) G3.path3(P, eq, C.a, 6, { back: 0, glow: 8 });
  const w = (e) => P(G3.mul(G3.eci(0, Math.cos(e), Math.sin(e)), a62rho * 0.985)), gone = 1 - lin(t, S('c4') - 0.1, 0.4); if (g > 0 && gone > 0) grp(gone, () => { const o = P([0, 0, 0]), A = Array.from({ length: 16 }, (_, i) => w(a62EPS * g * i / 15)); ctx.save(); ctx.fillStyle = rgba(C.star, 0.20); ctx.beginPath(); ctx.moveTo(o.x, o.y); A.forEach((z) => ctx.lineTo(z.x, z.y)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.star; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = C.star; ctx.shadowBlur = 10 * K; ctx.beginPath(); A.forEach((z, i) => (i ? ctx.lineTo(z.x, z.y) : ctx.moveTo(z.x, z.y))); ctx.stroke(); ctx.restore(); line(o.x, o.y, A[0].x, A[0].y, rgba(C.a, 0.8), 3); line(o.x, o.y, A[15].x, A[15].y, rgba(C.e, 0.9), 3); });
  const s = P(G3.mul(sun, a62rho)), x = cue('c4', 1) + 0.05, d = io(t, cue('c4', 0) - 0.3, 0.7), lock = io(t, x, 0.5); sunGlow(s.x, s.y, 20, 1);
  if (d > 0) { const o = P([0, 0, 0]), r = a62rho * mixN(0.86, 1.22, lock), e = P(G3.mul(t < x ? sun : [1, 0, 0], r)); glowArrow(o.x, o.y, e.x, e.y, C.star, 9 + 2 * lock, d); if (lock > 0 && lock < 1) circle(s.x, s.y, 30 + 90 * lock, rgba(C.star, 1 - lock), 5); }
  return { P: P, g: w(a62EPS / 2), Lx: P([a62rho, 0, 0]), Ln: P([-a62rho, 0, 0]), tip: P([a62rho * 1.22, 0, 0]), s: s };
}
function a62c2Top(t, st) {
  grp(u01(t, S('c2') + 0.3, 0.4), () => say(T('the ecliptic'), 140, 516, 40, C.e));
  rise(t, cue('c2', 0) + 0.4, () => say(T('celestial equator'), 184, 166, fitText(T('celestial equator'), 316, 40), C.a)); rise(t, cue('c2', 1) - 0.1, () => say('23.44°', st.g.x + 92, st.g.y + 24, 43, C.star, 'center', { shadow: 24 }));
  rise(t, cue('c2', 2) - 0.1, () => say(T('one line'), st.Lx.x + 10, st.Lx.y + 62, 48, C.star, 'left'));
}
function a62c3Top(t, st) {
  [[st.Lx, '20 March', 1, 12, 62, 'left'], [st.Ln, '23 September', 2, 28, -66, 'right']].forEach(([q, s, i, dx, dy, al]) => { const c = cue('c3', i) - 0.1, w = lin(t, cue('c3', 0) - 0.1, 0.3); if (w > 0) grp(w, () => { circle(q.x, q.y, 20, C.star, 4); if (t < c + 0.2) pulse(q.x, q.y, t, C.star, 44); }); rise(t, c, () => say(T(s), q.x + dx, q.y + dy, 45, C.star, al, { shadow: 24 })); });
}
function a62c4Top(t, st) {
  rise(t, S('c4') + 0.1, () => head(T('vernal equinox'), 222, 98, fit(T('vernal equinox'), 372, 92), C.star));
  const x = cue('c4', 1), n = io(t, x - 0.1, 0.8); if (n > 0) { const A = Array.from({ length: 20 }, (_, i) => st.P(G3.mul(a62sun((-13 + 32 * n * i / 19) * D2R), a62rho * 1.12))); ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 8 * K; ctx.beginPath(); A.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.stroke(); ctx.restore(); const e = A[19], b = A[17]; glowArrow(b.x, b.y, e.x + (e.x - b.x) * 0.9, e.y + (e.y - b.y) * 0.9, C.text, 5); }
  rise(t, x + 0.1, () => T('south to north').replace(' ', '|').split('|').forEach((s, i) => say(s, st.Lx.x + 172, st.Lx.y - 92 + 42 * i, 34, C.text))); rise(t, cue('c4', 2) - 0.45, () => say(T('20 March'), st.tip.x + 40, st.tip.y + 64, 48, C.star));
}
function a62c5Top(t, st) {
  head(T('vernal equinox'), 222, 98, fit(T('vernal equinox'), 372, 92), C.star); const c0 = cue('c5', 0) - 0.15, c1 = cue('c5', 1) - 0.1, q = st.tip;
  const a = lin(t, c0, 0.3) * (1 - lin(t, c1 - 0.24, 0.22)); if (a > 0) grp(a, () => { dot(q.x + 24, q.y + 7, 13, C.d); const s = T('a point'), w = measure(s, F.SN(56)); say(s, q.x + 6, q.y + 74, 56, C.d); strikeOut(q.x + 6 - w / 2 - 12, q.x + 6 + w / 2 + 12, q.y + 78, lin(t, c0 + 0.45, 0.3), C.d); });
  rise(t, c1, () => say(T('a direction'), q.x - 6, q.y + 74, 60, C.star)); rise(t, c1 + 0.3, () => { const x = 250, y = 470; glass(x - 170, y - 62, 340, 124, { a: 0.84, edge: hx(C.star, '88') }); const k = x + SX(-100); circle(k, y, 42, C.text, 4); tri([k, y - 36], [k - 11, y + 2], [k + 11, y + 2], C.d); tri([k, y + 36], [k - 11, y + 2], [k + 11, y + 2], C.ink2); say(T('like north'), x + SX(48), y + 2, 40, C.text, 'center', { shadow: 0 }); });
}
/* a year with the arrow in hand: it is carried around the Sun and never turns; the line to the Sun turns, and meets it once */
const a62O = { c: [452, 322], A: 318, el: 0.72 };
function a62carry(t) {
  skyBack(t, { key: 8 }); const c = a62O.c, B = a62O.A * Math.sin(a62O.el), at = (L) => [c[0] - a62O.A * Math.cos(L * D2R), c[1] + B * Math.sin(L * D2R)], tm = cue('c5', 2) + 2.05, L0 = 288, t0 = cue('c5', 1) + 1.75, L = t < tm ? L0 + (360 - L0) * lin(t, t0, tm - t0) : 360 + 17.5 * (t - tm), E = at(L), len = 176;
  ctx.save(); ctx.fillStyle = rgba(C.b, 0.07); ctx.strokeStyle = C.b; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(c[0], c[1], a62O.A, B, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
  for (let g = 300; g < L - 4; g += 30) { const p = at(g); grp(0.45 * lin(L, g + 4, 10), () => { dot(p[0], p[1], 9, C.a); glowArrow(p[0], p[1], p[0] + len, p[1], C.star, 5); }); }
  sunGlow(c[0], c[1], 27, 1); const ln = io(t, cue('c5', 2) - 0.25, 0.6), hit = Math.max(0, 1 - Math.abs(t - tm - 0.25) / 0.9), hk = Math.min(1, hit * 2.2);
  if (ln > 0) { const u = [c[0] - E[0], c[1] - E[1]]; line(E[0], E[1], E[0] + u[0] * ln, E[1] + u[1] * ln, mix(C.d, C.text, hk), 5 + 4 * hk, hk > 0.5 ? undefined : [13, 11]); }
  G3.earth({ cam: G3.mul(a62e(0, -Math.cos(a62O.el), Math.sin(a62O.el)), 14), up: a62e(0, 0, 1), fov: a62fov(14, 46), dx: E[0] - 640, dy: E[1] - 360, sun: a62sun(L * D2R), spin: 3 * (t - t0), sky: false, bloom: 0.15 }); glowArrow(E[0], E[1], E[0] + len, E[1], C.star, 9);
  if (hk > 0) { circle(E[0], E[1], 58 + 10 * (1 - hk), rgba(C.star, hk), 5); } return { E: E, tm: tm };
}
function a62carryTop(t, st) {
  const x = 1035; head(T('vernal equinox'), x, 104, fit(T('vernal equinox'), 400, 88), C.star); rise(t, cue('c5', 1) + 1.9, () => say(T('a direction'), x, 182, 46, C.text));
  rise(t, cue('c5', 2) - 0.15, () => { const s = T("the course book's line"), z = fitText(s, 400, 38), w = measure(s, F.SN(z)); say(s, x, 312, z, C.d); line(x - w / 2, 344, x + w / 2, 344, C.d, 4, [13, 11]); }); rise(t, st.tm - 0.3, () => say(T('one moment a year'), x, 392, fitText(T('one moment a year'), 400, 42), C.text));
  rise(t, cue('c5', 3) - 0.7, () => { say(T('always fixed'), x, 512, 60, C.star); glowArrow(x - 88, 560, x + 88, 560, C.star, 8); });
}

/* ------------------------------------------------------------------ D · sidereal time */
/* The Earth from above the north pole with the fixed arrow to the vernal equinox on the right. th: the angle from it to Greenwich, in degrees.
   On 7 December 2027 the Sun stands 253.6 degrees from the vernal equinox (right ascension), so the day side is true for the worked example. */
const a62raSun = 253.6 * D2R, a62th0 = 280.46061837, a62rate = 360.98564736629, a62D = 10201.9375;
function a62gmst(c, R, th, o) {
  o = o || {}; const a = th * D2R, b = o.arc === undefined ? 1 : o.arc, r = R * 1.15, len = o.len || 150, p = o.gr === undefined ? 1 : o.gr;
  a62polar(c[0], c[1], R, a, o.sun === undefined ? a62raSun : o.sun * D2R); if (o.ticks) for (let i = 0; i < 24; i++) { const on = o.ticks(i); a62ray(c, R * 1.05, R * (on ? 1.13 : 1.10), (o.from + 15.04 * (i + 1)) * D2R, on ? C.star : 'rgba(182,190,204,.5)', on ? 5 : 3); }
  const m = ((th % 360) + 360) % 360 * D2R; if (b > 0 && !o.spiral) { a62wedge(c, R * 0.98, 0, m * b, C.star, 0.20); if (m * b > 0.2) arcArrow(c[0], c[1], r, r, 0, -m * b, C.star, 7); if (th > 360 && m < 0.7) grp(1 - m / 0.7, () => { a62wedge(c, R * 0.98, 0, 2 * a62PI - 0.001, C.star, 0.20); circle(c[0], c[1], r, C.star, 7); }); }     // a full turn fades, it does not vanish
  (o.marks || []).forEach((q) => a62ray(c, 0, R * 1.32, q * D2R, 'rgba(243,240,231,.75)', 3.5, [9, 8]));
  glowArrow(c[0], c[1], c[0] + R + len, c[1], C.star, 9, o.ar === undefined ? 1 : o.ar); if (p > 0) { a62ray(c, 0, R * 1.32 * p, a, '#04101f', 11); a62ray(c, 0, R * 1.32 * p, a, C.a, 7); } dot(c[0], c[1], 7, C.text); return a62pt(c, R * 1.32, a);
}
function a62lens1(cx, cy, r, c, R, th, p, lbl) {  // the last degree under the magnifier: the dashed line and the line of now
  const from = a62pt(c, R * 1.16, th * D2R); a62lens(cx, cy, r, from, 13, () => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(-th * D2R); const g = r * 0.42 * p; ctx.fillStyle = rgba(C.star, 0.45); ctx.beginPath(); ctx.moveTo(-r, r * 0.34); ctx.lineTo(r, r * 0.46); ctx.lineTo(r, r * 0.46 - g * 2.1); ctx.lineTo(-r, r * 0.34 - g * 1.6); ctx.closePath(); ctx.fill(); line(-r, r * 0.34, r, r * 0.46, C.text, 5, [12, 10]); line(-r, r * 0.34 - g * 1.6, r, r * 0.46 - g * 2.1, C.a, 8); ctx.restore(); });
  if (lbl > 0) grp(lbl, () => say('1°', cx, cy, r * 0.56, C.starHot, 'center', { shadow: 26 }));
}
const a62G = { c: [388, 316], R: 186, x: 1040 };
const a62thD1 = (t) => 38 + 3.2 * (t - S('T3'));
function a62d1(t) {
  skyBack(t, { key: 9 }); const th = a62thD1(t), e = a62gmst(a62G.c, a62G.R, th, { ar: io(t, S('T3') + 0.5, 0.9), gr: io(t, cue('d1', 0) - 0.3, 0.8), arc: io(t, cue('d1', 1) - 0.3, 1.0) }); return { th: th, e: e };
}
function a62gLabels(t, st, a) { grp(a === undefined ? 1 : a, () => { say(T('vernal equinox'), a62G.c[0] + a62G.R + 66, a62G.c[1] + 40, 32, C.star, 'left'); say('0°', a62G.c[0] + a62G.R + 88, a62G.c[1] - 34, 42, C.star, 'center'); }); }
function a62gName(st, c, sz) { const a = st.th * D2R, p = a62pt(c, a62G.R * 1.32 + 30, a), s = Math.cos(a); say(T('Greenwich'), p[0] + s * 62, p[1], sz || 34, C.a, 'center'); }
function a62d1Top(t, st) {
  rise(t, S('T3') + 1.0, () => a62gLabels(t, st)); const x = a62G.x, k = cue('d1', 2) - 0.15; rise(t, k - 0.9, () => a62gName(st, a62G.c), 0);
  rise(t, cue('d1', 1) - 1.6, () => head(T('sidereal time'), x, 160, fit(T('sidereal time'), 420, 100), C.star)); rise(t, cue('d1', 1) - 0.1, () => say('θ = ' + Math.round(st.th) + '°', x - measure('θ = 66°', F.SN(84)) / 2, 290, 84, C.text, 'left', { shadow: 20 }));
}
function a62d2(t) {
  skyBack(t, { key: 9 }); const t0 = S('d2') + 0.25, t1 = cue('d2', 2) - 0.1, th0 = a62thD1(t0), u = lin(t, t0, t1 - t0), h = 24 * u, th = t < t0 ? a62thD1(t) : th0 + a62rate * u, k = u01(t, t0, 0.4);
  const e = a62gmst(a62G.c, a62G.R, th, { from: th0, arc: 1 - k, ticks: k > 0 ? (i) => h >= i + 1 : null, marks: k > 0.5 ? [th0] : [] });
  if (k > 0 && u > 0.03) { const N = 90, r0 = a62G.R * 1.21; ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 8 * K; ctx.beginPath(); for (let i = 0; i <= N; i++) { const q = a62pt(a62G.c, r0 + 12 * u * i / N, (th0 + a62rate * u * i / N) * D2R); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore(); }
  return { th: th, h: h, th0: th0, u: u };
}
function a62d2Top(t, st) {
  const x = a62G.x, b = cue('d2', 0) - 0.2, d = cue('d2', 1) - 0.25, o = cue('d2', 2) - 0.1; a62gLabels(t, st); if (st.u < 0.02) a62gName(st, a62G.c);
  clockFace(x + (HE ? 112 : -96), 116, 74, 10.5 * 3600 + st.h * 3600, { second: false }); say(Math.floor(st.h + 1e-6) + (HE ? ' שע׳' : ' h'), x + (HE ? -84 : 74), 118, HE ? 60 : 64, C.text);
  rise(t, b, () => { say('15.04°', x, 266, 92, C.star, 'center', { shadow: 20 }); say(T('an hour'), x, 334, 38, C.text); }); rise(t, d, () => { const s = T('one turn and 1° more'); say(s, x, 438, fitText(s, 440, 50), C.star); say(T('in 24 hours'), x, 500, 38, C.text); });
  const p = io(t, o, 0.5); if (p > 0) grp(p, () => a62lens1(676, 118, 84, a62G.c, a62G.R, st.th0 + 0.5, p, lin(t, o + 0.3, 0.3)));
}
/* the formula: it stays on the frame through the explanation and the example */
const a62F = { c: [262, 402], R: 118 };
function a62formula(t) {
  const y = 98, z = 62, f = '400 ' + z + 'px "STIX Two Text"', fi = 'italic 400 ' + z + 'px "STIX Two Text"', it = [['θ', fi, 0], ['=', f, -1], ['280.4606°', f, 1], ['+', f, -1], ['360.9856474°', f, 2], ['×', f, -1], ['D', fi, 3]], gap = 22;
  const k = [cue('d3', 0) - 0.2, cue('d3', 0) + 0.75, cue('d3', 1) - 0.1, cue('d3', 2) - 0.75], col = [C.star, C.text, C.b, C.a], w = it.map((q) => measure(q[0], q[1])), W0 = w.reduce((a, b) => a + b, 0) + gap * 6, ex = lin(t, S('d4') - 0.1, 0.4); let x = 640 - W0 / 2 + 24;
  glass(640 - 560, 34, 1120, mixN(168, 124, ex), { a: 0.84, edge: 'rgba(244,199,103,.6)' }); const cap = ['sidereal time', 'at J2000', 'every day', 'days since J2000'];
  it.forEach(([str, fo, n], i) => { const on = n < 0 ? lin(t, k[i === 1 ? 1 : i === 3 ? 2 : 3], 0.4) : lin(t, k[n], 0.4), c = n < 0 ? C.text : col[n], cx = x + w[i] / 2; ctx.save(); ctx.globalAlpha *= 0.30 + 0.70 * on; text(str, cx, y, c, fo); ctx.restore(); if (n >= 0) grp(on * (1 - ex), () => say(T(cap[n]), cx + [22, 0, -34, -52][n], y + 62, 30, c, 'center', { shadow: 0 })); x += w[i] + gap; });
}
function a62d3(t) {
  skyBack(t, { key: 9 }); const p = cue('d3', 1) - 0.1, d = Math.max(0, t - p) / 1.15, n = Math.floor(d), f = clamp((d - n) / 0.8), day = Math.min(4, n + a62ease(f)), th = a62th0 + a62rate * day; a62gmst(a62F.c, a62F.R, th, { len: 110, sun: a62raJ + 1.1 * day, gr: io(t, cue('d3', 0) + 0.3, 0.6), arc: io(t, cue('d3', 0) + 0.5, 0.9) }); return { th: th, day: day };
}
function a62d3Top(t, st) {
  rise(t, S('d3') + 0.6, () => say(T('vernal equinox'), a62F.c[0] + a62F.R + 44, a62F.c[1] + 36, 30, C.star, 'left'));
  rise(t, cue('d3', 0) + 0.75, () => { const done = Math.floor(st.day + 1e-6); glass(712, 256, 488, 300, { a: 0.8 }); [['D', String(done), C.a, 340], ['θ', (a62th0 + a62rate * done).toFixed(1).replace(/^(\d)(\d{3}\.)/, '$1,$2') + '°', C.star, 466]].forEach(([n, v, c, y]) => { text(n, 786, y, c, 'italic 400 72px "STIX Two Text"'); text('=', 850, y, C.text, '400 60px "STIX Two Text"'); say(v, 900, y + 2, 68, c, 'left', { shadow: 0 }); }); });
}
const a62raJ = 281.3;                                                                                         // the Sun's right ascension at J2000: at noon Greenwich faces it
const a62left = () => Math.min(cue('d4', 3) - 0.25, cue('d4', 2) + 1.75);                                           // the moment the voice says what remains: the English cue word comes after the number
function a62d4(t) {
  skyBack(t, { key: 9 }); const th = a62th0 + a62rate * a62D, m = ((th % 360) + 360) % 360, c = a62F.c, R = a62F.R, k0 = cue('d4', 0) + 1.4, u = a62ease(lin(t, k0, cue('d4', 1) + 0.25 - k0)), z = io(t, cue('d4', 2) - 0.1, a62left() + 0.3 - cue('d4', 2)), loops = 5, first = a62th0 + a62rate * 4;
  const now = u <= 0 ? first : first + (m + 360 * 6 - first % 360) * u; a62gmst(c, R, now, { len: 110, spiral: 1, sun: mixN(a62raJ + 4.4, 253.6 + 360, u) });
  const tot = m + 360 * loops * (1 - z), g = lin(t, S('d4') + 0.2, 0.5), q = u <= 0 ? (first % 360) : mixN(first % 360, tot, u); ctx.save(); ctx.globalAlpha *= g; ctx.strokeStyle = C.star; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); const N = Math.max(8, Math.ceil(q / 4)); for (let i = 0; i <= N; i++) { const a = q * i / N, w = a62pt(c, R * 1.13 + 9.5 * a / 360, a * D2R); i ? ctx.lineTo(w[0], w[1]) : ctx.moveTo(w[0], w[1]); } ctx.stroke(); ctx.restore(); a62wedge(c, R * 0.98, 0, m * D2R, C.star, 0.26 * lin(t, a62left() + 0.05, 0.4)); return { m: m };
}
function a62d4Top(t, st) {
  const x = 880, a = cue('d4', 0) - 0.2, b = cue('d4', 0) + 1.3, b1 = cue('d4', 1) + 0.25, dn = (10201.9375 * a62ease(lin(t, b + 0.1, b1 - b - 0.1))).toFixed(4).replace(/^(\d+)(\d{3}\.)/, '$1,$2'), c = cue('d4', 2) - 0.2, d = a62left(), mn = (s, y, z, col) => text(s, x, y, col, '400 ' + z + 'px "STIX Two Text"');
  rise(t, a, () => { say(T('7 December 2027'), x + SX(-120), 212, 38, C.text); say('10:30 UTC', x + SX(170), 212, 38, C.a); }); rise(t, b, () => { const f = '400 58px "STIX Two Text"', x1 = x - measure('D = 10,201.9375', f) / 2; text('D = ' + dn, x1, 278, C.a, f, 'left'); }); rise(t, b1 + 0.35, () => mn('θ = 3,683,033.47°', 350, 58, C.text));
  rise(t, c, () => { say(ltr('−10,230'), x + SX(-130), 424, 52, C.d); say(T('whole turns'), x + SX(120), 426, 38, C.d); }); if (t > d - 0.3) glowLine(x - 250, 466, x + 250, 466, 'rgba(243,240,231,.6)', 3, u01(t, d - 0.3, 0.4)); rise(t, d, () => say('θ = 233.5°', x, 536, 100, C.star, 'center', { shadow: 26 }));
}
function a62d5(t) {
  skyBack(t, { key: 9 }); const y0 = 233.47, a = S('d5') + 0.25, u = a62ease(lin(t, a, 1.7)), c = [384, 306], R = 176; a62gmst(c, R, y0 + a62rate * u, { arc: 1, marks: [y0], len: 130 }); return { c: c, R: R, u: u };
}
function a62d5Top(t, st) {
  const x = 930, a = cue('d5', 0) - 0.15, b = cue('d5', 1) - 0.2, f = cue('d5', 2) - 0.25, m = cue('d5', 1) + 1.0, p = io(t, b - 0.9, 0.6);
  if (p > 0) grp(p, () => a62lens1(116, 486, 92, st.c, st.R, 233.97, p, lin(t, b, 0.3)));
  rise(t, S('d5') + 0.05, () => { say('233.5°', x + SX(-190), 170, 60, C.ink2); say(T('7 December 2027').replace(' 2027', ''), x + SX(-190), 104, 32, C.ink2); });
  glowArrow(x + SX(-84), 170, x + SX(-10), 170, C.text, 6, io(t, a + 0.1, 0.5)); rise(t, a, () => { say(T('8 December 2027').replace(' 2027', ''), x + SX(150), 104, 32, C.text); }); rise(t, a + 1.45, () => say('234.5°', x + SX(150), 170, 88, C.star, 'center', { shadow: 24 }));
  rise(t, b, () => say(T('1° more'), x, 280, 64, C.b));
  rise(t, m, () => { glass(650, 340, 560, 236, { a: 0.84, edge: 'rgba(244,199,103,.7)' }); a62mini([HE ? 1070 : 806, 520], 42, 1, 1, { deg: 1 }); });
  rise(t, f, () => { const xx = HE ? 850 : 1040; a62stop(xx, 424, 46, 3.93 * io(t, f, 0.6)); say(T('almost 4 minutes'), xx, 526, fitText(T('almost 4 minutes'), 310, 36), C.star, 'center', { shadow: 0 }); });
}
/* the picture of section A as a sign: the star straight up, the Sun one step to the side, the last degree between them */
function a62mini(c, R, turn, done, o) {
  o = o || {}; const up = a62PI / 2, st = a62A.step, sd = up + st, ob = up + 2 * a62PI * turn + st * done, l = R * 3.2; line(c[0], c[1] - R, c[0], c[1] - l, '#cfe6ff', 3, [8, 7]); a62star(c[0], c[1] - l - 6, R * 0.28); const s = a62pt(c, l, sd); a62ray(c, R, l - R * 0.4, sd, C.star, 4); sunGlow(s[0], s[1], R * 0.2, 0.9);
  a62wedge(c, R * 2.15, up, sd, C.star, 0.18 + 0.22 * done); a62arc(c, R * 2.15, up, sd, C.star, 5); a62polar(c[0], c[1], R, ob - a62A.lon, sd); a62ray(c, 0, R, ob, C.c, 3.5); a62person(a62pt(c, R, ob), ob, R * 0.72); if (o.deg) { const q = a62pt(c, R * 2.72, (up + sd) / 2); say('1°', q[0] + 3, q[1], 30, C.starHot, 'center'); }
}
function a62link(t) {
  skyBack(t, { key: 10 }); const u = t - S('d6'), el = 21 * D2R, az = -58 * D2R, c = [424, 334], R = 166, V = { cam: G3.mul(G3.eci(Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)), 14), up: [0, 1, 0], fov: a62fov(14, R), dx: c[0] - 640, dy: c[1] - 360, sky: false, bloom: 0.2 }, th = (268 + 3.4 * u) * D2R;
  const P = G3.earth(Object.assign({ sun: G3.eci(0.55, -0.72, 0.35), spin: th }, V)), O = G3.orbit(1.5, 58, 20), ph = 0.6 + 0.20 * u, s = O.at(ph), q = P(s), or = io(t, cue('d6', 0) - 0.35, 1.0), tg = io(t, cue('d6', 1) - 0.25, 0.6), k = io(t, cue('d6', 2) - 0.75, 1.0);
  const mer = Array.from({ length: 31 }, (_, i) => G3.spinY(G3.ll(90 - i * 3, 0, 1.006), th)); G3.path3(P, mer, C.a, 6, { back: 0 });
  if (k > 0) { const A = Array.from({ length: 91 }, (_, i) => { const a = th * k * i / 90; return G3.eci(1.24 * Math.cos(a), 1.24 * Math.sin(a), 0); }); G3.path3(P, A, C.star, 8, { back: 0.16, glow: 8 }); const G = G3.eci(1.24 * Math.cos(th), 1.24 * Math.sin(th), 0); if (k > 0.95) { const o = P(G3.mul(G, 1 / 1.24)), e = P(G); line(o.x, o.y, e.x, e.y, C.a, 6); } }
  const k2 = io(t, cue('d6', 2) + 0.25, 0.7), lo = 34.78 * D2R; if (k2 > 0) { G3.path3(P, Array.from({ length: 25 }, (_, i) => { const a = th + lo * k2 * i / 24; return G3.eci(1.24 * Math.cos(a), 1.24 * Math.sin(a), 0); }), C.c, 8, { back: 0.2, glow: 6 }); G3.path3(P, Array.from({ length: 31 }, (_, i) => G3.spinY(G3.ll(90 - i * 3, 34.78, 1.006), th)), rgba(C.c, k2), 5, { back: 0 }); }
  G3.path3(P, O.pts, C.b, 5, { back: 0.25, glow: 8, p: or }); const o = P([0, 0, 0]), e = P([2.15, 0, 0]), rim = P([1.0, 0, 0]); line(o.x, o.y, rim.x, rim.y, rgba(C.star, 0.55), 5); glowArrow(rim.x, rim.y, e.x, e.y, C.star, 9);
  const g = P(G3.spinY(G3.ll(32.08, 34.78, 1.01), th)); if (tg > 0 && !g.hid) grp(tg, () => pulse(g.x, g.y, t, C.c, 46)); if (or > 0.5) grp(lin(or, 0.5, 0.4), () => { if (!q.hid) G3.sat({ cam: [3.4, 2.4, 8], fov: 36, scale: 0.46, dx: q.x - 640, dy: q.y - 360, sun: [-0.4, 0.6, 0.6], bloom: 0.2 }); });
  return { e: e, g: g };
}
function a62linkTop(t, st) {
  const x = 1050, r = (c, a, b, y, col) => rise(t, c - 0.15, () => { say(T(a), x, y, fitText(T(a), 380, 56), col); say(T(b), x, y + 56, 36, C.text); }); say(T('vernal equinox'), st.e.x + 18, st.e.y + 2, 32, C.star, 'left');
  r(cue('d6', 0), 'the orbit', 'among the stars', 118, C.b); r(cue('d6', 1), 'the target', 'on the ground', 262, C.c); r(cue('d6', 2) - 0.75, 'sidereal time', 'connects', 494, C.star);
}

/* ------------------------------------------------------------------ E · three things to take; the next topic */
function a62take(t) { skyBack(t, { key: 11 }); }
function a62takeTop(t) {
  say(T('THREE THINGS TO TAKE AWAY'), 640, 50, 30, C.star, 'center', { ls: '0.1em' }); const k = [cue('e1', 0) - 0.25, cue('e2', 0) - 0.15, cue('e3', 0) - 0.1], y = 86, h = 504, act = k.map((q, i) => (i === 0 ? 1 : io(t, q, 0.6)) * (i < 2 ? 1 - io(t, k[i + 1], 0.6) : 1)); let x = 30;
  act.forEach((a, i) => { const w = 268 + 372 * a, x0 = RX(x, w), on = i === 0 ? io(t, k[0], 0.5) : lin(t, k[i], 0.4); x += w + 22;
    clipCard(x0, y, w, h, () => { if (on > 0) grp(on, () => a62items[i](t, x0, y, w, h, a)); }, { a: 0.72, edge: a > 0.5 ? 'rgba(244,199,103,.85)' : undefined, lw: 1.5 + 1.5 * a }); badge(i + 1, HE ? x0 + w - 44 : x0 + 44, y + 44, 26, C.star, on > 0.3); });
}
const a62items = [(t, x, y, w, h, a) => {
  const c = [x + mixN(w / 2 + 26, 300, a), y + 312], R = mixN(56, 74, a), t0 = cue('e1', 0), u = a62ease(lin(t, t0 + 0.2, 1.5)), v = a62ease(lin(t, cue('e1', 1) - 0.2, 0.9)), m = cue('e1', 2) - 1.9, z = io(t, m, 1.2) * a, l = R * 3.2, S0 = a62pt(c, l, a62PI / 2 + a62A.step);
  if (z > 0) { const E0 = [S0[0], S0[1] + l]; ctx.save(); ctx.beginPath(); ctx.arc(S0[0], S0[1], l, 0.55, a62PI - 0.55); ctx.strokeStyle = rgba(C.b, 0.7 * z); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); grp(0.45 * z, () => a62polar(E0[0], E0[1], R, a62PI / 2 - a62A.lon, a62PI / 2)); a62wedge(S0, l * 0.5, -a62PI / 2, -a62PI / 2 + a62A.step * z, C.b, 0.45); arcArrow(S0[0], S0[1], l * 0.5, l * 0.5, a62PI / 2, a62PI / 2 - a62A.step * z, C.b, 6); }
  a62mini(c, R, u, v); if (a > 0.6) grp(lin(a, 0.6, 0.4), () => { const xx = x + w - 124, d1 = a62hm(1436); a62star(xx, y + 130, 24); say(d1, xx, y + 182, fitText(d1, 214, 36), '#cfe6ff', 'center', { shadow: 0 }); grp(lin(t, cue('e1', 1) - 0.2, 0.3), () => { a62sunIcon(xx, y + 252, 24); say(HE ? '24 שעות' : '24 h', xx, y + 314, 40, C.star, 'center', { shadow: 0 }); }); });
  rise(t, cue('e1', 1) - 0.2, () => a62two('4 minutes shorter', x, y, w, h, a));
}, (t, x, y, w, h, a) => {
  const s = io(t, cue('e2', 1) - 0.9, 0.8) * a, cy = y + 236 - 6 * a * (1 - s), R = mixN(mixN(76, 86, a), 70, s), cx = x + w / 2, pair = [[-1, a62PI / 2], [1, -a62PI / 2]]; if (s > 0) sunGlow(cx, cy, 26, s);
  pair.forEach(([d, L], i) => { if (i && s <= 0) return; grp(i ? s : 1, () => { const xx = cx + d * 196 * s, P = a62globeAt('a62t' + i, xx, cy, R, L, 0.10, i ? 0.2 : 0.9), z = P(a62e(0, 0, 1.6)), o = P([0, 0, 0]); line(o.x, o.y - R, z.x, z.y, C.text, 3, [8, 7]); a62axis(P, 1.6, mix(C.a, C.star, s), 6, 0.35); a62arc([xx, cy], R * 1.42, a62PI / 2, a62PI / 2 - a62EPS, C.star, 5); }); });
  say('23.44°', x + w / 2, y + mixN(378, 396, a), mixN(46, 64, a), C.star, 'center', { shadow: 0 }); rise(t, cue('e2', 1) - 0.4, () => a62two('the tilt makes the seasons', x, y, w, h, a));
}, (t, x, y, w, h, a) => {
  const c = [x + w / 2 - 64, y + 242], R = 108, th = 26 + 9 * (t - S('e3')), p = io(t, cue('e3', 1) - 0.3, 0.9); const e = a62gmst(c, R, th, { arc: p, len: 150, gr: io(t, cue('e3', 0) + 2.8, 0.7) }); say(T('vernal equinox'), c[0] + R + 22, c[1] + 38, 30, C.star, 'left'); if (t > cue('e3', 0) + 3.2) { const q = a62pt(e, 26, th * D2R); say(T('Greenwich'), q[0] + 66 * Math.cos(th * D2R), q[1], 32, C.a, 'center'); }
  if (p > 0.3) { const q = a62pt(c, R * 1.5, 26 * D2R); grp(lin(p, 0.3, 0.4), () => text('θ', q[0], q[1], C.star, 'italic 600 54px "STIX Two Text"')); } const s = t < cue('e3', 1) - 0.4 ? 'a fixed direction' : 'sidereal time'; rise(t, t < cue('e3', 1) - 0.4 ? cue('e3', 0) + 0.8 : cue('e3', 1) - 0.4, () => a62two(s, x, y, w, h, a));
}];
function a62two(s, x, y, w, h, a) { const big = a > 0.5, L = big ? [T(s)] : fitLines(T(s), F.SN(32), w - 30), z = big ? 44 : 32; L.forEach((l, i) => say(l, x + w / 2, y + h - 48 + (i - (L.length - 1) / 2) * 40, fitText(l, w - 34, z), C.text, 'center', { shadow: 0 })); }
function a62where(t) { chase({ lat: 30, lon: 12, hdg: 55, r: 1.2, u: 0.0075 * (t - S('e4')) + 0.1, cam: [3.4, 3.1, 5.6], fov: 40, sun: [0.5, 0.62, 0.45], dy: -40, sat: { scale: 0.74, dy: -30 } }); }
function a62whereTop(t) {
  shade(0.35, 'top'); rise(t, cue('e4', 0) - 0.3, () => { clockFace(X(196), 236, 118, 10.5 * 3600 + (t - S('e4')), {}); say(T('a clock'), X(196), 402, 44, C.text); });
  const d = io(t, cue('e4', 1) - 0.3, 0.8); if (d > 0) { glowArrow(X(948), 318, X(1174), 150, C.star, 10, d); a62star(X(1204), 126, 26, lin(d, 0.8, 0.2)); } rise(t, cue('e4', 1) - 0.1, () => say(T('a fixed direction'), X(1070), 402, fitText(T('a fixed direction'), 360, 44), C.star));
  const w = cue('e4', 2) - 0.25; rise(t, w, () => head(T('where?'), 640, 92, 130, C.star));
}
/* four sets of axes; in the second the satellite and the ground stand still and the stars turn, in the first it is the other way round */
function a62next(t) { skyBack(t, { key: 12 }); }
function a62nextTop(t) {
  const f = cue('e5', 0) - 0.3, k = [cue('e5', 2) - 0.2, cue('e5', 1) - 0.2], w = 284, h = 372, y = 214; rise(t, S('e5') + 0.05, () => say(T('Next topic'), 640, 56, 32, C.star, 'center', { ls: '0.08em' })); rise(t, f, () => head(T('Four sets of axes'), 640, 136, 110));
  const om = 0.95, a0 = 0.5, u = t - S('e5'), ro = 108;
  for (let i = 0; i < 4; i++) rise(t, f + 0.1 + i * 0.13, () => { const x = X(176 + i * 309), cy = y + 150, live = i < 2 ? io(t, k[i], 0.4) : 0, c = [x, cy], dimd = i > 1 ? 1 - 0.45 * io(t, k[1], 0.4) : 1; grp(dimd, () => clipCard(x - w / 2, y, w, h, () => {
    if (i < 2) {
      const sp = i ? a0 : a0 + om * u, sky = i ? -om * u : 0; for (let j = 0; j < 34; j++) { const q = a62pt(c, 30 + ((j * 53) % 170), j * 2.4 + sky); if (Math.abs(q[0] - x) < w / 2 - 6 && q[1] < y + 292 && q[1] > y + 6) dot(q[0], q[1], 1.3 + (j % 3) * 0.6, 'rgba(223,234,255,.75)'); }
      circle(x, cy, ro, rgba(C.b, i ? 0.35 : 0.8), 3, i ? [7, 8] : undefined); a62polar(x, cy, 34, sp, 0.6 + sky); const s = a62pt(c, ro, sp + 0.6); if (!i && live > 0) for (let j = 0; j < 46; j++) grp(live * (1 - j / 46) * 0.8, () => { const v = a62pt(c, ro, sp + 0.6 - j * 0.045); dot(v[0], v[1], 8 * (1 - j / 52), C.star); });
      const A = i ? sp : 0; glowArrow(x, cy, ...a62pt(c, 82, A), C.b, 5); glowArrow(x, cy, ...a62pt(c, 82, A + a62PI / 2), C.c, 5); dot(x, cy, 6, C.a); if (i && live > 0) circle(s[0], s[1], 26, rgba(C.c, live), 4); saticon(s[0], s[1], 1.5, sp + 0.6 > 0 ? -(sp + 0.6) + a62PI / 2 : 0, C.text);
    } else { const r = i === 2 ? 0 : 0.42, q = [x, cy + 6]; circle(x, cy + 250, 176, rgba(C.a, 0.8), 3); saticon(q[0], q[1], 3.4, -r, C.text); const g = (a, col) => glowArrow(q[0], q[1], ...a62pt(q, 92, a), col, 6); g(r, C.b); g(r - a62PI / 2, C.a); dot(q[0], q[1], 8, C.c); if (i === 3) { ctx.save(); ctx.globalAlpha *= 0.5; line(q[0], q[1], q[0] + 92, q[1], C.b, 3, [7, 7]); line(q[0], q[1], q[0], q[1] + 92, C.a, 3, [7, 7]); ctx.restore(); } }
    const g = ctx.createLinearGradient(0, y + h - 96, 0, y + h - 60); g.addColorStop(0, 'rgba(8,14,34,0)'); g.addColorStop(1, 'rgba(8,14,34,.96)'); ctx.fillStyle = g; ctx.fillRect(x - w / 2, y + h - 96, w, 96);
  }, { edge: live > 0.5 ? 'rgba(244,199,103,.9)' : undefined, lw: 1.5 + 1.5 * live })); if (i < 2 && live > 0) grp(live, () => say(T(i ? 'stands still' : 'flies'), x, y + h - 40, 42, i ? C.c : C.star, 'center', { shadow: 0 })); });
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st);
    scene(t, 0, S('a1') - 0.1, keep(a62title), use(a62titleTop), { first: 1 });
    scene(t, S('a1') - 0.1, S('a2') - 0.05, keep(a62a1), use(a62a1Top));
    scene(t, S('a2') - 0.05, S('a3') + 0.7, keep(a62a2), use(a62a2Top), { d: 0.3 });
    scene(t, S('a3') + 0.7, S('a4') - 0.05, keep(a62a3), use(a62a3Top), { d: 0.5 });
    scene(t, S('a4') - 0.05, S('T1') + 0.2, keep(a62a4), use(a62a4Top), { d: 0.6 });
    const cut = cue('b1', 2) - 0.45, c5 = cue('c5', 1) + 1.8;
    scene(t, S('T1') + 0.2, cut, keep(a62tilt), use(a62tiltTop));
    scene(t, cut, S('b2') - 0.05, a62four, a62fourTop, { d: 0.5 });
    scene(t, S('b2') - 0.05, S('b3') - 0.05, keep((q) => a62season(q, 'b2')), use((q, z) => a62seasonTop(q, 'b2', z)));
    scene(t, S('b3') - 0.05, S('b4') - 0.05, keep((q) => a62season(q, 'b3')), use((q, z) => a62seasonTop(q, 'b3', z)));
    scene(t, S('b4') - 0.05, S('b5') - 0.05, keep(a62dist), use(a62distTop));
    scene(t, S('b5') - 0.05, S('T2') + 0.2, keep(a62equator), use(a62equatorTop));
    scene(t, S('T2') + 0.2, S('c2') - 0.05, keep(a62sky), use(a62skyTop));
    scene(t, S('c2') - 0.05, c5, keep(a62sphere));
    const top = (t0, t1, fn) => { if (t > t0 && t < t1) grp(Math.min(lin(t, t0 + 0.05, 0.3), 1 - lin(t, t1 - 0.25, 0.25)), () => fn(t, st)); };
    if (t < c5) { top(S('c2') + 0.1, S('c3') - 0.05, a62c2Top); top(S('c3') - 0.05, S('c4') - 0.05, a62c3Top); top(S('c4') - 0.05, S('c5') - 0.0, a62c4Top); top(S('c5') - 0.25, c5, a62c5Top); }
    scene(t, c5, S('T3') + 0.2, keep(a62carry), use(a62carryTop));
    scene(t, S('T3') + 0.2, S('d2'), keep(a62d1), use(a62d1Top));
    scene(t, S('d2'), S('d3') - 0.05, keep(a62d2), use(a62d2Top), { d: 0.05 });
    scene(t, S('d3') - 0.05, S('d4') - 0.05, keep(a62d3), use(a62d3Top));
    scene(t, S('d4') - 0.05, S('d5') - 0.05, keep(a62d4), use(a62d4Top), { d: 0.3 });
    if (t > S('d3') && t < S('d5') - 0.05) grp(Math.min(lin(t, S('d3') + 0.1, 0.4), 1 - lin(t, S('d5') - 0.3, 0.25)), () => a62formula(t));
    scene(t, S('d5') - 0.05, S('d6') + 0.6, keep(a62d5), use(a62d5Top));
    scene(t, S('d6') + 0.6, S('T4') + 0.2, keep(a62link), use(a62linkTop));
    scene(t, S('T4') + 0.2, S('e4') - 0.05, a62take, a62takeTop);
    scene(t, S('e4') - 0.05, S('e5') - 0.05, a62where, a62whereTop);
    scene(t, S('e5') - 0.05, DUR + 5, a62next, a62nextTop);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
