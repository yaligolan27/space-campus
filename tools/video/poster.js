// Re-render only the poster: node poster.js <out.jpg>   (title card near the end of row 9, no caption)
const { chromium } = require('playwright'); const { execFileSync } = require('child_process'); const fs = require('fs'), path = require('path');
(async () => {
  const tl = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../courses/apollo/videos/opening/timeline.json'), 'utf8'));
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + path.resolve(__dirname, 'opening.html'));
  const r9 = tl.rows.find((r) => r.id === '9');
  const url = await p.evaluate(async ([tl, t]) => { OPENING.init(tl, 1.5); for (const f of ['600 22px "Noto Sans Hebrew"', '700 30px "Handjet"', '700 132px "Karantina"']) await document.fonts.load(f, 'Aא1'); await document.fonts.ready; OPENING.draw(t, { captions: false }); return document.getElementById('cv').toDataURL('image/png'); }, [tl, r9.t + r9.d - 0.4]);
  const png = process.argv[2].replace(/\.jpg$/, '.png'); fs.writeFileSync(png, Buffer.from(url.split(',')[1], 'base64'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1280:-1', '-q:v', '3', process.argv[2]]); fs.unlinkSync(png);
  await b.close();
})();
