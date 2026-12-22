#!/usr/bin/env node
/* The campus holds MANY digital courses (the user, 2026-12-20: "הקמפוס עצמו נועד להרבה קורסים שונים"). Today it has one,
   so this check builds a second one from the real content and opens the campus with both:

     node tools/e2e_courses.mjs        (run tools/build_web.sh first; reads dist/, writes nothing in it)

   The second course, "demo" (prefix dm), is two chapters of Apollo under another id, written by the same tools a new
   course goes through (tools/new_course.py, tools/build_hub_apollo.py --course, tools/build_maslul.py), into a folder of
   its own that the test server lays over dist/. Nobody signs in (a stand-in for the account note, as in e2e_maslul).
     1. the tools: a new course opens as a draft; a clash of ids or prefixes is refused; the build writes its packs, its
        outline and its questions, and the catalog lists both courses in order
     2. the campus home: a card for each course with its own progress, a row for each in the side bar, no "more courses
        will appear" card
     3. a course of its own: its map, its chapters open from it, the simulations of its pack, the way back to its map
     4. "continue" and the tab bar follow the course the learner is in
     5. one daily practice for all the courses: questions of both are counted and asked, each with its course's name
     6. a draft: only admins see it (with a "טיוטה" chip); its addresses send others to the campus home
     7. the in-person system stays Apollo's: a chapter of another course is not opened there
     8. no errors, nothing from outside the site, nothing scrolls sideways */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, writeFile, stat, mkdir, rm, symlink } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { extname, join, normalize, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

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
const server = createServer(async (req, res) => {
  try {
    const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    let f = join(OVER, p);
    if (!f.startsWith(OVER)) { res.writeHead(403).end(); return; }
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
async function open(path, { note = LEARNER, store = {}, width = 1440 } = {}) {
  const phone = width <= 760;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce', locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript(([st, n]) => {
    if (!sessionStorage.getItem('e2e-seeded')) { sessionStorage.setItem('e2e-seeded', '1'); for (const k of Object.keys(st)) localStorage.setItem(k, st[k]); }
    window.CampusAuth = { wanted: () => !!n, session: () => Promise.resolve(n ? { access_token: 'test' } : null), hint: () => n, me: () => Promise.resolve(null), rpc: () => Promise.resolve(null) };
  }, [store, note]);
  const page = await ctx.newPage();
  await page.clock.setFixedTime(NOW);
  const errors = [], outside = [], missing = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== BASE) outside.push(u.origin); });
  page.on('response', (r) => { const u = new URL(r.url()); if (u.origin === BASE && r.status() === 404 && !/\.(mp4|m4a|mp3|jpg)$/.test(u.pathname)) missing.push(u.pathname); });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(BASE + path, { waitUntil: 'load' });
  await page.waitForSelector('#app:not([aria-busy])', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(300);
  return { ctx, page, done: async (what) => {
    const side = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (errors.length || outside.length || missing.length || side > 1) bad.push(what + ': ' + JSON.stringify({ errors, outside, missing, side }));
    await ctx.close();
  } };
}
const text = (page, sel) => page.locator(sel).first().innerText().catch(() => '');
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
  const cards = await o.page.$$eval('.courses a.cc:not(.ghost)', (a) => a.map((x) => x.getAttribute('href')));
  check('a card for each digital course, in the order of the catalog', cards.join(',') === '#/course/apollo,#/course/demo', cards.join(','));
  check('after the courses: one card that asks for a course that is missing', await o.page.locator('.courses .cc.ghost').count() === 1 && (await o.page.getAttribute('.courses .cc.ghost', 'href')) === '#/request-course');
  check('the card says the course name', /קורס לדוגמה/.test(await text(o.page, '.courses a[data-course="demo"]')));
  const pics = await o.page.$$eval('.courses a.cc:not(.ghost) img.cc-art', (a) => a.map((x) => [x.getAttribute('src'), x.complete && x.naturalWidth > 0]));
  check('each course has a picture of its own on its card (a photograph, its own or one that no other course has), and it loads', pics.length === 2 && pics[0][0] !== pics[1][0] && pics.every((x) => /^\.\.\/assets\/covers\/\w+\.webp\?v=\w{8}$/.test(x[0]) && x[1]), JSON.stringify(pics));
  const rows = await o.page.$$eval('#sideNav .nav-i', (a) => a.map((x) => x.getAttribute('href')));
  /* the campus shell (2026-12-20): a course is opened from its card in "my courses", so the side bar stays the same with any number of courses */
  check('the side bar stays short with many courses: no row per course', rows.join(',') === '#/,#/practice,#/me,#/contact,#/request-course', rows.join(','));
  await o.done('home, new learner');
  const p = await open('/maslul/#/', { store: record() });
  check('the card of the new course shows its own progress', /1 מתוך 2 פרקים/.test(await text(p.page, '.courses a[data-course="demo"]')), await text(p.page, '.courses a[data-course="demo"]'));
  check('the Apollo card stays at its own start', /עוד לא התחלת/.test(await text(p.page, '.courses a[data-course="apollo"]')));
  check('the course the learner is in is under "הקורסים שלי", the other under "עוד קורסים בקמפוס"', await p.page.locator('#myCourses a[data-course="demo"]').count() === 1 && await p.page.locator('#moreCourses a[data-course="apollo"]').count() === 1 && await p.page.locator('#moreCourses .cc.ghost').count() === 1);
  await p.done('home, learner in demo');
}

/* ---------- 3. a course of its own ---------- */
console.log('3. a course of its own');
{
  const o = await open('/maslul/#/course/demo');
  const st = await o.page.$$eval('.wh-list .wh-i', (a) => a.map((x) => x.getAttribute('href')));
  check('its map: its own chapters', st.length === 2 && st.every((h) => /^#\/lesson\/dm0[12]\//.test(h)), st.join(','));
  check('a course is a part of "my courses": that row stays marked in the side bar', (await o.page.getAttribute('#sideNav .nav-i.on', 'href')) === '#/');
  await o.page.click('.wh-list .wh-i[data-ch="dm01"]');
  await o.page.waitForSelector('.stg', { timeout: 15000 }).catch(() => {});
  check('a station opens its chapter, from the pack of its course', /^#\/lesson\/dm01\//.test(await o.page.evaluate(() => location.hash)) && /מכניקה מסלולית/.test(await text(o.page, '#app')));
  await o.page.goto(BASE + '/maslul/#/lesson/dm01/L1');
  await o.page.waitForSelector('.xsim iframe', { timeout: 15000 }).catch(() => {});
  const fr = await o.page.$$eval('.xsim iframe', (a) => a.map((x) => x.getAttribute('src')));
  check('its simulations come from its own folder', fr.length > 0 && fr.every((s) => s.startsWith('../hub/demo-sims/')), fr.slice(0, 2).join(','));
  check('closing goes back to its own map', (await o.page.getAttribute('.ptop .iconbtn', 'href').catch(() => null)) === '#/course/demo');
  await o.done('course demo');
  const x = await open('/maslul/#/course/nosuch');
  check('the address of a course that is not there goes to the campus home', await x.page.evaluate(() => location.hash) === '#/');
  await x.done('no such course');
}

/* ---------- 4. "continue" follows the course the learner is in ---------- */
console.log('4. continue');
{
  const o = await open('/maslul/#/', { store: record({ due: false }) });
  check('"continue" on the home: the new course, at its second chapter', /קורס לדוגמה, פרק 2/.test(await text(o.page, '.hero')), await text(o.page, '.hero small'));
  const go = await o.page.getAttribute('.hero .btn', 'href');
  check('its button opens a chapter of the new course', /^#\/lesson\/dm02\//.test(go || ''), go);
  await o.done('continue desktop');
  const m = await open('/maslul/#/', { store: record({ due: false }), width: 390 });
  const tabs = await m.page.$$eval('.tabbar .tab', (a) => a.map((x) => x.getAttribute('href')));
  check('the phone tab bar is the same with any number of courses: my courses, the streak, the personal area', tabs.join(',') === '#/,#/practice,#/me', tabs.join(','));
  check('on a phone the course the learner is in is the first card', (await m.page.getAttribute('#myCourses .cc', 'data-course')) === 'demo');
  await m.done('continue phone');
}

/* ---------- 5. one daily practice for all the courses ---------- */
console.log('5. one daily practice');
{
  const o = await open('/maslul/#/', { store: record() });
  check('the home counts the questions of both courses', /7 שאלות/.test(await text(o.page, '.hook')), await text(o.page, '.hook'));
  await o.page.goto(BASE + '/maslul/#/practice');
  await o.page.waitForSelector('.stk-now', { timeout: 10000 }).catch(() => {});
  const per = await o.page.$$eval('a.mini[data-stk]', (a) => a.map((x) => x.getAttribute('data-stk') + ':' + x.innerText.replace(/\s+/g, ' ')));
  check('the streak screen: what waits in each course', per.length === 2 && per.some((t) => /^demo:.*4 מחכות היום/.test(t)) && per.some((t) => /^apollo:.*3 מחכות היום/.test(t)) && /7 שאלות מחכות/.test(await text(o.page, '.stk-now')), per.join(' | '));
  await o.page.click('.stk-now .btn');
  const kicks = [];
  for (let i = 0; i < 7; i++) {
    await o.page.waitForSelector('.quizq .kick', { timeout: 10000 }).catch(() => {});
    kicks.push(await text(o.page, '.quizq .kick'));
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
  check('a learner: no card and no row of a draft course', !(await o.page.locator('.courses a[data-course="demo"], #sideNav a[href="#/course/demo"]').count()));
  await o.page.goto(BASE + '/maslul/#/course/demo'); await o.page.waitForTimeout(400);
  check('a learner: the address of a draft goes to the campus home', await o.page.evaluate(() => location.hash) === '#/');
  await o.page.goto(BASE + '/maslul/#/lesson/dm01/open'); await o.page.waitForTimeout(400);
  check('a learner: a chapter of a draft goes to the campus home', await o.page.evaluate(() => location.hash) === '#/');
  await o.done('draft, learner');
  const a = await open('/maslul/#/', { note: ADMIN });
  check('an admin: the draft, marked "טיוטה"', /טיוטה/.test(await text(a.page, '.courses a[data-course="demo"]')));
  await a.page.goto(BASE + '/maslul/#/course/demo'); await a.page.waitForTimeout(600);
  check('an admin: its map opens', await a.page.locator('.wh-list .wh-i[data-ch="dm01"]').count() === 1);
  await a.done('draft, admin');
  await setStatus('live'); build();
}

/* ---------- 7. the in-person system stays Apollo's ---------- */
console.log('7. the in-person system');
{
  const o = await open('/maslul/#/sys/lesson/dm01/open', { note: TRAINEE });
  await o.page.waitForTimeout(400);
  check('a chapter of another course is not opened in the in-person system', await o.page.evaluate(() => location.hash) === '#/sys/course');
  check('its map is Apollo\'s', /^#\/sys\/lesson\/ap01\//.test((await o.page.getAttribute('.wh-list .wh-i', 'href').catch(() => '')) || ''));
  await o.done('sys');
}

check('no errors, nothing from outside the site, nothing missing, nothing scrolls sideways', !bad.length, bad.join('\n'));
await browser.close();
server.close();
await rm(WORK, { recursive: true, force: true });
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
