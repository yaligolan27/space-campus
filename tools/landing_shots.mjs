#!/usr/bin/env node
/* The pictures of the campus itself on the landing page (campus/landing.html): real screens of the site, in the default look.

     node tools/landing_shots.mjs             (run tools/build_web.sh first; reads dist/, writes campus/assets/entry/*.webp)
     node tools/landing_shots.mjs --screens   only the screens of the campus: when one of them changed. --screens me,day: only these

   screen-<name>.webp on a computer, phone-<name>.webp on a phone, in the order of the page:
     film   a film, at the moment that says it all in one picture
     ask    a question that opens an idea, before the answer
     see    the answer to it, beside the simulation that shows it
     day    the end of the daily practice, the fourth day in a row
     me     my progress: a star for every chapter
   The page names no course (the user, 2026-12-23), so neither do these: the name of a course is taken off a screen before it is photographed.
   On a phone the page shows a little more than the upper half of a screen, so what matters stands there.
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
import { turnTo, norm } from './lesson_steps.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const here = fileURLToPath(new URL('..', import.meta.url)), ROOT = resolve(here, 'dist'), OUT = resolve(here, 'campus/assets/entry');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4' };
const server = createServer(async (req, res) => {
  try {
    let f = join(ROOT, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if ((await stat(f)).isDirectory()) f = join(f, 'index.html');
    const all = await readFile(f), type = TYPES[extname(f)] || 'application/octet-stream', part = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
    if (!part) return res.writeHead(200, { 'content-type': type, 'accept-ranges': 'bytes' }).end(all);
    const from = +part[1], to = part[2] ? +part[2] : all.length - 1;        /* a film is asked for in parts, and only so can it be opened in its middle */
    res.writeHead(206, { 'content-type': type, 'accept-ranges': 'bytes', 'content-range': `bytes ${from}-${to}/${all.length}` }).end(all.subarray(from, to + 1));
  } catch (e) { res.writeHead(404).end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port + '/maslul/';
const data = async (f) => JSON.parse(await readFile(join(ROOT, 'maslul/data', f), 'utf8'));
const TMP = await mkdtemp(join(tmpdir(), 'shots-')), NOW = new Date('2026-12-16T16:20:00Z'), DAY = 864e5;

/* somebody in the middle of a course: `n` chapters are done and the next one is on its way, three days in a row. `due`: how many questions
   wait today. The memory of the first chapter is a little weaker than of the others, as it is for whoever goes on */
const ago = (d) => new Date(NOW.getTime() - d * DAY).toISOString(), items = {};
async function sample(course, n, due) {
  const C = await data(course + '.json'), all = items[course] = (await data(course + '-cards.json')).cards, topics = {}, cards = {};
  C.chapters.slice(0, n + 1).forEach((ch, k) => {
    const lessons = ch.lessons.slice(0, k < n ? 99 : 2);
    topics[ch.id] = { lessons: Object.fromEntries(lessons.map((l) => [l.id, { done: ago(3 * (n - k) + 1), test: { pass: true, score: 5, of: 5 } }])), ...(k < n && { test: { pass: true, score: 17 + k % 3, of: 20 } }) };
    if (k < n) all.filter((c) => c.ch === ch.id).forEach((c, i) => { cards[c.id] = !k && i < due ? { S: 3, D: 5, last: NOW.getTime() - 3 * DAY, due: NOW.getTime() - 36e5, reps: 1, lapses: 0, g: 3, topic: ch.id }
      : { S: k ? 9 : 5, D: 5, last: NOW.getTime() - (k ? 1 : 4) * DAY, due: NOW.getTime() + 6 * DAY, reps: 2, lapses: 0, g: 3, topic: ch.id }; });
  });
  return JSON.stringify({ v: 1, started: ago(3 * n + 3), course, cur: {}, topic: C.chapters[n].id, cards, evidence: [], sims: [], prefs: {}, saved: ago(0.1), topics, days: Object.fromEntries([...(due ? [] : [0]), 1, 2, 3].map((k) => [ago(k).slice(0, 10), 3])) });
}
const NEW = await sample('apollo', 1, 8), FAR = await sample('spaceeng', 3, 0);

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });   /* the Earth is drawn with WebGL, also on a machine without a graphics card */
async function open(hash, { width, height, phone = width < 700 }, record) {
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: phone, hasTouch: phone, deviceScaleFactor: 2, reducedMotion: 'reduce', locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript((rec) => {
    localStorage.setItem('campus-acct', JSON.stringify({ n: 'נועה', r: true, t: 1 }));
    localStorage.setItem('etz7-state:solo', rec); localStorage.setItem('campus:streak:why', '1');
  }, record);
  await ctx.route('**/admin/vendor/supabase.js', (r) => r.abort());
  const page = await ctx.newPage();
  await page.clock.setFixedTime(NOW);
  await page.goto(BASE + hash); await page.waitForSelector('#app:not([aria-busy])', { state: 'attached', timeout: 15000 }); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(900);
  return page;
}

/* 1. the campus: where a screen is, whose record it shows, and what is done there before the picture */
const SIZES = { screen: { width: 1120, height: 700 }, phone: { width: 390, height: 844 } };
const staged = (p) => p.waitForSelector('.les-page.staged', { timeout: 20000 });        /* the simulations of the chapter are ready */
const SCREENS = {
  film: ['#/lesson/hn01/open', NEW, async (p) => {
    const at = await p.evaluate(async () => {        /* the film stands at the end of the sentence that sums it up */
      const v = document.querySelector('.les-v video'), text = await (await fetch(v.currentSrc.replace(/mp4$/, 'vtt'))).text(), cue = text.split(/\n\s*\n/).find((c) => c.includes('זה מסלול: נפילה')), [m, sec] = cue.match(/--> (?:\d+:)?(\d+):([\d.]+)/).slice(1).map(Number);
      v.pause(); v.controls = false; await new Promise((r) => { v.addEventListener('seeked', r, { once: true }); v.currentTime = m * 60 + sec - 0.2; }); return v.currentTime;
    });
    if (!at) throw new Error('the film is not there'); await p.waitForTimeout(800);
  }],
  ask: ['#/lesson/hn01/L2/s2', NEW, async (p) => { await staged(p); if (!(await turnTo(p, 'guess'))) throw new Error('no question there'); await p.waitForTimeout(1500); }],
  see: ['#/lesson/hn01/L2/s2', NEW, async (p, phone) => {        /* the same question, answered: and the speed that the text asks for */
    const right = p.locator('.les-p.k-guess .opt', { hasText: 'מהצד השני' }).first(), speed = p.locator('iframe.les-stage').contentFrame().locator('figure.on input[type=range]:visible').first();
    await staged(p); await right.click(); await p.waitForTimeout(900);
    await speed.evaluate((x) => { x.value = 7.66; x.dispatchEvent(new Event('input', { bubbles: true })); });
    await right.evaluate((e, y) => { document.querySelector('.les-roll').scrollTop += e.getBoundingClientRect().top - y; }, phone ? 344 : 78); await p.waitForTimeout(5000);
  }],
  day: ['#/practice/go', NEW, async (p) => {
    for (let i = 0; i < 40 && !(await p.locator('.done-s').count()); i++) {
      const q = norm(await p.locator('#ask .q-t').innerText()), it = items.apollo.find((c) => norm(c.q) === q);
      if (it && it.type === 'num') { await p.fill('#ask .numin input', String(it.answer)); await p.click('#pfoot [data-act="check"]'); } else if (it) await p.click('#ask .opt[data-opt="' + it.ok + '"]');
      await p.click('#pfoot [data-act="next"]'); await p.waitForTimeout(250);
    }
    await p.waitForTimeout(1500);
  }],
  me: ['#/me', FAR, async (p) => { await p.addStyleTag({ content: '.mp-cs{display:none!important}' }); await p.waitForTimeout(1500); }]
};
const asked = process.argv.indexOf('--screens'), only = asked < 0 ? [] : (process.argv[asked + 1] || '').split(',').filter(Boolean);
const screens = Object.entries(SCREENS).filter(([name]) => !only.length || only.includes(name)).flatMap(([name, [hash, record, ready]]) => Object.entries(SIZES).map(([size, box]) => async () => {
  const p = await open(hash, box, record); await ready(p, size === 'phone'); await p.screenshot({ path: join(TMP, size + '-' + name + '.png') }); await p.context().close();
}));
const jobs = [...screens,
  /* 2. the page itself: only the picture, without the words */
  ...[['wide', 1600, 900, [['open', 0], ['orbits', 1], ['pass', 2], ['downlink', 3], ['whole', 9]]], ['phone', 450, 900, [['open-m', 0], ['orbits-m', 1], ['pass-m', 2], ['downlink-m', 3], ['whole-m', 9]]]].map(([, width, height, list]) => async () => {
    const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: width < 700 ? 2 : 1.2 }), p = await ctx.newPage();
    /* this machine has no graphics card, and the page does not draw the moving picture on such a one */
    await p.addInitScript(() => { const get = WebGL2RenderingContext.prototype.getParameter; WebGL2RenderingContext.prototype.getParameter = function (k) { return k === 37446 ? 'a graphics card' : get.call(this, k); }; });
    await p.goto(BASE.replace('/maslul/', '/welcome/')); await p.evaluate(() => window.LandingTrip.ok);
    await p.addStyleTag({ content: '.lbar,.say,.dots,.cue,.iss,.credit{visibility:hidden!important}.stage canvas{transition:none!important;opacity:1!important}' });
    for (const [name, at] of list) { await p.evaluate((q) => window.LandingTrip.hold(q, 3), at); await p.waitForTimeout(100); await p.screenshot({ path: join(TMP, name + '.png') }); }
  })
];
const todo = asked < 0 ? jobs : screens, work = async () => { while (todo.length) await todo.shift()(); };
await Promise.all([work(), work(), work()]);
await browser.close(); server.close();

execFileSync('python3', ['-c', `
import sys, glob, os
from PIL import Image
t, o = sys.argv[1:3]
for f in glob.glob(t + '/*.png'):
    n = os.path.basename(f)[:-4]; im = Image.open(f).convert('RGB')
    if n.startswith('screen'): im = im.resize((1920, 1200), Image.LANCZOS)
    im.save(f'{o}/{n}.webp', quality=82, method=6); print(n, im.size, os.path.getsize(f'{o}/{n}.webp'))
`, TMP, OUT], { stdio: 'inherit' });
