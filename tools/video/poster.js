// Re-render only the poster: node poster.js <en|he> <out.jpg>   (title card at the end of row m2, no caption)
const { chromium } = require('playwright'); const { execFileSync } = require('child_process'); const fs = require('fs'), path = require('path');
(async () => {
  const [lang, out] = process.argv.slice(2);
  const tl = JSON.parse(fs.readFileSync(path.resolve(__dirname, `../../courses/apollo/videos/opening/timeline.${lang}.json`), 'utf8'));
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + path.resolve(__dirname, 'opening.html'));
  const m2 = tl.rows.find((r) => r.id === 'm2');
  const url = await p.evaluate(async ([tl, t]) => { OPENING.init(tl, 1.5); for (const f of ['600 22px "Noto Sans Hebrew"', '700 22px "Noto Sans Hebrew"', '700 30px "Handjet"', '700 132px "Karantina"']) await document.fonts.load(f, 'Aא1'); await document.fonts.ready; OPENING.draw(t, { captions: false }); return document.getElementById('cv').toDataURL('image/png'); }, [tl, m2.t + m2.d - 0.3]);
  const png = out.replace(/\.jpg$/, '.png'); fs.writeFileSync(png, Buffer.from(url.split(',')[1], 'base64'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1280:-1', '-q:v', '3', out]); fs.unlinkSync(png);
  await b.close();
})();
