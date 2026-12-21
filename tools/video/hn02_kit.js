/* Space engineering course (spaceeng), chapter 2 "הנעה רקטית": the shared kit of its videos (hn02_opening, hn02_t1 ... hn02_t6).
   Loaded after core.js and ch01_kit.js (formulas, the cards of a topic video), before a video's scene file. These videos are
   Hebrew only: every string on screen is Hebrew, so there is no DICT block; layouts that follow reading order run from the
   right (X() mirrors them), diagrams and graphs are not mirrored (time and the exhaust run as drawn). */
'use strict';
const BODY = '#dfe4ec', BODY2 = '#9aa4b6', GAS = C.flare;

/* ------------------------------------------------------------------ numbers and labels */
function fmt(v, d) {                     // 9400 -> '9,400'; d decimals
  const s = (+v).toFixed(d || 0), [a, b] = s.split('.');
  return a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : '');
}
function tagPad(s, x, y, col, font, align, a) {      // a label on a dark plate, for labels over busy drawings; returns the plate's width
  font = font || F.UI(18, 600); align = align || 'center';
  const w = measure(s, font), h = parseInt(fontFor(s, font).match(/(\d+)px/)[1], 10) + 10, x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
  grp(a === undefined ? 1 : a, () => { ctx.save(); ctx.fillStyle = rgba(C.sky, 0.8); rrect(x0 - 8, y - h / 2, w + 16, h, 7); ctx.fill(); ctx.restore(); text(s, x, y + 1, col || C.text, font, align); });
  return w + 16;
}
function term(s, x, y, col, size, a, underline) {    // a chapter term in F.DISP, underlined from its reading-order start to fraction `underline`
  size = size || 52; const f = F.DISP(size), w = measure(s, f);
  grp(a === undefined ? 1 : a, () => {
    text(s, x, y, C.text, f);
    if (underline > 0) { const x0 = x + w / 2, x1 = x - w / 2; line(x0, y + size * 0.42, x0 + (x1 - x0) * clamp(underline), y + size * 0.42, col || C.star, 4); }
  });
  return w;
}
// ch01 formula() with per-item colours and marks. hl: {index: {col, box, under, a}}. Always left to right. Returns {x, w, up, dn, items}.
function bigFormula(items, x, y, sz, col, align, hl) {
  hl = hl || {}; col = col || C.text;
  const bs = items.map((n) => mBox(n, sz)), w = bs.reduce((s, b) => s + b.w, 0), up = Math.max(0, ...bs.map((b) => b.up)), dn = Math.max(0, ...bs.map((b) => b.dn));
  const x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2, out = [];
  let cx = x0;
  bs.forEach((b, i) => {
    const h = hl[i] || {};
    grp(h.a === undefined ? 1 : h.a, () => {
      if (h.box) { ctx.save(); ctx.strokeStyle = h.box; ctx.lineWidth = 2.2; rrect(cx - 4, y - b.up - 6, b.w + 8, b.up + b.dn + 12, 8); ctx.stroke(); ctx.fillStyle = rgba(h.box.slice(0, 7), 0.12); ctx.fill(); ctx.restore(); }
      b.draw(cx, y, h.col || col);
      if (h.under) line(cx + 2, y + b.dn + 6, cx + b.w - 2, y + b.dn + 6, h.under, 3.5);
    });
    out.push({ x: cx, w: b.w }); cx += b.w;
  });
  return { x: x0, w: w, up: up, dn: dn, items: out };
}
// a curved arrow from (x0, y0) to (x1, y1), bowed sideways by bend px, grown to fraction p
function curveArrow(x0, y0, x1, y1, bend, p, col, w, dash) {
  if (p <= 0) return;
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0) || 1, cx = mx + (y1 - y0) / L * bend, cy = my - (x1 - x0) / L * bend;
  const Q = (u) => [(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1];
  const m = Math.max(2, Math.round(28 * p));
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x0, y0); for (let k = 1; k < m; k++) { const q = Q(p * k / m); ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
  const a = Q(Math.max(0, p - 0.12)), b = Q(p); arrow(a[0], a[1], b[0], b[1], col, w || 3);
}
// a framed plot box: o {x0, x1, y0, y1 (data ranges), xlog, ylog}; returns {X, Y, frame, clip, curve}
function plotBox(x, y, w, h, o) {
  const tx = (v) => o.xlog ? Math.log10(v) : v, ty = (v) => o.ylog ? Math.log10(v) : v;
  const P = { x: x, y: y, w: w, h: h };
  P.X = (v) => x + (tx(v) - tx(o.x0)) / (tx(o.x1) - tx(o.x0)) * w;
  P.Y = (v) => y + h - (ty(v) - ty(o.y0)) / (ty(o.y1) - ty(o.y0)) * h;
  P.frame = (a) => grp(a === undefined ? 1 : a, () => { ctx.save(); ctx.fillStyle = rgba(C.bg2, 0.72); ctx.fillRect(x, y, w, h); ctx.strokeStyle = C.line; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); ctx.restore(); });
  P.clip = (fn) => { ctx.save(); ctx.beginPath(); ctx.rect(x, y - 2, w, h + 4); ctx.clip(); fn(); ctx.restore(); };
  P.curve = (f, a, b, n, col, lw, dash, upTo) => {           // y = f(v) for v from a to b; upTo 0..1 draws part of it
    n = n || 120; const m = Math.max(1, Math.round(n * (upTo === undefined ? 1 : clamp(upTo))));
    if (upTo !== undefined && upTo <= 0) return;
    P.clip(() => {
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw || 3; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.beginPath(); let pen = false;
      for (let k = 0; k <= m; k++) {
        const v = o.xlog ? a * Math.pow(b / a, k / n) : a + (b - a) * k / n, yv = f(v);
        if (!isFinite(yv) || (o.ylog && yv <= 0)) { pen = false; continue; }
        const X0 = P.X(v), Y0 = P.Y(yv);
        pen ? ctx.lineTo(X0, Y0) : ctx.moveTo(X0, Y0); pen = true;
      }
      ctx.stroke(); ctx.restore();
    });
  };
  return P;
}

/* ------------------------------------------------------------------ the rocket and its exhaust */
// A rocket standing on its nozzle: (x, y) is the centre of the nozzle exit, rot turns it (radians, clockwise, 0 = nose up).
// The body is 150 s tall above a 16 s nozzle; the nose adds 40 s. o {flame 0..1 (the plume), t (flicker), fins true, col}
function rocket(x, y, s, rot, o) {
  o = o || {};
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
  if (o.flame > 0) plume(o.flame, o.t || 0);
  ctx.lineJoin = 'round';
  // nozzle
  ctx.fillStyle = '#5d6678'; ctx.beginPath(); ctx.moveTo(-7, -16); ctx.lineTo(7, -16); ctx.quadraticCurveTo(9, -6, 13, 0); ctx.lineTo(-13, 0); ctx.quadraticCurveTo(-9, -6, -7, -16); ctx.fill();
  // fins
  if (o.fins !== false) {
    ctx.fillStyle = o.fin || '#c95f43';
    [-1, 1].forEach((sg) => { ctx.beginPath(); ctx.moveTo(sg * 15, -64); ctx.lineTo(sg * 30, -14); ctx.lineTo(sg * 30, 2); ctx.lineTo(sg * 15, -18); ctx.closePath(); ctx.fill(); });
  }
  // body, lit from the left
  const g = ctx.createLinearGradient(-15, 0, 15, 0); g.addColorStop(0, '#f4f6fa'); g.addColorStop(0.55, o.col || BODY); g.addColorStop(1, BODY2);
  ctx.fillStyle = g; ctx.fillRect(-15, -166, 30, 150);
  // nose
  ctx.beginPath(); ctx.moveTo(-15, -166); ctx.quadraticCurveTo(-14, -196, 0, -208); ctx.quadraticCurveTo(14, -196, 15, -166); ctx.closePath(); ctx.fill();
  // bands and a window
  ctx.fillStyle = '#4a5466'; ctx.fillRect(-15, -84, 30, 4); ctx.fillRect(-15, -136, 30, 3);
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1 / s; ctx.strokeRect(-15, -166, 30, 150);
  ctx.restore();
}
// the flame below a nozzle exit at (0, 0) in the current frame, pointing to +y; k 0..1 sets its length
function plume(k, t) {
  const L = (54 + 90 * k) * (1 + 0.06 * Math.sin(41 * t) + 0.04 * Math.sin(29 * t + 1.3)), w = 12 + 5 * k;
  ctx.save();
  let g = ctx.createLinearGradient(0, 0, 0, L);
  g.addColorStop(0, rgba(C.starHot, 0.95)); g.addColorStop(0.25, rgba(C.star, 0.9)); g.addColorStop(0.6, rgba(C.flare, 0.6)); g.addColorStop(1, rgba(C.flare, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w, 0); ctx.quadraticCurveTo(-w * 1.25, L * 0.35, 0, L); ctx.quadraticCurveTo(w * 1.25, L * 0.35, w, 0); ctx.closePath(); ctx.fill();
  g = ctx.createLinearGradient(0, 0, 0, L * 0.45); g.addColorStop(0, rgba('#ffffff', 0.95)); g.addColorStop(1, rgba(C.starHot, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-w * 0.5, 0); ctx.quadraticCurveTo(-w * 0.5, L * 0.2, 0, L * 0.45); ctx.quadraticCurveTo(w * 0.5, L * 0.2, w * 0.5, 0); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// Exhaust particles, a pure function of t. o: {t0, t1 (the emission window), rate (per s), speed (px/s), life (s), ang (direction of travel,
// canvas radians), spread (rad), origin(te) -> [x, y] (where a particle emitted at te starts), r (px), col (start, hot gas), col2 (end, smoke), seed}
function exhaust(t, o) {
  const rate = o.rate || 60, life = o.life || 1, t1 = Math.min(t, o.t1 === undefined ? 1e9 : o.t1);
  if (t1 < o.t0) return;
  const i0 = Math.max(0, Math.floor((t - life - o.t0) * rate)), i1 = Math.floor((t1 - o.t0) * rate);
  ctx.save();
  for (let i = i0; i <= i1; i++) {
    const rnd = prng((o.seed || 7) * 100003 + i), te = o.t0 + (i + rnd()) / rate;
    if (te > t1) continue;
    const age = t - te; if (age < 0 || age > life) continue;
    const a = o.ang + (rnd() - 0.5) * (o.spread === undefined ? 0.25 : o.spread), v = (o.speed || 300) * (0.8 + 0.4 * rnd()), u = age / life;
    const p0 = o.origin(te), x = p0[0] + Math.cos(a) * v * age, y = p0[1] + Math.sin(a) * v * age;
    const r = (o.r || 3) * (0.6 + 0.8 * rnd()) * (1 + 0.8 * u);
    ctx.globalAlpha = Math.pow(1 - u, 1.3) * (o.a === undefined ? 0.9 : o.a);
    ctx.fillStyle = mix(o.col || C.star, o.col2 || C.muted, clamp(u * 1.6));
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill();
  }
  ctx.restore();
}
// a rocket engine seen from the side, cut open, flow to +x: the chamber [x0, x0 + 120 s], the throat, the bell to the exit.
// (x0, y) the centre of the chamber's closed end. Returns the profile radius r(xx) and the exit x.
function engineShape(x0, y, s, o) {
  o = o || {};
  const L1 = 120 * s, Lc = 46 * s, L2 = (o.bell || 190) * s, Rc = 46 * s, Rt = 17 * s, Re = (o.exit || 62) * s;
  const r = (xx) => {
    const u = xx - x0;
    if (u <= L1) return Rc;
    if (u <= L1 + Lc) { const v = (u - L1) / Lc; return Rt + (Rc - Rt) * (1 + Math.cos(Math.PI * v)) / 2; }
    const v = clamp((u - L1 - Lc) / L2); return Rt + (Re - Rt) * (1 - Math.pow(1 - v, 1.6));
  };
  const xe = x0 + L1 + Lc + L2;
  const wall = (sg) => { ctx.beginPath(); for (let xx = x0; xx <= xe + 0.1; xx += 2) { const yy = y + sg * r(xx); xx === x0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } };
  ctx.save();
  // the gas inside
  ctx.beginPath(); for (let xx = x0; xx <= xe + 0.1; xx += 2) ctx.lineTo(xx, y - r(xx)); for (let xx = xe; xx >= x0 - 0.1; xx -= 2) ctx.lineTo(xx, y + r(xx)); ctx.closePath();
  const g = ctx.createLinearGradient(x0, 0, xe, 0); g.addColorStop(0, rgba(C.starHot, o.hot === undefined ? 0.55 : o.hot)); g.addColorStop(0.45, rgba(C.star, 0.35)); g.addColorStop(1, rgba(C.flare, 0.12));
  ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = C.ink2; ctx.lineWidth = 5 * Math.min(1, s * 1.4); ctx.lineJoin = 'round';
  wall(-1); ctx.stroke(); wall(1); ctx.stroke();
  line(x0, y - Rc, x0, y + Rc, C.ink2, 5 * Math.min(1, s * 1.4));
  ctx.restore();
  return { r: r, xe: xe, xt: x0 + L1 + Lc, Rt: Rt, Re: Re, Rc: Rc };
}

/* ------------------------------------------------------------------ props */
function paper(x, y, w, h, rot, fn, a) {   // a newspaper clipping, centre (x, y), turned by rot; fn() draws in the clipping's frame (origin = centre)
  grp(a === undefined ? 1 : a, () => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(-w / 2 + 8, -h / 2 + 10, w, h);
    ctx.fillStyle = '#ece6d4'; ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2);
    for (let k = 0; k <= 12; k++) ctx.lineTo(-w / 2 + w * k / 12, -h / 2 + (k % 2 ? 2 : 0));
    ctx.lineTo(w / 2, h / 2); for (let k = 12; k >= 0; k--) ctx.lineTo(-w / 2 + w * k / 12, h / 2 - (k % 2 ? 2 : 0)); ctx.closePath(); ctx.fill();
    fn(); ctx.restore();
  });
}
function inkLines(x0, x1, y0, n, gap, seed) {   // grey text lines on a clipping (right-aligned, ragged left)
  const rnd = prng(seed || 3);
  for (let i = 0; i < n; i++) { const w = (x1 - x0) * (0.7 + 0.3 * rnd()); line(x1 - w, y0 + i * gap, x1, y0 + i * gap, 'rgba(40,40,40,.32)', 4); }
}
// a vertical bar of parts, bottom at (x, y), height h: segs [{f, col, lab, sub}], grown to fraction p; labels at the reading-order side
function massBar(x, y, w, h, segs, p, o) {
  o = o || {}; p = p === undefined ? 1 : p;
  let acc = 0;
  ctx.save(); rrect(x - w / 2, y - h, w, h, 10); ctx.clip();
  ctx.fillStyle = hx(C.panel, 'cc'); ctx.fillRect(x - w / 2, y - h, w, h);
  segs.forEach((sg) => { const hh = h * sg.f * p; ctx.fillStyle = sg.col; ctx.fillRect(x - w / 2, y - acc - hh, w, hh); acc += h * sg.f * p; });
  ctx.restore();
  ctx.save(); rrect(x - w / 2, y - h, w, h, 10); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
  if (o.labels !== false) {
    acc = 0;
    segs.forEach((sg, i) => {
      const hh = h * sg.f, ym = y - acc - hh / 2; acc += hh;
      if (!sg.lab) return;
      const side = o.side || -1, lx = x + side * (w / 2 + 18);
      grp(o.la ? o.la[i] : clamp((p - 0.6) * 2.5), () => {
        text(sg.lab, lx, ym - (sg.sub ? 12 : 0), sg.labCol || sg.col, F.UI(o.size || 24, 700), side < 0 ? 'right' : 'left');
        if (sg.sub) text(sg.sub, lx, ym + 16, C.ink2, F.UI(17, 600), side < 0 ? 'right' : 'left');
      });
    });
  }
}
function axes(x0, y0, x1, y1, p, ylab, xlab, col) {   // origin bottom-left (x0, y0), top-right (x1, y1)
  col = col || C.ink2;
  partLine(x0, y0, x0, y1, p, col, 2); partLine(x0, y0, x1, y0, p, col, 2);
  grp(fade(p, 0.6, 0.4), () => {
    if (ylab) text(ylab, x0 + 12, y1 - 4, col, F.UI(18, 600), 'left');
    if (xlab) text(xlab, x1, y0 + 30, col, F.UI(18, 600), 'right');
  });
}
function sample(f, x0, x1, n) { const out = []; for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; out.push([x, f(x)]); } return out; }
function curve(pts, p, col, w) {        // a line through points, drawn up to fraction p of its x span
  if (p <= 0 || pts.length < 2) return;
  const xa = pts[0][0], xb = pts[pts.length - 1][0], xe = xa + (xb - xa) * p;
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) { if ((pts[i][0] - xe) * Math.sign(xb - xa) > 0.01) break; ctx.lineTo(pts[i][0], pts[i][1]); }
  ctx.stroke(); ctx.restore();
}
function dvCoin(x, y, r, a) {           // the chapter-1 currency: a gold coin with Δv
  grp(a === undefined ? 1 : a, () => {
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, C.starHot); g.addColorStop(0.6, C.star); g.addColorStop(1, C.starDeep);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); circle(x, y, r * 0.82, hx(C.onStar, '66'), 2);
    formula(['Δ', 'v'], x, y, r * 0.9, C.onStar);
  });
}
function satBox(x, y, s, o) {           // a satellite: a box body with two panels, centre (x, y); o {fuel 0..1 (a tank window), col}
  o = o || {};
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = hx(C.a, 'cc'); ctx.fillRect(-112, -15, 62, 30); ctx.fillRect(50, -15, 62, 30);
  ctx.strokeStyle = hx(C.sky, '99'); ctx.lineWidth = 1.5; for (let k = 1; k < 4; k++) { line(-112 + k * 15.5, -15, -112 + k * 15.5, 15, hx(C.sky, '88'), 1.2); line(50 + k * 15.5, -15, 50 + k * 15.5, 15, hx(C.sky, '88'), 1.2); }
  line(-50, 0, -38, 0, C.ink2, 2.5); line(38, 0, 50, 0, C.ink2, 2.5);
  ctx.fillStyle = '#c9a54a'; rrect(-38, -38, 76, 76, 6); ctx.fill(); ctx.strokeStyle = C.starDeep; ctx.lineWidth = 2; ctx.stroke();
  if (o.fuel !== undefined) {
    ctx.save(); rrect(-20, -26, 40, 52, 16); ctx.clip(); ctx.fillStyle = rgba(C.sky, 0.92); ctx.fillRect(-20, -26, 40, 52);
    ctx.fillStyle = o.col || C.b; ctx.fillRect(-20, 26 - 52 * clamp(o.fuel), 40, 52 * clamp(o.fuel)); ctx.restore();
    rrect(-20, -26, 40, 52, 16); ctx.strokeStyle = C.text; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.restore();
}

/* ------------------------------------------------------------------ the end of a topic video */
// The video sits at the top of its topic and doubles as its summary: the last card says where to go next on the same page.
function closingCard(t, t0, t1, cueSkip, cueRead) {
  grp(window01(t, t0, t1, 0.6, 0.8), () => {
    const rows = [[cueSkip, 'כבר מכירים את החומר?', 'הבוחן של הנושא מחכה בסוף העמוד', C.star], [cueRead, 'רוצים להעמיק?', 'הטקסט והסימולציות ממשיכים מתחת לסרטון', C.a]];
    rows.forEach((r, i) => {
      const y = 250 + i * 170, p = pop(t, r[0], 0.45), ix = X(300);
      popAt(p, ix, y, () => {
        dot(ix, y, 44, hx(r[3], '22')); circle(ix, y, 44, r[3], 2.5);
        arrow(ix, y - 20, ix, y + 22, r[3], 4);
      });
      grp(fade(t, r[0] + 0.15, 0.4), () => {
        text(r[1], X(370), y - 22, r[3], F.UI(36, 700), AL('left'));
        text(r[2], X(370), y + 24, C.text, F.UI(28, 600), AL('left'));
      });
    });
  });
}
