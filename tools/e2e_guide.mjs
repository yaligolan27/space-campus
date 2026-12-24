/* What an author chose for the lesson screen (data/80-flow.json, "guide"; docs/lesson.md), tried in the screen itself.
     node tools/e2e_guide.mjs                      every chapter that has a guide      after: bash tools/build_web.sh
     node tools/e2e_guide.mjs hn03 [hn01 …]        only these chapters
     … --shots <dir>                               a picture of every challenge and map
   tools/validate_chapter.py checks the form of these choices. Only a browser can tell whether they work:
     1. a challenge: its simulation comes, its start is not already the solution, every goal can be judged (the control or the
        sentence it names really exists), the two hints open one after the other, and the solution solves every goal
     2. the task of the chapter: the same, up to its start (its solution is the learner's own work on paper)
     3. what to take: three lines, each with a picture of its own
     4. the concept map, on a computer, in a low window and on a phone: no circle or name lies on another, every arrow is seen, a wrong word says so and stays, the
        right words complete the map, and then a circle says what to remember and leads to its step */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdir, readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)), 'dist');
const args = process.argv.slice(2), shotAt = args.indexOf('--shots'), SHOTS = shotAt < 0 ? '' : args.splice(shotAt, 2)[1];
if (SHOTS) await mkdir(SHOTS, { recursive: true });
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  try {
    const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    let f = join(ROOT, p);
    if (!f.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    if ((await stat(f)).isDirectory()) f = join(f, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(await readFile(f));
  } catch (e) { res.writeHead(404).end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;

let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail ? '   ' + detail : '')); } }

const all = [];
for (const course of await readdir(join(ROOT, 'maslul/lessons')))
  for (const f of await readdir(join(ROOT, 'maslul/lessons', course))) {
    const d = JSON.parse(await readFile(join(ROOT, 'maslul/lessons', course, f), 'utf8'));
    if ((d.map || d.task || Object.values(d.topics).some((t) => t.task)) && (!args.length || args.includes(d.id))) all.push(d);
  }
for (const a of args) check(a + ' has a guide', all.some((d) => d.id === a));

const browser = await chromium.launch();
async function open(hash, size, seen) {
  const ctx = await browser.newContext({ ...size, reducedMotion: 'reduce' }), page = await ctx.newPage(); page.setDefaultTimeout(8000);
  await page.addInitScript(() => localStorage.setItem('campus:sound', 'off'));
  page.on('pageerror', (e) => seen.push(String(e).slice(0, 160)));
  await page.goto(BASE + '/maslul/' + hash);
  await page.waitForSelector('.les-page.staged', { timeout: 20000 });
  return { ctx, page };
}
const COMPUTER = { viewport: { width: 1280, height: 720 } }, LOW = { viewport: { width: 1295, height: 600 } }, PHONE = { viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true };

/* the simulation that is on the stage now, and whether it has a drawing */
const staged = (page, sim) => page.waitForFunction((id) => {
  const f = document.querySelector('iframe.les-stage'), d = f && f.contentDocument, s = d && d.querySelector('figure.sim.on');
  return !!s && s.getAttribute('data-sim') === id && !!s.querySelector('canvas,svg');
}, sim, { timeout: 12000 }).then(() => true, () => false);
const goals = (box) => box.evaluate((e) => ({ ok: [...e.querySelectorAll('.les-goals li')].map((l) => l.classList.contains('ok')), says: [...e.querySelectorAll('.les-goals li b')].map((b) => b.textContent), won: e.querySelector('.les-won').innerText.trim() }));

async function challenge(d, key, t) {
  const errors = [], name = d.id + '/' + key, { ctx, page } = await open('#/lesson/' + d.id + '/' + (key === 'sum' ? 'sum/s3' : key), COMPUTER, errors);
  try {
    const box = page.locator('.les-p.k-task').first();
    await box.locator('.les-goals').evaluate((e) => { const r = document.querySelector('.les-roll'); r.scrollTop += e.getBoundingClientRect().top - r.clientHeight / 2; });
    check(name + ': the simulation of the challenge comes', await staged(page, t.sim), t.sim);
    check(name + ': a number at the edge of a drawing is not cut', await page.evaluate(() => {
      const c = document.querySelector('iframe.les-stage').contentDocument.createElement('canvas'), ink = (x) => {
        c.width = 90; c.height = 24; const g = c.getContext('2d'); g.font = '700 16px Rubik'; g.textBaseline = 'middle'; g.fillText('1,000', x, 12);
        return g.getImageData(0, 0, 90, 24).data.reduce((s, v, i) => s + (i % 4 === 3 ? v : 0), 0);
      };
      return Math.abs(ink(-6) / ink(20) - 1) < 0.03;
    }));
    await page.waitForTimeout(700);
    const start = await goals(box);
    check(name + ': the start is not the solution', start.ok.includes(false) && !start.won, JSON.stringify(start));
    if (key === 'sum') { if (SHOTS) await page.screenshot({ path: join(SHOTS, d.id + '-sum.png') }); return; }
    for (let i = 1; i <= t.hints.length; i++) {
      await box.locator('[data-do="tip"]').click();
      check(name + ': hint ' + i, (await box.locator('.les-tips p').count()) === i);
    }
    await box.locator('[data-do="solve"]').click();
    await page.waitForFunction(() => document.querySelector('.les-p.k-task .les-won').innerText.trim(), null, { timeout: 6000 }).catch(() => {});
    const end = await goals(box);
    check(name + ': the solution solves it', end.ok.every(Boolean) && !!end.won, JSON.stringify(end.ok) + ' ' + t.ok.filter((o, i) => !end.ok[i]).map((o) => o.t).join(' | '));
    if (SHOTS) await page.screenshot({ path: join(SHOTS, d.id + '-' + key + '.png') });
    const take = await page.evaluate(() => document.querySelectorAll('.les-p.k-take').length);
    check(name + ': 25° and 38%, with no space', !end.says.some((x) => /\s[°%]/.test(x)), end.says.join(' | '));
    check(name + ': three things to take', take === 3, String(take));
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  check(name + ': no errors', !errors.length, errors.join(' | '));
  await ctx.close();
}

async function map(d, size, where) {
  const errors = [], name = d.id + ' map, ' + where, { ctx, page } = await open('#/lesson/' + d.id + '/sum/s2', size, errors);
  try {
    await page.waitForSelector('.k-map .map-n .pw', { timeout: 10000 });
    await page.waitForTimeout(500);
    const bank = page.locator('.map-b [data-word]'), holes = d.map.nodes.filter((n) => n.hole), clue = () => page.evaluate(() => { const n = document.querySelector('.map-n.now'); return n && n.dataset.node; });
    check(name + ': a word for every empty circle', (await bank.count()) === holes.length);
    const first = await clue(), wrong = holes.find((n) => n.id !== first);
    await page.click(`.map-b [data-word="${wrong.id}"]`);
    check(name + ': a wrong word stays', (await bank.count()) === holes.length && (await clue()) === first);
    for (let i = 0; i < holes.length; i++) { const id = await clue(); if (!id) break; await page.click(`.map-b [data-word="${id}"]`); }
    check(name + ': the right words complete it', (await page.locator('.map-n.hole').count()) === 0);
    await page.waitForTimeout(400);
    const hits = await page.evaluate(() => {
      const out = [], box = (e, n) => { const r = e.getBoundingClientRect(); return { n, l: r.left + 2, r: r.right - 2, t: r.top + 2, b: r.bottom - 2 }; };
      const nodes = [...document.querySelectorAll('.map-n')].flatMap((n) => [box(n.querySelector('.pw'), n.dataset.node), box(n.lastElementChild, n.dataset.node)]);
      const words = [...document.querySelectorAll('.map-l')].map((l, i) => box(l, 'line ' + l.textContent));
      const list = nodes.concat(words), over = (a, b) => a.n !== b.n && a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
      for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) if (over(list[i], list[j])) out.push(list[i].n + ' × ' + list[j].n);
      const wide = document.querySelector('.map').getBoundingClientRect();
      for (const b of list) if (b.l < -1 || b.r > innerWidth + 1) out.push(b.n + ' leaves the screen');
      const seen = [...document.querySelectorAll('.map-l')].filter((l) => l.offsetWidth).map((l) => l.getBoundingClientRect());          /* and the head of every arrow is seen: no word stands on it */
      document.querySelectorAll('.map svg g').forEach((g, i) => { const h = g.lastElementChild.getBoundingClientRect(), x = h.left + h.width / 2, y = h.top + h.height / 2; if (seen.some((r) => x > r.left && x < r.right && y > r.top && y < r.bottom)) out.push('a word covers the arrow of ' + document.querySelectorAll('.map-l')[i].textContent); });
      return { hits: [...new Set(out)], w: Math.round(wide.width), h: Math.round(wide.height) };
    });
    check(name + ': nothing lies on anything', !hits.hits.length, hits.hits.join(', ') + ` (${hits.w}×${hits.h})`);
    await page.locator('.map-n').first().click();
    check(name + ': a circle says what to remember, and leads to its step', (await page.locator('.map-s').innerText()).includes(d.map.nodes[0].say.slice(0, 12)) && (await page.locator('.map-s a[href*="/' + d.map.nodes[0].to + '"]').count()) === 1);
    if (SHOTS) await page.screenshot({ path: join(SHOTS, d.id + '-map-' + where.replace(/\W+/g, '') + '.png') });
  } catch (e) { check(name, false, String(e).slice(0, 200)); }
  check(name + ': no errors', !errors.length, errors.join(' | '));
  await ctx.close();
}

/* four at a time: every one is a page of its own */
const jobs = [];
for (const d of all) {
  for (const [key, t] of Object.entries(d.topics)) if (t.task) jobs.push(() => challenge(d, key, t.task));
  if (d.task) jobs.push(() => challenge(d, 'sum', d.task));
  if (d.map) { jobs.push(() => map(d, COMPUTER, 'computer')); jobs.push(() => map(d, LOW, 'low window')); jobs.push(() => map(d, PHONE, 'phone')); }
}
await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close();
server.close();
console.log(`guide: ${all.map((d) => d.id).join(', ') || 'no chapter has one'}. ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
