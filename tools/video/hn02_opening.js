/* Space engineering, chapter 2 "הנעה רקטית": the chapter opening video (Hebrew only).
   Narration rows and cue words: tools/video/hn02_opening_script.py. Timeline: courses/spaceeng/chapters/02-propulsion/videos/opening/.
   Loaded after core.js, ch01_kit.js and hn02_kit.js. Scenes: S title · A the 1920 editorial and the 1969 correction ·
   B the astronaut who throws balls, then a rocket that throws gas · C the price: propellant in a launcher and in a satellite ·
   D where Δv comes from · E the six topics. */
'use strict';

function moon(x, y, r) { dot(x, y, r, '#c9ced8'); dot(x - r * 0.3, y - r * 0.2, r * 0.22, '#a9aeb8'); dot(x + r * 0.35, y + r * 0.3, r * 0.15, '#a9aeb8'); dot(x + r * 0.2, y - r * 0.45, r * 0.1, '#a9aeb8'); }
const INK = '#1d1d1d', RED = '#a3241b';

/* ------------------------------------------------------------------ S · title */
function sceneS(t) {
  grp(window01(t, 0.15, S('T1') + 0.35, 0.6, 0.5), () => {
    const ry = (u) => 700 - 130 * smooth(u, 0.3, 6);
    exhaust(t, { t0: 0, rate: 45, speed: 230, life: 1.1, ang: Math.PI / 2, spread: 0.55, origin: (te) => [1100, ry(te) + 8], r: 4.5, seed: 3 });
    rocket(1100, ry(t), 0.9, 0, { flame: 0.8, t: t });
    kicker('הנדסת חלל · פרק 2', 600, 210, C.a);
    text('הנעה רקטית', 600, 306, C.text, F.DISP(132));
    grp(fade(t, cue('s1', 0), 0.6), () => text('איך רקטה מאיצה בריק, וכמה דלק צריך כדי להגיע למסלול?', 600, 410, C.ink2, F.UI(30, 600)));
  });
}

/* ------------------------------------------------------------------ A · 1920 and 1969 */
function sceneA(t) {
  const t0 = S('a1') - 0.2, split = cue('a5', 0) - 0.2;
  // a1-a4: the 1920 editorial and Goddard
  grp(window01(t, t0, split + 0.5, 0.5, 0.6), () => {
    popAt(pop(t, cue('a1', 0), 0.5), 400, 350, () => paper(400, 350, 450, 420, -0.035, () => {
      text('הניו יורק טיימס', 0, -168, INK, F.UI(30, 700));
      line(-190, -140, 190, -140, 'rgba(30,30,30,.6)', 2); line(-190, -135, 190, -135, 'rgba(30,30,30,.6)', 1);
      text('13 בינואר 1920 · מאמר מערכת', 0, -112, '#555', F.UI(18, 600));
      text('רקטה לא יכולה לעבוד בריק', 0, -62, INK, F.UI(31, 700));
      inkLines(-190, 190, -14, 4, 24, 5);
      const q = fade(t, cue('a3', 2), 0.4);
      grp(1 - q, () => inkLines(-190, 190, 82, 1, 24, 9));
      grp(q, () => { text('״אין לה במה להישען״', 0, 82, RED, F.UI(26, 700)); });
      inkLines(-190, 190, 120, 3, 24, 11);
    }));
    // Goddard
    popAt(pop(t, cue('a1', 2), 0.5), 890, 230, () => {
      card(730, 110, 320, 230, hx(C.a, '66'));
      person(890, 180, C.text);
      text('רוברט גודארד', 890, 268, C.text, F.UI(30, 700));
      text('פיזיקאי אמריקאי', 890, 306, C.ink2, F.LABEL);
    });
    // his idea: a rocket to the Moon
    grp(fade(t, cue('a2', 0), 0.5), () => {
      moon(1185, 112, 38);
      const p = smooth(t, cue('a2', 0), 2.2);
      curveArrow(1060, 250, 1150, 160, 40, p, hx(C.star, 'cc'), 2.5, [7, 7]);
      text('עד הירח?', 1140, 228, C.star, F.UI(22, 700));
    });
    // "impossible": no air in space
    grp(fade(t, cue('a3', 1), 0.4), () => {
      const c = chip('בחלל אין אוויר', 890, 392, C.text, 'center');
      crossMark(c.x + c.w + 18, 392, 0.9, C.d);
    });
    // the line every engineer quotes
    grp(fade(t, cue('a4', 0), 0.5), () => {
      text('״לא מכיר את היחס', 890, 466, C.star, F.UI(32, 700));
      text('בין פעולה לתגובה״', 890, 510, C.star, F.UI(32, 700));
    });
  });
  // a5-a6: forty-nine years later
  grp(window01(t, split, S('T2') + 0.35, 0.5, 0.5), () => {
    const pl = smooth(t, cue('a5', 0), 1.8), xa = 170, xb = 1110, y = 104;
    partLine(xa, y, xb, y, pl, C.ink2, 3);
    dot(xa, y, 8, C.d); text('1920', xa, y + 30, C.d, F.SN(22)); text('״רקטה לא תעבוד בריק״', xa + 6, y - 30, C.ink2, F.UI(18, 600), 'left');
    grp(fade(t, cue('a5', 0) + 0.6, 0.5), () => tagPad('49 שנים', (xa + xb) / 2, y, C.text, F.UI(22, 700)));
    grp(fade(t, cue('a5', 0) + 1.6, 0.4), () => { dot(xb, y, 8, C.c); text('1969', xb, y + 30, C.c, F.SN(22)); text('אפולו 11', xb - 6, y - 30, C.c, F.UI(18, 700), 'right'); });
    // the launch
    const tl = cue('a5', 2) - 0.6, ry = (u) => 760 - 330 * Math.pow(clamp((u - tl) / 9), 1.6);
    if (t > tl) {
      exhaust(t, { t0: tl, rate: 60, speed: 260, life: 1.2, ang: Math.PI / 2, spread: 0.6, origin: (te) => [1110, ry(te) + 8], r: 5, seed: 5 });
      rocket(1110, ry(t), 1.0, 0, { flame: 1, t: t });
    }
    grp(fade(t, cue('a5', 1), 0.5) * fadeOut(t, cue('a6', 0) - 0.6, 0.5), () => {
      moon(700, 300, 64);
      curveArrow(1060, 300, 790, 290, -60, smooth(t, cue('a5', 2), 2.4), hx(C.star, 'cc'), 2.5, [7, 7]);
      text('16 ביולי 1969', 860, 400, C.ink2, F.UI(22, 600));
      text('אפולו 11 בדרך לירח', 860, 436, C.c, F.UI(30, 700));
    });
    // the correction
    popAt(pop(t, cue('a6', 0) - 0.4, 0.5), 560, 400, () => paper(560, 400, 540, 360, 0.022, () => {
      text('הניו יורק טיימס', 0, -142, INK, F.UI(28, 700));
      line(-230, -116, 230, -116, 'rgba(30,30,30,.6)', 2);
      text('17 ביולי 1969', 0, -92, '#555', F.UI(18, 600));
      text('תיקון', 0, -48, INK, F.UI(40, 700));
      inkLines(-230, 230, 0, 2, 24, 13);
      grp(fade(t, cue('a6', 1), 0.4), () => text('״רקטה יכולה לפעול בריק כמו באוויר״', 0, 66, INK, F.UI(25, 700)));
      grp(fade(t, cue('a6', 2), 0.4), () => {
        ctx.save(); ctx.fillStyle = rgba(C.star, 0.55); ctx.fillRect(-170, 100, 340 * smooth(t, cue('a6', 2), 0.8), 34); ctx.restore();
        text('״הטיימס מצטער על הטעות״', 0, 118, RED, F.UI(26, 700));
      });
    }));
  });
}

/* ------------------------------------------------------------------ B · throwing balls, then gas */
const AST = { x0: 560, dv: 11, vb: 210 };
function throwTimes() { return [cue('b2', 0) + 0.25, cue('b4', 0) + 0.15, cue('b4', 1) + 0.2, cue('b4', 2) + 0.5]; }
function astX(t) { return AST.x0 + throwTimes().reduce((s, tb) => s + (t > tb ? AST.dv * (t - tb) : 0), 0); }
function sceneB(t) {
  const t0 = S('b1') - 0.2, split = cue('b5', 0) - 0.3, tb = throwTimes();
  grp(window01(t, t0, split + 0.5, 0.5, 0.6), () => {
    const bob = 6 * Math.sin(0.9 * t), y = 380 + bob, x = astX(t);
    // balls in flight
    tb.forEach((tk, k) => {
      if (t < tk) return;
      const bx = astX(tk) - 60 - AST.vb * (t - tk), by = 380 + 6 * Math.sin(0.9 * tk) - 14;
      if (bx > -20) { dot(bx, by, 12, C.b); dot(bx - 3, by - 4, 4, hx(C.starHot, '99')); }
    });
    // the astronaut with the sack
    const arms = tb.some((tk) => t > tk - 0.25 && t < tk + 0.3);
    const left = tb.filter((tk) => t < tk).length;
    astronaut(x, y, 1.6, -0.12, arms);
    // the sack: a net bag at her side with the balls still in it
    ctx.save(); rrect(x + 30, y + 4, 44, 44, 14); ctx.fillStyle = rgba(C.panel3, 0.9); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    for (let k = 0; k < left; k++) dot(x + 42 + (k % 2) * 20, y + 16 + Math.floor(k / 2) * 20, 8, C.b);
    line(x + 52, y + 4, x + 30, y - 22, C.ink2, 2);
    // forces at the first throw
    grp(window01(t, tb[0] - 0.1, tb[0] + 1.6, 0.15, 0.4), () => {
      arrow(x - 70, y - 14, x - 190, y - 14, C.b, 4); text('כוח על הכדור', x - 130, y - 44, C.b, F.UI(20, 700));
      arrow(x + 80, y - 14, x + 200, y - 14, C.a, 4); text('כוח עליה', x + 140, y - 44, C.a, F.UI(20, 700));
    });
    // b3: no air, no wall; she leans on the ball
    grp(window01(t, cue('b3', 0) - 0.1, cue('b3', 2) - 0.1, 0.3, 0.4), () => {
      [['אוויר', 760, cue('b3', 0)], ['קיר', 520, cue('b3', 1)]].forEach(([s, cx, tc]) => grp(fade(t, tc, 0.3), () => {
        const c = chip(s, cx, 150, C.text, 'center'); crossMark(c.x - 20, 150, 0.9, C.d);
      }));
    });
    grp(window01(t, cue('b3', 2) - 0.1, cue('b4', 0) - 0.1, 0.4, 0.4), () => {
      card(330, 92, 620, 160, hx(C.star, '55'));
      astronaut(700, 172, 0.7, -0.12, true);
      dot(650, 176, 11, C.b);
      const pa = smooth(t, cue('b3', 3) - 0.2, 0.6);
      arrowP(636, 176, 506, 176, pa, C.b, 4); text('היא דוחפת את הכדור', 560, 210, C.b, F.UI(18, 700));
      arrowP(728, 176, 858, 176, pa, C.a, 4); text('הכדור דוחף אותה', 806, 210, C.a, F.UI(18, 700));
      grp(fade(t, cue('b3', 4), 0.4), () => tagPad('אותו גודל, כיוון הפוך', 640, 120, C.star, F.UI(20, 700)));
    });
    // her speed, one step per ball
    grp(fade(t, tb[0] - 0.2, 0.4), () => {
      text('המהירות שלה קדימה', 640, 524, C.ink2, F.UI(20, 700));
      for (let k = 0; k < 4; k++) {
        const on = t > tb[k], px = 520 + k * 62;
        ctx.save(); rrect(px, 544, 54, 22, 6); ctx.fillStyle = on ? hx(C.a, 'dd') : hx(C.panel, 'cc'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.stroke(); ctx.restore();
      }
      arrow(520, 586, 520 + 248 * clamp(tb.filter((tk) => t > tk).length / 4), 586, C.a, 3);
    });
  });
  // b5-b6: a rocket does the same with gas
  grp(window01(t, split, S('T3') + 0.35, 0.6, 0.5), () => {
    const nx = 470, ny = 360, s = 1.3;
    exhaust(t, { t0: split - 1, rate: 110, speed: 560, life: 0.85, ang: Math.PI, spread: 0.28, origin: () => [nx - 14, ny], r: 3.6, seed: 9 });
    rocket(nx, ny, s, Math.PI / 2, { flame: 1, t: t });
    grp(fade(t, cue('b5', 0) + 0.6, 0.4), () => { arrow(nx + 220 * s / 1.3 + 20, ny, nx + 220 * s / 1.3 + 170, ny, C.a, 5); text('דחיפה', nx + 220 * s / 1.3 + 95, ny - 30, C.a, F.UI(24, 700)); });
    grp(fade(t, cue('b5', 2), 0.4), () => chip('כ-300 ק״ג גז בשנייה', 250, 250, C.b, 'center'));
    grp(fade(t, cue('b5', 3), 0.4), () => {
      arrowP(420, 450, 110, 450, smooth(t, cue('b5', 3), 0.8), C.b, 3);
      text('כ-3 ק״מ בשנייה', 265, 482, C.b, F.UI(22, 700));
    });
    // b6: air only gets in the way
    grp(fade(t, cue('b6', 2), 0.4), () => {
      const rows = [['ליד הקרקע', 150, C.ink2], ['בריק', 172, C.star]];
      rows.forEach(([s0, len, col], i) => {
        const yy = 520 + i * 56;
        text(s0, 860, yy, col, F.UI(22, 700), 'right');
        arrowP(880, yy, 880 + len, yy, smooth(t, cue('b6', 2) + i * 0.3, 0.6), col, 5);
      });
      grp(fade(t, cue('b6', 3), 0.4), () => text('אותו מנוע', 960, 478, C.ink2, F.UI(18, 600)));
    });
  });
}

/* ------------------------------------------------------------------ C · the price */
function sceneC(t) {
  const t0 = S('c1') - 0.2;
  grp(window01(t, t0, S('T4') + 0.35, 0.5, 0.5), () => {
    // the launcher (reading order: first, on the right)
    const rx = 1050, ry = 600, s = 1.75, top = ry - 16 * s - 150 * s, hb = 150 * s;
    grp(fade(t, t0 + 0.1, 0.5), () => {
      text('משגר', 940, 150, C.text, F.UI(32, 700));
      rocket(rx, ry, s, 0, {});
      const f = 0.92 * smooth(t, cue('c1', 1), 1.6);
      ctx.save(); ctx.fillStyle = rgba(C.b, 0.82); ctx.fillRect(rx - 15 * s, ry - 16 * s - hb * f, 30 * s, hb * f); ctx.restore();
      grp(fade(t, cue('c1', 1) + 0.6, 0.4), () => tagPad('דלק', rx, ry - 16 * s - hb * 0.45, C.text, F.UI(20, 700)));
    });
    grp(fade(t, cue('c2', 0) - 0.2, 0.4), () => massBar(850, 600, 64, 380, [{ f: 0.92, col: C.b, lab: 'דלק', sub: 'יותר מ-90%' }, { f: 0.08, col: C.a, lab: 'כל השאר', sub: 'מבנה, מנועים ומטען' }], smooth(t, cue('c2', 0), 1.2), { side: -1 }));
    // the satellite
    grp(fade(t, cue('c3', 0) - 0.2, 0.5), () => {
      text('לוויין תקשורת', 420, 150, C.text, F.UI(32, 700));
      satBox(430, 260, 0.95, { fuel: 0.5 * smooth(t, cue('c3', 1), 1.2) });
      massBar(300, 600, 64, 220, [{ f: 0.5, col: C.b, lab: 'דלק', sub: 'כמחצית' }, { f: 0.5, col: C.a, lab: 'כל השאר' }], smooth(t, cue('c3', 2), 1.0), { side: 1 });
    });
    grp(fade(t, cue('c4', 0), 0.4), () => {
      chip('כמה זמן יחיה', 560, 440, C.star, 'center');
    });
    grp(fade(t, cue('c4', 1), 0.4), () => chip('מה יוכל לעשות', 560, 500, C.star, 'center'));
  });
}

/* ------------------------------------------------------------------ D · where Δv comes from */
function sceneD(t) {
  const t0 = S('d1') - 0.2;
  grp(window01(t, t0, S('T5') + 0.35, 0.5, 0.5), () => {
    const ex = 880, ey = 380;
    earth(ex, ey, 58);
    const po = smooth(t, cue('d1', 0), 1.2);
    grp(po, () => { circle(ex, ey, 120, hx(C.a, 'aa'), 2); circle(ex, ey, 230, hx(C.a, 'aa'), 2); });
    const ph = smooth(t, cue('d1', 0) + 0.8, 1.4);
    if (ph > 0) { ctx.save(); ctx.strokeStyle = C.star; ctx.lineWidth = 3; ctx.setLineDash([9, 7]); ctx.beginPath(); ctx.ellipse(ex - 55, ey, 175, Math.sqrt(120 * 230), 0, 0, -Math.PI * ph, true); ctx.stroke(); ctx.restore(); }
    popAt(pop(t, cue('d1', 1), 0.45), ex + 120, ey, () => dvCoin(ex + 120, ey, 26));
    popAt(pop(t, cue('d1', 1) + 0.35, 0.45), ex - 230, ey, () => dvCoin(ex - 230, ey, 26));
    grp(fade(t, cue('d1', 2), 0.4), () => tagPad('שינוי מהירות', ex - 230, ey + 52, C.star, F.UI(20, 700)));
    // the questions of this chapter
    grp(fade(t, cue('d2', 0), 0.4), () => {
      curveArrow(ex - 262, ey - 20, 470, 250, 50, smooth(t, cue('d2', 0), 0.7), C.ink2, 2.5);
      text('מאיפה הוא בא?', 300, 236, C.text, F.UI(40, 700));
    });
    grp(fade(t, cue('d2', 1), 0.4), () => {
      text('כמה דלק הוא עולה?', 300, 430, C.b, F.UI(40, 700));
      satBox(300, 520, 0.42, { fuel: 0.6 });
    });
  });
}

/* ------------------------------------------------------------------ E · six steps */
const STEPS = [['איך רקטה', 'דוחפת'], ['הדחף', 'הסגולי'], ['תא שריפה', 'ונחיר'], ['משוואת', 'הרקטה'], ['הדרך', 'למסלול'], ['איזה מנוע', 'לאיזו משימה']];
function stepIcon(i, x, y, col) {
  if (i === 0) { arrow(x - 4, y, x - 30, y, C.b, 3); arrow(x + 4, y, x + 30, y, col, 3); dot(x, y, 5, col); }
  else if (i === 1) { circle(x, y, 16, col, 2.4); line(x, y, x + 9, y - 8, col, 2.4); line(x, y - 16, x, y - 21, col, 3); }
  else if (i === 2) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x - 28, y - 12); ctx.lineTo(x - 8, y - 12); ctx.quadraticCurveTo(x - 2, y - 4, x + 4, y - 5); ctx.lineTo(x + 28, y - 16); ctx.moveTo(x - 28, y + 12); ctx.lineTo(x - 8, y + 12); ctx.quadraticCurveTo(x - 2, y + 4, x + 4, y + 5); ctx.lineTo(x + 28, y + 16); ctx.stroke(); ctx.restore(); }
  else if (i === 3) { curve(sample((u) => y + 16 - 32 * (Math.exp(2.2 * (u - x + 26) / 52) - 1) / (Math.exp(2.2) - 1), x - 26, x + 26, 20), 1, col, 2.6); line(x - 28, y + 18, x + 28, y + 18, C.ink2, 1.5); }
  else if (i === 4) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x - 24, y + 16); ctx.quadraticCurveTo(x - 20, y - 18, x + 26, y - 14); ctx.stroke(); ctx.restore(); line(x - 30, y + 18, x + 30, y + 18, C.ink2, 1.5); }
  else { [-18, 0, 18].forEach((dx, k) => dot(x + dx, y, 6, [C.b, C.c, C.a][k])); }
}
function sceneE(t) {
  const t0 = S('e1') - 0.2, xs = [1110, 922, 734, 546, 358, 170], y = 330;
  const on = [cue('e2', 0), cue('e2', 2), cue('e3', 0), cue('e3', 1), cue('e4', 0), cue('e4', 1)], tq = cue('e5', 0);
  grp(fade(t, t0, 0.5), () => {
    kicker('שישה צעדים', 640, 120, C.a);
    const pp = smooth(t, cue('e1', 0), 1.4);
    partLine(xs[0], y, xs[0] + (xs[5] - xs[0]) * pp, y, C.line, 3);
    xs.forEach((x, i) => {
      const lit = fade(t, on[i], 0.4), dimLater = t > tq ? (i === 0 ? 1 : 0.45 + 0.55 * (1 - fade(t, tq, 0.6))) : 1;
      grp(Math.max(fade(t, cue('e1', 0) + i * 0.18, 0.3) * 0.45, lit) * dimLater, () => {
        const col = lit > 0.5 ? C.star : C.ink2;
        dot(x, y, 34, C.panel); circle(x, y, 34, col, 2.5);
        text(String(i + 1), x, y + 3, col, F.DISP(46));
        stepIcon(i, x, y - 86, col);
        text(STEPS[i][0], x, y + 66, C.text, F.UI(22, 700)); text(STEPS[i][1], x, y + 96, C.text, F.UI(22, 700));
      });
    });
    // e5: back to the question of 1920
    grp(fade(t, tq, 0.5), () => {
      const r = 34 + 8 + 4 * Math.sin(5 * (t - tq));
      circle(xs[0], y, r, hx(C.star, '99'), 3);
      text('על מה רקטה נשענת, כשאין סביבה כלום?', 640, 520, C.star, F.DISP(58));
    });
  });
}

window.VIDEO = makeVideo({
  init() {
    TAGS.push([S('b1'), S('T3'), ['איור להמחשה', 'המהירויות לא בקנה מידה'], null]);
    TAGS.push([S('d1'), S('T5'), ['לא בקנה מידה'], null]);
  },
  scenes(t) {
    if (t < S('T1') + 0.4) sceneS(t);
    if (t > S('a1') - 0.3 && t < S('T2') + 0.4) sceneA(t);
    if (t > S('b1') - 0.3 && t < S('T3') + 0.4) sceneB(t);
    if (t > S('c1') - 0.3 && t < S('T4') + 0.4) sceneC(t);
    if (t > S('d1') - 0.3 && t < S('T5') + 0.4) sceneD(t);
    if (t > S('e1') - 0.3) sceneE(t);
  },
});
