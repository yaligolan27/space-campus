/* Space engineering, chapter 3, topic 3 video ("the solar panels"), second version, built by METHOD.md: three questions with quiet time to
   think, a worked example, a recall at the end. On hq.js, space3d.js and hn03_kit.js. Rows and cue words: hn03_t3_script.py. Every word on
   screen is Hebrew in every narration language, so the words here are laid out from the right, without L2() and X(); only cues and row
   times drive the pictures, never the seconds of one voice.
   Computed or true to scale: the shadow of the tilted paper, the rays a tilted panel catches and the cosine curve (a), the bars of b4, the
   loss of 1.5% a year (c), the bars of the chain 1,361 -> 260 W (d2), the areas of the panels in d6 (2, 4.6 and 54 m2). The orbit of b1 and
   the small satellites are schematic. Names here start with a3_. */
'use strict';
const a3_sky = (k) => (t) => skyBack(t, { key: k });

/* ------------------------------------------------------------------ S · the question of the topic, and the way there */
function a3_title(t) { craft3(t, { cam: [-5.2, 2.6, 6.2], look: [0, 0, 0], fov: 34, wing: 20 + t }); }
function a3_titleTop(t) { title3(t, 'פרק 3 · נושא 3', 'הלוחות הסולריים', 'כמה מטרים רבועים צריך?', cue('s1', 0) - 1.0); }
function a3_way(t) {
  rise(t, S('s2') + 0.1, () => head('מי לוקח חלק מהחשמל?', 640, 108, 104, C.text));
  [[C.star, 'הזווית'], [C.a, 'ההקפה'], [C.e, 'השנים']].forEach(([col, s], i) => { const x = 1040 - i * 400, y = 316; tile3(t, cue('s2', i) - 0.5, x - 180, 200, 360, 300, col, () => {
    if (i === 0) { for (let k = -1; k <= 1; k++) glowLine(x + 110, y + k * 30, x + 20, y + k * 30, C.star, 5); ctx.save(); ctx.translate(x - 26, y); ctx.rotate(-0.6); ctx.fillStyle = '#3f6fd8'; ctx.fillRect(-8, -70, 16, 140); ctx.strokeStyle = '#c3ccdc'; ctx.lineWidth = 3; ctx.strokeRect(-8, -70, 16, 140); ctx.restore(); }
    if (i === 1) { ball3(x, y, 40, '#bfe0ff', '#3f7fd0', '#10264f'); circle(x, y, 76, C.b, 4); const a = -0.6 - t * 0.5; ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; dot(x + 76 * Math.cos(a), y + 76 * Math.sin(a), 11, C.star); ctx.restore(); }
    if (i === 2) clockFace(x, y, 68, 0, { second: false, col: C.e, wedge: [0, 60 * ((t * 0.18) % 1)] }); say(s, x, 452, 52, col, 'center', { shadow: 0 }); }); });
}

/* ------------------------------------------------------------------ A · a sheet of paper before a lamp (oblique view: depth goes up and to the right) */
const A3Z = [54, -30], A3L = 150;
function a3_quad(x0, y0, x1, y1, fill, edge, lw) { ctx.save(); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x1 + 2 * A3Z[0], y1 + 2 * A3Z[1]); ctx.lineTo(x0 + 2 * A3Z[0], y0 + 2 * A3Z[1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (edge) { ctx.strokeStyle = edge; ctx.lineWidth = lw || 3; ctx.stroke(); } ctx.restore(); }
function a3_paper(t) {
  const cx = 680, cy = 330, wx = 150, c = cue('a1', 0), l = cue('a2', 0), m = cue('a2', 1), r0 = S('a3'), n0 = cue('a3', 0), n2 = cue('a3', 1), h = cue('a4', 0), on = io(t, S('a1') + 1.2, 0.7), hide = window01(t, S('a2') + 0.1, r0 + 0.2, 0.4, 0.4);
  let a = 0; a = mixN(a, 10, io(t, l - 0.4, 0.8)); a = mixN(a, 60, io(t, m - 0.5, 1.0)); a = mixN(a, 0, io(t, r0 - 0.1, 0.5)); a = mixN(a, 10, io(t, n0 - 0.3, 0.9)); a = mixN(a, 60, io(t, h - 1.8, 1.6)); const q = a * D2R, sx = A3L * Math.sin(q), sy = A3L * Math.cos(q), W = 165;
  // the wall, lit; the shadow on it
  a3_quad(wx, cy - W, wx, cy + W, mix('#26324e', '#f2dfae', 0.75 * on), '#c9d3e4', 3); const sh = (1 - hide) * io(t, c - 0.4, 0.6); if (sh > 0) grp(sh, () => { a3_quad(wx, cy - sy, wx, cy + sy, 'rgba(16,22,40,.92)'); if (t > r0) a3_quad(wx, cy - A3L, wx, cy + A3L, null, C.d, 3); });
  if (hide > 0) grp(hide, () => qm(wx + 54, cy - 24, 150, NAVY, 1));
  // the light: what the paper stops does not reach the wall
  if (on > 0) grp(on, () => { for (let i = -6; i <= 6; i++) { const y = cy + i * 30 - 30, hit = Math.abs(y - (cy - 30)) < sy, xe = hit ? cx + 54 + Math.tan(q) * (y - cy + 30) + 8 : wx + 66; line(1090, y, xe, y, rgba(C.star, hit ? 0.95 : 0.4), hit ? 4 : 3, [18, 12], -Math.min(t, t > S('AQ') && t < r0 ? S('AQ') : t) * 90); } });
  // ghosts of the two tilts while the question stands
  if (hide > 0) [[10, l], [60, m]].forEach(([d, z]) => { const g = hide * 0.5 * lin(t, z + 0.8, 0.3); if (g > 0) grp(g, () => a3_quad(cx + A3L * Math.sin(d * D2R), cy + A3L * Math.cos(d * D2R), cx - A3L * Math.sin(d * D2R), cy - A3L * Math.cos(d * D2R), null, C.a, 3)); });
  rise(t, S('a1') + 0.5, () => { ctx.save(); ctx.shadowColor = 'rgba(0,2,10,.7)'; ctx.shadowBlur = 18 * K; a3_quad(cx + sx, cy + sy, cx - sx, cy - sy, '#eef2f8', '#aab4c8', 3); ctx.restore(); });
  rise(t, S('a1') + 0.7, () => { ctx.save(); const g = ctx.createRadialGradient(1130, cy - 30, 20, 1130, cy - 30, 190); g.addColorStop(0, rgba(C.star, 0.6 * on)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(1130, cy - 30, 190, 0, 7); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(1150, cy - 30); ctx.rotate(Math.PI / 2); ctx.translate(-1150, -(cy - 30)); bulb3(1150, cy - 30, 1.1, on); ctx.restore(); });
  const lab = (s, x, y, z) => rise(t, z, () => say(s, x, y, 34, C.ink2)); lab('הצל על הקיר', wx + 60, 72, c - 0.2); lab('דף', cx + 54, 72, S('a1') + 1.0); lab('מנורה', 1130, 424, S('a1') + 1.0);
  if (a > 3 && t > r0) grp(lin(a, 3, 8), () => pill3(Math.round(a) + ' מעלות', cx + 40, 522, C.a, { size: 34 }));
  ask3(t, m + 0.9, 'מה קורה לצל?', { end: r0 + 0.1 }); const k1 = 1 - lin(t, h - 1.9, 0.3); if (k1 > 0) grp(k1, () => rise(t, n2 - 0.6, () => say('קטן בפחות מ-2%', 320, 562, 48, C.c))); rise(t, h - 0.2, () => say('נשאר רק חצי', 320, 562, 52, C.d));
}
const A3P = plot3({ x0: 770, y0: 110, x1: 1190, y1: 400, xmin: 0, xmax: 90, ymin: 0, ymax: 1 });
function a3_cos(t) {
  const ca = cue('a5', 0), cs = cue('a5', 1), lg = cue('a6', 0), s6 = S('a6'); let a = 0; a = mixN(a, 38, io(t, S('a5') + 2.0, 1.6)); a = mixN(a, 0, io(t, cs - 1.4, 0.8)); a = mixN(a, 72, io(t, cs - 0.4, 2.2)); a = mixN(a, 8, io(t, s6 - 0.1, 0.9)); a = mixN(a, 72, io(t, lg - 0.5, 1.4));
  const cx = 420, cy = 282, L = 160, q = a * D2R, hh = L * Math.cos(q), on = io(t, S('a5') + 0.3, 0.8); sunGlow(40, cy, 26, 1);
  for (let i = 0; i < 15; i++) { const y = cy - 182 + i * 26, in_ = Math.abs(y - cy) < hh, xe = in_ ? cx + Math.tan(q) * (y - cy) - 8 : 660; ctx.save(); ctx.globalAlpha *= in_ ? 0.95 : 0.35; line(100, y, 100 + (xe - 100) * on, y, in_ ? C.star : '#b9a676', in_ ? 4 : 2.5, [18, 12], -t * 110); ctx.restore(); if (in_ && on >= 1) dot(xe + 3, y, 5, C.star); }
  rise(t, S('a5') + 0.05, () => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(-q); const g = ctx.createLinearGradient(-8, 0, 8, 0); g.addColorStop(0, '#4c83ee'); g.addColorStop(1, '#18305f'); ctx.fillStyle = g; ctx.fillRect(-9, -L, 18, 2 * L); ctx.strokeStyle = '#c3ccdc'; ctx.lineWidth = 2.5; ctx.strokeRect(-9, -L, 18, 2 * L); ctx.restore(); say('לוח סולרי', cx, 468, 34, C.ink2); });
  const k1 = 1 - lin(t, cs - 1.6, 0.3); if (k1 > 0) grp(k1, () => rise(t, ca - 0.3, () => { say('הצל הוא', 980, 220, 48, C.text); say('האור שנתפס', 980, 286, 56, C.star); }));
  rise(t, cs - 1.2, () => { A3P.frame('הזווית', 'האור שנתפס'); [0, 30, 60, 90].forEach((v) => A3P.tick(v, String(v), 'x')); [0.5, 1].forEach((v) => A3P.tick(v, Math.round(v * 100) + '%', 'y')); const cf = (v) => Math.cos(v * D2R); if (t > s6) { A3P.path(A3P.fn(cf, 0, 25), C.c, 8); A3P.path(A3P.fn(cf, 25, 90), t > lg - 0.3 ? C.d : hx(C.d, '66'), 8); } else A3P.path(A3P.fn(cf, 0, 90), C.star, 6, io(t, cs - 0.9, 1.0)); if (t > cs) { const X0 = A3P.X(a), Y0 = A3P.Y(cf(a)); line(X0, A3P.y1, X0, Y0, C.a, 3, [7, 6]); ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 18 * K; dot(X0, Y0, 12, '#ffffff'); ctx.restore(); } if (t > cs - 0.2) grp(1 - lin(t, s6 - 0.2, 0.3), () => lab3('קוסינוס', 1100, 160, C.star, 'center', 42)); });
  if (t > s6) { rise(t, s6 + 0.4, () => grp(t > lg - 0.3 ? 0.45 : 1, () => say('סטייה קטנה: זולה', 1085, 132, 38, C.c))); rule3(t, lg - 0.2, 'סטייה גדולה: יקרה מאוד', { col: C.d }); }
}

/* ------------------------------------------------------------------ B · three ways to hold the cells */
function a3_mini(x, y, s, mode, ang, o) { // a small satellite from the front: 0 cells on the body, 1 a fixed wing, 2 a wing with a motor; ang turns the wing (radians)
  o = o || {}; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (mode) { const h = 74 * Math.max(0.12, Math.abs(Math.cos(ang || 0))); [-1, 1].forEach((q) => { line(q * 34, 0, q * 58, 0, '#aeb9cd', 6); panel3(q > 0 ? 58 : -168, -h / 2, 110, h, 4, h > 40 ? 3 : 2, { lit: 0.4 + 0.5 * Math.abs(Math.cos(ang || 0)), edge: o.edge }); if (mode === 2) { ctx.save(); ctx.shadowColor = o.bad ? C.d : C.c; ctx.shadowBlur = 14 * K; circle(q * 46, 0, 12, o.bad ? C.d : C.c, 5); ctx.restore(); } }); }
  ctx.save(); const g = ctx.createLinearGradient(-36, 0, 36, 0); g.addColorStop(0, '#e0a24a'); g.addColorStop(1, '#8a5518'); ctx.fillStyle = g; ctx.shadowColor = 'rgba(0,2,10,.7)'; ctx.shadowBlur = 16 * K; rrect(-36, -48, 72, 96, 7); ctx.fill(); ctx.restore(); if (mode === 0) panel3(-32, -44, 64, 88, 3, 4, { lit: 0.8 }); else { dot(0, 14, 15, '#1a2238'); circle(0, 14, 15, '#c9d3e4', 3); dot(0, 14, 7, C.a); } ctx.restore();
}
function a3_turn(t) {                     // the satellite always faces the Earth, so it turns once in every orbit
  const cx = 860, cy = 316, r = 88, R = 214, c = cue('b1', 0); globeStill('turn3', cx, cy, r, { cam: [0.4, 0.6, 3.2], sun: [0.9, 0.25, 0.3], fov: 38 }); circle(cx, cy, R, hx(C.b, '99'), 3, [10, 9]); rise(t, S('b1') + 0.2, () => { [-150, -50, 50, 150].forEach((q) => glowArrow(1262, cy + q, 1186, cy + q, C.star, 5)); });
  const u = -0.35 + (t - S('b1')) * 0.42, x = cx + R * Math.cos(u), y = cy + R * Math.sin(u); ctx.save(); ctx.translate(x, y); ctx.rotate(u + Math.PI / 2); ctx.scale(0.52, 0.52); const w = 1; [-1, 1].forEach((q) => { line(q * 34, 0, q * 56, 0, '#aeb9cd', 7); ctx.fillStyle = '#4c83ee'; ctx.fillRect(q > 0 ? 56 : -166, -8, 110, 16); ctx.strokeStyle = '#dfe7f4'; ctx.lineWidth = 3; ctx.strokeRect(q > 0 ? 56 : -166, -8, 110, 16); }); ctx.fillStyle = '#d2963f'; rrect(-36, -36, 72, 72, 7); ctx.fill(); ctx.fillStyle = C.a; ctx.beginPath(); ctx.moveTo(-14, 36); ctx.lineTo(14, 36); ctx.lineTo(24, 60); ctx.lineTo(-24, 60); ctx.closePath(); ctx.fill(); ctx.restore();
  line(x - (x - cx) * 0.18, y - (y - cy) * 0.18, x - (x - cx) * 0.52, y - (y - cy) * 0.52, rgba(C.a, 0.8), 4, [9, 8]);
  rise(t, S('b1') + 1.6, () => { say('המצלמה:', 300, 180, 44, C.ink2); say('תמיד לכדור הארץ', 300, 240, 48, C.a); }); rise(t, c - 0.6, () => { say('הלוחות:', 300, 366, 44, C.ink2); say('פעם לשמש ופעם לא', 300, 426, 48, C.star); }); note3('לא בקנה מידה', 860, 584);
}
const A3W = [['על הגוף', 20, C.e], ['כנף קבועה', 30, C.a], ['כנף מסתובבת', 60, C.c]];
function a3_cards(t, t0s, pct, o) {       // the three cards; pct: when each share appears
  o = o || {}; const still = o.freeze && t > o.freeze ? o.freeze : t; A3W.forEach(([n, v, col], i) => { const x = 1040 - i * 400; tile3(t, t0s[i], x - 184, 76, 368, o.h || 396, col, () => { a3_mini(x, 176, 1.0, i, i === 1 ? 0.5 : i === 2 ? 0.9 * Math.sin((still - t0s[2]) * 1.1) : 0, {}); if (i === 2) arcArrow(x + 113, 176, 34, 60, -0.9, 0.9, C.c, 5, 1); say(n, x, 290, 42, C.text, 'center', { shadow: 0 });
    if (pct) { const p = io(t, pct[i], 0.8); ctx.save(); rrect(x - 154, 414, 308, 30, 10); ctx.fillStyle = 'rgba(200,214,240,.14)'; ctx.fill(); if (p > 0) { const w = 308 * v / 100 * p; rrect(x + 154 - w, 414, w, 30, 10); ctx.fillStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 14 * K; ctx.fill(); } ctx.restore(); if (p > 0) say(Math.round(v * p) + '%', x, 366, 64, col, 'center', { shadow: 0 }); else say('?', x, 366, 56, C.ink2, 'center', { shadow: 0 }); } }, { on: o.on === i ? io(t, o.at, 0.4) : 0 }); });
}
function a3_ways(t) {
  const c4 = [0, 1, 2].map((k) => cue('b4', k) - 0.3), tw = cue('b5', 0), sh = cue('b5', 1); a3_cards(t, [0, 1, 2].map((k) => cue('b2', k) - 0.4), c4, { freeze: t < S('b4') ? S('BQ') : 0, on: 2, at: tw - 0.2 });
  if (t > c4[0]) grp(1 - lin(t, tw - 0.5, 0.3), () => note3('חלק מהמיטב, בהקפה שלמה', 640, 494)); ask3(t, cue('b3', 0) - 1.7, 'פי כמה יותר תיתן הכנף המסתובבת?', { end: S('b4') + 0.1, y: 546 }); rule3(t, tw - 0.2, 'פי 2 בערך', { y: 550, end: sh - 0.4 }); rule3(t, sh - 0.2, 'השאר אובד בצל של כדור הארץ', { y: 550, col: C.e, mark: 0 });
}
function a3_motor(t) {
  const jam = cue('b6', 0), tw = cue('b6', 1), k = 1 - io(t, tw - 1.6, 0.5), shk = t > jam ? 2.4 * Math.exp(-(t - jam) * 1.1) * Math.sin((t - jam) * 40) * 0.05 : 0;
  if (k > 0) grp(k, () => { rise(t, S('b6') + 0.05, () => head('המחיר של המנוע', 640, 100, 104, C.text)); a3_mini(860, 330, 1.8, 2, t < jam ? 0.8 * Math.sin((t - S('b6')) * 1.4) : 0.8 * Math.sin((jam - S('b6')) * 1.4) + shk, { bad: t > jam - 0.1 }); if (t > jam) [-1, 1].forEach((q) => pulse(860 + q * 83, 330, t, C.d, 46)); rise(t, S('b6') + 1.5, () => pill3('הוא כבד', 300, 270, C.text, { size: 46 })); rise(t, jam - 0.25, () => pill3('הוא עלול להיתקע', 300, 380, C.d, { size: 46 })); });
  if (k < 0.6) grp(1 - k / 0.6, () => { say('אותו חשמל:', 640, 84, 48, C.text); const u = 92; [[930, 1, 'עם מנוע', C.c], [350, 2, 'בלי מנוע', C.d]].forEach(([cx, n, nm, col], i) => { const p = i ? io(t, tw - 0.5, 0.7) : 1; if (p <= 0) return; grp(p, () => { const w = u * 1.6 * (i ? 1.414 : 1), h = u * 1.25 * (i ? 1.414 : 1); [-1, 1].forEach((q) => { panel3(cx + (q > 0 ? 38 : -38 - w), 270 - h / 2, w, h, i ? 4 : 3, i ? 4 : 3, { edge: col }); line(cx + q * 38, 270, cx + q * 24, 270, '#aeb9cd', 6); }); ctx.save(); const g = ctx.createLinearGradient(cx - 26, 0, cx + 26, 0); g.addColorStop(0, '#e0a24a'); g.addColorStop(1, '#8a5518'); ctx.fillStyle = g; rrect(cx - 26, 226, 52, 88, 6); ctx.fill(); ctx.restore(); say(nm, cx, 416, 44, col); if (i) say('פי 2 שטח', cx, 468, 36, C.text); }); }); }); rule3(t, tw + 1.2, 'לוקחים מנוע');
}

/* ------------------------------------------------------------------ C · the years */
const A3Y = plot3({ x0: 150, y0: 100, x1: 800, y1: 416, xmin: 0, xmax: 7.6, ymin: 80, ymax: 102 });
function a3_years(t) {
  const c1 = cue('c1', 0), c10 = cue('c1', 1), b = cue('c2', 0), e = cue('c2', 1), last = cue('c3', 0), sp = cue('c3', 1), f = (y) => 100 * Math.pow(0.985, y), T0 = c1 + 0.2, y7 = 7 * io(t, T0, c10 - T0), w = 1050, nd = f(7), s = io(t, sp - 0.9, 0.9), l = io(t, last - 0.1, 0.7);
  rise(t, S('c1') + 0.05, () => { A3Y.frame('שנים'); grp(1 - lin(t, b - 0.7, 0.3), () => lab3('ההספק של הלוח', A3Y.x0 + 14, A3Y.y0 - 26, C.ink2, 'left', 28)); for (let i = 0; i <= 7; i++) A3Y.tick(i, String(i), 'x'); [80, 90, 100].forEach((v) => A3Y.tick(v, v + '%', 'y')); });
  if (s > 0) { const P = A3Y.fn(f, 0, 7 * s, 60); ctx.save(); ctx.beginPath(); P.forEach(([a, v], i) => (i ? ctx.lineTo(A3Y.X(a), A3Y.Y(v)) : ctx.moveTo(A3Y.X(a), A3Y.Y(v)))); ctx.lineTo(A3Y.X(7 * s), A3Y.Y(nd)); ctx.lineTo(A3Y.X(0), A3Y.Y(nd)); ctx.closePath(); ctx.fillStyle = rgba(C.c, 0.4); ctx.fill(); ctx.restore(); }
  if (y7 > 0) { A3Y.path(A3Y.fn(f, 0, y7, 80), C.star, 7); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; dot(A3Y.X(y7), A3Y.Y(f(y7)), 12, C.star); ctx.restore(); } if (l > 0) line(A3Y.X(7), A3Y.Y(nd), mixN(A3Y.X(7), A3Y.X(0), l), A3Y.Y(nd), C.a, 4, [10, 8]);
  const mk = (y, col, n, al, dx, dy) => { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 20 * K; circle(A3Y.X(y), A3Y.Y(f(y)), 20, col, 5); ctx.restore(); lab3(n, A3Y.X(y) + dx, A3Y.Y(f(y)) + dy, col, al, 40); }; rise(t, b - 0.4, () => mk(0, C.c, 'היום הראשון', 'left', 36, -22)); rise(t, e - 0.3, () => mk(7, C.a, 'היום האחרון', 'right', 30, 60));
  const k = 1 - lin(t, S('c2') - 0.1, 0.3); if (k > 0) grp(k, () => { rise(t, S('c1') + 0.9, () => { cell3(w - 130, 104, 260, 200, { sheen: 0.7 }); const q = prng(11); for (let i = 0; i < 26; i++) { const a = q(), z = q(), th = S('c1') + 1.3 + i * 0.22, u = lin(t, th - 0.35, 0.35), ex = w - 115 + 230 * a, ey = 118 + 172 * z; if (u > 0 && u < 1) glowLine(ex + 150 * (1 - u), ey - 120 * (1 - u), ex + 120 * (1 - u), ey - 96 * (1 - u), C.d, 4); if (t > th) { dot(ex, ey, 5, '#05070d'); const g = lin(t, th, 0.3); if (g < 1) grp(1 - g, () => circle(ex, ey, 6 + 20 * g, C.d, 3)); } } }); rise(t, c1 - 0.6, () => say('נזק קטן, בכל יום', w, 356, 40, C.d)); rise(t, c10 - 0.2, () => num3('10%', 'אבדו', w, 446, C.d, 96)); });
  if (t > S('c2')) { if (t < last) rise(t, S('c2') + 0.3, () => { say('לפי איזה יום', w, 210, 46, C.text); say('קובעים את הגודל?', w, 270, 46, C.text); }); else { rise(t, last - 0.05, () => { say('ליום האחרון', w, 170, 48, C.a); say('חייב להספיק', w, 228, 48, C.text); }); rise(t, sp - 1.6, () => { say('ביום הראשון', w, 336, 48, C.c); say('יש עודף', w, 394, 48, C.text); }); } }
  ask3(t, S('c2') + 0.3, 'הראשון או האחרון?', { end: last }); rule3(t, last + 0.2, 'מתכננים לפי היום האחרון');
}

/* ------------------------------------------------------------------ D · how many square meters */
const A3C = [[1361, C.star, 'אור', 'על מטר רבוע'], [408, C.a, 'התאים', '30%'], [314, HEAT, 'חום, חוטים', 'ורווחים'], [289, C.star, 'הזווית', ''], [260, C.c, 'שבע שנים', '']];
function a3_chain(t) {
  const T0 = [cue('d1', 0) - 0.4, cue('d1', 1) - 0.4, cue('d2', 0) - 0.5, cue('d2', 1) - 0.5, cue('d2', 2) - 0.5], yb = 506, k = 368 / 1361; line(70, yb, 1210, yb, 'rgba(205,218,240,.7)', 3);
  A3C.forEach(([v, col, n, m], i, all) => { const x = 1100 - i * 230, p = io(t, T0[i], 0.7), h = v * k, prev = i ? all[i - 1][0] * k : h; if (p <= 0) return; if (i) { ctx.save(); ctx.globalAlpha *= 0.7 * p; ctx.setLineDash([9, 8]); ctx.strokeStyle = C.d; ctx.lineWidth = 2.5; rrect(x - 66, yb - prev, 132, prev, 8); ctx.stroke(); ctx.restore(); } bar3(x, yb, 132, mixN(i ? prev : 0, h, p), i === 4 ? C.c : i === 0 ? C.star : C.a); rise(t, T0[i] + 0.3, () => { say(f3(v), x, yb - (i === 1 ? h : prev) - 36, i === 4 ? 76 : 56, i === 4 ? C.c : i === 0 ? C.star : C.text); say(n, x, 540, fitText(n, 214, 34), C.text); if (m) say(m, x, 580, 28, C.ink2); }); });
  rise(t, T0[1] - 1.0, () => { say('כמה ואט נשארים', 440, 110, 48, C.text); say('ממטר רבוע אחד', 440, 170, 48, C.text); });
}
function a3_need(t) {
  const c = cue('d3', 0), b = c - 3.4, px = 1010; sunDisc3(640, 66, 24, 0.9); rise(t, S('d3') + 0.05, () => { panel3(px - 140, 190, 280, 210, 5, 4, {}); for (let i = 0; i < 3; i++) photon3(690, 80, px - 90 + i * 60, 220 + i * 40, (t * 0.5 + i / 3) % 1, C.star, { amp: 10, w: 4 }); });
  flow3([[px - 140, 295], [660, 295], [660, 180], [480, 180]], t, C.star, { on: lin(t, S('d3') + 0.9, 0.4), v: 130, w: 8 }); rise(t, S('d3') + 1.0, () => { glass(110, 96, 370, 168, { a: 0.8, edge: C.a, lw: 2.5 }); [['comp', 200], ['cam', 295], ['tx', 390]].forEach(([d, x]) => dev3(d, x, 156, 1.15, C.a)); say('מפעילים את הלוויין', 295, 228, 34, C.text, 'center', { shadow: 0 }); });
  if (t > b - 0.7) { flow3([[660, 295], [660, 400], [480, 400]], t, C.star, { on: lin(t, b - 0.5, 0.4), v: 130, w: 8 }); rise(t, b - 0.6, () => { glass(110, 316, 370, 168, { a: 0.8, edge: C.c, lw: 2.5 }); batt3(205, 346, 180, 62, 0.25 + 0.7 * lin(t, b, 5), { lie: 1, col: C.c }); say('טוענים ללילה', 295, 448, 34, C.text, 'center', { shadow: 0 }); }); }
  rise(t, c - 0.25, () => { num3('487', 'ואט', px, 500, C.star, 124); });
}
function a3_div(t) {
  const c0 = cue('d5', 0), c1 = cue('d5', 1), an = S('d5'), u = 150, y = 326, up = io(t, c1 - 0.9, 0.6); rise(t, S('d4') + 0.05, () => { const k = 1 - up; if (k > 0) grp(k, () => { [['487', 'ואט', 'צריך', C.star, 930], ['260', 'ואט', 'נותן מטר רבוע אחד', C.c, 350]].forEach(([v, un, s, col, x]) => { glass(x - 230, 120, 460, 220, { a: 0.8, edge: rgba(col, 0.8), lw: 2.5 }); num3(v, un, x, 204, col, 110); say(s, x, 296, 38, C.text, 'center', { shadow: 0 }); }); }); });
  if (t < an) rise(t, S('d4') + 0.4, () => say(ltr3('487 ÷ 260 = ?'), 640, 424, 72, C.text)); else rise(t, c0 - 0.2, () => say(ltr3('487 ÷ 260 = 1.9'), 640, mixN(424, 110, up), mixN(72, 60, up), C.text));
  ask3(t, cue('d4', 0) - 0.6, 'כמה מטרים רבועים צריך?', { end: an + 0.1 }); rise(t, c1 - 0.5, () => { [-1, 1].forEach((q) => { panel3(640 + (q > 0 ? 28 : -28 - u * 1.2), y - u * 0.6, u * 1.2, u * 1.2, 4, 4, { edge: C.c, lw: 3 }); say('מ״ר אחד', 640 + q * (28 + u * 0.6), y, 34, '#ffffff'); }); num3('2', 'מטרים רבועים', 640, 500, C.c, 130); });
}
function a3_far(t) {                      // the same satellite further out: the areas are true to scale (2, 4.6, 54 m2)
  const c = [cue('d6', 0), cue('d6', 1)], u = 66, s = [1, Math.sqrt(1.524 * 1.524), Math.sqrt(27)]; sunGlow(1250, 250, 26, 1);
  [[1130, 'כדור הארץ', '2 מ״ר', C.a, S('d6') + 0.4], [900, 'מאדים', 'יותר מפי 2', HEAT, c[0] - 1.0], [500, 'צדק', 'פי 27', C.star, c[1] - 1.0]].forEach(([x, n, v, col, a], i) => rise(t, a, () => { const w = u * s[i]; panel3(x - w / 2, 440 - w, w, w, Math.max(2, Math.round(3 * s[i])), Math.max(2, Math.round(3 * s[i])), { edge: col, lw: 3 }); say(n, x, 486, 40, C.text); rise(t, i ? c[i - 1] - 0.15 : a + 0.4, () => say(v, x, 544, i ? 50 : 40, col)); }));
  note3('השטחים בקנה מידה', 200, 584);
}

/* ------------------------------------------------------------------ E, F · now you, from memory */
function a3_rec1(t) {
  const an = cue('e2', 0) - 0.15, k = io(t, an, 0.4); A3W.forEach(([n, v, col], i) => { const x = 1040 - i * 400; tile3(t, S('e1') + 1.4 + i * 0.8, x - 184, 168, 368, 270, col, () => { grp(i < 2 ? 1 - 0.6 * k : 1, () => { a3_mini(x, 268, 1.0, i, i === 1 ? 0.5 : 0, {}); say(n, x, 388, 44, C.text, 'center', { shadow: 0 }); }); }, { on: i === 2 ? k : 0 }); });
  rise(t, S('e1') + 0.1, () => head('עכשיו תורכם, בלי להסתכל אחורה', 640, 100, 84, C.star)); ask3(t, cue('e1', 0) - 0.6, 'מי נותן הכי הרבה בהקפה?', { y: 520, end: an }); rule3(t, an + 0.1, 'הכנף המסתובבת, כ-60%', { y: 520 });
}
function a3_rec2(t) {
  const c = cue('f1', 0), an = cue('f2', 0) - 0.15, k = io(t, an, 0.4); rise(t, S('f1') + 0.05, () => head('ועוד אחת', 640, 92, 96, C.star)); [['780', 'צריך הלוויין', C.star, 930, S('f1') + 0.6], ['260', 'נותן מטר רבוע אחד', C.c, 350, c - 2.6]].forEach(([v, s, col, x, a]) => tile3(t, a, x - 240, 160, 480, 200, col, () => { num3(v, 'ואט', x, 238, col, 104); say(s, x, 322, 38, C.text, 'center', { shadow: 0 }); }));
  ask3(t, c - 0.1, 'כמה מטרים רבועים?', { y: 480, end: an }); if (k > 0) rise(t, an, () => { [0, 1, 2].forEach((i) => panel3(830 - i * 130 - 100 + 60, 396, 110, 110, 3, 3, { edge: C.c, lw: 3 })); num3('3', 'מטרים רבועים', 640, 560, C.c, 84); });
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init: init3,
  scenes(t) {
    const D = { d: 0.45 }, q = (a) => S(a) - 0.05, s3 = a3_sky(3), s5 = a3_sky(5), s4 = a3_sky(4);
    scene(t, 0, q('s2'), a3_title, a3_titleTop, { first: 1 });
    scene(t, q('s2'), q('a1'), s3, a3_way, D);
    scene(t, q('a1'), q('a5'), s3, a3_paper, D);
    scene(t, q('a5'), q('b1'), s3, a3_cos, D);
    scene(t, q('b1'), q('b2'), s5, a3_turn, D);
    scene(t, q('b2'), q('b6'), s5, a3_ways, D);
    scene(t, q('b6'), q('c1'), s5, a3_motor, D);
    scene(t, q('c1'), q('d1'), s3, a3_years, D);
    scene(t, q('d1'), q('d3'), s3, a3_chain, D);
    scene(t, q('d3'), q('d4'), s3, a3_need, D);
    scene(t, q('d4'), q('d6'), s3, a3_div, D);
    scene(t, q('d6'), q('e1'), s5, a3_far, D);
    scene(t, q('e1'), q('f1'), s4, a3_rec1, D);
    scene(t, q('f1'), q('g1'), s4, a3_rec2, D);
    scene(t, q('g1'), DUR + 5, s4, (z) => close3(z, 'g1', END3), D);
    steps3(t, [['a1', 'b1', 'שאלה 1 מתוך 3'], ['b1', 'c1', 'שאלה 2 מתוך 3'], ['c1', 'e1', 'שאלה 3 מתוך 3']]); thinks3(t);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
