/* Every drawing of every course, as a lesson shows it: first as it stands by itself, and then in every state that the text sets.
     node tools/e2e_sims.mjs                          every chapter      after: bash tools/build_web.sh
     node tools/e2e_sims.mjs spaceeng/04 apollo/02    only these chapters
     … --size 400x300                                 another size of the picture, instead of the three below
     … --shots <dir>                                  a picture of every drawing that fails (with --all, of every drawing)
   What is checked, beside the words on a small phone, on a wide place of a computer, and beside the text of a study page (400×544,
   on paper, with its caption under it):
     1. the drawing comes, and nothing fails in it
     2. no word of it is cut at the edge of its picture. engine/campus.js gives a low picture the height its last line needs (room()),
        and the page of the stage moves in what stands at the very edge (tools/build_hub_apollo.py), so a drawing that fails here
        writes outside its own picture: its layout is wrong at that width
     3. a drawing that is shown again stays as it is. It may be drawn smaller for the sake of its last line, but once, and never past
        the width under which it stands one thing under the other: there it would lay itself out anew, in front of the reader
     4. the sign of a number (15%, 30°) is on its own side of the number, also when Hebrew words come after it
     5. beside the text its caption is seen, whole. A hand that moves the drawing gets its numbers instead, and with the next
        thing that the text shows the caption is back */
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
const SIZES = (SIZE ? [SIZE] : ['360x262', '760x430', '400x544']).map((s) => s.split('x').map(Number));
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
  /* the shown drawing still waits for its photograph: it says so, or there is nothing on it yet */
  window.late = () => {
    const f = document.querySelector('figure.sim.on'), c = f && f.querySelector('.sim-stage canvas'); if (!c || !f._api || !f._api.rec.empty) return false;
    return c.waits || !new Uint32Array(c.getContext('2d').getImageData(0, 0, c.width, c.height).data.buffer).some((v) => v >>> 24 > 10);
  };
};

const browser = await chromium.launch(), started = Date.now(), TURN = [480, 560];      /* TURN: SMALL in engine/campus.js */
let count = 0;
async function look(ch, [W, H]) {
  const study = W <= 480 && H >= 400, phone = W < 700 && !study;
  const errors = [], ctx = await browser.newContext({ viewport: { width: W, height: H }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce', locale: 'he-IL' }), page = await ctx.newPage(), name = ch.name + ', ' + W + '×' + H;
  const say = (m) => page.evaluate((m) => document.querySelector('iframe').contentWindow.postMessage(m, '*'), { campusStage: 1, ms: 0, ...(study ? { day: true, cap: true } : {}), ...m });
  try {
    await ctx.addInitScript(follow); page.on('pageerror', (e) => errors.push(String(e).slice(0, 160))); page.on('console', (m) => { if (m.type() === 'error' && /simulation/.test(m.text())) errors.push(m.text().slice(0, 160)); });
    await page.goto(BASE + '/none'); await page.setContent(`<meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#02040B"><iframe style="display:block;border:0;width:${W}px;height:${H}px;color-scheme:dark" src="${BASE + ch.page}"></iframe>`);
    const stage = await (await page.waitForSelector('iframe')).contentFrame(); await stage.waitForSelector('html.stage'); await page.waitForTimeout(250);
    const now = () => stage.evaluate(async () => {
      /* the controls take their room and the drawing takes what is left of it with the next frame, and a slow machine is late with its frames */
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r))));
      const f = document.querySelector('figure.sim.on') || document.body, c = f.querySelector('.sim-stage canvas'), g = c && c.getContext('2d'), k = f.querySelector('.dk-words>.dk-cap'), n = f.querySelector('.dk-words>.sim-readout');
      const seen = (e) => !!e && getComputedStyle(e).visibility === 'visible' && e.offsetHeight > 0;
      return { id: f.dataset.sim, drawn: !!f.querySelector('.sim-stage canvas, .sim-stage svg'), late: late(), cut: Object.entries(c && c.cutWords || {}).map(([s, n]) => `"${s}" ${n}`).join(', '),
        w: c ? c.clientWidth : 0, z: g ? c.width / c.clientWidth / g.getTransform().a : 1,      /* z: how much smaller than its own size it is drawn */
        sign: [...f.querySelectorAll('.ctl-val bdi')].some((b) => b.nextSibling && /^[°%]/.test(b.nextSibling.data)),
        cap: !k ? 'it has none' : !seen(k) ? 'it is not seen' : k.getBoundingClientRect().bottom > innerHeight + 1 ? 'it is cut' : '', told: seen(n) && !!n.textContent.trim() };
    });
    const missing = [], cut = [], moves = [], signs = [], caps = [];
    for (const { id, state } of ch.shows) {
      await say({ show: id, state, fresh: true });
      /* a photograph, a font and the height of the last line may still be on their way */
      let at; for (const wait of [70, 300, 900]) { await page.waitForTimeout(wait); at = await now(); if (at.id === id && at.drawn && !at.late && !at.cut) break; }
      if (at.late || at.id !== id) {      /* a slow machine */
        await stage.waitForFunction((id) => document.querySelector('figure.sim.on')?.dataset.sim === id && !late(), id, { timeout: 20000 }).catch(() => {});
        await page.waitForTimeout(110); at = await now();
      }
      const what = id + (state ? ' ' + JSON.stringify(state) : ''); count++;
      if (at.id !== id || !at.drawn || at.late) missing.push(what); else if (at.cut) cut.push(what + ': ' + at.cut);
      if (at.sign) signs.push(what);
      if (study && at.id === id && at.cap) caps.push(what + ': ' + at.cap);
      if (SHOTS && (ALL || at.cut || !at.drawn)) await page.screenshot({ path: join(SHOTS, `${ch.name.replace('/', '-')}-${W}-${what.replace(/[^\w.-]+/g, '_').slice(0, 70)}.jpg`), type: 'jpeg', quality: 80 });
      if (state || !at.drawn) continue;
      await say({ show: id }); await say({ show: id }); await page.waitForTimeout(40);
      const z = (await now()).z; if (Math.abs(z - at.z) > 0.01 || TURN.some((w) => at.w < w && at.w * z >= w)) moves.push(`${id}: ${at.w} px wide, drawn ${at.z.toFixed(2)} times smaller, and then ${z.toFixed(2)}`);
    }
    check(name + ': every drawing comes', !missing.length, missing.join(' | '));
    check(name + ': no word is cut at the edge', !cut.length, '\n        ' + cut.join('\n        '));
    check(name + ': what is shown again stays as it is', !moves.length, moves.join(' | '));
    check(name + ': the sign of a number is on its own side', !signs.length, signs.join(' | '));
    if (study) {
      check(name + ': the caption is under the drawing', !caps.length, caps.join(' | '));
      for (const id of ch.ids) {                /* one drawing of the chapter, under a hand */
        await say({ show: id, state: null, fresh: true }); await page.waitForTimeout(110);
        const s = stage.locator('figure.sim.on input[type=range]:visible').first(), b = await s.count() && await s.boundingBox(); if (!b) continue;
        await page.mouse.click(b.x + b.width * 0.3, b.y + b.height / 2); await page.waitForTimeout(80);
        const a = await now(); if (!a.told && !a.cap) continue;      /* it has no numbers to say */
        await say({ show: id }); await page.waitForTimeout(40);
        const z = await now(); check(name + ': a touch brings its numbers, and the next thing shown brings the caption back', a.told && !!a.cap && !z.told && !z.cap, id + ' ' + JSON.stringify([a.told, a.cap, z.told, z.cap])); break;
      }
    }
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
