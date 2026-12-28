// Course videos, step 2: render every frame in headless Chromium and encode the MP4.
// node render_video.js <en|he> <work dir> [scale=1.5] [workers=4] [--video <name>]   (default video: opening; paths in videos.json)
// PART=15,23 renders only these seconds, without sound, to <work>/<out>-<lang>-part.mp4: a quick look at motion and size.
// MUTE=1 renders the whole video without sound to <work>/<out>-<lang>-mute.mp4 (the GitHub workflow render-videos.yml, where the
// narration is not available); add_sound.sh puts the narration on it here.
// CHUNK=2/5 draws only the third fifth of the video, as a light master <work>/<out>-<lang>-chunk2.mp4; JOIN=1 makes the final encode of the
// chunks found in <work> without drawing anything. The GitHub workflow draws the chunks of one video on separate machines this way.
// With PART as well, the chunks are of these seconds only, and JOIN writes <out>-<lang>-part.mp4: the new pictures of a finished film (film/repair.py).
// Needs <work>/narration.wav from build_timeline.py (same language and video).
// Writes <work>/<out>-<lang>.mp4 and <work>/<out>-<lang>-poster.jpg (the poster frame of videos.json, no caption).
// Encoding: H.264 High@4.1, yuv420p, faststart, AAC 128k: plays in every browser and phone.
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const { videoArgs, openRenderer, LAUNCH } = require('./video_cfg');
const { v: VID, rest: ARGS } = videoArgs(process.argv.slice(2));
const LANG = ARGS[0], WORK = ARGS[1], SCALE = +(ARGS[2] || 1.5), NW = +(ARGS[3] || 4);
if (!['en', 'he'].includes(LANG) || !WORK) { console.error('usage: node render_video.js <en|he> <work dir> [scale] [workers] [--video <name>]'); process.exit(1); }
const PART = process.env.PART ? process.env.PART.split(',').map(Number) : null, CRF = +(process.env.CRF || 29);
const MUTE = !!process.env.MUTE, CHUNK = process.env.CHUNK ? process.env.CHUNK.split('/').map(Number) : null;
const tl = JSON.parse(fs.readFileSync(VID.timelineFile(LANG), 'utf8'));

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: 320, height: 180 } });
  page.on('pageerror', (e) => console.error('pageerror:', e.message));
  const info = await openRenderer(page, VID, tl, SCALE);
  return { page, info };
}
function encoder(out, fps, jpg) {
  return spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', jpg ? 'mjpeg' : 'png', '-i', '-',
    '-vf', (jpg ? 'scale=in_range=pc:in_color_matrix=bt601:' : 'scale=') + 'out_range=tv:out_color_matrix=bt709', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '10', '-pix_fmt', 'yuv420p', '-threads', '1', out], { stdio: ['pipe', 'inherit', 'inherit'] });   // a light master; the real encode comes once, at the end
}
// the one real encode, from the light masters listed in segs.txt
function finalEncode(segs, fps, out, sound) {
  fs.writeFileSync(path.join(WORK, 'segs.txt'), segs.map((s) => `file '${path.resolve(s)}'\n`).join(''));
  const enc = ['-c:v', 'libx264', '-preset', 'slow', '-crf', String(CRF), '-tune', 'animation', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level:v', '4.1', '-maxrate', '5M', '-bufsize', '10M', '-g', String(fps * 8),
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];
  const meta = ['-metadata', `title=${VID.title} (${LANG === 'he' ? 'Hebrew' : 'English'})`, '-metadata', `language=${LANG === 'he' ? 'heb' : 'eng'}`];
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(WORK, 'segs.txt'), ...(sound ? ['-i', path.join(WORK, 'narration.wav')] : []), '-map', '0:v', ...(sound ? ['-map', '1:a'] : []), ...enc,
    ...(sound ? ['-c:a', 'aac', '-b:a', '128k', '-ar', '48000', '-shortest'] : ['-an']), '-movflags', '+faststart', ...meta, out]);
}
const write = (ff, buf) => new Promise((res) => { if (!ff.stdin.write(buf)) ff.stdin.once('drain', res); else res(); });

(async () => {
  if (process.env.JOIN) {
    const re = new RegExp(`^${VID.out}-${LANG}-chunk(\\d+)\\.mp4$`), list = fs.readdirSync(WORK).filter((f) => re.test(f)).sort((a, b) => a.match(re)[1] - b.match(re)[1]);
    if (list.length !== +process.env.JOIN) throw new Error(`expected ${process.env.JOIN} chunks, found ${list.length}`);
    const out = path.join(WORK, `${VID.out}-${LANG}${PART ? '-part' : MUTE ? '-mute' : ''}.mp4`); finalEncode(list.map((f) => path.join(WORK, f)), tl.fps, out, !PART && !MUTE); console.log(`joined ${list.length} chunks -> ${out}`); return;
  }
  // one browser per worker: pages of one browser share a single WebGL process
  const browsers = await Promise.all(Array.from({ length: NW }, () => chromium.launch(LAUNCH)));
  const first = await openPage(browsers[0]), jpg = await first.page.evaluate(() => !!window.G3), N = first.info.frames, fps = tl.fps, [P, Q] = PART ? PART.map((s) => Math.round(s * fps)) : [0, N], [A, B] = CHUNK ? [CHUNK[0], CHUNK[0] + 1].map((i) => P + Math.round((Q - P) * i / CHUNK[1])) : [P, Q];
  console.log(`${LANG}: frames ${N} at ${first.info.w}x${first.info.h}, ${NW} workers`);
  const per = Math.ceil((B - A) / NW), t0 = Date.now(), segs = [];
  let done = 0;
  await Promise.all(Array.from({ length: NW }, async (_, w) => {
    const { page } = w === 0 ? first : await openPage(browsers[w]);
    const a = A + w * per, b = Math.min(B, N, a + per), seg = path.join(WORK, `seg_v${w}.mp4`); segs[w] = seg;
    const ff = encoder(seg, fps, jpg), closed = new Promise((res) => ff.on('close', res));
    for (let i = a; i < b; i++) {
      const url = await page.evaluate(([i, j]) => (window.VIDEO || window.OPENING).frame(i, j ? 'image/jpeg' : 'image/png', 0.97), [i, jpg]);   // JPEG at 0.97 for the pictures from space: 3 times faster than PNG
      await write(ff, Buffer.from(url.slice(url.indexOf(',') + 1), 'base64'));
      if (++done % 600 === 0) console.log(`${done}/${B - A} frames, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
    ff.stdin.end(); await closed;
  }));
  await poster(first.page, browsers);
  console.log(`frames done in ${((Date.now() - t0) / 1000).toFixed(0)} s, encoding`);
  if (CHUNK) {
    fs.writeFileSync(path.join(WORK, 'segs.txt'), segs.map((s) => `file '${path.resolve(s)}'\n`).join(''));
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(WORK, 'segs.txt'), '-c', 'copy', path.join(WORK, `${VID.out}-${LANG}-chunk${CHUNK[0]}.mp4`)]);
  } else {
    if (process.env.KEEP) segs.forEach((s, i) => fs.copyFileSync(s, path.join(process.env.KEEP, 'm' + i + '.mp4')));
    finalEncode(segs, fps, path.join(WORK, `${VID.out}-${LANG}${PART ? '-part' : MUTE ? '-mute' : ''}.mp4`), !PART && !MUTE);
  }
  segs.forEach((s) => fs.unlinkSync(s));
  console.log(`done in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
})();

// the poster: the frame named in videos.json, without the burned-in caption
async function poster(page, browsers) {
  if (!PART && (!CHUNK || CHUNK[0] === 0)) {
    const url = await page.evaluate((t) => { (window.VIDEO || window.OPENING).draw(t, { captions: false }); return document.getElementById('cv').toDataURL('image/png'); }, VID.posterTime(tl));
    const png = path.join(WORK, 'poster.png'); fs.writeFileSync(png, Buffer.from(url.split(',')[1], 'base64'));
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1280:-1', '-q:v', '3', path.join(WORK, `${VID.out}-${LANG}-poster.jpg`)]); fs.unlinkSync(png);
  }
  await Promise.all(browsers.map((b) => b.close()));
}
