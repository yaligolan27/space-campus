// Render stills at given times: node snap.js out_dir t1 t2 ...   (scale 1)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const out = process.argv[2], times = process.argv.slice(3).map(Number);
  const tl = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../courses/apollo/videos/opening/timeline.json'), 'utf8'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('console', (m) => console.log('console:', m.text()));
  page.on('pageerror', (e) => console.log('pageerror:', e.message));
  await page.goto('file://' + path.resolve(__dirname, 'opening.html'));
  await page.evaluate(async (tl) => { OPENING.init(tl, 1); const fam = ['600 22px "Noto Sans Hebrew"', '700 30px "Handjet"', '700 132px "Karantina"', '600 28px "Noto Sans Hebrew"']; for (const f of fam) { await document.fonts.load(f, 'Aא'); } await document.fonts.ready; }, tl);
  fs.mkdirSync(out, { recursive: true });
  for (const t of times) {
    const url = await page.evaluate((t) => { OPENING.draw(t); return document.getElementById('cv').toDataURL('image/png'); }, t);
    fs.writeFileSync(path.join(out, 't' + t.toFixed(2).padStart(7, '0') + '.png'), Buffer.from(url.split(',')[1], 'base64'));
  }
  await browser.close();
})();
