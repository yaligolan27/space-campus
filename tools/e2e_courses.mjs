#!/usr/bin/env node
/* The campus holds MANY digital courses (the user, 2026-12-20: "הקמפוס עצמו נועד להרבה קורסים שונים"). Today it has one,
   so this check builds a second one from the real content and opens the campus with both:

     node tools/e2e_courses.mjs        (run tools/build_web.sh first; reads dist/, writes nothing in it)

   The second course, "demo" (prefix dm), is two chapters of Apollo under another id, written by the same tools a new
   course goes through (tools/new_course.py, tools/build_hub_apollo.py --course, tools/build_maslul.py), into a folder of
   its own that the test server lays over dist/. Nobody signs in (a stand-in for the account note, as in e2e_maslul).
     1. the tools: a new course opens as a draft; a clash of ids or prefixes is refused; the build writes its packs, its
        outline and its questions, and the catalog lists both courses in order
     2. the campus home: a round window for each course with its own progress, and no row for a course in the menu
     3. a course of its own: its wheel of chapters, its chapters open from it, the simulations of its pack, the way back
     4. "continue" and the tab bar follow the course the learner is in
     5. one daily practice for all the courses: questions of both are counted and asked, each with its course's name
     6. a draft: only admins see it (with a "טיוטה" chip); its addresses send others to the campus home
     7. the in-person system stays Apollo's: a chapter of another course is not opened there
     8. a hidden course from the private repository (tools/private_courses.py): named nowhere but in its own files
     9. no errors, nothing from outside the site, nothing scrolls sideways */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, writeFile, stat, mkdir, rm, symlink } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { extname, join, normalize, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { farOf, says } from './far.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const REPO = resolve(fileURLToPath(new URL('..', import.meta.url)));
const DIST = join(REPO, 'dist');
const WORK = join(tmpdir(), 'campus-e2e-courses');
const OVER = join(WORK, 'over');                       /* what the server serves before dist/ */
const CRS = join(WORK, 'courses');

let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail ? '   ' + detail : '')); } }
const py = (args, opt = {}) => execFileSync('python3', args, { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...opt });
function refused(args) { try { py(args); return ''; } catch (e) { return String(e.stderr || e.message); } }

/* ---------- 1. the tools ---------- */
console.log('1. the tools');
await rm(WORK, { recursive: true, force: true });
await mkdir(CRS, { recursive: true });
/* the registry of this check: the real one with Apollo as its only course in the campus, so the check reads the same
   whatever other courses the campus holds by now (each of them is checked by the crawl and by its own smoke test) */
const real = JSON.parse(await readFile(join(REPO, 'courses/courses.json'), 'utf8'));
real.courses = real.courses.filter((c) => c.id === 'apollo' || !(c.kind === 'digital' && (c.status === 'live' || c.status === 'draft')));
await writeFile(join(CRS, 'courses.json'), JSON.stringify(real, null, 2));
await symlink(join(REPO, 'courses/apollo'), join(CRS, 'apollo'));
py(['tools/new_course.py', 'demo', '--prefix', 'dm', '--name', 'קורס לדוגמה', '--add', 'שני פרקים', '--what', 'קורס שני בקמפוס, לבדיקה', '--courses', CRS]);
const reg = JSON.parse(await readFile(join(CRS, 'courses.json'), 'utf8'));
const row = reg.courses.find((c) => c.id === 'demo');
check('new_course.py: the course opens as a draft of the campus', row && row.kind === 'digital' && row.status === 'draft' && reg.courses[0].id === 'apollo', JSON.stringify(row));
check('a second course with the same prefix is refused', /prefix/.test(refused(['tools/new_course.py', 'demo2', '--prefix', 'ap', '--name', 'x', '--courses', CRS])));
check('a course id that exists is refused', /exists/.test(refused(['tools/new_course.py', 'demo', '--prefix', 'zz', '--name', 'x', '--courses', CRS])));
check('an id that is not small English letters is refused', /letters/.test(refused(['tools/new_course.py', 'Demo-1', '--prefix', 'zz', '--name', 'x', '--courses', CRS])));
/* its content: the first two chapters of Apollo, in one part */
const ap = JSON.parse(await readFile(join(REPO, 'courses/apollo/course.json'), 'utf8'));
const dc = JSON.parse(await readFile(join(CRS, 'demo/course.json'), 'utf8'));
dc.chapters = ap.chapters.slice(0, 2).map((e) => ({ ...e, id: 'demo-' + String(e.n).padStart(2, '0') }));
dc.parts = [{ id: 'p1', title: 'חלק א · ההתחלה', sub: 'פרקים 1 ו-2', chapters: dc.chapters.map((e) => e.slug) }];
await writeFile(join(CRS, 'demo/course.json'), JSON.stringify(dc, null, 2));
for (const e of dc.chapters) await symlink(join(REPO, 'courses/apollo/chapters', e.slug), join(CRS, 'demo/chapters', e.slug));
await symlink(join(REPO, 'courses/apollo/shared'), join(CRS, 'demo/shared'));
check('the build lists the draft among the courses to build', py(['tools/build_maslul.py', '--list-courses', '--courses', CRS]).trim().split('\n').join(',') === 'apollo,demo');
const setStatus = async (st) => { reg.courses.find((c) => c.id === 'demo').status = st; await writeFile(join(CRS, 'courses.json'), JSON.stringify(reg, null, 2)); };
await setStatus('live');
await mkdir(join(OVER, 'hub/packs'), { recursive: true });
await symlink(join(DIST, 'hub/packs/apollo'), join(OVER, 'hub/packs/apollo'));
py(['tools/build_hub_apollo.py', '--course', 'demo', '--courses', CRS, '--out', join(OVER, 'hub'), '--quiet']);
const build = () => py(['tools/build_maslul.py', '--courses', CRS, '--packs', join(OVER, 'hub/packs'), '--out', join(OVER, 'maslul'), '--only-campus']);
build();
py(['tools/build_lessons.py', '--packs', join(OVER, 'hub/packs'), '--out', join(OVER, 'maslul')]);
const cat = JSON.parse(await readFile(join(OVER, 'maslul/data/catalog.json'), 'utf8'));
const D = JSON.parse(await readFile(join(OVER, 'maslul/data/demo.json'), 'utf8'));
const A = JSON.parse(await readFile(join(DIST, 'maslul/data/apollo.json'), 'utf8'));
const DC = JSON.parse(await readFile(join(OVER, 'maslul/data/demo-cards.json'), 'utf8')).cards;
const AC = JSON.parse(await readFile(join(DIST, 'maslul/data/apollo-cards.json'), 'utf8')).cards;
check('the catalog: both courses, in the order of courses.json, with status and prefix', cat.courses.map((c) => c.id + ':' + c.status + ':' + c.prefix).join(',') === 'apollo:live:ap,demo:live:dm', JSON.stringify(cat.courses.map((c) => c.id)));
check('the outline of the new course: its own chapter ids (dm01, dm02) in one part', D.chapters.map((c) => c.id).join(',') === 'dm01,dm02' && D.parts.length === 1 && D.parts[0].ids.join(',') === 'dm01,dm02');
check('its packs: its own course id, its own simulations folder', await stat(join(OVER, 'hub/packs/demo/dm01.json')).then(() => true, () => false) &&
  JSON.parse(await readFile(join(OVER, 'hub/packs/demo/dm01.json'), 'utf8')).domain === 'demo' && await stat(join(OVER, 'hub/demo-sims/01-orbital-mechanics.html')).then(() => true, () => false));
check('its review questions: ids of its own, never the ids of another course', DC.length > 20 && DC.every((c) => /^dm0[12]/.test(c.id) && /^dm0[12]$/.test(c.ch)) && !DC.some((c) => AC.find((a) => a.id === c.id)), DC.length);

/* ---------- the server: the built course over dist/ ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
let FRONT = OVER;                                      /* section 8 puts the build with a hidden course here */
const server = createServer(async (req, res) => {
  try {
    const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    let f = join(FRONT, p);
    if (!f.startsWith(FRONT)) { res.writeHead(403).end(); return; }
    if (!(await stat(f).then((x) => x.isFile(), () => false))) f = join(DIST, p);
    if ((await stat(f)).isDirectory()) f = join(f, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(await readFile(f));
  } catch (e) { res.writeHead(404).end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;
const NOW = new Date('2026-12-14T08:20:00Z'), DAY = 864e5;
const LEARNER = { n: 'דנה', r: 1 }, ADMIN = { n: 'מאיה', r: 1, a: true }, TRAINEE = { n: 'נועה', t: 1, r: 1, c: true };
const browser = await chromium.launch();
const bad = [];
async function open(path, { note = LEARNER, store = {}, width = 1440, before } = {}) {
  const phone = width <= 760;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce', locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript(([st, n]) => {
    if (!sessionStorage.getItem('e2e-seeded')) { sessionStorage.setItem('e2e-seeded', '1'); for (const k of Object.keys(st)) localStorage.setItem(k, st[k]); }
    window.CampusAuth = { wanted: () => !!n, session: () => Promise.resolve(n ? { access_token: 'test' } : null), hint: () => window.NOTE || n, me: () => Promise.resolve(null), rpc: () => Promise.resolve(null) };
  }, [store, note]);
  const page = await ctx.newPage();
  await page.clock.setFixedTime(NOW);
  const errors = [], outside = [], missing = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== BASE) outside.push(u.origin); });
  page.on('response', (r) => { const u = new URL(r.url()); if (u.origin === BASE && r.status() === 404 && !/\.(mp4|m4a|mp3|jpg)$/.test(u.pathname)) missing.push(u.pathname); });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  if (before) await before(page);
  await page.goto(BASE + path, { waitUntil: 'load' });
  await page.waitForSelector('#app:not([aria-busy])', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(300);
  return { ctx, page, done: async (what) => {
    const side = await page.evaluate(() => document.documentElement.scrollWidth - Math.min(innerWidth, screen.width));
    if (errors.length || outside.length || missing.length || side > 1) bad.push(what + ': ' + JSON.stringify({ errors, outside, missing, side }));
    await ctx.close();
  } };
}
const text = (page, sel) => page.locator(sel).first().innerText().then((t) => t.replace(/\u2060/g, '').replace(/\u00a0/g, ' '), () => '');      /* without the signs that hold two words on one line */
const ago = (d) => new Date(NOW.getTime() - d * DAY).toISOString();
/* a learner in the new course: its first chapter done, the second started; questions of both courses wait today */
function record({ topic = 'dm02', due = true } = {}) {
  const topics = { dm01: { lessons: {}, test: { pass: true, score: 18, of: 20 } }, dm02: { lessons: {} } };
  D.chapters[0].lessons.forEach((l) => { topics.dm01.lessons[l.id] = { done: ago(3) }; });
  topics.dm02.lessons[D.chapters[1].lessons[0].id] = { parts: { pos: { maslul: 0.3 } }, mstep: 2 };
  const cards = {};
  if (due) {
    DC.filter((c) => c.ch === 'dm01').slice(0, 4).forEach((c) => { cards[c.id] = { due: NOW.getTime() - 36e5, topic: 'dm01', seeded: NOW.getTime() - 2 * DAY }; });
    AC.filter((c) => c.ch === 'ap01').slice(0, 3).forEach((c) => { cards[c.id] = { due: NOW.getTime() - 36e5, topic: 'ap01', seeded: NOW.getTime() - 2 * DAY }; });
  }
  return { 'etz7-state:solo': JSON.stringify({ v: 1, started: ago(5), course: 'demo', cur: {}, topic, topics, cards, evidence: [], days: {}, sims: [], prefs: {}, saved: ago(0.1) }) };
}

/* ---------- 2. the campus home ---------- */
console.log('2. the campus home');
{
  const o = await open('/maslul/#/');
  /* the first visit asks one question: a window for each course, in the order of the catalog, and one press is its first lesson */
  const wins = await o.page.$$eval('.pick .win', (a) => a.map((x) => [x.getAttribute('data-course'), x.querySelector('h3').innerText, x.querySelector('a.btn').getAttribute('href')]));
  check('the first visit: a window for each digital course, in the order of the catalog', wins.map((x) => x[0]).join(',') === 'apollo,demo', JSON.stringify(wins));
  check('the window says the course name, and its button opens its first chapter', /קורס לדוגמה/.test((wins[1] || [])[1]) && (wins[1] || [])[2] === '#/lesson/dm01/open', JSON.stringify(wins));
  const walls = await o.page.$$eval('.pick .win > img', (a) => a.map((x) => [x.getAttribute('src'), x.complete && x.naturalWidth > 0]));
  check('each course is a photograph, its own or one that no other course has, and it loads', walls.length === 2 && walls[0][0] !== walls[1][0] && walls.every((x) => /^\.\.\/assets\/(covers|walls)\/[\w-]+\.webp\?v=\w{8}(&d=\w{8})?$/.test(x[0]) && x[1]), JSON.stringify(walls));      /* d: a map of its depth stands beside it (tools/photo_depth.py) */
  await o.done('home, new learner');
  const p = await open('/maslul/#/', { store: record() });
  const rows = await p.page.$$eval('.home .crs[data-course]', (a) => a.map((x) => [x.getAttribute('data-course'), x.getAttribute('aria-pressed')].join()));
  check('after it: a round window for each course, and the one the learner is in is chosen', rows.join(' ') === 'apollo,false demo,true', rows.join(' '));
  const how = farOf(record()['etz7-state:solo'], D.chapters), own = await text(p.page, '.crs[data-course="demo"]');
  check('the window of the new course shows its own progress: how much of it is behind, and the time that is left', own.startsWith(how.pc) && says(await text(p.page, '.crs[data-course="demo"] small'), how.left), own + ' ' + JSON.stringify(how));
  check('the window of Apollo stays at its own start: how long it is, and no percent', /^\d+ שעות$/.test((await text(p.page, '.crs[data-course="apollo"] small')).trim()) && !(await p.page.locator('.crs[data-course="apollo"] .pw-p').count()), await text(p.page, '.crs[data-course="apollo"]'));
  const pics = await p.page.$$eval('.crs[data-course] .pw img', (a) => a.map((x) => [x.getAttribute('src'), x.complete && x.naturalWidth > 0]));
  check('and each is a window to a photograph of its own', pics.length === 2 && pics[0][0] !== pics[1][0] && pics.every((x) => /\.webp/.test(x[0]) && x[1]), JSON.stringify(pics));
  const nav = await p.page.$$eval('#bar .nav-i', (a) => a.map((x) => x.getAttribute('href'))), more = await p.page.$$eval('#whoMenu a.menu-i', (a) => a.map((x) => x.getAttribute('href')));
  /* a course is opened from its window, so the navigation stays the same with any number of courses */
  check('the navigation stays short with many courses: three places, no row per course', nav.join(',') === '#/,#/practice,#/me', nav.join(','));
  check('a course that is missing is asked for from the menu under the letter of the user', more.includes('#/request-course') && !more.some((x) => /course\//.test(x)), more.join(','));
  await p.done('home, learner in demo');
}

/* ---------- 3. a course of its own ---------- */
console.log('3. a course of its own');
{
  const o = await open('/maslul/#/course/demo');
  const st = await o.page.$$eval('.chs button[data-ch]', (a) => a.map((x) => x.getAttribute('data-ch')));
  check('its chapters are its own', st.join(',') === 'dm01,dm02', st.join(','));
  check('and so are the topics of the chosen chapter', (await o.page.$$eval('.tps a', (a) => a.map((x) => x.getAttribute('href')))).every((h) => /^#\/lesson\/dm01\/(L\d+|sum)$/.test(h)) && await o.page.locator('.tps a').count() === D.chapters[0].lessons.length + 1);
  check('a course is a part of "the courses": that place stays marked', (await o.page.getAttribute('#bar .nav-i[aria-current="page"]', 'href')) === '#/');
  await o.page.click('.chs button[data-ch="dm02"]');
  await o.page.waitForFunction(() => /dm02/.test((document.querySelector('#lead .acts .btn') || { getAttribute: () => '' }).getAttribute('href')), null, { timeout: 5000 }).catch(() => {});
  check('a press on another chapter brings its topics and its button, on the same screen', await o.page.evaluate(() => location.hash) === '#/course/demo' && /^#\/lesson\/dm02\//.test(await o.page.getAttribute('#lead .acts .btn', 'href')));
  await o.page.click('.chs button[data-ch="dm01"]');
  await o.page.waitForFunction(() => /dm01/.test((document.querySelector('#lead .acts .btn') || { getAttribute: () => '' }).getAttribute('href')), null, { timeout: 5000 }).catch(() => {});
  await o.page.click('#lead .acts .btn');
  await o.page.waitForSelector('.les-page', { timeout: 15000 }).catch(() => {});
  check('its button opens the chapter, from the pack of its course', await o.page.evaluate(() => location.hash) === '#/lesson/dm01/open' && /מכניקה מסלולית/.test(await text(o.page, '#app')), await text(o.page, '#app'));
  await o.page.goto(BASE + '/maslul/#/lesson/dm01/L1/s1');
  await o.page.waitForSelector('.les-stage', { state: 'attached', timeout: 15000 }).catch(() => {});
  const fr = await o.page.$$eval('.les-stage', (a) => a.map((x) => x.getAttribute('src')));
  check('its simulations come from its own folder', fr.length === 1 && fr[0].startsWith('../hub/demo-sims/'), fr.join(','));
  check('the way back leads to its own page', /^#\/(course\/demo|lesson\/dm01\/L1)$/.test(await o.page.getAttribute('.les-back', 'href').catch(() => '') || ''), await o.page.getAttribute('.les-back', 'href').catch(() => ''));
  await o.done('course demo');
  const x = await open('/maslul/#/course/nosuch');
  check('the address of a course that is not there goes to the campus home', await x.page.evaluate(() => location.hash) === '#/');
  await x.done('no such course');
}

/* ---------- 4. "continue" follows the course the learner is in ---------- */
console.log('4. continue');
{
  const o = await open('/maslul/#/', { store: record({ due: false }) });
  check('"continue" on the home: the topic of the new course that was begun, in its second chapter', (await text(o.page, '#lead h1')) === D.chapters[1].lessons[0].n && /עצרת באמצע הנושא/.test(await text(o.page, '#lead p')), await text(o.page, '#lead'));
  const go = await o.page.getAttribute('#lead .btn', 'href');
  check('its button opens a chapter of the new course', /^#\/lesson\/dm02\//.test(go || ''), go);
  await o.done('continue desktop');
  const m = await open('/maslul/#/', { store: record({ due: false }), width: 390 });
  const tabs = await m.page.$$eval('.tabbar .tab', (a) => a.map((x) => x.getAttribute('href')));
  check('the tabs of a phone are the same with any number of courses', tabs.join(',') === '#/,#/practice,#/me', tabs.join(','));
  check('on a phone the course the learner is in is the chosen window, and it is in view', (await m.page.getAttribute('.crs[aria-pressed="true"]', 'data-course')) === 'demo' && await m.page.locator('.crs[aria-pressed="true"]').evaluate((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; }));
  await m.done('continue phone');
}

/* ---------- 5. one daily practice for all the courses ---------- */
console.log('5. one daily practice');
{
  const o = await open('/maslul/#/', { store: record() });
  check('the home counts the questions of both courses', /7 שאלות/.test(await text(o.page, '.day')), await text(o.page, '.day'));
  await o.page.goto(BASE + '/maslul/#/practice');
  await o.page.waitForSelector('.plc .btn', { timeout: 10000 }).catch(() => {});
  check('and so does the practice', /(^| )7 שאלות,/.test(await text(o.page, '.plc .lead > p:not([class])')), await text(o.page, '.plc .lead'));
  await o.page.click('.plc .acts .btn');
  const kicks = [];
  for (let i = 0; i < 7; i++) {
    await o.page.waitForSelector('#ask .kick', { timeout: 10000 }).catch(() => {});
    kicks.push(await text(o.page, '#ask .kick'));
    await o.page.click('.opt[data-opt="0"]').catch(() => {});
    await o.page.evaluate(() => document.dispatchEvent(new Event('pointerdown')));
    const nx = o.page.locator('#pfoot [data-act="next"]');
    if (await nx.count()) await nx.click().catch(() => {});
    await o.page.waitForTimeout(150);
  }
  check('the questions of both courses, each with its course name', kicks.filter((k) => /^קורס לדוגמה/.test(k)).length === 4 && kicks.filter((k) => /^אפולו/.test(k)).length === 3, kicks.join(' | '));
  const rec = await o.page.evaluate(() => JSON.parse(localStorage.getItem('etz7-state:solo')));
  check('each answer is kept on its own question, with its own chapter', Object.keys(rec.cards).filter((id) => rec.cards[id].reps).length === 7 && rec.cards[DC[0].id].topic === 'dm01');
  await o.done('practice');
}

/* ---------- 6. a draft ---------- */
console.log('6. a draft');
{
  await setStatus('draft'); build();
  const o = await open('/maslul/#/');
  check('a learner: nothing of a draft course', !(await o.page.locator('[data-course="demo"], a[href*="dm0"], a[href="#/course/demo"]').count()) && await o.page.locator('[data-course="apollo"]').count() === 1);
  await o.page.goto(BASE + '/maslul/#/course/demo'); await o.page.waitForTimeout(400);
  check('a learner: the address of a draft goes to the campus home', await o.page.evaluate(() => location.hash) === '#/');
  await o.page.goto(BASE + '/maslul/#/lesson/dm01/open'); await o.page.waitForTimeout(400);
  check('a learner: a chapter of a draft goes to the campus home', await o.page.evaluate(() => location.hash) === '#/');
  await o.done('draft, learner');
  const a = await open('/maslul/#/', { note: ADMIN });
  check('an admin: the draft, marked "טיוטה"', /טיוטה/.test(await text(a.page, '.crs[data-course="demo"]')));
  await a.page.goto(BASE + '/maslul/#/course/demo'); await a.page.waitForTimeout(600);
  check('an admin: its page opens', await a.page.locator('.chs button[data-ch="dm01"]').count() === 1);
  await a.done('draft, admin');
  await setStatus('live'); build();
}

/* ---------- 7. the in-person system stays Apollo's ---------- */
console.log('7. the in-person system');
{
  const o = await open('/maslul/#/sys/lesson/dm01/open', { note: TRAINEE });
  await o.page.waitForTimeout(400);
  check('a chapter of another course is not opened in the in-person system', await o.page.evaluate(() => location.hash) === '#/sys/course');
  check('its chapters are Apollo\'s', (await o.page.$$eval('.chs button[data-ch]', (a) => a.map((x) => x.getAttribute('data-ch')))).every((x) => /^ap\d\d$/.test(x)) && await o.page.locator('.chs button[data-ch="ap01"]').count() === 1);
  await o.done('sys');
}

/* ---------- 8. a hidden course from the private repository ---------- */
console.log('8. a hidden course');
{
  const R = join(WORK, 'private'), C2 = join(WORK, 'courses2'), OUT = join(WORK, 'over2'), git = (...x) => execFileSync('git', ['-C', R, '-c', 'user.name=t', '-c', 'user.email=t@example.com', ...x], { stdio: 'ignore' });
  await mkdir(join(R, 'courses'), { recursive: true }); await mkdir(C2, { recursive: true }); await mkdir(join(OUT, 'hub/packs'), { recursive: true });
  execFileSync('cp', ['-R', join(CRS, 'demo'), join(R, 'courses/demo')]);
  await mkdir(join(R, 'courses/demo/photos'));
  for (const [a, b] of [['covers/hubble', 'cover'], ['walls/hubble', 'wall'], ['walls/hubble-depth', 'wall-depth']]) await writeFile(join(R, 'courses/demo/photos', b + '.webp'), await readFile(join(REPO, 'campus/assets', a + '.webp')));
  await writeFile(join(R, 'courses.json'), JSON.stringify({ courses: [{ id: 'demo', kind: 'digital', status: 'live', level: 'deep', name: 'קורס לדוגמה', what: 'x' }] }));
  execFileSync('git', ['init', '-q', R]); git('add', '-A'); git('commit', '-qm', 'x');
  await writeFile(join(C2, 'courses.json'), JSON.stringify(real, null, 2)); await symlink(join(REPO, 'courses/apollo'), join(C2, 'apollo')); await symlink(join(DIST, 'hub/packs/apollo'), join(OUT, 'hub/packs/apollo'));
  const env = { ...process.env, CAMPUS_PRIVATE_REPO: 'file://' + R, CAMPUS_PRIVATE_TOKEN: '' }, add = () => py(['tools/private_courses.py', '--add', '--courses', C2], { env });
  add();
  check('it joins the courses, marked secret', JSON.parse(await readFile(join(C2, 'courses.json'), 'utf8')).courses.find((c) => c.id === 'demo')?.secret === true);
  let twice = ''; try { add(); } catch (e) { twice = String(e.stderr); }
  check('an id that is taken stops the build', /taken/.test(twice), twice);
  let lost = ''; try { py(['tools/private_courses.py', '--add', '--courses', C2], { env: { ...env, CAMPUS_PRIVATE_REPO: 'file:///nowhere' } }); } catch (e) { lost = String(e.stderr); }
  check('a repository that cannot be read stops the build, and says nothing of its address', /was not read/.test(lost) && !/nowhere/.test(lost), lost);
  check('a copy that is not a build machine stays as it is', /left out/.test(py(['tools/private_courses.py', '--add'], { env: { ...env, VERCEL: '', CAMPUS_PRIVATE_LOCAL: '' } })));
  py(['tools/build_hub_apollo.py', '--course', 'demo', '--courses', C2, '--out', join(OUT, 'hub'), '--quiet']);
  py(['tools/build_maslul.py', '--courses', C2, '--packs', join(OUT, 'hub/packs'), '--out', join(OUT, 'maslul'), '--only-campus']);
  const read = (p) => readFile(join(OUT, 'maslul/data', p), 'utf8'), D2 = JSON.parse(await read('demo.json'));
  check('it is not in the catalog, by id or by name', !/demo|קורס לדוגמה/.test(await read('catalog.json')));
  check('its row comes with its own outline', D2.row && D2.row.id === 'demo' && D2.row.level === 'deep');
  check('its photographs stand behind the door of the course', [D2.row.cover, D2.row.wall, D2.chapters[0].pic].every((u) => u.startsWith('data/demo-pics/')) && /[?&]d=/.test(D2.row.wall) && await stat(join(OUT, 'maslul/data/demo-pics/wall-depth.webp')).then(() => true, () => false), D2.row.wall);
  const { courseOf } = await import(join(REPO, 'server/gate.mjs'));
  check('and the door knows whose they are', courseOf('/maslul/data/demo-pics/wall.webp') === 'demo' && courseOf('/courses/demo/course.json') === 'demo');
  /* the screens: who has no access hears nothing of it; access that is given while the campus is still loading needs no second visit */
  py(['tools/build_lessons.py', '--packs', join(OUT, 'hub/packs'), '--out', join(OUT, 'maslul')]);
  FRONT = OUT;
  const noteOf = (...ids) => { const mine = ids.filter((x) => x === 'demo'); return { ...LEARNER, cz: { o: [], h: mine, x: mine, e: mine, s: ids, k: ids, q: [], w: [], n: [], lv: {} } }; }, asked = [];
  const wins = (o) => o.page.$$eval('.pick .win', (a) => a.map((x) => x.getAttribute('data-course')).join(','));
  const out = await open('/maslul/#/', { note: noteOf('apollo'), before: (page) => page.on('request', (r) => { if (/demo|dm0/.test(r.url())) asked.push(r.url()); }) });
  check('without access: nothing of it on the screen, and no file of it is asked for', !/קורס לדוגמה/.test(await text(out.page, 'body')) && !asked.length, asked.join(' '));
  await out.done('hidden, without access');
  const inn = await open('/maslul/#/', { note: noteOf('apollo'), before: (page) => page.route('**/maslul/data/apollo.json*', async (r) => {
    await page.evaluate((n) => { window.NOTE = n; document.dispatchEvent(new CustomEvent('campus:acct')); }, noteOf('apollo', 'demo')); await r.continue(); }) });
  check('access that was given while the campus was loading: its window is there', await wins(inn) === 'apollo,demo', await wins(inn));
  await inn.page.evaluate(() => { location.hash = '#/lesson/dm01/L1'; }); await inn.page.waitForSelector('.les h2', { timeout: 5000 }).catch(() => {});
  check('and a topic of it opens', await inn.page.evaluate(() => location.hash) === '#/lesson/dm01/L1' && (await text(inn.page, 'body')).includes(D2.chapters[0].lessons[0].t || D2.chapters[0].lessons[0].n), await inn.page.evaluate(() => location.hash));
  await inn.done('hidden, with access');
  FRONT = OVER;
  const cat = (...x) => py(['tools/build_catalog.py', '--courses', C2, ...x]), sql = cat('--secret', 'demo');
  check('the catalog that goes to a migration of this repository does not hold it', /"id":"apollo"/.test(cat('--json')) && !/demo|קורס לדוגמה/.test(cat('--json') + cat()));
  check('its own catalog opens its row as hidden before it is loaded, and holds no other course', /insert into campus\.courses[^;]*'demo'[^;]*'hidden'\)\s*on conflict \(course_id\) do nothing;\s*select campus_private\.catalog_apply\(/.test(sql) && !/"id":"apollo"/.test(sql), sql.slice(0, 700));
  check('a course that everybody may know has no such file', /not a secret course/.test(refused(['tools/build_catalog.py', '--courses', C2, '--secret', 'apollo'])));
  const chk = () => { try { py(['tools/private_courses.py', '--check', OUT, '--courses', C2]); return ''; } catch (e) { return String(e.stderr); } };
  check('the check of the built site passes', chk() === '', chk());
  await mkdir(join(OUT, 'admin'), { recursive: true }); await writeFile(join(OUT, 'admin/x.json'), '{"t":"קורס לדוגמה"}');
  check('and fails when an open page names the course', /admin\/x\.json/.test(chk()));
}

check('no errors, nothing from outside the site, nothing missing, nothing scrolls sideways', !bad.length, bad.join('\n'));
await browser.close();
server.close();
await rm(WORK, { recursive: true, force: true });
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
