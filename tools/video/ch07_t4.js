/* Chapter 7, topic 4 summary video (the Sun and the Earth's magnetic field): the scenes, on hq.js, space3d.js and ch07_kit.js.
   Storyboard: courses/apollo/chapters/07-space-environment/videos/plan.md (ch07_t4), drawn in the look of hq.js. Names start with a74.
   Numbers: K7.t4 (arrival times, sunspots, the circle of a proton, the bubble). Pictures of space and graphs are never mirrored: the Sun is on the left,
   time and distance grow to the right. Words, cards and lists follow reading order.
   Directions. Every force comes from a74F(q, v, B) = q v x B in a right-handed frame (x right, y up, z to the viewer), and every path turns about -q B (a74turn),
   so a positive charge and an electron always circle to opposite sides. Field lines run from the south of the Earth to its north.
   Colours of the chapter's physics: velocity C.c green, field C.e violet, force C.star gold; positive charge C.b, negative C.a. The three waves of an eruption:
   X-rays C.ice, energetic particles C.d, plasma cloud C.b. */
'use strict';
Object.assign(DICT, {
  'Chapter 7 · Topic 4 · Summary': 'פרק 7 · נושא 4 · סיכום', "The Sun and the Earth's magnetic field": 'השמש והשדה המגנטי של כדור הארץ',
  'who sends the particles?': 'מי שולח את החלקיקים?', 'what stands in their way?': 'מה עומד בדרכם?',
  'plasma': 'פלזמה', 'a hot gas of charged particles': 'גז חם של חלקיקים טעונים', 'light': 'אור', 'solar wind': 'רוח השמש', 'eruptions': 'התפרצויות',
  'minutes': 'דקות', 'km/s': 'ק״מ בשנייה', 'about': 'בערך', 'all the time': 'כל הזמן',
  'a flare: X-rays': 'התלקחות: קרני X', 'energetic particles': 'חלקיקים אנרגטיים', 'a plasma cloud': 'ענן פלזמה', 'coronal mass ejection': 'פליטת מסה כלילית',
  'time since the eruption': 'הזמן מאז ההתפרצות', 'X-rays': 'קרני X', 'particles': 'חלקיקים', 'plasma cloud': 'ענן הפלזמה', 'within an hour': 'בתוך שעה', 'half a day to 4 days': 'חצי יום עד 4 ימים', '8.3 minutes': '8.3 דקות',
  '1 min': 'דקה', '10 min': '10 דקות', '1 hour': 'שעה', '1 day': 'יום', '4 days': '4 ימים', 'hours': 'שעות', 'days': 'ימים', 'hour': 'שעה',
  '150 million km': '150 מיליון ק״מ', '21 hours': '21 שעות', 'about 4 days': 'כ-4 ימים', 
  'no warning': 'אין אזהרה', 'seen only when they arrive': 'רואים אותן רק כשהן מגיעות', 'half a day and more': 'חצי יום ויותר',
  'a sunspot': 'כתם שמש', 'strong magnetic field': 'שדה מגנטי חזק', 'sunspots': 'כתמי שמש', 'about 11 years': 'כ-11 שנים', 'each month': 'בכל חודש', 'average over a year': 'ממוצע של שנה',
  'October 2024': 'אוקטובר 2024', 'November 2026': 'נובמבר 2026', 'falling': 'בירידה', 'cycle 25': 'מחזור 25', 'cycle 23': 'מחזור 23',
  'minimum': 'מינימום', 'peak': 'שיא', 'visible light': 'אור נראה', 'ultraviolet': 'אולטרה-סגול', 'hardly changes': 'כמעט לא משתנה', 'several times': 'פי כמה', 'hundreds of times': 'פי מאות', 'Space weather': 'מזג האוויר בחלל',
  'Storms only at the peak?': 'סערות רק בשיא?', 'the great storms': 'הסערות הגדולות', '2 years': 'שנתיים',
  'at rest': 'עומד', 'no force': 'אין כוח', 'moving': 'נע', 'a force': 'יש כוח', 'at right angles': 'ניצב לשניהם', 'velocity': 'מהירות', 'field': 'שדה', 'force': 'כוח',
  'The right-hand rule': 'כלל יד ימין', 'thumb': 'אגודל', 'fingers': 'אצבעות', 'out of the palm': 'מכף היד', 'positive charge': 'מטען חיובי', 'electron: reversed': 'אלקטרון: הפוך',
  'speed': 'מהירות', 'not faster': 'לא מהר יותר', 'not slower': 'לא לאט יותר', 'the force only turns': 'הכוח רק מסובב', 'A circle': 'מעגל', 'constant speed': 'מהירות קבועה',
  'mass': 'מסה', 'speed across the field': 'מהירות שניצבת לשדה', 'charge': 'מטען', 'field strength': 'עוצמת השדה', 'the field comes towards you': 'השדה יוצא אליכם',
  'half the circle': 'מעגל קטן פי 2', 'twice the field': 'שדה חזק פי 2',
  'a solar-wind proton': 'פרוטון של רוח השמש', 'nanotesla': 'ננו-טסלה', 'km': 'ק״מ', 'once every': 'סיבוב בכל', 'seconds': 'שניות', 'in real time': 'בזמן אמת',
  'A helix': 'סליל', 'around the field line': 'סביב קו השדה', 'not across the lines': 'לא חוצה קווים', 'along the lines': 'נע לאורכם',
  'the outer core': 'הגלעין החיצוני', 'liquid iron that flows': 'ברזל נוזלי שזורם', 'about 2,900 km down': 'כ-2,900 ק״מ בעומק', 'The dynamo': 'הדינמו', 'electric currents': 'זרמים חשמליים',
  'A dipole': 'דיפול', 'like a bar magnet': 'כמו מגנט מוט', 'spin axis': 'ציר הסיבוב', 'degrees': 'מעלות',
  'distance from the center, in Earth radii': 'המרחק מהמרכז, ברדיוסים של כדור הארץ', 'geostationary orbit': 'המסלול הגאוסטציונרי', 'times weaker': 'חלש פי', '8 times': 'פי 8', '27 times': 'פי 27', 'weaker': 'חלש יותר',
  'Magnetosphere': 'מגנטוספרה', 'Earth radii': 'רדיוסים של כדור הארץ', 'day': 'יום', 'night': 'לילה',
  'a fast, dense cloud': 'ענן מהיר וצפוף', 'outside the shield': 'מחוץ למגן', 'A geomagnetic storm': 'סערה גאומגנטית',
  'A shield, not a wall': 'מגן, לא קיר', 'light and X-rays': 'אור וקרני X', 'no charge: they pass': 'אין מטען: הם עוברים', 'along the field lines': 'לאורך קווי השדה', 'The aurora': 'הזוהר הצפוני',
  'THREE THINGS TO TAKE AWAY': 'שלושה דברים לקחת מהנושא', 'three waves': 'שלושה גלים', 'storms on the way down too': 'סערות גם בירידה', 'a tilted dipole': 'דיפול נטוי', 'turns the wind aside': 'מסיטה את הרוח',
  'trapped inside': 'נלכדו בפנים', 'Next topic': 'הנושא הבא', 'Radiation in space': 'קרינה בחלל'
});
const a74PI = Math.PI, a74K4 = K7.t4;

/* ------------------------------------------------------------------ tools */
const a74btw = (id, i, f) => mixN(cue(id, i), R[id].cues && R[id].cues[i + 1] !== undefined ? cue(id, i + 1) : E(id), f);     // a moment between two cue words
function a74glow(x, y, r, col, a) { if (a <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(0.4, rgba(col, a * 0.35)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
function a74poly(pts, col, w, o) { o = o || {}; if (pts.length < 2) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = ctx.lineCap = 'round'; if (o.dash) ctx.setLineDash(o.dash); if (o.glow !== 0) { ctx.shadowColor = col; ctx.shadowBlur = (o.glow || 9) * K; } ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.stroke(); ctx.restore(); }
/* a big number and its unit in words, in reading order; al is absolute. o: {k: size of the unit, about: 1, uc: colour of the unit} */
function a74val(n, u, x, y, size, col, al, o) {
  o = o || {}; const us = size * (o.k || 0.46), nn = o.about && HE ? 'כ-' + n : n, U = T(u), pre = o.about && !HE ? T('about') : '', nw = measure(nn, F.SN(size)), uw = measure(U, F.SN(us)), pw = pre ? measure(pre, F.SN(us)) + size * 0.2 : 0, g = size * 0.18, w = pw + nw + g + uw, L = al === 'left' ? x : al === 'right' ? x - w : x - w / 2, uy = y + size * 0.13;
  if (HE) { say(nn, L + w, y, size, col, 'right', { shadow: 22 }); say(U, L + uw, uy, us, o.uc || C.text, 'right', { shadow: 18 }); } else { if (pre) say(pre, L, uy, us, o.uc || C.text, 'left', { shadow: 18 }); say(nn, L + pw, y, size, col, 'left', { shadow: 22 }); say(U, L + pw + nw + g, uy, us, o.uc || C.text, 'left', { shadow: 18 }); } return w;
}
function a74ball(x, y, r, s, o) {                 // a charged particle: s = 1 positive, -1 negative
  o = o || {}; const col = o.col || (s > 0 ? C.b : C.a); ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = (o.glow === undefined ? r * 1.3 : o.glow) * K; const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(0.28, mix(col, '#ffffff', 0.35)); g.addColorStop(1, mix(col, '#000000', 0.34)); dot(x, y, r, g); ctx.restore();
  if (r > 5) { const k = r * 0.52, c = '#1a0d08'; line(x - k, y, x + k, y, c, r * 0.24); if (s > 0) line(x, y - k, x, y + k, c, r * 0.24); }
}
const a74note = (s, x, y, al) => say(T(s), x, y, 26, C.ink2, al || 'center', { w: 600 });
function a74lens(fx, fy, fr, cx, cy, r, fn, col) {  // a magnifier at (cx, cy) with lines from the small place it enlarges
  const a = Math.atan2(cy - fy, cx - fx) + a74PI / 2; ctx.save(); ctx.strokeStyle = 'rgba(243,240,231,.5)'; ctx.lineWidth = 2.5; [1, -1].forEach((s) => { ctx.beginPath(); ctx.moveTo(fx + s * fr * Math.cos(a), fy + s * fr * Math.sin(a)); ctx.lineTo(cx + s * r * Math.cos(a), cy + s * r * Math.sin(a)); ctx.stroke(); }); ctx.restore(); circle(fx, fy, fr, C.text, 3);
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.85)'; ctx.shadowBlur = 34 * K; dot(cx, cy, r, '#0a1228'); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip(); fn(); ctx.restore(); circle(cx, cy, r, col || '#dfe7f6', 6); circle(cx, cy, r - 5, 'rgba(5,10,24,.55)', 3);
}
function a74still(key, fn) { if (!STILL[key]) { const c = document.createElement('canvas'); c.width = Math.round(W * K); c.height = Math.round(H * K); const keep = ctx; ctx = c.getContext('2d'); ctx.setTransform(K, 0, 0, K, 0, 0); const r = fn(); ctx = keep; STILL[key] = { cv: c, r: r }; } return STILL[key]; }      // any drawing of a whole frame, made once
function a74put(cv, x, y, k, cx, cy) { ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(cv, x - (cx === undefined ? W / 2 : cx) * k, y - (cy === undefined ? H / 2 : cy) * k, W * k, H * k); ctx.restore(); }

/* a cloud of plasma on its way: a bright bent front to the right, threads and a paler body behind it. (x, y) = its front, s = its length in px */
let a74CL = null;
function a74cloud(x, y, s, t, a, o) {
  if (a <= 0) return; o = o || {}; if (!a74CL) {
    const w = 460, h = 520, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), im = g.createImageData(w, h), rn = prng(404), P0 = Array.from({ length: 4096 }, () => rn()), vn = (X1, Y1) => { const i = Math.floor(X1), j = Math.floor(Y1), f = X1 - i, q = Y1 - j, u = f * f * (3 - 2 * f), v = q * q * (3 - 2 * q), H1 = (m, n) => P0[((m & 63) * 64 + (n & 63)) & 4095]; return mixN(mixN(H1(i, j), H1(i + 1, j), u), mixN(H1(i, j + 1), H1(i + 1, j + 1), u), v); }, fb = (X1, Y1) => { let v = 0, m = 0.5; for (let k = 0; k < 5; k++) { v += m * vn(X1, Y1); X1 = X1 * 2.03 + 11.3; Y1 = Y1 * 2.03 + 4.7; m *= 0.5; } return v; }, ga = (d, r) => Math.exp(-d * d / (r * r));
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X1 = i / w * 1.14, Y1 = (j / h - 0.5) * 1.9, r = Math.hypot(X1, Y1), an = Math.atan2(Y1, X1), z = an / 1.05, n1 = fb(X1 * 4 + 3, Y1 * 4 + 9), n2 = fb(X1 * 11 + 20, Y1 * 11 + 5), ry = fb(an * 9 + 30, r * 1.6), en = 1 - clamp((Math.abs(z) - 0.62) / 0.40), e2 = en * en * (3 - 2 * en), Rf = Math.pow(Math.max(1 - 0.75 * z * z, 0.05), 0.5) * (0.93 + 0.12 * n1);
      const fr = (ga(r - Rf, 0.075) * (0.25 + 1.6 * n2 * n2 + 0.45 * ry) + 0.45 * ga(r - Rf * 0.84, 0.07) * ry) * e2, bo = r < Rf ? e2 * (0.10 + 1.15 * ry * ry * n1 + 0.25 * n2 * n2) * clamp((r - 0.10) / 0.45) : 0, co = ga(Math.hypot(X1 - 0.52, Y1 * 0.8), 0.17) * (0.15 + 1.2 * n2 * n2) * 0.8, v = Math.min(1.25, 1.25 * fr + bo + co), k = (j * w + i) * 4, wh = clamp(fr * 0.9 + 0.35 * n2 * n2);
      im.data[k] = 255; im.data[k + 1] = Math.round(mixN(118, 216, wh)); im.data[k + 2] = Math.round(mixN(38, 150, wh)); im.data[k + 3] = Math.round(255 * clamp(v)); }
    g.putImageData(im, 0, 0); a74CL = c;
  }
  const L = s * 1.14, hh = s * 1.9 * (o.sy || 1), k = 1 + 0.012 * Math.sin(t * 1.4); ctx.save(); ctx.globalAlpha *= a; ctx.globalCompositeOperation = 'lighter'; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(a74CL, x - s * 0.99 * k, y - hh * k / 2, L * k, hh * k); ctx.restore();
}
/* fronts of light: arcs of circles around (x, y) that travel outwards. d: distance of the first front, n more behind it at the gap g; half: half-angle */
function a74fronts(x, y, d, d0, n, g, half, col, w, a, dir) { ctx.save(); ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 12 * K; for (let i = 0; i <= n; i++) { const r = d - i * g; if (r < d0) break; ctx.globalAlpha = (a === undefined ? 1 : a) * Math.pow(1 - i / (n + 1), 1.3) * Math.min(1, (r - d0) / 40 + 0.25); ctx.strokeStyle = col; ctx.lineWidth = i ? w * 0.6 : w; ctx.beginPath(); ctx.arc(x, y, r, (dir || 0) - half, (dir || 0) + half); ctx.stroke(); } ctx.restore(); }
/* the solar wind from the Sun outwards, to all sides: charged grains with tails. (x, y, r): the Sun in px; v px a second */
const a74GR = (() => { const r = prng(88), o = []; for (let i = 0; i < 460; i++) o.push({ a: (r() * 2 - 1) * 1.35, u: r(), v: 0.75 + 0.5 * r(), s: r() < 0.5 ? 1 : -1, z: 0.7 + 0.6 * r() }); return o; })();
function a74stream(x, y, r, t, a, o) {
  if (a <= 0) return; o = o || {}; const L = o.L || 1350, v = o.v || 150, n = o.n || 300; ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const g = a74GR[i], d = (g.u * L + v * g.v * t) % L, q = r * 1.02 + d, c = Math.cos(g.a), s = Math.sin(g.a), X1 = x + q * c, Y1 = y + q * s; if (X1 > W + 20 || Y1 < -20 || Y1 > H + 20) continue; const al = a * Math.min(1, d / 50) * (1 - 0.35 * d / L), col = g.s > 0 ? C.b : C.a, T1 = 26 * g.z, gr = ctx.createLinearGradient(X1 - T1 * c, Y1 - T1 * s, X1, Y1); gr.addColorStop(0, rgba(col, 0)); gr.addColorStop(1, rgba(col, 0.75 * al)); ctx.strokeStyle = gr; ctx.lineWidth = 2.6 * g.z; ctx.beginPath(); ctx.moveTo(X1 - T1 * c, Y1 - T1 * s); ctx.lineTo(X1, Y1); ctx.stroke(); dot(X1, Y1, 3.1 * g.z, rgba(mix(col, '#ffffff', 0.55), al)); } ctx.restore();
}

/* ------------------------------------------------------------------ S · title: the Sun sends, the bubble stands in the way */
function a74title(t) {
  const b0 = at('s1', 0.60), b = io(t, b0, 1.2), sp = 4.41 + 0.03 * t, c = { cam: [0, 11, 47], look: [0, 0, 0], fov: 36, sun: [-1, 0, 0], spin: sp, dx: 330, dy: 74 }, P = G3.earth(c), F0 = (b > 0 && grp74(b, () => bubble7(c, P, { r0: 10, spin: sp, w: 2.6, lines: b }))) || sunFrame7(c.sun, axis7(sp));
  wind7(P, F0, t, { r0: 10 * Math.max(0.12, b), n: 330, from: 40, to: -24, b: 24, speed: 9, len: 1.6, w: 3 }); star7(40, 456, 262, t, { fl: 0.30 + 0.25 * Math.sin(t * 2.1), fa: 0.5, fd: 0.72 });
}
function grp74(a, fn) { let r; grp(a, () => { r = fn(); }); return r; }
function a74titleTop(t) {
  shade(0.75, 'top'); rise(t, 0.3, () => say(T('Chapter 7 · Topic 4 · Summary'), 640, 62, 32, C.star, 'center', { ls: '0.06em' })); rise(t, 0.5, () => head(T("The Sun and the Earth's magnetic field"), 640, 140, fit(T("The Sun and the Earth's magnetic field"), 1080, 100)));
  rise(t, at('s1', 0.24), () => pill7('who sends the particles?', 330, 560, C.b, { size: 38 })); rise(t, at('s1', 0.60), () => pill7('what stands in their way?', 940, 560, C.e, { size: 38 })); a74note('not to scale', 1236, 226, 'right');
}

/* ------------------------------------------------------------------ A · what the Sun sends */
/* the three things, numbered, over the scenes of rows a1 to a3 */
function a74three(t) {
  const c0 = cue('a1', 1) - 0.25, k = [cue('a2', 0) - 0.1, cue('a2', 1) - 0.15, S('a3') - 0.05], nm = ['light', 'solar wind', 'eruptions'], cl = [C.star, C.b, C.flare]; nm.forEach((s, i) => rise(t, c0 + i * 0.16, () => {
    const x = X(640 + (i - 1) * 340), w = 316, h = 70, on = io(t, k[i], 0.4), off = i < 2 ? io(t, k[i + 1], 0.4) : 0, hot = on * (1 - off); glass(x - w / 2, 30, w, h, { a: 0.86, r: 18, edge: hot > 0.5 ? C.star : undefined, lw: 1.5 + 2 * hot }); badge(i + 1, x + SX(-w / 2 + 40), 65, 22, C.star, on > 0.5); if (on > 0) grp(on * mixN(1, 0.7, off), () => say(T(s), x + SX(-w / 2 + 78), 66, fitText(T(s), w - 100, 38), hot > 0.5 ? C.star : C.text, AL('left'), { shadow: 0 })); }));
}
const a74SUN = (t) => { const u = io(t, cue('a1', 1) - 0.7, 1.1); return { x: mixN(340, 96, u), y: mixN(330, 352, u), r: mixN(246, 196, u), u: u }; };
const a74ERT = { x: 1140, y: 352, r: 56 };
function a74one(t) {
  skyBack(t, { key: 3 }); const s = a74SUN(t), w0 = cue('a2', 1) - 0.2, wind = lin(t, w0, 0.9), l0 = cue('a2', 0) - 0.05; if (wind > 0) a74stream(s.x, s.y, s.r, t, wind, { n: 420 }); star7(s.x, s.y, s.r, t, { fa: 0.6 });
  const e = lin(t, cue('a1', 1) - 0.3, 0.6); if (e > 0) grp(e, () => globeStill('a74e', a74ERT.x, a74ERT.y, a74ERT.r, { cam: [0.4, 1.1, 4.2], sun: [-1, 0.12, 0.35], spin: 4.2 }));
  const D = a74ERT.x - a74ERT.r - s.x, p = lin(t, l0, 2.3), fade = 1 - 0.75 * lin(t, w0, 0.5); if (t > l0) { const d = s.r + (D - s.r) * p; a74fronts(s.x, s.y, d, s.r, 6, 54, 0.62, C.starHot, 6, (1 - lin(t, l0 + 2.25, 0.5)) * fade); if (p >= 1) { const v = ((t - l0 - 2.3) * 300) % 90; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, a74ERT.x, H); ctx.clip(); a74fronts(s.x, s.y, s.r + (D - s.r) + v - 90 + 60, s.r, 9, 90, 0.5, C.starHot, 3.5, 0.42 * fade); ctx.restore(); } const hit = Math.exp(-Math.max(0, t - l0 - 2.25) * 2.2) * (p >= 0.97 ? 1 : 0); a74glow(a74ERT.x, a74ERT.y, 150, C.starHot, 0.8 * hit); } return { s: s, p: p, l0: l0, w0: w0 };
}
const a74PL = (() => { const r = prng(16), o = []; for (let i = 0; i < 46; i++) o.push({ s: i % 2 ? -1 : 1, x: r(), y: r(), a: r() * 6.3, v: i % 2 ? 0.55 + 0.35 * r() : 0.10 + 0.10 * r(), w: r() * 6.3 }); return o; })();
function a74plasma(cx, cy, r, t) {                // inside the Sun: positive ions and free electrons, all in motion
  const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, '#ff9a3c'); g.addColorStop(0.6, '#c94d10'); g.addColorStop(1, '#6b1f06'); dot(cx, cy, r, g); const L = 2 * r + 60; a74PL.forEach((p) => { const wr = (v) => ((v % L) + L) % L - L / 2, x = cx + wr(p.x * L + p.v * r * t * Math.cos(p.a) + 9 * Math.sin(t * 5 + p.w)), y = cy + wr(p.y * L + p.v * r * t * Math.sin(p.a) + 9 * Math.cos(t * 4 + p.w)); a74ball(x, y, p.s > 0 ? 17 : 11, p.s, { glow: 10, col: p.s > 0 ? '#ffd27a' : C.a }); });
}
function a74oneTop(t, st) {
  const c = cue('a1', 0) - 0.3, e = cue('a1', 1) - 0.55, u = u01(t, c, 0.6), a = 1 - lin(t, e - 0.1, 0.35), s = st.s; if (u > 0 && a > 0) grp(a * u, () => { const R0 = 178 * (0.5 + 0.5 * u), x = 880, y = 262; a74lens(s.x + 128, s.y - 40, 24, x, y, R0, () => a74plasma(x, y, R0, t)); });
  if (a > 0) grp(a, () => { rise(t, c + 0.1, () => head(T('plasma'), 880, 494, 92, C.star)); rise(t, c + 0.7, () => say(T('a hot gas of charged particles'), 880, 560, fitText(T('a hot gas of charged particles'), 620, 38), C.text)); });
  if (t > S('a2') - 0.1) { rise(t, st.l0, () => { const v = 8.3 * st.p; a74val(v.toFixed(1), 'minutes', 640, 196, 112, C.star, 'center'); }); rise(t, st.w0 + 0.15, () => grp(1 - lin(t, cue('a2', 2) - 0.3, 0.25), () => say(T('all the time'), 640, 520, 52, C.b, 'center', { shadow: 26 }))); rise(t, cue('a2', 2) - 0.15, () => a74val('400', 'km/s', 640, 520, 112, C.b, 'center', { about: 1 })); } rise(t, cue('a1', 1) + 0.2, () => a74note('not to scale', 1140, 446));
}
/* an eruption from close up: the flash and its X-rays, the fast particles, the cloud */
function a74burst(t) {
  skyBack(t, { key: 4 }); const x = 96, y = 372, r = 268, f = cue('a3', 0) - 0.1, p = cue('a3', 1) - 0.15, c = cue('a3', 2) - 0.25, fa = 0.36, fd = 0.80, fx = x + r * fd * Math.cos(fa), fy = y - r * fd * Math.sin(fa);
  star7(x, y, r, t, { fl: Math.max(0.0, lin(t, f, 0.15) - 0.62 * lin(t, f + 0.2, 1.6)), fa: fa, fd: fd, cm: t > c ? 1 + 2.75 * eo3(lin(t, c, 2.6)) : 0, cd: 0.04, cw: 0.62 });
  if (t > f) for (let i = 0; i < 3; i++) { const u = t - f - i * 0.34; if (u > 0) a74fronts(fx, fy, 30 + 900 * u, 30, 4, 26, 0.55, C.ice, 5, clamp(1.35 - u) * 0.95, -0.10); }
  if (t > p) { const rn = prng(5); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 70; i++) { const t0 = p + rn() * 2.6, sp = 520 + 260 * rn(), a0 = (rn() - 0.5) * 0.9, bend = 0.10 + 0.05 * rn(), u = t - t0; if (u <= 0) continue; const Q = (d) => [fx + d * Math.cos(a0 * 0.8 - bend * d / 500), fy + d * Math.sin(a0 * 0.8 - bend * d / 500) + d * 0.04], d = sp * u, q = Q(d), w = Q(Math.max(0, d - 46)); if (q[0] > W + 30) continue; const g = ctx.createLinearGradient(w[0], w[1], q[0], q[1]); g.addColorStop(0, rgba(C.d, 0)); g.addColorStop(1, rgba(C.d, 0.95)); ctx.strokeStyle = g; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(w[0], w[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); dot(q[0], q[1], 4.2, '#fff'); } ctx.restore(); }
}
function a74burstTop(t) {
  const x = X(1216), al = AL('right'), L = [['a flare: X-rays', C.ice, cue('a3', 0) - 0.1, 190], ['energetic particles', C.d, cue('a3', 1) - 0.15, 272]]; L.forEach(([s, col, t0, y]) => rise(t, t0, () => say(T(s), HE ? 1216 : 1216, y, 50, col, 'right', { shadow: 26 })));
  rise(t, cue('a3', 2) - 0.15, () => { say(T('a plasma cloud'), 1216, 362, 50, C.b, 'right', { shadow: 26 }); const s = T('coronal mass ejection'); say(s, 1216, 424, 38, C.text, 'right', { shadow: 26 }); });
}
/* one eruption, three arrivals: the clock runs on a logarithmic axis and all three travel by their true speeds */
const a74AX = { x0: 96, x1: 1188, y: 506, max: Math.log10(8640) }, a74tx = (min) => a74AX.x0 + (a74AX.x1 - a74AX.x0) * Math.log10(Math.max(1, min)) / a74AX.max;
const a74PT = [a74K4.tProton(100) / 60, 60], a74CT = [720, 5760], a74LT = a74K4.tLight / 60;       // minutes: first fast particles .. an hour; the cloud; light
const a74WAY = { x0: 176, x1: 1112, y: 214 };
function a74min(t) { const k = [[S('a4') + 0.35, 0], [cue('a4', 0) + 0.05, Math.log10(a74LT)], [cue('a4', 1) - 0.25, Math.log10(a74PT[0])], [cue('a4', 1) + 0.75, Math.log10(60)], [cue('a4', 2) + 0.15, Math.log10(720)], [E('a4') - 0.25, Math.log10(5760)]]; for (let i = 1; i < k.length; i++) if (t < k[i][0]) return Math.pow(10, mixN(k[i - 1][1], k[i][1], lin(t, k[i - 1][0], k[i][0] - k[i - 1][0]))) * (t < k[0][0] ? 0 : 1); return 5760; }
function a74waves(t, m, full) {                   // the way from the Sun to the Earth after m minutes
  const w = a74WAY, X1 = (f) => mixN(w.x0, w.x1, f), f0 = S('a4') + 0.3; line(w.x0, w.y, w.x1, w.y, 'rgba(243,240,231,.30)', 3, [4, 12]); const cf = m * 60 / a74K4.tCloud(2000), pf = m / a74PT[0], lf = m / a74LT;
  if (m > 0 && cf < 1.25) a74cloud(X1(Math.min(cf, 1.02)) + 26, w.y, 128 * (0.35 + 0.65 * Math.min(1, cf * 6 + 0.1)), t, Math.min(1, m / 3) * (1 - lin(cf, 1.02, 0.2)));
  star7(76, w.y, 104, t, { fl: Math.max(0, lin(t, f0, 0.15) - 0.7 * lin(t, f0 + 0.2, 1.5)), fa: 0.05, fd: 0.86 }); if (m > 0 && lf < 1.12) a74fronts(76, w.y, Math.min(X1(Math.min(1, lf)), w.x1) - 76, 104, 5, 20, 0.16, C.ice, 6, 1 - lin(lf, 1.0, 0.12)); globeStill('a74e', 1168, w.y, 54, { cam: [0.4, 1.1, 4.2], sun: [-1, 0.12, 0.35], spin: 4.2 });
  if (m > 0) { const rn = prng(21); for (let i = 0; i < 26; i++) { const e = 1 + 1.6 * rn() * rn(), g = (rn() - 0.5) * 60, f = pf / e; if (f > 1) continue; const x = X1(f), y = w.y + g * Math.sin(a74PI * Math.min(1, f + 0.12)) - 12 * Math.sin(a74PI * f); line(x - 22 * Math.min(1, f * 8), y, x, y, rgba(C.d, 0.7), 3.5); dot(x, y, 4.6, '#fff'); } }
  const ring = (a, c) => { if (a > 0 && a < 1) circle(1168, w.y, 56 + 50 * a, rgba(c, 1 - a), 5); }; ring(lin(lf, 1, 0.6), C.ice); ring(lin(pf, 1, 1.6), C.d); ring(lin(cf, 1, 1.2), C.b);
}
function a74axis(t, m, o) {                       // the time axis, its three marks and the needle
  o = o || {}; const A = a74AX, y = A.y; line(A.x0, y, A.x1 + 16, y, 'rgba(243,240,231,.75)', 5); [[1, '1 min'], [10, '10 min'], [60, '1 hour'], [1440, '1 day'], [5760, '4 days']].forEach(([v, s]) => { const x = a74tx(v); line(x, y - 9, x, y + 9, C.text, 4); say(T(s), x, y + 38, 28, C.ink2, 'center', { w: 600 }); });
  const bar = (a, b, col) => { const x0 = a74tx(a), x1 = a74tx(Math.min(b, Math.max(a, m))); if (m < a) return; ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 16 * K; ctx.fillStyle = col; rrect(x0 - 4, y - 11, Math.max(9, x1 - x0 + 8), 22, 11); ctx.fill(); ctx.restore(); }; bar(a74LT, a74LT, C.ice); bar(a74PT[0], a74PT[1], C.d); bar(a74CT[0], a74CT[1], C.b);
  if (o.needle !== false && m > 0) { const x = a74tx(m); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 14 * K; tri([x, y - 14], [x - 13, y - 38], [x + 13, y - 38], C.star); ctx.restore(); }
}
function a74marks(t) {                            // the names of the three arrivals over their places on the axis
  [['X-rays', '8.3 minutes', C.ice, a74tx(a74LT) - 8, cue('a4', 0) - 0.15], ['particles', 'within an hour', C.d, 596, cue('a4', 1) - 0.15], ['plasma cloud', 'half a day to 4 days', C.b, 1024, cue('a4', 2) - 0.1]].forEach(([a, b, col, x, t0]) => rise(t, t0, () => { say(T(a), x, 382, 40, col, 'center', { shadow: 20 }); say(T(b), x, 430, fitText(T(b), 330, 34), C.text, 'center', { shadow: 20 }); }));
}
function a74arrive(t) { skyBack(t, { key: 5 }); a74waves(t, a74min(t)); }
function a74arriveTop(t) {
  const m = a74min(t), h = m / 60, s = m < 59.5 ? [m < 9.95 ? m.toFixed(1) : String(Math.round(m)), 'minutes'] : h < 1.5 ? ['1', 'hour'] : h < 23.5 ? [String(Math.round(h)), 'hours'] : h < 36 ? ['1', 'day'] : [String(Math.round(h / 24)), 'days'];
  a74axis(t, m); a74marks(t); rise(t, S('a4') + 0.25, () => { say(T('time since the eruption'), 640, 48, 30, C.ink2, 'center', { w: 600 }); a74val(s[0], s[1], 640, 106, 76, C.star, 'center'); }); a74note('not to scale', 1236, 302, 'right');
}
/* two clouds leave together: 2,000 and 450 km/s over 150 million km, one clock */
const a74RC = { x0: 178, x1: 1118, a: 268, b: 464 };
function a74hrs(t) { const a = a74K4.tCloud(2000) / 3600, b = a74K4.tCloud(450) / 3600, t0 = S('a5') + 0.9, t1 = cue('a5', 0) + 0.05, t2 = Math.max(cue('a5', 1) - 0.55, t1 + 0.55), t3 = E('a5') - 1.0; return t < t2 ? a * lin(t, t0, t1 - t0) : mixN(a, b, lin(t, t2, t3 - t2)); }
function a74race(t) {
  skyBack(t, { key: 6 }); const h = a74hrs(t), q = a74RC, X1 = (f) => mixN(q.x0, q.x1, f), f1 = h * 3600 / a74K4.tCloud(2000), f2 = h * 3600 / a74K4.tCloud(450), t0 = S('a5') + 0.7, on = lin(t, t0, 0.5), k2 = io(t, cue('a5', 1) - 0.45, 0.4);
  [[q.a, C.b], [q.b, C.b]].forEach(([y, c], i) => { line(q.x0, y, q.x1, y, rgba(c, i ? 0.18 + 0.25 * k2 : 0.4), 3, [4, 12]); }); a74cloud(X1(Math.min(1, f1)) + 20, q.a, 124, t, on * (1 - lin(t, cue('a5', 0) + 0.25, 0.7))); a74cloud(X1(Math.min(1, f2)) + 20, q.b, 124, t, on * (0.42 + 0.58 * k2));
  star7(56, 346, 176, t, { fl: Math.max(0, lin(t, t0 - 0.2, 0.15) - 0.8 * lin(t, t0, 1.5)), fa: 0, fd: 0.88 }); globeStill('a74e2', 1186, 346, 92, { cam: [0.4, 1.1, 4.2], sun: [-1, 0.12, 0.35], spin: 4.2 });
  const r = lin(t, cue('a5', 0) + 0.05, 0.9), r2 = lin(t, E('a5') - 1.0, 0.9); if (r > 0 && r < 1) circle(1186, 346, 94 + 60 * r, rgba(C.b, 1 - r), 6); if (r2 > 0 && r2 < 1) circle(1186, 346, 94 + 60 * r2, rgba(C.b, 1 - r2), 6);
}
function a74raceTop(t) {
  const q = a74RC, c1 = cue('a5', 0), c2 = cue('a5', 1), y = 84, d0 = at('a5', 0.30); rise(t, d0, () => { glowArrow(640, y + 40, 212, y + 40, C.text, 4, u01(t, d0, 0.7)); glowArrow(640, y + 40, 1090, y + 40, C.text, 4, u01(t, d0, 0.7)); say(T('150 million km'), 640, y, 48, C.text, 'center', { shadow: 22 }); });
  rise(t, S('a5') + 0.8, () => a74val('2,000', 'km/s', 420, q.a - 58, 56, C.b, 'center', { k: 0.62 })); rise(t, c1 - 0.2, () => say(T('21 hours'), 800, q.a - 58, 84, C.star, 'center', { shadow: 30 })); rise(t, c2 - 0.35, () => a74val('450', 'km/s', 420, q.b - 58, 56, C.b, 'center', { k: 0.62 })); rise(t, c2 + 0.55, () => say(T('about 4 days'), 800, q.b - 58, 84, C.star, 'center', { shadow: 30 }));
  const h = a74hrs(t); rise(t, S('a5') + 0.8, () => { const s = String(Math.round(h)); a74val(s, 'hours', 640, 566, 46, C.text, 'center', { k: 0.62 }); });
}
/* the gap in time is the warning: the flash is seen when the X-rays are already here; the cloud is seen half a day before it comes */
function a74warn(t) {
  skyBack(t, { key: 7 }); const n = cue('a6', 0) - 0.15, h = cue('a6', 1) - 0.3, f = S('a6') + 0.35, x = 96, y = 300, r = 150, cl = lin(t, h - 0.4, 0.8), adv = 0.05 * Math.max(0, t - h), cx = 500 + 14 * Math.max(0, t - h);
  a74cloud(mixN(260, cx, eo3(cl)), y + 6, mixN(80, 210, eo3(cl)), t, cl); star7(x, y, r, t, { fl: Math.max(0, lin(t, f, 0.15) - 0.75 * lin(t, f + 0.3, 1.6)), fa: 0.05, fd: 0.86 });
  const u = lin(t, f + 0.1, n - f - 0.1), v = Math.max(0, t - n); if (t > f && u < 1) a74fronts(x, y, mixN(r, 930, u), r, 5, 26, 0.34, C.ice, 6, 1); if (v > 0) for (let i = 0; i < 2; i++) { const e = lin(v, i * 0.2, 0.9); if (e > 0 && e < 1) circle(1020, 296, 90 + 130 * e, rgba(C.ice, 1 - e), 5); }
  G3.sat({ cam: [3.4, 2.0, 8.6], fov: 34, q: G3.att(5, 0, 22 + 1.5 * (t - S('a6'))), sun: [-0.85, 0.5, 0.6], shine: 0.3, scale: 0.50, dx: 380, dy: -62 }); if (v > 0) a74glow(1020, 296, 260, C.ice, 0.75 * Math.exp(-v * 1.6)); return { cx: cx, y: y, h: h, n: n };
}
function a74warnTop(t, st) {
  const { h, n } = st; rise(t, n, () => { a74icoX(664 + SX(-measure(T('no warning'), F.SN(58)) / 2 - 38), 86, 24, C.d); say(T('no warning'), 664, 86, 58, C.d, 'center', { shadow: 26 }); a74val2('X-rays', 'seen only when they arrive', 640, 146); });
  const p = io(t, h + 0.15, 0.9); if (p > 0) { const x0 = st.cx + 22, x1 = 846, yy = 446; ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 14 * K; line(x0, yy - 34, x0, yy + 14, C.c, 5); line(x0, yy, mixN(x0, 1020, p), yy, C.c, 7); if (p > 0.95) line(1020, yy - 34, 1020, yy + 14, C.c, 5); ctx.restore(); } rise(t, h + 0.1, () => { say(T('half a day and more'), 770, 510, 58, C.c, 'center', { shadow: 26 }); say(T('plasma cloud'), 770, 566, 36, C.text, 'center', { shadow: 22 }); });
  a74note('not to scale', 60, 566, 'left');
}
function a74icoX(x, y, r, col) { ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 10 * K; line(x - r * 0.62, y - r * 0.62, x + r * 0.62, y + r * 0.62, col, 8); line(x + r * 0.62, y - r * 0.62, x - r * 0.62, y + r * 0.62, col, 8); ctx.restore(); }
function a74val2(a, b, x, y) { const A = T(a) + ':', B = T(b), wa = measure(A, F.SN(34)), wb = measure(B, F.SN(34)), w = wa + wb + 12; if (HE) { say(A, x + w / 2, y, 34, C.ice, 'right'); say(B, x + w / 2 - wa - 12, y, 34, C.text, 'right'); } else { say(A, x - w / 2, y, 34, C.ice, 'left'); say(B, x - w / 2 + wa + 12, y, 34, C.text, 'left'); } }

/* ------------------------------------------------------------------ B · sunspots and the solar cycle */
/* a sunspot from close up: a dark middle, threads around it, grains of hot gas outside. Drawn once, pixel by pixel */
let a74SP = null;
function a74spot() {
  if (a74SP) return a74SP; const n = 460, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), im = g.createImageData(n, n), r = prng(31), G = 30, pt = []; for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) pt.push([i + r() * 0.9, j + r() * 0.9, 0.75 + 0.35 * r()]);
  const P0 = Array.from({ length: 4096 }, () => r()), vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, q = y - j, u = f * f * (3 - 2 * f), v = q * q * (3 - 2 * q), h = (a, b) => P0[((a & 63) * 64 + (b & 63)) & 4095]; return mixN(mixN(h(i, j), h(i + 1, j), u), mixN(h(i, j + 1), h(i + 1, j + 1), u), v); };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const X1 = (x / n - 0.5) * 2, Y1 = (y / n - 0.5) * 2, d = Math.hypot(X1, Y1 * 1.12), an = Math.atan2(Y1 * 1.12, X1), wob = 0.05 * (vn(an * 2.2 + 20, 3) - 0.5) * 2 + 0.03 * (vn(an * 6 + 40, 7) - 0.5), gx = x / n * (G - 1), gy = y / n * (G - 1), ix = Math.floor(gx), iy = Math.floor(gy); let a = 9, b = 9, hh = 1; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const p = pt[clamp(iy + j, 0, G) * (G + 1) + clamp(ix + i, 0, G)], q = Math.hypot(p[0] - gx, p[1] - gy); if (q < a) { b = a; a = q; hh = p[2]; } else if (q < b) b = q; }
    const gran = clamp((b - a) * 2.6) * hh, um = 0.27 + wob, pe = 0.56 + wob * 1.5, fil = 0.5 * vn(an * 27 + 0.8 * vn(d * 9, an * 3), d * 5) + 0.5 * vn(an * 62, d * 9 + 5), kU = clamp((d - um) / 0.05), kP = clamp((d - pe) / 0.05); let v = mixN(0.035 + 0.05 * vn(x / 26, y / 26), 0.22 + 0.62 * fil * (0.75 + 0.5 * (d - um) / (pe - um)), kU); v = mixN(v, 0.50 + 0.50 * gran, kP); const k = (y * n + x) * 4;
    im.data[k] = Math.min(255, 60 * v + 262 * Math.pow(v, 0.75)); im.data[k + 1] = Math.min(255, 215 * Math.pow(v, 1.25)); im.data[k + 2] = Math.min(255, 105 * Math.pow(v, 1.9)); im.data[k + 3] = 255;
  }
  g.putImageData(im, 0, 0); return (a74SP = c);
}
function a74disc(x, y, r, n, seed) {             // the Sun in visible light with n spots, in two belts beside its equator
  ctx.save(); a74glow(x, y, r * 1.9, '#ffb347', 0.5); const g = ctx.createRadialGradient(x, y, r * 0.1, x, y, r); g.addColorStop(0, '#fff0b8'); g.addColorStop(0.55, '#ffd25e'); g.addColorStop(0.88, '#f59a2a'); g.addColorStop(1, '#d9701a'); dot(x, y, r, g); const q = prng(seed || 9); for (let i = 0; i < n; i++) { const lo = (q() * 2 - 1) * 1.25, la = (q() < 0.5 ? 1 : -1) * (0.12 + 0.42 * q()), px = Math.cos(la) * Math.sin(lo), py = Math.sin(la), cz = Math.cos(la) * Math.cos(lo), s = r * (0.025 + 0.055 * q() * q()); ctx.save(); ctx.translate(x + r * px, y - r * py); ctx.rotate(Math.atan2(-py, px)); ctx.scale(Math.max(0.25, cz), 1); dot(0, 0, s * 1.7, 'rgba(170,78,14,.75)'); dot(0, 0, s, '#2a1002'); ctx.restore(); } ctx.restore();
}
function a74spots(t) {
  const u = t - S('b1'); skyBack(t, { key: 8 }); const x = 330, y = 318, r = 262; star7(x, y, r, 0.6 * u, { act: 0.25 + 0.75 * io(t, cue('b1', 0) - 0.7, 0.8), cor: 0.9 }); return { x: x, y: y, r: r };
}
function a74spotsTop(t, s) {
  const c = cue('b1', 0) - 0.35, m = a74btw('b1', 0, 0.30), u = u01(t, c, 0.6), cx = 890, cy = 268, R0 = 196, k = 0.5 + 0.5 * u, w = 0.012 * (t - S('b1')); if (u > 0) grp(u, () => a74lens(s.x + s.r * (0.42 + 0.83 * w), s.y - s.r * 0.36, 34, cx, cy, R0 * k, () => { const z = 1.12 + 0.012 * (t - c); ctx.drawImage(a74spot(), cx - R0 * k * z, cy - R0 * k * z, 2 * R0 * k * z, 2 * R0 * k * z); }));
  const f = io(t, m, 1.0); if (f > 0) { ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const a = -a74PI / 2 + (i - 4) * 0.30, bx = cx + 40 * Math.sin((i - 4) * 0.5), by = cy + 10 * Math.cos((i - 4) * 0.7), L = 236 + 14 * Math.cos((i - 4) * 0.8), n = 30, pts = []; for (let j = 0; j <= n * f; j++) { const e = j / n; pts.push([bx + L * e * Math.sin((i - 4) * (0.10 + 0.24 * e)), by - L * e * Math.cos((i - 4) * (0.10 + 0.24 * e))]); } a74poly(pts, C.e, 4.5, { glow: 9 }); if (f > 0.6 && pts.length > 18) { const p = pts[17], q = pts[18]; grp(lin(f, 0.6, 0.3), () => chevron7(q[0], q[1], Math.atan2(q[1] - p[1], q[0] - p[0]), 13, C.e)); } } ctx.restore(); }
  rise(t, c + 0.2, () => head(T('a sunspot'), cx, 516, 84, C.star)); rise(t, m, () => say(T('strong magnetic field'), cx, 578, fitText(T('strong magnetic field'), 560, 42), C.e, 'center', { shadow: 22 }));
}
/* the graph of the sunspots. v: {x0, x1, y0, y1 (px), a, b (years), max} */
const a74XY = (v) => ({ x: (y) => v.x0 + (v.x1 - v.x0) * (y - v.a) / (v.b - v.a), y: (n) => v.y0 - (v.y0 - v.y1) * n / v.max });
const a74mon = (y) => (y - K7.SSN_Y0) * 12 - 0.5, a74yr = (m) => K7.SSN_Y0 + (m + 0.5) / 12;
const a74at = (y) => { const m = clamp(a74mon(y), 0, K7.SSN_S.length - 1), i = Math.floor(m), g = (k) => (K7.SSN_S[k] == null ? null : K7.SSN_S[k]), a = g(i), b = g(Math.min(i + 1, K7.SSN_S.length - 1)); return a == null ? null : b == null ? a : mixN(a, b, m - i); };
function a74graph(v, p, o) {                      // drawn up to the year p; o: {ticks: years between names, month: alpha of the monthly line, fill, w, axis}
  o = o || {}; const g = a74XY(v); ctx.save(); [0, 100, 200].forEach((n) => { if (n > v.max) return; line(v.x0, g.y(n), v.x1, g.y(n), n ? 'rgba(243,240,231,.16)' : 'rgba(243,240,231,.7)', n ? 2 : 4); if (o.axis !== false) say(String(n), v.x0 - 14, g.y(n), 28, C.ink2, 'right', { w: 600 }); });
  const st = o.ticks || 5; for (let y = Math.ceil(v.a / st) * st; y <= v.b + 0.01; y += st) { const x = g.x(y); line(x, v.y0, x, v.y0 + 9, C.text, 3); if (o.axis !== false) say(String(y), x, v.y0 + 32, 28, C.ink2, 'center', { w: 600 }); }
  ctx.beginPath(); ctx.rect(v.x0, 0, v.x1 - v.x0, H); ctx.clip(); const M = [], Q = []; for (let m = 0; m < K7.SSN.length; m++) { const y = a74yr(m); if (y < v.a - 0.2 || y > Math.min(p, v.b + 0.2)) continue; M.push([g.x(y), g.y(K7.SSN[m])]); if (K7.SSN_S[m] != null) Q.push([g.x(y), g.y(K7.SSN_S[m])]); }
  if (o.month !== 0) a74poly(M, rgba('#ffd9a0', o.month || 0.42), 2, { glow: 0 }); if (Q.length > 1) { const f = ctx.createLinearGradient(0, v.y1, 0, v.y0); f.addColorStop(0, rgba(C.b, 0.42)); f.addColorStop(1, rgba(C.b, 0.03)); ctx.fillStyle = f; ctx.beginPath(); ctx.moveTo(Q[0][0], v.y0); Q.forEach((q) => ctx.lineTo(q[0], q[1])); ctx.lineTo(Q[Q.length - 1][0], v.y0); ctx.closePath(); ctx.fill(); a74poly(Q, C.b, o.w || 6, { glow: 10 }); } ctx.restore(); return { g: g, M: M, Q: Q };
}
const a74V = [{ x0: 104, x1: 1236, y0: 526, y1: 150, a: 1986.2, b: 2027.4, max: 240 }, { x0: 104, x1: 1236, y0: 526, y1: 150, a: 2018.6, b: 2027.8, max: 240 }];
const a74vm = (A, B, u) => { const o = {}; Object.keys(A).forEach((k) => { o[k] = mixN(A[k], B[k], u); }); return o; };
const a74G0 = () => a74btw('b1', 0, 0.50);        // the graph takes the place of the spot when the number is mentioned
function a74cycle(t) { skyBack(t, { key: 9 }); }
function a74cycleTop(t) {
  const t0 = a74G0() + 0.1, z = io(t, S('b2') - 0.1, 1.1), v = a74vm(a74V[0], a74V[1], z), p0 = 1986.2 + 41 * lin(t, t0 + 0.1, cue('b1', 1) - t0 + 0.2), p = z > 0 ? 2027 : p0, G = a74graph(v, p, { ticks: z > 0.6 ? 1 : 5, month: mixN(0.30, 0.55, z), w: 6 }), g = G.g;
  rise(t, t0, () => grp(1 - lin(z, 0, 0.3), () => say(T('sunspots'), 104, 44, 34, C.b, 'left')));
  if (z < 0.4) { const yr = Math.min(p, 2026.3), n = a74at(yr) || 90, x = clamp(g.x(yr), 160, 1180), hx7 = g.x(yr); grp((1 - lin(z, 0, 0.3)) * lin(t, t0, 0.3), () => { a74disc(x, 82, 54, Math.round(n / 9), 9 + Math.floor(yr * 1.5)); line(x, 140, hx7, g.y(n) - 10, 'rgba(255,210,120,.5)', 2.5, [3, 9]); dot(hx7, g.y(n), 9, '#fff'); });
    const e = cue('b1', 1) - 0.2; if (t > e) grp(1 - lin(z, 0, 0.3), () => { const a = g.x(2008.96), b = g.x(2019.96), y = 226, q = u01(t, e, 0.6), m = (a + b) / 2; [a, b].forEach((x) => line(x, y - 18, x, 520, rgba(C.star, 0.65 * q), 3, [6, 9])); glowArrow(m, y, a + 2, y, C.star, 6, q); glowArrow(m, y, b - 2, y, C.star, 6, q); grp(q, () => say(T('about 11 years'), m, y - 46, 54, C.star, 'center', { shadow: 28 })); }); }
  if (z > 0.6) { const pk = a74K4.peak(3), c = cue('b2', 0) - 0.15, d = cue('b2', 1) - 0.3, x = g.x(pk[0]), y = g.y(pk[1]), l = K7.SSN.length - 1, lx = g.x(a74yr(l)), ly = g.y(K7.SSN[l]);
    rise(t, S('b2') + 0.5, () => head(T('cycle 25'), X(150), 84, 96, C.b, AL('left'))); rise(t, S('b2') + 0.9, () => { const kx = 150; line(kx, 192, kx + 54, 192, C.b, 7); say(T('average over a year'), kx + 70, 192, 28, C.ink2, 'left', { w: 600 }); line(kx, 236, kx + 54, 236, rgba('#ffd9a0', 0.8), 3); say(T('each month'), kx + 70, 236, 28, C.ink2, 'left', { w: 600 }); });
    rise(t, c, () => { ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 20 * K; dot(x, y, 12, C.star); ctx.restore(); line(x, y + 14, x, v.y0, rgba(C.star, 0.6), 3, [5, 9]); say('161', x - 62, 186, 104, C.star, 'right', { shadow: 30 }); say(T('October 2024'), x - 62, 106, 40, C.text, 'right', { shadow: 24 }); });
    const f = io(t, a74btw('b2', 0, 0.55), 1.3); if (f > 0) { const x1 = g.x(2025.35), y1 = g.y(178), x2 = g.x(2026.55), y2 = g.y(108); glowArrow(x1, y1, x2, y2, C.a, 7, f); grp(f, () => say(T('falling'), g.x(2026.15), g.y(172), 40, C.a, 'left', { shadow: 24 })); }
    rise(t, d, () => { ctx.save(); ctx.shadowColor = C.a; ctx.shadowBlur = 20 * K; dot(lx, ly, 12, C.a); ctx.restore(); const px = lx - 24; say('67', px - 30, ly + 14, 84, C.a, 'right', { shadow: 34 }); say(T('November 2026'), px - 30, ly + 72, 32, C.text, 'right', { shadow: 26 }); });
  }
}
/* three kinds of light, at the minimum and at the peak: the same Sun through three filters */
function a74uv(cx, cy, r, act) {                  // ultraviolet: violet, brighter with activity
  const s = a74still('a74uv', () => { star7(640, 360, 300, 3, { cor: 0.8 }); }); ctx.save(); ctx.filter = 'hue-rotate(238deg) saturate(1.1) brightness(' + mixN(0.42, 1.35, act).toFixed(2) + ')'; ctx.beginPath(); ctx.arc(cx, cy, r * 1.22, 0, 7); ctx.clip(); a74put(s.cv, cx, cy, r / 300); ctx.restore();
}
const a74XR = (() => { const q = prng(63), o = []; for (let i = 0; i < 15; i++) { const lo = (q() * 2 - 1) * 1.35, la = (i % 2 ? 1 : -1) * (0.16 + 0.42 * q()); o.push([Math.cos(la) * Math.sin(lo), Math.sin(la), 0.10 + 0.15 * q(), q() * 6.3]); } return o; })();
function a74xray(cx, cy, r, act, t) {             // X-rays: a dark ball; only the hot gas over the spots shines
  dot(cx, cy, r, '#060a14'); circle(cx, cy, r, rgba(C.ice, 0.22 + 0.30 * act), 3); a74glow(cx, cy, r * 1.6, C.ice, 0.32 * act); ctx.save(); ctx.globalCompositeOperation = 'lighter'; a74XR.forEach(([x, y, s, w], i) => { const a = i === 3 ? Math.max(0.16, act) : act * (0.8 + 0.2 * Math.sin(t * 3 + w)); if (a <= 0.02) return; const px = cx + r * x, py = cy - r * y, R0 = r * s * 2.1, g = ctx.createRadialGradient(px, py, 0, px, py, R0); g.addColorStop(0, rgba('#ffffff', a)); g.addColorStop(0.25, rgba('#cdeeff', 0.75 * a)); g.addColorStop(1, rgba('#4aa8e8', 0)); ctx.fillStyle = g; ctx.fillRect(px - R0, py - R0, 2 * R0, 2 * R0); ctx.strokeStyle = rgba('#d8f3ff', 0.7 * a); ctx.lineWidth = 2; for (let k = 1; k <= 3; k++) { ctx.beginPath(); ctx.ellipse(px, py, r * s * 0.32 * k, r * s * 0.42 * k, w, a74PI, 2 * a74PI); ctx.stroke(); } }); ctx.restore();
}
function a74light(t) { skyBack(t, { key: 10 }); }
function a74lightTop(t) {
  const xr = a74btw('b3', 1, 0.42), k = [cue('b3', 0) - 0.2, cue('b3', 1) - 0.2, xr], w0 = cue('b3', 2) - 0.25, col = [C.star, '#b28cff', C.ice], nm = ['visible light', 'ultraviolet', 'X-rays'], va = ['hardly changes', 'several times', 'hundreds of times'], act = 0.5 - 0.5 * Math.cos((t - S('b3')) * 2.0);
  grp(1 - lin(t, w0 - 0.2, 0.25), () => rise(t, S('b3') + 0.15, () => { const a = T('minimum'), b = T('peak'), y = 62; say(a, 640 + SX(-70), y, 50, C.ink2, AL('right')); glowArrow(640 + SX(-46), y, 640 + SX(46), y, C.text, 6); say(b, 640 + SX(70), y, 50, C.star, AL('left')); })); rise(t, w0, () => head(T('Space weather'), 640, 64, 112, C.star));
  nm.forEach((s, i) => { const x = X(226 + i * 414), w = 392, y = 124, h = 470; ghostCard(t, k[i], x - w / 2, y, w, h); rise(t, k[i], () => clipCard(x - w / 2, y, w, h, () => { [0, 1].forEach((j) => { const px = x + SX(j ? 94 : -94), py = y + 126, a = j ? 1 : 0, r = 74; ctx.save(); if (i === 0) a74disc(px, py, r, j ? 13 : 0, 14); else if (i === 1) a74uv(px, py, r, a); else a74xray(px, py, r, a, t); ctx.restore(); say(T(j ? 'peak' : 'minimum'), px, y + 238, 30, j ? C.star : C.ink2, 'center', { shadow: 0 }); });
      line(x - w / 2 + 26, y + 270, x + w / 2 - 26, y + 270, 'rgba(190,215,255,.25)', 1.5); say(T(s), x, y + 312, fitText(T(s), w - 40, 44), col[i], 'center', { shadow: 0 }); const bh = [44, 44, 44], bw = 300, bx = RX(x - bw / 2, bw), f = io(t, k[i] + 0.45, 0.9), full = i ? 1 : 1, lo = [0.995, 0.24, 0.006][i], x0 = HE ? x + bw / 2 : x - bw / 2, sg = HE ? -1 : 1;
      [[lo, 'rgba(182,190,204,.75)', y + 356], [full, col[i], y + 382]].forEach(([q, c, yy], n) => { const L = Math.max(3, bw * (n ? mixN(lo, q, f) : q)); ctx.fillStyle = c; rrect(sg > 0 ? x0 : x0 - L, yy, L, 18, 6); ctx.fill(); }); grp(lin(f, 0.5, 0.5), () => say(T(va[i]), x, y + 434, fitText(T(va[i]), w - 30, 44), C.text, 'center', { shadow: 0 })); }, { a: 0.72, edge: hx(col[i], '99') }), 50); });
}
/* the great storms of 2003: on the graph of cycle 23, two years after its peak */
const a74V3 = { x0: 104, x1: 1236, y0: 530, y1: 168, a: 1996.4, b: 2009.4, max: 240 };
function a74bolt(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.shadowColor = C.d; ctx.shadowBlur = 20 * K; ctx.rotate(0.15 * Math.sin(t * 1.2)); const k = s * (1 + 0.05 * Math.sin(t * 6)); ctx.fillStyle = C.d; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * a74PI, r = i % 2 ? k * 0.52 : k * (i % 4 ? 0.86 : 1); ctx.lineTo(r * Math.cos(a), r * Math.sin(a)); } ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0; dot(0, 0, k * 0.36, '#fff3ea'); ctx.restore(); }
function a74storm3(t) { skyBack(t, { key: 9 }); }
function a74storm3Top(t) {
  const u = t - S('b4'), c = cue('b4', 0) - 0.3, no = a74btw('b4', 0, 0.55), d = cue('b4', 1) - 0.25, y2 = a74btw('b4', 1, 0.62), G = a74graph(a74V3, 1996.4 + 13.2 * io(t, S('b4') - 0.2, 1.4), { ticks: 1, month: 0.4, w: 6 }), g = G.g, pk = a74K4.peak(1), x = g.x(pk[0]), y = g.y(pk[1]), sx = g.x(2003.83), sy = g.y(a74at(2003.83));
  rise(t, S('b4') + 0.4, () => say(T('cycle 23'), 124, 196, 38, C.b, 'left')); rise(t, c, () => { const s = T('Storms only at the peak?'), z = fit(s, 640, 84), w = head(s, 640, 70, z, t > no ? C.ink2 : C.text); strikeOut(640 - w / 2 - 14, 640 + w / 2 + 14, 74, io(t, no, 0.4)); });
  rise(t, S('b4') + 0.9, () => { dot(x, y, 11, C.star); line(x, y + 12, x, a74V3.y0, rgba(C.star, 0.6), 3, [5, 9]); say(T('peak'), x, y - 38, 42, C.star, 'center', { shadow: 24 }); });
  if (t > d - 0.4) { const p = u01(t, d - 0.3, 0.5), cx = 1080, cy = 196, R0 = 112 * (0.5 + 0.5 * p), k = t - d; grp(p, () => { a74lens(sx, sy, 20, cx, cy, R0, () => { star7(cx - 110, cy + 6, 88, t, { fl: Math.max(0.25, 1 - 0.5 * k), fa: 0.2, fd: 0.8, cm: 1 + 1.9 * eo3(lin(k, 0.1, 1.8)), cd: 0, cw: 0.62 }); }, C.d); }); grp(p, () => { a74bolt(sx, sy, 27, t); a74bolt(sx + 13, sy + 4, 18, t + 1); }); rise(t, d + 0.1, () => { say('2003', cx, 348, 64, C.d, 'center', { shadow: 26 }); say(T('the great storms'), cx, 398, 38, C.text, 'center', { shadow: 24 }); }); }
  const q = io(t, y2, 0.6); if (q > 0) { const yy = 486; line(sx, sy + 30, sx, a74V3.y0, rgba(C.d, 0.8), 3, [5, 9]); glowArrow(x, yy, mixN(x, sx - 3, q), yy, C.star, 7); grp(q, () => say(T('2 years'), (x + sx) / 2, yy - 38, 46, C.star, 'center', { shadow: 34 })); }
}

/* ------------------------------------------------------------------ C · the force on a moving charge */
const a74F = (s, v, B) => G3.mul(G3.cross(v, B), s);                                       // the direction of the force: q v x B
function a74turn(s, B, r, an) { const k = G3.mul(G3.unit(B), -s), c = Math.cos(an), n = Math.sin(an), x = G3.cross(k, r), d = G3.dot(k, r) * (1 - c); return [0, 1, 2].map((i) => r[i] * c + x[i] * n + k[i] * d); }      // the arm of the circle after the angle an: a charge s turns about -sB
const a74vel = (s, B, r) => G3.unit(G3.cross(G3.mul(G3.unit(B), -s), r));                  // the direction of motion at the arm r
function a74view(o) {                             // a camera for a small scene in space: P(world) -> {x, y, d, k: px of one unit there}
  const cam = o.cam, look = o.look || [0, 0, 0], f = G3.unit(G3.add(look, cam, -1)), r = G3.unit(G3.cross(f, [0, 1, 0])), u = G3.cross(r, f), k = 360 / Math.tan((o.fov || 36) * D2R / 2);
  const P = (v) => { const w = G3.add(v, cam, -1), d = G3.dot(w, f); return { x: 640 + (o.dx || 0) + k * G3.dot(w, r) / d, y: 360 + (o.dy || 0) - k * G3.dot(w, u) / d, d: d, k: k / d, hid: false }; }; P.o = o; return P;
}
function a74arr(P, from, dir, len, col, w, name, p) { const a = P(from), e = P(G3.add(from, dir, len * (p === undefined ? 1 : clamp(p)))), m = Math.max(1, Math.hypot(e.x - a.x, e.y - a.y)); glowArrow(a.x, a.y, e.x, e.y, col, w || 8); if (name && (p === undefined || p > 0.7)) text(name, e.x + 36 * (e.x - a.x) / m, e.y + 36 * (e.y - a.y) / m, col, 'italic 700 50px "STIX Two Text"'); return e; }
function a74sq(P, at0, u, v, s, col, a) { if (a <= 0) return; const q = [G3.add(at0, u, s), G3.add(G3.add(at0, u, s), v, s), G3.add(at0, v, s)].map(P); grp(a, () => a74poly(q.map((e) => [e.x, e.y]), col, 4, { glow: 5 })); }
function a74field(P, a, o) {                      // the lines of an even field that points up, with the plane of the motion under it
  o = o || {}; const y0 = o.y0 === undefined ? -1.5 : o.y0, y1 = o.y1 || 1.7, L = []; for (let i = -3; i <= 3; i++) for (let j = -2; j <= 2; j++) L.push([i * (o.gx || 1.45) + (j % 2 ? 0.6 : 0), j * (o.gz || 1.5)]); const D = P([0, 0, 0]).d; L.map(([x, z]) => ({ a: P([x, y0, z]), b: P([x, y1, z]), c: P([x, y1 * 0.62, z]) })).sort((m, n) => n.a.d - m.a.d).forEach((l) => { const k = clamp(1.25 - 0.13 * (l.a.d - D + 3)), al = a * mixN(0.16, 0.62, k); line(l.a.x, l.a.y, l.b.x, l.b.y, rgba(C.e, al), 3.2); chevron7(l.c.x, l.c.y, Math.atan2(l.b.y - l.a.y, l.b.x - l.a.x), 12, rgba(C.e, al * 1.3)); });
  if (o.plane !== 0) { const R0 = o.R || 3.6; ctx.save(); for (let i = -3; i <= 3; i++) { const k = i * R0 / 3, a0 = P([-R0, 0, k]), a1 = P([R0, 0, k]), b0 = P([k, 0, -R0]), b1 = P([k, 0, R0]); line(a0.x, a0.y, a1.x, a1.y, rgba(C.a, 0.13 * a), 1.6); line(b0.x, b0.y, b1.x, b1.y, rgba(C.a, 0.13 * a), 1.6); } ctx.restore(); }
}
function a74arc(P, s, B, C0, r0, a0, a1, col, w, o) { const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) * 16)), q = []; for (let i = 0; i <= n; i++) { const e = P(G3.add(C0, a74turn(s, B, r0, a0 + (a1 - a0) * i / n))); q.push([e.x, e.y]); } a74poly(q, col, w, o); }
const a74B0 = [0, 1, 0], a74R0 = 1.75, a74C0 = [0, 0, 0.9], a74r0 = [0, 0, -1.75];
/* c1: a charge at rest, the same charge in motion, and the three directions */
function a74rest(t) {
  skyBack(t, { key: 2 }); const m = cue('c1', 1) - 0.1, an = cue('c1', 2) - 0.2, P = a74view({ cam: [3.9, 2.9, 6.1], look: [0, 0.25, 0], fov: 36, dx: SX(196), dy: -24 }), u = lin(t, m + 0.15, an - m), th = -1.0 + 0.94 * (1 - Math.pow(1 - u, 1.6)) + 0.05 * Math.max(0, t - an), r = a74turn(1, a74B0, a74r0, th), p = G3.add(a74C0, r), v = a74vel(1, a74B0, r), F = a74F(1, v, a74B0); a74field(P, lin(t, S('c1') + 0.1, 0.8));
  const q = P(p), mv = io(t, m, 0.45), f = io(t, an, 0.6), bb = io(t, S('c1') + 0.9, 0.6); if (t > m) a74arc(P, 1, a74B0, a74C0, a74r0, -1.0, th, rgba(C.text, 0.75), 4, { dash: [4, 11], glow: 0 });
  a74arr(P, p, a74B0, 1.35, C.e, 9, 'B', bb); if (mv > 0) a74arr(P, p, v, 1.6, C.c, 9, 'v', mv); a74sq(P, p, v, a74B0, 0.30, C.text, f); a74sq(P, p, F, a74B0, 0.30, C.text, f); a74sq(P, p, v, F, 0.30, C.text, f); if (f > 0) a74arr(P, p, F, 1.5, C.star, 11, 'F', f); a74ball(q.x, q.y, 27, 1); return { q: q, m: m, an: an };
}
function a74restTop(t, st) {
  const x = X(70), L = AL('left'), r = cue('c1', 0) - 0.15, { m, an } = st; shade(0.35, 'start'); rise(t, r, () => { say(T('at rest'), x, 150, 44, C.ink2, L); say(T('no force'), x, 210, 58, C.text, L); });
  rise(t, m, () => { say(T('moving'), x, 310, 44, C.c, L); rise(t, m + 0.75, () => say(T('a force'), x, 370, 58, C.star, L)); }); rise(t, an + 0.2, () => { const s = T('at right angles'); say(s, x, 444, fitText(s, 420, 46), C.text, L); });
}
/* c2: a right hand in the same directions as c1. A body made of rounded parts, drawn once by following the light rays */
let a74HD = null;
function a74hand(o, x, y) {
  if (!a74HD) { const u = (v) => ({ value: v }), m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, blending: THREE.NoBlending, uniforms: { iP: u(new THREE.Matrix4()), cw: u(new THREE.Matrix3()), cp: u(new THREE.Vector3()) },
    vertexShader: 'uniform mat4 iP; uniform mat3 cw; varying vec3 D; void main(){ vec4 v = iP * vec4(position.xy, 1., 1.); D = cw * (v.xyz / v.w); gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `precision highp float; uniform vec3 cp; varying vec3 D;
      float cap(vec3 p, vec3 a, vec3 b, float ra, float rb){ vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0., 1.); return length(pa - ba * h) - mix(ra, rb, h); }
      float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
      float fin(vec3 p, vec3 a, vec3 b, vec3 c, vec3 r){ return smin(cap(p, a, b, r.x, r.y), cap(p, b, c, r.y * .985, r.z), .02); }
      float map(vec3 p){
        vec3 q = p - vec3(-.01, -.04, -.005); q.x /= mix(.90, 1.03, smoothstep(-.4, .4, p.y)); vec3 d = abs(q) - vec3(.29, .33, .035); float s = length(max(d, 0.)) + min(max(d.x, max(d.y, d.z)), 0.) - .115;
        s = smin(s, cap(p, vec3(.16, -.36, .07), vec3(.33, -.14, .08), .165, .13), .14); s = smin(s, cap(p, vec3(-.21, -.36, .05), vec3(-.27, .0, .035), .135, .115), .12);
        float f = fin(p, vec3(.29, .34, .0), vec3(.335, .70, .02), vec3(.355, 1.00, .085), vec3(.108, .100, .086));
        f = min(f, fin(p, vec3(.095, .38, .0), vec3(.115, .78, .02), vec3(.125, 1.12, .085), vec3(.112, .103, .088)));
        f = min(f, fin(p, vec3(-.10, .36, .0), vec3(-.115, .74, .02), vec3(-.12, 1.05, .085), vec3(.107, .098, .084)));
        f = min(f, fin(p, vec3(-.285, .29, .0), vec3(-.335, .59, .02), vec3(-.355, .83, .08), vec3(.094, .086, .073)));
        s = smin(s, f, .075); s = smin(s, fin(p, vec3(.24, -.26, .06), vec3(.62, -.09, .085), vec3(1.00, -.05, .085), vec3(.13, .112, .092)), .11);
        vec3 w = p; w.z *= 1.22; s = smin(s, cap(w, vec3(0., -.42, 0.), vec3(0., -.80, 0.), .225, .235), .13); float cf = max(length(w.xz) - .30 - .02 * smoothstep(-.8, -1.3, p.y), max(p.y + .74, -p.y - 1.42)) - .02; return min(s, cf);
      }
      vec3 nor(vec3 p){ vec2 e = vec2(.0012, 0.); return normalize(vec3(map(p + e.xyy) - map(p - e.xyy), map(p + e.yxy) - map(p - e.yxy), map(p + e.yyx) - map(p - e.yyx))); }
      void main(){
        vec3 rd = normalize(D), o = cp - vec3(.15, -.1, 0.); float b = dot(o, rd), h = b * b - dot(o, o) + 2.1; if (h < 0.) { gl_FragColor = vec4(0.); return; } h = sqrt(h); float t = -b - h, t1 = -b + h, near = 1.; bool hit = false;
        for (int i = 0; i < 90; i++) { float d = map(cp + rd * t); near = min(near, d / (t * .0011)); if (d < .0008) { hit = true; break; } t += d * .85; if (t > t1) break; }
        if (!hit) { gl_FragColor = vec4(0.); return; }
        vec3 p = cp + rd * t, n = nor(p), L1 = normalize(vec3(-.35, .75, .75)), L2 = normalize(vec3(.9, .25, .1)); float sh = 1., tt = .03; for (int i = 0; i < 18; i++) { float d = map(p + n * .01 + L1 * tt); sh = min(sh, 9. * d / tt); tt += clamp(d, .02, .12); } sh = clamp(sh, 0., 1.);
        float ao = clamp(1. - 2.4 * ((.05 - map(p + n * .05)) + .5 * (.12 - map(p + n * .12))), 0., 1.); bool cuff = p.y < -.735;
        float palm = smoothstep(-.05, .45, n.z) * (cuff ? 0. : 1.), jt = 0.; if (p.y > .30) { float y = p.y - (abs(p.x) > .24 && p.x < 0. ? -.10 : 0.); jt = exp(-pow((y - .60) / .012, 2.)) + exp(-pow((y - .85) / .012, 2.)); } if (p.x > .5) jt = exp(-pow((p.x - .66) / .014, 2.));
        vec3 back = vec3(.86, .89, .95), pad = vec3(.36, .47, .68), al = cuff ? mix(vec3(.80, .83, .90), vec3(.95, .62, .22), smoothstep(-.800, -.795, p.y)) : mix(back, pad, palm); al *= 1. - .35 * jt;
        float dif = max(dot(n, L1), 0.) * sh, fil = max(dot(n, L2), 0.), rim = pow(1. - max(dot(n, -rd), 0.), 3.), sp = pow(max(dot(reflect(rd, n), L1), 0.), 24.) * sh;
        vec3 c = al * (vec3(1.05, .98, .88) * dif * 1.05 + vec3(.22, .30, .48) * .85 * ao + vec3(.25, .32, .5) * fil * .5) + sp * .18 + rim * vec3(.35, .50, .85) * .55 * ao; c = c / (1. + .25 * c); gl_FragColor = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.05)), 1.);
      }` }), sc = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; sc.add(q); a74HD = { m: m, sc: sc, cam: new THREE.PerspectiveCamera(35, W / H, 0.01, 100) }; }
  const s = a74still('a74hand', () => { const H1 = a74HD, U = H1.m.uniforms; FX7.aim(H1.cam, Object.assign({}, o, { dx: 0, dy: 0 })); U.cp.value.copy(H1.cam.position); U.iP.value.copy(H1.cam.projectionMatrixInverse); U.cw.value.setFromMatrix4(H1.cam.matrixWorld); FX7.model(H1.sc, H1.cam); }); ctx.drawImage(s.cv, x, y, W, H);
}
const a74RS = () => Math.min(0.75, (cue('c2', 1) - cue('c2', 0) - 0.9) / 4);            // seconds between the three lines of the rule
function a74rule(t) {
  skyBack(t, { key: 2 }); const c = cue('c2', 0) - 0.15, n = cue('c2', 1) - 0.15, o = { cam: [3.7, 1.9, 5.3], look: [0.25, 0.42, 0], fov: 38, dx: SX(196), dy: -22 }, P = a74view(o), e = io(t, n, 0.7), s = t < n + 0.35 ? 1 : -1, V = [1, 0, 0], F = a74F(s, V, a74B0), k = [0, 1, 2].map((i) => io(t, c + 0.3 + (i + 0.5) * a74RS(), 0.5)), f = Math.min(k[2], s > 0 ? 1 - io(t, n - 0.05, 0.4) : io(t, n + 0.35, 0.5));
  a74field(P, 0.55, { plane: 0, y0: -1.3, y1: 1.6 }); const fo = [0.02, -0.02, 0.17], Fa = () => { if (f > 0.02) a74arr(P, F[2] > 0 ? fo : [0.02, -0.02, -0.12], F, F[2] > 0 ? 1.75 : 2.1, C.star, 13, 'F', f); }; if (F[2] < 0) Fa(); a74hand(o, o.dx, o.dy);
  a74arr(P, [0.98, -0.05, 0.10], V, 1.15, C.c, 11, 'v', k[0]); a74arr(P, [0.12, 1.10, 0.09], a74B0, 0.72, C.e, 11, 'B', k[1]); if (F[2] > 0) Fa(); const q = P(fo); if (s < 0) a74ball(q.x, q.y, 25, -1); else a74ball(q.x, q.y, 27, 1); return { c: c, n: n, k: k, P: P };
}
function a74ruleTop(t, st) {
  const { c, n } = st, x = X(70), L = AL('left'); shade(0.35, 'start'); rise(t, c, () => head(T('The right-hand rule'), x, 104, fit(T('The right-hand rule'), 520, 92), C.text, L)); const col = [C.c, C.e, C.star], a = ['thumb', 'fingers', 'out of the palm'], b = ['velocity', 'field', 'force'];
  a.forEach((s, i) => rise(t, c + 0.25 + (i + 0.5) * a74RS(), () => { const y = 206 + i * 62, w = say(T(s) + ':', x, y, 38, C.text, L, { w: 600 }); say(T(b[i]), x + SX(w + 14), y, 42, col[i], L); })); const y = 452; grp(1 - lin(t, n, 0.25), () => rise(t, c + 0.25 + 3 * a74RS(), () => { a74ball(x + SX(22), y, 22, 1); say(T('positive charge'), x + SX(60), y + 1, 46, C.b, L); })); rise(t, n + 0.1, () => { a74ball(x + SX(22), y, 22, -1); say(T('electron: reversed'), x + SX(60), y + 1, fitText(T('electron: reversed'), 470, 50), C.a, L); });
}
/* c3: the arrow of the velocity turns and never changes its length; the path closes */
function a74meter(x, y, r, u, label) {
  const a0 = -120 * D2R, at1 = (f, q) => { const a = a0 + 240 * D2R * f; return [x + q * Math.sin(a), y - q * Math.cos(a)]; }; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 24 * K; dot(x, y, r * 1.14, 'rgba(10,18,40,.9)'); ctx.restore(); circle(x, y, r * 1.14, rgba(C.c, 0.75), 3.5); for (let i = 0; i <= 12; i++) { const p = at1(i / 12, r), q = at1(i / 12, r * (i % 3 ? 0.88 : 0.80)); line(p[0], p[1], q[0], q[1], C.text, i % 3 ? 2.5 : 4.5); } const n = at1(u, r * 0.76); ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 14 * K; line(x, y, n[0], n[1], C.c, 7); ctx.restore(); dot(x, y, r * 0.09, '#fff'); say(label, x, y + r * 0.60, fitText(label, r * 1.2, 34), C.text, 'center', { shadow: 0 });
}
function a74circle(t) {
  skyBack(t, { key: 2 }); const s0 = S('c3'), c = cue('c3', 1), k = io(t, s0 - 0.1, 1.6), P = a74view({ cam: G3.lerp3([3.9, 2.9, 6.1], [1.5, 5.6, 5.9], k), look: [0, mixN(0.25, 0, k), 0], fov: 36, dx: SX(196), dy: -30 }), C0 = G3.lerp3(a74C0, [0, 0, 0.1], k), R1 = 1.9, r0 = [0, 0, -R1], a0 = -0.35, tt = c + 0.7 - s0, th = a0 + 2 * a74PI * (t - s0) / tt; a74field(P, 0.55, { gx: 1.6, gz: 1.7, y1: 1.2, y0: -1.0 });
  const e = th - a0; a74arc(P, 1, a74B0, C0, r0, Math.max(a0, th - 2 * a74PI), th, C.star, 6, { glow: 12 }); for (let i = 0; i < 12; i++) { const h = a0 + i * a74PI / 6; if (h > th - 0.12) break; if (e > 2 * a74PI && (th - h) % (2 * a74PI) < 0.12) continue; const r = a74turn(1, a74B0, r0, h), v = a74vel(1, a74B0, r); grp(0.40, () => a74arr(P, G3.add(C0, r), v, 1.0, C.c, 5)); }
  const r = a74turn(1, a74B0, r0, th), p = G3.add(C0, r), v = a74vel(1, a74B0, r), F = a74F(1, v, a74B0), q = P(p); a74arr(P, p, F, 1.1, C.star, 9, 'F'); a74arr(P, p, v, 1.0, C.c, 9, 'v'); a74ball(q.x, q.y, 24, 1);
}
function a74circleTop(t) {
  const x = X(236), tn = cue('c3', 0) - 0.15, c = cue('c3', 1) - 0.15, L = 'center'; shade(0.35, 'start'); rise(t, S('c3') + 0.1, () => a74meter(x, 206, 128, 0.5, T('speed'))); grp(1 - lin(t, tn - 0.25, 0.25), () => { rise(t, a74at3(0.16), () => say(T('not faster'), x, 402, 44, C.text, L)); rise(t, a74at3(0.62), () => say(T('not slower'), x, 460, 44, C.text, L)); });
  const s = T('the force only turns'), S1 = fitLines(s, F.SN(48), 400); grp(1 - lin(t, c - 0.25, 0.25), () => rise(t, tn, () => S1.forEach((l, i) => say(l, x, 414 + i * 58, 48, C.star, L)))); rise(t, c, () => { head(T('A circle'), x, 430, 116, C.star, L); say(T('constant speed'), x, 520, fitText(T('constant speed'), 390, 46), C.c, L); });
}
const a74at3 = (f) => mixN(S('c3'), cue('c3', 0), f);
/* c4: the formula, and a field that doubles; seen against the field, a positive charge turns clockwise */
const a74I4 = (() => { let c = null; return (t) => { const t0 = cue('c4', 2) - 0.1, n = 60; let s = 0; const T1 = t - S('c4'); for (let i = 0; i < n; i++) s += (1 + io(S('c4') + T1 * (i + 0.5) / n, t0, 1.1)) * T1 / n; return s; }; })();
function a74radius(t) {
  skyBack(t, { key: 2 }); const cx = X(930), cy = 308, b = 1 + io(t, cue('c4', 2) - 0.1, 1.1), R1 = 196 / b, th = -1.2 + 1.5 * a74I4(t), R2 = 268; ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R2 + 6, 0, 7); ctx.clip(); dot(cx, cy, R2 + 6, 'rgba(24,18,58,.72)'); const g0 = 78, k = b - 1; for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { a74tip(cx + i * g0, cy + j * g0, 1); if (k > 0) a74tip(cx + (i + 0.5) * g0, cy + (j + 0.5) * g0, k); } ctx.restore(); circle(cx, cy, R2 + 6, rgba(C.e, 0.7), 3);
  if (k > 0.05) circle(cx, cy, 196, rgba(C.star, 0.45 * k), 3, [6, 10]); const N = 60, len = 5.2; ctx.save(); ctx.lineCap = 'butt'; circle(cx, cy, R1, rgba(C.star, 0.55), 4); for (let i = 0; i < N; i++) { const a = th - len * i / N * 0.6, d = len * 0.6 / N; ctx.strokeStyle = rgba(C.star, 0.95 * (1 - i / N)); ctx.lineWidth = 8 * (1 - 0.5 * i / N); ctx.beginPath(); ctx.arc(cx, cy, R1, a - d * 1.04, a); ctx.stroke(); } ctx.restore();
  const bx = cx + R1 * Math.cos(th), by = cy + R1 * Math.sin(th); line(cx, cy, bx, by, C.text, 5); dot(cx, cy, 7, C.text); const vx = -Math.sin(th), vy = Math.cos(th); glowArrow(bx, by, bx + 104 * vx, by + 104 * vy, C.c, 8); a74ball(bx, by, 22, 1); const lx = cx + R1 * 0.52 * Math.cos(th) + 26 * Math.sin(th), ly = cy + R1 * 0.52 * Math.sin(th) - 26 * Math.cos(th); text('r', lx, ly, C.text, 'italic 700 46px "STIX Two Text"'); text('v', bx + 128 * vx, by + 128 * vy, C.c, 'italic 700 44px "STIX Two Text"');
}
function a74tip(x, y, a) { ctx.save(); ctx.globalAlpha *= a; circle(x, y, 9, rgba(C.e, 0.75), 2.5); dot(x, y, 3.4, C.e); ctx.restore(); }       // a field line that comes towards the viewer
function a74radiusTop(t) {
  const x = X(306), k = [cue('c4', 0) - 0.2, a74btw('c4', 0, 0.30), cue('c4', 1) - 0.2, a74btw('c4', 1, 0.62)], tw = cue('c4', 2) - 0.15, y = 176, ft = (s, X1, Y1, z, col, al) => text(s, X1, Y1, col, 'italic 600 ' + z + 'px "STIX Two Text"', al || 'center'), on = k.map((q) => io(t, q, 0.4)), c = (i, col) => mix('#5a657c', col, on[i]);
  rise(t, S('c4') + 0.15, () => { ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 16 * K; ft('r', x - 196, y - 4, 132, C.star); text('=', x - 108, y, C.text, '600 88px "STIX Two Text"'); line(x - 44, y + 4, x + 226, y + 4, C.text, 6); ft('m', x + 14, y - 62, 104, c(0, C.b)); dot(x + 78, y - 52, 6, C.text); ft('v', x + 130, y - 62, 104, c(1, C.c)); text('⊥', x + 182, y - 34, c(1, C.c), '600 52px "STIX Two Math"'); ft('q', x + 32, y + 70, 104, c(2, C.b)); dot(x + 92, y + 78, 6, C.text); ft('B', x + 154, y + 70, 104, c(3, C.e)); ctx.restore(); });
  const L = AL('left'), rx = X(80), nm = [['m', 'mass', C.b], ['v', 'speed across the field', C.c], ['q', 'charge', C.b], ['B', 'field strength', C.e]]; grp(1 - lin(t, tw - 0.1, 0.3), () => nm.forEach(([s, n, col], i) => rise(t, k[i], () => { const yy = 372 + i * 56; ft(s, rx + SX(18), yy - 3, 50, col); say(T(n), rx + SX(62), yy, fitText(T(n), 430, 38), C.text, L); }))); rise(t, tw + 0.15, () => { say(T('twice the field'), X(306), 408, fitText(T('twice the field'), 480, 54), C.e); }); rise(t, tw + 0.75, () => say(T('half the circle'), X(306), 494, fitText(T('half the circle'), 480, 60), C.star));
  a74note('the field comes towards you', X(930), 604 - 6);
}
/* c5: the proton of the example; from the last cue it turns in real time, once in 1.31 seconds */
function a74proton(t) {
  skyBack(t, { key: 2 }); const g = a74K4.gyro(400, 50), on = cue('c5', 2) - 0.1, m = a74btw('c5', 0, 0.62), P = a74view({ cam: [1.4, 5.0, 6.5], look: [0, 0, 0], fov: 36, dx: SX(204), dy: -22 }), r0 = [0, 0, -2.15], f = io(t, m - 0.45, 0.7), t0 = cue('c5', 0) - 0.2; const sl = 0.22, w1 = 1 / g.T, rp = 0.9, th0 = -2.3 + 2 * a74PI * (sl * Math.max(0, Math.min(t, on) - m) + (t > on ? (Math.min(rp, t - on) * sl + 0.5 * (w1 - sl) * Math.min(rp, t - on) * Math.min(rp, t - on) / rp + Math.max(0, t - on - rp) * w1) : 0)); a74field(P, 0.65 * f, { gx: 1.7, gz: 1.8, y1: 1.1, y0: -0.9 });
  const C0 = [0, 0, 0.15], r = a74turn(1, a74B0, r0, th0), v = a74vel(1, a74B0, r), F = a74F(1, v, a74B0), app = Math.max(0, m - t), p = G3.add(G3.add(C0, r), v, -app * 0.55), q = P(p); if (t > m) { a74arc(P, 1, a74B0, C0, r0, 0, 2 * a74PI, rgba(C.star, 0.45 * lin(t, m, 1.5)), 4, { glow: 0 }); a74arc(P, 1, a74B0, C0, r0, Math.max(-2.3, th0 - 3.6), th0, C.star, 7, { glow: 14 }); }
  const rr = io(t, cue('c5', 1) - 0.4, 0.6); if (rr > 0) { const o = P(C0), e = P(G3.add(C0, r, rr)); line(o.x, o.y, e.x, e.y, C.text, 6); dot(o.x, o.y, 8, C.text); }
  if (t > t0) grp(lin(t, t0, 0.4), () => { a74arr(P, p, v, 1.15, C.c, 9, 'v'); if (t > m) grp(lin(t, m, 0.4), () => a74arr(P, p, F, 0.95, C.star, 8)); a74ball(q.x, q.y, 26, 1); }); return { g: g, on: on, th: th0, P: P, C0: C0 };
}
function a74protonTop(t, st) {
  const x = X(70), L = AL('left'), k = [cue('c5', 0) - 0.2, a74btw('c5', 0, 0.19), a74btw('c5', 0, 0.56), cue('c5', 1) - 0.2, st.on], n = Math.round(st.g.r), sc = (st.g.T).toFixed(1); shade(0.4, 'start');
  rise(t, k[0], () => { a74ball(x + SX(24), 92, 24, 1); say(T('a solar-wind proton'), x + SX(64), 93, fitText(T('a solar-wind proton'), 440, 46), C.b, L); }); rise(t, k[1], () => a74val('400', 'km/s', x, 188, 74, C.c, L)); rise(t, k[2], () => a74val('50', 'nanotesla', x, 284, 74, C.e, L)); rise(t, k[3], () => { const q = st.P(st.C0); a74val(String(n), 'km', q.x, q.y + 66, 104, C.star, 'center'); });
  rise(t, k[4] - 0.05, () => { const cx = x + SX(72), cy = 452, u = ((t - st.on) / st.g.T) % 1; circle(cx, cy, 62, C.text, 6); line(cx, cy - 66, cx, cy - 80, C.text, 9); ctx.save(); ctx.fillStyle = rgba(C.star, 0.40); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 54, -a74PI / 2, -a74PI / 2 + 2 * a74PI * Math.max(0, u)); ctx.closePath(); ctx.fill(); ctx.restore(); const a = 2 * a74PI * u; line(cx, cy, cx + 50 * Math.sin(a), cy - 50 * Math.cos(a), C.star, 6); say(T('once every'), x + SX(164), 416, 36, C.text, L); a74val(sc, 'seconds', x + SX(164), 474, 66, C.star, L, { k: 0.56 }); a74note('in real time', x + SX(72), 552); });
}
/* c6: the circle opens into a spring; then many lines, and charges that slide along them */
function a74spring(P, s, B, c, r0, turns, pitch, R1, col, w, back, tail) {   // the path of a charge s that has made `turns` turns; B a unit vector, c the start of the axis
  const n = Math.max(2, Math.round((tail ? Math.min(tail, turns) : turns) * 40)), h0 = tail ? Math.max(0, turns - tail) : 0, q = []; for (let i = 0; i <= n; i++) { const h = h0 + (turns - h0) * i / n, r = a74turn(s, B, r0, 2 * a74PI * h), e = P(G3.add(G3.add(c, B, pitch * h), r)); e.bk = e.d > P(G3.add(c, B, pitch * h)).d; e.u = i / n; q.push(e); }
  ctx.save(); ctx.lineCap = 'round'; for (let i = 1; i <= n; i++) { if (q[i].bk !== back) continue; ctx.strokeStyle = rgba(back ? mix(col, '#1a2040', 0.45) : col, tail ? Math.pow(q[i].u, 0.8) : 1); ctx.lineWidth = w * (back ? 0.75 : 1); ctx.beginPath(); ctx.moveTo(q[i - 1].x, q[i - 1].y); ctx.lineTo(q[i].x, q[i].y); ctx.stroke(); } ctx.restore(); return q[n];
}
function a74helix(t) {
  skyBack(t, { key: 2 }); const h = cue('c6', 0) - 0.55, B = [1, 0, 0], P = a74view({ cam: [2.5, 1.9, 7.4], look: [0.2, 0.1, 0], fov: 36, dy: -14 }), n = 0.70 * (t - S('c6')) + 0.4, pt = 1.75 * io(t, h, 1.1), R1 = 0.76, r0 = [0, R1, 0], c = [-3.3 + 0.5 * (1 - io(t, h, 1.1)) * 3, 0, 0], a = P([-6, 0, 0]), b = P([5.2, 0, 0]);
  a74spring(P, 1, B, c, r0, n, pt, R1, C.star, 8, true); ctx.save(); ctx.shadowColor = C.e; ctx.shadowBlur = 14 * K; line(a.x, a.y, b.x, b.y, C.e, 7); ctx.restore(); [-2.2, 0.4, 3.0].forEach((x) => { const q = P([x, 0, 0]), z = P([x + 0.1, 0, 0]); chevron7(q.x, q.y, Math.atan2(z.y - q.y, z.x - q.x), 19, C.e); }); a74spring(P, 1, B, c, r0, n, pt, R1, C.star, 8, false);
  const r = a74turn(1, B, r0, 2 * a74PI * n), p = G3.add(G3.add(c, B, pt * n), r), va = a74vel(1, B, r), al = pt / (2 * a74PI * R1), v = G3.unit(G3.add(va, B, al)), q = P(p); if (al > 0.06) { a74arr(P, p, B, 0.95 * Math.min(1, al * 5), C.e, 5); } a74arr(P, p, v, 1.35, C.c, 9, 'v'); a74ball(q.x, q.y, 24, 1);
}
function a74helixTop(t) { const h = cue('c6', 0) - 0.25; rise(t, S('c6') + 0.1, () => grp(1 - lin(t, h - 0.25, 0.25), () => head(T('A circle'), 640, 104, 104, C.star))); rise(t, h, () => { head(T('A helix'), 640, 100, 116, C.star); say(T('around the field line'), 640, 188, 42, C.e, 'center', { shadow: 24 }); }); }
function a74along(t) {
  skyBack(t, { key: 2 }); const t0 = a74btw('c6', 0, 0.42), u = t - t0, P = a74view({ cam: [1.7, 2.6, 9.0], look: [0, 0.1, 0], fov: 38, dy: -16 }), Y = (k, x) => k * 1.12 + 0.46 * Math.cos(x * 0.30) - 0.34, ln = (k) => Array.from({ length: 61 }, (_, i) => { const x = -7 + i * 14 / 60, q = P([x, Y(k, x), 0]); return [q.x, q.y]; }); [2, 1, 0, -1].forEach((k) => { const L = ln(k); a74poly(L, rgba(C.e, 0.9), 4.5, { glow: 9 }); [16, 34, 50].forEach((i) => chevron7(L[i][0], L[i][1], Math.atan2(L[i + 1][1] - L[i][1], L[i + 1][0] - L[i][0]), 14, C.e)); });
  const ax = (k, x) => { const d = 0.02; return { c: [x, Y(k, x), 0], b: G3.unit([2 * d, Y(k, x + d) - Y(k, x - d), 0]) }; };       // charges on the lines: protons turn one way, electrons the other in much smaller circles
  [[2, 1, 1.25, -4.4, 0.40, 0.85, 1], [1, -1, -2.1, 4.6, 0.10, 3.2, 0.7], [0, 1, 1.0, -5.2, 0.36, 0.95, 1], [-1, -1, 2.2, -6.0, 0.10, 3.0, 0.7], [0, -1, 1.9, -1.5, 0.10, 3.1, 0.7], [-1, 1, -0.9, 3.6, 0.38, 0.9, 1]].forEach(([k, s, v, x0, R1, w, z]) => { const at1 = (T1) => { const x = x0 + v * T1, A = ax(k, x), e1 = G3.unit(G3.cross(A.b, [0, 0, 1])), r = a74turn(s, A.b, G3.mul(e1, R1), 2 * a74PI * w * T1); return P(G3.add(A.c, r)); }, tail = 2.6 / (z < 1 ? 1.6 : 1), N = 90; ctx.save(); ctx.lineCap = 'butt'; let p0 = null; for (let i = 0; i <= N; i++) { const q = at1(u - tail * (1 - i / N)); if (p0) { ctx.strokeStyle = rgba(s > 0 ? C.b : C.a, Math.pow(i / N, 1.2)); ctx.lineWidth = (s > 0 ? 6 : 4) * (0.4 + 0.6 * i / N); ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(q.x, q.y); ctx.stroke(); } p0 = q; } ctx.restore(); a74ball(p0.x, p0.y, s > 0 ? 17 : 12, s, { glow: 16 }); });
  return { P: P, Y: Y };
}
function a74alongTop(t, st) {
  const c = a74btw('c6', 0, 0.55), e = cue('c6', 1) - 0.3, { P, Y } = st; rise(t, c, () => grp(1 - lin(t, e - 0.1, 0.3), () => { const a = P([0.4, 2.45, 0]), b = P([0.4, -1.2, 0]); glowArrow(b.x, b.y, a.x, a.y, C.d, 7, u01(t, c, 0.6)); a74icoX((a.x + b.x) / 2, (a.y + b.y) / 2, 40, C.d); pill7('not across the lines', 640, 562, C.d, { size: 42 }); })); rise(t, e, () => pill7('along the lines', 640, 562, C.star, { size: 50 }));
}

/* ------------------------------------------------------------------ D · the field of the Earth, and the bubble it makes in the solar wind */
const a74SW = (() => { let b = 0, m = 9; for (let i = 0; i < 1440; i++) { const s = i * a74PI / 720, a = axis7(s); if (a[0] < m) { m = a[0]; b = s; } } return b; })();        // the turn of the Earth that puts the magnetic pole in the picture plane, to the left of the spin axis
const a74SF = a74SW + a74PI / 2;                                                           // and the turn that leans it to the viewer
/* d1: a cut through the Earth. The two faces of the cut are half discs that hold the spin axis; az: their direction from the viewer */
const a74CR = { co: 0.546, ci: 0.192 };                                                    // the outer and the inner core, in Earth radii
function a74face(cx, cy, r, az, el, t, flow, dark) {
  const s = Math.sin(az), c = Math.cos(az); ctx.save(); ctx.transform(s, c * Math.sin(el), 0, Math.cos(el), cx, cy); ctx.beginPath(); ctx.arc(0, 0, r, -a74PI / 2, a74PI / 2); ctx.closePath(); ctx.clip(); const rd = (a, b, st) => { const g = ctx.createRadialGradient(0, 0, a * r, 0, 0, b * r); st.forEach(([k, col]) => g.addColorStop(k, col)); return g; };
  dot(0, 0, r, rd(a74CR.co, 1, [[0, '#c4552a'], [0.35, '#8d3a22'], [0.9, '#5a251c'], [0.965, '#4a201b'], [0.97, '#c9a27c'], [1, '#d8b792']])); dot(0, 0, r * a74CR.co, rd(a74CR.ci, a74CR.co, [[0, '#ffd873'], [0.45, '#ffa838'], [1, '#f2701a']])); circle(0, 0, r * a74CR.co, 'rgba(255,226,170,.75)', 2.5); dot(0, 0, r * a74CR.ci, rd(0, a74CR.ci, [[0, '#fffef2'], [1, '#ffe9a6']]));
  for (let i = 0; i < 5; i++) { const m = (-72 + 36 * i) * D2R, d = i % 2 ? 1 : -1, at1 = (h) => { const q = 0.372 + 0.122 * Math.cos(h), a = m + 14.5 * D2R * Math.sin(h); return [r * q * Math.cos(a), r * q * Math.sin(a)]; }; ctx.save(); ctx.globalAlpha *= 0.25 + 0.75 * flow; ctx.strokeStyle = '#fff6cf'; ctx.lineWidth = 3.4; ctx.lineCap = 'round'; ctx.shadowColor = '#7a1f00'; ctx.shadowBlur = 5 * K; ctx.setLineDash([0.075 * r, 0.05 * r]); ctx.lineDashOffset = -d * 0.16 * r * t; ctx.beginPath(); for (let j = 0; j <= 48; j++) { const p = at1(j / 48 * 2 * a74PI); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.closePath(); ctx.stroke(); ctx.restore(); if (flow > 0) for (let j = 0; j < 2; j++) { const h = d * 1.15 * t + j * a74PI + i, p = at1(h), q = at1(h + d * 0.05); grp(flow, () => chevron7(p[0], p[1], Math.atan2(q[1] - p[1], q[0] - p[0]), 13, '#ffffff')); } }
  if (dark) { ctx.fillStyle = 'rgba(8,8,34,' + dark + ')'; ctx.fillRect(-r, -r, 2 * r, 2 * r); } ctx.restore(); return (q, y) => [cx + q * r * s, cy + q * r * c * Math.sin(el) - y * r * Math.cos(el)];
}
function a74core(t) {
  const c = cue('d1', 0) - 0.2, u = t - S('T3'), cx = X(776), cy = 312, r = 228, el = 16 * D2R, D = 40, o = io(t, S('d1') + 0.15, 1.5), cam = { cam: [0, D * Math.sin(el), D * Math.cos(el)], fov: 2 * Math.atan(360 / (r * D)) / D2R, sun: [-0.62, 0.5, 0.72], spin: 2.3 + 0.012 * u, sky: 'still', skyKey: 2, dx: cx - 640, dy: cy - 360 }, P = G3.earth(cam), cur = a74btw('d1', 0, 0.42), fl = a74btw('d1', 0, 0.66), g = io(t, fl, 1.7);
  let f2 = null; if (o > 0) { const a1 = mixN(27, -24, o) * D2R, a2 = mixN(28, 76, o) * D2R, fw = lin(t, c, 0.8); a74face(cx, cy, r, a1, el, t, fw, 0.34); f2 = a74face(cx, cy, r, a2, el, t, fw, 0); const t0 = f2(0, 1), b0 = f2(0, -1); line(t0[0], t0[1], b0[0], b0[1], 'rgba(20,8,10,.35)', 2.5); }
  if (t > cur) [[0.20, 0.36], [0, 0.44], [-0.20, 0.36]].forEach(([y, q], i) => { const p = lin(t, cur + 0.15 * i, 0.8), e = Array.from({ length: 73 }, (_, j) => { const a = -a74PI / 2 + j / 72 * 2 * a74PI * p; return [cx + q * r * Math.cos(a), cy - y * r * Math.cos(el) - q * r * Math.sin(a) * Math.sin(el)]; }); a74poly(e, C.a, 5.5, { glow: 16 }); for (let j = 0; j < 4; j++) { const a = 0.9 * t + j * a74PI / 2 + i, f = (h) => [cx + q * r * Math.cos(h), cy - y * r * Math.cos(el) - q * r * Math.sin(h) * Math.sin(el)], a0 = f(a), b0 = f(a + 0.06); if (p === 1) chevron7(a0[0], a0[1], Math.atan2(b0[1] - a0[1], b0[0] - a0[0]), 12, '#e6f7ff'); } });
  if (g > 0) dipole7(P, { spin: cam.spin, L: [1.35, 1.9, 2.7], n: 6, phi: 0.35, p: g, w: 3.6, a: 0.85, arrows: lin(g, 0.8, 0.2), depth: false }); return { f2: f2, c: c, cur: cur, cx: cx, cy: cy, r: r };
}
function a74coreTop(t, st) {
  const { f2, c, cur } = st, x = X(70), L = AL('left'); shade(0.45 + 0.4 * lin(t, a74btw('d1', 0, 0.66), 1.2), 'start'); rise(t, c, () => { say(T('the outer core'), x, 140, fitText(T('the outer core'), 420, 60), C.b, L); say(T('liquid iron that flows'), x, 204, fitText(T('liquid iron that flows'), 420, 38), C.text, L); }); rise(t, cur + 0.2, () => say(T('electric currents'), x, 290, fitText(T('electric currents'), 420, 46), C.a, L));
  const d = a74btw('d1', 0, 0.13), p = io(t, d, 0.6), h = -34 * D2R; if (f2 && p > 0) grp(p, () => { const a = f2(Math.cos(h), Math.sin(h)), b = f2(a74CR.co * Math.cos(h), a74CR.co * Math.sin(h)); glowArrow(a[0], a[1], b[0], b[1], C.text, 7, p); const y = a[1] + 26; line(a[0], a[1], a[0] + 34, y, C.text, 4); const S1 = fitLines(T('about 2,900 km down'), F.SN(38), 226), w1 = Math.max(...S1.map((l) => measure(l, F.SN(38)))); S1.forEach((l, i) => say(l, a[0] + 20 + (HE ? w1 : 0), y + 30 + 46 * i, 38, C.text, HE ? 'right' : 'left', { shadow: 26 })); });
  rise(t, cue('d1', 1) - 0.25, () => head(T('The dynamo'), x, 430, fit(T('The dynamo'), 440, 124), C.star, L));
}
/* d2: from afar, a bar magnet. Its south pole is under the north of the Earth: the lines leave in the south and enter in the north */
function a74bar(t) {
  const z = io(t, S('d2') - 0.3, 2.2), D = mixN(7.4, 9.7, z), cam = { cam: [0, 0.35, D], fov: 36, sun: [-0.62, 0.5, 0.72], spin: a74SW + 0.0, dx: X(892) - 640, dy: -46, sky: 'still', skyKey: 2 }, P = G3.earth(cam), q = P([0, 0, 0]), R1 = 1108 / D * 1.005, m = io(t, S('d2') + 0.9, 0.7), k = [cue('d2', 0) - 0.15, cue('d2', 1) - 0.2], ax = axis7(a74SW); dot(q.x, q.y, R1, 'rgba(5,9,28,' + 0.62 * m + ')');
  dipole7(P, { spin: cam.spin, ref: [0, 0, 1], L: [1.42, 2.05, 2.95], n: 8, phi: a74PI / 8, w: 3.4, a: 0.9, arrows: 1 });
  grp(m, () => { const e = P(G3.mul(ax, 0.80)), an = Math.atan2(e.y - q.y, e.x - q.x) + a74PI / 2, L1 = R1 * 0.80, w = R1 * 0.36; ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(an); ctx.shadowColor = 'rgba(180,150,255,.7)'; ctx.shadowBlur = 26 * K; [[-L1, C.a, '#2a6fb8'], [0, C.d, '#b03a55']].forEach(([y0, a, b]) => { const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-w / 2, y0, w, L1); }); ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 2.5; ctx.strokeRect(-w / 2, -L1, w, 2 * L1); text('S', 0, -L1 + 32, '#0a1530', F.SN(42)); text('N', 0, L1 - 32, '#2a0a14', F.SN(42)); ctx.restore(); });
  const s = io(t, k[1] - 0.75, 0.6); if (s > 0) { const len = 1.86, a = P([0, len, 0]); grp(s, () => { const cut = (m2, n2) => { const w = P(G3.mul(m2, 1.03 * Math.sign(n2))), v = P(G3.mul(m2, n2)); return [[w.x, w.y], [v.x, v.y]]; }; [len, -1.5].forEach((n2) => { a74poly(cut([0, 1, 0], n2), C.text, 5, { dash: [14, 10] }); a74poly(cut(ax, n2), C.star, 6, {}); }); }); const p = io(t, k[1] - 0.05, 0.45), rr = q.y - P([0, 1.66, 0]).y, a0 = -a74PI / 2; if (p > 0) { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 8; ctx.shadowColor = C.star; ctx.shadowBlur = 12 * K; ctx.beginPath(); ctx.arc(q.x, q.y, rr, a0 - K7.TILT * D2R * p, a0); ctx.stroke(); ctx.restore(); } return { a: a, s: s, k: k, q: q }; } return { s: 0, k: k, q: q };
}
function a74barTop(t, st) {
  const { a, s, k } = st, x = X(70), L = AL('left'); shade(0.4, 'start'); rise(t, S('d2') + 1.35, () => say(T('like a bar magnet'), x, 150, fitText(T('like a bar magnet'), 440, 46), C.text, L)); rise(t, k[0], () => head(T('A dipole'), x, 254, fit(T('A dipole'), 440, 128), C.e, L)); if (s > 0) grp(s, () => say(T('spin axis'), a.x + 18, a.y + 6, 34, C.text, 'left', { shadow: 24 })); rise(t, k[1], () => { a74val('9', 'degrees', x, 400, 116, C.star, L, { about: 1, k: 0.40 }); });
}
/* d3: the field falls as the cube of the distance; the distances are to scale */
function a74cube(t) {
  skyBack(t, { key: 2 }); const k = [cue('d3', 0) - 0.2, cue('d3', 1) - 0.25, cue('d3', 2) - 0.2], U = 138, cx = 128, cy = 436, H1 = 330, X1 = (r) => cx + U * r, Y1 = (b) => cy - H1 * b, rm = mixN(1, 7.35, io(t, a74btw('d3', 0, 0.0) - 1.3, 2.6)), g = globeStill('a74cube', cx, cy, U, { spin: a74SW, sun: [-0.62, 0.5, 0.72], cam: [0, 0.6, 12], fov: 12 }); void g;
  const pts = []; for (let r = 1; r <= rm + 1e-6; r += 0.04) pts.push([X1(r), Y1(1 / (r * r * r))]); if (pts.length > 1) { const gr = ctx.createLinearGradient(0, Y1(1), 0, cy); gr.addColorStop(0, rgba(C.e, 0.55)); gr.addColorStop(1, rgba(C.e, 0.12)); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(X1(1), cy); pts.forEach((q) => ctx.lineTo(q[0], q[1])); ctx.lineTo(pts[pts.length - 1][0], cy); ctx.closePath(); ctx.fill(); a74poly(pts, C.e, 7, { glow: 16 }); }
  line(cx, cy, 1206, cy, C.text, 4); for (let r = 1; r <= 7; r++) { line(X1(r), cy, X1(r), cy + 12, C.text, 4); say(String(r), X1(r), cy + 38, 32, C.text, 'center', { shadow: 20 }); } return { X1: X1, Y1: Y1, cy: cy, k: k };
}
function a74cubeTop(t, st) {
  const { X1, Y1, cy, k } = st, st1 = (r, d) => rise(t, d, () => { const y = Y1(1 / (r * r * r)); line(X1(r), cy, X1(r), y, C.star, 5); dot(X1(r), y, 9, C.star); const up = r === 2 ? 76 : 0; if (up) line(X1(r), y - 14, X1(r), y - up - 8, rgba(C.star, 0.6), 3); say(T(r === 2 ? '8 times' : '27 times'), X1(r) + (up ? 24 : 34), y - 74 - up, 46, C.star, 'center', { shadow: 24 }); say(T('weaker'), X1(r) + (up ? 24 : 34), y - 34 - up, 30, C.text, 'center', { shadow: 20 }); });
  rise(t, S('d3') + 0.2, () => { say(T('field strength'), 292, 88, 38, C.e, 'left', { shadow: 22 }); }); say(T('distance from the center, in Earth radii'), 700, 566, 28, C.ink2, 'center', { w: 600 }); rise(t, k[0], () => { text('B', 640, 176, C.e, 'italic 700 104px "STIX Two Text"'); text('∝', 726, 180, C.text, '600 72px "STIX Two Math"'); text('1', 832, 140, C.star, '700 78px "STIX Two Text"'); line(792, 184, 876, 184, C.star, 6); text('r³', 836, 228, C.star, 'italic 700 78px "STIX Two Text"'); }); st1(2, k[0] + 0.5); st1(3, k[0] + 1.1);
  if (t > k[1] - 0.6) { const p = io(t, k[1] - 0.5, 0.7), x = X1(6.6); grp(p, () => { circle(x, cy, 30 + 10 * (1 - p), C.b, 4); a74tiny(x, cy, 1.25, C.b, 0.35); }); rise(t, k[1], () => { say('6.6', x, cy - 84, 76, C.b, 'center', { shadow: 24 }); say(T('geostationary orbit'), 1222, 516, 32, C.b, 'right', { shadow: 22 }); }); }
  rise(t, k[2], () => { const x = 1060; const A1 = T('about'), B1 = T('times weaker'); say(HE ? B1 : A1, x, 62, 38, C.text, 'center', { shadow: 22 }); say('290', x, 146, 140, C.star, 'center', { shadow: 34 }); say(HE ? A1 : B1, x, 242, 40, C.text, 'center', { shadow: 22 }); });
}
function a74tiny(x, y, s, col, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s); ctx.shadowColor = col; ctx.shadowBlur = 9 * K; ctx.fillStyle = '#f2ead6'; ctx.fillRect(-6, -7, 12, 14); ctx.fillStyle = mix(col, '#3f7fe0', 0.55); ctx.fillRect(-23, -4.5, 14, 9); ctx.fillRect(9, -4.5, 14, 9); ctx.fillStyle = col; ctx.fillRect(-9, -1.2, 18, 2.4); ctx.restore(); }
/* d4 and d5: the bubble in the solar wind, and the cloud that presses it inside the geostationary orbit. One camera, one place */
const a74GEO = Array.from({ length: 145 }, (_, k) => [6.62 * Math.cos(k / 72 * a74PI), 0, 6.62 * Math.sin(k / 72 * a74PI)]);
function a74bubble(t) {
  const d = cue('d4', 0) - 0.25, b = io(t, d, 1.6), five = cue('d5', 0), hit = io(t, five - 1.9, 1.9), r0 = mixN(10, 5.7, hit), z = io(t, S('d5') - 0.2, 2.6), D = mixN(mixN(50, 43, io(t, S('d4'), 4)), 27.5, z), u = t - S('d4'), cam = { cam: [0, 0.40 * D, 0.917 * D], fov: 40, sun: [-1, 0, 0], spin: 1.2 + 0.03 * u, dx: mixN(40, 110, z), dy: mixN(20, 6, z) }, P = G3.earth(cam); const F0 = sunFrame7(cam.sun, axis7(cam.spin)); if (b > 0.01) grp(b, () => bubble7(cam, P, { r0: r0, spin: cam.spin, w: 2.4, lines: b }));
  const s1 = five - 2.6, tt = t + 0.9 * Math.max(0, Math.min(t - s1, 1.2)) * Math.max(0, Math.min(t - s1, 1.2)) / 2.4 + 0.9 * Math.max(0, t - s1 - 1.2), q = P([0, 0, 0]), nose = P([-r0, 0, 0]); if (b <= 0.01) wind7(P, F0, t, { r0: 0, n: 300, from: 40, to: -30, b: 24, speed: 12, len: 2.1, w: 3 }); else wind7(P, F0, tt, { r0: r0 * Math.max(0.12, b), n: Math.round(mixN(300, 460, lin(t, s1, 0.8))), from: 40, to: -30, b: 24, speed: 12, len: 2.1, w: 3 });
  const cl = lin(t, s1 - 0.4, 2.0); if (cl > 0) { const x = mixN(-120, nose.x - 16, eo3(cl)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; a74cloud(x, q.y, 430, t, 0.75 * Math.min(1, cl * 2) * (1 - 0.55 * lin(t, five + 0.2, 2.5))); ctx.restore(); }
  return { P: P, r0: r0, q: q, nose: nose, five: five, hit: hit, d: d, z: z };
}
const a74satD = (t) => { const a = -0.36 + 0.03 * (t - S('d5')); return [-6.62 * Math.cos(a), 0, 6.62 * Math.sin(a)]; };
function a74bubbleTop(t, st) {
  const { P, r0, q, nose, five, hit } = st, m = cue('d4', 1) - 0.2, ten = cue('d4', 2) - 0.25, k5 = S('d5') + 0.2, out = cue('d5', 1) - 0.2, sto = cue('d5', 2) - 0.6, off = 1 - lin(t, S('d5') - 0.1, 0.3);
  if (off > 0) grp(off, () => { rise(t, m, () => head(T('Magnetosphere'), 640, 92, fit(T('Magnetosphere'), 900, 112), C.e)); rise(t, S('d4') + 0.1, () => grp(1 - lin(t, m - 0.3, 0.25), () => say(T('solar wind'), 250, 92, 44, C.b, 'center', { shadow: 26 }))); rise(t, m + 0.8, () => { say(T('day'), nose.x + 74, 214, 44, C.star, 'center', { shadow: 30 }); }); rise(t, m + 1.4, () => say(T('night'), 1060, 230, 44, C.a, 'center', { shadow: 30 })); });
  if (t > ten) { const p = io(t, ten, 0.6), y = q.y, n = Math.floor(r0 + 1e-6), e = P([-r0 * p, 0, 0]), col = hit > 0.5 ? C.d : C.text; ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.9)'; ctx.shadowBlur = 10 * K; line(q.x, y, e.x, y, C.text, 5); for (let i = 1; i <= n; i++) { const w = P([-i, 0, 0]); if (w.x > e.x - 1) line(w.x, y - 9, w.x, y + 9, C.text, 3.5); } line(e.x, y - 34, e.x, y + 34, col, 7); ctx.restore(); const s = r0 > 9.94 ? '10' : r0.toFixed(1), cx1 = (q.x + nose.x) / 2 + mixN(-10, 26, st.z); rise(t, ten + 0.05, () => { const dn = mixN(0, 62, st.z); say(s, cx1, y + 98 + dn, 96, C.star, 'center', { shadow: 34 });  say(T('Earth radii'), cx1, y + 166 + 0.92 * dn, 36, C.text, 'center', { shadow: 28 }); }); }
  if (t > k5) { grp(1 - lin(t, five + 0.2, 0.3), () => rise(t, k5, () => say(T('a fast, dense cloud'), 244, 84, 44, C.b, 'center', { shadow: 30 }))); }
  const g = io(t, S('d5') + 0.3, 0.7); if (g > 0) { grp(g, () => G3.path3(P, a74GEO, C.star, 3.4, { back: 0.25, glow: 8 })); const w = P(a74satD(t)), o = r0 < 6.55, col = o ? C.d : C.star; grp(g, () => { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 22 * K; dot(w.x, w.y, 21, 'rgba(6,11,26,.9)'); circle(w.x, w.y, 21, col, 4); ctx.restore(); a74tiny(w.x, w.y, 0.72, col, 0.3); }); grp(1 - lin(t, out - 0.3, 0.3), () => rise(t, a74btw('d5', 0, 0.18), () => { const s = T('geostationary orbit'), z = fitText(s, 340, 36), pw = measure(s, F.SN(z)) + 44, px = 226; glowLine(px + pw / 2 - 4, 250, w.x - 20, w.y - 8, C.star, 3.5); glass(px - pw / 2, 176, pw, 150, { a: 0.86, edge: rgba(C.star, 0.8) }); say('6.6', px, 226, 80, C.star, 'center', { shadow: 0 }); say(s, px, 292, z, C.text, 'center', { shadow: 0 }); }));
    const l = io(t, out - 0.05, 0.55); if (l > 0) grp(l, () => { const cx = 236, cy = 196; a74lens(w.x, w.y, 21, cx, cy, 132 * (0.6 + 0.4 * l), () => { const G = ctx.createLinearGradient(cx - 132, 0, cx + 132, 0); G.addColorStop(0, '#5a2a1c'); G.addColorStop(1, '#1a1430'); ctx.fillStyle = G; ctx.fillRect(cx - 140, cy - 140, 280, 280); G3.sat({ cam: [3.2, 1.7, 8.6], fov: 34, q: G3.att(4, 0, 24 + 3 * (t - out)), sun: [-0.9, 0.45, 0.55], shine: 0.3, scale: 0.34, dx: cx - 640, dy: cy - 360 }); const rn = prng(61); ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 34; i++) { const y = cy - 132 + 264 * rn(), v = 240 + 160 * rn(), x = cx - 160 + ((rn() * 320 + v * t) % 320); ctx.strokeStyle = rgba(C.b, 0.35 + 0.5 * rn()); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(x - 34, y); ctx.lineTo(x, y); ctx.stroke(); } ctx.restore(); }, C.d); });
    rise(t, out + 0.05, () => pill7('outside the shield', 236, 384, C.d, { size: 38 })); }
  rise(t, sto, () => head(T('A geomagnetic storm'), 800, 92, fit(T('A geomagnetic storm'), 760, 104), C.d));
}
/* d6: light passes straight through the bubble; the particles of the wind go around it */
function a74wall(t) {
  const u = t - S('d6'), li = cue('d6', 1) - 0.25, D = 25, cam = { cam: [0, 0.14 * D, 0.99 * D], fov: 40, sun: [-1, 0, 0], spin: 1.6 + 0.03 * u, dx: 210, dy: -30 }, P = G3.earth(cam), F0 = bubble7(cam, P, { r0: 10, spin: cam.spin, w: 2.6, lines: 0.85, side: false }); wind7(P, F0, t, { r0: 10, n: 320, from: 24, to: -16, b: 14, speed: 9, len: 1.4, w: 3 }); const q = P([0, 0, 0]), R1 = 989 / D;
  if (t > li - 0.2) { const hd = mixN(-60, 1380, lin(t, li - 0.1, 1.1)); [-3.8, -2.6, -1.5, -0.55, 0.45, 1.5, 2.7].forEach((n, i) => { const y = q.y + n * R1, X2 = Math.abs(n) < 1 ? q.x - R1 * Math.sqrt(1 - n * n) : 1300, e = Math.min(hd, X2), col = i % 2 ? C.star : C.ice, wl = i % 2 ? 26 : 13, pts = []; for (let x = -20; x <= e; x += 2.5) pts.push([x, y + 5.5 * Math.sin((x - 330 * t) / wl * 2 * a74PI / 2.2)]); a74poly(pts, col, 4, { glow: 10 }); if (hd > X2 && X2 < 1300) a74glow(X2, y, 40, col, 0.8); }); }
}
function a74wallTop(t) { const s = cue('d6', 0) - 0.55, li = cue('d6', 1) - 0.15; rise(t, s, () => head(T('A shield, not a wall'), 640, 96, fit(T('A shield, not a wall'), 1000, 112), C.text)); rise(t, li, () => { const A1 = T('light and X-rays'), B1 = T('no charge: they pass'), w = Math.max(measure(A1, F.SN(46)), measure(B1, F.SN(38))) + 56; glass(330 - w / 2, 468, w, 132, { a: 0.84, edge: rgba(C.star, 0.8) }); say(A1, 330, 506, 46, C.star, 'center', { shadow: 0 }); rise(t, li + 0.7, () => say(B1, 330, 564, 38, C.text, 'center', { shadow: 0 })); }); }
/* and near the poles: charges that come down along the field lines, on the night side of the Earth */
function a74polar(t) {
  const p0 = cue('d6', 2), u = t - p0, au = cue('d6', 3) - 0.35, g = 0.22 * lin(t, p0 + 1.3, 1.6) + 0.95 * io(t, au, 0.9), D = 2.95 - 0.04 * u, cam = { cam: [0, D * 0.60, D * 0.80], look: [0, 0.80, 0], fov: 40, sun: [-1, 0.10, -0.62], spin: a74SF + 0.02 * u, dx: SX(150), dy: 46, clouds: 0.6 }, P = G3.earth(cam), Z = axis7(cam.spin), A = frame7(Z, [0, 0, 1]), foot = lam7(6.5), rn = prng(23);
  const dir = (la, ph, r) => { const c = Math.cos(la); return G3.mul(A.p(1 / (c * c), la, ph), r); };
  for (let k = 0; k < 16; k++) { const ph = k / 16 * 2 * a74PI + 0.12, pts = []; for (let j = 0; j <= 40; j++) pts.push(A.p(6.5, foot - (foot - 0.55) * Math.pow(j / 40, 1.6), ph)); grp(0.55 * lin(t, p0 - 0.3 + 0.03 * k, 0.6), () => G3.path3(P, pts, C.e, 3, { back: 0.05, glow: 6 })); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; for (let k = 0; k < 16; k++) for (let i = 0; i < 5; i++) { const ph = k / 16 * 2 * a74PI + 0.12, w = (rn() + 0.42 * (t - p0) + i / 5) % 1, at1 = (v) => { const l1 = (z) => foot - (foot - 0.72) * Math.pow(1 - clamp(z), 1.2), c = A.p(6.5, l1(v), ph), wv = 0.013 * Math.pow(1 - clamp(v), 0.5) + 0.004, h = 60 * v + i, B1 = G3.unit(G3.add(A.p(6.5, l1(v) + 0.004, ph), A.p(6.5, l1(v) - 0.004, ph), -1)), e1 = G3.unit(G3.cross(B1, A.X)), e2 = G3.cross(B1, e1); return P(G3.add(G3.add(c, e1, wv * Math.cos(h)), e2, wv * Math.sin(h))); }, a0 = lin(t, p0 + 0.1, 0.8) * Math.min(1, w * 5); if (a0 <= 0) continue; let q0 = null; for (let j = 0; j <= 12; j++) { const v = w - 0.10 * (1 - j / 12); if (v < 0) continue; const q = at1(v); if (q.d < 0.7) { q0 = null; continue; } if (q0 && !q.hid && !q0.hid) { ctx.strokeStyle = rgba(C.a, a0 * Math.pow(j / 12, 1.2)); ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(q0.x, q0.y); ctx.lineTo(q.x, q.y); ctx.stroke(); } q0 = q; } if (q0 && !q0.hid) { dot(q0.x, q0.y, 5, rgba('#e8f8ff', a0)); } } ctx.restore();
  if (g > 0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let b = 0; b < 2; b++) { const N = 300, bs = [], q = (ph) => foot + (b ? 0.045 : 0) + 0.020 * Math.sin(3 * ph + 0.5 * t + b) + 0.010 * Math.sin(11 * ph - 0.9 * t + 2 * b) + 0.005 * Math.sin(29 * ph + 1.6 * t); let l = null; for (let i = 0; i <= N; i++) { const ph = i / N * 2 * a74PI, la = q(ph), v = 0.55 + 0.45 * Math.sin(17 * ph + 1.3 * t + 3 * Math.sin(5 * ph)), ht = 0.075 + 0.075 * v, a = P(dir(la, ph, 1.016)), e = P(dir(la, ph, 1.016 + ht)); bs.push(a); if (l && !a.hid && !l.a.hid) { const gr = ctx.createLinearGradient(a.x, a.y, e.x, e.y), al = g * (b ? 0.6 : 1.0) * (0.45 + 0.55 * v); gr.addColorStop(0, rgba('#7dffb2', 0.95 * al)); gr.addColorStop(0.35, rgba('#3fe08a', 0.55 * al)); gr.addColorStop(0.75, rgba('#a35cff', 0.28 * al)); gr.addColorStop(1, rgba('#a35cff', 0)); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(l.a.x, l.a.y); ctx.lineTo(a.x, a.y); ctx.lineTo(e.x, e.y); ctx.lineTo(l.e.x, l.e.y); ctx.closePath(); ctx.fill(); } l = { a: a, e: e }; } ctx.save(); ctx.strokeStyle = rgba('#7dffb2', 0.5 * g); ctx.lineWidth = b ? 4 : 6; ctx.lineCap = 'round'; ctx.shadowColor = '#3fe08a'; ctx.shadowBlur = 34 * K; ctx.beginPath(); let up = true; bs.forEach((e) => { if (e.hid) up = true; else { up ? ctx.moveTo(e.x, e.y) : ctx.lineTo(e.x, e.y); up = false; } }); ctx.stroke(); ctx.restore(); } ctx.restore(); }
}
function a74polarTop(t) { const x = X(70), L = AL('left'), a = cue('d6', 3) - 0.15; shade(0.45, 'start'); rise(t, cue('d6', 2) + 0.6, () => grp(1 - 0.0 * t, () => fitLines(T('along the field lines'), F.SN(48), 400).forEach((l, i) => say(l, x, 150 + 58 * i, 48, C.a, L, { shadow: 26 })))); rise(t, a, () => head(T('The aurora'), x, 330, fit(T('The aurora'), 470, 128), '#7dffb2', L)); rise(t, cue('d6', 2) + 0.9, () => a74note('not to scale', x, 588, L)); }

/* ------------------------------------------------------------------ E · three things to take away, and the next topic */
function a74take(t) { skyBack(t, { key: 9 }); }
const a74KE = () => [cue('e1', 0) - 0.3, cue('e2', 0) - 0.15, cue('e3', 0) - 0.15];
function a74takeTop(t) {
  say(T('THREE THINGS TO TAKE AWAY'), 640, 50, 30, C.star, 'center', { ls: HE ? '0' : '0.1em' }); const k = a74KE(), y = 86, h = 504, act = k.map((q, i) => (i === 0 ? 1 : io(t, q, 0.6)) * (i < 2 ? 1 - io(t, k[i + 1], 0.6) : 1)); let x = 30;
  act.forEach((a, i) => { const w = 268 + 372 * a, x0 = RX(x, w), on = lin(t, k[i], 0.4); x += w + 22; clipCard(x0, y, w, h, () => { if (on > 0) grp(on, () => a74items[i](t, x0 + w / 2, y, w, h, a)); }, { a: 0.72, edge: a > 0.5 ? 'rgba(244,199,103,.85)' : undefined, lw: 1.5 + 1.5 * a }); badge(i + 1, HE ? x0 + w - 44 : x0 + 44, y + 44, 26, C.star, on > 0.3); });
}
const a74cap = (s, x, y, w, col, z) => say(T(s), x, y, fitText(T(s), w - 40, z || 40), col, 'center', { shadow: 20 });
const a74top = (s, x, y, w, a) => say(T(s), x + SX(mixN(34, 0, a)), y + mixN(44, 52, a), fitText(T(s), w - mixN(92, 180, a), 44), C.star, 'center', { shadow: 20 });      // the name of a card, beside its number
const a74items = [(t, x, y, w, h, a) => {         // one: three waves, and only the last gives a warning
  const on = cue('e1', 1) - 0.2, k0 = a74KE()[0]; a74top('three waves', x, y, w, a); [['X-rays', '8.3 minutes', C.ice], ['particles', 'within an hour', C.d], ['plasma cloud', 'half a day to 4 days', C.b]].forEach(([s, m, col], i) => rise(t, k0 + 0.45 + 0.5 * i, () => {
    const yy = y + 150 + i * 122, e = clamp(a * 1.6 - 0.6), sx = x - SX(w / 2 - mixN(48, 60, e)), al = AL('left'), tx = sx + SX(mixN(38, 44, e)), ok = i === 2, p = io(t, on + (ok ? 0 : 0.25), 0.4), rx = HE ? x - w / 2 + 60 : x + w / 2 - 60; ctx.save(); ctx.fillStyle = rgba(col, 0.12 + (ok ? 0.12 * p : 0)); rrect(x - w / 2 + 16, yy - 50, w - 32, 104, 16); ctx.fill(); ctx.restore();
    if (i === 0) a74poly(Array.from({ length: 25 }, (_, j) => [sx - 24 + j * 2, yy + 13 * Math.sin((j * 2 - 60 * t) / 16 * 2 * a74PI)]), col, 4.5, { glow: 10 }); else if (i === 1) [[-14, -8], [10, 2], [-6, 14]].forEach(([p0, q0], j) => a74ball(sx + p0 + 3 * Math.sin(3 * t + j), yy + q0, 8, 1, { col: col })); else { ctx.save(); a74cloud(sx + mixN(16, 30, e), yy, mixN(50, 62, e), t, 1, { sy: 0.7 }); ctx.restore(); }
    say(T(s), tx, yy - (e > 0.3 ? 19 * e : 0), fitText(T(s), (w - 106) * (e > 0.3 ? 0.72 : 1), 40), col, al, { shadow: 0 }); if (e > 0.3) grp(lin(e, 0.4, 0.6), () => { say(T(m), tx, yy + 27, 32, C.text, al, { shadow: 0, w: 600 }); if (p > 0) grp(p, () => { if (ok) checkMark(rx, yy, 2.6, C.ok); else crossMark(rx, yy, 1.9, C.ink2); }); });
  }));
}, (t, x, y, w, h, a) => {                        // two: a wave of about 11 years, and storms on its way down
  const k0 = a74KE()[1], st = cue('e2', 1) - 0.2, x0 = x - w / 2 + 26, x1 = x + w / 2 - 26, y0 = y + 356, v = { a: 1996, b: 2020 }, X1 = (q) => mixN(x0, x1, (q - v.a) / (v.b - v.a)), Y1 = (n) => y0 - 230 * n / 185, p = lin(t, k0 + 0.3, 1.8), pts = []; for (let q = v.a; q <= mixN(v.a, v.b, p); q += 0.15) pts.push([X1(q), Y1(a74at(q))]); a74top('sunspots', x, y, w, a); line(x0, y0, x1, y0, C.text, 4); if (pts.length > 1) { const g = ctx.createLinearGradient(0, y0 - 230, 0, y0); g.addColorStop(0, rgba(C.b, 0.45)); g.addColorStop(1, rgba(C.b, 0.05)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(pts[0][0], y0); pts.forEach((q) => ctx.lineTo(q[0], q[1])); ctx.lineTo(pts[pts.length - 1][0], y0); ctx.closePath(); ctx.fill(); a74poly(pts, C.b, 6, { glow: 12 }); }
  if (a > 0.5) rise(t, k0 + 1.3, () => grp(lin(a, 0.6, 0.4), () => { const A1 = X1(1996.6), B1 = X1(2008.9), yy = y0 + 26; line(A1, yy - 10, A1, yy + 10, C.text, 4); line(B1, yy - 10, B1, yy + 10, C.text, 4); line(A1, yy, B1, yy, C.text, 4); say(T('about 11 years'), (A1 + B1) / 2, yy + 32, 34, C.text, 'center', { shadow: 0 }); }));
  if (t > st) [2003.83, 2005.05, 2015.2, 2017.7].forEach((q, i) => { const e = io(t, st + 0.22 * i, 0.4); if (e > 0) grp(e, () => a74bolt(X1(q), Y1(a74at(q)), mixN(18, 26, a) * (0.6 + 0.4 * e), t + i)); }); rise(t, st + 0.1, () => { const s = T('storms on the way down too'), L = fitLines(s, F.SN(a > 0.5 ? 36 : 28), w - 40); L.forEach((l, i) => say(l, x, y + h - 30 - (L.length - 1 - i) * 36, a > 0.5 ? 36 : 28, C.d, 'center', { shadow: 0 })); });
}, (t, x, y, w, h, a) => {                        // three: a charge on a field line, and the bubble
  const k0 = a74KE()[2], b = a74btw('e3', 0, 0.40), m = cue('e3', 1) - 0.2, g = io(t, b, 0.7), D = 60, cam = { cam: [0, 0.22 * D, 0.975 * D], fov: 40, sun: [-1, 0, 0], spin: a74SW + 0.02 * (t - k0), dx: x + 54 - 640, dy: y + 322 - 360, sky: 'still', skyKey: 9 };
  if (g > 0) grp(g, () => { const P = G3.earth(cam), F0 = bubble7(cam, P, { r0: 10, spin: cam.spin, w: 2.2, lines: 1, side: false }); wind7(P, F0, t, { r0: 10, n: 200, from: 30, to: -24, b: 18, speed: 13, len: 2.4, w: 2.6 }); });
  if (g > 0) grp(g, () => { ctx.fillStyle = '#0a1330'; ctx.fillRect(x - w / 2, y, w, 208); line(x - w / 2, y + 208, x + w / 2, y + 208, 'rgba(244,199,103,.6)', 3); }); const cy = mixN(y + 280, y + 142, g), V = a74view({ cam: [1.9, 1.5, 7.6], look: [0, 0, 0], fov: 30, dx: x - 640, dy: cy - 360 }), sc = mixN(1.0, 0.46, g), B = [1, 0, 0], u = t - k0, c = [mixN(-1.55, -1.70, g), 0, 0], P1 = V([-4, 0, 0]), P2 = V([4, 0, 0]), n = 6.9 * u / (E('e3') - k0) + 0.2, pt = 1.0 * sc, r0 = [0, 0.70 * sc, 0]; a74spring(V, 1, B, c, r0, n, pt, 1, C.star, 6, true); ctx.save(); ctx.shadowColor = C.e; ctx.shadowBlur = 12 * K; line(P1.x, P1.y, P2.x, P2.y, C.e, 6); ctx.restore(); [-1.6, 0.8].forEach((q) => { const e = V([q, 0, 0]), f = V([q + 0.1, 0, 0]); chevron7(e.x, e.y, Math.atan2(f.y - e.y, f.x - e.x), 15, C.e); }); const e = a74spring(V, 1, B, c, r0, n, pt, 1, C.star, 6, false); if (e) a74ball(e.x, e.y, 18 * mixN(1, 0.8, g), 1);
  a74top('A helix', x, y, w, a); const ps = lin(t, a74btw('e3', 0, 0.55), 0.35); if (ps > 0) grp(ps, () => { ctx.fillStyle = 'rgba(8,15,40,.86)'; ctx.fillRect(x - w / 2, y + h - 80, w, 80); }); rise(t, a74btw('e3', 0, 0.55), () => grp(1 - lin(t, m - 0.2, 0.25), () => a74cap('a tilted dipole', x, y + h - 40, w, C.e, 44))); rise(t, m, () => a74cap('turns the wind aside', x, y + h - 40, w, C.b, 44));
}];
/* e4: some of the charges are caught between the field lines */
function a74trap(t) {
  const u = t - S('e4'), sp = 1.1 + 0.03 * u, b = io(t, cue('e4', 0) - 0.5, 1.2), cam = { cam: [0.4, 4.4, 17.5], look: [0, 0, 0], fov: 38, sun: [-0.9, 0.35, 0.5], spin: sp, dx: SX(224), dy: -18 }, P = G3.earth(cam), A = frame7(axis7(sp), [0, 0, 1]); if (b > 0) grp(b, () => belts7(cam, { spin: sp, cut: 80 })); dipole7(P, { spin: sp, ref: [0, 0, 1], L: [2.0, 3.4, 4.8], n: 8, phi: a74PI / 8, w: 2.6, a: 0.6, arrows: 0.8 });
  [[3.4, 0, 0.0, 0, C.b], [3.4, 0, 2.5, 3, C.b], [4.8, 1, 0.8, 1, C.a], [4.8, 1, 3.6, 2, C.a], [2.0, 0, 5.2, 4, C.b], [4.8, 1, 5.3, 5, C.a], [3.4, 0, 4.4, 1.7, C.b]].forEach(([L, e, ph, p0, col]) => spiral7(P, A, L, t, { alpha: 38, rho: 0.11 * L / 3.4, gy: e ? 3.4 : 2.0, bo: e ? 0.34 : 0.20, dr: 0.045, phi: ph, ph: p0, e: e, col: col, size: 6 }));
}
function a74trapTop(t) {
  const x = X(70), L = AL('left'), k = cue('e4', 0) - 0.2, n = cue('e4', 1) - 0.15; shade(0.62, 'start'); rise(t, k, () => grp(1 - lin(t, n - 0.05, 0.3), () => say(T('trapped inside'), x, 330, fitText(T('trapped inside'), 480, 68), C.star, L))); rise(t, n, () => say(T('Next topic'), x, 196, 38, C.star, L, { ls: HE ? '0' : '0.06em' })); rise(t, n + 0.45, () => fitLines(T('Radiation in space'), F.DISP ? F.DISP(118) : F.SN(100), 520).forEach((l, i) => head(l, x, 300 + 116 * i, 112, C.text, L)));
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); FX7.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st);
    scene(t, 0, S('a1') - 0.05, a74title, a74titleTop, { first: 1 });
    scene(t, S('a1') - 0.05, S('a3') - 0.1, keep(a74one), use(a74oneTop));
    scene(t, S('a3') - 0.1, S('a4') - 0.05, a74burst, a74burstTop, { d: 0.5 });
    if (t > cue('a1', 1) - 0.4 && t < S('a4') + 0.1) grp(1 - lin(t, S('a4') - 0.25, 0.25), () => a74three(t));
    scene(t, S('a4') - 0.05, S('a5') - 0.05, a74arrive, a74arriveTop);
    scene(t, S('a5') - 0.05, S('a6') - 0.05, a74race, a74raceTop);
    scene(t, S('a6') - 0.05, S('T1') + 0.1, keep(a74warn), use(a74warnTop));
    const g0 = a74G0();
    scene(t, S('T1') + 0.1, g0, keep(a74spots), use(a74spotsTop));
    scene(t, g0, S('b3') - 0.05, a74cycle, a74cycleTop, { d: 0.5 });
    scene(t, S('b3') - 0.05, S('b4') - 0.05, a74light, a74lightTop);
    scene(t, S('b4') - 0.05, S('T2') + 0.1, a74storm3, a74storm3Top);
    const h1 = a74btw('c6', 0, 0.42);
    scene(t, S('T2') + 0.1, S('c2') - 0.05, keep(a74rest), use(a74restTop));
    scene(t, S('c2') - 0.05, S('c3') - 0.05, keep(a74rule), use(a74ruleTop), { d: 0.45 });
    scene(t, S('c3') - 0.05, S('c4') - 0.05, a74circle, a74circleTop, { d: 0.5 });
    scene(t, S('c4') - 0.05, S('c5') - 0.05, a74radius, a74radiusTop);
    scene(t, S('c5') - 0.05, S('c6') - 0.05, keep(a74proton), use(a74protonTop));
    scene(t, S('c6') - 0.05, h1, a74helix, a74helixTop);
    scene(t, h1, S('T3') + 0.1, keep(a74along), use(a74alongTop), { d: 0.5 });
    const p1 = cue('d6', 2) - 0.45;
    scene(t, S('T3') + 0.1, S('d2') + 0.35, keep(a74core), use(a74coreTop));
    scene(t, S('d2') + 0.35, S('d3') - 0.05, keep(a74bar), use(a74barTop), { d: 0.6 });
    scene(t, S('d3') - 0.05, S('d4') - 0.05, keep(a74cube), use(a74cubeTop));
    const w0 = cue('d6', 0) - 0.65;
    scene(t, S('d4') - 0.05, w0, keep(a74bubble), use(a74bubbleTop), { d: 0.5 });
    scene(t, w0, p1, a74wall, a74wallTop);
    scene(t, p1, S('T4') + 0.1, a74polar, a74polarTop, { d: 0.5 });
    scene(t, S('T4') + 0.1, S('e4') - 0.05, a74take, a74takeTop);
    scene(t, S('e4') - 0.05, DUR + 5, a74trap, a74trapTop);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
