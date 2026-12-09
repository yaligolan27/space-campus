/* Apollo chapter 2 opening video, "Six numbers" / "שישה מספרים" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch02_opening_script.py. Storyboard: courses/apollo/chapters/02-orbital-elements/
   videos/plan.md, section 5.1. Timeline: courses/apollo/chapters/02-orbital-elements/videos/opening/timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js and ch02_kit.js.
   Scenes: A the line of six numbers (NOAA 14, line 2 of its TLE) types in, is counted, flickers into noise, and under it an orbit
   shows what the numbers say (size, shape, tilt, direction, place); the line joins a scrolling wall of such lines (active
   satellites, dead ones, fragments), a tracking screen, "the language"; the wall folds back into the line and the question
   (the poster) · B the circle of chapter 1 (420 km, 7.66 km/s, a lap in about an hour and a half), the exact speed it needs,
   a satellite a little too fast and three unconfirmed guesses; the strip: size, shape · C a satellite on a closed curve and
   three questions, Kepler (1609, 1619, more than 400 years), planets become one satellite, the riddle of two orbits of the
   same length (not answered) · D the sheet lifts off the table into space around a turning Earth; tilt, direction; stars or
   ground?; the ellipse turns in its plane and the satellite runs on it; 2 + 2 + 2 = 6 · E a real file read field by field,
   a forecast that ages, the capstone card, what you need, the line again with six empty frames, the first question of topic 1.
   Numbers: R = 6,371 km, μ = 398,600.4418 km³/s²; 420 km: 7.66 km/s, 92.8 min. Diagrams are not mirrored (east right, orbits
   counter-clockwise, the push point at the right of the Earth as in sim t1-launch); reading-order layouts use X(); a picture
   that is not placed with X() is moved whole in English (dxC(), dxR()) so that its text column can change sides.
   Every string on screen is English in the code, through T(); the Hebrew is in the DICT block below. */
'use strict';
Object.assign(DICT, {
  'weather satellite · NOAA 14': 'לוויין מזג אוויר · NOAA 14', 'every day': 'כל יום', 'tens of thousands of objects': 'עשרות אלפי עצמים',
  'active satellites': 'לוויינים פעילים', 'dead satellites': 'לוויינים שסיימו את חייהם', 'debris': 'שברים', 'tracking software': 'תוכנת מעקב',
  'the language': 'השפה', 'CHAPTER 2 · ORBIT GEOMETRY': 'פרק 2 · גאומטריית מסלולים',
  'How do you describe a whole orbit in six numbers?': 'איך מתארים מסלול שלם בשישה מספרים?',
  'in the previous chapter': 'בפרק הקודם', 'real orbit': 'מסלול אמיתי', '(exaggerated)': '(מוגזם)', 'height': 'גובה', 'speed': 'מהירות',
  'lap time': 'זמן הקפה', '≈ 1.5 h': '≈ שעה וחצי', 'one lap': 'הקפה אחת', 'exactly this speed,': 'בדיוק המהירות הזאת,',
  'in exactly this direction': 'בדיוק בכיוון הזה', 'a little too fast?': 'קצת מהר מדי?', 'something else?': 'משהו אחר?',
  "the chapter's first question": 'השאלה הראשונה של הפרק', 'planets': 'כוכבי לכת', 'satellite': 'לוויין', 'where is it fast?': 'איפה מהיר?',
  'where is it slow?': 'איפה איטי?', 'how long does a lap take?': 'כמה זמן נמשכת הקפה?', 'Johannes Kepler': 'יוהנס קפלר', 'today': 'היום',
  'more than 400 years': 'יותר מ-400 שנה', 'the same laws': 'אותם חוקים', 'riddle': 'חידה', 'same length': 'אותו אורך', 'who is first?': 'מי ראשון?',
  'how is the plane tilted?': 'איך המישור נטוי?', 'and which way does it face?': 'ולאן הוא פונה?', 'measured against what?': 'ביחס למה מודדים?',
  'the stars?': 'לכוכבים?', 'the ground?': 'לקרקע?', 'where does the ellipse point?': 'לאן האליפסה פונה?', 'and where is the satellite?': 'ואיפה הלוויין?',
  'off the page': 'מהדף', 'into space': 'אל המרחב', 'around a turning ball': 'סביב כדור שמסתובב',
  'tomorrow': 'מחר', 'in 2 days': 'מחרתיים', 'in 3 days': 'בעוד 3 ימים', 'in 4 days': 'בעוד 4 ימים', 'in 5 days': 'בעוד 5 ימים', 'in 6 days': 'בעוד 6 ימים',
  'prediction': 'תחזית', 'the satellite': 'הלוויין', 'THE FINAL EXERCISE': 'התרגיל המסכם', 'another satellite': 'לוויין אחר', 'identity card': 'תעודת זהות',
  'WHAT DO YOU NEED?': 'מה צריך?', 'chapter 1': 'פרק 1', 'school math': 'חשבון של בית ספר', 'angles in degrees': 'זוויות במעלות',
  'a few formulas': 'מעט נוסחאות', 'and you can follow without them': 'ואפשר להבין גם בלעדיהן', 'TOPIC 1': 'נושא 1',
  'The ellipse: the shape of the orbit': 'האליפסה: צורת המסלול',
  "What happens when the speed isn't exactly the circular speed?": 'מה קורה כשהמהירות אינה בדיוק המהירות המעגלית?'
});
const OP = { lineCw: 18.5, lineY: 290, titleY: 250, wallCw: 11, wallRow: 30, wallTop: 96, wallBot: 560, scroll: 6 };
const PX = () => X(380), PY = 330;          // the picture of sections B and D (right in Hebrew)
const LC = () => X(980);                    // centre of the left column (readouts, cards)
const SG = () => (HE ? -1 : 1);             // +1 when the reading order runs to the right
const dxC = () => (HE ? 0 : W - 480 - 1070), dxR = () => (HE ? 0 : W - 740 - 1060);   // C1 and C2 pictures (Hebrew box) moved whole
let WALL = [];

/* ------------------------------------------------------------------ helpers */
const bump = (t, t0, d) => { const u = lin(t, t0, d); return Math.sin(Math.PI * u); };
function heroCols(t) {        // groups lit for a moment at the cues of a2, in their element colours
  const cols = [null, null, null, null, null, null], lc = lineCols(), hit = [[5], [2], [0], [1, 3], [4]];
  hit.forEach((gs, j) => { const w = window01(t, cue('a2', j) - 0.1, cue('a2', j) + 1.7, 0.2, 0.5); if (w > 0) gs.forEach((g) => { cols[g] = mix(C.text, lc[g], w); }); });
  return cols;
}

/* ------------------------------------------------------------------ A · a line of six numbers */
function heroGeom(t) {        // y and cell width of the hero line through section A
  const up = smooth(t, S('a2'), 0.8) * (1 - smooth(t, S('a3') + 0.2, 0.7));
  let y = mixN(OP.lineY, 150, up), cw = OP.lineCw;
  const sh = smooth(t, cue('a3', 0) - 0.2, 0.9), back = smooth(t, S('a5') - 0.1, 0.9);
  if (sh > 0) { const yw = wallHeroY(t); y = mixN(y, yw, sh); cw = mixN(OP.lineCw, OP.wallCw, sh); }
  if (back > 0) { y = mixN(y, OP.titleY, back); cw = mixN(cw, OP.lineCw, back); }
  return { y: y, cw: cw };
}
function wallHeroY(t) { return 286 - OP.scroll * Math.max(0, t - cue('a3', 0)); }
function sceneA(t) {
  const g = heroGeom(t), t1 = cue('s1', 0), rate = 54 / clamp(DD('s1') - (t1 - S('s1')) - 0.9, 1.4, 2.8);
  const typed = (t - t1) * rate, cursor = t < t1 + 54 / rate + 0.6 ? (Math.floor(t * 2.4) % 2 ? 0.15 : 0.9) : 0;
  const nz = window01(t, S('a1b') + 0.3, E('a1b') - 0.7, 0.3, 0.6), dimA = window01(t, S('a1b') + 0.1, E('a1b') - 0.5, 0.5, 0.6);
  const cols = heroCols(t).map((c) => c ? c : dimA > 0 ? mix(C.text, C.muted, dimA) : null);
  // the label of the file
  grp(window01(t, S('s1') + 0.1, S('a2') + 0.2, 0.5, 0.5), () => text(T('weather satellite · NOAA 14'), 640, OP.lineY - 66, C.muted, F.UI(22, 600)));
  // the counter and the brackets of a1 (in reading order)
  const bt = [0, 1, 2, 3, 4, 5].map((k) => S('a1') + 0.3 + (HE ? 5 - k : k) * 0.42);
  const boxes = digitLine(640, g.y, g.cw, { typed: typed, cols: cols, cursor: cursor, noise: nz, t: t, weight: 600 });
  grp(fadeOut(t, S('a1b') + 0.2, 0.5), () => {
    groupBrackets(boxes, bt.map((b) => lin(t, b, 0.3)), null, 26);
    const n = bt.filter((b) => t >= b).length;
    const bo = HE ? bt : bt.slice().reverse();
    if (n > 0) grp(fade(t, bo[5], 0.2), () => { const p = pop(t, bo[6 - n] === undefined ? bo[0] : bo[6 - n], 0.3); popAt(p, 640, OP.lineY + 96, () => text(String(n), 640, OP.lineY + 96, C.star, F.NUM(72))); });
  });
  // a2: brackets in element colours at the cues
  if (t >= S('a2')) groupBrackets(boxes, [0, 1, 2, 3, 4, 5].map((k) => { let m = 0; [[5], [2], [0], [1, 3], [4]].forEach((gs, j) => { if (gs.includes(k)) m = Math.max(m, window01(t, cue('a2', j) - 0.1, cue('a2', j) + 1.7, 0.2, 0.5)); }); return m; }), lineCols(), 22);
  return boxes;
}
function a2Orbit(t) {        // the orbit under the line: size, shape, tilt, direction, place
  const t0 = S('a2'), a = 2.3 * (1 + 0.32 * bump(t, cue('a2', 0), 1.4)), e = 0.55 * bump(t, cue('a2', 1), 1.4);
  const tilt = smooth(t, cue('a2', 2), 1.2), inc = 52 * D2R * smooth(t, cue('a2', 2) + 0.25, 1.1), Om = (-40 + 120 * smooth(t, cue('a2', 3), 1.5)) * D2R;
  const v = view3(640, 392, 60, 20, mixN(90, 24, tilt)), w = 0, rot = 0.35 * (t - t0);
  const ga = fade(t, t0 + 0.4, 0.6) * fadeOut(t, S('a3') + 0.1, 0.5);
  if (ga <= 0) return;
  grp(ga, () => {
    const pts = orbPts(a, e, inc, Om, w, 160), dr = smooth(t, t0 + 0.5, 1.0), col = hx(C.ink2, 'cc');
    const sub = pts.slice(0, Math.max(2, Math.round(160 * dr)) + 1);
    line3(v, sub, true, hx(C.ink2, '66'), 1.6);
    earth3(v, 1, rot, false);
    line3(v, sub, false, col, 2.2);
    const ts = cue('a2', 4) - 0.1;
    if (t >= ts) {
      const M = TAU * (t - ts) / 6, nu = nuOfE(kepE(M, e), e), P = pos3(rOf(a, e, nu), inc, Om, w + nu), q = proj3(P, v), pp = pop(t, ts, 0.4);
      popAt(pp, q.x, q.y, () => sat(q.x, q.y, 1));
    }
  });
}
function wallInit() {
  const r = prng(4242), d = (n) => { let s = ''; for (let k = 0; k < n; k++) s += Math.floor(r() * 10); return s; };
  const incs = ['51.6416', '97.4521', '55.0123', '98.7012', '63.4123', '28.4712', '86.3990', '74.0371', '82.5622', '99.1974', '53.0541', '65.1012'];
  WALL = [];
  for (let j = 0; j < 30; j++) {
    const n = (13.6 + r() * 2.3).toFixed(8);
    WALL.push([incs[Math.floor(r() * incs.length)], (r() * 360).toFixed(4).padStart(8, '0'), d(7), (r() * 360).toFixed(4).padStart(8, '0'), (r() * 360).toFixed(4).padStart(8, '0'), n.padStart(11, '0')]);
  }
}
function wallScene(t) {      // a3-a5: the scrolling wall of lines around the hero line
  const t0 = cue('a3', 0), a = fade(t, t0 - 0.1, 0.8) * (1 - smooth(t, S('a5') - 0.1, 0.6));
  if (a <= 0) return;
  const yh = wallHeroY(t), fold = smooth(t, S('a5') - 0.1, 0.6), bub = window01(t, cue('a4', 0) - 0.1, E('a4') + 0.3, 0.4, 0.4);
  ctx.save(); ctx.beginPath(); ctx.rect(0, OP.wallTop - 14, W, OP.wallBot - OP.wallTop + 28); ctx.clip();
  for (let j = -14; j <= 14; j++) {
    if (j === 0) continue;
    const y = yh + j * OP.wallRow * (1 - fold), edge = Math.min(clamp((y - OP.wallTop) / 40), clamp((OP.wallBot - y) / 40));
    const ra = a * edge * lin(t, t0 + Math.abs(j) * 0.05, 0.4) * (1 - 0.6 * bub);
    if (ra <= 0) continue;
    grp(ra, () => digitLine(640, y, OP.wallCw, { groups: WALL[(j + 30) % 30], cols: [C.muted, C.muted, C.muted, C.muted, C.muted, C.muted], weight: 500 }));
  }
  ctx.restore();
}
function wallSide(t) {       // a3-a4: the counter, the three kinds of objects, the tracking screen, the bubble
  const off = fadeOut(t, S('a5') - 0.2, 0.5), yh = wallHeroY(t);
  grp(off, () => {
    grp(fade(t, S('a3') + 0.3, 0.4) * fadeOut(t, cue('a3', 0) - 0.2, 0.3), () => {   // "every day": leaves flip
      const k = Math.floor(Math.max(0, t - S('a3') - 0.5) / 0.45);
      calLeaf(640, 400, 120, 96, (HE ? 'יום ' : 'day ') + (k % 6 + 1), 0, C.d);
      text(T('every day'), 640, 478, C.ink2, F.UI(24, 700));
    });
    grp(fade(t, cue('a3', 0) + 0.3, 0.4), () => chip(T('tens of thousands of objects'), HE ? X(180) : 12, HE ? 120 : 92, C.star, HE ? 'center' : 'left'));
    const ix = X(180);
    grp(fade(t, cue('a3', 1) - 0.15, 0.4), () => {
      saticon(ix, 240, 1.6, 0.2, C.text); sat(ix, 240, 1);
      text(T('active satellites'), ix, 290, C.text, F.UI(20, 700));
      grp(0.45, () => saticon(ix - 6, 360, 1.5, 0.9, C.muted));
      text(T('dead satellites'), ix, 405, C.muted, F.UI(18, 700));
    });
    grp(fade(t, cue('a3', 2) - 0.15, 0.4), () => {
      const r = prng(31);
      for (let k = 0; k < 9; k++) { const x = ix - 50 + r() * 100, y = 455 + r() * 40 + Math.sin(t * 0.8 + k) * 3; ctx.save(); ctx.translate(x, y); ctx.rotate(r() * 6 + t * (r() - 0.5)); ctx.fillStyle = C.muted; ctx.fillRect(-3 - r() * 3, -2, 6 + r() * 4, 4); ctx.restore(); }
      text(T('debris'), ix, 520, C.muted, F.UI(18, 700));
    });
    // a4: the tracking screen
    const ts = S('a4') + 0.2, tx = X(1090) - 140, ty = 190;
    grp(fade(t, ts, 0.3), () => {
      text(T('tracking software'), tx + 140, ty - 22, C.muted, F.UI(18, 700));
      rrectDraw(tx, ty, 280, 176, 12, smooth(t, ts, 0.8), C.ink2, 1.6);
      grp(fade(t, ts + 0.5, 0.5), () => {
        ctx.save(); rrect(tx, ty, 280, 176, 12); ctx.fillStyle = hx(C.panel, 'dd'); ctx.fill(); ctx.clip();
        for (let k = 1; k < 6; k++) line(tx + k * 280 / 6, ty, tx + k * 280 / 6, ty + 176, 'rgba(160,211,238,.10)', 1);
        for (let k = 1; k < 4; k++) line(tx, ty + k * 176 / 4, tx + 280, ty + k * 176 / 4, 'rgba(160,211,238,.10)', 1);
        [[[30, 40], [80, 30], [100, 70], [70, 110], [40, 90]], [[130, 50], [200, 35], [240, 60], [215, 100], [160, 95]], [[175, 115], [225, 120], [215, 160], [185, 150]]].forEach((poly) => {
          ctx.beginPath(); poly.forEach((p, i) => (i ? ctx.lineTo(tx + p[0], ty + p[1]) : ctx.moveTo(tx + p[0], ty + p[1]))); ctx.closePath(); ctx.fillStyle = rgba(C.c, 0.16); ctx.fill(); });
        const sh = (t - ts) * 40;
        ctx.strokeStyle = hx(C.star, '88'); ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]); ctx.beginPath();
        for (let x = 0; x <= 280; x += 4) { const y = ty + 88 - 60 * Math.sin((x + 60) / 280 * TAU); x ? ctx.lineTo(tx + x, y) : ctx.moveTo(tx + x, y); } ctx.stroke();
        const dx = (sh % 280), dy = ty + 88 - 60 * Math.sin((dx + 60) / 280 * TAU); sat(tx + dx, dy, 1);
        ctx.restore();
      });
    });
    // a4 (1): the bubble around the line: the language
    grp(window01(t, cue('a4', 0) - 0.1, E('a4') + 0.3, 0.4, 0.4), () => {
      bubble(640 - 318, yh - 22, 636, 44, 640, yh + 60, C.star, 1);
      chip(T('the language'), 640, yh + 82, C.star);
    });
  });
}
function titleA5(t) {
  const t0 = S('a5') + 0.3;
  grp(fade(t, t0, 0.6) * fadeOut(t, S('T1') + 0.1, 0.5), () => {
    kicker(T('CHAPTER 2 · ORBIT GEOMETRY'), 640, 160, C.a);
    const q = T('How do you describe a whole orbit in six numbers?');
    grp(fade(t, t0 + 0.4, 0.6), () => { if (HE) text(q, 640, 372, C.text, F.DISP(88)); else fitLines(q, F.DISP(84), 1100).forEach((s, i, a) => text(s, 640, 372 + 84 * (i - (a.length - 1) / 2), C.text, F.DISP(84))); });
  });
}

/* ------------------------------------------------------------------ B · from the circle to the first question */
const OB = { re: 110, ro: 180 };
function bTheta(t) {           // the satellite on the circle: one lap in b3, then it reaches the push point on "fast"
  const t3 = S('b3'), P = DD('b3'), te = E('b3'), tf = cue('b5', 0);
  if (t <= te) return TAU * (t - t3) / P;
  if (t <= tf) return TAU + TAU * eio3((t - te) / (tf - te));
  return TAU * 2;
}
function sceneB(t) {
  const cx = PX(), cy = PY, a0 = fade(t, S('T1'), 0.6) * fadeOut(t, S('T2'), 0.5), lc = LC();
  if (a0 <= 0) return;
  grp(a0, () => {
    const tc = cue('b1', 0) - 0.15, th = bTheta(t), Ps = [cx + OB.ro * Math.cos(th), cy - OB.ro * Math.sin(th)], vd = [-Math.sin(th), -Math.cos(th)];
    grp(fade(t, S('b1') + 0.1, 0.4), () => text(T('in the previous chapter'), lc, 120, C.a, F.UI(24, 700)));
    // b6: the ghosts (under the orbit)
    const gh = fadeOut(t, S('b7') - 0.1, 0.6);
    grp(gh * fade(t, cue('b6', 0) - 0.15, 0.4), () => { circle(cx, cy, 250, hx(C.muted, 'cc'), 1.6, [6, 7]); chip('?', cx - 250 * 0.71, cy - 250 * 0.71, C.muted); });
    grp(gh * fade(t, cue('b6', 1) - 0.15, 0.3), () => {
      const pts = spiralPts(cx, cy, OB.ro, 300, 0, 1.1, 200); polyStroke(pts, smooth(t, cue('b6', 1) - 0.15, 1.0), hx(C.muted, 'cc'), 1.8, [2, 6]);
      grp(fade(t, cue('b6', 1) + 0.6, 0.3), () => chip('?', cx + 300 * Math.cos(1.1 * TAU) + 26, cy - 300 * Math.sin(1.1 * TAU) - 8, C.muted));
    });
    // b4: the real orbit, slightly egg-shaped (exaggerated)
    grp(window01(t, cue('b4', 1) - 0.15, S('b5') + 0.2, 0.3, 0.5), () => {
      const o = orb2(cx, cy, 196, 0.11, 0.6, 1); ellStroke(o, hx(C.ink2, 'ee'), 2, null, 0, TAU * smooth(t, cue('b4', 1) - 0.15, 1.2));
      grp(fade(t, cue('b4', 1) + 0.6, 0.4), () => { text(T('real orbit'), cx + 30, cy - 232, C.ink2, F.UI(20, 700)); text(T('(exaggerated)'), cx + 30, cy - 208, C.muted, F.UI(17, 600)); });
    });
    earth(cx, cy, OB.re);
    // b1: the reference circle
    const cp = eo3(lin(t, S('b1') + 0.4, tc + 0.5 - S('b1') - 0.4));
    if (cp > 0) { ctx.save(); ctx.strokeStyle = hx(C.a, 'cc'); ctx.lineWidth = 2; ctx.setLineDash([7, 7]); ctx.beginPath(); ctx.arc(cx, cy, OB.ro, 0, -TAU * cp, true); ctx.stroke(); ctx.restore(); }
    // the satellite, its velocity, the push
    grp(fade(t, tc + 0.4, 0.4), () => {
      const fast = smooth(t, cue('b5', 0) - 0.1, 0.5) * fadeOut(t, S('b7') + 0.6, 0.6), L = 62 + 16 * fast, hl = window01(t, cue('b4', 0) - 0.15, E('b4'), 0.3, 0.4);
      if (fast > 0) grp(fast, () => flameDir(Ps[0] - vd[0] * 10, Ps[1] - vd[1] * 10, Math.atan2(-vd[1], -vd[0]), 0.75));
      arrow(Ps[0] + vd[0] * 8, Ps[1] + vd[1] * 8, Ps[0] + vd[0] * L, Ps[1] + vd[1] * L, C.b, 3.5 + 1.5 * hl);
      sat(Ps[0], Ps[1], 1);
    });
    // b2-b3: the readouts
    const ra = fadeOut(t, S('b6') - 0.1, 0.5);
    grp(ra, () => {
      const sg = SG(), y0 = 200, y1 = 370, xs = lc - sg * 110, xt = lc + sg * 110;
      grp(fade(t, cue('b2', 0) - 0.15, 0.4), () => readout(T('height'), t >= S('b3') + 0.1 ? fmtU(420, 0, 'km') : '—', lc, y0, C.text, 220));
      grp(fade(t, cue('b2', 1) - 0.15, 0.4), () => { arrowP(lc - sg * 20, y0 + 50, xs + sg * 10, y1 - 50, smooth(t, cue('b2', 1) - 0.15, 0.5), C.ink2, 2.5); readout(T('speed'), t >= cue('b3', 0) - 0.1 ? rollNum(t, cue('b3', 0) - 0.1, 0.6, 0, 7.66, 2) + ' ' + unitW('km/s') : '—', xs, y1, C.text, 200);
        const up = fade(t, cue('b5', 0) - 0.1, 0.4); if (up > 0) grp(up, () => { ctx.save(); rrect(xs - 100, y1 - 47, 200, 94, 14); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore(); arrow(xs - sg * 118, y1 + 26, xs - sg * 118, y1 - 30 - 8 * bump(t, cue('b5', 0), 0.8), C.b, 4); }); });
      grp(fade(t, cue('b2', 2) - 0.15, 0.4), () => { arrowP(lc + sg * 20, y0 + 50, xt - sg * 10, y1 - 50, smooth(t, cue('b2', 2) - 0.15, 0.5), C.ink2, 2.5); readout(T('lap time'), t >= cue('b3', 1) - 0.1 ? T('≈ 1.5 h') : '—', xt, y1, C.text, 200); });
      grp(fade(t, S('b3') + 0.1, 0.3) * fadeOut(t, E('b3') - 0.3, 0.4), () => { const q = lin(t, S('b3') + 0.2, DD('b3') - 0.5); periodBar(lc - 150, 470, 300, 12, q, C.you); text(T('one lap'), lc, 498, C.muted, F.UI(18, 600)); });
      grp(window01(t, cue('b4', 0) - 0.1, S('b5') + 0.1, 0.4, 0.4), () => { text(T('exactly this speed,'), lc, 470, C.b, F.UI(26, 700)); text(T('in exactly this direction'), lc, 506, C.b, F.UI(26, 700)); });
    });
    // b5-b6: the question and the third guess
    grp(fade(t, cue('b5', 0) - 0.1, 0.4) * fadeOut(t, S('b7') - 0.1, 0.5), () => chip(T('a little too fast?'), lc, mixN(480, 220, smooth(t, S('b6') - 0.1, 0.6)), C.b));
    grp(gh * fade(t, cue('b6', 2) - 0.15, 0.4), () => { dashedFrame(lc - 170, 300, 340, 150, C.muted, 1); text(T('something else?'), lc, 375, C.muted, F.UI(30, 700)); });
    grp(fade(t, S('b7') + 0.5, 0.5), () => text(T("the chapter's first question"), lc, 300, C.star, F.UI(28, 700)));
  });
}

/* ------------------------------------------------------------------ the six-slot strip (b7, T2, d2-d5) */
function stripPulseT() { return [cue('b7', 0), cue('b7', 1), cue('d2', 0), cue('d2', 1), cue('d4', 0), cue('d4', 1)]; }
function strip(t) {
  const a = fade(t, S('b7') + 0.2, 0.5) * (1 - 0.55 * smooth(t, S('T2'), 0.5)) * fadeOut(t, S('c4') - 0.2, 0.5);
  const back = fade(t, S('d2') + 0.1, 0.5) * fadeOut(t, cue('e1', 0) - 0.3, 0.5), A = Math.max(a, back), down = smooth(t, S('T4') - 0.1, 0.6);
  if (A <= 0) return;
  const up = smooth(t, S('d5') - 0.25, 0.6) * (1 - down), y = mixN(572 + 30 * (1 - fade(t, S('b7') + 0.2, 0.5)), 340, up);
  const tp = stripPulseT(), lightT = [cue('d5', 0), cue('d5', 0), cue('d5', 1), cue('d5', 1), cue('d5', 2), cue('d5', 2)];
  const st = [0, 1, 2, 3, 4, 5].map((k) => {
    const p = t >= tp[k] - 0.1 ? Math.max(0, 1 - Math.abs(t - tp[k]) / 1.3) : 0, on = t >= lightT[k] - 0.05;
    return { s: on || (t >= tp[k] - 0.1 && t < tp[k] + 1.5) ? 'lit' : 'empty', p: on ? Math.max(p, 1 - lin(t, lightT[k], 1.0)) : p };
  });
  const caps = tp.map((x) => t >= x - 0.1);
  const boxes = sixSlots(t, 640, y, st, { w: 160, h: 50, caps: caps, a: A, gap: 10, pairGap: 34 });
  // d5: the pairs, and six
  grp(A * (1 - down), () => {
    [0, 2, 4].forEach((k, j) => {
      const p = smooth(t, cue('d5', j) - 0.05, 0.4); if (p <= 0) return;
      const b0 = boxes[k], b1 = boxes[k + 1], x0 = Math.min(b0.x, b1.x), x1 = Math.max(b0.x + b0.w, b1.x + b1.w), yb = y - 25 - 16, m = (x0 + x1) / 2, hw = (x1 - x0) / 2 * p;
      ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(m - hw, yb + 8); ctx.lineTo(m - hw, yb); ctx.lineTo(m + hw, yb); ctx.lineTo(m + hw, yb + 8); ctx.stroke(); ctx.restore();
      grp(fade(t, cue('d5', j) + 0.15, 0.3), () => text('2', m, yb - 28, C.star, F.NUM(44)));
    });
    const p6 = pop(t, cue('d5', 3) - 0.05, 0.5); popAt(p6, 640, 150, () => text('6', 640, 150, C.star, F.NUM(150)));
  });
}

/* ------------------------------------------------------------------ C · how it moves; Kepler; the riddle */
const OC = { cx: 880, cy: 320, a: 250, e: 0.6 };
function sceneC1(t) {          // c1-c3: the curve, the questions, Kepler, the planets
  const a0 = fade(t, S('T2') + 0.2, 0.5) * fadeOut(t, S('c4') - 0.1, 0.5), lc = LC();
  if (a0 <= 0) return;
  grp(a0, () => {
    const o = orb2(OC.cx + dxC(), OC.cy, OC.a, OC.e, 0, 1), F1 = [o.fx, o.fy], tp = cue('c3', 0), tm = cue('c3', 1);
    const planets = window01(t, tp - 0.2, tm + 1.0, 0.5, 0.9), merge = smooth(t, tm - 0.1, 1.1);
    // the curve and the satellite (constant, neutral pace: equal steps of the eccentric anomaly)
    grp(Math.max(1 - planets, merge), () => {
      ellStroke(o, hx(C.ink2, 'aa'), 2, null, 0, TAU * smooth(t, S('c1') + 0.1, 1.1));
      const Ec = TAU * (t - S('c1') - 0.9) / 7.5, P = [o.fx - OC.a * OC.e + OC.a * Math.cos(Ec), OC.cy - ellB(o) * Math.sin(Ec)];
      grp(fade(t, S('c1') + 0.9, 0.4), () => sat(P[0], P[1], 1));
    });
    // c3: the Sun and three planets on near-circles, that become the Earth and one satellite
    grp(planets * (1 - merge), () => {
      const sun = 26 * (1 - 0.4 * merge);
      [70, 125, 190].forEach((r, k) => {
        circle(F1[0], F1[1], r, hx(C.ink2, '77'), 1.4, [4, 6]);
        const th = 1.2 * k + TAU * (t - tp) / (2.2 * Math.pow(r / 70, 1.5));
        dot(F1[0] + r * Math.cos(th), F1[1] - r * Math.sin(th), 6 - k, [C.d, C.a, C.b][k]);
      });
      const g = ctx.createRadialGradient(F1[0], F1[1], 0, F1[0], F1[1], sun * 2.2); g.addColorStop(0, rgba(C.star, 0.55)); g.addColorStop(1, rgba(C.star, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(F1[0], F1[1], sun * 2.2, 0, TAU); ctx.fill(); dot(F1[0], F1[1], sun, C.star);
      text(T('planets'), F1[0] - 40, OC.cy - 222, C.star, F.UI(22, 700));
    });
    grp(1 - planets * (1 - merge), () => earth(F1[0], F1[1], 24));
    grp(fade(t, tm + 0.5, 0.4), () => text(T('satellite'), F1[0] - 40, OC.cy - 222, C.star, F.UI(22, 700)));
    // the three questions
    const q = [['where is it fast?', 230], ['where is it slow?', 300], ['how long does a lap take?', 370]];
    grp(fadeOut(t, S('c2') - 0.1, 0.4), () => q.forEach(([s, y], k) => grp(fade(t, cue('c1', k) - 0.15, 0.35), () => chip(T(s), lc, y, C.star))));
    // c2: Kepler, and more than 400 years
    grp(fade(t, cue('c2', 0) - 0.15, 0.4), () => {
      card(lc - 165, 150, 330, 128, null, 'e0');
      text(T('Johannes Kepler'), lc, 192, C.text, F.UI(32, 700));
      grp(fade(t, cue('c2', 1) - 0.15, 0.4), () => text('1609 · 1619', lc, 240, C.star, F.SN(28)));
    });
    grp(fade(t, cue('c2', 1) - 0.1, 0.3) * fadeOut(t, cue('c3', 1) - 0.2, 0.5), () => {
      const sg = SG(), xr = lc - sg * 150, xl = lc + sg * 170, y = 360, p = smooth(t, cue('c2', 1) - 0.1, 1.0), xe = xr + (xl - xr) * p;
      line(xr, y, xe, y, C.ink2, 2);
      [xr, xr + sg * 10 * (320 / 417)].forEach((x) => line(x, y - 8, x, y + 8, C.star, 2));
      text('1609', xr, y + 26, C.star, F.SN(18));
      grp(fade(t, cue('c2', 1) + 0.8, 0.3), () => { line(xl, y - 10, xl, y + 10, C.text, 2.5); text(T('today'), xl, y + 26, C.text, F.UI(18, 700)); });
      grp(fade(t, cue('c2', 1) + 1.0, 0.4), () => text(T('more than 400 years'), lc, y - 26, C.text, F.UI(22, 700)));
    });
    grp(fade(t, tm - 0.1, 0.4), () => chip(T('the same laws'), lc, 380, C.star));
  });
}
const OR = { cx: 880, y1: 170, y2: 462, a: 140, e: 0.7 };
function sceneC2(t) {          // c4-c5: the riddle
  const a0 = fade(t, S('c4') + 0.1, 0.5) * fadeOut(t, S('T3'), 0.5), lc = LC();
  if (a0 <= 0) return;
  grp(a0, () => {
    grp(fade(t, S('c4') + 0.2, 0.4), () => { text(T('riddle'), lc, 200, C.star, F.DISP(84)); text('?', lc, 300, hx(C.star, '88'), F.DISP(96)); });
    const ocx = OR.cx + dxR(), xl = ocx - OR.a, xr = ocx + OR.a, oe = orb2(ocx + OR.a * OR.e, OR.y2, OR.a, OR.e, 0, 1);
    grp(fade(t, cue('c4', 0) - 2.6, 0.4), () => { earth(ocx, OR.y1, 18); earth(oe.fx, oe.fy, 18); });
    const p1 = smooth(t, cue('c4', 0) - 0.15, 0.9), p2 = smooth(t, cue('c4', 1) - 0.15, 0.9);
    if (p1 > 0) { ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(ocx, OR.y1, OR.a, 0, -TAU * p1, true); ctx.stroke(); ctx.restore(); }
    if (p2 > 0) ellStroke(oe, C.you, 2.5, null, 0, TAU * p2);
    grp(fade(t, cue('c4', 0) - 2.0, 0.4), () => {
      line(xl, OR.y1 - OR.a - 6, xl, OR.y2 + 112, hx(C.ink2, '88'), 1.3, [4, 6]); line(xr, OR.y1 - OR.a - 6, xr, OR.y2 + 112, hx(C.ink2, '88'), 1.3, [4, 6]);
      dim(xl + 3, 334, xr - 3, 334, smooth(t, cue('c4', 0) - 1.9, 0.6), T('same length'), ocx, 334, 'center', F.UI(20, 700), C.text);
    });
    // c5: two satellites wait at the same ray; a stopwatch at zero; who is first?
    grp(fade(t, cue('c5', 0) - 0.15, 0.4), () => {
      line(ocx + 18, OR.y1, xr + 34, OR.y1, hx(C.text, '66'), 1.4, [3, 4]); line(oe.fx + 18, oe.fy, xr + 34, oe.fy, hx(C.text, '66'), 1.4, [3, 4]);
      [[xr, OR.y1], [xr, OR.y2]].forEach(([x, y]) => { const pp = pop(t, cue('c5', 0) - 0.15, 0.4); popAt(pp, x, y, () => sat(x, y, 1)); });
      stopwatch(lc - SG() * 40, 420, 46, 0, C.star, false); text('0:00', lc - SG() * 40, 492, C.text, F.SN(22));
    });
    grp(fade(t, cue('c5', 1) - 0.15, 0.4), () => chip(T('who is first?'), lc + SG() * 120, 420, C.star));
  });
}

/* ------------------------------------------------------------------ D · off the page, into space */
const OD = { a: 2.3, e: 0.45, sc: 74 };
function dState(t) {           // the 3D state of the orbit in section D
  const lift = smooth(t, cue('d1', 0) - 0.1, 1.6), ring = smooth(t, cue('d1', 1) - 0.1, 1.0);
  let inc = 44 * lift, Om = 0, w = 0;
  inc += 16 * bump(t, cue('d2', 0) - 0.1, 1.5);
  Om += 45 * bump(t, cue('d2', 1) - 0.1, 1.8);
  w += 80 * smooth(t, cue('d4', 0) - 0.1, 1.5);
  const v = view3(PX() + 70, PY - 10, OD.sc, mixN(0, -18, lift), mixN(90, 22, lift));
  return { v: v, lift: lift, ring: ring, inc: inc * D2R, Om: Om * D2R, w: w * D2R };
}
function sceneD(t) {
  const a0 = fade(t, S('T3') + 0.1, 0.5) * fadeOut(t, S('T4'), 0.5) * (1 - 0.88 * smooth(t, S('d5') - 0.3, 0.5));
  if (a0 <= 0) return;
  const s = dState(t), v = s.v, a = OD.a, e = OD.e, spin = smooth(t, cue('d1', 2) - 0.1, 0.8), lc = LC();
  const rot = spin > 0 ? 0.9 * Math.max(0, t - cue('d1', 2) + 0.1) : 0;
  grp(a0, () => {
    // the table and the sheet
    const tab = 1 - s.ring, ax = planeAxes(s.inc, s.Om, s.w), c3 = ellCentre3(a, e, s.inc, s.Om, s.w), b = a * Math.sqrt(1 - e * e);
    if (tab > 0) grp(tab, () => {
      const sp = sheetPts(c3, ax.U, ax.V, a + 0.45, b + 0.45);
      grp(0.35 * (1 - s.lift), () => quad3(v, sp.map((p) => [p[0] + 0.12, p[1] - 0.12, p[2]]), 'rgba(0,0,0,.6)', null, 0));
      quad3(v, sp, mix(C.panel, C.panel3, 0.5), C.hair2, 1);
    });
    // d3: the stars and the direction to them
    const st = fade(t, cue('d3', 0) - 0.2, 0.5), qd = window01(t, cue('d3', 0) - 0.15, E('d3') + 0.2, 0.4, 0.4);
    if (st > 0) stars3(v, 4.0, st * fadeOut(t, S('d5') - 0.3, 0.5), true);
    const pts = orbPts(a, e, s.inc, s.Om, s.w, 180), oc = mix(C.ink2, C.you, s.ring);
    const ea = fade(t, cue('d1', 1) - 0.1, 0.8);
    line3(v, pts, true, hx(oc, '88'), 1.8);
    if (ea > 0) grp(ea, () => { disc3(v, 0, 0, 1, 3.4, true, rgba(C.a, 0.08)); });
    grp(qd, () => vernal3(v, 1.15, 3.7, true, C.b));
    if (ea > 0) grp(ea, () => earth3(v, 1, rot, false));
    if (ea > 0) grp(ea, () => { disc3(v, 0, 0, 1, 3.4, false, rgba(C.a, 0.08)); line3(v, ringPts(3.4, 0, 0, 90), false, hx(C.a, '55'), 1.2); });
    line3(v, pts, false, oc, 2.6);
    grp(qd, () => { vernal3(v, 1.15, 3.7, false, C.b); const q = proj3([3.7, 0, 0], v); chip('?', q.x - 6, q.y - 36, C.b); });
    // d3 (2): a marker on the ground, turning with the Earth
    grp(window01(t, cue('d3', 1) - 0.15, E('d3') + 0.2, 0.4, 0.4), () => {
      const lon = rot + 0.9, G = [Math.cos(lon), Math.sin(lon), 0], qg = proj3(G, v), q0 = proj3([0, 0, 0], v);
      if (qg.d <= 0) { arrow(q0.x, q0.y, qg.x, qg.y, C.d, 3.5); dot(qg.x, qg.y, 6, C.d); chip('?', qg.x + (qg.x > q0.x ? 34 : -34), qg.y + 30, C.d); }
      else dot(q0.x, q0.y, 4, C.d);
    });
    // d4: the satellite on the ellipse (true timing)
    const ts = cue('d4', 1) - 0.15;
    if (t >= ts) { const M = TAU * (t - ts) / 5.5, nu = nuOfE(kepE(M, e), e), P = pos3(rOf(a, e, nu), s.inc, s.Om, s.w + nu), q = proj3(P, v), pp = pop(t, ts, 0.4); popAt(pp, q.x, q.y, () => sat(q.x, q.y, 1)); }
    // the left column: the questions of D
    grp(window01(t, S('d2') + 0.2, S('d3') + 0.1, 0.4, 0.4), () => { text(T('how is the plane tilted?'), lc, 250, C.c, F.UI(28, 700)); grp(fade(t, cue('d2', 1) - 0.15, 0.4), () => text(T('and which way does it face?'), lc, 300, C.b, F.UI(28, 700))); });
    grp(window01(t, S('d3') + 0.2, S('d4') + 0.1, 0.4, 0.4), () => { text(T('measured against what?'), lc, 250, C.text, F.UI(28, 700));
      grp(fade(t, cue('d3', 0) - 0.15, 0.4), () => text(T('the stars?'), lc - SG() * 70, 306, C.b, F.UI(26, 700))); grp(fade(t, cue('d3', 1) - 0.15, 0.4), () => text(T('the ground?'), lc + SG() * 80, 306, C.d, F.UI(26, 700))); });
    grp(window01(t, S('d4') + 0.2, S('d5') - 0.1, 0.4, 0.4), () => { grp(fade(t, cue('d4', 0) - 0.15, 0.4), () => text(T('where does the ellipse point?'), lc, 250, C.d, F.UI(28, 700))); grp(fade(t, cue('d4', 1) - 0.15, 0.4), () => text(T('and where is the satellite?'), lc, 300, C.star, F.UI(28, 700))); });
    grp(window01(t, cue('d1', 0) - 0.1, S('d2') + 0.1, 0.4, 0.4), () => { text(T('off the page'), lc, 250, C.text, F.UI(28, 700)); grp(fade(t, cue('d1', 1) - 0.15, 0.4), () => text(T('into space'), lc, 300, C.text, F.UI(28, 700))); grp(fade(t, cue('d1', 2) - 0.15, 0.4), () => text(T('around a turning ball'), lc, 350, C.a, F.UI(24, 700))); });
  });
}

/* ------------------------------------------------------------------ E · the file, the promise, the invitation */
function sceneE(t) {
  const lc = LC();
  // e1-e2: the file, read field by field, then smaller at the top
  const fa = fade(t, cue('e1', 0) - 0.2, 0.4) * fadeOut(t, S('e2b') - 0.1, 0.5);
  if (fa > 0) grp(fa, () => {
    const sm = smooth(t, S('e2') - 0.1, 0.7), L = tleLayout(640, mixN(318, 128, sm), mixN(1140, 900, sm)), op = smooth(t, cue('e1', 0) - 0.2, 0.5);
    ctx.save(); ctx.translate(640, L.y0); ctx.scale(1, 0.3 + 0.7 * op); ctx.translate(-640, -L.y0);
    const ids = ['inc', 'raan', 'ecc', 'argp', 'M', 'n'], wt = cue('e1', 1) - 0.1, step = 0.42, cols = {};
    ids.forEach((id, k) => { if (t >= wt + k * step) cols[id] = C[tleF(id).col]; });
    tleCard(L, { lineA: [0.35, 1], typed: [(t - cue('e1', 0)) * 110, (t - cue('e1', 0) - 0.2) * 110], cols: cols });
    const k = Math.floor((t - wt) / step);
    if (k >= 0 && k < 6) tleBox(L, ids[k], C[tleF(ids[k]).col], 1, 2.5);
    ctx.restore();
  });
  // e2: tomorrow; the forecast drifts away
  grp(fade(t, S('e2') + 0.2, 0.4) * fadeOut(t, S('e2b') - 0.1, 0.5), () => {
    const tf = cue('e2', 0) - 0.1, tg = cue('e2', 1) - 0.1, nflip = t < tg ? 0 : Math.floor((t - tg) / 0.35) + 1;
    const labs = ['today', 'tomorrow', 'in 2 days', 'in 3 days', 'in 4 days', 'in 5 days', 'in 6 days'];
    const idx = t < tf ? 0 : Math.min(labs.length - 1, 1 + Math.max(0, nflip - 1) + 0), fl = t < tf ? 0 : lin(t, tf, 0.3);
    calLeaf(lc, 390, 190, 150, labs[t < tf + 0.3 ? (fl > 0.5 ? 1 : 0) : idx], 0, C.d);
    if (t >= tf && t < tf + 0.3) calLeaf(lc, 390, 190, 150, 'today', fl, C.d);
    // the stretch of orbit
    const ocx = PX() - 20, ocy = 1150, orr = 780, a0 = -Math.PI / 2 - 0.33, a1 = -Math.PI / 2 + 0.33;
    ctx.save(); ctx.strokeStyle = hx(C.you, 'aa'); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(ocx, ocy, orr, a0, a1); ctx.stroke(); ctx.restore();
    const th = a0 + 0.06 + 0.055 * (t - S('e2')), lag = 0.11 * eio3(lin(t, tg, DD('e2') - (tg - S('e2')) + 0.4));
    const Ps = [ocx + orr * Math.cos(th), ocy + orr * Math.sin(th)], Pr = [ocx + orr * Math.cos(th - lag), ocy + orr * Math.sin(th - lag)];
    sat(Ps[0], Ps[1], 1); predRing(Pr[0], Pr[1], 1);
    grp(fade(t, tf, 0.4), () => { text(T('prediction'), Pr[0], Pr[1] + 34, C.d, F.UI(18, 700)); text(T('the satellite'), Ps[0], Ps[1] - 30, C.star, F.UI(18, 700)); });
  });
  // e2b: another line, an identity card
  grp(fade(t, S('e2b') + 0.1, 0.4) * fadeOut(t, S('e3') - 0.35, 0.4), () => {
    kicker(T('THE FINAL EXERCISE'), 640, 110, C.a);
    const xr = X(380);
    grp(fade(t, cue('e2b', 0) - 0.15, 0.4), () => {
      card(xr - 300, 220, 600, 84, null, 'e6'); text(T('another satellite'), xr, 196, C.muted, F.UI(18, 700));
      digitLine(xr, 262, 10.6, { groups: CAP6, cols: [C.muted, C.muted, C.muted, C.muted, C.muted, C.muted], weight: 500 });
    });
    grp(fade(t, cue('e2b', 1) - 0.15, 0.4), () => {
      const x0 = lc - 210; card(x0, 180, 420, 340, null, 'e6');
      text(T('identity card'), lc, 220, C.text, F.UI(28, 700));
      const sg = SG();
      for (let k = 0; k < 6; k++) { const y = 272 + k * 40, p = lin(t, cue('e2b', 1) + 0.1 * k, 0.3); grp(p, () => { dot(lc - sg * 180, y, 5, slotCol(k)); line(lc - sg * 166, y + 6, lc + sg * 170, y + 6, hx(C.ink2, '77'), 1.4); }); }
      arrowP(xr + sg * 310, 262, lc - sg * 222, 262, smooth(t, cue('e2b', 1) - 0.1, 0.6), C.star, 3);
    });
  });
  // e3, e3b: what you need
  grp(fade(t, S('e3') + 0.1, 0.4) * fadeOut(t, S('e4') - 0.3, 0.4), () => {
    kicker(T('WHAT DO YOU NEED?'), 640, 130, C.a);
    const xs = [X(330), 640, X(950)], ts = [S('e3') + 0.3, cue('e3', 0) - 0.15, cue('e3', 1) - 0.15], y = 300;
    [['chapter 1', 0], ['school math', 1], ['angles in degrees', 2]].forEach(([s, k]) => {
      const p = pop(t, ts[k], 0.4);
      popAt(p, xs[k], y, () => {
        card(xs[k] - 150, y - 90, 300, 180, null, 'e0');
        if (k === 0) { earth(xs[k], y - 24, 18); circle(xs[k], y - 24, 40, hx(C.a, 'cc'), 1.6, [5, 5]); sat(xs[k] + 40 * Math.cos(t * 1.5), y - 24 - 40 * Math.sin(t * 1.5), 1); }
        if (k === 1) text('+  −  ×  ÷', xs[k], y - 24, C.star, FX_R(40));
        if (k === 2) { line(xs[k] - 40, y + 2, xs[k] + 46, y + 2, C.ink2, 2.5); line(xs[k] - 40, y + 2, xs[k] + 30, y - 46, C.ink2, 2.5); ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(xs[k] - 40, y + 2, 34, -0.6, 0, false); ctx.stroke(); ctx.restore(); text('35°', xs[k] + 20, y - 10, C.c, F.SN(18)); }
        text(T(s), xs[k], y + 56, C.text, F.UI(26, 700));
      });
    });
    grp(fade(t, S('e3b') + 0.15, 0.4), () => {
      const s1 = T('a few formulas'), s2 = T('and you can follow without them');
      const tw = Math.max(measure(s1, F.UI(26, 700)), measure(s2, F.UI(20, 600))), cw = HE ? 460 : tw + 190, xf = HE ? X(560) : 640 - cw / 2 + 75, xt = HE ? X(720) : xf + 65;
      card(640 - cw / 2, 430, cw, 110, null, 'e0');
      formula2(['e', '=', ['/', [['#', C.b, ['c']]], [['#', C.a, ['a']]]]], xf, 485, 34, C.text);
      text(s1, xt, 466, C.text, F.UI(26, 700), AL('left'));
      grp(fade(t, S('e3b') + 1.6, 0.4), () => text(s2, xt, 506, C.ink2, F.UI(20, 600), AL('left')));
    });
  });
  // e4: the line again, and six empty frames
  grp(fade(t, S('e4') + 0.15, 0.4) * fadeOut(t, S('e5') - 0.3, 0.4), () => {
    const hl = window01(t, cue('e4', 0) - 0.15, cue('e4', 1) - 0.1, 0.3, 0.5);
    const boxes = digitLine(640, 210, OP.lineCw, { typed: (t - S('e4') - 0.1) * 70, weight: 600, cols: hl > 0 ? [0, 1, 2, 3, 4, 5].map(() => mix(C.text, C.star, hl)) : null }), lc6 = lineCols();
    if (hl > 0) groupBrackets(boxes, [0, 1, 2, 3, 4, 5].map((k) => hl * lin(t, cue('e4', 0) - 0.15 + 0.08 * (5 - k), 0.3)), null, 22);
    boxes.forEach((b, k) => {
      const tk = cue('e4', 1) - 0.15 + k * 0.12, p = smooth(t, tk, 0.4); if (p <= 0) return;
      const fx = b.cx, fy = 370, fw = 132, fh = 100;
      line(fx, 236, fx, 236 + (fy - fh / 2 - 236) * p, hx(lc6[k], 'aa'), 1.5);
      grp(fade(t, tk + 0.2, 0.3), () => { ctx.save(); rrect(fx - fw / 2, fy - fh / 2, fw, fh, 12); ctx.fillStyle = rgba(lc6[k], 0.06); ctx.fill(); ctx.strokeStyle = lc6[k]; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); });
    });
  });
  // e5: topic 1 and its question
  grp(fade(t, S('e5') + 0.15, 0.6), () => {
    kicker(T('TOPIC 1'), 640, 104, C.a);
    text(T('The ellipse: the shape of the orbit'), 640, 166, C.text, F.DISP(76));
    grp(fade(t, S('e5') + 0.7, 0.5), () => text(T("What happens when the speed isn't exactly the circular speed?"), 640, 236, C.ink2, F.UI(28, 600)));
    const cx = 640, cy = 432;
    circle(cx, cy, 120, hx(C.a, 'cc'), 2, [7, 7]); earth(cx, cy, 62);
    const L = 64 + 14 * (0.5 + 0.5 * Math.sin(TAU * (t - S('e5')) / 1.3));
    arrow(cx + 120, cy - 6, cx + 120, cy - 6 - L, C.b, 4); sat(cx + 120, cy, 1);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    warmFonts(); wallInit();
    TAGS.push([S('b1') + 0.2, S('T2'), ['not to scale']]);
    TAGS.push([S('c1') + 0.3, S('c3') - 0.2, ['not to scale']]);
    TAGS.push([cue('d1', 1), S('d5'), ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('T1') + 0.3) grp(fadeOut(t, S('T1') - 0.1, 0.5), () => { wallScene(t); a2Orbit(t); wallSide(t); sceneA(t); titleA5(t); });
    if (t >= S('T1') - 0.2 && t < S('T2') + 0.6) sceneB(t);
    if (t >= S('b7') && t < cue('e1', 0) + 0.4) strip(t);
    if (t >= S('T2') && t < S('T3') + 0.6) { sceneC1(t); sceneC2(t); }
    if (t >= S('T3') && t < S('T4') + 0.6) sceneD(t);
    if (t >= S('T4')) sceneE(t);
  }
});
window.VIDEO = VIDEO;
