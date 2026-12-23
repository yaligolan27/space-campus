/* Chapter 9 opening video ("how does a picture from space reach the screen?"): the scenes, on hq.js, space3d.js and ch09_kit.js.
   Storyboard: courses/apollo/chapters/09-signals-and-rf/videos/plan.md (ch09_opening), drawn in the look of hq.js.
   Times come only from the timeline's rows and cue words. English strings go through T(), their Hebrew is in the block below; words, cards and lists follow reading order (X, RX, SX);
   scopes, spectra, bits, the path of the pixel and the way from a satellite (left) to a receiver (right) are never mirrored. Names here start with o9.
   Every trace, spectrum, peak and error rate is computed by K9. */
'use strict';
Object.assign(DICT, {
  'Chapter 9 · Signals and RF communication': 'פרק 9 · אותות ותקשורת RF', 'How does a picture from space reach the screen?': 'איך תמונה מהחלל מגיעה למסך?', 'about 20,000 km': 'כ-20,000 ק״מ', 'watt': 'וואט',
  'the receiver is warm': 'המקלט חם', 'tens of times stronger': 'חזק פי עשרות', 'within seconds': 'בתוך שניות', 'a few tens of billionths': 'כמה עשרות', 'of a second': 'מיליארדיות שנייה', 'the signal': 'האות', 'found': 'נמצא',
  'an imaging satellite': 'לוויין צילום', 'a few minutes': 'דקות ספורות', 'hundreds': 'מאות', 'of megabits a second': 'מגה-ביט בשנייה', 'one pixel': 'פיקסל אחד',
  'How do you turn information': 'איך הופכים מידע', 'into a radio wave, and back?': 'לגל רדיו, ובחזרה?', 'Six topics': 'שישה נושאים', 'charge': 'מטען', 'field': 'שדה',
  'BY THE END OF THE CHAPTER': 'בסוף הפרק', 'Chapter 10': 'פרק 10', 'Chapter 11': 'פרק 11', 'Chapter 13': 'פרק 13', 'Radar': 'מכ״ם', 'Navigation': 'ניווט', 'The ground station': 'תחנת הקרקע',
  'signal over noise': 'אות מול רעש', 'a spectrum': 'ספקטרום', 'one wrong bit in': 'ביט שגוי אחד מתוך',
  'WHAT YOU NEED': 'מה צריך', 'school math': 'חשבון של בית ספר', 'from chapter 8': 'מפרק 8', 'frequency': 'תדירות', 'wavelength': 'אורך גל', 'speed of light': 'מהירות האור', 'no logarithms': 'בלי לוגריתמים', 'zeros': 'אפסים',
  'Fourier': 'פורייה', 'correlation': 'קורלציה', 'deep dive': 'העמקה', 'only if you want': 'רק למי שרוצה', '2 hours': 'שעתיים', '1 hour': 'שעה', 'of study': 'של לימוד', 'of practice': 'של תרגול', 'about': 'בערך',
  'Topic 1': 'נושא 1', 'What moves inside a cable?': 'מה זז בתוך כבל?'
});

/* ------------------------------------------------------------------ small things of this video */
const o9bar = (s) => { say(T(s), 640, 50, 30, C.star, 'center', { ls: '0.12em' }); };
const o9at = (id, f) => S(id) + f * DD(id), o9ph = (c, t) => u01(t, c - 0.25, 0.5);
function o9mini(x, y, w, fn) {       // a whole frame drawn small, w px wide
  ctx.save(); ctx.translate(x, y); ctx.scale(w / W, w / W); fn(); ctx.restore();
}
/* the topic's sign and question over its picture, and the rail of the six numbers. k: 0..5 */
function o9head(t, k, t0) {
  shade(0.8, 'top'); const q = T(LINK9[k].q), z = fitText(q, 660, 46); rise(t, t0, () => { link9(k, X(92), 82, 54, { t: t, glow: 1 }); say(q, X(168), 84, z, C.text, AL('left'), { shadow: 26 }); }, -20, 0.4);
  for (let i = 0; i < 6; i++) { const x = X(922 + i * 56), y = 52; if (i < 5) line(x + SX(21), y, x + SX(35), y, 'rgba(210,222,245,.7)', 4); badge(i + 1, x, y, i === k ? 21 : 17, LINK9[i].col, i <= k); }
}

/* ------------------------------------------------------------------ S · a navigation satellite, 20,200 km up: the Earth at its true size from there */
function o9sat(t) {
  const e = io(t, 0, 7), p = pose9([320, 372 - 6 * e], [930, 424], 46, 16.4 - 1.6 * e, 58 + 9 * e), r = chase9({ lat: 27, lon: 33 + 0.5 * t, hdg: 62, r: 1 + K9.GPS.H / 6371, nav: 1, pose: p, fov: 46, sun: [0.35, 0.5, 0.75] }); vignette(0.35);
  const T0 = r.T, q = r.P(G3.mul(T0.U, 1)), a = r.B([0, -1.55, 0]); return { q: q, a: a };
}
function o9satTop(t, st) {
  const c = cue('s1', 0) - 0.2; grp(1 - lin(t, c - 0.35, 0.3), () => { shade(0.55, 'top'); rise(t, 0.05, () => say(T('Chapter 9 · Signals and RF communication'), 640, 52, 30, C.star, 'center', { ls: '0.04em' }), -14, 0.4); rise(t, 0.2, () => { const s = T('How does a picture from space reach the screen?'); say(s, 640, 122, fitText(s, 1160, 66), C.text, 'center', { shadow: 30 }); }, 20, 0.5); });
  if (t < c) return; const p = u01(t, c, 0.8); brace9(st.a.x, st.a.y, st.q.x, st.q.y, p, C.star, { w: 6 }); pulse(st.q.x, st.q.y, t, C.star, 40); rise(t, c + 0.1, () => { const s = T('about 20,000 km'); say(s, 790, 108, 84, C.star, 'center', { shadow: 30 }); });
}

/* ------------------------------------------------------------------ a1 · what is left of the signal at the phone */
function o9weak(t) {
  dusk9(t, { hy: 560 }); const sx = 210, sy = 150, px = 990, py = 356, L = Math.hypot(px - sx, py - sy), t0 = S('a1') - 0.3, front = (t - t0) * 560, a = Math.atan2(py - sy, px - sx); ctx.save(); ctx.lineCap = 'round';      // the wave spreads: every ring is weaker the farther it is
  for (let i = -2; i < 40; i++) { const r = ((t * 150) % 46) + i * 46; if (r < 60 || r > Math.min(front, 1500)) continue; const g = clamp(120 / r, 0.035, 1); ctx.strokeStyle = rgba(C.a, Math.pow(g, 0.8)); ctx.lineWidth = 2 + 6 * g; ctx.beginPath(); ctx.arc(sx, sy, r, a - 0.62, a + 0.62); ctx.stroke(); } ctx.restore();
  navsat9({ cam: [3.4, -1.2, 11], fov: 40, scale: 0.62, dx: sx - 640, dy: sy - 360, rot: [0, 0, 0.45] }); const c = cue('a1', 0) - 0.2, on = u01(t, c, 0.5); if (on > 0) grp(on * 0.8, () => { const g = ctx.createRadialGradient(px, py, 120, px, py, 340); g.addColorStop(0, rgba(C.a, 0.30)); g.addColorStop(1, rgba(C.a, 0)); ctx.fillStyle = g; ctx.fillRect(px - 340, py - 340, 680, 680); }); phone9(px, py, 440, { t: t, ang: 0.05 }); return {};
}
function o9weakTop(t) {
  const c = cue('a1', 1) - 0.25, full = '0.0000000000000001', z = 60, w = measure(full, F.SN(z)), x = 60, y = 432, p = lin(t, c, 1.5), n = Math.round(2 + (full.length - 2) * p); note9('not to scale', 130, 580);
  if (t > c) grp(lin(t, c, 0.25), () => { glass(x - 24, y - 62, w + 48, 176, { a: 0.72 }); say(full.slice(0, n), x, y, z, C.star, 'left', { shadow: 22 }); if (p > 0.96) rise(t, c + 1.45, () => say(T('watt'), x + w / 2, y + 68, 44, C.text)); });
}

/* ------------------------------------------------------------------ a2 · the noise of a warm receiver, tens of times stronger (true ratio: 18.5 dB) */
const O9R = K9.undb(18.5), O9A = Math.sqrt(2 / O9R);      // power ratio 71; a sine of this many volts in noise of 1 V
function o9noise(t) {
  skyBack(t, { key: 4 }); const c = cue('a2', 0) - 0.25, g = eio3(lin(t, c, 0.9)), v = Math.exp(mixN(Math.log(0.30), Math.log(3.5), g)), d = u01(t, cue('a2', 1) - 0.4, 0.7), P = scope9(50, 60, 1180, mixN(500, 330, d), { t0: 0, t1: 1, v: v, nx: 12, ny: 6 });
  if (g > 0) { const z = K9.live(360, 41, t, 1.6), G = v / 3.5; P.arr(z.map((u) => u * G), GREY9, 3.2, { glow: 5, a: lin(t, c, 0.4) }); } /* the noise grows, and the view widens with it until the noise has its true size */ P.fn((u) => O9A * Math.sin(2 * Math.PI * (7 * u - 0.55 * t)), C.a, 7, { glow: 16 }); return { P: P };
}
function o9noiseTop(t) {
  const a = S('a2') + 0.15, c = cue('a2', 0) - 0.15, w = cue('a2', 1) - 0.25, n = cue('a2', 2) - 0.25; if (t < w) { rise(t, a, () => say(T('the signal'), X(176), 104, 40, C.a)); rise(t, c, () => say(T('noise'), X(1140), 104, 40, '#dfe5ef')); }
  if (t > w) { const u = u01(t, w, 0.5), x = X(190), y = 500; ctx.save(); ctx.translate(0, (1 - u) * 60); ctx.globalAlpha *= u; mag9(0, 0, 0, x, y, 96, () => { ctx.fillStyle = '#5b2412'; ctx.fillRect(x - 100, y - 100, 200, 200); const g = ctx.createRadialGradient(x, y, 0, x, y, 110); g.addColorStop(0, 'rgba(255,150,70,.75)'); g.addColorStop(1, 'rgba(200,60,20,.25)'); ctx.fillStyle = g; ctx.fillRect(x - 100, y - 100, 200, 200); const r = K9.rng(5); for (let i = 0; i < 11; i++) { const px = x + (r() - 0.5) * 160, py = y + (r() - 0.5) * 160; electron9(px + 13 * K9.run(t * 5 + i * 3, i), py + 13 * K9.run(t * 5 + i * 7, i + 40), 13); } }, C.b); fitLines(T('the receiver is warm'), F.SN(40), 236).forEach((q, i, A) => say(q, X(306), 502 + (i - (A.length - 1) / 2) * 50, 40, C.b, AL('left'))); ctx.restore(); }
  if (t > n) { const x = X(720), L = 480, p = u01(t, n, 0.7), s = SX(1); rise(t, n + 0.1, () => say(T('tens of times stronger'), X(720), 442, fitText(T('tens of times stronger'), 480, 58), C.text, AL('left')), 20, 0.4); const bar = (y, len, col) => { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 16 * K; ctx.fillStyle = col; rrect(s > 0 ? x : x - len, y - 19, len, 38, Math.min(8, len / 2)); ctx.fill(); ctx.restore(); }; bar(510, Math.max(3, L * p), GREY9); bar(566, L / O9R, C.a); say(T('noise'), X(704), 511, 30, C.text, AL('right')); say(T('signal'), X(704), 567, 30, C.a, AL('right')); }
}

/* ------------------------------------------------------------------ a3 · the phone finds it: the correlation with the known code grows period after period, then the peak is timed */
function o9find(t) {
  skyBack(t, { key: 4 }); const a = S('a3') + 0.1, c = cue('a3', 0), q = 1 + 19 * lin(t, a + 0.2, c + 0.25 - a), n = Math.min(19, Math.floor(q)), u = q - n, A = { snr: K9.GPS.snr, seed: 3 }, b = K9.buried(Object.assign({ periods: n }, A)), b2 = K9.buried(Object.assign({ periods: n + 1 }, A)), z = eio3(lin(t, cue('a3', 1) - 0.3, 0.9)), x0 = mixN(0, b.d - 4.5, z), x1 = mixN(1022, b.d + 4.5, z);
  const r = corr9(50, 60, 1180, 520, b, { b2: b2, u: u, top: 22, peak: lin(t, c - 0.5, 0.4), x0: x0, x1: x1 }); return r;
}
function o9findTop(t, st) {
  const c = cue('a3', 0) - 0.2, d = cue('a3', 1) - 0.1, o = 1 - lin(t, d - 0.25, 0.3); if (o > 0) grp(o, () => { rise(t, S('a3') + 0.15, () => clockFace(1090, 200, 92, t - S('a3'), { col: C.star })); rise(t, c, () => { const s = T('within seconds'); say(s, 960, 200, fitText(s, 330, 60), C.star, 'right', { shadow: 28 }); }); });
  if (t > d + 0.35) { const k = d + 0.4, h = st.P.b.y + st.P.b.h, wd = 0.035 * (st.X(1) - st.X(0)), y1 = st.py; ctx.save(); ctx.globalAlpha *= u01(t, k, 0.4); ctx.shadowColor = C.star; ctx.shadowBlur = 24 * K; ctx.fillStyle = C.star; ctx.fillRect(st.px - wd / 2, y1, wd, h - y1); ctx.restore(); rise(t, k, () => { const s = T('a few tens of billionths'), z = fitText(s, 396, 60), x = HE ? 1164 : 806, al = AL('left'); say(s, x, 180, z, C.star, al, { shadow: 28 }); say(T('of a second'), x, 246, 44, C.text, al, { shadow: 28 }); }); glowArrow(780, 210, st.px + 24, 210, C.star, 5, u01(t, k + 0.25, 0.5)); }
}

/* ------------------------------------------------------------------ b1, b2 · an imaging satellite and the few minutes over the station */
function o9img(t) { const u = (t - S('T1')) * 0.0042, r = chase9({ lat: 33.5, lon: 21, hdg: 194, r: 1 + K9.S2.H / 6371, u: u, cam: [4.4, 3.1, 6.4 - 0.10 * (t - S('T1'))], look: [SX(-1.1), -0.35, 0], fov: 40, sun: [0.45, 0.6, 0.62] }); vignette(0.35); return r; }
function o9imgTop(t) { const c = cue('b1', 0) - 0.2; shade(0.7 * lin(t, c - 0.3, 0.5), 'start'); rise(t, c - 0.35, () => say(T('an imaging satellite'), X(70), 226, 38, C.text, AL('left')), 20, 0.4); rise(t, c, () => say('Sentinel-2', X(70), 304, 84, C.star, AL('left'), { shadow: 28 }), 24, 0.45); }
const o9u = (t) => mixN(0.05, HE ? 0.70 : 0.80, lin(t, cue('b1', 1) - 0.3, E('b2') + 0.6 - cue('b1', 1)));
function o9pass(t, u) {
  const h = cue('b2', 0) - 0.25, k = cue('b2', 1); return pass9(t, { u: u === undefined ? o9u(t) : u, x: X(740), y: 470, rx: 440, ry: 392, scale: 0.66, size: 0.44, arc: u === undefined ? io(t, h, 1.1) : 1, beam: u === undefined ? lin(t, h + 0.85, 0.7) : 1, amp: u === undefined ? 12 + 5 * u01(t, k - 0.2, 0.5) : 15, digits: 38, sp: 260 });
}
function o9passTop(t) {
  const s = cue('b1', 1) - 0.1, h = cue('b2', 0) - 0.15, k = cue('b2', 1) - 0.2; rise(t, s, () => pill9('ground station', X(740), 590, C.text, { size: 32 }), 16, 0.4); note9('not to scale', X(130), 586);
  if (t > h) grp(1 - lin(t, k - 0.35, 0.3), () => rise(t, h, () => say(T('a few minutes'), X(60), 210, fitText(T('a few minutes'), 350, 60), C.star, AL('left'), { shadow: 26 }))); rise(t, k, () => { say(T('hundreds'), X(60), 190, 84, C.star, AL('left'), { shadow: 28 }); const z = T('of megabits a second'); say(z, X(60), 262, fitText(z, 340, 40), C.text, AL('left')); });
}

/* ------------------------------------------------------------------ b3, b4 · one pixel travels: light, voltage, number, bits, wave, and back */
function o9path(t) {
  const a = S('b3') - 0.1, z = eio3(lin(t, a + 0.1, 1.45)), sp = Math.exp(mixN(Math.log(1280), Math.log(26), z)), m = 1 - lin(sp, 50, 70); if (m < 1) pic9('port', 0, 0, W, H, { cx: mixN(640, PIX9.x + 0.5, clamp(z * 1.8)), cy: mixN(360, PIX9.y + 0.5, clamp(z * 1.8)), span: sp }); if (m > 0) grp(m, () => pixels9(0, 0, W, H, sp, {}));
  const c = cue('b3', 0) - 0.3; shade(0.72 * lin(t, c, 0.5), 'all'); const u = lin(t, a + 0.75, 0.4) * (1 - lin(t, c + 0.42, 0.2)), f = eio3(lin(t, c - 0.05, 0.55)); if (u > 0) grp(u, () => { const s = mixN(W / sp, 82, f), q = rgb9(PIX9.x, PIX9.y); ctx.save(); ctx.translate((138 - 640) * f, (310 + 47 - 360) * f); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 24 * K; ctx.strokeStyle = C.star; ctx.lineWidth = 7; rrect(640 - s / 2, 360 - s / 2, s, s, 6); if (f > 0) { ctx.fillStyle = 'rgb(' + q.join(',') + ')'; ctx.fill(); } ctx.stroke(); ctx.restore(); ctx.restore(); }); return {};
}
function o9pathTop(t) {
  let p = 0; for (let i = 0; i < 5; i++) p += lin(t, cue('b3', i) - 0.32, 0.5); const b = S('b4') - 0.1, e = eio3(lin(t, b, 0.6)), q = 5 * lin(t, cue('b4', 0) - 1.15, 2.1); if (p > 0) path9({ p: p, q: q, s: mixN(196, 170, e), x0: mixN(40, 66, e), x1: mixN(1240, 1214, e), y: mixN(212, 74, e), y2: 354, name: 1, t: t });
  if (e > 0) { rise(t, b + 0.3, () => say(T('satellite'), 640, 42, 32, C.ink2)); rise(t, b + 0.5, () => say(T('ground station'), 640, 562, 36, C.text)); }
}

/* ------------------------------------------------------------------ c1 · the question of the chapter (the poster) */
function o9ask(t) {
  dusk9(t, { hy: 560, key: 5 }); const c = cue('c1', 0) - 0.35, qx = 236, qy = 168, x = 1010, y = 392, d = [qx - x, y - qy], L = Math.hypot(d[0], d[1]), P = dish9({ dir: [d[0] / L, d[1] / L + 0.12, 0.62], scale: 1.02, dx: x - 640, dy: y - 360 }), h = P.horn; G3.sat({ cam: [3.2, 1.0, 9], fov: 36, scale: 0.95, dx: qx - 640, dy: qy - 360, sun: [-0.5, 0.7, 0.6] });
  const a = Math.atan2(h.y - qy, h.x - qx); beam9(qx + 92 * Math.cos(a), qy + 92 * Math.sin(a), h.x - 12 * Math.cos(a), h.y - 12 * Math.sin(a), { t: t, p: eo3(lin(t, S('T2') + 0.3, 1.1)), amp: 20, cell: 104, sp: 210, w: 7, digits: t > c ? 46 : 0, side: -1 }); return { h: h };
}
function o9askTop(t) { const c = cue('c1', 1); [['How do you turn information', c + 0.35 * (E('c1') - c)], ['into a radio wave, and back?', c + 0.62 * (E('c1') - c)]].forEach(([s, a], i) => { const q = T(s); rise(t, a - 0.55, () => head(q, HE ? 790 : 56, 424 + i * 106, Math.min(fit(T('How do you turn information'), 740, 124), fit(T('into a radio wave, and back?'), 740, 124)), i ? C.star : C.text, AL('left'))); }); }

/* ------------------------------------------------------------------ c2 to c5 · the six topics, each with its own picture */
function o9map(t) { skyBack(t, { key: 7 }); }
function o9mapTop(t) { const s = S('c2') - 0.15; rise(t, s, () => say(T('Six topics'), 640, 150, 84, C.text, 'center', { shadow: 30 }), 20, 0.4); for (let k = 0; k < 6; k++) { const u = eo3(lin(t, s + 0.2 + k * 0.24, 0.5)); if (u > 0) { const x = X(135 + k * 202); if (k) glowLine(x - SX(118), 366, x - SX(84), 366, 'rgba(210,222,245,.7)', 5, u); grp(u, () => { ctx.save(); ctx.translate(x, 366); ctx.scale(0.6 + 0.4 * u, 0.6 + 0.4 * u); link9(k, 0, 0, 78, { t: t }); ctx.restore(); badge(k + 1, x, 492, 25, LINK9[k].col); }); } } }
function o9cab(t) { skyBack(t, { key: 9 }); const a = cue('c2', 1) - 0.4; cable9(-20, 1300, 296, 132, { t: t, front: -200 + ((t - a) * 620) % 1900, len: 300, open: 1 }); }
function o9cabTop(t) {
  const a = cue('c2', 1), L = E('c2') - a; o9head(t, 0, a - 0.35); [['charge', C.a, 0.20], ['field', C.star, 0.36], ['voltage', C.c, 0.54], ['current', C.b, 0.80]].forEach(([n, col, f], i) => rise(t, a + f * L - 0.25, () => { const x = X(184 + i * 304), y = 524, w = 276; glass(x - w / 2, y - 56, w, 112, { a: 0.8, edge: rgba(col, 0.8) }); const ix = x - SX(88); say(T(n), x + SX(46), y + 2, fitText(T(n), 150, 40), col); ctx.save();
    if (i === 0) electron9(ix, y, 32); if (i === 1) { charge9(ix - 34, y, 15, 1); [-22, 0, 22].forEach((d) => glowArrow(ix - 12, y + d * 0.55, ix + 36, y + d, col, 4)); } if (i === 2) { line(ix - 34, y - 26, ix + 34, y - 26, C.b, 7); line(ix - 34, y + 26, ix + 34, y + 26, C.a, 7); brace9(ix, y - 20, ix, y + 20, 1, col, { tick: 0, w: 5 }); } if (i === 3) { rrect(ix - 42, y - 20, 84, 40, 10); ctx.clip(); ctx.fillStyle = '#8a4422'; ctx.fillRect(ix - 42, y - 20, 84, 40); for (let j = -1; j < 4; j++) electron9(ix - 42 + ((j * 28 + t * 34) % 112), y + (j % 2 ? 6 : -6), 9); } ctx.restore(); }, 30, 0.4));
}
function o9samp(t) { skyBack(t, { key: 9 }); const a = S('c3'), n = cue('c3', 0) - 0.55, f = (u) => K9.smooth(u), P = scope9(50, 160, 1180, 330, { t0: 0, t1: 1, v: 1.1, nx: 16, ny: 6 }); P.fn(f, C.a, 7, { p: lin(t, a - 0.05, 1.1), a: 1 - 0.45 * lin(t, n, 0.4) }); const ts = Array.from({ length: 16 }, (_, i) => (i + 0.5) / 16), qv = ts.map((u) => K9.quant(f(u), 3)); P.stems(ts, qv.map((q) => q.v), C.star, { p: lin(t, n, 0.7), r: 11, w: 5 }); ts.forEach((u, i) => { const e = eo3(lin(t, n + 0.15 + i * 0.045, 0.3)); if (e > 0) grp(e, () => say(String(qv[i].k), P.X(u), 548 - 20 * (1 - e), 54, C.star, 'center', { shadow: 20 })); }); }
function o9sampTop(t) { o9head(t, 1, S('c3') - 0.05); }
const O9BITS = { n: 14, snr: 1, seed: 36 };
function o9err(t) { skyBack(t, { key: 9 }); const a = cue('c3', 1) - 0.4, r = K9.bitRun(O9BITS), P = scope9(50, 160, 1180, 300, { t0: 0, t1: r.n, v: 2.7, nx: 14, ny: 6 }), p = lin(t, a, 1.0); receive9(P, r, { p: p, dots: p }); const c = 1180 / r.n; bits9(r.got, 50 + c * 0.06, 530, c * 0.88, { gap: c * 0.12, sent: r.bits, show: p, p: p * 1.4 }); }
function o9errTop(t) { o9head(t, 2, cue('c3', 1) - 0.4); }
function o9freq(t) {
  skyBack(t, { key: 9 }); const r = K9.recording(), a = S('c4') - 0.05, f = cue('c4', 0) - 0.55, c = cue('c4', 1) - 0.35, u = lin(t, c, 0.7), y = K9.bandpass(r, 300, 3400), N = 130, P = scope9(50, 148, 1180, 176, { t0: 0, t1: N - 1, v: 2.0, nx: 16, ny: 4 }), m = Array.from({ length: N }, (_, i) => mixN(r.x[i], y[i], eio3(u))); P.arr(m, mix(GREY9, C.c, u), 4.5, { p: lin(t, a, 0.7) });
  if (t > f - 0.3) grp(lin(t, f - 0.3, 0.3), () => spec9(80, 368, 1120, 214, r, { fmax: 8000, lo: -52, hi: 0, p: eo3(lin(t, f, 0.7)), pass: t > c - 0.2 ? [300, 3400] : null, open: lin(t, c - 0.2, 0.3), cut: u, marks: r.tones.map((q, i) => [q[0], i < 5 ? C.c : C.d]) }));
}
function o9freqTop(t) { o9head(t, 3, S('c4') - 0.05); }
const O9N = 1.3;
function o9corr(t) { skyBack(t, { key: 9 }); const a = S('c5') + 0.1, c = cue('c5', 0) + 0.1, s = 57 * eio3(lin(t, a, c - a)); slide9(50, 150, 1180, 446, K9.slide(O9N, 'A'), { shift: s, seen: t > c + 0.15 ? 57 + 40 * lin(t, c + 0.15, 0.6) : undefined, rows: [0.17, 0.23, 0.17, 0.34] }); }
function o9corrTop(t) { o9head(t, 4, S('c5')); }
function o9mod(t) {
  skyBack(t, { key: 9 }); const a = cue('c5', 1) - 1.0, ax = 190, ay = 372; field9(0, 0, 1280, 720, ax, ay, 170, { t: t, sp: 210, from: a, a: 0.5 }); dipole9(ax, ay, 260, { t: t, sp: 210, lam: 170, cable: 0 }); const c = cue('c5', 1) - 0.3, b = K9.BITS.concat([1, 0]), cell = 98, x0 = 290, u = lin(t, c, 1.2), P = scope9(x0 - 20, 250, 970, 240, { t0: 0, t1: b.length, v: 1.3, nx: 10, ny: 4, a: 0.72 }); P.fn((q) => (q < b.length ? K9.waveAt('psk', b, q) : 0), C.a, 7, { p: u, n: 900 }); bits9(b, P.X(0) + 8, 200, cell * 0.8, { gap: P.X(1) - P.X(0) - cell * 0.8, p: u * 1.2, col: C.star });
}
function o9modTop(t) { o9head(t, 5, cue('c5', 1) - 1.0); }

/* ------------------------------------------------------------------ d1 · both stories explained, and the chapters that lean on this one */
function o9two(t) { skyBack(t, { key: 6 }); }
function o9corrMini() { ctx.fillStyle = '#0a1428'; ctx.fillRect(0, 0, W, H); corr9(20, 30, 1240, 660, K9.buried({ snr: K9.GPS.snr, seed: 3, periods: 20 }), { top: 22, peak: 1 }); }
function o9twoTop(t) {
  const a = S('T3') + 0.35, c = cue('d1', 0) - 0.2, w = 560, h = 315, y = 176; [0, 1].forEach((i) => slide(t, a + i * 0.25, () => { const x = X(330 + i * 620) - w / 2; clipCard(x, y, w, h, () => o9mini(x, y, w, () => { if (i) o9pass(t, 0.30 + 0.02 * (t - a)); else { o9corrMini(); ctx.save(); ctx.translate(0, 0); phone9(1040, 330, 520, { t: t, ang: 0.05 }); ctx.restore(); } }), { r: 24, edge: 'rgba(190,215,255,.8)', lw: 2.5 });
    const cx = x + w / 2, u = lin(t, c + i * 0.45, 0.5); if (u > 0) { ctx.save(); ctx.translate(cx, y + h); const s = spring(u); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,3,12,.9)'; ctx.shadowBlur = 24 * K; dot(0, 0, 50, C.c); ctx.shadowBlur = 0; ctx.strokeStyle = '#06281c'; ctx.lineWidth = 12; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-22, 2); ctx.lineTo(-6, 19); ctx.lineTo(24, -17); ctx.stroke(); ctx.restore(); } }, i ? 80 : -80));
}
function o9lean(t) { skyBack(t, { key: 6 }); }
function o9leanTop(t) {
  const c = cue('d1', 1), L = E('d1') - c, w = 372, h = 440, y = 108; [['Radar', 'Chapter 10', C.d, 0], ['Navigation', 'Chapter 11', C.a, 0.17], ['The ground station', 'Chapter 13', C.star, 0.36]].forEach(([n, ch, col, f], i) => rise(t, c + f * L - 0.3, () => { const x = X(228 + i * 412), x0 = x - w / 2; clipCard(x0, y, w, h, () => {
    ctx.save(); ctx.beginPath(); ctx.rect(x0, y, w, 300); ctx.clip();
    if (i === 0) { pic9('port', x0, y + 190, w, 110, { span: 520, cx: 420, cy: 430 }); const sx = x - 90, sy = y + 60; for (let j = 0; j < 7; j++) { const r = ((t * 70) % 34) + j * 34; if (r < 44 || r > 250) continue; ctx.save(); ctx.globalAlpha *= clamp(1.2 - r / 250); ctx.strokeStyle = C.b; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(sx, sy, r, 0.55, 1.25); ctx.stroke(); ctx.restore(); } o9mini(sx - 640 * 0.5, sy - 360 * 0.5, 640, () => G3.sat({ cam: [3.2, 1.2, 9], fov: 36, scale: 0.75, sun: [-0.5, 0.7, 0.6] })); const e = (t * 0.7) % 1; ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * e); circle(mixN(x + 60, sx + 36, e), mixN(y + 214, sy + 34, e), 11, C.a, 5); ctx.restore(); }
    if (i === 1) { const s4 = [[-130, 44], [-46, 26], [52, 30], [134, 56]]; s4.forEach(([dx, dy], j) => { const g = (t * 0.6 + j * 0.25) % 1, sx = x + dx, sy = y + dy + 14; line(sx, sy, x, y + 204, rgba(C.a, 0.45), 3); dot(mixN(sx, x, g), mixN(sy, y + 204, g), 7, C.a); ctx.save(); ctx.translate(sx, sy); ctx.fillStyle = '#e0a44c'; rrect(-11, -11, 22, 22, 4); ctx.fill(); ctx.fillStyle = '#3d6fd0'; ctx.fillRect(-36, -7, 21, 14); ctx.fillRect(15, -7, 21, 14); ctx.restore(); }); phone9(x, y + 214, 160, { t: t }); }
    if (i === 2) o9mini(x - 640 * 0.62, y + 150 - 360 * 0.62, W * 0.62, () => { ctx.save(); ctx.translate(0, 0); dish9({ dir: [-0.5, 0.75, 0.45], scale: 0.8, dx: 0, dy: -8 }); ctx.restore(); });
    ctx.restore(); line(x0 + 26, y + 304, x0 + w - 26, y + 304, 'rgba(190,215,255,.3)', 2); }, { edge: rgba(col, 0.85), lw: 2.5 }); say(T(n), x, y + 354, fitText(T(n), w - 40, 46), C.text, 'center', { shadow: 0 }); say(T(ch), x, y + 408, 30, col, 'center', { shadow: 0 }); }, 60, 0.5));
}

/* ------------------------------------------------------------------ d2 · decibels, a spectrum, three ways to put bits on a wave */
function o9can(t) { skyBack(t, { key: 6 }); }
function o9canTop(t) {
  const a = S('d2') - 0.05, d = cue('d2', 0), s = cue('d2', 1) - 0.3, m = cue('d2', 2) - 0.3, y = 96, h = 490, w = 372, card = (i, t0, fn) => { ghostCard(t, t0, X(228 + i * 412) - w / 2, y, w, h); rise(t, t0, () => { const x = X(228 + i * 412); glass(x - w / 2, y, w, h, { a: 0.82 }); fn(x); }, 40, 0.5); };
  card(0, a, (x) => { const v = 10 * Math.log10(O9R) * eio3(lin(t, d - 1.0, 1.4)); say(T('signal over noise'), x, y + 44, fitText(T('signal over noise'), w - 40, 34), C.text); ladder9(x - SX(HE ? 24 : 6), 540, 212, { lo: 0, hi: 3, at: v, w: HE ? 84 : 104, size: HE ? 28 : 30 }); });
  card(1, s, (x) => { say(T('a spectrum'), x, y + 44, 34, C.text); const g = K9.tone({ t: t, rate: 1, noise: 0.35 }), x0 = x - w / 2 + 26, W1 = w - 52, P = scope9(x0, 172, W1, 140, { t0: 0, t1: 119, v: 1.9, nx: 6, ny: 4, r: 12 }); P.arr(Array.from(g.x).slice(0, 120), GREY9, 3, { glow: 3 }); spec9(x0, 344, W1, 210, g, { fmax: 2500, lo: -50, hi: -8, p: eo3(lin(t, s + 0.3, 0.7)), grid: [], marks: [[1000, C.star]] }); });
  card(2, m, (x) => { const x0 = x - w / 2 + 24, W1 = w - 48, b = [1, 0, 1, 1]; ['am', 'fm', 'psk'].forEach((k, i) => { const yy = y + 34 + i * 148, u = lin(t, m + 0.25 + i * 0.3, 0.6); const P = scope9(x0, yy + 34, W1, 84, { t0: 0, t1: 4, v: 1.25, nx: 4, ny: 2, r: 10 }); P.fn((q) => (q < 4 ? K9.waveAt(k, b, q) : 0), MODCOL9[k], 5, { p: u, n: 700 }); say(k.toUpperCase(), X(228 + 824) - SX(w / 2 - 24), yy + 8, 36, MODCOL9[k], AL('left')); }); });
}

/* ------------------------------------------------------------------ d3 · what you need */
function o9school(t) { skyBack(t, { key: 2 }); }
function o9schoolTop(t) {
  const c = cue('d3', 0) - 0.35, x = 640, y = 336, w = 900, h = 330; rise(t, S('d3') + 0.02, () => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.022); ctx.shadowColor = 'rgba(0,3,12,.9)'; ctx.shadowBlur = 50 * K; ctx.shadowOffsetY = 18 * K; rrect(-w / 2, -h / 2, w, h, 10); ctx.fillStyle = '#f5f1e4'; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.clip(); for (let i = -14; i <= 14; i++) line(i * 34, -h / 2, i * 34, h / 2, 'rgba(70,120,190,.22)', 1.6); for (let i = -5; i <= 5; i++) line(-w / 2, i * 34, w / 2, i * 34, 'rgba(70,120,190,.22)', 1.6);
    const f = '1,000 × 1,000 = 1,000,000', z = 68, W1 = measure(f, F.SN(z)), p = lin(t, S('d3') + 0.35, Math.max(0.6, c - S('d3') + 0.35)); text(f.slice(0, Math.round(f.length * p)), -W1 / 2, 6, '#1c2f5c', F.SN(z), 'left'); ctx.restore(); }, 50, 0.5);
  rise(t, c, () => say(T('school math'), 640, 566, 56, C.star));
}
function o9wave(t) { skyBack(t, { key: 2 }); const a = cue('d3', 1) - 0.45; em9(-80, 330, 1460, 400, 120, { t: t, sp: 170, b: 0, p: eo3(lin(t, a, 0.9)), n: 14, fade: 60 }); }
function o9waveTop(t) {
  const a = cue('d3', 1), L = E('d3') - a, f = [0.10, 0.18, 0.285, 0.405].map((q) => a + q * L), sp = 170, xb = 120 + ((((f[2] * sp + 100 - 80 - 120) % 400) + 400) % 400); rise(t, a - 0.3, () => say(T('from chapter 8'), 640, 122, 34, C.ink2, 'center'));
  const it = [['f', 'frequency', C.star, f[1]], ['\u03bb', 'wavelength', C.b, f[2]], ['c', 'speed of light', C.c, f[3]]]; it.forEach(([s, n, col, t0], i) => rise(t, t0 - 0.2, () => { const x = X(250 + i * 390); text(s, x - SX(0), 512, col, 'italic 600 74px "STIX Two Text"', 'center'); say(T(n), x, 570, 38, C.text); }, 26, 0.4));
  const u = u01(t, f[2] - 0.1, 0.5); if (u > 0) { const x = xb + (t - f[2]) * sp; brace9(x, 182, x + 400, 182, u, C.b, { w: 6 }); } const v = u01(t, f[3] - 0.1, 0.5); if (v > 0) glowArrow(X(1030) - 100, 468, X(1030) - 100 + 200 * v, 468, C.c, 7);
}
function o9zero(t) { skyBack(t, { key: 2 }); }
function o9zeroTop(t) {
  const a = o9at('d3', 0.70), c = cue('d3', 2), full = '1,000,000', z = 168, w = measure(full, F.SN(z)), x0 = 640 - w / 2, u = lin(t, a + 0.4, c - a - 0.5), n = Math.floor(u * 6 + 1e-6); rise(t, a - 0.1, () => say(T('no logarithms'), 640, 118, 46, C.ink2)); rise(t, a, () => { let x = x0, k = 0; for (const ch of full) { const cw = measure(ch, F.SN(z)); const zr = ch === '0', on = zr && k < n; if (zr) k++; say(ch, x, 268, z, on ? C.star : zr ? '#8d98ad' : ch === '1' ? C.text : '#8d98ad', 'left', { shadow: on ? 34 : 14 }); if (on) badge(k, x + cw / 2, 384, 24, C.star); x += cw; } });
  rise(t, c - 0.25, () => { const s = dbs9(60); say(s, 640, 510, 120, C.c, 'center', { shadow: 34 }); });
}

/* ------------------------------------------------------------------ d4 · the deep-dive boxes, and the time it takes */
function o9four(x, y) {              // X(f) = integral of x(t) e^(-2 pi i f t) dt
  const p = [['X(f) = \u222b x(t) e', 40, 0], ['\u22122\u03c0ift', 26, -16], [' dt', 40, 0]], ws = p.map(([s, z]) => measure(s, F_MATH(z))); let q = x - ws.reduce((a, b) => a + b, 0) / 2; p.forEach(([s, z, dy], i) => { text(s, q, y + dy, C.text, F_MATH(z), 'left'); q += ws[i]; });
}
function o9deep(t) { skyBack(t, { key: 3 }); }
function o9deepTop(t) {
  const c = cue('d4', 0) - 0.3, k = cue('d4', 1) - 0.35, q = o9at('d4', 0.21), dim = lin(t, k, 0.5), w = 560, h = 400, y = 100; [['Fourier', C.c, c], ['correlation', C.e, q]].forEach(([n, col, t0], i) => { ghostCard(t, t0, X(330 + i * 620) - w / 2, y, w, h); rise(t, t0, () => { const x = X(330 + i * 620), x0 = x - w / 2; glass(x0, y, w, h, { a: 0.86, edge: rgba(C.e, 0.9), lw: 2.5 }); grp(1 - 0.62 * dim, () => { say(T(n), x, y + 48, 46, col);
    if (!i) { const m = 1 + 2 * Math.floor(clamp((t - t0 - 0.2) / 2.6) * 6), P = scope9(x0 + 30, y + 92, w - 60, 180, { t0: 0, t1: 2, v: 1.15, nx: 8, ny: 4 }); P.fn((u) => ((u % 1) < 0.5 ? 1 : -1) * Math.PI / 4, GREY9, 3, { a: 0.6, glow: 0 }); P.fn((u) => K9.sum('square', m, u), C.c, 6, { n: 600 }); o9four(x, y + 326); }
    else { const b = K9.buried({ n: 127, snr: -8, seed: 5, periods: 2 }); corr9(x0 + 30, y + 92, w - 60, 180, b, { top: 14, p: lin(t, t0 + 0.2, 1.0), peak: lin(t, t0 + 0.8, 0.3), col: C.e }); text('c[s] = \u2211 x[s + k] \u00b7 p[k]', x, y + 326, C.text, F_MATH(40), 'center'); } }); }, 40, 0.5); });
  rise(t, k, () => { const s = T('only if you want'); pill9('only if you want', 640, 300, C.e, { size: 60, fill: 'rgba(7,12,28,.95)' }); }, 24, 0.4);
}
function o9time(t) { skyBack(t, { key: 3 }); glass(98, 318, 1084, 144, { r: 30, a: 0.7 }); for (let i = 1; i < 3; i++) line(110 + i * 1060 / 3, 326, 110 + i * 1060 / 3, 454, 'rgba(190,215,255,.35)', 3); }
function o9timeTop(t) {
  const c = cue('d4', 2) - 0.4, L = E('d4') - c, e = c + 0.42 * L, x0 = 110, w = 1060, y = 330, h = 120, k = w / 3, seg = (i, p, col) => { const a = X(x0 + i * k), b = X(x0 + (i + p) * k); if (p <= 0) return; const l = Math.min(a, b) + 5, W1 = Math.max(2, Math.abs(b - a) - 10); ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 22 * K; const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, mix(col, '#ffffff', 0.25)); g.addColorStop(1, mix(col, '#0a1024', 0.35)); ctx.fillStyle = g; rrect(l, y, W1, h, Math.min(20, W1 / 2)); ctx.fill(); ctx.restore(); };
  const p = 2 * eo3(lin(t, c, 1.0)); seg(0, clamp(p), C.a); seg(1, clamp(p - 1), C.a); seg(2, eo3(lin(t, e, 0.6)), C.c); rise(t, c, () => { say(T('2 hours'), X(x0 + k), 210, 84, C.a, 'center', { shadow: 28 }); say(T('of study'), X(x0 + k), 512, 40, C.text); }); rise(t, e, () => { say(T('1 hour'), X(x0 + 2.5 * k), 210, 84, C.c, 'center', { shadow: 28 }); say(T('of practice'), X(x0 + 2.5 * k), 512, 40, C.text); }); rise(t, c, () => say(T('about'), X(x0 + 1.5 * k), 118, 38, C.ink2));
}

/* ------------------------------------------------------------------ d5 · the first question */
function o9ques(t) { skyBack(t, { key: 9 }); const a = S('d5'), m = cue('d5', 0) - 0.35, c = cue('d5', 1) - 0.1, z = 1 + 0.10 * io(t, a, DUR - a); ctx.save(); ctx.translate(640, 400); ctx.scale(z, z); ctx.translate(-640, -400); cable9(-20, 1300, 400, 158, { t: t, open: 1, front: t > c ? -260 + ((t - c) * 620) % 1800 : undefined, len: 330 }); const cl = 1 - eio3(lin(t, m, 0.9)); if (cl > 0) { ctx.save(); ctx.beginPath(); ctx.rect(-40, 200, 1360 * cl, 420); ctx.clip(); cable9(-40, 1330, 400, 159, { t: t, open: 0, sea: 0 }); const g = ctx.createLinearGradient(0, 241, 0, 559); [['#6d7fa6', 0], ['#33415f', 0.3], ['#18223c', 0.7], ['#0a1122', 1]].forEach(([q, s]) => g.addColorStop(s, q)); ctx.fillStyle = g; ctx.fillRect(-40, 241, 1380, 318); const q = ctx.createLinearGradient(0, 262, 0, 322); q.addColorStop(0, 'rgba(226,236,255,0)'); q.addColorStop(0.5, 'rgba(226,236,255,.50)'); q.addColorStop(1, 'rgba(226,236,255,0)'); ctx.fillStyle = q; ctx.fillRect(-40, 262, 1380, 60); ctx.restore(); } ctx.restore(); const qa = lin(t, a + 0.45, 0.5); if (qa > 0 && cl > 0) grp(1 - lin(t, m - 0.05, 0.3), () => qm(640, 404, 210, C.star, qa)); shade(0.35, 'top'); }
function o9quesTop(t) { rise(t, S('d5') + 0.1, () => say(T('Topic 1'), 640, 62, 34, C.star, 'center', { ls: '0.1em' })); rise(t, cue('d5', 0) - 0.3, () => { const s = T('What moves inside a cable?'); head(s, 640, 156, fit(s, 1130, 132)); }); }

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); FX9.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), T1 = S('T1') + 0.2, T2 = S('T2') + 0.2, T3 = S('T3') + 0.2;
    scene(t, 0, S('a1') - 0.1, keep(o9sat), use(o9satTop), { first: 1 });
    scene(t, S('a1') - 0.1, S('a2') - 0.05, keep(o9weak), use(o9weakTop));
    scene(t, S('a2') - 0.05, S('a3') - 0.05, keep(o9noise), use(o9noiseTop), { d: 0.5 });
    scene(t, S('a3') - 0.05, T1, keep(o9find), use(o9findTop), { d: 0.5 });
    const s1 = cue('b1', 1) - 0.45; scene(t, T1, s1, keep(o9img), use(o9imgTop));
    scene(t, s1, S('b3') - 0.1, keep((x) => o9pass(x)), use(o9passTop), { d: 0.45 });
    scene(t, S('b3') - 0.1, T2, keep(o9path), use(o9pathTop), { d: 0.5 });
    scene(t, T2, S('c2') - 0.15, keep(o9ask), use(o9askTop));
    const c1 = cue('c2', 1) - 0.45, c3 = cue('c3', 1) - 0.45, c6 = cue('c5', 1) - 1.05; scene(t, S('c2') - 0.15, c1, o9map, o9mapTop, { d: 0.45 });
    scene(t, c1, S('c3') - 0.1, o9cab, o9cabTop, { d: 0.4 });
    scene(t, S('c3') - 0.1, c3, o9samp, o9sampTop, { d: 0.4 });
    scene(t, c3, S('c4') - 0.1, o9err, o9errTop, { d: 0.35 });
    scene(t, S('c4') - 0.1, S('c5') - 0.02, o9freq, o9freqTop, { d: 0.4 });
    scene(t, S('c5') - 0.02, c6, o9corr, o9corrTop, { d: 0.4 });
    scene(t, c6, T3, o9mod, o9modTop, { d: 0.4 });
    const l = cue('d1', 1) - 0.75; scene(t, T3, l, o9two, o9twoTop);
    scene(t, l, S('d2') - 0.05, o9lean, o9leanTop, { d: 0.45 });
    scene(t, S('d2') - 0.05, S('d3') - 0.05, o9can, o9canTop, { d: 0.45 });
    const w = cue('d3', 1) - 0.5, z = o9at('d3', 0.70) - 0.3; scene(t, S('d3') - 0.05, w, o9school, o9schoolTop, { d: 0.45 });
    scene(t, w, z, o9wave, o9waveTop, { d: 0.45 });
    scene(t, z, S('d4') - 0.1, o9zero, o9zeroTop, { d: 0.45 });
    const h = cue('d4', 2) - 0.55; scene(t, S('d4') - 0.1, h, o9deep, o9deepTop, { d: 0.45 });
    scene(t, h, S('d5') - 0.1, o9time, o9timeTop, { d: 0.45 });
    scene(t, S('d5') - 0.1, DUR + 5, o9ques, o9quesTop);
    const keepTitle = (t0, t1, fn) => { if (t > t0 && t < t1) grp(Math.min(lin(t, t0, 0.3), 1 - lin(t, t1 - 0.25, 0.25)), fn); };      // a title that stays while the pictures under it change
    keepTitle(T3 + 0.2, S('d3') - 0.05, () => o9bar('BY THE END OF THE CHAPTER')); keepTitle(S('d3') + 0.1, S('d4') - 0.1, () => o9bar('WHAT YOU NEED'));
  }
});
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages(IMGS9)]); };
window.VIDEO = VIDEO;
