// Finds words that do not fit: a text wider than the card, chip or button behind it, or one that runs off the screen.
// Hebrew words are often longer than the English ones a card was sized for, so run it on every Hebrew version before a render.
// node check_fit.js <en|he> [step in seconds=0.5] --video <name>
const { chromium } = require('playwright'), fs = require('fs');
const { videoArgs, openRenderer, LAUNCH } = require('./video_cfg');
const { v: VID, rest: A } = videoArgs(process.argv.slice(2)), LANG = A[0], STEP = +(A[1] || 0.5);
const tl = JSON.parse(fs.readFileSync(VID.timelineFile(LANG), 'utf8'));
(async () => {
  const b = await chromium.launch(LAUNCH), page = await b.newPage({ viewport: { width: 640, height: 360 } });
  await openRenderer(page, VID, tl, 1);
  const found = await page.evaluate(([dur, step]) => {
    const V = window.VIDEO || window.OPENING, cv = document.getElementById('cv'), P = CanvasRenderingContext2D.prototype, seen = {};
    const kx = cv.width / 1280; let boxes = [], texts = [], last = null;
    const dev = (c, x0, y0, x1, y1) => { const m = c.getTransform(), p = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([x, y]) => [(m.a * x + m.c * y + m.e) / kx, (m.b * x + m.d * y + m.f) / kx]);
      return { x0: Math.min(...p.map((q) => q[0])), x1: Math.max(...p.map((q) => q[0])), y0: Math.min(...p.map((q) => q[1])), y1: Math.max(...p.map((q) => q[1])) }; };
    const rr = P.roundRect, ft = P.fillText, fill = P.fill, stroke = P.stroke, begin = P.beginPath;
    P.beginPath = function () { last = null; return begin.apply(this, arguments); };
    P.roundRect = function (x, y, w, h) { if (this.canvas === cv) last = dev(this, x, y, x + w, y + h); return rr.apply(this, arguments); };
    const keep = function (c) { if (c.canvas === cv && last && c.globalAlpha > 0.25) boxes.push(last); };
    P.fill = function () { keep(this); return fill.apply(this, arguments); }; P.stroke = function () { keep(this); return stroke.apply(this, arguments); };
    P.fillText = function (s, x, y) { if (this.canvas === cv && this.globalAlpha > 0.5 && String(s).trim()) { const m = this.measureText(s);
      texts.push(Object.assign(dev(this, x - m.actualBoundingBoxLeft, y - m.actualBoundingBoxAscent, x + m.actualBoundingBoxRight, y + m.actualBoundingBoxDescent), { s: String(s) })); }
      return ft.apply(this, arguments); };
    for (let t = step / 2; t < dur; t += step) {
      boxes = []; texts = []; V.draw(t);
      for (const q of texts) {
        const cx = (q.x0 + q.x1) / 2, cy = (q.y0 + q.y1) / 2; let over = Math.max(2 - q.x0, q.x1 - 1278, 0), why = 'off the screen';
        // the smallest box behind the middle of the text; a box far narrower than the text is a mark on it, not its card
        const B = boxes.filter((r) => cx > r.x0 && cx < r.x1 && cy > r.y0 && cy < r.y1 && r.x1 - r.x0 > (q.x1 - q.x0) * 0.6 && r.y1 - r.y0 > (q.y1 - q.y0) * 0.9)
          .sort((m, n) => (m.x1 - m.x0) * (m.y1 - m.y0) - (n.x1 - n.x0) * (n.y1 - n.y0))[0];
        if (B) { const o = Math.max(B.x0 - q.x0, q.x1 - B.x1); if (o > over) { over = o; why = `wider than its card (${Math.round(B.x1 - B.x0)} px)`; } }
        if (over > 1) { const k = q.s + '|' + why.slice(0, 9), z = seen[k] = seen[k] || { s: q.s, why, over: 0, a: t }; z.over = Math.max(z.over, over); z.b = t; }
      }
    }
    return Object.values(seen);
  }, [tl.duration, STEP]);
  await b.close();
  const row = (t) => (tl.rows.filter((r) => r.t <= t).pop() || {}).id;
  found.sort((p, q) => p.a - q.a).forEach((f) => console.log(`  ${f.a.toFixed(1)}-${f.b.toFixed(1)} s @${row(f.a)}  "${f.s}": ${f.why}, by ${f.over.toFixed(0)} px`));
  console.log(`${VID.name} ${LANG}: ${found.length} texts do not fit`); process.exit(found.length ? 1 : 0);
})();
