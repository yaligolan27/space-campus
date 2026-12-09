/* Apollo chapter 4 summary video, "Every orbit is a deal" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch04_summary_script.py. Timelines: courses/apollo/chapters/04-orbit-types/videos/summary/timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js, sims/00-land.js and ch04_kit.js. Every frame is a pure function of t.
   The frame: a ladder of six needs at the reading-order end (each rung: the orbit's glyph, the need, the price) and a stage
   (750 px) where each orbit is drawn before its glyph files into its rung.
   Scenes: S title · A start from the mission; need 1, see more: the altitude ruler to scale, 3 % from 420 km, 42 % from the
   geostationary altitude; the price, distance (detail, signal, delay) · B need 2, stand still (the view from above the pole, 23:56,
   circular, zero inclination, the section with the station at 70° N); need 3, serve the north (the Molniya ellipse, 63.4°, three
   satellites, a dish) · C need 4, everything in the same light (the polar ring, the stripes, 98°, the plane turning with the Sun,
   10:30); need 5, back to the same point (the zoom window, the lock, 143 laps = 10 days, frozen); the price, a visit once every
   few days · D need 6, cover without a break (the shells on the ruler: 3, 24, thousands); the ladder in the middle: every orbit is
   a deal · E one line read word by word (786 km, sun-synchronous, 10:30, repeat cycle 10 days), your turn · F what we assumed,
   what moves an orbit, the next chapter.
   No satellite or system is named on screen except where the narration names it (Molniya).
   Every top-level name of this file starts with sm / SM (the scene files share one global scope with core, ch01_kit and ch04_kit). */
'use strict';

Object.assign(DICT, {
  'CHAPTER 4 · SUMMARY': 'פרק 4 · סיכום', 'Every orbit is a deal': 'כל מסלול הוא עסקה',
  'So how do you choose an orbit for a mission?': 'אז איך בוחרים מסלול למשימה?',
  'Mission': 'משימה', 'Orbit': 'מסלול',
  'What to see?': 'מה לראות?', 'In how much detail?': 'באיזה פירוט?', 'How often?': 'כל כמה זמן?', 'From where?': 'מאיפה?',
  'the need': 'הצורך', 'the orbit': 'המסלול', 'the price': 'המחיר', 'what we gained': 'מה קיבלנו', 'what we paid': 'במה שילמנו',
  'see more': 'לראות יותר', 'stand still': 'לעמוד במקום', 'serve the north': 'לשרת את הצפון', 'everything, in the same light': 'הכול, באותו אור',
  'return to the same point': 'לחזור לאותה נקודה', 'cover without a break': 'לכסות בלי הפסקה',
  'distance': 'מרחק', 'only above the equator': 'רק מעל קו המשווה', 'three satellites, tracking antennas': 'שלושה לוויינים, אנטנות עוקבות',
  'a visit once every few days': 'ביקור פעם בכמה ימים', 'dozens to thousands of satellites': 'עשרות עד אלפי לוויינים',
  'of the Earth in view': 'רואים מכדור הארץ', 'low satellite': 'לוויין נמוך', 'high satellite': 'לוויין גבוה',
  'detail': 'פירוט', 'signal': 'אות', 'delay': 'השהיה',
  'one lap': 'הקפה אחת', 'sidereal day': 'יממה כוכבית', 'circular orbit': 'מסלול מעגלי', 'zero inclination': 'נטייה אפס',
  'equator': 'קו המשווה', 'north': 'צפון', 'inclination': 'נטייה', 'Molniya': 'מולניה', 'hours over the north': 'שעות מעל הצפון',
  'one every 8 h': 'אחד כל 8 שעות', 'polar orbit': 'מסלול קוטבי', 'sun-synchronous': 'הליוסינכרוני', 'Sun': 'שמש',
  'laps': 'הקפות', 'days': 'ימים', 'frozen': 'קפוא', 'altitude': 'גובה', 'day 0': 'יום 0',
  'thousands': 'אלפים', 'good': 'טוב', 'bad': 'רע', 'Every orbit is a deal.': 'כל מסלול הוא עסקה.',
  'repeat cycle 10 days': 'מחזור חזרה 10 ימים', 'constant light': 'אור קבוע', 'the same angle': 'אותה זווית',
  'YOUR TURN': 'תורכם', 'Mission:': 'משימה:', 'Orbit:': 'מסלול:', 'I gave up:': 'ויתרתי על:',
  'WHAT WE ASSUMED': 'מה הנחנו', 'the planned orbit': 'המסלול המתוכנן', 'atmosphere': 'אטמוספרה', 'Moon': 'ירח',
  'flattening': 'פחיסות', 'exaggerated': 'מוגזם', 'NEXT CHAPTER · CHAPTER 5': 'הפרק הבא · פרק 5',
  'Orbital perturbations and maneuvers': 'הפרעות מסלול ותמרונים'
});

/* ------------------------------------------------------------------ layout (set in init: X(), RX() and HE are not ready at load time) */
let SM_ST, SM_LS, SM_LB, SMNOW = 0;
const SM_RK = 0.0142;                      // the ruler of A and D: px per km (the Earth's radius is 90 px, GEO 598 px from its centre)
const SM_PK = 34 / 6378.137;               // the view from above the pole (b1): the Earth's radius is 34 px, the GEO ring 225 px
function smSetup() {
  SM_ST = { x: RX(40, 750), w: 750 };                       // the stage, at the reading-order start
  SM_LS = { x: 830, y: 110, w: 410, h: 450 };               // the ladder at the side (before mirroring)
  SM_LB = { x: 200, y: 150, w: 880, h: 435 };               // the ladder in the middle (d3, d4)
}
const smSX = (lx) => (HE ? SM_ST.x + SM_ST.w - lx : SM_ST.x + lx);          // stage x in reading order (mirrored inside the stage)
const smRX = (lx, w) => (HE ? SM_ST.x + SM_ST.w - lx - w : SM_ST.x + lx);   // the left edge of a box that starts at lx in reading order
const smDX = (lx) => SM_ST.x + lx;                                            // stage x of a diagram (never mirrored)
const smEase = (t, t0, d) => eio3(lin(t, t0, d));
function smClip(fn) { ctx.save(); ctx.beginPath(); ctx.rect(SM_ST.x, 0, SM_ST.w, 604); ctx.clip(); fn(); ctx.restore(); }
function smFit(s, x, y, col, size, weight, maxW, align) {   // one line, the font shrunk until it fits maxW
  let f = F.UI(Math.round(size), weight);
  while (size > 11 && measure(s, f) > maxW) { size -= 1; f = F.UI(Math.round(size), weight); }
  text(s, x, y, col, f, align);
}
function smRuns(parts, x, y, font, anchor) {   // runs in reading order (numbers never reorder inside Hebrew); returns the extent of each run
  const sg = HE ? -1 : 1, gap = measure(' ', font) * 1.1, ws = parts.map((p) => measure(p[0], p[2] || font)), w = ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  let cur = anchor === 'center' ? x - sg * w / 2 : x; const ext = [];
  parts.forEach((p, i) => { const x0 = cur, x1 = cur + sg * ws[i]; text(p[0], x0, y, p[1] || C.text, p[2] || font, HE ? 'right' : 'left'); ext.push([Math.min(x0, x1), Math.max(x0, x1)]); cur = x1 + sg * gap; });
  return ext;
}
const SM_QS = [   // the four questions of the chapter (the opening's chips)
  ['What to see?', (x, y) => { earth(x, y, 9); ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 9, -1.1, -0.2); ctx.stroke(); ctx.restore(); }],
  ['In how much detail?', (x, y) => pixelGlyph(x + 4, y + 4, 0.72)],
  ['How often?', (x, y) => { circle(x, y, 10, C.text, 2); line(x, y, x, y - 6, C.text, 2); line(x, y, x + 5, y + 3, C.text, 2); }],
  ['From where?', (x, y) => { earth(x, y, 9); dot(x + 3, y - 4, 3, C.star); }]
];

/* ------------------------------------------------------------------ the ladder of six needs */
const SM_RUNGS = [
  { need: 'see more', glyph: 'ruler', price: 'distance', row: 'a4' },
  { need: 'stand still', glyph: 'geo', price: 'only above the equator', row: 'b2' },
  { need: 'serve the north', glyph: 'heo', price: 'three satellites, tracking antennas', row: 'b4' },
  { need: 'everything, in the same light', glyph: 'sso', price: 'a visit once every few days', row: 'c2' },
  { need: 'return to the same point', glyph: 'repeat', price: 'a visit once every few days', row: 'c3' },
  { need: 'cover without a break', glyph: 'const', price: 'dozens to thousands of satellites', row: 'd1' }
];
const smNeedT = (i) => [cue('a3', 0), cue('b1', 0), cue('b3', 0), cue('c1', 0), cue('c3', 0), cue('d1', 0)][i];
const smFileT = (i) => E(SM_RUNGS[i].row) - 0.3;                                   // the glyph flies into its rung (0.9 s)
const smPriceT = (i) => (i === 3 || i === 4 ? cue('c4', 0) + 0.2 : i === 5 ? cue('d2', 1) + 0.1 : smFileT(i) + 0.5);
function smLadderGeo(t) {   // the ladder's box and the blend of its layout (0: at the side, need over price; 1: in the middle, side by side)
  const u = smEase(t, S('d3') + 0.1, 1.2) * (1 - smEase(t, S('T4'), 0.9));
  const B = { x: mixN(SM_LS.x, SM_LB.x, u), y: mixN(SM_LS.y, SM_LB.y, u), w: mixN(SM_LS.w, SM_LB.w, u), h: mixN(SM_LS.h, SM_LB.h, u) };
  const w = B.w;
  return { B: B, u: u, rh: B.h / 6, gx: mixN(42, 64, u), gs: mixN(0.42, 0.6, u), nx: mixN(80, 128, u), ny: mixN(-13, 0, u), px: mixN(80, 0.56 * w, u), py: mixN(13, 0, u),
    nf: mixN(17, 23, u), pf: mixN(15, 20, u), nw: mixN(w - 92, 0.56 * w - 146, u), pw: mixN(w - 92, 0.44 * w - 16, u) };
}
const smRungY = (L, i) => L.B.y + L.B.h - L.rh * (i + 0.5);
function smLadder(t) {
  const a = fade(t, cue('a2', 0) - 0.1, 0.5) * fadeOut(t, S('T5'), 0.5);
  if (a <= 0) return;
  const L = smLadderGeo(t), B = L.B, u = L.u;
  grp(a, () => {
    const rp = smEase(t, cue('a2', 0) - 0.1, 0.8);
    [B.x, B.x + B.w].forEach((x) => partLine(X(x), B.y + B.h, X(x), B.y + B.h - B.h * rp, C.ink2, 2.4));
    // d3: the two columns glow (needs C.c, prices C.d)
    const ng = window01(t, cue('d3', 1), S('T4') + 0.2, 0.4, 0.5) * u, pg = window01(t, cue('d3', 2), S('T4') + 0.2, 0.4, 0.5) * u;
    if (ng > 0) grp(ng, () => { ctx.save(); ctx.fillStyle = rgba(C.c, 0.16); rrect(RX(B.x + L.nx - 12, L.nw + 22), B.y + 4, L.nw + 22, B.h - 8, 12); ctx.fill(); ctx.strokeStyle = hx(C.c, '88'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); });
    if (pg > 0) grp(pg, () => { ctx.save(); ctx.fillStyle = rgba(C.d, 0.16); rrect(RX(B.x + L.px - 12, L.pw + 22), B.y + 4, L.pw + 22, B.h - 8, 12); ctx.fill(); ctx.strokeStyle = hx(C.d, '88'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); });
    const pulseN = window01(t, cue('a2', 1), cue('a2', 1) + 1.5, 0.2, 0.7), pulseP = window01(t, cue('a2', 2), cue('a2', 2) + 1.5, 0.2, 0.7);
    SM_RUNGS.forEach((r, i) => {
      const y = smRungY(L, i), ra = fade(t, cue('a2', 0) + 0.08 * i, 0.3);
      if (ra <= 0) return;
      grp(ra, () => {
        line(X(B.x), y + L.rh / 2, X(B.x + B.w), y + L.rh / 2, rgba('#ffffff', 0.16), 1.5);
        if (i === 5) line(X(B.x), y - L.rh / 2, X(B.x + B.w), y - L.rh / 2, rgba('#ffffff', 0.16), 1.5);
        const nl = fade(t, smNeedT(i), 0.4), now = window01(t, smNeedT(i), smFileT(i) + 1.2, 0.3, 0.6) * (1 - u);
        if (now > 0) grp(now, () => { ctx.save(); ctx.fillStyle = rgba(C.star, 0.1); ctx.fillRect(RX(B.x + 2, B.w - 4), y - L.rh / 2 + 2, B.w - 4, L.rh - 4); ctx.restore(); });
        text(String(i + 1), X(B.x - 24), y, nl > 0.5 ? C.star : C.muted, F.NUM(Math.round(mixN(24, 28, u))));
        // the three slots (dashed while empty)
        const gIn = t >= smFileT(i) + 0.9 ? 1 : 0, pa = fade(t, smPriceT(i), 0.5), sR = 26 * L.gs / 0.42;
        if (gIn < 1) circle(X(B.x + L.gx), y, sR, hx(C.muted, '66'), 1.2, [4, 4]);
        const slot = (yy, hh, col, fill) => { ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = col; ctx.lineWidth = 1.2; rrect(RX(B.x + L.nx - 6, L.nw + 6), yy - hh / 2, L.nw + 6, hh, 6); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); ctx.restore(); };
        if (nl < 1 && u < 0.5) grp((1 - nl) * (1 - 2 * u), () => slot(y + L.ny, 22, pulseN > 0 ? C.c : hx(C.muted, '66'), pulseN > 0 ? rgba(C.c, 0.35 * pulseN) : null));
        if (pa < 1 && u < 0.5) grp((1 - pa) * (1 - 2 * u), () => slot(y + L.py, 20, pulseP > 0 ? C.d : hx(C.muted, '66'), pulseP > 0 ? rgba(C.d, 0.35 * pulseP) : null));
        if (pulseN > 0 && nl < 1) grp(pulseN, () => circle(X(B.x + L.gx), y, sR + 3, hx(C.c, '55'), 1));
        if (nl > 0) grp(nl, () => smFit(T(r.need), X(B.x + L.nx), y + L.ny, C.text, L.nf, 700, L.nw, AL('left')));
        if (gIn) orbitGlyph(r.glyph, X(B.x + L.gx), y, L.gs, t);
        const dip = clamp(Math.abs(2 * u - 1) * 1.5 - 0.5);
        if (pa > 0 && dip > 0) grp(pa * dip, () => smFit(T(r.price), X(B.x + L.px), y + L.py, C.d, L.pf, 600, L.pw, AL('left')));
      });
    });
    // rungs 4 and 5 share one price: a bracket at the reading-order end
    const br = fade(t, smPriceT(3) + 0.2, 0.4);
    if (br > 0) grp(br, () => { const y4 = smRungY(L, 3) + L.py, y5 = smRungY(L, 4) + L.py, x = X(B.x + B.w + 12), d = HE ? 6 : -6; line(x, y5, x, y4, C.d, 2); line(x, y5, x + d, y5, C.d, 2); line(x, y4, x + d, y4, C.d, 2); });
  });
  smFly(t, L);
}
function smFly(t, L) {   // each glyph flies from the stage into its rung
  SM_RUNGS.forEach((r, i) => {
    const p = smEase(t, smFileT(i), 0.9);
    if (p <= 0 || p >= 1) return;
    const y = smRungY(L, i), x0 = smDX(375), y0 = 300, x1 = X(L.B.x + L.gx);
    grp(Math.min(1, p * 5), () => orbitGlyph(r.glyph, mixN(x0, x1, p), mixN(y0, y, p) - 70 * Math.sin(Math.PI * p), mixN(1.15, L.gs, p), t));
  });
}

/* ------------------------------------------------------------------ S · the chapter title card; the six glyphs of the chapter */
function smTitle(t) {
  const a = fade(t, 0.15, 0.6) * fadeOut(t, S('a1') - 0.1, 0.5);
  if (a <= 0) return;
  grp(a, () => {
    kicker(T('CHAPTER 4 · SUMMARY'), 640, 214, C.a);
    text(T('Every orbit is a deal'), 640, 300, C.text, F.DISP(96));
    const p = smEase(t, S('s1') + 0.2, 1.3), x0 = X(452), x1 = X(828);
    if (p > 0) arrow(x0, 370, x0 + (x1 - x0) * p, 370, C.star, 3);
    text(T('So how do you choose an orbit for a mission?'), 640, 430, C.ink2, F.UI(30, 600));
    const kinds = ['ruler', 'geo', 'heo', 'sso', 'repeat', 'const'], sp = Math.max(0.35, (DD('s1') - 2.2) / 6);
    kinds.forEach((k, i) => { const q = pop(t, S('s1') + 1.2 + sp * i, 0.45); popAt(q, X(315 + 130 * i), 532, () => orbitGlyph(k, X(315 + 130 * i), 532, 0.62, t)); });
  });
}

/* ------------------------------------------------------------------ A · start from the mission, not the orbit */
function smMission(t) {
  const a = fade(t, S('a1') + 0.1, 0.5) * fadeOut(t, cue('a2', 0) - 0.2, 0.5);
  if (a <= 0) return;
  grp(a, () => {
    const y = 262, lit = fade(t, cue('a1', 0), 0.4), ar = smEase(t, cue('a1', 1) - 0.2, 0.8);
    const pm = 1 + 0.08 * Math.sin(Math.PI * lin(t, cue('a1', 0), 0.5));
    ctx.save(); ctx.translate(X(300), y); ctx.scale(pm, pm); ctx.translate(-X(300), -y);
    text(T('Mission'), X(300), y, mix(C.ink2, C.star, lit), F.DISP(84)); ctx.restore();
    text(T('Orbit'), X(985), y, mix(C.muted, C.ink2, ar), F.DISP(84));
    if (ar > 0) arrow(X(470), y, X(470) + (X(840) - X(470)) * ar, y, C.star, 3.5);
    SM_QS.forEach(([s, icon], i) => {
      const q = pop(t, cue('a1', 0) + 0.25 + 0.15 * i, 0.4), cx = X(i % 2 ? 418 : 182), cy = 352 + 54 * Math.floor(i / 2);
      popAt(q, cx, cy, () => iconChip(s, cx, cy, C.text, icon, { font: F.UI(17, 700), h: 40 }));
    });
    for (let i = 0; i < 6; i++) {
      const q = pop(t, cue('a1', 2) + 0.1 * i, 0.4), x = X(505 + 62 * i);
      popAt(q, x, y, () => { dot(x, y, 15, C.sky); circle(x, y, 15, C.star, 2); text(String(i + 1), x, y + 1, C.star, F.NUM(22)); });
    }
  });
}
// a2: one rung, opened up on the stage: the orbit, the need (what we gained) and the price (what we paid)
function smRungDemo(t) {
  const a = fade(t, cue('a2', 0) + 0.15, 0.5) * fadeOut(t, S('a3') + 0.1, 0.4);
  if (a <= 0) return;
  const g = fade(t, cue('a2', 1), 0.3), gp = window01(t, cue('a2', 1), cue('a2', 1) + 1.4, 0.2, 0.7);
  const p = fade(t, cue('a2', 2), 0.3), pp = window01(t, cue('a2', 2), cue('a2', 2) + 1.4, 0.2, 0.7);
  grp(a, () => {
    const L = smLadderGeo(t), ry = smRungY(L, 0), bx = smRX(50, 650), by = 236, bh = 148;
    // the lens lines from the opened rung to the bottom rung of the ladder
    const ex = HE ? bx : bx + 650, lx = X(L.B.x);
    line(ex, by, lx, ry - L.rh / 2, hx(C.ink2, '55'), 1.2, [4, 4]); line(ex, by + bh, lx, ry + L.rh / 2, hx(C.ink2, '55'), 1.2, [4, 4]);
    card(bx, by, 650, bh, C.line, 'ee');
    const gx = smSX(130), cy = by + bh / 2;
    circle(gx, cy, 50, hx(C.muted, 'aa'), 1.6, [5, 5]);
    orbitGlyph(['ruler', 'geo', 'heo', 'sso', 'repeat', 'const'][Math.floor(Math.max(0, t - cue('a2', 0)) / 0.9) % 6], gx, cy, 0.62, t);
    text(T('the orbit'), gx, by + bh + 24, C.ink2, F.UI(19, 700));
    const sx0 = 222, sw = 410;
    const slot = (yy, col, fill, label, sub) => {
      ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = col; ctx.lineWidth = 1.6; rrect(smRX(sx0, sw), yy - 22, sw, 44, 10); if (fill) { ctx.fillStyle = fill; ctx.fill(); } ctx.stroke(); ctx.restore();
      text(T(label), smSX(sx0 + 18), yy + 1, col === C.c || col === C.d ? col : C.text, F.UI(24, 700), AL('left'));
      text(T(sub), smSX(sx0 + sw - 16), yy + 1, C.muted, F.UI(18, 600), AL('right'));
    };
    slot(cy - 30, g > 0 ? C.c : hx(C.muted, 'aa'), g > 0 ? rgba(C.c, 0.1 + 0.3 * gp) : null, 'the need', 'what we gained');
    slot(cy + 30, p > 0 ? C.d : hx(C.muted, 'aa'), p > 0 ? rgba(C.d, 0.1 + 0.3 * pp) : null, 'the price', 'what we paid');
    if (g > 0) grp(g, () => { const x = smSX(sx0 - 22); dot(x, cy - 30, 11, C.c); line(x - 5, cy - 30, x + 5, cy - 30, C.sky, 2.4); line(x, cy - 35, x, cy - 25, C.sky, 2.4); });
    if (p > 0) grp(p, () => coinStack(smSX(sx0 - 22), cy + 40, 0.55, 3));
  });
}

/* ------------------------------------------------------------------ A · need 1: the altitude ruler (also D) */
const smRC = () => [smDX(110), 330];
function smRuler(t, o) {
  const c = smRC();
  return altRuler({ cx: c[0], cy: c[1], k: SM_RK, maxKm: 38000, grow: o.grow, labelEvery: 10000, tickEvery: 5000, geo: o.geo || 0, geoW: 2, leo: o.leo || 0, clip: [SM_ST.x, 0, SM_ST.w, 604] });
}
function smAltA(t) {   // the marker's altitude in a3-a4
  let h = 420;
  h = mixN(h, 35786, smEase(t, cue('a3', 2) + 0.6, Math.max(1.4, cue('a3', 3) - cue('a3', 2) - 0.75)));
  const d0 = cue('a4', 0) + 0.7, d1 = Math.max(d0 + 0.7, cue('a4', 1) - 0.3);
  return mixN(h, 420, smEase(t, d0, d1 - d0));
}
function smSceneA(t) {
  const a = fade(t, S('a3') + 0.15, 0.5) * fadeOut(t, S('T1'), 0.45);
  if (a <= 0) return;
  const c = smRC(), R = RE * SM_RK, h = smAltA(t), dist = (RE + h) * SM_RK, mk = fade(t, cue('a3', 1), 0.4);
  grp(a, () => {
    smClip(() => {
      const ru = smRuler(t, { grow: smEase(t, S('a3') + 0.2, 1.0), geo: 0.55 });
      if (mk > 0) grp(mk, () => footprintSide(c[0], c[1], R, dist, 0, { earth: false, sat: 1, lines: 0.9, cap: 0.6 + 0.4 * fade(t, cue('a3', 2), 0.4) }));
      // «up»: an arrow along the ruler
      const up = window01(t, cue('a3', 1) + 0.2, cue('a3', 2) + 1.0, 0.3, 0.4);
      if (up > 0) grp(up, () => arrowP(c[0] + dist + 22, c[1] - 18, c[0] + dist + 110, c[1] - 18, smEase(t, cue('a3', 1) + 0.2, 0.6), C.star, 3));
      if (mk > 0) grp(mk, () => { const far = dist > 420; tagPad(unitStr(K4.fmt(Math.round(h / 10) * 10), 'km'), c[0] + dist + (far ? -14 : 10), c[1] - 44, C.star, F.SN(17), far ? 'right' : 'left'); });
      // «three» / «forty-two»: the share of the Earth in view
      const fl = lin(t, cue('a3', 3), 0.8);
      if (fl > 0 && fl < 1) grp(1 - fl, () => circle(c[0], c[1], R + 6 + 20 * fl, C.c, 3));
      // a4 «distance»: from the ground to the satellite
      const dm = window01(t, cue('a4', 0), cue('a4', 0) + 1.3, 0.3, 0.4);
      if (dm > 0) grp(dm, () => dim(c[0] + R + 2, c[1] - 74, c[0] + dist - 4, c[1] - 74, smEase(t, cue('a4', 0), 0.6), T('distance'), (c[0] + R + c[0] + dist) / 2, c[1] - 98, 'center', F.UI(22, 700), C.d));
      void ru;
    });
    const ro = window01(t, cue('a3', 2), cue('a4', 1) - 0.2, 0.4, 0.4);
    if (ro > 0) grp(ro, () => readout(T('of the Earth in view'), Math.round(K4.capFrac(h) * 100) + '%', smSX(330), 112, C.c, 250));
    smPairs(t);
  });
}
// a4: what the low satellite has and the high one pays; then the card shrinks into the price slot of rung 1
function smPairs(t) {
  const a = fade(t, cue('a4', 1) - 0.3, 0.4);
  if (a <= 0) return;
  const sh = smEase(t, E('a4') - 0.35, 0.8);
  if (sh >= 1) return;
  const bx = smRX(236, 490), by = 46, bw = 490, bh = 196, L = smLadderGeo(t), tx = X(L.B.x + L.px + 40), ty = smRungY(L, 0) + L.py;
  const ccx = bx + bw / 2, ccy = by + bh / 2, s = mixN(1, 0.12, sh), mx = mixN(ccx, tx, sh), my = mixN(ccy, ty, sh);
  grp(a * (1 - sh * sh), () => {
    ctx.save(); ctx.translate(mx, my); ctx.scale(s, s); ctx.translate(-ccx, -ccy);
    card(bx, by, bw, bh, C.line, 'f2');
    const xl = smSX(390), xh = smSX(560), xr = smSX(256);
    text(T('low satellite'), xl, by + 22, C.c, F.UI(17, 700)); text(T('high satellite'), xh, by + 22, C.b, F.UI(17, 700));
    line(smSX(250), by + 40, smSX(712), by + 40, C.line, 1);
    const r1 = fade(t, cue('a4', 1), 0.35), r2 = fade(t, cue('a4', 2), 0.35), r3 = fade(t, cue('a4', 3), 0.35);
    grp(r1, () => { text(T('detail'), xr, by + 72, C.ink2, F.UI(18, 700), AL('left')); sceneTile('lot', xl - 24, by + 49, 46, {}); sceneTile('lot', xh - 24, by + 49, 46, { blocks: 5 }); });
    grp(r2, () => { text(T('signal'), xr, by + 124, C.ink2, F.UI(18, 700), AL('left')); signalBars(xl - 22, by + 140, 1, 5, C.c); signalBars(xh - 22, by + 140, 1, 1, C.b); });
    grp(r3, () => { text(T('delay'), xr, by + 170, C.ink2, F.UI(18, 700), AL('left')); text(unitStr('1.4', 'ms'), xl, by + 170, C.c, F.UI(18, 700)); text(unitStr('119', 'ms'), xh, by + 170, C.d, F.UI(18, 700)); });
    ctx.restore();
  });
}

/* ------------------------------------------------------------------ B · need 2: stand still; need 3: serve the north */
function smB1Sat(t) {   // b1: a satellite climbs from 8,000 km to the GEO ring; it laps the turning Earth less and less, and ends above the station
  const t0 = cue('b1', 0) + 0.3, t1 = cue('b1', 1) - 0.1, d = Math.max(0.8, t1 - t0), oE = 2 * Math.PI / 8;
  const hOf = (tt) => mixN(8000, 35786, smEase(tt, t0, d));
  const rel = (tt) => { const n = 60, T1 = clamp((tt - t0) / d) * d; let s = 0; for (let k = 0; k < n; k++) { const tau = t0 + (k + 0.5) / n * T1; s += (oE * Math.pow(K4.R_GEO / (K4.RE_EQ + hOf(tau)), 1.5) - oE) * T1 / n; } return s; };
  const end = rel(t1), u = smEase(t, t0, d);
  return { h: hOf(t), rel: rel(t) - u * (end - 2 * Math.PI * Math.round(end / (2 * Math.PI))), on: t >= t0 - 0.3 };
}
const smStB = (t) => 0.7 + 2 * Math.PI * (t - S('T1')) / 8;           // the station's angle: the Earth turns once every 8 s of video
function smSceneB1(t) {
  const a = fade(t, S('T1') + 0.3, 0.5) * fadeOut(t, cue('b2', 0) + 1.0, 0.8);
  if (a <= 0) return;
  const cx = smDX(375), cy = 326, st = smStB(t), ring = fade(t, cue('b1', 1) - 0.1, 0.5), sp = fade(t, cue('b1', 2), 0.4);
  grp(a, () => {
    const cl = smB1Sat(t), climb = cl.on && t < cue('b1', 1) - 0.1;
    smClip(() => poleView({ cx: cx, cy: cy, k: SM_PK, earthAng: st, station: fade(t, S('b1') + 0.3, 0.4), spoke: sp, spokeKm: 35786 + 1800, spokeSolid: true, spokeW: 2.4,
      rings: climb ? [{ km: cl.h, col: hx(C.b, '77'), w: 1.2, dash: [4, 5], a: fade(t, cue('b1', 0) + 0.1, 0.3) }] : ring > 0 ? [{ km: 35786, col: C.b, w: 2.4, a: ring }] : [],
      sats: climb ? [{ ang: st + cl.rel, km: cl.h, col: C.b, a: fade(t, cue('b1', 0) + 0.1, 0.3) }] : ring > 0 ? [{ ang: st, km: 35786, col: C.b }] : [] }));
    if (ring > 0) grp(ring, () => { tagPad(unitStr('35,786', 'km'), cx, cy + 225 + 26 > 590 ? cy + 200 : cy + 251, C.b, F.SN(17)); });
    const ro = fade(t, cue('b1', 1), 0.4);
    if (ro > 0) grp(ro, () => { readout(T('one lap'), '23:56', smSX(650), 130, C.b, 170); text(T('sidereal day'), smSX(650), 186, C.ink2, F.UI(17, 700)); });
    // the turn: a curved arrow around the Earth
    const rot = window01(t, S('b1') + 0.4, cue('b1', 1) + 0.6, 0.4, 0.5);
    if (rot > 0) grp(rot, () => { ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(cx, cy, 52, -st - 0.3, -st - 2.3, true); ctx.stroke(); ctx.restore(); const e = st + 2.3, q = [cx + 52 * Math.cos(e), cy - 52 * Math.sin(e)], u = [-Math.sin(e), -Math.cos(e)]; arrow(q[0] - u[0] * 8, q[1] - u[1] * 8, q[0] + u[0] * 3, q[1] + u[1] * 3, C.ink2, 2.6); });
  });
}
function smSceneB2(t) {
  const ch = window01(t, cue('b2', 0), S('b3') + 0.2, 0.4, 0.4);
  if (ch > 0) grp(ch, () => { checkLine('circular orbit', 72, 104, fade(t, cue('b2', 0), 0.35), C.ok); checkLine('zero inclination', 72, 148, fade(t, cue('b2', 0) + 0.45, 0.35), C.ok); });
  const a = fade(t, cue('b2', 0) + 1.0, 0.8) * fadeOut(t, S('b3') - 0.1, 0.5);
  if (a <= 0) return;
  const cx = smDX(118), cy = 352, R = 74, nn = fade(t, cue('b2', 2), 0.4);
  grp(a, () => {
    const r = elevSection({ cx: cx, cy: cy, R: R, lat: 70, cap: 0, limitLines: 0.8, limit: nn, station: nn, horizon: nn, sight: nn, arc: nn, sat: 1 });
    text(T('north'), cx, cy - R - 50, C.muted, F.UI(17, 700));
    const eq = fade(t, cue('b2', 1), 0.4);
    if (eq > 0) grp(eq, () => { line(cx + R, cy, r.P[0], cy, C.b, 2.6); tagPad(T('equator'), (cx + R + r.P[0]) / 2, cy + 22, C.b, F.UI(18, 700)); const fl = lin(t, cue('b2', 1), 0.8); if (fl < 1) grp(1 - fl, () => circle(r.P[0], cy, 10 + 18 * fl, C.b, 2.5)); });
    if (nn > 0) grp(nn, () => { const m = (r.a0 + r.a1) / 2, q = [r.S[0] + 64 * Math.cos(m), r.S[1] + 64 * Math.sin(m)]; tagPad(Math.round(r.el) + '°', q[0], q[1] - 6, C.star, F.SN(19)); tagPad(HE ? '70° צפון' : '70° N', r.S[0] + 10, r.S[1] - 28, C.star, F.UI(17, 800)); });
  });
}
// b3-b4: the Molniya ellipse on a globe tilted to the north (to scale), half-hour dots, a satellite that lingers over the north
let SM_MOL = null;
function smMolPts() {
  if (SM_MOL) return SM_MOL;
  const o = Object.assign({}, K4.MOLNIYA, { rot: 0, M0: 180 }), P = K4.period(K4.A_MOL), path = [], dots = [];
  for (let k = 0; k <= 240; k++) { const p = K4.sub(o, P * k / 240); path.push([p[0], p[1], p[2] / K4.RE]); }
  for (let k = 0; k < 24; k++) { const p = K4.sub(o, P * (k + 0.5) / 24); dots.push([p[0], p[1], p[2] / K4.RE]); }
  return (SM_MOL = { o: o, P: P, path: path, dots: dots });
}
function smMolT(t) {   // the satellite's simulated seconds (0 = at the apogee on «lingers»): one lap in 6 s of video, a crawl from «lingers» to «stand»
  const m = smMolPts(), R0 = m.P / 6, c3 = cue('b3', 3), c4 = cue('b4', 0);
  if (t < c3) return R0 * (t - c3);
  if (t < c4) return R0 * 0.18 * (t - c3);
  return R0 * 0.18 * (c4 - c3) + R0 * (t - c4);
}
function smSceneB3(t) {
  const a = fade(t, S('b3') + 0.15, 0.5) * fadeOut(t, S('T2'), 0.45);
  if (a <= 0) return;
  const m = smMolPts(), cx = smDX(300), cy = 418, R = 40;
  grp(a, () => {
    const G = globe(cx, cy, R, { lat0: 22, lon0: -60 + 4 * (t - S('b3')), grid: 0.6 });
    const GI = globe(cx, cy, R, { lat0: 22, lon0: -60, bare: true });
    const dr = smEase(t, cue('b3', 1) - 0.2, 1.2), n = Math.max(2, Math.round(240 * dr));
    if (dr > 0) GI.path(m.path.slice(0, n + 1), C.e, 2.6, { vary: true, back: rgba(C.e, 0.3) });
    const dt = fade(t, cue('b3', 1) + 0.9, 0.5);
    if (dt > 0) grp(dt, () => m.dots.forEach((d) => { const p = GI.P(d[0], d[1], d[2]); if (!p.hid) dot(p.x, p.y, 3.4, hx(C.text, 'cc')); }));
    const apo = GI.P(63.4, 90, K4.A_MOL * (1 + K4.E_MOL) / K4.RE);
    if (dr > 0.3) grp(fade(t, cue('b3', 1) + 0.3, 0.4), () => tagPad(T('Molniya'), apo.x + 124, apo.y + 60, C.e, F.UI(19, 800)));
    const lg = window01(t, cue('b3', 3), cue('b4', 0) + 0.5, 0.4, 0.5);
    if (lg > 0) grp(lg, () => { ctx.save(); ctx.strokeStyle = rgba(C.star, 0.55); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); for (let k = -5; k <= 5; k++) { const q = smMolAt(k * m.P / 48), p = GI.P(q[0], q[1], q[2]); k === -5 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); } ctx.stroke(); ctx.restore(); tagPad(T('hours over the north'), apo.x, apo.y - 34, C.star, F.UI(18, 800)); });
    // the satellites: the followed one (gold); «three»: two more, 8 hours before and after it
    const ts = smMolT(t), sa = fade(t, cue('b3', 1) + 0.6, 0.4);
    const draw = (tt, gold) => { const q = smMolAt(tt), p = GI.P(q[0], q[1], q[2]); if (!p.hid) { if (gold) sat(p.x, p.y, 1); else orbDot(p.x, p.y, C.a, 5); } return p; };
    let main = null;
    if (sa > 0) grp(sa, () => { main = draw(ts, true); });
    const th = fade(t, cue('b4', 1), 0.5), sats = [];
    if (th > 0) grp(th, () => { [-1, 1].forEach((s) => sats.push(draw(ts + s * 8 * 3600, false))); });
    if (th > 0) grp(th, () => tagPad(T('one every 8 h'), smDX(560), 470, C.a, F.UI(18, 700)));
    // «antennas»: a dish in the north turning after the highest satellite
    const dk = fade(t, cue('b4', 2), 0.4);
    if (dk > 0) grp(dk, () => {
      const st = G.P(62, -50, 1.0), all = [main].concat(sats).filter((p) => p && !p.hid);
      let best = all[0]; all.forEach((p) => { if (p.y < best.y) best = p; });
      const ang = best ? Math.atan2(best.y - (st.y - 14), best.x - st.x) : -Math.PI / 2;
      dishIcon(st.x, st.y + 2, ang, 0.62); if (best) line(st.x, st.y - 12, best.x, best.y, hx(C.star, '66'), 1.2, [3, 4]);
    });
    const ro = fade(t, cue('b3', 2), 0.4);
    if (ro > 0) grp(ro, () => readout(T('inclination'), '63.4°', smSX(640), 150, C.e, 170));
  });
}
function smMolAt(ts) { const m = smMolPts(), p = K4.sub(m.o, ((ts % m.P) + m.P) % m.P); return [p[0], p[1], p[2] / K4.RE]; }

/* ------------------------------------------------------------------ C · need 4: the polar ring, the stripes, the Sun; need 5: lock and freeze */
function smSimC(t) {   // simulated seconds of the polar scene: slow until «scans», then fast
  const c = cue('c1', 2), r0 = 1200, r1 = 6000;
  return t < c ? r0 * (t - S('T2')) : r0 * (c - S('T2')) + r1 * (t - c);
}
function smSceneC1(t) {
  const a = fade(t, S('T2') + 0.3, 0.5) * fadeOut(t, S('c3') + 0.05, 0.45);
  if (a <= 0) return;
  const cx = smDX(240), cy = 322, R = 146, ts = smSimC(t);
  const alt = mixN(2500, 800, smEase(t, cue('c1', 1) - 0.5, 1.2)), lean = smEase(t, cue('c2', 0) - 0.2, 1.0), inc = 90 + 8 * lean;
  const tScan = smSimC(cue('c1', 2)), tLean = smSimC(cue('c2', 0) + 0.8);
  grp(a, () => {
    const res = polarStripes(cx, cy, R, { lat0: 22, tSim: ts, lonView: 20, inc: inc, node: -50, alt: alt, trailFrom: Math.max(tScan, tLean), stripeW: 30, stripeCol: C.c, ring: 1 });
    if (ts > tScan + 60) {   // the stripes laid before the lean stay on the ground
      const o = { a: K4.RE + 800, e: 0, inc: 90, node: -50, M0: 0 }, t1 = Math.min(ts, tLean), n = Math.ceil((t1 - tScan) / K4.period(o.a) * 72);
      if (n > 1) { const pts = K4.track(o, tScan, t1, n); ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 2 * Math.PI); ctx.clip(); res.G.path(pts, rgba(C.c, 0.5), 30); res.G.path(pts, hx(C.star, 'aa'), 1.4); ctx.restore(); }
      const GI = globe(cx, cy, R, { lat0: 22, lon0: 20, bare: true }); GI.ring(inc, -50, (K4.RE + alt) / K4.RE, C.b, 2.6, rgba(C.b, 0.35));
      const s = K4.sub(res.orb, ts), q = res.G.P(s[0], s[1], (K4.RE + alt) / K4.RE); if (!q.hid) sat(q.x, q.y, 1);
    }
    const pl = window01(t, cue('c1', 1) + 0.3, cue('c2', 0) + 0.6, 0.4, 0.4);
    if (pl > 0) tagPad(T('polar orbit'), cx, cy - R - 42, C.b, F.UI(18, 700), 'center', pl);
    const il = window01(t, cue('c2', 0), cue('c2', 2), 0.4, 0.4);
    if (il > 0) tagPad(Math.round(inc) + '°', cx + 92, cy - R - 30, C.b, F.SN(20), 'center', il);
    // «sun-synchronous»: the term; «imaging»: camera satellites gather on the ring
    const tm = fade(t, cue('c2', 2), 0.5);
    if (tm > 0) grp(tm, () => text(T('sun-synchronous'), cx, 540, C.b, F.DISP(50)));
    const cam = fade(t, cue('c2', 4), 0.5);
    if (cam > 0) {
      const GI = globe(cx, cy, R, { lat0: 22, lon0: 20, bare: true }), ring = K4.ring3(inc, -50, 180), rho = (K4.RE + alt) / K4.RE;
      [24, 52, 150, 172].forEach((k, j) => { const p = GI.P(ring[k][0], ring[k][1], rho); if (!p.hid) popAt(pop(t, cue('c2', 4) + 0.15 * j, 0.4), p.x, p.y, () => { dot(p.x, p.y, 13, rgba(C.sky, 0.9)); cameraIcon(p.x, p.y, 0.5, C.text); }); });
    }
  });
  smYear(t);
}
// c2: the year from above: the plane turns with the Sun, the local time stays at 10:30
function smYear(t) {
  const a = fade(t, cue('c2', 1) - 0.1, 0.5) * fadeOut(t, S('c3') + 0.05, 0.45);
  if (a <= 0) return;
  const cx = smDX(612), cy = 300, day = 365.25 * lin(t, cue('c2', 1) + 0.3, Math.max(4, E('c2') - cue('c2', 1) - 0.3));
  grp(a, () => {
    card(cx - 126, 166, 252, 268, C.line, 'e6');
    yearView({ cx: cx, cy: cy, D: 86, day: day, sso: 1, months: 0, ghosts: [0, 91.3, 182.6, 273.9], earthR: 15, ltan0: 10.5, sunR: 13 });
    text(T('Sun'), cx, cy + 32, C.star, F.UI(15, 700));
    const ck = fade(t, cue('c2', 3), 0.4);
    if (ck > 0) grp(ck, () => clockChip('10:30', cx, 400, C.star, 10.5 / 12, 'center'));
  });
}
// c3-c4: the zoom window on the equator: the day lines, the lock, 143 laps = 10 days, the frozen altitude; the price
const SM_ZOOM = { x: 60, y: 196, w: 630, h: 110, span: 600 };
function smSceneC3(t) {
  const a = fade(t, S('c3') + 0.2, 0.5) * fadeOut(t, S('T3'), 0.45);
  if (a <= 0) return;
  const Z = SM_ZOOM, zx = smDX(Z.x), dl = 0.0089 * (1 - smEase(t, cue('c3', 1) - 0.9, 0.9)), ret = K4.returns(14.3 + dl, 10);
  grp(a, () => {
    const lines = [];
    for (let d = 1; d <= 10; d++) { const la = fade(t, S('c3') + 0.6 + 0.2 * (d - 1), 0.2); if (la > 0) lines.push({ d: d, miss: ret[d - 1].miss, a: la, col: d === 10 ? (t > cue('c3', 1) ? C.c : C.a) : C.a }); }
    const zb = zoomBar(zx, Z.y, Z.w, Z.h, { spanKm: Z.span, lines: lines, gold: 1 });
    text(T('day 0'), zb.X(0), Z.y - 34, C.star, F.UI(15, 700));
    const lk = fade(t, cue('c3', 1) - 0.1, 0.3);
    if (lk > 0) grp(lk, () => { const x = zb.X(0) + 44, y = Z.y + Z.h / 2; dot(x, y, 22, rgba(C.sky, 0.85)); lockIcon(x, y + 2, 1.15, 1 - smEase(t, cue('c3', 1), 0.4), C.star); });
    const fl = lin(t, cue('c3', 1), 0.8);
    if (fl > 0 && fl < 1) grp(1 - fl, () => circle(zb.X(0), Z.y + Z.h / 2, 10 + 40 * fl, C.starHot, 3));
    const wh = fade(t, cue('c3', 2), 0.4) * fadeOut(t, S('c4') - 0.1, 0.4);
    if (wh > 0) grp(wh, () => smRuns([['143', C.star, F.SN(34)], [T('laps'), C.text, F.UI(28, 700)], ['=', C.muted, F.SN(34)], ['10', C.star, F.SN(34)], [T('days'), C.text, F.UI(28, 700)]], SM_ST.x + 375, 400, F.UI(28, 700), 'center'));
    const fz = fade(t, cue('c3', 3), 0.5) * fadeOut(t, cue('c4', 0) - 0.4, 0.4);
    if (fz > 0) grp(fz, () => {
      const ex = smSX(250), ey = 500;
      orbitFace({ fx: ex, fy: ey, k: 0.0062, a: K4.RE + 786, e: 0.12, dir: Math.PI / 2, col: C.b, w: 2.2, glow: fade(t, cue('c3', 3) + 0.2, 0.5), earthR: 22 });
      const gx = smRX(380, 220), gy = 470, gw = 220, gh = 64, fl2 = smEase(t, cue('c3', 3) + 0.3, 1.0);
      ctx.save(); ctx.fillStyle = rgba(C.panel, 0.85); ctx.fillRect(gx, gy, gw, gh); ctx.strokeStyle = C.line; ctx.strokeRect(gx, gy, gw, gh); ctx.restore();
      ctx.save(); ctx.strokeStyle = mix(C.b, C.ice, fl2); ctx.lineWidth = 2.4; ctx.beginPath();
      for (let k = 0; k <= 60; k++) { const x = gx + 6 + (gw - 12) * k / 60, y = gy + gh / 2 + (1 - fl2) * 20 * Math.sin(k / 60 * 2 * Math.PI * 1.5); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke(); ctx.restore();
      text(T('altitude'), gx + gw / 2, gy - 14, C.muted, F.UI(15, 700));
      grp(fl2, () => tagPad(T('frozen'), gx + gw / 2, gy + gh + 18, C.ice, F.UI(17, 800)));
    });
    // c4: the price: a visit once every few days
    const pr = fade(t, S('c4') + 0.3, 0.4);
    if (pr > 0) grp(pr, () => iconChip('the price', SM_ST.x + 375, 400, C.d, (x, y) => coinStack(x, y + 8, 0.5, 3), { font: F.UI(20, 800), stroke: hx(C.d, 'aa') }));
    const cl = fade(t, cue('c4', 0), 0.4);
    if (cl > 0) grp(cl, () => { calendarStrip(smSX(165), 470, 420, 10, [9], C.star); text(T('days'), SM_ST.x + 375, 524, C.muted, F.UI(15, 700)); });
  });
}

/* ------------------------------------------------------------------ D · need 6: the shells on the ruler; the ladder in the middle */
let SM_TRK = null;
function smSceneD(t) {
  const a = fade(t, S('T3') + 0.3, 0.5) * fadeOut(t, S('d3') + 0.2, 0.5);
  if (a <= 0) return;
  const c = smRC(), ru = { cx: c[0], cy: c[1], k: SM_RK, X: (km) => c[0] + (RE + km) * SM_RK };
  const g1 = fade(t, cue('d1', 2), 0.4), g2 = fade(t, cue('d1', 3), 0.5), g3 = fade(t, cue('d1', 4), 0.6);
  grp(a, () => {
    smClip(() => {
      smRuler(t, { grow: smEase(t, S('T3') + 0.3, 0.8), geo: 0.6, leo: 0.4 });
      circle(c[0], c[1], (RE + 20200) * SM_RK, rgba(C.a, 0.35 * g2), 1.2, [3, 5]);
      shells(ru, [{ km: 20200, n: 24, col: C.a, r: 3.6, a: g2, phase: 0.06 }, { km: 550, n: 1500, spread: true, thick: 520, col: C.c, r: 1.15, a: g3, seed: 11 }]);
      if (g1 > 0) grp(g1, () => [-0.36, 0, 0.36].forEach((an, j) => popAt(pop(t, cue('d1', 2) + 0.15 * j, 0.4), c[0] + 598 * Math.cos(an), c[1] - 598 * Math.sin(an), () => orbDot(c[0] + 598 * Math.cos(an), c[1] - 598 * Math.sin(an), C.b, 5))));
    });
    // d2 «lower»: the counts grow as the eye goes down
    const cnt = [[35786, '3', 22, 0.36, C.b], [20200, '24', 28, 0, C.a], [550, T('thousands'), 34, 0, C.c]];
    cnt.forEach(([km, s, fs, an, col], j) => {
      const q = pop(t, cue('d2', 0) + 0.35 * j, 0.45);
      const x = j === 0 ? c[0] + 598 * Math.cos(an) - 34 : j === 1 ? ru.X(km) + 4 : ru.X(km) + 20, y = j === 0 ? c[1] - 598 * Math.sin(an) : j === 1 ? c[1] - 64 : c[1] - 128;
      popAt(q, x, y, () => tagPad(s, x, y, col, j === 2 ? F.UI(fs, 800) : F.SN(fs)));
    });
    // d1 «inclination»: a small map, the tracks leaning over a marked region
    const mp = window01(t, cue('d1', 1), cue('d1', 3) - 0.2, 0.4, 0.5);
    if (mp > 0) grp(mp, () => {
      const M = worldMap(smRX(440, 290), 432, 290, 145, { grid: 0.5 });
      if (!SM_TRK) SM_TRK = K4.track({ a: K4.RE + 550, e: 0, inc: 45, node: 120, M0: 0 }, 0, K4.T_SID, 900);
      M.track(SM_TRK, rgba(C.b, 0.8), 1.2); M.parallel(45, hx(C.b, 'aa'), 1.2, [4, 4]); M.parallel(-45, hx(C.b, 'aa'), 1.2, [4, 4]);
      M.cap(32, 35, K4.lam(550, 10), rgba(C.star, 0.2), C.star, 1.6); M.dot(32, 35, 3.5, C.star);
      tagPad(T('inclination') + ' 45°', smSX(585), 418, C.b, F.UI(16, 700));
    });
  });
}
function smDeal(t) {   // d3-d4 over the big ladder: no good orbit, no bad orbit; every orbit is a deal
  const gb = fade(t, S('d3') + 0.8, 0.4) * fadeOut(t, S('d4') - 0.1, 0.4);
  if (gb > 0) grp(gb, () => {
    const st = smEase(t, cue('d3', 0) - 0.1, 0.4);
    [['good', C.c, 520], ['bad', C.d, 760]].forEach(([s, col, x], j) => {
      const xx = X(x), w = measure(T(s), F.DISP(56));
      text(T(s), xx, 92, col, F.DISP(56));
      const p = smEase(t, cue('d3', 0) - 0.1 + 0.2 * j, 0.35);
      if (p > 0) line(xx - w / 2 - 12, 100, xx - w / 2 - 12 + (w + 24) * p, 100 - 16 * p, C.text, 4);
      void st;
    });
  });
  const ti = fade(t, S('d4') - 0.05, 0.5) * fadeOut(t, S('T4') + 0.2, 0.4);
  if (ti > 0) grp(ti, () => text(T('Every orbit is a deal.'), 640, 92, C.star, F.DISP(72)));
}

/* ------------------------------------------------------------------ E · one line, word by word; your turn */
function smLine(t) {
  const a = fade(t, cue('e1', 0) - 0.1, 0.5) * fadeOut(t, S('e3') + 0.1, 0.4);
  if (a <= 0) return;
  let fs = 23, f = F.UI(23, 700); const y = 392;
  const fields = [[unitStr('786', 'km'), C.c, 'e1', 1], [T('sun-synchronous'), C.b, 'e1', 2], ['10:30', C.star, 'e1', 3], [T('repeat cycle 10 days'), C.a, 'e1', 4]];
  grp(a, () => {
    card(smRX(16, 718), 330, 718, 116, C.line, 'f0');
    sat(smSX(52), y, 0);
    // lay the fields out in reading order with dots between them; each lights at its cue
    const parts = []; fields.forEach((fd, i) => { if (i) parts.push(['·', C.muted]); parts.push([fd[0], C.text]); });
    const totW = () => parts.reduce((s, p) => s + measure(p[0], f), 0) + 14 * (parts.length - 1);
    while (fs > 15 && totW() > 610) { fs -= 1; f = F.UI(fs, 700); }
    const ws = parts.map((p) => measure(p[0], f)), gap = 14;
    let cur = smSX(88); const ext = [];
    parts.forEach((p, i) => { const x0 = cur, x1 = cur + (HE ? -1 : 1) * ws[i]; ext.push([Math.min(x0, x1), Math.max(x0, x1)]); cur = x1 + (HE ? -1 : 1) * gap; });
    let k = 0;
    parts.forEach((p, i) => {
      if (p[0] === '·') { text('·', (ext[i][0] + ext[i][1]) / 2, y, C.muted, f); return; }
      const fd = fields[k++], on = fade(t, cue(fd[2], fd[3]), 0.35), x = (ext[i][0] + ext[i][1]) / 2;
      text(p[0], x, y, mix(C.muted, fd[1], on), f);
      if (on > 0) popAt(pop(t, cue(fd[2], fd[3]), 0.45), x, 280, () => smLinePic(k - 1, x, 280, t));
      if (on > 0) grp(on, () => line(ext[i][0], y + 20, ext[i][1], y + 20, fd[1], 2.4));
    });
    SM_LINE_X = ext.filter((e, i) => i % 2 === 0).map((e) => (e[0] + e[1]) / 2);
  });
  smLinks(t);
}
let SM_LINE_X = [];
function smLinePic(i, x, y, t) {   // the tiny picture above each field
  ctx.save(); ctx.beginPath(); dot(x, y, 44, rgba(C.sky, 0.85)); ctx.restore(); circle(x, y, 44, C.line, 1.2);
  if (i === 0) orbitGlyph('ruler', x, y, 0.62, t);
  else if (i === 1) orbitGlyph('sso', x - 6, y + 4, 0.62, t);
  else if (i === 2) { circle(x, y, 24, C.star, 2.4); const hA = (10.5 / 12) * 2 * Math.PI - Math.PI / 2, mA = 0.5 * 2 * Math.PI - Math.PI / 2; line(x, y, x + 12 * Math.cos(hA), y + 12 * Math.sin(hA), C.star, 3); line(x, y, x + 18 * Math.cos(mA), y + 18 * Math.sin(mA), C.star, 2.2); dot(x, y, 3, C.star); }
  else orbitGlyph('repeat', x, y, 0.62, t);
}
function smLinks(t) {   // e2: each word of the line answers a need: gold links to rungs 1, 4 and 5
  const L = smLadderGeo(t), links = [[0, 0, 'detail', C.c], [1, 3, 'constant light', C.b], [3, 4, 'the same angle', C.a]];
  links.forEach(([fi, ri, lab, col], j) => {
    const p = smEase(t, cue('e2', j) - 0.1, 0.7), a = fadeOut(t, S('e3') + 0.1, 0.4);
    if (p <= 0 || a <= 0 || !SM_LINE_X.length) return;
    const x0 = SM_LINE_X[fi], y0 = fi === 0 ? 446 : 236, x1 = X(L.B.x - 44), y1 = smRungY(L, ri);
    grp(a, () => {
      curveArrow(x0, y0, x1, y1, (HE ? -1 : 1) * (fi === 0 ? -40 : 46), p, C.star, 2.6);
      ctx.save(); ctx.fillStyle = rgba(C.star, 0.12 * p); ctx.fillRect(RX(L.B.x + 2, L.B.w - 4), y1 - L.rh / 2 + 2, L.B.w - 4, L.rh - 4); ctx.restore();
      grp(fade(t, cue('e2', j) + 0.4, 0.4), () => tagPad(T(lab), (x0 + x1) / 2 + (HE ? 30 : -30), (y0 + y1) / 2 + (fi === 0 ? 34 : -26), col, F.UI(18, 800)));
    });
  });
}
function smTurn(t) {
  const a = fade(t, S('e3') + 0.1, 0.5) * fadeOut(t, S('T5'), 0.45);
  if (a <= 0) return;
  grp(a, () => {
    grp(fade(t, cue('e3', 0) - 0.1, 0.4), () => kicker(T('YOUR TURN'), SM_ST.x + 375, 132, C.star));
    const cd = fade(t, cue('e3', 1) - 0.1, 0.5);
    if (cd > 0) grp(cd, () => {
      card(smRX(80, 590), 190, 590, 290, C.line, 'f0');
      const rowsT = [['Mission:', C.text, cue('e3', 1) - 0.1], ['Orbit:', C.text, cue('e3', 1) + 0.3], ['I gave up:', C.d, cue('e3', 2)]];
      rowsT.forEach(([s, col, t0], i) => grp(fade(t, t0, 0.4), () => {
        const y = 256 + 84 * i, f = F.UI(28, 800), w = measure(T(s), f);
        text(T(s), smSX(120), y, col, f, AL('left'));
        line(smSX(120 + w + 18), y + 14, smSX(630), y + 14, hx(i === 2 ? C.d : C.muted, 'aa'), 1.6, [2, 6]);
        if (Math.floor((t - t0) * 1.6) % 2 === 0 && t < (i < 2 ? rowsT[i + 1][2] + 0.6 : DUR)) line(smSX(120 + w + 26), y - 14, smSX(120 + w + 26), y + 12, col, 2.4);
      }));
    });
  });
}

/* ------------------------------------------------------------------ F · what we assumed; what moves an orbit; the next chapter */
function smAssumed(t) {
  const a = fade(t, S('T5') + 0.3, 0.6);
  if (a <= 0) return;
  const cx = 640, cy = 262, R = 96, inc = 51.6, node0 = 30, rho0 = 1.5;
  const sink = smEase(t, cue('f2', 0), 1.2), turn = smEase(t, cue('f2', 3), 1.4), back = smEase(t, cue('f3', 1) + 0.2, 1.4);
  const dRho = (-0.08 * sink) * (1 - back), dNode = (-22 * turn) * (1 - back);
  const sq = window01(t, cue('f2', 3), cue('f2', 3) + 2.2, 0.5, 0.6);
  grp(a, () => {
    grp(fadeOut(t, cue('f3', 2) - 0.2, 0.5), () => kicker(T('WHAT WE ASSUMED'), 640, 96, C.star));
    // the haze of the atmosphere
    const hz = window01(t, cue('f2', 0), cue('f3', 1) + 0.8, 0.5, 0.8);
    if (hz > 0) grp(hz, () => { const g = ctx.createRadialGradient(cx, cy, R * 0.95, cx, cy, R * 1.28); g.addColorStop(0, rgba(C.a, 0.5)); g.addColorStop(1, rgba(C.a, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.28, 0, 2 * Math.PI); ctx.fill(); });
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1 + 0.06 * sq, 1 - 0.16 * sq); ctx.translate(-cx, -cy);
    globe(cx, cy, R, { lat0: 20, lon0: 10 + 3 * (t - S('T5')) });
    ctx.restore();
    if (sq > 0) tagPad(T('exaggerated'), cx, cy + R + 26, C.muted, F.UI(15, 700), 'center', sq);
    const GI = globe(cx, cy, R, { lat0: 20, lon0: 10, bare: true });
    const gh = fade(t, cue('f2', 0) - 0.2, 0.4);
    if (gh > 0) grp(gh, () => GI.ring(inc, node0, rho0, hx(C.muted, 'cc'), 1.6, rgba(C.muted, 0.25), [5, 5]));
    const node = node0 + dNode, rho = rho0 + dRho;
    GI.ring(inc, node, rho, C.b, 2.6, rgba(C.b, 0.3));
    const u = (t - S('T5')) * 0.7, la = Math.asin(Math.sin(inc * D2R) * Math.sin(u)) / D2R, lo = node + Math.atan2(Math.cos(inc * D2R) * Math.sin(u), Math.cos(u)) / D2R, p = GI.P(la, lo, rho);
    if (!p.hid) { sat(p.x, p.y, 1); const pf = lin(t, cue('f3', 1), 1.2); if (pf > 0 && pf < 1) grp(Math.sin(Math.PI * pf), () => flame(p.x, p.y + 6, 0.55)); }
    grp(window01(t, cue('f1', 0), cue('f2', 0) + 0.4, 0.4, 0.4), () => tagPad(T('the planned orbit'), cx + R * rho0 + 70, cy - 70, C.b, F.UI(19, 800)));
    // the Sun and the Moon at the edges of the frame, pulling
    const sn = window01(t, cue('f2', 1), cue('f3', 1) + 0.6, 0.4, 0.6), mn = window01(t, cue('f2', 2), cue('f3', 1) + 0.6, 0.4, 0.6);
    if (sn > 0) grp(sn, () => { sunDisc(1150, 170, 26); text(T('Sun'), 1150, 226, C.star, F.UI(17, 700)); arrowP(1108, 186, 900, 236, smEase(t, cue('f2', 1), 0.7), rgba(C.flare, 0.7), 2.2, [6, 5]); });
    if (mn > 0) grp(mn, () => { moonIcon(130, 210, 20); text(T('Moon'), 130, 252, C.ink2, F.UI(17, 700)); arrowP(162, 220, 380, 250, smEase(t, cue('f2', 2), 0.7), rgba('#c9ced8', 0.7), 2.2, [6, 5]); });
    const at = window01(t, cue('f2', 0), cue('f2', 1) + 0.5, 0.4, 0.4);
    if (at > 0) tagPad(T('atmosphere'), cx - R - 60, cy + R * 0.7, C.a, F.UI(17, 700), 'center', at);
    const ft = window01(t, cue('f2', 3), cue('f3', 0), 0.4, 0.4);
    if (ft > 0) tagPad(T('flattening'), cx, cy - R - 26, C.ink2, F.UI(17, 700), 'center', ft);
    // f3 «why»: the question; «next»: the next chapter
    const qm = fade(t, cue('f3', 0), 0.4) * fadeOut(t, cue('f3', 1) + 0.9, 0.4);
    if (qm > 0) qMark(cx + R * rho0 + 90, cy + 20, 96, C.star, qm);
  });
  nextUp(t, cue('f3', 2), 'NEXT CHAPTER · CHAPTER 5', 'Orbital perturbations and maneuvers', 476);
}

window.VIDEO = makeVideo({
  init: () => {
    smSetup();
    TAGS.push([S('a3') + 0.3, S('T1') + 0.2, ['altitude to scale']]);
    TAGS.push([S('T1') + 0.4, S('T2') + 0.2, ['distances to scale']]);
    TAGS.push([S('T2') + 0.4, S('T3') + 0.2, ['not to scale']]);
    TAGS.push([S('T3') + 0.4, S('d3') + 0.2, ['altitude to scale']]);
    TAGS.push([S('T5') + 0.5, DUR, ['not to scale']]);
  },
  scenes: (t) => {
    SMNOW = t;
    smTitle(t);
    smMission(t); smRungDemo(t); smSceneA(t);
    smSceneB1(t); smSceneB2(t); smSceneB3(t);
    smSceneC1(t); smSceneC3(t);
    smSceneD(t);
    smLine(t); smTurn(t);
    smAssumed(t);
    smLadder(t); smDeal(t);
  }
});
