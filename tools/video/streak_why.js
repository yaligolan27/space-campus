/* Campus video "למה חמש דקות ביום?" (2026-12-21): why the daily practice works. Hebrew only, shown the first time a learner
   opens the streak screen (#/practice) or the in-person course's daily practice (#/sys/practice).
   Narration rows and cue words: tools/video/streak_why_script.py. Timeline: tools/video/streak_why/timeline.he.json.
   Loaded after core.js. Scenes: S title · A the forgetting curve (Ebbinghaus 1885, his savings points) · B retrieval beats
   rereading (Karpicke & Roediger 2008: about 80 % against about 36 % a week later) · C spacing, gaps that grow (3, 7, 14,
   30 days) · D what the daily practice does · E five minutes today. Layouts are drawn for Hebrew (reading from the right);
   graphs keep time running left to right. */
'use strict';
const sm = (t, t0, d) => eio3(lin(t, t0, d));
const GREEN = C.c, ORANGE = C.b, BLUE = C.a;

/* ------------------------------------------------------------------ shared drawing */
function axes(x0, y0, x1, y1, p, ylab, xlab) {          // origin bottom-left (x0, y0), top-right (x1, y1)
  partLine(x0, y0, x0, y1, p, C.ink2, 2); partLine(x0, y0, x1, y0, p, C.ink2, 2);
  grp(fade(p, 0.6, 0.4), () => {
    text(ylab, x0 - 14, y1 - 26, C.ink2, F.SMALL, 'left');
    text(xlab, x1, y0 + 52, C.ink2, F.SMALL, 'right');
  });
}
function curve(pts, p, col, w) {                        // a smooth line through points, drawn up to fraction p of its length in x
  if (p <= 0 || pts.length < 2) return;
  const xa = pts[0][0], xb = pts[pts.length - 1][0], xe = xa + (xb - xa) * p;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length && pts[i][0] <= xe + 0.01; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke(); ctx.restore();
}
function sample(f, x0, x1, n) { const out = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; out.push([x, f(x)]); } return out; }
function book(x, y, s, col) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(-24, -40, -52, -32); ctx.lineTo(-52, 30); ctx.quadraticCurveTo(-24, 22, 0, 32); ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(24, -40, 52, -32); ctx.lineTo(52, 30); ctx.quadraticCurveTo(24, 22, 0, 32); ctx.closePath(); ctx.stroke();
  for (let i = 0; i < 4; i++) { line(-42, -18 + i * 12, -10, -16 + i * 12, hx(col, '88'), 2); line(10, -16 + i * 12, 42, -18 + i * 12, hx(col, '88'), 2); }
  ctx.restore();
}
function qcard(x, y, w, h, t0, t, label, ok) {           // a question card: "?" then, from ok on, a check
  card(x - w / 2, y - h / 2, w, h, hx(C.star, '66'));
  text(label || '?', x, y - h * 0.12, C.star, F.DISP(Math.round(h * 0.5)));
  line(x - w * 0.3, y + h * 0.28, x + w * 0.3, y + h * 0.28, C.line, 3);
  if (ok !== undefined && t >= ok) popAt(pop(t, ok, 0.35), x + w / 2 - 4, y - h / 2 + 4, () => { dot(x + w / 2 - 4, y - h / 2 + 4, 16, C.ok); checkMark(x + w / 2 - 4, y - h / 2 + 4, 0.9, C.sky); });
}
function eye(x, y, s, col) {
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 3 * s;
  ctx.beginPath(); ctx.moveTo(x - 26 * s, y); ctx.quadraticCurveTo(x, y - 22 * s, x + 26 * s, y); ctx.quadraticCurveTo(x, y + 22 * s, x - 26 * s, y); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 7 * s, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
  line(x - 22 * s, y + 18 * s, x + 22 * s, y - 18 * s, C.d, 3.5 * s);
}

/* ------------------------------------------------------------------ S · title */
function sceneS(t) {
  const a = fade(t, 0.3, 0.5);
  grp(a, () => {
    const p = pop(t, 0.3, 0.5);
    popAt(p, 640, 250, () => { flame(640, 290, 3.4); });
    kicker('התרגול היומי', 640, 340, C.star);
    text('למה חמש דקות ביום?', 640, 420, C.text, F.DISP(96));
  });
}

/* ------------------------------------------------------------------ A · the forgetting curve */
const GA = { x0: 250, y0: 520, x1: 1060, y1: 130 };
const EBB = [[0, 100, ''], [0.13, 58.2, '20 דק׳'], [0.24, 44.2, 'שעה'], [0.45, 33.7, 'יום'], [0.7, 25.4, '6 ימים'], [0.95, 21.1, '31 ימים']];
function ebbPts() {
  const P = EBB.map((e) => [GA.x0 + (GA.x1 - GA.x0) * e[0], GA.y0 - (GA.y0 - GA.y1) * e[1] / 100]);
  const out = [];
  for (let i = 0; i < P.length - 1; i++) {               // monotone cubic between the measured points
    const a = P[i], b = P[i + 1], m0 = i ? (P[i + 1][1] - P[i - 1][1]) / (P[i + 1][0] - P[i - 1][0]) : 3 * (b[1] - a[1]) / (b[0] - a[0]),
      m1 = i + 2 < P.length ? (P[i + 2][1] - a[1]) / (P[i + 2][0] - a[0]) : (b[1] - a[1]) / (b[0] - a[0]);
    for (let k = 0; k < 24; k++) {
      const u = k / 24, h = b[0] - a[0], h00 = 2 * u * u * u - 3 * u * u + 1, h10 = u * u * u - 2 * u * u + u, h01 = -2 * u * u * u + 3 * u * u, h11 = u * u * u - u * u;
      out.push([a[0] + h * u, h00 * a[1] + h10 * h * m0 + h01 * b[1] + h11 * h * m1]);
    }
  }
  out.push(P[P.length - 1]); return out;
}
function sceneA(t) {
  const g = cue('a3', 0) - 0.2;
  // a1, a2: Ebbinghaus and his lists of syllables
  grp(fadeOut(t, g, 0.5), () => {
    const p = pop(t, S('a1') + 0.1, 0.5);
    popAt(p, 820, 300, () => {
      card(640, 150, 360, 300, hx(C.a, '66'));
      person(820, 250, C.text);
      text('הרמן אבינגהאוס', 820, 340, C.text, F.UI(30, 700));
      text('פסיכולוג, גרמניה', 820, 378, C.ink2, F.LABEL);
      grp(fade(t, cue('a1', 1), 0.4), () => chip('1885', 820, 420, C.star, 'center'));
    });
    const syl = ['DAX', 'BUP', 'ZOL', 'KIF', 'MEV', 'TOR', 'GIS', 'LUB'];
    grp(fade(t, cue('a2', 0) - 0.2, 0.4), () => {
      card(300, 150, 260, 300);
      text('הברות חסרות משמעות', 430, 180, C.ink2, F.SMALL);
      syl.forEach((s, i) => grp(fade(t, cue('a2', 0) + i * 0.18, 0.25), () => text(s, 370 + (i % 2) * 120, 228 + Math.floor(i / 2) * 50, C.text, F.NUM(36))));
      grp(fade(t, cue('a2', 1), 0.3), () => { text('?', 560, 160, C.star, F.DISP(64)); });
    });
  });
  // a3, a4: the curve
  grp(fade(t, g, 0.5), () => {
    const pa = sm(t, g, 0.6);
    axes(GA.x0, GA.y0, GA.x1, GA.y1, pa, 'כמה נשאר בזיכרון', 'הזמן מאז הלמידה');
    grp(fade(t, g + 0.4, 0.4), () => {
      [100, 50].forEach((v) => { const y = GA.y0 - (GA.y0 - GA.y1) * v / 100; line(GA.x0 - 6, y, GA.x0, y, C.ink2, 2); text(v + '%', GA.x0 - 14, y, C.ink2, F.SN(18), 'right'); });
      EBB.slice(1).forEach((e) => { const x = GA.x0 + (GA.x1 - GA.x0) * e[0]; line(x, GA.y0, x, GA.y0 + 6, C.ink2, 2); text(e[2], x, GA.y0 + 24, C.ink2, F.SMALL); });
    });
    const pts = ebbPts(), pc = sm(t, g + 0.3, 2.6);
    // the forgotten part, above the curve
    grp(fade(t, cue('a3', 2), 0.6) * 0.9, () => {
      ctx.save(); ctx.beginPath(); ctx.moveTo(GA.x0, GA.y1); pts.forEach((q) => ctx.lineTo(q[0], q[1])); ctx.lineTo(pts[pts.length - 1][0], GA.y1); ctx.closePath();
      ctx.fillStyle = rgba(ORANGE, 0.18); ctx.fill(); ctx.restore();
      text('נשכח', 820, 200, ORANGE, F.UI(34, 700));
    });
    curve(pts, pc, BLUE, 5);
    EBB.forEach((e, i) => {
      const x = GA.x0 + (GA.x1 - GA.x0) * e[0], y = GA.y0 - (GA.y0 - GA.y1) * e[1] / 100;
      if (pc >= e[0] / 0.95 - 0.001) dot(x, y, i === 3 && t >= cue('a3', 1) ? 9 : 6, i === 3 && t >= cue('a3', 1) ? C.star : BLUE);
    });
    grp(fade(t, cue('a3', 1), 0.4), () => {
      const x = GA.x0 + (GA.x1 - GA.x0) * 0.45, y = GA.y0 - (GA.y0 - GA.y1) * 0.337;
      line(x, y, x, GA.y0, hx(C.star, '99'), 2, [5, 6]);
      chip('אחרי יום: כשליש', x + 20, y - 46, C.star, 'left');
    });
    grp(fade(t, cue('a4', 0), 0.5), () => text('עקומת השכחה', 560, 440, BLUE, F.DISP(54)));
    // a4: "this is how memory works": everyone's curve has the same shape
    grp(fade(t, cue('a4', 1), 0.8) * 0.55, () => {
      [0.85, 1.15, 1.3].forEach((k, j) => curve(sample((x) => { const u = (x - GA.x0) / (GA.x1 - GA.x0); return GA.y0 - (GA.y0 - GA.y1) * (0.18 * k + (1 - 0.18 * k) * Math.exp(-u * (5.2 / k))); }, GA.x0, GA.x1 - 40, 60), 1, [C.e, C.d, C.ice][j], 2));
    });
  });
}

/* ------------------------------------------------------------------ B · retrieval beats rereading */
function sceneB(t) {
  const ex = cue('b3', 0) - 0.4;
  // b1, b2: rereading (crossed) against retrieving
  grp(fadeOut(t, ex, 0.5), () => {
    grp(fade(t, S('b1'), 0.4), () => {
      card(700, 160, 380, 320);
      book(890, 290, 1.3, C.ink2);
      text('קוראים שוב', 890, 410, C.ink2, F.UI(30, 700));
      grp(fade(t, cue('b1', 0), 0.3), () => crossMark(890, 290, 6, hx(C.d, 'cc')));
    });
    grp(fade(t, cue('b2', 0) - 0.3, 0.4), () => {
      card(200, 160, 380, 320, hx(C.c, '88'));
      qcard(390, 280, 160, 130, 0, t, '?', cue('b2', 1) + 0.9);
      text('שולפים', 390, 410, GREEN, F.UI(30, 700));
      grp(fade(t, cue('b2', 1), 0.3), () => { eye(390, 448, 0.8, C.ink2); });
    });
  });
  // b3, b4: the experiment
  grp(fade(t, ex, 0.5) * fadeOut(t, S('b5') - 0.1, 0.5), () => {
    chip('ניסוי, 2008', 1080, 120, C.star, 'center');
    const pairs = [['mbwa', 'כלב'], ['nyumba', 'בית'], ['maji', 'מים']];
    pairs.forEach((q, i) => grp(fade(t, cue('b3', 1) + i * 0.25, 0.3), () => {
      const y = 200 + i * 80; card(940, y - 30, 280, 60);
      text(q[1], 1180, y, C.text, F.UI(26, 700), 'right'); text('—', 1105, y, C.muted, F.LABEL); text(q[0], 970, y, C.ice, F.UI(26, 600), 'left');
    }));
    // the bars: a week later
    const bx = 300, by = 520, bh = 360;
    grp(fade(t, cue('b4', 0) - 0.3, 0.4), () => {
      line(160, by, 760, by, C.ink2, 2);
      text('כמה זכרו אחרי שבוע', 460, 130, C.ink2, F.LABEL);
    });
    const b1 = sm(t, cue('b4', 1) - 0.2, 0.9), b2 = sm(t, cue('b4', 3) - 0.3, 0.9);
    [[560, 80, GREEN, 'תרגלו שליפה', b1, '80%'], [bx, 36, ORANGE, 'רק קראו שוב', b2, 'כשליש']].forEach((b) => {
      if (b[4] <= 0) return;
      const h = bh * b[1] / 100 * b[4];
      ctx.save(); rrect(b[0] - 70, by - h, 140, h, 10); ctx.fillStyle = rgba(b[2], 0.85); ctx.fill(); ctx.restore();
      text(b[3], b[0], by + 28, b[2], F.UI(24, 700));
      grp(fade(b[4], 0.7, 0.3), () => text(b[5], b[0], by - h - 30, C.text, HEB.test(b[5]) ? F.UI(30, 700) : F.NUM(48)));
    });
  });
  // b5: every effortful recall makes the memory stronger
  grp(fade(t, S('b5') - 0.1, 0.5), () => {
    const c0 = cue('b5', 0);
    [0, 1, 2].forEach((i) => qcard(880 - i * 240, 250, 170, 140, 0, t, '?', c0 + 0.3 + i * 0.55));
    text('חוזק הזיכרון', 980, 420, C.ink2, F.LABEL, 'right');
    const lev = [0.35, 0.55, 0.75, 0.92];
    let v = lev[0]; [0, 1, 2].forEach((i) => { v = mixN(v, lev[i + 1], sm(t, c0 + 0.3 + i * 0.55, 0.4)); });
    ctx.save(); rrect(300, 450, 680, 28, 14); ctx.fillStyle = C.panel3; ctx.fill(); rrect(980 - 680 * v, 450, 680 * v, 28, 14); ctx.fillStyle = GREEN; ctx.fill(); ctx.restore();
  });
}

/* ------------------------------------------------------------------ C · spacing, gaps that grow */
const GC = { x0: 190, y0: 500, x1: 1110, y1: 150, days: 36 };
const DX = (d) => GC.x0 + (GC.x1 - GC.x0) * d / GC.days, RY = (r) => GC.y0 - (GC.y0 - GC.y1) * r;
const REV = [0, 3, 7, 14, 30];                       // the review days of the ladder
function spaced(d) {                                  // retention: each review back to 1, then a slower fall
  let k = 0; while (k + 1 < REV.length && d >= REV[k + 1]) k++;
  const gap = k + 1 < REV.length ? REV[k + 1] - REV[k] : 40, S = gap / -Math.log(0.72);
  return Math.exp(-(d - REV[k]) / S);
}
const crammed = (d) => 0.12 + 0.88 * Math.exp(-d / 1.6);
function sceneC(t) {
  const pa = sm(t, S('c1') - 0.2, 0.6);
  axes(GC.x0, GC.y0, GC.x1, GC.y1, pa, 'כמה נשאר בזיכרון', 'ימים');
  grp(fade(t, S('c1') + 0.2, 0.4), () => [0, 7, 14, 21, 28, 35].forEach((d) => { line(DX(d), GC.y0, DX(d), GC.y0 + 6, C.ink2, 2); text(String(d), DX(d), GC.y0 + 22, C.muted, F.SN(16)); }));
  // c1: all at once
  const pc = sm(t, cue('c1', 2) - 0.6, 1.6);
  if (t >= cue('c1', 1) - 0.4) {
    grp(fade(t, cue('c1', 1) - 0.4, 0.3), () => chip('בבת אחת', DX(2.2), RY(0.3), ORANGE, 'left'));
    curve(sample((x) => RY(crammed((x - GC.x0) / (GC.x1 - GC.x0) * GC.days)), DX(0), DX(35), 140), pc, ORANGE, 4);
  }
  // c2: spread over days
  const ps = sm(t, cue('c2', 0) - 0.2, 2.4);
  if (ps > 0) {
    const pts = [];
    for (let i = 0; i <= 350; i++) {
      const d = 35 * i / 350, r = spaced(d);
      if (i && REV.indexOf(Math.round(d * 10) / 10) > 0 && pts.length) pts.push([DX(d), RY(spaced(d - 1e-6))]);
      pts.push([DX(d), RY(r)]);
    }
    curve(pts, ps, GREEN, 5);
    grp(fade(t, cue('c2', 1), 0.4), () => chip('לאורך כמה ימים', DX(24), RY(0.95) - 34, GREEN, 'center'));
  }
  // c3: review just as it starts to fade
  grp(fade(t, cue('c3', 0), 0.4), () => REV.slice(1).forEach((d, i) => {
    const y = RY(spaced(d - 1e-6));
    grp(fade(t, cue('c3', 0) + i * 0.25, 0.3), () => { line(DX(d), y, DX(d), RY(1), hx(C.star, '99'), 2, [4, 5]); dot(DX(d), y, 7, C.star); dot(DX(d), RY(1), 5, GREEN); });
  }));
  grp(fade(t, cue('c3', 2), 0.4), () => text('השכחה איטית יותר', DX(21), RY(0.62), GREEN, F.UI(24, 700)));
  // c4: the gaps grow: 3 days, a week, two weeks, a month
  const lab = ['3 ימים', 'שבוע', 'שבועיים', 'חודש'];
  REV.slice(1).forEach((d, i) => {
    const t0 = cue('c4', 1 + i), p = pop(t, t0, 0.35);
    popAt(p, DX(d), GC.y0 + 56, () => chip(lab[i], DX(d), GC.y0 + 56, C.star, 'center'));
    grp(fade(t, t0, 0.3), () => { const a = DX(REV[i]) + 6, b = DX(d) - 6; if (b > a) { line(a, GC.y0 - 16, b, GC.y0 - 16, hx(C.star, '88'), 2); } });
  });
  // c5: the name
  grp(fade(t, cue('c5', 0) - 0.2, 0.5), () => {
    ctx.save(); ctx.fillStyle = rgba(C.sky, 0.72); ctx.fillRect(0, 0, W, 600); ctx.restore();
    text('רענון זיכרון פרוגרסיבי', 640, 270, C.text, F.DISP(86));
    grp(fade(t, cue('c5', 1), 0.4), () => text('חזרה מרווחת', 640, 360, C.star, F.UI(40, 700)));
  });
}

/* ------------------------------------------------------------------ D · what the daily practice does */
const PH = { x: 150, y: 70, w: 300, h: 520 };
function phone(t, n, q) {
  const { x, y, w, h } = PH;
  ctx.save(); rrect(x, y, w, h, 36); ctx.fillStyle = C.bg2; ctx.fill(); ctx.strokeStyle = C.line; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
  text('סטריק', x + w - 30, y + 46, C.text, F.UI(24, 700), 'right');
  flame(x + w / 2, y + 160, 2.1);
  text(n + ' ימים ברצף', x + w / 2, y + 196, C.text, F.UI(22, 700));
  for (let i = 0; i < 5; i++) { const cx = x + w - 50 - i * 50; dot(cx, y + 244, 14, i < Math.min(5, n) ? C.star : C.panel3); }
  if (q) q();
}
function sceneD(t) {
  // d1: the daily practice, on the phone
  const n = t >= cue('d5', 1) + 0.3 ? 13 : 12;
  grp(fade(t, S('d1') - 0.1, 0.5), () => {
    phone(t, n, () => {
      const b = PH;
      ctx.save(); rrect(b.x + 30, b.y + 300, b.w - 60, 150, 18); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = hx(C.star, '55'); ctx.stroke(); ctx.restore();
      text('שאלה 2 מתוך 6', b.x + b.w - 50, b.y + 330, C.muted, F.SMALL, 'right');
      text('?', b.x + b.w / 2, b.y + 380, C.star, F.DISP(56));
      ctx.save(); rrect(b.x + 30, b.y + 466, b.w - 60, 44, 22); ctx.fillStyle = C.star; ctx.fill(); ctx.restore();
      text('כחמש דקות', b.x + b.w / 2, b.y + 489, C.onStar, F.UI(22, 700));
    });
    if (t >= cue('d5', 1) + 0.3) popAt(pop(t, cue('d5', 1) + 0.3, 0.4), PH.x + PH.w / 2, PH.y + 130, () => circle(PH.x + PH.w / 2, PH.y + 130, 46, C.star, 3));
  });
  // the question timeline (right): today at the right edge, later days to the left
  const TX0 = 1180, TX1 = 560, TY = 380, DXT = (d) => TX0 - (TX0 - TX1) * d / 30;
  grp(fade(t, cue('d2', 0) - 0.4, 0.5), () => {
    line(TX0, TY, TX1, TY, C.ink2, 2);
    [['היום', 0], ['3', 3], ['7', 7], ['14', 14], ['30', 30]].forEach((m) => { line(DXT(m[1]), TY - 6, DXT(m[1]), TY + 6, C.ink2, 2); text(m[0] === 'היום' ? 'היום' : m[0] + ' ימים', DXT(m[1]), TY + 30, m[1] ? C.muted : C.star, F.SMALL); });
    // d2: a finished lesson adds a few questions
    popAt(pop(t, cue('d2', 0) - 0.4, 0.4), 880, 150, () => { card(760, 110, 240, 80, hx(C.c, '88')); dot(950, 150, 14, C.ok); checkMark(950, 150, 0.8, C.sky); text('שיעור הושלם', 860, 150, C.text, F.UI(24, 700)); });
  });
  // three question chips: where each waits (days ahead); d3 they come back on their day, d4 right goes far, wrong comes near
  const qs = [{ d0: 3, ok: 7 }, { d0: 7, ok: 14 }, { d0: 3, bad: 1 }];
  qs.forEach((q, i) => {
    const t2 = cue('d2', 0) + 0.2 + i * 0.25; if (t < t2) return;
    let d = q.d0, y = TY - 60 - i * 70;
    const ret = sm(t, cue('d3', 1) + i * 0.2, 0.7);                    // back to today
    d = mixN(q.d0, 0, ret);
    if (q.ok) d = mixN(d, q.ok, sm(t, cue('d4', 0) + 0.1 + i * 0.3, 0.9));
    if (q.bad) d = mixN(d, q.bad, sm(t, cue('d4', 1) + 0.1, 0.7));
    const x = mixN(880, DXT(d), sm(t, t2, 0.6)), yy = mixN(150, y, sm(t, t2, 0.6));
    grp(fade(t, t2, 0.3), () => {
      ctx.save(); rrect(x - 30, yy - 26, 60, 52, 12); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = hx(C.star, '88'); ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      text('?', x, yy, C.star, F.DISP(36));
      if (q.ok && t >= cue('d4', 0)) popAt(pop(t, cue('d4', 0), 0.3), x + 26, yy - 22, () => { dot(x + 26, yy - 22, 12, C.ok); checkMark(x + 26, yy - 22, 0.6, C.sky); });
      if (q.bad && t >= cue('d4', 1)) popAt(pop(t, cue('d4', 1), 0.3), x + 26, yy - 22, () => { dot(x + 26, yy - 22, 12, C.d); crossMark(x + 26, yy - 22, 0.6, C.sky); });
    });
  });
  grp(fade(t, cue('d3', 0), 0.4) * fadeOut(t, cue('d4', 0), 0.4), () => text('מתי כל שאלה עומדת להישכח', 870, 520, C.ink2, F.UI(24, 600)));
  grp(fade(t, cue('d4', 0) + 0.3, 0.4), () => {
    text('נכונה: מתרחקת', 1060, 520, GREEN, F.UI(24, 700));
    grp(fade(t, cue('d4', 1) + 0.2, 0.4), () => text('טעות: מתקרבת', 740, 520, C.d, F.UI(24, 700)));
  });
}

/* ------------------------------------------------------------------ E · five minutes today */
function sceneE(t) {
  const t0 = S('e1');
  grp(fade(t, t0 - 0.2, 0.5), () => {
    ctx.save(); ctx.fillStyle = rgba(C.sky, 0.85); ctx.fillRect(0, 0, W, H); ctx.restore();
    popAt(pop(t, t0, 0.5), 640, 230, () => flame(640, 300, 3.6));
    text('חמש דקות היום', 640, 380, C.text, F.DISP(84));
    grp(fade(t, cue('e1', 0), 0.5), () => text('וזה נשאר איתכם גם בעוד חודש', 640, 460, C.star, F.UI(34, 700)));
  });
}

/* ------------------------------------------------------------------ timeline of the scenes */
const VIDEO = makeVideo({
  init: function () {
    TAGS.push([cue('a3', 0), S('T2'), ['על פי אבינגהאוס, 1885', 'ההברות להמחשה'], null, W - 52]);
    TAGS.push([cue('b3', 0), S('b5'), ['Karpicke & Roediger, Science 2008'], null, W - 52]);
    TAGS.push([S('c1'), cue('c5', 0) - 0.2, ['המחשה, לא נתוני ניסוי', 'Cepeda ועמיתים, 2006: 317 ניסויים'], null, W - 52]);
  },
  scenes: function (t) {
    if (t < S('T1') + 0.6) grp(fadeOut(t, S('T1'), 0.5), () => sceneS(t));
    if (t >= S('T1') + 0.1 && t < S('T2') + 0.6) grp(fade(t, S('T1') + 0.1, 0.5) * fadeOut(t, S('T2'), 0.5), () => sceneA(t));
    if (t >= S('T2') + 0.1 && t < S('T3') + 0.6) grp(fade(t, S('T2') + 0.1, 0.5) * fadeOut(t, S('T3'), 0.5), () => sceneB(t));
    if (t >= S('T3') + 0.1 && t < S('T4') + 0.6) grp(fade(t, S('T3') + 0.1, 0.5) * fadeOut(t, S('T4'), 0.5), () => sceneC(t));
    if (t >= S('T4') + 0.1) grp(fade(t, S('T4') + 0.1, 0.5), () => sceneD(t));
    if (t >= S('e1') - 0.3) sceneE(t);
  }
});
window.VIDEO = VIDEO;
