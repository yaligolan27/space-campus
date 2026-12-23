/* Apollo chapter 3 summary video, "From the orbit to the pass table" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch03_summary_script.py; storyboard: courses/apollo/chapters/03-ground-track-and-passes/
   videos/plan.md, section 5.7 (English terms: section 8.3). Timeline: courses/apollo/chapters/03-ground-track-and-passes/videos/
   summary/timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js, the chapter library sims/00-shared.js and ch03_kit.js. Every top-level name here starts with
   "sm" (all scene files share one global scope).
   Scenes: S the question of the chapter and the evening sky of the opening video (folded into a small picture at [Now]) ·
   A to D one picture that grows: a list of five steps on the reading side and, in the other two thirds, a main picture per step:
   the globe with the station's ring and the observer (32° N, 35° E), the wave on the map and the band of ±51.6°; the Earth turning
   under the ring, the shift of 23° a lap, a day of laps (15.5), the two laps near the observer; the line of sight, the side view
   (5°, 1,760 km), the green circle and three chords; the 24-hour strip (five passes, two series, up to about 8 min, about half an
   hour, silence more than 97 %); the strip copied day after day (24 min earlier), the 60-day plot and its periods, the twilight
   window · E the five steps as a chain; three strips (space station, GPS, geostationary) · F the assumptions; prediction software
   and its pass table (poster: f2 at 0.95); the two series in it · G the question turned around, three orbits, the next chapter.
   The example day is the one of ch03_t4.js (the station's orbit with its northbound equator crossing at 120° E at 0:00: five
   passes over 32° N, 35° E at 6.3, 7.9, 9.6 h heading north and 14.4, 16.0 h heading south). The pass table of f2 is another
   day of the same model (crossing at 30° W, minimum elevation 5°, times to the second), marked "example".
   Maps, globes, the sky, side views and time axes are diagrams (not mirrored); the step list, the chain, chips, cards and the
   order of words follow the reading order (X() / RX() / AL()). */
'use strict';
Object.assign(DICT, {
  'CHAPTER 3 · SUMMARY': 'פרק 3 · סיכום', 'When does the satellite pass over me,': 'מתי הלוויין עובר מעליי,', 'and for how long?': 'ולכמה זמן?',
  'space station': 'תחנת החלל', 'observer · latitude 32°': 'צופה · קו רוחב 32°', 'observer': 'צופה',
  'track and inclination': 'עקבה ונטייה', 'westward shift': 'הזזה מערבה', 'coverage': 'תחום', 'passes': 'חליפות', 'light': 'אור',
  '51.6° north': '51.6° צפון', '51.6° south': '51.6° דרום', 'latitude 32°': 'קו רוחב 32°',
  'twice a day': 'פעמיים ביממה', 'heading north': 'בדרכו צפונה', 'heading south': 'בדרכו דרומה',
  'line of sight': 'קו ראייה', 'horizon': 'אופק', 'sub-satellite point': 'נקודת תת-הלוויין', '420 km': '420 ק״מ', '1,760 km': '1,760 ק״מ',
  'hours of the day': 'שעות היממה', 'passes a day': 'חליפות ביממה', 'contact': 'קשר', '≈ half an hour': '≈ חצי שעה', 'two series': 'שתי סדרות',
  'up to ≈ 8 min': 'עד ≈ 8 דקות', 'silence: more than 97%': 'דממה: יותר מ-97%',
  '24 min a day': '24 דקות ביום', 'days': 'ימים', 'local time': 'שעה מקומית', 'peak light period': 'תקופת שיא אור', 'dark period': 'תקופת חושך',
  'twilight window': 'חלון הדמדומים', 'dark ground': 'קרקע חשוכה', 'shadow': 'צל', 'sunlight': 'אור שמש', 'satellite lit': 'לוויין מואר',
  'around the observer, enlarged': 'סביב הצופה, בהגדלה', 'an hour after sunset': 'שעה אחרי השקיעה',
  'inclination': 'נטייה', 'shift': 'הזזה', 'one satellite · one place': 'לוויין אחד · מקום אחד', 'geostationary': 'גאוסטציונרי',
  'hours': 'שעות', 'never ends': 'לא נגמרת',
  'WHAT WE ASSUMED': 'מה הנחנו', 'circular orbit': 'מסלול מעגלי', 'smooth, round Earth': 'כדור ארץ חלק ועגול', 'horizon without mountains': 'אופק בלי הרים',
  'cylindrical shadow': 'צל בצורת גליל', "the plane's drift: taken as given": 'נדידת המישור: כעובדה',
  'by hand': 'ביד', 'prediction software': 'תוכנת חיזוי', 'latest orbit data': 'נתוני מסלול עדכניים', 'pass table': 'לוח חליפות',
  'start': 'התחלה', 'end': 'סיום', 'max elevation': 'גובה שיא', 'example': 'דוגמה', 'series': 'סדרה',
  'orbit': 'מסלול', 'passes and light': 'חליפות ואור', 'How do you choose an orbit for a mission?': 'איך בוחרים מסלול למשימה?',
  'NEXT CHAPTER · CHAPTER 4': 'הפרק הבא · פרק 4', 'Orbit types and matching them to a mission': 'סוגי מסלולים והתאמתם למשימה'
});
const smO = { T: T_ISS, inc: INC_ISS, lon0: 120 };          // the example day (as in ch03_t4.js)
const smOB = orbitOver(HERE[0], HERE[1], 420, INC_ISS);      // the evening sky of the opening video: an overhead pass, a low one later
let smDAY = [], smPS = [];
const smMR = () => HE ? 60 : 420;                           // the main picture: x from smMR() to smMR() + 800; the step list is on the reading side
const smMC = () => smMR() + 400;
const SM_YS = [130, 215, 300, 385, 470];
const SM_STEPS = ['track and inclination', 'westward shift', 'coverage', 'passes', 'light'];
const SM_CHAIN = ['inclination', 'shift', 'coverage', 'passes', 'light'];
const smNX = () => HE ? 1210 : 70, smTX = () => HE ? 1172 : 108;   // the number column and the start of the text of the step list
const smLaps = (n) => n + (HE ? ' הקפות' : ' laps');
const SM_NODE = 120, SM_RHO = 1.2;
const smRing = { T: 360, inc: INC_ISS, lon0: SM_NODE, rot: 0 };
function smPing(x, y, t, t0, col, r) { const u = lin(t, t0, 0.8); if (u <= 0 || u >= 1) return; circle(x, y, 8 + (r || 30) * u, rgba(col || C.star, 1 - u), 2.5); }
const smPart = (pts, p) => pts.slice(0, Math.max(0, Math.round((pts.length - 1) * clamp(p))) + 1);

/* ------------------------------------------------------------------ the step list (A to D) */
function smOn(i) { return [S('a2'), S('b1'), S('c1'), S('c4'), S('d1')][i]; }
function smDone(i) { return [cue('a3', 2) + 0.3, cue('b2', 3) + 0.5, cue('c3', 0) + 1.0, cue('c5', 0) + 0.4, cue('d3', 2) + 0.5][i]; }
function smSteps(t) {
  const a = fadeOut(t, S('T4') + 0.05, 0.5); if (a <= 0 || t < cue('a1', 1) - 0.2) return;
  grp(a, () => {
    const on = [0, 1, 2, 3, 4].find((i) => t >= smOn(i) - 0.05 && t < smDone(i));
    if (on !== undefined) {               // a soft panel behind the row that is on
      const y = SM_YS[on];
      grp(fade(t, smOn(on) - 0.05, 0.4) * fadeOut(t, smDone(on) - 0.1, 0.4), () => { ctx.save(); rrect(RX(30, 364), y - 30, 364, 60, 30); ctx.fillStyle = rgba(C.star, 0.08); ctx.fill(); ctx.restore(); });
    }
    stepList(t, { x: smNX(), tx: smTX(), ys: SM_YS, size: 24, r: 20, checks: false,
      items: SM_STEPS.map((s, i) => ({ text: s, textA: fade(t, smOn(i) - 0.1, 0.4) })),
      appear: SM_YS.map((y, i) => cue('a1', 1) - 0.1 + 0.15 * i),
      state: (i) => t < smOn(i) - 0.05 ? 0 : t < smDone(i) ? 1 : 2 });
    SM_STEPS.forEach((s, i) => {
      const p = pop(t, smDone(i), 0.4); if (!p.on) return;
      const w = measure(T(s), F.UI(24, 600)), x = smTX() + (HE ? -w - 24 : w + 24);
      popAt(p, x, SM_YS[i], () => checkMark(x, SM_YS[i], 0.9, C.ok));
    });
  });
}

/* ------------------------------------------------------------------ S: the question, the evening sky */
function smSceneS(t) {
  const s1 = S('s1'), s2 = S('s2'), c0 = cue('s2', 0), c1 = cue('s2', 1);
  const skyA = fade(t, s1 + 0.4, 1.6), f = smooth(t, c1 - 0.1, 0.9), out = fadeOut(t, S('a1') - 0.35, 0.4);
  const k = mixN(1, 0.24, f), tx = mixN(0, 640 - 640 * 0.24, f), ty = mixN(0, 44, f);
  if (skyA > 0 && out > 0) grp(skyA * out, () => {
    ctx.save();
    rrect(tx, ty, W * k, 600 * k, 16 * f); ctx.clip();
    ctx.translate(tx, ty); ctx.scale(k, k);
    if (f > 0) { ctx.fillStyle = rgba(C.sky, 0.9 * f); ctx.fillRect(0, 0, W, 600); }
    skyPanorama(t, { dusk: 1 - 0.6 * smooth(t, s1, DD('s1') + 1), glow: 0.6 });
    // the first pass, overhead; the clock; [didn't] the low pass an hour and a half later
    const u1 = smooth(t, s2 + 0.2, Math.max(1.5, c0 - s2 - 1.0));
    if (u1 > 0) {
      skyPath(smPS[0], u1, { col: rgba(C.you, 0.55) });
      const q = skyAt(smPS[0], u1); grp(window01(t, s2 + 0.15, c0 - 0.4, 0.3, 0.4), () => sat(q.x, q.y, 1));
    }
    const qc = skyAt(smPS[1], 0.5);
    grp(fade(t, c0 - 0.7, 0.4) * (1 - f), () => clockChip('+1:30', qc.x, qc.y - 70, C.star));
    const u2 = smooth(t, c0 - 0.1, 1.6);
    if (u2 > 0) {
      skyPath(smPS[1], u2, { col: rgba(C.you, 0.9), w: 2.5 });
      const q = skyAt(smPS[1], u2); grp(window01(t, c0 - 0.15, c0 + 1.7, 0.25, 0.4), () => sat(q.x, q.y, 1));
    }
    ctx.restore();
    if (f > 0) grp(f, () => { ctx.save(); rrect(tx, ty, W * k, 600 * k, 16); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); });
  });
  const pc = pop(t, c1 + 0.7, 0.4);
  if (out > 0) grp(out, () => popAt(pc, X(832), 116, () => checkMark(X(832), 116, 1.4, C.ok)));
  // the question card of the opening video
  const qa = window01(t, s1 + 0.05, s2 + 0.9, 0.5, 0.6);
  if (qa > 0) grp(qa, () => {
    ctx.fillStyle = rgba(C.sky, 0.5 * skyA); ctx.fillRect(0, 0, W, 600);
    kicker(T('CHAPTER 3 · SUMMARY'), 640, 214, C.a);
    grp(fade(t, s1 + 0.4, 0.5), () => text(T('When does the satellite pass over me,'), 640, 300, C.text, F.DISP(84)));
    grp(fade(t, s1 + 0.72 * (DD('s1') - 0.4), 0.5), () => text(T('and for how long?'), 640, 392, C.text, F.DISP(84)));
  });
}

/* ------------------------------------------------------------------ A: the globe, the ring, the observer, the tilted circle */
function smGlobeA(t) {
  const a1 = S('a1'), cg = cue('a2', 1), cw = cue('a2', 2);
  const mv = smooth(t, cw - 0.1, 0.9);
  const cx = mixN(smMC(), smMR() + (HE ? 610 : 190), mv), cy = mixN(320, 300, mv), Rg = mixN(190, 140, mv);
  const G = globe3(cx, cy, Rg, { lat0: 18, lon0: 70 }, { gridA: 0.8 });
  ringOn(G, INC_ISS, SM_NODE, SM_RHO, C.you, 2);
  // [ground] the satellite runs once round quickly and draws the tilted circle under it
  const pg = smooth(t, cg - 0.1, 1.5), u = -95 + 16 * (t - a1) + 360 * pg, ug = -95 + 16 * (cg - 0.1 - a1);
  if (pg > 0) { const pts = []; for (let v = 0; v <= 360 * pg; v += 3) pts.push(G3.sub(smRing, ug + v)); pts.push(G3.sub(smRing, ug + 360 * pg)); surfPath(G, pts, C.b, 3, 0.35); }
  const sp = G3.sub(smRing, u);
  if (pg > 0 && pg < 1) nadirOn(G, sp[0], sp[1], SM_RHO, C.a, 1);
  const SP = satOn(G, sp[0], sp[1], SM_RHO);
  grp(window01(t, a1 + 0.3, S('a2') + 0.4, 0.4, 0.4) * (SP.z >= 0 ? 1 : 0), () => chip(T('space station'), SP.x, SP.y - 30, C.you));
  // the observer; [does] the question between the ring and the observer
  const P = G.P(HERE[0], HERE[1], 1), pa = fade(t, cue('a1', 0) - 0.1, 0.4);
  if (pa > 0) {
    pinMark(P.x, P.y, C.c, null, pa);
    smPing(P.x, P.y - 22, t, cue('a1', 0) + 0.2, C.c, 26);
    grp(pa * fadeOut(t, cw - 0.3, 0.4), () => plate('observer · latitude 32°', P.x, P.y + 24, C.c, 18));
  }
  const qa = fade(t, cue('a2', 0) - 0.1, 0.35) * fadeOut(t, cw - 0.2, 0.4);
  if (qa > 0) {
    let best = null; ringPts(INC_ISS, SM_NODE).forEach((q) => { const r = G.P(q[0], q[1], SM_RHO); if (r.z >= 0) { const d = Math.hypot(r.x - P.x, r.y - P.y); if (!best || d < best.d) best = { x: r.x, y: r.y, d: d }; } });
    if (best) {
      const mx = (best.x + P.x) / 2, my = (best.y + P.y - 22) / 2;
      grp(qa, () => { line(P.x, P.y - 34, best.x, best.y, rgba(C.star, 0.45), 1.4, [3, 4]); dot(mx, my, 17, hx(C.panel, 'f0')); circle(mx, my, 17, C.star, 2); text('?', mx, my + 1, C.star, F.UI(24, 800)); });
    }
  }
}

/* ------------------------------------------------------------------ A, B: the flat map */
function smMapBox(t) {
  const g = smooth(t, S('a3') + 0.05, 1.1), s = { x: smMR() + (HE ? 30 : 370), y: 200, w: 400 }, f = { x: smMR() + 10, y: 100, w: 780 };
  return { x: mixN(s.x, f.x, g), y: mixN(s.y, f.y, g), w: mixN(s.w, f.w, g) };
}
function smTurnGlobe(t, gx, gy) {        // b1: a small globe turning under the fixed ring
  const spin = 55 * Math.max(0, t - cue('b1', 0) + 0.2);
  dot(gx, gy, 76, hx(C.sky, 'ee')); circle(gx, gy, 76, C.hair2, 1);
  const G = globe3(gx, gy, 50, { lat0: 20, lon0: 35 - spin }, { gridA: 1 });
  ringOn(G, INC_ISS, 35 - spin - 110, 1.32, C.you, 2.2, 0.3);      // fixed in space: its node turns with the view
  const a0 = Math.PI * 0.66, a1 = Math.PI * 0.34;                    // an arrow under the globe: the Earth turns eastward
  ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(gx, gy, 62, a0, a1, true); ctx.stroke(); ctx.restore();
  const e = [gx + 62 * Math.cos(a1), gy + 62 * Math.sin(a1)]; G3.head(ctx, e[0], e[1], a1 - Math.PI / 2, C.a, 10);
}
function smMapW(t) {
  const b = smMapBox(t), h = b.w / 2, cw = cue('a2', 2), a3 = S('a3'), b1 = S('b1'), b2 = S('b2');
  const M = worldMap(b.x, b.y, b.w, h, { landA: 0.6 });
  const X0 = M.X(HERE[1]), Y0 = M.Y(HERE[0]);
  // a3: the band of ±51.6°, its dashed limits, the labels, the line of latitude 32
  const bandA = fade(t, cue('a3', 1) - 0.1, 0.5), glow = window01(t, cue('a3', 1) - 0.1, cue('a3', 1) + 1.8, 0.3, 0.6);
  if (bandA > 0) latBand(M, INC_ISS, C.a, 0.07 * bandA + 0.08 * glow);
  const limA = fade(t, cue('a3', 0) - 0.1, 0.4);
  if (limA > 0) {
    latLine(M, INC_ISS, bandA > 0 ? '51.6° north' : null, C.a, 'right', limA);
    latLine(M, -INC_ISS, bandA > 0 ? '51.6° south' : null, C.a, 'right', limA);
  }
  // the wave: the tilted circle of the globe unrolled (an Earth that does not turn), then the real lap 1 (b1)
  const still = stillTrack(INC_ISS, SM_NODE).pts, pw = smooth(t, cw + 0.4, 1.2), rA = fade(t, b1, 0.6);
  if (pw > 0 && rA < 1) grp(1 - rA, () => M.track(smPart(still, pw), C.b, 2.6));
  if (rA > 0) grp(rA, () => trackOn(M, smO, 0, T_ISS, 1, rgba(C.b, t > cue('b1', 1) ? 0.55 : 1), 2.6));
  // the crests touch the limits
  const crest = (lat, lon, t0) => smPing(M.X(G3.wrap(lon)), M.Y(lat), t, t0, C.a, 24);
  crest(INC_ISS, SM_NODE + 90, cue('a3', 1) + 1.0); crest(-INC_ISS, SM_NODE + 270, cue('a3', 1) + 2.2);
  const l32 = fade(t, cue('a3', 2) - 0.1, 0.4);
  if (l32 > 0) latLine(M, HERE[0], 'latitude 32°', C.c, 'left', l32);
  // the observer
  pinMark(X0, Y0, C.c, null, fade(t, cw + 0.6, 0.4));
  smPing(X0, Y0 - 22, t, cue('a3', 2), C.c, 30); smPing(X0, Y0 - 22, t, cue('b2', 1), C.c, 30);
  // b1 [shifts]: lap 2, west of lap 1, and the arrow of 23°
  const p2 = smooth(t, cue('b1', 1) - 0.1, 1.4);
  if (p2 > 0) {
    const e = trackOn(M, smO, T_ISS, 2 * T_ISS, p2, C.b, 2.6); if (p2 < 1 && e) subDot(M.X(e[1]), M.Y(e[0]));
    const l1 = G3.wrap(smO.lon0), l2 = G3.wrap(smO.lon0 - G3.ROT * T_ISS), y = M.Y(0) + 16;
    grp(fade(t, cue('b1', 1) + 0.2, 0.4), () => { arrowP(M.X(l1), y, M.X(l2), y, smooth(t, cue('b1', 1) + 0.2, 0.5), C.star, 3); plate('23°', (M.X(l1) + M.X(l2)) / 2, y + 22, C.star, 20); });
  }
  // b2: the whole day of laps; the counter
  const tA = b2 + 0.2, tS = cue('b2', 0), dayP = (t < tS - 0.1) ? 2 * T_ISS + (t - tA) * T_ISS / 1.3 : 2 * T_ISS + (tS - 0.1 - tA) * T_ISS / 1.3 + (86400 - 2 * T_ISS - (tS - 0.1 - tA) * T_ISS / 1.3) * smooth(t, tS - 0.1, 1.8);
  if (t > tA) {
    const tE = Math.min(86400, dayP);
    grp(1, () => { trackOn(M, smO, 2 * T_ISS, Math.max(2 * T_ISS + 1, tE - T_ISS), 1, rgba(C.b, 0.38), 1.6); const e = trackOn(M, smO, Math.max(2 * T_ISS, tE - T_ISS), tE, 1, C.b, 2.4); if (tE < 86400 && e) subDot(M.X(e[1]), M.Y(e[0])); });
    const n = tE >= 86399 ? '15.5' : String(Math.max(2, Math.floor(tE / T_ISS)));
    grp(fade(t, tA, 0.3), () => chip(smLaps(n), HE ? b.x + 8 : b.x + b.w - 8, b.y - 26, C.b, HE ? 'left' : 'right'));
  }
  grp(fade(t, cue('b2', 1) - 0.1, 0.35), () => chip(T('twice a day'), b.x + b.w / 2, b.y - 26, C.c));
  // [north], [south]: the two laps near the observer
  [[1, cue('b2', 2), 'heading north'], [4, cue('b2', 3), 'heading south']].forEach(([i, t0, s]) => {
    const a = fade(t, t0 - 0.1, 0.35); if (a <= 0 || !smDAY[i]) return;
    const P = smDAY[i], pts = trackPts(smO, P.t0 - 600, P.t1 + 600, 15);
    grp(a, () => {
      M.track(pts, mix(C.b, '#ffffff', 0.35 * window01(t, t0 - 0.1, t0 + 1.4, 0.2, 0.5)), 4.5);
      arrowHeads(M, pts, C.text, 2, 9);
      const q = pts[Math.round(pts.length * 0.22)]; plate(s, M.X(q[1]) - 12, M.Y(q[0]), C.b, 17, 'right');
    });
  });
  // b1 [turns]: the turning globe, in the lower corner on the reading end
  const gA = window01(t, cue('b1', 0) - 0.2, b2 + 0.9, 0.4, 0.5);
  if (gA > 0) grp(gA, () => smTurnGlobe(t, HE ? b.x + 84 : b.x + b.w - 84, 520));
}

/* ------------------------------------------------------------------ C: the line of sight, the side view */
function smSceneC1(t) {
  const c1 = S('c1'), P = smDAY[3]; if (!P) return;
  ctx.save(); ctx.beginPath(); ctx.rect(smMR(), 60, 800, 536); ctx.clip();
  const G = globe3(smMC(), 680, 430, { lat0: 4, lon0: 40 }, { gridA: 0.9 });
  const tau = mixN(P.t0 - 520, P.t1 - 40, lin(t, c1 - 0.3, DD('c1') + 0.3));
  surfPath(G, trackPts(smO, P.t0 - 900, P.t1 + 700, 15), rgba(C.b, 0.35), 2, 0);
  surfPath(G, trackPts(smO, P.t0 - 900, tau, 15), C.b, 3, 0);
  const s = G3.sub(smO, tau), rho = 1.13, sP = G.P(s[0], s[1], rho), pin = G.P(HERE[0], HERE[1], 1);
  nadirOn(G, s[0], s[1], rho, C.a, 1);
  dot(pin.x, pin.y, 6, C.c); circle(pin.x, pin.y, 10, rgba(C.sky, 0.8), 1.6);
  plate('observer', pin.x, pin.y + 28, C.c, 18);
  const lp = smooth(t, cue('c1', 0) - 0.1, 0.6);
  if (lp > 0) {
    line(pin.x, pin.y, mixN(pin.x, sP.x, lp), mixN(pin.y, sP.y, lp), C.c, 3);
    grp(clamp(lp * 2 - 1), () => plate('line of sight', Math.min(pin.x, sP.x) - 18, (pin.y + sP.y) / 2 + 8, C.c, 20, 'right'));
  }
  satOn(G, s[0], s[1], rho);
  ctx.restore();
}
const SM_SV = { R: 1150, h: 150, e: 9 };       // c2, not to scale: the 5° elevation is drawn at 9°
let smTh5 = 0;
function smSideTh(e) {            // the angle (rad, from the observer's zenith at the Earth's centre) of a satellite seen at elevation e
  const R = SM_SV.R, rs = R + SM_SV.h;
  let lo = 0, hi = Math.acos(R / rs);
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, el = Math.atan2(rs * Math.cos(m) - R, rs * Math.sin(m)) / D2R; if (el > e) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
function smSceneC2(t) {
  const c2 = S('c2'), ox = smMR() + 170, oy = 330, R = SM_SV.R, rs = R + SM_SV.h, ecx = ox, ecy = oy + R;
  if (!smTh5) smTh5 = smSideTh(SM_SV.e);
  const th = mixN(0.06, smTh5, smooth(t, c2 + 0.5, Math.max(1.2, cue('c2', 0) - c2 - 0.9)));
  const sP = [ecx + rs * Math.sin(th), ecy - rs * Math.cos(th)], Q = [ecx + R * Math.sin(th), ecy - R * Math.cos(th)];
  ctx.save(); ctx.beginPath(); ctx.rect(smMR(), 60, 800, 536); ctx.clip();
  earth(ecx, ecy, R);
  circle(ecx, ecy, rs, rgba(C.you, 0.4), 1.5, [5, 6]);
  line(ox - 150, oy, ox + 640, oy, CC.horizon, 1.8, [8, 6]);
  plate('horizon', ox - 110, oy - 20, CC.horizon, 17);
  // the satellite, its nadir and sub-satellite point, the line of sight from the observer
  line(sP[0], sP[1], Q[0], Q[1], C.a, 2, [4, 4]); subDot(Q[0], Q[1]);
  line(ox, oy - 2, sP[0], sP[1], C.c, 2.5);
  observer(ox, oy, 0, C.c, 1);
  sat(sP[0], sP[1], 1);
  // the height: 420 km
  grp(fade(t, c2 + 0.9, 0.4) * fadeOut(t, cue('c2', 0) - 0.4, 0.4), () => plate('420 km', sP[0] + 14, (sP[1] + Q[1]) / 2, C.you, 18, 'left'));
  // [five] the minimum elevation
  const ea = smooth(t, cue('c2', 0) - 0.1, 0.6);
  if (ea > 0) {
    const el = Math.atan2(oy - sP[1], sP[0] - ox);
    ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ox, oy, 120, 0, -el * ea, true); ctx.stroke(); ctx.restore();
    grp(clamp(ea * 2 - 1), () => plate('5°', ox + 150, oy - 13, C.b, 22, 'left'));
  }
  // [thousand] the ground distance to the sub-satellite point
  const da = smooth(t, cue('c2', 1) - 0.1, 0.7);
  if (da > 0) {
    dim(ox + 4, oy + 26, Q[0] - 4, Q[1] + 26, da, T('1,760 km'), (ox + Q[0]) / 2, (oy + Q[1]) / 2 + 52, 'center', F.NUM(28), C.text);
    grp(fade(t, cue('c2', 1) + 0.4, 0.4), () => plate('sub-satellite point', Q[0] + 18, Q[1] - 14, C.you, 16, 'left'));
  }
  ctx.restore();
}

/* ------------------------------------------------------------------ C, D: the circle on the map, the strip, the days */
const SM_W = { lon0: -30, lon1: 110, lat0: 8, lat1: 55 };
const SM_SY = 372, SM_SH = 30;
const smSX = () => smMR() + 10;
function smStrip(x, y, w, h, passes, o) {     // a 24-hour strip; o: {lit: [0..1], silence (0..1), shift (s), hours, a}
  o = o || {};
  const Xs = (s) => x + s / 86400 * w;
  ctx.save(); rrect(x, y, w, h, 5); ctx.fillStyle = hx(C.panel3, 'cc'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  if (o.silence > 0) { ctx.save(); rrect(x + 1, y + 1, w - 2, h - 2, 4); ctx.fillStyle = rgba(C.d, 0.4 * o.silence); ctx.fill(); ctx.restore(); }
  if (o.sweep > 0 && o.sweep < 1) { ctx.fillStyle = rgba(C.d, 0.16); ctx.fillRect(x + 1, y + 1, (w - 2) * o.sweep, h - 2); line(x + w * o.sweep, y - 6, x + w * o.sweep, y + h + 6, C.d, 2); }
  if (o.hours !== false) [0, 6, 12, 18, 24].forEach((v) => { const xx = Xs(v * 3600); line(xx, y + h, xx, y + h + 6, C.muted, 1.2); text(String(v), xx, y + h + 17, C.muted, F.SN(14)); });
  passes.forEach((p, i) => {
    const lit = o.lit ? clamp(o.lit[i] === undefined ? 1 : o.lit[i]) : 1; if (lit <= 0) return;
    let s0 = p.t0 - (o.shift || 0); s0 = ((s0 % 86400) + 86400) % 86400;
    const bw = Math.max(o.minW || 5, Xs(p.t1 - p.t0) - x), m = Xs(s0) + bw / 2;
    if (o.silence > 0 || o.sweep > 0) { ctx.fillStyle = hx(C.panel3, 'ff'); ctx.fillRect(m - bw / 2 - 1, y + 2, bw + 2, h - 4); }
    grp(lit, () => { ctx.fillStyle = o.col || C.c; ctx.fillRect(m - bw / 2, y + 3, bw, h - 6); });
  });
  return Xs;
}
function smSceneCD(t) {
  const c3 = S('c3'), c4 = S('c4'), T3 = S('T3'), d1 = S('d1'), d2 = S('d2'), d3 = S('d3');
  const sx = smSX(), sw = 780, mh = sw * (SM_W.lat1 - SM_W.lat0) / (SM_W.lon1 - SM_W.lon0);
  // the map with the green circle (to T3)
  const mA = fadeOut(t, T3, 0.6);
  if (mA > 0) grp(mA, () => {
    const M = worldMap(sx, 70, sw, mh, { window: SM_W, landA: 0.6 });
    trackOn(M, smO, 0, 86400, 1, rgba(C.b, 0.28), 1.5);
    M.cap(HERE[0], HERE[1], LAM5, rgba(C.c, 0.14), C.c, 2.5);
    const X0 = M.X(HERE[1]), Y0 = M.Y(HERE[0]);
    dot(X0, Y0, 5, C.c); circle(X0, Y0, 8, rgba(C.sky, 0.8), 1.5);
    // the radius of the circle (from c2)
    grp(fadeOut(t, c3 + 0.6, 0.5), () => {
      const e = M.X(HERE[1] + LAM5 / D2R / Math.cos(HERE[0] * D2R));
      line(X0 + 9, Y0, e - 2, Y0, C.c, 1.6); plate('1,760 km', (X0 + e) / 2, Y0 - 16, C.c, 17);
    });
    // c3: three laps in a row, then their chords; c4: the other two
    smDAY.forEach((P, i) => {
      const la = i < 3 ? fade(t, c3 + 0.2 + 0.25 * i, 0.4) : fade(t, cue('c4', 0) - 0.1, 0.4);
      if (la > 0) grp(la, () => trackOn(M, smO, P.t0 - 1800, P.t1 + 1800, 1, C.b, 2.2));
      const ca = i < 3 ? fade(t, cue('c3', 0) - 0.1 + 0.3 * i, 0.3) : fade(t, cue('c4', 0) + 0.2 + 0.25 * (i - 3), 0.3);
      if (ca > 0) grp(ca, () => trackOn(M, smO, P.t0, P.t1, 1, C.c, 4.5));
    });
    chip(T('space station'), HE ? sx + sw - 8 : sx + 8, 70 + 24, C.you, HE ? 'right' : 'left');
  });
  // the strip of the day (c4 to d1)
  const sA = fade(t, c4 + 0.1, 0.5) * fadeOut(t, cue('d1', 1) + 0.2, 0.8);
  const P = smDAY;
  if (sA > 0) grp(sA, () => {
    const lit = P.map((p, i) => fade(t, cue('c4', 0) - 0.1 + 0.18 * i, 0.25));
    const sil = fade(t, cue('c5', 0) - 0.1, 0.5) * fadeOut(t, T3, 0.6);
    const sweep = sil >= 1 ? 0 : lin(t, S('c5') + 0.3, Math.max(1.5, cue('c5', 0) - S('c5') - 0.5));
    const Xs = smStrip(sx, SM_SY, sw, SM_SH, P, { lit: lit, silence: sil, sweep: sweep, minW: 5 });
    grp(fadeOut(t, T3, 0.5), () => text(T('hours of the day'), Xs(21 * 3600), SM_SY + SM_SH + 17, C.muted, F.UI(15, 600)));
    const cA = fadeOut(t, T3, 0.5);
    // [two series] two braces; [eight] the widest pass; [silence]
    grp(cA * fade(t, cue('c4', 1) - 0.1, 0.4), () => {
      const m1 = Xs((P[0].t0 + P[2].t1) / 2), m2 = Xs((P[3].t0 + P[4].t1) / 2);
      brace(Xs(P[0].t0) - 4, Xs(P[2].t1) + 4, SM_SY + 52, null, C.c, true);
      brace(Xs(P[3].t0) - 4, Xs(P[4].t1) + 4, SM_SY + 52, null, C.c, true);
      text(T('two series'), (m1 + m2) / 2, SM_SY + 76, C.c, F.UI(19, 700));
    });
    let wi = 0; P.forEach((p, i) => { if (p.t1 - p.t0 > P[wi].t1 - P[wi].t0) wi = i; });
    grp(cA * fade(t, cue('c4', 2) - 0.1, 0.4), () => { const x = Xs((P[wi].t0 + P[wi].t1) / 2); line(x, SM_SY - 4, x, SM_SY - 20, C.c, 1.4); plate('up to ≈ 8 min', x, SM_SY - 32, C.c, 18); });
    grp(cA * fade(t, cue('c5', 0) - 0.1, 0.4), () => plate('silence: more than 97%', Xs(20 * 3600), SM_SY + SM_SH / 2, C.d, 18));
    // the readouts
    const rx1 = smMR() + (HE ? 590 : 210), rx2 = smMR() + (HE ? 190 : 610);
    grp(cA * fade(t, cue('c4', 0) + 0.3, 0.4), () => readout(T('passes a day'), '≈ 5', rx1, 548, C.c, 230));
    grp(cA * fade(t, cue('c4', 3) - 0.1, 0.4), () => readout(T('contact'), T('≈ half an hour'), rx2, 548, C.c, 300));
    // d1: the strip copied up, one copy a day; [isn't] each copy sits 24 min to the left of the one below
    const sh = smooth(t, cue('d1', 0) - 0.1, 1.0);
    for (let k = 1; k <= 12; k++) {
      const a = fade(t, d1 + 0.25 + 0.13 * (k - 1), 0.2); if (a <= 0) continue;
      grp(a, () => smStrip(sx, SM_SY - 21 * k, sw, 13, P, { hours: false, shift: 1440 * k * sh, minW: 4 }));
    }
  });
  // d1 [earlier]: the 60-day plot; d2: the periods
  const PX = smMR() + 100, PY = 96, PW = 660, PH = 256;
  const pA = fade(t, cue('d1', 1) - 0.2, 0.8) * fadeOut(t, d3, 0.6);
  if (pA > 0) grp(pA, () => {
    const pk = fade(t, cue('d2', 0) - 0.1, 0.4), dk = fade(t, cue('d2', 1) - 0.1, 0.4);
    const Xd = (d) => PX + d / LIGHT_DAYS * PW;
    if (pk > 0) { ctx.fillStyle = rgba(C.b, 0.12 * pk); ctx.fillRect(Xd(23.7), PY, Xd(48) - Xd(23.7), PH); }
    if (dk > 0) { ctx.fillStyle = rgba(C.e, 0.16 * dk); ctx.fillRect(Xd(0), PY, Xd(17.7) - Xd(0), PH); }
    driftPlot(PX, PY, PW, PH, INC_ISS, lin(t, cue('d1', 1), 1.6));
    text(T('local time'), PX - 54, PY - 18, C.ink2, F.UI(16, 700), 'left');
    text(T('days'), PX + PW / 2, PY + PH + 36, C.ink2, F.UI(16, 700));
    grp(fade(t, cue('d1', 1) + 0.3, 0.4), () => clockChip(T('24 min a day'), PX + PW, PY - 22, C.star, 'right'));
    const ry = 418, sr = lin(t, d2 + 0.2, 1.2);
    if (sr > 0) seriesRow(PX, ry, PW, INC_ISS, sr, { rh: 12 });
    grp(pk, () => { brace(Xd(23.7) + 1, Xd(48) - 1, ry + 34, null, C.b, true); text(T('peak light period'), (Xd(23.7) + Xd(48)) / 2, ry + 66, C.b, F.UI(19, 700)); });
    grp(dk, () => { brace(Xd(0) + 1, Xd(17.7) - 1, ry + 34, null, C.e, true); text(T('dark period'), (Xd(0) + Xd(17.7)) / 2, ry + 66, C.e, F.UI(19, 700)); });
  });
  // d3: the twilight window
  const wA = fade(t, d3, 0.6);
  if (wA > 0) grp(wA, () => smTwilight(t));
}
function smEn() { const x = smMR() + 310, y = 120; return { x: x, y: y, w: 470, h: 410, ox: x + 235, oy: y + 345, k: 0.55 }; }
function smEnlP(E, gx, gy) {     // km around the Earth's centre (canvas axes) -> the enlargement; the observer at local hour 19, its zenith up (as ch03_t5.js)
  const al = 75 * D2R, ex = Math.cos(al), ey = Math.sin(al), dx = gx - RE * ex, dy = gy - RE * ey;
  return [E.ox + E.k * (dx * ey - dy * ex), E.oy - E.k * (dx * ex + dy * ey)];
}
function smTwilight(t) {
  const d3 = S('d3'), cx = smMR() + 160, cy = 320, R = 92;
  // the Earth from above the pole, the Sun on the left, the observer an hour after sunset
  const g = ctx.createRadialGradient(cx - R - 64, cy, 0, cx - R - 64, cy, 46); g.addColorStop(0, rgba(C.starHot, 0.95)); g.addColorStop(0.35, rgba(C.star, 0.6)); g.addColorStop(1, rgba(C.star, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx - R - 64, cy, 46, 0, 2 * Math.PI); ctx.fill();
  ctx.fillStyle = rgba(C.e, 0.18); ctx.fillRect(cx, cy - R, 150, 2 * R);
  for (let k = -2; k <= 2; k++) { const y = cy + k * 34, x1 = cx - Math.sqrt(R * R - (y - cy) * (y - cy)); line(cx - R - 30, y, x1, y, rgba(C.starHot, 0.35), 1.2, [2, 6]); }
  const PV = poleView(cx, cy, R, { night: 1 });
  const ap = fade(t, d3 + 0.5, 0.4), g0 = PV.P(19, R), s0 = PV.P(19, R * 1.22);
  grp(ap, () => { dot(g0[0], g0[1], 4.5, C.c); sat(s0[0], s0[1], 1); });
  grp(fade(t, d3 + 1.0, 0.4), () => chip(T('an hour after sunset'), cx, cy + R + 50, C.text));
  // the enlargement
  const E = smEn(), ea = fade(t, d3 + 1.4, 0.5);
  if (ea <= 0) return;
  grp(ea, () => {
    circle(g0[0], g0[1], 14, rgba(C.text, 0.6), 1.3, [3, 3]); line(g0[0] + 13, g0[1] + 4, E.x, E.y + E.h - 120, rgba(C.text, 0.25), 1.2, [3, 5]);
    ctx.save(); rrect(E.x, E.y, E.w, E.h, 12); ctx.fillStyle = C.sky; ctx.fill(); ctx.clip();
    const q = [[0, -RE], [9000, -RE], [9000, RE], [0, RE]].map((p) => smEnlP(E, p[0], p[1]));
    ctx.beginPath(); q.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = rgba(C.e, 0.22); ctx.fill();
    const e0 = smEnlP(E, -2000, RE), e1 = smEnlP(E, 9000, RE); line(e0[0], e0[1], e1[0], e1[1], rgba(C.e, 0.8), 2);
    [70, 330, 450, 570, 700].forEach((d) => { const r0 = smEnlP(E, -2000, RE + d), r1 = smEnlP(E, 9000, RE + d); line(r0[0], r0[1], r1[0], r1[1], rgba(C.starHot, 0.3), 1.2, [2, 6]); });
    const gc = smEnlP(E, 0, 0), gl = window01(t, cue('d3', 1) - 0.1, cue('d3', 1) + 1.6, 0.3, 0.6);
    ctx.beginPath(); ctx.arc(gc[0], gc[1], RE * E.k, 0, 2 * Math.PI); ctx.fillStyle = mix('#0b1020', C.e, 0.25 * gl); ctx.fill(); ctx.strokeStyle = rgba(C.a, 0.7); ctx.lineWidth = 2; ctx.stroke();
    const sP = smEnlP(E, (RE + 420) * Math.cos(75 * D2R), (RE + 420) * Math.sin(75 * D2R));
    const pr = smooth(t, cue('d3', 2) - 0.1, 0.7);
    if (pr > 0) { const r0 = smEnlP(E, -1500, (RE + 420) * Math.sin(75 * D2R)); line(r0[0], r0[1], mixN(r0[0], sP[0], pr), mixN(r0[1], sP[1], pr), rgba(C.starHot, 0.9), 2.2); }
    grp(fade(t, d3 + 2.2, 0.4), () => { plate('shadow', E.x + 70, E.oy - 40, C.e, 18); plate('sunlight', E.x + 80, E.y + 50, C.star, 18); });
    grp(fade(t, cue('d3', 1) - 0.1, 0.35), () => plate('dark ground', E.x + 120, E.oy + 30, C.e, 18));
    observer(E.ox - 30, E.oy, 0, C.c, 1);
    const vA = fade(t, cue('d3', 2) + 0.6, 0.4);
    if (vA > 0) grp(vA, () => { line(E.ox - 29, E.oy - 36, sP[0], sP[1], rgba(C.text, 0.7), 1.4, [4, 4]); brightStar(sP[0], sP[1], 7, 1); });
    if (vA < 1) sat(sP[0], sP[1], 1);
    grp(fade(t, cue('d3', 2) + 0.2, 0.4), () => plate('satellite lit', sP[0] + 22, sP[1] - 4, C.star, 18, 'left'));
    grp(fade(t, cue('d3', 0) - 0.1, 0.4), () => plate('twilight window', E.x + E.w / 2, E.y + 26, C.b, 21));
    ctx.restore();
    ctx.save(); rrect(E.x, E.y, E.w, E.h, 12); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
    text(T('around the observer, enlarged'), E.x + E.w / 2, E.y - 18, C.muted, F.UI(16, 700));
  });
}

/* ------------------------------------------------------------------ E: the five steps for every satellite */
function smChainX(i) { return X(176 + 232 * i); }
function smSceneE(t) {
  const T4 = S('T4'), e1 = S('e1'), e2 = S('e2'), tBut = e1 + 0.58 * (cue('e1', 0) - e1), dir = HE ? -1 : 1, f = F.UI(24, 700);
  // the step list moves to the top and becomes a chain
  const ws = SM_CHAIN.map((s) => measure(T(s), f) + 44);
  SM_CHAIN.forEach((s, i) => {
    const m = smooth(t, T4 + 0.12 * i, 0.9), a = fade(t, T4 + 0.12 * i, 0.3); if (a <= 0) return;
    const w0 = measure(T(SM_STEPS[i]), F.UI(24, 600)), x = mixN(smTX() + dir * w0 / 2, smChainX(i), m), y = mixN(SM_YS[i], 96, m);
    const lit = fade(t, cue('e1', i) - 0.1, 0.25);
    grp(a, () => {
      ctx.save(); rrect(x - ws[i] / 2, y - 25, ws[i], 50, 25); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = mix('#3a4358', C.star, lit); ctx.lineWidth = 1 + lit; ctx.stroke(); ctx.restore();
      text(T(s), x, y + 1, mix(C.muted, C.text, lit), f);
    });
    smPing(x, y, t, cue('e1', i) - 0.1, C.star, 34);
    if (i < 4) grp(fade(t, T4 + 1.0 + 0.1 * i, 0.3), () => {
      const xa = smChainX(i) + dir * (ws[i] / 2 + 8), xb = smChainX(i + 1) - dir * (ws[i + 1] / 2 + 8);
      arrow(xa, 96, xb, 96, mix(C.ink2, C.star, fade(t, cue('e1', i + 1) - 0.1, 0.25)), 2);
    });
  });
  // e1: one satellite, one place
  grp(window01(t, e1 + 0.4, tBut + 0.3, 0.4, 0.5), () => {
    const f = F.UI(24, 700), s = T('one satellite · one place'), tw = measure(s, f), w0 = 170 + tw;
    card(640 - w0 / 2, 250, w0, 150, null, 'e6');
    const ix = X(640 - w0 / 2 + 52);
    sat(ix, 292, 1); line(ix, 300, ix, 350, rgba(C.a, 0.6), 1.5, [3, 4]); pinMark(ix, 362, C.c, null, 1);
    text(s, X(640 - w0 / 2 + 100), 326, C.text, f, AL('left'));
    checkMark(X(640 - w0 / 2 + 100 + tw + 30), 326, 1.1, C.ok);
  });
  // e2: three strips, one per satellite
  const rows = [['space station', 220], ['GPS', 332], ['geostationary', 444]], x0 = HE ? 60 : 320, w = 900;
  rows.forEach(([nm, y], r) => {
    const a = fade(t, tBut + 0.2 + 0.3 * r, 0.4); if (a <= 0) return;
    grp(a, () => {
      chip(T(nm), HE ? 1220 : 60, y + 15, C.you, HE ? 'right' : 'left');
      const Xs = smStrip(x0, y, w, 30, r === 0 ? smDAY : [], { lit: smDAY.map((p, i) => fade(t, e2 + 0.4 + 0.15 * i, 0.25)), minW: 4 });
      if (r === 1) {
        const p = smooth(t, cue('e2', 0) - 0.1, 1.0);
        [[2.6, 7.7], [14.3, 19.2]].forEach(([h0, h1]) => { if (p > 0) { ctx.fillStyle = C.c; ctx.fillRect(Xs(h0 * 3600), y + 3, (Xs(h1 * 3600) - Xs(h0 * 3600)) * p, 24); } });
        grp(fade(t, cue('e2', 0) + 0.8, 0.4), () => plate('hours', Xs(5.15 * 3600), y + 15, C.text, 17));
      }
      if (r === 2) {
        const p = smooth(t, cue('e2', 1) - 0.1, 1.2);
        if (p > 0) { ctx.fillStyle = C.c; ctx.fillRect(Xs(0) + 2, y + 3, (Xs(86400) - Xs(0) - 4) * p, 24); }
        grp(fade(t, cue('e2', 1) + 1.0, 0.4), () => plate('never ends', Xs(12 * 3600), y + 15, C.text, 17));
      }
    });
  });
  smPing(HE ? 1150 : 130, 347, t, e2 + 2.6, C.you, 40);
}

/* ------------------------------------------------------------------ F: the assumptions, the pass table */
function smIcon(k, x, y) {
  if (k === 0) { earth(x, y, 11); circle(x, y, 24, C.you, 2); sat(x + 17, y - 17, 1); }
  if (k === 1) earth(x, y, 22);
  if (k === 2) {
    ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = rgba(C.ink2, 0.75); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x - 6, y + 14); ctx.lineTo(x + 9, y - 14); ctx.lineTo(x + 24, y + 14); ctx.stroke(); ctx.restore();
    line(x - 30, y + 14, x + 30, y + 14, CC.horizon, 2.5); crossMark(x + 9, y + 2, 0.75, C.d); observer(x - 19, y + 14, 0, C.c, 0.6);
  }
  if (k === 3) { ctx.fillStyle = rgba(C.e, 0.3); ctx.fillRect(x - 4, y - 13, 32, 26); for (let j = -1; j <= 1; j++) line(x - 30, y + j * 9, x - 16, y + j * 9, rgba(C.starHot, 0.6), 1.2, [2, 3]); earth(x - 4, y, 13); }
  if (k === 4) { ctx.save(); ctx.strokeStyle = C.you; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y, 25, 10, -0.5, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); earth(x, y, 8); ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 28, 0.6, 1.6); ctx.stroke(); ctx.restore(); G3.head(ctx, x + 28 * Math.cos(1.6), y + 28 * Math.sin(1.6), 1.6 + Math.PI / 2, C.a, 8); }
}
const SM_ASSUME = ['circular orbit', 'smooth, round Earth', 'horizon without mountains', 'cylindrical shadow', "the plane's drift: taken as given"];
const SM_TABLE = [['03:33:45', '03:37:06', '7°'], ['05:08:41', '05:16:56', '42°'], ['06:46:05', '06:52:19', '13°'],
  ['20:12:18', '20:17:24', '10°'], ['21:46:56', '21:55:21', '57°'], ['23:26:10', '23:30:37', '8°']];
function smSceneF(t) {
  const f1 = S('f1'), f2 = S('f2'), f3 = S('f3'), cs = cue('f2', 0), ct = cue('f2', 1), dir = HE ? -1 : 1;
  // f1: the assumptions
  grp(fadeOut(t, f2 - 0.1, 0.5), () => {
    grp(fade(t, f1 + 0.2, 0.4), () => kicker(T('WHAT WE ASSUMED'), 640, 150, C.a));
    const pos = [[250, 270], [640, 270], [1030, 270], [445, 410], [835, 410]], cw = 360, ch = 100;
    grp(fade(t, f1 + 0.4, 0.5) * 0.6, () => pos.forEach(([x, y]) => { ctx.save(); rrect(X(x) - cw / 2, y - ch / 2, cw, ch, 16); ctx.setLineDash([6, 6]); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }));
    SM_ASSUME.forEach((s, i) => {
      const p = pop(t, cue('f1', i) - 0.1, 0.4); if (!p.on) return;
      const cx = X(pos[i][0]), cy = pos[i][1];
      popAt(p, cx, cy, () => {
        card(cx - cw / 2, cy - ch / 2, cw, ch, null, 'e6');
        smIcon(i, cx - dir * (cw / 2 - 52), cy);
        const font = F.UI(22, 700), lines = fitLines(T(s), font, cw - 128);
        lines.forEach((q, j) => text(q, cx - dir * (cw / 2 - 100), cy + (j - (lines.length - 1) / 2) * 30 + 1, C.text, font, AL('left')));
      });
    });
  });
  // f2: by hand? no: prediction software
  const hA = window01(t, f2 + 0.2, cs + 0.1, 0.4, 0.4);
  if (hA > 0) grp(hA, () => {
    card(500, 200, 280, 220, null, 'e6');
    for (let j = 0; j < 5; j++) { const y = 240 + j * 30; ctx.save(); ctx.strokeStyle = rgba(C.ink2, 0.55); ctx.lineWidth = 2; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const xx = 530 + k * 10 * (j === 4 ? 0.6 : 1), yy = y + 3 * Math.sin(k * 1.7 + j); if (k) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.translate(760, 380); ctx.rotate(-0.8); ctx.fillStyle = C.star; ctx.fillRect(-6, -60, 12, 56); ctx.fillStyle = C.ink2; ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(6, -4); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill(); ctx.restore();
    text(T('by hand'), 640, 450, C.ink2, F.UI(22, 700));
    const xp = pop(t, f2 + 0.62 * (cs - f2), 0.4); popAt(xp, 640, 310, () => crossMark(640, 310, 4, C.d));
  });
  const wA = fade(t, cs - 0.1, 0.5);
  if (wA <= 0) return;
  const wx = 240, wy = 90, ww = 800, wh = 470;
  softwareWindow(wx, wy, ww, wh, 'prediction software', wA);
  grp(wA, () => {
    // the input: the latest orbit data goes in
    const ip = smooth(t, cs + 0.3, 1.0), fx = RX(270, 740);
    ctx.save(); rrect(fx, 148, 740, 40, 8); ctx.fillStyle = hx(C.sky, 'cc'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    if (ip > 0) {
      const xs = HE ? mixN(1240, 990, ip) : mixN(40, 290, ip);
      grp(fade(t, cs + 0.3, 0.3), () => {
        circle(xs + dir * 12, 168, 9, C.you, 1.8); dot(xs + dir * 12, 168, 3, C.a);
        text(T('latest orbit data'), xs + dir * 30, 169, C.text, F.UI(19, 700), AL('left'));
      });
      const bp = smooth(t, cs + 1.3, 1.6), bx = RX(700, 280);
      ctx.save(); rrect(bx, 162, 280, 12, 6); ctx.fillStyle = hx(C.panel3, 'ff'); ctx.fill(); ctx.restore();
      if (bp > 0) { ctx.save(); rrect(HE ? bx + 280 * (1 - bp) : bx, 162, 280 * bp, 12, 6); ctx.fillStyle = C.a; ctx.fill(); ctx.restore(); }
    }
    // [table] the pass table prints
    const tx = RX(290, 600), ty = 244, rh = 42, ta = fade(t, ct - 0.1, 0.4);
    if (ta > 0) grp(ta, () => {
      text(T('pass table'), HE ? tx + 600 : tx, 222, C.text, F.UI(22, 700), AL('left'));
      chip(T('example'), HE ? tx : tx + 600, 222, C.muted, HE ? 'left' : 'right');
      // f3 [understand]: the two series
      const g1 = fade(t, cue('f3', 0) - 0.1, 0.4), g2 = fade(t, cue('f3', 0) + 0.3, 0.4);
      [[0, g1], [3, g2]].forEach(([r0, g]) => { if (g > 0) { ctx.save(); ctx.fillStyle = rgba(C.c, 0.14 * g); ctx.fillRect(tx, ty + rh * (r0 + 1) + 2, 600, rh * 3 - 4); ctx.restore(); } });
      passTable(tx, ty, [{ label: 'start', w: 200 }, { label: 'end', w: 200 }, { label: 'max elevation', w: 200 }], SM_TABLE, lin(t, ct, 1.4), { rh: rh, size: 22 });
      [[0, g1], [3, g2]].forEach(([r0, g]) => {
        if (g <= 0) return;
        const bx = HE ? tx - 12 : tx + 612;
        vbrace(bx, ty + rh * (r0 + 1) + 4, ty + rh * (r0 + 4) - 4, 'series', C.c, HE ? 'left' : 'right', g);
      });
      [[1, cue('f3', 0) + 0.9], [4, cue('f3', 0) + 1.3]].forEach(([r, t0]) => {
        const p = pop(t, t0, 0.4), cx = HE ? tx + 100 : tx + 500, sx = cx + dir * 42, sy = ty + rh * (r + 1) + rh / 2;
        popAt(p, sx, sy, () => star5(sx, sy, 10, C.star));
      });
    });
  });
}

/* ------------------------------------------------------------------ G: the question turned around; the next chapter */
function smSceneG(t) {
  const g1 = S('g1'), g2 = S('g2'), ct = cue('g1', 0), dir = HE ? -1 : 1;
  // g1: orbit -> passes and light; [turn] passes and light -> orbit?
  const out1 = fadeOut(t, g2 - 0.1, 0.5);
  if (out1 > 0) grp(out1, () => {
    const f = F.DISP(76), wO = measure(T('orbit'), f), wQ = measure('?', f), wP = measure(T('passes and light'), f), gap = 34, al = 120;
    const sw = smooth(t, ct - 0.1, 1.0);
    const tot0 = wO + wP + al + 2 * gap, tot1 = wP + wO + wQ + al + 2 * gap;
    // reading positions (distance from the reading start of the line), then screen x
    const xs = (d, tot) => X(640 - tot / 2 + d);
    const o0 = xs(wO / 2, tot0), p0 = xs(wO + gap + al + gap + wP / 2, tot0);
    const p1 = xs(wP / 2, tot1), o1 = xs(wP + gap + al + gap + (wO + wQ) / 2, tot1);
    const a0 = xs(wO + gap, tot0), a1 = xs(wO + gap + al, tot0), b0 = xs(wP + gap, tot1), b1 = xs(wP + gap + al, tot1);
    grp(fade(t, g1 + 0.2, 0.4), () => card(240, 210, 800, 180, null, 'e6'));
    const yO = 302 - 46 * Math.sin(Math.PI * sw), yP = 302 + 46 * Math.sin(Math.PI * sw);
    grp(fade(t, g1 + 0.4, 0.4), () => { if (sw <= 0) text(T('orbit'), o0, yO, C.you, f); else text(T('orbit') + '?', mixN(o0 + dir * wQ / 2, o1, sw), yO, C.you, f); });
    grp(fade(t, g1 + 0.2 + 0.45 * (ct - g1), 0.4), () => text(T('passes and light'), mixN(p0, p1, sw), yP, C.c, f));
    const ap = smooth(t, g1 + 0.25 * (ct - g1), 0.6);
    if (ap > 0) {
      const xa = mixN(a0, b0, sw), xb = mixN(a1, b1, sw), m = (xa + xb) / 2;
      ctx.save(); ctx.translate(m, 304); ctx.rotate(2 * Math.PI * sw); ctx.translate(-m, -304);
      ctx.globalAlpha *= 1 - 0.85 * Math.sin(Math.PI * sw); arrowP(xa, 304, xb, 304, ap, C.star, 4); ctx.restore();
    }
  });
  if (t < g2 - 0.3) return;
  // g2: three orbits around the Earth, the question, the next chapter
  const ex = 640, ey = 236, rings = [[96, 32, -0.35, 0.9], [28, 118, 0.12, 0.6], [196, 58, 0.08, 0.35]];
  const ell = (rx, ry, rot, a0, a1, a) => { ctx.save(); ctx.strokeStyle = rgba(C.you, a); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(ex, ey, rx, ry, rot, a0, a1); ctx.stroke(); ctx.restore(); };
  const ra = rings.map((r, i) => fade(t, g2 + 0.2 + 0.5 * i, 0.5));
  rings.forEach(([rx, ry, rot], i) => { if (ra[i] > 0) grp(ra[i], () => ell(rx, ry, rot, Math.PI, 2 * Math.PI, 0.45)); });
  grp(fade(t, g2, 0.4), () => earth(ex, ey, 60));
  rings.forEach(([rx, ry, rot, sp], i) => {
    if (ra[i] <= 0) return;
    grp(ra[i], () => {
      ell(rx, ry, rot, 0, Math.PI, 0.9);
      const u = 0.6 + sp * (t - g2), px = rx * Math.cos(u), py = ry * Math.sin(u);
      const x = ex + px * Math.cos(rot) - py * Math.sin(rot), y = ey + px * Math.sin(rot) + py * Math.cos(rot);
      if (Math.sin(u) > 0 || Math.hypot(x - ex, y - ey) > 62) sat(x, y, 1);
    });
  });
  const qp = pop(t, g2 + 1.8, 0.4); popAt(qp, ex + 250, 170, () => qmark(ex + 250, 170, 110, C.star));
  grp(fade(t, cue('g2', 0) - 0.1, 0.5), () => text(T('How do you choose an orbit for a mission?'), 640, 404, C.text, F.DISP(58)));
  grp(fade(t, cue('g2', 1) - 0.1, 0.6), () => {
    kicker(T('NEXT CHAPTER · CHAPTER 4'), 640, 478, C.a);
    const s = T('Orbit types and matching them to a mission'), fs = Math.min(64, Math.floor(64 * 1100 / measure(s, F.DISP(64))));
    text(s, 640, 532, C.text, F.DISP(fs));
  });
}

const VIDEO = makeVideo({
  init: function () {
    smDAY = G3.scan(smO, HERE[0], HERE[1], LAM5, 86400, 10);
    smPS = skyPasses(smOB.at, HERE[0], HERE[1], 420, -12 * 60, 3 * 3600, 10);
    smTh5 = 0;
    lightDays(INC_ISS);
    TAGS.push([S('a1'), cue('a2', 2), ['not to scale']]);
    TAGS.push([S('c1') - 0.2, cue('c2', 1) + 2.0, ['not to scale']]);
    TAGS.push([S('d3') + 0.3, S('T4'), ['not to scale']]);
    TAGS.push([S('g2') + 0.2, DUR, ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) smSceneS(t);
    if (t >= S('a1') - 0.1 && t < S('a3') + 0.6) grp(fade(t, S('a1') - 0.1, 0.5) * fadeOut(t, S('a3') - 0.1, 0.5), () => smGlobeA(t));
    if (t >= cue('a2', 2) + 0.3 && t < S('T2') + 0.7) grp(fade(t, cue('a2', 2) + 0.3, 0.4) * fadeOut(t, S('T2'), 0.6), () => smMapW(t));
    if (t >= S('T2') && t < S('c2') + 0.6) grp(fade(t, S('T2'), 0.6) * fadeOut(t, S('c2') - 0.1, 0.6), () => smSceneC1(t));
    const tm = cue('c2', 1) + 1.9;
    if (t >= S('c2') - 0.1 && t < tm + 0.7) grp(fade(t, S('c2') - 0.1, 0.6) * fadeOut(t, tm, 0.6), () => smSceneC2(t));
    if (t >= tm && t < S('T4') + 0.7) grp(fade(t, tm, 0.6) * fadeOut(t, S('T4'), 0.6), () => smSceneCD(t));
    smSteps(t);
    if (t >= S('T4') && t < S('T5') + 0.7) grp(fade(t, S('T4'), 0.3) * fadeOut(t, S('T5'), 0.6), () => smSceneE(t));
    if (t >= S('T5') + 0.1 && t < S('T6') + 0.7) grp(fade(t, S('T5') + 0.2, 0.5) * fadeOut(t, S('T6'), 0.6), () => smSceneF(t));
    if (t >= S('T6') + 0.1) grp(fade(t, S('T6') + 0.2, 0.5), () => smSceneG(t));
  }
});
window.VIDEO = VIDEO;
