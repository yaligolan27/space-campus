/* Apollo chapter 2, topic 5 summary video, "TLE and propagators" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch02_t5_script.py. Storyboard: courses/apollo/chapters/02-orbital-elements/videos/
   plan.md, section 5.6. Timeline: courses/apollo/chapters/02-orbital-elements/videos/t5/timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js and ch02_kit.js. Every time is a row start S(), a cue() or a row end: no absolute seconds.
   Layout: the picture at X(400) (left in English, right in Hebrew; the diagrams themselves are never mirrored), cards and
   readouts in the column at X(985). The TLE card is never mirrored (69 columns, left to right), nor are the bars of a day,
   the graph of the error and the toy orbit; the time line of D runs in reading order.
   Scenes: S title (the line of six numbers types in) · A tracking stations and a cloud of objects; one record: the six
   elements, the epoch, the catalog number; "element set", "a vector in the course book", not the state vector · B the TLE:
   two lines of 69 characters in fixed columns; who and when; the epoch (year 97, day 320.909); the six fields of line 2;
   the eccentricity without "0."; two in disguise (M for ν, n for a) · C the mean motion: 14.12 laps a day, 1,440 ÷ 14.12 =
   102 min, the third law: a = 7,232 km, about 860 km up (to scale); the station 15.5, GPS 2, geostationary 1 · D a
   propagator carries the elements from the epoch to now; the simplest moves only the clock; SGP4 (flattening, drag) and
   the TLE are a pair; the toy model: the station sinks 70 m a day, after two weeks 1 km in height and about 1,000 km along
   the orbit (errKm of sim t5-error); a lower orbit is shorter and the gap adds up; about 1 km at the epoch, 1 to 3 km more
   each day: use the newest · E three takeaways; the opening line returns; next: the chapter summary.
   Numbers: TLE of NOAA 14 (CelesTrak documentation); n = 14.11711747 laps a day; 1,440 / n = 102.0 min; a = 7,232 km;
   the station 15.5, GPS 2, geostationary 1; toy decay 0.07 km a day, error 1 + 5.1 d² km. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 2 · TOPIC 5 · SUMMARY': 'פרק 2 · נושא 5 · סיכום', 'TLE and propagators': 'TLE ופרופגטורים',
  'How do the six numbers look in a real file, and how are they moved forward in time?': 'איך נראים ששת המספרים בקובץ אמיתי, ואיך מקדמים אותם בזמן?',
  'radar': 'מכ״ם', 'telescope': 'טלסקופ', 'tracked from the ground': 'במעקב מהקרקע', 'tens of thousands of objects': 'עשרות אלפי עצמים',
  'a short record': 'רשומה קצרה', 'element set': 'סט אלמנטים', 'the six elements': 'ששת האלמנטים', 'epoch': 'זמן הייחוס',
  'catalog number · 25544': 'מספר קטלוגי · 25544', 'the space station': 'תחנת החלל', 'in the course book: a vector': 'בספר הקורס: וקטור',
  'state vector': 'וקטור מצב', 'position and velocity': 'מיקום ומהירות', '69 characters': '69 תווים', 'a fixed column': 'עמודה קבועה',
  'who?': 'מי?', 'when?': 'מתי?', 'year: 1997': 'שנה: 1997', 'day of the year': 'היום בשנה', 'day 320 of 1997': 'היום ה-320 של 1997',
  'capital omega': 'אומגה גדולה', 'under one thousandth': 'קטן מאלפית', 'almost circular': 'כמעט מעגלי', 'instead of': 'במקום',
  'mean motion': 'תנועה ממוצעת', 'laps per day': 'הקפות ביממה', 'one day · 24 h': 'יממה · 24 שעות', "Kepler's third law": 'החוק השלישי של קפלר',
  'height': 'גובה', 'LAPS PER DAY': 'הקפות ביממה', 'NOAA 14': 'NOAA 14', 'GPS': 'GPS', 'geostationary': 'גאוסטציונרי',
  'time': 'זמן', 'now': 'עכשיו', 'propagator': 'פרופגטור', 'the simplest propagator': 'הפרופגטור הפשוט ביותר', 'only the clock moves': 'רק השעון זז',
  'unchanged': 'לא משתנים', 'flattening': 'פחיסות', 'drag': 'גרר', 'a pair': 'זוג', 'toy model': 'מודל צעצוע', 'the station sinks': 'התחנה יורדת',
  '70 m a day': '70 מ׳ ביום', 'prediction': 'התחזית', 'the satellite': 'הלוויין', 'days since epoch': 'ימים מאז זמן הייחוס',
  'error along the orbit, km': 'שגיאה לאורך המסלול, ק״מ', 'in height': 'בגובה', 'along the orbit': 'לאורך המסלול', 'shorter orbit': 'מסלול קצר יותר',
  'each lap ends a little early': 'כל הקפה נגמרת קצת מוקדם', 'the gap adds up': 'הפער מצטבר', 'a real TLE of a low satellite': 'TLE אמיתי של לוויין נמוך',
  'at epoch: about 1 km': 'בזמן הייחוס: כקילומטר', 'each day: 1 to 3 km more': 'בכל יום: עוד 1 עד 3 ק״מ', 'Nov 9, 1997': '9 בנובמבר 1997',
  'Nov 16, 1997': '16 בנובמבר 1997', 'the newest': 'הטרי ביותר',
  'An element set: six elements, an epoch, an ID': 'סט אלמנטים: ששת האלמנטים, זמן הייחוס ומזהה', 'a TLE writes it in two lines': 'ב-TLE הם כתובים בשתי שורות',
  'Mean motion: laps per day': 'תנועה ממוצעת: מספר ההקפות ביממה', 'from it, the period and the semi-major axis': 'ממנה זמן המחזור וחצי הציר הראשי',
  'A propagator moves the elements in time': 'פרופגטור מקדם את האלמנטים בזמן', 'the error grows along the orbit: use the newest TLE': 'השגיאה גדלה לאורך המסלול: משתמשים ב-TLE הטרי ביותר',
  'NEXT': 'ובהמשך', 'The chapter summary': 'סיכום הפרק', 'period': 'זמן המחזור'
});
const t5PX = () => X(400), t5LC = () => X(985), t5SG = () => (HE ? -1 : 1);
const T5IDS = ['inc', 'raan', 'ecc', 'argp', 'M', 'n'], T5SYM = ['i', 'Ω', 'e', 'ω', 'M', 'n'];
const T5NAMES = ['inclination', 'capital omega', 'eccentricity', 'argument of perigee', 'mean anomaly', 'mean motion'];
const T5N = 14.11711747, T5BAR = { x: 140, y: 360, w: 1000, h: 44 };
const t5bump = (t, t0, d) => Math.sin(Math.PI * lin(t, t0, d));
let t5Cloud = [];

/* ------------------------------------------------------------------ small helpers */
function t5SymF(size) { return 'italic 600 ' + Math.round(size) + 'px "STIX Two Text"'; }
function t5Val(sym, val, unit, x, y, col, size) {   // "sym = val unit", the formula left to right; in Hebrew the unit word stands to its left
  size = size || 30; const sf = t5SymF(size * 1.08), vf = F.SN(size), uf = F.UI(Math.round(size * 0.78), 700);
  const s2 = (sym ? ' = ' : '') + val, sw = sym ? measure(sym, sf) : 0, vw = measure(s2, vf), u = unit ? unitW(unit) : '', gap = size * 0.28, uw = u ? measure(u, uf) + gap : 0;
  let x0 = x - (sw + vw + uw) / 2;
  if (HE && u) { text(u, x0, y + 1, col, uf, 'left'); x0 += uw; }
  if (sym) text(sym, x0 + sw / 2, y - 1, col, sf);
  text(s2, x0 + sw, y + 1, col, vf, 'left');
  if (!HE && u) text(u, x0 + sw + vw + gap, y + 1, col, uf, 'left');
  return sw + vw + uw;
}
function t5ValCard(sym, val, unit, x, y, col, size, lbl, w) {    // t5Val on a card, with an optional small label above
  size = size || 30; const ww = w || 0;
  ctx.save(); ctx.globalAlpha *= 0; const tw = t5Val(sym, val, unit, x, y, col, size); ctx.restore();
  const cw = Math.max(ww, tw + 48), ch = size * 2.1;
  card(x - cw / 2, y - ch / 2, cw, ch, null, 'e6'); t5Val(sym, val, unit, x, y, col, size);
  if (lbl) text(T(lbl), x, y - ch / 2 - 16, C.muted, F.UI(17, 700));
}
function t5Phrase(parts, x, y) {      // parts in reading order: [string, font, colour]; centred on x
  const ws = parts.map((p) => measure(p[0], p[1])), gap = 9, tot = ws.reduce((s, w) => s + w, 0) + gap * (parts.length - 1), sg = t5SG();
  let cx = x - sg * tot / 2;
  parts.forEach((p, k) => { text(p[0], cx + sg * ws[k] / 2, y, p[2], p[1]); cx += sg * (ws[k] + gap); });
}
function t5Lines(s, x, y, col, size, maxW, w8) {
  const f = F.UI(size, w8 || 700), L = fitLines(T(s), f, maxW);
  L.forEach((l, k) => text(l, x, y + (k - (L.length - 1) / 2) * size * 1.25, col, f));
}
function t5Brace(x0, x1, y, col, down) {     // a thin bracket over (or under) a span
  const d = down ? -7 : 7;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath();
  ctx.moveTo(x0, y + d); ctx.lineTo(x0, y); ctx.lineTo(x1, y); ctx.lineTo(x1, y + d); ctx.stroke(); ctx.restore();
}
function t5Bar(x, y, w, h, n, fill, col) {   // a day cut into n laps (fixed ticks; the last piece may be partial), filled to fill (0..1)
  ctx.save(); rrect(x, y - h / 2, w, h, 6); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
  if (fill > 0) { ctx.save(); rrect(x, y - h / 2, w, h, 6); ctx.clip(); ctx.fillStyle = rgba(col, 0.42); ctx.fillRect(x, y - h / 2, w * clamp(fill), h); ctx.restore(); }
  for (let k = 1; k < n; k++) { const f = k / n; if (f > 0.999) break; if (fill >= f - 0.0005) line(x + w * f, y - h / 2 + 2, x + w * f, y + h / 2 - 2, hx(C.text, 'bb'), 1.4); }
  if (fill > 0 && fill < 1) {          // the satellite on its current lap: a small loop over the piece
    const k = Math.floor(fill * n), x0 = x + w * k / n, x1 = x + w * Math.min(1, (k + 1) / n), cx = (x0 + x1) / 2, r = Math.min(10, (x1 - x0) / 2 - 1), ph = (fill * n - k) * TAU;
    if (r > 3) { circle(cx, y - h / 2 - r - 6, r, hx(C.ink2, '99'), 1.2); dot(cx + r * Math.sin(ph), y - h / 2 - r - 6 - r * Math.cos(ph), 3, C.star); }
  }
}
function t5MiniTle(x, y, w, a, dateS) {   // a small TLE card: a date, then the two lines in tiny type
  grp(a, () => {
    const h = dateS ? 92 : 66; card(x - w / 2, y - h / 2, w, h, null, 'ee');
    if (dateS) text(T(dateS), x, y - h / 2 + 20, C.text, F.UI(16, 700));
    const f = '500 ' + Math.max(7, Math.round(w / 69 * 1.7)) + 'px "Handjet"', y0 = dateS ? y + 4 : y - 10;
    [0, 1].forEach((k) => text(TLE2[k], x - w / 2 + 14, y0 + k * 18, k ? C.ink2 : C.muted, f, 'left'));
  });
}

/* ------------------------------------------------------------------ S · title */
function t5Title(t) {
  if (t >= S('a1') + 0.3) return;
  topicTitle2(t, 0.3, S('a1') - 0.1, 'CHAPTER 2 · TOPIC 5 · SUMMARY', 'TLE and propagators',
    'How do the six numbers look in a real file, and how are they moved forward in time?', S('s1') + 0.3, (tt) => {
      const t0 = S('s1') + 0.9, rate = 59 / Math.max(2, DD('s1') - 2.2), typed = (tt - t0) * rate;
      if (typed > 0) digitLine(640, 530, 14, { typed: typed, cols: [C.muted, C.muted, C.muted, C.muted, C.muted, C.muted], weight: 500, cursor: typed < 62 ? (Math.floor(tt * 2.4) % 2 ? 0.15 : 0.8) : 0 });
    });
}

/* ------------------------------------------------------------------ A · the cloud of objects, one record */
function t5CloudInit() {
  const r = prng(5505); t5Cloud = [];
  for (let k = 0; k < 300; k++) {
    const u = r(); let rad, inc;
    if (u < 0.66) { rad = 1.1 + 0.32 * r(); inc = (r() < 0.55 ? 45 + 55 * r() : 5 + 95 * r()) * D2R; }
    else if (u < 0.79) { rad = 2.0 + 0.45 * r(); inc = (50 + 16 * r()) * D2R; }
    else if (u < 0.94) { rad = 3.1 + 0.06 * r(); inc = 2.5 * r() * D2R; }
    else { rad = 1.4 + 1.6 * r(); inc = r() * Math.PI; }
    t5Cloud.push({ r: rad, i: inc, Om: r() * TAU, u0: r() * TAU, w: 0.42 * Math.pow(rad, -1.5), s: 1.0 + 0.9 * r() });
  }
}
function t5View() { return view3(t5PX(), 318, 80, 0, 18); }
function t5Tools(cx, cy, re) {            // the radar and the telescope on top of the Earth; returns the tips of their beams
  const out = [];
  [[-34, 'radar'], [34, 'telescope']].forEach(([deg, k]) => {
    const a = deg * D2R, bx = cx + re * Math.sin(a), by = cy - re * Math.cos(a), s = 1.25;
    ctx.save(); ctx.translate(bx, by); ctx.rotate(a);
    if (k === 'radar') radarDish(0, 0, -Math.PI / 2 - 0.25, s); else telescope(0, -6, -Math.PI / 2 + 0.5, s);
    ctx.restore();
    out.push([bx + Math.sin(a) * 22, by - Math.cos(a) * 22, k, deg]);
  });
  return out;
}
function t5SceneA(t) {
  const a = fade(t, S('a1') - 0.3, 0.5) * fadeOut(t, S('T1') + 0.1, 0.4);
  if (a <= 0) return;
  const v = t5View(), c = proj3([0, 0, 0], v), re = v.scale, lc = t5LC(), sg = t5SG();
  const cloudA = 1 - smooth(t, cue('a3', 2) - 0.2, 0.6), pts = t5Cloud.map((d) => proj3(pos3(d.r, d.i, d.Om, d.u0 + d.w * (t - S('a1'))), v));
  grp(a, () => {
    grp(cloudA, () => {
      pts.forEach((q, k) => { if (q.d > 0) dot(q.x, q.y, t5Cloud[k].s, hx(C.muted, 'cc')); });
      earth(c.x, c.y, re);
      pts.forEach((q, k) => { if (q.d <= 0) dot(q.x, q.y, t5Cloud[k].s * 1.2, C.ink2); });
      const tips = t5Tools(c.x, c.y, re);
      grp(fade(t, S('a1') + 0.2, 0.4), () => tips.forEach((p) => {
        const lx = p[0] + (p[3] < 0 ? -18 : 18), ly = p[1] - 14;
        pad(T(p[2]), lx, ly, F.UI(17, 700), C.ink2, p[3] < 0 ? 'right' : 'left');
      }));
      // the beams hop from object to object
      const tb = cue('a1', 0) - 0.1, hopD = 0.55, beamA = fade(t, tb, 0.2) * fadeOut(t, cue('a2', 0) + 0.2, 0.4);
      if (beamA > 0) tips.forEach((p, j) => {
        const k = Math.floor((t - tb) / hopD), ph = (t - tb) / hopD - k;
        let q = null;
        for (let m = 0; m < pts.length && !q; m++) {
          const idx = (k * 53 + j * 131 + m * 7) % pts.length, Q = pts[idx];
          if (Q.d < 0 && Q.y < c.y - 18 && (j === 0 ? Q.x < c.x + 10 : Q.x > c.x - 10) && Math.hypot(Q.x - p[0], Q.y - p[1]) > 30) q = Q;
        }
        if (!q) return;
        grp(beamA * Math.min(1, ph * 5) * (1 - 0.6 * ph), () => { line(p[0], p[1], q.x, q.y, hx(C.ice, 'dd'), 2.4); circle(q.x, q.y, 8, C.ice, 2); });
      });
    });
    // the counter
    grp(fade(t, cue('a1', 1) - 0.15, 0.4) * fadeOut(t, S('a2') + 0.1, 0.4), () => {
      text(T('tracked from the ground'), lc, 250, C.muted, F.UI(22, 700));
      t5Lines('tens of thousands of objects', lc, 310, C.star, 38, 360);
    });
    // a2: one object, its record
    const gA = fade(t, cue('a2', 0) - 0.4, 0.4) * cloudA;
    const gq = proj3(pos3(1.25, 51.6 * D2R, Math.PI, Math.PI / 2 + 0.05 * (t - cue('a2', 0))), v);
    const cardA = fade(t, S('a2') + 0.1, 0.4), cx0 = lc - 190, cy0 = 135, cw = 380, ch = 370, edge = lc - sg * cw / 2;
    if (gA > 0) grp(gA, () => {
      grp(cardA * fadeOut(t, cue('a3', 2) - 0.2, 0.4), () => { ctx.save(); ctx.setLineDash([4, 5]); line(gq.x, gq.y, edge, 300, hx(C.star, 'aa'), 1.5); ctx.restore(); });
      circle(gq.x, gq.y, 11 + 3 * t5bump(t, cue('a2', 0) - 0.4, 0.8), C.star, 2); sat(gq.x, gq.y, 1);
    });
    // the record card, filled in reading order
    const flip = smooth(t, S('T1') - 0.25, 0.45);
    if (cardA > 0 && flip < 1) grp(cardA, () => {
      ctx.save(); ctx.translate(lc, cy0 + ch / 2); ctx.scale(1, 1 - flip); ctx.translate(-lc, -(cy0 + ch / 2));
      card(cx0, cy0, cw, ch, hx(C.star, '66'), 'ee');
      const ttl = smooth(t, cue('a3', 0) - 0.15, 0.4);
      grp(1 - ttl, () => text(T('a short record'), lc, cy0 + 36, C.muted, F.UI(22, 700)));
      grp(ttl, () => text(T('element set'), lc, cy0 + 36, C.text, F.UI(30, 700)));
      line(cx0 + 24, cy0 + 66, cx0 + cw - 24, cy0 + 66, C.line, 1.2);
      grp(fade(t, cue('a2', 0) - 0.15, 0.4), () => {
        sixSlots(t, X(lc), cy0 + 118, [0, 1, 2, 3, 4, 5].map((k) => ({ s: 'lit', p: t5bump(t, cue('a2', 0) - 0.1 + k * 0.06, 0.6) })), { w: 46, h: 46, letters: true, gap: 6, pairGap: 12 });
        text(T('the six elements'), lc, cy0 + 162, C.ink2, F.UI(18, 700));
      });
      grp(fade(t, cue('a2', 1) - 0.15, 0.4), () => {
        const w = measure(T('epoch'), F.UI(24, 700)) + 80, x0 = lc - w / 2, y = cy0 + 222;
        ctx.save(); rrect(x0, y - 24, w, 48, 999); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
        const xc = HE ? x0 + w - 26 : x0 + 26; clockFace(xc, y, 14, TAU * (t - cue('a2', 1)) / 4, C.you, 4);
        text(T('epoch'), HE ? xc - 22 : xc + 22, y + 1, C.you, F.UI(24, 700), AL('left'));
      });
      grp(fade(t, cue('a2', 2) - 0.15, 0.4), () => {
        const y = cy0 + 300, s = T('catalog number · 25544'), w = measure(s, F.UI(22, 700)) + 84, x0 = lc - w / 2;
        ctx.save(); rrect(x0, y - 25, w, 50, 12); ctx.fillStyle = hx(C.panel3, 'cc'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
        const xi = HE ? x0 + w - 30 : x0 + 30; issTop(xi, y, 0.34, 0);
        text(s, HE ? xi - 30 : xi + 30, y + 1, C.text, F.UI(22, 700), AL('left'));
      });
      ctx.restore();
    });
    // a3: the course book's name, and not the state vector
    grp(fade(t, cue('a3', 1) - 0.15, 0.4) * fadeOut(t, S('T1') - 0.2, 0.3), () => {
      line(lc, cy0 + ch, lc, cy0 + ch + 24, C.ink2, 1.5); chip(T('in the course book: a vector'), lc, cy0 + ch + 44, C.ink2);
    });
    grp(fade(t, cue('a3', 2) - 0.1, 0.5) * fadeOut(t, S('T1') - 0.2, 0.3), () => {
      const px = t5PX(), ex = px - 90, sx = px + 80, y = 320;
      earth(ex, y, 46); arrow(ex, y, sx - 8, y, C.text, 3.5); vlabel('r', (ex + sx) / 2 + 10, y + 22, C.text, 28);
      arrow(sx + 2, y - 6, sx + 40, y - 92, C.b, 4); vlabel('v', sx + 52, y - 70, C.b, 28); sat(sx, y, 1);
      text(T('state vector'), px, y + 92, C.text, F.UI(28, 700)); text(T('position and velocity'), px, y + 126, C.ink2, F.UI(20, 600));
      const p = pop(t, cue('a3', 2) + 0.2, 0.4); popAt(p, X(705), 318, () => text('≠', X(705), 318, C.d, FX_R(96)));
    });
  });
}

/* ------------------------------------------------------------------ B · the TLE, field by field */
function t5TleGeom(t) {                // centre, width and middle line of the card: grows in T1, shrinks to the top in T2
  const g = smooth(t, S('T1') - 0.05, 0.75), s = smooth(t, S('T2') - 0.15, 0.7);
  return tleLayout(mixN(t5LC(), 640, g) * (1 - s) + 640 * s, mixN(285, 96, s), mixN(mixN(380, 1160, g), 820, s));
}
function t5Zoom(t, Lr, x, y, w, h, a) {   // a magnified panel under the card, joined to a field's rectangle by two lines
  grp(a, () => {
    ctx.save(); ctx.fillStyle = rgba(C.ice, 0.05); ctx.beginPath(); ctx.moveTo(Lr.x, Lr.y + Lr.h); ctx.lineTo(Lr.x + Lr.w, Lr.y + Lr.h); ctx.lineTo(x + w / 2, y); ctx.lineTo(x - w / 2, y); ctx.closePath(); ctx.fill(); ctx.restore();
    line(Lr.x, Lr.y + Lr.h, x - w / 2, y, hx(C.ice, '66'), 1.2); line(Lr.x + Lr.w, Lr.y + Lr.h, x + w / 2, y, hx(C.ice, '66'), 1.2);
    card(x - w / 2, y, w, h, hx(C.ice, '88'), 'f2');
  });
}
function t5Digits(s, x, y, cw, col, size, shifts) {   // big LTR digits, one per cell, centred on x; shifts[k] moves character k
  const x0 = x - s.length * cw / 2, f = '600 ' + (size || 60) + 'px "Handjet"';
  for (let k = 0; k < s.length; k++) {
    const c = Array.isArray(col) ? col[k] : col;
    ctx.save(); ctx.font = f; ctx.fillStyle = c; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'ltr';
    ctx.fillText(s[k], x0 + (k + 0.5) * cw + (shifts ? shifts[k] || 0 : 0), y + 1); ctx.restore();
  }
  return x0;
}
function t5SceneB(t) {
  const a = fade(t, S('T1') - 0.05, 0.3) * fadeOut(t, S('c3') - 0.2, 0.4);
  if (a <= 0) return;
  const L = t5TleGeom(t), inC = t >= S('T2') - 0.15, c0 = S('b1') + 0.2, rate = 69 / Math.max(1.2, cue('b1', 0) - S('b1') - 0.5);
  const cols = {};
  if (t >= cue('b2', 0) - 0.1 && !inC) cols.cat = C.text;
  if (t >= cue('b2', 1) - 0.1 && !inC) cols.epoch = C.you;
  T5IDS.forEach((id, k) => { if (t >= cue('b4', k) - 0.1 && (!inC || id === 'n')) cols[id] = C[tleF(id).col]; });
  const l1 = (1 - 0.72 * fade(t, S('b4') - 0.1, 0.4)) * (1 - 0.5 * fade(t, S('T2') - 0.1, 0.4));
  const l2 = (1 - 0.72 * window01(t, S('b2') - 0.1, S('b4') + 0.1, 0.4, 0.4)) * (1 - 0.3 * fade(t, S('T2') - 0.1, 0.4));
  const lc = t5LC(), sg = t5SG();
  grp(a, () => {
    grp(fade(t, cue('b1', 0) - 0.4, 0.4) * fadeOut(t, S('T2') - 0.1, 0.4), () => kicker('TLE', 640, 138, C.a));
    tleCard(L, { typed: [(t - c0) * rate, (t - c0 - 0.3) * rate], lineA: [l1, l2], cols: cols, dim: fade(t, S('b2') - 0.1, 0.4),
      ruler: fade(t, cue('b1', 1) - 0.15, 0.4) * (1 - 0.6 * fade(t, S('b2'), 0.5)) * fadeOut(t, S('T2') - 0.1, 0.3), nums: window01(t, c0, S('b2'), 0.3, 0.4) });
    if (inC) return;
    const bot = L.y0 + L.rowH + 18;
    // b1: 69 characters, a fixed column
    grp(fade(t, cue('b1', 1) - 0.1, 0.4) * fadeOut(t, S('b2') - 0.1, 0.4), () => {
      const x0 = L.x0, x1 = L.x0 + 69 * L.cw; t5Brace(x0, x1, bot + 26, C.ink2); text(T('69 characters'), 640, bot + 54, C.text, F.UI(24, 700));
    });
    grp(fade(t, cue('b1', 2) - 0.15, 0.4) * fadeOut(t, S('b2') - 0.1, 0.4), () => {
      const P = L.cell(0, 26), x = P.x, yr = L.y0 - L.rowH - 30;
      ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; rrect(x - L.cw / 2 - 2, L.y0 - L.rowH + 2, L.cw + 4, 2 * L.rowH - 4, 4); ctx.stroke(); ctx.restore();
      line(x, yr - 12, x, yr + 2, C.star, 2.5); line(x, bot + 4, x, bot + 92, hx(C.star, '99'), 1.4, [4, 4]);
      text(T('a fixed column'), x, bot + 110, C.star, F.UI(22, 700));
    });
    // b2: who and when
    const who = (id, sp, col, big, name, t0) => grp(fade(t, t0 - 0.15, 0.4) * fadeOut(t, S('b3') - 0.15, 0.4), () => {
      const r = L.rect(sp); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.2; rrect(r.x, r.y, r.w, r.h, 6); ctx.stroke(); ctx.restore();
      const xm = r.x + r.w / 2; line(xm, r.y + r.h, xm, bot + 22, hx(col, '99'), 1.4);
      text(T(big), xm, bot + 46, col, F.UI(32, 700)); grp(fade(t, t0 + 0.5, 0.4), () => text(T(name), xm, bot + 82, C.ink2, F.UI(19, 700)));
    });
    who('cat', [0, 2, 6], C.text, 'who?', 'catalog number', cue('b2', 0));
    who('epoch', [0, 18, 31], C.you, 'when?', 'epoch', cue('b2', 1));
    // b3: the epoch through a magnifier
    grp(fade(t, S('b3') - 0.05, 0.4) * fadeOut(t, S('b4') - 0.15, 0.4), () => {
      const r = L.rect([0, 18, 31]), zx = 640, zy = bot + 40, zw = 640, zh = 190;
      ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2.2; rrect(r.x, r.y, r.w, r.h, 6); ctx.stroke(); ctx.restore();
      t5Zoom(t, r, zx, zy, zw, zh, 1);
      const p1 = smooth(t, cue('b3', 0) - 0.15, 0.5), p2 = smooth(t, cue('b3', 1) - 0.15, 0.5), s = '97320.90946019', cw = 32;
      const sh = [...s].map((ch, k) => (k < 2 ? -26 * p1 : 10 * p2));
      const x0 = t5Digits(s, zx, zy + 52, cw, [...s].map((ch, k) => (k < 2 ? mix(C.text, C.you, p1) : mix(C.text, C.you, p2))), 62, sh);
      const yb = zy + 92, xa0 = x0 - 26 * p1 + 2, xa1 = x0 + 2 * cw - 26 * p1 - 2, xb0 = x0 + 2 * cw + 10 * p2 + 2, xb1 = x0 + 14 * cw + 10 * p2 - 2;
      grp(p1, () => { t5Brace(xa0, xa1, yb, C.you, true); text(T('year: 1997'), (xa0 + xa1) / 2, yb + 24, C.you, F.UI(20, 700)); });
      grp(p2, () => { t5Brace(xb0, xb1, yb, C.you, true); text(T('day of the year'), (xb0 + xb1) / 2, yb + 24, C.you, F.UI(20, 700)); });
      grp(fade(t, cue('b3', 2) - 0.15, 0.4), () => text(T('day 320 of 1997'), zx, zy + zh - 30, C.star, F.UI(28, 700)));
    });
    // b4: the six fields of line 2, their symbols and names
    T5IDS.forEach((id, k) => {
      const tk = cue('b4', k) - 0.1, col = C[tleF(id).col], sp = tleF(id).spans[0], r = L.rect(sp), xm = r.x + r.w / 2;
      const dimN = (id === 'ecc' ? 1 : 1 - 0.65 * window01(t, S('b5') - 0.1, S('b6') + 0.1, 0.4, 0.4)) * (id === 'M' ? fadeOut(t, cue('b6', 1) - 0.2, 0.3) : id === 'n' ? fadeOut(t, cue('b6', 2) - 0.2, 0.3) : 1);
      grp(fade(t, tk, 0.3), () => {
        const pl = t5bump(t, tk, 0.8); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2 + 1.5 * pl; rrect(r.x - 2 * pl, r.y - 2 * pl, r.w + 4 * pl, r.h + 4 * pl, 6); ctx.stroke(); ctx.restore();
        grp(dimN, () => {
          text(T5SYM[k], xm, bot + 22, col, t5SymF(26));
          const ls = fitLines(T(T5NAMES[k]), F.UI(16, 700), r.w + 14);
          ls.forEach((s, j) => text(s, xm, bot + 50 + j * 19, C.text, F.UI(16, 700)));
        });
      });
    });
    // b5: the eccentricity is written without "0."
    grp(fade(t, S('b5') - 0.05, 0.4) * fadeOut(t, S('b6') - 0.15, 0.4), () => {
      const r = L.rect(tleF('ecc').spans[0]), zx = r.x + r.w / 2, zy = bot + 90, zw = 600, zh = 140, cw = 32;
      t5Zoom(t, r, zx, zy, zw, zh, 1);
      const dx = zx - sg * 90, g = smooth(t, cue('b5', 0) - 0.15, 0.7), x0 = dx - 7 * cw / 2;
      t5Digits('0008546', dx, zy + 58, cw, C.text, 62);
      grp(g, () => {
        const gx = x0 - cw - 40 * (1 - g);    // the two ghost characters fill the cells x0 - 2cw .. x0
        ctx.save(); ctx.strokeStyle = hx(C.muted, 'cc'); ctx.setLineDash([4, 4]); ctx.lineWidth = 1.4; rrect(gx - cw - 4, zy + 26, 2 * cw + 8, 64, 8); ctx.stroke(); ctx.restore();
        t5Digits('0.', gx, zy + 58, cw, C.muted, 62);
      });
      grp(fade(t, cue('b5', 0) + 0.5, 0.4), () => text('= 0.0008546', dx, zy + 116, C.ink2, F.SN(20)));
      grp(fade(t, cue('b5', 1) - 0.15, 0.4), () => {
        const ox = zx + sg * 190, oy = zy + 50, R = 32;
        circle(ox, oy, R, C.text, 2); earth(ox + R * 0.00085, oy, 9); sat(ox + R * Math.cos(t * 1.6), oy - R * Math.sin(t * 1.6), 1);
        text(T('under one thousandth'), ox, oy + R + 20, C.star, F.UI(18, 700)); text(T('almost circular'), ox, oy + R + 40, C.ink2, F.UI(16, 700));
      });
    });
    // b6: two in disguise
    [['M', 4, 'ν', C.you, 1], ['n', 5, 'a', C.a, 2]].forEach(([s1, k, s2, c2, ci]) => {
      const id = T5IDS[k], col = C[tleF(id).col], r = L.rect(tleF(id).spans[0]), xm = r.x + r.w / 2;
      grp(fade(t, cue('b6', 0) - 0.15, 0.4) * fadeOut(t, S('T2') - 0.1, 0.3), () => { const p = pop(t, cue('b6', 0) - 0.15 + (k - 4) * 0.15, 0.4); popAt(p, xm, r.y - 8, () => maskIcon(xm, r.y - 8, 0.8)); });
      grp(fade(t, cue('b6', ci) - 0.15, 0.4) * fadeOut(t, S('T2') - 0.1, 0.3), () => {
        t5Phrase([[s1, t5SymF(28), col], [T('instead of'), F.UI(18, 700), C.ink2], [s2, t5SymF(28), c2]], xm, bot + 34);
      });
    });
  });
}

/* ------------------------------------------------------------------ C · the mean motion */
function t5SceneC(t) {
  const a = fade(t, S('T2') - 0.1, 0.4) * fadeOut(t, S('T3') - 0.1, 0.4);
  if (a <= 0) return;
  const lc = t5LC(), sg = t5SG(), bar = T5BAR, endBar = fadeOut(t, S('c3') - 0.15, 0.4);
  grp(a, () => {
    // c1: the field drops out of the card and becomes a chip; c2: the division
    const Ln = t5TleGeom(t), rn = Ln.rect(tleF('n').spans[0]), dp = smooth(t, S('c1') - 0.1, 0.7);
    const chx = mixN(rn.x + rn.w / 2, 640, dp), chy = mixN(rn.y + rn.h / 2, 206, dp), chipA = fade(t, S('c1') - 0.1, 0.3) * fadeOut(t, cue('c2', 1) - 0.15, 0.3);
    grp(chipA * endBar, () => { t5ValCard('n', '14.12', null, chx, chy, C.a, 30, dp > 0.9 ? 'mean motion' : null, 200); });
    grp(fade(t, cue('c1', 0) - 0.15, 0.4) * endBar * fadeOut(t, cue('c2', 0) - 0.55, 0.3), () => text(T('laps per day'), 640, 262, C.a, F.UI(22, 700)));
    grp(fade(t, cue('c2', 1) - 0.15, 0.4) * endBar, () => {
      const s = '1,440 ÷ 14.12' + (t >= cue('c2', 2) - 0.15 ? ' = 102' : ''), w = measure(s, F.SN(34)) + 56;
      card(640 - w / 2, 206 - 34, w, 68, null, 'e6'); text(s, 640, 207, C.text, F.SN(34));
    });
    // the day bar
    const f = lin(t, cue('c1', 1) - 0.1, 2.8), barY = mixN(bar.y, 196, smooth(t, S('c4') - 0.15, 0.6)), barA = fade(t, cue('c1', 0) - 0.15, 0.4);
    grp(barA * fadeOut(t, S('c3') - 0.15, 0.4), () => {
      t5Bar(bar.x, bar.y, bar.w, bar.h, T5N, f, C.a);
      text(T('one day · 24 h'), 640, bar.y + 50, C.ink2, F.UI(20, 700));
      if (f > 0 && f < 1) text(String(Math.min(14, Math.floor(f * T5N) + 1)), bar.x + bar.w * f, bar.y + bar.h / 2 + 18, C.star, F.SN(18));
      grp(fade(t, cue('c2', 0) - 0.15, 0.4), () => { t5Brace(bar.x, bar.x + bar.w, bar.y - bar.h / 2 - 24, C.ink2); text(fmtU(1440, 0, 'min'), 640, bar.y - bar.h / 2 - 48, C.text, F.SN(26)); });
      grp(fade(t, cue('c2', 2) - 0.15, 0.4), () => {
        const x1 = bar.x + bar.w / T5N; ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 3; rrect(bar.x - 2, bar.y - bar.h / 2 - 2, x1 - bar.x + 4, bar.h + 4, 6); ctx.stroke(); ctx.restore();
        line((bar.x + x1) / 2, bar.y + bar.h / 2 + 4, (bar.x + x1) / 2 + 30, bar.y + bar.h / 2 + 64, hx(C.star, 'aa'), 1.4);
        numChip(fmtU(102, 0, 'min'), (bar.x + x1) / 2 + 30, bar.y + bar.h / 2 + 90, C.star, 'left');
      });
    });
    // c3: the third law, a = 7,232 km, to scale
    grp(fade(t, S('c3') - 0.05, 0.4) * fadeOut(t, S('c4') - 0.15, 0.4), () => {
      t5ValCard('T', '102', 'min', lc, 168, C.text, 28, 'period', 240);
      grp(fade(t, cue('c3', 0) - 0.15, 0.4), () => {
        arrowP(lc, 206, lc, 236, smooth(t, cue('c3', 0) - 0.15, 0.4), C.ink2, 2.5);
        formulaCard2([['#', C.text, ['T', '^2']], '∝', ['#', C.a, ['a', '^3']]], lc, 278, 38, C.text, 1);
        text(T("Kepler's third law"), lc, 326, C.ink2, F.UI(17, 700));
      });
      grp(fade(t, cue('c3', 1) - 0.15, 0.4), () => {
        arrowP(lc, 340, lc, 372, smooth(t, cue('c3', 1) - 0.15, 0.4), C.ink2, 2.5);
        t5ValCard('a', '7,232', 'km', lc, 412, C.a, 30, null, 260);
      });
      // the picture: to scale with the Earth
      const px = t5PX(), py = 340, re = 150;
      grp(fade(t, S('c3') + 0.1, 0.5), () => { earth(px, py, re); grp(fadeOut(t, cue('c3', 1) - 0.2, 0.3), () => { ctx.save(); ctx.setLineDash([5, 7]); circle(px, py, re * 1.2, hx(C.muted, 'aa'), 1.4); ctx.restore(); text('?', px + re * 0.85, py - re * 0.85, C.muted, F.UI(30, 700)); }); });
      grp(fade(t, cue('c3', 1) - 0.1, 0.5), () => {
        const ro = re * aOfN(T5N) / RE, th = TAU * (t - cue('c3', 1)) / 7;
        circle(px, py, ro, C.you, 2.2);
        partLine(px, py, px - ro * Math.cos(0.5), py + ro * Math.sin(0.5), smooth(t, cue('c3', 1), 0.6), C.a, 3.5);
        grp(fade(t, cue('c3', 1) + 0.4, 0.3), () => vlabel('a', px - ro * 0.5 * Math.cos(0.5) - 8, py + ro * 0.5 * Math.sin(0.5) - 20, C.a, 28));
        sat(px + ro * Math.cos(th), py - ro * Math.sin(th), 1);
        const p = smooth(t, cue('c3', 2) - 0.15, 0.5), ang = 0.8, ux = Math.cos(ang), uy = -Math.sin(ang);
        if (p > 0) {
          line(px + re * ux, py + re * uy, px + (ro + 40) * ux, py + (ro + 40) * uy, hx(C.text, '00'), 1);
          dim(px + re * ux, py + re * uy, px + ro * ux, py + ro * uy, p, null);
          grp(p, () => { line(px + ro * ux, py + ro * uy, px + (ro + 34) * ux, py + (ro + 34) * uy, hx(C.text, '88'), 1.2); pad('≈ ' + fmtU(860, 0, 'km'), px + (ro + 40) * ux + 6, py + (ro + 40) * uy - 8, F.SN(24), C.text, 'left'); text(T('height'), px + (ro + 40) * ux + 6, py + (ro + 40) * uy + 18, C.ink2, F.UI(17, 700), 'left'); });
        }
      });
    });
    // c4: four days, cut into laps
    grp(fade(t, S('c4') - 0.15, 0.4), () => {
      kicker(T('LAPS PER DAY'), 640, 112, C.a);
      const rows = [['NOAA 14', T5N, '14.12', S('c4') - 0.15], ['the space station', 15.5, '15.5', cue('c4', 0) - 0.15], ['GPS', 2, '2', cue('c4', 1) - 0.15], ['geostationary', 1, '1', cue('c4', 2) - 0.15]];
      rows.forEach(([nm, n, ns, t0], k) => grp(fade(t, t0, 0.4), () => {
        const y = 196 + k * 96, bx = RX(320, 700), fl = k === 0 ? 1 : lin(t, t0 + 0.2, 1.6), col = k === 0 ? C.a : C.ink2;
        t5Bar(bx, y, 700, 40, n, fl, k === 0 ? C.a : C.ice);
        text(T(nm), X(84), y, k === 0 ? C.a : C.text, F.UI(22, 700), AL('left'));
        t5Val('n', ns, null, X(1112), y, col === C.ink2 ? C.text : col, 24);
      }));
    });
  });
}

/* ------------------------------------------------------------------ D · propagators and the error */
function t5Box(x, y, w, h, title, col, a) { grp(a, () => { card(x - w / 2, y - h / 2, w, h, col, 'ee'); if (title) text(T(title), x, y - h / 2 - 20, col, F.UI(22, 700)); }); }
function t5SceneD(t) {
  const a = fade(t, S('T3') + 0.05, 0.4) * fadeOut(t, S('T4') - 0.1, 0.4);
  if (a <= 0) return;
  const lc = t5LC(), sg = t5SG();
  grp(a, () => {
    // d1-d2: the time line
    const axA = fadeOut(t, S('d3') - 0.15, 0.4), ay = 480, xE = X(270), xN = X(1000);
    grp(axA, () => {
      arrowP(X(100), ay, X(1180), ay, smooth(t, S('T3') + 0.05, 0.6), C.ink2, 2.5);
      text(T('time'), X(1180), ay + 26, C.muted, F.UI(18, 700), AL('right'));
      grp(fade(t, cue('d1', 0) - 0.15, 0.4), () => { line(xE, ay - 16, xE, ay + 8, C.you, 3); dot(xE, ay, 6, C.you); text(T('epoch'), xE, ay + 30, C.you, F.UI(21, 700)); });
      grp(fade(t, cue('d1', 0) + 0.25, 0.4), () => { line(xN, ay - 16, xN, ay + 8, C.text, 3); dot(xN, ay, 6, C.text); text(T('now'), xN, ay + 30, C.text, F.UI(21, 700)); });
    });
    // the box: carried along the line (d1), opened into a panel (d2), set aside (d3)
    const mv = smooth(t, cue('d1', 1) - 0.1, Math.min(2.2, Math.max(1.2, E('d1') - cue('d1', 1) - 0.2)));
    const op = smooth(t, S('d2') - 0.05, 0.6), aside = smooth(t, S('d3') - 0.1, 0.6), gone = fadeOut(t, S('d4') - 0.15, 0.4);
    let bx = mixN(xE, xN, mv), by = ay - 70, bw = 262, bh = 70;
    bx = mixN(bx, 640, op); by = mixN(by, 250, op); bw = mixN(bw, 640, op); bh = mixN(bh, 230, op);
    bx = mixN(bx, X(330), aside); by = mixN(by, 250, aside); bw = mixN(bw, 470, aside); bh = mixN(bh, 200, aside);
    const boxA = fade(t, cue('d1', 1) - 0.15, 0.3) * gone, chipsA = fade(t, S('d1') + 0.2, 0.4) * gone;
    t5Box(bx, by, bw, bh, op > 0.5 ? (aside > 0.5 ? 'the simplest propagator' : 'the simplest propagator') : 'propagator', C.e, boxA);
    if (chipsA > 0) grp(chipsA, () => {
      const run = t >= cue('d1', 1) - 0.1, sw = mixN(mixN(34, 54, op), 34, aside), cxs = bx - sg * mixN(0, 120, op) * (1 - aside) - sg * 92 * aside;
      const st = [0, 1, 2, 3, 4, 5].map((k) => ({ s: k < 5 ? (op > 0.3 ? 'locked' : 'lit') : run ? 'run' : 'lit', p: k < 5 ? t5bump(t, cue('d2', 1) - 0.1 + k * 0.07, 0.8) : 0 }));
      sixSlots(t, X(cxs), by + (op > 0 ? 6 * op : 0), st, { w: sw, h: mixN(mixN(38, 58, op), 38, aside), letters: true, gap: 4, pairGap: 8 });
      grp(fade(t, cue('d2', 1) - 0.1, 0.4) * (1 - aside), () => text(T('unchanged'), cxs - sg * 28, by + 58, C.text, F.UI(19, 700)));
    });
    // d2: inside, only the clock runs; a small orbit beside it
    grp(fade(t, S('d2') + 0.3, 0.4) * gone, () => {
      const M = TAU * (t - cue('d2', 0)) / 4 * (t >= cue('d2', 0) ? 1 : 0), cx1 = bx + sg * mixN(150, 70, aside), cx2 = bx + sg * mixN(260, 175, aside), y = by + 4;
      clockFace(cx1, y, mixN(46, 36, aside), Math.PI / 2 - M, C.e, 12); grp(fade(t, cue('d2', 0) - 0.1, 0.3), () => text('M', cx1, y + 62, C.e, t5SymF(24)));
      const R = mixN(42, 34, aside); circle(cx2, y, R, hx(C.text, 'aa'), 1.6); earth(cx2, y, 9); sat(cx2 + R * Math.cos(M), y - R * Math.sin(M), 1);
      grp(fade(t, cue('d2', 0) + 0.3, 0.4) * (1 - aside), () => text(T('only the clock moves'), bx, by + bh / 2 + 28, C.e, F.UI(20, 700)));
    });
    // d3: SGP4, its two extra inputs, its pair
    const sx = X(910), syy = 270;
    grp(fade(t, cue('d3', 0) - 0.15, 0.4) * gone, () => {
      t5Box(sx, syy, 290, 130, null, C.a, 1);
      text('SGP4', sx, syy + 2, C.a, F.NUM(64));
      grp(fade(t, cue('d3', 1) - 0.15, 0.4), () => {
        const ix = sx - 110, iy = 128; ctx.save(); ctx.beginPath(); ctx.ellipse(ix, iy, 30, 23, 0, 0, TAU); ctx.fillStyle = rgba(C.a, 0.55); ctx.fill(); ctx.strokeStyle = C.a; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
        line(ix - 34, iy, ix + 34, iy, hx(C.text, '55'), 1); text(T('flattening'), ix, iy - 42, C.text, F.UI(19, 700)); arrowP(ix + 10, iy + 26, sx - 80, syy - 68, 1, C.ink2, 2);
      });
      grp(fade(t, cue('d3', 2) - 0.15, 0.4), () => {
        const ix = sx + 110, iy = 128; saticon(ix, iy, 1.1, 0); arrow(ix - 6, iy + 18, ix - 46, iy + 18, C.d, 3); line(ix + 22, iy - 4, ix + 48, iy - 4, hx(C.ice, '88'), 1.4); line(ix + 22, iy + 6, ix + 56, iy + 6, hx(C.ice, '88'), 1.4);
        text(T('drag'), ix, iy - 42, C.text, F.UI(19, 700)); arrowP(ix - 10, iy + 30, sx + 80, syy - 68, 1, C.ink2, 2);
      });
      grp(fade(t, cue('d3', 3) - 0.15, 0.4), () => {
        line(sx, syy + 65, sx, 400, C.star, 2.5); dot(sx, syy + 65, 4, C.star); dot(sx, 400, 4, C.star);
        text(T('a pair'), sx + sg * 16, 362, C.star, F.UI(22, 700), AL('left'));
        t5MiniTle(sx, 446, 330, 1, null);
      });
    });
    // d4-d5: the toy model
    const toyA = fade(t, S('d4') - 0.05, 0.4) * fadeOut(t, S('d6') - 0.15, 0.4);
    if (toyA > 0) grp(toyA, () => t5Toy(t));
    // d6: a lower orbit is a shorter orbit
    const lapA = fade(t, S('d6') - 0.05, 0.4) * fadeOut(t, S('d7') - 0.15, 0.4);
    if (lapA > 0) grp(lapA, () => t5Laps(t));
    // d7: a real TLE
    grp(fade(t, S('d7') - 0.05, 0.4), () => {
      const px = t5PX(), nw = smooth(t, cue('d7', 2) - 0.15, 0.5), t2 = cue('d7', 1) + 0.9, sl = smooth(t, t2, 0.6);
      text(T('a real TLE of a low satellite'), px, 214, C.muted, F.UI(21, 700));
      t5MiniTle(px - 40 * sl, mixN(300, 290, sl), 330, (1 - 0.65 * nw) * fade(t, S('d7') + 0.1, 0.4), 'Nov 9, 1997');
      t5MiniTle(px + 40, mixN(430, 400, sl), 330, sl, 'Nov 16, 1997');
      grp(nw, () => { circle(px + 230, 400, 22, C.ok, 2.5); checkMark(px + 230, 400, 1.2, C.ok); text(T('the newest'), px + 230, 444, C.ok, F.UI(19, 700)); });
      grp(fade(t, cue('d7', 0) - 0.4, 0.4), () => {
        card(lc - 210, 146, 420, 150, null, 'e6');
        grp(fade(t, cue('d7', 0) - 0.15, 0.4), () => itemTextFit('at epoch: about 1 km', lc - sg * 185, 192, C.text, 25, 370));
        grp(fade(t, cue('d7', 1) - 0.15, 0.4), () => itemTextFit('each day: 1 to 3 km more', lc - sg * 185, 248, C.d, 25, 370));
      });
      // the gap between the prediction and the satellite grows day by day, and closes with the newest TLE
      grp(fade(t, cue('d7', 0) + 0.2, 0.4), () => {
        const cx = lc, cy = 770, R = 350, gr = 0.012 + 0.19 * smooth(t, cue('d7', 0) + 0.4, Math.max(1.5, cue('d7', 2) - cue('d7', 0) - 0.8)) * (1 - nw);
        const th0 = -0.17 + 0.006 * (t - S('d7')), P = (th, r) => [cx + r * Math.sin(th), cy - r * Math.cos(th)];
        ctx.save(); ctx.strokeStyle = hx(C.d, '99'); ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2 - 0.36, -Math.PI / 2 + 0.36); ctx.stroke(); ctx.restore();
        const A = P(th0, R), B = P(th0 + gr, R - 3); predRing(A[0], A[1], 1); sat(B[0], B[1], 1);
        if (gr > 0.03) { const M = P(th0 + gr / 2, R + 26); ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, R + 14, -Math.PI / 2 + th0 + 0.02, -Math.PI / 2 + th0 + gr - 0.02); ctx.stroke(); ctx.restore(); }
        text(T('prediction'), A[0], A[1] + 30, C.d, F.UI(17, 700)); text(T('the satellite'), B[0], B[1] - 26, C.star, F.UI(17, 700));
      });
    });
  });
}
function t5Toy(t) {                        // a stretch of the station's orbit over a curved ground (not to scale)
  const px = t5PX(), lc = t5LC(), cy = 1470, RG = 1180, R0 = 1320, t0 = S('d4');
  const thP = -0.2 + 0.0105 * (t - t0), sink = 26 * smooth(t, cue('d4', 1) - 0.1, Math.max(1, E('d4') - cue('d4', 1))) + 8 * smooth(t, S('d5'), 1.5);
  const lead = 0.13 * eio3(lin(t, S('d5') + 0.2, Math.max(1.2, cue('d5', 1) - S('d5')))), thR = thP + lead, RR = R0 - sink;
  const P = (th, r) => [px + r * Math.sin(th), cy - r * Math.cos(th)];
  ctx.save(); ctx.beginPath(); ctx.rect(RX(10, 790), 70, 790, 530); ctx.clip();
  ctx.fillStyle = rgba(C.a, 0.16); ctx.beginPath(); ctx.arc(px, cy, RG, 0, TAU); ctx.fill(); ctx.strokeStyle = hx(C.a, 'aa'); ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = hx(C.d, '99'); ctx.lineWidth = 1.6; ctx.setLineDash([7, 6]); ctx.beginPath(); ctx.arc(px, cy, R0, -Math.PI / 2 - 0.36, -Math.PI / 2 + 0.36); ctx.stroke(); ctx.setLineDash([]);
  // the real path: from the start, sinking, to the dot
  ctx.strokeStyle = C.you; ctx.lineWidth = 2.6; ctx.beginPath();
  for (let k = 0; k <= 60; k++) { const u = k / 60, th = -0.2 + (thR + 0.2) * u, r = R0 - sink * u * u, Q = P(th, r); k ? ctx.lineTo(Q[0], Q[1]) : ctx.moveTo(Q[0], Q[1]); }
  ctx.stroke(); ctx.restore();
  const Pp = P(thP, R0), Pr = P(thR, RR);
  predRing(Pp[0], Pp[1], 1); sat(Pr[0], Pr[1], 1);
  grp(fade(t, cue('d4', 2) - 0.15, 0.4), () => { text(T('prediction'), Pp[0], Pp[1] + mixN(-30, 34, smooth(t, cue('d5', 1) - 0.5, 0.4)), C.d, F.UI(19, 700)); });
  grp(fade(t, cue('d4', 1) - 0.15, 0.4), () => { text(T('the satellite'), Pr[0], Pr[1] + 34, C.star, F.UI(19, 700)); });
  // d5: the two distances
  grp(fade(t, cue('d5', 0) - 0.15, 0.4), () => {
    const A = P(thR, R0), B = P(thR, RR); dim(A[0], A[1], B[0], B[1], 1, null, 0, 0, 'left', null, C.text);
    line(A[0], A[1], Pp[0], Pp[1], hx(C.d, '00'), 1);
    pad(fmtU(1, 0, 'km'), A[0] + 14, (A[1] + B[1]) / 2 - 2, F.SN(20), C.text, 'left'); text(T('in height'), A[0] + 14, (A[1] + B[1]) / 2 + 20, C.ink2, F.UI(16, 700), 'left');
  });
  grp(fade(t, cue('d5', 1) - 0.15, 0.4), () => {
    const r = R0 + 34; ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(px, cy, r, -Math.PI / 2 + thP, -Math.PI / 2 + thR); ctx.stroke(); ctx.restore();
    const A = P(thP, r), B = P(thR, r), A2 = P(thP + 0.01, r), B2 = P(thR - 0.01, r); arrow(A2[0], A2[1], A[0], A[1], C.d, 1.6); arrow(B2[0], B2[1], B[0], B[1], C.d, 1.6);
    const M = P((thP + thR) / 2, r + 26); pad('≈ ' + fmtU(1000, 0, 'km'), M[0], M[1], F.SN(22), C.d); text(T('along the orbit'), M[0], M[1] - 28, C.d, F.UI(17, 700));
  });
  // the column: the toy model, the drop, the days and the graph
  grp(fade(t, cue('d4', 0) - 0.15, 0.4), () => chip(T('toy model'), lc, 120, C.star));
  grp(fade(t, cue('d4', 1) - 0.15, 0.4) * fadeOut(t, S('d5') - 0.1, 0.4), () => readout(T('the station sinks'), T('70 m a day'), lc, 220, C.you, 250));
  grp(fade(t, S('d5') - 0.05, 0.4), () => {
    const d = 14 * lin(t, S('d5') + 0.2, Math.max(1.2, cue('d5', 1) - S('d5')));
    readout(T('days since epoch'), String(Math.round(d)), lc, 220, C.text, 250);
    const box = { x: lc - 120, y: 316, w: 250, h: 140 }, g = axes2(box, [0, 14], [0, 1000], [0, 7, 14], [0, 500, 1000], 'days since epoch', 'error along the orbit, km');
    curve2(g, (x) => 1 + 5.1 * x * x, 0, d, C.d, 3, 1); if (d > 0.05) dot(g.X(d), g.Y(1 + 5.1 * d * d), 5, C.d);
  });
}
function t5Laps(t) {                       // two orbits: the lower one is shorter; the gap adds up lap after lap
  const px = t5PX(), lc = t5LC(), sg = t5SG(), y = 330, Ro = 170, Ri = 148, P0 = 2.6, q = 0.955, t0 = S('d6') + 0.3;
  const tt = Math.max(0, t - t0), thP = TAU * tt / P0, thG = TAU * tt / (P0 * q);
  earth(px, y, 44); circle(px, y, Ro, hx(C.d, 'aa'), 1.6, [7, 6]); circle(px, y, Ri, C.you, 2.2);
  const Q = (th, r) => [px + r * Math.sin(th), y - r * Math.cos(th)];
  // the gap marks, one per completed lap of the prediction
  const nL = Math.floor(tt / P0), mA = fade(t, cue('d6', 2) - 0.15, 0.4);
  if (mA > 0 && nL > 0) grp(mA, () => {
    for (let k = 1; k <= nL; k++) { const th = TAU * k * (1 / q - 1), A = Q(th, Ri - 10), B = Q(th, Ri + 10); line(A[0], A[1], B[0], B[1], C.star, 2.5); }
    const thL = TAU * nL * (1 / q - 1); ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(px, y, Ri - 18, -Math.PI / 2, -Math.PI / 2 + thL); ctx.stroke(); ctx.restore();
    const L = Q(thL / 2, Ri - 44); text(T('the gap adds up'), L[0], L[1], C.star, F.UI(18, 700));
  });
  const A0 = Q(0, Ri - 12), B0 = Q(0, Ro + 12); line(A0[0], A0[1], B0[0], B0[1], hx(C.text, '88'), 1.5);
  const Pp = Q(thP, Ro), Pg = Q(thG, Ri); predRing(Pp[0], Pp[1], 1); sat(Pg[0], Pg[1], 1);
  grp(fade(t, cue('d6', 0) - 0.15, 0.4), () => { pad(T('shorter orbit'), px + 0, y + Ri - 22, F.UI(18, 700), C.you); pad(T('prediction'), px, y + Ro + 22, F.UI(18, 700), C.d); });
  // the stopwatch: the dial is the predicted lap; the real lap stops a little before it
  grp(fade(t, cue('d6', 1) - 0.15, 0.4), () => {
    const fr = (tt % (P0 * q)) / P0, sx = lc, sy = 250;
    stopwatch(sx, sy, 64, fr, C.you, true); line(sx, sy - 64 * 0.72, sx, sy - 64 * 0.98, C.d, 4);
    const e = q * TAU; line(sx + Math.sin(e) * 64 * 0.7, sy - Math.cos(e) * 64 * 0.7, sx + Math.sin(e) * 64 * 0.98, sy - Math.cos(e) * 64 * 0.98, C.you, 4);
    t5Lines('each lap ends a little early', sx, 362, C.text, 22, 320);
  });
}

/* ------------------------------------------------------------------ E · three takeaways; back to the line */
function t5SceneE(t) {
  const mx = X(1110);
  const items = [
    (x, y) => {
      itemTextFit('An element set: six elements, an epoch, an ID', x, y - 18, C.text, 28, 640); itemTextFit('a TLE writes it in two lines', x, y + 24, C.ink2, 23, 640);
      const w = 196, x0 = mx - w / 2, cw = (w - 16) / 69; card(x0, y - 30, w, 60, null, 'ee');
      [0, 1].forEach((ln) => {
        const yy = y - 11 + ln * 22;
        for (let i = 0; i < 69; i++) { if (TLE2[ln][i] === ' ') continue; let col = hx(C.muted, 'cc');
          TLE_F.forEach((f) => f.spans.forEach((sp) => { if (ln === 1 && sp[0] === 1 && i >= sp[1] && i <= sp[2] && f.col !== 'text') col = C[f.col]; }));
          ctx.fillStyle = col; ctx.fillRect(x0 + 8 + i * cw, yy - 4, cw * 0.82, 8); }
      });
    },
    (x, y) => {
      itemTextFit('Mean motion: laps per day', x, y - 18, C.text, 28, 640); itemTextFit('from it, the period and the semi-major axis', x, y + 24, C.ink2, 23, 640);
      t5Bar(mx - 95, y - 12, 190, 20, T5N, (((t - S('e3')) / 4) % 1 + 1) % 1, C.a);
      formula2(['1,440', '÷', 'n'], mx, y + 24, 22, C.text);
    },
    (x, y) => {
      itemTextFit('A propagator moves the elements in time', x, y - 18, C.text, 28, 640); itemTextFit('the error grows along the orbit: use the newest TLE', x, y + 24, C.ink2, 23, 640);
      ctx.save(); ctx.strokeStyle = hx(C.d, 'aa'); ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(mx - 40, y + 150, 160, -Math.PI / 2 - 0.4, -Math.PI / 2 + 0.4); ctx.stroke(); ctx.restore();
      const ld = 0.06 + 0.2 * (((t - S('e4')) / 5) % 1), A = [mx - 40 + 160 * Math.sin(-0.15), y + 150 - 160 * Math.cos(-0.15)], B = [mx - 40 + 157 * Math.sin(-0.15 + ld), y + 150 - 157 * Math.cos(-0.15 + ld)];
      predRing(A[0], A[1], 1); sat(B[0], B[1], 1);
      const g = { X: (v) => mx + 60 + v * 3, Y: (v) => y + 22 - v * 0.04 }; line(mx + 60, y + 22, mx + 106, y + 22, C.muted, 1.2); line(mx + 60, y + 22, mx + 60, y - 22, C.muted, 1.2);
      curve2(g, (v) => 1 + 5.1 * v * v, 0, 14, C.d, 2.2, 1);
    }
  ];
  grp(window01(t, S('e1') + 0.4, cue('e5', 0) - 0.1, 0.5, 0.5), () => [0, 1, 2].forEach((i) => {
    const y = 206 + i * 132, cx = X(270), p = fade(t, S('e1') + 0.5 + 0.25 * i, 0.4) * (1 - fade(t, [S('e2'), S('e3'), S('e4')][i], 0.3));
    grp(p, () => { circle(cx, y, 27, hx(C.muted, '99'), 1.5); text(String(i + 1), cx, y + 2, hx(C.muted, 'cc'), F.NUM(36)); line(X(324), y, X(324) + t5SG() * 560, y, hx(C.muted, '44'), 1.5); });
  }));
  takeaways(t, S('e1'), cue('e5', 0) - 0.1, items, [S('e2'), S('e3'), S('e4')]);
  // e5: the line that opened the chapter, alone; next, the chapter summary
  grp(fade(t, cue('e5', 0) - 0.2, 0.5), () => {
    const t0 = cue('e5', 0) + 0.7, dg = Math.max(0.3, Math.min(0.6, (cue('e5', 1) - t0 - 0.6) / 6)), lc6 = lineCols();
    digitLine(640, 300, 18.5, { typed: (t - cue('e5', 0) + 0.2) * 80, cols: [0, 1, 2, 3, 4, 5].map((g) => mix(C.muted, lc6[g], smooth(t, t0 + g * dg, 0.3))), weight: 600 });
    nextUp(t, cue('e5', 1) - 0.1, 'NEXT', 'The chapter summary', 450);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    warmFonts(); t5CloudInit();
    TAGS.push([S('a1') - 0.2, cue('a3', 2) - 0.2, ['not to scale']]);
    TAGS.push([cue('c3', 1), S('c4') - 0.15, ['distances to scale']]);
    TAGS.push([S('d4'), S('d6') - 0.1, ['not to scale', 'heights exaggerated']]);
    TAGS.push([S('d6') + 0.1, S('d7') - 0.1, ['not to scale']]);
  },
  scenes: function (t) {
    t5Title(t);
    if (t >= S('a1') - 0.4 && t < S('b1')) t5SceneA(t);
    if (t >= S('T1') - 0.1 && t < S('c4')) t5SceneB(t);
    if (t >= S('T2') - 0.2 && t < S('d1')) t5SceneC(t);
    if (t >= S('T3') && t < S('e1')) t5SceneD(t);
    if (t >= S('T4') + 0.1) grp(fade(t, S('T4') + 0.1, 0.5), () => t5SceneE(t));
  }
});
window.VIDEO = VIDEO;
