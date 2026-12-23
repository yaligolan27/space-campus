/* Course videos: the shared renderer core (tokens, fonts, language, timing, primitives, backdrop, tags, captions).
   A video page loads this file first, then its own scene file (for example ch01_opening.js), which adds its strings to DICT,
   draws its scenes and calls makeVideo(). Both are classic scripts, so the scene file sees everything declared here.
   Every frame is a pure function of t (seconds), drawn in a 1280x720 design space and scaled by k (init(tl, k)).
   The timeline's screen, or without it its lang ('en' | 'he'), picks the language of every word on screen; captions are always Hebrew (row.cap).
   In Hebrew, layouts that follow reading order (lists, sequences) are mirrored with X(); diagrams and graphs are not.
   The primitives are the ones of the course opening video (opening.js, which predates this file and keeps its own copy).
   API of a video: VIDEO.init(timeline, scale, canvas) · VIDEO.draw(t, {captions}) · VIDEO.frame(i) -> PNG data URL. */
'use strict';
const W = 1280, H = 720;
const C = {
  sky: '#040714', skySunk: '#01030b', bg2: '#0b1223', panel: '#12192c', panel3: '#1c2539', line: '#27314b',
  hair2: 'rgba(255,255,255,.14)', text: '#f3f0e7', ink2: '#b6becc', muted: '#8b96a8',
  star: '#f4c767', starHot: '#fdf2d0', starDeep: '#dd9231', onStar: '#231500', flare: '#fe844b', ice: '#a0d3ee',
  a: '#77c9f3', b: '#ff935c', c: '#67dab2', d: '#f89da8', e: '#c4acf2', you: '#f4c767', ok: '#66dc9e'
};
const F = {
  LABEL: '600 22px "Noto Sans Hebrew"', SMALL: '600 16px "Noto Sans Hebrew"', CAP: '600 28px "Noto Sans Hebrew"',
  NUM: (s) => '700 ' + s + 'px "Handjet"', SN: (s) => '700 ' + s + 'px "Noto Sans Hebrew"', DISP: (s) => '700 ' + s + 'px "Karantina"', UI: (s, w) => (w || 600) + ' ' + s + 'px "Noto Sans Hebrew"'
};
const D2R = Math.PI / 180;

let ctx, cvs, K = 1, TL = null, R = {}, DUR = 0, FPS = 30, HE = false;

/* ------------------------------------------------------------------ language */
const HEB = /[\u0590-\u05ff]/;
const DICT = {      // on-screen English -> Hebrew; a scene file adds its own strings with Object.assign(DICT, {...})
  'illustration': 'איור להמחשה', 'not to scale': 'לא בקנה מידה', 'speed exaggerated': 'המהירות מוגזמת',
  'altitude to scale': 'הגובה בקנה מידה', 'distances to scale': 'המרחקים בקנה מידה', 'heights exaggerated': 'הגבהים מוגזמים'
};
const T = (s) => (HE && Object.prototype.hasOwnProperty.call(DICT, s)) ? DICT[s] : s;
const X = (x) => HE ? W - x : x;                                   // mirror an x in reading-order layouts
const RX = (x0, w) => HE ? W - x0 - w : x0;                        // mirror a box
const AL = (a) => !HE ? a : a === 'left' ? 'right' : a === 'right' ? 'left' : a;
function fontFor(s, font) {     // Handjet has no Hebrew: Hebrew strings in a NUM font are set in Noto Sans Hebrew 700 at 80 %
  if (!HEB.test(s)) return font;
  const m = /^(\d+) (\d+(?:\.\d+)?)px "Handjet"$/.exec(font);
  return m ? '700 ' + Math.round(parseFloat(m[2]) * 0.8) + 'px "Noto Sans Hebrew"' : font;
}

/* ------------------------------------------------------------------ timing */
const S = (id) => R[id].t, E = (id) => R[id].t + R[id].d, DD = (id) => R[id].d;
const at = (id, f) => R[id].t + f * R[id].d;              // a fraction of the row
const cue = (id, k) => R[id].t + (R[id].cues && R[id].cues[k] !== undefined ? R[id].cues[k] : 0);   // a word inside the row
const clamp = (x, a, b) => Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, x));
const lin = (t, t0, d) => d <= 0 ? (t >= t0 ? 1 : 0) : clamp((t - t0) / d);
const eo3 = (u) => 1 - Math.pow(1 - u, 3);
const eio3 = (u) => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
const mixN = (a, b, u) => a + (b - a) * u;
function bezier(x1, y1, x2, y2) {     // CSS cubic-bezier, solved for x
  return function (x) {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let lo = 0, hi = 1, s = x;
    for (let i = 0; i < 30; i++) {
      s = (lo + hi) / 2;
      const bx = 3 * (1 - s) * (1 - s) * s * x1 + 3 * (1 - s) * s * s * x2 + s * s * s;
      if (bx < x) lo = s; else hi = s;
    }
    return 3 * (1 - s) * (1 - s) * s * y1 + 3 * (1 - s) * s * s * y2 + s * s * s;
  };
}
const spring = bezier(0.2, 0.9, 0.3, 1.2);
const pop = (t, t0, d) => { const u = lin(t, t0, d || 0.35); return { a: clamp(u * 1.6), s: 0.6 + 0.4 * spring(u), on: t >= t0 }; };
const fade = (t, t0, d) => lin(t, t0, d === undefined ? 0.4 : d);
const fadeOut = (t, t0, d) => 1 - lin(t, t0, d === undefined ? 0.4 : d);
const window01 = (t, t0, t1, fi, fo) => Math.min(fade(t, t0, fi), fadeOut(t, t1 - (fo === undefined ? 0.4 : fo), fo === undefined ? 0.4 : fo));

/* ------------------------------------------------------------------ colour */
function rgb(hex) { const n = parseInt(hex.slice(1, 7), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function rgba(hex, a) { const c = rgb(hex); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (+a).toFixed(4) + ')'; }
function mix(h1, h2, u) { const a = rgb(h1), b = rgb(h2); return '#' + [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * u).toString(16).padStart(2, '0')).join(''); }
const hx = (hex, byte) => hex + byte;      // '#77c9f3' + '33'

/* ------------------------------------------------------------------ prng */
function prng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function grp(a, fn) { if (a <= 0.002) return; ctx.save(); ctx.globalAlpha *= clamp(a); fn(); ctx.restore(); }
function popAt(p, x, y, fn) { if (!p.on || p.a <= 0.002) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.scale(p.s, p.s); ctx.translate(-x, -y); fn(); ctx.restore(); }
function dot(x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); }
function circle(x, y, r, col, w, dash) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); }
function line(x1, y1, x2, y2, col, w, dash, off) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.5; ctx.lineCap = 'round';
  if (dash) { ctx.setLineDash(dash); ctx.lineDashOffset = off || 0; }
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
}
function partLine(x1, y1, x2, y2, p, col, w, dash, off) { if (p <= 0) return; line(x1, y1, x1 + (x2 - x1) * p, y1 + (y2 - y1) * p, col, w, dash, off); }
function arrow(x1, y1, x2, y2, col, w, dash) {      // same as arrow() in the chapter simulations
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 3; ctx.lineCap = 'round';
  if (dash) ctx.setLineDash(dash);
  if (len < 1) { ctx.restore(); return; }
  const ux = dx / len, uy = dy / len, head = Math.min(12, len * 0.45);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5);
  ctx.lineTo(x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5); ctx.closePath(); ctx.fill(); ctx.restore();
}
function text(s, x, y, col, font, align, opts) {   // align 'left' | 'right' are absolute, also for Hebrew (right-to-left) strings
  opts = opts || {};
  const heb = HEB.test(s);
  ctx.save(); ctx.font = fontFor(s, font || F.LABEL); ctx.fillStyle = col || C.text; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle';
  ctx.direction = (opts.rtl || heb) ? 'rtl' : 'ltr'; if (opts.ls && !heb) ctx.letterSpacing = opts.ls;
  ctx.fillText(s, x, y); ctx.restore();
}
function measure(s, font, ls) {
  const heb = HEB.test(s);
  ctx.save(); ctx.font = fontFor(s, font); ctx.direction = heb ? 'rtl' : 'ltr'; if (ls && !heb) ctx.letterSpacing = ls;
  const w = ctx.measureText(s).width; ctx.restore(); return w;
}
function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(r, h / 2, w / 2)); }
function chip(s, x, y, col, anchor, big) {        // CHIP: label pill. anchor: 'center' (x = centre) | 'right' (x = right edge) | 'left'
  const font = big ? F.NUM(40) : F.LABEL, tw = measure(s, font);
  const w = big ? 200 : tw + 28, h = big ? 60 : 36;
  const x0 = anchor === 'right' ? x - w : anchor === 'left' ? x : x - w / 2;
  ctx.save(); rrect(x0, y - h / 2, w, h, 999); ctx.fillStyle = hx(C.panel, 'd9'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  text(s, x0 + w / 2, y + (big ? 2 : 1), big ? C.text : col, font);
  return { x: x0, y: y - h / 2, w: w, h: h };
}
function pad(s, x, y, font, col, align) {          // NUM label on a --sky c0 backing pad (DIM labels)
  const w = measure(s, font), h = parseInt(fontFor(s, font).match(/(\d+)px/)[1], 10) * 0.9;
  const x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
  ctx.save(); ctx.fillStyle = hx(C.sky, 'c0'); rrect(x0 - 6, y - h / 2 - 2, w + 12, h + 4, 4); ctx.fill(); ctx.restore();
  text(s, x, y + 1, col, font, align);
}
function dim(x1, y1, x2, y2, p, label, lx, ly, align, font, col) {   // DIM: double-headed thin arrow + NUM label
  if (p <= 0) return;
  const mx = x1 + (x2 - x1) * p, my = y1 + (y2 - y1) * p, c = col || C.ink2;
  arrow((x1 + mx) / 2, (y1 + my) / 2, mx, my, c, 1.5); arrow((x1 + mx) / 2, (y1 + my) / 2, x1, y1, c, 1.5);
  if (label) grp(clamp((p - 0.5) * 2), () => pad(label, lx, ly, font || F.NUM(30), c === C.ink2 ? C.text : c, align));
}
function earth(cx, cy, r) {          // EARTH, house style (earth() in the chapter 1 sims) + atmosphere ring
  const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
  g.addColorStop(0, hx(C.a, 'cc')); g.addColorStop(1, hx(C.a, '33'));
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.fillStyle = C.sky; ctx.fill(); ctx.fillStyle = g; ctx.fill();   // opaque under the house gradient: no stars through the planet
  ctx.strokeStyle = hx(C.a, '88'); ctx.lineWidth = 1.5; ctx.stroke();
  ctx.strokeStyle = rgba(C.ice, 0.2); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
}
function sat(x, y, gold) {           // SAT: the followed satellite (gold); gold < 1 cross-fades it to --text
  gold = gold === undefined ? 1 : gold;
  if (gold > 0) { const g = ctx.createRadialGradient(x, y, 0, x, y, 16); g.addColorStop(0, rgba(C.star, 0.4 * gold)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 16, 0, 2 * Math.PI); ctx.fill(); }
  dot(x, y, 5, mix(C.text, C.you, gold));
}
function saticon(x, y, s, rot, stroke) {   // SATICON(s): body + two solar panels on struts
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  const b = 12 * s, pw = 16 * s, ph = 8 * s, st = 4 * s;
  ctx.strokeStyle = stroke || C.text; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-b / 2 - st, 0); ctx.lineTo(-b / 2, 0); ctx.moveTo(b / 2, 0); ctx.lineTo(b / 2 + st, 0); ctx.stroke();
  ctx.fillStyle = hx(C.a, 'cc');
  ctx.fillRect(-b / 2 - st - pw, -ph / 2, pw, ph); ctx.fillRect(b / 2 + st, -ph / 2, pw, ph);
  ctx.fillStyle = C.panel3; rrect(-b / 2, -b / 2, b, b, 2 * s); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function person(x, y, col) {          // PERSON(x, y): head + shoulders
  ctx.save(); ctx.strokeStyle = col || C.ink2; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(x, y - 14, 10, 0, 2 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y + 22, 20, 22, 0, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore();
}
function stick(x, y) {                // STICK(x, y): 40 px figure, feet at (x, y), looking up
  ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x + 1, y - 35, 5, 0, 2 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 14); ctx.lineTo(x - 6, y); ctx.moveTo(x, y - 14); ctx.lineTo(x + 6, y);
  ctx.moveTo(x, y - 25); ctx.lineTo(x - 8, y - 17); ctx.moveTo(x, y - 25); ctx.lineTo(x + 8, y - 18); ctx.stroke(); ctx.restore();
}
function tri(p1, p2, p3, fill, stroke, w) { ctx.save(); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w || 1; ctx.stroke(); } ctx.restore(); }
function rrectDraw(x, y, w, h, r, p, col, lw) {   // a rounded rectangle drawn clockwise from the top centre, fraction p
  if (p <= 0) return;
  const per = 2 * (w + h - 4 * r) + 2 * Math.PI * r;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.setLineDash([per * p, per + 10]);
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r); ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.lineTo(x + w / 2, y); ctx.stroke(); ctx.restore();
}
function tangents(px, py, cx, cy, r) {   // tangent points from P to the circle (cx, cy, r)
  const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos(r / d);
  return [[cx + r * Math.cos(a + b), cy + r * Math.sin(a + b)], [cx + r * Math.cos(a - b), cy + r * Math.sin(a - b)]];
}
function card(x, y, w, h, stroke, fillA) { ctx.save(); rrect(x, y, w, h, 16); ctx.fillStyle = hx(C.panel, fillA || 'e6'); ctx.fill(); ctx.strokeStyle = stroke || C.hair2; ctx.lineWidth = stroke ? 2 : 1; ctx.stroke(); ctx.restore(); }
function kicker(s, x, y, col) { text(s, x, y, col || C.a, F.NUM(26), 'center', { ls: '0.14em' }); }
function checkMark(x, y, s, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3 * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - 9 * s, y); ctx.lineTo(x - 3 * s, y + 6 * s); ctx.lineTo(x + 9 * s, y - 7 * s); ctx.stroke(); ctx.restore(); }
function crossMark(x, y, s, col) { line(x - 7 * s, y - 7 * s, x + 7 * s, y + 7 * s, col, 3 * s); line(x + 7 * s, y - 7 * s, x - 7 * s, y + 7 * s, col, 3 * s); }
function star5(x, y, r, col) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; ctx.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); } ctx.closePath(); ctx.fill(); ctx.restore(); }
function flame(x, y, s) {           // (x, y) = bottom centre
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createLinearGradient(0, -36, 0, 0); g.addColorStop(0, C.star); g.addColorStop(1, C.flare);
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-16, 0, -18, -14, -8, -24); ctx.bezierCurveTo(-6, -16, -2, -14, -1, -16);
  ctx.bezierCurveTo(-4, -26, 2, -32, 4, -36); ctx.bezierCurveTo(6, -26, 18, -20, 14, -8); ctx.bezierCurveTo(12, -2, 8, 0, 0, 0); ctx.fill();
  ctx.fillStyle = C.starHot; ctx.beginPath(); ctx.moveTo(0, -2); ctx.bezierCurveTo(-7, -2, -8, -9, -3, -14); ctx.bezierCurveTo(-2, -10, 1, -9, 2, -12); ctx.bezierCurveTo(5, -8, 7, -4, 0, -2); ctx.fill();
  ctx.restore();
}

/* ------------------------------------------------------------------ backdrop, stars, tags, captions */
let STARS = [];
function bg() {
  ctx.fillStyle = C.sky; ctx.fillRect(0, 0, W, H);
  let g = ctx.createRadialGradient(1088, -72, 0, 1088, -72, 900); g.addColorStop(0, 'rgba(31,36,84,.9)'); g.addColorStop(0.6, 'rgba(31,36,84,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  g = ctx.createRadialGradient(0, 792, 0, 0, 792, 760); g.addColorStop(0, 'rgba(9,30,58,.8)'); g.addColorStop(0.6, 'rgba(9,30,58,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function stars(t) {
  for (const s of STARS) {
    const x = ((s.x - 2 * t) % W + W) % W, a = s.a * (0.85 + 0.15 * Math.sin(2 * Math.PI * t / s.T + s.ph));
    dot(x, s.y, s.r, rgba(s.c, a));
  }
}
const TAGS = [];   // [t0, t1, [lines], [line start times] or null, x or undefined (default X(52))]; filled by the scene file
function tagLayer(t) {
  for (const g of TAGS) {
    const a = window01(t, g[0], g[1], 0.3, 0.3); if (a <= 0) continue;
    const x = g[4] === undefined ? X(52) : g[4];
    grp(a, () => g[2].forEach((s, i) => {
      const la = g[3] && g[3][i] ? fade(t, g[3][i], 0.3) : 1;
      grp(la, () => { circle(x, 56 + 22 * i, 3.2, C.muted, 1.4); text(T(s), x + (HE ? -10 : 10), 56 + 22 * i + 1, C.muted, F.SMALL, AL('left')); });
    }));
  }
}
function captions(t) {
  const row = TL.rows.find((r) => t >= r.t && t < r.t + r.d);
  if (!row || !row.cap) return;
  let lines = [row.cap];
  if (measure(row.cap, F.CAP) > 1040) {       // two lines, split near the middle
    const w = row.cap.split(' '); let best = 1, bd = 1e9;
    for (let i = 1; i < w.length; i++) { const d = Math.abs(measure(w.slice(0, i).join(' '), F.CAP) - measure(w.slice(i).join(' '), F.CAP)); if (d < bd) { bd = d; best = i; } }
    lines = [w.slice(0, best).join(' '), w.slice(best).join(' ')];
  }
  const ys = lines.length === 1 ? [658] : [640, 676];
  lines.forEach((s, i) => {
    const w = measure(s, F.CAP);
    ctx.save(); ctx.fillStyle = rgba(C.sky, 0.78); rrect(640 - w / 2 - 20, ys[i] - 18 - 8, w + 40, 36 + 16, 14); ctx.fill(); ctx.restore();
    text(s, 640, ys[i] + 1, C.text, F.CAP, 'center', { rtl: true });
  });
}

/* ------------------------------------------------------------------ video */
function coreInit(tl, scale, canvas) {
  TL = tl; R = {}; tl.rows.forEach((r) => { R[r.id] = r; }); DUR = tl.duration; FPS = tl.fps || 30; K = scale || 1; HE = (tl.screen || tl.lang) === 'he';
  cvs = canvas || document.getElementById('cv') || document.createElement('canvas');
  cvs.width = Math.round(W * K); cvs.height = Math.round(H * K); ctx = cvs.getContext('2d');
  const rnd = prng(1969); STARS = [];
  for (let i = 0; i < 160; i++) { const u = rnd(); STARS.push({ x: rnd() * W, y: rnd() * 600, r: 0.6 + rnd() * 1.0, a: 0.25 + rnd() * 0.6, c: u < 0.8 ? '#ffffff' : u < 0.9 ? C.ice : C.starHot, T: 2 + rnd() * 3, ph: rnd() * 2 * Math.PI }); }
  TAGS.length = 0;
}
// def.init(): precomputation after the timeline is known (tags, paths); def.scenes(t): draws everything between the stars and the tags
function makeVideo(def) {
  function draw(t, opts) {
    opts = opts || {};
    ctx.setTransform(K, 0, 0, K, 0, 0); ctx.globalAlpha = 1;
    bg(); stars(t);
    def.scenes(t);
    tagLayer(t);
    if (opts.captions !== false) captions(t);
    const veil = Math.max(1 - lin(t, 0, 0.8), lin(t, DUR - 0.8, 0.8));
    if (veil > 0) { ctx.globalAlpha = veil; ctx.fillStyle = C.sky; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  }
  function init(tl, scale, canvas) {
    coreInit(tl, scale, canvas);
    if (def.init) def.init();
    return { w: cvs.width, h: cvs.height, frames: Math.round(DUR * FPS), duration: DUR, lang: tl.lang };
  }
  function frame(i, type, q) { draw(i / FPS); return cvs.toDataURL(type || 'image/png', q); }
  return { init: init, draw: draw, frame: frame, rows: () => R };
}
