const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const D = process.argv[2]; const { videoArgs, openRenderer, LAUNCH } = require(D + '/video_cfg');
const { v: VID } = videoArgs(['--video', 'ch06_opening']), tl = JSON.parse(fs.readFileSync(VID.timelineFile('en'), 'utf8'));
async function run(name, extra, nw) {
  const t0 = Date.now(), n = 16; let info = '';
  const pages = await Promise.all(Array.from({ length: nw }, async () => { const b = await chromium.launch({ args: LAUNCH.args.concat(extra) }), p = await b.newPage({ viewport: { width: 320, height: 180 } }); await openRenderer(p, VID, tl, 1.5); return [b, p]; }));
  const t1 = Date.now();
  const r = await Promise.all(pages.map(([b, p], w) => p.evaluate(([w, n]) => { const V = window.VIDEO, g = document.createElement('canvas').getContext('webgl2'), e = g && g.getExtension('WEBGL_debug_renderer_info'); let d = 0, j = 0; const c = document.getElementById('cv');
    for (let i = 0; i < n; i++) { const a = performance.now(); V.draw((300 + w * 700 + i * 20) / 30); const b = performance.now(); c.toDataURL('image/jpeg', 0.97); const e = performance.now(); d += b - a; j += e - b; } return [d / n, j / n, e ? g.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'none']; }, [w, n])));
  const s = (Date.now() - t1) / 1000; console.log(name, 'x' + nw, (nw * n / s).toFixed(2), 'fps | draw ms', r.map((x) => x[0].toFixed(0)).join(' '), '| jpeg ms', r.map((x) => x[1].toFixed(0)).join(' '), '| start', ((t1 - t0) / 1000).toFixed(1), '|', r[0][2]);
  await Promise.all(pages.map(([b]) => b.close()));
}
(async () => { await run('default', [], 1); await run('default', [], 4); await run('no-accel-2d', ['--disable-accelerated-2d-canvas'], 1); await run('no-accel-2d', ['--disable-accelerated-2d-canvas'], 4); await run('no-gpu-raster', ['--disable-accelerated-2d-canvas', '--disable-gpu-rasterization', '--disable-gpu-compositing'], 4); await run('default', [], 2); })();
