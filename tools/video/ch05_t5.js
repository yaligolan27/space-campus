/* Chapter 5, topic 5 summary video ("station keeping and end-of-life disposal"): the scenes, on core.js, ch01_kit.js and
   ch05_kit.js. Storyboard: courses/apollo/chapters/05-perturbations-and-maneuvers/videos/plan.md (ch05_t5). Times come only from
   rows and cue words. Bilingual: every word through T(), the Hebrew below; reading-order layouts mirrored with X() (the readout
   columns, the legends, the strips' labels, the budget bar, the takeaways); the globe, the graphs (time and burn size to the
   right), the sky panel (east to the right, as in the simulation t5-box) and the orbit pictures are not mirrored.
   Names of this file start with q5. The reboost numbers: the station with its own ballistic coefficient (191 kg/m², the
   sawtooth default), the strips at 500 and 700 km with a typical satellite's (K5.B_TYP, 100 kg/m²): 14.6, 7.9 and 0.5 m/s a
   year, the chapter's 15, 8 and under 1. */
'use strict';
Object.assign(DICT, {
  'Chapter 5 · Topic 5 · Summary': 'פרק 5 · נושא 5 · סיכום', 'Station keeping and disposal': 'תחזוקת מסלול וסילוק',
  'How much fuel does staying in place take, and what do you do when it runs out?': 'כמה דלק צריך כדי להישאר במקום, ומה עושים כשהוא נגמר?',
  'where it must stay': 'איפה שצריך להישאר', 'what pushes it out': 'מה דוחף אותו החוצה', 'small burns bring it back': 'פעימות קטנות מחזירות אותו',
  'station keeping': 'תחזוקת מסלול', 'the space station': 'תחנת החלל', 'reboost': 'הרמת מסלול', 'drag takes': 'הגרר לוקח',
  'reboosts': 'הרמות מסלול', 'solar activity': 'פעילות השמש', 'medium': 'בינונית', 'peak': 'שיא',
  'a typical satellite': 'לוויין טיפוסי', 'm/s a year': 'מטר בשנייה לשנה', 'under 1': 'פחות מ-1',
  'station-keeping box': 'תיבת העמדה', 'week': 'שבוע', 'i: +0.85° a year': ltr('i: +0.85°') + ' בשנה',
  'north-south keeping': 'תחזוקת צפון-דרום', 'east-west keeping': 'תחזוקת מזרח-מערב', '75° E': ltr('75°') + ' מזרח', '105° W': ltr('105°') + ' מערב',
  'the ring from above the pole': 'הטבעת ממבט מעל הקוטב', 'stable points': 'נקודות יציבות',
  'north-south': 'צפון-דרום', 'east-west': 'מזרח-מערב', '46 m/s a year': ltr('46') + ' מטר בשנייה לשנה', 'up to 1.7': 'עד ' + ltr('1.7'),
  'nearly all the fuel': 'כמעט כל הדלק', 'no refueling': 'אין תדלוק',
  'reaching the orbit': 'הגעה למסלול', 'keeping, year by year': 'תחזוקה, שנה אחרי שנה', 'avoidance': 'התחמקות', 'disposal': 'פינוי',
  '15 × 50 = 750 m/s': ltr('15 × 50 = 750') + ' מטר בשנייה', 'one satellite': 'לוויין אחד',
  'hydrazine: 29%': 'הידרזין: ' + ltr('29%'), 'electric: under 5%': 'חשמלי: פחות מ-' + ltr('5%'), 'fuel sets the end': 'הדלק קובע את הסוף',
  'instruments: working': 'המכשירים: עובדים', 'year': 'שנה', 'in orbit': 'במסלול', 'uncontrolled': 'בלי שליטה',
  'post-mission disposal': 'סילוק בסוף החיים', 'heights exaggerated': 'הגבהים מוגזמים',
  'international guidelines (IADC, 2025)': 'ההנחיות הבין-לאומיות (IADC, 2025)', 'United States (FCC), Europe (ESA)': 'ארצות הברית (FCC), אירופה (ESA)',
  'as of December 2026': 'נכון לדצמבר 2026', 'at 800 km': 'בגובה ' + ltr('800') + ' ק״מ', '280 years': '280 שנה', '≈ 5% of the mass': 'כ-' + ltr('5%') + ' מהמסה',
  'graveyard orbit': 'מסלול קבורה', 'the geostationary ring': 'הטבעת הגאוסטציונרית', '≈ three months of keeping': 'כשלושה חודשי תחזוקה', 'the way down': 'הדרך למטה', 'the way up': 'הדרך למעלה', 'the price': 'המחיר',
  '+300 km': ltr('+300') + ' ק״מ', 'passivation': 'פסיבציה', 'pressure': 'לחץ', 'battery': 'סוללה', 'panels': 'פנלים',
  'disconnected': 'מנותקת', 'can\'t explode': 'לא יכול להתפוצץ',
  'low orbit: drag': 'מסלול נמוך: גרר',
  'fuel: a finite Δv budget that sets the length of life': 'הדלק: תקציב Δv סופי שקובע את אורך החיים',
  'down: 25 years; 5 years': 'למטה: 25 שנים; 5 שנים', 'up: +300 km': 'למעלה: ' + ltr('+300') + ' ק״מ',
  'every active satellite corrects its orbit, again and again': 'כל לוויין פעיל מתקן את המסלול שלו, שוב ושוב',
  'GEO: the Sun and the Moon, about 50 m/s a year': 'GEO: השמש והירח, כ-' + ltr('50') + ' מטר בשנייה לשנה', 'at the end of life: clear the orbit': 'בסוף החיים: מפנים את המסלול',
  'fought with fuel': 'נלחמים בהן בדלק', 'rates known in advance': 'קצב ידוע מראש',
  'Topic 6': 'נושא 6', 'Using orbital perturbations': 'שימושים בהפרעות מסלול'
});

/* ------------------------------------------------------------------ shared bits */
const q5km = (v) => HE ? ltr(v) + ' ק״מ' : v + ' km';
const q5mday = (v) => HE ? ltr('−' + v) + ' מ׳ ביום' : '−' + v + ' m a day';
const q5perYear = (v) => HE ? 'כ-' + ltr(String(v)) + ' מטר בשנייה לשנה' : '≈ ' + v + ' m/s a year';
const q5years = (v) => HE ? (v === 1 ? 'שנה אחת' : ltr(String(v)) + (v <= 10 ? ' שנים' : ' שנה')) : v + (v === 1 ? ' year' : ' years');
// the title card of ch01_kit, with the title and the question shrunk to fit the frame
function q5title(t, t0, t1, kick, title, sub) {
  grp(window01(t, t0, t1, 0.7, 0.5), () => {
    kicker(T(kick), 640, 232, C.a);
    const tt = T(title), sz = Math.min(108, Math.floor(108 * 1160 / measure(tt, F.DISP(108))));
    text(tt, 640, 316, C.text, F.DISP(sz));
    const p = smooth(t, t0 + 0.5, 1.3), x0 = X(452), x1 = X(828);
    if (p > 0) arrow(x0, 386, x0 + (x1 - x0) * p, 386, C.star, 3);
    const ss = T(sub), s2 = Math.min(30, Math.floor(30 * 1180 / measure(ss, F.UI(30, 600))));
    text(ss, 640, 446, C.ink2, F.UI(s2, 600));
  });
}
function q5pt(G, inc, node, rho, u) { const i = inc * D2R, su = Math.sin(u), cu = Math.cos(u); return G.P(Math.asin(clamp(Math.sin(i) * su, -1, 1)) / D2R, node + Math.atan2(Math.cos(i) * su, cu) / D2R, rho); }
function q5unit(ax, ay, bx, by) { const l = Math.hypot(bx - ax, by - ay) || 1; return [(bx - ax) / l, (by - ay) / l]; }
// the three small perturbation arrows on a satellite at (x, y): backward (C.d) against the unit velocity v, sideways (C.b) along s, outward (C.e) along o
function q5pushes(x, y, v, s, o, k, a) {
  grp(a === undefined ? 1 : a, () => {
    arrow(x, y, x - v[0] * 26 * k, y - v[1] * 26 * k, C.d, 2.8);
    arrow(x, y, x + s[0] * 20 * k, y + s[1] * 20 * k, C.b, 2.8);
    arrow(x, y, x + o[0] * 22 * k, y + o[1] * 22 * k, C.e, 2.8);
  });
}
// a value card (a small label over a number) whose number may hold Hebrew words; centred on (x, y)
function q5read(lbl, val, x, y, col, w) {
  const vf = F.UI(28, 700); w = w || Math.max(200, measure(val, vf) + 48, measure(lbl, F.SMALL) + 40);
  card(x - w / 2, y - 44, w, 88, null, 'e0'); text(lbl, x, y - 20, C.muted, F.SMALL); text(val, x, y + 15, col || C.text, vf);
}

/* ------------------------------------------------------------------ A: keeping a low orbit */
const Q5G = { x: 150, y: 120, w: 680, h: 330 };                     // the big sawtooth (English coordinates; RX() mirrors the block)
const Q5S = { x: 260, w: 560, h: 86, ys: { 700: 112, 500: 250, 420: 388 } };   // the three strips (top edges)
let Q5_FIRST = 140;                                                   // the day of the station's first reboost (set in init)
function q5firstBoost(alt, f, B) {                                    // the same steps as the kit's sawtooth
  let hh = alt + 5;
  for (let d = 0; d <= 365; d += 0.25) { const nh = hh - K5.decayRate(hh, f, B) * 86400 * 0.25 / 1000; if (nh <= alt - 5) return d; hh = nh; }
  return 365;
}
function q5days(t) {                                                  // the days drawn on the big sawtooth
  const s = S('a2') + 0.3, c = cue('a2', 2), e = E('a2'), c3 = cue('a3', 0);
  if (t < c) return Q5_FIRST * eio3(clamp((t - s) / (c - s))) * 0.985;
  if (t < c3) return Q5_FIRST + 14 * clamp((t - c) / Math.max(0.5, e - c));
  return mixN(Q5_FIRST + 14, 365, eio3(clamp((t - c3) / 1.4)));
}
function q5A1(t) {
  const gx = X(330), gy = 300, R = 100, inc = 51.6, node = 30, rho = 1.45, lapT = 3.4, c0 = cue('a1', 0), c1 = cue('a1', 1), P = 1.9;
  const G = globe(gx, gy, R, { lat0: 20 });
  orbit3d(G, inc, node, { rho: rho, col: C.a, w: 2.2 });
  const band = fade(t, c0, 0.5);
  if (band > 0) grp(band, () => { [1.075, 0.925].forEach((k) => G.ring(inc, node, rho * k, rgba(C.a, 0.75), 1.3, rgba(C.a, 0.14), [4, 5])); const p = q5pt(G, inc, node, rho * 1.075, Math.PI * 0.62); tagPad('where it must stay', p.x, p.y - 22, C.a, F.UI(16, 700)); });
  // how far the perturbations have pushed it off the ring (a share of rho): creeping out from 'held', brought back by a burn every P s from 'burns'
  let dev = 0, kick = null;
  if (t > c0 && t <= c1) dev = 0.062 * (1 - Math.exp(-(t - c0) / 1.1));
  else if (t > c1) {
    const k = Math.floor((t - c1) / P), s = (t - c1) - k * P, d0 = k === 0 ? 0.062 * (1 - Math.exp(-(c1 - c0) / 1.1)) : 0.062;
    dev = s < 0.3 ? d0 * (1 - s / 0.3) : 0.062 * (s - 0.3) / (P - 0.3); kick = c1 + k * P;
  }
  const u = 2 * Math.PI * (t - S('a1')) / lapT - dev * 1.6, sp = q5pt(G, inc, node, rho * (1 + dev), u), sv = q5pt(G, inc, node, rho * (1 + dev), u + 0.06);
  if (!sp.hid) {
    sat(sp.x, sp.y, 1);
    const pa = fade(t, c0, 0.4);
    if (pa > 0) {
      const lat = Math.asin(Math.sin(inc * D2R) * Math.sin(u)) / D2R, lon = node + Math.atan2(Math.cos(inc * D2R) * Math.sin(u), Math.cos(u)) / D2R;
      const ft = G.P(0, lon, rho * Math.cos(lat * D2R)), ds = q5unit(sp.x, sp.y, ft.x, ft.y), dv = q5unit(sp.x, sp.y, sv.x, sv.y), dout = q5unit(gx, gy, sp.x, sp.y);
      q5pushes(sp.x, sp.y, dv, ds, dout, 1, pa);
      if (kick !== null) burnFlash(sp.x, sp.y, t, kick, { dur: 0.5, dir: Math.atan2(dout[1], dout[0]), s: 0.8 });
    }
  }
  // the legend at the reading-order end: what pushes it out, what brings it back
  const lx = X(800), sg = HE ? -1 : 1;
  grp(fade(t, c0, 0.4), () => {
    text(T('what pushes it out'), lx, 150, C.muted, F.UI(18, 700), AL('left'));
    [['drag', C.d], ['oblateness', C.b], ['the Sun and the Moon', C.e]].forEach((r, k) => grp(fade(t, c0 + 0.25 * k, 0.3), () => {
      const y = 196 + 46 * k; arrow(lx, y, lx + sg * 44, y, r[1], 3); text(T(r[0]), lx + sg * 60, y + 1, C.text, F.UI(22, 600), AL('left'));
    }));
  });
  grp(fade(t, c1, 0.4), () => { const y = 350; ctx.save(); ctx.translate(lx + sg * 22, y + 12); flame(0, 0, 0.6); ctx.restore(); text(T('small burns bring it back'), lx + sg * 60, y + 1, C.c, F.UI(22, 700), AL('left')); });
  grp(fade(t, cue('a1', 2), 0.5), () => term('station keeping', X(960), 456, C.c, 60, 1, smooth(t, cue('a1', 2) + 0.2, 0.7)));
}
function q5A(t) {
  const a1 = fadeOut(t, S('a2'), 0.5);
  if (a1 > 0) grp(a1, () => q5A1(t));
  const gA = fade(t, S('a2'), 0.5);
  if (gA <= 0) return;
  grp(gA, () => {
    // the big graph shrinks into the bottom strip at a4
    const m = smooth(t, S('a4') + 0.5, 0.8), y0 = Q5S.ys[420];
    const gx = mixN(Q5G.x, Q5S.x, m), gy = mixN(Q5G.y, y0, m), gw = mixN(Q5G.w, Q5S.w, m), gh = mixN(Q5G.h, Q5S.h, m), bx = RX(gx, gw);
    const fu = smooth(t, cue('a3', 2) + 0.1, 0.7) * (1 - smooth(t, S('a4') + 0.5, 0.6));
    const f = mixN(K5.F_MID, K5.F_HIGH, fu), days = q5days(t);
    const res = sawtooth(bx, gy, gw, gh, { alt: 420, f: f, upTo: days, axes: 1 - m, arrows: 1, col: C.star });
    grp(1 - m, () => text(T('the space station'), bx + gw / 2, gy - 20, C.ink2, F.UI(18, 700)));
    // the station glyph riding the line's head, with its drag arrow; a forward arrow at the reboost
    const gl = fade(t, cue('a2', 0), 0.4) * fadeOut(t, cue('a3', 0) + 1.2, 0.4);
    if (gl > 0 && days < 365) grp(gl, () => {
      const X0 = res.P.X(days), Y0 = res.P.Y(res.now);
      arrow(X0 - 14, Y0 - 18, X0 - 52, Y0 - 18, C.d, 3); saticon(X0, Y0 - 18, 0.8, 0, C.text);
      const rb = window01(t, cue('a2', 2) - 0.1, cue('a2', 2) + 1.4, 0.2, 0.4);
      if (rb > 0) grp(rb, () => arrow(X0 + 16, Y0 - 18, X0 + 56, Y0 - 18, C.c, 3.4));
    });
    // after the glyph goes: a dot rides the finished curve, sinking and stepping up, again and again (until the graph shrinks)
    const rd = fade(t, cue('a3', 0) + 1.5, 0.4) * (1 - m);
    if (rd > 0 && days >= 365) grp(rd, () => {
      const d = ((t - cue('a3', 0) - 1.5) * 70) % 365, prev = Math.max(0, ...res.boosts.filter((b) => b <= d));
      let hh = 425; for (let dd = prev; dd < d - 1e-9; dd += 0.25) hh -= K5.decayRate(hh, f, 191) * 86400 * Math.min(0.25, d - dd) / 1000;   // the kit's own steps
      orbDot(res.P.X(d), res.P.Y(Math.max(415, hh)), C.star, 4.5);
    });
    // the readouts column at the reading-order end
    const col = X(1035), ra = fadeOut(t, S('a4') + 0.6, 0.4);
    if (ra > 0) grp(ra, () => {
      grp(fade(t, cue('a2', 1), 0.4), () => q5read(T('drag takes'), q5mday(70), col, 170, C.d, 250));
      grp(fade(t, cue('a2', 2), 0.4), () => term('reboost', col, 286, C.c, 46, 1, smooth(t, cue('a2', 2) + 0.2, 0.6)));
      grp(fade(t, cue('a3', 1), 0.4), () => q5read(T('reboosts'), q5perYear(Math.round(mixN(15, 40, fu))), col, 286 + 112 * smooth(t, cue('a3', 1), 0.01), C.star, HE ? 304 : 270));
      grp(fade(t, cue('a3', 2), 0.4), () => q5sunDial(col, 500, fu));
    });
    // a4: the strips at 500 and 700 km (a typical satellite), the labels and the prices
    const sa = fade(t, S('a4') + 1.1, 0.5);
    if (sa > 0) grp(sa, () => {
      const lx = X(158), px = X(948);
      text(T('m/s a year'), px, 86, C.muted, F.UI(16, 700));
      const rows = [[420, 'the space station', '≈ 15', C.star, 1], [500, 'a typical satellite', '≈ 8', C.star, fade(t, cue('a4', 0), 0.5)], [700, 'a typical satellite', 'under 1', C.star, fade(t, cue('a4', 1), 0.5)]];
      rows.forEach((r) => grp(r[4], () => {
        const y = Q5S.ys[r[0]] + Q5S.h / 2;
        if (r[0] !== 420) sawtooth(RX(Q5S.x, Q5S.w), Q5S.ys[r[0]], Q5S.w, Q5S.h, { alt: r[0], B: K5.B_TYP, upTo: 365 * clamp((t - (r[0] === 500 ? cue('a4', 0) : cue('a4', 1))) / 1.2), axes: 0, col: C.star });
        text(q5km(r[0]), lx, y - 12, C.text, F.UI(26, 700)); text(T(r[1]), lx, y + 18, C.muted, F.UI(15, 600));
        text(T(r[2]), px, y + 1, r[3], F.UI(30, 700));
      }));
    });
  });
}
function q5sunDial(x, y, u) {                                        // a small dial of solar activity: the needle from 'medium' to 'peak'
  const r = 46;
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 2 * Math.PI); ctx.closePath(); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = rgba(C.flare, 0.75); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r - 7, Math.PI * 1.75, Math.PI * 2); ctx.stroke(); ctx.restore();
  const a = Math.PI * (1.5 + 0.42 * u); line(x, y, x + Math.cos(a) * (r - 10), y + Math.sin(a) * (r - 10), u > 0.5 ? C.flare : C.star, 3); dot(x, y, 4, C.ink2);
  sunDisc(x - r - 26, y - 14, 9);
  text(T('solar activity'), x, y + 20, C.muted, F.UI(15, 700));
  text(T(u > 0.5 ? 'peak' : 'medium'), x + r + 14, y - 22, u > 0.5 ? C.flare : C.ink2, F.UI(17, 700), 'left');
}

/* ------------------------------------------------------------------ B: keeping station in the geostationary orbit */
const Q5B = { x: 70, y: 70, w: 640, h: 330 };
function q5B(t) {
  const bx = RX(Q5B.x, Q5B.w), cx = bx + Q5B.w / 2, col = X(985);
  const b2 = S('b2'), b3 = S('b3'), b4 = S('b4');
  // the state of the panel: north-south swing in b2 (brought back at its 'fix'), drift along the ring in b3 (brought back at its 'fix')
  let days = 0, ns = 0, ew = 0, lon = 0;
  if (t >= b2 && t < b3) { const r0 = cue('b2', 1), r1 = cue('b2', 2); days = 49 * clamp((t - r0) / Math.max(1, r1 - r0)) + Math.max(0, t - r1) * 4; ns = 1 - smooth(t, r1 + 0.2, 1.1); }
  if (t >= b3) { const r0 = cue('b3', 0), r1 = cue('b3', 2); days = 26 * eio3(clamp((t - r0) / Math.max(1, r1 - r0))); ew = 1 - smooth(t, r1 + 0.2, 1.1); }
  const box = fade(t, cue('b1', 1), 0.5);
  const G = geoBox(bx, Q5B.y, Q5B.w, Q5B.h, { days: days, ns: ns, ew: ew, lon: lon, box: box, labels: 1 });
  const sx = G.sat[0], sy = G.sat[1], half = 0.1 * G.sc;
  // b1: the stars drift west across the panel while the satellite stays put
  const st = fade(t, S('T1'), 0.5) * fadeOut(t, b2, 0.6);
  if (st > 0) grp(st, () => {
    ctx.save(); ctx.beginPath(); ctx.rect(bx, Q5B.y, Q5B.w, Q5B.h); ctx.clip();
    for (let k = 0; k < 14; k++) {
      const yy = Q5B.y + 20 + ((k * 97) % 290), x0 = (k * 173) % Q5B.w, xx = bx + Q5B.w - ((x0 + 26 * (t - S('T1'))) % Q5B.w);
      dot(xx, yy, 1.4 + (k % 3) * 0.5, rgba(C.text, 0.55));
    }
    ctx.restore();
  });
  // b1: the dish and its fixed sight line; the box, its size
  const dish = fade(t, cue('b1', 0), 0.5) * fadeOut(t, b4, 0.4);
  if (dish > 0) grp(dish, () => { line(cx, Q5B.y + Q5B.h, sx, sy + 8, rgba(C.star, 0.5), 1.4, [5, 5]); line(cx, Q5B.y + Q5B.h + 40, cx, Q5B.y + Q5B.h, rgba(C.star, 0.5), 1.4, [5, 5]); dishIcon(cx, Q5B.y + Q5B.h + 92, -Math.PI / 2, 1.3); });
  grp(box * fadeOut(t, b2 + 0.3, 0.4), () => tagPad(ltr('±0.1°'), cx + half + 12, Q5B.y + Q5B.h / 2 - half - 16, C.c, F.SN(18), 'left'));
  grp(fade(t, cue('b1', 2), 0.4) * fadeOut(t, b4, 0.4), () => dim(cx - half, Q5B.y + Q5B.h / 2 + half + 18, cx + half, Q5B.y + Q5B.h / 2 + half + 18, 1, HE ? 'כ-' + ltr('74') + ' ק״מ' : '≈ 74 km', cx, Q5B.y + Q5B.h / 2 + half + 44, 'center', F.UI(18, 700), C.c));
  grp(box, () => term('station-keeping box', col, 112, C.c, 46, 1, smooth(t, cue('b1', 1) + 0.2, 0.6)));
  // b2: the Sun and the Moon tilt the ring (an inset), the daily swing grows week by week, north-south keeping
  const i1 = fade(t, cue('b2', 0), 0.5) * fadeOut(t, b3, 0.4);
  if (i1 > 0) grp(i1, () => {
    const ix = col, iy = 250, tip = (6 * smooth(t, cue('b2', 0) + 0.2, 1.6) + 6 * clamp((t - cue('b2', 0) - 1.0) / 7)) * (1 - smooth(t, cue('b2', 2) + 0.2, 1.0));   // it keeps tipping until the fix
    card(ix - 200, iy - 78, 400, 156, null, 'd8');
    const a = -tip * D2R, L = 120;
    line(ix - L * Math.cos(a), iy - L * Math.sin(a), ix + L * Math.cos(a), iy + L * Math.sin(a), C.e, 2.6);
    line(ix - L, iy, ix + L, iy, hx(C.muted, 'aa'), 1.2, [4, 5]);
    earth(ix, iy, 16);
    sunDisc(ix - 168, iy - 40, 11); moonIcon(ix + 170, iy + 36, 11);
    arrow(ix - 150, iy - 30, ix - 118, iy - 12, C.flare, 2.2); arrow(ix + 152, iy + 26, ix + 120, iy + 10, C.e, 2.2);
    text(T('i: +0.85° a year'), ix, iy + 56, C.e, FG(19, 700));
    // the week counter in the panel's corner
    if (t > cue('b2', 1)) text(T('week') + ' ' + Math.min(7, 1 + Math.floor(days / 7)), bx + 14, Q5B.y + 18, C.star, F.UI(17, 700), 'left');
  });
  const nsK = window01(t, cue('b2', 2), cue('b2', 2) + 1.5, 0.2, 0.4);
  if (nsK > 0) grp(nsK, () => { arrow(sx, sy - 44, sx, sy - 12, C.c, 3); arrow(sx, sy + 44, sx, sy + 12, C.c, 3); });
  grp(fade(t, cue('b2', 2), 0.4), () => text(T('north-south keeping'), col, 380, C.c, F.UI(24, 700)));
  // b3: the drift along the ring, the two stable points (an inset), east-west keeping
  const i2 = fade(t, cue('b3', 1), 0.5);
  if (i2 > 0) grp(i2 * (1 - 0.5 * fade(t, b4, 0.5)), () => {
    const ix = col, iy = 248, rr = 62;
    card(ix - 200, iy - 102, 400, 208, null, 'd8');
    text(T('the ring from above the pole'), ix, iy - 84, C.muted, F.UI(15, 700));
    circle(ix, iy, rr, rgba(C.ink2, 0.6), 1.6);
    ctx.save(); ctx.translate(ix, iy); ctx.scale(1.25, 0.95); earth(0, 0, 26); ctx.restore();
    const P = (lonD) => { const an = (lonD - 75) * D2R; return [ix + rr * Math.cos(an), iy - rr * Math.sin(an)]; };
    const s1 = P(75), s2 = P(-105);
    [[s1, '75° E'], [s2, '105° W']].forEach((q) => { dot(q[0][0], q[0][1], 6, C.c); circle(q[0][0], q[0][1], 6, C.text, 1.2); tagPad(q[1], q[0][0], q[0][1] - 22, C.c, F.UI(15, 700)); });
    const lam = 75 * eio3(clamp((t - cue('b3', 1) - 0.2) / Math.max(0.6, cue('b3', 2) - cue('b3', 1)))) * (1 - smooth(t, cue('b3', 2) + 0.2, 1.1)), q = P(lam);
    sat(q[0], q[1], 1);
    tagPad('stable points', ix, iy + 84, C.c, F.UI(15, 700));
  });
  const ewK = window01(t, cue('b3', 2), cue('b3', 2) + 1.5, 0.2, 0.4);
  if (ewK > 0) grp(ewK, () => { arrow(sx - 44, sy, sx - 12, sy, C.c, 3); arrow(sx + 44, sy, sx + 12, sy, C.c, 3); });
  grp(fade(t, cue('b3', 2), 0.4), () => text(T('east-west keeping'), col, 420, C.c, F.UI(24, 700)));
  // b4: the prices, two bars under the panel; the Sun and the Moon settle on the long one
  const pb = fade(t, b4, 0.4);
  if (pb > 0) grp(pb, () => {
    const px = RX(Q5B.x + 30, 560);
    const L = priceLadder(px, 474, 560, [
      { label: 'north-south', val: '46 m/s a year', dv: 46 * smooth(t, cue('b4', 0), 0.8), col: C.e, a: fade(t, cue('b4', 0), 0.3) },
      { label: 'east-west', val: 'up to 1.7', dv: 1.7, col: C.b, a: fade(t, cue('b4', 1), 0.3) }
    ], { linear: true, dv1: 52, axis: 0, gap: 74, barH: 18 });
    const sm = fade(t, cue('b4', 2), 0.4);
    if (sm > 0) grp(sm, () => {
      // under the long bar's end, between it and the second label
      const tipX = L.X(46), y = L.y(0) + 27, drop = 30 * (1 - smooth(t, cue('b4', 2), 0.6));
      sunDisc(tipX - 52, y - drop, 10); moonIcon(tipX - 20, y - drop, 10);
      text(T('nearly all the fuel'), tipX - 74, y + 1, C.e, F.UI(17, 700), 'right');
    });
  });
}

/* ------------------------------------------------------------------ C: the delta-v budget */
const Q5_SL = [['reaching the orbit', 0.14, 'a'], ['keeping, year by year', 0.6, 'c'], ['avoidance', 0.1, 'ink2'], ['disposal', 0.16, 'd']];
function q5years15(t) { return 15 * clamp((t - S('c3')) / Math.max(1, cue('c4', 0) + 0.6 - S('c3'))); }
function q5pumpIcon(x, y, s) {                                        // a fuel pump: a column with a hose and a nozzle; (x, y) the foot centre
  s = s || 1; ctx.save(); ctx.fillStyle = C.ink2; rrect(x - 14 * s, y - 52 * s, 28 * s, 52 * s, 4 * s); ctx.fill(); ctx.fillStyle = C.sky; ctx.fillRect(x - 9 * s, y - 46 * s, 18 * s, 12 * s);
  ctx.strokeStyle = C.ink2; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.moveTo(x + 14 * s, y - 40 * s); ctx.quadraticCurveTo(x + 30 * s, y - 36 * s, x + 26 * s, y - 14 * s); ctx.stroke();
  ctx.fillRect(x + 20 * s, y - 16 * s, 12 * s, 6 * s); ctx.restore();
}
function q5C(t) {
  const sg = HE ? -1 : 1, tx = X(290), ty = 220;
  const yr = q5years15(t), lvl = (1 - 0.14 * smooth(t, cue('c1', 2), 0.8)) * (1 - yr / 15);
  tankCutaway(tx, ty, 1.0, { level: lvl, col: lvl < 0.2 ? C.d : C.c });
  // status lights on the body: they stay lit
  const lit = fade(t, cue('c4', 1), 0.3), pulse = 0.6 + 0.4 * Math.sin(6 * (t - cue('c4', 1)));
  [-24, -8, 8, 24].forEach((dx) => { dot(tx + dx, ty - 34, 3.4, lit > 0 ? mix(C.muted, C.c, lit * pulse + (1 - lit) * 0.5) : rgba(C.c, 0.6)); });
  grp(lit, () => text(T('instruments: working'), tx, ty + 74, C.c, F.UI(17, 700)));
  burnFlash(tx, ty + 46, t, cue('c1', 2), { dur: 0.7, dir: Math.PI / 2 });
  // no refueling
  grp(fade(t, cue('c1', 0), 0.4) * fadeOut(t, S('c3'), 0.4), () => { const px = X(470); q5pumpIcon(px, ty + 30, 1.1); strike(px - 34, ty - 34, px + 40, ty + 36, smooth(t, cue('c1', 0) + 0.3, 0.4)); text(T('no refueling'), px, ty + 56, C.d, F.UI(17, 700)); });
  // the budget bar: empty from T2; the fuel pours in at 'budget'; the first slice empties at 'maneuver'; the years empty the keeping slice
  const bx = X(140), by = 486, bw = 1000, pour = clamp((t - cue('c1', 1)) / 1.6), sub = Math.round(1 + 14 * clamp((t - cue('c2', 0)) / 1.4));
  const slices = []; let acc = 0;
  Q5_SL.forEach((q, k) => {
    const f0 = acc, f1 = acc + q[1]; acc = f1;
    let empty = 1 - clamp((pour - f0) / (f1 - f0));
    if (k === 0) empty = Math.max(empty, smooth(t, cue('c1', 2), 0.8));
    if (k === 1) empty = Math.max(empty, yr / 15);
    slices.push({ label: q[0], frac: q[1], col: C[q[2]], empty: empty, sub: k === 1 && t > cue('c2', 0) ? sub : 0 });
  });
  const bb = budgetBar(bx, by, bw, slices, { title: 'Δv budget', labels: fade(t, cue('c1', 1), 0.5), a: fade(t, S('T2') + 0.2, 0.5) });
  if (pour > 0 && pour < 1) { const x1 = bb.x0(0) + sg * bw * pour; for (let k = 0; k < 6; k++) { const u = ((t * 1.8 + k / 6) % 1), p = [mixN(tx, x1, u), mixN(ty + 60, by - 18, u)]; dot(p[0], p[1], 3, C.c); } }
  // c2: fifteen yearly cells of 50, their sum
  const k0 = bb.x0(1), k1 = bb.x1(1);
  grp(fade(t, cue('c2', 0), 0.3), () => { for (let j = 0; j < sub; j++) text('50', k0 + (k1 - k0) * (j + 0.5) / 15, by - 30, C.c, F.SN(13)); });
  grp(fade(t, cue('c2', 1), 0.4), () => text(T('15 × 50 = 750 m/s'), (k0 + k1) / 2, by - 62, C.c, F.UI(26, 700)));
  // then the fifteen years once over, cell by cell, in reading order
  const swp = (t - cue('c2', 1) - 0.5) / 0.16;
  if (swp > 0 && swp < 15 && t < S('c3')) { const j = Math.floor(swp), xa = k0 + (k1 - k0) * j / 15, xb = k0 + (k1 - k0) * (j + 1) / 15; ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.4; ctx.strokeRect(Math.min(xa, xb), by - 13, Math.abs(xb - xa), 26); ctx.restore(); }
  // c3: two mass bars, hydrazine and electric
  const mx = X(600), mw = 540;
  [['hydrazine: 29%', 0.294, cue('c3', 0)], ['electric: under 5%', 0.0497, cue('c3', 1)]].forEach((q, k) => grp(fade(t, q[2], 0.4) * (1 - 0.6 * fade(t, S('c4'), 0.5)), () => {
    const y = 150 + 92 * k, x0 = HE ? mx - mw : mx, fr = q[1] * smooth(t, q[2] + 0.1, 0.7), cut = HE ? x0 + mw * fr : x0 + mw * (1 - fr);
    ctx.save(); ctx.fillStyle = rgba(C.a, 0.45); if (HE) ctx.fillRect(cut, y, x0 + mw - cut, 26); else ctx.fillRect(x0, y, cut - x0, 26);
    ctx.fillStyle = C.d; if (HE) ctx.fillRect(x0, y, cut - x0, 26); else ctx.fillRect(cut, y, x0 + mw - cut, 26); ctx.strokeStyle = C.line; ctx.strokeRect(x0, y, mw, 26); ctx.restore();
    text(T('one satellite'), mx + sg * 10, y + 14, C.text, F.UI(15, 600), AL('left'));
    text(T(q[0]), HE ? x0 : x0 + mw, y - 16, C.d, F.UI(20, 700), AL('right'));
  }));
  // c4: the calendar of the mission's years stops at 15: fuel sets the end
  const ca = fade(t, S('c3'), 0.4);
  if (ca > 0) grp(ca, () => {
    calendarStrip(mx, 336, mw, 15, (i) => i < Math.floor(yr + 1e-6) || (yr >= 15 && i < 15), C.star);
    text(T('year'), mx, 320, C.muted, F.UI(15, 700), AL('left'));
  });
  grp(fade(t, cue('c4', 2), 0.4), () => chip(T('fuel sets the end'), X(870), 410, C.star));
}

/* ------------------------------------------------------------------ D: end of life, clear the orbit */
const Q5D = { R: 92, s: 0.15 };                                      // the Earth's radius (px) and px per km of altitude (heights exaggerated)
const Q5_DECAY = {};
function q5decay(dv) {                                               // the perigee after a braking burn of dv m/s at 800 km, and the decay that follows
  const k = Math.round(dv);
  if (!Q5_DECAY[k]) { const hp = K5.hpFor(800, k); Q5_DECAY[k] = { hp: hp, path: hp > K5.H_END + 5 ? K5.decayPath(hp, 800, K5.F_MID, K5.B_TYP, 8) : [[0, hp, 800]] }; }
  return Q5_DECAY[k];
}
// the exaggerated orbit picture: o {dv, decay 0..1, ring 1, sat (mean anomaly from the burn point) or null, satCol, dead 0, burn 0, flash 0, labels 0, end 0}
function q5disp(cx, cy, o) {
  const R = Q5D.R, s = Q5D.s, er = (h) => R + Math.max(-30, h) * s;
  let hp = 800, ha = 800;
  if (o.dv > 0) {
    const c = q5decay(o.dv), p = c.path, u = clamp(o.decay || 0) * (p.length - 1), j = Math.min(p.length - 2, Math.floor(u)), v = u - j;
    if (p.length > 1) { hp = mixN(p[j][1], p[j + 1][1], v); ha = mixN(p[j][2], p[j + 1][2], v); } else hp = c.hp;
  }
  const g = ctx.createRadialGradient(cx, cy, R, cx, cy, R + 40); g.addColorStop(0, rgba(C.d, 0.55)); g.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R + 40, 0, 2 * Math.PI); ctx.fill();
  earth(cx, cy, R);
  const ring = o.ring === undefined ? 1 : o.ring;
  grp(ring, () => circle(cx, cy, er(800), o.dv > 0 ? hx(C.muted, 'aa') : C.ink2, o.dv > 0 ? 1.4 : 2, o.dv > 0 ? [5, 6] : null));
  const ra = er(ha), rp = er(hp), a = (ra + rp) / 2, e = (ra - rp) / (ra + rp), b = a * Math.sqrt(1 - e * e);
  const at = (E) => [cx + a * (Math.cos(E) - e), cy - b * Math.sin(E)];
  if (o.dv > 0 && (o.end || 0) < 1) grp(1 - (o.end || 0), () => { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.4; ctx.beginPath(); for (let j = 0; j <= 160; j++) { const p = at(2 * Math.PI * j / 160); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } ctx.stroke(); ctx.restore(); });
  const peri = at(0), apo = at(Math.PI);
  if (o.burn) grp(o.burn, () => arrow(apo[0], apo[1] - 6, apo[0], apo[1] - 54, C.d, 3.6));
  if (o.labels && o.dv > 0) grp(o.labels, () => tagPad('perigee', peri[0] + 16, peri[1] + 22, C.d, F.UI(16, 700), 'left'));
  if (o.flash) grp(o.flash, () => { const gg = ctx.createRadialGradient(peri[0], peri[1], 0, peri[0], peri[1], 24); gg.addColorStop(0, rgba(C.starHot, 0.95)); gg.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(peri[0], peri[1], 24, 0, 2 * Math.PI); ctx.fill(); });
  if (o.sat !== undefined && o.sat !== null) {
    const E = K4.kepler(o.sat + Math.PI, e), p = at(E);
    if (o.dead) { saticon(p[0], p[1], 1.1, o.sat * 3.1, C.muted); }
    else sat(p[0], p[1], 1);
    return { p: p, peri: peri, apo: apo, hp: hp, ha: ha, E: E };
  }
  return { peri: peri, apo: apo, hp: hp, ha: ha };
}
function q5D(t) {
  const px = X(330), py = 300, d5 = S('d5'), gx = RX(650, 520), gy = 150, gw = 520, gh = 280, colX = X(960);
  // the first half: one satellite at 800 km
  const h1 = fadeOut(t, d5, 0.5);
  if (h1 > 0) grp(h1, () => {
    const d2 = S('d2'), br = cue('d2', 1), dr = cue('d2', 2), d4 = S('d4');
    const lapT = 2.4;
    let dv = 0, decay = 0, satM, dead = t < d2 ? 1 : 0, burn = 0, flash = 0, end = 0;
    if (t < br) satM = 2 * Math.PI * (t - S('d1')) / 7;                // drifting slowly (and tumbling) until the burn
    else satM = 2 * Math.PI * (t - br) / lapT;
    if (t >= br && t < d4) { dv = 116 * smooth(t, br, 0.8); burn = window01(t, br, br + 1.2, 0.15, 0.4); decay = clamp((t - dr) / Math.max(1.5, S('d3') - dr - 0.2)); }
    if (t >= S('d3') && t < d4) { decay = 1; }
    if (t >= d4) { dv = 116 * smooth(t, cue('d4', 0), 1.2); decay = 0; }
    if (decay >= 1 && t < d4) end = clamp((t - (S('d3') - 0.2)) / 0.5);
    if (t > dr && t < d4 && decay < 1) { const ph = ((t - br) / lapT) % 1; flash = Math.max(0, 1 - Math.abs(ph - 0.5) / 0.08); }
    if (t < br) satM = Math.PI + 0.35 + 0.12 * (t - S('d1'));                // the dead satellite near the left point
    const r = q5disp(px, py, { dv: dv, decay: decay, sat: end >= 1 ? null : (t < br ? satM - Math.PI : satM), dead: dead, burn: burn, flash: flash, labels: fade(t, br + 0.6, 0.4) * fadeOut(t, S('d3'), 0.4), end: end });
    if (end > 0) grp(end, () => { const q = [px + Q5D.R * 0.75, py - Q5D.R * 0.75], gg = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], 26); gg.addColorStop(0, rgba(C.starHot, 0.8)); gg.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(q[0], q[1], 26, 0, 2 * Math.PI); ctx.fill(); });
    text(q5km(800), px, py + Q5D.R + 800 * Q5D.s + 22, C.ink2, F.UI(17, 700));
    // d1: the year counter; other orbits close to its path
    const yc = fade(t, cue('d1', 1), 0.4) * fadeOut(t, d2, 0.4);
    if (yc > 0) grp(yc, () => { const y = Math.round(280 * eio3(clamp((t - cue('d1', 1)) / 1.6))); q5read(T('in orbit'), q5years(y), colX, 190, C.d, 240); text(T('uncontrolled'), colX, 262, C.muted, F.UI(18, 700)); });
    const dg = fade(t, cue('d1', 2), 0.4) * fadeOut(t, d2, 0.4);
    if (dg > 0 && r.p) grp(dg, () => {
      [[0.32, 0.86], [-0.5, 0.7]].forEach((q, k) => {
        ctx.save(); ctx.translate(px, py); ctx.rotate(q[0]); ctx.strokeStyle = rgba(C.ink2, 0.55); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(0, 0, Q5D.R + 800 * Q5D.s + 6 * (k ? -1 : 1), (Q5D.R + 800 * Q5D.s) * q[1], 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      });
      const fl = 0.5 + 0.5 * Math.sin(10 * (t - cue('d1', 2)));
      ctx.save(); const gg = ctx.createRadialGradient(r.p[0], r.p[1], 0, r.p[0], r.p[1], 34); gg.addColorStop(0, rgba(C.d, 0.7 * fl)); gg.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(r.p[0], r.p[1], 34, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
      text('!', r.p[0] + 26, r.p[1] - 22, C.d, F.DISP(40));
    });
    grp(fade(t, cue('d2', 0), 0.4) * fadeOut(t, S('d3'), 0.4), () => term('post-mission disposal', colX, 200, C.c, 48, 1, smooth(t, cue('d2', 0) + 0.2, 0.6)));
    // d3: the lifetime graph with the two rules; d4: years left against the braking burn
    const lg = fade(t, S('d3'), 0.5) * fadeOut(t, d4, 0.4);
    if (lg > 0) grp(lg, () => {
      const P = lifeGraph(gx, gy, gw, gh, { lines: 0 });
      tagPad('lifetime in orbit', gx + gw - 10, gy + 18, C.muted, F.UI(15, 600), 'right');
      [[25, 'international guidelines (IADC, 2025)', C.ink2, cue('d3', 0)], [5, 'United States (FCC), Europe (ESA)', C.text, cue('d3', 1)]].forEach((q) => grp(fade(t, q[3], 0.4), () => {
        const y = P.Y(q[0] * YR5), p = smooth(t, q[3], 0.6); partLine(gx, y, gx + gw, y, p, hx(q[2], 'cc'), 1.8, [7, 5]); tagPad(q[1], gx + 10, y - 14, q[2], F.UI(14, 700), 'left');
      }));
      grp(fade(t, cue('d3', 1), 0.4), () => text(T('as of December 2026'), gx + gw / 2, gy + gh + 62, C.muted, F.UI(15, 600)));
    });
    const dgr = fade(t, d4, 0.5);
    if (dgr > 0) grp(dgr, () => {
      const dvd = 116 * smooth(t, cue('d4', 0), 1.2), P = disposalGraph(gx, gy, gw, gh, { alt: 800, dot: dvd });
      text(T('at 800 km'), gx + gw / 2, gy - 22, C.ink2, F.UI(18, 700));
      const X0 = P.X(dvd), Y0 = P.Y(P.stay(dvd));
      // the burn on the axis under the dot; the years beside it, on the empty side (left and below the dot)
      const yb = gy + gh;
      if (dvd < 30) tagPad('280 years', X0 + 14, Y0 + 22, C.star, F.UI(16, 700), 'left');
      else { line(X0, Y0 + 8, X0, yb, rgba(C.star, 0.6), 1.4, [4, 4]); tagPad(HE ? ltr(Math.round(dvd) + '') + ' מטר בשנייה' : Math.round(dvd) + ' m/s', X0 - 8, yb - 16, C.star, F.UI(16, 700), 'right'); }
      grp(fade(t, cue('d4', 1), 0.4), () => { tagPad('5 years', X0 - 14, Y0 + 24, C.text, F.UI(17, 700), 'right'); tagPad('≈ 5% of the mass', X0 - 14, Y0 + 52, C.muted, F.UI(16, 700), 'right'); });
    });
  });
  // d5: from the geostationary ring: up to a graveyard orbit
  const h2 = fade(t, d5, 0.5) * fadeOut(t, S('d6'), 0.5);
  if (h2 > 0) grp(h2, () => {
    const cx = X(400), cy = 300, k = 220 / (K4.RE_EQ + 35786), up = smooth(t, cue('d5', 1), 1.0), kmS = 35786 + 3000 * up;
    const others = [100, 140, 172, 205, 238, 270, 300, 330, 2, 62], rot = 3 * Math.max(0, t - d5);   // the ring turns slowly with the Earth (deg)
    const P = poleView({ cx: cx, cy: cy, k: k, rings: [{ km: 35786, col: hx(C.ink2, 'aa'), w: 1.6 }, { km: 35786 + 3000, col: C.muted, w: 1.6, dash: [5, 5], a: fade(t, cue('d5', 1), 0.4) }],
      sats: others.map((d) => ({ ang: (d + rot) * D2R, km: 35786, col: C.ink2, r: 4, halo: false })).concat([{ ang: (32 + rot) * D2R, km: kmS, col: C.star, r: 6 }]) });
    text(T('the geostationary ring'), cx, cy + 262, C.ink2, F.UI(17, 700));
    const s = P.P((32 + rot) * D2R, kmS);
    const dn = fade(t, cue('d5', 0), 0.4) * fadeOut(t, cue('d5', 1) + 1.0, 0.5);
    if (dn > 0) grp(dn, () => {
      const e = P.P((32 + rot) * D2R, 2500), p = smooth(t, cue('d5', 0), 0.7);
      arrowP(s[0], s[1], e[0], e[1], p, C.d, 3.2);
      strike((s[0] + e[0]) / 2 - 22, (s[1] + e[1]) / 2 - 30, (s[0] + e[0]) / 2 + 26, (s[1] + e[1]) / 2 + 26, smooth(t, cue('d5', 0) + 0.8, 0.4));
    });
    grp(fade(t, cue('d5', 1), 0.4), () => { const g = P.P((55 + rot) * D2R, 35786 + 3000); tagPad('graveyard orbit', g[0] + 18, g[1] - 18, C.text, F.UI(17, 700), 'left'); });
    // the column at the reading-order end: the way down (struck), the way up
    const cx2 = X(1010);
    grp(fade(t, cue('d5', 0), 0.4), () => {
      q5read(T('the way down'), HE ? ltr('1,500') + ' מטר בשנייה' : '1,500 m/s', cx2, 200, C.d, 260);
      strike(cx2 - 110, 236, cx2 + 110, 166, smooth(t, cue('d5', 0) + 0.8, 0.4));
    });
    grp(fade(t, cue('d5', 1), 0.4), () => q5read(T('the way up'), HE ? ltr('+300') + ' ק״מ' : '+300 km', cx2, 320, C.text, 260));
    grp(fade(t, cue('d5', 2), 0.4), () => { q5read(T('the price'), HE ? ltr('11') + ' מטר בשנייה' : '11 m/s', cx2, 440, C.c, 260); text(T('≈ three months of keeping'), cx2, 510, C.muted, F.UI(17, 700)); });
  });
  // d6: passivation, the cut-away
  const h3 = fade(t, S('d6'), 0.5);
  if (h3 > 0) grp(h3, () => {
    const cx = X(400), cy = 250, em = smooth(t, cue('d6', 1), 1.4), sw = smooth(t, cue('d6', 2), 0.5), sg = HE ? -1 : 1;
    tankCutaway(cx, cy, 1.25, { level: 1 - em, col: C.c });
    if (em > 0 && em < 1) for (let k = 0; k < 5; k++) { const u = ((t - cue('d6', 1)) * 1.4 + k / 5) % 1; dot(cx + 6 + 18 * u, cy - 56 - 50 * u, 3 + 7 * u, rgba(C.ink2, 0.5 * (1 - u))); }
    grp(fade(t, cue('d6', 1), 0.3), () => { ctx.save(); ctx.fillStyle = C.ink2; ctx.fillRect(cx - 4, cy - 58, 8, 10); ctx.restore(); });
    // the battery and the switch to the panels
    const by = cy + 150, bxL = cx - 120, bxR = cx + 40;
    line(cx - 118, cy, cx - 118, by, C.ink2, 2); line(cx - 118, by, bxL + 30, by, C.ink2, 2);
    batteryIcon(cx - 50, by, 1.4, 1, C.c);
    line(cx - 24, by, bxR, by, C.ink2, 2);
    const ang = -0.75 * sw; line(bxR, by, bxR + 40 * Math.cos(ang), by + 40 * Math.sin(ang), sw > 0.5 ? C.d : C.ink2, 3); dot(bxR, by, 4, C.ink2); dot(bxR + 42, by, 4, C.ink2);
    line(bxR + 42, by, cx + 118, by, C.ink2, 2); line(cx + 118, by, cx + 118, cy, C.ink2, 2);
    text(T('battery'), cx - 50, by + 30, C.muted, F.UI(15, 700)); text(T('panels'), cx + 160, cy - 34, C.muted, F.UI(15, 700));
    grp(sw, () => { checkMark(bxR + 20, by - 34, 1.2, C.ok); });
    // the gauges, the term
    grp(fade(t, cue('d6', 1), 0.3), () => { fuelGauge(X(800), 330, 1, 1 - em, { label: 'fuel' }); fuelGauge(X(960), 330, 1, 1 - em, { label: 'pressure' }); });
    grp(fade(t, cue('d6', 0), 0.4), () => term('passivation', X(880), 190, C.c, 56, 1, smooth(t, cue('d6', 0) + 0.2, 0.6)));
    grp(fade(t, cue('d6', 2) + 0.4, 0.4), () => text(T('can\'t explode'), X(880), 440, C.ok, F.UI(22, 700)));
  });
}

/* ------------------------------------------------------------------ E: three things to take away; the next topic */
function q5miniSaw(x0, y, sg, p) {                                     // a mini sawtooth, 84 x 40, from x0 in reading order; p the share drawn (a dot rides its head)
  p = p === undefined ? 1 : clamp(p);
  const P = [[x0, y - 14]];
  for (let k = 1; k <= 3; k++) { P.push([x0 + sg * 28 * k, y + 12]); P.push([x0 + sg * 28 * k, y - 14]); }
  const L = []; let tot = 0; for (let k = 1; k < P.length; k++) { const d = Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]); L.push(d); tot += d; }
  let left = p * tot, head = P[0];
  ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]);
  for (let k = 1; k < P.length && left > 0; k++) { const u = Math.min(1, left / L[k - 1]); head = [mixN(P[k - 1][0], P[k][0], u), mixN(P[k - 1][1], P[k][1], u)]; ctx.lineTo(head[0], head[1]); left -= L[k - 1]; }
  ctx.stroke(); ctx.restore();
  if (p > 0 && p < 1) orbDot(head[0], head[1], C.star, 3.5);
}
function q5E(t) {
  const sg = HE ? -1 : 1;
  takeaways(t, S('e1'), cue('e4', 0), [
    (x, y) => {
      // the line, then under it the two places: low (at 'Down') and geostationary (at 'geostationary')
      itemText('every active satellite corrects its orbit, again and again', x, y - 14, C.text, 26);
      const y2 = y + 30;
      // 'again and again': the mini sawtooth draws itself tooth by tooth; its place ('low orbit: drag') at 'Down'
      grp(fade(t, cue('e1', 0) + 0.9, 0.3), () => q5miniSaw(x + sg * 4, y2, sg, (t - cue('e1', 0) - 0.9) / 2.6));
      grp(fade(t, cue('e1', 1), 0.4), () => itemText('low orbit: drag', x + sg * 100, y2, C.ink2, 22));
      grp(fade(t, cue('e1', 2), 0.4), () => {
        const bx = x + sg * 330; ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 2; ctx.strokeRect(bx + (HE ? -26 : 0), y2 - 13, 26, 26); ctx.restore(); dot(bx + sg * 13, y2 + 4 * Math.sin(3 * t), 4, C.star);
        itemText('GEO: the Sun and the Moon, about 50 m/s a year', bx + sg * 40, y2, C.ink2, 22);
      });
    },
    (x, y) => {
      // the mini budget bar: its keeping slice drains at 'sets'
      const w = 84, x0 = x + sg * 2, dr = smooth(t, cue('e2', 1), 1.2);
      [[0.14, C.a, 1], [0.56, C.c, 1 - dr], [0.1, C.ink2, 1]].reduce((f, q) => { const a = x0 + sg * w * f, b = x0 + sg * w * (f + q[0]); ctx.save(); ctx.strokeStyle = C.line; ctx.strokeRect(Math.min(a, b), y - 9, Math.abs(b - a) - 1, 18); ctx.fillStyle = q[1]; const bw = (Math.abs(b - a) - 1) * q[2]; ctx.fillRect(HE ? Math.max(a, b) - 1 - bw : Math.min(a, b), y - 9, bw, 18); ctx.restore(); return f + q[0]; }, 0);
      const d0 = x0 + sg * (w * 0.8 + 8); ctx.save(); ctx.fillStyle = C.d; ctx.fillRect(Math.min(d0, d0 + sg * 17), y - 9, 17, 18); ctx.restore();
      text(T('disposal'), d0 + sg * 8, y + 27, C.d, F.UI(15, 700));
      text(T('fuel: a finite Δv budget that sets the length of life'), x + sg * 104, y, C.text, FG(26, 600), AL('left'));
    },
    (x, y) => {
      // down (at 'low'), up (at 'geostationary'), made safe (at 'safe')
      itemText('at the end of life: clear the orbit', x, y - 14, C.text, 26);
      const y2 = y + 30;
      let g2 = x + sg * 330;
      grp(fade(t, cue('e3', 1), 0.4), () => {
        const g1 = x + sg * 18; circle(g1, y2, 16, C.ink2, 1.4); earth(g1, y2, 9); arrow(g1 + 12, y2 - 12, g1 + 4, y2 - 4, C.d, 2);
        itemText('down: 25 years; 5 years', x + sg * 46, y2, C.ink2, 22);
      });
      grp(fade(t, cue('e3', 2), 0.4), () => {
        circle(g2, y2, 15, C.ink2, 1.4); circle(g2, y2, 20, C.muted, 1.2, [3, 3]); earth(g2, y2, 6); arrow(g2 + 11, y2 - 11, g2 + 16, y2 - 16, C.c, 2);
        itemText('up: +300 km', g2 + sg * 34, y2, C.ink2, 22);
      });
      grp(fade(t, cue('e3', 3), 0.4), () => { const g3 = x + sg * 596; batteryIcon(g3, y2, 1, 0, C.muted); itemText('passivation', g3 + sg * 30, y2, C.c, 22); });
    }
  ], [cue('e1', 0), cue('e2', 0), cue('e3', 0)]);
  // e4: the perturbations as an enemy fought with fuel; their rates computed in advance
  const e4 = fade(t, cue('e4', 0), 0.4) * fadeOut(t, S('e5') + 0.2, 0.5);
  const sx = X(360), sy = 270, mo = smooth(t, cue('e4', 1), 0.9);
  if (e4 > 0) grp(e4, () => {
    saticon(sx, sy, 2.2, 0, C.text);
    q5pushes(sx, sy, [1, 0], [0, 1], [0.6, -0.8], 3.2 * (1 - mo), 1 - mo);
    grp(1 - mo * 0.6, () => fuelGauge(sx, sy + 170, 1.2, 0.45, { label: 'fuel' }));
    grp(1 - mo, () => text(T('fought with fuel'), sx, sy - 92, C.d, F.UI(22, 700)));
    grp(mo, () => {
      timetable(X(600), 230, [{ label: 'ΔΩ', val: degDay(-4.95, 2), col: C.b }, { label: 'Δω', val: degDay(3.7, 1), col: C.a }], { w: 440, spin: t - cue('e4', 1), font: FG(26, 700) });
      text(T('rates known in advance'), X(820), 182, C.star, F.UI(22, 700));
      text(T('the space station'), X(820), 370, C.muted, F.UI(16, 600));
    });
  });
  // e5: the next topic: the fuel gauge gives way to a ring held by the Sun's pace and a lock
  const e5 = fade(t, S('e5'), 0.5);
  if (e5 > 0) grp(e5, () => {
    const wk = smooth(t, cue('e5', 0), 0.8), cx = 640, cy = 270;
    grp(1 - wk, () => fuelGauge(cx, cy + 40, 1.4, 0.2, { label: 'fuel' }));
    grp(wk, () => {
      const G = globe(cx, cy, 62, { lat0: 22, grid: 0.6 }); orbit3d(G, 97.8, 40 + 12 * (t - cue('e5', 0)), { rho: 1.55, col: C.b, w: 2.4 });
      sunDisc(cx + 190, cy - 40, 15); line(cx + 168, cy - 34, cx + 80, cy - 10, rgba(C.star, 0.8), 2, [5, 5]);
      lockIcon(cx - 150, cy - 10, 1.4, 0, C.b);
    });
  });
  nextUp(t, S('e5'), 'Topic 6', 'Using orbital perturbations', 470);
}

const VIDEO = makeVideo({
  init() {
    k5Fonts();
    Q5_FIRST = q5firstBoost(420, K5.F_MID, 191);
    TAGS.push([S('a1'), S('a2'), ['not to scale']]);
    TAGS.push([S('T1'), S('T2'), ['not to scale']]);
    TAGS.push([S('T3'), S('d5'), ['heights exaggerated']]);
    TAGS.push([cue('d5', 1), S('d6'), ['not to scale']]);
  },
  scenes(t) {
    q5title(t, 0, S('a1') + 0.2, 'Chapter 5 · Topic 5 · Summary', 'Station keeping and disposal', 'How much fuel does staying in place take, and what do you do when it runs out?');
    if (t > S('a1') - 0.1 && t < S('T1') + 0.7) grp(fade(t, S('a1'), 0.5) * fadeOut(t, S('T1'), 0.5), () => q5A(t));
    if (t > S('T1') && t < S('T2') + 0.7) grp(fade(t, S('T1') + 0.1, 0.5) * fadeOut(t, S('T2'), 0.5), () => q5B(t));
    if (t > S('T2') && t < S('T3') + 0.7) grp(fade(t, S('T2') + 0.1, 0.5) * fadeOut(t, S('T3'), 0.5), () => q5C(t));
    if (t > S('T3') && t < S('T4') + 0.7) grp(fade(t, S('T3') + 0.1, 0.5) * fadeOut(t, S('T4'), 0.5), () => q5D(t));
    if (t > S('T4')) q5E(t);
  }
});
window.VIDEO = VIDEO;
