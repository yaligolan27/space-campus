#!/usr/bin/env node
/* The pictures of the campus itself on the landing page (campus/landing.html): real screens of the site, in the default look.

     node tools/landing_shots.mjs        (run tools/build_web.sh first; reads dist/, writes campus/assets/entry/*.webp)

   ask.webp      a question in the middle of a topic, answered
   streak.webp   the streak screen of a learner in the third day
   worlds.webp   one home screen in five of the looks, side by side
   Run it again when one of these screens changes its design. Needs Python with Pillow for the last step. */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const here = fileURLToPath(new URL('..', import.meta.url)), ROOT = resolve(here, 'dist'), OUT = resolve(here, 'campus/assets/entry');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4' };
const server = createServer(async (req, res) => {
  try {
    let f = join(ROOT, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if ((await stat(f)).isDirectory()) f = join(f, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' }).end(await readFile(f));
  } catch (e) { res.writeHead(404).end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port + '/maslul/';
const C = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo.json'), 'utf8')), LOOKS = JSON.parse(await readFile(join(here, 'engine/looks.json'), 'utf8'));
const TMP = await mkdtemp(join(tmpdir(), 'shots-')), NOW = new Date('2026-12-16T16:20:00Z'), DAY = 864e5;

/* somebody in the middle of the course: the first chapter done, three days in a row */
const ago = (d) => new Date(NOW.getTime() - d * DAY).toISOString(), [one, two] = C.chapters;
const cards = Object.fromEntries(JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-cards.json'), 'utf8')).cards.filter((c) => c.ch === one.id)
  .map((c, i) => [c.id, i < 8 ? { S: 3, D: 5, last: NOW.getTime() - 3 * DAY, due: NOW.getTime() - 36e5, reps: 1, lapses: 0, g: 3, topic: one.id } : { S: 9, D: 5, last: NOW.getTime() - DAY, due: NOW.getTime() + 6 * DAY, reps: 2, lapses: 0, g: 3, topic: one.id }]));
const record = JSON.stringify({ v: 1, started: ago(6), course: 'apollo', cur: {}, topic: two.id, cards, evidence: [], sims: [], prefs: {}, saved: ago(0.1),
  topics: { [one.id]: { lessons: Object.fromEntries(one.lessons.map((l) => [l.id, { done: ago(3), test: { pass: true, score: 7, of: 8 } }])), test: { pass: true, score: 17, of: 20 } },
    [two.id]: { lessons: { [two.lessons[0].id]: { done: ago(1) } } } },
  days: Object.fromEntries([1, 2, 3].map((k) => [ago(k).slice(0, 10), 3])) });

const browser = await chromium.launch();
async function open(hash, { width, height, theme = 'light', look = null, phone = width < 700 }) {
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: phone, hasTouch: phone, deviceScaleFactor: 2, reducedMotion: 'reduce', locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript(([rec, t, l]) => {
    localStorage.setItem('campus-acct', JSON.stringify({ n: 'נועה', r: true, t: 1 })); localStorage.setItem('campus:theme', t);
    localStorage.setItem('etz7-state:solo', rec); localStorage.setItem('campus:streak:why', '1');
    if (l) localStorage.setItem('campus:look', JSON.stringify(l));
  }, [record, theme, look]);
  await ctx.route('**/admin/vendor/supabase.js', (r) => r.abort());
  const page = await ctx.newPage();
  await page.clock.setFixedTime(NOW);
  await page.goto(BASE + hash); await page.waitForSelector('#app:not([aria-busy])'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(900);
  return page;
}

/* 1. a question of the radar topic, answered right */
{
  const ch = C.chapters.find((c) => c.n === 10) || C.chapters[9], pack = JSON.parse(await readFile(join(ROOT, 'hub/packs/apollo/' + ch.id + '.json'), 'utf8'));
  const p = await open('#/lesson/' + ch.id + '/' + ch.lessons[0].id, { width: 372, height: 1500 }), q = p.locator('.ck').first();
  await q.locator('.opt').first().waitFor();
  const said = await q.locator('.q-t').innerText(), right = pack.sections.map((x) => x.check).find((c) => c && c.q.trim() === said.trim());
  for (let k = 0; k < 30 && await q.locator('.opt').first().getAttribute('data-opt') !== String(right.ok); k++) {   /* the answers are shuffled: the right one first, so that the picture shows it */
    await p.reload(); await q.locator('.opt').first().waitFor();
  }
  await p.waitForTimeout(600);
  await q.locator('.opt').first().click();
  await p.waitForTimeout(700);
  await q.screenshot({ path: join(TMP, 'ask.png') });
}
/* 2. the streak */
{
  const p = await open('#/practice', { width: 372, height: 900 });
  await p.screenshot({ path: join(TMP, 'streak.png') });
}
/* 3. the same home screen in five looks */
const five = ['', 'mars', 'milky', 'moon', 'jupiter'];
for (const [i, id] of five.entries()) {
  const w = LOOKS.worlds.find((x) => x.b === id) || {}, p = await open('#/', { width: 1180, height: 640, theme: w.t || 'light', look: id ? { c: w.c, b: w.b } : null });
  await p.screenshot({ path: join(TMP, 'w' + i + '.png') });
}
await browser.close(); server.close();

execFileSync('python3', ['-c', `
import sys
from PIL import Image
t, o = sys.argv[1:3]
for n, e in (('ask', 5), ('streak', 0)):          # the question without the frame it has in the reading
    im = Image.open(f'{t}/{n}.png').convert('RGB'); im.crop((e, e, im.width - e, im.height - e)).save(f'{o}/{n}.webp', quality=84, method=6)
s = [Image.open(f'{t}/w{i}.png').convert('RGB') for i in range(5)]
W, H = s[0].size; out = Image.new('RGB', (W, H), '#FFFFFF'); k = W / 5
for i, im in enumerate(s):                       # right to left, the default look first
    a, b = round(W - (i + 1) * k), round(W - i * k); out.paste(im.crop((a, 0, b, H)), (a, 0))
out.resize((1900, round(H * 1900 / W)), Image.LANCZOS).save(f'{o}/worlds.webp', quality=80, method=6)
`, TMP, OUT], { stdio: 'inherit' });
console.log('campus/assets/entry: ask.webp, streak.webp, worlds.webp');
