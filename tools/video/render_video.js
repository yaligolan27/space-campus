// Opening video, step 2: render every frame in headless Chromium and encode the MP4.
// node render_video.js <en|he> <work dir> [scale=1.5] [workers=4]
// Needs <work>/narration.wav from build_timeline.py (same language).
// Writes <work>/opening-<lang>.mp4 and <work>/opening-<lang>-poster.jpg (title card, no caption).
// Encoding: H.264 High@4.1, yuv420p, faststart, AAC 128k: plays in every browser and phone.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const LANG = process.argv[2], WORK = process.argv[3], SCALE = +(process.argv[4] || 1.5), NW = +(process.argv[5] || 4);
if (!['en', 'he'].includes(LANG) || !WORK) { console.error('usage: node render_video.js <en|he> <work dir> [scale] [workers]'); process.exit(1); }
const tl = JSON.parse(fs.readFileSync(path.resolve(__dirname, `../../courses/apollo/videos/opening/timeline.${LANG}.json`), 'utf8'));
const FONTS = ['600 22px "Noto Sans Hebrew"', '700 22px "Noto Sans Hebrew"', '700 30px "Handjet"', '700 132px "Karantina"'];

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: 320, height: 180 } });
  page.on('pageerror', (e) => console.error('pageerror:', e.message));
  await page.goto('file://' + path.resolve(__dirname, 'opening.html'));
  const info = await page.evaluate(async ([tl, k, fonts]) => { const r = OPENING.init(tl, k); for (const f of fonts) await document.fonts.load(f, 'Aא1'); await document.fonts.ready; return r; }, [tl, SCALE, FONTS]);
  return { page, info };
}
function encoder(out, fps) {
  return spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '20', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level:v', '4.1',
    '-maxrate', '6M', '-bufsize', '12M', '-g', String(fps * 2), out], { stdio: ['pipe', 'inherit', 'inherit'] });
}
const write = (ff, buf) => new Promise((res) => { if (!ff.stdin.write(buf)) ff.stdin.once('drain', res); else res(); });

(async () => {
  const browser = await chromium.launch();
  const first = await openPage(browser), N = first.info.frames, fps = tl.fps;
  console.log(`${LANG}: frames ${N} at ${first.info.w}x${first.info.h}, ${NW} workers`);
  const per = Math.ceil(N / NW), t0 = Date.now(), segs = [];
  let done = 0;
  await Promise.all(Array.from({ length: NW }, async (_, w) => {
    const { page } = w === 0 ? first : await openPage(browser);
    const a = w * per, b = Math.min(N, a + per), seg = path.join(WORK, `seg_v${w}.mp4`); segs[w] = seg;
    const ff = encoder(seg, fps), closed = new Promise((res) => ff.on('close', res));
    for (let i = a; i < b; i++) {
      const url = await page.evaluate((i) => OPENING.frame(i), i);
      await write(ff, Buffer.from(url.slice(url.indexOf(',') + 1), 'base64'));
      if (++done % 600 === 0) console.log(`${done}/${N} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    ff.stdin.end(); await closed;
  }));
  // poster: the title card at the end of row m2, without the burned-in caption
  const m2 = tl.rows.find((r) => r.id === 'm2'), pt = m2.t + m2.d - 0.3;
  const purl = await first.page.evaluate((t) => { OPENING.draw(t, { captions: false }); return document.getElementById('cv').toDataURL('image/png'); }, pt);
  const png = path.join(WORK, 'poster.png'); fs.writeFileSync(png, Buffer.from(purl.split(',')[1], 'base64'));
  await browser.close();
  fs.writeFileSync(path.join(WORK, 'segs.txt'), segs.map((s) => `file '${s}'\n`).join(''));
  const out = path.join(WORK, `opening-${LANG}.mp4`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(WORK, 'segs.txt'), '-i', path.join(WORK, 'narration.wav'),
    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-ar', '48000', '-shortest', '-movflags', '+faststart',
    '-metadata', `title=Apollo · course opening (${LANG === 'he' ? 'Hebrew' : 'English'})`, '-metadata', `language=${LANG === 'he' ? 'heb' : 'eng'}`, out]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1280:-1', '-q:v', '3', path.join(WORK, `opening-${LANG}-poster.jpg`)]);
  segs.forEach((s) => fs.unlinkSync(s)); fs.unlinkSync(png);
  console.log(`done in ${((Date.now() - t0) / 1000).toFixed(0)} s -> ${out}`);
})();
