/* Chapter 6, topic 5 summary video (the three Sun angles and the attitude modes): the scenes, on hq.js, space3d.js and ch06_kit.js.
   Storyboard: courses/apollo/chapters/06-time-frames-attitude/videos/plan.md (ch06_t5), drawn in the look of hq.js. Names start with a65.
   The three angles keep one colour, one letter and one kind of picture all through: beta is violet and lives in space (the Earth, the orbit
   plane, the shadow), alpha is gold and lives on the satellite (the panels' normal X), gamma is green and lives on the ground (the vertical).
   Every arc is computed from the two directions that it stands between and goes through the same projector as the picture under it.
   Orbit coordinates: r (away from the Earth), v (forward), h (the normal of the orbit plane, to the LEFT of the flight). The satellite is at the
   angle u from local noon; the Sun is at (cos b cos u, -cos b sin u, sin b) in (r, v, h). */
'use strict';
Object.assign(DICT, {
  'Chapter 6 · Topic 5 · Summary': 'פרק 6 · נושא 5 · סיכום', 'Sun angles and attitude modes': 'זוויות שמש ומצבי הכוון', 'Where does the Sun shine from?': 'מאיפה השמש מאירה?',
  'on the orbit': 'על המסלול', 'on the panels': 'על הפאנלים', 'on the target': 'על המטרה',
  'in sunlight?': 'הלוויין באור?', 'Sun on the panels?': 'שמש על הפאנלים?', 'target lit?': 'המטרה מוארת?', 'the target': 'המטרה',
  'the Sun': 'השמש', 'orbit plane': 'מישור המסלול', "the panels' normal": 'הניצב לפאנלים', 'the vertical': 'האנך', 'the orbit': 'המסלול', 'the attitude': 'ההכוון', 'the ground': 'הקרקע',
  'moves slowly': 'זזה לאט', 'turns slowly': 'מסתובב לאט', "doesn't move": 'לא זזה', 'the satellite turns': 'הלוויין מסתובב',
  'space station': 'תחנת החלל', '10:30 sun-synchronous': 'הליוסינכרוני 10:30', 'dawn-dusk': 'מסלול דמדומים', 'no eclipse': 'אין ליקוי', 'about 60 days': 'כ-60 יום', 'one lap': 'הקפה אחת', 'light': 'אור', 'shadow': 'צל', 'eclipse': 'ליקוי',
  'min': 'דקות', 'of 100 minutes in shadow': 'מתוך 100 דקות בצל', 'up to 19 min in shadow': 'עד 19 דקות בצל', '21 June': '21 ביוני', 'β over a year': 'β לאורך שנה',
  'the beam it catches': 'האלומה שהוא תופס', 'power': 'חשמל', 'Sun head-on': 'שמש חזיתית', 'half?': 'חצי?', 'half': 'חצי', 'power of the panel': 'הספק הפאנל',
  'midnight': 'חצות', 'sunrise': 'זריחה', 'noon': 'צהריים', 'sunset': 'שקיעה', 'on average': 'בממוצע', 'altitude exaggerated': 'הגובה מוגזם', 'not to scale': 'לא בקנה מידה',
  'yaw': 'סבסוב', 'all lap': 'כל ההקפה', 'the camera: nadir': 'המצלמה: נדיר', 'always the same': 'לא השתנתה', 'only this one': 'רק היא',
  'hour': 'שעה', 'season': 'עונה', 'latitude': 'קו רוחב', '21 June, 10:30': '21 ביוני, 10:30', 'Tel Aviv': 'תל אביב', '10 m': '10 מ׳', '4 m': '4 מ׳', '1.5 m': '1.5 מ׳', '14.6 m': '14.6 מ׳', 'in the image': 'בתמונה', 'never zero': 'אף פעם לא אפס',
  'December, noon': 'דצמבר, צהריים', '21 June, noon': '21 ביוני, צהריים', 'γ at noon': 'γ בצהריים', 'minus': 'פחות', "Sun's declination": 'נטיית השמש', 'the Sun is overhead here': 'כאן השמש מעל הראש', 'equator': 'קו המשווה', 'June': 'יוני', 'December': 'דצמבר',
  'COURSE BOOK': 'ספר הקורס', 'at noon': 'בצהריים', 'panels': 'פאנלים', 'only here': 'רק כאן', 'never': 'אף פעם', '23.44° north': '23.44 צפון', '23.44° south': '23.44 דרום',
  'camera': 'מצלמה', 'drag': 'גרר', 'imaging': 'צילום', 'maximum Sun': 'מקסימום שמש', 'minimum drag': 'מינימום גרר', 'cruise': 'שיוט', 'maximum': 'מרבי', 'on the nadir': 'על הנדיר', 'sideways': 'הצידה', 'lowest': 'הנמוך ביותר', 'over 3 times': 'יותר מפי 3', 'a third less': 'פחות בשליש',
  'in light': 'באור', 'in shadow': 'בצל', 'panels edge-on': 'פאנלים לקצה', 'panels to the Sun': 'פאנלים לשמש', 'power and drag: average of a lap': 'חשמל וגרר: ממוצע להקפה',
  'a clock': 'שעון', 'a frame': 'מערכת צירים', 'an attitude': 'הכוון', 'where the Sun is': 'איפה השמש', 'where X points': 'לאן X פונה', 'measured in': 'ביחס למה',
  'THREE THINGS TO TAKE AWAY': 'שלושה דברים לקחת מהנושא', 'the eclipse': 'הליקוי', 'the power': 'החשמל', 'the light on the target': 'האור במטרה', 'only orbit and date': 'רק מסלול ותאריך', 'depends on attitude': 'תלויה בהכוון', 'smallest at noon': 'הכי קטנה בצהריים', 'a trade': 'פשרה',
  'when': 'מתי', 'where': 'איפה', 'where to look': 'לאן להביט', 'Next': 'בהמשך', 'The chapter summary': 'סיכום הפרק'
});
const a65PI = Math.PI, a65RE = 6378.137, a65C = { b: C.e, a: C.star, g: C.c }, a65L = { b: 'β', a: 'α', g: 'γ' }, a65SUN = '#ffe9bd', a65T = 32.08;

/* ------------------------------------------------------------------ numbers: the same model as the chapter's simulations */
const a65cos = (d) => Math.cos(d * D2R), a65sin = (d) => Math.sin(d * D2R), a65deg = (r) => r / D2R;
function a65sunAt(n) { const D = n - 1 + 0.5 + 9861.5, g = 357.529 + 0.98560028 * D, q = 280.459 + 0.98564736 * D, L = q + 1.915 * a65sin(g) + 0.020 * a65sin(2 * g), e = 23.439 - 3.6e-7 * D; return { q: q, ra: a65deg(Math.atan2(a65cos(e) * a65sin(L), a65cos(L))), dec: a65deg(Math.asin(a65sin(e) * a65sin(L))) }; }      // day n of 2027 (1 January = 9861.5 days after J2000), 12:00
const a65rate = (h) => 1.5 * Math.sqrt(398600.4418 / Math.pow(a65RE + h, 3)) * 1.08262668e-3 * Math.pow(a65RE / (a65RE + h), 2);       // radians a second, times minus cos i
const a65ssi = (h) => a65deg(Math.acos(-(360 / 365.2422 * D2R / 86400) / a65rate(h)));
const a65ORB = { iss: { h: 420, inc: 51.64, node0: 40 }, sso: { h: 786, ltan: 22.5 }, dd: { h: 693, ltan: 18 } };
function a65betaOf(k, n) {
  const o = a65ORB[k], s = a65sunAt(n), i = o.inc || a65ssi(o.h), N = o.ltan ? s.q + (o.ltan - 12) * 15 : o.node0 - a65rate(o.h) * a65cos(i) * 86400 / D2R * (n - 1);
  return a65deg(Math.asin(clamp(a65cos(s.dec) * a65cos(s.ra) * a65sin(i) * a65sin(N) - a65cos(s.dec) * a65sin(s.ra) * a65sin(i) * a65cos(N) + a65sin(s.dec) * a65cos(i), -1, 1)));
}
const a65year = {}; function a65curve(k) { return a65year[k] || (a65year[k] = Array.from({ length: 365 }, (_, i) => a65betaOf(k, i + 1))); }
const a65lim = (h) => a65deg(Math.asin(6371 / (6371 + h)));                                       // above this beta there is no eclipse
function a65ecl(h, b) { const r = 6371 + h, x = Math.sqrt(r * r - 6371 * 6371) / (r * a65cos(b)); return x >= 1 ? 0 : Math.acos(x) / a65PI; }     // the part of a lap in shadow
const a65dark = (u, b, r) => { const c = Math.cos(u) * a65cos(b); return c < 0 && r * Math.sqrt(1 - c * c) < 1; };      // u in radians from noon, r in Earth radii
/* the Sun and the body axes in the orbital frame (X forward, Y right, Z down); b: beta in degrees, u: radians from noon */
const a65sunO = (u, b) => [-Math.sin(u) * a65cos(b), -a65sin(b), -Math.cos(u) * a65cos(b)];
function a65basis(x, z) { const y = G3.cross(z, x); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(...x), new THREE.Vector3(...y), new THREE.Vector3(...z))); }
function a65mode(m, u, b) {
  if (m === 'cruise') m = a65dark(u, b, 1.0785) ? 'drag' : 'sun';
  if (m === 'imaging') return G3.att(0, 0, 0); if (m === 'drag') return a65basis([0, -1, 0], [0, 0, 1]);
  const s = a65sunO(u, b), z = G3.unit(G3.add([0, 0, 1], s, -s[2])); return a65basis(s, z);
}
const a65q = (q, v) => { const w = new THREE.Vector3(v[0], v[1], v[2]).applyQuaternion(q); return [w.x, w.y, w.z]; };
const a65ang = (a, b) => a65deg(Math.acos(clamp(G3.dot(G3.unit(a), G3.unit(b)), -1, 1)));
const a65mix = (a, b, u) => new THREE.Quaternion().slerpQuaternions(a, b, clamp(u));
function a65gam(lat, dec, h) { return a65deg(Math.acos(a65sin(lat) * a65sin(dec) + a65cos(lat) * a65cos(dec) * a65cos((h - 12) * 15))); }

/* ------------------------------------------------------------------ small tools */
const a65ease = (u) => u * u * (3 - 2 * u), a65pt = (c, r, a) => [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)];
function a65arc(c, r, a0, a1, col, w, dash) { if (Math.abs(a1 - a0) < 0.002) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 5; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.shadowColor = 'rgba(2,5,14,.7)'; ctx.shadowBlur = 6 * K; ctx.beginPath(); ctx.arc(c[0], c[1], r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore(); }
function a65wedge(c, r, a0, a1, col, al) { if (al <= 0 || Math.abs(a1 - a0) < 0.002) return; ctx.save(); ctx.fillStyle = rgba(col, al); ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.arc(c[0], c[1], r, -a0, -a1, a1 > a0); ctx.closePath(); ctx.fill(); ctx.restore(); }
function a65sunIcon(x, y, r, col) { col = col || a65SUN; ctx.save(); ctx.shadowColor = C.star; ctx.shadowBlur = r * K; dot(x, y, r * 0.58, col); for (let i = 0; i < 8; i++) { const a = i * a65PI / 4; line(x + r * 0.8 * Math.cos(a), y + r * 0.8 * Math.sin(a), x + r * 1.12 * Math.cos(a), y + r * 1.12 * Math.sin(a), col, r * 0.17); } ctx.restore(); }
const a65gk = (z) => 'italic 600 ' + z + 'px "STIX Two Text"';
function a65let(k, x, y, z, col) { ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.9)'; ctx.shadowBlur = 16 * K; text(a65L[k] || k, x, y, col || a65C[k], a65gk(z)); ctx.restore(); }
/* "beta = 25 degrees" as one group, always left to right; x: the start, centre or end by al. full: the widest text, so that a running number does not jump */
function a65read(k, val, x, y, z, al, o) {
  o = o || {}; const w1 = measure(a65L[k], a65gk(z * 1.15)), g = z * 0.22, w2 = measure('=', F.SN(z * 0.8)), w3 = measure(o.full || val, F.SN(z)), w = w1 + w2 + w3 + 2 * g; let q = al === 'left' ? x : al === 'right' ? x - w : x - w / 2; const col = o.col || a65C[k];
  a65let(k, q + w1 / 2, y - z * 0.03, z * 1.15, col); q += w1 + g; say('=', q, y, z * 0.8, o.eq || C.text, 'left'); q += w2 + g; say(val, o.left ? q : q + w3, y, z, o.num || col, o.left ? 'left' : 'right', { shadow: 20 }); return w;
}
function a65sym(k, x, y, r, on) { ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 10 * K; dot(x, y, r, 'rgba(9,16,38,.92)'); ctx.restore(); circle(x, y, r, a65C[k], Math.max(2.5, r * 0.09)); text(a65L[k], x, y - r * 0.02, a65C[k], a65gk(r * 1.35)); }
function a65lock(x, y, s, col, shut) { const u = shut === undefined ? 1 : shut; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * 0.17; ctx.lineCap = 'round'; ctx.beginPath(); const l = -s * 0.42 * (1 - u); ctx.moveTo(x - s * 0.34, y + l * 0.2); ctx.lineTo(x - s * 0.34, y - s * 0.32 + l); ctx.arc(x, y - s * 0.32 + l, s * 0.34, a65PI, 0); ctx.lineTo(x + s * 0.34, y + (u > 0.9 ? 0 : -s * 0.3 + l)); ctx.stroke(); rrect(x - s * 0.55, y - s * 0.08, s * 1.1, s * 0.86, s * 0.16); ctx.fillStyle = col; ctx.fill(); dot(x, y + s * 0.33, s * 0.13, '#0a1022'); ctx.restore(); }
function a65target(x, y, r, col, sq) { ctx.save(); ctx.translate(x, y); ctx.scale(1, sq || 1); circle(0, 0, r, col, r * 0.13); circle(0, 0, r * 0.45, col, r * 0.13); ctx.restore(); [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([i, j]) => line(x + i * r * 0.75, y + j * r * 0.75 * (sq || 1), x + i * r * 1.35, y + j * r * 1.35 * (sq || 1), col, r * 0.13)); }
function a65pill(s, x, y, z, col, o) { o = o || {}; const w = measure(T(s), F.SN(z)) + z * 1.1; glass(x - w / 2, y - z * 0.86, w, z * 1.72, { a: 0.88, r: z * 0.5, edge: hx(col, 'cc'), lw: 2 }); say(T(s), x, y + 1, z, o.txt || col, 'center', { shadow: 0 }); return w; }
const a65note = (s, x, y, al) => say(T(s), x, y, 26, C.ink2, al || 'center', { w: 600 });
const a65fov = (D, R) => 2 * Math.atan(Math.tan(Math.asin(1 / D)) * 360 / R) / D2R;            // the field of view that shows the globe with radius R px from the distance D
function a65P(o) {                                 // the projector of a camera before anything is drawn (the same numbers as G3 gives)
  const lk = o.look || [0, 0, 0], f = G3.unit(G3.add(lk, o.cam, -1)), r = G3.unit(G3.cross(f, o.up || [0, 1, 0])), u = G3.cross(r, f), q = 360 / Math.tan((o.fov || 35) * D2R / 2), c = o.cam;
  return (v) => { const w = G3.add(v, c, -1), d = G3.dot(w, f), L = G3.len(w), n = G3.mul(w, 1 / L), tc = -G3.dot(c, n), b2 = G3.dot(c, c) - tc * tc; return { x: 640 + (o.dx || 0) + q * G3.dot(w, r) / d, y: 360 + (o.dy || 0) - q * G3.dot(w, u) / d, d: d, hid: tc > 0 && b2 < 1 && L > tc - Math.sqrt(1 - b2) + 1e-3, off: d <= 0 }; };
}
/* the angle between two directions a and b (unit vectors) at the point c, through a projector: a filled fan and its edge. Returns the middle of the edge */
function a65fan(P, c, a, b, r, col, o) {
  o = o || {}; const p = o.p === undefined ? 1 : clamp(o.p), al = o.al === undefined ? 0.36 : o.al, th = Math.acos(clamp(G3.dot(a, b), -1, 1)), O = P(c); if (p <= 0.01 || th < 0.004) return P(G3.add(c, a, r));
  const at = (u, k) => P(G3.add(c, G3.add(G3.mul(a, Math.sin((1 - u) * th) / Math.sin(th)), b, Math.sin(u * th) / Math.sin(th)), k || r)), q = []; for (let i = 0; i <= 40; i++) q.push(at(p * i / 40));
  ctx.save(); ctx.fillStyle = rgba(col, al); ctx.beginPath(); ctx.moveTo(O.x, O.y); q.forEach((e) => ctx.lineTo(e.x, e.y)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = o.w || 6; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(2,5,14,.7)'; ctx.shadowBlur = 6 * K; ctx.beginPath(); q.forEach((e, i) => (i ? ctx.lineTo(e.x, e.y) : ctx.moveTo(e.x, e.y))); ctx.stroke(); ctx.restore();
  return at(o.m === undefined ? 0.5 : o.m, o.lr || r * 1.22);
}

/* ------------------------------------------------------------------ picture 1, beta: the Earth, the orbit plane almost edge-on and the shadow */
/* The Sun is at the right of the frame, always on the horizontal line through the Earth. The camera looks across the sunlight, so the arc of beta is seen at its true size;
   it stands o.el degrees above the sunlight's plane so that the orbit opens into a thin ellipse. b: beta in degrees (the Sun above the plane). */
function a65space(cx, cy, R, b, o) {
  o = o || {}; const el = (o.el === undefined ? 9 : o.el), dec = o.dec === undefined ? 20 : o.dec, lon = (o.lon === undefined ? -20 : o.lon) * D2R, E1 = [-Math.sin(lon), 0, -Math.cos(lon)], N = [0, 1, 0], c0 = [Math.cos(lon), 0, -Math.sin(lon)];
  const s = G3.add(G3.mul(E1, a65cos(dec)), N, a65sin(dec)), up = G3.add(G3.mul(E1, -a65sin(dec)), N, a65cos(dec)), cam = G3.add(G3.mul(c0, a65cos(el)), up, a65sin(el)), D = o.D || 16;
  const ro = o.roll || 0, u0 = G3.add(G3.mul(up, a65cos(el)), c0, -a65sin(el)), V = { cam: G3.mul(cam, D), up: G3.add(G3.mul(u0, a65cos(ro)), s, a65sin(ro)), fov: a65fov(D, R), dx: cx - 640, dy: cy - 360 };       // o.roll: the Sun's direction on the frame, degrees above the horizontal
  const g = { s: s, up: up, c: c0, V: V, P: a65P(V), R: R, cx: cx, cy: cy, b: b, r: o.r || 1.45, p: G3.add(G3.mul(s, a65cos(b)), up, -a65sin(b)), h: G3.add(G3.mul(s, a65sin(b)), up, a65cos(b)) }; g.q = G3.cross(g.h, g.p);
  g.at = (u, r) => G3.mul(G3.add(G3.mul(g.p, Math.cos(u)), g.q, Math.sin(u)), r || g.r); g.vel = (u) => G3.add(G3.mul(g.p, -Math.sin(u)), g.q, Math.cos(u)); return g;     // u from noon, moving forward about h
}
function a65globe(g, o) { o = o || {}; return G3.earth(Object.assign({ sun: g.s, spin: 0, sky: false, bloom: 0.22 }, g.V, o)); }
function a65shadow(g, len, a) {                    // the Earth's shadow, from the globe away from the Sun
  if (a <= 0) return; const P = g.P, q = [[1, 0], [1, len], [-1, len], [-1, 0]].map(([u, l]) => P(G3.add(G3.mul(g.up, u), g.s, -l))), m = P(G3.mul(g.s, -len)); ctx.save(); ctx.beginPath(); ctx.rect(-60, -60, W + 120, H + 120); ctx.moveTo(g.cx + g.R, g.cy); ctx.arc(g.cx, g.cy, g.R, 0, 7, true); ctx.closePath(); ctx.clip('evenodd');
  const G = ctx.createLinearGradient(g.cx, g.cy, m.x, m.y); G.addColorStop(0, rgba(C.e, 0.50 * a)); G.addColorStop(0.4, rgba(C.e, 0.34 * a)); G.addColorStop(1, rgba(C.e, 0)); ctx.fillStyle = G; ctx.beginPath(); q.forEach((e, i) => (i ? ctx.lineTo(e.x, e.y) : ctx.moveTo(e.x, e.y))); ctx.closePath(); ctx.fill(); ctx.restore();
}
function a65ring(g, o) {                           // the orbit: orange, and violet where it runs through the shadow; o.side 'back' | 'front' of the globe's centre
  o = o || {}; const N = 180, P = g.P, w = o.w || 4, a = o.dark === undefined ? 1 : o.dark, seg = (q0, q1, col, al, W1) => { ctx.save(); ctx.globalAlpha *= al; ctx.lineCap = 'round'; line(q0.x, q0.y, q1.x, q1.y, col, W1); ctx.restore(); };
  if (o.fill) { ctx.save(); ctx.fillStyle = rgba(C.b, o.fill); ctx.beginPath(); for (let i = 0; i <= N; i++) { const q = P(g.at(i / N * 2 * a65PI)); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.closePath(); ctx.fill(); ctx.restore(); }
  for (let i = 0; i < N; i++) { const u0 = i / N * 2 * a65PI, u1 = (i + 1) / N * 2 * a65PI, q0 = P(g.at(u0)), q1 = P(g.at(u1)), dk = a65dark((u0 + u1) / 2, g.b, g.r); if (q0.hid && q1.hid) { if (o.back !== 0) seg(q0, q1, dk ? mix(C.b, C.e, a) : C.b, o.back || 0.3, w * 0.8); } else seg(q0, q1, dk ? mix(C.b, C.e, a) : C.b, 1, dk ? w * (1 + 0.5 * a) : w); }
}
function a65rays(x0, x1, ys, t, col, w) { ys.forEach((y, i) => { glowArrow(x0, y, x1, y, col || a65SUN, w || 4); }); }

/* ------------------------------------------------------------------ picture 2, alpha: the satellite, its panels' normal X and the Sun */
const a65w = (v) => [v[0], -v[2], v[1]];            // orbital frame -> the axes of the satellite scene
function a65view(o) { const P0 = a65P(o), s = o.scale || 1, V = { o: Object.assign({ fov: 34 }, o), s: s, P: (v) => { const q = P0(v); q.hid = false; return q; } }; V.orb = (v) => V.P(G3.mul(a65w(v), s)); V.c = V.orb([0, 0, 0]); return V; }
const a65sat = (V, q, o) => G3.sat(Object.assign({}, V.o, { q: q }, o || {}));
/* the two directions of alpha and the arc between them. s: the Sun in the orbital frame. o: {p: arc, px: X arrow, ps: sunlight, L, r, rays} */
function a65alpha(V, q, s, o) {
  o = o || {}; const n = a65q(q, [1, 0, 0]), L = o.L || 2.6, r = o.r || 1.7, O = V.c, ps = o.ps === undefined ? 1 : o.ps, px = o.px === undefined ? 1 : o.px; const m = a65fan(V.orb, [0, 0, 0], n, s, r, C.star, { p: o.p, al: o.al === undefined ? 0.40 : o.al, w: o.w || 6, lr: o.lr || r + 0.42 });
  if (ps > 0) { const a = V.orb(G3.mul(s, o.LS || L + 1.6)), b = V.orb(G3.mul(s, 0.2)); glowArrow(a.x, a.y, b.x, b.y, a65SUN, o.sw || 6, ps); }
  if (px > 0) { const e = V.orb(G3.mul(n, L)); glowArrow(O.x, O.y, e.x, e.y, C.b, o.sw || 7, px); if (o.X !== 0) { const f = V.orb(G3.mul(n, L * 1.13)); grp(clamp(px * 3 - 2), () => say('X', f.x, f.y, o.X || 36, C.b)); } }
  return { a: a65ang(n, s), m: m, n: n };
}
function a65hits(V, q, s, p, t, o) {               // sunlight that falls on the cells: parallel arrows ending on the panels
  o = o || {}; if (p <= 0) return; [[1.84, 0.1], [2.7, -0.2], [-1.84, 0.1], [-2.7, -0.2]].forEach(([y, z], i) => { const c = a65q(q, [0.03, y, z]), e = V.orb(c), a = V.orb(G3.add(c, s, o.L || 1.9)); glowArrow(a.x, a.y, e.x, e.y, a65SUN, o.w || 4, clamp(p * 1.6 - i * 0.15)); });
}

/* ------------------------------------------------------------------ picture 3, gamma: the ground in daylight, a building of 10 metres and its shadow */
/* A camera with a shifted lens: everything in the plane z = 0 (the vertical plane of the Sun, where the angle, the building's height and the shadow's length are measured) keeps
   its true shape at S px to a metre; only the depth is in perspective. x right, y up, z away; the target is at x = 0 with the building to its left and the Sun at its right. */
function a65lens(x0, gy, S1, o) { o = o || {}; const D = 42, Hc = o.Hc || 13, xv = o.xv === undefined ? x0 + 160 : o.xv, hy = gy - Hc * S1, P = (x, y, z) => { const f = D / (D + (z || 0)); return [xv + (x0 + x * S1 - xv) * f, hy + (Hc - y) * S1 * f]; }; P.S = S1; P.hy = hy; P.x0 = x0; P.gy = gy; return P; }
const a65poly = (pts, col) => { ctx.fillStyle = col; ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill(); };
const a65B = { w: 6, d: 7, h: 10, x1: -1.6 };        // the building: width, depth, height, its Sun-side wall
function a65day(P, g, o) {                          // sky, ground, building and shadow for the Sun at g degrees from the vertical
  o = o || {}; const lo = clamp((g - 20) / 60), B = a65B, x1 = B.x1, x0 = x1 - B.w, k = Math.tan(Math.min(g, 80) * D2R) * B.h, z0 = -B.d / 2, z1 = B.d / 2, hy = P.hy;
  let G = ctx.createLinearGradient(0, 0, 0, hy); G.addColorStop(0, mix('#0b2a63', '#10244f', lo)); G.addColorStop(1, mix('#6fa9d8', '#8f9fc0', lo)); ctx.fillStyle = G; ctx.fillRect(0, 0, W, hy + 1);
  G = ctx.createLinearGradient(0, hy, 0, H); G.addColorStop(0, '#a3b3c4'); G.addColorStop(0.14, '#7b8ba2'); G.addColorStop(1, '#3c4a64'); ctx.fillStyle = G; ctx.fillRect(0, hy, W, H - hy);
  ctx.save(); ctx.beginPath(); ctx.rect(0, hy, W, H - hy); ctx.clip(); for (let z = -30; z <= 90; z += z < 30 ? 1 : 5) { const a = P(-40, 0, z); if (z > -28) line(0, a[1], W, a[1], 'rgba(255,255,255,' + (0.10 / (1 + Math.max(0, z) * 0.12)).toFixed(3) + ')', 1); } for (let x = -46; x <= 46; x++) { const a = P(x, 0, -24), b = P(x, 0, 90); line(a[0], a[1], b[0], b[1], 'rgba(255,255,255,' + (x % 5 ? 0.07 : 0.13) + ')', 1); } ctx.restore();
  // the shadow on the ground: the foot and the roof moved by k away from the Sun
  a65poly([P(x1, 0, z0), P(x0 - k, 0, z0), P(x0 - k, 0, z1), P(x1, 0, z1)], 'rgba(8,11,32,.70)');
  // the building: front in side light, the Sun-side wall and the roof lit
  const wall = (pts, c0, c1) => { const L = ctx.createLinearGradient(0, pts[0][1], 0, pts[2][1]); L.addColorStop(0, c1); L.addColorStop(1, c0); a65poly(pts, L); }, h = B.h;
  const lit = (v) => mix('#4a4f63', '#fff0cf', clamp(v)); if (P(x1, 0, z0)[0] < P(x1, 0, z1)[0]) wall([P(x1, 0, z0), P(x1, 0, z1), P(x1, h, z1), P(x1, h, z0)], lit(0.25 + 0.7 * a65sin(g)), lit(0.35 + 0.7 * a65sin(g))); a65poly([P(x0, h, z0), P(x1, h, z0), P(x1, h, z1), P(x0, h, z1)], lit(0.25 + 0.72 * a65cos(g))); wall([P(x0, 0, z0), P(x1, 0, z0), P(x1, h, z0), P(x0, h, z0)], '#4d5a78', '#687795');
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const a = x0 + 0.55 + i * 1.32, y = 1.2 + j * 2.25; a65poly([P(a, y, z0), P(a + 0.9, y, z0), P(a + 0.9, y + 1.3, z0), P(a, y + 1.3, z0)], (i * 3 + j) % 4 ? '#24314f' : '#8fb4dc'); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const a = z0 + 0.7 + i * 1.5, y = 1.2 + j * 2.25; a65poly([P(x1, y, a), P(x1, y, a + 1), P(x1, y + 1.3, a + 1), P(x1, y + 1.3, a)], '#5b6684'); }
  line(...P(x0, h, z0), ...P(x1, h, z0), 'rgba(255,255,255,.55)', 1.5); return { x0: x0, x1: x1, k: k, h: h, z0: z0 };
}
function a65gamma(P, g, r, o) {                     // the vertical, the direction to the Sun and the arc between them, at the target
  o = o || {}; const c = P(0, 0, 0), a = a65PI / 2 - g * D2R, L = o.L || r * 1.9, pv = o.pv === undefined ? 1 : o.pv, ps = o.ps === undefined ? 1 : o.ps, pa = o.p === undefined ? 1 : o.p, S0 = a65pt(c, L, a);
  if (pa > 0) { a65wedge(c, r, a65PI / 2, a65PI / 2 - g * D2R * pa, C.c, 0.42); }
  if (pv > 0) line(c[0], c[1], c[0], c[1] - (o.V || r * 1.75) * pv, '#ffffff', 4.5, [13, 10]);
  if (ps > 0) { sunGlow(S0[0], S0[1], o.sr || 20, ps); const e = a65pt(c, 14, a), b = a65pt(c, L - 46, a); glowArrow(b[0], b[1], e[0], e[1], a65SUN, 6, ps); }
  if (pa > 0) a65arc(c, r, a65PI / 2, a65PI / 2 - g * D2R * pa, C.c, 7);
  a65target(c[0], c[1], o.tr || 17, C.c, 0.42); const m0 = a65pt(c, r + (o.off || 40), a65PI / 2 - g * D2R * 0.5), m1 = a65pt(c, r * 0.80, a65PI / 2 - g * D2R), sm = lin(g, 9, 7), m = [mixN(m1[0] + (o.z || 62) * 0.62, m0[0], sm), mixN(m1[1], m0[1], sm)]; if (pa > 0.6 && o.name !== 0) grp(lin(pa, 0.6, 0.3), () => a65let('g', m[0], m[1], o.z || 62)); return { c: c, S: S0, m: m };
}
function a65person(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s / 50, s / 50); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = 6.5; ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(-3, -17); ctx.lineTo(3, -17); ctx.lineTo(6, 0); ctx.stroke(); ctx.lineWidth = 11; ctx.beginPath(); ctx.moveTo(0, -19); ctx.lineTo(0, -29); ctx.stroke(); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-5, -30); ctx.lineTo(-11, -17); ctx.moveTo(5, -30); ctx.lineTo(11, -17); ctx.stroke(); dot(0, -43, 7, col); ctx.restore(); }

/* ------------------------------------------------------------------ S · title */
const a65lap = (t, w) => 0.6 + (w || 0.05) * t;
/* the satellite at the angle u of a drawn orbit, in the camera of the globe */
function a65onOrbit(g, u, q, o) {
  o = o || {}; const U = G3.unit(g.at(u)), F = G3.unit(g.vel(u)), Rr = G3.mul(g.h, -1), c = G3.unit(G3.add(g.V.cam, g.at(u), -1)), lo = (v) => [G3.dot(v, F), G3.dot(v, U), G3.dot(v, Rr)], p = g.P(g.at(u));
  const V = a65view({ cam: G3.mul(lo(c), 9), up: lo(g.V.up), fov: 34, sun: lo(g.s), dx: p.x - 640, dy: p.y - 360, scale: o.scale || 0.4, bloom: 0.2, shine: 0.4 }); a65sat(V, q || G3.att(0, 0, 0)); return { V: V, p: p };
}
function a65title(t) {
  skyBack(t, { key: 3 }); const g = a65space(640 + SX(268), 330, 138, 28, { el: 24, r: 1.5 }); a65globe(g, { spin: 0.012 * t }); a65shadow(g, 2.3, 0.7); const p = io(t, cue('s1', 0) - 0.3, 0.6), u = -0.95 + 0.04 * t;
  a65ring(g, { w: 3.5 + 3 * p, fill: 0.10 + 0.16 * p, dark: p }); const x1 = g.cx + 250, ph = io(t, 0.6, 1.2); grp(1 - lin(t, cue('s1', 1) - 0.4, 0.4), () => a65rays(x1 + 118, x1, [-96, -32, 32, 96].map((d) => g.cy + d), t, rgba(a65SUN, 0.95 * ph), 4.5));
  const S0 = a65onOrbit(g, u, null, { scale: 0.42 }), q = io(t, cue('s1', 1) - 0.25, 0.4); if (q > 0) a65hits(S0.V, G3.att(0, 0, 0), a65w0(g, u), q, t, { L: 2.2, w: 3.5 });
  const e = g.P(G3.unit(G3.add(G3.add(g.s, g.up, 1.15), g.c, 0.9))), r = io(t, cue('s1', 2) - 0.25, 0.4); if (r > 0) grp(r, () => { glowArrow(e.x + 108, e.y - 26, e.x + 14, e.y - 3, a65SUN, 5, r); pulse(e.x, e.y, t, C.c, 34); a65target(e.x, e.y, 14, C.c); });
}
const a65w0 = (g, u) => { const U = G3.unit(g.at(u)), F = G3.unit(g.vel(u)); return [G3.dot(g.s, F), -G3.dot(g.s, g.h), -G3.dot(g.s, U)]; };      // the Sun in the orbital frame of a drawn orbit
function a65titleTop(t) {
  const x = X(76), L = AL('left'); rise(t, 0.35, () => say(T('Chapter 6 · Topic 5 · Summary'), x, 118, 32, C.star, L, { ls: '0.06em' }));
  const a = HE ? 'זוויות שמש' : 'Sun angles and', b = HE ? 'ומצבי הכוון' : 'attitude modes'; rise(t, 0.5, () => { head(a, x, 204, 104, C.text, L); head(b, x, 298, 104, C.text, L); });
  rise(t, cue('s1', 0) - 2.0, () => a65say('Where does the Sun shine from?', x, 390, 540, 36, C.text, L));
  [['on the orbit', C.e], ['on the panels', C.star], ['on the target', C.c]].forEach(([s, col], i) => slide(t, cue('s1', i) - 0.2, () => { dot(X(88), 452 + i * 50, 8, col); say(T(s), X(112), 452 + i * 50, 38, col, L); }, -30));
}
const a65say = (s, x, y, max, size, col, al, o) => say(T(s), x, y, fitText(T(s), max, size), col, al, o);

/* ------------------------------------------------------------------ A · three questions, three angles */
function a65ask(t) {
  const w = chase({ lat: 24, lon: 8, hdg: 62, r: 1.2, u: 0.0075 * (t - S('a1')) + 0.05, cam: [4.0, 3.0, 5.2], fov: 40, sun: [0.75, 0.62, 0.30], dx: SX(170), dy: -66, sat: { scale: 0.74 } });
  const g = w.P(G3.unit(G3.add(w.T.S, w.T.m([-0.42, 0, -0.30])))), V = a65view({ cam: [4.0, 3.0, 5.2], fov: 40, scale: 0.74, dx: SX(170), dy: -66 }); return { g: g, V: V };
}
function a65askTop(t, st) {
  shade(0.35, 'start'); const c = cue('a1', 0) - 0.3; rise(t, c, () => { cmdCard(48, 40, 440, [1, 1, 1], null, { s: 0.84 }); }, 40);
  const B = st.V.orb([0, 0, -0.9]), n = st.V.orb([0.05, 2.7, 0.1]), k = [cue('a1', 1) - 0.85, cue('a1', 2) - 0.45, cue('a1', 3) - 0.95], z = 38;
  const ask = (i, s, x, y, tx, ty, col) => { const u = u01(t, k[i], 0.45); if (u <= 0) return; glowLine(x, y, x + (tx - x) * u, y + (ty - y) * u, rgba(col, 0.9), 3); dot(tx, ty, 6 * u, col); rise(t, k[i], () => a65pill(s, x, y, z, col), 14); };
  [C.e, C.star, C.c].forEach((col, i) => qm(X(96 + i * 74), 326, 72, col, lin(t, cue('a1', 0) + 1.75 + i * 0.18, 0.35) * (1 - lin(t, k[i] - 0.05, 0.25))));
  ask(0, 'in sunlight?', B.x + 6, 62, B.x, B.y - 14, C.e); ask(1, 'Sun on the panels?', n.x + SX(HE ? 0 : -30), 470, n.x, n.y, C.star); ask(2, 'target lit?', st.g.x + 180, Math.min(st.g.y - 4, 556), st.g.x, st.g.y, C.c);
  const u = u01(t, k[2], 0.45); if (u > 0) grp(u, () => { pulse(st.g.x, st.g.y, t, C.c, 40); a65target(st.g.x, st.g.y, 18, C.c, 0.6); });
}
/* the three pictures side by side; the one that is spoken about is wide. Used in a2 and a3 */
const a65N = { b: 28, g: 22, s: G3.unit([0.72, 0.22, -0.66]) };
function a65three(t) {
  const k = [0, 1, 2].map((i) => cue('a2', i) - 0.35), end = S('a3') - 0.15, act = k.map((q, i) => io(t, q, 0.7) * (1 - io(t, i < 2 ? k[i + 1] : end, 0.7))), on = act[0] + act[1] + act[2], wt = act.map((a) => 1 + 2.2 * a), sum = wt[0] + wt[1] + wt[2]; let x = 0; const st = [];
  ['b', 'a', 'g'].forEach((id, i) => {
    const w = W * wt[i] / sum, x0 = RX(x, w), cx = x0 + w / 2, sc = Math.pow(w / 787, 0.7), p = io(t, k[i] + 0.15, 1.1); x += w; st.push({ x0: x0, w: w, cx: cx, sc: sc, a: act[i], p: p });
    ctx.save(); ctx.beginPath(); ctx.rect(x0, 0, w, H); ctx.clip(); a65strip[id](t, cx, w, sc, p, act[i], st[i]); const dim = clamp(on) * (1 - act[i]); if (dim > 0.01) { ctx.fillStyle = 'rgba(3,6,18,' + (0.55 * dim).toFixed(3) + ')'; ctx.fillRect(x0, 0, w, H); } ctx.restore();
  });
  st.slice(1).forEach((s) => { const e = HE ? s.x0 + s.w : s.x0; line(e, 0, e, H, 'rgba(190,215,255,.55)', 2.5); }); return st;
}
const a65strip = {
  b(t, cx, w, sc, p, a, st) {
    skyBack(t, { key: 3 }); const g = a65space(cx - 70 * sc, 292, 122 * sc, a65N.b, { r: 1.5 }); a65globe(g); a65shadow(g, 3.4, 0.75); a65ring(g, { w: 5 * sc + 1.5, fill: 0.22, dark: 0.0 });
    const sx = Math.min(cx + w / 2 - 34, g.cx + 440 * sc), O = [g.cx, g.cy], e = g.P(G3.mul(g.p, 2.75)), e2 = g.P(G3.mul(g.p, 1.5)); line(e2.x, e2.y, e.x, e.y, C.b, 4.5, [12, 9]); a65fan(g.P, [0, 0, 0], g.p, g.s, 2.35, C.e, { p: p, w: 5 + 3 * sc }); glowArrow(sx, g.cy, g.cx + g.R + 4, g.cy, a65SUN, 4 + 3 * sc); sunGlow(sx, g.cy, 22 * sc + 4, 1);
    const m = g.P(G3.add(G3.mul(g.p, 2.86 * a65cos(0)), g.up, 0.0)), L = g.P(G3.add(G3.mul(g.p, 2.35 * 1.0), g.up, 0)); st.m = a65pt(O, 2.35 * g.R + 34 * sc + 14, -a65N.b / 2 * D2R); st.e = [e.x, e.y]; st.sun = [sx, g.cy]; if (p > 0.6) grp(lin(p, 0.6, 0.3), () => a65let('b', st.m[0], st.m[1], 40 + 34 * sc));
  },
  a(t, cx, w, sc, p, a, st) {
    skyBack(t, { key: 6 }); const c = cue('a3', 0) - 0.1, v = t - c, e = v > 0 ? Math.min(1, v / 0.5) : 0, pit = (12 + 32 * Math.sin(v * 1.35)) * e, q = G3.att(0, pit, 0), V = a65view({ cam: [3.8, 1.9, 7.2], fov: 34, scale: 0.92 * sc, dx: cx - 640 - 62 * sc, dy: -40, sun: a65w(a65N.s) }); a65sat(V, q, { shine: 0.25 });
    const m = a65alpha(V, q, a65N.s, { p: p, px: io(t, cue('a2', 1) + 1.3, 0.7), ps: 1, L: 2.5, LS: 2.75, r: 1.75, lr: 2.2, sw: 4 + 3.5 * sc, X: 26 + 16 * sc }); st.al = m.a; const o = V.orb(G3.mul(a65N.s, 3.05)); sunGlow(o.x, o.y, 18 * sc + 4, 1); st.m = [m.m.x, m.m.y]; st.n = V.orb(G3.mul(m.n, 1.6)); st.X = V.orb(G3.mul(m.n, 2.5)); if (p > 0.6) grp(lin(p, 0.6, 0.3), () => a65let('a', m.m.x, m.m.y, 40 + 34 * sc));
  },
  g(t, cx, w, sc, p, a, st) {
    const P = a65lens(cx + 6 * sc, 300 + 200 * sc, 24 * sc, { xv: cx + 60 * sc }); a65day(P, a65N.g); const r = a65gamma(P, a65N.g, 216 * sc, { p: p, pv: io(t, cue('a2', 2) + 1.6, 0.6), L: 372 * sc, V: 390 * sc, sr: 18 * sc + 5, off: 24 + 16 * sc, z: 40 + 34 * sc, tr: 12 + 8 * sc }); st.m = r.m; st.S = r.S; st.c = r.c; st.P = P;
  }
};
function a65threeTop(t, st) {
  const [b, a, g] = st, c = [0, 1, 2].map((i) => cue('a2', i)), nm = (s, x, y, col, q, al) => { if (q > 0) grp(clamp(q), () => say(T(s), x, y, 38, col, al || 'center', { shadow: 24 })); }, h = S('a3');
  st.forEach((s, i) => { const id = ['b', 'a', 'g'][i], u = u01(t, S('a2') + 0.35 + i * 0.22, 0.5) * (1 - lin(s.p, 0.35, 0.3)); if (u > 0) grp(u, () => a65sym(id, s.cx, 96, 54)); });
  nm('the Sun', Math.min(b.sun[0], b.x0 + b.w - 84), b.sun[1] - 56, a65SUN, b.a * lin(t, c[0] + 0.6, 0.3)); nm('orbit plane', b.e[0] - 150, b.e[1] + 34, C.b, b.a * lin(t, c[0] + 1.4, 0.3));
  nm("the panels' normal", Math.min(a.x0 + a.w - 196, a.n.x + 120), a.X.y + 58, C.b, a.a * lin(t, c[1] + 2.0, 0.3)); nm('the vertical', g.c[0] - 20, g.c[1] - 372, '#ffffff', g.a * lin(t, c[2] + 1.9, 0.3), 'right');
  // a3: whose angle is it? the satellite turns, and only alpha runs
  const v = [['b', a65N.b + '°', 'the orbit', cue('a3', 1), b], ['a', Math.round(a.al) + '°', 'the attitude', cue('a3', 0), a], ['g', a65N.g + '°', 'the ground', cue('a3', 2), g]];
  v.forEach(([id, val, own, k, s], i) => { const u = u01(t, h + 0.25 + i * 0.1, 0.45); if (u <= 0) return; grp(u, () => { const gr = ctx.createLinearGradient(0, 430, 0, 600); gr.addColorStop(0, 'rgba(3,6,18,0)'); gr.addColorStop(0.5, 'rgba(3,6,18,.78)'); gr.addColorStop(1, 'rgba(3,6,18,.9)'); ctx.fillStyle = gr; ctx.fillRect(s.x0 + 2, 430, s.w - 4, 290); a65read(id, val, s.cx, 508, 62, 'center', { full: '88°' }); });
    rise(t, k - 0.15, () => { const w = measure(T(own), F.SN(38)); if (id !== 'a') { a65lock(s.cx + SX(-w / 2 - 10), 572, 26, a65C[id]); say(T(own), s.cx + SX(18), 576, 38, C.text); } else { arcArrow(s.cx + SX(-w / 2 - 10), 576, 17, 17, -2.4, 2.2, C.star, 4.5, 1, (t - k) * 3); say(T(own), s.cx + SX(20), 576, 38, C.text); } }, 14); });
}

/* ------------------------------------------------------------------ B · beta */
function a65slow(t) {
  skyBack(t, { key: 3 }); const m = io(t, cue('b1', 0) - 0.3, cue('b1', 1) + 2.0 - cue('b1', 0)), b = 20 + 8 * m, ro = 2.2 * m, R = 126, g = a65space(500, 318, R, b, { r: 1.55, roll: ro, el: 11 }), P = g.P, spun = cue('b1', 1) + 1.9, v = Math.max(0, t - spun), e = lin(v, 0, 0.8);
  a65globe(g, { spin: 0.01 * (t - S('T1')) }); a65shadow(g, 3.6, 0.7); a65ring(g, { w: 5.5, fill: 0.22, dark: 0 }); const g0 = a65space(500, 318, R, 20, { r: 1.55, roll: 0, el: 11 }), far = (h, d) => h.P(G3.mul(d, 2.95));
  if (m > 0.03) { const a = far(g0, g0.p), c = far(g0, g0.s); line(500, 318, a.x, a.y, rgba(C.b, 0.35), 3, [5, 10]); line(500, 318, c.x, c.y, rgba(a65SUN, 0.35), 3, [5, 10]); }
  const e1 = far(g, g.p), e0 = P(G3.mul(g.p, 1.55)); line(e0.x, e0.y, e1.x, e1.y, C.b, 5, [13, 10]); const q = a65fan(P, [0, 0, 0], g.p, g.s, 2.55, C.e, { w: 8 }), sn = P(G3.mul(g.s, 4.9)), sh = P(G3.mul(g.s, 1.05)); glowArrow(sn.x, sn.y, sh.x, sh.y, a65SUN, 7); sunGlow(sn.x, sn.y, 26, 1); const l = a65pt([500, 318], 2.55 * R + 46, (ro - b / 2) * D2R); a65let('b', l[0], l[1], 78);
  a65onOrbit(g, -1.32, G3.att(150 * Math.sin(v * 1.1) * e, 95 * v * e, 60 * v * e), { scale: 0.5 }); return { b: b, sn: sn, e1: e1, spun: spun, m: m };
}
function a65slowTop(t, st) {
  const l = u01(t, cue('b1', 2) - 0.2, 0.4), a = 1 - lin(t, st.spun - 0.1, 0.4); rise(t, S('b1') - 0.1, () => { st.w = a65read('b', Math.round(st.b) + '°', 64, 92, 96, 'left'); }); if (l > 0) grp(l, () => { a65lock(64 + st.w + 50, 88, 46, C.e, l); say(T("doesn't move"), 64 + st.w + 96, 94, 44, C.text, 'left'); });
  if (a > 0) grp(a, () => { const p = lin(t, cue('b1', 0) - 0.2, 0.4), q = lin(t, cue('b1', 1) - 0.2, 0.4); if (p > 0) grp(p, () => { arcArrow(500, 318, st.sn.x - 500 + 46, st.sn.x - 500 + 46, 0.10, -0.10, a65SUN, 6, p); say(T('the Sun'), st.sn.x - 82, st.sn.y - 104, 38, a65SUN); say(T('moves slowly'), st.sn.x - 82, st.sn.y - 60, 30, C.text); }); if (q > 0) grp(q, () => { const an = Math.atan2(st.e1.y - 318, st.e1.x - 500), R = Math.hypot(st.e1.y - 318, st.e1.x - 500) + 20; arcArrow(500, 318, R, R, an - 0.10, an + 0.16, C.b, 6, q); say(T('orbit plane'), st.e1.x + 30, st.e1.y + 70, 38, C.b, 'left'); say(T('turns slowly'), st.e1.x + 30, st.e1.y + 114, 30, C.text, 'left'); }); });
  rise(t, st.spun, () => say(T('the satellite turns'), 330, 556, 36, C.star));
}
/* the graph of beta over 2027 with the band of no eclipse, and beside it the same day seen in space */
const a65G = { x: 40, y: 60, w: 812, h: 530, l: 92, r: 24, t: 74, b: 56 };
function a65box() { const x0 = RX(a65G.x, a65G.w), gx = x0 + a65G.l, gw = a65G.w - a65G.l - a65G.r, y0 = a65G.y + a65G.t, y1 = a65G.y + a65G.h - a65G.b, yc = (y0 + y1) / 2; return { x0: x0, gx: gx, gw: gw, y0: y0, y1: y1, X: (n) => gx + (n - 1) / 364 * gw, Y: (v) => yc - v / 90 * (y1 - y0) / 2 }; }
function a65plot(B, k, col, w, p, o) { o = o || {}; const c = a65curve(k), n = Math.round(364 * p); if (n < 1) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(2,5,14,.7)'; ctx.shadowBlur = 6 * K; if (o.dash) ctx.setLineDash(o.dash); ctx.beginPath(); for (let i = o.from || 0; i <= (o.to === undefined ? n : Math.min(n, o.to)); i++) ctx[i === (o.from || 0) ? 'moveTo' : 'lineTo'](B.X(i + 1), B.Y(c[i])); ctx.stroke(); ctx.restore(); }
function a65yearNow(t) {                            // which orbit, which day
  const at = (k, d) => { const c = a65curve(k), i = clamp(d - 1, 0, 364), f = Math.floor(i); return mixN(c[f], c[Math.min(364, f + 1)], i - f); };
  const m0 = cue('b2', 0) + 1.0, m1 = cue('b2', 1) + 0.2, z = cue('b2', 2), s0 = cue('b3', 0) - 0.3, d0 = cue('b4', 0) - 0.3;
  if (t < s0) { const d = 128 + 49 * io(t, m0, m1 - m0) + 11 * io(t, z - 1.7, 1.5); return { k: 'iss', d: d, b: at('iss', d), h: 420, on: lin(t, m0 - 0.4, 0.4) }; }
  if (t < d0) { const d = 39 + 115 * io(t, cue('b3', 1) - 0.1, 2.0); return { k: 'sso', d: d, b: at('sso', d), h: 786, on: lin(t, s0 + 1.0, 0.4) }; }
  const d = 59 + 113 * io(t, cue('b4', 1) - 1.5, 1.7); return { k: 'dd', d: d, b: at('dd', d), h: 693, on: lin(t, d0 + 0.8, 0.4) };
}
const a65OC = { iss: C.b, sso: C.a, dd: '#ffe27a' };
function a65graph(t) {
  skyBack(t, { key: 4 }); const N0 = a65yearNow(t), cx = X(1062), cy = 182, g = a65space(cx - 34, cy, 88, N0.b, { r: 1 + N0.h / 6371, el: 13 }), P = g.P; grp(io(t, S('b2') - 0.1, 0.6), () => {
    ctx.save(); const x0 = RX(870, 384); ctx.beginPath(); ctx.rect(x0, 0, 384, 372); ctx.clip(); a65globe(g); a65shadow(g, 1.95, 0.9); a65ring(g, { w: 5.5, fill: 0.16, back: 0.4 }); const e = P(G3.mul(g.p, 1.9)), e0 = P(G3.mul(g.p, 1.1)); line(e0.x, e0.y, e.x, e.y, C.b, 3.5, [9, 7]); a65fan(P, [0, 0, 0], g.p, g.s, 1.55, C.e, { w: 6 }); glowArrow(cx + 176, cy, g.cx + 94, cy, a65SUN, 6); sunGlow(cx + 178, cy, 15, 0.9);
    const u = 1.55 * t, q = P(g.at(u)); if (!q.hid) { const dk = a65dark(u, g.b, g.r); ctx.save(); ctx.shadowColor = dk ? C.e : C.star; ctx.shadowBlur = 16 * K; dot(q.x, q.y, 9, dk ? C.e : '#ffffff'); ctx.restore(); } ctx.restore(); });
  return { N: N0, cx: cx };
}
function a65graphTop(t, st) {
  const B = a65box(), N0 = st.N, c2 = [0, 1, 2].map((i) => cue('b2', i)), c3 = [0, 1, 2].map((i) => cue('b3', i)), c4 = [0, 1, 2].map((i) => cue('b4', i)), s3 = io(t, c3[0] - 0.3, 0.5), s4 = io(t, c4[0] - 0.3, 0.5), lim = mixN(a65lim(420), a65lim(693), s4), px = st.cx;
  glass(B.x0, a65G.y, a65G.w, a65G.h, { a: 0.80 }); const lit = Math.max(lin(t, c2[2] - 2.2, 0.4) * (0.35 + 0.65 * lin(t, c2[2] - 0.4, 0.4)) * (1 - 0.8 * s3), s4 * 0.8);
  ctx.save(); ctx.fillStyle = rgba(C.star, 0.05 + 0.16 * lit); ctx.fillRect(B.gx, B.y0, B.gw, B.Y(lim) - B.y0); ctx.fillRect(B.gx, B.Y(-lim), B.gw, B.y1 - B.Y(-lim)); ctx.restore();
  if (lit > 0.02) [1, -1].forEach((s) => line(B.gx, B.Y(s * lim), B.gx + B.gw, B.Y(s * lim), rgba(C.star, 0.8 * lit), 2.5, [10, 8]));
  [-90, -60, -30, 0, 30, 60, 90].forEach((v) => { line(B.gx, B.Y(v), B.gx + B.gw, B.Y(v), v ? 'rgba(255,255,255,.10)' : 'rgba(255,255,255,.45)', v ? 1.2 : 2); if (v % 60 === 0 || v === 0) say((v < 0 ? '−' : '') + Math.abs(v) + '°', B.gx - 12, B.Y(v), 26, C.ink2, 'right', { shadow: 0, w: 600 }); });
  [[1, HE ? 'ינואר' : 'Jan'], [91, HE ? 'אפריל' : 'Apr'], [182, HE ? 'יולי' : 'Jul'], [274, HE ? 'אוקטובר' : 'Oct']].forEach(([d, s]) => { line(B.X(d), B.y1, B.X(d), B.y1 + 8, C.ink2, 2); say(s, B.X(d) + 6, B.y1 + 28, 26, C.ink2, d === 1 ? 'left' : 'center', { shadow: 0, w: 600 }); });
  const nm = s4 > 0.5 ? 'dawn-dusk' : s3 > 0.5 ? '10:30 sun-synchronous' : 'space station', col = s4 > 0.5 ? a65OC.dd : s3 > 0.5 ? a65OC.sso : a65OC.iss, na = s4 > 0 && s4 < 1 ? Math.abs(s4 * 2 - 1) : s3 > 0 && s3 < 1 ? Math.abs(s3 * 2 - 1) : lin(t, c2[0] - 0.3, 0.4);
  a65let('b', B.x0 + 46, a65G.y + 40, 52); grp(na, () => say(T(nm), HE ? B.gx + B.gw : B.gx + 14, a65G.y + 40, 40, col, HE ? 'right' : 'left', { shadow: 0 }));
  grp(1 - 0.72 * s3, () => a65plot(B, 'iss', a65OC.iss, 5, io(t, c2[0] - 0.3, 1.5))); grp(1 - 0.72 * s4, () => a65plot(B, 'sso', a65OC.sso, 6.5, io(t, c3[0] - 0.2, 1.2))); const pd = io(t, c4[0] - 0.2, 1.2); a65plot(B, 'dd', a65OC.dd, 6.5, pd); const cd = a65curve('dd'), lo = cd.findIndex((v) => v < a65lim(693)), hi = 364 - cd.slice().reverse().findIndex((v) => v < a65lim(693)), jn = lin(t, c4[1] - 0.3, 0.5); if (jn > 0) grp(jn, () => a65plot(B, 'dd', C.e, 9, 1, { from: lo, to: hi }));
  // the station: one swing, 75 degrees, the band
  const a2 = 1 - lin(t, c3[0] - 0.4, 0.3); if (a2 > 0) grp(a2, () => {
    const w = io(t, c2[0] + 1.0, 0.7) * (1 - lin(t, c2[1] - 0.45, 0.3)); if (w > 0) grp(w, () => { const y = B.Y(-46), a = B.X(128), b = B.X(188), m = (a + b) / 2; [a, b].forEach((x) => line(x, B.Y(66), x, y + 12, 'rgba(255,255,255,.5)', 2, [5, 7])); glowArrow(m, y, a, y, C.text, 4, w); glowArrow(m, y, b, y, C.text, 4, w); const z = 34, W1 = measure(T('about 60 days'), F.SN(z)) + 24; rrect(m - W1 / 2, y + 16, W1, 48, 12); ctx.fillStyle = 'rgba(8,14,34,.86)'; ctx.fill(); say(T('about 60 days'), m, y + 41, z, C.text, 'center', { shadow: 0 }); });
    const s = lin(t, c2[1] - 0.2, 0.4); if (s > 0) grp(s * (1 - 0.6 * lin(t, c2[2] - 2.3, 0.3)), () => [[1, 188], [-1, 340]].forEach(([k, d]) => { const y = B.Y(75 * k); circle(B.X(d), B.Y(74.15 * k), 15, C.text, 4); const tx = B.X(d) + (k > 0 ? 26 : -26); rrect(k > 0 ? tx - 4 : tx - 92, y - 28 * (k > 0 ? 0.2 : 1.7), 96, 52, 10); ctx.fillStyle = 'rgba(8,14,34,.8)'; ctx.fill(); say((k < 0 ? '−' : '') + '75°', tx + (k > 0 ? 44 : -44), y + (k > 0 ? 20 : -22), 40, C.text, 'center', { shadow: 0 }); }));
    grp(lin(t, c2[2] - 2.2, 0.4), () => { const y = B.Y(lim) + 34; rrect(B.X(252), y - 26, 116, 52, 10); ctx.fillStyle = 'rgba(8,14,34,.86)'; ctx.fill(); say('69.7°', B.X(252) + 58, y + 1, 38, C.star, 'center', { shadow: 0 }); });
  });
  // 10:30
  const a3 = lin(t, c3[1] - 0.2, 0.4) * (1 - lin(t, c4[0] - 0.4, 0.3)); if (a3 > 0) grp(a3, () => [[154, 16.67, '17°', 1], [39, 27.24, '27°', -1]].forEach(([d, v, s, k], i) => grp(lin(t, c3[1] - 0.2 + i * 0.8, 0.3), () => { circle(B.X(d), B.Y(v), 14, C.text, 4); rrect(B.X(d) - 46, B.Y(v) + k * 44 - 26, 92, 52, 10); ctx.fillStyle = 'rgba(8,14,34,.86)'; ctx.fill(); say(s, B.X(d), B.Y(v) + k * 44 + 1, 42, C.a, 'center', { shadow: 0 }); })));
  // dawn-dusk
  if (s4 > 0.5) { const q = lin(t, c4[0] + 1.6, 0.4); grp(q, () => [[172, 58.4, '58°', 1], [59, 86.9, '87°', 0]].forEach(([d, v, s, k]) => { const lx = k ? B.X(d) + 78 : B.X(d); circle(B.X(d), B.Y(v), 14, C.text, 4); rrect(lx - 46, B.Y(v) + (k ? 6 : 20), 92, 52, 10); ctx.fillStyle = 'rgba(8,14,34,.86)'; ctx.fill(); say(s, lx, B.Y(v) + (k ? 33 : 47), 42, a65OC.dd, 'center', { shadow: 0 }); }));
    if (jn > 0) grp(jn, () => { const x = B.X(172), y = B.Y(-14); line(x, B.Y(56), x, y - 32, 'rgba(255,255,255,.7)', 2.5, [6, 7]); a65pill('21 June', x, y, 40, C.e, { txt: C.text }); }); }
  if (N0.on > 0) grp(N0.on, () => { const x = B.X(N0.d), y = B.Y(N0.b); ctx.save(); ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 14 * K; dot(x, y, 10, '#ffffff'); ctx.restore(); circle(x, y, 10, col, 4); });
  // the same day in space: beta and the lap
  const vis = io(t, S('b2') + 0.1, 0.5); grp(vis, () => { a65read('b', (N0.b < -0.5 ? '−' : '') + Math.round(Math.abs(N0.b)) + '°', px, 382, 60, 'center', { full: '88°', left: 1 }); const f = a65ecl(N0.h, N0.b), w = 360, x = px - w / 2, y = 422; rrect(x, y, w, 30, 15); ctx.save(); ctx.fillStyle = a65SUN; ctx.fill(); ctx.clip(); ctx.fillStyle = '#7f62c4'; ctx.fillRect(px - w * f / 2, y, w * f, 30); ctx.restore(); circle(px + SX(0) - w / 2 + ((1.55 * t / (2 * a65PI) + 0.0) % 1) * w, y + 15, 9, '#0a1022', 4);
    say(T('light'), x + 6, y + 56, 28, a65SUN, 'left', { shadow: 0 }); if (f > 0.02) say(T('shadow'), px, y + 56, 28, C.e, 'center', { shadow: 0 }); say(T('one lap'), x + w - 4, y + 56, 28, C.ink2, 'right', { shadow: 0, w: 600 }); });
  const big0 = (t0, t1, fn) => { if (t > t0 && t < t1) grp(Math.min(1, 1 - lin(t, t1 - 0.3, 0.3)), () => rise(t, t0, fn, 18)); };
  big0(c2[2] - 0.45, c3[0] - 0.2, () => a65say('no eclipse', px, 546, 350, 56, C.star)); big0(c3[2] - 0.3, c4[0] - 0.2, () => { say('34', px + (HE ? 116 : -116), 544, 92, C.e); const s = HE ? ['מתוך 100', 'דקות בצל'] : ['of 100 min', 'in shadow']; s.forEach((l, i) => say(l, px + (HE ? 58 : -58), 524 + i * 42, 32, C.text, HE ? 'right' : 'left')); });
  big0(c4[2] - 0.5, S('T2') + 0.5, () => { say('19', px + (HE ? 122 : -122), 544, 92, C.e); const s = HE ? ['דקות בצל,', 'לכל היותר'] : ['min in shadow', 'at most']; s.forEach((l, i) => say(l, px + (HE ? 58 : -58), 524 + i * 42, 32, C.text, HE ? 'right' : 'left')); });
}

/* ------------------------------------------------------------------ C · alpha and the panels */
/* A solar panel seen from its side, in true shape (the frame is the plane of alpha), with its width going away to the right and up. The Sun is far to the right.
   Returns the ends of the panel. o: {x1: where the light comes from, x0: how far the missed light goes, col} */
function a65panel(cx, cy, L, al, o) {
  o = o || {}; const s = L / 280, n = [a65cos(al), -a65sin(al)], d = [-a65sin(al), -a65cos(al)], A = [cx + d[0] * L / 2, cy + d[1] * L / 2], B = [cx - d[0] * L / 2, cy - d[1] * L / 2], e = [84 * s, -46 * s], x1 = o.x1, x0 = o.x0 === undefined ? 0 : o.x0, h = L / 2;
  const add = (p, q, k) => [p[0] + q[0] * (k === undefined ? 1 : k), p[1] + q[1] * (k === undefined ? 1 : k)];
  let G = ctx.createLinearGradient(x1, 0, x0, 0); G.addColorStop(0, 'rgba(255,233,189,.20)'); G.addColorStop(1, 'rgba(255,233,189,.10)'); ctx.fillStyle = G; ctx.fillRect(x0, cy - h, x1 - x0, 2 * h);                      // all the light that a panel facing the Sun would catch
  for (let i = 0; i < 9; i++) { const y = cy - h + (i + 0.5) * 2 * h / 9, hit = Math.abs(y - cy) < h * a65cos(al) - 0.5, xe = hit ? cx - (cy - y) * Math.tan(al * D2R) + 8 : x0 + 6; if (!hit) line(x1, y, xe, y, 'rgba(255,233,189,.38)', 2.5 * s + 0.6, [10, 9]); }
  if (o.shade !== 0) { ctx.save(); ctx.fillStyle = 'rgba(4,8,22,.62)'; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(x0, A[1]); ctx.lineTo(x0, B[1]); ctx.lineTo(B[0], B[1]); ctx.closePath(); ctx.fill(); ctx.restore(); }          // the panel's own shadow
  G = ctx.createLinearGradient(x1, 0, cx, 0); G.addColorStop(0, 'rgba(244,199,103,.42)'); G.addColorStop(1, 'rgba(255,214,120,.66)'); ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(x1, A[1]); ctx.lineTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.lineTo(x1, B[1]); ctx.closePath(); ctx.fill();
  const face = [A, add(A, e), add(B, e), B]; if (al < 89.5) { a65poly(face, '#aeb8c8'); const at = (u, v) => add(add(A, [B[0] - A[0], B[1] - A[1]], u), e, v); for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) a65poly([at((i + 0.07) / 8, (j + 0.07) / 3), at((i + 0.93) / 8, (j + 0.07) / 3), at((i + 0.93) / 8, (j + 0.93) / 3), at((i + 0.07) / 8, (j + 0.93) / 3)], mix('#142a63', '#3f74d6', 0.25 + 0.75 * a65cos(al))); }
  else a65poly([A, add(A, e), add(B, e), B], '#24375f'); const bk = add(A, n, -11 * s), bb = add(B, n, -11 * s); a65poly([A, B, bb, bk], '#dfe5ef'); line(A[0], A[1], B[0], B[1], C.text, 3);
  for (let i = 0; i < 9; i++) { const y = cy - h + (i + 0.5) * 2 * h / 9; if (Math.abs(y - cy) < h * a65cos(al) - 3) { const xe = cx - (cy - y) * Math.tan(al * D2R) + 7; if (x1 - 6 - xe > 20) glowArrow(x1 - 6, y, xe, y, a65SUN, 3 * s + 1); } }
  const N = add([cx, cy], n, 1.02 * L * 0.66); if (o.fan !== 0) { const r = L * 0.46; a65wedge([cx, cy], r, 0, al * D2R, C.star, 0.75); a65arc([cx, cy], r, 0, al * D2R, C.starHot, 5); } glowArrow(cx, cy, N[0], N[1], C.b, 6 * s + 1.5); const z = 34 * s + 8; say('X', N[0] + n[0] * z * 0.75, N[1] + n[1] * z * 0.75, z, C.b);
  if (al > 12 && o.fan !== 0) { const q = a65pt([cx, cy], L * 0.46 + 30 * s + 10, al / 2 * D2R); a65let('a', q[0], q[1], 46 * s + 16); } return { A: A, B: B };
}
function a65formula(x, y, z, p, o) {               // P = Pmax x cos(alpha), always left to right; p: how far each of the three terms is in
  o = o || {}; const f = a65gk(z), fs = '600 ' + z * 0.5 + 'px "Noto Sans Hebrew"', it = [['P', f, C.text, 0, 0], ['=', F.SN(z * 0.8), C.text, 0.26, 1], ['P', f, a65SUN, 0.26, 1], ['max', fs, a65SUN, 0.02, 1, 0.26], ['×', F.SN(z * 0.8), C.text, 0.24, 2], ['cos', '600 ' + z + 'px "STIX Two Text"', C.star, 0.24, 2], ['α', f, C.star, 0.14, 2]]; let q = x; const at = {};
  it.forEach(([s, font, col, g, k, dy], i) => { q += g * z; const w = measure(s, font); grp(clamp(p[k]), () => { ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.85)'; ctx.shadowBlur = 14 * K; text(s, q, y + (dy || 0) * z, col, font, 'left'); ctx.restore(); }); at[i] = [q, w]; q += w; }); at.w = q - x; return at;
}
const a65keys = (t, L) => { let v = L[0][1]; for (let i = 1; i < L.length; i++) v = mixN(v, L[i][1], io(t, L[i][0], L[i][2] || 0.9)); return v; };        // a value that goes from key to key: [start, value, time]
function a65beam(t) { skyBack(t, { key: 7 }); const c = [0, 1, 2].map((i) => cue('c1', i)), al = a65keys(t, [[0, 0], [c[0] - 0.5, 58, 1.2], [c[1] + 0.35, 0, 0.9], [c[2] - 0.25, 45, 0.9]]); a65panel(500, 386, 280, al, { x1: 1180, x0: 130 }); sunGlow(1206, 386, 30, 1); return { al: al }; }
function a65beamTop(t, st) {
  const c = [0, 1, 2].map((i) => cue('c1', i)), h = 140 * a65cos(st.al), pw = a65cos(st.al), a = lin(t, c[0] - 0.2, 0.4), x = 1010;
  grp(a, () => { glowArrow(x, 386, x, 386 - h, C.star, 6); glowArrow(x, 386, x, 386 + h, C.star, 6); [-1, 1].forEach((s) => line(x - 24, 386 + s * h, x + 24, 386 + s * h, C.star, 4)); const z = 34, s = T('the beam it catches'), w = measure(s, F.SN(z)) + 34; rrect(x - w / 2, 552, w, 54, 14); ctx.fillStyle = 'rgba(8,14,34,.86)'; ctx.fill(); say(s, x, 580, z, C.star, 'center', { shadow: 0 }); });
  const y0 = 246, H1 = 280, bx = 58; rise(t, S('c1') + 0.1, () => { rrect(bx, y0, 52, H1, 12); ctx.fillStyle = 'rgba(8,14,34,.9)'; ctx.fill(); ctx.strokeStyle = 'rgba(190,215,255,.5)'; ctx.lineWidth = 2; ctx.stroke(); ctx.save(); rrect(bx + 5, y0 + 5, 42, H1 - 10, 8); ctx.clip(); const G = ctx.createLinearGradient(0, y0, 0, y0 + H1); G.addColorStop(0, C.star); G.addColorStop(1, C.starDeep); ctx.fillStyle = G; ctx.fillRect(bx, y0 + 5 + (H1 - 10) * (1 - pw), 52, H1); ctx.restore(); say(T('power'), bx + 26, y0 + H1 + 34, 32, C.text); });
  const p = [lin(t, c[1] - 1.5, 0.4), lin(t, c[1] - 0.3, 0.4), lin(t, c[2] - 0.35, 0.4)], f = a65formula(640 - a65formula(0, 0, 96, [0, 0, 0]).w / 2, 78, 96, p), hd = lin(t, c[1] + 0.5, 0.4) * (1 - lin(t, c[2] - 0.4, 0.3)); if (hd > 0) grp(hd, () => say(T('Sun head-on'), f[2][0] + f[2][1], 158, 36, a65SUN));
}
/* power against alpha */
function a65cosAt(t) { const c = [0, 1, 2, 3].map((i) => cue('c2', i)), six = c[2] + 0.5 * (c[3] - c[2]); return { al: a65keys(t, [[0, 0], [c[0] - 0.35, 45, 0.9], [c[2] - 0.3, 30, 0.7], [six - 0.3, 60, 0.7], [c[3] - 0.5, 90, 0.7]]), six: six, c: c }; }
function a65cosG(t) { skyBack(t, { key: 7 }); const k = a65cosAt(t), x0 = RX(852, 388); glass(x0, 40, 388, 556, { a: 0.6 }); ctx.save(); rrect(x0 + 2, 42, 384, 330, 20); ctx.clip(); a65panel(x0 + 150, 222, 178, k.al, { x1: x0 + 378, x0: x0 + 4 }); ctx.restore(); return Object.assign(k, { x0: x0 }); }
function a65cosGTop(t, st) {
  const w0 = 790, x0 = RX(36, w0), y0 = 40, gx = x0 + 104, gw = w0 - 140, g0 = 118, g1 = 520, GX = (a) => gx + a / 90 * gw, GY = (p) => g1 - p * (g1 - g0), c = st.c, pc = a65cos(st.al); glass(x0, y0, w0, 556, { a: 0.8 });
  a65formula(gx + gw - a65formula(0, 0, 44, [0, 0, 0]).w, 80, 44, [1, 1, 1]); say(T('power'), x0 + 26, 80, 32, C.ink2, 'left', { shadow: 0 });
  [0, 0.5, 1].forEach((v) => { line(gx, GY(v), gx + gw, GY(v), v ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.5)', v ? 1.5 : 2.5); say(v * 100 + '%', gx - 12, GY(v), 28, C.ink2, 'right', { shadow: 0, w: 600 }); }); [0, 30, 45, 60, 90].forEach((a) => { line(GX(a), g1, GX(a), g1 + 9, C.ink2, 2.5); say(a + '°', GX(a), g1 + 36, 32, Math.abs(st.al - a) < 2 ? C.star : C.ink2, 'center', { shadow: 0 }); });
  const p = io(t, S('c2') - 0.1, 0.9), st0 = lin(t, c[0] + 1.5, 0.5), no = lin(t, c[1] - 0.1, 0.35), of = 1 - 0.65 * lin(t, c[2] - 0.3, 0.4); ctx.save(); ctx.beginPath(); ctx.moveTo(GX(0), GY(0)); for (let i = 0; i <= 90 * p; i++) ctx.lineTo(GX(i), GY(a65cos(i))); ctx.lineTo(GX(90 * p), GY(0)); ctx.closePath(); ctx.fillStyle = 'rgba(244,199,103,.10)'; ctx.fill(); ctx.strokeStyle = C.star; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 90 * p; i++) ctx[i ? 'lineTo' : 'moveTo'](GX(i), GY(a65cos(i))); ctx.stroke(); ctx.restore();
  if (st0 > 0) grp(of, () => { glowLine(GX(0), GY(1), GX(90), GY(0), C.d, 4, st0, [14, 11]); grp(lin(st0, 0.6, 0.4), () => { const x = GX(45), y = GY(0.5); dot(x, y, 10, C.d); const s = T('half?'), w = measure(s, F.SN(40)); say(s, x - 30 - w / 2, y + 40, 40, C.d); if (no > 0) strikeOut(x - 38 - w, x - 22, y + 42, no, C.d); }); });
  [[45, '71%', c[0] + 0.55, 58, -30], [30, '87%', c[2] + 0.25, 60, -28], [60, '50%', st.six + 0.25, 62, -24], [90, '0%', c[3] + 0.05, -10, -70]].forEach(([a, s, t0, dx, dy]) => { const u = u01(t, t0, 0.4); if (u <= 0) return; const x = GX(a), y = GY(a65cos(a)); line(x, y, x, g1, rgba(C.star, 0.5 * u), 2.5, [6, 7]); circle(x, y, 13 * u, C.starHot, 5); rise(t, t0, () => say(s, x + dx, y + dy, 46, C.star), 12); });
  dot(GX(st.al), GY(pc), 9, '#ffffff'); const px = st.x0 + 194; a65read('a', Math.round(st.al) + '°', px, 420, 60, 'center', { full: '88°' }); say(Math.round(pc * 100) + '%', px, 520, 104, C.star);
}
/* one lap of a satellite that keeps its camera on the nadir: the panels face forward */
const a65sunrise = 248 * D2R;                       // the end of the shadow for 500 km and beta 0, from noon
function a65lapU(t) { const a = cue('c3', 2) + 0.15, b = cue('c3', 3) - 0.25, w = (2 * a65PI - a65sunrise) / (b - a); return a65sunrise + (t - a) * w; }
function a65lapPic(t) {
  skyBack(t, { key: 5 }); const g = a65space(HE ? 880 : 372, 328, 152, 0, { el: 52, r: 1.0785, dec: 0, lon: 20 }), P = g.P, u = a65lapU(t); a65globe(g, { spin: 0.02 * (t - S('c3')) }); a65shadow(g, 1.9, 0.8); a65ring(g, { w: 5, fill: 0, back: 0.3 });
  const on = lin(t, cue('c3', 2) - 0.2, 0.5); if (on > 0) { const pts = []; for (let i = 0; i <= 40; i++) pts.push(P(g.at(mixN(a65sunrise, 2 * a65PI, i / 40)))); ctx.save(); ctx.globalAlpha *= on; ctx.strokeStyle = C.star; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.shadowColor = C.star; ctx.shadowBlur = 16 * K; ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.stroke(); ctx.restore(); }
  const sx = g.cx + 312; glowArrow(sx - 26, g.cy, g.cx + 222, g.cy, a65SUN, 6); sunGlow(sx, g.cy, 20, 1);
  const s = a65sunO(u, 0), S0 = a65onOrbit(g, u, null, { scale: 0.44 }), dk = a65dark(u, 0, 1.0785), m = a65alpha(S0.V, G3.att(0, 0, 0), s, { L: 2.7, LS: 2.7, r: 1.8, lr: 2.5, sw: 5, X: 30, ps: dk ? 0 : 1, al: dk ? 0.15 : 0.42, w: dk ? 2 : 6 }); if (!dk && m.a > 14) a65let('a', m.m.x, m.m.y, 44);
  return { a: m.a, dk: dk, u: u, g: g, pw: dk ? 0 : Math.max(0, a65cos(m.a)) };
}
function a65lapTop(t, st) {
  const c = [0, 1, 2, 3].map((i) => cue('c3', i)), w0 = 500, x0 = RX(748, w0), gx = x0 + 84, gw = w0 - 110, g0 = 216, g1 = 440, GX = (f) => gx + f * gw, GY = (p) => g1 - p * (g1 - g0), f = (((st.u / (2 * a65PI) + 0.5) % 1) + 1) % 1, px = x0 + w0 / 2;
  rise(t, S('c3') + 0.05, () => { a65read('a', Math.round(st.a) + '°', px, 94, 88, 'center', { full: '180°', left: 1, num: st.dk ? C.e : C.star }); }); if (st.dk) say(T('in shadow'), px, 156, 32, C.e);
  rise(t, c[1] - 0.6, () => {
    glass(x0, 184, w0, 404, { a: 0.82 }); const e0 = (112 - 90) / 360, sh = [(180 - 68) / 360, (180 + 68) / 360].map((v) => v - 0.5); ctx.fillStyle = 'rgba(127,98,196,.42)'; ctx.fillRect(GX(0), g0, 68 / 360 * gw, g1 - g0); ctx.fillRect(GX(1 - 68 / 360), g0, 68 / 360 * gw, g1 - g0);
    [0, 1].forEach((v) => { line(gx, GY(v), gx + gw, GY(v), v ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.5)', 2); say(v * 100 + '%', gx - 10, GY(v), 26, C.ink2, 'right', { shadow: 0, w: 600 }); });
    const on = lin(t, c[2] - 0.2, 0.5), ps = (v) => { const u = (v - 0.5) * 2 * a65PI, s = a65sunO(u, 0); return a65dark(u, 0, 1.0785) ? 0 : Math.max(0, s[0]); }, go = Math.min(1, Math.max(0, (st.u - (a65sunrise - 1.18682)) / (2 * a65PI))); ctx.save(); ctx.beginPath(); ctx.moveTo(GX(0), GY(0)); const N = 240; for (let i = 0; i <= N; i++) if (i / N <= go) ctx.lineTo(GX(i / N), GY(ps(i / N))); ctx.strokeStyle = C.star; ctx.lineWidth = 5; ctx.lineJoin = 'round'; if (go > 0.01) { ctx.stroke(); ctx.lineTo(GX(go), GY(0)); ctx.closePath(); ctx.fillStyle = 'rgba(244,199,103,.38)'; ctx.fill(); } ctx.restore();
    if (go > 0 && go < 1) dot(GX(go), GY(ps(go)), 10, '#ffffff');
    [['sunrise', 68 / 360, 'center'], ['noon', 0.5, 'center'], ['sunset', 0.75, 'center']].forEach(([s, v, al], i) => { const hot = i < 2 ? on : 0; line(GX(v), g1, GX(v), g1 + 8, C.ink2, 2); say(T(s), GX(v) + [0, -8, 16][i], g1 + 32, 29, mix(C.ink2, C.star, hot), al, { shadow: 0 }); });
    const av = lin(t, c[3] - 0.3, 0.4); if (av > 0) grp(av, () => { line(gx, GY(0.217), gx + gw, GY(0.217), C.text, 4, [12, 8]); }); rise(t, c[3] - 0.3, () => { say('22%', px + SX(-82), 538, 84, C.star); say(T('on average'), px + SX(12), 540, 38, C.text, AL('left')); }, 14); if (av <= 0) grp(1, () => say(T('power of the panel'), px, 540, 34, C.ink2, 'center', { shadow: 0 }));
  });
}
/* dawn-dusk: the Sun is at the left of the flight, almost square to the plane */
const a65dd = { b: 87, cam: [6.3, 2.5, -3.0], u: 0.4 };
function a65yaw(t) {
  const c = [0, 1, 2, 3].map((i) => cue('c4', i)), y = 270 * io(t, c[0] - 0.1, 3.0), s = a65sunO(a65dd.u, a65dd.b), sw = a65w(s), q = G3.att(0, 0, y), dx = 40, dy = -52, sc = 0.80, w = chase({ lat: 8, lon: 60, hdg: 352, r: 1.12, u: 0.0075 * (t - S('c4')), cam: a65dd.cam, fov: 40, sun: sw, sat: false }), V = a65view({ cam: a65dd.cam, fov: 40, scale: sc, dx: dx, dy: dy, sun: sw });
  const cm = io(t, c[3] - 0.5, 0.6), R = 3.35, ring = (a) => V.orb([R * Math.cos(a), R * Math.sin(a), 0.0]), arcY = (a0, a1, front) => { ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(2,5,14,.7)'; ctx.shadowBlur = 6 * K; let on = false; ctx.beginPath(); for (let i = 0; i <= 90; i++) { const a = a0 + (a1 - a0) * i / 90, e = ring(a), f = e.d < V.c.d; if (f !== front) { on = false; continue; } ctx[on ? 'lineTo' : 'moveTo'](e.x, e.y); on = true; } ctx.stroke(); ctx.restore(); }, ya = y * D2R, fo = 1 - lin(t, c[2] - 0.2, 0.5);
  if (y > 3 && fo > 0) grp(fo, () => arcY(0, ya, false)); if (cm > 0) { const a = V.orb([0, 0, 1.5]), L = 5.2, e = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => V.orb([i * 0.8, j * 0.8, 1.5 + (L - 1.5) * cm])); ctx.save(); ctx.globalCompositeOperation = 'lighter'; e.forEach((p, i) => { const n = e[(i + 1) % 4], G = ctx.createLinearGradient(a.x, a.y, (p.x + n.x) / 2, (p.y + n.y) / 2); G.addColorStop(0, 'rgba(160,215,255,.50)'); G.addColorStop(1, 'rgba(160,215,255,.05)'); ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(p.x, p.y); ctx.lineTo(n.x, n.y); ctx.closePath(); ctx.fill(); }); ctx.restore(); }
  a65sat(V, q, { shine: 0.5 }); if (y > 3 && fo > 0) grp(fo, () => { arcY(0, ya, true); const e = ring(ya), e0 = ring(ya - 0.12); const l = Math.hypot(e.x - e0.x, e.y - e0.y) || 1; glowArrow(e.x - (e.x - e0.x) / l * 24, e.y - (e.y - e0.y) / l * 24, e.x + (e.x - e0.x) / l * 8, e.y + (e.y - e0.y) / l * 8, C.a, 7); });
  const hit = io(t, c[1] - 0.3, 0.6); a65hits(V, q, s, hit, t, { L: 1.7, w: 4.5 }); const m = a65alpha(V, q, s, { L: 2.3, LS: 3.0, r: 1.6, lr: 2.05, sw: 7, X: 40 }), S0 = V.orb(G3.mul(s, 3.3)); sunGlow(S0.x, S0.y, 24, 1); if (m.a > 14) a65let('a', m.m.x, m.m.y, 60);
  return { V: V, a: m.a, y: y, pw: Math.max(0, a65cos(m.a)), nd: V.orb([0, 0, 3.4]) };
}
function a65yawTop(t, st) {
  const c = [0, 1, 2, 3].map((i) => cue('c4', i)), f = lin(t, c[0] - 0.3, 0.4); shade(0.4, HE ? 'end' : 'start');
  rise(t, S('c4') + 0.1, () => { const w = a65read('b', '87°', 56, 84, 66, 'left'); a65lock(56 + w + 36, 82, 32, C.e); }); rise(t, S('c4') + 0.25, () => a65read('a', Math.round(st.a) + '°', 56, 170, 88, 'left', { full: '180°', left: 1 }));
  if (f > 0) grp(f * (1 - lin(t, c[2] - 0.2, 0.4)), () => { say(T('yaw'), 56, 268, 40, C.a, 'left'); say(Math.round(st.y) + '°', 56, 326, 64, C.a, 'left'); });
  rise(t, c[2] - 0.3, () => { const u = io(t, c[2] - 0.2, 0.9); say('100%', 56, 300, 104, C.star, 'left'); say(T('all lap'), 56, 376, 40, C.text, 'left'); rrect(56, 412, 330, 32, 16); ctx.save(); ctx.fillStyle = 'rgba(8,14,34,.85)'; ctx.fill(); ctx.clip(); ctx.fillStyle = C.star; ctx.fillRect(56, 412, 330 * u, 32); ctx.restore(); });
  rise(t, c[3] - 0.35, () => say(T('the camera: nadir'), HE ? 56 : 56, 516, 40, '#a9dcff', 'left'));
}
/* beta and alpha side by side once more: one holds, one runs */
function a65two(t) {
  const c = [cue('c5', 0), cue('c5', 1)], w = 640, r = [RX(0, w), RX(w, w)], v = t - S('c5') + 0.4;
  ctx.save(); ctx.beginPath(); ctx.rect(r[0], 0, w, H); ctx.clip(); skyBack(t, { key: 3 }); const g = a65space(r[0] + 268, 270, 98, 87, { r: 1.12, el: 13 }); a65globe(g); a65shadow(g, 2.4, 0.7); a65ring(g, { w: 6, fill: 0.2 }); const e = g.P(G3.mul(g.p, 1.95)), e0 = g.P(G3.mul(g.p, 1.12)); line(e0.x, e0.y, e.x, e.y, C.b, 4.5, [12, 9]); a65fan(g.P, [0, 0, 0], g.p, g.s, 1.6, C.e, { w: 8 }); glowArrow(r[0] + 560, g.cy, g.cx + 104, g.cy, a65SUN, 6); sunGlow(r[0] + 572, g.cy, 20, 1); const l = a65pt([g.cx, g.cy], 98 * 1.6 + 38, -43 * D2R); a65let('b', l[0], l[1], 66); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(r[1], 0, w, H); ctx.clip(); skyBack(t, { key: 6 }); const s = G3.unit([0.72, 0.22, -0.66]), q = G3.att(16 * Math.sin(v * 1.1), 4 + 36 * Math.sin(v * 1.5), 18 * Math.sin(v * 0.9)), V = a65view({ cam: [3.8, 1.9, 7.2], fov: 34, scale: 0.72, dx: r[1] + 280 - 640, dy: -66, sun: a65w(s) }); a65sat(V, q, { shine: 0.25 }); const m = a65alpha(V, q, s, { L: 2.5, LS: 2.8, r: 1.75, lr: 2.25, sw: 6, X: 38 }), o = V.orb(G3.mul(s, 3.05)); sunGlow(o.x, o.y, 18, 1); if (m.a > 10) a65let('a', m.m.x, m.m.y, 62); ctx.restore();
  line(640, 0, 640, H, 'rgba(190,215,255,.55)', 2.5); return { a: m.a, x: [r[0] + 320, r[1] + 320], c: c };
}
function a65twoTop(t, st) {
  const p = [lin(t, st.c[0] - 0.25, 0.35), lin(t, st.c[1] - 0.25, 0.35)], [b, a] = st.x, k = 1 + 0.10 * Math.sin(clamp((t - st.c[1] + 0.2) / 0.6) * a65PI); a65read('b', '87°', b, 498, 84, 'center');
  ctx.save(); ctx.translate(a, 498); ctx.scale(k, k); a65read('a', Math.round(st.a) + '°', 0, 0, 84, 'center', { full: '88°' }); ctx.restore();
  if (p[0] > 0) grp(p[0], () => { const z = 40, w1 = measure(T('always the same'), F.SN(z)); a65lock(b + SX(-w1 / 2 - 14), 570, 30, C.e, p[0]); say(T('always the same'), b + SX(18), 574, z, C.text); }); if (p[1] > 0) grp(p[1], () => say(T('only this one'), a, 574, 40, C.star));
}

/* ------------------------------------------------------------------ D · gamma */
function a65gamAt(t) {                             // the angle of the Sun from the vertical, and what it stands for
  const a = cue('d1', 0), b = cue('d1', 1), f = (k) => a + (b - a) * k, e = 0.7 * (b - a) / 3.4;
  return a65keys(t, [[0, 30], [f(0.24), 64, e], [f(0.52), 42, e], [f(0.74), 14, e * 0.8], [b - 0.45, 21.65, 0.6], [cue('d2', 0) - 1.0, 8.64, 1.1], [S('d3'), 8.64, 0.1], [cue('d3', 2) - 0.1, 55.52, 1.3]]);
}
const a65Dx = 690, a65Dgy = 516, a65DS = 27;
function a65shad(t) {
  const g = a65gamAt(t), P = a65lens(a65Dx, a65Dgy, a65DS, { xv: a65Dx + 130 }), B = a65day(P, g), d = S('d1'), r = a65gamma(P, g, 236, { p: io(t, cue('d1', 0) - 0.45, 0.7), pv: io(t, d + 0.15, 0.6), L: 404, V: 446, sr: 24, z: 74, off: 46, tr: 20 }); return { g: g, P: P, B: B, r: r };
}
function a65dimH(x0, x1, y, col, p) { const m = (x0 + x1) / 2; glowArrow(m, y, mixN(m, x0, p), y, col, 5); glowArrow(m, y, mixN(m, x1, p), y, col, 5); [x0, x1].forEach((x) => line(x, y - 16, x, y + 16, col, 3.5)); }
function a65dimV(x, y0, y1, col, p) { const m = (y0 + y1) / 2; glowArrow(x, m, x, mixN(m, y0, p), col, 5); glowArrow(x, m, x, mixN(m, y1, p), col, 5); [y0, y1].forEach((y) => line(x - 16, y, x + 16, y, col, 3.5)); }
function a65img(x, y, w, h, g, p) {                 // the same building from straight above: what the camera brings home. 8 px to a metre
  if (p <= 0) return; grp(p, () => { const s = 10.5, k = Math.tan(g * D2R) * 10 * s, bw = 6 * s, bd = 7 * s, x1 = x + w - 26, cy = y + h / 2; ctx.save(); ctx.shadowColor = 'rgba(0,3,12,.6)'; ctx.shadowBlur = 24 * K; ctx.fillStyle = '#7c8ca2'; ctx.fillRect(x, y, w, h); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); for (let i = 0; i < 40; i++) { line(x1 - i * s, y, x1 - i * s, y + h, 'rgba(255,255,255,.08)', 1); line(x, cy - bd / 2 + (i - 14) * s, x + w, cy - bd / 2 + (i - 14) * s, 'rgba(255,255,255,.08)', 1); }
    ctx.fillStyle = 'rgba(8,11,32,.78)'; ctx.fillRect(x1 - bw - k, cy - bd / 2, bw + k, bd); ctx.fillStyle = '#ffeccb'; ctx.fillRect(x1 - bw, cy - bd / 2, bw, bd); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.strokeRect(x1 - bw, cy - bd / 2, bw, bd); ctx.restore(); ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 5; [[0, 0, 1, 1], [1, 0, -1, 1], [0, 1, 1, -1], [1, 1, -1, -1]].forEach(([i, j, a, b]) => { const X0 = x + i * w, Y0 = y + j * h; ctx.beginPath(); ctx.moveTo(X0 + a * 26, Y0); ctx.lineTo(X0, Y0); ctx.lineTo(X0, Y0 + b * 26); ctx.stroke(); }); ctx.restore(); say(T('in the image'), x + w / 2, y - 26, 32, C.text); });
}
function a65shadHud(t, st, o) {                     // the number, the moment, the building and its shadow
  const x = 52, B = st.B, P = st.P, val = st.g.toFixed(1) + '°'; if (o.n > 0) grp(o.n, () => a65read('g', val, x, 88, 92, 'left', { full: '88.8°', left: 1 })); if (o.when) rise(t, o.t0, () => { const w = measure(T(o.when), F.SN(38)) + 40; glass(x, 156, w, 62, { a: 0.8, r: 18 }); say(T(o.when), x + w / 2, 188, 38, C.text, 'center', { shadow: 0 }); if (o.ta) say(T('Tel Aviv'), x + 4, 252, 34, C.text, 'left'); }, 12);
  if (o.h > 0) { const a = P(B.x0, 0, B.z0), b = P(B.x0, 10, B.z0); grp(o.h, () => { a65dimV(a[0] - 26, a[1], b[1], C.text, 1); say(T('10 m'), a[0] - 90, (a[1] + b[1]) / 2 - 20, 44, C.text); }); }
  if (o.s > 0) { const a = P(B.x0, 0, B.z0), y = a[1] + 26, xe = P(B.x0 - B.k, 0, B.z0)[0]; grp(o.s, () => { a65dimH(xe, a[0], y, C.starHot, 1); const w = measure(T(o.sl), F.SN(64)), xm = Math.min((xe + a[0]) / 2, a[0] - 20); const lx = B.k > 8 ? xm : xe - 24 - w / 2; if (B.k > 8) { say(T(o.sl), lx, y - 126, 76, C.starHot); } else say(T(o.sl), lx, y - 16, 64, C.starHot); }); }
}
function a65d1Top(t, st) {
  const c = [0, 1, 2, 3].map((i) => cue('d1', i)), f = (k) => c[0] + (c[1] - c[0]) * k, out = 1 - lin(t, c[1] - 0.45, 0.3);
  if (out > 0) grp(out, () => ['hour', 'season', 'latitude'].forEach((s, i) => rise(t, f([0.22, 0.5, 0.72][i]), () => say(T(s), 56, 172 + i * 56, 46, C.text, 'left'), 14)));
  a65shadHud(t, st, { n: lin(t, c[0] - 0.1, 0.4), when: t > c[1] - 0.3 ? '21 June, 10:30' : null, t0: c[1] - 0.2, ta: 1, h: lin(t, c[3] - 0.35, 0.4), s: lin(t, c[3] + 0.75, 0.4), sl: '4 m' }); a65img(1000, 402, 226, 182, st.g, lin(t, c[3] + 0.9, 0.5));
}
function a65d2Top(t, st) {
  const c = [0, 1].map((i) => cue('d2', i)); a65shadHud(t, st, { n: 1, when: '21 June, noon', t0: S('d2') - 0.05, ta: 1, h: 1 - lin(t, S('d2') + 0.1, 0.3), s: lin(t, c[0] + 0.3, 0.4), sl: '1.5 m' }); a65img(1000, 402, 226, 182, st.g, 1);
  rise(t, c[1] - 0.25, () => { const y = a65Dgy - 446; say(T('never zero'), a65Dx + 150, 286, fitText(T('never zero'), 380, 56), C.c, 'left'); }); const f = lin(t, c[1] - 0.25, 0.3); if (f > 0) { const b = Math.sin((t - c[1]) * 7) * 0.5 + 0.5; ctx.save(); ctx.globalAlpha *= f * (0.35 + 0.5 * b); a65arc([a65Dx, a65Dgy], 262, a65PI / 2, a65PI / 2 - st.g * D2R, '#ffffff', 5); ctx.restore(); }
}
function a65decTop(t, st) { const c = cue('d3', 2), s = cue('d3', 3); a65shadHud(t, st, { n: 1, when: 'December, noon', t0: c - 0.25, ta: 0, h: 0, s: lin(t, s - 0.4, 0.4), sl: '14.6 m' }); a65img(970, 402, 256, 182, st.g, lin(t, c + 0.4, 0.5)); }
/* the Earth from the side at noon in Tel Aviv: the city is on the right edge, and the Sun is in the plane of the frame, so every angle is a true one */
const a65W = { cx: 316, cy: 336, R: 186 }, a65phi = a65T;
function a65lat(t, dec, o) {
  skyBack(t, { key: 8 }); const L0 = (34.78 - 90) * D2R, E1 = G3.ll(0, 34.78), s = G3.add(G3.mul(E1, a65cos(dec)), [0, 1, 0], a65sin(dec)), D = 14, V = { cam: [D * Math.cos(L0), 0, -D * Math.sin(L0)], up: [0, 1, 0], fov: a65fov(D, a65W.R), dx: a65W.cx - 640, dy: a65W.cy - 360 }; G3.earth(Object.assign({ sun: s, sky: false, bloom: 0.2 }, V)); const c = [a65W.cx, a65W.cy], R = a65W.R;
  if (o.band > 0) { const h = R * a65sin(23.44); ctx.save(); ctx.globalAlpha *= o.band; ctx.beginPath(); ctx.arc(c[0], c[1], R, 0, 7); ctx.clip(); ctx.fillStyle = 'rgba(255,214,120,.34)'; ctx.fillRect(c[0] - R, c[1] - h, 2 * R, 2 * h); ctx.restore(); grp(o.band, () => [1, -1].forEach((k) => { const w = R * a65cos(23.44); line(c[0] - w, c[1] - k * h, c[0] + w, c[1] - k * h, a65SUN, 4); })); a65arc(c, R + 7, -23.44 * D2R * o.band, 23.44 * D2R * o.band, a65SUN, 8); }
  const eq = o.eq === undefined ? 1 : o.eq; if (eq > 0) grp(eq, () => { line(c[0], c[1], c[0] + R * 1.45, c[1], C.a, 4, [11, 9]); });
  return { c: c, R: R, dec: dec };
}
function a65sunRay(st, dec, L, p, gap) {                 // the Sun's light from far away along the declination, to the place under it
  const c = st.c, S0 = a65pt(c, L, dec * D2R), e = a65pt(c, st.R + (gap || 6), dec * D2R), b = a65pt(c, L - 34, dec * D2R); glowArrow(b[0], b[1], e[0], e[1], a65SUN, 6, p); sunGlow(S0[0], S0[1], 24, 1); return S0;
}
function a65ta(st, col, o) { o = o || {}; const p = a65pt(st.c, st.R, a65phi * D2R), q = a65pt(st.c, st.R + (o.L || 210), a65phi * D2R); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(a65PI / 2 - a65phi * D2R); a65person(0, 0, 44, col); ctx.restore(); if (o.v !== 0) line(...a65pt(st.c, st.R + 54, a65phi * D2R), ...q, '#ffffff', 4.5, [12, 9]); return p; }
function a65diff(t) {
  const st = a65lat(t, 23.44, {}), c = [2, 3].map((i) => cue('d2', i)), ph = io(t, c[0] - 0.5, 0.7), de = io(t, c[1] - 0.5, 0.7); a65sunRay(st, 23.44, 560, 1); const p = a65ta(st, C.c), z = st.c;
  if (ph > 0) { line(z[0], z[1], ...a65pt(z, st.R, a65phi * D2R * 1), 'rgba(255,255,255,.75)', 3.5); a65arc(z, 116, 0, a65phi * D2R * ph, C.a, 7); if (ph > 0.8) { a65wedge(z, 116, 0, a65phi * D2R, C.a, 0.25 * ph); } } if (de > 0) { line(z[0], z[1], ...a65pt(z, st.R, 23.44 * D2R), a65SUN, 3.5); a65arc(z, 80, 0, 23.44 * D2R * de, a65SUN, 7); }
  // gamma at Tel Aviv: between its vertical and light that is parallel to the Sun's
  const r = 190, a = a65phi * D2R, b = 23.44 * D2R, s0 = a65pt(p, 330, b), s1 = a65pt(p, 10, b); glowArrow(s0[0], s0[1], s1[0], s1[1], a65SUN, 4.5); a65wedge(p, r, b, a, C.c, 0.5); a65arc(p, r, b, a, C.c, 7); const m = a65pt(p, r + 40, (a + b) / 2 + 0.01); return { c: z, R: st.R, m: m, ph: ph, de: de, p: p, cc: c };
}
function a65diffTop(t, st) {
  const x = 922, z = 76, c = st.cc, p = [1, st.ph, st.de]; let q = x; const put = (s, f, col, k, g) => { const w = measure(s, f); grp(clamp(k), () => { ctx.save(); ctx.shadowColor = 'rgba(2,5,14,.85)'; ctx.shadowBlur = 14 * K; text(s, q + g, 96, col, f, 'left'); ctx.restore(); }); q += w + g; };
  put('γ', a65gk(z * 1.15), C.c, 1, 0); put('=', F.SN(z * 0.72), C.text, 1, 16); put('φ', a65gk(z * 1.15), C.a, p[1], 16); put('−', F.SN(z * 0.72), C.text, p[2], 16); put('δ', a65gk(z * 1.15), a65SUN, p[2], 16);
  const row = (k, y, nm, v, col) => grp(k, () => { say(T(nm), x, y, fitText(T(nm), 330, 34), col, 'left'); say(v, x, y + 50, 54, C.text, 'left'); }); row(p[1], 214, 'latitude', '32.08°', C.a); row(p[2], 330, "Sun's declination", '23.44°', a65SUN);
  const e = lin(t, c[1] + 1.1, 0.4); if (e > 0) grp(e, () => { line(x, 420, x + 300, 420, 'rgba(255,255,255,.5)', 2.5); a65read('g', '8.6°', x, 480, 84, 'left'); });
  say(T('Tel Aviv'), st.p[0] - 6, st.p[1] - 92, 36, C.c); a65let('g', st.m[0] + 8, st.m[1], 54); const o = lin(t, c[1] + 0.9, 0.4); if (o > 0) grp(o, () => { const q0 = a65pt(st.c, st.R, 23.44 * D2R); dot(q0[0], q0[1], 11, a65SUN); circle(q0[0], q0[1], 20, a65SUN, 4); const s = T('the Sun is overhead here'), w = measure(s, F.SN(32)); glowLine(q0[0] + 8, q0[1] + 20, 590, 466, a65SUN, 3); say(s, 508, 492, fitText(s, 360, 34), a65SUN, 'left'); });
  say(T('equator'), st.c[0] + st.R + 92, st.c[1] + 26, 28, C.a, 'left');
}
function a65band(t) {
  const c = [0, 1].map((i) => cue('d3', i)), v = t - (c[0] + 1.0), sw = v > 0 ? lin(v, 0, 0.6) : 0, dec = 23.44 * (1 - sw + sw * Math.cos(Math.max(0, v - 0.3) * 1.55)), st = a65lat(t, dec, { band: io(t, c[0] + 0.7, 0.8), eq: 0.8 }); st.S = a65sunRay(st, dec, 505, 1); st.p = a65ta(st, C.c); st.d = dec; return st;
}
function a65key(x, y, t) { const b = 0.5 + 0.5 * Math.sin(t * 5); ctx.save(); ctx.fillStyle = `rgba(255,214,120,${0.34 + 0.3 * b})`; ctx.fillRect(x, y - 24, 60, 48); ctx.restore(); line(x, y - 24, x + 60, y - 24, a65SUN, 4); line(x, y + 24, x + 60, y + 24, a65SUN, 4); }   // the band's own colour, beside the words
function a65bandTop(t, st) {
  const c = [0, 1].map((i) => cue('d3', i)), x = 922; say(T('Tel Aviv'), st.p[0] - 6, st.p[1] - 92, 36, C.c); const h = st.R * a65sin(23.44), u = lin(t, c[0] + 0.9, 0.4), w = st.R * a65cos(23.44);
  rise(t, c[0] - 0.3, () => { say(T('Tel Aviv'), x, 100, 38, C.c, 'left'); say('32°', x, 166, 84, C.c, 'left'); }); if (u > 0) grp(u, () => { say('23.44°', st.c[0] - w - 14 + 2, st.c[1] - h - 4, 34, a65SUN, 'right'); say('23.44°', st.c[0] - w - 14 + 2, st.c[1] + h + 4, 34, a65SUN, 'right'); a65key(x, 288, t); const L = fitLines(T('the Sun is overhead here'), F.SN(33), 236); L.forEach((l, i) => say(l, x + 78, 288 + (i - (L.length - 1) / 2) * 42, 33, a65SUN, 'left')); });
  rise(t, c[1] - 0.25, () => { say(T('Tel Aviv'), x, 418, 38, C.c, 'left'); say(T('never'), x, 480, 72, C.text, 'left'); });
}
function a65book(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; [-1, 1].forEach((k) => { ctx.beginPath(); ctx.moveTo(0, -16); ctx.quadraticCurveTo(k * 12, -24, k * 28, -18); ctx.lineTo(k * 28, 16); ctx.quadraticCurveTo(k * 12, 10, 0, 18); ctx.closePath(); ctx.fillStyle = rgba(col, 0.22); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke(); }); ctx.restore(); }
function a65only(t) { const dec = 23.44 * Math.sin((t - S('d4')) * 0.8 + 1.2), st = a65lat(t, dec, { band: io(t, cue('d4', 1) - 0.35, 0.6), eq: 0 }); st.S = a65sunRay(st, dec, 450, 1, 58); st.p = a65ta(st, C.c); const q = a65pt(st.c, st.R, dec * D2R); ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(a65PI / 2 - dec * D2R); a65person(0, 0, 40, '#ffffff'); ctx.restore(); return st; }
function a65onlyTop(t, st) {
  const c = [0, 1, 2].map((i) => cue('d4', i)), w0 = 410, x0 = 830; rise(t, c[0] - 0.25, () => { glass(x0, 48, w0, 158, { a: 0.86, edge: hx(C.ink2, '88') }); a65book(x0 + (HE ? w0 - 58 : 58), 126, 1.15, C.ink2); const xs = x0 + (HE ? w0 - 108 : 108), al = HE ? 'right' : 'left', z = 42, e1 = '= 0', nn = T('at noon'), f = F.SN(z), wg = measure('γ', a65gk(54)) + 12, w1 = measure(e1, f), w2 = measure(nn, f), W = wg + w1 + 14 + w2, sc = Math.min(1, 280 / W); say(T('COURSE BOOK'), xs, 90, 28, C.ink2, al, { ls: '0.1em', shadow: 0 });
    ctx.save(); ctx.translate(HE ? xs - W * sc : xs, 148); ctx.scale(sc, sc); text('γ', 0, 0, C.c, a65gk(54), 'left'); text(e1, wg, 0, C.text, f, 'left'); text(nn, HE ? W : wg + w1 + 14, 0, C.text, f, HE ? 'right' : 'left'); ctx.restore(); strikeOut(HE ? xs - W * sc - 8 : xs - 8, HE ? xs + 8 : xs + W * sc + 8, 150, lin(t, c[2] - 0.35, 0.3), C.d); });
  rise(t, c[1] - 0.3, () => { const x = 860; a65key(x, 306, t); say(T('only here'), x + 80, 306, 52, a65SUN, 'left'); }); const h = st.R * a65sin(23.44), w = st.R * a65cos(23.44), u = lin(t, c[1] + 0.7, 0.4); if (u > 0) grp(u, () => { say('23.44°', st.c[0] - w - 12, st.c[1] - h - 4, 34, a65SUN, 'right'); say('23.44°', st.c[0] - w - 12, st.c[1] + h + 4, 34, a65SUN, 'right'); });
  say(T('Tel Aviv'), st.p[0] - 6, st.p[1] - 92, 36, C.c); rise(t, c[2] - 1.3, () => { say(T('Tel Aviv'), 860, 430, 38, C.c, 'left'); }); rise(t, c[2] - 0.3, () => say(T('never'), 860, 498, 84, C.text, 'left'));
}

/* ------------------------------------------------------------------ E · the attitude modes at beta 20 degrees */
const a65M = { u: -48 * D2R, b: 20, cam: [3.7, 2.3, -6.4], pw: { imaging: 0.209, sun: 0.631, drag: 0.216, cruise: 0.631 }, dr: { imaging: 1, sun: 0.598, drag: 0, cruise: 0.418 } }, a65AIR = C.d, a65CAM = '#a9dcff';
function a65cone(V, q, L, p, col) {                 // what the camera sees: a beam along the body's Z
  if (p <= 0) return; const f = (v) => V.orb(a65q(q, v)), a = f([0, 0, 1.5]), w = L * 0.17, e = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => f([i * w, j * w, 1.5 + (L - 1.5) * p])); ctx.save(); ctx.globalCompositeOperation = 'lighter'; e.forEach((k, i) => { const n = e[(i + 1) % 4], G = ctx.createLinearGradient(a.x, a.y, (k.x + n.x) / 2, (k.y + n.y) / 2); G.addColorStop(0, rgba(col || a65CAM, 0.55)); G.addColorStop(1, rgba(col || a65CAM, 0.04)); ctx.fillStyle = G; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(k.x, k.y); ctx.lineTo(n.x, n.y); ctx.closePath(); ctx.fill(); }); ctx.restore();
}
/* the thin air: streams along the flight line. A stream that meets a panel or the body stops there; the others pass. part: 'far' | 'near' of the satellite */
const a65flow = (() => { const L = []; [-2.75, -2.05, -1.3, 1.3, 2.05, 2.75].forEach((y) => [-0.42, 0.02, 0.44].forEach((z, i) => L.push([y, z, ((y * 7.3 + z * 3.1 + i * 0.37) % 1 + 1) % 1]))); [[0, -0.4], [0, 0.3]].forEach(([y, z]) => L.push([y, z, 0.4])); return L; })();
function a65air(V, q, t, p, part) {
  if (p <= 0) return 0; const iq = q.clone().invert(), n = a65q(q, [1, 0, 0]); let hits = 0; a65flow.forEach(([y, z, ph], i) => {
    let xs = -4.2, hit = false; if (Math.abs(n[0]) > 0.06) { const x = -(n[1] * y + n[2] * z) / n[0], b = a65q(iq, [x, y, z]); if (Math.abs(b[1]) > 0.55 && Math.abs(b[1]) < 3.14 && Math.abs(b[2]) < 0.60) { xs = x; hit = true; } } if (Math.abs(y) < 0.4) { xs = 0.62; hit = true; } if (hit) hits++;
    const x0 = 4.6, a = V.orb([x0, y, z]), m = V.orb([Math.max(xs, -4.2) + (hit ? 0.06 : 0), y, z]), far = V.orb([hit ? xs : 0, y, z]).d > V.c.d; if ((part === 'far') !== far && part) return; const x1 = mixN(x0, hit ? xs + 0.06 : -4.2, clamp(p * 1.3)), e = V.orb([x1, y, z]); ctx.save(); ctx.globalAlpha *= clamp(p * 2);
    const G = ctx.createLinearGradient(a.x, a.y, m.x, m.y); G.addColorStop(0, rgba(a65AIR, 0)); G.addColorStop(0.35, rgba(a65AIR, 0.75)); G.addColorStop(hit ? 1 : 0.7, rgba(a65AIR, 0.9)); if (!hit) G.addColorStop(1, rgba(a65AIR, 0)); line(a.x, a.y, e.x, e.y, G, 3, [26, 16], -(t * 130 + ph * 42)); if (hit && p > 0.75) { ctx.shadowColor = a65AIR; ctx.shadowBlur = 16 * K; const k = 0.6 + 0.4 * Math.sin(t * 9 + i * 1.7); dot(e.x, e.y, 5 + 3 * k, a65AIR); } ctx.restore();
  }); return hits;
}
function a65modeV(t, dx, sc, dy) { const s = a65sunO(a65M.u, a65M.b), sw = a65w(s), P = chase({ lat: 27, lon: 44, hdg: 300, r: 1.13, u: 0.006 * (t - S('e1')), cam: a65M.cam, fov: 40, sun: sw, sat: false }); return { s: s, P: P, V: a65view({ cam: a65M.cam, fov: 40, scale: sc, dx: dx, dy: dy, sun: sw }) }; }
function a65want(t) {
  const c = [0, 1, 2].map((i) => cue('e1', i)), M = a65modeV(t, 10, 0.80, -76), q = G3.att(0, 0, 0), V = M.V, p = [io(t, c[0] - 0.3, 0.7), io(t, c[1] - 0.35, 0.7), io(t, c[2] - 0.45, 1.0)]; const g = M.P.P(G3.unit(M.P.T.S)); a65air(V, q, t, p[2], 'far'); a65cone(V, q, 6.2, p[0]); a65sat(V, q, { shine: 0.45 });
  a65hits(V, q, M.s, p[1], t, { L: 2.6, w: 5.5 }); a65air(V, q, t, p[2], 'near'); return { V: V, p: p, s: M.s, c: c };
}
function a65wantTop(t, st) {
  const V = st.V, a = V.orb([0, 0, 2.6]), w = V.orb(G3.add([0, 2.2, 0], st.s, 2.6)), d = V.orb([4.6, -2.0, 0]), z = 46;
  rise(t, st.c[0] - 0.2, () => { say(T('camera'), a.x + 84, a.y - 4, z, a65CAM, 'left'); }); rise(t, st.c[1] - 0.2, () => { const e = V.orb(G3.add([0, 1.84, 0], st.s, 2.75)); a65sunIcon(e.x + 10, e.y - 26, 30); say(T('panels'), e.x + 56, e.y - 24, z, a65SUN, 'left'); }); rise(t, st.c[2] - 0.2, () => { const e = V.orb([4.3, 0.4, -0.4]); say(T('drag'), Math.max(110, e.x), e.y - 78, 60, a65AIR); });
}
const a65seq = (t) => { const k = [cue('e2', 0) - 0.3, cue('e3', 0) - 0.15, cue('e4', 0) - 0.15]; return { k: k, i: t < k[1] ? 0 : t < k[2] ? 1 : 2, q: t < k[2] ? a65mix(a65mode('imaging', a65M.u, a65M.b), a65mode('sun', a65M.u, a65M.b), io(t, k[1], 1.3)) : a65mix(a65mode('sun', a65M.u, a65M.b), a65mode('drag', a65M.u, a65M.b), io(t, k[2], 1.4)) }; };
function a65modes(t) {
  const Q = a65seq(t), M = a65modeV(t, -218, 0.70, -70), V = M.V, q = Q.q, z = a65q(q, [0, 0, 1]), off = a65ang(z, [0, 0, 1]); a65air(V, q, t, 1, 'far'); a65cone(V, q, off < 12 ? 6.4 : 4.6, 1, off < 12 ? a65CAM : mix(a65CAM, C.d, lin(off, 12, 14))); a65sat(V, q, { shine: 0.45 }); a65hits(V, q, M.s, Q.i === 1 ? 1 : 0.999, t, { L: 1.9, w: 4 }); a65air(V, q, t, 1, 'near'); return { V: V, off: off, Q: Q, z: z };
}
/* the balance of a mode: camera, power and drag, averages over a lap (the numbers of the chapter) */
const a65HX = 838, a65HW = 406;
function a65bar(x, y, w, h, f, col, mark) { rrect(x, y, w, h, h / 2); ctx.save(); ctx.fillStyle = 'rgba(4,9,24,.9)'; ctx.fill(); ctx.clip(); const G = ctx.createLinearGradient(x, 0, x + w, 0); G.addColorStop(0, rgba(col, 0.75)); G.addColorStop(1, col); ctx.fillStyle = G; const v = w * clamp(f); ctx.fillRect(HE ? x + w - v : x, y, v, h); ctx.restore(); ctx.save(); rrect(x, y, w, h, h / 2); ctx.strokeStyle = 'rgba(190,215,255,.45)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); if (mark) { const mx = HE ? x + w - w * mark : x + w * mark; line(mx, y - 7, mx, y + h + 7, C.text, 3.5, [6, 5]); } }
function a65camIcon(x, y, s, col) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = s * 0.13; ctx.lineJoin = 'round'; rrect(x - s, y - s * 0.62, s * 2, s * 1.34, s * 0.24); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - s * 0.42, y - s * 0.62); ctx.lineTo(x - s * 0.24, y - s * 0.95); ctx.lineTo(x + s * 0.24, y - s * 0.95); ctx.lineTo(x + s * 0.42, y - s * 0.62); ctx.stroke(); circle(x, y + s * 0.05, s * 0.4, col, s * 0.13); ctx.restore(); }
function a65panelHud(t, name, na, v) {              // v: {cam: 'on the nadir' | 'sideways', ca, pw, pn, pa, dr, da, word, wa, mark, px}
  const x = a65HX, w = a65HW, L = HE ? 'right' : 'left', X0 = HE ? x + w - 30 : x + 30, R0 = HE ? 'left' : 'right', X1 = HE ? x + 30 : x + w - 30; glass(x, 40, w, 552, { a: 0.84 }); grp(na, () => head(T(name), X0, 94, fit(T(name), w - 60, 74), C.text, L));
  line(x + 28, 140, x + w - 28, 140, 'rgba(190,215,255,.3)', 1.5); if (v.ca > 0) grp(v.ca, () => { const ok = v.cam === 'on the nadir', col = ok ? C.ok : C.d; a65camIcon(X0 + SX(24), 194, 24, a65CAM); say(T(v.cam), X0 + SX(68), 194, fitText(T(v.cam), 226, 38), C.text, L, { shadow: 0 }); if (ok) checkMark(X1 + SX(-16), 194, 2.0, col); else crossMark(X1 + SX(-16), 194, 2.0, col); });
  if (v.pa > 0) grp(v.pa, () => { say(T('power'), X0, 288, 38, C.star, L, { shadow: 0 }); const pn = v.pn === undefined ? 1 : v.pn; if (pn > 0) grp(pn, () => say(Math.round(v.pw * 100) + '%', X1, 278, 82, C.star, R0)); a65bar(x + 28, 330, w - 56, 32, v.pw * pn, C.star); if (v.px > 0) grp(v.px, () => say(T('over 3 times'), X0, 392, 32, C.ok, L, { shadow: 0 })); }); if (v.da > 0) grp(v.da, () => { say(T('drag'), X0, 448, 38, a65AIR, L, { shadow: 0 }); if (v.wa > 0) grp(v.wa, () => say(T(v.word), X1, 448, fitText(T(v.word), 236, 40), v.wc || C.text, R0, { shadow: 0 })); a65bar(x + 28, 484, w - 56, 32, v.dr, a65AIR, v.mark); });
  a65say('power and drag: average of a lap', x + w / 2, 560, w - 40, 26, C.ink2, 'center', { w: 600, shadow: 0 });
}
function a65modesTop(t, st) {
  const k = st.Q.k, c2 = [0, 1, 2].map((i) => cue('e2', i)), c3 = [0, 1, 2].map((i) => cue('e3', i)), c4 = [0, 1, 2].map((i) => cue('e4', i)), n = ['imaging', 'maximum Sun', 'minimum drag'][st.Q.i], na = Math.min(lin(t, k[st.Q.i], 0.3), st.Q.i < 2 ? 1 - lin(t, k[st.Q.i + 1] - 0.25, 0.25) : 1), P = a65M.pw, D = a65M.dr;
  const pw = a65keys(t, [[0, 0], [c2[1] - 0.4, P.imaging, 0.8], [c3[1] - 1.0, 0.02, 0.2], [c3[1] - 0.7, P.sun, 0.9], [c4[2] - 1.0, 0.02, 0.2], [c4[2] - 0.7, P.drag, 0.9]]), dr = a65keys(t, [[0, 0], [c2[2] - 0.4, 1, 0.8], [k[1] + 0.1, D.sun, 1.2], [k[2] + 0.1, 0, 1.3]]), gap = (a, b) => (t < b - 0.7 ? 1 - lin(t, a - 0.05, 0.35) : lin(t, b - 0.7, 0.25)),   // a new attitude: its power is not known before it is said
    side = st.off > 12, ca = side ? lin(t, c3[2] - 0.5, 0.3) : st.Q.i < 1 ? lin(t, c2[0] + 0.9, 0.4) * (1 - lin(t, k[1], 0.3)) : st.Q.i === 2 ? lin(t, c4[1] - 0.4, 0.3) : 0;
  a65panelHud(t, n, na, { cam: side ? 'sideways' : 'on the nadir', ca: ca, pw: pw, pn: gap(k[1], c3[1]) * gap(k[2], c4[2]), pa: lin(t, c2[1] - 0.5, 0.4), px: lin(t, c3[1] + 1.2, 0.3) * (1 - lin(t, k[2], 0.3)), dr: dr, da: lin(t, c2[2] - 0.5, 0.4), word: st.Q.i === 0 ? 'maximum' : 'lowest', wa: st.Q.i === 0 ? lin(t, c2[2] - 0.2, 0.3) * (1 - lin(t, k[1] - 0.25, 0.25)) : st.Q.i === 2 ? lin(t, k[2] + 1.2, 0.3) : 0, wc: st.Q.i === 0 ? a65AIR : C.ok });
  rise(t, k[0] + 0.1, () => a65read('b', '20°', 56, 78, 64, HE ? 'left' : 'left', { left: 1 })); if (side && t > c3[2] - 0.6) rise(t, c3[2] - 0.5, () => { const p = st.V.orb([0, 0, 3.4]); line(st.V.c.x, st.V.c.y, p.x, p.y, 'rgba(255,255,255,.7)', 3, [8, 9]); a65target(p.x, p.y + 6, 20, C.c, 0.5); }, 0);
}
const a65spr = {};
function a65sprite(key, draw) { if (!a65spr[key] || a65spr[key].k !== K) { const c = document.createElement('canvas'); c.width = Math.round(520 * K); c.height = Math.round(520 * K); const keep = ctx; ctx = c.getContext('2d'); ctx.setTransform(K, 0, 0, K, -380 * K, -100 * K); draw(); ctx = keep; a65spr[key] = { cv: c, k: K }; } return a65spr[key].cv; }
function a65put(key, draw, x, y, s) { const c = a65sprite(key, draw); ctx.save(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(c, x - 260 * s, y - 260 * s, 520 * s, 520 * s); ctx.restore(); }
/* cruise: the two halves of a lap side by side. In the light it faces the Sun, in the shadow it turns edge-on to the thin air */
function a65bg(key, draw) { if (!a65spr[key] || a65spr[key].k !== K) { const c = document.createElement('canvas'); c.width = Math.round(1280 * K); c.height = Math.round(720 * K); const keep = ctx; ctx = c.getContext('2d'); ctx.setTransform(K, 0, 0, K, 0, 0); draw(); ctx = keep; a65spr[key] = { cv: c, k: K }; } return a65spr[key].cv; }
function a65cruise(t) {
  skyBack(t, { key: 5 }); const c = [0, 1, 2].map((i) => cue('e5', i)), sp = io(t, c[1] + 0.35, 0.8), turn = io(t, c[2] - 1.75, 1.5), y = 40, h = 552, gap = 20, W = 778, wl = mixN(W, (W - gap) / 2, sp), xl = HE ? 30 + W - wl : 30, wr = (W - gap) / 2, xr = HE ? 30 : 30 + W - wr;
  const half = (x, w, a, edge, fn) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.save(); rrect(x, y, w, h, 18); ctx.clip(); fn(); ctx.restore(); rrect(x, y, w, h, 18); ctx.strokeStyle = edge; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); };
  const sL = a65sunO(a65M.u, a65M.b), sD = a65sunO(178 * D2R, a65M.b), cam = a65M.cam, ear = (sun, u) => chase({ lat: 27, lon: 44, hdg: 300, r: 1.13, u: u, cam: cam, fov: 40, sun: a65w(sun), sat: false });
  const cl = xl + wl / 2, cr = xr + wr / 2, sc = mixN(0.70, 0.42, sp), view = (cx, k, s) => a65view({ cam: cam, fov: 40, scale: k, dx: cx - 640, dy: -62, sun: a65w(s) }); const qs = a65mode('sun', a65M.u, a65M.b), qd = a65mode('drag', a65M.u, a65M.b);
  half(xl, wl, 1, rgba(a65SUN, 0.8), () => { ctx.save(); ctx.translate(cl - 640, 0); ear(sL, 0.05 + 0.006 * (t - S('e5'))); ctx.restore(); const V = view(cl, sc, sL), q = a65mix(qd, qs, io(t, S('e5') + 0.1, 1.2)); a65air(V, q, t, 1, 'far'); if (sp < 0.5) a65sat(V, q, { shine: 0.45 }); else a65put('crl', () => a65sat(view(640, 0.42, sL), qs, { shine: 0.45, bloom: 0.2 }), cl, 360, 1); a65hits(V, q, sL, io(t, c[0], 0.6), t, { L: 1.9, w: 4 }); a65air(V, q, t, 1, 'near'); });
  half(xr, wr, lin(sp, 0.35, 0.5), rgba(C.e, 0.9), () => { ctx.save(); ctx.translate(cr - 640, 0); ctx.drawImage(a65bg('crd', () => ear(sD, 0.05)), 0, 0, 1280, 720); ctx.restore(); ctx.fillStyle = rgba(C.e, 0.10); ctx.fillRect(xr, y, wr, h); const V = view(cr, 0.42, sD), q = a65mix(qs, qd, turn); a65air(V, q, t, 1, 'far'); if (sp >= 0.5) a65sat(V, q, { key: 0.75, shine: 0.3 }); a65air(V, q, t, 1, 'near'); });
  return { c: c, sp: sp, turn: turn, cl: cl, cr: cr, w: wr };
}
function a65cruiseTop(t, st) {
  const c = st.c, D = a65M.dr, dr = a65keys(t, [[0, D.sun], [c[1] - 0.6, D.cruise, 0.9]]); a65panelHud(t, 'cruise', 1, { cam: 'sideways', ca: 0, pw: a65M.pw.cruise, pa: 1, px: 0, dr: dr, da: 1, word: 'a third less', wa: lin(t, c[1] - 0.3, 0.3), wc: C.ok, mark: D.sun });
  say(T('in light'), st.cl, 84, 42, a65SUN); rise(t, c[0] + 0.3, () => say(T('panels to the Sun'), st.cl, 552, fitText(T('panels to the Sun'), st.w - 30, 38), a65SUN)); const a = lin(st.sp, 0.5, 0.5); if (a > 0) grp(a, () => say(T('in shadow'), st.cr, 84, 42, C.e)); const b = lin(st.turn, 0.55, 0.4); if (b > 0) grp(b, () => say(T('panels edge-on'), st.cr, 552, fitText(T('panels edge-on'), st.w - 30, 38), C.e));
  const x = a65HX, L = HE ? 'right' : 'left', X0 = HE ? x + a65HW - 30 : x + 30; a65camIcon(X0 + SX(24), 194, 24, a65CAM); say(T('sideways'), X0 + SX(68), 194, 38, C.text, L, { shadow: 0 }); crossMark((HE ? x + 30 : x + a65HW - 30) + SX(-16), 194, 2.0, C.d);
}
/* the four side by side */
const a65four = ['imaging', 'sun', 'drag', 'cruise'], a65names = { imaging: 'imaging', sun: 'maximum Sun', drag: 'minimum drag', cruise: 'cruise' };
function a65small(key, m, x, y, s, u) { a65put(key + m, () => { const V = a65view({ cam: a65M.cam, fov: 40, scale: 0.78, dx: 0, dy: 0, sun: a65w(a65sunO(a65M.u, a65M.b)) }), q = a65mode(m === 'cruise' ? 'sun' : m, a65M.u, a65M.b); a65cone(V, q, 3.6, 1); a65sat(V, q, { bloom: 0.2, shine: 0.45 }); }, x, y, s); }
function a65fourPic(t) { skyBack(t, { key: 9 }); }
function a65fourTop(t) {
  const w = 292, y = 44, h = 548, g = cue('e6', 0) - 0.25; a65four.forEach((m, i) => slide(t, S('e6') - 0.15 + i * 0.12, () => {
    const x = X(26 + 146 + i * 312), x0 = x - w / 2; glass(x0, y, w, h, { a: 0.8 }); say(T(a65names[m]), x, y + 46, fitText(T(a65names[m]), w - 30, 38), C.text, 'center', { shadow: 0 }); ctx.save(); rrect(x0 + 2, y + 76, w - 4, 196, 6); ctx.clip(); a65small('md', m, x, y + 172, 0.62); ctx.restore();
    const L = HE ? 'right' : 'left', X0 = HE ? x0 + w - 24 : x0 + 24, X1 = HE ? x0 + 24 : x0 + w - 24, R0 = HE ? 'left' : 'right', ok = m === 'imaging' || m === 'drag'; a65camIcon(X0 + SX(20), y + 308, 19, a65CAM); say(T(ok ? 'on the nadir' : 'sideways'), X0 + SX(50), y + 308, fitText(T(ok ? 'on the nadir' : 'sideways'), 156, 30), C.text, L, { shadow: 0 }); const gu = lin(t, g + i * 0.12, 0.3), ls = lin(t, g + 1.0 + i * 0.12, 0.3), mk = (yy, good) => { const a = good ? gu : ls; if (a > 0) grp(a, () => { if (good) checkMark(X1 + SX(-13), yy, 1.7, C.ok); else crossMark(X1 + SX(-13), yy, 1.7, C.d); }); }; mk(y + 308, ok);
    say(T('power'), X0, y + 372, 30, C.star, L, { shadow: 0 }); const hi = a65M.pw[m] > 0.5; say(Math.round(a65M.pw[m] * 100) + '%', X1 + SX(-42), y + 370, 38, C.star, R0, { shadow: 0 }); mk(y + 372, hi); a65bar(x0 + 22, y + 398, w - 44, 22, a65M.pw[m] * u01(t, S('e6') + i * 0.12, 0.8), C.star); say(T('drag'), X0, y + 464, 30, a65AIR, L, { shadow: 0 }); mk(y + 464, a65M.dr[m] < 0.5); a65bar(x0 + 22, y + 490, w - 44, 22, a65M.dr[m] * u01(t, S('e6') + i * 0.12, 0.8), a65AIR);
  }, 60));
}
/* even alpha alone: a clock, a frame, an attitude */
function a65need(t) { skyBack(t, { key: 6 }); const c = [1, 2, 3].map((i) => cue('e6', i)), s = G3.unit([0.72, 0.22, -0.66]), V = a65view({ cam: [3.8, 1.9, 7.2], fov: 34, scale: 0.86, dx: SX(-300) - 40, dy: -20, sun: a65w(s) }), q = G3.att(0, 0, 0); a65sat(V, q, { shine: 0.25 }); const ps = io(t, c[0] - 0.3, 0.5), px = io(t, c[2] - 0.35, 0.4), m = a65alpha(V, q, s, { L: 2.15, LS: 2.8, r: 1.6, lr: 2.05, sw: 7, X: 42, ps: ps, px: px, p: io(t, c[2] - 0.1, 0.5) }), o = V.orb(G3.mul(s, 3.05)); if (ps > 0) sunGlow(o.x, o.y, 22, ps); const f = lin(t, c[1] - 0.3, 0.4); if (f > 0) grp(f * 0.9, () => { [[[1, 0, 0], C.b], [[0, 1, 0], C.c], [[0, 0, 1], C.a]].forEach(([v, col]) => { const e = V.orb(G3.mul(v, v[2] ? 2.4 : v[0] ? 2.15 : 3.4)); line(V.c.x, V.c.y, e.x, e.y, col, 3.5, [10, 9]); }); }); return { m: m, c: c }; }
function a65needTop(t, st) {
  const x = 940 - (HE ? 600 : 0), c = st.c; ['a clock', 'a frame', 'an attitude'].forEach((s, i) => { const y = 112 + i * 174, u = lin(t, c[i] - 0.3, 0.3); ghostCard(t, c[i] - 0.3, x - 210, y - 74, 420, 152); rise(t, c[i] - 0.3, () => { glass(x - 210, y - 74, 420, 152, { a: 0.84, edge: 'rgba(244,199,103,.8)' }); const ix = x + SX(-134); if (i === 0) clockFace(ix, y, 56, 10.5 * 3600 + (t - S('e6')), {}); if (i === 1) { glowArrow(ix - 6, y + 14, ix + 54, y + 28, C.b, 6); glowArrow(ix - 6, y + 14, ix - 48, y + 42, C.c, 6); glowArrow(ix - 6, y + 14, ix - 6, y - 54, C.a, 6); } if (i === 2) { ctx.save(); rrect(x - 206, y - 70, 412, 144, 14); ctx.clip(); a65small('md', 'imaging', ix - SX(4), y + 12, 0.33); ctx.restore(); } say(T(s), x + SX(-54), y + 2, fitText(T(s), 240, 46), C.text, HE ? 'right' : 'left', { shadow: 0 }); }, 14); });
  const p = lin(t, c[2] + 0.2, 0.4); if (p > 0) grp(p, () => a65let('a', st.m.m.x, st.m.m.y, 86));
}

/* ------------------------------------------------------------------ F · three things to take away; the chapter summary */
function a65take(t) { skyBack(t, { key: 11 }); }
function a65takeTop(t) {
  say(T('THREE THINGS TO TAKE AWAY'), 640, 50, 30, C.star, 'center', { ls: '0.1em' }); const k = [cue('f1', 0) - 0.25, cue('f2', 0) - 0.15, cue('f3', 0) - 0.1], y = 86, h = 504, act = k.map((q, i) => (i === 0 ? 1 : io(t, q, 0.6)) * (i < 2 ? 1 - io(t, k[i + 1], 0.6) : 1)); let x = 30;
  act.forEach((a, i) => { const w = 268 + 372 * a, x0 = RX(x, w), on = i === 0 ? io(t, S('f1') + 0.25, 0.4) : lin(t, k[i], 0.4); x += w + 22; clipCard(x0, y, w, h, () => { if (on > 0) grp(on, () => a65items[i](t, x0, y, w, h, a)); }, { a: 0.72, edge: a > 0.5 ? 'rgba(244,199,103,.85)' : undefined, lw: 1.5 + 1.5 * a }); badge(i + 1, HE ? x0 + w - 40 : x0 + 40, y + 40, 24, C.star, (i ? on : lin(t, k[0], 0.4)) > 0.3); });
}
function a65mini(id, x, y, r, t) {                   // the three signs: an orbit in and out of the shadow, a panel in the Sun, a lit building
  if (id === 'b') { const P = globeStill('a65m', x, y, r * 0.52, { cam: [0, 0.5, 3.2], sun: [1, 0.05, 0.1], spin: -0.8 }), R = r * 0.52; ctx.save(); ctx.beginPath(); ctx.rect(x - r * 1.15, y - r, r * 1.15, 2 * r); ctx.moveTo(x + R, y); ctx.arc(x, y, R, 0, 7, true); ctx.closePath(); ctx.clip('evenodd'); const G = ctx.createLinearGradient(x, 0, x - r * 1.15, 0); G.addColorStop(0, rgba(C.e, 0.65)); G.addColorStop(1, rgba(C.e, 0.05)); ctx.fillStyle = G; ctx.fillRect(x - r * 1.15, y - R, r * 1.15, 2 * R); ctx.restore(); const b = 0.42, e = [Math.cos(b), Math.sin(b)]; line(x - e[0] * r * 0.98, y - e[1] * r * 0.98, x - e[0] * R, y - e[1] * R, C.e, r * 0.06 + 1); line(x + e[0] * R, y + e[1] * R, x + e[0] * r, y + e[1] * r, C.b, r * 0.06 + 1); a65arc([x, y], r * 0.95, 0, -b, C.e, r * 0.06 + 1); line(x + R, y, x + r * 1.05, y, a65SUN, r * 0.04 + 1); }
  if (id === 'a') { const al = 35 * D2R, d = [-Math.sin(al), -Math.cos(al)], n = [Math.cos(al), -Math.sin(al)], L = r * 0.72, c = [x - r * 0.35, y + r * 0.12]; line(c[0] - d[0] * L, c[1] - d[1] * L, c[0] + d[0] * L, c[1] + d[1] * L, '#4f86e8', r * 0.16); for (let i = -2; i <= 2; i++) { const p = [c[0] + d[0] * L * i / 2.5 + n[0] * r * 0.1, c[1] + d[1] * L * i / 2.5 + n[1] * r * 0.1]; line(p[0], p[1], x + r * 1.0, p[1], 'rgba(255,233,189,.55)', r * 0.03 + 1); } glowArrow(c[0], c[1], c[0] + n[0] * r * 1.05, c[1] + n[1] * r * 1.05, C.b, r * 0.05 + 1.5); a65wedge(c, r * 0.62, 0, al, C.star, 0.6); a65arc(c, r * 0.62, 0, al, C.star, r * 0.06 + 1); }
  if (id === 'g') { const S1 = r * 0.075, gy = y + r * 0.68, x0 = x + r * 0.12; ctx.save(); ctx.fillStyle = '#5d6c84'; ctx.fillRect(x - r * 1.15, gy, r * 2.3, r * 0.18); ctx.fillStyle = 'rgba(8,11,32,.85)'; ctx.fillRect(x0 - r * 0.92, gy, r * 0.4, r * 0.1); ctx.fillStyle = '#7485a5'; ctx.fillRect(x0 - r * 0.62, gy - r * 0.95, r * 0.5, r * 0.95); ctx.fillStyle = '#ffeccb'; ctx.fillRect(x0 - r * 0.2, gy - r * 0.95, r * 0.08, r * 0.95); ctx.restore(); const a = 28 * D2R; line(x0, gy, x0, gy - r * 1.5, '#ffffff', r * 0.035 + 1, [8, 6]); a65wedge([x0, gy], r * 0.95, a65PI / 2, a65PI / 2 - a, C.c, 0.5); a65arc([x0, gy], r * 0.95, a65PI / 2, a65PI / 2 - a, C.c, r * 0.06 + 1); const s = a65pt([x0, gy], r * 1.62, a65PI / 2 - a), e = a65pt([x0, gy], 6, a65PI / 2 - a); line(s[0], s[1], e[0], e[1], a65SUN, r * 0.045 + 1); a65sunIcon(s[0], s[1], r * 0.17); }
}
const a65items = [(t, x, y, w, h, a) => {
  const c = [1, 2, 3].map((i) => cue('f1', i)), nm = [['b', 'the eclipse'], ['a', 'the power'], ['g', 'the light on the target']]; nm.forEach(([id, s], i) => { const p = io(t, c[i] - 0.25, 0.5), gh = lin(t, S('f1') + 0.35 + i * 0.12, 0.3) * (1 - p); if (gh > 0) grp(gh * 0.55, () => circle(x + w / 2 + SX((i - 1) * 206), y + 112, 40, C.ink2, 3)); if (p <= 0) return; grp(p, () => {
    const wx = x + w / 2 + SX((i - 1) * 206), wy = y + 238, nx = x + w / 2 + SX(-58), ny = y + 142 + i * 128, xx = mixN(nx, wx, a), yy = mixN(ny, wy, a), r = mixN(48, 84, a); a65mini(id, xx, yy, r, t); const lx = mixN(x + w / 2 + SX(76), wx, a), ly = mixN(ny, y + 112, a); a65sym(id, lx, ly, mixN(34, 40, a)); if (a > 0.6) grp(lin(a, 0.6, 0.4), () => { const L = fitLines(T(s), F.SN(36), 200); L.forEach((l, j) => say(l, wx, y + 384 + (j - (L.length - 1) / 2) * 44, fitText(l, 200, 36), C.text, 'center', { shadow: 0 })); }); }); });
}, (t, x, y, w, h, a) => {
  const c = [0, 1, 2].map((i) => cue('f2', i)), p = io(t, c[1] - 0.25, 0.5), cx = x + w / 2, top = mixN(y + 128, y + 130, a); a65sym('b', mixN(cx, cx + SX(-206), a), top, 39); if (a > 0.6) grp(lin(a, 0.6, 0.4), () => { a65lock(cx + SX(-124), top - 4, 30, C.e); say(T('only orbit and date'), cx + SX(-92), top, fitText(T('only orbit and date'), 350, 38), C.text, HE ? 'right' : 'left', { shadow: 0 }); });
  if (p > 0) grp(p, () => { const ty = mixN(y + 240, y + 228, a); a65sym('a', mixN(cx, cx + SX(-206), a), ty, 39); if (a > 0.6) grp(lin(a, 0.6, 0.4), () => { const k = (t - c[1]) * 2.2; arcArrow(cx + SX(-124), ty, 17, 17, -2.4, 2.2, C.star, 5, 1, k); say(T('depends on attitude'), cx + SX(-92), ty, fitText(T('depends on attitude'), 350, 38), C.text, HE ? 'right' : 'left', { shadow: 0 }); });
    const gw = mixN(196, 470, a), gh = mixN(120, 150, a), gx = cx - gw / 2, gy = y + h - 58, GX = (v) => gx + v / 90 * gw, GY = (v) => gy - v * gh; line(gx, gy, gx + gw, gy, 'rgba(255,255,255,.5)', 2); line(gx, gy, gx, gy - gh, 'rgba(255,255,255,.5)', 2); const q = Math.max(io(t, c[1] + 0.3, 1.2), 1 - a); ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 90 * q; i++) ctx[i ? 'lineTo' : 'moveTo'](GX(i), GY(a65cos(i))); ctx.stroke(); ctx.restore(); [0, 30, 45, 60, 90].forEach((v, i) => { const u = Math.max(u01(t, c[2] - 0.4 + i * 0.1, 0.3), 1 - a); if (u > 0) circle(GX(v), GY(a65cos(v)), 9 * u, C.starHot, 4); });
    if (a > 0.6) { const z = lin(t, c[2] - 0.3, 0.3) * lin(a, 0.6, 0.4); if (z > 0) grp(z, () => { const f = a65formula(0, 0, 44, [0, 0, 0]).w; a65formula(gx + gw - f + 10, gy - gh - 6, 44, [1, 1, 1]); }); [0, 45, 90].forEach((v) => say(v + '°', GX(v), gy + 30, 26, C.ink2, 'center', { shadow: 0, w: 600 })); } });
}, (t, x, y, w, h, a) => {
  const c = [0, 1, 2].map((i) => cue('f3', i)), cx = x + w / 2, gw = 520, gx = cx - gw / 2, g0 = y + 100, g1 = y + 268, GX = (hh) => gx + (hh - 6) / 12 * gw, GY = (g) => g1 - g / 90 * (g1 - g0), q = io(t, S('f3') + 0.25, 1.3); a65sym('g', a65X0f(x, w, 118), y + 50, 34); line(gx, g1, gx + gw, g1, 'rgba(255,255,255,.55)', 2.5); say('0°', gx - 12, g1, 28, C.ink2, 'right', { shadow: 0, w: 600 });
  ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 6.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); for (let i = 0; i <= 120 * q; i++) { const hh = 6 + i / 10, g = a65gam(a65T, 23.44, hh); ctx[i ? 'lineTo' : 'moveTo'](GX(hh), GY(g)); } ctx.stroke(); ctx.restore(); const n = lin(t, c[1] - 0.25, 0.35); if (n > 0) grp(n, () => { const X1 = GX(12), Y1 = GY(8.64); circle(X1, Y1, 12, '#ffffff', 4); say('8.6°', X1, Y1 - 48, 50, C.c); say(T('smallest at noon'), cx + SX(34), y + 50, fitText(T('smallest at noon'), 330, 38), C.text, 'center', { shadow: 0 }); say(T('noon'), X1, g1 + 28, 28, C.ink2, 'center', { shadow: 0, w: 600 }); });
  const m = c[2] - 0.5; a65four.forEach((k, i) => rise(t, m + i * 0.12, () => { const xx = cx + SX((i - 1.5) * 150), yy = y + 312, ww = 138; glass(xx - ww / 2, yy, ww, 168, { a: 0.75, r: 14 }); ctx.save(); rrect(xx - ww / 2 + 2, yy + 2, ww - 4, 96, 10); ctx.clip(); a65small('md', k, xx, yy + 54, 0.34); ctx.restore(); a65camIcon(xx + 0, yy + 112, 11, k === 'imaging' || k === 'drag' ? C.ok : C.d); a65bar(xx - 56, yy + 128, 112, 12, a65M.pw[k], C.star); a65bar(xx - 56, yy + 146, 112, 12, a65M.dr[k], a65AIR); }));
}];
const a65X0f = (x, w, d) => HE ? x + w - d : x + d;
function a65back(t) { chase({ lat: 22, lon: 4, hdg: 62, r: 1.2, u: 0.0075 * (t - S('f4')) + 0.02, cam: [3.2, 3.0, 5.6], fov: 40, sun: [0.5, 0.62, 0.45], dy: -70, sat: { dx: SX(330), dy: -96, scale: 0.62 } }); shade(0.4, 'start'); }
function a65backTop(t) {
  const c = [0, 1, 2, 3].map((i) => cue('f4', i)); rise(t, S('f4') + 0.1, () => cmdCard(64, 44, 520, [1, 1, 1], null, { s: 0.92 }), 40);
  ['when', 'where', 'where to look'].forEach((s, i) => { const y = 352 + i * 74, u = lin(t, c[i + 1] - 0.25, 0.3), z = u01(t, c[0] + 0.5 + i * 0.12, 0.4); if (z <= 0) return; grp(z, () => { badge(i + 1, X(98), y, 25, C.star, u > 0.2); line(X(146), y + 24, X(560), y + 24, u > 0 ? rgba(C.star, 0.8) : 'rgba(182,190,204,.4)', 3, [4, 9]); }); slide(t, c[i + 1] - 0.25, () => say(T(s), X(146), y - 2, 46, C.text, AL('left')), -30); });
  rise(t, c[3] + 0.35, () => { const x = X(930); say(T('Next'), x, 474, 32, C.star, 'center', { ls: '0.1em' }); head(T('The chapter summary'), x, 540, fit(T('The chapter summary'), 560, 82)); });
}

/* ------------------------------------------------------------------ the video */
const VIDEO = makeVideo({
  init() { G3.init(); Object.keys(STILL).forEach((k) => delete STILL[k]); },
  scenes(t) {
    let st = {}; const keep = (f) => (x) => { st = f(x) || {}; }, use = (f) => (x) => f(x, st);
    scene(t, 0, S('a1') - 0.05, keep(a65title), use(a65titleTop), { first: 1 });
    scene(t, S('a1') - 0.05, S('a2') - 0.05, keep(a65ask), use(a65askTop));
    scene(t, S('a2') - 0.05, S('T1') + 0.2, keep(a65three), use(a65threeTop));
    scene(t, S('T1') + 0.2, S('b2') - 0.05, keep(a65slow), use(a65slowTop));
    scene(t, S('b2') - 0.05, S('T2') + 0.2, keep(a65graph), use(a65graphTop));
    scene(t, S('T2') + 0.2, S('c2') - 0.05, keep(a65beam), use(a65beamTop));
    scene(t, S('c2') - 0.05, S('c3') - 0.05, keep(a65cosG), use(a65cosGTop));
    scene(t, S('c3') - 0.05, S('c4') - 0.05, keep(a65lapPic), use(a65lapTop));
    scene(t, S('c4') - 0.05, S('c5') - 0.05, keep(a65yaw), use(a65yawTop));
    scene(t, S('c5') - 0.05, S('T3') + 0.2, keep(a65two), use(a65twoTop));
    const df = cue('d2', 2) - 1.35, dk = cue('d3', 2) - 0.45, top = (t0, t1, fn) => { if (t > t0 && t < t1) grp(Math.min(lin(t, t0 + 0.05, 0.3), 1 - lin(t, t1 - 0.25, 0.25)), () => fn(t, st)); };
    scene(t, S('T3') + 0.2, df, keep(a65shad)); if (t < df) { top(S('T3') + 0.5, S('d2') - 0.05, a65d1Top); top(S('d2') - 0.05, df, a65d2Top); }
    scene(t, df, S('d3') - 0.05, keep(a65diff), use(a65diffTop));
    scene(t, S('d3') - 0.05, dk, keep(a65band), use(a65bandTop), { d: 0.4 });
    scene(t, dk, S('d4') - 0.05, keep(a65shad), use(a65decTop));
    scene(t, S('d4') - 0.05, S('T4') + 0.2, keep(a65only), use(a65onlyTop));
    scene(t, S('T4') + 0.2, S('e2') + 0.1, keep(a65want), use(a65wantTop));
    scene(t, S('e2') + 0.1, S('e5') - 0.05, keep(a65modes), use(a65modesTop));
    scene(t, S('e5') - 0.05, S('e6') - 0.05, keep(a65cruise), use(a65cruiseTop), { d: 0.4 });
    const nd = cue('e6', 1) - 0.75;
    scene(t, S('e6') - 0.05, nd, a65fourPic, a65fourTop, { d: 0.4 });
    scene(t, nd, S('T5') + 0.2, keep(a65need), use(a65needTop), { d: 0.4 });
    scene(t, S('T5') + 0.2, S('f4') - 0.05, a65take, a65takeTop);
    scene(t, S('f4') - 0.05, DUR + 5, a65back, a65backTop);
  }
});
VIDEO.prepare = async () => { await G3.load(); };
window.VIDEO = VIDEO;
