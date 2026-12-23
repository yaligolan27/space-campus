/* Space engineering course, chapter 3 "מקורות חשמל של לוויינים": what its seven videos share, over core.js, ch01_kit.js, hq.js and
   space3d.js, in this order (copy hn03_opening.html for a new page). The end of a page's script must be:
     const VIDEO = makeVideo({ init: init3, scenes(t) { .. } }); VIDEO.prepare = async () => { await G3.load(); }; window.VIDEO = VIDEO;

   Words: L2(english, hebrew) picks the language where the word is drawn, so there is no DICT block. Cards, lists and words beside a
   picture follow reading order (X, RX, SX, AL); globes, orbits, graphs, circuits and the satellite are never mirrored.
   Colours: sunlight, the panels' power, the number to look at C.star; energy stored in the battery C.c; what the devices use C.a;
   the shadow C.e; the orbit C.b; loss, failure C.d; heat HEAT.

   NUMBERS (N3): the chapter's own models, copied from sims/00-kit.js and topic-01..06.js, so that a video and its page agree
     N3.S0, N3.cell({t}) -> {voc, vmp, imp, pmp, I(v)}, N3.cycles(dod), N3.planck(nm), N3.soc(load, n) -> {pts [[orbits, share]], dead}, N3.best(kW, hours, au), N3.shadow(beta deg) -> minutes at 700 km
   3-D
     fly3(t, {night 0..1, ...options of chase3})   the satellite over the ground it flies above; night puts out the Sun on both
     orbit3(t, {u, beta, tilt, ...}) -> {P, q, dark}   a polar orbit at 700 km, to scale, seen face on, the Sun on the left: the part inside the
                                          shadow is violet; u the angle of the satellite, 0 = middle of the shadow, growing with time; q its place on the frame
     craft3(t, {wing, turn, ...options of G3.sat})  the satellite alone on the real sky
   PICTURES (centre x, y and a size unless a box is named)
     bolt3, sunDisc3, cell3(x, y, w, h), panel3(x, y, w, h, nx, ny, {lit, p, dark: [i, j]}), batt3(x, y, w, h, level, {col, p}) a box, bulb3(x, y, s, on), drop3
     dev3(kind, x, y, s, col)  signs of the seven devices: comp, att, rx, pow, heat, cam, tx
     src3(kind, x, y, s, t)    signs of the sources: batt, fuel, sun, rtg, react
     photon3(x0, y0, x1, y1, p, col, {wl, amp})   a packet of light on its way; wave3(x, y, t, col, {r0, n}) radio rings
     sput3(x, y, r, o), vang3(x, y, r)   the two satellites of the opening, r = the radius of the ball
     flow3(points, t, col, {w, n, v, on})  a wire with charges that move along it
   WORDS AND CARDS
     pill3, note3, lab3(s, x, y, col, al), num3(value, unit, x, y, col, size), tile3(t, t0, x, y, w, h, col, fn), plot3({x0, y0, x1, y1, xmin, xmax, ymin, ymax, xlog, ylog})
     title3(t, kicker, title, question, tq), take3(t, rows), close3(t, id)  the first card, the three things to remember, the last card
   THE METHOD (METHOD.md; every word on screen is Hebrew, so these are laid out from the right without X())
     steps3(t, [[from row, to row, words], ..])  the small mark in the corner: which of the questions we are in
     ask3(t, t0, s, o), rule3(t, t0, s, o)   the question, and later the rule, in the same place at the bottom of the picture (o.y moves it, o.end: when it leaves)
     ltr3(s) a sum inside Hebrew words;  close3(t, id, END3)  the last card with this method's words
     thinks3(t)   call it last: every `think` row gets its quiet ring in the caption band; nothing else on the frame may move meanwhile
     day3(x, y, r, n, p, col)   a day as a ring of 24 hours, n of them lit;  heater3(x, y, s, on) */
'use strict';
const L2 = (en, he) => (HE ? he : en);
const HEAT = '#ff7a4a', TAU3 = 2 * Math.PI, NAVY = '#0a1226';
const f3 = (v, d) => { const [a, b] = (+v).toFixed(d || 0).split('.'); return a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : ''); };
function init3() { G3.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); }
const seg3 = (t, a, b) => clamp((t - a) / (b - a));                          // 0..1 between two moments
const bump3 = (t, t0, d) => { const u = lin(t, t0, d || 0.7); return u <= 0 || u >= 1 ? 0 : Math.sin(Math.PI * u); };       // a beat on a cue word

/* ------------------------------------------------------------------ N3: the chapter's models */
const N3 = (() => {
  const H = { S0: 1361, T: 98.6, te: 35, td: 63, wh: 800, need: 487, gives: 260 };
  H.cell = (o) => {
    const t = o && o.t !== undefined ? o.t : 28, a = 0.0833 * (t + 273) / 301, voc = 2.70 - 0.0062 * (t - 28), isc = 0.52 * (1 + 0.0006 * (t - 28)), r = { voc: voc, isc: isc, I: (v) => Math.max(0, isc * (1 - Math.exp((v - voc) / a))) };
    let best = 0, bv = 0; for (let v = 0; v <= voc; v += 0.005) { const p = v * r.I(v); if (p > best) { best = p; bv = v; } } r.vmp = bv; r.pmp = best; r.imp = r.I(bv); return r;
  };
  H.cycles = (d) => 1500 * Math.pow(0.8 / d, 2.313);
  H.planck = (nm) => 1 / Math.pow(nm / 1000, 5) / (Math.exp(14388 / (nm / 1000) / 5772) - 1);
  H.shadow = (b) => { const k = Math.sqrt(1 - Math.pow(6371 / 7071, 2)) / Math.max(Math.cos(b * D2R), 1e-6); return k >= 1 ? 0 : Math.acos(k) / Math.PI * H.T; };
  H.soc = (load, n, wh) => {                // the battery over n orbits, sunlight first; dead: the orbit in which it runs out
    const us = H.td / (H.te + H.td), net = H.need - load / 0.85, gain = net > 0 ? net * 0.65 / 0.9 : net * 0.85 / 0.9; let e = H.wh, dead = null; const pts = [[0, 1]];
    for (let k = 0; k < n && dead === null; k++) for (let i = 1; i <= 40; i++) { const sun = i <= 26, u = sun ? us * i / 26 : us + (1 - us) * (i - 26) / 14; e = Math.min(H.wh, e + (sun ? gain * H.td / 26 : -load / 0.9 * H.te / 14) / 60); if (e <= 0) { e = 0; dead = k + u; } pts.push([k + u, e / H.wh]); if (dead !== null) break; }
    return { pts: pts, dead: dead, us: us };
  };
  const SRC = { batt: (P, T) => P * T * 1000 / 130, fuel: (P, T) => 17 * P + 0.37 * P * T, sun: (P, T, d) => P * (55 * d * d + 25), rtg: (P, T) => P > 1 ? Infinity : 300 * P * Math.pow(0.98, -Math.min(T / 8766, 50)), react: (P) => Math.max(400, 400 * Math.pow(P, 0.57), 150 * P) };
  H.best = (P, T, d) => Object.keys(SRC).reduce((b, k) => { const v = SRC[k](P, T, d); return v < b[1] ? [k, v] : b; }, [null, Infinity])[0];
  return H;
})();
const SRC3 = { batt: C.c, fuel: C.a, sun: C.star, rtg: C.b, react: C.d };

/* ------------------------------------------------------------------ 3-D */
function track3(lat, lon, hdg, r, u) {
  const a = lat * D2R, b = lon * D2R, h = hdg * D2R, U0 = G3.ll(lat, lon), Nn = [-Math.sin(a) * Math.cos(b), Math.cos(a), Math.sin(a) * Math.sin(b)], Ea = [-Math.sin(b), 0, -Math.cos(b)], F0 = G3.add(G3.mul(Nn, Math.cos(h)), Ea, Math.sin(h));
  const c = Math.cos(u || 0), s = Math.sin(u || 0), Up = G3.add(G3.mul(U0, c), F0, s), F1 = G3.add(G3.mul(F0, c), U0, -s), Rr = G3.cross(F1, Up);
  return { S: G3.mul(Up, r), U: Up, F: F1, m: (v) => [0, 1, 2].map((i) => F1[i] * v[0] + Up[i] * v[1] + Rr[i] * v[2]) };
}
function chase3(o) {                      // the satellite and the ground it flies over, one camera for both
  const T0 = track3(o.lat, o.lon, o.hdg, o.r || 1.11, o.u), cm = o.cam || [3.4, 3.1, 6], lk = o.look || [0, 0, 0], sn = o.sun || [0.55, 0.55, 0.62], dir = G3.add(lk, cm, -1);
  const P = G3.earth(Object.assign({ cam: T0.S, look: G3.add(T0.S, T0.m(dir)), up: T0.U, fov: o.fov || 40, sun: T0.m(o.sunE || sn), sky: 'still' }, o.earth || {}));
  if (o.sat === false) return { P: P, B: null, T: T0 };
  ctx.save(); if (o.dark) ctx.filter = 'brightness(' + (1 - o.dark).toFixed(3) + ')';                // in the shadow the foil has nothing to reflect
  const B = G3.sat(Object.assign({ cam: G3.mul(cm, o.k || 1), look: lk, fov: o.fov || 40, sun: sn, dx: o.dx || 0, dy: o.dy || 0 }, o.sat || {})); ctx.restore(); return { P: P, B: B, T: T0 };
}
function fly3(t, o) {
  o = o || {}; const n = clamp(o.night || 0), day = o.sun || [0.5, 0.62, 0.45], e = eio3(n), se = G3.unit([day[0] * (1 - e) - 0.75 * e, day[1] * (1 - e) - 0.62 * e, day[2] * (1 - e) - 0.2 * e]);
  return chase3(Object.assign({ lat: 34, lon: 6, hdg: 168, u: 0.0045 * t, cam: [3.2, 3.0, 5.6], fov: 40 }, o, { sun: day, sunE: se, dark: 0.66 * e, sat: o.sat === false ? false : Object.assign({ key: 3.4 * Math.pow(1 - e, 2), shine: 0.7 * (1 - e) + 0.10 * e }, o.sat || {}) }));
}
/* The Sun is on the left (-x) and turns towards the viewer by beta degrees. The orbit is the circle of the frame's plane, so it is never hidden. */
function orbit3(t, o) {
  o = o || {}; const b = (o.beta || 0) * D2R, s = [-Math.cos(b), 0, Math.sin(b)], r = o.r || 1.11, D = o.D || 5.2, tl = (o.tilt === undefined ? 8 : o.tilt) * D2R, yw = (o.yaw === undefined ? -6 : o.yaw) * D2R;
  const P = G3.earth({ cam: [D * Math.cos(tl) * Math.sin(yw), D * Math.sin(tl), D * Math.cos(tl) * Math.cos(yw)], look: o.look || [0, 0, 0], fov: o.fov || 34, sun: s, spin: (o.spin || 1.2) + 0.01 * t, sky: 'still', skyKey: 2, dx: o.dx || 0, dy: o.dy || 0, amb: 0.03 });
  const at = (u) => [r * Math.cos(u), r * Math.sin(u), 0], dark = (u) => { const p = at(u), d = G3.dot(p, s); return d < 0 && G3.len(G3.add(p, s, -d)) < 1; }, a = o.a === undefined ? 1 : o.a;
  if (o.cone && a > 0) {                  // the shadow itself: a tube as wide as the Earth, away from the Sun
    const q = (y, k) => P([-s[0] * k, y, -s[2] * k]), L = o.coneL || 2.6; ctx.save(); ctx.globalAlpha *= clamp(o.cone); ctx.beginPath(); [q(1, 0), q(1, L), q(-1, L), q(-1, 0)].forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); const c0 = P([0, 0, 0]); ctx.arc(c0.x, c0.y, Math.abs(q(1, 0).y - q(-1, 0).y) / 2, Math.PI / 2, -Math.PI / 2, true); ctx.closePath();
    const m0 = P([0, 0, 0]), m1 = P([-s[0] * L, 0, -s[2] * L]), g = ctx.createLinearGradient(m0.x, m0.y, m1.x, m1.y); g.addColorStop(0, rgba(C.e, 0.34)); g.addColorStop(1, rgba(C.e, 0.02)); ctx.fillStyle = g; ctx.fill(); ctx.restore();
  }
  const M = 240, pts = (f) => { let run = []; for (let i = 0; i <= M; i++) { const u = i / M * TAU3 - Math.PI; if (dark(u) === f) run.push(at(u)); else { if (run.length > 1) G3.path3(P, run, f ? C.e : C.b, f ? 6.5 : 4, { glow: f ? 12 : 7, back: 0.25 }); run = []; } } if (run.length > 1) G3.path3(P, run, f ? C.e : C.b, f ? 6.5 : 4, { glow: f ? 12 : 7, back: 0.25 }); };
  if (a > 0) grp(a, () => { pts(false); pts(true); });
  const u = o.u || 0, q = P(at(u)), dk = dark(u);
  if (o.sat !== false && a > 0) { const k = dk ? 0.12 : 1; ctx.save(); ctx.globalAlpha *= a; if (!q.hid) { ctx.shadowColor = dk ? C.e : C.star; ctx.shadowBlur = 24 * K; dot(q.x, q.y, 11, dk ? C.e : C.star); ctx.shadowBlur = 0; dot(q.x, q.y, 5, dk ? NAVY : '#fff'); } ctx.restore(); }
  return { P: P, q: q, dark: dk, at: at, isDark: dark, sun: s };
}
function craft3(t, o) {                   // the satellite alone; o.wing turns the wings (degrees); the Sun shines from the upper left, where the cells look
  o = o || {}; if (o.back !== false) skyBack(t, { key: o.key || 3 }); return G3.sat(Object.assign({ cam: [-3.2, 2.2, 8.6], fov: 36, sun: [-0.62, 0.5, 0.6], shine: 0.2, scale: 0.86, q: G3.att(0, 0, 180) }, o));
}

/* ------------------------------------------------------------------ small pictures */
function bolt3(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = col || C.star; ctx.shadowBlur = 12 * K; ctx.fillStyle = col || C.star; ctx.beginPath(); [[6, -30], [-16, 5], [-2, 5], [-7, 30], [16, -7], [2, -7]].forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); ctx.restore(); }
function sunDisc3(x, y, r, a) { ctx.save(); ctx.globalAlpha *= a === undefined ? 1 : a; let g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 2.6); g.addColorStop(0, 'rgba(255,205,110,.55)'); g.addColorStop(1, 'rgba(255,170,70,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, 7); ctx.fill(); g = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, 0, x, y, r); g.addColorStop(0, '#fffbe8'); g.addColorStop(0.7, '#ffe19a'); g.addColorStop(1, '#ffc35a'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
function cell3(x, y, w, h, o) {           // one solar cell from the front, box at (x, y); o: {hot 0..1, dark, sheen, col}
  o = o || {}; const c = Math.min(w, h) * 0.12; ctx.save(); ctx.beginPath(); ctx.moveTo(x + c, y); ctx.lineTo(x + w - c, y); ctx.lineTo(x + w, y + c); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.lineTo(x, y + c); ctx.closePath(); let g = ctx.createLinearGradient(x, y, x + w, y + h); const k = o.dark ? 0.75 : 0, z = clamp(o.hot || 0);
  g.addColorStop(0, mix(mix('#2f5cc4', '#c0492c', z), '#05070d', k)); g.addColorStop(1, mix(mix('#122a63', '#5f1c14', z), '#05070d', k)); ctx.fillStyle = g; ctx.fill(); ctx.clip();
  const n = o.n || Math.max(4, Math.round(h / 12)); ctx.strokeStyle = 'rgba(200,218,245,' + (o.dark ? 0.12 : 0.34) + ')'; ctx.lineWidth = Math.max(0.8, w / 160); for (let i = 1; i < n; i++) { ctx.beginPath(); ctx.moveTo(x, y + h * i / n); ctx.lineTo(x + w, y + h * i / n); ctx.stroke(); }
  ctx.fillStyle = 'rgba(220,230,248,' + (o.dark ? 0.2 : 0.75) + ')'; [0.33, 0.66].forEach((q) => ctx.fillRect(x + w * q - w * 0.008, y, Math.max(1.2, w * 0.016), h));
  if (o.sheen) { g = ctx.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, 'rgba(255,255,255,' + 0.30 * o.sheen + ')'); g.addColorStop(0.45, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); }
  ctx.restore();
}
function panel3(x, y, w, h, nx, ny, o) {  // a flat panel, box at (x, y); o.p: the share of its cells already laid; o.dark: a list of shaded cells
  o = o || {}; const m = Math.min(6, w * 0.02), cw = (w - 2 * m) / nx, ch = (h - 2 * m) / ny, all = nx * ny, p = o.p === undefined ? all : Math.round(all * clamp(o.p));
  ctx.save(); ctx.fillStyle = o.frame || '#1b2338'; ctx.shadowColor = 'rgba(0,2,10,.6)'; ctx.shadowBlur = 18 * K; ctx.fillRect(x, y, w, h); ctx.restore();
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (j * nx + i < p) cell3(x + m + i * cw + 1, y + m + j * ch + 1, cw - 2, ch - 2, { n: 4, hot: o.hot, sheen: o.lit === undefined ? 0.6 : o.lit, dark: o.dark && o.dark.some((q) => q === j * nx + i) });
  ctx.save(); ctx.strokeStyle = o.edge || '#c3ccdc'; ctx.lineWidth = o.lw || 2.5; ctx.strokeRect(x, y, w, h); ctx.restore();
}
function batt3(x, y, w, h, lv, o) {       // a battery standing up, box at (x, y), filled to lv; o.lie: lying, filled from the left
  o = o || {}; const col = o.col || (lv < 0.2 ? C.d : C.c), r = o.r || Math.min(w, h) * 0.13, tw = o.lie ? h * 0.42 : w * 0.42, th = Math.max(6, (o.lie ? w : h) * 0.055);
  ctx.save(); ctx.fillStyle = '#aab6ca'; if (o.lie) rrect(x + w - 2, y + (h - tw) / 2, th + 2, tw, th * 0.4); else rrect(x + (w - tw) / 2, y - th, tw, th + 2, th * 0.4); ctx.fill();
  rrect(x, y, w, h, r); ctx.fillStyle = 'rgba(8,14,32,.9)'; ctx.shadowColor = 'rgba(0,2,10,.7)'; ctx.shadowBlur = 20 * K; ctx.fill(); ctx.shadowBlur = 0; ctx.clip();
  const L = clamp(lv); if (L > 0) { const g = o.lie ? ctx.createLinearGradient(0, y, 0, y + h) : ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, mix(col, '#000000', 0.30)); g.addColorStop(0.35, mix(col, '#ffffff', 0.22)); g.addColorStop(1, mix(col, '#000000', 0.38)); ctx.fillStyle = g; if (o.lie) ctx.fillRect(x, y, w * L, h); else ctx.fillRect(x, y + h * (1 - L), w, h * L); ctx.fillStyle = 'rgba(255,255,255,.55)'; if (o.lie) ctx.fillRect(x + w * L - 3, y, 3, h); else ctx.fillRect(x, y + h * (1 - L), w, 3); }
  (o.marks || []).forEach((q) => line(x, y + h * (1 - q), x + w, y + h * (1 - q), 'rgba(255,255,255,.5)', 2, [7, 6])); ctx.restore();
  ctx.save(); rrect(x, y, w, h, r); ctx.strokeStyle = o.edge || '#c9d3e4'; ctx.lineWidth = o.lw || Math.max(2.5, Math.min(w, h) * 0.035); ctx.stroke(); ctx.restore();
}
function bulb3(x, y, s, on) {             // an old bulb, (x, y) the middle of the glass, 1 = 50 px radius
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const k = clamp(on); if (k > 0) { ctx.save(); ctx.globalAlpha *= k; const h = ctx.createRadialGradient(0, 0, 10, 0, 0, 150); h.addColorStop(0, 'rgba(255,214,120,.65)'); h.addColorStop(1, 'rgba(255,190,90,0)'); ctx.fillStyle = h; ctx.beginPath(); ctx.arc(0, 0, 150, 0, 7); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = '#8c96a8'; rrect(-19, 56, 38, 34, 7); ctx.fill(); ctx.strokeStyle = '#4e586c'; ctx.lineWidth = 3; [64, 72, 80].forEach((q) => { ctx.beginPath(); ctx.moveTo(-19, q); ctx.lineTo(19, q - 3); ctx.stroke(); });
  ctx.beginPath(); ctx.moveTo(-17, 58); ctx.bezierCurveTo(-19, 38, -48, 28, -48, -6); ctx.arc(0, -6, 48, Math.PI, 0); ctx.bezierCurveTo(48, 28, 19, 38, 17, 58); ctx.closePath(); const g = ctx.createRadialGradient(-10, -18, 4, 0, 0, 62); g.addColorStop(0, mix('#5a6785', '#fffbe4', k)); g.addColorStop(1, mix('#26314c', '#ffc968', k)); ctx.globalAlpha *= 0.55 + 0.45 * k; ctx.fillStyle = g; ctx.fill(); ctx.globalAlpha = 1; ctx.strokeStyle = mix('#8e9ab2', '#fff0c4', k); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = mix('#7f8aa2', '#ffffff', k); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-10, 54); ctx.lineTo(-14, 6); ctx.lineTo(-7, -8); ctx.lineTo(0, 6); ctx.lineTo(7, -8); ctx.lineTo(14, 6); ctx.lineTo(10, 54); ctx.stroke(); ctx.restore();
}
function dev3(k, x, y, s, col) {          // a device's sign, about 60 px at s = 1
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = ctx.fillStyle = col || C.a; ctx.lineWidth = 4; ctx.lineJoin = ctx.lineCap = 'round'; const L = (...p) => { ctx.beginPath(); p.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); }, O = (a, b, r, a0, a1) => { ctx.beginPath(); ctx.arc(a, b, r, a0 || 0, a1 === undefined ? 7 : a1); ctx.stroke(); };
  if (k === 'comp') { rrect(-17, -17, 34, 34, 5); ctx.stroke(); rrect(-7, -7, 14, 14, 2); ctx.fill(); [-10, 0, 10].forEach((q) => { L([q, -17], [q, -26]); L([q, 17], [q, 26]); L([-17, q], [-26, q]); L([17, q], [26, q]); }); }
  if (k === 'att') { O(0, 0, 22); O(0, 0, 6); [0, 1, 2].forEach((i) => { const a = i * TAU3 / 3 - 0.5; L([7 * Math.cos(a), 7 * Math.sin(a)], [21 * Math.cos(a), 21 * Math.sin(a)]); }); }
  if (k === 'rx' || k === 'tx') { L([0, 24], [0, -4]); L([-10, 24], [10, 24]); ctx.beginPath(); ctx.arc(0, -8, 5, 0, 7); ctx.fill(); [14, 24].forEach((r) => { O(0, -8, r, -0.75, 0.75); O(0, -8, r, Math.PI - 0.75, Math.PI + 0.75); }); if (k === 'rx') { L([14, 10], [14, 24]); L([9, 18], [14, 24], [19, 18]); } else { L([14, 24], [14, 10]); L([9, 16], [14, 10], [19, 16]); } }
  if (k === 'pow') { ctx.beginPath(); [[4, -26], [-14, 4], [-2, 4], [-5, 26], [14, -6], [2, -6]].forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); }
  if (k === 'heat') [-14, 0, 14].forEach((q) => { ctx.beginPath(); ctx.moveTo(q, 22); ctx.bezierCurveTo(q - 12, 8, q + 12, -6, q, -22); ctx.stroke(); });
  if (k === 'cam') { rrect(-26, -14, 52, 36, 6); ctx.stroke(); O(0, 4, 11); L([-10, -14], [-6, -22], [6, -22], [10, -14]); }
  ctx.restore();
}
function rtgPellet3(x, y, r, t) { const k = 0.9 + 0.1 * Math.sin(t * 2.1); ctx.save(); ctx.shadowColor = HEAT; ctx.shadowBlur = r * 1.4 * K * k; const g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.3, r * 0.1, x, y, r * 1.1); g.addColorStop(0, '#ffe2b0'); g.addColorStop(0.45, '#ff8a3c'); g.addColorStop(1, '#a5260c'); ctx.fillStyle = g; rrect(x - r, y - r * 0.82, 2 * r, r * 1.64, r * 0.32); ctx.fill(); ctx.restore(); }
function src3(k, x, y, s, t) {            // a source's sign, about 90 px at s = 1
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (k === 'batt') batt3(-24, -34, 48, 74, 0.8, { col: C.c });
  if (k === 'sun') panel3(-46, -32, 92, 64, 4, 3, { lit: 0.7 });
  if (k === 'fuel') { [[-34, C.a, 'H'], [34, '#e6ecf6', 'O']].forEach(([q, c, n]) => { ctx.save(); rrect(q - 15, -36, 30, 46, 14); ctx.fillStyle = hx(c, '55'); ctx.fill(); ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); text(n, q, -12, C.text, F.SN(26)); line(q, 10, q * 0.4, 24, c, 4); }); rrect(-16, 12, 32, 30, 5); ctx.fillStyle = '#25304c'; ctx.fill(); ctx.strokeStyle = C.text; ctx.lineWidth = 3; ctx.stroke(); line(0, 14, 0, 40, C.star, 4); }
  if (k === 'rtg') { for (let i = -2; i <= 2; i++) { ctx.fillStyle = '#39435c'; ctx.fillRect(i * 17 - 3, -38, 6, 76); } rrect(-42, -20, 84, 40, 8); ctx.fillStyle = '#28324c'; ctx.fill(); ctx.strokeStyle = '#aeb9cd'; ctx.lineWidth = 3; ctx.stroke(); [-24, 0, 24].forEach((q) => rtgPellet3(q, 0, 9, t + q)); }
  if (k === 'react') { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = i * TAU3 / 6 + Math.PI / 6; ctx.lineTo(40 * Math.cos(a), 40 * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = '#28324c'; ctx.fill(); ctx.strokeStyle = '#aeb9cd'; ctx.lineWidth = 3; ctx.stroke(); for (let i = 0; i < 7; i++) { const a = i * TAU3 / 6, q = i === 6 ? 0 : 21; ctx.save(); ctx.shadowColor = C.a; ctx.shadowBlur = 10 * K; dot(q * Math.cos(a), q * Math.sin(a), 7, mix(C.a, '#ffffff', 0.35 + 0.3 * Math.sin(t * 4 + i))); ctx.restore(); } }
  ctx.restore();
}
function photon3(x0, y0, x1, y1, p, col, o) {        // a wave packet that travels from (x0, y0) to (x1, y1); its middle is at fraction p
  o = o || {}; if (p <= 0 || p >= 1 && !o.stay) return; const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, c = L * clamp(p), wl = o.wl || 22, A = o.amp || 15, hw = o.len || 62;
  ctx.save(); ctx.globalAlpha *= Math.min(1, p * 8, o.stay ? 1 : (1 - p) * 10); ctx.strokeStyle = col; ctx.lineWidth = o.w || 5; ctx.lineCap = ctx.lineJoin = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 14 * K; ctx.beginPath();
  for (let i = -hw; i <= hw; i += 2) { const e = Math.exp(-Math.pow(i / (hw * 0.5), 2)), q = A * e * Math.sin(TAU3 * i / wl), x = x0 + ux * (c + i) - uy * q, y = y0 + uy * (c + i) + ux * q; i === -hw ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
}
function wave3(x, y, t, col, o) { o = o || {}; const n = o.n || 4, r0 = o.r0 || 60, r1 = o.r1 || 420; for (let i = 0; i < n; i++) { const u = ((t * (o.v || 0.45) + i / n) % 1); ctx.save(); ctx.globalAlpha *= (o.a === undefined ? 0.75 : o.a) * (1 - u) * Math.min(1, u * 6); circle(x, y, r0 + (r1 - r0) * u, col, 4); ctx.restore(); } }
function ball3(x, y, r, c0, c1, c2) { ctx.save(); ctx.shadowColor = 'rgba(0,2,10,.7)'; ctx.shadowBlur = r * 0.3 * K; const g = ctx.createRadialGradient(x - r * 0.42, y - r * 0.48, r * 0.04, x, y, r); g.addColorStop(0, c0); g.addColorStop(0.35, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
function sput3(x, y, r, o) {              // Sputnik 1: a polished ball of 58 cm and four long whips that lean back; o.flip: the whips to the left; o.cut: shows its inside, filled with batteries to o.fill at the charge o.lv
  o = o || {}; const fl = o.flip ? -1 : 1; ctx.save(); ctx.lineCap = 'round'; [0, 1, 2, 3].forEach((i) => line(x + fl * r * 0.62, y + r * (i - 1.5) * 0.30, x + fl * r * (3.9 - (i % 2) * 0.4), y + r * ((i - 1.5) * 1.05 + 0.1), i % 2 ? '#aeb8ca' : '#e2e8f3', Math.max(3, r * 0.035))); ctx.restore();
  ball3(x, y, r, '#ffffff', '#c3ccdb', '#3c475f'); circle(x, y, r * 0.995, 'rgba(230,238,250,.4)', 2); ctx.save(); ctx.strokeStyle = 'rgba(20,28,48,.55)'; ctx.lineWidth = Math.max(2, r * 0.02); ctx.beginPath(); ctx.ellipse(x, y, r * 0.16, r, 0, 0, 7); ctx.stroke(); ctx.restore();
  const c = clamp(o.cut || 0); if (c > 0) { ctx.save(); ctx.globalAlpha *= c; ctx.beginPath(); ctx.arc(x, y, r * 0.88, 0, 7); ctx.clip(); ctx.fillStyle = '#0a1226'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); const f = clamp(o.fill || 0); let top = y + r * 0.88 - f * 1.76 * r; ctx.fillStyle = '#26324e'; ctx.fillRect(x - r, top, 2 * r, 2 * r); const lv = clamp(o.lv === undefined ? 1 : o.lv), col = lv < 0.25 ? C.d : C.c, g = ctx.createLinearGradient(x - r, 0, x + r, 0); g.addColorStop(0, mix(col, '#000000', 0.35)); g.addColorStop(0.4, mix(col, '#ffffff', 0.15)); g.addColorStop(1, mix(col, '#000000', 0.4)); ctx.fillStyle = g; const hh = (y + r * 0.88 - top) * lv; ctx.fillRect(x - r, y + r * 0.88 - hh, 2 * r, hh); ctx.strokeStyle = 'rgba(5,10,24,.6)'; ctx.lineWidth = 3; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(x + i * r * 0.27, top); ctx.lineTo(x + i * r * 0.27, y + r); ctx.stroke(); } ctx.restore(); ctx.save(); ctx.globalAlpha *= c; circle(x, y, r * 0.88, '#dfe7f4', 3); ctx.restore(); }
}
function vang3(x, y, r, o) {              // Vanguard 1: a ball of 16.5 cm, six short rods, small square windows of cells
  ctx.save(); ctx.lineCap = 'round'; [[1, 0.12], [-1, -0.12], [0.18, -1], [-0.18, 1], [0.74, -0.64], [-0.74, 0.64]].forEach(([a, b]) => { line(x + a * r * 0.8, y + b * r * 0.8, x + a * r * 2.5, y + b * r * 2.5, '#d5dceb', Math.max(3, r * 0.05)); }); ctx.restore();
  ball3(x, y, r, '#ffffff', '#cbd2de', '#48536b'); [[-0.36, -0.28, 0.34], [0.34, 0.24, 0.32], [0.42, -0.5, 0.2], [-0.42, 0.5, 0.2]].forEach(([a, b, s]) => cell3(x + (a - s / 2) * r, y + (b - s / 2) * r, s * r, s * r, { n: 4, sheen: 0.8 }));
}
function flow3(pts, t, col, o) {          // a wire and the charges in it
  o = o || {}; const on = o.on === undefined ? 1 : clamp(o.on); ctx.save(); ctx.strokeStyle = o.wire || '#5b6883'; ctx.lineWidth = (o.w || 6); ctx.lineJoin = ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); ctx.restore(); if (on <= 0) return;
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const tot = L[L.length - 1], gap = o.gap || 46, n = Math.floor(tot / gap);
  ctx.save(); ctx.globalAlpha *= on; ctx.shadowColor = col; ctx.shadowBlur = 10 * K; for (let k = 0; k <= n; k++) { let s = ((k * gap + (o.v === undefined ? 90 : o.v) * t) % ((n + 1) * gap) + (n + 1) * gap) % ((n + 1) * gap); if (s > tot) continue; let j = 1; while (j < L.length - 1 && L[j] < s) j++; const u = (s - L[j - 1]) / ((L[j] - L[j - 1]) || 1); dot(mixN(pts[j - 1][0], pts[j][0], u), mixN(pts[j - 1][1], pts[j][1], u), o.r || 6, col); } ctx.restore();
}
function drop3(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col || C.a; ctx.beginPath(); ctx.moveTo(0, -26); ctx.bezierCurveTo(4, -12, 18, 0, 18, 12); ctx.arc(0, 12, 18, 0, Math.PI); ctx.bezierCurveTo(-18, 0, -4, -12, 0, -26); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(-7, 12, 4, 8, 0.4, 0, 7); ctx.fill(); ctx.restore(); }
function person3(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col || C.ink2; ctx.beginPath(); ctx.arc(0, -26, 13, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-22, 30); ctx.bezierCurveTo(-22, -4, -14, -10, 0, -10); ctx.bezierCurveTo(14, -10, 22, -4, 22, 30); ctx.closePath(); ctx.fill(); ctx.restore(); }

/* ------------------------------------------------------------------ words, cards, graphs */
function pill3(s, x, y, col, o) { o = o || {}; const z = o.max ? fitText(s, o.max - 44, o.size || 32) : o.size || 32, w = measure(s, F.SN(z)) + z * 1.3, h = z * 1.8, x0 = o.al === 'left' ? x : o.al === 'right' ? x - w : x - w / 2; ctx.save(); rrect(x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.fill || 'rgba(7,12,28,.86)'; ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 16 * K; ctx.fill(); ctx.shadowBlur = 0; ctx.strokeStyle = hx(col, 'aa'); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); say(s, x0 + w / 2, y + 1, z, o.ink || col, 'center', { shadow: 0 }); return w; }
const note3 = (s, x, y, al) => say(s, x, y, 26, C.ink2, al || 'center', { w: 600 });
const lab3 = (s, x, y, col, al, z) => say(s, x, y, z || 30, col || C.text, al || 'center', { shadow: 18 });
function num3(v, unit, x, y, col, z, al) {           // a number and its unit on one line, in reading order, centred on x (al 'center') or from x (al 'start')
  z = z || 88; const uz = Math.max(30, Math.round(z * 0.44)), a = measure(v, F.SN(z)), g = z * 0.16, b = unit ? measure(unit, F.SN(uz)) : 0, w = a + (unit ? g + b : 0), x0 = al === 'start' ? (HE ? x - w : x) : x - w / 2;
  if (HE) { say(v, x0 + b + (unit ? g : 0), y, z, col || C.star, 'left', { shadow: 24 }); if (unit) say(unit, x0, y + z * 0.14, uz, C.text, 'left'); } else { say(v, x0, y, z, col || C.star, 'left', { shadow: 24 }); if (unit) say(unit, x0 + a + g, y + z * 0.14, uz, C.text, 'left'); } return w;
}
function tile3(t, t0, x, y, w, h, col, fn, o) {      // a glass card that rises at t0 (x, y: its box on the frame); o.beat: a moment at which its edge lights up
  o = o || {}; rise(t, t0, () => { const b = Math.max(bump3(t, t0 + 0.15, 0.8), o.on || 0); glass(x, y, w, h, { a: o.a === undefined ? 0.8 : o.a, edge: rgba(col, 0.55 + 0.45 * b), lw: 1.8 + 2 * b }); fn(x + w / 2, y + h / 2); }, o.dy === undefined ? 36 : o.dy);
}
function plot3(o) {                       // a graph: o {x0, y0, x1, y1, xmin, xmax, ymin, ymax, xlog, ylog}
  const q = (v, a, b, lg) => lg ? Math.log(v / a) / Math.log(b / a) : (v - a) / (b - a), A = Object.assign({}, o);
  A.X = (v) => o.x0 + clamp(q(v, o.xmin, o.xmax, o.xlog), -0.02, 1.02) * (o.x1 - o.x0); A.Y = (v) => o.y1 - clamp(q(v, o.ymin, o.ymax, o.ylog), -0.02, 1.02) * (o.y1 - o.y0);
  A.frame = (xl, yl) => { line(o.x0, o.y0 - 10, o.x0, o.y1, 'rgba(205,218,240,.8)', 3); line(o.x0, o.y1, o.x1 + 10, o.y1, 'rgba(205,218,240,.8)', 3); if (yl) lab3(yl, o.x0 + 14, o.y0 - 22, C.ink2, 'left', 26); if (xl) lab3(xl, o.x1, o.y1 + 66, C.ink2, 'right', 26); };
  A.tick = (v, s, ax, col) => { if (ax === 'y') { line(o.x0 - 8, A.Y(v), o.x0, A.Y(v), C.ink2, 3); lab3(s, o.x0 - 16, A.Y(v), col || C.ink2, 'right', 26); } else { line(A.X(v), o.y1, A.X(v), o.y1 + 8, C.ink2, 3); lab3(s, A.X(v), o.y1 + 32, col || C.ink2, 'center', 26); } };
  A.path = (pts, col, w, p, c) => { c = c || {}; const m = p === undefined ? pts.length : Math.max(1, Math.round(pts.length * clamp(p))); if (m < 2 || p <= 0) return; ctx.save(); ctx.lineJoin = ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i < m; i++) { const x = A.X(pts[i][0]), y = A.Y(pts[i][1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = col; ctx.lineWidth = w || 5; if (c.dash) ctx.setLineDash(c.dash); else { ctx.shadowColor = col; ctx.shadowBlur = 10 * K; } ctx.stroke(); if (c.fill) { ctx.shadowBlur = 0; ctx.lineTo(A.X(pts[m - 1][0]), o.y1); ctx.lineTo(A.X(pts[0][0]), o.y1); ctx.closePath(); ctx.fillStyle = c.fill; ctx.fill(); } ctx.restore(); };
  A.fn = (f, a, b, n) => Array.from({ length: (n || 140) + 1 }, (_, i) => { const v = o.xlog ? a * Math.pow(b / a, i / (n || 140)) : a + (b - a) * i / (n || 140); return [v, f(v)]; });
  return A;
}
function bar3(x, yb, w, h, col, o) {      // a standing bar, x its centre, yb its foot
  o = o || {}; if (h <= 0) return; ctx.save(); const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, mix(col, '#ffffff', 0.18)); g.addColorStop(1, mix(col, '#000000', 0.28)); rrect(x - w / 2, yb - h, w, h, Math.min(10, h / 2)); ctx.fillStyle = g; ctx.shadowColor = hx(col, '66'); ctx.shadowBlur = 16 * K; ctx.fill(); ctx.restore();
}
/* The first card of a topic video, over any picture: the kicker, the title, and the question at its cue. */
function title3(t, kick, ttl, q, tq) {
  shade(0.72, 'all'); rise(t, 0.35, () => say(kick, 640, 150, 34, C.star, 'center', { ls: '0.06em' })); rise(t, 0.55, () => { const z = fit(ttl, 1120, 120); head(ttl, 640, 262, z); });
  rise(t, tq - 0.2, () => { const z = fitText(q, 1080, 52); say(q, 640, 420, z, C.star, 'center', { shadow: 26 }); const w = measure(q, F.SN(z)), p = io(t, tq, 0.6); if (p > 0) glowLine(X(640 - w / 2), 466, X(640 - w / 2) + SX(w), 466, C.star, 5, p); });
}
/* Three things to remember: rows[i] = {id, s: [words of the first line, of the second], pic(x, y, t)}; the row being said is lit, the others wait or rest. */
function take3(t, rows, end) {
  shade(0.80, 'all'); rise(t, S(rows[0].id) - 0.1, () => say(L2('THREE THINGS TO REMEMBER', 'שלושה דברים לזכור'), 640, 74, 34, C.star, 'center', { ls: '0.06em' }));
  rows.forEach((r, i) => { const t0 = i ? S(r.id) - 0.05 : cue(r.id, 0) - 0.35, y = 122 + i * 158, on = Math.min(io(t, t0, 0.4), i < 2 ? 1 - io(t, S(rows[i + 1].id) - 0.1, 0.4) : 1);
    rise(t, t0, () => { ctx.globalAlpha *= 0.62 + 0.38 * on; glass(110, y, 1060, 142, { a: 0.82, edge: rgba(r.col, 0.35 + 0.65 * on), lw: 1.5 + 2 * on }); badge(i + 1, X(166), y + 71, 30, r.col); r.pic(X(300), y + 71, t);
      const w = 720; r.s.forEach((s, j) => say(s, X(410), y + (r.s.length > 1 ? 46 + j * 52 : 72), fitText(s, w, j ? 32 : 38), j ? C.ink2 : C.text, AL('left'), { shadow: 0, w: j ? 600 : 700 })); }, 40); });
}
/* The last card: the quiz at the bottom of the page, the text under the video. Row id: its cues are the quiz and "deeper". */
function close3(t, id, o) {
  o = o || {}; shade(0.78, 'all'); const rows = o.rows || [[C.star, L2('Clear enough?', 'הכול ברור?'), L2('The quiz is at the bottom of the page', 'הבוחן בתחתית העמוד')], [C.a, L2('Want to go deeper?', 'רוצים להעמיק?'), L2('Keep reading, and try the simulations', 'ממשיכים לקרוא ומנסים את הסימולציות')]];
  rows.forEach((r, i) => { const t0 = cue(id, i) - 0.3, y = 142 + i * 216; rise(t, t0, () => { glass(190, y, 900, 176, { a: 0.84, edge: rgba(r[0], 0.8), lw: 2 }); const ix = X(296), iy = y + 88, d = 5 * Math.sin((t - t0) * 3.4); circle(ix, iy, 52, r[0], 4); if (i === 0) glowArrow(ix, iy - 24 + d, ix, iy + 28 + d, r[0], 7); else { [-16, 0, 16].forEach((q) => line(ix - 22, iy + q, ix + (q === 16 ? 4 : 22), iy + q, r[0], 5)); } say(r[1], X(384), y + 62, fitText(r[1], 660, 50), r[0], AL('left')); say(r[2], X(384), y + 122, fitText(r[2], 660, 32), C.text, AL('left'), { w: 600 }); }, 44); });
}
/* The method's cards. The question stands at the bottom of the picture until it is answered; the rule then takes its place. */
function slot3(s, y, col, o) {
  o = o || {}; const z = o.disp === false ? fitText(s, 900, o.size || 46) : fit(s, 960, o.size || 84), w = measure(s, o.disp === false ? F.SN(z) : F.DISP(z)) + (o.mark ? 170 : 110), h = o.h || 92;
  glass(640 - w / 2, y - h / 2, w, h, { a: 0.9, r: h / 2, edge: col, lw: 3 }); const x = o.mark ? 640 - 32 : 640; if (o.disp === false) say(s, x, y + 1, z, C.text, 'center', { shadow: 0 }); else head(s, x, y + 2, z, col); if (o.mark) checkMark(640 + w / 2 - 62, y, 1.9, col);
}
function ask3(t, t0, s, o) { o = o || {}; const k = o.end ? 1 - lin(t, o.end - 0.15, 0.25) : 1; if (k > 0) rise(t, t0, () => grp(k, () => slot3(s, o.y || 542, C.star, o)), 34); }
function rule3(t, t0, s, o) { o = o || {}; const k = o.end ? 1 - lin(t, o.end - 0.15, 0.25) : 1; if (k > 0) rise(t, t0, () => grp(k, () => slot3(s, o.y || 542, o.col || C.c, Object.assign({ disp: false, mark: 1 }, o))), 34); }
const ltr3 = (s) => '\u2066' + s + '\u2069';                              // a sum or a formula inside Hebrew words
const END3 = { rows: [[C.star, 'היה קל?', 'הבוחן מחכה בתחתית העמוד'], [C.a, 'רוצים לאט יותר?', 'הטקסט עובר על כל שלב, עם סימולציות']] };      // the last card of the videos by the method
function thinks3(t) {
  for (const r of TL.rows) { if (!r.think || t < r.t - 0.1 || t > r.t + r.d) continue; const a = Math.min(lin(t, r.t - 0.05, 0.4), 1 - lin(t, r.t + r.d - 0.3, 0.3)), left = clamp(1 - (t - r.t) / (r.d - 0.3)), n = Math.max(1, Math.ceil(left * r.d - 0.05));
    grp(a, () => { const w = 500, h = 84, x = 640 - w / 2, y = 613, cx = x + w - 54, cy = y + h / 2; glass(x, y, w, h, { a: 0.92, r: 42, edge: C.star, lw: 2 }); circle(cx, cy, 29, 'rgba(180,195,225,.28)', 8); ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, 29, -Math.PI / 2, -Math.PI / 2 + TAU3 * left); ctx.stroke(); ctx.restore(); text(String(n), cx, cy + 2, C.text, F.SN(28));
      say('זמן לחשוב', cx - 52, cy - 14, 36, C.star, 'right', { shadow: 0 }); say('אפשר גם לעצור את הסרטון', cx - 52, cy + 22, 26, C.ink2, 'right', { shadow: 0, w: 600 }); }); }
}
function steps3(t, L) {
  L.forEach(([a, b, s], i) => { const t0 = S(a) + 0.2, t1 = S(b) - 0.1, k = Math.min(lin(t, t0, 0.4), 1 - lin(t, t1 - 0.3, 0.3)); if (k <= 0) return; grp(k, () => { say(s, 1244, 36, 28, C.ink2, 'right', { w: 600 }); const w = measure(s, F.UI(28)); L.forEach((q, j) => { const x = 1244 - w - 30 - j * 24; if (j <= i) dot(x, 36, 7, j < i ? C.c : C.star); else circle(x, 36, 6, C.muted, 2.5); }); }); });
}
function day3(x, y, r, n, p, col) { for (let i = 0; i < 24; i++) { const a0 = -Math.PI / 2 + (i + 0.12) * TAU3 / 24, a1 = -Math.PI / 2 + (i + 0.88) * TAU3 / 24, on = i < n * clamp(p); ctx.save(); ctx.strokeStyle = on ? col : 'rgba(180,195,225,.26)'; ctx.lineWidth = r * 0.24; if (on) { ctx.shadowColor = col; ctx.shadowBlur = 10 * K; } ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.stroke(); ctx.restore(); } }
function heater3(x, y, s, on) {           // an electric heater, 150 x 130 px at s = 1, (x, y) its middle; on = how hot its bars are
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const k = clamp(on); if (k > 0) { const h = ctx.createRadialGradient(0, 0, 20, 0, 0, 170); h.addColorStop(0, rgba(HEAT, 0.42 * k)); h.addColorStop(1, rgba(HEAT, 0)); ctx.fillStyle = h; ctx.beginPath(); ctx.arc(0, 0, 170, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#6d7890'; rrect(-60, 58, 18, 16, 3); ctx.fill(); rrect(42, 58, 18, 16, 3); ctx.fill(); const g = ctx.createLinearGradient(0, -65, 0, 62); g.addColorStop(0, '#e3e9f4'); g.addColorStop(1, '#8a95ab'); ctx.fillStyle = g; rrect(-78, -65, 156, 126, 14); ctx.fill(); ctx.fillStyle = '#141b30'; rrect(-64, -50, 128, 96, 8); ctx.fill();
  [-30, -2, 26].forEach((q) => { ctx.save(); ctx.shadowColor = HEAT; ctx.shadowBlur = 16 * k * K; ctx.strokeStyle = mix('#4b556e', '#ff8a4a', k); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-50, q); ctx.lineTo(50, q); ctx.stroke(); ctx.strokeStyle = mix('#5d6882', '#ffd9a8', k); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }); ctx.restore();
}
