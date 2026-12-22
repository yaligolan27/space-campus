// Re-render only the poster: node poster.js <en|he> <out.jpg> [--video <name>]   (the poster frame of videos.json, no caption)
const { chromium } = require('playwright'); const { execFileSync } = require('child_process'); const fs = require('fs');
const { videoArgs, openRenderer, LAUNCH } = require('./video_cfg');
(async () => {
  const { v, rest } = videoArgs(process.argv.slice(2));
  const [lang, out] = rest;
  const tl = JSON.parse(fs.readFileSync(v.timelineFile(lang), 'utf8'));
  const b = await chromium.launch(LAUNCH), p = await b.newPage();
  await openRenderer(p, v, tl, 1.5);
  const url = await p.evaluate((t) => { (window.VIDEO || window.OPENING).draw(t, { captions: false }); return document.getElementById('cv').toDataURL('image/png'); }, v.posterTime(tl));
  const png = out.replace(/\.jpg$/, '.png'); fs.writeFileSync(png, Buffer.from(url.split(',')[1], 'base64'));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1280:-1', '-q:v', '3', out]); fs.unlinkSync(png);
  await b.close();
})();
