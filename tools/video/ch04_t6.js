/* Apollo chapter 4, topic 6 summary video, "Constellations and choosing an orbit" (2026-12-09): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch04_t6_script.py. Timelines: courses/apollo/chapters/04-orbit-types/videos/t6/timeline.<lang>.json.
   Loaded after core.js, ch01_kit.js, sims/00-land.js and ch04_kit.js. Every frame is a pure function of t.
   Scenes: S title · A two ways; the inclined orbit on the map: a site at 32° N, a low satellite at 550 km, three passes a day from a
   near-polar orbit, more than six at 45°; the time spent at each latitude (the swing); the price · B light and dark: the local time
   of the passes over 120 days, the dark stretch, a second plane at 90° (six hours later), a first constellation · C continuous
   coverage: 11 satellites in one polar plane (a strip, about 30 %), six planes of 11 (66, Iridium), 24 at 20,200 km (at least four
   in view, GPS), the price of altitude in satellites · D the shells of 2026 on the altitude ruler, Starlink, the deal · E the four
   questions, the table "the mission needs · the orbit · you give up" · F three things to take away and the next chapter.
   Numbers (FACTS of docs/ch04_t6.py): 550 km, 97° → 3 passes a day, 45° → more than 6; 23 minutes a day, about two months, about ten
   days at night; 90° → six hours; 11 satellites at 780 km, about 30 %; 6 × 11 = 66; 20,200 km, 24 satellites, at least 4 in view;
   in 2026: 3 in GEO, dozens in medium orbit, dozens to thousands in low orbit; Starlink more than 11,000, about two thirds.
   Screen names of real systems only where the narration names them (Iridium, GPS, Starlink, Molniya; the space station).
   Layout: diagrams (maps, the chart, the ruler, the globes) are not mirrored; the readout column, cards, the table and the
   takeaways follow the reading order (X(), set up in t6Setup()). Every top-level name here starts with t6 / T6 (one global scope
   with core.js and the kits). */
'use strict';

Object.assign(DICT, {
  'CHAPTER 4 · TOPIC 6 · SUMMARY': 'פרק 4 · נושא 6 · סיכום', 'Constellations and choosing an orbit': 'קונסטלציות ובחירת מסלול',
  "What do you do when one satellite isn't enough?": 'מה עושים כשלוויין אחד לא מספיק?',
  'TWO WAYS': 'שתי דרכים', 'an orbit that favors our region': 'מסלול שמעדיף את האזור שלנו', 'more satellites': 'עוד לוויינים',
  'altitude': 'גובה', 'inclination': 'נטייה', 'passes a day': 'חליפות ביממה', 'more than 6': 'יותר מ-6', 'site · 32° N': 'אתר · 32° צפון',
  'passes a day, by inclination': 'חליפות ביממה, לפי הנטייה', 'time at each latitude': 'הזמן בכל קו רוחב', 'the site': 'האתר',
  'lingers at the ends': 'מתעכבת בקצוות', 'inclined orbit': 'מסלול נטוי', 'no coverage': 'אין כיסוי', 'local time drifts': 'השעה המקומית נודדת',
  'local time of the passes': 'השעה המקומית של החליפות', 'days': 'ימים', 'day': 'יום', 'night': 'לילה',
  'earlier every day': 'מקדימה בכל יום', '23 min a day': '23 דקות ביום', '≈ 2 months': '≈ חודשיים', 'about 10 days': 'כ-10 ימים',
  'all passes at night': 'כל החליפות בלילה', 'plane 1': 'מישור 1', 'plane 2': 'מישור 2', 'together': 'יחד',
  'same plane: the same hours': 'אותו מישור: אותן שעות', '90°: six hours later': '90°: שש שעות מאוחר יותר',
  'constellation': 'קונסטלציה', 'one system': 'מערכת אחת', 'Sun': 'שמש',
  'gap in coverage': 'חור בכיסוי', 'a satellite in the sky at every moment': 'לוויין בשמיים בכל רגע', 'satellites': 'לוויינים',
  'coverage': 'כיסוי', 'one strip': 'רצועה אחת', 'Iridium · 780 km': 'Iridium · 780 ק״מ', 'GPS · 20,200 km': 'GPS · 20,200 ק״מ',
  'in view': 'בשמיים', 'satellites in view': 'לוויינים בשמיים', 'the price of altitude': 'המחיר של הגובה', 'navigation': 'ניווט',
  'more than 11,000': 'יותר מ-11,000', 'all active satellites': 'כל הלוויינים הפעילים', 'about two thirds': 'כשני שלישים',
  'a delay of milliseconds': 'השהיה של אלפיות שנייה', 'a strong signal': 'אות חזק', 'thousands of launches': 'אלפי שיגורים',
  'a crowded low orbit': 'מסלול נמוך צפוף', 'buy': 'קונים', 'pay': 'משלמים', 'dozens': 'עשרות', 'thousands': 'אלפים',
  'THE FOUR QUESTIONS OF THE CHAPTER': 'ארבע השאלות של הפרק', 'What to see?': 'מה לראות?', 'In how much detail?': 'באיזה פירוט?',
  'How often?': 'כל כמה זמן?', 'From where?': 'מאיפה?',
  'The mission needs': 'המשימה דורשת', 'The orbit': 'המסלול', 'You give up': 'מוותרים על',
  'an antenna that never moves': 'אנטנה שלא זזה', 'geostationary': 'גאוסטציונרי', 'no coverage at the poles': 'אין כיסוי בקטבים',
  'the far north': 'הצפון הרחוק', 'Molniya': 'מולניה', 'tracking antennas, three satellites': 'אנטנות עוקבות, שלושה לוויינים',
  'imaging the whole world': 'צילום של כל העולם', 'sun-synchronous, repeat, frozen': 'הליוסינכרוני, נעול וקפוא',
  'a visit once every few days': 'ביקור פעם בכמה ימים', 'coverage at every moment': 'כיסוי בכל רגע',
  'dozens to thousands of satellites': 'עשרות עד אלפי לוויינים', 'the best orbit': 'המסלול הטוב ביותר', 'start here': 'מתחילים כאן',
  'A satellite lingers near its northernmost latitude': 'לוויין מתעכב ליד קו הרוחב הצפוני ביותר שלו',
  'inclination just above the site:': 'נטייה מעט מעל האתר:',
  'more than 6 passes a day': 'יותר מ-6 חליפות ביממה',
  'Constellation: satellites working as one system': 'קונסטלציה: לוויינים שפועלים כמערכת אחת',
  'lower orbit, more satellites:': 'ככל שנמוך יותר, יותר לוויינים:',
  'No best orbit: start from the mission requirements': 'אין מסלול טוב ביותר: מתחילים מדרישות המשימה',
  'every choice gives up something': 'כל בחירה היא ויתור על משהו',
  'as planned': 'כמו שתכננו', 'Orbital perturbations and maneuvers': 'הפרעות מסלול ותמרונים'
});

const t6ease = (t, t0, d) => eio3(lin(t, t0, d));
const T6_SITE = { lat: 32, lon: 35 };
let T6SG, T6M, T6COL, T6CH, T6TV, T6C, T6CC, T6TB;            // set in t6Setup() (X() needs the language)
function t6Setup() {
  T6SG = HE ? -1 : 1;
  T6M = { x: RX(40, 680), y: 84, w: 680, h: 340 };            // section A: the map
  T6COL = X(1050);                                              // section A: the column centre
  T6CH = { x: RX(130, 660), y: 96, w: 660, h: 276 };           // section B: the chart
  T6TV = [X(1040), 214];                                        // section B: the top view
  T6C = { x: RX(36, 860), y: 80, w: 860, h: 430 };             // section C: the coverage map
  T6CC = X(1078);                                               // section C: the column centre
  T6TB = { x: 120, y: 150, cw: [290, 60, 330, 340], rh: 70 };   // section E: the table (before mirroring)
}
const t6Km = (v) => unitStr(v, 'km');

// runs laid out in reading order from x ('start') or around x ('center'): parts [[s, col, font]]
function t6Runs(parts, x, y, font, anchor) {
  const gap = measure(' ', font) * 1.1, ws = parts.map((p) => measure(p[0], p[2] || font)), w = ws.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  let cur = anchor === 'center' ? x - T6SG * w / 2 : x; const ext = [];
  parts.forEach((p, i) => { const x0 = cur, x1 = cur + T6SG * ws[i]; text(p[0], x0, y, p[1] || C.text, p[2] || font, HE ? 'right' : 'left'); ext.push([Math.min(x0, x1), Math.max(x0, x1)]); cur = x1 + T6SG * gap; });
  return ext;
}

// the title card (topicTitle of ch01_kit, with a display size that fits the longer English title)
function t6Title(t, t0, t1) {
  grp(window01(t, t0, t1, 0.7, 0.5), () => {
    kicker(T('CHAPTER 4 · TOPIC 6 · SUMMARY'), 640, 232, C.a);
    text(T('Constellations and choosing an orbit'), 640, 316, C.text, F.DISP(HE ? 108 : 90));
    const p = smooth(t, t0 + 0.5, 1.3), x0 = X(452), x1 = X(828);
    if (p > 0) arrow(x0, 386, x0 + (x1 - x0) * p, 386, C.star, 3);
    text(T("What do you do when one satellite isn't enough?"), 640, 446, C.ink2, F.UI(30, 600));
  });
}

/* ================================================================== A · two ways; the inclined orbit */
function t6TwoWays(t) {
  const a = window01(t, S('a1'), S('a2') + 0.5, 0.45, 0.5);
  if (a <= 0) return;
  grp(a, () => {
    kicker(T('TWO WAYS'), 640, 96, C.star);
    [[0, 'an orbit that favors our region', cue('a1', 0)], [1, 'more satellites', cue('a1', 1)]].forEach(([i, s, t0]) => {
      const x0 = RX(170 + 500 * i, 440), y0 = 128, cx = x0 + 220, cy = 352, la = fade(t, t0, 0.4);
      card(x0, y0, 440, 410, la > 0.5 ? C.line : null, 'd0');
      const bx = HE ? x0 + 440 - 34 : x0 + 34;
      circle(bx, y0 + 36, 17, C.star, 2); text(String(i + 1), bx, y0 + 38, C.star, F.NUM(24));
      grp(la, () => text(T(s), HE ? bx - 30 : bx + 30, y0 + 37, C.text, F.UI(22, 700), AL('left')));
      if (la <= 0) return;
      grp(la, () => {
        const G = globe(cx, cy, 112, { lat0: 24, lon0: 35 });
        if (i === 0) {
          G.cap(T6_SITE.lat, T6_SITE.lon, 13, rgba(C.star, 0.28), C.star, 2);
          G.ring(45, -55, 1.22, C.b, 2.6, rgba(C.b, 0.3));
          const u = (t - t0) * 0.9 + 1.2, la2 = Math.asin(Math.sin(45 * D2R) * Math.sin(u)) / D2R, lo = -55 + Math.atan2(Math.cos(45 * D2R) * Math.sin(u), Math.cos(u)) / D2R, p = G.P(la2, lo, 1.22);
          if (!p.hid) sat(p.x, p.y, 1);
        } else {
          G.ring(90, 95, 1.22, C.b, 2.2, rgba(C.b, 0.3));
          const n = t < t0 + 0.55 ? 1 : t < t0 + 1.1 ? 3 : 12;
          for (let k = 0; k < 12; k++) {
            if (!(k === 0 || (n >= 3 && k % 4 === 0) || n === 12)) continue;
            const ta = k === 0 ? t0 : (k % 4 === 0 ? t0 + 0.55 : t0 + 1.1), pp = pop(t, ta, 0.35);
            const u = (t - t0) * 0.5 + 2 * Math.PI * k / 12, la2 = Math.asin(Math.sin(u)) / D2R, lo = 95 + Math.atan2(0, Math.cos(u)) / D2R, p = G.P(la2, lo, 1.22);
            if (!p.hid) popAt(pp, p.x, p.y, () => (k === 0 ? sat(p.x, p.y, 1) : orbDot(p.x, p.y, C.a, 4.5)));
          }
        }
      });
    });
  });
}
// the passes of one day over the site (passesMap of the kit with the node of the orbit chosen: 3 passes at 97°, 7 at 45°)
const T6_TRK = {};
function t6Trk(inc) { const k = inc.toFixed(1); return T6_TRK[k] || (T6_TRK[k] = K4.track({ a: K4.RE + 550, e: 0, inc: inc, node: 120, M0: 0 }, 0, K4.T_SID, 900)); }
function t6Passes(M, inc, o) {
  const lam = K4.lam(550, 10), trk = t6Trk(inc);
  if (o.tracks > 0) M.track(trk, rgba(C.b, 0.75 * o.tracks), 1.3);
  if (o.cap > 0) grp(o.cap, () => { M.cap(T6_SITE.lat, T6_SITE.lon, lam, rgba(C.star, 0.16), C.star, 1.6); M.dot(T6_SITE.lat, T6_SITE.lon, 5, C.star); });
  if (o.flash > 0) {
    let run = [];
    const flush = () => { if (run.length > 1) grp(o.flash, () => M.track(run, C.star, 3.4)); run = []; };
    for (const p of trk) { if (K4.central(p[0], p[1], T6_SITE.lat, T6_SITE.lon) <= lam) run.push(p); else flush(); }
    flush();
  }
  if (o.satT !== undefined) { const orb = { a: K4.RE + 550, e: 0, inc: inc, node: 120, M0: 0 }, p = K4.sub(orb, o.satT), xy = M.xy(p[0], p[1]); sat(xy[0], xy[1], 1); }
}
function t6Inc(t) { const u = t6ease(t, cue('a3', 0) + 0.1, Math.max(1.6, Math.min(3.2, cue('a3', 1) - cue('a3', 0) - 0.4))); return Math.round(mixN(97, 45, u) * 2) / 2; }
// the time spent in each 5° band of latitude, as bars beside the map, growing away from it in reading order
function t6LatBars(M, x, w, inc, a) {
  const im = Math.max(inc <= 90 ? inc : 180 - inc, 0.01), F0 = (la) => 0.5 + Math.asin(clamp(Math.sin(la * D2R) / Math.sin(im * D2R), -1, 1)) / Math.PI, fr = [];
  let fmax = 0; for (let k = -90; k < 90; k += 5) { fr.push(F0(k + 5) - F0(k)); fmax = Math.max(fmax, fr[fr.length - 1]); }
  grp(a, () => {
    line(x, M.y, x, M.y + M.h, C.line, 1.4);
    for (let k = 0; k < 36; k++) if (fr[k] > 0.0005) {
      const la = -90 + k * 5, mine = T6_SITE.lat >= la && T6_SITE.lat < la + 5, bw = Math.max(2, fr[k] / Math.max(fmax, 0.12) * w);
      ctx.fillStyle = mine ? C.star : rgba(C.b, 0.8); ctx.fillRect(HE ? x - bw : x, M.Y(la + 5) + 1, bw, M.Y(la) - M.Y(la + 5) - 2);
    }
  });
}
function t6Swing(cx, cy, t, a) {             // a swing: equal-time ghosts crowd at the ends of its arc
  const L = 96, th0 = 52 * D2R, px = cx, py = cy - 58, P = (th) => [px + L * Math.sin(th), py + L * Math.cos(th)];
  grp(a, () => {
    ctx.save(); ctx.strokeStyle = hx(C.muted, '88'); ctx.setLineDash([4, 5]); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(px, py, L, Math.PI / 2 - th0, Math.PI / 2 + th0); ctx.stroke(); ctx.restore();
    line(px - 40, py, px + 40, py, C.ink2, 3);
    for (let k = 0; k < 16; k++) { const q = P(th0 * Math.sin(2 * Math.PI * k / 16)); dot(q[0], q[1], 3.4, rgba(C.b, 0.85)); }
    const th = th0 * Math.sin(2 * Math.PI * (t / 2.6)), q = P(th), n = [Math.cos(th), -Math.sin(th)];
    line(px - 6, py, q[0] - n[0] * 9, q[1] - n[1] * 9, C.ink2, 1.8); line(px + 6, py, q[0] + n[0] * 9, q[1] + n[1] * 9, C.ink2, 1.8);
    line(q[0] - n[0] * 12, q[1] - n[1] * 12, q[0] + n[0] * 12, q[1] + n[1] * 12, C.star, 5);
    text(T('lingers at the ends'), cx, cy + 66, C.b, F.UI(17, 700));
  });
}
function t6SceneA(t) {
  const a = Math.min(fade(t, S('a2'), 0.5), fadeOut(t, S('T1'), 0.5));
  if (a <= 0) return;
  const inc = t6Inc(t), B = T6M;
  grp(a, () => {
    const M = worldMap(B.x, B.y, B.w, B.h, {});
    const fl97 = window01(t, cue('a2', 2), cue('a3', 0) + 0.2, 0.3, 0.3), fl45 = window01(t, cue('a3', 1), S('a5') + 0.4, 0.3, 0.5);
    t6Passes(M, inc, { tracks: fade(t, cue('a2', 1), 0.5), cap: fade(t, cue('a2', 0), 0.4), flash: inc > 96 ? fl97 : inc < 45.5 ? fl45 : 0,
      satT: t > cue('a2', 1) ? ((t - cue('a2', 1)) * 1400) % K4.T_SID : undefined });
    if (t > cue('a2', 0)) grp(fade(t, cue('a2', 0), 0.4), () => tagPad(T('site · 32° N'), M.X(T6_SITE.lon) + T6SG * 0 + 2, M.Y(T6_SITE.lat) - 34, C.star, F.UI(16, 700)));
    // a5 «coverage»: no coverage north of the inclination plus the reach of the circle (and south of it)
    const nc = fade(t, cue('a5', 1), 0.5);
    if (nc > 0) grp(nc, () => {
      const lim = 45 + K4.lam(550, 10) / D2R;
      M.cell(lim, -180, 90, 180, rgba(C.d, 0.5)); M.cell(-90, -180, -lim, 180, rgba(C.d, 0.5));
      M.parallel(lim, C.d, 1.6, [6, 4]); M.parallel(-lim, C.d, 1.6, [6, 4]);
      tagPad(T('no coverage'), M.X(-110), M.Y(75), C.d, F.UI(18, 800));
    });
    // a4 «benefits»: the site's latitude across the map and the bars
    const sl = fade(t, cue('a4', 2), 0.4) * fadeOut(t, S('T1'), 0.4);
    const bx = HE ? B.x - 12 : B.x + B.w + 12;
    if (sl > 0) grp(sl, () => { M.parallel(T6_SITE.lat, C.star, 1.8, [7, 5]); line(bx, M.Y(T6_SITE.lat), bx + T6SG * 128, M.Y(T6_SITE.lat), C.star, 1.8, [7, 5]); });
    // a4 «lingers»: the bars
    const ba = fade(t, cue('a4', 0), 0.5);
    if (ba > 0) {
      t6LatBars(M, bx, 112, inc, ba);
      grp(ba, () => text(T('time at each latitude'), bx + T6SG * 60, B.y - 14, C.b, F.UI(15, 700)));
      if (sl > 0) grp(sl, () => tagPad(T('the site'), bx + T6SG * 92, M.Y(T6_SITE.lat) + 20, C.star, F.UI(15, 800)));
    }
  });
  // the column: readouts, the curve, the swing, the term, the clock
  grp(a, () => {
    const xa = T6COL - T6SG * 96, xb = T6COL + T6SG * 96;
    const r1 = fade(t, cue('a2', 0), 0.4), r2 = fade(t, cue('a2', 1), 0.4), r3 = fade(t, cue('a2', 2), 0.4);
    if (r1 > 0) grp(r1, () => readout(T('altitude'), t6Km(550), xa, 132, C.text, 180));
    const moving = t > cue('a3', 0) && inc > 45;
    if (r2 > 0) grp(r2, () => readout(T('inclination'), Math.round(inc) + '°', xb, 132, moving ? C.star : C.b, 180));
    if (r3 > 0) grp(r3, () => {
      const six = t > cue('a3', 1);
      readout(T('passes a day'), six ? T('more than 6') : String(Math.round(K4.passStats(Math.round(inc)).passes)), T6COL, 242, six ? C.star : C.text, 260);
    });
    const ca = window01(t, cue('a3', 2), cue('a4', 0) + 0.3, 0.4, 0.5);
    if (ca > 0) grp(ca, () => {
      const gx = RX(900, 300) + 26, gy = 334;
      text(T('passes a day, by inclination'), gx + 150, gy - 22, C.ink2, F.UI(16, 700));
      passCurve(gx, gy, 300, 118, { inc: inc });
    });
    const sw = window01(t, cue('a4', 1), S('a5') + 0.2, 0.4, 0.4);
    if (sw > 0) t6Swing(T6COL, 400, t, sw);
    const tm = fade(t, cue('a5', 0), 0.45);
    if (tm > 0) grp(tm, () => text(T('inclined orbit'), T6COL, 360, C.b, F.DISP(58)));
    const ck = fade(t, cue('a5', 2), 0.4);
    if (ck > 0) grp(ck, () => clockChip('local time drifts', T6COL, 452, C.d, 0.3 + 0.12 * (t - cue('a5', 2))));
  });
}

/* ================================================================== B · light and dark; a first constellation */
// the local time of the two daily pass series (as lightChart in the kit: an orbit like the space station's, a site at 32° N)
const T6L = (function () {
  const a = K4.RE + 500, inc = 51.6, drift = (K4.nodeRate(a, 0, inc) - K4.SUN_RATE) / 15;
  const u1 = Math.asin(Math.sin(32 * D2R) / Math.sin(inc * D2R)), d1 = Math.atan2(Math.cos(inc * D2R) * Math.sin(u1), Math.cos(u1)) / D2R / 15, SER = [d1, 12 - d1], BASE = 9 - d1;
  const lt = (day, s, r) => (((BASE + SER[r] + drift * day + (s ? 6 : 0)) % 24) + 24) % 24, lit = (v) => v >= 6 && v <= 18;
  const ok = (d, s) => lit(lt(d, s, 0)) || lit(lt(d, s, 1));
  let dark0 = -1, dark1 = -1; for (let d = 0; d < 120; d++) if (!ok(d, 0)) { if (dark0 < 0) dark0 = d; if (dark1 < 0 || d === dark1 + 1) dark1 = d; else if (d > dark1 + 1) break; }
  return { ok: ok, dark: [dark0, dark1 + 1], wrap: 24 / Math.abs(drift) };
})();
function t6Strip(x, y, w, okf, up, a, label, lcol) {
  grp(a, () => {
    for (let d = 0; d < up; d++) { ctx.fillStyle = okf(d) ? rgba(C.c, 0.85) : rgba(C.d, 0.85); ctx.fillRect(x + d / 120 * w, y, w / 120 + 0.5, 14); }
    ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(x, y, w, 14); ctx.restore();
    text(T(label), x - 10, y + 7, lcol || C.muted, F.UI(15, 700), 'right');
  });
}
function t6TopView(t, a) {                  // the Earth from above the pole, the Sun to the right; plane lines through the centre
  const [cx, cy] = T6TV, R = 46, L = 104;
  grp(a, () => {
    sunDisc(cx + 172, cy + 4, 12); text(T('Sun'), cx + 172, cy + 36, C.flare, F.UI(14, 700));
    earth(cx, cy, R);
    ctx.save(); ctx.fillStyle = rgba('#000006', 0.6); ctx.beginPath(); ctx.arc(cx, cy, R, Math.PI / 2, 3 * Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.restore();   // night side, away from the Sun
    const planes = [[30, C.b, 1, 'plane 1'], [120, C.c, fade(t, cue('b3', 1), 0.5), 'plane 2']];
    planes.forEach(([ang, col, pa, lab], j) => grp(pa, () => {
      const u = [Math.cos(ang * D2R), -Math.sin(ang * D2R)];
      line(cx - u[0] * L, cy - u[1] * L, cx + u[0] * L, cy + u[1] * L, col, 3);
      tagPad(T(lab), cx + u[0] * (L + 30), cy + u[1] * (L + 30) - (j ? 0 : 4), col, F.UI(14, 700));
      const s = Math.cos((t - S('b3')) * 1.6 + j * 1.2);
      sat(cx + u[0] * L * 0.86 * s, cy + u[1] * L * 0.86 * s, j ? 0 : 1); if (j) dot(cx + u[0] * L * 0.86 * s, cy + u[1] * L * 0.86 * s, 5, col);
      if (j === 0) { const s2 = fade(t, cue('b3', 0), 0.4) * (1 - fade(t, cue('b3', 1), 0.4) * 0.4); if (s2 > 0) grp(s2, () => orbDot(cx - u[0] * L * 0.86 * s, cy - u[1] * L * 0.86 * s, C.b, 4.5)); }
    }));
    const fr = fade(t, cue('b4', 2), 0.5);
    if (fr > 0) grp(fr, () => { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.4; rrect(cx - L - 54, cy - L - 22, 2 * L + 108, 2 * L + 40, 18); ctx.stroke(); ctx.restore(); tagPad(T('one system'), cx, cy + L + 18, C.star, F.UI(18, 800)); });
  });
}
function t6SceneB(t) {
  const a = Math.min(fade(t, S('T1') + 0.2, 0.5), fadeOut(t, S('T2'), 0.5));
  if (a <= 0) return;
  const B = T6CH, up = Math.min(120, 120 * t6ease(t, S('b1') + 0.3, Math.max(2, cue('b1', 1) + 0.6 - S('b1') - 0.3)));
  const two = fade(t, cue('b3', 2), 0.5);
  grp(a, () => {
    text(T('local time of the passes'), B.x + B.w / 2, B.y - 44, C.ink2, F.UI(18, 700));
    const L = lightChart(B.x, B.y, B.w, B.h, { days: 120, sats: two > 0 ? 2 : 1, upTo: up, strips: 0, cols: [C.b, C.c] });
    if (two > 0 && two < 1) grp(1 - two, () => lightChart(B.x, B.y, B.w, B.h, { days: 120, sats: 1, upTo: up, strips: 0, cols: [C.b, C.c] }));
    text(T('day'), B.x + B.w + 10, L.Y(12), hx(C.star, 'cc'), F.UI(15, 700), 'left');
    text(T('night'), B.x + B.w + 10, L.Y(2.5), C.muted, F.UI(15, 700), 'left');
    text(T('days'), B.x + B.w + 30, B.y + B.h + 15, C.muted, F.UI(14, 600));
    // b1 «two months»: the bracket of one full turn
    const br = window01(t, cue('b1', 1), cue('b2', 1), 0.4, 0.4);
    if (br > 0) grp(br, () => {
      const x0 = L.X(0), x1 = L.X(T6L.wrap), y = B.y - 8;
      line(x0, y, x1, y, C.star, 2); line(x0, y, x0, y + 8, C.star, 2); line(x1, y, x1, y + 8, C.star, 2);
      tagPad(T('≈ 2 months'), (x0 + x1) / 2, y - 2, C.star, F.UI(17, 800));
    });
    // b2: the strip of plane 1, the dark stretch, the camera
    const sy = B.y + B.h + 32;
    const s1 = fade(t, cue('b2', 0), 0.4);
    if (s1 > 0) t6Strip(B.x, sy, B.w, (d) => T6L.ok(d, 0), up, s1, 'plane 1', C.b);
    const dk = window01(t, cue('b2', 1), S('T2'), 0.4, 0.4);
    if (dk > 0) grp(dk * fadeOut(t, cue('b4', 0), 0.5), () => {
      const x0 = L.X(T6L.dark[0]), x1 = L.X(T6L.dark[1]);
      ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2; rrect(x0 - 3, B.y + 2, x1 - x0 + 6, B.h - 4, 6); ctx.stroke(); ctx.restore();
      tagPad(T('about 10 days'), (x0 + x1) / 2, B.y + 22, C.d, F.UI(16, 800));
    });
    const cam = window01(t, cue('b2', 2), cue('b4', 0), 0.4, 0.4);
    if (cam > 0) grp(cam, () => {
      const x = L.X((T6L.dark[0] + T6L.dark[1]) / 2), y = L.Y(12);
      cameraIcon(x, y, 1.0, C.ink2); crossMark(x + 20, y - 14, 1.1, C.d);
      tagPad(T('all passes at night'), x, y + 34, C.d, F.UI(15, 700));
    });
    // b3 «six»: plane 2; b4 «daylight»: together
    if (two > 0) t6Strip(B.x, sy + 20, B.w, (d) => T6L.ok(d, 1), up, two, 'plane 2', C.c);
    const tg = fade(t, cue('b4', 0), 0.5);
    if (tg > 0) {
      t6Strip(B.x, sy + 46, B.w, (d) => T6L.ok(d, 0) || T6L.ok(d, 1), up, tg, 'together', C.c);
      grp(tg, () => checkMark(B.x + B.w + 22, sy + 53, 1.1, C.ok));
    }
  });
  // the column
  grp(a, () => {
    const r = fade(t, cue('b1', 0), 0.4) * fadeOut(t, S('b3'), 0.4);
    if (r > 0) grp(r, () => readout(T('earlier every day'), T('23 min a day'), T6TV[0], 214, C.b, 230));
    const tv = fade(t, S('b3'), 0.5);
    if (tv > 0) t6TopView(t, tv);
    const n1 = window01(t, cue('b3', 0) + 0.3, cue('b3', 2), 0.4, 0.4);
    if (n1 > 0) grp(n1, () => text(T('same plane: the same hours'), T6TV[0], 380, C.b, F.UI(18, 700)));
    const n2 = window01(t, cue('b3', 2), cue('b4', 1), 0.4, 0.4);
    if (n2 > 0) grp(n2, () => text(T('90°: six hours later'), T6TV[0], 380, C.c, F.UI(18, 700)));
    const tm = fade(t, cue('b4', 1), 0.5);
    if (tm > 0) grp(tm, () => text(T('constellation'), T6TV[0], 410, C.star, F.DISP(56)));
  });
}

/* ================================================================== C · a constellation for continuous coverage */
const T6W = {};
function t6Walk(P, S, h, star, inc) { const k = [P, S, h, star, inc].join('|'); return T6W[k] || (T6W[k] = K4.walker(P, S, h, star, inc)); }
const T6COLS = [C.a, C.b, C.c, C.e, C.ice, C.star];
// a constellation on the map: o {sats, h, t, shown (planes, fractional), cover, shade (darker green where more are in view), dots, caps (circle strokes)}
function t6Const(M, o) {
  const shown = o.shown === undefined ? 99 : o.shown, sats = o.sats.filter((s) => s.plane < Math.ceil(shown - 1e-9));
  const c = K4.coverage(sats, o.h, o.t || 0), G = K4.cells(), SH = [0, 0.2, 0.3, 0.4, 0.52];
  if (o.cover > 0) grp(o.cover, () => { for (let k = 0; k < c.n.length; k++) M.cell(G.la[k] - 3, G.lo[k] - 3, G.la[k] + 3, G.lo[k] + 3, c.n[k] ? rgba(C.c, o.shade ? SH[Math.min(c.n[k], 4)] + 0.08 : 0.42) : rgba(C.d, 0.45)); });
  if (o.caps > 0) grp(o.caps, () => sats.forEach((s, k) => M.cap(c.pos[k][3], c.pos[k][4], K4.lam(o.h, 8.2), null, hx(C.c, 'cc'), 1.3)));
  if (o.dots !== 0) M.clip(() => sats.forEach((s, k) => grp((o.dots === undefined ? 1 : o.dots) * Math.min(1, (shown - s.plane) * 2), () => {
    const xy = M.xy(c.pos[k][3], c.pos[k][4]); orbDot(xy[0], xy[1], o.col || T6COLS[s.plane % 6], sats.length > 40 ? 3.6 : 4.6);
  })));
  return c;
}
function t6TsimI(t) { return 240 * glide(t, cue('c1', 2), cue('c4', 0) - 0.2, cue('c4', 0) + 0.8); }      // the low constellation's clock (s), it halts in c4
function t6TsimG(t) { return 1500 * Math.max(0, t - cue('c4', 1)); }
function t6Shown(t) { return 1 + 4 * lin(t, cue('c3', 0), Math.max(1.2, cue('c3', 1) + 0.5 - cue('c3', 0))) + lin(t, cue('c3', 1) + 1.4, 0.5); }
function t6SceneC(t) {
  const a = Math.min(fade(t, S('T2') + 0.2, 0.5), fadeOut(t, S('c5'), 0.5));
  if (a <= 0) return;
  const B = T6C, ti = t6TsimI(t), gps = fade(t, cue('c4', 1), 0.6), lowA = 1 - fade(t, cue('c4', 0) + 0.2, 0.6);
  let cov = null, view = null;
  grp(a, () => {
    const M = worldMap(B.x, B.y, B.w, B.h, {});
    const on = fade(t, cue('c1', 1), 0.5);
    if (on < 1 && lowA > 0) grp((1 - on) * lowA, () => M.clip(() => { ctx.fillStyle = rgba(C.d, 0.45); ctx.fillRect(B.x, B.y, B.w, B.h); }));
    if (on > 0 && lowA > 0) grp(on * lowA, () => {
      const crowd = fade(t, cue('c2', 2), 0.5) * fadeOut(t, S('c3') + 0.2, 0.5), sixP = t > S('c3') + 0.2;
      if (!sixP) {
        if (crowd < 1) grp(1 - crowd, () => { cov = t6Const(M, { sats: t6Walk(1, 11, 780, true), h: 780, t: ti, cover: 1, caps: window01(t, cue('c1', 1), cue('c2', 1), 0.4, 0.6), col: C.a }); });
        if (crowd > 0) grp(crowd, () => { const c2 = t6Const(M, { sats: t6Walk(1, 16, 780, true), h: 780, t: ti, cover: 1, col: C.a }); if (crowd > 0.5) cov = c2; });
      } else cov = t6Const(M, { sats: t6Walk(6, 11, 780, true), h: 780, t: ti, cover: 1, shown: t6Shown(t) });
      const st = window01(t, cue('c2', 0), cue('c3', 0), 0.4, 0.4);
      if (st > 0) grp(st, () => { let lon = K4.wrap(-K4.ROT * ti); if (M.X(lon) < B.x + 90 || M.X(lon) > B.x + B.w - 90) lon = K4.wrap(lon + 180); tagPad(T('one strip'), M.X(lon), M.Y(-12), C.c, F.UI(18, 800)); });
    });
    // c4 «twenty thousand»: one circle swells with the altitude
    const sw = window01(t, cue('c4', 0), cue('c4', 1) + 0.4, 0.4, 0.5);
    if (sw > 0) grp(sw, () => {
      let p = null; t6Walk(6, 11, 780, true).forEach((s) => { const q = K4.sub(s, ti); if (!p || Math.abs(q[0]) + Math.abs(q[1] - 10) * 0.5 < Math.abs(p[0]) + Math.abs(p[1] - 10) * 0.5) p = q; });
      const h = t6Alt(t);
      M.cap(p[0], p[1], K4.lam(h, 8.2), rgba(C.c, 0.3), C.c, 2); const xy = M.xy(p[0], p[1]); orbDot(xy[0], xy[1], C.a, 5);
    });
    if (gps > 0) grp(gps, () => { cov = t6Const(M, { sats: t6Walk(6, 4, 20200, false, 55), h: 20200, t: t6TsimG(t), cover: 1, shade: 1 }); });
    // c4 «four»: the satellites in view over the site
    const pv = fade(t, cue('c4', 2), 0.4);
    if (pv > 0 && cov && gps > 0.5) grp(pv, () => {
      const lam = Math.cos(K4.lam(20200, 8.2)), s0 = Math.sin(T6_SITE.lat * D2R), c0 = Math.cos(T6_SITE.lat * D2R);
      const v = [c0 * Math.cos(T6_SITE.lon * D2R), c0 * Math.sin(T6_SITE.lon * D2R), s0]; let n = 0;
      cov.pos.forEach((q) => { if (v[0] * q[0] + v[1] * q[1] + v[2] * q[2] >= lam) n++; }); view = n;
      const xy = M.xy(T6_SITE.lat, T6_SITE.lon); dot(xy[0], xy[1], 6, C.star); circle(xy[0], xy[1], 6, C.text, 1.5);
      tagPad(T('in view') + ': ' + n, xy[0], xy[1] - 26, C.star, F.UI(18, 800));
    });
  });
  // the column
  grp(a, () => {
    const ph = fade(t, S('c1') + 0.3, 0.4) * fadeOut(t, cue('c1', 1), 0.5);
    if (ph > 0) grp(ph, () => {
      phoneIcon(T6CC, 250, 1.1, { bars: 0 });
      grp(fade(t, cue('c1', 0), 0.4), () => { const ls = fitLines(T('a satellite in the sky at every moment'), F.UI(19, 700), 300); ls.forEach((s, i) => text(s, T6CC, 340 + 26 * i, C.text, F.UI(19, 700))); });
      tagPad(T('gap in coverage'), B.x + B.w / 2, B.y + B.h / 2, C.d, F.UI(22, 800));
    });
    const r = fade(t, cue('c1', 1), 0.4);
    if (r <= 0) return;
    grp(r, () => {
      const nSat = t < cue('c2', 2) + 0.2 ? '11' : t < S('c3') + 0.3 ? '16' : t < cue('c3', 2) ? String(11 * Math.ceil(t6Shown(t) - 1e-9)) : t < cue('c4', 1) ? '6 × 11 = 66' : '6 × 4 = 24';
      readout(T('satellites'), nSat, T6CC, 128, t > cue('c3', 2) && t < cue('c4', 0) ? C.star : C.text, 300);
      const h = t6Alt(t);
      readout(T('altitude'), t6Km(K4.fmt(Math.round(h / 10) * 10)), T6CC, 236, t > cue('c4', 0) && t < cue('c4', 0) + 2.6 ? C.star : C.text, 300);
      const ca = fade(t, cue('c2', 1), 0.4);
      if (ca > 0 && t < cue('c4', 0) + 0.3) grp(ca * fadeOut(t, cue('c4', 0), 0.3), () => {
        const v = t < S('c3') + 0.3 || !cov ? '≈ 30%' : Math.round(cov.frac * 100) + '%';
        readout(T('coverage'), v, T6CC, 344, C.c, 300);
      });
      const ir = window01(t, cue('c3', 3), cue('c4', 0) + 0.2, 0.4, 0.4);
      if (ir > 0) grp(ir, () => iconChip('Iridium · 780 km', T6CC, 440, C.star, null, { stroke: C.star }));
      const lg = fade(t, cue('c4', 2), 0.4);
      if (lg > 0) grp(lg, () => {
        text(T('satellites in view'), T6CC, 330, C.muted, F.UI(16, 700));
        for (let k = 1; k <= 4; k++) { const x = T6CC + T6SG * (k - 2.5) * 56; ctx.fillStyle = rgba(C.c, [0, 0.28, 0.38, 0.48, 0.6][k]); ctx.fillRect(x - 24, 348, 48, 26); text(k === 4 ? '4+' : String(k), x, 362, C.text, F.SN(16)); }
      });
      const gp = fade(t, cue('c4', 3), 0.4);
      if (gp > 0) grp(gp, () => iconChip('GPS · 20,200 km', T6CC, 440, C.star, null, { stroke: C.star }));
    });
  });
}
function t6Alt(t) { return mixN(780, 20200, t6ease(t, cue('c4', 0), Math.max(1.5, cue('c4', 1) - cue('c4', 0) - 0.4))); }

/* ================================================================== C5, D · the ruler: the price of altitude in satellites; 2026 */
const T6RK = 0.0235, T6RC = [150, 320];
const t6RX = (km) => T6RC[0] + (6371 + km) * T6RK;
// the shells of 2026, as dots on rings (shells() of the kit spreads n dots round the whole ring; here they sit where the ring is on screen)
function t6Ring(km, n, col, a0, a1, r, a, seed, thick) {
  const rnd = prng(seed || 5), R0 = (6371 + km) * T6RK;
  grp(a, () => { for (let i = 0; i < n; i++) { const th = thick ? a0 + (a1 - a0) * rnd() : a0 + (a1 - a0) * (i + 0.5) / n, rr = R0 + (thick ? (rnd() - 0.5) * thick * T6RK : 0); dot(T6RC[0] + rr * Math.cos(th), T6RC[1] - rr * Math.sin(th), r, col); } });
}
function t6SceneD(t) {
  const a = Math.min(fade(t, S('c5'), 0.5), fadeOut(t, S('T4'), 0.5));
  if (a <= 0) return;
  const dim = 1 - 0.75 * fade(t, cue('d3', 0), 0.6), cy = T6RC[1];
  grp(a, () => {
    grp(dim, () => {
      altRuler({ cx: T6RC[0], cy: cy, k: T6RK, leo: 1, meo: 1, geo: 1, meoA: 0.06 });
      line(t6RX(35786), cy - 14, t6RX(35786), cy + 14, C.b, 3); tagPad(t6Km('35,786'), t6RX(35786) - 70, cy + 44, C.b, F.SN(16));
    });
    // c5: the chip, the marker coming down, the counts growing
    const ch = window01(t, cue('c5', 0), S('d1') + 0.5, 0.4, 0.5);
    if (ch > 0) grp(ch, () => iconChip('the price of altitude', 640, 92, C.d, (x, y) => coinStack(x, y + 9, 0.6, 3), { stroke: C.d }));
    const stops = [[35786, '3', C.b, 0], [20200, '24', C.a, 1], [780, '66', C.c, 2]];
    const mk = window01(t, cue('c5', 0), cue('d1', 2) + 0.4, 0.4, 0.4), mkDot = fadeOut(t, S('d1') + 0.3, 0.4);
    if (mk > 0) grp(mk, () => {
      const u = lin(t, cue('c5', 1), 2.4), km = u < 0.45 ? mixN(35786, 20200, t6ease(u / 0.45, 0, 1)) : mixN(20200, 780, t6ease((u - 0.45) / 0.55, 0, 1)), x = t6RX(km);
      stops.forEach(([sk, n, col, j]) => {
        const reach = (j === 0 ? fade(t, cue('c5', 0) + 0.2, 0.3) : (km <= sk + 1 ? 1 : 0)) * fadeOut(t, cue('d1', j), 0.4);
        if (reach > 0) grp(reach, () => { const xx = t6RX(sk); line(xx, cy - 10, xx, cy - 40, col, 1.5); tagPad(n, xx, cy - 64 - 34 * j, col, F.SN(22 + 6 * j)); });
      });
      grp(mkDot, () => { dot(x, cy, 7, C.star); circle(x, cy, 7, C.text, 1.5); });
      if (fade(t, cue('c5', 1), 0.3) > 0) arrowP(x + 40, cy + 28, x - 10, cy + 28, fade(t, cue('c5', 1), 0.3) * (1 - lin(t, cue('c5', 1) + 2.4, 0.3)), C.star, 2.4);
    });
    // d1: the shells
    const geo = fade(t, cue('d1', 0), 0.4), meo = fade(t, cue('d1', 1), 0.4), iri = fade(t, cue('d1', 2), 0.4), swm = fade(t, cue('d1', 2) + 0.8, 0.6);
    const thick = 1 + 1.6 * fade(t, cue('d3', 3), 0.8);
    if (geo > 0) grp(geo * dim, () => { t6Ring(35786, 3, C.star, -0.16, 0.16, 6, 1); tagPad('GEO · 3', t6RX(35786) - 64, cy - 150, C.b, F.UI(19, 800)); });
    if (meo > 0) grp(meo * dim, () => { t6Ring(20200, 5, C.a, -0.5, 0.5, 4.5, 1); t6Ring(23222, 5, hx(C.a, 'aa'), -0.46, 0.46, 3.5, 1); tagPad('GPS · 24', t6RX(20200) - 40, cy - 210, C.a, F.UI(19, 800)); tagPad(T('navigation'), 150 + Math.sqrt(695 * 695 - 262 * 262) + 4, cy - 262, hx(C.a, 'cc'), F.UI(16, 700)); });
    if (iri > 0) grp(iri, () => { t6Ring(780, 66, C.c, 0, 2 * Math.PI, 2.6, 1); tagPad('Iridium · 66', t6RX(780) + 74, cy - 120, C.c, F.UI(18, 800)); line(t6RX(780) + 4, cy - 10, t6RX(780) + 40, cy - 104, hx(C.c, '99'), 1.2); });
    if (swm > 0) grp(swm, () => { t6Ring(450, Math.round(900 * thick), rgba(C.text, 0.8), 0, 2 * Math.PI, 1.3, 1, 11, 260 * thick); tagPad('Starlink', T6RC[0] + 70, cy + 190, C.text, F.UI(19, 800)); });
    // d2: the counter and the bar of all active satellites
    const ct = window01(t, cue('d2', 0), S('T4'), 0.4, 0.4);
    if (ct > 0) grp(ct * dim, () => { const v = Math.round(11000 * t6ease(t, cue('d2', 0), 1.4) / 100) * 100; tagPad(t > cue('d2', 0) + 1.4 ? T('more than 11,000') : K4.fmt(v), T6RC[0] + 70, cy + 222, C.star, F.SN(22)); });
    const bar = window01(t, cue('d2', 1), cue('d3', 0) + 0.3, 0.4, 0.5);
    if (bar > 0) grp(bar, () => {
      const x0 = 470, w = 560, y = 502, f = 2 / 3 * t6ease(t, cue('d2', 1) + 0.2, 0.9), bx = HE ? x0 + w - w * f : x0;
      text(T('all active satellites'), x0 + w / 2, y - 22, C.ink2, F.UI(18, 700));
      ctx.save(); ctx.fillStyle = rgba(C.panel, 0.9); ctx.fillRect(x0, y, w, 34); ctx.fillStyle = rgba(C.c, 0.85); ctx.fillRect(bx, y, w * f, 34); ctx.strokeStyle = C.line; ctx.strokeRect(x0, y, w, 34); ctx.restore();
      grp(fade(t, cue('d2', 1) + 0.9, 0.3), () => { text('Starlink', HE ? x0 + w - w / 3 : x0 + w / 3, y + 18, C.sky, F.UI(19, 800)); text(T('about two thirds'), HE ? x0 + w - w / 3 : x0 + w / 3, y + 52, C.c, F.UI(16, 700)); });
    });
    // d3: the deal
    const dl = fade(t, cue('d3', 0), 0.5);
    if (dl > 0) grp(dl, () => {
      const cx = 760, cyB = 132, gA = lin(t, cue('d3', 1) - 0.4, 0.6), cA = lin(t, cue('d3', 2), 0.6);
      dealScale(cx, cyB, { s: 0.95, givesA: gA, costsA: cA, gives: 'buy', costs: 'pay' });
      const gx = cx - T6SG * 143, kx = cx + T6SG * 143;
      [['a delay of milliseconds', cue('d3', 1)], ['a strong signal', cue('d3', 1) + 0.6]].forEach(([s, t0], k) => {
        const p = pop(t, t0, 0.4); popAt(p, gx, 316 + 52 * k, () => iconChip(s, gx, 316 + 52 * k, C.c, k ? (x, y) => flatAntenna(x, y - 4, 0.6) : null, { stroke: C.c, font: F.UI(19, 700), h: 42 }));
      });
      const rk = pop(t, cue('d3', 2) + 0.3, 0.4);
      popAt(rk, kx, 316, () => { for (let i = 0; i < 7; i++) rocketIcon(kx + (i - 3) * 22, 300, 0.62); iconChip('thousands of launches', kx, 342, C.d, null, { stroke: C.d, font: F.UI(19, 700), h: 40 }); });
      const cr = pop(t, cue('d3', 3), 0.4);
      popAt(cr, kx, 396, () => iconChip('a crowded low orbit', kx, 396, C.d, null, { stroke: C.d, font: F.UI(19, 700), h: 40 }));
    });
  });
}

/* ================================================================== E · from the mission to the orbit */
const T6_QS = [
  ['What to see?', (x, y) => { earth(x, y, 9); ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 9, -1.1, -0.2); ctx.stroke(); ctx.restore(); }],
  ['In how much detail?', (x, y) => pixelGlyph(x + 4, y + 4, 0.72)],
  ['How often?', (x, y) => { circle(x, y, 10, C.text, 2); line(x, y, x, y - 6, C.text, 2); line(x, y, x + 5, y + 3, C.text, 2); }],
  ['From where?', (x, y) => { earth(x, y, 9); dot(x + 3, y - 4, 3, C.star); }]
];
function t6Questions(t) {
  const a = window01(t, S('T4') + 0.3, S('e2') + 0.2, 0.5, 0.5);
  if (a <= 0) return;
  grp(a, () => {
    kicker(T('THE FOUR QUESTIONS OF THE CHAPTER'), 640, 176, C.star);
    const cf = fade(t, S('e1') + 0.2, 0.5);
    grp(cf, () => { card(60, 220, 1160, 170, C.line, 'b0'); saticon(X(120), 305, 1.6, 0); });
    const back = smooth(t, S('e1') + 0.6, 1.2);
    if (back > 0) grp(fadeOut(t, cue('e1', 0), 0.5), () => curveArrow(X(1120), 440, X(180), 440, -60 * T6SG, back, hx(C.star, 'aa'), 2.6));
    T6_QS.forEach(([s, icon], i) => {
      const x = X(312 + 262 * i), y = 305, p = pop(t, cue('e1', i), 0.4);
      grp(fade(t, S('e1') + 1.0 + 0.3 * i, 0.3), () => { ctx.save(); ctx.strokeStyle = hx(C.muted, '77'); ctx.setLineDash([5, 5]); rrect(x - 118, y - 24, 236, 48, 24); ctx.stroke(); ctx.restore(); text(String(i + 1), x, y + 1, C.muted, F.NUM(26)); });
      popAt(p, x, y, () => iconChip(s, x, y, C.text, icon, { font: F.UI(20, 700) }));
    });
  });
}
const T6_ROWS = [
  ['an antenna that never moves', 'geostationary', 'no coverage at the poles', C.b, 'geo'],
  ['the far north', 'Molniya', 'tracking antennas, three satellites', C.e, 'heo'],
  ['imaging the whole world', 'sun-synchronous, repeat, frozen', 'a visit once every few days', C.b, 'sso'],
  ['coverage at every moment', 'constellation', 'dozens to thousands of satellites', C.a, 'const']
];
function t6TableX(c) { let s = T6TB.x; for (let i = 0; i < c; i++) s += T6TB.cw[i]; return s; }
function t6Table(t) {
  const a = window01(t, S('e2'), S('T5'), 0.5, 0.5);
  if (a <= 0) return;
  const tb = T6TB, cw = tb.cw, tw = cw.reduce((p, q) => p + q, 0), rowY = (i) => tb.y + 28 + tb.rh * (i + 0.5);
  const glow = fade(t, cue('e3', 1), 0.5);
  grp(a, () => {
    [['The mission needs', 0, C.muted], ['The orbit', 2, C.muted], ['You give up', 3, C.d]].forEach(([s, c, col]) => text(T(s), X(t6TableX(c) + 12), tb.y, col, F.UI(21, 800), AL('left')));
    line(X(tb.x), tb.y + 22, X(tb.x + tw), tb.y + 22, C.line, 1.5);
    if (glow > 0) grp(glow, () => { ctx.save(); ctx.fillStyle = rgba(C.d, 0.15); ctx.strokeStyle = hx(C.d, 'aa'); ctx.lineWidth = 1.5; rrect(RX(t6TableX(3), cw[3]), tb.y - 22, cw[3], tb.rh * 4 + 52, 12); ctx.fill(); ctx.stroke(); ctx.restore(); });
    T6_ROWS.forEach((r, i) => {
      const y = rowY(i), tn = Math.max(S('e2') + 0.4 + 0.25 * i, cue('e2', i) - 1.5), no = fade(t, tn, 0.4), oo = fade(t, cue('e2', i), 0.4);
      line(X(tb.x), y + tb.rh / 2, X(tb.x + tw), y + tb.rh / 2, rgba('#ffffff', 0.08), 1);
      const cell = (s, c, col, f) => { const ls = fitLines(T(s), f, cw[c] - 24); ls.forEach((q, k) => text(q, X(t6TableX(c) + 12), y + (k - (ls.length - 1) / 2) * 24, col, f, AL('left'))); };
      if (no > 0) grp(no, () => cell(r[0], 0, C.text, F.UI(21, 600)));
      if (oo > 0) grp(oo, () => {
        orbitGlyph(r[4], X(t6TableX(1) + cw[1] / 2), y, 0.42, t);
        cell(r[1], 2, r[3], F.UI(21, 800));
        cell(r[2], 3, C.d, F.UI(19, 600));
      });
    });
    // e3 «best»: an empty fifth row, struck out
    const bo = fade(t, cue('e3', 0), 0.4);
    if (bo > 0) grp(bo, () => {
      const y = rowY(4), s = T('the best orbit'), w = measure(s, F.UI(21, 800)), x0 = X(t6TableX(2) + 12);
      ctx.save(); ctx.strokeStyle = hx(C.muted, '88'); ctx.setLineDash([5, 5]); rrect(X(tb.x) - (HE ? tw : 0), y - tb.rh / 2 + 6, tw, tb.rh - 12, 10); ctx.stroke(); ctx.restore();
      text(s, x0, y, C.ink2, F.UI(21, 800), AL('left'));
      const p = smooth(t, cue('e3', 0) + 0.6, 0.5); if (p > 0) partLine(x0 - T6SG * 8, y, x0 + T6SG * (w + 8), y, p, C.d, 3.5);
    });
    // e3 «requirements»: the gold arrow, from the needs to the orbit
    const ar = smooth(t, cue('e3', 2), 0.8);
    if (ar > 0) {
      const x0 = X(t6TableX(0) + 40), x1 = X(t6TableX(2) + 30), y = tb.y - 34;
      arrowP(x0, y, x1, y, ar, C.star, 3.4);
      grp(fade(t, cue('e3', 2) + 0.4, 0.4), () => text(T('start here'), x0, y - 22, C.star, F.UI(18, 800), AL('left')));
    }
  });
}

/* ================================================================== F · takeaways and the next chapter */
let T6NOW = 0;
function t6Items() {
  const f1 = F.UI(26, 700), f2 = F.UI(22, 700), mx = X(1088);
  return [
    (x, y) => {
      text(T('A satellite lingers near its northernmost latitude'), x, y - 20, C.text, f1, AL('left'));
      grp(fade(T6NOW, cue('f2', 1) - 1.2, 0.4), () => t6Runs([[T('inclination just above the site:'), C.text], [T('more than 6 passes a day'), C.star]], x, y + 22, f2, 'start'));
      const M = worldMap(mx - 100, y - 48, 200, 96, { lon0: 35, lat0: 20, scale: 200 / 110, grid: 0.6 });
      M.track(t6Trk(45), rgba(C.b, 0.8), 1.2); M.parallel(45, hx(C.b, 'aa'), 1.2, [4, 4]);
      M.cap(T6_SITE.lat, T6_SITE.lon, K4.lam(550, 10), rgba(C.star, 0.18), C.star, 1.4); M.dot(T6_SITE.lat, T6_SITE.lon, 3.5, C.star);
      const p6 = K4.sub({ a: K4.RE + 550, e: 0, inc: 45, node: 120, M0: 0 }, 3600 + 260 * Math.max(0, T6NOW - S('f2'))), q6 = M.xy(p6[0], p6[1]);
      if (q6[0] > M.x + 6 && q6[0] < M.x + M.w - 6 && q6[1] > M.y + 6 && q6[1] < M.y + M.h - 6) orbDot(q6[0], q6[1], C.b, 3.2);
    },
    (x, y) => {
      text(T('Constellation: satellites working as one system'), x, y - 20, C.text, f1, AL('left'));
      grp(fade(T6NOW, cue('f3', 1), 0.4), () => t6Runs([[T('lower orbit, more satellites:'), C.text], ['3', C.b, F.SN(22)], ['·', C.muted], [T('dozens'), C.a], ['·', C.muted], [T('thousands'), C.c]], x, y + 22, f2, 'start'));
      const M = worldMap(mx - 100, y - 50, 200, 100, { grid: 0.5 });
      t6Const(M, { sats: t6Walk(6, 11, 780, true), h: 780, t: 1200 + 120 * Math.max(0, T6NOW - S('f3')), cover: 1, dots: 1 });
    },
    (x, y) => {
      text(T('No best orbit: start from the mission requirements'), x, y - 20, C.text, f1, AL('left'));
      grp(fade(T6NOW, cue('f4', 1), 0.4), () => text(T('every choice gives up something'), x, y + 22, C.d, f2, AL('left')));
      const x0 = mx - 96, w = 192, cwm = [64, 64, 64];
      ctx.save(); ctx.fillStyle = rgba(C.panel, 0.9); ctx.fillRect(x0, y - 40, w, 80); ctx.fillStyle = rgba(C.d, 0.22); ctx.fillRect(HE ? x0 : x0 + 128, y - 40, 64, 80); ctx.strokeStyle = C.line; ctx.strokeRect(x0, y - 40, w, 80); ctx.restore();
      for (let r = 0; r < 4; r++) { const yy = y - 26 + 18 * r; cwm.forEach((cwi, c) => { const xx = HE ? x0 + w - 64 * (c + 1) + 10 : x0 + 64 * c + 10; ctx.fillStyle = c === 2 ? rgba(C.d, 0.8) : rgba(C.text, 0.35); ctx.fillRect(xx, yy - 3, 44, 6); }); }
      arrowP(HE ? x0 + w - 12 : x0 + 12, y - 52, HE ? x0 + w - 96 : x0 + 96, y - 52, 1, C.star, 2.4);
    }
  ];
}
function t6Next(t) {
  if (t < S('f5') - 0.2) return;
  const a = fade(t, S('f5') + 0.2, 0.5), cx = 640, cy = 236, R = 92, rho = 1.36, inc = 51.6, node0 = 40;
  const drift = t6ease(t, cue('f5', 1), 1.6) * (1 - t6ease(t, cue('f5', 2) + 0.3, 1.2));
  grp(a, () => {
    const G = globe(cx, cy, R, { lat0: 22, lon0: 10 + 3 * (t - S('f5')) });
    const GI = globe(cx, cy, R, { lat0: 22, lon0: 10, bare: true });
    if (drift > 0.01) GI.ring(inc, node0, rho, hx(C.muted, 'cc'), 1.6, rgba(C.muted, 0.25), [5, 5]);
    const node = node0 - 16 * drift, r = rho - 0.05 * drift;
    GI.ring(inc, node, r, C.b, 2.6, rgba(C.b, 0.3));
    const u = (t - S('f5')) * 0.8, la = Math.asin(Math.sin(inc * D2R) * Math.sin(u)) / D2R, lo = node + Math.atan2(Math.cos(inc * D2R) * Math.sin(u), Math.cos(u)) / D2R, p = GI.P(la, lo, r);
    if (!p.hid) { sat(p.x, p.y, 1); const pf = lin(t, cue('f5', 2), 1.1); if (pf > 0 && pf < 1) grp(Math.sin(Math.PI * pf), () => flame(p.x, p.y + 6, 0.5)); }
    void G;
    grp(window01(t, cue('f5', 0), cue('f5', 1) + 0.6, 0.4, 0.4), () => tagPad(T('as planned'), cx + R * rho + 40, cy - R * 0.9, C.b, F.UI(18, 800)));
    grp(fade(t, cue('f5', 1) + 1.0, 0.4) * fadeOut(t, cue('f5', 2) + 0.6, 0.4), () => qMark(cx + R * rho + 60, cy - 30, 80, C.star));
  });
  nextUp(t, cue('f5', 2) + 0.6, 'NEXT CHAPTER', 'Orbital perturbations and maneuvers', 470);
}

/* ------------------------------------------------------------------ the video */
window.VIDEO = makeVideo({
  init: () => {
    t6Setup();
    TAGS.push([S('b3') + 0.3, S('T2'), ['not to scale']]);
    TAGS.push([S('c5') + 0.3, S('T4'), ['altitude to scale']]);
    TAGS.push([S('f5') + 0.4, DUR, ['not to scale']]);
  },
  scenes: (t) => {
    T6NOW = t;
    t6Title(t, S('S0'), E('s1'));
    t6TwoWays(t); t6SceneA(t);
    t6SceneB(t);
    t6SceneC(t); t6SceneD(t);
    t6Questions(t); t6Table(t);
    takeaways(t, S('f1'), S('f5') + 0.3, t6Items(), [S('f2'), S('f3'), S('f4')]);
    t6Next(t);
  }
});
