/* Chapter 12 opening video ("what does a satellite really send?"): the scenes, on hq.js, space3d.js and ch12_kit.js.
   Storyboard: courses/apollo/chapters/12-image-processing-and-compression/videos/plan.md (ch12_opening), drawn in the look of hq.js.
   Times come only from the timeline's rows and cue words. English strings go through T(), their Hebrew is in the block below; words, cards and the chain follow reading order
   (X, SX, AL); pictures of the ground, rows of pixels, the scale of greys, histograms and the way of the bits are never mirrored. Names here start with o12.
   Every number in a square, every histogram and every compressed picture is computed from the picture shown (ch12_kit.js). The landscape of scene A is the chapter's own drawn one; all other ground is real. */
'use strict';
Object.assign(DICT, {
  'Chapter 12 · Image processing and compression': 'פרק 12 · עיבוד תמונה ודחיסה', 'What does a satellite really send?': 'מה לוויין באמת שולח?', 'fields': 'שדות', 'river': 'נהר', 'village': 'כפר',
  'water, about 50': 'מים, בערך 50', 'road, about 100': 'כביש, בערך 100', 'concrete roof, above 230': 'גג בטון, מעל 230', 'not a picture': 'לא תמונה', 'a stream of numbers': 'רצף של מספרים', 'in zeros and ones': 'באפסים ובאחדות',
  '290 km': '290 ק״מ', 'satellite not to scale': 'הלוויין לא בקנה מידה', '13 colors': '13 צבעים', "the eye can't see these": 'את אלה העין לא רואה', 'one second': 'שנייה אחת', '1.3 billion bits': '1.3 מיליארד ביט', 'part of the strip': 'חלק מהרצועה',
  'made on board, every second': 'נוצר בלוויין בכל שנייה', 'comes down, every second': 'יורד לקרקע בכל שנייה', '560 million bits': '560 מיליון ביט', 'less than half': 'פחות מחצי', 'only during contact': 'רק בזמן קשר', "the satellite's memory": 'הזיכרון של הלוויין', 'erased': 'נמחקו', 'sent': 'נשלחו',
  'more than': 'מעל', '1.5 TB': '1.5 טרה-בייט', 'every day': 'בכל יום', "a farmer's fields": 'השדות של חקלאי', 'a climate record': 'רישום של האקלים',
  'measured': 'נמדד', 'received': 'התקבל', 'close enough': 'קרוב מספיק', 'Who decided?': 'מי החליט?', 'How does an image become numbers,': 'איך תמונה הופכת למספרים,', 'and how do you shrink it without losing it?': 'ואיך מקטינים אותה בלי לאבד אותה?', 'FIVE STEPS': 'חמישה צעדים',
  'the same, bit for bit': 'אותו דבר, ביט אחרי ביט', '10 times smaller': 'קטן פי 10', 'Who decides?': 'מי מחליט?', 'collected': 'נאסף', 'downloaded': 'ירד לקרקע', 'one orbit': 'הקפה אחת',
  'school arithmetic': 'חשבון של בית ספר', 'billion bits in one minute': 'מיליארד ביט בדקה אחת', 'Chapter 8': 'פרק 8', 'Chapter 9': 'פרק 9', 'What is written inside one pixel?': 'מה כתוב בתוך פיקסל אחד?'
});

/* ------------------------------------------------------------------ small things of this video */
const o12two = (q) => { let b = null; for (let i = q.indexOf(' '); i > 0; i = q.indexOf(' ', i + 1)) { const m = Math.max(measure(q.slice(0, i), F.SN(40)), measure(q.slice(i + 1), F.SN(40))); if (!b || m < b[0]) b = [m, i]; } return [q.slice(0, b[1]), q.slice(b[1] + 1)]; };      // a long question in two lines of like length
/* the rail of the five topics over a full picture: the topic's sign large with its question, five numbers small. k: topic 0..4 */
function o12head(t, k, t0, sh) {
  shade(sh === undefined ? 0.9 : sh, 'top'); const q = T(LINK12[k].q), z = fitText(q, 740, 46); rise(t, t0, () => { link12(k, X(90), 80, 56, { t: t, glow: 1 }); if (z > 39) say(q, X(166), 82, z, C.text, AL('left'), { shadow: 26 }); else o12two(q).forEach((l, i, A) => say(l, X(166), 58 + i * 50, Math.min(...A.map((v) => fitText(v, 740, 42))), C.text, AL('left'), { shadow: 26 })); }, -20, 0.45);
  for (let i = 0; i < 5; i++) { const x = X(996 + i * 55), y = 50; if (i < 4) line(x + SX(20), y, x + SX(35), y, 'rgba(210,222,245,.7)', 4); badge(i + 1, x, y, i === k ? 21 : 17, LINK12[i].col, i <= k); }
}
function o12ground(key) {      // the night sky over a dark ridge, where a ground station stands
  skyBack(0, { key: key }); const g = ctx.createLinearGradient(0, 470, 0, 720); g.addColorStop(0, '#22355c'); g.addColorStop(0.35, '#131f3c'); g.addColorStop(1, '#070c1c'); ctx.save(); let q = ctx.createLinearGradient(0, 330, 0, 580); q.addColorStop(0, 'rgba(70,120,210,0)'); q.addColorStop(1, 'rgba(90,140,225,.30)'); ctx.fillStyle = q; ctx.fillRect(0, 330, W, 260);
  ctx.fillStyle = 'rgba(28,44,80,.9)'; ctx.beginPath(); ctx.moveTo(0, 560); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 545 - 26 * Math.sin(x / 190 + 1) - 13 * Math.sin(x / 71)); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 580); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 572 - 10 * Math.sin(x / 260 + 0.4) - 4 * Math.sin(x / 60)); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill(); ctx.restore();
}

/* ------------------------------------------------------------------ S and A · one unbroken zoom, from the landscape to the numbers of its pixels */
const o12W = [366, 659], o12R = [366, 676], o12F = [881.5, 144];        // where water, road and roof are read, px of the fine landscape
function o12cam(t) {       // {n: pixels across the frame, cx, cy, g: 0 colour .. 1 grey}
  const z = cue('s1', 1) - 0.25, q = cue('a1', 0) + 0.15, m = cue('a1', 1), w = cue('a2', 1) - 0.1, f = cue('a2', 2) - 0.1, far = [640, 445], N0 = 1262 - 30 * lin(t, 0, z), go = (a, b, n, na, nb) => { const u = (n - nb) / (na - nb); return [b[0] + (a[0] - b[0]) * u, b[1] + (a[1] - b[1]) * u]; };
  let n = N0, c = far; if (t > z) { const u = lin(t, z, q - z); n = Math.exp(mixN(Math.log(1232), Math.log(48), 0.55 * eio3(u) + 0.45 * Math.pow(u, 1.3))); c = go(far, o12W, n, 1232, 48); } if (t > q) { const d = m - 0.95; n = mixN(48, 37, lin(t, q, d - q)); c = o12W; if (t > d) n = Math.exp(mixN(Math.log(37), Math.log(16), eio3(lin(t, d, 0.9)))); }
  const G = Math.min(1.15, 0.42 * (w + 0.1 - cue('a2', 0))); if (t > w - G) { const u = eio3(lin(t, w - G, G - 0.05)); c = [mixN(o12W[0], o12R[0], u), mixN(o12W[1], o12R[1], u)]; }
  const s = f - Math.min(1.75, (f - w) * 0.62); if (t > s) { const u = lin(t, s, f - s), v = Math.pow(Math.sin(Math.PI * eio3(u) * 0.999), 2), mid = [630, 400], B = 640; n = Math.exp(mixN(Math.log(16), Math.log(B), v)); c = go(mid, eio3(u) < 0.5 ? o12R : o12F, n, B, 16); }
  return { n: n, cx: c[0], cy: c[1], g: t > s ? 1 - 0.8 * clamp((Math.log(n) - 3.6) / 2) : io(t, q + 1.2, 1.6), s: s, w: w - G };
}
function o12zoom(t) { const c = o12cam(t); c.P = zoom12(src12('land'), { n: c.n, cx: c.cx, cy: c.cy, grey: c.g, num: lin(t, cue('a1', 1) - 0.3, 0.3) }); if (c.n > 200) vignette(0.35); return c; }
function o12zoomTop(t, c) {
  const k0 = cue('s1', 0) - 0.15, z = cue('s1', 1) - 0.3, a = 1 - lin(t, k0 - 0.35, 0.3), P = c.P; if (a > 0) grp(a, () => { shade(0.95, 'top'); rise(t, 0.1, () => say(T('Chapter 12 · Image processing and compression'), 640, 92, 30, C.star, 'center', { ls: '0.05em' })); rise(t, 0.3, () => { const s = T('What does a satellite really send?'); head(s, 640, 190, fit(s, 1130, 122)); }); });
  const d = Math.min(0.62, (z - k0 - 0.6) / 4), b = 1 - lin(t, z, 0.3); if (b > 0) grp(b, () => { [['fields', 560, 300], ['river', 395, 505], ['road', 830, 594], ['village', 1000, 285]].forEach(([s, i, j], k) => rise(t, k0 + k * d, () => { const p = P(i, j); pill12(s, p.x, p.y, C.star, { size: 44 }); }, 18, 0.4)); rise(t, k0 + 0.3, () => note12('synthetic image', X(1244), 590, AL('right'))); });
  const w = [0, 1, 2].map((i) => cue('a2', i) - 0.15), L = [c.w, c.s, 1e9]; if (t > w[0]) { rise(t, w[0], () => { glass(60, -30, 1160, 142, { a: 0.92 }); ramp12(130, 66, 1010, 28, [['50', 'water', C.a], ['100', 'road', C.b], ['238', 'roof', C.star]].map(([v, s, col], i) => [+v, s, col, u01(t, w[i] + 0.25, 0.4)]), { size: 30 }); }, -40);
    [['water, about 50', 359, 656, 11, 4, C.a], ['road, about 100', 359, 673, 14, 4, C.b], ['concrete roof, above 230', 875, 141, 11, 4, C.star]].forEach(([s, i, j, ni, nj, col], k) => { const q = Math.min(1, 1 - lin(t, L[k], 0.25)); if (t > w[k] && q > 0) grp(q, () => { mark12(P, i, j, ni, nj, col, lin(t, w[k], 0.45), 8); const e = P(i + ni / 2, j + nj); rise(t, w[k] + 0.1, () => pill12(s, 640, 520, col, { size: 56 }), 18, 0.4); }); }); }
}

/* what comes down is not a picture: numbers, written in zeros and ones */
const o12U = [330, 214], o12V = [985, 440], o12path = lineP12(o12U[0], o12U[1], o12V[0], o12V[1]), o12len = Math.hypot(o12V[0] - o12U[0], o12V[1] - o12U[1]);
const o12vals = () => once12('o12vals', () => { const a = src12('land'); return Array.from({ length: 36 }, (_, i) => { const q = [[359, 658], [359, 674], [875, 143]][Math.floor(i / 12)]; return a.g[q[1] * a.w + q[0] + (i % 12) * (q[0] > 400 ? 0.5 : 1) | 0]; }); });
function o12send(t) { o12ground(3); dish12(1070, 572, 1.55, -58, C.flare); sat12('o12s', 205, 170, 420, { cam: [4.6, -2.6, 6.0], look: [0, 0, 0], fov: 30 }); }
function o12sendTop(t) {
  const c = cue('a3', 0) - 0.15, s = cue('a3', 1) - 0.25, z = cue('a3', 2) - 0.2, u = mixN(0.05, 0.42, eo3(lin(t, S('a3') + 0.1, 1.5))), p = o12path(u), g = 1 - lin(t, s - 0.15, 0.4), k = 0.45 + 0.55 * lin(t, S('a3') + 0.1, 1.2), w = 300 * k, h = 225 * k;
  if (g > 0) grp(g * lin(t, S('a3') + 0.1, 0.3), () => { show12(src12('land'), p[0] - w / 2, p[1] - h / 2, w, h, { r: 10, edge: 'rgba(235,242,255,.9)', lw: 4, shadow: 1 }); const q = lin(t, c, 0.35); if (q > 0) { glowLine(p[0] - w * 0.44, p[1] - h * 0.42, p[0] + w * 0.44, p[1] + h * 0.42, C.d, 12, clamp(q * 2)); glowLine(p[0] + w * 0.44, p[1] - h * 0.42, p[0] - w * 0.44, p[1] + h * 0.42, C.d, 12, clamp(q * 2 - 1)); } });
  grp(1 - lin(t, s - 0.2, 0.25), () => rise(t, c, () => say(T('not a picture'), 880, 150, fitText(T('not a picture'), 640, 96), C.d, 'center', { shadow: 30 })));
  const e = lin(t, s, 1.0), q = io(t, z, 0.5); if (e > 0) { grp(1 - q, () => stream12(o12path, o12len, { t: t, sp: 190, gap: 96, size: 46, col: '#dbe6fb', p: e, vals: o12vals() })); if (q > 0) grp(q, () => [-1, 0, 1].forEach((r) => stream12(lineP12(o12U[0] - r * 14, o12U[1] + r * 40, o12V[0] - r * 5, o12V[1] + r * 15), o12len, { t: t + r * 7.3 + 30, sp: 230, gap: 33, size: 36, col: C.flare }))); }
  grp(1 - lin(t, z - 0.1, 0.25), () => rise(t, s + 0.15, () => say(T('a stream of numbers'), 880, 150, fitText(T('a stream of numbers'), 640, 72), C.text, 'center', { shadow: 30 })));
  rise(t, z + 0.15, () => { say(T('in zeros and ones'), 880, 106, fitText(T('in zeros and ones'), 640, 64), C.flare, 'center', { shadow: 30 }); }); rise(t, z + 0.55, () => { say('52', 640, 206, 68, C.text); glowArrow(694, 206, 754, 206, C.star, 6); bits12row(772, 176, 58, 52, 8, { col: C.flare, p: lin(t, z + 0.6, 0.6) }); });
}

/* ------------------------------------------------------------------ B · the problem in numbers */
function o12strip(t) { return strip12(0.030 + 0.0045 * (t - S('T1')), { lat: 44, lon: 4, hdg: 194, from: -0.12, fov: 40, look: [0.030, 0.034, 0] }); }
function o12stripTop(t, q) {
  const c = cue('b1', 0) - 0.2, p = u01(t, c, 0.7); rise(t, S('b1'), () => say('Sentinel-2', q.sat.x + 128, q.sat.y - 40, 54, C.text, 'left', { shadow: 26 })); if (p > 0) { brace12(q.L.x, q.L.y + 34, q.R.x, q.R.y + 34, p, C.star, { w: 6 }); }
  rise(t, c + 0.25, () => { const s = T('290 km'); say(s, Math.max(q.L.x, q.R.x) + 40, (q.L.y + q.R.y) / 2 + 44, 92, C.star, 'left', { shadow: 34 }); }); rise(t, S('b1') + 0.4, () => note12('satellite not to scale', q.sat.x + 128, q.sat.y + 8, 'left'));
}
const o12bnd = () => once12('o12bnd', () => { const V = greyOf12(src12('fields', { x: 0, y: 0, w: 1280, h: 720, nx: 480 })), I = greyOf12(src12('nir', { nx: 480, ny: 270 })); return S2COL12.map((c, i) => tint12(i < 4 ? V : I, c, 'o12' + i)); });
function o12bands(t) { skyBack(t, { key: 4 }); }
function o12bandsTop(t) {
  const c = cue('b1', 1) - 0.2, e = cue('b1', 2) - 0.25, p = eio3(lin(t, c - 0.15, 1.1)), q = lin(t, e, 0.4); const C0 = stack12(o12bnd(), 190, 396, { w: 330, h: 220, gap: 72, p: 0.02 + 0.98 * p, a: (i) => (i < 4 ? 1 - 0.45 * q : 1), col: (i) => (i < 4 ? S2COL12[i] : q > 0 ? C.e : 'rgba(214,226,250,.8)') });
  rise(t, c, () => say(T('13 colors'), 60, 104, 104, C.text, 'left', { shadow: 30 })); if (q > 0) { const a = C0(4), b = C0(12); rise(t, e, () => { glowLine(a.x + 40, a.y + 142, b.x + 132, b.y + 142, C.e, 6, eo3(q)); glowLine(740, 418, 740, 448, C.e, 4); eye12(740, 510, 50, [Math.sin(t * 2) * 0.6, 0]); glowLine(666, 562, 814, 458, C.d, 9, lin(t, e + 0.3, 0.3)); const s = T("the eye can't see these"); say(s, 846, 512, fitText(s, 390, 50), C.text, 'left', { shadow: 26 }); }, 16); }
}
/* the imaging line crosses a real 40 km picture at its true speed over the ground, 6.7 km a second */
const o12px = W / 40, o12v = 6.7 * W / 40;
const o12line = (t) => clamp((t - S('b2') + 0.35) * o12v, 0, H + 40);
function o12sec(t) { const a = src12('port', { nx: 1280 }), y = o12line(t); show12(a, 0, 0, W, H, { a: 0.25 }); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, y); ctx.clip(); show12(a, 0, 0, W, H); ctx.restore(); shade(0.80, 'start'); if (y < H) { glowLine(0, y, W, y, C.star, 6); } }
function o12secTop(t) {
  const c = cue('b2', 0) - 0.2, e = cue('b2', 1) - 0.2, y0 = o12line(c), y1 = Math.min(o12line(t), y0 + o12v), u = clamp((y1 - y0) / o12v); if (u > 0) { ctx.save(); const x0 = HE ? 0 : 760; ctx.fillStyle = rgba(C.star, 0.20); ctx.fillRect(x0, y0, 520, y1 - y0); ctx.restore(); glowLine(x0, y0, x0 + 520, y0, C.star, 5); if (u > 0.97) glowLine(x0, y1, x0 + 520, y1, C.star, 5); rise(t, c + 0.1, () => say(T('one second'), x0 + 260, y0 + o12v / 2, 62, C.star, 'center', { shadow: 30 })); }
  const full = '1,300,000,000', z = 92; rise(t, c, () => { const v = Math.round(1.3e9 * u / 1e6) * 1e6, s = u >= 0.999 ? full : (v + Math.floor(((t * 7919) % 1) * 999983)).toLocaleString('en-US'); count12(s, full, X(60), 290, z, C.flare, AL('left')); });
  rise(t, e, () => { const s = T('1.3 billion bits'); say(s, X(60), 408, fitText(s, 640, 84), C.text, AL('left'), { shadow: 28 }); }); rise(t, S('b2') + 0.4, () => note12('part of the strip', X(60), 586, AL('left')));
}
/* a pass over the ground station: the link is open only inside the green cone. The two widths are to scale, 560 : 1,300 */
function o12xs(t) { const a = cue('b3', 0) - 0.1, b = Math.max(cue('b3', 2) + 0.95, S('b4') - 0.75); return mixN(300, 980, (t - a) / (b - a)); }
const o12ys = (x) => 104 + 104 * Math.pow((x - 640) / 520, 2);
function o12pass(t) { o12ground(5); dish12(640, 590, 1.28, clamp((o12xs(t) - 640) / 8.5, -46, 46), C.flare); }
function o12passTop(t) {
  const x = o12xs(t), y = o12ys(x), a = cue('b3', 0) - 0.1, h = cue('b3', 1) - 0.2, c = cue('b3', 2) - 0.25, op = Math.min(lin(t, a, 0.35), 1 - lin(x, 960, 16)), q = lin(t, h, 0.45), g = lin(t, c, 0.45), sx = x + (640 - x) * 0.12, sy = y + (508 - y) * 0.12, ex = 640 + (x - 640) * 0.17, ey = 508 + (y - 508) * 0.17;
  if (g > 0) { ctx.save(); ctx.globalAlpha *= g; const G = ctx.createRadialGradient(640, 508, 20, 640, 508, 560); G.addColorStop(0, rgba(C.c, 0.42)); G.addColorStop(1, rgba(C.c, 0.06)); ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(640, 508); for (let i = 0; i <= 30; i++) { const v = 300 + 680 * i / 30; ctx.lineTo(v, o12ys(v)); } ctx.closePath(); ctx.fill(); ctx.restore(); [300, 980].forEach((v) => glowLine(640, 508, v, o12ys(v), C.c, 5, eo3(g))); }
  ctx.save(); ctx.strokeStyle = 'rgba(200,218,250,.45)'; ctx.lineWidth = 3; ctx.setLineDash([4, 12]); ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const v = 40 + 1200 * i / 60; i ? ctx.lineTo(v, o12ys(v)) : ctx.moveTo(v, o12ys(v)); } ctx.stroke(); ctx.restore();
  if (q > 0 && op > 0) grp(q * op * 0.75, () => pipe12(sx, sy, ex, ey, 118, { open: 0 })); if (op > 0) grp(Math.max(op, 0.001), () => pipe12(sx, sy, ex, ey, 118 * 0.43, { t: t, p: lin(t, a, 0.5) })); sat12('o12p', x, y, 300, { cam: [2.2, -2.2, 7.6], look: [0, 0, 0], fov: 32 });
  const o = 1 - lin(t, c - 0.05, 0.3); if (o > 0) grp(o, () => { rise(t, S('b3') + 0.15, () => { say(T('made on board, every second'), X(50), 300, fitText(T('made on board, every second'), 400, 30), C.ink2, AL('left')); say(T('1.3 billion bits'), X(50), 356, fitText(T('1.3 billion bits'), 400, 62), C.text, AL('left')); }); rise(t, a + 0.35, () => { say(T('comes down, every second'), X(50), 440, fitText(T('comes down, every second'), 400, 30), C.ink2, AL('left')); say(T('560 million bits'), X(50), 496, fitText(T('560 million bits'), 400, 62), C.flare, AL('left')); }); rise(t, h, () => { const s = T('less than half'); say(s, X(1236), 420, fitText(s, 420, 74), C.star, AL('right'), { shadow: 28 }); }); });
  rise(t, c + 0.15, () => { const s = T('only during contact'); say(s, X(50), 460, fitText(s, 430, 74), C.c, AL('left'), { shadow: 28 }); }); rise(t, S('b3') + 0.3, () => note12('not to scale', X(1240), 590, AL('right')));
}
/* one orbit sent as it is: 10 minutes of contact take down a quarter of 17 minutes of imaging (budget12(1, 10)), 6 pictures of 24 */
function o12mem(t) { skyBack(t, { key: 7 }); }
function o12memTop(t) {
  const s = S('b4'), c = cue('b4', 0) - 0.15, m = cue('b4', 1) - 0.2, L = lin(t, m + 0.75, 1.0), B = budget12(1, 10), k = 24 * B.down / B.raw, sent = Math.floor(k) * lin(t, c + 0.35, m - c - 0.5); rise(t, s - 0.05, () => { sat12('o12m', 1080, 150, 400, { cam: [3.6, -1.6, 6.4], look: [0, 0, 0], fov: 30 }); }, 0);
  slide(t, s - 0.05, () => memory12(74, 128, 700, 420, 6, 4, 8 + 16 * lin(t, s, m - s - 0.3), { sent: sent, lost: L, edge: L > 0 ? C.d : t > m ? C.star : undefined }), -60); rise(t, s + 0.1, () => say(T("the satellite's memory"), 74 + 350, 66, 48, t > m ? C.star : C.text, 'center'));
  const p = lin(t, c, 0.5), v = 1 - lin(t, m - 0.1, 0.35); if (p > 0) { pipe12(812, 490, 1290, 490, 50, { open: v, t: t, p: p }); grp(v, () => rise(t, c + 0.2, () => say(T('sent'), 1040, 416, 62, C.flare, 'center', { shadow: 28 }))); } rise(t, m + 0.85, () => { const z = T('erased'); say(z, 1040, 380, 112, C.d, 'center', { shadow: 34 }); }); note12('illustration', 1240, 590, 'right');
}
function o12day(t) { skyBack(t, { key: 2 }); }
function o12dayTop(t) {
  const s = S('b5'), c = cue('b5', 0) - 0.45, cx = X(372), P = globeStill('o12g', cx, 316, 212, { cam: G3.mul(G3.ll(24, 18), 3.3), fov: 38, sun: G3.ll(20, -20) }), pts = (u) => { const q = track12(0, 104, 8, 1.20, u).S, z = P(q); return z; };
  for (let i = 0; i < 120; i++) { const a = pts(i / 120 * 6.283), b = pts((i + 1) / 120 * 6.283); if (!a.hid) line(a.x, a.y, b.x, b.y, 'rgba(244,199,103,.8)', 4); } [0, Math.PI].forEach((o, k) => { const u = 0.55 + o + (t - s) * 0.34, a = pts(u); if (a.hid) return; [0, 1, 2].forEach((j) => { const v = (t * 0.45 + j / 3) % 1, x = mixN(a.x, cx, 0.12 + 0.5 * v), y = mixN(a.y, 316, 0.12 + 0.5 * v), z = 74 - 26 * v; grp(Math.min(1, v * 5, (1 - v) * 4), () => show12(thumb12(j + k * 3), x - z / 2, y - z * 0.28, z, z * 0.56, { r: 5, edge: C.flare, lw: 3 })); }); sat12('o12d', a.x, a.y, 190, { cam: [3.6, 2.4, 6.2], look: [0, 0, 0], fov: 34 }); });
  rise(t, c, () => { say(T('more than'), X(680), 176, 44, C.ink2, AL('left')); const v = 1.5 * eo3(lin(t, c, 1.2)), z = T('1.5 TB'), f = fitText(z, 540, 136), str = v > 1.49 ? z : z.replace('1.5', v.toFixed(1)); say(str, X(680), 290, f, C.star, AL('left'), { shadow: 34 }); }); rise(t, c + 0.5, () => say(T('every day'), X(680), 408, 76, C.text, AL('left')));
}
const o12clim = Array.from({ length: 34 }, (_, i) => 0.18 + 0.60 * Math.pow(i / 33, 1.25) + 0.055 * Math.sin(i * 1.9) + 0.045 * Math.sin(i * 0.77 + 1));
function o12use(t) { skyBack(t, { key: 6 }); }
function o12useTop(t) {
  const c = cue('b5', 1) - 0.25, w = 560, h = 408, x0 = X(60 + w / 2) - w / 2, x1 = X(1220 - w / 2) - w / 2, y = 70, a = src12('nir', { nx: 640, ny: 360 }), f = once12('o12false', () => { const V = src12('fields', { nx: 640, ny: 360 }); return { key: 'o12false', w: 640, h: 360, g: a.g, R: a.g, G: V.R, B: V.G }; });
  slide(t, c, () => { clipCard(x0, y, w, h, () => show12(f, x0, y, w, h, { sw: 480, sh: 480 * h / w, sx: 60, sy: 5 })); }, -60); [[108, 104], [262, 108], [300, 250], [455, 262]].forEach(([i, j], k) => rise(t, c + 0.7 + k * 0.32, () => { const px = x0 + i * 1.12, py = y + j * 1.12, sx = Math.round(60 + (px - x0) * 480 / w), sy = Math.round(5 + (py - y) * 480 / w), v = a.g[sy * 640 + sx]; ctx.save(); ctx.shadowColor = '#000'; ctx.shadowBlur = 10 * K; circle(px, py, 13, C.star, 5); ctx.restore(); pill12(String(v), px, py - 42, C.star, { size: 34 }); }, 12, 0.35)); rise(t, c + 0.15, () => say(T("a farmer's fields"), x0 + w / 2, y + h + 48, 46, C.text));
  slide(t, c + 0.9, () => { glass(x1, y, w, h, { a: 0.82 }); const G = plot12({ x0: x1 + 50, y0: y + 44, x1: x1 + w - 36, y1: y + h - 50, xmin: 0, xmax: 33, ymin: 0, ymax: 1 }); G.frame([0.25, 0.5, 0.75]); const p = lin(t, c + 1.2, 1.8) * 33; ctx.save(); ctx.strokeStyle = rgba(C.b, 0.55); ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= Math.floor(p); i++) { const q = [G.X(i), G.Y(o12clim[i])]; i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore(); for (let i = 0; i <= Math.floor(p); i++) dot(G.X(i), G.Y(o12clim[i]), 7, C.b); }, 60); rise(t, c + 1.05, () => { say(T('a climate record'), x1 + w / 2, y + h + 48, 46, C.text); note12('illustration', x1 + w - 24, y + 28, 'right'); });
}
/* a real picture, of a satellite (Landsat), compressed for real 3 times, as Sentinel-2 does, and rebuilt: the same pixels before and after */
const o12pair = () => once12('o12pair', () => { const a = greyOf12(src12('port', { x: 420, y: 60, w: 1600, h: 900, nx: 640 })), b = jpegAt12(a, 3); return [a, b]; });
function o12near(t) { skyBack(t, { key: 8 }); }
function o12nearTop(t) {
  const c = cue('b6', 0) - 0.2, e = cue('b6', 1) - 0.35, d = cue('b6', 2) - 0.2, [a, b] = o12pair(), n = Math.exp(mixN(Math.log(6), Math.log(560), io(t, e, 1.1))), w = 540, h = 360, y = 104, X0 = [70, 670], ci = 250, cj = 176, at0 = { n: n, cx: mixN(ci, 320, clamp((n - 6) / 554)), cy: mixN(cj, 180, clamp((n - 6) / 554)), w: w, h: h, y: y, grey: 1, r: 14, big: 0.34 };
  [[a, 'measured', C.a], [b, 'received', C.star]].forEach(([p, s, col], k) => slide(t, S('b6') - 0.05 + k * 0.25, () => { const P = zoom12(p, Object.assign({ x: X0[k] }, at0)); ctx.save(); rrect(X0[k], y, w, h, 14); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); say(T(s), X0[k] + w / 2, 58, 50, col); const q = lin(t, c, 0.35) * (1 - lin(t, e, 0.3)); if (k && q > 0) grp(q, () => { ctx.save(); rrect(X0[k], y, w, h, 14); ctx.clip(); for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const u = ci - 3 + i, v = cj - 2 + j, z = v * 640 + u; if (a.g[z] !== b.g[z]) { const B = P(u, v); ctx.strokeStyle = C.d; ctx.lineWidth = 6; ctx.strokeRect(B.x + 5, B.y + 5, B.s - 10, B.s - 10); } } ctx.restore(); }); }, k ? 60 : -60));
  grp(1 - lin(t, d - 0.1, 0.25), () => rise(t, e + 0.3, () => say(T('close enough'), 640, 540, 84, C.c, 'center', { shadow: 30 }))); rise(t, d + 0.1, () => say(T('Who decided?'), 640, 540, 100, C.star, 'center', { shadow: 34 }));
}

/* ------------------------------------------------------------------ C · the question and its five steps */
const o12mos = () => once12('o12mos', () => src12('stadium', { nx: 16, ny: 9 }));
function o12ask(t) {
  const c = cue('c1', 0) - 0.45, e = cue('c1', 1) - 0.15, u = io(t, c, 1.1), k = 1 - 0.62 * io(t, e, 0.9), w = W * k, h = H * k, x = 640 - w / 2, y = mixN(0, 392 - h / 2, (1 - k) / 0.62), b = io(t, e + 0.35, 0.7); skyBack(t, { key: 3 }); const A = src12('stadium', { nx: 1280 }), r = 16 * (1 - k) / 0.62;
  show12(A, x, y, w, h, { r: r, shadow: k < 0.99 }); if (u > 0 && b < 1) grp(1 - b, () => { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w * u, h); ctx.clip(); zoom12(greyOf12(o12mos()), { x: x, y: y, w: w, h: h, n: 16, cx: 8, cy: 4.5, r: r, num: clamp((k - 0.6) / 0.3) * 1 }); ctx.restore(); if (u < 1) glowLine(x + w * u, y, x + w * u, y + h, C.star, 8); }); if (k < 0.99) { ctx.save(); rrect(x, y, w, h, r); ctx.strokeStyle = C.star; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
}
function o12askTop(t) {
  const c = cue('c1', 0) - 0.9, e = cue('c1', 1) - 0.15; shade(1.0 * lin(t, c - 0.1, 0.4), 'top'); shade(0.5 * lin(t, c - 0.1, 0.4) * (1 - lin(t, e, 0.5)), 'top'); rise(t, c, () => { const s = T('How does an image become numbers,'); head(s, 640, 66, fit(s, 1160, 84)); }); rise(t, e, () => { const s = T('and how do you shrink it without losing it?'); head(s, 640, 156, fit(s, 1160, 84), C.star); });
}
function o12five(t) { show12(src12('city4'), 0, 0, W, H); shade(0.72, 'all'); vignette(0.4); }
function o12fiveTop(t) { const c = S('c2') + 0.1; rise(t, c, () => { const s = T('FIVE STEPS'); say(s, 640, 150, 44, C.star, 'center', { ls: '0.12em' }); }); chain12(340, 170, 1110, { t: t, r: 88, p: lin(t, c, 0.85), num: 1 }); }
/* topic 1: a few real pixels of the parked car, written as a table */
const o12car = () => src12('city0'), o12tw = 84, o12tx = 379, o12ty = 200;
function o12table(t) { ctx.save(); show12(o12car(), 0, 0, W, H, { sw: o12tw, sx: o12tx, sy: o12ty, soft: 0 }); ctx.restore(); shade(0.35, 'all'); }
function o12tableTop(t) {
  const s = cue('c2', 1) - 0.1, px = W / o12tw, i0 = 396, j0 = 219, ni = 8, nj = 6, a = o12car(), x = (i0 - o12tx) * px, y = (j0 - o12ty) * px, c = 66, tx = 690, ty = 158, u = lin(t, s + 0.3, 1.7) * nj; ctx.save(); ctx.strokeStyle = C.star; ctx.shadowColor = '#000'; ctx.shadowBlur = 12 * K; ctx.lineWidth = 6; ctx.strokeRect(x, y, ni * px, nj * px); ctx.restore(); const p = lin(t, s + 0.2, 0.4); if (p <= 0) return;
  glowLine(x + ni * px, y, tx - 14, ty - 14, 'rgba(244,199,103,.8)', 3, p); glowLine(x + ni * px, y + nj * px, tx - 14, ty + nj * c + 14, 'rgba(244,199,103,.8)', 3, p); grp(p, () => { glass(tx - 14, ty - 14, ni * c + 28, nj * c + 28, { a: 0.92, edge: C.star }); });
  for (let j = 0; j < nj; j++) { const q = clamp(u - j); if (q > 0) cells12(tx, ty + j * c, c, Array.from({ length: ni }, (_, i) => a.g[(j0 + j) * a.w + i0 + i]), ni, { p: q, size: 0.42 }); } if (u < nj && u > 0) { const j = Math.floor(u); ctx.save(); ctx.fillStyle = rgba(C.star, 0.45); ctx.fillRect(x, y + j * px, ni * px * (u - j), px); ctx.restore(); }
}
/* topic 2: the real street in haze, its histogram, and one stretch that acts on both */
const o12hz = () => once12('o12hz', () => { const a = hazy12(src12('city1', { nx: 640 })), H0 = hist12of(a), n = a.g.length; let s = 0, lo = 0, hi = 255; for (let v = 0; v < 256; v++) { s += H0[v]; if (s < n * 0.01) lo = v; if (s < n * 0.99) hi = v; } return { a: a, b: stretch12(a, lo, hi), f: K12.stretch(lo, hi) }; });
const o12su = (t) => io(t, S('c3') + 1.55, 1.7);
function o12haze(t) { const z = o12hz(), u = o12su(t); show12(z.a, 0, 0, W, H, { soft: 1 }); if (u > 0) { show12(z.b, 0, 0, W, H, { soft: 1, clip: [0, u] }); if (u < 1) glowLine(W * u, 0, W * u, H, C.star, 7); } }
function o12hazeTop(t) { const z = o12hz(); rise(t, S('c3') + 0.35, () => hist12(z.a, X(1230 - 235) - 235, 300, 470, 220, { p: lin(t, S('c3') + 0.45, 0.7), f: z.f, u: o12su(t), col: mix(C.a, C.b, o12su(t)), ends: undefined })); }
/* topic 3: a tenth of the pixels lost; the median of every 3 x 3 window brings the street back */
const o12nz = () => once12('o12nz', () => { const a = greyOf12(src12('city0', { x: 190, y: 90, w: 420, h: 236, nx: 420, ny: 236 })), n = noise12(a, 'sp', K12.SALT); return [n, median12(n, 3)]; });
const o12nu = (t) => mixN(0, 1, io(t, S('c4') + 1.2, 2.2));
function o12noise(t) { const [a, b] = o12nz(), u = o12nu(t); show12(a, 0, 0, W, H, { grey: 1 }); if (u > 0) { show12(b, 0, 0, W, H, { grey: 1, clip: [0, u] }); if (u < 1) glowLine(W * u, 0, W * u, H, C.star, 7); } }
function o12noiseTop(t) { const [a, b] = o12nz(), u = o12nu(t), fx = 640, fy = 350, cx = X(1056), cy = 392, on = u * W > fx + 24; rise(t, S('c4') + 0.35, () => mag12(fx, fy, 24, cx, cy, 172, () => { const P = zoom12(on ? b : a, { x: cx - 172, y: cy - 172, w: 344, h: 344, n: 15, cx: 210, cy: 118 * 350 / 360, grey: 1, num: 0, grid: 0.8 }); mark12(P, 208 + 0, 113, 3, 3, C.star, undefined, 6); }, C.star), 0); }
/* topic 4: a real row of the chapter's picture as runs, and back */
const o12row = () => once12('o12row', () => { const r = K12.rowOf('map', K12.ROW.rle, K12.ROW.x0, 36); let b = null; for (let i = 0; i <= 20; i++) { const q = r.slice(i, i + 16), g = K12.rle(q), z = Math.min(...g.map((k) => k.n)) - 3 * Math.abs(g.length - 4); if (!b || z > b.z) b = { v: q, r: g, z: z }; } return b; });
function o12same(t) { skyBack(t, { key: 9 }); }
function o12sameTop(t) {
  const s = S('c5'), R = o12row(), c = 70, x = 80, u = lin(t, s + 0.6, 0.8), q = lin(t, s + 1.25, 0.7), b = lin(t, s + 2.1, 0.8), ok = s + 2.95; rise(t, s + 0.15, () => row12(x, 152, c, R.v, {}));
  let i = 0; const cols = ['#4c7bd6', '#d68a3e', '#4fae7d', '#a96fd0', '#d05c72']; R.r.forEach((g, k) => { const a = x + i * c, w = g.n * c, m = a + w / 2, n = R.r.length, tx = 640 + (k - (n - 1) / 2) * Math.min(260, 1100 / n), z = clamp(u * n - k), y = clamp(q * n - k), f = clamp(b * n - k); i += g.n; if (z > 0) { glowLine(a + 7, 236, a + 7 + (w - 14) * z, 236, C.c, 8); } if (y > 0) { glowLine(m, 246, mixN(m, tx, eo3(y)), mixN(246, 292, eo3(y)), rgba(C.c, 0.7), 4); grp(y, () => { pill12(ltr(g.n + ' × ' + g.v), tx, 330, C.c, { size: 44 }); }); } if (f > 0) { glowLine(tx, 372, mixN(tx, m, eo3(f)), mixN(372, 420, eo3(f)), rgba(C.c, 0.7), 4); grp(f, () => row12(a, 432, c, R.v.slice(i - g.n, i), {})); } });
  rise(t, ok, () => { ctx.save(); dot(X(300), 556, 30, C.c); checkMark(X(300), 557, 2.0, C.onStar); ctx.restore(); say(T('the same, bit for bit'), X(350), 557, 54, C.c, AL('left')); });
}
/* topic 5: a real picture made 2.5, 5 and 10 times smaller, compressed and rebuilt for real */
const o12Q = [1, 2.5, 5, 10], o12lv = (t) => lin(t, cue('c6', 0) + 0.1, Math.max(1.2, cue('c6', 1) - cue('c6', 0) - 1.2));
const o12js = () => once12('o12js', () => { const a = greyOf12(src12('city0', { x: 80, y: 45, w: 640, h: 360, nx: 640 })); return [a, jpegAt12(a, 2.5), jpegAt12(a, 5), jpegAt12(a, 10)]; });
function o12loss(t) { const J = o12js(), k = Math.round(o12lv(t) * 3); show12(J[k], 0, 0, W, H, { grey: 1, sw: 200, sx: 236, sy: 118, soft: 0 }); shade(0.55, 'bottom'); }
function o12lossTop(t) {
  const u = o12lv(t), d = cue('c6', 1) - 0.2, v = u * 3, k = Math.floor(v + 0.5), r = Math.exp(mixN(Math.log(o12Q[Math.max(0, k - 1)]), Math.log(o12Q[k]), eio3(clamp((v + 0.5 - k) * 3)))); rise(t, S('c6') + 0.2, () => { glass(250, 468, 780, 126, { a: 0.90 }); ruler12(300, 540, 680, [[r, r > 9.95 ? '10' : r > 4.95 && r < 5.05 ? '5' : r < 1.05 ? '1' : r.toFixed(1), C.d, 1]], {}); }); rise(t, cue('c6', 0) + 0.1 + (cue('c6', 1) - cue('c6', 0)) * 0.55, () => { grp(1 - lin(t, d - 0.3, 0.22), () => pill12('10 times smaller', 640, 400, C.d, { size: 60 })); });
  rise(t, d, () => { ctx.save(); const s = T('Who decides?'); say(s, 640, 330, 132, C.star, 'center', { shadow: 50 }); ctx.restore(); });
}

/* ------------------------------------------------------------------ D · where we are going */
function o12back(t) { return strip12(0.03 + 0.0045 * (t - S('T3')), { lat: 38, lon: -4, hdg: 194, from: -0.16, cam: [0.02, 0.17, 0.40], look: [0.085, 0.045, 0] }); }
function o12backTop(t) {
  const c = cue('d1', 0) - 0.2, e = cue('d1', 1) - 0.25, x = 640, y = 92, w = 590, h = 452, B = budget12(1, 10), full = 330, v = lin(t, e, 0.8), f = mixN(1, 0.30, eo3(v)); rise(t, c, () => glass(x, y, w, h, { a: 0.86 })); const px = (z) => (HE ? x + w - z : x + z);
  [['collected', C.a, 1, c + 0.15], ['compressed', C.star, f, e], ['downloaded', C.flare, B.down / B.raw, c + 0.75]].forEach(([s, col, k, a], i) => rise(t, a, () => { const yy = y + 86 + i * 132; say(T(s), px(36), yy - 34, 38, col, AL('left')); ctx.save(); const ww = full * k * eo3(lin(t, a, 0.6)), xx = HE ? px(36) - ww : px(36); ctx.fillStyle = rgba(col, i === 1 ? 0.35 : 0.85); rrect(xx, yy - 2, Math.max(ww, 8), 46, 8); ctx.fill(); if (i === 1) { ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.setLineDash([12, 9]); ctx.stroke(); } ctx.restore(); qm(px(w - 74), yy + 14, i === 1 ? 118 : 72, i === 1 ? C.star : 'rgba(214,226,250,.55)', lin(t, a + 0.3, 0.5)); }));
}
function o12school(t) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f3efe2'); g.addColorStop(1, '#d9d2bd'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); for (let x = 0; x <= W; x += 40) line(x, 0, x, H, 'rgba(70,110,180,.28)', 1.5); for (let y = 0; y <= H; y += 40) line(0, y, W, y, 'rgba(70,110,180,.28)', 1.5); line(X(150), 0, X(150), H, 'rgba(200,60,60,.55)', 3); vignette(0.35); }
function o12schoolTop(t) {
  const c = cue('d2', 0) - 0.25, ink = '#1d3a78', wr = (s, x, y, z, a, d, col) => { const p = lin(t, a, d); if (p <= 0) return; ctx.save(); const w = measure(s, F.SN(z)); ctx.beginPath(); ctx.rect(x - w / 2 - 10, y - z, (w + 20) * p, 2 * z); ctx.clip(); text(s, x, y, col || ink, F.SN(z)); ctx.restore(); };
  rise(t, S('d2') + 0.1, () => text(T('school arithmetic'), 640, 104, '#7a2f2a', F.SN(fitText(T('school arithmetic'), 900, 60)))); wr('1.3 × 60 =', 520, 300, 150, S('d2') + 0.3, 1.1); wr('78', 1010, 300, 170, c + 0.55, 0.5, '#c0392b'); rise(t, c + 0.9, () => text(T('billion bits in one minute'), 640, 456, ink, F.SN(fitText(T('billion bits in one minute'), 900, 54))));
}
function o12know(t) { skyBack(t, { key: 5 }); }
function o12knowTop(t) {
  const c = cue('d2', 1) - 0.5, w = 560, h = 460, y = 80, d = Math.min(0.55, (S('d3') - c - 1.6) / 4); [['Chapter 8', C.a, ['pixels', 'bands']], ['Chapter 9', C.flare, ['bits', 'noise']]].forEach(([s, col, L], k) => { const x = X(60 + w / 2 + k * 600) - w / 2; slide(t, c + k * 0.3, () => { glass(x, y, w, h, { a: 0.82, edge: col }); say(T(s), x + w / 2, y + 54, 48, col); }, k ? 60 : -60);
    L.forEach((n, i) => rise(t, c + 0.85 + (k * 2 + i) * d, () => { const m = x + w / 2 + SX(i ? 132 : -132), yy = y + 218; if (n === 'pixels') { zoom12(o12car(), { x: m - 105, y: yy - 105, w: 210, h: 210, n: 7, cx: 396, cy: 220, grey: 0, r: 10, num: 0 }); } if (n === 'bands') stack12(o12bnd().slice(1, 5), m - 58, yy + 22, { w: 170, h: 130, gap: 40, col: (q) => S2COL12[q + 1] }); if (n === 'bits') { [180, 52, 101].forEach((v, r) => bits12row(m - 112, yy - 74 + r * 50, 28, v, 8, { col: C.flare })); } if (n === 'noise') { const z = o12nz()[0]; show12(z, m - 105, yy - 105, 210, 210, { grey: 1, sw: 70, sh: 70, sx: 172, sy: 78, r: 10 }); } say(T(n), m, y + 386, 46, C.text); })); });
}
function o12one(t) {       // into the parked car, down to one real pixel
  const s = S('d3') - 0.2, e = cue('d3', 1) - 0.1, u = io(t, s, e - s), n = Math.exp(mixN(Math.log(190), Math.log(3.5), u)), tx = 400.5, ty = 219.5, k = (n - 3.5) / (190 - 3.5), a = o12car(); const P = zoom12(a, { n: n * (1 - 0.006 * Math.max(0, t - e)), cx: tx + (400 - tx) * k, cy: ty + 0.03 + (225 - ty) * k, grey: 0, num: 0 }); return { P: P, e: e };
}
function o12oneTop(t, s) {
  shade(0.95, 'top'); const c = cue('d3', 0) - 0.2; rise(t, c, () => { const q = T('What is written inside one pixel?'); head(q, 640, 78, fit(q, 1160, 104)); }); if (t > s.e) { mark12(s.P, 400, 219, 1, 1, C.star, lin(t, s.e, 0.45), 11); const b = s.P(400, 219); qm(b.x + b.s / 2, b.y + b.s / 2 + 6, 270, C.star, lin(t, s.e + 0.15, 0.7)); }
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); FX12.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), T1 = S('T1') + 0.15, T2 = S('T2') + 0.25, T3 = S('T3') + 0.2;
    scene(t, 0, S('a3') - 0.05, keep(o12zoom), use(o12zoomTop), { first: 1 });
    scene(t, S('a3') - 0.05, T1, o12send, o12sendTop);
    const b = cue('b1', 1) - 0.5; scene(t, T1, b, keep(o12strip), use(o12stripTop));
    scene(t, b, S('b2') - 0.1, o12bands, o12bandsTop, { d: 0.5 });
    scene(t, S('b2') - 0.1, S('b3') - 0.1, o12sec, o12secTop, { d: 0.45 });
    scene(t, S('b3') - 0.1, S('b4') - 0.05, o12pass, o12passTop, { d: 0.5 });
    scene(t, S('b4') - 0.05, S('b5') - 0.05, o12mem, o12memTop, { d: 0.5 });
    const f = cue('b5', 1) - 0.5; scene(t, S('b5') - 0.05, f, o12day, o12dayTop, { d: 0.5 });
    scene(t, f, S('b6') - 0.1, o12use, o12useTop, { d: 0.45 });
    scene(t, S('b6') - 0.1, T2, o12near, o12nearTop, { d: 0.5 });
    scene(t, T2, S('c2') - 0.05, o12ask, o12askTop);
    const g = cue('c2', 1) - 0.2; scene(t, S('c2') - 0.05, g, o12five, o12fiveTop, { d: 0.45 });
    scene(t, g, S('c3') - 0.05, o12table, o12tableTop, { d: 0.45 });
    scene(t, S('c3') - 0.05, S('c4') - 0.1, o12haze, o12hazeTop, { d: 0.5 });
    scene(t, S('c4') - 0.1, S('c5') - 0.1, o12noise, o12noiseTop, { d: 0.5 });
    scene(t, S('c5') - 0.1, S('c6') - 0.1, o12same, o12sameTop, { d: 0.5 });
    scene(t, S('c6') - 0.1, T3, o12loss, o12lossTop, { d: 0.5 });
    [[g, S('c3') - 0.05], [S('c3') - 0.05, S('c4') - 0.1], [S('c4') - 0.1, S('c5') - 0.1], [S('c5') - 0.1, S('c6') - 0.1], [S('c6') - 0.1, T3]].forEach(([a, z], k) => { if (t > a && t < z) grp(Math.min(lin(t, a + 0.15, 0.3), 1 - lin(t, z - 0.2, 0.2)), () => o12head(t, k, a + 0.1, [0.6, undefined, undefined, 0.25][k])); });
    scene(t, T3, S('d2') - 0.05, o12back, o12backTop);
    const k = cue('d2', 1) - 0.45; scene(t, S('d2') - 0.05, k, o12school, o12schoolTop, { d: 0.5 });
    scene(t, k, S('d3') - 0.15, o12know, o12knowTop, { d: 0.45 });
    scene(t, S('d3') - 0.15, DUR + 5, keep(o12one), use(o12oneTop), { d: 0.5 });
  }
});
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages(IMGS12)]); };
window.VIDEO = VIDEO;
