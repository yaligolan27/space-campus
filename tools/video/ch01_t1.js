/* Apollo chapter 1, topic 1 summary video, "Vectors and kinematics" (2026-12-08): the scenes, in English and Hebrew.
   Narration rows and cue words: tools/video/ch01_t1_script.py.
   Timeline: courses/apollo/chapters/01-orbital-mechanics/videos/t1/timeline.<lang>.json. Loaded after core.js and ch01_kit.js.
   Scenes: S title · A scalars and vectors · B adding vectors, subtracting, components · C velocity · D acceleration, also of a
   change of direction · E three things to take away, and the question that leads to topic 2.
   Numbers follow topic 1: 800 km/h north + 300 km/h east = 854 km/h, 20.6 degrees east of north; the station at 7.66 km/s
   (27,600 km/h; Tel Aviv to Eilat, about 280 km, in about 37 s); 0 to 100 km/h in 10 s = 2.8 m/s^2; 8.64 against 9.8 m/s^2. */
'use strict';
Object.assign(DICT, {
  'CHAPTER 1 · TOPIC 1 · SUMMARY': 'פרק 1 · נושא 1 · סיכום', 'Vectors and kinematics': 'וקטורים וקינמטיקה',
  'How do we describe motion, before asking what causes it?': 'איך מתארים תנועה, עוד לפני ששואלים מה גורם לה?',
  'you': 'אתם', '400 km': '400 ק״מ', 'N': 'צ', 'SCALAR': 'סקלר', 'a number alone': 'מספר לבדו', 'VECTOR': 'וקטור',
  'a number with a direction': 'מספר עם כיוון', '12 s': '12 ש׳', '80 kg': '80 ק״ג', 'position': 'מיקום', 'velocity': 'מהירות',
  'acceleration': 'תאוצה', 'force': 'כוח', 'size = length': 'גודל = אורך', 'direction': 'כיוון',
  '800 km/h': '800 קמ״ש', '300 km/h': '300 קמ״ש', '854 km/h': '854 קמ״ש', 'wind': 'רוח', 'wind behind': 'רוח מאחור',
  'wind ahead': 'רוח מקדימה', '1,100 km/h': '1,100 קמ״ש', '500 km/h': '500 קמ״ש', 'same arrow': 'אותו חץ',
  'station speed': 'גודל המהירות של התחנה', '7.66 km/s': '7.66 ק״מ/ש׳', '≈ 27,600 km/h': '≈ 27,600 קמ״ש',
  'Tel Aviv': 'תל אביב', 'Eilat': 'אילת', 'about 280 km': 'כ-280 ק״מ', 'in a straight line': 'בקו ישר',
  'ACCELERATION': 'תאוצה', 'speed': 'גודל המהירות', 'time': 'זמן', '+2.8 m/s every second': 'עוד 2.8 מ׳/ש׳ בכל שנייה',
  'same length': 'אותו אורך', 'toward the centre': 'אל המרכז', 'station': 'תחנת החלל', 'falling stone': 'אבן נופלת',
  '8.64 m/s²': '8.64 מ׳/ש²', '9.8 m/s²': '9.8 מ׳/ש²',
  'Scalar: a number. Vector: size and direction.': 'סקלר: מספר. וקטור: גודל וכיוון.', 'add tail to head': 'מחברים זנב אל ראש',
  'Turning is accelerating too': 'גם פנייה היא תאוצה', 'toward the centre of the circle': 'אל מרכז המעגל',
  "Forces and Newton's laws": 'כוחות וחוקי ניוטון'
});
const COL_R = C.a, COL_V = C.c, COL_A = C.d, COL_W = C.b;   // position, velocity, acceleration, the wind

/* ------------------------------------------------------------------ scene A: scalars and vectors */
const YOU = [640, 340], RING = 190, TH60 = 60 * D2R;
function ringDiagram(t) {
  const [cx, cy] = YOU, a1 = cue('a1', 0), a3d = cue('a3', 0), a3r = cue('a3', 1);
  // the ring of every place 400 km away
  const ringA = 1 - 0.75 * fade(t, a3r, 0.6), ringP = smooth(t, a1, 1.0);
  grp(ringA, () => {
    if (ringP > 0) { ctx.save(); ctx.strokeStyle = hx(C.a, 'cc'); ctx.lineWidth = 2.5; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.arc(cx, cy, RING, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * ringP); ctx.stroke(); ctx.restore(); }
    const pd = smooth(t, a1 + 0.5, 0.6), th = 235 * D2R, E1 = polar(cx, cy, RING, th);
    dim(cx, cy, E1[0], E1[1], pd, T('400 km'), (cx + E1[0]) / 2 - 24, (cy + E1[1]) / 2 + 24, 'center', F.SN(26));
  });
  // the satellite could be anywhere on it
  const spin = 0.12 * Math.max(0, t - cue('a2', 0));
  grp(fadeOut(t, a3r, 0.5), () => {
    for (let i = 0; i < 8; i++) {
      const p = pop(t, cue('a2', 0) + i * 0.13, 0.4), P = polar(cx, cy, RING, i * Math.PI / 4 + 0.35 + spin);
      popAt(p, P[0], P[1], () => { saticon(P[0], P[1], 0.9, 0, C.muted); text('?', P[0], P[1] - 26, C.muted, F.UI(22, 700)); });
    }
  });
  // north, 60 degrees, and the one arrow
  grp(fade(t, a3d, 0.4), () => {
    line(cx, cy, cx, cy - RING - 46, C.ink2, 1.5, [5, 6]);
    text(T('N'), cx, cy - RING - 64, C.text, F.UI(24, 700));
    angleArc(cx, cy, 64, 0, TH60, C.star, smooth(t, a3d + 0.3, 0.6));
    grp(fade(t, a3d + 0.7, 0.3), () => { const L = polar(cx, cy, 92, TH60 / 2); text('60°', L[0], L[1], C.star, F.SN(26)); });
  });
  const pa = smooth(t, a3r, 0.7), S60 = polar(cx, cy, RING, TH60);
  arrowP(cx, cy, S60[0], S60[1], pa, C.star, 4);
  grp(fade(t, a3r + 0.4, 0.4), () => sat(S60[0], S60[1], 1));
  // you, at the centre
  dot(cx, cy, 7, C.text); text(T('you'), cx, cy + 28, C.text, F.UI(22, 700));
}
function panels(t) {
  const w = 440, h = 330, y0 = 140, xs = RX(150, w), xv = RX(690, w);
  // scalars: a number alone
  grp(fade(t, cue('a4', 0), 0.4), () => {
    card(xs, y0, w, h, null, 'cc'); kicker(T('SCALAR'), xs + w / 2, y0 + 44, C.a); text(T('a number alone'), xs + w / 2, y0 + 84, C.ink2, F.UI(24, 600));
    [['12 s', 1], ['80 kg', 2], ['20 °C', 3]].forEach(([s, k], i) => {
      const p = pop(t, cue('a4', k), 0.4), y = y0 + 148 + i * 66;
      popAt(p, xs + w / 2, y, () => numChip(T(s), xs + w / 2, y, C.text));
    });
  });
  // vectors: a number with a direction
  grp(fade(t, cue('a5', 0), 0.4), () => {
    card(xv, y0, w, h, null, 'cc'); kicker(T('VECTOR'), xv + w / 2, y0 + 44, C.star); text(T('a number with a direction'), xv + w / 2, y0 + 84, C.ink2, F.UI(24, 600));
    const cells = [['position', COL_R, 1, -0.6, 1], ['velocity', COL_V, 2, 0, 1], ['acceleration', COL_A, 3, 0.9, 0.55], ['force', COL_W, 3, -1.3, 0.55]];
    cells.forEach(([s, col, k, ang, op], i) => {
      const cx = xv + 115 + (i % 2) * 210, cy = y0 + 170 + Math.floor(i / 2) * 110, L = 56;
      const ux = Math.cos(ang), uy = Math.sin(ang), p = smooth(t, cue('a5', k) + (i === 3 ? 0.25 : 0), 0.5);
      grp(op * Math.min(1, p * 3), () => {
        arrowP(cx - ux * L / 2, cy - uy * L / 2 - 8, cx + ux * L / 2, cy + uy * L / 2 - 8, p, col, 3.5);
        text(T(s), cx, cy + 40, col, F.UI(22, 700));
      });
    });
  });
}
function bigArrow(t) {
  const x1 = 430, y1 = 430, x2 = 850, y2 = 250, p = smooth(t, S('a6') + 0.1, 0.7);
  arrowP(x1, y1, x2, y2, p, C.star, 5);
  const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len, nx = uy, ny = -ux;   // normal: up and to the left
  const off = -30, pd = smooth(t, cue('a6', 0), 0.7);   // the dimension below the arrow, its label further below
  dim(x1 + nx * off, y1 + ny * off, x2 + nx * off, y2 + ny * off, pd, T('size = length'), (x1 + x2) / 2 + nx * (off - 44), (y1 + y2) / 2 + ny * (off - 44), 'center', F.UI(24, 700), C.text);
  grp(fade(t, cue('a6', 1), 0.4), () => {
    const q = smooth(t, cue('a6', 1), 0.8);
    line(x2 + ux * 12, y2 + uy * 12, x2 + ux * (12 + 110 * q), y2 + uy * (12 + 110 * q), C.star, 2, [6, 7]);
    text(T('direction'), x2 + ux * 70 + 46, y2 + uy * 70 + 22, C.star, F.UI(24, 700));
  });
}
function sceneA(t) {
  grp(fadeOut(t, S('a4') - 0.1, 0.45), () => ringDiagram(t));
  grp(window01(t, S('a4'), S('a6') + 0.1, 0.4, 0.45), () => panels(t));
  grp(fade(t, S('a6'), 0.3), () => bigArrow(t));
}

/* ------------------------------------------------------------------ scene B: tail to head, subtraction, components */
const KV = 0.38;                                            // px per km/h
const OB = () => [X(500), 548];
function sceneB(t) {
  const [ox, oy] = OB(), ny = oy - 800 * KV, ex = 300 * KV;
  const showMain = fadeOut(t, S('b6') - 0.1, 0.45);
  grp(showMain, () => {
    // the plane's own velocity: north
    const pN = smooth(t, cue('b1', 0), 0.7);
    arrowP(ox, oy, ox, ny, pN, COL_R, 4);
    grp(fade(t, cue('b1', 0) + 0.4, 0.4), () => {
      // left of the arrow until b5; then the dashed difference runs there, so the chip moves to the right (the sum is gone by then)
      const k = smooth(t, S('b5'), 0.5), my = (oy + ny) / 2;
      grp(1 - k, () => chip(T('800 km/h'), ox - 22, my, COL_R, 'right'));
      grp(k, () => { const c = chip(T('800 km/h'), ox + 22, my, COL_R, 'left'); vlabel('A', c.x + c.w + 26, my, COL_R); });
    });
    // the wind: from O, then slid to the head of the first arrow, then flipped
    const slide = smooth(t, cue('b2', 0), 0.9), flip = smooth(t, cue('b5', 0), 0.8);
    const wx = ox, wy = oy + (ny - oy) * slide, dirx = Math.cos(Math.PI * flip), diry = -Math.sin(Math.PI * flip);
    const pW = smooth(t, cue('b1', 1), 0.6);
    arrowP(wx, wy, wx + dirx * ex, wy + diry * ex, pW, COL_W, 4);
    grp(fade(t, cue('b1', 1) + 0.3, 0.4) * fadeOut(t, cue('b2', 0), 0.3), () => text(T('300 km/h'), ox + ex / 2 + 20, oy + 30, COL_W, F.UI(22, 700)));
    grp(fade(t, cue('b2', 0) + 0.9, 0.4), () => text(T('300 km/h'), wx + dirx * ex / 2, wy - 22, COL_W, F.UI(22, 700)));
    grp(fade(t, S('b5'), 0.4), () => vlabel(flip > 0.5 ? '−B' : 'B', wx + dirx * ex / 2, wy - 58, COL_W));
    // wind streaks
    grp(window01(t, cue('b1', 1), cue('b2', 0) + 0.4, 0.4, 0.4), () => {
      for (let i = 0; i < 3; i++) { const u = ((t * 0.9 + i / 3) % 1), y = oy - 70 + i * 26; line(ox - 120 + u * 90, y, ox - 80 + u * 90, y, hx(COL_W, '99'), 2); }
    });
    // the sum, tail to head
    const pS = smooth(t, cue('b2', 1), 0.8), sumA = fadeOut(t, S('b5'), 0.4);
    grp(sumA, () => {
      arrowP(ox, oy, ox + ex, ny, pS, C.star, 5);
      angleArc(ox, oy, 74, 0, Math.atan2(ex, oy - ny), C.star, smooth(t, S('b3'), 0.6));
      grp(fade(t, S('b3') + 0.4, 0.4), () => { const L = polar(ox, oy, 100, Math.atan2(ex, oy - ny) + 0.22); text('21°', L[0], L[1], C.star, F.SN(26)); });
      grp(fade(t, S('b3'), 0.4), () => chip(T('854 km/h'), ox + ex / 2 + 30, (oy + ny) / 2 - 6, C.star, 'left'));
    });
    // the plane: heads north, drifts along the sum
    const drift = 0.8 * smooth(t, cue('b3', 0), 2.4), pa = fade(t, S('b1'), 0.4) * fadeOut(t, cue('b3', 0) + 2.2, 0.5);
    grp(pa, () => planeTop(ox + ex * drift, oy + (ny - oy) * drift + 40 * (1 - drift), 1.15, 0));
    // the difference: A + (-B)
    grp(fade(t, cue('b5', 1), 0.3), () => arrowP(ox, oy, ox - ex, ny, smooth(t, cue('b5', 1), 0.8), C.star, 5, [10, 7]));
    grp(fade(t, S('b5'), 0.5), () => formulaCard(['A', '−', 'B', '=', 'A', '+', '(', '~−', 'B', ')'], X(1000), 170, 40, C.text));
  });
  // wind behind, wind ahead: the only cases where the sizes simply add or subtract
  grp(window01(t, S('b4'), S('b5') + 0.6, 0.4, 0.45), () => {
    const k = 0.17, base = 520;
    [[X(930), 1, 'wind behind', '1,100 km/h', 0, 2], [X(1120), -1, 'wind ahead', '500 km/h', 1, 3]].forEach(([x, sg, lbl, val, ci, li]) => {
      const t0 = cue('b4', ci) - 0.15;
      grp(fade(t, t0, 0.3), () => {
        const y1 = base - 800 * k, y2 = y1 - sg * 300 * k;
        arrowP(x - 16, base, x - 16, y1, smooth(t, t0, 0.5), COL_R, 3.5);
        arrowP(x - 16, y1, x - 16, y2, smooth(t, t0 + 0.4, 0.4), COL_W, 3.5);
        arrowP(x + 16, base, x + 16, y2, smooth(t, t0 + 0.7, 0.4), C.star, 4);
        grp(fade(t, t0 + 0.9, 0.3), () => text(T(val), x, Math.min(y1, y2) - 30, C.star, F.UI(24, 700)));
        grp(0.45 + 0.55 * fade(t, cue('b4', li), 0.3), () => text(T(lbl), x, base + 32, mix(C.ink2, C.text, fade(t, cue('b4', li), 0.3)), F.UI(22, 700)));
      });
    });
  });
  // components, and axes that turn
  grp(fade(t, S('b6'), 0.5), () => components(t));
}
function components(t) {
  const cx = 600, cy = 410, L = 250, AX = 290, th = 30 * D2R;
  const phi = 30 * D2R * smooth(t, cue('b6', 1), 1.8);
  const ex = [Math.cos(phi), -Math.sin(phi)], ey = [-Math.sin(phi), -Math.cos(phi)];
  // axes
  [[ex, 'x'], [ey, 'y']].forEach(([u, s]) => {
    arrow(cx - u[0] * 60, cy - u[1] * 60, cx + u[0] * AX, cy + u[1] * AX, C.muted, 1.8);
    text(s + (phi > 0.01 ? '′' : ''), cx + u[0] * (AX + 22), cy + u[1] * (AX + 22), C.muted, F_SYM);
  });
  // components: projections on the (turning) axes; the arrow's size is 100
  const A = [L * Math.cos(th), -L * Math.sin(th)];
  const pc = smooth(t, cue('b6', 0), 0.6), ax = A[0] * ex[0] + A[1] * ex[1], ay = A[0] * ey[0] + A[1] * ey[1];
  const Px = [cx + ex[0] * ax, cy + ex[1] * ax], Py = [cx + ey[0] * ay, cy + ey[1] * ay], tip = [cx + A[0], cy + A[1]];
  grp(pc, () => {
    line(tip[0], tip[1], Px[0], Px[1], C.ink2, 1.5, [5, 6]); line(tip[0], tip[1], Py[0], Py[1], C.ink2, 1.5, [5, 6]);
    if (Math.abs(ax) > 2) arrow(cx, cy, Px[0], Px[1], COL_R, 3.5);
    if (Math.abs(ay) > 2) arrow(cx, cy, Py[0], Py[1], COL_V, 3.5);
    const nx = Math.round(100 * Math.cos(th - phi)), ny = Math.round(100 * Math.sin(th - phi));
    pad(String(nx), cx + ex[0] * ax / 2 - ey[0] * 26, cy + ex[1] * ax / 2 - ey[1] * 26, F.SN(26), COL_R);
    pad(String(ny), cx + ey[0] * Math.max(ay, 0) / 2 - ex[0] * 28, cy + ey[1] * Math.max(ay, 0) / 2 - ex[1] * 28, F.SN(26), COL_V);
  });
  // the arrow: 30 degrees above the first x axis, never moves (drawn over its components)
  const pulse = 1 + 0.25 * Math.max(0, Math.sin(Math.PI * lin(t, cue('b6', 2), 0.8)));
  arrow(cx, cy, cx + A[0], cy + A[1], C.star, 5 * pulse);
  grp(fade(t, cue('b6', 2), 0.4), () => chip(T('same arrow'), cx + A[0] * 0.45 - 70, cy + A[1] * 0.45 - 60, C.star, 'center'));
}

/* ------------------------------------------------------------------ scene C: velocity */
const EC = () => ({ cx: X(470), cy: 380, r: 118 }), RO = 232, VS = 0.6;
const TH1 = 12 * D2R;
function thSat(t) {            // the satellite's angle (clockwise from the top) through rows c1-c6
  const glide1 = mixN(-28 * D2R, TH1, smooth(t, S('c1') + 0.2, 2.4));
  if (t < S('c5')) return glide1;
  return TH1 + 2 * Math.PI * (t - S('c5') - 0.4 > 0 ? (t - S('c5') - 0.4) / 14 : 0);
}
function th2(t) {              // the second position: moves on to 62 degrees in c2, then closes in on the first in c4
  const out = mixN(TH1, 62 * D2R, smooth(t, S('c2') + 0.1, 1.2));
  return mixN(out, TH1 + 1.2 * D2R, smooth(t, cue('c4', 0), 2.6));
}
function sceneC(t) {
  const e = EC(), th = thSat(t), P1 = polar(e.cx, e.cy, RO, th), moving = t >= S('c5') + 0.4;
  circle(e.cx, e.cy, RO, hx(C.ink2, '77'), 1.5, [4, 7]);
  earth(e.cx, e.cy, e.r); dot(e.cx, e.cy, 3.5, C.text);
  // the second position, the displacement and the velocity, until c5
  grp(fade(t, S('c2'), 0.3) * fadeOut(t, S('c5') + 0.2, 0.4), () => {
    const t2 = th2(t), P2 = polar(e.cx, e.cy, RO, t2), dth = Math.max(1e-3, t2 - TH1);
    arrow(e.cx, e.cy, P2[0], P2[1], hx(COL_R, '77'), 2.5);
    sat(P2[0], P2[1], 0.0);
    const pD = smooth(t, cue('c2', 0), 0.6);
    grp(1 - 0.65 * fade(t, cue('c3', 1) + 0.3, 0.5), () => {
      arrowP(P1[0], P1[1], P2[0], P2[1], pD, COL_W, 3.5);
      grp(fade(t, cue('c2', 0) + 0.4, 0.3), () => vlabel('Δr', (P1[0] + P2[0]) / 2 + 24, (P1[1] + P2[1]) / 2 - 22, COL_W, 28));
    });
    // v = displacement / time: drawn at the first position, in the direction of the displacement
    const vx = (P2[0] - P1[0]) / dth * VS, vy = (P2[1] - P1[1]) / dth * VS;
    grp(fade(t, cue('c3', 1), 0.4), () => {
      arrow(P1[0], P1[1], P1[0] + vx, P1[1] + vy, COL_V, 4.5);
      vlabel('v', P1[0] + vx * 1.08 + 4, P1[1] + vy * 1.08 - 22, COL_V);
    });
  });
  // the tangent, and the right angle with the position arrow
  const tang = [Math.cos(th), Math.sin(th)], rad = [Math.sin(th), -Math.cos(th)];
  grp(fade(t, cue('c4', 1), 0.4) * fadeOut(t, S('c5') + 0.2, 0.4), () => {
    line(P1[0] - tang[0] * 170, P1[1] - tang[1] * 170, P1[0] + tang[0] * 230, P1[1] + tang[1] * 230, C.ink2, 1.5, [6, 7]);
    rightAngle(P1[0], P1[1], -rad[0], -rad[1], tang[0], tang[1], 14, C.ink2);
  });
  // position arrow, and from c5 on the velocity arrow riding along
  arrowP(e.cx, e.cy, P1[0], P1[1], smooth(t, cue('c1', 0), 0.6), COL_R, 3.5);
  grp(fade(t, cue('c1', 0) + 0.4, 0.3), () => vlabel('r', (e.cx + P1[0]) / 2 - rad[1] * 22, (e.cy + P1[1]) / 2 + rad[0] * 22, COL_R));
  grp(fade(t, S('c5'), 0.4), () => {
    const L = RO * VS;
    arrow(P1[0], P1[1], P1[0] + tang[0] * L, P1[1] + tang[1] * L, COL_V, 4.5);
    vlabel('v', P1[0] + tang[0] * (L + 22), P1[1] + tang[1] * (L + 22), COL_V);
  });
  sat(P1[0], P1[1], 1);
  // the formula, the speed, Tel Aviv to Eilat
  const rx = X(1020);
  grp(window01(t, cue('c3', 0), S('c6'), 0.4, 0.4), () => formulaCard(['v', '=', ['/', ['Δ', 'r'], ['Δ', 't']]], rx, 220, 46, C.text));
  grp(fade(t, cue('c5', 0), 0.4), () => {
    readout(T('station speed'), T('7.66 km/s'), rx, 420, COL_V, 300);
    grp(fade(t, cue('c5', 1), 0.4), () => text(T('≈ 27,600 km/h'), rx, 494, C.ink2, F.UI(26, 700)));
  });
  grp(fade(t, S('c6'), 0.4), () => {
    const x = rx, y0 = 120, y1 = 300, p = lin(t, cue('c6', 0) - 0.2, 1.6);
    line(x, y0, x, y1, C.ink2, 2); dot(x, y0, 6, C.text); dot(x, y1, 6, C.text);
    text(T('Tel Aviv'), x + (HE ? 18 : -18), y0, C.text, F.UI(22, 700), HE ? 'left' : 'right');
    text(T('Eilat'), x + (HE ? 18 : -18), y1, C.text, F.UI(22, 700), HE ? 'left' : 'right');
    text(T('about 280 km'), x + (HE ? -18 : 18), (y0 + y1) / 2 - 14, C.ink2, F.UI(22, 600), HE ? 'right' : 'left');
    text(T('in a straight line'), x + (HE ? -18 : 18), (y0 + y1) / 2 + 14, C.muted, F.UI(18, 600), HE ? 'right' : 'left');
    if (p > 0) { const y = y0 + (y1 - y0) * p; sat(x, y, 1); pad(Math.round(36.6 * p) + (HE ? ' ש׳' : ' s'), x + (HE ? -64 : 64), y, F.SN(26), C.star); }
  });
}

/* ------------------------------------------------------------------ scene D: acceleration */
const ED = { cx: 640, cy: 410, r: 112 }, RD = 222, LV = 128;
function carScene(t) {
  const y = 470, x0 = 190, x1 = 1010, t0 = cue('d2', 0) + 0.2, T2 = Math.max(2.5, E('d2') - t0 - 0.8);
  const u = clamp((t - t0) / T2), x = x0 + (x1 - x0) * u * u;
  line(110, y, 1170, y, C.line, 3);
  // velocity arrows left behind every 2 s of the car's 10 s, growing
  for (let k = 1; k <= 5; k++) {
    const uk = k / 5; if (u < uk) break;
    const xk = x0 + (x1 - x0) * uk * uk; arrow(xk, y - 70, xk + 130 * uk, y - 70, hx(COL_V, 'aa'), 3);
  }
  carIcon(x, y, 1.1, C.b);
  arrow(x + 50, y - 70, x + 50 + 130 * u, y - 70, COL_V, 4);
  const kmh = Math.round(100 * u), sec = (10 * u).toFixed(1);
  readout(T('speed'), kmh + (HE ? ' קמ״ש' : ' km/h'), X(460), 330, COL_V, 210);
  readout(T('time'), sec + (HE ? ' ש׳' : ' s'), X(700), 330, C.text, 150);
  grp(fade(t, cue('d2', 1), 0.4), () => chip(T('+2.8 m/s every second'), X(960), 330, C.star, 'center'));
}
function velAt(th) { return [Math.cos(th), Math.sin(th)]; }        // unit tangent, clockwise motion
function sceneD(t) {
  grp(window01(t, S('d1') + 0.1, S('d3'), 0.4, 0.4), () => {
    kicker(T('ACCELERATION'), 640, 120, COL_A);
    grp(fade(t, cue('d1', 0), 0.4), () => formulaCard(['a', '=', ['/', ['Δ', 'v'], ['Δ', 't']]], 640, 200, 50, C.text));
  });
  grp(window01(t, S('d2'), S('d3') + 0.1, 0.4, 0.4), () => carScene(t));
  grp(fade(t, S('d3'), 0.5), () => orbitAccel(t));
}
function thD(t) {             // d3: glides from the lower left to the top; d4-d5: waits there (hidden); d6: runs on
  if (t < S('d4')) return mixN(-150 * D2R, 0, eo3(lin(t, S('d3') + 0.1, Math.max(1.5, S('d4') - S('d3') - 0.3))));
  if (t < S('d6')) return 0;
  return 2 * Math.PI * (t - S('d6')) / 10;
}
function orbitAccel(t) {
  const { cx, cy, r } = ED;
  circle(cx, cy, RD, hx(C.ink2, '55'), 1.5, [4, 7]); earth(cx, cy, r); dot(cx, cy, 3.5, C.text);
  const th = thD(t), P = polar(cx, cy, RD, th), v = velAt(th);
  const shown = t < S('d4') ? fadeOut(t, S('d4') - 0.3, 0.3) : fade(t, Math.max(cue('d5', 1), cue('d5', 0) + 1.4) + 0.6, 0.3);   // the station itself
  // d3: velocity arrows left behind, each one turned a little
  grp(fade(t, cue('d3', 0), 0.5) * fadeOut(t, S('d4') - 0.3, 0.3), () => {
    for (let k = 1; k <= 5; k++) {
      const tk = th - k * 0.42, Pk = polar(cx, cy, RD, tk), vk = velAt(tk);
      grp(0.55 - k * 0.09, () => arrow(Pk[0], Pk[1], Pk[0] + vk[0] * LV * 0.8, Pk[1] + vk[1] * LV * 0.8, COL_V, 2.5));
    }
  });
  grp(t < S('d4') ? shown : fade(t, S('d6'), 0.4), () => { arrow(P[0], P[1], P[0] + v[0] * LV, P[1] + v[1] * LV, COL_V, 4.5); vlabel('v', P[0] + v[0] * (LV + 22), P[1] + v[1] * (LV + 22), COL_V); });
  // d4-d5: two velocities a moment apart, then their difference
  const t1 = -26 * D2R, t2 = 26 * D2R, P1 = polar(cx, cy, RD, t1), P2 = polar(cx, cy, RD, t2), v1 = velAt(t1), v2 = velAt(t2);
  grp(window01(t, cue('d4', 0), S('d6') + 0.2, 0.4, 0.5), () => {
    [[P1, v1, 'v₁'], [P2, v2, 'v₂']].forEach(([Q, u, s], i) => {
      grp(fade(t, cue('d4', 0) + i * 0.3, 0.3), () => {
        sat(Q[0], Q[1], 0.6); arrow(Q[0], Q[1], Q[0] + u[0] * LV, Q[1] + u[1] * LV, COL_V, 4);
        vlabel(s, Q[0] + u[0] * (LV + 26), Q[1] + u[1] * (LV + 26) + (i ? 10 : -10), COL_V);
        grp(fade(t, cue('d4', 1), 0.3), () => { const m = [Q[0] + u[0] * LV / 2, Q[1] + u[1] * LV / 2], n = [-u[1], u[0]]; line(m[0] - n[0] * 9, m[1] - n[1] * 9, m[0] + n[0] * 9, m[1] + n[1] * 9, C.text, 2); });
      });
    });
    grp(fade(t, cue('d4', 1) + 0.3, 0.4) * fadeOut(t, cue('d5', 0), 0.3), () => text(T('same length'), cx, cy - RD - 118, C.text, F.UI(22, 700)));
  });
  // the subtraction, tail to tail, beside the orbit
  const Q = [X(1040), 250], mv = smooth(t, cue('d5', 0), 0.8);
  grp(window01(t, cue('d5', 0), S('d6') + 0.2, 0.3, 0.5), () => {
    const a1 = [mixN(P1[0], Q[0], mv), mixN(P1[1], Q[1], mv)], a2 = [mixN(P2[0], Q[0], mv), mixN(P2[1], Q[1], mv)];
    arrow(a1[0], a1[1], a1[0] + v1[0] * LV, a1[1] + v1[1] * LV, COL_V, 3.5);
    arrow(a2[0], a2[1], a2[0] + v2[0] * LV, a2[1] + v2[1] * LV, COL_V, 3.5);
    const h1 = [Q[0] + v1[0] * LV, Q[1] + v1[1] * LV], h2 = [Q[0] + v2[0] * LV, Q[1] + v2[1] * LV];
    grp(fade(t, cue('d5', 0) + 0.8, 0.3), () => {
      arrowP(h1[0], h1[1], h2[0], h2[1], smooth(t, cue('d5', 0) + 0.8, 0.5), COL_A, 4);
      vlabel('Δv', h1[0] + 34, (h1[1] + h2[1]) / 2, COL_A, 28);
    });
  });
  // the difference moves to the station at the top and points at the centre
  const top = polar(cx, cy, RD, 0), dl = Math.hypot(v2[0] - v1[0], v2[1] - v1[1]) * LV;
  grp(fade(t, Math.max(cue('d5', 1), cue('d5', 0) + 1.4), 0.3), () => {
    const m = smooth(t, Math.max(cue('d5', 1), cue('d5', 0) + 1.4), 0.8), Q1 = [Q[0] + v1[0] * LV, Q[1] + v1[1] * LV];
    const sx = mixN(Q1[0], top[0], m), sy = mixN(Q1[1], top[1], m);
    const Ptop = t < S('d6') ? [sx, sy] : P, dir = t < S('d6') ? [0, 1] : [cx - P[0], cy - P[1]].map((c) => c / RD);
    line(Ptop[0], Ptop[1], cx, cy, hx(COL_A, '66'), 1.5, [5, 6]);
    arrow(Ptop[0], Ptop[1], Ptop[0] + dir[0] * dl, Ptop[1] + dir[1] * dl, COL_A, 4.5);
    vlabel('a', Ptop[0] + dir[0] * dl * 0.55 + dir[1] * 22 + 16, Ptop[1] + dir[1] * dl * 0.55 - dir[0] * 22, COL_A);
  });
  grp(shown, () => sat(P[0], P[1], 1));
  // how much: the station against a falling stone
  grp(fade(t, cue('d6', 0), 0.4), () => readout(T('station'), T('8.64 m/s²'), X(1080), 330, COL_A, 220));
  grp(fade(t, cue('d6', 1), 0.4), () => {
    readout(T('falling stone'), T('9.8 m/s²'), X(1080), 470, C.text, 220);
    const f = (t - cue('d6', 1)) % 1.4, y = 420 + Math.min(90, 0.5 * 160 * f * f);
    stoneIcon(X(1080) + (HE ? 150 : -150), y, 0.3);
  });
}

/* ------------------------------------------------------------------ scene E: three things to take away, and next */
function rowFormulas(x, y) {
  const f1 = ['v', '=', ['/', ['Δ', 'r'], ['Δ', 't']]], f2 = ['a', '=', ['/', ['Δ', 'v'], ['Δ', 't']]];
  const w1 = mRow(f1, 36).w, w2 = mRow(f2, 36).w, gap = 70;
  if (!HE) { formula(f1, x, y, 36, COL_V, 'left'); formula(f2, x + w1 + gap, y, 36, COL_A, 'left'); }
  else { formula(f1, x, y, 36, COL_V, 'right'); formula(f2, x - w1 - gap, y, 36, COL_A, 'right'); }
}
function sceneE(t) {
  const items = [
    (x, y) => {
      itemText('Scalar: a number. Vector: size and direction.', x, y - 18, C.text, 30);
      const w = itemText('add tail to head', x, y + 26, C.ink2, 24), ax = x + (HE ? -1 : 1) * (w + 26);
      arrow(ax, y + 34, ax + (HE ? -1 : 1) * 46, y + 34, COL_R, 3); arrow(ax + (HE ? -1 : 1) * 46, y + 34, ax + (HE ? -1 : 1) * 70, y + 14, COL_W, 3);
    },
    (x, y) => rowFormulas(x, y),
    (x, y) => {
      itemText('Turning is accelerating too', x, y - 18, C.text, 30);
      itemText('toward the centre of the circle', x, y + 26, C.ink2, 24);
      const ix = X(1110), iy = y; circle(ix, iy, 40, hx(C.ink2, '88'), 1.5, [3, 5]); dot(ix, iy, 3, C.text);
      const th = 2 * Math.PI * (t - S('e4')) / 5, P = polar(ix, iy, 40, th); arrow(P[0], P[1], P[0] + (ix - P[0]) * 0.6, P[1] + (iy - P[1]) * 0.6, COL_A, 3); sat(P[0], P[1], 1);
    }
  ];
  takeaways(t, S('e1'), S('e5') + 0.2, items, [S('e2'), S('e3'), S('e4')]);
  // the question that leads to topic 2
  grp(fade(t, S('e5') + 0.2, 0.6), () => {
    const cx = 640, cy = 290, r = 88, R = 160, th = 2 * Math.PI * (t - S('e5')) / 8, P = polar(cx, cy, R, th);
    circle(cx, cy, R, hx(C.ink2, '55'), 1.5, [4, 7]); earth(cx, cy, r);
    const u = [(cx - P[0]) / R, (cy - P[1]) / R], v = velAt(th);
    arrow(P[0], P[1], P[0] + v[0] * 90, P[1] + v[1] * 90, COL_V, 4);
    arrow(P[0], P[1], P[0] + u[0] * 62, P[1] + u[1] * 62, COL_A, 4);
    grp(fade(t, cue('e5', 0), 0.4), () => text('?', P[0] + u[0] * 34 - v[0] * 40, P[1] + u[1] * 34 - v[1] * 40, C.star, F.DISP(60)));
    sat(P[0], P[1], 1);
    nextUp(t, cue('e5', 1), 'NEXT TOPIC', "Forces and Newton's laws", 500);
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    TAGS.push([S('c1'), S('T3'), ['not to scale']]);
    TAGS.push([S('d3'), S('T4'), ['not to scale']]);
    TAGS.push([S('e5') + 0.3, DUR, ['not to scale']]);
  },
  scenes: function (t) {
    if (t < S('a1') + 0.2) topicTitle(t, 0.3, S('a1') - 0.1, 'CHAPTER 1 · TOPIC 1 · SUMMARY', 'Vectors and kinematics', 'How do we describe motion, before asking what causes it?');
    if (t >= S('a1') - 0.3 && t < S('T1') + 0.6) grp(fade(t, S('a1') - 0.3, 0.4) * fadeOut(t, S('T1'), 0.5), () => sceneA(t));
    if (t >= S('T1') + 0.2 && t < S('T2') + 0.6) grp(fade(t, S('T1') + 0.2, 0.5) * fadeOut(t, S('T2'), 0.5), () => sceneB(t));
    if (t >= S('T2') + 0.2 && t < S('T3') + 0.6) grp(fade(t, S('T2') + 0.2, 0.5) * fadeOut(t, S('T3'), 0.5), () => sceneC(t));
    if (t >= S('T3') + 0.2 && t < S('T4') + 0.6) grp(fade(t, S('T3') + 0.2, 0.5) * fadeOut(t, S('T4'), 0.5), () => sceneD(t));
    if (t >= S('T4') + 0.2) grp(fade(t, S('T4') + 0.2, 0.5), () => sceneE(t));
  }
});
window.VIDEO = VIDEO;
