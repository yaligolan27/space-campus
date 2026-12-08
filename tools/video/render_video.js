// Course videos, step 2: render every frame in headless Chromium and encode the MP4.
// node render_video.js <en|he> <work dir> [scale=1.5] [workers=4] [--video <name>]   (default video: opening; paths in videos.json)
// Needs <work>/narration.wav from build_timeline.py (same language and video).
// Writes <work>/<out>-<lang>.mp4 and <work>/<out>-<lang>-poster.jpg (the poster frame of videos.json, no caption).
// Encoding: H.264 High@4.1, yuv420p, faststart, AAC 128k: plays in every browser and phone.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const { videoArgs, openRenderer } = require('./video_cfg');
const { v: VID, rest: ARGS } = videoArgs(process.argv.slice(2));
const LANG = ARGS[0], WORK = ARGS[1], SCALE = +(ARGS[2] || 1.5), NW = +(ARGS[3] || 4);
if (!['en', 'he'].includes(LANG) || !WORK) { console.error('usage: node render_video.js <en|he> <work dir> [scale] [workers] [--video <name>]'); process.exit(1); }
const tl = JSON.parse(fs.readFileSync(VID.timelineFile(LANG), 'utf8'));

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: 320, height: 180 } });
  page.on('pageerror', (e) => console.error('pageerror:', e.message));
  const info = await openRenderer(page, VID, tl, SCALE);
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
      const url = await page.evaluate((i) => (window.VIDEO || window.OPENING).frame(i), i);
      await write(ff, Buffer.from(url.slice(url.indexOf(',') + 1), 'base64'));
      if (++done % 600 === 0) console.log(`${done}/${N} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    ff.stdin.end(); await closed;
  }));
  // poster: the frame named in videos.json, without the burned-in caption
  const pt = VID.posterTime(tl);
  const purl = await first.page.evaluate((t) => { (window.VIDEO || window.OPENING).draw(t, { captions: false }); return document.getElementById('cv').toDataURL('image/png'); }, pt);
  const png = path.join(WORK, 'poster.png'); fs.writeFileSync(png, Buffer.from(purl.split(',')[1], 'base64'));
  await browser.close();
  fs.writeFileSync(path.join(WORK, 'segs.txt'), segs.map((s) => `file '${s}'\n`).join(''));
  const out = path.join(WORK, `${VID.out}-${LANG}.mp4`);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(WORK, 'segs.txt'), '-i', path.join(WORK, 'narration.wav'),
    '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-ar', '48000', '-shortest', '-movflags', '+faststart',
    '-metadata', `title=${VID.title} (${LANG === 'he' ? 'Hebrew' : 'English'})`, '-metadata', `language=${LANG === 'he' ? 'heb' : 'eng'}`, out]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1280:-1', '-q:v', '3', path.join(WORK, `${VID.out}-${LANG}-poster.jpg`)]);
  segs.forEach((s) => fs.unlinkSync(s)); fs.unlinkSync(png);
  console.log(`done in ${((Date.now() - t0) / 1000).toFixed(0)} s -> ${out}`);
})();
