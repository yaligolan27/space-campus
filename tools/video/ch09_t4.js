/* Chapter 9, topic 4 summary video (the frequency domain and filters): the scenes, on hq.js, space3d.js and ch09_kit.js.
   Storyboard: courses/apollo/chapters/09-signals-and-rf/videos/plan.md (ch09_t4), drawn in the look of hq.js. Names start with a94.
   Colours: the signal C.a, the sines it is made of and what a filter passes C.c, noise GREY9, what does not belong or was cut C.d, the thing to look at and results C.star; in the circuit the input C.b and the output C.a.
   Every trace, spectrum and ratio is computed by K9 (a real transform of the same samples); the RC curve is K9.rc.
   Graphs, scopes, spectra, circuits and formulas are never mirrored; words, cards, side-by-side panels and lists follow reading order (X, RX, SX). */
'use strict';
Object.assign(DICT, {
  'Chapter 9 · Topic 4 · Summary': 'פרק 9 · נושא 4 · סיכום', 'The frequency domain and filters': 'מרחב התדר ומסננים', 'How do you separate a signal from noise?': 'איך מפרידים בין אות לרעש?', 'Hz': 'הרץ', 'V': 'וולט',
  'one key, one sine': 'קליד אחד, סינוס אחד', 'a chord: three sines': 'אקורד: שלושה סינוסים', 'the sum, point by point': 'הסכום, נקודה בנקודה',
  'Fourier': 'פורייה', 'almost any signal': 'כמעט כל אות', 'a sum of sines': 'סכום של סינוסים', 'amplitude': 'אמפליטודה', 'phase': 'פאזה', 'frequency': 'תדר',
  'a square wave': 'גל ריבועי', 'a fast change': 'שינוי מהיר', 'high frequencies': 'תדרים גבוהים', 'harmonics': 'הרמוניות', 'Fourier transform': 'התמרת פורייה',
  'spectrum': 'ספקטרום', 'one line': 'קו אחד', 'a tone': 'צליל', 'where is the tone?': 'איפה הצליל?', 'about 16 dB': 'כ-16 דציבל', 'one frequency': 'תדר אחד', '512 frequencies': '512 תדרים',
  'flat': 'שטוח', 'white noise': 'רעש לבן', 'thermal noise': 'רעש תרמי', 'noise power': 'הספק הרעש',
  'filter': 'מסנן', 'low-pass': 'מעביר נמוכים', 'high-pass': 'מעביר גבוהים', 'band-pass': 'מעביר פס', 'bandwidth': 'רוחב הסרט', 'in hertz': 'בהרץ',
  'a recording': 'הקלטה', 'after the filter': 'אחרי המסנן', 'the speech alone': 'הדיבור לבדו', 'signal-to-noise ratio': 'יחס אות לרעש', 'speech 400 to 3,000 Hz': 'דיבור 400 עד 3,000 הרץ', 'speech': 'דיבור', 'beep': 'צפצוף', 'hum': 'זמזום', 'in power': 'בהספק',
  'the noise inside stays': 'הרעש שבפנים נשאר', 'under 1 dB': 'מתחת לדציבל אחד', 'too wide': 'רחב מדי', 'too narrow': 'צר מדי', 'as wide as the signal': 'ברוחב האות',
  'resistor': 'נגד', 'capacitor': 'קבל', 'inductor': 'משרן', 'voltage on the capacitor': 'המתח על הקבל', 'slow': 'איטי', 'fast': 'מהיר', 'in': 'כניסה', 'out': 'יציאה',
  'cutoff frequency': 'תדר הקיטעון', 'half the power': 'חצי מההספק', 'of the amplitude': 'מהאמפליטודה', 'back to time': 'חזרה לזמן', 
  'THREE THINGS TO TAKE AWAY': 'שלושה דברים לקחת מהנושא', 'sharp corners:': 'פינות חדות:', 'a flat floor': 'רצפה שטוחה', 'outside: gone': 'מה שבחוץ: נעלם', 'inside: stays': 'מה שבפנים: נשאר',
  'the GPS signal': 'אות ה-GPS', '60 to 80 times weaker': 'חלש פי 60 עד 80', 'the same frequencies': 'אותם תדרים', 'what the signal looks like': 'איך האות אמור להיראות', 'Next topic': 'הנושא הבא', 'Cross-correlation': 'קרוס-קורלציה'
});
const a94PI2 = 2 * Math.PI;

/* ------------------------------------------------------------------ small tools */
const a94btw = (id, k, f) => { const c = R[id].cues, a = k < 0 ? S(id) : cue(id, k), b = k + 1 < c.length ? cue(id, k + 1) : S(id) + (R[id].voice ? R[id].voice[0] + R[id].voice[1] : DD(id) * 0.96); return a + (Math.min(b, E(id)) - a) * f; };      // a word between cue k and the next one
const a94fit = (s, x, y, max, z, col, al, o) => { const q = T(s); return say(q, x, y, fitText(q, max, z), col, al || 'center', o || { shadow: 26 }); };
const a94hz = (n) => comma9(n) + ' ' + T('Hz'), a94it = (z) => F_SYM.replace('30px', Math.round(z) + 'px');
const a94pulse = (t, t0, d) => { const u = lin(t, t0, d || 0.8); return u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI * u); };
const a94out = (t, t1, d) => 1 - lin(t, t1 - (d || 0.3), d || 0.3);
function a94frac(n, d, x, y, z, col) { say(String(n), x, y - z * 0.52, z, col, 'center', { shadow: 20 }); line(x - z * 0.36, y, x + z * 0.36, y, col, Math.max(3, z * 0.09)); say(String(d), x, y + z * 0.56, z, col, 'center', { shadow: 20 }); }
function a94bar(x, y0, y1, w, col, g) {            // one sine of a spectrum: a bar from the axis (y0) up to y1; g = 0..1 glow
  if (y0 - y1 < 0.6) return; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = (8 + 24 * (g || 0)) * K; const q = ctx.createLinearGradient(0, y1, 0, y0); q.addColorStop(0, mix(col, '#ffffff', 0.18 + 0.4 * (g || 0))); q.addColorStop(1, mix(col, '#0a1024', 0.30)); ctx.fillStyle = q; rrect(x - w / 2, y1, w, y0 - y1, Math.min(6, w / 2)); ctx.fill(); ctx.restore();
}
/* The spectrum of s (K9.signal) in dB. o: {fmax, lo, hi, p: grows from the bottom, segs: [[f0, f1, colour, alpha], ..], marks: [[Hz, colour, alpha, glow], ..], floor: alpha of the dashed level of the noise, ticks: [Hz, ..], ta: their alpha, grid} -> plot9 */
function a94spec(x, y, w, h, s, o) {
  const p = o.p === undefined ? 1 : clamp(o.p), lo = o.lo === undefined ? -52 : o.lo, hi = o.hi === undefined ? 0 : o.hi, P = plot9({ x0: x, y0: y, x1: x + w, y1: y + h, xmin: 0, xmax: o.fmax, ymin: lo, ymax: hi }), yb = y + h, kmax = Math.min(s.n / 2, Math.ceil(o.fmax / s.fs * s.n)), Yk = (k) => yb - (yb - P.Y(K9.dbA(s.amp[k]))) * p, pts = []; for (let k = 1; k <= kmax; k++) pts.push([x + s.hz(k) / o.fmax * w, Yk(k)]);
  P.frame(o.grid || []); (o.segs || [[0, o.fmax, GREY9, 1]]).forEach(([f0, f1, col, a]) => { if (a <= 0.01 || f1 <= f0) return; ctx.save(); ctx.beginPath(); ctx.rect(P.X(f0), y - 20, P.X(f1) - P.X(f0), h + 20); ctx.clip(); const g = ctx.createLinearGradient(0, y, 0, yb); g.addColorStop(0, rgba(col, 0.8 * a)); g.addColorStop(1, rgba(col, 0.14 * a)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(pts[0][0], yb); pts.forEach((q) => ctx.lineTo(q[0], q[1])); ctx.lineTo(pts[pts.length - 1][0], yb); ctx.closePath(); ctx.fill(); poly9(pts, col, 2.6, { a: a, glow: 4 }); ctx.restore(); });
  (o.marks || []).forEach(([f, col, a, g]) => { if (a <= 0.01 || f > o.fmax) return; grp(a, () => a94bar(P.X(f), yb, Yk(Math.round(f / s.fs * s.n)), 8, col, g || 0.3)); });
  if (o.floor) { const u = yb - (yb - P.Y(K9.dbA(s.floor))) * p; grp(o.floor, () => line(x, u, x + w, u, '#f3f0e7', 3.5, [12, 10])); } if (o.ticks) grp(o.ta === undefined ? 1 : o.ta, () => o.ticks.forEach((f, i) => { if (i < o.ticks.length - 1) P.tick(f, comma9(f)); else { line(P.X(f), yb, P.X(f), yb + 9, 'rgba(190,215,255,.6)', 3); say(a94hz(f), Math.min(P.X(f) + 34, 1254), yb + 30, 26, C.ink2, 'right', { w: 600 }); } })); P.Yk = Yk; return P;
}
function a94win(P, f0, f1, y0, y1, a, col) {       // the window of a filter: a light band between two bright edges
  if (a <= 0) return; col = col || C.c; const x0 = P.X(f0), x1 = P.X(f1); grp(a, () => { ctx.fillStyle = rgba(col, 0.13); ctx.fillRect(x0, y0, x1 - x0, y1 - y0); [x0, x1].forEach((x) => glowLine(x, y1, x, y0, col, 5)); });
}
function a94elec(x, y, r, n, t, seed) { const q = K9.rng(seed || 5); for (let i = 0; i < n; i++) { const a = q() * 6.283, d = Math.sqrt(q()) * r * 0.86; electron9(x + d * Math.cos(a) + r * 0.13 * K9.run(t * 5 + i * 3, i), y + d * Math.sin(a) + r * 0.13 * K9.run(t * 5 + i * 7, i + 40), r * 0.12); } }

/* ------------------------------------------------------------------ S · title: a signal and noise become one line */
function a94title(t) {
  skyBack(t, { key: 4 }); const c = cue('s1', 0), u = eio3(lin(t, c - 0.75, 1.0)), n = 210, z = K9.live(n, 41, t, 1.3), ya = mixN(384, 466, u), yb = mixN(546, 466, u), sg = (i) => 40 * Math.sin(a94PI2 * (6 * i / (n - 1) - 0.32 * t)), nz = (i) => 21 * z[i], X1 = (i) => -12 + 1304 * i / (n - 1), idx = Array.from({ length: n }, (_, i) => i), p = eo3(lin(t, 0.3, 1.2));
  poly9(idx.map((i) => [X1(i), yb + nz(i) + u * sg(i)]), mix(GREY9, '#e6ebf4', u), 4, { glow: 6, p: p }); poly9(idx.map((i) => [X1(i), ya + sg(i) + u * nz(i)]), mix(C.a, '#e6ebf4', u), mixN(8, 4, u), { glow: 14, p: p });
}
function a94titleTop(t) {
  const o = 1 - lin(t, cue('s1', 0) - 0.8, 0.35); shade(0.9, 'top'); rise(t, 0.12, () => say(T('Chapter 9 · Topic 4 · Summary'), 640, 66, 30, C.star, 'center', { ls: HE ? '0' : '0.06em' })); rise(t, 0.3, () => { const q = T('The frequency domain and filters'); head(q, 640, 162, fit(q, 1160, 136)); }); rise(t, S('s1') + 1.0, () => a94fit('How do you separate a signal from noise?', 640, 264, 1120, 44, C.text));
  if (o > 0) grp(o, () => { rise(t, S('s1') + 1.6, () => pill9('signal', X(120), 384, C.a, { size: 36 })); rise(t, S('s1') + 1.9, () => pill9('noise', X(120), 546, '#dfe5ef', { size: 36 })); });
}

/* ------------------------------------------------------------------ a1 · piano keys: one sine; a chord: three sines added point by point */
const a94KEY = [[261.63, C.a, 4], [329.63, C.c, 6], [392.0, C.e, 8]], a94NAME = 'FGABCDEFGABCDE';
function a94piano(press) {                         // two octaves from the front; press(i) -> [colour, 0..1] for white key i
  const w = W / 14, y0 = 372, y1 = 586; ctx.fillStyle = '#0a0f1e'; ctx.fillRect(0, y0 - 22, W, H - y0 + 22); let g = ctx.createLinearGradient(0, y0 - 26, 0, y0); g.addColorStop(0, '#33415f'); g.addColorStop(1, '#0c1224'); ctx.fillStyle = g; ctx.fillRect(0, y0 - 26, W, 26); ctx.fillStyle = '#7d2532'; ctx.fillRect(0, y0 - 4, W, 5);
  for (let i = 0; i < 14; i++) { const [col, u] = press(i), d = 7 * u, x = i * w + 2; ctx.save(); if (u > 0) { ctx.shadowColor = col; ctx.shadowBlur = 40 * u * K; } g = ctx.createLinearGradient(0, y0, 0, y1 + d); g.addColorStop(0, mix('#b9c0cd', col, 0.55 * u)); g.addColorStop(0.15, mix('#eef0f4', col, 0.55 * u)); g.addColorStop(1, mix('#fbfbf8', col, 0.8 * u)); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y0, w - 4, y1 + d - y0, [0, 0, 9, 9]); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = mix('#8d95a5', col, 0.5 * u); ctx.beginPath(); ctx.roundRect(x, y1 + d - 4, w - 4, 16 - d, [0, 0, 9, 9]); ctx.fill(); ctx.restore(); }
  for (let i = 0; i < 13; i++) { if ('EB'.includes(a94NAME[i])) continue; const x = (i + 1) * w, bw = 52; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 12 * K; ctx.shadowOffsetY = 6 * K; g = ctx.createLinearGradient(0, y0, 0, y0 + 136); g.addColorStop(0, '#10141f'); g.addColorStop(0.86, '#262d3d'); g.addColorStop(0.9, '#4a5468'); g.addColorStop(1, '#141924'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x - bw / 2, y0, bw, 136, [0, 0, 7, 7]); ctx.fill(); ctx.restore(); }
}
function a94chord(t) {
  skyBack(t, { key: 6 }); const c = [0, 1, 2].map((i) => cue('a1', i)), on = [c[0] - 0.1, c[1] - 0.12, c[1] + 0.1], z = eio3(lin(t, c[1] - 0.3, 0.7)); a94piano((i) => { const k = a94KEY.findIndex((q) => q[2] === i); return k < 0 ? ['#ffffff', 0] : [a94KEY[k][1], lin(t, on[k], 0.12)]; });
  const P = scope9(50, 96, 1180, 236, { t0: 0, t1: 0.016, v: mixN(1.35, 3.15, z), nx: 16, ny: 6 }), f = (k, x) => Math.sin(a94PI2 * a94KEY[k][0] * x), a = c[2] - 0.35, q = lin(t, a, E('a1') - 0.45 - a), tx = 0.016 * q, dim = 1 - 0.45 * lin(t, a, 0.4);
  a94KEY.forEach((e, k) => { if (t > on[k]) P.fn((x) => f(k, x), e[1], k ? 5 : mixN(7, 5, z), { p: eo3(lin(t, on[k] + 0.05, 0.9)), a: dim }); });
  if (q > 0) { P.fn((x) => f(0, x) + f(1, x) + f(2, x), C.star, 7.5, { x1: Math.max(1e-5, tx), glow: 16 }); if (q < 1) P.clip(() => { const x = P.X(tx); let y = 0; line(x, P.b.y, x, P.b.y + P.b.h, 'rgba(255,255,255,.35)', 2.5); a94KEY.forEach((e, k) => { const v = f(k, tx); line(x, P.Y(y), x, P.Y(y + v), e[1], 9); y += v; }); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; dot(x, P.Y(y), 11, C.star); ctx.restore(); }); }
}
function a94chordTop(t) {
  const c = [0, 1, 2].map((i) => cue('a1', i)); grp(a94out(t, c[1] - 0.15), () => rise(t, c[0] + 0.35, () => a94fit('one key, one sine', 640, 52, 900, 50, C.a))); if (t > c[1] - 0.15) grp(a94out(t, c[2] - 0.3), () => rise(t, c[1] - 0.1, () => a94fit('a chord: three sines', 640, 52, 900, 50, C.text))); rise(t, c[2] - 0.25, () => a94fit('the sum, point by point', 640, 52, 900, 50, C.star));
}

/* ------------------------------------------------------------------ a2 · Fourier: almost any signal is a sum of sines */
const a94ANY = [[1, 0.50, 0.4], [2, 0.42, 1.9], [3, 0.30, 4.2], [5, 0.22, 0.8], [8, 0.14, 2.6]], a94any = (u) => a94ANY.reduce((s, q) => s + q[1] * Math.sin(a94PI2 * q[0] * u + q[2]), 0);
function a94four(t) {
  skyBack(t, { key: 5 }); const c = cue('a2', 1) - 0.45, r = 0.05 * t, m = eio3(lin(t, c - 0.35, 0.7)), w0 = mixN(1180, 540, m), x0 = RX(50, w0), P = scope9(x0, 176, w0, 370, { t0: 0, t1: mixN(2.6, 1.25, m), v: 1.45, nx: 6, ny: 6 }); P.fn((u) => a94any(u + r), C.a, 8, { p: eo3(lin(t, S('a2') + 0.15, 1.3)), glow: 16 });
  const x1 = RX(690, 540); a94ANY.forEach((q, i) => { const u = eo3(lin(t, c + i * 0.13, 0.65)); if (u <= 0) return; const y = 92 + i * 98; ctx.save(); ctx.globalAlpha *= clamp(u * 1.5); ctx.translate((RX(50, 540) - x1) * (1 - u), (324 - y) * (1 - u)); const L = scope9(x1, y, 540, 74, { t0: 0, t1: 1.25, v: 0.62, nx: 6, ny: 2, r: 12 }); L.fn((v) => q[1] * Math.sin(a94PI2 * q[0] * (v + r) + q[2]), C.c, 5.5, {}); ctx.restore(); if (i) grp(lin(u, 0.8, 0.2), () => { const cy = y - 12; line(x1 + 259, cy, x1 + 281, cy, C.text, 5); line(x1 + 270, cy - 11, x1 + 270, cy + 11, C.text, 5); }); });
}
function a94fourTop(t) { const cx = X(mixN(640, 320, eio3(lin(t, cue('a2', 1) - 0.8, 0.7)))); rise(t, S('a2') - 0.02, () => { const q = T('Fourier'); head(q, cx, 96, fit(q, 500, 124), C.star); }, 20, 0.4); rise(t, a94btw('a2', 0, 0.28), () => a94fit('almost any signal', cx, 578, 500, 40, C.a)); rise(t, cue('a2', 1) - 0.1, () => { say('=', 640, 362, 84, C.text); a94fit('a sum of sines', X(960), 50, 520, 44, C.c); }); }
function a94one(t) { skyBack(t, { key: 5 }); const P = scope9(50, 80, 1180, 490, { t0: 0, t1: 1180, v: 245, nx: 12, ny: 6 }); P.fn((x) => 150 * Math.sin(a94PI2 * (x - 110) / 440), C.c, 9, { glow: 20 }); return { P: P }; }
function a94oneTop(t, { P }) {
  const c = cue('a2', 2) - 0.2, a = a94btw('a2', 2, 0.30), h = a94btw('a2', 2, 0.74), yc = P.Y(0), X1 = (x) => P.X(x); rise(t, c, () => { [220, 660, 1100].forEach((x, i) => { const u = spring(lin(t, c + i * 0.13, 0.35)); if (u > 0) { ctx.save(); ctx.translate(X1(x), yc - 190); ctx.scale(u, u); badge(i + 1, 0, 0, 25, C.b); ctx.restore(); } }); a94fit('frequency', X1(440), yc - 190, 280, 54, C.b); });
  const u = u01(t, a, 0.5); if (u > 0) { brace9(X1(440), yc, X1(440), yc + 150, u, C.star, { w: 7 }); rise(t, a, () => a94fit('amplitude', X1(440), yc - 44, 212, 54, C.star)); } const v = u01(t, h, 0.4); if (v > 0) { line(X1(110), yc - 160, X1(110), yc + 40, rgba(C.e, 0.8), 4, [8, 8]); glowArrow(X1(4), yc, X1(110), yc, C.e, 8, v); rise(t, h, () => a94fit('phase', X1(98), yc - 192, 164, 54, C.e, 'center')); }
}

/* ------------------------------------------------------------------ a3, a4, first half of a5 · a square wave of 200 Hz, built bar by bar; twenty sines and its corners; the harmonics */
function a94amps(t) {                              // the height of every odd multiple at time t
  const c = [1, 2, 3, 4].map((i) => cue('a3', i) - 0.25), g = cue('a4', 0) - 0.55, A = []; for (let k = 1; k <= 39; k += 2) { const i = (k - 1) / 2; A.push([k, 1 / k * (i < 4 ? eo3(lin(t, c[i], 0.7)) : eo3(lin(t, g + (i - 4) * 0.125, 0.3)))]); } return A;
}
const a94sum = (A, u) => A.reduce((s, [k, a]) => s + a * Math.sin(a94PI2 * k * u), 0);
function a94sq(t) {
  skyBack(t, { key: 9 }); const c = [0, 1, 2, 3, 4].map((i) => cue('a3', i)), A = a94amps(t), v = eio3(lin(t, S('a4') - 0.05, 0.8)) * (1 - eio3(lin(t, S('a5') - 0.1, 0.7))), w = mixN(1180, 790, v), fm = mixN(2400, 8000, v), P = scope9(50, 40, w, 262, { t0: 0, t1: 2, v: 1.24, nx: 12, ny: 6 });
  P.fn((u) => ((u % 1) < 0.5 ? 1 : -1) * Math.PI / 4, '#e6ebf4', 3.5, { p: lin(t, c[0] - 0.35, 0.8), dash: [11, 9], glow: 0, n: 1200, a: 0.75 * (1 - 0.6 * lin(t, S('a4'), 0.6)) });
  A.slice(0, 4).forEach(([k, a], i) => { const n = lin(t, c[i + 1] - 0.25, 0.3); if (n > 0) P.fn((u) => a * Math.sin(a94PI2 * k * u), C.c, 3.5, { a: (0.32 + 0.6 * (1 - lin(t, c[i + 1] + 1.0, 0.6))) * n * (1 - lin(t, S('a4') - 0.1, 0.5)), glow: 3, n: 500 }); });
  if (t > c[1] - 0.25) P.fn((u) => a94sum(A, u), C.a, 7, { n: 900, glow: 12, a: lin(t, c[1] - 0.25, 0.3) });
  const B = plot9({ x0: 90, y0: 384, x1: 1230, y1: 552, xmin: 0, xmax: fm, ymin: 0, ymax: 1 }); B.frame([]); const hi = lin(t, cue('a4', 2) - 0.25, 0.4) * (1 - lin(t, S('a5') - 0.1, 0.4)); A.forEach(([k, a]) => { const f = k * 200; if (f > fm + 60) return; const g = k >= 9 ? hi : 0; a94bar(90 + 1140 * f / fm, 552, 552 - 168 * a, mixN(30, 12, v), g > 0.5 ? C.star : C.c, Math.max(g, k < 9 ? a94pulse(t, c[(k + 1) / 2] - 0.2, 1.1) : 0)); });
  return { P: P, B: B, A: A, v: v, fm: fm };
}
function a94sqTop(t, { P, B, A, v, fm }) {
  const c = [0, 1, 2, 3, 4].map((i) => cue('a3', i) - 0.2), X1 = (f) => 90 + 1140 * f / fm, lo = 1 - lin(t, S('a4') - 0.15, 0.3), h5 = lin(t, S('a5') + 0.45, 0.3); grp(a94out(t, c[2], 0.35), () => rise(t, c[0], () => { a94fit('a square wave', 640, 372, 460, 54, C.text); say(a94hz(200), 640, 442, 72, C.star, 'center', { shadow: 26 }); }));
  [1, 3, 5, 7].forEach((k, i) => { const x = X1(k * 200); if (lo > 0) grp(lo, () => rise(t, c[i + 1], () => { say(comma9(k * 200) + (i ? '' : ' ' + T('Hz')), x, 584, 32, C.text); if (k > 1) a94frac(1, k, x + 58, 552 - 168 / k - 26 + (k > 3 ? 0 : 0), 36, C.star); else say('1', x + 42, 400, 52, C.star); })); });
  const cn = cue('a4', 1) - 0.25, u = u01(t, cn, 0.5) * a94out(t, S('a5') - 0.05, 0.3); if (u > 0) grp(u, () => {             // the rising edge, 14 times wider: four sines (dashed) and twenty
    const cx = 1056, cy = 170, r = 124; mag9(P.X(1), P.Y(0), 30, cx, cy, r, () => { const z = 0.045, pt = (AA, dash, col, wd) => poly9(Array.from({ length: 121 }, (_, i) => { const q = -1 + i / 60; return [cx + q * r, cy - a94sum(AA, 1 + q * z) * 88]; }), col, wd, { dash: dash, glow: dash ? 0 : 12 }); pt(A.slice(0, 4), [9, 8], GREY9, 3.5); pt(A, null, C.a, 8); }, C.star); rise(t, cn + 0.15, () => a94fit('a fast change', cx, 336, 380, 48, C.star)); });
  const hg = cue('a4', 2) - 0.25; if (t > hg) grp(a94out(t, S('a5') - 0.05, 0.3), () => { brace9(X1(1650), 508, X1(7950), 508, u01(t, hg, 0.5), C.star, { w: 5 }); rise(t, hg, () => a94fit('high frequencies', (X1(1650) + X1(7950)) / 2, 456, 700, 64, C.star)); }); if (v > 0.98) grp(lin(t, S('a4') + 0.75, 0.3), () => [2000, 4000, 6000, 8000].forEach((f) => say(f === 8000 ? a94hz(f) : comma9(f), f === 8000 ? 1186 : X1(f), 584, 28, C.ink2)));
  if (h5 > 0) grp(h5, () => { [1, 3, 5, 7, 9, 11].forEach((k, i) => { const x = X1(k * 200), q = lin(t, S('a5') + 0.45 + i * 0.16, 0.3); grp(q, () => { say('\u00d7 ' + k, x, 552 - 168 / k - 26, 40, C.star, 'center', { shadow: 22 }); say(comma9(k * 200) + (i ? '' : ' ' + T('Hz')), x, 584, 30, C.text); }); }); rise(t, cue('a5', 0) - 0.2, () => a94fit('harmonics', 800, 390, 640, 96, C.star, 'center', { shadow: 34 })); });
}
/* second half of a5: the same sines in depth, one behind the other by frequency; the view turns by 90 degrees, from time to frequency */
function a94turn(t) {
  skyBack(t, { key: 9 }); const t0 = a94btw('a5', 0, 0.40), t1 = cue('a5', 1) - 0.05, q = eio3(lin(t, t0, t1 - t0)), th = q * Math.PI / 2, ph = 0.40 * Math.sin(Math.PI * clamp(0.10 + 0.90 * q)), c = Math.cos(th), s = Math.sin(th), cx = 640, hump = Math.sin(Math.PI * q), cy = mixN(318, 446, q) - 56 * hump, AM = 150 - 20 * hump, zx = mixN(1.10, 1.28, q) - 0.22 * hump, Pj = (tau, y, nu) => { const d = -s * tau + c * nu; return [cx + (c * tau + s * nu) * zx, cy - y * AM * Math.cos(ph) - d * Math.sin(ph) * 0.62]; }, NU = (f) => -400 + 860 * f / 2400, L = mixN(500, 420, q), A = [1, 3, 5, 7, 9, 11], e = lin(q, 0.80, 0.18);
  const seg = (a, b, col, w) => line(a[0], a[1], b[0], b[1], col, w); seg(Pj(-L, 0, NU(0)), Pj(-L, 0, NU(2400)), rgba(C.c, 0.3 + 0.5 * q), 4); seg(Pj(L, 0, NU(0)), Pj(L, 0, NU(2400)), rgba(C.c, 0.3 * (1 - q)), 3);
  A.slice().reverse().forEach((k) => { const nu = NU(k * 200); seg(Pj(-L, 0, nu), Pj(L, 0, nu), 'rgba(190,215,255,.28)', 2); poly9(Array.from({ length: 361 }, (_, i) => Pj(-L + 2 * L * i / 360, Math.sin(a94PI2 * k * (i / 180)) / k, nu)), C.c, 5, { glow: 8, a: 1 - e }); if (e > 0) { const x = Pj(0, 0, nu)[0]; grp(e, () => a94bar(x, cy, cy - mixN(130, 250, e) / k, 34, C.c, 0.4 * a94pulse(t, t1 + 0.1 + k * 0.05, 0.7))); } });
  const o = 1 - lin(q, 0.10, 0.30); if (o > 0) poly9(Array.from({ length: 721 }, (_, i) => { const u = i / 360; return Pj(-L + 2 * L * i / 720, A.reduce((z, k) => z + Math.sin(a94PI2 * k * u) / k, 0), NU(0) - 130); }), C.a, 8, { glow: 16, a: o }); return { q: q, Pj: Pj, NU: NU, A: A, e: e, cy: cy };
}
function a94turnTop(t, st) {
  const c = cue('a5', 1) - 0.3; grp(1 - lin(st.q, 0.05, 0.25), () => rise(t, a94btw('a5', 0, 0.26), () => { a94fit('time', 640, 566, 300, 48, C.a); glowArrow(740, 566, 860, 566, C.a, 6); })); if (st.e > 0) grp(st.e, () => { a94fit('frequency', 640, 556, 300, 48, C.c); glowArrow(790, 556, 910, 556, C.c, 6); st.A.forEach((k) => say(comma9(k * 200), st.Pj(0, 0, st.NU(k * 200))[0], st.cy + 40, 30, C.text)); });
  rise(t, c, () => { const q = T('Fourier transform'); head(q, 640, 112, fit(q, 1100, 150), C.star); });
}

/* ------------------------------------------------------------------ b1 · the same signal twice: against time and against frequency */
function a94two(t) {
  skyBack(t, { key: 6 }); const m = eio3(lin(t, a94btw('b1', 1, 0.33), 1.1)), run = 0.22 * t, x0 = RX(40, 590), x1 = RX(650, 590), y = 134, h = 344, A = [1, 3, 5, 7, 9, 11].map((k) => [k, k === 1 ? 1 : (1 - m) / k]), P = scope9(x0, y, 590, h, { t0: 0, t1: 2, v: 1.35, nx: 6, ny: 6 }); P.fn((u) => a94sum(A, u + run), C.a, 8, { n: 900, glow: 14 });
  glass(x1, y, 590, h, { a: 0.8, r: 18 }); const B = plot9({ x0: x1 + 40, y0: y + 50, x1: x1 + 560, y1: y + h - 34, xmin: 0, xmax: 2400, ymin: 0, ymax: 1 }), ln = lin(t, cue('b1', 2) - 0.25, 0.35); B.frame([]); A.forEach(([k, a], i) => a94bar(B.X(k * 200), y + h - 34, B.Y(a), 26, k === 1 && ln > 0.5 ? C.star : C.c, Math.max(a94pulse(t, S('b1') + 0.45 + i * 0.32, 0.7), k === 1 ? ln : 0))); return { x0: x0, x1: x1, B: B };
}
function a94twoTop(t, st) {
  const c = [0, 1, 2].map((i) => cue('b1', i) - 0.2), mx = st.x1 + 295; rise(t, c[0], () => { const q = T('spectrum'); head(q, mx, 68, fit(q, 560, 104), C.star); }); rise(t, c[1], () => { a94fit('frequency', mx - 30, 528, 330, 56, C.c); const w = measure(T('frequency'), F.SN(56)) / 2; glowArrow(mx - 14 + w, 528, mx + 90 + w, 528, C.c, 7); }); rise(t, a94btw('b1', 1, 0.10), () => { a94fit('time', st.x0 + 265, 528, 330, 56, C.a); const w = measure(T('time'), F.SN(56)) / 2; glowArrow(st.x0 + 281 + w, 528, st.x0 + 385 + w, 528, C.a, 7); });
  rise(t, c[2], () => a94fit('one line', st.B.X(200) + 40, 226, 380, 64, C.star, 'left'));
}

/* ------------------------------------------------------------------ b2, b3 · a tone of 0.2 V in 0.5 V of noise: lost in time, a line in the spectrum */
function a94lost(t) {
  skyBack(t, { key: 8 }); const c = cue('b2', 1) - 0.45, g = eio3(lin(t, c, 0.9)), s = K9.tone({ t: t, rate: 0.8 }), P = scope9(50, 104, 1180, 466, { t0: 0, t1: 0.010, v: mixN(0.36, 1.85, g), nx: 12, ny: 6 }); const x = Array.from({ length: 81 }, (_, k) => s.clean[k] + g * s.nz[k]);
  if (g > 0) P.arr(x, '#c6cedb', 4, { a: g, glow: 6 }); P.fn(s.f, C.a, 7, { p: eo3(lin(t, S('b2') + 0.9, 1.3)), a: 1 - lin(t, c + 1.0, 0.8), glow: 14 }); return { P: P, x: x };
}
function a94lostTop(t, { P, x }) {
  const c = [0, 1, 2].map((i) => cue('b2', i)); rise(t, c[0] - 0.2, () => say(T('a tone') + ' · 0.2 ' + T('V') + ' · ' + a94hz(1000), X(66), 58, fitText(T('a tone') + ' · 0.2 ' + T('V') + ' · ' + a94hz(1000), 700, 46), C.a, AL('left'), { shadow: 24 })); rise(t, c[1] - 0.2, () => say(T('noise') + ' · 0.5 ' + T('V'), X(1214), 58, 46, '#dfe5ef', AL('right'), { shadow: 24 }));
  const a = a94btw('b2', 1, 0.30), u = lin(t, a, 0.35); if (u > 0) { const q = io(t, a + 0.2, c[2] - a - 0.1), lx = 200 + 800 * q, ly = 330 + 46 * Math.sin(q * 9), r = 112; grp(u, () => {      // a magnifying glass goes along the trace and finds nothing
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(0.75); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 20 * K; const g = ctx.createLinearGradient(0, -14, 0, 14); g.addColorStop(0, '#f0bb7a'); g.addColorStop(1, '#7a4a1e'); ctx.fillStyle = g; rrect(r + 2, -15, 128, 30, 14); ctx.fill(); ctx.restore(); mag9(0, 0, 0, lx, ly, r, () => { const z = 1.7; poly9(x.map((v, i) => [lx + (P.X(i / 8000) - lx) * z, ly + (P.Y(v) - ly) * z]), '#eef2f8', 6, { glow: 4 }); }, '#eef2fa'); }); if (t > c[2] - 0.2) qm(lx, ly, 150, C.star, lin(t, c[2] - 0.2, 0.4)); }
}
function a94line(t) {
  skyBack(t, { key: 8 }); const s = K9.tone({ t: t, rate: 0.8 }), P = scope9(50, 34, 1180, 132, { t0: 0, t1: 0.016, v: 1.95, nx: 16, ny: 4 }); trace9(P, s, 'both', { col: '#c6cedb', w: 3.5 }); const c = [0, 1, 2, 3].map((i) => cue('b3', i) - 0.2), sp = lin(t, c[3], 0.95), Q = a94spec(90, 222, 1140, 330, s, { fmax: 4000, lo: -52, hi: -6, p: eo3(lin(t, S('b3') + 0.05, 0.9)), segs: [[0, 4000, GREY9, 1 - 0.55 * lin(t, c[3], 0.3)]], marks: [[1000, C.star, lin(t, c[0] - 0.05, 0.3), 0.5 + 0.5 * a94pulse(t, c[2], 0.9)]], floor: lin(t, c[1] - 0.1, 0.4), ticks: [1000, 2000, 3000, 4000] });
  if (sp > 0) for (let k = 1; k <= 512; k++) { if (k > sp * 512 || k === 128) continue; const x = 90 + 1140 * k / 512, y = Q.Yk(k); line(x, 552, x, y, k % 2 ? 'rgba(232,238,248,.95)' : 'rgba(150,164,190,.55)', 1.15); } return { Q: Q, s: s };
}
function a94lineTop(t, { Q }) {
  const c = [0, 1, 2, 3].map((i) => cue('b3', i) - 0.2), x = Q.X(1000), y1 = Q.Y(K9.dbA(0.2)), y0 = Q.Y(K9.dbA(1 / 32)); rise(t, c[1], () => { brace9(x + 34, y0, x + 34, y1, u01(t, c[1], 0.5), C.star, { w: 6 }); a94fit('about 16 dB', x + 60, 282, 330, 68, C.star, 'left', { shadow: 34 }); }); rise(t, c[2], () => a94fit('one frequency', x - 22, 244, 250, 40, C.star, 'right', { shadow: 30 })); rise(t, c[3], () => { a94fit('512 frequencies', 1226, 282, 400, 52, '#eef2f8', 'right', { shadow: 34 }); brace9(92, 356, 1228, 356, u01(t, c[3], 1.0), '#eef2f8', { w: 4 }); });
}

/* ------------------------------------------------------------------ b4 · white noise: a flat floor; more bandwidth, more noise power */
function a94white(t) {
  skyBack(t, { key: 8 }); const c = [0, 1, 2, 3].map((i) => cue('b4', i) - 0.2), s = K9.signal({ tones: [], noise: 0.5, seed: 5, n: 1024, fs: 8000, t: t, rate: 0.8 }), w = lin(t, c[1], 0.5), a = a94btw('b4', 2, 0.42), o = lin(t, a, 0.4), g = eio3(lin(t, a + 0.35, E('b4') - 0.2 - a)), hw = mixN(180, 1650, g), f0 = 2000 - hw, f1 = 2000 + hw, col = mix(GREY9, '#ffffff', w), x0 = RX(50, 850), Q = a94spec(x0 + 20, 150, 810, 390, s, { fmax: 4000, lo: -56, hi: -10, segs: o > 0 ? [[0, f0, col, 1 - 0.72 * o], [f0, f1, '#ffffff', 1], [f1, 4000, col, 1 - 0.72 * o]] : [[0, 4000, col, 1]], floor: lin(t, c[0], 0.4), ticks: [1000, 2000, 3000, 4000] });
  if (o > 0) a94win(Q, f0, f1, 150, 540, o, C.star); let p = 0, all = 0; for (let k = 1; k <= 512; k++) { const e = s.amp[k] * s.amp[k]; all += e; if (s.hz(k) >= f0 && s.hz(k) <= f1) p += e; } return { Q: Q, frac: p / all, a: a, x0: x0 };
}
function a94whiteTop(t, st) {
  const c = [0, 1, 2, 3].map((i) => cue('b4', i) - 0.2), cx = X(1086); grp(a94out(t, c[1] + 0.05, 0.25), () => rise(t, c[0], () => { const q = T('flat'); head(q, st.x0 + 425, 82, 110, C.star); })); rise(t, c[1], () => { const q = T('white noise'); head(q, st.x0 + 425, 82, fit(q, 800, 124), '#ffffff'); });
  rise(t, c[2], () => { mag9(0, 0, 0, cx, 184, 104, () => { const g = ctx.createRadialGradient(cx, 184, 0, cx, 184, 112); g.addColorStop(0, '#c46a34'); g.addColorStop(1, '#5b2412'); ctx.fillStyle = g; ctx.fillRect(cx - 110, 70, 220, 220); a94elec(cx, 184, 104, 11, t); }, C.b); a94fit('thermal noise', cx, 326, 330, 42, C.b); });
  rise(t, st.a, () => { a94fit('noise power', cx, 420, 330, 40, '#eef2f8'); const x = cx - 150, w = 300; ctx.save(); rrect(x, 456, w, 54, 14); ctx.fillStyle = 'rgba(10,18,40,.85)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,215,255,.5)'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.clip(); const L = w * st.frac; ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 16 * K; ctx.fillStyle = '#f3f6fb'; ctx.fillRect(HE ? x + w - L : x, 456, L, 54); ctx.restore(); });
}

/* ------------------------------------------------------------------ c1, c2 · a filter: one range stays, the rest is weakened */
const a94HGT = [0.55, 0.8, 0.42, 0.95, 0.68, 0.5, 0.88, 0.62, 0.74, 0.46, 0.92, 0.58, 0.7, 0.84, 0.5, 0.66, 0.9, 0.44, 0.76, 0.6, 0.82, 0.52, 0.7, 0.48];
const a94gain = (q, f0, f1, e) => { const s = (v) => 1 / (1 + Math.exp(-v / e)); return (f0 <= 0 ? 1 : s(q - f0)) * (f1 >= 1 ? 1 : s(f1 - q)); };
function a94rows(x, y, w, h, n, f0, f1, u, o) {    // n frequencies as bars; the filter lets f0..f1 through (u = how much it acts), with sloping edges as real filters have
  o = o || {}; const e = o.e || 0.014, st = w / n; if (u > 0) { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, rgba(C.c, 0.30 * u)); g.addColorStop(1, rgba(C.c, 0.06 * u)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y + h); for (let i = 0; i <= 200; i++) ctx.lineTo(x + w * i / 200, y + h - h * a94gain(i / 200, f0, f1, e)); ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill(); poly9(Array.from({ length: 301 }, (_, i) => [x + w * i / 300, y + h - h * a94gain(i / 300, f0, f1, e)]), C.c, o.lw || 6, { a: u, glow: 14 }); }
  for (let i = 0; i < n; i++) { const q = (i + 0.5) / n, g = a94gain(q, f0, f1, e), k = mixN(1, 0.10 + 0.90 * g, u); grp(mixN(1, 0.45 + 0.55 * g, u), () => a94bar(x + st * (i + 0.5), y + h, y + h - h * 0.92 * a94HGT[(i * (o.sk || 1)) % 24] * k, st * 0.52, mix(C.a, g > 0.5 ? C.c : GREY9, u), 0)); }
  line(x - 8, y + h, x + w + 8, y + h, 'rgba(190,215,255,.6)', 3.5);
}
function a94filt(t) { skyBack(t, { key: 7 }); const u = eio3(lin(t, a94btw('c1', 0, 0.16), 0.8)), p = eo3(lin(t, S('c1') - 0.35, 0.6)); ctx.save(); ctx.translate(0, 550 * (1 - p)); ctx.scale(1, p); a94rows(100, 170, 1080, 370, 24, 0.30, 0.62, u, { e: 0.012, lw: 8 }); ctx.restore(); }
function a94filtTop(t) { rise(t, cue('c1', 0) - 0.15, () => { const q = T('filter'); head(q, 640, 92, 132, C.c); }, 20, 0.35); rise(t, S('c1') + 0.5, () => { a94fit('frequency', 640, 576, 300, 36, C.ink2); const w = measure(T('frequency'), F.SN(36)) / 2; glowArrow(656 + w, 576, 756 + w, 576, C.ink2, 5); }); }
function a94three(t) { skyBack(t, { key: 7 }); }
function a94threeTop(t) {
  [['low-pass', 0, 0.42], ['high-pass', 0.58, 1], ['band-pass', 0.34, 0.68]].forEach(([n, f0, f1], i) => { const c = cue('c1', i + 1) - 0.3, x0 = RX(36 + i * 410, 388), y = 92, h = 456; ghostCard(t, c, x0, y, 388, h); rise(t, c, () => { glass(x0, y, 388, h, { a: 0.8, edge: rgba(C.c, 0.8) }); a94rows(x0 + 26, y + 50, 336, 270, 12, f0, f1, eio3(lin(t, c + 0.15, 0.6)), { sk: 5 + 2 * i, e: 0.02 }); a94fit(n, x0 + 194, y + 390, 356, 48, C.c, 'center', { shadow: 0 }); }, 40, 0.45); });
}
function a94wide(t) { skyBack(t, { key: 7 }); const p = 0.10 * Math.sin(1.7 * (t - S('c2'))), f0 = 0.34 - p, f1 = 0.68 + p; a94rows(100, 216, 1080, 334, 24, f0, f1, 1, { e: 0.012, lw: 8 }); return { a: 100 + 1080 * f0, b: 100 + 1080 * f1 }; }
function a94wideTop(t, { a, b }) { const c = cue('c2', 0) - 0.2, k = cue('c2', 1) - 0.3; [a, b].forEach((x) => line(x, 176, x, 550, rgba(C.star, 0.8 * lin(t, c, 0.3)), 3.5, [9, 9])); brace9(a, 184, b, 184, u01(t, c, 0.5), C.star, { w: 8 }); rise(t, a94btw('c2', 0, 0.55), () => a94fit('in hertz', 640, 584, 300, 38, C.ink2)); rise(t, k, () => { const q = T('bandwidth'); head(q, 640, 96, fit(q, 900, 140), C.star); }); }

/* ------------------------------------------------------------------ c3 to c6 · the recording: speech, a beep, a hum and noise; the phone band; a band that is too narrow */
const a94BP = {}; const a94bp = (lo, hi) => a94BP[lo + ':' + hi] || (a94BP[lo + ':' + hi] = K9.bandpass(K9.recording(), lo, hi)), a94snr = (y) => K9.db(K9.snrOf(y, K9.recording().v.x));
function a94recS(t) {
  const c = [0, 1, 2, 3].map((i) => cue('c3', i) - 0.25), R0 = K9.recording(), k4 = cue('c4', 1) - 0.8, n = eio3(lin(t, cue('c6', 0) - 0.05, 1.0)), q = { open: lin(t, cue('c4', 0) - 0.2, 0.4), cut: eio3(lin(t, k4, 0.8)), ghost: 1 - lin(t, cue('c4', 3) - 0.1, 0.5), z: eio3(lin(t, S('c5') - 0.1, 0.9)), n: n, nz: lin(t, a94btw('c6', 0, 0.40), 0.7), sp: lin(t, cue('c6', 1) - 0.1, 0.9), f0: mixN(300, 1000, n), f1: mixN(3400, 2000, n), fmax: 0, s: R0 }; q.fmax = mixN(8000, 3700, q.z);
  if (t < c[3] + 1.0) { const u = [0, 1, 2, 3, 4].map((i) => eo3(lin(t, c[0] + i * 0.14, 0.45))), T0 = K9.VOICE.map((v, i) => [v[0], Math.max(1e-6, v[1] * u[i]), v[0] / 300]); T0.push([K9.BEEP[0], Math.max(1e-6, K9.BEEP[1] * eo3(lin(t, c[1], 0.5))), 0], [K9.HUM[0], Math.max(1e-6, K9.HUM[1] * eo3(lin(t, c[2], 0.5))), 1]); q.s = K9.signal({ tones: T0, noise: 0.25 * eo3(lin(t, c[3], 0.9)), seed: 21, n: 1024, fs: 16000 }); }
  const x = q.s.x, y = a94bp(300, 3400), w = a94bp(1000, 2000); q.y = Float64Array.from({ length: 1024 }, (_, i) => mixN(mixN(x[i], y[i], q.cut), w[i], q.sp)); return q;
}
function a94rec(t) {
  skyBack(t, { key: 9 }); const q = a94recS(t), P = scope9(RX(50, 790), 34, 790, 148, { t0: 0, t1: 129, v: 1.95, nx: 12, ny: 4 }), S4 = K9.recording(), v = lin(t, cue('c5', 1) - 0.35, 0.5) * (1 - lin(t, cue('c6', 0) - 0.1, 0.4)); P.arr(Array.from(q.y).slice(0, 130), mix('#c6cedb', C.c, q.cut), 5, { glow: 6 }); if (v > 0) P.arr(Array.from(S4.v.x).slice(0, 130), C.star, 4.5, { dash: [11, 9], a: v, glow: 0 }); q.P = P;
  const inC = mix(GREY9, '#ffffff', a94pulse(t, cue('c5', 0) - 0.2, 2.6)), out = Math.max(1 - q.cut, 0.22 * q.ghost), side = (1 - q.nz), Q = a94spec(90, 268, 1140, 284, q.s, { fmax: q.fmax, lo: -50, hi: 0, segs: q.open <= 0 ? [[0, 8000, GREY9, 1]] : [[0, 300, GREY9, out], [3400, 8000, GREY9, out], [300, q.f0, GREY9, side], [q.f1, 3400, GREY9, side], [q.f0, q.f1, inC, 1]],
    marks: K9.VOICE.map((e, i) => { const off = i !== 2; return [e[0], off && q.sp > 0 ? C.d : C.c, off ? 1 - 0.80 * lin(q.sp, 0.45, 0.55) : 1, 0.3 + (off ? a94pulse(t, cue('c6', 1) - 0.15, 1.0) : 0)]; }).concat([[K9.BEEP[0], C.d, out, 0.3], [K9.HUM[0], C.d, out, 0.3]]), ticks: [2000, 4000, 6000, 8000], ta: 1 - q.open }); a94win(Q, q.f0, q.f1, 262, 552, q.open); q.Q = Q; return q;
}
function a94card(t, t0, fn) { rise(t, t0, () => { const x0 = RX(864, 366); glass(x0, 34, 366, 148, { a: 0.84, edge: rgba(C.star, 0.8), lw: 2 }); a94fit('signal-to-noise ratio', x0 + 183, 66, 330, 30, C.ink2, 'center', { shadow: 0 }); fn(x0 + 183, 130); }, 20, 0.4); }
function a94edges(q, a) { if (a > 0) grp(a, () => { say(comma9(Math.round(q.f0 / 50) * 50), q.Q.X(q.f0), 582, 34, C.c); const s = a94hz(Math.round(q.f1 / 50) * 50); say(s, q.Q.X(q.f1), 582, 34, C.c); }); }
function a94recTop(t, q) {
  const c = [0, 1, 2, 3, 4].map((i) => cue('c3', i) - 0.2), g4 = cue('c4', 3) - 0.1, Q = q.Q, l3 = 1 - lin(t, S('c5') - 0.15, 0.3); grp(1 - lin(t, c[0] - 0.05, 0.3), () => rise(t, S('c3') + 0.25, () => a94fit('a recording', 640, 400, 700, 84, C.text)));
  if (l3 > 0) grp(l3, () => { rise(t, c[0], () => { a94fit('speech 400 to 3,000 Hz', 338, 220, 380, 34, C.c); brace9(Q.X(400), 250, Q.X(3000), 250, u01(t, c[0], 0.6), C.c, { w: 5, tick: 9 }); }); const o = 1 - lin(t, g4, 0.5); if (o > 0) grp(o, () => { rise(t, c[1], () => say(T('beep') + ' · ' + a94hz(6000), Q.X(6000), 246, 36, C.d, 'center', { shadow: 24 })); rise(t, c[2], () => a94fit('hum', 44, 254, 90, 34, C.d, 'left')); }); grp(1 - lin(t, cue('c4', 1) - 0.8, 0.4), () => rise(t, c[3], () => a94fit('white noise', 735, 396, 400, 44, '#e6ebf4'))); });
  const e = cue('c6', 2) - 0.75, d1 = lin(t, e, 0.55), vv = q.cut < 1 ? a94snr(Float64Array.from({ length: 1024 }, (_, i) => mixN(K9.recording().x[i], a94bp(300, 3400)[i], q.cut))) : mixN(10.8, 0.65, d1), str = d1 >= 1 ? T('under 1 dB') : q.cut <= 0 ? dbs9(-1.3) : q.cut >= 1 && d1 <= 0 ? dbs9(11) : dbs9(+vv.toFixed(1)); a94card(t, a94btw('c3', 3, 0.45), (x, y) => { if (t > c[4] - 0.05) grp(lin(t, c[4] - 0.05, 0.25), () => say(str, x, y, fitText(d1 >= 1 ? T('under 1 dB') : dbs9(-1.3), 330, 64), q.cut <= 0 || d1 > 0 ? C.d : C.star, 'center', { shadow: 22 })); });
  a94edges(q, lin(t, a94btw('c4', 0, 0.28), 0.4)); const x6 = cue('c4', 2) - 0.25; grp(l3, () => rise(t, x6, () => { say('\u00d7 16', 752, 372, 104, C.star, 'center', { shadow: 34 }); a94fit('in power', 752, 452, 300, 44, C.text); }));
  const n0 = cue('c5', 0) - 0.15; grp(a94out(t, S('c6') + 0.1), () => { rise(t, n0, () => { const L = fitLines(T('the noise inside stays'), F.SN(42), 236); L.forEach((l, i) => say(l, 874, 306 + i * 52, fitText(l, 236, 44), '#ffffff', 'center', { shadow: 30 })); [-70, 0, 70].forEach((d) => glowArrow(874 + d, 392, 874 + d, 440, '#ffffff', 5, u01(t, n0 + 0.2, 0.5))); }); const k = cue('c5', 1) - 0.35; rise(t, k, () => { const x = q.P.b.x + 395, s = T('the speech alone'), w = measure(s, F.SN(36)) / 2; line(x - w - 66, 216, x - w - 14, 216, C.star, 5, [11, 9]); say(s, x + 6, 216, 36, C.star); }); });
  const k6 = cue('c6', 1) - 0.1; K9.VOICE.forEach((v, i) => { if (i === 2) return; const u = spring(lin(t, k6 + i * 0.09, 0.35)); if (u > 0) { const x = Q.X(v[0]), y = Q.Yk(Math.round(v[0] / 15.625)) - 30; ctx.save(); ctx.translate(x, y); ctx.scale(u, u); ctx.shadowColor = 'rgba(0,3,12,.9)'; ctx.shadowBlur = 12 * K; crossMark(0, 0, 1.9, C.d); ctx.restore(); } });
}
function a94fit3(t) { skyBack(t, { key: 9 }); }
function a94fit3Top(t) {
  const c = [a94btw('c6', 2, 0.55), a94btw('c6', 2, 0.76), cue('c6', 3) - 0.35], s = K9.recording(); [['too wide', 0, 8000, dbs9(-1.3), 0], ['too narrow', 1000, 2000, T('under 1 dB'), 0], ['as wide as the signal', 300, 3400, dbs9(11), 1]].forEach(([n, f0, f1, v, ok], i) => { const x0 = RX(30 + i * 412, 396), y = 56, h = 520, col = ok ? C.star : C.d; ghostCard(t, c[i], x0, y, 396, h); rise(t, c[i], () => { glass(x0, y, 396, h, { a: 0.84, edge: rgba(col, 0.9), lw: ok ? 4 : 2 });
    const u = eio3(lin(t, c[i] + 0.2, 0.6)), Q = a94spec(x0 + 28, y + 100, 340, 230, s, { fmax: 7000, lo: -50, hi: 0, segs: [[0, f0, GREY9, 1 - u], [f0, Math.min(7000, f1), i ? '#dfe5ef' : GREY9, 1], [Math.min(7000, f1), 7000, GREY9, 1 - u]], marks: K9.VOICE.map((e) => { const inn = e[0] > f0 && e[0] < f1; return [e[0], inn ? C.c : C.d, inn ? 1 : 1 - 0.7 * u, 0.2]; }).concat([[6000, C.d, i ? 1 - u : 1, 0.3], [46.875, C.d, i ? 1 - u : 1, 0.3]]) }); a94win(Q, f0, Math.min(7000, f1), y + 92, y + 330, u, ok ? C.c : C.d);
    ctx.save(); ctx.translate(x0 + 198, y + 48); const z = spring(lin(t, c[i] + 0.5, 0.35)); ctx.scale(z, z); dot(0, 0, 32, ok ? C.c : C.d); if (ok) checkMark(0, 2, 2.1, '#06281c'); else crossMark(0, 0, 1.9, '#3a0d16'); ctx.restore(); say(v, x0 + 198, y + 392, fitText(v, 350, 60), col, 'center', { shadow: 18 }); a94fit(n, x0 + 198, y + 466, 360, 42, C.text, 'center', { shadow: 0 }); }, 40, 0.45); });
}

/* ------------------------------------------------------------------ d1, d2 · a resistor and a capacitor */
const a94wire = (pts) => { [['#1b2440', 13], ['#c98a5a', 8], ['#f3c79b', 2.5]].forEach(([c, w]) => { ctx.save(); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineJoin = ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); ctx.restore(); }); };
function a94res(x, y, w) {                         // a resistor of 1,600 ohms lying on the wire: brown, blue, red, gold; (x, y) its middle
  const h = w * 0.30; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.85)'; ctx.shadowBlur = 24 * K; ctx.shadowOffsetY = 8 * K; const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, '#fff1d6'); g.addColorStop(0.4, '#e6c795'); g.addColorStop(1, '#8c6c3e'); ctx.fillStyle = g; rrect(x - w / 2, y - h / 2, w, h, h * 0.42); ctx.fill(); ctx.restore(); ctx.save(); rrect(x - w / 2, y - h / 2, w, h, h * 0.42); ctx.clip(); [['#6b3a17', -0.28], ['#2b55b8', -0.12], ['#c42a2a', 0.04], ['#cfa03a', 0.28]].forEach(([c, f]) => { ctx.fillStyle = c; ctx.fillRect(x + f * w - w * 0.035, y - h / 2, w * 0.07, h); }); const q = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); q.addColorStop(0, 'rgba(255,255,255,.42)'); q.addColorStop(0.35, 'rgba(255,255,255,0)'); q.addColorStop(1, 'rgba(20,8,0,.42)'); ctx.fillStyle = q; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.restore();
}
function a94cap(x, y, w, gap, q, n, r) {           // two plates, one above the other; q -1..1 how full; q > 0: the plus charge on the upper plate
  const th = 18; if (Math.abs(q) > 0.02) { const g = ctx.createLinearGradient(0, y - gap / 2, 0, y + gap / 2); g.addColorStop(0, rgba(q > 0 ? C.b : C.a, 0.42 * Math.abs(q))); g.addColorStop(1, rgba(q > 0 ? C.a : C.b, 0.42 * Math.abs(q))); ctx.fillStyle = g; ctx.fillRect(x - w / 2, y - gap / 2, w, gap); }
  [-1, 1].forEach((s) => { const yy = y + s * (gap / 2 + th / 2); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.85)'; ctx.shadowBlur = 18 * K; const g = ctx.createLinearGradient(0, yy - th / 2, 0, yy + th / 2); g.addColorStop(0, '#f4f7fd'); g.addColorStop(1, '#6b7894'); ctx.fillStyle = g; rrect(x - w / 2 - 6, yy - th / 2, w + 12, th, 5); ctx.fill(); ctx.restore(); });
  const m = Math.abs(q) * n; for (let i = 0; i < n; i++) { const a = clamp(m - i); if (a <= 0.02) continue; const j = (i % 2 ? 1 : -1) * Math.ceil(i / 2) + (n % 2 ? 0 : -0.5), xx = x + j * (w / n); grp(a, () => { charge9(xx, y - gap / 2 + r + 1, r, q > 0 ? 1 : -1); charge9(xx, y + gap / 2 - r - 1, r, q > 0 ? -1 : 1); }); }
}
const a94ct = () => a94btw('d1', 1, 0.50), a94tau = 0.85;
const a94cdx = (t) => 190 * (1 - io(t, a94ct() - 1.15, 0.85));
function a94circ(t) {
  skyBack(t, { key: 4 }); ctx.save(); ctx.translate(a94cdx(t), 0); const yt = 190, yb = 540, xb = 130, xr = 420, xc = 740, tc = a94ct(), k = Math.max(0, t - tc), q = 1 - Math.exp(-k / a94tau), p1 = lin(t, cue('d1', 0) - 0.25, 0.5), p2 = lin(t, cue('d1', 1) - 0.25, 0.5), sw = io(t, tc - 0.3, 0.3), g0 = 74; a94wire([[xb, 300], [xb, yt], [210, yt]]); a94wire([[272, yt], [xc, yt], [xc, 365 - g0 / 2 - 10]]); a94wire([[xc, 365 + g0 / 2 + 10], [xc, yb], [xb, yb], [xb, 440]]);
  ctx.save(); ctx.translate(210, yt); ctx.rotate(-0.62 * (1 - sw)); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 12 * K; line(0, 0, 64, 0, '#eef2fa', 9); ctx.restore(); [210, 272].forEach((x) => dot(x, yt, 9, '#eef2fa'));      // the switch
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.85)'; ctx.shadowBlur = 24 * K; const g = ctx.createLinearGradient(xb - 40, 0, xb + 40, 0); g.addColorStop(0, '#1a2340'); g.addColorStop(0.35, '#4d5f8e'); g.addColorStop(1, '#10172c'); ctx.fillStyle = '#d5dcea'; rrect(xb - 15, 294, 30, 18, 5); ctx.fill(); ctx.fillStyle = g; rrect(xb - 40, 308, 80, 134, 12); ctx.fill(); ctx.restore(); ctx.save(); rrect(xb - 40, 308, 80, 134, 12); ctx.clip(); const g1 = ctx.createLinearGradient(xb - 40, 0, xb + 40, 0); g1.addColorStop(0, '#a4591f'); g1.addColorStop(0.35, '#ffb877'); g1.addColorStop(1, '#7c3f12'); ctx.fillStyle = g1; ctx.fillRect(xb - 40, 308, 80, 44); ctx.restore(); line(xb - 12, 330, xb + 12, 330, '#2a1202', 6); line(xb, 318, xb, 342, '#2a1202', 6); line(xb - 12, 412, xb + 12, 412, '#eef2fa', 6);
  const sh = 620 * a94tau * q; if (k > 0) { const path = (pts, s0) => { let L = 0; const seg = pts.slice(1).map((p, i) => { const a = pts[i], l = Math.hypot(p[0] - a[0], p[1] - a[1]); L += l; return [a, p, l]; }); for (let i = 0; i < Math.floor(L / 58); i++) { let d = (((i * 58 + s0) % L) + L) % L; for (const [a, p, l] of seg) { if (d <= l) { electron9(a[0] + (p[0] - a[0]) * d / l, a[1] + (p[1] - a[1]) * d / l, 9); break; } d -= l; } } }; grp(lin(k, 0, 0.2), () => { path([[xc, 300], [xc, yt], [xb, yt], [xb, 290]], sh); path([[xb, 446], [xb, yb], [xc, yb], [xc, 430]], sh); }); }      // electrons leave the upper plate through the resistor and gather on the lower one; the flow dies away as the plates fill
  if (p1 > 0) { const s = spring(p1); ctx.save(); ctx.globalAlpha *= clamp(p1 * 2); ctx.translate(xr + 40, yt); ctx.scale(s, s); a94res(0, 0, 230); ctx.restore(); } if (p2 > 0) { const s = spring(p2); ctx.save(); ctx.globalAlpha *= clamp(p2 * 2); ctx.translate(xc, 365); ctx.scale(s, s); a94cap(0, 0, 190, g0, k > 0 ? q : 0, 8, 11); ctx.restore(); } if (p1 < 0.4) grp(1 - lin(p1, 0, 0.4), () => { dot(xr + 40, yt, 56, 'rgba(8,14,32,.92)'); qm(xr + 40, yt, 84, C.star, lin(t, S('d1') + 0.35, 0.4)); }); if (p2 < 0.4) grp(1 - lin(p2, 0, 0.4), () => qm(xc, 365, 84, C.star, lin(t, S('d1') + 0.6, 0.4))); ctx.restore(); return { q: q, k: k, tc: tc, dx: a94cdx(t) };
}
function a94circTop(t, st) {
  rise(t, cue('d1', 0) - 0.2, () => { a94fit('resistor', 460 + st.dx, 108, 400, 56, C.b); }); rise(t, cue('d1', 1) - 0.2, () => a94fit('capacitor', 610 + st.dx, 366, 330, 56, C.a, 'right')); rise(t, st.tc - 0.35, () => { const P = scope9(890, 230, 340, 250, { t0: 0, t1: 3.3, v0: -0.08, v1: 1.16, nx: 6, ny: 5, zero: 0 }); line(P.X(0) + 6, P.Y(1), P.X(3.3) - 6, P.Y(1), C.b, 4, [10, 9]); if (st.k > 0.02) { P.fn((u) => 1 - Math.exp(-u / a94tau), C.a, 8, { x1: Math.min(3.3, st.k), glow: 16 }); P.clip(() => dot(P.X(Math.min(3.3, st.k)), P.Y(st.q), 11, C.star)); } a94fit('voltage on the capacitor', 1060, 520, 350, 36, C.a); }, 26, 0.4);
}
const a94RW = [[60, 'slow', 100, 3.0, 'd2', 0], [326, 'fast', 10000, 0.36, 'd2', 1]];
function a94rates(t) {
  skyBack(t, { key: 4 }); const w = 4.6; a94RW.forEach(([y, n, f, Tp, id, k], i) => { const on = i ? lin(t, cue(id, k) - 0.3, 0.35) : 1; if (on < 1) grp(0.35 * (1 - on), () => scope9(50, y, 770, 232, { nx: 12, ny: 4 })); if (on <= 0) return; grp(on, () => { const a = K9.rc(f), ph = Math.atan(f / K9.FC), P = scope9(50, y, 770, 232, { t0: t - w, t1: t, v: 1.2, nx: 12, ny: 4 }), hot = i ? lin(t, cue('d2', 2) - 0.25, 0.3) : 0; if (hot > 0) P.band(-a * 1.4, a * 1.4, C.star, 0.30 * hot); P.fn((u) => Math.sin(a94PI2 * u / Tp), C.b, 4.5, { n: 900, glow: 4, a: 0.9 }); P.fn((u) => a * Math.sin(a94PI2 * u / Tp - ph), C.a, i ? 6 : 7, { n: 900, glow: 14, dash: i ? null : [20, 9] }); const v = a * Math.sin(a94PI2 * t / Tp - ph); dot(P.X(t), P.Y(v), 11, C.a); a94wire([[P.X(t) + 14, P.Y(0) - 74], [962, P.Y(0) - 74], [962, P.Y(0) - 46]]); a94wire([[962, P.Y(0) + 46], [962, P.Y(0) + 74], [P.X(t) + 14, P.Y(0) + 74]]); a94cap(962, P.Y(0), 170, 62, v, 8, 10); }); });
}
function a94ratesTop(t) {
  a94RW.forEach(([y, n, , , id, k], i) => rise(t, cue(id, k) - (i ? 0.2 : 0.05), () => a94fit(n, 1158, y + 116, 180, 60, C.text))); rise(t, S('d2') + 0.25, () => { a94fit('in', 330, 30, 200, 36, C.b); a94fit('out', 540, 30, 200, 36, C.a); }); rise(t, S('d2') + 0.3, () => note9('not to scale', 1158, 580)); const c = cue('d2', 3) - 0.25; if (t > c) rise(t, c, () => pill9('low-pass', 435, 309, C.c, { size: 74, max: 640, fill: 'rgba(7,14,28,.94)' }), 0, 0.35);
}

/* ------------------------------------------------------------------ d3 · the cutoff frequency */
/* tokens {s, col, a, it: 1 = a symbol} and one fraction {n: [..], d: [..], a}, always left to right, centred on (x, y) */
function a94form(x, y, z, P) {
  const fo = (k) => (k.it ? a94it(z) : F.SN(Math.round(z * 0.8))), tw = (k) => measure(k.s, fo(k)), gp = z * 0.2, row = (A) => A.reduce((s, k) => s + tw(k), 0) + gp * (A.length - 1), W1 = P.map((k) => (k.n ? Math.max(row(k.n), row(k.d)) + z * 0.36 : tw(k))), L = W1.reduce((a, b) => a + b, 0) + gp * (P.length - 1), put = (A, cx, cy) => { let q = cx - row(A) / 2; A.forEach((k) => { const a = k.a === undefined ? 1 : k.a; if (a > 0) grp(a, () => { ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.85)'; ctx.shadowBlur = 16 * K; text(k.s, q, cy + 20 * (1 - eo3(clamp(a))), k.col || C.text, fo(k), 'left'); ctx.restore(); }); q += tw(k) + gp; }); };
  let q = x - L / 2; P.forEach((k, i) => { const w = W1[i]; if (k.n) { grp(k.a === undefined ? 1 : k.a, () => line(q + 4, y, q + w - 4, y, C.text, Math.max(4, z * 0.055))); put(k.n, q + w / 2, y - z * 0.6); put(k.d, q + w / 2, y + z * 0.64); } else put([k], q + w / 2, y); q += w + gp; }); return L;
}
function a94cut(t) {
  skyBack(t, { key: 4 }); const c = cue('d3', 1) - 0.9, u = io(t, c, 0.8), d10 = io(t, cue('d3', 4) - 0.35, 1.0), f = 1000 * Math.pow(10, d10) * Math.pow(0.05, 1 - eio3(lin(t, c + 0.35, 0.8))); if (u > 0) { ctx.save(); ctx.globalAlpha *= u; ctx.translate(0, 60 * (1 - u)); const G = plot9({ x0: 110, y0: 232, x1: 1210, y1: 546, xmin: 20, xmax: 20000, ymin: 0, ymax: 1.04, xlog: 1 }); G.frame([]); G.curve((v) => 1 / Math.sqrt(1 + (v / 1000) * (v / 1000)), C.c, 8, { fill: 0.28 }); [[100], [1000], [10000]].forEach(([v]) => G.tick(v, v === 10000 ? a94hz(v) : comma9(v), C.text)); ctx.restore(); return { u: u, G: G, f: f }; } return { u: 0 };
}
function a94cutTop(t, st) {
  const w = [0.24, 0.40, 0.50, 0.62, 0.78].map((f) => a94btw('d3', 0, f) - 0.15), a = (i) => lin(t, w[i], 0.25), u = eio3(st.u || 0), z = mixN(124, 72, u), y = mixN(330, 122, u); grp(1, () => { a94form(mixN(640, 640, u), y, z, [{ s: 'f', it: 1, col: C.star, a: lin(t, S('d3') + 0.05, 0.3) }, { s: '=', a: a(0) }, { a: a(0), n: [{ s: '1', a: a(0) }], d: [{ s: '2', a: a(1) }, { s: 'π', it: 1, a: a(1) }, { s: '·', a: a(3) }, { s: 'R', it: 1, col: C.b, a: a(3) }, { s: '·', a: a(4) }, { s: 'C', it: 1, col: C.a, a: a(4) }] }]); }); grp(1 - lin(t, cue('d3', 1) - 1.0, 0.35), () => rise(t, cue('d3', 0) - 0.15, () => { const q = T('cutoff frequency'); head(q, 640, 120, fit(q, 1000, 120), C.star); }));
  if (st.u > 0.9) { const G = st.G, g = 1 / Math.sqrt(1 + (st.f / 1000) ** 2), x = G.X(st.f), yy = G.Y(g), P = scope9(136, 330, 330, 190, { t0: 0, t1: 2.5, v: 1.15, nx: 5, ny: 4, a: 0.95 }), c = [2, 3, 4].map((i) => cue('d3', i) - 0.2), ph = Math.atan(st.f / 1000); P.fn((v) => Math.sin(a94PI2 * v), C.b, 5, { a: 0.95, glow: 4 }); P.fn((v) => g * Math.sin(a94PI2 * v - ph), C.a, 8, { glow: 12 }); line(x, 546, x, yy, rgba(C.star, 0.85), 4, [9, 9]); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 24 * K; dot(x, yy, 15, C.star); ctx.restore(); grp(a94out(t, c[2] + 0.1), () => { rise(t, c[0], () => { say('71%', G.X(1000) + (HE ? 512 : 44), 272, 92, C.star, HE ? 'right' : 'left', { shadow: 30 }); a94fit('of the amplitude', G.X(1000) + (HE ? 300 : 256), 274, 256, 40, C.text, HE ? 'right' : 'left'); }); rise(t, c[1], () => a94fit('half the power', G.X(1000) + (HE ? 512 : 90), 352, 400, 56, C.star, HE ? 'right' : 'left')); }); rise(t, a94btw('d3', 4, 0.62), () => say('10%', G.X(10000), 420, 110, C.star, 'center', { shadow: 34 })); }
}

/* ------------------------------------------------------------------ d4 · an inductor and a capacitor: a narrow band, and a radio */
function a94coil(x, y, w, h) {                     // a coil of copper wire, its axis along x
  const n = 9, st = w / n; a94wire([[x - w / 2 - 50, y], [x - w / 2, y]]); a94wire([[x + w / 2, y], [777, y]]); for (let pass = 0; pass < 2; pass++) for (let i = 0; i < n; i++) { const cx = x - w / 2 + st * (i + 0.5); ctx.save(); ctx.lineWidth = 11; ctx.lineCap = 'round'; const g = ctx.createLinearGradient(0, y - h / 2, 0, y + h / 2); g.addColorStop(0, '#ffd2a3'); g.addColorStop(0.5, '#c8733c'); g.addColorStop(1, '#6c3216'); ctx.strokeStyle = pass ? g : '#5a2a12'; ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 6 * K; ctx.beginPath(); ctx.ellipse(cx, y, st * 0.62, h / 2, 0.10, pass ? Math.PI * 0.5 : -Math.PI * 0.5, pass ? Math.PI * 1.5 : Math.PI * 0.5); ctx.stroke(); ctx.restore(); }
}
const a94ST = [[0.12, 0.62], [0.30, 0.86], [0.47, 0.55], [0.66, 0.95], [0.86, 0.7]];
function a94tune(t) {
  skyBack(t, { key: 7 }); const r = cue('d4', 2) - 0.45, n = cue('d4', 1) - 0.35, q = lin(t, r, 0.4), x0 = 90, w = 900, y0 = 262, y1 = 520, f0 = 0.30 + 0.36 * io(t, r + 0.35, 1.3) + 0.13 * Math.sin(Math.PI * io(t, n + 0.1, r - n + 0.2)), Xf = (u) => x0 + 30 + (w - 60) * u, H1 = (u) => 1 / Math.sqrt(1 + Math.pow(26 * (0.55 + u) / 1 * ((0.55 + u) / (0.55 + f0) - (0.55 + f0) / (0.55 + u)), 2));
  if (q > 0) grp(q, () => { ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.9)'; ctx.shadowBlur = 40 * K; const g = ctx.createLinearGradient(0, 216, 0, 596); g.addColorStop(0, '#8a5230'); g.addColorStop(0.5, '#5f341b'); g.addColorStop(1, '#341a0c'); ctx.fillStyle = g; rrect(48, 218, 1184, 378, 40); ctx.fill(); ctx.restore(); ctx.save(); rrect(52, 222, 1176, 370, 38); ctx.strokeStyle = 'rgba(255,214,170,.45)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); });
  ctx.save(); rrect(x0, y0 - 14, w, 312, 20); ctx.fillStyle = q > 0 ? 'rgba(8,16,34,.96)' : 'rgba(8,16,34,.7)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,215,255,.4)'; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); for (let i = 0; i <= 40; i++) line(Xf(i / 40), y1 + 14, Xf(i / 40), y1 + (i % 5 ? 24 : 34), 'rgba(230,238,255,.6)', i % 5 ? 2 : 3.5);
  const on = lin(t, n, 0.4); a94ST.forEach(([u, a]) => { const g = on * H1(u); a94bar(Xf(u), y1, y1 - 210 * a * mixN(1, 0.16 + 0.84 * H1(u), on), 26, g > 0.6 ? C.star : GREY9, g > 0.6 ? g : 0); }); line(x0 + 20, y1, x0 + w - 20, y1, 'rgba(190,215,255,.6)', 3.5); if (on > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0 - 14, w, 300); ctx.clip(); poly9(Array.from({ length: 481 }, (_, i) => [Xf(i / 480), y1 - 226 * H1(i / 480)]), C.c, 7, { a: on, glow: 16, p: 1 }); ctx.restore(); line(Xf(f0), y1 + 6, Xf(f0), y1 + 40, C.d, 7); }
  if (q > 0) grp(q, () => { const cx = 1110, cy = 404, rr = 84; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.9)'; ctx.shadowBlur = 26 * K; let g = ctx.createLinearGradient(cx - rr, cy - rr, cx + rr, cy + rr); g.addColorStop(0, '#fbe6c0'); g.addColorStop(0.5, '#b98a4c'); g.addColorStop(1, '#5a3a18'); dot(cx, cy, rr, g); ctx.restore(); g = ctx.createRadialGradient(cx - 24, cy - 30, 6, cx, cy, rr * 0.86); g.addColorStop(0, '#4d5a78'); g.addColorStop(1, '#141b2e'); dot(cx, cy, rr * 0.84, g); const a = -2.2 + 4.4 * f0; for (let i = 0; i < 24; i++) { const b = a + i * a94PI2 / 24; line(cx + rr * 0.86 * Math.sin(b), cy - rr * 0.86 * Math.cos(b), cx + rr * 0.97 * Math.sin(b), cy - rr * 0.97 * Math.cos(b), 'rgba(60,34,10,.8)', 4); } line(cx + 26 * Math.sin(a), cy - 26 * Math.cos(a), cx + 62 * Math.sin(a), cy - 62 * Math.cos(a), C.star, 9); });
  const c = S('d4') - 0.02; rise(t, c, () => a94coil(456, 104, 220, 104)); rise(t, c + 0.7, () => { a94wire([[838, 104], [940, 104]]); ctx.save(); ctx.translate(806, 104); ctx.rotate(-Math.PI / 2); a94cap(0, 0, 118, 40, Math.sin(t * 5), 5, 8); ctx.restore(); }); return { f0: f0 };
}
function a94tuneTop(t) { rise(t, cue('d4', 0) - 0.15, () => a94fit('inductor', 166, 104, 232, 48, C.b)); rise(t, a94btw('d4', 0, 0.45), () => a94fit('capacitor', 1090, 104, 260, 48, C.a)); }

/* ------------------------------------------------------------------ d5 · the filter in a computer: to the spectrum, zeros, back to time */
function a94comp(t) {
  skyBack(t, { key: 2 }); const c = [0, 1, 2, 3].map((i) => cue('d5', i) - 0.25), a = S('d5') - 0.05, r = K9.recording(), y = a94bp(300, 3400); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.95)'; ctx.shadowBlur = 50 * K; ctx.shadowOffsetY = 16 * K; let g = ctx.createLinearGradient(0, 20, 0, 560); g.addColorStop(0, '#5c6883'); g.addColorStop(1, '#232c42'); ctx.fillStyle = g; rrect(150, 18, 980, 538, 26); ctx.fill(); ctx.restore(); g = ctx.createLinearGradient(0, 554, 0, 596); g.addColorStop(0, '#dfe6f3'); g.addColorStop(0.3, '#9aa7c0'); g.addColorStop(1, '#39445e'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(130, 554); ctx.lineTo(1150, 554); ctx.lineTo(1220, 586); ctx.quadraticCurveTo(1222, 598, 1206, 598); ctx.lineTo(74, 598); ctx.quadraticCurveTo(58, 598, 60, 586); ctx.closePath(); ctx.fill(); rrect(560, 554, 160, 11, 5); ctx.fillStyle = '#5d6a86'; ctx.fill(); rrect(168, 36, 944, 502, 12); ctx.fillStyle = '#070e1e'; ctx.fill();
  const N = 66, u = eio3(lin(t, c[3] + 0.35, 0.8)), P = scope9(330, 60, 620, 184, { t0: 0, t1: N - 1, v: 2.0, nx: 10, ny: 4, r: 10 }), v = Array.from({ length: N }, (_, i) => mixN(r.x[i], y[i], u)), p = lin(t, a, 1.6), idx = Array.from({ length: N }, (_, i) => i); P.arr(v, mix('#c6cedb', C.c, u), 4, { a: 0.9, p: p }); P.clip(() => idx.forEach((i) => { if (i < p * N) dot(P.X(i), P.Y(v[i]), 5.5, u > 0.5 ? C.c : C.star); }));
  const bt = 1 - lin(t, c[1] - 0.15, 0.3); if (bt > 0) grp(bt, () => { for (let j = 0; j < 4; j++) { const u4 = lin(t, a + 0.5 + j * 0.45, 0.6); if (u4 > 0) bits9([0, 1].flatMap((i) => K9.bin(K9.quant(r.x[2 * j + i] / 2, 8).k, 8)), 640, 312 + j * 58, 34, { mid: 1, col: C.star, p: u4 }); } });
  const f = eo3(lin(t, c[1], 0.7)), z = lin(t, c[2], 0.8); if (f > 0) { const Q = a94spec(330, 292, 620, 212, r, { fmax: 8000, lo: -50, hi: 0, p: f, segs: [[0, 300, GREY9, 1 - z], [300, 3400, mix(GREY9, '#e6ebf4', z), 1], [3400, 8000, GREY9, 1 - z]], marks: K9.VOICE.map((e) => [e[0], C.c, 1, 0.3]).concat([[6000, C.d, 1 - z, 0.3], [46.875, C.d, 1 - z, 0.3]]) }); if (z > 0) { a94win(Q, 300, 3400, 286, 504, z); for (let i = 0; i < 9; i++) { const xx = Q.X(3400) + 26 + i * 40, q = spring(lin(t, c[2] + 0.05 + i * 0.06, 0.3)); if (q > 0) { ctx.save(); ctx.translate(xx, 478); ctx.scale(q, q); say('0', 0, 0, 44, C.d, 'center', { shadow: 14 }); ctx.restore(); } } const q0 = spring(lin(t, c[2], 0.3)); ctx.save(); ctx.translate(316, 478); ctx.scale(q0, q0); say('0', 0, 0, 44, C.d, 'center', { shadow: 14 }); ctx.restore(); } }
  glowArrow(1032, 110, 1032, 334, C.star, 9, u01(t, c[1] - 0.15, 0.6)); glowArrow(246, 440, 246, 196, C.c, 9, u01(t, c[3], 0.6)); return {};
}
function a94compTop(t) { const c = [0, 1, 2, 3].map((i) => cue('d5', i) - 0.2); rise(t, c[1], () => { say('FFT', 1032, 380, 52, C.star); a94fit('spectrum', 1030, 436, 136, 34, C.text); }); rise(t, c[3], () => { const L = fitLines(T('back to time'), F.SN(38), 140); L.forEach((l, i) => say(l, 246, 150 - (L.length - 1 - i) * 46, fitText(l, 134, 38), C.c)); }); }

/* ------------------------------------------------------------------ e1 to e3 · three things to take away */
const a94I = [
  (t, x, y, w, h, a) => {                          // a square wave as a sum, and its corners
    const k = cue('e1', 0) - 0.3, s = cue('e1', 1) - 0.4, c = cue('e1', 2) - 0.3, L = w - 48, x0 = x - L / 2, n = lin(t, s, 1.5), A = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19].map((q, i) => [q, clamp(1 + n * 9.5 - i) / q]), P = scope9(x0, y + 78, L, 170, { t0: 0, t1: 2, v: 1.25, nx: 6, ny: 4, r: 12 }), hi = lin(t, c, 0.4); P.fn((u) => a94sum(A, u), C.a, 6, { n: 700, p: lin(t, k, 0.6) }); [[0.5, 1], [0.5, -1], [1, -1], [1, 1], [1.5, 1], [1.5, -1]].forEach(([u, g]) => { if (hi > 0 && a > 0.6) circle(P.X(u), P.Y(g * Math.PI / 4), 34 - 14 * hi, rgba(C.star, hi * lin(a, 0.6, 0.4)), 4.5); }); A.forEach(([q, v], i) => a94bar(x0 + L * (i + 0.6) / 10.2, y + 372, y + 372 - 88 * v, L / 22, hi > 0.5 && i > 3 ? C.star : C.c, i > 3 ? hi : 0)); line(x0, y + 372, x0 + L, y + 372, 'rgba(190,215,255,.6)', 3);
    if (a > 0.6) grp(lin(a, 0.6, 0.4), () => { rise(t, s, () => a94fit('a sum of sines', x, y + 414, L, 42, C.c)); rise(t, c, () => { a94fit('sharp corners:', x, y + 456, L, 32, C.text); a94fit('high frequencies', x, y + 490, L, 32, C.star); }); });
  },
  (t, x, y, w, h, a) => {                          // the tone in time and in the spectrum
    const k = cue('e2', 0) - 0.15, l = cue('e2', 1) - 0.3, f = cue('e2', 2) - 0.3, b = cue('e2', 3) - 0.3, L = w - 48, x0 = x - L / 2, s = K9.tone({ t: t, rate: 0.7 }), P = scope9(x0, y + 78, L, 118, { t0: 0, t1: 0.012, v: 1.95, nx: 6, ny: 4, r: 12 }), nn = lin(t, f, 0.5), pl = lin(t, l, 0.4), sp = lin(t, k + 0.6, 0.5); P.xy(Array.from({ length: 97 }, (_, i) => i / 8000), Array.from({ length: 97 }, (_, i) => mixN(4 * s.clean[i], s.x[i], nn)), mix(C.a, '#c6cedb', nn), 4.5, { p: lin(t, k + 0.2, 0.7) });
    if (sp > 0) grp(sp, () => a94spec(x0, y + 222, L, 166, s, { fmax: 3000, lo: -52, hi: -8, segs: [[0, 3000, GREY9, nn]], floor: nn, marks: [[1000, C.star, pl, a94pulse(t, b, 1.0)]] })); if (a > 0.6) grp(lin(a, 0.6, 0.4), () => { rise(t, l, () => a94fit('one line', x, y + 426, L, 46, C.star)); rise(t, f, () => a94fit('a flat floor', x, y + 469, L, 40, '#e6ebf4')); });
  },
  (t, x, y, w, h, a) => {                          // the recording and the band
    const k = cue('e3', 0) + 0.05, o = cue('e3', 1) - 0.3, n = cue('e3', 2) - 0.3, d = cue('e3', 3) - 0.3, L = w - 48, x0 = x - L / 2, u = eio3(lin(t, o, 0.7)), s = K9.recording(), Q = a94spec(x0, y + 96, L, 250, s, { fmax: 7000, lo: -50, hi: 0, p: eo3(lin(t, k, 0.5)), segs: [[0, 300, GREY9, 1 - u], [300, 3400, mix(GREY9, '#ffffff', lin(t, n, 0.4)), 1], [3400, 7000, GREY9, 1 - u]], marks: K9.VOICE.map((e) => [e[0], C.c, 1, 0.2]).concat([[6000, C.d, 1 - u, 0.3], [46.875, C.d, 1 - u, 0.3]]) }); a94win(Q, 300, 3400, y + 90, y + 346, lin(t, k + 0.7, 0.4)); brace9(Q.X(300), y + 370, Q.X(3400), y + 370, u01(t, d, 0.5), C.star, { w: 6, tick: 10 });
    if (a > 0.6) grp(lin(a, 0.6, 0.4), () => { rise(t, o, () => a94fit('outside: gone', x + L * 0.25, y + 414, L * 0.48, 34, C.d)); rise(t, n, () => a94fit('inside: stays', x - L * 0.25, y + 414, L * 0.48, 34, '#ffffff')); rise(t, d, () => a94fit('as wide as the signal', x, y + 472, L, 46, C.star)); });
  }];
function a94takeTop(t) {
  say(T('THREE THINGS TO TAKE AWAY'), 640, 46, 30, C.star, 'center', { ls: HE ? '0' : '0.12em' }); const k = [cue('e1', 0) - 0.3, cue('e2', 0) - 0.15, cue('e3', 0) - 0.15], y = 82, h = 512, act = k.map((q, i) => (i === 0 ? 1 : io(t, q, 0.6)) * (i < 2 ? 1 - io(t, k[i + 1], 0.6) : 1)); let x = 30;
  act.forEach((a, i) => { const w = 268 + 372 * a, x0 = RX(x, w), on = lin(t, k[i], 0.4); x += w + 22; clipCard(x0, y, w, h, () => { if (on > 0) grp(on, () => a94I[i](t, x0 + w / 2, y, w, h, a)); }, { a: 0.72, edge: a > 0.5 ? 'rgba(244,199,103,.85)' : undefined, lw: 1.5 + 1.5 * a }); badge(i + 1, HE ? x0 + w - 44 : x0 + 44, y + 42, 26, C.star, on > 0.3); });
}

/* ------------------------------------------------------------------ e4 · a GPS signal lies under the noise, in the same frequencies; the receiver knows what it looks like */
function a94gps(t) {
  dusk9(t, { hy: 700, key: 5 }); shade(0.45, 'all'); const c = cue('e4', 1) - 0.25, u = lin(t, c, 0.5), s = K9.signal({ tones: [], noise: 0.5, seed: 9, n: 1024, fs: 8000, t: t, rate: 0.8 }), f0 = 1000, f1 = 3000, Q = a94spec(70, 240, 1140, 316, s, { fmax: 4000, lo: -64, hi: -14, p: eo3(lin(t, S('e4') - 0.1, 0.7)), segs: [[0, f0, GREY9, 1 - 0.85 * u], [f0, f1, GREY9, 1], [f1, 4000, GREY9, 1 - 0.85 * u]] }), top = K9.dbA(s.floor) - 18.5, p = eo3(lin(t, cue('e4', 0) - 0.1, 0.7)), Yh = (f) => Math.min(556, Q.Y(top + 10 * Math.log10(Math.max(1e-5, K9.sinc2((f - 2000) / 1000)))));
  if (p > 0) { const pts = Array.from({ length: 401 }, (_, i) => { const f = 10 * i; return [Q.X(f), 556 - (556 - Yh(f)) * p]; }); ctx.save(); ctx.fillStyle = rgba(C.a, 0.72); ctx.beginPath(); ctx.moveTo(70, 556); pts.forEach((q) => ctx.lineTo(q[0], q[1])); ctx.lineTo(1210, 556); ctx.closePath(); ctx.fill(); ctx.restore(); poly9(pts, '#c9ecff', 5, { glow: 16 }); } a94win(Q, f0, f1, 226, 556, u); navsat9({ cam: [3.4, -1.2, 11], fov: 40, scale: 0.42, dx: X(158) - 640, dy: 110 - 360, rot: [0, 0, SX(0.45)] }); return { Q: Q, yh: Yh(2000), yf: Q.Y(K9.dbA(s.floor)), u: u };
}
function a94gpsTop(t, st) {
  const c = cue('e4', 0) - 0.15, w = a94btw('e4', 0, 0.30), z = a94btw('e4', 0, 0.80), k = cue('e4', 1) - 0.2; rise(t, c, () => a94fit('the GPS signal', 640, 528, 380, 40, '#06203f', 'center', { shadow: 0 })); rise(t, c + 0.2, () => a94fit('noise', X(1150), 200, 200, 44, '#e6ebf4')); grp(a94out(t, k), () => { rise(t, w, () => a94fit('60 to 80 times weaker', X(336), 96, 800, 66, C.star, AL('left'), { shadow: 34 })); }); if (t > w) brace9(640, st.yf, 640, st.yh, u01(t, w, 0.5), C.star, { w: 7 }); grp(a94out(t, k), () => rise(t, z, () => { a94fit('the same frequencies', X(336), 168, 620, 44, C.text, AL('left')); }));
  rise(t, k, () => { a94fit('filter', X(446), 126, 420, 92, C.c, AL('left'), { shadow: 34 }); }); const q = spring(lin(t, a94btw('e4', 1, 0.16), 0.35)); if (q > 0) { ctx.save(); ctx.translate(X(384), 126); ctx.scale(q, q); dot(0, 0, 42, C.d); crossMark(0, 0, 2.6, '#3a0d16'); ctx.restore(); }
}
function a94know(t) {
  dusk9(t, { hy: 700, key: 5 }); shade(0.35, 'all'); const a = a94btw('e4', 1, 0.42), c = cue('e4', 2), d = K9.slide(1.3, 'A'), x0 = RX(290, 940), P = scope9(x0, 396, 940, 180, { t0: 0, t1: 128, v: 3.6, nx: 16, ny: 4 }), sh = mixN(4, 57, io(t, c + 0.3, 3.2)), w = P.X(31) - P.X(0); P.steps(d.x, 0, '#c6cedb', 4, { glow: 4 }); const u = u01(t, a + 0.35, 0.7), px = X(150), tx = mixN(px - w / 2, P.X(sh), u); phone9(px, 356, 420, { t: t, ang: SX(-0.03) }); grp(clamp(u * 1.6), () => { const y = 236; glass(tx, y, w, 128, { a: 0.92, edge: C.e, lw: 4, r: 14 }); const Q = scope9(tx, y, w, 128, { t0: 0, t1: 31, v: 1.6, bare: 1, r: 14 }); Q.steps(d.p, 0, C.e, 7, { glow: 14 }); ctx.fillStyle = rgba(C.e, 0.14); ctx.fillRect(P.X(sh), 396, w, 180); }); return { x: tx + w / 2 };
}
function a94knowTop(t) { const c = cue('e4', 2) - 0.75, n = cue('e4', 3) - 0.3; grp(a94out(t, n + 0.05, 0.25), () => rise(t, c, () => a94fit('what the signal looks like', X(290), 130, 930, 72, C.e, AL('left'), { shadow: 34 }))); rise(t, n, () => { say(T('Next topic'), X(760), 48, 38, C.ink2); const q = T('Cross-correlation'); head(q, X(760), 138, fit(q, 900, 144), C.star); }); }

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); FX9.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), b = (id) => S(id) - 0.05;
    const one = cue('a2', 2) - 0.45, tu = a94btw('a5', 0, 0.30) - 0.1, th = cue('c1', 1) - 0.65, fi = a94btw('c6', 2, 0.55) - 0.35, kn = a94btw('e4', 1, 0.42), T1 = S('T1') + 0.2, T2 = S('T2') + 0.15, T3 = S('T3') + 0.2, T4 = S('T4') + 0.2;
    scene(t, 0, S('a1') - 0.1, a94title, a94titleTop, { first: 1 });
    scene(t, S('a1') - 0.1, b('a2'), a94chord, a94chordTop);
    scene(t, b('a2'), one, a94four, a94fourTop, { d: 0.5 });
    scene(t, one, b('a3'), keep(a94one), use(a94oneTop), { d: 0.4 });
    scene(t, b('a3'), tu, keep(a94sq), use(a94sqTop), { d: 0.5 });
    scene(t, tu, T1, keep(a94turn), use(a94turnTop), { d: 0.5 });
    scene(t, T1, b('b2'), keep(a94two), use(a94twoTop));
    scene(t, b('b2'), b('b3'), keep(a94lost), use(a94lostTop), { d: 0.5 });
    scene(t, b('b3'), b('b4'), keep(a94line), use(a94lineTop), { d: 0.5 });
    scene(t, b('b4'), T2, keep(a94white), use(a94whiteTop), { d: 0.5 });
    scene(t, T2, th, a94filt, a94filtTop);
    scene(t, th, b('c2'), a94three, a94threeTop, { d: 0.45 });
    scene(t, b('c2'), b('c3'), keep(a94wide), use(a94wideTop), { d: 0.45 });
    scene(t, b('c3'), fi, keep(a94rec), use(a94recTop), { d: 0.5 });
    scene(t, fi, T3, a94fit3, a94fit3Top, { d: 0.45 });
    scene(t, T3, b('d2'), keep(a94circ), use(a94circTop));
    scene(t, b('d2'), b('d3'), a94rates, a94ratesTop, { d: 0.5 });
    scene(t, b('d3'), b('d4'), keep(a94cut), use(a94cutTop), { d: 0.45 });
    scene(t, b('d4'), b('d5'), a94tune, a94tuneTop, { d: 0.45 });
    scene(t, b('d5'), T4, a94comp, a94compTop, { d: 0.5 });
    scene(t, T4, b('e4'), (x) => skyBack(x, { key: 5 }), a94takeTop);
    scene(t, b('e4'), kn, keep(a94gps), use(a94gpsTop));
    scene(t, kn, 1e9, a94know, a94knowTop, { d: 0.5 });
  }
});
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages(IMGS9)]); };
window.VIDEO = VIDEO;
