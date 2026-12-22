/* Chapter 6, topic 3 summary video (four sets of axes: ECI, ECEF, LVLH, body): the scenes, on hq.js, space3d.js and ch06_kit.js.
   Storyboard: courses/apollo/chapters/06-time-frames-attitude/videos/plan.md (ch06_t3), drawn in the look of hq.js. Names here start with a63.
   One idea carries the video: the same Earth and the same satellite, and a camera that is tied to one frame at a time. What belongs to that
   frame stands still on screen, the rest turns. The camera is moved in the real 3-D world, so the stars and the ground turn by themselves.
   Axes: X orange, Y green, Z blue in every frame. A frame that is alone is drawn solid; when two frames are compared, the one that stays
   behind (inertial against ECEF, orbital against body) is dashed. World axes: G3.eci(x, y, z); a place on the turning Earth: G3.spinY(G3.ll(..), spin).
   The orbital frame at the satellite is X = F (forward), Y = R (right), Z = -U (nadir), with F, U, R of trackV(). A camera tilted to the right
   is a roll of -20 degrees in G3.att (a rotation about X that takes Z towards +Y), as in topic 4 of the chapter. */
'use strict';
Object.assign(DICT, {
  'Chapter 6 · Topic 3 · Summary': 'פרק 6 · נושא 3 · סיכום', 'Coordinate frames': 'מערכות צירים', 'Where is the satellite?': 'איפה הלוויין?', 'Measured from what?': 'ביחס למה מודדים?',
  '500 km': '500 ק״מ', '6,871 km': '6,871 ק״מ', "from the Earth's center": 'ממרכז כדור הארץ', 'the target': 'המטרה', 'a little right': 'מעט ימינה', 'Tel Aviv': 'תל אביב',
  'origin': 'ראשית', 'three numbers': 'שלושה מספרים', 'in which frame?': 'באיזו מערכת?',
  'the stars': 'הכוכבים', 'the Earth': 'כדור הארץ', 'the orbit': 'המסלול', 'the satellite': 'הלוויין',
  'Inertial frame': 'מערכת אינרציאלית', 'Orbital frame': 'מערכת מסלולית', 'Body frame': 'מערכת הגוף', 'fixed among the stars': 'קבועה בין הכוכבים', 'fixed to the Earth': 'קבועה בכדור הארץ', 'follows the orbit': 'צמודה למקום במסלול', 'glued to the satellite': 'מודבקת ללוויין',
  'vernal equinox': 'נקודת האביב', 'north pole': 'הקוטב הצפוני', 'nadir': 'נדיר', 'stand still': 'עומדים', 'turns': 'מסתובב', 'the axes': 'הצירים', 'COURSE BOOK': 'ספר הקורס', 'fixed to the Sun': 'קבועה ביחס לשמש', 'fixed to the stars': 'קבועה ביחס לכוכבים', '1° a day': 'מעלה ביום',
  'Gulf of Guinea': 'מפרץ גינאה', 'keeps changing': 'משתנים כל הזמן', 'always the same': 'תמיד אותם מספרים', 'View:': 'מבט:', 'Inertial': 'אינרציאלית', 'Orbital': 'מסלולית', 'Body': 'גוף', '0.39 km/s': '0.39 ק״מ בשנייה', '3.07 km/s': '3.07 ק״מ בשנייה', 'frozen': 'קפואים',
  'geostationary': 'גאוסטציונרי', 'stands still': 'עומד', 'stands still in ECEF': 'עומד ב-ECEF', 'Greenwich': 'גריניץ׳', 'sidereal time': 'הזמן הכוכבי', 'down': 'למטה', 'forward': 'קדימה', 'right': 'ימינה',
  'a quarter lap': 'רבע הקפה', 'a whole lap': 'הקפה שלמה', 'a minute': 'בדקה', '3.8°': '3.8 מעלות', 'looks steady': 'נראה יציב', 'one turn': 'סיבוב אחד', '94.5 min': '94.5 דקות', 'circular orbit': 'מסלול מעגלי', 'elliptical orbit': 'מסלול אליפטי', 'velocity': 'מהירות', 'exaggerated': 'מוגזם',
  "the panels' sensitive side": 'הצד הרגיש של הפאנלים', 'the camera': 'המצלמה', 'along the panels': 'לאורך הפאנלים', 'star tracker': 'עוקב כוכבים', 'antenna': 'אנטנה', 'set when mounted': 'נקבע בהרכבה', 'they coincide': 'מתלכדות', 'turned': 'הסתובבה', 'stays': 'נשארת', '183 km': '183 ק״מ', 'right of the track': 'מימין לעקבה',
  'What stands still?': 'מה עומד במקום?', 'targets': 'המטרות', 'the nadir': 'הנדיר', 'the parts': 'הרכיבים', 'THREE THINGS TO TAKE AWAY': 'שלושה דברים לקחת מהנושא', 'always name the frame': 'תמיד אומרים באיזו מערכת', 'the angle: sidereal time': 'הזווית: הזמן הכוכבי', 'one follows the orbit, one is glued': 'אחת עם המסלול, אחת מודבקת',
  'Next topic': 'הנושא הבא', 'Attitude': 'הכוון הלוויין'
});
const a63PI = Math.PI, a63TA = [32.08, 34.78], a63XYZ = [C.b, C.c, C.a];

/* ------------------------------------------------------------------ tools */
const a63ease = (u) => u * u * (3 - 2 * u);
const a63pt = (c, r, a) => [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)];                 // a point at the angle a, counter-clockwise from the right
const a63fov = (D, R) => 2 * Math.atan(Math.tan(Math.asin(1 / D)) * 360 / R) / D2R;           // the field of view that shows the globe with radius R px from the distance D
const a63dir = (az, el) => { const a = az * D2R, e = (el || 0) * D2R; return G3.eci(Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e)); };   // a direction in the inertial frame, degrees
const a63say = (s, x, y, max, size, col, al, o) => say(T(s), x, y, fitText(T(s), max, size), col, al, o);
function a63P(o) {                                 // the projector of a camera before anything is drawn (the same numbers as G3.earth gives)
  const lk = o.look || [0, 0, 0], f = G3.unit(G3.add(lk, o.cam, -1)), r = G3.unit(G3.cross(f, o.up || [0, 1, 0])), u = G3.cross(r, f), q = 360 / Math.tan((o.fov || 35) * D2R / 2), c = o.cam;
  return (v) => { const w = G3.add(v, c, -1), d = G3.dot(w, f), L = G3.len(w), n = G3.mul(w, 1 / L), tc = -G3.dot(c, n), b2 = G3.dot(c, c) - tc * tc; return { x: 640 + (o.dx || 0) + q * G3.dot(w, r) / d, y: 360 + (o.dy || 0) - q * G3.dot(w, u) / d, d: d, hid: tc > 0 && b2 < 1 && L > tc - Math.sqrt(1 - b2) + 1e-3, off: d <= 0 }; };
}
/* the Earth from outside: centre (cx, cy), radius R px, camera at the azimuth az and the height el (degrees, inertial frame) */
const a63view = (cx, cy, R, az, el, D) => ({ cam: G3.mul(a63dir(az, el), D || 14), up: a63dir(az, el + 90), fov: a63fov(D || 14, R), dx: cx - 640, dy: cy - 360, sky: D ? undefined : false });       // D: the camera's distance; given = with the true sky behind
const a63scr = (az, el) => (r, u, b) => G3.add(G3.add(G3.mul(a63dir(az + 90, 0), r), a63dir(az, el + 90), u), a63dir(az, el), b);       // a direction given on the screen: right, up, towards the viewer
function a63arrow(x1, y1, x2, y2, col, w, p, dash) {   // glowArrow with a shaft that can be dashed; the head stays solid
  const q = p === undefined ? 1 : clamp(p); if (q <= 0.01) return; const X2 = x1 + (x2 - x1) * q, Y2 = y1 + (y2 - y1) * q, L = Math.hypot(X2 - x1, Y2 - y1); if (L < 2) return; const h = Math.min(w * 4.0, L * 0.6), ux = (X2 - x1) / L, uy = (Y2 - y1) / L;
  ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.85)'; ctx.shadowBlur = 8 * K; ctx.lineCap = dash ? 'butt' : 'round'; ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash([w * 2.4, w * 1.5]); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(X2 - ux * h * 0.8, Y2 - uy * h * 0.8); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(X2, Y2); ctx.lineTo(X2 - ux * h - uy * h * 0.46, Y2 - uy * h + ux * h * 0.46); ctx.lineTo(X2 - ux * h + uy * h * 0.46, Y2 - uy * h - ux * h * 0.46); ctx.closePath(); ctx.fill(); ctx.restore();
}
/* three axes from one origin through a projector. R3: three unit vectors (X, Y, Z); L: length or three lengths; o: {p: growth, or three; w, size, dash, names (false = none), off: distance of the letter
   from the tip, core: 1 = the origin is the Earth's centre: the part inside the globe is faint, the part behind it is hidden}. Returns the three tips on screen. */
function a63frame(P, at, R3, L, o) {
  o = o || {}; const O = P(at), nm = o.names === undefined ? ['X', 'Y', 'Z'] : o.names, tip = [], w = o.w || 7;
  R3.map((v, i) => ({ v: v, i: i, L: Array.isArray(L) ? L[i] : L, p: clamp(Array.isArray(o.p) ? o.p[i] : o.p === undefined ? 1 : o.p) })).map((k) => Object.assign(k, { q: P(G3.add(at, k.v, k.L * k.p)), e: P(G3.add(at, k.v, k.L)) })).sort((a, b) => b.q.d - a.q.d).forEach((k) => {
    const col = a63XYZ[k.i], l = Math.hypot(k.e.x - O.x, k.e.y - O.y) || 1, ux = (k.e.x - O.x) / l, uy = (k.e.y - O.y) / l; tip[k.i] = { x: k.e.x, y: k.e.y, ux: ux, uy: uy, hid: k.e.hid }; if (k.p <= 0.01) return;
    if (!o.core) a63arrow(O.x, O.y, k.q.x, k.q.y, col, w, 1, o.dash);
    else {
      const r = k.L * k.p, s = P(G3.add(at, k.v, Math.min(1, r))); grp(0.62, () => line(O.x, O.y, s.x, s.y, col, w * 0.62, [w * 1.1, w * 1.1]));
      if (r > 1) { let r0 = 1; for (let n = 0; n <= 40; n++) { const z = 1 + (r - 1) * n / 40; if (P(G3.add(at, k.v, z)).hid) r0 = z + (r - 1) / 40; } if (r0 < r) { const b = P(G3.add(at, k.v, r0)); a63arrow(b.x, b.y, k.q.x, k.q.y, col, w, 1, o.dash); } }
    }
    if (nm && nm[k.i] && !(o.core && k.e.hid)) grp(clamp(k.p * 3 - 2), () => say(nm[k.i], k.e.x + ux * (o.off || 26), k.e.y + uy * (o.off || 26), o.size || 40, col, 'center'));
  });
  if (o.dot !== false) { ctx.save(); ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 10 * K; dot(O.x, O.y, o.dot || w * 0.95, C.text); ctx.restore(); }
  return tip;
}
const a63ECI = [[1, 0, 0], [0, 0, -1], [0, 1, 0]], a63ECEF = (th) => a63ECI.map((v) => G3.spinY(v, th)), a63ORB = (T0) => [T0.F, T0.R, G3.mul(T0.U, -1)];
/* the satellite as the camera of the Earth picture sees it: T0 = {S, F, U, R}; q: attitude; the sun is given in world axes */
function a63sat(P, T0, V, sun, o) {
  const c = G3.add(V.cam, T0.S, -1), up = V.up || [0, 1, 0], lo = (v) => [G3.dot(v, T0.F), G3.dot(v, T0.U), G3.dot(v, T0.R)], q = P(T0.S), k = o && o.dist || 9;
  return G3.sat(Object.assign({ cam: G3.mul(lo(G3.unit(c)), k), up: lo(up), fov: 34, sun: lo(G3.unit(sun)), dx: q.x - 640, dy: q.y - 360, bloom: 0.2 }, o || {}));
}
/* a picture of the satellite drawn once, for the small places; side view from the north side of its orbit: up = away from the Earth, it flies to the left */
const a63spr = {};
function a63sprite(key, o) { if (!a63spr[key] || a63spr[key].k !== K) { const c = document.createElement('canvas'); c.width = Math.round(720 * K); c.height = Math.round(720 * K); const keep = ctx; ctx = c.getContext('2d'); ctx.setTransform(K, 0, 0, K, -280 * K, 0); G3.sat(Object.assign({ fov: 34, bloom: 0.2 }, o)); ctx = keep; a63spr[key] = { cv: c, k: K }; } return a63spr[key].cv; }
function a63satImg(key, o, x, y, s, rot) { const c = a63sprite(key, o); ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c, -360 * s, -360 * s, 720 * s, 720 * s); ctx.restore(); }
const a63side = { cam: [3.0, 2.2, -8.4], sun: [0.3, 0.9, -0.5] };
function a63star(x, y, r, a) {                    // a distant star, white-blue, never taken for the Sun
  if (a !== undefined && a <= 0) return; ctx.save(); ctx.globalAlpha *= a === undefined ? 1 : a; ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4); g.addColorStop(0, 'rgba(190,225,255,.75)'); g.addColorStop(0.3, 'rgba(130,190,255,.25)'); g.addColorStop(1, 'rgba(120,180,255,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.4, 0, 7); ctx.fill();
  ctx.fillStyle = '#f4faff'; ctx.beginPath(); for (let i = 0; i < 8; i++) { const an = i * a63PI / 4, q = i % 2 ? r * 0.2 : r; ctx.lineTo(x + q * Math.cos(an), y + q * Math.sin(an)); } ctx.closePath(); ctx.fill(); ctx.restore();
}
function a63arc(c, r, a0, a1, col, w, dash) { if (Math.abs(a1 - a0) < 0.002) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 5; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.shadowColor = 'rgba(2,5,14,.7)'; ctx.shadowBlur = 6 * K; ctx.beginPath(); ctx.arc(c[0], c[1], r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore(); }
function a63wedge(c, r, a0, a1, col, al) { if (al <= 0 || Math.abs(a1 - a0) < 0.002) return; ctx.save(); ctx.fillStyle = rgba(col, al); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.arc(c[0], c[1], r, -a0, -a1, a1 > a0); ctx.closePath(); ctx.fill(); ctx.restore(); }
const a63poly = (P, pts, col) => { ctx.fillStyle = col; ctx.beginPath(); pts.forEach((v, i) => { const q = P(v); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }); ctx.closePath(); ctx.fill(); };
const a63note = (s, x, y) => say(T(s), x, y, 26, C.ink2, 'center', { w: 600 });
function a63glyph(k, x, y, r) {                    // what a frame is tied to: stars, earth, orbit, body
  if (k === 'stars') { a63star(x - r * 0.25, y + r * 0.1, r * 0.8); a63star(x + r * 0.6, y - r * 0.55, r * 0.42); }
  if (k === 'earth') globeStill('a63g', x, y, r * 0.86, { cam: [2.1, 1.2, -2.2], sun: [0.9, 0.5, -0.3], bloom: 0 });
  if (k === 'orbit') { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.42); ctx.strokeStyle = C.b; ctx.lineWidth = Math.max(2.5, r * 0.12); ctx.beginPath(); ctx.ellipse(0, 0, r * 1.05, r * 0.52, 0, 0, 7); ctx.stroke(); ctx.restore(); dot(x, y, r * 0.34, C.a); dot(x + r * 0.9, y - r * 0.55, r * 0.2, C.star); }
  if (k === 'body') a63satImg('ic', { cam: [5.2, 2.6, 6.2], sun: [0.8, 0.8, 0.5], scale: 1.35 }, x, y, r / 230, 0);
}
function a63pin(x, y, s, col) { ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 6 * K; ctx.fillStyle = col || C.text; ctx.beginPath(); ctx.arc(x, y - s * 1.25, s * 0.62, a63PI * 0.86, a63PI * 0.14); ctx.lineTo(x, y); ctx.closePath(); ctx.fill(); dot(x, y - s * 1.25, s * 0.24, '#0a1228'); ctx.restore(); }      // a map pin: it stands still
function a63eyeIcon(x, y, r, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = r * 0.17; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x - r, y); ctx.quadraticCurveTo(x, y - r * 1.15, x + r, y); ctx.quadraticCurveTo(x, y + r * 1.15, x - r, y); ctx.closePath(); ctx.stroke(); dot(x, y, r * 0.32, col); ctx.restore(); }
function a63eye(x, y, code, o) {                   // "seen from": the frame the camera is tied to; x: the middle
  o = o || {}; const s = T('View:'), z = 30, w1 = measure(s, F.SN(z)), w2 = measure(code, F.SN(z)), w = 34 + 14 + w1 + 12 + w2 + 44; glass(x - w / 2, y - 29, w, 58, { a: 0.84, r: 29, edge: hx(C.star, 'aa') }); let k = x + SX(-w / 2 + 22 + 17); const L = AL('left');
  a63eyeIcon(k, y, 17, C.star); k += SX(17 + 14); say(s, k, y + 1, z, C.ink2, L, { shadow: 0, w: 600 }); k += SX(w1 + 12); say(code, k, y + 1, z, C.star, L, { shadow: 0 });
}
/* the header of a frame: number, name, short name, and what it is tied to; it stays while the pictures under it change */
function a63hd(t, t0, n, name, code, tt, glyph, tie) {
  slide(t, t0, () => { badge(n, X(72), 60, 27); const z = fit(T(name), HE ? 366 : 430, 72), w = measure(T(name), F.DISP(z)); head(T(name), X(116), 64, z, C.text, AL('left')); if (code) say(code, X(116 + w + 22), 66, 34, C.ink2, AL('left')); });
  if (tie) rise(t, tt, () => { a63glyph(glyph, X(72), 122, 21); say(T(tie), X(116), 122, 32, C.star, AL('left')); });
}
/* three numbers in the colours of their axes, always left to right. v: strings; al: 'center' | 'left' | 'right' (absolute) */
function a63num(v, x, y, z, al, o) {
  o = o || {}; const f = F.SN(z), q = [['(', C.ink2]]; v.forEach((s, i) => { q.push([s, a63XYZ[i]]); q.push([i < v.length - 1 ? ', ' : ')', C.ink2]); }); const w = q.map((k) => measure(k[0], f)), W0 = w.reduce((a, b) => a + b, 0); let k = al === 'left' ? x : al === 'right' ? x - W0 : x - W0 / 2;
  q.forEach(([s, col], i) => { say(s, k, y, z, col, 'left', { shadow: o.shadow === undefined ? 18 : o.shadow }); k += w[i]; }); return W0;
}
const a63km = (v) => { const s = Math.abs(Math.round(v)).toString().replace(/^(\d+)(\d{3})$/, '$1,$2'); return (v < -0.5 ? '−' : '') + s; };
/* the Earth seen from above the north pole, at any size, cheap: a picture of the lit globe and one of its city lights are turned about the
   pole, and the day side is laid over them. spin: direction of the Greenwich meridian, sun: direction to the Sun, radians counter-clockwise
   from the right of the frame. The same drawing as in the video of topic 2. */
const a63cv = {};
function a63buf(k, n) { let c = a63cv[k]; if (!c) c = a63cv[k] = document.createElement('canvas'); if (c.width !== n) c.width = c.height = n; const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, n, n); g.imageSmoothingQuality = 'high'; return g; }
function a63polar(cx, cy, r, spin, sun) {
  const base = { cam: [0, 14, 0], up: [0, 0, -1], fov: 8.9, sky: false, air: 0, bloom: 0 }, D = still('a63day', Object.assign({ sun: [0, 1, 0], amb: 0.85 }, base)), N = still('a63night', Object.assign({ sun: [0, -1, 0], amb: 0 }, base));
  const n = Math.max(8, Math.ceil(2 * r * K) + 2), m = n / 2, R = r * K, s = R / (D.r * K), w = D.cv.width * s, h = D.cv.height * s, put = (g, S0) => { g.translate(m, m); g.rotate(-spin); g.drawImage(S0.cv, -w / 2, -h / 2, w, h); g.setTransform(1, 0, 0, 1, 0, 0); };
  const ax = Math.cos(sun), ay = -Math.sin(sun), grad = (g) => g.createLinearGradient(m - R * ax, m - R * ay, m + R * ax, m + R * ay), g = a63buf('d', n); put(g, D); g.globalCompositeOperation = 'multiply'; const L = grad(g);
  [[-1, 5, 8, 20], [-0.10, 6, 9, 22], [-0.02, 34, 22, 26], [0.05, 112, 78, 62], [0.14, 160, 136, 118], [0.3, 200, 188, 178], [0.55, 232, 228, 224], [1, 255, 255, 255]].forEach(([p, a, b, c]) => L.addColorStop((p + 1) / 2, 'rgb(' + a + ',' + b + ',' + c + ')')); g.fillStyle = L; g.fillRect(0, 0, n, n);
  const g2 = a63buf('n', n); put(g2, N); g2.globalCompositeOperation = 'destination-in'; const M2 = grad(g2); M2.addColorStop(0, 'rgba(0,0,0,1)'); M2.addColorStop(0.43, 'rgba(0,0,0,1)'); M2.addColorStop(0.52, 'rgba(0,0,0,0)'); g2.fillStyle = M2; g2.fillRect(0, 0, n, n);
  g.globalCompositeOperation = 'lighter'; g.drawImage(a63cv.n, 0, 0); g.globalCompositeOperation = 'destination-in'; g.fillStyle = '#000'; g.beginPath(); g.arc(m, m, R - 0.5, 0, 7); g.fill();
  const q = 1.16, n3 = Math.ceil(2 * r * q * K) + 2, m3 = n3 / 2, g3 = a63buf('a', n3), A = g3.createRadialGradient(m3, m3, R * 0.9, m3, m3, R * q); A.addColorStop(0, 'rgba(90,160,255,0)'); A.addColorStop(0.36, 'rgba(120,185,255,.62)'); A.addColorStop(0.46, 'rgba(90,160,255,.40)'); A.addColorStop(0.7, 'rgba(60,130,255,.10)'); A.addColorStop(1, 'rgba(60,130,255,0)'); g3.fillStyle = A; g3.fillRect(0, 0, n3, n3);
  g3.globalCompositeOperation = 'destination-in'; const M3 = g3.createLinearGradient(m3 - R * ax, m3 - R * ay, m3 + R * ax, m3 + R * ay); M3.addColorStop(0.36, 'rgba(0,0,0,0)'); M3.addColorStop(0.72, 'rgba(0,0,0,1)'); g3.fillStyle = M3; g3.fillRect(0, 0, n3, n3);
  ctx.drawImage(a63cv.d, cx - m / K, cy - m / K, n / K, n / K); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(a63cv.a, cx - m3 / K, cy - m3 / K, n3 / K, n3 / K); ctx.restore();
}

/* ------------------------------------------------------------------ S · title */
const a63enu = (lat, lon, sp) => { const u = G3.spinY(G3.ll(lat, lon), sp), e = G3.unit(G3.cross([0, 1, 0], u)); return { at: u, R3: [e, G3.cross(u, e), u] }; };       // east, north, up at a place: a right-handed set
function a63title(t) {
  skyBack(t, { key: 3 }); const V = a63view(640 + SX(262), 392, 150, 40, 15), sd = a63scr(40, 15), sp = (4 + 1.1 * t) * D2R, sun = a63dir(75, 30), P = G3.earth(Object.assign({ sun: sun, spin: sp }, V)), O = G3.ring(sd(SX(0.74), 0.60, 0.30), sd(SX(-0.35), 0.45, 0.8), 2.0), s = O.at(0.022 * t), f = G3.unit(G3.add(O.at(0.01 + 0.022 * t), s, -1)), U = G3.unit(s), T0 = { S: s, F: f, U: U, R: G3.cross(f, U) };
  G3.path3(P, O.pts, C.b, 3, { glow: 6, back: 0.25 }); const m = cue('s1', 1) - 0.35, L = [{ at: [0, 0, 0], R3: a63ECI }, a63enu(a63TA[0], a63TA[1], sp), a63enu(40, -4, sp)], q = P(s);
  L.forEach((k, i) => { const p = io(t, m + i * 0.16, 0.6); if (p <= 0) return; const o = P(k.at); grp(p, () => line(o.x, o.y, o.x + (q.x - o.x) * p, o.y + (q.y - o.y) * p, C.star, 3.5, [10, 9])); });
  a63sat(P, T0, V, sun, { scale: 0.5 }); L.forEach((k, i) => { const p = io(t, m + i * 0.16, 0.6); if (p > 0) a63frame(P, k.at, k.R3, i ? 0.42 : 0.7, { p: p, w: i ? 6 : 7, names: false }); });
  return { q: q };
}
function a63titleTop(t, st) {
  const x = X(76), L = AL('left'), c0 = cue('s1', 0) - 0.15, c1 = cue('s1', 1) - 0.15; rise(t, 0.35, () => say(T('Chapter 6 · Topic 3 · Summary'), x, 150, 32, C.star, L, { ls: '0.06em' }));
  rise(t, 0.5, () => head(T('Coordinate frames'), x, 244, fit(T('Coordinate frames'), 520, 118), C.text, L));
  rise(t, c0, () => a63say('Where is the satellite?', x, 372, 460, 46, C.text, L)); if (t > c0) qm(st.q.x + (HE ? 172 : -138), st.q.y - (HE ? 84 : 60), 110, C.star, lin(t, c0, 0.45)); rise(t, c1, () => a63say('Measured from what?', x, 446, 460, 46, C.star, L));
}

/* ------------------------------------------------------------------ A · a frame: an origin and three directions */
/* from behind the satellite, to scale: it flies away from the viewer, up is up, and its right is the viewer's right. ppr: pixels in one Earth radius; el: height of the camera, degrees. */
const a63T0 = () => track6(a63TA[0], a63TA[1], 347, 1 + 500 / 6371, 0), a63right = (T0, a) => G3.unit(G3.add(G3.mul(T0.U, Math.cos(a)), T0.R, Math.sin(a)));      // a place on the ground at the angle a (radians at the Earth's centre) to the right of the track
function a63prof(x, y, ppr, el) {
  const T0 = a63T0(), e = el * D2R, b = G3.add(G3.mul(T0.F, -Math.cos(e)), T0.U, Math.sin(e)), V = { cam: G3.add(T0.S, b, 6), look: T0.S, up: G3.add(G3.mul(T0.U, Math.cos(e)), T0.F, Math.sin(e)), fov: 2 * Math.atan(360 / (ppr * 6)) / D2R, dx: x - 640, dy: y - 360, sun: T0.m([-0.35, 0.8, -0.45]) }; return { V: V, T0: T0, b: b };
}
const a63off = 183 / 6371;                         // 183 km on the ground, as an angle at the Earth's centre
function a63three(t) {
  const G = a63prof(640 + SX(-205), 164, 3560, 13), V = G.V, T0 = G.T0; skyBack(t, { key: 2 }); const P = G3.earth(Object.assign({ sky: false, bloom: 0.1, clouds: 0.7, dim: 0.5 }, V)); shade(0.5, 'bottom'); const q = P(T0.S), g = P(T0.U), r = P(a63right(T0, a63off));
  const tr = Array.from({ length: 40 }, (_, i) => trackV(T0.U, T0.F, 1.0005, -0.1 + i * 0.012).S); G3.path3(P, tr, C.b, 3.5, { back: 0, dash: [12, 10] });
  const p1 = io(t, cue('a1', 0) - 0.45, 0.7), p3 = io(t, cue('a1', 2) - 0.95, 0.7); if (p1 > 0) glowLine(g.x, g.y, g.x + (q.x - g.x) * p1, g.y + (q.y - g.y) * p1, C.star, 4, 1, [10, 9]); if (p3 > 0) glowLine(q.x, q.y, q.x + (r.x - q.x) * p3, q.y + (r.y - q.y) * p3, C.star, 4, 1, [10, 9]);
  a63sat(P, T0, V, V.sun, { scale: 0.60, bloom: 0.15 }); return { P: P, q: q, g: g, r: r, G: G };
}
const a63org = (x, y, t, on) => { if (on <= 0) return; grp(on, () => { pulse(x, y, t, C.text, 40); circle(x, y, 13, C.text, 3.5); }); };
function a63threeTop(t, st) {
  const c = [0, 1, 2].map((i) => cue('a1', i)), k = cue('a2', 0) - 0.25, q = st.q, g = st.g, r = st.r, Lx = HE ? 'left' : 'right';
  rise(t, c[0] - 0.5, () => { say(T('500 km'), q.x - 128, (q.y + g.y) / 2 + 6, HE ? 50 : 56, C.star, 'right', { shadow: 24 }); });
  rise(t, c[0] - 0.05, () => { dot(g.x, g.y, 8, C.c); circle(g.x, g.y, 8, C.text, 2.5); say(T('Tel Aviv'), g.x - 26, g.y + 34, 34, C.c, 'right', { shadow: 24 }); });
  // the whole Earth, to scale, from the same side
  const w = 372, x0 = RX(858, w), cx = x0 + w / 2, cy = 268, R = 142; ghostCard(t, c[1] - 1.75, x0, 66, w, 512); rise(t, c[1] - 1.75, () => {
    clipCard(x0, 66, w, 512, () => { const V = { cam: G3.mul(st.G.b, 14), up: st.G.V.up, sun: st.G.V.sun, bloom: 0.1 }, P = globeStill('a63whole', cx, cy, R, V), o = P([0, 0, 0]), s = P(st.G.T0.S), p = io(t, c[1] - 1.2, 1.1); glowLine(o.x, o.y, o.x + (s.x - o.x) * p, o.y + (s.y - o.y) * p, C.star, 5, 1, [10, 9]); dot(o.x, o.y, 8, C.text); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; dot(s.x, s.y, 8, C.star); ctx.restore(); if (t > k - 0.1) a63org(o.x, o.y, t, lin(t, k, 0.3)); }, { a: 0.72 });
    say(T('6,871 km'), cx, 478, HE ? 54 : 62, C.star, 'center', { shadow: 0 }); a63say("from the Earth's center", cx, 536, w - 40, 32, C.text, 'center', { shadow: 0 });
  }, 50);
  rise(t, c[2] - 0.75, () => { circle(r.x, r.y, 15, C.star, 5); line(r.x - 25, r.y, r.x - 9, r.y, C.star, 5); line(r.x + 9, r.y, r.x + 25, r.y, C.star, 5); say(T('the target'), r.x + 40, r.y - 14, 36, C.star, 'left', { shadow: 24 }); }); rise(t, c[2] - 0.15, () => say(T('a little right'), r.x + 40, r.y + 32, 32, C.text, 'left', { shadow: 24 }));
  const on = lin(t, k, 0.3); a63org(g.x, g.y, t, on); a63org(q.x, q.y, t, on);
}
/* one board for the frame in space and for the page: the camera rises until it looks straight down along Z, and the floor becomes the page */
function a63board(t) {
  const m = io(t, S('a3') - 0.35, 1.25), az = mixN(-57, -90, m) * D2R, el = mixN(23, 90, m) * D2R, u = mixN(94, 72, m), f = [2.3 * (1 - m), 1.45 * (1 - m), 1.15 * (1 - m)], c = [mixN(HE ? 820 : 440, HE ? 707 : 220, m), mixN(330, 530, m)];
  const r = [-Math.sin(az), Math.cos(az), 0], up = [-Math.sin(el) * Math.cos(az), -Math.sin(el) * Math.sin(az), Math.cos(el)], d = [Math.cos(el) * Math.cos(az), Math.cos(el) * Math.sin(az), Math.sin(el)];
  return { m: m, cam: G3.mul(d, 9), P: (v) => { const w = G3.add(v, f, -1); return { x: c[0] + u * G3.dot(w, r), y: c[1] - u * G3.dot(w, up), d: 50 - G3.dot(w, d), hid: false }; } };
}
/* how the axes of the page lie at t: turned by rho, origin at o */
function a63page(t) {
  const k = [cue('a3', 1) - 0.1, cue('a3', 2) - 0.3, cue('a3', 2) + 0.25], rho = 30 * (io(t, k[0], 1.3) - io(t, k[1], 0.5)) * D2R, v = io(t, k[2], 0.95), o = [2 * v, 3 * v], e1 = [Math.cos(rho), Math.sin(rho)], e2 = [-e1[1], e1[0]], d = [4 - o[0], 3 - o[1]];
  return { rho: rho, v: v, o: o, e1: e1, e2: e2, x: d[0] * e1[0] + d[1] * e1[1], y: d[0] * e2[0] + d[1] * e2[1], k: k };
}
function a63space(t) {
  skyBack(t, { key: 3 }); const B = a63board(t), P = B.P, m = B.m, c = (i) => cue('a2', i), g = Math.max(io(t, c(1) - 0.35, 0.8), 0), pg = a63page(t), L3 = (a, b, col, w, dash) => { const p = P(a), q = P(b); line(p.x, p.y, q.x, q.y, col, w, dash); };
  const lost = io(t, S('a4') + 0.05, 0.6);
  grp(g, () => { for (let i = -2; i <= 7; i++) L3([i, -0.6 * m, 0], [i, mixN(5, 6.3, m), 0], 'rgba(150,185,240,' + (i ? 0.20 : 0.10) + ')', 1.8); for (let j = 0; j <= 6; j++) if (j < 6 || m > 0.5) L3([mixN(-1, -2.4, m), j, 0], [mixN(6.4, 7.3, m), j, 0], 'rgba(150,185,240,' + (j ? 0.20 : 0.10) + ')', 1.8); });
  const Z = [0, 0, 0], ax = [c(2) - 0.15, c(2) + 0.45, c(2) + 0.95].map((q) => io(t, q, 0.6)), at = [pg.o[0], pg.o[1], 0], R3 = [[pg.e1[0], pg.e1[1], 0], [pg.e2[0], pg.e2[1], 0], [0, 0, 1]], moved = Math.max(pg.rho / (30 * D2R), pg.v);
  if (moved > 0.02 && lost < 1) grp(0.42 * moved * (1 - lost), () => a63frame(P, Z, [[1, 0, 0], [0, 1, 0], [0, 0, 1]], [6.6, 5.6, 0.001], { w: 5, dash: 1, names: false, p: [1, 1, 0] }));
  const lx = mixN(5.3, mixN(6.6, 4.8, pg.v), m), ly = mixN(4.6, mixN(mixN(5.6, 3.4, pg.rho / (30 * D2R)), 3.2, pg.v), m);
  if (ax[0] > 0) grp(1 - lost, () => a63frame(P, at, R3, [lx, ly, 3.3], { p: [ax[0], ax[1], ax[2] * (1 - lin(m, 0.55, 0.35))], w: 8, size: 44, off: 30, dot: 0 }));
  const o = P(at); if (g > 0 && lost < 1) grp(g * (1 - lost), () => { dot(o.x, o.y, 11, C.text); circle(o.x, o.y, 19, 'rgba(243,240,231,.55)', 3); });
  // the walk to the point: along X, along Y, up Z
  const w = c(3) - 0.55, s = t < S('a3') - 0.1 ? [0, 1, 2].map((i) => io(t, w + i * 0.32, 0.4)) : [1, 1, 1], q1 = [at[0] + pg.e1[0] * pg.x, at[1] + pg.e1[1] * pg.x, 0], q2 = [4, 3, 0], q3 = [4, 3, 2], zz = 1 - lin(m, 0.6, 0.3), seg = (a, b, p, col) => { if (p > 0) { const A = P(a), E = P(b); glowLine(A.x, A.y, A.x + (E.x - A.x) * p, A.y + (E.y - A.y) * p, col, 12); } };
  if (lost < 1) grp(1 - lost, () => { seg(at, q1, s[0], C.b); seg(q1, q2, s[1], C.c); grp(zz, () => seg(q2, q3, s[2], C.a)); });
  const p3 = P([4, 3, 2 * (1 - m * 0)]), n = u01(t, c(1) + 0.2, 0.6), big = 1 - lin(m, 0.35, 0.5);
  return { B: B, P: P, pg: pg, s: s, q1: q1, p: p3, n: n, big: big, zz: zz, o: o, lost: lost, m: m };
}
function a63point(t, st) { const p = st.p; if (st.big > 0 && st.n > 0) grp(st.big * st.n, () => G3.sat({ cam: G3.eci(...st.B.cam), up: [0, 1, 0.0001], world: 1, q: G3.Q([1, 0, 0], 90).multiply(G3.Q([0, 0, 1], 25)), fov: 34, scale: 0.30, dx: p.x - 640, dy: p.y - 360, sun: [-0.4, 0.8, 0.6], bloom: 0.2 })); ctx.save(); ctx.globalAlpha *= st.n; ctx.shadowColor = C.star; ctx.shadowBlur = 22 * K; dot(p.x, p.y, mixN(9, 15, st.m), C.star); ctx.restore(); }
function a63spaceTop(t, st) {
  const c = (i) => cue('a2', i), x = X(1040), s = st.s, mid = (a, b, dx, dy, str, col, p) => { if (p > 0) grp(p, () => { const A = st.P(a), B = st.P(b); say(str, (A.x + B.x) / 2 + dx, (A.y + B.y) / 2 + dy, 46, col); }); };
  rise(t, c(1) - 0.1, () => { if (t < c(2) - 0.1) say(T('origin'), st.o.x, st.o.y + 54, 40, C.text); else grp(1 - lin(t, c(2) - 0.1, 0.25), () => say(T('origin'), st.o.x, st.o.y + 54, 40, C.text)); });
  mid([0, 0, 0], [4, 0, 0], -8, 38, '4', C.b, lin(t, c(3) - 0.35, 0.3)); mid([4, 0, 0], [4, 3, 0], 30, 24, '3', C.c, lin(t, c(3) - 0.02, 0.3)); mid([4, 3, 0], [4, 3, 2], 34, 0, '2', C.a, lin(t, c(3) + 0.3, 0.3));
  rise(t, c(3) - 0.1, () => { a63num(['4', '3', '2'], x, 270, 92); a63say('three numbers', x, 356, 380, 42, C.text); });
}
const a63icons = (x, y, k) => { const u = 13, a = k === 1 ? 30 * D2R : 0, o = k === 2 ? [2, 3] : [0, 0], X0 = x - 26, Y0 = y + 20, pt = (v) => [X0 + v[0] * u, Y0 - v[1] * u], e = (v, L) => pt([o[0] + v[0] * L, o[1] + v[1] * L]), O = pt(o), p = pt([4, 3]), A = e([Math.cos(a), Math.sin(a)], k === 2 ? 3.6 : 5), B = e([-Math.sin(a), Math.cos(a)], k === 2 ? 1.8 : 3.9); glowArrow(O[0], O[1], A[0], A[1], C.b, 4.5); glowArrow(O[0], O[1], B[0], B[1], C.c, 4.5); dot(p[0], p[1], 6.5, C.star); };
function a63pageTop(t, st) {
  const c = [cue('a3', 0) - 0.15, cue('a3', 1) - 0.1, cue('a3', 2) + 0.05], w = 424, h = 128, x0 = RX(816, w), pg = st.pg, L = AL('left'), rows = [['4', '3'], t < c[2] ? [pg.x.toFixed(1), pg.y.toFixed(1)] : ['5.0', '0.6'], [String(Math.abs(Math.round(pg.x * 10) / 10)), String(Math.abs(Math.round(pg.y * 10) / 10))]];
  if (t < c[2] + 0.3 && t > c[2] - 0.1) rows[2] = ['4', '3']; c.forEach((q, i) => ghostCard(t, q, x0, 60 + i * 146, w, h));
  const now = t < c[1] ? 0 : t < c[2] ? 1 : 2; c.forEach((q, i) => rise(t, q, () => grp(now === i || t > cue('a3', 3) - 0.2 ? 1 : 0.6, () => { const y = 60 + i * 146; glass(x0, y, w, h, { a: 0.84, edge: now === i ? hx(C.star, 'cc') : undefined, lw: now === i ? 2.5 : 1.5 }); a63icons(X(816 + 74), y + h / 2, i); a63num(rows[i], X(816 + 278), y + h / 2 + 2, 60, 'center', { shadow: 0 }); })));
  // the numbers on the page itself
  const at = [pg.o[0], pg.o[1], 0], P = st.P, a = P(at), b = P(st.q1), e = P([4, 3, 0]), vis = lin(t, c[0], 0.3), fx = Math.abs(pg.x) > 0.8 ? 1 : 0, gone = 1 - lin(t, cue('a3', 3) + 1.2, 0.3), dg = (n) => (moving(t) ? n.toFixed(1) : null);
  function moving(q) { return (q > c[1] && q < cue('a3', 2) - 0.32); }
  if (fx) grp(vis, () => say(moving(t) ? pg.x.toFixed(1) : String(Math.round(pg.x * 10) / 10), (a.x + b.x) / 2 + 36 * pg.e2[0], (a.y + b.y) / 2 - 36 * pg.e2[1], 42, C.b)); grp(vis * lin(Math.abs(pg.y), 0.25, 0.2), () => say(moving(t) ? pg.y.toFixed(1) : String(Math.round(pg.y * 10) / 10), mixN((b.x + e.x) / 2 + (moving(t) ? 54 : 40), e.x + 52, a63ease(lin(pg.rho, 0.2, 0.3))), mixN((b.y + e.y) / 2 + 6, e.y - 36, a63ease(lin(pg.rho, 0.2, 0.3))), 42, C.c));
  if (pg.rho > 0.03) { const r = 132, o = [a.x, a.y]; a63wedge(o, r, 0, pg.rho, C.star, 0.28); a63arc(o, r, 0, pg.rho, C.star, 6); grp(lin(pg.rho, 0.3, 0.15), () => say('30°', o[0] + 182, o[1] - 47, 36, C.star)); }
  const n = cue('a3', 3) - 0.2; if (t > n) { pulse(st.p.x, st.p.y, t, C.star, 62); rise(t, n, () => a63say('the point did not move', x0 + w / 2, 540, w, 44, C.star)); }
}
DICT['the point did not move'] = 'הנקודה לא זזה';
/* the same two numbers put into three frames give three places */
function a63lostTop(t, st) {
  const c = cue('a4', 0) - 0.55, P = st.P, x = RX(816, 424) + 212, F3 = [[[0, 0], 0], [[0, 0], 30 * D2R], [[2, 3], 0]]; rise(t, S('a4') + 0.1, () => a63num(['4', '3'], x, 226, 120)); rise(t, cue('a4', 0) - 0.1, () => { a63say('in which frame?', x, 338, 410, 48, C.star); });
  F3.forEach(([o, a], i) => { const u = io(t, c + i * 0.35, 0.5); if (u <= 0) return; const e1 = [Math.cos(a), Math.sin(a), 0], e2 = [-e1[1], e1[0], 0], A = [o[0], o[1], 0], f = G3.add(A, e1, 4), p = G3.add(f, e2, 3), q = [P(A), P(f), P(p)]; grp(u, () => { line(q[0].x, q[0].y, q[1].x, q[1].y, rgba(C.b, 0.75), 4, [9, 8]); line(q[1].x, q[1].y, q[2].x, q[2].y, rgba(C.c, 0.75), 4, [9, 8]); a63frame(P, A, [e1, e2, [0, 0, 1]], [1.7, 1.7, 0], { p: [1, 1, 0], w: 7, names: false }); }); if (i) { ctx.save(); ctx.globalAlpha *= u; dot(q[2].x, q[2].y, 13, 'rgba(10,18,40,.9)'); circle(q[2].x, q[2].y, 13, C.star, 4); ctx.restore(); } qm(q[2].x + 34, q[2].y - 30, 54, C.star, lin(t, c + 0.2 + i * 0.35, 0.35)); });
}
/* four things that axes can turn with */
const a63cut = () => cue('a4', 0) + 0.42 * (cue('a4', 1) - cue('a4', 0));                                        // the start of the row's second sentence
function a63what(t) {
  skyBack(t, { key: 4 }); const u = t - a63cut(), V = a63view(640, 268, 132, 40, 17), sd = a63scr(40, 17), sun = a63dir(75, 30), P = G3.earth(Object.assign({ sun: sun, spin: 0.2 + 0.1 * u }, V)), O = G3.ring(sd(SX(-0.92), 0.10, 0.38), sd(SX(0.2), 0.7, 0.6), 2.1), s = O.at(0.05 * u), f = G3.unit(G3.add(O.at(0.01 + 0.05 * u), s, -1)), U = G3.unit(s);
  G3.path3(P, O.pts, C.b, 3, { glow: 6, back: 0.25 }); a63sat(P, { S: s, F: f, U: U, R: G3.cross(f, U) }, V, sun, { scale: 0.5 });
  const Q0 = G3.Q([0.25, 1, 0.1], 40 * u + 14 * Math.sin(u * 1.4)), R3 = a63ECI.map((v) => { const w = new THREE.Vector3(...v).applyQuaternion(Q0); return [w.x, w.y, w.z]; }); a63frame(P, [0, 0, 0], R3, 1.62, { core: 1, w: 8, size: 38, p: io(t, a63cut() + 0.1, 0.7) }); return { o: P([0, 0, 0]) };
}
function a63whatTop(t) {
  const c = cue('a4', 1) - 0.75; shade(0.4, 'bottom'); [['the stars', 'stars'], ['the Earth', 'earth'], ['the orbit', 'orbit'], ['the satellite', 'body']].forEach(([s, g], i) => rise(t, c + i * 0.2, () => { const w = 292, x = X(178 + i * 308); glass(x - w / 2, 488, w, 100, { a: 0.86, edge: hx(C.star, '99') }); a63glyph(g, x + SX(-w / 2 + (i > 2 ? 54 : 50)), 538, i > 2 ? 24 : 27); say(T(s), x + SX(-w / 2 + (i > 2 ? 104 : 92)), 539, HE ? 32 : 30, C.text, AL('left'), { shadow: 0 }); }));
  qm(X(1052), 236, 170, C.star, lin(t, a63cut() + 0.35, 0.4));
}

/* ------------------------------------------------------------------ B · the inertial frame */
/* the picture that comes back: the Earth and the axes of one frame, the camera 52 degrees from X towards Y. az: the camera in the inertial frame. */
const a63W = { x: (t) => (HE ? (t < S('b4') + 0.4 ? 684 : 780) : 585), y: 390, R: 180, L: [1.75, 1.75, 1.30], az: 52, el: 18 };
const a63globe = (t, az, sp, o) => { const V = Object.assign(a63view(a63W.x(t), a63W.y, a63W.R, az, a63W.el, 5), { stars: 0.75 }), P = G3.earth(Object.assign({ sun: a63dir(82, 34), spin: sp * D2R, bloom: 0.2 }, V, o || {})); return { P: P, V: V }; };
function a63spinB(t) { const a = S('b2') + 0.1, b = S('b3') + 0.4, r = 34; if (t < a) return -20 + 7 * (t - S('T1')); const s0 = -20 + 7 * (a - S('T1')); if (t < b) return s0 + r * (t - a) - (r - 7) * 0.5 * Math.min(1, t - a) - (t - a > 1 ? 0 : 0) * 0; return s0 + r * (b - a) - (r - 7) * 0.5 + 9 * (t - b) + (r - 9) * 0.5 * (1 - Math.pow(1 - Math.min(1, t - b), 2)); }
function a63inert(t) {
  const G = a63globe(t, a63W.az, a63spinB(t)), P = G.P, c = [1, 2, 3, 4].map((i) => cue('b1', i)), st = cue('b2', 1) - 0.3, or = io(t, cue('b3', 0) - 0.35, 1.0), el = [io(t, cue('b3', 1) - 0.9, 0.8), io(t, cue('b3', 1) - 0.25, 0.8)];
  const p = [c[2], c[3], c[1]].map((q) => io(t, q - 0.35, 0.8)), Om = 52, inc = 56, O = G3.orbit(1.52, inc, Om), ph = 0.35 + 0.085 * (t - S('b3')), eq = Array.from({ length: 121 }, (_, i) => a63dir(i * 3, 0).map((v) => v * 1.52));
  if (or > 0) { grp(0.9 * or, () => { a63poly(P, eq, rgba(C.a, 0.09)); G3.path3(P, eq, rgba(C.a, 0.8), 3, { back: 0.15 }); }); G3.path3(P, O.pts, C.b, 4.5, { back: 0.25, glow: 8, p: or }); }
  const tip = a63frame(P, [0, 0, 0], a63ECI, a63W.L, { core: 1, p: p, w: 8, size: 44, dot: t > c[0] - 0.2 ? 9 : 0.01 });
  // the far stars that the axes point at
  const far = (v, r) => P(G3.mul(v, r)), sx = far(a63ECI[0], 2.1), sy = far(a63ECI[1], 2.12), sz = far(a63ECI[2], 1.57), s1 = io(t, c[2] + 0.35, 0.5), s2 = io(t, st, 0.6);
  a63star(sx.x, sx.y, 24, s1); if (s2 > 0) { [[tip[1], sy, 1], [tip[2], sz, 2]].forEach(([a, b, i]) => { a63star(b.x, b.y, 20, s2); }); }
  if (or > 0) { const s = O.at(ph), f = G3.unit(G3.add(O.at(ph + 0.01), s, -1)), U = G3.unit(s); if (!P(s).hid) grp(lin(or, 0.4, 0.4), () => a63sat(P, { S: s, F: f, U: U, R: G3.cross(f, U) }, G.V, a63dir(82, 34), { scale: 0.3 })); }
  if (el[0] > 0) { const A = Array.from({ length: 31 }, (_, i) => G3.mul(a63dir(Om * el[0] * i / 30, 0), 1.52)); G3.path3(P, A, C.star, 9, { glow: 8 }); }
  if (el[1] > 0) { const N = G3.mul(a63dir(Om, 0), 1.52), e = a63dir(Om + 90, 0), n = [0, 1, 0], at = (b, r) => G3.add(G3.add(N, e, r * Math.cos(b * D2R)), n, r * Math.sin(b * D2R)), o = P(N), A = Array.from({ length: 25 }, (_, i) => P(at(inc * el[1] * i / 24, 0.62))); ctx.save(); ctx.fillStyle = rgba(C.star, 0.25); ctx.beginPath(); ctx.moveTo(o.x, o.y); A.forEach((q) => ctx.lineTo(q.x, q.y)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = C.star; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(2,5,14,.8)'; ctx.shadowBlur = 6 * K; ctx.beginPath(); A.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.stroke(); ctx.restore(); dot(o.x, o.y, 8, C.text); }
  return { P: P, tip: tip, sx: sx, el: el, i: P(G3.add(G3.add(G3.mul(a63dir(Om, 0), 1.52), a63dir(Om + 90, 0), 0.92 * Math.cos(inc / 2 * D2R)), [0, 1, 0], 0.92 * Math.sin(inc / 2 * D2R))), Om: P(G3.mul(a63dir(Om * 0.42, 0), 1.86)), sa: s1 };
}
function a63b1Top(t, st) {
  const o = st.P([0, 0, 0]), c0 = cue('b1', 1) - 0.15, x = X(1070); if (t < cue('b1', 2)) grp(1 - lin(t, cue('b1', 2) - 0.3, 0.3), () => { if (t > c0) pulse(o.x, o.y, t, C.text, 60); });
  rise(t, cue('b1', 2) - 0.1, () => a63say('north pole', st.tip[2].x + 34, st.tip[2].y + 6, 240, 34, C.a, 'left'));
}
function a63eqLbl(t, st) { rise(t, cue('b1', 3) + 0.15, () => a63say('vernal equinox', st.sx.x + 6, st.sx.y + 54, 250, 34, '#cfe6ff')); }
function a63two(x, y, icon, a, b, col) { icon(x + SX(-34), y); say(T(a), x, y - 14, 44, col, AL('left')); say(T(b), x, y + 34, 34, C.text, AL('left'), { w: 600 }); }
function a63b2Top(t, st) {
  const x = X(985), c = [cue('b2', 0) - 0.15, cue('b2', 1) - 0.15, cue('b2', 2) - 0.15], z = st.P([0, 1.16, 0]);
  rise(t, c[0], () => a63two(x, 214, (a, b) => a63pin(a, b + 24, 24, C.star), 'the axes', 'stand still', C.star));
  rise(t, c[2], () => a63two(x, 350, (a, b) => { circle(a, b, 17, rgba(C.a, 0.0), 1); arcArrow(a, b, 18, 18, 0.9, -4.4, C.a, 5); }, 'the Earth', 'turns', C.a));
  arcArrow(z.x, z.y, 62, 20, a63PI * 0.92, -a63PI * 0.78, C.a, 7, io(t, c[2] - 0.2, 0.8));
}
function a63b3Top(t, st) { if (st.el[1] > 0.5) grp(lin(st.el[1], 0.5, 0.4), () => text('i', st.i.x, st.i.y, C.starHot, 'italic 600 58px "STIX Two Text"')); if (st.el[0] > 0.5) grp(lin(st.el[0], 0.5, 0.4), () => text('Ω', st.Om.x, st.Om.y + 8, C.starHot, '600 54px "STIX Two Text"')); }
/* from above the north pole: on 20 March the Sun stands exactly along X; a degree a day later it is somewhere else, and X is not */
const a63book = (x, y, s, col) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineJoin = 'round'; [1, -1].forEach((k) => { ctx.beginPath(); ctx.moveTo(0, -11); ctx.quadraticCurveTo(k * 9, -18, k * 21, -14); ctx.lineTo(k * 21, 12); ctx.quadraticCurveTo(k * 9, 8, 0, 15); ctx.closePath(); ctx.stroke(); }); ctx.restore(); };
function a63sunWay(t) {
  skyBack(t, { key: 5 }); const c = [HE ? 728 : 420, 420], R = 92, Rs = 300, go = cue('b4', 1) + 0.15, d = Math.max(0, t - go), a = 13.5 * D2R * (d < 1 ? d * d / 2 : d - 0.5), X1 = 372;
  if (a > 0) { a63wedge(c, Rs, 0, a, C.d, 0.16); a63arc(c, Rs, 0, a, C.star, 4); for (let k = 0; k <= a / D2R; k++) { const p = a63pt(c, Rs + 6, k * D2R), q = a63pt(c, Rs + (k % 5 ? 17 : 27), k * D2R); line(p[0], p[1], q[0], q[1], k % 5 ? C.ink2 : C.star, 3); } }
  a63star(c[0] + X1 + 62, c[1], 26, 1); const s = a63pt(c, Rs, a); a63polar(c[0], c[1], R, (-40 + 16 * (t - S('b4'))) * D2R, a);
  if (a > 0.02) { const e = a63pt(c, Rs - 44, a); a63arrow(c[0], c[1], e[0], e[1], C.d, 7, 1, 1); } a63arrow(c[0], c[1], c[0] + X1, c[1], C.b, 9); a63arrow(c[0], c[1], c[0], c[1] - 190, C.c, 9); dot(c[0], c[1], 8, C.text); say('Y', c[0], c[1] - 214, 42, C.c); sunGlow(s[0], s[1], 25, 1);
  say('X', c[0] + X1 - 4, c[1] + 36, 42, C.b); return { c: c, s: s, a: a };
}
function a63sunWayTop(t, st) {
  const w = 404, x0 = RX(824, w), cx = x0 + w / 2, c = [S('b4') + 0.25, cue('b4', 1) - 0.1, cue('b4', 2) - 0.7], xi = (d) => (HE ? x0 + w - d : x0 + d), L = AL('left'); a63say('vernal equinox', st.c[0] + 372 + (HE ? 10 : 40), st.c[1] + 82, 260, 34, '#cfe6ff');
  rise(t, c[0], () => { glass(x0, 160, w, 134, { a: 0.84 }); a63book(xi(46), 198, 0.95, C.ink2); say(T('COURSE BOOK'), xi(82), 199, 28, C.ink2, L, { shadow: 0, w: 600 }); const z = fitText(T('fixed to the Sun'), w - 60, 42), m = measure(T('fixed to the Sun'), F.SN(z)); say(T('fixed to the Sun'), xi(28), 254, z, C.text, L, { shadow: 0 }); const p = lin(t, c[1] - 0.25, 0.3); strikeOut(HE ? xi(28) - m - 8 : xi(28) - 8, HE ? xi(28) + 8 : xi(28) + m + 8, 256, p, C.d); });
  rise(t, c[1], () => { const s = T('fixed to the stars'), z = fitText(s, w, 48); say(s, cx, 342, z, C.star); });
  rise(t, c[2], () => { say(T('1° a day'), cx + SX(10), 440, HE ? 60 : 72, C.star, 'center', { shadow: 24 }); });
}

/* ------------------------------------------------------------------ C · the frame that turns with the Earth */
const a63cT = () => S('T2') + 0.2, a63spinC = (t) => { const a = a63cT(), b = S('c2') - 0.1, r = 100 / (b - a); if (t < b) return -75 + r * (t - a); const u = t - b, k = 9; return 25 + k * u + (r - k) * 0.5 * (1 - Math.pow(1 - Math.min(1, u), 2)); };
const a63ta = (lam) => [5398.4 * Math.cos(lam * D2R), 5398.4 * Math.sin(lam * D2R), 3383.5];                         // Tel Aviv, km: 6,371 cos and sin of the latitude, turned by the angle of its meridian from X
function a63ecef(t) {
  const b = S('c2') - 0.1, sp = a63spinC(t), ride = t > b, rel = ride ? 27 + 25 * io(t, b, 1.9) : 0, az = ride ? sp + rel : 52, G = a63globe(t, az, sp), P = G.P, th = sp * D2R, on = io(t, cue('c1', 1) - 0.35, 0.8), dim2 = ride ? 1 - 0.45 * io(t, b + 0.6, 1) : 1;
  const g = P(G3.spinY(G3.ll(a63TA[0], a63TA[1], 1.005), th)), E3 = a63ECEF(th), ln = io(t, cue('c2', 1) - 0.35, 0.8), tr = Array.from({ length: 60 }, (_, i) => G3.spinY(G3.ll(a63TA[0], a63TA[1], 1.006), (-75 + (sp + 75) * i / 59) * D2R));
  if (!ride) G3.path3(P, tr, C.c, 5, { back: 0, glow: 6 }); else grp(1 - lin(t, b, 0.5), () => G3.path3(P, tr, C.c, 5, { back: 0, glow: 6 }));
  if (ln > 0) { G3.path3(P, Array.from({ length: 121 }, (_, i) => G3.mul(a63dir(sp + (-180 + 3 * i) * ln, 0), 1.004)), C.star, 4.5, { back: 0, glow: 5 }); G3.path3(P, Array.from({ length: 61 }, (_, i) => G3.spinY(G3.ll(90 - 180 * ln * i / 60, 0, 1.004), th)), C.star, 4.5, { back: 0, glow: 5 }); }
  grp(dim2, () => { const tp = a63frame(P, [0, 0, 0], a63ECI, a63W.L, { core: 1, w: on > 0 ? 5.5 : 8, size: 38, dash: on > 0, names: on > 0 ? false : undefined, p: [1, 1, 1 - on] }); if (on > 0) [0, 1].forEach((i) => { const a = tp[i], x = a.x + a.ux * 26, y = a.y + a.uy * 26, near = Math.min(...[0, 1].map((j) => { const e = P(G3.mul(E3[j], 1.62)), o = P([0, 0, 0]), l = Math.hypot(e.x - o.x, e.y - o.y) || 1; return Math.hypot(e.x + (e.x - o.x) / l * 26 - x, e.y + (e.y - o.y) / l * 26 - y); })); if (!a.hid) grp(lin(near, 34, 26), () => say('XY'[i], x, y, 38, a63XYZ[i])); }); const s = P(G3.mul(a63ECI[0], 2.1)), g = tp[0]; if (!s.hid) a63star(g.x + g.ux * 74, g.y + g.uy * 74, 20, 1); });
  const z = ride ? io(t, cue('c2', 0) - 0.05, 0.6) : 1, tip = a63frame(P, [0, 0, 0], E3, [1.62, 1.62, 1.34], { core: 1, p: [on, on, on], w: 10, size: 46 }); if (!g.hid) { ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 14 * K; dot(g.x, g.y, 9, C.c); ctx.restore(); circle(g.x, g.y, 9, C.text, 2.5); }
  if (t > cue('c2', 3) - 0.3) [[51.5, 0], [-1.3, 36.8], [28.6, 77.2], [6.5, 3.4], [55.8, 37.6]].forEach((q, i) => { const e = P(G3.spinY(G3.ll(q[0], q[1], 1.005), th)), u = io(t, cue('c2', 3) - 0.25 + i * 0.1, 0.4); if (!e.hid) grp(u, () => { dot(e.x, e.y, 6, C.c); circle(e.x, e.y, 6, C.text, 2); }); });
  return { P: P, sp: sp, g: g, tip: tip, gu: P(G3.mul(E3[0], 1.004)), on: on, ln: ln };
}
/* three numbers of the city in a card. fix: 0 they run, 1 they stand */
function a63card(x, y, w, v, code, fix) {
  const xi = (d) => (HE ? x + w - d : x + d), L = AL('left'); glass(x, y, w, 292, { a: 0.84, edge: fix ? hx(C.star, 'cc') : 'rgba(103,218,178,.7)', lw: fix ? 2.5 : 1.5 }); dot(xi(34), y + 40, 9, C.c); circle(xi(34), y + 40, 9, C.text, 2); say(T('Tel Aviv'), xi(56), y + 41, 34, C.c, L, { shadow: 0 }); say(code, xi(w - 24), y + 41, 30, C.ink2, AL('right'), { shadow: 0, w: 600 });
  v.forEach((n, i) => { const yy = y + 104 + i * 58; say(['X', 'Y', 'Z'][i], x + 44, yy, 42, a63XYZ[i], 'center', { shadow: 0 }); say(a63km(n), x + w - 76, yy, 48, C.text, 'right', { shadow: 0 }); say(HE ? 'ק״מ' : 'km', x + w - 42, yy + 3, 26, C.ink2, 'center', { shadow: 0, w: 600 }); });
}
const a63cardX = () => RX(900, 336);
function a63c1Top(t, st) {
  rise(t, cue('c1', 0) - 0.1, () => { const out = 1 - lin(t, cue('c1', 1) - 0.4, 0.3); grp(out, () => { a63card(a63cardX(), 176, 336, a63ta(st.sp + a63TA[1]), 'ECI', 0); a63say('keeps changing', a63cardX() + 168, 512, 330, 38, C.d); }); });
  if (!st.g.hid && t < cue('c1', 1) - 0.1) grp(lin(t, cue('c1', 0) - 0.1, 0.3) * (1 - lin(t, cue('c1', 1) - 0.4, 0.3)), () => say(T('Tel Aviv'), st.g.x + 18, st.g.y - 30, 36, C.text, 'left', { shadow: 30 }));
}
function a63c2Top(t, st) {
  a63eye(a63cardX() + 168, 96, 'ECEF'); const c = [cue('c2', 1) - 0.1, cue('c2', 2) - 0.35, cue('c2', 3) - 0.35], n = st.P(G3.spinY(G3.ll(63, 0, 1.0), st.sp * D2R));
  rise(t, c[0] + 0.3, () => say('0°', n.x - 30, n.y - 26, 40, C.star)); rise(t, c[1], () => { pulse(st.gu.x, st.gu.y, t, C.star, 40); const s = T('Gulf of Guinea'), x = st.gu.x - 40, y = 566; line(st.gu.x, st.gu.y + 10, x + 20, y - 26, C.star, 3); say(s, x, y, 40, C.star, 'center', { shadow: 24 }); });
  rise(t, c[2], () => { a63card(a63cardX(), 176, 336, a63ta(a63TA[1]), 'ECEF', 1); a63say('always the same', a63cardX() + 168, 512, 336, 38, C.star); });
}
/* six hours, from above the north pole, seen from both frames at once */
const a63S = { R: 82, Rg: 172, y: 62, h: 528, w: 590, cy: 332, St: Array.from({ length: 15 }, (_, i) => [i * 24 + 11 * Math.sin(i * 7.3) + 12, 205 + 95 * Math.abs(Math.sin(i * 3.7)), 4.5 + 3 * Math.abs(Math.sin(i * 5.1))]) };
function a63hours(t) {                              // the clock: six hours in c3, back to the start, six hours again with the satellite
  const a = cue('c3', 0) - 0.05, b = cue('c4', 0) - 0.75, r = cue('c4', 0) - 0.1, e = cue('c4', 1) + 1.1; if (t < b) return 6 * a63ease(lin(t, a, Math.min(cue('c3', 1) + 0.5, b - 0.4) - a)); if (t < r) return 6 * (1 - io(t, b, 0.6)); return 6 * lin(t, r, e - r);
}
function a63six(t) {
  skyBack(t, { key: 6 }); const q = a63S, h = a63hours(t), th = h * 15.041 * D2R, l0 = a63TA[1] * D2R, sat = io(t, cue('c4', 0) - 0.35, 0.5), fr = io(t, cue('c4', 1) - 0.2, 0.4), two = t > cue('c4', 0) - 0.5, res = [];
  [0, 1].forEach((k) => {
    const x0 = RX(k ? 650 : 40, q.w), c = [x0 + q.w / 2, q.cy], off = k ? -th : 0, g = off + th, tc = g + l0, r1 = q.R * Math.cos(a63TA[0] * D2R); res.push({ x0: x0, c: c, tc: tc });
    clipCard(x0, q.y, q.w, q.h, () => {
      q.St.forEach(([a, r, z]) => { const p = a63pt(c, r, a * D2R + off); a63star(p[0], p[1], z, 0.8 * (1 - lin(p[1], 470, 20)) * lin(p[1], 132, 20)); }); if (k && th > 0.03) a63arc(c, 236, 0, off, 'rgba(190,225,255,.65)', 4, [3, 9]); const v = a63pt(c, 236, off); a63star(v[0], v[1], 17, 1);
      circle(c[0], c[1], q.Rg, 'rgba(244,199,103,' + (0.18 + 0.2 * sat) + ')', 2.5, [5, 8]); if (k) { const e = a63pt(c, 212, off); line(c[0], c[1], e[0], e[1], rgba(C.b, 0.7), 4, [10, 8]); }
      a63polar(c[0], c[1], q.R, g, 78 * D2R + off); if (!k && th > 0.02) { a63wedge(c, q.R * 1.36, l0, tc, C.star, 0.25 * (1 - sat)); a63arc(c, r1, l0, tc, C.c, 6); if (sat > 0 && two) a63arc(c, q.Rg, l0, tc, C.star, 7); }
      a63arrow(c[0], c[1], c[0] + 140, c[1], C.b, 7); a63arrow(c[0], c[1], c[0], c[1] - 140, C.c, 7); say('X', c[0] + 126, c[1] + 30, 36, C.b); say('Y', c[0] + 28, c[1] - 124, 36, C.c);
      const p = a63pt(c, r1, tc), mv = !k ? lin(t, cue('c3', 2) - 0.2, 0.3) * (1 - lin(t, cue('c4', 0) - 0.8, 0.3)) : 0; if (mv > 0) grp(mv, () => { const e = a63pt(p, 62, tc + a63PI / 2), z = a63pt(c, r1, l0 + (tc - l0) * (((t - cue('c3', 2)) * 0.55 + 10) % 1)); glowArrow(p[0], p[1], e[0], e[1], C.c, 7); dot(z[0], z[1], 6, C.text); }); ctx.save(); ctx.shadowColor = C.c; ctx.shadowBlur = 12 * K; dot(p[0], p[1], 8.5, C.c); ctx.restore(); circle(p[0], p[1], 8.5, C.text, 2.5);
      if (sat > 0) grp(sat, () => { const s = a63pt(c, q.Rg, tc); a63satImg('side', a63side, s[0], s[1], 0.25, a63PI / 2 - tc); if (k && fr > 0) grp(fr, () => { a63pin(s[0] + 6, s[1] - 26, 22, C.star); }); }); if (k && fr > 0) grp(fr, () => a63pin(p[0] + 3, p[1] - 5, 19, C.star));
    }, { a: 0.62, edge: k && fr > 0.5 ? hx(C.star, 'cc') : undefined, lw: k && fr > 0.5 ? 3 : 1.5 });
  });
  return { r: res, h: h, th: th };
}
function a63sixTop(t, st) {
  const [A, B] = st.r, L = AL('left'), q = a63S, nm = (p, n, code, in0) => { const xi = (d) => (HE ? p.x0 + q.w - d - in0 : p.x0 + d + in0); a63eyeIcon(xi(42), 98, 19, C.star); const w = n ? say(T(n), xi(74), 99, 36, C.text, L) : 0; say(code, xi(74 + (w ? w + 14 : 0)), 99, n ? 32 : 36, n ? C.ink2 : C.text, L); }; nm(A, 'Inertial', 'ECI', 0); nm(B, null, 'ECEF', 56);
  clockFace(640, 112, 54, 12 * 3600 + st.h * 3600, { second: false }); rise(t, cue('c3', 0) - 0.2, () => { rrect(640 - 54, 174, 108, 46, 14); ctx.fillStyle = 'rgba(8,14,34,.92)'; ctx.fill(); say(HE ? Math.round(st.h) + ' שע׳' : Math.round(st.h) + ' h', 640, 198, 32, C.star, 'center', { shadow: 0 }); });
  const n = cue('c3', 1) - 0.15, g = cue('c4', 0) - 0.15; if (t > n) grp(lin(t, n, 0.3) * (1 - lin(t, cue('c4', 0) - 0.7, 0.3)), () => { const p = a63pt(A.c, 146, (a63TA[1] + 14) * D2R); say('90°', p[0] + 14, p[1], 50, C.star, 'center', { shadow: 24 }); });
  const two = io(t, g, 0.4); rise(t, cue('c3', 2) - 0.1, () => { const y = mixN(544, 520, two), z = mixN(44, 34, two); a63pair(A.c[0], y, 'Tel Aviv', '0.39 km/s', C.c, z); }); rise(t, g + 0.1, () => a63pair(A.c[0], 564, 'geostationary', '3.07 km/s', C.star, 34));
  rise(t, g, () => a63note('not to scale', B.c[0] + 196, 562)); rise(t, cue('c4', 2) - 0.35, () => say(T('frozen'), B.c[0] - 172, 540, 56, C.star));
}
function a63pair(x, y, a, b, col, z) { const w1 = measure(T(a), F.SN(z * 0.86)), w2 = measure(T(b), F.SN(z)), g = 18, w = w1 + w2 + g; say(T(a), x + SX(-w / 2), y, z * 0.86, C.text, AL('left'), { shadow: 0 }); say(T(b), x + SX(w / 2), y, z, col, AL('right'), { shadow: 0 }); }
/* one geostationary satellite, one shot: first the camera is tied to the stars, then to the Earth */
function a63geo(t) {
  const r = 13, s0 = S('c5') - 0.3, tc = cue('c5', 1) - 0.55, sp = r * (t - s0), d = Math.max(0, t - tc), rideA = r * (d < 0.6 ? d * d / 1.2 : d - 0.3), L0 = 34.78, az0 = L0 + r * (tc - s0) - SX(30);
  const V = Object.assign(a63view(640 + SX(90), 296, 56, az0 + rideA, 14, 18), { stars: 1.0 }), sun = a63dir(az0 + 62, 30), P = G3.earth(Object.assign({ sun: sun, spin: sp * D2R, bloom: 0.2 }, V)), rg = 42164 / 6371, at = (a) => G3.mul(a63dir(a, 0), rg), ring = Array.from({ length: 181 }, (_, i) => at(i * 2)), a1 = sp + L0, s = at(a1), U = G3.unit(s), f = a63dir(a1 + 90, 0), q = P(s), g = P(U);
  G3.path3(P, ring, rgba(C.star, 0.55), 3, { back: 0.25, dash: [7, 9] }); if (t < tc + 1) grp(1 - io(t, tc, 0.9), () => G3.path3(P, Array.from({ length: 50 }, (_, i) => at(a1 - Math.min(75, 20 + sp) * (1 - i / 49))), C.star, 7, { back: 0.25, glow: 8 }));
  line(g.x, g.y, q.x, q.y, rgba(C.text, 0.8), 3, [4, 10]); dot(g.x, g.y, 7, C.c); a63sat(P, { S: s, F: f, U: U, R: G3.cross(f, U) }, V, sun, { scale: 0.68 }); const v = P(G3.add(s, f, 2.1)); if (t < tc + 0.6) grp(1 - io(t, tc, 0.5), () => glowArrow(q.x + (v.x - q.x) * 0.62, q.y + (v.y - q.y) * 0.62, v.x + (v.x - q.x) * 0.25, v.y + (v.y - q.y) * 0.25, C.star, 8)); return { q: q, v: v, tc: tc };
}
function a63geoTop(t, st) {
  const e = t < st.tc + 0.05; grp(e ? 1 - lin(t, st.tc - 0.2, 0.25) : lin(t, st.tc + 0.05, 0.3), () => a63eye(640, 60, e ? (HE ? 'אינרציאלית' : 'ECI') : 'ECEF'));
  if (e) { grp(1 - lin(t, st.tc - 0.2, 0.25), () => { rise(t, S('c5') + 0.35, () => say(T('geostationary'), X(330), 474, 42, C.text)); const k = cue('c5', 0) - 0.5; rise(t, k, () => { const w = say(T('stands still'), X(330), 546, 68, C.d); strikeOut(X(330) - w / 2 - 14, X(330) + w / 2 + 14, 550, lin(t, cue('c5', 0) - 0.05, 0.3), C.d); }); }); }
  else rise(t, cue('c5', 1) - 0.35, () => { const z = fitText(T('stands still in ECEF'), 500, 68), w = say(T('stands still in ECEF'), X(358), 546, z, C.star); a63pin(X(358) + SX(-w / 2 - 40), 566, 28, C.star); });
}
/* the angle between the two X axes */
function a63theta(t) {
  skyBack(t, { key: 9 }); const c = [386, 332], R = 168, th = (36 + 4.2 * (t - S('c6'))) * D2R, p = io(t, cue('c6', 0) - 0.35, 0.8), iX = io(t, S('c6') + 0.05, 0.7), eX = io(t, S('c6') + 0.05, 0.7), len = 356; a63polar(c[0], c[1], R, th, 105 * D2R);
  if (p > 0) { a63wedge(c, R * 0.98, 0, th * p, C.star, 0.28); arcArrow(c[0], c[1], R * 1.24, R * 1.24, 0, -th * p, C.star, 9); } const a = a63pt(c, len * 0.86, th); a63arrow(c[0], c[1], c[0] + len, c[1], C.b, 9, iX, 1); a63star(c[0] + len + 52, c[1], 24, iX); a63arrow(c[0], c[1], a[0], a[1], C.b, 11, eX); dot(c[0], c[1], 9, C.text); return { c: c, th: th, a: a, len: len };
}
function a63thetaTop(t, st) {
  const { c, th, a, len } = st, x = 1015, k = [1, 2, 3].map((i) => cue('c6', i) - 0.15); say('X', c[0] + len - 6, c[1] - 36, 44, C.b); say('ECI', c[0] + len + 40, c[1] - 36, 32, C.ink2, 'left'); const e = a63pt(a, 32, th); say('X', e[0], e[1], 44, C.b); say('ECEF', e[0] + 34, e[1], 32, C.ink2, 'left');
  rise(t, k[0], () => a63say('vernal equinox', c[0] + len + 6, c[1] + 50, 280, 38, '#cfe6ff')); rise(t, k[1], () => say(T('Greenwich'), e[0] + 10, e[1] - 54, 38, C.a, 'center'));
  rise(t, k[2] - 0.35, () => { head(T('sidereal time'), x, 486, fit(T('sidereal time'), 420, 104), C.star); const p = a63pt(c, st.th > 0 ? 134 : 0, th / 2); text('θ', p[0], p[1], C.starHot, 'italic 600 60px "STIX Two Text"'); });
}

/* ------------------------------------------------------------------ D · the orbital frame */
Object.assign(DICT, { 'perpendicular': 'מאונך', 'to the orbit plane': 'למישור המסלול', 'X along the velocity': 'X לאורך המהירות', 'X off the velocity': 'X לא לאורך המהירות' });
const a63I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
/* light from a hole: a soft four-sided beam between two squares of a satellite projector. at: start, L: length along +Z, w0, w1: half widths */
function a63beam(B, z0, L, w0, w1, al, col) {
  if (al <= 0) return; const s = [[-1, -1], [1, -1], [1, 1], [-1, 1]], a = s.map((k) => B([k[0] * w0, k[1] * w0, z0])), e = s.map((k) => B([k[0] * w1, k[1] * w1, z0 + L])), m = B([0, 0, z0]), n = B([0, 0, z0 + L]);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(m.x, m.y, n.x, n.y); g.addColorStop(0, rgba(col || C.star, 0.36 * al)); g.addColorStop(1, rgba(col || C.star, 0.02)); ctx.fillStyle = g; [[0, 1], [1, 2], [2, 3], [3, 0]].forEach(([i, j]) => { ctx.beginPath(); ctx.moveTo(a[i].x, a[i].y); ctx.lineTo(e[i].x, e[i].y); ctx.lineTo(e[j].x, e[j].y); ctx.lineTo(a[j].x, a[j].y); ctx.closePath(); ctx.fill(); }); ctx.restore();
}
/* beside the satellite, from its right: it flies to the right of the picture */
function a63lv(t) {
  const w = chase({ lat: 20, lon: 6, hdg: 42, r: 1.2, u: 0.0075 * (t - S('d1')), cam: [3.2, 3.0, 5.6], fov: 40, sun: [0.5, 0.62, 0.45], dx: SX(40), dy: -92, sat: { scale: 0.6 } }), O = w.B.orb; shade(0.45, 'top');
  const c = [cue('d1', 0) - 0.25, cue('d1', 1) - 0.2], k = [cue('d2', 1) - 0.25, cue('d2', 2) - 0.25, cue('d2', 3) - 0.35], pl = io(t, k[2] - 0.35, 0.8), L = [2.35, 2.35, 2.05];
  if (pl > 0) { for (let i = 0; i < 9; i++) { const z0 = i * 0.36, z1 = z0 + 0.36, q = [[-6, 0, z0], [3.4, 0, z0], [3.4, 0, z1], [-6, 0, z1]].map((v) => O(v)); ctx.fillStyle = rgba(C.b, 0.26 * pl * (1 - i / 9)); ctx.beginPath(); q.forEach((v, j) => (j ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y))); ctx.closePath(); ctx.fill(); } }
  { const a = O([-7, 0, 0]), b = O([3.6, 0, 0]), p = Math.max(pl, 0.55 * lin(t, S('d1') + 0.3, 0.5)); grp(p, () => line(a.x, a.y, b.x, b.y, C.b, 4, [14, 11])); }
  G3.sat({ cam: [3.2, 3.0, 5.6], fov: 40, sun: [0.5, 0.62, 0.45], dx: SX(40), dy: -92, scale: 0.6 });
  const col = [mix(C.star, C.b, io(t, k[1], 0.4)), C.c, mix(C.star, C.a, io(t, k[0], 0.4))], p = [io(t, c[1], 0.7), io(t, k[2], 0.8), io(t, c[0], 0.7)], o = O([0, 0, 0]), tip = [];
  [2, 0, 1].forEach((i) => { const e = O(G3.mul(a63I3[i], L[i])), l = Math.hypot(e.x - o.x, e.y - o.y); tip[i] = { x: e.x, y: e.y, ux: (e.x - o.x) / l, uy: (e.y - o.y) / l }; if (p[i] > 0) a63arrow(o.x, o.y, o.x + (e.x - o.x) * p[i], o.y + (e.y - o.y) * p[i], col[i], 10); }); if (Math.max(...p) > 0) dot(o.x, o.y, 10, C.text);
  if (p[1] > 0.9) { const q = [O([0.42, 0, 0]), O([0.42, 0.42, 0]), O([0, 0.42, 0])]; ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 3; ctx.beginPath(); q.forEach((v, i) => (i ? ctx.lineTo(v.x, v.y) : ctx.moveTo(v.x, v.y))); ctx.stroke(); ctx.restore(); }
  return { o: o, tip: tip, k: k, c: c };
}
function a63lvTop(t, st) {
  const [x, y, z] = st.tip, k = st.k, c = st.c, L = (i) => { const e = st.tip[i]; return [e.x + e.ux * 28, e.y + e.uy * 28]; };
  rise(t, c[0] + 0.1, () => grp(1 - lin(t, k[0] - 0.05, 0.25), () => say(T('down'), z.x + 26, z.y - 6, 46, C.star, 'left')), 10); rise(t, c[1] + 0.1, () => grp(1 - lin(t, k[1] - 0.05, 0.25), () => say(T('forward'), x.x + 4, x.y - 40, 46, C.star, 'left')), 10);
  const u = cue('d2', 0) - 0.15; if (t > u) grp(lin(t, u, 0.3) * (1 - lin(t, k[0] + 0.3, 0.3)), () => { pulse(st.o.x, st.o.y, t, C.text, 62); say(T('origin'), st.o.x + 128, st.o.y - 34, 42, C.text, 'left'); });
  rise(t, k[0] + 0.1, () => { const p = L(2); say('Z', p[0], p[1] + 2, 48, C.a); say(T('nadir'), p[0] + 28, p[1] + 2, 40, C.text, 'left'); }, 0); rise(t, k[1] + 0.1, () => { const p = [x.x + 14, x.y - 40]; say('X', p[0], p[1], 48, C.b); say(T('forward'), p[0] + 28, p[1] + 2, 40, C.text, 'left'); }, 0);
  rise(t, k[2] + 0.3, () => { const p = L(1); say('Y', p[0], p[1], 48, C.c); say(T('perpendicular'), p[0] - 34, p[1] - 4, 36, C.text, 'right'); say(T('to the orbit plane'), p[0] - 34, p[1] + 38, 36, C.b, 'right'); }, 0);
}
/* one whole lap, from the side of the orbit from which it runs counter-clockwise */
function a63lapA(t) { const s = S('d3') + 0.35, a = cue('d3', 0) + 0.1, b = cue('d3', 1) + 0.15, z = t - b - 0.3; return 90 * a63ease(lin(t, s, a - s)) + 270 * a63ease(lin(t, a + 0.62, b - a - 0.62)) + (z > 0 ? 7 * (z < 1 ? z * z / 2 : z - 0.5) : 0); }
function a63lap(t) {
  skyBack(t, { key: 5 }); const A = a63lapA(t), a = A * D2R, V = a63view(X(850), 338, 106, 30, 6), sd = a63scr(30, 6), sun = a63dir(75, 42), P = G3.earth(Object.assign({ sun: sun, spin: (10 + A * 0.0657) * D2R, bloom: 0.2 }, V)), O = G3.ring(sd(1, 0, 0), sd(0, 0.985, -0.17), 1.9), T3 = (u) => { const s = O.at(u), f = G3.unit(G3.add(O.at(u + 0.01), s, -1)), U = G3.unit(s); return { S: s, F: f, U: U, R: G3.cross(f, U) }; };
  G3.path3(P, O.pts, rgba(C.b, 0.55), 3, { back: 0.25 }); if (a > 0.02) G3.path3(P, Array.from({ length: 90 }, (_, i) => O.at(Math.min(a, 2 * a63PI) * i / 89)), C.star, 6, { back: 0.25, glow: 6 });
  [0, 90, 180, 270].forEach((d) => { const g = lin(A, d + 14, 16) * (d ? 1 : 1 - lin(A, 335, 20)); if (g > 0) grp(0.5 * g, () => a63frame(P, T3(d * D2R).S, a63ORB(T3(d * D2R)), [0.85, 0, 0.62], { p: [1, 0, 1], w: 5, dash: 1, names: false, dot: 6 })); });
  const T0 = T3(a); a63sat(P, T0, V, sun, { scale: 0.48 }); a63frame(P, T0.S, a63ORB(T0), [1.05, 0, 0.72], { p: [1, 0, 1], w: 8, size: 40, off: 24, names: ['X', '', 'Z'] }); return { A: A };
}
function a63lapTop(t, st) {
  const c = [X(262), 298], r = 96, A = Math.min(360, st.A), a = st.A * D2R, k = [cue('d3', 0) - 0.15, cue('d3', 1) - 0.15, cue('d3', 2) - 0.25], ax = (ang, col, w, l, dash) => { const p = a63pt(c, l, ang); a63arrow(c[0], c[1], p[0], p[1], col, w, 1, dash); };
  rise(t, S('d3') + 0.15, () => { circle(c[0], c[1], r, 'rgba(150,185,240,.35)', 2.5); if (A > 1) { a63wedge(c, r, a63PI / 2, a63PI / 2 + Math.min(A, 359.9) * D2R, C.star, 0.24); a63arc(c, r, a63PI / 2, a63PI / 2 + Math.min(A, 359.9) * D2R, C.star, 6); } grp(0.55, () => { ax(a63PI / 2, C.b, 5, r, 1); ax(a63PI, C.a, 5, r, 1); });
    ax(a63PI / 2 + a, C.b, 9, r + 14); ax(a63PI + a, C.a, 9, r + 14); const X1 = a63pt(c, r + 40, a63PI / 2 + a), Z1 = a63pt(c, r + 40, a63PI + a); say('X', X1[0], X1[1], 38, C.b); say('Z', Z1[0], Z1[1], 38, C.a); dot(c[0], c[1], 13, C.c); line(c[0] - 6, c[1] - 6, c[0] + 6, c[1] + 6, '#0a1228', 3.5); line(c[0] - 6, c[1] + 6, c[0] + 6, c[1] - 6, '#0a1228', 3.5); });
  const row = (t0, t1, f) => { if (t > t0 && t < t1) rise(t, t0, () => grp(1 - lin(t, t1 - 0.2, 0.2), f), 14, 0.4); }, sm = (s) => () => say(T(s), c[0], 566, 38, C.text);
  row(S('d3') + 0.3, k[2], () => say(Math.round(A) + '°', c[0], 508, 76, C.star)); row(k[0], cue('d3', 0) + 1.0, sm('a quarter lap')); row(k[1], k[2], sm('a whole lap')); row(k[2] + 0.02, 1e9, () => { say(T('3.8°'), c[0], 508, 76, C.star); sm('a minute')(); }); a63note('not to scale', X(1130), 578);
}
/* one shot, two views: first the camera flies with the orbital frame, then it is tied to the stars and the satellite makes its one turn a lap */
function a63steadyA(t) { const s = S('d4') - 0.1, c = cue('d4', 1) - 0.4, e = Math.min(c + 3.7, S('d5') - 0.35), v = 9; return { a: v * Math.min(t - s, c - s), b: 360 * lin(t, c, e - c) * (0.35 + 0.65 * a63ease(lin(t, c, e - c))) / 1, c: c }; }
function a63steady(t) {
  const { a, b, c } = a63steadyA(t), T9 = track6(14, 20, 20, 1 + 500 / 6371, 0), R0 = T9.R, sun = G3.unit(G3.add(G3.mul(R0, -0.95), T9.m([-0.06, 0.22, 0]))), T0 = trackV(T9.U, T9.F, 1 + 500 / 6371, (a + b) * D2R), p = b * D2R, rot = (v) => [v[0] * Math.cos(p) - v[1] * Math.sin(p), v[0] * Math.sin(p) + v[1] * Math.cos(p), v[2]];
  const cam = rot([0.9, 0.55, 8]), up = rot([0, 1, 0]), dx = SX(110), dy = -70, sl = [G3.dot(sun, T0.F), G3.dot(sun, T0.U), G3.dot(sun, T0.R)]; G3.earth({ cam: T0.S, look: G3.add(T0.S, T0.m(G3.mul(cam, -1))), up: T0.m(up), fov: 60, sun: sun, dx: dx, dy: dy, stars: 0.9, amb: 0.04 });
  const o0 = { cam: cam, up: up, fov: 34, sun: sl, nadir: [0, -1, 0], dx: dx, dy: dy, scale: 0.62, shine: 1.6 }, B0 = G3.sat(Object.assign({ draw: false }, o0)); a63beam(B0, 1.5, 2.2, 0.3, 0.75, 1); const B = G3.sat(o0), o = B([0, 0, 0]);
  if (b > 0) { const r = 176, q = [o.x, o.y]; a63arc(q, r, -a63PI / 2, -a63PI / 2 - Math.min(b, 359.9) * D2R, C.star, 6); const g = lin(b, 8, 14); grp(0.6 * g, () => { a63arrow(q[0], q[1], q[0], q[1] + 158, C.a, 5, 1, 1); a63arrow(q[0], q[1], q[0] + 158, q[1], C.b, 5, 1, 1); }); }
  a63frame(B, [0, 0, 0], a63I3, [2.0, 0, 2.0], { p: [1, 0, 1], names: ['X', '', ''], w: 9, size: 42 });
  { const e = B([0, 0, 2]), l = Math.hypot(e.x - o.x, e.y - o.y), ux = (e.x - o.x) / l, uy = (e.y - o.y) / l; say('Z', e.x - uy * 62 - ux * 36, e.y + ux * 62 - uy * 36, 42, C.a); }   // beside the arrow head: inside the yellow ring, off the beam and the horizon
  return { b: b, c: c, o: o };
}
function a63steadyTop(t, st) {
  shade(0.4, 'top'); const e = t < st.c + 0.05, f = e ? 1 - lin(t, st.c - 0.2, 0.25) : lin(t, st.c + 0.05, 0.3); grp(f, () => a63eye(X(1090), 60, e ? 'LVLH' : HE ? 'אינרציאלית' : 'ECI'));
  if (e) grp(f, () => rise(t, cue('d4', 0) - 0.6, () => a63say('looks steady', X(236), 330, 380, 56, C.text)));
  else rise(t, cue('d4', 2) - 0.3, () => { const x0 = RX(60, 344); glass(x0, 236, 344, 194, { a: 0.72, edge: hx(C.star, 'aa') }); say(T('one turn'), x0 + 172, 286, 42, C.text, 'center', { shadow: 0 }); say(T('94.5 min'), x0 + 172, 366, fitText(T('94.5 min'), 300, 72), C.star, 'center', { shadow: 0 }); });
}
/* X lies along the velocity only on a circle */
function a63ell(t) {
  skyBack(t, { key: 4 }); const c = [X(850) + (HE ? 10 : 70), 368], g = cue('d5', 1) - 0.75, m = io(t, g, 1.0), e = 0.42 * m, a = mixN(206, 236, m), s = S('d5') - 0.2, nu = (28 + 13 * Math.min(t, g) - 13 * s + 7 * Math.max(0, t - g)) * D2R, rr = (v) => a * (1 - e * e) / (1 + e * Math.cos(v)), pts = Array.from({ length: 181 }, (_, i) => a63pt(c, rr(i * a63PI / 90), i * a63PI / 90));
  ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 4; ctx.shadowColor = C.b; ctx.shadowBlur = 8 * K; ctx.globalAlpha *= 0.8; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.stroke(); ctx.restore();
  a63polar(c[0], c[1], 64, (20 + 3 * (t - s)) * D2R, 40 * D2R); const q = a63pt(c, rr(nu), nu), fp = Math.atan2(e * Math.sin(nu), 1 + e * Math.cos(nu)), x = nu + a63PI / 2, v = x - fp, n = [c[0], c[1]]; line(q[0], q[1], n[0], n[1], rgba(C.a, 0.6), 3, [6, 9]); dot(n[0], n[1], 6, C.text);
  const V1 = a63pt(q, 176, v), X1 = a63pt(q, 128, x), Z1 = a63pt(q, 104, nu + a63PI), vp = io(t, s + 0.5, 0.7); if (fp > 0.02) a63wedge(q, 158, v, x, C.d, 0.4); a63arrow(q[0], q[1], V1[0], V1[1], C.star, 6, vp); a63satImg('side', a63side, q[0], q[1], 0.27, a63PI / 2 - nu); a63arrow(q[0], q[1], X1[0], X1[1], C.b, 10); a63arrow(q[0], q[1], Z1[0], Z1[1], C.a, 10);
  const b = 30, k1 = a63pt(q, b, x), k2 = a63pt(k1, b, nu + a63PI), k3 = a63pt(q, b, nu + a63PI); ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(...k1); ctx.lineTo(...k2); ctx.lineTo(...k3); ctx.stroke(); ctx.restore(); dot(q[0], q[1], 8, C.text);
  return { q: q, V1: V1, X1: X1, Z1: Z1, x: x, v: v, nu: nu, g: g, vp: vp, c: c };
}
function a63ellTop(t, st) {
  const { X1, V1, Z1, x, v, nu, g } = st, p = a63pt(a63pt(st.q, 104, x), 60, x + a63PI / 2), z = a63pt(Z1, 28, nu + a63PI / 2), w = a63pt(V1, 30, v); say('X', p[0], p[1], 42, C.b); say('Z', z[0], z[1], 42, C.a); grp(st.vp, () => say(T('velocity'), w[0] + (Math.cos(v) < -0.3 ? 92 : 10), w[1] - 26, 36, C.star, Math.cos(v) < -0.3 ? 'right' : 'center'));
  const cx = X(262), a = t < g + 0.3; grp(a ? 1 - lin(t, g, 0.25) : lin(t, g + 0.35, 0.3), () => rise(t, a ? cue('d5', 0) - 0.3 : g + 0.35, () => { a63say(a ? 'circular orbit' : 'elliptical orbit', cx, 316, 420, 52, C.text); a63say(a ? 'X along the velocity' : 'X off the velocity', cx, 384, 420, 40, a ? C.star : C.d); }, 14)); rise(t, g + 0.8, () => a63note('exaggerated', X(262), 446));
}

/* ------------------------------------------------------------------ E · the body frame; what each frame holds still */
Object.assign(DICT, { 'they coincide': 'הן מתלכדות' });
/* the attitude while the satellite is shown alone: it wobbles, and its axes with it */
function a63wob(t) { const g = io(t, cue('e1', 1) - 0.5, 0.9) - 0.75 * io(t, S('e2') - 0.1, 0.9) + 0.75 * io(t, S('e3') - 0.1, 0.9) - io(t, S('e4') - 1.0, 0.9) * 0.6, u = t - cue('e1', 1) + 0.5; return G3.att(15 * g * Math.sin(1.7 * u), 13 * g * Math.sin(1.25 * u + 0.4), 20 * g * Math.sin(1.0 * u)); }
function a63body(t) {
  skyBack(t, { key: 7 }); const m = io(t, S('e3') - 0.15, 0.9), q = a63wob(t), o0 = { cam: [5.0, 2.3, 6.0], fov: 34, sun: [0.9, 0.5, 0.35], q: q, scale: 0.76, dx: mixN(SX(30), -110, m), dy: -76, shine: 0.35 }, k = [cue('e2', 0) - 0.2, cue('e2', 1) - 0.2, cue('e2', 3) - 0.2], e2 = t > k[0] && t < S('e3') - 0.1;
  const B0 = G3.sat(Object.assign({ draw: false }, o0)), bm = io(t, k[1], 0.6) * (1 - io(t, S('e3') - 0.2, 0.5)); a63beam(B0, 1.5, 2.6, 0.3, 0.95, bm); const B = G3.sat(o0), on = cue('e1', 0) - 0.25, now = !e2 ? -1 : t < k[1] ? 0 : t < k[2] ? 2 : 1;
  const sr = io(t, k[0], 0.5) * (1 - io(t, k[1] - 0.1, 0.4)); if (sr > 0) grp(sr, () => { [[0.95, -0.3], [1.8, 0.05], [2.65, -0.3]].forEach(([y, z]) => { const a = B([3.4, y + 0.2, z - 1.2]), b = B([0.1, y, z]); glowArrow(a.x, a.y, b.x, b.y, '#ffd98a', 5, 1); }); });
  const yl = io(t, k[2], 0.6) * (1 - io(t, S('e3') - 0.2, 0.4)); if (yl > 0) { const a = B([0.02, -3.12, 0]), b = B([0.02, 3.12, 0]); grp(0.8 * yl, () => glowLine(a.x, a.y, b.x, b.y, C.c, 14)); }
  const L = [mixN(2.4, 1.75, m), 3.75, 2.55], p = [0, 1, 2].map((i) => io(t, on + i * 0.1, 0.55)), tip = []; [1, 2, 0].forEach((i) => { const a = now < 0 || now === i ? 1 : 0.5, pp = [0, 0, 0]; pp[i] = p[i]; const T1 = grpv(a, () => a63frame(B, [0, 0, 0], a63I3, L, { p: pp, w: now === i ? 13 : 9, size: now === i ? 56 : 44, off: 30, dot: 0.01, names: i ? undefined : ['', '', ''] })); tip[i] = T1[i]; }); const o = B([0, 0, 0]), X1 = tip[0]; grp(clamp(p[0] * 3 - 2) * (now < 0 || now === 0 ? 1 : 0.5), () => say('X', mixN(X1.x + X1.ux * 30, X1.x + 4, m), mixN(X1.y + X1.uy * 30, X1.y - 38, m), now === 0 ? 56 : 44, C.b)); if (p[0] > 0) dot(o.x, o.y, 10, C.text);
  if (t > on && t < on + 1.4) { const u = lin(t, on, 1.0); ctx.save(); ctx.globalAlpha *= 1 - u; circle(o.x, o.y, 20 + 190 * u, C.text, 5 * (1 - u) + 1); ctx.restore(); }
  return { B: B, tip: tip, k: k, on: on };
}
function grpv(a, fn) { let r; grp(a, () => { r = fn(); }); return r; }
function a63lines(s, x, y, w, z, col, al, dy) { const L = fitLines(T(s), F.SN(z), w); L.forEach((l, i) => say(l, x, y + (i - (L.length - 1) / 2) * (dy || z * 1.18), z, col, al)); }
function a63bodyTop(t, st) {
  shade(0.35, 'top'); const [x, y, z] = st.tip, k = st.k, out = 1 - lin(t, S('e3') - 0.25, 0.3); if (out > 0) grp(out, () => {
    rise(t, k[0] + 0.15, () => a63lines("the panels' sensitive side", x.x + 62, x.y - 6, 250, 36, C.text, 'left'), 0); rise(t, k[1] + 0.9, () => say(T('the camera'), z.x + 44, z.y + 18, 40, C.text, 'left'), 0); rise(t, k[2] + 0.15, () => a63lines('along the panels', y.x - 52, y.y + 4, 210, 36, C.text, 'right'), 0); });
  // parts: a place in the frame of the body, in centimetres; the picture moves, the numbers do not
  const c = [cue('e3', 0) - 0.55, cue('e3', 0) - 0.15, cue('e3', 0) + 0.25], w = 366, x0 = 872, xi = (d) => (HE ? x0 + w - d : x0 + d), F3 = [['star tracker', [0.28, 0.39, -0.92], ['32', '30', '−72']], ['antenna', [0.34, -0.34, 1.0], ['34', '−34', '74']], ['the camera', [0, 0, 1.5], ['0', '0', '150']]];
  F3.forEach(([n, at, v], i) => { rise(t, c[i], () => { const yy = (HE ? 176 : 150) + i * 126, q = st.B(at), e = [x0, yy + 54]; line(e[0], e[1], q.x, q.y, 'rgba(8,14,34,.8)', 6); line(e[0], e[1], q.x, q.y, C.star, 2.5); circle(q.x, q.y, 11, C.star, 4); glass(x0, yy, w, 108, { a: 0.84 }); say(T(n), xi(26), yy + 32, 32, C.text, AL('left'), { shadow: 0 }); a63num(v, HE ? x0 + w - 26 : x0 + 26, yy + 76, 42, HE ? 'right' : 'left', { shadow: 0 }); say(HE ? 'ס״מ' : 'cm', xi(w - 26), yy + 78, 28, C.ink2, AL('right'), { shadow: 0, w: 600 }); }); });
  rise(t, cue('e3', 1) - 0.4, () => say(T('set when mounted'), x0 + w / 2, HE ? 576 : 556, 40, C.star));
}
/* from behind, as in the first picture: the two frames on the satellite, then the tilt of the command */
function a63tilt(t) {
  const G = a63prof((HE ? 500 : 790), 214, 4250, 25), V = G.V, T0 = G.T0, r = -20 * io(t, cue('e5', 0) - 0.1, 2.0); skyBack(t, { key: 2 }); const P = G3.earth(Object.assign({ sky: false, bloom: 0.1, clouds: 0.7, dim: 0.5 }, V)); shade(0.45, 'bottom'); const q = P(T0.S), g = P(T0.U), tr = Array.from({ length: 40 }, (_, i) => trackV(T0.U, T0.F, 1.0005, -0.07 + i * 0.012).S); G3.path3(P, tr, C.b, 3.5, { back: 0, dash: [12, 10] });
  const a = r * D2R, R3 = a63ORB(T0), y1 = G3.add(G3.mul(R3[1], Math.cos(a)), R3[2], Math.sin(a)), z1 = G3.add(G3.mul(R3[2], Math.cos(a)), R3[1], -Math.sin(a)), B3 = [R3[0], y1, z1], b = -G3.dot(T0.S, z1), dis = b - Math.sqrt(b * b - G3.dot(T0.S, T0.S) + 1), hit = G3.add(T0.S, z1, dis), h = P(hit), k = [cue('e4', 0) - 0.05, cue('e4', 1) - 0.4], ry = io(t, cue('e5', 0) - 0.3, 0.5);
  if (ry > 0) glowLine(q.x, q.y, q.x + (h.x - q.x) * ry, q.y + (h.y - q.y) * ry, C.star, 5); const tg = P(a63right(T0, a63off)); circle(tg.x, tg.y, 15, C.star, 5); line(tg.x - 25, tg.y, tg.x - 9, tg.y, C.star, 5); line(tg.x + 9, tg.y, tg.x + 25, tg.y, C.star, 5); dot(g.x, g.y, 7, C.c);
  a63sat(P, T0, V, V.sun, { q: G3.att(r, 0, 0), scale: 0.6, bloom: 0.15 }); const p1 = io(t, S('e4') + 0.02, 0.6), p2 = io(t, S('e4') + 0.35, 0.7), up = 1 - lin(-r, 1, 5);
  a63frame(P, T0.S, B3, [0.062, 0.078, 0.052], { p: p1, w: 11, names: false }).forEach((e, i) => { const [x, y] = [[e.x + 36, e.y + 6], [e.x - 6, e.y - 38], [e.x + 38 * e.uy * -1 + 0 + (e.ux * 0), e.y + 0]][i]; grp(clamp(p1 * 3 - 2), () => say('XYZ'[i], i === 2 ? e.x + 38 : x, i === 2 ? e.y - 14 : y, 46, a63XYZ[i])); }); a63frame(P, T0.S, R3, [0.083, 0.094, 0.069], { p: p2, w: 5, dash: 1, names: false });
  if (-r > 0.4) { const o = [q.x, q.y], n = (v) => { const e = P(G3.add(T0.S, v, 0.04)); return [e.x, e.y]; }, A = Array.from({ length: 21 }, (_, i) => n(G3.add(G3.mul(R3[2], Math.cos(a * i / 20)), R3[1], -Math.sin(a * i / 20)))); ctx.save(); ctx.fillStyle = rgba(C.star, 0.3); ctx.strokeStyle = C.star; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(o[0], o[1]); A.forEach((v) => ctx.lineTo(...v)); ctx.closePath(); ctx.fill(); ctx.beginPath(); A.forEach((v, i) => (i ? ctx.lineTo(...v) : ctx.moveTo(...v))); ctx.stroke(); ctx.restore(); }
  return { P: P, q: q, g: g, tg: tg, r: r, z: P(G3.add(T0.S, G3.unit(G3.add(R3[2], R3[1], 0.02)), 0.047)) };
}
function a63tiltTop(t, st) {
  const L = AL('left'), x = X(76), c = [cue('e5', 1) - 0.2, cue('e5', 2) - 0.2, cue('e5', 3) - 0.35], row = (y, dash, n, s, t0, col) => { const a = [x + SX(8), x + SX(84)]; line(Math.min(...a), y, Math.max(...a), y, C.text, dash ? 5 : 10, dash ? [13, 9] : undefined); say(T(n), x + SX(108), y + 1, 40, C.text, L); if (t0 !== undefined) rise(t, t0, () => say(T(s), x + SX(108), y + 46, 36, col, L), 10); };
  rise(t, S('e4') + 0.05, () => row(206, 0, 'Body', 'turned', c[0], C.star)); rise(t, S('e4') + 0.35, () => row(316, 1, 'Orbital', 'stays', c[1], C.star));
  const e = cue('e4', 1) - 0.3, f = cue('e5', 0) - 0.3; if (t < f + 0.3) grp(1 - lin(t, f, 0.25), () => rise(t, e, () => a63say('they coincide', X(236), 440, 380, 52, C.star)));
  if (-st.r > 8) grp(lin(-st.r, 8, 8), () => say('20°', st.z.x - 52, st.z.y - 8, 44, C.star));
  if (t > c[2]) pulse(st.tg.x, st.tg.y, t, C.star, 54); rise(t, c[2], () => { const y = (st.g.y + st.tg.y) / 2 + 30; line(st.g.x, y, st.tg.x, y, C.star, 4); line(st.g.x, y - 9, st.g.x, y + 9, C.star, 4); line(st.tg.x, y - 9, st.tg.x, y + 9, C.star, 4); say(T('183 km'), st.tg.x + 44, st.tg.y - 16, 64, C.star, 'left', { shadow: 24 }); say(T('right of the track'), st.tg.x + 44, st.tg.y + 34, 34, C.text, 'left', { shadow: 24 }); });
}
/* four small films side by side, one camera each: what belongs to the frame of the camera stands still */
const a63Q = { w: 292, h: 408, y: 150, x: (i) => X(173 + i * 311) };
function a63four(t) {
  skyBack(t, { key: 9 }); const q = a63Q, u = t - S('e6'), k = [1, 2, 3, 4].map((i) => cue('e6', i) - 0.3), nm = [['Inertial', 'ECI', 'the orbit'], ['ECEF', '', 'targets'], ['Orbital', 'LVLH', 'the nadir'], ['Body', '', 'the parts']];
  const om = 0.55, we = 0.5, st4 = (c, rot, seed) => { for (let j = 0; j < 26; j++) { const p = a63pt(c, 40 + ((j * 61 + seed * 17) % 230), j * 2.39996 + rot); if (p[1] > a63Q.y + 62) dot(p[0], p[1], 1.5 + (j % 3) * 0.7, 'rgba(223,234,255,.8)'); } };
  nm.forEach(([n, code, what], i) => rise(t, S('e6') + 0.05 + i * 0.12, () => {
    const x = q.x(i), x0 = x - q.w / 2, on = io(t, k[i], 0.45), c = [x, q.y + 190], hot = on * (i < 3 ? 1 - 0.35 * io(t, k[i + 1], 0.4) : 1);
    clipCard(x0, q.y, q.w, q.h, () => {
      if (i < 2) {                                 // from above the north pole: the Earth turns in the inertial frame; in ECEF it stands and the orbit and the stars turn the other way
        const rot = i ? -we * u : 0, gr = we * u + rot; st4(c, rot, i); const E = (v) => { const X1 = 113 * Math.cos(v), Y1 = 71 * Math.sin(v), r0 = 0.55 + rot; return [c[0] + X1 * Math.cos(r0) - Y1 * Math.sin(r0), c[1] - X1 * Math.sin(r0) - Y1 * Math.cos(r0)]; };
        const orb = () => { ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = i ? 3 : 3 + 3 * hot; if (!i) { ctx.shadowColor = C.b; ctx.shadowBlur = 14 * hot * K; } ctx.globalAlpha *= i ? 0.7 : 1; ctx.beginPath(); for (let z = 0; z <= 80; z++) { const p = E(z * a63PI / 40); z ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.closePath(); ctx.stroke(); ctx.restore(); };
        a63polar(c[0], c[1], 54, gr, 0.9 + rot); orb(); const s = E(2.6 * u + 0.6); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 12 * K; dot(s[0], s[1], 8, C.text); ctx.restore(); [0, a63PI / 2].forEach((d, j) => { const e = a63pt(c, 90, d); a63arrow(c[0], c[1], e[0], e[1], j ? C.c : C.b, 5); const l = a63pt(c, 106, d); say(j ? 'Y' : 'X', l[0] + (j ? 0 : 2), l[1], 27, j ? C.c : C.b); });
        if (i) a63tg.forEach(([la, lo], j) => { const p = a63pt(c, 54 * Math.cos(la * D2R), gr + lo * D2R); dot(p[0], p[1], 6 + 2 * hot, C.star); circle(p[0], p[1], 6 + 2 * hot, '#0a1228', 2); if (hot > 0) grp(hot, () => a63pin(p[0], p[1] - 4, 17, C.star)); });
        if (!i && hot > 0) grp(hot, () => { const p = E(2.35); a63pin(p[0], p[1] - 2, 24, C.star); });
      } else if (i === 2) {                        // beside the satellite in the orbital frame: it flies to the left, the ground rolls under it
        const g = [x, q.y + 470], R = 236, s = [x, q.y + 118]; st4([x, q.y + 118], -om * u, 5); a63polar(g[0], g[1], R, 1.2 - om * u, 1.05); const w = 1.5 + 2 * hot; line(s[0], s[1] + 34, x, g[1] - R + 2, C.a, 5 + 3 * hot, [9, 7]); dot(x, g[1] - R + 4, 8 + 2 * hot, C.star);
        a63satImg('side', a63side, s[0], s[1], 0.36, 0); a63arrow(s[0], s[1], s[0] - 100, s[1], C.b, 6); a63arrow(s[0], s[1], s[0], s[1] + 84, C.a, 6 + 2 * hot); say('X', s[0] - 116, s[1], 27, C.b); say('Z', s[0] - 22, s[1] + 76, 27, C.a); dot(s[0], s[1], 6, C.text); if (hot > 0) grp(hot, () => a63pin(x + 2, g[1] - R + 2, 24, C.star));
      } else {                                     // on the body: the horizon and the stars rock, the parts stand
        const s = [x - 6, q.y + 158], tl = 0.42 * Math.sin(1.35 * u + 0.4); st4(s, tl, 9); ctx.save(); ctx.translate(s[0], s[1]); ctx.rotate(-tl); a63polar(0, 330, 200, 1.4 - 0.1 * u, 1.2); ctx.restore(); a63satImg('bd', a63bdy, s[0], s[1], 0.52, 0); const B = a63bdP(s, 0.52), o = B([0, 0, 0]); [[1.75, 0, 0], [0, 0, 2.2]].forEach((v, j) => { const e = B(v); a63arrow(o.x, o.y, e.x, e.y, j ? C.a : C.b, 6); say(j ? 'Z' : 'X', e.x + (j ? 22 : 4), e.y + (j ? -8 : 24), 27, j ? C.a : C.b); });
        [[0.28, 0.39, -0.92], [-0.28, 0.39, -0.92], [0, 0, 1.5]].forEach((v) => { const p = B(v); circle(p.x, p.y, 8 + 3 * hot, C.star, 3 + hot); dot(p.x, p.y, 3, C.star); if (hot > 0) grp(hot, () => a63pin(p.x, p.y - 8, 17, C.star)); });
      }
      const g = ctx.createLinearGradient(0, q.y + q.h - 118, 0, q.y + q.h - 78); g.addColorStop(0, 'rgba(8,14,34,0)'); g.addColorStop(1, 'rgba(8,14,34,.95)'); ctx.fillStyle = g; ctx.fillRect(x0, q.y + q.h - 118, q.w, 118);
    }, { a: 0.8, edge: hot > 0.3 ? hx(C.star, hot > 0.8 ? 'ff' : '99') : undefined, lw: 1.5 + 2 * hot });
    const zz = fitText(T(n), code ? 158 : 200, 34), w1 = measure(T(n), F.SN(zz)), w2 = code ? measure(code, F.SN(28)) + 12 : 0, xx = x + SX(-(w1 + w2 + 50) / 2); a63eyeIcon(xx + SX(17), q.y + 32, 16, C.star); say(T(n), xx + SX(50), q.y + 33, zz, C.text, AL('left')); if (code) say(code, xx + SX(50 + w1 + 12), q.y + 34, 28, C.ink2, AL('left'));
    rise(t, k[i] + 0.12, () => say(T(what), x, q.y + q.h - 42, fitText(T(what), q.w - 30, 46), C.star, 'center', { shadow: 0 }), 16);
  }));
}
const a63tg = [[32, 35], [36, 137], [37, -105]], a63bdy = { cam: [2.6, 1.7, 8.6], sun: [0.7, 0.8, 0.5] };
function a63bdP(s, k) { const c = a63bdy.cam, f = G3.unit(G3.mul(c, -1)), r = G3.unit(G3.cross(f, [0, 1, 0])), u = G3.cross(r, f), F1 = 360 / Math.tan(17 * D2R); return (b) => { const v = G3.add([b[0], -b[2], b[1]], c, -1), d = G3.dot(v, f); return { x: s[0] + k * F1 * G3.dot(v, r) / d, y: s[1] - k * F1 * G3.dot(v, u) / d }; }; }
function a63fourTop(t) { rise(t, S('e6') + 0.05, () => head(T('What stands still?'), 640, 82, 92, C.text)); }

/* ------------------------------------------------------------------ F · three things to take; the next topic */
function a63take(t) { skyBack(t, { key: 11 }); }
function a63takeTop(t) {
  say(T('THREE THINGS TO TAKE AWAY'), 640, 50, 30, C.star, 'center', { ls: HE ? '0' : '0.1em' }); const k = [cue('f1', 0) - 0.3, cue('f2', 0) - 0.15, cue('f3', 0) - 0.1], y = 86, h = 504, act = k.map((q, i) => (i === 0 ? 1 : io(t, q, 0.6)) * (i < 2 ? 1 - io(t, k[i + 1], 0.6) : 1)); let x = 30;
  act.forEach((a, i) => { const w = 268 + 372 * a, x0 = RX(x, w), on = i === 0 ? io(t, k[0], 0.5) : lin(t, k[i], 0.4); x += w + 22;
    clipCard(x0, y, w, h, () => { if (on > 0) grp(on, () => a63items[i](t, x0, y, w, h, a)); }, { a: 0.72, edge: a > 0.5 ? 'rgba(244,199,103,.85)' : undefined, lw: 1.5 + 1.5 * a }); badge(i + 1, HE ? x0 + w - 44 : x0 + 44, y + 44, 26, C.star, on > 0.3); });
}
function a63foot(s, x, y, w, h, a) { const big = a > 0.5, L = big ? [T(s)] : fitLines(T(s), F.SN(30), w - 26), z = big ? 42 : 30; L.forEach((l, i) => say(l, x + w / 2, y + h - 52 + (i - (L.length - 1) / 2) * 37, fitText(l, w - (big ? 80 : 26), z), C.text, 'center', { shadow: 0 })); }
const a63items = [(t, x, y, w, h, a) => {              // one point, two sets of axes
  const n = cue('f1', 1) - 0.3, r2 = io(t, n, 0.9), u = mixN(28, 47, a), o = [x + mixN(82, 150, a), y + mixN(292, 338, a)], rho = 30 * D2R * r2, ax = (r, L1, L2, w1, dash) => { const e = a63pt(o, L1 * u, r), f = a63pt(o, L2 * u, r + a63PI / 2); a63arrow(o[0], o[1], e[0], e[1], C.b, w1, 1, dash); a63arrow(o[0], o[1], f[0], f[1], C.c, w1, 1, dash); };
  const p = [o[0] + 4 * u, o[1] - 3 * u], big = lin(a, 0.7, 0.3); grp(1 - 0.5 * r2, () => ax(0, 4.9, 3.9, 6)); if (r2 > 0) { ax(rho, 5.6, 3.4, 8); a63arc(o, 1.15 * u, 0, rho, C.star, 5); } if (a > 0.5 && t > n + 0.8) pulse(p[0], p[1], t, C.star, 46); ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = 18 * K; dot(p[0], p[1], 13, C.star); ctx.restore();
  if (big > 0) grp(big, () => { const cx = x + w - 132; rise(t, cue('f1', 0) + 0.1, () => a63num(['4', '3'], cx, y + 330, 50, 'center', { shadow: 0 })); rise(t, n + 0.35, () => a63num(['5.0', '0.6'], cx, y + 156, 50, 'center', { shadow: 0 })); });
  rise(t, cue('f1', 2) - 0.2, () => a63foot('always name the frame', x, y, w, h, a));
}, (t, x, y, w, h, a) => {                             // from above the north pole: two X axes
  const c = [x + mixN(w / 2 - 34, 236, a), y + mixN(262, 262, a)], R = mixN(62, 104, a), k = [cue('f2', 1), cue('f2', 2), cue('f2', 3)].map((q) => q - 0.25), th = (30 + 4.5 * (t - S('f2'))) * D2R, L = R * mixN(1.95, 2.2, a), e = a63pt(c, L * 0.9, th), p = [io(t, k[0], 0.6), io(t, k[1], 0.6), io(t, k[2], 0.7)];
  a63polar(c[0], c[1], R, th, 105 * D2R); if (p[2] > 0) { a63wedge(c, R * 1.3, 0, th * p[2], C.star, 0.3); arcArrow(c[0], c[1], R * 1.3, R * 1.3, 0, -th * p[2], C.star, 7); }
  a63arrow(c[0], c[1], c[0] + L, c[1], C.b, 7, p[0], 1); a63star(c[0] + L + 30, c[1], 18, p[0]); a63arrow(c[0], c[1], e[0], e[1], C.b, 9, p[1]); dot(c[0], c[1], 7, C.text); const big = lin(a, 0.6, 0.4);
  if (big > 0) grp(big, () => { grp(p[0], () => say('X', c[0] + L - 6, c[1] + 34, 38, C.b, 'center', { shadow: 0 })); grp(p[0], () => say('ECI', c[0] + L + 70, c[1], 34, C.text, 'left', { shadow: 0 })); const q = a63pt(e, 28, th); grp(p[1], () => { say('X', q[0], q[1], 38, C.b, 'center', { shadow: 0 }); say('ECEF', q[0] + 34, q[1] - 4, 34, C.text, 'left', { shadow: 0 }); }); });
  if (p[2] > 0.4) { const q = a63pt(c, R * 1.3 + 28, th / 2); grp(lin(p[2], 0.4, 0.4), () => text('θ', q[0], q[1], C.starHot, 'italic 600 48px "STIX Two Text"')); } rise(t, k[2], () => a63foot('the angle: sidereal time', x, y, w, h, a));
}, (t, x, y, w, h, a) => {                             // on the satellite: one frame turns with the orbit, one is glued to the body
  const k = [cue('f3', 1) - 0.3, cue('f3', 2) - 0.35], c = [x + mixN(w / 2, 172, a), y + 218], r = 104, u = t - k[0], A = a63PI / 2 + 1.5 * Math.max(0, u - 0.2), big = lin(a, 0.7, 0.3), p = io(t, k[0], 0.5), s = a63pt(c, r, A);
  circle(c[0], c[1], r, rgba(C.b, 0.7), 3.5); a63polar(c[0], c[1], 46, 0.4 + 0.1 * u, 0.7); a63satImg('side', a63side, s[0], s[1], 0.2, a63PI / 2 - A); if (p > 0) { const X1 = a63pt(s, 76, A + a63PI / 2), Z1 = a63pt(s, 58, A + a63PI); a63arrow(s[0], s[1], X1[0], X1[1], C.b, 6, p, 1); a63arrow(s[0], s[1], Z1[0], Z1[1], C.a, 6, p, 1); dot(s[0], s[1], 6, C.text); }
  if (big > 0) grp(big, () => { const cx = x + w - 160, q = io(t, k[1], 0.5), v = Math.max(0, t - k[1]); grp(p, () => say(T('Orbital'), c[0], y + 392, 38, C.text, 'center', { shadow: 0 })); if (q > 0) grp(q, () => { const B = G3.sat({ cam: [5.0, 2.3, 6.0], fov: 34, sun: [0.9, 0.5, 0.35], q: G3.att(16 * Math.sin(1.7 * v), 10 * Math.sin(1.2 * v), 24 * Math.sin(1.1 * v)), scale: 0.31, dx: cx - 640, dy: c[1] - 360, bloom: 0.15 }); a63frame(B, [0, 0, 0], a63I3, [2.6, 3.7, 2.7], { w: 7, names: false }); say(T('Body'), cx, y + 392, 38, C.text, 'center', { shadow: 0 }); }); });
  rise(t, k[1] + 0.35, () => a63foot('one follows the orbit, one is glued', x, y, w, h, a));
}];
/* the two frames of the satellite part; the angle between them is the next topic */
function a63part(t) {
  skyBack(t, { key: 12 }); const c = [0, 1, 2].map((i) => cue('f4', i)), r = io(t, c[0] - 0.25, 1.3), y = io(t, c[1] - 0.2, 1.4), z = io(t, c[0] + 0.9, 1.2), q = G3.att(-24 * r - 3.5 * z * Math.sin(0.9 * (t - c[0] - 0.9)), 12 * y, 16 * y + 3 * z * Math.sin(0.7 * (t - c[0] - 0.9))), B = G3.sat({ cam: [5.0, 2.5, 6.0], fov: 34, sun: [0.9, 0.55, 0.4], q: q, scale: 0.6, dx: SX(HE ? -290 : -215), dy: -72, shine: 0.35 }), O = B.orb, s = 0.6, L = [2.6, 3.75, 2.7];
  const v3 = (v) => { const w = new THREE.Vector3(...v).applyQuaternion(q); return [w.x, w.y, w.z]; }, w = io(t, c[1] + 0.2, 0.8); if (w > 0) a63I3.forEach((e, i) => { const f = v3(e), rr = [1.12, 1.8, 1.25][i], A = Array.from({ length: 21 }, (_, j) => O(G3.mul(G3.unit(G3.lerp3(e, f, j / 20 * w)), rr))), o = O([0, 0, 0]); ctx.save(); ctx.fillStyle = rgba(C.star, 0.26); ctx.strokeStyle = C.star; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(o.x, o.y); A.forEach((k) => ctx.lineTo(k.x, k.y)); ctx.closePath(); ctx.fill(); ctx.beginPath(); A.forEach((k, j) => (j ? ctx.lineTo(k.x, k.y) : ctx.moveTo(k.x, k.y))); ctx.stroke(); ctx.restore(); });
  a63frame(O, [0, 0, 0], a63I3, L.map((l) => l * s * 1.06), { w: 5.5, dash: 1, names: false }); const tp = a63frame(B, [0, 0, 0], a63I3, L, { w: 10, size: 44, off: 28, names: ['', 'Y', 'Z'] }); say('X', tp[0].x + 14, tp[0].y - 34, 44, C.b); return { B: B };
}
function a63partTop(t) {
  const c = [2, 3].map((i) => cue('f4', i)), x = X(960), L = AL('left'), row = (y, dash, n) => { const a = [x + SX(-150), x + SX(-74)]; line(Math.min(...a), y, Math.max(...a), y, C.text, dash ? 5 : 10, dash ? [13, 9] : undefined); say(T(n), x + SX(-50), y + 1, 38, C.text, L); };
  rise(t, S('f4') + 0.1, () => { row(150, 1, 'Orbital'); row(210, 0, 'Body'); }); rise(t, c[1] - 0.15, () => say(T('Next topic'), x, 306, 38, C.text, 'center', { ls: HE ? '0' : '0.06em' })); rise(t, c[0] - 0.2, () => head(T('Attitude'), x, 396, fit(T('Attitude'), 500, 150), C.star));
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); [STILL, a63spr].forEach((m) => Object.keys(m).forEach((k) => delete m[k])); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st), a2 = cue('a2', 1) - 0.65, wh = a63cut();
    const top = (t0, t1, fn) => { if (t > t0 && t < t1) grp(Math.min(lin(t, t0 + 0.05, 0.3), 1 - lin(t, t1 - 0.25, 0.25)), () => fn(t, st)); };       // words over a picture that goes on
    scene(t, 0, S('a1') - 0.05, keep(a63title), use(a63titleTop), { first: 1 });
    scene(t, S('a1') - 0.05, a2, keep(a63three), use(a63threeTop));
    scene(t, a2, wh, keep(a63space));
    if (t < wh) { top(a2 + 0.2, S('a3') - 0.1, a63spaceTop); if (t > a2 && t < wh) grp(io(t, a2, 0.6) * (1 - lin(t, wh - 0.25, 0.25)), () => a63point(t, st)); top(S('a3') + 0.3, S('a4') + 0.02, a63pageTop); top(S('a4') + 0.02, wh, a63lostTop); }
    scene(t, wh, S('T1') + 0.2, keep(a63what), a63whatTop);
    const b4 = S('b4') - 0.05, c1 = a63cT(), c3 = S('c3') - 0.05;
    scene(t, S('T1') + 0.2, b4, keep(a63inert));
    if (t < b4) { top(S('T1') + 0.3, S('b2'), a63b1Top); top(S('T1') + 0.3, S('b3') - 0.05, a63eqLbl); top(S('b2'), S('b3') - 0.05, a63b2Top); top(S('b3') - 0.05, b4, a63b3Top); }
    scene(t, b4, c1, keep(a63sunWay), use(a63sunWayTop));
    scene(t, c1, c3, keep(a63ecef)); if (t < c3) { top(c1, S('c2') - 0.1, a63c1Top); top(S('c2') + 0.35, c3, a63c2Top); }
    scene(t, c3, S('c5') - 0.1, keep(a63six), use(a63sixTop));
    scene(t, S('c5') - 0.1, S('c6') - 0.05, keep(a63geo), use(a63geoTop));
    scene(t, S('c6') - 0.05, S('T3') + 0.2, keep(a63theta), use(a63thetaTop));
    const d3 = S('d3') - 0.05, d4 = S('d4') - 0.05, d5 = S('d5') - 0.1, e1 = S('T4') + 0.2;
    scene(t, S('T3') + 0.2, d3, keep(a63lv), use(a63lvTop));
    scene(t, d3, d4, keep(a63lap), use(a63lapTop));
    scene(t, d4, d5, keep(a63steady), use(a63steadyTop));
    scene(t, d5, e1, keep(a63ell), use(a63ellTop));
    const e4 = S('e4') - 0.05, e6 = S('e6') - 0.05, f1 = S('T5') + 0.2;
    scene(t, e1, e4, keep(a63body), use(a63bodyTop));
    scene(t, e4, e6, keep(a63tilt), use(a63tiltTop));
    scene(t, e6, f1, keep(a63four), a63fourTop);
    scene(t, f1, S('f4') - 0.05, a63take, a63takeTop);
    scene(t, S('f4') - 0.05, S('END') + 9, keep(a63part), a63partTop);
    // the headers stay while the pictures under them change
    const hd = (t0, t1, fn) => { if (t > t0 && t < t1) grp(1 - lin(t, t1 - 0.25, 0.25), fn); };
    hd(S('T1') + 0.3, cue('c1', 1) - 0.25, () => a63hd(t, cue('b1', 0) - 0.55, 1, 'Inertial frame', 'ECI', cue('b2', 1) - 0.1, 'stars', 'fixed among the stars'));
    hd(cue('c1', 1) - 0.25, c3, () => a63hd(t, cue('c1', 1) - 0.2, 2, 'ECEF', '', cue('c1', 2) - 0.75, 'earth', 'fixed to the Earth'));
    hd(cue('d1', 2) - 0.35, e1, () => a63hd(t, cue('d1', 2) - 0.3, 3, 'Orbital frame', 'LVLH', S('d3') + 0.2, 'orbit', 'follows the orbit'));
    hd(e1, e6, () => a63hd(t, cue('e1', 0) - 0.3, 4, 'Body frame', '', cue('e1', 1) - 0.15, 'body', 'glued to the satellite'));
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
