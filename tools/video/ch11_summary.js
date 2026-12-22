/* Chapter 11 summary video ("the same equation, in both directions"): the scenes, on hq.js, space3d.js and ch11_kit.js.
   Storyboard: courses/apollo/chapters/11-gnss-and-geolocation/videos/plan.md (ch11_summary), drawn in the look of hq.js.
   The thread: two signs, WHERE (a pin) and WHEN (a clock). In navigation they stand at the satellites and come down with a blue signal; when the problem turns round,
   the same picture runs the other way: the signs at the transmitter are question marks and a gold signal goes up. The boat of the opening carries both, a receiver and a beacon.
   A rail of the five topics (a11srail) grows out of row a3 and stays in the corner until row d4. Words, cards and tokens follow reading order (X, SX, AL);
   globes, maps, clocks, graphs, the sky and the sea are never mirrored. Every ring, curve and number is computed (K11). Names here start with a11s. */
'use strict';
Object.assign(DICT, {
  'Chapter 11 · Summary': 'פרק 11 · סיכום', 'The same equation, both ways': 'אותה משוואה, בשני כיוונים', 'Where am I?': 'איפה אני?', 'Where is it?': 'איפה הוא?',
  'time': 'זמן', 'distance': 'מרחק', 'speed of light': 'מהירות האור', '300 m': '300 מ׳', 'aerial photograph, light slowed down': 'צילום אוויר, האור מואט', 'aerial photograph': 'צילום אוויר',
  'Who knows what?': 'מי יודע מה?', 'where': 'איפה', 'when': 'מתי', 'Five topics, one chain': 'חמישה נושאים, שרשרת אחת',
  'navigation': 'ניווט', 'locating': 'איכון', 'only listens': 'רק מקשיב', 'a sphere': 'כדור', 'of places': 'של מקומות',
  'measured distance': 'מרחק נמדד', 'not 3': 'לא 3',   'atomic clock': 'שעון אטומי', 'in orbit': 'במסלול', 'on the ground': 'על הקרקע', 'ahead': 'מקדים', '38 µs a day': '38 מיקרו-שניות ביום', 'corrected': 'מתוקן', 'effect exaggerated': 'האפקט מוגזם', 'the receiver is a clock': 'המקלט הוא שעון', 'about 100 ns': 'כ-100 ננו-שניות',
  'reflections': 'החזרים', 'noise': 'רעש', 'range error': 'שגיאת טווח', 'position error': 'שגיאת מיקום', 'spread out': 'מפוזרים', 'bunched together': 'מקובצים',
  'reference station': 'תחנת ייחוס', 'shared': 'משותף', 'the shared part: gone': 'המשותף מתבטל', 'a whole continent': 'יבשת שלמה', 'the carrier wave': 'הגל הנושא', '3 m': '3 מ׳', 'within': 'עד', '1 to 2 cm': '1 עד 2 ס״מ',
    'transmitter: unknown': 'המשדר לא ידוע', 'arrival times': 'זמני הגעה', 'differences': 'הפרשים', 'time difference': 'הפרש זמנים', 'a hyperbola': 'היפרבולה', 'frequency difference': 'הפרש תדרים', 'moving receivers': 'מקלטים נעים',
  'repeater': 'ממסר', 'the same satellite': 'אותו לוויין', 'ground station': 'תחנת קרקע', 'the same equation': 'אותה משוואה',
  'GNSS receiver': 'מקלט GNSS', 'distress beacon': 'משואת מצוקה', '406 MHz': '406 מגה-הרץ', '300 km': '300 ק״מ', 'transmits nothing': 'לא משדר כלום', 'a few meters': 'מטרים בודדים', 'at least 4 satellites': 'לפחות 4 לוויינים',
  'no known moment': 'אין רגע ידוע', '3 satellites or more': '3 לוויינים או יותר', 'time': 'זמן', 'frequency': 'תדר', 'minutes': 'דקות', 'a few km': 'ק״מ בודדים',
  'geostationary': 'גאוסטציונרי', 'almost no Doppler': 'כמעט אין דופלר', 'no second receiver': 'אין מקלט שני', 'a low satellite': 'לוויין נמוך', 'frequency shift': 'היסט התדר', 'distances to scale,': 'המרחקים בקנה מידה,',
  'Three things to take away': 'שלושה דברים לקחת', 'time is distance': 'זמן הוא מרחק', '3 for the place': '3 למקום', '1 for the clock': '1 לשעון',
  'the path': 'הדרך', 'the geometry': 'הגאומטריה', '10 m': '10 מ׳', '1 m': '1 מ׳', '10 cm': '10 ס״מ', '1 cm': '1 ס״מ', 'a nearby station': 'תחנה קרובה', 'a global network': 'רשת עולמית',
  'a parabola': 'פרבולה', 'measure differences': 'מודדים הפרשים',   'What the chapter simplified': 'מה הפרק פישט', 'flat simulations': 'הדמיות במישור', 'ideal constellations': 'קונסטלציות אחידות', 'a representative budget': 'תקציב מייצג', 'not measured': 'לא מדידה',
  'Next chapter': 'בפרק הבא', 'Image processing and compression': 'עיבוד תמונה ודחיסה', 'satellite picture': 'תמונת לוויין', 'numbers': 'מספרים', 'the same picture': 'אותה תמונה'
});

/* ------------------------------------------------------------------ small tools */
const a11sPI = Math.PI, a11sHP = Math.PI / 2;
const a11sbtw = (id, k, f) => { const c = R[id].cues || [], a = k < 0 ? S(id) : cue(id, k), b = k + 1 < c.length ? cue(id, k + 1) : S(id) + (R[id].voice ? R[id].voice[0] + R[id].voice[1] : DD(id) * 0.96); return a + (b - a) * f; };      // a moment inside a row, f of the way from cue k to the next one (or to the end of the voice)
const a11sfit = (s, x, y, max, z, col, al, o) => { const q = T(s), n = fitText(q, max, z); say(q, x, y, n, col || C.text, al || 'center', o || { shadow: 28 }); return n; };
const a11shead = (s, x, y, max, z, col, al) => head(T(s), x, y, fit(T(s), max, z), col || C.text, al || 'center');
const a11skept = (key, fn) => ctx.drawImage(once11('a11s' + key, () => layer11('a11s' + key, fn).cv), 0, 0, W, H);      // a backdrop drawn once
const a11sout = (t, t1, fn, d) => { const a = 1 - lin(t, t1 - (d || 0.3), d || 0.3); if (a > 0) grp(a, fn); };             // what is gone by t1
function a11sglow(x, y, r, col, a) { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
function a11scross(x, y, r, p, col, w) { if (p <= 0) return; glowLine(x - r, y - r, x + r, y + r, col || C.d, w || 9, eo3(clamp(p * 2))); if (p > 0.5) glowLine(x + r, y - r, x - r, y + r, col || C.d, w || 9, eo3(clamp(p * 2 - 1))); }
function a11stick(x, y, r, ok, p) {        // a round sign: known (green tick) or wrong (pink)
  if (p <= 0) return; const s = 0.5 + 0.5 * spring(clamp(p)); ctx.save(); ctx.globalAlpha *= clamp(p * 2.5); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 10 * K; dot(0, 0, r, ok ? C.c : C.d); ctx.shadowBlur = 0; const k = r / 13; ok ? checkMark(0, 0, k, '#06210f') : crossMark(0, 0, k * 0.85, '#2a0710'); ctx.restore();
}
const a11ssym = (s, x, y, z, col, al) => { ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.9)'; ctx.shadowBlur = 24 * K; text(s, x, y, col, F_SYM.replace('30px', Math.round(z) + 'px'), al || 'center'); ctx.restore(); };
function a11sform(x, y, z) {               // rho = c . dt, always left to right -> the x of each sign
  const w = [0.70, 0.94, 0.62, 0.40, 1.12], s = ['ρ', '=', 'c', '·', 'Δt'], col = [C.star, C.text, C.a, C.text, C.e], L = w.reduce((p, q) => p + q, 0) * z; let q = x - L / 2; return s.map((ch, i) => { const c = q + w[i] * z / 2; a11ssym(ch, c, y, z, col[i]); q += w[i] * z; return c; });
}
/* the two signs of the film: k 0 = WHERE (a pin), 1 = WHEN (a clock); r px. o: {ok: 0..1 a green tick, q: 0..1 it turns into a question mark, t: the clock runs} */
function a11stok(k, x, y, r, o) {
  o = o || {}; const col = k ? C.e : C.star, q = clamp(o.q || 0), rim = mix(col, C.d, q); ctx.save(); ctx.shadowColor = rgba(rim, 0.8); ctx.shadowBlur = r * 0.45 * K; const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, '#22315e'); g.addColorStop(1, '#0a1128'); dot(x, y, r, g); ctx.restore(); circle(x, y, r, rim, Math.max(2.5, r * 0.07));
  grp(1 - 0.72 * q, () => { if (k) { for (let i = 0; i < 12; i++) { const a = i * 30 * D2R, m = i % 3 ? 0.78 : 0.70; if (r < 24 && i % 3) continue; line(x + r * m * Math.sin(a), y - r * m * Math.cos(a), x + r * 0.86 * Math.sin(a), y - r * 0.86 * Math.cos(a), 'rgba(243,240,231,.8)', Math.max(1.6, r * 0.04)); } const a = 0.9, b = (o.t || 0) * 0.9 + 5.2; line(x, y, x + r * 0.42 * Math.sin(a), y - r * 0.42 * Math.cos(a), C.text, Math.max(2.5, r * 0.09)); line(x, y, x + r * 0.62 * Math.sin(b), y - r * 0.62 * Math.cos(b), C.e, Math.max(2, r * 0.065)); dot(x, y, r * 0.09, C.e); } else pin11(x, y + r * 0.62, r * 1.22, C.star); });
  if (q > 0) grp(q, () => say('?', x, y + r * 0.04, r * 1.45, '#ffffff', 'center', { shadow: 10 })); if (o.ok) a11stick(x + r * 0.74, y + r * 0.70, Math.max(11, r * 0.36), true, o.ok);
}
/* the edge of the real Earth across the bottom of the frame: its top at y = top; one still */
const a11slimb = (key, top, o) => globe11(Object.assign({ lat: 32, lon: 35, tilt: 40, d: 2, dy: top + 659 - 360, key: 'a11s' + key, sun: [-0.45, 0.55, 0.7], skyKey: 4 }, o || {}));
const a11sph = (x, y, h, on, o) => phone11(x, y, h, (a, b, w, q) => chip11(a + w / 2, b + q / 2, h * 0.27, { on: on === undefined ? 1 : on }), o);

/* the rail of the five topics: large in row a3, then small in the corner; it shows where in the chapter we are */
const A11SC = { x0: 150, x1: 1130, y: 306, r: 86 }, A11SR = { x0: 48, st: 53, y: 44, r: 19 };
const a11snow = (t) => (t < cue('b2', 0) - 0.4 ? 0 : t < S('T2') + 0.1 ? 1 : t < S('c2') - 0.1 ? 2 : t < S('T3') + 0.1 ? 3 : 4);
function a11srail(t) {
  const a0 = S('a3') - 0.1, v = io(t, S('T1') - 0.35, 0.8), all = lin(t, a0, 0.35) * (1 - lin(t, S('d4') - 0.35, 0.3)); if (all <= 0) return; const now = a11snow(t), P = [0, 1, 2, 3, 4].map((k) => ({ x: mixN(X(mixN(A11SC.x0, A11SC.x1, k / 4)), X(A11SR.x0 + A11SR.st * k), v), y: mixN(A11SC.y, A11SR.y, v), r: mixN(A11SC.r, A11SR.r, v) }));
  grp(all, () => {
    grp(v, () => { const w = 5 * A11SR.st + 34; rrect(RX(14, w), 12, w, 64, 32); ctx.fillStyle = 'rgba(6,11,28,.80)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,215,255,.28)'; ctx.lineWidth = 2; ctx.stroke(); });
    P.forEach((p, k) => { const t0 = cue('a3', k) - 0.3, u = eo3(lin(t, t0, 0.5)), q = k && P[k - 1], cur = v > 0.5 && k === now; if (k) { const a = q.x + SX(q.r), b = p.x - SX(p.r); line(a, p.y, b, p.y, 'rgba(174,186,208,.28)', mixN(5, 3, v)); glowLine(a, p.y, b, p.y, LINK11[k - 1].col, mixN(6, 4, v), v > 0 ? (k <= now ? 1 : 0) : u); }
      if (u < 1) grp(1 - u, () => { circle(p.x, p.y, p.r * 0.72, 'rgba(190,215,255,.45)', 3, [7, 8]); say(String(k + 1), p.x, p.y, 34, 'rgba(210,222,245,.7)'); }); if (u <= 0) return;
      const nx = k < 4 ? cue('a3', k + 1) - 0.3 : S('T1') - 0.3, big = (1 - v) * 0.30 * io(t, t0, 0.45) * (1 - io(t, nx, 0.45)), on = v > 0 ? mixN(1, k <= now ? 1 : 0.22, v) : 1; ctx.save(); ctx.translate(p.x, p.y); const s = (0.45 + 0.55 * spring(lin(t, t0, 0.6))) * (1 + big + (cur ? 0.24 * v : 0)); ctx.scale(s, s); ctx.globalAlpha *= clamp(u * 2); link11(k, 0, 0, p.r, { t: t, on: on, num: 0 }); ctx.restore();
      if (v < 1) grp(clamp(u * 1.6 - 0.6) * (1 - lin(t, S('T1') - 0.35, 0.3)), () => lines11(T(LINK11[k].n), p.x, p.y + p.r * (1 + big) + 50, 32, 226, LINK11[k].col)); });
  });
}

/* ------------------------------------------------------------------ S · one picture, two directions: the signal comes down, the signal goes up */
function a11stitle(t) { return sea11(t + 3, { cam: [-5.4 + 0.2 * t, 3.3, 29 - 0.3 * t], look: [0, 5.6, 0], fov: 38, dusk: 0.34, lights: 0.9, wake: 0.5, arm: 1, lamp: flash11(t, cue('s1', 1) - 0.3, 0.9), hd: 0.3, moonlight: 0.7, moon: [0.9, 0.28, -0.3], skyKey: 4 }); }
function a11stitleTop(t, g) {
  const a = cue('s1', 0) - 0.35, b = cue('s1', 1) - 0.75, m = g.B([0.6, 5.0, 0]), L = g.lamp, SA = [[150, 356, 0], [386, 268, 0.35]], ds = 1 - 0.62 * io(t, b - 0.1, 0.5); shade(0.75, 'top');
  rise(t, 0.12, () => say(T('Chapter 11 · Summary'), 640, 54, 32, C.star, 'center', { ls: HE ? 0 : '0.06em' }), -14); rise(t, 0.28, () => a11shead('The same equation, both ways', 640, 144, 1120, 118));
  SA.forEach(([x, y, d], i) => { const p = lin(t, a - 0.25 + d, 0.45), an = Math.atan2(m.y - y, m.x - X(x)); if (p <= 0) return; grp(ds, () => { for (let j = 0; j < 7; j++) { const u = (t - a - d - j * 0.62) / 0.95; if (u > 0 && u < 1.15) pulse11(X(x) + 40 * Math.cos(an), y + 40 * Math.sin(an), m.x, m.y, u, C.a, { len: 64, amp: 11, line: j ? 0 : 0.3 }); } line(X(x), y, m.x, m.y, rgba(C.a, 0.35 * p), 3, [3, 11]); }); sat11(X(x), y, 136, an, { col: C.a, a: p }); });
  SA.forEach(([x, y, d], i) => { const p = lin(t, b - 0.05 + d * 0.6, 0.45), q = X(1280 - x), an = Math.atan2(L.y - y, L.x - q); if (p <= 0) return; line(L.x, L.y, q, y, rgba(C.star, 0.4 * p), 3, [3, 11]); for (let j = 0; j < 7; j++) { const u = (t - b - 0.2 - j * 0.62) / 0.95; if (u > 0 && u < 1.15) pulse11(L.x, L.y - 8, q + 40 * Math.cos(an), y + 40 * Math.sin(an), u, C.star, { len: 64, amp: 11, line: 0 }); } sat11(q, y, 136, an, { col: C.star, a: p }); });
  if (t > b + 0.2) rings11(L.x, L.y, t, b + 0.2, C.star, { T: 0.62, sp: 230, rmax: 190, w: 4 });
  rise(t, a + 0.15, () => grp(ds, () => a11sfit('Where am I?', X(196), 494, 330, 56, C.a, 'center', { shadow: 34 }))); rise(t, b + 0.25, () => a11sfit('Where is it?', X(1084), 494, 330, 56, C.star, 'center', { shadow: 34 }));
}

/* ------------------------------------------------------------------ A · the ring of light: its radius is a time and a distance at once */
const A11SA = () => ({ t0: S('a1') + 0.75, t1: cue('a1', 2) + 0.55, x: X(470), y: 318 });
function a11sfact(t) { const g = A11SA(), m = mixN(1130, 1400, io(t, S('a1') - 0.2, 2.6)), s = W / m; street11(0, 0, W, H, m, -(g.x - 640) / s, -(g.y - 360) / s, { dim: 0.42 }); shade(0.72, 'end'); vignette(0.4); return Object.assign(g, { s: s }); }
function a11sfactTop(t, g) {
  const u = lin(t, g.t0, g.t1 - g.t0), r = 300 * u * g.s, li = cue('a1', 0) - 0.35, d = cue('a1', 1) - 0.35, dir = SX(1), done = u01(t, g.t1, 0.35);
  if (u > 0) { ctx.save(); const q = ctx.createRadialGradient(g.x, g.y, Math.max(0, r - 90), g.x, g.y, r + 2); q.addColorStop(0, rgba(C.star, 0)); q.addColorStop(1, rgba(C.star, 0.42)); dot(g.x, g.y, r, q); ctx.restore(); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 26 * K; circle(g.x, g.y, r, '#fff3cf', 7); ctx.restore(); circle(g.x, g.y, r, C.star, 3); }
  mast11(g.x, g.y + 34, 72, C.star, {}); if (u > 0.02) { const e = g.x + dir * r; glowLine(g.x, g.y - 6, e, g.y - 6, C.e, 9); if (t > d) grp(lin(t, d, 0.35), () => glowLine(g.x, g.y + 7, e, g.y + 7, C.star, 9)); }
  a11sout(t, d + 0.2, () => { const p = lin(t, li, 0.35); if (p > 0) grp(p, () => pill11('speed of light', g.x - dir * r * 0.72, g.y - r * 0.72 - 26, C.star, { size: 38, ink: C.text })); });
  const x = X(1010), b = 1 + 0.12 * Math.sin(a11sPI * done); rise(t, g.t0, () => { a11sfit('time', x, 118, 400, 46, C.e); count11((u).toFixed(2) + ' ' + T('µs'), '0.00 ' + T('µs'), x, 196, HE ? 56 : 92, C.e, 'center'); });
  rise(t, d, () => { a11ssym('=', x, 304, 100, C.text); a11sfit('distance', x, 402, 400, 46, C.star); ctx.save(); ctx.translate(x, 484); ctx.scale(b, b); HE ? count11('300 מ׳'.replace('300', String(Math.round(300 * u))), '300 מ׳', 0, 0, 100, C.star, 'center') : count11(Math.round(300 * u) + ' m', '300 m', 0, 0, 100, C.star, 'center'); ctx.restore(); });
  rise(t, S('a1') + 0.6, () => note11('aerial photograph, light slowed down', x, 584), 0);
}

/* a2 · the two signs look for their owner; a3 · the chain (drawn by the rail) */
function a11swho(t) { a11slimb('L1', 520, { lat: 30, lon: 25 }); }
function a11swhoTop(t) {
  const c = cue('a2', 0) - 0.35, s0 = S('a2') - 0.05, e = S('a3') + 0.02; a11sout(t, e, () => {
    rise(t, s0 + 0.15, () => sat11(X(230), 306, 250, HE ? a11sPI : 0, { col: C.a })); rise(t, s0 + 0.25, () => a11sph(X(1050), 306, 230));
    const u = clamp((t - c - 0.15) / 1.35), sh = -SX(152) * Math.sin(2 * a11sPI * eio3(u)); [0, 1].forEach((k) => rise(t, s0 + 0.3 + k * 0.16, () => { a11stok(k, X(k ? 736 : 544) + sh, 306, 80, { t: t }); a11sfit(k ? 'when' : 'where', X(k ? 736 : 544) + sh, 424, 190, 42, k ? C.e : C.star); })); rise(t, c, () => a11shead('Who knows what?', 640, 116, 900, 120, C.text), -18);
  });
  rise(t, S('a3') + 0.15, () => a11sout(t, S('T1') - 0.05, () => a11shead('Five topics, one chain', 640, 116, 1100, 104)), -14);
}

/* ------------------------------------------------------------------ B · navigation. One real moment of the GPS constellation: three satellites and a fourth, over a receiver at 32 N, 35 E */
const A11S4 = () => once11('a11s4', () => { const L = K11.visible('gps', 45600, 32, 35, 12); return [5, 19, 9, 2].map((n) => L.find((q) => q.id === n)); }), A11SK = [C.a, C.b, C.c, C.e];
function a11snavP(t, c) { return globe11({ lat: 32, lon: 35, tilt: 66, turn: -2.4 + 0.42 * (t - c), d: 11, fov: 40, dy: 166, sun: [-0.8, 0.5, 0.5], skyKey: 7 }); }
function a11snav(t) { const P = a11snavP(t, S('T1')); return { P: P, me: P(G3.ll(32, 35)), v: A11S4(), q: A11S4().map((s) => P(s.W)) }; }
const a11stoks = (q, r, d) => [[q.x - r * 1.15, q.y - (d || 74)], [q.x + r * 1.15, q.y - (d || 74)]];
function a11snavTop(t, g) {
  const c = [0, 1, 2].map((k) => cue('b1', k) - 0.35), wh = a11sbtw('b1', -1, 0.50), wn = a11sbtw('b1', -1, 0.80), ds = a11sbtw('b1', 1, 0.42), me = g.me, sp = io(t, ds, 0.5);
  rise(t, S('b1') + 0.05, () => a11shead('navigation', X(HE ? 1256 : 1236), 66, 420, 92, C.a, AL('right')), -14);
  if (sp > 0) a11sball(g.P, g.v[0].E, g.v[0].range, C.a, { p: lin(t, c[2] - 0.15, 1.35) });
  g.q.forEach((q, k) => { const a = k ? 1 - 0.80 * sp : 1, an = Math.atan2(me.y - q.y, me.x - q.x), on = lin(t, S('T1') + 0.35 + k * 0.13, 0.4); grp(a, () => { if (t > c[0]) { line(q.x, q.y, me.x, me.y, rgba(C.a, 0.36 * lin(t, c[0], 0.4)), 3, [3, 10]); for (let j = 0; j < 12; j++) { const u = (t - c[0] - k * 0.12 - j * 0.85) / 1.05; if (u > 0 && u < 1.2) pulse11(q.x + 34 * Math.cos(an), q.y + 34 * Math.sin(an), me.x, me.y, u, C.a, { len: 54, amp: 9, line: 0 }); } }
    sat11(q.x, q.y, 128 * (0.6 + 0.4 * eo3(on)), an, { col: C.a, a: on }); a11stoks(q, 27).forEach(([x, y], i) => { const t0 = (i ? wn : wh) + k * 0.10, p = pop(t, t0, 0.4); popAt(p, x, y, () => a11stok(i, x, y, 27, { t: t, ok: lin(t, t0 + 0.25, 0.3) })); });
    const u = eio3(lin(t, c[0] + 0.1 + k * 0.12, 1.25)); if (u > 0 && u < 1) [0, 1].forEach((i) => { const [x, y] = a11stoks(q, 27)[i], b = (1 - u) * (1 - u); a11stok(i, mixN(x, me.x + (i ? 14 : -14), u), mixN(y, me.y - 26, u), mixN(27, 13, Math.min(1, u * 3)), { t: t }); }); }); });
  if (sp > 0) { const q = g.q[0]; glowLine(q.x, q.y, me.x, me.y, C.star, 6, eo3(sp)); const p = lin(t, ds + 0.35, 0.3); if (p > 0) grp(p, () => pill11('distance', (q.x + me.x) / 2 + 6, (q.y + me.y) / 2, C.star, { size: 36 })); }
  const lp = u01(t, c[1] - 0.1, 0.5), lx = X(1110), ly = 494; if (lp > 0) grp(clamp(lp * 1.5) * (1 - 0.0 * sp), () => { mag11(me.x, me.y, 13, lx, ly, 92 * (0.7 + 0.3 * lp), () => { ctx.fillStyle = '#0d1a38'; ctx.fillRect(lx - 100, ly - 100, 200, 200); a11sph(lx - 24, ly + 12, 138, 1); ear11(lx + 50, ly - 6, 58, C.star); }, C.star); a11sfit('only listens', X(868), 572, 250, 44, C.star); });
  me11(me.x, me.y, t, { r: 9 }); rise(t, c[2] + 0.25, () => { const x = 1000; a11shead('a sphere', x, 258, 380, 104, C.a); a11sfit('of places', x, 336, 360, 44, C.text); }); note11('satellites enlarged', X(40), 586, AL('left'));
}
/* a whole sphere of distance as a body, the drawing of topic 1: a circle turns and sweeps the sphere */
function a11sball(P, E, rho, col, o) {
  const p = clamp(o.p), c = K11.world(E), r = rho / K11.RE, k = G3.unit(c), e = G3.unit(G3.cross(Math.abs(k[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0], k)), f = G3.cross(k, e), dc = P(c).d; if (p <= 0) return; const ln = (pts, a) => { let run = [], st = null; const flush = () => { if (run.length > 1) path11(run, col, st ? 2.6 : 1.8, { a: a * (st ? 0.62 : 0.20), glow: 0 }); }; pts.forEach((v) => { const q = P(v), s = q.d < dc; if (q.hid) { flush(); run = []; st = null; return; } if (st !== null && s !== st) { run.push([q.x, q.y]); flush(); run = []; } st = s; run.push([q.x, q.y]); }); flush(); };
  const cir = (o0, a, b, rr) => Array.from({ length: 65 }, (_, i) => { const w = i / 64 * 2 * a11sPI; return G3.add(G3.add(o0, a, rr * Math.cos(w)), b, rr * Math.sin(w)); }), N = 9;
  grp(p, () => sphere11(P, E, rho, col, { a: 0.10, w: 4 })); for (let j = 0; j < N; j++) { const w = j / N * a11sPI; if (w > p * a11sPI + 1e-6) break; ln(cir(c, k, G3.add(G3.mul(e, Math.cos(w)), f, Math.sin(w)), r), 1); } if (p < 1) { const w = p * a11sPI, pts = cir(c, k, G3.add(G3.mul(e, Math.cos(w)), f, Math.sin(w)), r).map(P); path11(pts.map((q) => [q.x, q.y]), col, 6, { glow: 14 }); }
  if (p > 0.6) grp((p - 0.6) * 2.5, () => [-0.66, -0.33, 0, 0.33, 0.66].forEach((h) => ln(cir(G3.add(c, k, h * r), e, f, r * Math.sqrt(1 - h * h)), 1)));
}
/* b2 · the same four distances where they cut the ground. e = the kilometres that the wrong clock adds to each */
const a11serr = (t) => 300 * io(t, cue('b2', 0) - 0.2, 0.9) * (1 - io(t, cue('b2', 1) + 0.75, 1.25));
function a11sbias(t) {
  const e = a11serr(t), v = A11S4(), P = globe11({ lat: 32, lon: 35, tilt: 7, turn: 5 - 1.1 * (t - S('b2')), d: 2.0, fov: 36, dx: SX(-196), dy: -30, sun: [-0.6, 0.5, 0.75], skyKey: 7, clouds: 0.55 }), f = cue('b2', 1) - 0.35;
  v.forEach((s, k) => { const p = k < 3 ? io(t, S('b2') - 0.1 + k * 0.14, 0.7) : io(t, f, 0.7); ringG11(P, s.E, s.range + e, A11SK[k], 9, { p: p }); }); return { P: P, me: P(G3.ll(32, 35)), e: e, v: v, f: f };
}
function a11sbiasTop(t, g) {
  const c0 = cue('b2', 0) - 0.3, n = cue('b2', 2) - 0.75, sm = a11sbtw('b2', 0, 0.42), hit = g.f + 2.0 + 0.1, x0 = RX(828, 420), w = 420, ok = u01(t, hit, 0.4), PX = (q) => (HE ? x0 + w - q : x0 + q); shade(0.5, 'end');
  if (g.e > 2) { const q = g.me; me11(q.x, q.y, t, { q: 1, r: 10 }); } else me11(g.me.x, g.me.y, t, { r: 14, found: 1 }); if (ok > 0 && ok < 1) circle(g.me.x, g.me.y, 20 + 80 * ok, rgba(C.star, 1 - ok), 6);
  slide(t, S('b2') + 0.1, () => { glass(x0, 92, w, 354, { a: 0.84 }); a11sfit('measured distance', PX(26), 128, w - 160, 34, C.text, AL('left')); stop11(PX(w - 54), 136, 32, 0.12 + 0.13 * g.e / 300, { col: C.e, wedge: 1, ticks: 12 });
    g.v.forEach((s, k) => { const y = 206 + k * 62, p = k < 3 ? 1 : u01(t, g.f, 0.45); if (p <= 0) return; grp(p, () => { const xa = PX(98), L = (s.range - 17000) / 7000 * 200, xb = PX(98 + L), tl = 62 * g.e / 300; sat11(PX(50), y, 66, a11sHP, { col: A11SK[k] }); glowLine(xa, y, xb, y, A11SK[k], 18); if (tl > 1) { line(PX(98 + L + 4), y, PX(98 + L + 4 + tl), y, C.e, 18); } }); }); const s = lin(t, sm, 0.35); if (s > 0) grp(s, () => a11sout(t, g.f - 0.05, () => pill11('+300 km', PX(262), 396, C.e, { size: 36 }))); }, 90, 0.5);
  const p = pop(t, g.f + 0.1, 0.45); popAt(p, PX(150), 530, () => say('4', PX(150), 524, 132, C.star, 'center', { shadow: 30 })); rise(t, n, () => { a11sfit('not 3', PX(300), 530, 180, 58, C.d); strikeOut(PX(300) - 80, PX(300) + 80, 532, lin(t, n + 0.35, 0.3), C.d); }); 
}
DICT['+300 km'] = '+300 ק״מ'; DICT['difference'] = 'הפרש'; DICT['µs'] = 'מיקרו-שניות';
/* b3 · an atomic clock in the satellite; its day is 38 microseconds ahead, and that is taken out */
const a11satX = (t) => mixN(640, X(270), io(t, a11sbtw('b3', 0, 0.45) - 0.55, 0.7));
function a11satom(t) { a11slimb('L2', 612, { lat: 24, lon: 60, skyKey: 6 }); a11sglow(a11satX(t), 210, 330, C.e, 0.45); nav11({ dx: a11satX(t) - 640, dy: 200 - 360, scale: 0.50, rot: [0, 0.10 * Math.sin(t * 0.6), 0] }); }
function a11scell(x, y, s, t, col) {       // the atomic clock of topic 2: a metal box with a glass cell of glowing gas
  const w = s * 1.55; ctx.save(); ctx.translate(x, y); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.85)'; ctx.shadowBlur = s * 0.12 * K; let g = ctx.createLinearGradient(-w / 2, -s / 2, w / 2, s / 2); g.addColorStop(0, '#dfe6f3'); g.addColorStop(0.3, '#8492af'); g.addColorStop(0.7, '#3a4662'); g.addColorStop(1, '#8b98b5'); ctx.fillStyle = g; rrect(-w / 2, -s / 2, w, s, s * 0.10); ctx.fill(); ctx.restore(); ctx.fillStyle = '#0a1124'; rrect(-w * 0.44, -s * 0.40, w * 0.88, s * 0.80, s * 0.07); ctx.fill();
  const cw = w * 0.62, ch = s * 0.50; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = s * 0.35 * K; g = ctx.createRadialGradient(0, 0, 0, 0, 0, cw * 0.55); g.addColorStop(0, rgba(mix(col, '#ffffff', 0.55), 0.9)); g.addColorStop(0.5, rgba(col, 0.65)); g.addColorStop(1, rgba(col, 0.32)); ctx.fillStyle = g; rrect(-cw / 2, -ch / 2, cw, ch, ch * 0.42); ctx.fill(); ctx.restore();
  ctx.save(); rrect(-cw / 2, -ch / 2, cw, ch, ch * 0.42); ctx.clip(); for (let i = 0; i < 15; i++) { const a = i * 2.399, px = cw * 0.42 * Math.sin(t * (0.9 + 0.13 * (i % 5)) + a), py = ch * 0.38 * Math.sin(t * (1.1 + 0.17 * (i % 4)) + a * 1.7); dot(px, py, s * 0.026, '#ffffff'); circle(px, py, s * 0.044, rgba(col, 0.9), s * 0.012); } ctx.restore(); ctx.strokeStyle = 'rgba(235,243,255,.85)'; ctx.lineWidth = s * 0.018; rrect(-cw / 2, -ch / 2, cw, ch, ch * 0.42); ctx.stroke(); [-0.36, -0.12, 0.12, 0.36].forEach((v) => { ctx.strokeStyle = '#e2a24f'; ctx.lineWidth = s * 0.030; ctx.beginPath(); ctx.ellipse(v * cw, 0, s * 0.045, ch * 0.62, 0, -1.9, 1.9); ctx.stroke(); }); ctx.restore();
}
function a11satomTop(t) {
  const a = cue('b3', 0) - 0.4, rl = a11sbtw('b3', 0, 0.45), d = cue('b3', 1) - 0.3, ok = a11sbtw('b3', 1, 0.24), sx = a11satX(t), lp = u01(t, a, 0.5), of = io(t, d - 0.25, 1.0) * (1 - io(t, ok, 0.7)); if (lp > 0) grp(clamp(lp * 1.6), () => { mag11(sx, 204, 24, sx, 430, 118 * (0.7 + 0.3 * lp), () => { ctx.fillStyle = '#141433'; ctx.fillRect(sx - 130, 300, 260, 260); a11scell(sx, 430, 128, t, C.e); }, C.e); a11sfit('atomic clock', sx, 578, 400, 44, C.e); });
  [['in orbit', 700, C.e], ['on the ground', 1040, C.text]].forEach(([s, x, col], i) => rise(t, rl + i * 0.15, () => { const r = 128, y = 214, cx = X(x), run = (t - S('b3')) * 2, ang = (sec) => sec * 6 * D2R; clockFace(cx, y, r, 10 * 3600 + 8 * 60 + run + (i ? 0 : 9 * of), { sc: i ? '#cfe0ff' : C.e }); if (!i && of > 0.02) { ctx.save(); ctx.fillStyle = rgba(C.e, 0.55); ctx.beginPath(); ctx.moveTo(cx, y); ctx.arc(cx, y, r * 0.80, ang(run) - a11sHP, ang(run + 9 * of) - a11sHP); ctx.closePath(); ctx.fill(); ctx.restore(); } a11sfit(s, cx, y + r + 40, 300, 38, col); }));
  const cx = X(870); rise(t, d, () => { a11sfit('38 µs a day', cx, 470, 620, 84, C.star, 'center', { shadow: 34 }); }); const q = u01(t, ok + 0.25, 0.45); if (t > d + 0.2) { grp(1 - q, () => a11sfit('ahead', cx, 548, 300, 46, C.e)); if (q > 0) grp(q, () => { const w = measure(T('corrected'), F.SN(50)); a11sfit('corrected', cx, 548, 400, 50, C.c); a11stick(cx + SX(w / 2 + 40), 548, 24, true, lin(t, ok + 0.3, 0.35)); }); } if (t > d) note11('effect exaggerated', X(1236), 586, AL('right'));
}
/* and the receiver itself becomes a clock */
const a11sB3 = () => a11sbtw('b3', 1, 0.47);
function a11stick2(t) { a11slimb('L3', 592, { lat: 32, lon: 5, skyKey: 5 }); }
function a11stick2Top(t) {
  const s0 = a11sB3(), h = cue('b3', 2) - 0.45, x = X(290), y = 330, S4 = [[560, 74], [772, 66], [984, 84], [1186, 116]].map(([a, b]) => [X(a), b]); S4.forEach(([a, b], k) => { const an = Math.atan2(226 - b, x + SX(88) - a), u = (t - s0 - 0.1 + k * 0.23) * 0.8; line(a, b, x + SX(88), 226, rgba(A11SK[k], 0.35), 3, [3, 10]); pulse11(a, b, x + SX(88), 226, u % 1.15, A11SK[k], { len: 56, amp: 9, line: 0 }); sat11(a, b, 110, an, { col: A11SK[k] }); });
  phone11(x, y, 430, (a, b, w, q) => { clockFace(a + w / 2, b + q * 0.40, w * 0.42, 12 * 3600 + (t - s0) % 60, { sc: C.e }); chip11(a + w / 2, b + q * 0.80, 62, { on: 1 }); }); const cx = X(860), sec = Math.floor(t - s0), fr = String(Math.floor(((t - s0) % 1) * 1e7)).padStart(7, '0'), on = lin(t, h, 0.35); rise(t, s0 + 0.25, () => a11sfit('the receiver is a clock', cx, 298, 700, 60, C.text)); rise(t, s0 + 0.4, () => digits11('12:00:0' + sec + '.' + fr.slice(0, 3) + ' ' + fr.slice(3, 6) + ' ' + fr.slice(6), cx, 398, 84, on > 0.5 ? 1 : 0, { max: 700, col: C.star })); rise(t, h, () => a11sfit('about 100 ns', cx, 512, 700, 104, C.star, 'center', { shadow: 40 }));
}

/* ------------------------------------------------------------------ C · errors on the way, geometry, corrections, systems */
const a11sB45 = K11.budget(45, false, false), a11sM = (v, d) => ltr(v.toFixed(d === undefined ? 1 : d)) + ' ' + T('m');
function a11sair(t) {
  const c = [0, 1].map((k) => cue('c1', k) - 0.3), tr = a11sbtw('c1', 0, 0.46); skyBack(t, { key: 9 }); const g = ctx.createLinearGradient(0, 560, 0, H); g.addColorStop(0, '#2c4538'); g.addColorStop(1, '#142019'); ctx.fillStyle = g; ctx.fillRect(0, 598, W, H - 598);
  return air11(0, 0, W, 600, 50, { io: 0.15 + 0.85 * lin(t, c[0], 0.4), tr: 0.15 + 0.85 * lin(t, tr, 0.4), wall: 0.001 + io(t, c[1], 0.7), cloud: 1 });
}
function a11sairTop(t, g) {
  const c = [0, 1].map((k) => cue('c1', k) - 0.3), tr = a11sbtw('c1', 0, 0.46), ns = a11sbtw('c1', 1, 0.15), P = (u) => g.at(u), m = (a) => (a[0] + a[1]) / 2, i0 = P(m(g.io)), t0 = P(m(g.tr)), B = a11sB45, tag = (t1, s, v, x, y, col) => rise(t, t1, () => { a11sfit(s, x, y, 320, 40, col, 'center', { shadow: 30 }); say(a11sM(v), x, y + 58, 60, C.text, 'center', { shadow: 34 }); });
  const u = ((t - S('T2')) * 0.42) % 1.1, a = P(0.10), b = P(0.97); pulse11(a[0], a[1], b[0], b[1], u, C.star, { len: 74, amp: 12, line: 0 });
  tag(c[0], 'ionosphere', B.iono, i0[0] + 250, i0[1] - 34, C.d); tag(tr, 'troposphere', B.tropo, t0[0] - 280, t0[1] - 30, C.a); tag(c[1] + 0.1, 'reflections', B.mp, 1056, 262, C.b); tag(ns, 'noise', B.noise, 925, 470, C.c);
  const r = 22 + 12 * lin(t, c[0], 0.4) + 4 * lin(t, tr, 0.4) + 8 * lin(t, c[1], 0.4) + 3 * lin(t, ns, 0.4); circle(g.Rx[0], g.Rx[1], r, rgba(C.star, 0.75 + 0.2 * Math.sin(t * 4)), 5); note11('not to scale', X(1236), 40, AL('right'));
}
/* geometry: the same range error, and satellites that slide from all over the sky into one corner of it; DOP and the ellipse are computed at every step */
const a11sC1 = () => a11sbtw('c1', 1, 0.44), A11SPAIR = [[0, 0], [1, 4], [2, 2], [3, 1], [4, 5], [5, 3]];
function a11sgeo(t) { skyBack(t, { key: 6 }); }
function a11sgeoTop(t) {
  const s0 = a11sC1(), dp = cue('c1', 2) - 0.35, w = io(t, s0 + 0.75, 1.35), cx = X(262), cy = 262, r = 166, XY = (q) => [(90 - q.el) * Math.sin(q.az * D2R), -(90 - q.el) * Math.cos(q.az * D2R)], L = A11SPAIR.map(([i, j]) => { const a = XY(K11.SKY.spread[i]), b = XY(K11.SKY.bunch[j]), x = mixN(a[0], b[0], w), y = mixN(a[1], b[1], w); return { el: 90 - Math.hypot(x, y), az: Math.atan2(x, -y) / D2R, col: C.a }; }), D = K11.dop(L), col = mix(C.c, C.d, w);
  sky11(cx, cy, r, L, { w: 62, north: 0 }); circle(cx, cy, r + 5, col, 5); const wm = 700, hm = 356, x0 = RX(530, wm), y0 = 84, mm = 176; glass(x0, y0, wm, hm, { edge: rgba(col, 0.9), lw: 3 }); ctx.save(); rrect(x0 + 2, y0 + 2, wm - 4, hm - 4, 20); ctx.clip(); const M = street11(x0, y0, wm, hm, mm, 0, 0, { dim: 0.34 }); ellipse11(M.X(0), M.Y(0), M.s, D, 4, { col: C.star }); dot(M.X(0), M.Y(0), 6, C.text); note11('aerial photograph', x0 + wm - 18, y0 + hm - 24, 'right'); ctx.restore();
  a11sfit(w < 0.5 ? 'spread out' : 'bunched together', cx, 470, 360, 40, col); const b = 1 + 0.18 * Math.sin(a11sPI * lin(t, dp, 0.55)), E = (D.h < 9.95 ? Math.round(D.h * 10) / 10 : Math.round(D.h)) * 4, col3 = [[640, 'range error', '4 ' + T('m'), '4 ' + T('m'), C.d], [880, 'DOP', D.h < 9.95 ? D.h.toFixed(1) : String(Math.round(D.h)), '15', C.star], [1120, 'position error', (E < 9.95 ? E.toFixed(1) : String(Math.round(E))) + ' ' + T('m'), '60 ' + T('m'), C.text]];
  col3.forEach(([x, n, v, f, c], i) => { ctx.save(); ctx.translate(X(x), 552); if (i === 1) ctx.scale(b, b); a11sfit(n, 0, -66, 230, 32, i === 1 ? C.star : C.ink2); say(i === 1 ? v : v, 0, 0, i === 1 ? 84 : 68, c, 'center', { shadow: 26 }); ctx.restore(); }); [[760, '×'], [1000, '=']].forEach(([x, s]) => say(s, X(x), 552, 56, C.ink2));
}
/* corrections: on the left the method, on the right one lens over the receiver that keeps closing in, from 22 metres across to 8 centimetres */
function a11sland(y0, vx) {                // a field at first light, as in topic 4
  a11skept('land' + vx, () => { let g = ctx.createLinearGradient(0, 0, 0, y0); g.addColorStop(0, '#060d24'); g.addColorStop(0.55, '#15305f'); g.addColorStop(0.86, '#4a6b93'); g.addColorStop(1, '#dba673'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, y0 + 2); const q = prng(8); for (let i = 0; i < 90; i++) { ctx.globalAlpha = 0.25 + 0.6 * q(); dot(q() * W, Math.pow(q(), 1.7) * y0 * 0.7, 0.6 + 0.9 * q(), '#ffffff'); } ctx.globalAlpha = 1; a11sglow(vx, y0, 620, '#ffcf96', 0.40);
    [[16, 46, '#31466a', 3], [10, 26, '#22344f', 7]].forEach(([a, b, c, s]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, y0 + 2); for (let x = 0; x <= W; x += 8) ctx.lineTo(x, y0 - a - b * (0.5 + 0.5 * Math.sin(x * 0.0061 * s / 3 + s)) * (0.6 + 0.4 * Math.sin(x * 0.017 + s * 2))); ctx.lineTo(W, y0 + 2); ctx.closePath(); ctx.fill(); });
    g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, '#5c5a40'); g.addColorStop(0.12, '#3a4a34'); g.addColorStop(1, '#16241d'); ctx.fillStyle = g; ctx.fillRect(0, y0, W, H - y0); ctx.save(); ctx.beginPath(); ctx.rect(0, y0 + 1, W, H - y0); ctx.clip(); const n = 46, b = 150; for (let i = -n; i <= n; i++) { g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, 'rgba(120,150,84,0)'); g.addColorStop(0.18, 'rgba(98,146,78,.55)'); g.addColorStop(1, 'rgba(58,112,62,.95)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(vx + i * 1.2, y0); ctx.lineTo(vx + (i + 0.5) * 1.2, y0); ctx.lineTo(vx + (i + 0.52) * b, H); ctx.lineTo(vx + i * b, H); ctx.closePath(); ctx.fill(); } ctx.restore(); vignette(0.5); });
}
function a11sant(x, y, s) {                // a geodetic antenna, s px wide; its underside at y
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.75)'; ctx.shadowBlur = s * 0.2 * K; let g = ctx.createLinearGradient(x - s / 2, 0, x + s / 2, 0); g.addColorStop(0, '#7f8aa0'); g.addColorStop(0.3, '#f6f8fc'); g.addColorStop(0.6, '#b9c3d4'); g.addColorStop(1, '#4d5870'); ctx.fillStyle = g; rrect(x - s / 2, y - s * 0.20, s, s * 0.20, s * 0.05); ctx.fill(); ctx.shadowBlur = 0;
  g = ctx.createRadialGradient(x - s * 0.14, y - s * 0.42, s * 0.03, x, y - s * 0.2, s * 0.46); g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#dfe6f1'); g.addColorStop(1, '#8d99b1'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y - s * 0.20, s * 0.42, s * 0.34, 0, a11sPI, 2 * a11sPI); ctx.closePath(); ctx.fill(); ctx.restore();
}
function a11sbase(x, y, h) {               // a fixed reference station: a concrete pillar with a brass mark, its foot at (x, y)
  const s = h * 0.44, ya = y - h + s * 0.54, w = h * 0.24; a11sglow(x, ya - s * 0.3, h * 0.6, C.c, 0.4); ctx.save(); ctx.fillStyle = 'rgba(0,3,12,.45)'; ctx.beginPath(); ctx.ellipse(x + h * 0.05, y, h * 0.34, h * 0.05, 0, 0, 7); ctx.fill(); ctx.restore(); const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#6d7688'); g.addColorStop(0.35, '#d3d8df'); g.addColorStop(1, '#5a6375'); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = h * 0.05 * K; ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w * 0.42, ya + s * 0.16); ctx.lineTo(x + w * 0.42, ya + s * 0.16); ctx.lineTo(x + w * 0.56, y); ctx.lineTo(x - w * 0.56, y); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#8b94a6'; rrect(x - w * 0.82, y - h * 0.05, w * 1.64, h * 0.06, 3); ctx.fill(); ctx.restore(); line(x, ya, x, ya + s * 0.18, '#cfd8e8', s * 0.16); const q = y - h * 0.24; dot(x, q, h * 0.05, '#c99a34'); circle(x, q, h * 0.05, '#6d4e10', h * 0.008); a11sant(x, ya, s); return [x, ya - s * 0.25];
}
const a11sCO = () => ({ a: S('c2') - 0.05, s: cue('c2', 1) - 0.4, k: cue('c2', 2) - 0.4, z: a11sbtw('c2', 2, 0.45) });
function a11sref(t) { a11sland(432, X(330)); }
function a11srefTop(t) {
  const c = a11sCO(), can = a11sbtw('c2', 0, 0.42), g = io(t, can, 0.7), y = 566, xs = [X(180), X(560)]; rise(t, c.a, () => { a11sbase(xs[0], y, 262); }, 20); rise(t, c.a + 0.15, () => a11sph(xs[1], y - 66, 128)); a11sfit('reference station', X(180), 116, 330, 40, C.c);
  if (g < 1) for (let j = 0; j < 4; j++) { const u = (t - c.a - 0.35 - j * 0.45) / 0.8; if (u > 0 && u < 1.2) pulse11(xs[0] + SX(66), 390, xs[1] - SX(40), 470, u, C.c, { len: 60, amp: 10, line: j ? 0 : 0.35 }); }
  xs.forEach((x, i) => rise(t, c.a + 0.2 + i * 0.12, () => { const L = 236, a = L * 0.74, x0 = RX(HE ? 1280 - x - L / 2 : x - L / 2, L), yy = 218; glass(x0 - 16, yy - 46, L + 32, 92, { a: 0.86, r: 16 }); const xa = HE ? x0 + L - a : x0, xb = HE ? x0 : x0 + a; ctx.save(); ctx.setLineDash([8, 7]); ctx.strokeStyle = rgba(C.d, 0.8); ctx.lineWidth = 3; rrect(xa, yy - 24, a - 6, 48, 8); ctx.stroke(); ctx.restore(); grp(1 - g, () => { ctx.save(); ctx.shadowColor = C.d; ctx.shadowBlur = 12 * K; ctx.fillStyle = C.d; rrect(HE ? xa + (a - 6) * g : xa, yy - 24, (a - 6) * (1 - g), 48, 8); ctx.fill(); ctx.restore(); if (g < 0.3) say(T('shared'), xa + a / 2, yy + 1, 30, '#2a0710', 'center', { shadow: 0 }); }); ctx.fillStyle = [C.c, C.b][i]; rrect(HE ? xb : xb, yy - 24, L - a, 48, 8); ctx.fill(); })); rise(t, can + 0.25, () => a11sfit('the shared part: gone', X(370), 322, 420, 40, C.star));
}
const A11SEU = [[64.1, -21.9], [65.3, -14.4], [69.7, 19.0], [69.7, 30.0], [63.4, 10.4], [60.7, 17.1], [61.1, 28.2], [57.1, 9.9], [55.9, -4.4], [51.8, -8.5], [50.9, -1.3], [52.5, 13.4], [52.2, 21.0], [48.8, 2.3], [47.5, 8.7], [43.6, 1.5], [42.9, -8.5], [40.4, -3.7], [38.7, -9.1], [36.7, -4.5], [39.6, 2.7], [41.8, 12.6], [37.5, 15.1], [42.7, 23.4], [44.4, 26.1], [47.5, 19.1], [38.0, 23.7], [39.8, 32.8], [35.2, 33.4], [32.8, 35.0], [31.1, 29.7], [33.9, 10.9], [30.9, -6.9], [28.6, -17.8], [32.7, -16.9], [37.0, -25.2], [54.7, 25.3], [59.4, 24.8], [50.5, 30.5]];      // about 40 places for the network of a European service, as in topic 4
function a11scont(t) { const c = a11sCO(); return { P: globe11({ lat: 47, lon: 10, tilt: 6, turn: 3 - 1.2 * (t - c.s), d: 2.7, fov: 35, dx: SX(-316), dy: -10, clouds: 0.35, sun: [-0.4, 0.45, 0.9], skyKey: 5 }) }; }
function a11scontTop(t, { P }) {
  const c = a11sCO(), H0 = P(G3.ll(50, 8.6)); A11SEU.forEach(([a, b], i) => { const u = u01(t, c.s + 0.15 + i * 0.022, 0.35), q = P(G3.ll(a, b)); if (u <= 0 || q.hid) return; line(q.x, q.y, mixN(q.x, H0.x, u), mixN(q.y, H0.y, u), rgba(C.c, 0.42), 2); ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 12 * K; dot(q.x, q.y, 8 * u, C.c); ctx.restore(); dot(q.x, q.y, 3 * u, '#ffffff'); }); dot(H0.x, H0.y, 13, C.star);
  rise(t, c.s + 0.05, () => say('SBAS', X(336), 144, 92, C.c, 'center', { shadow: 40 })); rise(t, a11sbtw('c2', 1, 0.30), () => a11sfit('a whole continent', X(336), 536, 520, 54, C.text, 'center', { shadow: 40 }));
}
function a11srtk(t) { skyBack(t, { key: 11 }); }
function a11srtkTop(t) {
  const c = a11sCO(), y = 372, lam = 214, pts = [], x1 = 720; rise(t, c.k + 0.05, () => say('RTK', X(330), 156, 128, C.c, 'center', { shadow: 40 })); const p = io(t, c.k + 0.35, 1.0); for (let x = 0; x <= x1 * p; x += 4) pts.push([X(x), y + 66 * Math.sin((x - (t - c.k) * 60) * 2 * a11sPI / lam)]); path11(pts, C.a, 9, { glow: 16 });
  rise(t, a11sbtw('c2', 2, 0.12), () => { a11sfit('the carrier wave', X(330), 506, 560, 54, C.a); }); const q = u01(t, a11sbtw('c2', 2, 0.26), 0.4); if (q > 0) { const xa = 330 - lam / 2, xb = 330 + lam / 2; brace11(X(xa), 262, X(xb), 262, q, C.star); grp(q, () => pill11('19 cm', X(330), 262, C.star, { size: 38 })); }
}
DICT['19 cm'] = '19 ס״מ';
function a11slensTop(t) {                  // the lens: drawn over the three pictures, so that it never blinks
  const c = a11sCO(), x = X(980), y = 286, R0 = 196, a = lin(t, S('c2') + 0.05, 0.4) * (1 - lin(t, S('c3') - 0.3, 0.25)); if (a <= 0) return; const can = a11sbtw('c2', 0, 0.42), z = io(t, c.z - 0.75, 1.1), e = mixN(mixN(3.7, 1.0, io(t, can, 0.7)), 3, io(t, a11sbtw('c2', 1, 0.42), 0.7)), m = mixN(17, 13, io(t, c.a, 6)), s = 2 * R0 / m, cm = cue('c2', 1) + 0.0;
  grp(a, () => {
    mag11(0, 0, 0, x, y, R0, () => {
      if (z < 0.75) grp(1 - lin(z, 0.35, 0.4), () => { const k = Math.exp(z * 3.2); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(-x, -y); street11(x - R0, y - R0, 2 * R0, 2 * R0, m, 0, 0, { dim: 0.1 }); ctx.restore(); const r = Math.min(R0 * 1.6, e * s * k); dot(x, y, r, rgba(C.star, 0.24)); circle(x, y, r, C.star, 6); dot(x, y, 8, C.star); });
      if (z > 0.35) grp(lin(z, 0.35, 0.4), () => { const q = mixN(0.35, 1, lin(z, 0.35, 0.65)), px = 2 * R0 / 8 * q; const g = ctx.createRadialGradient(x, y, 0, x, y, R0); g.addColorStop(0, '#4a4f49'); g.addColorStop(1, '#23272a'); ctx.fillStyle = g; ctx.fillRect(x - R0, y - R0, 2 * R0, 2 * R0); const rn = once11('a11sgr', () => { const r = prng(4); return Array.from({ length: 170 }, () => [r() * 2 - 1, r() * 2 - 1, r(), r()]); }); rn.forEach(([u, v, w, b]) => dot(x + u * R0, y + v * R0, 1 + 4 * w * q, b > 0.5 ? 'rgba(230,236,240,.20)' : 'rgba(0,0,0,.30)'));
        ctx.fillStyle = '#e3b84f'; ctx.fillRect(x - R0, y + 66, 2 * R0, 74); for (let i = -40; i <= 40; i++) { const w = x + i * px / 10; if (Math.abs(w - x) > R0) continue; line(w, y + 66, w, y + 66 + (i % 10 ? (i % 5 ? 14 : 22) : 34), '#3a2a08', i % 10 ? 2 : 4); } say(T('cm'), x, y + 122, 28, '#3a2a08', 'center', { shadow: 0 }); const r = 1.5 * px; dot(x, y - 20, r, rgba(C.star, 0.28)); circle(x, y - 20, r, C.star, 6); dot(x, y - 20, 13, '#c99a34'); circle(x, y - 20, 13, '#6d4e10', 3); });
    }, C.star);
    a11sout(t, c.k + 0.1, () => rise(t, a11sbtw('c2', 1, 0.62), () => { const w1 = T('within') + ' '; const n = w1 + T('3 m'); say(n, x, 538, fitText(n, 420, 84), C.star, 'center', { shadow: 30 }); }));
    if (t > c.z) rise(t, c.z + 0.1, () => a11sfit('1 to 2 cm', x, 538, 470, 92, C.star, 'center', { shadow: 30 })); if (z < 0.4 && t < c.k + 0.2) grp(1 - lin(t, a11sbtw('c2', 1, 0.5), 0.3), () => note11('aerial photograph', x, 514));
  });
}
/* c3 · the four systems over one real place, as a panorama from the ground: every point is a satellite above the horizon at one moment */
const A11SV = () => once11('a11sv', () => K11.visible(['gps', 'glo', 'gal', 'bds'], 20000, 32, 35, 6)), A11SSY = ['gps', 'glo', 'gal', 'bds'];
function a11sall(t) {
  a11skept('all', () => { skyBack(0, { key: 3 }); let g = ctx.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, 'rgba(8,16,48,.20)'); g.addColorStop(0.7, 'rgba(30,58,112,.55)'); g.addColorStop(1, 'rgba(196,142,110,.75)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 562); [[24, 60, '#1b2a48', 2.1], [6, 34, '#0e1830', 4.7]].forEach(([a, b, c, s]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 6) ctx.lineTo(x, 556 - a - b * (0.5 + 0.5 * Math.sin(x * 0.0042 * s + s)) * (0.6 + 0.4 * Math.sin(x * 0.013 + s * 3))); ctx.lineTo(W, H); ctx.closePath(); ctx.fill(); }); });
}
function a11sallTop(t) {
  const f = [0.23, 0.40, 0.60, 0.77].map((k) => a11sbtw('c3', 0, k)), sk = cue('c3', 1) - 0.3, me = [640, 468], b = lin(t, sk, 0.5); A11SV().forEach((s, i) => { const k = A11SSY.indexOf(s.sys), t0 = f[k] - 0.2 + (i % 9) * 0.045, p = lin(t, t0, 0.4); if (p <= 0) return; let da = ((s.az - 180 + 540) % 360) - 180; const x = 640 + da / 180 * 610, y = 456 - s.el / 90 * 392, col = K11.SYS[s.sys].col; if (b > 0) line(x, y, me[0], me[1], rgba(col, 0.26 * b), 2.5, [3, 9]); const z = 1 + 0.35 * Math.sin(a11sPI * lin(t, sk + 0.1 + (i % 7) * 0.04, 0.5)); sat11(x, y, 66 * (0.5 + 0.5 * eo3(p)) * z, Math.atan2(me[1] - y, me[0] - x), { col: col, a: p, glow: 1.5 }); });
  a11sph(me[0], me[1] + 8, 118); A11SSY.forEach((k, i) => { const p = u01(t, f[i] - 0.25, 0.4); if (p > 0) grp(p, () => pill11(K11.SYS[k].name, X([150, 424, 856, 1130][i]), 560, K11.SYS[k].col, { size: 46 })); }); note11('satellites enlarged', X(1236), 40, AL('right'));
}

/* ------------------------------------------------------------------ D · the problem turned round: the picture of b1, and every arrow in it changes direction */
function a11sturn(t) { const P = a11snavP(t, S('T3') - 0.6); return { P: P, me: P(G3.ll(32, 35)), v: A11S4(), q: A11S4().map((s) => P(s.W)) }; }
function a11sturnTop(t, g) {
  const f = cue('d1', 0) - 0.3, un = a11sbtw('d1', 0, 0.24), wh = a11sbtw('d1', 0, 0.62), df = cue('d1', 1) - 0.35, me = g.me, fl = io(t, f, 0.6), ord = [0, 1, 2].slice().sort((a, b) => g.v[a].range - g.v[b].range);
  if (t > un - 0.3) { const rho = (t - un + 0.2) * 11500; [0, 1].forEach((j) => { const q = rho - j * 24000; if (q > 0) wave11(g.P, 32, 35, Math.min(q, 27000), C.star, { a: 0.8 * (1 - lin(q, 20000, 6500)), w: 4 }); }); }
  g.q.forEach((q, k) => { const an = Math.atan2(me.y - q.y, me.x - q.x), a = k < 3 ? 1 : 1 - fl, col = mix(C.a, A11SK[k], fl); if (a <= 0) return; grp(a, () => { line(q.x, q.y, me.x, me.y, rgba(mix(C.a, C.star, fl), 0.34), 3, [3, 10]); for (let j = 0; j < 12; j++) { const t0 = S('T3') + 0.25 + k * 0.10 + j * 0.8, u = (t - t0) / 1.0; if (u > 0 && u < 1.2 && t0 < f - 0.55) pulse11(q.x + 34 * Math.cos(an), q.y + 34 * Math.sin(an), me.x, me.y, u, C.a, { len: 54, amp: 9, line: 0 }); const t1 = f + 0.35 + j * 0.9, w = (t - t1) / 1.05; if (w > 0 && w < 1.2) pulse11(me.x, me.y - 8, q.x + 34 * Math.cos(an), q.y + 34 * Math.sin(an), w, C.star, { len: 54, amp: 9, line: 0 }); }
    sat11(q.x, q.y, 128, an, { col: col }); if (fl > 0.4 && k < 3) grp(fl * 2 - 0.8, () => { const y = q.y - 60; dot(q.x, y, 25, 'rgba(7,12,28,.88)'); circle(q.x, y, 25, A11SK[k], 3); say('ABC'[k], q.x, y + 1, 32, A11SK[k], 'center', { shadow: 0 }); });
    if (fl < 1) grp(1 - clamp(fl * 1.6), () => a11stoks(q, 27).forEach(([x, y], i) => a11stok(i, x, y, 27, { t: t, ok: 1 }))); }); });
  const xa = X(204), yy = 340; [0, 1].forEach((i) => { const t0 = i ? wh : un, p = u01(t, f + 0.25 + i * 0.12, 0.55); if (p <= 0) return; const x = xa + SX(i ? 78 : -78); grp(p, () => { a11stok(i, mixN(me.x, x, p), mixN(me.y, yy, p), 58, { t: t, q: lin(t, t0, 0.35) }); }); }); const lp = lin(t, un, 0.35); if (lp > 0) grp(lp, () => a11sfit('transmitter: unknown', xa, 452, 350, 40, C.star));
  const aa = 1 - lin(t, f + 0.9, 0.3); if (t > f && aa > 0) grp(aa, () => arcArrow(me.x, 300, 200, 150, HE ? -0.4 : a11sPI + 0.4, HE ? -a11sPI + 0.4 : 2 * a11sPI - 0.4, C.star, 12, io(t, f, 0.8)));
  if (fl > 0) me11(me.x, me.y, t, { r: 11 }); else me11(me.x, me.y, t, { r: 9, col: C.a });
  const pp = u01(t, wh + 0.1, 0.45); if (pp > 0) { const w = 352, h = 262, x0 = RX(900, w), y0 = 330, PX = (q) => x0 + q, r0 = g.v[ord[0]].range, mx = g.v[ord[2]].range - r0, XX = (k) => PX(132 + 150 * (g.v[k].range - r0) / mx); grp(pp, () => { glass(x0, y0, w, h, { a: 0.90 }); a11sfit('arrival times', x0 + w / 2, y0 + 34, w - 40, 32, C.text); const gr = ctx.createLinearGradient(x0, 0, x0 + 116, 0); gr.addColorStop(0, rgba(C.d, 0.34)); gr.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = gr; ctx.fillRect(x0 + 2, y0 + 62, 116, h - 70); say('?', x0 + 34, y0 + 148, 76, C.d);
    ord.forEach((k, i) => { const y = y0 + 92 + i * 62, u = u01(t, wh + 0.3 + i * 0.2, 0.35); line(x0 + 70, y, x0 + w - 18, y, 'rgba(200,215,240,.30)', 4); if (u > 0) { ctx.save(); ctx.shadowColor = A11SK[k]; ctx.shadowBlur = 16 * K; dot(XX(k), y, 15 * u, A11SK[k]); ctx.restore(); say('ABC'[k], XX(k), y + 1, 22, '#0a1022', 'center', { shadow: 0 }); } });
    const d = u01(t, df, 0.4); if (d > 0) { line(XX(ord[0]), y0 + 92, XX(ord[0]), y0 + 230, rgba(C.star, 0.6 * d), 3, [4, 7]); [1, 2].forEach((i) => { const y = y0 + 92 + i * 62; glowLine(XX(ord[0]), y, XX(ord[i]) - 16, y, C.star, 9, d); }); } }); rise(t, df, () => a11sfit('differences', X(1076), 290, 360, 60, C.star, 'center', { shadow: 40 })); }
}
/* d2 · the map of topic 5: two moving receivers, a hyperbola for the time, a second curve for the frequency */
const A11SF = { A: [26, 12], B: [70, 10], P: [52, 46], V1: [7.4, 0], V2: [6.4, 3.6] };
function a11sline(t) { const M = view11(0, 0, W, H, 112, 50 - (HE ? -4 : 4), 31); chart11(M, 'open', { exact: 1, dim: 0.10 }); vignette(0.4); return M; }
function a11slineTop(t, M) {
  const c = [0, 1].map((k) => cue('d2', k) - 0.35), mv = a11sbtw('d2', 0, 0.40), s0 = S('d2') + 0.1, q = A11SF, X2 = (p) => [M.X(p[0]), M.Y(p[1])], a = X2(q.A), b = X2(q.B), p = X2(q.P), d = K11.dist(q.P, q.A) - K11.dist(q.P, q.B), L = 1 - 0.65 * lin(t, c[0] + 0.7, 0.4);
  hyper11(M, q.A, q.B, d, C.e, 9, { p: io(t, c[0], 1.0) }); const u2 = io(t, c[1] - (HE ? 0.45 : 0.1), 0.75); if (u2 > 0) fdoa11(M, q.A, q.V1, q.B, q.V2, q.P, C.c, 9, { p: u2 }); const u = u01(t, s0, 0.6); grp(L, () => { glowLine(p[0], p[1], mixN(p[0], a[0], u), mixN(p[1], a[1], u), rgba(C.a, 0.8), 4, 1, [4, 9]); glowLine(p[0], p[1], mixN(p[0], b[0], u), mixN(p[1], b[1], u), rgba(C.b, 0.8), 4, 1, [4, 9]); });
  [[a, C.a, 'A', q.V1], [b, C.b, 'B', q.V2]].forEach(([w, col, n, V], i) => { const z = lin(t, mv, 0.4); if (z > 0) glowArrow(w[0], w[1], w[0] + V[0] * M.s * 1.9 * z, w[1] + V[1] * M.s * 1.9 * z, col, 8, 1); sat11(w[0], w[1], 118, a11sHP, { col: col }); const tx = w[0] - 78, ty = w[1] - 14; dot(tx, ty, 25, 'rgba(7,12,28,.88)'); circle(tx, ty, 25, col, 3); say(n, tx, ty + 1, 32, col, 'center', { shadow: 0 }); });
  me11(p[0], p[1], t, { r: 13, found: u2 >= 1 ? 1 : 0 }); if (u2 >= 1) circle(p[0], p[1], 34, rgba(C.star, 0.6 + 0.4 * Math.sin(t * 5)), 5);
  const lx = X(196); rise(t, s0 + 0.15, () => a11sfit('time difference', lx, 300, 310, 42, C.e)); rise(t, c[0] + 0.1, () => a11shead('a hyperbola', lx, 372, 320, 104, C.e)); rise(t, c[1], () => a11sfit('frequency difference', X(1066), 484, 400, 46, C.c, 'center', { shadow: 40 })); rise(t, mv, () => a11sfit('moving receivers', HE ? 160 : 1096, 270, HE ? 250 : 300, 40, C.text)); note11('illustration', X(1236), 586, AL('right'));
}
/* d3 · one satellite, two jobs: it sends the time to the phone, and it passes on the burst of a beacon */
function a11stwo(t) { a11slimb('L4', 548, { lat: 36, lon: 5, skyKey: 2 }); a11sglow(640, 214, 420, C.star, 0.18 + 0.22 * lin(t, cue('d3', 1) - 0.3, 0.4)); const B = nav11({ dx: 0, dy: 214 - 360, scale: 0.62, rot: [0.06, 0.08 * Math.sin(t * 0.6), 0] }); return { b: B([0, -0.75, 0]), c: B([0, 0.05, 0]) }; }
function a11sdish(x, y, s, ang) {          // a ground antenna, s px across, pointing at ang
  ctx.save(); ctx.translate(x, y); const g = ctx.createLinearGradient(-s * 0.2, 0, s * 0.2, 0); g.addColorStop(0, '#d5deee'); g.addColorStop(1, '#66738f'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-s * 0.08, 0); ctx.lineTo(s * 0.08, 0); ctx.lineTo(s * 0.24, s * 0.85); ctx.lineTo(-s * 0.24, s * 0.85); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#46526e'; rrect(-s * 0.34, s * 0.82, s * 0.68, s * 0.12, s * 0.03); ctx.fill(); ctx.rotate(ang); const f = s * 0.42, R0 = s / 2, X0 = (h) => h * h / (4 * f) - s * 0.10; ctx.beginPath(); for (let i = -20; i <= 20; i++) { const h = R0 * i / 20; i > -20 ? ctx.lineTo(X0(h), h) : ctx.moveTo(X0(h), h); } for (let i = 20; i >= -20; i--) { const h = R0 * i / 20; ctx.lineTo(X0(h) - s * 0.05 * (1 - 0.5 * Math.abs(i) / 20) - s * 0.02, h); } ctx.closePath();
  const q = ctx.createLinearGradient(0, -R0, 0, R0); q.addColorStop(0, '#ffffff'); q.addColorStop(0.55, '#b9c5db'); q.addColorStop(1, '#5f6c89'); ctx.fillStyle = q; ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 14 * K; ctx.fill(); ctx.shadowBlur = 0; const fx = f - s * 0.10; line(X0(R0 * 0.8), R0 * 0.8, fx, 0, '#aab6cd', s * 0.022); line(X0(-R0 * 0.8), -R0 * 0.8, fx, 0, '#dfe6f3', s * 0.022); dot(fx, 0, s * 0.05, '#e8eefb'); ctx.restore(); return [x + fx * Math.cos(ang), y + fx * Math.sin(ang)];
}
function a11stwoTop(t, g) {
  const c = [0, 1].map((k) => cue('d3', k) - 0.3), nv = a11sbtw('d3', 1, 0.46), s0 = S('d3') + 0.0, bx = X(640), by = 498, dx = X(1060), px = X(220), b = [g.b.x, g.b.y + 8], lamp = [bx + 10, by - 60], an = Math.atan2(b[1] - 470, b[0] - dx); 
  const F = a11sdish(dx, 470, 116, an); beacon11(bx, by, 150, { on: flash11(t, s0, 0.9) }); rings11(bx - 24, by - 148, t, s0, C.star, { T: 0.9, sp: 150, rmax: 120, w: 5, a0: a11sPI, a1: 2 * a11sPI });
  const up = (t0) => { for (let j = 0; j < 8; j++) { const u = (t - t0 - j * 0.9) / 0.8; if (u > 0 && u < 1.25) pulse11(bx - 24, by - 150, b[0], b[1] + 24, u, C.star, { len: 58, amp: 11, w: 7, line: j ? 0 : 0.4 }); } }; up(s0 + 0.2); for (let j = 0; j < 7; j++) { const u = (t - c[1] - 0.15 - j * 0.9) / 0.9; if (u > 0 && u < 1.2) pulse11(b[0], b[1], F[0], F[1], u, C.star, { len: 62, amp: 11, w: 7, line: j ? 0 : 0.4 }); }
  rise(t, c[0], () => a11shead('Cospas-Sarsat', X(1010), 96, 480, 104, C.star)); const r = pop(t, c[1], 0.45); if (r.on) { circle(b[0], b[1] - 14, 46 + 5 * Math.sin(t * 6), C.star, 6); popAt(r, X(954), 296, () => pill11('repeater', X(954), 296, C.star, { size: 44 })); line(b[0] + SX(48), b[1] - 14, X(954) - SX(112), 292, rgba(C.star, 0.7), 4); } rise(t, c[1] + 0.4, () => a11sfit('ground station', X(1120), 384, 250, 34, C.text)); a11sfit('distress beacon', X(436), 520, 260, 38, C.star);
  const n = u01(t, nv, 0.5); if (n > 0) { grp(n, () => a11sph(px, 478, 172)); for (let j = 0; j < 5; j++) { const u = (t - nv - j * 0.55) / 0.85; if (u > 0 && u < 1.2) pulse11(b[0], b[1], px, 392, u, C.a, { len: 62, amp: 11, w: 7, line: j ? 0 : 0.4 }); } rise(t, nv + 0.25, () => a11sfit('the same satellite', X(222), 274, 370, 48, C.a)); a11sfit('navigation', px, 584, 260, 34, C.a); }
}
/* d4 · the equation, once from each side */
function a11sboth(t) { a11slimb('L5', 470, { lat: 30, lon: 38, skyKey: 7, sun: [0.1, 0.6, 0.75] }); }
function a11sbothTop(t) {
  const c = [0, 1, 2].map((k) => cue('d4', k) - 0.35), s0 = S('d4') + 0.05, p = u01(t, c[0] - 0.8, 0.6), y = 330; if (p > 0) { grp(p, () => { ctx.save(); ctx.translate(640, 104); ctx.scale(0.8 + 0.2 * p, 0.8 + 0.2 * p); a11sglow(0, 0, 330, '#1c2f66', 0.7); a11sform(0, 0, 142); ctx.restore(); }); } rise(t, c[0] + 0.05, () => pill11('the same equation', 640, 218, C.text, { size: 40 }));
  const side = (k, t0, name) => { const u = u01(t, t0, 0.55), x = X(k ? 958 : 322), col = k ? C.star : C.a, dv = [x, 488], n = k ? 3 : 4, S0 = Array.from({ length: n }, (_, i) => { const w = (i - (n - 1) / 2) * (k ? 172 : 148); return [x + w, 306 + (k ? 0.00090 : 0.00085) * w * w]; }), a = 0.62 + 0.38 * u; grp(a * lin(t, s0, 0.4), () => {
      S0.forEach(([sx, sy], i) => { const an = Math.atan2(dv[1] - 40 - sy, dv[0] - sx), e = [dv[0] - Math.cos(an) * 60, dv[1] - 34 - Math.sin(an) * 52], b = [sx + Math.cos(an) * 34, sy + Math.sin(an) * 34]; line(b[0], b[1], e[0], e[1], rgba(col, 0.45), 3, [3, 10]); if (u > 0) for (let j = 0; j < 12; j++) { const v = (t - t0 - 0.1 - i * 0.14 - j * 0.8) / 0.95; if (v > 0 && v < 1.25) k ? pulse11(e[0], e[1], b[0], b[1], v, col, { len: 44, amp: 9, line: 0 }) : pulse11(b[0], b[1], e[0], e[1], v, col, { len: 44, amp: 9, line: 0 }); } sat11(sx, sy, 112, an, { col: col }); });
      if (k) { beacon11(dv[0], dv[1] + 18, 116, { on: u > 0 ? flash11(t, t0, 0.8) : 0 }); if (u > 0) rings11(dv[0] - 18, dv[1] - 92, t, t0, C.star, { T: 0.8, sp: 130, rmax: 96, w: 4, a0: a11sPI, a1: 2 * a11sPI }); } else a11sph(dv[0], dv[1] + 8, 142); });
    rise(t, t0, () => { a11shead(name, x + SX(k ? 172 : -172), 556, 244, 88, col); }); };
  side(0, c[1], 'navigation'); side(1, c[2], 'locating'); const m = lin(t, c[1], 0.5); if (m > 0) glowLine(640, 262, 640, 262 + 320 * m, 'rgba(200,215,240,.45)', 3, 1, [4, 10]);
}

/* ------------------------------------------------------------------ E · back to the boat, with both devices on board */
const a11sM1 = () => view11(0, 0, W, H, 560, -118, -24);
function a11scoast(t) { const M = a11sM1(); chart11(M, 'sea', { exact: 1, dim: 0.22 }); lights11(M, -335, -40, 16, 1, 4); vignette(0.45); return M; }
function a11scoastTop(t, M) {
  const c = [0, 1, 2].map((k) => cue('e1', k) - 0.35), b = [M.X(0), M.Y(0)], x1 = M.X(-300), y = 526, p = io(t, c[0], 0.8); boatTop11(b[0], b[1], 74, -0.5 + 0.05 * Math.sin(t * 1.3), { glow: 0.8 }); if (t < c[1] + 0.3) grp(1 - lin(t, c[1], 0.3), () => pulse(b[0], b[1], t, C.star, 70));
  if (p > 0) { line(b[0], b[1] + 34, b[0], y - 18, 'rgba(255,255,255,.35)', 2, [3, 8]); line(x1, y - 90, x1, y - 18, 'rgba(255,255,255,.35)', 2, [3, 8]); brace11(x1, y, b[0], y, p, C.text); const w = (x1 + b[0]) / 2, z = lin(t, c[0] + 0.35, 0.35); if (z > 0) grp(z, () => { say(T('300 km'), w, y - 58, 92, C.star, 'center', { shadow: 44 }); }); }
  [[c[1], 712, C.a, 'GNSS receiver'], [c[2], 1112, C.star, '406 MHz']].forEach(([t0, x, col, s], k) => { const u = u01(t, t0, 0.5); if (u <= 0) return; const cy = 164, r = 124 * (0.7 + 0.3 * u); grp(clamp(u * 1.5), () => { mag11(b[0] + (k ? 16 : -16), b[1] - 6, 15, x, cy, r, () => { ctx.fillStyle = '#0d1a38'; ctx.fillRect(x - 140, 20, 280, 290); if (k) { rings11(x - 20, cy - 60, t, t0 + 0.2, C.star, { T: 0.8, sp: 90, rmax: 130, w: 4, a0: a11sPI, a1: 2 * a11sPI }); beacon11(x, cy + 34, 118, { on: flash11(t, t0 + 0.2, 0.8) }); } else { a11sph(x, cy + 8, 184); for (let j = 0; j < 3; j++) { const v = ((t - t0) * 0.9 + j / 3) % 1.1; pulse11(x - 70 + j * 70, cy - 124, x - 20 + j * 20, cy - 60, v, C.a, { len: 34, amp: 6, line: 0 }); } } }, col); pill11(s, x, cy + 142, col, { size: 40, ink: C.text }); }); });
}
function a11squiet(t) { const u = t - S('e2'); return sea11(t, { cam: [-7.4 + 0.25 * u, 6.6, 22 - 0.25 * u], look: [0, 3.2, 0], fov: 38, dusk: 0.10, lights: 0.9, wake: 0.25, arm: 0, man: true, hd: 0.30, moonlight: 0.7, moon: [0.9, 0.3, -0.3], skyKey: 5 }); }
function a11squietTop(t, g) {
  const c = [0, 1, 2].map((k) => cue('e2', k) - 0.35), m = g.B([0.6, 4.6, 0]), o = g.B([0.4, 1.6, 0]), lx = X(196), ly = 392, u0 = u01(t, S('e2') + 0.05, 0.5), rg = u01(t, c[2], 0.8);
  if (rg > 0) { const pts = Array.from({ length: 91 }, (_, i) => { const a = i / 90 * 2 * a11sPI, x = 5 * rg * Math.cos(a), z = 5 * rg * Math.sin(a), p = g.P([x, g.h(x, z) * 0.5 + 0.05, z]); return [p.x, p.y]; }); path11(pts, C.star, 0, { close: 1, fill: rgba(C.star, 0.10) }); grp(0.30, () => path11(pts.slice(45), C.star, 5, {})); path11(pts.slice(0, 46), C.star, 8, { glow: 22 }); }
  [[330, 92], [560, 62], [800, 62], [1030, 92]].forEach(([x, y], k) => { const t0 = c[1] + (k - 1.5) * 0.12, p = lin(t, t0, 0.4); if (p <= 0) return; const an = Math.atan2(m.y - y, m.x - x); line(x, y, m.x, m.y, rgba(C.a, 0.4 * p), 3, [3, 11]); for (let j = 0; j < 9; j++) { const u = (t - t0 - 0.1 - j * 0.7) / 0.9; if (u > 0 && u < 1.2) pulse11(x + 34 * Math.cos(an), y + 34 * Math.sin(an), m.x, m.y, u, C.a, { len: 56, amp: 10, line: 0 }); } sat11(x, y, 120, an, { col: C.a, a: p }); });
  grp(clamp(u0 * 1.4), () => { mag11(o.x, o.y, 14, lx, ly, 100, () => { ctx.fillStyle = '#0d1a38'; ctx.fillRect(lx - 110, ly - 110, 220, 220); a11sph(lx, ly + 4, 156); }, C.a); }); const n = lin(t, c[0], 0.4); if (n > 0) { const x = lx + SX(78), y = ly - 78; glowArrow(x, y, x + SX(70), y - 112, C.d, 11, eo3(n)); a11scross(x + SX(36), y - 58, 28, lin(t, c[0] + 0.3, 0.3), '#ffffff', 10); rise(t, c[0] + 0.15, () => a11sfit('transmits nothing', X(218), 540, 344, 48, C.d, 'center', { shadow: 40 })); }
  rise(t, c[1] + 0.15, () => a11sfit('at least 4 satellites', X(1040), 232, 420, 46, C.a, 'center', { shadow: 40 })); if (rg > 0.6) rise(t, c[2] + 0.3, () => a11sfit('a few meters', HE ? 200 : 1062, 540, HE ? 330 : 380, 76, C.star, 'center', { shadow: 44 })); note11('satellites enlarged', X(40), 592, AL('left'));
}
/* e3 · the beacon in his hand: nobody knows when it sent */
function a11shand(t) { const u = t - S('e3'); return sea11(t, { cam: [-3.6 + 0.10 * u, 3.0, 6.6 - 0.1 * u], look: [-0.5, 1.95, 0.3], fov: 34, lights: 0.25, wake: 0, arm: 1, sink: 0.5, lamp: flash11(t, S('e3') - 0.2, 0.9), moonlight: 1.1, dx: SX(-210), skyKey: 4 }); }
function a11shandTop(t, g) {
  const c = cue('e3', 0) - 0.4, x = X(960), L = g.lamp; rings11(L.x, L.y, t, S('e3') - 0.2, C.star, { T: 0.9, sp: 260, rmax: 420, w: 6 }); shade(0.45, 'end'); const s = pop(t, S('e3') + 0.35, 0.45); popAt(s, x, 260, () => stop11(x, 260, 138, t > c ? 0 : (t - S('e3')) * 0.4, { col: C.star, q: t > c ? 1 : 0 })); rise(t, c + 0.05, () => a11sfit('no known moment', X(1014), 498, 460, 72, C.star, 'center', { shadow: 40 }));
}
/* three Galileo satellites that the boat sees, with clearly different distances and directions (the choice of the opening) */
const A11S5 = () => once11('a11s5', () => {
  const L = K11.visible('gal', 0, K11.BOAT.lat, K11.BOAT.lon, 15), h = (s) => [Math.cos(s.el * D2R) * Math.sin(s.az * D2R), Math.cos(s.el * D2R) * Math.cos(s.az * D2R)]; let best = null, bv = -1; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) for (let k = j + 1; k < L.length; k++) {
    const q = [L[i], L[j], L[k]].sort((a, b) => a.range - b.range), u = q.map(h), a = [u[0][0] - u[1][0], u[0][1] - u[1][1]], b = [u[1][0] - u[2][0], u[1][1] - u[2][1]], cr = Math.abs(a[0] * b[1] - a[1] * b[0]) / (Math.hypot(...a) * Math.hypot(...b)), v = cr * Math.min(1, (q[1].range - q[0].range) / 500) * Math.min(1, (q[2].range - q[1].range) / 500) * Math.min(1, K11.sep(q[0], q[1]) / 40, K11.sep(q[1], q[2]) / 40, K11.sep(q[0], q[2]) / 40); if (v > bv) { bv = v; best = q; } } return best; });
const a11sB5 = () => a11sbtw('e3', 0, 0.62);
function a11sfind(t) {
  const s = A11S5(), t0 = a11sB5(), df = a11sbtw('e3', 1, 0.36), z = io(t, df - 0.3, 1.3), la = K11.BOAT.lat, lo = K11.BOAT.lon, P = globe11({ lat: la, lon: lo, tilt: 8, turn: -10 * (1 - z) + 0.5 * (t - df), d: mixN(15.2, 3.9, z), dx: SX(mixN(-215, -230, z)), dy: mixN(-34, -30, z), skyKey: 8, sun: [-0.4, 0.45, 0.85] }), cols = [C.a, C.b, C.c], sp = (s[2].range + 900) / (df - 0.5 - t0), rho = sp * (t - t0 - 0.1);
  wave11(P, la, lo, clamp(rho, 0, s[2].range * 1.2), C.star, { a: 1 - lin(rho, s[2].range, 3500) }); s.forEach((v, k) => { const h = rho > v.range ? Math.exp(-(rho - v.range) / sp * 1.6) : 0, q = P(v.W); if (h > 0.02) circle(q.x, q.y, 30 + 60 * (1 - h), rgba(cols[k], h * (1 - z)), 6); }); if (z < 0.98) grp(1 - z, () => sats11(P, s, { w: 104, cols: cols, tags: ['A', 'B', 'C'], size: 32 }));
  const c1 = io(t, df + 0.55, 0.8), c2 = io(t, df + 1.15, 0.8); if (c1 > 0) tdoaG11(P, s[0], s[1], la, lo, C.e, 9, { p: c1, span: 34 }); if (c2 > 0) fdoaG11(P, s[0], s[2], la, lo, C.c, 9, { p: c2, span: 34 }); const q = P(G3.ll(la, lo)); if (z > 0.4) boatTop11(q.x, q.y, 54 * z, -0.5, { glow: 1 }); else { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; dot(q.x, q.y, 8, C.star); ctx.restore(); } if (c2 >= 1) circle(q.x, q.y, 42, rgba(C.star, 0.6 + 0.4 * Math.sin(t * 5)), 5); return { q: q, df: df, t0: t0, z: z };
}
function a11sfindTop(t, g) {
  const x = X(1012), m = cue('e3', 2) - 0.35, k = a11sbtw('e3', 2, 0.42), n = cue('e3', 1) - 0.35, up = io(t, m - 0.1, 0.5); rise(t, n, () => a11sfit('3 satellites or more', X(1026), 74, 440, 46, C.text, 'center', { shadow: 40 })); [['time difference', C.e, g.df + 0.55], ['frequency difference', C.c, g.df + 1.15]].forEach(([s, col, t0], i) => rise(t, t0, () => a11sfit(s, x, mixN(236 + i * 78, 152 + i * 52, up), 460, mixN(52, 38, up), col, 'center', { shadow: 40 })));
  if (t > m) { rise(t, m, () => { stop11(X(860), 384, 84, 0.25 * io(t, m, 1.6), { col: C.star, wedge: 1 }); a11sfit('minutes', X(860), 520, 220, 48, C.star, 'center', { shadow: 40 }); }); }
  const u = u01(t, k, 0.5); if (u > 0) grp(clamp(u * 1.5), () => { const cx = X(1116), cy = 384, R0 = 108; mag11(g.q.x, g.q.y, 0, cx, cy, R0, () => { const M = view11(cx - R0, cy - R0, 2 * R0, 2 * R0, 12, 0, 0); chart11(M, 'sea', { dim: 0.2 }); const r = 3.4 * M.s * (0.6 + 0.4 * u); dot(M.X(0.9), M.Y(-0.7), r, rgba(C.star, 0.22)); circle(M.X(0.9), M.Y(-0.7), r, C.star, 5); boatTop11(cx, cy, 34, -0.5, { glow: 0.6 }); }, C.star); a11sfit('a few km', cx, 520, 250, 48, C.star, 'center', { shadow: 40 }); });
  if (g.z < 0.5) note11('satellites enlarged', X(1240), 586, AL('right'));
}
/* e4 · the geostationary satellite at its true distance: it stays where it is over the turning Earth, so its frequency stays too */
const A11SGO = { lon: 45, r: 42164 };
function a11sgeoS(t) {
  const P = globe11({ lat: 8, lon: -30, d: 17, fov: 35, dx: -440, dy: -70, sun: [0.6, 0.35, 0.8], skyKey: 9 }), E = K11.ecef(0, A11SGO.lon, A11SGO.r), W0 = K11.world(E), pts = Array.from({ length: 121 }, (_, i) => K11.world(K11.ecef(0, i * 3, A11SGO.r))); G3.path3(P, pts, 'rgba(200,215,245,.55)', 2.5, { back: 0.15, p: io(t, S('e4') - 0.1, 0.9) }); return { P: P, s: P(W0), b: P(G3.ll(K11.BOAT.lat, K11.BOAT.lon)) };
}
function a11sgeoSTop(t, g) {
  const c = [0, 1, 2].map((k) => cue('e4', k) - 0.35), no = a11sbtw('e4', 0, 0.34), mv = a11sbtw('e4', 0, 0.52), s = g.s, b = g.b, p = lin(t, S('e4') + 0.02, 0.4), an = Math.atan2(b.y - s.y, b.x - s.x); grp(p, () => { line(b.x, b.y, s.x, s.y, rgba(C.star, 0.4), 3, [3, 11]); for (let j = 0; j < 14; j++) { const u = (t - S('e4') - 0.15 - j * 0.85) / 0.9; if (u > 0 && u < 1.15) pulse11(b.x, b.y, s.x, s.y, u, C.star, { len: 62, amp: 11, line: 0 }); } sat11(s.x, s.y, 124, an, { col: C.b }); me11(b.x, b.y, t, { r: 9, q: t > no ? 1 : 0 }); });
  rise(t, c[0], () => a11sfit('geostationary', s.x - 62, s.y + 100, 300, 42, C.b, 'center', { shadow: 40 })); note11('distances to scale,', 40, 552, 'left'); note11('satellites enlarged', 40, 586, 'left');
  const u = u01(t, mv, 0.5); if (u > 0) grp(u, () => { const x0 = 800, w = 448, y0 = 40, h = 336; glass(x0, y0, w, h, { a: 0.86 }); a11sfit('frequency shift', x0 + w / 2, y0 + 36, w - 40, 34, C.text); const G = plot11({ x0: x0 + 34, y0: y0 + 72, x1: x0 + w - 30, y1: y0 + h - 34, xmin: -480, xmax: 480, ymin: -10500, ymax: 10500 }); G.frame([0]); const q = lin(t, mv + 0.15, 2.0); G.curve((v) => K11.doppler(v, 0, 400), rgba('#9fb0cf', 0.95), 5, { p: q, dash: [12, 9] }); if (q > 0.25) grp(lin(q, 0.25, 0.2), () => a11sfit('a low satellite', G.X(240), G.Y(6300), 200, 30, '#c3cfe6')); G.curve(() => 0, C.b, 10, { p: q }); if (q > 0) dot(mixN(G.X(-480), G.X(480), q), G.Y(0), 12, C.b); });
  rise(t, c[1], () => a11sfit('almost no Doppler', 1024, 440, 470, 58, C.star, 'center', { shadow: 40 })); const v = lin(t, c[2], 0.35); if (v > 0) { const gx = s.x - 150, gy = s.y - 176; grp(v, () => { sat11(gx, gy, 118, an, { a: 0.6 }); ctx.save(); ctx.setLineDash([9, 8]); circle(gx, gy, 66, rgba(C.d, 0.9), 4, [9, 8]); ctx.restore(); }); a11scross(gx, gy, 40, lin(t, c[2] + 0.15, 0.3), C.d, 9); rise(t, c[2] + 0.05, () => a11sfit('no second receiver', 1024, 532, 470, 58, C.d, 'center', { shadow: 40 })); }
}

/* ------------------------------------------------------------------ F · three things to take away; what was simplified; what comes next */
function a11scount(t) {
  const a = lin(t, S('T5') + 0.1, 0.35) * (1 - lin(t, S('f4') - 0.3, 0.25)); if (a <= 0) return; const k = t < cue('f1', 0) - 0.3 ? -1 : t < cue('f2', 0) - 0.15 ? 0 : t < cue('f3', 0) - 0.12 ? 1 : 2, w = 226; grp(a, () => { rrect(RX(14, w), 12, w, 64, 32); ctx.fillStyle = 'rgba(6,11,28,.80)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,215,255,.28)'; ctx.lineWidth = 2; ctx.stroke(); [0, 1, 2].forEach((i) => badge(i + 1, X(54 + i * 72), 44, i === k ? 26 : 20, C.star, i <= k)); });
}
function a11sone(t) { a11slimb('L6', 566, { lat: 26, lon: 45, skyKey: 3 }); }
function a11soneTop(t) {
  const o = cue('f1', 0) - 0.35, f = cue('f1', 1) - 0.35, li = a11sbtw('f1', 0, 0.44), pl = a11sbtw('f1', 1, 0.26), cl = a11sbtw('f1', 1, 0.66), z = io(t, f - 0.45, 0.8);
  a11sout(t, o + 0.05, () => rise(t, S('f1') - 0.1, () => a11shead('Three things to take away', 640, 300, 1100, 128))); if (t < o) return;
  const p0 = lin(t, o, 0.4), sx = X(mixN(196, 250, z)), sy = mixN(262, 176, z), sw = mixN(230, 122, z), px = X(mixN(1090, 640, z)), py = mixN(262, 330, z), ph = mixN(212, 184, z), a = 1 - lin(z, 0, 0.45);
  if (a > 0) grp(a * p0, () => { const xa = X(330), xb = X(1010), u = eio3(lin(t, o + 0.15, 1.5)), e = mixN(xa, xb, u); line(xa, 262, xb, 262, 'rgba(200,215,240,.25)', 6); glowLine(xa, 251, e, 251, C.e, 10); glowLine(xa, 273, e, 273, C.star, 10); dot(e, 262, 14, '#ffffff'); a11sglow(e, 262, 70, C.star, 0.7); count11((67.4 * u).toFixed(0) + (HE ? ' ' + T('ms') : ' ms'), '67 ' + T('ms'), X(670), 192, 60, C.e, 'center'); count11(thou11(20200 * u) + ' ' + T('km'), '20,200 ' + T('km'), X(670), 336, 60, C.star, 'center'); rise(t, o + 0.1, () => a11shead('time is distance', 640, 474, 900, 132, C.text)); });
  const S4 = [[250, 176], [500, 118], [780, 118], [1030, 176]]; if (z > 0) S4.forEach(([x, y], k) => { const q = k ? lin(t, f + (k - 1) * 0.16, 0.4) : z, X0 = k ? X(x) : sx, Y0 = k ? y : sy, an = Math.atan2(py - 40 - Y0, px - X0), col = A11SK[k]; grp(q, () => { const e = [px - Math.cos(an) * 70, py - 40 - Math.sin(an) * 60]; line(X0, Y0, e[0], e[1], rgba(col, 0.42), 3, [3, 10]); for (let j = 0; j < 9; j++) { const u = (t - f - 0.2 - k * 0.1 - j * 0.75) / 0.9; if (u > 0 && u < 1.2) pulse11(X0 + 34 * Math.cos(an), Y0 + 34 * Math.sin(an), e[0], e[1], u, col, { len: 50, amp: 9, line: 0 }); } }); if (k) sat11(X0, Y0, 122, an, { col: col, a: q }); });
  sat11(sx, sy, sw, mixN(HE ? a11sPI : 0, Math.atan2(py - 40 - sy, px - sx), z), { col: C.a, a: p0 }); grp(p0, () => a11sph(px, py, ph)); if (t > li && z < 0.6) grp(lin(t, li, 0.3) * (1 - lin(z, 0, 0.6)), () => ear11(px + SX(84), py - 20, 72, C.star));
  [[0, pl, 356, '3 for the place', C.star, [0, 1, 2]], [1, cl, 924, '1 for the clock', C.e, [3]]].forEach(([k, t0, x, s, col, from]) => { const p = pop(t, t0, 0.45), cx = X(x); if (!p.on) return; grp(p.a, () => from.forEach((i) => { const u = lin(t, t0, 0.5); if (u < 1) { const q = [i ? X(S4[i][0]) : sx, S4[i][1]]; dot(mixN(q[0], cx, eio3(u)), mixN(q[1], 440, eio3(u)), 13, A11SK[i]); } })); popAt(p, cx, 440, () => a11stok(k, cx, 440, 62, { t: t, ok: lin(t, t0 + 0.4, 0.3) })); from.forEach((i, n) => { if (t > t0 + 0.45) dot(cx + (n - (from.length - 1) / 2) * 34, 356, 11, A11SK[i]); }); rise(t, t0 + 0.05, () => a11sfit(s, cx, 548, 460, 52, col, 'center', { shadow: 40 })); });
}
/* the ring round the white car closes on a logarithmic ruler: 10 m .. 1 cm */
const a11sE2 = (t) => { const k = cue('f2', 1) - 0.2; return Math.exp(mixN(Math.log(5), Math.log(0.015), io(t, k + 0.75, 2.6))); };
function a11stwoS(t) {                     // the ring keeps its size and the picture closes in: from 90 m across to 27 cm across
  const e = a11sE2(t), R = 70, y = 236, m = W * e / R, g = clamp(Math.log(1.6 / e) / Math.log(1.6 / 0.25)), k = Math.max(1, 20 / m); if (g < 1) { const mm = Math.max(20, m); ctx.save(); ctx.translate(640, y); ctx.scale(k, k); ctx.translate(-640, -y); street11(0, 0, W, H, mm, 0, (H / 2 - y) * mm / W, { dim: 0.22 }); ctx.restore(); }
  if (g > 0) grp(g, () => { const q = Math.max(0.3, W * 0.015 / R / m), px = W / (m * 100), r = ctx.createRadialGradient(640, y, 60, 640, y, 760); r.addColorStop(0, '#4a4f49'); r.addColorStop(1, '#1b1f22'); ctx.fillStyle = r; ctx.fillRect(0, 0, W, H); once11('a11sgr2', () => { const p = prng(9); return Array.from({ length: 900 }, () => [p() * 2 - 1, p() * 2 - 1, p(), p()]); }).forEach(([u, v, w, b]) => { const X0 = 640 + u * 2150 * q, Y0 = y + v * 1300 * q; if (X0 > -9 && X0 < W + 9 && Y0 < H) dot(X0, Y0, 1 + 6 * w * w * q, b > 0.5 ? 'rgba(230,236,240,.20)' : 'rgba(0,0,0,.32)'); });
    if (g > 0.6) grp(lin(g, 0.6, 0.4), () => { const y1 = 372; ctx.fillStyle = '#e3b84f'; ctx.fillRect(0, y1, W, 84); const fine = lin(px, 14, 14), nn = lin(px, 32, 10); for (let i = -Math.ceil(6400 / px); i <= 6400 / px; i++) { if ((i % 10 && fine < 0.5) || (i % 100 && px < 11)) continue; const w = 640 + i * px / 10; line(w, y1, w, y1 + (i % 10 ? (i % 5 ? 14 : 22) : 34), '#3a2a08', i % 10 ? 2 : 4); } for (let i = -20; i <= 20; i++) { const w = 640 + i * px; if (nn > 0 && Math.abs(i) > (HE ? 1 : 0) && w > 20 && w < W - 20) grp(nn, () => say(String(i + 20), w, y1 + 58, 28, '#3a2a08', 'center', { shadow: 0 })); } say(T('cm'), 640, y1 + 58, 30, '#3a2a08', 'center', { shadow: 0 }); }); });
  vignette(0.45); return { e: e, R: R, y: y, g: g };
}
function a11stwoSTop(t, g) {
  const pa = a11sbtw('f2', 0, 0.36), ge = a11sbtw('f2', 0, 0.68), co = cue('f2', 1) - 0.3, nb = a11sbtw('f2', 1, 0.24), gl = a11sbtw('f2', 1, 0.44), x = 640, y = g.y, w0 = K11.wander(K11.SKY.spread, 1, t * 1.1), off = [w0[0] * 26, -w0[1] * 26], r = g.R * (1 + 0.18 * (lin(t, pa, 0.4) + lin(t, ge, 0.4)) - 0.36 * lin(t, co, 0.5)), col = mix(C.d, C.c, clamp(1 - Math.log(g.e / 0.015) / Math.log(5 / 0.015)));
  dot(x, y, r, rgba(col, 0.22)); ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 20 * K; circle(x, y, r, col, 7); ctx.restore(); me11(x + off[0], y + off[1], t, { r: 11, found: 1 }); if (g.g < 0.5) grp(1 - 2 * g.g, () => note11('aerial photograph', X(1240), 40, AL('right')));
  const w = 330, h = 224, y0 = 104, cards = [[pa, co, 40, 'the path', C.d, 0], [ge, co, 910, 'the geometry', C.d, 1], [nb, 1e9, 40, 'a nearby station', C.c, 2], [gl, 1e9, 910, 'a global network', C.c, 3]]; cards.forEach(([t0, t1, x1, s, c, n]) => { const u = u01(t, t0, 0.45) * (1 - lin(t, t1 - 0.05, 0.25)); if (u <= 0) return; const xx = RX(x1, w), cx = xx + w / 2; grp(u, () => { clipCard(xx, y0, w, h, () => { ctx.fillStyle = '#0a1430'; ctx.fillRect(xx, y0, w, h);
      if (n === 0) { ctx.save(); ctx.translate(xx, y0); air11(0, 0, w, h - 44, 50, { io: 1, tr: 0.7, cloud: 0, way: 1, wall: 1, sat: 0 }); ctx.restore(); } if (n === 1) { const a = K11.SKY.bunch; sky11(cx, y0 + 92, 78, a, { w: 40, north: 0 }); } if (n === 2) { a11sbase(cx - SX(74), y0 + 164, 128); a11sph(cx + SX(94), y0 + 122, 84); const v = ((t - t0) * 0.9) % 1.15; pulse11(cx - SX(34), y0 + 78, cx + SX(66), y0 + 112, v, C.c, { len: 34, amp: 6 }); }
      if (n === 3) { const P = globeStill('a11sg', cx, y0 + 88, 66, { cam: G3.mul(G3.ll(24, 20), 3.2), fov: 38 }); [[50, 9], [28, -16], [-26, 28], [32, 35], [60, 25], [-1, 37], [14, -17], [48, 38], [38, 24], [5, 10], [25, 55]].forEach(([a, b], i) => { const q = P(G3.ll(a, b)); if (!q.hid) { ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 10 * K; dot(q.x, q.y, 6 * lin(t, t0 + i * 0.05, 0.3), C.c); ctx.restore(); } }); } a11sfit(s, cx, y0 + h - 28, w - 30, 36, c); }, { edge: rgba(c, 0.9), lw: 2.5 }); }); });
  const xa = X(150), xb = X(1130), yb = 536, U = (v) => mixN(xa, xb, Math.log(10 / v) / Math.log(1000)), p = lin(t, S('f2') + 0.1, 0.4), mx = U(g.e); grp(p, () => { ctx.save(); rrect(80, 474, 1120, 122, 24); ctx.fillStyle = 'rgba(5,10,26,.78)'; ctx.fill(); ctx.restore(); const gr = ctx.createLinearGradient(xa, 0, xb, 0); gr.addColorStop(0, C.d); gr.addColorStop(0.5, C.star); gr.addColorStop(1, C.c); ctx.strokeStyle = gr; ctx.lineCap = 'round'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(xa, yb - 14); ctx.lineTo(xb, yb - 14); ctx.stroke(); [[10, '10 m'], [1, '1 m'], [0.1, '10 cm'], [0.01, '1 cm']].forEach(([v, s]) => { line(U(v), yb - 28, U(v), yb, C.text, 4); a11sfit(s, U(v), yb + 30, 140, 34, C.text); }); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 24 * K; dot(mx, yb - 14, 19, '#ffffff'); circle(mx, yb - 14, 19, col, 6); ctx.restore(); });
}
/* a point that runs along a hyperbola: its two distances change, their difference never does */
function a11sthree(t) { skyBack(t, { key: 5 }); }
function a11sthreeTop(t) {
  const c0 = S('f3') + 0.0, h = cue('f3', 1) - 0.4, A = [392, 288], B = [888, 288], c = 248, a = 148, b = Math.sqrt(c * c - a * a), M = [640, 288], at = (q, s) => [M[0] + (s || 1) * a * Math.cosh(q), M[1] + b * Math.sinh(q)], qm0 = 0.68, q = qm0 * Math.sin((t - c0) * 1.15 - 1.2), P = at(q), da = Math.hypot(P[0] - A[0], P[1] - A[1]), db = Math.hypot(P[0] - B[0], P[1] - B[1]), pr = u01(t, c0, 0.4), tr = Array.from({ length: 61 }, (_, i) => at(-qm0 + 2 * qm0 * i / 60)), hh = io(t, h, 0.6);
  grp(pr, () => { path11(tr, C.star, 5, { a: 0.35 + 0.65 * hh, dash: hh > 0.5 ? undefined : [6, 10], glow: 10 + 14 * hh }); if (hh > 0) path11(Array.from({ length: 61 }, (_, i) => at(-qm0 + 2 * qm0 * i / 60, -1)), C.star, 5, { p: hh, glow: 14 }); glowLine(P[0], P[1], A[0], A[1], C.a, 6); glowLine(P[0], P[1], B[0], B[1], C.b, 6); [[A, 'A', C.a], [B, 'B', C.b]].forEach(([p, n, col]) => { sat11(p[0], p[1], 104, a11sHP, { col: col }); const y = p[1] + 54; dot(p[0], y, 25, 'rgba(7,12,28,.88)'); circle(p[0], y, 25, col, 3); say(n, p[0], y + 1, 32, col, 'center', { shadow: 0 }); }); me11(P[0], P[1], t, { r: 13 }); });
  const k = 0.96, x0 = HE ? 926 : 354, d = 2 * a * k, y1 = 496, y2 = 550, Q = (v) => x0 + SX(v); rise(t, c0 + 0.35, () => { glass(300, 456, 680, 136, { a: 0.8 }); line(Q(16), y1, Q(da * k - 16), y1, C.a, 34); line(Q(16), y2, Q(db * k - 16), y2, C.b, 34); const v = db * k + 6; line(Q(v + 16), y2, Q(v + d - 16), y2, C.star, 34); a11sfit('difference', Q(v + d / 2), y2 + 1, d - 40, 30, '#2a1c02', 'center', { shadow: 0 }); line(Q(da * k + 3), y1 + 20, Q(da * k + 3), y2 - 20, rgba(C.star, 0.8), 3, [4, 6]); say('A', Q(-28), y1, 30, C.a); say('B', Q(-28), y2, 30, C.b); });
  rise(t, c0 + 0.1, () => a11shead('measure differences', 640, 74, 640, 104, C.text), -14); const tm = a11sbtw('f3', 0, 0.62), fr = a11sbtw('f3', 0, 0.86); a11sout(t, h + 0.05, () => { rise(t, tm, () => pill11('time', X(140), 240, C.e, { size: 48 })); rise(t, fr, () => pill11('frequency', X(1140), 240, C.c, { size: 48 })); });
  if (t > h) { rise(t, h, () => a11shead('a hyperbola', X(1118), 288, 290, 110, C.star)); const p = a11sbtw('f3', 1, 0.42); rise(t, p, () => { const x = X(150), y = 250; grp(0.75, () => path11(Array.from({ length: 41 }, (_, i) => { const v = -1 + i / 20; return [x + 92 * v, y + 80 - 150 * v * v]; }), C.d, 7, {})); a11sfit('a parabola', x, 398, 230, 46, C.d); a11scross(x, y + 24, 54, lin(t, p + 0.4, 0.35), C.d, 12); }); }
}
/* f4 · what was left out */
function a11ssimple(t) { skyBack(t, { key: 2 }); }
function a11ssimpleTop(t) {
  const c = [cue('f4', 0) - 0.2, cue('f4', 1) - 0.35, cue('f4', 2) - 0.35], w = 384, h = 396, y = 172; rise(t, S('f4') + 0.0, () => a11shead('What the chapter simplified', 640, 92, 1100, 108), -14); [0, 1, 2].forEach((k) => { const x = RX(36 + k * 412, w), t0 = k ? c[k] : a11sbtw('f4', 0, 0.30); if (t > S('f4') + 0.1) grp(lin(t, S('f4') + 0.1, 0.4), () => ghostCard(t, t0, x, y, w, h)); const u = u01(t, t0, 0.5); if (u <= 0) return; const cx = x + w / 2; ctx.save(); ctx.translate(0, 30 * (1 - u)); grp(clamp(u * 1.5), () => clipCard(x, y, w, h, () => {
      if (k === 0) { const M = view11(x, y, w, 290, 74, 50, 40); chart11(M, 'bay', { dim: 0.25 }); clip11(M, () => circles11(M, K11.BAY.T, K11.BAY.r, { w: 5, fill: 0.04 })); me11(M.X(K11.BAY.P[0]), M.Y(K11.BAY.P[1]), t, { found: 1, r: 10 }); }
      if (k === 1) { const cy = y + 146; globeStill('a11sid', cx, cy, 46, { cam: G3.mul(G3.ll(20, 30), 3.2), fov: 38 }); [0, 60, 120].forEach((an, i) => { const R0 = 132, ra = an * D2R, col = [C.a, C.c, C.e][i]; ctx.save(); ctx.translate(cx, cy); ctx.rotate(ra); ctx.strokeStyle = rgba(col, 0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, R0, 48, 0, 0, 7); ctx.stroke(); for (let j = 0; j < 8; j++) { const q = j / 8 * 2 * a11sPI + t * 0.25, X1 = R0 * Math.cos(q), Y1 = 48 * Math.sin(q); if (Math.sin(q) < 0 && Math.hypot(X1, Y1) < 46) continue; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 12 * K; dot(X1, Y1, 8, col); ctx.restore(); } ctx.restore(); }); }
      if (k === 2) { const v = a11sB45; K11.PARTS.forEach(([n, , col], i) => { const yy = y + 48 + i * 48, L = 262 * v[n] / 3.6 * eo3(lin(t, t0 + 0.15 + i * 0.07, 0.5)), xa = HE ? x + w - 34 : x + 34; glowLine(xa, yy, xa + SX(L), yy, col, 22); }); }
      ctx.fillStyle = 'rgba(8,14,34,.86)'; ctx.fillRect(x, y + 290, w, 110); const s = [['flat simulations'], ['ideal constellations'], ['a representative budget', 'not measured']][k]; a11sfit(s[0], cx, y + (s[1] ? 326 : 343), w - 36, 42, C.text); if (s[1]) rise(t, a11sbtw('f4', 2, 0.62), () => a11sfit(s[1], cx, y + 372, w - 40, 34, C.star), 10); }, { edge: 'rgba(200,214,240,.6)' })); ctx.restore(); });
}
/* f5 · a real picture, its real pixel values, and a smaller block that opens into the same picture */
const A11SPX = { x: 0.345, y: 0.455, w: 0.16, nx: 6, ny: 5, fx: 1096 / 2560, fy: 735 / 1440, q: 24 / 2560 };   // a harbour; the block is 24 x 20 of its pixels
const a11spix = () => once11('a11spix', () => { const im = IMG.port11, o = A11SPX, c = document.createElement('canvas'); c.width = o.nx; c.height = o.ny; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(im, im.width * o.fx, im.height * o.fy, im.width * o.q * o.nx / 6, im.width * o.q * o.ny / 6, 0, 0, o.nx, o.ny); const d = g.getImageData(0, 0, o.nx, o.ny).data; return Array.from({ length: o.nx * o.ny }, (_, i) => [d[i * 4], d[i * 4 + 1], d[i * 4 + 2]]); });
function a11snext(t) { a11slimb('L7', 566, { lat: 34, lon: 30, skyKey: 6 }); shade(0.2, 'all'); }
function a11snextTop(t) {
  const s0 = S('f5') + 0.0, im = cue('f5', 0) - 0.35, nu = a11sbtw('f5', 0, 0.42), sh = cue('f5', 1) - 0.25, sm = a11sbtw('f5', 1, 0.62), I = IMG.port11, o = A11SPX, pic = (x, y, w, h) => { ctx.save(); rrect(x, y, w, h, 14); ctx.clip(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(I, I.width * o.x, I.height * o.y, I.width * o.w, I.width * o.w * h / w, x, y, w, h); ctx.restore(); ctx.save(); rrect(x, y, w, h, 14); ctx.strokeStyle = 'rgba(220,232,255,.8)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); };
  rise(t, s0, () => say(T('Next chapter'), 640, 44, 34, C.star, 'center', { ls: HE ? 0 : '0.08em' }), -10); rise(t, s0 + 0.15, () => a11shead('Image processing and compression', 640, 116, 1140, 104), -14); const pw = 400, ph = 268, px = RX(44, pw), py = 214; rise(t, im - 0.35, () => pic(px, py, pw, ph));
  const cw = 62, ch = 54, gw = cw * o.nx, gh = ch * o.ny, gx = RX(494, gw), gy = 214, L = a11spix(), fx = px + pw * (o.fx - o.x) / o.w, fw = pw * o.q / o.w, fy = py + pw * (o.fy - o.y) / o.w * I.height / I.width, u = io(t, nu - 0.25, 0.55), sk = io(t, sh, 0.7), draw = (x, y, k, tx) => L.forEach(([r, g, b], i) => { const a = x + (i % o.nx) * cw * k, c = y + Math.floor(i / o.nx) * ch * k; ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')'; ctx.fillRect(a, c, cw * k + 0.6, ch * k + 0.6); if (tx > 0) { const v = Math.round(0.299 * r + 0.587 * g + 0.114 * b); grp(tx, () => { ctx.strokeStyle = 'rgba(8,14,34,.7)'; ctx.lineWidth = 2; ctx.strokeRect(a, c, cw * k, ch * k); say(String(v), a + cw * k / 2, c + ch * k / 2 + 1, 28, v > 135 ? '#0a1022' : '#f5f8ff', 'center', { shadow: 0 }); }); } });
  if (t > im) { const p = lin(t, im, 0.3); grp(p, () => { ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.strokeRect(fx, fy, fw, fw * 5 / 6); }); }
  if (u > 0) { const k = mixN(fw / gw, 1, u), x = mixN(fx, gx, u), y = mixN(fy, gy, u); const e = HE ? [fx, gx + gw] : [fx + fw, gx]; grp(u * 0.7, () => { line(e[0], fy, e[1], gy, C.star, 2.5); line(e[0], fy + fw * 5 / 6, e[1], gy + gh, C.star, 2.5); }); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 24 * K; ctx.fillStyle = '#0a1022'; ctx.fillRect(x, y, gw * k, gh * k); ctx.restore(); draw(x, y, k, lin(t, nu + 0.25, 0.4)); circle(0, 0, 0, C.star, 1); ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.strokeRect(x, y, gw * k, gh * k); }
  rise(t, nu + 0.2, () => a11sfit('numbers', gx + gw / 2, 526, 360, 44, C.star)); const bx = X(1076), k1 = 0.24; if (sk > 0) { const k = mixN(1, k1, sk), x = mixN(gx, bx - gw * k1 / 2, sk), y = mixN(gy, 250 - gh * k1 / 2, sk); ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 26 * K * sk; ctx.fillStyle = C.c; ctx.fillRect(x - 5, y - 5, gw * k + 10, gh * k + 10); ctx.restore(); draw(x, y, k, 1 - lin(sk, 0, 0.12)); }
  const q = u01(t, sm, 0.55); if (q > 0) grp(clamp(q * 1.5), () => { const w = 250 * (0.35 + 0.65 * q), h2 = w * ph / pw; pic(bx - w / 2, 400 - h2 / 2, w, h2); a11stick(bx + SX(125), 330, 26, true, lin(t, sm + 0.4, 0.35)); }); rise(t, sm + 0.2, () => a11sfit('the same picture', bx, 526, 340, 44, C.c)); rise(t, im, () => a11sfit('satellite picture', px + pw / 2, 526, 360, 34, C.ink2));
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({ init() { G3.init(); FX11.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); }, scenes(t) {
  let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), D = { d: 0.45 }, b3 = a11sB3(), c1 = a11sC1(), co = a11sCO(), e3 = a11sB5();
  scene(t, 0, S('a1') - 0.05, keep(a11stitle), use(a11stitleTop), { first: 1 });
  scene(t, S('a1') - 0.05, S('a2') - 0.12, keep(a11sfact), use(a11sfactTop), D);
  scene(t, S('a2') - 0.12, S('T1') + 0.02, a11swho, a11swhoTop, D);
  scene(t, S('T1') + 0.02, S('b2') - 0.05, keep(a11snav), use(a11snavTop), D);
  scene(t, S('b2') - 0.05, S('b3') - 0.05, keep(a11sbias), use(a11sbiasTop), D);
  scene(t, S('b3') - 0.05, b3, a11satom, a11satomTop, D);
  scene(t, b3, S('T2') + 0.1, a11stick2, a11stick2Top, D);
  scene(t, S('T2') + 0.1, c1, keep(a11sair), use(a11sairTop), D);
  scene(t, c1, S('c2') - 0.05, a11sgeo, a11sgeoTop, D);
  scene(t, S('c2') - 0.05, co.s, a11sref, a11srefTop, D);
  scene(t, co.s, co.k, keep(a11scont), use(a11scontTop), D);
  scene(t, co.k, S('c3') - 0.05, a11srtk, a11srtkTop, D);
  a11slensTop(t);
  scene(t, S('c3') - 0.05, S('T3') + 0.1, a11sall, a11sallTop, D);
  scene(t, S('T3') + 0.1, S('d2') - 0.05, keep(a11sturn), use(a11sturnTop), D);
  scene(t, S('d2') - 0.05, S('d3') - 0.05, keep(a11sline), use(a11slineTop), D);
  scene(t, S('d3') - 0.05, S('d4') - 0.05, keep(a11stwo), use(a11stwoTop), D);
  scene(t, S('d4') - 0.05, S('T4') + 0.1, a11sboth, a11sbothTop, D);
  scene(t, S('T4') + 0.1, S('e2') - 0.05, keep(a11scoast), use(a11scoastTop), D);
  scene(t, S('e2') - 0.05, S('e3') - 0.05, keep(a11squiet), use(a11squietTop), D);
  scene(t, S('e3') - 0.05, e3, keep(a11shand), use(a11shandTop), D);
  scene(t, e3, S('e4') - 0.05, keep(a11sfind), use(a11sfindTop), D);
  scene(t, S('e4') - 0.05, S('T5') + 0.1, keep(a11sgeoS), use(a11sgeoSTop), D);
  scene(t, S('T5') + 0.1, S('f2') - 0.05, a11sone, a11soneTop, D);
  scene(t, S('f2') - 0.05, S('f3') - 0.05, keep(a11stwoS), use(a11stwoSTop), D);
  scene(t, S('f3') - 0.05, S('f4') - 0.05, a11sthree, a11sthreeTop, D);
  scene(t, S('f4') - 0.05, S('f5') - 0.05, a11ssimple, a11ssimpleTop, D);
  scene(t, S('f5') - 0.05, S('END') + DD('END') + 1, a11snext, a11snextTop, D);
  a11srail(t); a11scount(t);
} });
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages(IMGS11)]); }; window.VIDEO = VIDEO;
