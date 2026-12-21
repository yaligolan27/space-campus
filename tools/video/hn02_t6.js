/* Space engineering, chapter 2 "הנעה רקטית", topic 6 summary video: "מקורות אנרגיה להנעה: איזה מנוע לאיזו משימה" (Hebrew only).
   Narration rows and cue words: tools/video/hn02_t6_script.py. Timeline: courses/spaceeng/chapters/02-propulsion/videos/t6/.
   Loaded after core.js, ch01_kit.js and hn02_kit.js. The video opens the topic page and sums up the whole topic.
   Scenes: S title, a chemical engine and an electric one · A the two questions of every engine, the chemical ceiling of about
   465 s, separating the energy from the thrown mass (electric, nuclear, sail), the map of thrust against specific impulse
   · B launcher engines: the solid motor, bore shapes and thrust in time, the liquid engine · C satellite propulsion:
   pulses, hydrazine, the storable pair, cold gas, propellant that floats in the tank · D electric propulsion: ions and
   grids, the Hall thruster, the power limit, the spiral to GEO, the 2015 satellites · E nuclear-thermal and the solar sail,
   four missions, two systems on one spacecraft · G three takeaways and the closing card.
   Every time is a row start S(), a cue() or a row end. Numbers as in the topic's sims (sims/topic-06.js). */
'use strict';

const ORG = C.b, BLU = C.a, GRN = C.c, GLD = C.star, PUR = C.e, PNK = C.d, ICE = C.ice;

/* ------------------------------------------------------------------ the families of the topic's map (sims/topic-06.js) */
// [name, thrust low, thrust high (N), Isp low, Isp high (s), colour, group]
const FAMS = [
  ['גז קר', 0.001, 10, 50, 75, C.muted, 'c'], ['הידרזין', 0.5, 500, 200, 235, ORG, 'c'], ['דו-רכיבי אגיר', 10, 1000, 290, 325, ORG, 'c'],
  ['מוצק', 1e3, 1.5e7, 250, 300, PNK, 'c'], ['נוזלי: נפט, מתאן', 5e4, 1e7, 280, 380, ORG, 'c'], ['מימן וחמצן', 6e4, 2.3e6, 420, 465, GRN, 'c'],
  ['גרעיני-תרמי', 2.5e5, 1.1e6, 850, 1000, PUR, 'n'],
  ['חימום חשמלי', 0.05, 0.5, 250, 350, BLU, 'e'], ['קשת חשמלית', 0.1, 1, 450, 650, BLU, 'e'], ['הול', 0.01, 1, 1200, 2500, BLU, 'e'], ['יוני', 0.001, 0.3, 2500, 4500, BLU, 'e'],
];

/* ------------------------------------------------------------------ drawings */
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
// a small bell pointing down, (x, y) its throat, h its length, ex its exit half-width
function smallBell(x, y, h, ex, col) {
  ctx.save(); ctx.fillStyle = col || '#8e97a8'; ctx.beginPath(); ctx.moveTo(x - 6, y); ctx.lineTo(x + 6, y);
  ctx.quadraticCurveTo(x + 8, y + h * 0.6, x + ex, y + h); ctx.lineTo(x - ex, y + h); ctx.quadraticCurveTo(x - 8, y + h * 0.6, x - 6, y); ctx.closePath(); ctx.fill(); ctx.restore();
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
  return pts[m];
}
function tankV(x, y, w, h, col, fill, o) {           // an upright tank, top-left (x, y); fill 0..1 from the bottom
  o = o || {};
  ctx.save(); rrect(x, y, w, h, Math.min(w / 2, 26)); ctx.clip();
  ctx.fillStyle = hx(C.panel3, 'ff'); ctx.fillRect(x, y, w, h);
  const fh = h * clamp(fill), g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, mix(col, '#ffffff', 0.35)); g.addColorStop(0.6, col); g.addColorStop(1, mix(col, '#000000', 0.25));
  ctx.fillStyle = g; ctx.fillRect(x, y + h - fh, w, fh); ctx.restore();
  ctx.save(); rrect(x, y, w, h, Math.min(w / 2, 26)); ctx.strokeStyle = o.stroke || BODY2; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
}
function flowLine(pts, t, col, w, on) {               // a pipe with dashes that move along it while `on`
  ctx.save(); ctx.strokeStyle = '#5d6678'; ctx.lineWidth = (w || 6) + 4; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach((p) => ctx.lineTo(p[0], p[1])); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w || 6; ctx.stroke();
  if (on > 0) { ctx.globalAlpha *= on; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2; ctx.setLineDash([6, 14]); ctx.lineDashOffset = -t * 60; ctx.stroke(); }
  ctx.restore();
}
// an ion thruster pointing down: body top (x, y), width w; beam 0..1 grows the blue jet below the grid
function ionDown(x, y, w, beam, t) {
  const h = 84, gy = y + h;
  if (beam > 0) {
    const L = 230 * beam, g = ctx.createLinearGradient(0, gy, 0, gy + L); g.addColorStop(0, rgba(BLU, 0.75)); g.addColorStop(0.5, rgba(BLU, 0.3)); g.addColorStop(1, rgba(BLU, 0));
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w * 0.38, gy); ctx.lineTo(x + w * 0.38, gy); ctx.lineTo(x + w * 0.5, gy + L); ctx.lineTo(x - w * 0.5, gy + L); ctx.closePath(); ctx.fill(); ctx.restore();
    exhaust(t, { t0: 0, rate: 70, speed: 520, life: 0.42, ang: Math.PI / 2, spread: 0.12, r: 2.2, col: '#e8f6ff', col2: BLU, seed: 31, a: 0.9 * beam,
      origin: (te) => [x + (((te * 7.31) % 1) - 0.5) * w * 0.7, gy + 4] });
  }
  ctx.save(); const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, '#c7ccd6'); g.addColorStop(0.5, '#8e97a8'); g.addColorStop(1, '#4e5768');
  ctx.fillStyle = g; rrect(x - w / 2, y, w, h, 10); ctx.fill(); ctx.restore();
  ctx.save(); ctx.fillStyle = '#2b3345'; ctx.fillRect(x - w / 2 + 6, gy - 10, w - 12, 10);
  ctx.fillStyle = hx(BLU, 'cc'); for (let k = 0; k < 9; k++) ctx.fillRect(x - w / 2 + 12 + k * (w - 24) / 8 - 2, gy - 8, 4, 6); ctx.restore();
}
function sunIcon(x, y, r, t) {
  ctx.save(); const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r * 2.2); g.addColorStop(0, rgba(C.starHot, 0.9)); g.addColorStop(0.4, rgba(GLD, 0.35)); g.addColorStop(1, rgba(GLD, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.2, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
  dot(x, y, r, GLD);
  for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 + 0.15 * Math.sin(t * 1.3); line(x + Math.cos(a) * r * 1.3, y + Math.sin(a) * r * 1.3, x + Math.cos(a) * r * 1.75, y + Math.sin(a) * r * 1.75, GLD, 2.5); }
}
function panelIcon(x, y, w, h) {                       // a solar panel, centre (x, y)
  ctx.save(); ctx.fillStyle = hx(BLU, 'cc'); ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.restore();
  for (let k = 1; k < 4; k++) line(x - w / 2 + k * w / 4, y - h / 2, x - w / 2 + k * w / 4, y + h / 2, hx(C.sky, '99'), 1.4);
  line(x - w / 2, y, x + w / 2, y, hx(C.sky, '99'), 1.4);
  ctx.save(); ctx.strokeStyle = BODY2; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, y - h / 2, w, h); ctx.restore();
}
function reactorIcon(x, y, s, t) {                     // a reactor core: a box of glowing rods, centre (x, y)
  ctx.save(); rrect(x - 42 * s, y - 34 * s, 84 * s, 68 * s, 8); ctx.fillStyle = '#2b3345'; ctx.fill(); ctx.strokeStyle = BODY2; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
  for (let k = 0; k < 5; k++) {
    const gl = 0.65 + 0.35 * Math.sin(t * 3 + k * 1.7), xx = x - 30 * s + k * 15 * s;
    ctx.save(); ctx.fillStyle = rgba(PUR, gl); rrect(xx - 4 * s, y - 26 * s, 8 * s, 52 * s, 3); ctx.fill(); ctx.restore();
  }
}
function sailIcon(x, y, s, rot) {                      // a square solar sail seen from the front, turned by rot
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  const g = ctx.createLinearGradient(-s, -s, s, s); g.addColorStop(0, '#f4f6fa'); g.addColorStop(0.5, '#b9c1cf'); g.addColorStop(1, '#7d8799');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(s, 0); ctx.lineTo(0, s); ctx.lineTo(-s, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#5d6678'; ctx.lineWidth = 2; ctx.stroke();
  line(0, -s, 0, s, '#5d6678', 2); line(-s, 0, s, 0, '#5d6678', 2);
  ctx.fillStyle = '#c9a54a'; ctx.fillRect(-7, -7, 14, 14);
  ctx.restore();
}
function hallEnd(x, y, r, t, a) {                      // a Hall thruster seen end-on: the glowing ring and electrons going round it
  grp(a === undefined ? 1 : a, () => {
    dot(x, y, r, '#4e5768'); circle(x, y, r, BODY2, 2.5);
    ctx.save(); ctx.strokeStyle = rgba(BLU, 0.9); ctx.lineWidth = r * 0.3; ctx.shadowColor = BLU; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(x, y, r * 0.66, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
    dot(x, y, r * 0.42, '#5d6678'); circle(x, y, r * 0.42, BODY2, 2);
    for (let k = 0; k < 9; k++) { const an = t * 2.4 + k * 2 * Math.PI / 9; dot(x + Math.cos(an) * r * 0.66, y + Math.sin(an) * r * 0.66, 3, '#ffffff'); }
  });
}
function weightIcon(x, y, s, lab) {                    // a small weight hanging from a thread; (x, y) the hook
  line(x, y, x, y + 34 * s, C.ink2, 2);
  ctx.save(); ctx.fillStyle = '#9aa4b6'; ctx.beginPath(); ctx.moveTo(x - 14 * s, y + 34 * s); ctx.lineTo(x + 14 * s, y + 34 * s); ctx.lineTo(x + 22 * s, y + 70 * s); ctx.lineTo(x - 22 * s, y + 70 * s); ctx.closePath(); ctx.fill(); ctx.restore();
  text(lab, x, y + 55 * s, C.sky, F.UI(18, 800));
}

/* ------------------------------------------------------------------ S · title, a chemical engine and an electric one */
function sceneS(t) {
  topicTitle(t, 0.3, cue('s2', 0) - 0.2, 'פרק 2 · נושא 6 · סיכום', 'מקורות אנרגיה להנעה', 'איזה מנוע לאיזו משימה?');
  grp(window01(t, cue('s2', 0) - 0.2, S('a1') - 0.1, 0.4, 0.5), () => {
    const xc = X(330), xe = X(950);
    grp(fade(t, cue('s2', 0) - 0.2, 0.4), () => {
      text('מנוע כימי', xc, 96, ORG, F.UI(34, 700)); text('דחף עצום', xc, 138, C.ink2, F.UI(24, 600));
      bellV(xc, 180, 90, 54, { fire: 1, t: t, ps: 1.15 });
    });
    grp(fade(t, cue('s2', 0) + 0.4, 0.4), () => {
      text('מנוע חשמלי', xe, 96, BLU, F.UI(34, 700)); text('חוסך פי 10 בדלק', xe, 138, C.ink2, F.UI(24, 600));
      ionDown(xe, 196, 130, smooth(t, cue('s2', 0) + 0.6, 0.8), t);
    });
    const q = pop(t, cue('s2', 1), 0.45);
    popAt(q, 640, 330, () => text('?', 640, 330, GLD, F.UI(110, 800)));
    grp(fade(t, cue('s2', 2), 0.4), () => tagPad('כל מנוע הוא פשרה', 640, 520, GLD, F.UI(34, 700)));
  });
}

/* ------------------------------------------------------------------ A · where the energy comes from */
function sceneA(t) {
  const t0 = S('a1') - 0.2, tEnd = S('T2') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // a1: two questions, one answer: the propellant
    grp(window01(t, t0, S('a2') + 0.1, 0.5, 0.4), () => {
      const x = 640;
      grp(fade(t, cue('a1', 0), 0.4), () => {
        tankV(x - 60, 110, 120, 200, ORG, 0.9);
        text('דלק', x, 210, C.sky, F.UI(28, 800));
        bellV(x, 310, 70, 46, { fire: 0.8, t: t, ps: 0.9 });
      });
      const qs = [[cue('a1', 1), 'מאיפה האנרגיה?', X(250), 200, [x + 70, 190]], [cue('a1', 2), 'מה נזרק לאחור?', X(1030), 200, [x - 30, 470]]];
      qs.forEach((qq, i) => {
        const p = pop(t, qq[0], 0.45);
        popAt(p, qq[2], qq[3], () => { card(qq[2] - 150, qq[3] - 48, 300, 96, hx(GLD, '99')); text(qq[1], qq[2], qq[3], C.text, F.UI(30, 700)); });
        grp(fade(t, cue('a1', 3), 0.4), () => {
          tagPad('הדלק', qq[2], qq[3] + 86, ORG, F.UI(30, 800));
          const ax = i === 0 ? qq[2] - 160 : qq[2] + 160;
          curveArrow(ax, qq[3] + 70, qq[4][0] + (i === 0 ? 40 : -40), qq[4][1], i === 0 ? -40 : 40, smooth(t, cue('a1', 3) + 0.2, 0.6), hx(ORG, 'dd'), 3);
        });
      });
    });
    // a2: the chemical ceiling
    grp(window01(t, S('a2') - 0.1, S('a3') - 0.05, 0.5, 0.4), () => {
      const yb = 520, k = 360 / 500, bw = 130, xs = [X(400), 640, X(880)];
      grp(fade(t, cue('a2', 0), 0.4), () => {
        text('דחף סגולי, בשניות', 640, 66, C.ink2, F.UI(24, 700));
        line(220, yb, 1060, yb, C.line, 2);
      });
      const bar = (x, v, col, t1, lab) => grp(fade(t, t1, 0.3), () => {
        const h = v * k * smooth(t, t1, 0.8);
        ctx.save(); rrect(x - bw / 2, yb - h, bw, h, 8); ctx.fillStyle = hx(col, 'cc'); ctx.fill(); ctx.restore();
        grp(fade(t, t1 + 0.6, 0.3), () => text('עד ' + fmt(v), x, yb - h - 22, C.text, F.UI(26, 700)));
        text(lab, x, yb + 28, C.ink2, F.UI(22, 700));
      });
      bar(xs[0], 325, ORG, cue('a2', 0) + 0.3, 'דלק אגיר');
      bar(xs[1], 380, ORG, cue('a2', 0) + 1.2, 'נפט, מתאן');
      bar(xs[2], 465, GRN, cue('a2', 1), 'מימן וחמצן');
      grp(fade(t, cue('a2', 2), 0.4), () => {
        const y = yb - 465 * k;
        line(200, y, 1080, y, PNK, 3, [10, 8]);
        tagPad('התקרה של הכימיה: כ-465 שניות', 640, y - 58, PNK, F.UI(28, 700));
      });
    });
    // a3: separate the energy from what is thrown
    grp(window01(t, S('a3') - 0.1, S('a4') - 0.05, 0.5, 0.4), () => {
      grp(fade(t, cue('a3', 0), 0.4), () => text('מפרידים בין האנרגיה לבין החומר שנזרק', 640, 96, C.text, F.UI(32, 700)));
      const cards = [
        [cue('a3', 1), 'חשמלי', BLU, 'אנרגיה: לוחות שמש', 'נזרק: גז'],
        [cue('a3', 2), 'גרעיני', PUR, 'אנרגיה: כור', 'נזרק: מימן'],
        [cue('a3', 3), 'מפרש שמש', GLD, 'אנרגיה: אור השמש', 'נזרק: כלום'],
      ];
      cards.forEach((c, i) => {
        const cx = X(300 + i * 340), p = pop(t, c[0], 0.45);
        popAt(p, cx, 340, () => {
          card(cx - 150, 150, 300, 380, hx(c[2], '99'));
          if (i === 0) { panelIcon(cx - 52, 250, 70, 46); panelIcon(cx + 52, 250, 70, 46); line(cx - 17, 250, cx + 17, 250, C.ink2, 3); ionDown(cx, 270, 50, 0, t); }
          if (i === 1) reactorIcon(cx, 260, 1.1, t);
          if (i === 2) { sunIcon(cx - 80, 205, 16, t); sailIcon(cx + 20, 265, 58, 0.1); }
          text(c[1], cx, 352, c[2], F.UI(34, 700));
          text(c[3], cx, 418, C.text, F.UI(24, 600));
          text(c[4], cx, 466, C.ink2, F.UI(24, 600));
        });
      });
    });
    // a4: the map, thrust against specific impulse
    grp(window01(t, S('a4') - 0.1, S('T2') + 0.4, 0.5, 0.5), () => {
      const P = plotBox(200, 96, 900, 420, { x0: 1e-3, x1: 1e8, y0: 30, y1: 12000, xlog: true, ylog: true });
      grp(fade(t, cue('a4', 0), 0.4), () => {
        P.frame();
        [[1e-3, '0.001'], [1, '1'], [1e3, '1,000'], [1e6, 'מיליון']].forEach((v) => text(v[1], P.X(v[0]), 538, C.muted, F.UI(18, 600)));
        [[100, '100'], [1000, '1,000']].forEach((v) => { text(v[1], 188, P.Y(v[0]), C.muted, F.UI(18, 600), 'right'); line(200, P.Y(v[0]), 1100, P.Y(v[0]), hx(C.text, '14'), 1); });
        text('דחף, ניוטון', 650, 568, C.ink2, F.UI(22, 700));
        ctx.save(); ctx.translate(126, 306); ctx.rotate(-Math.PI / 2); text('דחף סגולי, שניות', 0, 0, C.ink2, F.UI(22, 700)); ctx.restore();
      });
      const fam = (f, t1) => grp(fade(t, t1, 0.4), () => {
        const x0 = P.X(f[1]), x1 = P.X(f[2]), y0 = P.Y(f[4]), y1 = P.Y(f[3]);
        ctx.save(); rrect(x0, y0, x1 - x0, Math.max(8, y1 - y0), 6); ctx.fillStyle = rgba(f[5], 0.45); ctx.fill(); ctx.strokeStyle = f[5]; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      });
      FAMS.filter((f) => f[6] === 'c').forEach((f, i) => fam(f, cue('a4', 1) + 0.15 * i));
      FAMS.filter((f) => f[6] === 'e').forEach((f, i) => fam(f, cue('a4', 2) + 0.15 * i));
      FAMS.filter((f) => f[6] === 'n').forEach((f) => fam(f, cue('a4', 2) + 1.0));
      grp(fade(t, cue('a4', 1) + 0.6, 0.4), () => tagPad('כימיים', P.X(3e5), P.Y(160), ORG, F.UI(30, 700)));
      grp(fade(t, cue('a4', 2) + 0.5, 0.4), () => tagPad('חשמליים', P.X(0.02), P.Y(7600), BLU, F.UI(30, 700)));
      grp(fade(t, cue('a4', 2) + 1.3, 0.4), () => tagPad('גרעיני', P.X(5e5), P.Y(1500), PUR, F.UI(24, 700)));
      grp(fade(t, cue('a4', 3), 0.4), () => {
        const xa = P.X(20);
        arrowP(xa, P.Y(465), xa, P.Y(3200), smooth(t, cue('a4', 3), 0.6), GLD, 3.5);
        tagPad('פי 5 עד 10', xa + 16, P.Y(1300), GLD, F.UI(24, 700), 'left');
        line(P.X(1e-3), P.Y(465), P.X(2.3e6), P.Y(465), hx(PNK, 'aa'), 2, [8, 7]);
      });
      grp(fade(t, cue('a4', 3) + 1.2, 0.4), () => tagPad('אבל דחף של שבריר ניוטון', P.X(0.03), P.Y(135), BLU, F.UI(22, 700)));
    });
  });
}

/* ------------------------------------------------------------------ B · launcher engines: solid and liquid */
function boreShape(cx, cy, kind, u, rOut) {           // the bore of a grain seen end-on, burnt to fraction u (0..1)
  ctx.beginPath();
  if (kind === 'round') { ctx.arc(cx, cy, mixN(0.2, 0.95, u) * rOut, 0, 2 * Math.PI); return; }
  const n = kind === 'star' ? 6 : 11, ri = mixN(0.22, 0.95, u) * rOut, ro = Math.min(0.97 * rOut, mixN(0.52, 1.05, u) * rOut);
  for (let i = 0; i <= 2 * n; i++) { const a = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? ri : ro; ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); }
  ctx.closePath();
}
function grainEnd(cx, cy, r, kind, u, burning) {
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.clip();
  ctx.fillStyle = '#a7684b'; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  for (let k = 0; k < 40; k++) { const rn = prng(k * 77 + 5); dot(cx - r + rn() * 2 * r, cy - r + rn() * 2 * r, 1.4, 'rgba(255,220,190,.25)'); }
  boreShape(cx, cy, kind, u, r); ctx.fillStyle = C.sky; ctx.fill();
  if (burning) { ctx.strokeStyle = C.flare; ctx.lineWidth = 4; ctx.shadowColor = C.flare; ctx.shadowBlur = 12; ctx.stroke(); }
  ctx.restore();
  circle(cx, cy, r, BODY2, 4);
}
const THRUST = {                                       // thrust against burn time (0..1), as in the topic text
  round: (u) => u < 0.9 ? 0.5 + 0.5 * u / 0.9 : (1 - u) / 0.1,
  star: (u) => u < 0.9 ? 0.78 + 0.03 * Math.sin(u * 9) : 0.8 * (1 - u) / 0.1,
  shuttle: (u) => u < 0.25 ? 1 : u < 0.4 ? 1 - 0.33 * smooth(u, 0.25, 0.15) : u < 0.7 ? 0.67 + 0.13 * smooth(u, 0.4, 0.3) : u < 0.92 ? 0.8 : 0.8 * (1 - u) / 0.08,
};
function sceneB(t) {
  const t0 = S('b1') - 0.2, tEnd = S('T3') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // b1: the solid motor
    grp(window01(t, t0, S('b2') - 0.05, 0.5, 0.4), () => {
      grp(window01(t, cue('b1', 0), cue('b1', 1) + 0.3, 0.4, 0.4), () => {
        tagPad('מוצק', X(470), 300, PNK, F.UI(44, 700)); tagPad('נוזלי', X(810), 300, ORG, F.UI(44, 700));
        text('שתי דרכים בתוך הכימיה', 640, 200, C.ink2, F.UI(30, 700));
      });
      const x = X(330), yt = 120, yb = 450, w = 150;
      grp(fade(t, cue('b1', 1), 0.5), () => {
        const fire = t > cue('b1', 4) ? smooth(t, cue('b1', 4), 0.5) : 0;
        bellV(x, yb - 6, 56, 48, { fire: fire, t: t, ps: 0.8 });
        ctx.save(); rrect(x - w / 2, yt, w, yb - yt, 18); ctx.fillStyle = '#a7684b'; ctx.fill(); ctx.restore();
        ctx.save(); rrect(x - w / 2, yt, w, yb - yt, 18); ctx.clip();
        for (let k = 0; k < 120; k++) { const rn = prng(k * 31 + 3); dot(x - w / 2 + rn() * w, yt + rn() * (yb - yt), 1.6, 'rgba(255,220,190,.22)'); }
        const bw = 26 + 6 * fire;
        ctx.fillStyle = C.sky; ctx.fillRect(x - bw / 2, yt + 16, bw, yb - yt - 16);
        if (fire > 0) { ctx.strokeStyle = C.flare; ctx.lineWidth = 3; ctx.shadowColor = C.flare; ctx.shadowBlur = 12; ctx.strokeRect(x - bw / 2, yt + 16, bw, yb - yt); }
        ctx.restore();
        ctx.save(); rrect(x - w / 2, yt, w, yb - yt, 18); ctx.strokeStyle = BODY2; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
        text('מנוע מוצק', x, 86, PNK, F.UI(32, 700));
      });
      grp(fade(t, cue('b1', 1) + 1.4, 0.4), () => { line(x - w / 2 + 30, 220, x - w / 2 - 40, 196, hx(C.text, 'aa'), 1.5); tagPad('דלק ומחמצן מעורבבים בגוש', x - w / 2 - 46, 196, C.text, F.UI(22, 700), 'right'); });
      grp(fade(t, cue('b1', 2), 0.4), () => {
        ctx.save(); ctx.strokeStyle = GLD; ctx.lineWidth = 3; ctx.setLineDash([7, 6]); ctx.strokeRect(x - 20, yt + 12, 40, yb - yt - 8); ctx.restore();
        line(x - 20, 330, x - w / 2 - 40, 330, hx(GLD, 'cc'), 1.5); tagPad('חור לכל האורך', x - w / 2 - 46, 330, GLD, F.UI(22, 700), 'right');
      });
      const rows = [[cue('b1', 3), 'אין משאבות', true], [cue('b1', 3) + 1.2, 'מוכן לשנים', true], [cue('b1', 4) + 0.3, 'אי אפשר לכבות', false]];
      rows.forEach((r, i) => {
        const y = 230 + i * 90, p = pop(t, r[0], 0.4);
        popAt(p, 480, y, () => {
          if (r[2]) checkMark(480, y, 2, GRN); else crossMark(480, y, 1.8, PNK);
          text(r[1], 446, y + 2, r[2] ? C.text : PNK, F.UI(32, 700), 'right');
        });
      });
    });
    // b2: the bore shape sets the thrust
    grp(window01(t, S('b2') - 0.1, S('b3') - 0.05, 0.5, 0.4), () => {
      grp(fade(t, cue('b2', 0), 0.4), () => text('את הדחף מתכננים מראש, בצורת החור', 640, 84, C.text, F.UI(30, 700)));
      const cols = [['round', 'חור עגול', 'הדחף עולה', cue('b2', 1)], ['star', 'כוכב', 'דחף כמעט קבוע', cue('b2', 2)], ['shuttle', 'מאיצי המעבורת', 'ירד בערך בשליש', cue('b2', 3)]];
      cols.forEach((c, i) => {
        const cx = X(250 + i * 390), t1 = c[3], u = clamp((t - t1 - 0.4) / 2.6), ub = 0.78 * u;
        grp(fade(t, t1, 0.4), () => {
          grainEnd(cx, 220, 88, c[0], ub, u > 0 && u < 1);
          text(c[1], cx, 340, C.text, F.UI(28, 700));
          const P = plotBox(cx - 120, 380, 240, 120, { x0: 0, x1: 1, y0: 0, y1: 1.15 });
          P.frame();
          text('דחף', cx - 128, 392, C.muted, F.UI(16, 600), 'right'); text('זמן', cx + 120, 516, C.muted, F.UI(16, 600), 'right');
          P.curve(THRUST[c[0]], 0, 1, 120, i === 2 ? PNK : ORG, 3.5, null, u);
          grp(fade(t, t1 + 2.4, 0.4), () => tagPad(c[2], cx, 556, i === 2 ? PNK : GLD, F.UI(22, 700)));
          if (i === 2) grp(fade(t, t1 + 2.0, 0.4), () => { const xq = P.X(0.42), yq = P.Y(0.67); dot(xq, yq, 5, GLD); text('לחץ דינמי מרבי', xq + 4, yq + 26, GLD, F.UI(16, 700), 'left'); });
        });
      });
    });
    // b3: the liquid engine
    grp(window01(t, S('b3') - 0.1, tEnd, 0.5, 0.5), () => {
      const x = X(330), run = t > cue('b3', 1) ? 1 : 0;
      // throttle, off and on again
      const ta = cue('b3', 2);
      let fire = run * smooth(t, cue('b3', 1), 0.5);
      if (t > ta && t < ta + 1.2) fire *= 0.65 + 0.35 * Math.cos((t - ta) * 5.2);
      if (t > ta + 1.4 && t < ta + 2.6) fire *= Math.max(0, 1 - smooth(t, ta + 1.4, 0.2) + smooth(t, ta + 2.3, 0.25));
      grp(fade(t, cue('b3', 0), 0.5), () => {
        tankV(x + 30, 96, 110, 150, ORG, 0.85); tankV(x - 140, 96, 110, 150, ICE, 0.85);
        text('דלק', x + 85, 176, C.sky, F.UI(24, 800)); text('מחמצן', x - 85, 176, C.sky, F.UI(24, 800));
        flowLine([[x + 85, 246], [x + 85, 290], [x + 22, 290], [x + 22, 318]], t, ORG, 6, run);
        flowLine([[x - 85, 246], [x - 85, 290], [x - 22, 290], [x - 22, 318]], t, ICE, 6, run);
        // the turbopump
        ctx.save(); ctx.translate(x, 300); ctx.rotate(run ? (t - cue('b3', 1)) * 9 : 0);
        dot(0, 0, 22, '#5d6678'); for (let k = 0; k < 6; k++) { ctx.rotate(Math.PI / 3); line(0, 0, 18, 0, BODY, 3); } ctx.restore();
        circle(x, 300, 22, BODY2, 2.5);
        bellV(x, 324, 70, 50, { fire: fire, t: t, ps: 0.85 });
        text('מנוע נוזלי', x, 72, ORG, F.UI(30, 700));
      });
      grp(fade(t, cue('b3', 1), 0.4), () => { line(x - 26, 300, x - 150, 330, hx(C.text, 'aa'), 1.5); tagPad('משאבות', x - 156, 330, C.text, F.UI(22, 700), 'right'); });
      const rows = [[cue('b3', 2), 'לווסת'], [cue('b3', 2) + 1.4, 'לכבות ולהדליק שוב'], [cue('b3', 2) + 3.0, 'דחף סגולי גבוה יותר']];
      rows.forEach((r, i) => {
        const y = 170 + i * 90, p = pop(t, r[0], 0.4);
        popAt(p, X(640), y, () => { checkMark(X(640), y, 2, GRN); text(r[1], X(640) - 34, y + 2, C.text, F.UI(32, 700), 'right'); });
      });
      grp(fade(t, cue('b3', 3), 0.4), () => { warnTri(X(640), 470, 24, PNK); text('המחיר: מורכבות', X(640) - 40, 474, PNK, F.UI(32, 700), 'right'); });
    });
  });
}

/* ------------------------------------------------------------------ C · satellite propulsion */
function puffs(x, y, ang, t, t0, period, a) {          // a thruster that fires short pulses of gas
  const ph = ((t - t0) % period + period) % period, on = t > t0 && ph < 0.35;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); smallBell(0, 0, 14, 8, '#8e97a8'); ctx.restore();
  if (!on) return;
  const k = ph / 0.35;
  for (let j = 0; j < 7; j++) {
    const rn = prng(j * 13 + Math.floor((t - t0) / period) * 101), d = 14 + 46 * k * (0.6 + 0.6 * rn()), sp = (rn() - 0.5) * 0.5;
    grp((1 - k) * (a || 1), () => dot(x + Math.cos(ang + Math.PI / 2 + sp) * d, y + Math.sin(ang + Math.PI / 2 + sp) * d, 4 + 4 * k, rgba(ICE, 0.75)));
  }
}
function sceneC(t) {
  const t0 = S('c1') - 0.2, tEnd = S('T4') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // c1: a satellite engine fires thousands of small pulses
    grp(window01(t, t0, S('c2') - 0.05, 0.5, 0.4), () => {
      const x = X(820), y = 300;
      grp(fade(t, cue('c1', 0), 0.4), () => {
        text('מנוע של לוויין', x, 110, C.text, F.UI(32, 700));
        satBox(x, y, 1.7, { fuel: 0.8, col: ORG });
        [[x - 70, y - 70, Math.PI * 0.75, 0], [x + 70, y - 70, -Math.PI * 0.75, 0.5], [x - 70, y + 70, Math.PI * 0.25, 0.9], [x + 70, y + 70, -Math.PI * 0.25, 0.3]].forEach((q) => puffs(q[0], q[1], q[2], t, cue('c1', 2) + q[3], 1.3));
      });
      grp(fade(t, cue('c1', 1), 0.4), () => tagPad('הדלק נשמר שנים', X(330), 230, ORG, F.UI(30, 700)));
      grp(fade(t, cue('c1', 2), 0.4), () => {
        const n = Math.floor(3000 * smooth(t, cue('c1', 2), 3.2));
        tagPad('הדלקות: ' + fmt(n), X(330), 320, BLU, F.UI(30, 700));
        text('פעימות קטנות ומדויקות', X(330), 400, C.ink2, F.UI(24, 600));
      });
    });
    // c2-c3: hydrazine, the storable pair, cold gas, on one scale of specific impulse
    grp(window01(t, S('c2') - 0.1, S('c4') - 0.05, 0.5, 0.4), () => {
      const sx = (v) => 200 + v / 350 * 880, ys = 492;
      grp(fade(t, cue('c2', 1), 0.4), () => {
        line(200, ys, 1080, ys, C.line, 2);
        [0, 100, 200, 300].forEach((v) => { line(sx(v), ys - 6, sx(v), ys + 6, C.muted, 2); text(String(v), sx(v), ys + 24, C.muted, F.UI(18, 600)); });
        text('דחף סגולי, שניות', 640, ys + 56, C.ink2, F.UI(20, 700));
      });
      const band = (lo, hi, col, t1, lab, x0) => grp(fade(t, t1, 0.4), () => {
        ctx.save(); rrect(sx(lo) - 3, ys - 11, sx(hi) - sx(lo) + 6, 22, 6); ctx.fillStyle = col; ctx.fill(); ctx.restore();
        line(x0, 418, (sx(lo) + sx(hi)) / 2, ys - 14, hx(col, 'aa'), 1.5);
        tagPad(lab, x0, 418, col, F.UI(22, 700));
      });
      // hydrazine (middle)
      const xh = 640;
      grp(fade(t, cue('c2', 0), 0.4), () => {
        ctx.save(); ctx.beginPath(); ctx.arc(xh, 170, 46, 0, 2 * Math.PI); ctx.fillStyle = hx(ORG, 'cc'); ctx.fill(); ctx.strokeStyle = BODY2; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
        text('הידרזין', xh, 172, C.sky, F.UI(20, 800));
        flowLine([[xh, 216], [xh, 250]], t, ORG, 5, 1);
        ctx.save(); rrect(xh - 34, 250, 68, 44, 6); ctx.fillStyle = '#5d6678'; ctx.fill(); ctx.restore();
        for (let k = 0; k < 10; k++) dot(xh - 26 + (k % 5) * 13, 262 + Math.floor(k / 5) * 18, 4, '#c9a54a');
        tagPad('זרז', xh + 44, 272, GLD, F.UI(20, 700), 'left');
        smallBell(xh, 294, 40, 26);
        exhaust(t, { t0: cue('c2', 0), rate: 40, speed: 160, life: 0.6, ang: Math.PI / 2, spread: 0.5, r: 4, col: '#fff1dc', col2: C.muted, seed: 11, origin: () => [xh, 336] });
        text('חד-רכיבי', xh, 96, ORG, F.UI(28, 700));
      });
      band(220, 235, ORG, cue('c2', 1), '220 עד 235', xh);
      grp(fade(t, cue('c2', 2), 0.4), () => { warnTri(xh - 70, 380, 16, PNK); text('רעיל', xh - 94, 382, PNK, F.UI(24, 700), 'right'); });
      // the storable pair (right)
      const xs2 = 1000;
      grp(fade(t, cue('c3', 0), 0.4), () => {
        tankV(xs2 + 8, 136, 56, 110, ORG, 0.85); tankV(xs2 - 64, 136, 56, 110, ICE, 0.85);
        flowLine([[xs2 + 36, 246], [xs2 + 36, 268], [xs2 + 6, 268], [xs2 + 6, 286]], t, ORG, 5, 1);
        flowLine([[xs2 - 36, 246], [xs2 - 36, 268], [xs2 - 6, 268], [xs2 - 6, 286]], t, ICE, 5, 1);
        bellV(xs2, 286, 6, 20, { fire: 0.35, t: t, ps: 0.45 });
        text('זוג אגיר', xs2, 96, ORG, F.UI(28, 700));
        grp(fade(t, cue('c3', 0) + 1.2, 0.3), () => tagPad('נדלק מעצמו במגע', xs2 - 36, 330, C.text, F.UI(20, 700), 'right'));
      });
      band(290, 325, ORG, cue('c3', 0) + 2.2, 'כ-300', xs2);
      grp(fade(t, cue('c3', 1), 0.4), () => tagPad('לוויין תקשורת למסלול הגאוסטציונרי', 1000, 548, GLD, F.UI(20, 700)));
      // cold gas (left)
      const xg = 280;
      grp(fade(t, cue('c3', 2), 0.4), () => {
        tankV(xg - 30, 130, 60, 150, '#7d8799', 1);
        text('חנקן', xg, 210, C.sky, F.UI(20, 800));
        flowLine([[xg, 280], [xg, 300]], t, '#9aa4b6', 5, 1);
        smallBell(xg, 300, 26, 16);
        puffs(xg, 300, 0, t, cue('c3', 2) + 0.3, 0.8);
        text('גז קר', xg, 96, C.muted, F.UI(28, 700));
        grp(fade(t, cue('c3', 2) + 1.0, 0.3), () => tagPad('דחיפות זעירות', xg + 110, 330, ICE, F.UI(20, 700), 'left'));
      });
      band(50, 75, C.muted, cue('c3', 2) + 0.8, '50 עד 75', xg);
    });
    // c4: in space the propellant floats
    grp(window01(t, S('c4') - 0.1, tEnd, 0.5, 0.5), () => {
      grp(fade(t, cue('c4', 0), 0.4), () => kicker('מבט הנדסי', 640, 86, GLD));
      const blobs = (cx, cy, w, h, n, seed, pull) => {
        for (let k = 0; k < n; k++) {
          const rn = prng(seed + k * 17), bx = cx + (rn() - 0.5) * w * 0.7 + 10 * Math.sin(t * 0.9 + k), by = cy + (rn() - 0.5) * h * 0.7 + 8 * Math.cos(t * 0.7 + k * 1.3);
          const tx = cx + (rn() < 0.5 ? -1 : 1) * w * 0.36, ty = cy + h * 0.3;
          dot(mixN(bx, tx, pull), mixN(by, ty, pull), 7 + 10 * rn(), rgba(ORG, 0.85));
        }
      };
      // the problem
      grp(window01(t, cue('c4', 1), cue('c4', 2) + 0.2, 0.4, 0.4), () => {
        const cx = 640, cy = 320;
        ctx.save(); rrect(cx - 120, cy - 170, 240, 340, 110); ctx.fillStyle = hx(C.panel3, 'ff'); ctx.fill(); ctx.strokeStyle = BODY2; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
        blobs(cx, cy, 240, 340, 9, 3, 0);
        line(cx, cy + 170, cx, cy + 200, '#8e97a8', 8);
        tagPad('הדלק מרחף בתוך המכל', cx, 140 - 20, C.text, F.UI(26, 700));
        grp(fade(t, cue('c4', 1) + 1.0, 0.3), () => tagPad('?', cx + 30, cy + 214, PNK, F.UI(26, 800), 'left'));
      });
      // the diaphragm (right) and the vanes (left)
      grp(fade(t, cue('c4', 2), 0.5), () => {
        const cx = X(400), cy = 330, d = 40 * smooth(t, cue('c4', 2) + 0.3, 2.5);
        ctx.save(); rrect(cx - 100, cy - 150, 200, 300, 96); ctx.clip();
        ctx.fillStyle = rgba(ICE, 0.18); ctx.fillRect(cx - 100, cy - 150, 200, 300);
        ctx.fillStyle = hx(ORG, 'dd'); ctx.beginPath(); ctx.moveTo(cx - 100, cy - 10 + d); ctx.quadraticCurveTo(cx, cy + 40 + d, cx + 100, cy - 10 + d); ctx.lineTo(cx + 100, cy + 150); ctx.lineTo(cx - 100, cy + 150); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = C.text; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx - 100, cy - 10 + d); ctx.quadraticCurveTo(cx, cy + 40 + d, cx + 100, cy - 10 + d); ctx.stroke();
        ctx.restore();
        ctx.save(); rrect(cx - 100, cy - 150, 200, 300, 96); ctx.strokeStyle = BODY2; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
        text('גז בלחץ', cx, cy - 70, ICE, F.UI(22, 700));
        line(cx, cy + 150, cx, cy + 186, '#8e97a8', 8);
        arrowP(cx, cy + 160, cx, cy + 200, smooth(t, cue('c4', 2) + 0.6, 0.6), ORG, 3);
        tagPad('קרום גמיש', cx, cy - 184, C.text, F.UI(26, 700));
      });
      grp(fade(t, cue('c4', 3), 0.5), () => {
        const cx = X(880), cy = 330, pull = smooth(t, cue('c4', 3) + 0.4, 2.4);
        ctx.save(); rrect(cx - 100, cy - 150, 200, 300, 96); ctx.fillStyle = hx(C.panel3, 'ff'); ctx.fill(); ctx.restore();
        [-1, 1].forEach((sg) => { ctx.save(); ctx.strokeStyle = GLD; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + sg * 12, cy + 146); ctx.quadraticCurveTo(cx + sg * 88, cy + 120, cx + sg * 88, cy - 40); ctx.stroke(); ctx.restore(); });
        blobs(cx, cy, 200, 300, 7, 9, pull);
        ctx.save(); ctx.fillStyle = hx(ORG, 'ee'); ctx.beginPath(); ctx.ellipse(cx, cy + 138, 30 * pull + 4, 12 * pull + 2, 0, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
        ctx.save(); rrect(cx - 100, cy - 150, 200, 300, 96); ctx.strokeStyle = BODY2; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
        line(cx, cy + 150, cx, cy + 186, '#8e97a8', 8);
        tagPad('רשתות ומתח פנים', cx, cy - 184, C.text, F.UI(26, 700));
      });
    });
  });
}

/* ------------------------------------------------------------------ D · electric propulsion */
function sceneD(t) {
  const t0 = S('d1') - 0.2, tEnd = S('T5') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // d1: ions and grids; the Hall thruster
    grp(window01(t, t0, S('d2') - 0.05, 0.5, 0.4), () => {
      const xg = 640, xr = 1080, yc = 300, hh = 120, tIon = cue('d1', 1) - 1.7, tAcc = cue('d1', 1);
      grp(fade(t, cue('d1', 0), 0.4), () => {
        ctx.save(); rrect(xg, yc - hh, xr - xg, 2 * hh, 18); ctx.fillStyle = hx(C.panel3, 'ff'); ctx.fill(); ctx.strokeStyle = BODY2; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
        flowLine([[xr + 90, yc], [xr, yc]], t, '#9aa4b6', 8, 1);
        text('קסנון', xr + 70, yc - 30, C.ink2, F.UI(22, 700));
        // atoms drifting in, turning into ions, then thrown out through the grids
        for (let k = 0; k < 26; k++) {
          const rn = prng(k * 29 + 1), y0 = yc + (rn() - 0.5) * 1.7 * hh, ph = (t * 0.25 + rn()) % 1;
          let x = xr - 20 - ph * (xr - xg - 40), ion = t > tIon + rn() * 1.2;
          const acc = t > tAcc;
          if (acc) { const ph2 = (t * 0.9 + rn()) % 1; x = xg + 40 + (xr - xg - 80) * (1 - ph2); if (ph2 > 0.75) x = xg - (ph2 - 0.75) * 4 * 360; }
          if (x < xg - 10 && !acc) continue;
          if (ion) { dot(x, y0, 6, BLU); text('+', x, y0 + 1, C.sky, F.UI(12, 800)); } else dot(x, y0, 6, '#9aa4b6');
        }
        text('הגז', 860, yc - hh - 26, C.ink2, F.UI(22, 700));
      });
      grp(fade(t, tIon, 0.4), () => tagPad('הופכים ליונים', 860, yc + hh + 30, BLU, F.UI(24, 700)));
      grp(fade(t, tAcc - 0.3, 0.4), () => {
        [0, 18].forEach((dx, i) => { ctx.save(); ctx.strokeStyle = i ? PNK : GRN; ctx.lineWidth = 5; ctx.setLineDash([16, 8]); ctx.beginPath(); ctx.moveTo(xg + dx, yc - hh + 6); ctx.lineTo(xg + dx, yc + hh - 6); ctx.stroke(); ctx.restore(); });
        const g = ctx.createLinearGradient(xg, 0, 260, 0); g.addColorStop(0, rgba(BLU, 0.55)); g.addColorStop(1, rgba(BLU, 0));
        ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(xg, yc - hh + 10); ctx.lineTo(260, yc - hh - 20); ctx.lineTo(260, yc + hh + 20); ctx.lineTo(xg, yc + hh - 10); ctx.closePath(); ctx.globalAlpha *= smooth(t, tAcc, 0.6); ctx.fill(); ctx.restore();
      });
      grp(fade(t, cue('d1', 2), 0.4), () => { tagPad('רשתות: מנוע יוני', xg + 10, yc - hh - 30, GRN, F.UI(24, 700)); });
      grp(fade(t, cue('d1', 3), 0.5), () => {
        card(80, 380, 330, 200, hx(BLU, '99'));
        hallEnd(170, 480, 62, t, 1);
        text('מנוע הול', 330, 456, BLU, F.UI(28, 700)); text('שדה מגנטי', 330, 500, C.ink2, F.UI(22, 600));
      });
    });
    // d2: high exhaust speed, small thrust
    grp(window01(t, S('d2') - 0.1, S('d3') - 0.05, 0.5, 0.4), () => {
      const yb = 500, k = 300 / 4000, xc = X(280), xe = X(130);
      grp(fade(t, cue('d2', 0), 0.4), () => {
        tagPad('פליטה: 15 עד 40 ק"מ בשנייה', X(205), 84, BLU, F.UI(26, 700));
        line(X(60), yb, X(360), yb, C.line, 2);
        text('דחף סגולי, שניות', X(205), 128, C.ink2, F.UI(20, 700));
      });
      grp(fade(t, cue('d2', 1), 0.4), () => {
        const p = smooth(t, cue('d2', 1), 0.8);
        ctx.save(); rrect(xc - 45, yb - 465 * k, 90, 465 * k, 6); ctx.fillStyle = hx(ORG, 'cc'); ctx.fill(); ctx.restore();
        text('465', xc, yb - 465 * k - 20, ORG, F.UI(22, 700)); text('כימי', xc, yb + 26, C.ink2, F.UI(22, 700));
        ctx.save(); rrect(xe - 45, yb - 4000 * k * p, 90, 2500 * k * p, 6); ctx.fillStyle = hx(BLU, 'cc'); ctx.fill(); ctx.restore();
        grp(fade(t, cue('d2', 1) + 0.8, 0.3), () => { text('4,000', xe, yb - 4000 * k - 20, BLU, F.UI(22, 700)); text('1,500', xe, yb - 1500 * k + 22, C.sky, F.UI(20, 800)); });
        text('חשמלי', xe, yb + 26, C.ink2, F.UI(22, 700));
      });
      grp(fade(t, cue('d2', 2), 0.4), () => tagPad('אבל ההספק מגביל', 330, 96, GLD, F.UI(32, 700)));
      grp(fade(t, cue('d2', 3), 0.4), () => {
        panelIcon(560, 250, 110, 72);
        arrowP(496, 250, 384, 250, smooth(t, cue('d2', 3), 0.5), GLD, 3.5);
        tagPad('1.35 קילוואט', 440, 206, GLD, F.UI(22, 700));
        ctx.save(); ctx.translate(330, 250); ctx.rotate(Math.PI / 2); ionDown(0, -42, 70, smooth(t, cue('d2', 3) + 0.6, 0.6) * 0.7, t); ctx.restore();
        grp(fade(t, cue('d2', 3) + 1.2, 0.4), () => tagPad('דחף: 0.08 ניוטון', 300, 330, BLU, F.UI(24, 700)));
      });
      grp(fade(t, cue('d2', 3) + 2.6, 0.4), () => {
        weightIcon(540, 372, 1.6, '8 גרם');
        text('כמו משקל של 8 גרם', 490, 460, C.text, F.UI(28, 700), 'right');
      });
    });
    // d3: the spiral to GEO against the Hohmann transfer
    grp(window01(t, S('d3') - 0.1, S('d4') - 0.05, 0.5, 0.4), () => {
      const cy = 316, rL = 50, rG = 160, pe = [X(380), X(930)];   // electric first in reading order
      const panel = (cx, t1) => grp(fade(t, t1, 0.4), () => { earth(cx, cy, 30); circle(cx, cy, rL, hx(C.text, '66'), 1.5); circle(cx, cy, rG, hx(C.text, '55'), 1.5, [6, 6]); });
      panel(pe[0], cue('d3', 0)); panel(pe[1], cue('d3', 2));
      grp(fade(t, cue('d3', 0), 0.4), () => {
        text('חשמלי', pe[0], 112, BLU, F.UI(30, 700));
        text('2 טון · 10 קילוואט', pe[0], 140 + 6, C.ink2, F.UI(20, 600));
        text('גאוסטציונרי', pe[0] + rG * 0.72, cy - rG * 0.72 - 14, C.muted, F.UI(16, 600));
      });
      const N = 7, sp = []; for (let i = 0; i <= 600; i++) { const th = i / 600 * 2 * Math.PI * N; const r = rL + (rG - rL) * i / 600; sp.push([pe[0] + r * Math.cos(th), cy - r * Math.sin(th)]); }
      grp(fade(t, cue('d3', 1), 0.3), () => { const e = polyline(sp, smooth(t, cue('d3', 1), 4.2), BLU, 2.5); if (e) dot(e[0], e[1], 5, C.text); });
      grp(fade(t, cue('d3', 1) + 2.0, 0.4), () => tagPad('כ-450 ק"ג דלק', pe[0], 520, BLU, F.UI(26, 700)));
      grp(fade(t, cue('d3', 2), 0.4), () => {
        text('כימי', pe[1], 112, ORG, F.UI(30, 700));
        const a = (rL + rG) / 2, b = Math.sqrt(rL * rG), ecx = pe[1] - (a - rL), hp = [];
        for (let i = 0; i <= 80; i++) { const ph = i / 80 * Math.PI; hp.push([ecx + a * Math.cos(ph), cy - b * Math.sin(ph)]); }
        const e = polyline(hp, smooth(t, cue('d3', 2) + 0.2, 1.0), ORG, 3); if (e) dot(e[0], e[1], 5, C.text);
        grp(fade(t, cue('d3', 2) + 0.8, 0.4), () => tagPad('יותר מ-1,400 ק"ג דלק', pe[1], 520, ORG, F.UI(26, 700)));
      });
      grp(fade(t, cue('d3', 3), 0.4), () => {
        tagPad('כ-5 חודשים', pe[0], 566, C.text, F.UI(24, 700));
        tagPad('כ-5 שעות', pe[1], 566, C.text, F.UI(24, 700));
      });
    });
    // d4: 2015, two electric satellites on one launcher
    grp(window01(t, S('d4') - 0.1, tEnd, 0.5, 0.5), () => {
      const x = X(860);
      grp(fade(t, cue('d4', 0), 0.4), () => {
        ctx.save(); ctx.beginPath(); ctx.moveTo(x - 110, 560); ctx.lineTo(x - 110, 200); ctx.bezierCurveTo(x - 110, 120, x - 50, 80, x, 70); ctx.bezierCurveTo(x + 50, 80, x + 110, 120, x + 110, 200); ctx.lineTo(x + 110, 560);
        ctx.strokeStyle = BODY2; ctx.lineWidth = 3; ctx.setLineDash([10, 7]); ctx.stroke(); ctx.restore();
        [[400, 'לוויין 1'], [240, 'לוויין 2']].forEach((s, i) => {
          const p = pop(t, cue('d4', 0) + 0.4 + 0.5 * i, 0.4);
          popAt(p, x, s[0], () => {
            ctx.save(); rrect(x - 74, s[0] - 66, 148, 132, 10); ctx.fillStyle = '#c9a54a'; ctx.fill(); ctx.strokeStyle = C.starDeep; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
            text(s[1], x, s[0] - 8, C.onStar, F.UI(22, 800));
            ionDown(x, s[0] + 26, 34, 0, t);
          });
        });
        text('2015', X(380), 220, GLD, F.NUM(110));
        text('לווייני התקשורת', X(380), 320, C.text, F.UI(28, 700));
        text('החשמליים לגמרי הראשונים', X(380), 360, C.text, F.UI(28, 700));
      });
      grp(fade(t, cue('d4', 1), 0.4), () => tagPad('קלים כל כך: שניים על משגר אחד', X(380), 450, GRN, F.UI(26, 700)));
    });
  });
}

/* ------------------------------------------------------------------ E · nuclear, the sail, and how to choose */
function missionCard(cx, y, title, icon, rows, p) {
  popAt(p, cx, y + 160, () => {
    card(cx - 132, y, 264, 330, C.hair2);
    icon(cx, y + 70);
    text(title, cx, y + 150, C.text, F.UI(26, 700));
    rows.forEach((r, i) => {
      const yy = y + 204 + i * 64;
      if (r[1]) checkMark(cx + (HE ? 104 : -104), yy, 1.4, GRN); else crossMark(cx + (HE ? 104 : -104), yy, 1.2, PNK);
      text(r[0], cx + (HE ? 84 : -84), yy, r[1] ? C.text : PNK, F.UI(22, 700), HE ? 'right' : 'left');
      text(r[2], cx + (HE ? 84 : -84), yy + 26, C.ink2, F.UI(17, 600), HE ? 'right' : 'left');
    });
  });
}
function sceneE(t) {
  const t0 = S('e1') - 0.2, tEnd = S('T6') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // e1: nuclear-thermal, then the solar sail
    grp(window01(t, t0, S('e2') - 0.05, 0.5, 0.4), () => {
      const xn = X(380);
      grp(fade(t, S('e1'), 0.4), () => {
        text('גרעיני-תרמי', xn, 84, PUR, F.UI(32, 700));
        tankV(xn - 50, 110, 100, 120, ICE, 0.9); text('מימן', xn, 172, C.sky, F.UI(22, 800));
        flowLine([[xn, 230], [xn, 250]], t, ICE, 6, 1);
        reactorIcon(xn, 290, 1.0, t);
        tagPad('כור', xn + (HE ? -60 : 60), 290, PUR, F.UI(22, 700), HE ? 'right' : 'left');
        bellV(xn, 324, 50, 40, { fire: 0.6, t: t, ps: 0.7 });
      });
      grp(fade(t, cue('e1', 0), 0.4), () => tagPad('850 עד 1,000 שניות', xn, 556, PUR, F.UI(26, 700)));
      grp(fade(t, cue('e1', 1), 0.4), () => tagPad('עוד לא טס', xn + (HE ? -150 : 150), 440, PNK, F.UI(26, 700)));
      const xs = X(900);
      grp(fade(t, cue('e1', 2), 0.5), () => {
        text('מפרש שמש', xs, 84, GLD, F.UI(32, 700));
        sunIcon(xs + (HE ? -190 : 190), 170, 22, t);
        for (let k = 0; k < 5; k++) {
          const ph = (t * 0.8 + k / 5) % 1, sx0 = xs + (HE ? -160 : 160), sy0 = 190;
          const ex = xs + (HE ? -30 : 30) + (k - 2) * 26, ey = 300 + (k - 2) * 26;
          grp(1 - ph, () => dot(mixN(sx0, ex, ph), mixN(sy0, ey, ph), 4, C.starHot));
        }
        sailIcon(xs, 320, 110, 0.12);
        text('בלי דלק', xs, 480, C.text, F.UI(26, 700));
      });
      grp(fade(t, cue('e1', 3), 0.4), () => {
        arrowP(xs, 320, xs + (HE ? 140 : -140), 400, smooth(t, cue('e1', 3), 2.4), GLD, 3);
        tagPad('דחיפה זעירה שלא נגמרת', xs, 540, GLD, F.UI(24, 700));
      });
    });
    // e2-e2b: four missions
    grp(window01(t, S('e2') - 0.1, S('e3') - 0.05, 0.5, 0.4), () => {
      grp(fade(t, cue('e2', 0), 0.4), () => text('אז איך בוחרים?', 640, 84, C.text, F.UI(34, 700)));
      const xs = [X(170), X(470), X(770), X(1070)], y = 130;
      const icons = [
        (x, y) => { ctx.save(); ctx.beginPath(); ctx.arc(x, y + 120, 110, Math.PI * 1.2, Math.PI * 1.8); ctx.fillStyle = hx(BLU, '55'); ctx.fill(); ctx.restore(); satBox(x, y - 10, 0.45, {}); },
        (x, y) => { earth(x - 70, y + 10, 18); circle(x - 70, y + 10, 70, hx(C.text, '44'), 1.2, [4, 4]); satBox(x, y + 10, 0.4, {}); },
        (x, y) => { dot(x, y + 32, 30, '#9aa0aa'); [[-10, 24, 5], [8, 40, 6], [14, 18, 4]].forEach((c) => dot(x + c[0], y + c[1], c[2], '#7d838d')); rocket(x, y - 6, 0.22, 0, { flame: 0.5, t: t, fins: false }); },
        (x, y) => { const rn = prng(5); for (let k = 0; k < 14; k++) dot(x - 90 + rn() * 180, y - 30 + rn() * 70, 3 + 5 * rn(), '#8a7f72'); satBox(x, y + 8, 0.32, {}); },
      ];
      const data = [
        [cue('e2', 1), 'לוויין נמוך', [['כימי', true, 'מתאים'], ['חשמלי', true, 'מתאים, הבדל קטן']]],
        [cue('e2', 2), 'לוויין תקשורת', [['כימי', true, 'מהיר, הרבה דלק'], ['חשמלי', true, 'חוסך טונות, לוקח חודשים']]],
        [cue('e2b', 0), 'נחיתה על הירח', [['כימי', true, 'דחף חזק'], ['חשמלי', false, 'חלש מדי']]],
        [cue('e2b', 1), 'גשושית לאסטרואידים', [['כימי', false, 'אין מקום לכל הדלק'], ['חשמלי', true, 'חסכוני מספיק']]],
      ];
      data.forEach((d, i) => missionCard(xs[i], y, d[1], icons[i], d[2], pop(t, d[0], 0.45)));
    });
    // e3: two propulsion systems on one spacecraft
    grp(window01(t, S('e3') - 0.1, tEnd, 0.5, 0.5), () => {
      grp(fade(t, cue('e3', 0), 0.4), () => text('חלליות רבות נושאות שתי מערכות', 640, 84, C.text, F.UI(32, 700)));
      const x = 640, y = 280;
      grp(fade(t, cue('e3', 0) + 0.3, 0.4), () => {
        satBox(x, y, 1.9, { fuel: 0.8, col: ORG });
        const fire = smooth(t, cue('e3', 1), 0.4) * (1 - smooth(t, cue('e3', 1) + 1.8, 0.4));
        bellV(x, y + 66, 26, 26, { fire: fire * 0.6, t: t, ps: 0.5 });
      });
      grp(fade(t, cue('e3', 1), 0.4), () => {
        tagPad('מנוע אגיר: מעבר מהיר', x + (HE ? 70 : -70), y + 150, ORG, F.UI(26, 700), HE ? 'left' : 'right');
      });
      grp(fade(t, cue('e3', 1) + 1.8, 0.4), () => {
        [[x - 80, y - 70, -2.4], [x + 80, y - 70, -0.75]].forEach((q) => {
          ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(q[2] + Math.PI / 2); ionDown(0, -30, 26, 0.45, t); ctx.restore();
        });
        line(x - 96, y - 92, x - 236, y - 130, hx(BLU, 'aa'), 1.5); tagPad('מנועי הול: תחזוקה', x - 242, y - 130, BLU, F.UI(26, 700), 'right');
      });
      grp(fade(t, cue('e3', 2), 0.4), () => tagPad('או: מנוע חשמלי ומנועי הידרזין קטנים', 640, 548, GLD, F.UI(26, 700)));
    });
  });
}

/* ------------------------------------------------------------------ G · takeaways */
function sceneG(t) {
  const items = [
    (x, y) => { itemText('ברקטה כימית האנרגיה והחומר הם אותו דלק', x, y - 16, C.text, 30); itemText('ולכן הדחף הסגולי נעצר בסביבות 465 שניות', x, y + 26, C.ink2, 24); },
    (x, y) => { itemText('מוצק פשוט ולא נכבה, נוזלי מורכב ונדלק מחדש', x, y - 16, C.text, 30); itemText('לוויינים: הידרזין, זוג אגיר וגז קר', x, y + 26, C.ink2, 24); },
    (x, y) => { itemText('חשמלי חוסך פי 5 עד 10 בדלק, אבל הדחף מוגבל בהספק', x, y - 16, C.text, 30); itemText('בחירת ההנעה היא תמיד פשרה', x, y + 26, C.ink2, 24); },
  ];
  takeaways(t, S('g1'), S('g5') + 0.2, items, [cue('g2', 0), cue('g3', 0), cue('g4', 0)]);
  closingCard(t, S('g5') - 0.1, 1e9, cue('g5', 0), cue('g5', 1));
}

window.VIDEO = makeVideo({
  init() {
    TAGS.push([S('b1'), S('T3'), ['איור להמחשה'], null]);
    TAGS.push([S('c1'), S('c2'), ['איור להמחשה'], null]);
    TAGS.push([S('c4'), S('T4'), ['איור להמחשה'], null]);
    TAGS.push([S('d1'), S('d2'), ['איור להמחשה'], null]);
    TAGS.push([S('d3'), S('d4'), ['לא בקנה מידה'], null]);
    TAGS.push([S('e1'), S('e2'), ['איור להמחשה'], null]);
    TAGS.push([S('e3'), S('T6'), ['איור להמחשה'], null]);
  },
  scenes(t) {
    if (t < S('a1') + 0.2) sceneS(t);
    if (t > S('a1') - 0.3 && t < S('T2') + 0.4) sceneA(t);
    if (t > S('b1') - 0.3 && t < S('T3') + 0.4) sceneB(t);
    if (t > S('c1') - 0.3 && t < S('T4') + 0.4) sceneC(t);
    if (t > S('d1') - 0.3 && t < S('T5') + 0.4) sceneD(t);
    if (t > S('e1') - 0.3 && t < S('T6') + 0.4) sceneE(t);
    if (t > S('g1') - 0.3) sceneG(t);
  },
});
