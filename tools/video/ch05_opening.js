/* Chapter 5 opening video ("why doesn't an orbit stay put?"): the scenes, on core.js, ch01_kit.js and ch05_kit.js.
   Storyboard: courses/apollo/chapters/05-perturbations-and-maneuvers/videos/plan.md (ch05_opening). Times come only from the
   timeline's rows and cue words (S, E, at, cue). Bilingual: every word through T(), the Hebrew in the block below; reading-order
   layouts mirrored with X(); the globe, the orbits and the small graph are not mirrored. Names of this file start with o5. */
'use strict';
Object.assign(DICT, {
  'Chapter 5 · Perturbations and maneuvers': 'פרק 5 · הפרעות מסלול ותמרונים', 'February 2022': 'פברואר 2022',
  'Altitude': 'גובה', '210 km': '210 ק״מ', 'satellites': 'לוויינים', 'lost': 'אבדו', 'One day later': 'יום אחרי', 'Drag': 'גרר',
  'tens of percent': 'עשרות אחוזים', 'the planned orbit': 'המסלול המתוכנן', 'six numbers': 'שישה מספרים', 'lap': 'הקפה',
  'no air': 'אין אוויר', 'no Sun, no Moon': 'בלי שמש וירח', 'a flattened Earth': 'כדור ארץ פחוס', 'thin air, high up': 'אוויר דליל, גבוה',
  'a little': 'קצת', 'adds up': 'מצטבר', 'The space station': 'תחנת החלל', "The station's plane": 'המישור של התחנה',
  '−70 m a day': ltr('−70') + ' מ׳ ביום', '2 km a month': '2 ק״מ בחודש', '73 days': '73 ימים', 'the plane turns': 'המישור מסתובב', '5° a day': ltr('5°') + ' ביום',
  'A geostationary satellite': 'לוויין גאוסטציונרי', 'just to stay in place': 'רק כדי להישאר במקום',
  'Who moves the orbits?': 'מי מזיז את המסלולים?', 'And what does it cost to put them back?': 'וכמה עולה להחזיר אותם?',
  'orbital perturbations': 'הפרעות מסלול', 'what it does': 'מה היא עושה', 'how fast': 'כמה מהר', 'at which altitude': 'באיזה גובה',
  "Who turns the orbit's plane?": 'מי מסובב את מישור המסלול?',
  'What else changes, and who is responsible at each altitude?': 'מה עוד משתנה במסלול, ומי אחראי לזה בכל גובה?',
  'Why does a low satellite lose altitude, and when does it fall?': 'למה לוויין נמוך מאבד גובה, ומתי הוא נופל?',
  'How do you move a satellite from orbit to orbit, and what does it cost?': 'איך מעבירים לוויין ממסלול למסלול, וכמה זה עולה?',
  'How much fuel to stay in place, and what then?': 'כמה דלק צריך כדי להישאר במקום, ומה עושים כשהוא נגמר?',
  'How do you make the perturbations work for us?': 'איך גורמים להפרעות לעבוד בשבילנו?',
  'By the end of the chapter': 'בסוף הפרק', 'a day': 'ביום', 'days? years?': 'ימים? שנים?', 'end of life': 'סוף החיים',
  'kept by the perturbations': 'ההפרעות שומרות עליו', 'a life plan': 'תוכנית חיים', 'first orbit': 'מסלול ראשון', 'keeping': 'תחזוקה',
  'fuel budget': 'תקציב דלק', 'disposal': 'פינוי', 'chapter 1': 'פרק 1', 'chapter 2': 'פרק 2', 'chapter 3': 'פרק 3', 'chapter 4': 'פרק 4',
  'worked example': 'דוגמה פתורה', 'for those who want': 'למי שרוצה', 'Topic 1': 'נושא 1',
  "The Earth's oblateness and nodal precession": 'פחיסות כדור הארץ ופרצסיה של קו הצמתים'
});

/* ------------------------------------------------------------------ shared bits of this video */
const o5km = (n) => HE ? n + ' ק״מ' : n + ' km';
// a point of an orbit ring on a globe (the projection of orbit3d), u the argument of latitude in radians
function o5pt(G, inc, node, rho, u) { const i = inc * D2R, su = Math.sin(u), cu = Math.cos(u); return G.P(Math.asin(clamp(Math.sin(i) * su, -1, 1)) / D2R, node + Math.atan2(Math.cos(i) * su, cu) / D2R, rho); }
const o5vis = (a, b) => (a.hid || b.hid) ? 0.12 : (a.z < 0 && b.z < 0) ? 0.4 : 1;
// a ring as a polyline with the far half dimmed; w width, col colour
function o5ring(G, inc, node, rho, col, w, alpha) {
  const n = 120; let prev = o5pt(G, inc, node, rho, 0);
  grp(alpha === undefined ? 1 : alpha, () => { for (let k = 1; k <= n; k++) { const p = o5pt(G, inc, node, rho, 2 * Math.PI * k / n); ctx.save(); ctx.globalAlpha *= o5vis(prev, p); line(prev.x, prev.y, p.x, p.y, col, w); ctx.restore(); prev = p; } });
}
// the orbit as a rail: two rings and sleepers (C.b)
function o5rail(G, inc, node, rho, a, sleepers) {
  grp(a, () => {
    o5ring(G, inc, node, rho - 0.045, C.b, 2.2); o5ring(G, inc, node, rho + 0.045, C.b, 2.2);
    if (sleepers > 0) grp(sleepers, () => { for (let k = 0; k < 60; k++) { const u = 2 * Math.PI * k / 60, p = o5pt(G, inc, node, rho - 0.075, u), q = o5pt(G, inc, node, rho + 0.075, u); ctx.save(); ctx.globalAlpha *= o5vis(p, q) * 0.85; line(p.x, p.y, q.x, q.y, hx(C.b, 'cc'), 2.4); ctx.restore(); } });
  });
}
// a small chip with a symbol (Greek in STIX)
function o5sym(s, x, y, col, sc) { sc = sc || 1; const w = 58 * sc, h = 38 * sc; ctx.save(); rrect(x - w / 2, y - h / 2, w, h, 10 * sc); ctx.fillStyle = hx(C.panel, 'ee'); ctx.fill(); ctx.strokeStyle = hx(col, '99'); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); text(s, x, y + 1, col, 'italic 400 ' + Math.round(26 * sc) + 'px "STIX Two Text"'); }
const O5_ELEM = ['a', 'e', 'i', 'Ω', 'ω', 'ν'];
// an equation (always left to right) and a word after it in reading order, centred on (x, y)
function o5eqWord(eq, word, x, y, size, colEq, colWord) {
  const fe = FG(size, 700), fw = F.UI(size, 600), w1 = measure(eq, fe), wd = T(word), w2 = measure(wd, fw), gap = size * 0.35, w = w1 + gap + w2, x0 = x - w / 2;
  if (HE) { text(wd, x0, y, colWord || C.ink2, fw, 'left'); text(eq, x0 + w2 + gap, y, colEq || C.text, fe, 'left'); }
  else { text(eq, x0, y, colEq || C.text, fe, 'left'); text(wd, x0 + w1 + gap, y, colWord || C.ink2, fw, 'left'); }
}

/* ------------------------------------------------------------------ A: 49 satellites, 38 lost */
const O5_R0 = 3000, O5_CY = 3500;                                   // the limb: a circle of 3,000 px whose top is at y = 500; 1 px = 1 km of altitude
const o5arcY = (x, h) => { const r = O5_R0 + h, dx = x - 640; return O5_CY - Math.sqrt(r * r - dx * dx); };
const O5_SURV = (i) => (i * 7) % 49 < 11;                           // 11 of the 49 survive
function o5limb(t, dy) {
  ctx.save(); ctx.translate(0, dy);
  const g = ctx.createRadialGradient(640, O5_CY, O5_R0 - 200, 640, O5_CY, O5_R0); g.addColorStop(0, C.panel); g.addColorStop(1, mix(C.panel, C.a, 0.12));
  ctx.beginPath(); ctx.arc(640, O5_CY, O5_R0, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = hx(C.muted, 'cc'); ctx.lineWidth = 1.6; ctx.stroke();
  ctx.beginPath(); ctx.arc(640, O5_CY, O5_R0 + 6, 0, 2 * Math.PI); ctx.strokeStyle = rgba(C.ice, 0.18); ctx.lineWidth = 3; ctx.stroke();
  ctx.restore();
}
function o5air(top, alpha) {                                        // thin air above the limb, densest at the ground
  const g = ctx.createRadialGradient(640, O5_CY, O5_R0, 640, O5_CY, O5_R0 + top);
  g.addColorStop(0, rgba(C.d, alpha)); g.addColorStop(0.45, rgba(C.d, alpha * 0.35)); g.addColorStop(1, rgba(C.d, 0));
  ctx.save(); ctx.beginPath(); ctx.arc(640, O5_CY, O5_R0 + top, 0, 2 * Math.PI); ctx.arc(640, O5_CY, O5_R0, 0, 2 * Math.PI, true); ctx.fillStyle = g; ctx.fill(); ctx.restore();
}
function o5arcLine(h, u0, u1, col, w, dash, p) {                    // an altitude arc from reading-order u0 to u1 (English x), drawn to share p
  const n = 60, m = Math.round(n * (p === undefined ? 1 : clamp(p))); if (m < 1) return;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; if (dash) ctx.setLineDash(dash); ctx.beginPath();
  for (let k = 0; k <= m; k++) { const x = X(u0 + (u1 - u0) * k / n), y = o5arcY(x, typeof h === 'function' ? h(k / n) : h); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
}
function sceneHook(t) {
  const sg = HE ? -1 : 1;
  const rise = 1 - eo3(clamp(t / 1.1));
  o5limb(t, 140 * rise);
  // the thin air (from a1), swelling at 'heated'
  const heat = smooth(t, cue('a1', 1), 1.6), airA = fade(t, S('a1'), 0.6);
  if (airA > 0) grp(airA, () => o5air(150 + 140 * heat, 0.3 + 0.25 * heat));
  // kicker, then the date chip; 'One day later' replaces it
  grp(fade(t, 0.25, 0.5) * fadeOut(t, S('a1'), 0.4), () => kicker(T('Chapter 5 · Perturbations and maneuvers'), 640, 44, C.a));
  grp(fade(t, S('s1') + 0.2, 0.4) * fadeOut(t, S('a1'), 0.3), () => chip(T('February 2022'), 640, 100, C.star));
  grp(fade(t, S('a1') + 0.2, 0.4) * fadeOut(t, S('a3'), 0.4), () => chip(T('One day later'), 640, 100, C.star));
  // the altitude scale at the reading-order start
  const sc = fade(t, cue('s1', 1), 0.5), xs = X(110);
  if (sc > 0) grp(sc, () => {
    const y0 = o5arcY(xs, 0), y4 = o5arcY(xs, 420);
    line(xs, y0, xs, y4 - 10, C.ink2, 2);
    [0, 210, 420].forEach((h) => { const y = o5arcY(xs, h); line(xs - 7, y, xs + 7, y, C.ink2, 2); text(h ? o5km(h) : '0', xs - sg * 12, y, C.ink2, F.SN(15), AL('right')); });
    saticon(xs + sg * 34, y4, 0.8, 0, C.muted);
  });
  // the planned orbit: a dashed arc at 210 km
  const pl = fade(t, cue('s1', 1), 0.6);
  if (pl > 0) o5arcLine(210, 140, 1240, rgba(C.a, 0.75 * pl), 1.8, [8, 7], smooth(t, cue('s1', 1), 1.0));
  // readouts: altitude, then the counter
  grp(fade(t, cue('s1', 1) + 0.3, 0.4) * fadeOut(t, S('a3'), 0.4), () => readout(T('Altitude'), T('210 km'), X(310), 196, C.a));
  const arrive = smooth(t, cue('s1', 0), 1.5), lostK = fade(t, cue('a2', 1), 0.5);
  grp(fade(t, cue('s1', 0), 0.3) * fadeOut(t, S('a3'), 0.4), () => {
    if (lostK < 0.5) readout(T('satellites'), String(Math.round(49 * arrive)), X(510), 196, C.a, 176);
    else readout(T('lost'), '38 / 49', X(510), 196, C.d, 176);
  });
  // the train of 49 satellites, in reading order
  const tc1 = cue('a2', 1), tc2 = cue('a2', 2), jump = smooth(t, cue('a2', 0), 0.5);
  for (let i = 0; i < 49; i++) {
    const u0 = 330 + i * 13 + 6 * Math.max(0, t - cue('s1', 0)) - 720 * (1 - arrive);
    if (t < cue('s1', 0)) break;
    const surv = O5_SURV(i);
    let h = 210, col = C.a, trail = 0, alive = 1;
    if (surv) h = 210 + Math.min(26, 4 * Math.max(0, t - tc1));
    else if (t > tc1) {
      col = mix(C.a, C.d, lostK);
      const s1 = Math.min(t, tc2) - tc1, dive = smooth(t, tc2 + (i % 5) * 0.12, 1.4);
      h = 210 - 9 * s1 - 130 * dive; trail = dive; alive = 1 - smooth(t, tc2 + 1.3 + (i % 5) * 0.12, 0.5);
    }
    if (u0 < 150 || alive <= 0) continue;
    const x = X(u0), y = o5arcY(x, h);
    grp(alive, () => {
      if (trail > 0.05) { const xb = X(u0 - 34 * trail), yb = o5arcY(xb, h + 26 * trail); line(xb, yb, x, y, rgba(C.starHot, 0.75 * trail), 2.2); dot(x, y, 4.5, mix(col, C.starHot, trail)); }
      else dot(x, y, 3.6, col);
      if (jump > 0 && t < tc2 + 0.5) arrowP(x - sg * 4, y, x - sg * 15, y, jump, rgba(C.d, 0.85 * fadeOut(t, tc2, 0.5)), 1.4);
    });
  }
  // the Sun and its storm front
  const sun = pop(t, cue('a1', 0), 0.5);
  if (sun.on) grp(sun.a * fadeOut(t, S('a3') + 1, 0.6), () => {
    const sx = X(1160), sy = 112, fl = Math.exp(-Math.pow((t - cue('a1', 0) - 0.4) / 0.5, 2));
    if (fl > 0.01) { const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, 90); g.addColorStop(0, rgba(C.flare, 0.6 * fl)); g.addColorStop(1, rgba(C.flare, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, 90, 0, 2 * Math.PI); ctx.fill(); }
    sunDisc(sx, sy, 30 * sun.s * (1 + 0.25 * fl));
    const fr = lin(t, cue('a1', 0) + 0.2, 1.6);
    if (fr > 0 && fr < 1) { ctx.save(); ctx.strokeStyle = rgba(C.flare, 0.35 * (1 - fr)); ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(sx, sy, 60 + 1250 * fr, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); }
  });
  // the drag gauge (a2)
  grp(fade(t, S('a2'), 0.4) * fadeOut(t, S('a3'), 0.4), () => {
    const gx = X(800), gw = 230, x0 = HE ? gx + gw / 2 : gx - gw / 2, lv = 0.38 + 0.2 * jump;
    card(gx - gw / 2 - 16, 150, gw + 32, 100, null, 'e0');
    text(T('Drag'), gx, 172, C.d, F.UI(18, 700));
    ctx.save(); rrect(gx - gw / 2, 192, gw, 18, 9); ctx.fillStyle = rgba(C.bg2, 0.9); ctx.fill(); ctx.restore();
    ctx.save(); ctx.fillStyle = C.d; if (HE) rrect(x0 - gw * lv, 192, gw * lv, 18, 9); else rrect(x0, 192, gw * lv, 18, 9); ctx.fill(); ctx.restore();
    if (jump > 0) { const xm = x0 + sg * gw * 0.38; line(xm, 186, xm, 216, C.text, 1.5, [3, 3]); grp(jump, () => text(T('tens of percent'), gx, 232, C.d, F.UI(16, 700))); }
  });
  // nobody shot at them, nothing broke (a3)
  const g1 = pop(t, cue('a3', 0), 0.4), g2 = pop(t, cue('a3', 1), 0.4);
  if (g1.on) grp(g1.a * fadeOut(t, E('a3'), 0.4), () => { crosshairIcon(X(800), 196, 1.25, C.ink2); strike(X(800) - 30, 166, X(800) + 30, 226, smooth(t, cue('a3', 0) + 0.3, 0.4), C.d); });
  if (g2.on) grp(g2.a * fadeOut(t, E('a3'), 0.4), () => { wrenchIcon(X(940), 196, 1.25, C.ink2); strike(X(940) - 30, 166, X(940) + 30, 226, smooth(t, cue('a3', 1) + 0.3, 0.4), C.d); });
  // the planned orbit named, and the real path sagging away from it
  const pa = fade(t, cue('a3', 2), 0.4);
  if (pa > 0) {
    grp(pa, () => tagPad('the planned orbit', X(290), o5arcY(X(290), 210) - 24, C.a, F.UI(18, 700)));
    o5arcLine((f) => 210 - 160 * Math.pow(f, 2.2), 300, 1180, C.d, 3, null, smooth(t, cue('a3', 2) + 0.2, 1.6));
  }
}

/* ------------------------------------------------------------------ B: an orbit is not a rail */
const O5_B = { cx: 640, cy: 240, R: 108, inc: 50, node: 25, rho: 1.5 };
// the three cards of b2 / b3: glyph drawers, (x, y) the glyph's centre, s scale, f 0 (the ideal) .. 1 (the real thing)
function o5gSphere(x, y, s, f) {
  if (f < 0.5) { circle(x, y, 40 * s, C.a, 2.6); return; }
  const k = (f - 0.5) * 2;
  ctx.save(); ctx.translate(x, y); ctx.scale(1 + 0.16 * k, 1 - 0.16 * k); earth(0, 0, 40 * s); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, 40 * s * (1 + 0.16 * k), 9 * s, 0, 0, 2 * Math.PI); ctx.fillStyle = rgba(C.b, 0.55 * k); ctx.fill(); ctx.strokeStyle = rgba(C.b, 0.9 * k); ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
}
function o5gAir(x, y, s, f) {
  const w = 120 * s, h = 82 * s, x0 = x - w / 2, y0 = y - h / 2;
  if (f >= 0.5) { const k = (f - 0.5) * 2, g = ctx.createLinearGradient(0, y0 + h, 0, y0); g.addColorStop(0, rgba(C.d, 0.6 * k)); g.addColorStop(0.75, rgba(C.d, 0.12 * k)); g.addColorStop(1, rgba(C.d, 0.03 * k)); ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
    line(x0 + 8 * s, y0 + h * 0.38, x0 + w - 8 * s, y0 + h * 0.38, hx(C.a, 'cc'), 1.6, [5, 4]); dot(x + 22 * s, y0 + h * 0.38, 4 * s, C.star); }
  ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.6; ctx.strokeRect(x0, y0, w, h); ctx.restore();
  ctx.fillStyle = C.panel; ctx.fillRect(x0, y0 + h - 6 * s, w, 6 * s);
}
function o5gSky(x, y, s, f) {
  const w = 120 * s, h = 82 * s, x0 = x - w / 2, y0 = y - h / 2;
  ctx.save(); ctx.fillStyle = rgba(C.skySunk, 0.9); ctx.fillRect(x0, y0, w, h); ctx.strokeStyle = C.muted; ctx.lineWidth = 1.6; ctx.strokeRect(x0, y0, w, h); ctx.restore();
  [[0.2, 0.3], [0.7, 0.2], [0.45, 0.75], [0.85, 0.65]].forEach((p) => dot(x0 + w * p[0], y0 + h * p[1], 1.1, rgba('#ffffff', 0.6)));
  if (f >= 0.5) {
    const k = (f - 0.5) * 2, st = [x, y + 20 * s], mo = [x0 + 20 * s, y0 + 22 * s], su = [x0 + w - 20 * s, y0 + 22 * s];
    grp(k, () => {
      moonIcon(mo[0], mo[1], 11 * s); sunDisc(su[0], su[1], 11 * s);
      arrowP(st[0], st[1], st[0] + (mo[0] - st[0]) * 0.55, st[1] + (mo[1] - st[1]) * 0.55, k, C.e, 2.2);
      arrowP(st[0], st[1], st[0] + (su[0] - st[0]) * 0.55, st[1] + (su[1] - st[1]) * 0.55, k, C.flare, 2.2);
      dot(st[0], st[1], 4 * s, C.star);
    });
  }
}
const O5_CARDS = [[o5gSphere, 'a perfect sphere', 'a flattened Earth'], [o5gAir, 'no air', 'thin air, high up'], [o5gSky, 'no Sun, no Moon', 'the Sun and the Moon']];
function o5card(k, cx, y0, w, h, f, scale) {                         // one of the three cards; f 0..1 flips it (the label changes at the middle)
  const sx = Math.abs(Math.cos(Math.PI * clamp(f))), real = f >= 0.5 ? 1 : 0;
  ctx.save(); ctx.translate(cx, 0); ctx.scale(Math.max(0.02, sx), 1); ctx.translate(-cx, 0);
  card(cx - w / 2, y0, w, h, real ? hx(C.d, '88') : null, 'e6');
  O5_CARDS[k][0](cx, y0 + h * 0.42, scale, real ? 1 : 0);
  text(T(O5_CARDS[k][real ? 2 : 1]), cx, y0 + h - 24 * scale, real ? C.text : C.ink2, F.UI(Math.round(19 * scale), 700));
  ctx.restore();
}
function sceneRail(t) {
  const B = O5_B, sg = HE ? -1 : 1;
  // T2: the globe moves into the middle card and shrinks
  const mv = eio3(lin(t, S('T2'), DD('T2') + 0.2));
  const cy = mixN(B.cy, 262, mv), R = mixN(B.R, 70, mv);
  const G = globe(B.cx, cy, R, { lat0: 20 });
  const lapT = 1.7, t3 = cue('b1', 3), tl = cue('b4', 0);
  // node: steady until 'little' (b4), then 3° a lap westward (exaggerated)
  const lapsDrift = Math.max(0, t - tl) / lapT, node = B.node - 3 * lapsDrift;
  const railA = smooth(t, cue('b1', 0), 0.6) * (1 - smooth(t, S('b4'), 0.8)), sleep = 1 - smooth(t, S('b4'), 0.8);
  // trail of earlier laps (b4)
  if (t > tl) { const nl = Math.floor(lapsDrift); for (let k = Math.max(0, nl - 6); k <= nl; k++) o5ring(G, B.inc, B.node - 3 * k, B.rho, C.b, 1.4, 0.18 + 0.5 * (1 - (nl - k) / 7)); }
  o5ring(G, B.inc, node, B.rho, C.b, 2.4, 1 - railA * 0.85);
  if (railA > 0) o5rail(G, B.inc, node, B.rho, railA, sleep);
  // the ellipse glows once ('ellipse')
  const gl = Math.exp(-Math.pow((t - cue('b1', 2) - 0.35) / 0.3, 2));
  if (gl > 0.02) o5ring(G, B.inc, node, B.rho, rgba(C.starHot, 0.7 * gl), 7);
  // the satellite laps on the line ('repeats')
  if (t > t3) { const u = 2 * Math.PI * (t - t3) / lapT, p = o5pt(G, B.inc, node, B.rho, u); if (!p.hid) sat(p.x, p.y, 1); }
  // lap counter
  grp(fade(t, t3, 0.3) * fadeOut(t, S('b2'), 0.4), () => {
    const n = 1 + Math.floor(Math.max(0, t - t3) / lapT), x = X(360);
    text(T('lap'), x, 210, C.muted, F.UI(18, 600)); text(String(n), x, 252, C.star, F.SN(46));
  });
  // six numbers at the reading-order end
  grp(fade(t, cue('b1', 1) - 0.1, 0.3) * fadeOut(t, S('b2'), 0.5), () => {
    const x = X(1010);
    text(T('six numbers'), x, 96, C.ink2, F.UI(19, 700));
    O5_ELEM.forEach((s, k) => { const p = pop(t, cue('b1', 1) + 0.12 * k, 0.35); if (p.on) popAt(p, x, 140 + k * 50, () => o5sym(s, x, 140 + k * 50, C.a)); });
  });
  // the three cards (b2), flipped one by one (b3)
  const ca = fadeOut(t, S('b4'), 0.5);
  if (t > S('b2') && ca > 0) grp(ca, () => {
    [X(290), 640, X(990)].forEach((cx, k) => {
      const p = pop(t, cue('b2', k), 0.4); if (!p.on) return;
      const f = lin(t, cue('b3', k), 0.6);
      grp(p.a, () => o5card(k, cx, 404, 300, 186, f, 1));
    });
  });
  // b4: 'a little' and the accumulator
  grp(fade(t, tl, 0.4) * fadeOut(t, S('T2'), 0.3), () => chip(T('a little'), X(330), 150, C.b));
  const acc = fade(t, cue('b4', 1), 0.4) * fadeOut(t, S('T2'), 0.3);
  if (acc > 0) grp(acc, () => {
    const n = Math.min(12, 1 + Math.floor(Math.max(0, t - cue('b4', 1)) / lapT * 1.6)), x0 = X(470), cw = 26;
    text(T('adds up'), X(450), 470, C.b, F.UI(19, 700), AL('right'));
    for (let k = 0; k < 12; k++) { const xx = x0 + sg * (k * (cw + 4)) + (HE ? -cw : 0); ctx.save(); rrect(xx, 458, cw, 24, 5); ctx.fillStyle = k < n ? rgba(C.b, 0.85) : rgba(C.bg2, 0.9); ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
  });
}

/* ------------------------------------------------------------------ C: three examples and the question */
const O5_CC = () => [X(220), 640, X(1060)];
function sceneThree(t) {
  const cs = O5_CC(), y0 = 100, w = 360, h = 300, dimQ = 1 - 0.68 * smooth(t, cue('c4', 0), 0.6);
  grp(dimQ, () => {
    cs.forEach((cx, k) => grp(fade(t, S('T2') + 0.1 * k, 0.5), () => card(cx - w / 2, y0, w, h, null, 'd8')));
    // card 1: the station loses altitude
    const c1 = cs[0];
    grp(fade(t, S('c1'), 0.5), () => {
      text(T('The space station'), c1, y0 + 28, C.text, F.UI(22, 700));
      const P = plotBox(c1 - 130, 170, 270, 180, { x0: 0, x1: 30, y0: 417.5, y1: 420.5 }), p = smooth(t, cue('c1', 0), 2.6);
      P.frame();
      [418, 419, 420].forEach((v) => { line(P.x, P.Y(v), P.x + P.w, P.Y(v), rgba('#ffffff', 0.06), 1); text(String(v), P.x - 6, P.Y(v), C.muted, F.SN(13), 'right'); });
      text('0', P.X(0), P.y + P.h + 14, C.muted, F.SN(13)); text('30', P.X(30), P.y + P.h + 14, C.muted, F.SN(13)); text(T('days'), P.X(15), P.y + P.h + 16, C.muted, F.UI(14, 600));
      text(o5km('').trim(), P.x - 6, P.y - 12, C.muted, F.UI(13, 600), 'right');
      if (p > 0) P.curve((d) => 420.2 - 0.07 * d, 0, 30, 60, C.d, 3, null, p);
      const d = 30 * p; saticon(P.X(d), P.Y(420.2 - 0.07 * d) - 14, 0.75, 0);
      const br = smooth(t, cue('c1', 1), 0.6);
      if (br > 0) grp(br, () => { const xx = P.X(30) - 12; arrow(xx, P.Y(420.2), xx, P.Y(418.1), C.star, 2); tagPad('2 km a month', P.X(14), P.Y(418.25), C.star, F.UI(16, 700)); });
    });
    grp(fade(t, cue('c1', 0), 0.4), () => readout(T('altitude'), T('−70 m a day'), c1, 470, C.d, 220));
    // card 2: the station's plane turns
    const c2 = cs[1];
    grp(fade(t, S('c2'), 0.5), () => text(T("The station's plane"), c2, y0 + 28, C.text, F.UI(22, 700)));
    if (t > S('T2') + DD('T2') + 0.1) {
      const G = globe(c2, 262, 70, { lat0: 20 }), u = eio3(lin(t, cue('c2', 0), cue('c2', 1) - cue('c2', 0) + 0.7)), days = 73 * u, nd = 30 - 360 * days / 73;
      const trail = []; for (let d = 0; d < days - 4; d += 9) trail.push(30 - 360 * d / 73);
      const top = G.P(90, 0, 1.32), bot = G.P(-90, 0, 1.32); line(bot.x, bot.y, top.x, top.y, hx(C.ink2, '88'), 1.4, [4, 4]);
      orbit3d(G, 51.6, nd, { rho: 1.42, col: C.b, node: fade(t, S('c2'), 0.4), trail: trail, trailA: 0.22 });
      if (t > cue('c2', 0)) grp(fade(t, cue('c2', 0), 0.3), () => text(u >= 1 ? T('73 days') : uw(String(Math.floor(days)), 'days', 'ימים'), c2, y0 + h - 22, u >= 1 ? C.star : C.ink2, F.UI(20, 700)));
    }
    grp(fade(t, cue('c2', 0), 0.4), () => readout(T('the plane turns'), T('5° a day'), c2, 470, C.b, 220));
    // card 3: the geostationary satellite
    const c3 = cs[2];
    grp(fade(t, S('c3'), 0.5), () => {
      text(T('A geostationary satellite'), c3, y0 + 28, C.text, F.UI(22, 700));
      const sx = c3 + 60, sy = 200;
      ctx.save(); ctx.beginPath(); ctx.rect(c3 - 178, y0 + 50, 356, h - 52); ctx.clip(); ctx.strokeStyle = rgba(C.muted, 0.6); ctx.lineWidth = 1.4; ctx.setLineDash([5, 6]); ctx.beginPath(); ctx.ellipse(c3, sy + 210, 260, 210, 0, Math.PI * 1.18, Math.PI * 1.82); ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = rgba(C.muted, 0.8); ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]); ctx.strokeRect(sx - 22, sy - 22, 44, 44); ctx.restore();
      saticon(sx, sy, 0.95, 0);
      ctx.fillStyle = C.panel; ctx.fillRect(c3 - 179, 372, 358, 27);
      line(c3 - 179, 372, c3 + 179, 372, C.muted, 1.4);
      const dish = pop(t, cue('c3', 0), 0.4), dx = c3 - 110, dy = 372, ang = Math.atan2(sy - (dy - 30), sx - dx);
      if (dish.on) grp(dish.a, () => { line(dx, dy - 30, sx - 18, sy + 12, hx(C.star, 'bb'), 1.6, [6, 5]); dishIcon(dx, dy, ang, 1.1, C.ink2); });
      const fu = lin(t, cue('c3', 1), 3.0), yrs = Math.min(5, Math.floor(fu * 5 + 0.0001));
      if (t > cue('c3', 1)) grp(fade(t, cue('c3', 1), 0.3), () => {
        fuelGauge(c3 + 112, 316, 0.72, 0.9 - 0.13 * yrs, {});
        for (let k = 0; k < 5; k++) dot(c3 + 84 + k * 14, 336, 4, k < yrs ? C.star : rgba(C.muted, 0.5));
        for (let k = 0; k < yrs; k++) burnFlash(sx - 26, sy, t, cue('c3', 1) + 0.6 * (k + 1) - 0.3, { dir: Math.PI, s: 0.6, dur: 0.5 });
      });
    });
    grp(fade(t, cue('c3', 1), 0.4), () => chip(T('just to stay in place'), c3, 470, C.c));
  });
  // c4: the question over the dimmed cards
  const q1 = fade(t, cue('c4', 0), 0.5), q2 = fade(t, cue('c4', 1), 0.5);
  if (q1 > 0) {
    const s1 = T('Who moves the orbits?'), s2 = T('And what does it cost to put them back?'), w1 = measure(s1, F.DISP(64)), w2 = measure(s2, F.DISP(46));
    grp(q1, () => { ctx.save(); ctx.fillStyle = rgba(C.sky, 0.82); rrect(640 - mixN(w1, Math.max(w1, w2), q2) / 2 - 40, 186, mixN(w1, Math.max(w1, w2), q2) + 80, mixN(100, 170, q2), 18); ctx.fill(); ctx.restore(); text(s1, 640, 236, C.text, F.DISP(64)); });
    grp(q2, () => text(s2, 640, 312, C.star, F.DISP(46)));
  }
}

/* ------------------------------------------------------------------ D: orbital perturbations; six questions */
function o5g1(x, y, t) { const G = globe(x, y, 13, { lat0: 22, grid: 0 }); orbit3d(G, 55, 40 - 40 * t, { rho: 2.0, w: 1.8, col: C.b, far: 0.35 }); }
function o5g2(x, y, t) {
  const w = 0.5 * t; ctx.save(); ctx.translate(x, y); ctx.rotate(-w); ctx.strokeStyle = C.a; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.ellipse(8, 0, 22, 13, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
  dot(x, y, 5, hx(C.a, 'aa')); dot(x - 26, y - 20, 3.5, C.e); dot(x + 28, y - 20, 4, C.flare);
}
function o5g3(x, y) { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 1.8; ctx.beginPath(); for (let k = 0; k <= 120; k++) { const a = k / 120 * 6 * Math.PI, r = 25 - 16 * k / 120; const px = x + r * Math.cos(a), py = y + r * 0.8 * Math.sin(a); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); earth(x, y, 7); }
function o5g4(x, y) {
  circle(x, y, 11, C.a, 1.6); circle(x, y, 24, hx(C.c, 'cc'), 1.6, [3, 3]); dot(x, y, 5, hx(C.a, 'aa'));
  ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x + 6.5, y, 17.5, 16.4, 0, 0, Math.PI); ctx.stroke(); ctx.restore();
  arrow(x - 11, y - 1, x - 11, y + 12, C.c, 2); arrow(x + 24, y + 1, x + 24, y - 12, C.c, 2);
}
function o5g5(x, y, t) {
  fuelGauge(x - 18, y + 10, 0.42, 0.35, {});
  ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + 4, y - 12);
  for (let k = 0; k < 3; k++) { const x0 = x + 4 + k * 8; ctx.lineTo(x0 + 8, y + 2); ctx.lineTo(x0 + 8, y - 12); } ctx.stroke(); ctx.restore();
}
function o5g6(x, y, t, flip) {
  circle(x, y, 20, C.star, 1.8); dot(x, y, 5, hx(C.a, 'aa')); sunDisc(x + 26, y - 18, 6); lockIcon(x - 2, y - 20, 0.42, 0, C.star);
  const f = clamp(flip), c = Math.cos(Math.PI * f), sx = c >= 0 ? Math.max(0.06, c) : Math.min(-0.06, c), col = f < 0.5 ? C.d : C.c;
  ctx.save(); ctx.translate(x, y); ctx.scale(sx, 1);
  ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(0, 0, 28, 0.25 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  const ex = 28 * Math.cos(0.8 * Math.PI), ey = 28 * Math.sin(0.8 * Math.PI); arrow(ex + 5, ey + 3, ex - 1, ey - 3, col, 2.2);
  ctx.restore();
}
const O5_Q = ["Who turns the orbit's plane?", 'What else changes, and who is responsible at each altitude?', 'Why does a low satellite lose altitude, and when does it fall?',
  'How do you move a satellite from orbit to orbit, and what does it cost?', 'How much fuel to stay in place, and what then?', 'How do you make the perturbations work for us?'];
function sceneSix(t) {
  const up = smooth(t, S('d3'), 0.7);
  // the term, then the header
  const ul = smooth(t, cue('d1', 0) + 0.2, 0.8);
  grp(fade(t, cue('d1', 0), 0.4), () => term('orbital perturbations', 640, mixN(150, 58, up), C.d, Math.round(mixN(66, 40, up)), 1, ul));
  // the three flipped cards return small (d1, d2)
  const tiles = fadeOut(t, S('d3'), 0.4);
  if (tiles > 0) grp(tiles, () => [X(400), 640, X(880)].forEach((cx, k) => grp(fade(t, S('d1') + 0.15 * k, 0.4), () => o5card(k, cx, 236, 200, 140, 1, 0.75))));
  // three column heads (d2)
  const heads = [['what it does', (x, y) => o5g2(x, y, t)], ['how fast', (x, y) => stopwatch(x, y, 12, (t * 0.4) % 1, {})], ['at which altitude', (x, y) => { line(x, y + 13, x, y - 13, C.ink2, 2); [-10, 0, 10].forEach((d) => line(x - 5, y + d, x + 5, y + d, C.ink2, 1.6)); dot(x + 9, y - 6, 3.5, C.star); }]];
  if (tiles > 0) grp(tiles, () => [X(400), 640, X(880)].forEach((cx, k) => { const p = pop(t, cue('d2', k), 0.4); if (p.on) popAt(p, cx, 452, () => iconChip(heads[k][0], cx, 452, C.text, heads[k][1], { iconW: 40 })); }));
  // the six questions (d3 to d8)
  const st = [cue('d3', 0), S('d4'), S('d5'), S('d6'), S('d7'), S('d8')], all = smooth(t, at('d8', 0.72), 0.5), out = fadeOut(t, S('T4'), 0.5);
  if (t > S('d3') && out > 0) {
    const flip = smooth(t, cue('d8', 0), 0.6);
    const gl = [(x, y) => o5g1(x, y, t), (x, y) => o5g2(x, y, t), (x, y) => o5g3(x, y), (x, y) => o5g4(x, y), (x, y) => o5g5(x, y, t), (x, y) => o5g6(x, y, t, flip)];
    const items = O5_Q.map((q, k) => ({ text: q, glyph: gl[k], a: fade(t, st[k] - 0.15, 0.4), lit: Math.max(all, fade(t, st[k], 0.3) * (k < 5 ? 1 - 0.8 * fade(t, st[k + 1], 0.3) : 1)) }));
    const sl = smooth(t, S('T4'), 0.6);
    ctx.save(); ctx.translate((HE ? 1 : -1) * 300 * sl, 0); grp(out, () => {
      questionList(items, { x: 120, y0: 140, gap: 74, size: 23 });
      for (let k = 0; k < 6; k++) if (items[k].a < 1) grp(0.4 * fade(t, S('d3') + 0.3 + 0.08 * k, 0.4) * (1 - items[k].a), () => { circle(X(120), 140 + 74 * k, 19, C.muted, 2); text(String(k + 1), X(120), 142 + 74 * k, C.muted, F.NUM(26)); });
    }); ctx.restore();
  }
}

/* ------------------------------------------------------------------ E: what you will be able to do; into topic 1 */
const O5_TILE = { w: 300, h: 172 };
function o5tile(cx, y0, a, fn, cap, capCol) {
  grp(a, () => { card(cx - O5_TILE.w / 2, y0, O5_TILE.w, O5_TILE.h, null, 'e0'); fn(cx, y0 + 66); if (cap) { if (typeof cap === 'function') cap(cx, y0 + O5_TILE.h - 26); else text(T(cap), cx, y0 + O5_TILE.h - 26, capCol || C.ink2, F.UI(18, 700)); } });
}
function sceneEnd(t) {
  const sg = HE ? -1 : 1, xs = [X(300), 640, X(980)], rows = [98, 286];
  const skill = fadeOut(t, cue('e5', 0) - 0.6, 0.5), tc = [cue('e1', 0), cue('e1', 1), cue('e2', 0), cue('e2', 1), cue('e3', 0), cue('e3', 1)];
  grp(fade(t, S('e1'), 0.4) * skill, () => kicker(T('By the end of the chapter'), 640, 60, C.star));
  if (skill > 0 && t > S('e1')) grp(skill, () => tc.forEach((t0, k) => { if (t < t0) grp(0.4 * fade(t, S('e1') + 0.25 + 0.1 * k, 0.4), () => card(xs[k % 3] - O5_TILE.w / 2, rows[k < 3 ? 0 : 1], O5_TILE.w, O5_TILE.h, null, '80')); }));
  if (skill > 0 && t > S('e1')) grp(skill, () => {
    const show = (k, t0, fn, cap, capCol) => { const p = pop(t, t0, 0.45); if (p.on) popAt(p, xs[k % 3], rows[k < 3 ? 0 : 1] + O5_TILE.h / 2, () => o5tile(xs[k % 3], rows[k < 3 ? 0 : 1], p.a, fn, cap, capCol)); };
    show(0, cue('e1', 0), (x, y) => { const G = globe(x, y, 30, { lat0: 22, grid: 0.6 }); orbit3d(G, 51.6, 60 - 30 * (t - cue('e1', 0)), { rho: 1.55, col: C.b, w: 2.2 }); },
      (x, y) => o5eqWord('ΔΩ = ?°', 'a day', x, y, 20, C.b, C.ink2));
    show(1, cue('e1', 1), (x, y) => {
      line(x - 50, y + 46, x - 50, y - 46, C.ink2, 2); for (let k = 0; k <= 4; k++) line(x - 56, y + 46 - k * 23, x - 44, y + 46 - k * 23, C.ink2, 1.6);
      saticon(x - 50, y - 6, 0.7, 0); ctx.save(); rrect(x + 10, y - 40, 26, 86, 6); ctx.fillStyle = rgba(C.bg2, 0.9); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
      const lv = 0.5 + 0.4 * Math.sin(2 * (t - cue('e1', 1))); ctx.fillStyle = rgba(C.d, 0.8); ctx.fillRect(x + 13, y + 43 - 80 * lv, 20, 80 * lv); qMark(x + 62, y, 44, C.star);
    }, 'days? years?', C.d);
    show(2, cue('e2', 0), (x, y) => transferView(x, y + 2, 0.0037, { h1: 1500, h2: 9000, ell: 1, b1: 1, b2: 1, outerSolid: 1, arrowLen: 22 }));
    show(3, cue('e2', 1), (x, y) => { velTriangle(x - 110, y + 30, { L: 170, deg: 13, labels: 0, burn: 1, arc: 0 }); priceTag('Δv', x + 92, y - 6, C.d, { font: FG(26, 700), swing: 0.12 * Math.sin(3 * (t - cue('e2', 1))) }); });
    show(4, cue('e3', 0), (x, y) => {
      earth(x, y + 8, 22); circle(x, y + 8, 44, C.a, 2); circle(x, y + 8, 62, hx(C.muted, 'aa'), 1.4, [4, 4]);
      const u = clamp((t - cue('e3', 0)) / 2.4); ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2; ctx.beginPath();
      for (let k = 0; k <= 40; k++) { const a = -Math.PI / 2 + k / 40 * 2.6 * u, r = 44 - 18 * k / 40 * u; const px = x + r * Math.cos(a), py = y + 8 + r * Math.sin(a); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore();
      arrowP(x + 6, y - 36, x + 6, y - 52, smooth(t, cue('e3', 0) + 0.4, 0.5), C.muted, 2); sat(x, y - 36, 1);
    }, 'end of life', C.d);
    show(5, cue('e3', 1), (x, y) => { earth(x, y + 6, 22); circle(x, y + 6, 46, C.star, 2.2); sunDisc(x + 76, y - 22, 13); lockIcon(x, y - 40, 0.8, 0, C.star); const a = 0.8 * (t - cue('e3', 1)); sat(x + 46 * Math.cos(a), y + 6 + 46 * Math.sin(a), 1); }, 'kept by the perturbations', C.star);
    // the life plan
    const lp = smooth(t, S('e4'), Math.max(0.6, cue('e4', 0) - S('e4')));
    if (t > S('e4')) {
      grp(fade(t, S('e4'), 0.4), () => text(T('a life plan'), X(236), 534, C.star, F.UI(21, 700), AL('right')));
      const st = [['first orbit', C.a], ['keeping', C.c], ['fuel budget', C.ink2], ['disposal', C.d]];
      lifeLine(X(262), X(1100), 534, { p: lp, ticks: 0, rocket: 0, col: C.ink2, stations: st.map((s, k) => ({ f: k / 3, label: s[0], col: s[1], a: k < 3 ? fade(t, S('e4') + (cue('e4', 0) - S('e4')) * k / 3, 0.3) : fade(t, cue('e4', 0), 0.3) })) });
      const g = Math.exp(-Math.pow((t - cue('e4', 0) - 0.4) / 0.4, 2)); if (g > 0.02) { const x = X(1100); ctx.save(); ctx.globalAlpha = g; const gr = ctx.createRadialGradient(x, 534, 0, x, 534, 34); gr.addColorStop(0, rgba(C.d, 0.7)); gr.addColorStop(1, rgba(C.d, 0)); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, 534, 34, 0, 2 * Math.PI); ctx.fill(); ctx.restore(); }
    }
  });
  // e5: four reminder tiles
  const rem = fade(t, cue('e5', 0) - 0.2, 0.4) * fadeOut(t, S('e6'), 0.5);
  if (rem > 0 && t > S('e5')) grp(rem, () => {
    const rx = [X(190), X(490), X(790), X(1090)], y0 = 150, w = 270, h = 250;
    const pics = [
      (x, y) => { earth(x, y, 26); circle(x, y, 62, hx(C.a, 'aa'), 1.8); const a = -Math.PI / 2 + 0.6 * (t - cue('e5', 0)); const px = x + 62 * Math.cos(a), py = y + 62 * Math.sin(a); arrow(px, py, px - 52 * Math.sin(a), py + 52 * Math.cos(a), C.star, 3); sat(px, py, 1); },
      (x, y) => O5_ELEM.forEach((s, k) => o5sym(s, x + (k % 3 - 1) * 70, y - 26 + Math.floor(k / 3) * 54, C.a)),
      (x, y) => { const M = worldMap(x - 116, y - 56, 232, 116, { grid: 1 }); const pts = []; for (let k = 0; k <= 240; k++) { const u = k / 240 * 4 * Math.PI, i = 51.6 * D2R; pts.push([Math.asin(Math.sin(i) * Math.sin(u)) / D2R, K4.wrap(Math.atan2(Math.cos(i) * Math.sin(u), Math.cos(u)) / D2R - 22.5 * u / (2 * Math.PI) - 60)]); } M.track(pts, C.star, 2); },
      (x, y) => altRulerMini(x - 100, y + 10, 210)
    ];
    for (let k = 0; k < 4; k++) {
      const p = pop(t, cue('e5', k), 0.45); if (!p.on) continue;
      popAt(p, rx[k], y0 + h / 2, () => grp(p.a, () => { card(rx[k] - w / 2, y0, w, h, null, 'e0'); kicker(T('chapter ' + (k + 1)), rx[k], y0 + 30, C.a); pics[k](rx[k], y0 + 140); }));
    }
  });
  // e6: the book with a formula and a worked example; the drawer for those who want
  const bk = fade(t, cue('e6', 0), 0.5) * fadeOut(t, S('e7'), 0.5);
  if (bk > 0 && t > S('e6')) grp(bk, () => {
    bookIcon(X(200), 230, 1.7, C.a);
    formula(['Δ', 'Ω', '≈', '~−', '2.06474', '·', '10', '^14', '·', 'a', '^−3.5', '·', 'cos', ' ', 'i', '·', '(', '1', '−', 'e', '^2', ')', '^−2'], X(290), 236, 28, C.text, HE ? 'right' : 'left');
    const cw = 430, cx0 = RX(150, cw);
    grp(fade(t, cue('e6', 0) + 0.5, 0.4), () => {
      card(cx0, 320, cw, 170, null, 'e6'); text(T('worked example'), HE ? cx0 + cw - 24 : cx0 + 24, 350, C.text, F.UI(21, 700), AL('left'));
      for (let k = 0; k < 3; k++) { const y = 392 + k * 34, a = fade(t, cue('e6', 0) + 0.9 + 0.35 * k, 0.3); grp(a, () => { checkMark(HE ? cx0 + cw - 38 : cx0 + 38, y, 1, C.c); ctx.save(); ctx.fillStyle = rgba(C.ink2, 0.35); rrect(HE ? cx0 + cw - 62 - (230 - 40 * k) : cx0 + 62, y - 5, 230 - 40 * k, 10, 5); ctx.fill(); ctx.restore(); }); }
    });
    const dr = pop(t, cue('e6', 1), 0.45);
    if (dr.on) grp(dr.a * 0.62, () => { drawerIcon(X(1030), 300, 1.7, C.ink2, smooth(t, cue('e6', 1) + 0.3, 0.8)); text(T('for those who want'), X(1030), 392, C.ink2, F.UI(20, 600)); });
  });
  // e7: the station's ring returns; who turns it? the shape of the Earth
  const ga = fade(t, S('e7'), 0.6);
  if (ga > 0 && t > S('e7') - 0.1) grp(ga, () => {
    const fl = 0.09 * smooth(t, cue('e7', 1), 0.9), cx = 640, cy = 232, R = 104;
    globe(cx, cy, R, { lat0: 20, flat: fl });
    const belt = smooth(t, cue('e7', 1) + 0.2, 0.7);
    if (belt > 0) { const G2 = globe(cx, cy, R, { lat0: 20, flat: fl, bare: true }); G2.disc(() => G2.parallel(0, rgba(C.b, 0.75 * belt), 9)); }
    const Gr = globe(cx, cy, R, { lat0: 20, bare: true });
    const top = Gr.P(90, 0, 1.28); line(cx, cy, top.x, top.y - 4, hx(C.ink2, 'aa'), 1.6, [4, 4]);
    orbit3d(Gr, 51.6, 30 - 7 * (t - S('e7')), { rho: 1.45, col: C.b, node: 1, sat: 2.2 * (t - S('e7')) });
    const ar = smooth(t, cue('e7', 0), 0.8);
    if (ar > 0) { curveArrow(cx + 70, top.y - 18, cx - 70, top.y - 18, 22, ar, C.star, 3); grp(ar, () => qMark(cx + 104, top.y - 34, 46, C.star)); }
    nextUp(t, cue('e7', 1) + 0.9, 'Topic 1', "The Earth's oblateness and nodal precession", 474);
  });
}

const VIDEO = makeVideo({
  init() {
    k5Fonts();
    TAGS.push([S('a1'), S('T1'), ['not to scale']]);
    TAGS.push([cue('b3', 0), S('T2'), ['exaggerated']]);
    TAGS.push([cue('e7', 1), DUR, ['exaggerated']]);
  },
  scenes(t) {
    if (t < S('T1') + 0.6) grp(fadeOut(t, S('T1'), 0.5), () => sceneHook(t));
    if (t > S('T1') - 0.1 && t < S('T2') + 0.9) grp(fade(t, S('T1'), 0.5) * fadeOut(t, S('T2') + 0.3, 0.5), () => sceneRail(t));
    if (t > S('T2') && t < S('T3') + 0.6) grp(fade(t, S('T2') + 0.15, 0.5) * fadeOut(t, S('T3'), 0.5), () => sceneThree(t));
    if (t > S('T3') && t < S('T4') + 0.8) grp(fadeOut(t, S('T4') + 0.2, 0.5), () => sceneSix(t));
    if (t > S('T4')) sceneEnd(t);
  }
});
window.VIDEO = VIDEO;
