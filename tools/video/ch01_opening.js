/* Apollo chapter 1 opening video, "Why doesn't a satellite fall?" (2026-12-08): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch01_opening_script.py.
   Timeline: courses/apollo/chapters/01-orbital-mechanics/videos/opening/timeline.<lang>.json. Loaded after core.js (ch01_opening.html).
   Scenes: A everything falls, yet the station stays up · B the usual answer is wrong · C Newton's cannon, a fall that keeps
   missing · D the chapter's four steps · E what you need, and what you will be able to do.
   Numbers follow the chapter: R = 6371 km, mu = 398600.4418 km^3/s^2; the station at 420 km (7.66 km/s, 92.8 min, 88 % of g);
   4.9 m of fall in the first second against 4.9 m of curve along 7.9 km; 35,786 km (r = 42,164 km) for 23 h 56 min. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 1 · ORBITAL MECHANICS': 'פרק 1 · מכניקה מסלולית', "Why doesn't a satellite fall?": 'למה לוויין לא נופל?',
  'more than 400 t': 'יותר מ-400 טון', 'football field': 'מגרש כדורגל', '109 m': '109 מ׳',
  'no engine': 'בלי מנוע', 'no support': 'בלי תמיכה', 'since 1998': 'מאז 1998', '1 lap: 92.8 min': 'הקפה: 92.8 דק׳',
  '"No gravity in space"': '"בחלל אין כבידה"', '420 km': '420 ק״מ', '6371 km': '6371 ק״מ', 'less than 1 cm': 'פחות מ-1 ס״מ', '12 cm': '12 ס״מ',
  'gravity at the ground': 'הכבידה על הקרקע', 'gravity at 420 km': 'הכבידה בגובה 420 ק״מ',
  'Isaac Newton': 'אייזק ניוטון', "Newton's cannon": 'התותח של ניוטון', 'mountain not to scale': 'ההר לא בקנה מידה',
  '1 second': 'שנייה אחת', 'without gravity': 'בלי כבידה', '4.9 m': '4.9 מ׳', '7.9 km': '7.9 ק״מ', 'same height': 'אותו גובה',
  'ORBIT': 'מסלול', 'a fall that keeps missing': 'נפילה שמחטיאה', '420 km · 7.66 km/s': '420 ק״מ · 7.66 ק״מ/ש׳',
  'Vectors and motion': 'וקטורים ותנועה', "Forces and Newton's laws": 'כוחות וחוקי ניוטון', 'Gravity and free fall': 'כבידה ונפילה חופשית',
  'Circular motion': 'תנועה מעגלית', 'speed 7.66 km/s · constant': 'גודל המהירות 7.66 ק״מ/ש׳ · קבוע', 'no force': 'בלי כוח',
  'straight line': 'קו ישר', 'Apollo 15 · 1971': 'אפולו 15 · 1971', 'hammer': 'פטיש', 'feather': 'נוצה', 'Moon': 'הירח',
  'falling together': 'נופלים יחד', 'one lap: 92.8 min': 'הקפה: 92.8 דק׳', 'one lap: 23 h 56 min': 'הקפה: 23 שע׳ 56 דק׳',
  '35,786 km': '35,786 ק״מ', '7.66 km/s': '7.66 ק״מ/ש׳', '3.07 km/s': '3.07 ק״מ/ש׳', 'same spot': 'אותה נקודה',
  '1 lap = 1 turn of the Earth': 'הקפה אחת = סיבוב אחד של כדור הארץ', 'CHAPTER 1': 'פרק 1', 'Orbital mechanics': 'מכניקה מסלולית',
  'Forces, gravity and motion in orbit': 'כוחות, כבידה ותנועה במסלול', "explain why a satellite doesn't fall": 'להסביר למה לוויין לא נופל',
  'work out how fast it must fly': 'לחשב באיזו מהירות הוא חייב לטוס', 'station enlarged': 'התחנה מוגדלת'
});
const RE = 6371, H_ISS = 420, R_GEO = 42164;
const K_ISS = (RE + H_ISS) / RE;                 // orbit radius of the station in Earth radii (1.066)
const F_SYM = 'italic 600 30px "STIX Two Text"', F_MATH = (s) => '400 ' + s + 'px "STIX Two Math"';
const smooth = (t, t0, d) => eio3(lin(t, t0, d));
const polar = (cx, cy, r, th) => [cx + r * Math.sin(th), cy - r * Math.cos(th)];   // th: clockwise from the top (radians)

/* ------------------------------------------------------------------ props */
function keyIcon(x, y, s, rot) {          // a house key, bow centre at (x, y), hanging down
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
  ctx.strokeStyle = C.star; ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.arc(0, 0, 11, 0, 2 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 11); ctx.lineTo(0, 47); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 31); ctx.lineTo(8, 31); ctx.lineTo(8, 36); ctx.lineTo(4, 36); ctx.lineTo(4, 40); ctx.lineTo(9, 40); ctx.lineTo(9, 45); ctx.lineTo(0, 45); ctx.stroke();
  ctx.restore();
}
function stoneIcon(x, y, rot) {           // centre (x, y), about 34 x 24
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  ctx.beginPath(); [[-17, 4], [-12, -9], [-2, -12], [11, -9], [17, 1], [12, 11], [-4, 12], [-14, 10]].forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath(); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
function appleIcon(x, y, rot) {           // centre (x, y), radius 14
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  ctx.fillStyle = '#e8605e'; ctx.beginPath(); ctx.moveTo(0, -9);
  ctx.bezierCurveTo(8, -16, 18, -8, 15, 3); ctx.bezierCurveTo(13, 12, 6, 16, 0, 13); ctx.bezierCurveTo(-6, 16, -13, 12, -15, 3); ctx.bezierCurveTo(-18, -8, -8, -16, 0, -9); ctx.fill();
  line(0, -9, 2, -18, C.ink2, 2.2);
  ctx.fillStyle = C.c; ctx.beginPath(); ctx.ellipse(7, -16, 6, 3, -0.5, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
}
function planeIcon(x, y, s, rot, flip) {  // side view, nose to +x (flip: nose to -x); centre (x, y)
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1); ctx.rotate(rot || 0); ctx.scale(s, s);
  ctx.fillStyle = C.ink2;
  ctx.beginPath(); ctx.moveTo(-40, -3); ctx.lineTo(30, -5); ctx.quadraticCurveTo(44, -3, 44, 0); ctx.quadraticCurveTo(44, 4, 30, 5); ctx.lineTo(-36, 4); ctx.closePath(); ctx.fill();   // fuselage
  ctx.beginPath(); ctx.moveTo(-40, -3); ctx.lineTo(-46, -19); ctx.lineTo(-38, -19); ctx.lineTo(-28, -4); ctx.closePath(); ctx.fill();   // fin
  ctx.fillStyle = C.muted; ctx.beginPath(); ctx.moveTo(-4, 1); ctx.lineTo(10, 1); ctx.lineTo(-6, 12); ctx.lineTo(-14, 12); ctx.closePath(); ctx.fill();   // wing
  ctx.fillStyle = C.sky; for (let i = 0; i < 6; i++) dot(22 - i * 8, -1, 1.4, C.sky);   // windows
  ctx.restore();
}
function puff(x, y, t, t0, col) {          // a small landing puff
  const u = lin(t, t0, 0.5); if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - u; ctx.strokeStyle = col || C.ink2; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, 6 + 22 * u, 3 + 6 * u, 0, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore();
}
function issTop(cx, cy, s, rot) {         // the space station from above, 1 unit = 1 m (109 m truss, 73 m of modules), centre (cx, cy)
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot || 0); ctx.scale(s, s);
  const lw = 1.4 / s;
  ctx.lineJoin = 'round';
  // modules along the flight direction (y), the Russian segment aft (negative y)
  const mod = (x, y, w, h) => { rrect(x, y, w, h, Math.min(w, h) / 2); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = lw; ctx.stroke(); };
  ctx.fillStyle = hx(C.a, '88'); ctx.fillRect(-16, -31, 12, 3.4); ctx.fillRect(4, -31, 12, 3.4);   // the service module's small arrays
  mod(-2.2, -36, 4.4, 13); mod(-2.1, -23, 4.2, 12.5); mod(-2.3, -10.5, 4.6, 8); mod(-2.2, -2.5, 4.4, 17); mod(-2.3, 14.5, 4.6, 8);
  mod(-13.5, 15.6, 11.2, 4.4); mod(2.3, 15.6, 13, 4.4); mod(-2, 22.5, 4, 14.5);
  // the truss across, and the radiators
  ctx.fillStyle = C.ink2; ctx.fillRect(-54.5, -1.1, 109, 2.2);
  ctx.fillStyle = hx(C.text, '55'); ctx.fillRect(-26, -12, 5, 10); ctx.fillRect(21, -12, 5, 10);
  // eight solar array wings, 34 x 11.6 m, two pairs on each outer truss segment
  [-48.5, -35, 35, 48.5].forEach((x) => [-1, 1].forEach((sg) => {
    const y0 = sg < 0 ? -36.6 : 2.6;
    const g = ctx.createLinearGradient(x - 5.8, 0, x + 5.8, 0); g.addColorStop(0, hx(C.a, 'aa')); g.addColorStop(1, hx(C.a, '66'));
    ctx.fillStyle = g; ctx.fillRect(x - 5.8, y0, 11.6, 34);
    ctx.strokeStyle = hx(C.a, 'ee'); ctx.lineWidth = lw; ctx.strokeRect(x - 5.8, y0, 11.6, 34);
    ctx.strokeStyle = hx(C.sky, '88'); ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + 34); ctx.stroke();
    ctx.fillStyle = C.ink2; ctx.fillRect(x - 0.6, sg < 0 ? -2.6 : 1.1, 1.2, 1.5);
  }));
  ctx.restore();
}
const fieldEnd = () => Math.max(cue('a5', 1), cue('a4', 1) + 2.4);   // the pitch stays until "nothing supports it", 2.4 s at least
function soccerField(cx, cy, s, a) {      // 105 x 68 m pitch, s px per metre
  grp(a, () => {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    const lw = 1.5 / s; ctx.strokeStyle = hx(C.c, 'cc'); ctx.lineWidth = lw;
    ctx.fillStyle = hx(C.c, '1c'); ctx.fillRect(-52.5, -34, 105, 68); ctx.strokeRect(-52.5, -34, 105, 68);
    for (let i = -5; i <= 4; i += 2) { ctx.fillStyle = hx(C.c, '10'); ctx.fillRect(i * 10.5, -34, 10.5, 68); }
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 34); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 9.15, 0, 2 * Math.PI); ctx.stroke();
    [-1, 1].forEach((sg) => { ctx.strokeRect(sg < 0 ? -52.5 : 52.5 - 16.5, -20.16, 16.5, 40.32); ctx.strokeRect(sg < 0 ? -52.5 : 52.5 - 5.5, -9.16, 5.5, 18.32); });
    ctx.restore();
  });
}
function basketball(cx, cy, r) {
  const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
  g.addColorStop(0, '#f0a052'); g.addColorStop(1, '#a8501c');
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill(); ctx.clip();
  ctx.strokeStyle = 'rgba(20,10,4,.85)'; ctx.lineWidth = r * 0.028;
  ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
  [-1, 1].forEach((sg) => { ctx.beginPath(); ctx.ellipse(cx + sg * r * 1.12, cy, r * 0.72, r * 0.98, 0, 0, 2 * Math.PI); ctx.stroke(); });
  ctx.restore();
}
const MTN = [[-1, 0], [-0.78, 0.2], [-0.64, 0.16], [-0.48, 0.42], [-0.34, 0.36], [-0.17, 0.78], [-0.08, 0.72], [0, 1], [0.12, 0.84], [0.27, 0.56], [0.4, 0.62], [0.58, 0.3], [0.74, 0.33], [1, 0]];
function mountain(cx, cy, R, hPx, half) { // a jagged peak of height hPx on top of the planet (cx, cy, R); feet at +-half radians
  const path = () => {
    ctx.beginPath();
    MTN.forEach(([a, h], i) => { const P = polar(cx, cy, R - 1 + h * hPx, a * half); i ? ctx.lineTo(P[0], P[1]) : ctx.moveTo(P[0], P[1]); });
    for (let a = half; a >= -half; a -= half / 8) { const P = polar(cx, cy, R - 6, a); ctx.lineTo(P[0], P[1]); }
    ctx.closePath();
  };
  ctx.save(); path();
  const g = ctx.createLinearGradient(0, cy - R - hPx, 0, cy - R + 6); g.addColorStop(0, '#46526f'); g.addColorStop(1, C.panel3);
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.clip(); ctx.beginPath(); ctx.arc(cx, cy, R + hPx * 2, 0, 2 * Math.PI); ctx.arc(cx, cy, R + hPx * 0.7, 0, 2 * Math.PI, true);
  ctx.fillStyle = hx(C.text, 'd0'); ctx.fill('evenodd');                                                       // snow above 70 %
  ctx.restore();
}
function cannon(mx, my) {                 // muzzle at (mx, my), firing to +x
  ctx.save(); ctx.translate(mx, my);
  ctx.fillStyle = C.ink2; rrect(-30, -5.5, 30, 11, 4); ctx.fill(); ctx.fillStyle = C.text; ctx.fillRect(-3, -6.5, 3, 13);
  circle(-20, 7, 6.5, C.text, 2.2); ctx.fillStyle = C.panel3; ctx.beginPath(); ctx.arc(-20, 7, 5, 0, 2 * Math.PI); ctx.fill();
  ctx.restore();
}
function astronaut(x, y, s, rot, armsOut) {   // centre (x, y); feet at y + 56 s when upright
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
  ctx.strokeStyle = C.text; ctx.fillStyle = '#d9dde6'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  rrect(-24, -24, 8, 34, 3); ctx.fillStyle = C.muted; ctx.fill();                    // backpack
  ctx.fillStyle = '#d9dde6';
  rrect(-15, 18, 12, 38, 5); ctx.fill(); rrect(3, 18, 12, 38, 5); ctx.fill();          // legs
  rrect(-17, -26, 34, 48, 9); ctx.fill();                                              // body
  ctx.lineWidth = 7; ctx.strokeStyle = '#d9dde6';
  if (armsOut) { ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(-48, -10); ctx.moveTo(14, -18); ctx.lineTo(48, -10); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(-30, 4); ctx.moveTo(14, -18); ctx.lineTo(30, 4); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, -42, 15, 0, 2 * Math.PI); ctx.fillStyle = '#e8ebf1'; ctx.fill();   // helmet
  ctx.beginPath(); ctx.ellipse(3, -42, 10, 8, 0, 0, 2 * Math.PI); ctx.fillStyle = C.starDeep; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -45, 4, 2.4, -0.5, 0, 2 * Math.PI); ctx.fillStyle = hx(C.starHot, 'aa'); ctx.fill();
  ctx.restore();
}
function hammerIcon(x, y) {               // grip at (x, y), hanging down
  line(x, y, x, y + 36, '#b07a45', 4.5); ctx.save(); ctx.fillStyle = C.ink2; rrect(x - 13, y + 33, 26, 10, 2); ctx.fill(); ctx.restore();
}
function featherIcon(x, y) {              // quill tip at (x, y), hanging down
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = hx(C.text, 'dd'); ctx.beginPath(); ctx.moveTo(0, 4); ctx.bezierCurveTo(12, 12, 13, 32, 2, 46); ctx.bezierCurveTo(-9, 32, -10, 14, 0, 4); ctx.fill();
  ctx.strokeStyle = C.muted; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(2, 24, 2, 46); ctx.stroke();
  ctx.restore();
}
function pillarIcon(x, y, s) {            // a support column, base centre (x, y)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = C.panel3; ctx.strokeStyle = C.ink2; ctx.lineWidth = 2;
  ctx.fillRect(-14, -6, 28, 6); ctx.strokeRect(-14, -6, 28, 6); ctx.fillRect(-9, -40, 18, 34); ctx.strokeRect(-9, -40, 18, 34);
  ctx.fillRect(-14, -46, 28, 6); ctx.strokeRect(-14, -46, 28, 6); ctx.restore();
}
function sym(s, x, y, col, size) { text(s, x, y, col, F_SYM.replace('30px', (size || 30) + 'px'), 'center'); }
function fitLines(s, font, maxW) {        // one line, or two split near the middle
  if (measure(s, font) <= maxW) return [s];
  const w = s.split(' '); let best = 1, bd = 1e9;
  for (let i = 1; i < w.length; i++) { const d = Math.abs(measure(w.slice(0, i).join(' '), font) - measure(w.slice(i).join(' '), font)); if (d < bd) { bd = d; best = i; } }
  return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
}
function checkLine(s, x, y, a, col) {     // a done item in reading order: a check mark, then the text
  grp(a, () => { checkMark(X(x), y, 1.2, col || C.ok); text(T(s), X(x + 26), y + 1, C.text, F.UI(24, 600), AL('left')); });
}

/* ------------------------------------------------------------------ scene A: everything falls, and yet the station stays up */
const GROUND = 520, GPX = 1700;          // ground line; px/s^2 of the falling props
function fallY(t, t0, y0, y1) {          // free fall released at t0: {y, landed, tl (landing time)}
  const tl = t0 + Math.sqrt(2 * (y1 - y0) / GPX);
  if (t <= t0) return { y: y0, landed: false, tl: tl };
  if (t >= tl) return { y: y1, landed: true, tl: tl };
  return { y: y0 + 0.5 * GPX * (t - t0) * (t - t0), landed: false, tl: tl };
}
function groundBand(oy) {
  const y = GROUND + oy; if (y >= H) return;
  const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#0e1730'); g.addColorStop(1, C.skySunk);
  ctx.fillStyle = g; ctx.fillRect(0, y, W, H - y); line(0, y, W, y, C.line, 2);
}
const ISS_C = [640, 290], ISS_S = 2.9;    // close-up of the station: centre, px per metre
const EA = { cx: 640, cy: 420, r: 130 };  // the Earth of rows a6-a7
function stationAngleA(t) { return 2 * Math.PI * Math.max(0, t - S('a6') - 0.9) / 4.6; }
function sceneA(t) {
  const oy = 330 * smooth(t, S('a3'), 1.5);
  // the props on the ground
  if (oy < 200) {
    groundBand(oy);
    const kx = X(250), k = fallY(t, cue('a1', 0) + 0.05, 200, GROUND - 47);
    grp(fade(t, 0.3, 0.6), () => keyIcon(kx, k.y + oy, 1.3, k.landed ? 1.25 : 0.6 * lin(t, cue('a1', 0), 0.5)));
    if (k.landed) puff(kx + 20, GROUND + oy, t, k.tl);
    const props = [[X(470), 'stone', cue('a2', 0)], [X(690), 'apple', cue('a2', 1)]];
    props.forEach(([x, kind, t0]) => {
      const p = pop(t, t0 - 0.1, 0.3); if (!p.on) return;
      const f = fallY(t, t0 + 0.25, 190, GROUND - (kind === 'stone' ? 11 : 13));
      popAt(p, x, 190, () => (kind === 'stone' ? stoneIcon(x, f.y + oy, f.landed ? 0.1 : 0) : appleIcon(x, f.y + oy, f.landed ? 0.35 : 0)));
      if (f.landed) puff(x, GROUND + oy, t, f.tl);
    });
    const tp = cue('a2', 2);   // the plane glides down out of the picture
    if (t > tp - 0.2) {
      const u = lin(t, tp, 3.2), x0 = 820, x1 = 1330, px = x0 + (x1 - x0) * u, py = 150 + 300 * u * u;
      const ang = Math.atan2(600 * u, x1 - x0);
      grp(fade(t, tp - 0.2, 0.3), () => {
        ctx.save(); ctx.setLineDash([5, 7]); ctx.strokeStyle = hx(C.ink2, '66'); ctx.lineWidth = 1.5; ctx.beginPath();
        for (let i = 0; i <= 24; i++) { const v = u * i / 24, xx = x0 + (x1 - x0) * v, yy = 150 + 300 * v * v; i ? ctx.lineTo(X(xx), yy + oy) : ctx.moveTo(X(xx), yy + oy); }
        ctx.stroke(); ctx.restore();
        planeIcon(X(px), py + oy, 1.15, ang, HE);
      });
    }
    // "anything that isn't held up falls down": arrows under each prop
    grp(fade(t, cue('a2', 3), 0.4) * fadeOut(t, S('a3'), 0.4), () => [X(250), X(470), X(690)].forEach((x) => arrow(x, 392 + oy, x, 448 + oy, C.b, 2.5)));
  }
  // the station passes overhead
  const tp0 = cue('a3', 0) - 0.3, tp1 = S('a4') + 0.1;
  const zoom = smooth(t, S('a4'), 0.9);
  if (t > tp0 && t < S('a6') + 1.2) {
    const u = clamp((t - tp0) / (tp1 - tp0));
    const px = 120 + 520 * u, py = 430 - 200 * Math.sin(u * Math.PI / 2);
    if (zoom < 1) grp(fade(t, tp0, 0.4) * (1 - zoom), () => {
      for (let i = 1; i <= 14; i++) { const v = u - i * 0.012; if (v < 0) break; dot(120 + 520 * v, 430 - 200 * Math.sin(v * Math.PI / 2), 2.2, rgba(C.starHot, 0.5 * (1 - i / 14))); }
      sat(px, py, 1);
    });
    // close-up: the dot grows into the station
    const shrink = smooth(t, S('a6'), 0.9);
    if (zoom > 0 && shrink < 1) {
      const P = polar(EA.cx, EA.cy, EA.r * K_ISS, 0);
      const s = mixN(0.12, ISS_S, zoom) * mixN(1, 0.05, shrink);
      const cx = mixN(mixN(640, ISS_C[0], zoom), P[0], shrink), cy = mixN(mixN(230, ISS_C[1], zoom), P[1], shrink);
      soccerField(cx, cy, s, fade(t, cue('a4', 1), 0.6) * fadeOut(t, fieldEnd(), 0.5));
      grp(clamp(zoom * 2) * (1 - shrink), () => issTop(cx, cy, s, 0));
    }
    grp(fade(t, cue('a4', 0), 0.4) * fadeOut(t, S('a6'), 0.4), () => chip(T('more than 400 t'), X(300), 200, C.star));
    grp(fade(t, cue('a4', 1) + 0.2, 0.5) * fadeOut(t, fieldEnd(), 0.5), () => {
      text(T('football field'), 640, 418, C.c, F.LABEL);
      dim(640 - 54.5 * ISS_S, 160, 640 + 54.5 * ISS_S, 160, 1, T('109 m'), 640, 160, 'center', F.SN(20), C.ink2);
    });
    [[X(330), 'no engine', cue('a5', 0)], [X(950), 'no support', cue('a5', 1)]].forEach(([x, s, t0], i) => {
      const p = pop(t, t0, 0.4); if (!p.on) return;
      popAt(p, x, 450, () => grp(fadeOut(t, S('a6'), 0.4), () => {
        circle(x, 450, 42, C.hair2, 1.5);
        if (i === 0) flame(x, 474, 1.15); else pillarIcon(x, 476, 0.9);
        dot(x + 31, 419, 14, C.d); crossMark(x + 31, 419, 0.85, C.sky); text(T(s), x, 516, C.text, F.LABEL);
      }));
    });
  }
  // the Earth, the orbit to scale, the title
  if (t > S('a6') - 0.1) {
    const a = fade(t, S('a6'), 0.6);
    grp(a, () => {
      earth(EA.cx, EA.cy, EA.r); circle(EA.cx, EA.cy, EA.r * K_ISS, hx(C.star, '66'), 1.5, [4, 6]);
      if (t > S('a6') + 0.85) {
        const th = stationAngleA(t), P = polar(EA.cx, EA.cy, EA.r * K_ISS, th);
        sat(P[0], P[1], 1);
      }
    });
    grp(fade(t, cue('a6', 0), 0.4) * fadeOut(t, S('a7'), 0.4), () => chip(T('since 1998'), X(330), 330, C.star));
    grp(fade(t, cue('a6', 1), 0.4) * fadeOut(t, S('a7'), 0.4), () => chip(T('1 lap: 92.8 min'), X(950), 330, C.a));
    grp(fade(t, S('a7') + 0.1, 0.5), () => kicker(T('CHAPTER 1 · ORBITAL MECHANICS'), 640, 112));
    grp(fade(t, S('a7') + 0.3, 0.6), () => text(T("Why doesn't a satellite fall?"), 640, 196, C.text, F.DISP(96)));
  }
}

/* ------------------------------------------------------------------ scene B: the usual answer is wrong */
const EB = { cx: 640, cy: 340, r: 230 };
function sceneB(t) {
  // people and their answer
  grp(fadeOut(t, S('b3'), 0.5), () => {
    [[230, 476], [300, 492], [370, 476]].forEach(([x, y], i) => grp(fade(t, S('b1') + i * 0.12, 0.4), () => person(X(x), y, C.ink2)));
    const p = pop(t, cue('b1', 0), 0.45);
    if (p.on) popAt(p, X(330), 380, () => {
      const bw = 540, bx = RX(300, bw), by = 238, bh = 104;
      ctx.save(); rrect(bx, by, bw, bh, 22); ctx.fillStyle = hx(C.panel, 'f0'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X(350), by + bh - 1); ctx.lineTo(X(338), by + bh + 34); ctx.lineTo(X(392), by + bh - 1); ctx.closePath(); ctx.fillStyle = hx(C.panel, 'f0'); ctx.fill(); ctx.restore();
      const s = T('"No gravity in space"'), tw = measure(s, F.UI(38, 700));
      text(s, bx + bw / 2, by + bh / 2 + 2, C.text, F.UI(38, 700));
      const u = lin(t, S('b2') + 0.05, 0.45);
      if (u > 0) { partLine(HE ? bx + bw / 2 + tw / 2 + 12 : bx + bw / 2 - tw / 2 - 12, by + bh / 2 + 4, HE ? bx + bw / 2 - tw / 2 - 12 : bx + bw / 2 + tw / 2 + 12, by + bh / 2 + 4, u, C.d, 5); }
      grp(fade(t, S('b2') + 0.35, 0.3), () => { dot(HE ? bx + 14 : bx + bw - 14, by + 14, 24, C.d); crossMark(HE ? bx + 14 : bx + bw - 14, by + 14, 1.5, C.sky); });
    });
  });
  if (t < S('b3') - 0.1) return;
  // the Earth and the station's orbit, to scale
  const ball = smooth(t, cue('b4', 0), 0.8) * (1 - smooth(t, S('b5'), 0.6));
  grp(fade(t, S('b3'), 0.6), () => {
    if (ball < 1) grp(1 - ball, () => earth(EB.cx, EB.cy, EB.r));
    if (ball > 0) grp(ball, () => basketball(EB.cx, EB.cy, EB.r));
    circle(EB.cx, EB.cy, EB.r * K_ISS, hx(C.star, '88'), 1.6, [5, 6]);
  });
  // labels of rows b3-b4: the altitude and the radius, then the same on a basketball
  const lab = fade(t, cue('b3', 0), 0.4) * fadeOut(t, S('b5'), 0.4), sw = smooth(t, cue('b4', 1), 0.5);
  grp(lab, () => {
    line(EB.cx + 12, EB.cy - EB.r - 8, 790, 84, hx(C.text, '88'), 1.2);
    grp(1 - sw, () => chip(T('420 km'), 850, 78, C.star));
    grp(sw, () => chip(T('less than 1 cm'), 880, 78, C.star));
    dim(EB.cx, EB.cy, EB.cx + EB.r, EB.cy, 1, null);
    grp(1 - sw, () => pad(T('6371 km'), EB.cx + EB.r / 2, EB.cy - 20, F.SN(22), C.text));
    grp(sw, () => pad(T('12 cm'), EB.cx + EB.r / 2, EB.cy - 20, F.SN(22), C.text));
  });
  // the station at the top, then (b5) at 38 degrees with its gravity arrow; it moves on in b6
  const thS = t < S('b5') ? 0 : (38 + 9 * Math.max(0, t - S('b6'))) * D2R;
  const mv = smooth(t, S('b5'), 0.8), th = thS * mv;
  const P = polar(EB.cx, EB.cy, EB.r * K_ISS, th);
  grp(fade(t, S('b3') + 0.3, 0.4), () => { saticon(P[0], P[1], 1.1, th); sat(P[0], P[1], 1); });
  const ga = fade(t, cue('b5', 0), 0.4), la = fade(t, cue('b5', 1), 0.4);
  if (ga > 0) {
    const ph = -38 * D2R, G = polar(EB.cx, EB.cy, EB.r, ph);
    grp(ga, () => {
      ctx.save(); ctx.translate(G[0], G[1]); ctx.rotate(ph); ctx.scale(1.4, 1.4); stick(0, 0); ctx.restore();
      const u = [(EB.cx - G[0]) / EB.r, (EB.cy - G[1]) / EB.r];
      arrow(G[0], G[1], G[0] + 100 * u[0], G[1] + 100 * u[1], C.b, 3.5);
      const rS = EB.r * K_ISS, v = [(EB.cx - P[0]) / rS, (EB.cy - P[1]) / rS];
      arrow(P[0], P[1], P[0] + 88 * v[0], P[1] + 88 * v[1], C.b, 3.5);
    });
    grp(la, () => {
      pad('100%', G[0] - 112, G[1] + 30, F.SN(30), C.b); text(T('gravity at the ground'), G[0] - 112, G[1] - 2, C.ink2, F.SMALL);
      pad('88%', P[0] + 70, P[1] - 4, F.SN(30), C.b); text(T('gravity at 420 km'), P[0] + 70, P[1] - 38, C.ink2, F.SMALL);
    });
  }
  grp(fade(t, cue('b6', 0), 0.4), () => { const p = pop(t, cue('b6', 0), 0.5); popAt(p, EB.cx, EB.cy + 20, () => text('?', EB.cx, EB.cy + 24, C.star, F.DISP(170))); });
}

/* ------------------------------------------------------------------ scene C: Newton's cannon */
const EC = { cx: 640, cy: 395, r: 200 }, R0 = 1.25;             // launch radius in Earth radii (the mountain is not to scale)
const SHOTS = [{ f: 0.55 }, { f: 0.8 }, { f: 0.93 }];           // horizontal speed as a fraction of the circular speed at R0: lands at 27, 56, 127 degrees
const TH_F = 42 * D2R;                                           // where the circular shot waits while the inset explains it
let SEC13 = 1, TH4 = null, TH4_T0 = 0, OMEGA4 = 1, T4S = 0, T4F = 0, T4R = 0;
function orbitPath(f) {           // Kepler: r(th) = p / (1 - e cos th), launched horizontally at th = 0, r = R0; time from dth/dtau = h / r^2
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
function shotTimes() { return [cue('c2', 0) + 0.3, cue('c3', 0) + 0.3, cue('c3', 1) - 0.2]; }
function sp4(t) {                  // speed profile of the circular shot: runs to TH_F, waits while the inset explains (to c7), runs again
  return lin(t, T4S, 0.2) * (1 - lin(t, T4F - 0.3, 0.3)) + smooth(t, T4R, 0.5);
}
function theta4(t) {               // integrated angle of the circular shot (radians)
  if (!TH4) return 0;
  const i = (t - TH4_T0) * 120; if (i <= 0) return 0;
  const k = Math.min(TH4.length - 1, Math.floor(i));
  return OMEGA4 * TH4[k];
}
function sceneCInit() {
  SHOTS.forEach((s) => { s.pts = orbitPath(s.f); });
  SEC13 = 1.7 / SHOTS[0].pts[SHOTS[0].pts.length - 1][0];
  // the circular shot reaches TH_F, waits, and completes its lap when the narration says it comes back to the mountain
  const tB = cue('c8', 0) + 0.9;
  T4S = cue('c4', 0) + 0.3; T4R = cue('c7', 1);
  const I2 = (tB - T4R) - 0.25, I1 = I2 * TH_F / (2 * Math.PI - TH_F);
  T4F = T4S + I1 + 0.25;
  TH4_T0 = cue('c4', 0); TH4 = [0];
  for (let t = TH4_T0; t < DUR + 1; t += 1 / 120) TH4.push(TH4[TH4.length - 1] + sp4(t) / 120);
  OMEGA4 = 2 * Math.PI / TH4[Math.min(TH4.length - 1, Math.round((tB - TH4_T0) * 120))];
}
function ballXY(cx, cy, th, r) { return polar(cx, cy, EC.r * r, th); }
function sceneC(t) {
  const vx = -300 * smooth(t, T4F, 0.8) + 300 * smooth(t, T4R, 0.8);
  const cx = EC.cx + vx, cy = EC.cy;
  const toScale = smooth(t, S('c10'), 1.6);                    // c10: the orbit shrinks to the station's altitude
  const rOrb = mixN(R0, K_ISS, toScale);
  const goldA = smooth(t, cue('c9', 0), 0.6);
  grp(fade(t, S('c1'), 0.6), () => earth(cx, cy, EC.r));
  // mountain and cannon
  const mtn = fade(t, cue('c1', 1) - 0.2, 0.5) * fadeOut(t, S('c10'), 0.6);
  grp(mtn, () => { mountain(cx, cy, EC.r, EC.r * (R0 - 1) - 9, 0.34); cannon(cx + 2, cy - EC.r * R0); });
  grp(fade(t, cue('c1', 0), 0.4) * fadeOut(t, cue('c1', 1) + 0.6, 0.4), () => text(T('Isaac Newton'), cx, cy - EC.r * R0 - 46, C.ink2, F.UI(26, 600)));
  grp(fade(t, cue('c1', 1) + 0.6, 0.4) * fadeOut(t, T4F, 0.4), () => text(T("Newton's cannon"), cx, cy - EC.r * R0 - 46, C.star, F.UI(28, 700)));
  // shots 1-3: trails, balls, landing puffs
  const st = shotTimes(), trailA = fadeOut(t, S('c9'), 0.6);
  SHOTS.forEach((s, k) => {
    if (t < st[k]) return;
    const [th, r, landed] = onPath(s.pts, (t - st[k]) / SEC13);
    grp(trailA * 0.85, () => {
      ctx.save(); ctx.strokeStyle = hx(C.ink2, 'aa'); ctx.lineWidth = 1.8; ctx.setLineDash([4, 6]); ctx.beginPath();
      for (const q of s.pts) { if (q[1] > th) break; const P = ballXY(cx, cy, q[1], q[2]); q === s.pts[0] ? ctx.moveTo(P[0], P[1]) : ctx.lineTo(P[0], P[1]); }
      const B = ballXY(cx, cy, th, r); ctx.lineTo(B[0], B[1]); ctx.stroke(); ctx.restore();
    });
    const B = ballXY(cx, cy, th, r);
    if (!landed) { dot(B[0], B[1], 5, C.star); }
    else {
      const tl = st[k] + s.pts[s.pts.length - 1][0] * SEC13;
      puff(B[0], B[1], t, tl, C.b);
      grp(trailA, () => dot(B[0], B[1], 4, hx(C.b, 'cc')));
    }
    grp(1 - lin(t, st[k], 0.25), () => dot(cx + 6, cy - EC.r * R0, 9, hx(C.flare, 'cc')));   // muzzle flash
  });
  // shot 4: the circle, frozen while the inset explains it, then all the way round
  const t4 = cue('c4', 0) + 0.3;
  if (t >= t4) {
    const th = theta4(t);
    grp(1 - lin(t, t4, 0.25), () => dot(cx + 6, cy - EC.r * R0, 9, hx(C.flare, 'cc')));   // muzzle flash
    ctx.save(); ctx.strokeStyle = goldA > 0 ? mix(C.ink2, C.star, goldA) : C.ink2; ctx.lineWidth = 1.8 + 1.2 * goldA;
    if (goldA < 1) ctx.setLineDash([4, 6]);
    ctx.globalAlpha *= 0.8 + 0.2 * goldA; ctx.beginPath();
    ctx.arc(cx, cy, EC.r * rOrb, -Math.PI / 2, -Math.PI / 2 + Math.min(th, 2 * Math.PI)); ctx.stroke(); ctx.restore();
    const B = ballXY(cx, cy, th, rOrb);
    const ss = smooth(t, S('c10') + 0.6, 0.6);
    if (ss < 1) grp(1 - ss, () => dot(B[0], B[1], 5.5, C.star));
    if (ss > 0) grp(ss, () => { saticon(B[0], B[1], 1.2, th); sat(B[0], B[1], 1); });
  }
  // c9: what an orbit is
  grp(fade(t, cue('c9', 0), 0.5) * fadeOut(t, S('c10'), 0.5), () => {
    text(T('ORBIT'), cx, cy - 18, C.star, F.DISP(84));
    grp(fade(t, cue('c9', 1), 0.4), () => text(T('a fall that keeps missing'), cx, cy + 46, C.text, F.UI(28, 600)));
  });
  // c10: the station is the cannonball
  grp(fade(t, cue('c10', 0), 0.4), () => chip(T('420 km · 7.66 km/s'), cx, cy + 36, C.star));
  grp(fade(t, cue('c10', 1), 0.4), () => chip(T('since 1998'), cx, cy - 30, C.text));
  // the inset (c5-c7): 4.9 m of fall in a second, 4.9 m of curve along 7.9 km
  const ia = fade(t, T4F + 0.4, 0.5) * fadeOut(t, T4R, 0.5);
  if (ia > 0) grp(ia, () => inset(t, cx, cy));
}
function inset(t, cx, cy) {
  const thF = theta4(T4F + 0.1), B = ballXY(cx, cy, thF, R0);
  const x0 = 660, y0 = 120, w = 570, h = 410;
  ctx.save(); ctx.strokeStyle = hx(C.star, '66'); ctx.lineWidth = 1.2; ctx.setLineDash([3, 5]);
  ctx.strokeRect(B[0] - 12, B[1] - 12, 24, 24);
  ctx.beginPath(); ctx.moveTo(B[0] + 12, B[1] - 12); ctx.lineTo(x0, y0); ctx.moveTo(B[0] + 12, B[1] + 12); ctx.lineTo(x0, y0 + h); ctx.stroke(); ctx.restore();
  ctx.save(); rrect(x0, y0, w, h, 18); ctx.fillStyle = hx(C.sky, 'f2'); ctx.fill(); ctx.strokeStyle = hx(C.star, '88'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.clip();
  const L = 700, Rr = 1180, D = 140, yL = 230, yG = 370;
  const bend = smooth(t, cue('c6', 1) - 0.1, 1.0);
  const gy = (x) => yG + bend * D * Math.pow((x - L) / (Rr - L), 2);
  // ground: flat, then curving away
  ctx.beginPath(); ctx.moveTo(x0, gy(x0)); for (let x = x0; x <= x0 + w; x += 6) ctx.lineTo(x, gy(Math.max(x, x0))); ctx.lineTo(x0 + w, y0 + h); ctx.lineTo(x0, y0 + h); ctx.closePath();
  const g = ctx.createLinearGradient(0, yG, 0, y0 + h); g.addColorStop(0, hx(C.a, '66')); g.addColorStop(1, hx(C.a, '18')); ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); for (let x = x0; x <= x0 + w; x += 6) { const y = gy(x); x === x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.strokeStyle = hx(C.a, 'cc'); ctx.lineWidth = 2; ctx.stroke();
  if (bend > 0) line(L, yG, Rr + 30, yG, hx(C.text, '55'), 1.2, [4, 6]);
  // the straight line and the ball
  line(L - 20, yL, Rr + 30, yL, hx(C.text, '77'), 1.5, [6, 6]);
  const tb = cue('c5', 0) + 0.15, u = clamp((t - tb) / 1.7);
  ctx.save(); ctx.strokeStyle = hx(C.star, 'bb'); ctx.lineWidth = 2; ctx.setLineDash([2, 5]); ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const v = u * i / 40, x = L + (Rr - L) * v, y = yL + D * v * v; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
  if (u > 0) grp(0.45, () => { circle(L + (Rr - L) * u, yL, 7, C.text, 1.5, [2, 3]); });
  dot(L + (Rr - L) * u, yL + D * u * u, 7, C.star);
  grp(fade(t, tb, 0.3), () => chip(T('1 second'), x0 + 90, y0 + 36, C.text));
  grp(fade(t, tb + 1.7, 0.4), () => {
    text(T('without gravity'), Rr - 10, yL - 22, C.ink2, F.SMALL, 'right');
    dim(Rr + 20, yL, Rr + 20, yL + D, 1, null, 0, 0, null, null, C.b);
    pad(T('4.9 m'), Rr - 36, yL + D / 2, F.SN(22), C.b);
  });
  grp(fade(t, cue('c6', 0), 0.4), () => { dim(L, yL - 44, Rr, yL - 44, 1, null); pad(T('7.9 km'), (L + Rr) / 2, yL - 44, F.SN(22), C.text); });
  grp(fade(t, cue('c6', 1) + 0.8, 0.4), () => { dim(Rr + 20, yG, Rr + 20, yG + D, 1, null, 0, 0, null, null, C.c); pad(T('4.9 m'), Rr - 36, yG + D / 2 + 10, F.SN(22), C.c); });
  grp(fade(t, cue('c7', 0), 0.4), () => {
    dim(L - 14, yL, L - 14, yG, 1, null, 0, 0, null, null, C.star); dim(Rr - 70, yL + D, Rr - 70, yG + D, 1, null, 0, 0, null, null, C.star);
    pad(T('same height'), L + 70, (yL + yG) / 2, F.UI(18, 700), C.star);
  });
  ctx.restore();
}

/* ------------------------------------------------------------------ scene D: four steps */
const CARDS = [['1', 'Vectors and motion'], ['2', "Forces and Newton's laws"], ['3', 'Gravity and free fall'], ['4', 'Circular motion']];
const CW = 320, CH = 82;
const SD = () => ({ cx: X(800), cy: 360 });
function activeStep(t) { return t < S('d1') ? -1 : t < S('d2') ? 0 : t < S('d3') ? 1 : t < S('d5') ? 2 : 3; }
function stepCards(t) {
  const t0 = cue('d0', 0) - 0.3, act = activeStep(t);
  CARDS.forEach((c, i) => {
    const p = pop(t, t0 + i * 0.18, 0.4); if (!p.on) return;
    const x0 = RX(40, CW), y0 = 118 + i * 104, cy = y0 + CH / 2, on = i === act;
    popAt(p, x0 + CW / 2, cy, () => grp(act < 0 || on ? 1 : 0.42, () => {
      card(x0, y0, CW, CH, on ? C.star : null);
      const nx = HE ? x0 + CW - 40 : x0 + 40;
      circle(nx, cy, 20, on ? C.star : C.ink2, 2); text(c[0], nx, cy + 2, on ? C.star : C.text, F.NUM(30));
      const lines = fitLines(T(c[1]), F.UI(19, 700), CW - 90), tx = HE ? x0 + CW - 72 : x0 + 72;
      lines.forEach((s, j) => text(s, tx, cy + 1 + (j - (lines.length - 1) / 2) * 24, C.text, F.UI(19, 700), AL('left')));
    }));
  });
}
function sceneD(t) {
  stepCards(t);
  const { cx, cy } = SD();
  // d0: the station on its orbit, to scale
  grp(fadeOut(t, S('d1'), 0.4), () => {
    earth(cx, cy, 110); circle(cx, cy, 110 * K_ISS, hx(C.star, '77'), 1.4, [4, 6]);
    const th = 2 * Math.PI * (t - S('T3')) / 5, P = polar(cx, cy, 110 * K_ISS, th); sat(P[0], P[1], 1);
  });
  // d1-d2: vectors on a big circle (not to scale), then no force: a straight line
  if (t > S('d1') - 0.2 && t < S('d3') + 0.5) grp(fade(t, S('d1'), 0.5) * fadeOut(t, S('d3'), 0.5), () => stepVectors(t, cx, cy));
  // d3: the hammer and the feather on the Moon
  if (t > S('d3') - 0.2 && t < S('d4') + 0.5) grp(fade(t, S('d3'), 0.5) * fadeOut(t, S('d4'), 0.5), () => stepMoon(t, cx, cy));
  // d4: falling together
  if (t > S('d4') - 0.2 && t < S('d5') + 0.5) grp(fade(t, S('d4'), 0.5) * fadeOut(t, S('d5'), 0.5), () => stepCabin(t, cx, cy));
  // d5-d7: two orbits to scale
  if (t > S('d5') - 0.2) grp(fade(t, S('d5'), 0.5), () => stepOrbits(t, cx, cy));
}
const RV = 185, VLAP = 11;                                              // d1-d2: radius and seconds per lap (not to scale)
const tOffD = () => cue('d2', 0) + 0.6;                                 // the force stops when the station is at the top
function vecTheta(t) { return (HE ? -1 : 1) * 2 * Math.PI * (t - tOffD()) / VLAP; }   // flies away from the step cards
function stepVectors(t, cx, cy) {
  earth(cx, cy, 64);
  circle(cx, cy, RV, hx(C.ink2, '66'), 1.4, [4, 6]);
  const tOff = tOffD(), off = t > tOff, sg = HE ? -1 : 1;
  const thOff = vecTheta(tOff), th = off ? thOff : vecTheta(t);
  const vpx = 2 * Math.PI / VLAP * RV;                                    // px per second along the circle
  let P = polar(cx, cy, RV, th);
  const tg = [sg * Math.cos(th), sg * Math.sin(th)];                     // direction of motion
  if (off) { const d = (t - tOff) * vpx * 1.4; P = [P[0] + tg[0] * d, P[1] + tg[1] * d]; }
  if (off) { const P0 = polar(cx, cy, RV, thOff); grp(fade(t, tOff, 0.3), () => line(P0[0], P0[1], P0[0] + tg[0] * 700, P0[1] + tg[1] * 700, hx(C.text, '55'), 1.5, [6, 6])); }
  const inn = [(cx - P[0]) / RV, (cy - P[1]) / RV];
  grp(fade(t, cue('d1', 0), 0.4) * fadeOut(t, S('d2'), 0.4), () => { arrow(cx, cy, P[0], P[1], C.ink2, 2.2, [5, 4]); sym('r', cx + (P[0] - cx) * 0.42 - 18 * inn[1], cy + (P[1] - cy) * 0.42 + 18 * inn[0], C.ink2); });
  grp(fade(t, cue('d1', 1), 0.4), () => { arrow(P[0], P[1], P[0] + tg[0] * 104, P[1] + tg[1] * 104, C.a, 3.5); sym('v', P[0] + tg[0] * 122, P[1] + tg[1] * 122, C.a); });
  const fa = fade(t, cue('d1', 2), 0.4) * (off ? 0 : 1) * fadeOut(t, cue('d2', 0) - 0.15, 0.3);   // gone before the cross shows
  grp(fa, () => {
    const q = [P[0] + inn[0] * 74, P[1] + inn[1] * 74]; arrow(P[0], P[1], q[0], q[1], C.b, 3.5);
    sym(t < S('d2') ? 'a' : 'F', q[0] + inn[0] * 20 + 14 * inn[1], q[1] + inn[1] * 20 - 14 * inn[0], C.b);
  });
  grp(fade(t, cue('d2', 0) + 0.15, 0.3) * fadeOut(t, cue('d2', 0) + 2.2, 0.4), () => { const q = polar(cx, cy, RV - 52, thOff); crossMark(q[0], q[1], 2, C.d); text(T('no force'), q[0], q[1] + 30, C.d, F.UI(20, 700)); });
  if (!off || P[0] > -40 && P[0] < W + 40 && P[1] > -40 && P[1] < H + 40) { saticon(P[0], P[1], 1.3, th); sat(P[0], P[1], 1); }
  grp(fade(t, cue('d1', 3), 0.4) * fadeOut(t, S('d2'), 0.4), () => chip(T('speed 7.66 km/s · constant'), cx, cy + RV + 46, C.a));
  grp(fade(t, cue('d2', 1), 0.4), () => { const P0 = polar(cx, cy, RV, thOff); pad(T('straight line'), P0[0] + tg[0] * 190, P0[1] - 30, F.UI(20, 700), C.text); });
}
function stepMoon(t, cx, cy) {
  const gy = cy + 150;
  ctx.save(); ctx.beginPath(); ctx.moveTo(cx - 400, gy); ctx.quadraticCurveTo(cx, gy - 18, cx + 400, gy); ctx.lineTo(cx + 400, gy + 120); ctx.lineTo(cx - 400, gy + 120); ctx.closePath();
  const g = ctx.createLinearGradient(0, gy - 10, 0, gy + 110); g.addColorStop(0, '#6d7384'); g.addColorStop(1, '#2a2f3d'); ctx.fillStyle = g; ctx.fill(); ctx.restore();
  [[-250, 28, 40, 8], [140, 34, 56, 10], [300, 52, 30, 6], [-90, 70, 46, 9]].forEach(([dx, dy, rx, ry]) => { ctx.save(); ctx.beginPath(); ctx.ellipse(cx + dx, gy + dy, rx, ry, 0, 0, 2 * Math.PI); ctx.fillStyle = 'rgba(20,24,34,.45)'; ctx.fill(); ctx.restore(); });
  text(T('Moon'), cx + 330, gy + 86, C.ink2, F.SMALL);
  astronaut(cx, gy - 56 - 2, 1.25, 0, true);
  chip(T('Apollo 15 · 1971'), cx, cy - 190, C.star);
  const hy = gy - 56 - 2 - 12.5 - 4, d = gy - 8 - hy - 36;            // hands, and the drop to the ground
  const tDrop = Math.max(cue('d3', 0) + 0.5, cue('d3', 1) - 1.35), T1 = 1.35;
  const u = clamp((t - tDrop) / T1), yy = d * u * u;
  hammerIcon(cx - 60 * 1.25, hy + yy); featherIcon(cx + 60 * 1.25, hy + yy);
  grp(fade(t, cue('d3', 0), 0.4), () => { text(T('hammer'), cx - 75 - 52, hy + 10, C.ink2, F.SMALL, 'right'); text(T('feather'), cx + 75 + 34, hy + 10, C.ink2, F.SMALL, 'left'); });
  if (u >= 1) { puff(cx - 75, gy - 6, t, tDrop + T1); puff(cx + 75, gy - 6, t, tDrop + T1); }
}
function stepCabin(t, cx, cy) {
  const w = 420, h = 230, x0 = cx - w / 2, y0 = cy - h / 2 - 30;
  ctx.save(); rrect(x0, y0, w, h, 60); ctx.fillStyle = hx(C.panel3, 'ee'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  [x0 + 70, x0 + w - 70].forEach((x) => { circle(x, y0 + 60, 16, C.ink2, 2); dot(x, y0 + 60, 14, '#060a17'); });
  line(x0 + 130, y0 + 8, x0 + 130, y0 + h - 8, hx(C.ink2, '55'), 1.2); line(x0 + w - 130, y0 + 8, x0 + w - 130, y0 + h - 8, hx(C.ink2, '55'), 1.2);
  const tt = t - S('d4');
  astronaut(cx + 8 * Math.sin(tt * 0.9), cy - 30 + 6 * Math.sin(tt * 1.3), 1.05, 0.5 + 0.15 * Math.sin(tt * 0.7), false);
  grp(fade(t, cue('d4', 1), 0.4), () => {
    arrow(x0 + w - 150, y0 + h + 4, x0 + w - 150, y0 + h + 74, C.b, 3.5); sym('g', x0 + w - 128, y0 + h + 48, C.b);
    arrow(cx + 74, cy - 54, cx + 74, cy + 16, C.b, 3.5); sym('g', cx + 96, cy - 8, C.b);
    text(T('falling together'), HE ? x0 + w - 250 : x0 + 120, y0 + h + 44, C.text, F.UI(26, 700));
  });
}
function stepOrbits(t, cx, cy) {
  const re = 28, rL = re * K_ISS, rG = re * R_GEO / RE;
  const t5 = S('d5'), t7 = S('d7');
  // Earth turning (row d7) with a ground mark under the far satellite
  const lapL = 2.4, lapG = lapL * 1436.07 / 92.82;
  const thG0 = 0.6 + 2 * Math.PI * (Math.min(t, t7) - t5) / lapG;
  const fast = 2 * Math.PI / 7;                                                    // d7: one turn in 7 s of video
  const thG = t < t7 ? thG0 : thG0 + fast * (t - t7) * smooth(t, t7, 1.0);
  const spin = t < t7 ? 0 : thG - thG0;
  earth(cx, cy, re);
  const markA = fade(t, t7 + 0.2, 0.5);
  if (markA > 0) grp(markA, () => { const m = polar(cx, cy, re, thG0 + spin); dot(m[0], m[1], 4, C.c); });
  circle(cx, cy, rL, hx(C.star, '77'), 1.2, [3, 4]); circle(cx, cy, rG, hx(C.e, '88'), 1.4, [4, 6]);
  const leoA = fadeOut(t, t7, 0.5);
  const thL = 2 * Math.PI * (t - t5) / lapL;
  grp(leoA, () => { const P = polar(cx, cy, rL, thL); dot(P[0], P[1], 4, C.star); });
  const G = polar(cx, cy, rG, thG); saticon(G[0], G[1], 1.1, thG, C.text); dot(G[0], G[1], 4.5, C.e);
  if (markA > 0) grp(fade(t, cue('d7', 1), 0.5), () => {
    const m = polar(cx, cy, re, thG0 + spin); line(m[0], m[1], G[0], G[1], hx(C.c, 'aa'), 1.5, [4, 5]);
    const q = polar(cx, cy, re + 34, thG0 + spin); pad(T('same spot'), q[0], q[1], F.UI(18, 700), C.c);
  });
  // chips: the low orbit and the far one
  const sx = HE ? -1 : 1, al = HE ? 'right' : 'left', bx = cx + sx * (rG + 22);
  grp(fade(t, cue('d5', 0), 0.4) * fadeOut(t, t7, 0.5), () => {
    line(cx + sx * (rL + 4), cy, bx - sx * 8, cy - 92, hx(C.star, '88'), 1.2);
    chip(T('420 km'), bx, cy - 120, C.star, al); chip(T('one lap: 92.8 min'), bx, cy - 76, C.star, al);
  });
  grp(fade(t, cue('d5', 1), 0.4), () => {
    chip(T('35,786 km'), bx, cy + 46, C.e, al); chip(T('one lap: 23 h 56 min'), bx, cy + 90, C.e, al);
  });
  // d6: speeds
  grp(fade(t, cue('d6', 0) - 0.3, 0.4) * fadeOut(t, t7, 0.5), () => {
    const P = polar(cx, cy, rL, thL), tg = [Math.cos(thL), Math.sin(thL)];
    arrow(P[0], P[1], P[0] + tg[0] * 7.66 * 9, P[1] + tg[1] * 7.66 * 9, C.star, 2.5);
    chip(T('7.66 km/s'), bx, cy - 32, C.star, al);
  });
  grp(fade(t, cue('d6', 0), 0.4), () => {
    const tg = [Math.cos(thG), Math.sin(thG)];
    arrow(G[0], G[1], G[0] + tg[0] * 3.07 * 9, G[1] + tg[1] * 3.07 * 9, C.e, 2.5);
    chip(T('3.07 km/s'), bx, cy + 134, C.e, al);
  });
  grp(fade(t, cue('d7', 0), 0.4), () => chip(T('1 lap = 1 turn of the Earth'), cx, cy - rG - 34, C.c));
}

/* ------------------------------------------------------------------ scene E: what you need, what you will be able to do */
function sceneE(t) {
  const syms = ['+', '−', '×', '÷', 'x²', '√'];
  grp(fadeOut(t, cue('e1', 0), 0.5), () => syms.forEach((s, i) => {
    const p = pop(t, S('e1') + 0.15 + i * 0.16, 0.4), x = X(365 + i * 110);
    popAt(p, x, 300, () => { card(x - 44, 256, 88, 88, null); text(s, x, 302, C.star, s === 'x²' ? F_SYM.replace('30px', '40px') : F_MATH(48)); });
  }));
  // the four steps as stairs, a satellite at the top
  grp(fade(t, cue('e1', 0), 0.5) * fadeOut(t, S('e2'), 0.5), () => {
    for (let i = 0; i < 4; i++) {
      const p = pop(t, cue('e1', 0) + 0.15 + i * 0.22, 0.4), x0 = RX(330 + i * 150, 150), y0 = 520 - (i + 1) * 64;
      popAt(p, x0 + 75, y0 + 30, () => {
        ctx.save(); ctx.fillStyle = hx(C.panel3, 'ee'); ctx.fillRect(x0, y0, 150, 520 - y0); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, 150, 520 - y0);
        ctx.restore(); line(x0, y0, x0 + 150, y0, C.star, 2.5); text(String(i + 1), x0 + 75, y0 + 32, C.star, F.NUM(34));
      });
    }
    grp(fade(t, cue('e1', 0) + 1.1, 0.4), () => { const x = X(330 + 3 * 150 + 75); saticon(x, 520 - 4 * 64 - 54, 1.6, 0); sat(x, 520 - 4 * 64 - 54, 1); });
  });
  // the end card
  grp(fade(t, S('e2') + 0.2, 0.6), () => {
    kicker(T('CHAPTER 1'), 640, 128);
    text(T('Orbital mechanics'), 640, 202, C.text, F.DISP(104));
    text(T('Forces, gravity and motion in orbit'), 640, 272, C.ink2, F.UI(28, 600));
    const lx = 380;
    checkLine("explain why a satellite doesn't fall", lx, 372, fade(t, cue('e2', 0), 0.4), C.star);
    checkLine('work out how fast it must fly', lx, 426, fade(t, cue('e2', 1), 0.4), C.star);
    const ex = X(1040), ey = 400; earth(ex, ey, 42); circle(ex, ey, 64, hx(C.star, '66'), 1.2, [3, 5]);
    const P = polar(ex, ey, 64, 2 * Math.PI * (t - S('e2')) / 6); sat(P[0], P[1], 1);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    sceneCInit();
    TAGS.push([S('a3'), S('a4') + 0.2, ['illustration']]);
    TAGS.push([S('a6'), S('T1'), ['altitude to scale', 'speed exaggerated']]);
    TAGS.push([S('b3') + 0.3, S('b5'), ['altitude to scale']]);
    TAGS.push([S('c1'), T4F + 0.4, ['mountain not to scale']]);
    TAGS.push([T4F + 0.5, T4R + 0.3, ['heights exaggerated']]);
    TAGS.push([T4R + 0.3, S('c10') + 1.0, ['mountain not to scale']]);
    TAGS.push([S('c10') + 1.6, S('T3'), ['altitude to scale']]);
    TAGS.push([S('d1'), S('d3'), ['not to scale'], null, X(400)]);
    TAGS.push([S('d5'), S('T4'), ['distances to scale'], null, X(400)]);
  },
  scenes: function (t) {
    if (t < S('T1') + 0.6) grp(fadeOut(t, S('T1'), 0.5), () => sceneA(t));
    if (t >= S('T1') + 0.2 && t < S('T2') + 0.6) grp(fade(t, S('T1') + 0.2, 0.5) * fadeOut(t, S('T2'), 0.5), () => sceneB(t));
    if (t >= S('T2') + 0.2 && t < S('T3') + 0.6) grp(fade(t, S('T2') + 0.2, 0.5) * fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t >= S('T3') + 0.2 && t < S('T4') + 0.6) grp(fade(t, S('T3') + 0.2, 0.5) * fadeOut(t, S('T4'), 0.5), () => sceneD(t));
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => sceneE(t));
  }
});
window.VIDEO = VIDEO;
