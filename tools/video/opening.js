/* Apollo course opening video: the renderer.
   Storyboard: courses/apollo/videos/opening.script.md. Timeline (measured narration): courses/apollo/videos/opening/timeline.json.
   Every frame is a pure function of t (seconds). Drawing is done in the script's 1280x720 design space; init(tl, k) scales it by k.
   API: OPENING.init(timeline, scale, canvas) · OPENING.draw(t) · OPENING.frame(i) -> PNG data URL. */
(function (global) {
  'use strict';
  const W = 1280, H = 720;
  const C = {
    sky: '#040714', skySunk: '#01030b', bg2: '#0b1223', panel: '#12192c', panel3: '#1c2539', line: '#27314b',
    hair2: 'rgba(255,255,255,.14)', text: '#f3f0e7', ink2: '#b6becc', muted: '#8b96a8',
    star: '#f4c767', starHot: '#fdf2d0', starDeep: '#dd9231', onStar: '#231500', flare: '#fe844b', ice: '#a0d3ee',
    a: '#77c9f3', b: '#ff935c', c: '#67dab2', d: '#f89da8', e: '#c4acf2', you: '#f4c767', ok: '#66dc9e'
  };
  const F = {
    LABEL: '600 22px "Noto Sans Hebrew"', SMALL: '600 16px "Noto Sans Hebrew"', CAP: '600 28px "Noto Sans Hebrew"',
    NUM: (s) => '700 ' + s + 'px "Handjet"', DISP: (s) => '700 ' + s + 'px "Karantina"', UI: (s, w) => (w || 600) + ' ' + s + 'px "Noto Sans Hebrew"'
  };
  const PART = { A: C.a, B: C.e, C: C.b, D: C.c };
  const D2R = Math.PI / 180;

  let ctx, cvs, K = 1, TL = null, R = {}, DUR = 0, FPS = 30;

  /* ------------------------------------------------------------------ timing */
  const S = (id) => R[id].t, E = (id) => R[id].t + R[id].d, DD = (id) => R[id].d;
  const at = (id, f) => R[id].t + f * R[id].d;              // a fraction of the row
  const clamp = (x, a, b) => Math.max(a === undefined ? 0 : a, Math.min(b === undefined ? 1 : b, x));
  const lin = (t, t0, d) => d <= 0 ? (t >= t0 ? 1 : 0) : clamp((t - t0) / d);
  const eo3 = (u) => 1 - Math.pow(1 - u, 3);
  const eio3 = (u) => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const mixN = (a, b, u) => a + (b - a) * u;
  function bezier(x1, y1, x2, y2) {     // CSS cubic-bezier, solved for x
    return function (x) {
      if (x <= 0) return 0; if (x >= 1) return 1;
      let lo = 0, hi = 1, s = x;
      for (let i = 0; i < 30; i++) {
        s = (lo + hi) / 2;
        const bx = 3 * (1 - s) * (1 - s) * s * x1 + 3 * (1 - s) * s * s * x2 + s * s * s;
        if (bx < x) lo = s; else hi = s;
      }
      return 3 * (1 - s) * (1 - s) * s * y1 + 3 * (1 - s) * s * s * y2 + s * s * s;
    };
  }
  const spring = bezier(0.2, 0.9, 0.3, 1.2);
  const pop = (t, t0, d) => { const u = lin(t, t0, d || 0.35); return { a: clamp(u * 1.6), s: 0.6 + 0.4 * spring(u), on: t >= t0 }; };
  const fade = (t, t0, d) => lin(t, t0, d === undefined ? 0.4 : d);
  const fadeOut = (t, t0, d) => 1 - lin(t, t0, d === undefined ? 0.4 : d);
  const window01 = (t, t0, t1, fi, fo) => Math.min(fade(t, t0, fi), fadeOut(t, t1 - (fo === undefined ? 0.4 : fo), fo === undefined ? 0.4 : fo));

  /* ------------------------------------------------------------------ colour */
  function rgb(hex) { const n = parseInt(hex.slice(1, 7), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function rgba(hex, a) { const c = rgb(hex); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (+a).toFixed(4) + ')'; }
  function mix(h1, h2, u) { const a = rgb(h1), b = rgb(h2); return '#' + [0, 1, 2].map((i) => Math.round(a[i] + (b[i] - a[i]) * u).toString(16).padStart(2, '0')).join(''); }
  const hx = (hex, byte) => hex + byte;      // '#77c9f3' + '33'

  /* ------------------------------------------------------------------ prng */
  function prng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  /* ------------------------------------------------------------------ primitives */
  function grp(a, fn) { if (a <= 0.002) return; ctx.save(); ctx.globalAlpha *= clamp(a); fn(); ctx.restore(); }
  function popAt(p, x, y, fn) { if (!p.on || p.a <= 0.002) return; ctx.save(); ctx.globalAlpha *= p.a; ctx.translate(x, y); ctx.scale(p.s, p.s); ctx.translate(-x, -y); fn(); ctx.restore(); }
  function dot(x, y, r, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); }
  function circle(x, y, r, col, w, dash) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.5; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); }
  function line(x1, y1, x2, y2, col, w, dash, off) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.5; ctx.lineCap = 'round';
    if (dash) { ctx.setLineDash(dash); ctx.lineDashOffset = off || 0; }
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function partLine(x1, y1, x2, y2, p, col, w, dash, off) { if (p <= 0) return; line(x1, y1, x1 + (x2 - x1) * p, y1 + (y2 - y1) * p, col, w, dash, off); }
  function arrow(x1, y1, x2, y2, col, w, dash) {      // same as arrow() in the chapter simulations
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 3; ctx.lineCap = 'round';
    if (dash) ctx.setLineDash(dash);
    if (len < 1) { ctx.restore(); return; }
    const ux = dx / len, uy = dy / len, head = Math.min(12, len * 0.45);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * head - uy * head * 0.5, y2 - uy * head + ux * head * 0.5);
    ctx.lineTo(x2 - ux * head + uy * head * 0.5, y2 - uy * head - ux * head * 0.5); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function text(s, x, y, col, font, align, opts) {
    opts = opts || {};
    ctx.save(); ctx.font = font || F.LABEL; ctx.fillStyle = col || C.text; ctx.textAlign = align || 'center'; ctx.textBaseline = 'middle';
    ctx.direction = opts.rtl ? 'rtl' : 'ltr'; if (opts.ls) ctx.letterSpacing = opts.ls;
    ctx.fillText(s, x, y); ctx.restore();
  }
  function measure(s, font, ls) { ctx.save(); ctx.font = font; if (ls) ctx.letterSpacing = ls; const w = ctx.measureText(s).width; ctx.restore(); return w; }
  function rrect(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.min(r, h / 2, w / 2)); }
  function chip(s, x, y, col, anchor, big) {        // CHIP: label pill. anchor: 'center' (x = centre) | 'right' (x = right edge) | 'left'
    const font = big ? F.NUM(40) : F.LABEL, tw = measure(s, font);
    const w = big ? 200 : tw + 28, h = big ? 60 : 36;
    const x0 = anchor === 'right' ? x - w : anchor === 'left' ? x : x - w / 2;
    ctx.save(); rrect(x0, y - h / 2, w, h, 999); ctx.fillStyle = hx(C.panel, 'd9'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    text(s, x0 + w / 2, y + (big ? 2 : 1), big ? C.text : col, font);
    return { x: x0, y: y - h / 2, w: w, h: h };
  }
  function pad(s, x, y, font, col, align) {          // NUM label on a --sky c0 backing pad (DIM labels)
    const w = measure(s, font), h = parseInt(font.match(/(\d+)px/)[1], 10) * 0.9;
    const x0 = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
    ctx.save(); ctx.fillStyle = hx(C.sky, 'c0'); rrect(x0 - 6, y - h / 2 - 2, w + 12, h + 4, 4); ctx.fill(); ctx.restore();
    text(s, x, y + 1, col, font, align);
  }
  function dim(x1, y1, x2, y2, p, label, lx, ly, align, font, col) {   // DIM: double-headed thin arrow + NUM label
    if (p <= 0) return;
    const mx = x1 + (x2 - x1) * p, my = y1 + (y2 - y1) * p, c = col || C.ink2;
    arrow((x1 + mx) / 2, (y1 + my) / 2, mx, my, c, 1.5); arrow((x1 + mx) / 2, (y1 + my) / 2, x1, y1, c, 1.5);
    if (label) grp(clamp((p - 0.5) * 2), () => pad(label, lx, ly, font || F.NUM(30), c === C.ink2 ? C.text : c, align));
  }
  function earth(cx, cy, r) {          // EARTH, house style (earth() in the chapter 1 sims) + atmosphere ring
    const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
    g.addColorStop(0, hx(C.a, 'cc')); g.addColorStop(1, hx(C.a, '33'));
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.fillStyle = C.sky; ctx.fill(); ctx.fillStyle = g; ctx.fill();   // opaque under the house gradient: no stars through the planet
    ctx.strokeStyle = hx(C.a, '88'); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = rgba(C.ice, 0.2); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, r + 4, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
  }
  function sat(x, y, gold) {           // SAT: the followed satellite (gold); gold < 1 cross-fades it to --text
    gold = gold === undefined ? 1 : gold;
    if (gold > 0) { const g = ctx.createRadialGradient(x, y, 0, x, y, 16); g.addColorStop(0, rgba(C.star, 0.4 * gold)); g.addColorStop(1, rgba(C.star, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 16, 0, 2 * Math.PI); ctx.fill(); }
    dot(x, y, 5, mix(C.text, C.you, gold));
  }
  function saticon(x, y, s, rot, stroke) {   // SATICON(s): body + two solar panels on struts
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
    const b = 12 * s, pw = 16 * s, ph = 8 * s, st = 4 * s;
    ctx.strokeStyle = stroke || C.text; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-b / 2 - st, 0); ctx.lineTo(-b / 2, 0); ctx.moveTo(b / 2, 0); ctx.lineTo(b / 2 + st, 0); ctx.stroke();
    ctx.fillStyle = hx(C.a, 'cc');
    ctx.fillRect(-b / 2 - st - pw, -ph / 2, pw, ph); ctx.fillRect(b / 2 + st, -ph / 2, pw, ph);
    ctx.fillStyle = C.panel3; rrect(-b / 2, -b / 2, b, b, 2 * s); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function gs(x, y, col, aimX, aimY, upAng) {   // GS: ground station. (x, y) = foot of the mast; upAng = direction of "up" (radians from +x, screen)
    col = col || C.c; upAng = upAng === undefined ? -Math.PI / 2 : upAng;
    const ux = Math.cos(upAng), uy = Math.sin(upAng), tx = x + ux * 14, ty = y + uy * 14;
    let ax = aimX === undefined ? ux : aimX - tx, ay = aimY === undefined ? uy : aimY - ty; const al = Math.hypot(ax, ay) || 1; ax /= al; ay /= al;
    const ang = Math.atan2(ay, ax);
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 7 * Math.cos(upAng + Math.PI / 2), y - 7 * Math.sin(upAng + Math.PI / 2)); ctx.lineTo(x + 7 * Math.cos(upAng + Math.PI / 2), y + 7 * Math.sin(upAng + Math.PI / 2)); ctx.stroke();   // foot
    ctx.translate(tx, ty); ctx.rotate(ang);
    ctx.beginPath(); ctx.ellipse(8, 0, 8, 13, 0, Math.PI / 2, Math.PI * 1.5, false); ctx.closePath(); ctx.stroke();   // bowl, 26 wide, concave side toward the aim
    ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(18, 0); ctx.stroke(); dot(18, 0, 2, col);                          // 10 px feed line
    ctx.restore();
    return { x: tx + ax * 18, y: ty + ay * 18 };
  }
  function person(x, y) {               // PERSON(x, y): head + shoulders
    ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(x, y - 14, 10, 0, 2 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x, y + 22, 20, 22, 0, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore();
  }
  function stick(x, y) {                // STICK(x, y): 40 px figure, feet at (x, y), looking up
    ctx.save(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(x + 1, y - 35, 5, 0, 2 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y - 30); ctx.lineTo(x, y - 14); ctx.lineTo(x - 6, y); ctx.moveTo(x, y - 14); ctx.lineTo(x + 6, y);
    ctx.moveTo(x, y - 25); ctx.lineTo(x - 8, y - 17); ctx.moveTo(x, y - 25); ctx.lineTo(x + 8, y - 18); ctx.stroke(); ctx.restore();
  }
  function tile(x, y, stroke, s, car) {  // IMAGE-TILE / CAR-TILE
    ctx.save(); ctx.translate(x, y); ctx.scale(s || 1, s || 1);
    rrect(-22, -22, 44, 44, 6); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.lineJoin = 'round';
    if (car) { rrect(-10, -4.5, 20, 9, 3); ctx.stroke(); [[-6, -6.5], [6, -6.5], [-6, 6.5], [6, 6.5]].forEach((p) => { ctx.beginPath(); ctx.moveTo(p[0] - 2.5, p[1]); ctx.lineTo(p[0] + 2.5, p[1]); ctx.stroke(); }); }
    else { ctx.beginPath(); ctx.moveTo(-16, 12); ctx.lineTo(-5, -2); ctx.lineTo(1, 5); ctx.lineTo(7, -5); ctx.lineTo(16, 12); ctx.stroke(); dot(9, -11, 3.5, C.ink2); }
    ctx.restore();
  }
  function count(x, y, u) {             // COUNT: track ring + a --d arc that shrinks clockwise over the beat
    circle(x, y, 26, C.line, 4);
    if (u < 1) { ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, 26, -Math.PI / 2 + 2 * Math.PI * u, 1.5 * Math.PI); ctx.stroke(); ctx.restore(); }
  }
  function tri(p1, p2, p3, fill, stroke, w) { ctx.save(); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = w || 1; ctx.stroke(); } ctx.restore(); }
  function rrectDraw(x, y, w, h, r, p, col, lw) {   // a rounded rectangle drawn clockwise from the top centre, fraction p
    if (p <= 0) return;
    const per = 2 * (w + h - 4 * r) + 2 * Math.PI * r;
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.setLineDash([per * p, per + 10]);
    ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r); ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r); ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.lineTo(x + w / 2, y); ctx.stroke(); ctx.restore();
  }
  function tangents(px, py, cx, cy, r) {   // tangent points from P to the circle (cx, cy, r)
    const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos(r / d);
    return [[cx + r * Math.cos(a + b), cy + r * Math.sin(a + b)], [cx + r * Math.cos(a - b), cy + r * Math.sin(a - b)]];
  }

  /* ------------------------------------------------------------------ backdrop, stars, tag, captions */
  let STARS = [], CITY_G = [], CITY_L = [], GROUND = [], DOTS = [];
  function bg() {
    ctx.fillStyle = C.sky; ctx.fillRect(0, 0, W, H);
    let g = ctx.createRadialGradient(1088, -72, 0, 1088, -72, 900); g.addColorStop(0, 'rgba(31,36,84,.9)'); g.addColorStop(0.6, 'rgba(31,36,84,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(0, 792, 0, 0, 792, 760); g.addColorStop(0, 'rgba(9,30,58,.8)'); g.addColorStop(0.6, 'rgba(9,30,58,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  }
  function stars(t) {
    for (const s of STARS) {
      const x = ((s.x - 2 * t) % W + W) % W, a = s.a * (0.85 + 0.15 * Math.sin(2 * Math.PI * t / s.T + s.ph));
      dot(x, s.y, s.r, rgba(s.c, a));
    }
  }
  const TAGS = [];   // [t0, t1, [lines]] filled in init()
  function tagLayer(t) {
    for (const g of TAGS) {
      const a = window01(t, g[0], g[1], 0.3, 0.3); if (a <= 0) continue;
      grp(a, () => g[2].forEach((s, i) => {
        const la = g[3] && g[3][i] ? fade(t, g[3][i], 0.3) : 1;
        grp(la, () => { circle(52, 56 + 22 * i, 3.2, C.muted, 1.4); text(s, 62, 56 + 22 * i + 1, C.muted, F.SMALL, 'left'); });
      }));
    }
  }
  function captions(t) {
    const row = TL.rows.find((r) => t >= r.t && t < r.t + r.d);
    if (!row || !row.cap) return;
    let lines = [row.cap];
    if (measure(row.cap, F.CAP) > 1040) {       // two lines, split near the middle
      const w = row.cap.split(' '); let best = 1, bd = 1e9;
      for (let i = 1; i < w.length; i++) { const d = Math.abs(measure(w.slice(0, i).join(' '), F.CAP) - measure(w.slice(i).join(' '), F.CAP)); if (d < bd) { bd = d; best = i; } }
      lines = [w.slice(0, best).join(' '), w.slice(best).join(' ')];
    }
    const ys = lines.length === 1 ? [658] : [640, 676];
    lines.forEach((s, i) => {
      const w = measure(s, F.CAP);
      ctx.save(); ctx.fillStyle = rgba(C.sky, 0.78); rrect(640 - w / 2 - 20, ys[i] - 18 - 8, w + 40, 36 + 16, 14); ctx.fill(); ctx.restore();
      text(s, 640, ys[i] + 1, C.text, F.CAP, 'center', { rtl: true });
    });
  }

  /* ------------------------------------------------------------------ geometry of the views */
  const LIMB = { cx: 640, cy: 1750, re: 1300, ro: 1382 };
  const P = (th) => [640 + 1382 * Math.sin(th * D2R), 1750 - 1382 * Math.cos(th * D2R)];
  const L = (ph) => [640 + 1300 * Math.sin(ph * D2R), 1750 - 1300 * Math.cos(ph * D2R)];
  const groundPts = [[0, 520], [200, 505], [420, 528], [700, 498], [980, 522], [1280, 506]];
  function groundPath() {
    const p = groundPts; ctx.moveTo(p[0][0], p[0][1]);
    for (let i = 0; i < p.length - 1; i++) {
      const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
      ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
    }
  }
  function groundY(x) {                 // y of the ground edge at x (Catmull-Rom, same curve as groundPath)
    const p = groundPts; let i = 0; while (i < p.length - 2 && x > p[i + 1][0]) i++;
    const p0 = p[Math.max(0, i - 1)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(p.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    let lo = 0, hi = 1, s = 0;
    for (let k = 0; k < 30; k++) { s = (lo + hi) / 2; const bx = Math.pow(1 - s, 3) * p1[0] + 3 * Math.pow(1 - s, 2) * s * c1[0] + 3 * (1 - s) * s * s * c2[0] + s * s * s * p2[0]; if (bx < x) lo = s; else hi = s; }
    return Math.pow(1 - s, 3) * p1[1] + 3 * Math.pow(1 - s, 2) * s * c1[1] + 3 * (1 - s) * s * s * c2[1] + s * s * s * p2[1];
  }
  const B = (p) => [(1 - p) * (1 - p) * 100 + 2 * (1 - p) * p * 520 + p * p * 1180, (1 - p) * (1 - p) * 440 + 2 * (1 - p) * p * 60 + p * p * 190];

  /* ================================================================== S1 · A point of light */
  function thetaS1(t) { return -22 + 44 * (t - S('4')) / (E('9') - S('4')); }
  function pS1(t) { return 0.62 * (t - S('2')) / (E('3') - S('2')); }

  function vGround(t) {
    const glow = mixN(0x33, 0x22, lin(t, S('1'), DD('1'))) / 255;
    let g = ctx.createRadialGradient(180, 560, 0, 180, 560, 620); g.addColorStop(0, rgba(C.flare, glow)); g.addColorStop(1, rgba(C.flare, 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath(); groundPath(); ctx.lineTo(1280, 720); ctx.lineTo(0, 720); ctx.closePath(); ctx.fillStyle = C.skySunk; ctx.fill();
    ctx.beginPath(); groundPath(); ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
    for (const c of CITY_G) dot(c.x, c.y, c.r, rgba(C.starDeep, c.a));
    stick(560, 514);
    // the station crossing the sky
    if (t >= S('2')) {
      const p = pS1(t), sa = fade(t, S('2'), 0.3);
      ctx.save(); ctx.lineCap = 'round';
      const n = 24, dp = 0.62 * 0.8 / (E('3') - S('2'));
      for (let i = 0; i < n; i++) {
        const q0 = Math.max(0, p - dp * (1 - i / n)), q1 = Math.max(0, p - dp * (1 - (i + 1) / n)); if (q1 <= 0) continue;
        const a0 = B(q0), a1 = B(q1); ctx.strokeStyle = rgba(C.star, 0x55 / 255 * (i + 1) / n * sa); ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(a0[0], a0[1]); ctx.lineTo(a1[0], a1[1]); ctx.stroke();
      }
      ctx.restore();
      const s = B(p); grp(sa, () => sat(s[0], s[1]));
      // row 3: "ISS" chip follows the station
      const pc = pop(t, S('3'));
      if (pc.on) { const w = measure('ISS', F.LABEL) + 28; popAt(pc, s[0] + 26 + w / 2, s[1] - 26, () => chip('ISS', s[0] + 26, s[1] - 26, C.text, 'left')); }
    }
    // row 3: size card
    const pcard = pop(t, at('3', 0.3));
    popAt(pcard, 1000, 356, () => {
      ctx.save(); rrect(800, 216, 400, 280, 16); ctx.fillStyle = hx(C.panel, 'e0'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      ctx.save(); ctx.strokeStyle = hx(C.c, '99'); ctx.lineWidth = 1.5;
      ctx.strokeRect(869, 268.5, 262, 175); ctx.beginPath(); ctx.moveTo(1000, 268.5); ctx.lineTo(1000, 443.5); ctx.stroke();
      ctx.beginPath(); ctx.arc(1000, 356, 22, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
      chip('football field', 1000, 242, C.c);
      text('schematic', 1184, 480, C.muted, F.SMALL, 'right');
      grp(fade(t, at('3', 0.5), 0.5), () => {      // the station from above, same footprint
        ctx.save(); ctx.fillStyle = hx(C.a, 'cc');
        [873, 907, 1063, 1097].forEach((x) => { ctx.fillRect(x, 356 - 2.5 - 72, 30, 72); ctx.fillRect(x, 356 + 2.5, 30, 72); });
        ctx.fillStyle = C.ink2; ctx.fillRect(994, 296, 12, 120);
        ctx.fillStyle = C.text; ctx.fillRect(869, 353.5, 262, 5); ctx.restore();
      });
      const pd = lin(t, at('3', 0.7), 0.5);
      dim(869, 456, 1131, 456, pd, null);
      grp(clamp((pd - 0.4) * 2), () => text('109 m', 1000, 477, C.text, F.NUM(26)));
    });
  }

  function vLimbBase(t, o) {          // limb, city lights, dashed orbit ring. o: {bright: fn(angle) -> 0..1}
    earth(LIMB.cx, LIMB.cy, LIMB.re);
    for (const c of CITY_L) { const b = o && o.bright ? o.bright(c.ang) : 0; dot(c.x, c.y, c.r, rgba(C.starDeep, mixN(c.a, 0.9, b))); }
    circle(LIMB.cx, LIMB.cy, LIMB.ro, hx(C.muted, '88'), 1.5, [4, 5]);
  }
  function viewCone(th, open, fillA) {
    const s = P(th), l1 = L(th - 3.2 * open), l2 = L(th + 3.2 * open);
    tri(s, l1, l2, rgba(C.b, (fillA === undefined ? 0x22 : fillA) / 255), hx(C.b, '88'), 1);
    return L(th);
  }
  function satOnLimb(th, gold, scale) { const p = P(th); saticon(p[0], p[1], scale || 1.4, th * D2R); sat(p[0], p[1], gold); return p; }

  function scene1(t) {
    // V-GROUND: rows T0..3, slides down and fades out in the first 0.9 s of row 4
    const up = eio3(lin(t, S('4'), 0.9));
    if (up < 1) grp(1 - up, () => { ctx.save(); ctx.translate(0, 140 * up); vGround(t); ctx.restore(); });
    if (t < S('4')) return;
    const th = thetaS1(t), dimL = 1 - 0.7 * lin(t, S('9'), 0.4);     // row 9: the limb layer dims to 30 %
    const sc = 1.12 - 0.12 * up;
    grp(up, () => {
      ctx.save(); ctx.translate(640, 360); ctx.scale(sc, sc); ctx.translate(-640, -360);
      const coneOpen = eo3(lin(t, S('7'), 0.4));
      grp(dimL, () => {
        vLimbBase(t, { bright: (ang) => coneOpen * (Math.abs(ang - th) <= 3.2 ? 1 : 0) });
        // row 6: the orbit arc, drawn edge to edge, then relaxed to 60 %
        const pa = lin(t, S('6'), 0.8);
        if (pa > 0) {
          const relax = 1 - 0.4 * lin(t, S('6') + 0.8, 0.4), a0 = -27.6, a1 = -27.6 + 55.2 * eo3(pa);
          ctx.save(); ctx.globalAlpha *= relax; ctx.strokeStyle = C.a; ctx.lineWidth = 2.5; ctx.beginPath();
          ctx.arc(LIMB.cx, LIMB.cy, LIMB.ro, (-90 + a0) * D2R, (-90 + a1) * D2R); ctx.stroke(); ctx.restore();
        }
        // row 7: view cone
        if (coneOpen > 0) viewCone(th, coneOpen);
        // row 8: ground station + link
        const pg = pop(t, S('8'));
        if (pg.on) {
          const l = L(14.25), s = P(th);
          popAt(pg, l[0], l[1], () => {
            const dish = gs(l[0], l[1], C.c, s[0], s[1], (-90 + 14.25) * D2R);
            if (t >= at('8', 0.25)) grp(fade(t, at('8', 0.25), 0.3), () => line(s[0], s[1], dish.x, dish.y, C.c, 1.5, [3, 6], -60 * (t - at('8', 0.25))));
          });
        }
      });
      // row 4: altitude DIM; row 5: the dashed drop line and its "?"
      const fo = fadeOut(t, E('5') - 0.3, 0.3);
      grp(fo, () => {
        const pd = eo3(lin(t, at('4', 0.35), 0.5));
        dim(640, 450, 640, 368, pd, null);
        grp(clamp((pd - 0.4) * 2), () => pad('400 km', 656, 409, F.NUM(30), C.text, 'left'));
        if (t >= S('5')) {
          const s = P(th), l = L(th), pl = eo3(lin(t, S('5'), 0.4));
          line(s[0], s[1], s[0] + (l[0] - s[0]) * pl, s[1] + (l[1] - s[1]) * pl, hx(C.d, '88'), 1.5, [4, 5]);
          const pq = pop(t, at('5', 0.3)), mx = (s[0] + l[0]) / 2 + 20, my = (s[1] + l[1]) / 2;
          popAt(pq, mx, my, () => text('?', mx, my, C.d, F.NUM(28)));
        }
      });
      ctx.restore();
    });
    // the station: SAT + SATICON, always at full strength (row 9: glides on behind the title)
    grp(up, () => { ctx.save(); ctx.translate(640, 360); ctx.scale(sc, sc); ctx.translate(-640, -360); satOnLimb(th, 1); ctx.restore(); });
    // the three words: rows 6, 7, 8; row 9 they fly under the title
    const fly = eo3(lin(t, at('9', 0.4), 0.5));
    const words = [['STAY?', C.a, 190, 400, S('6'), 500], ['SEE?', C.b, 640, 300, S('7'), 640], ['SEND?', C.c, 1040, 388, at('8', 0.5), 780]];
    words.forEach((w, i) => {
      const p = pop(t, i === 0 ? at('6', 0.3) : i === 1 ? at('7', 0.3) : w[4]);
      const x = mixN(w[2], w[5], fly), y = mixN(w[3], 416, fly), sz = mixN(34, 30, fly);
      popAt(p, x, y, () => text(w[0], x, y, w[1], F.NUM(sz)));
    });
    // row 9: title card
    const pt = pop(t, S('9'), 0.5);
    popAt(pt, 640, 268, () => text('APOLLO', 640, 268, C.text, F.DISP(132)));
    grp(fade(t, at('9', 0.25), 0.4), () => text('Satellites and Space', 640, 344, C.ink2, F.UI(30)));
  }

  /* ================================================================== S2 · You used one today */
  const RAT = { st: 159.4 / 150, nav: 166.8 / 40, geo: 264.7 / 40, leoC: 43.5 / 40, img: 44.4 / 40 };
  let W0 = 92;
  function thetaSat(t) {      // integrated angle of the station (degrees, clockwise on screen), 0 at the start of row 10
    const t10 = S('10'), d10 = DD('10'), t11 = S('11'), d11 = DD('11');
    if (t < t10) return 0;
    if (t < t11) return W0 * (t - t10);
    const base = W0 * d10;
    if (t < t11 + d11) { const u = (t - t11) / d11; return base + W0 * (t - t11) + (24 - W0) * d11 * (u * u * u - u * u * u * u / 2); }
    return base + W0 * d11 + (24 - W0) * d11 * 0.5 + 24 * (t - t11 - d11);
  }
  function globeR(t) { const t0 = at('12', 0.6), t1 = at('13', 0.7); return t < t0 ? 150 : t > t1 ? 40 : mixN(150, 40, eio3((t - t0) / (t1 - t0))); }

  function scene2(t) {
    const Rg = globeR(t), Th = thetaSat(t);
    const mv = eio3(lin(t, S('19'), 0.6)), gx = mixN(640, 400, mv), gsc = mixN(1, 0.85, mv);
    const off19 = fadeOut(t, S('19'), 0.3);              // row 19: card, counter, chips, cones, lines fade out
    const pos = (ratio, angDeg) => [640 + Rg * ratio * Math.cos(angDeg * D2R), 320 + Rg * ratio * Math.sin(angDeg * D2R)];   // screen angle, clockwise
    const posCCW = (ratio, angDeg) => pos(ratio, -angDeg);                                                                    // V-FAR ring angles: counter-clockwise from +x
    // ---- the globe group
    ctx.save(); ctx.translate(gx, 320); ctx.scale(gsc, gsc); ctx.translate(-640, -320);
    earth(640, 320, Rg);
    const ringsIn = fade(t, at('13', 0.4), 0.4);
    const navSolid = fade(t, S('14'), 0.4) * fadeOut(t, S('19'), 0.3), geoSolid = fade(t, S('16'), 0.4) * fadeOut(t, S('19'), 0.3);
    grp(ringsIn, () => {
      circle(640, 320, Rg * RAT.nav, hx(C.muted, '88'), 1.5, [4, 5]); grp(navSolid, () => circle(640, 320, Rg * RAT.nav, C.a, 2));
      circle(640, 320, Rg * RAT.geo, hx(C.muted, '88'), 1.5, [4, 5]); grp(geoSolid, () => circle(640, 320, Rg * RAT.geo, C.e, 2));
    });
    circle(640, 320, Rg * RAT.st, hx(C.muted, '88'), 1.5, [4, 5]);
    // row 20: the low ring flashes --a once
    const fl = Math.sin(Math.PI * lin(t, S('20'), 0.5)); if (fl > 0) grp(fl, () => circle(640, 320, Rg * RAT.st, C.a, 2.5));
    // swarm: 40 dots in row 11, 300 by 0.6 D of row 12
    for (let i = 0; i < DOTS.length; i++) {
      const d = DOTS[i], a = d.t0 === null ? 0 : fade(t, d.t0, 0.3); if (a <= 0) continue;
      const p = pos(d.ratio, d.phi + d.k * Th);
      if (p[0] < -10 || p[0] > W + 10 || p[1] < -10 || p[1] > H + 10) continue;
      dot(p[0], p[1], 1.6, rgba(C.text, 0.7 * a));
    }
    // row 18: ten connectivity satellites on the LEO constellation ring, one lap in 6 s
    const cA = fade(t, S('18'), 0.5);
    if (cA > 0) for (let i = 0; i < 10; i++) { const p = pos(RAT.leoC, i * 36 + 360 * (t - S('18')) / 6); dot(p[0], p[1], 2.4, rgba(C.b, cA)); }
    // row 17: the land-imaging satellite, one lap in 3 s, 30 degree trail
    const iA = fade(t, S('17'), 0.4);
    if (iA > 0) {
      const a0 = 360 * (t - S('17')) / 3 - 90;
      for (let k = 0; k < 10; k++) { const p = pos(RAT.img, a0 - 3 * k); dot(p[0], p[1], 2.2, rgba(C.c, iA * 0.45 * (1 - k / 10))); }
      const p = pos(RAT.img, a0); dot(p[0], p[1], 3.5, rgba(C.c, iA));
    }
    // row 14: four navigation satellites (counter-clockwise angles, drift clockwise at 2 deg/s)
    const navP = [120, 85, 40, 5].map((a0, i) => ({ p: posCCW(RAT.nav, a0 - 2 * (t - S('14'))), on: pop(t, S('14') + 0.15 * i) }));
    const you = posCCW(1, 60);
    // nav lines (from 0.4 D, 0.2 s apart), dim to 25 % in row 16
    grp(off19 * (1 - 0.75 * lin(t, S('16'), 0.4)), () => navP.forEach((n, i) => {
      const pl = lin(t, at('14', 0.4) + 0.2 * i, 0.35); if (pl > 0) partLine(n.p[0], n.p[1], you[0], you[1], pl, hx(C.a, '88'), 1.2, [3, 5]);
    }));
    navP.forEach((n) => popAt(n.on, n.p[0], n.p[1], () => dot(n.p[0], n.p[1], 4, C.a)));
    // row 16: weather satellite on the geostationary ring + its view cone
    const wsat = posCCW(RAT.geo, -35), pw = pop(t, S('16'));
    if (pw.on) {
      const tg = tangents(wsat[0], wsat[1], 640, 320, Rg);
      grp(off19 * pw.a * (1 - 0.6 * lin(t, S('17'), 0.4)), () => tri(wsat, tg[0], tg[1], rgba(C.e, 0x22 / 255)));
      popAt(pw, wsat[0], wsat[1], () => dot(wsat[0], wsat[1], 5, C.e));
    }
    // row 18: connectivity satellite on the geostationary ring
    const csat = posCCW(RAT.geo, 40), pcs = pop(t, S('18'));
    popAt(pcs, csat[0], csat[1], () => dot(csat[0], csat[1], 5, C.b));
    // row 21 / 22: a cone and a link flash from one low dot
    const lo = DOTS[3], lp = pos(lo.ratio, lo.phi + lo.k * Th), ang = Math.atan2(lp[1] - 320, lp[0] - 640), sx = 640 + Rg * Math.cos(ang), sy = 320 + Rg * Math.sin(ang);
    const f21 = Math.sin(Math.PI * lin(t, at('21', 0.15), 0.9)); if (f21 > 0) grp(f21, () => tri(lp, [sx - 5 * Math.sin(ang), sy + 5 * Math.cos(ang)], [sx + 5 * Math.sin(ang), sy - 5 * Math.cos(ang)], rgba(C.b, 0.55)));
    const lo2 = DOTS[7], lp2 = pos(lo2.ratio, lo2.phi + lo2.k * Th), ang2 = Math.atan2(lp2[1] - 320, lp2[0] - 640);
    const f22 = Math.sin(Math.PI * lin(t, at('22', 0.15), 0.9)); if (f22 > 0) grp(f22, () => line(lp2[0], lp2[1], 640 + Rg * Math.cos(ang2), 320 + Rg * Math.sin(ang2), C.c, 1.5, [3, 4]));
    // the station: gold until row 13, then a plain dot
    const sp = pos(RAT.st, -90 + Th), goldS = 1 - fade(t, at('13', 0.7), 0.4);
    if (t < E('11') + 0.5) {               // gold trail over the last 40 degrees while it is fast
      const ta = fadeOut(t, at('11', 0.6), 0.6);
      for (let k = 1; k <= 16; k++) { const p = pos(RAT.st, -90 + Th - 2.5 * k); dot(p[0], p[1], 2.6 * (1 - k / 18), rgba(C.star, 0.5 * ta * (1 - k / 16))); }
    }
    if (goldS > 0) sat(sp[0], sp[1], goldS); grp(1 - goldS, () => dot(sp[0], sp[1], 1.6, rgba(C.text, 0.7)));
    // "you": gold dot with a pulse ring
    const py = pop(t, at('13', 0.7)), youOut = fadeOut(t, S('23'), 0.4);
    if (py.on) grp(youOut, () => {
      const ph = ((t - at('13', 0.7)) % 1.6) / 1.6;
      circle(you[0], you[1], 4 + 10 * ph, rgba(C.you, 0.4 * (1 - ph)), 1.5);
      popAt(py, you[0], you[1], () => dot(you[0], you[1], 4, C.you));
    });
    ctx.restore();
    // ---- labels in screen space (they leave with the card in row 19)
    // row 10 chip
    grp(fadeOut(t, E('11') - 0.3, 0.3), () => { const p = pop(t, at('10', 0.3)); popAt(p, 640, 112, () => chip('1 lap · 90 min', 640, 112, C.text)); });
    grp(off19, () => {
      // row 12: counter
      if (t >= S('12')) {
        const u = lin(t, S('12'), 0.6 * DD('12')), v = Math.round(15000 * eo3(u) / 100) * 100;
        text(v.toLocaleString('en-US') + (u >= 1 ? '+' : ''), 1080, 300, C.text, F.NUM(88));
        grp(fade(t, at('12', 0.2), 0.4), () => { text('working satellites', 1080, 352, C.ink2, F.LABEL); text('late 2026', 1080, 380, C.muted, F.SMALL); });
      }
      // row 13: "you" label (out in row 14)
      grp(fade(t, at('13', 0.7) + 0.2, 0.3) * fadeOut(t, S('14'), 0.3), () => text('you', 684, 270, C.you, F.SMALL, 'left'));
      // card zone: PHONE (14-15), WEATHER (16), TILES (17), SHIP + PLANE (18)
      const pph = pop(t, S('14')), xph = fadeOut(t, S('16'), 0.3);
      if (pph.on) grp(xph, () => popAt(pph, 206, 320, () => {
        rrect(141, 205, 130, 230, 18); ctx.fillStyle = C.panel; ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 2; ctx.stroke();
        rrect(149, 213, 114, 214, 12); ctx.fillStyle = C.bg2; ctx.fill();
        ctx.save(); rrect(149, 213, 114, 214, 12); ctx.clip();
        line(149, 262, 263, 300, C.line, 3); line(190, 213, 230, 427, C.line, 3); line(149, 380, 263, 352, C.line, 3); ctx.restore();
        const ph = ((t - S('14')) % 1.6) / 1.6; circle(206, 330, 9 + 12 * ph, rgba(C.a, 0.5 * (1 - ph)), 2); dot(206, 330, 9, C.a);
      }));
      grp(window01(t, S('16'), S('17'), 0.3, 0.3), () => {
        const rot = 20 * (t - S('16')) * D2R;
        ctx.save(); ctx.strokeStyle = C.e; ctx.lineWidth = 3; ctx.lineCap = 'round';
        [26, 44, 62].forEach((r, i) => { const a0 = rot + i * 120 * D2R; ctx.beginPath(); ctx.arc(206, 310, r, a0, a0 + 240 * D2R); ctx.stroke(); }); ctx.restore();
      });
      grp(window01(t, S('17'), S('18'), 0.3, 0.3), () => {
        [[110, 410], [158, 366], [206, 322], [254, 278], [302, 234]].forEach((c, i) => {
          const p = pop(t, at('17', 0.1) + 0.3 * i);
          popAt(p, c[0], c[1], () => {
            ctx.fillStyle = hx(C.c, '33'); ctx.fillRect(c[0] - 24, c[1] - 24, 48, 48);
            ctx.fillStyle = hx(C.c, '77'); ctx.fillRect(c[0] - 18, c[1] - 14 + (i % 2) * 6, 16, 14); ctx.fillRect(c[0] + 2, c[1] + 2 - (i % 3) * 4, 14, 16);
            ctx.strokeStyle = hx(C.c, '99'); ctx.lineWidth = 1.5; ctx.strokeRect(c[0] - 24, c[1] - 24, 48, 48);
          });
        });
        grp(fade(t, at('17', 0.6), 0.4), () => text('since 1972', 230, 452, C.c, F.NUM(34)));
      });
      grp(fade(t, S('18'), 0.3), () => {
        ctx.save(); ctx.strokeStyle = C.b; ctx.lineWidth = 2.5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(105, 389); ctx.lineTo(195, 389); ctx.lineTo(182, 411); ctx.lineTo(118, 411); ctx.closePath(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(150, 389); ctx.lineTo(150, 363); ctx.stroke();
        ctx.beginPath(); for (let x = 100; x <= 200; x += 2) { const y = 418 + 3 * Math.sin((x - 100) / 100 * 3 * 2 * Math.PI); if (x === 100) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
        ctx.translate(262, 250); ctx.rotate(-20 * D2R);
        ctx.beginPath(); ctx.moveTo(-32, 0); ctx.lineTo(32, 0); ctx.moveTo(4, 0); ctx.lineTo(-10, -26); ctx.moveTo(4, 0); ctx.lineTo(-10, 26); ctx.moveTo(-26, 0); ctx.lineTo(-33, -10); ctx.moveTo(-26, 0); ctx.lineTo(-33, 10); ctx.stroke();
        ctx.restore();
        const off = -30 * (t - S('18'));
        line(150, 360, 352, 174, hx(C.b, 'aa'), 1.5, [4, 6], off); line(282, 238, 352, 174, hx(C.b, 'aa'), 1.5, [4, 6], off);
      });
      // globe labels
      grp(fade(t, S('14'), 0.3), () => chip('navigation', 520, 150, C.a, 'right'));
      const pd15 = eo3(lin(t, S('15'), 0.5));
      grp(fadeOut(t, S('16'), 0.3), () => { dim(640, 360, 640, 487, pd15, null); grp(clamp((pd15 - 0.4) * 2), () => pad('20,000 km', 654, 424, F.NUM(26), C.text, 'left')); });
      grp(fade(t, S('16'), 0.3), () => chip('weather', 857, 514, C.e));
      const pd16 = eo3(lin(t, at('16', 0.5), 0.5));
      grp(fadeOut(t, S('17'), 0.3), () => { dim(673, 343, wsat[0], wsat[1], pd16, null); grp(clamp((pd16 - 0.4) * 2), () => pad('36,000 km', 742, 428, F.NUM(26), C.text, 'center')); });
      grp(fade(t, at('17', 0.2), 0.3), () => { line(540, 446, 609, 345, C.hair2, 1); chip('land imaging', 540, 446, C.c, 'right'); });
      grp(fade(t, S('18'), 0.3), () => chip('connectivity', 843, 112, C.b));
    });
    // ---- row 19 to 23: the people
    const people = [[190, 'chooses the orbit', '20'], [320, 'plans the picture', '21'], [450, 'receives the signal', '22']];
    people.forEach((pp, i) => {
      const p = pop(t, S('19') + 0.6 + 0.25 * i); popAt(p, 740, pp[0], () => person(740, pp[0]));
      const pg = pop(t, S(pp[2]));
      if (i === 0) popAt(pg, 840, 190, () => { dot(840, 190, 10, hx(C.a, '55')); ctx.save(); ctx.strokeStyle = C.a; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(840, 190, 24, 12, -20 * D2R, 0, 2 * Math.PI); ctx.stroke(); ctx.restore(); });
      if (i === 1) popAt(pg, 840, 312, () => { tri([840, 316], [831, 340], [849, 340], hx(C.b, '33')); saticon(840, 312, 1.2, 0); });
      if (i === 2) popAt(pg, 840, 456, () => gs(840, 470, C.c, 860, 430));
      grp(fade(t, S(pp[2]) + 0.1, 0.4), () => text(pp[1], 896, i === 2 ? 450 : pp[0], C.text, F.LABEL, 'left'));
    });
    // row 23: gold frame + tab
    rrectDraw(696, 128, 528, 384, 22, eo3(lin(t, S('23'), 0.8)), C.star, 2.5);
    const ptab = pop(t, at('23', 0.5));
    popAt(ptab, 960, 128, () => { const w = measure('APOLLO', F.NUM(20)) + 20; ctx.fillStyle = C.sky; ctx.fillRect(960 - w / 2, 116, w, 24); text('APOLLO', 960, 129, C.star, F.NUM(20)); });
  }

  /* ================================================================== S3 · None of this is obvious */
  function thetaS3(t) { return -18 + 32 * (t - S('T3')) / (E('27') - S('T3')); }
  function scene3(t) {
    const th = thetaS3(t);
    // ---- V-LIMB part (T3 .. row 27), dims to 25 % in row 27, cross-fades out at row 28
    const limbA = fadeOut(t, S('28'), 0.5);
    grp(limbA, () => {
      const d27 = 1 - 0.75 * lin(t, S('27'), 0.4);
      const coneOpen = eo3(lin(t, S('26'), 0.4));
      grp(d27, () => {
        vLimbBase(t, { bright: (ang) => coneOpen * (Math.abs(ang - th) <= 3.2 ? 1 : 0) });
        const s = P(th);
        // streak behind the station (row 25 on)
        const sa = fade(t, S('25'), 0.4);
        if (sa > 0) for (let k = 1; k <= 14; k++) { const p = P(th - 0.45 * k); dot(p[0], p[1], 3.4 * (1 - k / 16), rgba(C.star, 0.45 * sa * (1 - k / 14))); }
        if (coneOpen > 0) {
          const foot = viewCone(th, coneOpen);
          const pc = pop(t, S('26'));
          popAt(pc, 300, 250, () => { line(300, 272, foot[0], foot[1], C.hair2, 1); tile(300, 250, C.text, 1, true); chip('sharp image', 300, 298, C.b); });
        }
        const pg = pop(t, at('26', 0.5));
        if (pg.on) popAt(pg, 960, 490, () => {
          const l = L(14.25), dish = gs(l[0], l[1], C.c, s[0], s[1], (-90 + 14.25) * D2R);
          line(dish.x, dish.y, s[0], s[1], C.c, 1.5, [4, 5], -40 * (t - at('26', 0.5)));
          chip('tracking', 1050, 440, C.c);
        });
        satOnLimb(th, 1);
        // velocity arrow + label (row 25)
        const ga = eo3(lin(t, S('25'), 0.4));
        if (ga > 0) {
          const dir = [Math.cos(th * D2R), Math.sin(th * D2R)], hx_ = s[0] + dir[0] * 110 * ga, hy = s[1] + dir[1] * 110 * ga;
          arrow(s[0] + dir[0] * 40, s[1] + dir[1] * 40, hx_ + dir[0] * 40, hy + dir[1] * 40, C.b, 4);
          const pl = pop(t, at('25', 0.4)); popAt(pl, hx_ + 40, hy - 24, () => text('28,000 km/h', hx_ + 40 * dir[0], hy + 40 * dir[1] - 26, C.b, F.NUM(32)));
        }
      });
      // row 27: kicker + two rings
      const pk = pop(t, S('27'));
      popAt(pk, 640, 250, () => {
        text('THINK FIRST', 640, 250, C.d, F.NUM(26), 'center', { ls: '0.14em' });
        [[604, '1'], [676, '2']].forEach((r) => { circle(r[0], 320, 22, C.d, 3); text(r[1], r[0], 322, C.d, F.NUM(26)); });
      });
    });
    // the big "?" of row 24, then parked top right for the whole scene
    const pq = pop(t, S('24'), 0.45), mvq = eio3(lin(t, at('24', 0.6), 0.6));
    const qx = mixN(640, 1180, mvq), qy = mixN(220, 110, mvq), qs = mixN(180, 64, mvq);
    grp(fadeOut(t, S('T4'), 0.5), () => popAt(pq, qx, qy, () => text('?', qx, qy, C.d, F.DISP(qs))));
    // ---- kicker in the question views
    const qA = fade(t, S('28'), 0.5) * fadeOut(t, S('T4'), 0.5);
    grp(qA, () => {
      grp(fadeOut(t, S('30'), 0.3), () => text('THINK FIRST · 1 / 2', 640, 84, C.d, F.NUM(26), 'center', { ls: '0.14em' }));
      grp(fade(t, S('30'), 0.3), () => text('THINK FIRST · 2 / 2', 640, 84, C.d, F.NUM(26), 'center', { ls: '0.14em' }));
    });
    // ---- V-Q1 (row 28 .. B1), cross-fades out at row 30
    grp(fade(t, S('28'), 0.5) * fadeOut(t, S('30'), 0.5), () => {
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 640, 600); ctx.clip(); earth(340, 1010, 480); ctx.restore();
      stick(340, 530);
      arrow(392, 468, 392, 524, C.d, 4); text('100%', 406, 496, C.d, F.NUM(26), 'left');
      dim(250, 530, 250, 250, 1, null, 0, 0, null, null, C.muted); text('400 km', 238, 390, C.muted, F.NUM(22), 'right');
      saticon(340, 250, 1.6, 0); sat(340, 250, 1);
      grp(fade(t, at('28', 0.5), 0.4), () => {
        ctx.save(); ctx.strokeStyle = C.d; ctx.lineWidth = 2; ctx.setLineDash([5, 5]); ctx.lineJoin = 'round';
        ctx.beginPath(); ctx.moveTo(336, 284); ctx.lineTo(344, 284); ctx.lineTo(344, 336); ctx.lineTo(352, 336); ctx.lineTo(340, 352); ctx.lineTo(328, 336); ctx.lineTo(336, 336); ctx.closePath(); ctx.stroke(); ctx.restore();
        text('? %', 358, 318, C.d, F.NUM(30), 'left');
      });
      const chips = [['≈ 0%', 230, 0], ['≈ 50%', 310, 0.3], ['≈ 90%', 390, 0.5]];
      chips.forEach((c, i) => {
        const p = pop(t, at('29', c[2]));
        popAt(p, 920, c[1], () => {
          const b = chip(c[0], 920, c[1], C.text, 'center', true);
          const pu = Math.sin(Math.PI * lin(t, S('B1') + 1.2 * i, 1.2));
          if (pu > 0) { ctx.save(); rrect(b.x - 3, b.y - 3, b.w + 6, b.h + 6, 999); ctx.strokeStyle = rgba(C.d, 0x55 / 255 * 2 * pu); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
        });
      });
      if (t >= S('B1')) { count(1110, 310, lin(t, S('B1'), 4)); grp(fade(t, E('B1') - 0.6, 0.6), () => text('answer in chapter 1', 920, 462, C.muted, F.SMALL)); }
    });
    // ---- V-Q2 (row 30 .. 32), dims to 25 % in row 32, fades out in T4
    grp(fade(t, S('30'), 0.5) * fadeOut(t, S('T4'), 0.5), () => {
      grp(1 - 0.75 * lin(t, S('32'), 0.4), () => {
        line(80, 520, 600, 520, C.line, 2);
        const house = (x) => { ctx.save(); ctx.fillStyle = C.panel3; ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5; ctx.fillRect(x - 15, 498, 30, 22); ctx.strokeRect(x - 15, 498, 30, 22); ctx.beginPath(); ctx.moveTo(x - 19, 498); ctx.lineTo(x, 484); ctx.lineTo(x + 19, 498); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); };
        house(200); house(450);
        ctx.save(); ctx.fillStyle = C.panel3; ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5; ctx.fillRect(328, 506, 4, 14); ctx.beginPath(); ctx.arc(330, 494, 12, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(129, 124, 18, 0, 2 * Math.PI, true); ctx.clip(); dot(120, 130, 18, C.ice); ctx.restore();   // crescent moon
        saticon(340, 190, 1.6, 0); sat(340, 190, 1);
        const pr = lin(t, S('31'), 0.5);
        if (pr > 0) { partLine(340, 206, 250, 374, pr, hx(C.b, '99'), 2, [6, 6]); partLine(340, 206, 430, 374, pr, hx(C.b, '99'), 2, [6, 6]); }
        const cl = eo3(lin(t, at('30', 0.3), 0.8));
        if (cl > 0) {
          ctx.save(); ctx.translate(-700 * (1 - cl), 0); ctx.fillStyle = hx(C.panel3, 'f2'); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1.5;
          [[150, 400], [250, 396], [350, 402], [450, 396], [545, 400]].forEach((c) => { ctx.beginPath(); ctx.ellipse(c[0], c[1], 70, 30, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); });
          ctx.restore();
        }
        const pf = lin(t, S('31') + 0.4, 0.5);
        if (pf > 0) grp(0.25, () => { partLine(250, 374, 212, 520, pf, C.b, 2, [2, 6]); partLine(430, 374, 468, 520, pf, C.b, 2, [2, 6]); });
        const pq2 = pop(t, at('31', 0.15)); popAt(pq2, 340, 300, () => text('?', 340, 300, C.d, F.DISP(64)));
        [['yes', 270, 0.3], ['no', 350, 0.5]].forEach((c, i) => {
          const p = pop(t, at('31', c[2]));
          popAt(p, 920, c[1], () => {
            const b = chip(c[0], 920, c[1], C.text, 'center', true);
            const pu = Math.sin(Math.PI * lin(t, S('B2') + 2 * i, 2));
            if (pu > 0) { ctx.save(); rrect(b.x - 3, b.y - 3, b.w + 6, b.h + 6, 999); ctx.strokeStyle = rgba(C.d, 0x55 / 255 * 2 * pu); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
          });
        });
        if (t >= S('B2')) { count(1110, 310, lin(t, S('B2'), 4)); grp(fade(t, E('B2') - 0.6, 0.6), () => text('answer in chapter 10', 920, 422, C.muted, F.SMALL)); }
      });
      // row 32 tags under the badges (badges themselves: badges())
      grp(fade(t, S('32') + 0.2, 0.4), () => { text('chapter 1', 560, 340, C.muted, F.SMALL); text('chapter 10', 720, 340, C.muted, F.SMALL); });
    });
  }
  function badges(t) {        // row 32: two question badges; T4: they fly to their seats on the map; T5: fade with the map
    if (t < S('32')) return;
    const fly = eio3(lin(t, S('T4'), 0.8)), out = fadeOut(t, S('T5'), 0.5);
    const seats = [[560, 290, 414, 98, '35', 0], [720, 290, 794, 342, '43', 0.45]];
    seats.forEach((b, i) => {
      const p = pop(t, S('32') + 0.15 * i), x = mixN(b[0], b[2], fly), y = mixN(b[1], b[3], fly);
      let r = mixN(28, 9, fly);
      const bt = at(b[4], b[5]), bo = Math.sin(Math.PI * lin(t, bt, 0.5)); r *= 1 + 0.45 * bo;
      grp(out, () => popAt(p, x, y, () => { ctx.fillStyle = C.sky; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); circle(x, y, r, C.d, mixN(3, 2, fly)); text('?', x, y + r * 0.05, C.d, F.NUM(Math.max(8, 34 * r / 28))); }));
    });
  }

  /* ================================================================== S4 · The road ahead */
  const YK = { A: 112, B: 234, C: 356, D: 478 }, NX = [400, 590, 780, 970, 1160];
  const NODES = [
    ['A', 1, 0, ['Orbital mechanics'], '35', 0], ['A', 2, 1, ['Orbital elements'], '36', 0], ['A', 3, 2, ['Ground track', '& passes'], '36', 0.5],
    ['A', 4, 3, ['Orbit types'], '37', 0], ['A', 5, 4, ['Perturbations', '& maneuvers'], '37', 0.5],
    ['B', 6, 0, ['Time, frames', '& attitude'], '39', 0], ['B', 7, 1, ['Space environment'], '40', 0],
    ['C', 8, 0, ['Optics & imaging'], '42', 0], ['C', 9, 1, ['Signals & RF'], '43', 0], ['C', 10, 2, ['Radar & SAR'], '43', 0.45], ['C', 11, 3, ['GNSS & geolocation'], '44', 0],
    ['D', 12, 0, ['Image processing', '& compression'], '46', 0], ['D', 13, 1, ['Ground station', '& mission chain'], '47', 0]
  ];
  const PARTS = [['A', 'PART A', 'Mechanics & orbits', '34', 1160, null], ['B', 'PART B', 'Satellite & environment', '38', 590, '38'], ['C', 'PART C', 'Remote sensing & signals', '41', 970, '41'], ['D', 'PART D', 'From data to ground', '45', 590, '45']];
  function rowDim(t, k) {        // a part's row dims to 55 % when the next part opens, all back to 100 % in row 48
    const next = { A: '38', B: '41', C: '45', D: null }[k];
    if (!next) return 1;
    return 1 - 0.45 * lin(t, S(next), 0.4) * (1 - lin(t, S('48'), 0.4));
  }
  function markerPos(t) {
    const glide = (t0, y0, y1) => mixN(y0, y1, eio3(lin(t, t0, 0.4)));
    if (t < S('48')) {
      let y = 84;
      y = glide(S('34'), y, YK.A); if (t >= S('38')) y = glide(S('38'), YK.A, YK.B); if (t >= S('41')) y = glide(S('41'), YK.B, YK.C); if (t >= S('45')) y = glide(S('45'), YK.C, YK.D);
      return { x: 96, y: y, a: fade(t, S('33') + 0.8, 0.3) };
    }
    const tj = S('48'), a = t < tj + 0.1 ? 1 - (t - tj) / 0.1 : Math.min(1, (t - tj - 0.1) / 0.1);
    if (t < tj + 0.1) return { x: 96, y: YK.D, a: a };
    const k = (t - tj - 0.2) / 0.25;                 // hop index (0 = on node 1)
    const nodeXY = (i) => [NX[NODES[i][2]], YK[NODES[i][0]]];
    if (k <= 0) { const p = nodeXY(0); return { x: p[0], y: p[1], a: a }; }
    if (k >= 12) { const p = nodeXY(12); return { x: p[0], y: p[1], a: 1 }; }
    const i = Math.floor(k), u = eio3(k - i), p0 = nodeXY(i), p1 = nodeXY(i + 1);
    if (NODES[i][0] === NODES[i + 1][0]) return { x: mixN(p0[0], p1[0], u), y: p0[1], a: 1 };
    const cx = (p0[0] + p1[0]) / 2, cy = (p0[1] + p1[1]) / 2 - 30;      // shallow arc between parts
    return { x: (1 - u) * (1 - u) * p0[0] + 2 * (1 - u) * u * cx + u * u * p1[0], y: (1 - u) * (1 - u) * p0[1] + 2 * (1 - u) * u * cy + u * u * p1[1], a: 1 };
  }
  function scene4(t) {
    // skeleton (row 33)
    const ps = eo3(lin(t, S('33'), 0.8));
    line(96, 84, 96, mixN(84, 520, ps), C.line, 2);
    const pi = pop(t, S('33') + 0.5); popAt(pi, 96, 58, () => saticon(96, 58, 1.2, 0));
    const pgs = pop(t, S('33') + 0.8); popAt(pgs, 96, 546, () => grp(0.45 + 0.55 * fade(t, S('47'), 0.4), () => gs(96, 556, C.c, 120, 530)));
    grp(fade(t, S('33') + 0.6, 0.4), () => text('13 chapters · 4 parts', 1232, 56, C.muted, F.SMALL, 'right'));
    PARTS.forEach((pp, j) => {
      const k = pp[0], y = YK[k], col = PART[k], open = t >= S(pp[3]);
      grp(rowDim(t, k), () => {
        // rail
        const pr = eo3(lin(t, S(pp[3]), 0.6)); if (pr > 0) line(96, y, mixN(96, pp[4], pr), y, hx(col, '88'), 2);
        // stop on the spine
        const pst = pop(t, S('33') + 0.6 + 0.08 * j);
        popAt(pst, 96, y, () => { ctx.fillStyle = C.sky; ctx.beginPath(); ctx.arc(96, y, 9, 0, 2 * Math.PI); ctx.fill(); if (open) grp(fade(t, S(pp[3]) + 0.3, 0.3), () => dot(96, y, 9, col)); circle(96, y, 9, open ? col : C.line, 2); });
        // header
        grp(fade(t, S(pp[3]) + 0.2, 0.4), () => { text(pp[1], 132, y - 40, col, F.NUM(20), 'left'); text(pp[2], 132, y - 18, C.text, F.UI(17), 'left'); });
        // nodes
        NODES.filter((n) => n[0] === k).forEach((n) => {
          const x = NX[n[2]], idx = n[1] - 1, ph = fade(t, S('33') + 1.0 + 0.05 * idx, 0.3);
          grp(ph, () => { ctx.fillStyle = C.sky; ctx.beginPath(); ctx.arc(x, y, 11, 0, 2 * Math.PI); ctx.fill(); circle(x, y, 11, C.line, 1.5); });
          const pn = pop(t, at(n[4], n[5]));
          popAt(pn, x, y, () => { dot(x, y, 15, col); text(String(n[1]), x, y + 1, C.sky, F.NUM(18)); });
          grp(fade(t, at(n[4], n[5]) + 0.1, 0.4), () => n[3].forEach((s, li) => text(s, x, y + 36 + 20 * li, C.text, F.UI(17))));
          // row 48: a ring as the marker arrives
          const ta = S('48') + 0.2 + 0.25 * idx, rp = lin(t, ta, 0.4);
          if (rp > 0 && rp < 1) circle(x, y, 15 + 15 * rp, rgba(col, (0x88 / 255) * (1 - rp)), 2);
        });
      });
    });
    const m = markerPos(t); grp(m.a, () => sat(m.x, m.y, 1));
  }

  /* ================================================================== S5 · Follow one image */
  const ST = [[250, 'A', 'orbit'], [510, 'B', 'satellite'], [770, 'C', 'sensors'], [1030, 'D', 'ground']];
  function scene5(t) {
    const chainA = fadeOut(t, at('52', 0.45), 0.6);
    const tileX = t < S('50') ? 170 : mixN(170, 1066, lin(t, S('50'), DD('50')));
    grp(chainA, () => {
      grp(fade(t, S('T5') + 0.3, 0.5), () => line(250, 280, 1030, 280, C.line, 2));
      // coloured line behind the tile
      ST.forEach((s, i) => { const x1 = s[0], x2 = Math.min(i < 3 ? ST[i + 1][0] : 1030, tileX); if (x2 > x1 && t >= S('50')) line(x1, 280, x2, 280, PART[s[1]], 2.5); });
      ST.forEach((s, i) => {
        const ton = t >= S('50') ? S('50') + clamp((s[0] - 40 - 170) / (1066 - 170)) * DD('50') : 1e9;
        const p = pop(t, ton), col = PART[s[1]];
        popAt(p, s[0], 280, () => {
          if (i === 0) { earth(250, 280, 16); circle(250, 280, 28, C.a, 2); const a = 2 * Math.PI * (t - ton) / 4; dot(250 + 28 * Math.cos(a), 280 + 28 * Math.sin(a), 3, C.a); }
          if (i === 1) saticon(510, 280, 1.8, 0, C.e);
          if (i === 2) { tri([770, 268], [752, 308], [788, 308], hx(C.b, '33'), hx(C.b, '88'), 1); saticon(770, 262, 1.2, 0); }
          if (i === 3) { gs(1030, 304, C.c, 1010, 270); ctx.save(); ctx.strokeStyle = C.c; ctx.lineWidth = 2; rrect(1049, 256, 34, 24, 3); ctx.stroke(); line(1066, 280, 1066, 288, C.c, 2); line(1058, 288, 1074, 288, C.c, 2); ctx.restore(); }
        });
        grp(fade(t, ton + 0.1, 0.4), () => { text(s[1], s[0], 212, col, F.NUM(22)); text(s[2], s[0], 350, C.text, F.LABEL); });
        const pk = pop(t, S('51') + 0.3 * i);
        popAt(pk, s[0], 180, () => { ctx.save(); ctx.strokeStyle = C.ok; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(s[0] - 9, 180); ctx.lineTo(s[0] - 3, 186); ctx.lineTo(s[0] + 9, 173); ctx.stroke(); ctx.restore(); });
      });
      [['STAY', C.a, 380], ['SEE', C.b, 770], ['SEND', C.c, 1030]].forEach((w) => { const p = pop(t, at('51', 0.5)); popAt(p, w[2], 420, () => text(w[0], w[2], 420, w[1], F.NUM(34))); });
      // mini map + "start here"
      for (let j = 0; j < 13; j++) {
        const col = j < 5 ? C.a : j < 7 ? C.e : j < 11 ? C.b : C.c, p = pop(t, S('52') + j / 12 * 1.0 * 0.9);
        popAt(p, 280 + 60 * j, 500, () => dot(280 + 60 * j, 500, 7, col));
      }
      const pr = pop(t, S('52') + 1.0); popAt(pr, 280, 500, () => circle(280, 500, 13, C.star, 2.5));
      grp(fade(t, S('52') + 1.1, 0.3), () => text('start here', 280, 534, C.text, F.SMALL));
      // the tile: gold until row 52, docks into the screen at the end of row 50
      if (t >= S('49')) {
        const p = pop(t, S('49')), dock = lin(t, E('50') - 0.6, 0.6), sc = mixN(1, 0.5, eio3(dock)), y = mixN(280, 268, eio3(dock));
        const gold = 1 - fade(t, S('52') + 0.9, 0.4);
        popAt(p, tileX, y, () => tile(tileX, y, mix(C.text, C.star, gold), sc));
        grp(fade(t, S('49') + 0.2, 0.3) * fadeOut(t, S('50'), 0.3), () => text('one image', 170, 322, C.text, F.SMALL));
      }
    });
    // end card on V-LIMB (row 52 from 0.45 D)
    const endA = fade(t, at('52', 0.45), 0.6);
    grp(endA, () => {
      const t0 = at('52', 0.45), th = mixN(-10, 6, lin(t, t0, DUR - t0));
      vLimbBase(t);
      const goldS = 1 - fade(t, S('53'), 0.4);
      satOnLimb(th, goldS);
      const pk = pop(t, at('52', 0.45) + 0.2); popAt(pk, 640, 150, () => text('CHAPTER 1', 640, 150, C.a, F.NUM(26), 'center', { ls: '0.14em' }));
      const pt = pop(t, at('52', 0.45) + 0.35, 0.5); popAt(pt, 640, 222, () => text('Orbital mechanics', 640, 222, C.text, F.DISP(84)));
      const pb = pop(t, S('53'));
      popAt(pb, 640, 300, () => {
        const g = ctx.createLinearGradient(0, 272, 0, 328); g.addColorStop(0, C.starHot); g.addColorStop(0.45, C.star); g.addColorStop(1, C.starDeep);
        ctx.save(); ctx.shadowColor = 'rgba(244,199,103,.45)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10; rrect(540, 272, 200, 56, 999); ctx.fillStyle = g; ctx.fill(); ctx.restore();
        text('START', 640, 301, C.onStar, F.UI(24, 700));
      });
    });
  }

  /* ------------------------------------------------------------------ frame */
  function draw(t, opts) {
    opts = opts || {};
    ctx.setTransform(K, 0, 0, K, 0, 0); ctx.globalAlpha = 1;
    bg(); stars(t);
    // scenes with their cross-fades
    if (t < E('9') + 0.8) grp(fadeOut(t, S('T2'), 0.8), () => scene1(t));
    if (t >= S('T2') && t < S('T3') + 0.8) grp(fade(t, S('T2'), 0.8) * fadeOut(t, S('T3'), 0.8), () => scene2(t));
    if (t >= S('T3') && t < S('T4') + 0.6) grp(fade(t, S('T3'), 0.8), () => scene3(t));
    if (t >= S('T4') && t < S('T5') + 0.6) grp(fadeOut(t, S('T5'), 0.5), () => scene4(t));
    badges(t);
    if (t >= S('T5')) scene5(t);
    tagLayer(t);
    if (opts.captions !== false) captions(t);
    // fade in from and out to plain --sky
    const veil = Math.max(1 - lin(t, 0, 0.8), lin(t, DUR - 0.8, 0.8));
    if (veil > 0) { ctx.globalAlpha = veil; ctx.fillStyle = C.sky; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  }

  function init(tl, scale, canvas) {
    TL = tl; R = {}; tl.rows.forEach((r) => { R[r.id] = r; }); DUR = tl.duration; FPS = tl.fps || 30; K = scale || 1;
    cvs = canvas || document.getElementById('cv') || document.createElement('canvas');
    cvs.width = Math.round(W * K); cvs.height = Math.round(H * K); ctx = cvs.getContext('2d');
    W0 = 360 / DD('10');
    // stars (seed 1969)
    let rnd = prng(1969); STARS = [];
    for (let i = 0; i < 160; i++) { const u = rnd(); STARS.push({ x: rnd() * W, y: rnd() * 600, r: 0.6 + rnd() * 1.0, a: 0.25 + rnd() * 0.6, c: u < 0.8 ? '#ffffff' : u < 0.9 ? C.ice : C.starHot, T: 2 + rnd() * 3, ph: rnd() * 2 * Math.PI }); }
    // city lights on the ground view: 70 dots in three clusters
    rnd = prng(72); CITY_G = [];
    const cl = [240, 690, 1080];
    for (let i = 0; i < 70; i++) { const cx = cl[i % 3] + (rnd() + rnd() + rnd() - 1.5) * 120, gy = groundY(clamp(cx, 0, 1280)); CITY_G.push({ x: cx, y: gy + 6 + Math.pow(rnd(), 1.4) * Math.max(4, 590 - gy - 6), r: 1 + rnd() * 0.6, a: 0.2 + rnd() * 0.25 }); }
    // city lights on the limb: 90 dots inside the disk, y 458..590, in clusters
    rnd = prng(458); CITY_L = [];
    const lc = [[230, 520], [520, 480], [700, 560], [930, 500], [1130, 545]];
    while (CITY_L.length < 90) {
      const c = lc[CITY_L.length % lc.length], x = c[0] + (rnd() + rnd() - 1) * 110, y = c[1] + (rnd() + rnd() - 1) * 40;
      const r0 = Math.hypot(x - 640, y - 1750); if (y < 458 || y > 590 || r0 > 1296) continue;
      CITY_L.push({ x: x, y: y, r: 1 + rnd() * 0.6, a: 0.2 + rnd() * 0.25, ang: Math.atan2(x - 640, 1750 - y) / D2R });
    }
    // satellite swarm: 262 in the low shell (60 % at 450..650 km), 14 navigation, 24 geostationary
    rnd = prng(15000); DOTS = [];
    const kOf = (ratio) => Math.pow(RAT.st / ratio, 1.5);
    for (let i = 0; i < 262; i++) { const ratio = rnd() < 0.6 ? (161 + rnd() * 4) / 150 : (154.5 + rnd() * 42.5) / 150; DOTS.push({ ratio: ratio, phi: rnd() * 360, k: kOf(ratio) }); }
    const lowFirst = DOTS.slice(0, 40), lowRest = DOTS.slice(40);
    const far = [];
    for (let i = 0; i < 14; i++) far.push({ ratio: RAT.nav, phi: rnd() * 360, k: kOf(RAT.nav) });
    for (let i = 0; i < 24; i++) far.push({ ratio: RAT.geo, phi: rnd() * 360, k: kOf(RAT.geo) });
    const rest = lowRest.concat(far); for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const x = rest[i]; rest[i] = rest[j]; rest[j] = x; }
    DOTS = lowFirst.concat(rest);
    DOTS.forEach((d, i) => { d.t0 = i < 40 ? S('11') + i * (DD('11') - 0.3) / 40 : S('12') + (i - 40) / 260 * 0.6 * DD('12'); });
    // TAG states: [from, to, lines, per-line fade-in times]
    TAGS.length = 0;
    TAGS.push([0, S('4'), ['illustration', 'speed exaggerated'], [0, S('2')]]);
    TAGS.push([S('4'), S('9') + 0.3, ['altitude to scale', 'station enlarged · speed exaggerated']]);
    TAGS.push([S('10'), S('12'), ['altitude to scale', 'speed exaggerated']]);
    TAGS.push([S('12'), S('13'), ['1 dot ≈ 50 satellites', 'positions illustrative']]);
    TAGS.push([S('13'), S('T3') + 0.4, ['distances to scale', 'satellites enlarged']]);
    TAGS.push([S('25'), S('28'), ['speed exaggerated', 'station enlarged']]);
    TAGS.push([S('28'), S('T4') + 0.4, ['not to scale']]);
    return { w: cvs.width, h: cvs.height, frames: Math.round(DUR * FPS), duration: DUR };
  }
  function frame(i, type, q) { draw(i / FPS); return cvs.toDataURL(type || 'image/png', q); }
  global.OPENING = { init: init, draw: draw, frame: frame, rows: () => R };
})(typeof window !== 'undefined' ? window : globalThis);
