/* Space engineering, chapter 2 "הנעה רקטית", topic 4 summary video: "משוואת הרקטה: כמה דלק צריך" (Hebrew only).
   Narration rows and cue words: tools/video/hn02_t4_script.py. Timeline: courses/spaceeng/chapters/02-propulsion/videos/t4/.
   Loaded after core.js, ch01_kit.js and hn02_kit.js. The video opens the topic page and sums up the whole topic.
   Scenes: S title · A the kilogram that pushes all the unburned propellant, heavy at the start and light at the end,
   1 / 5 / continuous chunks (80% propellant, c = 3,000 m/s), doubling the propellant · B Tsiolkovsky's equation, its parts,
   the log ruler (x2 = +0.69 c), no thrust and no time · C the inverse: propellant share against dv / c, 63 / 86 / 95%,
   GTO to GEO with hydrazine and bipropellant, the wall of mass ratios · D a budget turned into kilograms from the end,
   an imaging satellite and a GEO satellite, propellant as the life clock, electric propulsion · E ground to orbit with one
   stage · G three takeaways and the closing card.
   Every time is a row start S(), a cue() or a row end. Numbers as in the topic's sims (sims/topic-04.js). */
'use strict';

const ORG = C.b, BLU = C.a, GRN = C.c, GLD = C.star, PUR = C.e, PNK = C.d;
const G0 = 9.80665, cOf = (isp) => isp * G0;
const fuelFrac = (dv, c) => 1 - Math.exp(-dv / c);

/* the rocket of scene A: 80% propellant, c = 3,000 m/s, thrown in N equal chunks; each chunk dv = c dm / m (m before the throw) */
function chunks(N) { const dm = 0.8 / N, v = [0]; for (let k = 0; k < N; k++) v.push(v[k] + 3000 * dm / (1 - k * dm)); return v; }
const V1 = chunks(1), V5 = chunks(5), V40 = chunks(40);

/* the GEO satellite of scene D, worked backwards from the dry mass (bipropellant, 320 s) */
const GEO = (() => {
  const c = cOf(320), dry = 2000, items = [['מ-GTO ל-GEO', 1500], ['תחזוקת עמדה, 50 בשנה', 750], ['מסלול קברות', 11]];
  let m = dry; const fuel = [];
  for (let i = items.length - 1; i >= 0; i--) { const f = m * (Math.exp(items[i][1] / c) - 1); fuel[i] = f; m += f; }
  return { dry: dry, items: items, fuel: fuel, total: m, elec: dry * (Math.exp(2261 / cOf(1600)) - 1) };
})();

/* ------------------------------------------------------------------ small helpers */
function leader(x0, y0, x1, y1, col) { line(x0, y0, x1, y1, hx(col, '99'), 1.5); }
function bracketV(x, y0, y1, dir, col, p) {        // a vertical bracket at x from y0 to y1, its ticks pointing to dir (-1 left, +1 right)
  p = p === undefined ? 1 : p; if (p <= 0) return;
  const ym = (y0 + y1) / 2, h = (y1 - y0) / 2 * p;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.beginPath();
  ctx.moveTo(x + dir * 10, ym - h); ctx.lineTo(x, ym - h); ctx.lineTo(x, ym + h); ctx.lineTo(x + dir * 10, ym + h);
  ctx.moveTo(x, ym); ctx.lineTo(x - dir * 8, ym); ctx.stroke(); ctx.restore();
}
function crossChip(s, x, y, col, p) {             // a chip with a red line through it
  const c = chip(s, x, y, col);
  if (p > 0) partLine(c.x + 6, y + 10, c.x + 6 + (c.w - 12), y - 10, p, PNK, 3.5);
}
function stack(x, yb, w, blocks, a) {             // a mass column from the bottom up: blocks [{h, col, a}]
  let y = yb;
  blocks.forEach((b) => {
    const ba = (b.a === undefined ? 1 : b.a) * (a === undefined ? 1 : a);
    if (ba <= 0.002) { y -= b.h; return; }
    grp(ba, () => {
      ctx.save(); ctx.fillStyle = hx(b.col, 'dd'); ctx.fillRect(x - w / 2, y - b.h, w, b.h);
      if (b.hl) { ctx.strokeStyle = C.text; ctx.lineWidth = 2.5; ctx.strokeRect(x - w / 2 + 1, y - b.h + 1, w - 2, b.h - 2); }
      ctx.restore();
    });
    b.y0 = y - b.h; b.y1 = y; y -= b.h;
  });
  return y;
}
function gauge(x, y, r, lvl, col) {               // a fuel gauge, lvl 1 = full (right) .. 0 = empty (left)
  ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = hx(C.panel3, 'ff'); ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 2 * Math.PI); ctx.stroke();
  ctx.strokeStyle = col; ctx.beginPath(); ctx.arc(x, y, r, Math.PI, Math.PI + Math.PI * clamp(lvl)); ctx.stroke();
  const a = Math.PI + Math.PI * clamp(lvl); line(x, y, x + Math.cos(a) * (r - 18), y + Math.sin(a) * (r - 18), C.text, 4); dot(x, y, 7, C.text);
  ctx.restore();
  text('E', x - r, y + 28, PNK, F.UI(18, 700)); text('F', x + r, y + 28, GRN, F.UI(18, 700));
}

/* ------------------------------------------------------------------ S · title */
function sceneS(t) {
  topicTitle(t, 0.3, S('a1') - 0.1, 'פרק 2 · נושא 4 · סיכום', 'משוואת הרקטה: כמה דלק צריך', 'איך הופכים Δv למסה של דלק, ולמה התשובה גדלה כל כך מהר?');
  grp(window01(t, cue('s2', 2) - 0.3, S('a1') - 0.1, 0.6, 0.5), () => {
    [[0.63, 760], [0.86, 640], [0.95, 520]].forEach((b, i) => {
      const p = smooth(t, cue('s2', 2) - 0.2 + i * 0.25, 0.7);
      massBar(b[1], 600, 70, 110, [{ f: b[0], col: ORG }, { f: 1 - b[0], col: BLU }], p, { labels: false });
    });
  });
}

/* ------------------------------------------------------------------ A · a rocket that loses mass */
function sceneA(t) {
  const t0 = S('a1') - 0.2, tEnd = S('T2') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // a1: one column, the kilogram at the bottom pushes everything above it
    grp(window01(t, t0, S('a2') + 0.1, 0.5, 0.5), () => {
      const x = 640, yb = 560, h = 400, w = 130;
      massBar(x, yb, w, h, [{ f: 0.8, col: ORG, lab: 'דלק' }, { f: 0.12, col: BLU, lab: 'מבנה' }, { f: 0.08, col: GRN, lab: 'מטען' }], smooth(t, t0 + 0.1, 0.8), { side: -1 });
      grp(fade(t, cue('a1', 0), 0.4), () => {
        const pulse = 0.55 + 0.45 * Math.sin(t * 6);
        ctx.save(); ctx.fillStyle = rgba(GLD, 0.45 + 0.35 * pulse); ctx.fillRect(x - w / 2, yb - 26, w, 26); ctx.restore();
        exhaust(t, { t0: cue('a1', 0) - 1, rate: 70, speed: 240, life: 0.3, ang: Math.PI / 2, spread: 0.35, origin: () => [x, yb + 2], r: 3, seed: 41 });
        text('קילוגרם שנשרף', x + w / 2 + 18, yb - 12, GLD, F.UI(22, 700), 'left');
      });
      grp(fade(t, cue('a1', 1), 0.4), () => {
        bracketV(x + w / 2 + 14, yb - h, yb - h * 0.8, 1, BLU, smooth(t, cue('a1', 1), 0.4));
        text('צריך להאיץ את המבנה והמטען', x + w / 2 + 34, yb - h * 0.9 + 6, BLU, F.UI(22, 700), 'left');
      });
      grp(fade(t, cue('a1', 2), 0.4), () => {
        bracketV(x + w / 2 + 14, yb - h * 0.8 + 4, yb - 30, 1, ORG, smooth(t, cue('a1', 2), 0.5));
        text('וגם את כל הדלק', x + w / 2 + 34, yb - h * 0.45 - 12, ORG, F.UI(24, 700), 'left');
        text('שעוד לא נשרף', x + w / 2 + 34, yb - h * 0.45 + 20, ORG, F.UI(24, 700), 'left');
      });
    });
    // a2: the same kilogram at the start (heavy) and at the end (light); reading order: right first
    grp(window01(t, S('a2') - 0.1, S('a3') - 0.05, 0.5, 0.4), () => {
      const yb = 520, w = 110, u = 300;
      [[880, 1.0, 'בהתחלה: כבדה', 'כל קילוגרם נותן מעט', cue('a2', 0)], [400, 0.24, 'בסוף: קלה', 'כל קילוגרם נותן הרבה', cue('a2', 1)]].forEach((r) => {
        const x = r[0], m = r[1], p = smooth(t, r[4], 0.6);
        grp(fade(t, r[4], 0.4), () => {
          const fuel = m - 0.2;
          stack(x, yb, w, [{ h: u * fuel, col: ORG }, { h: u * 0.12, col: BLU }, { h: u * 0.08, col: GRN }]);
          ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.strokeRect(x - w / 2, yb - u * m, w, u * m); ctx.restore();
          text(r[2], x, 150, C.text, F.UI(30, 700));
          // the same chunk leaves below, the rocket gains speed (arrow length ~ 1 / m)
          const cy = yb + 14 + 36 * p;
          ctx.save(); ctx.globalAlpha *= 1 - 0.6 * p; ctx.fillStyle = GLD; ctx.fillRect(x - 11, cy, 22, 16); ctx.restore();
          const L = 32 / m;
          arrowP(x + w / 2 + 36, yb - 20, x + w / 2 + 36, yb - 20 - L, p, GRN, 5);
          grp(fade(t, r[4] + 0.5, 0.4), () => text(r[3], x + w / 2 + 52, yb - 20 - L * 0.5, GRN, F.UI(22, 700), 'left'));
        });
      });
      grp(fade(t, cue('a2', 0) + 0.3, 0.4), () => text('אותו קילוגרם', 640, 590, GLD, F.UI(22, 700)));
    });
    // a3-a4: 1, 5 and a stream of chunks
    grp(window01(t, S('a3') - 0.1, S('a5') - 0.05, 0.5, 0.4), () => {
      const P = plotBox(150, 120, 640, 380, { x0: 0, x1: 0.8, y0: 0, y1: 5200 });
      grp(fade(t, cue('a3', 0), 0.4), () => {
        massBar(1190, 420, 70, 230, [{ f: 0.8, col: ORG }, { f: 0.2, col: BLU }], smooth(t, cue('a3', 0), 0.6), { labels: false });
        text('80% דלק', 1190, 166, ORG, F.UI(26, 700));
      });
      grp(fade(t, cue('a3', 1), 0.4), () => { text('מהירות פליטה', 1190, 466, C.ink2, F.UI(20, 600)); text('3,000 מ\'/ש\'', 1190, 498, BLU, F.UI(26, 700)); });
      grp(fade(t, cue('a3', 2) - 0.2, 0.4), () => {
        P.frame();
        [0, 0.2, 0.4, 0.6, 0.8].forEach((v) => text(fmt(v * 100) + '%', P.X(v), P.y + P.h + 26, C.muted, F.UI(17, 600)));
        [1000, 2000, 3000, 4000, 5000].forEach((v) => { text(fmt(v), P.x - 12, P.Y(v) + 6, C.muted, F.UI(16, 600), 'right'); line(P.x, P.Y(v), P.x + P.w, P.Y(v), hx(C.line, '66'), 1); });
        text('כמה מהדלק כבר נזרק', P.x + P.w / 2, P.y + P.h + 58, C.ink2, F.UI(19, 600));
        text('מהירות הרקטה (מ\'/ש\')', P.x, P.y - 18, C.ink2, F.UI(19, 600), 'left');
      });
      const stair = (V, col, p, w) => P.clip(() => {
        const N = V.length - 1, dm = 0.8 / N, upto = p * N;
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 4; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(P.X(0), P.Y(0));
        for (let k = 0; k < N && k < upto; k++) {
          const f = clamp(upto - k);
          ctx.lineTo(P.X(dm * (k + f)), P.Y(V[k]));
          if (f >= 1) ctx.lineTo(P.X(dm * (k + 1)), P.Y(V[k + 1]));
        }
        ctx.stroke(); ctx.restore();
      });
      const endTag = (v, s, col, t1) => grp(fade(t, t1, 0.4), () => { dot(P.X(0.8), P.Y(v), 6, col); text(s, P.X(0.8) + 16, P.Y(v) + 8, col, F.UI(22, 700), 'left'); });
      // a3: one chunk
      grp(fade(t, cue('a3', 2), 0.3), () => stair(V1, ORG, smooth(t, cue('a3', 2) + 0.1, 1.2), 4));
      endTag(V1[1], 'מנה אחת: 2,400', ORG, cue('a3', 3));
      // a4: five chunks, the late ones push a light rocket; then the stream and the equation's curve
      grp(fade(t, cue('a4', 0), 0.3), () => stair(V5, GRN, smooth(t, cue('a4', 0) + 0.1, 1.6), 4));
      endTag(V5[5], 'חמש מנות: מעל 4,000', GRN, cue('a4', 0) + 1.6);
      grp(fade(t, cue('a4', 1), 0.4), () => {
        const dm = 0.16;
        tagPad('המנה הראשונה', P.X(dm) + 6, P.Y(V5[1]) - 34, C.ink2, F.UI(18, 700), 'left');
        ctx.save(); ctx.strokeStyle = GLD; ctx.lineWidth = 3; ctx.strokeRect(P.X(dm) - 7, P.Y(V5[1]) - 4, 14, P.Y(V5[0]) - P.Y(V5[1]) + 8); ctx.strokeRect(P.X(0.8) - 7, P.Y(V5[5]) - 4, 14, P.Y(V5[4]) - P.Y(V5[5]) + 8); ctx.restore();
        tagPad('המנה האחרונה: פי 2.8', P.X(0.8) - 16, P.Y((V5[4] + V5[5]) / 2) + 8, GLD, F.UI(18, 700), 'right');
      });
      grp(fade(t, cue('a4', 2), 0.4), () => {
        stair(V40, hx(GLD, '88'), smooth(t, cue('a4', 2), 1.2), 2);
        P.curve((x) => 3000 * Math.log(1 / (1 - x)), 0, 0.8, 160, GLD, 3, [8, 6], smooth(t, cue('a4', 2) + 0.3, 1.4));
      });
      endTag(3000 * Math.log(5), 'זרם רציף: כ-4,830', GLD, cue('a4', 2) + 1.6);
    });
    // a5: twice the propellant is not twice the speed change
    grp(window01(t, S('a5') - 0.05, tEnd, 0.5, 0.5), () => {
      const yb = 540, w = 100, u = 110;
      grp(fade(t, cue('a5', 0), 0.4), () => {
        chip('פי 2 דלק = פי 2 Δv?', 640, 112, C.text);
        stack(1080, yb, w, [{ h: u, col: ORG }, { h: u, col: BLU }]);
        text('הרקטה', 1080, yb - 2 * u - 22, C.text, F.UI(24, 700));
        stack(900, yb, w, [{ h: u, col: ORG, hl: t > cue('a5', 2) }, { h: u, col: ORG }, { h: u, col: BLU }]);
        text('פי 2 דלק', 900, yb - 3 * u - 22, C.text, F.UI(24, 700));
        text('דלק', 1150, yb - u / 2 + 8, ORG, F.UI(20, 700), 'left'); text('יבש', 1150, yb - 1.5 * u + 8, BLU, F.UI(20, 700), 'left');
      });
      // speed change bars, 1 c = 300 px, from the left
      const bx = 150, cu = 300, rows = [[Math.log(2), '0.69 c', ORG, 300, cue('a5', 0) + 0.4], [Math.log(3), '1.10 c', GRN, 400, cue('a5', 1)]];
      grp(fade(t, cue('a5', 0) + 0.3, 0.4), () => text('Δv', bx, 250, C.ink2, F.UI(22, 700), 'left'));
      rows.forEach((r) => grp(fade(t, r[4], 0.3), () => {
        const p = smooth(t, r[4], 0.8);
        ctx.save(); rrect(bx, r[3] - 20, cu * r[0] * p, 40, 8); ctx.fillStyle = hx(r[2], 'cc'); ctx.fill(); ctx.restore();
        grp(fade(t, r[4] + 0.6, 0.3), () => text(r[1], bx + cu * r[0] + 14, r[3] + 8, r[2], F.UI(24, 700), 'left'));
      }));
      grp(fade(t, cue('a5', 1), 0.4), () => {
        ctx.save(); ctx.strokeStyle = C.muted; ctx.lineWidth = 2; ctx.setLineDash([7, 6]); rrect(bx, 380, cu * Math.log(4), 40, 8); ctx.stroke(); ctx.restore();
        text('פי 2 היה כאן', bx + cu * Math.log(4) + 14, 408, C.muted, F.UI(18, 600), 'left');
        tagPad('לא: רק פי 1.6', bx + 170, 500, PNK, F.UI(26, 700));
      });
      grp(fade(t, cue('a5', 2), 0.4), () => {
        tagPad('הדלק הנוסף נשרף ראשון,', 900, yb + 32, GLD, F.UI(19, 700));
        tagPad('כשהרקטה הכי כבדה', 900, yb + 60, GLD, F.UI(19, 700));
      });
    });
  });
}

/* ------------------------------------------------------------------ B · the Tsiolkovsky equation */
const FORM = ['Δ', 'v', '=', 'c', ' ', '!ln', ['/', ['m', '_0'], ['m', '_f']]];
function sceneB(t) {
  const t0 = S('b1') - 0.2, tEnd = S('T3') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // who and when
    grp(window01(t, t0, S('b2') + 0.6, 0.5, 0.5), () => {
      grp(fade(t, cue('b1', 0), 0.4), () => text('1903', 640, 150, GLD, F.NUM(56)));
      grp(fade(t, cue('b1', 1), 0.4), () => { text('קונסטנטין ציולקובסקי', 640, 214, C.text, F.UI(38, 700)); text('מורה רוסי למתמטיקה', 640, 254, C.ink2, F.UI(24, 600)); });
    });
    // the formula: big in the middle, then up to the top for the ruler (b3-b4) and the engines (b5)
    const up = smooth(t, S('b3') - 0.1, 0.8), fy = mixN(360, 112, up), fs = mixN(96, 56, up);
    const on = (k) => t > cue('b2', k);
    const hl = {
      0: { col: on(0) ? GLD : C.text, box: on(0) && up < 0.5 ? GLD : null }, 1: { col: on(0) ? GLD : C.text },
      3: { col: on(1) ? BLU : C.text, box: on(1) && up < 0.5 ? BLU : null },
      5: { col: on(2) ? PUR : C.text, box: on(2) && up < 0.5 ? PUR : null },
      6: { col: on(3) ? ORG : C.text },
    };
    let f = null;
    grp(fade(t, cue('b1', 2), 0.5), () => { f = bigFormula(FORM, 640, fy, fs, C.text, 'center', hl); });
    if (!f) return;
    grp(1 - up, () => {
      const ly = fy + f.dn + 56, it = f.items;
      const lab = (k, i, s, col, dy) => grp(fade(t, cue('b2', k), 0.4), () => { const cx = it[i].x + it[i].w / 2; leader(cx, fy + f.dn + 12, cx, ly + dy - 26, col); text(s, cx, ly + dy, col, F.UI(24, 700)); });
      lab(0, 0, 'שינוי המהירות', GLD, 0);
      lab(1, 3, 'מהירות הפליטה', BLU, 46);
      lab(2, 5, 'לוגריתם טבעי', PUR, 0);
      const fr = it[6];
      grp(fade(t, cue('b2', 2), 0.4), () => { line(fr.x, fy - f.up - 16, fr.x + fr.w, fy - f.up - 16, ORG, 3); text('יחס המסות', fr.x + fr.w / 2, fy - f.up - 32, ORG, F.UI(24, 700)); });
      grp(fade(t, cue('b2', 3), 0.4), () => text('המסה בהתחלה, עם כל הדלק', fr.x + fr.w + 24, fy - fs * 0.42, ORG, F.UI(22, 700), 'left'));
      grp(fade(t, cue('b2', 4), 0.4), () => text('המסה בסוף השריפה', fr.x + fr.w + 24, fy + fs * 0.62, ORG, F.UI(22, 700), 'left'));
    });
    // b3-b4: the log ruler, x2 on top = +0.69 c below
    grp(window01(t, S('b3') - 0.1, S('b5') + 0.2, 0.5, 0.5), () => {
      const x0 = 260, x1 = 1120, yT = 300, yB = 430, R = [1, 2, 4, 8, 16], XR = (r) => x0 + Math.log(r) / Math.log(16) * (x1 - x0);
      const p = smooth(t, cue('b3', 0), 0.8);
      partLine(x0, yT, x1, yT, p, C.ink2, 3); partLine(x0, yB, x1, yB, p, C.ink2, 3);
      grp(fade(t, cue('b3', 0) + 0.3, 0.4), () => {
        text('יחס המסות', x0 - 30, yT + 8, ORG, F.UI(22, 700), 'right');
        text('Δv', x0 - 30, yB + 8, GLD, F.UI(24, 700), 'right');
        R.forEach((r) => {
          const x = XR(r);
          line(x, yT - 10, x, yT + 10, C.ink2, 3); line(x, yB - 10, x, yB + 10, C.ink2, 3);
          line(x, yT + 16, x, yB - 16, hx(C.line, '88'), 1.5, [4, 5]);
          text(String(r), x, yT - 22, C.text, F.UI(26, 700));
          text(r === 1 ? '0' : fmt(Math.log(r), 2) + ' c', x, yB + 42, C.text, F.UI(24, 700));
        });
      });
      const off = 1 - fade(t, cue('b4', 1) - 0.4, 0.4);
      grp(fade(t, cue('b3', 0) + 0.3, 0.4) * off, () => chip('הלוגריתם הופך כפל לחיבור', 640, 214, C.text));
      const ring = (r, t1, col) => grp(fade(t, t1, 0.3) * off, () => { circle(XR(r), yT - 30, 26, col, 3); circle(XR(r), yB + 34, 40, col, 3); });
      ring(2, cue('b3', 1), GLD);
      ring(4, cue('b3', 2), GRN);
      grp(fade(t, cue('b3', 2) + 0.4, 0.4) * off, () => { curveArrow(XR(2), yB + 82, XR(4), yB + 82, 40, smooth(t, cue('b3', 2) + 0.4, 0.6), GRN, 3); text('פי 2', (XR(2) + XR(4)) / 2, yB + 140, GRN, F.UI(22, 700)); });
      // b4: every doubling adds the same step
      R.slice(0, 4).forEach((r, i) => {
        const t1 = cue('b4', 1) + i * 0.3, xa = XR(r), xb = XR(r * 2);
        grp(fade(t, t1, 0.3), () => {
          curveArrow(xa + 6, yT - 50, xb - 6, yT - 50, -34, smooth(t, t1, 0.4), ORG, 3);
          text('×2', (xa + xb) / 2, yT - 88, ORG, F.UI(22, 700));
        });
      });
      grp(fade(t, cue('b4', 1) + 1.4, 0.4), () => tagPad('כל הכפלה של יחס המסות: עוד אותו Δv', 640, 560, GLD, F.UI(24, 700)));
    });
    // b5: no thrust and no time; a strong and a weak engine reach the same speed change
    grp(window01(t, S('b5') - 0.05, tEnd, 0.5, 0.5), () => {
      crossChip('דחף', 520, 196, C.text, smooth(t, cue('b5', 0) + 0.4, 0.4));
      grp(fade(t, cue('b5', 1), 0.3), () => crossChip('זמן', 760, 196, C.text, smooth(t, cue('b5', 1) + 0.3, 0.4)));
      const P = plotBox(260, 260, 760, 250, { x0: 0, x1: 1, y0: 0, y1: 1.9 }), dv = Math.log(5);
      const v = (tt, tb) => Math.log(1 / (1 - 0.8 * Math.min(tt / tb, 1)));
      grp(fade(t, cue('b5', 2), 0.4), () => {
        P.frame();
        line(P.x, P.Y(dv), P.x + P.w, P.Y(dv), hx(GLD, 'aa'), 2, [8, 6]);
        text('אותו Δv', P.x + P.w + 14, P.Y(dv) + 8, GLD, F.UI(22, 700), 'left');
        text('זמן', P.x + P.w / 2, P.y + P.h + 30, C.ink2, F.UI(20, 600));
        text('מהירות', P.x - 14, P.y + 20, C.ink2, F.UI(20, 600), 'right');
        const p = smooth(t, cue('b5', 2) + 0.2, 2.2);
        P.curve((x) => v(x, 0.25), 0, 1, 200, ORG, 4, null, p);
        P.curve((x) => v(x, 1), 0, 1, 200, BLU, 4, null, p);
        grp(fade(t, cue('b5', 2) + 0.8, 0.4), () => { text('מנוע חזק', P.X(0.3), P.Y(dv) - 16, ORG, F.UI(22, 700), 'left'); text('מנוע חלש', P.X(0.55), P.Y(v(0.55, 1)) + 34, BLU, F.UI(22, 700), 'left'); });
      });
      grp(fade(t, cue('b5', 3), 0.4), () => {
        const y = P.Y(dv) + 30; arrow(P.X(0.25), y, P.X(1) - 4, y, GRN, 3); arrow(P.X(1) - 4, y, P.X(0.25), y, GRN, 3);
        tagPad('החוזק קובע רק כמה מהר', P.X(0.62), y + 40, GRN, F.UI(22, 700));
      });
    });
  });
}

/* ------------------------------------------------------------------ C · the exponential wall */
function sceneC(t) {
  const t0 = S('c1') - 0.2, tEnd = S('T4') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    grp(window01(t, t0, S('c4') - 0.05, 0.5, 0.4), () => {
      grp(fade(t, cue('c1', 0), 0.4), () => chip('המשימה דורשת Δv. כמה דלק לשים?', 640, 100, C.text));
      grp(fade(t, cue('c1', 1), 0.4), () => bigFormula([['/', ['m', '_0'], ['m', '_f']], '=', 'e', '^Δv/c'], 640, 196, 56, C.text, 'center', { 0: { col: ORG }, 3: { col: GLD } }));
      const P = plotBox(170, 290, 580, 260, { x0: 0, x1: 4, y0: 0, y1: 100 });
      grp(fade(t, cue('c1', 2), 0.4), () => {
        P.frame();
        [0, 1, 2, 3, 4].forEach((v) => text(v === 0 ? '0' : v === 1 ? 'c' : v + 'c', P.X(v), P.y + P.h + 26, C.muted, F.UI(18, 700)));
        [25, 50, 75, 100].forEach((v) => { text(v + '%', P.x - 12, P.Y(v) + 6, C.muted, F.UI(16, 600), 'right'); line(P.x, P.Y(v), P.x + P.w, P.Y(v), hx(C.line, '66'), 1); });
        text('Δv', P.x + P.w + 14, P.y + P.h + 6, C.ink2, F.UI(22, 700), 'left');
        text('כמה מהמסה בהתחלה הוא דלק', P.x, P.y - 16, C.ink2, F.UI(19, 600), 'left');
        P.curve((x) => 100 * (1 - Math.exp(-x)), 0, 4, 160, ORG, 4, null, smooth(t, cue('c1', 2) + 0.2, 1.4));
      });
      // c2: three rules of thumb
      [[1, '63%', cue('c2', 1)], [2, '86%', cue('c2', 2)], [3, '95%', cue('c2', 3)]].forEach((r) => {
        const y = 100 * (1 - Math.exp(-r[0]));
        grp(window01(t, r[2], S('c3') + 0.1, 0.3, 0.4), () => {
          line(P.X(r[0]), P.Y(0), P.X(r[0]), P.Y(y), hx(GLD, '88'), 1.5, [4, 4]);
          dot(P.X(r[0]), P.Y(y), 7, GLD); tagPad(r[1], P.X(r[0]), P.Y(y) - 24, GLD, F.UI(22, 700));
        });
      });
      grp(window01(t, cue('c2', 4), S('c3') + 0.1, 0.4, 0.4), () => {
        massBar(980, 540, 120, 380, [{ f: 0.95, col: ORG, lab: 'דלק' }, { f: 0.05, col: GRN, lab: 'כל השאר' }], smooth(t, cue('c2', 4), 0.7), { side: 1 });
        text('Δv = 3c', 980, 134, GLD, F.UI(24, 700));
      });
      // c3: GTO to GEO, 1,500 m/s
      grp(fade(t, cue('c3', 0), 0.4), () => chip('מ-GTO ל-GEO: 1,500 מ\'/ש\'', 1010, 262, C.text));
      [[cOf(220), 'הידרזין', BLU, 1100, cue('c3', 1)], [cOf(320), 'דו-רכיבי', PUR, 920, cue('c3', 2)]].forEach((e) => {
        const fr = fuelFrac(1500, e[0]);
        grp(fade(t, e[4], 0.4), () => {
          massBar(e[3], 540, 110, 200, [{ f: fr, col: ORG }, { f: 1 - fr, col: e[2] }], smooth(t, e[4], 0.6), { labels: false });
          text(fmt(fr * 100) + '% דלק', e[3], 540 - 200 * fr / 2 + 8, C.text, F.UI(22, 700));
          text(e[1], e[3], 574, e[2], F.UI(22, 700));
          dot(P.X(1500 / e[0]), P.Y(fr * 100), 8, e[2]); circle(P.X(1500 / e[0]), P.Y(fr * 100), 13, e[2], 2);
        });
      });
      grp(fade(t, cue('c3', 3), 0.4), () => tagPad('פרק 1: כ-40% מלוויין תקשורת בשיגור הם דלק', 1010, 314, GLD, F.UI(20, 700)));
    });
    // c4: the tyranny of the rocket equation: mass ratios e^1 .. e^4
    grp(window01(t, S('c4') - 0.1, tEnd, 0.5, 0.5), () => {
      grp(fade(t, cue('c4', 0), 0.4), () => text('העריצות של משוואת הרקטה', 640, 96, GLD, F.UI(36, 700)));
      const yb = 540, k = 400 / Math.exp(4), xs = [180, 340, 500, 660];
      grp(fade(t, cue('c4', 0) + 0.3, 0.4), () => text('יחס המסות', 420, 150, C.ink2, F.UI(20, 600)));
      xs.forEach((x, i) => {
        const r = Math.exp(i + 1), t1 = cue('c4', 0) + 0.4 + i * 0.35, p = smooth(t, t1, 0.6);
        grp(fade(t, t1, 0.3), () => {
          const h = Math.max(4, r * k * p), hot = i >= 2 && t > cue('c4', 1);
          ctx.save(); rrect(x - 50, yb - h, 100, h, 8); ctx.fillStyle = hx(hot ? PNK : ORG, 'cc'); ctx.fill(); ctx.restore();
          text(fmt(r, r < 10 ? 1 : 0), x, yb - h - 14, C.text, F.UI(26, 700));
          text(i === 0 ? 'Δv = c' : 'Δv = ' + (i + 1) + 'c', x, yb + 30, C.ink2, F.UI(20, 700));
        });
      });
      grp(fade(t, cue('c4', 1), 0.4), () => { line(420, 170, 420, yb, hx(PNK, 'aa'), 2, [6, 6]); text('הקיר', 430, 200, PNK, F.UI(28, 700), 'left'); });
      // more propellant -> more tanks -> more propellant
      const nx = 1000, yA = 230, yB = 430;
      grp(fade(t, cue('c4', 2), 0.4), () => { card(nx - 110, yA - 40, 220, 80, ORG); text('עוד דלק', nx, yA + 10, ORG, F.UI(28, 700)); });
      grp(fade(t, cue('c4', 3), 0.4), () => {
        card(nx - 110, yB - 40, 220, 80, BLU); text('עוד מכלים', nx, yB + 10, BLU, F.UI(28, 700));
        curveArrow(nx + 120, yA, nx + 120, yB, 60, smooth(t, cue('c4', 3), 0.5), C.ink2, 3);
      });
      grp(fade(t, cue('c4', 4), 0.4), () => {
        curveArrow(nx - 120, yB, nx - 120, yA, 60, smooth(t, cue('c4', 4), 0.5), C.ink2, 3);
        text('ועוד דלק להאיץ אותם', nx, yB + 86, C.ink2, F.UI(20, 600));
      });
    });
  });
}

/* ------------------------------------------------------------------ D · from a Δv budget to kilograms */
function sceneD(t) {
  const t0 = S('d1') - 0.2, tEnd = S('T5') + 0.4, sc = 420 / GEO.total, x = 380, yb = 560, w = 140;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // the budget card (d1-d2)
    const rowY = [238, 292, 346], rowT = [cue('d2', 3), cue('d2', 2), cue('d2', 1)];
    grp(window01(t, cue('d1', 0), S('d3') + 0.2, 0.5, 0.5), () => {
      card(760, 130, 440, 250);
      text('תקציב Δv · לוויין תקשורת', 1180, 168, GLD, F.UI(24, 700), 'right');
      text('2 טונות יבש · 15 שנה · מנוע דו-רכיבי', 1180, 198, C.ink2, F.UI(18, 600), 'right');
      GEO.items.forEach((it, i) => {
        const lit = t > rowT[i] && t < S('d3');
        if (lit) { ctx.save(); ctx.fillStyle = rgba(ORG, 0.16); rrect(772, rowY[i] - 22, 416, 40, 8); ctx.fill(); ctx.restore(); }
        text(it[0], 1176, rowY[i] + 6, lit ? ORG : C.text, F.UI(21, 700), 'right');
        text(fmt(it[1]) + ' מ\'/ש\'', 786, rowY[i] + 6, lit ? ORG : C.ink2, F.UI(21, 700), 'left');
      });
    });
    grp(window01(t, cue('d1', 2), S('d3') + 0.2, 0.4, 0.5), () => {
      arrowP(744, 356, 744, 224, smooth(t, cue('d1', 2), 0.6), GLD, 3);
      text('מהסוף להתחלה', 732, 420, GLD, F.UI(20, 700), 'right');
    });
    // the stack, built from the bottom (the end of life) up
    grp(fade(t, cue('d1', 1), 0.4), () => {
      const fa = (t1) => fade(t, t1, 0.5);
      const blocks = [
        { h: GEO.dry * sc, col: BLU, a: fa(cue('d2', 0)) },
        { h: Math.max(3, GEO.fuel[2] * sc), col: PNK, a: fa(cue('d2', 1)) },
        { h: GEO.fuel[1] * sc, col: ORG, a: fa(cue('d2', 2)) },
        { h: GEO.fuel[0] * sc, col: GLD, a: fa(cue('d2', 3)) },
      ];
      ctx.save(); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.setLineDash([6, 6]); ctx.strokeRect(x - w / 2, yb - 424, w, 424); ctx.restore();
      grp(window01(t, cue('d1', 1), S('d3') + 0.2, 0.4, 0.4), () => {
        arrowP(744, 290, x + w / 2 + 210, 290, smooth(t, cue('d1', 1), 0.5), C.ink2, 3);
        text('ק"ג', x, yb - 440, C.ink2, F.UI(22, 700));
      });
      stack(x, yb, w, blocks);
      // labels of the blocks (d2), then one bracket (d3-d4)
      grp(window01(t, cue('d2', 0), S('d3') + 0.1, 0.4, 0.4), () => {
        const L = (b, s, col, dy) => grp(b.a, () => text(s, x + w / 2 + 20, (b.y0 + b.y1) / 2 + 8 + (dy || 0), col, F.UI(21, 700), 'left'));
        L(blocks[0], 'יבש: 2,000 ק"ג', BLU);
        L(blocks[1], 'מסלול קברות: 7 ק"ג', PNK, 12);
        L(blocks[2], 'תחזוקת עמדה: כ-540 ק"ג', ORG, -6);
        L(blocks[3], 'מ-GTO ל-GEO: כ-1,560 ק"ג', GLD);
      });
      grp(fade(t, cue('d3', 1), 0.4), () => text('לוויין תקשורת', x, yb - 460, C.text, F.UI(26, 700)));
      grp(window01(t, cue('d3', 2), S('d4') + 0.3, 0.4, 0.4), () => {
        bracketV(x + w / 2 + 14, blocks[3].y0, blocks[1].y1, 1, GLD, smooth(t, cue('d3', 2), 0.4));
        text('יותר משני טונות דלק:', x + w / 2 + 36, (blocks[3].y0 + blocks[1].y1) / 2 - 6, GLD, F.UI(22, 700), 'left');
        text(fmt(100 * (GEO.total - GEO.dry) / GEO.total) + '% ממסת השיגור', x + w / 2 + 36, (blocks[3].y0 + blocks[1].y1) / 2 + 24, GLD, F.UI(22, 700), 'left');
      });
      grp(fade(t, S('d4') + 0.2, 0.4), () => { text('דו-רכיבי', x, yb + 30, C.ink2, F.UI(20, 700)); text('כ-2,110 ק"ג דלק', x + w / 2 + 20, (blocks[3].y0 + blocks[1].y1) / 2 + 8, GLD, F.UI(21, 700), 'left'); });
    });
    // d3: a small imaging satellite on the same scale
    grp(window01(t, cue('d3', 0), S('d4') + 0.2, 0.4, 0.5), () => {
      const xi = 980;
      stack(xi, yb, w, [{ h: 400 * sc, col: BLU }, { h: Math.max(3, 33 * sc), col: GLD }]);
      text('לוויין צילום, מסלול נמוך', xi, yb - 400 * sc - 40, C.text, F.UI(24, 700));
      text('400 ק"ג יבש + 33 ק"ג הידרזין', xi, yb - 400 * sc - 12, C.ink2, F.UI(19, 600));
      text('7 שנים', xi, yb + 30, C.ink2, F.UI(20, 700));
    });
    // d4: the engineering view, the life clock and the electric version
    grp(window01(t, cue('d4', 0), tEnd, 0.4, 0.5), () => {
      kicker('מבט הנדסי', 640, 56, BLU);
      const lvl = 1 - smooth(t, cue('d4', 0) + 0.3, Math.max(1, cue('d4', 1) - cue('d4', 0)));
      gauge(1030, 230, 70, lvl * 0.85 + 0.02, lvl > 0.2 ? GRN : PNK);
      text('הדלק = שעון החיים', 1030, 140, C.text, F.UI(24, 700));
      grp(fade(t, cue('d4', 1), 0.4), () => {
        const dx = 150 * smooth(t, cue('d4', 1) + 0.2, 2.2);
        line(1030, 330, 1030, 470, hx(GRN, 'aa'), 2, [5, 5]); text('העמדה', 1030, 494, GRN, F.UI(18, 700));
        satBox(1030 - dx, 400, 0.5);
        text('בלי דלק: נסחף מהעמדה', 1030, 540, C.text, F.UI(22, 700));
      });
      grp(fade(t, cue('d4', 2), 0.4), () => {
        stack(640, yb, w, [{ h: GEO.dry * sc, col: BLU }, { h: GEO.elec * sc, col: PUR }]);
        text('חשמלי', 640, yb + 30, C.ink2, F.UI(20, 700));
      });
      grp(fade(t, cue('d4', 3), 0.4), () => tagPad('כ-310 ק"ג', 640, yb - (GEO.dry + GEO.elec) * sc - 26, PUR, F.UI(24, 700)));
    });
  });
}

/* ------------------------------------------------------------------ E · one stage to orbit */
function sceneE(t) {
  const t0 = S('e1') - 0.2, tEnd = S('T6') + 0.4, x = 420, yb = 570, h = 380, w = 150, top = yb - h, f = 0.94;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    grp(window01(t, cue('e1', 0), S('e3') + 0.2, 0.4, 0.4), () => {
      text('מהקרקע למסלול נמוך: כ-9.4 ק"מ/ש\'', 640, 104, GLD, F.UI(34, 700));
      text('כולל ההפסדים לכוח המשיכה ולאוויר', 640, 144, C.ink2, F.UI(22, 600));
    });
    grp(fade(t, cue('e1', 1), 0.4), () => {
      massBar(x, yb, w, h, [{ f: f, col: ORG, lab: 'דלק: 94%' }, { f: 1 - f, col: C.muted, lab: '6%' }], smooth(t, cue('e1', 1), 0.8), { side: -1 });
      grp(fade(t, cue('e1', 1) + 0.6, 0.4), () => tagPad('נפט וחמצן: כמעט 3 מהירויות פליטה', x, yb + 34, C.ink2, F.UI(20, 700)));
    });
    // e2: the 6% that is left, enlarged: 6% = 240 px
    const bx = 760, bw = 220, by1 = 470, bh = 240, by0 = by1 - bh;
    grp(fade(t, cue('e2', 0), 0.4), () => {
      line(x + w / 2, top, bx, by0, hx(C.ink2, '88'), 1.5, [5, 5]); line(x + w / 2, top + h * (1 - f), bx, by1, hx(C.ink2, '88'), 1.5, [5, 5]);
      ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; rrect(bx, by0, bw, bh, 12); ctx.stroke(); ctx.fillStyle = hx(C.panel, 'cc'); ctx.fill(); ctx.restore();
      ['מכלים', 'מנועים', 'צנרת', 'מחשבים', 'מטען'].forEach((s, i) => grp(fade(t, cue('e2', 0) + 0.3 + i * 0.35, 0.3), () => text(s, bx + bw / 2, by0 + 36 + i * 44, i === 4 ? GRN : C.text, F.UI(24, 700))));
      text('6% מהמשגר', bx + bw / 2, by1 + 30, C.ink2, F.UI(20, 700));
    });
    grp(fade(t, cue('e2', 1), 0.4), () => {
      const sh = bh * 7.5 / 6 * smooth(t, cue('e2', 1), 0.8), sx = bx + bw + 40;
      ctx.save(); rrect(sx, by1 - sh, 90, sh, 10); ctx.fillStyle = hx(PNK, '55'); ctx.fill(); ctx.strokeStyle = PNK; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
      line(bx, by0, sx + 110, by0, hx(C.ink2, 'aa'), 1.5, [4, 4]);
      text('מכלים ומנועים', sx + 45, by1 - bh * 7.5 / 6 - 40, PNK, F.UI(20, 700));
      text('8% מהדלק = 7.5%', sx + 45, by1 - bh * 7.5 / 6 - 14, PNK, F.UI(18, 600));
    });
    grp(fade(t, cue('e3', 0), 0.4), () => {
      const p = pop(t, cue('e3', 0), 0.45);
      popAt(p, bx + bw / 2 + 60, by1 + 82, () => tagPad('לא מגיע למסלול, גם בלי מטען', bx + bw / 2 + 60, by1 + 82, PNK, F.UI(26, 700)));
    });
    grp(fade(t, cue('e3', 1), 0.4), () => tagPad('עד היום: אף משגר של שלב אחד לא הגיע למסלול סביב כדור הארץ', 640, 110, C.text, F.UI(24, 700)));
  });
}

/* ------------------------------------------------------------------ G · takeaways */
function sceneG(t) {
  const items = [
    (x, y) => { itemText('Δv = מהירות הפליטה × הלוגריתם של יחס המסות', x, y - 16, C.text, 30); itemText('משוואת ציולקובסקי: אין בה דחף ואין זמן', x, y + 26, C.ink2, 24); },
    (x, y) => { itemText('יחס המסות גדל מעריכית עם Δv חלקי מהירות הפליטה', x, y - 16, C.text, 30); itemText('מהירות פליטה אחת: 63% דלק. שלוש: 95%', x, y + 26, C.ink2, 24); },
    (x, y) => { itemText('תקציב Δv הופך לדלק מהסוף להתחלה', x, y - 16, C.text, 30); itemText('מהמסה היבשה אחורה, תמרון אחרי תמרון', x, y + 26, C.ink2, 24); },
  ];
  takeaways(t, S('g1'), S('g5') + 0.2, items, [cue('g2', 0), cue('g3', 0), cue('g4', 0)]);
  closingCard(t, S('g5') - 0.1, 1e9, cue('g5', 0), cue('g5', 1));
}

window.VIDEO = makeVideo({
  init() {
    TAGS.push([S('a1'), S('a3'), ['איור להמחשה'], null]);
    TAGS.push([S('d1'), S('d4'), ['מספרים טיפוסיים'], null]);
    TAGS.push([S('d4'), S('T5'), ['איור להמחשה'], null]);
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
