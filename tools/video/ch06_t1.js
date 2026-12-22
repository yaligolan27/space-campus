/* Chapter 6, topic 1 summary video ("time scales and time formats"): the scenes, on hq.js, space3d.js and ch06_kit.js.
   Storyboard: courses/apollo/chapters/06-time-frames-attitude/videos/plan.md (ch06_t1), drawn in the look of hq.js.
   Times come only from the timeline's rows and cue words. English strings go through T(), their Hebrew is in the block below.
   Words and cards follow reading order (X, RX, SX); the Earth, maps, clocks, number lines and graphs are never mirrored.
   The clocks keep their colours all along: UT1 blue, TAI white, UTC gold, GPS green; an error is pink. In every graph of the
   clocks up is ahead: the vertical axis is how many seconds a clock is behind TAI. Names here start with a61. */
'use strict';
Object.assign(DICT, {
  'Chapter 6 · Topic 1 · Summary': 'פרק 6 · נושא 1 · סיכום', 'Time scales': 'סקאלות זמן', 'and time formats': 'ופורמטי זמן', 'Which clock': 'איזה שעון', 'sets the time?': 'קובע מה השעה?',
  'km': 'ק״מ', 'every second': 'בכל שנייה', 'meters': 'מטרים', 'millisecond': 'אלפית שנייה', 'clock error': 'שגיאת שעון', 'position error': 'שגיאת מקום', 'the target': 'המטרה',
  'Time scale': 'סקאלת זמן', 'how we measure': 'איך מודדים', 'one second': 'שנייה אחת', 'start of the count': 'תחילת הספירה', 'Time format': 'פורמט זמן', 'how we display': 'איך מציגים',
  '10 January 2000': '10 בינואר 2000', "the Earth's clock": 'השעון של כדור הארץ', 'one day': 'יממה אחת', 'seconds': 'שניות', 'second': 'שנייה',
  'the day it should be': 'היממה שצריכה להיות', "the Earth's day": 'היממה של כדור הארץ', '1 to 2 ms too long': 'ארוכה באלפית עד שתיים', 'exaggerated': 'מוגזם', 'day': 'יום', 'under 2 years': 'פחות משנתיים',
  'keeps slowing down': 'הולך ומאט', 'already slow': 'כבר איטי', 'falls behind every day': 'צובר פיגור בכל יום',
  'atomic time': 'הזמן האטומי', 'cycles': 'מחזורים', 'cesium': 'צסיום', 'always': 'תמיד', 'the time the world lives by': 'הזמן שהעולם חי לפיו', 'a compromise': 'פשרה', 'atomic second': 'שנייה אטומית',
  'leap second': 'שנייה מעוברת', 'leap seconds': 'שניות מעוברות', 'at most': 'לכל היותר', 'from the Earth': 'מכדור הארץ', 'at the start': 'בהתחלה', '20': '20', 'May 2027': 'מאי 2027', 'no more leap seconds': 'אין עוד שניות מעוברות',
  'London': 'לונדון', 'whole seconds': 'שניות שלמות', 'the same ticks': 'אותן נקישות', 'GPS time': 'זמן GPS', "the satellites' clock": 'השעון של הלוויינים',
  'ahead of UTC': 'מקדים את UTC', 'the picture': 'התמונה', 'the week number': 'מספר השבוע', 'no leap seconds': 'בלי שניות מעוברות', '10 bits': '10 סיביות', 'weeks': 'שבועות', 'almost 20 years': 'כמעט 20 שנים', 'back to 0': 'חוזר ל-0',
  'the scale': 'הסקאלה', 'the format': 'הפורמט', 'weeks that passed': 'השבועות שעברו', 'the number broadcast': 'המספר המשודר',
  'TIME FORMATS': 'פורמטי זמן', 'Local time': 'זמן מקומי', 'Israel': 'ישראל', 'winter': 'חורף', 'summer': 'קיץ', 'Julian date': 'התאריך היוליאני', 'fraction of a day': 'שבר של יום',
  'changes at midnight': 'מתחלף בחצות', 'AN EXAMPLE': 'דוגמה', 'midnight': 'חצות', 'days': 'ימים', 'the course book': 'ספר הקורס', 'noon, 1 January 2000': 'צהרי 1 בינואר 2000', 'since 1858': 'מאז 1858', 'not the MJD': 'לא ה-MJD',
  'THREE THINGS TO TAKE': 'שלושה דברים לקחת', 'follows the Earth': 'צמוד לכדור\u00a0הארץ', 'atomic': 'אטומי', 'shifted by 37 s': 'מוזז ב-37 שניות', 'scale': 'סקאלה', 'format': 'פורמט', 'days since 1858': 'ימים מאז 1858',
  'an agreed clock': 'שעון מוסכם', 'the Sun?': 'לשמש?', 'the stars?': 'לכוכבים?', 'minutes': 'דקות', 'Next topic': 'בנושא הבא', "The Earth's rotation": 'סיבוב כדור הארץ', 'and a fixed direction': 'וכיוון קבוע'
});

/* ------------------------------------------------------------------ numbers and small tools */
const a61btw = (r, i, f) => { const a = cue(r, i), n = (R[r].cues || []).length; return a + ((i + 1 < n ? cue(r, i + 1) : E(r)) - a) * f; };      // a moment between two cue words
const a61UTC = 8.5 * 3600;                                    // the time of day on the dials: 08:30 UTC
const a61LEAP = [1972.5, 1973, 1974, 1975, 1976, 1977, 1978, 1979, 1980, 1981.5, 1982.5, 1983.5, 1985.5, 1988, 1990, 1991, 1992.5, 1993.5, 1994.5, 1996, 1997.5, 1999, 2006, 2009, 2012.5, 2015.5, 2017];
const a61DT = [[1958, 32.18], [1960, 33.15], [1962, 33.99], [1965, 35.73], [1968, 38.29], [1970, 40.18], [1972, 42.23], [1973, 43.37], [1974, 44.49], [1975, 45.48], [1976, 46.46], [1977, 47.52], [1978, 48.53], [1979, 49.59], [1980, 50.54], [1982, 52.17], [1984, 53.79],
  [1986, 54.87], [1988, 55.82], [1990, 56.86], [1992, 58.31], [1994, 59.98], [1996, 61.63], [1998, 62.97], [2000, 63.83], [2002, 64.30], [2004, 64.57], [2006, 64.85], [2008, 65.46], [2010, 66.07], [2012, 66.60], [2014, 67.28], [2016, 68.10], [2018, 68.97], [2020, 69.36], [2022, 69.29], [2024, 69.18], [2027, 69.10], [2050, 69.10]];
const a61ut1 = (y) => { let k = 1; while (k < a61DT.length - 1 && y > a61DT[k][0]) k++; const a = a61DT[k - 1], b = a61DT[k]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]) - 32.184; };   // TAI - UT1 in seconds (yearly values)
const a61steps = (y) => a61LEAP.filter((v) => v <= y).length;
const a61NOW = 2026.97;
function a61val(n, unit, x, y, size, col, align, k) {         // a big number and its unit in words, in reading order; align is absolute
  const us = size * (k || 0.42), u = T(unit), wn = measure(n, F.SN(size)), wu = measure(u, F.SN(us)), gap = size * 0.17, w = wn + gap + wu, x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
  say(n, HE ? x0 + wu + gap : x0, y, size, col, 'left', { shadow: 20 }); say(u, HE ? x0 : x0 + wn + gap, y + size * 0.17, us, col, 'left'); return w;
}
function a61name(t, t0, n, name, sub, col) {                  // the header of a clock: its number, its name, what it is
  slide(t, t0, () => { badge(n, X(104), 88, 34, col); const w = head(T(name), X(158), 93, 112, col, AL('left')); if (sub) say(T(sub), X(158 + w + 30), 98, 36, C.text, AL('left'), { w: 600 }); });
}
function a61tag(s, x, y, size, col, a) { const w = measure(s, F.SN(size)) + 24, l = a === 'left' ? x - 12 : a === 'right' ? x - w + 12 : x - w / 2; rrect(l, y - size * 0.68, w, size * 1.36, 10); ctx.fillStyle = 'rgba(5,9,24,.72)'; ctx.fill(); say(s, x, y + 1, size, col, a, { shadow: 0 }); }      // a word on a picture, on its own dark pad
function a61bar(s) { say(T(s), 640, 56, 28, C.star, 'center', { ls: '0.12em' }); }
function a61note(s, x, y, a) { say(T(s), x, y, 26, C.ink2, a || 'center', { w: 600 }); }
function a61span(x, y0, y1, col, p, w) {                      // a vertical measure with caps, grown from y0
  if (p <= 0) return; w = w || 6; const y = y0 + (y1 - y0) * clamp(p); ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 10 * K; line(x, y0, x, y, col, w); line(x - 16, y0, x + 16, y0, col, w); line(x - 16, y, x + 16, y, col, w); ctx.restore();
}
function a61poly(pts, col, w, dash) { if (pts.length < 2) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.shadowColor = col; ctx.shadowBlur = 10 * K; ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); ctx.restore(); }
function a61glow(x, y, r, col, a) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }

/* ------------------------------------------------------------------ props */
function a61atom(x, y, r, t, o) {                             // the cesium atom: a nucleus and electrons on their ways round
  o = o || {}; const col = o.col || C.ice, bigA = r > 90; a61glow(x, y, r * 1.35, '#4f8fe8', 0.42); ctx.save();
  for (let i = 0; i < 3; i++) {
    const rot = 0.32 + i * Math.PI / 3, c = Math.cos(rot), s = Math.sin(rot), P = (a) => { const u = r * Math.cos(a), v = r * 0.36 * Math.sin(a); return [x + u * c - v * s, y + u * s + v * c]; };
    ctx.save(); ctx.strokeStyle = rgba(col, 0.62); ctx.lineWidth = Math.max(2, r * 0.018); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.36, rot, 0, 7); ctx.stroke(); ctx.restore();
    for (let k = 0; k < (bigA ? 2 : 1); k++) { const a = (i % 2 ? -1 : 1) * t * 2.1 + i * 2.1 + k * Math.PI; if (bigA) for (let j = 12; j > 0; j--) { const q = P(a - (i % 2 ? -1 : 1) * j * 0.045); dot(q[0], q[1], r * 0.03 * (1 - j / 14), rgba(C.text, 0.3 * (1 - j / 13))); } const q = P(a); a61glow(q[0], q[1], r * 0.16, C.text, 0.5); dot(q[0], q[1], Math.max(3.4, r * 0.036), '#ffffff'); }
  }
  const rnd = prng(133), n = bigA ? 34 : 9, B = []; for (let i = 0; i < n; i++) { const u = rnd() * 2 - 1, f = rnd() * 6.283, q = Math.pow(rnd(), 0.4) * r * (bigA ? 0.145 : 0.12); B.push([q * Math.sqrt(1 - u * u) * Math.cos(f), q * Math.sqrt(1 - u * u) * Math.sin(f), q * u, i % 2]); }
  B.sort((a, b) => a[2] - b[2]).forEach(([a, b, , k]) => { const rr = r * (bigA ? 0.058 : 0.085), g = ctx.createRadialGradient(x + a - rr * 0.35, y + b - rr * 0.4, rr * 0.1, x + a, y + b, rr); g.addColorStop(0, k ? '#ffe0c2' : '#e4efff'); g.addColorStop(0.5, k ? '#ff935c' : '#6ea3e8'); g.addColorStop(1, k ? '#8c3a1a' : '#22406f'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + a, y + b, rr, 0, 7); ctx.fill(); });
  ctx.restore();
}
function a61wave(x0, x1, y, amp, lam, ph, col, w) {           // radiation: an even wave between two places, soft at its ends
  const n = Math.round(Math.abs(x1 - x0) / 2.5), pts = []; for (let i = 0; i <= n; i++) { const f = i / n, e = Math.min(1, f * 7, (1 - f) * 7); pts.push([x0 + (x1 - x0) * f, y + amp * e * Math.sin(2 * Math.PI * (i * Math.abs(x1 - x0) / n) / lam - ph)]); } a61poly(pts, col, w);
}
const a61car = (x, y, s, rot, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s); ctx.fillStyle = 'rgba(0,0,0,.45)'; rrect(-0.86, -2.14, 1.86, 4.5, 0.5); ctx.fill(); const g = ctx.createLinearGradient(-0.9, 0, 0.9, 0); g.addColorStop(0, mix(col, '#000000', 0.25)); g.addColorStop(0.4, mix(col, '#ffffff', 0.22)); g.addColorStop(1, mix(col, '#000000', 0.35)); ctx.fillStyle = g; rrect(-0.9, -2.25, 1.8, 4.5, 0.55); ctx.fill(); ctx.fillStyle = '#0d1626'; rrect(-0.72, -1.05, 1.44, 0.75, 0.25); ctx.fill(); rrect(-0.68, 1.15, 1.36, 0.5, 0.2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.12)'; rrect(-0.66, -0.2, 1.32, 1.25, 0.2); ctx.fill(); ctx.restore(); };      // 4.5 x 1.8 m, seen from above
function a61cross(x, y, r, col, w) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 8 * K; circle(x, y, r, col, w); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => line(x + a * r * 0.55, y + b * r * 0.55, x + a * r * 1.5, y + b * r * 1.5, col, w)); ctx.restore(); }
function a61wedge(x, y, r, s0, s1, col) { const a0 = s0 / 60 * 2 * Math.PI - Math.PI / 2, a1 = s1 / 60 * 2 * Math.PI - Math.PI / 2; ctx.save(); ctx.fillStyle = rgba(col, 0.42); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.86, a0, a1); ctx.closePath(); ctx.fill(); ctx.restore(); line(x, y, x + r * 0.86 * Math.cos(a1), y + r * 0.86 * Math.sin(a1), col, Math.max(3, r * 0.02)); }      // a stretch of seconds on a clock face
/* The Earth as a 24-hour dial: a ring of hours around the equator, noon under the Sun, a hand that turns with the globe.
   o: {el: height of the camera over the equator (90 = above the north pole), spin, sun, dx, dy, fov, ring (alpha), hand (alpha), lag (radians a true clock is ahead), hours (alpha of the numbers)} */
function a61dial(o) {
  const e = Math.min(o.el, 89.9) * D2R, D = 6, P = G3.earth({ cam: [0, D * Math.sin(e), D * Math.cos(e)], up: [0, Math.cos(e), -Math.sin(e)], fov: o.fov || 34, spin: o.spin, sun: o.sun, dx: o.dx || 0, dy: o.dy || 0, sky: 'still', skyKey: o.key || 3 });
  const rr = 1.26, at = (a, r) => P([r * Math.cos(a), 0, -r * Math.sin(a)]), mer = (a) => { const q = []; for (let L = 90; L >= 0; L -= 6) q.push(G3.mul([Math.cos(L * D2R) * Math.cos(a), Math.sin(L * D2R), -Math.cos(L * D2R) * Math.sin(a)], 1.005)); q.push([rr * Math.cos(a), 0, -rr * Math.sin(a)]); return q; }, vis = (A) => A.map(P).filter((v) => !v.hid).map((v) => [v.x, v.y]);      // what the globe covers is left out, so a hand runs on from its limb to the ring
  grp(o.ring === undefined ? 1 : o.ring, () => {
    const pts = []; for (let k = 0; k <= 120; k++) { const a = k * 3 * D2R; pts.push([rr * Math.cos(a), 0, -rr * Math.sin(a)]); } G3.path3(P, pts, rgba(C.text, 0.75), 3.5, { back: 0.12 });
    for (let h = 0; h < 24; h++) { const a = (h - 12) * 15 * D2R + Math.PI / 2, q = h % 6 === 0, p0 = at(a, rr - (q ? 0.13 : 0.07)), p1 = at(a, rr); if (p0.hid || p1.hid) continue; line(p0.x, p0.y, p1.x, p1.y, q ? C.a : rgba(C.text, 0.8), q ? 7 : 3); if (q && o.hours) { const l = at(a, rr + 0.14); grp(o.hours, () => say(String(h), l.x, l.y, 32, C.ink2)); } }
  });
  const a = o.spin; if (o.lag > 0.004) {
    const w = [].concat(mer(a)), n = 10; for (let k = 1; k < n; k++) { const b = a + o.lag * k / n; w.push([rr * Math.cos(b), 0, -rr * Math.sin(b)]); } w.push(...mer(a + o.lag).reverse()); const q = vis(w);
    if (q.length > 2) { ctx.save(); ctx.fillStyle = rgba(C.d, 0.42); ctx.beginPath(); q.forEach((v, i) => (i ? ctx.lineTo(v[0], v[1]) : ctx.moveTo(v[0], v[1]))); ctx.closePath(); ctx.fill(); ctx.restore(); } a61poly(vis(mer(a + o.lag)), C.d, 5, [11, 9]);
  }
  if (o.hand > 0) grp(o.hand, () => { a61poly(vis(mer(a)), C.a, 9); const z = at(a, rr), y = P([0, 1.005, 0]); if (!z.hid) dot(z.x, z.y, 10, C.a); if (!y.hid) dot(y.x, y.y, 9, C.text); });
  return { P: P, c: P([0, 0, 0]), at: at };
}
/* The sky of a stretch of days, da to db (a whole number is a midnight): the Sun at every noon, the Moon at every midnight. */
function a61sky(x0, x1, y, h, da, db, o) {
  o = o || {}; const XD = (d) => x0 + (d - da) / (db - da) * (x1 - x0), w1 = (x1 - x0) / (db - da), r = Math.min(h * 0.24, w1 * 0.15, 34); ctx.save(); rrect(x0, y, x1 - x0, h, 18); ctx.clip();
  for (let d = Math.floor(da) - 1; d < db + 1; d++) {
    const a = XD(d), b = XD(d + 1), g = ctx.createLinearGradient(a, 0, b, 0); [[0, '#040919'], [0.20, '#0a1536'], [0.255, '#7a4553'], [0.295, '#e79c66'], [0.37, '#6fabd9'], [0.5, '#8fcbf0'], [0.63, '#6fabd9'], [0.705, '#e79c66'], [0.745, '#7a4553'], [0.80, '#0a1536'], [1, '#040919']].forEach(([p, c]) => g.addColorStop(p, c)); ctx.fillStyle = g; ctx.fillRect(a - 0.5, y, b - a + 1, h);
  }
  const v = ctx.createLinearGradient(0, y, 0, y + h); v.addColorStop(0, 'rgba(3,7,24,.38)'); v.addColorStop(0.6, 'rgba(3,7,24,0)'); v.addColorStop(1, 'rgba(3,7,24,.30)'); ctx.fillStyle = v; ctx.fillRect(x0, y, x1 - x0, h);
  for (let d = Math.floor(da) - 1; d < db + 1; d++) {
    const rnd = prng(900 + d), my = y + h * 0.46; for (let k = 0; k < 16; k++) { const f = (rnd() - 0.5) * 0.40; dot(XD(d + f), y + 6 + rnd() * (h - 12), 0.8 + rnd() * 1.1, 'rgba(255,255,255,' + (0.35 + 0.5 * rnd()).toFixed(2) + ')'); }
    const mx = XD(d); a61glow(mx, my, r * 2.4, '#b8c8ee', 0.22); ctx.fillStyle = '#e9edf8'; ctx.beginPath(); ctx.arc(mx, my, r * 0.72, -Math.PI / 2, Math.PI / 2, false); ctx.quadraticCurveTo(mx + r * 0.62, my, mx, my - r * 0.72); ctx.fill();
    a61glow(XD(d + 0.5), my, r * 3.2, '#ffd98a', 0.75); dot(XD(d + 0.5), my, r * 0.86, '#fff6d8');
  }
  ctx.restore(); ctx.save(); rrect(x0, y, x1 - x0, h, 18); ctx.strokeStyle = 'rgba(190,215,255,.45)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); return XD;
}
/* A mechanical counter: every digit on its own drum. v: the number, ni: digits before the point, nd: after it, (x, y): the centre. o: {hot: 0..1 lights the fraction} */
function a61drum(v, ni, nd, x, y, size, o) {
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
function a61dec(s, xp, y, size, col) { const [a, b] = s.split('.'); say(a, xp, y, size, col, 'right'); say('.' + b, xp, y, size, col, 'left'); }      // a number written around its decimal point at xp

/* ------------------------------------------------------------------ the chart of the clocks: years to the right, seconds behind TAI downwards */
const a61mixV = (A, B, u) => { const o = {}; Object.keys(A).forEach((k) => { o[k] = A[k] + (B[k] - A[k]) * u; }); return o; };
const a61VF = { x0: 90, x1: 1050, y0: 150, y1: 545, ya: 1958, yb: 2030, sa: 0, sb: 38.5 }, a61VZ = { x0: 90, x1: 1200, y0: 60, y1: 560, ya: 1971.6, yb: 1979.6, sa: 9.2, sb: 18.4 }, a61VL = { x0: 70, x1: 1210, y0: 190, y1: 560, ya: 2003, yb: 2041, sa: 32, sb: 38 }, a61VN = { x0: 60, x1: 1220, y0: 118, y1: 530, ya: 2025, yb: 2030, sa: 0, sb: 37 };
const a61XY = (v) => ({ x: (y) => v.x0 + (y - v.ya) / (v.yb - v.ya) * (v.x1 - v.x0), y: (s) => v.y0 + (s - v.sa) / (v.sb - v.sa) * (v.y1 - v.y0) });
function a61clip(v, fn) { ctx.save(); ctx.beginPath(); ctx.rect(v.x0 - 2, 0, v.x1 - v.x0 + 4, H); ctx.clip(); fn(); ctx.restore(); }
function a61years(v, ys, a) { const g = a61XY(v); grp(a === undefined ? 1 : a, () => ys.forEach((y) => { const x = g.x(y); if (x < v.x0 - 1 || x > v.x1 + 1) return; line(x, v.y0, x, v.y1 + 4, 'rgba(170,195,240,.16)', 2); say(String(y), x, v.y1 + 30, 28, C.ink2, 'center', { w: 600 }); })); }
function a61stairs(g, y0, p) { const q = [[g.x(Math.max(y0, 1972)), g.y(10 + a61steps(Math.max(y0, 1972)))]]; if (p < 1972) return []; a61LEAP.forEach((l, i) => { if (l > y0 && l <= p) { q.push([g.x(l), g.y(10 + i)]); q.push([g.x(l), g.y(11 + i)]); } }); q.push([g.x(p), g.y(10 + a61steps(p))]); return q; }
function a61earthLine(g, y0, p) { const q = [], n = 90; for (let i = 0; i <= n; i++) { const y = y0 + (p - y0) * i / n; q.push([g.x(y), g.y(a61ut1(y))]); } return q; }
function a61under(q, yT, col, a) { if (q.length < 2) return; ctx.save(); const g = ctx.createLinearGradient(0, yT, 0, H * 0.78); g.addColorStop(0, rgba(col, 0)); g.addColorStop(1, rgba(col, a)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(q[0][0], yT); q.forEach((p) => ctx.lineTo(p[0], p[1])); ctx.lineTo(q[q.length - 1][0], yT); ctx.closePath(); ctx.fill(); ctx.restore(); }

/* ------------------------------------------------------------------ S · title */
function a61title(t) {
  const c = cue('s1', 1) - 0.15; a61dial({ el: 30, fov: 36, spin: -2.1 + 0.10 * t, sun: [SX(-0.55), 0.42, 0.72], dx: SX(326), dy: -20, hand: io(t, 0.9, 0.8), lag: 0.62 * io(t, c, 1.0), key: 2 }); shade(0.35, 'start');
}
function a61titleTop(t) {
  const L = AL('left'); rise(t, 0.25, () => say(T('Chapter 6 · Topic 1 · Summary'), X(72), 116, 32, C.star, L));
  rise(t, 0.4, () => { const z = Math.min(118, fit(T('and time formats'), 590, 118)); head(T('Time scales'), X(70), 208, z, C.text, L); head(T('and time formats'), X(70), 316, z, C.text, L); });
  rise(t, cue('s1', 0) - 0.2, () => { clockFace(X(142), 482, 72, a61UTC + t, {}); say(T('Which clock'), X(240), 458, 42, C.star, L); say(T('sets the time?'), X(240), 512, 42, C.star, L); });
}

/* ------------------------------------------------------------------ A · scale and format; the Earth's clock */
const a61G = { x: 470, y: 420, km: 32, h: 13 * D2R };
function a61map(t) {                                          // the port from above, 32 px to a kilometre: the picture frame runs over it at the true speed
  ctx.drawImage(IMG.port, 0, 0, W, H); const sx = Math.sin(a61G.h), cx = Math.cos(a61G.h), at1 = (km) => [a61G.x + km * a61G.km * sx, a61G.y - km * a61G.km * cx], t1 = cue('a1', 0) + 0.80, s0 = 4.3, s = s0 + 7.06 * (t - t1), [fx, fy] = at1(s), h = 5 * a61G.km;
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); [[-1, -1], [-1, 1], [1, 1], [1, -1]].forEach(([a, b], i) => { const x = fx + (a * cx - b * sx) * h, y = fy + (a * sx + b * cx) * h; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.fillStyle = 'rgba(3,7,20,.52)'; ctx.fill('evenodd'); ctx.restore();
  const p = at1(-16), q = at1(18); line(p[0], p[1], q[0], q[1], hx(C.b, 'ee'), 4, [14, 12]);
  ctx.save(); ctx.translate(fx, fy); ctx.rotate(a61G.h); ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 8 * K; ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.strokeRect(-h, -h, 2 * h, 2 * h); ctx.lineWidth = 9; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(i * h, j * (h - 36)); ctx.lineTo(i * h, j * h); ctx.lineTo(i * (h - 36), j * h); ctx.stroke(); }); ctx.restore(); circle(fx, fy, 9, C.star, 4);
  for (let k = -2; k <= 2; k++) { if (s < s0 + 7.06 * k) continue; const m = at1(s0 + 7.06 * k), u = u01(t, t1 + k, 0.3); line(m[0] - 20 * cx * u, m[1] - 20 * sx * u, m[0] + 20 * cx * u, m[1] + 20 * sx * u, C.b, 7); }
  const g = clamp(t - (t1 - 1)), a = at1(s0 - 7.06), b = at1(s0 - 7.06 + 7.06 * g), o = h + 44; if (g > 0) { const e = [a[0] + o * cx, a[1] + o * sx], f = [b[0] + o * cx, b[1] + o * sx]; [e, f].forEach((z) => line(z[0] - 18 * cx, z[1] - 18 * sx, z[0] + 18 * cx, z[1] + 18 * sx, C.star, 5)); if (g > 0.15) glowArrow(e[0], e[1], f[0], f[1], C.star, 7); }
}
function a61mapTop(t) { rise(t, cue('a1', 0) - 0.12, () => { a61val('7', 'km', 950, 330, 170, C.star, 'center', 0.5); }); rise(t, a61btw('a1', 0, 0.42), () => { say(T('every second'), 950, 446, 46, C.text); }); }
function a61err(t) { ctx.drawImage(IMG.port, 380, 200, 1280, 720, 0, 0, W, H); shade(0.86, 'all'); vignette(0.5); }
function a61errTop(t) {
  const c = cue('a1', 1), m = cue('a1', 2), off = io(t, c - 0.05, 0.5), mv = io(t, m + 0.55, 0.55), L = X(330), w = 540, h = 324, x0 = RX(654, w), y0 = 84, xc = x0 + w / 2;
  rise(t, c - 0.45, () => { const s = a61UTC + 10; clockFace(L, 246, 160, s, { wedge: off > 0 ? [s % 60, s % 60 + 5 * off] : null, sc: off > 0.5 ? C.d : C.star }); say(T('clock error'), L, 462, 38, C.text); grp(lin(off, 0.4, 0.6), () => a61note('exaggerated', L, 58)); });
  rise(t, a61btw('a1', 1, 0.25), () => {
    clipCard(x0, y0, w, h, () => {      // a car park from above, 32 px to a metre
      const s = 32, by = y0 + 34; ctx.fillStyle = '#343a45'; ctx.fillRect(x0, y0, w, h); const rnd = prng(9); for (let i = 0; i < 260; i++) dot(x0 + rnd() * w, y0 + rnd() * h, 0.8 + rnd() * 1.6, rnd() > 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.14)'); ctx.fillStyle = '#2f5a3a'; ctx.fillRect(x0, y0, w, 22);
      for (let i = 0; i <= 7; i++) line(x0 + 10 + i * 80, by, x0 + 10 + i * 80, by + 160, 'rgba(240,240,235,.75)', 4); line(x0 + 10, by, x0 + w, by, 'rgba(240,240,235,.75)', 4);
      [[1, '#d8483f'], [3, '#e4e7ec'], [5, '#4d7fc4'], [6, '#b9bfca']].forEach(([i, col]) => a61car(x0 + 50 + i * 80, by + 82, s, 0, col)); line(x0, y0 + h - 38, x0 + w, y0 + h - 38, 'rgba(244,199,103,.5)', 4, [30, 24]);
    }, { r: 18 });
    const tx = x0 + 130, ty = y0 + 116, px = tx + 7.06 * 32 * mv; a61cross(tx, ty, 21, C.c, 5); say(T('the target'), tx, y0 + 236, 30, C.c); if (mv > 0) { glowArrow(tx + 34, ty, px - 30, ty, C.d, 8); a61cross(px, ty, 21, C.star, 5); grp(lin(mv, 0.5, 0.5), () => say(T('the picture'), px, y0 + 236, 30, C.star)); }
    say(T('position error'), xc, 462, 38, C.text);
  });
  rise(t, a61btw('a1', 1, 0.22), () => { [-13, 13].forEach((d) => line(X(585) - 26, 262 + d, X(585) + 26, 262 + d, C.text, 9)); });
  rise(t, m - 0.15, () => a61val('1', 'millisecond', L, 540, 92, C.star, 'center', 0.46)); rise(t, m + 0.62, () => a61val('7', 'meters', xc, 540, 92, C.d, 'center', 0.5));
}
function a61scale(t) { skyBack(t, { key: 2 }); }
function a61scaleTop(t) {
  const c = [0, 1, 2, 3].map((k) => cue('a2', k)), z = 150, br = io(t, c[1] - 0.25, 0.5) * (1 - io(t, c[1] + 0.35, 0.6)), u = 92 * (1 + 0.30 * br), y = 184, h = 78, px = HE ? 478 : 880, k0 = HE ? 7 : 5, L = AL('left');
  slide(t, c[0] - 0.2, () => { const w = head(T('Time scale'), X(70), 92, 100, C.a, L); say(T('how we measure'), X(70 + w + 28), 98, 38, C.text, L, { w: 600 }); });
  const g = io(t, c[0] - 0.05, 0.9); if (g > 0) grp(1, () => {
    ctx.save(); ctx.beginPath(); ctx.rect(0, y - 60, 90 + 1130 * g, h + 120); ctx.clip(); glass(70, y, 1140, h, { a: 0.9, r: 14 });
    for (let i = 0; i < 12; i++) { const x = z + i * u; for (let j = 0; j < 10; j++) { const xx = x + j * u / 10; if (xx < 1200) line(xx, y + 4, xx, y + (j === 0 ? 48 : j === 5 ? 30 : 18), j === 0 ? C.text : rgba(C.text, 0.55), j === 0 ? 5 : 2.5); } } ctx.restore();
  });
  rise(t, c[1] - 0.15, () => { const a = z + k0 * u, b = a + u, yy = y + h + 22; line(a, yy - 12, a, yy + 12, C.star, 5); line(b, yy - 12, b, yy + 12, C.star, 5); line(a, yy, b, yy, C.star, 6); say(T('one second'), (a + b) / 2, yy + 46, 38, C.star); });
  rise(t, c[2] - 0.15, () => { line(z, y - 4, z, y + h + 84, C.c, 6); const fy = y + h + 38; ctx.fillStyle = C.c; ctx.beginPath(); ctx.moveTo(z, fy); ctx.lineTo(z + 40, fy + 16); ctx.lineTo(z, fy + 32); ctx.closePath(); ctx.fill(); say(T('start of the count'), z + 52, fy + 17, 32, C.c, 'left'); });
  const run = io(t, c[2] + 0.1, 0.9); if (run > 0) { const x = z + (px - z) * run; glowLine(z, y + h - 12, x, y + h - 12, C.star, 8); a61glow(x, y + h - 12, 44, C.star, 0.7); dot(x, y + h - 12, 13, C.star); }
  const f = c[3] - 0.25, st = io(t, f, 0.5); if (st > 0) { const yj = 392; line(px, y + h - 12, px, y + h - 12 + (yj - y - h + 12) * clamp(st * 2), C.star, 5); const q = clamp(st * 2 - 1); if (q > 0) { [X(715), X(1045)].forEach((xc) => { line(px, yj, px + (xc - px) * q, yj, C.star, 5); if (q > 0.98) line(xc, yj, xc, yj + 26, C.star, 5); }); } }
  slide(t, c[3] - 0.15, () => { head(T('Time format'), X(70), 446, 100, C.star, L); say(T('how we display'), X(72), 522, 38, C.text, L, { w: 600 }); });
  rise(t, c[3] + 0.05, () => { const x = X(715), w = 310; glass(x - w / 2, 418, w, 158, { a: 0.9, edge: rgba(C.star, 0.7) }); say(T('10 January 2000'), x, 462, fitText(T('10 January 2000'), 270, 36), C.text); say('09:00', x, 528, 60, C.text); });
  rise(t, c[3] + 0.35, () => { const x = X(1045), w = 310; glass(x - w / 2, 418, w, 158, { a: 0.9, edge: rgba(C.star, 0.7) }); say('51,553.375', x, 498, 54, C.text); });
}
// the Earth as a clock: a3 (one turn is one day) and a4 (it runs slow)
function a61ut(t) {
  const d0 = cue('a3', 1) - 0.1, d1 = cue('a3', 2) - 0.05, k = io(t, S('a4') - 0.1, 1.0), s4 = cue('a4', 0) - 0.15, on = Math.max(0, t - s4);
  const spin = -Math.PI / 2 - 0.5 * (1 - io(t, d0 - 3.2, 3.1)) + 2 * Math.PI * io(t, d0, d1 - d0) + 0.30 * Math.max(0, t - d1 - 0.5) * clamp((t - d1 - 0.5) / 1.5);
  return a61dial({ el: 58 + 32 * io(t, S('a3') + 0.3, 2.6), fov: mixN(35, 40, k), spin: spin, sun: [0, 0.10, -1], dx: SX(mixN(262, 312, k)), dy: mixN(-36, -26, k), hand: 1, hours: io(t, S('a3') + 1.2, 1.0), lag: 0.11 * on * clamp(on / 1.0), key: 2 });
}
function a61utTop(t) {
  const L = AL('left'), d0 = cue('a3', 1) - 0.1, d1 = cue('a3', 2) - 0.05, a4 = S('a4') + 0.05; shade(0.45, 'start');
  a61name(t, cue('a3', 0) - 0.25, 1, 'UT1', "the Earth's clock", C.a);
  const h3 = 1 - lin(t, a4 - 0.3, 0.3); if (h3 > 0) grp(h3, () => {
    rise(t, d0, () => { say(T('one day'), X(72), 292, 54, C.text, L); const v = Math.round(86400 * io(t, d0, d1 - d0)); a61val(v.toLocaleString('en-US'), 'seconds', X(70), 396, 108, C.star, L, 0.40); });
  });
  if (t > a4) {
    const w = 480, sl = 38, x0 = HE ? 1210 - w - sl : 70, c1 = cue('a4', 1) - 0.15, y1 = 178, bh = 62, g = io(t, a4 + 0.3, 0.9);
    rise(t, a4 + 0.1, () => { rrect(x0, y1, Math.max(4, w * g), bh, 10); ctx.fillStyle = rgba(C.text, 0.16); ctx.fill(); ctx.strokeStyle = C.text; ctx.lineWidth = 3; ctx.stroke(); if (g > 0.95) say(T('the day it should be'), x0 + w / 2, y1 + bh / 2 + 1, fitText(T('the day it should be'), 430, 34), C.text); });
    rise(t, a4 + 0.5, () => { const g2 = io(t, a4 + 0.7, 0.9), y2 = y1 + bh + 16, s = io(t, c1 - 0.1, 0.4); rrect(x0, y2, Math.max(4, w * g2), bh, 10); ctx.fillStyle = rgba(C.a, 0.34); ctx.fill(); ctx.strokeStyle = C.a; ctx.lineWidth = 3; ctx.stroke(); if (g2 > 0.95) say(T("the Earth's day"), x0 + w / 2, y2 + bh / 2 + 1, 34, C.text); if (s > 0) { ctx.save(); ctx.shadowColor = C.d; ctx.shadowBlur = 16 * K; ctx.fillStyle = C.d; rrect(x0 + w + 3, y2, sl * s, bh, 8); ctx.fill(); ctx.restore(); line(x0 + w + 1, y1 - 8, x0 + w + 1, y2 + bh + 8, C.text, 3, [6, 6]); } });
    rise(t, c1, () => { say(T('1 to 2 ms too long'), x0 + w + sl, 364, 46, C.d, 'right'); a61note('exaggerated', HE ? x0 - 18 : x0 + w + sl + 18, y1 + bh / 2 + 1, HE ? 'right' : 'left'); });
    const f0 = a61btw('a4', 1, 0.42), f1 = cue('a4', 2) + 0.05, f = clamp((t - f0) / (f1 - f0)), y = 424, tw = w + sl; rise(t, f0 - 0.15, () => {
      rrect(x0, y, tw, 64, 12); ctx.fillStyle = 'rgba(4,8,22,.8)'; ctx.fill(); ctx.save(); rrect(x0, y, tw, 64, 12); ctx.clip(); const n = Math.floor(48 * f); for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? mix(C.d, '#c0607a', 0.35) : C.d; ctx.fillRect(x0 + i * tw / 48, y, tw / 48 - 1.2, 64); } ctx.restore(); rrect(x0, y, tw, 64, 12); ctx.strokeStyle = f >= 1 ? C.star : C.text; ctx.lineWidth = 3.5; ctx.stroke();
      const xa = HE ? x0 + tw : x0, da = HE ? 'right' : 'left', xb = HE ? x0 : x0 + tw, db = HE ? 'left' : 'right'; say(T('day') + ' ' + Math.max(1, Math.round(600 * f)), xa, y + 104, 44, C.text, da); if (f >= 1) rise(t, f1, () => a61val('1', 'second', xb, y + 112, 76, C.star, db, 0.55), 20, 0.3);
      rise(t, a61btw('a4', 1, 0.47), () => say(T('under 2 years'), xa, y + 152, 38, C.text, da), 14, 0.3);
    });
  }
}
function a61days(t) { chase({ lat: 30, lon: 20, hdg: 62, r: 1.2, u: 0.0075 * t, cam: [3.2, 3.55, 5.6], fov: 40, sun: [0.42, 0.34, -0.72], sat: false }); shade(0.40, 'all'); }
function a61daysTop(t) {
  const n = 6, w = 128, x0 = 206, ya = 104, yb = 292, h = 74, c0 = cue('a5', 0) - 0.2, st = a61btw('a5', 0, 0.42), c1 = cue('a5', 1) - 0.35, c2 = cue('a5', 2) - 0.2, m = io(t, c1, 0.6), slow = [5, 13, 26, 43, 64, 90], sum = (k) => { let s = 0; for (let i = 0; i < k; i++) s += mixN(w + slow[i], w + 16, m); return s; };
  clockFace(118, ya + h / 2, 50, a61UTC + t, { col: C.text, sc: C.text }); globeStill('a61day', 118, yb + h / 2, 50, { cam: [0.3, 0.7, 3.2], sun: [0.4, 0.3, 0.8], spin: -1.2 });
  for (let i = 0; i < n; i++) {
    const g = u01(t, S('a5') + 0.25 + i * 0.07, 0.35); if (g > 0) grp(g, () => { rrect(x0 + i * w + 2, ya, w - 4, h, 10); ctx.fillStyle = 'rgba(40,48,70,.82)'; ctx.fill(); ctx.strokeStyle = C.text; ctx.lineWidth = 3; ctx.stroke(); say(T('day') + ' ' + (i + 1), x0 + (i + 0.5) * w, ya + h / 2 + 1, 32, C.text); });
    const q = u01(t, c0 + 0.1 + i * 0.16, 0.35), a = x0 + sum(i), b = x0 + sum(i + 1); if (q > 0) grp(q, () => { rrect(a + 2, yb, b - a - 4, h, 10); ctx.fillStyle = 'rgba(28,66,98,.88)'; ctx.fill(); ctx.strokeStyle = C.a; ctx.lineWidth = 3; ctx.stroke(); say(T('day') + ' ' + (i + 1), (a + b) / 2, yb + h / 2 + 1, 32, C.text); });
    const p = u01(t, c2 - 0.1 + i * 0.13, 0.3); if (p > 0) { const xi = x0 + (i + 1) * w, xe = x0 + sum(i + 1), y = 235; line(xi, ya + h + 4, xi, y + 18, rgba(C.text, 0.8 * p), 2.5, [5, 6]); line(xe, y - 18, xe, yb - 4, rgba(C.a, 0.9 * p), 2.5, [5, 6]); ctx.save(); ctx.shadowColor = C.d; ctx.shadowBlur = 12 * K; ctx.fillStyle = C.d; ctx.fillRect(xi, y - 14, (xe - xi) * p, 28); ctx.restore(); }
  }
  const a = 1 - lin(t, c1 - 0.05, 0.3); if (a > 0) grp(a, () => rise(t, c0 + 0.5, () => { const wt = say(T('keeps slowing down'), 640, 470, 66, C.text); strikeOut(640 - wt / 2 - 18, 640 + wt / 2 + 18, 472, lin(t, st, 0.3), C.d); }));
  rise(t, c1 + 0.2, () => say(T('already slow'), 640, 456, 66, C.star)); rise(t, c2, () => say(T('falls behind every day'), 640, 536, 46, C.d)); a61note('exaggerated', 1216, ya + h / 2 + 1, 'right');
}

/* ------------------------------------------------------------------ B · the atomic clock and the compromise */
function a61tai(t) { skyBack(t, { key: 3 }); a61glow(X(300), 352, 460, '#2b5fb8', 0.30); }
function a61taiTop(t) {
  const c = cue('b1', 0) - 0.2, n0 = cue('b1', 1) - 0.15, n1 = a61btw('b1', 1, 0.62), al = cue('b1', 2) - 0.15, ax = X(300), cx = X(1010), cy = 296, u = u01(t, S('b1') - 0.35, 0.8);
  a61name(t, c, 2, 'TAI', 'atomic time', C.text); grp(u, () => a61atom(ax, 352, 190 * (0.85 + 0.15 * u), t)); rise(t, a61btw('b1', 1, 0.48), () => say(T('cesium'), ax, 574, 38, C.ice));
  const w = u01(t, cue('b1', 0) + 0.8, 0.6), tick = t < n1 ? 0 : 1 + Math.max(0, Math.floor((t - n1))), f = t < n1 ? 9 : t - n1 - Math.floor(t - n1), jump = tick === 0 ? 0 : tick - 1 + spring(clamp(f / 0.16));
  if (w > 0) { grp(w, () => { a61wave(ax + SX(205), cx - SX(166), cy, 40, 46, SX(1) * t * 16, C.ice, 5); clockFace(cx, cy, 150, a61UTC + jump, { col: C.text, sc: C.star }); if (tick > 0 && f < 0.5) circle(cx, cy, 150 + 40 * f, rgba(C.star, 0.8 * (1 - f * 2)), 6); }); }
  rise(t, n0, () => { const p = clamp((t - n0) / (n1 - n0)), v = Math.floor(9192631770 * p); say(v.toLocaleString('en-US'), X(836), 502, 82, C.star); if (t < n1) say(T('cycles'), X(836), 568, 40, C.text); else { const s1 = T('cycles'), s2 = T('one second'), w1 = measure(s1, F.SN(40)), w2 = measure(s2, F.SN(40)), W0 = w1 + w2 + 70, l = X(836) - W0 / 2; say(s1, HE ? l + W0 : l, 568, 40, C.text, AL('left')); say('=', HE ? l + w2 + 35 : l + w1 + 35, 567, 44, C.text); say(s2, HE ? l : l + W0, 568, 40, C.star, AL('right')); } });
  rise(t, al, () => say(T('always'), X(668), 190, 58, C.star));
}
function a61drift(t) {                                        // 1958 to today: the atomic clock runs on, the Earth falls behind
  const p = mixN(1958, a61NOW, io(t, S('b2') + 0.9, cue('b2', 1) - 0.1 - S('b2') - 0.9)), v = a61VF, g = a61XY(v); skyBack(t, { key: 4 }); a61years(v, [1960, 1980, 2000, 2020]);
  const q = a61earthLine(g, 1958, Math.max(p, 1958.05)); a61under(q, g.y(0), C.d, 0.30); a61poly([[g.x(1958), g.y(0)], [g.x(p) + 2, g.y(0)]], C.text, 8); a61poly(q, C.a, 8);
  const e = q[q.length - 1]; G3.earth({ cam: [0, 9, 24], fov: 34, spin: 0.9 * t, sun: [0.3, 0.4, 0.8], sky: false, dx: e[0] - 640, dy: e[1] - 360, bloom: 0.1 }); a61atom(e[0], g.y(0), 50, t); return { e: e, p: p, g: g };
}
function a61driftTop(t, st) {
  const { e, p, g } = st, b = cue('b2', 1) - 0.1; say('TAI', e[0] + 66, g.y(0) - 2, 44, C.text, 'left'); say('UT1', e[0] + 66, e[1], 44, C.a, 'left');
  say(String(Math.floor(p)), 116, 486, 92, rgba(C.text, 0.85), 'left'); const x = e[0] - 78; if (t > b - 0.3) a61span(x, g.y(0) + 12, e[1] - 12, C.star, io(t, b - 0.25, 0.5), 7); rise(t, b, () => a61val('37', 'seconds', x - 34, 300, 142, C.star, 'right', 0.40));
}
function a61utc(t) { const u = t - S('b3'); G3.earth({ cam: G3.ll(33, 14 + 1.2 * u, 2.75), fov: 36, sun: G3.ll(-22, -150 + 1.2 * u), sky: 'still', skyKey: 2, dx: 0, dy: 20 }); shade(0.08 + 0.44 * io(t, cue('b3', 1) - 0.4, 0.6), 'all'); }
function a61utcTop(t) {
  const c1 = cue('b3', 1) - 0.25, c2 = cue('b3', 2) - 0.2, u = u01(t, S('b3') + 0.35, 0.7), y = 330, s = Math.floor(t) + spring(clamp((t % 1) / 0.16)); shade(0.5, 'top'); a61name(t, cue('b3', 0) - 0.25, 3, 'UTC', 'the time the world lives by', C.star);
  const p = io(t, c1, 0.7), ex = X(196), ax = X(1084); if (p > 0) grp(p, () => { line(ex + SX(104), y, 640 - SX(174), y, rgba(C.a, 0.8), 5, [4, 14], HE ? t * 26 : -t * 26); line(ax - SX(116), y, 640 + SX(174), y, rgba(C.text, 0.5), 5, [4, 14], HE ? t * 26 : -t * 26); globeStill('a61day', ex, y, 92, { cam: [0.3, 0.7, 3.2], sun: [0.4, 0.3, 0.8], spin: -1.2 }); say('UT1', ex, y + 132, 44, C.a); a61atom(ax, y, 100, t); say('TAI', ax, y + 132, 44, C.text); });
  grp(clamp(u * 1.5), () => { clockFace(640, y, 158 * (0.85 + 0.15 * u), a61UTC + s, { col: C.star }); if (t > c2 && t % 1 < 0.5) circle(640, y, 158 + 44 * (t % 1), rgba(C.star, 0.8 * (1 - 2 * (t % 1))), 6); });
  rise(t, c1 + 0.05, () => say(T('a compromise'), 640, 556, 60, C.star)); if (t > c2) { glowArrow(ax - SX(120), y, 640 + SX(176), y, C.text, 8, io(t, c2, 0.4)); rise(t, c2 + 0.05, () => fitLines(T('atomic second'), F.SN(34), 170).forEach((l, i, A) => say(l, (ax + SX(-120) + 640 + SX(176)) / 2, y - 38 - (A.length - 1 - i) * 40, 34, C.text))); }
}
// b4 and b5: the staircase, first eight years from close by, then the whole of it
function a61leap(t) {
  const z = io(t, S('b5') - 0.45, 0.95), v = a61mixV(a61VZ, a61VF, z), g = a61XY(v), l0 = cue('b4', 0) - 0.05, e4 = E('b4') - 0.5, n0 = S('b5'), n1 = Math.max(cue('b5', 0) + 0.75, n0 + 0.8), p = t < l0 ? mixN(1971.85, 1972.5, lin(t, S('b4') - 0.2, l0 - S('b4') + 0.2)) : t < e4 ? mixN(1972.5, 1979.5, (t - l0) / (e4 - l0)) : t < n0 ? 1979.5 : mixN(1979.5, a61NOW, io(t, n0, n1 - n0));
  skyBack(t, { key: 4 }); a61years(v, [1972, 1973, 1974, 1975, 1976, 1977, 1978, 1979], 1 - lin(z, 0, 0.35)); a61years(v, [1960, 1980, 2000, 2020], lin(z, 0.6, 0.4));
  const y0 = mixN(1971.6, 1958, z), E1 = a61earthLine(g, y0, Math.max(p, y0 + 0.1)), full = a61earthLine(g, y0, Math.min(v.yb, z > 0.5 ? p : 1980)), band = 1 - lin(z, 0.1, 0.5);
  a61clip(v, () => {
    if (band > 0) { const b = io(t, cue('b4', 1) - 0.3, 0.5), dy = 0.9 * (v.y1 - v.y0) / (v.sb - v.sa); ctx.save(); ctx.globalAlpha *= band; ctx.fillStyle = rgba(C.a, 0.10 + 0.16 * b); ctx.beginPath(); full.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1] - dy) : ctx.moveTo(q[0], q[1] - dy))); full.slice().reverse().forEach((q) => ctx.lineTo(q[0], q[1] + dy)); ctx.closePath(); ctx.fill(); if (b > 0) [-dy, dy].forEach((d) => a61poly(full.map((q) => [q[0], q[1] + d]), rgba(C.a, 0.8 * b), 2.5, [9, 9])); ctx.restore(); }
    if (z > 0) a61poly([[g.x(1958), g.y(0)], [g.x(Math.max(p, 1980)), g.y(0)]], C.text, 8);
    a61poly(band > 0 && z < 0.5 ? full : E1, rgba(C.a, z > 0.5 ? 0.75 : 1), mixN(7, 4.5, z)); a61poly(a61stairs(g, y0, p), C.star, mixN(10, 7, z));
  });
  return { v: v, g: g, p: p, z: z, l0: l0 };
}
function a61leapTop(t, st) {
  const { g, p, z, l0 } = st, k4 = 1 - lin(t, S('b5') - 0.50, 0.3);
  if (k4 > 0) grp(k4, () => {
    a61LEAP.slice(0, 9).forEach((l, i) => { if (p >= l) { const x = g.x(l), u = clamp((p - l) / 0.35), top = g.y(10 + i); say('+1', x + 36, top + 16 - 10 * (1 - eo3(u)), 36, C.star); if (u < 1) circle(x, (top + g.y(11 + i)) / 2, 20 + 40 * u, rgba(C.star, 0.8 * (1 - u)), 5); } });
    const on = t > l0, s = on ? '23:59:60' : '23:59:59'; rise(t, S('b4') + 0.1, () => { glass(722, 78, 440, 124, { a: 0.92, edge: on ? C.star : undefined, lw: on ? 4 : 1.5 }); say(s, 942, 142, 86, on ? C.star : C.text, 'center', { shadow: on ? 26 : 0 }); }); rise(t, l0 + 0.1, () => say(T('leap second'), 942, 238, 40, C.star));
    say('UTC', 224, 58, 42, C.star, 'left'); say('UT1', 96, 196, 42, C.a, 'left');
    const c = cue('b4', 1) - 0.65; const xr = HE ? 372 : 96, al = HE ? 'right' : 'left'; rise(t, c, () => { say(T('at most'), xr, 398, 36, C.text, al); a61val('0.9', 'seconds', HE ? xr : xr - 4, 470, 104, C.a, al, 0.42); }); if (t > c + 0.2) { const x = g.x(1974.62), y = g.y(a61ut1(1974.62)); a61span(x, y, g.y(a61ut1(1974.62) + 0.9), C.text, io(t, c + 0.2, 0.4), 5); glowArrow(HE ? 396 : 330, HE ? 444 : 418, x - 14, y + 62, C.a, 5, io(t, c + 0.3, 0.4)); }
    rise(t, c + 0.3, () => say(T('from the Earth'), xr, 546, 36, C.text, al));
  });
  if (z < 0.6) return; const y0 = g.y(0), n = a61steps(p), f = io(t, a61btw('b5', 0, 0.72), 0.7), X1 = 1124, bw = 30, c1 = cue('b5', 1) - 0.15, c2 = cue('b5', 2) - 0.15;
  grp(lin(z, 0.6, 0.4), () => {
    say('TAI', 100, y0 - 34, 44, C.text, 'left'); say('UTC', 652, g.y(33) + 44, 44, C.star, 'right'); say('UT1', 96, g.y(9), 40, C.a, 'left');
    const nx = mixN(760, 1204, f), ny = mixN(272, (g.y(10) + g.y(37)) / 2, f), ns = mixN(150, 60, f); say(String(n), nx, ny, ns, C.star); grp(1 - lin(f, 0, 0.3), () => say(T('leap seconds'), 760, 372, 42, C.text));
    const fb = io(t, a61btw('b5', 0, 0.72) + 0.5, 0.5); if (fb > 0) { const h = (g.y(37) - g.y(10)) * fb; ctx.fillStyle = rgba(C.star, 0.85); ctx.fillRect(X1, g.y(10) + 2, bw, h); for (let i = 1; i < 27; i++) if (g.y(10 + i) < g.y(10) + h) line(X1, g.y(10 + i), X1 + bw, g.y(10 + i), 'rgba(4,7,20,.65)', 1.5); }
    if (t > c1) { a61span(g.x(1972), y0 + 8, g.y(10) - 2, C.text, io(t, c1, 0.4), 6); rise(t, c1, () => { a61val('10', 'at the start', g.x(1972) + 32, 204, 84, C.text, 'left', 0.42); }); const q = io(t, c1 + 0.45, 0.5); if (q > 0) { ctx.fillStyle = rgba(C.text, 0.85 * q); ctx.fillRect(X1, y0, bw, g.y(10) - y0 - 1); say('10', 1204, (y0 + g.y(10)) / 2, 60, C.text, 'center'); } }
    if (t > c2 - 0.3) { const x = 1084; a61span(x, y0 + 6, g.y(37), C.star, io(t, c2 - 0.25, 0.55), 8); rise(t, c2, () => a61val('37', 'seconds', x - 36, 352, 150, C.star, 'right', 0.40)); }
  });
}
// b6: a minute of 61 seconds; then the last date
function a61crash(t) { skyBack(t, { key: 5 }); }
function a61crashTop(t) {
  const c = cue('b6', 0) - 0.05, x = a61btw('b6', 0, 0.30), sec = t < c - 0.55 ? 58 : t < c ? 59 : 60, s = '23:59:' + sec, bad = t > x, N = [];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) if (!(j === 1 && i > 0 && i < 4)) N.push([i, j]);
  N.forEach(([i, j], k) => { const w = 216, h = 150, px = 78 + i * 227, py = 34 + j * 190, on = u01(t, S('b6') - 0.25 + k * 0.025, 0.4), z = x + 0.25 + ((k * 7) % N.length) * 0.075, dead = t > z, fl = lin(t, z, 0.18); if (on <= 0) return; grp(on, () => {
    rrect(px, py, w, h, 14); ctx.fillStyle = dead ? '#160810' : '#0c1730'; ctx.fill(); ctx.strokeStyle = dead ? rgba(C.d, 0.8) : 'rgba(150,185,240,.45)'; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = '#1b2742'; ctx.fillRect(px + w / 2 - 18, py + h, 36, 12); ctx.fillRect(px + w / 2 - 40, py + h + 11, 80, 6);
    if (!dead) { say(s, px + w / 2, py + 48, 38, sec === 60 ? C.d : C.text, 'center', { shadow: 0 }); const r = prng(40 + k); for (let q = 0; q < 3; q++) line(px + 22, py + 88 + q * 18, px + 22 + (60 + 110 * r()), py + 88 + q * 18, rgba(C.a, 0.5), 6); }
    else { crossMark(px + w / 2, py + h / 2, 3.4, C.d); if (fl < 1) { ctx.fillStyle = 'rgba(255,220,230,' + (0.8 * (1 - fl)).toFixed(2) + ')'; ctx.fillRect(px, py, w, h); } }
  }); });
  const sh = bad && t < x + 0.5 ? 9 * Math.sin((t - x) * 70) * (1 - (t - x) / 0.5) : 0, X0 = 640 - 345 + sh, Y0 = 178, on = u01(t, S('b6') - 0.2, 0.4); grp(on, () => {
    glass(X0, Y0, 690, 254, { a: 0.97, edge: sec === 60 ? C.d : C.star, lw: 5 }); if (bad) { ctx.save(); rrect(X0, Y0, 690, 254, 22); ctx.clip(); const r = prng(3 + Math.floor(t * 14) % 9); for (let i = 0; i < 7; i++) { ctx.fillStyle = rgba(i % 2 ? C.d : C.a, 0.12 + 0.25 * r()); ctx.fillRect(X0 + r() * 300 - 60, Y0 + r() * 250, 200 + 400 * r(), 5 + 16 * r()); } ctx.restore(); }
    const base = '23:59:', wa = measure(base, F.SN(134)), wb = measure('60', F.SN(134)), l = 640 + sh - (wa + wb) / 2; say(base, l, Y0 + 130, 134, C.text, 'left', { shadow: 0 }); say(String(sec), l + wa, Y0 + 130, 134, sec === 60 ? C.d : C.text, 'left', { shadow: sec === 60 ? 30 : 0 });
  });
}
function a61calendar(x, y, w, d, my, p) {                     // a tear-off page; p: how far the page has landed
  const h = w * 1.02; ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.4 + 0.6 * p); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 26 * K; ctx.shadowOffsetY = 10 * K; rrect(0, 0, w, h, 16); ctx.fillStyle = '#f5f1e6'; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); rrect(0, 0, w, h, 16); ctx.clip(); ctx.fillStyle = '#d9566e'; ctx.fillRect(0, 0, w, h * 0.27); ctx.restore(); [0.22, 0.78].forEach((f) => { ctx.fillStyle = '#1b2438'; rrect(w * f - 7, -12, 14, 34, 7); ctx.fill(); });
  text(d, w / 2, h * 0.60, '#1a2236', F.SN(Math.round(w * 0.50))); text(T(my), w / 2, h * 0.15, '#ffffff', F.SN(Math.round(fitText(T(my), w * 0.8, w * 0.17)))); ctx.restore();
}
function a61flat(t) {
  const v = a61VL, g = a61XY(v), n0 = a61btw('b6', 0, 0.62), n = cue('b6', 2) - 0.2, p = t < cue('b6', 1) ? mixN(2012, 2027.38, io(t, n0, cue('b6', 1) - n0 - 0.1)) : mixN(2027.38, 2041, io(t, n, 1.0)); skyBack(t, { key: 4 }); a61years(v, [2005, 2010, 2015, 2020, 2025, 2030, 2035, 2040]);
  const y27 = g.x(2027.38); a61clip(v, () => { const q = a61stairs(g, 2003, Math.min(p, 2027.38)); a61under(q, 120, C.star, 0.16); a61poly(q, C.star, 11); if (p > 2027.4) a61poly([[y27, g.y(37)], [g.x(p), g.y(37)]], C.star, 11); });
  if (t < n + 0.9) { const a = 1 - lin(t, n, 0.6), b = io(t, cue('b6', 1) + 0.1, 0.5); grp(a * b, () => a61poly([[y27, g.y(37)], [g.x(2030.5), g.y(37)], [g.x(2030.5), g.y(38) - 6], [g.x(2036), g.y(38) - 6]], rgba(C.text, 0.55), 5, [6, 12])); }
  return { g: g, p: p, x: y27, n: n };
}
function a61flatTop(t, st) {
  const { g, x, n } = st, c = cue('b6', 1) - 0.2, w = 216; say('UTC', 96, g.y(32) - 38, 46, C.star, 'left'); if (t > c) { line(x, 60 + w, x, g.y(37), C.d, 4, [10, 9]); circle(x, g.y(37), 15, C.d, 6); a61calendar(x - w / 2, 46, w, '20', 'May 2027', u01(t, c, 0.45)); }
  rise(t, n, () => { const s = T('no more leap seconds'); fitLines(s, F.SN(46), 330).forEach((l, i, A) => say(l, 1044, 356 + (i - (A.length - 1) / 2) * 58, 46, C.star)); });
}
// b7: not London's clock, but the atomic clock moved by whole seconds
function a61london(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#060b22'); g.addColorStop(0.62, '#1f2c5a'); g.addColorStop(1, '#4a4668'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); STARS.forEach((s) => { if (s.y < 330) dot(s.x, s.y, s.r, rgba('#ffffff', s.a * 0.8)); });
  const x = X(410), rnd = prng(66); ctx.fillStyle = '#0c1330'; let px = -20; while (px < W + 20) { const w = 40 + rnd() * 90, h = 90 + rnd() * 130; ctx.fillRect(px, 640 - h, w, h + 90); for (let i = 0; i < 9; i++) if (rnd() > 0.45) { ctx.fillStyle = 'rgba(255,214,140,.5)'; ctx.fillRect(px + 6 + rnd() * (w - 16), 640 - h + 12 + rnd() * (h - 20), 5, 7); ctx.fillStyle = '#0c1330'; } px += w + 3; }
  const st = '#c9a469', dk = '#5b452a', b = 196; a61glow(x, 250, 330, '#ffcf7a', 0.34); const gr = ctx.createLinearGradient(x - b / 2, 0, x + b / 2, 0); gr.addColorStop(0, '#6f5532'); gr.addColorStop(0.45, st); gr.addColorStop(1, '#5a4427'); ctx.fillStyle = gr;
  ctx.fillRect(x - b * 0.42, 360, b * 0.84, 360); ctx.fillRect(x - b / 2, 154, b, 206); ctx.fillStyle = dk; for (let i = 0; i < 6; i++) ctx.fillRect(x - b * 0.36 + i * b * 0.133, 392, b * 0.055, 330); ctx.fillRect(x - b / 2 - 8, 352, b + 16, 13); ctx.fillRect(x - b / 2 - 8, 146, b + 16, 13);
  ctx.fillStyle = '#33405c'; ctx.beginPath(); ctx.moveTo(x - b / 2, 146); ctx.lineTo(x - b * 0.27, 84); ctx.lineTo(x + b * 0.27, 84); ctx.lineTo(x + b / 2, 146); ctx.closePath(); ctx.fill(); ctx.fillStyle = st; ctx.fillRect(x - b * 0.25, 56, b * 0.5, 28); ctx.fillStyle = '#33405c'; ctx.beginPath(); ctx.moveTo(x - b * 0.27, 57); ctx.lineTo(x, -40); ctx.lineTo(x + b * 0.27, 57); ctx.closePath(); ctx.fill();
  const r = 84, y = 256; a61glow(x, y, 190, '#ffe6a8', 0.6); dot(x, y, r + 7, '#2b2113'); dot(x, y, r, '#fff3cf'); for (let i = 0; i < 12; i++) { const a = i * 30 * D2R; line(x + (r - 17) * Math.sin(a), y - (r - 17) * Math.cos(a), x + (r - 6) * Math.sin(a), y - (r - 6) * Math.cos(a), '#1c2338', i % 3 ? 4 : 8); } const h1 = (8.5 / 12) * 360 * D2R, m1 = 180 * D2R; line(x, y, x + 44 * Math.sin(h1), y - 44 * Math.cos(h1), '#1c2338', 9); line(x, y, x + 68 * Math.sin(m1), y - 68 * Math.cos(m1), '#1c2338', 6); dot(x, y, 7, '#1c2338');
}
function a61londonTop(t) {
  const c = cue('b7', 0) - 0.15, x = X(850), y = 290; rise(t, S('b7') + 0.2, () => head('UTC', x, 170, 156, C.star));
  rise(t, c, () => { head(T('London'), x, 424, 170, C.text); const d = u01(t, c + 0.1, 0.35), q = lin(t, c + 0.35, 0.25); [-16, 16].forEach((k) => line(x - 40 * d, y + k, x + 40 * d, y + k, C.text, 11)); if (q > 0) line(x - 26, y + 46, x - 26 + 52 * q, y + 46 - 92 * q, C.d, 11); });
}
function a61twin(t) { skyBack(t, { key: 6 }); }
function a61twinTop(t) {
  const c = cue('b7', 1) - 0.2, w = cue('b7', 2) - 0.2, y = 286, r = 192, f = t - Math.floor(t), s = Math.floor(t) - 60 + spring(clamp(f / 0.16)), ax = X(286), ux = X(994), sec = a61UTC + s, p = io(t, w, 0.7), u = sec % 60;
  rise(t, c, () => { a61glow(ax, y, 330, '#4f8fe8', 0.2); clockFace(ax, y, r, sec + 37, { col: C.text, sc: C.text }); say('TAI', ax, y + r + 46, 58, C.text); clockFace(ux, y, r, sec, { col: C.star, sc: C.star }); if (p > 0) a61wedge(ux, y, r, u, u + 37 * p, C.star); say('UTC', ux, y + r + 46, 58, C.star); [ax, ux].forEach((x) => { if (f < 0.5) circle(x, y, r + 34 * f, rgba(C.star, 0.75 * (1 - 2 * f)), 6); }); });
  rise(t, c + 0.35, () => { grp(1 - lin(t, w - 0.32, 0.25), () => { [[640 - 88, Math.min(ax, ux) + 176], [640 + 88, Math.max(ax, ux) - 176]].forEach(([a, b]) => line(a, 200, b, 200, rgba(C.ice, 0.85), 5, [4, 13], -t * 30)); a61atom(640, 200, 78, t); fitLines(T('the same ticks'), F.SN(44), 220).forEach((l, i, A) => say(l, 640, 350 + (i - (A.length - 1) / 2) * 54, 44, C.text)); }); });
  rise(t, w, () => { say('37', 640, y - 44, 158, C.star); fitLines(T('whole seconds'), F.SN(42), 230).forEach((l, i) => say(l, 640, y + 70 + i * 50, 42, C.text)); });
}

/* ------------------------------------------------------------------ C · GPS time */
function a61gps(t) {                                          // the navigation satellites on their six orbits (26,560 km from the centre, 55 degrees), all on one clock
  const u = t - S('c1'), P = G3.earth({ cam: [2.2, 6.2, 16.5], fov: 41, spin: 0.2 + 0.10 * u, sun: [SX(0.8), 0.45, 0.6], sky: 'still', skyKey: 5, dx: SX(-262), dy: 14, bloom: 0.15 }), f = t % 1, S4 = [];
  for (let k = 0; k < 6; k++) { const O = G3.orbit(4.17, 55, k * 60, 120); G3.path3(P, O.pts, rgba(C.b, 0.55), 2.5, { back: 0.18 }); for (let j = 0; j < 4; j++) S4.push([P(O.at(j * Math.PI / 2 + k * 0.52 + 0.09 * u)), k]); }
  S4.sort((a, b) => b[0].d - a[0].d).forEach(([q, k]) => { if (q.hid) return; if (f < 0.6) circle(q.x, q.y, 10 + 24 * f / 0.6, rgba(C.c, 0.9 * (1 - f / 0.6)), 3.5); a61glow(q.x, q.y, 26, C.c, 0.55); saticon(q.x, q.y, 0.74, 0.5 + k * 0.4, C.text); });
}
function a61gpsTop(t) {
  const c = cue('c1', 0) - 0.25, c2 = cue('c1', 1) - 0.2, x = X(978); shade(0.55, 'top'); a61name(t, c, 4, 'GPS time', "the satellites' clock", C.c);
  rise(t, c + 0.1, () => clockFace(x, 258, 104, a61UTC + 18 + Math.floor(t) + spring(clamp((t % 1) / 0.16)), { col: C.c, sc: C.c }));
  rise(t, c2, () => {                                          // its line runs straight on beside the steps of UTC
    const L = x - 225, p = io(t, c2 + 0.1, 0.9), y1 = 470, y2 = 502; glass(L - 14, 386, 478, 206, { a: 0.86 }); say('GPS', L + 8, y1, 34, C.c, 'left'); glowLine(L + 96, y1, L + 440, y1, C.c, 8, p); say('UTC', L + 8, y2 + 16, 34, C.star, 'left');
    const q = [[L + 96, y2]]; for (let i = 1; i <= 5; i++) { q.push([L + 96 + i * 57, y2 + (i - 1) * 14]); q.push([L + 96 + i * 57, y2 + i * 14]); } q.push([L + 440, y2 + 70]); ctx.save(); ctx.beginPath(); ctx.rect(L, 400, 96 + 350 * p, 190); ctx.clip(); a61poly(q, C.star, 6); ctx.restore();
  });
  rise(t, a61btw('c1', 1, 0.32), () => say(T('no leap seconds'), x, 424, 42, C.text));
}
// c2 and c3: born on UTC in 1980, straight from then on; then the three clocks of today, close by
function a61gline(t) {
  const z = io(t, S('c3') - 0.25, 1.1), v = a61mixV(a61VF, a61VN, z), g = a61XY(v), end = mixN(a61NOW, 2030, z), b = cue('c2', 0) + 0.35, p = mixN(1980.02, a61NOW, io(t, b, cue('c2', 1) - b - 0.1)); skyBack(t, { key: 4 }); a61years(v, [1960, 2000, 2020], 1 - lin(z, 0, 0.3)); a61years(v, [1980], 1 - lin(t, cue('c2', 0) - 0.15, 0.3));
  a61clip(v, () => { const q = a61stairs(g, 1958, end); if (z < 1) grp(1 - z, () => a61under(q, g.y(0), C.star, 0.14)); a61poly([[g.x(1958), g.y(0)], [g.x(end), g.y(0)]], C.text, 8); a61poly(q, C.star, 7 + z); if (t > b) a61poly([[g.x(1980.02), g.y(19)], [g.x(z > 0 ? end : p), g.y(19)]], C.c, 9); });
  return { g: g, z: z, p: p, b: b };
}
function a61glineTop(t, st) {
  const { g, z, p, b } = st, k = 1 - lin(t, S('c3') - 0.35, 0.3), c0 = cue('c2', 0) - 0.15, c1 = cue('c2', 1) - 0.15; if (k > 0) grp(k, () => {
    say('TAI', 100, g.y(0) - 34, 44, C.text, 'left'); say('UTC', 652, g.y(33) + 44, 44, C.star, 'right'); const x = g.x(1980.02), y = g.y(19);
    if (t > c0) { const u = u01(t, c0, 0.4); line(x, y, x, y + (g.y(38.5) - y) * u, rgba(C.c, 0.8), 4, [9, 9]); pulse(x, y, t, C.c, 40); rise(t, c0, () => { rrect(x - 74, g.y(38.5) - 6, 148, 66, 14); ctx.fillStyle = 'rgba(5,24,24,.96)'; ctx.fill(); ctx.strokeStyle = C.c; ctx.lineWidth = 3; ctx.stroke(); say('1980', x, g.y(38.5) + 28, 54, C.c, 'center', { shadow: 0 }); }); }
    if (t > b) say('GPS', g.x(p) + 22, y, 46, C.c, 'left'); if (t > c1 - 0.2) { const xx = mixN(g.x(1986), g.x(2006), io(t, c1 + 0.2, E('c2') - c1 - 0.9)); a61span(xx, g.y(0) + 8, y - 8, C.star, io(t, c1 - 0.2, 0.45), 7); rise(t, c1, () => a61val('19', 'seconds', xx + 34, (g.y(0) + y) / 2, 118, C.star, 'left', 0.42)); }
  });
  if (z < 0.7) return; const y0 = g.y(0), yg = g.y(19), yu = g.y(37), c3 = cue('c3', 0) - 0.15, n19 = a61btw('c3', 0, 0.28), c4 = cue('c3', 1) - 0.15;
  grp(lin(z, 0.7, 0.3), () => {
    [['TAI', '08:30:37', y0, C.text, c3], ['GPS', '08:30:18', yg, C.c, n19], ['UTC', '08:30:00', yu, C.star, c3]].forEach(([n, s, y, col, t1]) => { const w = 408, x = 1002; glass(x - w / 2, y - 46, w, 92, { a: 0.97, edge: hx(col, 'ee'), lw: 3 }); say(n, x - w / 2 + 24, y + 1, 44, col, 'left', { shadow: 0 }); grp(u01(t, t1, 0.4), () => { say(s.slice(0, 6), x + 80, y + 1, 48, rgba(C.text, 0.8), 'right', { shadow: 0 }); say(s.slice(6), x + 82, y + 1, 48, col, 'left', { shadow: 0 }); }); });
    a61span(232, y0 + 8, yu - 8, C.text, io(t, c3 - 0.1, 0.5), 8); rise(t, c3, () => say('37', 198, (y0 + yg) / 2, 128, C.text, 'right'));
    a61span(392, y0 + 8, yg - 8, C.c, io(t, n19 - 0.15, 0.45), 8); rise(t, n19 - 0.05, () => { line(286, (y0 + yg) / 2, 330, (y0 + yg) / 2, C.text, 9); say('19', 426, (y0 + yg) / 2, 128, C.c, 'left'); });
    if (t > c4 - 0.2) glowArrow(392, yu - 8, 392, yg + 8, C.star, 11, io(t, c4 - 0.2, 0.5)); rise(t, c4, () => { [-12, 12].forEach((d) => line(286, (yg + yu) / 2 + d, 330, (yg + yu) / 2 + d, C.text, 9)); a61val('18', 'seconds', 426, (yg + yu) / 2 - 16, 136, C.star, 'left', 0.38); }); rise(t, a61btw('c3', 1, 0.36), () => say(T('ahead of UTC'), HE ? 426 + measure('18', F.SN(136)) + 136 * 0.17 + measure(T('seconds'), F.SN(136 * 0.38)) : 430, yu - 40, 38, C.text, AL('left')));
  });
}
// c4: 18 seconds of flight between the picture and the target
function a61miss(t) {
  const c = cue('c4', 0) - 0.05, f = clamp((t - c - 0.35) / 1.55), x = mixN(214, 1066, f); chase({ lat: 38, lon: 8, hdg: 80, r: 1.2, u: 0.0075 * (t - c), cam: [3.2, 3.2, 5.6], fov: 40, sun: [0.5, 0.62, 0.45], sat: false }); shade(0.52, 'all');
  G3.sat({ cam: [3.5, 2, 7.5], fov: 34, scale: 0.42, dx: x - 640, dy: 104 - 360, sun: [0.4, 0.8, 0.6], bloom: 0.2 }); return { f: f, x: x, c: c };
}
function a61missTop(t, st) {
  const { f, x, c } = st, y = 226, a = 214, b = 1066, shot = c + 0.3, n = Math.round(18 * f), k = cue('c4', 1) - 0.1, w = 300, h = 236;
  line(a, y, b, y, rgba(C.b, 0.85), 4, [12, 10]); for (let i = 0; i <= 18; i++) { const xx = a + (b - a) * i / 18, on = f * 18 >= i && t > shot; line(xx, y - (on ? 17 : 9), xx, y + (on ? 17 : 9), on ? C.d : rgba(C.text, 0.6), on ? 6 : 3); } if (f > 0) glowLine(a, y, x, y, C.d, 8);
  const fl = t - shot; if (fl > 0 && fl < 0.5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; a61glow(a, 128, 190, '#ffffff', 0.9 * (1 - fl / 0.5)); ctx.restore(); }
  const cardAt = (cx, sx, sy, col, s, a0, br) => { if (a0 <= 0) return; grp(a0, () => { clipCard(cx - w / 2, 272, w, h, () => { ctx.filter = br; ctx.drawImage(IMG.port, sx, sy, 480, 378, cx - w / 2, 272, w, h); ctx.filter = 'none'; }, { edge: col, lw: 4, r: 16 }); line(cx, y + 18, cx, 270, col, 3); a61cross(cx, 272 + h / 2, 22, col, 5); say(T(s), cx, 272 + h + 40, 40, col); }); };
  cardAt(b, 700, 560, C.c, 'the target', u01(t, S('c4') - 0.1, 0.5), 'none'); cardAt(a, 1130, 740, C.d, 'the picture', u01(t, shot + 0.05, 0.35), 'brightness(1.6)');
  if (t > shot) rise(t, shot + 0.1, () => a61val(String(n), 'seconds', 640, 316, 76, C.star, 'center', 0.46)); if (t > k) rise(t, k, () => a61val(String(Math.round(127 * f)), 'km', 640, 440, 156, C.d, 'center', 0.44));
}
// c5: ten bits
function a61bits(t) { chase({ lat: 12, lon: -30, hdg: 62, r: 1.2, u: 0.0075 * t, cam: [3.2, 3.35, 5.6], fov: 40, sun: [0.5, 0.62, 0.45], dx: SX(-392), dy: -238, sat: { scale: 0.42 } }); shade(0.30, 'all'); }
function a61bitsTop(t) {
  const c0 = cue('c5', 0) - 0.15, c1 = cue('c5', 1) - 0.05, k0 = S('c5') + 0.5, k1 = c1 - 0.5, v = t < k1 ? Math.floor(1023 * Math.pow(lin(t, k0, k1 - k0), 2.4)) : t < c1 ? 1023 : Math.floor((t - c1) / 0.7), w = 96, gp = 12, x0 = 640 - (10 * w + 9 * gp) / 2, y = 330, h = 122, fl = clamp(1 - (t - c1) / 0.5);
  rise(t, S('c5') + 0.05, () => {
    glass(70, 204, 1140, 382, { a: 0.90 }); say(T('the week number'), X(112), 264, 44, C.text, AL('left'), { shadow: 0 }); const full = v === 1023; say(v.toLocaleString('en-US'), X(1168), 266, 92, full ? C.star : t > c1 && t < c1 + 2.5 ? C.d : C.text, AL('right'), { shadow: full ? 24 : 0 });
    for (let i = 0; i < 10; i++) { const on = (v >> (9 - i)) & 1, x = x0 + i * (w + gp), z = u01(t, c0 + i * 0.03, 0.35) * (1 - lin(t, c0 + 0.7, 0.5)); rrect(x, y, w, h, 14); if (on) { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ffe39b'); g.addColorStop(1, '#e2a13b'); ctx.fillStyle = g; } else ctx.fillStyle = '#0b1329'; ctx.fill(); ctx.strokeStyle = z > 0 ? mix('#5d6f96', C.star, z) : on ? '#ffe9b5' : '#5d6f96'; ctx.lineWidth = 3 + 4 * z; ctx.stroke(); say(on ? '1' : '0', x + w / 2, y + h / 2 + 3, 74, on ? '#2a1a02' : 'rgba(182,190,204,.55)', 'center', { shadow: 0 }); }
    if (t > c1 && fl > 0) { ctx.fillStyle = rgba(C.d, 0.55 * fl); rrect(x0 - 12, y - 12, 10 * w + 9 * gp + 24, h + 24, 20); ctx.fill(); }
    const m = 1 - lin(t, c1 - 0.2, 0.2); rise(t, c0, () => grp(m, () => say(T('10 bits'), 640, 522, 64, C.star))); rise(t, c1, () => { const q = 1 - lin(t, a61btw('c5', 1, 0.2), 0.25); grp(q, () => say(T('back to 0'), 640, 522, 64, C.d)); });
    rise(t, a61btw('c5', 1, 0.27), () => { const u = io(t, cue('c5', 2) - 0.4, 0.5); a61val('1,024', 'weeks', mixN(640, X(350), u), 520, 84, C.star, 'center', 0.46); }); rise(t, cue('c5', 2) - 0.15, () => say(T('almost 20 years'), X(876), 524, fitText(T('almost 20 years'), 480, 58), C.text));
  }, 40);
}
// c6: the scale runs on, the number that is broadcast falls to zero
function a61roll(t) { skyBack(t, { key: 7 }); }
function a61rollTop(t) {
  const x0 = 80, x1 = 990, y0 = 74, y1 = 520, XX = (y) => x0 + (y - 1980) / 60 * (x1 - x0), YY = (w) => y1 - w / 3140 * (y1 - y0), WK = 7 / 365.25, r = [1, 2, 3].map((k) => 1980.02 + k * 1024 * WK), wk = (y) => (y - 1980.02) / WK, c = [0, 1, 2, 3].map((k) => cue('c6', k) - 0.15), n0 = S('c6') + 0.10;
  const p = t < c[1] - 0.2 ? mixN(1980.02, a61NOW, io(t, n0, c[0] + 0.75 - n0)) : mixN(a61NOW, 2040, io(t, c[1] - 0.2, 0.9)), sc = u01(t, c[2], 0.4), fo = u01(t, c[3], 0.4), dimS = 1 - 0.5 * fo, dimF = 1 - 0.6 * sc * (1 - fo);
  line(x0, y1, x1, y1, 'rgba(170,195,240,.6)', 3); line(x0, YY(1024), x1, YY(1024), 'rgba(170,195,240,.22)', 2, [6, 8]); say('1,024', x0 + 8, YY(1024) - 22, 28, C.ink2, 'left');
  grp(dimS, () => { const a = [XX(1980.02), YY(0)], q = Math.min(p, a61NOW); a61poly([a, [XX(q), YY(wk(q))]], C.c, 8 + 4 * sc * (1 - fo)); if (p > a61NOW) a61poly([[XX(a61NOW), YY(wk(a61NOW))], [XX(p), YY(wk(p))]], C.c, 7, [4, 15]); });
  grp(dimF, () => { let s = 1980.02; const w = 7 + 4 * fo; r.concat([2041]).forEach((e, i) => { if (p <= s) return; const b = Math.min(e, p), n = Math.min(b, a61NOW), o = 1024 * i, d = s > a61NOW; if (!d) a61poly([[XX(s), YY(wk(s) - o)], [XX(n), YY(wk(n) - o)]], C.d, w); if (b > a61NOW) a61poly([[XX(Math.max(s, a61NOW)), YY(wk(Math.max(s, a61NOW)) - o)], [XX(b), YY(wk(b) - o)]], C.d, w - 1, [4, 15]); if (p >= e) a61poly([[XX(e), YY(1024)], [XX(e), YY(0)]], C.d, w, e > a61NOW ? [4, 15] : undefined); s = e; }); });
  r.forEach((e, i) => { const t1 = i < 2 ? c[0] + 0.05 + i * 0.35 : c[1] + 0.35; rise(t, t1, () => { dot(XX(e), y1, 9, C.d); say(String([1999, 2019, 2038][i]), XX(e), y1 + 48, 60, C.d); }); });
  const l = u01(t, c[0] + 0.15, 0.5); grp(l * (1 - lin(t, c[2] - 0.1, 0.2)), () => { say(T('weeks that passed'), 560, 128, 38, C.c, 'right'); say(T('the number broadcast'), 600, YY(1024) - 36, 36, C.d, 'left'); });
  const y3 = 118, y4 = 396; rise(t, c[2], () => { dot(1130, y3, 40, rgba(C.c, 0.2)); checkMark(1130, y3, 3.0, C.c); say(T('the scale'), 1130, y3 + 80, 50, C.c); }); rise(t, c[3], () => { dot(1130, y4, 40, rgba(C.d, 0.2)); crossMark(1130, y4, 2.6, C.d); say(T('the format'), 1130, y4 + 72, fitText(T('the format'), 260, 46), C.d); });
}

/* ------------------------------------------------------------------ D · formats: local time, JD, MJD */
function a61local(t) {
  const u = t - S('d1'), P = G3.earth({ cam: G3.ll(20, 24 - 0.5 * u, 3.5), fov: 34, sun: G3.ll(-8, 52.5), sky: 'still', skyKey: 1, dx: SX(276), dy: 14, clouds: 0.75 }), c0 = cue('d1', 0) - 0.1, c1 = cue('d1', 1) - 0.45, c2 = cue('d1', 2) - 0.25;
  const mer = (lon, a, b) => { const q = []; for (let L = a; L <= b; L += 4) q.push(G3.ll(L, lon, 1.004)); return q; }, zone = (lon, col, al) => { if (al <= 0) return; const q = mer(lon - 7.5, -72, 72).concat(mer(lon + 7.5, -72, 72).reverse()).map(P); ctx.save(); ctx.fillStyle = rgba(col, al); ctx.beginPath(); q.forEach((v, i) => (i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y))); ctx.closePath(); ctx.fill(); ctx.restore(); };
  const s = io(t, c2, 0.5), w = io(t, c1 + 0.35, 0.4), p0 = io(t, c0, 0.7); zone(0, C.star, 0.30 * p0); zone(30, C.b, 0.42 * w * (1 - s)); zone(45, C.b, 0.42 * s);
  for (let k = 0; k <= 3; k++) G3.path3(P, mer(k * 15, -72, 72), k ? rgba(C.text, 0.65) : C.star, k ? 2.5 : 6, { p: k ? io(t, c1 - 0.6 + k * 0.1, 0.6) : p0, back: 0, glow: k ? 0 : 8 });
  const hop = (a, b, q, str) => { if (q <= 0) return; const pt = []; for (let i = 0; i <= 16; i++) { const f = i / 16; pt.push(P(G3.ll(3 + 8 * Math.sin(Math.PI * f), a + (b - a) * f, 1.01))); } const n = Math.max(2, Math.round(16 * q)), e = pt[n], d = pt[n - 2]; a61poly(pt.slice(0, n).map((v) => [v.x, v.y]), C.star, 6); glowArrow(d.x, d.y, e.x, e.y + 1, C.star, 6); if (q > 0.6) { const m = P(G3.ll(-1, (a + b) / 2, 1.01)); grp(lin(q, 0.6, 0.4), () => a61tag(HE ? ltr(str) : str, m.x, m.y, 32, C.star, 'center')); } };
  hop(0, 15, io(t, c1 - 0.1, 0.35), '+1'); hop(15, 30, io(t, c1 + 0.2, 0.35), '+2'); hop(30, 45, io(t, c2, 0.4), '+3');
  const i = P(G3.ll(31.6, 34.9, 1.004)); pulse(i.x, i.y, t, C.c, 34); return { i: i, u: P(G3.ll(56, 0, 1.0)), s: s, w: w, p0: p0, c1: c1, c2: c2, c0: c0 };
}
function a61localTop(t, st) {
  const { i, s, w, c0, c1, c2 } = st, L = AL('left'), xa = X(176), xb = X(452), y = 292, r = 106; shade(0.35, 'start'); rise(t, c0, () => { head(T('Local time'), X(70), 122, 104, C.text, L); say('UTC', st.u.x, st.u.y - 2, 38, C.star); });
  rise(t, c0 + 0.1, () => { a61tag(T('Israel'), i.x + 26, i.y - 26, 34, C.text, 'left'); }); const sec = a61UTC + (t - S('d1')), h = 2 * w + s;
  rise(t, c0 - 0.3, () => { clockFace(xa, y, r, sec, { col: C.star }); say('08:30', xa, y + r + 44, 54, C.text); say('UTC', xa, y + r + 92, 34, C.star); }); rise(t, c0 + 0.15, () => { clockFace(xb, y, r, sec + 3600 * h, { col: C.c }); if (h > 1.8) say(s > 0.5 ? '11:30' : '10:30', xb, y + r + 44, 54, C.text); else say('?', xb, y + r + 44, 54, C.star); say(T('Israel'), xb, y + r + 92, 34, C.c); });
  const chipAt = (x, t0, n, word, on, sun) => rise(t, t0, () => { const W1 = 254; glass(x - W1 / 2, 514, W1, 80, { a: 0.92, edge: on ? C.star : undefined, lw: on ? 3.5 : 1.5 }); const ix = x + SX(-92); if (sun) { sunGlow(ix, 554, 9, 1); } else for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; line(ix - 20 * Math.cos(a), 554 - 20 * Math.sin(a), ix + 20 * Math.cos(a), 554 + 20 * Math.sin(a), C.ice, 4); } say(T(word), x + SX(-14), 555, 29, C.text, 'center', { shadow: 0 }); say(ltr('+' + n), x + SX(84), 554, 48, C.star, 'center', { shadow: 0 }); });
  chipAt(xa, c1 + 0.4, 2, 'winter', s < 0.5, false); chipAt(xb, c2 + 0.1, 3, 'summer', s >= 0.5, true);
}
const a61EX = 51553.375;                                      // 10 January 2000, 09:00
function a61jd(t) { skyBack(t, { key: 1 }); }
function a61jdTop(t) {
  const c = [0, 1, 2].map((k) => cue('d2', k) - 0.15), e = E('d2') - 0.25, d3 = S('d3') - 0.1, u = clamp((t - c[0]) / (e - c[0])), D = a61EX - 6.4 * Math.pow(1 - u, 1.35), hot = io(t, c[2], 0.4), k = [0, 1, 2, 3].map((i) => cue('d3', i) - 0.15), z = io(t, d3, 0.7), L = AL('left');
  const sy = mixN(424, 404, z), sh = 138, XD = (grp(u01(t, S('d2') + 0.1, 0.6), () => { a61sky(60, 1220, sy, sh, D - 1.75, D + 1.75); }), (d) => 60 + (d - D + 1.75) / 3.5 * 1160);
  const pin = u01(t, c[0] - 0.1, 0.4) * (1 - z); if (pin > 0) grp(pin, () => { line(640, 372, 640, sy + sh + 14, C.star, 5); tri([622, sy - 22], [658, sy - 22], [640, sy + 4], C.star); });
  const a = 1 - lin(t, d3 - 0.15, 0.25); if (a > 0) grp(a, () => {
    let dr = null; rise(t, c[0], () => { dr = a61drum(D + 2400000.5, 7, 3, 640, 262, 106, { hot: hot }); }); rise(t, c[1], () => { const wj = measure('JD', F.DISP(108)), ws = measure(T('Julian date'), F.SN(46)), W0 = wj + 26 + ws, l = 640 - W0 / 2; head('JD', HE ? l + W0 - wj : l, 142, 108, C.text, 'left'); say(T('Julian date'), HE ? l : l + wj + 26, 146, 46, C.text, 'left'); });
    if (dr) rise(t, c[2], () => { const xa = dr.mid[7] - 37, xb = dr.mid[9] + 37; line(xa, 344, xb, 344, C.star, 6); say(T('fraction of a day'), (xa + xb) / 2, 378, 38, C.star); });
  });
  if (t > d3) {
    const xp = 836, sz = 84; rise(t, d3 + 0.15, () => { a61dec('2,451,553.875', xp, 128, sz, C.text); say('JD', 250, 128, 62, C.text, 'left'); }); rise(t, k[1], () => { line(262, 218, 306, 218, C.d, 9); a61dec('2,400,000.5', xp, 218, sz, C.d); });
    const xl = xp - measure('2,451,553', F.SN(sz)), box = (x0, x1, y0, y1, u) => { if (u <= 0) return; grp(u, () => { rrect(x0, y0, x1 - x0, y1 - y0, 12); ctx.fillStyle = rgba(C.d, 0.16); ctx.fill(); ctx.strokeStyle = C.d; ctx.lineWidth = 4; ctx.stroke(); }); }, off = 1 - lin(t, k[2] - 0.35, 0.3);      // what the subtraction takes away: the two leading digits and half a day
    box(xl - 10, xl + measure('2,4', F.SN(sz)) - 1, 82, 262, u01(t, a61btw('d3', 1, 0.14), 0.35) * off); box(xp - 2, xp + measure('.5', F.SN(sz)) + 10, 172, 262, u01(t, a61btw('d3', 1, 0.64), 0.35) * off);
    const q = io(t, k[2] - 0.35, 0.4); line(240, 268, 240 + 810 * q, 268, C.text, 4); rise(t, Math.max(k[0], d3 + 0.2), () => say('MJD', 250, 326, 62, C.star, 'left')); rise(t, k[2], () => { a61dec('51,553.375', xp, 324, sz * 1.12, C.star); });
    const m = io(t, k[3], 0.35); for (let d = Math.ceil(D - 2.3); d < D + 1.7; d++) { const xm = XD(d); if (m > 0 && xm > 100 && xm < 1180) grp(m, () => { glowLine(xm, sy, xm, sy + sh + 6, C.star, 6); tri([xm - 15, sy + sh + 24], [xm + 15, sy + sh + 24], [xm, sy + sh + 2], C.star); }); }
    rise(t, k[3], () => say('MJD  ·  ' + T('changes at midnight'), 640, sy + sh + 46, 36, C.star)); 
  }
}
// d4 and d5: the worked example on one day, 1,100 px long
function a61ex(t) { skyBack(t, { key: 1 }); }
function a61exTop(t) {
  const c = [0, 1, 2].map((k) => cue('d4', k) - 0.15), e = [0, 1, 2].map((k) => cue('d5', k) - 0.15), nine = a61btw('d4', 0, 0.56), x0 = 90, w = 1100, y = 222, h = 116, xh = (v) => x0 + w * v / 24, g = u01(t, S('d4') + 0.4, 0.6), fl = 9 * io(t, e[0], 1.0), xp = 742, yn = 534, sz = 128;
  rise(t, c[0], () => { const s = T('10 January 2000'), a = u01(t, nine, 0.4), w1 = measure(s, F.SN(66)), w2 = measure('09:00', F.SN(66)), gp = 44, W0 = w1 + (w2 + gp) * a, l = 640 - W0 / 2; say(s, HE ? l + W0 - w1 : l, 122, 66, C.text, 'left'); grp(a, () => say('09:00', HE ? l : l + w1 + gp, 122, 66, C.star, 'left')); });
  grp(g, () => { a61sky(x0, x0 + w, y, h, 51553, 51554); if (fl > 0) { ctx.save(); rrect(x0, y, w, h, 18); ctx.clip(); ctx.fillStyle = rgba(C.star, 0.42); ctx.fillRect(x0, y, w * fl / 24, h); ctx.restore(); } for (let i = 1; i < 24; i++) line(xh(i), y + h - (i % 6 ? 26 : 46), xh(i), y + h, i <= fl ? '#fff3cf' : 'rgba(255,255,255,.75)', i % 6 ? 3 : 5); [0, 6, 12, 18, 24].forEach((v) => say(String(v), xh(v), y - 22, 30, C.ink2)); });
  if (t > nine) { const u = u01(t, nine, 0.5), xx = xh(9); grp(u, () => { line(xx, y - 46 + 14, xx, y + h + 8, C.star, 6); dot(xx, y - 36, 13, C.star); a61glow(xx, y - 36, 40, C.star, 0.6); }); }
  rise(t, c[1], () => { line(x0, y - 4, x0, y + h + 30, C.a, 7); dot(x0, y + h + 34, 10, C.a); grp(1 - lin(t, e[0] - 0.2, 0.25), () => say(T('midnight'), x0 - 20, y + h + 72, 40, C.a, 'left')); });
  rise(t, c[2], () => { say('MJD', xp - 452, yn + 6, 62, C.text, 'right'); say('51,553', xp, yn, sz, C.a, 'right'); }); const ar = io(t, c[2] - 0.2, 0.4) * (1 - lin(t, e[0] - 0.2, 0.25)); if (ar > 0) grp(clamp(ar * 2), () => glowArrow(x0 + 4 + measure(T('midnight'), F.SN(40)), y + h + 84, xp - 420, yn - 58, C.a, 6, ar));
  if (t > e[0]) { const u = io(t, e[0], 1.0), yb = y + h + 24; line(x0, yb, x0 + (xh(9) - x0) * u, yb, C.star, 6); line(x0 + (xh(9) - x0) * u, yb - 12, x0 + (xh(9) - x0) * u, yb + 12, C.star, 6);
    const n24 = a61btw('d5', 0, 0.42), q = io(t, e[2] - 0.95, 0.75), y2 = 414, l = x0 + 10; rise(t, e[0] + 0.1, () => say('9', l, y2, 74, C.star, 'left')); rise(t, n24, () => { say('/ 24', l + 60, y2, 74, C.text, 'left'); }); 
    rise(t, e[1], () => { say('=', l + 246, y2, 74, C.text, 'left'); grp(1 - 0.5 * q, () => say('0.375', l + 316, y2, 74, C.star, 'left')); }); if (q > 0) { const xs = l + 316 + measure('0', F.SN(74)), x = mixN(xs, xp, q), yy = mixN(y2, yn, q) - 40 * Math.sin(Math.PI * q); say('.375', x, yy, mixN(74, sz, q), C.star, 'left', { shadow: 26 }); }
    const m = io(t, e[2] - 0.05, 0.45); if (m > 0) { const xa = xp - measure('51,553', F.SN(sz)), xb = xp + measure('.375', F.SN(sz)); line(xa, yn + 56, xa + (xb - xa) * m, yn + 56, C.star, 6); circle(xp + 17, yn + 36, 22 + 30 * m, rgba(C.star, 1 - m), 5); }
  }
}
function a61book(x, y, w) {                                // an open book, seen from the front
  const h = w * 0.62; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 30 * K; ctx.shadowOffsetY = 14 * K; ctx.fillStyle = '#7a4c2a'; rrect(x - w / 2 - 14, y - h / 2 + 8, w + 28, h + 12, 14); ctx.fill(); ctx.restore();
  [-1, 1].forEach((s) => { const g = ctx.createLinearGradient(x, 0, x + s * w / 2, 0); g.addColorStop(0, '#cfc4a6'); g.addColorStop(0.12, '#f1ead6'); g.addColorStop(1, '#fbf7ea'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y - h / 2 + 14); ctx.quadraticCurveTo(x + s * w * 0.2, y - h / 2 - 14, x + s * w / 2, y - h / 2); ctx.lineTo(x + s * w / 2, y + h / 2); ctx.quadraticCurveTo(x + s * w * 0.2, y + h / 2 - 14, x, y + h / 2 + 12); ctx.closePath(); ctx.fill(); const n = 7; for (let i = 0; i < n; i++) if (s * (HE ? -1 : 1) < 0 || i === 0 || i === n - 1) { const yy = y - h * 0.34 + i * h * 0.11; line(x + s * w * 0.07, yy, x + s * w * (i % 3 === 2 ? 0.30 : 0.42), yy, 'rgba(60,50,40,.35)', w * 0.012); } });
}
function a61two(t) { skyBack(t, { key: 2 }); }
function a61twoTop(t) {
  const c = [0, 1, 2].map((k) => cue('d6', k) - 0.15), z = io(t, a61btw('d6', 0, 0.62), 0.7), x0 = 60, x1 = 1220, da = 51543.85, db = 51554.0, y = 250, h = 104, XD = (d) => x0 + (d - da) / (db - da) * (x1 - x0), xj = XD(51544.5), xm = XD(a61EX);
  if (z < 1) grp(1 - z, () => { rise(t, S('d6') + 0.55, () => { a61book(640, 340, 640); say(T('the course book'), 640, 92, 50, C.text); }); rise(t, c[0], () => say('8.875', X(640 + 162), 340, 92, '#b3304c', 'center', { shadow: 0 })); });
  if (z > 0) grp(z, () => { a61sky(x0, x1, y, h, da, db); line(xm, y - 60, xm, y + h + 26, C.star, 6); dot(xm, y - 60, 12, C.star); say(T('10 January 2000'), xm - 18, y + h + 52, 34, C.star, 'right'); say('09:00', xm - 18, y + h + 94, 34, C.star, 'right'); });
  if (z > 0) { const v = io(t, c[1] + 0.1, 0.9), y1 = y - 34; if (t > c[1]) { rise(t, c[1], () => { line(xj, y - 60, xj, y + h + 26, C.a, 6); dot(xj, y - 60, 12, C.a); say('J2000', xj - 26, y + h + 56, 50, C.a, 'left'); say(T('noon, 1 January 2000'), xj - 26, y + h + 100, 32, C.text, 'left'); }); glowArrow(xj + 8, y1, xm - 10, y1, C.a, 8, v); }
    const w0 = a61btw('d6', 0, 0.62); if (t > w0) grp(io(t, w0, 0.7), () => { const n = lin(t, c[2] - 0.1, 0.4), cx = mixN(640, HE ? 800 : 480, eio3(n)); a61val('8.875', 'days', cx, 132, 110, C.a, 'center', 0.44); if (n > 0) rise(t, c[2], () => { const s = T('not the MJD'), xx = HE ? 330 : 940; say(s, xx, 140, 56, C.d); }); }); }
  if (t > c[2]) { const q = io(t, c[2] + 0.1, 0.8), yy = 508; rise(t, c[2], () => { line(xm, y + h + 26, xm, yy + 14, C.star, 4, [8, 8]); glowArrow(76, yy, xm - 6, yy, C.star, 9, q); [0, 16].forEach((d) => line(196 + d, yy + 20, 212 + d, yy - 20, C.star, 5)); ctx.fillStyle = '#070d22'; ctx.fillRect(208, yy - 10, 10, 20); say(T('since 1858'), 70, yy + 50, 40, C.text, 'left'); say('MJD 51,553.375', 700, yy + 54, 66, C.star, 'center'); }); }
}

/* ------------------------------------------------------------------ E · three things to take; the next topic */
function a61sum(t) { chase({ lat: 5, lon: 60, hdg: 62, r: 1.2, u: 0.0075 * (t - S('T4')), cam: [3.2, 3.2, 5.6], fov: 40, sun: [0.42, 0.34, -0.72], sat: false }); shade(0.45, 'all'); }
function a61sumTop(t) {
  const w = 392, y = 92, h = 500, xs = [0, 1, 2].map((i) => X(226 + i * 414)), T0 = [cue('e1', 0) - 0.3, S('e2') - 0.05, S('e3') - 0.05], L = AL('left'); a61bar('THREE THINGS TO TAKE'); xs.forEach((x, i) => { if (t > S('e1')) ghostCard(t, T0[i], x - w / 2, y, w, h); });
  const cur = t < T0[1] ? 0 : t < T0[2] ? 1 : 2; xs.forEach((x, i) => rise(t, T0[i], () => { glass(x - w / 2, y, w, h, { a: 0.90, edge: cur === i ? rgba(C.star, 0.95) : undefined, lw: cur === i ? 3.5 : 1.5 }); badge(i + 1, x + SX(-w / 2 + 40), y + 40, 25); }, 50));
  const x = xs[0], ix = x + SX(-108), tx = x + SX(-32), row = (k, t1, nm, s, col, ic) => rise(t, t1, () => { const yy = 208 + k * 146; ic(ix, yy); say(nm, tx, yy - 30, 56, col, L, { shadow: 0 }); const A = fitLines(T(s), F.SN(30), 216); A.forEach((l, i) => say(l, tx, yy + (A.length > 1 ? 14 : 24) + i * 35, 30, C.text, L, { w: 600, shadow: 0 })); });
  row(0, a61btw('e1', 0, 0.28), 'UT1', 'follows the Earth', C.a, (a, b) => globeStill('a61day', a, b, 56, { cam: [0.3, 0.7, 3.2], sun: [0.4, 0.3, 0.8], spin: -1.2 })); row(1, cue('e1', 1) - 0.15, 'TAI', 'atomic', C.text, (a, b) => a61atom(a, b, 60, t)); row(2, cue('e1', 2) - 0.15, 'UTC', 'shifted by 37 s', C.star, (a, b) => { const p = io(t, cue('e1', 2) + 0.5 * (E('e1') - cue('e1', 2)), 0.6), s = Math.floor(t) - 180; clockFace(a, b, 60, a61UTC + s, {}); if (p > 0) a61wedge(a, b, 60, (a61UTC + s) % 60, (a61UTC + s) % 60 + 37 * p, C.star); });
  rise(t, T0[1] + 0.1, () => {
    const X2 = xs[1], P = globeStill('a61g', X2, 226, 44, { cam: [0.5, 1.8, 5.2], fov: 30, sun: [0.6, 0.4, 0.7], spin: 0.4 }); [0, 60, 120].forEach((o, i) => { const O = G3.orbit(2.6, 55, o + 10); G3.path3(P, O.pts, rgba(C.b, 0.8), 3, { back: 0.25 }); [0, 2.1, 4.2].forEach((a) => { const q = P(O.at(a + i + 0.25 * (t - T0[1]))); if (!q.hid) { a61glow(q.x, q.y, 20, C.c, 0.7); dot(q.x, q.y, 7, C.c); } }); });
    const a = X2 - 160, b = X2 + 160, y1 = 384, c = cue('e2', 1) - 0.15; say('GPS', a - 14, y1 - 22, 32, C.c, 'left', { shadow: 0 }); glowLine(a - 12, y1, b, y1, C.c, 8, io(t, T0[1] + 0.8, 0.9)); const q = [[a - 12, y1 + 6]]; for (let i = 1; i <= 4; i++) { q.push([a + i * 50, y1 + 6 + (i - 1) * 17]); q.push([a + i * 50, y1 + 6 + i * 17]); } q.push([b, y1 + 74]); a61poly(q, C.star, 5); say('UTC', a - 14, y1 + 66, 32, C.star, 'left', { shadow: 0 });
    if (t > c - 0.1) glowArrow(b - 14, y1 + 70, b - 14, y1 + 8, C.text, 5, io(t, c - 0.1, 0.4)); rise(t, c, () => a61val('+18', 'seconds', X2, 530, 88, C.star, 'center', 0.44));
  }, 0);
  rise(t, a61btw('e3', 0, 0.2), () => {
    const X3 = xs[2], a = X3 - 160, ry = 206; say(T('scale'), X3, 162, 44, C.a, 'center', { shadow: 0 }); say(T('how we measure'), X3, 270 + 14, 32, C.text, 'center', { w: 600, shadow: 0 }); rrect(a, ry - 10, 320, 46, 8); ctx.fillStyle = 'rgba(120,170,230,.18)'; ctx.fill(); ctx.strokeStyle = C.a; ctx.lineWidth = 2.5; ctx.stroke(); for (let i = 0; i <= 20; i++) line(a + i * 16, ry - 9, a + i * 16, ry + (i % 5 ? 6 : 22), i % 5 ? rgba(C.text, 0.6) : C.text, i % 5 ? 2 : 4); const d = a + 320 * ((t * 0.12) % 1); a61glow(d, ry + 28, 20, C.star, 0.8); dot(d, ry + 28, 7, C.star);
    line(X3 - 150, 322, X3 + 150, 322, 'rgba(190,215,255,.3)', 2);
    rise(t, cue('e3', 1) - 0.15, () => { say(T('format'), X3, 362, 44, C.star, 'center', { shadow: 0 }); say(T('how we display'), X3, 408, 32, C.text, 'center', { w: 600, shadow: 0 }); }); rise(t, cue('e3', 2) - 0.15, () => { rrect(X3 - 170, 440, 340, 76, 12); ctx.fillStyle = '#060b1c'; ctx.fill(); ctx.strokeStyle = C.star; ctx.lineWidth = 3; ctx.stroke(); say('MJD ' + (51553 + Math.floor((t - cue('e3', 2)) * 3)).toLocaleString('en-US'), X3, 480, 46, C.star, 'center', { shadow: 0 }); }); rise(t, a61btw('e3', 2, 0.36), () => say(T('days since 1858'), X3, 552, 34, C.text, 'center', { shadow: 0 }));
  });
}
// the last picture: the Earth from above the north pole, a hand on one meridian, the Sun and a star
function a61next(t) {
  const c = [0, 1, 2].map((k) => cue('e4', k) - 0.2), z = io(t, S('e5') - 0.35, 1.0), d0 = S('e5') + 0.65, d1 = cue('e5', 0) - 0.1, day = io(t, d0, d1 - d0), four = io(t, d1, 0.7), up = Math.PI / 2, off = 17 * D2R;
  const spin = t < d0 ? up - 0.42 * (d0 - t) * clamp((d0 - t) / 0.6 + 0.0) : up + (2 * Math.PI) * day + off * four, sunA = mixN(up + 1.12, up, z) + off * day, starA = mixN(up - 1.12, up, z), cx = mixN(640, X(392), z), cy = mixN(392, 420, z);
  const P = G3.earth({ cam: [0, 6, 0.001], up: [0, 0, -1], fov: 46, spin: spin, sun: [Math.cos(sunA), 0.12, -Math.sin(sunA)], dx: cx - 640, dy: cy - 360, sky: 'still', skyKey: 4 }), o = P([0, 0, 0]), dir = (a, r) => [o.x + r * Math.cos(a), o.y - r * Math.sin(a)], R1 = P([1, 0, 0]).x - o.x;
  const sA = u01(t, c[1], 0.5), tA = u01(t, c[2], 0.5), rs = mixN(330, 318, z), rt = mixN(330, 372, z), ps = dir(sunA, rs), pt = dir(starA, rt), gold = io(t, cue('e5', 1) - 0.2, 0.7);
  if (four > 0) { ctx.save(); ctx.fillStyle = rgba(C.star, 0.40); ctx.beginPath(); ctx.moveTo(o.x, o.y); ctx.arc(o.x, o.y, 262, -up - off * four, -up); ctx.closePath(); ctx.fill(); ctx.restore(); }
  if (sA > 0) { const a = dir(sunA, R1 + 10), b = dir(sunA, rs - 40); glowLine(a[0], a[1], b[0], b[1], C.star, 5, sA, [12, 10]); sunGlow(ps[0], ps[1], 26, sA); }
  if (tA > 0) { const a = dir(starA, R1 + 10), b = dir(starA, rt - 20); glowLine(a[0], a[1], b[0], b[1], C.ice, 5, tA, [12, 10]); a61glow(pt[0], pt[1], 60, '#bfe0ff', 0.7 * tA); grp(tA, () => { star5(pt[0], pt[1], 20, '#eaf5ff'); }); }
  const e = dir(spin, R1 + 44); glowArrow(o.x, o.y, e[0], e[1], C.a, 9); dot(o.x, o.y, 9, C.text); if (gold > 0) { const b = dir(starA, rt - 24); glowArrow(o.x, o.y, b[0], b[1], C.star, 11, gold); }
  return { o: o, ps: ps, pt: pt, z: z, c: c, d1: d1, sA: sA, tA: tA };
}
function a61nextTop(t, st) {
  const { ps, pt, z, c, d1 } = st, k = 1 - lin(t, S('e5') - 0.35, 0.3); if (k > 0) grp(k, () => {
    rise(t, S('e4') - 0.2, () => { clockFace(X(150), 142, 92, a61UTC + t, {}); say(T('an agreed clock'), X(270), 142, 42, C.text, AL('left')); }); rise(t, c[1] + 0.05, () => say(T('the Sun?'), ps[0] - 60, ps[1] + 74, 52, C.star)); rise(t, c[2] + 0.05, () => say(T('the stars?'), pt[0] + 60, pt[1] + 74, 52, C.ice));
  });
  if (z > 0.5) { rise(t, d1 + 0.05, () => { a61val('4', 'minutes', X(916), 196, 150, C.star, 'center', 0.42); a61note('exaggerated', X(916), 292); }); const n = cue('e5', 1) - 0.1; rise(t, n, () => { say(T('Next topic'), X(916), 392, 34, C.star, 'center', { ls: '0.1em' }); [T("The Earth's rotation"), T('and a fixed direction')].forEach((s, i) => head(s, X(916), 466 + i * 86, fit(s, 560, 96))); }); }
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), go = (t0, t1, pic, top, o) => scene(t, t0, t1, keep(pic), use(top), o), L = [
      [a61title, a61titleTop, 0, { first: 1 }], [a61map, a61mapTop, S('a1') - 0.20], [a61err, a61errTop, cue('a1', 1) - 0.50, { d: 0.45 }], [a61scale, a61scaleTop, S('a2') + 0.20, { d: 0.4 }], [a61ut, a61utTop, S('a3') + 0.15], [a61days, a61daysTop, S('a5') + 0.25, { d: 0.45 }],
      [a61tai, a61taiTop, S('T1') + 0.25], [a61drift, a61driftTop, S('b2') - 0.05], [a61utc, a61utcTop, S('b3') + 0.0], [a61leap, a61leapTop, S('b4') + 0.22, { d: 0.45 }], [a61crash, a61crashTop, S('b6') - 0.10, { d: 0.45 }], [a61flat, a61flatTop, a61btw('b6', 0, 0.62), { d: 0.5 }],
      [a61london, a61londonTop, S('b7') - 0.10], [a61twin, a61twinTop, cue('b7', 1) - 0.25, { d: 0.45 }], [a61gps, a61gpsTop, S('T2') + 0.20], [a61gline, a61glineTop, S('c2') - 0.10], [a61miss, a61missTop, S('c4') - 0.15, { d: 0.45 }], [a61bits, a61bitsTop, S('c5') - 0.30], [a61roll, a61rollTop, S('c6') + 0.20, { d: 0.45 }],
      [a61local, a61localTop, S('T3') + 0.25], [a61jd, a61jdTop, S('d2') - 0.05], [a61ex, a61exTop, S('d4') + 0.35, { d: 0.45 }], [a61two, a61twoTop, S('d6') + 0.65, { d: 0.45 }], [a61sum, a61sumTop, S('T4') + 0.30], [a61next, a61nextTop, S('e4') - 0.35]];
    L.forEach(([pic, top, t0, o], i) => go(t0, i + 1 < L.length ? L[i + 1][2] : DUR + 5, pic, top, o));
    const t0 = S('T3') + 0.45, t1 = S('d4') + 0.30; if (t > t0 && t < t1) grp(Math.min(lin(t, t0, 0.3), 1 - lin(t, t1 - 0.25, 0.25)), () => a61bar('TIME FORMATS'));      // over three scenes: drawn once
    const x0 = S('d4') + 0.45, x1 = S('d6') + 0.65; if (t > x0 && t < x1) grp(Math.min(lin(t, x0, 0.3), 1 - lin(t, x1 - 0.25, 0.25)), () => a61bar('AN EXAMPLE'));
  }
});
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages({ port: 'assets/port.jpg' })]); };
window.VIDEO = VIDEO;
