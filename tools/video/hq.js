/* Course videos from chapter 6 on: large type, glass cards, clean scene changes and the props that sit on the 3-D picture.
   Loaded after core.js and ch01_kit.js, before space3d.js. Design space 1280x720; captions own y > 612.
   Rules of this look (see README, "The look from chapter 6 on"):
   - every word on screen is 26 px or larger; the one number or question of the scene is 64 px or larger;
   - a scene fills the frame: a picture first (Earth, satellite, map), words on it, never labels on an empty backdrop;
   - words of one scene are gone before the words of the next come in; only pictures dissolve into each other (scene());
   - what moves explains: a turn, a slide, a light; nothing floats for decoration. */
'use strict';
document.fonts.add(new FontFace('Noto Sans Hebrew', 'url(assets/noto-sans-mu.woff2)', { weight: '100 900', unicodeRange: 'U+B5, U+3BC' }));   // the campus font has no micro sign (the weight range must equal the one in fonts.css, or only one of the two is used)
const SX = (v) => HE ? -v : v;                                      // an offset that follows reading order
const u01 = (t, t0, d) => eo3(lin(t, t0, d === undefined ? 0.5 : d));
const io = (t, t0, d) => eio3(lin(t, t0, d));
const hold = (t, t0, t1, fi, fo) => { fi = fi === undefined ? 0.45 : fi; fo = fo === undefined ? 0.3 : fo; return Math.min(eo3(lin(t, t0, fi)), 1 - lin(t, t1 - fo, fo)); };   // words: in after t0, gone by t1

/* A scene owns [t0, t1]: its picture (pic) dissolves in over the previous one and stays until the next covers it; its words (top) live inside. */
function scene(t, t0, t1, pic, top, o) {
  o = o || {}; const d = o.d === undefined ? 0.6 : o.d; if (t < t0 || t > t1 + (o.tail === undefined ? 0.7 : o.tail)) return;
  grp(o.first ? 1 : io(t, t0, d), () => pic(t));
  const a = Math.min(o.first ? 1 : lin(t, t0 + d * 0.35, d * 0.65), 1 - lin(t, t1 - 0.25, 0.25)); if (top && a > 0) grp(a, () => top(t));
}

/* ------------------------------------------------------------------ type */
function say(s, x, y, size, col, align, o) {      // words on a picture: Noto Sans, a soft dark edge so that they read over anything
  o = o || {}; const f = (o.w || 700) + ' ' + size + 'px "Noto Sans Hebrew"';
  ctx.save(); if (o.shadow !== 0) { ctx.shadowColor = 'rgba(2,5,14,.85)'; ctx.shadowBlur = (o.shadow || 14) * K; } text(s, x, y, col || C.text, f, align || 'center', o); ctx.restore();
  return measure(s, f);
}
function head(s, x, y, size, col, align) {        // a title: Karantina, large
  ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 22 * K; text(s, x, y, col || C.text, F.DISP(size), align || 'center'); ctx.restore(); return measure(s, F.DISP(size));
}
const fitText = (s, max, size) => Math.min(size, size * max / measure(s, F.SN(size)));   // the same for Noto Sans
const fit = (s, max, size) => Math.min(size, size * max / measure(s, F.DISP(size)));     // a title's size that keeps it inside max px
function rise(t, t0, fn, dy, d) { const u = u01(t, t0, d || 0.55); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(lin(t, t0, (d || 0.55) * 0.7)); ctx.translate(0, (1 - u) * (dy === undefined ? 26 : dy)); fn(); ctx.restore(); }
function slide(t, t0, fn, dx, d) { const u = u01(t, t0, d || 0.6); if (u <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(lin(t, t0, (d || 0.6) * 0.6)); ctx.translate((1 - u) * SX(dx === undefined ? -60 : dx), 0); fn(); ctx.restore(); }
function typed(s, p) { return s.slice(0, Math.round(s.length * clamp(p))); }
function big(val, lbl, x, y, col, align, size) {   // the number of the scene over its small name; align in reading order
  const a = AL(align || 'left'); say(val, x, y, size || 72, col || C.star, a, { shadow: 20 }); if (lbl) say(lbl, x, y - (size || 72) * 0.78, 28, C.ink2, a, { w: 600 });
}

/* ------------------------------------------------------------------ surfaces and light */
function glass(x, y, w, h, o) {
  o = o || {}; const r = o.r || 22;
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.55)'; ctx.shadowBlur = 34 * K; ctx.shadowOffsetY = 12 * K; rrect(x, y, w, h, r); ctx.fillStyle = 'rgba(10,18,40,' + (o.a === undefined ? 0.74 : o.a) + ')'; ctx.fill(); ctx.restore();
  ctx.save(); rrect(x, y, w, h, r); const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, 'rgba(150,190,255,.16)'); g.addColorStop(0.35, 'rgba(120,160,230,.04)'); g.addColorStop(1, 'rgba(120,160,230,.02)'); ctx.fillStyle = g; ctx.fill();
  const e = ctx.createLinearGradient(x, y, x + w, y + h); e.addColorStop(0, o.edge || 'rgba(190,215,255,.55)'); e.addColorStop(0.5, 'rgba(190,215,255,.14)'); e.addColorStop(1, o.edge || 'rgba(190,215,255,.32)'); ctx.strokeStyle = e; ctx.lineWidth = o.lw || 1.5; ctx.stroke(); ctx.restore();
}
function shade(a, side) {                        // darkens the picture where words stand: 'start' | 'end' (reading order) | 'top' | 'bottom' | 'all'
  if (a <= 0) return; ctx.save(); let g; const k = (v) => 'rgba(3,6,18,' + (v * a).toFixed(3) + ')';
  if (side === 'all' || !side) { ctx.fillStyle = k(1); ctx.fillRect(0, 0, W, H); ctx.restore(); return; }
  if (side === 'top') g = ctx.createLinearGradient(0, 0, 0, 330); else if (side === 'bottom') g = ctx.createLinearGradient(0, H, 0, 360);
  else { const L = (side === 'start') !== HE; g = L ? ctx.createLinearGradient(0, 0, 780, 0) : ctx.createLinearGradient(W, 0, W - 780, 0); }
  g.addColorStop(0, k(1)); g.addColorStop(0.45, k(0.72)); g.addColorStop(1, k(0)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
}
function vignette(a) { const g = ctx.createRadialGradient(640, 330, 380, 640, 360, 820); g.addColorStop(0, 'rgba(2,4,12,0)'); g.addColorStop(1, 'rgba(2,4,12,' + (a === undefined ? 0.55 : a) + ')'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
function sunGlow(x, y, r, a) {                    // the Sun in the frame: core, halo, long soft rays
  if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha *= a;
  let g = ctx.createRadialGradient(x, y, 0, x, y, r * 9); g.addColorStop(0, 'rgba(255,214,140,.55)'); g.addColorStop(0.18, 'rgba(255,180,90,.20)'); g.addColorStop(0.5, 'rgba(255,150,70,.05)'); g.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 9, y - r * 9, r * 18, r * 18);
  for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(x, y); ctx.rotate(i * Math.PI / 6 + 0.2); const L = r * (i % 2 ? 5 : 8); g = ctx.createLinearGradient(-L, 0, L, 0); g.addColorStop(0, 'rgba(255,220,160,0)'); g.addColorStop(0.5, 'rgba(255,235,200,.35)'); g.addColorStop(1, 'rgba(255,220,160,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, L, r * 0.10, 0, 0, 7); ctx.fill(); ctx.restore(); }
  g = ctx.createRadialGradient(x, y, 0, x, y, r * 1.5); g.addColorStop(0, 'rgba(255,255,250,1)'); g.addColorStop(0.55, 'rgba(255,246,220,.95)'); g.addColorStop(1, 'rgba(255,220,150,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.5, 0, 7); ctx.fill(); ctx.restore();
}
function glowLine(x1, y1, x2, y2, col, w, p, dash, off) { if (p !== undefined && p <= 0) return; const q = p === undefined ? 1 : p; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 12 * K; line(x1, y1, x1 + (x2 - x1) * q, y1 + (y2 - y1) * q, col, w || 3, dash, off); ctx.restore(); }
function glowArrow(x1, y1, x2, y2, col, w, p) {   // an arrow with a head that fits its weight, grown to fraction p
  const q = p === undefined ? 1 : clamp(p); if (q <= 0.01) return; w = w || 5; const X2 = x1 + (x2 - x1) * q, Y2 = y1 + (y2 - y1) * q, L = Math.hypot(X2 - x1, Y2 - y1), h = Math.min(w * 4.2, L * 0.6), ux = (X2 - x1) / L, uy = (Y2 - y1) / L;
  ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 8 * K; line(x1, y1, X2 - ux * h * 0.7, Y2 - uy * h * 0.7, col, w); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(X2, Y2); ctx.lineTo(X2 - ux * h - uy * h * 0.46, Y2 - uy * h + ux * h * 0.46); ctx.lineTo(X2 - ux * h + uy * h * 0.46, Y2 - uy * h - ux * h * 0.46); ctx.closePath(); ctx.fill(); ctx.restore();
}
function arcArrow(cx, cy, rx, ry, a0, a1, col, w, p, rot) {     // an arrow along an ellipse arc (radians, canvas sense)
  const q = p === undefined ? 1 : clamp(p); if (q <= 0.02) return; const e = a0 + (a1 - a0) * q, s = Math.sign(a1 - a0), c = Math.cos(rot || 0), n = Math.sin(rot || 0), at = (a) => { const x = rx * Math.cos(a), y = ry * Math.sin(a); return [cx + x * c - y * n, cy + x * n + y * c]; };
  w = w || 5; const h = w * 3.6, P = at(e), m = Math.max(rx, ry), B = at(e - s * h * 0.75 / m); ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 8 * K; ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath();
  const N = 48, eb = e - s * h * 0.6 / m; for (let i = 0; i <= N; i++) { const z = at(a0 + (eb - a0) * i / N); i ? ctx.lineTo(z[0], z[1]) : ctx.moveTo(z[0], z[1]); } ctx.stroke();
  const L = Math.hypot(P[0] - B[0], P[1] - B[1]) || 1, ux = (P[0] - B[0]) / L, uy = (P[1] - B[1]) / L; ctx.beginPath(); ctx.moveTo(P[0] + ux * h * 0.3, P[1] + uy * h * 0.3); ctx.lineTo(P[0] - ux * h * 0.7 - uy * h * 0.5, P[1] - uy * h * 0.7 + ux * h * 0.5); ctx.lineTo(P[0] - ux * h * 0.7 + uy * h * 0.5, P[1] - uy * h * 0.7 - ux * h * 0.5); ctx.closePath(); ctx.fill(); ctx.restore();
}
function strikeOut(x0, x1, y, p, col) { if (p > 0) glowLine(HE ? x1 : x0, y + 5, HE ? x0 : x1, y - 5, col || C.d, 6, p); }
function badge(n, x, y, r, col, on) { ctx.save(); dot(x, y, r, on === false ? 'rgba(10,18,40,.85)' : col || C.star); circle(x, y, r, col || C.star, 2.5); ctx.restore(); text(String(n), x, y + 2, on === false ? (col || C.star) : C.onStar, F.SN(Math.round(r * 1.05))); }
function qm(x, y, size, col, p) { const s = p === undefined ? 1 : 0.4 + 0.6 * spring(clamp(p)); if (p !== undefined && p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= p === undefined ? 1 : clamp(p * 2); ctx.shadowColor = col || C.star; ctx.shadowBlur = 24 * K; text('?', 0, 0, col || C.star, F.SN(size)); ctx.restore(); }
function pulse(x, y, t, col, r) { for (let i = 0; i < 3; i++) { const u = ((t * 0.7 + i / 3) % 1); ctx.save(); ctx.globalAlpha *= (1 - u) * 0.8; circle(x, y, (r || 34) * (0.2 + u), col, 2.5); ctx.restore(); } ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 14 * K; dot(x, y, 6, col); ctx.restore(); }

/* ------------------------------------------------------------------ a clock with a real face */
/* sec: the time of day in seconds (hands move smoothly). o: {name: under the dial, col, sc: colour of the second hand, wedge: [s0, s1] seconds marked on the dial} */
function clockFace(x, y, r, sec, o) {
  o = o || {}; const col = o.col || C.star; ctx.save();
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = r * 0.28 * K; ctx.shadowOffsetY = r * 0.08 * K; let g = ctx.createLinearGradient(x - r, y - r, x + r, y + r); g.addColorStop(0, '#e9eef8'); g.addColorStop(0.32, '#5c6a86'); g.addColorStop(0.62, '#2b3650'); g.addColorStop(1, '#aab7d0'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
  g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, '#1f2c50'); g.addColorStop(1, '#070d20'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 0.93, 0, 7); ctx.fill(); circle(x, y, r * 0.93, 'rgba(0,0,0,.6)', r * 0.012); circle(x, y, r * 0.885, hx(col, '55'), Math.max(1, r * 0.01));
  for (let i = 0; i < 60; i++) { const a = i * 6 * D2R, h = i % 5 === 0, q = i % 15 === 0; if (r < 60 && !h) continue; line(x + r * (q ? 0.70 : h ? 0.74 : 0.82) * Math.sin(a), y - r * (q ? 0.70 : h ? 0.74 : 0.82) * Math.cos(a), x + r * 0.86 * Math.sin(a), y - r * 0.86 * Math.cos(a), q ? col : h ? C.text : 'rgba(182,190,204,.65)', r * (q ? 0.034 : h ? 0.022 : 0.010)); }
  const hand = (deg, L, w, c, tail) => { const a = deg * D2R; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 6 * K; ctx.shadowOffsetY = 3 * K; line(x - r * (tail || 0.1) * Math.sin(a), y + r * (tail || 0.1) * Math.cos(a), x + r * L * Math.sin(a), y - r * L * Math.cos(a), c, r * w); ctx.restore(); };
  if (o.wedge) { const a0 = (o.wedge[0] / 60) * 360 * D2R - Math.PI / 2, a1 = (o.wedge[1] / 60) * 360 * D2R - Math.PI / 2; ctx.save(); ctx.fillStyle = rgba(C.d, 0.55); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.86, a0, a1); ctx.closePath(); ctx.fill(); ctx.restore(); }
  hand((sec / 3600 % 12) * 30, 0.46, 0.060, C.text); hand((sec / 60 % 60) * 6, 0.70, 0.042, C.text); if (o.second !== false) hand((sec % 60) * 6, 0.80, 0.018, o.sc || col, 0.18);
  dot(x, y, r * 0.055, o.sc || col); dot(x, y, r * 0.022, '#0a1022');
  if (o.name) say(o.name, x, y + r + Math.max(26, r * 0.3), Math.max(28, r * 0.34), col);
  g = ctx.createLinearGradient(x, y - r, x, y + r * 0.2); g.addColorStop(0, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - r * 0.42, r * 0.72, r * 0.46, 0, 0, 7); ctx.fill(); ctx.restore();
}

/* ------------------------------------------------------------------ pictures from files and stills from the 3-D layer */
const IMG = {};
async function loadImages(m) { await Promise.all(Object.entries(m).map(async ([k, f]) => { const i = new Image(); i.src = f; await i.decode(); IMG[k] = i; })); }
const STILL = {};
function still(key, o) {                          // a 3-D Earth or sky picture drawn once, used as an image afterwards; .r = the globe's radius in design px
  if (!STILL[key]) { const c = document.createElement('canvas'); c.width = Math.round(W * K); c.height = Math.round(H * K); const keep = ctx; ctx = c.getContext('2d'); ctx.setTransform(K, 0, 0, K, 0, 0); const P = G3.earth(o); ctx = keep; const D = G3.len(o.cam); STILL[key] = { cv: c, P: P, r: Math.tan(Math.asin(1 / D)) / Math.tan((o.fov || 35) * D2R / 2) * H / 2 }; }
  return STILL[key];
}
function globeStill(key, cx, cy, r, o) {          // a globe (no sky) of radius r at (cx, cy); returns the projector mapped to the frame
  const s = still(key, Object.assign({ cam: [0.6, 0.7, 3.2], fov: 38, sky: false }, o)), k = r / s.r; ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(s.cv, cx - W / 2 * k, cy - H / 2 * k, W * k, H * k); ctx.restore();
  return (v) => { const q = s.P(v); return { x: cx + (q.x - W / 2) * k, y: cy + (q.y - H / 2) * k, hid: q.hid, d: q.d }; };
}
function skyBack(t, o) {                          // the real sky, for scenes that are not in orbit. It stands still: a drifting star field costs 4 Mbit/s
  o = o || {}; const s = still('sky' + (o.key || 1), { cam: [0, 0, 5], look: [Math.sin(o.key || 1) * 5, Math.cos((o.key || 1) * 2) * 2, 0], earth: false, fov: 62, stars: 0.7 });
  ctx.drawImage(s.cv, 0, 0, W, H); const g = ctx.createRadialGradient(640, 300, 0, 640, 300, 760); g.addColorStop(0, 'rgba(38,62,130,.34)'); g.addColorStop(1, 'rgba(10,16,44,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); vignette(0.6);
}
function ghostCard(t, t0, x, y, w, h) { const a = 1 - lin(t, t0 + 0.1, 0.4); if (a > 0) grp(a * 0.55, () => glass(x, y, w, h, { a: 0.5 })); }      // the empty place of a card that fills at t0
function clipCard(x, y, w, h, fn, o) { glass(x, y, w, h, o); ctx.save(); rrect(x + 1, y + 1, w - 2, h - 2, (o && o.r) || 22); ctx.clip(); fn(); ctx.restore(); }

/* ------------------------------------------------------------------ axes in the chapter colours: X orange, Y green, Z blue */
function triadAt(P, at, R3, L, o) {               // P: a projector; at: the origin; R3: three unit vectors; L: length; o: {a, names, w, dash, p}
  o = o || {}; const O = P(at), cols = [C.b, C.c, C.a], nm = o.names || ['X', 'Y', 'Z'];
  R3.map((v, i) => ({ i: i, q: P(G3.add(at, v, L * (o.p === undefined ? 1 : clamp(o.p * 1.6 - i * 0.3)))), e: P(G3.add(at, v, L * 1.10)) })).sort((m, n) => n.q.d - m.q.d).forEach((k) => {
    if (o.dash) { line(O.x, O.y, k.q.x, k.q.y, hx(cols[k.i], 'bb'), o.w || 4, [10, 9]); } else glowArrow(O.x, O.y, k.q.x, k.q.y, cols[k.i], o.w || 6);
    if (o.names !== null) grp(o.p === undefined ? 1 : clamp(o.p * 3 - 2), () => say(nm[k.i], k.e.x, k.e.y, o.size || 30, cols[k.i], 'center'));
  });
}
