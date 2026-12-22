/* Chapter 7 opening video ("what awaits a satellite up there?"): the scenes, on hq.js, space3d.js and ch07_kit.js.
   Storyboard: courses/apollo/chapters/07-space-environment/videos/plan.md (ch07_opening), drawn in the look of hq.js.
   Times come only from the timeline's rows and cue words. English strings go through T(), their Hebrew is in the block below; words, cards
   and lists follow reading order (X, RX, SX), pictures of space are never mirrored: the Sun is always on the left. Names here start with o7. */
'use strict';
Object.assign(DICT, {
  'Chapter 7 · The space environment': 'פרק 7 · סביבת החלל', 'What awaits a satellite up there?': 'מה מחכה ללוויין שם למעלה?', 'nothing moves': 'שום דבר לא זז',
  'an empty place?': 'מקום ריק?', 'small holes': 'נקבים קטנים', 'moves aside': 'זזה הצידה', 'the space station': 'תחנת החלל',
  'hotter than': 'חם יותר', 'boiling water': 'ממים רותחים', 'colder than': 'קר יותר', 'any place on Earth': 'מכל מקום על כדור הארץ', 'at the same moment': 'באותו רגע',
  'February 2022': 'פברואר 2022', 'launched': 'שוגרו', 'fell within days': 'נפלו בתוך ימים', 'a storm on the Sun': 'סערה על השמש',
  'South Atlantic': 'דרום האוקיינוס האטלנטי', 'sensitive instrument': 'מכשיר רגיש', 'ON': 'פועל', 'OFF': 'כבוי', 'on every pass': 'בכל מעבר',
  'The vacuum is not empty': 'הריק אינו ריק', 'leftover air': 'שאריות אוויר', 'raw sunlight': 'שמש בלי מסנן', 'fast grains': 'גרגרים מהירים', 'charged particles': 'חלקיקים טעונים',
  'a bullet': 'קליע', 'a grain: 10 times faster': 'גרגר: מהר פי 10', 'The space environment': 'סביבת החלל',
  'a point': 'נקודה', 'What happens on the way?': 'מה קורה בדרך?',
  'altitude': 'גובה', 'km': 'ק״מ', 'five topics': 'חמישה נושאים', 'what engineers do': 'מה עושים המהנדסים',
  'Where does space begin?': 'איפה מתחיל החלל?', 'Why hot here and cold there?': 'למה חם כאן וקר שם?', 'What else is moving up there?': 'מה עוד נע שם?', 'how dangerous?': 'כמה זה מסוכן?',
  'Who sends the particles?': 'מי שולח את החלקיקים?', 'what stands in the way?': 'מה עומד בדרך?', 'Where is radiation dangerous?': 'איפה הקרינה מסוכנת?', 'one bit flips': 'סיבית אחת מתהפכת', "the satellite's memory": 'הזיכרון של הלוויין',
  'sunlight in': 'אור שמש נכנס', 'heat out': 'חום יוצא',
  'BY THE END OF THE CHAPTER': 'בסוף הפרק', 'the same Sun': 'אותה שמש', 'black paint': 'צבע שחור', 'white paint': 'צבע לבן',
  'a 1 cm ball': 'כדור של ס״מ אחד', '10 km/s': '10 ק״מ בשנייה', 'a car': 'מכונית', '36 km/h': '36 קמ״ש', 'the same energy': 'אותה אנרגיה',
  'the shield is pressed': 'המגן נלחץ', 'this satellite is outside': 'הלוויין הזה בחוץ',
  'each orbit and its hazards': 'לכל מסלול הסכנות שלו', 'to scale': 'בקנה מידה',
  'BUILT ON WHAT YOU KNOW': 'נשען על מה שכבר למדתם', 'speed and period': 'מהירות וזמן מחזור', 'orbit families': 'משפחות המסלולים', 'Chapter 1': 'פרק 1', 'Chapter 4': 'פרק 4',
  'the whole chapter': 'הפרק כולו', 'formulas': 'נוסחאות', 'only if you want': 'רק למי שרוצה',
  'Topic 1': 'נושא 1'
});

/* ------------------------------------------------------------------ S and B1 · the window, and the way out through it */
const o7SUN = [-0.9, 0.34, 0.52];
/* z = 0: the view from the station's window; z = 1: the whole Earth from far away. One Earth, one camera that travels. */
function o7view(t, z, o) {
  o = o || {}; const T0 = track7(27, -113, 78, 1.13, 0.0016 * t), k = io(z, 0, 1), dirN = G3.unit(T0.U), dirF = G3.unit([0.05, 0.26, 1]), d = G3.unit(G3.lerp3(dirN, dirF, k)), R0 = Math.exp(mixN(Math.log(1.13), Math.log(o.far || 14.5), k)), cam = G3.mul(d, R0);
  const lookN = G3.add(T0.S, T0.m([1, -0.50, 0.0])), look = G3.lerp3(lookN, [o.lx || 0, o.ly || 0, 0], Math.min(1, 1.0 * io(z, 0, 0.62))), up = G3.unit(G3.lerp3(T0.U, [0, 1, 0], io(z, 0.05, 0.8)));
  const c = { cam: cam, look: look, up: up, fov: mixN(46, 40, k), sun: o7SUN, spin: 1.05 + 0.0002 * t, dx: o.dx || 0, dy: mixN(-34, o.dy || 0, k), hs: mixN(0.012, 0.03, k) }; return { c: c, T: T0, P: G3.earth(c), k: k };
}
function o7win(t) { o7view(t, 0); window7(1, 1); }
function o7winTop(t) {
  const e = cue('s1', 0) - 0.35; grp(1 - lin(t, e, 0.35), () => {
    rise(t, 0.3, () => say(T('Chapter 7 · The space environment'), 640, 116, 30, C.star, 'center', { ls: '0.06em' })); rise(t, 0.5, () => head(T('What awaits a satellite up there?'), 640, 196, fit(T('What awaits a satellite up there?'), 780, 88))); });
  rise(t, cue('s1', 2) - 0.15, () => say(T('nothing moves'), 640, 190, 46, C.ink2));
}

/* ------------------------------------------------------------------ A · five clues */
function o7empty(t) {
  const u = t - S('a1'); skyBack(t, { key: 3 }); G3.sat({ cam: [3.4, 1.7, 8.6], fov: 34, q: G3.att(4 * Math.sin(u * 0.5), 0, 16 + 5 * u), sun: [-0.62, 0.6, 0.5], shine: 0.12, scale: 0.50 + 0.012 * u, dy: -40 });
}
function o7emptyTop(t) {
  const c = cue('a1', 0) - 0.15, p = io(t, c, 1.1); if (p > 0) { ctx.save(); ctx.strokeStyle = rgba(C.text, 0.75); ctx.lineWidth = 3.5; ctx.setLineDash([14, 13]); ctx.lineDashOffset = -t * 9; ctx.beginPath(); ctx.arc(640, 316, 270, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * p); ctx.stroke(); ctx.restore(); }
  rise(t, c + 0.1, () => say(T('an empty place?'), 640, 516, 60, C.text, 'center', { shadow: 30 }));
}
function o7station(t) {      // the station over the Earth; later it moves up and a torn piece crosses the place where it was
  const u = t - S('a2'), c = cue('a2', 1), up = io(t, c - 0.35, 1.5), T0 = track7(12, 40, 60, 1.12, 0.0016 * t);
  G3.earth({ cam: T0.S, look: G3.add(T0.S, T0.m([1, -0.30, 0.1])), up: T0.U, fov: 42, sun: T0.m([-0.6, 0.7, 0.3]), spin: 2.6, sky: 'still', skyKey: 2 });
  const L = layer7('o7st', () => station7({ cam: [-5.5, 5.4, 12.5], look: [0.1, 0.15, 0], fov: 38, sun: [-0.6, 0.7, 0.5], wing: 34, dx: SX(-130), dy: 26, rot: [0, 0.02 * u, 0], scale: 0.84 })); const dy = -128 * up;
  if (up > 0.02) grp(0.26 * Math.min(1, up * 3) * (1 - lin(t, c + 2.0, 0.5)), () => ctx.drawImage(L.cv, 0, 0, W, H));
  ctx.drawImage(L.cv, 0, dy, W, H); const f = lin(t, c + 0.75, 0.85); if (f > 0 && f < 1) { const x = mixN(1420, -160, f), y = mixN(300, 420, f); streak7(1420 + 200, 300 - 16, -160, 420, f * 0.9 + 0.09, C.d, 9, 0.20); metal7([{ x: x, y: y, r: 46, kind: 'sheet', seed: 3, rate: 9 }], t); }
  return { w: L.r([-3.45 - 0.1, 0.55, 1.75]), m: L.r([0, 0.4, 0]), dy: dy, up: up };
}
function o7stationTop(t, st) {
  const c = cue('a2', 0) - 0.45, e = cue('a2', 1) - 0.45, a = 1 - lin(t, e, 0.3), p = u01(t, c, 0.6);
  if (p > 0 && a > 0) grp(a * p, () => { const r = 158 * (0.5 + 0.5 * p), x = X(1050), y = 216; o7lens(st.w.x, st.w.y, 20, x, y, r, () => o7cells(x, y, r / 158, t)); say(T('small holes'), x, y + 206, 48, C.d, 'center', { shadow: 24 }); });
  rise(t, cue('a2', 1) - 0.1, () => { const x = X(1090); glowArrow(x, 420, x, 420 - 170 * st.up - 1, C.c, 10); say(T('moves aside'), x, 480, 50, C.c, 'center', { shadow: 26 }); });
}
function o7lens(fx, fy, fr, cx, cy, r, fn) {      // a magnifier at (cx, cy) with thin lines from the small place it enlarges
  const a = Math.atan2(cy - fy, cx - fx) + Math.PI / 2; ctx.save(); ctx.strokeStyle = 'rgba(243,240,231,.55)'; ctx.lineWidth = 2.5; [1, -1].forEach((s) => { ctx.beginPath(); ctx.moveTo(fx + s * fr * Math.cos(a), fy + s * fr * Math.sin(a)); ctx.lineTo(cx + s * r * Math.cos(a), cy + s * r * Math.sin(a)); ctx.stroke(); }); ctx.restore(); circle(fx, fy, fr, C.text, 3);
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 30 * K; dot(cx, cy, r, '#0a1228'); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); fn(); ctx.restore(); circle(cx, cy, r, '#dfe7f6', 6); circle(cx, cy, r - 5, 'rgba(5,10,24,.6)', 3);
}
function o7cells(cx, cy, s, t) {                  // solar cells from close up, with three holes that fast grains have made
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.rotate(-0.12); ctx.fillStyle = '#aab5c8'; ctx.fillRect(-240, -240, 480, 480); const rn = prng(12);
  for (let i = -2; i < 2; i++) for (let j = -2; j < 2; j++) { const x = i * 118 + 6, y = j * 118 + 14, g = ctx.createLinearGradient(x, y, x + 112, y + 112), u = rn(); g.addColorStop(0, mix('#2a58b8', '#3466cc', u)); g.addColorStop(0.5, mix('#173a86', '#1c4496', u)); g.addColorStop(1, '#0f2a66'); ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x, y, 112, 112, 12); ctx.fill(); for (let k = 1; k < 9; k++) line(x + 4, y + k * 12.4, x + 108, y + k * 12.4, 'rgba(196,214,246,.30)', 1.2); [0.32, 0.68].forEach((f) => { ctx.fillStyle = 'rgba(214,226,248,.75)'; ctx.fillRect(x + 112 * f, y + 3, 4, 106); }); }
  [[-58, -22, 15, 1], [52, 40, 10, 2], [30, -84, 7, 3]].forEach(([x, y, r, sd]) => { const q = prng(sd * 31); ctx.save(); ctx.translate(x, y); let g = ctx.createRadialGradient(0, 0, r, 0, 0, r * 3.4); g.addColorStop(0, 'rgba(214,226,246,.85)'); g.addColorStop(0.35, 'rgba(160,178,210,.40)'); g.addColorStop(1, 'rgba(160,178,210,0)'); dot(0, 0, r * 3.4, g); for (let k = 0; k < 9; k++) { const a = k * 0.7 + q(), L = r * (2 + 2.6 * q()), b = a + 0.25 * (q() - 0.5); ctx.strokeStyle = 'rgba(232,240,255,.75)'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(r * Math.cos(a), r * Math.sin(a)); ctx.lineTo(L * 0.6 * Math.cos(b), L * 0.6 * Math.sin(b)); ctx.lineTo(L * Math.cos(a), L * Math.sin(a)); ctx.stroke(); } ctx.beginPath(); for (let k = 0; k < 14; k++) { const a = k / 14 * 2 * Math.PI, R0 = r * (0.86 + 0.34 * q()); k ? ctx.lineTo(R0 * Math.cos(a), R0 * Math.sin(a)) : ctx.moveTo(R0 * Math.cos(a), R0 * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = '#02040b'; ctx.fill(); ctx.strokeStyle = '#eef4ff'; ctx.lineWidth = 3; ctx.stroke(); circle(0, 0, r * 2.5, rgba(C.d, 0.65 + 0.35 * Math.sin(t * 5 + sd)), 3.5); ctx.restore(); }); ctx.restore();
}
function o7hot(t) {
  const u = t - S('a3'); skyBack(t, { key: 6 }); const h = io(t, cue('a3', 0) - 0.4, 0.9), k = io(t, cue('a3', 1) - 0.4, 0.9); sunGlow(36, 250, 34, 1); rays7(60, 90, 420, 440, 0.10, 6, t, { a: 0.34, lw: 4 });
  heat7({ cam: [-3.6, 1.7, 8.6], fov: 34, q: G3.att(122 + 1.5 * u, 0, 180), sun: [-1, 0.22, 0.16], shine: 0.10, scale: 0.70, dy: -62 }, { hot: h, cold: k, w: 100, x: 640, y: 298 });
}
function o7hotTop(t) {
  const a = cue('a3', 0) - 0.2, b = cue('a3', 1) - 0.2, c = cue('a3', 2) - 0.2;       // the Sun is on the left, so hot is on the left in both languages
  rise(t, a, () => { thermo7(330, 520, 300, 0.10 + 0.80 * io(t, a, 1.1), '#ff6a2a', { side: 1 }); say(T('hotter than'), 270, 384, 34, C.text, 'right'); const s = T('boiling water'); say(s, 270, 436, fitText(s, 236, 48), C.b, 'right'); });
  rise(t, b, () => { thermo7(950, 520, 300, 0.62 - 0.54 * io(t, b, 1.1), C.ice, { side: -1 }); say(T('colder than'), 1010, 384, 34, C.text, 'left'); const s = T('any place on Earth'), L = fitLines(s, F.SN(44), 250); L.forEach((l, i) => say(l, 1010, 436 + i * 52, fitText(l, 250, 44), C.ice, 'left')); });
  rise(t, c, () => { pill7('at the same moment', 640, 566, C.star, { size: 40 }); });
}
/* 49 satellites in a train low over the limb; 38 sink into the air */
const o7FALL = (() => { const r = prng(38), o = Array.from({ length: 49 }, (_, i) => i), k = {}; for (let i = 48; i > 0; i--) { const j = Math.floor(r() * (i + 1)), q = o[i]; o[i] = o[j]; o[j] = q; } o.slice(0, 38).forEach((i, n) => { k[i] = n; }); return k; })();
function o7feb(t) {
  const u = t - S('a4'), T0 = track7(8, 20, 82, 1, 0.012 * u), storm = cue('a4', 2) - 0.25, V0 = G3.mul(T0.U, 1.02), c = { cam: G3.add(G3.add(V0, T0.R, -2.1), T0.U, 0.10), look: G3.add(V0, T0.U, 0.052), up: T0.U, fov: 17.5, sun: T0.m([-0.75, 0.42, -0.5]), spin: 1.9, sky: 'still', skyKey: 4, hs: 0.014 };
  const P = G3.earth(c), dr = lin(t, storm, 4), sx = 168, sy = 150; star7(sx, sy, 78, t, { fl: Math.max(0, lin(t, storm, 0.25) - 0.75 * lin(t, storm + 0.25, 1.4)), fa: -0.35, fd: 0.62, cm: t > storm ? 1 + 6.2 * eo3(dr * 0.8) : 0, cd: -0.42, cw: 0.44 });
  const n = u01(t, cue('a4', 0) - 0.5, 1.0), f0 = cue('a4', 1) - 0.3; for (let i = 0; i < 49; i++) {
    const s = (i - 24) * 0.0128 * (0.35 + 0.65 * n) + (1 - n) * -0.5, k = o7FALL[i], v = k === undefined ? 0 : clamp((t - f0 - k * 0.030) / 2.5), e = v * v, alt = mixN(0.048, 0.004, e), q = P(G3.mul(G3.unit(G3.add(T0.U, T0.F, Math.tan(s))), 1 + alt)), al = Math.min(1, n * 1.5) * (1 - lin(v, 0.86, 0.14)); if (q.x < -20 || q.x > W + 20) continue;
    grp(al, () => { if (v > 0.04) { const w = P(G3.mul(G3.unit(G3.add(T0.U, T0.F, Math.tan(s - 0.006 - 0.012 * v))), 1 + mixN(0.048, 0.004, Math.max(0, v - 0.16) ** 2))), g = ctx.createLinearGradient(w.x, w.y, q.x, q.y); g.addColorStop(0, rgba(C.d, 0)); g.addColorStop(1, rgba(mix(C.d, '#ffd9a0', v), 0.95)); ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = 3 + 3 * v; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(w.x, w.y); ctx.lineTo(q.x, q.y); ctx.stroke(); ctx.restore(); } o7tiny(q.x, q.y, 0.62, v > 0.02 ? mix(C.d, '#ffe2b8', clamp(v * 1.4 - 0.5)) : C.star, 0.12 + 0.4 * v); }); }
}
function o7tiny(x, y, s, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s); ctx.shadowColor = col; ctx.shadowBlur = 9 * K; ctx.fillStyle = col; ctx.fillRect(-5, -5, 10, 10); ctx.fillStyle = mix(col, '#3f7fe0', 0.45); ctx.fillRect(-17, -3.4, 10, 6.8); ctx.fillRect(7, -3.4, 10, 6.8); ctx.restore(); }
function o7febTop(t) {
  const x = 1206, a = cue('a4', 0) - 0.15, b = cue('a4', 1) - 0.15;       // the Sun is on the left, so the numbers stand on the right in both languages
  rise(t, S('a4') + 0.15, () => say(T('February 2022'), x, 64, 34, C.star, 'right'));
  rise(t, a, () => { say('49', x, 150, 104, C.text, 'right', { shadow: 26 }); say(T('launched'), x - 142, 158, 38, C.text, 'right'); });
  rise(t, b, () => { const n = String(Math.round(38 * io(t, b, 1.5))); count7(n, '38', x - measure('38', F.SN(104)) / 2, 262, 104, C.d); say(T('fell within days'), x - 142, 270, 38, C.d, 'right'); });
  rise(t, cue('a4', 2) - 0.1, () => say(T('a storm on the Sun'), 300, 64, 38, C.b, 'left', { shadow: 24 })); rise(t, S('a4') + 0.5, () => note7('not to scale', 168, 268));
}
/* the weak spot: three passes of one satellite, each farther west because the Earth turns under the orbit */
const o7PASS = (() => { const h = 420, a = RE + h, T0 = K7.period(a); return [0, 1, 2].map((k) => { const pts = []; for (let i = 0; i <= 160; i++) { const dt = (i / 160 - 0.42) * T0 * 0.46, q = K7.sub({ a: a, inc: 51.6, node: 128 - 23.3 * k, M0: 180 }, dt); pts.push([q[0], q[1], weak7(q[0], q[1])]); } return pts; }); })();
function o7saa(t) {
  const u = t - S('a5'), c = { cam: G3.mul(G3.ll(-20, -42), 2.95), fov: 34, sun: G3.ll(16, -92), spin: 0, dx: SX(196), dy: -14, sky: true }, P = G3.earth(c), g = io(t, cue('a5', 0) - 0.3, 1.0); if (g > 0) anomaly7(c, { a: g * (0.62 + 0.05 * Math.sin(t * 3)) });
  let on = true, act = false; const t1 = cue('a5', 1) - 1.05, D0 = 2.05; o7PASS.forEach((pts, k) => { const p = lin(t, t1 + k * D0, D0 - 0.1); if (p <= 0) return; const n = Math.round(p * 160), old = 1 - 0.55 * lin(t, t1 + (k + 1) * D0, 0.4); let run = [], w = null; const flush = () => { if (run.length > 1) grp(old, () => { ctx.save(); ctx.strokeStyle = w ? C.d : C.star; ctx.lineWidth = w ? 7 : 4.5; ctx.lineCap = 'round'; ctx.shadowColor = w ? C.d : C.star; ctx.shadowBlur = 8 * K; ctx.beginPath(); run.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.stroke(); ctx.restore(); }); };
    for (let i = 0; i <= n; i++) { const q = P(G3.ll(pts[i][0], pts[i][1], 1.066)); if (q.hid) { flush(); run = []; continue; } if (w !== null && pts[i][2] !== w) { run.push(q); flush(); run = []; } w = pts[i][2]; run.push(q); } flush();
    if (p < 1) { const e = pts[n], q = P(G3.ll(e[0], e[1], 1.066)); on = !e[2]; act = true; if (!q.hid) { ctx.save(); ctx.shadowColor = on ? C.star : C.d; ctx.shadowBlur = 20 * K; dot(q.x, q.y, 19, 'rgba(6,11,26,.85)'); circle(q.x, q.y, 19, on ? C.star : C.d, 3); ctx.restore(); o7tiny(q.x, q.y, 0.78, on ? C.star : C.d, 0.5); } } });
  return { on: on, act: act, P: P };
}
function o7saaTop(t, st) {
  shade(0.5, 'start'); rise(t, cue('a5', 0) - 0.15, () => { const s = T('South Atlantic'); fitLines(s, F.DISP(84), 440).forEach((l, i) => head(l, X(64), 118 + i * 78, fit(l, 372, 84), C.e, AL('left'))); });
  rise(t, cue('a5', 1) - 0.75, () => { const w = 380, x0 = RX(64, w), y = 268, cx = X(64 + 92), col = st.on ? C.c : C.d; glass(x0, y, w, 236, { a: 0.84, edge: hx(col, 'cc'), lw: 3 }); o7sensor(cx, y + 104, 1.25, st.on, t); say(T(st.on ? 'ON' : 'OFF'), X(64 + 262), y + 106, 76, col, 'center', { shadow: 18 }); say(T('sensitive instrument'), x0 + w / 2, y + 200, fitText(T('sensitive instrument'), 330, 32), C.text, 'center', { shadow: 0 }); });
  rise(t, cue('a5', 1) + 2.1, () => say(T('on every pass'), X(64), 556, 44, C.star, AL('left')));
}
function o7sensor(x, y, s, on, t) {     // an instrument: a lens in a box with a light
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.save(); if (on) { ctx.shadowColor = rgba(C.a, 0.8); ctx.shadowBlur = 22 * K; } let g = ctx.createLinearGradient(-50, -50, 50, 50); g.addColorStop(0, on ? '#7f8fb2' : '#4a5164'); g.addColorStop(1, on ? '#2b3654' : '#1d2231'); rrect(-50, -50, 100, 100, 16); ctx.fillStyle = g; ctx.fill(); ctx.restore(); dot(0, 2, 38, '#10172a'); circle(0, 2, 38, on ? '#c8d5f0' : '#5a6276', 4);
  g = ctx.createRadialGradient(-10, -10, 2, 0, 2, 32); if (on) { g.addColorStop(0, '#dff4ff'); g.addColorStop(0.35, '#59b6f5'); g.addColorStop(1, '#0c2a66'); } else { g.addColorStop(0, '#3a4152'); g.addColorStop(1, '#141824'); } dot(0, 2, 31, g); if (on) circle(0, 2, 12 + 14 * ((t * 1.1) % 1), rgba('#e8f8ff', 0.7 * (1 - (t * 1.1) % 1)), 2.5); dot(38, -38, 6, on ? C.c : C.d); ctx.restore();
}

/* ------------------------------------------------------------------ B · the vacuum is not empty: out through the window, and four things one by one */
const o7out = (t) => lin(t, cue('b1', 1) - 0.55, 2.3);
function o7fill(t) {
  const z = o7out(t), v = o7view(t, z, { far: mixN(7.2, 17.5, io(t, cue('b2', 1) - 1.9, 2.0)), dy: -36, ly: 0 }), P = v.P, air = io(t, cue('b1', 1) - 0.2, 0.8), sn = io(t, cue('b1', 2) - 0.2, 0.9), gr = io(t, cue('b2', 0) - 0.2, 0.8), ch = io(t, cue('b2', 1) - 0.3, 1.2), near = 1 - lin(z, 0.35, 0.3);
  if (air > 0 && near > 0) air7(P, trackV(v.T.U, v.T.F, 1, 0.26), { top: 420, n: 900, wide: 0.42, depth: 0.30, a: 0.75 * air * near, size: 2.8, t: t });
  if (air > 0 && z > 0.3) { const q = P([0, 0, 0]), e = P(G3.mul(v.c.up, 1)), r = Math.hypot(e.x - q.x, e.y - q.y), a = air * lin(z, 0.55, 0.45) * (0.85 + 0.15 * Math.sin(t * 2)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(q.x, q.y, r * 0.97, q.x, q.y, r * 1.62); g.addColorStop(0, rgba(C.a, 0.62 * a)); g.addColorStop(0.35, rgba(C.a, 0.20 * a)); g.addColorStop(1, rgba(C.a, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q.x, q.y, r * 1.62, 0, 2 * Math.PI); ctx.moveTo(q.x + r * 0.985, q.y); ctx.arc(q.x, q.y, r * 0.985, 0, 2 * Math.PI, true); ctx.fill(); ctx.restore(); }
  if (ch > 0) { belts7(v.c, { spin: v.c.spin, cut: 74, inner: ch, outer: ch * 0.9, face: ch }); const A = dipole7(P, { spin: v.c.spin, L: [2.6, 4.3, 6.6], n: 2, p: ch, w: 2.6, a: 0.7 * ch, arrows: 0 }); if (ch > 0.6) grp(lin(ch, 0.6, 0.4), () => { [[4.3, 0, 0.2], [4.3, Math.PI, 1.4], [2.6, Math.PI, 2.2], [6.2, 0, 3.0], [5.4, Math.PI, 4.4]].forEach(([L, ph, p0], i) => spiral7(P, A, L, t, { phi: ph, ph: p0, rho: 0.30, gy: 2.6, bo: 0.16, dr: 0, e: i % 2, col: '#e9d8ff', size: 4.5, tail: 0.8 })); }); }
  if (gr > 0) debris7(P, t, { n: Math.round(700 * gr), a: gr, size: 1.7, rate: 0.25, max: 2600 });
  if (sn > 0) { sunGlow(-10, 312, 40, sn); rays7(0, 60, 1280 * sn, 520, 0.085, 9, t, { a: 0.16 * sn, lw: 3.5 }); }
  if (gr > 0) { const g0 = cue('b2', 0) - 0.1; for (let i = 0; i < 9; i++) { const t0 = g0 + i * 0.42 + (i % 3) * 0.1, y = 120 + ((i * 197) % 420); streak7(1340, y - 60, -80, y + 90, lin(t, t0, 0.55), C.d, 4 + i % 3, 0.28); } }
  if (z < 0.75) window7(1 + 2.0 * Math.pow(lin(z, 0.0, 0.62), 1.7), 1);
}
function o7fillTop(t) {
  const h0 = cue('b1', 0) - 0.55, h1 = cue('b1', 1) - 0.25; if (t < h1 + 0.4) grp(1 - lin(t, h1, 0.35), () => rise(t, h0, () => head(T('The vacuum is not empty'), 640, 178, fit(T('The vacuum is not empty'), 760, 100))));
  const b0 = cue('b2', 0) + 0.15, b1 = cue('b2', 1) - 0.55, r = hold(t, b0, b1, 0.3, 0.3); if (r > 0) { shade(0.65 * r, 'top'); grp(r, () => o7race(t, b0)); }
  const n0 = cue('b3', 0) - 0.3; if (t > n0) { shade(0.75 * lin(t, n0, 0.5), 'top'); rise(t, n0, () => head(T('The space environment'), 640, 92, 112, C.star)); }
  [['leftover air', 0, cue('b1', 1)], ['raw sunlight', 1, cue('b1', 2)], ['fast grains', 2, cue('b2', 0)], ['charged particles', 4, cue('b2', 1)]].forEach(([s, k, c], i) => rise(t, c - 0.1, () => { const w = 306, x = X(171 + i * 312.7), y = 548; glass(x - w / 2, y - 38, w, 76, { a: 0.86, edge: hx(k === 1 ? C.star : HAZ7[k].col, 'bb') }); const ix = x + SX(-w / 2 + 37); if (k === 1) { ctx.save(); ctx.beginPath(); ctx.arc(ix, y, 27, 0, 7); ctx.clip(); dot(ix, y, 27, '#0a1228'); sunGlow(ix, y, 9, 1); ctx.restore(); circle(ix, y, 27, C.star, 2.5); } else haz7(k, ix, y, 27, { t: t }); say(T(s), x + SX(-w / 2 + 72), y + 1, fitText(T(s), w - 82, 32), C.text, AL('left'), { shadow: 0 }); }));
}
function o7race(t, t0) {               // a bullet and a grain leave together, again and again: in the time the grain crosses, the bullet covers a tenth of the way
  const x0 = 700, L = 500, u = ((t - t0) % 1.25) / 0.9, g = clamp(u), y1 = 92, y2 = 168; [[y1, C.ink2], [y2, C.d]].forEach(([y, c]) => { line(x0, y + 26, x0 + L, y + 26, rgba(c, 0.35), 2, [3, 9]); });
  const bx = x0 + L * 0.1 * g; ctx.save(); ctx.translate(bx, y1); const m = ctx.createLinearGradient(0, -9, 0, 9); m.addColorStop(0, '#ffe2ae'); m.addColorStop(0.5, '#c98b3d'); m.addColorStop(1, '#6d4417'); ctx.fillStyle = m; ctx.beginPath(); ctx.moveTo(-22, -9); ctx.lineTo(4, -9); ctx.quadraticCurveTo(22, -7, 28, 0); ctx.quadraticCurveTo(22, 7, 4, 9); ctx.lineTo(-22, 9); ctx.closePath(); ctx.fill(); ctx.restore();
  streak7(x0, y2, x0 + L, y2, Math.min(0.999, g), C.d, 9, 0.35); if (g >= 1) dot(x0 + L, y2, 7, '#ffffff'); say(T('a bullet'), 640, y1, 40, C.text, 'right', { shadow: 26 }); say(T('a grain: 10 times faster'), 640, y2 - 2, fitText(T('a grain: 10 times faster'), 520, 44), C.d, 'right', { shadow: 26 });
}
/* from the point of the earlier chapters to a satellite that things happen to */
function o7point(t) {
  const u = 1.22 + 0.10 * (t - S('b4')), O = G3.orbit(1.32, 40, 214), sp = O.at(u), up = G3.unit(sp), fw = G3.unit(G3.add(O.at(u + 0.01), sp, -1)), rt = G3.cross(fw, up), z = io(t, cue('b4', 1) - 2.0, 1.9), m = (v) => G3.add(G3.add(G3.mul(fw, v[0]), up, v[1]), rt, v[2]);
  const far = [-0.6, 1.5, 4.5], end = [2.6, 1.5, 6.2], L = G3.len(end), dist = Math.exp(mixN(Math.log(4.2), Math.log(0.012), z)), dir = G3.unit(G3.lerp3(G3.unit(G3.add(far, sp, -1)), m(G3.mul(end, 1 / L)), io(z, 0, 1))), cam = G3.add(sp, dir, dist), look = G3.lerp3([0, 0.02, 0], sp, io(z, 0, 0.55));
  const P = G3.earth({ cam: cam, look: look, up: G3.unit(G3.lerp3([0, 1, 0], up, z)), fov: mixN(36, 40, z), sun: m([-0.62, 0.55, 0.42]), spin: 0.7 }), q = P(sp), ring = 1 - lin(z, 0.35, 0.4), k = lin(z, 0.35, 0.3), s = clamp(0.036 / Math.max(dist, 0.012) * 0.33, 0, 1); grp(ring, () => G3.path3(P, O.pts, C.b, 3.5, { glow: 8 }));
  let B = null; const cx = q.x + SX(-10) * z, cy = q.y - 6 * z, act = lin(t, cue('b4', 1) - 0.35, 0.6), front = s * 0.76; if (k > 0) {
    if (act > 0) grp(act, () => { rays7(0, 0, 560, 470, 0.62, 6, t, { a: 0.30, lw: 4 }); });
    B = grp7(k, () => heat7({ cam: end, fov: 40, scale: front, dx: cx - 640, dy: cy - 360, sun: [-0.62, 0.55, 0.42] }, { hot: act * 0.75, cold: act * 0.7, dir: -2.5, w: 150, x: cx, y: cy })); }
  grp(1 - lin(z, 0.45, 0.25), () => { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 26 * K; dot(q.x, q.y, 11, C.star); ctx.restore(); });
  if (act > 0 && B) { const t0 = cue('b4', 1) - 0.35;       // it flies to the right: air meets its front, grains cross, charged particles wind past
    const rn = prng(9); ctx.save(); for (let i = 0; i < 70; i++) { const y = cy + (rn() - 0.5) * 300, sp0 = 0.8 + 0.5 * rn(), e = ((rn() + t * sp0) % 1), x = W + 40 - e * (W + 40 - (cx + 92)), dy = Math.max(0, e - 0.80) * 5 * (y > cy ? 90 : -90); dot(x, y + dy, 3.2, rgba(C.a, act * 0.85 * Math.min(1, e * 4, (1 - e) * 7))); } ctx.restore();
    for (let i = 0; i < 5; i++) { const s0 = t0 + 0.2 + i * 0.62, y = 90 + ((i * 163) % 380); streak7(1330, y, 60, y + 200, lin(t, s0, 0.5), C.d, 6, 0.25); }
    ctx.save(); ctx.lineCap = 'round'; [[0, 470], [1.9, 540]].forEach(([ph, y0], j) => { let p0 = null; for (let i = 0; i <= 90; i++) { const h = i / 90, x = ((t - t0) * 330 + j * 420) % 1700 - 200 - (1 - h) * 260, y = y0 - 0.16 * x + 22 * Math.sin(x * 0.055 + ph), p1 = [x, y]; if (p0) { ctx.strokeStyle = rgba(C.e, act * h * 0.95); ctx.lineWidth = 1.5 + 3.5 * h; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(x, y); ctx.stroke(); } p0 = p1; } dot(p0[0], p0[1], 6, '#ffffff'); }); ctx.restore(); }
  return { q: q, z: z };
}
function grp7(a, fn) { let r; grp(a, () => { r = fn(); }); return r; }
function o7pointTop(t, st) {
  const a = 1 - lin(st.z, 0.02, 0.12); if (a > 0) grp(a, () => rise(t, cue('b4', 0) - 0.15, () => say(T('a point'), st.q.x, st.q.y - 54, 54, C.star, 'center', { shadow: 26 })));
  const c = cue('b4', 1) - 0.35; if (t > c) { shade(0.6 * lin(t, c, 0.5), 'top'); rise(t, c, () => head(T('What happens on the way?'), 640, 92, 104)); }
}

/* ------------------------------------------------------------------ C · the climb, and five questions */
const o7ALT = (t) => { const p = clamp((t - (cue('c1', 0) - 0.35)) / (E('c1') - cue('c1', 0) - 0.4)); return 0.6 * Math.pow(35786 / 0.6, Math.pow(io(p, 0, 1) * 0.35 + p * 0.65, 1.05)); };
function o7climb(t) {
  const h = o7ALT(t), r = 1 + h / RE, lh = Math.log10(h), z = clamp((lh - 2.2) / 2.2), T0 = track7(10, -70, 80, 1, 0.02 * (t - S('c1'))), horiz = Math.acos(1 / r), dip = mixN(-horiz * 0.86 + 0.02, -Math.PI / 2, io(z, 0.05, 0.95)), F1 = G3.add(G3.mul(T0.F, Math.cos(dip)), T0.U, Math.sin(dip)), cam = G3.mul(T0.U, r), Up = G3.add(G3.mul(T0.U, Math.cos(dip)), T0.F, -Math.sin(dip));
  G3.earth({ cam: cam, look: G3.add(cam, F1), up: Up, fov: 44, sun: T0.m([0.35, 0.62, -0.55]), spin: 0.55, sky: 'still', skyKey: 6, dx: SX(370) * io(z, 0.02, 0.42), hs: clamp((r - 1) / 4.6, 0.0004, 0.012) });
  const a = Math.pow(K7.rho(Math.min(h, 100)) / K7.rho(0), 0.55), y = 360 + 26; if (a > 0.004) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, rgba(mix('#0a2a78', '#2f7fdc', a), Math.min(1, a * 2.6))); g.addColorStop(0.55, rgba(mix('#2f78d8', '#a9d6ff', a), Math.min(1, a * 2.0))); g.addColorStop(0.62, rgba('#dcefff', a)); g.addColorStop(1, rgba('#7fa9d6', a * 0.9)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  const gr = 1 - lin(lh, 0.0, 0.62); if (gr > 0) { const dy = Math.pow(1 - gr, 1.6) * 520; ctx.save(); ctx.translate(0, dy); ctx.globalAlpha *= clamp(gr * 3); [[430, 60, '#5d7fa6', 1.1], [480, 46, '#37557c', 2.3], [540, 30, '#142c4a', 4.1]].forEach(([y0, am, col, k]) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-10, H + 20); for (let x = -10; x <= W + 10; x += 10) ctx.lineTo(x, y0 - am * (0.5 * Math.sin(x * 0.006 * k + k) + 0.3 * Math.sin(x * 0.013 * k + 2 * k) + 0.12 * Math.sin(x * 0.041 * k))); ctx.lineTo(W + 10, H + 20); ctx.closePath(); ctx.fill(); }); ctx.restore(); }
  
}
function o7climbTop(t) {
  shade(0.72 * lin(Math.log10(o7ALT(t)), 2.3, 0.7), 'start'); const h = o7ALT(t), v = h < 10 ? h.toFixed(1) : Math.round(h >= 1000 ? h / 10 : h) * (h >= 1000 ? 10 : 1), s = h < 10 ? v : v.toLocaleString('en-US'), x = X(585); say(T('altitude'), x, 222, 34, C.text, 'center', { shadow: 26 });
  count7(s, s.replace(/\d/g, '0'), x, 312, 118, C.star); say(T('km'), x, 398, 40, C.text, 'center', { shadow: 26 });
  const rx = X(116), y0 = 560, dy = 112, c5 = cue('c1', 1) - 0.25, ce = cue('c1', 2) - 0.35, mk = clamp((Math.log10(h) + 0.22) / 4.78); line(rx, y0 + 20, rx, y0 - dy * 4 - 30, 'rgba(243,240,231,.45)', 5); line(rx, y0 + 20, rx, y0 + 20 - (dy * 4 + 50) * mk, C.star, 7); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; tri([rx + SX(-32), y0 + 20 - (dy * 4 + 50) * mk - 13], [rx + SX(-10), y0 + 20 - (dy * 4 + 50) * mk], [rx + SX(-32), y0 + 20 - (dy * 4 + 50) * mk + 13], C.star); ctx.restore();
  for (let i = 0; i < 5; i++) { const p = u01(t, c5 + i * 0.22, 0.45), y = y0 - i * dy; if (p > 0) { ctx.save(); ctx.translate(rx, y); ctx.scale(0.5 + 0.5 * p, 0.5 + 0.5 * p); ctx.translate(-rx, -y); ctx.globalAlpha *= p; haz7(i, rx + SX(76), y, 44, { t: t }); ctx.restore(); badge(i + 1, rx, y, 20); } const e = u01(t, ce + i * 0.09, 0.4); if (e > 0) grp(e, () => o7shield(rx + SX(168), y, 34 * (0.6 + 0.4 * e))); }
  rise(t, c5 + 0.2, () => grp(1 - lin(t, ce - 0.25, 0.25), () => say(T('five topics'), X(342), y0 - 4 * dy, 44, C.text, AL('left'), { shadow: 26 }))); rise(t, ce + 0.1, () => say(T('what engineers do'), X(342), y0 - 4 * dy, 44, C.c, AL('left'), { shadow: 26 }));
}
function o7shield(x, y, r) { ctx.save(); ctx.translate(x, y); ctx.scale(r / 34, r / 34); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 12 * K; const g = ctx.createLinearGradient(0, -34, 0, 38); g.addColorStop(0, '#9af0d2'); g.addColorStop(1, '#2a8f6d'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -34); ctx.quadraticCurveTo(16, -24, 30, -24); ctx.quadraticCurveTo(31, 16, 0, 36); ctx.quadraticCurveTo(-31, 16, -30, -24); ctx.quadraticCurveTo(-16, -24, 0, -34); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; ctx.restore(); checkMark(x, y, 1.3 * r / 34, '#06281d'); }
function o7head(t, k, s) {
  shade(0.6, 'top'); for (let i = 0; i < 5; i++) { const x = X(92 + i * 58); grp(i <= k ? 1 : 0.75, () => badge(i + 1, x, 74, i === k ? 25 : 18, i === k ? C.star : C.ink2, i === k)); }
  slide(t, S('c' + (k + 2)) + 0.02, () => head(T(s), X(388), 80, fit(T(s), 820, 82), C.text, AL('left')));
}
function o7t1(t) {           // the edge of the Earth from the side: the air fades and never ends
  const u = t - S('c2'), T0 = track7(14, 10, 70, 1, 0.004 * u), V0 = G3.mul(T0.U, 1.026), c = { cam: G3.add(V0, T0.R, -0.52), look: V0, up: T0.U, fov: 10.5, sun: T0.m([-0.45, 0.42, -0.75]), spin: 1.9, sky: 'still', skyKey: 5, hs: 0.0052 }, P = G3.earth(c); air7(P, T0, { wide: 0.12, depth: 0.012, n: 1700, top: 460, pw: 0.17, size: 2.7, a: 0.85, t: t }); return { P: P, T: T0 };
}
function o7t1Top(t, st) {
  o7head(t, 0, 'Where does space begin?'); const u = t - S('c2') - 0.5, h = 100 + 95 * Math.sin(Math.max(0, u) * 1.75) * lin(u, 0, 1) + 60 * lin(u, 0, 1.5), y = st.P(G3.mul(st.T.U, 1 + h / RE)).y, a = lin(u, 0, 0.4); if (a > 0) grp(a, () => { glowLine(60, y, 1220, y, C.star, 4, 1, [18, 14]); qm(X(1130), y - 62, 104, C.star); }); rise(t, S('c2') + 0.9, () => note7('not to scale', X(74), 146, AL('left')));
}
function o7t2(t) {
  const u = t - S('c3'), y = 356; skyBack(t, { key: 7 }); sunGlow(8, 300, 44, 1); rays7(0, 214, 452, 250, 0.02, 4, t, { a: 0.7, lw: 7 });
  heat7({ cam: [-2.2, 1.5, 6.6], fov: 34, wings: false, q: G3.att(96, 0, 180), sun: [-1, 0.16, 0.22], shine: 0.08, scale: 1.72, dy: 4, dx: 0 }, { hot: 1, cold: 1, w: 185, x: 640, y: y }); waves7(1000, y - 10, 0, 4, 190 + 24 * Math.sin(u * 2), t, C.ice, { gap: 60, w: 6, p: lin(t, S('c3') + 0.5, 0.6) });
}
function o7t2Top(t) { o7head(t, 1, 'Why hot here and cold there?'); rise(t, S('c3') + 0.5, () => say(T('sunlight in'), 214, 540, 40, C.star)); rise(t, S('c3') + 1.0, () => say(T('heat out'), 1100, 540, 40, C.ice)); }
function o7t3(t) {
  const u = t - S('c4'), P = G3.earth({ cam: [0.3, 1.0 + 0.03 * u, 4.35 - 0.05 * u], look: [0, 0, 0], fov: 36, spin: 1.6 + 0.03 * u, sun: [-0.75, 0.45, 0.6], dx: SX(190), dy: 66 }); debris7(P, t, { n: 1900, size: 2.3, rate: 0.13, max: 2400 });
  metal7([{ x: 250 - 26 * u, y: 330 + 10 * u, r: 132, kind: 'sheet', seed: 3, rate: 0.5 }, { x: 560 - 16 * u, y: 512 + 5 * u, r: 56, kind: 'bolt', seed: 2, rate: 0.9 }, { x: 1190 + 12 * u, y: 236 + 7 * u, r: 74, kind: 'cell', seed: 4, rate: 0.6 }, { x: 420 - 8 * u, y: 186, r: 30, kind: 'sheet', seed: 6, rate: 1.2 }, { x: 1090 + 8 * u, y: 540, r: 36, kind: 'block', seed: 4, rate: 1 }].map((q) => Object.assign(q, { x: HE ? W - q.x : q.x })), t);
  const f = lin(t, at('c4', 0.62), 0.45); streak7(1330, 250, -60, 470, f, C.d, 10, 0.3);
}
function o7t3Top(t) { o7head(t, 2, 'What else is moving up there?'); rise(t, at('c4', 0.56), () => pill7('how dangerous?', X(1010), 556, C.d, { size: 44 })); }
function o7t4(t) {
  const u = t - S('c5'), b = io(t, at('c5', 0.50), 1.0), D = 74, c = { cam: [0, 9, D], look: [0, 0, 0], fov: 40, sun: [-1, 0, 0], spin: 1.2 + 0.03 * u, dx: 280, dy: 34 }, P = G3.earth(c); let F0; if (b > 0) F0 = grp7(b, () => bubble7(c, P, { r0: 10, spin: c.spin, w: 2.4, lines: b })); F0 = F0 || sunFrame7(c.sun, axis7(c.spin));
  wind7(P, F0, t, { r0: 10 * Math.max(0.12, b), n: 340, from: 56, to: -26, b: 26, speed: 13, len: 2.2, w: 3 }); star7(76, 392, 236, t, { fl: 0.35 + 0.3 * Math.sin(t * 2.2), fa: 0.35, fd: 0.7 }); const q = P([0, 0, 0]); grp(1 - b, () => circle(q.x, q.y, 34, C.a, 3)); return { q: q, b: b };
}
function o7t4Top(t, st) { o7head(t, 3, 'Who sends the particles?'); rise(t, at('c5', 0.52), () => pill7('what stands in the way?', 880, 560, C.e, { size: 40 })); rise(t, S('c5') + 0.6, () => note7('not to scale', 380, 588)); }
const o7RING = (r) => Array.from({ length: 145 }, (_, k) => [r * Math.cos(k / 72 * Math.PI), 0, r * Math.sin(k / 72 * Math.PI)]);
function o7t5(t) {
  const u = t - S('c6'), sp = 1.1 + 0.03 * u, c = { cam: [0.4, 4.9, 18], look: [0, 0, 0], fov: 38, sun: [-0.9, 0.35, 0.5], spin: sp, dx: SX(-170), dy: 42 }, P = G3.earth(c); belts7(c, { spin: sp, cut: 78 + 6 * Math.sin(u * 0.5) }); const g = o7RING(6.62), w = 0.16 * u; G3.path3(P, g, C.b, 3, { back: 0.2 }); const pr = G3.eci(4.17 * Math.cos(2.2 + 0.9 * w), 4.17 * Math.sin(2.2 + 0.9 * w) * 0.57, 4.17 * Math.sin(2.2 + 0.9 * w) * 0.82), q = P(pr); G3.path3(P, G3.orbit(4.17, 55, 0).pts, C.star, 3, { back: 0.2, glow: 5 }); const s = G3.orbit(4.17, 55, 0).at(0.35 + 0.35 * u), e = P(s); if (!e.hid) { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; dot(e.x, e.y, 9, C.star); ctx.restore(); } return { e: e };
}
function o7t5Top(t) {
  o7head(t, 4, 'Where is radiation dangerous?'); const c = at('c6', 0.50), w = 356, x0 = RX(860, w), y0 = 214; rise(t, c, () => {
    glass(x0, y0, w, 318, { a: 0.88, edge: 'rgba(196,172,242,.7)' }); const rn = prng(77), f = t - c - 0.9, hx0 = x0 + 48, cs = 65; for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const b = rn() < 0.5 ? 0 : 1, hit = i === 3 && j === 1, on = hit && f > 0, v = hit ? (f > 0 ? 1 : 0) : b, x = hx0 + i * cs, y = y0 + 60 + j * 66; rrect(x - 27, y - 28, 54, 56, 10); ctx.fillStyle = on ? rgba(C.d, 0.30 + 0.25 * Math.exp(-f * 2)) : 'rgba(119,201,243,.10)'; ctx.fill(); if (on) { ctx.strokeStyle = C.d; ctx.lineWidth = 3; ctx.stroke(); } say(String(v), x, y + 2, 42, on ? C.d : C.ink2, 'center', { shadow: 0 }); }
    const tx = hx0 + 3 * cs, ty = y0 + 126; streak7(tx + 210, ty - 260, tx - 90, ty + 112, lin(t, c + 0.66, 0.42), '#ffd0f0', 6, 0.5); if (f > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const e = Math.exp(-f * 3.5), g = ctx.createRadialGradient(tx, ty, 0, tx, ty, 90); g.addColorStop(0, rgba('#ffffff', 0.9 * e)); g.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = g; ctx.fillRect(tx - 90, ty - 90, 180, 180); ctx.restore(); }
    say(T(f > 0 ? 'one bit flips' : "the satellite's memory"), x0 + w / 2, y0 + 270, fitText(T(f > 0 ? 'one bit flips' : "the satellite's memory"), w - 40, 34), f > 0 ? C.d : C.text, 'center', { shadow: 0 }); });
}

/* ------------------------------------------------------------------ D · what you will be able to do */
const o7bar = (s, over) => { if (!over) shade(0.45, 'top'); say(T(s), 640, 56, 30, C.star, 'center', { ls: '0.12em' }); };
function o7plate(x, y, col, hot, t) {      // a plate that faces the Sun, seen at an angle; hot 0..1 lights it from inside
  const w = 74, h = 250, k = 46; ctx.save(); ctx.shadowColor = hot > 0.4 ? 'rgba(255,110,40,' + 0.8 * hot + ')' : 'rgba(110,190,255,.55)'; ctx.shadowBlur = 50 * K; const g = ctx.createLinearGradient(x - w, y - h / 2, x + w, y + h / 2); g.addColorStop(0, mix(col, '#ffffff', 0.30)); g.addColorStop(0.5, col); g.addColorStop(1, mix(col, '#000000', 0.35)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w, y - h / 2 + k); ctx.lineTo(x + w * 0.5, y - h / 2 - k * 0.2); ctx.lineTo(x + w * 0.5, y + h / 2 - k); ctx.lineTo(x - w, y + h / 2); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = mix(col, '#0a1020', 0.55); ctx.beginPath(); ctx.moveTo(x + w * 0.5, y - h / 2 - k * 0.2); ctx.lineTo(x + w * 0.5 + 16, y - h / 2 + 2); ctx.lineTo(x + w * 0.5 + 16, y + h / 2 - k + 10); ctx.lineTo(x + w * 0.5, y + h / 2 - k); ctx.closePath(); ctx.fill();
}
function o7plates(t) { skyBack(t, { key: 6 }); }
function o7platesTop(t) {
  const c = cue('d1', 0), t0 = S('d1') + 0.1, bB = K7.t2.balance(K7.t2.COAT.black, 0).T, bW = K7.t2.balance(K7.t2.COAT.white, 0).T, p = io(t, c - 0.7, 1.5); sunGlow(28, 284, 40, 1); say(T('the same Sun'), 40, 440, 34, C.star, 'left');
  [[430, '#23262e', 1, bB, C.b, 'black paint'], [900, '#f1f4fa', 0, bW, C.ice, 'white paint']].forEach(([x, col, hot, T1, cc, nm], i) => rise(t, t0 + i * 0.2, () => { rays7(i ? x - 250 : 120, 166, i ? 168 : 236, 230, 0.0, 4, t, { a: 0.75, lw: 6 }); o7plate(x, 284, col, hot * p, t); thermo7(x + 116, 396, 236, mixN(0.30, clamp((T1 - 173) / 290), p), cc); const v = K7.degC(mixN(293, T1, p)); say(v, x + 30, 482, 74, cc, 'center', { shadow: 24 }); say(T(nm), x + 30, 550, 40, C.text); }));
}
function o7beam(t) { skyBack(t, { key: 2 }); }
function o7beamTop(t) {
  const c = cue('d1', 1) - 0.35, px = 640, py = 300, p = u01(t, c + 0.5, 1.5), tilt = -0.20 * (1 - p) + 0.03 * Math.sin((t - c) * 5) * Math.exp(-(t - c - 0.4) * 1.3) * (t > c + 0.5 ? 1 : 0), s = HE ? -1 : 1, L = 380, ex = (k) => [px + k * L * Math.cos(tilt), py + k * L * Math.sin(tilt * s) * 1], a = ex(-1), b = ex(1), bl = HE ? b : a, cr = HE ? a : b;
  rise(t, c, () => { const g = ctx.createLinearGradient(0, py - 10, 0, py + 14); g.addColorStop(0, '#e6ecf7'); g.addColorStop(1, '#5a6784'); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 20 * K; tri([px, py + 4], [px - 66, py + 220], [px + 66, py + 220], '#33415f', '#8fa2c6', 2.5); ctx.strokeStyle = g; ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore(); dot(px, py, 14, '#f4c767');
    ctx.save(); ctx.shadowColor = 'rgba(248,157,168,.9)'; ctx.shadowBlur = 26 * K; const m = ctx.createRadialGradient(bl[0] - 5, bl[1] - 27, 2, bl[0], bl[1] - 21, 15); m.addColorStop(0, '#ffffff'); m.addColorStop(0.5, '#b9c3d6'); m.addColorStop(1, '#4f5b74'); dot(bl[0], bl[1] - 22, 14, m); ctx.restore(); const w = ((t * 1.4) % 1); for (let i = 0; i < 3; i++) line(bl[0] - s * (30 + 14 * i), bl[1] - 34 + i * 12, bl[0] - s * (30 + 14 * i + 60 + 24 * w), bl[1] - 34 + i * 12, rgba(C.d, 0.85 - 0.2 * i), 5); ctx.save(); ctx.translate(cr[0], cr[1] - 8); ctx.scale(-s, 1); carIcon(0, 0, 2.05, C.a); ctx.restore(); });
  rise(t, c + 0.15, () => { say(T('a 1 cm ball'), bl[0], 420, 38, C.text); say(T('10 km/s'), bl[0], 476, fitText(T('10 km/s'), 330, 56), C.d); }); rise(t, c + 0.75, () => { say(T('a car'), cr[0], 420, 38, C.text); say(T('36 km/h'), cr[0], 476, 56, C.a); }); rise(t, c + 1.15, () => say(T('the same energy'), 640, 568, 46, C.star));
}
/* a storm presses the bubble from 10 to 5.7 Earth radii: the ring of the geostationary satellites (6.6) comes out of it on the day side */
function o7storm(t) {
  const c = cue('d2', 0) - 0.2, u = t - S('d2'), k = lin(t, c, 2.0), hit = io(t, c + 1.05, 1.0), r1 = 10 - 4.3 * hit, cm = { cam: [0, 24, 46], look: [0, 0, 0], fov: 40, sun: [-1, 0, 0], spin: 1.2 + 0.05 * u, dx: 190, dy: 24 }, P = G3.earth(cm), F0 = bubble7(cm, P, { r0: r1, spin: cm.spin, w: 2.2, lines: 0.75, side: false });
  star7(-70, 380, 232, t, { fl: Math.max(0, lin(t, c, 0.2) - 0.8 * lin(t, c + 0.2, 1.2)), fa: 0.12, fd: 0.86, cm: t > c ? 1 + 3.4 * eo3(k) : 0, cd: 0.0, cw: 0.62 }); wind7(P, F0, t, { r0: r1, n: 260, from: 34, to: -24, b: 22, speed: 15 + 10 * lin(t, c + 0.8, 0.4), len: 2.0 });
  G3.path3(P, o7RING(6.62), C.star, 3, { back: 0.25 }); const s = P([-6.62 * Math.cos(0.10 * u - 0.12), 0, 6.62 * Math.sin(0.10 * u - 0.12) + 0.0]), out = hit > 0.75; ctx.save(); ctx.shadowColor = out ? C.d : C.star; ctx.shadowBlur = 22 * K; dot(s.x, s.y, 20, 'rgba(6,11,26,.88)'); circle(s.x, s.y, 20, out ? C.d : C.star, 3.5); ctx.restore(); o7tiny(s.x, s.y, 0.8, out ? C.d : C.star, 0.3); return { s: s, hit: hit };
}
function o7stormTop(t, st) { const c = cue('d2', 0); rise(t, c - 0.05, () => say(T('a storm on the Sun'), 300, 146, 42, C.b, 'center', { shadow: 30 })); rise(t, c + 1.75, () => { glowLine(st.s.x, st.s.y + 26, st.s.x, 508, C.d, 3); pill7('this satellite is outside', st.s.x, 542, C.d, { size: 38 }); }); rise(t, S('d2') + 0.4, () => note7('not to scale', 250, 592)); }
function o7orbits(t, dx) {
  const u = t - S('d2'), c = { cam: [0, 9.5, 21], look: [0, 0, 0], fov: 34, sun: [-0.8, 0.5, 0.6], spin: 1.4 + 0.05 * u, dx: dx || 0, dy: -36 }, P = G3.earth(c), L = [[1.13, 51.6, 1.9, 2.4], [4.17, 55, 0.5, 0.42], [6.62, 0, 0.3, 0.21]].map(([r, inc, ph, w]) => { const O = r > 6 ? { pts: o7RING(r), at: (a) => [r * Math.cos(a), 0, -r * Math.sin(a)] } : G3.orbit(r, inc, 0); return { O: O, q: P(O.at(ph + w * u)), r: r }; }); return { P: P, L: L };
}
function o7fam(t) {
  const c = cue('d2', 1) - 0.4, st = o7orbits(t, 0), cl = [C.a, C.star, C.b]; belts7({ cam: [0, 9.5, 21], look: [0, 0, 0], fov: 34, dy: -36 }, { spin: 1.4 + 0.05 * (t - S('d2')), cut: 100, inner: 0.55, outer: 0.42, face: 0.55 }); st.L.forEach((l, i) => { const p = io(t, c + i * 0.18, 0.7); G3.path3(st.P, l.O.pts, cl[i], 4, { back: 0.28, glow: 7, p: p }); if (p > 0.9 && !l.q.hid) { ctx.save(); ctx.shadowColor = cl[i]; ctx.shadowBlur = 18 * K; dot(l.q.x, l.q.y, 9, '#ffffff'); ctx.restore(); } }); return st;
}
function o7famTop(t) {
  const c = cue('d2', 1) - 0.35; [['LEO', C.a, [0, 2]], ['MEO', C.star, [4]], ['GEO', C.b, [4, 3]]].forEach(([n, col, hz], i) => rise(t, c + i * 0.2, () => { const x = X(226 + i * 414), w = 360; glass(x - w / 2, 500, w, 92, { a: 0.86, edge: hx(col, 'cc') }); say(n, x + SX(-w / 2 + 84), 547, 48, col, 'center', { shadow: 0 }); hz.forEach((k, j) => haz7(k, x + SX(-w / 2 + 216 + j * 84), 546, 35, { t: t })); }));
}
function o7know(t) { skyBack(t, { key: 7 }); }
function o7knowTop(t) {
  o7bar('BUILT ON WHAT YOU KNOW'); const w = 540, h = 462, y = 116, u = t - S('d3'); [['speed and period', 'Chapter 1'], ['orbit families', 'Chapter 4']].forEach((_, i) => ghostCard(t, cue('d3', i) - 0.3, X(334 + i * 612) - w / 2, y, w, h));
  [['speed and period', 'Chapter 1'], ['orbit families', 'Chapter 4']].forEach(([s, ch], i) => rise(t, cue('d3', i) - 0.3, () => { const x = X(334 + i * 612), cy = y + 172; clipCard(x - w / 2, y, w, h, () => {
    if (i === 0) { const P = globeStill('o7k0', x, cy, 104, { cam: [0.5, 1.2, 3.2], sun: [-0.7, 0.5, 0.7], spin: 1.2 }), O = G3.orbit(1.42, 24, 60), a = 0.9 * u; G3.path3(P, O.pts, C.b, 5, { back: 0.3, glow: 6 }); const q = P(O.at(a)), e = P(G3.add(O.at(a), G3.add(O.at(a + 0.1), O.at(a), -1), 6)); if (!q.hid) { glowArrow(q.x, q.y, e.x, e.y, C.star, 7); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; dot(q.x, q.y, 12, C.star); ctx.restore(); } }
    else { const P = globeStill('o7k1', x, cy - 8, 16.5, { cam: [0, 3.4, 7.4], fov: 26, sun: [-0.7, 0.5, 0.7], spin: 1.6 }); [[1.2, 40, C.a, 1.6], [4.17, 55, C.star, 0.5], [6.62, 0, C.b, 0.25]].forEach(([r, inc, col, sp], k) => { const O = G3.orbit(r, inc, 0); G3.path3(P, O.pts, col, 4.5, { back: 0.35, glow: 5 }); const q = P(O.at(sp * u + k)); if (!q.hid) dot(q.x, q.y, 8, '#ffffff'); }); [['LEO', C.a], ['MEO', C.star], ['GEO', C.b]].forEach(([n, col], k) => say(n, x - 150 + k * 150, y + 40, 34, col)); }
  }); line(x - w / 2 + 30, y + 344, x + w / 2 - 30, y + 344, 'rgba(190,215,255,.25)', 1.5); say(T(s), x, y + 384, fitText(T(s), w - 60, 42), C.text, 'center', { shadow: 0 }); say(T(ch), x, y + 430, 28, C.star, 'center', { shadow: 0 }); }, 50));
}
function o7page(t) { skyBack(t, { key: 8 }); }
function o7pageTop(t) {
  const c = cue('d4', 0) - 0.2, open = Math.sin(Math.PI * lin(t, c + 0.35, 2.3)) * 1, px = RX(330, 470), py = 60, w = 470, h = 530, dw = 250, dx = 40 + 118 * open, out = HE ? px - dx : px + w + dx - dw;      // a page of the chapter; behind it a drawer with the formulas slides out and back
  rise(t, S('d4') - 0.1, () => {
    grp(lin(t, c, 0.3), () => { const x = HE ? px - dx - 40 : px + w - dw + dx + 40; glass(x, py + 110, dw, 330, { a: 0.94, edge: 'rgba(139,150,168,.8)' }); ctx.save(); ctx.beginPath(); HE ? ctx.rect(0, 0, px, H) : ctx.rect(px + w, 0, W, H); ctx.clip(); const mx = x + dw / 2 + SX(30); [['E = ½ m v²'], ['P = ε σ A T⁴'], ['r = m v / q B']].forEach(([f], i) => text(f, mx, py + 190 + i * 84, C.ink2, F_SYM, 'center')); ctx.restore(); });
    ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 40 * K; rrect(px, py, w, h, 22); ctx.fillStyle = '#111b34'; ctx.fill(); ctx.restore(); ctx.save(); rrect(px, py, w, h, 22); ctx.clip(); const s = still('o7pg', { cam: [0.2, 1.5, 3.1], look: [0, 1.0, 0], fov: 38, sun: [-0.6, 0.7, 0.5], spin: 1.2 }); ctx.drawImage(s.cv, 0, 150 * s.cv.height / 720, s.cv.width, 570 * s.cv.height / 720, px - 10, py, 490, 218); ctx.restore(); ctx.save(); rrect(px, py, w, h, 22); ctx.strokeStyle = 'rgba(190,215,255,.45)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    say(T('The space environment'), px + w / 2, py + 52, fitText(T('The space environment'), 420, 38), C.text); const rd = lin(t, c + 0.6, 3.0); for (let i = 0; i < 9; i++) { const y = py + 254 + i * 28, L = [390, 372, 396, 240, 0, 384, 396, 366, 300][i]; if (!L) continue; const x0 = HE ? px + w - 36 : px + 36, sg = HE ? -1 : 1; line(x0, y, x0 + sg * L, y, 'rgba(182,190,204,.35)', 9); const r = clamp(rd * 9 - i); if (r > 0) line(x0, y, x0 + sg * L * r, y, rgba(C.c, 0.85), 9); } });
  rise(t, c + 0.35, () => { const x = X(1136); say(T('formulas'), x, 306, 44, C.ink2); say(T('only if you want'), x, 358, 30, C.ink2, 'center', { w: 600 }); });
  rise(t, c + 1.6, () => { const x = X(176); ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 24 * K; circle(x, 268, 52, C.c, 7); ctx.restore(); checkMark(x, 268, 3.1, C.c); fitLines(T('the whole chapter'), F.SN(40), 230).forEach((l, i) => say(l, x, 372 + i * 50, fitText(l, 240, 40), C.c)); });
}
function o7end(t) {          // from the ground, at night fall: a person looks up, and the sky has no line
  const u = t - S('d5'), c = cue('d5', 0) - 0.25; const s = still('o7sky', { cam: [0, 0, 5], look: [2.2, 3.4, -1], earth: false, fov: 60, stars: 1.1 }); ctx.drawImage(s.cv, 0, 0, W, H);
  const g = ctx.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, 'rgba(3,7,24,.15)'); g.addColorStop(0.42, 'rgba(12,34,92,.62)'); g.addColorStop(0.68, 'rgba(44,96,172,.92)'); g.addColorStop(0.84, 'rgba(150,170,196,1)'); g.addColorStop(0.93, 'rgba(255,190,120,1)'); g.addColorStop(1, 'rgba(255,140,70,1)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  [[566, 26, '#3a3350', 1.3], [600, 18, '#1a1a30', 2.4], [640, 10, '#070a16', 3.7]].forEach(([y0, am, col, k]) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-10, H + 20); for (let x = -10; x <= W + 10; x += 8) ctx.lineTo(x, y0 - am * (0.6 * Math.sin(x * 0.005 * k + k) + 0.3 * Math.sin(x * 0.012 * k + 2 * k) + 0.1 * Math.sin(x * 0.05 * k))); ctx.lineTo(W + 10, H + 20); ctx.closePath(); ctx.fill(); });
  const px = X(206), h = mixN(470, 250, 0.5 + 0.5 * Math.sin(u * 0.9 - 1.2)); if (u > 0.2) grp(lin(t, S('d5') + 0.2, 0.5) * 0.9, () => glowLine(40, h, 1240, h, C.star, 4, 1, [20, 16]));
  ctx.save(); ctx.translate(px, 606); ctx.scale(HE ? -1.55 : 1.55, 1.55); ctx.fillStyle = ctx.strokeStyle = '#04060d'; ctx.lineCap = ctx.lineJoin = 'round';       // a person from behind, one arm raised to the sky
  ctx.beginPath(); ctx.moveTo(-10, 12); ctx.quadraticCurveTo(-9, -14, -10, -32); ctx.quadraticCurveTo(-13, -48, -14, -60); ctx.quadraticCurveTo(-13, -68, -4, -70); ctx.lineTo(4, -70); ctx.quadraticCurveTo(13, -68, 13, -60); ctx.quadraticCurveTo(12, -46, 10, -32); ctx.quadraticCurveTo(10, -12, 11, 12); ctx.lineTo(3, 12); ctx.quadraticCurveTo(2, -10, 0, -24); ctx.quadraticCurveTo(-2, -10, -3, 12); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 6.4; ctx.beginPath(); ctx.moveTo(-11, -63); ctx.quadraticCurveTo(-17, -48, -14, -33); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(10, -64); ctx.quadraticCurveTo(19, -70, 25, -83); ctx.stroke(); ctx.lineWidth = 4.4; ctx.beginPath(); ctx.moveTo(25, -83); ctx.lineTo(33, -99); ctx.stroke(); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1, -70); ctx.lineTo(0, -76); ctx.stroke(); ctx.beginPath(); ctx.ellipse(-1, -82, 7.6, 9, -0.35, 0, 7); ctx.fill(); ctx.restore();
}
function o7endTop(t) { const c = cue('d5', 0) - 0.25; rise(t, c - 0.2, () => say(T('Topic 1'), 640, 96, 34, C.star, 'center', { ls: '0.1em' })); rise(t, c, () => head(T('Where does space begin?'), 640, 186, 124)); }

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); FX7.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), T1 = S('T1') + 0.1, T2 = S('T2') + 0.25, T3 = S('T3') + 0.25;
    scene(t, 0, S('a1') - 0.05, o7win, o7winTop, { first: 1 });
    scene(t, S('a1') - 0.05, S('a2') - 0.1, o7empty, o7emptyTop);
    scene(t, S('a2') - 0.1, S('a3') - 0.1, keep(o7station), use(o7stationTop));
    scene(t, S('a3') - 0.1, S('a4') - 0.05, o7hot, o7hotTop);
    scene(t, S('a4') - 0.05, S('a5') - 0.1, o7feb, o7febTop);
    scene(t, S('a5') - 0.1, T1, keep(o7saa), use(o7saaTop));
    scene(t, T1, S('b4') - 0.05, o7fill, o7fillTop);
    scene(t, S('b4') - 0.05, T2, keep(o7point), use(o7pointTop));
    scene(t, T2, S('c2') - 0.05, o7climb, o7climbTop);
    scene(t, S('c2') - 0.05, S('c3') - 0.05, keep(o7t1), use(o7t1Top), { d: 0.5 });
    scene(t, S('c3') - 0.05, S('c4') - 0.05, o7t2, o7t2Top, { d: 0.5 });
    scene(t, S('c4') - 0.05, S('c5') - 0.05, o7t3, o7t3Top, { d: 0.5 });
    scene(t, S('c5') - 0.05, S('c6') - 0.05, keep(o7t4), use(o7t4Top), { d: 0.5 });
    scene(t, S('c6') - 0.05, T3, o7t5, o7t5Top, { d: 0.5 });
    const f = cue('d1', 1) - 0.5, o = cue('d2', 1) - 0.55; scene(t, T3, f, o7plates, o7platesTop);
    scene(t, f, S('d2') - 0.05, o7beam, o7beamTop, { d: 0.45 });
    scene(t, S('d2') - 0.05, o, keep(o7storm), use(o7stormTop));
    scene(t, o, S('d3') - 0.05, o7fam, o7famTop, { d: 0.5 });
    scene(t, S('d3') - 0.05, S('d4') - 0.05, o7know, o7knowTop);
    scene(t, S('d4') - 0.05, S('d5') - 0.05, o7page, o7pageTop);
    scene(t, S('d5') - 0.05, DUR + 5, o7end, o7endTop);
    const keepTitle = (t0, t1, fn) => { if (t > t0 && t < t1) grp(Math.min(lin(t, t0, 0.3), 1 - lin(t, t1 - 0.25, 0.25)), fn); };      // a title that stays while the pictures under it change
    keepTitle(T3 + 0.2, S('d3') - 0.05, () => o7bar('BY THE END OF THE CHAPTER', 1));
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
