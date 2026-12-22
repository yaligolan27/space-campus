/* Chapter 10 opening video ("how do you see at night, and through clouds?"): the scenes, on hq.js, space3d.js and ch10_kit.js.
   Storyboard: courses/apollo/chapters/10-radar-and-sar/videos/plan.md (ch10_opening), drawn in the look of hq.js.
   Times come only from the timeline's rows and cue words. English strings go through T(), their Hebrew is in the block below; words, cards,
   lists and the chain follow reading order (X, RX, SX); maps, pictures of the ground, range axes and traces are never mirrored. Names here start with o10.
   The flood is drawn on a real photograph of fields and its radar look is computed; the port is one real place, by camera and by radar (assets/README.md). */
'use strict';
Object.assign(DICT, {
  'Chapter 10 · Radar and SAR': 'פרק 10 · מכ״ם ו-SAR', 'How do you see at night, and through clouds?': 'איך רואים בלילה, ודרך עננים?',
  'Day': 'יום', 'imaging satellite': 'לוויין צילום', 'the top of the cloud': 'החלק העליון של הענן', 'at night: nothing': 'בלילה: כלום', 'Next morning': 'למחרת בבוקר', 'in the dark': 'בחושך', 'through the cloud': 'דרך הענן', 'a few meters': 'מטרים בודדים', 'the flooded area': 'השטח המוצף',
  'radar satellite': 'לוויין מכ״ם', 'its own light': 'אור משלו', 'and back': 'וחוזר', 'a camera needs': 'מצלמה צריכה', 'sunlight': 'שמש', 'clear sky': 'שמיים נקיים', 'under cloud': 'מתחת לעננים', 'usually': 'בדרך כלל',
  'a picture?': 'תמונה?', 'how long did the echo take?': 'כמה זמן לקח להד?', 'echo time': 'זמן ההד', 'the image': 'התמונה',
  'Six topics': 'שישה נושאים', 'something is there': 'יש שם משהו', 'range: from echo time': 'טווח: מזמן ההד', 'direction: from the beam': 'כיוון: מהאלומה',
  'pulses': 'פולסים', '1 m': '1 מ׳', '15 km': '15 ק״מ', 'hundreds of km': 'מאות ק״מ', 'the antenna you would need': 'האנטנה שהיו צריכים',
  'mountains lean': 'הרים נוטים', 'calm water: black': 'מים שקטים: שחור', 'millimeters': 'מילימטרים',
  'BY THE END OF THE CHAPTER': 'בסוף הפרק', 'range from echo time': 'מרחק מזמן ההד', 'resolution from the beam': 'רזולוציה מהאלומה',
  'WHAT TO BRING': 'מה להביא', 'Chapter 8': 'פרק 8', 'Chapter 9': 'פרק 9', 'wavelength': 'אורך גל', 'active sensor': 'חיישן אקטיבי', 'bandwidth': 'רוחב סרט', 'correlation': 'קורלציה', 'a one-line reminder for each': 'שורת תזכורת לכל מושג',
  'about 2 hours': 'כשעתיים', 'reading and demos': 'טקסט והדגמות', 'practice tests': 'מבחני תרגול', 'Topic 1': 'נושא 1', 'an echo': 'הד'
});

/* ------------------------------------------------------------------ small things of this video */
const o10bar = (s) => { shade(0.6, 'top'); say(T(s), 640, 56, 32, C.star, 'center', { ls: '0.1em' }); };
function o10head(t, k, t0, sh) {        // the topic's sign and name at the reading-order start, the row of six numbers at the end
  shade(sh === undefined ? 0.9 : sh, 'top'); const q = T(LINK10[k].q), z = fitText(q, 610, 54); rise(t, t0, () => { link10(k, X(96), 84, 54, { t: t, glow: 1 }); say(q, X(174), 86, z, C.text, AL('left'), { shadow: 26 }); }, -20, 0.45);
  for (let i = 0; i < 6; i++) { const x = X(928 + i * 54), y = 52; if (i < 5) line(x + SX(20), y, x + SX(34), y, 'rgba(210,222,245,.7)', 4); badge(i + 1, x, y, i === k ? 21 : 17, LINK10[i].col, i <= k); }
}
function o10tick(t, t0, s, x, y, z, ok) {   // a mark and its words, in reading order; x = the mark
  rise(t, t0, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 20 * K; dot(x, y, z * 0.62, ok === false ? C.d : C.c); ctx.restore(); if (ok === false) crossMark(x, y, z / 26, C.onStar); else checkMark(x, y + 1, z / 24, C.onStar); say(T(s), x + SX(z * 0.95), y, z, C.text, AL('left'), { shadow: 30 }); });
}
function o10rain(t, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(205,225,255,.5)'; ctx.lineWidth = 2; ctx.lineCap = 'round'; const r = prng(12); ctx.beginPath(); for (let i = 0; i < 190; i++) { const x0 = r() * 1500 - 100, sp = 1250 + r() * 500, y = ((r() * 900 + t * sp) % 900) - 90, L = 26 + r() * 30; ctx.moveTo(x0 - y * 0.16, y); ctx.lineTo(x0 - (y + L) * 0.16, y + L); } ctx.stroke(); ctx.restore(); }

/* ------------------------------------------------------------------ S and A · the night falls, the river rises, the camera is blind */
function o10globe(t) {
  const n = cue('s1', 1) - 0.35, c = cue('s1', 2) - 0.4, night = io(t, n, 1.5), cl = io(t, c, 1.5), T0 = track10(41, 6, -20, 1, 0.012 * t), a = mixN(0.55, 2.62, night), sun = T0.m([0.25 * Math.sin(a), Math.cos(a), -Math.sin(a)]);
  skyBack(t, { key: 4 }); G3.earth({ cam: G3.add(T0.U, T0.m([-0.62, 0.42, 0])), look: G3.add(T0.U, T0.m([0.16, 0.05, 0])), up: T0.U, fov: 40, sun: sun, sky: false, clouds: mixN(0.12, 1.0, cl), amb: mixN(0.02, 0.07, cl), bloom: 0.25 }); vignette(0.35);
}
function o10globeTop(t) { shade(0.9, 'top'); rise(t, 0.15, () => say(T('Chapter 10 · Radar and SAR'), 640, 92, 34, C.star, 'center', { ls: '0.06em' })); rise(t, cue('s1', 0) - 0.2, () => { const s = T('How do you see at night, and through clouds?'); head(s, 640, 186, fit(s, 1130, 108)); }); }
const o10M = 3200;
function o10flood(t) {
  const r = cue('a1', 0) - 0.3, c = cue('a1', 1) - 0.5, z = o10M * (1 - 0.018 * (t - S('a1'))), lv = 0.03 + 0.97 * io(t, r, 2.6); flood10('light', 0, 0, W, H, z * 0.94, lv, { night: 0.5 }); o10rain(t, 0.9 * (1 - lin(t, c + 0.5, 0.8)));
  const u = io(t, c, 1.8); if (u > 0) cloud10(0, 0, W, H, 0.98, { night: 0.30 + 0.25 * Math.cos((t - c) * 2.2), dx: 14 * (t - c), edge: u < 1 ? mixN(-140, W + 320, u) : undefined }); vignette(0.4);
}
function o10floodTop(t) {
  const d = cue('a1', 2) - 0.9; [1, 2, 3].forEach((n, i) => rise(t, d + i * 0.42, () => { const x = X(400 + i * 240), y = 300; glass(x - 100, y - 78, 200, 156, { a: 0.86 }); say(T('Day'), x, y - 34, 34, C.ink2); text(String(n), x, y + 30, C.star, F.NUM(84)); }));
  grp(1 - lin(t, cue('a1', 1) - 0.4, 0.4), () => rise(t, S('a1') + 0.3, () => pill10('illustration', X(1130), 578, C.ink2, { size: 26 })));
}
function o10sat(t) {
  const n = cue('a2', 2) - 0.45, nt = io(t, n, 0.9), u = t - S('a2'); ctx.fillStyle = mix('#0c1836', '#040714', nt); ctx.fillRect(0, 0, W, H); if (nt > 0.02) grp(nt, () => skyBack(t, { key: 4 }));
  const P = FX10.ground({ cam: [0, 13, 34], look: [0, 6.6, 0], fov: 38, cloud: 1, csize: [130, 74], ch: 0.4, cz: -18, cnight: nt, coff: 0.0025 * u, night: 1 }), x = 640 + 9 * (u - 3.4), y = 150, g = P([(x - 640) / 34, 0, 2]); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const q = ctx.createLinearGradient(0, y, 0, g.y), a = mixN(0.24, 0.08, nt); q.addColorStop(0, rgba(C.flare, a)); q.addColorStop(1, rgba(C.flare, a * 0.35)); ctx.fillStyle = q; ctx.beginPath(); ctx.moveTo(x, y + 38); ctx.lineTo(g.x - 120, g.y); ctx.lineTo(g.x + 120, g.y); ctx.closePath(); ctx.fill(); ctx.restore(); ctx.save(); ctx.strokeStyle = C.flare; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(g.x, g.y, 120, 24, 0, 0, 7); ctx.stroke(); ctx.restore();
  G3.sat({ cam: [3.4, 1.5, 9], look: [0, 0, 0], fov: 36, scale: 0.6, dx: x - 640, dy: y - 360, sun: [-0.5, 0.7, 0.5], bloom: 0.15 }); return { x: x, y: y, g: g };
}
function o10satTop(t, s) {
  const c = cue('a2', 1) - 0.35, n = cue('a2', 2) - 0.45, p = u01(t, c, 0.5), nt = io(t, n, 0.9), cx = X(1040), cy = 316, r = 168; rise(t, cue('a2', 0) - 0.2, () => say(T('imaging satellite'), X(90), 92, fitText(T('imaging satellite'), 420, 46), C.text, AL('left'), { shadow: 26 }));
  if (p > 0) grp(p, () => mag10(s.g.x, s.g.y, 22, cx, cy, r * p, () => cloud10(cx - r, cy - r, 2 * r * 16 / 9, 2 * r, 1, { dx: 20 * (t - c), night: nt * 1.06, seed: 1 }), C.flare)); const w = 1 - lin(t, n, 0.3); if (w > 0) grp(w, () => rise(t, c + 0.15, () => pill10('the top of the cloud', cx, 545, C.flare, { size: 42, max: 400, ink: C.text }))); rise(t, n + 0.35, () => pill10('at night: nothing', cx, 545, C.d, { size: 44, max: 400 }));
}
function o10map(t) {
  const z = cue('a3', 3) - 0.55, p = io(t, z, 0.9), m = mixN(3000, 2700, lin(t, S('a3'), 8)); flood10('radar', 0, 0, W, H, m, 1, { cx: 0, cy: -60 }); floodMask10(0, 0, W, H, m, 1, '#4fb4f0', 0.95 * lin(t, cue('a3', 1) - 0.1, 0.7), { cx: 0, cy: -60 }); shade(0.35 * (1 - lin(t, S('a3') + 0.8, 1)), 'all'); shade(0.7, 'top'); return { m: m, p: p };
}
function o10mapTop(t, s) {
  rise(t, cue('a3', 0) - 0.2, () => { const q = T('Next morning'); head(q, X(70), 96, fit(q, 520, 104), C.star, AL('left')); }); const c = cue('a3', 1) - 0.1; rise(t, c + 0.2, () => pill10('the flooded area', X(560), 330, '#7cc9f5', { size: 40, ink: C.text }));
  const d = cue('a3', 2) - 0.2; o10tick(t, d, 'in the dark', X(690), 60, 40); o10tick(t, d + 1.0, 'through the cloud', X(690), 124, 40);
  const e = cue('a3', 3) - 0.5, p = u01(t, e, 0.55); if (p > 0) { const cx = X(1030), cy = 338, r = 160, px = W / s.m, mx = HE ? 600 : 794, my = HE ? 548 : 446; grp(p, () => mag10(mx, my, 20, cx, cy, r * p, () => flood10('radar', cx - r, cy - r, 2 * r, 2 * r, 64, 1, { cx: (mx - 640) / px, cy: -60 - (my - 360) / px, crisp: 1 }), C.star)); rise(t, e + 0.35, () => { const q = 5 * 2 * r / 64; brace10(cx - q / 2, cy + 40, cx + q / 2, cy + 40, 1, C.star, { w: 6, tick: 12 }); say(T('a few meters'), cx, 546, fitText(T('a few meters'), 440, 50), C.star, 'center', { shadow: 40 }); }); }
  rise(t, S('a3') + 0.6, () => pill10('illustration', X(150), 578, C.ink2, { size: 26 }));
}

/* ------------------------------------------------------------------ B · a satellite with its own light */
function o10radar(t) {
  const c = cue('b1', 1) - 0.25, z = 9.6 - 0.30 * (t - S('b1')) - 2.15 * Math.max(0, t - c), v = 15, ts = []; for (let k = 0; k < 6; k++) { const s = c + k * 1.55; if (t > s && t < s + 4.2) ts.push(t - s); }
  skyBack(t, { key: 4 }); return side10({ z: Math.max(-9, z), night: 1, cloud: 0.95, cnight: 0.80, coff: 0.003 * (t - S('b1')), taus: ts.length ? ts : [-1], v: v, beam: lin(t, c, 0.35), reveal: t > c ? 1 : 0, px: 250, h: 16, sx: -22, xa: -13, xb: 6, dx: 92, cam: [-2, 20, 43], look: [-3.4, 5.0, 0] });
}
function o10radarTop(t, s) {
  const x = s.S.x; rise(t, cue('b1', 0) - 0.15, () => say(T('radar satellite'), x + 185, s.S.y - 26, 46, C.text, 'left', { shadow: 26 })); const c = cue('b1', 1) - 0.1; rise(t, c, () => say(T('its own light'), x + 185, s.S.y + 34, 44, C.a, 'left', { shadow: 26 }));
  const e = cue('b1', 2) - 0.2; rise(t, e, () => { const p = s.P([10, 3.2, -9]); pill10('through the cloud', 985, 300, C.c, { size: 42, ink: C.text }); glowLine(880, 338, 770, 400, C.c, 4); }); rise(t, cue('b1', 3) - 0.2, () => say(T('and back'), 70, 330, 50, C.b, 'left', { shadow: 30 })); rise(t, S('b1') + 0.6, () => note10('height not to scale', 1130, 584));
}
function o10needs(t) {
  const a = S('b2') + 1.75, b = S('b2') + 2.85, n = io(t, a, 0.7) - io(t, b - 0.05, 0.6); port10('light', 0, 0, W, H, 40000 * (1 - 0.006 * (t - S('b2'))), { night: clamp(n) }); const u = io(t, b, 0.9); if (u > 0) cloud10(0, 0, W, H, u, { dx: 12 * t }); shade(0.75, 'top'); shade(0.30, 'all'); vignette(0.35);
}
function o10needsTop(t) {
  const a = S('b2') + 1.55, b = S('b2') + 2.65; rise(t, cue('b2', 0) - 0.2, () => { pill10('Chapter 8', X(150), 66, C.star, { size: 32 }); say(T('a camera needs'), X(262), 68, 46, C.text, AL('left'), { shadow: 26 }); }); [['sunlight', a, 0], ['clear sky', b, 1]].forEach(([s, c, i]) => o10tick(t, c, s, X(330 + i * 400), 330, 60, false));
}
function o10twothirds(t) { const T0 = track10(8, -40 + 5 * (t - S('b2')), 0, 1, 0); skyBack(t, { key: 3 }); G3.earth({ cam: G3.mul(T0.U, 4.4), look: [0, 0, 0], up: [0, 1, 0], fov: 29, sun: G3.add(T0.U, T0.m([0.35, 0, -0.45])), sky: false, clouds: 1.12, bloom: 0.22, dx: SX(230), dy: -18 }); }
function o10twothirdsTop(t) { const c = cue('b2', 1) - 0.3, x = X(90); rise(t, c, () => { text('2/3', x, 270, C.star, F.NUM(210), AL('left')); }); rise(t, c + 0.35, () => { say(T('under cloud'), x, 420, fitText(T('under cloud'), 460, 60), C.text, AL('left')); say(T('usually'), x, 490, 38, C.ink2, AL('left')); }); }
const o10bt = () => cue('b2', 2) - 1.55;
function o10both(t) {        // the port at night under cloud; the beam crosses it from west to east and the real radar picture stays
  const c = o10bt() + 0.35, u = io(t, c, 1.25), x = 60 + 1230 * u; port10('light', 0, 0, W, H, 39400, { night: 0.9 }); cloud10(0, 0, W, H, 0.93, { dx: 12 * t, night: 0.72 }); if (u > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, u >= 1 ? W : x, H); ctx.clip(); port10('radar', 0, 0, W, H, 39400); ctx.restore(); if (u < 1) { const g = ctx.createLinearGradient(x - 130, 0, x, 0); g.addColorStop(0, rgba(C.a, 0)); g.addColorStop(1, rgba(C.a, 0.6)); ctx.fillStyle = g; ctx.fillRect(x - 130, 0, 130, H); glowLine(x, 0, x, H, C.a, 7); } } shade(0.6, 'top');
}
function o10bothTop(t) { const c = cue('b2', 2) - 0.25; o10tick(t, c, 'in the dark', X(150), 76, 48); o10tick(t, c + 0.3, 'through the cloud', X(640), 76, 48); rise(t, c - 0.2, () => note10('a real radar picture', 1090, 584)); }
/* time becomes a picture: the trace of one row over the rows already written; the same range axis for both */
const o10R = { x: 90, w: 1100, y0: 296, h: 300, n: 44 };
function o10rows(t) { skyBack(t, { key: 2 }); const k = cue('b3', 1) - 0.4, a = 1 - lin(t, k, 0.4); if (a > 0) grp(a, () => { port10('radar', 0, 0, W, H, 39400); ctx.fillStyle = 'rgba(4,7,20,.45)'; ctx.fillRect(0, 0, W, H); }); }
function o10rowsTop(t) {
  const c = cue('b3', 0) - 0.15, k = cue('b3', 1) - 0.4, a = 1 - lin(t, k, 0.35), Q = o10R; if (a > 0) grp(a, () => { rise(t, S('b3') + 0.15, () => { const s = T('a picture?'), w = measure(s, F.SN(100)); say(s, 640, 330, 100, C.text, 'center', { shadow: 40 }); strikeOut(640 - w / 2 - 20, 640 + w / 2 + 20, 336, lin(t, c + 0.1, 0.4), C.d); }); });
  if (t < k) return; const w0 = k + 0.5, w1 = cue('b3', 2) - 0.2, e = cue('b3', 3) + 0.1, f = lin(t, w0, w1 - w0 - 0.2), q = lin(t, w1, e - w1), rows = t < w1 ? 0 : Math.pow(q, 1.35) * (Q.n - 1) + 0.999, r = Math.min(Q.n - 1, Math.floor(rows)), fr = t < w1 ? f : r >= Q.n - 1 && rows >= Q.n - 1 ? 1 : r < 6 ? rows - r : 1, nor = (i) => 0.30 + 0.52 * i / Q.n, hR = Q.h / Q.n; rise(t, k, () => {
    const g = scope10(Q.x - 14, 104, Q.w + 28, 164, { T: 1, now: fr, fn: radarRow10(nor(r)), col: C.b }); ctx.save(); rrect(Q.x, Q.y0, Q.w, Q.h, 6); ctx.fillStyle = 'rgba(8,14,32,.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,215,255,.35)'; ctx.lineWidth = 2; ctx.stroke(); ctx.clip(); ctx.imageSmoothingQuality = 'high'; const src = IMG.portSar, sh = 720 * 0.52 / Q.n; for (let i = 0; i <= r; i++) { const y = Q.y0 + Q.h - (i + 1) * hR, u = i === r ? fr : 1; ctx.drawImage(src, 0, 720 * (1 - nor(i)) - sh / 2, 1280 * u, sh, Q.x, y - 0.4, Q.w * u, hR + 0.8); } const y = Q.y0 + Q.h - (r + 0.5) * hR; if (r < Q.n - 1 || fr < 1) { glowLine(Q.x, y, Q.x + Q.w * fr, y, rgba(C.b, 0.9), 3); } ctx.restore(); if (fr < 1 && r < 6) { line(g.X(fr), g.y1, g.X(fr), y, 'rgba(255,255,255,.35)', 2); dot(Q.x + Q.w * fr, y, 6, '#ffffff'); }
  });
  const m = cue('b3', 3) - 0.25; if (t < m + 0.3) grp(1 - lin(t, m, 0.3), () => rise(t, k + 0.25, () => { const s = T('how long did the echo take?'); say(s, 640, 62, fitText(s, 900, 48), C.b, 'center', { shadow: 26 }); })); rise(t, m + 0.15, () => say(T('the image'), 640, 62, 56, C.text, 'center', { shadow: 26 })); rise(t, k + 0.7, () => { const s = T('echo time'); say(s, Q.x + Q.w - 6, 128, 30, C.ink2, 'right', { w: 600 }); });
}

/* ------------------------------------------------------------------ C · six topics */
function o10chain(t) { port10('radar', 0, 0, W, H, 30000, { cx: -3000, cy: 1500 }); shade(0.80, 'all'); vignette(0.5); }
function o10chainTop(t) { const c = S('T1') + 0.25; rise(t, S('T1') + 0.1, () => { const s = T('Six topics'); head(s, 640, 150, 120); }); chain10(372, 122, 1158, { t: t, r: 54, R: 74, p: lin(t, c, 1.7), num: 1 }); }
const o10D = { x: 176, y: 440, px: 930, py: 236, v: 400 };
function o10dish(t) { skyBack(t, { key: 5 }); const g = ctx.createLinearGradient(0, 520, 0, H); g.addColorStop(0, '#16243c'); g.addColorStop(1, '#070c18'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 556); for (let i = 0; i <= 32; i++) ctx.lineTo(i * 40, 556 - 10 * Math.sin(i * 0.5) - 8 * Math.sin(i * 0.23 + 1)); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill(); }
function o10dishTop(t) {
  const t0 = cue('c1', 1) - 0.35, Q = o10D, a = Math.atan2(Q.py - Q.y, Q.px - Q.x), d = cue('c1', 3) - 0.3, r = cue('c1', 2) - 0.25; o10head(t, 0, t0 + 0.1); const pr = t0 + 0.55, f = [Q.x + 0.32 * 150 * Math.cos(a), Q.y + 0.32 * 150 * Math.sin(a)], D = Math.hypot(Q.px - f[0], Q.py - f[1]), per = 2 * D / Q.v + 0.25;
  const u = u01(t, d, 0.6); if (u > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const L = (D + 210) * u, g = ctx.createRadialGradient(f[0], f[1], 10, f[0], f[1], L); g.addColorStop(0, rgba(C.a, 0.6)); g.addColorStop(1, rgba(C.a, 0.05)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(f[0], f[1]); ctx.arc(f[0], f[1], L, a - 0.085, a + 0.085); ctx.closePath(); ctx.fill(); ctx.restore(); line(f[0], f[1], f[0] + 420, f[1], 'rgba(230,238,255,.55)', 3); ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(f[0], f[1], 250, a * u, 0); ctx.stroke(); ctx.restore(); }
  for (let k = 0; k < 3; k++) echoRun10(t - pr - k * per, { x: f[0], y: f[1], v: Q.v, a0: a - 0.30, a1: a + 0.30, far: 980, targets: [{ x: Q.px, y: Q.py, amp: 1 }] }); dish10(Q.x, Q.y, 150, a, { tx: Math.max(0, 1 - ((t - pr) % per) * 2.5) }); rise(t, t0 + 0.2, () => plane10(Q.px + 42 - 5 * (t - t0), Q.py, 178)); o10there(t, t0, pr, Q);
  const p = u01(t, r, 0.7); if (p > 0) { const n = [Math.sin(a), -Math.cos(a)], o = -64; ctx.save(); brace10(f[0] - n[0] * o, f[1] - n[1] * o, Q.px - n[0] * o - 60, Q.py - n[1] * o + 16, p, C.b, { w: 5 }); ctx.restore(); rise(t, r + 0.1, () => { const s = T('range: from echo time'); say(s, 1215, 470, fitText(s, 640, 48), C.b, 'right', { shadow: 26 }); }); } rise(t, d + 0.1, () => { const s = T('direction: from the beam'); say(s, 1215, 545, fitText(s, 640, 48), C.a, 'right', { shadow: 26 }); });
}
function o10there(t, t0, pr, Q) { const h = pr + Math.hypot(Q.px - Q.x, Q.py - Q.y) / Q.v, a = lin(t, h, 0.3) * (1 - lin(t, cue('c1', 2) - 0.4, 0.3)); if (a > 0) grp(a, () => { ctx.save(); ctx.strokeStyle = C.star; ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; ctx.lineWidth = 5; ctx.setLineDash([16, 11]); ctx.beginPath(); ctx.ellipse(Q.px + 20, Q.py, 142, 66, 0, 0, 7); ctx.stroke(); ctx.restore(); say(T('something is there'), Q.px + 20, 346, fitText(T('something is there'), 460, 46), C.star, 'center', { shadow: 26 }); }); }
/* pulses: the trace above, the same distances below; a target's echo is written exactly over the target (range = half the way of the wave) */
const o10P = { x0: 96, per: 520, T: 1.0, y: 500 };
function o10pulse(t) { skyBack(t, { key: 6 }); }
function o10pulseTop(t) {
  const Q = o10P, t0 = S('c2') - 0.05, p = cue('c2', 1) - 0.3, b = cue('c2', 2) - 0.25, g = cue('c2', 3) - 0.25, e = cue('c2', 4) - 1.75, a = 1 - lin(t, e - 0.05, 0.3); if (a <= 0) return;
  grp(a, () => { const x = Q.x0 - 14, w = 1110, mid = 400, far = Q.per + 236, sc = 1 / (w - 28), T0 = (q) => q * sc, ev = T0(Q.per), tx = T0(84), sweep = 330, now = (t - p) * sweep * sc, E = [{ t: T0(mid), amp: 0.62, w: T0(26) }, { t: ev + T0(mid), amp: 0.62, w: T0(26) }, { t: T0(far), amp: 0.42, w: T0(26), col: C.d }];
    let X0; rise(t, t0 + 0.05, () => { X0 = scope10(x, 170, w, 214, { T: 1, now: t < p ? 0.0001 : now, tx: tx, every: ev, blind: lin(t, b, 0.35), echoes: E, noise: 0.04 }).X; }); if (!X0) return; rise(t, p, () => say(T('pulses'), X0(tx / 2) + 56, 206, 40, C.a, 'left')); 
    ctx.save(); ctx.beginPath(); ctx.rect(0, 404, W, 196); ctx.clip(); const f = [Q.x0 + 6, Q.y]; for (let k = 0; k < 3; k++) { const q = (now - k * ev); if (q > 0) echoRun10(q / sc / 330, { x: f[0], y: f[1], v: 660, a0: -0.12, a1: 0.12, far: 1250, targets: [{ x: X0(T0(mid)), y: Q.y, amp: 0.9, spread: 0.3 }, { x: X0(T0(far)), y: Q.y, amp: 0.6, spread: 0.3, col: C.d }] }); } ctx.restore();
    const bz = lin(t, b, 0.35); if (bz > 0) { ctx.fillStyle = rgba(C.d, 0.20 * bz); ctx.fillRect(X0(0), 400, X0(tx) - X0(0), 170); } dish10(Q.x0 - 30, Q.y, 66, 0, { tx: now > 0 && (now % ev) < tx ? 1 : 0 }); rise(t, t0 + 0.15, () => { plane10(X0(T0(mid)), Q.y, 92); plane10(X0(T0(far)), Q.y, 74); }, 0);
    rise(t, b, () => say(T('blind zone'), X0(0) + 2, 578, 40, C.d, 'left', { shadow: 30 })); if (t > g) { const gx = X0(T0(far) - ev), u = u01(t, g, 0.7); ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 5; ctx.setLineDash([9, 8]); ctx.shadowColor = C.d; ctx.shadowBlur = 10 * K; ctx.globalAlpha *= u; ctx.beginPath(); for (let i = -30; i <= 30; i++) { const v = 368 - 74 * Math.exp(-Math.pow(i / 17.5, 2)); i > -30 ? ctx.lineTo(gx + i, v) : ctx.moveTo(gx + i, v); } ctx.stroke(); ctx.setLineDash([]); ctx.restore(); ctx.save(); ctx.globalAlpha *= u; plane10(gx, Q.y, 74); ctx.restore(); ctx.save(); ctx.strokeStyle = C.d; ctx.setLineDash([7, 7]); ctx.lineWidth = 3.5; ctx.globalAlpha *= u; rrect(gx - 52, Q.y - 34, 104, 62, 12); ctx.stroke(); ctx.restore(); rise(t, g + 0.2, () => { say(T('ghost'), gx, 438, 40, C.d, 'center', { shadow: 30 }); }); const xb = X0(T0(far)) - 60; glowArrow(xb, Q.y - 64, xb + (gx + 70 - xb) * u, Q.y - 64, C.d, 5); }
  });
}
function o10fade(t) { skyBack(t, { key: 6 }); }
function o10fadeTop(t) { const t0 = cue('c2', 4) - 1.8, y = 500, x0 = 130, u = 330; dish10(x0, y, 100, 0, {}); [1, 2, 3].forEach((n, i) => rise(t, t0 + 0.02 + i * 0.30, () => { const x = x0 + u * n, h = 270 / Math.pow(n, 4); plane10(x, y, 120); const g = ctx.createLinearGradient(0, 430 - h, 0, 430); g.addColorStop(0, C.b); g.addColorStop(1, rgba(C.b, 0.35)); ctx.save(); ctx.shadowColor = C.b; ctx.shadowBlur = 16 * K; ctx.fillStyle = g; ctx.fillRect(x - 38, 430 - h, 76, Math.max(3, h)); ctx.restore(); say(n === 1 ? '1' : '1/' + Math.pow(n, 4), x + (n === 1 ? 84 : 0), n === 1 ? 190 : 430 - h - 38, 46, C.b); say(ltr('×' + n), x, 566, 34, C.ink2); })); rise(t, cue('c2', 4) - 0.25, () => { ctx.save(); ctx.shadowColor = '#000'; ctx.shadowBlur = 30 * K; text(ltr('1 / R⁴'), 960, 268, C.star, F_SYM.replace('30px', '110px'), 'center'); ctx.restore(); }); }
/* resolution: a longer antenna, a narrower beam, two points 1 m apart part from one another; then the length it takes, true to scale on the port */
function o10res(t) { skyBack(t, { key: 7 }); }
function o10resTop(t) {
  const c = cue('c3', 1) - 0.3, g = cue('c3', 1) + 0.9, u = io(t, g, 1.7), L = mixN(70, 520, u), y0 = 190, y1 = 470, s = 54, half = mixN(300, 34, Math.pow(u, 0.55)), x = 640; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const q = ctx.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, rgba(C.a, 0.45)); q.addColorStop(1, rgba(C.a, 0.14)); ctx.fillStyle = q; const pt = [x - s, x + s]; ctx.beginPath(); ctx.moveTo(x - L / 2, y0); ctx.lineTo(x + L / 2, y0); ctx.lineTo(x + half, y1); ctx.lineTo(x - half, y1); ctx.closePath(); ctx.fill(); ctx.restore(); line(120, y1 + 8, 1160, y1 + 8, 'rgba(190,215,255,.35)', 3);
  o10ant(x, y0 - 8, L); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; pt.forEach((z) => dot(z, y1, 11, C.starHot)); ctx.restore(); rise(t, c, () => { brace10(pt[0], y1 + 34, pt[1], y1 + 34, 1, C.star, { tick: 10 }); say(T('1 m'), x, y1 + 78, 54, C.star, 'center', { shadow: 24 }); }); const f = (z) => pt.reduce((k, a) => k + Math.exp(-Math.pow((z - a) / (half * 0.72), 2)), 0); let mx = 1; for (let i = -120; i <= 120; i++) mx = Math.max(mx, f(x + i * 4)); ctx.save(); const col = mix(C.d, C.c, u); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.shadowColor = col; ctx.shadowBlur = 12 * K; ctx.beginPath(); for (let i = -130; i <= 130; i++) { const z = x + i * 4, v = y1 - 26 - 88 * f(z) / mx; i > -130 ? ctx.lineTo(z, v) : ctx.moveTo(z, v); } ctx.stroke(); ctx.restore();
  rise(t, c + 0.5, () => { glowArrow(196, y0, 196, y1 - 8, C.ink2, 4); say(T('hundreds of km'), 224, (y0 + y1) / 2 - 20, fitText(T('hundreds of km'), 230, 38), C.ink2, 'left', { w: 600 }); }); rise(t, S('c3') + 0.4, () => note10('not to scale', 1130, 580));
}
function o10ant(x, y, L) { ctx.save(); ctx.shadowColor = C.a; ctx.shadowBlur = 16 * K; const g = ctx.createLinearGradient(0, y - 12, 0, y + 10); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#8fa2c4'); ctx.fillStyle = g; rrect(x - L / 2, y - 8, L, 18, 4); ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = '#5d6d90'; ctx.lineWidth = 2; for (let i = 1; i < L / 26; i++) line(x - L / 2 + i * 26, y - 8, x - L / 2 + i * 26, y + 10, '#5d6d90', 2); ctx.restore(); }
function o10long(t) { port10('radar', 0, 0, W, H, 40000); shade(0.25, 'all'); shade(0.8, 'top'); }
function o10longTop(t) { const p = u01(t, cue('c3', 2) - 0.45, 0.8), L = 480 * p, x = 250, y = 330; if (p > 0) { o10ant(x + L / 2, y, L * 1.0); ctx.save(); ctx.shadowColor = '#000'; ctx.shadowBlur = 20 * K; brace10(x, y + 44, x + L, y + 44, 1, C.star, { w: 6 }); ctx.restore(); rise(t, cue('c3', 2) - 0.15, () => { say(T('15 km'), x + 240, y + 122, 110, C.star, 'center', { shadow: 50 }); }); rise(t, cue('c3', 2) + 0.35, () => say(T('the antenna you would need'), x + 240, y - 58, fitText(T('the antenna you would need'), 620, 42), C.text, 'center', { shadow: 40 })); } }
/* the synthetic aperture: the longer the way flown, the sharper the real picture gets along the flight */
function o10synP(t) { return io(t, S('c4') + 0.35, 2.9); }
function o10syn(t) { skyBack(t, { key: 7 }); const p = o10synP(t), L = 6.15 * Math.pow(750 / 6.15, p), az = Math.min(3830, K10.azRes(L)); ctx.save(); ctx.beginPath(); ctx.rect(300, 0, 980, H); ctx.clip(); port10('radar', 300, 0, 980, H, 26000, { az: Math.exp(Math.round(Math.log(az) * 7) / 7), cx: -1600, cy: 700 }); const g = ctx.createLinearGradient(300, 0, 420, 0); g.addColorStop(0, 'rgba(6,10,26,1)'); g.addColorStop(1, 'rgba(6,10,26,0)'); ctx.fillStyle = g; ctx.fillRect(300, 0, 130, H); ctx.restore(); }
function o10synTop(t) { synth10(150, 184, 560, 0, 0, o10synP(t), { n: 11, s: 88 }); const y = 560 - 376 * o10synP(t); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(160, 0, 1000, 0); g.addColorStop(0, rgba(C.a, 0.42)); g.addColorStop(1, rgba(C.a, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(164, y); ctx.lineTo(1100, y - 120); ctx.lineTo(1100, y + 120); ctx.closePath(); ctx.fill(); ctx.restore(); o10head(t, 3, S('c4') - 0.1); }
function o10lean(t) { const c = S('c5') + 1.0, l = cue('c5', 1) - 0.3, z = 13400, o = { cx: -900, cy: -100 }, le = io(t, l, 1.3); if (t < c + 0.8) sar10('light', 0, 0, W, H, z, o); const u = io(t, c, 0.7); if (u > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * u, H); ctx.clip(); sar10('radar', 0, 0, W, H, z, Object.assign({ lean: le }, o)); ctx.restore(); if (u < 1) glowLine(W * u, 0, W * u, H, C.a, 7); } const at = (i, j, h) => [640 + ((i - 320) * 25 - (h || 0) / Math.tan(35 * D2R) * le - o.cx) * W / z, 360 + ((j - 180) * 25 + o.cy) * W / z]; return { at: at, le: le }; }
function o10leanTop(t, s) { o10head(t, 4, S('c5') - 0.1); const l = cue('c5', 1) - 0.3, k = cue('c5', 2) - 1.25, a = 1 - lin(t, k - 0.1, 0.3); if (a > 0) grp(a, () => rise(t, l + 0.05, () => { [250, 470].forEach((y) => glowArrow(420, y, 420 - 230 * s.le - 1, y, C.b, 11)); say(T('mountains lean'), 640, 575, 50, C.b, 'center', { shadow: 50 }); })); if (t > k) { const q = s.at(452, 236), p = u01(t, k, 0.5); ctx.save(); ctx.strokeStyle = C.ice; ctx.shadowColor = C.ice; ctx.shadowBlur = 20 * K; ctx.lineWidth = 6; ctx.globalAlpha *= p; ctx.beginPath(); ctx.ellipse(q[0], q[1], 200 + 60 * (1 - p), 134 + 50 * (1 - p), 0, 0, 7); ctx.stroke(); ctx.restore(); rise(t, k + 0.1, () => say(T('calm water: black'), q[0], q[1], fitText(T('calm water: black'), 330, 42), C.ice, 'center', { shadow: 8 })); } rise(t, S('c5') + 1.6, () => { pill10('computed radar picture', X(1066), 126, C.ink2, { size: 26 }); ctx.setLineDash([10, 10]); line(80, 190, 80, 600, 'rgba(220,232,255,.6)', 3); ctx.setLineDash([]); satTop10(80, 360, 96); }); }
function o10fr(t) { const c = S('c6') + 1.4, u = io(t, c, 2.6); ctx.fillStyle = '#060a1a'; ctx.fillRect(0, 0, W, H); fringe10(0, 0, W, H, { up: Math.round(7 * u * 6) / 6 + 0.01 }); const g = ctx.createLinearGradient(0, 330, 0, 640); g.addColorStop(0, 'rgba(6,10,26,0)'); g.addColorStop(0.5, 'rgba(6,10,26,.86)'); g.addColorStop(1, 'rgba(6,10,26,1)'); ctx.fillStyle = g; ctx.fillRect(0, 330, W, 400); volcano10(130, 330, 1020, 285, { up: u, magma: 1 }); }
function o10frTop(t) { o10head(t, 5, S('c6') - 0.1, 1); const c = cue('c6', 1) - 0.3, q = u01(t, S('c6') + 1.5, 2.2); if (q > 0) [[430, 474], [530, 424], [750, 424], [850, 474]].forEach(([x, y]) => glowArrow(x, y, x, y - 62 * q, C.star, 8)); rise(t, c, () => { const s = T('millimeters'); say(s, 640, 222, fitText(s, 620, 100), C.text, 'center', { shadow: 70 }); }); }

/* ------------------------------------------------------------------ D · what you will be able to do; into topic 1 */
function o10calc(t) { skyBack(t, { key: 3 }); }
function o10calcTop(t) {
  const c1 = cue('d1', 1) - 0.35, c2 = cue('d1', 1) + (cue('d1', 2) - cue('d1', 1)) * 0.40; const box = (i) => RX(60 + i * 590, 570), y0 = 120, h = 460; ghostCard(t, c2, box(1), y0, 570, h);
  rise(t, Math.min(c1, S('T2') + 0.6), () => { const x = box(0); clipCard(x, y0, 570, h, () => { const f = dish10(x + 88, y0 + 236, 96, -0.24, {}), px = x + 452, py = y0 + 134, u = t - c1, d = Math.hypot(px - f[0], py - f[1]), a = Math.atan2(py - f[1], px - f[0]), per = 2 * d / 300 + 0.2; [0, 1, 2, 3].forEach((k) => echoRun10(u - k * per, { x: f[0], y: f[1], v: 300, a0: a - 0.24, a1: a + 0.24, far: 560, targets: [{ x: px, y: py, spread: 0.36 }] })); plane10(px + 20, py, 116); rise(t, c1 + 0.2, () => text(ltr('R = c·t / 2'), x + 345, y0 + 318, C.star, F_SYM.replace('30px', '66px'), 'center')); const s = T('range from echo time'); say(s, x + 285, y0 + 410, fitText(s, 520, 42), C.text); }); });
  rise(t, c2, () => { const x = box(1); clipCard(x, y0, 570, h, () => { const cx = x + 285, u = 0.5 - 0.5 * Math.cos((t - c2) * 1.7), L = mixN(70, 230, u), hw = mixN(170, 42, u), a = y0 + 82, b = y0 + 330; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(0, a, 0, b); g.addColorStop(0, rgba(C.a, 0.55)); g.addColorStop(1, rgba(C.a, 0.16)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(cx - L / 2, a); ctx.lineTo(cx + L / 2, a); ctx.lineTo(cx + hw, b); ctx.lineTo(cx - hw, b); ctx.closePath(); ctx.fill(); ctx.restore(); o10ant(cx, a - 10, L); line(x + 40, b + 4, x + 530, b + 4, 'rgba(190,215,255,.4)', 3); brace10(cx - hw, b + 26, cx + hw, b + 26, 1, C.c, { tick: 10 }); const s = T('resolution from the beam'); say(s, cx, y0 + 410, fitText(s, 520, 42), C.text); }); });
}
const o10V = { m: 12000, cx: 250, cy: 1125 };        // the same computed land; the words point at places checked in the height map: a slope of 13 to 19 degrees, one of 57 (steeper than the wave, 35), and ground hidden behind the ridge
function o10read(t) { sar10('radar', 0, 0, W, H, o10V.m, { cx: o10V.cx, cy: o10V.cy }); }
function o10readTop(t) {
  const a = cue('d1', 2), b = cue('d1', 3), c0 = a + (b - a) * 0.30, s = (b - c0) / 3.05, W0 = [['shadow', C.d], ['foreshortening', C.a], ['layover', C.b], ['brightness', C.star]], P0 = o10pts(t); W0.forEach(([w, col], i) => { const q = P0[i], u = lin(t, i === 3 ? b - 0.25 : c0 + i * s - 0.15, 0.7); call10(q[0], q[1], q[2], q[3], w, col, u, q[4], 44); }); rise(t, a, () => pill10('computed radar picture', 1085, 584, C.ink2, { size: 26 }));
}
function o10pts() { return [[500, 106, 590, 214, 'left'], [120, 290, 190, 462, 'left'], [208, 234, 330, 340, 'left'], [1150, 250, 1000, 402, 'center']]; }
function o10bring(t) { skyBack(t, { key: 5 }); }
function o10bringTop(t) {
  const c = [cue('d2', 0) - 1.3, cue('d2', 1) - 1.35], r = cue('d2', 2) - 0.25, y0 = 118, h = 372, items = [[['wavelength', C.a], ['active sensor', C.c]], [['bandwidth', C.a], ['correlation', C.c], ['phase', C.e]]], ws = [470, 670], xs = [50, 540];
  [0, 1].forEach((i) => { const w = ws[i], x = RX(xs[i], w); ghostCard(t, c[i], x, y0, w, h); rise(t, c[i], () => { clipCard(x, y0, w, h, () => { pill10(i ? 'Chapter 9' : 'Chapter 8', x + w / 2, y0 + 48, C.star, { size: 32 }); const n = items[i].length; items[i].forEach(([s, col], k) => { const cx = X(xs[i] + w * (k + 0.5) / n), cw = w / n, cy = y0 + 180, d = c[i] + 0.35 + k * 0.42; rise(t, d, () => { o10ico(t, i * 2 + k, cx, cy, Math.min(cw - 36, 190), col); say(T(s), cx, y0 + 300, fitText(T(s), cw - 26, 36), col); }); }); }); }); });
  rise(t, r, () => pill10('a one-line reminder for each', 640, 548, C.star, { size: 38, max: 900, ink: C.text }));
}
function o10ico(t, k, x, y, w, col) {
  const h = w / 2; if (k === 0) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.shadowColor = col; ctx.shadowBlur = 10 * K; ctx.beginPath(); for (let i = 0; i <= 80; i++) { const u = i / 80, v = y + 12 - 38 * Math.sin((u * 2 - t * 0.5) * 2 * Math.PI); i ? ctx.lineTo(x - h + w * u, v) : ctx.moveTo(x - h, v); } ctx.stroke(); ctx.restore(); brace10(x - w / 4, y - 54, x + w / 4, y - 54, 1, C.text, { w: 4, tick: 9 }); say('λ', x, y - 82, 36, C.text); }
  if (k === 1) { satIcon10(x - h * 0.55, y - 44, 84, { tx: 1 }); const u = (t * 0.55) % 1, a = Math.PI * 0.27, S0 = [x - h * 0.42, y - 30], D = [x + h * 0.55, y + 62], d = Math.hypot(D[0] - S0[0], D[1] - S0[1]); line(x - h, y + 64, x + h, y + 64, '#7f9a6a', 6); const g = Math.atan2(D[1] - S0[1], D[0] - S0[0]); if (u < 0.5) front10(S0[0], S0[1], d * u * 2, g - 0.4, g + 0.4, C.a, 1, 8); else front10(D[0], D[1], d * (u * 2 - 1), g + Math.PI - 0.5, g + Math.PI + 0.5, C.b, 1, 8); }
  if (k === 2) { const n = 9, s = w / n; for (let i = 0; i < n; i++) { const on = i > 1 && i < 7, v = on ? 74 : 12; ctx.fillStyle = on ? col : 'rgba(150,175,220,.4)'; ctx.fillRect(x - h + i * s + 3, y + 50 - v, s - 6, v); } brace10(x - h + 2 * s, y - 48, x - h + 7 * s, y - 48, 1, C.text, { w: 4, tick: 9 }); say('B', x, y - 78, 36, C.text); }
  if (k === 3) { const Q = 22, c = (t * 0.45 % 1) * 2 - 1; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.shadowColor = col; ctx.shadowBlur = 10 * K; ctx.beginPath(); for (let i = -60; i <= 60; i++) { const u = i / 60, v = y + 40 - 100 * Math.pow(K10.sinc(u * Q * 0.5), 2) - 3; i > -60 ? ctx.lineTo(x + u * h, v) : ctx.moveTo(x - h, v); } ctx.stroke(); ctx.restore(); dot(x + c * h, y + 40 - 100 * Math.pow(K10.sinc(c * Q * 0.5), 2) - 3, 7, '#ffffff'); }
  if (k === 4) phase10(x, y - 6, Math.min(70, h), t * 1.9, {});
}
function o10hours(t) { skyBack(t, { key: 2 }); }
function o10hoursTop(t) { const c = cue('d3', 0) - 0.3, p = cue('d3', 1) - 0.3; rise(t, c, () => { clockFace(X(360), 262, 128, 7200 * io(t, c, 2.0), {}); const s = T('about 2 hours'); say(s, X(360), 456, fitText(s, 520, 64), C.star); say(T('reading and demos'), X(360), 530, 38, C.ink2); }); rise(t, p, () => { const x = X(900), w = 300, y = 134; glass(x - w / 2, y, w, 260, { a: 0.9 }); [0, 1, 2].forEach((i) => { const u = lin(t, p + 0.25 + i * 0.22, 0.25); circle(X(806), y + 62 + i * 68, 20, 'rgba(190,215,255,.6)', 3.5); if (u > 0) grp(u, () => checkMark(X(806), y + 63 + i * 68, 1.9, C.c)); line(X(846), y + 62 + i * 68, X(1010 - i * 24), y + 62 + i * 68, 'rgba(200,215,245,.55)', 9); }); const s = T('practice tests'); say(s, x, 456, fitText(s, 480, 52), C.text); }); }
function o10last(t) { o10dish(t); }
function o10lastTop(t) {
  const t0 = o10lt(), Q = { x: 210, y: 420, px: 1010, py: 330 }, a = Math.atan2(Q.py - Q.y, Q.px - Q.x), f = [Q.x + 0.32 * 190 * Math.cos(a), Q.y + 0.32 * 190 * Math.sin(a)], D = Math.hypot(Q.px - f[0], Q.py - f[1]), e = cue('d3', 2) - 0.15, v = 2 * D / (e + 1.15 - t0 - 0.35);
  rise(t, t0 + 0.05, () => say(T('Topic 1'), 640, 84, 36, C.star, 'center', { ls: '0.08em' })); rise(t, t0 + 0.15, () => { const s = T('The radar principle'); head(s, 640, 178, fit(s, 1000, 128)); }); [0, 1].forEach((k) => echoRun10(t - t0 - 0.35 - k * (e + 1.45 - t0), { x: f[0], y: f[1], v: v, a0: a - 0.34, a1: a + 0.34, far: 1180, targets: [{ x: Q.px, y: Q.py }] })); dish10(Q.x, Q.y, 190, a, { tx: Math.max(0, 1 - (t - t0 - 0.35) * 2, lin(t, e + 1.0, 0.2)) }); rise(t, t0, () => plane10(Q.px + 44, Q.py, 190), 0); rise(t, e, () => { const s = T('an echo'); say(s, 640, 520, 80, C.b, 'center', { shadow: 40 }); });
}
const o10lt = () => cue('d3', 1) + (cue('d3', 2) - cue('d3', 1)) * 0.36;

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); FX10.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), T1 = S('T1') + 0.05, T2 = S('T2') + 0.1, D = { d: 0.45 };
    scene(t, 0, S('a1') - 0.1, o10globe, o10globeTop, { first: 1 });
    scene(t, S('a1') - 0.1, S('a2') - 0.1, o10flood, o10floodTop);
    scene(t, S('a2') - 0.1, S('a3') - 0.1, keep(o10sat), use(o10satTop));
    scene(t, S('a3') - 0.1, S('b1') - 0.05, keep(o10map), use(o10mapTop));
    scene(t, S('b1') - 0.05, S('b2') - 0.05, keep(o10radar), use(o10radarTop));
    const g = cue('b2', 1) - 0.65; scene(t, S('b2') - 0.05, g, o10needs, o10needsTop, D);
    scene(t, g, o10bt(), o10twothirds, o10twothirdsTop, D);
    scene(t, o10bt(), S('b3') - 0.05, o10both, o10bothTop, D);
    scene(t, S('b3') - 0.05, T1, o10rows, o10rowsTop, D);
    const c1 = cue('c1', 1) - 0.4, r = cue('c2', 4) - 1.85, l = cue('c3', 2) - 0.6; scene(t, T1, c1, o10chain, o10chainTop, D);
    scene(t, c1, S('c2') - 0.1, o10dish, o10dishTop, D);
    scene(t, S('c2') - 0.1, r, o10pulse, o10pulseTop, D);
    scene(t, r, S('c3') - 0.1, o10fade, o10fadeTop, { d: 0.3 });
    scene(t, S('c3') - 0.1, l, o10res, o10resTop, D);
    scene(t, l, S('c4') - 0.05, o10long, o10longTop, D);
    scene(t, S('c4') - 0.05, S('c5') - 0.05, o10syn, o10synTop, D);
    scene(t, S('c5') - 0.05, S('c6') - 0.05, keep(o10lean), use(o10leanTop), D);
    scene(t, S('c6') - 0.05, T2, o10fr, o10frTop, D);
    const rd = cue('d1', 2) - 0.45; scene(t, T2, rd, o10calc, o10calcTop, D);
    scene(t, rd, S('d2') - 0.05, o10read, o10readTop, D);
    scene(t, S('d2') - 0.05, S('d3') - 0.05, o10bring, o10bringTop, D);
    scene(t, S('d3') - 0.05, o10lt() - 0.05, o10hours, o10hoursTop, D);
    scene(t, o10lt() - 0.05, DUR + 5, o10last, o10lastTop, D);
    const keepTitle = (t0, t1, fn) => { if (t > t0 && t < t1) grp(Math.min(lin(t, t0, 0.3), 1 - lin(t, t1 - 0.25, 0.25)), fn); };      // a title that stays while the pictures under it change
    keepTitle(S('c2') - 0.05, S('c3') - 0.1, () => o10head(t, 1, S('c2') - 0.1, 0)); keepTitle(S('c3') - 0.05, S('c4') - 0.05, () => o10head(t, 2, S('c3') - 0.1, 0));
    keepTitle(T2 + 0.1, S('d2') - 0.05, () => o10bar('BY THE END OF THE CHAPTER')); keepTitle(S('d2') + 0.05, S('d3') - 0.05, () => o10bar('WHAT TO BRING'));
  }
});
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages(IMGS10)]); };
window.VIDEO = VIDEO;
