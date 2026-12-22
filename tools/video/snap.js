// Render stills for checking: node snap.js <en|he> <out_dir> <time>... [--video <name>]   (scale 1)
// A time is seconds (12.5) or a row of the timeline: @m3 (70% into row m3) or @m3:0.2 (20% into it).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { videoArgs, openRenderer, LAUNCH } = require('./video_cfg');
(async () => {
  const { v, rest } = videoArgs(process.argv.slice(2));
  const [lang, out, ...specs] = rest;
  const tl = JSON.parse(fs.readFileSync(v.timelineFile(lang), 'utf8'));
  const row = Object.fromEntries(tl.rows.map((r) => [r.id, r]));
  const times = specs.map((s) => {
    if (!s.startsWith('@')) return { t: +s, tag: '' };
    const [id, f] = s.slice(1).split(':'), r = row[id];
    if (!r) throw new Error('no row ' + id);
    return { t: r.t + r.d * (f === undefined ? 0.7 : +f), tag: '_' + id + (f === undefined ? '' : '-' + f) };
  });
  const browser = await chromium.launch(LAUNCH);
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('console', (m) => console.log('console:', m.text()));
  page.on('pageerror', (e) => console.log('pageerror:', e.message));
  await openRenderer(page, v, tl, 1);
  fs.mkdirSync(out, { recursive: true });
  for (const { t, tag } of times) {
    const url = await page.evaluate((t) => { (window.VIDEO || window.OPENING).draw(t); return document.getElementById('cv').toDataURL('image/png'); }, t);
    fs.writeFileSync(path.join(out, 't' + t.toFixed(2).padStart(7, '0') + tag + '.png'), Buffer.from(url.split(',')[1], 'base64'));
  }
  await browser.close();
})();
