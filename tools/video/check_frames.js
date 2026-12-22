// Before a full render: draw every frame of a video very small and report the ones that throw, so that a render on GitHub does not die in the middle.
// node check_frames.js <en|he> [workers=4] [step=1] --video <name>
const { chromium } = require('playwright'), fs = require('fs');
const { videoArgs, openRenderer, LAUNCH } = require('./video_cfg');
const { v: VID, rest: A } = videoArgs(process.argv.slice(2)), LANG = A[0], NW = +(A[1] || 4), STEP = +(A[2] || 1);
const tl = JSON.parse(fs.readFileSync(VID.timelineFile(LANG), 'utf8'));
(async () => {
  const t0 = Date.now(), bad = []; let N = 0;
  await Promise.all(Array.from({ length: NW }, async (_, w) => {
    const b = await chromium.launch(LAUNCH), page = await b.newPage({ viewport: { width: 320, height: 180 } });
    page.on('pageerror', (e) => bad.push([-1, e.message])); N = (await openRenderer(page, VID, tl, 0.15)).frames;
    for (let a = Math.floor(N * w / NW), end = Math.floor(N * (w + 1) / NW); a < end; a += 60) bad.push(...await page.evaluate(([a, z, st, fps]) => {
      const V = window.VIDEO || window.OPENING, out = [];
      for (let i = Math.ceil(a / st) * st; i < z; i += st) { try { V.draw(i / fps); } catch (e) { out.push([i, e.message + ' | ' + String(e.stack).split('\n')[1]]); } }
      document.getElementById('cv').getContext('2d').getImageData(0, 0, 1, 1); return out;
    }, [a, Math.min(a + 60, end), STEP, tl.fps]));
    await b.close();
  }));
  bad.sort((x, y) => x[0] - y[0]); const runs = [];
  bad.forEach(([i, m]) => { const r = runs[runs.length - 1]; if (r && r.m === m && i - r.b <= STEP) r.b = i; else runs.push({ a: i, b: i, m: m }); });
  runs.slice(0, 20).forEach((r) => console.log(`  ${(r.a / tl.fps).toFixed(2)}-${(r.b / tl.fps).toFixed(2)} s: ${r.m}`));
  console.log(`${VID.name} ${LANG}: ${N} frames, ${bad.length} bad, ${((Date.now() - t0) / 1000).toFixed(0)} s`); process.exit(bad.length ? 1 : 0);
})();
