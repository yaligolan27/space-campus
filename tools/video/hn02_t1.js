/* Space engineering, chapter 2 "הנעה רקטית", topic 1 summary video: "איך רקטה דוחפת" (Hebrew only).
   Narration rows and cue words: tools/video/hn02_t1_script.py. Timeline: courses/spaceeng/chapters/02-propulsion/videos/t1/.
   Loaded after core.js, ch01_kit.js and hn02_kit.js. The video opens the topic page and sums up the whole topic.
   Scenes: S title · A the jobs of propulsion, the Δv they need and the thrust range (ten steps of ten) ·
   B Newton's third law on an astronaut who throws a ball, then a rocket, and what air does to it · C momentum, its
   conservation, the 5 kg ball and the ten throws · D thrust = mass flow × exhaust speed, three engines on a log-log plot ·
   E impulse: three engines give a one-tonne satellite the same 40 m/s, the engineering view, a burn of several orbits ·
   F three takeaways and the closing card. Every time is a row start S(), a cue() or a row end. */
'use strict';

const LCOL = C.a, BCOL = C.b;    // the astronaut / the thing that moves forward (blue), the ball and the gas thrown back (orange)

/* ------------------------------------------------------------------ small icons */
function clockIcon(x, y, r, col, t) {
  circle(x, y, r, col, 2.4);
  const a = (t || 0) * 2.2;
  line(x, y, x + r * 0.55 * Math.sin(a / 12), y - r * 0.55 * Math.cos(a / 12), col, 2.6);
  line(x, y, x + r * 0.8 * Math.sin(a), y - r * 0.8 * Math.cos(a), col, 2);
  line(x, y - r, x, y - r - 5, col, 3);
}
function hammerIcon(x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.6); ctx.scale(s, s);
  ctx.fillStyle = '#8a6a4a'; rrect(-4, -6, 8, 60, 3); ctx.fill();
  ctx.fillStyle = col || '#9aa4b6'; rrect(-22, -20, 44, 18, 4); ctx.fill();
  ctx.restore();
}
function watchIcon(x, y, s) {
  ctx.save(); ctx.fillStyle = '#5d6678'; rrect(x - 9 * s, y - 34 * s, 18 * s, 68 * s, 5 * s); ctx.fill(); ctx.restore();
  dot(x, y, 20 * s, C.panel3); circle(x, y, 20 * s, C.star, 2.2);
  line(x, y, x, y - 12 * s, C.text, 2); line(x, y, x + 9 * s, y + 3 * s, C.text, 2);
}
function appleIcon(x, y, r) {
  dot(x - r * 0.32, y, r * 0.78, '#d0453a'); dot(x + r * 0.32, y, r * 0.78, '#d0453a'); dot(x, y + r * 0.18, r * 0.8, '#c03a30');
  line(x, y - r * 0.7, x + 2, y - r * 1.1, '#6b4a2a', 2.4);
  ctx.save(); ctx.fillStyle = '#5fae5a'; ctx.beginPath(); ctx.ellipse(x + r * 0.35, y - r * 1.0, r * 0.32, r * 0.14, -0.5, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
}
function sheetsIcon(x, y, s) {
  [[-6, -4, -0.12], [6, 4, 0.08]].forEach(([dx, dy, rot]) => {
    ctx.save(); ctx.translate(x + dx * s, y + dy * s); ctx.rotate(rot);
    ctx.fillStyle = '#eef0f4'; ctx.fillRect(-16 * s, -21 * s, 32 * s, 42 * s); ctx.strokeStyle = '#9aa4b6'; ctx.lineWidth = 1; ctx.strokeRect(-16 * s, -21 * s, 32 * s, 42 * s);
    for (let k = 0; k < 5; k++) line(-11 * s, (-13 + k * 7) * s, 11 * s, (-13 + k * 7) * s, '#b9c0cc', 1);
    ctx.restore();
  });
}
function tankIcon(x, y, s, col) {
  ctx.save(); rrect(x - 14 * s, y - 24 * s, 28 * s, 48 * s, 12 * s); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.text; ctx.lineWidth = 1.8; ctx.stroke();
  rrect(x - 14 * s, y - 2 * s, 28 * s, 26 * s, 10 * s); ctx.fillStyle = col || BCOL; ctx.fill(); ctx.restore();
}
function platform(x, y, w) {           // the floating deck under the astronaut's feet
  ctx.save(); rrect(x - w / 2, y, w, 14, 6); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  for (let k = 0; k < 4; k++) line(x - w / 2 + 14 + k * (w - 28) / 3, y + 14, x - w / 2 + 14 + k * (w - 28) / 3, y + 20, C.ink2, 1.4);
}

/* ------------------------------------------------------------------ S · title */
function sceneS(t) {
  topicTitle(t, 0.3, S('a1') - 0.1, 'פרק 2 · נושא 1 · סיכום', 'איך רקטה דוחפת', 'על מה המנוע נשען בריק, ומה קובע כמה חזק הוא דוחף?');
  grp(window01(t, cue('s2', 2) - 0.3, S('a1') - 0.1, 0.6, 0.5), () => {
    const x = 520 + 30 * smooth(t, cue('s2', 2) - 0.3, 4);
    exhaust(t, { t0: cue('s2', 2) - 1.2, rate: 60, speed: 300, life: 0.8, ang: Math.PI, spread: 0.3, origin: () => [x - 10, 560], r: 3.2, seed: 21 });
    rocket(x, 560, 0.6, Math.PI / 2, { flame: 0.8, t: t });
  });
}

/* ------------------------------------------------------------------ A · the jobs of propulsion */
const JOBS = ['שיגור למסלול', 'תיקון שגיאות השיגור', 'מאבק בהפרעות', 'התחמקות מפסולת', 'הפניה לכיוון הנכון', 'פינוי המסלול בסוף החיים'];
const LOGX = (v) => 150 + (Math.log10(v) + 3) * 96;     // the thrust axis: 0.001 N at x 150, 10,000,000 N at x 1110
function sceneA(t) {
  const t0 = S('a1') - 0.2, tEnd = S('T2') + 0.4, t6 = cue('a6', 0) - 0.4;
  grp(window01(t, t0, t6 + 0.5, 0.5, 0.6), () => {
    kicker('העבודות של מערכת ההנעה', 640, 74, C.a);
    JOBS.forEach((s, i) => {
      const x = [1010, 640, 270][i % 3], y = 132 + Math.floor(i / 3) * 56;
      popAt(pop(t, cue('a2', i), 0.4), x, y, () => {
        const c = chip(s, x, y, C.text, 'center');
        text(String(i + 1), c.x + c.w + 18, y + 1, C.star, F.NUM(26));
      });
    });
    // a3: the speed change each job needs (bars grow from the right, linear scale)
    grp(window01(t, cue('a3', 0) - 0.2, cue('a4', 0), 0.4, 0.5), () => {
      text('שינוי מהירות', 1180, 278, C.ink2, F.UI(22, 700), 'right');
      const rows = [['שיגור', 9400, 'כ-9,400 מטר בשנייה', C.star, cue('a3', 0)], ['בקרת מצב', 0, 'כמעט אפס', C.a, cue('a3', 1)]];
      rows.forEach(([lab, v, val, col, tc], i) => grp(fade(t, tc, 0.3), () => {
        const y = 338 + i * 74, x0 = 1030, len = Math.max(4, 680 * v / 9400) * smooth(t, tc, 1.2);
        text(lab, 1180, y, C.text, F.UI(26, 700), 'right');
        ctx.save(); rrect(x0 - len, y - 16, len, 32, 6); ctx.fillStyle = hx(col, 'cc'); ctx.fill(); ctx.restore();
        grp(fade(t, tc + 0.8, 0.3), () => text(val, x0 - len - 14, y + 1, col, F.UI(24, 700), 'right'));
      }));
    });
    // a4-a5: the thrust axis, 0.001 N to tens of millions of newtons
    grp(fade(t, cue('a4', 0) - 0.1, 0.5), () => {
      text('דחף, בניוטון', 640, 292, C.ink2, F.UI(22, 700));
      const y = 420;
      line(LOGX(0.0007), y, LOGX(6e7), y, C.ink2, 2);
      for (let k = -3; k <= 7; k++) {
        const x = LOGX(Math.pow(10, k)); line(x, y - 8, x, y + 8, C.ink2, 2);
        text(fmt(Math.pow(10, k), k < 0 ? -k : 0), x, y + 30, C.ink2, F.SN(15));
      }
      grp(fade(t, cue('a4', 1), 0.4), () => {
        const x = LOGX(3e7); dot(x, y, 9, C.star);
        text('משגר כבד', x - 6, y - 118, C.star, F.UI(22, 700), 'right'); text('עשרות מיליונים', x - 6, y - 90, C.text, F.UI(18, 600), 'right');
      });
      grp(fade(t, cue('a4', 2), 0.4), () => {
        const x = LOGX(0.001); dot(x, y, 9, C.a);
        text('מנוע שמסובב לוויין', x - 10, y - 118, C.a, F.UI(22, 700), 'left'); text('אלפיות ניוטון', x - 10, y - 90, C.text, F.UI(18, 600), 'left');
      });
      // a5: ten steps of ten
      const ts = cue('a5', 0);
      for (let k = 0; k < 10; k++) {
        const p = smooth(t, ts + k * 0.16, 0.35); if (p <= 0) continue;
        const xa = LOGX(Math.pow(10, k - 3)), xb = LOGX(Math.pow(10, k - 2));
        curveArrow(xa + 6, y - 14, xb - 6, y - 14, -26, p, hx(C.star, 'cc'), 2.2);
        grp(fade(t, ts + k * 0.16 + 0.3, 0.2), () => text('×10', (xa + xb) / 2, y - 52, C.star, F.SN(14)));
      }
    });
    grp(fade(t, cue('a5', 1), 0.4), () => text('אין מנוע אחד שעושה הכול', 820, 520, C.text, F.UI(30, 700)));
    grp(fade(t, cue('a5', 2), 0.4), () => {
      hammerIcon(380, 520, 0.9); watchIcon(450, 524, 0.9); crossMark(415, 470, 1.1, C.d);
    });
  });
  // a6: big and small, one principle
  grp(window01(t, t6, tEnd, 0.5, 0.5), () => {
    const tc = cue('a6', 0);
    exhaust(t, { t0: tc - 1.5, rate: 90, speed: 420, life: 0.8, ang: Math.PI, spread: 0.3, origin: () => [770, 380], r: 4, seed: 4 });
    rocket(780, 380, 1.05, Math.PI / 2, { flame: 1, t: t });
    text('משגר', 900, 470, C.text, F.UI(24, 700));
    exhaust(t, { t0: tc - 1.5, rate: 26, speed: 110, life: 0.5, ang: Math.PI / 2, spread: 0.2, origin: () => [300, 414], r: 2.2, seed: 5 });
    satBox(300, 380, 0.7);
    ctx.save(); ctx.fillStyle = '#5d6678'; ctx.fillRect(294, 406, 12, 8); ctx.restore();
    text('לוויין', 300, 470, C.text, F.UI(24, 700));
    grp(fade(t, cue('a6', 1), 0.5), () => text('אותו עיקרון', 640, 220, C.star, F.DISP(76)));
  });
}

/* ------------------------------------------------------------------ B · Newton's third law */
const BX = 720, BY = 330;      // the astronaut's centre; the ball leaves her hand at BX - 64
function sceneB(t) {
  const t0 = S('b1') - 0.2, tFly = cue('b4', 2), tSwap = cue('b5', 3) - 0.3;
  grp(window01(t, t0, tSwap + 0.6, 0.5, 0.6), () => {
    const drift = t > tFly ? 16 * (t - tFly) : 0, x = BX + drift, bob = 4 * Math.sin(0.9 * t), y = BY + bob;
    const holding = t < tFly;
    platform(x, y + 84, 150);
    astronaut(x, y, 1.5, -0.1, t > cue('b2', 0) - 0.2 && t < tFly + 0.5);
    // the sack with the balls that are left
    ctx.save(); rrect(x + 28, y + 4, 44, 44, 14); ctx.fillStyle = rgba(C.panel3, 0.9); ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    for (let k = 0; k < 4; k++) dot(x + 40 + (k % 2) * 20, y + 16 + Math.floor(k / 2) * 20, 8, BCOL);
    line(x + 50, y + 4, x + 28, y - 22, C.ink2, 2);
    // the ball: in her hand, then flying back
    if (t > cue('b2', 0) - 0.2) {
      const bx = holding ? BX - 64 : BX - 64 - 230 * (t - tFly), by = BY - 14 + (holding ? bob : 0);
      if (bx > -30) { dot(bx, by, 13, BCOL); dot(bx - 3, by - 4, 4, hx(C.starHot, '99')); }
      // the two forces of the throw, drawn at the moment of the push
      grp(window01(t, cue('b2', 1) - 0.1, tFly + 0.3, 0.3, 0.5), () => {
        arrowP(BX - 84, BY - 14, BX - 230, BY - 14, smooth(t, cue('b2', 1) - 0.1, 0.5), BCOL, 5);
        text('כוח על הכדור', BX - 160, BY - 50, BCOL, F.UI(22, 700));
      });
      grp(window01(t, cue('b3', 1) - 0.1, tFly + 0.3, 0.3, 0.5), () => {
        arrowP(BX + 82, BY - 14, BX + 228, BY - 14, smooth(t, cue('b3', 1) - 0.1, 0.5), LCOL, 5);
        text('כוח עליה', BX + 160, BY - 50, LCOL, F.UI(22, 700));
        grp(fade(t, cue('b3', 2), 0.3), () => tagPad('שווה בגודלו, הפוך בכיוונו', BX, BY - 140, C.star, F.UI(24, 700)));
        grp(fade(t, cue('b3', 3), 0.3), () => text('קדימה', BX + 270, BY - 14, LCOL, F.UI(22, 700), 'left'));
      });
      // b4: two bodies, two forces that do not cancel
      grp(window01(t, cue('b4', 0), tFly + 0.2, 0.3, 0.4), () => {
        circle(BX - 64, BY - 14, 34, hx(BCOL, 'aa'), 2, [6, 6]); circle(BX + 6, BY + 18, 104, hx(LCOL, 'aa'), 2, [6, 6]);
        text('גוף 1', BX - 64, BY + 36, BCOL, F.UI(20, 700)); text('גוף 2', BX + 6, BY + 146, LCOL, F.UI(20, 700));
      });
      grp(window01(t, cue('b4', 1), tSwap, 0.3, 0.4), () => tagPad('לא מבטלים זה את זה', 640, 120, C.star, F.UI(24, 700)));
      grp(fade(t, cue('b4', 3), 0.4), () => {
        arrow(x + 90, y + 40, x + 170, y + 40, LCOL, 3.5); text('נעה קדימה', x + 130, y + 68, LCOL, F.UI(18, 700));
      });
    }
    // b5: no air, no wall
    grp(fade(t, cue('b5', 0) - 0.1, 0.3), () => {
      [['אוויר', 900, cue('b5', 0)], ['קיר', 1080, cue('b5', 1)]].forEach(([s, cx, tc]) => grp(fade(t, tc, 0.3), () => {
        const c = chip(s, cx, 200, C.text, 'center'); crossMark(c.x - 20, 200, 0.9, C.d);
      }));
    });
    grp(fade(t, cue('b5', 2), 0.4), () => text('היא נשענה על הכדור עצמו', 640, 540, C.star, F.UI(32, 700)));
  });
  // b5-b6: the rocket does the same with gas; air only gets in the way
  grp(window01(t, tSwap, S('T3') + 0.4, 0.6, 0.5), () => {
    const nx = 520, ny = 330, s = 1.15, inAir = fade(t, cue('b6', 0) - 0.4, 0.6);
    // air: still dots, sliding back past the rocket
    grp(inAir * 0.8, () => { const rnd = prng(77); for (let k = 0; k < 90; k++) { const ax = ((rnd() * 1400 - 120 * (t - S('b6'))) % 1400 + 1400) % 1400 - 60, ay = 150 + rnd() * 380; dot(ax, ay, 1.8, hx(C.ice, '66')); } });
    exhaust(t, { t0: tSwap - 1, rate: 110, speed: 520, life: 0.85, ang: Math.PI, spread: 0.28, origin: () => [nx - 14, ny], r: 3.6, seed: 9 });
    rocket(nx, ny, s, Math.PI / 2, { flame: 1, t: t });
    grp(fade(t, tSwap + 0.6, 0.4), () => {
      arrow(nx + 250, ny, nx + 380, ny, LCOL, 5); text('דחיפה', nx + 315, ny - 30, LCOL, F.UI(24, 700));
      text('הגז נדחף לאחור, ודוחף את המנוע קדימה', 640, 150, C.text, F.UI(28, 700));
    });
    grp(fade(t, cue('b6', 0), 0.4), () => {
      arrow(nx + 360, ny + 54, nx + 270, ny + 54, C.d, 4); text('גרר', nx + 315, ny + 84, C.d, F.UI(22, 700));
    });
    grp(fade(t, cue('b6', 1), 0.4), () => {
      [[-1, 0.55], [1, 0.55]].forEach(([sg]) => { arrow(nx - 44, ny + sg * 62, nx - 6, ny + sg * 22, C.d, 3); });
      text('לחץ האוויר על פתח היציאה', nx - 30, ny + 112, C.d, F.UI(22, 700));
    });
  });
}

/* ------------------------------------------------------------------ C · momentum */
function sceneC(t) {
  const t0 = S('c1') - 0.2, tEnd = S('T4') + 0.4, t3 = cue('c3', 0) - 0.3;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // c1: momentum = mass × speed
    grp(fade(t, cue('c1', 1), 0.4), () => {
      term('תנע', 900, 120, C.star, 54, 1, smooth(t, cue('c1', 1), 0.8));
      grp(fade(t, cue('c1', 2), 0.4), () => bigFormula(['p', '=', 'm', '·', 'v'], 560, 128, 56, C.text, 'center', { 2: { col: C.c }, 4: { col: C.a } }));
    });
    // c2: before 0, after 0: two equal and opposite momenta
    grp(window01(t, cue('c2', 0) - 0.1, t3 + 0.4, 0.4, 0.5), () => {
      const y = 330;
      text('לפני הזריקה: התנע הכולל = 0', 640, 226, C.ink2, F.UI(24, 700));
      line(640, y - 50, 640, y + 50, C.ink2, 2, [5, 5]);
      grp(fade(t, cue('c2', 1), 0.4), () => chip('אין כוח מבחוץ', 1040, 226, C.text, 'center'));
      const p = smooth(t, cue('c2', 2), 1.0);
      if (p > 0) {
        ctx.save(); rrect(640 - 260 * p, y - 40, 260 * p, 30, 6); ctx.fillStyle = hx(BCOL, 'cc'); ctx.fill(); ctx.restore();
        ctx.save(); rrect(640, y + 10, 260 * p, 30, 6); ctx.fillStyle = hx(LCOL, 'cc'); ctx.fill(); ctx.restore();
        grp(fade(t, cue('c2', 2) + 0.7, 0.3), () => {
          dot(640 - 260 - 26, y - 25, 12, BCOL); text('הכדור, לאחור', 640 - 130, y - 64, BCOL, F.UI(20, 700));
          astronaut(640 + 260 + 34, y + 25, 0.5, 0, false); text('האסטרונאוטית, קדימה', 640 + 130, y + 66, LCOL, F.UI(20, 700));
        });
      }
      grp(fade(t, cue('c2', 3), 0.4), () => tagPad('שווים באורכם: הסך עדיין 0', 640, 430, C.star, F.UI(24, 700)));
    });
    // c3: the numbers
    grp(fade(t, t3, 0.5), () => {
      // maths reads left to right: the symbols on the left, the numbers continue on the right
      bigFormula(['Δ', 'v', '≈', ['/', ['m', '·', 'u'], ['M']]], 430, 300, 58, C.text, 'center');
      grp(fade(t, cue('c3', 1), 0.4), () => {
        bigFormula(['=', ['/', ['5', '·', '10'], ['150']], '≈', '0.33'], 800, 300, 58, C.text, 'center');
        text('כשליש מטר בשנייה', 830, 380, C.star, F.UI(24, 700));
      });
      grp(fade(t, cue('c3', 0), 0.4), () => {
        [['כדור של 5 ק״ג', 1010], ['ב-10 מטר בשנייה', 700], ['אסטרונאוטית של 150 ק״ג', 360]].forEach(([s0, x], i) => grp(fade(t, cue('c3', 0) + 0.3 * i, 0.3), () => chip(s0, x, 214, C.ink2, 'center')));
      });
    });
    // c4: ten throws, the last adds the most (to scale: 5 kg balls at 10 m/s, 150 kg at the start)
    grp(fade(t, cue('c4', 0), 0.5), () => {
      const x0 = 300, y0 = 572, bw = 34, gap = 14;
      text('כמה מהירות הוסיפה כל זריקה', 530, 420, C.ink2, F.UI(22, 700));
      for (let k = 0; k < 10; k++) {
        const dv = 50 / (150 - 5 * (k + 1)), h = 220 * dv * smooth(t, cue('c4', 0) + 0.1 * k, 0.4), x = x0 + k * (bw + gap);
        const hl = (k === 0 || k === 9) && t > cue('c4', 1);
        ctx.save(); rrect(x, y0 - h, bw, h, 4); ctx.fillStyle = hl ? C.star : hx(LCOL, 'aa'); ctx.fill(); ctx.restore();
      }
      text('1', x0 + bw / 2, y0 + 18, C.ink2, F.SN(15)); text('10', x0 + 9 * (bw + gap) + bw / 2, y0 + 18, C.ink2, F.SN(15));
      grp(fade(t, cue('c4', 1), 0.3), () => {
        text('הראשונה', x0 + bw / 2, y0 - 96, C.star, F.UI(18, 700)); text('האחרונה', x0 + 9 * (bw + gap) + bw / 2, y0 - 130, C.star, F.UI(18, 700));
      });
      grp(fade(t, cue('c4', 2), 0.3), () => text('אותו תנע בכל זריקה', 980, 500, C.text, F.UI(22, 700)));
      grp(fade(t, cue('c4', 3), 0.3), () => text('אבל פחות כדורים בשק: היא קלה יותר', 980, 536, C.text, F.UI(20, 600)));
      grp(fade(t, cue('c5', 0) - 0.2, 0.4), () => chip('נושא 4 · משוואת הרקטה', 980, 586, C.star, 'center'));
    });
  });
}

/* ------------------------------------------------------------------ D · thrust */
const KN = { x: 110, y: 160, w: 520, h: 400 };
function sceneD(t) {
  const t0 = S('d1') - 0.2, tEnd = S('T5') + 0.4, tPlot = cue('d4', 0) - 0.5;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // d1-d3: the stream of gas and the formula
    grp(window01(t, t0, tPlot + 0.4, 0.5, 0.5), () => {
      const nx = 760, ny = 200, s = 0.85;
      exhaust(t, { t0: t0 - 1, rate: 120, speed: 480, life: 0.95, ang: Math.PI, spread: 0.22, origin: () => [nx - 12, ny], r: 3.2, seed: 13 });
      rocket(nx, ny, s, Math.PI / 2, { flame: 1, t: t });
      grp(fade(t, cue('d1', 1), 0.4), () => text('זרם רציף של גז', 470, 130, BCOL, F.UI(24, 700)));
      grp(fade(t, cue('d1', 2), 0.4), () => { arrow(nx + 190, ny, nx + 320, ny, C.star, 5); term('דחף', nx + 255, ny - 44, C.star, 40, 1, smooth(t, cue('d1', 2), 0.6)); });
      grp(fade(t, cue('d2', 1), 0.4), () => {
        line(560, ny - 46, 560, ny + 46, C.a, 2.5, [6, 5]);
        text('זרימת מסה: ק״ג בשנייה', 560, ny + 74, C.a, F.UI(22, 700));
      });
      grp(fade(t, cue('d2', 3), 0.4), () => {
        arrowP(500, ny + 112, 260, ny + 112, smooth(t, cue('d2', 3), 0.6), BCOL, 3.5);
        text('מהירות הפליטה', 380, ny + 142, BCOL, F.UI(22, 700));
      });
      grp(fade(t, S('d3'), 0.5), () => {
        const hl = { 0: { col: C.star } };
        if (t > cue('d3', 0)) hl[2] = { box: C.a };
        if (t > cue('d3', 1)) hl[4] = { box: BCOL };
        bigFormula(['F', '=', 'ṁ', '·', 'v', '_e'], 640, 470, 84, C.text, 'center', hl);
      });
    });
    // d4-d7: three engines on one plot
    grp(fade(t, tPlot, 0.6), () => {
      bigFormula(['F', '=', 'ṁ', '·', 'v', '_e'], 640, 92, 44, C.text, 'center', { 0: { col: C.star }, 2: { col: C.a }, 4: { col: BCOL }, 5: { col: BCOL } });
      const P = plotBox(KN.x, KN.y, KN.w, KN.h, { x0: 1, x1: 100, y0: 1e-6, y1: 3e3, xlog: true, ylog: true });
      P.frame();
      [1, 10, 100].forEach((v) => { line(P.X(v), KN.y + KN.h, P.X(v), KN.y + KN.h + 6, C.ink2, 1.5); text(String(v), P.X(v), KN.y + KN.h + 22, C.ink2, F.SN(15)); });
      text('מהירות הפליטה (ק״מ בשנייה)', KN.x + KN.w / 2, KN.y + KN.h + 50, BCOL, F.UI(18, 700));
      [[1e-6, '1 מ״ג'], [1e-3, '1 גרם'], [1, '1 ק״ג'], [1e3, '1 טון']].forEach(([v, s]) => { line(KN.x - 6, P.Y(v), KN.x, P.Y(v), C.ink2, 1.5); text(s, KN.x - 10, P.Y(v), C.ink2, F.UI(14, 600), 'right'); });
      text('גז בשנייה', KN.x + 10, KN.y - 18, C.a, F.UI(18, 700), 'left');
      // lines of equal thrust
      [[0.1, '0.1 ניוטון'], [1, '1 ניוטון'], [1e6, 'מיליון ניוטון']].forEach(([F0, lab], i) => {
        const hot = F0 === 1 && t > cue('d7', 0) - 0.2;
        P.curve((v) => F0 / (v * 1000), 1, 100, 60, hot ? C.star : hx(C.ink2, '88'), hot ? 3 : 1.6, [6, 6]);
        const vx = F0 === 1e6 ? 30 : 12; text(lab, P.X(vx), P.Y(F0 / (vx * 1000)) - 16, hot ? C.star : C.muted, F.UI(14, 600));
      });
      const pts = [[3, 300, C.star, cue('d4', 0), 'משגר'], [2, 5e-4, C.c, cue('d5', 0), 'מנוע קטן'], [30, 3e-6, C.e, cue('d6', 0), 'מנוע יונים']];
      pts.forEach(([v, m, col, tc, lab], i) => popAt(pop(t, tc, 0.4), P.X(v), P.Y(m), () => { dot(P.X(v), P.Y(m), 9, col); if (i === 2) text(lab, P.X(v) - 16, P.Y(m) + 1, col, F.UI(18, 700), 'right'); else text(lab, P.X(v) + 14, P.Y(m) - 18, col, F.UI(18, 700), 'left'); }));
      // d7: the same thrust from much slow gas or a little fast gas
      grp(fade(t, cue('d7', 0) - 0.2, 0.4), () => {
        const u = 0.5 + 0.5 * Math.sin(1.3 * (t - cue('d7', 0)) - Math.PI / 2), v = Math.pow(10, 0.15 + 1.7 * u), m = 1 / (v * 1000);
        dot(P.X(v), P.Y(m), 8, C.star); circle(P.X(v), P.Y(m), 14, hx(C.star, '88'), 2);
        grp(fade(t, cue('d7', 0), 0.3), () => text('הרבה גז איטי', P.X(1.6), P.Y(1 / 1600) + 30, C.star, F.UI(17, 700), 'left'));
        grp(fade(t, cue('d7', 1), 0.3), () => text('מעט גז מהיר', P.X(45), P.Y(1 / 45000) - 30, C.star, F.UI(17, 700)));
      });
    });
    // the readouts of the three engines
    const cards = [
      [cue('d4', 0), 'מנוע של משגר', '300 ק״ג בשנייה · 3 ק״מ בשנייה', '≈ 900,000 ניוטון', C.star, cue('d4', 2), null],
      [cue('d5', 0), 'מנוע קטן של לוויין', 'חצי גרם בשנייה', '≈ 1 ניוטון', C.c, cue('d5', 1), 'apple'],
      [cue('d6', 0), 'מנוע יונים', '3 מיליגרם בשנייה · 30 ק״מ בשנייה', 'פחות מ-0.1 ניוטון', C.e, cue('d6', 2), 'sheets']];
    cards.forEach(([tc, name, flow, F0, col, tf, icon], i) => grp(fade(t, tc, 0.4), () => {
      const x = 700, y = 160 + i * 140, w = 520, h = 118;
      card(x, y, w, h, hx(col, '88'));
      text(name, x + w - 22, y + 30, col, F.UI(24, 700), 'right');
      text(flow, x + w - 22, y + 66, C.ink2, F.UI(19, 600), 'right');
      grp(fade(t, tf, 0.4), () => {
        text(F0, x + w - 22, y + 98, C.text, F.UI(22, 700), 'right');
        if (icon === 'apple') { appleIcon(x + 70, y + 64, 22); text('כמו תפוח', x + 70, y + 102, C.muted, F.UI(15, 600)); }
        if (icon === 'sheets') { sheetsIcon(x + 70, y + 58, 1); text('כמו שני דפים', x + 70, y + 102, C.muted, F.UI(15, 600)); }
      });
    }));
    grp(fade(t, cue('d7', 2), 0.4), () => chip('מה עדיף? · נושא 2: הדחף הסגולי', 960, 596, C.star, 'center'));
  });
}

/* ------------------------------------------------------------------ E · impulse */
const IROWS = [['400 ניוטון', '100 שניות', 'e3', 1, 2], ['ניוטון אחד', 'יותר מ-11 שעות', 'e4', 0, 1], ['מנוע יונים', 'כחמישה ימים', 'e4', 2, null]];
function sceneE(t) {
  const t0 = S('e1') - 0.2, tEnd = S('T6') + 0.4, t5 = S('e5') - 0.3;
  grp(window01(t, t0, tEnd, 0.5, 0.5), () => {
    // e1: thrust is a force; the time is missing
    grp(window01(t, t0, S('e2') + 0.2, 0.4, 0.5), () => {
      term('דחף = כוח', 640, 170, C.star, 64, 1, smooth(t, cue('e1', 0), 0.7));
      grp(fade(t, cue('e1', 1), 0.4), () => text('כמה מהירות נקבל בסוף?', 640, 290, C.text, F.UI(32, 700)));
      grp(fade(t, cue('e1', 2), 0.4), () => { clockIcon(640, 400, 34, C.a, t - cue('e1', 2)); text('זמן', 640, 462, C.a, F.UI(24, 700)); });
    });
    // e2: impulse and the speed change
    grp(fade(t, S('e2') - 0.1, 0.5), () => {
      grp(fade(t, cue('e2', 1), 0.4), () => {
        bigFormula(['I', '=', 'F', '·', 't'], 900, 120, 52, C.text, 'center', { 0: { col: C.star } });
        term('מתקף', 900, 190, C.star, 30, 1, smooth(t, cue('e2', 1), 0.6));
      });
      grp(fade(t, cue('e2', 2), 0.4), () => {
        bigFormula(['Δ', 'v', '≈', ['/', ['I'], ['m']]], 400, 120, 52, C.text, 'center');
        text('שינוי המהירות', 400, 190, C.ink2, F.UI(22, 700));
      });
    });
    // e3-e4: the same impulse from three engines, a one-tonne satellite, 40 m/s
    grp(window01(t, S('e3') - 0.2, t5 + 0.5, 0.4, 0.5), () => {
      chip('לוויין של טון · 40 מטר בשנייה', 640, 252, C.text, 'center');
      IROWS.forEach(([eng, dur, rid, cs, ce], i) => {
        const y = 320 + i * 76, ts = cue(rid, cs) + (i === 0 ? 0.3 : 0.2), te = ce === null ? ts + 2.2 : cue(rid, ce);
        grp(fade(t, ts - 0.3, 0.3), () => {
          text(eng, 1180, y, C.text, F.UI(24, 700), 'right');
          const x0 = 980, L = 560, p = smooth(t, ts, Math.max(0.6, te - ts));
          ctx.save(); rrect(x0 - L, y - 15, L, 30, 8); ctx.fillStyle = hx(C.panel, 'cc'); ctx.fill(); ctx.strokeStyle = C.line; ctx.stroke(); ctx.restore();
          if (p > 0) { ctx.save(); rrect(x0 - L * p, y - 15, L * p, 30, 8); ctx.fillStyle = hx(C.star, 'cc'); ctx.fill(); ctx.restore(); }
          text(fmt(40 * p) + ' מ׳/ש׳', x0 - L * p - 10, y + 1, C.star, F.UI(18, 700), 'right');
          grp(fade(t, te - 0.1, 0.3), () => text(dur, 300, y, C.a, F.UI(24, 700), 'right'));
        });
      });
      grp(fade(t, cue('e4', 2) + 2.4, 0.4), () => tagPad('לשלושתם אותו מתקף: 40,000 ניוטון כפול שנייה', 640, 560, C.star, F.UI(22, 700)));
    });
    // e5: space has time; a weak engine suits a satellite, not a launcher
    grp(window01(t, t5, cue('e6', 0) - 0.1, 0.5, 0.5), () => {
      grp(fade(t, cue('e5', 1), 0.3), () => chip('אין חיכוך', 1010, 270, C.text, 'center'));
      grp(fade(t, cue('e5', 2), 0.3), () => {
        chip('כל ניוטון-שנייה מצטבר', 640, 270, C.text, 'center');
      });
      grp(fade(t, cue('e5', 3), 0.4), () => {
        card(680, 340, 470, 150, hx(C.ok, '88'));
        satBox(1060, 415, 0.5); checkMark(760, 415, 2, C.ok);
        text('לוויין', 920, 400, C.text, F.UI(28, 700)); text('יש לו זמן', 920, 440, C.ink2, F.UI(20, 600));
      });
      grp(fade(t, cue('e5', 4), 0.4), () => {
        card(130, 340, 470, 150, hx(C.d, '88'));
        rocket(520, 462, 0.5, 0, { flame: 0.7, t: t }); crossMark(210, 415, 2, C.d);
        text('משגר', 370, 392, C.text, F.UI(28, 700)); text('חייב לגבור על הכבידה', 370, 430, C.ink2, F.UI(20, 600)); text('מהשנייה הראשונה', 370, 458, C.ink2, F.UI(20, 600));
      });
    });
    // e6: the engineering view
    grp(fade(t, cue('e6', 0) - 0.1, 0.5), () => {
      kicker('מבט הנדסי', 900, 276, C.c);
      grp(fade(t, cue('e6', 1), 0.4), () => {
        tankIcon(1150, 350, 1); text('המתקף הכולל', 1110, 336, C.star, F.UI(26, 700), 'right'); text('קובע כמה דלק לשאת', 1110, 370, C.text, F.UI(22, 600), 'right');
      });
      grp(fade(t, cue('e6', 2), 0.4), () => {
        clockIcon(1150, 460, 22, C.a, t - cue('e6', 2)); text('הדחף', 1110, 446, C.a, F.UI(26, 700), 'right'); text('קובע כמה זמן נמשכת כל הדלקה', 1110, 480, C.text, F.UI(22, 600), 'right');
      });
    });
    // e7: a weak engine's manoeuvre spans several orbits
    grp(fade(t, S('e7') - 0.2, 0.5), () => {
      const cx = 330, cy = 430;
      earth(cx, cy, 52);
      circle(cx, cy, 110, hx(C.ink2, '55'), 1.5);
      grp(fade(t, cue('e7', 0), 0.3), () => { const c = chip('דחיפה רגעית', 330, 248, C.text, 'center'); crossMark(c.x - 20, 248, 0.9, C.d); });
      const p = smooth(t, cue('e7', 1) - 0.3, 2.4), turns = 3 * p;
      if (p > 0) {
        ctx.save(); ctx.strokeStyle = BCOL; ctx.lineWidth = 3.5; ctx.lineCap = 'round'; ctx.beginPath();
        const n = Math.max(2, Math.round(160 * p));
        for (let k = 0; k <= n; k++) { const a = -Math.PI / 2 + 2 * Math.PI * turns * k / n, r = 110 + 40 * (turns * k / n) / 3; const px = cx + r * Math.cos(a), py = cy + r * Math.sin(a); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
        ctx.stroke(); ctx.restore();
        const a = -Math.PI / 2 + 2 * Math.PI * turns, r = 110 + 40 * turns / 3; satBox(cx + r * Math.cos(a), cy + r * Math.sin(a), 0.22);
      }
      grp(fade(t, cue('e7', 1) + 0.6, 0.4), () => text('תמרון של כמה הקפות', 330, 590, BCOL, F.UI(22, 700)));
    });
  });
}

/* ------------------------------------------------------------------ F · three takeaways and the closing card */
function sceneF(t) {
  const items = [
    (x, y) => { itemText('רקטה זורקת מסה לאחור, והמסה דוחפת אותה קדימה', x, y - 16, C.text, 30); itemText('לכן היא עובדת בריק, ואפילו טוב יותר', x, y + 26, C.ink2, 24); },
    (x, y) => { itemText('הדחף = זרימת המסה × מהירות הפליטה', x, y - 16, C.text, 30); bigFormula(['F', '=', 'ṁ', '·', 'v', '_e'], x, y + 34, 34, C.star, 'right'); },
    (x, y) => { itemText('המתקף, הדחף × הזמן, קובע את שינוי המהירות', x, y - 16, C.text, 30); itemText('מנוע חלש לאורך זמן נותן כמו מנוע חזק לזמן קצר', x, y + 26, C.ink2, 24); },
  ];
  takeaways(t, S('f1'), S('f5') + 0.2, items, [cue('f2', 0), cue('f3', 0), cue('f4', 0)]);
  closingCard(t, S('f5') - 0.1, 1e9, cue('f5', 0), cue('f5', 1));
}

window.VIDEO = makeVideo({
  init() {
    TAGS.push([S('b1'), S('T3'), ['איור להמחשה', 'המהירויות לא בקנה מידה'], null]);
    TAGS.push([cue('e4', 0), S('e5'), ['הזמן מואץ'], null]);
  },
  scenes(t) {
    if (t < S('a1') + 0.2) sceneS(t);
    if (t > S('a1') - 0.3 && t < S('T2') + 0.4) sceneA(t);
    if (t > S('b1') - 0.3 && t < S('T3') + 0.4) sceneB(t);
    if (t > S('c1') - 0.3 && t < S('T4') + 0.4) sceneC(t);
    if (t > S('d1') - 0.3 && t < S('T5') + 0.4) sceneD(t);
    if (t > S('e1') - 0.3 && t < S('T6') + 0.4) sceneE(t);
    if (t > S('f1') - 0.3) sceneF(t);
  },
});
