/* Space engineering, chapter 2 "הנעה רקטית", topic 5 summary video: "משגרים: שלבים, הפסדים ומסלול השיגור" (Hebrew only).
   Narration rows and cue words: tools/video/hn02_t5_script.py. Timeline: courses/spaceeng/chapters/02-propulsion/videos/t5/.
   Loaded after core.js, ch01_kit.js and hn02_kit.js. The video opens the topic page and sums up the whole topic.
   Scenes: S title and the three ideas · A stages: dead weight, a stack that drops its empty stages, the velocity changes add
   up, launch mass per tonne of payload (1, 2, 3, 4 stages; kerosene and hydrogen), failure points, two stages and side
   boosters, the two kinds of engine · B losses: 7.8 against 9.4, the hovering rocket, the gravity loss at thrust-to-weight
   1.3 and 3, the losses of a real launcher · C the way up: the gravity turn, three pitch kicks (the first stage of the
   topic's sim), max Q, steering with a gimbal · D the launch site: the ground's speed, inclination and latitude, over the sea
   · G three takeaways and the closing card.
   Every time is a row start S(), a cue() or a row end. Numbers as in the topic's sims (sims/topic-05.js). */
'use strict';

const ORG = C.b, BLU = C.a, GRN = C.c, GLD = C.star, PUR = C.e, PNK = C.d;
const G0 = 9.80665;

/* ------------------------------------------------------------------ the numbers of the topic's sims */
// launch mass per tonne of payload, N equal stages sharing 9,400 m/s (sims/topic-05.js, stack())
function stackMass(N, isp, eps) {
  const R = Math.exp(9400 / N / (isp * G0)), x = 1 / R - eps / (1 - eps) * (1 - 1 / R);
  return x > 0 ? Math.pow(1 / x, N) : null;
}
const KL = [1, 2, 3, 4].map((n) => stackMass(n, 340, 0.08)), HL = [1, 2].map((n) => stackMass(n, 450, 0.10)), KL10 = stackMass(10, 340, 0.08);
// the first stage of the topic's sim t5-ascent: a vertical rise, a pitch kick at 60 m/s, then a gravity turn
const LV = { m0: 550e3, mp: 410e3, tsl: 7.6e6, ispSl: 282, ispVac: 311, area: 10.8, vKick: 60 }, HS = 7.2, REm = 6371e3;
function ascent(kickDeg) {
  const rho = (h) => 1.225 * Math.exp(-h / (HS * 1000)), snd = (h) => h < 11000 ? 340 - 0.0039 * h : 297;
  const cd = (M) => M < 0.8 ? 0.3 : M < 1.1 ? 0.3 + (M - 0.8) / 0.3 * 0.22 : M < 1.5 ? 0.52 : M < 4 ? 0.52 - (M - 1.5) / 2.5 * 0.27 : 0.25;
  const tvac = LV.tsl * LV.ispVac / LV.ispSl, mdot = LV.tsl / (LV.ispSl * G0);
  let t = 0, v = 0, gam = Math.PI / 2, x = 0, h = 0, m = LV.m0, kicked = false, next = 0;
  const dt = 0.05, pts = [];
  while (m > LV.m0 - LV.mp) {
    const pr = Math.exp(-h / (HS * 1000)), T = LV.tsl + (tvac - LV.tsl) * (1 - pr), q = 0.5 * rho(h) * v * v;
    const D = q * cd(v / snd(h)) * LV.area, g = G0 * Math.pow(REm / (REm + h), 2);
    if (t >= next) { pts.push({ t: t, x: x / 1000, h: h / 1000, v: v, q: q / 1000 }); next += 0.5; }
    if (!kicked && v >= LV.vKick) { gam = Math.PI / 2 - kickDeg * D2R; kicked = true; }
    if (kicked && v > 1) gam += -(g / v - v / (REm + h)) * Math.cos(gam) * dt;
    v += (T / m - D / m - g * Math.sin(gam)) * dt; x += v * Math.cos(gam) * dt; h += v * Math.sin(gam) * dt; m -= mdot * dt; t += dt;
    if (h < 0) break;
  }
  pts.push({ t: t, x: x / 1000, h: h / 1000, v: v, q: 0 });
  return pts;
}
const ASC = { k0: ascent(0), k22: ascent(2.2), k4: ascent(4) };
// the stage of sim t5-gravity: c = 3,000 m/s, mass ratio 4, straight up
const GRAV = (tw) => { const T = tw * G0, tb = 0.75 * 3000 / T; return { tb: tb, vid: (t) => -3000 * Math.log(1 - T * t / 3000), v: (t) => -3000 * Math.log(1 - T * t / 3000) - G0 * t }; };

/* ------------------------------------------------------------------ drawings */
// one stage seen from the side: centre x, body bottom yb, width w, body height h, fuel 0..1 (the tank's fill from the bottom).
// o {fire 0..1, t, top 'fairing', exit (nozzle exit half-width / w), nl (nozzle length / w), lab}
function stageBody(x, yb, w, h, fuel, o) {
  o = o || {};
  const nl = w * (o.nl || 0.34), ex = w * (o.exit || 0.3), th = w * 0.16;
  if (o.fire > 0) { ctx.save(); ctx.translate(x, yb + nl); ctx.scale(w / 38, w / 64); plume(o.fire, o.t || 0); ctx.restore(); }
  ctx.save(); ctx.fillStyle = '#5d6678'; ctx.beginPath(); ctx.moveTo(x - th, yb); ctx.lineTo(x + th, yb); ctx.quadraticCurveTo(x + th * 1.2, yb + nl * 0.6, x + ex, yb + nl); ctx.lineTo(x - ex, yb + nl); ctx.quadraticCurveTo(x - th * 1.2, yb + nl * 0.6, x - th, yb); ctx.fill(); ctx.restore();
  ctx.save(); rrect(x - w / 2, yb - h, w, h, 6); ctx.clip();
  ctx.fillStyle = hx(C.panel3, 'ff'); ctx.fillRect(x - w / 2, yb - h, w, h);
  const fh = (h - 8) * clamp(fuel);
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#ffb889'); g.addColorStop(0.6, ORG); g.addColorStop(1, '#c96a3a');
  ctx.fillStyle = g; ctx.fillRect(x - w / 2 + 4, yb - 4 - fh, w - 8, fh);
  ctx.restore();
  ctx.save(); rrect(x - w / 2, yb - h, w, h, 6); ctx.strokeStyle = BODY2; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
  if (o.top === 'fairing') {
    const y0 = yb - h, nh = w * 1.0;
    ctx.save(); ctx.beginPath(); ctx.moveTo(x - w / 2, y0); ctx.bezierCurveTo(x - w / 2, y0 - nh * 0.55, x - w * 0.22, y0 - nh * 0.95, x, y0 - nh); ctx.bezierCurveTo(x + w * 0.22, y0 - nh * 0.95, x + w / 2, y0 - nh * 0.55, x + w / 2, y0); ctx.closePath();
    const gf = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gf.addColorStop(0, '#f4f6fa'); gf.addColorStop(0.55, BODY); gf.addColorStop(1, BODY2);
    ctx.fillStyle = gf; ctx.fill(); ctx.restore();
    ctx.save(); rrect(x - w * 0.22, y0 - nh * 0.55, w * 0.44, nh * 0.42, 5); ctx.fillStyle = hx(GRN, 'ee'); ctx.fill(); ctx.restore();
  }
}
// a launcher of stages stacked from the bottom: stages [{h, fuel, fire, top, w, nl}] bottom first; returns the y of each joint
function stageStack(x, yb, w, stages, t) {
  let y = yb; const joints = [];
  stages.forEach((s, i) => {
    if (s.skip) { y -= s.h + (i ? w * 0.3 : 0); joints.push(y); return; }
    stageBody(x, y, s.w || w, s.h, s.fuel, { fire: s.fire, t: t, top: s.top, nl: s.nl, exit: s.exit });
    y -= s.h; joints.push(y);
    if (i < stages.length - 1) y -= 0;
  });
  return joints;
}
// a rocket engine pointing down: (x, y) the top of the chamber; len the bell length, ex the exit half-width (px)
function bellV(x, y, len, ex, o) {
  o = o || {};
  const cw = 34, ch = 52, th = 13;
  if (o.fire > 0) { const ps = o.ps || 1; ctx.save(); ctx.translate(x, y + ch + 20 + len); ctx.scale(ps * ex / 30, ps); plume(o.fire, o.t || 0); ctx.restore(); }
  ctx.save();
  const g = ctx.createLinearGradient(x - ex, 0, x + ex, 0); g.addColorStop(0, '#c7ccd6'); g.addColorStop(0.5, '#8e97a8'); g.addColorStop(1, '#4e5768');
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(x - cw, y); ctx.lineTo(x + cw, y); ctx.lineTo(x + cw, y + ch); ctx.quadraticCurveTo(x + th, y + ch + 6, x + th, y + ch + 20);
  ctx.quadraticCurveTo(x + th + (ex - th) * 0.35, y + ch + 20 + len * 0.55, x + ex, y + ch + 20 + len);
  ctx.lineTo(x - ex, y + ch + 20 + len); ctx.quadraticCurveTo(x - th - (ex - th) * 0.35, y + ch + 20 + len * 0.55, x - th, y + ch + 20);
  ctx.quadraticCurveTo(x - th, y + ch + 6, x - cw, y + ch); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
  return y + ch + 20 + len;
}
function warnTri(x, y, s, col) {                     // a warning triangle with "!"
  ctx.save(); ctx.fillStyle = hx(col, '33'); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s * 1.05, y + s * 0.8); ctx.lineTo(x - s * 1.05, y + s * 0.8); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  text('!', x, y + s * 0.15, col, F.UI(Math.round(s * 1.1), 800));
}
function pathPts(pts, n) {                            // resample a polyline to n points of equal arc length; returns [[x, y]...]
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const out = []; let j = 1;
  for (let k = 0; k <= n; k++) {
    const s = L[L.length - 1] * k / n; while (j < L.length - 1 && L[j] < s) j++;
    const u = (s - L[j - 1]) / ((L[j] - L[j - 1]) || 1); out.push([mixN(pts[j - 1][0], pts[j][0], u), mixN(pts[j - 1][1], pts[j][1], u)]);
  }
  return out;
}
function polyline(pts, p, col, w, dash) {             // draw the first fraction p of a resampled path
  if (p <= 0) return; const m = Math.max(1, Math.round((pts.length - 1) * clamp(p)));
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= m; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.stroke(); ctx.restore();
}
function hBar(x, y, w, h, col, a) { if (w <= 0.5) return; grp(a === undefined ? 1 : a, () => { ctx.save(); rrect(x, y - h / 2, w, h, Math.min(8, h / 2)); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }); }

/* ------------------------------------------------------------------ S · title and the three ideas */
function sceneS(t) {
  topicTitle(t, 0.3, cue('s2', 2) - 0.2, 'פרק 2 · נושא 5 · סיכום', 'משגרים: שלבים, הפסדים ומסלול השיגור', 'איך משגרים מגיעים למסלול כמה פעמים בשבוע?');
  grp(window01(t, cue('s2', 2) - 0.2, S('a1') - 0.1, 0.4, 0.5), () => {
    const ideas = [['שלבים', cue('s2', 2), ORG], ['הדרך למעלה', cue('s2', 3), GLD], ['מקום השיגור', cue('s2', 4), BLU]];
    ideas.forEach((d, i) => {
      const cx = X(300 + i * 340), p = pop(t, d[1], 0.45);
      popAt(p, cx, 360, () => {
        card(cx - 140, 210, 280, 300, hx(d[2], '99'));
        if (i === 0) stageStack(cx, 380, 44, [{ h: 90, fuel: 0.15 }, { h: 56, fuel: 1, top: 'fairing' }], t);
        if (i === 1) {
          line(cx - 110, 400, cx + 110, 400, C.ink2, 2);
          const pts = []; for (let k = 0; k <= 30; k++) { const u = k / 30; pts.push([cx - 90 + 200 * u, 400 - 150 * Math.sin(u * Math.PI / 2) * (1 - 0.15 * u)]); }
          polyline(pts, smooth(t, d[1] + 0.1, 0.8), GLD, 4);
          dot(cx - 90, 400, 6, C.text);
        }
        if (i === 2) {
          earth(cx, 320, 80);
          ctx.save(); ctx.strokeStyle = hx(C.text, '66'); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(cx, 320, 80, 22, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
          arrowP(cx - 40, 342, cx + 40, 342, smooth(t, d[1] + 0.2, 0.6), GLD, 3.5);
        }
        text(d[0], cx, 470, d[2], F.UI(34, 700));
      });
    });
  });
}

/* ------------------------------------------------------------------ A · stages */
function sceneA(t) {
  const t0 = S('a1') - 0.2, tEnd = S('T2') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // a1: one stage that empties, then a stack that drops its empty stage
    grp(window01(t, t0, S('a2') + 0.1, 0.5, 0.4), () => {
      const x = 640, yb = 505, w = 96;
      grp(1 - fade(t, cue('a1', 1), 0.5), () => {
        const f = 1 - 0.85 * smooth(t, t0 + 0.2, 1.6), h = 340;
        stageBody(x, yb, w, h, f, { fire: f > 0.16 ? 0.6 : 0, t: t, top: 'fairing' });
        grp(fade(t, cue('a1', 0) + 1.0, 0.4), () => {
          ctx.save(); ctx.strokeStyle = PNK; ctx.lineWidth = 3; ctx.setLineDash([8, 6]); rrect(x - w / 2 - 8, yb - h - 4, w + 16, h * 0.82, 8); ctx.stroke(); ctx.restore();
          tagPad('מכל ריק: משקל מת', x + w / 2 + 24, yb - h * 0.55, PNK, F.UI(28, 700), 'left');
        });
      });
      grp(fade(t, cue('a1', 1), 0.5), () => {
        const drain = smooth(t, cue('a1', 2), 1.0), sep = smooth(t, cue('a1', 2) + 1.2, 1.8), up = smooth(t, cue('a1', 3), 1.6);
        // the falling first stage
        grp(1 - clamp((sep - 0.6) * 2.5), () => {
          ctx.save(); ctx.translate(x - 30 * sep, yb + 160 * sep); ctx.rotate(-0.35 * sep); ctx.translate(-x, -yb);
          stageBody(x, yb, w, 230, 1 - drain, { fire: drain < 0.98 ? 0.55 : 0, t: t });
          ctx.restore();
        });
        // the upper stage and the payload
        const y2 = yb - 230 - 32 * up;
        stageBody(x, y2, w, 120, 1 - 0.2 * up, { fire: t > cue('a1', 3) ? 0.8 : 0, t: t, top: 'fairing', nl: 0.4, exit: 0.36 });
        grp(window01(t, cue('a1', 1) + 1.0, cue('a1', 2) + 1.2, 0.4, 0.3), () => {
          text('שלב 1', x + w / 2 + 22, yb - 115, ORG, F.UI(26, 700), 'left');
          text('שלב 2', x + w / 2 + 22, yb - 290, BLU, F.UI(26, 700), 'left');
          text('מטען', x + w / 2 + 22, yb - 390, GRN, F.UI(22, 700), 'left');
        });
        grp(window01(t, cue('a1', 2) + 1.4, cue('a1', 3) + 0.3, 0.4, 0.3), () => tagPad('נפרד ונופל', x - w / 2 - 60, yb - 40, ORG, F.UI(26, 700), 'right'));
        grp(fade(t, cue('a1', 3) + 0.4, 0.4), () => tagPad('משגר קל בהרבה', x + w / 2 + 30, y2 - 60, GRN, F.UI(26, 700), 'left'));
      });
    });
    // a2: every stage has its own mass ratio, the velocity changes add up
    grp(window01(t, S('a2') - 0.1, S('a3') - 0.05, 0.5, 0.4), () => {
      const x = 960, yb = 560, w = 80;
      grp(fade(t, cue('a2', 0), 0.4), () => {
        stageStack(x, yb, w, [{ h: 200, fuel: 1 }, { h: 110, fuel: 1, top: 'fairing', nl: 0.4, exit: 0.36 }], t);
        bracketR(x + w / 2 + 16, yb - 200, yb, ORG); bracketR(x + w / 2 + 16, yb - 310, yb - 204, BLU);
        text('יחס מסות משלו', x + w / 2 + 44, yb - 100, ORG, F.UI(22, 700), 'left');
        text('יחס מסות משלו', x + w / 2 + 44, yb - 257, BLU, F.UI(22, 700), 'left');
      });
      // the velocity change column, bottom up
      const cx = 480, base = 560, d1 = 220, d2 = 200;
      grp(fade(t, cue('a2', 1), 0.4), () => {
        const p1 = smooth(t, cue('a2', 1), 0.7), p2 = smooth(t, cue('a2', 1) + 0.7, 0.7);
        ctx.save(); rrect(cx - 55, base - d1 * p1, 110, d1 * p1, 8); ctx.fillStyle = hx(ORG, 'cc'); ctx.fill(); ctx.restore();
        if (p2 > 0) { ctx.save(); rrect(cx - 55, base - d1 - 4 - d2 * p2, 110, d2 * p2, 8); ctx.fillStyle = hx(BLU, 'cc'); ctx.fill(); ctx.restore(); }
        grp(fade(t, cue('a2', 1) + 0.4, 0.3), () => bigFormula(['Δ', 'v', '_1'], cx, base - d1 / 2, 40, C.sky));
        grp(fade(t, cue('a2', 1) + 1.1, 0.3), () => bigFormula(['Δ', 'v', '_2'], cx, base - d1 - 4 - d2 / 2, 40, C.sky));
        curveArrow(x - w / 2 - 14, yb - 100, cx + 70, base - d1 / 2, -40, smooth(t, cue('a2', 1) + 0.1, 0.5), hx(ORG, 'cc'), 2.5);
        curveArrow(x - w / 2 - 14, yb - 257, cx + 70, base - d1 - d2 / 2, -40, smooth(t, cue('a2', 1) + 0.8, 0.5), hx(BLU, 'cc'), 2.5);
      });
      grp(fade(t, cue('a2', 1) + 1.6, 0.4), () => {
        bracketR(cx - 80, base - d1 - d2 - 4, base, GLD, -1);
        bigFormula(['Δ', 'v', '=', 'Δ', 'v', '_1', '+', 'Δ', 'v', '_2'], 640, 110, 48, C.text, 'center', { 0: { col: GLD }, 1: { col: GLD } });
        text('סך הכול', cx - 104, base - (d1 + d2) / 2, GLD, F.UI(24, 700), 'right');
      });
    });
    // a3-a4: launch mass per tonne of payload
    grp(window01(t, S('a3') - 0.1, cue('a4', 2) + 0.7, 0.5, 0.5), () => {
      const yb = 540, k = 380 / 50, bw = 82;
      grp(fade(t, cue('a3', 0), 0.4), () => {
        text('טון בהמראה לכל טון מטען', 640, 86, C.ink2, F.UI(24, 700));
        line(120, yb, 1180, yb, C.line, 2);
        text('נפט וחמצן · מבנה 8%', 935, 136, ORG, F.UI(26, 700));
      });
      const bar = (x, v, col, t1, lab) => grp(fade(t, t1, 0.3), () => {
        const p = smooth(t, t1, 0.7), h = v * k * p;
        ctx.save(); rrect(x - bw / 2, yb - h, bw, h, 6); ctx.fillStyle = hx(col, 'cc'); ctx.fill(); ctx.restore();
        ctx.save(); ctx.fillStyle = GLD; ctx.fillRect(x - bw / 2 + 3, yb - h, bw - 6, Math.min(h, k)); ctx.restore();
        grp(fade(t, t1 + 0.5, 0.3), () => text(fmt(v, v < 20 ? 1 : 0), x, yb - h - 20, C.text, F.UI(28, 700)));
        text(lab, x, yb + 28, C.ink2, F.UI(20, 700));
      });
      const xs = [1100, 990, 880, 770];
      // one stage cannot reach
      grp(fade(t, cue('a3', 1), 0.3), () => {
        const p = smooth(t, cue('a3', 1), 0.8);
        ctx.save(); ctx.strokeStyle = PNK; ctx.lineWidth = 2.5; ctx.setLineDash([7, 6]); ctx.strokeRect(xs[0] - bw / 2, yb - 360 * p, bw, 360 * p); ctx.restore();
        arrowP(xs[0], yb - 300, xs[0], yb - 380, p, PNK, 3);
        text('שלב 1', xs[0], yb + 28, C.ink2, F.UI(20, 700));
        grp(fade(t, cue('a3', 1) + 0.6, 0.3), () => { crossMark(xs[0], yb - 200, 2.2, PNK); tagPad('לא מגיע', xs[0], yb - 130, PNK, F.UI(24, 700)); });
      });
      bar(xs[1], KL[1], ORG, cue('a3', 2), '2 שלבים');
      grp(window01(t, cue('a3', 2) + 1.0, cue('a4', 0), 0.4, 0.3), () => { leaderTo(xs[1] - bw / 2 - 4, yb - KL[1] * k + 4, 860, yb - KL[1] * k - 30, GLD); text('טון מטען', 852, yb - KL[1] * k - 30, GLD, F.UI(20, 700), 'right'); });
      grp(fade(t, cue('a3', 3), 0.4), () => text('מימן וחמצן · מבנה 10%', 395, 136, BLU, F.UI(26, 700)));
      bar(450, HL[0], BLU, cue('a3', 3) + 0.2, 'שלב 1');
      bar(340, HL[1], BLU, cue('a3', 3) + 0.8, '2 שלבים');
      // a4: more stages add less
      grp(fade(t, cue('a4', 0), 0.4), () => chip('ולמה לא 10 שלבים?', 640, 196, C.text));
      bar(xs[2], KL[2], ORG, cue('a4', 0) + 0.3, '3 שלבים');
      bar(xs[3], KL[3], ORG, cue('a4', 0) + 0.8, '4 שלבים');
      grp(fade(t, cue('a4', 1), 0.4), () => tagPad('10 שלבים: עדיין ' + fmt(KL10) + ' טון', 935, 236, ORG, F.UI(22, 700)));
    });
    // a4: the price of a stage, then two stages and side boosters
    grp(window01(t, cue('a4', 2) + 0.5, S('a5') - 0.05, 0.4, 0.4), () => {
      [['מנועים משלו', 0.6], ['מנגנון הפרדה', 1.5], ['הדלקה באוויר', 2.2]].forEach((r, i) => {
        const y = 200 + i * 100, t1 = cue('a4', 2) + r[1], p = pop(t, t1, 0.4);
        popAt(p, 1050, y, () => { warnTri(1110, y, 22, PNK); text(r[0], 1076, y + 2, C.text, F.UI(30, 700), 'right'); });
      });
      grp(fade(t, cue('a4', 2) + 3.4, 0.4), () => tagPad('עוד נקודות כשל, ועוד עלות', 1000, 500, PNK, F.UI(26, 700)));
      // two stages, then side boosters
      const x = 420, yb = 470, w = 84;
      grp(fade(t, cue('a4', 3), 0.4), () => {
        const sb = smooth(t, cue('a4', 4), 0.8);
        if (sb > 0) [-1, 1].forEach((sg) => {
          const bx = x + sg * (w / 2 + 26 + 40 * (1 - sb));
          grp(sb, () => stageBody(bx, yb, 40, 170, 1, { top: 'fairing', fire: 0.5, t: t, nl: 0.5, exit: 0.38 }));
        });
        stageStack(x, yb, w, [{ h: 230, fuel: 1, fire: 0.5 }, { h: 110, fuel: 1, top: 'fairing', nl: 0.4, exit: 0.36 }], t);
        text('2 שלבים', x + w / 2 + 70, yb - 330, C.text, F.UI(28, 700), 'left');
        text('רוב המשגרים', x + w / 2 + 70, yb - 292, C.ink2, F.UI(22, 600), 'left');
      });
      grp(fade(t, cue('a4', 4) + 0.5, 0.4), () => tagPad('מאיצי צד', x - w / 2 - 80, yb - 120, GLD, F.UI(24, 700), 'right'));
    });
    // a5: the engineering view: two kinds of engine
    grp(window01(t, S('a5') - 0.05, tEnd, 0.5, 0.5), () => {
      grp(fade(t, cue('a5', 0), 0.4), () => kicker('מבט הנדסי', 640, 86, GLD));
      grp(fade(t, cue('a5', 1), 0.4), () => {             // the first stage, right (first in reading order): short nozzle, big thrust, air below
        const x = 880;
        ctx.save(); const g = ctx.createLinearGradient(0, 300, 0, 560); g.addColorStop(0, rgba(BLU, 0)); g.addColorStop(1, rgba(BLU, 0.22)); ctx.fillStyle = g; ctx.fillRect(720, 300, 330, 260); ctx.restore();
        text('השלב הראשון', x, 150, ORG, F.UI(30, 700));
        bellV(x, 196, 60, 44, { fire: 1, t: t, ps: 1.15 });
        text('דחף גדול', x + 70, 236, C.text, F.UI(24, 700), 'left');
        text('נחיר קצר, לאוויר שלמטה', x + 70, 270, C.ink2, F.UI(20, 600), 'left');
        text('אוויר', 1030, 540, BLU, F.UI(20, 700), 'right');
      });
      grp(fade(t, cue('a5', 2), 0.4), () => {             // the upper stage, left: a big nozzle for vacuum
        const x = 330;
        text('השלב העליון', x, 150, BLU, F.UI(30, 700));
        bellV(x, 186, 140, 84, { fire: 0.4, t: t, ps: 1.1 });
        text('נחיר גדול לריק', x + 100, 300, C.text, F.UI(24, 700), 'left');
      });
      grp(fade(t, cue('a5', 3), 0.4), () => tagPad('כל ק"ג שנחסך בשלב העליון = עוד ק"ג מטען', 640, 540, GLD, F.UI(24, 700)));
      grp(fade(t, cue('a5', 4), 0.4), () => {
        chip('מימן וחמצן', 430, 380, BLU, 'left');
        chip('נדלקים שוב בחלל', 430, 432, BLU, 'left');
      });
    });
  });
}
function bracketR(x, y0, y1, col, dir) {               // a bracket from y0 to y1 at x, ticks toward -dir (default: ticks to the left)
  dir = dir || 1;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.beginPath();
  ctx.moveTo(x - dir * 8, y0); ctx.lineTo(x, y0); ctx.lineTo(x, y1); ctx.lineTo(x - dir * 8, y1); ctx.moveTo(x, (y0 + y1) / 2); ctx.lineTo(x + dir * 8, (y0 + y1) / 2); ctx.stroke(); ctx.restore();
}
function leaderTo(x0, y0, x1, y1, col) { line(x0, y0, x1, y1, hx(col, 'aa'), 1.5); dot(x0, y0, 3.5, col); }

/* ------------------------------------------------------------------ B · losses on the way up */
function sceneB(t) {
  const t0 = S('b1') - 0.2, tEnd = S('T3') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // b1: 7.8 against 9.4
    grp(window01(t, t0, S('b2') - 0.05, 0.5, 0.4), () => {
      const x0 = 190, k = 95, yA = 260, yB = 400;
      grp(fade(t, cue('b1', 0), 0.4), () => {
        hBar(x0, yA, 7.8 * k * smooth(t, cue('b1', 0), 0.8), 54, hx(BLU, 'cc'));
        text('מהירות במסלול נמוך: 7.8 ק"מ/ש\'', x0 + 7.8 * k, yA - 52, BLU, F.UI(26, 700), 'right');
      });
      grp(fade(t, cue('b1', 1), 0.4), () => {
        const p = smooth(t, cue('b1', 1), 0.9);
        hBar(x0, yB, 9.4 * k * p, 54, hx(ORG, 'cc'));
        text('תקציב Δv של משגר: כ-9.4', x0 + 9.4 * k, yB - 52, ORG, F.UI(26, 700), 'right');
        line(x0 + 7.8 * k, yA - 34, x0 + 7.8 * k, yB + 40, hx(C.text, '88'), 2, [6, 6]);
      });
      grp(fade(t, cue('b1', 2), 0.3), () => {
        const gx = x0 + 7.8 * k, gw = 1.6 * k;
        ctx.save(); ctx.strokeStyle = PNK; ctx.lineWidth = 3; rrect(gx, yB - 30, gw, 60, 8); ctx.stroke(); ctx.restore();
        grp(1 - fade(t, cue('b1', 3), 0.3), () => text('?', gx + gw / 2, yB + 2, C.text, F.UI(40, 800)));
        grp(fade(t, cue('b1', 3), 0.4), () => {
          ctx.save(); rrect(gx, yB - 27, gw, 54, 8); ctx.fillStyle = hx(PNK, 'dd'); ctx.fill(); ctx.restore();
          tagPad('בעיקר הפסד כבידה', gx + gw / 2, yB + 74, PNK, F.UI(28, 700));
        });
      });
    });
    // b2-b3: the speed of a stage that climbs straight up (sim t5-gravity)
    const P = plotBox(600, 150, 580, 360, { x0: 0, x1: 200, y0: 0, y1: 4500 }), A = GRAV(1.3), B = GRAV(3);
    grp(window01(t, S('b2') - 0.1, S('b4') - 0.05, 0.5, 0.4), () => {
      // the hovering rocket
      grp(window01(t, cue('b2', 0), cue('b3b', 0) - 0.1, 0.4, 0.4), () => {
        const x = 300, bob = 3 * Math.sin(t * 2.2);
        line(200, 560, 400, 560, C.ink2, 3); ctx.save(); ctx.fillStyle = hx(C.panel3, 'ff'); ctx.fillRect(250, 560, 100, 16); ctx.restore();
        rocket(x, 470 + bob, 1.1, 0, { flame: 1, t: t });
        tagPad('מהירות: 0', x, 130, C.text, F.UI(26, 700));
        grp(fade(t, cue('b2', 0) + 1.2, 0.4), () => text('כל הדלק הולך על כוח המשיכה', x, 170, PNK, F.UI(22, 700)));
      });
      grp(fade(t, cue('b2', 1), 0.4), () => {
        P.frame();
        [50, 100, 150, 200].forEach((v) => text(v + '', P.X(v), P.y + P.h + 24, C.muted, F.UI(17, 600)));
        [1000, 2000, 3000, 4000].forEach((v) => { text(fmt(v), P.x - 10, P.Y(v) + 6, C.muted, F.UI(16, 600), 'right'); line(P.x, P.Y(v), P.x + P.w, P.Y(v), hx(C.line, '66'), 1); });
        text('שניות', P.x + P.w, P.y + P.h + 52, C.ink2, F.UI(18, 600), 'right');
        text('מהירות (מ\'/ש\')', P.x, P.y - 18, C.ink2, F.UI(19, 600), 'left');
      });
      const pair = (M, col, t1, a) => {
        const p = smooth(t, t1, 1.4);
        P.curve(M.vid, 0, M.tb, 120, hx(GLD, 'cc'), 2.5, [7, 6], p);
        P.curve(M.v, 0, M.tb, 120, col, 4, null, p);
        grp(fade(t, t1 + 1.4, 0.4) * (a === undefined ? 1 : a), () => {
          P.clip(() => {
            ctx.save(); ctx.fillStyle = rgba(PNK, 0.28); ctx.beginPath();
            for (let k = 0; k <= 60; k++) { const tt = M.tb * k / 60; ctx.lineTo(P.X(tt), P.Y(M.vid(tt))); }
            for (let k = 60; k >= 0; k--) { const tt = M.tb * k / 60; ctx.lineTo(P.X(tt), P.Y(M.v(tt))); }
            ctx.closePath(); ctx.fill(); ctx.restore();
          });
        });
      };
      grp(fade(t, cue('b2', 1) + 0.2, 0.3), () => pair(A, BLU, cue('b2', 1) + 0.2));
      grp(window01(t, cue('b2', 1) + 1.0, cue('b3', 1), 0.4, 0.3), () => {
        text('בלי כבידה', P.X(A.tb) - 8, P.Y(A.vid(A.tb)) - 18, GLD, F.UI(20, 700), 'right');
        text('באמת', P.X(A.tb) - 8, P.Y(A.v(A.tb)) + 26, BLU, F.UI(20, 700), 'right');
      });
      grp(window01(t, cue('b2', 2), cue('b3', 1), 0.4, 0.3), () => tagPad('9.8 מ\'/ש\' בכל שנייה של טיפוס', P.x + 16, P.y + 34, PNK, F.UI(22, 700), 'left'));
      // b3: thrust-to-weight 1.3 and 3
      grp(fade(t, cue('b3', 1), 0.4), () => {
        const xe = P.X(A.tb) + 10;
        bracketR(xe, P.Y(A.vid(A.tb)), P.Y(A.v(A.tb)), PNK, -1);
        tagPad('1.3: כוח המשיכה לקח 1,750', P.X(196), P.Y(1250), PNK, F.UI(20, 700), 'right');
        tagPad('מתוך 4,150', P.X(196), P.Y(1250) + 32, C.ink2, F.UI(18, 600), 'right');
      });
      grp(fade(t, cue('b3', 2), 0.3), () => pair(B, GRN, cue('b3', 2)));
      grp(fade(t, cue('b3', 2) + 1.5, 0.4), () => {
        const xe = P.X(B.tb) + 10;
        bracketR(xe, P.Y(B.vid(B.tb)), P.Y(B.v(B.tb)), GRN, -1);
        tagPad('3: רק 750', xe + 18, (P.Y(B.vid(B.tb)) + P.Y(B.v(B.tb))) / 2, GRN, F.UI(22, 700), 'left');
      });
      // the price of a strong engine
      [['מנועים גדולים: משקל מת', cue('b3b', 0)], ['מהר מדי באוויר הצפוף: עומסים', cue('b3b', 0) + 0.6]].forEach((r, i) => {
        const p = pop(t, r[1], 0.4);
        popAt(p, 300, 240 + i * 90, () => { warnTri(520, 240 + i * 90, 18, ORG); text(r[0], 494, 242 + i * 90, C.text, F.UI(24, 700), 'right'); });
      });
      grp(fade(t, cue('b3b', 1), 0.4), () => {
        const p = pop(t, cue('b3b', 1), 0.45);
        popAt(p, 320, 450, () => { card(130, 410, 380, 84, GLD); text('רוב המשגרים: 1.2 עד 1.5', 320, 440, GLD, F.UI(28, 700)); text('יחס דחף למשקל בהמראה', 320, 474, C.ink2, F.UI(18, 600)); });
      });
    });
    // b4: the losses of a real launcher
    grp(window01(t, S('b4') - 0.1, tEnd, 0.5, 0.5), () => {
      const x0 = 150, k = 100, y = 340, H = 64, gx = x0 + 7.8 * k;
      grp(fade(t, cue('b4', 0), 0.4), () => {
        hBar(x0, y, 7.8 * k, H, hx(BLU, 'aa'));
        text('מהירות מסלולית: 7.8 ק"מ/ש\'', x0 + 3.9 * k, y + 2, C.sky, F.UI(26, 700));
        const p = smooth(t, cue('b4', 0) + 0.2, 0.8);
        ctx.save(); ctx.fillStyle = hx(PNK, 'ee'); ctx.fillRect(gx, y - H / 2, 1.1 * k * p, H); ctx.fillStyle = hx(PNK, '77'); ctx.fillRect(gx + 1.1 * k * p, y - H / 2, 0.5 * k * p, H); ctx.restore();
        grp(fade(t, cue('b4', 0) + 0.9, 0.4), () => { text('כבידה', gx + 0.8 * k, y - 70, PNK, F.UI(24, 700)); text('1.1 עד 1.6', gx + 0.8 * k, y - 44, PNK, F.UI(20, 700)); });
      });
      grp(fade(t, cue('b4', 1), 0.4), () => {
        const dx = gx + 1.6 * k;
        ctx.save(); ctx.fillStyle = hx(ORG, 'ee'); ctx.fillRect(dx, y - H / 2, 0.1 * k, H); ctx.fillStyle = hx(GRN, 'ee'); ctx.fillRect(dx + 0.1 * k, y - H / 2, 0.2 * k, H); ctx.restore();
        leaderTo(dx + 0.05 * k, y + H / 2 + 4, dx - 40, y + 86, ORG); text('גרר: 40 עד 160 מ\'/ש\'', dx - 46, y + 90, ORG, F.UI(20, 700), 'right');
        leaderTo(dx + 0.2 * k, y + H / 2 + 4, dx + 10, y + 132, GRN); text('היגוי: עשרות עד מאות', dx + 4, y + 136, GRN, F.UI(20, 700), 'right');
      });
      grp(fade(t, cue('b4', 2), 0.4), () => {
        const x1 = gx, x2 = gx + 2.0 * k;
        ctx.save(); ctx.strokeStyle = GLD; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(x1, y - 108); ctx.lineTo(x1, y - 120); ctx.lineTo(x2, y - 120); ctx.lineTo(x2, y - 108); ctx.stroke(); ctx.restore();
        text('1.5 עד 2 ק"מ/ש\' מעל המהירות המסלולית', x2, y - 148, GLD, F.UI(26, 700), 'right');
      });
      grp(fade(t, cue('b4', 2) + 2.2, 0.5), () => text('וסיבוב כדור הארץ מחזיר קצת: יוצא כ-9.4', 640, 540, C.ink2, F.UI(22, 600)));
    });
  });
}

/* ------------------------------------------------------------------ C · the way up */
const TURN = (() => {                                // the schematic path of c1: a vertical rise, a small tilt, a gravity turn
  const pts = [], P0 = [200, 560], P1 = [200, 468], a = 7 * D2R;
  for (let k = 0; k <= 10; k++) pts.push([P0[0], mixN(P0[1], P1[1], k / 10)]);
  const C1 = [P1[0] + Math.sin(a) * 230, P1[1] - Math.cos(a) * 230], C2 = [560, 170], P2 = [1100, 150];
  for (let k = 1; k <= 80; k++) {
    const u = k / 80, v = 1 - u;
    pts.push([v * v * v * P1[0] + 3 * v * v * u * C1[0] + 3 * v * u * u * C2[0] + u * u * u * P2[0], v * v * v * P1[1] + 3 * v * v * u * C1[1] + 3 * v * u * u * C2[1] + u * u * u * P2[1]]);
  }
  return pathPts(pts, 300);
})();
function sceneC(t) {
  const t0 = S('c1') - 0.2, tEnd = S('T4') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // c1: the gravity turn
    grp(window01(t, t0, S('c2') - 0.05, 0.5, 0.4), () => {
      ctx.save(); const g = ctx.createLinearGradient(0, 300, 0, 560); g.addColorStop(0, rgba(BLU, 0)); g.addColorStop(1, rgba(BLU, 0.16)); ctx.fillStyle = g; ctx.fillRect(80, 300, 1120, 260); ctx.restore();
      line(80, 560, 1200, 560, C.ink2, 3);
      grp(fade(t, cue('c1', 0), 0.4), () => {
        line(200, 560, 200, 100, hx(PNK, '99'), 2.5, [8, 8]);
        crossMark(200, 120, 1.6, PNK);
        grp(1 - fade(t, cue('c1', 1), 0.4), () => tagPad('לא ישר עד החלל', 220, 160, PNK, F.UI(24, 700), 'left'));
      });
      const ta = cue('c1', 1), tb = cue('c1', 2) + 0.6, te = S('c2') - 0.4;
      const u = t < tb ? 0.034 * smooth(t, ta, tb - ta) : 0.034 + 0.79 * clamp((t - tb) / (te - tb));
      const n = TURN.length - 1, i = Math.min(n - 1, Math.round(u * n)), pt = TURN[i], nx = TURN[i + 1];
      const ang = Math.atan2(nx[0] - pt[0], -(nx[1] - pt[1]));
      grp(fade(t, ta, 0.3), () => {
        polyline(TURN, u, GLD, 4);
        rocket(pt[0], pt[1], 0.32, ang, { flame: 1, t: t });
      });
      grp(fade(t, cue('c1', 1) + 0.3, 0.4), () => text('עולה אנכית', 222, 516, C.text, F.UI(22, 700), 'left'));
      grp(fade(t, cue('c1', 2), 0.4), () => {
        angleArc(200, 468, 70, 0, 7 * D2R, GLD, smooth(t, cue('c1', 2), 0.5));
        text('נוטה כמה מעלות', 230, 380, GLD, F.UI(22, 700), 'left');
      });
      grp(fade(t, cue('c1', 3), 0.4), () => {
        const ux = Math.sin(ang), uy = -Math.cos(ang), hx0 = pt[0] + ux * 80, hy0 = pt[1] + uy * 80;
        arrow(hx0, hy0, hx0 + ux * 90, hy0 + uy * 90, GLD, 4);
        tagPad('דחף בכיוון התנועה', hx0 + ux * 45, hy0 + uy * 45 - 34, GLD, F.UI(20, 700));
      });
      grp(fade(t, cue('c1', 4), 0.4), () => {
        arrow(pt[0] + 20, pt[1] + 10, pt[0] + 20, pt[1] + 100, PNK, 4);
        tagPad('כוח המשיכה מכופף', pt[0] + 20, pt[1] + 126, PNK, F.UI(20, 700));
      });
      grp(fade(t, cue('c1', 5), 0.4), () => term('פנייה בכבידה', 760, 420, GLD, 64, 1, smooth(t, cue('c1', 5) + 0.2, 0.8)));
    });
    // c2: three pitch kicks, the real first stage (to scale)
    const k = 3.3, P = plotBox(190, 120, 160 * k, 130 * k, { x0: 0, x1: 160, y0: 0, y1: 130 });
    grp(window01(t, S('c2') - 0.1, S('c4') - 0.05, 0.5, 0.4), () => {
      P.frame();
      P.clip(() => { ctx.save(); const g = ctx.createLinearGradient(0, P.Y(25), 0, P.Y(0)); g.addColorStop(0, rgba(BLU, 0)); g.addColorStop(1, rgba(BLU, 0.32)); ctx.fillStyle = g; ctx.fillRect(P.x, P.Y(25), P.w, P.Y(0) - P.Y(25)); ctx.restore(); });
      text('אוויר צפוף', P.x + P.w - 10, P.Y(4), BLU, F.UI(18, 700), 'right');
      [40, 80, 120, 160].forEach((v) => text(v + '', P.X(v), P.y + P.h + 24, C.muted, F.UI(17, 600)));
      [25, 50, 75, 100, 125].forEach((v) => text(v + '', P.x - 10, P.Y(v) + 6, C.muted, F.UI(16, 600), 'right'));
      text('גובה (ק"מ)', P.x, P.y - 18, C.ink2, F.UI(19, 600), 'left');
      text('מרחק (ק"מ)', P.x + P.w, P.y + P.h + 52, C.ink2, F.UI(18, 600), 'right');
      text('השלב הראשון, 149 שניות, בקנה מידה', 1000, 120, C.ink2, F.UI(20, 600));
      const run = (pts, col, t1, labs, ly) => grp(fade(t, t1, 0.3), () => {
        const p = smooth(t, t1, 1.6), m = Math.max(1, Math.round((pts.length - 1) * p));
        P.clip(() => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4.5; ctx.lineJoin = 'round'; ctx.beginPath(); for (let i = 0; i <= m; i++) ctx.lineTo(P.X(pts[i].x), P.Y(pts[i].h)); ctx.stroke(); ctx.restore(); });
        const e = pts[pts.length - 1];
        grp(fade(t, t1 + 1.5, 0.4), () => dot(P.X(e.x), P.Y(e.h), 7, col));
        grp(fade(t, t1 + 1.5, 0.4) * (1 - fade(t, cue('c3', 0) - 0.3, 0.4)), () => { labs.forEach((l, j) => text(l, P.X(e.x) + 18, (ly || P.Y(e.h)) + j * 30 - (labs.length - 1) * 15, j ? C.ink2 : col, F.UI(j ? 20 : 24, 700), 'left')); });
      });
      run(ASC.k22, GRN, cue('c2', 0), ['2.2 מעלות: כ-75 ק"מ', 'כ-3 ק"מ/ש\', 23 מעלות מעל האופק']);
      run(ASC.k0, PNK, cue('c2b', 0), ['בלי הטיה: 120 ק"מ', 'בלי מהירות אופקית'], P.Y(108));
      run(ASC.k4, ORG, cue('c2b', 1), ['4 מעלות: משתטח מוקדם', 'ונשאר באוויר הצפוף']);
      // c3: max Q of the 2.2 degree stage
      const Q = plotBox(820, 176, 380, 236, { x0: 0, x1: 150, y0: 0, y1: 42 }), q = ASC.k22, mq = q.reduce((a, b) => b.q > a.q ? b : a);
      grp(fade(t, cue('c3', 0), 0.4), () => {
        Q.frame();
        [30, 60, 90, 120, 150].forEach((v) => text(v + '', Q.X(v), Q.y + Q.h + 22, C.muted, F.UI(16, 600)));
        text('שניות', Q.x + Q.w, Q.y + Q.h + 46, C.ink2, F.UI(17, 600), 'right');
        text('הלחץ של האוויר על המשגר', Q.x, Q.y - 16, C.ink2, F.UI(18, 600), 'left');
        Q.curve((tt) => { const i = Math.min(q.length - 1, Math.round(tt * 2)); return q[i].q; }, 0, 148, 148, GLD, 3.5, null, smooth(t, cue('c3', 0) + 0.2, 1.2));
        grp(fade(t, cue('c3', 0) + 1.3, 0.4), () => { dot(Q.X(mq.t), Q.Y(mq.q), 8, PNK); circle(Q.X(mq.t), Q.Y(mq.q), 14, PNK, 2); tagPad('הלחץ הדינמי המרבי', Q.X(mq.t) + 20, Q.Y(mq.q) - 26, PNK, F.UI(20, 700), 'left'); });
      });
      grp(fade(t, cue('c3', 1), 0.4), () => {
        const ix = q.findIndex((p) => p.t >= mq.t), pp = q[ix];
        dot(P.X(pp.x), P.Y(pp.h), 8, PNK); circle(P.X(pp.x), P.Y(pp.h), 14, PNK, 2);
        text('כדקה אחרי ההמראה, 11 עד 14 ק"מ', 1010, 480, C.text, F.UI(22, 700));
        text('בשלב הזה: 63 שניות, 11 ק"מ', 1010, 510, C.ink2, F.UI(18, 600));
      });
      grp(fade(t, cue('c3', 2), 0.4), () => tagPad('משגרים רבים מנמיכים את הדחף לפניו', 1010, 552, GLD, F.UI(22, 700)));
    });
    // c4: steering: a broom on a palm, the gimbal, the guidance loop
    grp(window01(t, S('c4') - 0.1, tEnd, 0.5, 0.5), () => {
      const wob = Math.sin((t - S('c4')) * 1.7);
      grp(fade(t, cue('c4', 1), 0.4), () => {             // the broom, right (first in reading order)
        const px = 1020, py = 520, a = 0.06 * wob;
        ctx.save(); ctx.fillStyle = '#e6b98c';
        ctx.beginPath(); ctx.ellipse(px + 6, py + 22, 50, 22, 0, 0, 2 * Math.PI); ctx.fill();
        [[-40, 6], [-14, 0], [12, 2], [36, 10]].forEach((f) => { ctx.beginPath(); ctx.ellipse(px + f[0], py + 4 + f[1], 10, 18, 0, 0, 2 * Math.PI); ctx.fill(); });
        ctx.restore();
        ctx.save(); ctx.translate(px, py); ctx.rotate(a);
        line(0, 0, 0, -290, '#b08350', 8);
        ctx.fillStyle = '#6b4b2a'; ctx.fillRect(-16, -306, 32, 18);
        ctx.fillStyle = '#d8b25a'; ctx.beginPath(); ctx.moveTo(-14, -304); ctx.lineTo(14, -304); ctx.lineTo(50, -392); ctx.lineTo(-50, -392); ctx.closePath(); ctx.fill();
        for (let k = -4; k <= 4; k++) line(k * 3, -304, k * 11.5, -392, '#a8812f', 1.6);
        ctx.restore();
        text('מטאטא על כף היד', px, 584, C.text, F.UI(24, 700));
      });
      // the rocket with a gimballed engine
      const rx = 600, ry = 500, s = 1.5, rot = 0.05 * wob, gim = 0.14 * Math.sin((t - S('c4')) * 1.7 + 1.2);
      grp(fade(t, cue('c4', 0), 0.4), () => {
        ctx.save(); ctx.translate(rx, ry); ctx.rotate(rot);
        ctx.save(); ctx.rotate(gim); ctx.translate(0, 0); plume(0.9, t);
        ctx.fillStyle = '#7b8496'; ctx.beginPath(); ctx.moveTo(-9, -6); ctx.lineTo(9, -6); ctx.lineTo(18, 30); ctx.lineTo(-18, 30); ctx.closePath(); ctx.fill(); ctx.restore();
        ctx.translate(0, -8);
        const g = ctx.createLinearGradient(-22 * s, 0, 22 * s, 0); g.addColorStop(0, '#f4f6fa'); g.addColorStop(0.55, BODY); g.addColorStop(1, BODY2);
        ctx.fillStyle = g; ctx.fillRect(-22, -230, 44, 230);
        ctx.beginPath(); ctx.moveTo(-22, -230); ctx.quadraticCurveTo(-20, -272, 0, -290); ctx.quadraticCurveTo(20, -272, 22, -230); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#4a5466'; ctx.fillRect(-22, -120, 44, 4);
        dot(0, -8, 6, GLD);
        grp(fade(t, cue('c4', 2) + 0.6, 0.4), () => { dot(0, -120, 9, C.text); circle(0, -120, 15, C.text, 2); });
        ctx.restore();
        line(rx - 140, ry - 20, rx + 140, ry - 20, hx(C.ink2, '00'), 1);
      });
      grp(fade(t, cue('c4', 2), 0.4), () => {
        tagPad('מפרק הטיה', rx + 40, ry + 4, GLD, F.UI(22, 700), 'left');
        grp(fade(t, cue('c4', 2) + 0.6, 0.4), () => tagPad('מרכז הכובד', rx + 44, ry - 128, C.text, F.UI(20, 700), 'left'));
        grp(fade(t, cue('c4', 2) + 1.2, 0.4), () => {
          const ux = -Math.sin(gim + rot), uy = -Math.cos(gim + rot);
          line(rx, ry - 8, rx + ux * 260, ry - 8 + uy * 260, hx(GLD, 'bb'), 2.5, [6, 6]);
          curveArrow(rx - 60, ry - 250, rx + 60, ry - 250, -30, 1, PNK, 3);
          tagPad('הדחף לא עובר במרכז הכובד: המשגר מסתובב', rx, 140, PNK, F.UI(20, 700));
        });
      });
      // the guidance loop, left
      grp(fade(t, cue('c4', 3), 0.4), () => {
        const bx = 230, boxes = [['ג\'ירוסקופים ומדי תאוצה', 250, BLU], ['מחשב הניווט', 380, GLD], ['מפרק הטיה', 510, ORG]];
        boxes.forEach((b, i) => grp(fade(t, cue('c4', 3) + i * 0.4, 0.3), () => {
          card(bx - 150, b[1] - 34, 300, 68, hx(b[2], 'aa')); text(b[0], bx, b[1] + 2, b[2], F.UI(22, 700));
          if (i) arrowP(bx, boxes[i - 1][1] + 36, bx, b[1] - 36, smooth(t, cue('c4', 3) + i * 0.4, 0.3), C.ink2, 2.5);
        }));
        const blink = ((t * 3) % 1) < 0.5;
        grp(fade(t, cue('c4', 3) + 1.3, 0.4), () => { if (blink) dot(bx + 130, 250, 6, BLU); tagPad('עשרות פעמים בשנייה', bx, 170, C.text, F.UI(22, 700)); });
      });
    });
  });
}

/* ------------------------------------------------------------------ D · the launch site */
const SITE = [['קורו', 5.2, 463], ['כף קנוורל', 28.5, 409]];
function globeLines(cx, cy, r, col) {                  // latitude lines of a globe seen from the side, north up
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.2;
  [-60, -30, 30, 60].forEach((la) => { const yy = cy - r * Math.sin(la * D2R) * 0.976, rr = r * Math.cos(la * D2R); ctx.beginPath(); ctx.ellipse(cx, yy, rr, rr * 0.22, 0, 0, Math.PI); ctx.stroke(); });
  ctx.restore();
}
function sceneD(t) {
  const t0 = S('d1') - 0.2, tEnd = S('T5') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // d1: the ground's speed
    grp(window01(t, t0, S('d2') - 0.05, 0.5, 0.4), () => {
      const cx = 330, cy = 370, r = 210;
      grp(fade(t, cue('d1', 0), 0.4), () => {
        earth(cx, cy, r); globeLines(cx, cy, r, hx(C.text, '33'));
        ctx.save(); ctx.strokeStyle = hx(C.text, '99'); ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.22, 0, 0, Math.PI); ctx.stroke(); ctx.restore();
        line(cx, cy - r - 40, cx, cy - r + 6, C.ink2, 2.5);
        curveArrow(cx - 60, cy - r - 30, cx + 60, cy - r - 30, -22, smooth(t, cue('d1', 0) + 0.3, 0.8), GLD, 3);
        text('צפון', cx, cy - r - 58, C.ink2, F.UI(18, 600));
      });
      grp(fade(t, cue('d1', 1), 0.4), () => {
        const yy = cy + r * 0.22, p = smooth(t, cue('d1', 1) + 0.2, 0.6);
        arrowP(cx - 60, yy, cx - 60 + 150, yy, p, GLD, 5);
        tagPad('465 מ\'/ש\' מזרחה', cx + 10, yy + 40, GLD, F.UI(22, 700));
      });
      // the sites and their bars: east is to the right
      const bx = 700, k = 0.9;
      grp(fade(t, cue('d1', 1), 0.4), () => {
        line(bx, 170, bx, 480, C.ink2, 2);
        text('מזרחה', bx + 6, 140, GLD, F.UI(20, 700), 'left'); arrow(bx + 76, 140, bx + 150, 140, GLD, 3);
        hBar(bx, 230, 465 * k * smooth(t, cue('d1', 1) + 0.3, 0.7), 40, hx(GLD, 'aa'));
        text('קו המשווה: 465 מ\'/ש\'', bx + 6, 230 - 34, GLD, F.UI(22, 700), 'left');
      });
      grp(fade(t, cue('d1', 2), 0.4), () => tagPad('מתנה למשגר שיוצא מזרחה', 640, 96, GLD, F.UI(26, 700)));
      SITE.forEach((s, i) => {
        const t1 = cue('d1', 3 + i), y = 330 + i * 100;
        grp(fade(t, t1, 0.4), () => {
          const sy = cy - r * Math.sin(s[1] * D2R) * 0.976 + r * Math.cos(s[1] * D2R) * 0.22, sx = cx;
          dot(sx, sy, 7, i ? ORG : GRN); circle(sx, sy, 12, i ? ORG : GRN, 2);
          arrowP(sx + 14, sy, sx + 14 + 110 * s[2] / 465, sy, smooth(t, t1 + 0.2, 0.5), i ? ORG : GRN, 3.5);
          hBar(bx, y, s[2] * k * smooth(t, t1 + 0.1, 0.7), 40, hx(i ? ORG : GRN, 'cc'));
          text(s[0] + ': ' + s[2] + ' מ\'/ש\'', bx + 6, y - 34, i ? ORG : GRN, F.UI(22, 700), 'left');
          text(s[0], sx - 18, sy, i ? ORG : GRN, F.UI(18, 700), 'right');
        });
      });
      grp(fade(t, cue('d1', 5), 0.4), () => {
        arrowP(bx - 6, 530, bx - 6 - 260, 530, smooth(t, cue('d1', 5), 0.6), PNK, 5);
        text('מערבה: עולה ביוקר', bx + 10, 532, PNK, F.UI(24, 700), 'left');
      });
    });
    // d2: the inclination cannot be smaller than the site's latitude
    grp(window01(t, S('d2') - 0.1, S('d3') - 0.05, 0.5, 0.4), () => {
      const cx = 320, cy = 380, r = 160, Ro = 250;
      grp(fade(t, cue('d2', 0), 0.4), () => {
        earth(cx, cy, r); globeLines(cx, cy, r, hx(C.text, '22'));
        line(cx - Ro, cy, cx + Ro, cy, hx(C.text, '88'), 2, [6, 6]);
        text('קו המשווה', cx - Ro + 4, cy - 16, C.ink2, F.UI(18, 600), 'left');
      });
      grp(fade(t, cue('d2', 1), 0.4), () => tagPad('הנטייה לא קטנה מקו הרוחב של האתר', 640, 100, C.text, F.UI(28, 700)));
      SITE.slice().reverse().forEach((s, j) => {
        const i = 1 - j, t1 = cue('d2', 2 + j), col = i ? ORG : GRN, a = s[1] * D2R;
        grp(fade(t, t1, 0.4), () => {
          const sx = cx + r * Math.cos(a), sy = cy - r * Math.sin(a), p = smooth(t, t1 + 0.2, 0.8);
          line(cx - Ro * Math.cos(a) * p, cy + Ro * Math.sin(a) * p, cx + Ro * Math.cos(a) * p, cy - Ro * Math.sin(a) * p, col, 3);
          dot(sx, sy, 7, col); circle(sx, sy, 12, col, 2);
          ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 90 + j * 34, -a, 0); ctx.stroke(); ctx.restore();
          tagPad(s[0] + ': ' + fmt(s[1], 1) + ' מעלות', cx + Ro * Math.cos(a) + 12, cy - Ro * Math.sin(a) - 4, col, F.UI(22, 700), 'left');
        });
      });
      grp(fade(t, cue('d2', 4), 0.4), () => {
        const bx = 760, k = 220;
        text('מעבר למסלול הגאוסטציונרי', 980, 300, C.text, F.UI(24, 700));
        [['קורו', 1.5, GRN], ['כף קנוורל', 1.8, ORG]].forEach((b, i) => {
          const y = 360 + i * 70;
          hBar(bx, y, b[1] * k * smooth(t, cue('d2', 4) + 0.2 + i * 0.4, 0.6), 40, hx(b[2], 'cc'));
          text(b[0] + ': ' + fmt(b[1], 1) + ' ק"מ/ש\'', bx + 8, y - 34, b[2], F.UI(20, 700), 'left');
        });
        grp(fade(t, cue('d2', 4) + 1.2, 0.4), () => tagPad('קורו חוסכת כ-300 מ\'/ש\'', 980, 500, GLD, F.UI(24, 700)));
      });
    });
    // d3: over the sea
    grp(window01(t, S('d3') - 0.1, tEnd, 0.5, 0.5), () => {
      const coast = (y) => 500 + 18 * Math.sin(y * 0.03) + 10 * Math.sin(y * 0.071 + 1);
      ctx.save(); ctx.fillStyle = rgba(BLU, 0.16); ctx.fillRect(80, 330, 1120, 250); ctx.restore();
      ctx.save(); ctx.fillStyle = '#25382f'; ctx.beginPath(); ctx.moveTo(80, 580); ctx.lineTo(80, 330);
      for (let y = 330; y <= 580; y += 10) ctx.lineTo(coast(y) - (580 - y) * 0.2, y); ctx.closePath(); ctx.fill(); ctx.restore();
      text('יבשה', 220, 470, C.ink2, F.UI(22, 700)); text('ים', 950, 520, BLU, F.UI(24, 700));
      const pad = [coast(470) - 22, 470], top = [1160, 120], mid = [820, 140];
      const pts = []; for (let k = 0; k <= 60; k++) { const u = k / 60, v = 1 - u; pts.push([v * v * pad[0] + 2 * u * v * mid[0] + u * u * top[0], v * v * pad[1] + 2 * u * v * (pad[1] - 330) + u * u * top[1]]); }
      const path = pathPts(pts, 200);
      grp(fade(t, cue('d3', 0) - 0.3, 0.4), () => { polyline(path, smooth(t, cue('d3', 0) - 0.2, 1.6), GLD, 3.5); dot(pad[0], pad[1], 8, C.text); });
      [[0.35, 0.0], [0.62, 0.5]].forEach((f, i) => {
        const p0 = path[Math.round(f[0] * 200)], t1 = cue('d3', 0) + 0.8 + f[1], u = clamp((t - t1) / 1.8);
        if (u <= 0) return;
        const x = p0[0] + 140 * u, y = p0[1] + (560 - p0[1]) * u * u;
        if (u < 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(0.6 + 2.5 * u); ctx.fillStyle = BODY; ctx.fillRect(-9, -30, 18, 60); ctx.fillStyle = ORG; ctx.fillRect(-9, -6, 18, 8); ctx.restore(); }
        else grp(1 - clamp((t - t1 - 1.8) / 1.4), () => { const w = clamp((t - t1 - 1.8) / 1.4); ctx.save(); ctx.strokeStyle = C.ice; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, 560, 16 + 46 * w, 5 + 12 * w, 0, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); });
      });
      grp(fade(t, cue('d3', 0) + 1.2, 0.4), () => tagPad('שלבים ריקים נופלים לאורך המסלול', 400, 170, C.text, F.UI(24, 700)));
      grp(fade(t, cue('d3', 1), 0.4), () => tagPad('לכן משגרים מעל הים', 400, 228, GLD, F.UI(28, 700)));
    });
  });
}

/* ------------------------------------------------------------------ G · takeaways */
function sceneG(t) {
  const items = [
    (x, y) => { itemText('שלבים זורקים משקל מת, ושינויי המהירות מצטברים', x, y - 16, C.text, 30); itemText('לרוב המשגרים שני שלבים, לפעמים עם מאיצי צד', x, y + 26, C.ink2, 24); },
    (x, y) => { itemText('משגר צריך כ-9.4 ק"מ/ש\', לא 7.8', x, y - 16, C.text, 30); itemText('רוב ההפרש הוא הפסד כבידה: 1.1 עד 1.6 ק"מ/ש\'', x, y + 26, C.ink2, 24); },
    (x, y) => { itemText('פנייה בכבידה, ושיגור מזרחה, קרוב לקו המשווה', x, y - 16, C.text, 30); itemText('הנטייה לא קטנה מקו הרוחב של האתר', x, y + 26, C.ink2, 24); },
  ];
  takeaways(t, S('g1'), S('g5') + 0.2, items, [cue('g2', 0), cue('g3', 0), cue('g4', 0)]);
  closingCard(t, S('g5') - 0.1, 1e9, cue('g5', 0), cue('g5', 1));
}

window.VIDEO = makeVideo({
  init() {
    TAGS.push([S('a1'), S('a2'), ['איור להמחשה'], null]);
    TAGS.push([S('c1'), S('c2'), ['איור להמחשה'], null]);
    TAGS.push([S('c4'), S('T4'), ['איור להמחשה'], null]);
    TAGS.push([S('d1'), S('T5'), ['איור להמחשה', 'לא בקנה מידה'], null]);
  },
  scenes(t) {
    if (t < S('a1') + 0.2) sceneS(t);
    if (t > S('a1') - 0.3 && t < S('T2') + 0.4) sceneA(t);
    if (t > S('b1') - 0.3 && t < S('T3') + 0.4) sceneB(t);
    if (t > S('c1') - 0.3 && t < S('T4') + 0.4) sceneC(t);
    if (t > S('d1') - 0.3 && t < S('T5') + 0.4) sceneD(t);
    if (t > S('g1') - 0.3) sceneG(t);
  },
});
