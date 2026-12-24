/* Every drawing of every course, as a lesson shows it: first as it stands by itself, and then in every state that the text sets.
     node tools/e2e_sims.mjs                          every chapter      after: bash tools/build_web.sh
     node tools/e2e_sims.mjs spaceeng/04 apollo/02    only these chapters
     … --size 400x300                                 another size of the picture, instead of the two below
     … --shots <dir>                                  a picture of every drawing that fails (with --all, of every drawing)
   What is checked, beside the words on a small phone and on a computer:
     1. the drawing comes, and nothing fails in it
     2. no word of it is cut at the edge of its picture. engine/campus.js gives a low picture the height its last line needs (room()),
        and the page of the stage moves in what stands at the very edge (tools/build_hub_apollo.py), so a drawing that fails here
        writes outside its own picture: its layout is wrong at that width */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdir, readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)), 'dist');
const args = process.argv.slice(2), take = (name, n) => { const i = args.indexOf(name); return i < 0 ? '' : args.splice(i, n)[n - 1]; };
const SHOTS = take('--shots', 2), SIZE = take('--size', 2), ALL = !!take('--all', 1);
const SIZES = (SIZE ? [SIZE] : ['360x262', '760x430']).map((s) => s.split('x').map(Number));
if (SHOTS) await mkdir(SHOTS, { recursive: true });

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  try {
    const f = join(ROOT, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!f.startsWith(ROOT) || (await stat(f)).isDirectory()) throw 0;
    res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream', 'cache-control': 'max-age=600' }).end(await readFile(f));
  } catch (e) { res.writeHead(404, { 'content-type': 'text/html' }).end('<!doctype html>'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;

let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail ? '   ' + detail : '')); } }

/* the drawings of a chapter, and the states its lesson asks of them (what a passage shows, and the start and the end of a challenge) */
async function chapter(course, slug) {
  const code = await readFile(join(ROOT, 'hub', course + '-sims', slug + '.js'), 'utf8'), ids = [...code.matchAll(/(?:Campus|C)\.sim\(\s*['"]([\w-]+)['"]/g)].map((m) => m[1]);
  const shows = new Map(ids.map((id) => [id + ' null', { id, state: null }])), dir = join(ROOT, 'maslul/lessons', course), add = (id, state) => { if (id && state) shows.set(id + ' ' + JSON.stringify(state), { id, state }); };
  const walk = (o) => { if (!o || typeof o !== 'object') return; add(o.v, o.s); if (o.sim) { add(o.sim, o.state); add(o.sim, o.show); } Object.values(o).forEach(walk); };
  for (const f of await readdir(dir)) if (f.replace(/\D/g, '') === slug.slice(0, 2)) walk(JSON.parse(await readFile(join(dir, f), 'utf8')));
  return { name: course + '/' + slug.slice(0, 2), page: `/hub/${course}-sims/${slug}.html?stage`, ids, shows: [...shows.values()] };
}
const chapters = [];
for (const dir of (await readdir(join(ROOT, 'hub'))).filter((d) => d.endsWith('-sims')).sort())
  for (const f of (await readdir(join(ROOT, 'hub', dir))).filter((x) => /^\d\d-.*\.js$/.test(x)).sort()) {
    const course = dir.replace(/-sims$/, ''), name = course + '/' + f.slice(0, 2);
    if (!args.length || args.some((a) => name.startsWith(a))) chapters.push(await chapter(course, f.replace(/\.js$/, '')));
  }
check('there are drawings to look at', chapters.length > 0, args.join(' '));

/* every word that is written on a canvas is followed, and what sticks out of it is kept until the drawing is cleared */
const follow = () => {
  const P = CanvasRenderingContext2D.prototype, write = P.fillText, clear = P.clearRect;
  P.fillText = function (s, x, y, most) {
    const T = this.getTransform(), c = this.canvas;
    if (c.isConnected && !T.b && !T.c && T.a > 0 && this.globalAlpha > 0.05) {
      const m = this.measureText(s), out = Math.max(T.f / T.d + y + m.actualBoundingBoxDescent - c.height / T.d, m.actualBoundingBoxAscent - y - T.f / T.d,
        T.e / T.a + x + m.actualBoundingBoxRight - c.width / T.a, m.actualBoundingBoxLeft - x - T.e / T.a);
      if (out > 1.5) (c.cutWords = c.cutWords || {})[String(s).slice(0, 30)] = Math.round(out);
    }
    return most === undefined ? write.call(this, s, x, y) : write.call(this, s, x, y, most);
  };
  P.clearRect = function (x, y, w, h) { if (w * h > 20000) this.canvas.cutWords = {}; return clear.call(this, x, y, w, h); };
};

const browser = await chromium.launch(), started = Date.now();
let count = 0;
async function look(ch, [W, H]) {
  const errors = [], ctx = await browser.newContext({ viewport: { width: W, height: H }, isMobile: W < 700, hasTouch: W < 700, reducedMotion: 'reduce', locale: 'he-IL' }), page = await ctx.newPage(), name = ch.name + ', ' + W + '×' + H;
  try {
    await ctx.addInitScript(follow); page.on('pageerror', (e) => errors.push(String(e).slice(0, 160))); page.on('console', (m) => { if (m.type() === 'error' && /simulation/.test(m.text())) errors.push(m.text().slice(0, 160)); });
    await page.goto(BASE + '/none'); await page.setContent(`<meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#02040B"><iframe style="display:block;border:0;width:${W}px;height:${H}px;color-scheme:dark" src="${BASE + ch.page}"></iframe>`);
    const stage = await (await page.waitForSelector('iframe')).contentFrame(); await stage.waitForSelector('html.stage'); await page.waitForTimeout(250);
    const now = () => stage.evaluate(() => { const f = document.querySelector('figure.sim.on'), c = f && f.querySelector('.sim-stage canvas'); return { id: f && f.dataset.sim, drawn: !!f && !!f.querySelector('.sim-stage canvas, .sim-stage svg'), cut: Object.entries(c && c.cutWords || {}).map(([s, n]) => `"${s}" ${n}`).join(', ') }; });
    const missing = [], cut = [];
    for (const { id, state } of ch.shows) {
      await page.evaluate((m) => document.querySelector('iframe').contentWindow.postMessage(m, '*'), { campusStage: 1, show: id, state, ms: 0, fresh: true });
      /* a photograph, a font and the height of the last line may still be on their way */
      let at; for (const wait of [110, 300, 900]) { await page.waitForTimeout(wait); at = await now(); if (at.id === id && at.drawn && !at.cut) break; }
      const what = id + (state ? ' ' + JSON.stringify(state) : ''); count++;
      if (at.id !== id || !at.drawn) missing.push(what); else if (at.cut) cut.push(what + ': ' + at.cut);
      if (SHOTS && (ALL || at.cut || !at.drawn)) await page.screenshot({ path: join(SHOTS, `${ch.name.replace('/', '-')}-${W}-${what.replace(/[^\w.-]+/g, '_').slice(0, 70)}.jpg`), type: 'jpeg', quality: 80 });
    }
    check(name + ': every drawing comes', !missing.length, missing.join(' | '));
    check(name + ': no word is cut at the edge', !cut.length, '\n        ' + cut.join('\n        '));
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  check(name + ': nothing fails', !errors.length, [...new Set(errors)].join(' | '));
  await ctx.close();
}
/* the longest first, three at a time */
const jobs = chapters.flatMap((c) => SIZES.map((s) => [c, s])).sort((a, b) => b[0].shows.length - a[0].shows.length);
await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await look(...jobs.shift()); }));
await browser.close();
server.close();
console.log(`drawings: ${chapters.reduce((n, c) => n + c.ids.length, 0)} of ${chapters.length} chapters, ${count} pictures, ${Math.round((Date.now() - started) / 1000)} seconds. ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
