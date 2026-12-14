#!/usr/bin/env node
/* End-to-end check of "המסלול", the new campus (maslul/): the home of the DIGITAL courses, TEMPORARY behind the old / new
   switch until the whole site moves to it at once.

     node tools/e2e_maslul.mjs [--shots DIR]        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself and opens the real pages in a browser. Nobody signs in: the sign-in library is replaced by
   a small stand-in (the real one steps aside when window.CampusAuth is already there). No database is needed. The clock is
   fixed at Monday 14.12.2026, 10:20 in Israel. The answers come from the course content itself (the campus packs).
     1. the way in: the new design opens /maslul/, the current design is sent back to the campus, the switch is there
     2. the campus home: digital courses only, "continue", the daily practice as the first thing when it waits (the hook of
        the streak), the in-person courses behind their own link, never a schedule or attendance
     3. the in-person courses: apart, each with its own system; what a member and someone outside see
     4. the course home: parts, the path of chapters, the lessons of a chapter open the lesson screen, the practice exam
        opens after the lessons, no schedule or attendance
     5. a lesson: the opening question, one idea per step with its check, what to take from it, the short check of the lesson;
        what is kept (where the learner stopped, the result, the questions that join the daily practice, the streak)
     6. the practice exam of a chapter: from 70, the result kept, "מבחן תרגול" and "תוצאה", never "ציון"
     7. the daily practice of the campus: before any lesson, questions waiting (the same spaced-repetition schedule as the
        campus), done for today, five more on request; questions of other courses are not counted
     8. day / night: the device's setting at first, the choice is kept for the whole site
     9. on a phone: the tab bar with the practice waiting, the path from top to bottom, the lesson with its button at the bottom
    10. widths from a small phone to a wide screen, every screen: no errors, nothing scrolls sideways, every file from the site */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null;
const ROOT = resolve(here, 'dist');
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
if (SHOTS) await mkdir(SHOTS, { recursive: true });

const C = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo.json'), 'utf8'));
const CARDS = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-cards.json'), 'utf8')).cards;
const PACK = {};
async function pack(id) { return PACK[id] || (PACK[id] = JSON.parse(await readFile(join(ROOT, 'hub/packs/apollo/' + id + '.json'), 'utf8'))); }
const NOW = new Date('2026-12-14T08:20:00Z');                                  /* Monday, 10:20 in Israel */
const DAY = 864e5, TODAY = '2026-12-14';
const ago = (days) => new Date(NOW.getTime() - days * DAY).toISOString();
const ch1 = C.chapters[0], ch2 = C.chapters[1];

/* the campus record (etz7-state:solo, the same as the current campus) of a learner partway: chapter 1 done and its exam
   passed, chapter 2: two lessons done, the third 40% in (stopped at its second idea), three days of learning before today */
function partway({ cards = 'due', today = false, extra = {}, last = 2 / 24 } = {}) {
  const topics = { [ch1.id]: { lessons: {}, test: { pass: true, score: 17, of: 20 } }, [ch2.id]: { lessons: {} } };
  ch1.lessons.forEach((l, i) => { topics[ch1.id].lessons[l.id] = { done: ago(5 - i * 0.5), test: { pass: true, score: 7, of: 8 } }; });
  ch2.lessons.slice(0, 2).forEach((l, i) => { topics[ch2.id].lessons[l.id] = { done: ago(2 - i) }; });
  topics[ch2.id].lessons[ch2.lessons[2].id] = { parts: { pos: { maslul: 0.4 } }, mstep: 2 };
  const days = {};
  for (let k = 1; k <= 3; k++) days[new Date(NOW.getTime() - k * DAY + 2 * 36e5).toISOString().slice(0, 10)] = 2;
  if (today) days[TODAY] = 3;
  const cs = {};
  const mine = CARDS.filter((c) => c.ch === ch1.id);
  if (cards === 'due') mine.forEach((c, i) => { cs[c.id] = i < 12 ? { due: NOW.getTime() - (i % 3) * 36e5, topic: ch1.id, seeded: NOW.getTime() - 2 * DAY }
    : { S: 9, D: 5, last: NOW.getTime() - 3 * DAY, due: NOW.getTime() + 6 * DAY, reps: 2, lapses: 0, g: 3, topic: ch1.id }; });
  if (cards === 'later') mine.forEach((c) => { cs[c.id] = { S: 3, D: 5, last: NOW.getTime() - last * DAY, due: NOW.getTime() + 3 * DAY, reps: 1, lapses: 0, g: 3, topic: ch1.id }; });
  Object.assign(cs, extra);
  return JSON.stringify({ v: 1, started: ago(6), course: 'apollo', cur: {}, topic: ch2.id, topics, cards: cs, evidence: [], days, sims: [], prefs: {}, saved: ago(0.1) });
}

/* the stand-in for assets/campus-auth.js: who is signed in (note = the account note) */
function standIn(note) {
  window.CampusAuth = {
    wanted: function () { return !!note; },
    session: function () { return Promise.resolve(note ? { access_token: 'test' } : null); },
    hint: function () { return note; },
    me: function () { return Promise.resolve(null); },
    rpc: function () { return Promise.resolve(null); }
  };
}
const TRAINEE = { n: 'נועה', t: 1, r: 1 };              /* a trainee of the in-person course */
const LEARNER = { n: 'דנה', r: 1 };                      /* signed in, not in an in-person course */

const browser = await chromium.launch();
async function open(path, { width = 1440, scheme = 'dark', note = TRAINEE, store = {}, ui = 'new', session = {} } = {}) {
  const phone = width <= 760;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, colorScheme: scheme,
    reducedMotion: 'reduce', locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript(([u, st, ss]) => {
    if (sessionStorage.getItem('e2e-seeded')) return;
    sessionStorage.setItem('e2e-seeded', '1');
    if (u) localStorage.setItem('campus-ui', u);
    for (const k of Object.keys(st)) localStorage.setItem(k, st[k]);
    for (const k of Object.keys(ss)) sessionStorage.setItem(k, ss[k]);
  }, [ui, store, session]);
  await ctx.addInitScript(standIn, note);
  const page = await ctx.newPage();
  await page.clock.setFixedTime(NOW);
  const errors = [], outside = [], asked = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== BASE) outside.push(u.origin); else asked.push(u.pathname); });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(BASE + path, { waitUntil: 'load' });
  await page.waitForSelector('#app:not([aria-busy])', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(250);
  return { ctx, page, errors, outside, asked };
}
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
const text = (page, sel) => page.locator(sel).first().innerText().catch(() => '');
const href = (page, sel) => page.locator(sel).first().getAttribute('href').catch(() => null);
const record = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('etz7-state:solo') || 'null'));
const lessonHash = (c, L) => '#/lesson/' + c.id + '/' + L.id;
const norm = (t) => String(t || '').replace(/\s+/g, ' ').trim();

/* the question on the screen, found in the course content; answers it right or wrong (or presses "לא בטוח") */
async function answer(page, pool, how) {
  await page.waitForSelector('.q-t', { timeout: 8000 });
  const t = norm(await text(page, '.q-t'));
  const q = pool.find((x) => norm(x.q) === t);
  if (!q) return { found: false, t };
  if (how === 'reveal') { await page.click('#pfoot [data-act="reveal"]'); return { found: true, q }; }
  if (q.type === 'num') await page.fill('.numin input', how === 'right' ? String(q.answer) : '987654');
  else {
    const want = how === 'right' ? q.ok : (q.ok + 1) % q.options.length;
    await page.click('.opt[data-opt="' + want + '"]');
  }
  await page.click('#pfoot [data-act="check"]');
  return { found: true, q };
}
const next = (page) => page.click('#pfoot [data-act="next"]');

/* ---------- 1. the way in ---------- */
console.log('1. the way in');
{
  const o = await open('/maslul/', { ui: null });
  await o.page.waitForURL((u) => u.pathname === '/', { timeout: 15000 }).catch(() => {});
  check('a browser on the current design is sent back to the campus', new URL(o.page.url()).pathname === '/', o.page.url());
  await o.ctx.close();
  const v = await open('/maslul/?ui=new', { ui: null });
  const s = await v.page.evaluate(() => ({ ui: document.documentElement.getAttribute('data-ui'), path: location.pathname + location.search, sw: !!document.querySelector('.uisw'), title: document.title }));
  check('?ui=new chooses the new design, which stays in "המסלול" and leaves the address clean', s.ui === 'new' && s.path === '/maslul/' && s.title === 'קמפוס חלל', JSON.stringify(s));
  check('the switch between the designs is there for the person who chose it', s.sw);
  await v.ctx.close();
  const plain = await open('/maslul/');
  check('the switch is not shown to someone who never chose (and is not an admin)', !(await plain.page.locator('.uisw').count()));
  await plain.ctx.close();
}

/* ---------- 2. the campus home ---------- */
console.log('2. the campus home');
{
  const fresh = await open('/maslul/', { note: LEARNER });
  const p = fresh.page;
  const h = await text(p, '.hero');
  check('a new learner: "מתחילים כאן" at the first lesson of the course', /מתחילים כאן/.test(h) && h.includes(ch1.lessons[0].n), h.slice(0, 200));
  check('a new learner: the button opens that lesson in the lesson screen', await href(p, '.hero .btn') === lessonHash(ch1, ch1.lessons[0]), await href(p, '.hero .btn'));
  check('a new learner: "מתחילים" with the minutes of the lesson', new RegExp('מתחילים, ' + ch1.lessons[0].min + ' דקות').test(await text(p, '.hero .btn')), await text(p, '.hero .btn'));
  check('a new learner: no hook yet, the practice line says it starts after the first lesson', !(await p.locator('.hook').count()) && /מתחילה אחרי השיעור הראשון/.test(await text(p, '.tile.wide')), await text(p, '.tile.wide'));
  check('the greeting has the first name', /, דנה$/.test(norm(await text(p, '.hello h1'))), await text(p, '.hello h1'));
  check('no errors', fresh.errors.length === 0, fresh.errors.join(' | '));
  await fresh.ctx.close();

  const v = await open('/maslul/', { store: { 'etz7-state:solo': partway() } });
  const q = v.page;
  const L3 = ch2.lessons[2], left = Math.max(1, Math.round(L3.min * 0.6));
  const hero = await text(q, '.hero');
  check('partway: "ממשיכים מכאן" at the lesson the learner is in', /ממשיכים מכאן/.test(hero) && hero.includes(L3.n), hero.slice(0, 200));
  check('partway: the minutes left of that lesson', (await text(q, '.hero .btn')).includes('ממשיכים, ' + left + ' דקות'), await text(q, '.hero .btn'));
  check('partway: the button opens that lesson', await href(q, '.hero .btn') === lessonHash(ch2, L3));
  check('partway: the bar shows how far into the lesson', await q.evaluate(() => { const b = document.querySelector('.hero .pbar i'); return b ? Math.round(parseFloat(b.style.width)) : -1; }) === 40);
  const n = 12;                                                                 /* 12 questions wait (partway) */
  const hook = await text(q, '.hook');
  check('questions wait: the hook of the streak comes first, before "continue"', await q.evaluate(() => { const k = document.querySelector('.hook'), hh = document.querySelector('.hero'); return !!k && !!hh && !!(k.compareDocumentPosition(hh) & Node.DOCUMENT_POSITION_FOLLOWING); }), hook);
  check('the hook: 3 days in a row, ' + n + ' questions keep it, and its minutes', /3 ימים ברצף/.test(hook) && hook.includes(n + ' שאלות') && (await text(q, '.hook .btn')).includes(Math.max(1, Math.round(n * 0.5)) + ' דקות') && await href(q, '.hook .btn') === '#/practice', hook);
  check('the greeting of the morning with the name', norm(await text(q, '.hello h1')) === 'בוקר טוב, נועה', await text(q, '.hello h1'));
  check('the streak in the top bar: 3 days (today not counted yet)', /3/.test(await text(q, '.cbar .streak')), await text(q, '.cbar .streak'));
  const cards = await q.locator('.courses .cc:not(.ghost)').evaluateAll((a) => a.map((e) => ({ t: e.innerText, h: e.getAttribute('href') })));
  check('my courses: only the digital Apollo, with its progress', cards.length === 1 && cards[0].t.includes('התהליך המבצעי') && cards[0].h === '#/course/apollo' && /1 מתוך 13/.test(cards[0].t) && /קורס דיגיטלי/.test(cards[0].t), JSON.stringify(cards));
  check('more digital courses will show up next to it', /קורסים דיגיטליים נוספים/.test(await text(q, '.courses .cc.ghost')));
  const all = await q.locator('#app').innerText();
  check('the in-person course is not among the courses, not even as a link to its system', !(await q.locator('.courses [href*="apollo-system"]').count()) && !all.includes('הכשרת חלל'));
  check('no schedule and no attendance in the digital campus', !/לוח הזמנים של היום|נוכחות נרשמה|אני כאן/.test(all) && !v.asked.some((u) => /apollo-schedule/.test(u)), v.asked.filter((u) => /api/.test(u)).join(' '));
  check('the in-person courses are behind their own link', await href(q, '.side-link') === '#/in-person' && /קורסים פרונטליים/.test(await text(q, '.side-link')));
  check('the top bar: home, the course, the daily practice', JSON.stringify(await q.locator('.cbar .pill').evaluateAll((a) => a.map((e) => e.getAttribute('href')))) === JSON.stringify(['#/', '#/course/apollo', '#/practice']));
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await q.screenshot({ path: join(SHOTS, 'home-1440-dark.png'), fullPage: true });
  await q.click('.courses .cc[href="#/course/apollo"]');
  await q.waitForSelector('.wave', { timeout: 5000 }).catch(() => {});
  check('the course card opens the course home', new URL(q.url()).hash === '#/course/apollo' && await q.locator('.wave').count() === 1, q.url());
  await q.goBack(); await q.waitForSelector('.hero', { timeout: 5000 }).catch(() => {});
  check('back goes back to the campus home', new URL(q.url()).hash === '' && await q.locator('.courses').count() === 1, q.url());
  await v.ctx.close();

  const d = await open('/maslul/', { store: { 'etz7-state:solo': partway({ cards: 'later', today: true }) } });
  check('practice done for today: no hook, the practice line says so with the week', !(await d.page.locator('.hook').count()) && /הושלמה/.test(await text(d.page, '.tile.wide')) && await d.page.locator('.tile.wide .week i.d').count() >= 2, await text(d.page, '.tile.wide'));
  check('today counts: 4 days in a row', /4/.test(await text(d.page, '.cbar .streak')), await text(d.page, '.cbar .streak'));
  await d.ctx.close();
  const f = await open('/maslul/', { store: { 'etz7-state:solo': partway({ cards: 'later', last: 2 }) } });
  check('nothing waits and today is not counted yet: the hook offers five questions to keep the streak', /חמש שאלות/.test(await text(f.page, '.hook')) && /3 ימים ברצף/.test(await text(f.page, '.hook')), await text(f.page, '.hook'));
  await f.ctx.close();
}

/* ---------- 3. the in-person courses ---------- */
console.log('3. the in-person courses');
{
  const v = await open('/maslul/#/in-person');
  const p = v.page;
  check('a page of their own, with the way back to the campus', norm(await text(p, '.hello h1')) === 'קורסים פרונטליים' && await href(p, '.back') === '#/');
  check('it explains that each in-person course has its own system', /מערכת משלו/.test(await text(p, '.hello p')) && /נוכחות/.test(await text(p, '.hello p')));
  check('a trainee: the Apollo system, marked as their course', await href(p, '.row-cc') === '../apollo-system/index.html' && /הקורס שלך/.test(await text(p, '.row-cc')), await text(p, '.row-cc'));
  check('the request for a system of an in-person course is "בקרוב"', /בקרוב/.test(await text(p, '.soon-card')));
  const res = await p.evaluate(() => fetch('/apollo-system/index.html').then((r) => r.status));
  check('the system it opens exists', res === 200, String(res));
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();
  const o = await open('/maslul/#/in-person', { note: LEARNER });
  check('someone outside the course: the system is for its trainees and staff', /לחניכי הקורס ולסגל/.test(await text(o.page, '.row-cc')));
  await o.ctx.close();
  const h = await open('/maslul/');
  await h.page.click('.side-link');
  await h.page.waitForSelector('.row-cc', { timeout: 5000 }).catch(() => {});
  check('the link on the campus home opens it', new URL(h.page.url()).hash === '#/in-person' && await h.page.locator('.row-cc').count() === 1);
  await h.ctx.close();
}

/* ---------- 4. the course home ---------- */
console.log('4. the course home');
{
  const v = await open('/maslul/#/course/apollo', { store: { 'etz7-state:solo': partway() } });
  const p = v.page;
  check('four parts', await p.locator('.parts .part').count() === C.parts.length && C.parts.length === 4);
  check('the part of the current chapter is chosen', await p.locator('.parts .part.on').getAttribute('data-part') === '0');
  const st = await p.locator('.wave .st').evaluateAll((a) => a.map((e) => ({ id: e.getAttribute('data-ch'), c: e.className, t: e.innerText })));
  check('the path has a station for every chapter of the part', st.length === C.parts[0].ids.length && st.every((s, i) => s.id === C.parts[0].ids[i]), JSON.stringify(st.map((s) => s.id)));
  check('chapter 1 is done, chapter 2 is "המיקום שלך", the rest are ahead', /\bdone\b/.test(st[0].c) && /\bnow\b/.test(st[1].c) && st[1].t.includes('המיקום שלך') && st.slice(2).every((s) => !/\b(done|now)\b/.test(s.c)), JSON.stringify(st.map((s) => s.c)));
  const lessons = await p.locator('.topics .tp:not(.exam)').evaluateAll((a) => a.map((e) => ({ c: e.className, h: e.getAttribute('href'), t: e.innerText })));
  check('the lessons of the current chapter: two done, the third now, the rest ahead', lessons.length === ch2.lessons.length && /done/.test(lessons[0].c) && /done/.test(lessons[1].c) && /now/.test(lessons[2].c) && /נשארו/.test(lessons[2].t), JSON.stringify(lessons.map((l) => l.c)));
  check('every lesson opens in the lesson screen of the campus, not in another system', lessons.every((l, i) => l.h === lessonHash(ch2, ch2.lessons[i])), JSON.stringify(lessons.map((l) => l.h)));
  check('the practice exam waits for the lessons', await p.locator('.topics .tp.exam.lock').count() === 1 && /נפתח אחרי/.test(await text(p, '.topics .tp.exam')), await text(p, '.topics .tp.exam'));
  await p.click('.wave .st[data-ch="' + ch1.id + '"]');
  check('chapter 1: its exam passed, with the result', await p.locator('.topics .tp.exam.done').count() === 1 && /17 מתוך 20/.test(await text(p, '.topics .tp.exam')) && await href(p, '.topics .tp.exam') === '#/exam/' + ch1.id, await text(p, '.topics .tp.exam'));
  await p.click('.wave .st[data-ch="' + C.parts[0].ids[3] + '"]');
  const c4 = C.chapters.find((c) => c.id === C.parts[0].ids[3]);
  check('a station shows the lessons of its chapter', (await text(p, '.topics')).includes(c4.lessons[0].n) && (await p.locator('.wave .st.sel').getAttribute('data-ch')) === c4.id);
  await p.click('.parts .part[data-part="2"]');
  const st3 = await p.locator('.wave .st').evaluateAll((a) => a.map((e) => e.getAttribute('data-ch')));
  check('another part shows its own chapters', JSON.stringify(st3) === JSON.stringify(C.parts[2].ids), JSON.stringify(st3));
  const side = await text(p, '.side');
  check('the side bar: the path, the daily practice with what waits, back to the campus; no schedule, attendance', /המסלול/.test(side) && /חזרה יומית/.test(side) && /קמפוס חלל/.test(side) && !/לוח הזמנים|נוכחות/.test(side) && /\d/.test(await text(p, '.side .badge')), side);
  check('the rail: the hook of the daily practice and the streak', await p.locator('.col-side .hook').count() === 1 && /הרצף שלך/.test(await text(p, '.col-side')));
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'course-1440-dark.png'), fullPage: true });
  await v.ctx.close();
}

/* ---------- 5. a lesson ---------- */
console.log('5. a lesson');
{
  const pk = await pack(ch2.id);
  const pool = [...pk.sections.map((s) => s.check).filter(Boolean), ...pk.lessons.flatMap((l) => (l.test && l.test.forms || []).flat())];
  const L3 = ch2.lessons[2], P3 = pk.lessons.find((l) => l.id === L3.id);
  const v = await open('/maslul/' + lessonHash(ch2, L3), { store: { 'etz7-state:solo': partway() } });
  const p = v.page;
  await p.waitForSelector('.player .stage .idea', { timeout: 10000 }).catch(() => {});
  const nSecs = P3.sections.length;
  const kick = await text(p, '.kick');
  check('the lesson opens where the learner stopped: its second idea', kick.includes('צעד 2 מתוך'), kick);
  check('the top: close (progress kept), the steps, the minutes left', await href(p, '.ptop .iconbtn') === '#/course/apollo' && await p.locator('.steps i').count() >= nSecs + 3 && /נשארו/.test(await text(p, '.ptop .left')));
  check('in a lesson: no tab bar and no top bar of the campus', !(await p.locator('.tabbar').count()) && !(await p.locator('.cbar').count()));
  const hasAsk = await p.locator('aside.ask').count();
  check('an idea comes with its check, beside the reading', hasAsk === 1 && /בודקים שזה ישב/.test(await text(p, 'aside.ask')));
  check('"בדיקה" waits for an answer', await p.locator('#pfoot [data-act="check"][disabled]').count() === 1);
  const a = await answer(p, pool, 'wrong');
  check('the check of the idea is a question of the course', a.found, a.t);
  const fb = await text(p, '#pfoot .fb');
  check('a wrong answer: "לא בדיוק", the right answer and why', /לא בדיוק/.test(fb) && fb.includes(a.q.options[a.q.ok]) && await p.locator('.opt.right').count() === 1 && await p.locator('.opt.wrong').count() === 1, fb.slice(0, 160));
  check('after the check the answers are locked', await p.locator('.opt[disabled]').count() === a.q.options.length);
  const frames = await p.locator('.x-read .xsim iframe').count();
  if (frames) {
    await p.waitForSelector('.x-read .xsim.on', { timeout: 15000 }).catch(() => {});
    check('the simulation of the idea runs, and its frame takes its height', await p.locator('.x-read .xsim.on').count() >= 1 && await p.evaluate(() => { const f = document.querySelector('.xsim.on iframe'); return f && f.getBoundingClientRect().height > 200; }));
    check('the simulation comes from the campus content, not another system', (await p.locator('.x-read .xsim iframe').first().getAttribute('src')).startsWith('../hub/apollo-sims/'));
  }
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'lesson-1440-dark.png') });
  await next(p);
  let r = await record(p);
  check('a step on is kept: where the learner is, and how far never goes back', r.topics[ch2.id].lessons[L3.id].mstep === 3 && r.topics[ch2.id].lessons[L3.id].parts.pos.maslul >= 0.4, JSON.stringify(r.topics[ch2.id].lessons[L3.id]));
  for (let k = 2; k < nSecs; k++) {
    if (await p.locator('aside.ask').count()) {
      const b = await answer(p, pool, 'right');
      check('idea ' + (k + 1) + ': a right answer says "נכון"', b.found && /נכון/.test(await text(p, '#pfoot .fb')), b.t);
    }
    await next(p);
  }
  check('then: what to take from the lesson', /מה לקחת מהשיעור/.test(await text(p, '.stage h2')) && await p.locator('.must li').count() >= 1);
  await next(p);
  const form = P3.test.forms[0];
  check('the short check of the lesson: one question per screen', /בדיקה קצרה: שאלה 1 מתוך/.test(await text(p, '.kick')), await text(p, '.kick'));
  let found = 0;
  for (let k = 0; k < form.length; k++) {
    const b = await answer(p, form, 'right');
    if (b.found) found++;
    await next(p);
  }
  check('every question of the check is from the first form of the lesson', found === form.length, found + '/' + form.length);
  await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const done = await text(p, '.done-s');
  check('the end: "השיעור הושלם", the result, and the next lesson', /השיעור הושלם/.test(done) && done.includes(form.length + ' מתוך ' + form.length) && await href(p, '.done-a .btn.ok') === lessonHash(ch2, ch2.lessons[3]), done.slice(0, 200));
  check('no "ציון" anywhere', !/ציון/.test(done));
  r = await record(p);
  const rec = r.topics[ch2.id].lessons[L3.id];
  check('the record: done, the result of the check, the try', !!rec.done && rec.test.pass === true && rec.test.score === form.length && rec.test.of === form.length && rec.mtries === 1 && rec.parts.pos.maslul === 1, JSON.stringify(rec));
  const seeded = pk.cards.filter((c) => P3.sections.includes(c.sec)).map((c) => c.id);
  check('the questions of the lesson join the daily practice from tomorrow', seeded.length > 0 && seeded.every((id) => r.cards[id] && r.cards[id].due === NOW.getTime() + DAY && r.cards[id].topic === ch2.id), seeded.filter((id) => !r.cards[id]).join(','));
  check('the evidence of the lesson is kept, and today counts in the streak', r.evidence.some((e) => e.kind === 'lesson' && e.ok) && /4 ימים ברצף/.test(done), done);
  check('no errors in the whole lesson', v.errors.length === 0, v.errors.join(' | '));
  await p.click('.done-a .link');
  await p.waitForSelector('.wave', { timeout: 5000 }).catch(() => {});
  check('back on the path: the lesson is done, the next one is "now"', /done/.test(await p.locator('.topics .tp').nth(2).getAttribute('class')) && /now/.test(await p.locator('.topics .tp').nth(3).getAttribute('class')));
  await v.ctx.close();

  /* a lesson not passed, then tried again with the other form */
  const L4 = ch2.lessons[3], P4 = pk.lessons.find((l) => l.id === L4.id);
  const w = await open('/maslul/' + lessonHash(ch2, L4), { store: { 'etz7-state:solo': partway() } });
  const q = w.page;
  await q.waitForSelector('.player .stage .idea', { timeout: 10000 }).catch(() => {});
  check('a new lesson opens with a question to think about first', /קודם חושבים/.test(await text(q, '.predict')) && await q.locator('.plan li').count() === P4.sections.length + 1, await text(q, '.predict'));
  await q.fill('[data-guess]', 'ניחוש לבדיקה');
  await next(q);
  check('the guess comes back on the first idea', /ניחוש לבדיקה/.test(await text(q, '.mine')));
  await q.click('.ptop .iconbtn');
  await q.waitForSelector('.wave', { timeout: 5000 }).catch(() => {});
  await q.goto(BASE + '/maslul/' + lessonHash(ch2, L4)); await q.waitForSelector('.player .stage .idea', { timeout: 10000 }).catch(() => {});
  check('closed in the middle, it opens again at the same step', (await text(q, '.kick')).includes('צעד 1 מתוך'), await text(q, '.kick'));
  for (let k = 0; k < P4.sections.length; k++) {
    if (await q.locator('aside.ask').count()) await answer(q, pool, k ? 'right' : 'reveal');
    if (k === 0) check('"לא בטוח, להראות לי" shows the answer', /התשובה:/.test(await text(q, '#pfoot .fb')));
    await next(q);
  }
  await next(q);
  const fA = P4.test.forms[0];
  for (let k = 0; k < fA.length; k++) { await answer(q, fA, 'wrong'); await next(q); }
  await q.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  check('not passed: "עוד לא ישב", from ' + P4.test.pass + ', with "לנסות שוב"', /עוד לא ישב/.test(await text(q, '.done-s')) && new RegExp('עוברים מ-' + P4.test.pass).test(await text(q, '.done-s')) && await q.locator('[data-again]').count() === 1, await text(q, '.done-s'));
  let r4 = (await record(q)).topics[ch2.id].lessons[L4.id];
  check('the record: done, not passed', !!r4.done && r4.test.pass === false && r4.test.score === 0, JSON.stringify(r4));
  await q.click('[data-again]');
  await q.waitForSelector('.player .stage .idea', { timeout: 10000 }).catch(() => {});
  check('trying again starts from the opening', /קודם חושבים/.test(await text(q, '.predict')));
  await next(q);
  for (let k = 0; k < P4.sections.length; k++) { if (await q.locator('aside.ask').count()) await answer(q, pool, 'right'); await next(q); }
  await next(q);
  const fB = P4.test.forms[1];
  let inB = 0;
  for (let k = 0; k < fB.length; k++) { const b = await answer(q, fB, 'right'); if (b.found) inB++; await next(q); }
  check('the second try asks the other form of the check', inB === fB.length, inB + '/' + fB.length);
  r4 = (await record(q)).topics[ch2.id].lessons[L4.id];
  check('passed on the second try', r4.test.pass === true && r4.mtries === 2, JSON.stringify(r4.test));
  check('no errors', w.errors.length === 0, w.errors.join(' | '));
  await w.ctx.close();

  const k = await open('/maslul/' + lessonHash(ch2, ch2.lessons[2]), { store: { 'etz7-state:solo': partway() } });
  await k.page.waitForSelector('aside.ask', { timeout: 10000 }).catch(() => {});
  const t = norm(await text(k.page, '.q-t')), kq = pool.find((x) => norm(x.q) === t);
  if (kq && kq.type === 'mcq') {
    await k.page.focus('.opt[data-opt="' + kq.ok + '"]');
    await k.page.keyboard.press('Enter');
    check('Enter on an answer chooses it and checks it', /נכון/.test(await text(k.page, '#pfoot .fb')));
    await k.page.keyboard.press('Enter');
    check('and Enter goes on', (await text(k.page, '.kick')).includes('צעד 3 מתוך'), await text(k.page, '.kick'));
  }
  await k.ctx.close();
  const bad = await open('/maslul/#/lesson/ap02/L99');
  await bad.page.waitForTimeout(300);
  check('a lesson that does not exist goes to the course home', new URL(bad.page.url()).hash === '#/course/apollo');
  await bad.ctx.close();
}

/* ---------- 6. the practice exam ---------- */
console.log('6. the practice exam');
{
  const pk = await pack(ch1.id);
  const pool = pk.test.filter((x) => x.type === 'mcq' || x.type === 'num');
  const v = await open('/maslul/#/exam/' + ch1.id, { store: { 'etz7-state:solo': partway() } });
  const p = v.page;
  await p.waitForSelector('.stage .idea', { timeout: 10000 }).catch(() => {});
  const o = await text(p, '.stage');
  check('the opening: "מבחן התרגול", the questions, from 70', /מבחן התרגול של הפרק/.test(o) && o.includes(pool.length + ' שאלות') && /עוברים מ-70/.test(o), o.slice(0, 200));
  await next(p);
  const half = Math.ceil(pool.length * 0.5);
  for (let k = 0; k < pool.length; k++) { await answer(p, pool, k < half ? 'right' : 'wrong'); await next(p); }
  await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const d = await text(p, '.done-s');
  check('under 70: "עוד לא הפעם", the result and from 70, "לנסות שוב"', /עוד לא הפעם/.test(d) && d.includes(half + ' מתוך ' + pool.length) && /עוברים מ-70/.test(d) && await p.locator('[data-again]').count() === 1, d.slice(0, 200));
  let t = (await record(p)).topics[ch1.id].test;
  check('a pass before stays a pass; the last result is kept', t.pass === true && t.score === half && t.of === pool.length, JSON.stringify(t));
  await p.click('[data-again]');
  await p.waitForSelector('.stage .idea', { timeout: 10000 }).catch(() => {}); await next(p);
  for (let k = 0; k < pool.length; k++) { await answer(p, pool, 'right'); await next(p); }
  await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const d2 = await text(p, '.done-s');
  check('70 and up: "עברת את מבחן התרגול", the way to the next chapter', /עברת את מבחן התרגול/.test(d2) && /לפרק הבא/.test(d2), d2.slice(0, 200));
  check('the words of a practice exam: "מבחן תרגול", "תוצאה", never "ציון"', !/ציון/.test(d + d2 + o) && /תוצאה/.test(o));
  await p.click('[data-go-ch]');
  await p.waitForSelector('.wave', { timeout: 5000 }).catch(() => {});
  check('"לפרק הבא" opens the course home on the next chapter', await p.locator('.wave .st.sel').getAttribute('data-ch') === ch2.id);
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();
  const f = await open('/maslul/#/exam/' + ch2.id, { store: { 'etz7-state:solo': partway() } });
  await f.page.waitForSelector('.stage .idea', { timeout: 10000 }).catch(() => {});
  await next(f.page);
  const pool2 = (await pack(ch2.id)).test;
  for (let k = 0; k < pool2.length; k++) { await answer(f.page, pool2, 'right'); await next(f.page); }
  await f.page.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const r = await record(f.page);
  check('passing an exam closes the chapter: the campus continues in the next one', r.topics[ch2.id].test.pass === true);
  await f.page.goto(BASE + '/maslul/'); await f.page.waitForSelector('.hero', { timeout: 5000 }).catch(() => {});
  check('the campus home moves on to chapter 3', /פרק 3/.test(await text(f.page, '.hero small')), await text(f.page, '.hero small'));
  await f.ctx.close();
}

/* ---------- 7. the daily practice of the campus ---------- */
console.log('7. the daily practice');
{
  const z = await open('/maslul/#/practice', { note: LEARNER });
  check('before any lesson: what the practice is, and the way to the first lesson', /מתחילה אחרי השיעור הראשון/.test(await text(z.page, '.done-s')) && await href(z.page, '.done-a .btn') === lessonHash(ch1, ch1.lessons[0]), await text(z.page, '.done-s'));
  await z.ctx.close();

  const other = { 'se0-r-1': { due: NOW.getTime() - DAY, topic: 'se0', seeded: NOW.getTime() - 2 * DAY } };
  const v = await open('/maslul/#/practice', { store: { 'etz7-state:solo': partway({ extra: other }) } });
  const p = v.page;
  await p.waitForSelector('.q-t', { timeout: 10000 }).catch(() => {});
  const n = 12;
  check('questions wait: ' + n + ' of them, one per screen', await p.locator('.steps i').count() === n && /1 מתוך/.test(await text(p, '.ptop .left')), await text(p, '.ptop .left'));
  check('each question says where it is from', /אפולו, פרק 1/.test(await text(p, '.kick')), await text(p, '.kick'));
  const a1 = await answer(p, CARDS, 'right');
  check('the question is a review question of the course', a1.found);
  let r = await record(p);
  const c1 = r.cards[a1.q.id];
  check('a right answer: the next time in 2 days (the same schedule as the campus)', c1.reps === 1 && Math.abs(c1.S - 2.3065) < 1e-6 && c1.due === NOW.getTime() + 2 * DAY && c1.last === NOW.getTime() && c1.okDays === 1, JSON.stringify(c1));
  check('a right answer is evidence of the day', r.evidence.some((e) => e.kind === 'retrieval' && e.ok));
  await next(p);
  const a2 = await answer(p, CARDS, 'wrong');
  r = await record(p);
  const c2 = r.cards[a2.q.id];
  check('a wrong answer: back tomorrow', c2.lapses === 1 && c2.due === NOW.getTime() + DAY && c2.okDays === 0, JSON.stringify(c2));
  check('questions of a course not in this campus are not asked or counted', !r.cards['se0-r-1'].last);
  await next(p);
  for (let k = 2; k < n; k++) { await answer(p, CARDS, 'right'); await next(p); }
  await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const d = await text(p, '.done-s');
  check('the end: the streak kept, 4 days, the result and the week', /הרצף נשמר: 4 ימים/.test(d) && d.includes((n - 1) + ' מתוך ' + n) && await p.locator('.done-s .week i.d').count() >= 2, d.slice(0, 200));
  check('from the end: back to the lesson the learner is in', await href(p, '.done-a .btn.ok') === lessonHash(ch2, ch2.lessons[2]));
  await p.goto(BASE + '/maslul/'); await p.waitForSelector('.hero', { timeout: 5000 }).catch(() => {});
  check('back home: no hook, the practice of today is done', !(await p.locator('.hook').count()) && /הושלמה/.test(await text(p, '.tile.wide')), await text(p, '.tile.wide'));
  check('the streak in the top bar is 4', /4/.test(await text(p, '.cbar .streak')));
  await p.goto(BASE + '/maslul/#/practice'); await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  check('the practice again today: "הושלמה", with five more on request', /החזרה של היום הושלמה/.test(await text(p, '.done-s')) && await href(p, '[data-more]') === '#/practice/more', await text(p, '.done-s'));
  await p.click('[data-more]');
  await p.waitForSelector('.q-t', { timeout: 5000 }).catch(() => {});
  check('five more questions', await p.locator('.steps i').count() === 5);
  for (let k = 0; k < 5; k++) { await answer(p, CARDS, 'right'); await next(p); }
  await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  check('then "עוד חמש שאלות מאחורייך", and five more again on request', /עוד חמש שאלות מאחורייך/.test(await text(p, '.done-s')) && await p.locator('[data-more]').count() === 1);
  await p.click('[data-more]');
  await p.waitForSelector('.q-t', { timeout: 5000 }).catch(() => {});
  check('pressing it again starts another round', await p.locator('.steps i').count() === 5);
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();
}

/* ---------- 8. day / night ---------- */
console.log('8. day / night');
for (const scheme of ['light', 'dark']) {
  const v = await open('/maslul/', { scheme });
  const s = await v.page.evaluate(() => [document.documentElement.getAttribute('data-theme'), getComputedStyle(document.body).backgroundColor, getComputedStyle(document.body).fontFamily]);
  check(scheme + ': as the device says, on the colours of the new design', s[0] === scheme && s[1] === (scheme === 'light' ? 'rgb(243, 246, 253)' : 'rgb(10, 15, 38)'), s.join(' '));
  check(scheme + ': Rubik, from the site', /Rubik/.test(s[2]) && await v.page.evaluate(() => document.fonts.check('700 20px Rubik')), s[2]);
  await v.ctx.close();
}
{
  const v = await open('/maslul/#/course/apollo', { scheme: 'dark' });
  await v.page.click('.side [data-theme-set="light"]');
  const s = await v.page.evaluate(() => [document.documentElement.getAttribute('data-theme'), localStorage.getItem('campus:theme')]);
  check('the day / night choice turns the page to day and keeps it for the whole site', s[0] === 'light' && s[1] === 'light', s.join(' '));
  await v.page.goto(BASE + '/maslul/'); await v.page.waitForTimeout(200);
  check('the choice holds on the next page', await v.page.evaluate(() => document.documentElement.getAttribute('data-theme')) === 'light');
  await v.page.click('#themeBtn');
  check('the button of the top bar turns it back to night', await v.page.evaluate(() => document.documentElement.getAttribute('data-theme')) === 'dark');
  await v.ctx.close();
}

/* ---------- 9. on a phone ---------- */
console.log('9. on a phone');
for (const scheme of ['dark', 'light']) {
  const h = await open('/maslul/', { width: 390, scheme, store: { 'etz7-state:solo': partway() } });
  const hp = h.page;
  const bar = await hp.evaluate(() => { const t = document.querySelector('.tabbar'), r = t.getBoundingClientRect(); return { pos: getComputedStyle(t).position, bottom: Math.round(r.bottom), h: innerHeight, tabs: [...t.querySelectorAll('.tab')].map((x) => x.getAttribute('href')) }; });
  check(scheme + ': the tab bar at the bottom: home, the path, the practice, me', bar.pos === 'fixed' && bar.bottom === bar.h && JSON.stringify(bar.tabs) === JSON.stringify(['#/', '#/course/apollo', '#/practice', '../account/index.html']), JSON.stringify(bar));
  check(scheme + ': the practice tab shows what waits', /\d+/.test(await text(hp, '.tabbar .tab[href="#/practice"] .badge')));
  check(scheme + ': the hook is the first thing under the greeting', await hp.evaluate(() => { const k = document.querySelector('.hook'); return !!k && k.getBoundingClientRect().top < 260; }));
  const brand = await hp.evaluate(() => document.querySelector('.cbrand b').getBoundingClientRect().height < 34);
  check(scheme + ': the name of the campus stays on one line', brand);
  if (SHOTS) await hp.screenshot({ path: join(SHOTS, 'home-390-' + scheme + '.png'), fullPage: true });
  await h.ctx.close();
  const v = await open('/maslul/#/course/apollo', { width: 390, scheme, store: { 'etz7-state:solo': partway() } });
  const p = v.page;
  check(scheme + ': the path from top to bottom, a station for every chapter of the part', await p.locator('.vpath .vs').count() === C.parts[0].ids.length);
  check(scheme + ': "where you are" has its bubble with the way to continue', (await text(p, '.vpath .vs.now .bub')).includes('ממשיכים') && await href(p, '.vpath .vs.now .bub a') === lessonHash(ch2, ch2.lessons[2]), await text(p, '.vpath .vs.now .bub'));
  check(scheme + ': the side bar of the computer is hidden', !(await p.locator('.side').isVisible()));
  await p.click('.ptabs [data-part="1"]');
  check(scheme + ': the parts switch the path', await p.locator('.vpath .vs').count() === C.parts[1].ids.length);
  check(scheme + ': no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'course-390-' + scheme + '.png'), fullPage: true });
  await v.ctx.close();
  const l = await open('/maslul/' + lessonHash(ch2, ch2.lessons[2]), { width: 390, scheme, store: { 'etz7-state:solo': partway() } });
  await l.page.waitForSelector('aside.ask', { timeout: 10000 }).catch(() => {});
  const foot = await l.page.evaluate(() => { const f = document.querySelector('.pfoot'), b = f.querySelector('[data-act="check"]'), r = f.getBoundingClientRect(); return { bottom: Math.round(r.bottom), h: innerHeight, w: Math.round(b.getBoundingClientRect().width) }; });
  check(scheme + ': a lesson: the button stays at the bottom, the width of the screen', foot.bottom === foot.h && foot.w > 330, JSON.stringify(foot));
  check(scheme + ': a lesson: the check comes after the reading', await l.page.evaluate(() => document.querySelector('aside.ask').getBoundingClientRect().top > document.querySelector('.x-read').getBoundingClientRect().top));
  if (SHOTS) await l.page.screenshot({ path: join(SHOTS, 'lesson-390-' + scheme + '.png') });
  await l.ctx.close();
}

/* ---------- 10. widths ---------- */
console.log('10. widths');
const PAGES = ['/maslul/', '/maslul/#/course/apollo', '/maslul/#/in-person', '/maslul/#/practice', '/maslul/' + lessonHash(ch2, ch2.lessons[2]), '/maslul/#/exam/' + ch2.id];
for (const width of [320, 360, 375, 390, 414, 480, 600, 700, 760, 761, 820, 900, 1024, 1100, 1180, 1280, 1440, 1920]) {
  const some = [320, 390, 760, 761, 1024, 1440].includes(width) ? PAGES : PAGES.slice(0, 3);
  for (const path of some) {
    const v = await open(path, { width, store: { 'etz7-state:solo': partway() } });
    if (/lesson|exam|practice/.test(path)) await v.page.waitForSelector('.stage .q-t, .stage .idea', { timeout: 10000 }).catch(() => {});
    const w = await sideways(v.page);
    check(`${width} ${path}: nothing scrolls sideways`, w <= 0, w + 'px');
    const cut = await v.page.evaluate(() => [...document.querySelectorAll('.btn, .tile, .part, .tp, .tab, .opt, .hook')].filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 2).map((e) => e.className + ': ' + e.innerText.slice(0, 30)));
    check(`${width} ${path}: no button or card is cut`, cut.length === 0, cut.join(' | '));
    check(`${width} ${path}: no errors`, v.errors.length === 0, v.errors.join(' | '));
    check(`${width} ${path}: every file comes from the site itself`, v.outside.length === 0, v.outside.join(' '));
    await v.ctx.close();
  }
}

await browser.close();
server.close();
console.log((fail ? 'נכשל' : 'עבר') + ': "המסלול", הקמפוס החדש, ' + pass + ' בדיקות עברו' + (fail ? ', ' + fail + ' נכשלו' : ''));
process.exit(fail ? 1 : 0);
