/* Chapter 1 videos: the shared kit (constants, props, layout helpers, formulas), loaded after core.js and before a video's
   scene file (ch01_opening.js, ch01_t1.js ...). Classic script: the scene file sees everything declared here.
   Props are drawn in the 1280x720 design space; reading-order layouts use X() / RX() / AL() from core.js. */
'use strict';
const RE = 6371, H_ISS = 420, R_GEO = 42164;
const K_ISS = (RE + H_ISS) / RE;                 // orbit radius of the station in Earth radii (1.066)
const F_SYM = 'italic 600 30px "STIX Two Text"', F_MATH = (s) => '400 ' + s + 'px "STIX Two Math"';
const smooth = (t, t0, d) => eio3(lin(t, t0, d));
const polar = (cx, cy, r, th) => [cx + r * Math.sin(th), cy - r * Math.cos(th)];   // th: clockwise from the top (radians)

/* ------------------------------------------------------------------ props */
function keyIcon(x, y, s, rot) {          // a house key, bow centre at (x, y), hanging down
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
  ctx.strokeStyle = C.star; ctx.lineWidth = 3.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.arc(0, 0, 11, 0, 2 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 11); ctx.lineTo(0, 47); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 31); ctx.lineTo(8, 31); ctx.lineTo(8, 36); ctx.lineTo(4, 36); ctx.lineTo(4, 40); ctx.lineTo(9, 40); ctx.lineTo(9, 45); ctx.lineTo(0, 45); ctx.stroke();
  ctx.restore();
}
function stoneIcon(x, y, rot) {           // centre (x, y), about 34 x 24
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  ctx.beginPath(); [[-17, 4], [-12, -9], [-2, -12], [11, -9], [17, 1], [12, 11], [-4, 12], [-14, 10]].forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
  ctx.closePath(); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
}
function appleIcon(x, y, rot) {           // centre (x, y), radius 14
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
  ctx.fillStyle = '#e8605e'; ctx.beginPath(); ctx.moveTo(0, -9);
  ctx.bezierCurveTo(8, -16, 18, -8, 15, 3); ctx.bezierCurveTo(13, 12, 6, 16, 0, 13); ctx.bezierCurveTo(-6, 16, -13, 12, -15, 3); ctx.bezierCurveTo(-18, -8, -8, -16, 0, -9); ctx.fill();
  line(0, -9, 2, -18, C.ink2, 2.2);
  ctx.fillStyle = C.c; ctx.beginPath(); ctx.ellipse(7, -16, 6, 3, -0.5, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
}
function planeIcon(x, y, s, rot, flip) {  // side view, nose to +x (flip: nose to -x); centre (x, y)
  ctx.save(); ctx.translate(x, y); if (flip) ctx.scale(-1, 1); ctx.rotate(rot || 0); ctx.scale(s, s);
  ctx.fillStyle = C.ink2;
  ctx.beginPath(); ctx.moveTo(-40, -3); ctx.lineTo(30, -5); ctx.quadraticCurveTo(44, -3, 44, 0); ctx.quadraticCurveTo(44, 4, 30, 5); ctx.lineTo(-36, 4); ctx.closePath(); ctx.fill();   // fuselage
  ctx.beginPath(); ctx.moveTo(-40, -3); ctx.lineTo(-46, -19); ctx.lineTo(-38, -19); ctx.lineTo(-28, -4); ctx.closePath(); ctx.fill();   // fin
  ctx.fillStyle = C.muted; ctx.beginPath(); ctx.moveTo(-4, 1); ctx.lineTo(10, 1); ctx.lineTo(-6, 12); ctx.lineTo(-14, 12); ctx.closePath(); ctx.fill();   // wing
  ctx.fillStyle = C.sky; for (let i = 0; i < 6; i++) dot(22 - i * 8, -1, 1.4, C.sky);   // windows
  ctx.restore();
}
function puff(x, y, t, t0, col) {          // a small landing puff
  const u = lin(t, t0, 0.5); if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha *= 1 - u; ctx.strokeStyle = col || C.ink2; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, 6 + 22 * u, 3 + 6 * u, 0, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore();
}
function issTop(cx, cy, s, rot) {         // the space station from above, 1 unit = 1 m (109 m truss, 73 m of modules), centre (cx, cy)
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot || 0); ctx.scale(s, s);
  const lw = 1.4 / s;
  ctx.lineJoin = 'round';
  // modules along the flight direction (y), the Russian segment aft (negative y)
  const mod = (x, y, w, h) => { rrect(x, y, w, h, Math.min(w, h) / 2); ctx.fillStyle = C.panel3; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = lw; ctx.stroke(); };
  ctx.fillStyle = hx(C.a, '88'); ctx.fillRect(-16, -31, 12, 3.4); ctx.fillRect(4, -31, 12, 3.4);   // the service module's small arrays
  mod(-2.2, -36, 4.4, 13); mod(-2.1, -23, 4.2, 12.5); mod(-2.3, -10.5, 4.6, 8); mod(-2.2, -2.5, 4.4, 17); mod(-2.3, 14.5, 4.6, 8);
  mod(-13.5, 15.6, 11.2, 4.4); mod(2.3, 15.6, 13, 4.4); mod(-2, 22.5, 4, 14.5);
  // the truss across, and the radiators
  ctx.fillStyle = C.ink2; ctx.fillRect(-54.5, -1.1, 109, 2.2);
  ctx.fillStyle = hx(C.text, '55'); ctx.fillRect(-26, -12, 5, 10); ctx.fillRect(21, -12, 5, 10);
  // eight solar array wings, 34 x 11.6 m, two pairs on each outer truss segment
  [-48.5, -35, 35, 48.5].forEach((x) => [-1, 1].forEach((sg) => {
    const y0 = sg < 0 ? -36.6 : 2.6;
    const g = ctx.createLinearGradient(x - 5.8, 0, x + 5.8, 0); g.addColorStop(0, hx(C.a, 'aa')); g.addColorStop(1, hx(C.a, '66'));
    ctx.fillStyle = g; ctx.fillRect(x - 5.8, y0, 11.6, 34);
    ctx.strokeStyle = hx(C.a, 'ee'); ctx.lineWidth = lw; ctx.strokeRect(x - 5.8, y0, 11.6, 34);
    ctx.strokeStyle = hx(C.sky, '88'); ctx.lineWidth = lw * 0.8; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + 34); ctx.stroke();
    ctx.fillStyle = C.ink2; ctx.fillRect(x - 0.6, sg < 0 ? -2.6 : 1.1, 1.2, 1.5);
  }));
  ctx.restore();
}
function soccerField(cx, cy, s, a) {      // 105 x 68 m pitch, s px per metre
  grp(a, () => {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    const lw = 1.5 / s; ctx.strokeStyle = hx(C.c, 'cc'); ctx.lineWidth = lw;
    ctx.fillStyle = hx(C.c, '1c'); ctx.fillRect(-52.5, -34, 105, 68); ctx.strokeRect(-52.5, -34, 105, 68);
    for (let i = -5; i <= 4; i += 2) { ctx.fillStyle = hx(C.c, '10'); ctx.fillRect(i * 10.5, -34, 10.5, 68); }
    ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(0, 34); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 9.15, 0, 2 * Math.PI); ctx.stroke();
    [-1, 1].forEach((sg) => { ctx.strokeRect(sg < 0 ? -52.5 : 52.5 - 16.5, -20.16, 16.5, 40.32); ctx.strokeRect(sg < 0 ? -52.5 : 52.5 - 5.5, -9.16, 5.5, 18.32); });
    ctx.restore();
  });
}
function basketball(cx, cy, r) {
  const g = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r);
  g.addColorStop(0, '#f0a052'); g.addColorStop(1, '#a8501c');
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill(); ctx.clip();
  ctx.strokeStyle = 'rgba(20,10,4,.85)'; ctx.lineWidth = r * 0.028;
  ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
  [-1, 1].forEach((sg) => { ctx.beginPath(); ctx.ellipse(cx + sg * r * 1.12, cy, r * 0.72, r * 0.98, 0, 0, 2 * Math.PI); ctx.stroke(); });
  ctx.restore();
}
const MTN = [[-1, 0], [-0.78, 0.2], [-0.64, 0.16], [-0.48, 0.42], [-0.34, 0.36], [-0.17, 0.78], [-0.08, 0.72], [0, 1], [0.12, 0.84], [0.27, 0.56], [0.4, 0.62], [0.58, 0.3], [0.74, 0.33], [1, 0]];
function mountain(cx, cy, R, hPx, half) { // a jagged peak of height hPx on top of the planet (cx, cy, R); feet at +-half radians
  const path = () => {
    ctx.beginPath();
    MTN.forEach(([a, h], i) => { const P = polar(cx, cy, R - 1 + h * hPx, a * half); i ? ctx.lineTo(P[0], P[1]) : ctx.moveTo(P[0], P[1]); });
    for (let a = half; a >= -half; a -= half / 8) { const P = polar(cx, cy, R - 6, a); ctx.lineTo(P[0], P[1]); }
    ctx.closePath();
  };
  ctx.save(); path();
  const g = ctx.createLinearGradient(0, cy - R - hPx, 0, cy - R + 6); g.addColorStop(0, '#46526f'); g.addColorStop(1, C.panel3);
  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = C.ink2; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.clip(); ctx.beginPath(); ctx.arc(cx, cy, R + hPx * 2, 0, 2 * Math.PI); ctx.arc(cx, cy, R + hPx * 0.7, 0, 2 * Math.PI, true);
  ctx.fillStyle = hx(C.text, 'd0'); ctx.fill('evenodd');                                                       // snow above 70 %
  ctx.restore();
}
function cannon(mx, my) {                 // muzzle at (mx, my), firing to +x
  ctx.save(); ctx.translate(mx, my);
  ctx.fillStyle = C.ink2; rrect(-30, -5.5, 30, 11, 4); ctx.fill(); ctx.fillStyle = C.text; ctx.fillRect(-3, -6.5, 3, 13);
  circle(-20, 7, 6.5, C.text, 2.2); ctx.fillStyle = C.panel3; ctx.beginPath(); ctx.arc(-20, 7, 5, 0, 2 * Math.PI); ctx.fill();
  ctx.restore();
}
function astronaut(x, y, s, rot, armsOut) {   // centre (x, y); feet at y + 56 s when upright
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s);
  ctx.strokeStyle = C.text; ctx.fillStyle = '#d9dde6'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  rrect(-24, -24, 8, 34, 3); ctx.fillStyle = C.muted; ctx.fill();                    // backpack
  ctx.fillStyle = '#d9dde6';
  rrect(-15, 18, 12, 38, 5); ctx.fill(); rrect(3, 18, 12, 38, 5); ctx.fill();          // legs
  rrect(-17, -26, 34, 48, 9); ctx.fill();                                              // body
  ctx.lineWidth = 7; ctx.strokeStyle = '#d9dde6';
  if (armsOut) { ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(-48, -10); ctx.moveTo(14, -18); ctx.lineTo(48, -10); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(-30, 4); ctx.moveTo(14, -18); ctx.lineTo(30, 4); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, -42, 15, 0, 2 * Math.PI); ctx.fillStyle = '#e8ebf1'; ctx.fill();   // helmet
  ctx.beginPath(); ctx.ellipse(3, -42, 10, 8, 0, 0, 2 * Math.PI); ctx.fillStyle = C.starDeep; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -45, 4, 2.4, -0.5, 0, 2 * Math.PI); ctx.fillStyle = hx(C.starHot, 'aa'); ctx.fill();
  ctx.restore();
}
function hammerIcon(x, y) {               // grip at (x, y), hanging down
  line(x, y, x, y + 36, '#b07a45', 4.5); ctx.save(); ctx.fillStyle = C.ink2; rrect(x - 13, y + 33, 26, 10, 2); ctx.fill(); ctx.restore();
}
function featherIcon(x, y) {              // quill tip at (x, y), hanging down
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = hx(C.text, 'dd'); ctx.beginPath(); ctx.moveTo(0, 4); ctx.bezierCurveTo(12, 12, 13, 32, 2, 46); ctx.bezierCurveTo(-9, 32, -10, 14, 0, 4); ctx.fill();
  ctx.strokeStyle = C.muted; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(2, 24, 2, 46); ctx.stroke();
  ctx.restore();
}
function pillarIcon(x, y, s) {            // a support column, base centre (x, y)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = C.panel3; ctx.strokeStyle = C.ink2; ctx.lineWidth = 2;
  ctx.fillRect(-14, -6, 28, 6); ctx.strokeRect(-14, -6, 28, 6); ctx.fillRect(-9, -40, 18, 34); ctx.strokeRect(-9, -40, 18, 34);
  ctx.fillRect(-14, -46, 28, 6); ctx.strokeRect(-14, -46, 28, 6); ctx.restore();
}
function sym(s, x, y, col, size) { text(s, x, y, col, F_SYM.replace('30px', (size || 30) + 'px'), 'center'); }
function fitLines(s, font, maxW) {        // one line, or two split near the middle
  if (measure(s, font) <= maxW) return [s];
  const w = s.split(' '); let best = 1, bd = 1e9;
  for (let i = 1; i < w.length; i++) { const d = Math.abs(measure(w.slice(0, i).join(' '), font) - measure(w.slice(i).join(' '), font)); if (d < bd) { bd = d; best = i; } }
  return [w.slice(0, best).join(' '), w.slice(best).join(' ')];
}
function checkLine(s, x, y, a, col) {     // a done item in reading order: a check mark, then the text
  grp(a, () => { checkMark(X(x), y, 1.2, col || C.ok); text(T(s), X(x + 26), y + 1, C.text, F.UI(24, 600), AL('left')); });
}

/* ------------------------------------------------------------------ falling props, ground */
const GROUND = 520, GPX = 1700;          // ground line; px/s^2 of the falling props
function fallY(t, t0, y0, y1) {          // free fall released at t0: {y, landed, tl (landing time)}
  const tl = t0 + Math.sqrt(2 * (y1 - y0) / GPX);
  if (t <= t0) return { y: y0, landed: false, tl: tl };
  if (t >= tl) return { y: y1, landed: true, tl: tl };
  return { y: y0 + 0.5 * GPX * (t - t0) * (t - t0), landed: false, tl: tl };
}
function groundBand(oy) {
  const y = GROUND + oy; if (y >= H) return;
  const g = ctx.createLinearGradient(0, y, 0, H); g.addColorStop(0, '#0e1730'); g.addColorStop(1, C.skySunk);
  ctx.fillStyle = g; ctx.fillRect(0, y, W, H - y); line(0, y, W, y, C.line, 2);
}

/* ------------------------------------------------------------------ more props (topic videos) */
function planeTop(x, y, s, rot) {         // a plane seen from above, nose to -y (north) when rot = 0; centre (x, y)
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(s, s); ctx.fillStyle = C.ink2; ctx.strokeStyle = C.text; ctx.lineWidth = 1 / s;
  ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(4.5, -27, 4.5, -18); ctx.lineTo(4.5, -6); ctx.lineTo(30, 5); ctx.lineTo(30, 10); ctx.lineTo(4.5, 4);
  ctx.lineTo(3.5, 19); ctx.lineTo(11, 25); ctx.lineTo(11, 28.5); ctx.lineTo(0, 26.5); ctx.lineTo(-11, 28.5); ctx.lineTo(-11, 25); ctx.lineTo(-3.5, 19);
  ctx.lineTo(-4.5, 4); ctx.lineTo(-30, 10); ctx.lineTo(-30, 5); ctx.lineTo(-4.5, -6); ctx.lineTo(-4.5, -18); ctx.quadraticCurveTo(-4.5, -27, 0, -30);
  ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
}
function carIcon(x, y, s, col) {          // side view, nose to +x; (x, y) = road contact under the middle of the car
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = col || C.b; ctx.beginPath(); ctx.moveTo(-44, -10); ctx.lineTo(-44, -24); ctx.quadraticCurveTo(-42, -28, -36, -28); ctx.lineTo(-22, -29);
  ctx.lineTo(-12, -42); ctx.lineTo(14, -42); ctx.lineTo(26, -29); ctx.lineTo(40, -26); ctx.quadraticCurveTo(46, -24, 46, -18); ctx.lineTo(46, -10); ctx.closePath(); ctx.fill();
  ctx.fillStyle = hx(C.sky, 'cc'); ctx.beginPath(); ctx.moveTo(-17, -30); ctx.lineTo(-10, -39); ctx.lineTo(-1, -39); ctx.lineTo(-1, -30); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(3, -30); ctx.lineTo(3, -39); ctx.lineTo(12, -39); ctx.lineTo(20, -30); ctx.closePath(); ctx.fill();
  [-27, 28].forEach((wx) => { dot(wx, -9, 9, C.skySunk); circle(wx, -9, 9, C.ink2, 2); dot(wx, -9, 3, C.muted); });
  ctx.restore();
}
function readout(lbl, val, x, y, col, w) {   // a value card: a small label over a big number, centred on (x, y)
  const vf = F.SN(34);
  w = w || Math.max(176, measure(val, vf) + 52, measure(lbl, F.SMALL) + 40);
  card(x - w / 2, y - 47, w, 94, null, 'e0');
  text(lbl, x, y - 22, C.muted, F.SMALL); text(val, x, y + 15, col || C.text, vf);
  return w;
}
function numChip(s, x, y, col, anchor) {   // a pill with a number in Noto Sans (the campus number font's zero reads as an 8 when small)
  const f = F.SN(30), w = measure(s, f) + 44, h = 54, x0 = anchor === 'right' ? x - w : anchor === 'left' ? x : x - w / 2;
  ctx.save(); rrect(x0, y - h / 2, w, h, 999); ctx.fillStyle = hx(C.panel, 'd9'); ctx.fill(); ctx.strokeStyle = C.hair2; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  text(s, x0 + w / 2, y + 1, col || C.text, f); return w;
}
function vlabel(s, x, y, col, size) {      // a vector's symbol (italic, Latin), on a sky pad so that it reads over lines
  const f = F_SYM.replace('30px', (size || 30) + 'px'), w = measure(s, f);
  ctx.save(); ctx.fillStyle = hx(C.sky, 'b0'); rrect(x - w / 2 - 5, y - (size || 30) * 0.5, w + 10, (size || 30) * 1.0, 6); ctx.fill(); ctx.restore();
  text(s, x, y, col, f, 'center');
}
function angleArc(cx, cy, r, th0, th1, col, p) {   // an arc from th0 to th1 (clockwise from the top, radians), drawn to fraction p
  if (p !== undefined && p <= 0) return;
  const e = th0 + (th1 - th0) * (p === undefined ? 1 : p);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath();
  ctx.arc(cx, cy, r, th0 - Math.PI / 2, e - Math.PI / 2, e < th0); ctx.stroke(); ctx.restore();
}

/* ------------------------------------------------------------------ formulas */
// A formula is a list of items, always set left to right (also in Hebrew): 'v' 'GM' (Latin letters, italic),
// '=' '+' '−' '×' (operators, spaced), '2' 'Δ' 'π' '(' (upright), '~−' (unary minus), '^2' (superscript), '_1' (subscript),
// ['/', [numerator], [denominator]] and ['√', [items]], 'ṁ' (an italic m with a dot) and '!ln' (Latin set upright).
// formula() draws it with its math axis (the fraction bars) at y.
const FX_I = (s) => 'italic 400 ' + s + 'px "STIX Two Text"', FX_R = (s) => '400 ' + s + 'px "STIX Two Text"';
function mBox(n, sz) {
  if (Array.isArray(n) && n[0] === '/') {
    const a = mRow(n[1], sz * 0.92), b = mRow(n[2], sz * 0.92), g = sz * 0.16, w = Math.max(a.w, b.w) + sz * 0.36;
    return { w: w, up: a.up + a.dn + g, dn: b.up + b.dn + g, draw: (x, y, col) => {
      a.draw(x + (w - a.w) / 2, y - g - a.dn, col); b.draw(x + (w - b.w) / 2, y + g + b.up, col);
      line(x + sz * 0.08, y, x + w - sz * 0.08, y, col, Math.max(1.6, sz * 0.045));
    } };
  }
  if (Array.isArray(n) && n[0] === '√') {
    const a = mRow(n[1], sz), rw = sz * 0.62, top = a.up + sz * 0.14;
    return { w: rw + a.w + sz * 0.14, up: top + sz * 0.06, dn: a.dn + sz * 0.06, draw: (x, y, col) => {
      ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.6, sz * 0.045); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x + sz * 0.04, y + sz * 0.02); ctx.lineTo(x + rw * 0.28, y - sz * 0.06); ctx.lineTo(x + rw * 0.56, y + a.dn);
      ctx.lineTo(x + rw * 0.92, y - top); ctx.lineTo(x + rw + a.w + sz * 0.12, y - top); ctx.stroke(); ctx.restore();
      a.draw(x + rw + sz * 0.04, y, col);
    } };
  }
  if (Array.isArray(n)) return mRow(n, sz);
  if (n[0] === '^' || n[0] === '_') {
    const sup = n[0] === '^', b = mBox(n.slice(1), sz * 0.62), dy = sup ? -sz * 0.4 : sz * 0.26;
    return { w: b.w + sz * 0.05, up: sup ? b.up - dy : 0, dn: sup ? 0 : b.dn + dy, draw: (x, y, col) => b.draw(x + sz * 0.03, y + dy, col) };
  }
  if (n === 'ṁ') {                                  // 'ṁ' (mass flow rate): an italic m with a dot above (STIX here has no U+1E41)
    const m = mBox('m', sz);
    return { w: m.w, up: m.up + sz * 0.24, dn: m.dn, draw: (x, y, col) => { m.draw(x, y, col); dot(x + m.w * 0.56, y - sz * 0.6, Math.max(1.6, sz * 0.055), col); } };
  }
  if (n[0] === '~') n = n.slice(1);                 // '~−': an upright sign without the operator spacing (a unary minus)
  else if (n[0] === '!' && n.length > 1) { n = n.slice(1); var upright = true; }   // '!ln': Latin letters set upright (a function name)
  else var op = /^[=+−×·≈<>]$/.test(n);
  const latin = /^[A-Za-z]+$/.test(n) && !upright, font = latin ? FX_I(sz) : FX_R(sz), px = op ? sz * 0.26 : latin ? sz * 0.03 : upright ? sz * 0.06 : 0;
  const w = measure(n, font) + 2 * px;
  return { w: w, up: sz * 0.46, dn: sz * 0.3, draw: (x, y, col) => {
    ctx.save(); ctx.font = font; ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.direction = 'ltr';
    ctx.fillText(n, x + px, y + sz * 0.3); ctx.restore();
  } };
}
function mRow(items, sz) {
  const bs = items.map((n) => mBox(n, sz));
  return { w: bs.reduce((s, b) => s + b.w, 0), up: Math.max(0, ...bs.map((b) => b.up)), dn: Math.max(0, ...bs.map((b) => b.dn)),
    draw: (x, y, col) => { let cx = x; bs.forEach((b) => { b.draw(cx, y, col); cx += b.w; }); } };
}
function formula(items, x, y, sz, col, align) {   // returns the box {x, w, up, dn}
  const b = mRow(items, sz), x0 = align === 'left' ? x : align === 'right' ? x - b.w : x - b.w / 2;
  b.draw(x0, y, col || C.text); return { x: x0, w: b.w, up: b.up, dn: b.dn };
}
function formulaCard(items, x, y, sz, col, a) {    // a formula on a card, centred on (x, y)
  const b = mRow(items, sz), w = b.w + sz * 1.1, h = b.up + b.dn + sz * 0.7;
  grp(a === undefined ? 1 : a, () => { card(x - w / 2, y - b.up - sz * 0.35, w, h, null, 'e6'); b.draw(x - b.w / 2, y, col || C.text); });
}

/* ------------------------------------------------------------------ cards of a topic video */
Object.assign(DICT, { 'THREE THINGS TO TAKE AWAY': 'שלושה דברים לקחת מהנושא', 'NEXT TOPIC': 'הנושא הבא', 'NEXT CHAPTER': 'הפרק הבא' });
function topicTitle(t, t0, t1, kick, title, sub) {   // the first card: kicker, title, the question; a gold arrow draws in reading order
  grp(window01(t, t0, t1, 0.7, 0.5), () => {
    kicker(T(kick), 640, 232, C.a);
    text(T(title), 640, 316, C.text, F.DISP(108));
    const p = smooth(t, t0 + 0.5, 1.3), x0 = X(452), x1 = X(828);
    if (p > 0) arrow(x0, 386, x0 + (x1 - x0) * p, 386, C.star, 3);
    text(T(sub), 640, 446, C.ink2, F.UI(30, 600));
  });
}
function takeaways(t, t0, t1, items, starts) {    // numbered rows in reading order; items[i](x, y) draws row i from its reading-order start x
  grp(window01(t, t0, t1, 0.5, 0.5), () => {
    kicker(T('THREE THINGS TO TAKE AWAY'), 640, 104, C.star);
    items.forEach((it, i) => {
      const y = 206 + i * 132, p = pop(t, starts[i], 0.4), cx = X(270);
      popAt(p, cx, y, () => { circle(cx, y, 27, C.star, 2); text(String(i + 1), cx, y + 2, C.star, F.NUM(36)); });
      grp(fade(t, starts[i] + 0.12, 0.4), () => it(X(324), y));
    });
  });
}
function itemText(s, x, y, col, size) { text(T(s), x, y, col || C.text, F.UI(size || 30, 600), AL('left')); return measure(T(s), F.UI(size || 30, 600)); }
function nextUp(t, t0, kick, title, y) {          // "next topic" line under a closing picture
  y = y === undefined ? 520 : y;
  grp(fade(t, t0, 0.6), () => { kicker(T(kick), 640, y, C.a); text(T(title), 640, y + 52, C.text, F.DISP(64)); });
}
function arrowP(x1, y1, x2, y2, p, col, w, dash) {   // an arrow that grows from its tail, fraction p
  if (p <= 0) return; arrow(x1, y1, x1 + (x2 - x1) * p, y1 + (y2 - y1) * p, col, w, dash);
}
function rightAngle(x, y, ux, uy, vx, vy, s, col) {  // a right-angle mark at (x, y) between unit directions u and v
  ctx.save(); ctx.strokeStyle = col || C.ink2; ctx.lineWidth = 1.5; ctx.beginPath();
  ctx.moveTo(x + ux * s, y + uy * s); ctx.lineTo(x + (ux + vx) * s, y + (uy + vy) * s); ctx.lineTo(x + vx * s, y + vy * s); ctx.stroke(); ctx.restore();
}
