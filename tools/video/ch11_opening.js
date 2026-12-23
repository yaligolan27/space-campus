/* Chapter 11 opening video ("how does a satellite tell you where you are?"): the scenes, on hq.js, space3d.js and ch11_kit.js.
   Storyboard: courses/apollo/chapters/11-gnss-and-geolocation/videos/plan.md (ch11_opening), drawn in the look of hq.js.
   Times come only from the timeline's rows and cue words. English strings go through T(), their Hebrew is in the block below; words, cards,
   panels and the chain follow reading order (X, SX, AL); maps, globes, clocks, graphs and the sea are never mirrored. Names here start with o11.
   Every circle, ring, curve and time difference is computed from the places drawn (K11). */
'use strict';
Object.assign(DICT, {
  'Chapter 11 · Satellite navigation and locating transmitters': 'פרק 11 · ניווט לווייני ואיכון משדרים', 'How does a satellite tell you where you are?': 'איך לוויין אומר לך איפה אתה?',
  'the size of a phone': 'בגודל של טלפון', 'rescue center': 'מרכז חילוץ', 'hundreds of km': 'מאות ק״מ', 'Distress!': 'מצוקה!', 'minutes': 'דקות', 'a few km': 'ק״מ בודדים', 'with a navigation receiver': 'עם מקלט ניווט',
  'Two ways to know where': 'שתי דרכים לדעת איפה', 'it knows where it is': 'היא יודעת איפה היא', 'it only transmits': 'היא רק משדרת', 'sends nothing': 'לא שולח כלום', 'about 20,000 km': 'כ-20,000 ק״מ', 'altitude to scale,': 'הגובה בקנה מידה,',
  'a few meters': 'מטרים בודדים', 'aerial photograph': 'צילום אוויר', 'knows nothing': 'לא יודעת כלום', 'only transmits': 'רק משדרת', 'heard at': 'נקלט אצל (אלפיות שנייה)', 'first': 'ראשון', 'the wave is slowed down': 'הגל מואט',
  'time': 'זמן', 'distance': 'מרחק', '1 microsecond': 'מיקרו-שנייה אחת', '300 m': '300 מ׳', 'aerial photograph, light slowed down': 'צילום אוויר, האור מואט', 'billionths of a second': 'מיליארדיות שנייה', 'clock error': 'שגיאת שעון', 'position error': 'שגיאת מיקום', 'microsecond': 'מיקרו-שנייה',
  'Five topics': 'חמישה נושאים', 'wrong clock': 'שעון טועה', 'wavelength 19 cm': 'אורך גל 19 ס״מ', 'When was it sent?': 'מתי זה שודר?',
  'BY THE END OF THE CHAPTER': 'בסוף הפרק', 'receiver only listens': 'המקלט רק מקשיב', 'spread out': 'מפוזרים', 'bunched together': 'צפופים', 'good position': 'מיקום טוב', 'poor position': 'מיקום גרוע', '2 receivers': '2 מקלטים', '3 receivers': '3 מקלטים', 'a line': 'קו', 'a point': 'נקודה',
  'BUILT ON WHAT YOU KNOW': 'נשען על מה שכבר למדתם', 'medium orbits': 'מסלולי ביניים', 'GPS time': 'זמן GPS', 'correlation': 'קורלציה', 'Doppler effect': 'אפקט דופלר', 'Chapters 2 and 4': 'פרקים 2 ו-4', 'Chapter 6': 'פרק 6', 'Chapter 9': 'פרק 9', 'Chapter 10': 'פרק 10',
  'speed': 'מהירות', 'algebra': 'אלגברה', 'only if you want': 'רק למי שרוצה', 's': 'שנ׳', 'km/s': 'ק״מ בשנייה', 'Topic 1': 'נושא 1', 'Measuring distance from arrival time': 'מדידת מרחק מזמן הגעה'
});

/* ------------------------------------------------------------------ small things of this video */
const o11kick = (s) => { shade(0.6, 'top'); say(T(s), 640, 54, 30, C.star, 'center', { ls: HE ? '0.04em' : '0.12em' }); };
function o11head(t, k, t0) {         // the topic's sign and its question over a full picture, with the rail of five at the end side
  const g = ctx.createLinearGradient(0, 0, 0, 215); g.addColorStop(0, 'rgba(3,6,18,.94)'); g.addColorStop(0.55, 'rgba(3,6,18,.72)'); g.addColorStop(1, 'rgba(3,6,18,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 215); const s = T(LINK11[k].q), z = fitText(s, 700, 48); rise(t, t0, () => { link11(k, X(92), 82, 54, { t: t }); say(s, X(170), 84, z, C.text, AL('left'), { shadow: 28 }); }, -20, 0.45);
  for (let i = 0; i < 5; i++) { const x = X(980 + i * 56), y = 52; if (i < 4) line(x + SX(20), y, x + SX(36), y, 'rgba(210,222,245,.7)', 4); badge(i + 1, x, y, i === k ? 21 : 17, LINK11[i].col, i <= k); }
}
const o11num = (v, x, y, z, col, al) => say(ltr(v), x, y, z, col, al || 'center', { shadow: 26 });

/* ------------------------------------------------------------------ S and A · the boat, the beacon, the map */
function o11boat(t) {                 // dusk turns to night, the lights and the engine die, the boat takes on water; then closer, to the hand with the beacon
  const n = cue('s1', 0), e = cue('s1', 1) - 0.1, w = cue('s1', 2) - 0.35, z = io(t, n - 0.4, 3.4), a = S('a1') - 0.2, q = io(t, a - 0.5, 1.9), fl = t < e ? 1 : t < e + 0.7 ? (Math.sin((t - e) * 34) > 0.1 ? 0.8 : 0.15) * (1 - (t - e) / 0.9) : 0, on = cue('a1', 0) - 0.9;
  const cam = G3.lerp3(G3.lerp3([-6.5, 3.4, 22], [-7.4, 5.0, 11.6], z), [-3.6, 3.0, 6.4], q), look = G3.lerp3(G3.lerp3([0.2, 4.4, 0], [0.1, 1.2, 0], z), [-0.5, 1.75, 0.3], q);
  return sea11(t + 2, { cam: cam, look: look, fov: 34, dusk: 0.62 * (1 - io(t, 0.6, 4.2)), lights: fl, wake: 1 - lin(t, e, 1.4), sink: 0.85 * io(t, w, 3.2), arm: io(t, a, 0.9), lamp: flash11(t, on, 0.8), moonlight: 1.15 });
}
function o11boatTop(t, B) {
  const a = 1 - lin(t, cue('s1', 0) - 0.55, 0.4); if (a > 0) grp(a, () => { shade(0.8, 'top'); rise(t, 0.15, () => say(T('Chapter 11 · Satellite navigation and locating transmitters'), 640, 72, 30, C.star, 'center', { ls: HE ? 0 : '0.04em' })); rise(t, 0.35, () => { const s = T('How does a satellite tell you where you are?'); head(s, 640, 156, fit(s, 1140, 96)); }); });
  const e = cue('s1', 1) - 0.1, p = B.B([-2.2, 1.0, 0]), zz = 420 / p.d; if (t > e - 0.2 && t < e + 3.6) for (let i = 0; i < 16; i++) { const u = t - e + 0.2 - i * 0.075; if (u < 0 || u > 2.4) continue; const x = p.x - zz * (0.42 * u + 0.16 * Math.sin(i * 2.4) * u), y = p.y - zz * (1.15 * u - 0.16 * u * u), q = zz * (0.16 + 0.40 * u), g = ctx.createRadialGradient(x, y, 0, x, y, q); ctx.save(); ctx.globalAlpha *= 0.30 * Math.sin(Math.PI * Math.min(1, 0.12 + u / 2.4 * 0.88)); g.addColorStop(0, '#a9b2c4'); g.addColorStop(1, 'rgba(140,150,170,0)'); ctx.fillStyle = g; ctx.fillRect(x - q, y - q, 2 * q, 2 * q); ctx.restore(); }      // the last smoke of the engine
}
function o11size(t) { sea11(t + 2, { cam: [0, 7, 14], look: [0, 0.2, 0], boat: false, moonlight: 0, moon: [-0.5, 0.35, -0.8], lights: 0 }); shade(0.2, 'all'); }
function o11sizeTop(t) {
  const c = cue('a1', 0) - 0.45, bx = X(460), px = X(820), y = 330, h = 330, f = flash11(t, c + 0.2, 0.8); rings11(bx - h * 0.16, y - h, t, c + 0.3, C.star, { T: 0.8, sp: 300, rmax: 420, w: 5, a0: Math.PI, a1: 2 * Math.PI }); const s = 0.9 + 0.1 * u01(t, c - 0.1, 0.5); ctx.save(); ctx.translate(bx, y); ctx.scale(s, s); beacon11(0, 0, h, { on: f, pressed: t > c + 0.2 && t < c + 0.55 }); ctx.restore();
  const p = c + 0.55; slide(t, p, () => phone11(px, y, h, (x0, y0, w, h0) => { say('21:47', x0 + w / 2, y0 + h0 * 0.22, 40, C.text, 'center', { shadow: 0 }); [0, 1, 2, 3].forEach((i) => { ctx.fillStyle = [C.a, C.c, C.b, C.e][i]; rrect(x0 + w * (0.10 + i * 0.21), y0 + h0 * 0.86, w * 0.16, w * 0.16, 9); ctx.fill(); }); }), 90, 0.5);
  const u = lin(t, p + 0.35, 0.5); if (u > 0) { [y - h / 2, y + h / 2].forEach((v) => glowLine(bx + SX(h * 0.25 + 14), v, px - SX(h * 0.24 + 14), v, C.star, 4, eo3(u), [4, 10])); brace11((bx + px) / 2, y - h / 2 + 6, (bx + px) / 2, y + h / 2 - 6, u, C.star); rise(t, p + 0.5, () => say(T('the size of a phone'), (bx + px) / 2, y + h / 2 + 54, 38, C.star)); }
}
const O11SAT = [600, 92];
function o11map(t) {                  // 760 km across, then down to the 24 km round the boat, then 12
  const km = Math.exp(mixN(mixN(Math.log(760), Math.log(24), io(t, cue('a3', 2) - 1.05, 1.3)), Math.log(12), io(t, cue('a4', 0) - 0.1, 1.6))), g = clamp((km - 24) / 736), M = view11(0, 0, W, H, km, -150 * g, 30 * g); chart11(M, 'sea', { dim: 0.30 }); const far = clamp((M.km - 60) / 300); if (far > 0) lights11(M, -335, -40, 16, far, 4); vignette(0.45); return M;
}
function o11mapTop(t, M) {
  const m = cue('a2', 0) - 0.2, r = cue('a2', 1) - 0.25, q = cue('a3', 0) - 0.2, pt = cue('a3', 1) - 0.25, f = cue('a3', 2) - 1.05, a = 1 - lin(t, f, 0.45), b = [M.X(0), M.Y(0)], c = [M.X(-335), M.Y(-40)], far = 1 - lin(t, f - 0.1, 0.4), L = mixN(46, 120, 1 - clamp((M.km - 20) / 740));
  const rx = cue('a4', 0) - 0.1, wide = 4.2, off = [1.9, -1.3], k = io(t, rx + 0.35, 1.1), ex = off[0] * (1 - k), ey = off[1] * (1 - k), rad = mixN(wide, 0.12, k);
  if (a > 0) grp(a, () => {
    const s0 = S('a2') + 0.05; rings11(b[0], b[1], t, s0, C.star, { T: 0.7, sp: 190, rmax: 170, w: 4 }); sat11(O11SAT[0], O11SAT[1] + 6, 120, Math.PI / 2, { col: C.a });
    const u = (t - s0 - 0.2) / 1.0, A = [b[0] - 14, b[1] - 24], Q = [O11SAT[0] + 14, O11SAT[1] + 44], G = [O11SAT[0] - 14, O11SAT[1] + 44], Z = [c[0], c[1] - 66]; for (let i = 0; i < 3; i++) { const v = u - i * 1.5; if (v > 0) { if (v < 1.2) pulse11(A[0], A[1], Q[0], Q[1], v, C.star, { len: 60 }); if (v > 1 && v < 2.2) pulse11(G[0], G[1], Z[0], Z[1], v - 1, C.star, { len: 60 }); } } line(A[0], A[1], Q[0], Q[1], rgba(C.star, 0.4 * lin(u, 0, 0.5)), 3, [3, 11]); line(G[0], G[1], Z[0], Z[1], rgba(C.star, 0.4 * lin(u, 0.8, 0.5)), 3, [3, 11]);
    const p = u01(t, r, 0.5); if (p > 0) { grp(p, () => { mast11(c[0], c[1], 66, C.c, {}); pill11('rescue center', c[0], c[1] + 40, C.c, { size: 32 }); }); const al = u01(t, r + 0.45, 0.4), bl = 1 + 0.06 * Math.sin((t - r) * 7) * al; if (al > 0) grp(al, () => { ctx.save(); ctx.translate(c[0] - 96, c[1] - 134); ctx.scale(bl, bl); pill11('Distress!', 0, 0, C.d, { size: 38, fill: 'rgba(70,14,26,.92)' }); ctx.restore(); }); }
    const y = 556, d = u01(t, r + 0.75, 0.7); if (d > 0) { line(b[0], b[1] + 34, b[0], y - 16, 'rgba(255,255,255,.35)', 2, [3, 8]); line(c[0], c[1] + 74, c[0], y - 16, 'rgba(255,255,255,.35)', 2, [3, 8]); brace11(c[0], y, b[0], y, d, C.text); grp(lin(t, r + 1.0, 0.3), () => pill11('hundreds of km', (b[0] + c[0]) / 2, y, C.text, { size: 34 })); }
  });
  const ring = u01(t, f + 0.8, 0.6); if (ring > 0) { const R = rad * M.s * ring; ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; dot(M.X(ex), M.Y(ey), Math.max(R, 5), rgba(C.star, 0.16)); circle(M.X(ex), M.Y(ey), Math.max(R, 5), C.star, 5); ctx.restore(); const br = lin(t, f + 1.0, 0.4) * (1 - lin(t, rx + 0.1, 0.3)); if (br > 0) { brace11(M.X(ex), M.Y(ey), M.X(ex) + R, M.Y(ey), br, C.star, { tick: 10 }); grp(br, () => say(T('a few km'), M.X(ex) + R + 24, M.Y(ey), 52, C.star, 'left', { shadow: 28 })); } }
  boatTop11(b[0], b[1], L, -0.5 + 0.05 * Math.sin(t * 1.3), { glow: 0.7 }); if (t > pt) pin11(M.X(ex * lin(t, f, 0.6)), M.Y(ey * lin(t, f, 0.6)) - (t < f ? 12 * far : 0), 78, C.d, lin(t, pt, 0.6));
  const sw = u01(t, m, 0.5) * (1 - lin(t, f + 0.3, 0.45)); if (sw > 0) grp(sw, () => { const x = 1086, y = 180, R = 100, u = mixN(0, 0.075, lin(t, m, r + 0.6 - m)) + 0.135 * io(t, r + 0.6, pt - r - 0.7), z = u01(t, q, 0.4); stop11(x, y, R, u, { col: C.star, wedge: 1 }); if (z > 0) { ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 14 * K; line(x + R * 0.60, y, x + R * 0.93, y, C.c, 9); ctx.restore(); grp(z, () => o11num('15', x + R + 34, y, 42, C.c)); } say(T('minutes'), x, y + R + 32, 30, C.text); });
  const cr = u01(t, rx - 0.15, 0.6); if (cr > 0) { const x = X(230), y = 330; grp(cr, () => { beacon11(x, y, 250, { chip: lin(t, rx, 0.4), on: flash11(t, rx, 0.9) }); say(T('with a navigation receiver'), X(80), y + 180, fitText(T('with a navigation receiver'), 420, 38), C.star, AL('left')); }); }
}

/* ------------------------------------------------------------------ B · two ways */
function o11ways(t) { skyBack(t, { key: 6 }); }
function o11panel(t, k, x, y, w, h, on) {      // one of the two ways, alive; on: 0..1
  const col = k ? C.b : C.a; clipCard(x, y, w, h, () => {
    ctx.save(); ctx.globalAlpha *= 0.30 + 0.70 * on; const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#0a1738'); g.addColorStop(1, '#0e2a4a'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#0c3350'; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h + 330, w * 1.1, 420, 0, 0, 7); ctx.fill();
    const q = [x + w * 0.5, y + h - 106], ss = [[0.17, 0.20], [0.50, 0.12], [0.83, 0.20]].map(([a, b]) => [x + w * a, y + h * b]), c3 = [C.a, C.b, C.c]; ss.forEach((s, i) => { const a = Math.atan2(q[1] - s[1], q[0] - s[0]), n = [q[0] - Math.cos(a) * 74, q[1] - 52 - Math.sin(a) * 30], m = [s[0] + Math.cos(a) * 36, s[1] + Math.sin(a) * 36], u = ((t * 0.62 + i * 0.31) % 1.2); if (!k) pulse11(m[0], m[1], n[0], n[1], u, C.a, { len: 52, amp: 9 }); sat11(s[0], s[1], 96, a, { col: k ? c3[i] : C.a, glow: 0.7 }); }); if (k) rings11(q[0] - 20, q[1] - 72, t, S('T1'), C.b, { T: 0.75, sp: 190, rmax: 400, w: 5, a0: Math.PI * 1.02, a1: Math.PI * 1.98 });
    ctx.restore(); }, { edge: rgba(col, 0.35 + 0.5 * on) });
}
function o11waysTop(t) {
  const c = cue('b1', 0) - 0.45, f = cue('b1', 1) - 0.2, p = cue('b1', 2) - 0.75, w = 540, h = 398, y = 132; rise(t, S('T1') + 0.35, () => head(T('Two ways to know where'), 640, 78, 66, C.text), -16);
  [0, 1].forEach((k) => { const u = u01(t, c + k * 0.22, 0.6); if (u <= 0) return; const x = X(k ? 670 : 70) - (HE ? w : 0), on = k ? 1 - lin(t, f, 0.45) : 1; ctx.save(); ctx.globalAlpha *= clamp(u * 1.4); ctx.translate(0, 50 * (1 - u)); o11panel(t, k, x, y, w, h, on); const bx = x + w / 2, by = y + h - 106, two = !k && t > p - 0.2 ? io(t, p, 0.55) : 0; grp(0.45 + 0.55 * on, () => { beacon11(bx + SX(78 * two), by, 128, { chip: k ? 0 : lin(t, f + 0.3, 0.5), on: k ? flash11(t, S('T1'), 0.75) : 0 }); if (two > 0) grp(two, () => phone11(bx - SX(78 * two), by, 142, (x0, y0, w0, h0) => chip11(x0 + w0 / 2, y0 + h0 * 0.5, 44, { on: 1 }))); }); badge(k + 1, X(k ? 670 + 44 : 70 + 44), y + 46, 28, k ? C.b : C.a, on > 0.5); ctx.restore(); });
  rise(t, f + 0.45, () => say(T('it knows where it is'), X(340), y + h + 34, 36, C.a), 18);
}
/* a receiver that only listens: the real GPS constellation round the real Earth */
function o11gps(t) {
  const c = S('b2'), P = globe11({ lat: 32, lon: 35, tilt: 14, turn: -10 + 1.6 * (t - c), d: 17.2, dx: SX(180), dy: -52, sun: [-0.8, 0.5, 0.5], skyKey: 3 }), T0 = 60 * (t - c); orbits11(P, 'gps', T0, { p: io(t, c - 0.1, 1.6), a: 0.36 }); const L = K11.constellation('gps', T0), li = cue('b2', 1) - 0.25, me = P(G3.ll(32, 35)), vis = L.map((s) => K11.look(32, 35, s.E).el > 12), u = lin(t, li, 0.5);
  L.forEach((s, k) => { if (!vis[k] || u <= 0) return; const q = P(s.W); line(q.x, q.y, me.x, me.y, rgba(C.a, 0.30 * u), 2.5, [3, 9]); pulse11(q.x, q.y, me.x, me.y, ((t - li) * 0.55 + k * 0.137) % 1.1, C.star, { len: 44, amp: 7, w: 3.5, line: 0 }); }); sats11(P, L, { w: 58, p: L.map((_, k) => lin(t, c + 0.1 + k * 0.04, 0.4)), a: 1 }); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; dot(me.x, me.y, 8, C.star); ctx.restore(); return { P: P, L: L, me: me, vis: vis, T0: T0 };
}
function o11gpsTop(t, g) {
  const n = cue('b2', 0) - 0.25, li = cue('b2', 1) - 0.25, tm = cue('b2', 2) - 0.35, x = X(170), y = 300; shade(0.55, 'start'); slide(t, S('b2') + 0.15, () => phone11(x, y, 300, (x0, y0, w, h) => chip11(x0 + w / 2, y0 + h / 2, 84, { on: 1 })), -70, 0.5);
  const p = lin(t, n, 0.45); if (p > 0) { const a = 1 - 0.55 * lin(t, li, 0.5); grp(a, () => { const x0 = X(256), x1 = X(384); glowArrow(x0, y - 60, x1, y - 60, C.d, 9, eo3(p)); const c = [(x0 + x1) / 2, y - 60], k = u01(t, n + 0.3, 0.3); crossMark && k > 0 && [[-1, -1], [-1, 1]].forEach(([a0, b0]) => glowLine(c[0] + a0 * 30, c[1] + b0 * 30, c[0] - a0 * 30, c[1] - b0 * 30, '#ffffff', 9, k)); }); rise(t, n + 0.2, () => say(T('sends nothing'), X(70), y + 196, 40, C.d, AL('left'))); }
  const li2 = lin(t, li, 0.5); if (li2 > 0) grp(li2, () => ear11(X(300), y + 40, 96, C.star));
  const s = g.L.map((v, k) => ({ k: k, el: K11.look(32, 35, v.E).el, q: g.P(v.W) })).filter((v) => g.vis[v.k] && !v.q.hid && Math.abs(v.q.x - g.me.x) > 150 && v.q.y > 60 && v.q.y < 480).sort((a, b) => b.el - a.el)[0], hh = u01(t, li + 1.4, 0.5), h2 = 1 - lin(t, tm - 0.1, 0.3);
  if (hh > 0 && h2 > 0) { const e = P0(g.P, 0), o = P0(g.P, 1); grp(h2, () => { brace11(e.x, e.y, o.x, o.y, hh, C.text, { tick: 12 }); grp(lin(t, li + 1.8, 0.3), () => pill11('about 20,000 km', (e.x + o.x) / 2, (e.y + o.y) / 2 + 52, C.text, { size: 36 })); }); }
  const q = u01(t, tm, 0.5); if (q > 0) grp(q, () => { const w = 430, x0 = X(820) - w / 2, y0 = 484; glass(x0, y0, w, 112, { a: 0.86, edge: rgba(C.star, 0.8) }); digits11('12:00:0' + Math.floor((t - tm) % 10) + '.' + String(Math.floor(((t - tm) * 1000) % 1000)).padStart(3, '0'), X(820), y0 + 38, 38, 0, { max: w - 50 }); say(T('time + position'), X(820), y0 + 84, 32, C.star); });
  note11('altitude to scale,', X(70), 552, AL('left')); note11('satellites enlarged', X(70), 586, AL('left'));
}
/* a horizontal height mark beside the globe: from the ground (k 0) to the height of the orbit (k 1), at the globe's own distance */
function P0(P, k) { const c = P([0, 0, 0]), r = P.d / Math.sqrt(P.d * P.d - 1) * P.r * Math.sqrt(1 - 1 / (P.d * P.d)); return { x: c.x + r * (k ? K11.SYS.gps.a / K11.RE : 1), y: c.y }; }
function o11meet(t) {                 // three measured distances meet at one place on the globe
  const c = cue('b3', 0) - 0.4, ph = cue('b3', 1) - 0.45, z = io(t, ph, 0.7), P = globe11({ lat: 32, lon: 35, tilt: 10 - 4 * lin(t, S('b3'), 6), turn: 6 - 6 * io(t, S('b3'), 5), d: 3.3 - 0.25 * io(t, c, 3), fov: 36, dx: SX(-170 * z), skyKey: 3, sun: [-0.7, 0.45, 0.8] }), v = K11.spread(K11.visible('gps', 60 * DD('b2'), 32, 35), 3), cols = [C.a, C.b, C.c]; v.forEach((s, k) => ringG11(P, s.E, s.range, cols[k], 8, { p: io(t, c + k * 0.32, 0.9) })); const q = P(G3.ll(32, 35)), f = c + 1.2; if (t > f) { me11(q.x, q.y, t, { r: 13 * u01(t, f, 0.3) + 1 }); } return { P: P, q: q, ph: ph };
}
function o11meetTop(t, g) {
  const p = u01(t, g.ph, 0.6); if (p <= 0) return; const x = X(1010) + SX(120 * (1 - p)), y = 346, h = 470; grp(clamp(p * 1.6), () => { line(g.q.x + SX(16), g.q.y - 4, x - SX(h * 0.24), y - h * 0.40, rgba(C.star, 0.7), 3); line(g.q.x + SX(16), g.q.y + 4, x - SX(h * 0.24), y + h * 0.40, rgba(C.star, 0.7), 3); const B = phone11(x, y, h, (x0, y0, w, h0) => { const M = street11(x0, y0, w, h0, 46 - 6 * lin(t, g.ph, 3), 0, 0), r = 4.9 * M.s; ctx.save(); dot(M.X(-1), M.Y(1), r, 'rgba(119,201,243,.30)'); circle(M.X(-1), M.Y(1), r, C.star, 4); ctx.restore(); me11(M.X(-1), M.Y(1), t, { r: 10, found: 1 }); }); });
  const r = lin(t, g.ph + 0.7, 0.4); if (r > 0) grp(r, () => { say(T('a few meters'), X(1010), 66, 46, C.star, 'center', { shadow: 40 }); }); 
}
/* the beacon that knows nothing and only transmits */
function o11alone(t) { const u = t - S('b4'); return sea11(t, { cam: [-5 + 0.5 * u, 2.6, 30 - 0.6 * u], look: [0, 5.4, 0], fov: 34, lights: 0, sink: 0.8, arm: 1, hd: 0.2, lamp: flash11(t, S('b4') - 0.5, 0.9), moonlight: 1.1, moon: [0.62, 0.40, -0.68], dx: SX(150) }); }
function o11aloneTop(t, g) {
  const c = cue('b4', 0) - 0.2, tr = cue('b4', 1) - 0.45, L = g.lamp, x = X(270), y = 300; rings11(L.x, L.y, t, tr, C.b, { T: 0.55, sp: 340, rmax: 760, w: 6, a0: Math.PI, a1: 2 * Math.PI }); const p = u01(t, c, 0.5); if (p <= 0) return;
  grp(clamp(p * 1.5), () => { mag11(L.x, L.y, 22, x, y, 176 * (0.8 + 0.2 * p), () => { ctx.fillStyle = '#0d1a38'; ctx.fillRect(x - 200, y - 200, 400, 400); beacon11(x, y + 48, 232, { on: flash11(t, S('b4') - 0.5, 0.9) }); say('?', x, y + 42, 66, C.star, 'center', { shadow: 10 }); }, C.b); badge(2, x - SX(168), y - 128, 32, C.b); });
  const k = lin(t, tr, 0.3); if (k < 1) rise(t, c + 0.7, () => grp(1 - k, () => say(T('knows nothing'), x, y + 218, 40, C.d))); rise(t, tr + 0.1, () => say(T('only transmits'), x, y + 218, 40, C.b));
}
/* three satellites hear it at slightly different times; the differences lead back */
const O11B5 = () => once11('o11b5', () => {      // of the Galileo satellites the boat sees: three with clearly different distances whose two curves cross at a wide angle
  const L = K11.visible('gal', 0, K11.BOAT.lat, K11.BOAT.lon, 15), h = (s) => [Math.cos(s.el * D2R) * Math.sin(s.az * D2R), Math.cos(s.el * D2R) * Math.cos(s.az * D2R)]; let best = null, bv = -1; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) for (let k = j + 1; k < L.length; k++) {
    const q = [L[i], L[j], L[k]].sort((a, b) => a.range - b.range), u = q.map(h), a = [u[0][0] - u[1][0], u[0][1] - u[1][1]], b = [u[1][0] - u[2][0], u[1][1] - u[2][1]], cr = Math.abs(a[0] * b[1] - a[1] * b[0]) / (Math.hypot(...a) * Math.hypot(...b)), v = cr * Math.min(1, (q[1].range - q[0].range) / 500) * Math.min(1, (q[2].range - q[1].range) / 500) * Math.min(1, K11.sep(q[0], q[1]) / 40, K11.sep(q[1], q[2]) / 40, K11.sep(q[0], q[2]) / 40); if (v > bv) { bv = v; best = q; } } return best; });
function o11hear(t) {
  const s = O11B5(), pk = cue('b5', 0) - 0.2, df = cue('b5', 1) - 0.3, z = io(t, df - 0.35, 1.5), P = globe11({ lat: K11.BOAT.lat, lon: K11.BOAT.lon, tilt: 8, turn: 12 * (1 - z) + 0.6 * (t - pk), d: mixN(15.2, 3.7, z), dx: SX(mixN(226, 210, z)), dy: mixN(-42, -28, z), skyKey: 5, sun: [0.5, 0.45, 0.85] }), cols = [C.a, C.b, C.c], t0 = S('b5') - 0.1, rmax = s[2].range, sp = (rmax + 900) / (df - 0.7 - t0), rho = sp * (t - t0);
  wave11(P, K11.BOAT.lat, K11.BOAT.lon, Math.min(rho, rmax * 1.25), C.star, { a: 1 - lin(t, t0 + rmax * 1.02 / sp, 0.5) }); s.forEach((v, k) => { const h = rho > v.range ? Math.exp(-(rho - v.range) / sp * 1.6) : 0; const q = P(v.W); if (h > 0.02) { circle(q.x, q.y, 30 + 60 * (1 - h), rgba(cols[k], h), 6); } }); if (z < 0.98) grp(1 - z, () => sats11(P, s, { w: 96, cols: cols, tags: ['A', 'B', 'C'], size: 32 }));
  const c1 = io(t, df + 0.45, 0.9), c2 = io(t, df + 1.0, 0.9); if (c1 > 0) tdoaG11(P, s[0], s[1], K11.BOAT.lat, K11.BOAT.lon, C.star, 8, { p: c1 }); if (c2 > 0) tdoaG11(P, s[1], s[2], K11.BOAT.lat, K11.BOAT.lon, C.a, 8, { p: c2 }); const q = P(G3.ll(K11.BOAT.lat, K11.BOAT.lon)); if (z > 0.4) boatTop11(q.x, q.y, 56 * z, -0.5, { glow: 1 }); else { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; dot(q.x, q.y, 8, C.star); ctx.restore(); } if (t > df + 1.7) circle(q.x, q.y, 44, rgba(C.star, 0.6 + 0.4 * Math.sin(t * 5)), 5); return { P: P, s: s, rho: rho, df: df, z: z, sp: sp };
}
function o11hearTop(t, g) {
  const w = 384, h = 340, x = HE ? W - 32 - w : 32, y = 150, cols = [C.a, C.b, C.c], r0 = g.s[0].range, dt = (k) => (g.s[k].range - r0) / K11.CK * 1000, mx = dt(2), PX = (v) => HE ? x + w - v : x + v; slide(t, S('b5') + 0.2, () => { glass(x, y, w, h, { a: 0.82 }); say(T('heard at'), PX(HE ? 24 : 30), y + 40, HE ? 29 : 32, C.ink2, AL('left'), { w: 600 });
    g.s.forEach((v, k) => { const yy = y + 104 + k * 82, on = g.rho > v.range, now = clamp((g.rho - r0) / (g.s[2].range - r0)) * mx, val = Math.min(now, dt(k)), L = 118 * val / mx; dot(PX(52), yy, 26, 'rgba(7,12,28,.9)'); circle(PX(52), yy, 26, cols[k], 4); say('ABC'[k], PX(52), yy + 1, 32, cols[k], 'center', { shadow: 0 }); if (g.rho > r0) { const xa = PX(92), xb = PX(92 + Math.max(3, L)); glowLine(xa, yy, xb, yy, on ? cols[k] : 'rgba(200,210,230,.5)', 12); } if (on) say(k ? (HE ? ltr('+' + dt(k).toFixed(1)) : ltr('+' + dt(k).toFixed(1)) + ' ' + T('ms')) : T('first'), PX(w - 20), yy, k && HE ? 38 : 32, k ? C.star : cols[0], AL('right')); }); }, -90, 0.5);
  if (t < g.df - 0.4) note11('the wave is slowed down', x + w / 2, y + h + 34);
}

/* ------------------------------------------------------------------ C · time is distance */
function o11time(t) { skyBack(t, { key: 9 }); }
function o11timeTop(t) {
  const i0 = cue('c1', 0) - 0.4, li = cue('c1', 1) - 0.3, d = cue('c1', 2) - 0.35, x0 = 200, x1 = 1080, y = 190, u = lin(t, i0 + 0.5, d - i0 - 0.45), sx = X(x0), rx = X(x1), px = mixN(sx + SX(64), rx - SX(70), u), top = lin(t, S('T2') + 0.3, 0.5);
  grp(top, () => { pulse11(sx + SX(64), y, rx - SX(70), y, u, C.star, { len: 120, amp: 24, w: 7, n: 5 }); sat11(sx, y, 200, HE ? Math.PI : 0, { col: C.a }); phone11(rx, y, 200, (a, b, w, h) => chip11(a + w / 2, b + h / 2, 56, { on: u >= 1 ? 1 : 0.2 })); });
  const bar = (yy, col, name, val, full, un, tt) => { const p = u01(t, tt, 0.5); if (p <= 0) return; grp(p, () => { const a = sx + SX(64), b = rx - SX(70); line(a, yy, b, yy, 'rgba(200,215,240,.25)', 14); glowLine(a, yy, mixN(a, b, Math.max(0.002, u)), yy, col, 14); dot(mixN(a, b, u), yy, 15, '#ffffff'); say(T(name), a, yy - 48, 44, col, AL('left')); const s = ltr(full), z = 64; say(ltr(val) + ' ' + T(un), b, yy - 50, z, col, AL('right'), { shadow: 26 }); }); };
  bar(392, C.e, 'time', (67.4 * u).toFixed(1), '67.4', 'ms', i0); bar(546, C.star, 'distance', thou11(20200 * u), '20,200', 'km', i0 + 0.25); if (u > 0 && u < 1) line(px, y + 40, px, 560, 'rgba(255,255,255,.28)', 3, [4, 9]); const e = u01(t, d + 0.1, 0.4); if (e > 0) grp(e, () => { ctx.save(); ctx.translate(640, 462); ctx.scale(1.6 - 0.6 * e, 1.6 - 0.6 * e); say('=', 0, 0, 96, C.text, 'center', { shadow: 34 }); ctx.restore(); });
}
function o11micro(t) { const m = 372 - 8 * lin(t, S('c2'), 5), s = W / m * 360; ctx.save(); ctx.fillStyle = '#0a1020'; ctx.fillRect(0, 0, W, H); ctx.imageSmoothingQuality = 'high'; const k = Math.max(1, m / 360 * 1.0); ctx.drawImage(IMG.stad11, 640 - s * k / 2, 360 - s * k * 9 / 32, s * k, s * k * 9 / 16); ctx.fillStyle = 'rgba(3,6,18,.34)'; ctx.fillRect(0, 0, W, H); ctx.restore(); vignette(0.4); return { px: W / m * k }; }
function o11microTop(t, g) {
  const c = cue('c2', 0) - 0.35, d = cue('c2', 1) - 0.25, L = 300 * g.px, x0 = SX(-L / 2) + 640, x1 = 640 + SX(L / 2), y = 330, u = lin(t, c, d + 0.15 - c); ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.9)'; ctx.shadowBlur = 12 * K; line(x0, y - 60, x0, y + 60, C.text, 5); line(x1, y - 60, x1, y + 60, C.text, 5); ctx.restore(); if (u > 0) { glowLine(x0, y, mixN(x0, x1, u), y, C.star, 14); const q = mixN(x0, x1, u); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(q, y, 0, q, y, 90); gr.addColorStop(0, 'rgba(255,245,210,.95)'); gr.addColorStop(0.3, 'rgba(255,215,130,.4)'); gr.addColorStop(1, 'rgba(255,200,100,0)'); ctx.fillStyle = gr; ctx.fillRect(q - 90, y - 90, 180, 180); ctx.restore(); }
  shade(0.75, 'top'); const a = lin(t, c - 0.1, 0.3); if (a > 0) grp(a, () => { digits11(u.toFixed(2) + ' µs', 640, 92, 92, 0, { dim: C.e }); rise(t, c + 0.55, () => say(T('1 microsecond'), 640, 166, 34, C.e), 12); }); rise(t, d, () => say(T('300 m'), 640, y + 104, 96, C.star, 'center', { shadow: 40 })); note11('aerial photograph, light slowed down', 640, 588);
}
function o11fine(t) {                 // the ring of the clock's error shrinks with the error
  const m = cue('c3', 0) - 0.5, b = cue('c3', 1) - 0.5, e = Math.exp(mixN(Math.log(300), Math.log(4), io(t, m - 1.0, 2.1))), w = Math.max(76, e * 3.4), M = street11(0, 0, W, H, w, -1.5, 1.0, { dim: 0.24 }); vignette(0.5); const x = M.X(0), y = M.Y(0), r = e * M.s; ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 20 * K; dot(x, y, r, rgba(C.star, 0.17)); circle(x, y, r, C.star, 6); ctx.restore(); me11(x, y, t, { found: 1, r: 12 }); return { M: M, e: e, x: x, y: y, r: r };
}
function o11fineTop(t, g) {
  const m = cue('c3', 0) - 0.5, b = cue('c3', 1) - 0.5, ns = g.e / K11.C * 1e9, p = lin(t, b, 0.4); shade(0.9, 'top'); const s = '12:00:00.' + (g.e > 90 ? '000 000' : g.e > 20 ? '000 000 0' : '000 000 000'); digits11(s, 640, 92, 82, p > 0 ? 3 : 0, { max: 1000, col: C.e }); if (p > 0) grp(p, () => { say(T('billionths of a second'), 640, 172, 40, C.e, 'center', { shadow: 26 }); });
  const q = lin(t, m + 0.4, 0.4); brace11(g.x, g.y, g.x + SX(g.r), g.y, 1, C.star, { tick: 10 }); say(ltr(g.e > 10 ? String(Math.round(g.e / 10) * 10) : String(Math.round(g.e))) + ' ' + T('m'), g.x + SX(g.r + 24), g.y, 64, C.star, AL('left'), { shadow: 34 }); if (q > 0) grp(q, () => note11('aerial photograph', 640, 588));
}

/* ------------------------------------------------------------------ D · five questions, five topics */
function o11steps(t) { skyBack(t, { key: 2 }); }
function o11stepsTop(t) {
  const c = cue('d1', 0) - 0.45, f = cue('d1', 1) - 0.25; const w = 220, base = 600; rise(t, S('T3') + 0.35, () => head(T('Five topics'), X(80), 96, 84, C.text, AL('left')), -14);
  for (let k = 0; k < 5; k++) { const u = u01(t, c + k * 0.2, 0.55); if (u <= 0) continue; const x = X(90 + k * 225) - (HE ? w : 0), hh = 110 + k * 62, y = base - hh * u, cx = x + w / 2, col = LINK11[k].col; grp(clamp(u * 1.5), () => { const g = ctx.createLinearGradient(0, y, 0, base); g.addColorStop(0, rgba(col, 0.42)); g.addColorStop(1, rgba(col, 0.05)); ctx.fillStyle = g; rrect(x, y, w, base - y, 12); ctx.fill(); line(x + 6, y, x + w - 6, y, col, 6); lines11(T(LINK11[k].n), cx, y + 52, 28, w - 20, C.text, 'center'); const b = 1 + 0.10 * Math.sin(Math.PI * lin(t, f + k * 0.1, 0.35)); ctx.save(); ctx.translate(cx, y - 82); ctx.scale(b, b); link11(k, 0, 0, 72, { t: t, num: t > f + k * 0.1 ? 1 : 0 }); ctx.restore(); }); }
}
const O11BAY = { km: 118, cx: 64, cy: 34 };
function o11bay(t) { const M = view11(0, 0, W, H, O11BAY.km, O11BAY.cx, O11BAY.cy); chart11(M, 'bay', { exact: 1, dim: 0.18 }); vignette(0.35); return M; }
function o11bayTop(t, M) {
  const c = cue('d2', 0) - 0.5, B = K11.BAY, cols = [C.a, C.b, C.c], u = [0, 1, 2].map((k) => io(t, c + k * 0.28, 0.7)); circles11(M, B.T, B.r, { p: u, w: 6, fill: 0.05 }); B.T.forEach((q, k) => { mast11(M.X(q[0]), M.Y(q[1]), 74, cols[k], { name: 'ABC'[k] }); if (u[k] > 0.4) { const a = Math.atan2(B.P[1] - q[1], B.P[0] - q[0]), x = M.X(q[0]), y = M.Y(q[1]); line(x, y, M.X(B.P[0]), M.Y(B.P[1]), rgba(cols[k], 0.7), 3, [6, 8]); } }); const p = [M.X(B.P[0]), M.Y(B.P[1])], f = c + 1.1; if (t > f) { boatTop11(p[0], p[1], 64, -0.6, {}); circle(p[0], p[1], 40 + 40 * (1 - u01(t, f, 0.4)), C.star, 5); }
}
function o11code(t) { skyBack(t, { key: 11 }); }
function o11codeTop(t) { const c = cue('d2', 1) - 0.4, sh = 7.4 * (1 - io(t, c + 0.15, 1.7)); sat11(X(130), 250, 170, HE ? 2.6 : 0.5, { col: C.a }); phone11(X(1150), 470, 210, (x, y, w, h) => chip11(x + w / 2, y + h / 2, 60, { on: lin(t, c + 1.6, 0.3) })); const r = code11(270, 206, 740, 380, sh, { names: 1, peak: 1, span: 9, n: 18 }); if (r > 0.9) rise(t, c + 1.75, () => say(T('match'), 640 + 78, 528, 50, C.star, 'left'), 8); }
function o11wrong(t) { const M = view11(0, 0, W, H, 76, 60, 43.5); chart11(M, 'bay', { exact: 1, dim: 0.22 }); vignette(0.35); return M; }
function o11wrongTop(t, M) {
  const c = cue('d3', 0) - 0.35, e = 4.2 * io(t, c, 0.9), B = K11.BAY, r = B.r.map((v) => v + e), cols = [C.a, C.b, C.c]; circles11(M, B.T, r, { rim: e, w: 6 }); if (e > 0.6) gap11(M, B.T, r, B.P, C.d, lin(e, 0.6, 1.5)); mast11(M.X(B.T[2][0]), M.Y(B.T[2][1]) - 10, 74, C.c, { name: 'C' }); boatTop11(M.X(B.P[0]), M.Y(B.P[1]), 58, -0.6, { glow: 0.6 });
  const p = u01(t, c - 0.2, 0.5), x = X(190), y = 330; if (p > 0) grp(p, () => { stop11(x, y, 104, 0.02 + 0.09 * io(t, c, 0.9), { col: C.e, wedge: 1 }); pill11('wrong clock', x, y + 152, C.e, { size: 36 }); });
}
function o11four(t) {
  const c = cue('d3', 1) - 0.55, P = globe11({ lat: 32, lon: 35, tilt: 50, turn: -13 + 1.6 * (t - c), d: 14, fov: 40, dy: 104, skyKey: 7, sun: [-0.5, 0.5, 0.8] }), v = once11('o11four', () => { const L = K11.visible('gps', 52200, 32, 35, 12); return [15, 5, 12, 22].map((n) => L.find((q) => q.id === n)); }), cols = [C.a, C.b, C.c, C.e], me = P(G3.ll(32, 35)); v.forEach((s, k) => { const q = P(s.W), u = lin(t, c + 0.15 + (k === 3 ? 0.75 : k * 0.12), 0.45); if (u > 0) { glowLine(q.x, q.y, me.x, me.y, rgba(cols[k], 0.85), k === 3 ? 6 : 4, eo3(u), [2, 9]); pulse11(q.x, q.y, me.x, me.y, ((t - c) * 0.6 + k * 0.23) % 1.1, cols[k], { line: 0, len: 48, amp: 8 }); } }); sats11(P, v, { w: 128, cols: cols, p: v.map((_, k) => lin(t, c + (k === 3 ? 0.7 : 0.05 + k * 0.1), 0.4)), tags: ['1', '2', '3', '4'], size: 34 }); me11(me.x, me.y, t, { r: 12, found: t > c + 1.5 ? 1 : 0 }); return P;
}
const o11fourTop = (t) => { const c = cue('d3', 1) - 0.55; grp(lin(t, c + 0.6, 0.4), () => note11('satellites enlarged', X(70), 560, AL('left'))); };
function o11wander(t) {
  const M = street11(0, 0, W, H, 78, 0, -2.6, { dim: 0.2 }); vignette(0.45); return M;
}
function o11wanderTop(t, M) {
  const L = K11.SKY.spread, D = K11.dop(L), s = K11.UERE, at = (x) => { const v = K11.wander(L, s, x * 1.7 + 4); return [M.X(v[0]), M.Y(-v[1])]; }, c = S('d4') - 0.2, w = cue('d4', 0) - 0.3; const pts = []; for (let i = 0; i <= 80; i++) { const x = mixN(Math.max(c, t - 3.2), t, i / 80); pts.push(at(x)); } path11(pts, C.d, 6, { a: 0.9 }); ellipse11(M.X(0), M.Y(0), M.s, D, s, { col: C.d, p: lin(t, c + 0.3, 0.6) }); const q = at(t); me11(q[0], q[1], t, { r: 17, found: 1 }); const r = lin(t, w + 0.2, 0.4); if (r > 0) grp(r, () => { const y = 548; scale11(M, 5, X(1080), y, ltr('5') + ' ' + T('m'), C.text); }); note11('aerial photograph', X(180), 588);
}
function o11cm(t) { skyBack(t, { key: 4 }); }
function o11cmTop(t) {
  const c = cue('d5', 0) - 0.5, x0 = 130, x1 = 1150, cm = (x1 - x0) / 30, y = 470, p = u01(t, c - 0.2, 0.5); if (p <= 0) return; const X1 = (v) => x0 + v * cm; ctx.save(); ctx.translate(0, 40 * (1 - p)); ctx.globalAlpha *= p; const g = ctx.createLinearGradient(0, y, 0, y + 110); g.addColorStop(0, '#f6d98d'); g.addColorStop(1, '#c79a3c'); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 24 * K; ctx.fillStyle = g; rrect(x0 - 26, y, x1 - x0 + 52, 110, 12); ctx.fill(); ctx.restore(); for (let i = 0; i <= 300; i++) { const h = i % 10 === 0 ? 40 : i % 5 === 0 ? 28 : 16; line(x0 + i * cm / 10, y, x0 + i * cm / 10, y + h, '#2a1f08', i % 10 === 0 ? 3 : 1.6); if (i % 50 === 0) say(String(i / 10), x0 + i * cm / 10, y + 72, 32, '#2a1f08', 'center', { shadow: 0 }); } say(T('cm'), x0 + 27.4 * cm, y + 72, 32, '#2a1f08', 'center', { shadow: 0 });
  const lam = K11.L1.lam * 100, pts = []; for (let q = x0; q <= x0 + (x1 - x0) * lin(t, c, 0.9); q += 3) { const v = (q - x0) / cm - 5; pts.push([q, 330 - 70 * Math.cos(2 * Math.PI * v / lam)]); } path11(pts, C.a, 8, { glow: 14 }); const b = u01(t, c + 0.5, 0.5); brace11(X1(5), 222, X1(5 + lam), 222, b, C.c, { tick: 16 }); if (b > 0.5) grp(b * 2 - 1, () => pill11('wavelength 19 cm', X1(5 + lam / 2), 222, C.c, { size: 36 })); if (b > 0) [5, 5 + lam].forEach((v) => line(X1(v), 262, X1(v), y - 6, rgba(C.c, 0.7 * b), 3, [5, 8])); ctx.restore();
}
function o11four4(t) {
  const c = cue('d5', 1) - 0.45, P = globe11({ lat: 20, lon: 30, turn: 4 * (t - c), d: 18.6, dy: 16, skyKey: 8, sun: [-0.7, 0.4, 0.7] }), T0 = 90 * (t - c); ['gps', 'glo', 'gal', 'bds'].forEach((k, i) => { const u = c - 0.1 + i * 0.22; orbits11(P, k, T0, { p: io(t, u, 0.8), a: 0.42, back: 0.12 }); sats11(P, K11.constellation(k, T0), { w: 38, p: K11.constellation(k, T0).map((_, j) => lin(t, u + 0.1 + j * 0.02, 0.3)), glow: 1.2 }); }); return P;
}
function o11four4Top(t) { const c = cue('d5', 1) - 0.45; [['gps', 170, 250], ['glo', 1110, 250], ['gal', 170, 500], ['bds', 1110, 500]].forEach(([k, x, y], i) => rise(t, c + i * 0.22, () => { const s = K11.SYS[k]; say(s.name, x, y, 50, s.col, 'center', { shadow: 30 }); }, 16)); grp(lin(t, c + 1.0, 0.4), () => note11('satellites enlarged', 170, 568)); }
function o11when(t) { sea11(t, { cam: [0, 8, 15], look: [0, 0, 0], boat: false, lights: 0, moonlight: 0, moon: [-0.5, 0.35, -0.8] }); shade(0.2, 'all'); o11whenIt(t); }
function o11whenIt(t) { const c = S('d6'), x = X(450), y = 360, w = cue('d6', 0) - 0.3; rings11(x - 40, y - 230, t, c - 0.8, C.star, { T: 0.7, sp: 260, rmax: 620, w: 5 }); beacon11(x, y + 20, 250, { on: flash11(t, c - 0.8, 0.7) }); const p = u01(t, w, 0.5); if (p > 0) grp(p, () => { stop11(X(850), y - 10, 118 * (0.85 + 0.15 * p), 0, { q: 1 }); say(T('When was it sent?'), X(850), y + 158, 42, C.star); }); }
function o11turn(t) { const M = view11(0, 0, W, H, 40, 20, 11.25); port11(M, { dim: 0.42 }); return M; }
function o11turnTop(t, M) {
  const c = cue('d6', 1) - 1.1, { T: R3, P } = K11.THREE, cols = [C.a, C.b, C.c], d = (a, b) => K11.dist(P, a) - K11.dist(P, b), sp = 13, u = (t - c - 0.1) * sp, px = M.X(P[0]), py = M.Y(P[1]); for (let i = 0; i < 3; i++) { const r = u - i * 7.5; if (r > 0 && r < 22) circle(px, py, r * M.s, rgba(C.star, 0.9 * (1 - r / 22)), 5); }
  hyper11(M, R3[0], R3[1], d(R3[0], R3[1]), C.star, 8, { p: io(t, c + 1.15, 0.65) }); hyper11(M, R3[1], R3[2], d(R3[1], R3[2]), C.a, 8, { p: io(t, c + 1.45, 0.65) }); R3.forEach((q, k) => { const D = K11.dist(q, P), h = u > D ? Math.exp(-(u - D) / sp * 2.4) : 0; if (h > 0.03) circle(M.X(q[0]), M.Y(q[1]) - 60, 26 + 60 * (1 - h), rgba(cols[k], h), 6); mast11(M.X(q[0]), M.Y(q[1]), 92, cols[k], { name: 'ABC'[k], buoy: k === 1, size: 38 }); }); if (t > c + 2.0) circle(px, py, 40, rgba(C.star, 0.7 + 0.3 * Math.sin(t * 5)), 5); me11(px, py, t, { r: 14, found: t > c + 2.0 ? 1 : 0 });
}

/* ------------------------------------------------------------------ E · what you will be able to do */
function o11calc(t) { skyBack(t, { key: 5 }); }
function o11calcTop(t) {
  const c = cue('e1', 0) - 0.5, li = cue('e1', 1) - 0.35, y = 210, sx = X(170), rx = X(1100), k = io(t, li, 0.6); pulse11(sx + SX(86), y, rx - SX(74), y, ((t - S('T4')) * 0.45) % 1.12, C.star, { len: 90, amp: 16, w: 6 }); sat11(sx, y, 190, HE ? Math.PI : 0, { col: C.a }); phone11(rx, y + 10, 236, (a, b, w, h) => chip11(a + w / 2, b + h / 2, 66, { on: 1 }));
  const q = 1 - 0.75 * k, L = [['0.0674', 's', C.e, 196, c - 0.7], ['300,000', 'km/s', C.a, 592, c - 0.35], ['20,200', 'km', C.star, 1056, c + 0.1]], yy = 486; grp(q, () => { L.forEach(([v, un, col, x, tt]) => rise(t, tt, () => { say(ltr(v), X(x), yy, 80, col, 'center', { shadow: 26 }); say(T(un), X(x), yy + 74, 36, col); })); rise(t, c - 0.35, () => say('×', X(380), yy, 72, C.text)); rise(t, c + 0.1, () => say('=', X(836), yy, 72, C.text)); });
  if (k > 0) grp(k, () => { ear11(rx - SX(150), y - 78, 112, C.star); const a = rx - SX(96), b = rx - SX(290), yb = y + 92, p = lin(t, li + 0.05, 0.3); glowArrow(a, yb, b, yb, C.d, 9, eo3(p)); const x = u01(t, li + 0.35, 0.25); if (x > 0) { const m = (a + b) / 2; [[-1, -1], [-1, 1]].forEach(([u, v]) => glowLine(m + u * 28, yb + v * 28, m - u * 28, yb - v * 28, '#ffffff', 9, x)); } pill11('receiver only listens', X(960), 384, C.star, { size: 38 }); });
}
function o11layout(t) { skyBack(t, { key: 3 }); }
function o11layoutTop(t) {
  const c = cue('e2', 0) - 0.7, e = c + 1.35, y = 296, r = 172; [['spread', 330, 'spread out', 'good position', C.c], ['bunch', 950, 'bunched together', 'poor position', C.d]].forEach(([k, x, n, g, col], i) => { const u = c + i * 0.35; rise(t, u - 0.5, () => { const Z = sky11(X(x), y, r, K11.SKY[k], { p: lin(t, u - 0.2, 0.9), rays: 1, w: 70 }), q = eo3(lin(t, e + i * 0.3, 0.8)); if (q > 0) { ctx.save(); ctx.beginPath(); ctx.arc(X(x), y, r - 2, 0, 7); ctx.clip(); ellipse11(X(x), y, 7, K11.dop(K11.SKY[k]), K11.UERE, { p: q }); ctx.restore(); } say(T(n), X(x), y + r + 36, 36, C.text); }); rise(t, e + 0.4 + i * 0.3, () => pill11(g, X(x), y + r + 98, col, { size: 38 })); });
}
function o11count(t) { skyBack(t, { key: 3 }); }
function o11countTop(t) {
  const c = cue('e2', 1) - 0.6, w = 560, h = 380, y = 120, { T: R3, P } = K11.THREE, cols = [C.a, C.b, C.c], d = (a, b) => K11.dist(P, a) - K11.dist(P, b); [0, 1].forEach((k) => { const x = X(k ? 660 : 60) - (HE ? w : 0), t0 = c + k * 0.75; if (t < t0) return; slide(t, t0, () => { const M = view11(x, y, w, h, 33, 20.5, 10.9); clipCard(x, y, w, h, () => { port11(M, { dim: 0.36 }); }, { edge: rgba(k ? C.star : C.a, 0.8) }); hyper11(M, R3[0], R3[1], d(R3[0], R3[1]), C.star, 7, { p: io(t, t0 + 0.35, 0.6) }); if (k) hyper11(M, R3[1], R3[2], d(R3[1], R3[2]), C.a, 7, { p: io(t, t0 + 0.6, 0.6) }); R3.slice(0, k ? 3 : 2).forEach((q, i) => mast11(M.X(q[0]), M.Y(q[1]), 62, cols[i], { buoy: i === 1 })); if (k) { const s = u01(t, t0 + 1.0, 0.3); if (s > 0) me11(M.X(P[0]), M.Y(P[1]), t, { r: 14 * s, found: 1 }); } say(T(k ? '3 receivers' : '2 receivers'), x + w / 2, y + h + 46, 44, C.text, 'center'); const z = u01(t, t0 + 0.9, 0.3); if (z > 0) grp(z, () => pill11(k ? 'a point' : 'a line', x + 104, y + 46, C.star, { size: 38 })); }, k ? 60 : -60, 0.5); });
}
function o11know(t) { skyBack(t, { key: 10 }); }
function o11knowTop(t) {
  const q = [cue('e3', 0) - 0.8, cue('e3', 0) + 0.7, cue('e3', 1) - 0.3, cue('e3', 2) - 0.35], w = 280, h = 430, y = 120, N = [['medium orbits', 'Chapters 2 and 4', C.a], ['GPS time', 'Chapter 6', C.e], ['correlation', 'Chapter 9', C.c], ['Doppler effect', 'Chapter 10', C.b]];
  for (let k = 0; k < 4; k++) { const x = X(50 + k * 300) - (HE ? w : 0), cx = x + w / 2; ghostCard(t, q[k], x, y, w, h); const u = u01(t, q[k], 0.5); if (u <= 0) continue; ctx.save(); ctx.globalAlpha *= clamp(u * 1.5); ctx.translate(0, 36 * (1 - u)); const [n, ch, col] = N[k]; clipCard(x, y, w, h, () => {
      const cy = y + 156; if (k === 0) { const r = 34, P = globeStill('o11meo', cx, cy, r, { cam: [2.2, 1.6, 9], fov: 12, sun: [1, 0.5, 0.6], clouds: 0.7 }), a = K11.SYS.gps.a / K11.RE; [[0, 0.5], [1, -0.4], [2, 1.3]].forEach(([i, o]) => { const e = (b) => { const X1 = a * r * 0.92 * Math.cos(b), Y1 = a * r * 0.34 * Math.sin(b), z = o; return [cx + X1 * Math.cos(z) - Y1 * Math.sin(z), cy + X1 * Math.sin(z) + Y1 * Math.cos(z), Math.sin(b)]; }; const pts = Array.from({ length: 81 }, (_, j) => e(j / 80 * 2 * Math.PI)); path11(pts.map((p) => [p[0], p[1]]), C.a, 3, { a: 0.6 }); [0, 2.1, 4.2].forEach((b) => { const p = e(b + t * 0.35 + i); if (p[2] < -0.2 && Math.hypot(p[0] - cx, p[1] - cy) < r) return; sat11(p[0], p[1], 46, Math.atan2(cy - p[1], cx - p[0]), { col: C.a }); }); }); }
      if (k === 1) { clockFace(cx, cy, 104, 43200 + (t - q[1]) * 1 + 580, { col: C.e, sc: C.e }); }
      if (k === 2) code11(x + 22, y + 42, w - 44, 232, 5 * (1 - io(t, q[2] + 0.2, 1.3)), { n: 9, peak: 1, span: 6 });
      if (k === 3) { const x0 = x + 24, y0 = y + 80, ww = w - 48, hh = 190, s = lin(t, q[3] + 0.1, 1.4), v = (u1) => K11.doppler((u1 - 0.5) * 900, 0, 300) / 9600; line(x0, y0 + hh / 2, x0 + ww, y0 + hh / 2, 'rgba(190,215,255,.4)', 3); const pts = []; for (let i = 0; i <= 100 * s; i++) pts.push([x0 + ww * i / 100, y0 + hh / 2 - v(i / 100) * hh * 0.46]); const e = path11(pts, C.b, 7, { glow: 14 }); if (e) sat11(x0 + ww * s, y + 44, 60, Math.PI / 2, { col: C.b }); if (e) dot(e[0], e[1], 10, '#ffffff'); }
    }, { edge: rgba(col, 0.8) }); say(T(n), cx, y + 330, fitText(T(n), w - 24, 38), col); say(T(ch), cx, y + 384, fitText(T(ch), w - 30, 30), C.ink2, 'center', { w: 600 }); ctx.restore(); }
}
function o11math(t) { skyBack(t, { key: 12 }); }
function o11mathTop(t) {
  const a = cue('e4', 0) - 0.35, b = cue('e4', 1) - 0.3, k = io(t, b, 0.6), y = 300, cx = X(mixN(640, 420, k)), sc = mixN(1, 0.72, k); ctx.save(); ctx.translate(cx, y); ctx.scale(sc, sc); const w = 1040, h = 330; rise(t, S('e4') + 0.02, () => { glass(-w / 2, -h / 2, w, h, { a: 0.8, edge: rgba(C.star, 0.7) }); const L = [['0.001', 's', 'time', C.e, -384], ['300,000', 'km/s', 'speed', C.a, 0], ['300', 'km', 'distance', C.star, 388]]; L.forEach(([v, un, n, col, x], i) => rise(t, a - 0.1 + i * 0.3, () => { say(T(n), SX(x), -100, 36, col); say(ltr(v), SX(x), 0, 82, col, 'center', { shadow: 24 }); say(T(un), SX(x), 88, 38, col); })); rise(t, a + 0.2, () => say('×', SX(-226), 0, 76, C.text)); rise(t, a + 0.5, () => say('=', SX(232), 0, 76, C.text)); }, 30); ctx.restore();
  const p = u01(t, b, 0.6); if (p > 0) { const x = X(1010) + SX(260 * (1 - p)), yy = 320, ww = 350, hh = 330; grp(clamp(p * 1.5), () => { ctx.save(); ctx.translate(x, yy); ctx.rotate(SX(0.05)); glass(-ww / 2, -hh / 2, ww, hh, { a: 0.9, edge: rgba(C.e, 0.8) }); say(T('algebra'), 0, -108, 44, C.e); ctx.save(); ctx.globalAlpha *= 0.75; ['ρ = √(Δx² + Δy² + Δz²) + b', 'HᵀH δx = Hᵀδρ'].forEach((s, i) => text(s, 0, -30 + i * 62, C.text, F.SN(fitText(s, ww - 44, 34)), 'center')); ctx.restore(); say(T('only if you want'), 0, 112, 34, C.star); ctx.restore(); }); }
}
function o11fog(t) { const M = view11(0, 0, W, H, 122, 53, 31); chart11(M, 'bay', { exact: 1, dim: 0.12 }); return M; }
function o11fogTop(t, M) {
  const c = cue('e5', 0) - 0.4, w = cue('e5', 1) - 0.15, A = K11.BAY.T[0], x = M.X(A[0]), y = M.Y(A[1]), r = 30 * M.s, a0 = 0.45, sw = Math.max(0, t - w - 0.35), an = a0 - 0.55 * Math.sin(sw * 0.8), e = [x + r * Math.cos(an), y + r * Math.sin(an)]; fog11(M, 0.94 - 0.24 * lin(t, S('e5') + 0.3, 2.2)); vignette(0.5);
  mast11(x, y, 104, C.a, { on: 0.4 + 0.6 * lin(t, c, 0.4) }); if (t > S('e5') + 0.8) rings11(x, y - 104, t, S('e5') + 0.8, C.a, { T: 1.1, sp: 150, rmax: 230, w: 4 }); const p = u01(t, c - 0.9, 0.6); if (p > 0) { if (sw > 0) { ctx.save(); ctx.globalAlpha *= lin(sw, 0, 0.6) * 0.75; ctx.strokeStyle = C.a; ctx.lineWidth = 4; ctx.setLineDash([10, 12]); ctx.beginPath(); ctx.arc(x, y, r, a0 - 0.55 * Math.sin(Math.min(sw * 0.8, Math.PI / 2)), a0); ctx.stroke(); ctx.restore(); } brace11(x, y, x + (e[0] - x) * p, y + (e[1] - y) * p, 1, C.star, { tick: 0, w: 6 }); const m = [(x + e[0]) / 2, (y + e[1]) / 2]; if (p > 0.6) grp(p * 2.5 - 1.5, () => { ctx.save(); pill11(ltr('30') + ' ' + T('km'), m[0], m[1], C.star, { size: 40 }); ctx.restore(); }); } const q = lin(t, w, 0.4); if (q > 0) { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 30 * K; dot(e[0], e[1], 44 * u01(t, w, 0.4), 'rgba(8,14,32,.92)'); circle(e[0], e[1], 44 * u01(t, w, 0.4), C.star, 5); ctx.restore(); qm(e[0], e[1] + 2, 62, C.star, q); }
  const T0 = Math.max(w + 0.9, S('e5') + DD('e5') * 0.72); if (t > T0) { shade(0.95 * lin(t, T0, 0.5), 'top'); rise(t, T0, () => say(T('Topic 1'), 640, 60, 34, C.star, 'center', { ls: HE ? 0 : '0.08em' })); rise(t, T0 + 0.15, () => { const s = T('Measuring distance from arrival time'); head(s, 640, 140, fit(s, 1130, 100)); }); }
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); FX11.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), T1 = S('T1') + 0.2, T2 = S('T2') + 0.2, T3 = S('T3') + 0.2, T4 = S('T4') + 0.2;
    const sz = cue('a1', 0) - 0.55; scene(t, 0, sz, keep(o11boat), use(o11boatTop), { first: 1 });
    scene(t, sz, S('a2') - 0.1, o11size, o11sizeTop, { d: 0.45 });
    scene(t, S('a2') - 0.1, T1, keep(o11map), use(o11mapTop));
    scene(t, T1, S('b2') - 0.1, o11ways, o11waysTop);
    scene(t, S('b2') - 0.1, S('b3') - 0.05, keep(o11gps), use(o11gpsTop));
    scene(t, S('b3') - 0.05, S('b4') - 0.1, keep(o11meet), use(o11meetTop));
    scene(t, S('b4') - 0.1, S('b5') - 0.1, keep(o11alone), use(o11aloneTop));
    scene(t, S('b5') - 0.1, T2, keep(o11hear), use(o11hearTop));
    scene(t, T2, S('c2') - 0.1, o11time, o11timeTop);
    scene(t, S('c2') - 0.1, S('c3') - 0.05, keep(o11micro), use(o11microTop));
    scene(t, S('c3') - 0.05, T3, keep(o11fine), use(o11fineTop));
    scene(t, T3, S('d2') - 0.05, o11steps, o11stepsTop);
    const me = cue('d2', 1) - 0.5, fo = cue('d3', 1) - 0.6, br = cue('d5', 1) - 0.5, tu = cue('d6', 1) - 1.15;
    scene(t, S('d2') - 0.05, me, keep(o11bay), use(o11bayTop), { d: 0.5 });
    scene(t, me, S('d3') - 0.05, o11code, o11codeTop, { d: 0.45 });
    scene(t, S('d3') - 0.05, fo, keep(o11wrong), use(o11wrongTop), { d: 0.5 });
    scene(t, fo, S('d4') - 0.05, keep(o11four), use(o11fourTop), { d: 0.5 });
    scene(t, S('d4') - 0.05, S('d5') - 0.05, keep(o11wander), use(o11wanderTop), { d: 0.5 });
    scene(t, S('d5') - 0.05, br, o11cm, o11cmTop, { d: 0.5 });
    scene(t, br, S('d6') - 0.05, keep(o11four4), use(o11four4Top), { d: 0.5 });
    scene(t, S('d6') - 0.05, tu, o11when, null, { d: 0.5 });
    scene(t, tu, T4, keep(o11turn), use(o11turnTop), { d: 0.6 });
    const rc = cue('e2', 1) - 0.65; scene(t, T4, S('e2') - 0.05, o11calc, o11calcTop);
    scene(t, S('e2') - 0.05, rc, o11layout, o11layoutTop, { d: 0.5 });
    scene(t, rc, S('e3') - 0.05, o11count, o11countTop, { d: 0.5 });
    scene(t, S('e3') - 0.05, S('e4') - 0.05, o11know, o11knowTop);
    scene(t, S('e4') - 0.05, S('e5') - 0.05, o11math, o11mathTop);
    scene(t, S('e5') - 0.05, DUR + 5, keep(o11fog), use(o11fogTop));
    const keepTitle = (t0, t1, fn) => { if (t > t0 && t < t1) grp(Math.min(lin(t, t0, 0.3), 1 - lin(t, t1 - 0.25, 0.25)), fn); };      // a title that stays while the pictures under it change
    ['d2', 'd3', 'd4', 'd5', 'd6'].forEach((r, k) => keepTitle(S(r), k < 4 ? S(['d3', 'd4', 'd5', 'd6'][k]) : tu + 0.1, () => o11head(t, k, S(r) + 0.05)));
    keepTitle(T4 + 0.2, S('e3') - 0.05, () => o11kick('BY THE END OF THE CHAPTER')); keepTitle(S('e3') + 0.1, S('e4') - 0.05, () => o11kick('BUILT ON WHAT YOU KNOW'));
  }
});
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages(IMGS11)]); };
window.VIDEO = VIDEO;
