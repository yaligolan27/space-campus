/* Space engineering, chapter 2 "הנעה רקטית", topic 2 summary video: "מהירות הפליטה והדחף הסגולי" (Hebrew only).
   Narration rows and cue words: tools/video/hn02_t2_script.py. Timeline: courses/spaceeng/chapters/02-propulsion/videos/t2/.
   Loaded after core.js, ch01_kit.js and hn02_kit.js. The video opens the topic page and sums up the whole topic.
   Scenes: S title · A two engines with the same thrust and the same tank, the slower exhaust runs dry first; impulse per
   kilogram = exhaust speed · B specific impulse = c / g0, a kilogram that pushes with its own weight for Isp seconds,
   hydrazine, not a burn time · C the full thrust equation, the pressure term, thrust against altitude, sea level or vacuum ·
   D the ladder of engines, the fuel a one-tonne satellite needs for 1,000 m/s, why chemistry stops near 450 s ·
   E the engineering view: 2-4% payload, a little Isp is a lot of payload · F jet power, the seesaw of thrust and exhaust
   speed at a fixed power, a small Hall thruster · G three takeaways and the closing card.
   Every time is a row start S(), a cue() or a row end. */
'use strict';

const ORG = C.b, GRN = C.c, ELC = C.d;      // the slow-exhaust engine, the fast-exhaust engine, electric engines

/* ------------------------------------------------------------------ small props */
function thruster(x, y, s) {               // a small engine: nozzle exit at (x, y), pointing to -x (the exhaust runs left)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#5d6678'; ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(20, -12, 34, -8); ctx.lineTo(34, 8); ctx.quadraticCurveTo(20, 12, 0, 24); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7b8496'; rrect(34, -16, 34, 32, 6); ctx.fill();
  ctx.restore();
  line(x + 68 * s, y, x + 84 * s, y, C.ink2, 4 * s);
}
function tank(x, y, w, h, level, col) {    // a tank, top-left (x, y), filled to level 0..1 from the bottom
  ctx.save(); rrect(x, y, w, h, h / 2.2); ctx.clip();
  ctx.fillStyle = hx(C.panel3, 'ee'); ctx.fillRect(x, y, w, h);
  ctx.fillStyle = col; ctx.fillRect(x, y + h * (1 - clamp(level)), w, h * clamp(level));
  ctx.restore();
  ctx.save(); rrect(x, y, w, h, h / 2.2); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
function clockFace(x, y, r, sec, col) {    // a stopwatch; sec drives the hand
  dot(x, y, r, hx(C.panel3, 'ee')); circle(x, y, r, col, 3);
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; line(x + Math.sin(a) * r * 0.82, y - Math.cos(a) * r * 0.82, x + Math.sin(a) * r * 0.94, y - Math.cos(a) * r * 0.94, C.ink2, 2); }
  const a = sec / 60 * 2 * Math.PI; line(x, y, x + Math.sin(a) * r * 0.78, y - Math.cos(a) * r * 0.78, col, 3.5);
  dot(x, y, 5, col); line(x, y - r, x, y - r - 9, col, 5); line(x - 8, y - r - 11, x + 8, y - r - 11, col, 4);
}
function solarPanel(x, y, s) {             // a solar panel on a mast with a small sun, centre (x, y)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = hx(C.a, 'dd'); ctx.fillRect(-46, -22, 92, 44);
  for (let k = 1; k < 4; k++) line(-46 + k * 23, -22, -46 + k * 23, 22, hx(C.sky, '99'), 1.4);
  line(-46, 0, 46, 0, hx(C.sky, '99'), 1.4);
  line(0, 22, 0, 46, C.ink2, 3);
  dot(70, -40, 13, C.star); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; line(70 + Math.cos(a) * 18, -40 + Math.sin(a) * 18, 70 + Math.cos(a) * 25, -40 + Math.sin(a) * 25, C.star, 2.4); }
  ctx.restore();
}
function molecule(x, y, s, glow) {         // two atoms with a bond, the bond glows with stored energy
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(-24, 0, 24, 0, glow > 0 ? mix(C.ink2, C.star, glow) : C.ink2, 7);
  dot(-28, 0, 20, '#e8ecf2'); dot(28, 0, 16, '#d0453a'); circle(-28, 0, 20, C.ink2, 1.5); circle(28, 0, 16, C.ink2, 1.5);
  ctx.restore();
}
function leader(x0, y0, x1, y1, col) { line(x0, y0, x1, y1, hx(col, '99'), 1.5); }

/* ------------------------------------------------------------------ S · title */
function sceneS(t) {
  topicTitle(t, 0.3, S('a1') - 0.1, 'פרק 2 · נושא 2 · סיכום', 'מהירות הפליטה והדחף הסגולי', 'איזה מנוע חסכוני יותר, ואיך משווים בין מנועים שונים לגמרי?');
  grp(window01(t, cue('s2', 2) - 0.3, S('a1') - 0.1, 0.6, 0.5), () => {
    [[600, ORG, 150, 60, 31], [820, GRN, 430, 20, 32]].forEach(([x, col, sp, rate, seed]) => {
      exhaust(t, { t0: cue('s2', 2) - 2, rate: rate, speed: sp, life: 0.9, ang: Math.PI, spread: 0.2, origin: () => [x - 2, 566], r: 3, col: col, col2: C.muted, seed: seed });
      thruster(x, 566, 0.8);
    });
  });
}

/* ------------------------------------------------------------------ A · two engines, the same thrust */
const LANE = [{ y: 196, col: ORG, rate: 70, speed: 170, life: 2.0, lab: 'פליטה איטית', ar: 110, seed: 41 }, { y: 336, col: GRN, rate: 24, speed: 480, life: 0.78, lab: 'פליטה מהירה', ar: 260, seed: 42 }];
function sceneA(t) {
  const t0 = S('a1') - 0.2, tEnd = S('T2') + 0.4, tb = S('a3') + 0.2, d = cue('a3', 1) + 0.6 - tb;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // a1: the satellite carries every kilogram it will ever have
    grp(window01(t, t0, S('a2') - 0.1, 0.5, 0.5), () => {
      popAt(pop(t, S('a1'), 0.5), 640, 270, () => satBox(640, 270, 1.4, { fuel: 0.85 }));
      grp(fade(t, S('a1') + 0.6, 0.4), () => chip('כל הדלק שיהיה לו אי פעם', 640, 380, C.ink2, 'center'));
      grp(fade(t, cue('a1', 2), 0.4), () => text('כמה דחיפה מקבלים מכל קילוגרם דלק?', 640, 480, C.star, F.UI(40, 700)));
    });
    // a2-a5: the two engines
    grp(fade(t, S('a2') - 0.1, 0.5), () => {
      const nx = 560, tx = 630, tw = 150, th = 70, ax = 800, bx = 930, bw = 260;
      LANE.forEach((L, i) => {
        const tE = tb + d * (i === 0 ? 1 : 2), burning = t >= tb && t < tE, lev = 1 - lin(t, tb, tE - tb);
        popAt(pop(t, cue('a2', 0) + 0.15 * i, 0.4), nx + 60, L.y, () => {
          exhaust(t, { t0: tb, t1: tE, rate: L.rate, speed: L.speed, life: L.life, ang: Math.PI, spread: 0.16, origin: () => [nx - 2, L.y], r: 3.2, col: L.col, col2: C.muted, seed: L.seed });
          thruster(nx, L.y, 1);
          tank(tx, L.y - th / 2, tw, th, lev, hx(L.col, 'cc'));
          // the thrust arrow, only while it burns
          grp(burning ? 1 : t < tb ? 0.35 : 0.15, () => { arrow(ax, L.y, ax + 92, L.y, C.text, 4); text('400 ניוטון', ax + 46, L.y - 24, C.text, F.UI(18, 700)); });
        });
        grp(fade(t, cue('a2', 1), 0.4), () => text('מכל 100 ק״ג', tx + tw / 2, L.y + th / 2 + 22, C.ink2, F.UI(18, 600)));
        grp(fade(t, cue('a2', 2) + 0.2 * i, 0.4), () => {
          arrowP(nx - 30, L.y + 46, nx - 30 - L.ar, L.y + 46, smooth(t, cue('a2', 2) + 0.2 * i, 0.6), L.col, 3);
          text(L.lab, nx - 40 - L.ar, L.y + 46, L.col, F.UI(18, 700), 'right');
        });
        // impulse delivered so far: the same rate for both while both burn
        grp(fade(t, tb - 0.2, 0.4), () => {
          if (i === 0) text('המתקף שהחללית קיבלה', bx + bw, LANE[0].y - 58, C.text, F.UI(18, 700), 'right');
          ctx.save(); rrect(bx, L.y - 13, bw, 26, 13); ctx.fillStyle = hx(C.panel3, 'aa'); ctx.fill(); ctx.restore();
          const w = bw * 0.5 * lin(t, tb, tE - tb) * (i === 0 ? 1 : 2);
          if (w > 1) { ctx.save(); rrect(bx, L.y - 13, w, 26, 13); ctx.fillStyle = L.col; ctx.fill(); ctx.restore(); }
          if (i === 0 && t > tE) grp(fade(t, tE, 0.3), () => text('ריק', bx + w + 12, L.y + 1, C.muted, F.UI(18, 700), 'left'));
          if (i === 1) grp(fade(t, tE + 0.1, 0.4), () => tagPad('פי 2', bx + bw / 2, L.y + 40, C.star, F.UI(20, 700)));
        });
      });
      // a4: what one kilogram gives
      grp(window01(t, S('a4') - 0.1, S('a5') - 0.1, 0.5, 0.4), () => {
        const hl = {};
        if (t > cue('a4', 1)) { hl[2] = { box: C.a }; hl[4] = { box: GRN }; }
        const f = bigFormula(['I', '=', 'm', '·', 'v', '_e'], 640, 452, 64, C.text, 'center', hl);
        grp(fade(t, cue('a4', 1), 0.4), () => {
          text('מתקף', f.items[0].x + f.items[0].w / 2, 508, C.star, F.UI(18, 700));
          text('מסת הדלק', f.items[2].x + f.items[2].w / 2, 508, C.a, F.UI(18, 700));
          text('מהירות הפליטה', f.items[4].x - 2, 508, GRN, F.UI(18, 700), 'left');
        });
        grp(fade(t, cue('a4', 2), 0.4), () => {
          chip('מהירות פליטה כפולה', 870, 566, GRN, 'center');
          arrowP(760, 566, 650, 566, smooth(t, cue('a4', 2) + 0.2, 0.5), C.star, 3);
          chip('מתקף כפול מאותו מכל', 490, 566, C.star, 'center');
        });
      });
      // a5: the measure of thrift
      grp(fade(t, S('a5') - 0.1, 0.5), () => {
        term('מדד החיסכון של מנוע', 640, 470, GRN, 50, 1, smooth(t, S('a5') + 0.3, 0.8));
        grp(fade(t, cue('a5', 1), 0.4), () => itemText('הדחף: כמה מהר המנוע מאיץ', X(330), 540, C.text, 24));
        grp(fade(t, cue('a5', 2), 0.4), () => itemText('מהירות הפליטה: כמה רחוק הוא יגיע עם הדלק', X(330), 586, GRN, 24));
      });
    });
  });
}

/* ------------------------------------------------------------------ B · specific impulse */
function sceneB(t) {
  const t0 = S('b1') - 0.2, tEnd = S('T3') + 0.4, tc = cue('b2', 2) + 0.3, tc1 = cue('b3', 1) + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    grp(fade(t, cue('b1', 1) - 0.1, 0.4), () => { term('הדחף הסגולי', 640, 96, C.star, 60, 1, smooth(t, cue('b1', 1), 0.8)); text('Isp', 640 - 190, 100, C.muted, F.UI(26, 700)); });
    grp(fade(t, cue('b1', 2), 0.5), () => {
      const f = bigFormula(['I', '_sp', '=', ['/', ['c'], ['g', '_0']]], 600, 206, 60, C.text, 'center', { 0: { col: C.star }, 1: { col: C.star } });
      const fx = f.x + f.w + 30;
      text('מהירות הפליטה', fx, 176, GRN, F.UI(20, 700), 'left');
      grp(fade(t, cue('b1', 3), 0.4), () => text('9.81 מטר לשנייה בריבוע', fx, 238, C.ink2, F.UI(20, 700), 'left'));
    });
    // the unit, then: not a burn time
    grp(window01(t, cue('b2', 0), S('b4') + 0.1, 0.4, 0.3), () => chip('היחידה: שנייה', 640, 318, C.star, 'center'));
    grp(fade(t, S('b4') + 0.1, 0.4), () => { const c = chip('זה לא זמן הפעולה', 640, 318, C.d, 'center'); crossMark(c.x + c.w + 20, 318, 1, C.d); });
    // b2-b3: one kilogram pushes with its own weight, for Isp seconds
    grp(window01(t, cue('b2', 1) - 0.1, S('b4') + 0.1, 0.5, 0.4), () => {
      const bx = 330, by = 456, k = 1 - 0.85 * lin(t, tc, tc1 - tc), sz = 76 * Math.sqrt(k);
      ctx.save(); rrect(bx - sz / 2, by - sz / 2, sz, sz, 8); ctx.fillStyle = hx(ORG, 'cc'); ctx.fill(); ctx.strokeStyle = ORG; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      text('1 ק״ג דלק', bx, by - 62, ORG, F.UI(20, 700));
      const turn = smooth(t, cue('b2', 2), 0.7), L = 84;
      // the weight arrow (down) turns into the push (to the right)
      const ang = Math.PI / 2 * (1 - turn), ex = bx + Math.cos(ang) * (L + 40), ey = by + Math.sin(ang) * (L + 40), sx = bx + Math.cos(ang) * 44, sy = by + Math.sin(ang) * 44;
      arrow(sx, sy, ex, ey, C.text, 4);
      text('9.81 ניוטון', turn < 0.5 ? bx + 74 : bx + 104, turn < 0.5 ? by + 96 : by - 26, C.text, F.UI(18, 700), turn < 0.5 ? 'left' : 'center');
      grp(fade(t, cue('b2', 2) + 0.3, 0.4), () => {
        const sec = 220 * lin(t, tc, tc1 - tc);
        clockFace(660, by, 56, sec, C.star);
        text(fmt(Math.round(sec)) + ' שניות', 660, by + 86, C.star, F.UI(26, 700));
        text('דוחף בכוח הזה', bx + 104, by + 30, C.ink2, F.UI(16, 600));
      });
      grp(fade(t, S('b3'), 0.4), () => text('מנוע הידרזין קטן של לוויין', 660, by - 88, ORG, F.UI(20, 700)));
    });
    grp(window01(t, cue('b3', 1), S('b4') + 0.1, 0.4, 0.4), () => {
      text('מכל קילוגרם דלק:', 1180, 412, C.ink2, F.UI(20, 600), 'right');
      text('כ-2,160 ניוטון·שנייה', 1180, 452, C.text, F.UI(32, 700), 'right');
      grp(fade(t, cue('b3', 2), 0.4), () => text('מהירות הפליטה: כ-2.2 ק״מ בשנייה', 1180, 502, GRN, F.UI(22, 700), 'right'));
    });
    // b4: the same Isp, any burn time
    grp(fade(t, S('b4') + 0.2, 0.5), () => {
      [[480, 0.5, cue('b4', 2), 'פועל דקות'], [800, 1.15, cue('b4', 3), 'או חודשים']].forEach(([x, s, tc2, lab], i) => {
        popAt(pop(t, S('b4') + 0.3 + 0.2 * i, 0.4), x, 440, () => {
          tank(x - 46 * s - 10, 440 - 60 * s, 92 * s + 20, 120 * s, 0.8, hx(ORG, 'bb'));
          chip('300 שניות', x, 440 + 60 * s + 30, C.text, 'center');
        });
        grp(fade(t, tc2, 0.4), () => text(lab, x, 440 + 60 * s + 70, C.star, F.UI(24, 700)));
      });
    });
  });
}

/* ------------------------------------------------------------------ C · the full thrust equation */
const P0AE = 95, FVAC = 890, PEAE = 38;        // kN; the thrust of the first-stage example, with the sim's air model (p falls 2.7x per 7.2 km)
const thrustAt = (h) => FVAC - P0AE * Math.exp(-h / 7.2);
function sceneC(t) {
  const t0 = S('c1') - 0.2, tEnd = S('T4') + 0.4, th0 = cue('c2', 1), th1 = th0 + 3.2;
  const hNow = t < th0 ? 0 : 80 * smooth(t, th0, th1 - th0);
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // the formula
    grp(fade(t, S('c1'), 0.5), () => {
      const items = ['F', '=', 'ṁ', '·', 'v', '_e', '+', '(', 'p', '_e', '−', 'p', '_a', ')', '·', 'A', '_e'], hl = { 0: { col: C.star } };
      const on = fade(t, cue('c1', 1), 0.4);
      for (let i = 8; i <= 13; i++) hl[i] = { col: mix(C.text, i < 10 ? ORG : i > 10 ? C.a : C.text, on) };
      const f = bigFormula(items, 640, 104, 50, C.text, 'center', hl);
      grp(on, () => { const a = f.items[7], b = f.items[16]; ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; rrect(a.x - 6, 104 - 34, b.x + b.w - a.x + 12, 64, 10); ctx.stroke(); ctx.restore(); });
      grp(fade(t, cue('c1', 3), 0.4), () => { const a = f.items[7], b = f.items[16]; text('מוסיף לדחף, או גורע ממנו', (a.x + b.x + b.w) / 2, 160, C.a, F.UI(18, 700)); });
    });
    // the engine, cut open, with the pressures at its exit
    const ex = 80, ey = 340, sh = engineShape.bind(null);
    grp(fade(t, S('c1') + 0.1, 0.5), () => {
      exhaust(t, { t0: t0 - 2, rate: 90, speed: 420, life: 0.55, ang: 0, spread: 0.32, origin: () => [ex + 214, ey], r: 3, seed: 51 });
      const g = sh(ex, ey, 0.6), xe = g.xe, pa = Math.exp(-hNow / 7.2) / 0.4;   // pa / pe
      grp(fade(t, cue('c1', 0), 0.4), () => {
        [-22, 0, 22].forEach((dy) => arrow(xe - 40, ey + dy, xe - 4, ey + dy, ORG, 3));
        text('לחץ היציאה', xe - 30, ey - 80, ORG, F.UI(18, 700));
        leader(xe - 30, ey - 68, xe - 22, ey - 30, ORG);
      });
      grp(fade(t, cue('c1', 1), 0.4), () => {
        const L = 36 * pa;
        if (L > 3) [-22, 0, 22].forEach((dy) => arrow(xe + 8 + L, ey + dy + 6, xe + 8, ey + dy + 6, C.a, 3));
        text('לחץ האוויר', xe + 80, ey - 80, C.a, F.UI(18, 700));
        leader(xe + 70, ey - 68, xe + 34, ey - 22, C.a);
      });
      grp(fade(t, cue('c1', 2), 0.4), () => {
        line(xe, ey - g.Re - 10, xe, ey + g.Re + 10, C.text, 2, [5, 4]);
        text('שטח היציאה', xe, ey + g.Re + 34, C.text, F.UI(18, 700));
      });
      grp(fade(t, cue('c2', 0), 0.4), () => tagPad(hNow < 1 ? 'ליד הקרקע' : 'בגובה ' + Math.round(hNow) + ' ק״מ', ex + 120, ey + 130, C.ink2, F.UI(20, 700)));
    });
    // c2-c4: thrust against altitude
    grp(fade(t, S('c2') - 0.1, 0.6), () => {
      const bx = 600, by = 210, bw = 560, bh = 320, P = plotBox(bx, by, bw, bh, { x0: 0, x1: 80, y0: 740, y1: 920 });
      P.frame();
      [0, 20, 40, 60, 80].forEach((v) => { line(P.X(v), by + bh, P.X(v), by + bh + 6, C.ink2, 1.5); text(String(v), P.X(v), by + bh + 22, C.ink2, F.SN(15)); });
      text('גובה (ק״מ)', bx + bw / 2, by + bh + 48, C.ink2, F.UI(18, 700));
      [750, 800, 850, 900].forEach((v) => { line(bx - 6, P.Y(v), bx, P.Y(v), C.ink2, 1.5); text(String(v), bx - 10, P.Y(v), C.ink2, F.SN(15), 'right'); });
      text('דחף (אלף ניוטון)', bx, by - 18, C.ink2, F.UI(18, 700), 'left');
      P.curve(() => FVAC - PEAE, 0, 80, 4, hx(C.ink2, 'cc'), 2, [7, 6]);
      text('זרימת המסה × מהירות הפליטה', P.X(78), P.Y(FVAC - PEAE) + 20, C.muted, F.UI(15, 600), 'right');
      const p = t < th0 ? 0 : hNow / 80;
      P.curve(thrustAt, 0, 80, 160, C.star, 3.5, null, p);
      if (t > cue('c2', 0)) { dot(P.X(hNow), P.Y(thrustAt(hNow)), 8, C.star); circle(P.X(hNow), P.Y(thrustAt(hNow)), 14, hx(C.star, '88'), 2); }
      grp(fade(t, cue('c2', 2), 0.4), () => text('הדחף כולו', P.X(36), P.Y(FVAC) - 18, C.star, F.UI(18, 700)));
      // c3: the two numbers; c4: their labels
      grp(fade(t, cue('c3', 0), 0.4), () => {
        dot(P.X(0), P.Y(795), 7, ORG);
        tagPad('795 אלף ניוטון', P.X(0) + 14, P.Y(795) + 28, ORG, F.UI(18, 700), 'left');
      });
      grp(fade(t, cue('c3', 1), 0.4), () => {
        line(P.X(60), by + bh, P.X(60), P.Y(890), hx(C.a, '88'), 1.5, [4, 4]); dot(P.X(60), P.Y(890), 7, C.a);
        tagPad('890 אלף ניוטון', P.X(60), P.Y(890) - 28, C.a, F.UI(18, 700), 'center');
      });
      grp(fade(t, cue('c3', 2), 0.4), () => {
        tagPad('290 שניות', P.X(0) + 14, P.Y(795) + 66, ORG, F.UI(20, 700), 'left');
        tagPad('325 שניות', P.X(60) - 10, P.Y(890) + 32, C.a, F.UI(20, 700), 'right');
      });
      grp(fade(t, cue('c4', 1), 0.4), () => chip('בגובה פני הים', P.X(0) + 140, P.Y(795) + 66, ORG, 'left'));
      grp(fade(t, cue('c4', 2), 0.4), () => chip('בריק', P.X(60) + 6, P.Y(890) + 32, C.a, 'left'));
    });
  });
}

/* ------------------------------------------------------------------ D · the ladder of engines */
const LY = (v) => 560 - (Math.log10(v) - Math.log10(30)) / (Math.log10(5000) - Math.log10(30)) * 440;
const LAD = [   // [name, Isp low, high, colour, row, cue, label y, value]
  ['גז קר', 60, 75, C.muted, 'd2', 0, LY(67), 'עשרות שניות'],
  ['הידרזין', 220, 235, ORG, 'd3', 1, LY(227) + 16, 'כ-220'],
  ['מנועי משגרים', 260, 380, C.a, 'd3', 2, LY(314), '260 עד 380'],
  ['מימן וחמצן', 420, 465, GRN, 'd3', 3, LY(442) - 24, 'כ-450'],
  ['חשמליים', 1500, 4500, ELC, 'd4', 1, LY(2600), '1,500 ויותר']];
const FUEL = [['הידרזין', 360, ORG, 1], ['מימן וחמצן', 200, GRN, 2], ['מנוע חשמלי', 60, ELC, 3]];
function sceneD(t) {
  const t0 = S('d1') - 0.2, tEnd = S('T5') + 0.4, ax = 300;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // the axis
    const pa = smooth(t, S('d1'), 0.9);
    partLine(ax, LY(30), ax, LY(30) - (LY(30) - LY(5000)) * pa, C.ink2, 2.5);
    grp(fade(t, S('d1') + 0.4, 0.5), () => {
      text('דחף סגולי בריק (שניות)', ax, 92, C.ink2, F.UI(20, 700));
      [30, 100, 300, 1000, 3000].forEach((v) => { line(ax - 8, LY(v), ax, LY(v), C.ink2, 1.6); text(fmt(v), ax - 14, LY(v), C.muted, F.SN(16), 'right'); });
    });
    // the rungs
    LAD.forEach(([name, lo, hi, col, row, k, ly, val]) => {
      const tc = cue(row, k);
      popAt(pop(t, tc, 0.4), ax, (LY(lo) + LY(hi)) / 2, () => { ctx.save(); rrect(ax - 9, LY(hi) - 3, 18, LY(lo) - LY(hi) + 6, 6); ctx.fillStyle = col; ctx.fill(); ctx.restore(); });
      grp(fade(t, tc + 0.1, 0.4), () => {
        leader(ax + 12, (LY(lo) + LY(hi)) / 2, ax + 34, ly, col);
        text(val, ax + 40, ly + 1, C.ink2, F.UI(18, 600), 'left');
        text(name, ax + 48 + measure(val, F.UI(18, 600)), ly, col, F.UI(21, 700), 'left');
      });
    });
    grp(fade(t, cue('d2', 1), 0.4), () => text('בזבזני, אבל פשוט ובטוח', ax + 40, LY(67) + 28, C.muted, F.UI(16, 600), 'left'));
    // d4: the jump
    grp(fade(t, cue('d4', 0) - 0.1, 0.3), () => {
      curveArrow(ax + 26, LY(480), ax + 26, LY(1400), -34, smooth(t, cue('d4', 0) - 0.1, 0.6), C.star, 3);
      text('קפיצה', ax + 76, (LY(480) + LY(1400)) / 2, C.star, F.UI(20, 700), 'left');
    });
    // d5: the fuel a one-tonne satellite needs for 1,000 m/s
    grp(window01(t, S('d5') - 0.1, S('d6') + 0.2, 0.5, 0.5), () => {
      const x0 = 700, x1 = 1160, w = x1 - x0;
      text('הדלק שלוויין של טון צריך בשביל 1,000 מ׳/ש׳', x1, 170, C.text, F.UI(22, 700), 'right');
      FUEL.forEach(([name, kg, col, k], i) => {
        const y = 250 + i * 96;
        grp(fade(t, cue('d5', k) - 0.05, 0.4), () => {
          text(name, x1, y - 28, col, F.UI(20, 700), 'right');
          ctx.save(); rrect(x0, y - 12, w, 24, 12); ctx.fillStyle = hx(C.panel3, 'aa'); ctx.fill(); ctx.restore();
          const fw = w * kg / 1000 * smooth(t, cue('d5', k), 0.6);
          if (fw > 1) { ctx.save(); rrect(x1 - fw, y - 12, fw, 24, 12); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
          text('כ-' + kg + ' ק״ג', x1 - fw - 12, y + 1, col, F.UI(20, 700), 'right');
        });
      });
      grp(fade(t, cue('d5', 1) + 0.6, 0.4), () => text('הפס כולו: הלוויין, טון אחד', x1, 540, C.muted, F.UI(16, 600), 'right'));
    });
    // d6: why chemistry stops, and how electric engines go past it
    grp(fade(t, cue('d6', 0) - 0.1, 0.5), () => {
      line(ax - 30, LY(470), 576, LY(470), hx(C.star, 'aa'), 2, [7, 6]);
      text('גבול הכימיה', 586, LY(470), C.star, F.UI(18, 700), 'left');
    });
    grp(fade(t, cue('d6', 1), 0.5), () => {
      card(700, 170, 470, 140, hx(GRN, '88'));
      molecule(770, 240, 1, 0.5 + 0.5 * Math.sin(5 * t));
      text('מנוע כימי', 1150, 210, GRN, F.UI(24, 700), 'right');
      text('האנרגיה שמורה בקשרים של הדלק', 1150, 248, C.text, F.UI(19, 600), 'right');
      grp(fade(t, cue('d6', 2), 0.4), () => text('ויש לה גבול', 1150, 282, C.star, F.UI(19, 700), 'right'));
    });
    grp(fade(t, cue('d6', 3), 0.5), () => {
      card(700, 340, 470, 140, hx(ELC, '88'));
      solarPanel(780, 420, 0.75);
      text('מנוע חשמלי', 1150, 380, ELC, F.UI(24, 700), 'right');
      text('האנרגיה מבחוץ: מלוחות השמש', 1150, 418, C.text, F.UI(19, 600), 'right');
    });
  });
}

/* ------------------------------------------------------------------ E · the engineering view */
function sceneE(t) {
  const t0 = S('e1') - 0.2, tEnd = S('T6') + 0.4;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    kicker('מבט הנדסי', 640, 96, C.a);
    const bx = 400, by = 580, bw = 120, bh = 420, grow = smooth(t, cue('e2', 1) + 0.2, 1.2), pf = 0.03 + 0.012 * grow;
    grp(fade(t, cue('e1', 1) - 0.1, 0.5), () => {
      text('משגר בזמן השיגור', bx, by - bh - 22, C.text, F.UI(20, 700));
      massBar(bx, by, bw, bh, [{ f: 1 - pf, col: hx(C.ink2, '55') }, { f: pf, col: C.star }], 1, { labels: false });
      text('דלק, מנועים ומבנה', bx + bw / 2 + 18, by - bh * 0.45, C.ink2, F.UI(20, 600), 'left');
    });
    grp(fade(t, cue('e1', 2), 0.4), () => {
      leader(bx + bw / 2 + 6, by - bh + bh * pf / 2, bx + bw / 2 + 30, by - bh + 4, C.star);
      text('מטען: רק 2% עד 4%', bx + bw / 2 + 36, by - bh + 4, C.star, F.UI(22, 700), 'left');
    });
    grp(fade(t, cue('e2', 1), 0.4), () => {
      text('עוד קצת דחף סגולי', bx + bw / 2 + 36, by - bh + 60, C.text, F.UI(20, 700), 'left');
      text('הרבה יותר מטען, באחוזים', bx + bw / 2 + 36, by - bh + 92, C.star, F.UI(20, 700), 'left');
    });
    grp(fade(t, cue('e2', 2), 0.5), () => {
      popAt(pop(t, cue('e2', 2), 0.5), 960, 300, () => satBox(960, 300, 1.1, { fuel: 0.6 }));
      checkMark(1170, 420, 1.2, C.ok); text('דלק שלא צריך לשגר', 1150, 420, C.text, F.UI(24, 700), 'right');
      grp(fade(t, cue('e2', 3), 0.4), () => { checkMark(1170, 476, 1.2, C.ok); text('או: עוד שנים במסלול', 1150, 476, C.text, F.UI(24, 700), 'right'); });
    });
  });
}

/* ------------------------------------------------------------------ F · thrift against thrust */
const ETA = 0.55, PW = 1500, G0 = 9.81;
const hallF = (isp, pw) => 2 * ETA * (pw || PW) / (isp * G0);
const REAL = [['מנוע הול קטן', 1350, 0.083, 1600], ['מנוע יונים של גשושית', 2300, 0.092, 3100], ['מנוע הול גדול', 4500, 0.29, 1800]];
function sceneF(t) {
  const t0 = S('f1') - 0.2, tEnd = S('T7') + 0.4, tUp = S('f3') - 0.2;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    grp(window01(t, t0, tUp + 0.3, 0.5, 0.4), () => {
      text('אז למה לא כל המנועים חשמליים?', 640, 130, C.text, F.UI(40, 700));
      grp(fade(t, cue('f1', 1), 0.4), () => chip('המחיר: אנרגיה', 640, 196, C.star, 'center'));
    });
    // f2: jet power
    const fy = mixN(380, 104, smooth(t, tUp, 0.7)), fs = mixN(72, 44, smooth(t, tUp, 0.7));
    grp(fade(t, S('f2'), 0.5), () => {
      const hl = { 0: { col: C.star } };
      if (t > cue('f2', 1) && t < tUp) { hl[2] = { box: C.a }; hl[4] = { box: C.a }; hl[6] = { box: C.a }; }
      const f = bigFormula(['P', '=', ['/', ['1'], ['2']], '·', 'F', '·', 'v', '_e'], 640, fy, fs, C.text, 'center', hl);
      grp(window01(t, S('f2') + 0.3, tUp + 0.3, 0.4, 0.3), () => text('הספק הסילון', f.items[0].x + f.items[0].w / 2, fy - 70, C.star, F.UI(20, 700)));
      grp(window01(t, cue('f2', 2), tUp + 0.3, 0.4, 0.3), () => {
        chip('אותו דחף, מהירות פליטה כפולה', 820, 500, GRN, 'center');
        arrowP(640, 500, 560, 500, smooth(t, cue('f2', 3) - 0.3, 0.5), C.star, 3);
        grp(fade(t, cue('f2', 3) - 0.1, 0.3), () => chip('הספק כפול', 460, 500, C.star, 'center'));
      });
    });
    // f3: where the power comes from
    grp(window01(t, S('f3'), S('f4') + 0.1, 0.5, 0.4), () => {
      card(660, 190, 520, 230, hx(ORG, '88'));
      ctx.save(); ctx.translate(770, 300); ctx.rotate(Math.PI / 2); plume(0.25, t); ctx.restore();
      thruster(770, 300, 0.9);
      text('מנוע כימי', 1160, 236, ORG, F.UI(26, 700), 'right');
      text('ההספק שמור בדלק', 1160, 280, C.text, F.UI(21, 600), 'right');
      grp(fade(t, cue('f3', 1), 0.4), () => { text('שלב ראשון: יותר מגיגה-ואט', 1160, 340, C.star, F.UI(24, 700), 'right'); });
      grp(fade(t, cue('f3', 2), 0.5), () => {
        card(100, 190, 520, 230, hx(ELC, '88'));
        solarPanel(200, 300, 0.85);
        text('מנוע חשמלי', 600, 236, ELC, F.UI(26, 700), 'right');
        text('ההספק מלוחות השמש', 600, 280, C.text, F.UI(21, 600), 'right');
        text('כמה קילו-ואט בסך הכול', 600, 340, C.star, F.UI(24, 700), 'right');
      });
    });
    // f4-f5: the seesaw, and the line of a fixed power
    const sw = t < cue('f5', 0) ? 0.5 + 0.5 * Math.sin(1.5 * (t - S('f4'))) : 0.5 + 0.5 * Math.sin(1.5 * (cue('f5', 0) - S('f4'))) * (1 - smooth(t, cue('f5', 0), 0.8));
    const ispNow = t < cue('f5', 0) ? Math.pow(10, 2.6 + 1.2 * sw) : Math.pow(10, mixN(2.6 + 1.2 * sw, Math.log10(1600), smooth(t, cue('f5', 0), 0.8)));
    grp(fade(t, S('f4'), 0.5), () => {
      // the seesaw (left), until f5 shows the satellite's months
      grp(window01(t, S('f4'), cue('f5', 2), 0.5, 0.4), () => {
        const cx = 330, cy = 440, a = 0.28 * (2 * sw - 1);
        chip('הספק קבוע', cx, 250, C.star, 'center');
        ctx.save(); ctx.fillStyle = C.ink2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 26, cy + 46); ctx.lineTo(cx + 26, cy + 46); ctx.closePath(); ctx.fill(); ctx.restore();
        const dx = Math.cos(a) * 200, dy = Math.sin(a) * 200;
        line(cx - dx, cy - dy, cx + dx, cy + dy, C.text, 8);
        tagPad('דחף', cx + dx, cy + dy - 34, ORG, F.UI(22, 700));
        tagPad('מהירות פליטה', cx - dx, cy - dy - 34, GRN, F.UI(22, 700));
      });
      // the plot (right)
      grp(fade(t, cue('f4', 1), 0.5), () => {
        const bx = 690, by = 180, bw = 490, bh = 330, P = plotBox(bx, by, bw, bh, { x0: 200, x1: 10000, y0: 0.001, y1: 10, xlog: true, ylog: true });
        P.frame();
        [200, 500, 1000, 2000, 5000, 10000].forEach((v) => { line(P.X(v), by + bh, P.X(v), by + bh + 6, C.ink2, 1.5); text(fmt(v), P.X(v), by + bh + 22, C.ink2, F.SN(14)); });
        text('דחף סגולי (שניות)', bx + bw / 2, by + bh + 48, GRN, F.UI(18, 700));
        [[0.001, '0.001'], [0.01, '0.01'], [0.1, '0.1'], [1, '1'], [10, '10']].forEach(([v, s]) => { line(bx - 6, P.Y(v), bx, P.Y(v), C.ink2, 1.5); text(s, bx - 10, P.Y(v), C.ink2, F.SN(14), 'right'); });
        text('דחף (ניוטון)', bx, by - 18, ORG, F.UI(18, 700), 'left');
        text('1,500 ואט חשמל, כ-55% מהם בסילון', bx + bw - 12, by + 22, C.muted, F.UI(15, 600), 'right');
        P.curve((v) => hallF(v), 200, 10000, 120, C.c, 3);
        const fx = P.X(ispNow), fyy = P.Y(hallF(ispNow));
        dot(fx, fyy, 8, C.star); circle(fx, fyy, 14, hx(C.star, '88'), 2);
        grp(fade(t, cue('f5', 0), 0.4), () => REAL.forEach((r) => dot(P.X(r[3]), P.Y(r[2]), 5, ELC)));
        grp(fade(t, cue('f5', 1), 0.4), () => {
          tagPad('מנוע הול קטן · 1,600 שניות', fx + 16, fyy - 30, C.star, F.UI(17, 700), 'left');
          tagPad('כעשירית ניוטון', fx + 16, fyy + 26, C.star, F.UI(17, 700), 'left');
        });
      });
      // f5: what that means for a one-tonne satellite
      grp(fade(t, cue('f5', 2), 0.5), () => {
        popAt(pop(t, cue('f5', 2), 0.5), 330, 300, () => satBox(330, 300, 1, { fuel: 0.9, col: ELC }));
        text('לוויין של טון, 1,000 מ׳/ש׳', 330, 396, C.text, F.UI(22, 700));
        grp(fade(t, cue('f5', 3), 0.4), () => { text('כארבעה חודשים', 330, 456, C.star, F.DISP(64)); text('של דחיפה רצופה', 330, 506, C.ink2, F.UI(22, 600)); });
      });
    });
  });
}

/* ------------------------------------------------------------------ G · three takeaways and the closing card */
function sceneG(t) {
  const items = [
    (x, y) => { itemText('כל קילוגרם דלק נותן מתקף ששווה למהירות הפליטה', x, y - 22, C.text, 30); itemText('הדחף הסגולי הוא אותו מדד, בשניות: מהירות הפליטה חלקי 9.81', x, y + 24, C.ink2, 24); },
    (x, y) => { itemText('הדחף כולל גם את הפרש הלחצים בפתח היציאה', x, y - 16, C.text, 30); itemText('לכן לכל דחף סגולי צריך תווית: פני הים, או ריק', x, y + 26, C.ink2, 24); },
    (x, y) => { itemText('כימיים נעצרים בסביבות 450 שניות, חשמליים מגיעים לאלפים', x, y - 16, C.text, 30); itemText('אבל באותו הספק, יותר חיסכון פירושו פחות דחף', x, y + 26, C.ink2, 24); },
  ];
  takeaways(t, S('g1'), S('g5') + 0.2, items, [cue('g2', 0), cue('g3', 0), cue('g4', 0)]);
  closingCard(t, S('g5') - 0.1, 1e9, cue('g5', 0), cue('g5', 1));
}

window.VIDEO = makeVideo({
  init() {
    TAGS.push([S('a2'), S('a5'), ['איור להמחשה', 'הזמן מואץ'], [S('a2'), S('a3')]]);
    TAGS.push([cue('b2', 2), S('b4'), ['הזמן מואץ'], null]);
    TAGS.push([S('c2'), S('T4'), ['מודל פשוט של האוויר'], null]);
    TAGS.push([cue('e2', 1), cue('e2', 2), ['איור להמחשה'], null]);
  },
  scenes(t) {
    if (t < S('a1') + 0.2) sceneS(t);
    if (t > S('a1') - 0.3 && t < S('T2') + 0.4) sceneA(t);
    if (t > S('b1') - 0.3 && t < S('T3') + 0.4) sceneB(t);
    if (t > S('c1') - 0.3 && t < S('T4') + 0.4) sceneC(t);
    if (t > S('d1') - 0.3 && t < S('T5') + 0.4) sceneD(t);
    if (t > S('e1') - 0.3 && t < S('T6') + 0.4) sceneE(t);
    if (t > S('f1') - 0.3 && t < S('T7') + 0.4) sceneF(t);
    if (t > S('g1') - 0.3) sceneG(t);
  },
});
