/* Chapter 12 summary video ("from detector to file"): the scenes, on hq.js, space3d.js and ch12_kit.js.
   Storyboard: courses/apollo/chapters/12-image-processing-and-compression/videos/plan.md (ch12_summary), drawn in the look of hq.js.
   The thread: ONE real satellite picture (Landsat, a port, 10 x 5.6 km) walks the whole way, from the detector to the file, and at every station a small ledger says what the step
   gives (+) and what it costs (-). The rail of the five topics (a12srail) stands in the corner; in row d1 it opens into the whole ledger, and the question is which cost is allowed.
   Words, cards, the rail and the ledger follow reading order (X, SX, RX, AL); pictures of the ground, rows of pixels, histograms, graphs and blocks are never mirrored.
   Every number in a square, every histogram, every repaired or compressed picture is computed from the picture on the screen (K12). Names here start with a12s. */
'use strict';
Object.assign(DICT, {
  'Chapter 12 · Summary': 'פרק 12 · סיכום', 'From detector to file': 'מהגלאי לקובץ', 'How does an image become numbers,': 'איך תמונה הופכת למספרים,', 'and how do you make it smaller?': 'ואיך מקטינים אותה?', 'How do you make it smaller?': 'איך מקטינים אותה?',
  'a table of numbers': 'טבלה של מספרים', 'arithmetic': 'חשבון', 'levels': 'רמות', 'bits': 'ביטים', '1 bit': 'ביט אחד', 'light': 'אור', '12 to 14 bits': '12 עד 14 ביטים', '4,096 to 16,384': '4,096 עד 16,384', 'one 8-bit step': 'מדרגה אחת של 8 ביטים',
  'a measurement': 'מדידה', 'many bits': 'הרבה ביטים', 'contrast': 'ניגודיות', 'shades': 'גוונים', 'a clean image': 'תמונה נקייה', 'some detail': 'קצת פרטים', 'steeper edges': 'קצוות חדים', 'halos, noise': 'הילות ורעש', '×1.5 to ×3': 'פי 1.5 עד 3', 'nothing lost': 'שום דבר לא אבד', '×10 and more': 'פי 10 ויותר', 'color, fine detail': 'צבע ופרטים עדינים',
  'three numbers of light': 'שלושה מספרים של אור', 'more bands': 'עוד ערוצים', "the eye can't see it": 'העין לא רואה אותו', 'grey and flat': 'אפורה ושטוחה', 'histogram equalization': 'השוואת היסטוגרמה', 'stretch': 'מתיחה', 'no new shade': 'אין גוון חדש',
  'clipped: lost': 'נחתך: אבד', 'the original numbers': 'המספרים המקוריים', 'to display': 'כדי להציג', 'to measure': 'כדי למדוד', 'Gaussian noise': 'רעש גאוסי', 'salt and pepper': 'מלח ופלפל', "the smallest window that's enough": 'החלון הקטן שמספיק', 'detail erased': 'הפרטים נמחקו',
  'sharpening': 'חידוד', 'halo': 'הילה', 'no new detail': 'אין פרט חדש', 'what was there': 'מה שהיה שם', 'captured coarsely, then sharpened': 'נקלט גס, ואז חודד', 'one small picture': 'תמונה אחת קטנה', '1,843,200 bits': '1,843,200 ביט', 'collected': 'נאסף', 'sent down': 'יורד לקרקע',
  'the same numbers, fewer bits': 'אותם מספרים, פחות ביטים', 'repeats': 'חזרות', 'similar neighbors': 'שכנים דומים', 'the differences': 'ההפרשים', 'noise is random': 'הרעש אקראי', 'brightness': 'בהירות', 'color': 'צבע', 'coarse color': 'צבע גס', 'the picture': 'התמונה',
  'DCT': 'DCT', 'rewrites': 'כותבת מחדש', 'quantization': 'כימוי', 'erases': 'מוחק', 'high coefficients': 'המקדמים הגבוהים', 'the block': 'הבלוק', 'of 64 erased': 'מתוך 64 נמחקו', '×10': 'פי 10',
  'decoration': 'קישוט', 'part of the budget': 'חלק מהתקציב', '1.3 billion bits': '1.3 מיליארד ביט', 'every second': 'בכל שנייה', 'contact: about 10 minutes': 'קשר: בערך 10 דקות', 'without compression: almost 40 minutes': 'בלי דחיסה: כמעט 40 דקות', "doesn't fit": 'לא נכנס', 'one orbit, in minutes of downlink': 'הקפה אחת, בדקות של הורדה', 'satellite not to scale': 'הלוויין לא בקנה מידה',
  'What may be lost?': 'מה מותר לאבד?', 'It depends who reads': 'תלוי מי קורא', 'looks the same': 'נראית אותו דבר', 'the error': 'השגיאה', "the sensor's noise": 'הרעש של החיישן', 'smaller than the noise': 'קטנה מהרעש', 'larger than the noise': 'גדולה מהרעש',
  'Three things from the whole chapter': 'שלושה דברים מכל הפרק', 'an image is numbers': 'תמונה היא מספרים', 'every step is arithmetic': 'כל שלב הוא חשבון', 'mean of 9': 'ממוצע של 9', '− left neighbor': 'פחות השכן משמאל', 'the original': 'המקור', 'a copy for the eye': 'עותק בשביל העין', 'measure here': 'מודדים כאן',
  'Who reads the image?': 'מי קורא את התמונה?', 'an eye': 'עין', 'a calculation': 'חישוב', 'error': 'שגיאה', 'compression ratio': 'יחס הדחיסה', 'Your turn': 'תורכם', 'a civilian imaging satellite': 'לוויין צילום אזרחי', 'like Sentinel-2': 'דמוי Sentinel-2', 'vegetation index': 'מדד צמחייה', 'about 10 minutes': 'בערך 10 דקות', 'of contact per orbit': 'קשר בכל הקפה', 'for rent': 'להשכרה', 'near the pole': 'ליד הקוטב',
  'The plan': 'התוכנית', 'which compression?': 'איזו דחיסה?', 'what ratio?': 'באיזה יחס?', 'how many minutes?': 'כמה דקות קשר?', 'what do you give up?': 'על מה מוותרים?', 'the sandbox': 'ארגז החול', 'who asked for it?': 'מי ביקש אותה?', 'the request': 'הבקשה', 'the image': 'התמונה', 'Next chapter': 'הפרק הבא', 'The ground station': 'תחנת הקרקע', 'and the mission chain': 'ושרשרת המשימה', 'minutes': 'דקות', 'images enlarged': 'התמונות מוגדלות'
});

/* ------------------------------------------------------------------ small tools */
const a12sbtw = (id, k, f) => { const c = R[id].cues || [], a = k < 0 ? S(id) : cue(id, k), b = k + 1 < c.length ? cue(id, k + 1) : S(id) + (R[id].voice ? R[id].voice[0] + R[id].voice[1] : DD(id) * 0.96); return a + (b - a) * f; };      // a moment inside a row, f of the way from cue k to the next one (or to the end of the voice)
const a12sfit = (s, x, y, max, z, col, al, o) => { const q = T(s), n = fitText(q, max, z); say(q, x, y, n, col || C.text, al || 'center', o || { shadow: 28 }); return n; };
const a12shead = (s, x, y, max, z, col, al) => head(T(s), x, y, fit(T(s), max, z), col || C.text, al || 'center');
const a12sout = (t, t1, fn, d) => { const a = 1 - lin(t, t1 - (d || 0.3), d || 0.3); if (a > 0) grp(a, fn); };             // what is gone by t1
const a12sx = (r) => ltr('\u00d7' + r);
const a12sig = (v) => ltr((v > 0 ? '+' : v < 0 ? '\u2212' : '') + Math.abs(Math.round(v)));
function a12snote(s, x, y, al) { const w = measure(T(s), F.SN(26)) + 28, x0 = al === 'left' ? x - 14 : al === 'right' ? x + 14 - w : x - w / 2; ctx.save(); ctx.fillStyle = 'rgba(6,12,30,.76)'; rrect(x0, y - 21, w, 42, 12); ctx.fill(); ctx.restore(); note12(s, x, y, al); }
function a12stick(x, y, r, ok, p) { if (p <= 0) return; const s = 0.5 + 0.5 * spring(clamp(p)); ctx.save(); ctx.globalAlpha *= clamp(p * 2.5); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 16 * K; dot(0, 0, r, ok ? C.c : C.d); ctx.shadowBlur = 0; if (ok) checkMark(0, 1, r / 15, '#06231a'); else crossMark(0, 0, r / 15, '#2c0710'); ctx.restore(); }
function a12sframe(x, y, w, h, col, lw, r) { ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.9)'; ctx.shadowBlur = 14 * K; ctx.strokeStyle = col; ctx.lineWidth = lw || 5; rrect(x, y, w, h, r === undefined ? 10 : r); ctx.stroke(); ctx.restore(); }
function a12sscreen(x, y, w, h, fn, col) {          // a monitor with what fn draws on it
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 30 * K; ctx.fillStyle = '#c3cde2'; rrect(x + w / 2 - 30, y + h, 60, 38, 4); ctx.fill(); rrect(x + w / 2 - 84, y + h + 32, 168, 13, 6); ctx.fill(); ctx.fillStyle = '#1b2742'; rrect(x - 13, y - 13, w + 26, h + 26, 15); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = col || 'rgba(220,232,255,.7)'; ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); fn(); ctx.restore();
}
/* the ledger's sign: + gives, - costs, 0 nothing (a green tick). kind: 1, -1, 0 */
function a12sgn(x, y, r, kind) { ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 8 * K; dot(x, y, r, kind < 0 ? C.d : C.c); ctx.restore(); const ink = kind < 0 ? '#2c0710' : '#06231a'; if (!kind) { checkMark(x, y + 1, r / 15, ink); return; } line(x - r * 0.5, y, x + r * 0.5, y, ink, r * 0.24); if (kind > 0) line(x, y - r * 0.5, x, y + r * 0.5, ink, r * 0.24); }
/* the two lines of a step's ledger, side by side near the bottom of the picture */
function a12sled(t, t0, give, cost, o) {
  o = o || {}; const z = o.z || 36, y = o.y || 562, L = [[give, 1, t0], [cost, o.zero ? 0 : -1, t0 + (o.gap || 0.55)]].map(([s, k, a]) => { const q = T(s), n = fitText(q, 430, z); return { s: q, k: k, a: a, n: n, w: measure(q, F.SN(n)) + z * 2.35 }; }), g = 26; let x = (o.x || 640) - (L[0].w + L[1].w + g) / 2;
  L.forEach((q) => { const bx = RX(x, q.w), cx = HE ? bx + q.w - z * 0.86 : bx + z * 0.86; rise(t, q.a, () => { ctx.save(); rrect(bx, y - z * 0.86, q.w, z * 1.72, z * 0.86); ctx.fillStyle = 'rgba(6,11,28,.90)'; ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 16 * K; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = hx(q.k < 0 ? C.d : C.c, 'aa'); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); a12sgn(cx, y, z * 0.54, q.k); say(q.s, cx + SX(z * 0.84), y + 1, q.n, q.k < 0 ? C.d : C.c, AL('left'), { shadow: 0 }); }, 16, 0.4); x += q.w + g; });
}
const a12srgb = (a, key, fn) => once12('a12sc-' + a.key + key, () => { const p = fn(a.R, a), q = fn(a.G, a), r = fn(a.B, a); return { key: a.key + 'a12s' + key, w: a.w, h: a.h, g: grey12(p, q, r), R: p, G: q, B: r }; });

/* ------------------------------------------------------------------ the one picture of the film: 640 x 360 real pixels of the port, and the place in it that is read number by number */
const a12sA = () => src12('port', { x: 700, y: 360, w: 640, h: 360 }), a12sG = () => greyOf12(a12sA()), a12swide = () => src12('port', { nx: 1280 });
/* a smaller grey copy, every pixel the mean of the pixels under it. Computed here from the 1280-wide picture: a browser's own scaling of the file gave other values in another order of drawing */
const a12ssmall = (nx, ny) => once12('a12ssm' + nx, () => { const G = greyOf12(a12swide()), o = new Uint8Array(nx * ny), e = (i, n, m) => Math.round(i * m / n); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x0 = e(i, nx, G.w), x1 = e(i + 1, nx, G.w), y0 = e(j, ny, G.h), y1 = e(j + 1, ny, G.h); let s = 0; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) s += G.g[y * G.w + x]; o[j * nx + i] = Math.round(s / ((x1 - x0) * (y1 - y0))); } return { key: 'a12ssm' + nx, w: nx, h: ny, g: o, R: null, G: null, B: null }; });
const a12sT = [441, 160], a12sN = 15;                         // where the numbers are read (px of the picture), pixels across the frame
const a12sH = () => hazy12(a12sG());                            // the same picture in haze (the chapter's 'grey and flat')
const a12slim = (a, p) => once12('a12sl' + a.key + p, () => { const h = hist12of(a), n = a.g.length; let s = 0, lo = -1, hi = 255; for (let v = 0; v < 256; v++) { s += h[v]; if (lo < 0 && s >= n * p) lo = v; if (s < n * (1 - p)) hi = v + 1; } return [lo, hi]; });

/* ------------------------------------------------------------------ the rail of the five steps: small in the corner, and in row d1 the head of the whole ledger */
const A12SR = { x0: 46, st: 53, y: 44, r: 19 }, A12SC = { x0: 140, x1: 1140, y: 226, r: 60 };
const A12SL = [['a measurement', 'many bits', -1], ['contrast', 'shades', -1], ['a clean image', 'some detail', -1], ['×1.5 to ×3', 'nothing lost', 0], ['×10 and more', 'color, fine detail', -1]];
const a12seye = () => cue('d1', 1) - 0.35;
const a12snow = (t) => (t < S('T2') + 0.1 ? 0 : t < S('b3') - 0.05 ? 1 : t < S('T3') + 0.1 ? 2 : t < S('c2') - 0.05 ? 2.5 : t < S('c3') - 0.05 ? 3 : 4);
function a12srail(t) {
  const a = lin(t, S('T1') + 0.15, 0.35) * (1 - lin(t, a12seye() - 0.05, 0.25)); if (a <= 0) return; const v = io(t, S('T4') - 0.05, 0.75), now = a12snow(t), all = lin(t, S('c4'), 0.4);
  grp(a, () => {
    grp(1 - v, () => { const w = 5 * A12SR.st + 30; rrect(RX(14, w), 12, w, 64, 32); ctx.fillStyle = 'rgba(6,11,28,.82)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,215,255,.28)'; ctx.lineWidth = 2; ctx.stroke(); });
    const P = [0, 1, 2, 3, 4].map((k) => ({ x: X(mixN(A12SR.x0 + A12SR.st * k, mixN(A12SC.x0, A12SC.x1, k / 4), v)), y: mixN(A12SR.y, A12SC.y, v), r: mixN(A12SR.r, A12SC.r, v) }));
    P.forEach((p, k) => { if (k) { const q = P[k - 1]; line(q.x + SX(q.r), q.y, p.x - SX(p.r), p.y, k <= now ? 'rgba(220,230,250,.85)' : 'rgba(174,186,208,.35)', mixN(4, 6, v)); } });
    P.forEach((p, k) => { const cur = k === Math.floor(now) && now % 1 === 0, on = k <= now || v > 0; link12(k, p.x, p.y, p.r * (cur && !v && !all ? 1.18 : 1), { t: v > 0 ? t : 1.6, on: on, glow: (cur && !all) || v > 0.5 }); });
  });
}



/* ------------------------------------------------------------------ S · the picture is written line by line, becomes numbers, becomes a small file */
const a12smos = () => a12ssmall(24, 14);
function a12stitle(t) {
  const n = cue('s1', 0) - 0.75, m = cue('s1', 1) - 0.35, u = io(t, n, 0.95), z = io(t, m, 0.85), k = mixN(1, 0.175, z), w = W * k, h = H * k, x = 640 - w / 2, y = mixN(0, 262 - h / 2, z), sl = lin(t, -0.2, 3.2) * (H + 30), A = a12swide(); if (z > 0) { skyBack(t, { key: 4 }); grp(lin(z, 0.35, 0.5), () => file12(640, 268, 282, 320, C.c)); }
  show12(A, x, y, w, h, { a: z > 0 ? 1 : 0.24 }); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, sl); ctx.clip(); show12(A, x, y, w, h); ctx.restore(); if (sl < H) glowLine(0, sl, W, sl, C.star, 6);
  if (u > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, w * u, h); ctx.clip(); zoom12(a12smos(), { x: x, y: y, w: w, h: h, n: 24, cx: 12, cy: 7, num: 1, grid: 1 }); ctx.restore(); if (u < 1) glowLine(W * u, 0, W * u, H, C.star, 7); } if (z > 0) a12sframe(x, y, w, h, C.star, 3, 4);
}
function a12stitleTop(t) {
  const n = cue('s1', 0) - 1.75, m = cue('s1', 1) - 0.8; shade(0.96, 'top'); shade(lin(t, n - 0.2, 0.4) * 0.95, 'bottom'); a12sout(t, cue('s1', 1) - 0.1, () => { rise(t, 0.1, () => say(T('Chapter 12 · Summary'), 640, 72, 34, C.star, 'center', { ls: '0.05em' })); rise(t, 0.3, () => a12shead('From detector to file', 640, 172, 1120, 142)); });
  rise(t, n, () => a12sfit('How does an image become numbers,', 640, 502, 1100, 50)); rise(t, m, () => a12sfit('and how do you make it smaller?', 640, 566, 1100, 50, C.star)); a12sout(t, n, () => rise(t, 0.6, () => a12snote('satellite picture (Landsat)', X(1240), 590, AL('right'))));
}

/* a1 · one zoom into the picture until its numbers can be read; then one operation runs over all of them */
function a12szoom(t) {
  const z0 = S('a1') + 0.25, z1 = cue('a1', 0) - 0.15, u = eio3(lin(t, z0, z1 - z0)), n = Math.exp(mixN(Math.log(640), Math.log(a12sN), u)), q = (n - a12sN) / (640 - a12sN), o = { n: n, cx: mixN(a12sT[0], 320, q), cy: mixN(a12sT[1], 180, q), grey: io(t, z1 - 1.5, 1.1), num: lin(t, z1 - 0.35, 0.35) }, P = zoom12(a12sA(), o), w = io(t, cue('a1', 1) - 0.55, 1.1);
  if (w > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * w, H); ctx.clip(); zoom12(map12(a12sG(), 'p40', (v) => Math.min(255, v + 40)), Object.assign({}, o, { grey: 1 })); ctx.restore(); if (w < 1) glowLine(W * w, 0, W * w, H, C.star, 7); } return { P: P };
}
function a12szoomTop(t) {
  const a = cue('a1', 0) - 0.2, b = cue('a1', 1) - 0.65; a12sout(t, a, () => rise(t, S('a1') + 0.1, () => a12snote('satellite picture (Landsat)', X(1240), 590, AL('right'))));
  a12sout(t, b, () => rise(t, a, () => pill12('a table of numbers', 640, 300, C.star, { size: 84, max: 900 }), 20, 0.4)); rise(t, b + 0.05, () => pill12('arithmetic', 640, 222, C.star, { size: 84, max: 900 }), 20, 0.35); rise(t, b + 0.3, () => pill12(ltr('+ 40'), 640, 392, C.b, { size: 84 }), 20, 0.35);
}

/* ------------------------------------------------------------------ A · one detector as a well that fills with light; the bits are the ruler on its wall */
const A12SW = { w: 190, y0: 96, y1: 520 };
function a12slv(t) {        // how full the well is, 0..1
  const z = cue('a2', 0), w = a12sbtw('a2', 0, 0.36), b = cue('a2', 1); let v = 0.55 * eo3(lin(t, S('a2') - 0.1, 1.1)); v = mixN(v, 0, io(t, z - 0.4, 0.45)); v = mixN(v, 1, io(t, w - 0.35, 0.55)); return mixN(v, 0.655, io(t, b - 0.75, 0.6));
}
const a12snb = (t) => { const b = cue('a2', 1), e = cue('a2', 2) - 0.35, d = (e - b - 0.55) / 8; return t >= e ? (t > a12sbtw('a2', 2, 0.30) ? 14 : 12) : Math.min(8, 1 + Math.floor(Math.max(0, t - b + 0.1) / d)); };
function a12swell(t) { const A = a12sA(); show12(A, 0, 0, W, H, { sw: 46, sx: 418, sy: 146, soft: 0 }); shade(0.84, 'all'); vignette(0.4); }
function a12swellTop(t) {
  const { w, y0, y1 } = A12SW, cx = X(436), x0 = cx - w / 2, v = a12slv(t), hh = y1 - y0, sg = HE ? -1 : 1, wall = cx + sg * w / 2, b = cue('a2', 1) - 0.35, e = cue('a2', 2) - 0.35, n = a12snb(t), on = lin(t, b, 0.4), L = Math.pow(2, n), q = t > b ? Math.min(L - 1, Math.floor(v * L)) / (L - 1) : v, ys = y1 - hh * v, col = Math.round(255 * v), P0 = lin(t, S('a2') - 0.1, 0.4);
  grp(P0, () => {
    ctx.save(); let g = ctx.createLinearGradient(0, 0, 0, ys); g.addColorStop(0, 'rgba(255,226,150,.05)'); g.addColorStop(1, 'rgba(255,214,120,.30)'); ctx.fillStyle = g; ctx.fillRect(x0 + 6, 0, w - 12, ys); ctx.restore();
    const go = 1 - lin(t, b - 0.2, 0.4) * 0.65; for (let i = 0; i < 26; i++) { const f = (t * 1.15 + i * 0.6180) % 1, y = -10 + f * (ys + 6), px = x0 + 20 + ((i * 0.7548) % 1) * (w - 40); grp(go * Math.min(1, (1 - f) * 8), () => { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 14 * K; dot(px, y, 5, '#fff0c4'); ctx.restore(); }); }
    ctx.save(); rrect(x0, y0, w, hh + 10, 16); ctx.fillStyle = 'rgba(8,14,34,.78)'; ctx.fill(); ctx.clip(); g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#fff6d8'); g.addColorStop(1, '#c98a2c'); ctx.fillStyle = g; ctx.fillRect(x0, ys, w, y1 + 10 - ys); if (v > 0.004) { ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.fillRect(x0, ys - 3, w, 6); } ctx.restore();
    ctx.save(); ctx.strokeStyle = 'rgba(220,234,255,.85)'; ctx.lineWidth = 5; ctx.lineJoin = ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0 - 14); ctx.lineTo(x0, y1 - 4); ctx.quadraticCurveTo(x0, y1 + 12, x0 + 16, y1 + 12); ctx.lineTo(x0 + w - 16, y1 + 12); ctx.quadraticCurveTo(x0 + w, y1 + 12, x0 + w, y1 - 4); ctx.lineTo(x0 + w, y0 - 14); ctx.stroke(); ctx.restore(); say(T('light'), cx, 44, 44, C.star);
  });
  if (on > 0) grp(on, () => { const m = Math.min(n, 8), N = Math.pow(2, m), al = m > 6 ? 0.55 : 1; for (let i = 0; i <= N; i++) { const y = y1 - hh * i / N, big = i === 0 || i === N; line(wall + sg * 8, y, wall + sg * (big ? 62 : m > 5 ? 34 : 46), y, big ? C.text : rgba(C.b, al), big ? 4 : m > 6 ? 1 : m > 5 ? 1.6 : 3); } });
  a12sout(t, b, () => { const s = 262, px = X(880) - s / 2, py = 150, ink = v > 0.46 ? '#101726' : '#eef2fb'; rise(t, S('a2') + 0.35, () => { glowLine(wall + sg * 10, ys, HE ? px + s + 14 : px - 14, ys, 'rgba(244,199,103,.75)', 3, 1, [10, 10]); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 26 * K; ctx.fillStyle = 'rgb(' + col + ',' + col + ',' + col + ')'; rrect(px, py, s, s, 18); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(225,236,255,.9)'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); text(String(col), px + s / 2, py + s / 2 + 5, ink, F.SN(110)); say(T('pixel'), px + s / 2, py - 40, 40, C.ink2); });
    const z = cue('a2', 0) - 0.1, wh = a12sbtw('a2', 0, 0.36) - 0.05; if (t > z && t < wh) rise(t, z, () => say(T('black'), px + s / 2, 480, 72, C.text)); rise(t, wh, () => say(T('white'), px + s / 2, 480, 72, C.text)); });
  const F2 = (x, y, nn, z, al) => { const a = '2', c = String(nn), w1 = measure(a, F.SN(z)); say(a, x, y, z, C.text, 'left'); say(c, x + w1 + 4, y - z * 0.36, z * 0.6, C.b, 'left'); return w1 + 4 + measure(c, F.SN(z * 0.6)); };
  a12sout(t, e, () => rise(t, b + 0.1, () => { const z = 150, s = ' = ' + L, tot = measure('2', F.SN(z)) + 4 + measure('8', F.SN(z * 0.6)) + measure(' = 256', F.SN(z)), xx = X(884) - tot / 2, w1 = F2(xx, 300, n, z); say('=', xx + w1 + 40, 300, z * 0.8, C.text, 'left'); say(String(L), xx + w1 + 160, 300, z, C.star, 'left', { shadow: 24 }); const lab = T('levels'); say(lab, X(884), 430, 60, C.star); a12sfit(n === 1 ? '1 bit' : 'bits', X(884), 158, 300, 48, C.b); if (n > 1) { const wb = measure(T('bits'), F.SN(48)); say(String(n), X(884) - SX(wb / 2 + 14), 158, 48, C.b, AL('right')); } }));
  if (t > e) { const fy = y1 - hh * 0.655, cxm = X(690), r = 118, m = 1 + 0 * t, p = lin(t, e, 0.4), k14 = lin(t, a12sbtw('a2', 2, 0.30), 0.5); grp(p, () => { mag12(wall + sg * 26, fy, 13, cxm, 318, r, () => { ctx.fillStyle = '#0b1530'; ctx.fillRect(cxm - r, 318 - r, 2 * r, 2 * r); const H1 = 200, yb = 318 + H1 / 2, W1 = 70; [0, 1].forEach((i) => line(cxm - 104, yb - i * H1, cxm + 104, yb - i * H1, C.b, 8)); for (let i = 1; i < 64; i++) { const big = i % 4 === 0; line(cxm - (big ? W1 : 34), yb - H1 * i / 64, cxm + (big ? W1 : 34), yb - H1 * i / 64, big ? C.star : rgba(C.star, 0.75 * k14), big ? 3 : 1.4); } }, C.star); a12sfit('one 8-bit step', cxm, 480, 290, 28, C.b); });
    rise(t, e + 0.05, () => { a12sfit('12 to 14 bits', X(1054), 200, 392, 70, C.star); }); rise(t, a12sbtw('a2', 2, 0.18), () => { say(T('4,096 to 16,384'), X(1054), 306, fitText(T('4,096 to 16,384'), 392, 54), C.text); a12sfit('levels', X(1054), 376, 390, 44, C.ink2); }); a12sled(t, a12sbtw('a2', 2, 0.55), 'a measurement', 'many bits', { x: 860, gap: 0.6 }); }
}

/* a3 · one coloured pixel is three lamps; the satellite measures more layers of the same ground */
const A12SP = [300, 60];
function a12scol(t) { skyBack(t, { key: 6 }); }
function a12scolTop(t) {
  const A = a12sA(), k = A12SP[1] * 640 + A12SP[0], V = [A.R[k], A.G[k], A.B[k]], c = cue('a3', 0) - 0.25, z = a12sbtw('a3', 0, 0.30), u = io(t, c, 0.7) * (1 - io(t, z, 0.8)), x0 = RX(64, 560); slide(t, S('a3') - 0.05, () => { const P = zoom12(A, { x: x0, y: 96, w: 560, h: 400, n: 11, cx: A12SP[0] + 0.5, cy: A12SP[1] + 0.5, grey: 0, num: 0, r: 16 }); a12sframe(x0, 96, 560, 400, 'rgba(200,220,255,.6)', 3, 16); mark12(P, A12SP[0], A12SP[1], 1, 1, C.star, lin(t, S('a3') + 0.3, 0.5), 8); }, -50);
  rise(t, S('a3') + 0.35, () => lamps12(X(930), 318, 126, V[0] * u, V[1] * u, V[2] * u)); a12sout(t, z + 0.1, () => rise(t, c + 0.1, () => a12sfit('three numbers of light', X(930), 512, 560, 46, C.star))); rise(t, z + 0.35, () => a12sfit('black', X(930), 518, 420, 72)); a12snote('satellite picture (Landsat)', x0 + 280, 536);
}
const a12sbnd = () => once12('a12sbnd', () => { const V = src12('fields', { nx: 480 }), I = greyOf12(src12('nir', { nx: 480, ny: 270 })), ch = (n) => ({ key: 'a12sch' + n, w: V.w, h: V.h, g: V[n], R: null, G: null, B: null }); return [tint12(ch('B'), '#3f8cff'), tint12(ch('G'), '#45cf62'), tint12(ch('R'), '#ff5a4a'), tint12(I, '#b08cff')]; });
function a12sbands(t) { skyBack(t, { key: 8 }); }
function a12sbandsTop(t) {
  const c = cue('a3', 1) - 0.35, s = c - 0.45, e = a12sbtw('a3', 1, 0.45), p = io(t, s, 0.6), f = io(t, c, 0.7), B = a12sbnd(), nm = ['blue', 'green', 'red'], cols = ['#6aa8ff', '#5fdc7a', '#ff7a6c'];
  const C0 = stack12(B, HE ? 200 : 232, 350, { w: 400, h: 226, gap: 200 * (0.1 + 0.9 * p), a: (i) => (i < 3 ? 1 : f), col: (i) => (i < 3 ? cols[i] : C.e) }); nm.forEach((q, i) => { const a = C0(i); grp(lin(t, s + 0.25, 0.3), () => say(T(q), a.x, a.y + 168, 40, cols[i])); });
  if (f > 0) { const a = C0(3); rise(t, c + 0.1, () => { a12sframe(a.x - 170, a.y - 174, 340, 348, rgba(C.e, 0.0), 1); a12sfit('near infrared', a.x, a.y + 168, 330, 40, C.e); }); rise(t, c, () => a12sfit('more bands', 236, 148, 350, 60, C.e)); rise(t, e, () => { eye12(1126, 330, 62, [-0.9, 0]); a12sfit("the eye can't see it", 1126, 462, 250, 32, C.text); }); glowLine(1062, 404, 1190, 256, C.d, 10, lin(t, e + 0.35, 0.3)); }
  note12('aerial photograph', X(1240), 590, AL('right'));
}

/* ------------------------------------------------------------------ B · the greys counted, spread, evened */
const a12sfs = () => K12.stretch(...a12slim(a12sH(), 0.01)), a12sfe = () => { const E = once12('a12sE', () => K12.equalize(hist12of(a12sH()))); return (v) => E.T[v]; };
const a12sst = () => stretch12(a12sH(), ...a12slim(a12sH(), 0.01)), a12seq = () => equal12(a12sH());
const a12su = (t) => [io(t, cue('b1', 1) - 0.35, 0.9), io(t, a12sbtw('b1', 1, 0.30), 0.9)];
function a12shz(t) {
  const [u1, u2] = a12su(t); show12(a12sH(), 0, 0, W, H); [[a12sst(), u1], [a12seq(), u2]].forEach(([p, u]) => { if (u > 0) { show12(p, 0, 0, W, H, { clip: [0, u] }); if (u < 1) glowLine(W * u, 0, W * u, H, C.star, 7); } }); shade(0.55, 'bottom');
}
function a12shzTop(t) {
  const h = cue('b1', 0) - 0.3, f = a12sbtw('b1', 0, 0.42), [u1, u2] = a12su(t), fs = a12sfs(), fe = a12sfe(), n0 = K12.distinct(a12sH().g), n1 = K12.distinct(a12sst().g), n2 = K12.distinct(a12seq().g), n = u2 >= 1 ? n2 : u1 >= 1 ? n1 : n0, e = cue('b1', 2) - 0.5; shade(0.8 * lin(t, h, 0.4), 'top');
  rise(t, h, () => { const Q = hist12(a12sH(), 90, 330, 1100, 176, { p: lin(t, h + 0.05, 0.8), f: (v) => mixN(fs(v), fe(v), u2), u: u1, col: mix(C.a, C.b, u1), max: K12.hmax(hist12of(a12sH())) }); a12sout(t, cue('b1', 1) - 0.35, () => { const p = eo3(lin(t, f, 0.5)); if (p > 0) { brace12(Q.X(98) - 4, 304, Q.X(167) + 4, 304, p, C.star, { w: 6 }); } }); });
  const ti = t < cue('b1', 1) - 0.4 ? 0 : t < a12sbtw('b1', 1, 0.28) ? 1 : 2; [['histogram', C.a], ['stretch', C.b], ['histogram equalization', C.b]].forEach(([s, c], i) => { if (i === ti) rise(t, [h, cue('b1', 1) - 0.4, a12sbtw('b1', 1, 0.28)][i], () => a12sfit(s, X(330), 96, 580, 72, c, AL('left')), -18, 0.35); });
  rise(t, f - 0.1, () => { const q = T('shades'), z = 84, w0 = measure(String(n), F.SN(z)), ws = measure(q, F.SN(44)), gx = X(1216); const L = w0 + 16 + ws, l0 = HE ? gx : gx - L; ctx.save(); say(String(n), HE ? gx + L - w0 : l0, 206, z, C.star, 'left'); say(q, HE ? gx + L - w0 - 16 : l0 + w0 + 16, 212, 44, C.text, HE ? 'right' : 'left'); ctx.restore(); }); a12sout(t, cue('b1', 1) - 0.4, () => rise(t, f, () => a12sfit('grey and flat', X(330), 206, 560, 56, C.star, AL('left'))));
  rise(t, e, () => pill12('no new shade', X(330), 206, C.d, { size: 52, al: AL('left'), max: 520 }));
}

/* b2 · the same few pixels: stretched too far on the screen, untouched in the file */
const a12scl = () => { const L = a12slim(a12sH(), 0.12); return stretch12(a12sH(), L[0], L[1]); }, A12SB = [432.5, 163];
function a12sclip(t) { skyBack(t, { key: 3 }); }
function a12sclipTop(t) {
  const c = cue('b2', 0) - 0.35, d = a12sbtw('b2', 0, 0.58), m = cue('b2', 1) - 0.25, w = 536, h = 302, y = 100, xa = RX(66, w), xb = RX(1280 - 66 - w, w), u = io(t, d - 0.1, 0.8), n = Math.exp(mixN(Math.log(7), Math.log(560), u)), q = (n - 7) / 553, B = a12scl(), full = [320, 180];
  slide(t, S('b2') - 0.1, () => { a12sscreen(xa, y, w, h, () => { const P = zoom12(B, { x: xa, y: y, w: w, h: h, n: n, cx: mixN(A12SB[0], full[0], q), cy: mixN(A12SB[1], full[1], q), num: 1 }), a = (1 - lin(u, 0, 0.3)) * lin(t, c, 0.4); if (a > 0) grp(a * (0.75 + 0.25 * Math.sin(t * 6)), () => { for (let j = 161; j < 165; j++) for (let i = 429; i < 437; i++) if (B.g[j * 640 + i] === 255) { const p = P(i, j); ctx.strokeStyle = C.d; ctx.lineWidth = 5; ctx.strokeRect(p.x + 4, p.y + 4, p.s - 8, p.s - 8); } }); }, t > d ? C.star : t > c ? C.d : undefined); }, -50);
  slide(t, S('b2'), () => { ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 26 * K; ctx.fillStyle = '#0a1228'; rrect(xb, y, w, h, 12); ctx.fill(); ctx.restore(); zoom12(a12sH(), { x: xb, y: y, w: w, h: h, n: 7, cx: A12SB[0], cy: A12SB[1], num: 1, r: 12 }); a12sframe(xb, y, w, h, t > m ? C.c : C.a, 5, 12); }, 50);
  a12sout(t, d - 0.05, () => rise(t, c, () => a12sfit('clipped: lost', xa + w / 2, 494, 520, 60, C.d))); a12sout(t, m, () => rise(t, S('b2') + 0.15, () => a12sfit('the original numbers', xb + w / 2, 470, 540, 46, C.a)));
  rise(t, d, () => { eye12(xa + w / 2 - SX(190), 500, 46, [Math.sin(t * 2) * 0.5, 0.1]); a12sfit('to display', xa + w / 2 + SX(60), 502, 330, 56, C.star); }); rise(t, m, () => { calc12(xb + w / 2 - SX(196), 484, 124, '161', C.c); a12sfit('to measure', xb + w / 2 + SX(60), 484, 330, 56, C.c); }); a12sled(t, m + 0.9, 'contrast', 'shades', { y: 580, z: 30, gap: 0.35 });
}

/* ------------------------------------------------------------------ b3 · two kinds of noise side by side, each mended by its neighbours */
const A12SN = { x: 372, y: 40, w: 214, h: 241 };
const a12sN1 = () => once12('a12sN1', () => { const a = greyOf12(src12('port', { x: 700 + A12SN.x, y: 360 + A12SN.y, w: A12SN.w, h: A12SN.h })), g = noise12(a, 'gauss', 24, 5), s = noise12(a, 'sp', 0.08, 9), W9 = (p, i, j) => { const o = []; for (let q = -1; q <= 1; q++) for (let r = -1; r <= 1; r++) o.push(p.g[(j + q) * p.w + i + r]); return o; };
  const pick = (p, f) => { let b = null, m = -1; for (let j = 70; j < 110; j++) for (let i = 30; i < 180; i++) { const V = W9(p, i, j), e = f(V, a.g[j * a.w + i], V[4]); if (e > m) { m = e; b = { i: i, j: j, V: V }; } } return b; }, rng = (V) => Math.max(...V.filter((_, i) => i !== 4)) - Math.min(...V.filter((_, i) => i !== 4));
  const m3 = mean12(g, 3), d3 = median12(s, 3), G0 = pick(g, (V, v, c) => { const mn = V.reduce((p, q) => p + q, 0) / 9; return v > 60 && Math.abs(mn - v) < 3 ? Math.abs(c - v) - 0.5 * rng(V) : -1; }), S0 = pick(s, (V, v, c) => ((c === 0 || c === 255) && v > 60 && !V.some((q, i) => i !== 4 && (q === 0 || q === 255)) ? 300 - rng(V) : -1));
  return { a: a, L: [{ n: g, f: m3, w: mean12(g, 9), p: G0, r: Math.round(G0.V.reduce((p, q) => p + q, 0) / 9) }, { n: s, f: d3, w: median12(s, 9), p: S0, r: S0.V.slice().sort((p, q) => p - q)[4] }] }; });
const a12sm = () => ({ n: cue('b3', 0) - 0.25, a: [a12sbtw('b3', 0, 0.46), cue('b3', 1) - 0.1], w: a12sbtw('b3', 1, 0.50), b: a12sbtw('b3', 1, 0.77) });
function a12snoise(t) {
  const D = a12sN1(), m = a12sm(); D.L.forEach((q, i) => { const x = i * 640, o = { grey: 1, soft: 0, sw: 214, sh: 240.75, sx: 0, sy: 0 }, u = io(t, m.a[i], 0.8), big = t > m.w && t < m.b; show12(q.n, x, 0, 640, H, o); if (u > 0) { show12(big ? q.w : q.f, x, 0, 640, H, Object.assign({ clip: [0, u] }, o)); if (u < 1) glowLine(x + 640 * u, 0, x + 640 * u, H, C.star, 6); } }); line(640, 0, 640, H, C.star, 6); shade(0.62, 'top'); shade(0.55, 'bottom');
}
function a12snoiseTop(t) {
  const D = a12sN1(), m = a12sm(); D.L.forEach((q, i) => {
    const cx = 320 + 640 * i, s = 78, x = cx - s * 1.5, y = 172, r = m.a[i], u = io(t, r - 0.05, 0.45), col = C.c; rise(t, S('b3') + 0.05 + 0.15 * i, () => a12sfit(i ? 'salt and pepper' : 'Gaussian noise', cx, 112, 540, 46, C.e), -16);
    a12sout(t, m.w - 0.05, () => { rise(t, m.n + 0.1 * i, () => { glass(x - 14, y - 14, 3 * s + 28, 3 * s + 28, { a: 0.9, edge: C.star }); const V = q.p.V.slice(); if (u >= 0.5) V[4] = q.r; cells12(x, y, s, V, 3, { size: 0.40, col: (k) => (k === 4 ? (u >= 0.5 ? col : C.e) : null) }); const a = lin(t, m.n + 0.3, 0.35) * (1 - lin(t, r + 0.35, 0.3)); if (a > 0) grp(a, () => [0, 1, 2, 3, 5, 6, 7, 8].forEach((k) => { const px = x + (k % 3 + 0.5) * s, py = y + (Math.floor(k / 3) + 0.5) * s, ex = x + 1.5 * s, ey = y + 1.5 * s, f = 0.40 + 0.08 * Math.sin(t * 7); glowArrow(mixN(px, ex, 0.28), mixN(py, ey, 0.28), mixN(px, ex, f + 0.12), mixN(py, ey, f + 0.12), C.star, 5); })); }); });
    if (i) a12sout(t, m.w, () => a12snote('illustration', 1244, 590, 'right')); a12sout(t, m.w - 0.05, () => rise(t, r - 0.1, () => pill12(i ? 'median' : 'mean', cx, 476, C.c, { size: 62 }))); });
  if (t > m.w) { const k = t < m.b ? 9 : 3, a = t < m.b ? m.w : m.b, x = 640, y = 318, s = 210, c = s / k; rise(t, a, () => { glass(x - 140, y - 140, 280, 280, { a: 0.93, edge: t < m.b ? C.d : C.c }); for (let i = 0; i <= k; i++) { line(x - s / 2 + i * c, y - s / 2, x - s / 2 + i * c, y + s / 2, C.star, 4); line(x - s / 2, y - s / 2 + i * c, x + s / 2, y - s / 2 + i * c, C.star, 4); } dot(x, y, c * 0.3, C.star); }, 0, 0.3);
    if (t < m.b) rise(t, a + 0.05, () => pill12('detail erased', 640, 502, C.d, { size: 46 }), 14, 0.3); else { a12stick(x + 140, y - 140, 34, true, lin(t, a + 0.1, 0.4)); rise(t, a + 0.05, () => pill12("the smallest window that's enough", 640, 498, C.star, { size: 42, max: 900 }), 14, 0.3); } a12sled(t, m.b + 0.15, 'a clean image', 'some detail', { gap: 0.25 }); }
}

/* b4 · an edge gets steeper and overshoots; a detail that was not captured does not come back */
const A12SE = { x: 420, y: 160, n: 44, row: 176 }, a12sk = (t) => { const c = cue('b4', 0); return t < c - 0.05 ? 0 : t < c + 0.5 ? 1 : t < c + 1.05 ? 2 : 3; };
function a12sedge(t) { skyBack(t, { key: 9 }); }
function a12sedgeTop(t) {
  const G = a12sG(), k = a12sk(t), p = k ? sharpen12(G, k) : G, x = 60, y = 112, w = 520, h = 390, P = zoom12(p, { x: x, y: y, w: w, h: h, n: A12SE.n, cx: A12SE.x + A12SE.n / 2, cy: A12SE.y + A12SE.n * 0.375, num: 0, grid: 0, r: 14 }), py = P(0, A12SE.row).y + P(0, 0).s / 2; a12sframe(x, y, w, h, C.a, 4, 14); glowLine(x, py, x + w, py, C.star, 5); rise(t, cue('b4', 0) - 0.3, () => a12sfit('sharpening', 640, 58, 800, 72, C.star));
  glass(628, 112, 592, 390); const Q = profile12(664, 148, 524, 322, [[G, rgba(C.a, 0.9), 5]].concat(k ? [[p, C.star, 7]] : []), { row: A12SE.row, x0: A12SE.x, x1: A12SE.x + A12SE.n, min: -8, max: 262 }), e = cue('b4', 0) + 1.2; let hi = 0, lo = 0, a = -1, b = -1; const jm = a12sjump(); for (let i = jm - 3; i <= jm + 4; i++) { const r = A12SE.row * 640 + i, d = p.g[r] - G.g[r]; if (i <= jm && d > hi) { hi = d; a = i; } if (i > jm && d < lo) { lo = d; b = i; } }
  if (k && t > e) { const V = (i) => p.g[A12SE.row * 640 + i], q = lin(t, e, 0.35); grp(q, () => { [a, b].forEach((i) => { if (i > 0) { ctx.save(); ctx.shadowColor = C.d; ctx.shadowBlur = 14 * K; circle(Q.X(i), Q.Y(V(i)), 26 + 14 * (1 - eo3(q)), C.d, 6); ctx.restore(); } }); }); rise(t, e, () => a12sfit('halo', a12shalo(Q, a, b).x, a12shalo(Q, a, b).y, 220, 52, C.d)); }
  a12snote('satellite picture (Landsat)', x + w / 2, 538); a12sled(t, e + 0.25, 'steeper edges', 'halos, noise', { x: HE ? 356 : 924, y: 548, z: 30, gap: 0.2 });
}
const a12sjump = () => once12('a12sjm', () => { const G = a12sG(); let m = 0, k = 0; for (let i = A12SE.x + 2; i < A12SE.x + A12SE.n - 3; i++) { const r = A12SE.row * 640 + i, d = G.g[r] - G.g[r + 1]; if (d > m) { m = d; k = i; } } return k; });
const a12shalo = (Q, a, b) => ({ x: (Q.X(a) + Q.X(b)) / 2 + 128, y: 216 });
const A12SD = { x: 150, y: 200, w: 160, h: 180 }, a12sfine = () => src12('stadium', A12SD), a12scrs = () => coarse12(a12sfine(), 8), a12sshp = () => a12srgb(a12scrs(), 'sh', (p, a) => { const m = K12.meanFilter(p, a.w, a.h, 17); return Uint8Array.from(p, (v, i) => clamp(Math.round(v + 1.2 * (v - m[i])), 0, 255)); });
function a12sdet(t) { const u = io(t, a12sde() + 0.3, 0.55); show12(a12scrs(), 0, 0, 640, H, { soft: 0 }); if (u > 0) { show12(a12sshp(), 0, 0, 640, H, { soft: 0, clip: [0, u] }); if (u < 1) glowLine(640 * u, 0, 640 * u, H, C.star, 6); } show12(a12sfine(), 640, 0, 640, H, { soft: 1 }); line(640, 0, 640, H, C.star, 6); shade(0.7, 'top'); shade(0.45, 'bottom'); }
const a12sde = () => cue('b4', 1) - 0.95;
function a12sdetTop(t) { const s = a12sde(); rise(t, s + 0.1, () => a12sfit('sharpening', 320, 122, 520, 60, C.star)); rise(t, s + 0.2, () => a12sfit('what was there', 960, 122, 560, 60, C.c)); rise(t, cue('b4', 1) - 0.35, () => pill12('no new detail', 320, 520, C.d, { size: 60, max: 560 })); a12snote('aerial photograph', 1244, 590, 'right'); }

/* ------------------------------------------------------------------ C · the second half: how do you make it smaller. One small picture and all its bits; the satellite between two pipes */
Object.assign(DICT, { 'lossless compression': 'דחיסה משמרת', 'lossy compression': 'דחיסה מאבדת', 'the block rewritten': 'הבלוק בכתיב אחר' });
const a12ssheet = (key, fn) => once12('a12ssh' + key + K, () => { const c = document.createElement('canvas'); c.width = Math.round(W * K); c.height = Math.round(H * K); const keep = ctx; ctx = c.getContext('2d'); ctx.setTransform(K, 0, 0, K, 0, 0); try { fn(); } finally { ctx = keep; } return c; });
const a12sbitsheet = () => a12ssheet('bits', () => { const g = a12sG().g, cw = 20, ch = 27; for (let j = 0; j < 27; j++) for (let i = 0; i < 64; i++) { const n = j * 64 + i, b = (g[(n >> 3) + 640 * 150 + 260] >> (7 - (n & 7))) & 1; text(String(b), 10 + i * cw, 14 + j * ch, b ? '#ffd9c4' : 'rgba(255,140,90,.62)', F.SN(22)); } });
const a12sbig = () => a12sbtw('c1', 0, 0.42);
function a12shalf(t) {
  const b = a12sbig(), u = io(t, b - 0.55, 0.8), w = mixN(W, 400, u), h = w * 9 / 16, x = 640 - w / 2, y = mixN(0, 236 - h / 2, u), q = lin(t, b, 2.0);
  if (u > 0) { skyBack(t, { key: 5 }); if (q > 0) { ctx.save(); ctx.beginPath(); ctx.arc(640, 236, 180 + 700 * eio3(q), 0, 7); ctx.clip(); ctx.globalAlpha *= 0.62; ctx.drawImage(a12sbitsheet(), 0, 0, W, H); ctx.restore(); } }
  show12(a12sA(), x, y, w, h, { shadow: u > 0 ? 1 : 0 }); if (u > 0) a12sframe(x, y, w, h, C.star, 4, 4); if (u < 1) grp(1 - u, () => shade(0.75, 'all'));
}
function a12shalfTop(t) {
  const b = a12sbig(); a12sout(t, b - 0.3, () => rise(t, S('T3') + 0.35, () => a12shead('How do you make it smaller?', 640, 330, 1120, 112))); if (t > b - 0.2) { rise(t, b - 0.05, () => pill12('one small picture', 640, 412, C.star, { size: 42 })); const n = Math.round(1843200 * io(t, b + 0.1, 1.5)), s = ltr(n.toLocaleString('en-US')); rise(t, b + 0.05, () => { glass(330, 456, 620, 124, { a: 0.93 }); const full = T('1,843,200 bits'), z = fitText(full, 560, 78), tail = HE ? ' ביט' : ' bits', wn = measure('1,843,200', F.SN(z)), wt = measure(tail, F.SN(z)); const x0 = 640 - (wn + wt) / 2; if (HE) { say(tail.trim(), x0, 520, z, C.flare, 'left'); say(s, x0 + wt + wn, 520, z, C.flare, 'right'); } else { say(s, x0 + wn, 520, z, C.flare, 'right'); say('bits', x0 + wn + measure(' ', F.SN(z)), 520, z, C.flare, 'left'); } }); }
}
function a12spipe(t) { const s = still('a12slimb', { cam: G3.mul(G3.ll(10, 20), 2.0), look: G3.mul(G3.ll(48, 20), 1.35), up: G3.ll(80, 20), fov: 34, sun: G3.ll(30, -10), sky: 'still' }); ctx.drawImage(s.cv, 0, 0, W, H); shade(0.35, 'all'); }
function a12spipeTop(t) {
  const c = cue('c1', 1) - 0.35, p = eo3(lin(t, c - 0.05, 0.55)), q = eo3(lin(t, c + 0.75, 0.5)), sx = X(620), w1 = 130, w2 = w1 * 560 / 1300; pipe12(X(-60), 250, sx - SX(60), 250, w1, { t: t, col: C.star, sp: HE ? 260 : 260, p: p }); pipe12(sx + SX(60), 280, X(1090), 478, w2, { t: t, col: C.flare, sp: 200, p: q }); sat12('a12sp', sx, 262, 560, {}); grp(q, () => dish12(X(1130), 588, 1.15, HE ? 58 : -58)); rise(t, c + 0.1, () => a12sfit('collected', X(240), 138, 420, 60, C.star)); rise(t, c + 0.85, () => a12sfit('sent down', X(1000), 300, 440, 60, C.flare)); a12snote('satellite not to scale', X(40), 590, AL('left'));
}

/* c2 · the same numbers in fewer bits; and where it stops */
const a12smap = () => once12('a12smap', () => K12.rowOf('map', 17, 106, 20)), a12snoiseAt = () => cue('c2', 2) - 0.25, a12sprd = () => cue('c2', 1) - 0.35;
const a12srowd = () => once12('a12srw', () => { const G = greyOf12(a12swide()), n = 14; let b = null, m = 1e9; for (let y = 60; y < 660; y += 3) for (let x = 200; x < 640; x += 5) { let s = 0, mx = 0, f = 0; for (let i = 1; i < n; i++) { const d = G.g[y * 1280 + x + i] - G.g[y * 1280 + x + i - 1]; s += Math.abs(d); mx = Math.max(mx, Math.abs(d)); f += d === 0; } const v = Math.abs(mx - 6) * 5 + Math.abs(s - 32) + 4 * Math.max(0, f - 2) + (G.g[y * 1280 + x] < 70 ? 50 : 0); if (v < m) { m = v; b = [x, y]; } } const V = Array.from({ length: n }, (_, i) => G.g[b[1] * 1280 + b[0] + i]), N = noise12(G, 'gauss', 3, 7), U = Array.from({ length: n }, (_, i) => N.g[b[1] * 1280 + b[0] + i]); const ent = (d) => { const h = {}; let e = 0; d.forEach((v) => (h[v] = (h[v] || 0) + 1)); for (const k in h) e -= h[k] / d.length * Math.log2(h[k] / d.length); return 8 / e; }; return { V: V, U: U, r0: ent(K12.diffs(G.g, 1280)), r1: ent(K12.diffs(N.g, 1280)) }; });
function a12sless(t) { skyBack(t, { key: 7 }); }
function a12slessTop(t) {
  const p = a12sprd(), z = a12snoiseAt(), s0 = S('c2') - 0.05, rl = a12sbtw('c2', 0, 0.40), lz = a12sbtw('c2', 0, 0.54), rp = a12sbtw('c2', 0, 0.82);
  rise(t, s0 + 0.05, () => a12sfit('lossless compression', X(790), 70, 820, 72, C.c)); a12sout(t, z, () => rise(t, s0 + 0.5, () => a12sfit('the same numbers, fewer bits', X(790), 142, 820, 46, C.text)));
  a12sout(t, p, () => { const M = a12smap(), s = 61, x = 30, y = 306; row12(x, y, s, M, { p: lin(t, s0 + 0.2, 0.7), runs: K12.rle(M), rp: lin(t, rl, 0.8), head: t > rl && t < rl + 0.9 ? 20 * lin(t, rl, 0.8) : undefined }); const e = eo3(lin(t, lz, 0.6)); back12(x, y, s, 9, 8, 5, e, C.star); rise(t, rl + 0.1, () => say('RLE', 360, 486, 72, C.c)); rise(t, lz + 0.1, () => say('LZ77', 920, 486, 72, C.star)); rise(t, rp, () => a12sfit('repeats', 640, 486, 300, 60, C.text)); a12snote('synthetic image', X(1240), 590, AL('right')); });
  if (t > p) { const D = a12srowd(), n = 14, s = 84, x = 52, u = io(t, z - 0.1, 0.6), y1 = 216, y2 = mixN(372, 196, u), nz = t > z + 0.15, V = nz ? D.U : D.V, d = V.slice(1).map((v, i) => v - V[i]), pd = lin(t, p + 0.75, 0.9);
    grp(1 - u, () => { rise(t, p + 0.05, () => row12(x, y1, s, D.V, {})); rise(t, p + 0.15, () => a12sfit('similar neighbors', 640, 334, 700, 34, C.a)); });
    d.forEach((v, i) => { const a = clamp(pd * 13 - i); if (a <= 0) return; const cx = x + (i + 1.5) * s; grp(a, () => { rrect(cx - s / 2 + 3, y2 + 3, s - 6, s - 6, 10); ctx.fillStyle = nz ? 'rgba(60,34,110,.92)' : 'rgba(10,54,48,.92)'; ctx.fill(); ctx.strokeStyle = nz ? C.e : C.c; ctx.lineWidth = 3; ctx.stroke(); text(a12sig(v), cx, y2 + s / 2 + 2, nz ? C.e : C.c, F.SN(38)); }); });
    a12sout(t, z + 0.1, () => rise(t, p + 0.9, () => a12sfit('the differences', 640, 498, 700, 46, C.c))); rise(t, z + 0.1, () => a12sfit('noise is random', 640, 326, 760, 60, C.e));
    const r0 = a12sbtw('c2', 2, 0.18), f = eo3(lin(t, r0 + 0.3, 1.0)), rr = mixN(1, D.r0, f); rise(t, r0, () => { const X0 = ruler12(170, 446, 940, [], { band: [1.5, 3], bp: lin(t, r0 + 0.9, 0.6) }); const px = X0(rr); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; dot(px, 446, 17, C.star); ctx.restore(); tri([px, 424], [px - 14, 400], [px + 14, 400], C.star); say(ltr('\u00d7' + rr.toFixed(1)), px, 380, 40, C.star); }); a12sled(t, a12sbtw('c2', 2, 0.60), '×1.5 to ×3', 'nothing lost', { zero: 1, gap: 0.35, y: 556 }); }
}

/* c3 · what lossy compression gives up: the detail of the colour, the high shares of every block */
const a12sjpc = (a, q) => once12('a12sjc' + a.key + q, () => { const w = a.w, h = a.h, w2 = w >> 1, h2 = h >> 1, Y = new Uint8Array(w * h), cb = new Float32Array(w2 * h2), cr = new Float32Array(w2 * h2); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = y * w + x, r = a.R[k], g = a.G[k], b = a.B[k], i = (y >> 1) * w2 + (x >> 1); Y[k] = Math.round(0.299 * r + 0.587 * g + 0.114 * b); cb[i] += (128 - 0.168736 * r - 0.331264 * g + 0.5 * b) / 4; cr[i] += (128 + 0.5 * r - 0.418688 * g - 0.081312 * b) / 4; }
  const u8 = (p) => Uint8Array.from(p, (v) => clamp(Math.round(v), 0, 255)), A = K12.jpeg(Y, w, h, q), B = K12.jpeg(u8(cb), w2, h2, q), D = K12.jpeg(u8(cr), w2, h2, q), R0 = new Uint8Array(w * h), G0 = new Uint8Array(w * h), B0 = new Uint8Array(w * h), c8 = (v) => clamp(Math.round(v), 0, 255); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const k = y * w + x, i = (y >> 1) * w2 + (x >> 1), l = A.img[k], u = B.img[i] - 128, v = D.img[i] - 128; R0[k] = c8(l + 1.402 * v); G0[k] = c8(l - 0.344136 * u - 0.714136 * v); B0[k] = c8(l + 1.772 * u); }
  return { key: a.key + 'a12sjc' + q, w: w, h: h, g: A.img, R: R0, G: G0, B: B0, ratio: 24 * w * h / (8 * w * h / A.ratio + 8 * w2 * h2 / B.ratio + 8 * w2 * h2 / D.ratio), err: A.err }; });
const a12sj10 = () => a12sjpc(a12swide(), 86);
const a12sclr = () => once12('a12sclr', () => { const a = src12('port', { x: 1000, y: 400, w: 320, h: 240 }), f = 8, w = 320, h = 240, L = new Uint8Array(w * h), ch = ['R', 'G', 'B'], D = ch.map(() => new Float32Array(w * h / f / f)), c8 = (v) => clamp(Math.round(v), 0, 255); for (let k = 0; k < w * h; k++) L[k] = Math.round(0.299 * a.R[k] + 0.587 * a.G[k] + 0.114 * a.B[k]); ch.forEach((c, n) => { for (let k = 0; k < w * h; k++) D[n][(Math.floor(k / w / f)) * w / f + Math.floor((k % w) / f)] += (a[c][k] - L[k]) / f / f; });
  const mk = (key, base) => { const o = ch.map((c, n) => Uint8Array.from({ length: w * h }, (_, k) => c8((base === null ? L[k] : base) + D[n][(Math.floor(k / w / f)) * w / f + Math.floor((k % w) / f)]))); return { key: 'a12s' + key, w: w, h: h, g: L, R: o[0], G: o[1], B: o[2] }; }; return { L: { key: 'a12sL', w: w, h: h, g: L, R: null, G: null, B: null }, C: mk('cC', 128), S: mk('cS', null) }; });
const a12sbk = () => a12sbtw('c3', 0, 0.50), a12sjp = () => cue('c3', 2) - 0.3;
function a12sloss(t) { skyBack(t, { key: 9 }); }
function a12slossTop(t) {
  const D = a12sclr(), w = 356, h = 267, y = 158, xs = [58, 462, 866], s0 = S('c3') - 0.05, f = a12sbtw('c3', 0, 0.20), Q = [[D.L, 'brightness', C.text, s0 + 0.15], [D.C, 'coarse color', C.d, f], [D.S, 'the picture', C.star, f + 0.75]]; rise(t, s0 + 0.05, () => a12sfit('lossy compression', X(790), 74, 820, 72, C.d));
  Q.forEach(([p, n, c, a], i) => rise(t, a, () => { show12(p, xs[i], y, w, h, { grey: i === 0 ? 1 : 0, shadow: 1, soft: 0 }); a12sframe(xs[i], y, w, h, c, 4, 4); a12sfit(n, xs[i] + w / 2, y + h + 48, w, 52, c); if (i) text(i === 1 ? '+' : '=', xs[i] - 24, y + h / 2, C.text, F.SN(52)); })); a12snote('satellite picture (Landsat)', X(1240), 590, AL('right'));
}
const a12sB = () => once12('a12sB', () => { const G = a12sG(); let m = 1e9, o = null; for (let y = 8; y < 36; y++) for (let x = 10; x < 60; x++) { const b = block12(G, x, y, 50), z = Math.abs(b.zeros - 46), v = Math.max(...b.src) - Math.min(...b.src); if (v > 90 && v < 190 && z < m) { m = z; o = b; } } return o; });
function a12sblk(t) { const A = a12sA(); show12(A, 0, 0, W, H, { sw: 160, sx: 360, sy: 120, soft: 0 }); shade(0.88, 'all'); }
function a12sblkTop(t) {
  const B = a12sB(), a = a12sbk(), q = cue('c3', 1) - 0.25, s = 42, y = 124, xL = 60, xR = 1280 - 60 - 8 * s, u = lin(t, a + 0.75, 1.1), v = lin(t, q + 0.15, 0.9); glass(xL - 16, y - 16, 8 * s + 32, 8 * s + 32, { a: 0.9 }); glass(xR - 16, y - 16, 8 * s + 32, 8 * s + 32, { a: 0.9 });
  cells12(xL, y, s, B.src, 8, { size: 0.42 }); K12.ZZ.forEach((k, n) => { const e = clamp(u * 72 - n); if (e <= 0) return; const kx = k % 8, ky = k >> 3, px = xR + kx * s, py = y + ky * s, z = B.Q[k] === 0, g = z ? clamp(v * 72 - (63 - n)) : 0; grp(e, () => { rrect(px + 2, py + 2, s - 4, s - 4, 5); ctx.fillStyle = mix(mix('#12305a', '#4aa3ff', clamp(Math.abs(B.F[k]) / 120)), '#2a1426', g); ctx.fill(); if (g > 0.02) { ctx.strokeStyle = rgba(C.d, 0.55 * g); ctx.lineWidth = 2; ctx.stroke(); } const val = g > 0.5 ? 0 : B.F[k]; if (!(g > 0.5)) text(a12sig(val).replace('+', ''), px + s / 2, py + s / 2 + 1, C.text, F.SN(Math.abs(val) > 99 ? 15 : 18)); else line(px + 13, py + s / 2, px + s - 13, py + s / 2, rgba(C.d, 0.8), 3); }); });
  rise(t, a + 0.1, () => a12sfit('the block', xL + 4 * s, 516, 400, 46, C.a)); a12sout(t, q, () => { glowArrow(xL + 8 * s + 40, 318, xR - 40, 318, C.a, 9, u); if (u > 0.9) glowArrow(xR - 40, 366, xL + 8 * s + 40, 366, C.a, 6, lin(t, a + 1.95, 0.4)); rise(t, a + 0.6, () => { say('DCT', 640, 190, 84, C.a); a12sfit('rewrites', 640, 262, 300, 50, C.text); }); rise(t, a + 1.7, () => a12sfit('the block rewritten', xR + 4 * s, 516, 392, 46, C.a)); });
  const nz = Math.round(B.zeros * v); rise(t, q, () => { a12sfit('quantization', 640, 176, 370, 66, C.d); a12sfit('erases', 640, 246, 300, 50, C.text); say(String(nz), 640, 356, 110, C.d); a12sfit('of 64 are zero', 640, 440, 330, 40, C.text); }); rise(t, q + 0.35, () => a12sfit('the high coefficients', xR + 4 * s, 516, 392, 42, C.d));
}
Object.assign(DICT, { 'the high coefficients': 'המקדמים הגבוהים', 'of 64 are zero': 'מתוך 64 הם אפס', '×3': 'פי 3' });
function a12sten(t) { const a = a12sjp(), u = 0.5 * io(t, a + 0.1, 0.8); split12(a12swide(), a12sj10(), 0, 0, W, H, u, { sx: 100, sy: 0, sw: 900, sh: 506.25 }); }
function a12stenTop(t) { const a = a12sjp(); shade(0.7, 'top'); shade(0.5, 'bottom'); rise(t, a + 0.15, () => a12sfit('JPEG', 320, 130, 400, 64, C.text)); rise(t, a + 0.35, () => pill12('×10', 320, 320, C.star, { size: 120 })); rise(t, a + 0.25, () => a12sfit('original', 960, 130, 400, 64, C.text)); a12sled(t, a + 0.75, '×10 and more', 'color, fine detail', { gap: 0.35 }); }

/* c4 · Sentinel-2 over the Earth and one orbit in minutes of downlink */
function a12sbud(t) { const u = lin(t, S('c4') - 0.1, 12) * 0.10; const Q = strip12(u - 0.05, { lat: 38, lon: 2, hdg: 196, from: -0.2, ref: 0.03, size: 400, view: 'a12s', cam: [-0.30, 0.24, 0.24 * SX(1)], look: [0.05, 0.075, 0], fov: 34, sun: [0.3, 0.75, -0.5] }); shade(0.45, 'bottom'); return Q; }
function a12sbudTop(t, Q) {
  const b = cue('c4', 0) - 0.2, d = a12sbtw('c4', -1, 0.42), n = a12sbtw('c4', 1, 0.36), r = a12sbtw('c4', 1, 0.62), k = cue('c4', 2) - 0.2, B = budget12(1, 10); a12sout(t, n, () => { a12sout(t, b + 0.1, () => rise(t, d - 0.2, () => { const z = a12sfit('decoration', 640, 150, 600, 84, C.ink2), w = measure(T('decoration'), F.SN(z)); strikeOut(640 - w / 2 - 14, 640 + w / 2 + 14, 152, lin(t, d + 0.2, 0.35)); })); rise(t, b, () => a12sfit('part of the budget', 640, 150, 900, 84, C.star)); });
  rise(t, n, () => { a12sfit('1.3 billion bits', X(850), 100, 780, 84, C.flare); a12sfit('every second', X(850), 176, 600, 48, C.text); }); if (Q.sat && t > cue('c4', 1) - 0.3) a12sout(t, r + 0.1, () => rise(t, cue('c4', 1) - 0.3, () => pill12('Sentinel-2', Q.sat.x, Q.sat.y + 118, C.text, { size: 34 }), 10));
  const x0 = 130, x1 = 1150, xx = (m) => x0 + (x1 - x0) * m / 40, e = lin(t, r, 0.4), y1 = 380, y2 = 470; if (e > 0) grp(e, () => { glass(90, 326, 1100, 262, { a: 0.90 }); for (let m = 0; m <= 40; m += 10) { line(xx(m), 350, xx(m), 536, 'rgba(200,220,255,.28)', 2); say(String(m), xx(m), 558, 30, C.ink2); } const g = eo3(lin(t, r + 0.2, 0.5)), h = lin(t, r + 0.75, k - r - 0.9); ctx.save(); ctx.shadowBlur = 16 * K; ctx.shadowColor = C.c; ctx.fillStyle = C.c; rrect(x0, y1 - 26, Math.max(4, (xx(10) - x0) * g), 52, 10); ctx.fill(); ctx.shadowColor = C.d; ctx.fillStyle = C.d; rrect(x0, y2 - 26, Math.max(4, (xx(B.need) - x0) * h), 52, 10); if (h > 0) ctx.fill(); ctx.restore(); rise(t, r + 0.3, () => a12sfit('contact: about 10 minutes', xx(10) + 22, y1, 440, 38, C.c, 'left')); const q = T('without compression: almost 40 minutes'); if (h > 0.35) grp(lin(h, 0.35, 0.2), () => text(q, x0 + 26, y2 + 2, '#2a0d18', F.SN(fitText(q, (xx(B.need) - x0) * h - 50 > 300 ? 860 : 300, 38)), 'left')); });
  if (t > k) { const p = lin(t, k, 0.3); line(xx(10), 344, xx(10), 510, rgba(C.c, p), 5); rise(t, k, () => pill12("doesn't fit", 1028, 380, C.d, { size: 46, max: 240 }), 12, 0.3); } a12snote('satellite not to scale', X(40), 300, AL('left'));
}

/* ------------------------------------------------------------------ d1 · the whole ledger, and the question: which cost is allowed */
function a12swrap(s, x, y, max, z, col, lh) { const q = T(s), one = fitText(q, max, z); if (one >= z * 0.78) return say(q, x, y, one, col); const w = q.split(' '); let b = 1, m = 1e9; for (let i = 1; i < w.length; i++) { const v = Math.max(measure(w.slice(0, i).join(' '), F.SN(z)), measure(w.slice(i).join(' '), F.SN(z))); if (v < m) { m = v; b = i; } } const a = w.slice(0, b).join(' '), c = w.slice(b).join(' '), n = Math.min(fitText(a, max, z), fitText(c, max, z)), h = (lh || 1.12) * n; say(a, x, y - h / 2, n, col); say(c, x, y + h / 2, n, col); }
function a12sall(t) { skyBack(t, { key: 4 }); }
function a12sallTop(t) {
  const s = S('T4') + 0.1; rise(t, s + 0.15, () => a12shead('What may be lost?', 640, 96, 1000, 92, C.star)); const hit = lin(t, cue('d1', 0) - 0.1, 0.4);
  A12SL.forEach(([g, c, k], i) => { const x = X(mixN(A12SC.x0, A12SC.x1, i / 4)), a = s + 0.35 + i * 0.09, b = a + 0.3; rise(t, a, () => { glass(x - 116, 306, 232, 98, { r: 16, a: 0.86, edge: rgba(C.c, 0.55) }); a12sgn(x, 306, 19, 1); a12swrap(g, x, 360, 210, 34, C.c); }); rise(t, b, () => { const lost = k < 0, col = lost ? C.d : C.c; glass(x - 116, 428, 232, 98, { r: 16, a: 0.86, edge: rgba(col, 0.55 + 0.45 * hit * (lost ? 1 : 0)) }); if (lost && hit > 0) { ctx.save(); ctx.shadowColor = C.d; ctx.shadowBlur = 22 * K * hit; a12sframe(x - 116, 428, 232, 98, rgba(C.d, hit), 4, 16); ctx.restore(); } a12sgn(x, 428, 19, k); a12swrap(c, x, 482, 210, 34, col); }); });
  const e = a12sbtw('d1', 0, 0.42); rise(t, e, () => { a12sfit('It depends who reads', 640, 574, 520, 46, C.text); eye12(X(330), 572, 30, [Math.sin(t * 2.4) * 0.8, -0.6]); calc12(X(950), 572, 62, '161', C.c); });
}
function a12ssame(t) { skyBack(t, { key: 2 }); }
function a12ssameTop(t) {
  const s = a12seye(), w = 588, h = 331, y = 74, o = { sx: 340, sy: 60, sw: 640, sh: 360, shadow: 1 }; rise(t, s - 0.1, () => { show12(a12swide(), 36, y, w, h, o); a12sframe(36, y, w, h, C.a, 4, 4); }, 20); rise(t, s + 0.05, () => { show12(a12sj10(), 656, y, w, h, o); a12sframe(656, y, w, h, C.star, 4, 4); }, 20);
  rise(t, s + 0.2, () => { a12sfit('original', 330, 440, 420, 46, C.a); a12sfit('×10', 950, 440, 420, 52, C.star); eye12(640, 490, 62, [Math.sin((t - s) * 3.6), -0.75]); }); rise(t, s + 0.85, () => a12sfit('looks the same', 640, 582, 640, 54, C.text));
}

/* d2 · for a measurement: the error of every pixel against the sensor's own noise */
const a12sW = () => a12ssmall(640, 360), a12sSG = 6;
const a12serr = () => once12('a12serr', () => { const G = a12sW(), A = jpeg12(G, 38), B = jpeg12(G, 90), n = 56; let b = null, m = -1; for (let y = 20; y < 340; y += 2) for (let x = 0; x < 560; x += 4) { let c = 0, z = 0, big = 0; for (let i = 0; i < n; i++) { const k = y * 640 + x + i, e = A.g[k] - G.g[k], f = B.g[k] - G.g[k]; if (Math.abs(f) > a12sSG) { z = 1; break; } c += Math.abs(e) > a12sSG; big = Math.max(big, Math.abs(e)); } if (!z && big <= 22 && c > m) { m = c; b = [x, y]; } } const g = (p) => Array.from({ length: n }, (_, i) => p.g[b[1] * 640 + b[0] + i] - G.g[b[1] * 640 + b[0] + i]); return { a: g(A), b: g(B), ra: A.ratio, rb: B.ratio, over: m, x: b[0], y: b[1], v: (() => { let i = 0; const ea = g(A); ea.forEach((q, j) => { if (Math.abs(q) > Math.abs(ea[i])) i = j; }); const K0 = b[1] * 640 + b[0] + i; return { k: K0, o: G.g[K0], a: A.g[K0], b: B.g[K0] }; })() }; });
function a12sbars(t) { skyBack(t, { key: 7 }); }
function a12sbarsTop(t) {
  const E = a12serr(), n = E.a.length, gw = 868, x0 = RX(348, gw), y0 = 334, k = 7.6, c = gw / n, s0 = cue('d2', 0) - 0.35, nz = cue('d2', 1) - 0.25, sm = a12sbtw('d2', 1, 0.45), u = io(t, sm, 0.7), up = eo3(lin(t, s0, 0.8)), bn = eo3(lin(t, nz, 0.5)), B = a12sSG * k, R0 = K12.rng(12);
  glass(x0 - 22, 96, gw + 44, 456, { a: 0.72 }); if (bn > 0) { ctx.save(); ctx.fillStyle = rgba(C.e, 0.26); ctx.fillRect(x0, y0 - B, gw * bn, 2 * B); ctx.beginPath(); ctx.rect(x0, y0 - B, gw * bn, 2 * B); ctx.clip(); ctx.strokeStyle = rgba(C.e, 0.85); ctx.lineWidth = 2; ctx.beginPath(); for (let i = 0; i <= 220; i++) { const v = clamp(K12.gauss(R0) * 0.42, -1, 1) * B; i ? ctx.lineTo(x0 + gw * i / 220, y0 + v) : ctx.moveTo(x0, y0 + v); } ctx.stroke(); ctx.restore(); [-1, 1].forEach((q) => glowLine(x0, y0 + q * B, x0 + gw, y0 + q * B, C.e, 4, bn)); }
  line(x0, y0, x0 + gw, y0, 'rgba(225,235,255,.8)', 3); E.a.forEach((v, i) => { const w = mixN(v, E.b[i], u) * up, out = Math.abs(w) > a12sSG, x = x0 + i * c + 2, h = Math.abs(w) * k; if (h < 0.5) { return; } ctx.fillStyle = out ? C.d : u > 0.5 ? C.c : mix(C.d, '#8a93ad', bn * 0.55); ctx.fillRect(x, w > 0 ? y0 - h : y0, c - 4, h); });
  const cx = X(178); rise(t, S('T4') * 0 + s0 - 0.1, () => calc12(cx, 236, 190, String(u > 0.5 ? E.v.b : E.v.a), u > 0.5 ? C.c : C.d)); const big = u < 0.5; rise(t, s0 + 0.1, () => a12sfit(big ? '×10' : '×3', cx, 396, 230, 74, big ? C.d : C.c)); rise(t, s0 + 0.2, () => a12sfit('to measure', cx, 474, 270, 44, C.text));
  rise(t, s0 + 0.2, () => a12sfit('the error', x0 + 20, 136, 420, 50, big ? C.d : C.c, 'left')); rise(t, nz + 0.1, () => a12sfit("the sensor's noise", x0 + gw - 20, 136, 440, 46, C.e, 'right')); if (t > sm + 0.6) { rise(t, sm + 0.6, () => pill12('smaller than the noise', x0 + gw / 2, 496, C.c, { size: 50, max: 700 })); } a12snote('illustration', X(178), 548);
}

/* ------------------------------------------------------------------ D · three things. One: the frame of numbers again, and every step of the chapter is one wave of arithmetic over it */
function a12scnt(t) {
  const a = lin(t, S('d3') + 0.1, 0.4) * (1 - lin(t, S('T5') + 0.05, 0.3)); if (a <= 0) return; grp(a, () => { rrect(RX(10, 242), 8, 242, 88, 44); ctx.fillStyle = 'rgba(6,11,28,.86)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,215,255,.28)'; ctx.lineWidth = 2; ctx.stroke(); }); const T0 = [cue('d3', 0), cue('d4', 0), cue('d5', 0)].map((v) => v - 0.25); grp(a, () => [0, 1, 2].forEach((i) => { const on = t >= T0[i], cur = on && (i === 2 || t < T0[i + 1]), x = X(56 + 74 * i), y = 52, r = cur ? 32 : 25; dot(x, y, r + 5, 'rgba(6,11,28,.85)'); badge(i + 1, x, y, r, C.star, on); }));
}
const A12SO = [['× 1.5', 1, C.b], ['mean of 9', 2, C.e], ['− left neighbor', 3, C.c], ['÷ 16', 4, C.d]];
const a12sopT = () => { const a = a12sbtw('d3', 0, 0.40), b = S('d4') - 0.45; return [0, 1, 2, 3].map((i) => a + (b - a) * i / 4); };
const a12sops = () => once12('a12sops', () => { const G = a12sG(), n = G.w, m = mean12(G, 3); return [G, map12(G, 'x15', (v) => Math.min(255, Math.round(v * 1.5))), m, { key: G.key + 'a12sdl', w: G.w, h: G.h, g: Int16Array.from(G.g, (v, i) => 128 + v - (i % n ? G.g[i - 1] : v)), R: null, G: null, B: null }, map12(G, 'd16', (v) => Math.round(v / 16))]; });
const A12SF = [undefined, undefined, undefined, (v) => a12sig(v - 128), undefined];
function a12sone(t) {
  const O = a12sops(), T0 = a12sopT(), z = eio3(lin(t, S('d3') - 0.1, 2.2)), n = mixN(44, 15, z), o = { n: n, cx: a12sT[0], cy: a12sT[1], grey: 1, num: lin(z, 0.55, 0.3) }; let k = 0; T0.forEach((a, i) => { if (t >= a + 0.55) k = i + 1; }); const w = k < 4 ? io(t, T0[k] - 0.05, 0.6) : 0;
  const d = (i) => zoom12(O[i], Object.assign({}, o, i === 3 ? { fmt: A12SF[3] } : {})); d(k); if (w > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * w, H); ctx.clip(); d(k + 1); ctx.restore(); glowLine(W * w, 0, W * w, H, A12SO[k][2], 7); }
  const e = 1 - lin(t, cue('d3', 0) - 0.35, 0.4); if (e > 0) shade(0.82 * e, 'all');
}
function a12soneTop(t) {
  const c = cue('d3', 0) - 0.3, T0 = a12sopT(); a12sout(t, c + 0.05, () => rise(t, S('d3') + 0.1, () => a12shead('Three things from the whole chapter', 640, 330, 1160, 92))); a12sout(t, T0[0], () => rise(t, c, () => pill12('an image is numbers', 640, 340, C.star, { size: 80, max: 1000 }), 20, 0.4)); rise(t, T0[0] + 0.02, () => pill12('every step is arithmetic', 640, 214, C.star, { size: 56, max: 1000 }), 18, 0.35);
  A12SO.forEach(([q, k, col], i) => { const a = T0[i], b = i < 3 ? T0[i + 1] + 0.02 : 1e9; if (t < a || t >= b) return; rise(t, a, () => { const s = T(q), z = fitText(s, 760, 92), w = measure(s, F.SN(z)) + 190, x = 640 - w / 2, y = 400; ctx.save(); rrect(x, y - 78, w, 156, 78); ctx.fillStyle = 'rgba(5,9,24,.93)'; ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 24 * K; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); link12(k, HE ? x + w - 78 : x + 78, y, 58, { t: 1.6 + t * 0, on: true, glow: true }); say(s, HE ? x + w - 156 : x + 156, y + 2, z, col, AL('left')); }, 14, 0.25); });
}
Object.assign(DICT, { '× 1.5': ltr('\u00d7 1.5'), '÷ 16': ltr('\u00f7 16') });

/* Two: the original stays where it is with its number; a copy slides out from under it and is changed for the eye */
const A12SQ = [300, 190], a12sorg = () => noise12(a12sH(), 'gauss', 6, 3), a12scp1 = () => mean12(a12sorg(), 3), a12scp2 = () => { const m = a12scp1(), L = a12slim(m, 0.01); return stretch12(m, L[0], L[1]); };
const a12sv = (p) => p.g[A12SQ[1] * p.w + A12SQ[0]];
function a12stwo(t) { skyBack(t, { key: 6 }); }
function a12stwoTop(t) {
  const c = cue('d4', 0) - 0.25, s = c + 0.45, u = eio3(lin(t, s, 0.7)), e1 = a12sbtw('d4', 0, 0.30), e2 = a12sbtw('d4', 0, 0.48), m = a12sbtw('d4', 0, 0.72), w0 = 452, h0 = w0 * 9 / 16, x0 = RX(60, w0), y0 = 176, w1 = mixN(w0, 648, u), h1 = w1 * 9 / 16, x1 = mixN(x0, RX(576, 648), u), y1 = mixN(y0, 92, u), O = a12sorg(), a = io(t, e1, 0.55), b = io(t, e2, 0.6);
  if (u > 0) { show12(O, x1, y1, w1, h1, { shadow: 1 }); if (a > 0) show12(a12scp1(), x1, y1, w1, h1, { clip: [0, a] }); if (b > 0) show12(a12scp2(), x1, y1, w1, h1, { clip: [0, b] }); const g = b > 0 && b < 1 ? b : a > 0 && a < 1 ? a : 0; if (g) glowLine(x1 + w1 * g, y1, x1 + w1 * g, y1 + h1, C.star, 6); a12sframe(x1, y1, w1, h1, C.b, 5, 4); }
  slide(t, S('d4') - 0.05, () => { show12(O, x0, y0, w0, h0, { shadow: 1 }); a12sframe(x0, y0, w0, h0, C.a, 5, 4); }, -40); const pt = (x, y, w, col, p) => { const q = w / 640; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 14 * K; circle(x + A12SQ[0] * q, y + A12SQ[1] * q, 20, col, 6 ); ctx.restore(); };
  rise(t, c + 0.1, () => { pt(x0, y0, w0, C.star); const on = t > m; calc12(x0 + w0 / 2 - 152, 512, 118, String(a12sv(O)), C.c); say(String(a12sv(O)), x0 + w0 / 2 + 60, 500, 104, on ? C.c : C.a); a12sfit(on ? 'measure here' : 'the original', x0 + w0 / 2 + 60, 576, 280, 38, on ? C.c : C.a); }); if (t > m) a12stick(x0 + SX(0) + (HE ? w0 : 0), y0, 34, true, lin(t, m, 0.4));
  if (u > 0.9) { const v = b > 0.5 ? a12sv(a12scp2()) : a > 0.5 ? a12sv(a12scp1()) : a12sv(O); grp(lin(t, s + 0.6, 0.3), () => { pt(x1, y1, w1, C.star); eye12(x1 + w1 / 2 - 190, 524, 48, [0.2, -0.8]); say(String(v), x1 + w1 / 2 + 60, 516, 104, b > 0.5 || a > 0.5 ? C.b : C.a); a12sfit('a copy for the eye', x1 + w1 / 2 + 60, 588, 420, 38, C.b); }); } a12snote('illustration', x0 + w0 / 2, 136);
}

/* Three: the ratio is a decision about who reads */
const a12stab = () => once12('a12stab', () => [97, 93, 90, 85, 78, 70, 60, 50, 38, 28].map((q) => { const j = jpeg12(a12sW(), q); return { q: q, r: j.ratio, e: j.err, p: j }; }));
function a12sthree(t) { skyBack(t, { key: 8 }); }
function a12sthreeTop(t) {
  const TB = a12stab(), s = cue('d5', 0) - 0.25, ey = a12sbtw('d5', 0, 0.66), ca = a12sbtw('d5', 0, 0.84), gx = RX(300, 500), P = plot12({ x0: gx + 40, y0: 170, x1: gx + 490, y1: 500, xmin: 1.8, xmax: 13, ymin: 0, ymax: 10, xlog: 1 }), lg = Math.log, at = (r) => { let i = 0; while (i < TB.length - 2 && TB[i + 1].r < r) i++; const a = TB[i], b = TB[i + 1], f = clamp((lg(r) - lg(a.r)) / (lg(b.r) - lg(a.r))); return mixN(a.e, b.e, f); };
  const r10 = TB[8].r, r3 = TB[2].r; let r = 4.8; r = mixN(r, 5.4, io(t, s + 1.0, 0.9)); r = mixN(r, 4.0, io(t, s + 1.9, 0.9)); r = mixN(r, r10, io(t, ey - 0.35, 0.6)); r = mixN(r, r3, io(t, ca - 0.3, 0.55)); const e = at(r), who = t < ey - 0.1 ? 0 : t < ca - 0.05 ? 1 : 2, col = who === 0 ? C.star : who === 1 ? C.star : C.c; let nb = TB[0]; TB.forEach((q) => { if (Math.abs(lg(q.r) - lg(r)) < Math.abs(lg(nb.r) - lg(r))) nb = q; });
  rise(t, s + 0.25, () => a12sfit('Who reads the image?', X(760), 78, 880, 76, C.star)); rise(t, S('d5') + 0.0, () => { P.frame([]); const y6 = P.Y(a12sSG); ctx.save(); ctx.fillStyle = rgba(C.e, 0.20); ctx.fillRect(P.o.x0, y6, P.o.x1 - P.o.x0, P.o.y1 - y6); ctx.restore(); glowLine(P.o.x0, y6, P.o.x1, y6, C.e, 4); a12sfit("the sensor's noise", P.o.x0 + 12, y6 - 22, 244, 32, C.e, 'left'); a12sfit('error', P.o.x0 + 14, 186, 200, 34, C.d, 'left'); [2, 3, 5, 10].forEach((v) => { line(P.X(v), 500, P.X(v), 510, C.ink2, 3); say(ltr('\u00d7' + v), P.X(v), 534, 32, C.text); }); });
  const pr = lin(t, S('d5') + 0.2, 1.0); ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 7; ctx.lineJoin = ctx.lineCap = 'round'; ctx.shadowColor = C.d; ctx.shadowBlur = 10 * K; ctx.beginPath(); const rA = TB[0].r, rB = Math.min(13, TB[TB.length - 1].r); for (let i = 0; i <= 80 * pr; i++) { const v = rA * Math.pow(rB / rA, i / 80); i ? ctx.lineTo(P.X(v), P.Y(at(v))) : ctx.moveTo(P.X(v), P.Y(at(v))); } if (pr > 0) ctx.stroke(); ctx.restore(); rise(t, s + 0.2, () => { line(P.X(r), P.Y(e), P.X(r), 500, rgba(col, 0.8), 4, [10, 8]); ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 22 * K; dot(P.X(r), P.Y(e), 19, col); circle(P.X(r), P.Y(e), 27, '#ffffff', 3); ctx.restore(); }, 0);
  const cx = X(150); rise(t, s + 0.5, () => { if (who < 2) grp(who === 0 ? 0.9 : 1, () => eye12(cx, who === 0 ? 250 : 310, who === 0 ? 48 : 74, [SX(0.8), 0])); if (who !== 1) calc12(cx, who === 0 ? 410 : 306, who === 0 ? 130 : 190, String(nb.p.g[a12serr().v.k]), who === 2 ? C.c : C.a); }); if (who === 1) rise(t, ey - 0.1, () => a12sfit('an eye', cx, 452, 250, 60, C.star)); if (who === 2) rise(t, ca - 0.05, () => a12sfit('a calculation', cx, 452, 236, 56, C.c));
  const tx = RX(856, 372); rise(t, s + 0.1, () => { show12(nb.p, tx, 152, 372, 330, { grey: 1, sx: 216, sy: 128, sw: 124, sh: 110, soft: 0, shadow: 1 }); a12sframe(tx, 152, 372, 330, col, 5, 4); say(a12sx(r < 9.5 ? r.toFixed(1) : Math.round(r)), tx + 186, 540, 72, col); });
}

/* ------------------------------------------------------------------ E · your turn: a civilian satellite like Sentinel-2, one station near the pole, a second one for rent */
const a12sndvi = () => once12('a12snv', () => { const V = src12('fields', { nx: 480 }), I = greyOf12(src12('nir', { nx: 480, ny: 270 })), n = V.w * V.h, R0 = new Uint8Array(n), G0 = new Uint8Array(n), B0 = new Uint8Array(n), ST = [[-0.1, [120, 82, 52]], [0.05, [196, 158, 96]], [0.2, [228, 214, 120]], [0.4, [120, 184, 76]], [0.7, [22, 104, 48]]]; for (let k = 0; k < n; k++) { const a = I.g[k], b = V.R[k], v = (a - b) / Math.max(1, a + b); let i = 0; while (i < ST.length - 2 && ST[i + 1][0] < v) i++; const f = clamp((v - ST[i][0]) / (ST[i + 1][0] - ST[i][0])), c = [0, 1, 2].map((j) => mixN(ST[i][1][j], ST[i + 1][1][j], f)); R0[k] = c[0]; G0[k] = c[1]; B0[k] = c[2]; } return { key: 'a12sndvi', w: V.w, h: V.h, g: grey12(R0, G0, B0), R: R0, G: G0, B: B0 }; });
const A12SST = { lat: 74, lon: -12 }, a12sorb = (u) => track12(78, 34, -46, 1 + 786 / RE, u), A12SCT = 17.9 * D2R;
function a12sturn(t) {
  const s = S('T5') + 0.1; skyBack(t, { key: 5 }); const cx = X(880), cy = 352, P = globeStill('a12sg2', cx, cy, 236, { cam: G3.mul(G3.ll(47, 30), 3.6), fov: 38, sun: G3.ll(28, 70) }), ct = cue('e1', 2) - 0.5, c0 = a12sbtw('e1', 1, 0.62), stn = P(G3.ll(A12SST.lat, A12SST.lon)), st2 = P(G3.ll(26, 34)), pr = lin(t, s + 0.3, 1.2), N = 200, pts = Array.from({ length: N + 1 }, (_, i) => { const u = (i / N) * 2 * Math.PI, q = P(a12sorb(u).S), d = Math.hypot(q.x - cx, q.y - cy); return { x: q.x, y: q.y, u: u, back: q.hid && d < 236.5 }; });
  ctx.save(); ctx.strokeStyle = rgba(C.star, 0.75); ctx.lineWidth = 4; ctx.shadowColor = C.star; ctx.shadowBlur = 8 * K; ctx.beginPath(); let up = true; pts.slice(0, Math.round(N * pr) + 1).forEach((q) => { if (q.back) { up = true; return; } up ? ctx.moveTo(q.x, q.y) : ctx.lineTo(q.x, q.y); up = false; }); ctx.stroke(); ctx.restore();
  const k = eo3(lin(t, ct, 0.7)); if (k > 0) { ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.shadowColor = C.c; ctx.shadowBlur = 18 * K; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const q = P(a12sorb(mixN(-A12SCT, A12SCT, i / 40 * k)).S); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.stroke(); ctx.restore(); }
  const su = -1.75 + 0.62 * lin(t, s, ct - s) * 1.0 + Math.max(0, t - ct) * 0.17 + 0.80 * io(t, ct - 2.6, 2.6), sp = P(a12sorb(su).S), link = Math.abs(su) < A12SCT ? 1 : 0; return { P: P, stn: stn, st2: st2, sp: sp, su: su, link: link, cx: cx, cy: cy };
}
function a12sturnTop(t, Q) {
  const s = S('T5') + 0.1, v = cue('e1', 1) - 0.4, c0 = a12sbtw('e1', 1, 0.62), ct = cue('e1', 2) - 0.35, r = cue('e1', 3) - 0.25, vis = !Q.sp.hid || Math.hypot(Q.sp.x - Q.cx, Q.sp.y - Q.cy) > 236; if (Q.link && t > ct - 0.2) { glowLine(Q.sp.x, Q.sp.y, Q.stn.x, Q.stn.y - 34, C.flare, 5, 1, [10, 9], -t * 60); }
  const g1 = lin(t, c0 - 0.1, 0.4), g2 = lin(t, r, 0.4); if (g1 > 0) grp(g1, () => { dish12(Q.stn.x, Q.stn.y + 8, 0.56, Q.link ? Math.atan2(Q.sp.x - Q.stn.x, Q.stn.y - Q.sp.y) / D2R : 10, C.flare); }); if (g2 > 0) grp(g2, () => { dish12(Q.st2.x, Q.st2.y + 8, 0.62, 18, C.star); ctx.save(); ctx.setLineDash([10, 8]); circle(Q.st2.x, Q.st2.y - 26, 62, C.star, 4); ctx.restore(); });
  if (vis) sat12('a12sp', Q.sp.x, Q.sp.y, 190, {}); const tx = X(56), al = AL('left'); rise(t, cue('e1', 0) - 0.3, () => a12shead('Your turn', tx, 104, 480, 104, C.star, al)); a12sout(t, v, () => { rise(t, a12sbtw('e1', 0, 0.28), () => a12sfit('a civilian imaging satellite', tx, 214, 480, 44, C.text, al)); rise(t, a12sbtw('e1', 0, 0.62), () => a12sfit('like Sentinel-2', tx, 278, 480, 44, C.ink2, al)); });
  rise(t, v, () => { const w = 392, x = RX(56, w), y = 172, h = 220.5; show12(a12sndvi(), x, y, w, h, { shadow: 1 }); a12sframe(x, y, w, h, C.c, 4, 4); a12sfit('vegetation index', x + w / 2, y + h + 32, w, 40, C.c); a12snote('aerial photograph', x + w / 2, y + 26); });
  if (t > c0) a12sout(t, r + 0.1, () => rise(t, c0, () => pill12('near the pole', Q.stn.x + 0, Q.stn.y + 48, C.flare, { size: 36 }), 10)); rise(t, ct, () => { a12sfit('about 10 minutes', tx, 506, 460, 54, C.c, al); a12sfit('of contact per orbit', tx, 566, 460, 38, C.text, al); }); rise(t, r + 0.1, () => pill12('for rent', Q.st2.x, Q.st2.y + 66, C.star, { size: 40 }), 10); a12snote('satellite not to scale', X(1244), 40, AL('right'));
}

/* e2 · the plan: four empty decisions, and the sandbox. No answer is shown */
function a12splan(t) { const a = a12sA(); show12(a, 0, 0, W, H, {}); shade(0.86, 'all'); vignette(0.4); }
function a12splanTop(t) {
  const s = S('e2') - 0.05, L = ['which compression?', 'what ratio?', 'how many minutes?', 'what do you give up?'], cols = [C.c, C.star, C.flare, C.d], p0 = cue('e2', 0), en = cue('e2', 1), T0 = [0.24, 0.42, 0.55, 0.73].map((f) => mixN(p0, en, f) - 0.2), sb = en - 0.3; rise(t, s + 0.1, () => a12shead('The plan', 640, 92, 700, 100, C.star));
  L.forEach((q, i) => { const w = 276, x = RX(52 + 300 * i, w), y = 168, h = 304, cx = x + w / 2, on = t >= T0[i], col = cols[i], ic = y + 104; rise(t, s + 0.2 + 0.08 * i, () => { glass(x, y, w, h, { a: 0.9, edge: on ? col : undefined }); grp(on ? 1 : 0.35, () => {
    if (i === 0) { const k = 0.5 + 0.5 * Math.sin((t - T0[0]) * 1.6 - 1.57) * (on ? 1 : 0); show12(a12sA(), cx - mixN(88, 40, k), ic - mixN(50, 23, k), mixN(176, 80, k), mixN(99, 45, k), {}); a12sframe(cx - mixN(88, 40, k), ic - mixN(50, 23, k), mixN(176, 80, k), mixN(99, 45, k), col, 4, 3); [-1, 1].forEach((d) => glowArrow(cx + d * 122, ic, cx + d * mixN(98, 54, k), ic, col, 6)); }
    if (i === 1) say(ltr('\u00d7 ?'), cx, ic, 112, col);
    if (i === 2) { circle(cx, ic, 60, C.text, 5); for (let m = 0; m < 12; m++) { const a = m * 30 * D2R; line(cx + 48 * Math.sin(a), ic - 48 * Math.cos(a), cx + 55 * Math.sin(a), ic - 55 * Math.cos(a), C.ink2, 3); } const a = on ? (t - T0[2]) * 1.1 : 0.6; ctx.save(); ctx.fillStyle = rgba(col, 0.4); ctx.beginPath(); ctx.moveTo(cx, ic); ctx.arc(cx, ic, 56, -Math.PI / 2, -Math.PI / 2 + (a % 6.283)); ctx.closePath(); ctx.fill(); ctx.restore(); glowLine(cx, ic, cx + 44 * Math.sin(a), ic - 44 * Math.cos(a), col, 6); dot(cx, ic, 7, col); }
    if (i === 3) { const G = a12scrs(), n = 5, z = 24, k0 = on ? Math.floor((t - T0[3]) * 5) : 0; for (let m = 0; m < 25; m++) { const px = cx - 60 + (m % n) * z, py = ic - 60 + Math.floor(m / n) * z, gone = (m * 7) % 25 < Math.min(12, k0); const v = (60 + (m * 53) % 150); ctx.save(); rrect(px + 2, py + 2, z - 4, z - 4, 4); ctx.fillStyle = gone ? 'rgba(20,28,54,.9)' : 'rgb(' + v + ',' + v + ',' + v + ')'; ctx.fill(); if (gone) { ctx.strokeStyle = C.d; ctx.lineWidth = 2; ctx.stroke(); } ctx.restore(); } } });
    a12swrap(q, cx, y + 236, w - 28, 42, on ? C.text : C.ink2); if (on && i !== 1) qm(x + w - 34, y + 38, 58, col, lin(t, T0[i], 0.5)); }); });
  rise(t, sb, () => { const q = T('the sandbox'), z = 52, w = measure(q, F.SN(z)) + 130, tap = lin(t, sb + 0.8, 0.16) * (1 - lin(t, sb + 1.0, 0.2)), y = 542 + 4 * tap; ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = (18 + 18 * Math.sin(t * 5) * 0.5) * K; rrect(640 - w / 2, y - 44, w, 88, 44); ctx.fillStyle = mix(C.star, '#ffffff', 0.4 * tap); ctx.fill(); ctx.restore(); text(q, 640, y + 3, C.onStar, F.SN(z)); });
}

/* ------------------------------------------------------------------ F · who asked for the picture, and the way from the request to the screen */
function a12swho(t) { skyBack(t, { key: 3 }); }
function a12sperson(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 20 * K; const g = ctx.createLinearGradient(0, -80, 0, 70); g.addColorStop(0, mix(col, '#ffffff', 0.35)); g.addColorStop(1, mix(col, '#0a1430', 0.35)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -44, 32, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-66, 66); ctx.quadraticCurveTo(-66, 0, 0, 0); ctx.quadraticCurveTo(66, 0, 66, 66); ctx.closePath(); ctx.fill(); ctx.restore(); }
function a12swhoTop(t) {
  const q = cue('f1', 0) - 0.35, m = a12sbtw('f1', 0, 0.44), e = cue('f1', 1) - 0.35, u = io(t, m - 0.3, 0.9), w = mixN(736, 320, u), h = w * 9 / 16, cx = mixN(X(780), X(1080), u), cy = mixN(262, 400, u), col = C.star; a12sscreen(cx - w / 2, cy - h / 2, w, h, () => { const on = u < 0.5 ? 1 - lin(u, 0, 0.5) : lin(t, e, 0.35); ctx.fillStyle = '#060b1a'; ctx.fillRect(cx - w / 2, cy - h / 2, w, h); if (on > 0) grp(on, () => show12(a12sA(), cx - w / 2, cy - h / 2, w, h)); }, u > 0.5 ? (t > e ? C.c : undefined) : undefined);
  const px = X(mixN(200, 150, u)), py = mixN(400, 420, u); rise(t, q, () => { a12sperson(px, py, mixN(1.7, 1.15, u), C.a); a12sout(t, m + 0.2, () => { qm(px, py - 214, 130, C.star, lin(t, q + 0.15, 0.5)); }); }); a12sout(t, m, () => rise(t, q + 0.2, () => a12sfit('who asked for it?', X(780), 556, 800, 72, C.star)));
  if (u > 0.4) { const s0 = m + 0.45, A = [px + SX(74), py - 80], B = [X(520), 190], D0 = [X(800), 470], E = [cx - SX(w / 2 + 14), cy], k = (e - s0) / 3; rise(t, s0 - 0.2, () => sat12('a12sp', B[0], B[1], 330, {})); rise(t, s0 + 0.5, () => dish12(D0[0], 560, 0.95, HE ? 50 : -50, C.flare)); const g1 = lin(t, s0, k), g2 = lin(t, s0 + k, k), g3 = lin(t, s0 + 2 * k, k); glowArrow(A[0], A[1], B[0] - SX(86), B[1] + 40, C.a, 8, g1); glowArrow(B[0] + (HE ? 4 : 76), B[1] + (HE ? 70 : 40), D0[0] - SX(66), D0[1] - 24, C.flare, 8, g2); glowArrow(D0[0] + SX(56), D0[1] - 4, E[0], E[1] + 30, C.c, 8, g3);
    rise(t, s0, () => a12sfit('the request', px, 536, 250, 44, C.a)); rise(t, e, () => a12sfit('the image', cx, cy - h / 2 - 44, 320, 48, C.c)); }
}
function a12snext(t) { const s = still('a12sdusk', { cam: [0, 0, 5], look: [2.5, 3.2, 0], earth: false, fov: 58, stars: 0.9 }); ctx.drawImage(s.cv, 0, 0, W, H); const g = ctx.createLinearGradient(0, 180, 0, 600); g.addColorStop(0, 'rgba(30,54,120,0)'); g.addColorStop(0.7, 'rgba(62,84,150,.45)'); g.addColorStop(1, 'rgba(232,150,96,.62)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 600); ctx.save(); ctx.fillStyle = '#070b18'; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, 566); for (let i = 0; i <= 64; i++) { const x = i * 20, a = HE ? 1280 - x : x; ctx.lineTo(x, 566 - 46 * Math.exp(-Math.pow((a - 1000) / 210, 2)) - 5 * Math.sin(a * 0.013) - 3 * Math.sin(a * 0.031)); } ctx.lineTo(W, H); ctx.closePath(); ctx.fill(); ctx.restore(); }
function a12snextTop(t) {
  const s = S('f2') - 0.1, u = lin(t, s, 5.2), sx = X(mixN(560, 860, u)), sy = mixN(96, 62, Math.sin(u * 3.14)), dx = X(1000), dy = 520, an = Math.atan2(sx - dx, (dy - 190) - sy) / D2R; dish12(dx, dy + 6, 2.3, an, C.flare); const hx0 = dx + Math.sin(an * D2R) * 172, hy0 = dy - 160 - Math.cos(an * D2R) * 172; stream12(lineP12(sx, sy + 26, hx0, hy0), Math.hypot(sx - hx0, sy + 26 - hy0), { t: t, size: 30, sp: 90, gap: 30 }); sat12('a12sp', sx, sy, 210, {});
  const tx = X(64), al = AL('left'); rise(t, s + 0.15, () => a12sfit('Next chapter', tx, 214, 560, 48, C.star, al)); rise(t, cue('f2', 0) - 0.3, () => a12shead('The ground station', tx, 306, 720, 92, C.text, al)); rise(t, a12sbtw('f2', 0, 0.40), () => a12shead('and the mission chain', tx, 402, 720, 78, C.text, al)); const c = a12sbtw('f2', 0, 0.55); for (let i = 0; i < 5; i++) { const x = X(100 + i * 104), a = lin(t, c + i * 0.13, 0.35); if (a <= 0) continue; if (i) glowLine(X(100 + (i - 1) * 104 + 28), 500, X(100 + i * 104 - 28), 500, 'rgba(220,230,250,.85)', 6, a); grp(a, () => { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 14 * K; dot(x, 500, 27, 'rgba(8,14,34,.9)'); circle(x, 500, 27, C.star, 5); ctx.restore(); }); }
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({ init() { G3.init(); FX12.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); }, scenes(t) {
  let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), D = { d: 0.45 }, a3 = cue('a3', 1) - 0.9, b4 = a12sde();
  scene(t, 0, S('a1') - 0.1, a12stitle, a12stitleTop, { first: 1 });
  scene(t, S('a1') - 0.1, S('T1') + 0.1, keep(a12szoom), use(a12szoomTop), D);
  scene(t, S('T1') + 0.1, S('a3') - 0.05, a12swell, a12swellTop, D);
  scene(t, S('a3') - 0.05, a3, a12scol, a12scolTop, D);
  scene(t, a3, S('T2') + 0.1, a12sbands, a12sbandsTop, { d: 0.4 });
  scene(t, S('T2') + 0.1, S('b2') - 0.1, a12shz, a12shzTop, D);
  scene(t, S('b2') - 0.1, S('b3') - 0.05, a12sclip, a12sclipTop, { d: 0.4 });
  scene(t, S('b3') - 0.05, S('b4') - 0.05, a12snoise, a12snoiseTop, D);
  scene(t, S('b4') - 0.05, b4, a12sedge, a12sedgeTop, D);
  scene(t, b4, S('T3') + 0.1, a12sdet, a12sdetTop, { d: 0.35 });
  const c1 = cue('c1', 1) - 0.45, bk = a12sbk(), jp = a12sjp();
  scene(t, S('T3') + 0.1, c1, a12shalf, a12shalfTop, D);
  scene(t, c1, S('c2') - 0.05, a12spipe, a12spipeTop, { d: 0.35 });
  scene(t, S('c2') - 0.05, S('c3') - 0.05, a12sless, a12slessTop, D);
  scene(t, S('c3') - 0.05, bk, a12sloss, a12slossTop, D);
  scene(t, bk, jp, a12sblk, a12sblkTop, { d: 0.4 });
  scene(t, jp, S('c4') - 0.1, a12sten, a12stenTop, { d: 0.35 });
  scene(t, S('c4') - 0.1, S('T4') + 0.1, keep(a12sbud), use(a12sbudTop), D);
  scene(t, S('T4') + 0.1, a12seye(), a12sall, a12sallTop, D);
  scene(t, a12seye(), S('d2') - 0.05, a12ssame, a12ssameTop, { d: 0.35 });
  scene(t, S('d2') - 0.05, S('d3') - 0.05, a12sbars, a12sbarsTop, { d: 0.4 });
  scene(t, S('d3') - 0.05, S('d4') - 0.05, a12sone, a12soneTop, D);
  scene(t, S('d4') - 0.05, S('d5') - 0.05, a12stwo, a12stwoTop, D);
  scene(t, S('d5') - 0.05, S('T5') + 0.1, a12sthree, a12sthreeTop, D);
  scene(t, S('T5') + 0.1, S('e2') - 0.05, keep(a12sturn), use(a12sturnTop), D);
  scene(t, S('e2') - 0.05, S('T6') + 0.1, a12splan, a12splanTop, D);
  scene(t, S('T6') + 0.1, S('f2') - 0.1, a12swho, a12swhoTop, D);
  scene(t, S('f2') - 0.1, DUR + 1, a12snext, a12snextTop, D);
  a12srail(t); a12scnt(t);
} });
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages(IMGS12)]); }; window.VIDEO = VIDEO;
