/* Chapter 5, topic 3 summary video ("atmospheric drag and orbital decay"): the scenes, on core.js, ch01_kit.js and ch05_kit.js.
   Storyboard: courses/apollo/chapters/05-perturbations-and-maneuvers/videos/plan.md (ch05_t3). Times come only from rows and cue
   words. Bilingual: every word through T(), the Hebrew below; reading-order layouts mirrored with X(); the formulas read left to
   right in both versions; the graphs, the orbits, the globe and the pole view are not mirrored; the side views of the Earth's
   limb have the satellite moving in reading order (so drag points to the reading-order start). Names of this file start with v3. */
'use strict';
Object.assign(DICT, {
  'Chapter 5 · Topic 3 · Summary': 'פרק 5 · נושא 3 · סיכום', 'Atmospheric drag and orbital decay': 'גרר אטמוספרי ודעיכת מסלול',
  'Why does a low satellite lose altitude, and when does it fall?': 'למה לוויין נמוך מאבד גובה, ומתי הוא נופל?',
  'the space station': 'תחנת החלל', 'at the ground': 'על הקרקע', 'at 420 km': 'בגובה ' + ltr('420') + ' ק״מ',
  '−70 m a day': ltr('−70') + ' מ׳ ביום', '7.7 km/s': ltr('7.7') + ' ק״מ בשנייה', '7.7 km, one second': ltr('7.7') + ' ק״מ, שנייה אחת',
  'drag coefficient ≈ 2.2': 'מקדם הגרר ≈ ' + ltr('2.2'), 'cross-section area': 'שטח החתך', 'air density': 'צפיפות האוויר',
  'speed squared': 'המהירות בריבוע', 'a grain of rice': 'גרגיר אורז', 'speed': 'מהירות',
  'the solar cycle': 'מחזור השמש', '11 years': '11 שנים', '× 20 and more': 'פי 20 ויותר', 'geomagnetic storm': 'סופה גאומגנטית',
  '14:00 to 15:00': ltr('14:00') + ' עד ' + ltr('15:00'), 'day side': 'צד היום', 'night side': 'צד הלילה', 'more air': 'יותר אוויר',
  'orbital decay': 'דעיכת מסלול', '−500 km': ltr('−500') + ' ק״מ', '−10 km': ltr('−10') + ' ק״מ', 'period': 'זמן מחזור',
  'lower orbit': 'מסלול נמוך', 'higher orbit': 'מסלול גבוה', 'each km down: +0.5 m/s': 'כל ק״מ של ירידה: ' + ltr('+0.5') + ' מ׳ בשנייה',
  'a typical satellite, a moderate Sun': 'לוויין טיפוסי, שמש בינונית', '2 days': 'יומיים', '9 months': '9 חודשים',
  '20 years': '20 שנה', '300 years': '300 שנה', '× 25': 'פי 25', '4 months to 5 years': '4 חודשים עד 5 שנים',
  'a range, not a number': 'טווח, לא מספר', 'one satellite, from 500 km': 'לוויין אחד, מ-' + ltr('500') + ' ק״מ',
  'most of its life': 'רוב החיים', 're-entry': 'כניסה לאטמוספרה', 'controlled re-entry': 'כניסה מבוקרת',
  'South Pacific': 'דרום האוקיינוס השקט', 'a and e shrink; the lap gets shorter': 'a ו-e קטנים; ההקפה מתקצרת',
  'days at 200 km, centuries at 800 km': 'ימים ב-' + ltr('200') + ' ק״מ, מאות שנים ב-' + ltr('800') + ' ק״מ',
  'Topic 4': 'נושא 4', 'Maneuvers: Δv, raising altitude and changing inclination': 'תמרונים: Δv, העלאת גובה ושינוי נטייה',
  'heights exaggerated': 'הגבהים מוגזמים', 'air density: falls with altitude': 'צפיפות האוויר: יורדת עם הגובה', ', rises with the Sun': ', עולה עם השמש',
  'the Sun: a range, not a number': 'השמש: טווח, לא מספר'
});

/* ------------------------------------------------------------------ shared bits */
const v3km = (n) => HE ? ltr(n) + ' ק״מ' : n + ' km';
const V3_DISP = (n) => '700 ' + n + 'px "Karantina", "STIX Two Text"';
const v3lap = (n) => HE ? 'הקפה ' + n : 'lap ' + n;
const v3hours = (n) => HE ? ltr('+' + n) + ' שעות' : '+' + n + ' h';
// ch01_kit's topicTitle, the title shrunk to fit the frame
function v3title(t, t0, t1, kick, title, sub) {
  grp(window01(t, t0, t1, 0.7, 0.5), () => {
    kicker(T(kick), 640, 232, C.a);
    const tt = T(title), sz = Math.min(108, Math.floor(108 * 1160 / measure(tt, F.DISP(108))));
    text(tt, 640, 316, C.text, F.DISP(sz));
    const p = smooth(t, t0 + 0.5, 1.3), x0 = X(452), x1 = X(828);
    if (p > 0) arrow(x0, 386, x0 + (x1 - x0) * p, 386, C.star, 3);
    text(T(sub), 640, 446, C.ink2, F.UI(30, 600));
  });
}
// ch01_kit's nextUp, the title shrunk to fit and with a fallback font for Δ
function v3next(t, t0, kick, title, y) {
  grp(fade(t, t0, 0.6), () => {
    kicker(T(kick), 640, y, C.a);
    const s = T(title), w = measure(s, V3_DISP(64)), sz = w > 1160 ? Math.floor(64 * 1160 / w) : 64;
    text(s, 640, y + 52, C.text, V3_DISP(sz));
  });
}
// a vertical bracket between two canvas heights at x, its label on the side 'right' | 'left' of it
function v3bracket(x, y0, y1, label, col, a, side) {
  grp(a, () => {
    const d = side === 'left' ? -1 : 1;
    line(x, y0, x, y1, col, 2.2); line(x - 6, y0, x + 6, y0, col, 2.2); line(x - 6, y1, x + 6, y1, col, 2.2);
    tagPad(label, x + d * 14, (y0 + y1) / 2, col, F.UI(18, 700), d > 0 ? 'left' : 'right');
  });
}
// a column of energy cells (C.c), `lost` of them emptied from the top; x the centre
function v3energy(x, y, lost, a) {
  grp(a, () => {
    text(T('energy'), x, y - 22, C.ink2, F.UI(16, 700));
    for (let k = 0; k < 6; k++) { const yy = y + k * 24, on = k >= lost; ctx.save(); rrect(x - 16, yy, 32, 19, 4); ctx.fillStyle = on ? rgba(C.c, 0.85) : rgba(C.muted, 0.2); ctx.fill(); ctx.restore(); }
  });
}
// a small Δv-free formula F = ½ · C · A · ρ · v² (always left to right)
const V3F = ['F', '=', '½', '·', 'C', '·', 'A', '·', 'ρ', '·', 'v', '^2'];

/* ------------------------------------------------------------------ the Earth's limb (a1, d5, e4): a circle of 3,000 px; top = y of its top */
const V3_R0 = 3000;
function v3limbY(x, h, top) { const r = V3_R0 + h, dx = x - 640; return top + V3_R0 - Math.sqrt(r * r - dx * dx); }
function v3limb(top, airTop, airA) {
  const cy = top + V3_R0;
  if (airA > 0) {
    const g = ctx.createRadialGradient(640, cy, V3_R0, 640, cy, V3_R0 + airTop); g.addColorStop(0, rgba(C.d, airA)); g.addColorStop(0.45, rgba(C.d, airA * 0.32)); g.addColorStop(1, rgba(C.d, 0));
    ctx.save(); ctx.beginPath(); ctx.arc(640, cy, V3_R0 + airTop, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill(); ctx.restore();
  }
  const g2 = ctx.createRadialGradient(640, cy, V3_R0 - 200, 640, cy, V3_R0); g2.addColorStop(0, C.panel); g2.addColorStop(1, mix(C.panel, C.a, 0.12));
  ctx.save(); ctx.beginPath(); ctx.arc(640, cy, V3_R0, 0, 2 * Math.PI); ctx.fillStyle = g2; ctx.fill(); ctx.strokeStyle = hx(C.muted, 'cc'); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
}
// an altitude arc from reading-order u0 to u1 (English x), h px above the limb (a number or a function of the share s)
function v3arc(hf, u0, u1, top, col, w, dash) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  for (let k = 0; k <= 60; k++) { const s = k / 60, x = X(u0 + (u1 - u0) * s), y = v3limbY(x, typeof hf === 'function' ? hf(s) : hf, top); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
}
// the station moving in reading order hpx above the limb, from u0 (English x) at t0, speed px/s; sink(tt) px below the line;
// colF(tt) the colour of its path at time tt. Returns [x, y] of the station.
function v3station(t, t0, top, hpx, u0, speed, sink, colF) {
  const u = (tt) => u0 + speed * (tt - t0), P = (tt) => { const x = X(u(tt)); return [x, v3limbY(x, hpx - sink(tt), top)]; };
  ctx.save(); ctx.lineWidth = 2.8; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let tt = t0; tt < t - 1e-6; tt += 0.06) { const a = P(tt), b = P(Math.min(t, tt + 0.06)); ctx.strokeStyle = colF(tt); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
  ctx.restore();
  const p = P(t); issTop(p[0], p[1], 0.5, HE ? Math.PI / 2 : -Math.PI / 2);
  return p;
}
const V3H = 250;                                                     // the station's line: 250 px above the limb (420 km, not to scale)

/* ------------------------------------------------------------------ A: the drag force */
function v3box(cx, label, n, seed, a) {
  grp(a, () => {
    card(cx - 100, 92, 200, 156, null, 'e6'); text(T(label), cx, 114, C.ink2, F.UI(18, 700));
    const rnd = prng(seed);
    for (let k = 0; k < n; k++) dot(cx - 86 + 172 * rnd(), 134 + 104 * rnd(), 2.4, rgba(C.d, 0.9));
    if (n === 1) { const g = ctx.createRadialGradient(cx + 18, 190, 0, cx + 18, 190, 12); g.addColorStop(0, rgba(C.d, 0.5)); g.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx + 18, 190, 12, 0, 2 * Math.PI); ctx.fill(); dot(cx + 18, 190, 3.2, C.d); }
  });
}
function v3scale(x, y, a) {                     // a small kitchen scale with a grain of rice and its reading
  grp(a, () => {
    ctx.save(); ctx.fillStyle = C.panel3; ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; rrect(x - 70, y - 20, 140, 62, 10); ctx.fill(); ctx.stroke(); ctx.restore();
    line(x - 58, y - 26, x + 58, y - 26, C.ink2, 4); line(x, y - 26, x, y - 20, C.ink2, 3);
    ctx.save(); ctx.fillStyle = C.skySunk; rrect(x - 52, y - 6, 104, 34, 6); ctx.fill(); ctx.restore();
    text('0.0002 N', x, y + 12, C.star, F.SN(19));
    ctx.save(); ctx.translate(x + 4, y - 31); ctx.rotate(-0.15); ctx.fillStyle = '#f1ead8'; ctx.beginPath(); ctx.ellipse(0, 0, 7.5, 3.4, 0, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
    text(T('a grain of rice'), x, y + 64, C.ink2, F.UI(18, 700));
  });
}
function sceneA(t) {
  const sg = HE ? -1 : 1;
  // a1: the limb, the station at 420 km, the two boxes
  const a1 = fadeOut(t, S('a2'), 0.5);
  if (a1 > 0) grp(a1, () => {
    const top = 560;
    v3limb(top, 140, 0.42);
    const xs = X(96), y0 = v3limbY(xs, 0, top), y4 = v3limbY(xs, V3H, top);
    line(xs, y0, xs, y4 - 14, C.ink2, 2);
    [[0, '0'], [V3H, v3km('420')]].forEach((q) => { const y = v3limbY(xs, q[0], top); line(xs - 7, y, xs + 7, y, C.ink2, 2); text(q[1], xs - sg * 12, y, C.ink2, F.SN(15), AL('right')); });
    v3arc(V3H, 150, 1230, top, rgba(C.a, 0.7), 1.8, [8, 7]);
    const tl = cue('a1', 1), sink = (tt) => 15 * smooth(tt, tl, 2.0);
    const p = v3station(t, S('a1') - 0.5, top, V3H, 300, 26, sink, (tt) => tt < tl ? rgba(C.star, 0.85) : C.d);
    tagPad('the space station', p[0], p[1] - 44, C.ink2, F.UI(17, 700));
    grp(fade(t, tl, 0.4), () => readout(T('altitude'), T('−70 m a day'), X(1050), 448, C.d, 230));
    const b = cue('a1', 0);
    v3box(X(330), 'at the ground', 170, 303, fade(t, b, 0.4));
    v3box(X(950), 'at 420 km', 1, 0, fade(t, b + 0.35, 0.4));
    grp(fade(t, b + 0.7, 0.4), () => { arrowP(X(450), 192, X(830), 192, smooth(t, b + 0.7, 0.6), C.star, 2.4); text('÷ 400,000,000,000', 640, 164, C.star, F.SN(24)); });
  });
  // a2 to a5: the close-up: the satellite, the tube of air it sweeps, the force, the formula
  const cl = fade(t, S('a2'), 0.5);
  if (cl > 0) grp(cl, () => {
    const ty = 300 - 100 * smooth(t, S('a4') - 0.3, 0.8), fx = X(330), len = 560, base = { r: 32, n: 18, dir: sg, s: 1.2, label: '7.7 km, one second' };
    const tube = fade(t, cue('a2', 1), 0.5), ph2 = fade(t, S('a3') + 0.25, 0.35), ph1 = 1 - smooth(t, S('a3') - 0.05, 0.3);
    const vel = (sx, pulse) => {             // the velocity arrow over the satellite and its readout
      const va = fade(t, cue('a2', 0), 0.4); if (va <= 0) return;
      grp(va, () => {
        const L = 140 * smooth(t, cue('a2', 0), 0.5) * (1 + 0.12 * pulse), y = ty - 66;
        arrow(sx - sg * 10, y, sx + sg * (L - 10), y, C.c, 3.6 + 2 * pulse);
        chip(T('7.7 km/s'), sx + sg * 150, y, C.c, HE ? 'right' : 'left');
      });
    };
    if (ph1 > 0) grp(ph1, () => {
      const o = sweepTube(fx, ty, len, Object.assign({}, base, { run: smooth(t, cue('a2', 2), 1.5), tube: tube, mols: tube, jig: t }));
      vel(o.sx, 0);
    });
    if (ph2 > 0) grp(ph2, () => {
      const lit = (k) => t >= cue('a4', k), lap = 1.2;
      const pulseD = lit(2) ? 0.5 + 0.5 * Math.sin(2 * Math.PI * (t - cue('a4', 2)) / 0.9) : 0, pulseV = lit(3) ? 0.5 + 0.5 * Math.sin(2 * Math.PI * (t - cue('a4', 3)) / 0.9) : 0;
      const o = sweepTube(fx, ty, len, Object.assign({}, base, { run: 0, jig: t, face: fade(t, cue('a4', 1), 0.4), pulse: pulseD * fadeOut(t, S('a5'), 0.6) }));
      vel(o.sx, pulseV * fadeOut(t, S('a5'), 0.6));
      // a3: drag, backward and far too long
      const dg = smooth(t, cue('a3', 0), 0.6);
      if (dg > 0) {
        const rp = t > cue('a5', 1) ? Math.exp(-Math.pow((((t - cue('a5', 1)) % lap) - 0.2) / 0.16, 2)) : 0;
        arrow(o.sx - sg * 30, ty, o.sx - sg * (30 + 180 * dg * (1 + 0.14 * rp)), ty, C.d, 4.4 + 1.6 * rp);
      }
      term('drag', o.sx - sg * 120, ty + 86, C.d, 64, fade(t, cue('a3', 1), 0.4), smooth(t, cue('a3', 1) + 0.2, 0.6));
      grp(fade(t, cue('a5', 1), 0.4), () => tagPad(v3lap(1 + Math.floor((t - cue('a5', 1)) / lap)), o.sx - sg * 120, ty + 146, C.d, F.UI(18, 700)));
      // a4: the book's formula, symbol by symbol
      const fa = fade(t, S('a4'), 0.5);
      if (fa > 0) grp(fa, () => {
        const fx0 = X(560), fy = 424, sz = 58, row = mRow(V3F, sz), cw = row.w + sz * 1.1;
        card(fx0 - cw / 2, fy - row.up - sz * 0.35, cw, row.up + row.dn + sz * 0.7, null, 'e6');
        const cols = [C.ink2, C.star, C.d, C.c], idx = [[4], [6], [8], [10, 11]], hl = {};
        idx.forEach((ii, k) => { if (lit(k)) ii.forEach((i) => { hl[i] = { col: cols[k] === C.ink2 ? C.text : cols[k], box: ii.length === 1 || i === ii[0] ? cols[k] : null }; }); });
        const bx = bigFormula(V3F, fx0, fy, sz, C.text, 'center', hl);
        const ctr = (ii) => { const a = bx.items[ii[0]], b = bx.items[ii[ii.length - 1]]; return (a.x + b.x + b.w) / 2; };
        const labs = ['drag coefficient ≈ 2.2', 'cross-section area', 'air density', 'speed squared'], up = [true, false, true, false];
        const low = 1;
        labs.forEach((s, k) => {
          const la = fade(t, cue('a4', k), 0.35) * (up[k] ? 1 : low); if (la <= 0) return;
          const x = ctr(idx[k]), y = up[k] ? fy - 84 : fy + 76;
          grp(la, () => { line(x, up[k] ? y + 13 : y - 13, x, up[k] ? fy - row.up - sz * 0.35 - 3 : fy + row.dn + sz * 0.35 + 3, hx(cols[k], 'aa'), 1.4); text(T(s), k === 1 ? x + 14 : k === 3 ? x - 14 : x, y, cols[k] === C.ink2 ? C.text : cols[k], FG(19, 700), k === 1 ? 'right' : k === 3 ? 'left' : 'center'); });
        });
        // a5: one square meter at 420 km
        grp(fade(t, cue('a5', 0), 0.5), () => bigFormula(['½', '·', '2.2', '·', '1 m', '^2', '·', '3', '·', '10', '^−12', ' kg/m', '^3', '·', '(', '7,660 m/s', ')', '^2', '=', '0.0002 N'],
          fx0, fy + 124, 24, C.ink2, 'center', { 19: { col: C.star } }));
      });
      v3scale(X(1080), 424, fade(t, cue('a5', 1), 0.4));
    });
  });
}

/* ------------------------------------------------------------------ B: air density: altitude, the Sun, day and night */
const V3B = { lx: 300, ly: 250, lr: 150 };
function v3swell(f) { const lo = Math.log(K5.rho(400, K5.F_LOW)), hi = Math.log(K5.rho(400, K5.F_HIGH)); return clamp((Math.log(K5.rho(400, f)) - lo) / (hi - lo)); }
const v3act = (y) => 0.5 - 0.5 * Math.cos(2 * Math.PI * y / 11);   // solar activity 0..1, minimum at year 0
function v3year(t) { return 15 * eo3(clamp((t - cue('b3', 0)) / 5.2)); }
function v3storm(t) { return smooth(t, cue('b4', 0), 0.8) * fadeOut(t, S('b5'), 0.6); }
function v3f(t) {
  let f = mixN(K5.F_MID, 195, smooth(t, cue('b2', 2) - 0.2, 1.0));
  f = mixN(f, K5.F_LOW + (K5.F_HIGH - K5.F_LOW) * v3act(v3year(t)), smooth(t, cue('b3', 0), 0.6));
  return mixN(f, K5.F_MID, smooth(t, S('b5'), 0.8));
}
// the lens: the limb, the air as dots that halve layer by layer (swollen by sw), a satellite's line; extra(Lx, Ly, limbY) draws more inside
function v3lens(t, sw, glow, extra) {
  const Lx = X(V3B.lx), Ly = V3B.ly, R0 = 520, top = Ly + 78, cyE = top + R0, limbY = (x, h) => cyE - Math.sqrt((R0 + h) * (R0 + h) - (x - Lx) * (x - Lx));
  lensInset(Lx, Ly, V3B.lr, () => {
    const gh = 70 + 90 * sw, g = ctx.createRadialGradient(Lx, cyE, R0, Lx, cyE, R0 + gh); g.addColorStop(0, rgba(C.d, 0.35 + 0.25 * glow)); g.addColorStop(1, rgba(C.d, 0));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(Lx, cyE, R0 + gh, 0, 2 * Math.PI); ctx.fill();
    const rnd = prng(77), hs = 128;
    for (let k = 0; k < 7; k++) {
      const n = Math.max(1, Math.round(96 / Math.pow(2, k)));
      for (let j = 0; j < n; j++) {
        const x = Lx - 150 + 300 * rnd(), h = (k + rnd()) * 24 * (1 + 0.75 * sw), y = limbY(x, h);
        const near = Math.abs(h - hs) < 12 && t > cue('b2', 2);
        dot(x, y, near ? 3.2 : 2.3, near ? mix(C.d, C.star, fade(t, cue('b2', 2), 0.4)) : rgba(mix(C.d, C.starHot, 0.4 * glow), 0.9));
      }
    }
    ctx.save(); ctx.beginPath(); ctx.arc(Lx, cyE, R0, 0, 2 * Math.PI); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = hx(C.muted, 'cc'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.strokeStyle = rgba(C.a, 0.75); ctx.lineWidth = 1.6; ctx.setLineDash([6, 6]); ctx.beginPath(); for (let x = Lx - 150; x <= Lx + 150; x += 10) { const y = limbY(x, hs); x === Lx - 150 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
    if (extra) extra(Lx, Ly, (x) => limbY(x, hs), limbY);
  }, { col: C.ink2 });
  return { Lx: Lx, Ly: Ly };
}
function sceneB(t) {
  const sg = HE ? -1 : 1, gw = 560, gx = RX(620, gw), gy = 110, gh = 380, f = v3f(t), st = v3storm(t);
  // the graph at the reading-order end
  const boost = st > 0 ? (h) => 1 + 0.9 * st * clamp((480 - h) / 280) : null;
  const P = densityGraph(gx, gy, gw, gh, { f: f, upTo: smooth(t, cue('b1', 0), 1.2), band: fade(t, cue('b3', 0), 0.6), steps: fade(t, cue('b1', 1), 0.4) * fadeOut(t, S('b2'), 0.5), boost: boost });
  grp(fade(t, S('T1') + 0.3, 0.5), () => {             // the small formula, rho underlined
    const b = bigFormula(V3F, gx + gw / 2, 62, 26, C.ink2, 'center', t > cue('b1', 0) ? { 8: { col: C.d, under: C.d } } : {});
  });
  grp(fade(t, cue('b3', 1), 0.4) * fadeOut(t, S('b5'), 0.5), () => { const X0 = P.X(400); v3bracket(X0, P.Y(K5.rho(400, K5.F_HIGH)) - 4, P.Y(K5.rho(400, K5.F_LOW)) + 4, '× 20 and more', C.d, 1, 'left'); });
  grp(st, () => { const X0 = P.X(210), Y0 = P.Y(P.rho(210)); dot(X0, Y0, 6.5, C.star); circle(X0, Y0, 6.5, C.text, 1.3); const w2 = tagPad(v3km('210'), X0 + 12, Y0 + 24, C.star, F.UI(16, 700), 'left');
    clockChip(v3hours(Math.min(12, Math.floor((t - cue('b4', 0)) * 3))), X0 + w2 + 24, Y0 + 24, C.star, (t - cue('b4', 0)) * 0.25, 'left'); });
  // the column at the reading-order start: the lens (b1 to b4), the solar cycle (b3, b4)
  const colA = fadeOut(t, S('b5'), 0.5), sw = v3swell(f), heat = fade(t, cue('b2', 0), 0.6);
  if (colA > 0) grp(colA * fade(t, S('T1') + 0.2, 0.5), () => {
    const L = v3lens(t, sw, heat, (Lx, Ly, lineY, limbY) => {
      // the satellite on its line (b1 to b4), or the 49 of the opening (b4)
      const tr = fade(t, cue('b4', 1), 0.4);
      if (tr < 1) grp(1 - tr, () => { const x = Lx + sg * (-110 + ((t * 28) % 220)); sat(x, lineY(x), 1); });
      if (tr > 0) grp(tr, () => {
        for (let i = 0; i < 49; i++) {
          const surv = (i * 7) % 49 < 11, x = Lx + sg * (-120 + i * 5), d = surv ? 0 : smooth(t, cue('b4', 1) + 0.5 + (i % 5) * 0.12, 1.4);
          const al = surv ? 1 : 1 - smooth(t, cue('b4', 1) + 1.7 + (i % 5) * 0.12, 0.5); if (al <= 0) continue;
          const y = lineY(x) + d * 120, col = surv ? C.a : mix(C.a, C.d, fade(t, cue('b4', 1) + 0.2, 0.4));
          grp(al, () => { if (d > 0.05) line(x - sg * 10 * d, y - 14 * d, x, y, rgba(C.starHot, 0.7 * d), 1.8); dot(x, y, 2.6, mix(col, C.starHot, d)); });
        }
      });
      // b2: upward arrows as the air swells
      grp(fade(t, cue('b2', 1), 0.4) * fadeOut(t, cue('b3', 0), 0.5), () => [-70, 0, 70].forEach((dx) => { const y = limbY(Lx + dx, 40 + 50 * sw); arrowP(Lx + dx, y + 30, Lx + dx, y - 6, smooth(t, cue('b2', 1), 0.6), C.d, 2.6); }));
    });
    // the Sun at the lens's upper reading-order-end side, its rays into the air
    const sun = pop(t, cue('b2', 0), 0.5);
    if (sun.on) popAt(sun, L.Lx + sg * 150, L.Ly - 128, () => {
      const sx = L.Lx + sg * 150, sy = L.Ly - 128;
      for (let k = 0; k < 3; k++) { const ex = L.Lx + sg * (40 - 50 * k), ey = L.Ly + 50; arrowP(sx - sg * 20, sy + 18, ex, ey, smooth(t, cue('b2', 0) + 0.15 * k, 0.6), rgba(C.flare, 0.75), 2); }
      sunDisc(sx, sy, 22);
    });
    grp(fade(t, cue('b2', 2), 0.4) * fadeOut(t, cue('b3', 0), 0.5), () => tagPad('more air', L.Lx, L.Ly - 64, C.star, F.UI(17, 700)));
    // b3, b4: the solar cycle
    const cy = fade(t, cue('b3', 0), 0.5);
    if (cy > 0) grp(cy, () => {
      const w = 380, x0 = RX(110, w), y0 = 448, h = 86, Q = plotBox(x0, y0, w, h, { x0: 0, x1: 22, y0: 0, y1: 1.6 }), yr = v3year(t);
      Q.frame();
      [0, 11, 22].forEach((v) => { line(Q.X(v), y0 + h, Q.X(v), y0 + h + 5, C.muted, 1); text(String(v), Q.X(v), y0 + h + 15, C.muted, F.SN(13)); });
      text(T('years'), x0 + w + 14, y0 + h + 15, C.muted, F.UI(13, 600), 'left');
      const spike = (y) => 0.75 * st * Math.exp(-Math.pow((y - 15) / 0.22, 2));
      Q.curve((y) => v3act(y) + spike(y), 0, 22, 260, rgba(C.flare, 0.85), 2.4);
      const X0 = Q.X(yr), Y0 = Q.Y(v3act(yr) + spike(yr)); dot(X0, Y0, 6, C.star); circle(X0, Y0, 6, C.text, 1.2);
      const w1 = tagPad('the solar cycle', x0 + 7, y0 - 14, C.flare, F.UI(16, 700), 'left');
      grp(fade(t, cue('b3', 0) + 0.6, 0.4), () => { const a = Q.X(5.5), b = Q.X(16.5), yb = y0 + 10; line(a, yb, b, yb, C.ink2, 1.4, [4, 4]); line(a, yb - 5, a, yb + 5, C.ink2, 1.4); line(b, yb - 5, b, yb + 5, C.ink2, 1.4); tagPad('11 years', (a + b) / 2, yb, C.ink2, F.UI(14, 700)); });
      grp(st, () => {
        tagPad('geomagnetic storm', x0 + w1 + 14, y0 - 14, C.star, F.UI(16, 700), 'left');
      });
    });
  });
  // b5: the Earth from above the north pole, the day side swollen
  const pv = fade(t, S('b5') + 0.2, 0.5);
  if (pv > 0) grp(pv, () => {
    const cx = X(300), cy = 320, Re = 64, ph0 = 37 * D2R, rTop = (a) => Re + 46 + 38 * Math.cos(a - ph0) * fade(t, cue('b5', 0), 0.8), rs = Re + 52;
    // the Sun to the right, its rays
    sunDisc(cx + 230, cy, 24); for (let k = -2; k <= 2; k++) line(cx + 196, cy + k * 34, cx + 130, cy + k * 34, rgba(C.flare, 0.5), 1.6, [6, 6]);
    ctx.save(); ctx.beginPath(); for (let k = 0; k <= 120; k++) { const a = 2 * Math.PI * k / 120, r = rTop(a); k ? ctx.lineTo(cx + r * Math.cos(a), cy - r * Math.sin(a)) : ctx.moveTo(cx + r * Math.cos(a), cy - r * Math.sin(a)); } ctx.closePath();
    const g = ctx.createRadialGradient(cx, cy, Re, cx, cy, Re + 84); g.addColorStop(0, rgba(C.d, 0.55)); g.addColorStop(1, rgba(C.d, 0.04)); ctx.fillStyle = g; ctx.fill(); ctx.restore();
    globe(cx, cy, Re, { lat0: 90, grid: 0.6 });
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, Re, Math.PI / 2, 3 * Math.PI / 2); ctx.closePath(); ctx.fillStyle = rgba(C.skySunk, 0.55); ctx.fill(); ctx.restore();
    circle(cx, cy, rs, rgba(C.a, 0.7), 1.6, [5, 5]);
    grp(fade(t, cue('b5', 0), 0.5), () => {
      const bx = cx + (rTop(ph0) + 22) * Math.cos(ph0), by = cy - (rTop(ph0) + 22) * Math.sin(ph0);
      tagPad('14:00 to 15:00', bx + 6, by - 6, C.d, F.UI(16, 700), 'left');
      tagPad('day side', cx + 92, cy + 132, C.flare, F.UI(16, 700)); tagPad('night side', cx - 92, cy + 132, C.ink2, F.UI(16, 700));
    });
    const an = 2 * Math.PI * (t - S('b5')) / 4.2, sx = cx + rs * Math.cos(an), sy = cy - rs * Math.sin(an);
    grp(fade(t, cue('b5', 1), 0.4), () => {
      const dens = clamp((rTop(an) - rs - 6) / 70), L = 10 + 46 * dens * dens, tg = [Math.sin(an), Math.cos(an)];
      arrow(sx, sy, sx + tg[0] * L, sy + tg[1] * L, C.d, 3.2);
    });
    sat(sx, sy, 1);
  });
}

/* ------------------------------------------------------------------ C: decay: the orbit sinks and becomes round */
const V3C = { hx: 4, k: 245 / (K4.RE + 4 * 1500) };                         // heights drawn 4 times higher; the Earth to scale
const v3hc = (t) => 1100 - 650 * smooth(t, cue('c1', 1), 4.0);                // c1: the circle's altitude (km)
function v3u(t) {                                                             // c3: the share of the life gone by
  return 0.6 * smooth(t, cue('c3', 0) - 0.5, 1.9) + 0.39 * smooth(t, cue('c3', 1) + 0.3, Math.max(1, cue('c3', 2) - cue('c3', 1) + 0.3)) + 0.007 * lin(t, cue('c3', 2) + 0.6, 1.2);
}
function sceneC(t) {
  const sg = HE ? -1 : 1, cx = X(350), cy = 300, k = V3C.k, hk = V3C.hx, gw = 520, gx = RX(690, gw), gy = 150, gh = 300, lapT = 2.2;
  const M = 2 * Math.PI * (t - S('T2')) / lapT;
  const main = fadeOut(t, S('c4'), 0.5);
  if (main > 0) grp(main, () => {
    // the graph: empty until c3
    const u = v3u(t), G = decayGraph(gx, gy, gw, gh, { hp0: 250, ha0: 1500, upTo: Math.max(0.0005, u), dots: t > cue('c3', 0) - 0.5 ? 1 : 0, labels: fade(t, cue('c3', 0) - 0.4, 0.4) });
    grp(fade(t, cue('c3', 0) + 0.9, 0.4), () => { const X0 = gx + 26; v3bracket(X0 + 30, G.P.Y(1500), G.P.Y(1000), '−500 km', C.a, 1, 'right'); });
    grp(fade(t, cue('c3', 1), 0.4), () => tagPad('−10 km', G.P.X(G.life * 0.6), G.P.Y(239) + 24, C.d, F.UI(16, 700)));
    term('orbital decay', gx + gw / 2, 84, C.d, 52, fade(t, cue('c1', 2), 0.4) * fadeOut(t, S('c3'), 0.5), smooth(t, cue('c1', 2) + 0.2, 0.6));
    // the orbit
    const el = smooth(t, cue('c2', 0), 1.2), hc = v3hc(t);
    let hp = mixN(hc, 250, el), ha = mixN(hc, 1500, el);
    if (t > cue('c3', 0) - 0.6) { const q = G.at(v3u(t)); hp = q[0]; ha = q[1]; }
    const wM = ((M % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI, flash = t > S('c3') ? Math.exp(-Math.pow(wM / 0.3, 2)) : 0;
    const V = decayView(cx, cy, k, { hp: hp, ha: ha, air: 1, airKm: 300, airExag: hk, hexag: hk, sat: M, drag: fade(t, cue('c2', 1), 0.4), flash: flash, col: t < cue('c2', 0) ? rgba(C.star, 0.35) : C.star, labels: fade(t, cue('c2', 1), 0.4) });
    if (t < cue('c2', 0) + 0.3) {                                             // c1: the spiral and the line a
      ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.beginPath(); let pen = false;
      for (let tt = Math.max(S('T2'), t - 1.6 * lapT); tt <= t; tt += 0.04) { const r = (K4.RE + v3hc(tt) * hk) * k, a = Math.PI + 2 * Math.PI * (tt - S('T2')) / lapT - Math.PI; const x = cx + r * Math.cos(a), y = cy - r * Math.sin(a); pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true; }
      ctx.stroke(); ctx.restore();
      grp(fade(t, cue('c1', 1), 0.4) * fadeOut(t, cue('c2', 0), 0.4), () => {
        const r = (K4.RE + hc * hk) * k, a = 135 * D2R; line(cx, cy, cx + r * Math.cos(a), cy - r * Math.sin(a), C.text, 2.4); dot(cx, cy, 3.5, C.text);
        vlabel('a', cx + r * 0.55 * Math.cos(a) + 16, cy - r * 0.55 * Math.sin(a) + 16, C.text, 28);
      });
    }
    v3energy(X(600), 210, t < cue('c1', 0) ? 0 : Math.min(5, 1 + Math.floor((t - cue('c1', 0)) / lapT)), fade(t, cue('c1', 0), 0.4) * fadeOut(t, S('c2'), 0.5));
  });
  // c4: a lower orbit is a faster one
  const c4 = fade(t, S('c4') + 0.1, 0.5);
  if (c4 > 0) grp(c4, () => {
    const t0 = S('c4'), s = (tt) => smooth(tt, t0 + 0.4, Math.max(4, DD('c4') + 0.6)), hk = (tt) => 600 - 300 * s(tt), rp = (tt) => 80 + 0.2 * hk(tt);
    // the shrinking ring, the satellite speeding up (Kepler on the drawn radii)
    let an = Math.PI / 2; const pts = [];
    for (let tt = t0; tt < t; tt += 1 / 30) { an += 2 * Math.PI / (2.4 * Math.pow(rp(tt) / 200, 1.5)) / 30; if (tt > t - 3) pts.push([cx + rp(tt) * Math.cos(an), cy - rp(tt) * Math.sin(an)]); }
    ctx.save(); const g = ctx.createRadialGradient(cx, cy, 80, cx, cy, 150); g.addColorStop(0, rgba(C.d, 0.45)); g.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 150, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
    earth(cx, cy, 80);
    circle(cx, cy, rp(t), rgba(C.star, 0.3), 1.4);
    if (pts.length > 1) { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2.4; ctx.beginPath(); pts.forEach((q, j) => j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); ctx.restore(); }
    const sxp = cx + rp(t) * Math.cos(an), syp = cy - rp(t) * Math.sin(an), pul = 0.5 + 0.5 * Math.sin(6 * (t - t0));
    grp(fade(t, t0 + 0.5, 0.4) * fadeOut(t, cue('c4', 1), 0.5), () => arrow(sxp, syp, sxp + Math.sin(an) * (30 + 6 * pul), syp + Math.cos(an) * (30 + 6 * pul), C.d, 3.2));   // drag, backward
    sat(sxp, syp, 1);
    grp(fade(t, cue('c4', 0), 0.4), () => {
      const a = K4.RE + hk(t), per = K4.period(a) / 60, v = K4.vcirc(a);
      readout(T('period'), HE ? ltr(K4.fmt(per, 1)) + ' דקות' : K4.fmt(per, 1) + ' min', X(730), 200, C.star, 250);
      readout(T('speed'), HE ? ltr(K4.fmt(v, 2)) + ' ק״מ בשנייה' : K4.fmt(v, 2) + ' km/s', X(730), 330, C.c, 250);
    });
    // two rings, each satellite at its true rate: the lower one pulls ahead
    grp(fade(t, cue('c4', 1), 0.5), () => {
      const ex = X(1065), ey = 300, rl = 92, rh = 140, tt = Math.max(0, t - cue('c4', 1)), wh = 2 * Math.PI / 4.4, wl = wh * Math.pow(rh / rl, 1.5);
      earth(ex, ey, 44);
      circle(ex, ey, rh, rgba(C.a, 0.8), 2); circle(ex, ey, rl, rgba(C.d, 0.8), 2);
      line(ex, ey - 44, ex, ey - rh - 14, hx(C.muted, '88'), 1.2, [3, 4]);
      const ph = Math.PI / 2 + wh * tt, pl = Math.PI / 2 + wl * tt;
      sat(ex + rh * Math.cos(ph), ey - rh * Math.sin(ph), 1); orbDot(ex + rl * Math.cos(pl), ey - rl * Math.sin(pl), C.d, 5);
      tagPad('lower orbit', ex, ey + rl - 18, C.d, F.UI(15, 700)); tagPad('higher orbit', ex, ey + rh + 20, C.a, F.UI(15, 700));
      text(T('each km down: +0.5 m/s'), ex, ey + rh + 58, C.text, F.UI(20, 700));
    });
  });
}

/* ------------------------------------------------------------------ D: lifetime in orbit and re-entry */
let V3_LIFE = null;
function v3lifePath() {
  if (V3_LIFE) return V3_LIFE;
  const p = K5.decayPath(500, 500, K5.F_MID, 100, 3).map((q) => [q[0] / YR5, (q[1] + q[2]) / 2]), end = p[p.length - 1][0];
  p.push([end + 0.01, 80]); V3_LIFE = { p: p, end: end + 0.01 }; return V3_LIFE;
}
function sceneD(t) {
  const lw = 900, lx = 190, ly = 118, lh = 392;
  // d1 to d3: the lifetime graph
  const dim = 1 - 0.75 * fade(t, S('d4'), 0.5), gA = fadeOut(t, S('d5'), 0.5);
  if (gA > 0) grp(gA * dim, () => {
    const P = lifeGraph(lx, ly, lw, lh, { upTo: smooth(t, S('d1') + 0.3, Math.max(1.5, cue('d2', 1) - S('d1'))), band: fade(t, cue('d3', 0), 0.8) });
    text(T('lifetime in orbit'), 640, 54, C.text, F.UI(28, 700)); text(T('a typical satellite, a moderate Sun'), 640, 86, C.muted, F.UI(17, 600));
    const dots = [[200, '2 days', cue('d1', 0), 1], [400, '9 months', cue('d1', 1), 1], [600, '20 years', cue('d2', 0), -1], [800, '300 years', cue('d2', 1), -1]];
    dots.forEach((d) => {
      const p = pop(t, d[2], 0.4); if (!p.on) return;
      const X0 = P.X(d[0]), Y0 = P.Y(P.life(d[0]));
      popAt(p, X0, Y0, () => { dot(X0, Y0, 7, C.star); circle(X0, Y0, 7, C.text, 1.4); });
      grp(p.a, () => tagPad(d[1], X0 + d[3] * 14, Y0 + (d[3] > 0 ? 24 : -24), C.star, F.UI(19, 700), d[3] > 0 ? 'left' : 'right'));
    });
    grp(fade(t, cue('d2', 2), 0.4) * fadeOut(t, cue('d3', 0), 0.5), () => { const xa = P.X(400), xb = P.X(600) + 28, ya = P.Y(P.life(400)), yb = P.Y(P.life(600)); line(xa + 10, ya, xb, ya, hx(C.star, '99'), 1.4, [4, 4]); v3bracket(xb, ya, yb, '× 25', C.star, 1, 'right'); });
    grp(fade(t, cue('d3', 0) + 0.3, 0.5), () => { tagPad('quiet Sun', P.X(560), P.Y(P.life(560, K5.F_LOW)) - 22, C.ink2, F.UI(15, 700)); tagPad('stormy Sun', P.X(560), P.Y(P.life(560, K5.F_HIGH)) + 22, C.d, F.UI(15, 700)); });
    grp(fade(t, cue('d3', 1), 0.4), () => v3bracket(P.X(400) - 30, P.Y(P.life(400, K5.F_LOW)), P.Y(P.life(400, K5.F_HIGH)), '4 months to 5 years', C.d, 1, 'left'));
    grp(fade(t, cue('d3', 2), 0.4), () => chip(T('a range, not a number'), P.X(600), ly + lh - 40, C.d));
  });
  // d4: one satellite's altitude against time, from 500 km
  const d4 = fade(t, S('d4') + 0.1, 0.5) * fadeOut(t, S('d5'), 0.5);
  if (d4 > 0) grp(d4, () => {
    const L = v3lifePath(), w = 640, x0 = 320, y0 = 150, h = 310, Q = plotBox(x0, y0, w, h, { x0: 0, x1: 5, y0: 0, y1: 550 });
    card(x0 - 74, y0 - 52, w + 104, h + 108, null, 'f2'); Q.frame();
    for (let v = 0; v <= 500; v += 100) { line(x0, Q.Y(v), x0 + w, Q.Y(v), rgba('#ffffff', 0.06), 1); text(String(v), x0 - 8, Q.Y(v), C.muted, F.SN(13), 'right'); }
    for (let v = 0; v <= 5; v++) { line(Q.X(v), y0 + h, Q.X(v), y0 + h + 5, C.muted, 1); text(String(v), Q.X(v), y0 + h + 16, C.muted, F.SN(13)); }
    text(T('years'), x0 + w / 2, y0 + h + 36, C.muted, F.UI(15, 600)); text(T('altitude, km'), x0, y0 - 16, C.muted, F.UI(15, 600), 'left');
    text(T('one satellite, from 500 km'), x0 + w, y0 - 16, C.text, F.UI(20, 700), 'right');
    const up = L.end * smooth(t, S('d4') + 0.2, Math.max(1.5, cue('d4', 0) + 0.8 - S('d4'))), iMost = L.p.findIndex((q) => q[1] < 400), iEnd = L.p.findIndex((q) => q[1] < 300);
    grp(fade(t, cue('d4', 1), 0.5), () => Q.clip(() => { ctx.save(); ctx.fillStyle = rgba(C.star, 0.16); ctx.beginPath(); ctx.moveTo(Q.X(0), Q.Y(0)); for (let j = 0; j <= iMost; j++) ctx.lineTo(Q.X(L.p[j][0]), Q.Y(L.p[j][1])); ctx.lineTo(Q.X(L.p[iMost][0]), Q.Y(0)); ctx.closePath(); ctx.fill(); ctx.restore();
      tagPad('most of its life', Q.X(L.p[iMost][0] / 2), Q.Y(250), C.star, F.UI(18, 700)); }));
    const seg = (j0, j1, col, lw2) => Q.clip(() => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw2; ctx.lineJoin = 'round'; ctx.beginPath(); let pen = false; for (let j = j0; j <= j1; j++) { const q = L.p[j]; if (q[0] > up + 1e-9) break; pen ? ctx.lineTo(Q.X(q[0]), Q.Y(q[1])) : ctx.moveTo(Q.X(q[0]), Q.Y(q[1])); pen = true; } ctx.stroke(); ctx.restore(); });
    seg(0, L.p.length - 1, C.star, 3);
    grp(fade(t, cue('d4', 2), 0.4), () => seg(iEnd, L.p.length - 1, C.d, 4.4));
  });
  // d5: re-entry over the limb
  const d5 = fade(t, S('d5') + 0.1, 0.5) * fadeOut(t, S('d6'), 0.5);
  if (d5 > 0) grp(d5, () => {
    const sg = HE ? -1 : 1, top = 540, pk = 2.6, xs = X(110);
    v3limb(top, 260, 0.45);
    const y0 = v3limbY(xs, 0, top);
    line(xs, y0, xs, v3limbY(xs, 140 * pk, top), C.ink2, 2);
    [[0, '0'], [80, v3km('80')], [120, v3km('120')]].forEach((q) => { const y = v3limbY(xs, q[0] * pk, top); line(xs - 7, y, xs + 7, y, C.ink2, 2); text(q[1], xs - sg * 12, y, C.ink2, F.SN(15), AL('right')); });
    v3arc(80 * pk, 130, 1230, top, hx(C.d, 'aa'), 1.6, [6, 6]);
    const tb = cue('d5', 0), t0 = S('d5') - 0.4, sh = (tt) => clamp((tt - t0) / (tb - t0));
    const P = (tt) => { const q = sh(tt), x = X(170 + 400 * q); return [x, v3limbY(x, (150 - 70 * Math.pow(q, 1.3)) * pk, top)]; };
    const heat = (tt) => smooth(tt, t0 + 0.4, tb - t0 - 0.2);
    // the glowing path behind it, fading after the break-up
    grp(fadeOut(t, tb + 0.2, 0.8), () => {
      ctx.save(); ctx.lineCap = 'round';
      for (let tt = Math.max(t0, t - 1.4); tt < Math.min(t, tb) - 1e-6; tt += 0.04) {
        const p0 = P(tt), p1 = P(Math.min(t, tb, tt + 0.04)), k = 1 - (Math.min(t, tb) - tt) / 1.4;
        ctx.strokeStyle = rgba(mix(C.flare, C.starHot, heat(tt)), 0.15 + 0.6 * k * heat(tt)); ctx.lineWidth = 2 + 7 * k * heat(tt);
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
      }
      ctx.restore();
    });
    if (t < tb + 0.08) {
      const p = P(t), hv = heat(t), g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], 56);
      g.addColorStop(0, rgba(C.starHot, 0.85 * hv)); g.addColorStop(0.5, rgba(C.flare, 0.35 * hv)); g.addColorStop(1, rgba(C.flare, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], 56, 0, 2 * Math.PI); ctx.fill();
      saticon(p[0], p[1], 1.9, sg * 0.35);
    }
    const bp = P(tb), rnd = prng(80), dd = clamp((t - tb) / 1.8);
    if (t >= tb) for (let j = 0; j < 13; j++) {
      const surv = j < 2, ang = (surv ? 0.35 + 0.1 * j : -0.45 + 0.95 * rnd()), sp = surv ? 120 + 40 * j : 110 + 210 * rnd(), r0 = 2.4 + 2.6 * rnd(), tl = 26 + 40 * rnd(), fd = 0.7 + 0.7 * rnd();
      const a = surv ? fadeOut(t, tb + 3.0, 0.8) : 1 - smooth(t, tb + fd, 0.7); if (a <= 0) continue;
      const vx = sg * Math.cos(ang), vy = Math.sin(ang) * 0.7 + 0.35, fall = surv ? 140 * dd * dd : 50 * dd * dd;
      const x = bp[0] + sp * dd * vx, y = bp[1] + sp * dd * vy + fall, L = Math.hypot(vx, vy + 0.8 * dd) || 1;
      grp(a, () => {
        if (!surv) { line(x - tl * vx / L, y - tl * (vy + 0.8 * dd) / L, x, y, rgba(C.starHot, 0.75), 2.6); dot(x, y, r0, mix(C.starHot, C.flare, dd)); }
        else { line(x - 18 * vx / L, y - 18 * (vy + 0.8 * dd) / L, x, y, rgba(C.flare, 0.45), 2); dot(x, y, 3.2, C.ink2); }
      });
    }
    grp(Math.exp(-Math.pow((t - tb - 0.12) / 0.28, 2)), () => { const g = ctx.createRadialGradient(bp[0], bp[1], 0, bp[0], bp[1], 90); g.addColorStop(0, rgba(C.starHot, 0.95)); g.addColorStop(1, rgba(C.flare, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(bp[0], bp[1], 90, 0, 2 * Math.PI); ctx.fill(); });
    term('re-entry', 640, 120, C.flare, 64, fade(t, cue('d5', 1), 0.4), smooth(t, cue('d5', 1) + 0.2, 0.6));
  });
  // d6: a controlled re-entry over the empty South Pacific
  const d6 = fade(t, S('d6') + 0.1, 0.5);
  if (d6 > 0) grp(d6, () => {
    const G = globe(640, 282, 185, { lat0: -30, lon0: -120, grid: 0.8 }), inc = 51.6, node = 2.6, rho = 1.12, D = D2R;
    const uImp = 244.4 * D, uBurn = 174 * D, tb = cue('d6', 0), te = cue('d6', 1);
    const at = (u, r) => { const i = inc * D, su = Math.sin(u), cu = Math.cos(u); return G.P(Math.asin(clamp(Math.sin(i) * su, -1, 1)) / D, node + Math.atan2(Math.cos(i) * su, cu) / D, r); };
    orbit3d(G, inc, node, { rho: rho, col: C.a, w: 2.2, far: 0.3 });
    const u0 = uBurn - 1.0, uNow = t < tb ? mixN(u0, uBurn, smooth(t, S('d6'), tb - S('d6'))) : uBurn;
    const dsc = smooth(t, te - 0.4, 1.6);
    let p = at(uNow, rho);
    if (t > te - 0.4) {                                         // the steep drop to the ocean
      ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2.6; ctx.setLineDash([]); ctx.beginPath();
      for (let j = 0; j <= 40; j++) { const s = dsc * j / 40, q = at(uBurn + (uImp - uBurn) * s, 1 + (rho - 1) * Math.cos(s * Math.PI / 2)); if (!q.hid) { j ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } }
      ctx.stroke(); ctx.restore();
      p = at(uBurn + (uImp - uBurn) * dsc, 1 + (rho - 1) * Math.cos(dsc * Math.PI / 2));
    }
    // the burn: a long one, against the motion
    const q1 = at(uBurn + 0.03, rho), q0 = at(uBurn, rho), L = Math.hypot(q1.x - q0.x, q1.y - q0.y) || 1, fw = [(q1.x - q0.x) / L, (q1.y - q0.y) / L];
    grp(fade(t, tb, 0.3) * fadeOut(t, te, 0.5), () => arrowP(q0.x, q0.y, q0.x - fw[0] * 70, q0.y - fw[1] * 70, smooth(t, tb, 0.5), C.d, 4));
    if (t > tb && t < te + 0.2) { const fl = 0.75 + 0.25 * Math.sin(30 * t); ctx.save(); ctx.translate(q0.x, q0.y); ctx.rotate(Math.atan2(fw[1], fw[0]) + Math.PI / 2); flame(0, -8, 0.6 * fl); ctx.restore(); }
    if (dsc < 0.98) { ctx.save(); ctx.translate(p.x, p.y); ctx.scale(1, 1); issTop(0, 0, 0.42, Math.atan2(fw[1], fw[0]) - Math.PI / 2); ctx.restore(); }
    // the debris: a narrow strip along the track, in the empty ocean
    grp(fade(t, te + 1.0, 0.5), () => {
      ctx.save(); ctx.strokeStyle = rgba(C.d, 0.55); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath();
      for (let j = 0; j <= 20; j++) { const q = at(uImp - 0.1 + 0.18 * j / 20, 1); j ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); } ctx.stroke(); ctx.restore();
      const rnd = prng(66); for (let j = 0; j < 12; j++) { const q = at(uImp - 0.1 + 0.18 * rnd(), 1); dot(q.x + (rnd() - 0.5) * 6, q.y + (rnd() - 0.5) * 6, 1.8, C.starHot); }
      const qi = at(uImp, 1); tagPad('South Pacific', qi.x + 18, qi.y + 26, C.ink2, F.UI(16, 700), 'left');
    });
    term('controlled re-entry', 640, 535, C.d, 52, fade(t, te, 0.4), smooth(t, te + 0.2, 0.6));
  });
}

/* ------------------------------------------------------------------ E: three things to take away; the next topic */
function sceneE(t) {
  const sg = HE ? -1 : 1;
  takeaways(t, S('e1'), S('e4'), [
    (x, y) => {
      const bx = HE ? x - 90 : x + 6, P = plotBox(bx, y - 26, 84, 52, { x0: 150, x1: 1000, y0: 1e-15, y1: 1e-8, ylog: true });
      const c1 = cue('e1', 1), c2 = cue('e1', 2), c3 = cue('e1', 3);
      grp(fade(t, c3, 0.6), () => P.clip(() => { ctx.save(); ctx.fillStyle = rgba(C.d, 0.22); ctx.beginPath(); for (let h = 150; h <= 1000; h += 25) (h === 150 ? ctx.moveTo(P.X(h), P.Y(K5.rho(h, K5.F_HIGH))) : ctx.lineTo(P.X(h), P.Y(K5.rho(h, K5.F_HIGH)))); for (let h = 1000; h >= 150; h -= 25) ctx.lineTo(P.X(h), P.Y(K5.rho(h, K5.F_LOW))); ctx.fill(); ctx.restore(); }));
      P.curve((h) => K5.rho(h), 150, 1000, 40, C.d, 2.2, null, smooth(t, c1, 0.9));
      const sx = x + sg * 60, drg = 0.5 + 0.5 * Math.sin(5 * (t - cue('e1', 0)));            // the satellite moves in reading order; drag points back
      saticon(sx, y - 12, 0.55, sg * Math.PI / 2); arrow(sx - sg * 10, y - 12, sx - sg * (34 + 5 * drg), y - 12, C.d, 2.2 + drg);
      const f = mRow(V3F, 30), lit = t > c1;
      bigFormula(V3F, HE ? x - 104 - f.w : x + 104, y, 30, C.text, 'left', lit ? { 8: { col: C.d, under: C.d } } : { 8: { col: C.d } });
      const w1 = measure(T('air density: falls with altitude'), F.UI(20, 600));
      grp(fade(t, c2, 0.4), () => itemText('air density: falls with altitude', x + sg * 104, y + 40, C.ink2, 20));
      grp(fade(t, c3, 0.4), () => itemText(', rises with the Sun', x + sg * (104 + w1 + 2), y + 40, C.ink2, 20));
    },
    (x, y) => {
      const ex = x + sg * 46, u = smooth(t, cue('e2', 0) + 0.3, 2.5), a = 36 - 12 * u, e = 0.45 * (1 - u);
      earth(ex, y, 9);
      ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 2; ctx.beginPath(); for (let j = 0; j <= 60; j++) { const E = 2 * Math.PI * j / 60, px = a * (Math.cos(E) - e), py = a * Math.sqrt(1 - e * e) * Math.sin(E); j ? ctx.lineTo(ex + sg * px, y - py) : ctx.moveTo(ex + sg * px, y - py); } ctx.stroke(); ctx.restore();
      const tt = t - cue('e2', 0), ph = 2 * Math.PI / 1.6 * (tt + 0.6 * Math.max(0, tt - 1.55)), Em = K4.kepler(ph, e);
      orbDot(ex + sg * a * (Math.cos(Em) - e), y - a * Math.sqrt(1 - e * e) * Math.sin(Em), C.star, 3.2);
      itemText('a and e shrink; the lap gets shorter', x + sg * 104, y, C.text, 28);
    },
    (x, y) => {
      const bx = HE ? x - 90 : x + 6, P = plotBox(bx, y - 26, 84, 52, { x0: 200, x1: 800, y0: 0.5 * 86400, y1: 5000 * YR5, ylog: true });
      grp(fade(t, cue('e3', 1), 0.6), () => P.clip(() => { ctx.save(); ctx.fillStyle = rgba(C.d, 0.22); ctx.beginPath(); for (let h = 200; h <= 800; h += 20) (h === 200 ? ctx.moveTo(P.X(h), P.Y(K5.life(h, K5.F_LOW, 100))) : ctx.lineTo(P.X(h), P.Y(K5.life(h, K5.F_LOW, 100)))); for (let h = 800; h >= 200; h -= 20) ctx.lineTo(P.X(h), P.Y(K5.life(h, K5.F_HIGH, 100))); ctx.fill(); ctx.restore(); }));
      P.curve((h) => K5.life(h, K5.F_MID, 100), 200, 800, 40, C.d, 2.2, null, smooth(t, cue('e3', 0) + 0.3, 1.2));
      itemText('days at 200 km, centuries at 800 km', x + sg * 104, y, C.text, 28);
      grp(fade(t, cue('e3', 1), 0.4), () => itemText('the Sun: a range, not a number', x + sg * 104, y + 40, C.d, 20));
    }
  ], [cue('e1', 0), cue('e2', 0), cue('e3', 0)]);
  // e4: the station's sinking line, lifted back by an engine
  const e4 = fade(t, S('e4') + 0.2, 0.5) * fadeOut(t, S('e5'), 0.5);
  if (e4 > 0) grp(e4, () => {
    const top = 540, tb = cue('e4', 0), sink = (tt) => 30 * smooth(tt, S('e4'), 2.0) * (1 - smooth(tt, tb + 0.3, 0.7));
    v3limb(top, 140, 0.42);
    v3arc(V3H, 150, 1230, top, rgba(C.a, 0.7), 1.8, [8, 7]);
    const xs = X(96), y4 = v3limbY(xs, V3H, top); line(xs - 7, y4, xs + 7, y4, C.ink2, 2); text(v3km('420'), xs + (HE ? 12 : -12), y4, C.ink2, F.SN(15), AL('right'));
    const p = v3station(t, S('e4') - 1.2, top, V3H, 260, 70, sink, (tt) => tt < tb + 0.3 ? C.d : C.c);
    grp(fade(t, tb, 0.3) * fadeOut(t, cue('e4', 1) + 1.5, 0.5), () => arrowP(p[0] + sg * 34, p[1], p[0] + sg * 104, p[1], smooth(t, tb, 0.4), C.c, 4));
    grp(fade(t, cue('e4', 1), 0.3), () => { const bx = p[0] - sg * 36; motorIcon(bx, p[1], 0.6); ctx.save(); ctx.translate(bx - sg * 10, p[1]); ctx.rotate(sg * -Math.PI / 2); flame(0, 0, 0.55 * (0.85 + 0.15 * Math.sin(28 * t))); ctx.restore(); });
  });
  // e5: the next topic: two rings, half an ellipse, and its price
  grp(fade(t, cue('e5', 0), 0.5), () => {
    const cx = 640, cy = 250, r1 = 70, r2 = 140, at = (r1 + r2) / 2, e = (r2 - r1) / (r2 + r1);
    earth(cx, cy, 44); circle(cx, cy, r1, C.a, 2.2); circle(cx, cy, r2, hx(C.c, 'bb'), 1.8, [6, 6]);
    const p = smooth(t, cue('e5', 0) + 0.3, 1.2); ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.6; ctx.beginPath();
    for (let j = 0; j <= 60; j++) { const E = Math.PI * p * j / 60, nu = K4.trueAnom(E, e), r = at * (1 - e * Math.cos(E)); const X0 = cx - r * Math.cos(nu), Y0 = cy + r * Math.sin(nu); j ? ctx.lineTo(X0, Y0) : ctx.moveTo(X0, Y0); } ctx.stroke(); ctx.restore();
    grp(fade(t, cue('e5', 1), 0.4), () => priceTag('Δv = ?', cx + sg * 250, cy - 40, C.star, { font: FG(26, 700), swing: 0.08 * Math.sin(2.2 * (t - cue('e5', 1))) }));
  });
  v3next(t, cue('e5', 0), 'Topic 4', 'Maneuvers: Δv, raising altitude and changing inclination', 450);
}

const VIDEO = makeVideo({
  init() {
    k5Fonts();
    TAGS.push([S('a1'), S('a2'), ['not to scale']]);
    TAGS.push([cue('a3', 0), S('T1'), ['not to scale']]);
    TAGS.push([S('b5'), S('T2'), ['not to scale']]);
    TAGS.push([S('c1'), S('c4'), ['heights exaggerated']]);
    TAGS.push([S('c4'), S('T3'), ['exaggerated']]);
    TAGS.push([S('d5'), S('d6'), ['heights exaggerated']]);
    TAGS.push([S('d6'), S('T4'), ['not to scale']]);
    TAGS.push([S('e4'), S('e5'), ['not to scale']]);
  },
  scenes(t) {
    v3title(t, 0, S('a1') + 0.2, 'Chapter 5 · Topic 3 · Summary', 'Atmospheric drag and orbital decay', 'Why does a low satellite lose altitude, and when does it fall?');
    if (t > S('a1') - 0.1 && t < S('T1') + 0.7) grp(fade(t, S('a1'), 0.5) * fadeOut(t, S('T1'), 0.5), () => sceneA(t));
    if (t > S('T1') && t < S('T2') + 0.7) grp(fade(t, S('T1') + 0.1, 0.5) * fadeOut(t, S('T2'), 0.5), () => sceneB(t));
    if (t > S('T2') && t < S('T3') + 0.7) grp(fade(t, S('T2') + 0.1, 0.5) * fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t > S('T3') && t < S('T4') + 0.7) grp(fade(t, S('T3') + 0.1, 0.5) * fadeOut(t, S('T4'), 0.5), () => sceneD(t));
    if (t > S('T4')) sceneE(t);
  }
});
window.VIDEO = VIDEO;
