/* Chapter 6, topic 4 summary video (attitude: how the satellite knows where it points and how it turns): the scenes, on hq.js, space3d.js
   and ch06_kit.js. Storyboard: courses/apollo/chapters/06-time-frames-attitude/videos/plan.md (ch06_t4), drawn in the look of hq.js. Names start with a64.
   Directions. Everything that turns is computed in the orbital frame (X forward, Y right, Z down) with the right-hand rule and shown through one
   projector (a64view), so the arrow of a turn (a64ring), the axes (a64axes) and the model (G3.sat with G3.att) always agree. A positive roll tips
   the camera to the LEFT (Y goes down), so "20 degrees right" is a roll of -20; a positive pitch tips it forward; a positive yaw turns forward to right.
   The wheel along Z turns by wheel[0] about the same +Z as the yaw: opposite signs are opposite turns. */
'use strict';
Object.assign(DICT, {
  'Chapter 6 · Topic 4 · Summary': 'פרק 6 · נושא 4 · סיכום', 'Attitude': 'הכוון הלוויין', 'Euler angles, sensors, wheels': 'זוויות אוילר, חיישנים וגלגלים',
  'Where does it face?': 'לאן הוא פונה?', 'How does it turn?': 'איך הוא מסתובב?',
  'attitude': 'הכוון', 'orbital frame': 'מערכת מסלולית', 'body frame': 'מערכת הגוף', 'a place': 'מקום', 'the same point': 'אותה נקודה', 'any direction': 'כל כיוון',
  'roll': 'גלגול', 'pitch': 'עלרוד', 'yaw': 'סבסוב', 'about': 'סביב', 'nadir': 'נדיר', 'panels forward': 'הפאנלים קדימה', 'forward': 'קדימה',
  'to the right': 'ימינה', 'km': 'ק״מ', 'about 40 seconds ahead': 'כ-40 שניות קדימה', 'the camera stays': 'המצלמה נשארת', 'the panels turn': 'הפאנלים פונים הצידה', 'distances to scale': 'המרחקים בקנה מידה',
  'a trap': 'מלכודת', 'the same two turns': 'אותם שני סיבובים', 'opposite order': 'סדר הפוך', 'the order counts': 'הסדר קובע', 'each turn': 'כל סיבוב', 'the gap': 'ההבדל', 'under 0.5°': 'פחות מ-0.5°', 'the agreed order': 'הסדר המוסכם',
  'the Sun': 'השמש', 'the Earth': 'כדור הארץ', 'a star': 'כוכב', 'attitude meter': 'מד הכוון', 'Sun sensor': 'חיישן שמש', 'Earth sensor': 'חיישן כדור הארץ', 'no change': 'אין שינוי', 'two different directions': 'שני כיוונים שונים',
  'star tracker': 'עוקב כוכבים', 'magnetometer': 'מגנטומטר', '8 arcseconds': '8 שניות קשת', '0.1 degree': '0.1 מעלה', '1 degree': 'מעלה אחת', '19 m': '19 מטרים', '870 m': '870 מטרים', '8.7 km': '8.7 ק״מ', 'from 500 km': 'מגובה 500 ק״מ', 'the target': 'המטרה',
  'gyroscope': 'ג׳ירוסקופ', 'works in shadow': 'עובד גם בצל', 'how fast': 'כמה מהר', 'which way': 'לאן', 'the error grows': 'השגיאה גדלה', 'exaggerated': 'מוגזם',
  '0.15° an hour': '0.15 מעלה בשעה', 'one fix a lap': 'תיקון פעם בהקפה', 'a fix every 5 minutes': 'תיקון כל 5 דקות', 'under 130 m': 'פחות מ-130 מטרים', '2.1 km': '2.1 ק״מ', 'error on the ground': 'השגיאה על הקרקע', 'lap 1': 'הקפה 1', 'lap 2': 'הקפה 2',
  'continuity': 'רצף', 'resets the error': 'מאפס את השגיאה',
  'nothing to push on': 'אין במה לדחוף', 'a conservation law': 'חוק שימור', 'angular momentum': 'תנע זוויתי', 'moment of inertia': 'מומנט ההתמדה', 'turn rate': 'קצב הסיבוב', 'no outside torque': 'בלי מומנט מבחוץ', 'the total stays': 'הסכום לא משתנה',
  'the wheel': 'הגלגל', 'the satellite': 'הלוויין', '3,000 rpm': '3,000 סיבובים בדקה', '3° a second': '3 מעלות בשנייה', 'total': 'סכום', 'the wheel is drawn slower': 'הגלגל מצויר לאט יותר', 'new angle': 'זווית חדשה', 'no fuel': 'בלי דלק', 'only electricity': 'רק חשמל',
  '18,000° a second': '18,000 מעלות בשנייה', '× 6,000': 'פי 6,000', 'speed, not weight': 'מהירות, לא משקל', '4 wheels, 45 kg each': '4 גלגלים, 45 ק״ג כל אחד', '11 tonnes': '11 טון', 'a wheel per axis': 'גלגל לכל ציר', 'a spare': 'גלגל רזרבי',
  'rpm': 'סיבובים בדקה', '° a second': 'מעלות בשנייה', '6,000 times more': 'פי 6,000', 'kg': 'ק״ג', 'Hubble': 'טלסקופ האבל',
  'small, steady torques': 'מומנט קטן וקבוע', 'leftover air': 'שאריות אוויר', 'sunlight': 'אור השמש', 'gravity': 'כוח המשיכה', 'magnetic field': 'השדה המגנטי', 'wheel speed': 'מהירות הגלגל', 'top speed': 'מהירות מרבית', 'saturation': 'רוויה', 'no more control': 'אין שליטה',
  '100 millionths N·m': '100 מיליוניות ניוטון·מטר', '17.5 hours': '17.5 שעות', 'about 11 laps': 'כ-11 הקפות', 'laps': 'הקפות', 'dump the momentum': 'פורקים את התנע', 'magnetorquer': 'מוט מגנטי', 'weak': 'חלש', 'low orbits': 'מסלולים נמוכים', 'thruster': 'מנוע הכוון', 'strong': 'חזק', 'any orbit': 'בכל מסלול', 'fuel': 'דלק', 'sets the lifetime': 'קובע את אורך החיים',
  'sensors': 'חיישנים', 'computer': 'מחשב', 'wheels': 'גלגלים', 'magnetorquers': 'מוטות מגנטיים', 'or thrusters': 'או מנועי הכוון', 'measure': 'מודדים', 'compares': 'משווה', 'correct': 'מתקנים', 'empty them': 'מרוקנים אותם', 'several times a second': 'כמה פעמים בשנייה',
  'THREE THINGS TO TAKE AWAY': 'שלושה דברים לקחת מהנושא', 'two directions': 'שני כיוונים', 'Next topic': 'הנושא הבא', 'Where should it face?': 'לאן כדאי לפנות?', 'Sun angles and attitude modes': 'זוויות שמש ומצבי הכוון'
});
const a64PI = Math.PI;

/* ------------------------------------------------------------------ tools: one projector for the model, its axes and the arrows of its turns */
const a64w = (v) => [v[0], -v[2], v[1]];                                                                              // orbital frame -> the axes of the satellite scene
const a64q = (q, v) => { const w = new THREE.Vector3(v[0], v[1], v[2]).applyQuaternion(q); return [w.x, w.y, w.z]; };     // a body direction seen in the orbital frame
const a64I = () => new THREE.Quaternion();
const a64mix = (a, b, u) => new THREE.Quaternion().slerpQuaternions(a, b, clamp(u));
function a64view(o) {                             // {cam, look, fov, dx, dy, scale, up}: the numbers that G3.sat gets; P(world), orb(v) orbital frame, body(q, v) scaled
  const cam = o.cam, look = o.look || [0, 0, 0], f = G3.unit(G3.add(look, cam, -1)), r = G3.unit(G3.cross(f, o.up || [0, 1, 0])), u = G3.cross(r, f), k = 360 / Math.tan((o.fov || 36) * D2R / 2), s = o.scale || 1;
  const P = (v) => { const w = G3.add(v, cam, -1), d = G3.dot(w, f); return { x: 640 + (o.dx || 0) + k * G3.dot(w, r) / d, y: 360 + (o.dy || 0) - k * G3.dot(w, u) / d, d: d, hid: false }; };
  const V = { o: Object.assign({ fov: 36 }, o), P: P, s: s, orb: (v) => P(G3.mul(a64w(v), s)), body: (q, v) => P(G3.mul(a64w(a64q(q, v)), s)) }; V.c = V.orb([0, 0, 0]); return V;
}
const a64sat = (V, q, o) => G3.sat(Object.assign({}, V.o, { q: q }, o || {}));
/* the arrow of a turn about the axis n (orbital frame): a ring of radius r around the point c, from the direction e (turned into the ring's plane) by a0 to a1
   radians, right-handed. side: 'back' | 'front' draws only the half behind | before the satellite's centre. */
function a64basis(n, e) { const a = G3.unit(n), b = G3.unit(G3.add(e, a, -G3.dot(e, a))); return [b, G3.cross(a, b)]; }
function a64ring(V, n, c, r, e, a0, a1, col, w, o) {
  o = o || {}; const p = o.p === undefined ? 1 : clamp(o.p); if (p <= 0.02) return; const [b, d] = a64basis(n, e), end = a0 + (a1 - a0) * p, at = (a) => V.orb(G3.add(G3.add(c, b, r * Math.cos(a)), d, r * Math.sin(a))), N = 72, s = Math.sign(a1 - a0); w = w || 6;
  const px = Math.hypot(at(a0 + 0.02).x - at(a0).x, at(a0 + 0.02).y - at(a0).y) / 0.02 || 1, hl = w * 3.4, pe = Math.max(20, Math.hypot(at(end).x - at(end - s * 0.05).x, at(end).y - at(end - s * 0.05).y) / 0.05), stop = o.head === false ? end : end - s * Math.min(hl * 0.8 / pe, Math.abs(end - a0) * 0.7);
  const seg = []; let run = null; for (let i = 0; i <= N; i++) { const q = at(a0 + (stop - a0) * i / N), bk = q.d > V.c.d; if (!run || run.bk !== bk) { if (run) run.p.push(q); run = { bk: bk, p: [q] }; seg.push(run); } else run.p.push(q); }
  const want = (bk) => !o.side || (o.side === 'back') === bk; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = ctx.fillStyle = col; ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 8 * K;
  seg.forEach((g) => { if (!want(g.bk)) return; ctx.save(); ctx.globalAlpha *= g.bk && o.back !== undefined ? o.back : 1; ctx.lineWidth = w; if (o.dash) ctx.setLineDash(o.dash); ctx.beginPath(); g.p.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.stroke(); ctx.restore(); });
  const T1 = at(end), B1 = at(stop), Dp = Math.hypot(T1.x - B1.x, T1.y - B1.y) || 1; if (o.head !== false && want(T1.d > V.c.d)) { const ux = (T1.x - B1.x) / Dp, uy = (T1.y - B1.y) / Dp, h = hl, X0 = B1.x + ux * h * 1.02, Y0 = B1.y + uy * h * 1.02; ctx.beginPath(); ctx.moveTo(X0, Y0); ctx.lineTo(X0 - ux * h - uy * h * 0.52, Y0 - uy * h + ux * h * 0.52); ctx.lineTo(X0 - ux * h + uy * h * 0.52, Y0 - uy * h - ux * h * 0.52); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
/* three axes at the satellite: q turns them with the body (none: the orbital frame). o: {L, w, dash, p, names, a: [alpha of X, Y, Z], size} */
const a64AX = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], a64COL = [C.b, C.c, C.a], a64SYM = ['X', 'Y', 'Z'];
function a64axes(V, q, o) {
  o = o || {}; const L = o.L || 2.4, al = o.a || [1, 1, 1]; a64AX.map((v, i) => { const u = q ? a64q(q, v) : v, p = o.p === undefined ? 1 : clamp(o.p * 1.5 - i * 0.25); return { i: i, p: p, e: V.orb(G3.mul(u, L * p)), n: V.orb(G3.mul(u, L * 1.11)) }; }).sort((a, b) => b.e.d - a.e.d).forEach((k) => {
    if (k.p <= 0.02) return; grp(al[k.i], () => { if (o.dash) line(V.c.x, V.c.y, k.e.x, k.e.y, rgba(a64COL[k.i], 0.9), o.w || 4, [11, 10]); else glowArrow(V.c.x, V.c.y, k.e.x, k.e.y, a64COL[k.i], o.w || 7); if (o.names !== false) grp(clamp(k.p * 3 - 2), () => say(a64SYM[k.i], k.n.x, k.n.y, o.size || 34, a64COL[k.i])); });
  });
}
function a64between(V, u, v, r, col, w, a) { const A = G3.unit(u), B = G3.unit(v), th = Math.acos(clamp(G3.dot(A, B), -1, 1)); if (th < 0.02) return; const n = G3.cross(A, B); a64ring(V, n, [0, 0, 0], r, A, 0, th, col, w || 5, { p: a }); }  // the angle from direction u to v
/* a cone of light: from the body point a to four corners (all screen points) */
function a64cone(a, E, col, k, k1) { if (k <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; E.forEach((q, i) => { const n = E[(i + 1) % E.length], g = ctx.createLinearGradient(a.x, a.y, (q.x + n.x) / 2, (q.y + n.y) / 2); g.addColorStop(0, rgba(col, 0.40 * k)); g.addColorStop(1, rgba(col, (k1 === undefined ? 0.03 : k1) * k)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(q.x, q.y); ctx.lineTo(n.x, n.y); ctx.closePath(); ctx.fill(); }); ctx.restore(); }
function a64star(x, y, r, a) {                    // a distant star: a small four-pointed light, white-blue so that it is never taken for the Sun
  if (a !== undefined && a <= 0) return; ctx.save(); ctx.globalAlpha *= a === undefined ? 1 : a; ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, 'rgba(190,225,255,.75)'); g.addColorStop(0.3, 'rgba(130,190,255,.25)'); g.addColorStop(1, 'rgba(120,180,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#f4faff'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const an = i * a64PI / 4, q = i % 2 ? r * 0.2 : r; ctx.lineTo(x + q * Math.cos(an), y + q * Math.sin(an)); } ctx.closePath(); ctx.fill(); ctx.restore();
}
function a64pin(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(2,5,14,.9)'; ctx.shadowBlur = 10 * K; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -34, 20, a64PI * 0.86, a64PI * 0.14); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill(); dot(0, -34, 8, '#0a1228'); ctx.restore(); }   // a map pin, its tip at (x, y)
const a64note = (s, x, y, al) => say(T(s), x, y, 26, C.ink2, al || 'center', { w: 600 });
const a64deg = (v) => (v < 0 ? '\u2212' : '') + Math.abs(v) + '°';      // the minus stands on the left of the number in both languages (in the chapter's Hebrew text too, once the browser has ordered it)
const a64bump = (t, t0, d) => { const u = lin(t, t0, d); return u <= 0 || u >= 1 ? 0 : Math.sin(a64PI * u) * Math.sin(a64PI * u); };
/* the direction in which a star tracker of the model looks (body frame): the two dark baffles on the side away from the Earth */
const a64trk = (s) => { const v = new THREE.Vector3(0, 1, 0).applyEuler(new THREE.Euler(-a64PI / 2 * 0.72, 0, s > 0 ? -0.5 : 0.5)); return { at: [s * 0.32, 0.3 + 0.36 * v.y, -0.72 + 0.36 * v.z], dir: [v.x, v.y, v.z] }; };

/* a picture of the satellite drawn once (centre 640, 360) and then placed at (x, y) with the size k */
function a64stillSat(key, view, q, o) { if (!STILL[key]) { const c = document.createElement('canvas'); c.width = Math.round(W * K); c.height = Math.round(H * K); const keep = ctx; ctx = c.getContext('2d'); ctx.setTransform(K, 0, 0, K, 0, 0); a64sat(a64view(Object.assign({}, view, { dx: 0, dy: 0 })), q, o); ctx = keep; STILL[key] = { cv: c }; } return STILL[key].cv; }
function a64put(cv, x, y, k) { ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(cv, x - W / 2 * k, y - H / 2 * k, W * k, H * k); ctx.restore(); }

/* ------------------------------------------------------------------ S · title */
function a64title(t) {
  const k = cue('s1', 1) - 0.25, v = Math.max(0, t - k), on = clamp(v / 0.9), sp = v > 0 ? v * (0.5 + 0.5 * on) : 0, yaw = 34 + 1.2 * t - 14 * sp, q = G3.att(0, 0, yaw);
  const c = { cam: [3.4, 2.7, 5.4], fov: 40 }; const E0 = chase({ lat: 24, lon: 20, hdg: 58, r: 1.2, u: 0.0075 * t, cam: c.cam, fov: 40, sun: [0.42, 0.34, -0.72], sat: false });
  const V = a64view({ cam: c.cam, fov: 40, dx: HE ? -296 : 338, dy: -36, scale: 0.60 }), x = io(t, k - 0.5, 0.6);
  a64sat(V, q, { sun: [0.35, 0.6, 0.6], shine: 0.35, xray: x, wheel: [11 * sp, 0, 0] }); return { V: V, q: q, x: x, k: k, sp: sp };
}
function a64titleTop(t, st) {
  shade(0.42, 'start'); const x = X(76), L = AL('left'), kn = cue('s1', 0) - 0.2, a = 1 - lin(t, kn - 0.35, 0.3), V = st.V;
  if (a > 0) grp(a, () => { rise(t, 0.35, () => say(T('Chapter 6 · Topic 4 · Summary'), x, 176, 32, C.star, L, { ls: '0.06em' })); rise(t, 0.5, () => head(T('Attitude'), x, 268, 128, C.text, L)); rise(t, 0.7, () => say(T('Euler angles, sensors, wheels'), x, 366, fitText(T('Euler angles, sensors, wheels'), 560, 40), C.text, L)); });
  const p = io(t, kn, 0.8), off = 1 - lin(t, st.k - 0.5, 0.3); if (p > 0 && off > 0) grp(off, () => { const tr = a64trk(1), s = V.body(st.q, tr.at), S0 = [[X(1210), 60], [X(1040), 40]]; S0.forEach((e, i) => { glowLine(s.x, s.y, e[0], e[1], i ? C.a : C.a, 3.5, p, [12, 8]); a64star(e[0], e[1], 24 - 5 * i, lin(p, 0.7, 0.3)); }); });
  rise(t, kn, () => say(T('Where does it face?'), x, 250, 50, C.a, L)); rise(t, st.k, () => say(T('How does it turn?'), x, 340, 50, C.star, L));
  if (st.sp > 0) { const c = V.body(st.q, [0, 0, 0.12]); a64ring(V, [0, 0, 1], [0, 0, 0.12], 0.62, [1, 0.2, 0], -0.4, 3.9, C.star, 7, { p: io(t, st.k, 0.6) }); a64ring(V, [0, 0, 1], [0, 0, 1.3], 1.5, [0.4, 1, 0], 0.9, -1.5, C.a, 8, { p: io(t, st.k + 0.25, 0.7) }); }
}

/* ------------------------------------------------------------------ A · attitude and its three angles */
const a64A = { cam: [3.4, 2.7, 5.8], fov: 40, sun: [0.5, 0.62, 0.45] };
const a64air = (t, u, o) => chase(Object.assign({ lat: 32, lon: 14, hdg: 62, r: 1.2, u: u, cam: a64A.cam, fov: 40, sun: a64A.sun, sat: false }, o || {}));
function a64a1(t) {
  const c0 = cue('a1', 0), n = cue('a1', 1) - 0.1, y = cue('a1', 2) - 0.1, e = S('a2') - 0.1, u0 = 0.05, E0 = a64air(t, u0);
  const K0 = [[c0 - 0.1, [0, 0, 0]], [c0 + 1.3, [24, -16, 34]], [n + 0.3, [24, -16, 34]], [n + 1.4, [-34, 10, -30]], [n + 1.9, [-34, 10, -30]], [y - 0.3, [16, 44, 60]], [y, [16, 44, 60]], [e - 0.1, [-60, -30, 150]]];
  let q = G3.att(...K0[0][1]); for (let i = 0; i < K0.length - 1; i++) if (t >= K0[i][0]) q = a64mix(G3.att(...K0[i][1]), G3.att(...K0[i + 1][1]), io(t, K0[i][0], K0[i + 1][0] - K0[i][0]));
  const V = a64view({ cam: a64A.cam, fov: 40, dx: SX(150), dy: -36, scale: 0.74 }), p = lin(t, n - 0.1, 0.5);
  if (p > 0) { ctx.save(); ctx.globalAlpha *= p; ctx.strokeStyle = C.b; ctx.lineWidth = 3.5; ctx.setLineDash([14, 12]); ctx.shadowColor = C.b; ctx.shadowBlur = 8 * K; ctx.beginPath(); const i0 = HE ? -50 : -26; for (let i = i0; i <= 50; i++) { const f = i * 0.12, z = V.orb([f, 0, f * f / 34]); i > i0 ? ctx.lineTo(z.x, z.y) : ctx.moveTo(z.x, z.y); } ctx.stroke(); ctx.restore(); }   // the orbit: it runs along X and bends towards the Earth
  a64axes(V, null, { dash: 1, L: 2.6, w: 4, names: false }); a64sat(V, q, { sun: a64A.sun }); return { V: V, q: q, n: n, y: y };
}
function a64a1Top(t, st) {
  shade(0.42, 'start'); const V = st.V, x = X(70), L = AL('left'), c = cue('a1', 0) - 0.2, off = 1 - lin(t, st.n - 0.25, 0.3); a64axes(V, st.q, { L: 2.3, w: 7 });
  if (t > c + 0.6 && off > 0) grp(off, () => a64AX.forEach((v, i) => i !== 1 && a64between(V, v, a64q(st.q, v), 1.75, C.star, 5, io(t, c + 0.8, 0.7))));
  rise(t, c, () => head(T('attitude'), x, 142, 118, C.star, L));
  if (off > 0) grp(off, () => { const w = SX(74); rise(t, c + 0.35, () => { line(x, 262, x + w, 262, C.text, 7); say(T('body frame'), x + SX(94), 262, 38, C.text, L); }); rise(t, c + 1.0, () => { line(x, 326, x + w, 326, C.ink2, 5, [11, 10]); say(T('orbital frame'), x + SX(94), 326, 38, C.ink2, L); }); });
  rise(t, st.n, () => { const w = say(T('a place'), x, 262, 56, C.text, L); strikeOut(HE ? x - w - 12 : x - 12, HE ? x + 12 : x + w + 12, 264, lin(t, st.n + 0.45, 0.25)); });
  const pn = u01(t, st.n + 0.9, 0.5); if (pn > 0) grp(clamp(pn * 1.5), () => a64pin(V.c.x, V.c.y - 158 - 40 * (1 - pn), 1.25, C.b));
  rise(t, st.n + 0.9, () => { say(T('the same point'), x, 350, 38, C.b, L); }); rise(t, st.y, () => say(T('any direction'), x, 412, 46, C.star, L));
}
/* roll, pitch and yaw: the three cards with a dial, and the model turning about one axis at a time */
const a64N3 = ['roll', 'pitch', 'yaw'], a64GR = ['φ', 'θ', 'ψ'];
function a64dial(x, y, r, deg, col) {             // an angle on a dial: zero at the top, positive clockwise
  circle(x, y, r, rgba(C.text, 0.35), 3); for (let i = 0; i < 12; i++) { const a = i * 30 * D2R; line(x + r * 0.84 * Math.sin(a), y - r * 0.84 * Math.cos(a), x + r * Math.sin(a), y - r * Math.cos(a), i ? rgba(C.text, 0.5) : C.text, i ? 2 : 4); }
  if (Math.abs(deg) > 0.5) { ctx.fillStyle = rgba(col, 0.32); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r * 0.8, -a64PI / 2, -a64PI / 2 + deg * D2R, deg < 0); ctx.closePath(); ctx.fill(); } const a = deg * D2R; line(x, y, x + r * 0.86 * Math.sin(a), y - r * 0.86 * Math.cos(a), col, 5.5); dot(x, y, 6, col);
}
const a64cardX = (i) => X(228 + i * 412);
function a64euler(t) {                            // a2 and a3: one satellite, one camera; the angles come from the same numbers as the model
  const k = [0, 1, 2].map((i) => cue('a2', i) - 0.12), z = cue('a3', 0) - 0.1, len = Math.min(k[1] - k[0], k[2] - k[1]) + 0.15, amp = [34, 34, 60], ang = k.map((q, i) => amp[i] * a64bump(t, q, i < 2 ? len : 1.35));
  const u0 = 0.05 + 0.0075 * Math.max(0, t - z), E0 = a64air(t, u0), q = G3.att(ang[0], ang[1], ang[2]), V = a64view({ cam: a64A.cam, fov: 40, dy: mixN(-128, -84, io(t, cue('a3', 1) - 0.75, 0.8)), scale: 0.68 });
  const act = k.map((c, i) => io(t, c - 0.15, 0.3) * (1 - lin(t, i < 2 ? k[i + 1] - 0.15 : z - 0.2, 0.3))), any = Math.max(...act), g = io(t, z, 0.6), nd = cue('a3', 1) - 0.25;
  const AR = [[[1, 0, 0], [1.75, 0, 0], 0.72, [0, 0, -1]], [[0, 1, 0], [0, 1.0, 0], 1.25, [0, 0, -1]], [[0, 0, 1], [0, 0, 1.55], 1.15, [1, -0.6, 0]]];
  AR.forEach(([n, c, r, e], i) => grp(act[i], () => a64ring(V, n, c, r, e, -0.2, 4.4, a64COL[i], 8, { side: 'back', p: io(t, k[i] - 0.1, 0.45) })));
  a64axes(V, null, { dash: 1, L: 2.6, w: 4, names: false, a: [1, 1, 1] }); const nb = io(t, nd, 0.7);
  if (nb > 0) { const A = V.body(q, [0, 0, 1.5]), E = [[-0.42, -0.42], [0.42, -0.42], [0.42, 0.42], [-0.42, 0.42]].map(([a, b]) => V.body(q, [a * 1.15, b * 1.15, 1.5 + 2.75 * nb])); a64cone(A, E, C.star, 1, 0.22); if (nb > 0.9) { ctx.save(); ctx.globalAlpha *= lin(nb, 0.9, 0.1); ctx.strokeStyle = C.star; ctx.fillStyle = rgba(C.star, 0.3); ctx.lineWidth = 4; ctx.beginPath(); E.forEach((z, i) => (i ? ctx.lineTo(z.x, z.y) : ctx.moveTo(z.x, z.y))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } }
  a64sat(V, q, { sun: a64A.sun }); return { V: V, q: q, ang: ang, act: act, any: any, k: k, z: z, g: g, AR: AR, nd: nd };
}
function a64eulerTop(t, st) {
  const { V, q, ang, act, k, z, g, AR } = st, p0 = S('a2') - 0.05; shade(0.30 * lin(t, p0, 0.4), 'bottom');
  a64axes(V, q, { L: 2.3, w: 7, a: act.map((a) => mixN(1, 0.25 + 0.75 * a, st.any)) }); AR.forEach(([n, c, r, e], i) => grp(act[i], () => a64ring(V, n, c, r, e, -0.2, 4.4, a64COL[i], 8, { side: 'front', p: io(t, k[i] - 0.1, 0.45) })));
  if (t > z) { const pf = cue('a3', 2) - 0.2, u = io(t, pf, 0.6); if (u > 0) { [1.95, -1.95].forEach((y) => { const a = V.body(q, [0.06, y, 0]), b = V.body(q, [0.06 + 1.5, y, 0]); glowArrow(a.x, a.y, b.x, b.y, C.b, 8, u); }); const s = V.body(q, [1.7, 1.95, 0]); rise(t, pf, () => say(T('panels forward'), s.x + 14, s.y + 24, 36, C.b, 'left')); }
    rise(t, st.nd, () => { const n = V.orb([0, 0, 4.25]); say(T('nadir'), n.x - 66, n.y - 4, 42, C.star, 'right'); }); }
  const cd = 1 - lin(t, st.nd - 0.45, 0.35); if (cd > 0) grp(cd, () => a64N3.forEach((n, i) => rise(t, k[i] - 0.15, () => {
    const x = a64cardX(i), w = 388, y = 478, h = 122, on = act[i], col = a64COL[i]; glass(x - w / 2, y, w, h, { a: 0.86, edge: on > 0.4 ? col : hx(col, '77'), lw: 1.5 + 2 * on });
    const dx = x + SX(-w / 2 + 66), v = Math.round(ang[i]); a64dial(dx, y + h / 2, 42, ang[i], col); const tx = x + SX(-w / 2 + 128); say(T(n), tx, y + 44, 46, col, AL('left'), { shadow: 0 });
    const s1 = T('about'), ww = measure(s1, F.SN(30)); grp(1 - g, () => { say(s1, tx, y + 90, 30, C.text, AL('left'), { shadow: 0, w: 600 }); say(a64SYM[i], tx + SX(ww + 20), y + 90, 34, col, 'center', { shadow: 0 }); }); grp(g, () => say('0°', tx, y + 90, 40, C.text, AL('left'), { shadow: 0 }));
    grp(1 - g, () => text(a64GR[i], x + SX(w / 2 - 38), y + 62, rgba(col, 0.95), 'italic 600 50px "STIX Two Text"'));
  })));
}

/* the ground below, to scale: the satellite at 500 km, the camera's line meets the ground at the true place of every tilt */
const a64KM = 1 / 6371, a64R0 = 1 + 500 * a64KM, a64G = { sun: [-0.45, 0.8, 0.55], lat: 38, lon: 24, hdg: 348, cam: [-1260, 1010, 560], look: [90, 118, 30], fov: 37 };
function a64ground(t, u, dx) {
  const T0 = track6(a64G.lat, a64G.lon, a64G.hdg, a64R0, u), pt = (v) => G3.add(T0.S, T0.m([v[0] * a64KM, (v[1] - 500) * a64KM, v[2] * a64KM]));                                                    // km from the point under the satellite: forward, up, right
  const P = G3.earth({ cam: pt([a64G.cam[0], a64G.cam[1] + 500, a64G.cam[2]]), look: pt([a64G.look[0], a64G.look[1], a64G.look[2]]), up: T0.U, fov: a64G.fov, sun: T0.m(a64G.sun), sky: 'still', clouds: 0.22, dx: dx || 0 });
  const on = (f, r) => G3.unit(G3.add(G3.add(T0.U, T0.F, Math.tan(f * a64KM)), T0.R, Math.tan(r * a64KM)));                                                                                       // a place f km ahead and r km to the right of the point below
  const hit = (d) => { const D = T0.m([d[0], -d[2], d[1]]), b = G3.dot(T0.S, D), s = -b - Math.sqrt(b * b - (a64R0 * a64R0 - 1)); return G3.add(T0.S, D, s); };                                       // where a line of sight (orbital frame) meets the ground
  return { P: P, T: T0, on: on, hit: hit, s: P(T0.S), pt: pt };
}
function a64tilt(t) {
  const r0 = cue('a4', 0) - 0.05, p0 = cue('a4', 1) - 0.15, y0 = cue('a5', 0) - 0.1, roll = -20 * (io(t, r0, 1.3) - io(t, p0 - 0.55, 0.9)), pitch = 30 * (io(t, p0, 1.3) - io(t, S('a5') - 0.55, 0.9)), yaw = 90 * io(t, y0 + 0.2, 2.1);
  const G = a64ground(t, 0, SX(HE ? 0 : 30)), q = G3.att(roll, pitch, yaw), { P } = G, line3 = (f) => Array.from({ length: 40 }, (_, i) => f(i / 39));
  for (let k = -400; k <= 700; k += 100) G3.path3(P, line3((u) => G.on(k, -400 + 800 * u)), 'rgba(255,255,255,.16)', 1.5); for (let k = -400; k <= 400; k += 100) if (k) G3.path3(P, line3((u) => G.on(-400 + 1100 * u, k)), 'rgba(255,255,255,.16)', 1.5);
  G3.path3(P, line3((u) => G.on(-460 + 1700 * u, 0)), C.b, 5, { glow: 8 });
  const w = 3.2, F4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => P(G.hit(G3.unit(a64q(q, [a * Math.tan(w * D2R), b * Math.tan(w * D2R), 1]))))), n = P(G.on(0, 0)), f = P(G.hit(a64q(q, [0, 0, 1])));
  const V = a64view({ cam: G3.mul(G3.unit(a64G.cam), 9), fov: 36, dx: G.s.x - 640, dy: G.s.y - 360, scale: 0.54 });
  line(G.s.x, G.s.y, n.x, n.y, 'rgba(255,255,255,.75)', 3, [6, 9]); circle(n.x, n.y, 9, C.text, 3);
  const A = V.body(q, [0, 0, 1.5]); a64cone(A, F4, C.star, 1, 0.22); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 14 * K; ctx.strokeStyle = C.star; ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.fillStyle = rgba(C.star, 0.30); ctx.beginPath(); F4.forEach((z, i) => (i ? ctx.lineTo(z.x, z.y) : ctx.moveTo(z.x, z.y))); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  a64sat(V, q, { sun: a64G.sun, bloom: 0.25 }); return { G: G, V: V, q: q, n: n, f: f, roll: roll, pitch: pitch, yaw: yaw, r0: r0, p0: p0, y0: y0 };
}
function a64tiltTop(t, st) {
  const { G, V, q, n, f, r0, p0, y0 } = st, P = G.P, x = X(66), L = AL('left'); shade(0.40, 'start'); a64note('distances to scale', X(66), 584, L);
  const seg = (t0, t1, fn) => { if (t > t0 && t < t1) grp(1 - lin(t, t1 - 0.3, 0.3), fn); }, name = (i, t0, v) => rise(t, t0, () => { say(T(a64N3[i]), x, 96, 50, a64COL[i], L); say(a64deg(Math.round(v)), x, 176, 96, C.text, L); });
  const axis = (i, n3, r, a0, a1, c, e, p) => { a64ring(V, n3, c, r, e, a0, a1, a64COL[i], 6, { p: p }); };
  seg(r0 - 0.2, p0 - 0.35, () => {
    name(0, r0 - 0.15, st.roll); a64axes(V, q, { L: 2.7, w: 5, a: [1, 0, 0], size: 28 }); axis(0, [-1, 0, 0], 1.9, -0.1, 0.9, [0, 0, 0], [0, 0, 1], io(t, r0, 1.2));
    const d = io(t, r0 + 1.0, 0.7); if (d > 0) { const y = (o) => P(G.on(o, 0)), a = P(G.on(-52, 0)), b = P(G.on(-52, 183)); glowArrow(a.x, a.y, b.x, b.y, C.star, 6, d); } rise(t, r0 + 1.5, () => { const b = P(G.on(-60, 183)); say('183 ' + T('km'), HE ? b.x - 40 : b.x + 6, b.y + 52, 62, C.star, HE ? 'center' : 'center'); say(T('to the right'), HE ? b.x - 40 : b.x + 6, b.y + 100, 34, C.text); });
  });
  seg(p0 - 0.2, S('a5') - 0.25, () => {
    name(1, p0 - 0.15, st.pitch); a64axes(V, q, { L: HE ? 3.05 : 3.6, w: 5, a: [0, 1, 0], size: 28 }); axis(1, [0, 1, 0], 1.9, -0.1, 0.9, [0, 0, 0], [0, 0, 1], io(t, p0, 1.2));
    const c = cue('a4', 2) - 0.25, d = io(t, c - 0.1, 0.8); if (d > 0) { const a = P(G.on(12, 34)), b = P(G.on(285, 34)); glowArrow(a.x, a.y, b.x, b.y, C.star, 6, d); const R = (f) => P(G3.mul(G.on(f, 0), a64R0)), m = 293 * d; G3.path3(P, Array.from({ length: 20 }, (_, i) => G3.mul(G.on(40 + (m - 40) * i / 19, 0), a64R0)), C.b, 5, { dash: [12, 10] }); const e = R(m), z = P(G.on(m, 0)); if (d > 0.5) { grp(lin(d, 0.5, 0.5), () => { line(e.x, e.y, z.x, z.y, 'rgba(255,255,255,.75)', 3, [6, 9]); }); } ctx.save(); ctx.shadowColor = C.b; ctx.shadowBlur = 16 * K; dot(e.x, e.y, 9, C.b); ctx.restore(); } rise(t, c, () => { const s = T('about 40 seconds ahead'); say(s, X(66), 262, fitText(s, HE ? 330 : 470, 44), C.star, L); });
  });
  if (t > y0 - 0.2) { name(2, y0 - 0.15, st.yaw); a64axes(V, q, { L: 2.9, w: 5, a: [0, 0, 1], size: 28 }); axis(2, [0, 0, 1], 2.4, -0.7, 0.75, [0, 0, 0.6], [1, 1, 0], io(t, y0, 1.2));
    const c1 = cue('a5', 1) - 0.2, c2 = cue('a5', 2) - 0.2; rise(t, c1, () => { pulse(n.x, n.y, t, C.star, 46); say(T('the camera stays'), x, 270, fitText(T('the camera stays'), 440, 42), C.star, L); });
    rise(t, c2, () => { const u = io(t, c2, 0.6); [1.95, -1.95].forEach((yy) => { const a = V.body(q, [0.05, yy, 0]), b = V.body(q, [2.1, yy, 0]); glowArrow(a.x, a.y, b.x, b.y, C.b, 7, u); }); say(T('the panels turn'), x, 336, fitText(T('the panels turn'), 440, 42), C.b, L); }); }
}

/* ------------------------------------------------------------------ B · the order of the turns */
/* Two satellites, the same two quarter turns about the body's own axes: one rolls (to the right: about -X) and then yaws, the other yaws and then rolls. */
const a64BV = { cam: [3.0, 3.1, 6.2], fov: 36, scale: 0.42 }, a64Bsun = [0.55, 0.7, 0.55];
const a64pair = (s, i, u1, u2) => { const R = G3.Q([-1, 0, 0], s * (i ? u2 : u1)), Yw = G3.Q([0, 0, 1], s * (i ? u1 : u2)); return i ? Yw.multiply(R) : R.multiply(Yw); };                                            // i = 0: roll, yaw; i = 1: yaw, roll
const a64bx = (i) => X(330 + i * 620);
function a64order(t) {
  skyBack(t, { key: 3 }); const c1 = cue('b1', 1) - 0.15, c2 = cue('b1', 2) - 0.15, u1 = io(t, c1 + 0.15, Math.min(1.25, c2 - c1 - 0.35)), u2 = io(t, c2 + 0.1, Math.min(1.2, S('b2') - c2 - 0.25)), st = { u1: u1, u2: u2, c1: c1, c2: c2, V: [] };
  [0, 1].forEach((i) => {
    const V = a64view(Object.assign({}, a64BV, { dx: a64bx(i) - 640, dy: -62 })), q = a64pair(90, i, u1, u2), ax = [i ? [0, 0, 1] : [-1, 0, 0], i ? [-1, 0, 0] : [0, 0, 1]], n2 = a64q(a64pair(90, i, 1, 0), ax[1]), on = [lin(t, c1, 0.3) * (1 - lin(t, c2 - 0.3, 0.3)), lin(t, c2 - 0.1, 0.3) * (1 - lin(t, c2 + 1.25, 0.4))];
    const e1 = i ? [1, -0.6, 0] : [0, 0, -1], n = [ax[0], n2], ce = [i ? [0, 0, 1.55] : [1.8, 0, 0], G3.mul(n2, i ? -1.8 : 1.55)], r = [i ? 1.15 : 0.8, i ? 0.8 : 1.15], col = [i ? C.a : C.b, i ? C.b : C.a], e = [e1, i ? [0, 0, -1] : a64q(a64pair(90, i, 1, 0), [1, -0.6, 0])];
    const arrows = (side) => [0, 1].forEach((k) => grp(on[k], () => a64ring(V, n[k], ce[k], r[k], e[k], -0.2, 4.4, col[k], 7, { side: side, p: io(t, [c1, c2][k] - 0.05, 0.4) })));
    arrows('back'); a64axes(V, null, { dash: 1, L: 2.7, w: 3.5, names: false }); a64sat(V, q, { sun: a64Bsun, shine: 0.25, bloom: 0.2 }); a64axes(V, q, { L: 2.2, w: 6, size: 30 }); arrows('front'); st.V.push(V);
  }); return st;
}
function a64step(x, y, n, ax, on, w) {            // one step: its number, the name of the turn and the size
  w = w || 262; const col = a64COL[ax]; glass(x - w / 2, y - 36, w, 72, { a: 0.84, r: 18, edge: on > 0.3 ? col : hx(col, '77'), lw: 1.5 + 2 * on }); badge(n, x + SX(-w / 2 + 38), y, 21, col, on > 0.3);
  const s = T(a64N3[ax]), L = AL('left'); say(s, x + SX(-w / 2 + 72), y + 1, 36, col, L, { shadow: 0 }); say('90°', x + SX(w / 2 - 20), y + 1, 34, C.text, AL('right'), { shadow: 0 });
}
function a64orderTop(t, st) {
  const { c1, c2 } = st, tr = cue('b1', 0) - 0.15, a = 1 - lin(t, c1 - 0.3, 0.3); shade(0.5, 'top');
  if (a > 0) grp(a, () => rise(t, tr, () => { const w = head(T('a trap'), 640 + SX(34), 76, 110, C.d); a64warn(640 + SX(34 - w / 2 - 56), 70, 30, C.d); })); rise(t, c1 - 0.05, () => head(T('the same two turns'), 640, 66, 84, C.text));
  rise(t, c2, () => say(T('opposite order'), 640, 134, 40, C.star));
  [0, 1].forEach((i) => [0, 1].forEach((k) => rise(t, c1 + 0.05 + i * 0.12 + k * 0.08, () => { const ax = i === k ? 0 : 2, on = k ? lin(t, c2 - 0.1, 0.3) * (1 - lin(t, c2 + 1.35, 0.4)) : lin(t, c1, 0.3) * (1 - lin(t, c2 - 0.3, 0.3)); a64step(a64bx(i) + SX(k ? 142 : -142), 558, k + 1, ax, on); }, 40)));
}
function a64warn(x, y, r, col) { ctx.save(); ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r * 1.1, y + r * 0.86); ctx.lineTo(x - r * 1.1, y + r * 0.86); ctx.closePath(); ctx.stroke(); line(x, y - r * 0.28, x, y + r * 0.26, col, 6); dot(x, y + r * 0.56, 3.6, col); ctx.restore(); }
/* one single turn of 120 degrees takes the first attitude to the second */
const a64ends = () => { const A = a64pair(90, 0, 1, 1), B = a64pair(90, 1, 1, 1), r = B.clone().multiply(A.clone().invert()); if (r.w < 0) r.set(-r.x, -r.y, -r.z, -r.w); const s = Math.sqrt(1 - r.w * r.w); return { A: A, B: B, n: [r.x / s, r.y / s, r.z / s], th: 2 * Math.acos(r.w) / D2R }; };
function a64gap(t) {
  skyBack(t, { key: 3 }); const E0 = a64ends(), g = io(t, S('b2') - 0.05, 0.8), h = cue('b2', 0) - 0.3, u = io(t, h, 1.5), V0 = a64BV;
  [E0.A, E0.B].forEach((q, i) => { const cv = a64stillSat('a64end' + i, V0, q, { sun: a64Bsun, shine: 0.25, bloom: 0.2 }), x = mixN(a64bx(i), X(214 + i * 852), g), y = mixN(298, 232, g), k = mixN(1, 0.86, g); a64put(cv, x, y, k); });
  const V = a64view(Object.assign({}, V0, { dx: 0, dy: -128, scale: 0.40 })), q = G3.Q(E0.n, E0.th * u).multiply(E0.A.clone()), st = { E: E0, V: V, q: q, g: g, h: h, u: u };
  grp(lin(t, h - 0.55, 0.4), () => { const e = [1, 0, 0], a = V.orb(G3.mul(E0.n, -2.5)), b = V.orb(G3.mul(E0.n, 2.5)); line(a.x, a.y, b.x, b.y, rgba(C.star, 0.85), 4, [10, 9]); a64sat(V, q, { sun: a64Bsun, shine: 0.25, bloom: 0.2 }); const L = 2.9, f0 = a64q(E0.A, [1, 0, 0]), ca = G3.dot(f0, E0.n); a64ring(V, E0.n, G3.mul(E0.n, L * ca), L * Math.sqrt(1 - ca * ca), f0, 0, E0.th * D2R, C.star, 8, { p: u }); const z = V.body(q, [L - 0.12, 0, 0]); glowArrow(V.c.x, V.c.y, z.x, z.y, C.b, 7); });
  return st;
}
function a64gapTop(t, st) {
  const o = cue('b2', 1) - 0.15; rise(t, st.h, () => say(Math.round(st.E.th * st.u) + '°', 640, 508, 112, C.star, 'center', { shadow: 26 }));
  [0, 1].forEach((i) => { const x = X(214 + i * 852); grp(lin(st.g, 0.6, 0.4), () => [0, 1].forEach((k) => { const ax = i === k ? 0 : 2; const b0 = st.h + 1.9, z = t > b0 ? a64bump((t - b0) % 1.9, k * 0.55, 0.8) : 0; badge(k + 1, x + SX(-96), 470 + k * 58, 20 + 3 * z, a64COL[ax]); if (z > 0) circle(x + SX(-96), 470 + k * 58, 24 + 6 * z, rgba(a64COL[ax], z), 3); say(T(a64N3[ax]), x + SX(-62), 471 + k * 58, 38, a64COL[ax], AL('left')); })); });
  if (st.u > 0) [0, 1].forEach((i) => { const p = io(t, st.h - 0.1 + i * 1.3, 0.4); glowArrow(X(i ? 800 : 380), 232, X(i ? 890 : 470), 232, C.star, 7, p); });
  rise(t, o, () => say(T('the order counts'), 640, 584, 44, C.text));
}
/* the smaller the turns, the smaller the gap: both satellites on one place */
function a64small(t) {
  skyBack(t, { key: 3 }); const c0 = cue('b3', 0), c1 = cue('b3', 1), s0 = 90 * Math.pow(10 / 90, io(t, c0 - 0.15, 1.5)), s = t < c1 - 0.3 ? s0 : mixN(10, 5, io(t, c1 - 0.25, 0.8)), A = a64pair(s, 0, 1, 1), B = a64pair(s, 1, 1, 1), r = B.clone().multiply(A.clone().invert()), gap = 2 * Math.acos(Math.min(1, Math.abs(r.w))) / D2R;
  const V = a64view({ cam: a64BV.cam, fov: 36, scale: 0.76, dx: SX(250), dy: -76 }); a64sat(V, A, { sun: a64Bsun, shine: 0.25, bloom: 0.2 }); grp(0.55, () => a64sat(V, B, { sun: a64Bsun, shine: 0.25, bloom: 0 })); a64axes(V, A, { L: 2.3, w: 7, names: false }); a64axes(V, B, { L: 2.3, w: 7, names: false, dash: 1 }); return { s: s, gap: gap };
}
function a64smallTop(t, st) {
  shade(0.5, 'start'); const x = X(70), L = AL('left'), c0 = cue('b3', 0) - 0.15, c1 = cue('b3', 1) - 0.1, five = st.s < 5.05; rise(t, c0, () => { say(T('each turn'), x, 128, 36, C.text, L); say(Math.round(st.s) + '°', x, 208, 96, C.text, L); });
  rise(t, c0 + 0.3, () => { say(T('the gap'), x, 330, 36, C.star, L); const s = five ? T('under 0.5°') : st.gap >= 9.95 ? Math.round(st.gap) + '°' : st.gap.toFixed(1) + '°'; say(s, x, 424, fitText(s, 440, 128), C.star, L, { shadow: 26 }); });
}
/* the agreed order: yaw, pitch, roll, each about the body's own axis */
const a64OR = [2, 1, 0];
function a64agreed(t) {
  skyBack(t, { key: 3 }); const c = cue('b3', 2), e = S('T2') + 0.1, d = Math.min(0.72, (e - c) / 3), k = [0, 1, 2].map((i) => c - 0.15 + i * d), u = k.map((q) => io(t, q, d * 0.95)), v = [42, 20, 24], V = a64view({ cam: a64A.cam, fov: 36, scale: 0.66, dy: -84, dx: HE ? -84 : 0 });
  const q = G3.att(v[2] * u[2], v[1] * u[1], v[0] * u[0]), q1 = G3.att(0, 0, v[0]), q2 = G3.att(0, v[1], v[0]), n = [[0, 0, 1], a64q(q1, [0, 1, 0]), a64q(q2, [1, 0, 0])], ce = [1.55, 0.9, 1.8], r = [1.15, 1.25, 0.8], ed = [a64q(q1, [1, -0.6, 0]), [0, 0, -1], [0, 0, -1]], on = u.map((z, i) => lin(t, k[i], 0.15) * (1 - lin(t, k[i] + d + 0.1, 0.25)));
  const ar = (side) => [0, 1, 2].forEach((i) => grp(on[i], () => a64ring(V, n[i], G3.mul(n[i], ce[i]), r[i], ed[i], -0.2, 4.4, a64COL[a64OR[i]], 8, { side: side, p: io(t, k[i], 0.35) }))); ar('back'); a64axes(V, null, { dash: 1, L: 2.6, w: 4, names: false }); a64sat(V, q, { sun: [0.1, 0.85, 0.5], shine: 0.25 }); a64axes(V, q, { L: 2.2, w: 6, size: 30 }); ar('front');
  return { k: k, on: on };
}
function a64agreedTop(t, st) {
  rise(t, st.k[0] - 0.75, () => head(T('the agreed order'), X(64), 66, 78, C.text, AL('left')));
  a64OR.forEach((ax, i) => rise(t, st.k[i], () => { const x = X(228 + i * 412), w = 340, y = 540, col = a64COL[ax]; glass(x - w / 2, y - 48, w, 96, { a: 0.86, edge: col, lw: 1.5 + 2 * st.on[i] }); badge(i + 1, x + SX(-w / 2 + 54), y, 28, col); say(T(a64N3[ax]), x + SX(-w / 2 + 104), y + 2, 52, col, AL('left'), { shadow: 0 }); if (i) glowArrow(X(228 + i * 412 - 236), y, X(228 + i * 412 - 178), y, C.text, 6); }, 36, 0.35));
}

/* ------------------------------------------------------------------ C · measuring the attitude */
/* The satellite over the Earth with three known directions around it (orbital frame): the Sun up on the right, a star up on the left, the Earth below. */
const a64SUN = G3.unit([0.80, 0.10, -0.62]), a64STAR = G3.unit([-0.78, 0.42, -0.58]), a64DN = [0, 0, 1], a64C = { cam: [3.4, 2.5, 5.8], fov: 40 };
function a64dash(V, d, r0, r1, col, p, t) { if (p <= 0) return; const a = V.orb(G3.mul(d, r0)), b = V.orb(G3.mul(d, r1)); glowLine(a.x, a.y, b.x, b.y, col, 4.5, p, [13, 10], -t * 24); }
function a64sky3(t, dx, sc) { const E0 = a64air(t, 0.28 + 0.0075 * (t - S('T2')), { lat: 8, lon: -62, sun: a64w(a64SUN) }), V = a64view({ cam: a64C.cam, fov: 40, dx: dx, dy: -66, scale: sc }); return V; }
function a64known(t) {
  const c = [0, 1, 2, 3].map((i) => cue('c1', i) - 0.2), earth = (c[2] + 0.1 + c[3]) / 2 + 0.05, V = a64sky3(t, 0, 0.62), q = G3.att(8 * Math.sin((t - S('T2')) * 0.8), 6 * Math.sin((t - S('T2')) * 0.6 + 1), 12 * Math.sin((t - S('T2')) * 0.5)), all = 0.35 * io(t, c[1], 0.6);
  const L = [[a64SUN, c[2], C.star, 4.4], [a64DN, earth, C.a, 3.7], [a64STAR, c[3], '#cfe6ff', 4.4]]; L.forEach(([d, k, col, r]) => { grp(Math.max(all, io(t, k, 0.4)), () => a64dash(V, d, 1.0, r, col, Math.max(io(t, c[1], 0.7), 0), t)); });
  const s = V.orb(G3.mul(a64SUN, 4.75)), z = V.orb(G3.mul(a64STAR, 4.7)), e = V.orb([0, 0, 3.75]); sunGlow(s.x, s.y, 17, Math.max(all, io(t, c[2], 0.4))); a64star(z.x, z.y, 30, Math.max(all, io(t, c[3], 0.4))); if (t > earth) { grp(io(t, earth, 0.4), () => { ctx.save(); ctx.shadowColor = C.a; ctx.shadowBlur = 16 * K; dot(e.x, e.y, 10, C.a); ctx.restore(); circle(e.x, e.y, 22, C.a, 3.5); }); }
  a64sat(V, q, { sun: a64w(a64SUN) }); return { V: V, c: c, s: s, z: z, e: e, earth: earth };
}
function a64meter(x, y, r, t) {                   // a dial that would show the attitude: it does not exist
  ctx.save(); circle(x, y, r, C.ink2, 4, [12, 9]); for (let i = 0; i <= 8; i++) { const a = (-120 + i * 30) * D2R; line(x + r * 0.76 * Math.sin(a), y - r * 0.76 * Math.cos(a), x + r * 0.9 * Math.sin(a), y - r * 0.9 * Math.cos(a), C.ink2, 3); } text('?', x, y - r * 0.05, C.ink2, F.SN(Math.round(r * 0.95))); ctx.restore();
}
function a64knownTop(t, st) {
  const { c, s, z, e } = st, a = 1 - lin(t, c[1] - 0.15, 0.3), x = X(200), y = 236; if (a > 0) grp(a, () => rise(t, c[0], () => { a64meter(x, y, 104, t); say(T('attitude meter'), x, y + 150, fitText(T('attitude meter'), 330, 42), C.text); const p = lin(t, c[0] + 0.75, 0.3); if (p > 0) glowLine(x - 96, y + 92, x + 96, y - 92, C.d, 9, p); }));
  rise(t, c[2], () => say(T('the Sun'), s.x + 34, s.y + 78, 46, C.star)); rise(t, c[3], () => say(T('a star'), z.x - 52, z.y + 76, 46, '#cfe6ff')); rise(t, st.earth, () => say(T('the Earth'), e.x + 46, e.y - 42, 46, C.a, 'left'));
}
/* what a sensor sees: the direction d (body frame) on a dial whose centre is the sensor's own axis b, rim 90 degrees; hollow when it is behind the sensor */
function a64sensor(x, y, r, o) {
  const g = ctx.createRadialGradient(x, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#1c2a50'); g.addColorStop(1, '#070d20'); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 22 * K; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); circle(x, y, r, o.col, 4); circle(x, y, r * 0.5, rgba(C.text, 0.25), 2); line(x - r, y, x + r, y, rgba(C.text, 0.25), 2); line(x, y - r, x, y + r, rgba(C.text, 0.25), 2);
  const at = (d) => { const u = G3.dot(d, o.e1), v = G3.dot(d, o.e2), w = G3.dot(d, o.b); return [x + u * r * 0.94, y + v * r * 0.94, w]; }; if (o.trail) { ctx.save(); ctx.strokeStyle = rgba(o.col, 0.75); ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.setLineDash([2, 10]); ctx.beginPath(); o.trail.forEach((d, i) => { const q = at(d); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); }
  const q = at(o.d); if (o.sun) sunGlow(q[0], q[1], r * 0.115, 1); else { ctx.save(); ctx.shadowColor = o.col; ctx.shadowBlur = 14 * K; if (q[2] < 0) circle(q[0], q[1], r * 0.13, o.col, 4.5); else { dot(q[0], q[1], r * 0.14, o.col); dot(q[0] - r * 0.03, q[1] - r * 0.03, r * 0.05, '#dff1ff'); } ctx.restore(); } return q;
}
const a64QS = (deg) => { const w = a64SUN; return G3.Q(w, deg); }, a64inv = (q, v) => a64q(q.clone().invert(), v);
const a64SB = (() => { const b = G3.unit([0.92, -0.16, -0.36]), e1 = G3.unit(G3.cross([0, 0, 1], b)), e2 = G3.cross(b, e1); return { b: b, e1: e1, e2: e2 }; })();                                      // the Sun sensor's axis, fixed in the body near the Sun line
function a64two(t) {                              // c2 and c3: the satellite turns about the Sun line; the first dial cannot tell, the second can
  const r0 = cue('c2', 1) - 0.1, r1 = cue('c3', 0) + 0.5, r2 = cue('c3', 1) - 0.1, a = 120 * io(t, r0, cue('c2', 2) - r0 - 0.1) - 120 * io(t, r1, r2 - r1 + 0.2), q = a64QS(a), two = io(t, cue('c3', 0) - 0.3, 0.6), V = a64sky3(t, SX(176), 0.60);
  a64dash(V, a64SUN, 1.0, 4.4, C.star, 1, t); grp(two, () => a64dash(V, a64DN, 1.0, 3.7, C.a, two, t)); const s = V.orb(G3.mul(a64SUN, 4.75)), e = V.orb([0, 0, 3.75]); sunGlow(s.x, s.y, 17, 1); grp(two, () => { dot(e.x, e.y, 10, C.a); circle(e.x, e.y, 22, C.a, 3.5); });
  const go = [[r0, cue('c2', 2) - 0.1, 1], [r1, r2 + 0.1, -1]], ar = (side) => go.forEach(([x0, x1, d]) => { const p = io(t, x0 - 0.1, 0.5) * (1 - lin(t, x1, 0.4)); if (p > 0) grp(1 - lin(t, x1, 0.4), () => a64ring(V, a64SUN, G3.mul(a64SUN, 2.15), 0.85, [0, 1, 0], d > 0 ? -0.6 : 4.0, d > 0 ? 4.0 : -0.6, C.star, 8, { side: side, p: io(t, x0 - 0.1, 0.5) })); });
  ar('back'); a64sat(V, q, { sun: a64w(a64SUN) }); ar('front'); a64axes(V, q, { L: 2.2, w: 6, names: false, a: [0.9, 0.9, 0.9] }); return { V: V, q: q, a: a, two: two, r0: r0, r1: r1 };
}
function a64twoTop(t, st) {
  shade(0.45, 'start'); const { q, two } = st, x = X(196), xl = X(338), L = AL('left'), y1 = mixN(270, 160, two), r = mixN(140, 104, two), no = cue('c2', 2) - 0.2, ru = cue('c3', 1) - 0.15, tw = cue('c3', 2) - 0.15;
  rise(t, S('c2') + 0.05, () => { a64sensor(x, y1, r, { b: a64SB.b, e1: a64SB.e1, e2: a64SB.e2, d: a64inv(q, a64SUN), col: C.star, sun: 1 }); grp(1 - two, () => say(T('Sun sensor'), x, y1 + r + 44, fitText(T('Sun sensor'), 330, 44), C.star)); grp(two, () => fitLines(T('Sun sensor'), F.SN(36), 160).forEach((l, i, A) => say(l, xl, y1 + (i - (A.length - 1) / 2) * 44, 36, C.star, L))); });
  const z = lin(t, no, 0.2) * (1 - two); if (z > 0) grp(z, () => rise(t, no, () => say(T('no change'), x, y1 + r + 108, 48, C.d)));
  if (two > 0) grp(two, () => { const y2 = 404, tr = Array.from({ length: 40 }, (_, i) => a64inv(a64QS(st.a + (120 - st.a) * i / 39), a64DN)); a64sensor(x, y2, 104, { b: [0, 0, 1], e1: [0, 1, 0], e2: [-1, 0, 0], d: a64inv(q, a64DN), col: C.a, trail: st.a < 119 ? tr : null }); fitLines(T('Earth sensor'), F.SN(36), 160).forEach((l, i, A) => say(l, xl, y2 + (i - (A.length - 1) / 2) * 44, 36, C.a, L)); });
  const ck = u01(t, ru, 0.4); if (ck > 0) grp(ck, () => [160, 404].forEach((y) => { dot(x + SX(84), y - 84, 27, '#0b2a22'); circle(x + SX(84), y - 84, 27, C.c, 3.5); checkMark(x + SX(84), y - 84, 1.6, C.c); })); rise(t, tw, () => say(T('two different directions'), X(64), 564, fitText(T('two different directions'), 560, 48), C.c, L));
}
/* what an angle is worth on the ground from 500 km: three circles of error on one real map, 32 px to a kilometre */
const a64M = { x: 858, y: 318, km: 32 };
function a64quay(x, y, s) {                       // a quay drawn from above, s px to a metre; the target is the corner of a warehouse roof at (x, y)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#1d4c6b'; ctx.fillRect(-80, -80, 160, 160); ctx.fillStyle = '#9b9a8e'; ctx.fillRect(-80, -80, 88, 160); ctx.fillStyle = '#c9c5b4'; ctx.fillRect(4, -80, 5, 160); ctx.fillStyle = '#6f7178'; ctx.fillRect(-60, -80, 12, 160); ctx.strokeStyle = '#e9e4c8'; ctx.lineWidth = 0.6; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(-54, -80); ctx.lineTo(-54, 80); ctx.stroke(); ctx.setLineDash([]);
  [['#d8d3c6', -40, -46, 30, 34], ['#e2ddd0', -40, 14, 30, 40]].forEach(([c, a, b, w, h]) => { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(a + 3, b + 3, w, h); ctx.fillStyle = c; ctx.fillRect(a, b, w, h); ctx.fillStyle = 'rgba(0,0,0,.10)'; ctx.fillRect(a + w / 2, b, w / 2, h); }); const cc = ['#c25b4a', '#4a86c2', '#d39a3c', '#5aa46a', '#8f6bb0']; for (let i = 0; i < 9; i++) { ctx.fillStyle = cc[i % 5]; ctx.fillRect(-5 + (i % 2) * 4, -44 + i * 7 + (i > 4 ? 30 : 0), 3, 6); }
  ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.beginPath(); ctx.roundRect(16, -38, 15, 92, 7); ctx.fill(); ctx.fillStyle = '#e8edf5'; ctx.beginPath(); ctx.moveTo(14, 48); ctx.lineTo(14, -30); ctx.quadraticCurveTo(21, -52, 28, -30); ctx.lineTo(28, 48); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#b8483c'; ctx.fillRect(16.5, 30, 9, 13); ctx.fillStyle = '#3c5a86'; ctx.fillRect(17, -24, 8, 44); ctx.restore();
}
function a64map(t) {
  const mx = X(a64M.x), my = a64M.y, u = lin(t, S('c4') - 0.4, 14), z = 1.02 + 0.03 * u, sc = 1; ctx.save(); ctx.translate(mx, my); ctx.scale(z * sc, z * sc); ctx.translate(-520, -420); ctx.drawImage(IMG.port, 0, 0, W, H); ctx.restore();
  const cover = [mx - 520 * z, my - 420 * z, mx + 760 * z, my + 300 * z], C0 = '#0a1430', fade = (x0, y0, x1, y1, bx, by, bw, bh) => { const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, C0); g.addColorStop(1, rgba(C0, 0)); ctx.fillStyle = g; ctx.fillRect(bx, by, bw, bh); };
  if (cover[0] > 0) { ctx.fillStyle = C0; ctx.fillRect(0, 0, cover[0] + 1, H); fade(cover[0], 0, cover[0] + 190, 0, cover[0], 0, 190, H); } if (cover[2] < W) { ctx.fillStyle = C0; ctx.fillRect(cover[2] - 1, 0, W - cover[2] + 1, H); fade(cover[2], 0, cover[2] - 190, 0, cover[2] - 190, 0, 190, H); } if (cover[3] < H) { ctx.fillStyle = C0; ctx.fillRect(0, cover[3] - 1, W, H - cover[3] + 1); fade(0, cover[3], 0, cover[3] - 50, 0, cover[3] - 50, W, 50); }
  shade(0.30, 'all'); return { x: mx, y: my, z: z };
}
/* a moment inside a row: the fraction f of the way from the word k to the next word of the row (or to the row's end); so a number lands on its word in both languages */
const a64btw = (id, k, f) => { const a = cue(id, k), n = R[id].cues && R[id].cues[k + 1] !== undefined ? cue(id, k + 1) : E(id); return a + f * (n - a); };
const a64ER = [['star tracker', '8 arcseconds', '19 m', C.c, 0.56], ['Sun sensor', '0.1 degree', '870 m', C.star, 0.50], ['magnetometer', '1 degree', '8.7 km', C.b, 0.48]];
function a64err(x, y, r, col, p) { if (p <= 0) return; const q = r * (0.25 + 0.75 * p); ctx.save(); ctx.globalAlpha *= clamp(p * 2); ctx.fillStyle = rgba(col, 0.16); ctx.beginPath(); ctx.arc(x, y, q, 0, 7); ctx.fill(); ctx.shadowColor = 'rgba(2,5,14,.9)'; ctx.shadowBlur = 10 * K; circle(x, y, q, col, 5); ctx.restore(); }
function a64mapTop(t, m) {
  const k = [0, 1, 2].map((i) => cue('c4', i) - 0.2), n = a64ER.map((e, i) => a64btw('c4', i, e[4]) - 0.15), L = AL('left'), x = m.x, y = m.y;
  a64err(x, y, 8.7 * a64M.km * m.z, C.b, io(t, n[2] - 0.55, 0.8)); a64err(x, y, 0.87 * a64M.km * m.z, C.star, io(t, n[1] - 0.45, 0.6)); { const p = io(t, n[2] - 0.55, 0.8), r = 8.7 * a64M.km * m.z; if (p > 0) line(x, y, x + SX(r * 0.7071 * p), y + r * 0.7071 * p, rgba(C.b, 0.9), 3.5, [10, 8]); }
  const pa = 1 - io(t, k[0], 0.4); if (pa > 0) grp(pa, () => rise(t, S('c4') + 0.15, () => { a64pin(x, y, 1.5, C.d); say(T('the target'), x, y - 108, 44, C.text); })); dot(x, y, 5, '#fff');
  const o = u01(t, k[0], 0.6), v = io(t, k[1] - 0.35, 0.7); if (o > 0) {                                  // a lens on the target: 62 metres from its centre to its rim
    const r = mixN(204, 96, v) * o, lx = mixN(x, X(1164), v), ly = mixN(y, 122, v), s = r / 62; if (v > 0) { const d = Math.hypot(lx - x, ly - y); if (d > r) line(x, y, x + (lx - x) * (1 - r / d), y + (ly - y) * (1 - r / d), rgba(C.c, 0.9 * v), 3); }
    ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, r, 0, 7); ctx.clip(); a64quay(lx, ly, s); ctx.restore(); ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.8)'; ctx.shadowBlur = 24 * K; circle(lx, ly, r, C.text, 5); ctx.restore();
    const g = io(t, n[0] - 0.5, 0.6); a64err(lx, ly, 19 * s, C.c, g); if (g > 0) line(lx, ly, lx + 19 * s * g * 0.7071, ly - 19 * s * g * 0.7071, C.c, 4); dot(lx, ly, 5, '#fff');
  }
  glass(RX(34, 470), 40, 470, 540, { a: 0.86 }); rise(t, S('c4') + 0.05, () => say(T('from 500 km'), X(269), 86, 40, C.text));
  a64ER.forEach(([nm, an, er, col], i) => { const yy = 200 + i * 150, on = lin(t, k[i], 0.3) * (i < 2 ? 1 - 0.0 * lin(t, k[i + 1], 0.3) : 1); line(X(62), yy - 74, X(476), yy - 74, rgba(C.text, 0.18), 2);
    rise(t, k[i], () => { say(T(nm), X(62), yy - 34, 38, col, L, { shadow: 0 }); say(T(an), X(62), yy + 22, 30, C.text, L, { shadow: 0, w: 600 }); }); rise(t, n[i], () => say(T(er), X(476), yy + 22, HE ? 50 : 62, col, AL('right'), { shadow: 16 })); });
}
/* the gyroscope: the outer frame turns with the satellite, the spinning wheel keeps its direction in space */
function a64hoop(V, n, r, e, col, w) { a64ring(V, n, [0, 0, 0], r, e, 0, 2 * a64PI, col, w, { head: false, back: 0.45 }); }
function a64gyroDraw(x, y, k, yaw, sp) {
  const V = a64view({ cam: [2.6, 1.7, 4.2], fov: 36, dx: x - 640, dy: y - 360, scale: k }), ax = G3.unit([0.34, 0, -0.94]), qf = G3.att(0, 0, yaw), f = a64q(qf, [1, 0, 0]), n1 = [0, 1, 0], N = 60, [b, d] = a64basis(ax, [1, 0, 0]), at = (a, r, h) => V.orb(G3.add(G3.add(G3.mul(b, r * Math.cos(a)), d, r * Math.sin(a)), ax, h || 0));
  const z = V.orb([0, 0, -1.62]), z1 = V.orb([0, 0, 1.62]); line(V.orb([0, 0, -1.4]).x, V.orb([0, 0, -1.4]).y, z.x, z.y, '#b9c6e4', 9); line(V.orb([0, 0, 1.4]).x, V.orb([0, 0, 1.4]).y, z1.x, z1.y, '#b9c6e4', 9);
  a64ring(V, f, [0, 0, 0], 1.42, [0, 0, 1], 0, 2 * a64PI, '#b9c6e4', 9, { head: false, side: 'back' }); a64ring(V, n1, [0, 0, 0], 1.16, [0, 0, 1], 0, 2 * a64PI, C.a, 7, { head: false, side: 'back' });
  const a0 = V.orb(G3.mul(ax, -1.16)), a1 = V.orb(G3.mul(ax, 1.16)); line(a0.x, a0.y, V.c.x, V.c.y, '#fff1cf', 6);
  const face = (h, c0, c1) => { ctx.beginPath(); for (let i = 0; i <= N; i++) { const q = at(i / N * 2 * a64PI, 0.86, h); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.closePath(); const g = ctx.createLinearGradient(V.c.x - 80 * k, V.c.y - 60 * k, V.c.x + 80 * k, V.c.y + 60 * k); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fill(); };
  ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 26 * K; face(0.13, '#7d5a1c', '#5b3f10'); ctx.restore(); face(-0.13, '#ffe3a0', '#c98f2e'); for (let i = 0; i < 6; i++) { const u = sp + i * a64PI / 3, p = at(u - 0.2, 0.68, -0.14), q = at(u + 0.2, 0.68, -0.14), c = at(u, 0.2, -0.14); ctx.fillStyle = 'rgba(74,48,10,.75)'; ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.closePath(); ctx.fill(); }
  line(at(0, 0, -0.14).x, at(0, 0, -0.14).y, a0.x, a0.y, '#fff1cf', 6); dot(a0.x, a0.y, 6, '#fff1cf'); void a1;
  a64ring(V, n1, [0, 0, 0], 1.16, [0, 0, 1], 0, 2 * a64PI, C.a, 7, { head: false, side: 'front' }); a64ring(V, f, [0, 0, 0], 1.42, [0, 0, 1], 0, 2 * a64PI, '#e3ebff', 9, { head: false, side: 'front' }); return V;
}
const a64gyaw = (t) => { const u = t - S('c5'); return 14 + 13 * u + 26 * Math.sin(u * 0.62 - 0.5); }, a64lx = 252;
function a64gyro(t) {
  const c = cue('c5', 1), dn = io(t, c + 0.25, 1.9), el = mixN(-13, -56, dn) * D2R, az = -0.53 + SX(0.40), sd = [Math.cos(el) * Math.sin(az), Math.sin(el), -Math.cos(el) * Math.cos(az)], cam = [3.2, 3.0, 5.4];
  a64air(t, 0.16 + 0.0075 * (t - S('c5')), { lat: 41, lon: -6, hdg: 104, cam: cam, sun: sd }); const V = a64view({ cam: cam, fov: 40, dx: SX(196), dy: -60, scale: 0.62 }), yaw = a64gyaw(t), q = G3.att(0, 0, yaw);
  const far = G3.add(cam, sd, 400), s = V.P(far), up = lin(el / D2R, -34.5, 3); if (s.d > 0 && up > 0) sunGlow(s.x, s.y, 22, up);
  a64sat(V, q, { sun: G3.add([sd[0], Math.max(sd[1], 0.15), sd[2]], [0.2, 0.25, 0.75]), key: mixN(3.2, 0.42, lin(dn, 0.35, 0.5)), shine: mixN(0.6, 0.22, dn), xray: 0.0 }); return { V: V, q: q, yaw: yaw, dn: dn };
}
function a64gyroTop(t, st) {
  const { V, q, yaw } = st, k = [0, 1, 2, 3].map((i) => cue('c5', i) - 0.18), x = X(a64lx), y = 268, L = AL('left'); shade(0.45, 'start');
  const er = 24 * io(t, k[3], E('c5') - k[3] - 0.1) + 0; if (t > k[3] - 0.1) { const e = G3.att(0, 0, yaw + er), a = V.body(q, [2.5, 0, 0]), b = V.body(e, [2.5, 0, 0]); ctx.save(); ctx.fillStyle = rgba(C.d, 0.32); ctx.beginPath(); ctx.moveTo(V.c.x, V.c.y); for (let i = 0; i <= 20; i++) { const z = V.body(G3.att(0, 0, yaw + er * i / 20), [2.5, 0, 0]); ctx.lineTo(z.x, z.y); } ctx.closePath(); ctx.fill(); ctx.restore(); grp(lin(t, k[3] - 0.1, 0.3), () => { glowArrow(V.c.x, V.c.y, a.x, a.y, C.b, 7); glowLine(V.c.x, V.c.y, b.x, b.y, C.d, 7, 1, [13, 10]); }); }
  const o = u01(t, k[0], 0.6); if (o > 0) grp(clamp(o * 1.5), () => { const r = 176; line(V.c.x, V.c.y, x + SX(r), y, rgba(C.star, 0.75), 3); dot(V.c.x, V.c.y, 8, C.star); ctx.save(); ctx.translate(x, y); ctx.scale(0.7 + 0.3 * o, 0.7 + 0.3 * o); ctx.translate(-x, -y); const g = ctx.createRadialGradient(x, y, 20, x, y, r); g.addColorStop(0, '#1b2750'); g.addColorStop(1, '#060c1e'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); circle(x, y, r, C.star, 4.5); a64gyroDraw(x, y, 0.58, yaw, 15 * (t - S('c5'))); ctx.restore(); });
  rise(t, k[0], () => say(T('gyroscope'), x, 50, 52, C.star));
  const off = 1 - lin(t, k[2] - 0.35, 0.25); if (off > 0) grp(off, () => rise(t, k[1] + 0.1, () => { const w = measure(T('works in shadow'), F.SN(40)); say(T('works in shadow'), x + SX(24), 506, 40, C.c); checkMark(x + SX(24 - w / 2 - 34), 506, 2.2, C.c); }));
  [['how fast', 0, C.c], ['which way', 1, C.d]].forEach(([s, i, col]) => rise(t, k[2] + i * 0.45, () => { const yy = 490 + i * 62; i ? crossMark(X(110), yy, 1.9, col) : checkMark(X(110), yy, 2.2, col); say(T(s), X(146), yy, 42, col, L); }));
  rise(t, k[3], () => { const p = V.body(q, [0, 0, 0]); say(T('the error grows'), X(842), 520, 46, C.d); void p; a64note('exaggerated', X(842), 566); });
}
/* c6: the drift on the ground, on a map and on a graph that share one clock. 0.15 degrees an hour from 500 km; a lap is 94.47 minutes */
const a64LAP = 94.47, a64km = (min) => 0.15 / 60 * min * D2R * 500, a64DG = { w: 748, h: 512, y: 56, l: 96, r: 40, b: 84, top: 132, max: 2.4 };
function a64drift(t) {
  skyBack(t, { key: 2 }); const c = cue('c6', 0), f1 = a64btw('c6', 0, 0.62), c1 = cue('c6', 1) - 0.1, g2 = cue('c6', 2) - 0.5, tau = t < f1 ? a64LAP * lin(t, c + 0.1, f1 - c - 0.1) : a64LAP * (1 + lin(t, f1, c1 - f1)), two = io(t, g2, 1.5);
  const e1 = tau <= 0 ? 0 : tau >= 2 * a64LAP ? a64km(a64LAP) : a64km(tau % a64LAP), tau2 = 2 * a64LAP * two, e2 = a64km(tau2 % 5), k = 64, x0 = RX(34, 440), y0 = a64DG.y, cx = x0 + 220, cy = y0 + 256, on2 = lin(t, g2, 0.3), e = on2 > 0 ? e2 : e1;
  clipCard(x0, y0, 440, a64DG.h, () => { const s = k / 32; ctx.drawImage(IMG.port, cx - 520 * s, cy - 420 * s, W * s, H * s); ctx.fillStyle = 'rgba(3,6,18,.34)'; ctx.fillRect(x0, y0, 440, a64DG.h); });
  const dx = Math.cos(-0.62), dy = Math.sin(-0.62), px = cx + dx * e * k, py = cy + dy * e * k, R1 = a64km(a64LAP) * k;
  if (e1 > 0 || on2 > 0) grp(on2 > 0 ? 0.35 : 1, () => circle(cx, cy, R1, rgba(C.d, 0.9), 3, [9, 9])); if (on2 <= 0) glowLine(cx, cy, px, py, C.d, 5, 1); [t - f1, t - g2].forEach((v) => { if (v > 0 && v < 0.6) circle(cx, cy, 14 + 60 * v, rgba(C.c, 1 - v / 0.6), 5); });
  dot(cx, cy, 6, '#fff'); if (on2 > 0) grp(on2, () => circle(cx, cy, 15, C.c, 4)); dot(px, py, on2 > 0 ? 6 : 10, on2 > 0 ? C.c : C.d); return { tau: tau, e: e1, tau2: tau2, two: two, f1: f1, c1: c1, g2: g2, cx: cx, cy: cy };
}
function a64driftTop(t, st) {
  const g = a64DG, x0 = RX(498, g.w), xa = x0 + g.l, xb = x0 + g.w - g.r, ya = g.y + g.h - g.b, yt = g.y + g.top, gx = (m) => xa + (xb - xa) * m / (2 * a64LAP), gy = (v) => ya - (ya - yt) * v / g.max; glass(x0, g.y, g.w, g.h, { a: 0.86 });
  say(T('the target'), st.cx, g.y + 40, 34, C.text); [1, 2].forEach((v) => { line(xa, gy(v), xb, gy(v), rgba(C.text, 0.2), 2, [6, 8]); say(String(v), xa - 22, gy(v), 30, C.text, 'right', { shadow: 0 }); }); say(T('error on the ground'), xa + 18, yt - 14, 28, C.ink2, 'left', { shadow: 0, w: 600 }); say(T('km'), xa - 22, gy(2) - 40, 26, C.ink2, 'right', { shadow: 0, w: 600 });
  line(xa, yt - 20, xa, ya, C.ink2, 3); line(xa, ya, xb, ya, C.ink2, 3); [0, 1].forEach((i) => { say(T('lap ' + (i + 1)), gx((i + 0.5) * a64LAP), ya + 40, 30, C.text, 'center', { shadow: 0, w: 600 }); line(gx((i + 1) * a64LAP), ya - 9, gx((i + 1) * a64LAP), ya + 9, C.ink2, 3); });
  const L = AL('left'), xt = x0 + (HE ? g.w - 34 : 34), dim1 = 1 - 0.72 * lin(t, st.g2 - 0.2, 0.4), pts = []; for (let m = 0; m < st.tau; m += 1.5) pts.push([m, a64km(m % a64LAP)]); pts.push([st.tau, st.e]);
  grp(dim1, () => { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.shadowColor = C.d; ctx.shadowBlur = 10 * K; ctx.beginPath(); ctx.moveTo(gx(0), gy(0)); for (let i = 0; i < 2; i++) { if (st.tau <= i * a64LAP) break; const m = Math.min(st.tau, (i + 1) * a64LAP); ctx.lineTo(gx(m), gy(a64km(m - i * a64LAP))); if (st.tau > (i + 1) * a64LAP) ctx.lineTo(gx(m), gy(0)); } ctx.stroke(); ctx.restore(); if (st.tau > 0) dot(gx(st.tau), gy(st.e), 10, C.d); });
  const v2 = st.c1 + 0.0, val = 1 - lin(t, st.g2 - 0.3, 0.3); if (val > 0) grp(val, () => rise(t, v2 - 0.1, () => { const x = gx(2 * a64LAP) - 26, y = gy(2.06) - 44; say(T('2.1 km'), x, y, 64, C.d, 'right', { shadow: 20 }); }));
  const slot = (s, a, b, col) => { const q = 1 - lin(t, b - 0.3, 0.25); if (q > 0) grp(q, () => rise(t, a, () => say(T(s), xt, g.y + 46, 40, col, L))); }; slot('0.15° an hour', cue('c6', 0) + 0.02, st.f1 - 0.3, C.text); slot('one fix a lap', st.f1 - 0.3, st.g2 - 0.1, C.text); slot('a fix every 5 minutes', st.g2 - 0.1, 1e9, C.c);
  if (st.tau2 > 0) { ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.shadowColor = C.c; ctx.shadowBlur = 8 * K; ctx.beginPath(); ctx.moveTo(gx(0), gy(0)); for (let m = 0; m < st.tau2; m += 5) { const n = Math.min(m + 5, st.tau2); ctx.lineTo(gx(n), gy(a64km(n - m))); if (n === m + 5) ctx.lineTo(gx(n), gy(0)); } ctx.stroke(); ctx.restore(); }
  rise(t, a64btw('c6', 2, 0.35) - 0.2, () => say(T('under 130 m'), (xa + xb) / 2, gy(0.62), fitText(T('under 130 m'), 520, 76), C.c, 'center', { shadow: 22 }));
}
/* c7: the gyroscope's line never stops; the star tracker brings its error back to zero whenever it sees the sky */
function a64live(t) {
  const c1 = cue('c7', 1) - 0.1, s0 = S('c7') - 0.05, cam = [3.2, 2.6, 5.6]; a64air(t, 0.10 + 0.0075 * (t - s0), { lat: -22, lon: 128, hdg: 58, cam: cam, sun: [0.55, 0.62, 0.45] }); const V = a64view({ cam: cam, fov: 40, dx: SX(206), dy: -120, scale: 0.60 }), per = (E('c7') + 0.4 - c1) / 3;
  const err = t < c1 ? (t - s0) / (c1 - s0) : ((t - c1) % per) / per * 0.42, q = G3.att(5 * err, 0, 16 + 22 * err), hit = t < c1 ? -1 : (t - c1) % per, tr = a64trk(HE ? -1 : 1), a = V.body(q, tr.at), star = [X(1130), 70]; void hit;
  const see = t >= c1 - 0.25 ? 1 : 0, fl = t < c1 ? lin(t, c1 - 0.25, 0.25) : 1 - 0.75 * lin(hit, 0.1, 0.5) + 0.75 * lin(hit, per - 0.2, 0.2); a64star(star[0], star[1], 26, 0.35 + 0.65 * (see ? fl : 0)); if (see) grp(clamp(fl), () => glowLine(star[0], star[1], a.x, a.y, C.c, 4.5, 1, [13, 10], -t * 30));
  a64sat(V, q, { sun: [0.55, 0.62, 0.45] }); return { c1: c1, s0: s0, per: per, err: err };
}
function a64liveTop(t, st) {
  shade(0.45, 'start'); shade(0.4, 'bottom'); const L = AL('left'), x = X(70), k0 = cue('c7', 0) - 0.15, y0 = 420, h = 168, x0 = 34, w = 1212, xa = x0 + 40, xb = x0 + w - 40, e1 = E('c7') + 0.4, gx = (q) => xa + (xb - xa) * (q - st.s0) / (e1 - st.s0), yb = y0 + h - 34, gy = (v) => yb - v * 104;
  rise(t, k0 - 0.5, () => say(T('gyroscope'), x, 88, 38, C.star, L)); rise(t, k0, () => say(T('continuity'), x, 150, 62, C.star, L)); rise(t, st.c1 - 0.45, () => say(T('star tracker'), x, 260, 38, C.c, L)); rise(t, st.c1, () => say(T('resets the error'), x, 320, fitText(T('resets the error'), 420, 52), C.c, L));
  glass(x0, y0, w, h, { a: 0.8 }); line(xa, yb, xb, yb, C.ink2, 3); ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = 6; const seg = [[st.s0, st.c1, 1]]; for (let i = 0; i < 3; i++) seg.push([st.c1 + i * st.per, st.c1 + (i + 1) * st.per, 0.42]);
  seg.forEach(([a, b, m], i) => { if (t <= a) return; const u = Math.min(t, b); if (i) glowLine(gx(a), gy(i === 1 ? 1 : 0.42), gx(a), gy(0), C.c, 6, 1); glowLine(gx(a), gy(0), gx(u), gy(m * (u - a) / (b - a)), C.star, 6, 1); if (i) a64star(gx(a), y0 + 26, 15, 1); }); ctx.restore(); dot(gx(t), gy(st.err), 10, '#fff'); 
}
/* ------------------------------------------------------------------ D · turning with nothing to push on */
function a64hull(p) { p = p.slice().sort((a, b) => a.x - b.x || a.y - b.y); const cr = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x), half = (q) => { const h = []; q.forEach((z) => { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], z) <= 0) h.pop(); h.push(z); }); h.pop(); return h; }; return half(p).concat(half(p.slice().reverse())); }
function a64poly(pts, fill, col, w) { ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (col) { ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.stroke(); } }
/* a reaction wheel drawn through the projector: centre c, axis ax (orbital frame), radius r, half height h, turned by sp radians, right-handed about ax */
function a64disc(V, c, ax, r, h, sp, o) {
  o = o || {}; const N = 56, [b, d] = a64basis(ax, Math.abs(ax[0]) > 0.9 ? [0, 1, 0] : [1, 0, 0]), at = (a, q, z) => V.orb(G3.add(G3.add(G3.add(c, b, q * Math.cos(a)), d, q * Math.sin(a)), G3.unit(ax), z)), cir = (q, z) => Array.from({ length: N }, (_, i) => at(i / N * 2 * a64PI, q, z)), up = at(0, 0, h).d < at(0, 0, -h).d ? h : -h, m = at(0, 0, up), R0 = at(0, r, up), px = Math.hypot(...[0, 1].map((i) => { const z = at(i * a64PI / 2, r, up); return Math.max(Math.abs(z.x - m.x), Math.abs(z.y - m.y)); })); void R0;
  const lg = (c0, c1, c2) => { const g = ctx.createLinearGradient(m.x - px, m.y - px * 0.5, m.x + px, m.y + px * 0.5); g.addColorStop(0, c0); g.addColorStop(0.5, c1); g.addColorStop(1, c2); return g; };
  ctx.save(); ctx.globalAlpha *= o.a === undefined ? 1 : o.a; ctx.save(); ctx.shadowColor = o.glow || 'rgba(0,3,12,.8)'; ctx.shadowBlur = 24 * K; a64poly(a64hull(cir(r, h).concat(cir(r, -h))), lg('#8b95a8', '#e9edf5', '#626c80')); ctx.restore();
  a64poly(cir(r, up), lg('#f3d58d', '#d9a441', '#a87822')); if (o.rim) a64poly(cir(r * 0.94, up), null, o.rim, px * 0.12); a64poly(cir(r * 0.80, up), lg('#4b566c', '#39435a', '#262e42'));
  for (let i = 0; i < 6; i++) { const u = sp + i * a64PI / 3; a64poly([at(u - 0.14, r * 0.82, up), at(u + 0.14, r * 0.82, up), at(u + 0.5, r * 0.2, up), at(u - 0.5, r * 0.2, up)], i ? '#dfe5ef' : C.star); } a64poly(cir(r * 0.22, up), lg('#fff3d6', '#e2b04e', '#94691c')); ctx.restore(); return { m: m, px: px };
}
const a64D = { cam: [3.4, 3.5, 5.2], fov: 38 };
function a64push(t) {                             // d1: two walls to push on, and then nothing
  skyBack(t, { key: 4 }); const k0 = cue('d1', 0) - 0.15, s0 = S('T3') + 0.1, V = a64view({ cam: a64D.cam, fov: 38, dx: SX(238), dy: -56, scale: 0.60 }), wall = io(t, s0 + 0.5, 0.6) * (1 - io(t, k0, 0.5)), q = G3.att(0, 0, 14 + 1.5 * Math.sin((t - s0) * 0.9)), pr = io(t, s0 + 1.0, 0.5);
  const W4 = [[1, 1], [-1, -1]].map(([sx, sy]) => [[1.9 * sx, 1.7 * sy, -0.9], [1.9 * sx, 3.5 * sy, -0.9], [1.9 * sx, 3.5 * sy, 0.9], [1.9 * sx, 1.7 * sy, 0.9]].map((v) => V.orb(a64q(G3.att(0, 0, 14), v)))), draw = (i) => { if (wall > 0) grp(wall, () => a64poly(W4[i], 'rgba(170,190,230,.28)', '#c6d3ee', 4)); };
  draw(1); a64sat(V, q, { sun: [0.55, 0.7, 0.5], shine: 0.35 }); draw(0); return { V: V, q: q, k0: k0, pr: pr, s0: s0, W4: W4 };
}
function a64pushTop(t, st) {
  shade(0.42, 'start'); const { V, k0, pr } = st, k1 = cue('d1', 1) - 0.2, L = AL('left'), x = X(70), ex = 0.75 * io(t, k0 + 0.05, 0.7), Q14 = G3.att(0, 0, 14), off = 1 - lin(t, k1 - 0.1, 0.35);
  if (off > 0) grp(off, () => [[1, 1], [-1, -1]].forEach(([sx, sy]) => { const a = V.orb(a64q(Q14, [0.15 * sx, 2.6 * sy, 0])), b = V.orb(a64q(Q14, [(1.8 + 1.6 * ex) * sx, 2.6 * sy, 0])); if (ex > 0.02) glowLine(a.x, a.y, b.x, b.y, C.b, 6, pr, [12, 10]); else glowArrow(a.x, a.y, b.x, b.y, C.b, 8, pr); const c = lin(t, k0 + 0.55, 0.2); if (c > 0) grp(c, () => crossMark(b.x, b.y, 3, C.d)); }));
  rise(t, st.s0 + 0.35, () => head(T('How does it turn?'), x, 130, fit(T('How does it turn?'), 520, 92), C.text, L)); rise(t, k0, () => say(T('nothing to push on'), x, 250, fitText(T('nothing to push on'), 480, 50), C.d, L));
  rise(t, k1, () => { const s = T('a conservation law'); say(s, x, 372, fitText(s, 440, 60), C.star, L, { shadow: 24 }); }); const p = io(t, k1 + 0.1, 0.7); if (p > 0) a64ring(V, [0, 0, 1], [0, 0, 1.5], 1.5, [0.4, 1, 0], 0.9, -2.2, C.star, 8, { p: p });
}
/* d2: the formula on a wheel that turns: the rim is I, the turn is omega, the arrow along the axis is L */
function a64law(t) {
  skyBack(t, { key: 4 }); const k = [0, 1, 2, 3].map((i) => cue('d2', i) - 0.15), nI = a64btw('d2', 2, 0.24) - 0.15, nW = a64btw('d2', 2, 0.54) - 0.15, s0 = S('d2') - 0.05, V = a64view({ cam: [3.0, 3.0, 5.2], fov: 38, dx: SX(286), dy: 40, scale: 1 }), up = [0, 0, -1];
  const inI = Math.max(a64bump(t, k[1] - 0.1, 0.9), io(t, nI, 0.35) * (1 - io(t, nW + 0.3, 0.5))), inW = Math.max(a64bump(t, k[2] - 0.1, 0.9), io(t, nW, 0.35)), sp = 3.0 * (t - s0), aL = io(t, k[0], 0.6);
  a64disc(V, [0, 0, 0], up, 1.55, 0.2, sp, { glow: rgba(C.star, 0.5), rim: rgba(C.b, 0.25 + 0.75 * inI) }); return { V: V, k: k, nI: nI, nW: nW, up: up, inI: inI, inW: inW, aL: aL, s0: s0 };
}
function a64lawTop(t, st) {
  const { V, k, nI, nW, up, inW, aL } = st, FX = '"STIX Two Text"', fs = 'italic 600 148px ' + FX, y = 150, cx = X(330) - 0, g = [[-196, 'L', C.star, k[0]], [-84, '=', C.text, k[0] + 0.35], [20, 'I', C.b, k[1]], [96, '·', C.text, k[2] - 0.1], [196, 'ω', C.a, k[2]]];
  const a = V.orb([0, 0, -0.2]), tip = V.orb([0, 0, -2.05]); glowArrow(a.x, a.y, tip.x, tip.y, C.star, 11, aL); if (aL > 0.7) grp(lin(aL, 0.7, 0.3), () => text('L', tip.x + SX(-50), tip.y + 74, C.star, 'italic 600 64px ' + FX)); a64ring(V, up, [0, 0, 0.0], 2.0, [1, 0.3, 0], -0.9, 1.5, C.a, 9, { p: io(t, k[2], 0.6) }); if (inW > 0.05) grp(inW * 0.45, () => a64ring(V, up, [0, 0, 0], 2.0, [1, 0.3, 0], -0.9, 1.32, C.a, 20, { head: false }));
  g.forEach(([dx, s, col, t0]) => rise(t, t0, () => { ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.85)'; ctx.shadowBlur = 20 * K; text(s, cx + dx, y, col, s === '=' || s === '·' ? '600 110px ' + FX : fs); ctx.restore(); }, 30));
  const L = AL('left'), x = X(74); [['L', 'angular momentum', C.star, st.s0 + 0.35], ['I', 'moment of inertia', C.b, nI], ['ω', 'turn rate', C.a, nW]].forEach(([s, n, col, t0], i) => rise(t, t0, () => { const yy = 292 + i * 64; text(s, X(98), yy - 4, col, 'italic 600 54px ' + FX); say(T(n), X(140), yy, 42, C.text, L); }));
  const nT = k[3] - 0.65, st2 = a64btw('d2', 3, 0.28) - 0.2; rise(t, nT, () => say(T('no outside torque'), x, 498, 40, C.ink2, L)); rise(t, st2, () => say(T('the total stays'), x, 558, fitText(T('the total stays'), 520, 56), C.star, L, { shadow: 22 }));
  const no = io(t, nT, 0.5), ps = 1 - lin(t, st2 - 0.1, 0.4); if (no > 0 && ps > 0) grp(ps, () => { const e = { x: V.c.x - 250, y: V.c.y + 6 }, f = [e.x - 64, e.y - 128]; glowArrow(f[0], f[1], e.x, e.y, C.d, 7, no); const c = lin(t, nT + 0.45, 0.2); if (c > 0) grp(c, () => crossMark((f[0] + e.x) / 2, (f[1] + e.y) / 2, 4, C.text)); });
  const lk = io(t, st2, 0.5); if (lk > 0) { line(tip.x - 74 * lk, tip.y, tip.x + 74 * lk, tip.y, C.star, 4, [10, 8]); a64lock(tip.x + SX(104), tip.y + 4, 1.05, C.star, lk); }
}
function a64lock(x, y, s, col, a) { ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(2,5,14,.85)'; ctx.shadowBlur = 10 * K; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, -8, 12, a64PI, 0); ctx.lineTo(12, 2); ctx.moveTo(-12, -8); ctx.lineTo(-12, 2); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-20, 0, 40, 30, 6); ctx.fill(); dot(0, 13, 4.5, '#0a1228'); ctx.restore(); }
/* d3 and d4: the wheel spins up one way and the body turns the other way, at its true rate of 3 degrees a second. The wheel turns by +wheel[0] about +Z, the body by -yaw about the same +Z. */
const a64W3 = (() => { const f = (t) => { const a = a64btw('d3', 0, 0.58), b = cue('d4', 0) - 0.05, up = 1.2, dn = 1.5; return { a: a, b: b, up: up, dn: dn, w: lin(t, a, up) * (1 - lin(t, b, dn)) }; }, I = (u, d) => u <= 0 ? 0 : u < d ? u * u / (2 * d) : u - d / 2; return { at: f, sum: (t) => { const z = f(t); return I(t - z.a, z.up) - I(t - z.b, z.dn); } }; })();      // w: the wheel's speed as a part of 3,000 rpm; sum: its integral over time (seconds)
const a64V3 = { cam: [1.3, 5.7, -4.6], fov: 38 }, a64Y0 = 22;
function a64box(V, q, near) {                     // the edges of the body's box in front of the wheel, drawn again over it
  const P = [], c = V.body(q, [0, 0, 0.12]).d; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([i, j], k, A) => { const n = A[(k + 1) % 4]; P.push([[i * 0.5, j * 0.5, -0.67], [i * 0.5, j * 0.5, 0.67]]); [-0.67, 0.67].forEach((z) => P.push([[i * 0.5, j * 0.5, z], [n[0] * 0.5, n[1] * 0.5, z]])); });
  P.forEach(([a, b]) => { const u = V.body(q, a), v = V.body(q, b); if ((u.d + v.d) / 2 < c - 0.02) line(u.x, u.y, v.x, v.y, 'rgba(178,202,236,' + near + ')', 5); });
}
/* the xray satellite seen from above with one bright wheel along Z: used by d3, d4 and later scenes. w: {yaw, wh, x, wheel glow} */
function a64top(V, q, wh, x, o) {
  o = o || {}; a64sat(V, q, { sun: [0.35, 0.85, -0.35], shine: 0.35, xray: x, wheel: [wh, o.w1 || 0, o.w2 || 0], wing: 90, bloom: 0.25 }); if (x > 0.03) grp(x, () => { a64disc(V, a64q(q, [0, 0, 0.12]), a64q(q, [0, 0, 1]), 0.44, 0.075, wh, { glow: C.star }); a64box(V, q, 0.75); });
}
function a64spin(t) {
  skyBack(t, { key: 4 }); const z = a64W3.at(t), n = a64W3.sum(t), turn = 3 * n, yaw = a64Y0 - turn, s0 = S('d3') - 0.05, n1 = cue('d3', 1), out = io(t, n1 + 0.75, 1.25), q = G3.att(0, 0, yaw), q0 = G3.att(0, 0, a64Y0), x = io(t, cue('d3', 0) - 0.35, 0.6), g = lin(t, n1 + 0.9, 0.7);
  const V = a64view({ cam: a64V3.cam, fov: 38, dx: SX(mixN(250, 262, out)), dy: mixN(-62, -118, out), scale: mixN(1.75, 0.72, out) }), tips = (d, r) => V.body(G3.att(0, 0, a64Y0 - d), r);
  if (g > 0) grp(g, () => [1, -1].forEach((s) => { ctx.save(); ctx.setLineDash([12, 9]); a64poly([[-0.58, 0.57], [-0.58, 3.11], [0.58, 3.11], [0.58, 0.57]].map(([a, b]) => V.body(q0, [a, s * b, 0])), 'rgba(180,200,240,.06)', 'rgba(215,226,248,.85)', 3); ctx.restore(); }));
  const wh = 9 * n; a64top(V, q, wh, x); return { V: V, q: q, z: z, n: n, turn: turn, tips: tips, wh: wh, s0: s0, x: x, out: out, g: g };
}
function a64sector(V, tips, turn, s, r0, r1, col) { if (turn < 0.15) return; const p = []; for (let i = 0; i <= 24; i++) p.push(tips(turn * i / 24, [0, s * r1, 0])); for (let i = 24; i >= 0; i--) p.push(tips(turn * i / 24, [0, s * r0, 0])); a64poly(p, col); }
function a64spinTop(t, st) {
  const { V, z, turn, tips, g } = st, L = AL('left'), x = X(70), w = z.w, kw = cue('d3', 0) - 0.2, n1 = cue('d3', 1) - 0.15, n2 = cue('d3', 2) - 0.2, n3 = a64btw('d3', 2, 0.38) - 0.2, na = a64btw('d4', 0, 0.60) - 0.15, nf = cue('d4', 1) - 0.15, el = a64btw('d4', 1, 0.35) - 0.15, ns = a64btw('d3', 1, 0.62) - 0.2; shade(0.42, 'start');
  if (g > 0 && turn > 0.2) grp(g, () => { [1, -1].forEach((s) => a64sector(V, tips, turn, s, 3.25, 3.5, rgba(C.a, 0.9))); a64sector(V, tips, turn, -1, 0.6, 3.25, rgba(C.a, 0.20)); for (let d = 3; d <= turn + 0.01; d += 3) { const a = tips(d, [0, -3.5, 0]), b = tips(d, [0, -3.25, 0]); line(a.x, a.y, b.x, b.y, '#0a1228', 3.5); } });
  const al = lin(w, 0, 0.12); if (al > 0) grp(al, () => { a64ring(V, [0, 0, 1], [0, 0, 0.12], 0.63, [0.2, -1, 0], -1.9, 1.9, C.star, 9, { p: io(t, z.a, 0.6) }); const p2 = io(t, ns, 0.7); [[0, -1], [0, 1]].forEach(([a, b]) => a64ring(V, [0, 0, 1], [0, 0, 0], 1.75, a64q(G3.att(0, 0, a64Y0), [a, b, 0]), -0.55, -1.75, C.a, 11, { p: p2 })); });
  const big2 = (s, y, col) => say(s, x, y, fitText(s, 440, 72), col, L, { shadow: 20 }); rise(t, kw, () => say(T('the wheel'), x, 72, 40, C.star, L)); rise(t, z.a, () => big2((Math.round(30 * w) * 100).toLocaleString('en-US') + ' ' + T('rpm'), 142, C.star)); rise(t, ns, () => say(T('the satellite'), x, 236, 40, C.a, L)); rise(t, n3, () => big2(Math.round(3 * w) + (HE ? ' ' : '') + T('° a second'), 306, C.a));
  const bx = RX(48, 470), by = 384, off = 1 - lin(t, nf - 0.35, 0.3); if (off > 0) grp(off, () => rise(t, z.a - 0.1, () => { glass(bx, by, 470, 184, { a: 0.84 }); say(T('angular momentum'), bx + 235, by + 34, 30, C.text, 'center', { shadow: 0 }); const m = bx + 235, y = by + 88, B = 196 * w; ctx.fillStyle = C.star; ctx.fillRect(m, y - 20, B, 40); ctx.fillStyle = C.a; ctx.fillRect(m - B, y - 20, B, 40); line(m, y - 34, m, y + 34, C.text, 4); if (w > 0.25) { text('+', m + B / 2, y + 1, '#0a1228', F.SN(34)); text('\u2212', m - B / 2, y + 1, '#0a1228', F.SN(34)); } say(T('total'), m + SX(-10), by + 150, 32, C.text, AL('right'), { shadow: 0 }); say('0', m + SX(14), by + 150, 40, C.c, L, { shadow: 0 }); }));
  if (t > n1 && t < z.b + 0.4) grp(1 - lin(t, z.b, 0.3), () => rise(t, z.a + 0.3, () => a64note('the wheel is drawn slower', X(283), 592)));
  rise(t, na, () => { const m = tips(turn, [0, -3.0, 0]); say(Math.round(turn) + '°', m.x + 186, m.y - 60, 76, C.a, 'center', { shadow: 20 }); say(T('new angle'), m.x + 186, m.y + 4, HE ? 34 : 36, C.a); });
  rise(t, nf, () => { a64can(X(112), 452, 1, C.d); const c = lin(t, nf + 0.3, 0.2); if (c > 0) grp(c, () => crossMark(X(112), 452, 4, C.d)); say(T('no fuel'), X(176), 454, 46, C.text, L); }); rise(t, el, () => { a64bolt(X(112), 546, 1.25, C.star); say(T('only electricity'), X(176), 548, 46, C.star, L); });
}
function a64can(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 8 * K; ctx.fillStyle = '#aeb8cc'; ctx.beginPath(); ctx.roundRect(-24, -24, 48, 56, 7); ctx.fill(); ctx.fillStyle = '#8b96ad'; ctx.fillRect(-16, -36, 14, 13); ctx.strokeStyle = '#8b96ad'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(4, -28); ctx.lineTo(20, -28); ctx.stroke(); ctx.restore(); ctx.save(); ctx.translate(x, y + 6 * s); ctx.fillStyle = '#c4684e'; ctx.beginPath(); ctx.moveTo(0, -18 * s); ctx.bezierCurveTo(14 * s, 0, 13 * s, 16 * s, 0, 16 * s); ctx.bezierCurveTo(-13 * s, 16 * s, -14 * s, 0, 0, -18 * s); ctx.fill(); ctx.restore(); void col; }
function a64bolt(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.shadowColor = col; ctx.shadowBlur = 14 * K; ctx.fillStyle = col; ctx.beginPath(); [[6, -30], [-18, 5], [-2, 5], [-7, 30], [18, -8], [2, -8]].forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); ctx.restore(); }
/* d5: the same momentum on both sides: a small I that turns fast, a large I that turns slowly */
function a64slow(t) {
  skyBack(t, { key: 4 }); const s0 = S('d5') - 0.05, V = a64view({ cam: [0.6, 4.4, -5.2], fov: 38, dx: SX(332), dy: -204, scale: 0.40 }), yaw = 100 - 3 * (t - s0), q = G3.att(0, 0, yaw), W1 = a64view({ cam: [0.6, 4.4, -5.2], fov: 38, dx: SX(-332), dy: -206, scale: 1 });
  a64top(V, q, 0, 0); a64ring(V, [0, 0, 1], [0, 0, 0], 2.0, [0.5, -1, 0], 0.62, -0.62, C.a, 8, { p: io(t, s0 + 0.3, 0.6) }); const pw = u01(t, s0 + 1.0, 0.5); if (pw > 0) grp(pw, () => { a64disc(W1, [0, 0, 0], [0, 0, 1], 0.56, 0.1, 16 * (t - s0), { glow: C.star }); a64ring(W1, [0, 0, 1], [0, 0, 0], 0.86, [0.2, -1, 0], -1.7, 1.7, C.star, 9); }); return { s0: s0 };
}
function a64slowTop(t, st) {
  const k1 = cue('d5', 1) - 0.15, k2 = cue('d5', 2) - 0.15, nb = a64btw('d5', 1, 0.28) - 0.1, nc = a64btw('d5', 1, 0.55) - 0.1, sp = a64btw('d5', 2, 0.38) - 0.15, s0 = st.s0, FX = 'italic 600 62px "STIX Two Text"', y1 = 344, y2 = 440, B = 470, L = AL('left'), Rr = AL('right'), sw = X(640 - 52), ss = X(640 + 52); shade(0.35, 'bottom');
  rise(t, s0 + 1.0, () => say(T('the wheel'), X(308), 274, 40, C.star)); rise(t, s0 + 0.2, () => say(T('the satellite'), X(972), 274, 40, C.a));
  { const pe = io(t, s0 + 1.5, 0.5); if (pe > 0) grp(pe, () => { say('=', 640, 142, 120, C.text); fitLines(T('angular momentum'), F.SN(30), 200).forEach((l, i) => say(l, 640, 206 + i * 36, 30, C.text)); }); } const bar = (x, y, w, dir, col) => { if (w < 1) return; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 16 * K; ctx.fillStyle = col; const ww = w * dir; ctx.fillRect(Math.min(x, x + ww), y - 32, w, 64); ctx.restore(); };
  const p1 = io(t, s0 + 1.35, 0.7), pI = io(t, k1 - 0.2, 0.8), p2 = io(t, nb - 0.3, 0.7); if (p1 > 0) { grp(p1, () => { text('I', 640, y1 - 4, C.b, FX); text('ω', 640, y2 - 6, C.a, FX); }); bar(sw, y1, 9 * p1, SX(-1), C.b); bar(ss, y1, mixN(9 * p1, B, pI), SX(1), C.b); bar(sw, y2, mixN(9 * p1, B, p2), SX(-1), C.a); bar(ss, y2, 9 * p1, SX(1), C.a); }
  if (pI > 0.4) grp(lin(pI, 0.4, 0.4), () => say(T('6,000 times more'), ss + SX(B / 2), y1 + 1, 46, '#1a0e04', 'center', { shadow: 0 })); if (p2 > 0.4) grp(lin(p2, 0.4, 0.4), () => say(T('18,000° a second'), sw + SX(-B / 2), y2 + 1, 44, '#04121f', 'center', { shadow: 0 }));
  rise(t, nc, () => { const s = T('3° a second'); say(s, ss + SX(34), y2 + 1, 56, C.a, L, { shadow: 20 }); }); if (p1 > 0) grp(p1 * (1 - lin(t, k2 - 0.3, 0.3)), () => a64note('not to scale', 640, 520));
  rise(t, k2, () => { const x = X(330); ctx.save(); ctx.translate(x, 556); ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 8 * K; ctx.fillStyle = '#8b96ad'; ctx.beginPath(); ctx.moveTo(-22, -24); ctx.lineTo(22, -24); ctx.lineTo(38, 30); ctx.lineTo(-38, 30); ctx.closePath(); ctx.fill(); circle(0, -32, 11, '#8b96ad', 6); ctx.restore(); text(T('kg'), x, 560, '#0a1228', F.SN(28)); const c = lin(t, k2 + 0.35, 0.2); if (c > 0) grp(c, () => crossMark(x, 552, 5, C.d)); });
  rise(t, sp, () => say(T('speed, not weight'), X(410), 556, fitText(T('speed, not weight'), 520, 58), C.star, L, { shadow: 22 })); void Rr;
}
/* d6: the space telescope with its four wheels, then a wheel for each axis */
function a64hubble(x, y, m, rot) {                // the space telescope from the side, m px to a metre: 13.2 m long, solar wings 7 m
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(m, m); const cyl = (x0, x1, r, a, b, c) => { const g = ctx.createLinearGradient(0, -r, 0, r); g.addColorStop(0, a); g.addColorStop(0.3, b); g.addColorStop(0.72, c); g.addColorStop(1, '#2b3346'); ctx.fillStyle = g; ctx.fillRect(x0, -r, x1 - x0, 2 * r); };
  const panel = (y0, y1) => { const g = ctx.createLinearGradient(-1.3, y0, 1.3, y1); g.addColorStop(0, '#1d3f8f'); g.addColorStop(1, '#0d2052'); ctx.fillStyle = g; ctx.fillRect(-1.3, y0, 2.6, y1 - y0); ctx.strokeStyle = 'rgba(200,215,245,.55)'; ctx.lineWidth = 0.045; ctx.strokeRect(-1.3, y0, 2.6, y1 - y0); for (let i = 1; i < 6; i++) { const v = y0 + (y1 - y0) * i / 6; ctx.beginPath(); ctx.moveTo(-1.3, v); ctx.lineTo(1.3, v); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(0, y1); ctx.stroke(); };
  ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 20 * K; ctx.fillStyle = '#aab4c6'; ctx.fillRect(-0.1, -2.7, 0.2, 5.4); panel(-6.1, -2.4); panel(2.4, 6.1); cyl(-6.6, -3.2, 2.15, '#8f99ac', '#f2f5fb', '#9aa5ba'); cyl(-3.2, 0.4, 2.15, '#97a1b4', '#ffffff', '#a4aec2'); cyl(0.4, 6.4, 1.55, '#8f99ac', '#eef2fa', '#98a3b8'); ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(40,52,78,.55)'; ctx.lineWidth = 0.05; [[-5.5, 2.15], [-3.2, 2.15], [-2.0, 2.15], [-0.8, 2.15], [0.4, 2.15], [2.4, 1.55], [4.4, 1.55]].forEach(([a, r]) => { ctx.beginPath(); ctx.moveTo(a, -r); ctx.lineTo(a, r); ctx.stroke(); }); ctx.fillStyle = 'rgba(200,160,70,.55)'; ctx.fillRect(-6.6, -2.15, 1.1, 4.3); ctx.strokeStyle = '#f0c65e'; ctx.lineWidth = 0.09; ctx.strokeRect(0.55, -1.0, 1.5, 2.0);
  ctx.fillStyle = '#0b1020'; ctx.beginPath(); ctx.ellipse(6.4, 0, 0.42, 1.55, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#dfe6f3'; ctx.lineWidth = 0.09; ctx.stroke(); ctx.save(); ctx.translate(6.4, -1.55); ctx.rotate(-1.05); ctx.fillStyle = '#dfe6f3'; ctx.fillRect(0, -0.12, 3.0, 0.18); ctx.restore(); ctx.restore();
}
function a64per(t) {                              // the picture of d6
  skyBack(t, { key: 5 }); const s0 = S('d6') - 0.05, k0 = cue('d6', 0) - 0.15, k2 = cue('d6', 2) - 0.45, a = 1 - io(t, k2 - 0.1, 0.5), b = io(t, k2, 0.6), st = { s0: s0, k0: k0, k2: k2, a: a, b: b };
  if (a > 0) grp(a, () => { const e = t - s0; a64hubble(X(846), 250, 38, SX(1) * (-0.30 + 0.012 * e) + (HE ? a64PI : 0)); }); if (b > 0) grp(b, () => { const V = a64view({ cam: [2.9, 3.6, 5.4], fov: 38, dx: SX(212), dy: -50, scale: 1.42 }), q = G3.att(0, 0, 8 + 4 * Math.sin((t - k2) * 0.5)); a64sat(V, q, { sun: [0.45, 0.8, 0.4], shine: 0.35, xray: 1, wheel: [0, 0, 0], bloom: 0.25 }); st.V = V; st.q = q; }); return st;
}
const a64W6 = [[[-0.36, 0, -0.3], [1, 0, 0], 0.2], [[0, -0.36, -0.3], [0, 1, 0], 0.2], [[0, 0, 0.12], [0, 0, 1], 0.42]];
function a64perTop(t, st) {
  const { s0, k0, k2, a, b, V, q } = st, k1 = cue('d6', 1) - 0.15, n4 = a64btw('d6', 0, 0.12), L = AL('left');
  if (a > 0) grp(a, () => { shade(0.4, 'start'); [0, 1, 2, 3].forEach((i) => rise(t, n4 + i * 0.13, () => { const x = X(170 + (i % 2) * 190), y = 176 + (i >> 1) * 170, W1 = a64view({ cam: [0.6, 4.2, -5.2], fov: 38, dx: x - 640, dy: y - 360, scale: 1 }); a64disc(W1, [0, 0, 0], [0, 0, 1], 0.52, 0.1, 9 * (t - s0) * (i % 2 ? 1 : -1), { glow: C.star }); })); rise(t, n4 + 0.35, () => { const s = T('4 wheels, 45 kg each'); say(s, X(265), 448, fitText(s, 440, 44), C.star); }); rise(t, k0, () => say(T('Hubble'), X(676), 548, 46, C.text)); rise(t, k1, () => say(T('11 tonnes'), X(960), 544, fitText(T('11 tonnes'), 380, 84), C.star, 'center', { shadow: 26 })); });
  if (b > 0 && V) grp(b, () => { shade(0.4, 'start'); const n3 = a64btw('d6', 2, 0.06) - 0.1, sp = a64btw('d6', 2, 0.40) - 0.15, on = [0, 1, 2].map((i) => u01(t, k2 + 0.45 + i * 0.32, 0.5));
    a64W6.forEach(([c, ax, r], i) => { const o = on[i]; if (o <= 0) return; const col = a64COL[i], n = a64q(q, ax), cc = a64q(q, c), e = i === 2 ? 1.35 : 0.95, A = V.orb(G3.add(cc, n, -e * (i === 2 ? 0.3 : 0.5))), Z = V.orb(G3.add(cc, n, e * o)); grp(o, () => { line(A.x, A.y, Z.x, Z.y, rgba(col, 0.85), 4, [10, 8]); a64disc(V, cc, n, r, r * 0.17, 7 * (t - k2), { glow: col, rim: col }); a64ring(V, n, cc, r * 1.45, i === 2 ? [0.2, 1, 0] : [0, 0.3, 1], -1.6, 2.4, col, 7, { p: o }); }); }); a64W6.forEach(([c, ax], i) => { if (on[i] > 0) grp(on[i], () => { const m = V.orb(G3.add(a64q(q, c), a64q(q, ax), i === 2 ? 1.5 : 1.12)); say(a64SYM[i], m.x, m.y, 44, a64COL[i]); }); });
    const so = u01(t, sp, 0.6); if (so > 0) grp(so, () => { const n = a64q(q, G3.unit([1, 1, 1])), cc = a64q(q, [0.26, 0.24, -0.36]); a64disc(V, cc, n, 0.19, 0.035, 0, { a: 0.55 }); a64ring(V, n, cc, 0.25, [0, 0, 1], 0, 2 * a64PI, C.text, 4, { head: false, dash: [8, 7] }); });
    rise(t, k2 + 0.3, () => say(T('a wheel per axis'), X(70), 150, fitText(T('a wheel per axis'), 470, 58), C.text, L)); a64SYM.forEach((s, i) => rise(t, k2 + 0.45 + i * 0.32, () => { const x = X(104 + i * 116), y = 260; dot(x, y, 44, 'rgba(10,18,40,.85)'); circle(x, y, 44, a64COL[i], 5); say(s, x, y + 2, 50, a64COL[i], 'center', { shadow: 0 }); })); rise(t, sp, () => { const x = X(104), y = 392; circle(x, y, 44, C.text, 4, [9, 8]); say('+1', x, y + 2, 40, C.text, 'center', { shadow: 0 }); say(T('a spare'), X(170), y + 2, 50, C.text, L); }); void n3; });
}
/* ------------------------------------------------------------------ E · saturation and dumping */
/* e1: four small pushes from outside. Each is a force on one side of the body, and they all turn it the same way: right-handed about +Z (clockwise from above). */
const a64ES = [-0.62, 0.55, 0.28];
function a64out(t) {
  const s0 = S('T4') + 0.1, V = a64view({ cam: a64A.cam, fov: 40, dy: -70, scale: 0.62 }), k = [0, 1, 2, 3].map((i) => cue('e1', i) - 0.2), kg = a64btw('e1', 2, 0.59) - 0.2, tq = Math.max(0, t - k[0]), q = G3.att(0, 0, 2 + 0.36 * tq * tq), sd = G3.unit(a64ES);
  a64air(t, 0.22 + 0.0075 * (t - s0), { lat: 4, lon: 40, hdg: 64, sun: sd }); const ps = [150, 66], on = u01(t, k[2], 0.5); sunGlow(ps[0], ps[1], 24, 0.35 + 0.65 * on);
  if (on > 0) grp(on, () => { const w = V.body(q, [0, -2.2, 0]); for (let i = -1; i <= 1; i++) glowLine(ps[0] + 60, ps[1] + 34 + i * 20, w.x - 30 + i * 26, w.y - 26 + i * 16, C.star, 4, on, [14, 12], -t * 40); });
  if (t > k[3]) grp(io(t, k[3], 0.6), () => [-1.7, 0, 1.7].forEach((o) => { ctx.save(); ctx.strokeStyle = '#b79cf2'; ctx.lineWidth = 5; ctx.shadowColor = '#b79cf2'; ctx.shadowBlur = 10 * K; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const f = -3.4 + 9.4 * i / 40, z = V.orb([0.9 * o + 0.44 * f, 0.44 * o - 0.9 * f, 0.045 * f * f - 1.35]); i ? ctx.lineTo(z.x, z.y) : ctx.moveTo(z.x, z.y); } ctx.stroke(); ctx.restore(); }));
  a64sat(V, q, { sun: a64ES, shine: 0.6 }); return { V: V, q: q, k: k, kg: kg, ps: ps, s0: s0 };
}
function a64outTop(t, st) {
  const { V, k, kg, ps, q } = st; shade(0.5, 'top'); rise(t, k[0], () => say(T('small, steady torques'), 640, 60, 52, C.text)); const ar = (p) => glowArrow(p[0].x, p[0].y, p[1].x, p[1].y, p[2], 7, p[3]);
  const pa = io(t, k[1], 0.5); if (pa > 0) { [1.5, 2.2, 2.9].forEach((y) => { const u = (t * 0.9 + y) % 1, a = V.orb([3.1 - 0.5 * u, y, 0]), b = V.orb([1.4 - 0.5 * u, y, 0]); grp(pa * Math.sin(a64PI * u) * 0.6 + pa * 0.4, () => ar([a, b, '#cfe0ff', pa])); }); }
  rise(t, k[1], () => { const z = V.orb([3.3, 2.2, 0]); say(T('leftover air'), Math.min(z.x + 20, 1090), z.y + 66, 42, '#cfe0ff'); }); rise(t, k[2], () => say(T('sunlight'), ps[0] + 18, ps[1] + 104, 42, C.star));
  const pg = io(t, kg, 0.5); if (pg > 0) { const a = V.body(q, [0, 0, 1.6]), b = V.body(q, [0, 0, 3.4]); glowArrow(a.x, a.y, b.x, b.y, C.a, 9, pg); rise(t, kg, () => say(T('gravity'), b.x - 26, b.y - 14, 42, C.a, 'right')); } rise(t, k[3], () => say(T('magnetic field'), 1050, 150, 42, '#c9b3ff'));
  const pr = io(t, k[0] + 0.1, 0.8); a64ring(V, [0, 0, 1], [0, 0, 1.0], 1.35, [0.9, 0.5, 0], -0.35, 1.75, C.d, 9, { p: pr });
}
/* a round speed gauge: u from 0 to 1, the pink mark is the top speed. It turns with the reading direction. */
function a64gauge(x, y, r, u, o) {
  o = o || {}; const a0 = -120 * D2R, a1 = 120 * D2R, at = (f, q) => { const a = a0 + (a1 - a0) * f; return [x + q * Math.sin(a), y - q * Math.cos(a)]; }, arc = (f0, f1, col, w) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(x, y, r, a0 + (a1 - a0) * f0 - a64PI / 2, a0 + (a1 - a0) * f1 - a64PI / 2); ctx.stroke(); ctx.restore(); };
  ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 24 * K; dot(x, y, r * 1.16, 'rgba(10,18,40,.88)'); ctx.restore(); circle(x, y, r * 1.16, 'rgba(190,215,255,.35)', 2); arc(0, 1, 'rgba(190,215,255,.22)', r * 0.16); ctx.save(); ctx.shadowColor = u > 0.995 ? C.d : C.star; ctx.shadowBlur = 16 * K; arc(0, Math.max(0.002, u), u > 0.995 ? C.d : C.star, r * 0.16); ctx.restore();
  for (let i = 0; i <= 10; i++) { const p = at(i / 10, r * 0.78), q = at(i / 10, r * (i % 5 ? 0.70 : 0.62)); line(p[0], p[1], q[0], q[1], C.text, i % 5 ? 2 : 4); } const m0 = at(1, r * 0.72), m1 = at(1, r * 1.2); line(m0[0], m0[1], m1[0], m1[1], C.d, 8); const n = at(u, r * 0.72); line(x, y, n[0], n[1], '#fff', r * 0.05); dot(x, y, r * 0.09, '#fff'); if (o.label) say(o.label, x, y + r * 0.62, fitText(o.label, r * 1.5, o.size || 30), C.text, 'center', { shadow: 0 });
}
/* e2: the body stands still while the wheel takes the push, until the wheel can take no more */
function a64sat2(t) {
  skyBack(t, { key: 6 }); const s0 = S('e2') - 0.05, k = [0, 1, 2].map((i) => cue('e2', i) - 0.15), lose = a64btw('e2', 1, 0.52) - 0.1, D = k[1] + 0.1 - k[0], v = clamp((t - k[0]) / D), u = 0.06 + 0.94 * v, tv = Math.min(Math.max(0, t - k[0]), D), wh = 3 * (t - s0) + 11 * tv * tv / D + (t > k[0] + D ? 22 * (t - k[0] - D) : 0), dr = Math.max(0, t - lose), yaw = 4 + 5.5 * dr * dr / (1 + 0.35 * dr), q = G3.att(0, 0, yaw);
  const V = a64view({ cam: [1.3, 5.7, -4.6], fov: 38, dx: SX(250), dy: -118, scale: 0.74 }); if (dr > 0.1) grp(lin(dr, 0.1, 0.4), () => [1, -1].forEach((s) => { ctx.save(); ctx.setLineDash([12, 9]); a64poly([[-0.58, 0.57], [-0.58, 3.11], [0.58, 3.11], [0.58, 0.57]].map(([a, b]) => V.body(G3.att(0, 0, 4), [a, s * b, 0])), null, 'rgba(215,226,248,.8)', 3); ctx.restore(); }));
  a64top(V, q, wh, 1); return { V: V, q: q, k: k, u: u, lose: lose, s0: s0, wh: wh, yaw: yaw };
}
function a64sat2Top(t, st) {
  const { V, k, u, lose, s0 } = st, sat = u >= 1, x = X(268), c = [0, 0, 0.12]; shade(0.42, 'start'); a64gauge(x, 222, 150, u, { label: T('wheel speed'), size: 32 });
  a64pushes(V, st.yaw, 1, t);
  a64ring(V, [0, 0, 1], c, 0.63, [0.2, -1, 0], -1.9, 1.9, C.star, 9, { p: io(t, s0 + 0.2, 0.5) }); const dr = io(t, lose + 0.05, 0.6); if (dr > 0) [[0, -1], [0, 1]].forEach(([a, b]) => a64ring(V, [0, 0, 1], [0, 0, 0], 1.75, [a, b, 0], 0.55, 1.75, C.a, 11, { p: dr }));
  rise(t, k[1], () => say(T('top speed'), x, 436, 46, C.d)); if (sat) grp(0.5 + 0.5 * Math.cos((t - k[1]) * 7), () => circle(x, 222, 182, C.d, 5)); rise(t, k[2], () => head(T('saturation'), x, 532, 118, C.d));
}
/* the push from outside on the two wings: pink arrows, both turning the body right-handed about +Z */
function a64pushes(V, yaw, p, t) { const q = G3.att(0, 0, yaw); [-1, 1].forEach((s) => { const f = 0.10 * Math.sin(t * 4.5), a = V.body(q, [s * (1.75 + f), s * 2.55, 0]), b = V.body(q, [s * (0.68 + f), s * 2.55, 0]); glowArrow(a.x, a.y, b.x, b.y, C.d, 9, p); }); }
/* e3: 17.5 hours of the wheel's speed, one numbered mark for each lap of 94.47 minutes */
function a64sat3(t) { a64air(t, 0.30 + 0.0075 * (t - S('e3')), { lat: -8, lon: -30, hdg: 48, sun: [0.3, 0.7, 0.6] }); shade(0.45, 'all'); }
function a64sat3Top(t) {
  const k = [0, 1, 2].map((i) => cue('e3', i) - 0.15), xa = 130, xb = 1200, ya = 432, yt = 172, gx = (h) => xa + (xb - xa) * h / 20, gy = (v) => ya - (ya - yt) * v, p = lin(t, S('e3') + 0.3, k[1] + 0.15 - S('e3') - 0.3), h = 17.5 * p, L = AL('left'), lap = a64LAP / 60; glass(34, 34, 1212, 552, { a: 0.84 });
  rise(t, k[0], () => { const x = X(74); glowArrow(X(150), 84, X(74), 84, C.d, 8); void x; say(T('100 millionths N·m'), X(172), 84, fitText(T('100 millionths N·m'), 560, 48), C.d, L); });
  line(xa, yt - 26, xa, ya, C.ink2, 3); line(xa, ya, xb, ya, C.ink2, 3); line(xa, yt, xb, yt, C.d, 5, [16, 12]); say(T('top speed'), xb, yt - 36, 32, C.d, 'right'); ctx.save(); ctx.translate(82, (ya + yt) / 2); ctx.rotate(-a64PI / 2); say(T('wheel speed'), 0, 0, 30, C.star, 'center', { shadow: 0 }); ctx.restore();
  if (p > 0) { ctx.fillStyle = rgba(C.star, 0.14); ctx.beginPath(); ctx.moveTo(gx(0), ya); ctx.lineTo(gx(h), gy(p)); ctx.lineTo(gx(h), ya); ctx.closePath(); ctx.fill(); glowLine(gx(0), gy(0), gx(h), gy(p), C.star, 8, 1); dot(gx(h), gy(p), 12, p >= 1 ? C.d : '#fff'); }
  const lit = 11 * lin(t, k[2] - 0.25, 0.9); for (let i = 1; i <= 11; i++) { const x = gx(i * lap), on = h >= i * lap; if (!on) { circle(x, ya + 42, 24, 'rgba(190,215,255,.25)', 2); continue; } const z = lit >= i; dot(x, ya + 42, 24, z ? C.c : '#14204a'); circle(x, ya + 42, 24, C.c, 3); text(String(i), x, ya + 44, z ? '#04160f' : C.text, F.SN(26)); line(x, ya - 7, x, ya + 7, C.ink2, 3); }
  const u = u01(t, k[1], 0.5); if (u > 0) grp(u, () => line(gx(17.5), gy(1), gx(17.5), ya, C.d, 4, [9, 8])); rise(t, k[1], () => say(T('17.5 hours'), gx(17.5) - 30, 376, fitText(T('17.5 hours'), 400, 76), C.text, 'right', { shadow: 24 })); rise(t, k[2], () => say(T('about 11 laps'), 640, 544, 50, C.c));
}
/* e4: a rod with a current grips the Earth's magnetic field; the field is strong only close to the Earth */
const a64DIP = (L, lon, n) => { const m = Math.acos(Math.sqrt(1 / L)), o = []; for (let i = 0; i <= n; i++) { const a = -m + 2 * m * i / n, r = L * Math.cos(a) * Math.cos(a); o.push([r * Math.cos(a) * Math.cos(lon), r * Math.sin(a), -r * Math.cos(a) * Math.sin(lon)]); } return o; }, a64PUR = '#b79cf2';
function a64dump(t) {
  const s0 = S('e4') - 0.05, k = [0, 1, 2].map((i) => cue('e4', i) - 0.15), gr = a64btw('e4', 1, 0.19) - 0.15, el = a64btw('e4', 1, 0.52) - 0.15, lo = a64btw('e4', 2, 0.53) - 0.15, e = t - s0, P = G3.earth({ cam: [0, 2.2, 8.8], look: [0, 0, 0], fov: 30, sun: [-0.5 * SX(1), 0.5, 0.85], spin: 0.5 + 0.02 * e, dx: SX(236), dy: -62, skyKey: 3, sky: 'still' });
  const dim = 1 - 0.0 * e, w = io(t, k[2], 0.5); [[3.6, 0.20], [2.6, 0.36], [1.9, 0.62], [1.42, 0.95]].forEach(([L, a]) => { for (let j = 0; j < 8; j++) { const lon = (j * 45 + 12) * D2R + 0.02 * e; grp(a * (0.75 + 0.25 * dim) * (L > 1.5 ? 1 - 0.45 * w : 1), () => G3.path3(P, a64DIP(L, lon, 44), a64PUR, L > 2.5 ? 2.5 : 3.5, { back: 0.12, glow: 5 })); } });
  const O = (a) => { const r = 1.12; return [r * Math.cos(a), r * Math.sin(a) * 0.80, r * Math.sin(a) * 0.6]; }, an = (HE ? 0.42 : a64PI - 0.42) + (HE ? 1 : -1) * 0.055 * e, at = P(O(an)), z = u01(t, lo, 0.6); G3.path3(P, Array.from({ length: 121 }, (_, i) => O(i / 120 * 2 * a64PI)), z > 0 ? C.c : 'rgba(210,225,255,.8)', 3 + 3 * z, { back: 0.15, glow: 8 * z });
  return { P: P, at: at, s0: s0, k: k, gr: gr, el: el, lo: lo, e: e };
}
function a64coil(V, q, on, t) {                   // the magnetic rod along the body's X axis with its winding
  const a = V.body(q, [-0.46, 0, -0.05]), b = V.body(q, [0.46, 0, -0.05]), w = 0.085 * V.s * 150, dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; ctx.save(); if (on > 0) { ctx.shadowColor = a64PUR; ctx.shadowBlur = 34 * K * on; } line(a.x, a.y, b.x, b.y, '#8f9bb3', w * 2.1); ctx.restore(); line(a.x, a.y, b.x, b.y, '#c7d0e0', w * 0.7);
  for (let i = 1; i < 12; i++) { const f = i / 12, x = a.x + dx * f, y = a.y + dy * f; line(x + nx * w * 1.15 - dx * 0.012, y + ny * w * 1.15 - dy * 0.012, x - nx * w * 1.15 + dx * 0.012, y - ny * w * 1.15 + dy * 0.012, mix('#b5652c', '#ffc58a', on * (0.6 + 0.4 * Math.sin(t * 9 - i))), 6); } glowArrow(b.x, b.y, b.x + dx * 0.34, b.y + dy * 0.34, a64PUR, 8, on);
}
function a64dumpTop(t, st) {
  const { at, s0, k, gr, el, lo, e } = st, x = X(236), y = 262, r = 178, L = AL('left'), on = io(t, gr, 0.5), full = lin(t, gr, E('e4') - gr + 1.5), u = 1 - 0.62 * full, o = u01(t, s0 + 0.3, 0.6); shade(0.35, 'start');
  grp(o, () => { const d = Math.hypot(at.x - x, at.y - y); line(at.x, at.y, x + (at.x - x) * r / d, y + (at.y - y) * r / d, rgba(C.text, 0.7), 3); ctx.save(); ctx.translate(at.x, at.y); saticon(0, 0, 1.15, -0.5, '#fff'); ctx.restore();
    const g = ctx.createRadialGradient(x, y, 20, x, y, r); g.addColorStop(0, '#1b2750'); g.addColorStop(1, '#060c1e'); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = g; ctx.fill(); ctx.clip(); const f = io(t, gr - 0.3, 0.6); if (f > 0) grp(f, () => { for (let i = -4; i <= 4; i++) { const v = i * 52 - ((e * 0) % 52); glowLine(x - 200, y + 100 + v, x + 200, y - 60 + v, a64PUR, 3.5, 1); } });
    const V = a64view({ cam: [1.3, 5.2, -4.9], fov: 38, dx: x - 640, dy: y - 366, scale: 1.12 }), q = G3.att(0, 0, 12), wh = 26 * (gr - s0) * 0 + a64whd(t, gr, u, s0); a64sat(V, q, { sun: [0.35, 0.85, -0.35], shine: 0.35, xray: 1, wheel: [wh, 0, 0], wing: 90, bloom: 0.2 }); a64disc(V, a64q(q, [0, 0, 0.12]), a64q(q, [0, 0, 1]), 0.44, 0.075, wh, { glow: C.star }); a64box(V, q, 0.6); const sh = u01(t, k[1], 0.5); if (sh > 0) grp(sh, () => a64coil(V, q, on, t));
    a64ring(V, [0, 0, 1], [0, 0, 0.12], 0.70, [0.2, -1, 0], -1.4, 1.4, C.star, 7); if (on > 0) [[1, 0], [-1, 0]].forEach(([a, b]) => a64ring(V, [0, 0, 1], [0, 0, 0], 0.98, [a, b, 0], 0.62, -0.62, a64PUR, 9, { p: on })); ctx.restore(); circle(x, y, r, a64PUR, 4.5); });
  const a = 1 - lin(t, k[1] - 0.3, 0.25); if (a > 0) grp(a, () => rise(t, k[0] - 0.1, () => say(T('dump the momentum'), x, 44, fitText(T('dump the momentum'), 420, 44), C.text))); rise(t, k[1], () => say(T('magnetorquer'), x, 44, 50, '#c9b3ff'));
  grp(o, () => a64gauge(X(120), 528, 62, u, {})); const xi = X(222), xt = X(262); rise(t, el, () => { a64bolt(xi, 484, 0.8, C.star); say(T('only electricity'), xt, 486, 38, C.star, L); }); rise(t, k[2], () => { crossMark(xi, 535, 1.6, C.d); say(T('weak'), xt, 535, 38, C.d, L); }); rise(t, lo, () => { checkMark(xi, 584, 1.8, C.c); say(T('low orbits'), xt, 584, 38, C.c, L); });
}
const a64whd = (t, t0, u, s0) => 14 * (Math.min(t, t0) - s0) + (t > t0 ? 14 * (t - t0) * (1 + u) / 2 : 0);
/* e5: the thrusters on the right side push forward, against the wheel's stored turn; the wheel empties fast and the tank empties too */
function a64plume(V, q, y, z, p, t) {
  if (p <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const a = V.body(q, [-0.62, y, z]), n = 9; for (let i = 0; i < n; i++) { const f = (i + 1) / n, L = 0.35 + 2.3 * f, w = 0.05 + 0.42 * f, c = V.body(q, [-0.62 - L, y, z]), u = V.body(q, [-0.62 - L, y + w, z]), v = V.body(q, [-0.62 - L, y, z + w]), g = ctx.createLinearGradient(a.x, a.y, c.x, c.y), al = p * (0.24 - 0.018 * i) * (0.85 + 0.15 * Math.sin(t * 31 + i * 1.7)); g.addColorStop(0, 'rgba(255,255,255,' + (al * 1.6).toFixed(3) + ')'); g.addColorStop(0.35, 'rgba(160,205,255,' + al.toFixed(3) + ')'); g.addColorStop(1, 'rgba(110,160,255,0)'); ctx.fillStyle = g;
    const r1 = Math.hypot(u.x - c.x, u.y - c.y), r2 = Math.hypot(v.x - c.x, v.y - c.y), rr = Math.max(r1, r2), d = Math.hypot(c.x - a.x, c.y - a.y) || 1, nx = -(c.y - a.y) / d, ny = (c.x - a.x) / d; ctx.beginPath(); ctx.moveTo(a.x + nx * 4, a.y + ny * 4); ctx.lineTo(c.x + nx * rr, c.y + ny * rr); ctx.quadraticCurveTo(c.x + (c.x - a.x) * 0.14, c.y + (c.y - a.y) * 0.14, c.x - nx * rr, c.y - ny * rr); ctx.lineTo(a.x - nx * 4, a.y - ny * 4); ctx.closePath(); ctx.fill(); } ctx.restore();
}
function a64jet(t) {
  skyBack(t, { key: 6 }); const s0 = S('e5') - 0.05, k = [0, 1, 2].map((i) => cue('e5', i) - 0.15), f0 = k[0] + 0.45, f1 = k[1] + 1.1, burn = io(t, f0, 0.2) * (1 - lin(t, f1, 0.3)), em = lin(t, f0, f1 - f0), u = 0.94 - 0.86 * em, V = a64view({ cam: [-3.5, 2.7, 5.4], fov: 38, dx: HE ? -66 : -6, dy: -76, scale: 0.80 }), q = G3.att(0, 0, -4), T9 = 14, wh = T9 * (Math.min(t, f0) - s0) + (t > f0 ? T9 * (Math.min(t, f1) - f0) * (0.94 + u) / 2 + T9 * 0.1 * Math.max(0, t - f1) : 0);
  a64sat(V, q, { sun: [-0.4, 0.75, 0.55], shine: 0.4, xray: io(t, s0 + 0.1, 0.5), wing: 128, wheel: [wh, 0, 0], bloom: 0.25 }); a64disc(V, a64q(q, [0, 0, 0.12]), a64q(q, [0, 0, 1]), 0.44, 0.075, wh, { glow: C.star, a: io(t, s0 + 0.1, 0.5) }); a64box(V, q, 0.7); [0.45, -0.45].forEach((z) => a64plume(V, q, 0.3, z, burn, t)); return { V: V, q: q, k: k, u: u, em: em, burn: burn, s0: s0, f0: f0 };
}
function a64jetTop(t, st) {
  const { V, k, u, em, burn, s0, f0 } = st, L = AL('left'), st1 = a64btw('e5', 0, 0.23) - 0.15, st2 = a64btw('e5', 0, 0.44) - 0.15; shade(0.42, 'start'); const x = X(70); rise(t, k[0], () => say(T('thruster'), x, 78, 60, C.b, L)); rise(t, st1, () => say(T('strong'), x, 154, 46, C.text, L)); rise(t, st2, () => say(T('any orbit'), x, 214, 46, C.text, L));
  a64gauge(X(172), 452, 100, u, { label: T('wheel speed'), size: 26 }); const w = lin(u, 0.1, 0.2); if (w > 0) grp(w, () => a64ring(V, [0, 0, 1], [0, 0, 0.12], 0.66, [-0.6, 1, 0], -1.7, 1.7, C.star, 8)); if (t > f0) grp(1 - 0.6 * (1 - burn), () => a64ring(V, [0, 0, 1], [0, 0, 1.35], 1.0, [-0.5, 1, 0], 1.6, -1.6, C.b, 9, { p: io(t, f0, 0.5) }));
  rise(t, s0 + 0.25, () => { const tx = X(1140), y0 = 120, h = 300, lv = 0.80 - 0.16 * em; ctx.save(); rrect(tx - 52, y0, 104, h, 30); ctx.fillStyle = 'rgba(10,18,40,.88)'; ctx.shadowColor = 'rgba(0,3,12,.7)'; ctx.shadowBlur = 22 * K; ctx.fill(); ctx.shadowBlur = 0; ctx.clip(); const g = ctx.createLinearGradient(tx - 52, 0, tx + 52, 0); g.addColorStop(0, '#d9713f'); g.addColorStop(0.45, '#ffb27a'); g.addColorStop(1, '#b8542a'); ctx.fillStyle = g; ctx.fillRect(tx - 52, y0 + h * (1 - lv), 104, h * lv); ctx.fillStyle = 'rgba(255,226,196,.8)'; ctx.fillRect(tx - 52, y0 + h * (1 - lv), 104, 5); ctx.restore(); ctx.save(); rrect(tx - 52, y0, 104, h, 30); ctx.strokeStyle = 'rgba(214,226,248,.9)'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    if (em > 0.02) { const a = y0 + h * 0.2, b = y0 + h * (1 - lv); line(tx + SX(-74), a, tx + SX(-74), b, C.d, 5); line(tx + SX(-84), a, tx + SX(-64), a, C.d, 4); if (b - a > 14) glowArrow(tx + SX(-74), a, tx + SX(-74), b + 6, C.d, 5); } });
  rise(t, k[1], () => say(T('fuel'), X(1140), 80, 50, C.b)); rise(t, k[2], () => fitLines(T('sets the lifetime'), F.SN(44), 236).forEach((l, i) => say(l, X(1132), 470 + i * 50, 44, C.d)));
}
/* e6: the loop around a live satellite: an error, a correction, again and again */
const a64LP = [[246, 104], [1034, 104], [1034, 482], [246, 482]];
function a64loopErr(t, s0) { const u = t - s0; return 5 * Math.sin(u * 1.7) * (0.45 + 0.55 * Math.cos(u * 0.6)); }
function a64loop(t) {
  const s0 = S('e6') - 0.05, V = a64view({ cam: a64A.cam, fov: 40, dy: -84, scale: 0.46 }), er = a64loopErr(t, s0), q = G3.att(er * 0.7, 0, er); a64air(t, 0.36 + 0.0075 * (t - s0), { lat: 14, lon: 88, hdg: 40, sun: [0.3, 0.7, 0.62] }); shade(0.18, 'all'); a64sat(V, q, { sun: [0.3, 0.7, 0.62] }); return { V: V, q: q, s0: s0 };
}
function a64ico(i, x, y, t) {                     // the icons of the loop: an eye on a star, a processor, a wheel, a magnetic rod
  if (i === 0) { a64star(x, y, 30, 1); circle(x, y, 38, C.c, 4.5); line(x - 48, y, x - 28, y, C.c, 4.5); line(x + 28, y, x + 48, y, C.c, 4.5); line(x, y - 48, x, y - 28, C.c, 4.5); line(x, y + 28, x, y + 48, C.c, 4.5); }
  if (i === 1) { for (let j = -2; j <= 2; j++) { line(x + j * 13, y - 44, x + j * 13, y + 44, '#b9c6e4', 4); line(x - 44, y + j * 13, x + 44, y + j * 13, '#b9c6e4', 4); } ctx.fillStyle = '#16234e'; rrect(x - 33, y - 33, 66, 66, 8); ctx.fill(); ctx.strokeStyle = C.a; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = rgba(C.a, 0.5 + 0.4 * Math.sin(t * 6)); rrect(x - 15, y - 15, 30, 30, 4); ctx.fill(); }
  if (i === 2) { const W1 = a64view({ cam: [0.6, 4.2, -5.2], fov: 38, dx: x - 640, dy: y - 360, scale: 0.6 }); a64disc(W1, [0, 0, 0], [0, 0, 1], 0.56, 0.1, 5 * t, { glow: C.star }); }
  if (i === 3) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.35); line(-42, 0, 42, 0, '#8f9bb3', 24); line(-42, -4, 42, -4, '#c7d0e0', 7); for (let j = -4; j <= 4; j++) line(j * 9 - 2, -16, j * 9 + 2, 16, '#ffb27a', 5); [-1, 1].forEach((s) => { ctx.strokeStyle = a64PUR; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(0, 0, 58, 34, 0, s > 0 ? 0.35 : -0.35, s > 0 ? a64PI - 0.35 : -a64PI + 0.35, s < 0); ctx.stroke(); }); ctx.restore(); }
}
function a64loopTop(t, st) {
  const kk = [cue('e6', 0), cue('e6', 1), cue('e6', 2), a64btw('e6', 2, 0.41)].map((v) => v - 0.2), em = cue('e6', 3) - 0.2, sv = a64btw('e6', 3, 0.30) - 0.2, P = a64LP.map(([x, y]) => [X(x), y]), NM = [['sensors', 'measure', C.c], ['computer', 'compares', C.a], ['wheels', 'correct', C.star], ['magnetorquers', 'or thrusters', a64PUR]], w = 408, h = 132;
  const seg = [[P[0][0] + SX(w / 2 + 12), P[0][1], P[1][0] - SX(w / 2 + 12), P[1][1]], [P[1][0], P[1][1] + h / 2 + 12, P[2][0], P[2][1] - h / 2 - 12], [P[2][0] - SX(w / 2 + 12), P[2][1], P[3][0] + SX(w / 2 + 12), P[3][1]], [P[3][0], P[3][1] - h / 2 - 12, P[0][0], P[0][1] + h / 2 + 12]], go = [kk[1] - 0.15, kk[2] - 0.15, kk[3] - 0.15, em]; const fast = Math.max(0, t - sv + 0.1), ph = (fast * 4.4) % 4, act = fast > 0 ? Math.floor(ph) : [kk[3], kk[2], kk[1], kk[0]].findIndex((v) => t >= v);
  const hot = fast > 0 ? act : act < 0 ? -1 : 3 - act; seg.forEach((g, i) => { const p = io(t, go[i], 0.45); if (p > 0) { glowArrow(g[0], g[1], g[2], g[3], C.text, 8, p); if (fast > 0 && act === i) { const f = ph - i; ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 20 * K; dot(mixN(g[0], g[2], f), mixN(g[1], g[3], f), 12, C.star); ctx.restore(); } } });
  P.forEach(([x, y], i) => rise(t, kk[i], () => { const on = hot === i ? 1 : 0, col = NM[i][2], tx = x + SX(-w / 2 + 132), L = AL('left'); glass(x - w / 2, y - h / 2, w, h, { a: 0.86, edge: on ? col : hx(col, '88'), lw: on ? 4 : 2 }); a64ico(i, x + SX(-w / 2 + 68), y, t); const n = T(NM[i][0]); say(n, tx, y - 24, fitText(n, w - 150, 40), col, L, { shadow: 0 }); say(T(NM[i][1]), tx, y + 28, 32, C.text, L, { shadow: 0, w: 600 }); }));
  rise(t, em, () => { const s = T('empty them'); say(s, 640, 452, 34, a64PUR); }); rise(t, sv, () => say(T('several times a second'), 640, 580, fitText(T('several times a second'), 560, 44), C.star, 'center', { shadow: 24 }));
}
/* ------------------------------------------------------------------ F · three things to take away, and the next topic */
function a64take(t) { skyBack(t, { key: 11 }); }
function a64takeTop(t) {
  say(T('THREE THINGS TO TAKE AWAY'), 640, 50, 30, C.star, 'center', { ls: '0.1em' }); const k = [cue('f1', 0) - 0.3, cue('f2', 0) - 0.15, cue('f3', 0) - 0.15], y = 86, h = 504, act = k.map((q, i) => (i === 0 ? 1 : io(t, q, 0.6)) * (i < 2 ? 1 - io(t, k[i + 1], 0.6) : 1)); let x = 30;
  act.forEach((a, i) => { const w = 268 + 372 * a, x0 = RX(x, w), on = lin(t, k[i], 0.4); x += w + 22; clipCard(x0, y, w, h, () => { if (on > 0) grp(on, () => a64items[i](t, x0 + w / 2, y, w, h, a)); }, { a: 0.72, edge: a > 0.5 ? 'rgba(244,199,103,.85)' : undefined, lw: 1.5 + 1.5 * a }); badge(i + 1, HE ? x0 + w - 44 : x0 + 44, y + 44, 26, C.star, on > 0.3); });
}
const a64items = [(t, x, y, w, h, a) => {         // one: roll, pitch and yaw, and then their order
  const k = [cue('f1', 1) - 0.15, a64btw('f1', 1, 0.25) - 0.15, a64btw('f1', 1, 0.43) - 0.15], o = io(t, cue('f1', 2) - 0.45, 0.7), V = a64view({ cam: a64A.cam, fov: 40, dx: x - 640, dy: mixN(-150, -118, a), scale: mixN(0.30, 0.56, a) }), am = [22, 20, 40], ang = am.map((m, i) => m * a64bump(t, k[i] - 0.05, i === 1 ? 0.65 : 0.85)), q = G3.att(...ang);
  const AR = [[[1, 0, 0], [1.75, 0, 0], 0.72, [0, 0, -1]], [[0, 1, 0], [0, 1.0, 0], 1.25, [0, 0, -1]], [[0, 0, 1], [0, 0, 1.55], 1.15, [1, -0.6, 0]]], ar = (s) => AR.forEach(([n, c, r, e], i) => a64ring(V, n, c, r, e, -0.2, 4.4, a64COL[i], 4 + 4 * a, { side: s, p: io(t, k[i], 0.45) })); ar('back'); a64sat(V, q, { sun: a64A.sun, bloom: 0.2 }); ar('front');
  a64N3.forEach((n, i) => { const u = u01(t, k[i], 0.45); if (u <= 0) return; const s1 = i === 1 ? 1 : mixN(i, 2 - i, o), px = mixN(x, x + SX((s1 - 1) * 200), a), py = mixN(y + 306 + s1 * 66, y + 430 - (i === 1 ? 0 : Math.sin(a64PI * o) * (i ? 46 : -46)), a), ww = mixN(210, 188, a), num = i === 1 ? 2 : i ? 1 : 3; grp(u, () => { glass(px - ww / 2, py - 29, ww, 58, { a: 0.9, r: 16, edge: a64COL[i], lw: 2.5 }); const nn = o > 0.5; if (nn) badge(num, px + SX(-ww / 2 + 30), py, 17, a64COL[i]); say(T(n), px + SX(16 * o), py + 1, fitText(T(n), ww - 76, 36), a64COL[i], 'center', { shadow: 0 }); }); });
}, (t, x, y, w, h, a) => {                        // two: two directions; the star tracker is precise, the gyroscope fills the gaps
  const k0 = S('f2'), k = [a64btw('f2', 0, 0.41) - 0.15, cue('f2', 1) - 0.15, cue('f2', 2) - 0.15], sc = mixN(0.28, 0.44, a), V = a64view({ cam: [3.4, 2.5, 5.8], fov: 40, dx: x - 640, dy: mixN(-90, -88, a), scale: sc }), q = G3.att(3 * Math.sin(t * 0.9), 2 * Math.sin(t * 0.7), 5 * Math.sin(t * 0.6)), sx = [x - w * 0.34, y + 116], tx = [x + w * 0.34, y + 104], p = io(t, k[0] - 0.2, 0.6), st = lin(t, k[1], 0.4);
  glowLine(V.c.x, V.c.y, sx[0], sx[1], '#cfe6ff', 3 + 3 * st, p, [12, 9], -t * 24); glowLine(V.c.x, V.c.y, tx[0], tx[1], C.star, 4, io(t, k[0], 0.6), [12, 9], -t * 24); a64star(sx[0], sx[1], mixN(20, 30, a), p); sunGlow(tx[0], tx[1], mixN(10, 15, a), io(t, k[0], 0.6)); a64sat(V, q, { sun: [0.6, 0.6, 0.4], bloom: 0.2 }); if (st > 0) grp(st, () => circle(sx[0], sx[1], mixN(28, 42, a), C.c, 4));
  const fs = mixN(34, 46, a), b = Math.max(0, Math.min(1, a)), s0 = T('two directions'), y1 = y + mixN(318, 336, a); rise(t, k[0], () => say(s0, x, y1, fitText(s0, w - 36, fs), C.text)); rise(t, k[1], () => say(T('star tracker'), x + SX(-w * 0.24 * b), y + mixN(368, 394, a), fitText(T('star tracker'), mixN(w - 36, w * 0.44, a), 38), C.c)); rise(t, k[2], () => say(T('gyroscope'), x + SX(w * 0.24 * b), y + mixN(416, 394, a), fitText(T('gyroscope'), mixN(w - 36, w * 0.44, a), 38), C.star));
  const g0 = k[2], xa = x - w / 2 + 34, xb = x + w / 2 - 34, yb = y + 480, u = io(t, g0 + 0.05, 1.2); if (t > k[1]) { const n = 5; for (let i = 0; i <= n; i++) { const gx = xa + (xb - xa) * i / n, sa = u01(t, k[1] + 0.1 + i * 0.1, 0.3); if (sa > 0) { a64star(gx, y + 438, 12, sa * lin(a, 0.5, 0.4)); } if (i < n && u > i / n) { const f = clamp(u * n - i); glowLine(gx, yb, gx + (xb - xa) / n * f, yb - 26 * f, C.star, 5, 1); if (f >= 1) glowLine(gx + (xb - xa) / n, yb - 26, gx + (xb - xa) / n, yb, C.c, 5, 1); } } }
}, (t, x, y, w, h, a) => {                        // three: the wheel turns the body without fuel, up to saturation, and then it is dumped
  const s0 = S('f3') - 0.15, k = [a64btw('f3', 0, 0.61) - 0.15, cue('f3', 1) - 0.15, cue('f3', 2) - 0.15], up = lin(t, s0 + 0.3, k[1] - s0 - 0.2), dn = io(t, k[2], 0.9), u = 0.05 + 0.95 * up - 0.75 * dn, V = a64view({ cam: [1.3, 5.7, -4.6], fov: 38, dx: x - 640 + SX(-138 * a), dy: -92, scale: 0.50 }), e = t - s0, wh = 4 * e + 7 * Math.min(e, 3) * Math.min(e, 3) / 3, q = G3.att(0, 0, 24 - 6 * Math.min(e, 3.6));
  a64top(V, q, wh, 1); a64ring(V, [0, 0, 1], [0, 0, 0.12], 0.70, [0.2, -1, 0], -1.8, 1.8, C.star, 6, { p: io(t, s0 + 0.3, 0.5) }); if (t < k[1] + 0.3) grp(1 - lin(t, k[1], 0.3), () => [[0, -1], [0, 1]].forEach(([c, b]) => a64ring(V, [0, 0, 1], [0, 0, 0], 1.75, [c, b, 0], -0.55, -1.6, C.a, 8, { p: io(t, s0 + 0.5, 0.6) }))); if (a > 0.3) grp(lin(a, 0.3, 0.6), () => a64gauge(x + SX(160 * a), y + 176, 100, clamp(u), { label: T('wheel speed'), size: 26 }));
  const L = [['no fuel', k[0], C.c], ['saturation', k[1], C.d], ['dump the momentum', k[2], '#c9b3ff']]; L.forEach(([s, q0, col], i) => rise(t, q0, () => say(T(s), x + SX((HE ? 160 : 151) * a), y + 346 + i * 52, fitText(T(s), mixN(w - 40, HE ? 276 : 292, a), 44), col)));
}];
/* f4: the satellite can face anywhere; where it should face depends on the Sun, which rises at the last words */
function a64last(t) {
  const s0 = S('f4') - 0.05, k = [0, 1, 2].map((i) => cue('f4', i) - 0.15), r0 = a64btw('f4', 1, 0.62), r = io(t, r0, k[2] + 0.35 - r0), sg = HE ? -1 : 1, sd = G3.unit([sg * mixN(0.93, HE ? 0.50 : 0.80, r), HE ? mixN(0.10, 0.62, r) : 0.10, mixN(0.62, -0.60, r)]), sw = a64w(sd), day = lin(r, 0.35, 0.5), V = a64view({ cam: a64C.cam, fov: 40, dx: SX(196), dy: -66, scale: 0.60 }); a64air(t, 0.08 + 0.0075 * (t - s0), { lat: 30, lon: -112, hdg: 76, cam: a64C.cam, sun: sw });
  const e = V.orb([0, 0, 0]), p = V.orb(G3.mul(sd, HE ? 4.2 : 4.75)), vis = lin(r, 0.42, 0.2), A = [G3.att(0, 0, 0), G3.att(-28, 12, 50), G3.att(18, -26, 128), G3.att(-8, 6, 70)], tm = [s0, k[0] - 0.3, k[0] + 1.0, k[1] + 0.6]; let q = A[0]; for (let i = 0; i < 3; i++) if (t >= tm[i]) q = a64mix(A[i], A[i + 1], io(t, tm[i], tm[i + 1] - tm[i])); const yaw = Math.atan2(sd[1], sd[0]) / D2R, goal = G3.att(0, 0, yaw); if (t > r0) q = a64mix(A[3], goal, io(t, r0 + 0.1, k[2] + 0.7 - r0)); void e;
  if (vis > 0) { sunGlow(p.x, p.y, 21, vis); grp(vis, () => a64dash(V, sd, 1.0, HE ? 3.7 : 4.3, C.star, io(t, k[2] - 0.05, 0.5), t)); } a64sat(V, q, { sun: [sw[0], Math.max(0.2, sw[1]), sw[2] + 0.35], key: mixN(0.75, 3.2, day), shine: mixN(0.35, 0.6, day) }); return { V: V, q: q, k: k, s0: s0, r: r };
}
function a64lastTop(t, st) {
  const { V, q, k } = st, L = AL('left'), x = X(70), off = 1 - lin(t, k[1] - 0.3, 0.3); shade(0.5, 'start'); if (off > 0) grp(off, () => { rise(t, k[0], () => say(T('any direction'), x, 150, 56, C.text, L)); }); const a = V.body(q, [0, 0, 1.6]), b = V.body(q, [0, 0, 3.0]), fa = 1 - lin(t, k[2] - 0.4, 0.4); if (fa > 0) grp(fa, () => glowArrow(a.x, a.y, b.x, b.y, C.a, 7, io(t, st.s0 + 0.3, 0.5)));
  rise(t, k[1] - 0.1, () => say(T('Next topic'), x, 84, 34, C.star, L, { ls: '0.06em' })); rise(t, k[1], () => head(T('Where should it face?'), x, 178, fit(T('Where should it face?'), 460, 100), C.text, L)); if (st.r < 0.5) qm(V.c.x + SX(196), V.c.y - 120, 110, C.star, lin(t, k[1] + 0.35, 0.4) * (1 - lin(st.r, 0.2, 0.3)));
  rise(t, k[2] - 0.25, () => fitLines(T('Sun angles and attitude modes'), F.SN(52), 440).forEach((l, i) => say(l, x, 300 + i * 66, 52, C.star, L, { shadow: 22 })));
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st);
    scene(t, 0, S('a1') - 0.1, keep(a64title), use(a64titleTop), { first: 1 });
    scene(t, S('a1') - 0.1, S('a2') - 0.05, keep(a64a1), use(a64a1Top));
    scene(t, S('a2') - 0.05, S('a4') - 0.05, keep(a64euler), use(a64eulerTop), { d: 0.5 });
    scene(t, S('a4') - 0.05, S('T1') + 0.1, keep(a64tilt), use(a64tiltTop));
    const c5 = cue('b3', 2) - 0.95;
    scene(t, S('T1') + 0.1, S('b2') - 0.05, keep(a64order), use(a64orderTop));
    scene(t, S('b2') - 0.05, S('b3') - 0.05, keep(a64gap), use(a64gapTop), { d: 0.05 });
    scene(t, S('b3') - 0.05, c5, keep(a64small), use(a64smallTop), { d: 0.45 });
    scene(t, c5, S('T2') + 0.15, keep(a64agreed), use(a64agreedTop), { d: 0.4 });
    scene(t, S('T2') + 0.15, S('c2') - 0.05, keep(a64known), use(a64knownTop));
    scene(t, S('c2') - 0.05, S('c4') - 0.05, keep(a64two), use(a64twoTop));
    scene(t, S('c4') - 0.05, S('c5') - 0.05, keep(a64map), use(a64mapTop));
    scene(t, S('c5') - 0.05, S('c6') - 0.05, keep(a64gyro), use(a64gyroTop));
    scene(t, S('c6') - 0.05, S('c7') - 0.05, keep(a64drift), use(a64driftTop));
    scene(t, S('c7') - 0.05, S('T3') + 0.1, keep(a64live), use(a64liveTop));
    scene(t, S('T3') + 0.1, S('d2') - 0.05, keep(a64push), use(a64pushTop));
    scene(t, S('d2') - 0.05, S('d3') - 0.05, keep(a64law), use(a64lawTop));
    scene(t, S('d3') - 0.05, S('d5') - 0.05, keep(a64spin), use(a64spinTop));
    scene(t, S('d5') - 0.05, S('d6') - 0.05, keep(a64slow), use(a64slowTop));
    scene(t, S('d6') - 0.05, S('T4') + 0.1, keep(a64per), use(a64perTop));
    scene(t, S('T4') + 0.1, S('e2') - 0.05, keep(a64out), use(a64outTop));
    scene(t, S('e2') - 0.05, S('e3') - 0.05, keep(a64sat2), use(a64sat2Top));
    scene(t, S('e3') - 0.05, S('e4') - 0.05, a64sat3, a64sat3Top);
    scene(t, S('e4') - 0.05, S('e5') - 0.05, keep(a64dump), use(a64dumpTop));
    scene(t, S('e5') - 0.05, S('e6') - 0.05, keep(a64jet), use(a64jetTop));
    scene(t, S('e6') - 0.05, S('T5') + 0.1, keep(a64loop), use(a64loopTop));
    scene(t, S('T5') + 0.1, S('f4') - 0.05, a64take, a64takeTop);
    scene(t, S('f4') - 0.05, 1e9, keep(a64last), use(a64lastTop));
  }
});
VIDEO.prepare = async () => { await Promise.all([G3.load(), loadImages({ port: 'assets/port.jpg' })]); };
window.VIDEO = VIDEO;
