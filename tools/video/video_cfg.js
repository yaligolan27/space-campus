// Which video a tool works on: --video <name> anywhere in the arguments (default: opening, the course opening video).
// Paths come from videos.json; the renderer page exposes VIDEO (core.js videos) or OPENING (the course opening video).
const fs = require('fs'), path = require('path');
const FONTS = ['600 22px "Noto Sans Hebrew"', '700 22px "Noto Sans Hebrew"', '700 30px "Handjet"', '700 132px "Karantina"',
  '400 28px "STIX Two Text"', 'italic 600 30px "STIX Two Text"', '400 40px "STIX Two Math"'];
function videoArgs(argv) {
  const i = argv.indexOf('--video'), name = i >= 0 ? argv[i + 1] : 'opening';
  const rest = i >= 0 ? argv.slice(0, i).concat(argv.slice(i + 2)) : argv.slice();
  const reg = JSON.parse(fs.readFileSync(path.join(__dirname, 'videos.json'), 'utf8'));
  if (!reg[name]) throw new Error('unknown video ' + name + ' (see videos.json)');
  const v = Object.assign({ name: name }, reg[name]);
  v.timelineFile = (lang) => path.resolve(__dirname, '../..', v.timeline, `timeline.${lang}.json`);
  v.pageFile = path.join(__dirname, v.page);
  v.posterTime = (tl) => { const r = tl.rows.find((x) => x.id === v.poster.row); if (!r) throw new Error('videos.json: the still of ' + v.name + ' stands on the row ' + v.poster.row + ', and the film has no such row'); return v.poster.frac !== undefined ? r.t + r.d * v.poster.frac : r.t + r.d + (v.poster.end || 0); };
  return { v: v, rest: rest };
}
// 3-D videos (chapter 6 on) draw with WebGL on the processor and read their pictures from files next to the page
const LAUNCH = { args: ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
  '--disable-accelerated-2d-canvas'] };   // the 2-D canvas in plain memory: on GitHub's machines reading it back from the software GPU took 2.5 of every 2.7 seconds
// in the page: load the pictures of a 3-D video and the fonts, then init the renderer
async function openRenderer(page, v, tl, scale) {
  await page.goto('file://' + v.pageFile);
  return page.evaluate(async ([tl, k, fonts]) => {
    const V = window.VIDEO || window.OPENING; if (V.prepare) await V.prepare(); const r = V.init(tl, k);
    for (const f of fonts) await document.fonts.load(f, 'Aא1√θλµμ'); await document.fonts.ready; return r;
  }, [tl, scale, FONTS]);
}
module.exports = { videoArgs, openRenderer, FONTS, LAUNCH };
