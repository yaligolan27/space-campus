/* Chapter 8 opening video ("a car from five hundred kilometers up"): the scenes, on hq.js, space3d.js and ch08_kit.js.
   Storyboard: courses/apollo/chapters/08-optics-and-eo-imaging/videos/plan.md (ch08_opening), drawn in the look of hq.js.
   Times come only from the timeline's rows and cue words. English strings go through T(), their Hebrew is in the block below; words, cards,
   lists and the chain follow reading order (X, RX, SX); pictures of the ground, the spectrum and ray drawings are never mirrored. Names here start with o8.
   Every ground picture is real (assets/README.md); sizes on it are drawn to its own scale. */
'use strict';
Object.assign(DICT, {
  'Chapter 8 · Optics and electro-optical imaging': 'פרק 8 · אופטיקה וחישה אלקטרו-אופטית', 'How do you photograph from 500 km and see a car?': 'איך מצלמים מגובה 500 ק״מ ורואים מכונית?',
  'hood': 'מכסה המנוע', 'windshield': 'השמשה הקדמית', 'shadow': 'הצל', 'more than 500 km': 'יותר מ-500 ק״מ', '7.6 km/s': '7.6 ק״מ בשנייה',
  '30 cm': '30 ס״מ', 'from 500 km': 'מגובה 500 ק״מ', '1 mm': 'מילימטר אחד', 'from 1.7 km': 'ממרחק 1.7 ק״מ', 'the same angle': 'אותה זווית',
  'your eye, from up there': 'העין שלכם, משם', '150 m': '150 מ׳', 'a stadium': 'אצטדיון', 'a car': 'מכונית', 'your eye': 'העין', 'the camera': 'המצלמה', 'zoom': 'זום', 'license plate?': 'לוחית רישוי?',
  'Everything is a trade-off': 'הכול פשרה', 'sharpness': 'חדות', 'light': 'אור', 'mirror size': 'גודל המראה', 'weight': 'משקל', 'fine detail': 'פרט קטן', 'wide area': 'שטח גדול', 'kg': 'ק״ג',
  'the picture': 'התמונה', 'a wave': 'גל', 'portions': 'מנות',
  'pinhole': 'נקב', 'lens': 'עדשה', 'mirror': 'מראה', 'crops': 'גידולים', 'bare soil': 'אדמה חשופה', 'near infrared': 'אינפרה-אדום קרוב', 'the light in one pixel': 'האור בפיקסל אחד',
  'BY THE END OF THE CHAPTER': 'בסוף הפרק', 'a wavelength': 'אורך גל', 'a telescope of mirrors': 'טלסקופ ממראות', 'false color': 'צבע כוזב', 'a pixel on the ground': 'פיקסל על הקרקע', 'pixel': 'פיקסל',
  'THE BASE FOR WHAT FOLLOWS': 'הבסיס לפרקים הבאים', 'signals': 'אותות', 'radar': 'מכ״ם', 'image processing': 'עיבוד תמונה', 'Chapter 9': 'פרק 9', 'Chapter 10': 'פרק 10', 'Chapter 12': 'פרק 12',
  'BUILT ON WHAT YOU KNOW': 'נשען על מה שכבר למדתם', 'speed in low orbit': 'מהירות במסלול נמוך', 'ground track': 'עקבת קרקע', 'sun-synchronous orbit': 'מסלול הליוסינכרוני', 'every body radiates heat': 'כל גוף קורן חום', 'Chapter 1': 'פרק 1', 'Chapter 3': 'פרק 3', 'Chapter 4': 'פרק 4', 'Chapter 7': 'פרק 7',
  'heavier calculations': 'חישובים כבדים', 'only if you want': 'רק למי שרוצה', 'multiply': 'כפל', 'divide': 'חילוק', 'powers of 10': 'חזקות של 10',
  'What leaves the car?': 'מה יוצא מהמכונית?', 'Topic 1': 'נושא 1', 'Waves, light and the spectrum': 'גלים, אור והספקטרום', 'km': 'ק״מ', 'm': 'מ׳'
});

/* ------------------------------------------------------------------ small things of this video */
const o8bar = (s) => { shade(0.55, 'top'); say(T(s), 640, 56, 30, C.star, 'center', { ls: '0.12em' }); };
/* the rail of the chain over a full picture: the topic's sign large with its question, the other four small. k: topic 0..4 */
function o8head(t, k, t0, sh) {
  shade(sh === undefined ? 0.9 : sh, 'top'); const q = T(LINK8[k].q), z = fitText(q, 700, 50); rise(t, t0, () => { link8(k, X(96), 84, 54, { t: t, glow: 1 }); say(q, X(174), 86, z, C.text, AL('left'), { shadow: 26 }); }, -20, 0.45);
  for (let i = 0; i < 5; i++) { const x = X(980 + i * 56), y = 52; if (i < 4) line(x + SX(20), y, x + SX(36), y, 'rgba(210,222,245,.7)', 4); badge(i + 1, x, y, i === k ? 21 : 17, LINK8[i].col, i <= k); }
}
function o8callout(x0, y0, x1, y1, str, col, p, al) {      // a dot on the picture, a line, a word
  if (p <= 0) return; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 10 * K; circle(x0, y0, 15 + 12 * (1 - eo3(clamp(p * 1.6))), col, 5); ctx.restore(); const u = eo3(clamp(p * 1.5 - 0.15)), d = Math.hypot(x1 - x0, y1 - y0), a = [x0 + (x1 - x0) * 17 / d, y0 + (y1 - y0) * 17 / d]; glowLine(a[0], a[1], x1, y1, col, 5, u); grp(clamp(p * 2.4 - 0.7), () => say(T(str), x1 + (al === 'left' ? 16 : -16), y1, 48, C.text, al, { shadow: 26 }));
}
function o8eye(x, y, r, look) {      // an eye from the front, open wide; look: [-1..1, -1..1]
  ctx.save(); const lid = () => { ctx.beginPath(); ctx.moveTo(x - r * 1.62, y); ctx.quadraticCurveTo(x - r * 0.5, y - r * 1.55, x + r * 0.55, y - r * 0.98); ctx.quadraticCurveTo(x + r * 1.25, y - r * 0.6, x + r * 1.62, y + r * 0.08); ctx.quadraticCurveTo(x + r * 0.55, y + r * 1.2, x - r * 0.35, y + r * 0.9); ctx.quadraticCurveTo(x - r * 1.1, y + r * 0.62, x - r * 1.62, y); ctx.closePath(); };
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.9)'; ctx.shadowBlur = 40 * K; lid(); ctx.fillStyle = '#e9e6e2'; ctx.fill(); ctx.restore(); ctx.save(); lid(); ctx.clip(); let g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 1.7); g.addColorStop(0, '#fbfaf7'); g.addColorStop(0.65, '#dcd3cd'); g.addColorStop(1, '#a4857c'); ctx.fillStyle = g; ctx.fillRect(x - 2 * r, y - 2 * r, 4 * r, 4 * r);
  const ix = x + r * 0.22 * look[0], iy = y + r * 0.12 * look[1], R0 = r * 0.80; g = ctx.createRadialGradient(ix, iy + R0 * 0.25, R0 * 0.2, ix, iy, R0); g.addColorStop(0, '#8fc4dc'); g.addColorStop(0.55, '#3f83a8'); g.addColorStop(0.9, '#1d4a68'); g.addColorStop(1, '#0c2234'); dot(ix, iy, R0, g); const rn = K8.rng(4); for (let i = 0; i < 90; i++) { const a = i / 90 * 6.283 + rn() * 0.05, r0 = R0 * (0.40 + 0.1 * rn()), r1 = R0 * (0.72 + 0.2 * rn()); line(ix + r0 * Math.cos(a), iy + r0 * Math.sin(a), ix + r1 * Math.cos(a), iy + r1 * Math.sin(a), 'rgba(' + (i % 3 ? '190,230,245' : '12,40,60') + ',.35)', r * 0.018); }
  dot(ix, iy, R0 * 0.40, '#04070d'); dot(ix - R0 * 0.26, iy - R0 * 0.34, R0 * 0.15, 'rgba(255,255,255,.92)'); dot(ix + R0 * 0.28, iy + R0 * 0.30, R0 * 0.06, 'rgba(255,255,255,.5)'); g = ctx.createLinearGradient(0, y - r * 1.2, 0, y - r * 0.2); g.addColorStop(0, 'rgba(20,10,14,.75)'); g.addColorStop(1, 'rgba(20,10,14,0)'); ctx.fillStyle = g; ctx.fillRect(x - 2 * r, y - 2 * r, 4 * r, 3 * r); ctx.restore(); lid(); ctx.strokeStyle = '#c9967f'; ctx.lineWidth = r * 0.075; ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
}
function o8front(x, y, r) {          // the camera from the front: the big mirror in its tube, the small one on three arms
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.9)'; ctx.shadowBlur = 40 * K; let g = ctx.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, '#e8edf6'); g.addColorStop(0.5, '#6d7a94'); g.addColorStop(1, '#2b3650'); dot(x, y, r * 1.16, g); ctx.shadowBlur = 0; dot(x, y, r * 1.05, '#070c18'); g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.45, r * 0.05, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(0.25, '#bcd6f2'); g.addColorStop(0.62, '#4f77ad'); g.addColorStop(1, '#142a52'); dot(x, y, r, g);
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); g = ctx.createLinearGradient(x - r, y + r, x + r, y - r); g.addColorStop(0.35, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,.35)'); g.addColorStop(0.62, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); [-Math.PI / 2, Math.PI / 6, Math.PI * 5 / 6].forEach((a) => line(x, y, x + 1.1 * r * Math.cos(a), y + 1.1 * r * Math.sin(a), '#0d1526', r * 0.045)); dot(x, y, r * 0.23, '#0b1222'); circle(x, y, r * 0.23, '#8fa3c4', r * 0.03); ctx.restore();
}
/* a tile of the street seen through an optic: flip -1 = upside down; o: {sig: blur in metres, a, dim} */
function o8tile(x, y, s, flip, o) { o = o || {}; ctx.save(); ctx.globalAlpha *= o.a === undefined ? 1 : o.a; ctx.translate(x, y); ctx.scale(1, flip); ctx.translate(-x, -y); ground8('city', x - s / 2, y - s / 2, s, s, 8.4, { cy: -0.9, sig: o.sig || 0, r: 8 }); ctx.restore(); if (o.dim) { ctx.save(); ctx.globalAlpha *= o.dim; ctx.fillStyle = '#04070f'; rrect(x - s / 2, y - s / 2, s, s, 8); ctx.fill(); ctx.restore(); } ctx.save(); rrect(x - s / 2, y - s / 2, s, s, 8); ctx.strokeStyle = 'rgba(235,242,255,.85)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }

/* ------------------------------------------------------------------ S and A · one unbroken zoom, from a whole city to one parked car */
function o8zm(t) {        // metres across the frame, and how far north of the car's middle the view stands
  const z0 = cue('s1', 1) - 0.25, a = Math.log(15000 * (1 - 0.012 * Math.min(t, z0))), z1 = S('a1') + 1.1, c = cue('a1', 1) - 1.25, e = cue('a1', 1) - 0.15; let L = mixN(a, Math.log(62), Math.pow(lin(t, z0, z1 - z0), 1.25) * 0.35 + 0.65 * io(t, z0, z1 - z0)); L = mixN(L, Math.log(20), io(t, c, e - c)); if (t > e) L -= 0.012 * (t - e); return { m: Math.exp(L), cy: -2.1 * io(t, c, e - c) };
}
function o8zoom(t) { const z = o8zm(t); ground8('city', 0, 0, W, H, z.m, { cy: z.cy }); vignette(0.35); return z; }
function o8zoomTop(t, z) {
  const c = cue('s1', 0) - 0.15, k = cue('s1', 1) - 0.3, a = 1 - lin(t, k, 0.35), px = W / z.m; if (a > 0) grp(a, () => { shade(0.95, 'top'); rise(t, 0.15, () => say(T('Chapter 8 · Optics and electro-optical imaging'), 640, 98, 30, C.star, 'center', { ls: '0.06em' })); rise(t, 0.35, () => { const s = T('How do you photograph from 500 km and see a car?'); head(s, 640, 186, fit(s, 1130, 96)); }); });
  const p = u01(t, c, 0.5); if (p > 0 && a > 0) { const d = 26 * (1 - p); grp(p * a, () => corners8(150 - d, 262 - d, 980 + 2 * d, 318 + 2 * d, C.text, 6, 46)); }
  const L = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2].find((v) => v * px < 300) || 2, b = Math.min(lin(t, k + 0.25, 0.3), 1 - lin(t, cue('a1', 1) - 0.5, 0.3)); if (b > 0) grp(b, () => scaleBar8(X(1040), 556, px, L, L >= 1000 ? L / 1000 + ' ' + T('km') : L + ' ' + T('m')));
  const s = cue('a1', 0) - 0.15, r = u01(t, s, 0.5), q = 1 - lin(t, cue('a1', 1) - 0.55, 0.3); if (r > 0 && q > 0) grp(r * q, () => [[0, 0], [0.0, -5.6], [0, 6.4]].forEach(([x, y], i) => { const g = lin(t, s + i * 0.14, 0.3); if (g > 0) grp(g, () => { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; ctx.strokeStyle = C.star; ctx.lineWidth = 5; rrect(640 + (x - 1.4) * px, 360 + (z.cy - y - 2.7) * px, 2.8 * px, 5.4 * px, 14); ctx.stroke(); ctx.restore(); }); }));
  const Y = (n) => 360 + (z.cy - n) * px, w = (i) => lin(t, cue('a1', i) - 0.15, 0.6); o8callout(640 + 0.1 * px, Y(-1.7), 872, 452, 'hood', C.star, w(1), 'left'); o8callout(640 + 0.1 * px, Y(-0.75), 872, 250, 'windshield', C.star, w(2), 'left'); o8callout(640 - 1.36 * px, Y(-3.95), 404, 452, 'shadow', C.star, w(3), 'right');
  rise(t, cue('a1', 1) + 0.1, () => note8('aerial photograph with the same 30 cm pixel', 640, 584));
}
function o8limb(t) { return limb8(t, 0.13 * (1 - io(t, S('a2') - 0.1, 2.3)), { t0: S('a2') + 3.6, clouds: 0.22, dx: 0, dy: 6 }); }
function o8limbTop(t, L) {
  const c = cue('a2', 0) - 0.35, p = u01(t, c, 0.8), g = L.g, q = L.q; if (p > 0) { glowArrow(g.x, g.y - 4, mixN(g.x, q.x, 1), mixN(g.y, q.y + 64, 1), C.star, 7, p); }
  rise(t, c + 0.2, () => { const s = T('more than 500 km'); say(s, X(606), 430, fitText(s, 440, 56), C.star, AL('right'), { shadow: 26 }); }); const e = cue('a2', 1) - 0.2, u = u01(t, e, 0.6); if (u > 0) glowArrow(q.x + 78, q.y, q.x + 78 + 330 * u, q.y + 9 * u, C.b, 10); rise(t, e, () => say(T('7.6 km/s'), q.x + 112, q.y - 64, 62, C.b, 'left', { shadow: 26 }));
}
const o8M = 12.8, o8PX = W / o8M;      // the car in its own pixels: each square is 30 cm on the ground
function o8cm(t) { ground8('city', 0, 0, W, H, o8M, { cx: SX(-2.5), cy: -0.2, gsd: 0.3 }); shade(0.85, 'start'); vignette(0.35); }
function o8cmTop(t) {
  const c = cue('a3', 0) - 0.1, q = 0.3 * o8PX, x = 640 + SX(8.5) * q, y = 360 + 2.5 * q, p = u01(t, c, 0.45); if (p > 0) { const d = 70 * (1 - p); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 22 * K; ctx.strokeStyle = C.star; ctx.lineWidth = 6; ctx.strokeRect(x - q / 2 - d, y - q / 2 - d, q + 2 * d, q + 2 * d); ctx.restore(); }
  const z = 116, w = measure(T('30 cm'), F.SN(z)); rise(t, c + 0.1, () => { say(T('30 cm'), X(70), 268, z, C.star, AL('left'), { shadow: 26 }); say(T('from 500 km'), X(74), 360, 44, C.text, AL('left')); }); glowLine(X(70 + w + 24), 272, x - SX(q / 2 + 6), y - q / 2, C.star, 5, u01(t, c + 0.35, 0.5));
}
function o8mm(t) { ground8('city', 0, 0, W, H, 2950, { cy: -120 }); shade(0.52, 'all'); }
function o8mmTop(t) {
  const c = cue('a3', 1) - 0.2, L = 1700 * W / 2950, x0 = 90, y0 = 470, y1 = 350, x1 = x0 + Math.sqrt(L * L - 120 * 120), p = io(t, c + 0.1, 1.0); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 14 * K; dot(x0, y0, 13, C.star); ctx.restore(); glowLine(x0, y0, x1, y1, C.star, 5, p); if (p > 0.95) { ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 10 * K; dot(x1, y1, 4, '#ffffff'); ctx.restore(); }
  grp(lin(t, c + 0.7, 0.3), () => { ctx.save(); ctx.translate((x0 + x1) / 2, (y0 + y1) / 2 + 44); say(T('from 1.7 km'), 0, 0, 42, C.text); ctx.restore(); });
  const u = u01(t, c + 1.0, 0.5); if (u > 0) grp(u, () => mag8(x1, y1, 10, 1040, 268, 158 * u, () => { const g = ctx.createRadialGradient(1040, 268, 10, 1040, 268, 170); g.addColorStop(0, '#2a3c66'); g.addColorStop(1, '#0a1226'); ctx.fillStyle = g; ctx.fillRect(870, 90, 340, 360); const b = ctx.createRadialGradient(1022, 246, 4, 1040, 268, 52); b.addColorStop(0, '#fff7df'); b.addColorStop(0.4, C.star); b.addColorStop(1, '#8a5a12'); dot(1040, 268, 50, b); brace8(990, 344, 1090, 344, u, C.text, { w: 4 }); }));
  rise(t, c + 1.15, () => say(T('1 mm'), 1040, 500, fitText(T('1 mm'), 400, 88), C.star, 'center', { shadow: 26 })); rise(t, c + 0.2, () => say(T('30 cm') + ' ' + T('from 500 km'), x0 - 20, 150, fitText(T('30 cm') + ' ' + T('from 500 km'), 640, 46), C.ink2, 'left')); rise(t, c + 1.7, () => say(T('the same angle'), x0 - 20, 218, 46, C.star, 'left'));
}

/* ------------------------------------------------------------------ B · the eye, the zoom, the trade-offs */
const o8LK = 4200, o8lid = (w, h) => { ctx.moveTo(640 - w, 300); ctx.quadraticCurveTo(640, 300 - 2 * h, 640 + w, 300); ctx.quadraticCurveTo(640, 300 + 2 * h, 640 - w, 300); ctx.closePath(); };
function o8look(t) {        // the city through an eye in orbit: true blur, details under 150 m are gone
  const c = cue('b1', 0) - 0.3, p = io(t, c, 0.9), sig = 62 * p; ground8('city', 0, 0, W, H, o8LK, { cx: -420, cy: 60, sig: sig }); vignette(0.3);
  const w = mixN(1500, 640, p), h = mixN(1300, 262, p); ctx.save(); ctx.beginPath(); ctx.rect(-10, -10, W + 20, H + 20); o8lid(w, h); ctx.fillStyle = '#05070f'; ctx.shadowColor = '#05070f'; ctx.shadowBlur = 40 * K; ctx.fill('evenodd'); ctx.restore();
}
function o8lookTop(t) {
  const c = cue('b1', 1) - 0.2, px = W / o8LK, q = 150 * px, x = 640 - q / 2, y = 300 - q / 2, p = u01(t, c, 0.5); rise(t, cue('b1', 0) + 0.6, () => { const s = T('your eye, from up there'); say(s, 640, 582, 34, C.ink2); });
  if (p > 0) { grp(p, () => { ctx.save(); ctx.beginPath(); o8lid(618, 246); ctx.clip(); for (let i = -14; i <= 15; i++) line(x + i * q, 0, x + i * q, 600, 'rgba(255,255,255,.20)', 1.5); for (let j = -7; j <= 8; j++) line(0, y + j * q, W, y + j * q, 'rgba(255,255,255,.20)', 1.5); ctx.restore(); }); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 24 * K; ctx.strokeStyle = C.star; ctx.lineWidth = 7; ctx.fillStyle = rgba(C.star, 0.28); const d = 70 * (1 - p); ctx.beginPath(); ctx.rect(x - d, y - d, q + 2 * d, q + 2 * d); ctx.fill(); ctx.stroke(); ctx.restore(); }
  rise(t, c + 0.15, () => say(T('150 m'), 640 + q / 2 + 28, 300, 100, C.star, 'left', { shadow: 30 }));
}
function o8stad(t) { const k = 1 + 0.004 * (t - S('b2')); ctx.save(); ctx.translate(597, 341); ctx.scale(k, k); ctx.translate(-597, -341); ground8('stadium', 0, 0, W, H, 360, {}); ctx.restore(); vignette(0.35); return { k: k }; }
function o8stadTop(t, s) {
  const px = W / 360 * s.k, q = 150 * px, x = 597, y = 336; ctx.save(); ctx.strokeStyle = C.star; ctx.shadowColor = 'rgba(0,0,0,.9)'; ctx.shadowBlur = 12 * K; ctx.lineWidth = 6; ctx.strokeRect(x - q / 2, y - q / 2, q, q); ctx.restore(); pill8(T('150 m'), x, y - q / 2, C.star, { size: 36 });
  rise(t, cue('b2', 0) - 0.1, () => { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 24 * K; dot(x, 262, 62, C.c); ctx.restore(); checkMark(x, 264, 4.0, C.onStar); say(T('a stadium'), x, 384, 68, C.text, 'center', { shadow: 34 }); });
  const c = cue('b2', 1) - 0.2, p = u01(t, c, 0.5); if (p > 0) { const cx = 1077, cy = 111; ctx.save(); ctx.shadowColor = C.d; ctx.shadowBlur = 18 * K; circle(cx, cy, 24 + 60 * (1 - p), C.d, 6); ctx.restore(); rise(t, c + 0.05, () => { glowLine(cx, cy + 28, cx, 236, C.d, 5); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 24 * K; dot(cx, 276, 44, C.d); ctx.restore(); crossMark(cx, 276, 2.7, C.onStar); say(T('a car'), cx, 366, 62, C.text, 'center', { shadow: 34 }); }); }
}
function o8versus(t) { skyBack(t, { key: 4 }); }
function o8versusTop(t) {
  const u = t - S('b3'), c = cue('b3', 0) - 0.15; rise(t, S('b3') - 0.1, () => { o8eye(X(330), 288, 118, [Math.sin(u * 1.4) * 0.8, 0.2]); say(T('your eye'), X(330), 492, 46, C.ink2); }); rise(t, c, () => { o8front(X(950), 288, 150); say(T('the camera'), X(950), 492, 46, C.text); }); qm(640, 290, 190, C.star, lin(t, c + 0.35, 0.7));
}
function o8push(t) {        // zoom alone: the pixels grow, nothing new appears
  const c = cue('b3', 1) - 0.35, e = S('b4'), p = io(t, c + 0.1, 2.3), m = Math.exp(mixN(Math.log(19), Math.log(4.3), p)) * (1 - 0.01 * Math.max(0, t - c - 2.4)); ground8('city', 0, 0, W, H, m, { cx: 0.09 * p, cy: 2.35 * p, gsd: 0.3 }); vignette(0.35); return { m: m, p: p };
}
function o8pushTop(t, s) {
  const c = cue('b3', 1) - 0.3, x = X(1186), y0 = 540, y1 = 110, k = mixN(y0, y1, clamp(s.p)); rise(t, c, () => { glass(x - 50, 66, 100, 520, { a: 0.72 }); line(x, y0, x, y1, 'rgba(230,238,255,.35)', 10); line(x, y0, x, k, C.a, 10); ctx.save(); ctx.shadowColor = C.a; ctx.shadowBlur = 20 * K; dot(x, k, 22, C.a); ctx.restore(); dot(x, k, 9, '#ffffff'); }, 0); rise(t, c, () => say(T('zoom'), X(1112), 96, 54, C.a, AL('right'), { shadow: 26 }));
  const d = cue('b3', 2) - 0.3, p = u01(t, d, 0.45); if (p > 0) { const px = W / s.m, w = 0.305 * px, h = 0.152 * px, x0 = 640 - 0.02 * px, y = 360 + 0.24 * px, g = 50 * (1 - p); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 12 * K; ctx.strokeStyle = C.d; ctx.lineWidth = 7; ctx.setLineDash([16, 10]); rrect(x0 - w / 2 - g, y - h / 2 - g, w + 2 * g, h + 2 * g, 8); ctx.stroke(); ctx.restore(); rise(t, d + 0.05, () => { say(T('license plate?'), X(70), 512, fitText(T('license plate?'), 520, 68), C.d, AL('left'), { shadow: 44 }); }); }
}
/* a pair of scales: tilt > 0 = the reading-order start side goes down. L and Rr draw what lies on each pan, their (0, 0) = the middle of the pan */
function o8scales(x, y, w, tilt, L, Rr) {
  const h = 150, a = SX(-tilt) * 0.20, g = ctx.createLinearGradient(0, y - 20, 0, y + 260); g.addColorStop(0, '#f1f5fd'); g.addColorStop(1, '#5a6786'); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 20 * K; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y); ctx.lineTo(x + 11, y + 262); ctx.lineTo(x - 11, y + 262); ctx.closePath(); ctx.fill(); rrect(x - 66, y + 256, 132, 17, 8); ctx.fill(); ctx.restore();
  [-1, 1].forEach((s) => { const ex = x + s * w * Math.cos(a), ey = y + s * w * Math.sin(a), py = ey + h; line(ex, ey, ex - 62, py, 'rgba(225,234,250,.75)', 2.6); line(ex, ey, ex + 62, py, 'rgba(225,234,250,.75)', 2.6); ctx.save(); ctx.translate(ex, py - 2); (s === (HE ? 1 : -1) ? L : Rr)(); ctx.restore(); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 14 * K; const q = ctx.createLinearGradient(0, py, 0, py + 24); q.addColorStop(0, '#f4f7fd'); q.addColorStop(1, '#5d6a88'); ctx.fillStyle = q; ctx.beginPath(); ctx.moveTo(ex - 76, py); ctx.lineTo(ex + 76, py); ctx.quadraticCurveTo(ex + 54, py + 26, ex, py + 26); ctx.quadraticCurveTo(ex - 54, py + 26, ex - 76, py); ctx.closePath(); ctx.fill(); ctx.restore(); });
  ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 14 * K; const b = ctx.createLinearGradient(0, -9, 0, 9); b.addColorStop(0, '#ffffff'); b.addColorStop(1, '#7f8ca8'); ctx.fillStyle = b; rrect(-w - 8, -8, 2 * w + 16, 16, 8); ctx.fill(); dot(0, 0, 15, C.star); ctx.restore();
}
const o8none = () => {};
function o8trade(t) { skyBack(t, { key: 6 }); }
function o8tradeTop(t) {
  const u = t - S('b4'), h0 = S('b4') + 1.5; rise(t, h0, () => { const s = T('Everything is a trade-off'); head(s, 640, 88, fit(s, 1000, 96), C.star); });
  const pic = (m, s, o) => () => { ground8('city', -s / 2, -s, s, s, m, Object.assign({ r: 10 }, o)); ctx.save(); rrect(-s / 2, -s, s, s, 10); ctx.strokeStyle = 'rgba(235,242,255,.9)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); };
  [0, 1, 2].forEach((k) => { const c = cue('b4', k) - 0.25, q = lin(t, c, 0.3), x = X(230 + k * 410), sw = t < c ? 0.55 * Math.sin(u * 1.5 + k * 1.9) * Math.exp(-0.12 * u) : 0, v = t - c, tilt = t < c ? sw : mixN(sw, 1.0 * Math.cos(clamp(v / 3.2) * Math.PI * 1.0), eo3(clamp(v / 0.6))) * 1; const s = 0.72 + 0.28 * (tilt * 0.5 + 0.5);        // first one side gains, then the other: never both
    slide(t, S('b4') + 0.05 + 0.14 * k, () => { const A = [pic(8.4, 100, { cy: -0.2 }), () => { ctx.save(); ctx.translate(0, -58); mirrorShape8(12, 0, 62, 70, { t: 16 }); ctx.restore(); }, pic(8.4, 100, { cy: -0.2 })][k], B = [() => { for (let i = 0; i < 9; i++) photon8([-34, -12, 12, 34, -23, 0, 23, -11, 11][i], [-12, -12, -12, -12, -33, -33, -33, -54, -54][i], 13, C.star); }, () => { const g = ctx.createLinearGradient(0, -84, 0, 0); g.addColorStop(0, '#a9b6cf'); g.addColorStop(1, '#46536f'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-34, -74); ctx.lineTo(34, -74); ctx.lineTo(50, 0); ctx.lineTo(-50, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = g; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, -84, 14, 0, 7); ctx.stroke(); say(T('kg'), 0, -34, 34, C.text); }, pic(1500, 100, {})][k];
      o8scales(x, 214, 118, tilt, q > 0 ? () => grp(q, A) : o8none, q > 0 ? () => grp(q, B) : o8none); }, 0);
    grp(q, () => { const n = [['sharpness', 'light'], ['mirror size', 'weight'], ['fine detail', 'wide area']][k], cs = [[C.a, C.star], [C.a, C.b], [C.c, C.e]][k]; n.forEach((w, i) => say(T(w), x + SX(i ? 98 : -98), 538, fitText(T(w), 170, 38), cs[i])); }); });
}

/* ------------------------------------------------------------------ C · the chain */
function o8chain(t) { ground8('city', 0, 0, W, H, 420, { cx: 40, cy: 30 }); shade(0.80, 'all'); vignette(0.5); }
function o8chainTop(t) {
  const c = cue('c1', 0) - 0.25, f = cue('c1', 1) - 0.35, p = lin(t, c, 2.3), b = lin(t, S('c1') + 0.1, 0.4); rise(t, S('c1') + 0.05, () => { const s = T('How do you photograph from 500 km and see a car?'); head(s, 640, 140, fit(s, 1130, 96)); });
  grp(b, () => chain8(356, 134, 1146, { t: t, r: 60, R: 88, p: p, on: (k) => clamp((t - f) * 3 - k * 0.35) > 0.5 ? 1 : 0.35 })); for (let k = 0; k < 5; k++) { const u = lin(t, f + k * 0.12, 0.3); if (u > 0) grp(u, () => badge(k + 1, X(mixN(134, 1146, (k + 1) / 6)), 464, 25, LINK8[k].col)); }
  rise(t, S('c1') + 0.25, () => say(T('a car'), X(134), 494, 36, C.text)); rise(t, c + 2.0, () => say(T('the picture'), X(1146), 494, 36, C.text));
}
function o8leave(t) { ground8('city', 0, 0, W, H, 17 - 0.12 * (t - S('c2')), { cx: 4.6, cy: 0.9 }); shade(0.30, 'all'); }
function o8leaveTop(t) {
  o8head(t, 0, S('c2') - 0.1); const px = W / (17 - 0.12 * (t - S('c2'))), x = 640 - 4.6 * px, y = 360 + 0.9 * px, w = cue('c2', 1) - 0.25, d = cue('c2', 2) - 0.25, a = 1 - lin(t, w, 0.3); if (a > 0) grp(a, () => { for (let i = 0; i < 3; i++) { const u = ((t - S('c2')) * 0.55 + i / 3) % 1; ctx.save(); ctx.globalAlpha *= (1 - u) * 0.9; circle(x, y, 60 + 210 * u, C.star, 6); ctx.restore(); } qm(x + 330, y, 190, C.star, lin(t, S('c2') + 0.7, 0.6)); });
  const p = u01(t, w, 0.9), q = io(t, d, 0.6); if (p > 0) wave8(x + 70, y - 20, 1230 - x - 70, 168, 78, { t: t, sp: 190, w: 9, p: p, dots: q, size: 17, fade: 70 }); grp(1 - lin(t, d, 0.25), () => rise(t, w + 0.15, () => say(T('a wave'), 830, 558, 66, C.star, 'center', { shadow: 30 }))); rise(t, d + 0.2, () => say(T('portions'), 830, 558, 66, C.star, 'center', { shadow: 30 }));
}
function o8optic(t) { skyBack(t, { key: 5 }); }
function o8opticTop(t) {
  const c = cue('c3', 1) - 0.45, a = 1 - lin(t, c, 0.35); o8head(t, 1, S('c3') - 0.1); const cols = [C.star, C.a, C.b];
  if (a > 0) grp(a, () => {        // no optic: every point of the street lights the whole screen, and nothing can be recognised on it
    const x = 220, y = 372, sx = 1050, s = 250, u = t - S('c3'); [[-0.36, C.star], [0, C.a], [0.36, C.b]].forEach(([k, col], i) => { const p = lin(t, S('c3') + 0.5 + i * 0.28, 0.9); for (let j = 0; j < 9; j++) rayPath8([[x + s * 0.5 - 14, y + k * s], [sx - 90, y + (j - 4) * 48]], rgba(col, 0.55), 3, p, { solid: 1 }); if (p > 0) photon8(x + s * 0.5 - 14, y + k * s, 10, col); });
    o8tile(x, y, s, 1); const l = lin(t, S('c3') + 1.2, 1.2); rrect(sx - 90, y - 206, 190, 412, 14); ctx.fillStyle = mix('#16203a', '#a9a493', l); ctx.fill(); ctx.strokeStyle = 'rgba(235,242,255,.85)'; ctx.lineWidth = 3; ctx.stroke(); qm(sx + 5, y, 170, '#1a2238', lin(t, S('c3') + 2.0, 0.6)); });
  [0, 1, 2].forEach((k) => { const w = 384, h = 408, x0 = RX(40 + k * 408, w), y0 = 160, cc = cue('c3', k + 1) - 0.25, cy = y0 + 178, cx = x0 + w / 2; if (t > c) ghostCard(t, cc, x0, y0, w, h); rise(t, Math.max(cc, c + 0.1), () => { clipCard(x0, y0, w, h, () => {
    const kind = ['pinhole', 'lens', 'mirror'][k], p = lin(t, cc + 0.1, k === 0 ? 0.75 : 0.5), s = 100, mir = k === 2, ox = mir ? cx + 118 : cx + 6, d0 = mir ? 238 : 130, R0 = [3, 74, 84][k], f = [0, 62, 88][k], g = geom8({ kind: kind, x: ox, y: cy, R: R0, f: f, dobj: d0, di: 118 });
    const n = k === 0 ? [0] : [-0.8, -0.27, 0.27, 0.8]; [[0.42, C.star], [-0.42, C.b]].forEach(([yo, col]) => n.forEach((q) => rayPath8(g.ray(yo * s, q * R0), col, k === 0 ? 4 : 3.4, p, { solid: 1 })));
    if (k === 0) { [[cy - 120, cy - 7], [cy + 7, cy + 120]].forEach(([a0, b0]) => { ctx.fillStyle = '#8fa0bd'; rrect(ox - 7, a0, 14, b0 - a0, 5); ctx.fill(); }); } else if (k === 1) lensShape8(ox, cy, 92, { t: 17 }); else mirrorShape8(ox, cy, 104, f, { t: 24 });
    const q = lin(t, cc + (k === 0 ? 0.65 : 0.45), 0.3), im = s * Math.abs(g.m); o8tile(ox - d0 - (mir ? 0 : 0), cy, s, 1); if (q > 0) o8tile(g.xi, mir ? cy : cy, im, -1, { a: q, sig: k === 0 ? 0.22 : 0, dim: k === 0 ? 0.42 : 0 }); });
    say(T(['pinhole', 'lens', 'mirror'][k]), cx, y0 + 356, 54, C.text); }, 40); });
}
/* one band after another over the same real fields; the strip below shows which light is let through: 400 to 900 nm, true scale */
function o8bands(t) {
  const s = S('c4'), e = cue('c4', 1) - 0.25, B = [['true', s - 9], ['b', s + 0.95], ['g', s + 1.4], ['r', s + 1.85], ['nir', s + 2.3], ['false', e]]; B.forEach(([m, a]) => { const u = lin(t, a, 0.2); if (u > 0) grp(u, () => bands8(m, 0, 0, W, H, 3200 * (1 - 0.006 * (t - s)))); }); vignette(0.3); return { b: B.filter(([, a]) => t >= a).length - 1, e: e };
}
function o8bandsTop(t, q) {
  o8head(t, 2, S('c4') + 0.1); const x = 250, y = 508, w = 780, h = 44, X0 = (nm) => x + w * (nm - 400) / 500, c = [null, 480, 560, 660, 840, null][q.b]; glass(x - 26, y - 26, w + 52, h + 52, { a: 0.72 }); rainbow8(x, y, X0(700) - x, h, 400, 700, 8); const g = ctx.createLinearGradient(X0(700), 0, X0(900), 0); g.addColorStop(0, nmCol8(700)); g.addColorStop(0.25, '#5a2140'); g.addColorStop(1, '#3a2350'); ctx.fillStyle = g; ctx.fillRect(X0(700) - 6, y, X0(900) - X0(700) + 6, h);
  if (c) { const xx = X0(c), b = 56; ctx.fillStyle = 'rgba(5,8,20,.68)'; ctx.fillRect(x, y, xx - b / 2 - x, h); ctx.fillRect(xx + b / 2, y, x + w - xx - b / 2, h); ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 14 * K; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.strokeRect(xx - b / 2, y - 7, b, h + 14); ctx.restore(); if (q.b === 4) say(T('near infrared'), xx, y - 58, 34, C.text); }
  if (q.b === 5) { rise(t, q.e + 0.2, () => o8callout(430, 288, 520, 214, 'crops', C.text, 1, 'left')); rise(t, q.e + 0.55, () => o8callout(1088, 456, 985, 380, 'bare soil', C.text, 1, 'right')); }
}
const o8D = (t) => mixN(0.09, 1.1, io(t, cue('c5', 1) - 0.55, 1.9));       // the mirror grows: metres
function o8small(t) { const D = o8D(t); ground8('city', 0, 0, W, H, 30, { cx: SX(-6.5), cy: -1.2, sig: K8.blurSigma(D, 0.55e-6, 500) }); shade(0.85, 'start'); vignette(0.3); return { D: D }; }
function o8smallTop(t, s) { o8head(t, 3, S('c5') - 0.1); const r = 138 * s.D / 1.1, x = X(230), y = 372; circle(x, y, 162, 'rgba(230,238,255,.30)', 3, [10, 12]); o8front(x, y, Math.max(8, r)); rise(t, S('c5') + 0.35, () => say(T('mirror'), x, 578, 40, C.text)); }
const o8nums = (() => { let V = null; return () => { if (V) return V; const n = 16, m = 10, c = layer8('o8n', () => rawGround8('city', 0, 0, n, m, 0.42 * n, 0, -0.2), n, m).cv, d = c.getContext('2d').getImageData(0, 0, n, m).data; V = Array.from({ length: n * m }, (_, i) => Math.round(d[i * 4] * 0.3 + d[i * 4 + 1] * 0.6 + d[i * 4 + 2] * 0.1)); return V; }; })();
function o8row(t) { const s = S('c6'); return fly8(t, { t: t - s + 0.3, speed: 0.36, dim: 0.5, h: 4.2, dy: 44 }); }
function o8rowTop(t, f) {
  const c = cue('c6', 1) - 0.35, e = cue('c6', 2) - 0.35, a = lin(t, c, 0.35); note8('height not to scale', 1240, 584, 'right'); if (a <= 0) return;
  const V = o8nums(), n = 16, m = 10, z = 44, x0 = HE ? 60 : W - 60 - n * z, y0 = 146, k = (t - c) * 6.4, q = io(t, e, 0.5); grp(a, () => { shade(0.55, 'all'); glass(x0 - 16, y0 - 16, n * z + 32, m * z + 32, { a: 0.9 }); });
  for (let j = 0; j < m; j++) { const r = clamp((k - j) * 1.4); if (r <= 0) continue; grp(a * r, () => det8(x0, y0 + j * z, n, 1, z, (i) => V[j * n + i] / 255, { grey: 1, gap: 2, num: (i) => (k - j > 0.6 && q < 0.5 ? V[j * n + i] : null) })); if (r < 1) { ctx.save(); ctx.shadowColor = C.b; ctx.shadowBlur = 16 * K; ctx.strokeStyle = C.b; ctx.lineWidth = 5; ctx.strokeRect(x0 - 3, y0 + j * z, n * z + 6, z); ctx.restore(); } }
}
function o8limit(t) {        // the pixel shrinks, the light in it falls with its area and with the time over it (gsd cubed, as in K8.electrons), and the true noise of the photons takes over
  const g = o8g(t, cue('c6', 2) - 0.1, 1.5, 0.5, 0.07); ground8('city', 0, 0, W, H, 11, { cx: SX(-2.2), cy: -0.2, gsd: g, e20: K8.electrons({ H: 500, gsd: g, D: 1.1, tdi: 1, rho: 0.2 }).e, seed: Math.floor(t * 12) }); vignette(0.35); return { g: g };
}
const o8g = (t, t0, d, a, b) => Math.exp(mixN(Math.log(a), Math.log(b), io(t, t0, d)));
function o8limitTop(t, s) { shade(0.6, 'start'); const u = 0.95 * Math.pow(s.g / 0.5, 3), x = X(150); gauge8(x - 42, 180, 84, 330, Math.max(0.03, u), { t: t }); say(T('the light in one pixel'), X(222), 482, fitText(T('the light in one pixel'), 430, 40), C.text, AL('left'), { shadow: 28 }); }

/* ------------------------------------------------------------------ D · what you will be able to do */
function o8spec(t) { skyBack(t, { key: 2 }); }
function o8specTop(t) {
  const c = cue('d1', 0) - 0.5, p = io(t, S('d1') + 0.1, 1.3), x = 70, y = 330, w = 1140, h = 84, l = Math.max(0, t - c), XX = spec8(x, y, w, h, { p: p, names: 1, wave: 1, t: t, lit: t > c + 1.0 ? 2 : null }), q = io(t, c, 1.0); if (q > 0) { const xx = mixN(XX(3), XX(1e-5), q), yy = y + h / 2; ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 24 * K; glowLine(xx, y - 26, xx, y + h + 6, C.star, 7); tri([xx, y - 14], [xx - 20, y - 46], [xx + 20, y - 46], C.star); ctx.restore(); rise(t, c + 0.1, () => { say(T('a wavelength'), 640, 556, 58, C.star, 'center', { shadow: 26 }); }); }
}
function o8tele(t) { const c = cue('d1', 1) - 1.6, u = t - c; skyBack(t, { key: 3 }); return { B: tele8({ cam: [-1.5 + 0.35 * u * 0.4, 1.35, 7.0], look: [-0.62, 0.02, 0], fov: 27, dx: 46, dy: 4 }), c: c }; }
function o8teleTop(t, s) { const p = io(t, s.c + 0.25, 1.35); teleDraw8(s.B, teleRays8(0, { from: -4.4 }), C.star, p, 4); if (p > 0.97) { const f = s.B([0.6, 0, 0]); ctx.save(); ctx.globalCompositeOperation = 'lighter'; airy8(f.x, f.y, 9 + 2 * Math.sin(t * 5)); ctx.restore(); } rise(t, cue('d1', 1) - 0.15, () => { say(T('a telescope of mirrors'), 480, 566, 50, C.star, 'center', { shadow: 30 }); }); }
function o8false(t) { const c = cue('d2', 0) - 0.3, u = io(t, c, 0.7); bands8('true', 0, 0, W, H, 3000); if (u > 0) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W * u, H); ctx.clip(); bands8('false', 0, 0, W, H, 3000); ctx.restore(); if (u < 1) glowLine(W * u, 0, W * u, H, C.text, 6); } vignette(0.3); return { c: c }; }
function o8falseTop(t, s) { rise(t, s.c + 0.35, () => say(T('false color'), 640, 570, 60, C.text, 'center', { shadow: 34 })); rise(t, s.c + 0.75, () => o8callout(430, 288, 520, 210, 'crops', C.text, 1, 'left')); rise(t, s.c + 1.1, () => o8callout(1060, 480, 960, 380, 'bare soil', C.text, 1, 'right')); }
function o8foot(t) { skyBack(t, { key: 8 }); ground8('city', 0, 470, W, 250, 62, { cy: 0.6 }); const g = ctx.createLinearGradient(0, 470, 0, 600); g.addColorStop(0, 'rgba(120,170,240,.75)'); g.addColorStop(0.25, 'rgba(60,100,180,.35)'); g.addColorStop(1, 'rgba(5,9,24,0)'); ctx.fillStyle = g; ctx.fillRect(0, 470, W, 130); }
function o8footTop(t) { const c = cue('d2', 1) - 0.55, p = io(t, c + 0.1, 0.9), wall = (x, y, w, h) => { const g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#e6ecf7'); g.addColorStop(1, '#5c6987'); ctx.fillStyle = g; rrect(x, y, w, h, 4); ctx.fill(); }; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 26 * K; ctx.fillStyle = '#141f3b'; ctx.fillRect(520, 92, 240, 140); ctx.shadowBlur = 0; wall(508, 84, 12, 156); wall(760, 84, 12, 156); wall(508, 82, 264, 12); [-1, 1].forEach((k) => { ctx.fillStyle = '#24509f'; ctx.fillRect(k < 0 ? 270 : 800, 128, 210, 62); ctx.strokeStyle = '#a9b8d4'; ctx.lineWidth = 3; ctx.strokeRect(k < 0 ? 270 : 800, 128, 210, 62); for (let i = 1; i < 6; i++) line((k < 0 ? 270 : 800) + i * 35, 128, (k < 0 ? 270 : 800) + i * 35, 190, 'rgba(190,206,236,.6)', 2); wall(k < 0 ? 480 : 772, 153, 28, 12); }); ctx.restore(); const G = gsd8(640, 206, 66, 326, 26, 7, { p: p }); if (p >= 1) { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 20 * K; ctx.strokeStyle = C.star; ctx.lineWidth = 6; ctx.fillStyle = rgba(C.star, 0.4); ctx.beginPath(); ctx.rect(G.gx0, G.yg, G.w, 44); ctx.fill(); ctx.stroke(); ctx.restore(); } rise(t, c + 0.65, () => say(T('a pixel on the ground'), X(1230), 376, fitText(T('a pixel on the ground'), 430, 50), C.star, AL('right'), { shadow: 30 })); note8('not to scale', X(1230), 430, AL('right')); }
function o8noise(t) { const c = cue('d3', 0) - 0.45, g = o8g(t, c, 1.5, 0.6, 0.06); ground8('city', 0, 0, W, H, 13, { cx: 0, cy: -0.2, gsd: g, e20: K8.electrons({ H: 500, gsd: g, D: 1.1, tdi: 1, rho: 0.2 }).e, seed: Math.floor(t * 12) }); vignette(0.35); return { g: g, c: c }; }
function o8noiseTop(t, s) { const px = W / 13, q = s.g * px, x = X(1090), u = 0.95 * Math.pow(s.g / 0.6, 3); gauge8(x - 42, 150, 84, 330, Math.max(0.03, u), { t: t }); say(T('light'), x, 524, 46, C.text); const x0 = X(190), y0 = 315, z = Math.max(10, 200 * s.g / 0.6); circle(x0, y0, 150, 'rgba(6,10,26,.0)', 1); glass(x0 - 130, y0 - 130, 260, 260, { a: 0.78 }); pix8(x0 - z / 2, y0 - z / 2, z, Math.max(0.12, u), {}); say(T('pixel'), x0, 524, 46, C.text); }
function o8doors(t) { skyBack(t, { key: 9 }); }
function o8doorsTop(t) {
  const y = 104, w = 372, h = 330, u = t - S('d4'), N = [['signals', 'Chapter 9', C.star], ['radar', 'Chapter 10', C.c], ['image processing', 'Chapter 12', C.e]]; o8bar('THE BASE FOR WHAT FOLLOWS'); rise(t, S('d4') + 0.05, () => { glass(X(640) - 590, 474, 1180, 118, { a: 0.8 }); chain8(533, 128, 1152, { t: t, r: 34, R: 46 }); });
  N.forEach(([n, ch, col], k) => { const c = cue('d4', k) - 0.3, x = X(232 + k * 408); ghostCard(t, c, x - w / 2, y, w, h); if (t > c) glowLine(x, 474, x, y + h, col, 6, lin(t, c, 0.3)); rise(t, c + 0.05, () => { clipCard(x - w / 2, y, w, h, () => {
    if (k === 0) { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 12 * K; ctx.strokeStyle = C.star; ctx.lineWidth = 5; const f = (q) => Math.sin(q * 0.035 - u * 2) + 0.45 * Math.sin(q * 0.082 + 1 - u * 3); ctx.beginPath(); for (let q = -180; q <= 180; q += 3) q === -180 ? ctx.moveTo(x + q, y + 110 - 42 * f(q)) : ctx.lineTo(x + q, y + 110 - 42 * f(q)); ctx.stroke(); ctx.restore(); for (let i = -5; i <= 5; i++) { const q = i * 32, v = 42 * f(q); line(x + q, y + 110, x + q, y + 110 - v, 'rgba(255,255,255,.7)', 4); dot(x + q, y + 110 - v, 7, '#ffffff'); } }
    else if (k === 1) { ctx.save(); ctx.translate(x - 190, y); ground8('city', 0, 96, 380, 130, 900, { grey: 1 }); ctx.restore(); const sx = x - 120, sy = y + 44; for (let i = 0; i < 4; i++) { const v = (u * 0.5 + i / 4) % 1, r = 40 + 168 * v; ctx.save(); ctx.globalAlpha *= 1 - v; ctx.strokeStyle = C.c; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(sx, sy, r, 0.22, 0.86); ctx.stroke(); ctx.restore(); } ctx.save(); ctx.translate(sx, sy); ctx.rotate(0.54); rrect(-22, -13, 40, 26, 5); ctx.fillStyle = '#d8a94a'; ctx.fill(); ctx.fillStyle = '#2d57a8'; ctx.fillRect(-12, -52, 20, 36); ctx.fillRect(-12, 16, 20, 36); ctx.fillStyle = '#e8eefb'; rrect(18, -26, 8, 52, 3); ctx.fill(); ctx.restore(); }
    else { ground8('city', x - w / 2, y, w, 222, 60, {}); const v = 0.5 + 0.42 * Math.sin(u * 1.6 - 1), q = x - w / 2 + w * v; ctx.save(); ctx.beginPath(); ctx.rect(q, y, w, 222); ctx.clip(); edges8(x - w / 2, y, w, 222, 60, 1); ctx.restore(); line(q, y, q, y + 222, '#ffffff', 5); } });
    line(x - w / 2 + 24, y + 222, x + w / 2 - 24, y + 222, 'rgba(190,215,255,.25)', 1.5); say(T(n), x, y + 258, fitText(T(n), w - 40, 44), C.text, 'center', { shadow: 0 }); say(T(ch), x, y + 302, 28, col, 'center', { shadow: 0 }); }, 40); });
}
const O8TRK = (() => { const w = K8.OMEGA500, we = 7.2921e-5, i = 97.4 * D2R, out = []; for (let k = 0; k <= 330; k++) { const s = k / 330 * 3 * 2 * Math.PI / w, u = w * s - 1.2, la = Math.asin(Math.sin(i) * Math.sin(u)), lo = Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) - we * s + 0.9; out.push([la / D2R, ((lo / D2R + 540) % 360 + 360) % 360 - 180]); } return out; })();
function o8know(t) { skyBack(t, { key: 7 }); }
function o8knowTop(t) {
  o8bar('BUILT ON WHAT YOU KNOW'); const w = 290, h = 452, y = 116, u = t - S('d5'), N = [['speed in low orbit', 'Chapter 1'], ['ground track', 'Chapter 3'], ['sun-synchronous orbit', 'Chapter 4'], ['every body radiates heat', 'Chapter 7']]; N.forEach(([n, ch], i) => { const x = X(181 + i * 306), c = cue('d5', i) - 0.3, cy = y + 150; ghostCard(t, c, x - w / 2, y, w, h); rise(t, c, () => { const v = t - c; clipCard(x - w / 2, y, w, h, () => {
    if (i === 0) { const P = globeStill('o8k0', x, cy, 96, { cam: [0.5, 1.2, 3.2], sun: [-0.7, 0.5, 0.7], spin: 1.2 }), O = G3.orbit(1.0785, 40, 40), a = 1.1 * v + 0.2; G3.path3(P, O.pts, C.star, 5, { back: 0.25, glow: 6 }); const q = P(O.at(a)), e = P(G3.add(O.at(a), G3.add(O.at(a + 0.1), O.at(a), -1), 6)); if (!q.hid) { glowArrow(q.x, q.y, e.x, e.y, C.b, 7); ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 14 * K; dot(q.x, q.y, 10, '#ffffff'); ctx.restore(); } }
    else if (i === 1) { const mw = w, mh = mw / 2, y0 = cy - mh / 2; ctx.drawImage(IMG.day, x - mw / 2, y0, mw, mh); const n = Math.floor(330 * lin(t, c + 0.1, 3.6)); ctx.save(); ctx.strokeStyle = C.star; ctx.shadowColor = '#000'; ctx.shadowBlur = 6 * K; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); let l = null; for (let k = 0; k <= n; k++) { const [la, lo] = O8TRK[k], px = x + lo / 360 * mw, py = cy - la / 180 * mh; l !== null && Math.abs(lo - l) < 180 ? ctx.lineTo(px, py) : ctx.moveTo(px, py); l = lo; } ctx.stroke(); ctx.restore(); const [la, lo] = O8TRK[n]; dot(x + lo / 360 * mw, cy - la / 180 * mh, 8, '#ffffff'); }
    else if (i === 2) { const P = globeStill('o8k2', x + 28, cy, 78, { cam: [0.4, 1.0, 3.6], sun: [-1, 0.12, 0.35], spin: 2.2 }), O = G3.orbit(1.25, 97.4, 200); sunGlow(x - w / 2 + 6, cy - 46, 11, 0.9); G3.path3(P, O.pts, C.star, 5, { back: 0.3, glow: 6 }); const q = P(O.at(0.9 * v)); if (!q.hid) dot(q.x, q.y, 10, '#ffffff'); }
    else { const p = 0.5 + 0.5 * Math.sin(v * 2.2), g = ctx.createRadialGradient(x, cy, 12, x, cy, 118); g.addColorStop(0, 'rgba(255,196,120,.95)'); g.addColorStop(0.45, 'rgba(255,120,60,.55)'); g.addColorStop(1, 'rgba(160,40,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - w / 2, y, w, 300); ctx.save(); ctx.shadowColor = C.b; ctx.shadowBlur = 26 * K; const b = ctx.createRadialGradient(x - 16, cy - 18, 4, x, cy, 54); b.addColorStop(0, '#ffe9c4'); b.addColorStop(0.5, '#ff935c'); b.addColorStop(1, '#a8382e'); dot(x, cy, 50, b); ctx.restore(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.2; ctx.save(); ctx.translate(x, cy); ctx.rotate(a); ctx.strokeStyle = C.b; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); for (let r = 64; r <= 122; r += 2) { const yy = 7 * Math.sin((r - v * 46) * 0.32); r === 64 ? ctx.moveTo(r, yy) : ctx.lineTo(r, yy); } ctx.stroke(); ctx.restore(); } } });
    line(x - w / 2 + 24, y + 306, x + w / 2 - 24, y + 306, 'rgba(190,215,255,.25)', 1.5); const L = fitLines(T(n), F.SN(34), w - 36); L.forEach((l, k) => say(l, x, y + (L.length > 1 ? 340 + k * 42 : 362), fitText(l, w - 30, 34), C.text, 'center', { shadow: 0 })); say(T(ch), x, y + 424, 27, C.star, 'center', { shadow: 0 }); }, 40); });
}
function o8math(t) { skyBack(t, { key: 8 }); }
function o8mathTop(t) {
  const c = cue('d6', 1) - 0.35, p = io(t, c, 0.9), s = S('d6'), K3 = [['×', 'multiply', C.a, s + 0.75], ['÷', 'divide', C.b, s + 1.5], ['10ⁿ', 'powers of 10', C.star, cue('d6', 0) - 0.2]];  K3.forEach(([g, n, col, a], i) => { const x = X(mixN(276 + i * 364, 166 + i * 288, p)), z = mixN(292, 226, p), y = 296; slide(t, s - 0.05 + i * 0.1, () => { const d = t > a ? 12 * Math.sin(Math.PI * lin(t, a, 0.4)) : 0, on = lin(t, a, 0.25); ctx.save(); rrect(x - z / 2, y - z / 2 + 18, z, z, 44); ctx.fillStyle = mix('#0b1226', col, 0.35 * on + 0.05); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 34 * K; ctx.fill(); ctx.restore(); ctx.save(); rrect(x - z / 2, y - z / 2 + d, z, z, 44); const q = ctx.createLinearGradient(0, y - z / 2, 0, y + z / 2); q.addColorStop(0, mix('#33425f', col, 0.75 * on)); q.addColorStop(1, mix('#1a2540', col, 0.5 * on)); ctx.fillStyle = q; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); text(g, x, y + d + 4, on > 0.5 ? C.onStar : C.ink2, F.SN(g.length > 1 ? z * 0.42 : z * 0.66)); grp(on, () => say(T(n), x, 500, fitText(T(n), z + 20, 44), C.text)); }, -60); });
  if (p > 0) { const w = 330, x0 = HE ? -w - 10 + (w + 40) * p : W + 10 - (w + 40) * p; glass(x0, 92, w, 470, { a: 0.94, edge: 'rgba(196,172,242,.9)' }); const mx = x0 + w / 2; [['n₁ sin θ₁ = n₂ sin θ₂'], ['1/f = 1/d₁ + 1/d₂'], ['θ = 1.22 λ / D']].forEach(([f], i) => { text(f, mx, 164 + i * 74, C.ink2, F_SYM.replace('30px', '28px'), 'center'); }); rise(t, c + 0.7, () => { const s2 = T('heavier calculations'); const L = fitLines(s2, F.SN(40), w - 40); L.forEach((l, i) => say(l, mx, (L.length > 1 ? 396 : 424) + i * 48, fitText(l, w - 40, 40), C.e)); say(T('only if you want'), mx, 512, 30, C.ink2, 'center', { w: 600 }); }); }
}
function o8back(t) { ground8('city', 0, 0, W, H, 24 - 1.5 * io(t, S('d7'), 4.6), { cx: 0, cy: -1.4 }); shade(0.30, 'all'); vignette(0.45); }
function o8backTop(t) {
  const m = 24 - 1.5 * io(t, S('d7'), 4.6), px = W / m, x = 640, y = 360 - 1.4 * px, c = cue('d7', 0) - 0.2, p = u01(t, c, 1.4); if (p > 0) for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * Math.PI + 0.32; wave8(x + 96 * Math.cos(a), y + 150 * Math.sin(a) * 0.86, 560, 92, 20, { t: t, sp: 130, ang: a, p: p, w: 6, dots: 0.5 + 0.5 * Math.sin(t * 1.1), size: 10, fade: 40, seed: i + 2 }); }
  rise(t, c + 0.35, () => { const s = T('What leaves the car?'); say(s, 640, 540, 66, C.text, 'center', { shadow: 40 }); });
}
function o8rope(t) { skyBack(t, { key: 2 }); const c = cue('d7', 1) - 0.35; rope8(230, 1300, 420, { t: t, t0: c + 0.25, lam: 380, sp: 420, amp: 92, w: 24 }); }
function o8ropeTop(t) { const c = cue('d7', 1) - 0.35; rise(t, c + 0.15, () => say(T('Topic 1'), 640, 96, 34, C.star, 'center', { ls: '0.1em' })); rise(t, c + 0.3, () => { const s = T('Waves, light and the spectrum'); head(s, 640, 194, fit(s, 1130, 120)); }); }

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); FX8.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), T1 = S('T1') + 0.15, T2 = S('T2') + 0.25, T3 = S('T3') + 0.25;
    scene(t, 0, S('a2') - 0.1, keep(o8zoom), use(o8zoomTop), { first: 1 });
    scene(t, S('a2') - 0.1, S('a3') - 0.1, keep(o8limb), use(o8limbTop));
    const mm = cue('a3', 1) - 0.3; scene(t, S('a3') - 0.1, mm, keep(o8cm), use(o8cmTop), { d: 0.45 });
    scene(t, mm, T1, o8mm, o8mmTop, { d: 0.45 });
    scene(t, T1, S('b2') - 0.1, o8look, o8lookTop);
    scene(t, S('b2') - 0.1, S('b3') - 0.1, keep(o8stad), use(o8stadTop), { d: 0.4 });
    const zz = cue('b3', 1) - 0.4; scene(t, S('b3') - 0.1, zz, o8versus, o8versusTop, { d: 0.45 });
    scene(t, zz, S('b4') - 0.05, keep(o8push), use(o8pushTop), { d: 0.4 });
    scene(t, S('b4') - 0.05, T2, o8trade, o8tradeTop);
    scene(t, T2, S('c2') - 0.1, o8chain, o8chainTop);
    scene(t, S('c2') - 0.1, S('c3') - 0.1, o8leave, o8leaveTop, { d: 0.5 });
    const c4 = S('c4') + 0.12; scene(t, S('c3') - 0.1, c4, o8optic, o8opticTop, { d: 0.5 });
    scene(t, c4, S('c5') - 0.05, keep(o8bands), use(o8bandsTop), { d: 0.5 });
    scene(t, S('c5') - 0.05, S('c6') - 0.05, keep(o8small), use(o8smallTop), { d: 0.5 });
    const li = cue('c6', 2) - 0.45; scene(t, S('c6') - 0.05, li, keep(o8row), use(o8rowTop), { d: 0.5 });
    scene(t, li, T3, keep(o8limit), use(o8limitTop), { d: 0.45 });
    if (t > S('c6') - 0.05 && t < T3) grp(Math.min(lin(t, S('c6') + 0.1, 0.3), 1 - lin(t, T3 - 0.25, 0.25)), () => o8head(t, 4, -9, 0.35));
    const f = cue('d1', 1) - 1.6, g = cue('d2', 1) - 0.55; scene(t, T3, f, o8spec, o8specTop);
    scene(t, f, S('d2') - 0.05, keep(o8tele), use(o8teleTop), { d: 0.5 });
    scene(t, S('d2') - 0.05, g, keep(o8false), use(o8falseTop), { d: 0.5 });
    scene(t, g, S('d3') - 0.05, o8foot, o8footTop, { d: 0.45 });
    scene(t, S('d3') - 0.05, S('d4') - 0.1, keep(o8noise), use(o8noiseTop), { d: 0.45 });
    scene(t, S('d4') - 0.1, S('d5') - 0.05, o8doors, o8doorsTop);
    scene(t, S('d5') - 0.05, S('d6') - 0.05, o8know, o8knowTop);
    scene(t, S('d6') - 0.05, S('d7') - 0.05, o8math, o8mathTop);
    const r = cue('d7', 1) - 0.5; scene(t, S('d7') - 0.05, r, o8back, o8backTop);
    scene(t, r, DUR + 5, o8rope, o8ropeTop, { d: 0.5 });
    const keepTitle = (t0, t1, fn) => { if (t > t0 && t < t1) grp(Math.min(lin(t, t0, 0.3), 1 - lin(t, t1 - 0.25, 0.25)), fn); };      // a title that stays while the pictures under it change
    keepTitle(T3 + 0.2, S('d4') - 0.1, () => o8bar('BY THE END OF THE CHAPTER'));
  }
});
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages(IMGS8)]); };
window.VIDEO = VIDEO;
