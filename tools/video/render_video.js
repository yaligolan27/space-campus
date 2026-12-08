// Opening video, step 2: render every frame in headless Chromium and encode the MP4.
// node render_video.js <work dir> [scale=1.5] [workers=4]
// Needs <work>/narration.wav from build_timeline.py. Writes <work>/opening.mp4 and <work>/poster.jpg.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const WORK = process.argv[2] || '/home/user/work/audio', SCALE = +(process.argv[3] || 1.5), NW = +(process.argv[4] || 4);
const tl = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../courses/apollo/videos/opening/timeline.json'), 'utf8'));
const FONTS = ['600 22px "Noto Sans Hebrew"', '700 30px "Handjet"', '700 132px "Karantina"', '600 28px "Noto Sans Hebrew"'];

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: 320, height: 180 } });
  page.on('pageerror', (e) => console.error('pageerror:', e.message));
  await page.goto('file://' + path.resolve(__dirname, 'opening.html'));
  const info = await page.evaluate(async ([tl, k, fonts]) => { const r = OPENING.init(tl, k); for (const f of fonts) await document.fonts.load(f, 'Aא1'); await document.fonts.ready; return r; }, [tl, SCALE, FONTS]);
  return { page, info };
}
function encoder(out, fps) {
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-tune', 'animation', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-g', String(fps * 2), out], { stdio: ['pipe', 'inherit', 'inherit'] });
  return ff;
}
const write = (ff, buf) => new Promise((res) => { if (!ff.stdin.write(buf)) ff.stdin.once('drain', res); else res(); });

(async () => {
  const browser = await chromium.launch();
  const first = await openPage(browser), N = first.info.frames, fps = tl.fps;
  console.log(`frames ${N} at ${first.info.w}x${first.info.h}, ${NW} workers`);
  const per = Math.ceil(N / NW), t0 = Date.now(), segs = [];
  let done = 0;
  await Promise.all(Array.from({ length: NW }, async (_, w) => {
    const { page } = w === 0 ? first : await openPage(browser);
    const a = w * per, b = Math.min(N, a + per), seg = path.join(WORK, `seg_v${w}.mp4`); segs[w] = seg;
    const ff = encoder(seg, fps), closed = new Promise((res) => ff.on('close', res));
    for (let i = a; i < b; i++) {
      const url = await page.evaluate((i) => OPENING.frame(i), i);
      await write(ff, Buffer.from(url.slice(url.indexOf(',') + 1), 'base64'));
      if (++done % 300 === 0) console.log(`${done}/${N} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    ff.stdin.end(); await closed;
  }));
  // poster: the title card, near the end of row 9
  const r9 = tl.rows.find((r) => r.id === '9'), pt = r9.t + r9.d - 0.4;
  const purl = await first.page.evaluate((t) => { OPENING.draw(t, { captions: false }); return document.getElementById('cv').toDataURL('image/png'); }, pt);   // poster without the burned-in caption
  fs.writeFileSync(path.join(WORK, 'poster.png'), Buffer.from(purl.split(',')[1], 'base64'));
  await browser.close();
  fs.writeFileSync(path.join(WORK, 'segs.txt'), segs.map((s) => `file '${s}'\n`).join(''));
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(WORK, 'segs.txt'), '-i', path.join(WORK, 'narration.wav'),
    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-shortest', '-movflags', '+faststart',
    '-metadata', 'title=Apollo · course opening', path.join(WORK, 'opening.mp4')]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(WORK, 'poster.png'), '-vf', 'scale=1280:-1', '-q:v', '3', path.join(WORK, 'poster.jpg')]);
  console.log(`done in ${((Date.now() - t0) / 1000).toFixed(0)} s -> ${path.join(WORK, 'opening.mp4')}`);
})();
