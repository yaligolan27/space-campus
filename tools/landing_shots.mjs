#!/usr/bin/env node
/* The pictures of the campus itself on the landing page (campus/landing.html): real screens of the site, in the default look.

     node tools/landing_shots.mjs        (run tools/build_web.sh first; reads dist/, writes campus/assets/entry/*.webp)

   screen-lesson.webp  inside a lesson on a computer, at a simulation
   phone-streak.webp   the end of the daily practice on a phone, the fourth day in a row
   The page names no course (the user, 2026-12-23), so neither do these: the lesson is taken from under its bar, which holds the
   name of the chapter.
   open, orbits, pass, downlink, whole.webp, and -m for a phone   the moments of the moving picture of the page itself, for whoever does not get
                       it: a browser without WebGL, less motion, no scripts. open is also what is seen while the Earth loads
   Run it again when one of these screens, or the picture of the page, changes. The build marks the screens by their content; one of the other
   pictures needs a new name when it changes: browsers keep the files of /assets/ for a week. Then build again. Needs Python with Pillow for the last step. */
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
const C = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo.json'), 'utf8'));
const TMP = await mkdtemp(join(tmpdir(), 'shots-')), NOW = new Date('2026-12-16T16:20:00Z'), DAY = 864e5;

/* somebody in the middle of the course: the first chapter done, three days in a row */
const ago = (d) => new Date(NOW.getTime() - d * DAY).toISOString(), [one, two] = C.chapters;
const items = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-cards.json'), 'utf8')).cards;
const cards = Object.fromEntries(items.filter((c) => c.ch === one.id)
  .map((c, i) => [c.id, i < 8 ? { S: 3, D: 5, last: NOW.getTime() - 3 * DAY, due: NOW.getTime() - 36e5, reps: 1, lapses: 0, g: 3, topic: one.id } : { S: 9, D: 5, last: NOW.getTime() - DAY, due: NOW.getTime() + 6 * DAY, reps: 2, lapses: 0, g: 3, topic: one.id }]));
const record = JSON.stringify({ v: 1, started: ago(6), course: 'apollo', cur: {}, topic: two.id, cards, evidence: [], sims: [], prefs: {}, saved: ago(0.1),
  topics: { [one.id]: { lessons: Object.fromEntries(one.lessons.map((l) => [l.id, { done: ago(3), test: { pass: true, score: 7, of: 8 } }])), test: { pass: true, score: 17, of: 20 } },
    [two.id]: { lessons: { [two.lessons[0].id]: { done: ago(1) } } } },
  days: Object.fromEntries([1, 2, 3].map((k) => [ago(k).slice(0, 10), 3])) });

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });   /* the Earth is drawn with WebGL, also on a machine without a graphics card */
async function open(hash, { width, height, phone = width < 700 }) {
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: phone, hasTouch: phone, deviceScaleFactor: 2, reducedMotion: 'reduce', locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript((rec) => {
    localStorage.setItem('campus-acct', JSON.stringify({ n: 'נועה', r: true, t: 1 })); localStorage.setItem('campus:theme', 'light');
    localStorage.setItem('etz7-state:solo', rec); localStorage.setItem('campus:streak:why', '1');
  }, record);
  await ctx.route('**/admin/vendor/supabase.js', (r) => r.abort());
  const page = await ctx.newPage();
  await page.clock.setFixedTime(NOW);
  await page.goto(BASE + hash); await page.waitForSelector('#app:not([aria-busy])'); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(900);
  return page;
}

const jobs = [
  /* 1. the campus */
  async () => {
    const ch = C.chapters.find((c) => c.id === 'ap04'), p = await open('#/lesson/' + ch.id + '/' + ch.lessons[3].id, { width: 1280, height: 920 }), v = p.locator('.xsim').first();   /* the simulation comes in a frame of its own once it is near the screen */
    await v.scrollIntoViewIfNeeded();
    await v.evaluate((e) => { const b = e.getBoundingClientRect(); scrollBy({ top: b.top + b.height / 2 - 520, behavior: 'instant' }); });
    await p.addStyleTag({ content: '.rk-fab{display:none!important}' }); await p.waitForTimeout(3000); await p.screenshot({ path: join(TMP, 'screen-lesson.png'), clip: { x: 0, y: 120, width: 1280, height: 800 } });
  },
  async () => {
    const p = await open('#/practice/go', { width: 390, height: 844 });
    for (let i = 0; i < 40 && !(await p.locator('text=/הרצף נשמר/').count()); i++) {
      const q = await p.evaluate(() => { const o = document.querySelector('.opt:not([disabled])'); return o && o.closest('main,body').innerText; }), it = q && items.find((c) => q.includes(c.q));
      if (it) await p.click('.opt[data-opt="' + it.ok + '"]');
      await p.waitForTimeout(250); const n = p.getByRole('button', { name: /לשאלה הבאה|לסיום|ממשיכים|סיום/ }).last(); if (await n.count()) await n.click().catch(() => {}); await p.waitForTimeout(250);
    }
    await p.waitForTimeout(1500); await p.screenshot({ path: join(TMP, 'phone-streak.png') });
  },
  /* 2. the page itself: only the picture, without the words */
  ...[['wide', 1600, 900, [['open', 0], ['orbits', 1], ['pass', 2], ['downlink', 3], ['whole', 5]]], ['phone', 450, 900, [['open-m', 0], ['orbits-m', 1], ['pass-m', 2], ['downlink-m', 3], ['whole-m', 5]]]].map(([, width, height, list]) => async () => {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: width < 700 ? 2 : 1.2 }), p = await ctx.newPage();
    /* this machine has no graphics card, and the page does not draw the moving picture on such a one */
    await p.addInitScript(() => { const get = WebGL2RenderingContext.prototype.getParameter; WebGL2RenderingContext.prototype.getParameter = function (k) { return k === 37446 ? 'a graphics card' : get.call(this, k); }; });
    await p.goto(BASE.replace('/maslul/', '/welcome/')); await p.evaluate(() => window.LandingTrip.ok);
    await p.addStyleTag({ content: '.lbar,.say,.dots,.cue,.iss,.credit{display:none!important}.stage canvas{transition:none!important;opacity:1!important}' });
    for (const [name, at] of list) { await p.evaluate((q) => window.LandingTrip.hold(q, 3), at); await p.waitForTimeout(100); await p.screenshot({ path: join(TMP, name + '.png') }); }
  })
];
await Promise.all(jobs.map((f) => f()));
await browser.close(); server.close();

execFileSync('python3', ['-c', `
import sys, glob, os
from PIL import Image
t, o = sys.argv[1:3]
for f in glob.glob(t + '/*.png'):
    n = os.path.basename(f)[:-4]; im = Image.open(f).convert('RGB')
    if n.startswith('screen'): im = im.resize((2000, 1250), Image.LANCZOS)
    im.save(f'{o}/{n}.webp', quality=82, method=6); print(n, im.size, os.path.getsize(f'{o}/{n}.webp'))
`, TMP, OUT], { stdio: 'inherit' });
