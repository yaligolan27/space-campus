/* Apollo chapter 4, topic 1 summary video, "Orbits by altitude" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch04_t1_script.py. Timeline: courses/apollo/chapters/04-orbit-types/videos/t1/timeline.<lang>.json.
   Every on-screen string is written in English and goes through T() (the kit's label helpers apply it themselves); its Hebrew
   is in the DICT block below. Reading-order layouts are mirrored with X() / HE; the ruler, the side views and the globe are not.
   Loaded after core.js, ch01_kit.js, sims/00-land.js and ch04_kit.js.
   Scenes: S title · A the mission's four questions · B the altitude ruler to scale (shell, far ring, periods) · C what altitude
   gives: footprint (3 %, 38 %, 42 %, never half) and time · D what it costs: distance (detail, signal, delay) · E the four
   families, three things to take away, and the question that leads to topic 2.
   Numbers (FACTS of docs/ch04_t1.py): LEO up to 2,000 km; 4 cm and 67 cm on a basketball (the station under 1 cm); 35,786 km;
   93 min, 11:58 h, 23:56 h (10-minute arcs 4,600, 2,320, 1,840 km); 2,252 km and 3 %; 38 %, 42 %, 49 % from the Moon;
   0.5 m per pixel at 500 km, about 36 m at 35,786 km; ×10, ×100, ×10; 1.8 ms and 119 ms; GPS 20,200, Galileo 23,222 km;
   420, 786, about 480 km. */
'use strict';
Object.assign(DICT, {
  'altitude?': 'גובה?', 'Mission': 'משימה', 'Mission requirements': 'דרישות המשימה', 'What must it see?': 'מה צריך לראות?',
  'In how much detail?': 'באיזה פירוט?', 'How often?': 'כל כמה זמן?', 'From where?': 'מאיפה?', 'up to 2,000 km': 'עד 2,000 ק״מ', '4 cm': '4 ס״מ',
  'under 1 cm': 'פחות מ-1 ס״מ', 'space station': 'תחנת החלל', '35,786 km': '35,786 ק״מ', '67 cm': '67 ס״מ',
  'space station · 420 km': 'תחנת החלל · 420 ק״מ', '93 min': '93 דקות', 'navigation satellites · 20,200 km': 'לווייני ניווט · 20,200 ק״מ',
  '11:58 h': '11:58 שעות', '23:56 h': '23:56 שעות', '10 min': '10 דק׳', 'half the globe': 'חצי כדור', 'footprint': 'שטח כיסוי',
  'always less than half': 'תמיד פחות מחצי', '420 km': '420 ק״מ', 'from the Moon · 384,400 km': 'מהירח · 384,400 ק״מ',
  'WHAT ALTITUDE GIVES': 'מה הגובה נותן', 'seen from above the satellite': 'מבט מעל הלוויין', 'radius about 2,250 km': 'רדיוס כ-2,250 ק״מ',
  'AND TIME': 'וגם זמן', "the site's horizon": 'האופק של האתר', 'about 10 min': 'כ-10 דקות', 'from 420 km': 'מ-420 ק״מ', 'hours': 'שעות',
  'from 20,200 km': 'מ-20,200 ק״מ', 'WHAT ALTITUDE COSTS': 'מה הגובה עולה', 'distance': 'מרחק', 'what the camera sees': 'מה המצלמה רואה',
  'cars:': 'מכוניות:', 'pixel ≈ 36 m': 'פיקסל ≈ 36 מ׳', 'coarser detail': 'פרטים גסים', 'weaker signal': 'אות חלש', 'longer delay': 'השהיה ארוכה',
  'km/s': 'ק״מ בשנייה', '1.8 ms': '1.8 אלפיות שנייה', '119 ms': '119 אלפיות שנייה',
  'LEO · low orbit · up to 2,000 km': 'LEO · מסלול נמוך · עד 2,000 ק״מ',
  'MEO · medium orbit · 2,000 to 35,786 km': 'MEO · מסלול בינוני · 2,000 עד 35,786 ק״מ',
  'GEO · geostationary orbit · 35,786 km': 'GEO · מסלול גאוסטציונרי · 35,786 ק״מ', 'HEO · highly elliptical orbit': 'HEO · מסלול אליפטי גבוה',
  'space station · 420': 'תחנת החלל · 420', 'imaging satellite · 786': 'לוויין צילום · 786', 'internet network · about 480': 'רשת אינטרנט · כ-480',
  'navigation · 20,200': 'ניווט · 20,200', 'navigation · 23,222': 'ניווט · 23,222', 'Altitude is a deal': 'הגובה הוא עסקה',
  'coverage and time': 'כיסוי וזמן', 'detail, signal, short delay': 'פירוט, אות, השהיה קצרה', '3% · 42% · less than half': '3% · 42% · פחות מחצי',
  'detail': 'פרטים', 'signal': 'אות', 'three by altitude, one by shape': 'שלוש לפי גובה, אחת לפי צורה', 'thousands of km': 'אלפי ק״מ',
  'Geosynchronous and geostationary orbits': 'מסלול גאוסינכרוני ומסלול גאוסטציונרי', 'CHAPTER 4 · TOPIC 1 · SUMMARY': 'פרק 4 · נושא 1 · סיכום',
  'Orbits by altitude': 'סיווג מסלולים לפי גובה', 'What does altitude buy, and what does it cost?': 'מה קונים בגובה, ומה משלמים עליו?'
});

const RK = 0.0235, RC = [150, 320], RR = 6371 * RK;        // the ruler: px per km, the Earth's centre, its radius (150 px)
const XR = (km) => RC[0] + (6371 + km) * RK;             // x on the ruler of an altitude
const H_GEO = 35786, R_GEO_PX = (6371 + H_GEO) * RK;
const ease = (t, t0, d) => eio3(lin(t, t0, d));
const DOTS = (() => { const r = prng(77), d = []; for (let i = 0; i < 8; i++) d.push({ a: (i === 0 ? 0 : r() * 2 * Math.PI), km: 350 + r() * 1500, w: 0.5 + r() * 0.5, to: (i === 0 ? 0 : (r() - 0.5) * 0.55), tk: 1 }); return d; })();
let SV, GP, CARD;                                         // side view, globe panel, the d3 card (set in setup: X() needs HE)
function setup() { SV = [X(430), 290]; GP = [X(1000), 278]; CARD = { x: 230, y: 96, w: 820, h: 404 }; }

/* ------------------------------------------------------------------ the ruler, in all its states */
function rulerY(t) {
  if (t < S('T2')) return 320;
  if (t < S('T3')) return mixN(320, 560, ease(t, S('T2'), 0.7));
  return mixN(560, 320, ease(t, S('T3'), 0.8));
}
function rulerAlpha(t) {
  let a = fade(t, S('b1'), 0.5);
  if (t > S('T2')) a = mixN(1, 0.4, lin(t, S('T2'), 0.5));
  if (t > S('c6')) a = 0.4 * fadeOut(t, S('c6'), 0.4);
  if (t > S('T3')) a = mixN(0, 1, lin(t, S('T3'), 0.6));
  if (t > S('d3')) a = mixN(1, 0.18, lin(t, S('d3'), 0.4));
  if (t > S('d4')) a = mixN(0.18, 1, lin(t, S('d4'), 0.4));
  if (t > S('d5')) a = mixN(1, 0.18, lin(t, S('d5'), 0.4));
  if (t > S('T4')) a = mixN(0.18, 1, lin(t, S('T4'), 0.5));
  if (t > S('e6')) a = fadeOut(t, S('e6'), 0.5);
  if (t > S('e10')) a = fade(t, S('e10'), 0.6);
  return a;
}
function shellDots(t, cy, a) {                             // gold dots circling inside the shell; d1: they drift out to the far ring
  const drift = ease(t, cue('d1', 0), 1.9), on = fade(t, cue('b2', 0) + 0.4, 0.6) * fadeOut(t, S('T4'), 0.5);
  if (on <= 0 || a <= 0) return;
  const tf = Math.min(t, cue('d1', 0)) + (t > cue('d1', 0) ? (t - cue('d1', 0)) * (1 - drift) * 0.3 : 0);
  grp(on * a, () => DOTS.forEach((d) => {
    const a0 = d.a + d.w * tf, ang = mixN(a0, d.to + (d === DOTS[0] ? 0 : 0), drift), km = mixN(d.km, H_GEO * d.tk, drift);
    const r = (6371 + km) * RK, x = RC[0] + r * Math.cos(ang), y = cy - r * Math.sin(ang);
    if (y > -10 && y < 604) dot(x, y, 3.4, C.star);
  }));
}
function ruler(t) {
  const a = rulerAlpha(t);
  if (a <= 0) return;
  const cy = rulerY(t), inC = t > S('T2') && t < S('T3') + 0.4, eA = inC ? fadeOut(t, S('T2'), 0.4) + fade(t, S('T3'), 0.6) : 1;
  const ball = Math.min(fade(t, cue('b2', 1), 0.6), fadeOut(t, E('b3') - 0.6, 0.6));
  const leo = t < S('e1') ? fade(t, cue('b2', 0), 0.6) : 1, meo = fade(t, cue('e3', 0), 0.6) * (t > S('e10') ? 1 : 1);
  const geo = fade(t, cue('b3', 0), 0.8), geoW = 2 + 1.2 * fade(t, cue('e4', 1), 0.4);
  const heo = t > S('e10') ? 1 : fade(t, cue('e5', 1), 0.3);
  const heoGrow = t > S('e10') ? 1 : ease(t, cue('e5', 1), 1.4);
  grp(a, () => {
    altRuler({ cx: RC[0], cy: cy, k: RK, maxKm: 40000, meoA: 0.2, grow: ease(t, cue('b1', 0), 1.2) + (t < cue('b1', 0) ? 0 : 0), earth: eA, ball: ball, leo: leo * eA, meo: meo * eA, geo: geo * (inC ? 0.6 : 1), geoW: geoW, line: 1, ticks: 1 });
    if (heo > 0 && t > S('e1')) grp(heo, () => heoEllipse(cy, heoGrow));
    shellDots(t, cy, eA);
  });
  return cy;
}
function heoEllipse(cy, p) {                                // the dashed Molniya-like ellipse of the sim: perigee 600 km at the left, apogee 39,767 km at the right
  const rp = 6371 + 600, ra = 6371 + 39767, A = (rp + ra) / 2, c = A - rp, B = Math.sqrt(rp * ra);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 604); ctx.clip();
  ctx.strokeStyle = C.e; ctx.lineWidth = 2.2; ctx.setLineDash([8, 6]); ctx.beginPath();
  ctx.ellipse(RC[0] + c * RK, cy, A * RK, B * RK, 0, Math.PI, Math.PI + 2 * Math.PI * p); ctx.stroke(); ctx.restore();
}

/* ------------------------------------------------------------------ S and A */
function sceneA(t) {
  const a = Math.min(fade(t, S('a1'), 0.6), fadeOut(t, S('T1'), 0.5));
  if (a <= 0) return;
  const ec = [X(930), 320], r0 = 128, breathe = fade(t, cue('a3', 1), 0.4) * Math.sin((t - cue('a3', 1)) * 2.6) * 22, rr = r0 + breathe;
  grp(a, () => {
    earth(ec[0], ec[1], 44);
    const dr = ease(t, S('a1') + 0.2, 1.6);                  // the ring draws in, then a grey satellite tries it out (nothing is chosen yet)
    ctx.save(); ctx.strokeStyle = rgba(C.muted, 0.8); ctx.lineWidth = 2.4; ctx.setLineDash([10, 9]); ctx.lineDashOffset = -t * 12; ctx.beginPath(); ctx.arc(ec[0], ec[1], rr, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * dr); ctx.stroke(); ctx.restore();
    const gs = fade(t, S('a1') + 1.6, 0.5) * fadeOut(t, cue('a3', 1), 0.4), ga = -Math.PI / 2 + 0.9 * (t - S('a1') - 1.6);
    if (gs > 0) grp(gs * 0.7, () => dot(ec[0] + rr * Math.cos(ga), ec[1] + rr * Math.sin(ga), 5, C.ink2));
    // a3: the radius is the open choice
    const ra = fade(t, cue('a3', 1), 0.4);
    if (ra > 0) grp(ra, () => {
      const ang = -0.6, A = [ec[0] + 48 * Math.cos(ang), ec[1] - 48 * Math.sin(ang)], B = [ec[0] + (rr - 4) * Math.cos(ang), ec[1] - (rr - 4) * Math.sin(ang)];
      arrow((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, B[0], B[1], C.star, 2.4); arrow((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, A[0], A[1], C.star, 2.4);
      tagPad('altitude?', B[0] + 36, B[1] + 26, C.star, F.UI(24, 800));
    });
    // the mission card
    const p = pop(t, cue('a1', 0), 0.45), x0 = RX(130, 420), y0 = 130, w = 420, h = 330, xs = HE ? x0 + w - 28 : x0 + 28;
    if (!p.on) return;
    popAt(p, x0 + w / 2, y0 + h / 2, () => {
      card(x0, y0, w, h, C.line, 'f0');
      const tt = fade(t, cue('a3', 0), 0.4);
      grp(1 - tt, () => text(T('Mission'), xs, y0 + 36, C.text, F.UI(28, 800), AL('left')));
      grp(tt, () => text(T('Mission requirements'), xs, y0 + 36, C.star, F.UI(28, 800), AL('left')));
      line(x0 + 20, y0 + 64, x0 + w - 20, y0 + 64, C.line, 1.2);
      const Q = [['What must it see?', (x, y) => { earth(x, y, 11); ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 11, -1.2, -0.2); ctx.stroke(); ctx.restore(); }],
        ['In how much detail?', (x, y) => pixelGlyph(x + 5, y + 5, 0.8)],
        ['How often?', (x, y) => { circle(x, y, 11, C.text, 2); line(x, y, x, y - 7, C.text, 2); line(x, y, x + 6, y + 3, C.text, 2); }],
        ['From where?', (x, y) => { const G = globe(x, y, 12, { lat0: 25, lon0: 30, land: 0.8, grid: 0 }); G.band(25, 45, rgba(C.star, 0.6)); }]];
      Q.forEach(([s, ic], i) => {
        const y = y0 + 108 + 60 * i, la = fade(t, cue('a1', 1) + 0.12 * i, 0.3), f = fade(t, cue('a2', i), 0.35);
        grp(la, () => {
          const bx = HE ? xs - 14 : xs + 14; circle(bx, y, 15, C.star, 2); text(String(i + 1), bx, y + 1, C.star, F.SN(17));
          grp(1 - f, () => line(HE ? xs - 330 : xs + 46, y + 12, HE ? xs - 46 : xs + 330, y + 12, C.muted, 1.4, [5, 5]));
          grp(f, () => { ic(HE ? xs - 58 : xs + 58, y); text(T(s), HE ? xs - 84 : xs + 84, y, C.text, F.UI(24, 700), AL('left')); });
        });
      });
    });
    // the arrow from the card to the ring
    const ap = smooth(t, cue('a1', 0) + 0.3, 0.6);
    if (ap > 0) arrowP(HE ? x0 - 12 : x0 + w + 12, 300, HE ? ec[0] + r0 + 14 : ec[0] - r0 - 14, 300, ap, C.star, 3);
  });
}

/* ------------------------------------------------------------------ B: the ruler's story */
function sceneB(t) {
  if (t < S('b2') || t > S('T2') + 0.6) return;
  const cy = 320, out = fadeOut(t, S('T2'), 0.5);
  grp(out, () => {
    // b2: the bracket 0 .. 2,000 km and the chip
    const br = fade(t, cue('b2', 0) + 0.3, 0.5) * fadeOut(t, S('b4'), 0.5);
    if (br > 0) grp(br, () => {
      const x0 = XR(0), x1 = XR(2000), y = cy + 34;
      line(x0, y, x1, y, C.c, 2.2); line(x0, y - 6, x0, y + 6, C.c, 2.2); line(x1, y - 6, x1, y + 6, C.c, 2.2);
      numChip(T('up to 2,000 km'), x1 + 112, y + 34, C.c);
    });
    // b2: 4 cm across the shell, under 1 cm for the station
    const dm = fade(t, cue('b2', 2), 0.6) * fadeOut(t, S('b4'), 0.5);
    if (dm > 0) grp(dm, () => {
      const a1 = 58 * D2R, A = [RC[0] + RR * Math.cos(a1), cy - RR * Math.sin(a1)], B = [RC[0] + (RR + 2000 * RK) * Math.cos(a1), cy - (RR + 2000 * RK) * Math.sin(a1)];
      dim(A[0], A[1], B[0], B[1], 1, null); tagPad('4 cm', B[0] + 40, B[1] - 16, C.c, F.SN(22));
      const a2 = 28 * D2R, P = [RC[0] + RR * Math.cos(a2), cy - RR * Math.sin(a2)], Q = [RC[0] + (RR + 420 * RK) * Math.cos(a2), cy - (RR + 420 * RK) * Math.sin(a2)];
      line(P[0], P[1], Q[0], Q[1], C.text, 2.5); line(Q[0], Q[1], Q[0] + 60, Q[1] - 18, hx(C.text, '88'), 1.2);
      tagPad('under 1 cm', Q[0] + 120, Q[1] - 22, C.text, F.SN(20));
      grp(0.8, () => text(T('space station'), Q[0] + 120, Q[1] + 4, C.muted, F.UI(16, 700)));
    });
    // b3: 35,786 km and 67 cm; a gold sweep along the ruler from the ball to the ring
    const g = fade(t, cue('b3', 0) + 0.5, 0.5) * fadeOut(t, S('b4') + 0.2, 0.5);
    if (g > 0) grp(g, () => { line(XR(H_GEO), cy - 12, XR(H_GEO), cy + 12, C.b, 3); numChip(T('35,786 km'), XR(H_GEO) - 118, cy - 62, C.b); });
    const sw = lin(t, cue('b3', 0) + 1.4, cue('b3', 1) - cue('b3', 0) - 1.4), swA = fadeOut(t, cue('b3', 1) + 0.3, 0.5);
    if (sw > 0 && swA > 0) grp(swA, () => { partLine(XR(0), cy, XR(H_GEO), cy, sw, C.star, 3); dot(mixN(XR(0), XR(H_GEO), sw), cy, 5, C.starHot); });
    const d67 = fade(t, cue('b3', 1), 0.6) * fadeOut(t, S('b4'), 0.5);
    if (d67 > 0) grp(d67, () => { dim(XR(0), cy + 40, XR(H_GEO), cy + 40, smooth(t, cue('b3', 1), 0.8), null); tagPad('67 cm', (XR(0) + XR(H_GEO)) / 2, cy + 40, C.star, F.SN(26)); });
    // b4: a gold satellite slides out and stops three times
    b4Stops(t, cy);
  });
}
const STOPS = [{ km: 420, lbl: 'space station · 420 km', val: '93 min', arc: 4600, rx: 380, ry: 150 },      // strings: T() when drawn
  { km: 20200, lbl: 'navigation satellites · 20,200 km', val: '11:58 h', arc: 2320, rx: 744, ry: 188 },
  { km: H_GEO, lbl: '35,786 km', val: '23:56 h', arc: 1840, rx: 1080, ry: 188 }];
function b4Stops(t, cy) {
  if (t < S('b4')) return;
  const arr = [cue('b4', 0) - 0.2, cue('b4', 1) - 0.25, cue('b4', 2) - 0.25], dep = [S('b4') + 0.2, cue('b4', 0) + 1.3, cue('b4', 1) + 1.3];
  let km = 0;
  for (let i = 0; i < 3; i++) { if (t >= dep[i]) km = mixN(i ? STOPS[i - 1].km : 0, STOPS[i].km, ease(t, dep[i], arr[i] - dep[i])); }
  STOPS.forEach((s, i) => {
    const on = fade(t, arr[i], 0.3); if (on <= 0) return;
    const r = (6371 + s.km) * RK, th = s.arc / (6371 + s.km), p = smooth(t, arr[i] + 0.1, 0.8);
    grp(on, () => {
      ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(RC[0], cy, r, 0, -th * p, true); ctx.stroke(); ctx.restore();
      const e = [RC[0] + r * Math.cos(th * p), cy - r * Math.sin(th * p)]; dot(e[0], e[1], 3, C.starHot);
      if (p > 0.95) text(T('10 min'), e[0] + 26, e[1] - 4, C.star, F.SN(14));
      const pr = pop(t, arr[i] + 0.25, 0.45);
      popAt(pr, s.rx, s.ry, () => { line(XR(s.km), cy - 8, s.rx, s.ry + 47, hx(C.star, '77'), 1.2); readout(T(s.lbl), T(s.val), s.rx, s.ry, C.star); });
    });
  });
  const sa = fadeOut(t, S('T2'), 0.4);
  grp(sa, () => sat(XR(km), cy, 1));
}

/* ------------------------------------------------------------------ C: footprint and time */
function svAlt(t) {                                        // the side view's satellite altitude (km)
  let h = 420;
  h = mixN(h, 20200, ease(t, cue('c3', 0), 1.5));
  h = mixN(h, H_GEO, ease(t, cue('c3', 1), 1.2));
  return h;
}
function svR(t) { return mixN(120, 36, ease(t, S('c3'), 0.6)); }
function svDist(t) {                                       // c4: off to infinity (it stops at the Moon's distance for c5)
  const R = svR(t), d = R * (6371 + svAlt(t)) / 6371, moon = R * (6371 + 384400) / 6371;
  const u = ease(t, cue('c4', 1), 2.2);
  return d * Math.pow(moon / d, u);
}
function sceneC(t) {
  const a = Math.min(fade(t, S('c1'), 0.6), fadeOut(t, S('c6'), 0.5));
  if (a <= 0) return;
  // the satellite of the side view looks away from the globe panel: to the right in Hebrew, to the left in English (the view has no east or west)
  const R = svR(t), dist = svDist(t), cx = SV[0], cy = SV[1], sd = HE ? 1 : -1, ang = HE ? 0 : Math.PI;
  grp(a, () => {
    kickerLine(t);
    const half = fade(t, cue('c4', 0) + 0.4, 0.5), pulse = 1 + 0.6 * window01(t, cue('c5', 1), cue('c5', 1) + 1.4, 0.3, 0.6);
    const fp = footprintSide(cx, cy, R, dist, ang, { cap: fade(t, cue('c1', 1), 0.6), lines: 1, sat: dist < (HE ? W - cx : cx) + 20 ? 1 : 0, half: half * pulse, right: fade(t, cue('c4', 0), 0.4), dots: fade(t, cue('c4', 0), 0.4) });
    if (half > 0) grp(half, () => text(T('half the globe'), cx, cy - R - 40, C.muted, F.UI(18, 700)));
    // the label of the cap
    const lc = window01(t, cue('c1', 1) + 0.3, S('c3'), 0.4, 0.4);
    if (lc > 0) grp(lc, () => { const p = [cx + sd * R * 0.94, cy - R * 0.34]; line(p[0], p[1], p[0] + sd * 60, p[1] - 90, hx(C.c, 'aa'), 1.4); tagPad('footprint', p[0] + sd * 60, p[1] - 106, C.c, F.UI(22, 800)); });
    // c5: the Moon at the frame's edge
    const mo = fade(t, cue('c5', 0), 0.5);
    if (mo > 0) grp(mo, () => { moonIcon(HE ? W - 32 : 32, cy, 14); });
    const ch = pop(t, cue('c5', 1), 0.45);
    popAt(ch, cx, cy + R + 70, () => iconChip('always less than half', cx, cy + R + 70 > 520 ? 520 : cy + R + 70, C.star, null, { font: F.UI(24, 800), stroke: C.star }));
    // the readout of the percentage
    const h = svAlt(t);
    let lbl = kmLbl(h), pct = Math.round(100 * (1 - 6371 / (6371 + h)) / 2), ra = fade(t, cue('c2', 1), 0.4) * fadeOut(t, cue('c4', 1) - 0.2, 0.3);
    if (h < 430) lbl = T('420 km');
    if (ra > 0) grp(ra, () => readout(lbl, pct + '%', GP[0], 506, C.c, 240));
    const rm = fade(t, cue('c5', 0), 0.4);
    if (rm > 0) grp(rm, () => readout(T('from the Moon · 384,400 km'), '49%', GP[0], 506, C.c, 280));
    // the globe seen from above the satellite
    globePanel(t);
  });
}
function kickerLine(t) {
  const k1 = window01(t, cue('c1', 0), S('c6') + 0.2, 0.4, 0.4);
  if (k1 > 0) grp(k1, () => kicker(T('WHAT ALTITUDE GIVES'), 640, 64, C.c));
}
function dest(lat, lon, brg, d) {                          // the point at central angle d (rad) from (lat, lon), bearing brg (deg)
  const p1 = lat * D2R, l1 = lon * D2R, b = brg * D2R;
  const p2 = Math.asin(Math.sin(p1) * Math.cos(d) + Math.cos(p1) * Math.sin(d) * Math.cos(b));
  const l2 = l1 + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(p1), Math.cos(d) - Math.sin(p1) * Math.sin(p2));
  return [p2 / D2R, l2 / D2R];
}
function globePanel(t) {
  const a = fade(t, S('c2') + 0.2, 0.6);
  if (a <= 0) return;
  const h = t > cue('c4', 1) ? mixN(H_GEO, 384400, ease(t, cue('c4', 1), 2.2)) : svAlt(t), lam = Math.acos(6371 / (6371 + h)), deg = lam / D2R;
  grp(a, () => {
    text(T('seen from above the satellite'), GP[0], 110, C.ink2, F.UI(20, 700));
    const G = globe(GP[0], GP[1], 140, { lat0: 32, lon0: 35 });
    const cp = fade(t, cue('c2', 0), 0.6);
    if (cp > 0) grp(cp, () => G.cap(32, 35, deg, rgba(C.c, 0.22), C.c, 2.4));
    G.dot(32, 35, 1, 4, C.star);
    const dm = window01(t, cue('c2', 0) + 0.5, S('c3') + 0.3, 0.5, 0.4);
    if (dm > 0) {
      const e = dest(32, 35, 200, lam), P0 = G.P(32, 35), P1 = G.P(e[0], e[1]);
      grp(dm, () => { dim(P0.x, P0.y, P1.x, P1.y, smooth(t, cue('c2', 0) + 0.5, 0.6), null); line((P0.x + P1.x) / 2, (P0.y + P1.y) / 2 + 4, GP[0], GP[1] + 150, hx(C.text, '66'), 1.2); tagPad('radius about 2,250 km', GP[0], GP[1] + 164, C.text, F.SN(18)); });
    }
  });
}
function sceneC6(t) {                                     // to scale: R = 100 px for 6,371 km; the site on top, its horizon, a low and a high pass
  const a = Math.min(fade(t, S('c6'), 0.6), fadeOut(t, S('T3'), 0.5));
  if (a <= 0) return;
  const R = 100, c = [640, 548], top = [c[0], c[1] - R], kz = R / 6371, rl = R + 420 * kz, rh = R + 20200 * kz;
  const l0 = Math.acos(R / rl), h0 = Math.acos(R / rh), sd = HE ? 1 : -1, P = (r, th) => [c[0] + r * Math.cos(th), c[1] - r * Math.sin(th)];
  const arcP = (r, th0, th1, col, w) => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(c[0], c[1], r, -th0, -th1, th1 < th0 ? false : true); ctx.stroke(); ctx.restore(); };
  grp(a, () => {
    kicker(T('AND TIME'), 640, 64, C.c);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 604); ctx.clip();
    circle(c[0], c[1], rh, rgba(C.a, 0.3), 1.2, [4, 6]);
    earth(c[0], c[1], R);
    ctx.restore();
    line(top[0] - 520, top[1], top[0] + 520, top[1], rgba(C.text, 0.55), 1.6);               // the site's horizon
    text(T("the site's horizon"), X(200), top[1] - 16, C.muted, F.UI(17, 700));
    stick(top[0], top[1]);
    // the low satellite: one lap in 1.5 s x 360 / (2 x l0), so it crosses the site's sky in 1.5 s from the cue; dim while below the horizon
    const wl = 2 * l0 / 1.5, thL = Math.PI / 2 + l0 - wl * (t - cue('c6', 1));
    const u = clamp((t - cue('c6', 1)) / 1.5);
    if (u > 0) arcP(rl, Math.PI / 2 + l0, Math.PI / 2 + l0 - 2 * l0 * u, C.star, 4);
    { const q = P(rl, thL), up = t > cue('c6', 1) && t < cue('c6', 1) + 1.5; if (up) sat(q[0], q[1], 0.8); else if (q[1] < 598) dot(q[0], q[1], 3.2, rgba(C.star, 0.55)); }
    // the high satellite, at the same scale of time (period 11:58 h against 93 min): it rises at the cue + 1.6 s and creeps on
    const wh = wl * 93 / 718, t1 = cue('c6', 1) + 1.6, thH = Math.PI / 2 + h0 - wh * (t - t1), hv = fade(t, t1, 0.5);
    if (hv > 0) grp(hv, () => arcP(rh, Math.PI / 2 + h0, Math.PI / 2 - h0, rgba(C.a, 0.3), 5));
    if (t > t1) arcP(rh, Math.PI / 2 + h0, thH, C.a, 5);
    { const q = P(rh, thH); if (q[1] < 604) { if (t > t1) orbDot(q[0], q[1], C.a, 6); else dot(q[0], q[1], 4, rgba(C.a, 0.6)); } }
    // the chips
    const p1 = pop(t, cue('c6', 1) + 0.3, 0.4), p2 = pop(t, cue('c6', 2), 0.4), lx = 640 + sd * 200, hx0 = 640 - sd * 360;
    popAt(p1, lx, 392, () => { line(lx - sd * 60, 400, top[0] + sd * 22, top[1] - 12, hx(C.star, '88'), 1.2); clockChip('about 10 min', lx, 392, C.star, (t - cue('c6', 1)) * 0.4, 'center'); text(T('from 420 km'), lx, 428, C.muted, F.SN(16)); });
    popAt(p2, hx0, 214, () => { clockChip('hours', hx0, 214, C.a, (t - cue('c6', 2)) * 0.06, 'center'); text(T('from 20,200 km'), hx0, 250, C.muted, F.SN(16)); });
  });
}
function kmLbl(km) { return unitStr(Math.abs(km - H_GEO) < 20 ? '35,786' : K4.fmt(Math.round(km / 10) * 10), 'km'); }
// the ruler strip during C: a gold mark at the side view's altitude
function stripMark(t) {
  const a = Math.min(fade(t, S('c1'), 0.5), fadeOut(t, S('c6'), 0.4), fadeOut(t, cue('c4', 1), 0.4));
  if (a <= 0) return;
  grp(a, () => { const x = XR(svAlt(t)); dot(x, rulerY(t), 6, C.star); circle(x, rulerY(t), 6, C.starHot, 1.5); });
}

/* ------------------------------------------------------------------ D: distance */
function sceneD1(t) {
  const k = window01(t, cue('d1', 1), S('d3'), 0.4, 0.4);
  if (k > 0) grp(k, () => kicker(T('WHAT ALTITUDE COSTS'), 640, 64, C.d));
  const d = window01(t, cue('d1', 2), S('d2') + 0.4, 0.5, 0.4);
  if (d > 0) grp(d, () => { dim(XR(0), 372, XR(H_GEO), 372, smooth(t, cue('d1', 2), 0.8), null, 0, 0, 'center', F.SN(20), C.d); tagPad('distance', (XR(0) + XR(H_GEO)) / 2, 372, C.d, F.UI(26, 800)); });
}
function sceneD2(t) {                                     // the camera's picture under the ruler; it coarsens as the satellite climbs
  const a = window01(t, S('d2') + 0.1, S('d3') + 0.4, 0.5, 0.5);
  if (a <= 0) return;
  const slide = ease(t, cue('d2', 0) + 2.2, 1.8), km = mixN(500, H_GEO, slide), ts = 196, tx = 790, ty = 398;
  const blocks = Math.max(3, Math.round(128000 / km));
  grp(a, () => {
    // the camera satellite on the ruler and its line of sight to the picture
    sat(XR(km), 320, 1); line(XR(km), 330, tx + ts / 2, ty - 26, hx(C.star, '55'), 1.2, [4, 5]);
    tagPad(kmLbl(km), XR(km), 282, C.star, F.SN(18));
    text(T('what the camera sees'), tx + ts / 2, ty - 14, C.ink2, F.UI(19, 700));
    sceneTile('lot', tx, ty, ts, { blocks: slide > 0.002 ? blocks : 0 });
    // counting the cars while the picture is sharp
    const cars = lotCars(), n = Math.floor(cars.length * lin(t, cue('d2', 0), 1.6)), ca = fadeOut(t, cue('d2', 0) + 2.2, 0.4);
    if (n > 0 && ca > 0) grp(ca, () => {
      for (let i = 0; i < n; i++) { const c = cars[i], q = ts / 128; circle(tx + (c[0] + c[2] / 2) * q, ty + (c[1] + c[3] / 2) * q, 3, C.star, 1.3); }
      numChip(T('cars:') + ' ' + n, tx - 24, ty + 60, C.star, 'right');
    });
    const pc = pop(t, cue('d2', 1), 0.45);
    popAt(pc, tx - 24, ty + 136, () => numChip(T('pixel ≈ 36 m'), tx - 24, ty + 136, C.d, 'right'));
  });
}
function lawCard(t) {
  const a = Math.max(window01(t, S('d3'), S('d4') + 0.3, 0.5, 0.4), window01(t, S('d5'), S('T4') + 0.3, 0.5, 0.5));
  if (a <= 0) return;
  const c = CARD, rows = [['coarser detail', '×10', 1], ['weaker signal', '×100', 2], ['longer delay', '×10', 1]], cs = [cue('d3', 0), cue('d3', 1), cue('d3', 2)];
  grp(a, () => {
    card(c.x, c.y, c.w, c.h, C.line, 'f2');
    runText([['distance', C.text, F.UI(34, 800)], ['×10', C.d, F.SN(34)]], 640, c.y + 46, F.UI(34, 800), 'center');
    rows.forEach(([lbl, f, lg], i) => {
      const y = c.y + 136 + 96 * i, on = t > S('d5') ? 1 : fade(t, cs[i], 0.4); if (on <= 0) return;
      const comp = i < 2 ? ease(t, cue('d5', 0) + 0.2 * i, 0.8) : 0, hold = i === 2 ? fade(t, cue('d5', 1), 0.4) : 0;
      grp(on, () => {
        runText([[lbl, C.text], [f, C.d, F.SN(26)]], X(c.x + 36), y, F.UI(26, 700), 'start');
        const px = X(c.x + (HE ? 330 : 352));            // English labels run a little longer
        if (i === 0) { const g = ease(t, cs[0] + 0.1, 0.6), s = 8 + 52 * g; ctx.save(); ctx.fillStyle = rgba(C.d, 0.55); ctx.fillRect(px - s / 2, y - s / 2, s, s); ctx.strokeStyle = C.d; ctx.strokeRect(px - s / 2, y - s / 2, s, s); ctx.restore(); }
        if (i === 1) { const g = ease(t, cs[1] + 0.1, 0.6); for (let q = 0; q < 100; q++) { const gx = px - 40 + (q % 10) * 8, gy = y - 40 + Math.floor(q / 10) * 8; ctx.fillStyle = q === 44 ? C.star : rgba(C.text, 0.12 * g); ctx.fillRect(gx, gy, 7, 7); } }
        if (i === 2) { const g = ease(t, cs[2] + 0.1, 0.6), L = 70 * g, u = ((t - cs[2]) * 0.6) % 1; line(px - 35, y, px - 35 + L, y, C.ink2, 2); if (g > 0.9) dot(px - 35 + L * u, y, 4, C.d); }
        // the bar: its length grows to the factor (log scale); d5 halves the first two
        const L0 = 170 * lg * ease(t, cs[i] + 0.2, 0.8) * (1 - 0.5 * comp), bx = X(c.x + (HE ? 410 : 430));
        ctx.save(); ctx.fillStyle = comp > 0.5 ? rgba(C.c, 0.8) : rgba(C.d, 0.7); rrect(HE ? bx - L0 : bx, y - 11, L0, 22, 6); ctx.fill();
        if (hold > 0) { ctx.strokeStyle = C.d; ctx.lineWidth = 3 * hold; rrect(HE ? bx - L0 - 4 : bx - 4, y - 15, L0 + 8, 30, 8); ctx.stroke(); }
        ctx.restore();
        if (comp > 0) grp(comp, () => { const gx = HE ? bx - L0 - 34 : bx + L0 + 34; if (i === 0) cameraIcon(gx, y, 1.1, C.c); else dishIcon(gx, y + 18, -Math.PI / 2, 0.75, '#bfeedd'); });
      });
    });
    const la = fade(t, cue('d5', 2), 0.5);
    if (la > 0) grp(la, () => { const y = c.y + c.h - 36; lockIcon(X(c.x + 48), y, 1.1, 0, C.d); runText([['c = 300,000', C.text, F.SN(24)], ['km/s', C.text]], X(c.x + 76), y, F.UI(24, 700), 'start'); });
  });
}
function pulses(t) {
  const a = window01(t, S('d4') + 0.2, S('d5') + 0.3, 0.4, 0.4);
  if (a <= 0) return;
  const t0 = S('d4') + 0.6, t1 = cue('d4', 1), x0 = XR(0), xN = XR(550), xF = XR(H_GEO), v = (xF - x0) / (t1 - t0), yN = 296, yF = 346;
  grp(a, () => {
    line(x0, yN, xN, yN, rgba(C.star, 0.5), 1.4); line(x0, yF, xF, yF, rgba(C.star, 0.5), 1.4);
    orbDot(xN, yN, C.c, 5); orbDot(xF, yF, C.b, 6);
    const pN = Math.min(xN, x0 + v * Math.max(0, t - t0)), pF = Math.min(xF, x0 + v * Math.max(0, t - t0));
    if (t > t0) { dot(pN, yN, 4.5, C.starHot); dot(pF, yF, 4.5, C.starHot); line(Math.max(x0, pF - 40), yF, pF, yF, C.star, 3); }
    const c1 = pop(t, cue('d4', 0), 0.45), c2 = pop(t, cue('d4', 1), 0.45);
    popAt(c1, 470, 232, () => { line(xN, yN - 6, 430, 252, hx(C.star, '77'), 1.2); numChip(T('1.8 ms'), 520, 232, C.c); });
    popAt(c2, xF - 110, 410, () => numChip(T('119 ms'), xF - 110, 410, C.b));
  });
}

/* ------------------------------------------------------------------ E: four families, takeaways, next */
const FAM = [['LEO · low orbit · up to 2,000 km', C.c], ['MEO · medium orbit · 2,000 to 35,786 km', C.a], ['GEO · geostationary orbit · 35,786 km', C.b], ['HEO · highly elliptical orbit', C.e]];   // T() when drawn
function legend(t) {
  const a = window01(t, S('e1') + 0.2, S('e6') + 0.3, 0.4, 0.4);
  if (a <= 0) return;
  const starts = [cue('e2', 0), cue('e3', 0), cue('e4', 0), cue('e5', 0)], x0 = X(470);
  grp(a, () => FAM.forEach(([s, col], i) => {
    const y = 92 + 36 * i, slot = fade(t, cue('e1', 0) + 0.12 * i, 0.3), on = fade(t, starts[i], 0.4);
    grp(slot, () => { ctx.save(); ctx.fillStyle = rgba(C.panel, 0.85); rrect(HE ? x0 - 470 : x0, y - 15, 470, 30, 8); ctx.fill(); ctx.restore(); });
    grp(on, () => { dot(HE ? x0 - 16 : x0 + 16, y, 6, col); text(T(s), HE ? x0 - 32 : x0 + 32, y + 1, col, F.UI(19, 700), AL('left')); });
  }));
}
function zoomInset(t) {                                    // e2: the first 2,000 km magnified
  const a = window01(t, cue('e2', 0) + 0.3, S('e4') + 0.2, 0.5, 0.5);
  if (a <= 0) return;
  const x0 = 380, x1 = 1100, y = 470, Xk = (km) => x0 + (x1 - x0) * km / 2000;
  grp(a, () => {
    line(XR(0), 330, x0, y - 40, hx(C.c, '55'), 1, [3, 4]); line(XR(2000), 330, x1, y - 40, hx(C.c, '55'), 1, [3, 4]);
    ctx.save(); ctx.fillStyle = rgba(C.c, 0.16); ctx.fillRect(x0, y - 16, x1 - x0, 32); ctx.strokeStyle = hx(C.c, 'aa'); ctx.strokeRect(x0, y - 16, x1 - x0, 32); ctx.restore();
    for (let km = 0; km <= 2000; km += 500) { line(Xk(km), y + 16, Xk(km), y + 24, C.muted, 1.4); text(K4.fmt(km), Xk(km), y + 38, C.muted, F.SN(14)); }
    [['space station · 420', 420, cue('e2', 1), -1, -70], ['imaging satellite · 786', 786, cue('e2', 2), -1, 90], ['internet network · about 480', 480, cue('e2', 3), 1, 30]].forEach(([s, km, t0, side, dx]) => {
      const p = fade(t, t0, 0.35); if (p <= 0) return;
      grp(p, () => { line(Xk(km), y - 16, Xk(km), y + 16, C.star, 3); line(Xk(km), y + side * 16, Xk(km) + dx * 0.7, y + side * 38, hx(C.star, '99'), 1.2); tagPad(s, Xk(km) + dx, y + side * 50, C.star, F.UI(17, 700)); });
    });
  });
}
function familyMarks(t) {
  const cy = 320;
  // e1: a gold sweep along the ruler; the two borders (2,000 km and the far ring) flash as it passes
  const sw = lin(t, S('e1') + 0.3, 1.8), swA = fadeOut(t, S('e1') + 2.2, 0.5);
  if (sw > 0 && swA > 0) grp(swA, () => {
    const xe = mixN(XR(0), XR(40000), sw); partLine(XR(0), cy, XR(40000), cy, sw, C.star, 3); dot(xe, cy, 5, C.starHot);
    [[2000, C.c], [H_GEO, C.b]].forEach(([km, col]) => { const f = clamp(1 - Math.abs(xe - XR(km)) / 90); if (xe > XR(km) - 90) grp(Math.max(f, 0.35), () => { line(XR(km), cy - 26, XR(km), cy + 26, col, 4); }); });
  });
  // e3: GPS and Galileo ticks
  const nv = window01(t, cue('e3', 1), S('e6') + 0.2, 0.4, 0.4);
  if (nv > 0) grp(nv, () => {
    line(XR(20200), cy - 10, XR(20200), cy + 10, C.a, 3); tagPad('navigation · 20,200', XR(20200), cy - 36, C.a, F.UI(18, 700));
    line(XR(23222), cy - 10, XR(23222), cy + 10, C.a, 3); tagPad('navigation · 23,222', XR(23222) + 30, cy - 70, C.a, F.UI(18, 700));
  });
  // e4: a bright point runs once along the ring's visible arc
  const u = lin(t, cue('e4', 1) + 0.2, 1.6);
  if (u > 0 && u < 1) { const th = (u - 0.5) * 2 * 0.34; dot(RC[0] + R_GEO_PX * Math.cos(th), cy - R_GEO_PX * Math.sin(th), 6, C.starHot); }
  // e5: one lap on the ellipse, flashes where it crosses the shell edge and the far ring
  const lap = lin(t, cue('e5', 2), E('e5') - cue('e5', 2) - 0.3);
  if (lap > 0 && lap < 1) {
    const rp = 6371 + 600, ra = 6371 + 39767, A = (rp + ra) / 2, e = (ra - rp) / (ra + rp), Mm = 2 * Math.PI * lap + Math.PI;
    const E2 = K4.kepler(Mm, e), q = K4.ellPoint(A, e, E2), x = RC[0] - q[0] * RK, y = cy - q[1] * RK, r = Math.hypot(q[0], q[1]);
    if (y > 0 && y < 604) sat(x, y, 1);
    [6371 + 2000, 6371 + H_GEO].forEach((rc) => {
      const d = Math.abs(r - rc) * RK;
      if (d < 26) { const fl = 1 - d / 26; ctx.save(); ctx.globalAlpha *= fl; circle(x, y, 10 + 14 * fl, C.starHot, 2.5); ctx.restore(); }
    });
  }
}
function takeawayItems() {
  return [
    (x, y) => {
      const w = itemText('Altitude is a deal', x, y - 22, C.text, 30);
      dealScale(HE ? x - w - 60 : x + w + 60, y - 30, { s: 0.2, text: false, givesA: 1, costsA: 1 });
      const t = TNOW, up = fade(t, cue('e7', 0), 0.4), dn = fade(t, cue('e7', 1), 0.4), f = F.UI(24, 700);
      let cx = x;
      grp(up, () => { arrow(cx + (HE ? -8 : 8), y + 38, cx + (HE ? -8 : 8), y + 14, C.c, 3); text(T('coverage and time'), cx + (HE ? -24 : 24), y + 26, C.c, f, AL('left')); });
      cx = cx + (HE ? -1 : 1) * (measure(T('coverage and time'), f) + 70);
      grp(dn, () => { arrow(cx + (HE ? -8 : 8), y + 14, cx + (HE ? -8 : 8), y + 38, C.c, 3); text(T('detail, signal, short delay'), cx + (HE ? -24 : 24), y + 26, C.c, f, AL('left')); });
    },
    (x, y) => {
      const ex = HE ? x - 34 : x + 34; footprintSide(ex, y, 22, 54, 0, { cap: 1, lines: 0.8, half: 1, sat: 0 });
      runText([['3% · 42% · less than half', C.text]], HE ? x - 100 : x + 100, y - 14, F.UI(28, 700), 'start');
      const p = fade(TNOW, cue('e8', 1), 0.4);
      grp(p, () => runText([['detail', C.d], ['×10', C.d, F.SN(24)], ['·', C.muted], ['signal', C.d], ['×100', C.d, F.SN(24)]], HE ? x - 100 : x + 100, y + 30, F.UI(24, 700), 'start'));
    },
    (x, y) => {
      const L = 300, x0 = HE ? x - L : x, k = L / 40000, Xm = (km) => x0 + km * k, yy = y - 4;
      ctx.save(); ctx.fillStyle = rgba(C.c, 0.55); ctx.fillRect(Xm(0), yy - 9, 2000 * k, 18); ctx.fillStyle = rgba(C.a, 0.25); ctx.fillRect(Xm(2000), yy - 9, (H_GEO - 2000) * k, 18); ctx.restore();
      line(Xm(H_GEO), yy - 14, Xm(H_GEO), yy + 14, C.b, 3.5); line(Xm(0), yy, Xm(40000), yy, C.muted, 1.4);
      text('LEO', Xm(1000), yy + 30, C.c, F.SN(18)); text('MEO', Xm(17000), yy + 30, C.a, F.SN(18)); text('GEO', Xm(H_GEO), yy + 30, C.b, F.SN(18));
      const p = fade(TNOW, cue('e9', 1), 0.4);
      grp(p, () => { ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.ellipse(Xm(20000), yy, 165, 34, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); text('HEO', Xm(20000), yy - 48, C.e, F.SN(18)); });
      runText([['three by altitude, one by shape', C.text]], HE ? x - L - 40 : x + L + 40, yy, F.UI(24, 700), 'start');
    }
  ];
}
let TNOW = 0;
function sceneE10(t) {
  if (t < S('e10')) return;
  const cy = 320;
  const br = fade(t, cue('e10', 0), 0.5);
  if (br > 0) grp(br, () => {
    [[0, 2000, C.c], [2000, H_GEO, C.a]].forEach(([a, b, col], i) => {
      const x0 = XR(a) + 2, x1 = XR(b) - 2, y = cy + 40 + i * 0;
      line(x0, y, x1, y, col, 2.4); line(x0, y - 8, x0, y + 2, col, 2.4); line(x1, y - 8, x1, y + 2, col, 2.4);
    });
    tagPad('thousands of km', XR(18000), cy + 66, C.a, F.UI(20, 800));
    line(XR(1000), cy + 44, 388, cy + 104, hx(C.c, '99'), 1.2); tagPad('thousands of km', 400, cy + 120, C.c, F.UI(20, 800));
  });
  const one = fade(t, cue('e10', 1), 0.4);
  if (one > 0) grp(one, () => { line(XR(H_GEO), cy - 30, XR(H_GEO), cy + 30, C.b, 4); text('35,786', XR(H_GEO) - 26, cy - 70, C.b, F.NUM(64), 'right'); });
  const q = pop(t, cue('e10', 2), 0.5);
  if (q.on) popAt(q, XR(H_GEO) - 96, 150, () => qMark(XR(H_GEO) - 96, 150, 100, C.star));
  nextUp(t, cue('e10', 3), 'NEXT TOPIC', 'Geosynchronous and geostationary orbits', 500);
}

/* ------------------------------------------------------------------ the video */
window.VIDEO = makeVideo({
  init: () => {
    setup();
    TAGS.push([S('b1') + 0.4, S('c1'), ['altitude to scale']]);
    TAGS.push([S('c1') + 0.3, S('T3'), ['distances to scale']]);
    TAGS.push([S('T3') + 0.3, S('e6') + 0.3, ['altitude to scale']]);
    TAGS.push([S('e10') + 0.4, DUR, ['altitude to scale']]);
  },
  scenes: (t) => {
    TNOW = t;
    topicTitle(t, S('S0'), E('s1'), 'CHAPTER 4 · TOPIC 1 · SUMMARY', 'Orbits by altitude', 'What does altitude buy, and what does it cost?');
    sceneA(t);
    ruler(t);
    sceneB(t);
    stripMark(t); sceneC(t); sceneC6(t);
    sceneD1(t); sceneD2(t); pulses(t); lawCard(t);
    legend(t); zoomInset(t); if (t > S('e1') && t < S('e6') + 0.5) grp(fadeOut(t, S('e6'), 0.4), () => familyMarks(t));
    takeaways(t, S('e6'), S('e10') + 0.3, takeawayItems(), [S('e7'), S('e8'), S('e9')]);
    sceneE10(t);
  }
});
