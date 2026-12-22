/* Chapter 9, topic 2 summary video (from analog to digital: bits, sampling, quantization, data rate): the scenes, on hq.js, space3d.js and ch09_kit.js.
   Storyboard: courses/apollo/chapters/09-signals-and-rf/videos/plan.md (ch09_t2), drawn in the look of hq.js. Names start with a92.
   Colours: the signal C.a, a sample and a result C.star, what is right C.c, a false frequency and an error C.d.
   Every curve, sample, level, code and spectrum is computed (K9 and the topic's simulation); the title's signal and the gray pixel are read from the real satellite picture.
   Time, volts, frequency, bits and levels are never mirrored; words, cards, panels and lists follow reading order (X, RX, SX). */
'use strict';
Object.assign(DICT, {
  'Chapter 9 · Topic 2 · Summary': 'פרק 9 · נושא 2 · סיכום', 'From analog to digital': 'מאנלוגי לדיגיטלי', 'How do you turn a measurement into numbers, and back?': 'איך הופכים מדידה למספרים, ובחזרה?',
  'analog': 'אנלוגי', 'digital': 'דיגיטלי', 'any value': 'כל ערך', 'any moment': 'כל רגע', 'a closed list': 'רשימה סגורה', 'a list of numbers': 'רשימה של מספרים', 'stored': 'נשמר', 'copied': 'הועתק', 'sent': 'נשלח', 'identical': 'זהה', 'different': 'שונה',
  'one bit': 'ביט אחד', '1 bit': 'ביט אחד', '2 bits': '2 ביטים', '3 bits': '3 ביטים', '4 bits': '4 ביטים', 'a choice': 'בחירה', 'or': 'או', 'combinations': 'צירופים', 'number of bits': 'מספר הביטים', 'a byte: 8 bits': 'בייט: 8 ביטים',
  'the format': 'הפורמט', 'a number': 'מספר', 'text': 'טקסט', 'a picture': 'תמונה', 'the number 65': 'המספר 65', 'the letter A': 'האות A', 'a dark gray pixel': 'פיקסל אפור כהה',
  'sampling': 'דגימה', 'the sample rate': 'קצב הדגימה', '1 second': 'שנייה אחת', 'samples a second': 'דגימות בשנייה', 'a pure tone': 'צליל טהור', '1,000 Hz': '1,000 הרץ', '100 Hz': '100 הרץ', 'the rebuilt signal': 'האות המשוחזר', 'exact': 'מדויק', 'still exact': 'עדיין מדויק', 'never in the signal': 'לא היה באות בכלל',
  'just a blur?': 'רק טשטוש?', 'the signal': 'האות', 'what the samples show': 'מה שהדגימות מראות', 'a false frequency': 'תדר מזויף', 'aliasing': 'קיפול', 'nobody can tell': 'אי אפשר לדעת',
  '25 turns a second': '25 סיבובים בשנייה', '24 frames a second': '24 תמונות בשנייה', '1 turn a second': 'סיבוב אחד בשנייה',
  'the Nyquist criterion': 'תנאי נייקוויסט', 'sample rate': 'קצב הדגימה', 'highest frequency': 'התדר הגבוה ביותר', 'greater than': 'גדול מ-',
  'quantization': 'כימוי', '8 levels': '8 רמות', '2 bits · 4 levels': '2 ביטים · 4 רמות', '6 bits · 64 levels': '6 ביטים · 64 רמות', 'half a step': 'חצי מדרגה', '0.25 volts': '0.25 וולט', 'the largest error': 'השגיאה הגדולה ביותר', 'never zero': 'אף פעם לא אפס',
  'time': 'זמן', 'value': 'ערך', 'how often?': 'כמה פעמים?', 'how many bits?': 'כמה ביטים?',
  'signal': 'אות', 'cut': 'חיתוך', 'measure': 'מדידה', 'round': 'עיגול', 'data rate': 'קצב הנתונים', 'bits per sample': 'ביטים לדגימה', 'bits': 'ביטים', 'bits a second': 'ביטים בשנייה',
  'reconstruction': 'שחזור', 'half the sample rate': 'חצי מקצב הדגימה', '4,000 Hz': '4,000 הרץ', '3,400 Hz': '3,400 הרץ', 'filter': 'מסנן', 'frequency': 'תדר',
  'THREE THINGS TO TAKE AWAY': 'שלושה דברים לקחת מהנושא', 'in time': 'בזמן', 'in value': 'בערך', 'more than 2 ×': 'יותר מפי 2', 'the highest frequency': 'מהתדר הגבוה ביותר', 'first, filter': 'קודם מסננים', 'Next topic': 'הנושא הבא', 'Noise and bit errors': 'רעש ושגיאות ביטים'
});
const a92PI = Math.PI;

/* ------------------------------------------------------------------ small tools */
const a92btw = (id, k, f) => { const c = R[id].cues, a = k < 0 ? S(id) : cue(id, k), b = k + 1 < c.length ? cue(id, k + 1) : S(id) + (R[id].voice ? R[id].voice[0] + R[id].voice[1] : DD(id) * 0.96); return a + (Math.min(b, E(id)) - a) * f; };      // a word between cue k and the next one
const a92fit = (s, x, y, max, z, col, al, o) => { const q = T(s); return say(q, x, y, fitText(q, max, z), col, al || 'center', o || { shadow: 26 }); };
const a92sky = (k) => (t) => { skyBack(t, { key: k }); return {}; };
const a92bump = (t, t0, d) => { const u = lin(t, t0, d || 0.6); return u <= 0 || u >= 1 ? 0 : Math.sin(a92PI * u); };
const a92glow = (col, r, fn) => { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = r * K; fn(); ctx.restore(); };
function a92mark(ok, x, y, r, p) {                // a round sign: right (green) or wrong (pink)
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); const s = spring(clamp(p)); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,3,12,.9)'; ctx.shadowBlur = 20 * K; dot(0, 0, r, ok ? C.c : C.d); ctx.shadowBlur = 0; if (ok) checkMark(0, r * 0.04, r / 15, C.onStar); else crossMark(0, 0, r / 14, C.onStar); ctx.restore();
}
/* words of a formula in reading order, centred on cx: [{s, col, a}] */
function a92wf(P, cx, y, z, gap) { const w = P.map((p) => measure(T(p.s), F.SN(p.z || z))), g = gap || z * 0.34, L = w.reduce((a, b) => a + b, 0) + P.reduce((q, p, i) => q + (i < P.length - 1 ? (p.g === undefined ? g : p.g) : 0), 0); let x = cx - SX(L / 2); P.forEach((p, i) => { if (p.a > 0) grp(p.a, () => say(T(p.s), x + SX(w[i] / 2), y, p.z || z, p.col || C.text, 'center', { shadow: p.hl ? 40 : 24 })); x += SX(w[i] + (p.g === undefined ? g : p.g)); }); return L; }
const a92tone = (f) => (ms) => Math.sin(2 * a92PI * f * ms / 1000 + 0.6);                    // the tone of the simulation t2-sample, time in ms
/* the samples of the 1,000 Hz tone at fs a second on a scope that runs in ms */
function a92dots(P, fs, o) {
  o = o || {}; const f = a92tone(1000), dt = 1000 / fs, n = Math.floor(P.t1 / dt + 1e-6); for (let k = 0; k <= n; k++) { const x = P.X(k * dt), u = o.p === undefined ? 1 : eo3(clamp(o.p * (n + 4) / 4 - k / 4)); if (u <= 0) continue; const y = P.Y(f(k * dt) * u); if (o.stem !== 0) line(x, P.Y(0), x, y, rgba(C.star, 0.5), 4); a92glow(C.star, 14, () => dot(x, y, o.r || 11, C.star)); }
}

/* ------------------------------------------------------------------ S · title: the light along one line of a real satellite picture becomes a signal, then numbers */
const a92PIC = { cx: 330, cy: 372, span: 560, n: 16 }; let a92rowC = null;
function a92row() {                               // brightness along the gold line, smoothed; index = px of the frame
  if (a92rowC) return a92rowC; const k = W / a92PIC.span, yy = Math.round(a92PIC.cy + (352 - 360) / k), x0 = a92PIC.cx - a92PIC.span / 2, raw = []; for (let i = -40; i < a92PIC.span + 40; i++) { let s = 0; for (let j = -2; j <= 2; j++) s += val9(Math.round(x0 + i), yy + j); raw.push(s / 5); }
  const g = (u) => { let a = 0, b = 0; for (let j = -24; j <= 24; j++) { const q = Math.exp(-j * j / 2 / 49), i = clamp(Math.round(u) + j + 40, 0, raw.length - 1); a += q * raw[i]; b += q; } return a / b; }, G = []; for (let i = 0; i <= a92PIC.span; i++) G.push(g(i)); return (a92rowC = (x) => { const u = clamp(x / k, 0, a92PIC.span - 1e-6), i = Math.floor(u); return G[i] + (G[i + 1] - G[i]) * (u - i); });
}
function a92title(t) {
  pic9('port', 0, 0, W, H, a92PIC); shade(0.38, 'all'); const g = ctx.createLinearGradient(0, 330, 0, 470); g.addColorStop(0, 'rgba(3,6,18,0)'); g.addColorStop(1, 'rgba(3,6,18,.86)'); ctx.fillStyle = g; ctx.fillRect(0, 330, W, 390); return {};
}
function a92titleTop(t) {
  shade(1, 'top'); shade(0.35, 'top'); const f = a92row(), Y0 = (v) => 528 - v / 255 * 130, p = lin(t, 0.9, 2.5), xp = W * p, c = cue('s1', 0) - 0.3;
  glowLine(0, 352, xp, 352, C.star, 4); const pts = []; for (let x = 0; x <= xp; x += 4) pts.push([x, Y0(f(x))]); if (pts.length > 1) poly9(pts, C.a, 7, { glow: 16 });
  if (p > 0 && p < 1) { a92glow(C.star, 26, () => dot(xp, 352, 11, C.star)); line(xp, 352, xp, Y0(f(xp)), 'rgba(244,199,103,.6)', 3, [6, 8]); }
  for (let i = 0; i < a92PIC.n; i++) { const x = 40 + i * 80, u = eo3(lin(t, c + i * 0.045, 0.35)); if (u <= 0) continue; line(x, 558, x, Y0(f(x)), rgba(C.star, 0.45 * u), 3); a92glow(C.star, 14, () => dot(x, Y0(f(x)), 9 * u, C.star)); grp(u, () => say(String(Math.round(f(x))), x, 582 - 14 * (1 - u), 34, C.star, 'center', { shadow: 18 })); }
  rise(t, 0.12, () => say(T('Chapter 9 · Topic 2 · Summary'), 640, 58, 30, C.star, 'center', { ls: HE ? '0' : '0.06em' })); rise(t, 0.3, () => { const q = T('From analog to digital'); head(q, 640, 150, fit(q, 1130, 140)); }); rise(t, S('s1') + 0.35, () => a92fit('How do you turn a measurement into numbers, and back?', 640, 256, 1130, 44, C.text));
}

/* ------------------------------------------------------------------ a1, a2 · two thermometers: one value for every moment, or one number a second */
const a92T = (s) => 21.2 + 0.095 * s + 0.06 * Math.sin(1.1 * s - 0.4), a92r1 = (v) => Math.round(v * 10) / 10;     // degrees, s in seconds; it only rises
function a92tscope(u) { const w = mixN(1180, 892, u), x = HE ? 50 : 1230 - w; return scope9(x, 116, w, 396, { t0: -0.45, t1: 7.45, v0: 20.94, v1: 22.06, nx: 14, ny: 4, zero: 0 }); }
const a92TX = () => X(178);                       // where the thermometer stands
function a92merc(x, P, v, on) {                   // a glass thermometer on the scale of the graph: its mercury stands exactly as high as the curve
  const r = 15, top = P.Y(22.06) - 6, bot = P.Y(20.94) + 30, R0 = 36, g = ctx.createLinearGradient(x - 34, 0, x + 34, 0); g.addColorStop(0, 'rgba(210,230,255,.40)'); g.addColorStop(0.25, 'rgba(210,230,255,.10)'); g.addColorStop(0.75, 'rgba(210,230,255,.08)'); g.addColorStop(1, 'rgba(210,230,255,.34)');
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 24 * K; ctx.fillStyle = 'rgba(12,22,46,.85)'; rrect(x - 34, top - 22, 68, bot - top + 50, 34); ctx.fill(); ctx.restore(); ctx.save(); ctx.fillStyle = g; rrect(x - 34, top - 22, 68, bot - top + 50, 34); ctx.fill(); ctx.strokeStyle = 'rgba(225,238,255,.75)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  const m = ctx.createLinearGradient(x - r, 0, x + r, 0); m.addColorStop(0, '#8d99ad'); m.addColorStop(0.35, '#ffffff'); m.addColorStop(0.6, '#cdd6e4'); m.addColorStop(1, '#6d7a92'); ctx.save(); ctx.shadowColor = '#dfe8f8'; ctx.shadowBlur = (6 + 22 * on) * K; ctx.fillStyle = m; ctx.beginPath(); ctx.roundRect(x - r, P.Y(v), 2 * r, bot - P.Y(v) + 6, [r, r, 0, 0]); ctx.fill(); const b = ctx.createRadialGradient(x - 12, bot + 8, 2, x, bot + 20, R0); b.addColorStop(0, '#ffffff'); b.addColorStop(0.5, '#c3cddd'); b.addColorStop(1, '#5f6c86'); dot(x, bot + 20, R0, b); ctx.restore(); circle(x, bot + 20, R0 + 4, 'rgba(225,238,255,.75)', 3);
  for (let k = 0; k <= 10; k++) { const y = P.Y(21 + k / 10), big = k % 5 === 0; line(x - SX(24), y, x - SX(big ? 52 : 40), y, big ? C.text : 'rgba(225,238,255,.6)', big ? 4 : 2.5); if (k === 10) say('°C', x - SX(64), y - 42, 30, C.ink2, AL('right')); if (big) say((21 + k / 10).toFixed(1), x - SX(64), y, 30, C.text, AL('right')); }
}
function a92ana(t) { skyBack(t, { key: 3 }); const c = cue('a1', 1) - 0.35, u = io(t, c, 0.7), P = a92tscope(u), s = Math.min(7.4, t - S('a1') + 0.25); return { P: P, s: s, u: u, c: c }; }
function a92anaTop(t, { P, s, u, c }) {
  const v = a92T(s), w1 = a92btw('a1', 0, 0.36), w2 = a92btw('a1', 0, 0.66), o = 1 - lin(t, c - 0.05, 0.3), px = P.X(s), py = P.Y(v); rise(t, cue('a1', 0) - 0.15, () => head(T('analog'), 640, 62, 92, C.a), -14, 0.4);
  P.fn(a92T, C.a, 9, { x1: s, glow: 18 }); if (o > 0) grp(o, () => { const p = u01(t, w1 - 0.2, 0.5), q = u01(t, w2 - 0.2, 0.5), xb = P.b.x + 46, yb = P.b.y + P.b.h - 40; if (p > 0) { brace9(xb, P.b.y + 24, xb, P.b.y + P.b.h - 70, p, C.star, { w: 6 }); rise(t, w1 - 0.1, () => a92fit('any value', xb + 30, P.b.y + 66, 330, 52, C.star, HE ? 'left' : 'left')); } if (q > 0) { brace9(xb + 40, yb, P.X(7.4) - 30, yb, q, C.star, { w: 6 }); rise(t, w2 - 0.1, () => a92fit('any moment', P.X(5.2), yb - 50, 400, 52, C.star)); } });
  if (u > 0) { const x = a92TX(); ctx.save(); ctx.globalAlpha *= u; ctx.translate(-SX(60 * (1 - u)), 0); a92merc(x, P, v, a92bump(t, c + 0.2, 1.6)); ctx.restore(); if (u > 0.9) line(x + SX(38), py, px, py, rgba('#dfe8f8', 0.75), 3, [9, 9]); }
  a92glow('#ffffff', 22, () => dot(px, py, 14, '#ffffff'));
}
function a92lcd(x, y, s, v, on) {                 // a thermometer with digits, its middle at (x, y)
  const w = 236, h = 210; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.85)'; ctx.shadowBlur = 34 * K; ctx.shadowOffsetY = 14 * K; let g = ctx.createLinearGradient(x, y - h / 2, x, y + h / 2); g.addColorStop(0, '#f2f5fb'); g.addColorStop(1, '#9aa7bf'); ctx.fillStyle = g; rrect(x - w / 2, y - h / 2, w, h, 30); ctx.fill(); ctx.restore();
  g = ctx.createLinearGradient(x, y - 70, x, y + 46); g.addColorStop(0, '#a9c4ae'); g.addColorStop(1, '#c4dbc3'); ctx.save(); rrect(x - 98, y - 82, 196, 122, 12); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#4d5a6e'; ctx.lineWidth = 4; ctx.stroke(); if (on > 0) { ctx.fillStyle = rgba('#ffffff', 0.5 * on); ctx.fill(); } ctx.restore(); text(v.toFixed(1), x - 14, y - 14, '#13241a', F.SN(72), 'center'); text('°C', x + 90, y - 58, '#2c4234', F.SN(26), 'right'); [-1, 0, 1].forEach((k) => { dot(x + k * 52, y + 70, 15, '#5d6a83'); dot(x + k * 52, y + 68, 13, '#7e8ba6'); });
  ctx.save(); const q = ctx.createLinearGradient(x - 9, 0, x + 9, 0); q.addColorStop(0, '#eef2f9'); q.addColorStop(0.5, '#aab6cb'); q.addColorStop(1, '#6b7892'); ctx.fillStyle = q; rrect(x - 9, y + h / 2, 18, 118, 9); ctx.fill(); ctx.restore(); void s;
}
function a92dig(t) { skyBack(t, { key: 3 }); const P = a92tscope(1), s = Math.min(7.4, t - S('a2') + 0.05); return { P: P, s: s }; }
function a92digTop(t, { P, s }) {
  const c = [0, 1, 2].map((i) => cue('a2', i) - 0.25), n = Math.floor(s), li = a92btw('a2', 1, 0.42), nm = a92btw('a2', 2, 0.45), lv = lin(t, li, 0.5); P.fn(a92T, C.a, 6, { a: 0.38, glow: 0 });
  if (lv > 0) for (let k = 0; k <= 10; k++) { const u = eo3(clamp(lv * 3 - k * 0.2)); if (u > 0) grp(u, () => line(P.b.x + 6, P.Y(21 + k / 10), P.b.x + P.b.w - 6, P.Y(21 + k / 10), rgba(C.star, 0.42), 2, [8, 9])); } rise(t, li, () => pill9('a closed list', P.X(1.55), P.Y(21.9), C.star, { size: 40, fill: 'rgba(7,12,28,.96)' }), 0);
  const xs = [], ys = []; for (let k = 0; k <= n; k++) { xs.push(k, Math.min(s, k + 1)); ys.push(a92r1(a92T(k)), a92r1(a92T(k))); } P.xy(xs, ys, C.star, 6, { glow: 10 });
  for (let k = 0; k <= n; k++) { const u = clamp((s - k) / 0.25), v = a92r1(a92T(k)), x = P.X(k), y = P.Y(v); a92glow(C.star, 16, () => dot(x, y, 12 + 8 * (1 - u), C.star)); if (u < 1) circle(x, y, 14 + 40 * u, rgba(C.star, 1 - u), 4); const q = eo3(lin(t, Math.max(S('a2') + k, c[1]), 0.4)); if (q > 0) grp(q, () => say(v.toFixed(1), P.X(k), mixN(y, 562, q), 42, C.star, 'center', { shadow: 20 })); }
  rise(t, 0, () => a92lcd(a92TX(), 262, s, a92r1(a92T(n)), a92bump(s, n, 0.35)), 0); if (t > c[2]) rise(t, c[2], () => head(T('digital'), 640, 62, 92, C.star), -14, 0.4);
  if (t > nm) { const u = u01(t, nm, 0.5); ctx.save(); ctx.globalAlpha *= u; ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.shadowColor = C.star; ctx.shadowBlur = 14 * K; rrect(P.b.x - 8, 530, P.b.w + 16, 62, 16); ctx.stroke(); ctx.restore(); const L = fitLines(T('a list of numbers'), F.SN(38), 200); L.forEach((l, i) => say(l, a92TX(), 562 + (i - (L.length - 1) / 2) * 44, fitText(l, 230, 38), C.star, 'center', { shadow: 20 })); }
}

/* ------------------------------------------------------------------ a3 · store, copy and send: a wave gets rougher every time, the numbers stay */
function a92copy(t) { skyBack(t, { key: 4 }); return {}; }
function a92copyTop(t) {
  const a = S('a3') + 0.1, k = [a, a92btw('a3', 0, 0.20) - 0.2, a92btw('a3', 0, 0.36) - 0.2, a92btw('a3', 0, 0.52) - 0.2], c = cue('a3', 1) - 0.1, e = a92btw('a3', 1, 0.42) - 0.2, xa = X(318), xd = X(962), w = 470, h = 92, nm = ['', 'stored', 'copied', 'sent'], L = ['21.2', '21.3', '21.4', '21.5', '21.5', '21.6'];
  rise(t, a - 0.1, () => { head(T('analog'), xa, 52, 74, C.a); head(T('digital'), xd, 52, 74, C.star); }, -12, 0.4);
  k.forEach((t0, i) => rise(t, t0, () => { const y = 94 + i * 114, P = scope9(xa - w / 2, y, w, h, { t0: 0, t1: 1, v: 1.45, nx: 8, ny: 2, r: 14 }), N = 170, v = []; for (let j = 0; j <= N; j++) { let q = K9.smooth(j / N); for (let m = 1; m <= i; m++) q += 0.13 * K9.noise(N + 1, 60 + m)[j]; v.push(q); } P.arr(v, C.a, 5, { glow: 8 });
    glass(xd - w / 2, y, w, h, { r: 14, a: 0.8 }); L.forEach((s, j) => { const on = lin(t, c + (j + 0.4 * i) * 0.12, 0.25); say(s, xd - w / 2 + 44 + j * 76.4, y + h / 2 + 2, 34, i || t > c ? mix(C.star, C.c, on) : C.star, 'center', { shadow: 12 }); });
    if (i) { say(T(nm[i]), 640, y - 11, fitText(T(nm[i]), 150, 34), C.text, 'center', { shadow: 20 }); [xa, xd].forEach((x) => glowArrow(x, y - 21, x, y - 2, 'rgba(230,238,255,.9)', 5)); } }, -40, 0.4));
  k.forEach((t0, i) => { if (!i) return; const y = 94 + i * 114 + h / 2; a92mark(true, xd + SX(w / 2 + 30), y, 24, lin(t, c + 0.75 + i * 0.12, 0.35)); a92mark(false, xa - SX(w / 2 + 30), y, 24, lin(t, c + 0.75 + i * 0.12, 0.35)); });
  rise(t, e, () => a92fit('identical', xd, 566, 470, 60, C.c), 14); rise(t, e, () => a92fit('different', xa, 566, 470, 60, C.d), 14);
}

/* ------------------------------------------------------------------ b1 · a number is a row of bits; a bit is a choice */
const a92V = 164;
function a92one(t) { skyBack(t, { key: 5 }); return {}; }
function a92oneTop(t) {
  const c = [0, 1, 2].map((i) => cue('b1', i) - 0.25), u = io(t, c[1] - 0.1, 0.7), b = K9.bin(a92V, 8), cell = mixN(112, 62, u), y = mixN(410, 76, u), st = cell * 1.12, x0 = 640 - (8 * st - cell * 0.12) / 2, pk = 2, p = lin(t, c[0] - 0.1, 0.9);
  rise(t, S('T1') + 0.3, () => grp(1 - lin(t, c[1] - 0.1, 0.35), () => { say(String(a92V), 640, 180, 190, C.text, 'center', { shadow: 34 }); glowArrow(640, 286, 640, 338, C.star, 8, u01(t, c[0] - 0.2, 0.4)); }), 26, 0.45);
  if (p > 0) bits9(b, x0, y, cell, { p: p, a: 1 - 0.55 * u, on: (i) => (i === pk ? u : 0) }); if (u <= 0) return;
  const rx = mixN(x0 + pk * st + cell / 2, 396, u), ry = mixN(y, 350, u), rs = mixN(cell, 168, u), f = lin(t, c[1] + 0.35, 0.6), s = t - c[1] - 0.9, ph = Math.floor(s / 0.62), at0 = c[2] + 0.15, at1 = a92btw('b1', 2, 0.72) - 0.15, z = t < at0 ? -1 : t < at1 ? 0 : 1; line(x0 + pk * st + cell / 2, y + cell / 2, rx, ry - rs / 2, rgba(C.star, 0.6), 4, [8, 9]);
  [[0, 236], [1, 474]].forEach(([v, yy]) => { const on = z === v || (z === 1) ? 1 : 0, col = on ? C.star : '#8b96a8'; glowLine(rx + rs / 2, ry, 830, yy, on ? C.star : 'rgba(200,215,240,.65)', on ? 9 : 6, f); if (f > 0.8) grp(lin(f, 0.8, 0.2), () => { bits9([v], 906 - 74, yy, 148, { col: on ? C.star : C.a, on: () => (on ? 1 : 0) }); }); void col; });
  if (s > 0 && z < 0) { const v = ph % 2, q = eio3(clamp((s / 0.62 - ph) * 1.3)); a92glow('#ffffff', 20, () => dot(mixN(rx + rs / 2, 822, q), mixN(ry, v ? 474 : 236, q), 13, '#ffffff')); }
  ctx.save(); a92glow(C.star, 34, () => { rrect(rx - rs / 2, ry - rs / 2, rs, rs, rs * 0.2); ctx.fillStyle = '#17213f'; ctx.fill(); }); ctx.strokeStyle = C.star; ctx.lineWidth = 6; rrect(rx - rs / 2, ry - rs / 2, rs, rs, rs * 0.2); ctx.stroke(); ctx.restore(); if (z < 0) say(u < 0.9 ? '1' : '?', rx, ry + 4, rs * 0.62, C.star); else say(String(z), rx, ry + 4, rs * 0.62, C.star, 'center', { shadow: 30 });
  rise(t, c[1] + 0.1, () => a92fit('one bit', 396, 492, 300, 50, C.text)); rise(t, c[1] + 0.3, () => a92fit('a choice', 396, 558, 300, 50, C.star)); rise(t, a92btw('b1', 2, 0.4) - 0.1, () => a92fit('or', 906, 356, 200, 46, C.ink2));
}

/* ------------------------------------------------------------------ b2 · every bit doubles the combinations */
function a92tree(t) { skyBack(t, { key: 5 }); return {}; }
function a92treeTop(t) {
  const c = [cue('b2', 0) - 0.3, cue('b2', 1) - 0.25], XL = [84, 236, 420, 604, 788], st = [S('b2') - 0.6, S('b2') - 0.4, c[0], c[0] + 0.75, c[0] + 1.5], Yn = (l, i) => 134 + (i + 0.5) * 456 / (1 << l), sz = [0, 66, 56, 44, 0];
  for (let l = 1; l <= 4; l++) { const p = eo3(lin(t, st[l], 0.55)); if (p <= 0) continue; for (let i = 0; i < (1 << l); i++) { const x1 = XL[l - 1] + (l > 1 ? sz[l - 1] / 2 : 12), y1 = Yn(l - 1, i >> 1), x2 = XL[l] - (sz[l] / 2 || 6), y2 = Yn(l, i); glowLine(x1, y1, x2, y2, 'rgba(150,200,245,.75)', l < 3 ? 4 : 3, p); } }
  for (let l = 1; l <= 4; l++) { const a = lin(t, st[l] + 0.3, 0.3); if (a <= 0) continue; grp(a, () => { for (let i = 0; i < (1 << l); i++) { if (l < 4) bits9([i & 1], XL[l] - sz[l] / 2, Yn(l, i), sz[l], { col: i & 1 ? C.star : C.a }); else a92glow(i & 1 ? C.star : C.a, 10, () => dot(XL[4], Yn(4, i), 10, i & 1 ? C.star : C.a)); } });
    rise(t, st[l] + 0.2, () => { a92fit(['', '1 bit', '2 bits', '3 bits', '4 bits'][l], XL[l], 30, 150, 28, C.a, 'center', { shadow: 16, w: 700 }); say(String(1 << l), XL[l], 88, 68, C.star, 'center', { shadow: 26 }); }, -12, 0.35); if (l > 1) rise(t, st[l], () => { glowArrow(XL[l - 1] + 46, 92, XL[l] - 50, 92, 'rgba(243,240,231,.85)', 4); say('× 2', (XL[l - 1] + XL[l]) / 2, 62, 30, C.text); }, 0, 0.3); }
  a92glow(C.text, 12, () => dot(XL[0], Yn(0, 0), 13, C.text)); const x = 1040, q = a92btw('b2', 0, 0.40), nb = a92btw('b2', 1, 0.45);
  rise(t, q, () => a92fit('combinations', x, 196, 330, 48, C.star)); rise(t, a92btw('b2', 0, 0.80), () => say('2', x - 26, 340, 190, C.star, 'center', { shadow: 34 }), 20, 0.4); rise(t, c[1], () => { text('n', x + 72, 268, C.a, F_SYM.replace('30px', '110px'), 'center'); }, 20, 0.4); rise(t, nb, () => { a92fit('number of bits', x + 30, 494, 380, 44, C.a); glowArrow(x + 74, 462, x + 74, 322, C.a, 5); }, 14, 0.4);
}
function a92byte(t) { skyBack(t, { key: 5 }); return {}; }
function a92byteTop(t) {
  const a = cue('b2', 2) - 0.45, e = a92btw('b2', 2, 0.62), k = Math.round(255 * eio3(lin(t, a + 0.35, e - a - 0.15))), b = K9.bin(k, 8), g = 34, x0 = 640 - 16 * g; rise(t, a, () => { bits9(b, 96, 116, 72, { gap: 8 }); a92fit('a byte: 8 bits', 96 + 316, 206, 620, 40, C.text); }, 0, 0.3);
  rise(t, a + 0.2, () => { count9(String(k + 1), '256', 1044, 124, 156, C.star); }, 0, 0.3); for (let i = 0; i < 256; i++) { const x = x0 + (i % 32) * g, y = 262 + (i >> 5) * g; const on = i <= k; ctx.save(); rrect(x + 2, y + 2, g - 4, g - 4, 5); ctx.fillStyle = on ? mix('#1b3a68', C.a, i / 255) : 'rgba(150,180,230,.10)'; if (i === k && k < 255) { ctx.shadowColor = C.star; ctx.shadowBlur = 24 * K; ctx.fillStyle = C.star; } ctx.fill(); ctx.restore(); }
  rise(t, e, () => { say('2', 776, 130, 88, C.star); say('8', 820, 96, 50, C.a); say('=', 870, 126, 60, C.text); }, 14, 0.35); rise(t, a + 0.3, () => a92fit('combinations', 1040, 216, 330, 40, C.star), 0, 0.3);
}

/* ------------------------------------------------------------------ b3 · 101001 = 32 + 8 + 1 = 41 */
function a92val(t) { skyBack(t, { key: 6 }); return {}; }
function a92valTop(t) {
  const c = [0, 1, 2].map((i) => cue('b3', i) - 0.25), b = [1, 0, 1, 0, 0, 1], cell = 132, st = 172, x0 = 640 - 5 * st / 2, y = 250, X1 = (i) => x0 + i * st, a = S('b3') + 0.05, sp = (i) => a92btw('b3', 0, 0.50 + i * 0.072), sm = [c[1], a92btw('b3', 1, 0.38) - 0.15, a92btw('b3', 1, 0.68) - 0.15], on = [0, 2, 5];
  for (let i = 0; i < 6; i++) { const u = eo3(lin(t, a + i * 0.09, 0.4)), hit = Math.max(a92bump(t, sp(i), 0.45), b[i] ? lin(t, sm[on.indexOf(i)] - 0.1, 0.3) : 0); if (u > 0) grp(u, () => bits9([b[i]], X1(i) - cell / 2, y - 30 * (1 - u), cell, { col: hit > 0.05 && b[i] ? C.star : C.a, on: () => hit })); }
  for (let j = 0; j < 6; j++) { const i = 5 - j, t0 = c[0] - 1.1 + j * 0.42; if (j) { const p = lin(t, t0, 0.4); arcArrow((X1(i) + X1(i + 1)) / 2, y - cell / 2 - 14, st * 0.40, 44, 0, -a92PI, C.star, 5, p); rise(t, t0 + 0.15, () => say('× 2', (X1(i) + X1(i + 1)) / 2, y - cell / 2 - 88, 36, C.star), 0, 0.3); } rise(t, t0 + 0.2, () => { const k = b[i] ? lin(t, sm[on.indexOf(i)] - 0.1, 0.3) : 0, off = !b[i] ? 1 - 0.6 * lin(t, c[1] - 0.3, 0.4) : 1; grp(off, () => say(String(1 << j), X1(i), 370, 64, mix('#d5e2f5', C.star, k), 'center', { shadow: 22 })); }, -16, 0.35); }
  const tk = [['32', C.star], ['+', C.text], ['8', C.star], ['+', C.text], ['1', C.star], ['=', C.text], ['41', C.star]], z = tk.map((q, i) => (i === 6 ? 150 : 96)), w = tk.map((q, i) => measure(q[0], F.SN(z[i]))), gp = 34, L = w.reduce((p, q) => p + q, 0) + gp * 6; let xx = 640 - L / 2; const ax = w.map((q) => { const m = xx + q / 2; xx += q + gp; return m; });
  on.forEach((i, n) => { const u = eio3(lin(t, sm[n], 0.55)); if (u > 0) say(tk[2 * n][0], mixN(X1(i), ax[2 * n], u), mixN(370, 516, u), mixN(64, 96, u), C.star, 'center', { shadow: 28 }); if (n) grp(lin(t, sm[n] + 0.1, 0.3), () => say('+', ax[2 * n - 1], 516, 80, C.text)); }); grp(lin(t, c[2] - 0.3, 0.3), () => say('=', ax[5], 516, 90, C.text)); rise(t, c[2], () => say('41', ax[6], 514, 150, C.star, 'center', { shadow: 40 }), 24, 0.4);
}

/* ------------------------------------------------------------------ b4 · one byte, three meanings (the poster) */
let a92pxC = null; function a92px() {             // a pixel of the port whose true value is 65, with as much contrast around it as there is
  if (a92pxC) return a92pxC; let best = -1; for (let j = 250; j < 520; j++) for (let i = 460; i < 620; i++) { if (val9(i, j) !== 65) continue; let s = 0, q = 0; for (let v = -3; v <= 3; v++) for (let u = -4; u <= 4; u++) { const e = val9(i + u, j + v); s += e; q += e * e; } const sd = q / 63 - s * s / 3969; if (sd > best) { best = sd; a92pxC = [i, j]; } } return a92pxC;
}
function a92fmt(t) { skyBack(t, { key: 6 }); return {}; }
function a92fmtTop(t) {
  const k = [0, 1, 2].map((i) => cue('b4', i) - 0.35), f = cue('b4', 3) - 0.3, fq = a92btw('b4', 2, 0.55), b = K9.bin(65, 8), w = 376, h = 330, y = 262, nm = ['a number', 'text', 'a picture'], lb = ['the number 65', 'the letter A', 'a dark gray pixel'], go = lin(t, f, 0.4); rise(t, S('b4') + 0.02, () => bits9(b, 640, 76, 92, { mid: 1, on: () => 0.2 + 0.6 * go }), -20, 0.4);
  k.forEach((t0, i) => { const cx = X(226 + i * 414), x0 = cx - w / 2, u = u01(t, t0 - 0.05, 0.5), on = lin(t, t0 + 0.05, 0.35); ctx.save(); ctx.globalAlpha *= clamp(u * 2); glowArrow(640 + (cx - 640) * 0.28, 134, cx, y - 10, go > 0 ? C.star : 'rgba(200,220,250,.85)', 5 + 2 * go, u); ctx.restore(); if (on <= 0) { ghostCard(t, t0, x0, y, w, h); return; }
    ghostCard(t, t0, x0, y, w, h); rise(t, t0, () => { clipCard(x0, y, w, h, () => { ctx.fillStyle = rgba(C.star, 0.10 + 0.75 * go); ctx.fillRect(x0, y, w, 62); const cy = y + 168; if (i === 0) say('65', cx, cy, 168, C.text, 'center', { shadow: 24 }); if (i === 1) say('A', cx, cy, 176, C.text, 'center', { shadow: 24 });
      if (i === 2) { const q = a92px(), B = pixels9(x0 + 28, y + 76, w - 56, 186, 9, { cx: q[0], cy: q[1], grey: 1, r: 10 }); a92glow(C.star, 20, () => { ctx.strokeStyle = C.star; ctx.lineWidth = 6; ctx.strokeRect(B.x, B.y, B.s, B.s); }); } a92fit(lb[i], cx, y + h - 34, w - 36, 38, C.text, 'center', { shadow: 10 }); }, { edge: go > 0.5 ? 'rgba(244,199,103,.85)' : undefined, lw: 1.5 + 2 * go }); say(T(nm[i]), cx, y + 33, 36, mix(C.star, C.onStar, go), 'center', { shadow: 0 }); }, 30, 0.45); });
  if (t > fq) rise(t, f, () => { const q = T('the format'), z = 74, W1 = measure(q, F.DISP(z)) + 56; ctx.save(); rrect(640 - W1 / 2, 150, W1, 84, 42); ctx.fillStyle = C.star; ctx.shadowColor = C.star; ctx.shadowBlur = 34 * K; ctx.fill(); ctx.restore(); text(q, 640, 193, C.onStar, F.DISP(z), 'center'); }, 0, 0.35);
}

/* ------------------------------------------------------------------ c1 · sampling: measure at fixed moments, keep only the values */
const a92N = 16, a92ts = Array.from({ length: a92N }, (_, i) => (i + 0.5) / a92N);
function a92samp(t) { skyBack(t, { key: 7 }); return { P: scope9(50, 118, 1180, 360, { t0: 0, t1: 1, v: 1.12, nx: 16, ny: 6 }) }; }
function a92sampTop(t, { P }) {
  const c = [0, 1, 2].map((i) => cue('c1', i) - 0.25), m = c[1] - 0.75, kp = a92btw('c1', 1, 0.32) - 0.1, sec = a92btw('c1', 1, 0.58) - 0.2, f = K9.smooth, fd = lin(t, kp, 0.7), rt = c[2] - 0.15;
  rise(t, c[0], () => head(T('sampling'), 640, 62, 92, C.star), -14, 0.4); P.fn(f, C.a, 8, { p: lin(t, S('T2') + 0.35, 1.1), a: 1 - 0.93 * fd, glow: 16 });
  const sw = lin(t, m, 1.5), xs = P.X(0) + 1290 * sw; if (sw > 0 && xs < P.X(1) - 6) glowLine(xs, P.b.y + 6, xs, P.b.y + P.b.h - 6, 'rgba(255,255,255,.8)', 4);
  a92ts.forEach((u, i) => { const x = P.X(u); if (x > xs || sw <= 0) return; const q = eo3(clamp((xs - x) / 90)), y = P.Y(f(u)); grp(1 - 0.8 * fd, () => line(x, P.b.y + 6, x, P.b.y + P.b.h - 6, 'rgba(244,199,103,.34)', 2.5, [7, 9])); line(x, P.Y(0), x, mixN(P.Y(0), y, q), rgba(C.star, 0.6), 5); const n = Math.floor(16 * lin(t, sec + 0.3, rt - sec - 0.5)), hot = t > sec + 0.3 && i < n; a92glow(C.star, hot ? 28 : 14, () => dot(x, y, (hot ? 15 : 12) * q, hot ? '#fff3cf' : C.star)); });
  const n = Math.max(1, Math.floor(16 * lin(t, sec + 0.3, rt - sec - 0.5))); if (t > sec) { brace9(P.X(0) + 4, 506, P.X(1) - 4, 506, u01(t, sec, 0.5), C.text, { w: 5 }); const q = T('1 second'), z = 34, W1 = measure(q, F.SN(z)) + 40; rise(t, sec, () => { ctx.save(); ctx.fillStyle = '#0a1330'; rrect(640 - W1 / 2, 484, W1, 44, 22); ctx.fill(); ctx.restore(); say(q, 640, 507, z, C.text, 'center', { shadow: 0 }); }, 0, 0.3); }
  if (t > sec + 0.3) { const g = u01(t, rt, 0.4), A = String(n), sa = T('samples a second'), z = 40, wa = measure('16', F.SN(72)), wb = measure(sa, F.SN(z)), L = wa + 20 + wb, x0 = 640 - SX(L / 2) - SX(268 * g); say(A, x0 + SX(wa / 2), 564, 72, C.star, 'center', { shadow: 26 }); say(sa, x0 + SX(wa + 20), 566, z, C.text, AL('left')); if (g > 0) grp(g, () => { say('=', x0 + SX(L + 38), 564, 56, C.text); a92fit('the sample rate', x0 + SX(L + 78), 564, 440, 60, C.star, AL('left'), { shadow: 32 }); }); }
}

/* ------------------------------------------------------------------ c2, c3 · a tone of 1,000 Hz sampled 4,000, 2,200 and 1,100 times a second: the dots slide along the same tone */
function a92rate(t) {                             // samples a second at time t: the three rates of the narration and quick slides between them
  const a = cue('c2', 2) - 0.45, b = cue('c3', 0) - 0.35; return t < b ? Math.exp(mixN(Math.log(4000), Math.log(2200), io(t, a, 0.6))) : Math.exp(mixN(Math.log(2200), Math.log(1100), io(t, b, 0.75)));
}
function a92fork(x, y, h, t) {                    // a tuning fork, its foot at (x, y), h px high; its arms swing out and in together
  const w = h * 0.075, gap = h * 0.13, a = h * 0.028 * Math.sin(t * 60), g = ctx.createLinearGradient(x - gap - w, 0, x + gap + w, 0); g.addColorStop(0, '#f4f7fd'); g.addColorStop(0.35, '#9eabc3'); g.addColorStop(0.6, '#e6ecf7'); g.addColorStop(1, '#6b7893'); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.85)'; ctx.shadowBlur = 22 * K; ctx.strokeStyle = g; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - h * 0.34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - gap - a, y - h); ctx.quadraticCurveTo(x - gap + a * 0.4, y - h * 0.62, x - gap, y - h * 0.46); ctx.quadraticCurveTo(x - gap, y - h * 0.34, x, y - h * 0.34); ctx.quadraticCurveTo(x + gap, y - h * 0.34, x + gap, y - h * 0.46); ctx.quadraticCurveTo(x + gap - a * 0.4, y - h * 0.62, x + gap + a, y - h); ctx.stroke(); ctx.restore(); dot(x, y, w * 0.9, '#8c99b2');
}
function a92hz(t) {
  skyBack(t, { key: 7 }); const z = io(t, cue('c2', 1) - 0.6, 0.6), w = 5 + 6 * io(t, S('c3') - 0.05, 0.9), x0 = mixN(330, 50, z), P = scope9(x0, 168, 1230 - x0, 414, { t0: 0, t1: w, v: 1.22, nx: 11, ny: 6 }); return { P: P, z: z };
}
function a92hzTop(t, { P, z }) {
  const c = [0, 1, 2].map((i) => cue('c2', i) - 0.25), d = [0, 1, 2].map((i) => cue('c3', i) - 0.25), fs = a92rate(t), f = a92tone(1000), hzT = a92btw('c3', 1, 0.42) - 0.1, slow = lin(t, d[1] - 0.05, 1.2), bad = t > d[0] - 0.1, r0 = a92btw('c2', 1, 0.42) - 0.1, g1 = lin(t, r0, 1.1) * (1 - lin(t, c[2] - 0.25, 0.2)), g2 = lin(t, c[2] + 0.45, 0.7) * (1 - lin(t, d[0] - 0.15, 0.2)), nv = a92bump(t, d[2] - 0.1, 1.2);
  const tp = z <= 0 ? lin(t, S('c2') + 0.15, 1.0) : 1; P.fn(f, C.a, 6 + 3 * nv, { p: tp, a: mixN(1, bad ? 0.42 : 0.55, lin(t, c[1], 0.5)) + 0.5 * nv, glow: 10, n: 900 });
  if (z < 1) grp(1 - z, () => { a92fork(180, 560, 380, t); a92fit('a pure tone', 640, 62, 560, 60, C.text); rise(t, a92btw('c2', 0, 0.35), () => a92fit('1,000 Hz', 640, 128, 560, 60, C.a)); });
  [g1, g2].forEach((g) => { if (g > 0) P.fn(f, C.c, 11, { p: g, glow: 18, n: 900 }); }); if (slow > 0) P.fn(a92tone(K9.alias(1000, 1100)), C.d, 11, { p: slow, glow: 22, n: 500 });
  if (t > c[1] - 0.2) P.clip(() => a92dots(P, fs, { p: lin(t, c[1] - 0.1, 0.8), r: 13 }));
  if (t > c[1]) rise(t, c[1], () => { const q = Math.round(fs / 10) * 10, s = comma9(q), col = bad && fs < 2000 ? C.d : C.star, x = X(56); const W1 = measure('4,000', F.SN(104)); count9(s, '4,000', x + SX(W1 / 2), 88, 104, col); a92fit('samples a second', x + SX(W1 + 24), 100, 360, 40, C.text, AL('left')); });
  const vx = X(1224); { const q = Math.min(lin(t, r0, 0.3), 1 - lin(t, d[0] - 0.2, 0.25)); if (q > 0) grp(q, () => a92fit('the rebuilt signal', vx, 52, 470, 42, C.c, AL('right'))); } [[a92btw('c2', 1, 0.72) - 0.1, 'exact', c[2] - 0.3], [a92btw('c2', 2, 0.45) - 0.1, 'still exact', d[0] - 0.2]].forEach(([t0, s, t1]) => { if (t > t0 && t < t1 + 0.25) grp(1 - lin(t, t1, 0.25), () => rise(t, t0, () => { const W2 = a92fit(s, vx - SX(70), 118, 330, 60, C.c, AL('right')); void W2; a92mark(true, vx - SX(28), 118, 28, lin(t, t0, 0.35)); }, 0, 0.35)); });
  if (t > hzT) rise(t, hzT, () => a92fit('100 Hz', vx, t > d[2] ? 62 : 88, 330, mixN(92, 64, io(t, d[2] - 0.1, 0.35)), C.d, AL('right'), { shadow: 30 }), 0, 0.35); rise(t, d[2], () => a92fit('never in the signal', vx, 126, 470, 46, C.text, AL('right')), 14, 0.35);
}

/* ------------------------------------------------------------------ c4 · not a blur: a false frequency, and nobody can tell */
function a92false(t) { skyBack(t, { key: 7 }); return {}; }
function a92falseTop(t) {
  const c = [0, 1, 2].map((i) => cue('c4', i) - 0.25), a = S('c4'), m = c[1] - 0.35, f = a92tone(1000), who = a92btw('c4', 1, 0.42) - 0.15, gone = io(t, who, 0.6), o1 = 1 - lin(t, m, 0.3), win = 11;
  if (o1 > 0) grp(o1, () => { const P = scope9(50, 168, 1180, 414, { t0: 0, t1: win, v: 1.22, nx: 11, ny: 6 }), B = 13 * io(t, a + 0.2, 1.0); ctx.save(); if (B > 0.3) ctx.filter = 'blur(' + (B * K).toFixed(1) + 'px)'; P.fn(f, C.a, 9, { glow: 0, n: 900 }); ctx.restore(); const s = T('just a blur?'), W1 = measure(s, F.SN(76)); rise(t, a + 0.35, () => say(s, 640, 92, 76, C.text, 'center', { shadow: 28 })); strikeOut(640 - W1 / 2 - 14, 640 + W1 / 2 + 14, 92, u01(t, c[0] + 0.45, 0.45)); });
  if (t > m) { const u = u01(t, m, 0.5), yB = mixN(334, 250, gone), hB = mixN(200, 288, gone), al = c[2]; grp(u, () => {
      if (gone < 1) grp(1 - gone, () => { const A = scope9(50, 66, 1180, 200, { t0: 0, t1: win, v: 1.25, nx: 11, ny: 4 }); A.fn(f, C.a, 6, { n: 900 }); A.clip(() => a92dots(A, 1100, { r: 10 })); pill9('the signal', X(190), 40, C.a, { size: 32 }); });
      const Pb = scope9(50, yB, 1180, hB, { t0: 0, t1: win, v: 1.25, nx: 11, ny: 4 }); if (gone < 1) grp(0.7 * (1 - gone), () => { for (let k = 0; k <= 12; k++) line(Pb.X(k / 1.1), 266, Pb.X(k / 1.1), yB, 'rgba(244,199,103,.5)', 2.5, [5, 8]); });
      Pb.fn(a92tone(-100), C.d, 9, { p: lin(t, m + 0.35, 0.9), glow: 20, n: 500 }); Pb.clip(() => a92dots(Pb, 1100, { r: mixN(10, 13, gone), stem: 0 })); if (gone < 1) grp(1 - gone, () => pill9('what the samples show', X(272), yB - 26, C.d, { size: 32, max: 420 })); });
    rise(t, c[1], () => a92fit('a false frequency', 640, 580, 900, 60, C.d, 'center', { shadow: 34 }));
    if (gone > 0 && t < al + 0.3) grp(Math.min(gone, 1 - lin(t, al - 0.05, 0.3)), () => { a92fit('nobody can tell', 640, 128, 900, 84, C.text, 'center', { shadow: 30 }); }); }
}
const a92alias = (t) => { const c = cue('c4', 2) - 0.1, u = io(t, S('c5') - 0.15, 0.55), q = T('aliasing'), z = mixN(170, 74, u); grp(lin(t, c, 0.3), () => head(q, 640, mixN(134, 48, u), z * (1 + 0.12 * (1 - eo3(lin(t, c, 0.35)))), C.star)); };      // the term lands and stays over the wheel

/* ------------------------------------------------------------------ c5 · the wheel in the film: 25 turns, 24 frames, one turn a second */
function a92wheel(x, y, r, ang, o) {              // a wheel with one gold spoke at ang (clockwise from the top); o.smear: 0..1 how much the turn blurs it
  o = o || {}; const sm = o.smear || 0; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.85)'; ctx.shadowBlur = r * 0.25 * K; dot(x, y, r, '#151b2c'); ctx.shadowBlur = 0; circle(x, y, r * 0.93, '#2c3549', r * 0.13); circle(x, y, r * 0.82, '#c5cfe0', r * 0.055); dot(x, y, r * 0.79, '#0c1428');
  if (sm < 1) grp(1 - sm, () => { for (let i = 0; i < 6; i++) { const a = ang + i * a92PI / 3, c = i ? '#a9b5ca' : C.star; line(x + r * 0.14 * Math.sin(a), y - r * 0.14 * Math.cos(a), x + r * 0.80 * Math.sin(a), y - r * 0.80 * Math.cos(a), c, r * (i ? 0.055 : 0.11)); } });
  if (sm > 0) grp(sm, () => { for (let i = 0; i < 44; i++) { const q = 0.14 + 0.66 * (i + 0.5) / 44; circle(x, y, r * q, i % 3 ? 'rgba(169,181,202,.34)' : 'rgba(244,199,103,.40)', r * 0.016); } ctx.save(); ctx.lineCap = 'round'; for (let k = 0; k < 3; k++) { const a = ang * 0.5 + k * 2 * a92PI / 3; for (let j = 0; j < 12; j++) { ctx.strokeStyle = 'rgba(255,240,205,' + (0.16 * (1 - j / 12)).toFixed(3) + ')'; ctx.lineWidth = r * 0.05; ctx.beginPath(); ctx.moveTo(x + r * 0.16 * Math.sin(a - j * 0.05), y - r * 0.16 * Math.cos(a - j * 0.05)); ctx.lineTo(x + r * 0.78 * Math.sin(a - j * 0.05), y - r * 0.78 * Math.cos(a - j * 0.05)); ctx.stroke(); } } ctx.restore(); });
  const g = ctx.createRadialGradient(x - r * 0.05, y - r * 0.05, 0, x, y, r * 0.16); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#75829c'); dot(x, y, r * 0.16, g); ctx.restore();
}
function a92cam(x, y, s) {                        // a film camera from the side, looking at the wheel (towards the reading start)
  ctx.save(); ctx.translate(x, y); ctx.scale(SX(1) * s, s); ctx.shadowColor = 'rgba(0,3,12,.85)'; ctx.shadowBlur = 20 * K; const g = ctx.createLinearGradient(0, -40, 0, 50); g.addColorStop(0, '#dfe6f3'); g.addColorStop(1, '#66738f'); ctx.fillStyle = g; [[-14, -52, 30], [44, -58, 36]].forEach(([a, b, r]) => { ctx.beginPath(); ctx.arc(a, b, r, 0, 7); ctx.fill(); }); rrect(-46, -28, 120, 78, 12); ctx.fill(); ctx.beginPath(); ctx.moveTo(-44, -4); ctx.lineTo(-86, -26); ctx.lineTo(-86, 46); ctx.lineTo(-44, 26); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; [[-14, -52, 11], [44, -58, 13]].forEach(([a, b, r]) => dot(a, b, r, '#1a2440')); dot(48, 10, 10, C.d); ctx.restore();
}
function a92film(t) { skyBack(t, { key: 8 }); return {}; }
function a92filmTop(t) {
  const c = [0, 1, 2, 3].map((i) => cue('c5', i) - 0.25), y = 214, r = 108, xs = [X(230), X(640), X(1050)], sp = io(t, a92btw('c5', 0, 0.45), 1.0), n = 8, fw = 146, x0 = 640 - n * fw / 2, fr = (i) => c[2] - 0.15 + i * 0.2, last = a92btw('c5', 2, 0.35);
  const mv = io(t, c[2] - 0.75, 0.6), wx = mixN(640, xs[0], mv), wy = mixN(300, y, mv), wr = mixN(176, r, mv); rise(t, c[0] - 0.35, () => { a92wheel(wx, wy, wr, 2 * a92PI * 1.4 * Math.max(0, t - S('c5')), { smear: sp }); }, 20, 0.4); if (sp > 0) grp(sp, () => arcArrow(wx, wy, wr + 24, wr + 24, -2.3, -0.55, C.a, mixN(9, 7, mv), 1)); rise(t, c[1], () => { const q = T('25 turns a second'); say(q, wx, mixN(548, 372, mv), mixN(fitText(q, 900, 72), fitText(q, 390, 42), mv), C.a, 'center', { shadow: 26 }); });
  if (t > c[2] - 0.6) { rise(t, c[2] - 0.6, () => { a92cam(xs[1], y + 14, 1.25); }, 0, 0.4); [1.02, 0].forEach((q, i) => { void q; const a = xs[i], b = xs[i + 1]; glowArrow(a + SX(i ? 116 : 140), y + 20, b - SX(i ? 140 : 124), y + 20, 'rgba(230,238,255,.85)', 6, u01(t, i ? c[3] - 0.5 : c[2] - 0.4, 0.4)); }); rise(t, c[2] + 0.05, () => a92fit('24 frames a second', xs[1], 372, 390, 42, C.text)); }
  const on = u01(t, c[2] - 0.45, 0.45); if (on > 0) grp(on, () => { ctx.save(); ctx.fillStyle = '#05070e'; ctx.shadowColor = 'rgba(0,3,12,.9)'; ctx.shadowBlur = 26 * K; ctx.fillRect(x0 - 40, 404, n * fw + 80, 190); ctx.restore(); for (let i = 0; i < 44; i++) [410, 577].forEach((yy) => { ctx.fillStyle = 'rgba(226,234,250,.85)'; rrect(x0 - 30 + i * 28.4, yy, 14, 11, 3); ctx.fill(); });
    for (let i = 0; i < n; i++) { const x = x0 + i * fw + 4, u = lin(t, fr(i), 0.15), cx = x + (fw - 8) / 2, cy = 499; ctx.fillStyle = '#18233f'; ctx.fillRect(x, 428, fw - 8, 142); if (u <= 0) continue; ctx.save(); ctx.fillStyle = rgba('#ffffff', 0.7 * (1 - lin(t, fr(i), 0.35))); ctx.fillRect(x, 428, fw - 8, 142); ctx.restore(); grp(u, () => { const a = i * 15 * D2R; a92wheel(cx, cy, 60, a); if (i) { ctx.save(); ctx.fillStyle = rgba(C.star, 0.34); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 48, -a92PI / 2, -a92PI / 2 + a); ctx.closePath(); ctx.fill(); ctx.restore(); line(cx, cy, cx, cy - 48, 'rgba(255,255,255,.7)', 2.5, [5, 5]); } }); } });
  if (t > c[3] - 0.55) rise(t, c[3] - 0.55, () => { a92wheel(xs[2], y, r, 2 * a92PI * (t - c[3] + 0.55)); ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 5; ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; rrect(xs[2] - r - 22, y - r - 18, 2 * r + 44, 2 * r + 36, 20); ctx.stroke(); ctx.restore(); }, 0, 0.35); rise(t, c[3], () => a92fit('1 turn a second', xs[2], 372, 390, 42, C.star)); void last;
}

/* ------------------------------------------------------------------ c6 · the Nyquist criterion */
function a92nyq(t) { skyBack(t, { key: 8 }); return {}; }
function a92nyqTop(t) {
  const c = [0, 1, 2].map((i) => cue('c6', i) - 0.25), e = c[2], ex = a92btw('c6', 1, 0.62) - 0.2, hx1 = a92btw('c6', 1, 0.16) - 0.1, sg = c[1] - 0.45, go = lin(t, e, 0.4); rise(t, c[0] - 0.05, () => { const q = T('the Nyquist criterion'); head(q, 640, 54, fit(q, 1100, 100), C.star); }, -16, 0.4);
  const f0 = a92btw('c6', 0, 0.42) - 0.1; rise(t, f0, () => glass(110, 122, 1060, 90, { a: 0.82 }), 0, 0.3); const z = Math.min(56, 56 * 960 / (measure(T('sample rate') + (HE ? '  ' + T('greater than') : '  > ') + '2 ×   ' + T('highest frequency'), F.SN(56)))); a92wf([{ s: 'sample rate', col: C.star, a: lin(t, f0, 0.3) }, { s: HE ? 'greater than' : '>', a: lin(t, sg, 0.3), g: HE ? 3 : undefined }, { s: '2', col: C.c, a: lin(t, c[1], 0.3), hl: 1 }, { s: '×', a: lin(t, hx1, 0.3) }, { s: 'highest frequency', col: C.a, a: lin(t, hx1, 0.3) }], 640, 167, z);
  const x0 = 90, x1 = 1190, Xr = (v) => x0 + (x1 - x0) * v / 4500, yb = 494, T0 = f0 + 0.35, up = c[1] - 0.05, KF = [[T0, 1100], [up - 0.75, 1100], [up + 0.15, 2000], [up + 2.4, 4000], [e - 1.1, 4000], [e - 0.1, 2200], [e + 0.5, 2200], [e + 1.3, 1400], [e + 1.7, 1400], [E('c6') - 0.1, 2500]]; let fs = KF[KF.length - 1][1]; for (let i = 0; i < KF.length - 1; i++) if (t < KF[i + 1][0]) { fs = mixN(KF[i][1], KF[i + 1][1], eio3(lin(t, KF[i][0], KF[i + 1][0] - KF[i][0])) * 0.35 + 0.65 * lin(t, KF[i][0], KF[i + 1][0] - KF[i][0])); break; }      // the rate sweeps along the ruler
  if (t < T0 - 0.1) return; const ok = fs > 2000, col = ok ? C.c : C.d, seen = Math.max(...KF.filter((q) => q[0] <= t).map((q) => q[1]), fs), p = u01(t, T0, 0.6); rise(t, T0 - 0.05, () => { const P = scope9(50, 232, 1180, 194, { t0: 0, t1: 6, v: 1.28, nx: 12, ny: 4 }); P.fn(a92tone(1000), C.a, 4, { a: ok ? 0 : 0.5, glow: 0, n: 900 }); P.fn(a92tone(K9.alias(1000, fs)), col, 9, { glow: 18, n: 900 }); P.clip(() => a92dots(P, fs, { r: 10, stem: 0 })); }, 20, 0.4);
  ctx.save(); rrect(x0, yb - 13, (x1 - x0) * p, 26, 13); ctx.clip(); ctx.fillStyle = '#3a4866'; ctx.fillRect(x0, yb - 13, x1 - x0, 26); ctx.fillStyle = C.d; ctx.fillRect(x0, yb - 13, Xr(Math.min(2000, seen)) - x0, 26); if (seen > 2000) { ctx.fillStyle = C.c; ctx.fillRect(Xr(2000), yb - 13, Xr(mixN(seen, 4500, go)) - Xr(2000), 26); } ctx.restore();
  grp(p, () => { const x = Xr(fs), q = comma9(Math.round(fs / 20) * 20); a92glow(col, 22, () => dot(x, yb, 22, '#ffffff')); dot(x, yb, 13, col); count9(q, '4,000', x, 454, 46, col, 'center'); a92mark(ok, x + 92, 454, 20, 1); a92fit('samples a second', 1190, 556, 330, 36, C.ink2, 'right'); });
  const u = u01(t, e - 0.05, 0.45); if (u > 0) { glowLine(Xr(2000), yb - 10, Xr(2000), yb + 32, C.star, 8, u); rise(t, e, () => { const xx = Xr(2000); say('2,000', xx, 562, 84, C.star, 'center', { shadow: 34 }); a92fit('2 × 1,000 =', xx - 140, 566, 300, 44, C.text, 'right'); }, 20, 0.35); } void ex;
}

/* ------------------------------------------------------------------ d1 · quantization: every value is rounded to the nearest level */
function a92qua(t) { skyBack(t, { key: 9 }); return { P: scope9(70, 118, 730, 464, { t0: 0, t1: 1, v: 1.04, nx: 10, ny: 8, zero: 0 }) }; }
const a92LV = (k, n) => -1 + (k + 0.5) * 2 / (1 << n);
function a92quaTop(t, { P }) {
  const c = [0, 1].map((i) => cue('d1', i) - 0.25), f = K9.smooth, ts = Array.from({ length: 12 }, (_, i) => (i + 0.5) / 12), pick = 9, up = ts[pick], q0 = K9.quant(f(up), 3), sn = eio3(lin(t, c[1], 0.45)), all = (i) => eio3(lin(t, c[1] + 0.45 + i * 0.05, 0.35)), lv = lin(t, c[0] - 0.05, 0.8), mg = u01(t, a92btw('d1', 0, 0.36) - 0.2, 0.5), fx = a92btw('d1', 1, 0.42) - 0.1;
  rise(t, c[0], () => head(T('quantization'), 640, 60, 92, C.star), -14, 0.4); P.fn(f, C.a, 6, { p: lin(t, S('T3') + 0.3, 0.7), a: 0.65, glow: 8 });
  for (let k = 0; k < 8; k++) { const u = eo3(clamp(lv * 2.2 - k * 0.16)); if (u <= 0) continue; const y = P.Y(a92LV(k, 3)), hot = a92bump(t, fx + k * 0.13, 0.5); line(P.b.x + 8, y, P.b.x + 8 + (P.b.w - 16) * u, y, mix('#c9a354', '#ffffff', hot), 3 + 3 * hot, [10, 9]); grp(u, () => say(String(k), 40, y, 40 + 8 * hot, mix(C.star, '#ffffff', hot), 'center', { shadow: 16 })); }
  ts.forEach((u, i) => { const a = eo3(lin(t, S('T3') + 0.5 + i * 0.06, 0.35)), v = f(u), q = K9.quant(v, 3), w = i === pick ? sn : all(i), y = P.Y(mixN(v, q.v, w)); if (a <= 0) return; line(P.X(u), P.Y(v), P.X(u), y, C.d, 5); a92glow(C.star, 14, () => dot(P.X(u), y, 12 * a, C.star)); });
  if (mg > 0) { const cx = 1030, cy = 336, r = 206, px = 190, Yk = (v) => cy - (v - (q0.v + (f(up) > q0.v ? 1 : -1) * q0.d * 0.40)) / q0.d * px, y = Yk(f(up)), o = 1 - sn; grp(mg, () => { mag9(P.X(up), P.Y(q0.v), 34, cx, cy, r * mg, () => { ctx.fillStyle = '#0a1530'; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r); for (let k = 0; k < 8; k++) { const yy = Yk(a92LV(k, 3)); line(cx - r, yy, cx + r, yy, C.star, 5, [16, 13]); say(String(k), cx - (a92LV(k, 3) < f(up) ? 84 : 116), yy + (a92LV(k, 3) < f(up) ? 38 : -36), 54, C.star, 'center', { shadow: 10 }); }
      const pts = []; for (let i = -30; i <= 30; i++) pts.push([cx + i * 7.2, Yk(f(up + i * 7.2 / px * q0.d * P.b.h / 2.08 / P.b.w))]); poly9(pts, C.a, 7, { a: 0.7 }); const yq = Yk(q0.v); if (o > 0) { const oth = f(up) > q0.v ? q0.k + 1 : q0.k - 1, yo = Yk(a92LV(oth, 3)); grp(o, () => { glowArrow(cx + 62, y, cx + 62, yo, 'rgba(230,238,255,.6)', 6, lin(t, a92btw('d1', 0, 0.62), 0.4)); }); } glowLine(cx, y, cx, mixN(y, yq, sn), C.d, 9); if (t > c[1] - 0.4) glowArrow(cx + 62, y, cx + 62, yq, C.c, 9, lin(t, c[1] - 0.4, 0.3)); a92glow(C.star, 26, () => dot(cx, mixN(y, yq, sn), 22, C.star)); }, C.text); }); }
  rise(t, fx, () => a92fit('8 levels', 1030, 578, 400, 54, C.star), 0, 0.35);
}

/* ------------------------------------------------------------------ d2 · two bits: four levels, coarse steps, an error of up to half a step */
const a92US = (() => { let u = 0, best = 0; for (let k = 0; k <= 4000; k++) { const x = 0.30 + 0.62 * k / 4000, e = Math.abs(K9.smooth(x) - K9.quant(K9.smooth(x), 2).v); if (e > best) { best = e; u = x; } } return { u: u, e: best }; })();       // where the error is largest
function a92two(t) { skyBack(t, { key: 9 }); return { P: scope9(140, 112, 1100, 470, { t0: 0, t1: 1, v: 1.04, nx: 12, ny: 4, zero: 0 }) }; }
function a92stairs(P, n, col, w, o) { const M = 1400, xs = [], ys = []; for (let k = 0; k <= M; k++) { xs.push(k / M); ys.push(K9.quant(K9.smooth(k / M), n).v); } P.xy(xs, ys, col, w, o || {}); }
function a92between(P, n, col, a, p) { P.clip(() => { ctx.save(); ctx.fillStyle = rgba(col, a); ctx.beginPath(); const M = Math.round(900 * p); for (let k = 0; k <= M; k++) { const u = k / 900; k ? ctx.lineTo(P.X(u), P.Y(K9.smooth(u))) : ctx.moveTo(P.X(u), P.Y(K9.smooth(u))); } for (let k = M; k >= 0; k--) { const u = k / 900; ctx.lineTo(P.X(u), P.Y(K9.quant(K9.smooth(u), n).v)); } ctx.closePath(); ctx.fill(); ctx.restore(); }); }
function a92twoTop(t, { P }) {
  const c = [0, 1, 2].map((i) => cue('d2', i) - 0.25), s = lin(t, c[1] - 0.25, 1.2), h = u01(t, c[2], 0.5), va = a92btw('d2', 2, 0.52) - 0.15; rise(t, S('d2') + 0.15, () => { a92fit('2 bits · 4 levels', 640, 60, 900, 64, C.star); }, -12, 0.4);
  if (h > 0) a92between(P, 2, C.d, 0.34 * h, 1); P.fn(K9.smooth, C.a, 6, { a: 0.8, glow: 8 });
  for (let k = 0; k < 4; k++) { const t0 = c[0] - 0.15 + k * 0.2, u = u01(t, t0, 0.4), y = P.Y(a92LV(k, 2)); if (u <= 0) continue; line(P.b.x + 8, y, P.b.x + 8 + (P.b.w - 16) * u, y, 'rgba(244,199,103,.62)', 3.5, [11, 10]); grp(u, () => say(K9.bin(k, 2).join(''), 78, y, 56, C.star, 'center', { shadow: 18 })); }
  if (s > 0) a92stairs(P, 2, C.star, 9, { p: s, glow: 16 });
  if (h > 0) { const x = P.X(a92US.u), v = K9.smooth(a92US.u), q = K9.quant(v, 2).v, y0 = P.Y(q), y1 = P.Y(v); grp(h, () => { glowLine(x, y0, x, mixN(y0, y1, h), '#ffffff', 10); a92glow(C.d, 20, () => { dot(x, y0, 9, C.d); dot(x, y1, 9, C.d); }); }); const bx = 924, by = 146, w = 296, hh = 176; rise(t, c[2] + 0.05, () => { glass(bx, by, w, hh, { a: 0.92, edge: rgba(C.d, 0.8) }); a92fit('half a step', bx + w / 2, by + 48, w - 40, 46, C.text); const tx = bx + 20, ty = by + hh; line(tx + 30, ty, x + 8, (y0 + y1) / 2 - 8, 'rgba(255,255,255,.7)', 3.5); }, 14, 0.4); rise(t, va, () => a92fit('0.25 volts', bx + w / 2, by + 122, w - 36, 62, C.d), 14, 0.35); }
}

/* ------------------------------------------------------------------ d3 · six bits: 64 levels; every extra bit halves the error, and it never reaches zero */
function a92six(t) { skyBack(t, { key: 9 }); return { P: scope9(50, 112, 640, 470, { t0: 0, t1: 1, v: 1.04, nx: 8, ny: 4, zero: 0 }) }; }
function a92sixTop(t, { P }) {
  const c = [0, 1, 2].map((i) => cue('d3', i) - 0.25), bl = [2, 3, 4, 5, 6].map((n, i) => (n === 2 ? S('d3') - 1 : S('d3') + 0.15 + i * 0.16)); let n = 2; bl.forEach((q, i) => { if (t >= q) n = i + 2; }); const lab = n < 6 ? n + ' bits · ' + (1 << n) + ' levels' : '';
  const nm = HE ? n + ' ביטים · ' + (1 << n) + ' רמות' : lab || '6 bits · 64 levels'; say(nm, 370, 60, fitText(T('6 bits · 64 levels'), 620, 52), C.star, 'center', { shadow: 26 });
  const L = 1 << n; for (let k = 0; k < L; k++) line(P.b.x + 5, P.Y(a92LV(k, n)), P.b.x + P.b.w - 5, P.Y(a92LV(k, n)), rgba(C.star, n < 5 ? 0.4 : n < 6 ? 0.3 : 0.22), n < 5 ? 2.5 : 1.6, n < 5 ? [9, 9] : undefined); P.fn(K9.smooth, C.a, 5, { a: 0.8, glow: 0 }); a92between(P, n, C.d, 0.5, 1); a92stairs(P, n, C.star, n < 5 ? 7 : 4.5, { glow: 8 });
  const w0 = S('d3') + 0.7, nz = lin(t, c[2] - 0.05, 0.3), x0 = 806, st = 92, yb = 500, H0 = 330; rise(t, w0, () => a92fit('the largest error', 980, 60, 520, 46, C.d), -10, 0.35); if (nz < 1) grp(1 - nz, () => { if (t > w0) line(x0 - 50, yb, x0 + 4 * st + 50, yb, 'rgba(200,220,255,.6)', 4);
  for (let i = 0; i < 5; i++) { const t0 = i ? c[1] - 0.1 + (i - 1) * 0.3 : w0 + 0.1, u = u01(t, t0, 0.35), x = x0 + i * st, hh = H0 / (1 << i); if (u <= 0) continue; const from = i ? 2 * hh : 0; if (i) line(x - st + 28, yb - 2 * hh, x - 28, yb - 2 * hh, 'rgba(248,157,168,.5)', 3, [7, 7]); ctx.save(); ctx.shadowColor = C.d; ctx.shadowBlur = 16 * K; const g = ctx.createLinearGradient(0, yb - H0, 0, yb); g.addColorStop(0, '#ffc2ca'); g.addColorStop(1, '#d9697a'); ctx.fillStyle = g; const hq = mixN(from, hh, u); rrect(x - 28, yb - hq, 56, hq, Math.min(8, hq / 2)); ctx.fill(); ctx.restore(); grp(u, () => { if (i) say('½', x, yb - hh - 34, 44, C.text, 'center', { shadow: 18 }); say(String(i + 2), x, yb + 34, 44, C.a, 'center'); }); }
  rise(t, w0 + 0.1, () => a92fit('bits', x0 + 2 * st, yb + 78, 200, 32, C.a), 0, 0.3); });
  if (nz > 0) { const u0 = 0.62 + 0.12 * io(t, c[2] + 0.8, 3), fx = P.X(u0), fy = P.Y(K9.smooth(u0)), cx = 1000, cy = 300, r = 200, z = 9; grp(u01(t, c[2] - 0.05, 0.4), () => { shade(0.28, 'all'); mag9(fx, fy, r / z, cx, cy, r, () => { ctx.fillStyle = '#0a1530'; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r); const M = (u, v) => [cx + (P.X(u) - fx) * z, cy + (P.Y(v) - fy) * z], a = [], b = []; for (let i = -240; i <= 240; i++) { const u = u0 + i / 240 * r / z / P.b.w * 1.05, v = K9.smooth(u); a.push(M(u, v)); b.push(M(u, K9.quant(v, 6).v)); }
      for (let k = 0; k < 64; k++) { const y = M(0, a92LV(k, 6))[1]; if (Math.abs(y - cy) < r) line(cx - r, y, cx + r, y, rgba(C.star, 0.3), 2.5, [9, 9]); } ctx.save(); ctx.fillStyle = rgba(C.d, 0.55); ctx.beginPath(); a.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); for (let i = b.length - 1; i >= 0; i--) ctx.lineTo(b[i][0], b[i][1]); ctx.closePath(); ctx.fill(); ctx.restore(); poly9(a, C.a, 6, {}); poly9(b, C.star, 8, { glow: 12 }); }, C.text); }); rise(t, c[2] + 0.05, () => { const q = T('never zero'), z1 = fitText(q, 480, 68); say(q, cx, 556, z1, C.d, 'center', { shadow: 50 }); }, 14, 0.35); }
}

/* ------------------------------------------------------------------ d4 · two steps, two decisions: every slider changes its own direction only */
function a92knob(x, y, w, u, col) { line(x, y, x + w, y, 'rgba(180,205,245,.35)', 10); line(x, y, x + w * u, y, col, 10); a92glow(col, 18, () => dot(x + w * u, y, 19, col)); dot(x + w * u, y, 8, '#0a1022'); }
function a92split(t) { skyBack(t, { key: 4 }); return {}; }
function a92mini(kind, x, y, w, h, n, p, o) {     // the two directions on the same signal: 'time' = n vertical cuts, 'value' = n levels
  const P = scope9(x, y, w, h, Object.assign({ t0: 0, t1: 1, v: 1.08, nx: 1, ny: 1, zero: 0, r: 14 }, o || {})), f = K9.smooth; P.fn(f, C.a, 5, { a: 0.75, glow: 8 });
  if (kind === 'time') { for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, q = clamp(p * 1.6 - 0.6 * u); if (q <= 0) continue; line(P.X(u), P.b.y + 5, P.X(u), P.b.y + 5 + (P.b.h - 10) * q, C.star, n > 16 ? 2.5 : 3.5); if (q > 0.9) a92glow(C.star, 8, () => dot(P.X(u), P.Y(f(u)), n > 16 ? 7 : 9, C.star)); } }
  else { const L = 1 << n; for (let k = 0; k < L; k++) { const q = clamp(p * 1.6 - 0.6 * k / L); if (q > 0) line(P.b.x + 5, P.Y(a92LV(k, n)), P.b.x + 5 + (P.b.w - 10) * q, P.Y(a92LV(k, n)), rgba(C.star, 0.75), n > 3 ? 2 : 3.5); } if (p > 0.6) a92stairs(P, n, C.star, 7, { a: lin(p, 0.6, 0.4), glow: 10 }); } return P;
}
function a92splitTop(t) {
  const c = [0, 1, 2, 3].map((i) => cue('d4', i) - 0.25), w = 574, y = 26, h = 440, h1 = a92btw('d4', 3, 0.26) - 0.2, h2 = a92btw('d4', 3, 0.60) - 0.2, sw = (t0) => (t < t0 ? 0 : 0.5 - 0.5 * Math.cos((t - t0) * 2.3)), u1 = 0.35 + 0.5 * sw(h1) - 0.2 * lin(t, h1, 0.4) * (1 - sw(h1)), u2 = 0.35 + 0.5 * sw(h2) - 0.2 * lin(t, h2, 0.4) * (1 - sw(h2));
  [['sampling', 'time', c[1], S('d4') + 0.1, h1, u1, 'how often?', 'in time'], ['quantization', 'value', c[2], S('d4') + 0.4, h2, u2, 'how many bits?', 'in value']].forEach(([nm, kind, t0, ta, tq, u, qs, dr], i) => rise(t, ta, () => { const sep = 10 * u01(t, c[0] - 0.05, 0.4), cx = X(330 + i * 620) + SX(i ? 1 : -1) * (sep - 10), x0 = cx - w / 2, on = lin(t, t0 - 0.05, 0.4), n = i ? Math.round(1 + 3.4 * u) : Math.round(6 + 26 * u); glass(x0, y, w, h, { a: 0.8, edge: on > 0.5 ? rgba(C.star, 0.85) : undefined, lw: 1.5 + 2 * on });
      say(T(nm), cx, y + 46, fitText(T(nm), w - 60, 52), C.text, 'center', { shadow: 10 }); const px = x0 + (i ? 74 : 26), pw = w - (i ? 100 : 52), P = a92mini(kind, px, y + 88, pw, 282, n, lin(t, t0 - 0.05, 0.9)); grp(on, () => { if (i) { glowArrow(x0 + 44, y + 370, x0 + 44, y + 92, C.star, 6); } else glowArrow(px + 4, y + 398, px + pw - 4, y + 398, C.star, 6); });
      if (on > 0) grp(on, () => { const s = T(kind), z = 38; if (i) { ctx.save(); ctx.fillStyle = 'rgba(10,18,40,.95)'; const W1 = measure(s, F.SN(z)); rrect(cx - W1 / 2 - 14, y + 376, W1 + 28, 46, 12); ctx.restore(); say(s, cx, y + 404, z, C.star); } else { const W1 = measure(s, F.SN(z)); ctx.save(); ctx.fillStyle = '#101a38'; ctx.fillRect(cx - W1 / 2 - 16, y + 376, W1 + 32, 44); ctx.restore(); say(s, cx, y + 399, z, C.star); } }); void P; }, 34, 0.5));
  [['how often?', h1, u1], ['how many bits?', h2, u2]].forEach(([s, tq, u], i) => { const cx = X(330 + i * 620); rise(t, c[3] + 0.1 + i * 0.12, () => { const x0 = cx - w / 2; glass(x0, 482, w, 112, { a: 0.85 }); a92knob(x0 + 60, 566, w - 120, u, C.c); }, 24, 0.4); rise(t, tq, () => a92fit(s, cx, 519, w - 80, 46, C.c), 0, 0.35); });
  grp(lin(t, c[0], 0.35), () => { const x = 640, yy = 246; a92glow('rgba(0,3,12,.9)', 20, () => dot(x, yy, 38, '#0c1531')); circle(x, yy, 38, C.d, 4); line(x - 17, yy - 8, x + 17, yy - 8, C.d, 6); line(x - 17, yy + 8, x + 17, yy + 8, C.d, 6); line(x + 11, yy - 23, x - 11, yy + 23, C.d, 6); });
}

/* ------------------------------------------------------------------ e1 · the four stages on one signal */
const a92M = 12, a92SP = (u) => K9.speech((u + 0.5) / 8000), a92Q = (i, n) => K9.quant(a92SP(i), n);      // twelve samples of the speech of the simulation t2-adc, 1/8,000 s apart; u in samples
function a92adc(t) { skyBack(t, { key: 2 }); return { P: scope9(50, 128, 1180, 366, { t0: -0.5, t1: a92M - 0.5, v: 1.04, nx: 12, ny: 4, zero: 0 }) }; }
function a92adcTop(t, { P }) {
  const c = [0, 1, 2, 3].map((i) => cue('e1', i) - 0.25), tk = a92btw('e1', 0, 0.42) - 0.2, cu = a92btw('e1', 0, 0.76) - 0.2, st = [tk, cu, c[2], c[3]], nm = ['signal', 'cut', 'measure', 'round'], act = st.reduce((q, s, i) => (t >= s ? i : q), -1);
  nm.forEach((s, i) => rise(t, c[0] - 0.3 + i * 0.12, () => { const x = X(196 + i * 296), on = lin(t, st[i], 0.3), w = 272, now = i === act; glass(x - w / 2, 24, w, 80, { r: 20, a: 0.82, edge: on > 0 ? rgba(C.star, now ? 1 : 0.5) : undefined, lw: now ? 4 : 1.5 }); badge(i + 1, x - SX(w / 2 - 42), 64, 24, C.star, on > 0.5); say(T(s), x + SX(28), 65, fitText(T(s), w - 100, 42), on > 0 ? C.text : C.ink2, 'center', { shadow: 8 }); if (i) glowLine(x - SX(w / 2 + 20), 64, x - SX(w / 2 + 4), 64, 'rgba(210,222,245,.7)', 5); }, -16, 0.35));
  const rd = lin(t, c[3], 0.5), sp = lin(t, S('T4') + 0.25, 0.8), dt = Math.max(0, tk + 0.25 - t), run = dt > 0.5 ? (dt - 0.25) * 3.2 : dt * dt * 3.2; if (rd > 0) for (let k = 0; k < 8; k++) line(P.b.x + 6, P.Y(a92LV(k, 3)), P.b.x + P.b.w - 6, P.Y(a92LV(k, 3)), rgba(C.star, 0.42 * rd), 2.5, [9, 9]);
  P.fn((u) => a92SP(u - run), C.a, 8, { p: sp, glow: 16, a: 0.6 + 0.4 * lin(t, tk, 0.3) - 0.45 * rd }); for (let i = 0; i <= a92M; i++) { const u = u01(t, cu + i * 0.055, 0.35), x = P.X(i - 0.5); if (u > 0 && i && i < a92M) line(x, P.b.y + 5, x, P.b.y + 5 + (P.b.h - 10) * u, 'rgba(235,242,255,.62)', 3); }
  for (let i = 0; i < a92M; i++) { const u = eo3(lin(t, c[2] - 0.1 + i * 0.07, 0.3)), v = a92SP(i), q = a92Q(i, 3), e = eio3(lin(t, c[3] + i * 0.03, 0.35)), x = P.X(i), y = P.Y(mixN(v, q.v, e)); if (u <= 0) continue; if (e > 0) line(x, P.Y(v), x, y, C.d, 5); a92glow(C.star, 16, () => dot(x, y, 13 * u, C.star)); if (e > 0) grp(e, () => say(K9.bin(q.k, 3).join(''), x, mixN(y, 548, e), 46, C.star, 'center', { shadow: 18 })); }
}

/* ------------------------------------------------------------------ e2 · the data rate: samples across, bits down */
function a92cnt(t) { skyBack(t, { key: 2 }); return {}; }
function a92cntTop(t) {
  const c = [0, 1, 2].map((i) => cue('e2', i) - 0.25), a = S('e2'), cell = 66, st = 76, x0 = 640 - (a92M * st - 10) / 2 + SX(34), y0 = 172, g1 = lin(t, c[1], 0.4), g2 = lin(t, c[2] - 0.35, 0.4);
  for (let i = 0; i < a92M; i++) { const u = eo3(lin(t, a - 0.05 + i * 0.05, 0.45)); if (u <= 0) continue; const b = K9.bin(a92Q(i, 3).k, 3); for (let j = 0; j < 3; j++) { const run = a92bump(t, c[1] + i * 0.07, 0.35), rb = a92bump(t, c[2] - 0.3 + j * 0.2, 0.4); grp(u, () => bits9([b[j]], x0 + i * st, y0 + 33 + j * st - 60 * (1 - u) * (j + 1), cell, { col: C.star, on: () => Math.max(run, rb) })); } }
  const xe = x0 + a92M * st - 10, ye = y0 + 3 * st - 10; if (g1 > 0) { brace9(x0, y0 - 26, xe, y0 - 26, g1, C.a, { w: 6 }); rise(t, c[1], () => a92fit('samples a second', 640 + SX(34), y0 - 72, 800, 56, C.a), -10, 0.35); }
  if (g2 > 0) { const xs = HE ? xe + 30 : x0 - 30; brace9(xs, y0, xs, ye, g2, C.c, { w: 6 }); rise(t, c[2] - 0.35, () => { const L = fitLines(T('bits per sample'), F.SN(36), 130); L.forEach((l, i) => say(l, xs - SX(18), (y0 + ye) / 2 + (i - (L.length - 1) / 2) * 44, fitText(l, 128, 36), C.c, AL('right'))); }, 0, 0.35); }
  const ya = 506, q = [{ s: 'data rate', col: C.star, a: lin(t, c[0], 0.3) }, { s: '=', a: lin(t, c[0] + 0.3, 0.3) }, { s: 'sample rate', col: C.a, a: lin(t, c[1], 0.3) }, { s: '×', a: lin(t, a92btw('e2', 1, 0.45), 0.3) }, { s: 'bits per sample', col: C.c, a: lin(t, c[2] - 0.35, 0.3) }], W0 = q.reduce((s, p) => s + measure(T(p.s), F.SN(60)), 0) + 4 * 20, z = Math.min(60, 60 * 1120 / W0); rise(t, c[0] - 0.15, () => glass(40, ya - 62, 1200, 124, { a: 0.84, edge: rgba(C.star, 0.6) }), 0, 0.3); a92wf(q, 640, ya, z);
}

/* ------------------------------------------------------------------ e3 · a digital phone: 8,000 x 8 = 64,000 bits a second */
function a92pho(t) { skyBack(t, { key: 2 }); return {}; }
function a92phoTop(t) {
  const c = [0, 1, 2].map((i) => cue('e3', i) - 0.25), n8 = a92btw('e3', 1, 0.42) - 0.2, ml = a92btw('e3', 1, 0.66) - 0.2, a = S('e3') + 0.05, u0 = (t - a) * 7, PX = 196, xb = 420, cw = 40, ch = 26, y0 = 58, run = lin(t, a + 0.35, 1.0);
  rise(t, a, () => phone9(PX, 318, 520, { ang: -0.03, fn: (x, y, w, h) => { const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#10264a'); g.addColorStop(1, '#081226'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); const pts = []; for (let i = 0; i <= 90; i++) { const q = i / 90; pts.push([x + 14 + q * (w - 28), y + h * 0.44 - h * 0.15 * a92SP(u0 + 12 - 12 * q) * Math.sin(a92PI * q)]); } poly9(pts, C.a, 7, { glow: 18 }); dot(0, y + h * 0.80, w * 0.15, C.d); ctx.save(); ctx.translate(0, y + h * 0.80); ctx.rotate(2.36); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = w * 0.055; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, w * 0.045, w * 0.075, a92PI * 1.12, a92PI * 1.88); ctx.stroke(); ctx.restore(); } }), 40, 0.5);
  ctx.save(); const clipW = (W - xb) * run; ctx.beginPath(); ctx.rect(xb, 20, clipW, 270); ctx.clip(); const k0 = Math.floor(u0) - 1; for (let j = -23; j <= 2; j++) { const k = k0 + j, x = xb + (u0 - k) * cw - cw; if (x < xb - cw || x > W) continue; const v = K9.bin(K9.quant(a92SP(k), 8).k, 8); for (let r = 0; r < 8; r++) { const b = v[r], y = y0 + r * (ch + 2); ctx.save(); rrect(x + 2, y, cw - 4, ch, 5); ctx.fillStyle = b ? C.star : 'rgba(119,201,243,.16)'; ctx.fill(); ctx.restore(); } } ctx.restore();
  { const g = ctx.createLinearGradient(1130, 0, W, 0); g.addColorStop(0, 'rgba(6,11,28,0)'); g.addColorStop(1, 'rgba(6,11,28,.95)'); ctx.fillStyle = g; ctx.fillRect(1130, 40, 150, 260); } rise(t, n8, () => { brace9(xb - 18, y0, xb - 18, y0 + 8 * 28 - 2, 1, C.c, { w: 5 }); }, 0, 0.3);
  const cx = 826, y1 = 366, y2 = 510, z = 96, w1 = measure('8,000', F.SN(z)), wx = measure('×', F.SN(70)), w2 = measure('8', F.SN(z)), gap = 64, L = w1 + w2 + wx + 2 * gap, xa = cx - SX(L / 2 - w1 / 2) - SX(40), xm = xa + SX(w1 / 2 + gap + wx / 2), x8 = xm + SX(wx / 2 + gap + w2 / 2); rise(t, c[1], () => { say('8,000', xa, y1, z, C.a, 'center', { shadow: 28 }); a92fit('samples a second', xa, y1 + 66, 330, 34, C.a); }, 20, 0.4); rise(t, n8, () => { say('8', x8, y1, z, C.c, 'center', { shadow: 28 }); a92fit('bits per sample', x8, y1 + 66, 270, 34, C.c); }, 20, 0.4); grp(lin(t, Math.max(n8 + 0.2, ml), 0.3), () => say('×', xm, y1, 70, C.text));
  if (t > c[2] - 0.35) { const v = Math.round(64 * eio3(lin(t, c[2] - 0.35, 0.9))) * 1000; rise(t, c[2] - 0.35, () => { const s = v ? comma9(v) : '0', Z = 116, W1 = measure('64,000', F.SN(Z)), q = T('bits a second'), zq = fitText(q, 270, 42), W2 = measure(q, F.SN(zq)), Lt = W1 + 24 + W2, x = cx - SX(Lt / 2); say('=', x - SX(44), y2 + 24, 70, C.text); count9(s, '64,000', x + SX(W1 / 2), y2 + 24, Z, C.star); say(q, x + SX(W1 + 24), y2 + 34, zq, C.star, AL('left')); }, 20, 0.35); }
}

/* ------------------------------------------------------------------ e4 · the way back, and the filter that must come first */
function a92back(t) { skyBack(t, { key: 2 }); return { P: scope9(50, 156, 1180, 426, { t0: -0.5, t1: a92M - 0.5, v: 1.04, nx: 12, ny: 4 }) }; }
function a92backTop(t, { P }) {
  const a = S('e4') + 0.02, c = cue('e4', 0) - 0.25, r = a92btw('e4', 0, 0.26) - 0.2, cw = lin(t, r, 1.6); for (let i = 0; i < a92M; i++) { const u = eo3(lin(t, a + i * 0.03, 0.3)), d = eio3(lin(t, c + 0.15 + i * 0.05, 0.45)), q = a92Q(i, 8), x = P.X(i), y = P.Y(q.v); if (u <= 0) continue; grp(u, () => say(String(q.k), x, 112, 42, C.star, 'center', { shadow: 18 })); if (d > 0) { line(x, 138, x, mixN(138, y, d), 'rgba(244,199,103,.35)', 3, [6, 8]); a92glow(C.star, 16, () => dot(x, mixN(138, y, d), 13, C.star)); } }
  P.fn(a92SP, C.c, 10, { p: cw, glow: 20 }); rise(t, r - 0.1, () => head(T('reconstruction'), 640, 44, 74, C.c), -10, 0.35);
}
let a92spC = null; const a92SPEC = () => a92spC || (a92spC = K9.signal({ tones: K9.VOICE.map((v) => [v[0], v[1], v[0] / 300]).concat([[4609.375, 0.24, 1], [5296.875, 0.34, 2], [6000, 0.45, 0], [6906.25, 0.28, 3]]), noise: 0.05, seed: 21, n: 1024, fs: 16000 }));
function a92spc(t) { skyBack(t, { key: 2 }); return {}; }
function a92spcTop(t) {
  const hf = cue('e4', 1) - 0.3, fl = cue('e4', 2) - 0.3, ph = cue('e4', 3) - 0.3, f34 = a92btw('e4', 3, 0.40) - 0.2, a = a92btw('e4', 0, 0.62) - 0.2, s = a92SPEC(), cut = eio3(lin(t, fl + 0.2, 0.9)), x = 80, w = 1120, y = 204, h = 304, X0 = (f) => x + w * f / 8000, edge = mixN(8000, 3400, cut);
  if (t > hf) { const u = u01(t, hf, 0.5); ctx.save(); ctx.fillStyle = rgba(C.d, 0.15 * u); ctx.fillRect(X0(4000), y - 8, X0(8000) - X0(4000), h + 8); ctx.restore(); }
  const out = t > fl; spec9(x, y, w, h, s, { fmax: 8000, lo: -46, hi: -4, p: eo3(lin(t, a, 0.7)), grid: [], pass: out ? [0, edge] : null, cut: out ? 1 : 0, open: 0.4, col: '#8fa0bd', marks: s.tones.filter((q) => q[0] < edge).map((q) => [q[0], q[0] < 4000 ? C.c : C.d]) });
  if (t > hf) { const u = u01(t, hf, 0.5); glowLine(X0(4000), y + h, X0(4000), y - 58, C.star, 7, u); rise(t, hf, () => { a92fit('half the sample rate', X0(4000) + 18, y - 38, 540, 46, C.star, 'left', { shadow: 30 }); }, 0, 0.35); rise(t, a92btw('e4', 1, 0.40) - 0.1, () => a92fit('4,000 Hz', X0(4000) + 60, y + h + 44, 260, 46, C.star, HE ? 'center' : 'center'), 0, 0.3); }
  a92fit('frequency', x + w, y + h + 42, 260, 32, C.ink2, 'right'); if (out) { glowLine(X0(edge), y + h, X0(edge), y - 26, C.c, 7); }
  const cy = 74, it = [['filter', C.c, 446, 270], ['sampling', C.star, 834, 270]]; it.forEach(([q, col, xx, ww], i) => rise(t, fl + 0.1 + i * 0.55, () => { const X1 = X(xx); glass(X1 - ww / 2, cy - 44, ww, 88, { a: 0.9, edge: col, lw: 3.5 }); say(T(q), X1, cy + 1, fitText(T(q), ww - 40, 52), col, 'center', { shadow: 10 }); }, -14, 0.35)); grp(lin(t, fl + 0.5, 0.3), () => glowArrow(X(590), cy, X(690), cy, C.text, 7)); if (t > fl + 0.1) glowArrow(X(200), cy, X(302), cy, C.text, 7, lin(t, fl + 0.1, 0.3));
  if (t > ph) rise(t, ph, () => phone9(1040, 372, 262, { ang: 0.05, fn: (px, py, pw, phh) => { ctx.fillStyle = '#0d1f3e'; ctx.fillRect(px, py, pw, phh); const pts = []; for (let i = 0; i <= 70; i++) { const q = i / 70; pts.push([px + 8 + q * (pw - 16), -phh * 0.02 - phh * 0.17 * a92SP(t * 7 - 10 * q) * Math.sin(a92PI * q)]); } poly9(pts, C.c, 5, { glow: 12 }); } }), 20, 0.4); rise(t, f34, () => a92fit('3,400 Hz', X0(3400) - 20, y + h + 48, 330, 62, C.c, 'right', { shadow: 30 }), 0, 0.35);
}

/* ------------------------------------------------------------------ f1 to f3 · three things to take away */
const a92I = [
  (t, cx, y, w, h, a) => {                        // a digital signal is a list of numbers; the format gives the bits their meaning
    const nb = cue('f1', 1) - 0.3, bt = a92btw('f1', 1, 0.48) - 0.1, x = cx - SX(166) * a * io(t, bt - 0.4, 0.55), fm = cue('f1', 2) - 0.25, P = scope9(x - 112, y + 88, 224, 156, { t0: 0, t1: 1, v: 1.1, nx: 4, ny: 2, r: 12 }), go = lin(t, fm, 0.35), bx = cx + SX(150); P.fn(K9.smooth, C.a, 5, { a: 0.7 }); const ts = [0.12, 0.31, 0.5, 0.69, 0.88]; P.stems(ts, ts.map(K9.smooth), C.star, { p: lin(t, cue('f1', 0) + 0.2, 0.8), r: 9 });
    [6, 2, 5].forEach((v, i) => { void v; const u = u01(t, nb - 0.7 + i * 0.22, 0.35); grp(u, () => say(String(K9.quant(K9.smooth(ts[i + 1]), 8).k), x, y + 296 + i * 62, 56, C.star, 'center', { shadow: 20 })); }); rise(t, nb, () => a92fit('a list of numbers', x, y + 476, 236, 36, C.text), 0, 0.3);
    if (a > 0.02) grp(a, () => { rise(t, bt, () => bits9(K9.bin(65, 8), bx, y + 128, 33, { mid: 1, gap: 4 }), 0, 0.35); ['65', 'A', ''].forEach((q, i) => rise(t, bt + 0.5 + i * 0.25, () => { const yy = y + 224 + i * 84, ww = 236; glass(bx - ww / 2, yy - 36, ww, 72, { r: 14, a: 0.9, edge: go > 0.5 ? C.star : undefined, lw: 1.5 + 2 * go }); say(T(['a number', 'text', 'a picture'][i]), bx - SX(ww / 2 - 16), yy + 1, 30, mix('#b6becc', C.star, go), AL('left'), { shadow: 0 }); const ix = bx + SX(ww / 2 - 40); if (q) say(q, ix, yy + 1, 46, C.text, 'center', { shadow: 0 }); else { ctx.fillStyle = 'rgb(65,65,65)'; rrect(ix - 23, yy - 23, 46, 46, 6); ctx.fill(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke(); } }, 0, 0.3)); rise(t, fm, () => a92fit('the format', bx, y + 474, 260, 50, C.star), 0, 0.3); });
  },
  (t, cx, y, w, h, a) => {                        // two steps; more than twice the highest frequency
    const s = cue('f2', 1) - 0.25, q = a92btw('f2', 1, 0.42) - 0.2, k = cue('f2', 2) - 0.35, x = cx - SX(166) * a * io(t, k - 1.25, 0.55), fl = cue('f2', 3) - 0.3, bx = cx + SX(150), v0 = cue('f2', 0); a92mini('time', x - 108, y + 88, 216, 124, 9, lin(t, v0 + 0.05, 1.0), { r: 10 }); a92mini('value', x - 108, y + 296, 216, 124, 2, lin(t, v0 + 0.4, 1.0), { r: 10 }); const hot = (t0) => 0.55 + 0.45 * lin(t, t0, 0.3);
    grp(lin(t, v0 + 0.5, 0.3) * hot(s), () => a92fit('sampling', x, y + 244, 236, 40, t > s ? C.star : C.text)); grp(lin(t, v0 + 0.8, 0.3) * hot(q), () => a92fit('quantization', x, y + 452, 236, 40, t > q ? C.star : C.text));
    if (a > 0.02) grp(a, () => { rise(t, k - 0.8, () => { a92fit('sample rate', bx, y + 100, 290, 42, C.star); }, 0, 0.3); rise(t, k, () => { a92fit('more than 2 ×', bx, y + 162, 296, 58, C.c); }, 14, 0.35); rise(t, k + 0.45, () => a92fit('the highest frequency', bx, y + 222, 296, 40, C.a), 14, 0.35);
      rise(t, fl, () => { const P = scope9(bx - 146, y + 268, 292, 150, { t0: 0, t1: 11, v: 1.25, nx: 4, ny: 2, r: 12 }); P.fn(a92tone(1000), C.a, 2.5, { a: 0.4, glow: 0, n: 600 }); P.fn(a92tone(-100), C.d, 7, { p: lin(t, fl + 0.05, 0.7), glow: 14 }); P.clip(() => a92dots(P, 1100, { r: 7, stem: 0 })); a92fit('a false frequency', bx, y + 456, 296, 42, C.d); }, 14, 0.35); });
  },
  (t, cx, y, w, h, a) => {                        // the data rate; first, filter
    const x = cx - SX(150) * a, v0 = cue('f3', 0), k = cue('f3', 1) - 0.25, b = a92btw('f3', 1, 0.36) - 0.2, fl = cue('f3', 2) - 0.75, bx = cx + SX(170), ln = [['data rate', C.star, 118, v0 + 0.15, 46], ['=', C.text, 180, v0 + 0.7, 50], ['sample rate', C.a, 246, v0 + 1.1, 46], ['×', C.text, 310, k, 54], ['bits per sample', C.c, 374, b, 46]]; ln.forEach(([s, col, yy, t0, z]) => rise(t, t0 - 0.2, () => a92fit(s, x, y + yy, 262, z, col), 12, 0.3)); rise(t, b + 0.5, () => { a92fit('8,000 × 8 = 64,000', x, y + 446, 268, 34, C.text); }, 0, 0.3);
    if (a > 0.02) grp(a, () => { const o = lin(t, v0 + 0.3, 0.4), on = lin(t, fl, 0.35); grp(o, () => { const P = scope9(bx - 118, y + 84, 236, 92, { t0: 0, t1: 1, v: 1.5, nx: 4, ny: 2, r: 12 }); P.fn((u) => K9.smooth(u) + 0.32 * Math.sin(2 * a92PI * 17 * u), C.a, 4, {}); [['filter', C.c, 252], ['sampling', C.star, 372]].forEach(([s, col, yy], i) => { const hot = i ? 0 : on, ww = 236; glass(bx - ww / 2, y + yy - 38, ww, 76, { r: 16, a: 0.9, edge: rgba(col, 0.9), lw: 2.5 + 3 * hot }); if (hot > 0) { ctx.save(); rrect(bx - ww / 2, y + yy - 38, ww, 76, 16); ctx.fillStyle = rgba(col, 0.9 * hot); ctx.shadowColor = col; ctx.shadowBlur = 26 * K * hot; ctx.fill(); ctx.restore(); } say(T(s), bx, y + yy + 1, 44, hot > 0.5 ? C.onStar : col, 'center', { shadow: 0 }); }); [[178, 210], [292, 330]].forEach(([p, q]) => glowArrow(bx, y + p, bx, y + q, C.text, 6)); }); rise(t, fl + 0.15, () => a92fit('first, filter', bx, y + 458, 290, 46, C.c), 0, 0.3); });
  }];
function a92takeTop(t) {
  say(T('THREE THINGS TO TAKE AWAY'), 640, 46, 30, C.star, 'center', { ls: HE ? '0' : '0.12em' }); const k = [cue('f1', 0) - 0.3, cue('f2', 0) - 0.25, cue('f3', 0) - 0.25], y = 82, h = 508, act = k.map((q, i) => (i === 0 ? 1 : io(t, q, 0.55)) * (i < 2 ? 1 - io(t, k[i + 1], 0.55) : 1)); let x = 30;
  act.forEach((a, i) => { const w = 268 + 372 * a, x0 = RX(x, w), on = lin(t, k[i], 0.35); x += w + 22; clipCard(x0, y, w, h, () => { if (on > 0) grp(on, () => a92I[i](t, x0 + w / 2, y, w, h, a)); }, { a: 0.72, edge: a > 0.5 ? 'rgba(244,199,103,.85)' : undefined, lw: 1.5 + 1.5 * a }); badge(i + 1, HE ? x0 + w - 44 : x0 + 44, y + 42, 26, C.star, on > 0.3); });
}

/* ------------------------------------------------------------------ f4 · the bits set out, and noise is waiting on the way */
const a92RUN = () => K9.bitRun({ n: 40, spb: 8, snr: 1, seed: 36 });
function a92way(t) {
  dusk9(t, { hy: 566, key: 6 }); const qx = 190, qy = 150, x = 1050, y = 398, d = [qx - x, y - qy], L0 = Math.hypot(d[0], d[1]), D = dish9({ dir: [d[0] / L0, d[1] / L0 + 0.10, 0.55], scale: 0.92, dx: x - 640, dy: y - 360 }), h = D.horn; G3.sat({ cam: [3.2, 1.0, 9], fov: 36, scale: 0.80, dx: qx - 640, dy: qy - 360, sun: [-0.5, 0.7, 0.6] });
  const a = Math.atan2(h.y - qy, h.x - qx), xa = qx + 84 * Math.cos(a), ya = qy + 84 * Math.sin(a), L = Math.hypot(h.x - xa, h.y - ya) - 12, r = a92RUN(), c = 92, sp = 150, s0 = S('f4') + 0.1, nz = io(t, cue('f4', 1) - 0.5, 1.4), go = (t - s0) * sp, front = Math.min(L, (t - s0) * 520), gr = (s) => nz * clamp((s - 60) / (L * 0.75)); if (front <= 0) return {};
  ctx.save(); ctx.translate(xa, ya); ctx.rotate(a); const pts = [], ps = [], env = (s) => clamp(s / 24) * clamp((front - s) / 24), bit = (s) => { const k = Math.floor((go - s) / c), n = r.bits.length; return ((k % n) + n) % n; }; for (let s = 0; s <= front; s += 4) { const b = r.bits[bit(s)] ? 1 : -1; ps.push([s, -20 * b * env(s)]); pts.push([s, (-20 * b - 34 * gr(s) * K9.run((s - go) / 8, 381)) * env(s)]); }
  if (nz > 0) poly9(pts, '#d3dae6', 3.2, { a: 0.9 * nz, glow: 5 }); poly9(ps, C.a, 7, { glow: 16, a: 1 - 0.35 * nz });
  const k0 = Math.floor((go - front) / c), k1 = Math.floor(go / c); for (let k = k0; k <= k1; k++) { const s = go - (k + 0.5) * c, e = clamp(s / 40) * clamp((front - s) / 30); if (e <= 0) continue; const n = r.bits.length, i = ((k % n) + n) % n, wrong = 34 * gr(s) * K9.run(-(k + 0.5) * c / 8, 381) * (r.bits[i] ? 1 : -1) < -20; grp(e, () => { ctx.save(); ctx.translate(s, -74 - 10 * nz); ctx.rotate(-a); say(String(wrong ? 1 - r.bits[i] : r.bits[i]), 0, 0, wrong ? 58 : 46, wrong ? C.d : r.bits[i] ? C.star : C.text, 'center', { shadow: 18 }); ctx.restore(); }); } ctx.restore(); return { h: h };
}
function a92wayTop(t) {
  const n = cue('f4', 2) - 0.3; const xT = HE ? 560 : 60; shade(0.45 * lin(t, n, 0.4), HE ? 'end' : 'start'); note9('not to scale', 1240, 40, 'right'); rise(t, n, () => say(T('Next topic'), xT, 386, 40, C.ink2, AL('left'), { shadow: 30 }), 14, 0.35); rise(t, n + 0.25, () => { const q = T('Noise and bit errors'), L = fitLines(q, F.DISP(118), 620); L.forEach((l, i) => head(l, xT, (L.length > 1 ? 454 : 490) + i * 100, Math.min(fit(l, 640, 118), 118), C.star, AL('left'))); }, 20, 0.45);
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); FX9.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); a92rowC = a92pxC = a92spC = null; },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), o = { d: 0.45 };
    scene(t, 0, S('a1') - 0.1, keep(a92title), use(a92titleTop), { first: 1 });
    scene(t, S('a1') - 0.1, S('a2') - 0.05, keep(a92ana), use(a92anaTop));
    scene(t, S('a2') - 0.05, S('a3') - 0.05, keep(a92dig), use(a92digTop), { d: 0.4 });
    scene(t, S('a3') - 0.05, S('T1') + 0.2, a92copy, a92copyTop, o);
    const by = cue('b2', 2) - 0.5; scene(t, S('T1') + 0.2, S('b2') - 0.05, a92one, a92oneTop, o);
    scene(t, S('b2') - 0.05, by, a92tree, a92treeTop, o);
    scene(t, by, S('b3') - 0.05, a92byte, a92byteTop, { d: 0.35 });
    scene(t, S('b3') - 0.05, S('b4') - 0.05, a92val, a92valTop, o);
    scene(t, S('b4') - 0.05, S('T2') + 0.2, a92fmt, a92fmtTop, o);
    scene(t, S('T2') + 0.2, S('c2') - 0.05, keep(a92samp), use(a92sampTop), o);
    scene(t, S('c2') - 0.05, S('c4') - 0.05, keep(a92hz), use(a92hzTop), o);
    scene(t, S('c4') - 0.05, S('c5') - 0.05, a92false, a92falseTop, o);
    scene(t, S('c5') - 0.05, S('c6') - 0.05, a92film, a92filmTop, o);
    scene(t, S('c6') - 0.05, S('T3') + 0.2, a92nyq, a92nyqTop, o);
    scene(t, S('T3') + 0.2, S('d2') - 0.05, keep(a92qua), use(a92quaTop), o);
    scene(t, S('d2') - 0.05, S('d3') - 0.05, keep(a92two), use(a92twoTop), o);
    scene(t, S('d3') - 0.05, S('d4') - 0.05, keep(a92six), use(a92sixTop), o);
    scene(t, S('d4') - 0.05, S('T4') + 0.2, a92split, a92splitTop, o);
    scene(t, S('T4') + 0.2, S('e2') - 0.05, keep(a92adc), use(a92adcTop), o);
    scene(t, S('e2') - 0.05, S('e3') - 0.05, a92cnt, a92cntTop, o);
    scene(t, S('e3') - 0.05, S('e4') - 0.05, a92pho, a92phoTop, o);
    const sp = a92btw('e4', 0, 0.62) - 0.3; scene(t, S('e4') - 0.05, sp, keep(a92back), use(a92backTop), o);
    scene(t, sp, S('T5') + 0.2, a92spc, a92spcTop, o);
    scene(t, S('T5') + 0.2, S('f4') - 0.05, a92sky(5), a92takeTop, o);
    scene(t, S('f4') - 0.05, DUR + 5, keep(a92way), use(a92wayTop));
    if (t > cue('c4', 2) - 0.2 && t < S('c6')) grp(1 - lin(t, S('c6') - 0.3, 0.25), () => a92alias(t));      // the term stays while the picture under it changes
  }
});
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages(IMGS9)]); };
window.VIDEO = VIDEO;
