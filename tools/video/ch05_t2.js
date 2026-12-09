/* Chapter 5, topic 2 summary video ("apsidal rotation and more gravity perturbations"): the scenes, on core.js, ch01_kit.js and
   ch05_kit.js. Storyboard: courses/apollo/chapters/05-perturbations-and-maneuvers/videos/plan.md (ch05_t2). Times come only from
   rows and cue words. Bilingual: every word through T(), the Hebrew below; reading-order layouts mirrored with X(); the face-on
   orbits, the globes, the Earth-Moon picture and the graphs are not mirrored. Names of this file start with v2. */
'use strict';
Object.assign(DICT, {
  'Chapter 5 · Topic 2 · Summary': 'פרק 5 · נושא 2 · סיכום', 'Apsidal rotation and more perturbations': 'סיבוב קו האפסידים והפרעות נוספות',
  'What else changes in the orbit, and who is responsible at each altitude?': 'מה עוד משתנה במסלול, ומי אחראי לזה בכל גובה?',
  'apsidal rotation': 'סיבוב קו האפסידים', 'the space station': 'תחנת החלל', 'days': 'ימים', 'a day': 'ביום',
  'Ω · the plane': 'Ω · המישור', 'ω · the ellipse': 'ω · האליפסה', 'critical inclination': 'נטייה קריטית',
  'higher orbit': 'מסלול גבוה יותר', 'Molniya': 'מולניה', 'the station': 'תחנת החלל', 'the plane (Ω)': 'המישור (Ω)',
  'no inclination zeroes both': 'אין נטייה שמאפסת את שניהם', 'heavy': 'כבד', 'light': 'קל',
  'orbit breathing': 'נשימות מסלול', 'periodic': 'מחזורי', 'cumulative': 'מצטבר', 'laps': 'הקפות',
  'the difference': 'ההפרש', 'third-body perturbation': 'הפרעת גוף שלישי',
  '420 km: 1 / 7,000,000 of gravity': ltr('420') + ' ק״מ: ' + ltr('1 / 7,000,000') + ' מהכבידה',
  'GEO: 1 / 30,000 of gravity': 'גאוסטציונרי: ' + ltr('1 / 30,000') + ' מהכבידה',
  'solar radiation pressure': 'לחץ קרינת השמש', '4.5 µN per m²': ltr('4.5') + ' מיליוניות ניוטון למ״ר',
  '× thousands': 'פי אלפים', '× 11': 'פי 11', '× 100': 'פי 100', 'Moon + Sun': 'ירח + שמש',
  'cancels': 'מתבטל', 'adds up': 'מצטבר', 'energy': 'אנרגיה', 'year': 'שנה',
  'Ω and ω change; size, shape and tilt are kept': 'Ω ו-ω משתנות; הגודל, הצורה והנטייה נשמרים',
  '63.4° (and 116.6°)': ltr('63.4°') + ' (וגם ' + ltr('116.6°') + ')',
  'low: oblateness, drag': 'למטה: פחיסות וגרר', 'high: the Moon, the Sun, sunlight': 'למעלה: הירח, השמש ואור השמש',
  'turn': 'מסובבות', 'tilt': 'מטות', 'lower': 'מורידות', 'gravity': 'כבידה', 'drag only': 'רק הגרר',
  'Topic 3': 'נושא 3', 'the orbit plane, face-on': 'מישור המסלול, מבט מלמעלה', 'Atmospheric drag and orbital decay': 'גרר אטמוספרי ודעיכת מסלול', 'uncorrected GEO': 'גאוסטציונרי בלי תיקונים'
});

/* ------------------------------------------------------------------ shared bits */
const v2km = (v) => HE ? ltr(v) + ' ק״מ' : v + ' km';
// an equation (left to right) with a word after it in reading order (in Hebrew the word sits on the equation's left); centred on x
function v2eqWord(eq, word, x, y, size, colEq, colWord) {
  const fe = FG(size, 700), fw = F.UI(size, 600), w1 = measure(eq, fe), wd = word ? T(word) : '', w2 = wd ? measure(wd, fw) : 0, gap = wd ? size * 0.35 : 0, w = w1 + gap + w2;
  const x0 = x - w / 2;
  if (HE) { if (wd) text(wd, x0, y, colWord || C.ink2, fw, 'left'); text(eq, x0 + w2 + gap, y, colEq || C.text, fe, 'left'); }
  else { text(eq, x0, y, colEq || C.text, fe, 'left'); if (wd) text(wd, x0 + w1 + gap, y, colWord || C.ink2, fw, 'left'); }
  return w;
}
// a card with a label (Greek allowed) over a value, centred on (x, y)
function v2read(lbl, val, x, y, col, w) {
  const vf = FG(32, 700); w = w || Math.max(160, measure(val, vf) + 50);
  card(x - w / 2, y - 46, w, 92, null, 'e0'); text(lbl, x, y - 22, C.muted, FG(18, 600)); text(val, x, y + 15, col || C.text, vf);
}
// a face-on ellipse with its focus at (cx, cy): a px, e, w (deg, math angle of the perigee). Points by true anomaly; satellite by laps s.
function v2rad(a, e, nu) { return a * (1 - e * e) / (1 + e * Math.cos(nu)); }
function v2ell(cx, cy, a, e, w, col, lw, dash, p) {
  const n = Math.max(1, Math.round(160 * (p === undefined ? 1 : clamp(p))));
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw || 2.2; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  for (let j = 0; j <= n; j++) { const nu = 2 * Math.PI * j / 160, r = v2rad(a, e, nu), an = w * D2R + nu; const px = cx + r * Math.cos(an), py = cy - r * Math.sin(an); j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.stroke(); ctx.restore();
}
function v2at(cx, cy, a, e, w, nu) { const r = v2rad(a, e, nu), an = w * D2R + nu; return [cx + r * Math.cos(an), cy - r * Math.sin(an)]; }
function v2pos(cx, cy, a, e, w, s) { const E = K4.kepler(2 * Math.PI * s, e); return v2at(cx, cy, a, e, w, K4.trueAnom(E, e)); }
function v2arc(cx, cy, r, a0, a1, col, lw, dash) {      // an arc in math degrees (counter-clockwise from a0 to a1 when a1 > a0)
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw || 2; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(cx, cy, r, -a0 * D2R, -a1 * D2R, a1 > a0); ctx.stroke(); ctx.restore();
}
function v2arcArrow(cx, cy, r, a0, a1, col, lw, p) {      // the arc grows to fraction p and ends in an arrow head
  if (p <= 0) return; const ae = a0 + (a1 - a0) * clamp(p), sg = a1 > a0 ? 1 : -1;
  v2arc(cx, cy, r, a0, ae - sg * 3, col, lw);
  const q0 = [cx + r * Math.cos((ae - sg * 6) * D2R), cy - r * Math.sin((ae - sg * 6) * D2R)], q1 = [cx + r * Math.cos(ae * D2R), cy - r * Math.sin(ae * D2R)];
  arrow(q0[0], q0[1], q1[0], q1[1], col, lw);
}
function v2belt(cx, cy, er, a) { grp(a, () => { ctx.save(); ctx.translate(cx, cy); ctx.strokeStyle = rgba(C.b, 0.85); ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, er + 3, er * 0.22, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); }); }
// a pill with an italic letter and a padlock, centred on (x, y)
function v2lockChip(letter, x, y, col) {
  const w = 100, h = 50; ctx.save(); rrect(x - w / 2, y - h / 2, w, h, 999); ctx.fillStyle = hx(C.panel, 'e6'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.stroke(); ctx.restore();
  text(letter, x - 20, y, col || C.text, 'italic 400 30px "STIX Two Text"'); lockIcon(x + 22, y + 1, 0.95, 0, C.ink2);
}
// a vertical bracket at canvas x between two canvas heights, with a label on its right
function v2bracket(x, y0, y1, label, col, a) {
  grp(a, () => { line(x, y0, x, y1, col, 2.2); line(x - 6, y0, x + 6, y0, col, 2.2); line(x - 6, y1, x + 6, y1, col, 2.2); tagPad(label, x + 14, (y0 + y1) / 2, col, F.UI(18, 700), 'left'); });
}

// ch01_kit's topicTitle, with the title shrunk to fit the frame (this title is longer than the others)
function v2title(t, t0, t1, kick, title, sub) {
  grp(window01(t, t0, t1, 0.7, 0.5), () => {
    kicker(T(kick), 640, 232, C.a);
    const tt = T(title), sz = Math.min(108, Math.floor(108 * 1160 / measure(tt, F.DISP(108))));
    text(tt, 640, 316, C.text, F.DISP(sz));
    const p = smooth(t, t0 + 0.5, 1.3), x0 = X(452), x1 = X(828);
    if (p > 0) arrow(x0, 386, x0 + (x1 - x0) * p, 386, C.star, 3);
    text(T(sub), 640, 446, C.ink2, F.UI(30, 600));
  });
}

/* ------------------------------------------------------------------ A: the line of apsides, the ellipse turning, the station */
const V2A = { a: 150, e: 0.5, w0: -25, node: -75, step: 18 };
function v2L(t) { const t1 = cue('a2', 0), s0 = S('a1'); return t < t1 ? (t - s0) / 7 : (t1 - s0) / 7 + (t - t1) / 1.15; }   // laps run so far
function v2w(t) {                                                    // where the perigee points (math deg)
  const Ls = v2L(cue('a3', 0)), steps = clamp(v2L(t) - Ls, 0, 5);
  let w = V2A.w0 + V2A.step * steps;
  if (t > cue('a4', 0)) w += 4 * (Math.min(t, cue('a4', 1)) - cue('a4', 0));
  return w + 360 * v2day(t) / 97;
}
function v2day(t) { return 97 * clamp((t - cue('a4', 1)) / 3.2); }
function sceneA(t) {
  const cx = X(400), cy = 300, a = V2A.a, e = V2A.e, w0 = V2A.w0, XR = X(960), L = v2L(t), w = v2w(t);
  const main = fadeOut(t, cue('a5', 0) - 0.4, 0.4);
  if (main > 0) grp(main, () => {
    const u = [Math.cos(w0 * D2R), -Math.sin(w0 * D2R)], c3 = cue('a3', 0), belt = fade(t, cue('a2', 1), 0.5);
    text(T('the orbit plane, face-on'), cx, 50, C.ink2, F.UI(20, 700));
    // the node line and the angle omega (stay through A; the arc follows the perigee)
    const nd = fade(t, cue('a1', 3), 0.5);
    if (nd > 0) grp(nd, () => {
      const v = [Math.cos(V2A.node * D2R), -Math.sin(V2A.node * D2R)];
      line(cx - v[0] * 205, cy - v[1] * 205, cx + v[0] * 205, cy + v[1] * 205, hx(C.muted, 'cc'), 1.6, [6, 6]);
      const wm = V2A.node + (((w - V2A.node) % 360) + 360) % 360;
      v2arc(cx, cy, 60, V2A.node, wm, C.a, 2.4);                    // the arc sits between the Earth and the perigee dots; its letter just inside it
      const am = (V2A.node + Math.min(wm, V2A.node + 40)) / 2 * D2R; text('ω', cx + 49 * Math.cos(am), cy - 49 * Math.sin(am), C.a, 'italic 400 24px "STIX Two Text"');
    });
    // before a3: the closed ellipse and the satellite retracing it
    const pre = 1 - fade(t, c3, 0.8);
    if (pre > 0) grp(pre, () => {
      v2ell(cx, cy, a, e, w0, C.a, 2.4, null, smooth(t, S('a1') + 0.2, 1.6));
      const P = v2at(cx, cy, a, e, w0, 0), Q = v2at(cx, cy, a, e, w0, Math.PI);
      grp(fade(t, cue('a1', 2), 0.5), () => { line(Q[0], Q[1], P[0], P[1], C.star, 2.4); tagPad('line of apsides', cx - u[0] * 118 + 0.423 * 26, cy - u[1] * 118 - 0.906 * 26, C.star, F.UI(17, 700)); });
      grp(fade(t, cue('a1', 0), 0.4), () => { dot(P[0], P[1], 7, C.d); circle(P[0], P[1], 7, C.text, 1.3); tagPad('perigee', P[0] + u[0] * 80, P[1] + u[1] * 80, C.d, F.UI(18, 700)); });
      grp(fade(t, cue('a1', 1), 0.4), () => { dot(Q[0], Q[1], 7, C.d); circle(Q[0], Q[1], 7, C.text, 1.3); tagPad('apogee', Q[0] - u[0] * 58, Q[1] - u[1] * 58, C.d, F.UI(18, 700)); });
      // a2: the perigee flashes each lap; the belt and its inward pulls (+ at the equatorial crossings, − over the poles)
      if (t > cue('a2', 0)) { const fr = L % 1, fl = Math.max(0, 1 - fr / 0.3); if (fl > 0) circle(P[0], P[1], 10 + 16 * (1 - fl), rgba(C.d, fl), 2.4); }
      if (belt > 0) grp(belt * (1 - fade(t, c3 + 0.3, 0.5)), () => {
        [[V2A.node, 1], [V2A.node + 180, 1], [V2A.node + 90, 0], [V2A.node - 90, 0]].forEach((q) => {
          const nu = q[0] * D2R - w0 * D2R, p = v2at(cx, cy, a, e, w0, nu), d = [cx - p[0], cy - p[1]], l = Math.hypot(d[0], d[1]), len = q[1] ? 40 : 20;
          arrow(p[0], p[1], p[0] + d[0] / l * len, p[1] + d[1] / l * len, C.b, 2.6);
          text(q[1] ? '+' : '−', p[0] - d[0] / l * 18, p[1] - d[1] / l * 18, C.b, F.UI(24, 700));
        });
      });
      if (t < c3 + 0.8) { earth(cx, cy, 40); v2belt(cx, cy, 40, belt); const s = v2pos(cx, cy, a, e, w0, L); sat(s[0], s[1], 1); }
    });
    grp(fade(t, cue('a2', 0), 0.4) * fadeOut(t, cue('a2', 1) + 0.6, 0.5), () => chip(T('a perfect sphere'), XR, 160, C.a));
    // a3: five laps, each perigee a little further; the rosette; the first and the fifth ellipse overlaid
    const Ls = v2L(c3), ra = fade(t, c3, 0.3) * fadeOut(t, S('a4'), 0.6);
    if (ra > 0) grp(ra, () => {
      const laps = Math.min(L, Ls + 5);
      rosette(cx, cy, { a: a, e: e, w0: w0 - V2A.step * Ls, step: V2A.step, laps: laps, from: Ls, keep: 1, ghost: 0.9, peri: 1, apsides: 1, earthR: 40, belt: 1 });
      grp(fade(t, cue('a3', 1), 0.5), () => v2arc(cx, cy, 238, w0, V2A.w0 + V2A.step * clamp(L - Ls, 0, 5), C.star, 2, [5, 5]));
      const ov = fade(t, cue('a3', 2), 0.3) * fadeOut(t, cue('a3', 2) + 2.6, 0.6);
      if (ov > 0) grp(ov, () => { const g = smooth(t, cue('a3', 2) + 0.2, 1.2); v2ell(cx, cy, a, e, w0 + V2A.step * 5 * g, rgba(C.star, 0.9), 3); if (g >= 1) { const P = v2at(cx, cy, a, e, w0 + V2A.step * 5, 0); circle(P[0], P[1], 14, C.star, 2); } });
    });
    grp(fade(t, cue('a3', 2) + 0.4, 0.4) * fadeOut(t, S('a4'), 0.5), () => { v2lockChip('a', X(890), 320, C.a); v2lockChip('e', X(1030), 320, C.a); });
    grp(fade(t, cue('a3', 2), 0.4) * fadeOut(t, S('a4'), 0.5), () => v2read('ω', K4.fmt(((w - V2A.node) % 360 + 360) % 360) + '°', XR, 200, C.a));
    grp(fade(t, cue('a3', 3), 0.5) * fadeOut(t, S('a4'), 0.5), () => term('apsidal rotation', XR, 460, C.a, 52, 1, smooth(t, cue('a3', 3) + 0.3, 0.8)));
    // a4: the station; one full turn in 97 days
    const g4 = fade(t, S('a4'), 0.6);
    if (g4 > 0) grp(g4, () => {
      v2ell(cx, cy, a, e, w, C.a, 2.6);
      const P = v2at(cx, cy, a, e, w, 0), Q = v2at(cx, cy, a, e, w, Math.PI);
      line(Q[0], Q[1], P[0], P[1], C.star, 2.2, [7, 5]); dot(P[0], P[1], 7, C.d); circle(P[0], P[1], 7, C.text, 1.3);
      earth(cx, cy, 40); v2belt(cx, cy, 40, 1); const s = v2pos(cx, cy, a, e, w, L); sat(s[0], s[1], 1);
      text(T('the space station'), XR, 130, C.ink2, F.UI(24, 700));
      grp(fade(t, cue('a4', 0), 0.4), () => {
        v2eqWord('Δω = +3.7°', 'a day', XR, 196, 32, C.text, C.ink2);
        v2arcArrow(cx, cy, 250, 18, 62, C.c, 3, smooth(t, cue('a4', 0) + 0.2, 0.9));
        const am = 40 * D2R; tagPad('forward', cx + 282 * Math.cos(am), cy - 282 * Math.sin(am), C.c, F.UI(18, 700));
      });
      grp(fade(t, cue('a4', 1), 0.3), () => text(uw(String(Math.floor(v2day(t))), 'days', 'ימים'), XR, 300, v2day(t) >= 97 ? C.star : C.text, F.UI(44, 700)));
      grp(fade(t, cue('a4', 1) + 3.3, 0.4), () => v2eqWord('360° / 3.7° = 97', 'days', XR, 360, 24, C.star, C.star));
    });
  });
  // a5: the two elements the oblateness keeps changing
  grp(fade(t, cue('a5', 0), 0.5), () => {
    const x1 = X(400), y = 290, G = globe(x1, y, 78, { lat0: 22, grid: 0.6 });
    orbit3d(G, 51.6, 30 - 24 * (t - cue('a5', 0)), { rho: 1.42, col: C.b, w: 2.6, node: 0.8, sat: 2 * Math.PI * (t - cue('a5', 0)) / 3 });
    line(x1, y - 150, x1, y + 150, hx(C.muted, 'aa'), 1.4, [4, 5]);
    text(T('Ω · the plane'), x1, 470, C.b, FG(28, 700));
  });
  grp(fade(t, cue('a5', 1), 0.5), () => {
    const x2 = X(880), y = 290, ww = V2A.w0 + 26 * (t - cue('a5', 1));
    v2ell(x2 + 30, y + 10, 92, 0.5, V2A.w0, rgba(C.muted, 0.6), 1.4, [5, 6]);
    v2ell(x2 + 30, y + 10, 92, 0.5, ww, C.a, 2.6);
    earth(x2 + 30, y + 10, 24); const s = v2pos(x2 + 30, y + 10, 92, 0.5, ww, (t - cue('a5', 1)) / 1.6); sat(s[0], s[1], 1);
    text(T('ω · the ellipse'), x2, 470, C.a, FG(28, 700));
  });
}

/* ------------------------------------------------------------------ B: the bracket and the critical inclination */
const V2_FO = ['Δ', 'Ω', '≈', '~−', '2.06474', '·', '10', '^14', '·', 'a', '^−3.5', '·', 'cos', ' ', 'i', '·', '(', '1', '−', 'e', '^2', ')', '^−2'];
const V2_FW = ['Δ', 'ω', '≈', '1.032', '·', '10', '^14', '·', 'a', '^−3.5', '·', '(', '4', '−', '5', '·', 'sin', '^2', ' ', 'i', ')', '·', '(', '1', '−', 'e', '^2', ')', '^−2'];
function v2box(box, i0, i1, y, up, dn, col, a) {
  const x0 = box.items[i0].x - 6, x1 = box.items[i1].x + box.items[i1].w + 6;
  grp(a, () => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; rrect(x0, y - up - 8, x1 - x0, up + dn + 16, 9); ctx.stroke(); ctx.fillStyle = rgba(col, 0.12); ctx.fill(); ctx.restore(); });
}
function v2legend(rows, x, y) {                     // [col, dash, label, alpha]: a short line and a word, in reading order from x
  rows.forEach((r, k) => grp(r[3], () => {
    const yy = y + 34 * k, x1 = x + (HE ? -40 : 40);
    line(x, yy, x1, yy, r[0], 3, r[1]); text(T(r[2]), x1 + (HE ? -12 : 12), yy + 1, r[0] === C.ink2 ? C.ink2 : r[0], F.UI(18, 700), AL('left'));
  }));
}
function sceneB(t) {
  const gw = 620, gh = 290, gx = RX(110, gw), gy = 215, XR = X(1000);
  // b1: the two book formulas, one under the other
  const b1w = fade(t, cue('b1', 0), 0.5), bx = fade(t, cue('b1', 1), 0.5), glow = bx * (0.75 + 0.25 * Math.cos(2 * Math.PI * (t - cue('b1', 1)) / 1.6));
  const bo = bigFormula(V2_FO, 640, 78, 26, rgba(C.text, 0.45), 'center', bx > 0 ? { 12: { col: C.b }, 14: { col: C.b } } : {});
  v2box(bo, 12, 14, 78, 26 * 0.85, 26 * 0.35, C.b, bx);
  if (b1w > 0) grp(b1w, () => {
    const hl = {}; if (bx > 0) for (let k = 11; k <= 20; k++) hl[k] = { col: mix(C.text, C.a, glow) };
    const bw = bigFormula(V2_FW, 640, 140, 30, C.text, 'center', hl);
    v2box(bw, 11, 20, 140, 30 * 0.85, 30 * 0.35, C.a, bx);
  });
  // the graph: the bracket against inclination
  const up = 180 * smooth(t, cue('b1', 1) + 1.0, 2.0), sl = smooth(t, cue('b2', 1), Math.max(0.4, cue('b2', 2) - cue('b2', 1)));
  const b4a = S('b4') + 0.3, b4d = Math.max(1.5, cue('b4', 1) - b4a), incAt = (tt) => 63.435 * smooth(tt, cue('b2', 1), Math.max(0.4, cue('b2', 2) - cue('b2', 1))) + (116.565 - 63.435) * lin(tt, b4a, b4d);
  const s4 = lin(t, b4a, b4d), inc = incAt(t);                     // b4: the dot walks slowly through the backward stretch to the second zero
  const dotA = fade(t, cue('b2', 0), 0.3) * fadeOut(t, cue('b4', 1), 0.4);
  const P = bracketGraph(gx, gy, gw, gh, {
    upTo: up, inc: dotA > 0.5 ? inc : null, col: up > 0.5 ? C.a : rgba(C.a, 0),
    zeros: fade(t, cue('b2', 2), 0.4), zeros2: fade(t, cue('b4', 0), 0.4), fills: fade(t, cue('b4', 1), 0.6), cos: fade(t, cue('b5', 2), 0.6),
    extra: [{ k: 0.55, col: C.ink2, a: fade(t, cue('b5', 0), 0.6) }, { k: 0.3, col: C.e, a: fade(t, cue('b5', 0) + 0.3, 0.6) }]
  });
  grp(fade(t, cue('b2', 0), 0.4) * fadeOut(t, cue('b2', 1) + 0.6, 0.4), () => {
    tagPad('4', P.X(0) + 22, P.Y(4) - 2, C.a, F.UI(20, 700));
    arrow(P.X(26), P.Y(4.22), P.X(44), P.Y(4.22), C.c, 3); text(T('forward'), P.X(47), P.Y(4.22), C.c, F.UI(18, 700), 'left');
  });
  grp(Math.max(fade(t, cue('b2', 1), 0.4) * fadeOut(t, S('b3'), 0.4), fade(t, S('b4') + 0.4, 0.4) * fadeOut(t, cue('b4', 1), 0.4)), () => v2read('i', K4.fmt(inc, 1) + '°', XR, 270, (sl >= 1 && t < S('b3')) || s4 >= 1 ? C.star : C.text));
  grp(fade(t, cue('b4', 0), 0.3), () => { const k = clamp((t - cue('b4', 0)) / 0.8); if (k < 1) circle(P.X(116.565), P.Y(0), 8 + 22 * k, rgba(C.star, 1 - k), 2.5); });
  // b4: beside the graph, an ellipse turning at the rate the bracket gives (backward between the two zeros)
  grp(fade(t, S('b4') + 0.4, 0.5) * fadeOut(t, cue('b4', 1) + 0.6, 0.5), () => {
    let th = 0; const n = 40, t1 = Math.min(t, cue('b4', 1) + 1.1); if (t1 > b4a) for (let k = 0; k < n; k++) { const tt = b4a + (t1 - b4a) * (k + 0.5) / n, si = Math.sin(incAt(tt) * D2R); th += 45 * (4 - 5 * si * si) * (t1 - b4a) / n; }
    const fx = XR + 30, fy = 445, w = 90 + th;
    v2ell(fx, fy, 70, 0.5, 90, rgba(C.muted, 0.6), 1.4, [5, 6]); v2ell(fx, fy, 70, 0.5, w, C.a, 2.6);
    const P0 = v2at(fx, fy, 70, 0.5, w, 0); dot(P0[0], P0[1], 6, C.d); circle(P0[0], P0[1], 6, C.text, 1.2); earth(fx, fy, 13);
    const sp = v2pos(fx, fy, 70, 0.5, w, (t - b4a) / 1.4); sat(sp[0], sp[1], 1);
  });
  grp(fade(t, cue('b2', 2), 0.3), () => { const k = clamp((t - cue('b2', 2)) / 0.8); if (k < 1) circle(P.X(63.435), P.Y(0), 8 + 22 * k, rgba(C.star, 1 - k), 2.5); });
  // b3: the critical inclination; an ellipse that does not turn; Molniya's apogee over the north
  grp(fade(t, cue('b3', 0), 0.5), () => text(T('critical inclination'), P.X(63.435) + 12, gy + 54, C.star, F.DISP(30), 'left'));
  const r3 = fadeOut(t, S('b4'), 0.5);
  grp(fade(t, cue('b3', 1), 0.5) * r3, () => {
    const fx = XR + 42, fy = 272, s = (t - cue('b3', 1)) / 2.2;
    text('i = 63.4°', XR, 184, C.star, FG(24, 700));
    v2ell(fx, fy, 85, 0.5, 0, C.a, 2.6);
    const P0 = v2at(fx, fy, 85, 0.5, 0, 0), Q0 = v2at(fx, fy, 85, 0.5, 0, Math.PI);
    line(Q0[0], Q0[1], P0[0], P0[1], C.star, 2, [6, 5]); dot(P0[0], P0[1], 6, C.d);
    lockIcon(fx - 64, fy - 16, 0.85, 0, C.star); earth(fx, fy, 14);
    const sp = v2pos(fx, fy, 85, 0.5, 0, s); sat(sp[0], sp[1], 1);
  });
  grp(fade(t, cue('b3', 2), 0.5) * r3, () => {
    const cx = XR, cy = 505;
    globe(cx, cy, 30, { lat0: 18, grid: 0.6 });
    const f = orbitFace({ fx: cx, fy: cy, k: 1, a: 80, e: 0.55, dir: Math.PI / 2 - 0.22, earth: false, col: C.e, w: 2.4, sat: 2 * Math.PI * (t - cue('b3', 2)) / 2.6 });
    dot(f.apo[0], f.apo[1], 6, C.e); circle(f.apo[0], f.apo[1], 6, C.text, 1.2); lockIcon(f.apo[0] + 22, f.apo[1] + 2, 0.75, 0, C.star);
    tagPad('Molniya', cx + (HE ? -92 : 92), cy - 70, C.e, F.UI(18, 700));
  });
  // b5: other altitudes and eccentricities cross zero at the same two lines; the plane keeps turning
  grp(fade(t, cue('b5', 0), 0.5), () => v2legend([[C.a, null, 'the station', 1], [C.ink2, [6, 5], 'higher orbit', 1], [C.e, [6, 5], 'Molniya', fade(t, cue('b5', 0) + 0.3, 0.5)], [C.b, null, 'the plane (Ω)', fade(t, cue('b5', 2), 0.5)]], XR - (HE ? -110 : 110), 230));
  if (t > cue('b5', 1)) { const k = ((t - cue('b5', 1)) / 1.1) % 1, al = (1 - k) * fadeOut(t, cue('b5', 2), 0.4); [63.435, 116.565].forEach((v) => circle(P.X(v), P.Y(0), 6 + 18 * k, rgba(C.star, al), 2.2)); }
  grp(fade(t, cue('b5', 2) + 0.3, 0.5), () => {
    const c = P.Y(2 * Math.cos(63.435 * D2R)); dot(P.X(63.435), c, 6, C.b); circle(P.X(63.435), c, 6, C.text, 1.2);
    dot(P.X(90), P.Y(0), 6, C.b); circle(P.X(90), P.Y(0), 6, C.text, 1.2); dot(P.X(90), P.Y(-1), 6, C.a); circle(P.X(90), P.Y(-1), 6, C.text, 1.2);
  });
  grp(fade(t, cue('b5', 2) + 0.6, 0.5), () => chip(T('no inclination zeroes both'), XR, 420, C.star));
}

/* ------------------------------------------------------------------ C: an uneven field, the Moon, the Sun and sunlight */
const V2_PATCH = [[15, -35, -1], [-25, 40, -1], [50, 55, -1], [-40, -20, 1], [30, 20, 1], [5, 70, 1]];   // lat, lon, -1 heavy / +1 light
function v2wigRho(lat, lon, amp) {
  let r = 1.3;
  V2_PATCH.forEach((q) => { const c = Math.sin(lat * D2R) * Math.sin(q[0] * D2R) + Math.cos(lat * D2R) * Math.cos(q[0] * D2R) * Math.cos((lon - q[1]) * D2R), d = Math.acos(clamp(c, -1, 1)) / D2R; r += amp * q[2] * Math.exp(-(d / 15) * (d / 15)); });
  return r;
}
function v2ringPt(G, inc, node, u, amp) {
  const i = inc * D2R, su = Math.sin(u), cu = Math.cos(u), lat = Math.asin(clamp(Math.sin(i) * su, -1, 1)) / D2R, lon = node + Math.atan2(Math.cos(i) * su, cu) / D2R;
  return G.P(lat, lon, v2wigRho(lat, lon, amp));
}
function v2pull(p, M, K) { const d = [M[0] - p[0], M[1] - p[1]], l = Math.hypot(d[0], d[1]); return [K * d[0] / (l * l * l), K * d[1] / (l * l * l)]; }
function sceneC(t) {
  const c12 = fadeOut(t, S('c3'), 0.5);
  if (c12 > 0) grp(c12, () => {
    const gx = X(330), gy = 280, G = globe(gx, gy, 104, { lat0: 20, grid: 0.6 }), inc = 52, node = 25;
    const pa = fade(t, cue('c1', 0), 0.6);
    if (pa > 0) grp(pa, () => V2_PATCH.forEach((q) => G.cap(q[0], q[1], 16, rgba(q[2] < 0 ? C.d : C.a, 0.4), rgba(q[2] < 0 ? C.d : C.a, 0.8), 1.4)));
    const amp = 0.13 * fade(t, cue('c1', 1), 0.8);
    ctx.save(); ctx.lineCap = 'round';
    for (let k = 0; k < 180; k++) {
      const p = v2ringPt(G, inc, node, 2 * Math.PI * k / 180, amp), q = v2ringPt(G, inc, node, 2 * Math.PI * (k + 1) / 180, amp);
      const al = (p.hid || q.hid) ? 0.12 : (p.z < 0 && q.z < 0) ? 0.4 : 1;
      ctx.globalAlpha = al * c12; ctx.strokeStyle = C.a; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
    }
    ctx.restore();
    const sp = v2ringPt(G, inc, node, 2 * Math.PI * (t - S('T2')) / 5, amp); if (!sp.hid) sat(sp.x, sp.y, 1);
    grp(pa, () => { const y = gy + 172; dot(gx - 70, y, 7, C.d); text(T('heavy'), gx - 58, y, C.d, F.UI(18, 700), 'left'); dot(gx + 40, y, 7, C.a); text(T('light'), gx + 52, y, C.a, F.UI(18, 700), 'left'); });
    const tx = X(900);
    grp(fade(t, cue('c1', 2), 0.5), () => {
      term('orbit breathing', tx, 120, C.a, 50, 1, smooth(t, cue('c1', 2) + 0.3, 0.8));
      if (!HE) text('periodic gravity perturbations', tx, 172, C.ink2, F.UI(22, 600));
    });
    // c2: two strip charts: periodic against cumulative
    const sw = 520, sx = RX(640, sw), s1 = fade(t, cue('c2', 0), 0.5) * (1 - 0.6 * fade(t, cue('c2', 1), 0.5)), s2 = fade(t, cue('c2', 1), 0.5);
    const strip = (y, h, title, sub, col, fn, a, upTo, shade) => grp(a, () => {
      card(sx, y, sw, h, null, 'd0'); const px0 = sx + 30, pw = sw - 60, ym = y + h / 2 + 8;
      text(T(title), HE ? sx + sw - 18 : sx + 18, y + 20, col, F.UI(20, 700), AL('left'));
      text(T(sub[0]), sx + 14, y + h - 14, C.muted, FG(16, 600), 'left');          // the plotted quantity by the left edge; time grows to the right
      text(T(sub[1]), sx + sw - 14, y + h - 14, C.muted, F.UI(15, 600), 'right');
      ctx.save(); ctx.beginPath(); ctx.rect(sx + 4, y + 34, sw - 8, h - 40); ctx.clip();
      const n = Math.round(160 * clamp(upTo)), pts = []; for (let k = 0; k <= n; k++) { const u = k / 160; pts.push([px0 + pw * u, ym - fn(u)]); }
      if (shade && pts.length > 1) { ctx.fillStyle = rgba(C.ink2, 0.2); ctx.beginPath(); ctx.moveTo(pts[0][0], ym); pts.forEach((q) => ctx.lineTo(q[0], q[1])); ctx.lineTo(pts[pts.length - 1][0], ym); ctx.closePath(); ctx.fill(); }
      line(px0, ym, px0 + pw, ym, hx(C.muted, 'aa'), 1.2, [5, 5]);
      ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath(); pts.forEach((q, k) => k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); ctx.restore();
    });
    if (s1 > 0) strip(250, 130, 'periodic', ['altitude', 'laps'], C.a, (u) => 20 * Math.sin(2 * Math.PI * 4 * u) + 8 * Math.sin(2 * Math.PI * 9 * u + 1), s1, smooth(t, cue('c2', 0), 2.0), true);
    if (s2 > 0) strip(410, 130, 'cumulative', ['Ω', 'days'], C.b, (u) => -40 + 170 * u, s2, smooth(t, cue('c2', 1), 1.6), false);
  });
  // c3-c4: the Moon pulls the satellite and the Earth; only the difference counts
  const c34 = fade(t, S('c3'), 0.5) * fadeOut(t, S('c5'), 0.5);
  if (c34 > 0) grp(c34, () => {
    const E0 = [360, 330], M = [840, 330], K = 110 * 480 * 480, r1 = 95, r2 = 190, sa = 60 * D2R;
    sunDisc(1160, 150, 26); moonIcon(M[0], M[1], 26);
    text(T('the Moon'), M[0], M[1] + 46, C.e, F.UI(18, 700)); text(T('the Sun'), 1160, 206, C.flare, F.UI(18, 700));
    circle(E0[0], E0[1], r1, rgba(C.a, 0.85), 2);
    const s1 = [E0[0] + r1 * Math.cos(sa), E0[1] - r1 * Math.sin(sa)], pS = v2pull(s1, M, K), pE = v2pull(E0, M, K), dif = fade(t, cue('c3', 2), 0.6);
    // the high ring (c4), tipping out of its plane at 'tilt'
    const hi = fade(t, cue('c4', 0), 0.5), tau = 55 * D2R * smooth(t, cue('c4', 1), 3.2), rot = -30 * D2R;
    let s2 = null;
    if (hi > 0) grp(hi, () => {
      ctx.save(); ctx.strokeStyle = rgba(C.a, 0.85); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(E0[0], E0[1], r2, r2 * Math.cos(tau), rot, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      const lx = r2 * Math.cos(sa), ly = -r2 * Math.cos(tau) * Math.sin(sa); s2 = [E0[0] + lx * Math.cos(rot) - ly * Math.sin(rot), E0[1] + lx * Math.sin(rot) + ly * Math.cos(rot)];
      const p2 = v2pull(s2, M, K), d2 = [(p2[0] - pE[0]) * 2, (p2[1] - pE[1]) * 2];
      arrow(s2[0], s2[1], s2[0] + d2[0], s2[1] + d2[1], C.e, 3); sat(s2[0], s2[1], 1);
    });
    earth(E0[0], E0[1], 46);
    grp(fade(t, cue('c3', 0), 0.4) * (1 - 0.85 * dif), () => arrow(s1[0], s1[1], s1[0] + pS[0], s1[1] + pS[1], C.e, 3));
    grp(fade(t, cue('c3', 1), 0.4) * (1 - 0.85 * dif), () => arrow(E0[0], E0[1], E0[0] + pE[0], E0[1] + pE[1], C.e, 3));
    grp(dif, () => { const d = [(pS[0] - pE[0]) * 2, (pS[1] - pE[1]) * 2]; arrow(s1[0], s1[1], s1[0] + d[0], s1[1] + d[1], C.e, 3.4); tagPad('the difference', s1[0] + d[0] + 14, s1[1] + d[1] + 18, C.e, F.UI(18, 700), 'left'); });
    sat(s1[0], s1[1], 1);
    grp(hi, () => {
      term('third-body perturbation', 800, 92, C.e, 40, 1, smooth(t, cue('c4', 0) + 0.3, 0.8));
      grp(fade(t, cue('c4', 0) + 0.5, 0.5), () => { text(T('420 km: 1 / 7,000,000 of gravity'), 800, 150, C.ink2, F.UI(20, 600)); text(T('GEO: 1 / 30,000 of gravity'), 800, 184, C.e, F.UI(20, 700)); });
    });
    // the geostationary ring edge-on, tilting year by year (drawn ten times larger)
    grp(fade(t, cue('c4', 2), 0.5), () => {
      const cx0 = 680, cy0 = 395, w = 540, h = 185, ex = 850, ey = 492, yr = 3 * clamp((t - cue('c4', 2) - 0.3) / Math.max(1.5, E('c4') - cue('c4', 2) - 1.0));
      card(cx0, cy0, w, h, null, 'e6');
      text(T('uncorrected GEO'), HE ? cx0 + w - 20 : cx0 + 20, cy0 + 22, C.ink2, F.UI(17, 700), AL('left'));
      line(ex - 150, ey, ex + 150, ey, hx(C.muted, 'cc'), 1.4, [5, 5]); text(T('equator'), ex + 156, ey, C.muted, F.UI(14, 600), 'left');
      for (let k = 1; k <= Math.floor(yr); k++) { const a = 8.5 * k * D2R; line(ex - 140 * Math.cos(a), ey + 140 * Math.sin(a), ex + 140 * Math.cos(a), ey - 140 * Math.sin(a), rgba(C.e, 0.3), 1.6); text(String(k), ex + 152 * Math.cos(a), ey - 152 * Math.sin(a), C.muted, F.SN(14)); }
      const a = 8.5 * yr * D2R; line(ex - 140 * Math.cos(a), ey + 140 * Math.sin(a), ex + 140 * Math.cos(a), ey - 140 * Math.sin(a), C.e, 3);
      earth(ex, ey, 22);
      text('i = ' + (0.85 * yr).toFixed(2) + '°', 1120, 480, C.e, FG(28, 700)); text(uw(K4.fmt(yr, 1), 'years', 'שנים'), 1120, 520, C.muted, F.UI(17, 600));
    });
  });
  // c5: sunlight pushes; solar radiation pressure does not fade with altitude
  const c5 = fade(t, S('c5'), 0.5);
  if (c5 > 0) grp(c5, () => {
    const sx = 190, sy = 300, px = 560, py = 300;
    sunDisc(sx, sy, 34);
    const ry = [222, 244, 264, 336, 356, 378];
    grp(fade(t, cue('c5', 0), 0.5), () => {
      ry.forEach((y) => { ctx.save(); ctx.strokeStyle = rgba(C.flare, 0.6); ctx.lineWidth = 2; ctx.setLineDash([10, 8]); ctx.lineDashOffset = -40 * (t - cue('c5', 0)); ctx.beginPath(); ctx.moveTo(sx + 40, sy + (y - sy) * 0.25); ctx.lineTo(px - 16, y); ctx.stroke(); ctx.restore(); });
      [230, 256, 344, 370].forEach((y) => arrow(px + 20, y, px + 58, y, C.flare, 3));
    });
    saticon(px, py, 3.2, Math.PI / 2);
    grp(fade(t, cue('c5', 1), 0.5), () => { term('solar radiation pressure', 930, 120, C.flare, 40, 1, smooth(t, cue('c5', 1) + 0.3, 0.8)); text(T('4.5 µN per m²'), 930, 176, C.flare, FG(26, 700)); });
    grp(fade(t, cue('c5', 2), 0.5), () => {
      const P = plotBox(740, 250, 420, 200, { x0: 200, x1: 36000, xlog: true, y0: 1e-8, y1: 1e-1, ylog: true }), u = smooth(t, cue('c5', 2), 1.4);
      P.frame();
      [200, 2000, 36000].forEach((v) => { line(P.X(v), 450, P.X(v), 455, C.muted, 1); text(K4.fmt(v), P.X(v), 466, C.muted, F.SN(13)); });
      text(T('altitude, km'), 950, 490, C.muted, F.UI(15, 600));
      P.curve((h) => K5.accels(h).j2, 200, 36000, 100, C.b, 2.6, null, u); P.curve((h) => K5.accels(h).srp, 200, 36000, 100, C.ink2, 2.6, null, u);
      grp(clamp(u * 2 - 1), () => { tagPad('oblateness', P.X(600), P.Y(K5.accels(600).j2) + 24, C.b, F.UI(16, 700), 'left'); tagPad('radiation pressure', P.X(1500), P.Y(K5.accels(1500).srp) - 20, C.ink2, F.UI(16, 700), 'left'); });
    });
  });
}

/* ------------------------------------------------------------------ D: who rules at which altitude */
function v2marker(t) {
  const lg = (a, b, u) => Math.pow(10, Math.log10(a) + (Math.log10(b) - Math.log10(a)) * u);
  if (t < cue('d2', 0)) return 420;
  if (t < S('d3')) return lg(420, 20200, smooth(t, cue('d2', 0), cue('d2', 2) - cue('d2', 0)));
  if (t < cue('d4', 0)) return lg(20200, 35786, smooth(t, S('d3') + 0.2, Math.max(0.5, cue('d3', 0) - S('d3') - 0.2)));
  return 800;
}
function sceneD(t) {
  const sg = HE ? -1 : 1, gr = fadeOut(t, S('d5'), 0.5);
  if (gr > 0) grp(gr, () => {
    const up = smooth(t, cue('d1', 0), 2.0), mo = 0.45 + 0.55 * fade(t, cue('d2', 1), 0.6), dr = 0.45 + 0.55 * fade(t, cue('d4', 0), 0.4);
    const jump = Math.min(1, Math.abs(t - cue('d4', 0)) / 0.25), mA = fade(t, cue('d1', 1), 0.4) * jump;
    const P = whoGraph(160, 95, 1000, 420, { upTo: up, lit: { j2: 1, moon: mo, sun: mo, srp: 0.6, drag: dr }, marker: t > cue('d1', 1) ? v2marker(t) : null, markerA: mA, sum: fade(t, cue('d3', 1), 0.5) });
    const br = (h, k1, k2, lbl, a) => v2bracket(P.X(h) + 16, P.Y(P.rel(k1, h)), P.Y(P.rel(k2, h)), lbl, C.star, a);
    br(420, 'j2', 'drag', '× thousands', fade(t, cue('d1', 2), 0.4) * fadeOut(t, cue('d2', 0), 0.3));
    br(20200, 'j2', 'moon', '× 11', fade(t, cue('d2', 2), 0.4) * fadeOut(t, S('d3') + 0.2, 0.3));
    br(800, 'moon', 'drag', '× 100', fade(t, cue('d4', 1), 0.4) * fadeOut(t, S('d5'), 0.3));
    grp(fade(t, cue('d3', 0), 0.4) * fadeOut(t, cue('d4', 0) - 0.2, 0.3), () => { const X0 = P.X(35786); circle(X0, (P.Y(P.rel('j2', 35786)) + P.Y(P.rel('moon', 35786))) / 2, 22, C.star, 2); });
    grp(fade(t, cue('d3', 1) + 0.3, 0.5) * fadeOut(t, cue('d4', 0) - 0.2, 0.3), () => tagPad('Moon + Sun', P.X(9000), P.Y(P.rel('sum', 9000)) - 22, C.e, F.UI(16, 700)));
    // d4: drag brings satellites down
    grp(fade(t, cue('d4', 2), 0.5), () => {
      const x0 = 880, y0 = 360, w = 260, h = 140, ex = 940, ey = 432, u = clamp((t - cue('d4', 2)) / 3.0);
      card(x0, y0, w, h, null, 'e6'); text(T('drag'), x0 + w - 60, y0 + 26, C.d, F.UI(20, 700));
      ctx.save(); const g = ctx.createRadialGradient(ex, ey, 20, ex, ey, 30); g.addColorStop(0, rgba(C.d, 0.4)); g.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, 30, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
      earth(ex, ey, 20);
      const n = Math.round(200 * u), pts = []; for (let k = 0; k <= n; k++) { const s = k / 200, r = 58 - 32 * s, an = 2 * Math.PI * 3 * s; pts.push([ex + r * Math.cos(an), ey - r * 0.55 * Math.sin(an)]); }
      if (pts.length > 1) { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach((q, k) => k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); ctx.restore(); const q = pts[pts.length - 1]; sat(q[0], q[1], 1); }
    });
  });
  // d5: the Moon's pull changes direction and cancels; drag always acts against the motion
  const d5 = fade(t, S('d5') + 0.2, 0.5);
  if (d5 > 0) grp(d5, () => {
    const cy = 300, R = 105, th = 2 * Math.PI * (t - S('d5')) / 1.8;
    const ring = (cx, title, col) => {
      card(cx - 220, 110, 440, 400, null, 'd8'); text(T(title), cx, 142, col, F.UI(24, 700));
      circle(cx, cy, R, rgba(C.a, 0.7), 2); earth(cx, cy, 26); sat(cx + R * Math.cos(th), cy - R * Math.sin(th), 1);
    };
    const c1 = X(390), c2 = X(890);
    ring(c1, 'the Moon', C.e); moonIcon(c1 + 175, 175, 14);
    grp(fade(t, cue('d5', 0), 0.5), () => {
      for (let k = 0; k < 8; k++) {
        const a = (k * 45 + 22.5) * D2R, p = [c1 + R * Math.cos(a), cy - R * Math.sin(a)], tg = [-Math.sin(a), -Math.cos(a)], L = 34 * Math.sin(2 * a);
        arrow(p[0], p[1], p[0] + tg[0] * L, p[1] + tg[1] * L, C.e, 2.6);
      }
    });
    grp(fade(t, cue('d5', 1), 0.3), () => {
      const k = smooth(t, cue('d5', 1) + 0.1, 1.0), L = 70 * (1 - k);
      const ax = c1 - sg * 35;                                        // the sum, then the word, in reading order
      if (L > 4) arrow(ax - L / 2, 460, ax + L / 2, 460, C.e, 3); else dot(ax, 460, 6, C.e);
      text(T('cancels'), c1 + sg * 50, 460, C.e, F.UI(20, 700), AL('left'));
    });
    ring(c2, 'drag', C.d);
    grp(fade(t, cue('d5', 2), 0.5), () => {
      for (let k = 0; k < 8; k++) { const a = (k * 45 + 22.5) * D2R, p = [c2 + R * Math.cos(a), cy - R * Math.sin(a)], tg = [-Math.sin(a), -Math.cos(a)]; arrow(p[0], p[1], p[0] - tg[0] * 30, p[1] - tg[1] * 30, C.d, 2.6); }
    });
    grp(fade(t, cue('d5', 3), 0.4), () => {
      const bx = c2 + sg * 172, lost = Math.min(5, 1 + Math.floor((t - cue('d5', 3)) / 1.8));
      text(T('energy'), bx, 214, C.ink2, F.UI(16, 700));
      for (let k = 0; k < 6; k++) { const y = 360 - k * 24, on = k < 6 - lost; ctx.save(); rrect(bx - 16, y - 9, 32, 19, 4); ctx.fillStyle = on ? rgba(C.c, 0.85) : rgba(C.muted, 0.2); ctx.fill(); ctx.restore(); }
      text(T('adds up'), bx, 400, C.d, F.UI(18, 700));
    });
  });
}

/* ------------------------------------------------------------------ E: three things to take away; the next topic */
function sceneE(t) {
  const sg = HE ? -1 : 1;
  takeaways(t, S('e1'), cue('e4', 0), [
    (x, y) => {
      rosette(x + sg * 46, y, { a: 24, e: 0.45, w0: 10, step: 40, laps: 4, from: 0, keep: 4, earthR: 7, lw: 1.6, sat: false });
      itemText('Ω and ω change; size, shape and tilt are kept', x + sg * 104, y, C.text, 26);
    },
    (x, y) => {
      const bx = HE ? x - 90 : x + 6, w = 84, h = 52, ys = (v) => y + h / 2 - (v + 1.4) / 5.6 * h, xs = (i) => bx + w * i / 180;
      line(bx, ys(0), bx + w, ys(0), rgba('#ffffff', 0.35), 1.2);
      ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2.2; ctx.beginPath(); for (let i = 0; i <= 180; i += 3) { const s = Math.sin(i * D2R), v = 4 - 5 * s * s; i ? ctx.lineTo(xs(i), ys(v)) : ctx.moveTo(xs(i), ys(v)); } ctx.stroke(); ctx.restore();
      [63.435, 116.565].forEach((i) => line(xs(i), y - h / 2, xs(i), y + h / 2, hx(C.star, 'cc'), 1.4, [4, 3]));
      itemText('63.4° (and 116.6°)', x + sg * 104, y, C.text, 26);
    },
    (x, y) => {
      const bx = HE ? x - 90 : x + 6, P = plotBox(bx, y - 26, 84, 52, { x0: 200, x1: 40000, xlog: true, y0: 1e-13, y1: 1e-2, ylog: true }), rel = (k, h) => { const A = K5.accels(h); return A[k] / A.g; };
      const lo = fade(t, cue('e3', 0), 0.4), hi = fade(t, cue('e3', 1), 0.4);
      [['j2', C.b], ['moon', C.e], ['sun', C.flare], ['drag', C.d]].forEach((r) => P.curve((h) => rel(r[0], h), 200, 40000, 60, rgba(r[1], 0.3), 1.6));
      grp(lo, () => { P.curve((h) => rel('j2', h), 200, 2000, 30, C.b, 2.4); P.curve((h) => rel('drag', h), 200, 2000, 30, C.d, 2.4); });
      grp(hi, () => { P.curve((h) => rel('moon', h), 5000, 40000, 30, C.e, 2.4); P.curve((h) => rel('sun', h), 5000, 40000, 30, C.flare, 2.4); });
      const w1 = itemText('low: oblateness, drag', x + sg * 104, y, C.text, 26);
      grp(hi, () => itemText('high: the Moon, the Sun, sunlight', x + sg * (104 + w1 + 26), y, C.text, 26));
    }
  ], [cue('e1', 0), cue('e2', 0), cue('e3', 0)]);
  // e4: gravity turns and tilts the orbit; only drag lowers it
  const e4 = fade(t, cue('e4', 0), 0.4) * fadeOut(t, cue('e5', 0) - 0.3, 0.4);
  if (e4 > 0) grp(e4, () => {
    const xs = [X(330), 640, X(950)], gy = 250, ty = 380;
    grp(fade(t, cue('e4', 0), 0.4), () => { const G = globe(xs[0], gy, 52, { lat0: 22, grid: 0.6 }); orbit3d(G, 51.6, 30 - 30 * (t - cue('e4', 0)), { rho: 1.5, col: C.b, w: 2.6 }); text(T('turn'), xs[0], ty, C.b, F.UI(36, 700)); });
    grp(fade(t, cue('e4', 1), 0.4), () => { const G = globe(xs[1], gy, 52, { lat0: 22, grid: 0.6 }); orbit3d(G, 30 + 22 * Math.sin(1.6 * (t - cue('e4', 1))), 20, { rho: 1.5, col: C.e, w: 2.6 }); text(T('tilt'), xs[1], ty, C.e, F.UI(36, 700)); });
    grp(fade(t, cue('e4', 2), 0.4), () => {
      const ex = xs[2], u = clamp((t - cue('e4', 2)) / 2.5); earth(ex, gy, 40);
      const pts = []; for (let k = 0; k <= Math.round(200 * u); k++) { const s = k / 200, r = 92 - 44 * s, an = 2 * Math.PI * 2.5 * s; pts.push([ex + r * Math.cos(an), gy - r * 0.5 * Math.sin(an)]); }
      if (pts.length > 1) { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2.4; ctx.beginPath(); pts.forEach((q, k) => k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); ctx.restore(); const q = pts[pts.length - 1]; sat(q[0], q[1], 1); }
      text(T('lower'), ex, ty, C.d, F.UI(36, 700));
    });
    grp(fade(t, cue('e4', 1) + 0.3, 0.4), () => { const xa = Math.min(xs[0], xs[1]) - 50, xb = Math.max(xs[0], xs[1]) + 50; line(xa, 428, xb, 428, C.ink2, 1.6); line(xa, 420, xa, 428, C.ink2, 1.6); line(xb, 420, xb, 428, C.ink2, 1.6); text(T('gravity'), (xa + xb) / 2, 452, C.ink2, F.UI(22, 700)); });
    grp(fade(t, cue('e4', 2) + 0.3, 0.4), () => tagPad('drag only', xs[2], 452, C.d, F.UI(22, 700)));
  });
  // e5: the next topic: a low satellite sinking into the air
  grp(fade(t, cue('e5', 0), 0.5), () => {
    const ex = 640, ey = 250, R = 92, u = clamp((t - cue('e5', 0)) / Math.max(0.8, cue('e5', 1) - cue('e5', 0)));
    ctx.save(); const g = ctx.createRadialGradient(ex, ey, R, ex, ey, R + 18); g.addColorStop(0, rgba(C.d, 0.45)); g.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(ex, ey, R + 18, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
    globe(ex, ey, R, { lat0: 22, grid: 0.6 });
    const pts = []; for (let k = 0; k <= Math.round(240 * u); k++) { const s = k / 240, r = 172 - 64 * s, an = Math.PI * 0.9 + 2 * Math.PI * 1.6 * s; pts.push([ex + r * Math.cos(an), ey - r * 0.42 * Math.sin(an)]); }
    if (pts.length > 1) { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2.4; ctx.beginPath(); pts.forEach((q, k) => k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); ctx.restore(); const q = pts[pts.length - 1]; sat(q[0], q[1], 1);
      grp(fade(t, cue('e5', 1), 0.4), () => qMark(q[0] + 26, q[1] - 30, 54, C.star)); }
  });
  nextUp(t, cue('e5', 0), 'Topic 3', 'Atmospheric drag and orbital decay', 486);
}

const VIDEO = makeVideo({
  init() {
    k5Fonts();
    TAGS.push([S('a1'), cue('a5', 0), ['exaggerated']]);
    TAGS.push([cue('b3', 2), S('b4'), ['schematic']]);
    TAGS.push([cue('c1', 0), S('c3'), ['schematic', 'exaggerated'], [null, cue('c1', 1)]]);
    TAGS.push([S('c3'), S('c5'), ['not to scale', 'exaggerated'], [null, cue('c4', 2)]]);
    TAGS.push([S('c5'), S('T3'), ['not to scale']]);
  },
  scenes(t) {
    v2title(t, 0, S('a1') + 0.2, 'Chapter 5 · Topic 2 · Summary', 'Apsidal rotation and more perturbations', 'What else changes in the orbit, and who is responsible at each altitude?');
    if (t > S('a1') - 0.1 && t < S('T1') + 0.7) grp(fade(t, S('a1'), 0.5) * fadeOut(t, S('T1'), 0.5), () => sceneA(t));
    if (t > S('T1') && t < S('T2') + 0.7) grp(fade(t, S('T1') + 0.1, 0.5) * fadeOut(t, S('T2'), 0.5), () => sceneB(t));
    if (t > S('T2') && t < S('T3') + 0.7) grp(fade(t, S('T2') + 0.1, 0.5) * fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t > S('T3') && t < S('T4') + 0.7) grp(fade(t, S('T3') + 0.1, 0.5) * fadeOut(t, S('T4'), 0.5), () => sceneD(t));
    if (t > S('T4')) sceneE(t);
  }
});
window.VIDEO = VIDEO;
