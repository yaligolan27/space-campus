// Render stills for checking: node snap.js <en|he> <out_dir> <time>...   (scale 1)
// A time is seconds (12.5) or a row of the timeline: @m3 (70% into row m3) or @m3:0.2 (20% into it).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const FONTS = ['600 22px "Noto Sans Hebrew"', '700 22px "Noto Sans Hebrew"', '700 30px "Handjet"', '700 132px "Karantina"', '400 28px "STIX Two Text"'];
(async () => {
  const [lang, out, ...specs] = process.argv.slice(2);
  const tl = JSON.parse(fs.readFileSync(path.resolve(__dirname, `../../courses/apollo/videos/opening/timeline.${lang}.json`), 'utf8'));
  const row = Object.fromEntries(tl.rows.map((r) => [r.id, r]));
  const times = specs.map((s) => {
    if (!s.startsWith('@')) return { t: +s, tag: '' };
    const [id, f] = s.slice(1).split(':'), r = row[id];
    if (!r) throw new Error('no row ' + id);
    return { t: r.t + r.d * (f === undefined ? 0.7 : +f), tag: '_' + id };
  });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  page.on('console', (m) => console.log('console:', m.text()));
  page.on('pageerror', (e) => console.log('pageerror:', e.message));
  await page.goto('file://' + path.resolve(__dirname, 'opening.html'));
  await page.evaluate(async ([tl, fonts]) => { OPENING.init(tl, 1); for (const f of fonts) await document.fonts.load(f, 'Aא1'); await document.fonts.ready; }, [tl, FONTS]);
  fs.mkdirSync(out, { recursive: true });
  for (const { t, tag } of times) {
    const url = await page.evaluate((t) => { OPENING.draw(t); return document.getElementById('cv').toDataURL('image/png'); }, t);
    fs.writeFileSync(path.join(out, 't' + t.toFixed(2).padStart(7, '0') + tag + '.png'), Buffer.from(url.split(',')[1], 'base64'));
  }
  await browser.close();
})();
