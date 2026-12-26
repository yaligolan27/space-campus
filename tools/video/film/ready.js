// Can the films still be drawn?   node tools/video/film/ready.js [film …]      without names: every film that has a clock
// A film runs the simulations of its chapter (F.sim in film.js), and film.js stands in for the engine of the site. So a simulation that begins to ask the
// engine for something new stops its film, and that was seen only when the film was drawn again. This opens each film as the renderer does: VIDEO.init
// walks through all of its scenes and draws every simulation once, without the expensive pictures.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const { videoArgs, openRenderer, LAUNCH } = require('../video_cfg');
(async () => {
  const film = (n) => { const { v } = videoArgs(['--video', n]); return { n, v, clock: v.timelineFile('en') }; }, asked = process.argv.slice(2);
  const names = asked.length ? asked : fs.readdirSync(path.join(__dirname, 'films')).filter((f) => /^hn\d\d_\w+\.js$/.test(f)).map((f) => f.slice(0, -3));
  const list = names.map(film).filter((f) => asked.length || fs.existsSync(f.clock)), browser = await chromium.launch(LAUNCH), bad = []; let next = 0;
  async function worker() {
    while (next < list.length) {
      const f = list[next++], page = await browser.newPage({ viewport: { width: 1280, height: 720 } }); page.on('pageerror', (e) => bad.push(f.n + ': ' + e.message));
      try { await openRenderer(page, f.v, JSON.parse(fs.readFileSync(f.clock, 'utf8')), 0.25); } catch (e) { bad.push(f.n + ': ' + String(e.message).split('\n')[0]); }
      await page.close();
    }
  }
  await Promise.all([worker(), worker(), worker()]); await browser.close();
  bad.forEach((b) => console.log('FAIL ' + b)); console.log('films: ' + list.length + ' opened, ' + new Set(bad.map((b) => b.split(':')[0])).size + ' failed'); process.exit(bad.length || !list.length ? 1 : 0);
})();
