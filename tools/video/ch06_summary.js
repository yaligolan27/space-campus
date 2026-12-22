/* Chapter 6 summary video (what time, where, where to look): the scenes, on hq.js, space3d.js and ch06_kit.js.
   Storyboard: courses/apollo/chapters/06-time-frames-attitude/videos/plan.md (ch06_summary), drawn in the look of hq.js. Names here start with s6.
   The command of the opening comes back, its three questions are answered with the pictures of topics 1 to 5, and then it is written again as a
   command file: the panel on the reading side fills line by line (s6file) while the picture beside it shows the step. Numbers of the example:
   7 December 2027, 08:30:00 UTC; the Sun stands over 22.6 S, 50.3 E; Greenwich is 203.4 degrees from the vernal equinox, the Sun 253.6.
   Directions as in the other videos: X forward, Y right, Z down; a camera tilted to the right is G3.att(-20, 0, 0).
   The block "from topic 1..5" holds copies of the helpers of those videos, under the prefix of this file. */
'use strict';
Object.assign(DICT, {
  'Chapter 6 · Summary': 'פרק 6 · סיכום', 'A clock, frames and attitude': 'שעון, צירים והכוון',
  'What time is it?': 'מה השעה?', 'Where am I?': 'איפה אני?', 'Where am I looking?': 'לאן אני מסתכל?',
  'looks simple': 'נראית פשוטה', 'follows the Earth': 'עוקב אחרי כדור הארץ', 'steady atomic seconds': 'שניות אטומיות קבועות',
  'seconds': 'שניות', 'May 2027': 'מאי 2027', 'no more jumps': 'בלי קפיצות', 'ahead of UTC': 'לפני UTC', 'one moment, one number': 'רגע אחד, מספר אחד', '7 December 2027': '7 בדצמבר 2027',
  '7 km': '7 ק״מ', 'one second off': 'טעות של שנייה', 'the target': 'המטרה', 'km': 'ק״מ',
  'vernal equinox': 'נקודת האביב', 'does not move': 'לא זזה', 'about': 'בערך', 'a day': 'ביממה', 'sidereal time': 'הזמן הכוכבי', 'Greenwich': 'גריניץ׳',
  'inertial': 'אינרציאלית', 'orbital': 'מסלולית', 'body': 'גוף', 'the orbit': 'המסלול', '"right"': '״ימינה״', 'camera and panels': 'המצלמה והפאנלים', 'right': 'ימינה',
  'attitude': 'הכוון', 'body frame': 'מערכת הגוף', 'orbital frame': 'מערכת מסלולית', '20° right': '20 מעלות ימינה', 'roll −20°': 'גלגול מינוס 20 מעלות',
  'star tracker': 'עוקב כוכבים', 'gyroscope': 'ג׳ירוסקופ', 'wheel speed': 'מהירות הגלגל', 'no fuel': 'בלי דלק', 'dump the momentum': 'פורקים את התנע', 'the wheel': 'הגלגל',
  'in shadow?': 'האם הוא בצל?', 'how much power?': 'כמה חשמל?', 'is the target lit?': 'האם המטרה מוארת?', 'the attitude mode: a compromise': 'מצב ההכוון: פשרה',
  'THE COMMAND FILE': 'תיק הפקודה', 'Time': 'זמן', 'Axes': 'צירים', 'Rotation': 'סיבוב', 'Sun': 'שמש', 'Tuesday, 7 December 2027': 'יום שלישי, 7 בדצמבר 2027', 'week 2,500 · 203,418 s': 'שבוע 2,500 · 203,418 שניות',
  'roll −20° about X': 'גלגול מינוס 20 מעלות סביב X', '183 km': '183 ק״מ', 'shadow 15 m': 'צל של 15 מטרים', 'shot on batteries': 'הצילום על מצברים', '183 km right of the track': '183 ק״מ מימין לעקבה', '14 m': '14 מטרים', 'Israel': 'ישראל', '−2 hours': 'פחות שעתיים',
  'week': 'שבוע', 'seconds into the week': 'שניות מתחילת השבוע', 'seconds forgotten': 'שניות שנשכחו', 'the picture': 'התמונה',
  'Sun ': 'א׳', 'Mon': 'ב׳', 'Tue': 'ג׳', 'Wed': 'ד׳', 'Thu': 'ה׳', 'Fri': 'ו׳', 'Sat': 'ש׳',
  'Tel Aviv': 'תל אביב', 'right of the track': 'מימין לעקבה', 'the wheels': 'הגלגלים', '10 m': '10 מטרים', '15 m': '15 מטרים', 'noon': 'צהריים', 'only': 'רק',
  'the shot': 'הצילום', 'maximum Sun': 'מקסימום שמש', 'or cruise': 'או שיוט', 'batteries': 'מצברים',
  'SIMPLIFIED HERE': 'מה הפרק פישט', 'the wobble of the axis': 'תנודות הציר', 'and UT1': 'ו-UT1', 'sped up': 'מואץ', 'quaternions': 'קווטרניונים', 'one axis, one angle': 'ציר אחד, זווית אחת', 'relativity': 'תורת היחסות', 'chapter 11': 'פרק 11',
  'a clock': 'שעון', 'frames': 'צירים', 'somewhere else': 'מקום אחר',
  'alone': 'לבד', 'lit': 'מוארת', 'leftover air': 'שאריות אטמוספרה', 'radiation': 'קרינה', 'particles from the Sun': 'חלקיקים מהשמש', 'magnetic field': 'שדה מגנטי', 'Next chapter': 'הפרק הבא', 'The space environment': 'סביבת החלל'
});
const s6SEC = 10.5 * 3600, s6UTC = 8.5 * 3600, s6SUN = [-22.6, 50.3];                 // Israel time and UTC of the shot; the place under the Sun at that moment
const s6btw = (r, i, f) => { const a = cue(r, i), n = (R[r].cues || []).length; return a + ((i + 1 < n ? cue(r, i + 1) : E(r)) - a) * f; };      // a moment between two cue words

/* ================================================================== helpers, copied from the videos of topics 1 to 5 */
const s6TA = [32.08, 34.78], s6XYZ = [C.b, C.c, C.a];
/* from topic 1 */
const s6LEAP = [1972.5, 1973, 1974, 1975, 1976, 1977, 1978, 1979, 1980, 1981.5, 1982.5, 1983.5, 1985.5, 1988, 1990, 1991, 1992.5, 1993.5, 1994.5, 1996, 1997.5, 1999, 2006, 2009, 2012.5, 2015.5, 2017];
const s6steps = (y) => s6LEAP.filter((v) => v <= y).length;
const s6XY = (v) => ({ x: (y) => v.x0 + (y - v.ya) / (v.yb - v.ya) * (v.x1 - v.x0), y: (s) => v.y0 + (s - v.sa) / (v.sb - v.sa) * (v.y1 - v.y0) });
function s6stairs(g, y0, p) { const q = [[g.x(Math.max(y0, 1972)), g.y(10 + s6steps(Math.max(y0, 1972)))]]; if (p < 1972) return []; s6LEAP.forEach((l, i) => { if (l > y0 && l <= p) { q.push([g.x(l), g.y(10 + i)]); q.push([g.x(l), g.y(11 + i)]); } }); q.push([g.x(p), g.y(10 + s6steps(p))]); return q; }
function s6poly(pts, col, w, dash) { if (pts.length < 2) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.shadowColor = col; ctx.shadowBlur = 10 * K; ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); ctx.restore(); }
function s6glow(x, y, r, col, a) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
function s6span(x, y0, y1, col, p, w) {                      // a vertical measure with caps, grown from y0
  if (p <= 0) return; w = w || 6; const y = y0 + (y1 - y0) * clamp(p); ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 10 * K; line(x, y0, x, y, col, w); line(x - 16, y0, x + 16, y0, col, w); line(x - 16, y, x + 16, y, col, w); ctx.restore();
}
function s6val(n, unit, x, y, size, col, align, k) {         // a big number and its unit in words, in reading order; align is absolute
  const us = size * (k || 0.42), u = T(unit), wn = measure(n, F.SN(size)), wu = measure(u, F.SN(us)), gap = size * 0.17, w = wn + gap + wu, x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
  say(n, HE ? x0 + wu + gap : x0, y, size, col, 'left', { shadow: 20 }); say(u, HE ? x0 : x0 + wn + gap, y + size * 0.17, us, col, 'left'); return w;
}
function s6calendar(x, y, w, d, my, p) {                     // a tear-off page; p: how far the page has landed
  const h = w * 1.02; ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.4 + 0.6 * p); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 26 * K; ctx.shadowOffsetY = 10 * K; rrect(0, 0, w, h, 16); ctx.fillStyle = '#f5f1e6'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); rrect(0, 0, w, h, 16); ctx.clip(); ctx.fillStyle = '#d9566e'; ctx.fillRect(0, 0, w, h * 0.27); ctx.restore(); [0.22, 0.78].forEach((f) => { ctx.fillStyle = '#1b2438'; rrect(w * f - 7, -12, 14, 34, 7); ctx.fill(); });
  text(d, w / 2, h * 0.60, '#1a2236', F.SN(Math.round(w * 0.50))); text(T(my), w / 2, h * 0.15, '#ffffff', F.SN(Math.round(fitText(T(my), w * 0.8, w * 0.17)))); ctx.restore();
}
function s6cross(x, y, r, col, w) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 8 * K; circle(x, y, r, col, w); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => line(x + a * r * 0.55, y + b * r * 0.55, x + a * r * 1.5, y + b * r * 1.5, col, w)); ctx.restore(); }
function s6atom(x, y, r, t, o) {                             // the cesium atom: a nucleus and electrons on their ways round
  o = o || {}; const col = o.col || C.ice, bigA = r > 90; s6glow(x, y, r * 1.35, '#4f8fe8', 0.42); ctx.save();
  for (let i = 0; i < 3; i++) {
    const rot = 0.32 + i * Math.PI / 3, c = Math.cos(rot), s = Math.sin(rot), P = (a) => { const u = r * Math.cos(a), v = r * 0.36 * Math.sin(a); return [x + u * c - v * s, y + u * s + v * c]; };
    ctx.save(); ctx.strokeStyle = rgba(col, 0.62); ctx.lineWidth = Math.max(2, r * 0.018); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.36, rot, 0, 7); ctx.stroke(); ctx.restore();
    for (let k = 0; k < (bigA ? 2 : 1); k++) { const a = (i % 2 ? -1 : 1) * t * 2.1 + i * 2.1 + k * Math.PI; if (bigA) for (let j = 12; j > 0; j--) { const q = P(a - (i % 2 ? -1 : 1) * j * 0.045); dot(q[0], q[1], r * 0.03 * (1 - j / 14), rgba(C.text, 0.3 * (1 - j / 13))); } const q = P(a); s6glow(q[0], q[1], r * 0.16, C.text, 0.5); dot(q[0], q[1], Math.max(3.4, r * 0.036), '#ffffff'); }
  }
  const rnd = prng(133), n = bigA ? 34 : 9, B = []; for (let i = 0; i < n; i++) { const u = rnd() * 2 - 1, f = rnd() * 6.283, q = Math.pow(rnd(), 0.4) * r * (bigA ? 0.145 : 0.12); B.push([q * Math.sqrt(1 - u * u) * Math.cos(f), q * Math.sqrt(1 - u * u) * Math.sin(f), q * u, i % 2]); }
  B.sort((a, b) => a[2] - b[2]).forEach(([a, b, , k]) => { const rr = r * (bigA ? 0.058 : 0.085), g = ctx.createRadialGradient(x + a - rr * 0.35, y + b - rr * 0.4, rr * 0.1, x + a, y + b, rr); g.addColorStop(0, k ? '#ffe0c2' : '#e4efff'); g.addColorStop(0.5, k ? '#ff935c' : '#6ea3e8'); g.addColorStop(1, k ? '#8c3a1a' : '#22406f'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + a, y + b, rr, 0, 7); ctx.fill(); });
  ctx.restore();
}
function s6drum(v, ni, nd, x, y, size, o) {
  o = o || {}; const cw = size * 0.70, ch = size * 1.32, gp = size * 0.07, sep = size * 0.30, n = ni + nd; let w = n * cw + (n - 1) * gp; const cm = (k) => k > 0 && k < ni && (ni - k) % 3 === 0; for (let k = 1; k < ni; k++) if (cm(k)) w += sep; if (nd) w += sep;
  let px = x - w / 2; const mid = [], N = Math.floor(v * Math.pow(10, nd) + 1e-4), fr0 = v * Math.pow(10, nd) - N, dg = (k) => Math.floor(N / Math.pow(10, n - 1 - k)) % 10, RL = []; RL[n - 1] = fr0 < 0.02 ? 0 : fr0; for (let k = n - 2; k >= 0; k--) RL[k] = dg(k + 1) === 9 ? RL[k + 1] : 0;      // a drum turns only with the last step of the one to its right
  for (let k = 0; k < n; k++) {
    if (cm(k)) { say(',', px + sep / 2 - gp, y + size * 0.10, size, C.text, 'center', { shadow: 0 }); px += sep; } if (k === ni && nd) { say('.', px + sep / 2 - gp, y, size * 1.05, k >= ni && o.hot ? mix(C.text, C.star, o.hot) : C.text, 'center', { shadow: 0 }); px += sep; }
    const b = dg(k), roll = RL[k], fr = k >= ni, h = fr ? o.hot || 0 : 0;
    ctx.save(); rrect(px, y - ch / 2, cw, ch, size * 0.11); let g = ctx.createLinearGradient(0, y - ch / 2, 0, y + ch / 2); g.addColorStop(0, '#050914'); g.addColorStop(0.5, h > 0 ? mix('#1c2644', '#5a4314', h) : '#1c2644'); g.addColorStop(1, '#050914'); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = h > 0 ? rgba(C.star, 0.3 + 0.6 * h) : 'rgba(190,215,255,.35)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.clip();
    const col = h > 0 ? mix(C.text, C.star, h) : C.text; [0, 1].forEach((j) => { const yy = y + (j - roll) * ch * 0.92; if (Math.abs(yy - y) < ch) say(String(((b + j) % 10 + 10) % 10), px + cw / 2, yy + size * 0.03, size, col, 'center', { shadow: 0 }); });
    ctx.restore(); mid.push(px + cw / 2); px += cw + gp;
  }
  return { x0: x - w / 2, x1: x + w / 2, mid: mid, h: ch };
}
function s6tag(s, x, y, size, col, a) { const w = measure(s, F.SN(size)) + 24, l = a === 'left' ? x - 12 : a === 'right' ? x - w + 12 : x - w / 2; rrect(l, y - size * 0.68, w, size * 1.36, 10); ctx.fillStyle = 'rgba(5,9,24,.72)'; ctx.fill(); say(s, x, y + 1, size, col, a, { shadow: 0 }); }      // a word on a picture, on its own dark pad
function s6dial(o) {
  const e = Math.min(o.el, 89.9) * D2R, D = 6, P = G3.earth({ cam: [0, D * Math.sin(e), D * Math.cos(e)], up: [0, Math.cos(e), -Math.sin(e)], fov: o.fov || 34, spin: o.spin, sun: o.sun, dx: o.dx || 0, dy: o.dy || 0, sky: 'still', skyKey: o.key || 3 });
  const rr = 1.26, at = (a, r) => P([r * Math.cos(a), 0, -r * Math.sin(a)]), mer = (a) => { const q = []; for (let L = 90; L >= 0; L -= 6) q.push(G3.mul([Math.cos(L * D2R) * Math.cos(a), Math.sin(L * D2R), -Math.cos(L * D2R) * Math.sin(a)], 1.005)); q.push([rr * Math.cos(a), 0, -rr * Math.sin(a)]); return q; }, vis = (A) => A.map(P).filter((v) => !v.hid).map((v) => [v.x, v.y]);      // what the globe covers is left out, so a hand runs on from its limb to the ring
  grp(o.ring === undefined ? 1 : o.ring, () => {
    const pts = []; for (let k = 0; k <= 120; k++) { const a = k * 3 * D2R; pts.push([rr * Math.cos(a), 0, -rr * Math.sin(a)]); } G3.path3(P, pts, rgba(C.text, 0.75), 3.5, { back: 0.12 });
    for (let h = 0; h < 24; h++) { const a = (h - 12) * 15 * D2R + Math.PI / 2, q = h % 6 === 0, p0 = at(a, rr - (q ? 0.13 : 0.07)), p1 = at(a, rr); if (p0.hid || p1.hid) continue; line(p0.x, p0.y, p1.x, p1.y, q ? C.a : rgba(C.text, 0.8), q ? 7 : 3); if (q && o.hours) { const l = at(a, rr + 0.14); grp(o.hours, () => say(String(h), l.x, l.y, 32, C.ink2)); } }
  });
  const a = o.spin; if (o.lag > 0.004) {
    const w = [].concat(mer(a)), n = 10; for (let k = 1; k < n; k++) { const b = a + o.lag * k / n; w.push([rr * Math.cos(b), 0, -rr * Math.sin(b)]); } w.push(...mer(a + o.lag).reverse()); const q = vis(w);
    if (q.length > 2) { ctx.save(); ctx.fillStyle = rgba(C.d, 0.42); ctx.beginPath(); q.forEach((v, i) => (i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]))); ctx.closePath(); ctx.fill(); ctx.restore(); } s6poly(vis(mer(a + o.lag)), C.d, 5, [11, 9]);
  }
  if (o.hand > 0) grp(o.hand, () => { s6poly(vis(mer(a)), C.a, 9); const z = at(a, rr), y = P([0, 1.005, 0]); if (!z.hid) dot(z.x, z.y, 10, C.a); if (!y.hid) dot(y.x, y.y, 9, C.text); });
  return { P: P, c: P([0, 0, 0]), at: at };
}
function s6clip(v, fn) { ctx.save(); ctx.beginPath(); ctx.rect(v.x0 - 2, 0, v.x1 - v.x0 + 4, H); ctx.clip(); fn(); ctx.restore(); }
function s6wave(x0, x1, y, amp, lam, ph, col, w) {           // radiation: an even wave between two places, soft at its ends
  const n = Math.round(Math.abs(x1 - x0) / 2.5), pts = []; for (let i = 0; i <= n; i++) { const f = i / n, e = Math.min(1, f * 7, (1 - f) * 7); pts.push([x0 + (x1 - x0) * f, y + amp * e * Math.sin(2 * Math.PI * (i * Math.abs(x1 - x0) / n) / lam - ph)]); } s6poly(pts, col, w);
}
function s6sky(x0, x1, y, h, da, db, o) {
  o = o || {}; const XD = (d) => x0 + (d - da) / (db - da) * (x1 - x0), w1 = (x1 - x0) / (db - da), r = Math.min(h * 0.24, w1 * 0.15, 34); ctx.save(); rrect(x0, y, x1 - x0, h, 18); ctx.clip();
  for (let d = Math.floor(da) - 1; d < db + 1; d++) {
    const a = XD(d), b = XD(d + 1), g = ctx.createLinearGradient(a, 0, b, 0); [[0, '#040919'], [0.20, '#0a1536'], [0.255, '#7a4553'], [0.295, '#e79c66'], [0.37, '#6fabd9'], [0.5, '#8fcbf0'], [0.63, '#6fabd9'], [0.705, '#e79c66'], [0.745, '#7a4553'], [0.80, '#0a1536'], [1, '#040919']].forEach(([p, c]) => g.addColorStop(p, c)); ctx.fillStyle = g; ctx.fillRect(a - 0.5, y, b - a + 1, h);
  }
  const v = ctx.createLinearGradient(0, y, 0, y + h); v.addColorStop(0, 'rgba(3,7,24,.38)'); v.addColorStop(0.6, 'rgba(3,7,24,0)'); v.addColorStop(1, 'rgba(3,7,24,.30)'); ctx.fillStyle = v; ctx.fillRect(x0, y, x1 - x0, h);
  for (let d = Math.floor(da) - 1; d < db + 1; d++) {
    const rnd = prng(900 + d), my = y + h * 0.46; for (let k = 0; k < 16; k++) { const f = (rnd() - 0.5) * 0.40; dot(XD(d + f), y + 6 + rnd() * (h - 12), 0.8 + rnd() * 1.1, 'rgba(255,255,255,' + (0.35 + 0.5 * rnd()).toFixed(2) + ')'); }
    const mx = XD(d); s6glow(mx, my, r * 2.4, '#b8c8ee', 0.22); ctx.fillStyle = '#e9edf8'; ctx.beginPath(); ctx.arc(mx, my, r * 0.72, -Math.PI / 2, Math.PI / 2, false); ctx.quadraticCurveTo(mx + r * 0.62, my, mx, my - r * 0.72); ctx.fill();
    s6glow(XD(d + 0.5), my, r * 3.2, '#ffd98a', 0.75); dot(XD(d + 0.5), my, r * 0.86, '#fff6d8');
  }
  ctx.restore(); ctx.save(); rrect(x0, y, x1 - x0, h, 18); ctx.strokeStyle = 'rgba(190,215,255,.45)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); return XD;
}
/* from topic 2 */
const s6PI = Math.PI, s6EPS = 23.44 * D2R;
const s6pt = (c, r, a) => [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)];                 // a point at the angle a, counter-clockwise from the right
const s6ease = (u) => u * u * (3 - 2 * u);
const s6fov = (D, R) => 2 * Math.atan(Math.tan(Math.asin(1 / D)) * 360 / R) / D2R;           // the field of view that shows the globe with radius R px from the distance D
function s6arc(c, r, a0, a1, col, w, dash) { if (Math.abs(a1 - a0) < 0.002) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 5; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.shadowColor = 'rgba(2,5,14,.7)'; ctx.shadowBlur = 6 * K; ctx.beginPath(); ctx.arc(c[0], c[1], r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore(); }
function s6wedge(c, r, a0, a1, col, al) { if (al <= 0 || Math.abs(a1 - a0) < 0.002) return; ctx.save(); ctx.fillStyle = rgba(col, al); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.arc(c[0], c[1], r, -a0, -a1, a1 > a0); ctx.closePath(); ctx.fill(); ctx.restore(); }
function s6ray(c, r0, r1, a, col, w, dash) { const p = s6pt(c, r0, a), q = s6pt(c, r1, a); line(p[0], p[1], q[0], q[1], col, w, dash); }
function s6star(x, y, r, a) {                    // a distant star: a small four-pointed light, white-blue so that it is never taken for the Sun
  if (a !== undefined && a <= 0) return; ctx.save(); ctx.globalAlpha *= a === undefined ? 1 : a; ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, 'rgba(190,225,255,.75)'); g.addColorStop(0.3, 'rgba(130,190,255,.25)'); g.addColorStop(1, 'rgba(120,180,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#f4faff'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const an = i * s6PI / 4, q = i % 2 ? r * 0.2 : r; ctx.lineTo(x + q * Math.cos(an), y + q * Math.sin(an)); } ctx.closePath(); ctx.fill(); ctx.restore();
}
function s6sunIcon(x, y, r) { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = r * K; dot(x, y, r * 0.58, C.star); for (let i = 0; i < 8; i++) { const a = i * s6PI / 4; line(x + r * 0.8 * Math.cos(a), y + r * 0.8 * Math.sin(a), x + r * 1.12 * Math.cos(a), y + r * 1.12 * Math.sin(a), C.star, r * 0.17); } ctx.restore(); }
const s6cv = {};
function s6buf(k, n) { let c = s6cv[k]; if (!c) c = s6cv[k] = document.createElement('canvas'); if (c.width !== n) c.width = c.height = n; const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, n, n); g.imageSmoothingQuality = 'high'; return g; }
function s6polar(cx, cy, r, spin, sun, o) {
  o = o || {}; const base = { cam: [0, 14, 0], up: [0, 0, -1], fov: 8.9, sky: false, air: 0, bloom: 0 };
  const D = still('s6day', Object.assign({ sun: [0, 1, 0], amb: 0.85 }, base)), N = still('s6night', Object.assign({ sun: [0, -1, 0], amb: 0 }, base));
  const n = Math.max(8, Math.ceil(2 * r * K) + 2), m = n / 2, R = r * K, s = R / (D.r * K), w = D.cv.width * s, h = D.cv.height * s;
  const put = (g, S0) => { g.translate(m, m); g.rotate(-spin); g.drawImage(S0.cv, -w / 2, -h / 2, w, h); g.setTransform(1, 0, 0, 1, 0, 0); };
  const ax = Math.cos(sun), ay = -Math.sin(sun), grad = (g) => g.createLinearGradient(m - R * ax, m - R * ay, m + R * ax, m + R * ay);
  const g = s6buf('d', n); put(g, D); g.globalCompositeOperation = 'multiply'; const L = grad(g);
  [[-1, 5, 8, 20], [-0.10, 6, 9, 22], [-0.02, 34, 22, 26], [0.05, 112, 78, 62], [0.14, 160, 136, 118], [0.3, 200, 188, 178], [0.55, 232, 228, 224], [1, 255, 255, 255]].forEach(([p, a, b, c]) => L.addColorStop((p + 1) / 2, 'rgb(' + a + ',' + b + ',' + c + ')')); g.fillStyle = L; g.fillRect(0, 0, n, n);
  const g2 = s6buf('n', n); put(g2, N); g2.globalCompositeOperation = 'destination-in'; const M2 = grad(g2); M2.addColorStop(0, 'rgba(0,0,0,1)'); M2.addColorStop(0.43, 'rgba(0,0,0,1)'); M2.addColorStop(0.52, 'rgba(0,0,0,0)'); g2.fillStyle = M2; g2.fillRect(0, 0, n, n);
  g.globalCompositeOperation = 'lighter'; g.drawImage(s6cv.n, 0, 0); g.globalCompositeOperation = 'destination-in'; g.fillStyle = '#000'; g.beginPath(); g.arc(m, m, R - 0.5, 0, 7); g.fill();
  // the air: a thin blue ring on the day side
  const q = 1.16, n3 = Math.ceil(2 * r * q * K) + 2, m3 = n3 / 2, g3 = s6buf('a', n3), A = g3.createRadialGradient(m3, m3, R * 0.9, m3, m3, R * q); A.addColorStop(0, 'rgba(90,160,255,0)'); A.addColorStop(0.36, 'rgba(120,185,255,.62)'); A.addColorStop(0.46, 'rgba(90,160,255,.40)'); A.addColorStop(0.7, 'rgba(60,130,255,.10)'); A.addColorStop(1, 'rgba(60,130,255,0)'); g3.fillStyle = A; g3.fillRect(0, 0, n3, n3);
  g3.globalCompositeOperation = 'destination-in'; const M3 = g3.createLinearGradient(m3 - R * ax, m3 - R * ay, m3 + R * ax, m3 + R * ay); M3.addColorStop(0.36, 'rgba(0,0,0,0)'); M3.addColorStop(0.72, 'rgba(0,0,0,1)'); g3.fillStyle = M3; g3.fillRect(0, 0, n3, n3);
  ctx.drawImage(s6cv.d, cx - m / K, cy - m / K, n / K, n / K); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(s6cv.a, cx - m3 / K, cy - m3 / K, n3 / K, n3 / K); ctx.restore();
}
const s6raSun = 253.6 * D2R, s6th0 = 280.46061837, s6rate = 360.98564736629, s6D = 10201.9375;
function s6gmst(c, R, th, o) {
  o = o || {}; const a = th * D2R, b = o.arc === undefined ? 1 : o.arc, r = R * 1.15, len = o.len || 150, p = o.gr === undefined ? 1 : o.gr;
  s6polar(c[0], c[1], R, a, o.sun === undefined ? s6raSun : o.sun * D2R); if (o.ticks) for (let i = 0; i < 24; i++) { const on = o.ticks(i); s6ray(c, R * 1.05, R * (on ? 1.13 : 1.10), (o.from + 15.04 * (i + 1)) * D2R, on ? C.star : 'rgba(182,190,204,.5)', on ? 5 : 3); }
  const m = ((th % 360) + 360) % 360 * D2R; if (b > 0 && !o.spiral) { s6wedge(c, R * 0.98, 0, m * b, C.star, 0.20); if (m * b > 0.2) arcArrow(c[0], c[1], r, r, 0, -m * b, C.star, 7); if (th > 360 && m < 0.7) grp(1 - m / 0.7, () => { s6wedge(c, R * 0.98, 0, 2 * s6PI - 0.001, C.star, 0.20); circle(c[0], c[1], r, C.star, 7); }); }     // a full turn fades, it does not vanish
  (o.marks || []).forEach((q) => s6ray(c, 0, R * 1.32, q * D2R, 'rgba(243,240,231,.75)', 3.5, [9, 8]));
  glowArrow(c[0], c[1], c[0] + R + len, c[1], C.star, 9, o.ar === undefined ? 1 : o.ar); if (p > 0) { s6ray(c, 0, R * 1.32 * p, a, '#04101f', 11); s6ray(c, 0, R * 1.32 * p, a, C.a, 7); } dot(c[0], c[1], 7, C.text); return s6pt(c, R * 1.32, a);
}
/* from topic 3 */
const s6dir = (az, el) => { const a = az * D2R, e = (el || 0) * D2R; return G3.eci(Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e)); };   // a direction in the inertial frame, degrees
const s6gview = (cx, cy, R, az, el, D) => ({ cam: G3.mul(s6dir(az, el), D || 14), up: s6dir(az, el + 90), fov: s6fov(D || 14, R), dx: cx - 640, dy: cy - 360, sky: D ? undefined : false });       // D: the camera's distance; given = with the true sky behind
function s6arrow(x1, y1, x2, y2, col, w, p, dash) {   // glowArrow with a shaft that can be dashed; the head stays solid
  const q = p === undefined ? 1 : clamp(p); if (q <= 0.01) return; const X2 = x1 + (x2 - x1) * q, Y2 = y1 + (y2 - y1) * q, L = Math.hypot(X2 - x1, Y2 - y1); if (L < 2) return; const h = Math.min(w * 4.0, L * 0.6), ux = (X2 - x1) / L, uy = (Y2 - y1) / L;
  ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.85)'; ctx.shadowBlur = 8 * K; ctx.lineCap = dash ? 'butt' : 'round'; ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash([w * 2.4, w * 1.5]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(X2 - ux * h * 0.8, Y2 - uy * h * 0.8); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(X2, Y2); ctx.lineTo(X2 - ux * h - uy * h * 0.46, Y2 - uy * h + ux * h * 0.46); ctx.lineTo(X2 - ux * h + uy * h * 0.46, Y2 - uy * h - ux * h * 0.46); ctx.closePath(); ctx.fill(); ctx.restore();
}
function s6frame(P, at, R3, L, o) {
  o = o || {}; const O = P(at), nm = o.names === undefined ? ['X', 'Y', 'Z'] : o.names, tip = [], w = o.w || 7;
  R3.map((v, i) => ({ v: v, i: i, L: Array.isArray(L) ? L[i] : L, p: clamp(Array.isArray(o.p) ? o.p[i] : o.p === undefined ? 1 : o.p) })).map((k) => Object.assign(k, { q: P(G3.add(at, k.v, k.L * k.p)), e: P(G3.add(at, k.v, k.L)) })).sort((a, b) => b.q.d - a.q.d).forEach((k) => {
    const col = s6XYZ[k.i], l = Math.hypot(k.e.x - O.x, k.e.y - O.y) || 1, ux = (k.e.x - O.x) / l, uy = (k.e.y - O.y) / l; tip[k.i] = { x: k.e.x, y: k.e.y, ux: ux, uy: uy, hid: k.e.hid }; if (k.p <= 0.01) return;
    if (!o.core) s6arrow(O.x, O.y, k.q.x, k.q.y, col, w, 1, o.dash);
    else {
      const r = k.L * k.p, s = P(G3.add(at, k.v, Math.min(1, r))); grp(0.62, () => line(O.x, O.y, s.x, s.y, col, w * 0.62, [w * 1.1, w * 1.1]));
      if (r > 1) { let r0 = 1; for (let n = 0; n <= 40; n++) { const z = 1 + (r - 1) * n / 40; if (P(G3.add(at, k.v, z)).hid) r0 = z + (r - 1) / 40; } if (r0 < r) { const b = P(G3.add(at, k.v, r0)); s6arrow(b.x, b.y, k.q.x, k.q.y, col, w, 1, o.dash); } }
    }
    if (nm && nm[k.i] && !(o.core && k.e.hid)) grp(clamp(k.p * 3 - 2), () => say(nm[k.i], k.e.x + ux * (o.off || 26), k.e.y + uy * (o.off || 26), o.size || 40, col, 'center'));
  });
  if (o.dot !== false) { ctx.save(); ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 10 * K; dot(O.x, O.y, o.dot || w * 0.95, C.text); ctx.restore(); }
  return tip;
}
const s6ECI = [[1, 0, 0], [0, 0, -1], [0, 1, 0]], s6ECEF = (th) => s6ECI.map((v) => G3.spinY(v, th)), s6ORB = (T0) => [T0.F, T0.R, G3.mul(T0.U, -1)];
function s6gsat(P, T0, V, sun, o) {
  const c = G3.add(V.cam, T0.S, -1), up = V.up || [0, 1, 0], lo = (v) => [G3.dot(v, T0.F), G3.dot(v, T0.U), G3.dot(v, T0.R)], q = P(T0.S), k = o && o.dist || 9;
  return G3.sat(Object.assign({ cam: G3.mul(lo(G3.unit(c)), k), up: lo(up), fov: 34, sun: lo(G3.unit(sun)), dx: q.x - 640, dy: q.y - 360, bloom: 0.2 }, o || {}));
}
const s6T0 = () => track6(s6TA[0], s6TA[1], 347, 1 + 500 / 6371, 0), s6right = (T0, a) => G3.unit(G3.add(G3.mul(T0.U, Math.cos(a)), T0.R, Math.sin(a)));      // a place on the ground at the angle a (radians at the Earth's centre) to the right of the track
function s6prof(x, y, ppr, el) {
  const T0 = s6T0(), e = el * D2R, b = G3.add(G3.mul(T0.F, -Math.cos(e)), T0.U, Math.sin(e)), V = { cam: G3.add(T0.S, b, 6), look: T0.S, up: G3.add(G3.mul(T0.U, Math.cos(e)), T0.F, Math.sin(e)), fov: 2 * Math.atan(360 / (ppr * 6)) / D2R, dx: x - 640, dy: y - 360, sun: T0.m([-0.35, 0.8, -0.45]) }; return { V: V, T0: T0, b: b };
}
const s6off = 183 / 6371;                         // 183 km on the ground, as an angle at the Earth's centre
function s6beam(B, z0, L, w0, w1, al, col) {
  if (al <= 0) return; const s = [[-1, -1], [1, -1], [1, 1], [-1, 1]], a = s.map((k) => B([k[0] * w0, k[1] * w0, z0])), e = s.map((k) => B([k[0] * w1, k[1] * w1, z0 + L])), m = B([0, 0, z0]), n = B([0, 0, z0 + L]);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(m.x, m.y, n.x, n.y); g.addColorStop(0, rgba(col || C.star, 0.36 * al)); g.addColorStop(1, rgba(col || C.star, 0.02)); ctx.fillStyle = g; [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(a[i].x, a[i].y); ctx.lineTo(e[i].x, e[i].y); ctx.lineTo(e[j].x, e[j].y); ctx.lineTo(a[j].x, a[j].y); ctx.closePath(); ctx.fill(); }); ctx.restore();
}
/* from topic 4 */
const s6w = (v) => [v[0], -v[2], v[1]];                                                                              // orbital frame -> the axes of the satellite scene
const s6rot = (q, v) => { const w = new THREE.Vector3(v[0], v[1], v[2]).applyQuaternion(q); return [w.x, w.y, w.z]; };     // a body direction seen in the orbital frame
const s6qmix = (a, b, u) => new THREE.Quaternion().slerpQuaternions(a, b, clamp(u));
function s6view(o) {                             // {cam, look, fov, dx, dy, scale, up}: the numbers that G3.sat gets; P(world), orb(v) orbital frame, body(q, v) scaled
  const cam = o.cam, look = o.look || [0, 0, 0], f = G3.unit(G3.add(look, cam, -1)), r = G3.unit(G3.cross(f, o.up || [0, 1, 0])), u = G3.cross(r, f), k = 360 / Math.tan((o.fov || 36) * D2R / 2), s = o.scale || 1;
  const P = (v) => { const w = G3.add(v, cam, -1), d = G3.dot(w, f); return { x: 640 + (o.dx || 0) + k * G3.dot(w, r) / d, y: 360 + (o.dy || 0) - k * G3.dot(w, u) / d, d: d, hid: false }; };
  const V = { o: Object.assign({ fov: 36 }, o), P: P, s: s, orb: (v) => P(G3.mul(s6w(v), s)), body: (q, v) => P(G3.mul(s6w(s6rot(q, v)), s)) }; V.c = V.orb([0, 0, 0]); return V;
}
const s6satV = (V, q, o) => G3.sat(Object.assign({}, V.o, { q: q }, o || {}));
function s6basis(n, e) { const a = G3.unit(n), b = G3.unit(G3.add(e, a, -G3.dot(e, a))); return [b, G3.cross(a, b)]; }
function s6ring(V, n, c, r, e, a0, a1, col, w, o) {
  o = o || {}; const p = o.p === undefined ? 1 : clamp(o.p); if (p <= 0.02) return; const [b, d] = s6basis(n, e), end = a0 + (a1 - a0) * p, at = (a) => V.orb(G3.add(G3.add(c, b, r * Math.cos(a)), d, r * Math.sin(a))), N = 72, s = Math.sign(a1 - a0); w = w || 6;
  const px = Math.hypot(at(a0 + 0.02).x - at(a0).x, at(a0 + 0.02).y - at(a0).y) / 0.02 || 1, hl = w * 3.4, pe = Math.max(20, Math.hypot(at(end).x - at(end - s * 0.05).x, at(end).y - at(end - s * 0.05).y) / 0.05), stop = o.head === false ? end : end - s * Math.min(hl * 0.8 / pe, Math.abs(end - a0) * 0.7);
  const seg = []; let run = null; for (let i = 0; i <= N; i++) { const q = at(a0 + (stop - a0) * i / N), bk = q.d > V.c.d; if (!run || run.bk !== bk) { if (run) run.p.push(q); run = { bk: bk, p: [q] }; seg.push(run); } else run.p.push(q); }
  const want = (bk) => !o.side || (o.side === 'back') === bk; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = ctx.fillStyle = col; ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 8 * K;
  seg.forEach((g) => { if (!want(g.bk)) return; ctx.save(); ctx.globalAlpha *= g.bk && o.back !== undefined ? o.back : 1; ctx.lineWidth = w; if (o.dash) ctx.setLineDash(o.dash); ctx.beginPath(); g.p.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.stroke(); ctx.restore(); });
  const T1 = at(end), B1 = at(stop), Dp = Math.hypot(T1.x - B1.x, T1.y - B1.y) || 1; if (o.head !== false && want(T1.d > V.c.d)) { const ux = (T1.x - B1.x) / Dp, uy = (T1.y - B1.y) / Dp, h = hl, X0 = B1.x + ux * h * 1.02, Y0 = B1.y + uy * h * 1.02; ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X0 - ux * h - uy * h * 0.52, Y0 - uy * h + ux * h * 0.52); ctx.lineTo(X0 - ux * h + uy * h * 0.52, Y0 - uy * h - ux * h * 0.52); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
const s6AX = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], s6COL = [C.b, C.c, C.a], s6SYM = ['X', 'Y', 'Z'];
function s6axes(V, q, o) {
  o = o || {}; const L = o.L || 2.4, al = o.a || [1, 1, 1]; s6AX.map((v, i) => { const u = q ? s6rot(q, v) : v, p = o.p === undefined ? 1 : clamp(o.p * 1.5 - i * 0.25); return { i: i, p: p, e: V.orb(G3.mul(u, L * p)), n: V.orb(G3.mul(u, L * 1.11)) }; }).sort((a, b) => b.e.d - a.e.d).forEach((k) => {
    if (k.p <= 0.02) return; grp(al[k.i], () => { if (o.dash) line(V.c.x, V.c.y, k.e.x, k.e.y, rgba(s6COL[k.i], 0.9), o.w || 4, [11, 10]); else glowArrow(V.c.x, V.c.y, k.e.x, k.e.y, s6COL[k.i], o.w || 7); if (o.names !== false) grp(clamp(k.p * 3 - 2), () => say(s6SYM[k.i], k.n.x, k.n.y, o.size || 34, s6COL[k.i])); });
  });
}
function s6between(V, u, v, r, col, w, a) { const A = G3.unit(u), B = G3.unit(v), th = Math.acos(clamp(G3.dot(A, B), -1, 1)); if (th < 0.02) return; const n = G3.cross(A, B); s6ring(V, n, [0, 0, 0], r, A, 0, th, col, w || 5, { p: a }); }  // the angle from direction u to v
function s6cone(a, E, col, k, k1) { if (k <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; E.forEach((q, i) => { const n = E[(i + 1) % E.length], g = ctx.createLinearGradient(a.x, a.y, (q.x + n.x) / 2, (q.y + n.y) / 2); g.addColorStop(0, rgba(col, 0.40 * k)); g.addColorStop(1, rgba(col, (k1 === undefined ? 0.03 : k1) * k)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(q.x, q.y); ctx.lineTo(n.x, n.y); ctx.closePath(); ctx.fill(); }); ctx.restore(); }
const s6trk = (s) => { const v = new THREE.Vector3(0, 1, 0).applyEuler(new THREE.Euler(-s6PI / 2 * 0.72, 0, s > 0 ? -0.5 : 0.5)); return { at: [s * 0.32, 0.3 + 0.36 * v.y, -0.72 + 0.36 * v.z], dir: [v.x, v.y, v.z] }; };
function s6gyroDraw(x, y, k, yaw, sp) {
  const V = s6view({ cam: [2.6, 1.7, 4.2], fov: 36, dx: x - 640, dy: y - 360, scale: k }), ax = G3.unit([0.34, 0, -0.94]), qf = G3.att(0, 0, yaw), f = s6rot(qf, [1, 0, 0]), n1 = [0, 1, 0], N = 60, [b, d] = s6basis(ax, [1, 0, 0]), at = (a, r, h) => V.orb(G3.add(G3.add(G3.mul(b, r * Math.cos(a)), d, r * Math.sin(a)), ax, h || 0));
  const z = V.orb([0, 0, -1.62]), z1 = V.orb([0, 0, 1.62]); line(V.orb([0, 0, -1.4]).x, V.orb([0, 0, -1.4]).y, z.x, z.y, '#b9c6e4', 9); line(V.orb([0, 0, 1.4]).x, V.orb([0, 0, 1.4]).y, z1.x, z1.y, '#b9c6e4', 9);
  s6ring(V, f, [0, 0, 0], 1.42, [0, 0, 1], 0, 2 * s6PI, '#b9c6e4', 9, { head: false, side: 'back' }); s6ring(V, n1, [0, 0, 0], 1.16, [0, 0, 1], 0, 2 * s6PI, C.a, 7, { head: false, side: 'back' });
  const a0 = V.orb(G3.mul(ax, -1.16)), a1 = V.orb(G3.mul(ax, 1.16)); line(a0.x, a0.y, V.c.x, V.c.y, '#fff1cf', 6);
  const face = (h, c0, c1) => { ctx.beginPath(); for (let i = 0; i <= N; i++) { const q = at(i / N * 2 * s6PI, 0.86, h); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.closePath(); const g = ctx.createLinearGradient(V.c.x - 80 * k, V.c.y - 60 * k, V.c.x + 80 * k, V.c.y + 60 * k); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fill(); };
  ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 26 * K; face(0.13, '#7d5a1c', '#5b3f10'); ctx.restore(); face(-0.13, '#ffe3a0', '#c98f2e'); for (let i = 0; i < 6; i++) { const u = sp + i * s6PI / 3, p = at(u - 0.2, 0.68, -0.14), q = at(u + 0.2, 0.68, -0.14), c = at(u, 0.2, -0.14); ctx.fillStyle = 'rgba(74,48,10,.75)'; ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.closePath(); ctx.fill(); }
  line(at(0, 0, -0.14).x, at(0, 0, -0.14).y, a0.x, a0.y, '#fff1cf', 6); dot(a0.x, a0.y, 6, '#fff1cf'); void a1;
  s6ring(V, n1, [0, 0, 0], 1.16, [0, 0, 1], 0, 2 * s6PI, C.a, 7, { head: false, side: 'front' }); s6ring(V, f, [0, 0, 0], 1.42, [0, 0, 1], 0, 2 * s6PI, '#e3ebff', 9, { head: false, side: 'front' }); return V;
}
function s6hull(p) { p = p.slice().sort((a, b) => a.x - b.x || a.y - b.y); const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x), half = (q) => { const h = []; q.forEach((z) => { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], z) <= 0) h.pop(); h.push(z); }); h.pop(); return h; }; return half(p).concat(half(p.slice().reverse())); }
function s6fill(pts, fill, col, w) { ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (col) { ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.stroke(); } }
function s6disc(V, c, ax, r, h, sp, o) {
  o = o || {}; const N = 56, [b, d] = s6basis(ax, Math.abs(ax[0]) > 0.9 ? [0, 1, 0] : [1, 0, 0]), at = (a, q, z) => V.orb(G3.add(G3.add(G3.add(c, b, q * Math.cos(a)), d, q * Math.sin(a)), G3.unit(ax), z)), cir = (q, z) => Array.from({ length: N }, (_, i) => at(i / N * 2 * s6PI, q, z)), up = at(0, 0, h).d < at(0, 0, -h).d ? h : -h, m = at(0, 0, up), R0 = at(0, r, up), px = Math.hypot(...[0, 1].map((i) => { const z = at(i * s6PI / 2, r, up); return Math.max(Math.abs(z.x - m.x), Math.abs(z.y - m.y)); }));
  const lg = (c0, c1, c2) => { const g = ctx.createLinearGradient(m.x - px, m.y - px * 0.5, m.x + px, m.y + px * 0.5); g.addColorStop(0, c0); g.addColorStop(0.5, c1); g.addColorStop(1, c2); return g; };
  ctx.save(); ctx.globalAlpha *= o.a === undefined ? 1 : o.a; ctx.save(); ctx.shadowColor = o.glow || 'rgba(0,3,12,.8)'; ctx.shadowBlur = 24 * K; s6fill(s6hull(cir(r, h).concat(cir(r, -h))), lg('#8b95a8', '#e9edf5', '#626c80')); ctx.restore();
  s6fill(cir(r, up), lg('#f3d58d', '#d9a441', '#a87822')); if (o.rim) s6fill(cir(r * 0.94, up), null, o.rim, px * 0.12); s6fill(cir(r * 0.80, up), lg('#4b566c', '#39435a', '#262e42'));
  for (let i = 0; i < 6; i++) { const u = sp + i * s6PI / 3; s6fill([at(u - 0.14, r * 0.82, up), at(u + 0.14, r * 0.82, up), at(u + 0.5, r * 0.2, up), at(u - 0.5, r * 0.2, up)], i ? '#dfe5ef' : C.star); } s6fill(cir(r * 0.22, up), lg('#fff3d6', '#e2b04e', '#94691c')); ctx.restore(); return { m: m, px: px };
}
function s6box(V, q, near) {                     // the edges of the body's box in front of the wheel, drawn again over it
  const P = [], c = V.body(q, [0, 0, 0.12]).d; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([i, j], k, A) => { const n = A[(k + 1) % 4]; P.push([[i * 0.5, j * 0.5, -0.67], [i * 0.5, j * 0.5, 0.67]]); [-0.67, 0.67].forEach((z) => P.push([[i * 0.5, j * 0.5, z], [n[0] * 0.5, n[1] * 0.5, z]])); });
  P.forEach(([a, b]) => { const u = V.body(q, a), v = V.body(q, b); if ((u.d + v.d) / 2 < c - 0.02) line(u.x, u.y, v.x, v.y, 'rgba(178,202,236,' + near + ')', 5); });
}
function s6top(V, q, wh, x, o) {
  o = o || {}; s6satV(V, q, { sun: [0.35, 0.85, -0.35], shine: 0.35, xray: x, wheel: [wh, o.w1 || 0, o.w2 || 0], wing: 90, bloom: 0.25 }); if (x > 0.03) grp(x, () => { s6disc(V, s6rot(q, [0, 0, 0.12]), s6rot(q, [0, 0, 1]), 0.44, 0.075, wh, { glow: C.star }); s6box(V, q, 0.75); });
}
function s6gauge(x, y, r, u, o) {
  o = o || {}; const a0 = -120 * D2R, a1 = 120 * D2R, at = (f, q) => { const a = a0 + (a1 - a0) * f; return [x + q * Math.sin(a), y - q * Math.cos(a)]; }, arc = (f0, f1, col, w) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(x, y, r, a0 + (a1 - a0) * f0 - s6PI / 2, a0 + (a1 - a0) * f1 - s6PI / 2); ctx.stroke(); ctx.restore(); };
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 24 * K; dot(x, y, r * 1.16, 'rgba(10,18,40,.88)'); ctx.restore(); circle(x, y, r * 1.16, 'rgba(190,215,255,.35)', 2); arc(0, 1, 'rgba(190,215,255,.22)', r * 0.16); ctx.save(); ctx.shadowColor = u > 0.995 ? C.d : C.star; ctx.shadowBlur = 16 * K; arc(0, Math.max(0.002, u), u > 0.995 ? C.d : C.star, r * 0.16); ctx.restore();
  for (let i = 0; i <= 10; i++) { const p = at(i / 10, r * 0.78), q = at(i / 10, r * (i % 5 ? 0.70 : 0.62)); line(p[0], p[1], q[0], q[1], C.text, i % 5 ? 2 : 4); } const m0 = at(1, r * 0.72), m1 = at(1, r * 1.2); line(m0[0], m0[1], m1[0], m1[1], C.d, 8); const n = at(u, r * 0.72); line(x, y, n[0], n[1], '#fff', r * 0.05); dot(x, y, r * 0.09, '#fff'); if (o.label) say(o.label, x, y + r * 0.62, fitText(o.label, r * 1.5, o.size || 30), C.text, 'center', { shadow: 0 });
}
const s6DIP = (L, lon, n) => { const m = Math.acos(Math.sqrt(1 / L)), o = []; for (let i = 0; i <= n; i++) { const a = -m + 2 * m * i / n, r = L * Math.cos(a) * Math.cos(a); o.push([r * Math.cos(a) * Math.cos(lon), r * Math.sin(a), -r * Math.cos(a) * Math.sin(lon)]); } return o; }, s6PUR = '#b79cf2';
function s6coil(V, q, on, t) {                   // the magnetic rod along the body's X axis with its winding
  const a = V.body(q, [-0.46, 0, -0.05]), b = V.body(q, [0.46, 0, -0.05]), w = 0.085 * V.s * 150, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; ctx.save(); if (on > 0) { ctx.shadowColor = s6PUR; ctx.shadowBlur = 34 * K * on; } line(a.x, a.y, b.x, b.y, '#8f9bb3', w * 2.1); ctx.restore(); line(a.x, a.y, b.x, b.y, '#c7d0e0', w * 0.7);
  for (let i = 1; i < 12; i++) { const f = i / 12, x = a.x + dx * f, y = a.y + dy * f; line(x + nx * w * 1.15 - dx * 0.012, y + ny * w * 1.15 - dy * 0.012, x - nx * w * 1.15 + dx * 0.012, y - ny * w * 1.15 + dy * 0.012, mix('#b5652c', '#ffc58a', on * (0.6 + 0.4 * Math.sin(t * 9 - i))), 6); } glowArrow(b.x, b.y, b.x + dx * 0.34, b.y + dy * 0.34, s6PUR, 8, on);
}
const s6AIR = { cam: [3.4, 2.7, 5.8], fov: 40, sun: [0.5, 0.62, 0.45] };
const s6air = (t, u, o) => chase(Object.assign({ lat: 32, lon: 14, hdg: 62, r: 1.2, u: u, cam: s6AIR.cam, fov: 40, sun: s6AIR.sun, sat: false }, o || {}));
/* from topic 5 */
const s6vSUN = '#ffe9bd', s6vC = { b: C.e, a: C.star, g: C.c }, s6vL = { b: 'β', a: 'α', g: 'γ' }, s6vcos = (d) => Math.cos(d * D2R), s6vsin = (d) => Math.sin(d * D2R), s6vdeg = (r) => r / D2R;
const s6vdark = (u, b, r) => { const c = Math.cos(u) * s6vcos(b); return c < 0 && r * Math.sqrt(1 - c * c) < 1; };      // u in radians from noon, r in Earth radii
const s6vq = (q, v) => { const w = new THREE.Vector3(v[0], v[1], v[2]).applyQuaternion(q); return [w.x, w.y, w.z]; };
const s6vang = (a, b) => s6vdeg(Math.acos(clamp(G3.dot(G3.unit(a), G3.unit(b)), -1, 1)));
function s6varc(c, r, a0, a1, col, w, dash) { if (Math.abs(a1 - a0) < 0.002) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 5; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.shadowColor = 'rgba(2,5,14,.7)'; ctx.shadowBlur = 6 * K; ctx.beginPath(); ctx.arc(c[0], c[1], r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore(); }
const s6vgk = (z) => 'italic 600 ' + z + 'px "STIX Two Text"';
function s6vlet(k, x, y, z, col) { ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.9)'; ctx.shadowBlur = 16 * K; text(s6vL[k] || k, x, y, col || s6vC[k], s6vgk(z)); ctx.restore(); }
function s6vtarget(x, y, r, col, sq) { ctx.save(); ctx.translate(x, y); ctx.scale(1, sq || 1); circle(0, 0, r, col, r * 0.13); circle(0, 0, r * 0.45, col, r * 0.13); ctx.restore(); [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([i, j]) => line(x + i * r * 0.75, y + j * r * 0.75 * (sq || 1), x + i * r * 1.35, y + j * r * 1.35 * (sq || 1), col, r * 0.13)); }
const s6vfov = (D, R) => 2 * Math.atan(Math.tan(Math.asin(1 / D)) * 360 / R) / D2R;            // the field of view that shows the globe with radius R px from the distance D
function s6vP(o) {                                 // the projector of a camera before anything is drawn (the same numbers as G3 gives)
  const lk = o.look || [0, 0, 0], f = G3.unit(G3.add(lk, o.cam, -1)), r = G3.unit(G3.cross(f, o.up || [0, 1, 0])), u = G3.cross(r, f), q = 360 / Math.tan((o.fov || 35) * D2R / 2), c = o.cam;
  return (v) => { const w = G3.add(v, c, -1), d = G3.dot(w, f), L = G3.len(w), n = G3.mul(w, 1 / L), tc = -G3.dot(c, n), b2 = G3.dot(c, c) - tc * tc; return { x: 640 + (o.dx || 0) + q * G3.dot(w, r) / d, y: 360 + (o.dy || 0) - q * G3.dot(w, u) / d, d: d, hid: tc > 0 && b2 < 1 && L > tc - Math.sqrt(1 - b2) + 1e-3, off: d <= 0 }; };
}
function s6vfan(P, c, a, b, r, col, o) {
  o = o || {}; const p = o.p === undefined ? 1 : clamp(o.p), al = o.al === undefined ? 0.36 : o.al, th = Math.acos(clamp(G3.dot(a, b), -1, 1)), O = P(c); if (p <= 0.01 || th < 0.004) return P(G3.add(c, a, r));
  const at = (u, k) => P(G3.add(c, G3.add(G3.mul(a, Math.sin((1 - u) * th) / Math.sin(th)), b, Math.sin(u * th) / Math.sin(th)), k || r)), q = []; for (let i = 0; i <= 40; i++) q.push(at(p * i / 40));
  ctx.save(); ctx.fillStyle = rgba(col, al); ctx.beginPath(); ctx.moveTo(O.x, O.y); q.forEach((e) => ctx.lineTo(e.x, e.y)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = o.w || 6; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(2,5,14,.7)'; ctx.shadowBlur = 6 * K; ctx.beginPath(); q.forEach((e, i) => (i ? ctx.lineTo(e.x, e.y) : ctx.moveTo(e.x, e.y))); ctx.stroke(); ctx.restore();
  return at(o.m === undefined ? 0.5 : o.m, o.lr || r * 1.22);
}
function s6vspace(cx, cy, R, b, o) {
  o = o || {}; const el = (o.el === undefined ? 9 : o.el), dec = o.dec === undefined ? 20 : o.dec, lon = (o.lon === undefined ? -20 : o.lon) * D2R, E1 = [-Math.sin(lon), 0, -Math.cos(lon)], N = [0, 1, 0], c0 = [Math.cos(lon), 0, -Math.sin(lon)];
  const s = G3.add(G3.mul(E1, s6vcos(dec)), N, s6vsin(dec)), up = G3.add(G3.mul(E1, -s6vsin(dec)), N, s6vcos(dec)), cam = G3.add(G3.mul(c0, s6vcos(el)), up, s6vsin(el)), D = o.D || 16;
  const ro = o.roll || 0, u0 = G3.add(G3.mul(up, s6vcos(el)), c0, -s6vsin(el)), V = { cam: G3.mul(cam, D), up: G3.add(G3.mul(u0, s6vcos(ro)), s, s6vsin(ro)), fov: s6vfov(D, R), dx: cx - 640, dy: cy - 360 };       // o.roll: the Sun's direction on the frame, degrees above the horizontal
  const g = { s: s, up: up, c: c0, V: V, P: s6vP(V), R: R, cx: cx, cy: cy, b: b, r: o.r || 1.45, p: G3.add(G3.mul(s, s6vcos(b)), up, -s6vsin(b)), h: G3.add(G3.mul(s, s6vsin(b)), up, s6vcos(b)) }; g.q = G3.cross(g.h, g.p);
  g.at = (u, r) => G3.mul(G3.add(G3.mul(g.p, Math.cos(u)), g.q, Math.sin(u)), r || g.r); g.vel = (u) => G3.add(G3.mul(g.p, -Math.sin(u)), g.q, Math.cos(u)); return g;     // u from noon, moving forward about h
}
function s6vglobe(g, o) { o = o || {}; return G3.earth(Object.assign({ sun: g.s, spin: 0, sky: false, bloom: 0.22 }, g.V, o)); }
function s6vshadow(g, len, a) {                    // the Earth's shadow, from the globe away from the Sun
  if (a <= 0) return; const P = g.P, q = [[1, 0], [1, len], [-1, len], [-1, 0]].map(([u, l]) => P(G3.add(G3.mul(g.up, u), g.s, -l))), m = P(G3.mul(g.s, -len)); ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, W + 120, H + 120); ctx.moveTo(g.cx + g.R, g.cy); ctx.arc(g.cx, g.cy, g.R, 0, 7, true); ctx.closePath(); ctx.clip('evenodd');
  const G = ctx.createLinearGradient(g.cx, g.cy, m.x, m.y); G.addColorStop(0, rgba(C.e, 0.50 * a)); G.addColorStop(0.4, rgba(C.e, 0.34 * a)); G.addColorStop(1, rgba(C.e, 0)); ctx.fillStyle = G; ctx.beginPath(); q.forEach((e, i) => (i ? ctx.lineTo(e.x, e.y) : ctx.moveTo(e.x, e.y))); ctx.closePath(); ctx.fill(); ctx.restore();
}
function s6vring(g, o) {                           // the orbit: orange, and violet where it runs through the shadow; o.side 'back' | 'front' of the globe's centre
  o = o || {}; const N = 180, P = g.P, w = o.w || 4, a = o.dark === undefined ? 1 : o.dark, seg = (q0, q1, col, al, W1) => { ctx.save(); ctx.globalAlpha *= al; ctx.lineCap = 'round'; line(q0.x, q0.y, q1.x, q1.y, col, W1); ctx.restore(); };
  if (o.fill) { ctx.save(); ctx.fillStyle = rgba(C.b, o.fill); ctx.beginPath(); for (let i = 0; i <= N; i++) { const q = P(g.at(i / N * 2 * s6PI)); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  for (let i = 0; i < N; i++) { const u0 = i / N * 2 * s6PI, u1 = (i + 1) / N * 2 * s6PI, q0 = P(g.at(u0)), q1 = P(g.at(u1)), dk = s6vdark((u0 + u1) / 2, g.b, g.r); if (q0.hid && q1.hid) { if (o.back !== 0) seg(q0, q1, dk ? mix(C.b, C.e, a) : C.b, o.back || 0.3, w * 0.8); } else seg(q0, q1, dk ? mix(C.b, C.e, a) : C.b, 1, dk ? w * (1 + 0.5 * a) : w); }
}
const s6vw = (v) => [v[0], -v[2], v[1]];            // orbital frame -> the axes of the satellite scene
function s6vview(o) { const P0 = s6vP(o), s = o.scale || 1, V = { o: Object.assign({ fov: 34 }, o), s: s, P: (v) => { const q = P0(v); q.hid = false; return q; } }; V.orb = (v) => V.P(G3.mul(s6vw(v), s)); V.c = V.orb([0, 0, 0]); return V; }
const s6vsat = (V, q, o) => G3.sat(Object.assign({}, V.o, { q: q }, o || {}));
function s6valpha(V, q, s, o) {
  o = o || {}; const n = s6vq(q, [1, 0, 0]), L = o.L || 2.6, r = o.r || 1.7, O = V.c, ps = o.ps === undefined ? 1 : o.ps, px = o.px === undefined ? 1 : o.px; const m = s6vfan(V.orb, [0, 0, 0], n, s, r, C.star, { p: o.p, al: o.al === undefined ? 0.40 : o.al, w: o.w || 6, lr: o.lr || r + 0.42 });
  if (ps > 0) { const a = V.orb(G3.mul(s, o.LS || L + 1.6)), b = V.orb(G3.mul(s, 0.2)); glowArrow(a.x, a.y, b.x, b.y, s6vSUN, o.sw || 6, ps); }
  if (px > 0) { const e = V.orb(G3.mul(n, L)); glowArrow(O.x, O.y, e.x, e.y, C.b, o.sw || 7, px); if (o.X !== 0) { const f = V.orb(G3.mul(n, L * 1.13)); grp(clamp(px * 3 - 2), () => say('X', f.x, f.y, o.X || 36, C.b)); } }
  return { a: s6vang(n, s), m: m, n: n };
}
function s6vlens(x0, gy, S1, o) { o = o || {}; const D = 42, Hc = o.Hc || 13, xv = o.xv === undefined ? x0 + 160 : o.xv, hy = gy - Hc * S1, P = (x, y, z) => { const f = D / (D + (z || 0)); return [xv + (x0 + x * S1 - xv) * f, hy + (Hc - y) * S1 * f]; }; P.S = S1; P.hy = hy; P.x0 = x0; P.gy = gy; return P; }
const s6vpoly = (pts, col) => { ctx.fillStyle = col; ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill(); };
const s6vB = { w: 6, d: 7, h: 10, x1: -1.6 };        // the building: width, depth, height, its Sun-side wall
function s6vday(P, g, o) {                          // sky, ground, building and shadow for the Sun at g degrees from the vertical
  o = o || {}; const lo = clamp((g - 20) / 60), B = s6vB, x1 = B.x1, x0 = x1 - B.w, k = Math.tan(Math.min(g, 80) * D2R) * B.h, z0 = -B.d / 2, z1 = B.d / 2, hy = P.hy;
  let G = ctx.createLinearGradient(0, 0, 0, hy); G.addColorStop(0, mix('#0b2a63', '#10244f', lo)); G.addColorStop(1, mix('#6fa9d8', '#8f9fc0', lo)); ctx.fillStyle = G; ctx.fillRect(0, 0, W, hy + 1);
  G = ctx.createLinearGradient(0, hy, 0, H); G.addColorStop(0, '#a3b3c4'); G.addColorStop(0.14, '#7b8ba2'); G.addColorStop(1, '#3c4a64'); ctx.fillStyle = G; ctx.fillRect(0, hy, W, H - hy);
  ctx.save(); ctx.beginPath(); ctx.rect(0, hy, W, H - hy); ctx.clip(); for (let z = -30; z <= 90; z += z < 30 ? 1 : 5) { const a = P(-40, 0, z); if (z > -28) line(0, a[1], W, a[1], 'rgba(255,255,255,' + (0.10 / (1 + Math.max(0, z) * 0.12)).toFixed(3) + ')', 1); } for (let x = -46; x <= 46; x++) { const a = P(x, 0, -24), b = P(x, 0, 90); line(a[0], a[1], b[0], b[1], 'rgba(255,255,255,' + (x % 5 ? 0.07 : 0.13) + ')', 1); } ctx.restore();
  // the shadow on the ground: the foot and the roof moved by k away from the Sun
  s6vpoly([P(x1, 0, z0), P(x0 - k, 0, z0), P(x0 - k, 0, z1), P(x1, 0, z1)], 'rgba(8,11,32,.70)');
  // the building: front in side light, the Sun-side wall and the roof lit
  const wall = (pts, c0, c1) => { const L = ctx.createLinearGradient(0, pts[0][1], 0, pts[2][1]); L.addColorStop(0, c1); L.addColorStop(1, c0); s6vpoly(pts, L); }, h = B.h;
  const lit = (v) => mix('#4a4f63', '#fff0cf', clamp(v)); if (P(x1, 0, z0)[0] < P(x1, 0, z1)[0]) wall([P(x1, 0, z0), P(x1, 0, z1), P(x1, h, z1), P(x1, h, z0)], lit(0.25 + 0.7 * s6vsin(g)), lit(0.35 + 0.7 * s6vsin(g))); s6vpoly([P(x0, h, z0), P(x1, h, z0), P(x1, h, z1), P(x0, h, z1)], lit(0.25 + 0.72 * s6vcos(g))); wall([P(x0, 0, z0), P(x1, 0, z0), P(x1, h, z0), P(x0, h, z0)], '#4d5a78', '#687795');
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const a = x0 + 0.55 + i * 1.32, y = 1.2 + j * 2.25; s6vpoly([P(a, y, z0), P(a + 0.9, y, z0), P(a + 0.9, y + 1.3, z0), P(a, y + 1.3, z0)], (i * 3 + j) % 4 ? '#24314f' : '#8fb4dc'); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const a = z0 + 0.7 + i * 1.5, y = 1.2 + j * 2.25; s6vpoly([P(x1, y, a), P(x1, y, a + 1), P(x1, y + 1.3, a + 1), P(x1, y + 1.3, a)], '#5b6684'); }
  line(...P(x0, h, z0), ...P(x1, h, z0), 'rgba(255,255,255,.55)', 1.5); return { x0: x0, x1: x1, k: k, h: h };
}
function s6vgamma(P, g, r, o) {                     // the vertical, the direction to the Sun and the arc between them, at the target
  o = o || {}; const c = P(0, 0, 0), a = s6PI / 2 - g * D2R, L = o.L || r * 1.9, pv = o.pv === undefined ? 1 : o.pv, ps = o.ps === undefined ? 1 : o.ps, pa = o.p === undefined ? 1 : o.p, S0 = s6pt(c, L, a);
  if (pa > 0) { s6wedge(c, r, s6PI / 2, s6PI / 2 - g * D2R * pa, C.c, 0.42); }
  if (pv > 0) line(c[0], c[1], c[0], c[1] - (o.V || r * 1.75) * pv, '#ffffff', 4.5, [13, 10]);
  if (ps > 0) { sunGlow(S0[0], S0[1], o.sr || 20, ps); const e = s6pt(c, 14, a), b = s6pt(c, L - 46, a); glowArrow(b[0], b[1], e[0], e[1], s6vSUN, 6, ps); }
  if (pa > 0) s6varc(c, r, s6PI / 2, s6PI / 2 - g * D2R * pa, C.c, 7);
  s6vtarget(c[0], c[1], o.tr || 17, C.c, 0.42); const m = s6pt(c, r + (o.off || 40), s6PI / 2 - g * D2R * 0.5); if (pa > 0.6 && o.name !== 0) grp(lin(pa, 0.6, 0.3), () => s6vlet('g', m[0], m[1], o.z || 62)); return { c: c, S: S0, m: m };
}

/* ================================================================== tools of this video */
const s6say = (s, x, y, max, size, col, al, o) => say(T(s), x, y, fitText(T(s), max, size), col, al || 'center', o);
const s6note = (s, x, y, al) => say(T(s), x, y, 26, C.ink2, al || 'center', { w: 600 });
const s6stars = (key) => ctx.drawImage(still('orbit' + key, { cam: [0, 0, 5], look: [5 * Math.sin(2.2 + key), 1, 0], earth: false, fov: 50, stars: 0.85 }).cv, 0, 0, W, H);      // the sky that G3.earth draws with sky: 'still'
const s6Q = ['What time is it?', 'Where am I?', 'Where am I looking?'];
function s6head(t, k, t0) {                        // the three questions: a rail of numbers and the question being answered
  for (let i = 0; i < 3; i++) { const x = X(70 + i * 60); badge(i + 1, x, 62, i === k ? 27 : 19, i === k ? C.star : i < k ? C.c : C.ink2, i <= k); if (i < 2) line(x + SX(30), 62, x + SX(34), 62, 'rgba(182,190,204,.5)', 3); }
  slide(t, t0, () => head(T(s6Q[k]), X(240), 68, 88, C.text, AL('left')));
}
const s6fly = (t, o) => chase(Object.assign({ lat: 22, lon: 4, hdg: 62, r: 1.2, u: 0.0075 * t, cam: [3.2, 3.0, 5.6], fov: 40, sun: [0.5, 0.62, 0.45] }, o || {}));
function s6flash(x, y, r, t, t0) { const f = t - t0; if (f <= 0 || f >= 0.6) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const e = 1 - f / 0.6, g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba('#ffffff', 0.95 * e)); g.addColorStop(0.25, rgba(C.star, 0.5 * e)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
function s6orbitGlobe(key, x, y, r, t, o) {        // a small globe with an orbit and the satellite on it
  const P = globeStill(key, x, y, r, Object.assign({ cam: [0.7, 1.0, 3.2], sun: [0.7, 0.5, 0.7], spin: 0.3 }, o || {})), O = G3.orbit(1.42, 58, 20); G3.path3(P, O.pts, C.b, 4, { back: 0.35 }); const q = P(O.at(0.9 * t)); if (!q.hid) { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; dot(q.x, q.y, 9, C.star); ctx.restore(); } return P;
}
function s6bat(x, y, w, h, f, col) { ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 10 * K; ctx.fillStyle = 'rgba(8,14,34,.85)'; rrect(x - w / 2, y - h / 2, w, h, h * 0.18); ctx.fill(); ctx.strokeStyle = C.text; ctx.lineWidth = 4; ctx.stroke(); ctx.shadowBlur = 0; ctx.fillStyle = C.text; ctx.fillRect(x + w / 2 + 3, y - h * 0.2, 8, h * 0.4); ctx.fillStyle = col || C.ok; rrect(x - w / 2 + 7, y - h / 2 + 7, (w - 14) * clamp(f), h - 14, h * 0.08); ctx.fill(); ctx.restore(); }

/* ------------------------------------------------------------------ S · title: one satellite, three questions */
function s6title(t) {
  const k = cue('s1', 2) - 0.25, r = -20 * io(t, k, 1.0), w = s6fly(t, { cam: [3.2, 3.3, 5.6], sun: [0.45, 0.6, 0.5], sat: { q: G3.att(r, 0, 0), dy: 8, scale: 0.70 }, dy: -6 }); s6beam(w.B, 1.5, 2.7, 0.3, 1.0, io(t, k, 0.6) * 1.3); return w;
}
function s6titleTop(t, w) {
  shade(0.55, 'top'); rise(t, 0.3, () => say(T('Chapter 6 · Summary'), 640, 54, 32, C.star, 'center', { ls: '0.08em' })); rise(t, 0.45, () => head(T('A clock, frames and attitude'), 640, 132, 100));
  const c = [0, 1, 2].map((i) => cue('s1', i) - 0.2), xa = X(196), xb = X(1084);
  rise(t, c[0], () => { clockFace(xa, 332, 98, s6SEC + t, {}); s6say('What time is it?', xa, 480, 330, 40, C.text); });
  rise(t, c[1], () => { s6orbitGlobe('s6ttl', xb, 332, 76, t); s6say('Where am I?', xb, 480, 330, 40, C.text); });
  rise(t, c[2], () => { const w = measure(T('Where am I looking?'), F.SN(44)) + 56; glass(640 - w / 2, 530, w, 76, { a: 0.88, edge: 'rgba(244,199,103,.85)' }); s6say('Where am I looking?', 640, 570, 460, 44, C.star, 'center', { shadow: 0 }); });
}

/* ------------------------------------------------------------------ A · the command again, and what time it is */
const s6tl = () => [cue('a1', 0) - 0.15, s6btw('a1', 0, 0.32), s6btw('a1', 0, 0.74)];                      // the three lines of the card, as they are read
function s6cmd(t) {
  const [, k, f] = s6tl(), w = s6fly(t, { cam: [3.2, 3.5, 5.6], sat: { dx: SX(280), dy: -92, scale: 0.72, q: G3.att(-20 * io(t, k, 1.3), 0, 0) } }); s6beam(w.B, 1.5, 2.4, 0.3, 0.9, 0.9 * io(t, k + 0.5, 0.6)); const L = w.B([0, 0, 1.5]); s6flash(L.x, L.y, 170, t, f + 0.1);
}
function s6cmdTop(t) {
  shade(0.45, 'start'); const l = s6tl(), s = cue('a1', 1) - 0.2, q = cue('a1', 2) - 0.1;
  rise(t, l[0], () => cmdCard(64, 62, 560, [lin(t, l[0] + 0.35, 0.6), lin(t, l[1], 1.0), lin(t, l[2], 0.3)], [0, 1, 2].map((i) => lin(t, q + i * 0.16, 0.35)), { s: 1.12 }), 60);
  rise(t, s, () => { const w = say(T('looks simple'), X(344), 418, 46, C.c); checkMark(X(344) + SX(-w / 2 - 36), 418, 2.3, C.c); strikeOut(X(344) - w / 2 - 12, X(344) + w / 2 + 12, 420, lin(t, q - 0.05, 0.25), C.d); });
  s6Q.forEach((n, i) => rise(t, q + 0.05 + i * 0.13, () => { const x = X(230 + i * 410), w = 392; glass(x - w / 2, 500, w, 86, { a: 0.9, edge: 'rgba(244,199,103,.8)' }); badge(i + 1, x + SX(-w / 2 + 46), 543, 25); say(T(n), x + SX(-w / 2 + 86), 544, fitText(T(n), w - 104, 34), C.text, AL('left'), { shadow: 0 }); }));
}
const s6dl = { x: 316, y: 322 };                    // the dial of the Earth; not mirrored, because UT1 is said first in both languages the places swap with X
function s6two(t) {                               // UT1 and TAI: one question, two clocks
  const g = io(t, cue('a2', 1) - 0.75, 0.8), u = t - S('a2'); s6stars(3); if (g > 0) grp(g, () => s6dial({ el: 90, fov: 48, spin: -1.9 + 0.5 * u, sun: [0, 0.10, -1], dx: X(s6dl.x) - 640, dy: s6dl.y - 360, hand: 1, hours: 1, key: 3 }));
}
function s6tick(t) { const f = t - Math.floor(t); return Math.floor(t) + spring(clamp(f / 0.16)); }
function s6twoTop(t) {
  const c1 = cue('a2', 1) - 0.2, c2 = cue('a2', 2) - 0.2, s = S('a2'), xt = X(1066), xm = X(s6dl.x), out = 1 - io(t, c1 - 0.55, 0.5), sp = io(t, c1 - 0.6, 0.7);
  // no single clock: the clock of the command among clocks that disagree
  if (out > 0) grp(out, () => { [[-400, -4, 104, -41], [400, -14, 104, 73], [-232, 156, 78, 26], [240, 154, 78, -118]].forEach(([dx, dy, r, d], i) => { const p = u01(t, s + 0.35 + i * 0.13, 0.5); if (p > 0) grp(p, () => { const x = 640 + dx * (0.6 + 0.4 * p), y = 330 + dy; clockFace(x, y, r, s6SEC + u01(t, 0, 1) * (t - s) + d, { col: C.ink2 }); qm(x, y, r * 1.05, C.d, p); }); }); });
  if (sp < 1) grp(1 - lin(sp, 0.55, 0.45), () => { clockFace(mixN(640, xt, sp), mixN(330, s6dl.y, sp), mixN(176, 100, sp), s6SEC + (t - s), {}); clockFace(mixN(640, xm, sp), mixN(330, s6dl.y, sp), mixN(176, 150, sp), s6SEC + (t - s), {}); });
  rise(t, c1, () => { say('UT1', xm, 556, 48, C.a); s6say('follows the Earth', xm, 596, 420, 32, C.text); });
  const p = u01(t, c2 - 0.35, 0.6), xa = X(752); if (sp > 0.95) grp(lin(t, c1, 0.4), () => clockFace(xt, s6dl.y, 108, s6SEC + 37 + s6tick(t), { col: C.text, sc: C.star }));
  if (p > 0) grp(p, () => { s6atom(xa, s6dl.y, 108, t, {}); s6wave(xa + SX(112), xt + SX(-118), s6dl.y, 26, 26, SX(1) * t * 16, C.ice, 5); }); const f = t % 1; if (p > 0 && f < 0.5) circle(xt, s6dl.y, 108 + 34 * f, rgba(C.star, 0.8 * (1 - f * 2)), 5);
  rise(t, c2, () => { say('TAI', X(910), 556, 48, C.text); s6say('steady atomic seconds', X(910), 596, 480, 32, C.text); });
}
/* the chart of topic 1: years to the right, seconds behind TAI downwards; at the word GPS it closes in on the three straight lines of today */
const s6VA = { x0: 84, x1: 1210, y0: 176, y1: 556, ya: 1971, yb: 2040, sa: 0, sb: 37 }, s6VB = { x0: 84, x1: 1210, y0: 170, y1: 548, ya: 2030, yb: 2035, sa: 0, sb: 37 };
const s6mixV = (A, B, u) => { const o = {}; Object.keys(A).forEach((k) => { o[k] = A[k] + (B[k] - A[k]) * u; }); return o; };
function s6chart(t) {
  s6stars(4); const z = io(t, cue('a3', 1) - 0.45, 0.9), v = s6mixV(s6VA, s6VB, z), g = s6XY(v), n27 = s6btw('a3', 0, 0.62), p = t < n27 ? mixN(1972, 2027.38, io(t, S('a3') + 0.15, n27 - S('a3') - 0.3)) : mixN(2027.38, 2040, io(t, n27 + 0.25, 1.0)), dm = 1 - 0.72 * io(t, cue('a3', 2) - 0.35, 0.5);
  grp(dm, () => { grp(1 - lin(z, 0, 0.4), () => [1980, 1990, 2000, 2010, 2020, 2030].forEach((y) => { const x = g.x(y); if (x < 60 || x > 1240) return; line(x, v.y0, x, v.y1 + 4, 'rgba(170,195,240,.16)', 2); say(String(y), x, v.y1 + 32, 28, C.ink2, 'center', { w: 600 }); }));
    s6clip(v, () => { s6poly([[v.x0, g.y(0)], [v.x1, g.y(0)]], C.text, 8); const q = z < 0.98 ? s6stairs(g, 1972, Math.min(p, 2027.38)) : []; if (p > 2027.4) q.push([z < 0.98 ? g.x(2027.38) : v.x0, g.y(37)], [z < 0.98 ? g.x(p) : v.x1, g.y(37)]); s6poly(q, C.star, 9); if (z > 0) s6poly([[v.x0, g.y(19)], [v.x0 + (v.x1 - v.x0) * z, g.y(19)]], C.c, 9); }); });
  return { g: g, z: z, v: v, p: p, n27: n27, dm: dm };
}
function s6chartTop(t, st) {
  const { g, z, n27, dm } = st, xx27 = g.x(2027.38), a = 1 - lin(z, 0, 0.3), c37 = s6btw('a3', 0, 0.24), mj = cue('a3', 2) - 0.25;
  if (a > 0) grp(a, () => {
    say('TAI', 100, g.y(0) - 32, 42, C.text, 'left'); rise(t, S('a3') + 0.35, () => say('UTC', g.x(1998), g.y(32) + 42, 46, C.star, 'right'));
    const x = g.x(2012); rise(t, c37 - 0.1, () => { s6span(x, g.y(0) + 10, g.y(34) - 8, C.star, io(t, c37, 0.5), 7); s6val('37', 'seconds', x - 30, 300, 118, C.star, 'right', 0.40); });
    if (t > n27 - 0.25) { const xx = g.x(2027.38); line(xx, 388, xx, g.y(37), C.d, 4, [9, 8]); circle(xx, g.y(37), 13, C.d, 5); const w = 164; s6calendar(xx - w / 2, 222, w, '20', 'May 2027', u01(t, n27 - 0.25, 0.4)); } rise(t, n27 + 0.7, () => s6say('no more jumps', xx27 - 20, 484, 204, 34, C.star, 'right'));
  });
  if (z > 0.6) grp(lin(z, 0.6, 0.4) * dm, () => {
    [['TAI', '08:30:37', 0, C.text], ['GPS', '08:30:18', 19, C.c], ['UTC', '08:30:00', 37, C.star]].forEach(([n, s, y, col]) => { const w = 400, x = 990, yy = g.y(y); glass(x - w / 2, yy - 43, w, 86, { a: 0.97, edge: hx(col, 'ee'), lw: 3 }); say(n, x - w / 2 + 24, yy + 1, 42, col, 'left', { shadow: 0 }); say(s.slice(0, 6), x + 78, yy + 1, 46, rgba(C.text, 0.8), 'right', { shadow: 0 }); say(s.slice(6), x + 80, yy + 1, 46, col, 'left', { shadow: 0 }); });
    const k = cue('a3', 1) + 0.5, y0 = g.y(37), y1 = g.y(19); glowArrow(250, y0 - 8, 250, y1 + 10, C.star, 11, io(t, k, 0.6)); rise(t, k + 0.1, () => { s6val('18', 'seconds', 290, (y0 + y1) / 2 - 22, 124, C.star, 'left', 0.38); say(T('ahead of UTC'), HE ? 290 + measure('18', F.SN(124)) + 21 + measure(T('seconds'), F.SN(47)) : 294, y0 - 36, 36, C.text, AL('left')); });
  });
  rise(t, mj, () => { const v = 61746.35 + 0.0042 * io(t, mj + 0.1, 1.3); glass(170, 212, 940, 300, { a: 0.95, edge: 'rgba(244,199,103,.85)' }); say('MJD', 640, 256, 44, C.star, 'center', { shadow: 0, ls: '0.06em' }); s6drum(v, 5, 4, 640, 358, 92, { hot: 1 }); s6say('one moment, one number', 640, 468, 800, 40, C.text, 'center', { shadow: 0 }); });
}
/* one second is seven kilometres: the port of the opening, 32 px to a kilometre */
const s6cam = { x: 470, y: 444, km: 32, hdg: 13 * D2R };
function s6sq(x, y, h, col, w, dash, fillA) { ctx.save(); ctx.translate(x, y); ctx.rotate(s6cam.hdg); if (fillA) { ctx.fillStyle = rgba(col, fillA); ctx.fillRect(-h, -h, 2 * h, 2 * h); } ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 8 * K; ctx.strokeRect(-h, -h, 2 * h, 2 * h); if (!dash) { const e = h * 0.22; ctx.lineWidth = w * 2.2; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(i * h, j * (h - e)); ctx.lineTo(i * h, j * h); ctx.lineTo(i * (h - e), j * h); ctx.stroke(); }); } ctx.restore(); }
function s6holes(list, h, al) { ctx.save(); ctx.beginPath(); ctx.rect(-50, -50, W + 100, H + 100); const c = Math.cos(s6cam.hdg), s = Math.sin(s6cam.hdg); list.forEach(([x, y]) => { [[-h, -h], [-h, h], [h, h], [h, -h]].forEach(([a, b], i) => { const px = x + a * c - b * s, py = y + a * s + b * c; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }); ctx.closePath(); }); ctx.fillStyle = 'rgba(3,7,20,' + al + ')'; ctx.fill('evenodd'); ctx.restore(); }
function s6port(t) {
  const m = s6cam, p = io(t, cue('a4', 1) - 0.75, 1.0), d = 7 * m.km * p, sx = Math.sin(m.hdg), cx = Math.cos(m.hdg), fx = m.x + d * sx, fy = m.y - d * cx, h = 3.3 * m.km, miss = lin(p, 0.7, 0.3); ctx.drawImage(IMG.port, 0, 0, W, H); s6holes([[fx, fy]], h, 0.55);
  line(m.x - 640 * sx, m.y + 640 * cx, m.x + 640 * sx, m.y - 640 * cx, hx(C.b, 'dd'), 3.5, [14, 12]); if (p > 0.02) s6sq(m.x, m.y, h, 'rgba(255,255,255,.75)', 2.5, [10, 9]); s6sq(fx, fy, h, mix(C.star, C.d, miss), 4);
  s6cross(m.x, m.y, 30, miss > 0 ? mix(C.c, C.d, miss) : C.c, 5); if (p > 0.05) { const g = h + 40, x0 = m.x + cx * g, y0 = m.y + sx * g; glowArrow(x0, y0, fx + cx * g, fy + sx * g, C.d, 8); }
}
function s6portTop(t) {
  const c = cue('a4', 0) - 0.35, p = io(t, cue('a4', 1) - 0.75, 1.0); shade(0.5, HE ? 'start' : 'end'); rise(t, c, () => { const s = s6SEC + 20; clockFace(1010, 262, 132, s + p, { wedge: p > 0 ? [s % 60, s % 60 + p] : null, sc: p > 0.5 ? C.d : C.star }); }); rise(t, c + 0.4, () => s6say('one second off', 1010, 440, 400, 40, C.text));
  rise(t, cue('a4', 1) - 0.1, () => say(T('7 km'), 1010, 536, 124, C.d));
}

/* ------------------------------------------------------------------ B · where am I: a direction that does not move, and four sets of axes */
const s6P1 = () => ({ c: [HE ? 420 : 400, 346], R: 158 });
function s6eq(t) {                                // the Earth from above its north pole: one day against the vernal equinox
  skyBack(t, { key: 9 }); const { c, R } = s6P1(), a = s6btw('b1', 1, 0.60), b = cue('b1', 3) - 0.45, u = s6ease(lin(t, a, b - a)), th0 = 47, th = t < a ? th0 - 6 * (a - t) : th0 + 361 * u, on = io(t, b + 0.15, 0.8), sp = u > 0.004;
  s6gmst(c, R, th, { len: 150, ar: io(t, cue('b1', 1) - 0.4, 0.8), arc: sp ? 0 : 0, marks: sp ? [th0] : [], sun: 253.6 });
  if (sp) { const N = 90, r0 = R * 1.16; ctx.save(); ctx.globalAlpha *= 1 - 0.75 * on; ctx.strokeStyle = C.star; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 8 * K; ctx.beginPath(); for (let i = 0; i <= N; i++) { const q = s6pt(c, r0 + 12 * u * i / N, (th0 + 361 * u * i / N) * D2R); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore(); }
  const m = (th0 + 361) * D2R - 2 * s6PI; if (on > 0) { s6wedge(c, R * 0.98, 0, m * on, C.star, 0.34); arcArrow(c[0], c[1], R * 0.72, R * 0.72, 0, -m * on, C.star, 10); }
  return { c: c, R: R, th: th, u: u, a: a, b: b };
}
function s6eqTop(t, st) {
  const { c, R, th, u, a, b } = st, x = 1030, sx = c[0] + R + 150; rise(t, cue('b1', 1) - 0.1, () => { s6star(sx + 34, c[1], 26); s6say('vernal equinox', sx + 14, c[1] + 50, 300, 38, C.star); });
  const k = s6btw('b1', 1, 0.24), o = 1 - lin(t, a - 0.1, 0.3); if (o > 0) grp(o, () => rise(t, k, () => s6say('does not move', x, 250, 420, 58, C.text)));
  rise(t, b - 0.75, () => { s6say('about', x, 146, 300, 38, C.text); s6say('a day', x, 340, 300, 42, C.text); }); rise(t, a + 0.1, () => { const f = F.SN(134), s = Math.round(361 * u) + '°'; say(s, x + measure('361°', f) / 2, 246, 134, C.star, 'right', { shadow: 24 }); });
  const e = s6pt(c, R * 1.32 + 28, th * D2R); if (t > b) rise(t, b + 0.1, () => say(T('Greenwich'), e[0] + 62 * Math.cos(th * D2R), e[1] - 4, 36, C.a), 0);
  rise(t, b + 0.25, () => head(T('sidereal time'), x, 500, fit(T('sidereal time'), 430, 118), C.star));
}
/* the four sets of axes as rows on the reading side; they stay while the picture beside them moves from the Earth to the satellite */
const s6R4 = [['inertial', 'the orbit', 'stars'], ['ECEF', 'the target', 'earth'], ['orbital', '"right"', 'orbit'], ['body', 'camera and panels', 'body']], s6k4 = () => [0, 1, 2, 3].map((i) => cue('b2', i) - 0.25);
function s6glyph(k, x, y, r) {
  if (k === 'stars') { s6star(x - r * 0.25, y + r * 0.1, r * 0.8); s6star(x + r * 0.6, y - r * 0.55, r * 0.42); }
  if (k === 'earth') globeStill('s6g', x, y, r * 0.86, { cam: [2.1, 1.2, -2.2], sun: [0.9, 0.5, -0.3], bloom: 0 });
  if (k === 'orbit') { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.42); ctx.strokeStyle = C.b; ctx.lineWidth = Math.max(2.5, r * 0.12); ctx.beginPath(); ctx.ellipse(0, 0, r * 1.05, r * 0.52, 0, 0, 7); ctx.stroke(); ctx.restore(); dot(x, y, r * 0.34, C.a); dot(x + r * 0.9, y - r * 0.55, r * 0.2, C.star); }
  if (k === 'body') saticon(x, y, r / 17, -0.4, C.text);
}
function s6rows(t) {
  const k = s6k4(), w = 408, x0 = RX(36, w), L = AL('left'), lk = s6btw('b2', 1, 0.42); s6R4.forEach(([n, s, g], i) => {
    const y = 124 + i * 119, on = u01(t, k[i], 0.45), hot = on * (i < 3 ? 1 - 0.55 * io(t, k[i + 1], 0.4) : 1); grp(0.4 * lin(t, S('b2') + 0.05, 0.4) * (1 - on), () => glass(x0, y, w, 105, { a: 0.5 }));
    slide(t, k[i], () => { glass(x0, y, w, 105, { a: 0.86, edge: hot > 0.6 ? C.star : undefined, lw: 1.5 + 2 * hot }); s6glyph(g, X(36 + 58), y + 53, 32); say(T(n), X(148), y + 32, 32, C.text, L, { shadow: 0, w: 600 }); say(T(s), X(148), y + 74, fitText(T(s), w - 126, 40), hot > 0.6 ? C.star : C.text, L, { shadow: 0 }); }, -40);
  });
  const p = io(t, lk, 0.5); if (p > 0) { const y0 = 124 + 74, y1 = 124 + 119 + 32; ctx.save(); ctx.globalAlpha *= p; const xx = X(36 + w); ctx.strokeStyle = C.star; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(xx + SX(4), y0); ctx.bezierCurveTo(xx + SX(40), y0, xx + SX(40), y1, xx + SX(4), y1); ctx.stroke(); ctx.restore(); }
}
function s6link(t) {                              // the orbit among the stars, the target on the ground, and the angle between their axes
  skyBack(t, { key: 10 }); const u = t - S('b2'), k = s6k4(), lk = s6btw('b2', 1, 0.42), c = [HE ? 420 : 868, 356], R = 146, V = Object.assign(s6gview(c[0], c[1], R, -58, 21), { bloom: 0.2 }), th = (268 + 3.0 * u) * D2R;
  const P = G3.earth(Object.assign({ sun: G3.eci(0.55, -0.72, 0.35), spin: th }, V)), O = G3.orbit(1.42, 58, 20), ph = 0.9 + 0.20 * u, s = O.at(ph), q = P(s), or = io(t, k[0] - 0.1, 1.0), ec = io(t, k[1] - 0.05, 0.7), g3 = io(t, lk, 1.1);
  s6frame(P, [0, 0, 0], s6ECI, [2.05, 1.75, 1.7], { p: io(t, S('b2') + 0.2, 0.8), w: 6, dash: 1, core: 1, size: 36, dot: 0.01 });
  if (g3 > 0) { const A = Array.from({ length: 91 }, (_, i) => { const a = th * g3 * i / 90; return G3.eci(1.2 * Math.cos(a), 1.2 * Math.sin(a), 0); }); G3.path3(P, A, C.star, 9, { back: 0.16, glow: 8 }); }
  if (ec > 0) { G3.path3(P, Array.from({ length: 31 }, (_, i) => G3.spinY(G3.ll(90 - i * 3, 0, 1.006), th)), C.a, 5, { back: 0, p: ec }); s6frame(P, [0, 0, 0], s6ECEF(th), [1.62, 1.5, 0.01], { p: [ec, ec, 0], w: 8, core: 1, size: 34, dot: 0.01, names: ['X', 'Y', ''] }); }
  G3.path3(P, O.pts, C.b, 5, { back: 0.25, glow: 8, p: or }); const e = P([2.05, 0, 0]), g = P(G3.spinY(G3.ll(32.08, 34.78, 1.01), th)); s6star(e.x + 62, e.y + 6, 20, or); if (ec > 0 && !g.hid) grp(ec, () => pulse(g.x, g.y, t, C.c, 46));
  if (or > 0.5 && !q.hid) grp(lin(or, 0.5, 0.4), () => G3.sat({ cam: [3.4, 2.4, 8], fov: 36, scale: 0.40, dx: q.x - 640, dy: q.y - 360, sun: [-0.4, 0.6, 0.6], bloom: 0.2 })); return { P: P, g: g, lk: lk, th: th, k: k, c: c, R: R };
}
function s6linkTop(t, st) {
  const { P, g, lk, k, c, R } = st; rise(t, k[1] + 0.1, () => { s6tag(T('the target'), g.x + 34, g.y - 26, 32, C.c, 'left'); }, 0); rise(t, lk + 0.5, () => { s6say('sidereal time', c[0] + 6, c[1] + R + 90, 320, 40, C.star); });
}
/* the satellite from behind, to scale over Tel Aviv: its right is the viewer's right. o: {x, y, ppr (px in one Earth radius), el, roll, sc, cone, orb, bod: how far the axes are drawn, aim} */
function s6aim(t, o) {
  const G = s6prof(o.x, o.y, o.ppr, o.el), V = G.V, T0 = G.T0, r = o.roll; skyBack(t, { key: 2 }); const P = G3.earth(Object.assign({ sky: false, bloom: 0.1, clouds: 0.6, dim: o.dim || 0.55 }, V)); if (o.sh !== 0) shade(o.sh || 0.45, 'bottom');
  const q = P(T0.S), g = P(T0.U), tr = Array.from({ length: 40 }, (_, i) => trackV(T0.U, T0.F, 1.0005, -0.07 + i * 0.012).S); G3.path3(P, tr, C.b, 4, { back: 0, dash: [12, 10] });
  const a = r * D2R, R3 = s6ORB(T0), y1 = G3.add(G3.mul(R3[1], Math.cos(a)), R3[2], Math.sin(a)), z1 = G3.add(G3.mul(R3[2], Math.cos(a)), R3[1], -Math.sin(a)), B3 = [R3[0], y1, z1], see = (d) => { const D = G3.unit(d), b = -G3.dot(T0.S, D); return G3.add(T0.S, D, b - Math.sqrt(b * b - G3.dot(T0.S, T0.S) + 1)); }, h = P(see(z1)), tg = P(s6right(T0, s6off));
  if (o.cone > 0) { const w = 0.055, E4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => P(see(G3.add(G3.add(z1, R3[0], i * w), y1, j * w)))); s6cone(q, E4, C.star, o.cone, 0.25); ctx.save(); ctx.globalAlpha *= o.cone; ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.fillStyle = rgba(C.star, 0.25); ctx.beginPath(); E4.forEach((z, i) => (i ? ctx.lineTo(z.x, z.y) : ctx.moveTo(z.x, z.y))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (o.aim > 0) glowLine(q.x, q.y, q.x + (h.x - q.x) * o.aim, q.y + (h.y - q.y) * o.aim, C.star, 5); if (o.tgt > 0) grp(o.tgt, () => { circle(tg.x, tg.y, 15, C.c, 5); [[-1, 0], [1, 0]].forEach(([i]) => line(tg.x + i * 25, tg.y, tg.x + i * 9, tg.y, C.c, 5)); }); if (o.nad !== 0) dot(g.x, g.y, 7, C.text);
  if (o.under) o.under(P, q, T0, V, z1, y1);
  const B = s6gsat(P, T0, V, V.sun, Object.assign({ q: G3.att(r, 0, 0), scale: o.sc || 0.6, bloom: 0.15 }, o.sat || {}));
  if (o.bod > 0) s6frame(P, T0.S, B3, [0.062, 0.078 * (o.ly || 1), 0.054], { p: o.bod, w: 10, names: false }).forEach((e, i) => grp(clamp(o.bod * 3 - 2), () => say('XYZ'[i], i === 0 ? e.x + 34 : i === 1 ? e.x + 6 : e.x + (o.roll < -4 ? 40 : -32), i === 0 ? e.y : i === 1 ? e.y + 36 : e.y - 14, 40, s6XYZ[i])));
  if (o.orb > 0) s6frame(P, T0.S, R3, [0.083, 0.102 * (o.ly || 1), 0.069], { p: o.orb, w: 6, dash: 1, names: false });
  if (o.ang !== 0 && -r > 0.4) { const n = (v) => { const e = P(G3.add(T0.S, v, 0.045)); return [e.x, e.y]; }, A = Array.from({ length: 21 }, (_, i) => n(G3.add(G3.mul(R3[2], Math.cos(a * i / 20)), R3[1], -Math.sin(a * i / 20)))); ctx.save(); ctx.fillStyle = rgba(C.star, 0.3); ctx.strokeStyle = C.star; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(q.x, q.y); A.forEach((v) => ctx.lineTo(...v)); ctx.closePath(); ctx.fill(); ctx.beginPath(); A.forEach((v, i) => (i ? ctx.lineTo(...v) : ctx.moveTo(...v))); ctx.stroke(); ctx.restore(); }
  const rt = P(G3.add(T0.S, R3[1], 0.102 * (o.ly || 1))); return { P: P, B: B, q: q, g: g, h: h, tg: tg, rt: rt, z: P(G3.add(T0.S, G3.unit(G3.add(R3[2], R3[1], 0.02)), 0.05)) };
}
function s6two4(t) {                              // rows three and four: the orbital frame says where right is, the body frame carries the camera and the panels
  const k = s6k4(), bd = io(t, k[3], 0.6); return Object.assign(s6aim(t, { x: HE ? 400 : 866, y: 238, ppr: 4000, el: 24, roll: 0, sc: 0.72, orb: io(t, k[2] - 0.3, 0.7), bod: bd, cone: bd, ly: 0.95, nad: 1, sh: 0.3 }), { bd: bd, k: k });
}
function s6two4Top(t, st) {
  const { q, k } = st, p = io(t, k[2], 0.6), y = q.y - 122; glowArrow(q.x + 20, y, q.x + 20 + 200 * p, y, C.star, 11, p); rise(t, k[2] + 0.05, () => say(T('right'), q.x + 120, y - 44, 56, C.star));
}

/* ------------------------------------------------------------------ B · where am I looking: attitude, how it is known and turned, the Sun */
const s6roll3 = () => s6btw('b3', 1, 0.62);
function s6att(t) {                               // the body frame turns away from the orbital frame and comes back; then the turn of the command
  const n = cue('b3', 1), rr = s6roll3(), K0 = [[n - 0.2, [0, 0, 0]], [n + 1.1, [26, -14, 36]], [n + 1.5, [26, -14, 36]], [rr - 0.15, [0, 0, 0]], [rr + 0.1, [0, 0, 0]], [rr + 1.4, [-20, 0, 0]]];
  s6air(t, 0.05 + 0.0075 * (t - S('b3'))); let q = G3.att(0, 0, 0); for (let i = 0; i < K0.length - 1; i++) if (t >= K0[i][0]) q = s6qmix(G3.att(...K0[i][1]), G3.att(...K0[i + 1][1]), io(t, K0[i][0], K0[i + 1][0] - K0[i][0]));
  const V = s6view({ cam: s6AIR.cam, fov: 40, dx: SX(226), dy: -56, scale: 0.72 }), bm = io(t, rr, 0.6); s6axes(V, null, { dash: 1, L: 2.6, w: 5, names: false });
  if (bm > 0) { const A = V.body(q, [0, 0, 1.5]), E4 = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]].map(([a, b]) => V.body(q, [a, b, 4.0])); s6cone(A, E4, C.star, bm, 0.10); }
  s6satV(V, q, { sun: s6AIR.sun }); return { V: V, q: q, n: n, rr: rr };
}
function s6attTop(t, st) {
  shade(0.42, 'start'); const { V, q, n, rr } = st, x = X(62), L = AL('left'), rl = cue('b3', 2) - 0.2, off = 1 - lin(t, rr - 0.3, 0.3); s6axes(V, q, { L: 2.3, w: 8, size: 38 });
  if (off > 0 && t > n + 0.3) grp(off, () => [0, 2].forEach((i) => s6between(V, s6AX[i], s6rot(q, s6AX[i]), 1.75, C.star, 6, 1)));
  rise(t, n - 0.15, () => head(T('attitude'), x, 190, 124, C.star, L)); rise(t, n + 0.1, () => { line(x, 288, x + SX(74), 288, C.text, 8); say(T('body frame'), x + SX(94), 289, 38, C.text, L); }); rise(t, n + 0.5, () => { line(x, 344, x + SX(74), 344, C.ink2, 5, [11, 10]); say(T('orbital frame'), x + SX(94), 345, 38, C.ink2, L); });
  if (t > rr) { s6between(V, [0, 0, 1], s6rot(q, [0, 0, 1]), 2.05, C.star, 7, 1); }
  rise(t, rr - 0.1, () => { const w = 400, x0 = RX(50, w); glass(x0, 398, w, 78, { a: 0.88 }); s6say('20° right', x0 + w / 2, 438, w - 40, 42, C.text, 'center', { shadow: 0 }); });
  rise(t, rl, () => { const w = 400, x0 = RX(50, w); [-7, 7].forEach((d) => line(x0 + w / 2 - 20, 494 + d, x0 + w / 2 + 20, 494 + d, C.text, 6)); glass(x0, 512, w, 84, { a: 0.92, edge: C.star, lw: 3 }); s6say('roll −20°', x0 + w / 2, 555, w - 36, 48, C.star, 'center', { shadow: 0 }); });
}
/* the stars and the gyroscope say where it faces; the wheel turns it; the wheel fills up and is emptied by the magnetic field */
function s6turn(t) {
  skyBack(t, { key: 4 }); const w0 = cue('b4', 1) - 0.15, d0 = cue('b4', 2) - 0.25, v = Math.max(0, t - w0), x = io(t, w0 - 0.45, 0.6), n = v < 0.8 ? v * v / 1.6 : v - 0.4, back = Math.max(0, t - d0), yaw = 24 - 13 * n + (back > 0 ? 9 * back : 0), q = G3.att(0, 0, yaw), u = t < d0 ? clamp(0.08 + 0.92 * s6ease(lin(t, w0, d0 - w0 - 0.1))) : mixN(1, 0.12, io(t, d0 + 0.1, 0.95));
  const V = s6view({ cam: [1.3, 5.7, -4.6], fov: 38, dx: SX(226), dy: 0, scale: 0.80 }), mg = io(t, d0, 0.5);
  if (mg > 0) grp(mg, () => { for (let i = -2; i <= 2; i++) { ctx.save(); ctx.strokeStyle = s6PUR; ctx.lineWidth = 5; ctx.shadowColor = s6PUR; ctx.shadowBlur = 12 * K; ctx.beginPath(); for (let j = 0; j <= 30; j++) { const xx = X(520 + j * 25), yy = 330 + i * 92 - 60 * Math.sin(j / 30 * s6PI) + 30; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); } });
  s6top(V, q, 5 * n * 2, x); if (mg > 0) grp(mg, () => s6coil(V, q, mg, t)); return { V: V, q: q, w0: w0, d0: d0, u: u, n: n, yaw: yaw, x: x, mg: mg };
}
function s6turnTop(t, st) {
  const { V, q, w0, d0, u, x, mg } = st, c = cue('b4', 0) - 0.15, gy = s6btw('b4', 0, 0.30), a = 1 - lin(t, w0 - 0.4, 0.3), cx = X(262), cy = 322, L = AL('left'); shade(0.35, 'start');
  if (a > 0) grp(a, () => {
    const p = io(t, c, 0.7); [1, -1].forEach((s, i) => { const k = s6trk(s), A = V.body(q, k.at), e = [[1176, 150], [716, 156]][i], ex = HE ? e[0] - 452 : e[0]; glowLine(A.x, A.y, ex, e[1], C.a, 4, p, [13, 9]); s6star(ex, e[1], 26, lin(p, 0.6, 0.4)); }); rise(t, c + 0.2, () => s6say('star tracker', X(1118), 540, 270, 44, C.a));
    const o = u01(t, gy, 0.6); if (o > 0) grp(clamp(o * 1.5), () => { const r = 148; line(V.c.x, V.c.y, cx + SX(r), cy, rgba(C.star, 0.75), 3); ctx.save(); ctx.translate(cx, cy); ctx.scale(0.7 + 0.3 * o, 0.7 + 0.3 * o); ctx.translate(-cx, -cy); const g = ctx.createRadialGradient(cx, cy, 20, cx, cy, r); g.addColorStop(0, '#1b2750'); g.addColorStop(1, '#060c1e'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); circle(cx, cy, r, C.star, 4.5); s6gyroDraw(cx, cy, 0.48, 20 + 14 * Math.sin((t - gy) * 1.3), 15 * (t - S('b4'))); ctx.restore(); }); rise(t, gy + 0.1, () => s6say('gyroscope', cx, 560, 400, 44, C.star));
  });
  if (x > 0.5) grp(lin(x, 0.5, 0.5), () => { const s = mg > 0.5 ? -1 : 1; s6ring(V, [0, 0, 1], [0, 0, 0.12], 0.63, [0.2, -1, 0], -1.9, 1.9, C.star, 9, { p: io(t, w0, 0.5) }); if (mg < 0.5) [[0, -1], [0, 1]].forEach(([i, j]) => s6ring(V, [0, 0, 1], [0, 0, 0], 1.95, [i, j, 0], 0.55 * s, -0.75 * s, C.a, 11, { p: io(t, w0 + 0.35, 0.6) })); else [[1, 0], [-1, 0]].forEach(([i, j]) => s6ring(V, [0, 0, 1], [0, 0, 0], 1.0, [i, j, 0], 0.62, -0.62, s6PUR, 9, { p: mg })); });
  rise(t, w0 + 0.05, () => { s6gauge(cx, 322, 146, u, { label: T('wheel speed'), size: 32 }); }); const m = 1 - lin(t, d0 - 0.25, 0.2); if (m > 0) grp(m, () => rise(t, s6btw('b4', 1, 0.42), () => { const w = say(T('no fuel'), cx + SX(20), 556, 50, C.c); checkMark(cx + SX(20 - w / 2 - 36), 556, 2.4, C.c); })); rise(t, d0, () => s6say('dump the momentum', cx, 556, 440, 44, '#c9b3ff'));
}
/* the three angles of the Sun, in the strips of topic 5: each opens at its own word, and at the end one chip holds them together */
const s6A3 = { b: 28, g: 40, s: G3.unit([0.72, 0.22, -0.66]), k: () => [0, 1, 2].map((i) => cue('b5', i) - 0.4) };
const s6strip = [
  (t, cx, w, sc, p, st) => {                       // beta: the orbit almost edge-on, the sunlight and the shadow
    skyBack(t, { key: 3 }); const g = s6vspace(cx - 70 * sc, 330, 122 * sc, s6A3.b, { r: 1.5 }), O = [g.cx, g.cy]; s6vglobe(g); s6vshadow(g, 3.4, 0.75); s6vring(g, { w: 5 * sc + 1.5, fill: 0.22, dark: 1 }); const u = 1.2 * t, S = g.P(g.at(u)), dk = s6vdark(u, g.b, g.r); if (!S.hid) { ctx.save(); ctx.shadowColor = dk ? C.e : C.star; ctx.shadowBlur = 18 * K; dot(S.x, S.y, 7 + 5 * sc, dk ? C.e : C.text); ctx.restore(); }
    const sx = Math.min(cx + w / 2 - 34, g.cx + 440 * sc), e = g.P(G3.mul(g.p, 2.75)), e2 = g.P(G3.mul(g.p, 1.5)); line(e2.x, e2.y, e.x, e.y, C.b, 4.5, [12, 9]); s6vfan(g.P, [0, 0, 0], g.p, g.s, 2.35, C.e, { p: p, w: 5 + 3 * sc }); glowArrow(sx, g.cy, g.cx + g.R + 4, g.cy, s6vSUN, 4 + 3 * sc); sunGlow(sx, g.cy, 22 * sc + 4, 1); const m = s6pt(O, 2.35 * g.R + 34 * sc + 14, -s6A3.b / 2 * D2R); if (p > 0.6) grp(lin(p, 0.6, 0.3), () => s6vlet('b', m[0], m[1], 40 + 34 * sc));
  },
  (t, cx, w, sc, p, st) => {                       // alpha: the panels' normal and the Sun
    skyBack(t, { key: 6 }); const c = s6A3.k()[1], q = G3.att(0, 24 * Math.sin((t - c) * 0.7), 0), V = s6vview({ cam: [3.8, 1.9, 7.2], fov: 34, scale: 0.92 * sc, dx: cx - 640 - 62 * sc, dy: -10, sun: s6vw(s6A3.s) }); s6vsat(V, q, { shine: 0.25 });
    const m = s6valpha(V, q, s6A3.s, { p: p, px: 1, ps: 1, L: 2.5, LS: 2.75, r: 1.75, lr: 2.2, sw: 4 + 3.5 * sc, X: 26 + 16 * sc }), o = V.orb(G3.mul(s6A3.s, 3.05)); sunGlow(o.x, o.y, 18 * sc + 4, 1); if (p > 0.6) grp(lin(p, 0.6, 0.3), () => s6vlet('a', m.m.x, m.m.y, 40 + 34 * sc)); st.al = m.a;
  },
  (t, cx, w, sc, p, st) => {                       // gamma: the target, the vertical and the Sun
    const P = s6vlens(cx - 30 * sc, 330 + 160 * sc, 24 * sc, { xv: cx + 60 * sc }); s6vday(P, s6A3.g); s6vgamma(P, s6A3.g, 200 * sc, { p: p, L: 330 * sc, V: 350 * sc, sr: 18 * sc + 5, off: 24 + 16 * sc, z: 40 + 34 * sc, tr: 12 + 8 * sc });
  }
];
function s6card3(t) {
  const k = s6A3.k(), end = cue('b5', 3) - 0.6, act = k.map((q, i) => io(t, q, 0.6) * (1 - io(t, i < 2 ? k[i + 1] : end, 0.6))), on = act[0] + act[1] + act[2], wt = act.map((a) => 1 + 1.3 * a), sum = wt[0] + wt[1] + wt[2], st = []; let x = 0;
  s6strip.forEach((f, i) => { const w = W * wt[i] / sum, x0 = RX(x, w), s = { x0: x0, w: w, cx: x0 + w / 2, a: act[i] }; x += w; st.push(s); ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, w, H); ctx.clip(); f(t, s.cx, w, Math.pow(w / 787, 0.7), io(t, k[i] + 0.1, 0.9), s); const d = clamp(on) * (1 - act[i]); if (d > 0.01) { ctx.fillStyle = 'rgba(3,6,18,' + (0.5 * d).toFixed(3) + ')'; ctx.fillRect(x0, 0, w, H); } ctx.restore(); });
  const g = ctx.createLinearGradient(0, 400, 0, H); g.addColorStop(0, 'rgba(3,6,18,0)'); g.addColorStop(0.4, 'rgba(3,6,18,.78)'); g.addColorStop(1, 'rgba(3,6,18,.92)'); ctx.fillStyle = g; ctx.fillRect(0, 400, W, H - 400); st.slice(1).forEach((s) => { const e = HE ? s.x0 + s.w : s.x0; line(e, 0, e, H, 'rgba(190,215,255,.55)', 2.5); }); return { st: st, k: k };
}
function s6card3Top(t, { st, k }) {
  const nm = ['in shadow?', 'how much power?', 'is the target lit?'], cp = cue('b5', 3) - 0.35;
  st.forEach((s, i) => rise(t, k[i] + 0.1, () => { const z = Math.min(46, fitText(T(nm[i]), s.w - 40, 46)); say(T(nm[i]), s.cx, 520, z, s6vC['bag'[i]]); }));
  const p = io(t, cp - 0.1, 0.45); if (p > 0) st.forEach((s) => glowLine(s.cx, 550, mixN(s.cx, 640, 0.0), 550 + 14 * p, C.star, 5, p)); 
  rise(t, cp, () => { glass(190, 556, 900, 62, { a: 0.95, edge: C.star, lw: 3.5, r: 20 }); s6say('the attitude mode: a compromise', 640, 588, 820, 42, C.star, 'center', { shadow: 0 }); });
}

/* ------------------------------------------------------------------ C · the command file: the panel on the reading side fills line by line */
const s6P0 = () => (HE ? 40 : 496), s6PM = () => s6P0() + 372;                       // the start and the middle of the picture beside the panel; pictures are not mirrored
const s6FB = [[100, 312], [318, 404], [410, 496], [502, 592]], s6FC = [C.star, C.c, C.b, '#ffe9bd'], s6FN = ['Time', 'Axes', 'Rotation', 'Sun'];
const s6ft = () => [cue('c1', 0) - 0.15, cue('c3', 0) - 0.9, cue('c4', 0) - 0.4, S('c5') - 0.05, S('T3')];      // when each block of the file is the one being written
function s6icon(i, x, y, r, col) {
  if (i === 0) { circle(x, y, r, col, 4); line(x, y, x, y - r * 0.62, col, 4); line(x, y, x + r * 0.45, y + r * 0.2, col, 4); }
  if (i === 1) { const o = [x - r * 0.45, y + r * 0.5]; [[0, -1.45, C.a], [1.4, 0.18, C.b], [0.72, -0.78, C.c]].forEach(([a, b, c]) => glowArrow(o[0], o[1], o[0] + a * r, o[1] + b * r, c, 3.6)); }
  if (i === 2) { saticon(x, y, r / 19, 20 * D2R, C.text); arcArrow(x, y, r * 1.12, r * 1.12, -1.0, 0.7, col, 4); }
  if (i === 3) s6sunIcon(x, y, r * 0.95, 1);
}
function s6file(t) {
  const x0 = RX(36, 436), f = s6ft(), p = io(t, f[0], 0.6), y = mixN(150, 28, p), h = mixN(241, 572, p), L = AL('left'), tx = X(122), o = { shadow: 0 }, hot = '#ffe9b8', first = [cue('c1', 1) - 0.15, s6btw('c3', 0, 0.80), cue('c4', 0) + 0.5, cue('c5', 0) + 0.5];
  if (p < 1) grp(lin(t, S('T2') + 0.15, 0.35) * (1 - lin(p, 0, 0.5)), () => cmdCard(36, 150, 436, [1, 1, 1], [0, 0, 0], { s: 0.9 })); if (p <= 0) return; let cur = 0; for (let i = 1; i < 4; i++) if (t > f[i]) cur = i;
  grp(p, () => glass(x0, y, 436, h, { a: 0.93, edge: 'rgba(244,199,103,.8)', lw: 2 })); if (p < 0.6) return;
  grp(lin(p, 0.6, 0.4), () => {
    say(T('THE COMMAND FILE'), X(62), 62, 28, C.star, L, { w: 700, ls: HE ? '0' : '0.12em', shadow: 0 }); line(x0 + 26, 90, x0 + 410, 90, 'rgba(244,199,103,.4)', 1.5);
    s6FB.forEach(([a, b], i) => { const u = (t > f[i] ? io(t, f[i], 0.35) : 0) * (1 - io(t, f[i + 1], 0.35)), done = t > f[i]; if (u > 0) { ctx.save(); ctx.globalAlpha *= u; rrect(x0 + 12, a, 412, b - a, 14); ctx.fillStyle = 'rgba(244,199,103,.09)'; ctx.fill(); ctx.strokeStyle = 'rgba(244,199,103,.75)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
      const iy = i === 0 ? 130 : i === 1 ? 344 : (a + b) / 2, nq = 1 - lin(t, first[i] - 0.12, 0.2); grp(done ? 1 : 0.45, () => s6icon(i, X(78), iy, 19, s6FC[i])); if (nq > 0) grp(nq, () => say(T(s6FN[i]), tx, i === 1 ? 361 : iy, 32, done ? C.text : rgba(C.ink2, 0.75), L, { shadow: 0, w: 600 })); });
  });
  const it = (at, s, yy, size, col) => { const u = u01(t, at, 0.4); if (u > 0) grp(clamp(u * 1.4), () => { const z = fitText(T(s), 334, size); say(T(s), tx + SX(-(1 - u) * 26), yy, z, mix(hot, col, clamp((t - at - 0.9) / 0.5)), L, o); }); };
  it(cue('c1', 1) - 0.15, 'Tuesday, 7 December 2027', 130, 30, C.text); it(cue('c1', 2) - 0.15, '08:30:00 UTC', 174, 46, C.star); it(cue('c2', 0) + 0.7, 'GPS 08:30:18', 219, 38, C.c); it(s6btw('c2', 1, 0.62), 'week 2,500 · 203,418 s', 257, 30, C.text); it(s6btw('c2', 1, 0.86), 'MJD 61,746.3542', 291, 28, C.ink2);
  it(s6btw('c3', 0, 0.80), '203.4°', 344, 40, C.star); const ax = [cue('c3', 1) - 0.1, cue('c3', 1) + 0.9, cue('c3', 2) - 0.1], nm = ['ECEF', 'inertial', 'orbital'], az = 28, ag = 38; let q = 62; nm.forEach((n, i) => { const w = measure(T(n), F.SN(az)); if (t > ax[i]) { const u = u01(t, ax[i], 0.35); grp(clamp(u * 1.4), () => { if (i) glowArrow(X(q - ag + 6), 384, X(q - 6), 384, C.star, 4); say(T(n), X(q), 384, az, i === 2 ? C.star : C.text, L, o); }); } q += w + ag; });
  it(cue('c4', 0) + 0.5, 'roll −20° about X', 436, 34, C.star); it(cue('c4', 1) + 0.4, '183 km right of the track', 475, 30, C.text);
  const g = cue('c5', 0) + 0.5; if (t > g) { const u = u01(t, g, 0.4); grp(clamp(u * 1.4), () => { text('γ', tx + SX(12), 526, C.c, s6vgk(40)); say('57°', tx + SX(36), 528, 36, C.star, L, o); }); const w57 = measure('57°', F.SN(36)); const s1 = cue('c5', 1) + 0.6; if (t > s1) { const v = u01(t, s1, 0.4), sx = 122 + 36 + w57 + 20; grp(clamp(v * 1.4), () => say(T('shadow 15 m'), X(sx), 528, fitText(T('shadow 15 m'), 456 - sx, 30), C.text, L, o)); } } it(cue('c6', 1) + 0.1, 'shot on batteries', 568, 32, C.c);
}
/* c1: the clock of Israel and the clock of Greenwich, over the true Earth of that moment */
function s6local(t) {
  const M = s6PM(), u = t - S('T2'), P = G3.earth({ cam: G3.ll(21, 20 - 0.4 * u, 3.5), fov: s6fov(3.5, 236), sun: G3.ll(...s6SUN), sky: 'still', skyKey: 1, dx: M - 640, dy: 6, clouds: 0.75 }), c1 = cue('c1', 1) - 0.1, c2 = cue('c1', 2) - 0.35;
  const mer = (lon) => { const q = []; for (let L = -72; L <= 72; L += 4) q.push(G3.ll(L, lon, 1.004)); return q; }, zone = (lon, col, al) => { if (al <= 0) return; const q = mer(lon - 7.5).concat(mer(lon + 7.5).reverse()).map(P); ctx.save(); ctx.fillStyle = rgba(col, al); ctx.beginPath(); q.forEach((v, i) => (i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y))); ctx.closePath(); ctx.fill(); ctx.restore(); };
  const a = io(t, c1, 0.6), b = io(t, c2 + 0.55, 0.5); zone(30, C.b, 0.42 * a); zone(0, C.star, 0.34 * b); if (a > 0) G3.path3(P, mer(30), C.b, 5, { p: a, back: 0 }); if (b > 0) G3.path3(P, mer(0), C.star, 6, { p: b, back: 0, glow: 8 });
  const i = P(G3.ll(31.6, 34.9, 1.004)), g = P(G3.ll(51.5, 0, 1.004)); if (a > 0) grp(a, () => pulse(i.x, i.y, t, C.c, 34)); if (b > 0) grp(b, () => { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 14 * K; dot(g.x, g.y, 8, C.star); ctx.restore(); });
  const h = io(t, c2, 0.7); if (h > 0) { const pt = []; for (let n = 0; n <= 20; n++) { const f = n / 20; pt.push(P(G3.ll(4 + 9 * Math.sin(s6PI * f), 30 * (1 - f), 1.012))); } const n = Math.max(3, Math.round(20 * h)), e = pt[n], d = pt[n - 3], L = Math.hypot(e.x - d.x, e.y - d.y) || 1; s6poly(pt.slice(0, n - 1).map((v) => [v.x, v.y]), C.text, 8); glowArrow(e.x - (e.x - d.x) / L * 46, e.y - (e.y - d.y) / L * 46, e.x, e.y, C.text, 8); } return { i: i, g: g, c1: c1, c2: c2, m: P(G3.ll(-4, 15, 1.01)) };
}
function s6localTop(t, st) {
  const { i, g, c1, c2, m } = st, M = s6PM(), xi = M + 276, xg = M - 276, y = 128; rise(t, c1 + 0.1, () => { line(xi - 40, y + 66, i.x + 8, i.y - 8, rgba(C.b, 0.9), 3.5); clockFace(xi, y, 88, s6SEC + (t - c1), { col: C.b }); say(T('Israel'), xi, y + 122, 36, C.b); say('10:30', xi, y + 172, 54, C.text); });
  rise(t, c2 + 0.55, () => { line(xg + 40, y + 66, g.x - 8, g.y - 8, rgba(C.star, 0.9), 3.5); clockFace(xg, y, 88, s6UTC + (t - c1), {}); say('UTC', xg, y + 122, 38, C.star); say('08:30', xg, y + 172, 54, C.star); }); rise(t, c2 + 0.15, () => s6tag(T('−2 hours'), m.x, m.y, 34, C.text, 'center'));
}
/* c2: the clock of the navigation satellites; the week that starts on Sunday; 18 seconds forgotten */
function s6gps(t) {
  const M = s6PM(), u = t - S('c2'), P = G3.earth({ cam: [2.2, 6.2, 16.5], fov: 56, spin: 0.2 + 0.10 * u, sun: [0.8, 0.45, 0.6], sky: 'still', skyKey: 5, dx: M - 640, dy: 180 - 360, bloom: 0.15 }), f = t % 1, S4 = [];
  for (let k = 0; k < 6; k++) { const O = G3.orbit(4.17, 55, k * 60, 120); G3.path3(P, O.pts, rgba(C.b, 0.55), 2.5, { back: 0.18 }); for (let j = 0; j < 4; j++) S4.push([P(O.at(j * Math.PI / 2 + k * 0.52 + 0.09 * u)), k]); }
  S4.sort((a, b) => b[0].d - a[0].d).forEach(([q, k]) => { if (q.hid) return; if (f < 0.6) circle(q.x, q.y, 9 + 20 * f / 0.6, rgba(C.c, 0.9 * (1 - f / 0.6)), 3); s6glow(q.x, q.y, 22, C.c, 0.55); saticon(q.x, q.y, 0.62, 0.5 + k * 0.4, C.text); });
}
function s6gpsTop(t) {
  const M = s6PM(), P0 = s6P0(), c = cue('c2', 0) - 0.15, w = cue('c2', 1) - 0.25, a = 1 - lin(t, w, 0.3);
  if (a > 0) grp(a, () => rise(t, c, () => { const f = F.SN(104), wa = measure('08:30:', f), wb = measure('18', f), z = M - (wa + wb) / 2; say('GPS', M, 420, 46, C.c); say('08:30:', z, 506, 104, C.text, 'left'); say('18', z + wa, 506, 104, C.c, 'left'); }));
  rise(t, w + 0.1, () => {
    const x0 = P0 + 12, x1 = P0 + 732, y = 496, h = 58, v = 2 + (8.5 * 3600 + 18) / 86400, u = s6ease(lin(t, s6btw('c2', 1, 0.24), Math.max(1.2, (cue('c2', 2) - cue('c2', 1)) * 0.36))), D = s6sky(x0, x1, y, h, 0, 7), n = Math.round(203418 * u), x = D(v * u);
    ['Sun ', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].forEach((d, i) => say(T(d), D(i + 0.5), y + h + 24, 28, i === 2 && u > 0.98 ? C.star : C.text, 'center', { w: 600 })); if (u > 0) { ctx.save(); ctx.fillStyle = rgba(C.star, 0.34); ctx.fillRect(x0 + 2, y, x - x0 - 2, h); ctx.restore(); line(x, y - 22, x, y + h + 6, C.star, 6); dot(x, y - 24, 10, C.star); }
    say(T('week') + ' 2,500', M, 376, 44, C.text); if (u > 0) { const s = n.toLocaleString('en-US'), f = F.SN(84), full = measure('203,418', f), lb = T('seconds'), wl = measure(lb, F.SN(38)), z = M - (full + 18 + wl) / 2; if (HE) { say(s, z + wl + 18 + full, 436, 84, C.star, 'right'); say(lb, z + wl, 450, 38, C.star, 'right'); } else { say(s, z + full, 436, 84, C.star, 'right'); say(lb, z + full + 18, 450, 38, C.star, 'left'); } }
  });
}
function s6miss(t) {
  const P0 = s6P0(), c = cue('c2', 2) - 0.05, f = clamp((t - c - 0.35) / 1.5), a = P0 + 130, b = P0 + 614, x = mixN(a, b, f); chase({ lat: 38, lon: 8, hdg: 80, r: 1.2, u: 0.0075 * (t - c), cam: [3.2, 3.2, 5.6], fov: 40, sun: [0.5, 0.62, 0.45], sat: false }); shade(0.52, 'all');
  G3.sat({ cam: [3.5, 2, 7.5], fov: 34, scale: 0.40, dx: x - 640, dy: 92 - 360, sun: [0.4, 0.8, 0.6], bloom: 0.2 }); return { f: f, x: x, c: c, a: a, b: b, M: P0 + 372 };
}
function s6missTop(t, st) {
  const { f, x, c, a, b, M } = st, y = 206, shot = c + 0.3, n = Math.round(18 * f), w = 236, h = 178;
  line(a, y, b, y, rgba(C.b, 0.85), 4, [12, 10]); for (let i = 0; i <= 18; i++) { const xx = a + (b - a) * i / 18, on = f * 18 >= i && t > shot; line(xx, y - (on ? 15 : 8), xx, y + (on ? 15 : 8), on ? C.d : rgba(C.text, 0.6), on ? 6 : 3); } if (f > 0) glowLine(a, y, x, y, C.d, 8);
  const fl = t - shot; if (fl > 0 && fl < 0.5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; s6glow(a, 116, 170, '#ffffff', 0.9 * (1 - fl / 0.5)); ctx.restore(); }
  const cardAt = (cx, sx, sy, col, s, al, br) => { if (al <= 0) return; grp(al, () => { clipCard(cx - w / 2, 246, w, h, () => { ctx.filter = br; ctx.drawImage(IMG.port, sx, sy, 480, 386, cx - w / 2, 246, w, h); ctx.filter = 'none'; }, { edge: col, lw: 4, r: 16 }); line(cx, y + 16, cx, 244, col, 3); s6cross(cx, 246 + h / 2, 20, col, 5); s6say(s, cx, 246 + h + 36, w + 10, 38, col); }); };
  cardAt(b, 700, 560, C.c, 'the target', u01(t, c - 0.35, 0.5), 'none'); cardAt(a, 1130, 740, C.d, 'the picture', u01(t, shot + 0.05, 0.35), 'brightness(1.6)');
  if (t > shot) rise(t, shot + 0.1, () => { say(String(n), M, 304, 96, C.star); say(T('seconds'), M, 372, 40, C.star); }); rise(t, c + 1.0, () => s6val(String(Math.round(127 * f)), 'km', M, 556, 112, C.d, 'center', 0.44));
}
/* c3: how far Greenwich has turned from the vernal equinox, and the same turn for the target */
function s6turn3(t) {
  const c = [s6P0() + 318, 336], R = 150, a = cue('c3', 0) - 0.3, b = s6btw('c3', 0, 0.80), th = 203.4 * s6ease(lin(t, a, b - a)); skyBack(t, { key: 9 }); s6gmst(c, R, th, { len: 118, ar: 1 }); s6star(c[0] + R + 146, c[1], 24);
  const k = cue('c3', 1) - 0.1, u = io(t, k + 0.35, 0.85), g = 34.78; if (t > k) grp(lin(t, k, 0.3), () => { const at = (g + 203.4 * u) * D2R; s6ray(c, 0, R * 1.30, g * D2R, rgba(C.c, 0.75), 4, [10, 8]); s6arc(c, R * 1.38, g * D2R, at, C.c, 8); s6ray(c, 0, R * 1.42, at, C.c, 7); const q = s6pt(c, R * 1.42, at); s6glow(q[0], q[1], 34, C.c, 0.6); dot(q[0], q[1], 9, C.c); }); return { c: c, R: R, th: th, a: a, b: b, k: k, u: u, g: g };
}
function s6turn3Top(t, st) {
  const { c, R, th, a, b, k, u, g } = st, P0 = s6P0(); rise(t, a - 0.1, () => { say((th < 0.05 ? 0 : th).toFixed(1) + '°', P0 + 720, 92, 116, C.star, 'right', { shadow: 24 }); });
  const up = 1 - lin(t, k, 0.3); rise(t, a, () => { const v = s6pt(c, R * 1.32 + 54, th * D2R); say(T('Greenwich'), Math.max(P0 + 96, v[0] + (th < 60 ? 20 : 0)), v[1] - 26 * Math.cos(Math.min(th, 180) * D2R), 36, C.a); }); if (up > 0) grp(up, () => s6say('sidereal time', P0 + 604, 190, 280, 42, C.star));
  if (t > k) { const q = s6pt(c, R * 1.42 + 24, g * D2R); rise(t, k + 0.05, () => say('ECEF', q[0] + 48, q[1] - 14, 44, C.c)); if (u > 0.7) { const z = s6pt(c, R * 1.42 + 20, (g + 203.4) * D2R); rise(t, k + 1.0, () => say(T('inertial'), z[0] - 4, z[1] + 24, 44, C.c, 'center')); } }
}
/* c3 (end) and c4: from behind the satellite. "Right" is an axis of the orbital frame; the roll about X takes the camera 183 km off the track */
const s6aimX = () => (HE ? 356 : 812);
function s6orb3(t) { const k = s6btw('c3', 1, 0.62); return Object.assign(s6aim(t, { x: s6aimX(), y: 196, ppr: 4700, el: 20, roll: 0, sc: 0.62, orb: io(t, k + 0.1, 0.7), bod: 0, sh: 0.2, ly: 1.15 }), { k: k }); }
function s6orb3Top(t, st) { const { q } = st, c = cue('c3', 2) - 0.1; rise(t, st.k + 0.3, () => s6say('orbital frame', q.x + 208, 470, 380, 40, C.text)); const p = io(t, c, 0.5); glowArrow(q.x + 20, 96, q.x + 20 + 220 * p, 96, C.star, 12, p); rise(t, c + 0.1, () => say(T('right'), q.x + 130, 48, 60, C.star)); }
function s6roll(t) {
  const c = cue('c4', 0) - 0.05, r = -20 * io(t, c, 1.5), st = s6aim(t, { x: s6aimX(), y: 196, ppr: 4700, el: 20, roll: r, sc: 0.62, orb: 1, bod: io(t, S('c4') - 0.1, 0.4), cone: io(t, c + 0.6, 0.7), aim: 1, sh: 0.2, ly: 1.15 }); return Object.assign(st, { c: c, r: r });
}
function s6rollTop(t, st) {
  const { q, g, h, c } = st, k = cue('c4', 1) - 0.15, s = cue('c4', 2) - 0.2, w = cue('c4', 3) - 0.2; rise(t, c + 0.4, () => s6tag(HE ? ltr('20°') : '20°', q.x - 56, q.y + 196, 38, C.star, 'center'));
  const p = io(t, k, 0.7); if (p > 0) { glowArrow(g.x, g.y + 34, g.x + (h.x - g.x) * p, g.y + 34, C.star, 8, p); rise(t, k + 0.2, () => { s6val('183', 'km', h.x + 44, h.y - 52, 96, C.star, 'left', 0.46); s6say('right of the track', h.x + 44 + 110, h.y + 16, 250, 32, C.text); }); }
  const a = io(t, s, 0.6); if (a > 0) { [[-268, 70], [-128, 40]].forEach(([dx, y], i) => { const e = [q.x + dx, y]; glowLine(q.x - 6 + 12 * i, q.y - 34, e[0], e[1], C.a, 4, a, [12, 9]); s6star(e[0], e[1], 22, lin(a, 0.6, 0.4)); }); rise(t, s + 0.15, () => s6say('star tracker', q.x - 226, 146, 230, 36, C.a)); }
  rise(t, w, () => { const x = q.x + 306, y = 296, r = 84; line(q.x + 26, q.y + 10, x - r * 0.88, y - 34, rgba(C.star, 0.8), 3.5); ctx.save(); const gr = ctx.createRadialGradient(x, y, 10, x, y, r); gr.addColorStop(0, '#1b2750'); gr.addColorStop(1, '#060c1e'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); circle(x, y, r, C.star, 4.5); const V = s6view({ cam: [3.6, 2.2, 5.2], fov: 30, dx: x - 640, dy: y - 360, scale: 0.30 }); s6disc(V, [0, 0, 0], [1, 0, 0], 1.02, 0.16, 7 * (t - w), { glow: C.star }); s6ring(V, [1, 0, 0], [0.1, 0, 0], 1.28, [0, 0, 1], 0.4, 2.7, C.a, 6, { p: 1 }); s6say('the wheels', x, y + r + 28, 260, 36, C.star); });
}
/* c5: the Sun at the target, in the daylight picture of topic 5, at the angle of the shot and to scale */
function s6site(t) {
  const n = cue('c5', 2) - 0.1, g = 57.0 - 2.3 * io(t, n + 0.1, 1.0), sc = 20, gy = 480, P = s6vlens(s6P0() + 520, gy, sc, { xv: s6PM() }); s6vday(P, g); s6vgamma(P, g, 112, { p: io(t, cue('c5', 0) - 0.35, 0.7), pv: io(t, S('c5') + 0.1, 0.5), ps: io(t, S('c5'), 0.5), L: 222, V: 244, sr: 24, tr: 17, z: 54, off: 34 }); return { P: P, g: g, n: n, sc: sc };
}
function s6siteTop(t, st) {
  const { P, g, n, sc } = st, P0 = s6P0(), k = cue('c5', 0) - 0.1, b = cue('c5', 1) - 0.25, up = t > n ? g : 57; rise(t, k, () => { const f = F.SN(112), s = (t > n ? up.toFixed(1) : '57') + '°'; say(s, P0 + 720, 92, 112, C.c, 'right', { shadow: 26 }); const w = measure(s, f); say('=', P0 + 720 - w - 24, 96, 76, C.text, 'right'); text('γ', P0 + 720 - w - 24 - measure('=', F.SN(76)) - 48, 84, C.c, s6vgk(118)); }); rise(t, n, () => { const w = measure('54.7°', F.SN(112)); say(T('noon'), P0 + 720 - w - 160, 98, 46, '#ffe9bd', 'right'); }); rise(t, s6btw('c5', 0, 0.5), () => { const q = P(0, 0, 0), wl = say(T('lit'), q[0] + 26, q[1] + 58, 44, C.c); checkMark(q[0] + 26 + wl / 2 + 34, q[1] + 58, 2.2, C.c); });
  const e = 10 * Math.tan(g * D2R), xa = P(s6vB.x1 - s6vB.w - e, 0, s6vB.d / -2), xb = P(s6vB.x1 - s6vB.w, 0, s6vB.d / -2), top = P(s6vB.x1 - s6vB.w, 10, s6vB.d / -2); rise(t, b, () => { const x = xb[0] - 22; s6span(x, top[1], xb[1], C.text, 1, 5); say(T('10 m'), x - 18, (top[1] + xb[1]) / 2, 44, C.text, 'right'); });
  rise(t, b + 0.7, () => { const y = xa[1] + 34; line(xa[0], y - 14, xa[0], y + 14, C.d, 6); line(xb[0], y - 14, xb[0], y + 14, C.d, 6); line(xa[0], y, xa[0] + (xb[0] - xa[0]) * io(t, b + 0.7, 0.6), y, C.d, 6); say(T(t > n + 0.8 ? '14 m' : '15 m'), (xa[0] + xb[0]) / 2, y + 38, 54, C.d); });
}
/* c6: the shot. The camera decides where the satellite faces, the batteries carry it, and on both sides of the shot the panels get the Sun */
function s6shot(t) {
  const k = cue('c6', 0) - 0.55, sun = [0.5, 0.62, 0.45], u = io(t, k, 1.1), q0 = s6basisQ([sun[0], sun[2], -sun[1]]), q = s6qmix(q0, G3.att(-20, 0, 0), u), w = s6fly(t, { lat: 27.5, lon: 34, hdg: 347, u: 0.006 * (t - S('c6')), cam: [3.2, 3.3, 5.6], sun: sun, sat: { q: q, dx: s6PM() - 640 + 6, dy: -128, scale: 0.80 } }); s6beam(w.B, 1.5, 2.6, 0.3, 1.0, 1.25 * io(t, k + 0.8, 0.5)); const L = w.B([0, 0, 1.5]); s6flash(L.x, L.y, 200, t, cue('c6', 0) + 0.75); return { u: u, k: k };
}
function s6basisQ(s) { const x = G3.unit(s), z = G3.unit(G3.add([0, 0, 1], x, -x[2])), y = G3.cross(z, x); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(...x), new THREE.Vector3(...y), new THREE.Vector3(...z))); }      // the panels' normal X straight at the Sun, the rest towards the Earth
function s6shotTop(t) {
  const P0 = s6P0(), c = cue('c6', 0) - 0.35, b = cue('c6', 1) - 0.2, a = cue('c6', 2) - 0.2, y = 478, h = 122, ws = [236, 240, 236], xs = [P0 + 8, P0 + 252, P0 + 500], onM = u01(t, c, 0.4), onS = u01(t, a, 0.4); shade(0.35, 'bottom');
  xs.forEach((x, i) => { const m = i === 1, on = m ? onM : onS; grp(m ? 0.35 + 0.65 * onM : 0.35 + 0.65 * onS, () => { glass(x, y, ws[i], h, { a: 0.9, edge: on > 0.5 ? (m ? C.star : '#ffe9bd') : undefined, lw: on > 0.5 ? 3 : 1.5 }); if (m) { s6say('the shot', x + 120, y + 34, 220, 38, C.star, 'center', { shadow: 0 }); const f = 1 - 0.45 * lin(t, b, 3.2); if (t > b) grp(u01(t, b, 0.35), () => { s6bat(x + 120, y + 84, 120, 46, f, C.c); }); } else if (on > 0) grp(clamp(on * 1.3), () => { s6say('maximum Sun', x + 118, y + 38, 216, 36, '#ffe9bd', 'center', { shadow: 0 }); s6say('or cruise', x + 118, y + 84, 210, 34, C.text, 'center', { shadow: 0 }); }); }); });
  [0, 1].forEach((i) => { const x = xs[i] + ws[i]; line(x, y + h / 2, x + (xs[i + 1] - x), y + h / 2, C.text, 4); });
}

/* ------------------------------------------------------------------ D · what was simplified, what a mistake costs, and the next chapter */
/* The Earth whose axis walks round the pole of the ecliptic (up on the frame). G3 keeps the Earth's axis upright, so the camera, its up and the Sun are carried into the Earth's own axes. */
function s6wob(cx, cy, R, t) {
  const fi = -0.42 * t, e = (23.4 + 0.9 * Math.cos(9 * fi)) * D2R, ax = (f, q) => [Math.sin(q) * Math.cos(f), Math.cos(q), -Math.sin(q) * Math.sin(f)], N = ax(fi, e), x = G3.unit(G3.add([1, 0, 0], N, -N[0])), z = G3.cross(x, N), M = (v) => [G3.dot(v, x), G3.dot(v, N), G3.dot(v, z)], el = 25 * D2R, D = 12;
  const P0 = G3.earth({ cam: M([0, D * Math.sin(el), D * Math.cos(el)]), up: M([0, Math.cos(el), -Math.sin(el)]), fov: s6fov(D, R), sun: M([SX(-0.7), 0.35, 0.65]), spin: 0.7 * t, sky: false, bloom: 0.25, dx: cx - 640, dy: cy - 360 }), P = (v) => P0(M(v));
  const ring = Array.from({ length: 121 }, (_, i) => { const f = -i / 120 * 2 * s6PI + fi; return P(G3.mul(ax(f, (23.4 + 0.9 * Math.cos(9 * f)) * D2R), 1.95)); }); s6poly(ring.map((q) => [q.x, q.y]), rgba(C.star, 0.95), 5); const O = P(G3.mul(N, 1.0)), T1 = P(G3.mul(N, 1.95)), S1 = P(G3.mul(N, -1.5)), S0 = P(G3.mul(N, -1.0)); line(P([0, 1.05, 0]).x, P([0, 1.05, 0]).y, P([0, 2.35, 0]).x, P([0, 2.35, 0]).y, 'rgba(243,240,231,.6)', 3, [9, 8]);
  if (!S0.hid) line(S0.x, S0.y, S1.x, S1.y, C.a, 6); else { const s = P(G3.mul(N, -1.12)); line(s.x, s.y, S1.x, S1.y, C.a, 6); } glowLine(O.x, O.y, T1.x, T1.y, C.a, 7); s6glow(T1.x, T1.y, 26, C.star, 0.8); dot(T1.x, T1.y, 9, C.star); return P;
}
const s6simp = () => [cue('d1', 0) - 0.15, cue('d1', 1) - 0.3, cue('d1', 2) - 0.25];
function s6simpT(t) { skyBack(t, { key: 7 }); }
function s6simpTop(t) {
  const k = s6simp(), y = 104, H1 = 492, w1 = 680, x1 = RX(40, w1), w2 = 496, x2 = RX(744, w2), h2 = 238, y2 = [104, 358], ut = s6btw('d1', 0, 0.62); rise(t, k[0] - 0.05, () => head(T('SIMPLIFIED HERE'), 640, 54, 74)); ghostCard(t, k[0], x1, y, w1, H1); [0, 1].forEach((i) => ghostCard(t, k[i + 1], x2, y2[i], w2, h2));
  rise(t, k[0], () => { const cx = x1 + w1 / 2 + SX(-112); clipCard(x1, y, w1, H1, () => { s6wob(cx, y + 292, 122, t); }, { edge: t < k[1] ? 'rgba(244,199,103,.85)' : undefined, lw: t < k[1] ? 3 : 1.5 }); });
  rise(t, k[0] + 1.6, () => { fitLines(T('the wobble of the axis'), F.SN(40), 230).forEach((l, i) => say(l, X(588), 190 + i * 50, 40, C.star)); s6note('sped up', X(588), 306); }); rise(t, ut, () => { clockFace(X(588), 424, 62, s6SEC + 11 + (t - ut), { col: C.a }); s6say('and UT1', X(588), 524, 220, 42, C.a); });
  rise(t, k[1], () => { const cx = x2 + w2 / 2 + SX(-128), cy = y2[0] + h2 / 2, n = G3.unit([0.30, 0.42, -0.86]), th = 64 * D2R * (0.5 - 0.5 * Math.cos(Math.max(0, t - k[1]) * 0.95)), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(...n), th); clipCard(x2, y2[0], w2, h2, () => { const V = s6view({ cam: [2.6, 2.4, 6.6], fov: 38, dx: cx - 640, dy: cy - 352, scale: 0.46 }), a = V.orb(G3.mul(n, -2.5)), b = V.orb(G3.mul(n, 2.45)); line(a.x, a.y, V.c.x, V.c.y, C.star, 5); s6satV(V, q, { sun: [0.5, 0.7, 0.5] }); glowArrow(V.c.x, V.c.y, b.x, b.y, C.star, 6); s6ring(V, n, G3.mul(n, 1.75), 0.7, [0, 1, 0], 0.3, 0.3 + Math.max(0.5, th * 2.4), C.star, 6, { p: 1 }); }, {}); s6say('quaternions', x2 + w2 / 2 + SX(110), cy - 34, 250, 40, C.star); fitLines(T('one axis, one angle'), F.SN(32), 230).forEach((l, i) => say(l, x2 + w2 / 2 + SX(110), cy + 20 + i * 38, 32, C.text)); });
  rise(t, k[2], () => { const cy = y2[1] + h2 / 2, u = Math.max(0, t - k[2]), xa = x2 + w2 / 2 + SX(-178), xb = x2 + w2 / 2 + SX(-56); glass(x2, y2[1], w2, h2, { a: 0.85 }); clockFace(xa, cy + 26, 52, s6SEC + 5 + u * 1.5, {}); saticon(xa, cy - 66, 1.25, -0.35, C.text); clockFace(xb, cy + 26, 52, s6SEC + 5 + u * 3, { col: C.a }); globeStill('s6rel', xb, cy - 66, 27, { cam: [2.1, 1.2, -2.2], sun: [0.9, 0.5, -0.3], bloom: 0 }); s6say('relativity', x2 + w2 / 2 + SX(122), cy - 20, 230, 44, C.star); s6say('chapter 11', x2 + w2 / 2 + SX(122), cy + 36, 230, 36, C.text); });
}
/* one mistake, one wrong place: the frame of the picture leaves the target for each of the three */
const s6M2 = { x: 470, y: 372, h: 96 }, s6E2 = [[50, -230], [-300, 44], [192, 146]];
function s6wrong(t) {
  const m = cue('d2', 1) - 0.2, e = cue('d2', 2) - 0.15, st = (e - m) / 3, P = [0, 1, 2].map((i) => io(t, m + i * st, Math.min(0.5, st * 0.85))); let x = s6M2.x, y = s6M2.y; P.forEach((p, i) => { const q = [s6M2.x + s6E2[i][0], s6M2.y + s6E2[i][1]]; x = mixN(x, q[0], p); y = mixN(y, q[1], p); });
  ctx.drawImage(IMG.port, 0, 0, W, H); const L = [[x, y]]; P.forEach((p, i) => { if (i < 2 && P[i + 1] > 0.001) L.push([s6M2.x + s6E2[i][0], s6M2.y + s6E2[i][1]]); }); if (P[0] <= 0) L.length = 1; s6holes(L, s6M2.h, 0.56);
  if (P[0] > 0) s6sq(s6M2.x, s6M2.y, s6M2.h, 'rgba(255,255,255,.75)', 2.5, [10, 9]); P.forEach((p, i) => { if (p >= 1 && i < 2) s6sq(s6M2.x + s6E2[i][0], s6M2.y + s6E2[i][1], s6M2.h, C.d, 4); }); s6sq(x, y, s6M2.h, mix(C.star, C.d, P[0]), 4.5); s6cross(s6M2.x, s6M2.y, 30, C.c, 5); P.forEach((p, i) => { if (p > 0.3) { const d = Math.hypot(...s6E2[i]), u = s6E2[i].map((v) => v / d); glowArrow(s6M2.x + u[0] * 42, s6M2.y + u[1] * 42, s6M2.x + u[0] * (d - 24) * p, s6M2.y + u[1] * (d - 24) * p, C.d, 7); } }); return { P: P, m: m, e: e, st: st };
}
function s6wrongTop(t, s) {
  shade(0.5, HE ? 'start' : 'end'); const x0 = 800, w = 440, c = cue('d2', 0) - 0.2, L = AL('left'), gx = HE ? x0 + w - 62 : x0 + 62, tx = HE ? x0 + w - 128 : x0 + 128; ['a clock', 'frames', 'attitude'].forEach((n, i) => { const y = 60 + i * 134, bad = s.P[i]; rise(t, c + i * 0.62, () => {
    glass(x0, y, w, 116, { a: 0.9, edge: bad > 0.4 ? C.d : 'rgba(244,199,103,.7)', lw: bad > 0.4 ? 4 : 2 }); if (i === 0) clockFace(gx, y + 58, 42, s6SEC + (bad > 0.4 ? 47 : 0) + (t - c), { col: bad > 0.4 ? C.d : C.star, sc: bad > 0.4 ? C.d : C.star });
    if (i === 1) { const a = -0.42 * bad, o = [gx - 14, y + 74], r = (vx, vy, col) => glowArrow(o[0], o[1], o[0] + vx * Math.cos(a) - vy * Math.sin(a), o[1] + vx * Math.sin(a) + vy * Math.cos(a), col, 6); r(0, -52, C.a); r(54, 6, C.b); r(30, -30, C.c); } if (i === 2) saticon(gx, y + 58, 2.0, (20 - 48 * bad) * D2R, C.text);
    say(T(n), tx, y + 60, 46, bad > 0.4 ? C.d : C.text, L, { shadow: 0 }); if (bad > 0.4) grp(lin(bad, 0.4, 0.4), () => crossMark(HE ? x0 + 44 : x0 + w - 44, y + 58, 2.4, C.d)); }); });
  rise(t, s.e, () => s6say('somewhere else', x0 + w / 2, 530, w + 10, 84, C.d));
}
/* d3: not alone: thin air, radiation, then the Sun's particles and the magnetic field around the Earth */
function s6alone(t) {
  const u = t - S('d3'), a = io(t, s6btw('d3', 0, 0.42), 0.6), r = io(t, cue('d3', 1) - 0.25, 0.5), w = s6fly(t, { lat: 14, lon: 60, hdg: 62, cam: [3.2, 2.9, 5.6], sat: { dy: -34, scale: 0.86, q: G3.att(0, 0, 0) } }), rnd = prng(661);
  if (a > 0) { ctx.save(); ctx.globalAlpha *= a; for (let i = 0; i < 46; i++) { const y = (rnd() - 0.5) * 9, z = (rnd() - 0.5) * 4.6, v = 6 + 2 * rnd(), l = 0.5 + 0.7 * rnd(), x = 5 - ((rnd() * 11 + u * v) % 11); if (Math.abs(y) < 0.6 && Math.abs(z) < 0.8 && x < 0.6 && x > -3) continue; const p = w.B([x, y, z]), q = w.B([x + l, y, z]); if (p.off || q.off) continue; const g = ctx.createLinearGradient(q.x, q.y, p.x, p.y); g.addColorStop(0, rgba(C.ice, 0)); g.addColorStop(1, rgba(C.ice, 0.85)); ctx.strokeStyle = g; ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(p.x, p.y); ctx.stroke(); dot(p.x, p.y, 3.2, rgba(C.ice, 0.95)); } ctx.restore(); }
  if (r > 0) for (let i = 0; i < 12; i++) { const f = ((u * 1.1 + i * 0.37) % 1), x0 = -80 + i * 118, x = x0 + 250 * f, y = -80 + 760 * f; grp(r, () => { glowLine(x - 58, y - 172, x, y, C.d, 6); s6glow(x, y, 22, '#ffffff', 0.8); }); } return { a: a, r: r };
}
function s6aloneTop(t) { rise(t, cue('d3', 0) - 0.2, () => { const q = T('alone') + '?', w = say(q, X(250), 120, 84, C.text); strikeOut(X(250) - w / 2 - 14, X(250) + w / 2 + 14, 124, lin(t, cue('d3', 0) + 0.25, 0.3), C.d); }); rise(t, s6btw('d3', 0, 0.42), () => s6say('leftover air', X(1040), 118, 400, 52, C.ice)); rise(t, cue('d3', 1) - 0.2, () => s6say('radiation', X(1040), 188, 400, 52, C.d)); }
function s6field(t) {
  const k = s6btw('d3', 1, 0.42), u = t - S('d3'), nx = io(t, cue('d3', 2) - 0.4, 0.7), c = [720, 286], R = 96, D = 14, P = G3.earth({ cam: [0, 1.6, D], fov: s6fov(D, R), sun: [-1, 0.12, 0.25], spin: 0.3 * u, dx: c[0] - 640, dy: c[1] - 360, sky: 'still', skyKey: 6, bloom: 0.25 }), a = 1 - 0.35 * nx, p = io(t, k, 1.0), rnd = prng(771); sunGlow(60, c[1] - 20, 54, 1);
  const lane = (b, x) => { const s = Math.sign(b) || 1, z = (x - c[0]) / 250; return c[1] + b * 250 + s * 205 * Math.exp(-z * z) * (1 - 0.62 * Math.abs(b)); };
  for (let i = 0; i < 210; i++) { const b = (rnd() - 0.5) * 2, v = 170 + 60 * rnd(), x = 110 + (rnd() * 1240 + u * v) % 1240, y = lane(b, x), y0 = lane(b, x - 30); if (y > 600) continue; ctx.save(); ctx.globalAlpha *= a * clamp((x - 110) / 80); line(x - 30, y0, x, y, 'rgba(255,205,110,.75)', 3.2); dot(x, y, 3.8, '#fff0c4'); ctx.restore(); }
  if (p > 0) [1.55, 2.05, 2.75].forEach((L, i) => [0, s6PI].forEach((lon) => { const q = s6DIP(L, lon, 48); G3.path3(P, q, s6PUR, 5.5 - i * 0.7, { p: p, back: 0.15, glow: 8 }); })); if (p > 0) [1.8].forEach((L) => [0.9, -0.9, 2.2, -2.2].forEach((lon) => G3.path3(P, s6DIP(L, lon, 40), rgba(s6PUR, 0.45), 3, { p: p, back: 0.1 })));
  const O = G3.orbit(1.27, 62, 30), q = O.at(1.0 + 0.55 * u), z = P(q); G3.path3(P, O.pts, C.b, 4, { back: 0.25 }); if (!z.hid) { s6glow(z.x, z.y, 34, C.star, 0.7); saticon(z.x, z.y, 1.3, -0.4, C.text); } return { nx: nx, k: k };
}
function s6fieldTop(t, st) {
  const f = 1 - st.nx; if (f > 0) grp(f, () => { rise(t, s6btw('d3', 1, 0.16), () => s6tag(T('particles from the Sun'), 290, 500, 42, '#ffe0a0', 'center')); rise(t, st.k + 0.1, () => s6tag(T('magnetic field'), 1000, 500, 42, '#c9b3ff', 'center')); }); const n = cue('d3', 2) - 0.15; if (st.nx > 0) grp(st.nx, () => shade(0.5, 'bottom'));
  rise(t, n, () => say(T('Next chapter'), 640, 478, 36, C.star, 'center', { ls: HE ? '0' : '0.06em' })); rise(t, n + 0.25, () => head(T('The space environment'), 640, 556, 100));
}

/* ================================================================== the scenes in order */
const VIDEO = makeVideo({
  init() { G3.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const use = (f) => (x) => f(x, st), s = (a, b, f, g, o) => scene(t, a, b, (x) => { st = f(x) || {}; if (o && o.q) shade(0.55, 'top'); }, use(g), o), Q = { q: 1 };
    const keepTitle = (t0, t1, k, a) => { if (t > t0 && t < t1) grp(Math.min(lin(t, t0, 0.3), 1 - lin(t, t1 - 0.25, 0.25)), () => s6head(t, k, a)); };
    s(0, S('a1') - 0.1, s6title, s6titleTop, { first: 1 });
    s(S('a1') - 0.1, S('a2') - 0.05, s6cmd, s6cmdTop);
    s(S('a2') - 0.05, S('a3') - 0.05, s6two, s6twoTop, Q);
    s(S('a3') - 0.05, S('a4') - 0.05, s6chart, s6chartTop, Q);
    s(S('a4') - 0.05, S('T1') + 0.1, s6port, s6portTop, Q);
    keepTitle(S('a2') - 0.05, S('T1') + 0.1, 0, S('a2') + 0.1);
    const kb = s6btw('b2', 2, 0) - 0.40;
    s(S('T1') + 0.1, S('b2') - 0.05, s6eq, s6eqTop, Q);
    s(S('b2') - 0.05, kb, s6link, s6linkTop, Q);
    s(kb, S('b3') - 0.05, s6two4, s6two4Top, Q);
    if (t > S('b2') - 0.05 && t < S('b3') - 0.05) grp(1 - lin(t, S('b3') - 0.3, 0.25), () => s6rows(t));
    keepTitle(S('T1') + 0.1, S('b3') - 0.05, 1, S('T1') + 0.25);
    s(S('b3') - 0.05, S('b4') - 0.05, s6att, s6attTop, Q);
    s(S('b4') - 0.05, cue('b5', 0) - 0.55, s6turn, s6turnTop, Q);
    s(cue('b5', 0) - 0.55, S('T2') + 0.1, s6card3, s6card3Top, Q);
    keepTitle(S('b3') - 0.05, S('T2') + 0.1, 2, S('b3') + 0.1);
    const kg = cue('c2', 2) - 0.45, ko = s6btw('c3', 1, 0.62), ts = S('T2') + 0.1;
    s(ts, S('c2') - 0.05, s6local, s6localTop);
    s(S('c2') - 0.05, kg, s6gps, s6gpsTop);
    s(kg, S('c3') - 0.05, s6miss, s6missTop);
    s(S('c3') - 0.05, ko, s6turn3, s6turn3Top);
    s(ko, S('c4') - 0.05, s6orb3, s6orb3Top, { d: 0.6 });
    s(S('c4') - 0.05, S('c5') - 0.05, s6roll, s6rollTop, { d: 0.12 });
    s(S('c5') - 0.05, S('c6') - 0.05, s6site, s6siteTop);
    s(S('c6') - 0.05, S('T3') + 0.1, s6shot, s6shotTop);
    if (t > ts && t < S('T3') + 0.1) grp(1 - lin(t, S('T3') - 0.2, 0.28), () => s6file(t));
    const kd = s6btw('d3', 1, 0.17);
    s(S('T3') + 0.1, S('d2') - 0.05, s6simpT, s6simpTop);
    s(S('d2') - 0.05, S('d3') - 0.05, s6wrong, s6wrongTop);
    s(S('d3') - 0.05, kd, s6alone, s6aloneTop);
    s(kd, 1e9, s6field, s6fieldTop);
  }
});
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages({ port: 'assets/port.jpg', day: 'assets/earth-day.jpg' })]); };
window.VIDEO = VIDEO;
