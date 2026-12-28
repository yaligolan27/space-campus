/* Space engineering, chapter 2 "הנעה רקטית", topic 3 summary video: "המנוע מבפנים: תא שריפה ונחיר" (Hebrew only).
   Narration rows and cue words: tools/video/hn02_t3_script.py. Timeline: courses/spaceeng/chapters/02-propulsion/videos/t3/.
   Loaded after core.js, ch01_kit.js and hn02_kit.js. The video opens the topic page and sums up the whole topic.
   Scenes: S title · A two parts (chamber and nozzle), fuel + oxidizer, molecules in every direction ordered into one stream,
   the chain energy -> heat -> pressure -> motion · B exhaust speed ~ sqrt(T / M), heavy and light molecules, four gases to
   scale, fuel-rich hydrogen · C the de Laval nozzle: flow particles, Mach 1 at the throat, the gas speeds up in the diverging
   part, the four curves; a short and a long nozzle · D the expansion ratio, best thrust when pe = pa, three plumes, first
   stage and upper stage nozzles · E the engineering view: one engine, two nozzles, a long nozzle is heavy · F the cone angle
   and the bell · G three takeaways and the closing card.
   Every time is a row start S(), a cue() or a row end. Physics as in the topic's sims (gamma 1.2, sims/topic-03.js). */
'use strict';

const ORG = C.b, BLU = C.a, GRN = C.c, GLD = C.star, PUR = C.e;
const G12 = 1.2;

/* ------------------------------------------------------------------ gas dynamics (sims/00-kit.js) */
function areaRatio(m, g) { const k = (g + 1) / (2 * (g - 1)); return 1 / m * Math.pow(2 / (g + 1) * (1 + (g - 1) / 2 * m * m), k); }
function machOf(ar, g, sup) {
  let lo = sup ? 1 : 1e-4, hi = sup ? 30 : 1, m = 1;
  if (ar <= 1) return 1;
  for (let k = 0; k < 50; k++) { m = (lo + hi) / 2; const f = areaRatio(m, g); if (sup ? f < ar : f > ar) lo = m; else hi = m; }
  return (lo + hi) / 2;
}
const pRatio = (m, g) => Math.pow(1 + (g - 1) / 2 * m * m, -g / (g - 1));
const tRatio = (m, g) => 1 / (1 + (g - 1) / 2 * m * m);
const vFrac = (m, g) => m * Math.sqrt(tRatio(m, g)) / Math.sqrt(2 / (g - 1));           // v / v_max
function veIdeal(T, M, g, pr) { const R = 8314.46 / M; return Math.sqrt(2 * g / (g - 1) * R * T * (1 - Math.pow(pr, (g - 1) / g))); }
const bounce = (p) => { const q = ((p % 2) + 2) % 2; return 1 - Math.abs(q - 1); };       // 0..1..0 bouncing

/* ------------------------------------------------------------------ the main nozzle of scene C (flow to +x) */
const NZ = { x0: 130, xc: 300, xt: 470, xe: 1150, cy: 228, Rc: 78, Rt: 26, Re: 104 };   // Re/Rt = 4: area ratio 16
function nzR(x) {
  if (x <= NZ.xc) return NZ.Rc;
  if (x <= NZ.xt) { const v = (x - NZ.xc) / (NZ.xt - NZ.xc); return NZ.Rt + (NZ.Rc - NZ.Rt) * (1 + Math.cos(Math.PI * v)) / 2; }
  const v = clamp((x - NZ.xt) / (NZ.xe - NZ.xt)); return NZ.Rt + (NZ.Re - NZ.Rt) * (1 - Math.pow(1 - v, 1.8));
}
function nzMach(x) { const ar = Math.pow(nzR(x) / NZ.Rt, 2); return x < NZ.xt ? machOf(ar, G12, false) : machOf(ar, G12, true); }
let NZT = null;     // [x, time to reach x] table, built once: particles move at the local gas speed (scaled)
function nzTable() {
  if (NZT) return NZT;
  NZT = []; let tt = 0, xp = NZ.x0;
  for (let x = NZ.x0; x <= NZ.xe + 0.01; x += 2) {
    const v = 44 + 620 * vFrac(nzMach(x), G12);        // px per second
    if (x > NZ.x0) tt += (x - xp) / v;
    NZT.push([x, tt, nzMach(x)]); xp = x;
  }
  return NZT;
}
function nzXat(age) {      // x of a particle `age` seconds after it entered the chamber, or null once it left
  const T = nzTable(); if (age > T[T.length - 1][1]) return null;
  let lo = 0, hi = T.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m][1] < age) lo = m; else hi = m; }
  const a = T[lo], b = T[hi], u = (age - a[1]) / Math.max(1e-6, b[1] - a[1]);
  return a[0] + (b[0] - a[0]) * u;
}
function nzWall(a, fill) {
  ctx.save();
  if (fill) {
    ctx.beginPath(); for (let x = NZ.x0; x <= NZ.xe + 0.1; x += 3) ctx.lineTo(x, NZ.cy - nzR(x)); for (let x = NZ.xe; x >= NZ.x0 - 0.1; x -= 3) ctx.lineTo(x, NZ.cy + nzR(x)); ctx.closePath();
    const g = ctx.createLinearGradient(NZ.x0, 0, NZ.xe, 0); g.addColorStop(0, rgba(C.starHot, 0.32)); g.addColorStop(0.3, rgba(C.star, 0.16)); g.addColorStop(1, rgba(C.flare, 0.05));
    ctx.fillStyle = g; ctx.fill();
  }
  ctx.strokeStyle = C.ink2; ctx.lineWidth = 5; ctx.lineJoin = 'round';
  [-1, 1].forEach((sg) => { ctx.beginPath(); for (let x = NZ.x0; x <= NZ.xe + 0.1; x += 3) { const y = NZ.cy + sg * nzR(x); x === NZ.x0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); });
  line(NZ.x0, NZ.cy - NZ.Rc, NZ.x0, NZ.cy + NZ.Rc, C.ink2, 5);
  ctx.restore();
}
function nzParticles(t, t0, a) {
  const tab = nzTable(), rate = 44, i0 = Math.max(0, Math.floor((t - tab[tab.length - 1][1] - 0.1 - t0) * rate)), i1 = Math.floor((t - t0) * rate);
  ctx.save(); ctx.globalAlpha *= a;
  for (let i = i0; i <= i1; i++) {
    const rnd = prng(9001 + i), te = t0 + (i + rnd()) / rate, x = nzXat(t - te);
    if (x === null || t < te) continue;
    const f = rnd() * 2 - 1, y = NZ.cy + f * nzR(x) * 0.86, m = nzMach(x);
    dot(x, y, 2.6, m < 1 ? BLU : ORG);
  }
  ctx.restore();
}

/* ------------------------------------------------------------------ small props */
function tankH(x, y, w, h, col, lab) {       // a horizontal tank, top-left (x, y), full
  ctx.save(); rrect(x, y, w, h, h / 2); ctx.fillStyle = hx(col, '55'); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
  text(lab, x + w / 2, y + h / 2 + 1, C.text, F.UI(20, 700));
}
function molBox(t, x, y, w, h, n, r, sp, col, seed, ordered) {   // n molecules bouncing in a box; ordered: all flow to +x
  ctx.save(); rrect(x, y, w, h, 14); ctx.fillStyle = rgba(C.bg2, 0.7); ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.stroke(); ctx.clip();
  for (let i = 0; i < n; i++) {
    const rnd = prng(seed * 7919 + i), a = rnd() * 2 * Math.PI, u0 = rnd() * 2, v0 = rnd() * 2, s = sp * (0.7 + 0.6 * rnd());
    let px, py;
    if (ordered) { px = ((u0 * 0.5 + t * s / (w - 2 * r)) % 1); py = 0.1 + 0.8 * ((i % 6) + 0.5) / 6 + (rnd() - 0.5) * 0.05; }
    else { px = bounce(u0 + t * s * Math.cos(a) / (w - 2 * r)); py = bounce(v0 + t * s * Math.sin(a) / (h - 2 * r)); }
    const cx = x + r + px * (w - 2 * r), cy = y + r + py * (h - 2 * r);
    dot(cx, cy, r, col);
    if (!ordered) { const ux = Math.cos(a) * (bounce(u0 + (t + 0.01) * s * Math.cos(a) / (w - 2 * r)) > px ? 1 : -1) * Math.abs(Math.cos(a)), uy = Math.sin(a) * (bounce(v0 + (t + 0.01) * s * Math.sin(a) / (h - 2 * r)) > py ? 1 : -1) * Math.abs(Math.sin(a)); line(cx, cy, cx - ux * r * 2.2, cy - uy * r * 2.2, hx(col, '66'), r * 0.8); }
    else line(cx, cy, cx - r * 2.6, cy, hx(col, '66'), r * 0.8);
  }
  ctx.restore();
}
function plumeDown(x, y, ew, L, spread, t, diamonds, a) {   // a plume from a nozzle exit centred at (x, y), width ew, pointing down
  ctx.save(); ctx.globalAlpha *= (a === undefined ? 1 : a);
  const hw = (s) => Math.max(3, ew / 2 * (1 + spread * Math.sqrt(s) * 1.4) * (1 + 0.025 * Math.sin(37 * t + 9 * s)));
  const g = ctx.createLinearGradient(0, y, 0, y + L); g.addColorStop(0, rgba(C.starHot, 0.9)); g.addColorStop(0.35, rgba(C.star, 0.7)); g.addColorStop(1, rgba(C.flare, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - ew / 2, y);
  for (let k = 0; k <= 30; k++) { const s = k / 30; ctx.lineTo(x - hw(s), y + L * s); }
  for (let k = 30; k >= 0; k--) { const s = k / 30; ctx.lineTo(x + hw(s), y + L * s); }
  ctx.closePath(); ctx.fill();
  if (diamonds) for (let k = 1; k <= 4; k++) {
    const dy = y + L * (k - 0.45) / 4.8, dw = ew * 0.36 * (1 - k * 0.14);
    ctx.save(); ctx.strokeStyle = '#ffffff'; ctx.globalAlpha *= 0.8 - k * 0.13; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(x, dy - 15); ctx.lineTo(x + dw, dy); ctx.lineTo(x, dy + 15); ctx.lineTo(x - dw, dy); ctx.closePath(); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}
function nozzleDown(x, y, ew, nl) {          // a small engine pointing down: chamber above y, the bell ends at y (exit width ew)
  ctx.save(); ctx.fillStyle = '#7b8496'; rrect(x - 22, y - nl - 52, 44, 40, 8); ctx.fill();
  ctx.fillStyle = '#5d6678'; ctx.beginPath(); ctx.moveTo(x - 10, y - nl - 12); ctx.lineTo(x + 10, y - nl - 12); ctx.lineTo(x + 6, y - nl);
  ctx.quadraticCurveTo(x + ew / 2 * 0.7, y - nl * 0.45, x + ew / 2, y); ctx.lineTo(x - ew / 2, y); ctx.quadraticCurveTo(x - ew / 2 * 0.7, y - nl * 0.45, x - 6, y - nl); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function pressIn(x, y, ew, len, col) {       // the outside air pressing on the plume near the exit, from both sides
  if (len < 3) return;
  [-1, 1].forEach((sg) => [12, 42].forEach((dy) => arrow(x + sg * (ew / 2 + 14 + len), y + dy, x + sg * (ew / 2 + 12), y + dy, col, 3)));
}
function molecule(x, y, s, glow) {         // two atoms with a bond, the bond glows with stored energy
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(-24, 0, 24, 0, glow > 0 ? mix(C.ink2, C.star, glow) : C.ink2, 7);
  dot(-28, 0, 20, '#e8ecf2'); dot(28, 0, 16, '#d0453a'); circle(-28, 0, 20, C.ink2, 1.5); circle(28, 0, 16, C.ink2, 1.5);
  ctx.restore();
}
function leader(x0, y0, x1, y1, col) { line(x0, y0, x1, y1, hx(col, '99'), 1.5); }
function gearIcon(x, y, r, col) { circle(x, y, r, col, 3); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(x + Math.cos(a) * r, y + Math.sin(a) * r, x + Math.cos(a) * (r + 7), y + Math.sin(a) * (r + 7), col, 5); } dot(x, y, r * 0.35, col); }

/* ------------------------------------------------------------------ S · title */
function sceneS(t) {
  topicTitle(t, 0.3, S('a1') - 0.1, 'פרק 2 · נושא 3 · סיכום', 'המנוע מבפנים: תא שריפה ונחיר', 'מה קורה בתוך המנוע, ומה קובע כמה מהר הגז יוצא?');
  grp(window01(t, cue('s2', 2) - 0.3, S('a1') - 0.1, 0.6, 0.5), () => {
    exhaust(t, { t0: cue('s2', 2) - 2, rate: 90, speed: 420, life: 0.6, ang: 0, spread: 0.3, origin: () => [775, 548], r: 3, seed: 61 });
    engineShape(505, 548, 0.76);
  });
}

/* ------------------------------------------------------------------ A · from energy to motion */
function sceneA(t) {
  const t0 = S('a1') - 0.2, tEnd = S('T2') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // a1-a2: the engine, its two parts, the propellants
    grp(window01(t, t0, S('a3') + 0.2, 0.5, 0.5), () => {
      const ex = 460, ey = 300, s = 1.22, xe = ex + 356 * s;
      exhaust(t, { t0: t0 - 2, rate: 110, speed: 520, life: 0.55, ang: 0, spread: 0.3, origin: () => [xe, ey], r: 3.5, seed: 62 });
      const g = engineShape(ex, ey, s);
      grp(fade(t, cue('a1', 1), 0.4), () => {
        ctx.save(); ctx.strokeStyle = GLD; ctx.lineWidth = 2; ctx.setLineDash([6, 5]); rrect(ex - 8, ey - g.Rc - 12, 120 * s + 16, 2 * g.Rc + 24, 12); ctx.stroke(); ctx.restore();
        text('תא שריפה', ex + 60 * s, ey - g.Rc - 38, GLD, F.UI(26, 700));
        text('גז חם בלחץ גבוה', ex + 60 * s, ey + g.Rc + 40, C.ink2, F.UI(19, 600));
      });
      grp(fade(t, cue('a1', 2), 0.4), () => {
        const nx = g.xt + 60;
        text('נחיר', nx + 40, ey - g.Re - 56, BLU, F.UI(26, 700));
        leader(nx + 40, ey - g.Re - 40, nx + 30, ey - g.Re + 4, BLU);
        text('הגז יוצא דרכו', nx + 40, ey + g.Re + 44, C.ink2, F.UI(19, 600));
      });
      // a2: fuel and oxidizer
      grp(fade(t, S('a2'), 0.5), () => {
        tankH(90, 196, 210, 58, BLU, 'דלק');
        tankH(90, 346, 210, 58, PUR, 'מחמצן');
        const fp = smooth(t, S('a2') + 0.3, 1.0);
        partLine(300, 225, ex - 4, ey - 18, fp, BLU, 4); partLine(300, 375, ex - 4, ey + 18, fp, PUR, 4);
        grp(fade(t, cue('a2', 0) + 1.2, 0.4), () => text('למשל חמצן נוזלי', 195, 428, C.ink2, F.UI(17, 600)));
      });
      grp(fade(t, cue('a2', 1), 0.4), () => chip('אין אוויר בחלל: גם החמצן בפנים', 195, 140, PUR));
      grp(fade(t, cue('a2', 2), 0.4), () => {
        ctx.save(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5; rrect(70, 180, 250, 240, 16); ctx.stroke(); ctx.restore();
        tagPad('חומר הנעה', 195, 484, GLD, F.UI(26, 700));
        text('Propellant', 195, 518, C.muted, F.UI(17, 600));
      });
    });
    // a3: molecules in every direction, then one ordered stream
    grp(window01(t, S('a3') - 0.1, S('a4') - 0.05, 0.5, 0.4), () => {
      molBox(t, 150, 170, 400, 280, 46, 6, 260, ORG, 3, false);
      text('גז חם: כמה קילומטרים בשנייה', 350, 130, ORG, F.UI(22, 700));
      grp(fade(t, cue('a3', 1), 0.4), () => tagPad('לכל הכיוונים: לא דוחף', 350, 488, C.ink2, F.UI(21, 700)));
      grp(fade(t, cue('a3', 2), 0.5), () => {
        arrowP(590, 310, 690, 310, smooth(t, cue('a3', 2), 0.6), GLD, 4);
        molBox(t, 730, 170, 400, 280, 46, 6, 300, GRN, 4, true);
        text('המנוע מסדר', 930, 130, GRN, F.UI(22, 700));
        tagPad('זרם אחד, לאחור', 930, 488, GRN, F.UI(21, 700));
      });
    });
    // a4: the chain of conversions, in reading order, and how much reaches the jet
    grp(fade(t, S('a4') - 0.05, 0.4), () => {
      const nodes = [['אנרגיה כימית', PUR], ['חום', ORG], ['לחץ', BLU], ['תנועה מהירה ומסודרת', GRN]], xs = [1080, 790, 500, 210], y = 250;
      nodes.forEach((n, i) => {
        const p = pop(t, cue('a4', 1 + i), 0.45);
        popAt(p, xs[i], y, () => {
          card(xs[i] - 118, y - 62, 236, 124, n[1]);
          if (i === 0) molecule(xs[i], y - 16, 0.6, 0.8);
          if (i === 1) { for (let k = 0; k < 3; k++) { ctx.save(); ctx.translate(xs[i] - 26 + 26 * k, y + 8); ctx.rotate(Math.PI); ctx.scale(0.8, 0.62); plume(0.1, t + k); ctx.restore(); } }
          if (i === 2) gearIcon(xs[i], y - 16, 16, BLU);
          if (i === 3) [-14, 0, 14].forEach((dy) => arrow(xs[i] - 40, y - 16 + dy, xs[i] + 40, y - 16 + dy, GRN, 3));
          text(n[0], xs[i], y + 38, C.text, F.UI(i === 3 ? 19 : 22, 700));
        });
        if (i > 0) arrowP(xs[i - 1] - 124, y, xs[i] + 124, y, smooth(t, cue('a4', 1 + i) - 0.2, 0.4), C.ink2, 3);
      });
      // the energy bar: half to two-thirds reaches the jet
      grp(fade(t, cue('a4', 4), 0.5), () => {
        const bx = 240, bw = 800, by = 430, bh = 34, p = smooth(t, cue('a4', 4) + 0.2, 1.4);
        ctx.save(); rrect(bx, by, bw, bh, 10); ctx.fillStyle = hx(C.panel3, 'ee'); ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke(); ctx.restore();
        ctx.save(); rrect(bx + bw * (1 - 0.5 * p), by, bw * 0.5 * p, bh, 10); ctx.fillStyle = hx(GRN, 'dd'); ctx.fill(); ctx.restore();
        ctx.save(); ctx.fillStyle = hx(GRN, '55'); ctx.fillRect(bx + bw * (1 - 0.667 * p), by, bw * 0.167 * p, bh); ctx.restore();
        text('האנרגיה הכימית', bx + bw, by - 22, C.ink2, F.UI(18, 700), 'right');
        grp(fade(t, cue('a4', 4) + 1.2, 0.4), () => {
          text('מחצית עד שני שלישים מגיעים לסילון', bx + bw * 0.6, by + bh + 34, GRN, F.UI(22, 700));
          text('השאר: חום שיוצא עם הגז, ואיבודים', bx + bw * 0.16, by + bh + 34, C.muted, F.UI(17, 600));
        });
      });
    });
  });
}

/* ------------------------------------------------------------------ B · hot and light */
const GASES = [   // label, T (K), M (g/mol), gamma, colour, detail
  ['נפט וחמצן', 3600, 22, 1.22, ORG, 'כ-3,600 קלווין · תוצרים כבדים'],
  ['מימן וחמצן', 3400, 13.5, 1.2, GRN, 'מעט פחות חם · קל בכמעט 40%'],
  ['חנקן קר', 300, 28, 1.4, C.muted, 'בלי שריפה · מנוע גז קר'],
  ['מימן קר', 300, 2, 1.4, BLU, 'קר, אבל קל מאוד'],
].map((g) => g.concat([veIdeal(g[1], g[2], g[3], 5e-4)]));
function sceneB(t) {
  const t0 = S('b1') - 0.2, tEnd = S('T3') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // the rule: v_e ~ sqrt(T / M)
    const up = smooth(t, S('b3') - 0.4, 0.8), fy = mixN(170, 96, up), fs = mixN(72, 40, up), fx = mixN(600, 1080, up);
    grp(fade(t, S('b1') + 0.2, 0.5), () => {
      const hlT = fade(t, cue('b1', 1), 0.4), hlM = fade(t, cue('b1', 2), 0.4);
      const f = bigFormula(['v', '_e', ' ', '∝', ' ', ['√', [['/', ['T'], ['M']]]]], fx, fy, fs, C.text, 'center', { 0: { col: GLD } });
      const rx = f.x + f.w + 22;
      grp(hlT * (1 - up), () => text('טמפרטורה', rx, fy - fs * 0.62, ORG, F.UI(24, 700), 'left'));
      grp(hlM * (1 - up), () => text('המסה של המולקולות', rx, fy + fs * 0.78, BLU, F.UI(24, 700), 'left'));
      grp(window01(t, cue('b2', 2), S('b3') - 0.2, 0.4, 0.4), () => tagPad('מהירות הפליטה גדלה כמו השורש', 640, 292, GLD, F.UI(24, 700)));
    });
    // b2: heavy and light molecules at the same temperature
    grp(window01(t, S('b2') - 0.1, S('b3') - 0.2, 0.5, 0.4), () => {
      grp(fadeOut(t, cue('b2', 2) - 0.2, 0.3), () => chip('אותה טמפרטורה: אותה אנרגיית תנועה לכל מולקולה', 640, 292, C.text));
      molBox(t, 200, 330, 380, 200, 14, 13, 70, ORG, 7, false);
      molBox(t, 700, 330, 380, 200, 30, 6, 250, GRN, 8, false);
      grp(fade(t, cue('b2', 1), 0.4), () => {
        text('מולקולה כבדה: איטית', 390, 560, ORG, F.UI(22, 700));
        text('מולקולה קלה: מהירה', 890, 560, GRN, F.UI(22, 700));
      });
    });
    // b3-b5: four gases to scale
    grp(fade(t, S('b3') - 0.1, 0.5), () => {
      const ax = 420, sc = 600 / 4500, rows = [170, 262, 370, 462];
      text('מהירות פליטה אידאלית (מטר בשנייה)', ax + 300, 132, C.ink2, F.UI(19, 700));
      [0, 1000, 2000, 3000, 4000].forEach((v) => { line(ax + v * sc, 150, ax + v * sc, 510, hx(C.line, 'aa'), 1); text(fmt(v), ax + v * sc, 528, C.muted, F.SN(14)); });
      const starts = [cue('b3', 0), cue('b3', 1), cue('b4', 0), cue('b4', 2)];
      GASES.forEach((g, i) => {
        const y = rows[i], p = smooth(t, starts[i] + 0.2, 0.9);
        if (t < starts[i]) return;
        grp(fade(t, starts[i], 0.4), () => {
          text(g[0], ax - 18, y - 8, g[4] === C.muted ? C.ink2 : g[4], F.UI(24, 700), 'right');
          text(g[5], ax - 18, y + 20, C.muted, F.UI(15, 600), 'right');
          ctx.save(); rrect(ax, y - 17, Math.max(2, g[6] * sc * p), 34, 8); ctx.fillStyle = hx(g[4], 'cc'); ctx.fill(); ctx.restore();
          grp(clamp((p - 0.8) * 5), () => text(fmt(Math.round(g[6] / 10) * 10), ax + g[6] * sc + 12, y + 1, C.text, F.SN(20), 'left'));
        });
      });
      // +a quarter, x3.7
      grp(fade(t, cue('b3', 2), 0.4), () => {
        const x1 = ax + GASES[0][6] * sc, x2 = ax + GASES[1][6] * sc;
        line(x1, rows[0] + 20, x1, rows[1] + 38, C.ink2, 1.5, [4, 4]);
        tagPad('מהירה בכרבע', (x1 + x2) / 2 + 20, rows[1] + 52, GRN, F.UI(18, 700));
      });
      grp(fade(t, cue('b4', 2) + 1.0, 0.4), () => {
        const x1 = ax + GASES[2][6] * sc, x2 = ax + GASES[3][6] * sc;
        curveArrow(x1 + 8, rows[2] + 22, x2 - 10, rows[3] - 22, -26, smooth(t, cue('b4', 2) + 1.0, 0.6), BLU, 2.5);
        tagPad('פי 3.7', (x1 + x2) / 2 + 20, (rows[2] + rows[3]) / 2 + 2, BLU, F.UI(20, 700));
      });
      // b5: fuel-rich hydrogen engines
      grp(fade(t, cue('b5', 0), 0.4), () => {
        ctx.save(); ctx.strokeStyle = GRN; ctx.lineWidth = 2.2; rrect(ax - 240, rows[1] - 36, 1040, 72, 14); ctx.stroke(); ctx.restore();
        chip('עודף מימן', 1110, 575, GRN);
        grp(fade(t, cue('b5', 1), 0.4), () => chip('קצת פחות חום', 900, 575, ORG));
        grp(fade(t, cue('b5', 2), 0.4), () => chip('סילון קל יותר, ומהיר יותר', 610, 575, GRN));
      });
    });
  });
}

/* ------------------------------------------------------------------ C · the de Laval nozzle */
function sceneC(t) {
  const t0 = S('c1') - 0.2, tEnd = S('d2') - 0.1;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    const main = window01(t, t0, S('c5') - 0.05, 0.5, 0.5);
    grp(main, () => {
      // c2/c3: tint the part that is being talked about
      const conv = window01(t, S('c2') - 0.1, S('c3') - 0.1, 0.4, 0.4), div = window01(t, S('c3') - 0.1, S('c4'), 0.4, 0.4);
      const tint = (xa, xb, col, a) => grp(a, () => { ctx.save(); ctx.beginPath(); for (let x = xa; x <= xb; x += 3) ctx.lineTo(x, NZ.cy - nzR(x)); for (let x = xb; x >= xa; x -= 3) ctx.lineTo(x, NZ.cy + nzR(x)); ctx.closePath(); ctx.fillStyle = rgba(col.slice(0, 7), 0.18); ctx.fill(); ctx.restore(); });
      nzWall(1, true);
      tint(NZ.xc, NZ.xt, BLU, conv); tint(NZ.xt, NZ.xe, ORG, div);
      nzParticles(t, t0 - 8, fade(t, S('c1') + 0.4, 0.8));
      // c1: the names
      grp(fade(t, S('c1') + 0.3, 0.5), () => term('נחיר דה לבאל', 640, 56, GLD, 46, 1, smooth(t, S('c1') + 0.5, 1.0)));
      grp(fade(t, cue('c1', 1), 0.4), () => { text('מתכנס', (NZ.xc + NZ.xt) / 2, NZ.cy - NZ.Rc - 26, BLU, F.UI(24, 700)); });
      grp(fade(t, cue('c1', 2), 0.4), () => { line(NZ.xt, NZ.cy - NZ.Rt - 16, NZ.xt, NZ.cy + NZ.Rt + 16, C.text, 2, [4, 4]); text('צוואר', NZ.xt, NZ.cy + NZ.Rt + 40, C.text, F.UI(22, 700)); });
      grp(fade(t, cue('c1', 3), 0.4), () => { text('מתרחב', 860, NZ.cy - nzR(860) - 30, ORG, F.UI(24, 700)); });
      grp(fade(t, S('c1') + 0.8, 0.4), () => tagPad('תא', (NZ.x0 + NZ.xc) / 2, NZ.cy + 2, C.text, F.UI(22, 700)));
      // c2: Mach 1 at the throat
      grp(window01(t, cue('c2', 0), S('c4') + 0.3, 0.4, 0.4), () => tagPad('מתחת למהירות הקול', (NZ.x0 + NZ.xt) / 2 + 30, 386, BLU, F.UI(20, 700)));
      grp(window01(t, cue('c2', 2), S('c4') + 0.3, 0.4, 0.4), () => { chip('מאך 1', NZ.xt, NZ.cy - NZ.Rt - 44, GLD); });
      // c3: the diverging part speeds the gas up
      grp(window01(t, S('c3') + 0.2, S('c4') + 0.3, 0.4, 0.4), () => tagPad('מעל מהירות הקול: ממשיך להאיץ', 860, 386, ORG, F.UI(20, 700)));
      grp(window01(t, cue('c3', 1), S('c4') - 0.1, 0.4, 0.4), () => {
        text('הגז מתפשט: הצפיפות יורדת מהר יותר ממה שהמהירות עולה', 760, 440, C.text, F.UI(20, 600));
        grp(fade(t, cue('c3', 2), 0.4), () => text('כדי שאותה כמות תעבור, המהירות חייבת לעלות', 760, 476, ORG, F.UI(20, 700)));
      });
      // c4: the four curves along the nozzle
      grp(fade(t, S('c4') - 0.1, 0.5), () => {
        const by = 362, bh = 210, P = plotBox(NZ.x0, by, NZ.xe - NZ.x0, bh, { x0: NZ.x0, x1: NZ.xe, y0: 0, y1: 1.05 });
        P.frame();
        line(NZ.xt, by, NZ.xt, by + bh, C.ink2, 1.5, [4, 4]);
        const L = [[(m) => Math.min(1, m / 5), GLD, 'מאך'], [(m) => vFrac(m, G12), GRN, 'מהירות'], [(m) => pRatio(m, G12), BLU, 'לחץ'], [(m) => tRatio(m, G12), ORG, 'טמפרטורה']];
        const p = smooth(t, S('c4') + 0.2, 2.4);
        L.forEach((l, j) => {
          P.curve((x) => l[0](nzMach(x)), NZ.x0, NZ.xe, 150, l[1], 3.5, null, p);
        });
        const ys = L.map((l, j) => [P.Y(l[0](nzMach(NZ.xe))), j]).sort((a, b) => a[0] - b[0]);
        for (let k = 1; k < ys.length; k++) ys[k][0] = Math.max(ys[k][0], ys[k - 1][0] + 24);
        grp(clamp((p - 0.9) * 10), () => ys.forEach(([yy, j]) => text(L[j][2], NZ.xe + 10, yy, L[j][1], F.UI(18, 700), 'left')));
        grp(fade(t, cue('c4', 2), 0.4), () => tagPad('החום והלחץ הופכים לתנועה', 820, by + 34, C.text, F.UI(20, 700)));
      });
    });
    // c5: a short and a long nozzle (kept through d1)
    grp(fade(t, S('c5') - 0.05, 0.5), () => {
      const rows = [[230, 2, cue('c5', 0), 'לחץ קטן פי 23', 'מאך 2.6', 'כ-4'], [452, 10, cue('c5', 1), 'לחץ קטן פי 1,500', 'כמעט מאך 5', 'כ-100']], rt = 11;
      rows.forEach((r) => {
        const y = r[0], re = rt * r[1], xt = 300, xe = xt + (r[1] === 2 ? 70 : 380);
        grp(fade(t, r[2], 0.5), () => {
          ctx.save(); ctx.fillStyle = '#7b8496'; rrect(170, y - 34, 90, 68, 10); ctx.fill(); ctx.restore();
          ctx.save(); ctx.fillStyle = '#5d6678'; ctx.beginPath(); ctx.moveTo(260, y - 26); ctx.quadraticCurveTo(286, y - rt, xt, y - rt);
          ctx.quadraticCurveTo(xt + (xe - xt) * 0.25, y - rt, xe, y - re); ctx.lineTo(xe, y + re); ctx.quadraticCurveTo(xt + (xe - xt) * 0.25, y + rt, xt, y + rt); ctx.quadraticCurveTo(286, y + rt, 260, y + 26); ctx.closePath(); ctx.fill(); ctx.restore();
          flameRight(xe, y, re * 0.92, 60 + re * 1.3, t);
          text(r[3], 1000, y - 18, BLU, F.UI(24, 700));
          text(r[4], 1000, y + 20, ORG, F.UI(24, 700));
          grp(fade(t, cue('d1', 1), 0.4), () => text('יחס התפשטות ' + r[5], 1000, y + 58, GLD, F.UI(22, 700)));
        });
      });
      grp(fade(t, S('c5') + 0.2, 0.4), () => text('נחיר קצר', 215, 175, C.ink2, F.UI(19, 700)));
      grp(fade(t, cue('c5', 1), 0.4), () => text('נחיר ארוך ורחב', 215, 362, C.ink2, F.UI(19, 700)));
    });
  });
}
function flameRight(x, y, hw, L, t) {      // a flame to +x from an exit of half-width hw at (x, y)
  const Lf = L * (1 + 0.05 * Math.sin(41 * t));
  ctx.save();
  const g = ctx.createLinearGradient(x, 0, x + Lf, 0); g.addColorStop(0, rgba(C.starHot, 0.9)); g.addColorStop(0.3, rgba(C.star, 0.75)); g.addColorStop(1, rgba(C.flare, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y - hw); ctx.quadraticCurveTo(x + Lf * 0.45, y - hw * 0.8, x + Lf, y - hw * 0.12); ctx.lineTo(x + Lf, y + hw * 0.12); ctx.quadraticCurveTo(x + Lf * 0.45, y + hw * 0.8, x, y + hw); ctx.closePath(); ctx.fill();
  ctx.restore();
}

/* ------------------------------------------------------------------ D · the expansion ratio and the altitude */
const PL = [[250, 'ליד הקרקע', 'התרחבות יתר', -0.42, true, 26], [640, 'בגובה 6 ק״מ', 'מותאם: הלחצים שווים', 0.03, false, 12], [1030, 'בגובה 40 ק״מ', 'התרחבות חסר', 1.25, false, 0]];
function sceneD(t) {
  const t0 = S('d1') - 0.2, tEnd = S('T5') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // d1: the definition (over the two nozzles of c5)
    grp(window01(t, S('d1'), S('d2') - 0.1, 0.4, 0.4), () => {
      const f = bigFormula(['ε', '=', ['/', ['A', '_e'], ['A', '_t']]], 640, 92, 46, C.text, 'center', { 0: { col: GLD } });
      grp(fade(t, cue('d1', 1), 0.4), () => {
        text('שטח היציאה', f.x + f.w + 18, 72, C.text, F.UI(19, 700), 'left');
        text('שטח הצוואר', f.x + f.w + 18, 118, C.text, F.UI(19, 700), 'left');
      });
      grp(fade(t, cue('d1', 3), 0.4), () => chip('אז למה לא תמיד נחיר ענק?', 1000, 340, GLD));
    });
    // d2: the best thrust
    const up = smooth(t, S('d3') - 0.5, 0.8);
    grp(window01(t, S('d2') - 0.05, S('d5') - 0.1, 0.5, 0.4), () => {
      const y = mixN(270, 76, up), sz = mixN(84, 42, up);
      const f = bigFormula(['p', '_e', '=', 'p', '_a'], 640, y, sz, C.text, 'center', { 0: { col: ORG }, 1: { col: ORG }, 3: { col: BLU }, 4: { col: BLU } });
      grp(1 - up, () => {
        text('הדחף הגבוה ביותר', 640, y - sz - 30, GLD, F.UI(30, 700));
        text('לחץ היציאה', f.items[0].x + 10, y + sz * 0.9, ORG, F.UI(22, 700));
        text('לחץ האוויר בחוץ', f.items[3].x + 30, y + sz * 0.9, BLU, F.UI(22, 700));
      });
      // d3-d4: three altitudes, three plumes
      PL.forEach((pl, i) => {
        const tp = [cue('d3', 0), cue('d4', 0), cue('d4', 1)][i], x = pl[0], ny = 278, ew = 66;
        grp(fade(t, tp, 0.5), () => {
          text(pl[1], x, 136, C.text, F.UI(24, 700));
          plumeDown(x, ny, ew, 250, pl[3], t, pl[4] && t > cue('d3', 2), 1);
          nozzleDown(x, ny, ew, 62);
          pressIn(x, ny, ew, pl[5] * (i === 0 ? 1.6 : 1), BLU);
          grp(fade(t, i === 0 ? cue('d3', 3) : i === 1 ? cue('d4', 0) + 1.2 : cue('d4', 2), 0.4), () => tagPad(pl[2], x, 556, i === 1 ? GRN : ORG, F.UI(22, 700)));
        });
      });
      grp(fade(t, cue('d3', 1), 0.4), () => text('האוויר לוחץ פנימה', 250 + 92, 250, BLU, F.UI(17, 700), 'left'));
      grp(fade(t, cue('d3', 2), 0.4), () => tagPad('יהלומי הלם', 250 + 70, 440, C.text, F.UI(18, 700), 'left'));
    });
  });
}

/* ------------------------------------------------------------------ D5 + E · first stage and upper stage, one engine with two nozzles */
function sceneDE(t) {
  const t0 = S('d5') - 0.2, tEnd = S('T6') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    grp(fade(t, S('e1') - 0.2, 0.4), () => kicker('מבט הנדסי', 640, 64, BLU));
    const ex = 150, rows = [{ y: 232, bell: 150, exit: 70, t: S('d5'), name: 'שלב ראשון', eps: 'יחס 15 עד 40', where: 'מהקרקע ועד גבוה באטמוספרה', ver: 'הגרסה לשלב הראשון' },
      { y: 452, bell: 360, exit: 132, t: cue('d5', 1), name: 'שלב עליון', eps: 'יחס של מאה ויותר', where: 'נדלק רק בריק', ver: 'גרסת הוואקום' }];
    rows.forEach((r, i) => {
      grp(fade(t, r.t, 0.5), () => {
        const s = 0.82, g = engineShape(ex, r.y, s, { bell: r.bell, exit: r.exit });
        if (i === 1) grp(window01(t, cue('d5', 2), S('e1'), 0.4, 0.4), () => {   // flow separation at the ground
          [-1, 1].forEach((sg) => { for (let k = 0; k < 5; k++) { const xx = g.xt + 120 + k * 36, rr = g.r(xx); dot(xx + 6, r.y + sg * (rr - 16), 5, hx(C.d, 'cc')); } });
          tagPad('ליד הקרקע: הזרם מתנתק מהדפנות', g.xt + 200, r.y + g.Re + 34, C.d, F.UI(19, 700));
        });
        const lx = 1150;
        const nameNow = t < S('e1') ? r.name : r.ver;
        text(nameNow, lx, r.y - 30, i === 0 ? ORG : BLU, F.UI(26, 700), 'right');
        text(r.eps, lx, r.y + 6, C.text, F.UI(21, 600), 'right');
        text(r.where, lx, r.y + 38, C.muted, F.UI(18, 600), 'right');
      });
    });
    // e1: the same chamber
    grp(fade(t, cue('e1', 1), 0.4), () => {
      const s = 0.82, x1 = ex - 10, x2 = ex + 166 * s + 6;
      ctx.save(); ctx.strokeStyle = GLD; ctx.lineWidth = 2.2; ctx.setLineDash([6, 5]); rrect(x1, 232 - 50, x2 - x1, 452 - 232 + 100, 14); ctx.stroke(); ctx.restore();
      tagPad('אותו תא', (x1 + x2) / 2, 342, GLD, F.UI(22, 700));
    });
    grp(fade(t, cue('e1', 2), 0.4), () => chip('בריק: פער של 10% ויותר בדחף הסגולי', 900, 342, GRN));
    // e2: a long nozzle is heavy and must fit inside the launcher
    grp(fade(t, cue('e2', 1), 0.4), () => {
      ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.setLineDash([8, 6]); ctx.strokeRect(ex - 30, 452 - 138, 500, 276); ctx.restore();
      text('דופן המשגר', ex - 40, 452, C.ink2, F.UI(17, 700), 'right');
      tagPad('כבד יותר', ex + 490, 452, C.d, F.UI(20, 700), 'left');
    });
  });
}

/* ------------------------------------------------------------------ F · the cone angle and the bell */
function sceneF(t) {
  const t0 = S('f1') - 0.2, tEnd = S('T7') + 0.4;
  const a1 = cue('f2', 1), ang = t < a1 ? 15 : mixN(15, 30, smooth(t, a1, 1.0)), aR = ang * D2R, lam = (1 + Math.cos(aR)) / 2;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    const x0 = 120, cy = 320, rt = 30, re = 150, len = (re - rt) / Math.tan(aR), xe = x0 + len, len15 = (re - rt) / Math.tan(15 * D2R);
    const bellA = fade(t, cue('f3', 0), 0.6);
    grp(1 - bellA, () => {
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.05)'; ctx.strokeStyle = C.ink2; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(x0, cy - rt); ctx.lineTo(xe, cy - re); ctx.lineTo(xe, cy + re); ctx.lineTo(x0, cy + rt); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x0, cy - rt); ctx.lineTo(xe, cy - re); ctx.moveTo(x0, cy + rt); ctx.lineTo(xe, cy + re); ctx.stroke(); ctx.restore();
      // the directions of the gas at the exit
      [-1, -0.5, 0, 0.5, 1].forEach((f) => { const y = cy + f * re, d = f * aR; arrow(xe, y, xe + Math.cos(d) * 64, y + Math.sin(d) * 64, f === 0 ? GRN : ORG, 3); });
      grp(window01(t, cue('f1', 2), S('f2') + 0.3, 0.4, 0.4), () => {   // the edge arrow split into its backward part
        const y = cy - re, d = -aR, L = 64;
        line(xe, y, xe + Math.cos(d) * L, y, GRN, 3, [5, 4]);
        tagPad('רק החלק שפונה לאחור דוחף', xe + 40, y - 46, GRN, F.UI(18, 700));
      });
      grp(window01(t, cue('f1', 1), S('f2') + 0.3, 0.4, 0.4), () => text('ליד הדופן: באלכסון', xe + 70, cy + re + 30, ORG, F.UI(18, 700), 'left'));
      // the angle mark
      grp(fade(t, S('f2'), 0.4), () => {
        ctx.save(); ctx.strokeStyle = GLD; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x0, cy - rt, 70, -aR, 0); ctx.stroke(); ctx.restore();
        line(x0, cy - rt, x0 + 90, cy - rt, hx(GLD, '88'), 1.5, [4, 4]);
        text(Math.round(ang) + '°', x0 + 100, cy - rt - 20, GLD, F.SN(22), 'left');
        line(x0 + len15, cy - re - 14, x0 + len15, cy + re + 14, C.muted, 1.2, [3, 5]);
        grp(fade(t, a1 + 0.6, 0.4), () => text('אורך ב-15°', x0 + len15, cy + re + 34, C.muted, F.UI(16, 600)));
      });
    });
    // f3: the bell, shorter than the 15° cone, the gas leaves almost straight
    grp(bellA, () => {
      const bl = len15 * 0.8, bxE = x0 + bl, br = (u) => rt + (re - rt) * (1 - Math.pow(1 - u, 2.4));
      ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(x0, cy - rt); ctx.lineTo(x0 + len15, cy - re); ctx.moveTo(x0, cy + rt); ctx.lineTo(x0 + len15, cy + re); ctx.stroke(); ctx.restore();
      text('חרוט של 15°', x0 + len15 + 10, cy - re - 8, C.muted, F.UI(17, 600), 'left');
      ctx.save(); ctx.strokeStyle = GLD; ctx.lineWidth = 4.5;
      [-1, 1].forEach((sg) => { ctx.beginPath(); for (let k = 0; k <= 40; k++) { const u = k / 40, x = x0 + bl * u, y = cy + sg * br(u); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); });
      ctx.restore();
      [-1, -0.5, 0, 0.5, 1].forEach((f) => { const y = cy + f * re * 0.98, d = f * 5 * D2R; arrow(bxE, y, bxE + Math.cos(d) * 64, y + Math.sin(d) * 64, GLD, 3); });
      tagPad('פעמון: קצר יותר, ומאבד פחות', x0 + bl / 2, cy, GLD, F.UI(22, 700));
      text('כ-80% מאורך החרוט', x0 + bl / 2, cy + 40, C.text, F.UI(18, 600));
    });
    // f2: the loss against the angle
    grp(fade(t, S('f2'), 0.5), () => {
      const bx = 830, by = 190, bw = 350, bh = 270, P = plotBox(bx, by, bw, bh, { x0: 0, x1: 40, y0: 0.9, y1: 1.0 });
      P.frame();
      [0, 10, 20, 30, 40].forEach((v) => { line(P.X(v), by + bh, P.X(v), by + bh + 6, C.ink2, 1.5); text(v + '°', P.X(v), by + bh + 22, C.ink2, F.SN(15)); });
      [0.92, 0.96, 1.0].forEach((v) => { line(bx - 6, P.Y(v), bx, P.Y(v), C.ink2, 1.5); text(Math.round(v * 100) + '%', bx - 10, P.Y(v), C.ink2, F.SN(15), 'right'); });
      text('חצי זווית הפתיחה', bx + bw / 2, by + bh + 48, C.ink2, F.UI(17, 700));
      text('מהתנע לאחור', bx + bw, by - 18, GRN, F.UI(17, 700), 'right');
      P.curve((a) => (1 + Math.cos(a * D2R)) / 2, 0, 40, 80, GRN, 3);
      dot(P.X(ang), P.Y(lam), 8, GLD); circle(P.X(ang), P.Y(lam), 14, hx(GLD, '88'), 2);
      tagPad('הפסד ' + (ang < 16 ? '1.7%' : ang > 29 ? 'כמעט 7%' : fmt((1 - lam) * 100, 1) + '%'), P.X(ang) - 16, P.Y(lam) + 36, GLD, F.UI(19, 700), 'right');
    });
  });
}

/* ------------------------------------------------------------------ G · three takeaways and the closing card */
function sceneG(t) {
  const items = [
    (x, y) => { itemText('מהירות הפליטה גדלה עם השורש של הטמפרטורה חלקי המסה המולקולרית', x, y - 22, C.text, 28); itemText('לכן מימן, הקל מכולם, הוא השיא של הכימיה', x, y + 24, C.ink2, 24); },
    (x, y) => { itemText('נחיר דה לבאל מאיץ את הגז עד מהירות הקול בצוואר', x, y - 16, C.text, 30); itemText('ומעבר לה, בחלק המתרחב', x, y + 26, C.ink2, 24); },
    (x, y) => { itemText('הדחף הגבוה ביותר: כשלחץ היציאה שווה ללחץ שבחוץ', x, y - 16, C.text, 30); itemText('לכן לשלב הראשון נחיר בינוני, ולשלב העליון נחיר ענק', x, y + 26, C.ink2, 24); },
  ];
  takeaways(t, S('g1'), S('g5') + 0.2, items, [cue('g2', 0), cue('g3', 0), cue('g4', 0)]);
  closingCard(t, S('g5') - 0.1, 1e9, cue('g5', 0), cue('g5', 1));
}

window.VIDEO = makeVideo({
  init() {
    NZT = null;
    TAGS.push([S('a3'), S('a4'), ['איור להמחשה'], null]);
    TAGS.push([S('c1'), S('c5'), ['איור להמחשה', 'הזמן מואט'], null]);
    TAGS.push([S('d3'), S('d5'), ['איור להמחשה'], null]);
  },
  scenes(t) {
    if (t < S('a1') + 0.2) sceneS(t);
    if (t > S('a1') - 0.3 && t < S('T2') + 0.4) sceneA(t);
    if (t > S('b1') - 0.3 && t < S('T3') + 0.4) sceneB(t);
    if (t > S('c1') - 0.3 && t < S('d2')) sceneC(t);
    if (t > S('d1') - 0.3 && t < S('T5') + 0.4) sceneD(t);
    if (t > S('d5') - 0.3 && t < S('T6') + 0.4) sceneDE(t);
    if (t > S('f1') - 0.3 && t < S('T7') + 0.4) sceneF(t);
    if (t > S('g1') - 0.3) sceneG(t);
  },
});
