/* Apollo chapter 4, topic 5 summary video, "Repeat and frozen orbits" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch04_t5_script.py. Timelines: courses/apollo/chapters/04-orbit-types/videos/t5/timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js, sims/00-land.js and ch04_kit.js. Every frame is a pure function of t.
   Scenes: S title · A the repeat ground track: a sun-synchronous orbit on the map, the zoom window on the first equator crossing
   (one numbered line per day, never on the gold line at 770 km; at 786 km the line of day 10 lands on it after 143 laps), the
   terms, Sentinel-2 and Landsat, one kilometre makes the line slip by 84 km · B track spacing on a stretch of the equator: ten
   tracks 280 km apart and 290 km swaths (no gaps), a three-day cycle (932 km, 31 %), the deal, a second satellite (5 days) ·
   C the frozen orbit: an ellipse exaggerated 100 times turns in its plane (122 days), the altitude over one field waves by 26 km;
   e ≈ 0.001 and the perigee over the north: the ellipse stops, the wave flattens; the identity card of Sentinel-2 · E three
   things to take away and the next topic.
   Numbers (FACTS of docs/ch04_t5.py): 770 km and 14.348 laps a day (day 3 misses by 125 km); 786 km, 14.3 laps a day, 143 laps
   in 10 days; Landsat 233 laps in 16 days; 1 km → 84 km; 40,075 / 143 = 280 km; swath 290 km; 3 days: 43 tracks, 932 km, 31 %;
   two satellites: 5 days; one turn of the ellipse in 122 days; e 0.003 → 26 km; e ≈ 0.001; 7.5 km/s; 786 km · 10:30 · 10 days.
   Layout: diagrams (map, zoom window, equator strip, the orbit plane, graphs) are not mirrored; the readout column, the term
   blocks, the table, the cards and the takeaways follow the reading order (X(), set up in t5Setup()). Every top-level name here
   starts with t5 / T5 (the scene file shares one global scope with core.js and the kits). */
'use strict';

Object.assign(DICT, {
  'CHAPTER 4 · TOPIC 5 · SUMMARY': 'פרק 4 · נושא 5 · סיכום', 'Repeat and frozen orbits': 'מסלול נעול ומסלול קפוא',
  'How do you return to exactly the same point, at the same angle and altitude?': 'איך חוזרים בדיוק לאותה נקודה, מאותה זווית ומאותו גובה?',
  'altitude': 'גובה', 'laps a day': 'הקפות ביממה', 'day': 'יום', 'laps': 'הקפות', 'Repeat ground track orbit': 'מסלול נעול',
  'repeat cycle': 'מחזור החזרה', 'whole laps': 'הקפות שלמות', 'whole days': 'ימים שלמים',
  'each line: one day · its distance from the first track, along the equator': 'כל קו: יום אחד · המרחק מהעקבה הראשונה, לאורך קו המשווה',
  'first track': 'העקבה הראשונה', 'altitude over time': 'הגובה לאורך זמן', 'correction': 'תיקון',
  'Why not lock to a single day?': 'למה לא לנעול על יממה אחת?', 'every place, every day': 'כל מקום, כל יום',
  'the equator, seen from above': 'קו המשווה, במבט מלמעלה', 'east': 'מזרח', 'between two tracks of day 1': 'בין שתי עקבות של היום הראשון',
  "Earth's circumference": 'היקף כדור הארץ', 'number of laps': 'מספר ההקפות', 'track spacing': 'מרווח עקבות', 'swath': 'רוחב פס',
  'no gaps': 'אין חורים', 'cycle': 'מחזור', 'covered': 'מכוסה', 'not imaged': 'לא מצולם',
  'short cycle': 'מחזור קצר', 'long cycle': 'מחזור ארוך', 'frequent visits': 'ביקור תכוף', 'sparse grid': 'רשת דלילה',
  'dense grid': 'רשת צפופה', 'rare visits': 'ביקור נדיר', 'every place, once every': 'כל מקום, פעם ב-', 'revisit time': 'זמן ביקור חוזר',
  'not to scale': 'לא בקנה מידה', 'exaggerated ×100': 'מוגזם פי 100', 'perigee': 'פריגיאה', 'apogee': 'אפוגיאה', 'full turn': 'סיבוב שלם',
  'field · 32° N': 'שדה · 32° צפון', 'altitude over latitude 32° N': 'הגובה מעל קו רוחב 32° צפון', 'days': 'ימים',
  'eccentricity 0.003 · 26 km': 'אקסצנטריות 0.003 · 26 ק״מ', 'eccentricity': 'אקסצנטריות', 'northernmost point': 'הנקודה הצפונית ביותר',
  'flattening': 'הפחיסות', 'north-south asymmetry': 'אי-סימטריה צפון-דרום', 'THE DEAL': 'העסקה', 'frozen orbit': 'מסלול קפוא', 'shape': 'צורה',
  'orientation': 'כיוון', 'the same altitude, every pass': 'אותו גובה, בכל מעבר',
  'sun-synchronous': 'הליוסינכרוני', 'repeat ground track': 'נעול', 'frozen': 'קפוא', 'the same light': 'אותו אור',
  'the same angle': 'אותה זווית', 'the same altitude': 'אותו גובה',
  'the track repeats itself': 'העקבה חוזרת על עצמה', '1 km of altitude': 'קילומטר אחד בגובה', 'a miss of 84 km': 'החטאה של 84 ק״מ',
  'short: sparse grid': 'קצר: רשת דלילה', 'long: dense grid': 'ארוך: רשת צפופה',
  'frozen: the same altitude over each latitude': 'קפוא: אותו גובה מעל כל קו רוחב',
  'NEXT TOPIC': 'הנושא הבא', 'Inclined orbits, constellations and choosing an orbit': 'מסלול נטוי, קונסטלציות ובחירת מסלול',
  'image every day': 'תמונה בכל יום', '43 tracks': '43 עקבות', 'link at every moment': 'קשר בכל רגע'
});

const t5ease = (t, t0, d) => eio3(lin(t, t0, d));
const T5_LOCK = 786.1207 - 786;          // K4.lockAlt(14.3, 786): the first-order lock is at 786.12 km; the screen says 786
const T5Z = { x: 100, y: 492, w: 1080, h: 50, span: 3000 };   // the zoom window (km across), a piece of the map: not mirrored
let T5M, T5COL, T5SG;                    // the map box, the column centre, +1 when reading runs to the right (set in t5Setup)
function t5Setup() { T5M = { x: HE ? W - 40 - 640 : 40, y: 66, w: 640, h: 320 }; T5COL = X(980); T5SG = HE ? -1 : 1; }
const t5Km = (v) => unitStr(v, 'km');

// runs laid out in reading order from a start x (or around a centre): parts [[s, col, font]]; returns the extents [[x0, x1], ...]
function t5Runs(parts, x, y, font, anchor, gapK) {
  const gap = measure(' ', font) * (gapK || 1.1), ws = parts.map((p) => measure(p[0], p[2] || font)), w = ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  let cur = anchor === 'center' ? x - T5SG * w / 2 : x; const ext = [];
  parts.forEach((p, i) => { const x0 = cur, x1 = cur + T5SG * ws[i]; text(p[0], x0, y, p[1] || C.text, p[2] || font, HE ? 'right' : 'left'); ext.push([Math.min(x0, x1), Math.max(x0, x1)]); cur = x1 + T5SG * gap; });
  return ext;
}
// a fraction of two short labels, centre (x, y); returns its width
function t5Frac(top, bot, x, y, font, col, colB) {
  const w = Math.max(measure(top, font), measure(bot, font)) + 16;
  text(top, x, y - 20, col || C.text, font); line(x - w / 2, y, x + w / 2, y, col || C.text, 2); text(bot, x, y + 21, colB || col || C.text, font);
  return w;
}
function t5FracW(top, bot, font) { return Math.max(measure(top, font), measure(bot, font)) + 16; }

/* ================================================================== A · the repeat ground track */
function t5Alt(t) {                       // the altitude on the readout (km)
  let h = mixN(770, 786, t5ease(t, cue('a3', 0), 1.8));
  if (t > cue('a7', 0)) h += t5ease(t, cue('a7', 0), 0.5);
  if (t > cue('a7', 2)) h -= t5ease(t, cue('a7', 2) + 0.5, 0.6);
  return h;
}
function t5AltL(t) {                      // the altitude the day lines follow: in a7 the slip waits for «misses»
  let h = mixN(770, 786, t5ease(t, cue('a3', 0), 1.8));
  if (t > cue('a7', 1)) h += t5ease(t, cue('a7', 1), 0.9);
  if (t > cue('a7', 2)) h -= t5ease(t, cue('a7', 2) + 0.5, 0.8);
  return h;
}
function t5Span4() { return Math.max(1.2, cue('a4', 1) + 0.6 - cue('a4', 0)); }   // a4: the day counter runs 1 to 10 in this time
function t5Days(t) {                      // orbit time on the map, in days
  const c0 = cue('a1', 0), c1 = cue('a1', 1);
  let d = (1 / 14.348) * lin(t, c0, 1.3);
  d += (0.99 - 1 / 14.348) * t5ease(t, c0 + 1.3, Math.max(0.8, c1 + 0.5 - c0 - 1.3));
  d += 1.01 * t5ease(t, cue('a2', 1), 1.8);
  d += 8 * t5ease(t, cue('a4', 0), t5Span4());
  return d;
}
function t5Map(t) {
  const a = Math.min(fade(t, S('a1'), 0.6), fadeOut(t, S('T1'), 0.5));
  if (a <= 0) return;
  const B = T5M, so = K4.ssoOrbit(t5AltL(t) + T5_LOCK, 20), o = so.o, Tn = so.S.Tn, tau = t5Days(t) * 86400;
  grp(a, () => {
    const M = worldMap(B.x, B.y, B.w, B.h, {});
    if (tau > Tn) { const t2 = Math.min(tau, 2.05 * 86400); M.track(K4.track(o, Tn, t2, Math.ceil((t2 - Tn) / Tn * 36)), rgba(C.a, 0.72), 1.25); }
    if (tau > 2.05 * 86400) M.track(K4.track(o, 2.05 * 86400, tau, Math.ceil((tau - 2.05 * 86400) / Tn * 36)), rgba(C.a, 0.4), 0.9);
    M.track(K4.track(o, 0, Math.min(tau, Tn), 64), C.star, 2.8);
    const rp = lin(t, cue('a4', 2), 1.4);                      // the 144th lap retraces the first
    if (rp > 0 && rp < 1) grp(Math.sin(Math.PI * rp), () => M.track(K4.track(o, 0, Tn * rp, 64), C.starHot, 5));
    const p = K4.sub(o, rp > 0 && rp < 1 ? Tn * rp : tau), xy = M.xy(p[0], p[1]);
    if (t > cue('a1', 0) - 0.4) sat(xy[0], xy[1], 1);
    const zb = fade(t, cue('a1', 2), 0.4);                     // the box of the zoom window: ±1,500 km around the first crossing
    if (zb > 0) grp(zb, () => {
      const x0 = M.X(20 - 13.5), x1 = M.X(20 + 13.5), y0 = M.Y(6), y1 = M.Y(-6);
      ctx.save(); ctx.strokeStyle = C.text; ctx.lineWidth = 1.6; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0); ctx.restore();
      line(x0, y1, T5Z.x - 10, T5Z.y - 30, hx(C.ink2, '66'), 1.2, [4, 4]); line(x1, y1, T5Z.x + T5Z.w + 10, T5Z.y - 30, hx(C.ink2, '66'), 1.2, [4, 4]);
    });
  });
}
function t5ZoomX(km) { return T5Z.x + T5Z.w / 2 + km / T5Z.span * T5Z.w; }
function t5Zoom(t) {
  const a = Math.min(fade(t, cue('a1', 2), 0.5), fadeOut(t, S('T1'), 0.5));
  if (a <= 0) return;
  const Z = T5Z, Q = K4.sso(t5AltL(t) + T5_LOCK).Q, ret = K4.returns(Q, 10), sp4 = t5Span4();
  if (t > cue('a7', 0)) ret.forEach((r) => { r.miss = (r.d - Math.round(14.3 * r.d) / Q) * K4.EQ_KM; });   // a7: each line keeps its lap (no jump across the window)
  const lines = [], dimO = 1 - 0.6 * window01(t, cue('a7', 1), cue('a7', 2) + 1.2, 0.4, 0.5);
  for (let d = 1; d <= 9; d++) { const la = fade(t, cue('a2', 1) + 0.22 * (d - 1), 0.2) * dimO; if (la > 0) lines.push({ d: d, miss: ret[d - 1].miss, a: la, col: C.a }); }
  grp(a, () => {
    zoomBar(Z.x, Z.y, Z.w, Z.h, { spanKm: Z.span, lines: lines, gold: 1 });
    text(T('each line: one day · its distance from the first track, along the equator'), 640, Z.y + Z.h + 38 > 590 ? 586 : Z.y + Z.h + 38, C.muted, F.UI(15, 600));
    // a3 «fourteen»: the ten equal steps of 280 km
    const st = window01(t, cue('a3', 1), S('a5'), 0.4, 0.5);
    if (st > 0) grp(st, () => { for (let k = -5; k <= 4; k++) { const x = t5ZoomX(k * K4.EQ_KM / 143); tri([x, Z.y + Z.h - 1], [x - 5, Z.y + Z.h - 9], [x + 5, Z.y + Z.h - 9], rgba(C.star, 0.8)); } });
    // a4: each day line flashes as the day counter passes it
    for (let d = 1; d <= 9; d++) {
      const td = cue('a4', 0) + sp4 * (d - 1) / 9, f = lin(t, td, 0.5);
      if (f > 0 && f < 1) { const x = t5ZoomX(ret[d - 1].miss); grp(1 - f, () => { line(x, Z.y + 2, x, Z.y + Z.h - 2, C.starHot, 4); circle(x, Z.y + Z.h / 2, 8 + 14 * f, C.starHot, 2); }); }
    }
    // a2: the closest day so far, day 3
    const dm = window01(t, cue('a2', 1) + 0.6, cue('a3', 0) + 0.3, 0.3, 0.3);
    if (dm > 0) grp(dm, () => { const x = t5ZoomX(ret[2].miss), y = Z.y + Z.h / 2; dim(t5ZoomX(0) + 2, y, x - 2, y, 1, null); tagPad(t5Km(125), x + 50, y, C.text, F.SN(17)); });
    // day 10: it appears when the counter reaches 10 at its 770 km place and slides onto the gold line at «exactly»
    const t10 = cue('a4', 0) + sp4, arr = cue('a4', 2);
    if (t > t10 - 0.1) {
      const u = eo3(lin(t, t10, Math.max(0.6, arr - t10))), m10 = t > arr + 0.05 ? ret[9].miss : mixN(1349, ret[9].miss, u), x = t5ZoomX(m10);
      grp(fade(t, t10 - 0.1, 0.3), () => {
        ctx.save(); ctx.beginPath(); ctx.rect(Z.x, Z.y - 24, Z.w, Z.h + 26); ctx.clip();
        const on = t > arr && t < cue('a7', 1);
        line(x, Z.y + 3, x, Z.y + Z.h - 3, on ? C.c : C.a, on ? 4 : 2.4); text('10', x + 22 * clamp(1 - Math.abs(x - t5ZoomX(0)) / 40), Z.y - 12, on ? C.c : C.a, F.SN(15));
        ctx.restore();
      });
      const fl = lin(t, arr, 0.8);
      if (fl > 0 && fl < 1) grp(1 - fl, () => circle(t5ZoomX(0), Z.y + Z.h / 2, 10 + 40 * fl, C.starHot, 3));
      const ck = window01(t, arr + 0.1, cue('a7', 1), 0.3, 0.3);
      if (ck > 0) grp(ck, () => checkMark(t5ZoomX(0) + 40, Z.y + Z.h / 2, 1.3, C.ok));
    }
    // a7 «misses»: 84 km
    const ms = window01(t, cue('a7', 1) + 0.6, cue('a7', 2) + 0.6, 0.3, 0.4);
    if (ms > 0) grp(ms, () => { const x = t5ZoomX(ret[9].miss), y = Z.y + Z.h / 2; dim(x + 2, y, t5ZoomX(0) - 2, y, 1, null, 0, 0, 'center', null, C.d); tagPad(t5Km(84), x - 46, y, C.d, F.SN(18)); });
  });
}
function t5Column(t) {
  const a = Math.min(fade(t, S('a2') + 0.1, 0.4), fadeOut(t, S('T1'), 0.5));
  if (a <= 0) return;
  const xa = X(870), xb = X(1090), h = t5Alt(t), Q = K4.sso(h + T5_LOCK).Q;
  grp(a, () => {
    const moving = (t > cue('a3', 0) && t < cue('a3', 0) + 1.9) || (t > cue('a7', 0) && t < cue('a7', 0) + 0.6) || (t > cue('a7', 2) + 0.4 && t < cue('a7', 2) + 1.2);
    readout(T('altitude'), t5Km(Math.round(h)), xa, 112, moving ? C.star : C.text, 200);
    const gold = t > cue('a3', 1);
    readout(T('laps a day'), gold && t < cue('a7', 1) + 0.2 ? '14.3' : Q.toFixed(3), xb, 112, gold && t < cue('a7', 1) + 0.2 ? C.star : C.text, 200);
    // a4: the day and lap counters
    const cA = window01(t, cue('a4', 0) - 0.2, S('a5') + 0.3, 0.3, 0.4), sp4 = t5Span4();
    if (cA > 0) grp(cA, () => {
      const u = lin(t, cue('a4', 0), sp4), d = 1 + Math.floor(9 * u + 1e-9), n = Math.round(143 * eio3(u));
      readout(T('day'), String(d), xa, 222, d === 10 ? C.star : C.text, 200);
      readout(T('laps'), K4.fmt(n), xb, 222, n === 143 ? C.star : C.text, 200);
    });
    t5Term(t);
  });
}
// a5 to a7: the term, the formula, the repeat cycle; a6 the table; a7 the lock opens, and the sawtooth of corrections
function t5Term(t) {
  const ta = fade(t, cue('a5', 0), 0.45);
  if (ta <= 0) return;
  const y = 208, f = F.DISP(52), s = T('Repeat ground track orbit'), w = measure(s, f), op = t < cue('a7', 2) + 0.5 ? smooth(t, cue('a7', 1), 0.4) : 1 - smooth(t, cue('a7', 2) + 0.5, 0.4);
  grp(ta, () => {
    text(s, T5COL + T5SG * 22, y, C.text, f);
    lockIcon(T5COL - T5SG * (w / 2 + 10), y + 2, 1.3, op, op > 0.5 ? C.d : C.star);
  });
  const fa = fade(t, cue('a5', 1), 0.4);
  if (fa > 0) grp(fa, () => {
    const fn = F.UI(28, 700), nf = F.SN(30);
    card(T5COL - 210, 246, 420, 58, null, 'e6');
    const ext = t5Runs([['143', C.star, nf], [T('laps'), C.text], ['=', C.muted, nf], ['10', C.star, nf], [T('days'), C.text]], T5COL, 276, fn, 'center');
    const ca = fade(t, cue('a5', 2), 0.4);
    if (ca > 0) grp(ca, () => {
      const x0 = Math.min(ext[3][0], ext[4][0]), x1 = Math.max(ext[3][1], ext[4][1]), yy = 314;
      line(x0, yy, x1, yy, C.star, 2.2); line(x0, yy - 6, x0, yy, C.star, 2.2); line(x1, yy - 6, x1, yy, C.star, 2.2);
      text(T('repeat cycle'), (x0 + x1) / 2, yy + 20, C.star, F.UI(20, 800));
    });
  });
  // a6: two rows of a small table
  const ra = fadeOut(t, cue('a7', 0), 0.5);
  [['Sentinel-2', 143, 10, cue('a6', 0)], ['Landsat', 233, 16, cue('a6', 1)]].forEach(([nm, n, d, t0], i) => {
    const p = fade(t, t0, 0.4) * ra; if (p <= 0) return;
    const yy = 372 + 38 * i, sl = (1 - eo3(clamp(p))) * 20;
    grp(p, () => {
      ctx.save(); ctx.fillStyle = rgba(C.panel, 0.85); rrect(RX(730 + T5SG * sl * 0, 500), yy - 17, 500, 34, 8); ctx.fill(); ctx.restore();
      text(nm, X(748) + T5SG * sl, yy + 1, C.text, F.UI(21, 700), AL('left'));
      text(unitStr(n, 'laps'), X(1010), yy + 1, C.a, F.UI(21, 700));
      text(unitStr(d, 'days'), X(1150), yy + 1, C.star, F.UI(21, 700));
    });
  });
  // a7 «corrects»: a puff on the satellite and the sawtooth of altitude
  const sa = fade(t, cue('a7', 2), 0.4);
  if (sa > 0) grp(sa, () => {
    const gx = RX(760, 440), gy = 352, gw = 440, gh = 70, u = lin(t, cue('a7', 2), 2.6), N = 4;
    ctx.save(); ctx.fillStyle = rgba(C.panel, 0.85); ctx.fillRect(gx, gy, gw, gh); ctx.strokeStyle = C.line; ctx.strokeRect(gx, gy, gw, gh); ctx.restore();
    line(gx, gy + 16, gx + gw, gy + 16, hx(C.star, '99'), 1.2, [5, 4]);
    tagPad(t5Km(786), HE ? gx + gw - 38 : gx + 38, gy + 16, C.star, F.SN(13));
    const yv = (q) => { const ph = (q * N) % 1; return gy + 16 + 38 * ph; };
    ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.4; ctx.beginPath();
    let last = [gx, gy + 16];
    for (let k = 0; k <= 160 * u; k++) { const q = k / 160, x = gx + gw * q, yy = yv(q); if (k && yv(q) < yv((k - 1) / 160)) { ctx.lineTo(x, yv((k - 1) / 160) + 0.5); } k ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); last = [x, yy]; }
    ctx.stroke(); ctx.restore();
    saticon(last[0], last[1] - 14, 0.7, 0);
    const ph = (u * N) % 1;
    if (u > 0.02 && u < 1 && ph < 0.12) flame(last[0] - 6, last[1] + 4, 0.45);
    text(T('altitude over time'), gx + gw / 2, gy + gh + 14, C.muted, F.UI(14, 600));
  });
}

/* ================================================================== B · track spacing */
const T5S = { x: 120, y: 294, w: 1040, h: 104 };
// the equator strip between two tracks of day 1, east to the right; lines at the centres of the cells (so day 1 is not on the edge)
// o: {days, revs, swath 290, lineA (day -> alpha), swathA (j -> alpha), holes 0, labels 1, second 0 (a second day number, 5 days later), shift (j -> km)}
function t5Grid(x, y, w, h, o) {
  const D0 = o.days, R0 = o.revs || K4.familyRevs(D0), sp = K4.EQ_KM / R0, Wk = o.swath || 290, span = sp * D0, Xk = (km) => x + (km + sp / 2) / span * w;
  const dayAt = []; for (let n = 0; n < R0; n++) { const j = (n * D0) % R0; if (j < D0) dayAt[j] = Math.floor(n * D0 / R0) + 1; }
  if (o.bg !== false) { ctx.save(); ctx.fillStyle = rgba(C.bg2, 0.95); ctx.fillRect(x, y, w, h); ctx.restore(); }
  if (o.holes) grp(o.holes, () => { ctx.fillStyle = rgba(C.d, 0.5); ctx.fillRect(x, y, w, h); });
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  if (o.swathA) for (let j = 0; j < D0; j++) { const sa = o.swathA(j); if (sa > 0) { const xs = o.shift ? o.shift(j) : 0, x0 = Xk(j * sp + xs - Wk / 2), ww = Xk(Wk) - Xk(0); if (o.holes) { ctx.fillStyle = rgba(C.bg2, sa); ctx.fillRect(x0, y, ww, h); } ctx.fillStyle = rgba(C.c, 0.42 * sa); ctx.fillRect(x0, y, ww, h); } }
  ctx.restore();
  for (let j = 0; j < D0; j++) {
    const la = o.lineA ? o.lineA(dayAt[j]) : 1; if (la <= 0) continue;
    const xx = Xk(j * sp + (o.shift ? o.shift(j) : 0)), first = dayAt[j] === 1, col = o.col || (first ? C.star : hx(C.text, 'dd'));
    grp(la, () => {
      line(xx, y, xx, y + h, col, first ? 2.8 : 1.8);
      if (o.labels !== 0) grp(o.labels === undefined ? 1 : o.labels, () => text(String(dayAt[j]), xx, y - 14, first ? C.star : C.text, F.SN(o.fs || 17)));
      if (o.second) grp(o.second, () => text(String((dayAt[j] + 4) % 10 + 1), xx, y - 36, C.a, F.SN(o.fs || 17)));
    });
  }
  ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); ctx.restore();
  return { X: Xk, sp: sp, dayAt: dayAt, span: span };
}
function t5StripFrame(t, a) {            // labels around the strip
  const S5 = T5S;
  grp(a, () => {
    text(T('the equator, seen from above'), S5.x, S5.y + S5.h + 22, C.muted, F.UI(16, 600), 'left');   // at the west end: the arrow «east» holds the east end in both languages
    arrow(S5.x + S5.w - 70, S5.y + S5.h + 22, S5.x + S5.w, S5.y + S5.h + 22, C.muted, 1.6); text(T('east'), S5.x + S5.w - 80, S5.y + S5.h + 22, C.muted, F.UI(16, 600), 'right');
  });
}
function t5SceneB(t) {
  const a = Math.min(fade(t, S('T1') + 0.2, 0.5), fadeOut(t, S('b5'), 0.5));
  if (a > 0) grp(a, () => {
    const S5 = T5S, toThree = t5ease(t, cue('b4', 0), 0.9);
    // b1: the question
    const qa = window01(t, S('b1'), cue('b2', 0) + 0.2, 0.4, 0.4);
    if (qa > 0) grp(qa, () => {
      card(340, 92, 600, 128, C.line, 'f0');
      text(T('Why not lock to a single day?'), 640, 132, C.text, F.UI(32, 800));
      const ca = fade(t, cue('b1', 0), 0.4);
      if (ca > 0) grp(ca, () => { calendarStrip(HE ? 640 + 150 : 640 - 150, 168, 300, 10, () => true, C.c); });
    });
    // the 10-day grid (fades as the 3-day grid comes in)
    const g10 = 1 - toThree;
    const lineA = (d) => fade(t, cue('b2', 0) + 0.16 * (d - 1), 0.2);
    const swA = (j) => (t < cue('b3', 1) ? (j === 0 ? fade(t, cue('b3', 0), 0.4) : 0) : lin(t, cue('b3', 1) + 0.08 * j, 0.3));
    let G = null;
    if (g10 > 0) grp(g10, () => {
      ctx.save(); ctx.fillStyle = rgba(C.bg2, 0.95); ctx.fillRect(S5.x, S5.y, S5.w, S5.h); ctx.restore();
      G = t5Grid(S5.x, S5.y, S5.w, S5.h, { days: 10, revs: 143, lineA: lineA, swathA: swA, bg: false,
        shift: (j) => { const G3 = Math.round(j * 3 / 10) % 3; return (G3 * K4.EQ_KM / 43 - j * K4.EQ_KM / 143) * toThree; } });
    });
    const g3 = toThree;
    let G3 = null;
    if (g3 > 0) grp(g3, () => {
      G3 = t5Grid(S5.x, S5.y, S5.w, S5.h, { days: 3, revs: 43, lineA: () => 1, bg: false, holes: fade(t, cue('b4', 2), 0.5),
        swathA: () => fade(t, cue('b4', 2), 0.5) });
    });
    if (!G) G = { X: (km) => S5.x + (km + 140.1) / 2802.4 * S5.w, sp: 280.2 };
    t5StripFrame(t, fade(t, S('b1') + 0.3, 0.5));
    // b2: the fraction, = 280 km, the dim and the term
    const fa = window01(t, cue('b2', 1), cue('b4', 0) + 0.3, 0.4, 0.4);
    if (fa > 0) grp(fa, () => t5FracRow(t, 640, 194));
    const da = window01(t, cue('b2', 2) + 0.2, cue('b4', 0), 0.4, 0.4);
    if (da > 0) grp(da, () => {
      const x0 = G.X(0), x1 = G.X(G.sp), y = S5.y + S5.h + 52;
      dim(x0, y, x1, y, smooth(t, cue('b2', 2) + 0.2, 0.5), null); line(x0, S5.y + S5.h + 36, x0, y + 8, hx(C.text, '55'), 1); line(x1, S5.y + S5.h + 36, x1, y + 8, hx(C.text, '55'), 1);
      text(T('track spacing') + ' · ' + t5Km(280), x0 + 10, y + 30, C.text, F.UI(20, 700), 'left');
    });
    // b3: the first swath, all the swaths, no gaps
    const sa = window01(t, cue('b3', 0) + 0.2, cue('b4', 0), 0.4, 0.4);
    if (sa > 0) grp(sa, () => tagPad(T('swath') + ' · ' + t5Km(290), G.X(0) + 70, S5.y + S5.h / 2, C.c, F.UI(19, 800)));
    const ok = window01(t, cue('b3', 2), cue('b4', 0), 0.4, 0.4);
    if (ok > 0) grp(ok, () => { checkMark(S5.x + S5.w - 40, S5.y - 46, 1.4, C.ok); text(T('no gaps'), S5.x + S5.w - 62, S5.y - 45, C.ok, F.UI(22, 800), 'right'); });
    // b4: the cycle readout, 932 km and 43 tracks, covered 31 %, a house between the tracks
    const ra = window01(t, cue('b2', 0) - 0.2, S('b5'), 0.4, 0.4);
    if (ra > 0) grp(ra, () => {
      const d = toThree > 0.5 ? 3 : 10;
      readout(T('cycle'), unitStr(d, 'days'), X(220), 196, toThree > 0.05 && toThree < 0.95 ? C.star : C.text, 180);
      const n4 = fade(t, cue('b4', 1), 0.4);
      if (n4 > 0) grp(n4, () => text(T('43 tracks'), X(220), 262, C.text, F.UI(20, 700)));
    });
    if (G3) {
      const d3 = window01(t, cue('b4', 1), S('b5'), 0.4, 0.4);
      if (d3 > 0) grp(d3, () => {
        const x0 = G3.X(0), x1 = G3.X(G3.sp), y = S5.y + S5.h + 52;
        dim(x0, y, x1, y, smooth(t, cue('b4', 1), 0.5), null); line(x0, S5.y + S5.h + 36, x0, y + 8, hx(C.text, '55'), 1); line(x1, S5.y + S5.h + 36, x1, y + 8, hx(C.text, '55'), 1);
        tagPad(t5Km(932), (x0 + x1) / 2, y, C.text, F.SN(20));
      });
      const cv = fade(t, cue('b4', 2), 0.4);
      if (cv > 0) grp(cv * fadeOut(t, S('b5'), 0.4), () => readout(T('covered'), '31%', X(1070), 196, C.c, 180));
      const hs = pop(t, cue('b4', 3), 0.45);
      if (hs.on) {
        const hx0 = (G3.X(0) + G3.X(G3.sp)) / 2, hy = S5.y + S5.h - 18;
        popAt(hs, hx0, hy, () => { houseIcon(hx0, hy, 0.2, { lit: 0.6 }); tagPad(T('not imaged'), hx0, S5.y + 22, C.d, F.UI(18, 800)); });
      }
    }
  });
  t5Deal(t);
  t5Revisit(t);
}
function t5FracRow(t, cx, y) {           // Earth's circumference / number of laps = 40,075 km / 143 = 280 km, in reading order
  const fw = F.UI(21, 700), fn = F.SN(22), q = fade(t, cue('b2', 2), 0.4);
  const b1 = t5FracW(T("Earth's circumference"), T('number of laps'), fw), b2 = t5FracW(t5Km('40,075'), '143', fn), eqw = 34, b3 = measure(t5Km(280), F.SN(30));
  const total = b1 + eqw + b2 + (eqw + b3 + 10) * q;
  card(cx - total / 2 - 22, y - 52, total + 44, 104, null, 'e6');
  let cur = cx - T5SG * total / 2;
  const put = (w, fn2) => { const c = cur + T5SG * w / 2; fn2(c); cur += T5SG * w; };
  put(b1, (c) => t5Frac(T("Earth's circumference"), T('number of laps'), c, y, fw, C.text));
  put(eqw, (c) => text('=', c, y, C.muted, F.SN(28)));
  put(b2, (c) => t5Frac(t5Km('40,075'), '143', c, y, fn, C.text));
  if (q > 0) grp(q, () => { put(eqw, (c) => text('=', c, y, C.muted, F.SN(28))); put(b3 + 10, (c) => text(t5Km(280), c, y + 1, C.star, F.SN(30))); });
}
function t5MiniStrip(x, y, w, h, days, a, holes) {   // a small strip: n lines with their swaths
  grp(a, () => t5Grid(x, y, w, h, { days: days, revs: days === 3 ? 43 : 143, labels: 0, swathA: () => 1, holes: holes ? 1 : 0, lineA: () => 1 }));
}
function t5Deal(t) {
  const a = Math.min(fade(t, S('b5'), 0.5), fadeOut(t, S('b6'), 0.5));
  if (a <= 0) return;
  const cx = 640, cy = 176, s = 1.15, gA = lin(t, cue('b5', 0), 0.6), cA = lin(t, cue('b5', 1), 0.6);
  grp(a, () => {
    grp(fade(t, S('b5') + 0.2, 0.4), () => kicker(T('THE DEAL'), cx, 62, C.star));
    dealScale(cx, cy, { s: s, givesA: gA, costsA: cA, gCol: C.ink2, cCol: C.ink2, text: false });
    [[-T5SG, gA, 'short cycle', [['frequent visits', C.c], ['sparse grid', C.d]], 3], [T5SG, cA, 'long cycle', [['dense grid', C.c], ['rare visits', C.d]], 10]].forEach(([side, w, title, chips, days]) => {
      if (w <= 0) return;
      const px = cx + side * 150 * s, wy = cy + 70 * s - 22 * s - (1 - eo3(clamp(w))) * 120 * s;
      grp(clamp(w * 2), () => text(T(title), px, wy + 1, C.sky, F.UI(19, 800)));
      chips.forEach(([c, col], k) => { const p = pop(t, (side === -T5SG ? cue('b5', 0) : cue('b5', 1)) + 0.3 + 0.25 * k, 0.4); popAt(p, px, 342 + 50 * k, () => iconChip(c, px, 342 + 50 * k, col, null, { stroke: col })); });
      t5MiniStrip(px - 130, 448, 260, 44, days, fade(t, (side === -T5SG ? cue('b5', 0) : cue('b5', 1)) + 0.8, 0.4), days === 3);
    });
  });
}
function t5Revisit(t) {
  const a = Math.min(fade(t, S('b6'), 0.5), fadeOut(t, S('T2'), 0.5));
  if (a <= 0) return;
  const sx = RX(60, 700), sy = 300, gc = [X(1030), 206], R = 66, rho = 1.42, inc = 98.6, node = 38;
  grp(a, () => {
    t5Grid(sx, sy, 700, 96, { days: 10, revs: 143, swathA: () => 1, second: fade(t, cue('b6', 2), 0.5), fs: 16 });
    text(T('the equator, seen from above'), HE ? sx + 700 : sx, sy + 96 + 22, C.muted, F.UI(16, 600), HE ? 'right' : 'left');
    const G = globe(gc[0], gc[1], R, { lat0: 22, lon0: 10 });
    G.ring(inc, node, rho, C.b, 2.4, rgba(C.b, 0.3));
    const u0 = (t - S('b6')) * 1.1, put = (u, col) => { const la = Math.asin(Math.sin(inc * D2R) * Math.sin(u)) / D2R, lo = node + Math.atan2(Math.cos(inc * D2R) * Math.sin(u), Math.cos(u)) / D2R, p = G.P(la, lo, rho); if (!p.hid) { if (col) orbDot(p.x, p.y, col, 5.5); else sat(p.x, p.y, 1); } };
    put(u0, null);
    const p2 = fade(t, cue('b6', 0), 0.4);
    if (p2 > 0) grp(p2, () => put(u0 + Math.PI * t5ease(t, cue('b6', 1), 1.0) + 0.6 * (1 - t5ease(t, cue('b6', 1), 1.0)), C.a));
    const oa = fade(t, cue('b6', 1) + 0.9, 0.4);
    if (oa > 0) grp(oa, () => tagPad('180°', gc[0], gc[1] + R * rho + 22, C.a, F.SN(18)));
    const rv = fade(t, cue('b6', 2), 0.4);
    if (rv > 0) grp(rv, () => readout(T('every place, once every'), unitStr(10, 'days') + ' → ' + unitStr(5, 'days'), gc[0], 404, C.c));
    const tm = fade(t, cue('b6', 3), 0.5);
    if (tm > 0) grp(tm, () => text(T('revisit time'), gc[0], 500, C.c, F.DISP(50)));
  });
}

/* ================================================================== C · the frozen orbit */
const T5E = { a: 150, er: 54, field: 32.4 * D2R };   // the plane view: semi-major axis (px), the Earth's radius (px), the field's angle
const T5_RATE = 360 / 122;                           // degrees a day the ellipse turns (the topic's 122 days)
function t5Day(t) {                                  // the simulated day of section C
  let d = 19.5 * t5ease(t, cue('c1', 2), Math.max(0.8, cue('c2', 0) - cue('c1', 2)));
  d += 61.1 * t5ease(t, cue('c2', 0) + 0.3, Math.max(0.8, cue('c2', 1) - cue('c2', 0) - 0.3));
  d += 159.4 * t5ease(t, cue('c2', 2), 2.2);
  d += 60 * lin(t, cue('c2', 2) + 2.2, 50);         // it keeps turning slowly until c3 sets it
  return d;
}
function t5Omega(t) {                               // the perigee's direction (math angle): turning clockwise, set over the north in c3
  const free = T5E.field + (19.5 - t5Day(t)) * T5_RATE * D2R;
  const set = t5ease(t, cue('c3', 1), 1.0);
  if (set <= 0) return free;
  const fz = cue('c3', 1) + 1.0, wob = t < fz ? 0 : 0.18 * Math.sin((t - fz) * 4.2) * (1 - t5ease(t, cue('c3', 2), 1.4)) * fade(t, fz, 0.3);
  let tgt = Math.PI / 2; const f0 = free; while (tgt > f0) tgt -= 2 * Math.PI; while (tgt < f0 - Math.PI) tgt += 2 * Math.PI;   // the nearest turn
  return mixN(f0, tgt, set) + wob;
}
function t5Ecc(t) { return mixN(0.3, 0.1, t5ease(t, cue('c3', 0), 0.9)); }   // displayed (×100)
function t5SceneC(t) {
  const a = Math.min(fade(t, S('T2') + 0.2, 0.5), fadeOut(t, S('c5'), 0.5));
  if (a <= 0) return;
  const cx = X(330), cy = 330, om = t5Omega(t), e = t5Ecc(t), k = T5E.a / 7164;
  grp(a, () => {
    const glow = fade(t, cue('c4', 2), 0.5);
    const f = orbitFace({ fx: cx, fy: cy, k: k, a: 7164, e: e, dir: om + Math.PI, earth: false, col: C.b, w: 2.8, glow: glow });
    earth(cx, cy, T5E.er);
    // the field on the rim, 32° N
    const fa = fade(t, S('c2'), 0.4), fP = [cx + T5E.er * Math.cos(T5E.field), cy - T5E.er * Math.sin(T5E.field)];
    if (fa > 0) grp(fa * fadeOut(t, cue('c3', 1), 0.5), () => {
      const nu = T5E.field - om, r = T5E.a * (1 - e * e) / (1 + e * Math.cos(nu)), Q = [cx + r * Math.cos(T5E.field), cy - r * Math.sin(T5E.field)];
      line(fP[0], fP[1], Q[0], Q[1], C.star, 4); dot(fP[0], fP[1], 5.5, C.star); circle(fP[0], fP[1], 5.5, C.starHot, 1.4);
      const pr = [-Math.sin(T5E.field), -Math.cos(T5E.field)];          // perpendicular to the bar, toward the north
      tagPad(T('field · 32° N'), fP[0] + pr[0] * 66 - 6, fP[1] + pr[1] * 66 + 4, C.star, F.UI(17, 700));
    });
    // c1 «perfect»: perigee and apogee
    const pa = window01(t, cue('c1', 1), cue('c3', 1), 0.4, 0.4);
    if (pa > 0) grp(pa, () => {
      const P = f.peri, A = f.apo; dot(P[0], P[1], 5, C.text); dot(A[0], A[1], 5, C.text);
      const lab = (Pt, s) => { const dx = Pt[0] - cx, dy = Pt[1] - cy, L = Math.hypot(dx, dy) || 1; tagPad(T(s), Pt[0] + dx / L * 52, Pt[1] + dy / L * 30, C.ink2, F.UI(17, 700)); };
      lab(P, 'perigee'); lab(A, 'apogee');
    });
    // c3 «northernmost»: the gold mark at the top
    const nm = fade(t, cue('c3', 1) + 0.5, 0.4);
    if (nm > 0) grp(nm, () => { const P = f.peri; circle(P[0], P[1], 9, C.star, 2.5); tagPad(T('northernmost point'), P[0], cy - Math.hypot(P[0] - cx, P[1] - cy) - 66, C.star, F.UI(18, 800)); });
    // c3 «cancel»: two opposite pushes that shrink to nothing
    const ar = window01(t, cue('c3', 1) + 1.0, cue('c3', 2) + 1.6, 0.4, 0.5), sh = 1 - t5ease(t, cue('c3', 2), 1.4);
    if (ar > 0 && sh > 0.02) grp(ar, () => {
      const top = f.peri, R = Math.hypot(top[0] - cx, top[1] - cy) + 28, sw = 50 * D2R * sh;
      t5Arc(cx, cy, R, Math.PI / 2 - 0.08, Math.PI / 2 - 0.08 - sw, C.b, 3.2);      // flattening: clockwise
      t5Arc(cx, cy, R, Math.PI / 2 + 0.08, Math.PI / 2 + 0.08 + sw, C.a, 3.2);      // north-south asymmetry: the other way
      const lp = (an, r) => [cx + r * Math.cos(an), cy - r * Math.sin(an)], L1 = lp(Math.PI / 2 - 0.08 - 50 * D2R, R + 40), L2 = lp(Math.PI / 2 + 0.08 + 50 * D2R, R + 40);
      tagPad(T('flattening'), L1[0] + 30, L1[1], C.b, F.UI(17, 700)); tagPad(T('north-south asymmetry'), L2[0] - 60, L2[1], C.a, F.UI(17, 700));
    });
    // c4 «seven»: the satellite keeps running round the fixed ellipse
    const sv = fade(t, cue('c4', 1), 0.4);
    if (sv > 0) grp(sv, () => {
      const Mm = -(t - cue('c4', 1)) * 1.3 - Math.PI * 0.3, p = f.pt(Mm), q = f.pt(Mm - 0.05), dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1;
      arrow(p[0], p[1], p[0] + dx / L * 48, p[1] + dy / L * 48, C.c, 3); sat(p[0], p[1], 1);
      tagPad(unitStr('7.5', 'km/s'), cx, cy + T5E.a + 52, C.c, F.SN(20));
    });
    const gl = fade(t, cue('c4', 2) + 0.3, 0.4);
    if (gl > 0) grp(gl, () => { tagPad(T('shape'), cx - T5E.a - 30, cy + 40, C.ice, F.UI(18, 800)); tagPad(T('orientation'), cx + T5E.a + 30, cy + 40, C.ice, F.UI(18, 800)); });
    // readouts under the graph: one turn in 122 days; e ≈ 0.001
    const r1 = window01(t, cue('c1', 2), cue('c3', 1), 0.4, 0.4);
    if (r1 > 0) grp(r1, () => readout(T('full turn'), unitStr(122, 'days'), X(830), 440, C.b, 200));
    const r2 = fade(t, cue('c3', 0), 0.4);
    if (r2 > 0) grp(r2, () => readout(T('eccentricity'), '≈ 0.001', X(1080), 440, C.star, 200));
    // c4: the term
    const tm = fade(t, cue('c4', 0), 0.5);
    if (tm > 0) grp(tm, () => text(T('frozen orbit'), X(955), 546, C.ice, F.DISP(58)));
    t5Graph(t);
  });
}
function t5Arc(cx, cy, r, a0, a1, col, w) {      // an arc round (cx, cy) from math angle a0 to a1, with a head at a1
  if (Math.abs(a1 - a0) < 0.02) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore();
  const s = Math.sign(a1 - a0), b = a1 - s * 0.07; arrow(cx + r * Math.cos(b), cy - r * Math.sin(b), cx + r * Math.cos(a1), cy - r * Math.sin(a1), col, w);
}
function t5Graph(t) {
  const a = fade(t, cue('c1', 2), 0.4);
  if (a <= 0) return;
  const gx = HE ? 90 : 730, gy = 118, gw = 470, gh = 210, flat = t5ease(t, cue('c4', 3), 1.4);
  const up = Math.min(240, t5Day(t)), now = up < 239.5 ? up : undefined;
  grp(a, () => {
    text(T('altitude over latitude 32° N'), gx + gw / 2, gy - 22, C.ink2, F.UI(18, 700));
    const g = frozenGraph(gx, gy, gw, gh, { ecc: 0.003, flat: flat, upTo: up, now: now, col: C.b });
    text(T('days'), gx + gw / 2, gy + gh + 34, C.muted, F.UI(15, 600));
    const la = window01(t, cue('c2', 2) + 0.8, cue('c4', 3), 0.4, 0.4);
    if (la > 0) grp(la, () => { const lo = g.Y(786 + 13), hi = g.Y(786 - 13), xm = gx + gw - 26; dim(xm, lo, xm, hi, 1, null); tagPad(T('eccentricity 0.003 · 26 km'), gx + gw / 2, gy + 22, C.b, F.UI(17, 700)); });
    const fl = fade(t, cue('c4', 3) + 1.0, 0.4);
    if (fl > 0) grp(fl, () => tagPad(T('the same altitude, every pass'), gx + gw / 2, gy + 22, C.ice, F.UI(18, 800)));
  });
}
function t5IdCard(t) {
  const a = Math.min(fade(t, S('c5'), 0.5), fadeOut(t, S('T3'), 0.5));
  if (a <= 0) return;
  const x = 260, y = 124, w = 760, h = 316;
  grp(a, () => {
    idCard(x, y, w, h, 'Sentinel-2', 1);
    const rows = [['sun-synchronous', 'the same light', C.b], ['repeat ground track', 'the same angle', C.a], ['frozen', 'the same altitude', C.ice]];
    const glyph = (i, gx, gy) => {
      if (i === 0) sunDisc(gx, gy, 9);
      else if (i === 1) orbitGlyph('repeat', gx, gy, 0.42, t);
      else { ctx.save(); ctx.strokeStyle = C.ice; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(gx, gy, 17, 11, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); earth(gx + 4, gy, 5); }
    };
    rows.forEach(([k, v, col], i) => {
      const yy = y + 98 + 70 * i, ka = Math.max(0.28 * fade(t, S('c5') + 0.5 + 0.3 * i, 0.4), fade(t, cue('c5', i), 0.35)), va = fade(t, cue('c5', 3 + i), 0.35);
      ctx.save(); ctx.fillStyle = rgba(C.panel3, 0.5); rrect(x + 24, yy - 26, w - 48, 52, 10); ctx.fill(); ctx.restore();
      if (ka > 0) grp(ka, () => { glyph(i, X(x + 52), yy); text(T(k), X(x + 84), yy + 1, col, F.UI(27, 800), AL('left')); });
      if (va > 0) grp(va, () => { arrowP(X(x + 370), yy, X(x + 430), yy, smooth(t, cue('c5', 3 + i), 0.3), C.muted, 2.2); text(T(v), X(x + 452), yy + 1, C.c, F.UI(27, 800), AL('left')); });
    });
    const d = fade(t, cue('c5', 5) + 0.6, 0.5);
    if (d > 0) grp(d, () => text(t5Km(786) + ' · 10:30 · ' + unitStr(10, 'days'), 640, y + h - 30, C.muted, F.SN(22)));
  });
}

/* ================================================================== E · takeaways and the next topic */
let T5NOW = 0;
function t5Items() {
  return [
    (x, y) => {
      const f = F.UI(28, 700), nf = F.SN(28);
      t5Runs([['143', C.star, nf], [T('laps'), C.text], ['=', C.muted, nf], ['10', C.star, nf], [T('days') + ':', C.text], [T('the track repeats itself'), C.text]], x, y - 20, f, 'start', 0.8);
      const br = fade(T5NOW, cue('e2', 2), 0.4);
      grp(br, () => t5Runs([[T('1 km of altitude'), C.d], ['→', C.muted, F.SN(24)], [T('a miss of 84 km'), C.d]], x, y + 22, F.UI(24, 700), 'start'));
      // a mini zoom window at the reading-order end
      const zx = X(1090) - 110, zy = y - 24, zw = 220, zh = 40, slip = t5ease(T5NOW, cue('e2', 2), 0.8), land = t5ease(T5NOW, S('e2') + 0.2, 1.0);
      ctx.save(); ctx.fillStyle = rgba(C.bg2, 0.9); ctx.fillRect(zx, zy, zw, zh); ctx.strokeStyle = C.line; ctx.strokeRect(zx, zy, zw, zh); ctx.restore();
      line(zx + zw / 2, zy - 3, zx + zw / 2, zy + zh + 3, C.star, 3);
      const lx = zx + zw / 2 + 80 * (1 - land) - 30 * slip;
      line(lx, zy + 4, lx, zy + zh - 4, slip > 0.3 ? C.d : (land > 0.98 ? C.c : C.a), 2.6);
    },
    (x, y) => {
      const f = F.UI(28, 700);
      t5Runs([[T('track spacing'), C.text], ['=', C.muted, F.SN(28)], [t5Km('40,075'), C.text, F.SN(28)], ['/', C.muted, F.SN(28)], [T('number of laps'), C.text]], x, y - 20, f, 'start', 0.8);
      const s1 = fade(T5NOW, cue('e3', 1), 0.4), s2 = fade(T5NOW, cue('e3', 2), 0.4);
      grp(s1, () => text(T('short: sparse grid'), x, y + 24, C.d, F.UI(22, 700), AL('left')));
      grp(s2, () => text(T('long: dense grid'), x + T5SG * 300, y + 24, C.c, F.UI(22, 700), AL('left')));
      const mx = X(1090) - 110;
      t5MiniStrip(mx, y - 38, 220, 30, 3, s1, true);
      t5MiniStrip(mx, y + 8, 220, 30, 10, s2, false);
    },
    (x, y) => {
      text(T('frozen: the same altitude over each latitude'), x, y - 4, C.text, F.UI(28, 700), AL('left'));
      const ex = X(1090), g = fade(T5NOW, cue('e4', 0), 0.5);
      orbitFace({ fx: ex - 40, fy: y, k: 46 / 7164, a: 7164, e: 0.1, dir: -Math.PI / 2, earth: false, col: C.b, w: 2, glow: g });
      earth(ex - 40, y, 16);
      const fl = fade(T5NOW, cue('e4', 1), 0.4);
      grp(fl, () => line(ex + 34, y, ex + 120, y, C.ice, 3));
    }
  ];
}
function t5Next(t) {
  if (t < S('e5') - 0.2) return;
  const a = fade(t, S('e5'), 0.5), gc = [640, 228], R = 74, rho = 1.4, inc = 98.6;
  grp(a, () => {
    const G = globe(gc[0], gc[1], R, { lat0: 24, lon0: -10 + 6 * (t - S('e5')) });
    const rings = 1 + 2 * fade(t, cue('e5', 2) + 1.0, 0.6), lv = -10 + 6 * (t - S('e5')), nodes = [lv + 35, lv + 95, lv + 155];
    for (let r = 0; r < 3; r++) {
      const ra = r === 0 ? 1 : clamp(rings - r); if (ra <= 0) continue;
      grp(ra, () => G.ring(inc, nodes[r], rho, r ? C.a : C.b, 2.2, rgba(r ? C.a : C.b, 0.3)));
      const ns = r === 0 ? 1 + Math.floor(5 * lin(t, cue('e5', 2), 0.8)) : 6;
      for (let s = 0; s < ns; s++) {
        const u = (t - S('e5')) * 0.9 + s * Math.PI / 3 + r, la = Math.asin(Math.sin(inc * D2R) * Math.sin(u)) / D2R, lo = nodes[r] + Math.atan2(Math.cos(inc * D2R) * Math.sin(u), Math.cos(u)) / D2R, p = G.P(la, lo, rho);
        if (!p.hid) grp(ra, () => (r === 0 && s === 0 ? sat(p.x, p.y, 1) : orbDot(p.x, p.y, r ? C.a : C.b, 4)));
      }
    }
    // a calendar: one day in five
    const ca = fade(t, cue('e5', 0), 0.4) * fadeOut(t, cue('e5', 2) + 0.8, 0.4);
    if (ca > 0) grp(ca, () => calendarStrip(X(800), 176, 300, 10, [0, 5], C.star));
    if (ca > 0) grp(ca, () => text(T('image every day'), X(950), 230, C.d, F.UI(20, 700)));
    // a phone on the ground: the link breaks as the satellite leaves
    const ph = fade(t, cue('e5', 1), 0.4) * fadeOut(t, cue('e5', 2) + 0.8, 0.4);
    if (ph > 0) grp(ph, () => {
      const px = X(330), py = 250; phoneIcon(px, py, 0.8, { bars: 1 });
      const brk = lin(t, cue('e5', 1) + 0.3, 0.6);
      line(px + T5SG * 30, py - 40, mixN(px + T5SG * 30, gc[0] - T5SG * 90, 0.45), mixN(py - 40, gc[1] - 30, 0.45), C.d, 2, [5, 5]);
      grp(1 - brk * 0.6, () => line(mixN(px + T5SG * 30, gc[0] - T5SG * 90, 0.6), mixN(py - 40, gc[1] - 30, 0.6), gc[0] - T5SG * 90, gc[1] - 30, C.d, 2, [5, 5]));
      crossMark(mixN(px + T5SG * 30, gc[0] - T5SG * 90, 0.52), mixN(py - 40, gc[1] - 30, 0.52), 1.1, C.d);
      text(T('link at every moment'), px, py + 62, C.d, F.UI(20, 700));
    });
  });
  nextUp(t, cue('e5', 2) + 0.4, 'NEXT TOPIC', 'Inclined orbits, constellations and choosing an orbit', 466);
}

/* ------------------------------------------------------------------ the video */
window.VIDEO = makeVideo({
  init: () => {
    t5Setup();
    TAGS.push([S('T2') + 0.3, S('c5'), ['not to scale', 'exaggerated ×100']]);
    TAGS.push([S('e5') + 0.4, DUR, ['not to scale']]);
  },
  scenes: (t) => {
    T5NOW = t;
    topicTitle(t, S('S0'), E('s1'), 'CHAPTER 4 · TOPIC 5 · SUMMARY', 'Repeat and frozen orbits', 'How do you return to exactly the same point, at the same angle and altitude?');
    t5Map(t); t5Zoom(t); t5Column(t);
    t5SceneB(t);
    t5SceneC(t); t5IdCard(t);
    takeaways(t, S('e1'), S('e5') + 0.3, t5Items(), [S('e2'), S('e3'), S('e4')]);
    t5Next(t);
  }
});
