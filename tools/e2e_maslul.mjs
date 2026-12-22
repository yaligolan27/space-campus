#!/usr/bin/env node
/* End-to-end check of "המסלול", the new campus (maslul/): the home of the DIGITAL courses, TEMPORARY behind the old / new
   switch until the whole site moves to it at once.

     node tools/e2e_maslul.mjs [--shots DIR]        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself and opens the real pages in a browser. Nobody signs in: the sign-in library is replaced by
   a small stand-in (the real one steps aside when window.CampusAuth is already there). No database is needed. The clock is
   fixed at Monday 14.12.2026, 10:20 in Israel. The answers come from the course content itself (the campus packs).
     1. the way in: the new design opens /maslul/, the current design is sent back to the campus, the switch is there
     2. the campus home ("הקורסים שלי"): digital courses only, "continue", the daily practice as the first thing when it
        waits (the hook of the streak), the systems of the in-person courses as an appendix, never a schedule or
        attendance; the side bar of the campus (my courses, the streak, the personal area, the user with the gear)
     3. the in-person courses: apart, each with its own system; what a member and someone outside see
     4. the course home: the map (parts, a wave of chapter stations), a station opens its chapter at once, no schedule or
        attendance
     5. a chapter, stage by stage: the axis (opening, a stage per topic, summary and exam), a topic read top to bottom (its
        video, the checks in the reading, the short quiz, Riki, back up to the video), what is kept (where the learner
        stopped, the result, the questions that join the daily practice), the opening, the summary, the glossary
     6. the practice exam of a chapter: from 70, the result kept, "מבחן תרגול" and "תוצאה", never "ציון"
     7. the daily practice of the campus: the streak screen (#/practice) before any lesson, with questions waiting and when
        done for today; the session (#/practice/go: the same spaced-repetition schedule as the campus), five more on
        request; questions of other courses are not counted. The screens of the campus in full: tools/e2e_campus.mjs
     8. day / night: the device's setting at first, the choice is kept for the whole site
     9. on a phone: the tab bar with the practice waiting, the path from top to bottom, the lesson with its button at the bottom
    9b. on an iPhone: the floating glass tab bar, its lens (press, drag, leave), and the ordinary bar on any other phone
    10. the in-person system (#/sys), "a campus of one course" in the same screens: the way in from /apollo-system/, what someone
        outside the course sees, what is on now (the course calendar), today's attendance, the course's own daily practice
        and its streak, the course and a lesson and an exam kept in the record its chapter pages keep (so its commanders see it)
   10b. its schedule and attendance screens
   10c. its daily practice: ideas open when a topic is passed, today's session (recall then choose, a number, an explanation
        in words, how sure, the missed ones again at the end), left in the middle and resumed (also on the old page), the
        streak, extra practice of one chapter that never moves the schedule, the old addresses
   10d. its personal area: the old address, the next step, the numbers, understanding lesson by lesson, the results, what to
        strengthen, memory, the week, achievements, my details, a copy of the record; nothing written but the practice's own
   10e. Riki: the old addresses, the next lesson to teach, personas, a talk with the service (answered by the test), the
        judge's report and the record, the quota, a self-check, an account to complete, a lesson opened at a step, a phone
    11. widths from a small phone to a wide screen, every screen: no errors, nothing scrolls sideways, every file from the site */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, readdir, stat, mkdir } from 'node:fs/promises';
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
/* the other courses of the campus that are open to every learner: none of them is named in this test */
const OTHERS = JSON.parse(await readFile(join(ROOT, 'maslul/data/catalog.json'), 'utf8')).courses.filter((e) => e.id !== 'apollo' && e.status === 'live');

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

/* the stand-in for assets/campus-auth.js: who is signed in (note = the account note), att: what my_attendance answers,
   more: what the attendance calls answer (check: the answer of check_in, after: my_attendance once marked, fail: a call that fails)
   and what the account answers (me: the details of the account; signOut leaves window.__out);
   every call is kept in window.__rpc */
function standIn([note, att, more]) {
  more = more || {};
  window.__rpc = [];
  var now = function () { return window.__att !== undefined ? window.__att : att; };
  window.CampusAuth = {
    wanted: function () { return !!note; },
    session: function () { return Promise.resolve(note ? { access_token: 'test' } : null); },
    hint: function () { return note; },
    me: function () { return Promise.resolve(more.me || null); },
    signOut: function () { window.__out = 1; },
    rpc: function (fn, args) {
      window.__rpc.push([fn, args || null]);
      if (more.fail === fn) { var x = new Error('network'); x.text = 'אין חיבור לשרת. כדאי לבדוק את הרשת ולנסות שוב.'; return Promise.reject(x); }
      if (fn === 'my_attendance') return Promise.resolve(now());
      if (fn === 'check_in') { var r = more.check || { result: 'marked', status: 'present' }; if (r.result === 'marked' && more.after) window.__att = more.after; return Promise.resolve(r); }
      if (fn === 'set_location_consent') { window.__att = Object.assign({}, now(), { consent: !!(args && args.p_on) }); return Promise.resolve(null); }
      return Promise.resolve(null);
    }
  };
}
const TRAINEE = { n: 'נועה', t: 1, r: 1 };              /* a trainee of the in-person course */
const LEARNER = { n: 'דנה', r: 1 };                      /* signed in, not in an in-person course */
const SELF = { n: 'נועה', r: 1 };                        /* who learns alone in the campus: the account of its screens here */
/* A trainee learns Apollo in the course system only (the user, 2026-12-20), so the screens of the campus are opened here
   as somebody who learns alone, and the screens of the system as a trainee, unless a check names its account. */

const browser = await chromium.launch();
async function open(path, { width = 1440, scheme = 'dark', note = /#\/sys(\/|$)/.test(path) ? TRAINEE : SELF, store = {}, ui = null, session = {}, att = null, cal = null, more = null, geo = null, riki = null, ua = null, motion = 'reduce' } = {}) {
  const phone = width <= 760;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, colorScheme: scheme,
    reducedMotion: motion, locale: 'he-IL', timezoneId: 'Asia/Jerusalem', ...(ua ? { userAgent: ua } : {}), ...(geo ? { geolocation: geo, permissions: ['geolocation'] } : {}) });
  await ctx.addInitScript(([u, st, ss]) => {
    if (sessionStorage.getItem('e2e-seeded')) return;
    sessionStorage.setItem('e2e-seeded', '1');
    if (u) localStorage.setItem('campus-ui', u);
    for (const k of Object.keys(st)) localStorage.setItem(k, st[k]);
    for (const k of Object.keys(ss)) sessionStorage.setItem(k, ss[k]);
  }, [ui, store, session]);
  await ctx.addInitScript(standIn, [note, att, more]);
  const page = await ctx.newPage();
  await page.clock.setFixedTime(NOW);
  const errors = [], outside = [], asked = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== BASE) outside.push(u.origin); else asked.push(u.pathname); });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  if (riki) await page.route(/\/functions\/v1\/riki$/, riki);                  /* the service of Riki, answered by the test (10e) */
  /* the course calendar: an answer, a function of the address (it may carry ?sample=1), or 'abort' for no connection */
  if (cal) await page.route(/\/api\/apollo-schedule(\?|$)/, (r) => { const b = typeof cal === 'function' ? cal(r.request().url()) : cal;
    return b === 'abort' ? r.abort() : r.fulfill({ status: b._status || 200, contentType: 'application/json', body: JSON.stringify(b) }); });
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
/* the rule of the practice exams: never "ציון", except in the one sentence that says the result is not one */
const NOTE = 'לתרגול בלבד. התוצאה אינה ציון רשמי בקורס.';
const SYS_NOTE = 'התוצאה אינה ציון רשמי בקורס. הסגל רואה אותה ונעזר בה בהערכה.';   // in the in-person system the staff see every result (user, 20.12)
const SEEN = 'הסגל רואה את כל התוצאות, גם של התרגול היומי, ונעזר בהן בהערכה.';
const noGrade = (t) => !/ציון/.test(norm(t).split(NOTE).join('').split(SYS_NOTE).join('').split('אף אחת מהן אינה ציון רשמי בקורס').join(''));

/* the question on the screen, found in the course content; answers it right or wrong (or presses "לא בטוח") */
async function answer(page, pool, how) {
  await page.waitForSelector('.q-t', { timeout: 8000 });
  const t = norm(await text(page, '.q-t'));
  const q = pool.find((x) => norm(x.q) === t);
  if (!q) return { found: false, t };
  if (how === 'reveal') { await page.click('#pfoot [data-act="reveal"]'); return { found: true, q }; }
  if (q.type === 'num') { await page.fill('.numin input', how === 'right' ? String(q.answer) : '987654'); await page.click('#pfoot [data-act="check"]'); return { found: true, q }; }
  const want = how === 'right' ? q.ok : (q.ok + 1) % q.options.length;
  const tap = !(await page.locator('#pfoot [data-act="check"]').count());     // a lesson and the daily practice: one tap checks
  await page.click('.opt[data-opt="' + want + '"]');
  if (!tap) await page.click('#pfoot [data-act="check"]');
  else await page.evaluate(() => document.dispatchEvent(new Event('pointerdown')));   // the test goes on by itself, not by the timer
  return { found: true, q, tap };
}
const next = (page) => page.click('#pfoot [data-act="next"]');

/* ---------- 1. the way in ---------- */
console.log('1. the way in');
{
  /* one site, one design (the user, 12-14 21:45 IL): the address of the site is "המסלול"; the previous version has its own
     entrance (/old/); no switch, and neither version sends into the other */
  const o = await open('/');
  await o.page.waitForURL((u) => u.pathname === '/maslul/', { timeout: 15000 }).catch(() => {});
  await o.page.waitForSelector('#sideNav', { timeout: 15000 }).catch(() => {});
  check('the address of the site opens the campus in its one design', new URL(o.page.url()).pathname === '/maslul/' && await o.page.locator('.courses').count() === 1, o.page.url());
  await o.ctx.close();
  const y = await open('/?to=sys', { note: TRAINEE });
  await y.page.waitForURL((u) => u.hash === '#/sys', { timeout: 15000 }).catch(() => {});
  await y.page.waitForSelector('#sideNav', { timeout: 15000 }).catch(() => {});
  check('?to=sys (the address of the course system) opens the in-person system', new URL(y.page.url()).pathname === '/maslul/' && new URL(y.page.url()).hash === '#/sys' && /אפולו/.test(await text(y.page, '#sideNav .brand')), y.page.url());
  await y.ctx.close();
  const v = await open('/maslul/?ui=old', { ui: 'old', store: { 'campus-ui-switch': '1' } });
  const s = await v.page.evaluate(() => ({ ui: localStorage.getItem('campus-ui'), shown: localStorage.getItem('campus-ui-switch'), path: location.pathname + location.search, sw: !!document.querySelector('.uisw'), app: !!document.querySelector('#sideNav') }));
  check('no choice between designs: a choice left from the switch is forgotten, the address cleaned, and the page stays', s.ui === null && s.shown === null && s.path === '/maslul/' && !s.sw && s.app, JSON.stringify(s));
  await v.ctx.close();
  const old = await open('/old/', { ui: 'new' });
  await old.page.waitForTimeout(1500);
  const os = await old.page.evaluate(() => ({ path: location.pathname, base: (document.querySelector('base') || {}).href || '', drawn: (document.getElementById('app') || {}).childElementCount || 0, sw: !!document.querySelector('.uisw') }));
  check('the previous version of the campus opens at its own address and stays there', os.path === '/old/' && /\/hub\/$/.test(os.base) && os.drawn > 0 && !os.sw && old.asked.includes('/hub/courses.json'), JSON.stringify(os));
  await old.ctx.close();
  for (const [path, sel] of [['/apollo-system/', '#gate'], ['/apollo-system/schedule/', 'main'], ['/apollo-system/checkin/', 'main'], ['/apollo/me/', '#me'], ['/apollo/practice/', 'main'], ['/apollo/riki/', 'main']]) {
    const w = await open(path, { ui: 'new' });
    await w.page.waitForTimeout(600);
    check('a page of the previous version (' + path + ') stays itself, also with a choice left from the switch', new URL(w.page.url()).pathname === path && await w.page.locator(sel).count() >= 1 && await w.page.evaluate(() => !document.documentElement.getAttribute('data-ui')), w.page.url());
    await w.ctx.close();
  }
}

/* ---------- 2. the campus home ---------- */
console.log('2. the campus home');
{
  const fresh = await open('/maslul/', { note: LEARNER });
  const p = fresh.page;
  const h = await text(p, '.hero');
  check('a new learner: "מתחילים כאן" at the first lesson of the course', /מתחילים כאן/.test(h) && h.includes(ch1.lessons[0].n), h.slice(0, 200));
  check('a new learner: the button opens the chapter at its opening', await href(p, '.hero .btn') === '#/lesson/' + ch1.id + '/open', await href(p, '.hero .btn'));
  check('a new learner: "מתחילים בפתיחת הפרק"', /מתחילים בפתיחת הפרק/.test(await text(p, '.hero .btn')), await text(p, '.hero .btn'));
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
  check('the hook: 3 days in a row, ' + n + ' questions keep it, and its minutes', /3 ימים ברצף/.test(hook) && hook.includes(n + ' שאלות') && (await text(q, '.hook .btn')).includes(Math.max(1, Math.round(n * 0.5)) + ' דקות') && await href(q, '.hook .btn') === '#/practice/go', hook);
  check('the greeting of the morning with the name', norm(await text(q, '.hello h1')) === 'בוקר טוב, נועה', await text(q, '.hello h1'));
  check('the streak in the top bar: 3 days (today not counted yet)', /3/.test(await text(q, '.cbar .streak')), await text(q, '.cbar .streak'));
  const cards = await q.locator('#myCourses .cc:not(.ghost)').evaluateAll((a) => a.map((e) => ({ t: e.innerText, h: e.getAttribute('href') })));
  check('my courses: only the digital Apollo, with its progress', cards.length === 1 && cards[0].t.includes('התהליך המבצעי') && cards[0].h === '#/course/apollo' && /1 מתוך 13/.test(cards[0].t) && /קורס דיגיטלי/.test(cards[0].t), JSON.stringify(cards));
  const more = await q.locator('#moreCourses .cc:not(.ghost)').evaluateAll((a) => a.map((e) => ({ t: e.innerText, h: e.getAttribute('href'), id: e.getAttribute('data-course') })));
  check('the other open courses of the campus wait below, each with the way into it; one that is still being built says so',
    JSON.stringify(more.map((c) => c.h)) === JSON.stringify(OTHERS.map((e) => '#/course/' + e.id)) && OTHERS.every((e, i) => /בבנייה, פרקים נוספים בדרך/.test(more[i].t) === !!e.building), JSON.stringify(more));
  check('a course that is missing is one press away: the request for a new course', /חסר כאן קורס/.test(await text(q, '.courses .cc.ghost')) && await href(q, '.courses .cc.ghost') === '#/request-course', await text(q, '.courses .cc.ghost'));
  const all = await q.locator('#app').innerText();
  check('the in-person course is not among the courses, not even as a link to its system', !(await q.locator('.courses [href*="apollo-system"]').count()) && !all.includes('הכשרת חלל'));
  check('no schedule and no attendance in the digital campus', !/לוח הזמנים של היום|נוכחות נרשמה|אני כאן/.test(all) && !v.asked.some((u) => /apollo-schedule/.test(u)), v.asked.filter((u) => /api/.test(u)).join(' '));
  check('the systems of the in-person courses are an appendix of "my courses"', await href(q, '.side-link') === '#/in-person' && /קורסים פרונטליים/.test(await text(q, '.side-link')), await text(q, '.side-link'));
  check('the side bar: my courses, the streak, the personal area, and the two ways to write to the team; the user with the gear at its foot',
    JSON.stringify(await q.locator('#sideNav .nav-g .nav-i').evaluateAll((a) => a.map((e) => e.getAttribute('href')))) === JSON.stringify(['#/', '#/practice', '#/me', '#/contact', '#/request-course']) &&
    await href(q, '#sideNav .uchip-me') === '#/me' && await href(q, '#sideNav a.uset') === '#/settings' && !(await q.locator('#sideNav a[href*="account/"]').count()),
    JSON.stringify(await q.locator('#sideNav a').evaluateAll((a) => a.map((e) => e.getAttribute('href')))));
  check('the side bar marks the screen that is open; there is no row of links on top', await href(q, '#sideNav .nav-i.on[aria-current="page"]') === '#/' && !(await q.locator('.cbar a:not(.cbrand):not(.av):not(.uset), .pills').count()));
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await q.screenshot({ path: join(SHOTS, 'home-1440-dark.png'), fullPage: true });
  await q.click('.courses .cc[href="#/course/apollo"]');
  await q.waitForSelector('.wheel', { timeout: 5000 }).catch(() => {});
  check('the course card opens the course home', new URL(q.url()).hash === '#/course/apollo' && await q.locator('.wheel').count() === 1, q.url());
  await q.goBack(); await q.waitForSelector('.hero', { timeout: 5000 }).catch(() => {});
  check('back goes back to the campus home', new URL(q.url()).hash === '' && await q.locator('#myCourses').count() === 1, q.url());
  check('a course that is complete has no "being built" line above its map', !(await q.evaluate(async () => { location.hash = '#/course/apollo'; await new Promise((r) => setTimeout(r, 300)); return document.querySelectorAll('[data-building]').length; })));
  for (const e of OTHERS.filter((x) => x.building)) {                           /* open while more chapters are on the way: the map says so */
    await q.evaluate((id) => { location.hash = '#/course/' + id; }, e.id);
    await q.waitForSelector('[data-building]', { timeout: 5000 }).catch(() => {});
    check('a course that is still being built says so above its map: more chapters are on the way', new URL(q.url()).hash === '#/course/' + e.id && (e.soon ? /בבנייה[\s\S]*באפור עוד בהכנה/ : /בבנייה[\s\S]*פרקים נוספים בדרך/).test(await text(q, '[data-building]')) && await q.locator('.wheel').count() === 1 && v.errors.length === 0, e.id + ' ' + v.errors.join(' | '));
    if (!e.soon) continue;
    const soon = await q.evaluate(() => [...document.querySelectorAll('.wh-list .wh-i.soon')].map((x) => ({ part: x.getAttribute('data-pi'), tag: x.tagName, href: x.getAttribute('href'), t: x.textContent.trim() })));
    check('the chapters still in preparation are grey stations on the wheel, each saying so, and none is a link', soon.length === e.soon && soon.every((x) => x.tag === 'SPAN' && !x.href && /בהכנה$/.test(x.t)), JSON.stringify(soon));
    const O = JSON.parse(await readFile(join(ROOT, 'maslul/data/' + e.id + '.json'), 'utf8'));
    await q.evaluate((id) => { location.hash = '#/lesson/' + id + '/L1'; }, O.chapters[0].id);
    await q.waitForSelector('#toc details.toc-all', { timeout: 8000 }).catch(() => {});
    const rows = await q.evaluate(() => { const d = document.querySelector('#toc details.toc-all'); if (d) d.open = true;
      return [...document.querySelectorAll('#toc .toc-c')].map((x) => ({ tag: x.tagName, href: x.getAttribute('href'), soon: x.classList.contains('soon'), t: x.textContent.trim() })); });
    check('the contents of a lesson list the whole course: the chapters still in preparation are grey rows saying so, not links', rows.length === O.chapters.length + e.soon && rows.filter((x) => x.soon).length === e.soon && rows.filter((x) => x.soon).every((x) => x.tag === 'SPAN' && !x.href && /בהכנה$/.test(x.t)) && rows.filter((x) => !x.soon).every((x) => x.tag === 'A' && x.href.indexOf('#/lesson/') === 0) && v.errors.length === 0, JSON.stringify(rows) + ' ' + v.errors.join(' | '));
  }
  await v.ctx.close();

  const d = await open('/maslul/', { store: { 'etz7-state:solo': partway({ cards: 'later', today: true }) } });
  check('practice done for today: no hook, the practice line says so with the week', !(await d.page.locator('.hook').count()) && /הושלמה/.test(await text(d.page, '.tile.wide')) && await d.page.locator('.tile.wide .week i.d').count() >= 2, await text(d.page, '.tile.wide'));
  check('today counts: 4 days in a row', /4/.test(await text(d.page, '.cbar .streak')), await text(d.page, '.cbar .streak'));
  await d.ctx.close();
  const f = await open('/maslul/', { store: { 'etz7-state:solo': partway({ cards: 'later', last: 2 }) } });
  check('nothing waits and today is not counted yet: the hook offers five questions to keep the streak', /חמש שאלות/.test(await text(f.page, '.hook')) && /3 ימים ברצף/.test(await text(f.page, '.hook')), await text(f.page, '.hook'));
  await f.ctx.close();
}

/* A trainee of the in-person course learns Apollo in the course system only (the user, 2026-12-20): the campus's copy of
   the course leads to the system from the home screen and from every address; the staff keep both. tools/e2e_campus.mjs
   checks the streak screen, the personal area and the record. */
{
  const t = await open('/maslul/', { note: TRAINEE, store: { 'etz7-state:solo': partway() } }), tp = t.page;
  check('a trainee: the card of Apollo and "continue" lead to the course system', await href(tp, '.courses .cc[data-course="apollo"]') === '#/sys' && await href(tp, '.hero .btn') === '#/sys' && /נלמד במערכת הקורס/.test(await text(tp, '.hero')), await text(tp, '.hero'));
  check('a trainee: no link of the home opens the digital copy, and the appendix does not repeat the card', !(await tp.locator('#main a[href="#/course/apollo"], #main a[href^="#/lesson/"], #main .side-link:not(.only-m)').count()));
  check('a trainee: the other open courses of the campus are cards below, and none of them takes the place of "continue"',
    JSON.stringify(await tp.locator('#moreCourses .cc:not(.ghost)').evaluateAll((a) => a.map((e) => e.getAttribute('href')))) === JSON.stringify(OTHERS.map((e) => '#/course/' + e.id)) && await tp.locator('#myCourses .cc:not(.ghost)').count() === 1);
  await tp.click('.courses .cc[data-course="apollo"]');
  await tp.waitForFunction(() => location.hash === '#/sys' && !!document.querySelector('#sideNav a.nav-i[href="#/sys/course"]'), null, { timeout: 5000 }).catch(() => {});
  check('a trainee: the card opens the home of the course system', new URL(tp.url()).hash === '#/sys' && await href(tp, '#sideNav .nav-i.on[aria-current="page"]') === '#/sys', tp.url());
  await tp.goBack(); await tp.waitForSelector('.courses', { timeout: 5000 }).catch(() => {});
  await tp.evaluate(() => { location.hash = '#/course/apollo'; });
  await tp.waitForFunction(() => location.hash === '#/sys/course', null, { timeout: 5000 }).catch(() => {});
  await tp.waitForSelector('.wheel', { timeout: 5000 }).catch(() => {});
  check('a trainee: the address of the digital course opens the map of the course in its system', new URL(tp.url()).hash === '#/sys/course' && await tp.locator('.wheel').count() === 1, tp.url());
  await tp.goBack(); await tp.waitForSelector('.courses', { timeout: 5000 }).catch(() => {});
  check('a trainee: back returns to the campus home, with no bounce', new URL(tp.url()).hash === '' && await tp.locator('#myCourses').count() === 1, tp.url());
  await tp.evaluate((x) => { location.hash = x; }, lessonHash(ch2, ch2.lessons[2]));
  await tp.waitForFunction((x) => location.hash === x, '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[2].id, { timeout: 5000 }).catch(() => {});
  check('a trainee: the address of a lesson of the digital copy opens the same lesson in the system', new URL(tp.url()).hash === '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[2].id, tp.url());
  check('a trainee: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.ctx.close();
  const st = await open('/maslul/', { note: { n: 'אבי', r: 1, s: true, c: true }, store: { 'etz7-state:solo': partway() } });
  check('the staff of the course keep the digital course in the campus, and its system is the appendix', await href(st.page, '.courses .cc[data-course="apollo"]') === '#/course/apollo' && await href(st.page, '.hero .btn') === lessonHash(ch2, ch2.lessons[2]) && await href(st.page, '.side-link') === '#/sys');
  await st.ctx.close();
}

/* ---------- 3. the in-person courses ---------- */
console.log('3. the in-person courses');
{
  const v = await open('/maslul/#/in-person', { note: TRAINEE });
  const p = v.page;
  check('a page of their own, with the way back to the campus', norm(await text(p, '.hello h1')) === 'קורסים פרונטליים' && await href(p, '.back') === '#/');
  check('it explains that each in-person course has its own system', /מערכת משלו/.test(await text(p, '.hello p')) && /נוכחות/.test(await text(p, '.hello p')));
  check('a trainee: the Apollo system, marked as their course, opens in these screens', await href(p, '.row-cc') === '#/sys' && /הקורס שלך/.test(await text(p, '.row-cc')), await text(p, '.row-cc'));
  check('a system for another in-person course is asked for in the request for a new course', await href(p, '.soon-card') === '#/request-course' && /לבקשה/.test(await text(p, '.soon-card')), await text(p, '.soon-card'));
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();
  const o = await open('/maslul/#/in-person', { note: LEARNER });
  check('someone outside the course: the system is for its trainees and staff', /לחניכי הקורס ולסגל/.test(await text(o.page, '.row-cc')));
  await o.ctx.close();
  const h = await open('/maslul/', { note: LEARNER });
  check('who is not in an in-person course: the appendix of "my courses" explains what such a system is', await href(h.page, '.side-link') === '#/in-person' && /קורסים פרונטליים/.test(await text(h.page, '.side-link')), await text(h.page, '.side-link'));
  await h.page.click('.side-link');
  await h.page.waitForSelector('.row-cc', { timeout: 5000 }).catch(() => {});
  check('the link on the campus home opens it', new URL(h.page.url()).hash === '#/in-person' && await h.page.locator('.row-cc').count() === 1);
  await h.ctx.close();
}

/* ---------- 4. the course home: the map ---------- */
console.log('4. the course home');
{
  const J = JSON.stringify;
  const v = await open('/maslul/#/course/apollo', { store: { 'etz7-state:solo': partway() } });
  const p = v.page;
  const st = await p.locator('.wh-list a.wh-i').evaluateAll((a) => a.map((e) => ({ id: e.getAttribute('data-ch'), c: e.className, h: e.getAttribute('href'), t: e.innerText, pi: e.getAttribute('data-pi') })));
  const allIds = C.parts.flatMap((P) => P.ids);
  check('the wheel: every chapter of the course, part after part, in order', J(st.map((s) => s.id)) === J(allIds) && J(st.map((s) => +s.pi)) === J(C.parts.flatMap((P, i) => P.ids.map(() => i))), J(st.map((s) => s.id)));
  check('the parts are signs on the wheel', await p.locator('.wh-list .wh-p').count() === C.parts.length);
  check('chapter 1 done, chapter 2 "המיקום שלך", the rest ahead', /\bdone\b/.test(st[0].c) && /\bnow\b/.test(st[1].c) && st[1].t.includes('המיקום שלך') && st.slice(2).every((s) => /\btodo\b/.test(s.c)), J(st.map((s) => s.c)));
  check('a chapter is a link straight into it: where it goes on, no second button', st[1].h === lessonHash(ch2, ch2.lessons[2]) && st[0].h === '#/lesson/' + ch1.id + '/open' && st[2].h === '#/lesson/' + allIds[2] + '/open', J(st.map((s) => s.h)));
  check('the wheel opens on "המיקום שלך": in the window, its part over the wheel, its card beside it', /\bnow\b/.test(await p.getAttribute('.wh-i.on', 'class')) && await text(p, '[data-wh-part]') === C.parts[0].n.replace(' · ', ': ') && await p.locator('.wh-d:not([hidden])').count() === 1 && await p.getAttribute('.wh-d:not([hidden]) .btn.pri', 'href') === lessonHash(ch2, ch2.lessons[2]));
  check('the card of the chapter: its topics, each a link to its topic, the ones done marked', await p.locator('.wh-d:not([hidden]) .wh-ls li').count() === ch2.lessons.length && await p.locator('.wh-d:not([hidden]) .wh-ls li.done').count() === 2 && await p.getAttribute('.wh-d:not([hidden]) .wh-ls li:nth-child(4) a', 'href') === lessonHash(ch2, ch2.lessons[3]));
  const turned = await p.evaluate(async (id) => {                      /* the wheel turns inside its box: the page stays, the part over it changes */
    const b = document.querySelector('.wh-list'), el = document.querySelector('.wh-i[data-ch="' + id + '"]'), y = scrollY;
    b.dispatchEvent(new WheelEvent('wheel', { bubbles: true })); b.scrollTop = el.parentNode.offsetTop + el.parentNode.offsetHeight / 2 - b.clientHeight / 2;
    await new Promise((r) => setTimeout(r, 300));
    return { on: document.querySelector('.wh-i.on').getAttribute('data-ch'), part: document.querySelector('[data-wh-part]').textContent, card: document.querySelector('.wh-d:not([hidden]) h3').textContent, page: scrollY === y, tick: (window.CampusFx.log || []).includes('tick') };
  }, C.parts[2].ids[1]);
  check('the wheel turned to a chapter of part 3: it is in the window, the part over the wheel and the card follow, the page stays, it ticks', turned.on === C.parts[2].ids[1] && turned.part === C.parts[2].n.replace(' · ', ': ') && turned.card === C.chapters.find((c) => c.id === C.parts[2].ids[1]).n && turned.page && turned.tick, J(turned));
  const side = await text(p, '#sideNav');
  check('the side bar: my courses (a course is a part of it), the streak with what waits, the personal area; no schedule, attendance', /הקורסים שלי/.test(side) && /סטריק/.test(side) && /האזור האישי/.test(side) && !/לוח הזמנים|נוכחות/.test(side) && /\d/.test(await text(p, '#sideNav .badge')) && await href(p, '#sideNav .nav-i.on') === '#/', side);
  check('the rail: the hook of the daily practice and the streak', await p.locator('.col-side .hook').count() === 1 && /הרצף שלך/.test(await text(p, '.col-side')));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'course-1440-dark.png'), fullPage: true });
  await p.click('.wh-list a.wh-i[data-ch="' + C.parts[2].ids[1] + '"]');
  await p.waitForSelector('.chap .stg', { timeout: 10000 }).catch(() => {});
  check('a press on a chapter opens it at once, at its opening', new URL(p.url()).hash === '#/lesson/' + C.parts[2].ids[1] + '/open' && await p.locator('.stg-i.on').count() === 1);
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();
}

/* ---------- 5. a chapter, stage by stage ---------- */
console.log('5. a chapter, stage by stage');
/* a question inside the reading or the quiz (a .ck box): found in the course content, answered right or wrong (or "לא בטוח") */
async function answerIn(box, pool, how) {
  const t = norm(await box.locator('.q-t').innerText());
  const q = pool.find((x) => norm(x.q) === t);
  if (!q) return { found: false, t };
  if (how === 'reveal') { await box.locator('[data-cka="reveal"]').click(); return { found: true, q }; }
  if (q.type === 'num') { await box.locator('.numin input').fill(how === 'right' ? String(q.answer) : '987654'); await box.locator('[data-cka="check"]').click(); return { found: true, q }; }
  await box.locator('.opt[data-opt="' + (how === 'right' ? q.ok : (q.ok + 1) % q.options.length) + '"]').click();
  return { found: true, q };
}
/* the short quiz of a topic: one question on the screen at a time, "לשאלה הבאה", and the last one ends it */
async function quizOne(page, form, how) {
  const box = page.locator('#bqQ'), t = norm(await box.locator('.q-t').innerText()), q = form.find((x) => norm(x.q) === t);
  if (!q) return false;
  if (q.type === 'num') await box.locator('.numin input').fill(how === 'right' ? String(q.answer) : '987654');
  else await box.locator('.opt[data-opt="' + (how === 'right' ? q.ok : (q.ok + 1) % q.options.length) + '"]').click();
  return true;
}
async function quizAll(page, form, how) {
  let found = 0;
  for (let k = 0; k < form.length && await page.locator('#bqQ').count(); k++) {
    if (await quizOne(page, form, typeof how === 'function' ? how(k) : how)) found++;
    await page.click('#bqQ [data-bqa="next"]');
  }
  return found;
}
{
  const J = JSON.stringify;
  const pk = await pack(ch2.id);
  const pool = pk.sections.map((s) => s.check).filter(Boolean);
  const L3 = ch2.lessons[2], P3 = pk.lessons.find((l) => l.id === L3.id);
  const v = await open('/maslul/' + lessonHash(ch2, L3), { store: { 'etz7-state:solo': partway() } });
  const p = v.page;
  await p.waitForSelector('.chap .blog', { timeout: 10000 }).catch(() => {});
  const ax = await p.locator('.stg-i').evaluateAll((a) => a.map((e) => ({ c: e.className, h: e.querySelector('a').getAttribute('href'), t: e.innerText })));
  check('the axis of the chapter: opening, a stage per topic, summary and exam', ax.length === ch2.lessons.length + 2 && ax[0].h === '#/lesson/' + ch2.id + '/open' && ax[ax.length - 1].h === '#/lesson/' + ch2.id + '/sum' && ax.slice(1, -1).every((x, i) => x.h === lessonHash(ch2, ch2.lessons[i])), J(ax.map((x) => x.h)));
  check('the axis: the opening and topics 1-2 done, topic 3 here, the rest ahead', /done/.test(ax[0].c) && /done/.test(ax[1].c) && /done/.test(ax[2].c) && /\bon\b/.test(ax[3].c) && !/done|on/.test(ax[4].c) && await p.getAttribute('.stg-i.on a', 'aria-current') === 'step', J(ax.map((x) => x.c)));
  check('the top: close (progress kept) back to the map; no tab bar, side bar or top bar of the campus', await href(p, '.ptop .iconbtn') === '#/course/apollo' && !(await p.locator('.tabbar, .cbar, #sideNav').count()));
  check('one topic on the screen, its title and where it is in the chapter', norm(await text(p, '.blog h1')) === L3.n && (await text(p, '.blog .kick')).includes('נושא 3 מתוך ' + ch2.lessons.length));
  const secs = await p.locator('.x-read h2.x-sec').count();
  check('the reading of the topic: all its sub-topics, one after another', secs === P3.sections.length, secs + ' / ' + P3.sections.length);
  check('it opens where the learner stopped: the second sub-topic at the top', await p.evaluate(() => { const r = document.getElementById('sec-2').getBoundingClientRect(); return scrollY > 100 && r.top < 260 && r.top > -40; }));
  const vsrc = await p.locator('#tvid video source').getAttribute('src').catch(() => null);
  check('the video that sums up the topic stands at its top', !!vsrc && vsrc.startsWith('../apollo/02-orbital-elements/videos/t3') && await p.evaluate(() => { const v = document.getElementById('tvid'), h = document.querySelector('.x-read h2.x-sec'); return v.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING; }), vsrc);
  const cks = p.locator('.x-read .ck[data-ckq]');
  check('the checks of the sub-topics stand inside the reading', await cks.count() >= 1 && /בודקים שזה ישב/.test(await p.evaluate(() => getComputedStyle(document.querySelector('.x-read .ck'), '::before').content)));
  const a = await answerIn(cks.first(), pool, 'wrong');
  const fb = norm(await cks.first().locator('.fb').innerText().catch(() => ''));
  check('a check: one tap, a wrong answer says "לא בדיוק", the right answer and why', a.found && /לא בדיוק/.test(fb) && fb.includes(norm(a.q.options ? a.q.options[a.q.ok] : '')) && await cks.first().locator('.opt.right').count() === 1 && await cks.first().locator('.opt[disabled]').count() === (a.q.options || []).length, fb.slice(0, 140));
  if (await cks.count() > 1) { const b = await answerIn(cks.nth(1), pool, 'right'); check('a right answer says "נכון"', b.found && /נכון/.test(await cks.nth(1).locator('.fb').innerText())); }
  const frames = await p.locator('.x-read .xsim iframe').count();
  if (frames) {
    await p.waitForSelector('.x-read .xsim.on', { timeout: 15000 }).catch(() => {});
    check('the simulations run, each frame takes its height, from the campus content', await p.locator('.x-read .xsim.on').count() >= 1 && (await p.locator('.x-read .xsim iframe').first().getAttribute('src')).startsWith('../hub/apollo-sims/'));
  }
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'lesson-1440-dark.png') });
  await p.locator('#bqh').scrollIntoViewIfNeeded(); await p.waitForTimeout(700);
  let r = await record(p);
  check('reading on is kept: past the reading, every sub-topic counts as read, and how far never goes back', r.topics[ch2.id].lessons[L3.id].mstep === P3.sections.length + 1 && r.topics[ch2.id].lessons[L3.id].parts.pos.maslul >= 0.4, J(r.topics[ch2.id].lessons[L3.id]));
  const form = P3.test.forms[0];
  /* the quiz (the user, 2026-12-20): one question at a time, a way back, and nothing marked or counted until the end */
  check('at the end: a short quiz on the topic, one question on the screen', await p.locator('#bqBody .bq-q').count() === 1 && (await text(p, '#bqQ .kick')).includes('שאלה 1 מתוך ' + form.length) && new RegExp('עוברים מ-' + P3.test.pass).test(await text(p, '.bq-say')));
  check('the quiz: no way on before an answer, no way back on the first question', await p.locator('#bqQ [data-bqa="next"]').isDisabled() && !(await p.locator('#bqQ [data-bqa="back"]').count()));
  await quizOne(p, form, 'wrong');
  check('the quiz: an answer is only chosen, not marked, and no result yet', await p.locator('#bqQ .opt.sel, #bqQ .numin input').count() >= 1 && !(await p.locator('#bqQ .right, #bqQ .wrong, #bqQ .fb, #bqR').count()) && await p.locator('#bqQ [data-bqa="next"]').isEnabled());
  const q1 = norm(await text(p, '#bqQ .q-t'));
  await p.click('#bqQ [data-bqa="next"]');
  check('the quiz: the next question, with a way back', (await text(p, '#bqQ .kick')).includes('שאלה 2 מתוך ' + form.length) && norm(await text(p, '#bqQ .q-t')) !== q1 && await p.locator('#bqQ [data-bqa="back"]').count() === 1 && await p.locator('#bqQ [data-bqa="next"]').isDisabled());
  await p.click('#bqQ [data-bqa="back"]');
  check('the quiz: back shows the question with the answer that was chosen, to change it', norm(await text(p, '#bqQ .q-t')) === q1 && (await p.locator('#bqQ .opt.sel').count() === 1 || await p.inputValue('#bqQ .numin input').catch(() => '') === '987654') && await p.locator('#bqQ [data-bqa="next"]').isEnabled());
  check('the quiz: nothing is kept in the record before it ends', !(await record(p)).topics[ch2.id].lessons[L3.id].done);
  const found = await quizAll(p, form, 'right');
  check('the quiz ends with every question and its answer, each marked', await p.locator('#bqBody .bq-q[data-bq]').count() === form.length && await p.locator('#bqBody .bq-q .fb').count() === form.length && !(await p.locator('#bqQ').count()));
  check('every question of the quiz is from the first form of the topic', found === form.length, found + '/' + form.length);
  const res = norm(await text(p, '#bqR'));
  check('the quiz: the result, done, and the way to the next topic', res.includes(form.length + ' מתוך ' + form.length) && /הנושא הושלם/.test(res) && await href(p, '#bqR .btn.pri') === lessonHash(ch2, ch2.lessons[3]), res.slice(0, 160));
  check('no "ציון" anywhere', !/ציון/.test(await text(p, '.blog')));
  r = await record(p);
  const rec = r.topics[ch2.id].lessons[L3.id];
  check('the record: done, the result of the quiz, the try', !!rec.done && rec.test.pass === true && rec.test.score === form.length && rec.test.of === form.length && rec.mtries === 1 && rec.parts.pos.maslul === 1, J(rec));
  const seeded = pk.cards.filter((c) => P3.sections.includes(c.sec)).map((c) => c.id);
  check('the questions of the topic join the daily practice from tomorrow', seeded.length > 0 && seeded.every((id) => r.cards[id] && r.cards[id].due === NOW.getTime() + DAY && r.cards[id].topic === ch2.id), seeded.filter((id) => !r.cards[id]).join(','));
  check('the evidence of the topic is kept', r.evidence.some((e) => e.kind === 'lesson' && e.ok));
  check('the axis marks the topic done', /done/.test(await p.getAttribute('.stg-i.on', 'class')));
  check('after the quiz: the way back up to the video; Riki is the locked circle at the corner, not a second link', !(await p.locator('.tend a.tend-a').count()) && await p.locator('.rk-fab .rk-fab-b').count() === 1 && /לחזור לסרטון/.test(await text(p, '.tend [data-up]')));
  await p.click('.tend [data-up]'); await p.waitForTimeout(1200);
  check('"לחזור לסרטון" goes up to the video', await p.evaluate(() => { const r = document.getElementById('tvid').getBoundingClientRect(); return r.top > -20 && r.top < innerHeight / 2; }));
  check('the foot: one way on, to the next topic', await p.locator('.chap-nav a').count() === 1 && await href(p, '.chap-nav .btn.pri') === lessonHash(ch2, ch2.lessons[3]) && /לנושא הבא/.test(await text(p, '.chap-nav .btn.pri')));
  check('no errors in the whole topic', v.errors.length === 0, v.errors.join(' | '));
  await p.click('.ptop .iconbtn');
  await p.waitForSelector('.wheel', { timeout: 5000 }).catch(() => {});
  check('closed: back on the map, chapter 2 goes on at topic 4, in the window of the wheel', await href(p, '.wh-list a.wh-i[data-ch="' + ch2.id + '"]') === lessonHash(ch2, ch2.lessons[3]) && await p.getAttribute('.wh-i.on', 'data-ch') === ch2.id);
  await v.ctx.close();

  /* a quiz not passed, then tried again with the other form */
  const L4 = ch2.lessons[3], P4 = pk.lessons.find((l) => l.id === L4.id);
  const w = await open('/maslul/' + lessonHash(ch2, L4), { note: LEARNER, store: { 'etz7-state:solo': partway() } });
  const q = w.page;
  await q.waitForSelector('#bqBody .bq-q', { timeout: 10000 }).catch(() => {});
  check('a new topic opens at its top', await q.evaluate(() => scrollY) < 5);
  check('not a member of the in-person course: no Riki, the way back up stays', !(await q.locator('.tend a.tend-a').count()) && await q.locator('.tend [data-up]').count() === 1);
  const fA = P4.test.forms[0];
  await quizAll(q, fA, 'wrong');
  const resA = norm(await text(q, '#bqR'));
  check('not passed: the result, from ' + P4.test.pass + ', "לנסות שוב"', /0 מתוך/.test(resA) && new RegExp('עוברים מ-' + P4.test.pass).test(resA) && await q.locator('#bqR [data-again]').count() >= 1, resA.slice(0, 160));
  let r4 = (await record(q)).topics[ch2.id].lessons[L4.id];
  check('the record: done, not passed', !!r4.done && r4.test.pass === false && r4.test.score === 0, J(r4));
  await q.click('#bqR .btn[data-again]');
  const fB = P4.test.forms[1];
  const inB = await quizAll(q, fB, 'right');
  check('the second try asks the other form of the quiz', inB === fB.length, inB + '/' + fB.length);
  r4 = (await record(q)).topics[ch2.id].lessons[L4.id];
  check('passed on the second try', r4.test.pass === true && r4.mtries === 2, J(r4.test));
  check('no errors', w.errors.length === 0, w.errors.join(' | '));
  await w.ctx.close();

  /* a guess before a simulation (<div class="check guess"> in the text): in the campus every one of them is on the screen, and it is no test */
  for (const e of [{ id: 'apollo' }, ...OTHERS]) {
    const dir = join(ROOT, 'hub/packs', e.id), lost = []; let one = null;
    for (const f of (await readdir(dir)).filter((x) => x !== 'domain.json' && x.endsWith('.json'))) {
      const pg = JSON.parse(await readFile(join(dir, f), 'utf8')), src = join(here, 'courses', e.id, 'chapters', pg.slug, 'content');
      const asked = (await Promise.all((await readdir(src)).map((x) => readFile(join(src, x), 'utf8')))).join('').match(/class="check guess"/g) || [];
      const got = pg.lessons.flatMap((l) => l.deep.blocks.filter((b) => b.t === 'guess' && b.q).map((b) => ({ l, q: b.q })));
      if (asked.length !== got.length) lost.push(pg.id + ': ' + got.length + ' / ' + asked.length);
      one = one || (got.length ? { id: pg.id, ...got[0] } : null);
    }
    check('guesses: every one that the text of ' + e.id + ' asks reaches the campus', lost.length === 0, lost.join(', '));
    if (!one) continue;
    const g = await open('/maslul/' + lessonHash({ id: one.id }, one.l)), gp = g.page;
    await gp.waitForSelector('.x-read .ck.guess .opt', { timeout: 10000 }).catch(() => {});
    const box = gp.locator('.x-read .ck.guess').first(), before = J((await record(gp) || {}).evidence || []);
    check('a guess: named so, and the next thing to do after it is its simulation', await box.evaluate((x) => { let n = x.nextElementSibling; while (n && n.matches('p')) n = n.nextElementSibling; return /מנחשים/.test(getComputedStyle(x, '::before').content) && !!n && n.matches('.xsim'); }));
    const said = await answerIn(box, [one.q], 'wrong');
    check('a guess: a wrong one is not marked as a mistake, it says what happens and sends to the simulation', said.found && !(await box.locator('.fb').count()) && !/\b(ok|no)\b/.test(await box.getAttribute('class')) && norm(await box.locator('.gfb').innerText()).includes(norm(one.q.options[one.q.ok])) && /בסימולציה/.test(await box.locator('.gfb').innerText()));
    check('a guess: nothing of it is kept in the record', J((await record(gp) || {}).evidence || []) === before);
    check('a guess: no errors', g.errors.length === 0, g.errors.join(' | '));
    await g.ctx.close();
  }

  /* the opening of a chapter and its summary */
  const ch3 = C.chapters[2], pk3 = await pack(ch3.id);
  const o = await open('/maslul/#/lesson/' + ch3.id + '/open', { store: { 'etz7-state:solo': partway() } });
  const op = o.page;
  await op.waitForSelector('.chap .blog', { timeout: 10000 }).catch(() => {});
  check('the opening: the chapter, its video, what the chapter opens with', norm(await text(op, '.blog h1')) === ch3.n && (await op.locator('#tvid video source').getAttribute('src')).includes('/opening-') && await op.locator('.blog .x-read .xp').count() >= 2 && await op.getAttribute('.stg-i.on a', 'href') === '#/lesson/' + ch3.id + '/open');
  check('the opening: what you will be able to do; the stages are on the axis only', await op.locator('.plan ul li').count() === (pk3.cans || []).length && !(await op.locator('.stg-list').count()) && new RegExp(ch3.lessons.length + ' נושאים').test(await text(op, '.open-say')) && /לנושא הראשון/.test(await text(op, '.chap-nav .btn.pri')));
  const strip = await op.evaluate(() => { const m = document.querySelector('#toc .toc-foot .md-strip'), r = m && m.getBoundingClientRect(), b = document.querySelector('#toc .toc-body'); return m && { top: r.top, bottom: r.bottom, h: r.height, inBody: b.contains(m), vh: innerHeight }; });
  check('the podcast, the slides and the notebook of the chapter: one small row at the foot of the contents, in sight without scrolling (the user, 2026-12-21)',
    await op.locator('.md-strip, .md-box').count() === 1 && await op.locator('#toc .toc-foot .md-strip[data-md="' + ch3.id + '"] [data-media="podcast"]').count() === 1 && await op.locator('#toc .md-strip [data-media="slides"]').count() === 1 &&
    !!strip && !strip.inBody && strip.top > 0 && strip.bottom <= strip.vh && strip.h < 90, J(strip));
  check('the opening: on to topic 1', await href(op, '.chap-nav .btn.pri') === lessonHash(ch3, ch3.lessons[0]));
  check('an opening seen is kept (the map then goes on at topic 1)', /"ap03":1/.test(await op.evaluate(() => localStorage.getItem('maslul:open') || '')));
  check('the opening: no errors', o.errors.length === 0, o.errors.join(' | '));
  if (SHOTS) await op.screenshot({ path: join(SHOTS, 'opening-1440-dark.png') });
  await o.ctx.close();
  const sm = await open('/maslul/#/lesson/' + ch2.id + '/sum', { store: { 'etz7-state:solo': partway() } });
  await sm.page.waitForSelector('.chap .blog', { timeout: 10000 }).catch(() => {});
  check('the summary: its video and its reading', (await sm.page.locator('#tvid video source').getAttribute('src')).includes('/summary-') && await sm.page.locator('.blog .x-read .xp').count() >= 2);
  check('the summary: the practice exam waits for the quizzes of the topics, with links to the ones left', await sm.page.locator('.bq .tp.exam.lock').count() === 1 && await sm.page.locator('.bq a.link').count() === ch2.lessons.length - 2);
  check('the summary: the last stage, no way on at the foot', await sm.page.locator('.md-strip').count() === 1 && !(await sm.page.locator('.chap-nav').count()));
  await sm.ctx.close();
  const s1 = await open('/maslul/#/lesson/' + ch1.id + '/sum', { store: { 'etz7-state:solo': partway() } });
  await s1.page.waitForSelector('.bq .tp.exam', { timeout: 10000 }).catch(() => {});
  check('a chapter passed: its exam with the result, and the next chapter', /17 מתוך 20/.test(await text(s1.page, '.bq .tp.exam')) && await href(s1.page, '.bq .tp.exam') === '#/exam/' + ch1.id && await href(s1.page, '.blog > a.btn.pri') === lessonHash(ch2, ch2.lessons[2]));
  await s1.ctx.close();

  /* the glossary of the chapter (the user, 12-14 21:45 IL: "the glossary that goes along with the reading, tap a word
     like אינקלינציה and it shows exactly what it is"): marks in the text, a card with its drawing, search, the words of the stage */
  {
    const gp = await pack(ch2.id), L1 = ch2.lessons[0];
    const g = await open('/maslul/' + lessonHash(ch2, L1) + '/s2', { store: { 'etz7-state:solo': partway() } });
    const gpg = g.page;
    await gpg.waitForSelector('.x-read .xt[data-term]', { timeout: 10000 }).catch(() => {});
    check('a place in a topic (/s2) opens at that sub-topic', await gpg.evaluate(() => { const r = document.getElementById('sec-2').getBoundingClientRect(); return r.top < 260 && r.top > -40; }));
    const marks = await gpg.$$eval('.x-read .xt[data-term]', (a) => a.map((x) => [x.getAttribute('data-term'), x.getAttribute('role'), x.getAttribute('tabindex')]));
    check('glossary: the words of the course are marked in the text, each a button', marks.length >= 2 && marks.every((m) => m[1] === 'button' && m[2] === '0' && gp.terms.some((t) => t.id === m[0])), J(marks.slice(0, 4)));
    check('glossary: always there beside the reading on a wide screen, with no button at the top that opens or closes it', await gpg.locator('#gl').isVisible() && await gpg.locator('.ptop [data-gl-toggle]').count() === 0 && await gpg.locator('.ptop [data-toc-toggle]').isHidden() && await gpg.locator('#gl [data-gl-x]').isHidden());
    const id0 = marks[0][0], t0 = gp.terms.find((t) => t.id === id0);
    const all0 = await gpg.$$eval('#glBody .gl-card', (a) => a.map((x) => x.getAttribute('data-gl-id')));
    check('glossary: every word of the chapter is a card, in the order of the glossary (as the previous chapter page listed them)', all0.length === gp.terms.length && J(all0) === J(gp.terms.map((t) => t.id)), all0.length + '/' + gp.terms.length);
    const c0 = norm(await text(gpg, '#glBody .gl-card[data-gl-id="' + id0 + '"]'));
    check('glossary: a card says the word, its English and what it is', c0.includes(t0.t) && (!t0.en || c0.includes(t0.en)) && c0.includes(norm(t0.d).slice(0, 30)), c0.slice(0, 120));
    /* the pointer on a word in the text: a short explanation beside it (as the previous chapter page did) */
    const w0 = gpg.locator('.x-read .xt[data-term="' + id0 + '"]').first();
    await w0.scrollIntoViewIfNeeded(); await w0.hover();
    const tip = norm(await text(gpg, '#xtTip'));
    check('a word under the pointer: a small window with its name, English and short explanation', await gpg.locator('#xtTip').isVisible() && tip.includes(t0.t) && (!t0.en || tip.includes(t0.en)) && tip.includes(norm(t0.d).slice(0, 30)) && /לחיצה פותחת את המונח במילון/.test(tip) && await w0.getAttribute('aria-describedby') === 'xtTip', tip.slice(0, 120));
    await gpg.mouse.move(700, 5);
    check('a word under the pointer: the window goes when the pointer leaves', await gpg.locator('#xtTip').isHidden() && await w0.getAttribute('aria-describedby') === null);
    await w0.click();
    await gpg.waitForSelector('#gl .gl-card.hit', { timeout: 5000 }).catch(() => {});
    await gpg.waitForTimeout(700);
    const card = norm(await text(gpg, '#gl .gl-card.hit'));
    check('glossary: a press on a word rolls the list to its card and lights it: the word, English, the full explanation', await gpg.locator('#gl').isVisible() && await gpg.locator('#xtTip').isHidden() && await gpg.locator('#gl .gl-card.hit').count() === 1 && await gpg.getAttribute('#gl .gl-card.hit', 'data-gl-id') === id0 && card.includes(t0.t) && (!t0.en || card.includes(t0.en)) && card.includes(norm((t0.l || t0.d).replace(/<[^>]+>/g, '')).slice(0, 30)), card.slice(0, 160));
    check('glossary: the lit card is in sight inside the list, and the list keeps its order', await gpg.evaluate(() => { const b = document.getElementById('glBody').getBoundingClientRect(), c = document.querySelector('#gl .gl-card.hit').getBoundingClientRect(); return c.top >= b.top - 2 && c.top < b.bottom - 40; }) && J(await gpg.$$eval('#glBody .gl-card', (a) => a.map((x) => x.getAttribute('data-gl-id')))) === J(all0));
    if (t0.v) { await gpg.waitForSelector('#gl .gl-card.hit .gl-v iframe', { timeout: 5000 }).catch(() => {}); check('glossary: the card of a word with a drawing shows it', await gpg.locator('#gl .gl-card.hit .gl-v iframe').count() === 1); }
    /* the drawings of the glossary stand straight on their cards, in the colours of the theme (the user, 2026-12-21: as the
       previous chapter page drew them, not in a dark box) */
    {
      await gpg.waitForSelector('#glBody .gl-v iframe', { timeout: 8000 }).catch(() => {});
      const simFrame = async (th) => { await gpg.waitForFunction((t) => { const f = document.querySelector('#glBody .gl-v iframe'); return f && f.getAttribute('src').includes('.html?gl=' + t + '#'); }, th, { timeout: 8000 }).catch(() => {});
        /* the src is set first and the frame loads a moment later (the cards are drawn again when they come in sight) */
        let fr = null;
        for (let i = 0; i < 40 && !fr; i++) { fr = gpg.frames().find((f) => f.url().includes('-sims/') && f.url().includes('?gl=' + th + '#')); if (!fr) await gpg.waitForTimeout(200); }
        if (!fr) return null;
        await fr.waitForSelector('#fig .sim-stage, #fig .sim-missing', { timeout: 8000 }).catch(() => {});
        return fr.evaluate(() => ({ c: document.documentElement.className, fig: getComputedStyle(document.getElementById('fig')).backgroundColor, body: getComputedStyle(document.body).backgroundColor, pad: getComputedStyle(document.getElementById('fig')).paddingTop, ink: getComputedStyle(document.getElementById('fig')).getPropertyValue('--text').trim(), drawn: !!document.querySelector('#fig .sim-stage canvas') })); };
      const clear = (c) => c === 'rgba(0, 0, 0, 0)' || c === 'transparent';
      const d1 = await simFrame('dark');
      check('glossary: a drawing has no box of its own and takes the colours of the dark theme', !!d1 && d1.c === 'gl gl-dark' && clear(d1.fig) && clear(d1.body) && d1.pad === '0px' && d1.ink === '#F2F5FF' && d1.drawn && clear(await gpg.evaluate(() => getComputedStyle(document.querySelector('#glBody .gl-v')).backgroundColor)), J(d1));
      /* small, and its time in the learner's hands (the user, 2026-12-21: "smaller, and interactive like the old version") */
      {
        const tp = await gpg.context().newPage(), terr = [];
        tp.on('pageerror', (e) => terr.push(e.message)); tp.on('console', (m) => { if (m.type() === 'error') terr.push(m.text()); });
        await tp.goto(BASE + '/hub/apollo-sims/01-orbital-mechanics.html?gl=light#g-accel-in');
        await tp.waitForSelector('#fig .sim-stage canvas', { timeout: 8000 }).catch(() => {});
        const look = () => tp.evaluate(() => { const c = document.querySelector('#fig canvas'), b = document.querySelector('#fig .tm-pp'), st = document.querySelector('#fig .sim-stage');
          return { w: Math.round(c.getBoundingClientRect().width), sw: Math.round(st.getBoundingClientRect().width), b: b && b.textContent, lab: b && b.getAttribute('aria-label'), used: st.classList.contains('scrub-used'), hint: !!st.querySelector('.scrub-hint'), px: c.toDataURL() }; });
        const a0 = await look();
        check('glossary drawing: small (230 px at most) and still while the screen asks for less motion, with a play button and a hint to drag', a0.w <= 230 && a0.sw <= 230 && a0.b === '▶' && a0.lab === 'הפעלת ההמחשה' && a0.hint && !a0.used, J({ ...a0, px: 0 }));
        const box = await tp.locator('#fig canvas').boundingBox(), y = box.y + box.height * 0.3, x = box.x + box.width * 0.3;
        await tp.mouse.move(x, y); await tp.mouse.down(); await tp.mouse.move(x + 70, y, { steps: 6 }); await tp.mouse.up();
        const a1 = await look();
        await tp.mouse.move(x + 70, y); await tp.mouse.down(); await tp.mouse.move(x - 120, y, { steps: 8 }); await tp.mouse.up();
        const a2 = await look();
        check('glossary drawing: a sideways drag runs its time on, and back no further than its start', a1.px !== a0.px && a1.used && a1.b === '▶' && a2.px === a0.px, J([a1.b, a1.used, a1.px !== a0.px, a2.px === a0.px]));
        await tp.click('#fig .tm-pp'); await tp.waitForTimeout(400);
        const a3 = await look();
        check('glossary drawing: play starts it (also when the screen asks for less motion), and the button says it now stops it', a3.b === '❚❚' && a3.lab === 'עצירת ההמחשה' && a3.px !== a2.px, J([a3.b, a3.lab]));
        await tp.goto(BASE + '/hub/apollo-sims/01-orbital-mechanics.html?gl=light#g-triad'); await tp.reload();
        await tp.waitForSelector('#fig .sim-stage canvas', { timeout: 8000 }).catch(() => {});
        check('glossary drawing that turns by dragging: keeps its own drag, gets the button only', await tp.locator('#fig .tm-pp').count() === 1 && await tp.locator('#fig .scrub-hint').count() === 0 && await tp.locator('#fig .orbit-hint').count() === 1);
        await tp.goto(BASE + '/hub/apollo-sims/01-orbital-mechanics.html#t1-velocity'); await tp.reload();
        await tp.waitForSelector('#fig .sim-stage canvas', { timeout: 8000 }).catch(() => {});
        check('a simulation in the reading (no ?gl=) is left as it was: no button of the glossary', await tp.locator('#fig .tm-pp').count() === 0);
        check('glossary drawing: no errors', terr.length === 0, terr.join(' | '));
        await tp.close();
      }
      await gpg.click('.ptop #themeBtn');
      const d2 = await simFrame('light');
      check('glossary: day and night draws the drawings again, dark lines on the light card', !!d2 && d2.c === 'gl gl-light' && clear(d2.fig) && d2.ink === '#141B3D' && d2.drawn && await gpg.locator('#glBody .gl-v iframe[src*="?gl=dark#"]').count() === 0, J(d2));
      await gpg.click('.ptop #themeBtn');
      await gpg.waitForFunction(() => document.documentElement.getAttribute('data-theme') !== 'light', null, { timeout: 3000 }).catch(() => {});
    }
    check('glossary: the word is marked in the text while its card is lit', await gpg.locator('.x-read .xt.on[data-term="' + id0 + '"]').count() >= 1);
    /* every word of the glossary is marked where it is read (the user, 2026-12-21: "many new words were not marked") */
    const NAMES = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-terms.json'), 'utf8')).terms;
    const solo = gp.terms.filter((t) => t.t.length > 1 && !['אות', 'ריק', 'נדיר', 'מזין'].includes(t.t) && !NAMES.some((o) => o.t !== t.t && o.t.includes(t.t)) && !gp.terms.some((o) => o.t !== t.t && o.t.includes(t.t))).map((t) => [t.id, t.t]);
    const missed = await gpg.evaluate((solo) => {
      const SK = 'a,button,h1,h2,h3,h4,math,svg,iframe,script,style,code,kbd,summary,label,select,textarea,input,video,audio,.ck,.xsim,.ltr,[dir=ltr],.xt', out = [];
      document.querySelectorAll('.x-read').forEach((root) => {
        const heads = [...root.querySelectorAll('.x-sec')], txt = {}, has = {};
        const scope = (n) => heads.filter((h) => h.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_FOLLOWING).length;
        const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        for (let n = w.nextNode(); n; n = w.nextNode()) { if (n.parentElement.closest(SK)) continue; const s = scope(n); txt[s] = (txt[s] || '') + ' ' + n.nodeValue + ' '; }
        root.querySelectorAll('.xt[data-term]').forEach((x) => { has[scope(x) + '|' + x.getAttribute('data-term')] = 1; });
        Object.keys(txt).forEach((s) => solo.forEach(([id, name]) => { const i = txt[s].indexOf(name); if (i < 0 || has[s + '|' + id]) return; const L = /[A-Za-z0-9\u05D0-\u05EA]/; if (!L.test(txt[s][i - 1] || ' ') && !L.test(txt[s][i + name.length] || ' ')) out.push(s + ':' + name); }));
      });
      return out;
    }, solo);
    check('glossary: every sub-topic that says a word of the chapter has it marked, not only where its author marked it', solo.length >= 5 && missed.length === 0, J(missed.slice(0, 6)));
    const xw = gpg.locator('.x-read .xt.xx[data-xt]').first();
    check('glossary: words of the other chapters are marked too, each a button', await xw.count() === 1 && await xw.getAttribute('role') === 'button' && await xw.getAttribute('tabindex') === '0');
    await xw.scrollIntoViewIfNeeded(); await xw.click();
    const xtip = norm(await text(gpg, '#xtTip')), xh = await href(gpg, '#xtTip a.xt-tip-a') || '';
    check('a word of another chapter: a press opens a small window that says what it is and leads to the chapter that explains it', await gpg.locator('#xtTip.pin').isVisible() && /מוסבר בפרק \d+/.test(xtip) && /^#\/lesson\/[a-z0-9]+\/(open|L\d+)/.test(xh) && xh.indexOf('#/lesson/' + ch2.id + '/') !== 0 && await gpg.getAttribute('#gl .gl-card.hit', 'data-gl-id') === id0, xtip.slice(0, 100) + ' ' + xh);
    await gpg.keyboard.press('Escape');
    check('a word of another chapter: Escape closes the small window', await gpg.locator('#xtTip').isHidden());
    check('glossary: a card at the right of the reading, under the top bar, and nothing is covered', await gpg.evaluate(() => { const gl = document.getElementById('gl').getBoundingClientRect(), bl = document.querySelector('.chap .blog').getBoundingClientRect(), top = document.querySelector('.chap-top').getBoundingClientRect(); return gl.right > innerWidth - 40 && gl.right < innerWidth && bl.right <= gl.left && gl.top >= top.bottom && parseFloat(getComputedStyle(document.getElementById('gl')).borderTopLeftRadius) >= 12; }));
    const rel = (t0.r || [])[0];
    if (rel) {
      await gpg.click('#gl .gl-card.hit .gl-l [data-gl="' + rel + '"]');
      check('glossary: a related word lights its own card', await gpg.getAttribute('#gl .gl-card.hit', 'data-gl-id') === rel && await gpg.locator('#gl .gl-card.hit').count() === 1 && norm(await text(gpg, '#gl .gl-card.hit .gl-he')) === gp.terms.find((t) => t.id === rel).t);
    }
    await gpg.fill('#gl [data-gl-q]', 'zzzz');
    check('glossary: a search with no match says so', /לא נמצא מונח/.test(await text(gpg, '#glBody')) && !(await gpg.locator('#glBody .gl-card').count()));
    const fo = gp.terms.find((t) => t.k === 'formula');
    await gpg.fill('#gl [data-gl-q]', '');
    if (fo) {
      await gpg.click('#gl [data-gl-f="formula"]');
      const rows = await gpg.$$eval('#glBody .gl-card', (a) => a.map((x) => x.getAttribute('data-gl-id')));
      check('glossary: "נוסחאות" lists only the formulas', rows.length === gp.terms.filter((t) => t.k === 'formula').length && rows.includes(fo.id) && await gpg.getAttribute('#gl [data-gl-f="formula"]', 'aria-pressed') === 'true', J(rows));
      check('glossary: a formula shows its formula and its symbols in its card', await gpg.locator('#gl .gl-card[data-gl-id="' + fo.id + '"] .gl-f math').count() === 1 && (!fo.s || await gpg.locator('#gl .gl-card[data-gl-id="' + fo.id + '"] .gl-s li').count() === fo.s.length));
      if (t0.k !== 'formula') {
        await w0.scrollIntoViewIfNeeded(); await w0.click();
        check('glossary: a word pressed in the text while the list is narrowed brings the whole list back, at its card', await gpg.getAttribute('#gl .gl-card.hit', 'data-gl-id') === id0 && await gpg.getAttribute('#gl [data-gl-f="all"]', 'aria-pressed') === 'true' && await gpg.locator('#glBody .gl-card').count() === gp.terms.length);
      }
      await gpg.click('#gl [data-gl-f="all"]');
    }
    await gpg.click('.chap-nav .btn.pri');
    await gpg.waitForFunction(() => /\/L2$/.test(location.hash) && document.querySelector('.chap .blog'), null, { timeout: 8000 }).catch(() => {});
    check('glossary: it is there on the next topic too, and goes along with the reading', await gpg.locator('#gl').isVisible() && /\/L2$/.test(new URL(gpg.url()).hash));
    await gpg.keyboard.press('Escape');
    check('glossary: at the side it does not close (Escape), all the words of the chapter stay listed', await gpg.locator('#gl').isVisible() && await gpg.locator('#glBody .gl-card').count() === gp.terms.length);
    check('glossary: no errors', g.errors.length === 0, g.errors.join(' | '));
    /* the sides of the chapter (the user, 2026-12-20 19:21 IL: as in the previous chapter page, in the new design): the
       glossary a card at the right, the contents a card at the left with the topics of the chapter and their
       sub-topics, both always there with no button that opens or closes them; day and night at the top; the podcast
       and the slides at the foot of the contents; Riki, locked, at the corner */
    {
      const t = await open('/maslul/' + lessonHash(ch2, L1), { store: { 'etz7-state:solo': partway() } });
      const tp = t.page;
      await tp.waitForSelector('.chap .blog', { timeout: 10000 }).catch(() => {});
      const box = (sel) => tp.locator(sel).first().boundingBox();
      const tb = await box('#toc'), gb = await box('#gl'), ab = await box('.chap .blog'), hb = await box('.chap-top');
      check('the glossary at the right, the contents at the left, the reading between them, all under the top bar', !!tb && !!gb && !!ab && gb.x + gb.width >= 1400 && tb.x <= 40 && tb.x > 0 && ab.x >= tb.x + tb.width && ab.x + ab.width <= gb.x + 1 && tb.y >= hb.y + hb.height && gb.y >= hb.y + hb.height, J([tb, gb, ab]));
      const gs = await tp.locator('#toc .toc-tree > li.lvl-1 > .node').evaluateAll((a) => a.map((e) => { const l = e.querySelector('a'); return { c: e.className, h: l.getAttribute('href'), t: l.textContent.trim(), cur: l.getAttribute('aria-current'), first: e.firstElementChild.className }; }));
      check('contents: a tree of the topics of the chapter by their names, the fold arrow before each name (as the previous chapter page)', gs.length === ch2.lessons.length && ch2.lessons.every((L, i) => gs[i].h === lessonHash(ch2, L) && gs[i].t === L.n && gs[i].first === 'tw'), J(gs.slice(0, 3)));
      check('contents: the topic on the screen is marked, only it', gs.filter((x) => /\bcurrent\b/.test(x.c)).length === 1 && /\bcurrent\b/.test(gs[0].c) && gs[0].cur === 'step' && await tp.locator('#toc .node.current').count() === 1);
      const subs = await tp.locator('#toc .toc-tree > li.lvl-1').evaluateAll((a) => a.map((e) => { const u = e.querySelector('ul'), l = u && u.querySelector('a'); return { vis: !!u && u.offsetParent !== null, n: u ? u.querySelectorAll('li.lvl-2').length : 0, h: l ? l.getAttribute('href') : '' }; }));
      const secs1 = await tp.locator('.x-read h2.x-sec').count();
      check('contents: under every topic its sub-topics, all open, each a place in its topic', subs.length === ch2.lessons.length && subs[0].n === secs1 && subs[0].h === lessonHash(ch2, L1) + '/s1' && subs.every((x) => x.vis && x.n >= 1), J(subs));
      await tp.click('#toc [data-toc-tw] >> nth=1');
      check('contents: the arrow folds a topic in place', await tp.locator('#toc .toc-tree > li.lvl-1 >> nth=1').locator('ul').isHidden() && await tp.getAttribute('#toc [data-toc-tw] >> nth=1', 'aria-expanded') === 'false' && /\/L1$/.test(new URL(tp.url()).hash));
      await tp.click('#toc [data-toc-tw] >> nth=1');
      check('contents: and opens it again', await tp.locator('#toc .toc-tree > li.lvl-1 >> nth=1').locator('ul').isVisible() && await tp.getAttribute('#toc [data-toc-tw] >> nth=1', 'aria-expanded') === 'true');
      await tp.evaluate(() => { document.querySelector('.chap .blog').setAttribute('data-kept', '1'); });
      await tp.click('#toc a[data-sec="2"]');
      await tp.waitForFunction(() => { const r = document.getElementById('sec-2').getBoundingClientRect(); return r.top < 300 && r.top > -40; }, null, { timeout: 5000 }).catch(() => {});
      await tp.waitForSelector('#toc .node.current > a[data-sec="2"]', { timeout: 3000 }).catch(() => {});
      check('contents: a sub-topic of this topic rolls the reading to it, nothing is drawn again, and it alone is marked', await tp.evaluate(() => { const r = document.getElementById('sec-2').getBoundingClientRect(); return r.top < 300 && r.top > -40 && document.querySelector('.chap .blog').getAttribute('data-kept') === '1'; }) && await tp.locator('#toc .node.current').count() === 1 && await tp.locator('#toc .node.current > a[data-sec="2"]').count() === 1 && /\/L1$/.test(new URL(tp.url()).hash));
      check('contents: the whole course is under it, folded', await tp.locator('#toc details.toc-all').count() === 1 && !(await tp.evaluate(() => document.querySelector('#toc details.toc-all').open)) && await tp.locator('#toc .toc-c').first().isHidden());
      await tp.click('#toc .toc-all summary');
      const rows = await tp.locator('#toc .toc-c').evaluateAll((a) => a.map((e) => ({ c: e.className, h: e.getAttribute('href') })));
      check('contents: every chapter of the course, each a link into it', await tp.locator('#toc .toc-c').first().isVisible() && rows.length === C.chapters.length && rows.every((r, i) => r.h.indexOf('#/lesson/' + C.chapters[i].id + '/') === 0), rows.length + '/' + C.chapters.length);
      check('contents: the chapter being read is marked, the one before it done', /here/.test(rows[1].c) && /done/.test(rows[0].c) && rows.filter((r) => /here/.test(r.c)).length === 1 && await tp.getAttribute('#toc .toc-c.here', 'aria-current') === 'true', J(rows.slice(0, 3)));
      const here = norm(await text(tp, '#toc .toc-c.here'));
      check('contents: where one is in the course, in words', /כאן נמצאים/.test(here) && here.includes('נושא 1 מתוך ' + ch2.lessons.length), here);
      const tops = await tp.locator('.ptop > a, .ptop > button').evaluateAll((a) => a.filter((e) => e.offsetParent && !e.classList.contains('fx-btn')).map((e) => e.id || e.className));
      check('the top bar: back to the system and day and night only (and the sound switch of the effects layer); no button opens or closes the sides', tops.length === 2 && /חזרה למערכת/.test(await text(tp, '.ptop .backbtn')) && await href(tp, '.ptop .backbtn') === '#/course/apollo' && await tp.locator('#toc [data-toc-x]').isHidden() && await tp.locator('#gl [data-gl-x]').isHidden() && await tp.locator('#toc .toc-glb').isHidden(), J(tops));
      await tp.keyboard.press('Escape');
      check('both sides are always there', await tp.locator('#gl').isVisible() && await tp.locator('#toc').isVisible());
      const th0 = await tp.evaluate(() => document.documentElement.getAttribute('data-theme'));
      await tp.click('.ptop #themeBtn');
      const th1 = await tp.evaluate(() => [document.documentElement.getAttribute('data-theme'), localStorage.getItem('campus:theme')]);
      check('day and night: one button at the top of the chapter, kept for the whole site', th1[0] !== th0 && th1[0] === th1[1] && ['light', 'dark'].includes(th1[0]) && await tp.locator('#themeBtn').count() === 1, th0 + ' -> ' + J(th1));
      const h0 = tp.url();
      const fb = await box('.rk-fab-b'), tb2 = await box('#toc');
      check('Riki: a locked circle at the bottom corner, under the contents', await tp.locator('.rk-fab .rk-fab-b[aria-disabled="true"]').count() === 1 && await tp.locator('#rkFabNote').isHidden() && fb.y > 760 && fb.y >= tb2.y + tb2.height, J([fb, tb2]));
      await tp.click('.rk-fab-b', { force: true });
      check('Riki: a press says she is not here yet, on the same screen', await tp.locator('#rkFabNote').isVisible() && /ריקי עוד לא כאן/.test(await text(tp, '#rkFabNote')) && tp.url() === h0 && await tp.getAttribute('.rk-fab-b', 'aria-expanded') === 'true');
      await tp.keyboard.press('Escape');
      check('Riki: Escape closes the note', await tp.locator('#rkFabNote').isHidden());
      await tp.click('.rk-fab-b', { force: true }); await tp.click('.blog h1');
      check('Riki: a press outside closes the note', await tp.locator('#rkFabNote').isHidden());
      await tp.click('#toc .toc-c >> nth=0');
      await tp.waitForFunction((c) => location.hash.indexOf('#/lesson/' + c + '/') === 0 && document.querySelector('#toc .toc-c.here[href^="#/lesson/' + c + '/"]'), ch1.id, { timeout: 8000 }).catch(() => {});
      check('contents: another chapter opens from it, with its own topics', new URL(tp.url()).hash.indexOf('#/lesson/' + ch1.id + '/') === 0 && await tp.locator('#toc').isVisible() && /here/.test(await tp.getAttribute('#toc .toc-c >> nth=0', 'class')) && await tp.locator('#toc .toc-tree > li.lvl-1').count() === ch1.lessons.length);
      /* a tall simulation is drawn smaller, whole */
      await tp.goto(BASE + '/maslul/' + lessonHash(ch2, ch2.lessons[1])); await tp.waitForSelector('.x-read .xsim', { timeout: 10000 }).catch(() => {});
      const sim = tp.locator('.x-read .xsim').first();
      if (await sim.count()) {
        await sim.scrollIntoViewIfNeeded(); await tp.waitForFunction(() => { const f = document.querySelector('.x-read .xsim.on iframe'); return f && parseFloat(f.style.height) > 0; }, null, { timeout: 10000 }).catch(() => {});
        const m = await sim.evaluate((el) => { const f = el.querySelector('iframe'), fr = el.querySelector('.xsim-frame').getBoundingClientRect(), r = f.getBoundingClientRect(); return { own: parseFloat(f.style.height), fr: [fr.width, fr.height], r: [r.width, r.height], col: el.clientWidth }; });
        check('a simulation takes a little over half the screen at most, drawn whole and smaller', m.own > 0 && m.fr[1] <= Math.max(900 * 0.56, m.own * 0.75) + 2 && Math.abs(m.r[1] - m.fr[1]) <= 3 && m.fr[0] <= m.col + 1, J(m));
      }
      check('the sides of the chapter: no errors', t.errors.length === 0, t.errors.join(' | '));
      await t.ctx.close();
      /* a laptop, 1280 wide: the two cards still stand at the sides, nothing wider than the screen */
      const tl = await open('/maslul/' + lessonHash(ch2, L1), { width: 1280, store: { 'etz7-state:solo': partway() } });
      await tl.page.waitForSelector('.chap .blog', { timeout: 10000 }).catch(() => {});
      check('1280 wide: both cards at the sides, the reading at least 560 wide, no sideways scroll', await tl.page.evaluate(() => { const g = document.getElementById('gl').getBoundingClientRect(), c = document.getElementById('toc').getBoundingClientRect(), b = document.querySelector('.chap .blog').getBoundingClientRect(), q = document.querySelector('#gl .gl-search').getBoundingClientRect(); return g.width > 240 && c.width > 240 && b.width >= 560 && b.left >= c.right && b.right <= g.left && q.left >= g.left && q.right <= g.right && document.documentElement.scrollWidth <= innerWidth + 1; }) && tl.errors.length === 0, tl.errors.join(' | '));
      await tl.ctx.close();
      /* a tablet, 1100 wide: no room at the sides, so both are drawers behind the one button at the top */
      const tw = await open('/maslul/' + lessonHash(ch2, L1), { width: 1100, store: { 'etz7-state:solo': partway() } });
      await tw.page.waitForSelector('.chap .blog', { timeout: 10000 }).catch(() => {});
      check('1100 wide: the sides are closed, one button at the top opens the contents', await tw.page.locator('#toc').isHidden() && await tw.page.locator('#gl').isHidden() && await tw.page.locator('.ptop [data-toc-toggle]').isVisible());
      await tw.page.setViewportSize({ width: 1300, height: 900 });
      await tw.page.waitForFunction(() => !document.getElementById('toc').hidden && !document.getElementById('gl').hidden, null, { timeout: 3000 }).catch(() => {});
      check('the window grows wide: the two cards take their places at the sides, the button goes', await tw.page.locator('#toc').isVisible() && await tw.page.locator('#gl').isVisible() && await tw.page.locator('.ptop [data-toc-toggle]').isHidden() && tw.errors.length === 0, tw.errors.join(' | '));
      await tw.ctx.close();
      const tm = await open('/maslul/' + lessonHash(ch2, L1), { width: 390, store: { 'etz7-state:solo': partway() } });
      await tm.page.waitForSelector('.chap .blog', { timeout: 10000 }).catch(() => {});
      check('on a phone: the contents and the glossary are closed at first, the reading has the screen', await tm.page.locator('#toc').isHidden() && await tm.page.locator('#gl').isHidden() && await tm.page.locator('.ptop [data-toc-toggle]').isVisible() && await tm.page.locator('.ptop #themeBtn').isVisible() && await tm.page.locator('.ptop [data-gl-toggle]').count() === 0);
      await tm.page.click('.ptop [data-toc-toggle]');
      check('on a phone: the contents open as a drawer over the reading', await tm.page.locator('#toc').isVisible() && await tm.page.locator('.toc-scrim').isVisible() && await tm.page.locator('#toc .toc-tree > li.lvl-1').count() === ch2.lessons.length && await tm.page.getAttribute('.ptop [data-toc-toggle]', 'aria-expanded') === 'true');
      await tm.page.click('#toc [data-toc-x]');
      check('on a phone: closed, and nothing wider than the screen', await tm.page.locator('#toc').isHidden() && await tm.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      await tm.page.click('.ptop [data-toc-toggle]'); await tm.page.click('#toc .toc-glb');
      check('on a phone: the glossary opens from a row in the contents, as a sheet, and the drawer closes', await tm.page.locator('#gl').isVisible() && await tm.page.locator('#toc').isHidden() && await tm.page.locator('#glBody .gl-card').count() === gp.terms.length);
      await tm.page.click('#gl [data-gl-x]');
      check('on a phone: the sheet closes by its own button', await tm.page.locator('#gl').isHidden() && tm.errors.length === 0, tm.errors.join(' | '));
      await tm.ctx.close();
    }
    if (SHOTS) { await gpg.locator('.x-read .xt[data-term]').first().click(); await gpg.waitForTimeout(1500); await gpg.screenshot({ path: join(SHOTS, 'glossary-1440.png') }); }
    await g.ctx.close();
    const gm = await open('/maslul/' + lessonHash(ch2, L1) + '/s2', { width: 390, store: { 'etz7-state:solo': partway() } });
    await gm.page.waitForSelector('.x-read .xt[data-term]', { timeout: 10000 }).catch(() => {});
    /* on a phone a tap on a word opens a small window above it, over lines already read, so the reading goes on under it
       (the user, 2026-12-21); the glossary sheet opens from the window, not at once */
    const gw = gm.page.locator('.x-read p .xt[data-term]').first(), gid = await gw.getAttribute('data-term'), gt = gp.terms.find((t) => t.id === gid);
    await gw.scrollIntoViewIfNeeded(); await gw.click(); await gm.page.waitForTimeout(700);
    const gtip = norm(await text(gm.page, '#xtTip'));
    check('on a phone: a tap on a word opens a small window with its name and short explanation, and the glossary stays closed', await gm.page.locator('#xtTip.pin').isVisible() && gtip.includes(gt.t) && gtip.includes(norm(gt.d).slice(0, 30)) && await gm.page.locator('#xtTip .xt-tip-a[data-gl="' + gid + '"]').count() === 1 && await gm.page.locator('#gl').isHidden(), gtip.slice(0, 120));
    check('on a phone: the small window stands above the word, inside the screen, and hides no line after it', await gm.page.evaluate((id) => { const t = document.getElementById('xtTip').getBoundingClientRect(), w = document.querySelector('.x-read .xt.tip').getBoundingClientRect(), bar = document.querySelector('.ptop').getBoundingClientRect(); return t.bottom <= w.top + 1 && t.top >= bar.bottom - 1 && t.left >= 0 && t.right <= innerWidth && t.width <= 340; }, gid), J(await gm.page.evaluate(() => { const t = document.getElementById('xtTip').getBoundingClientRect(), w = document.querySelector('.x-read .xt.tip'); return [t.top, t.bottom, w && w.getBoundingClientRect().top]; })));
    await gw.click();
    check('on a phone: a second tap on the word closes the small window', await gm.page.locator('#xtTip').isHidden() && await gw.getAttribute('aria-describedby') === null);
    await gw.click(); await gm.page.click('#xtTip .xt-tip-a');
    await gm.page.waitForSelector('#gl .gl-card.hit', { timeout: 5000 }).catch(() => {});
    check('on a phone: the window leads to the word in the glossary', await gm.page.locator('#gl').isVisible() && await gm.page.getAttribute('#gl .gl-card.hit', 'data-gl-id') === gid && await gm.page.locator('#xtTip').isHidden());
    check('glossary on a phone: a sheet from below, over a dimmed page', await gm.page.evaluate(() => { const r = document.getElementById('gl').getBoundingClientRect(); return Math.round(r.bottom) === innerHeight && r.width === innerWidth && r.top > 80; }) && await gm.page.locator('.gl-scrim').isVisible());
    if (SHOTS) await gm.page.screenshot({ path: join(SHOTS, 'glossary-390.png') });
    await gm.page.click('.gl-scrim', { position: { x: 20, y: 20 } });
    check('glossary on a phone: a tap outside closes it', await gm.page.locator('#gl').isHidden());
    check('glossary on a phone: no sideways scroll, no errors', await gm.page.evaluate(() => document.documentElement.scrollWidth <= innerWidth) && gm.errors.length === 0, gm.errors.join(' | '));
    await gm.ctx.close();
  }
  const bad = await open('/maslul/#/lesson/ap02/L99');
  await bad.page.waitForTimeout(300);
  check('a topic that does not exist goes to the course home', new URL(bad.page.url()).hash === '#/course/apollo');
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
  check('the words of a practice exam: "מבחן תרגול", "תוצאה", never "ציון"', noGrade(d + d2 + o) && /תוצאה/.test(o));
  check('its result says it is for practice only', norm(d + d2).includes(NOTE));
  check('"לפרק הבא" opens the next chapter where it goes on', await href(p, '.done-a .btn.ok') === lessonHash(ch2, ch2.lessons[2]) && await href(p, '.done-a .link') === '#/lesson/' + ch1.id + '/sum');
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
  /* "סטריק" (#/practice) is a screen of the campus: the streak, what waits today and what the practice holds of each course.
     The session itself is a focused screen (#/practice/go, #/practice/more); tools/e2e_campus.mjs checks the screen in full */
  const z = await open('/maslul/#/practice', { note: LEARNER });
  check('before any lesson: the streak starts after the first lesson, with the way to it', /מתחיל אחרי השיעור הראשון/.test(await text(z.page, '.stk-now')) && await z.page.getAttribute('.stk-now', 'data-k') === 'new' && await href(z.page, '.stk-now .btn') === lessonHash(ch1, ch1.lessons[0]), await text(z.page, '.stk-now'));
  await z.ctx.close();
  /* the video "למה חמש דקות ביום?": on top the first time, in "how it works" once played or put aside */
  {
    const w = await open('/maslul/#/practice', { note: LEARNER }), q = w.page;
    const src = await q.getAttribute('.card.why video source', 'src').catch(() => null);
    check('first visit: the video on why the practice works waits on top of the streak', await q.locator('.hello + .card.why video').count() === 1 && src === 'media/streak-why.mp4', src);
    const vr = await q.request.get(BASE + '/maslul/' + src).catch(() => null), pr = await q.request.get(BASE + '/maslul/media/streak-why-poster.jpg').catch(() => null);
    check('the video and its poster are files of the site', vr && vr.ok() && (await vr.body()).length > 1e6 && pr && pr.ok());
    await q.click('[data-why="ok"]');
    check('"הבנתי" puts it aside: no card, the video in "how it works", kept on this browser', !(await q.locator('.card.why').count()) && await q.locator('details.how [data-why-v] video').count() === 1 && !!(await q.evaluate(() => localStorage.getItem('campus:streak:why'))));
    await q.reload(); await q.waitForSelector('.stk-now');
    check('the next visit: no card on top', !(await q.locator('.card.why').count()) && await q.locator('details.how [data-why-v]').count() === 1);
    await w.ctx.close();
    const x = await open('/maslul/#/sys/practice', { store: { 'campus:streak:why': '1797835000000' } });
    await x.page.waitForSelector('.rv-how', { timeout: 8000 }).catch(() => {});
    check('the in-person daily practice shares it: seen once, it waits only in "how it works"', !(await x.page.locator('.card.why').count()) && await x.page.locator('.rv-how [data-why-v]').count() === 1);
    await x.ctx.close();
    const y = await open('/maslul/#/sys/practice'), yq = y.page;
    await yq.waitForSelector('.rv-how', { timeout: 8000 }).catch(() => {});
    check('first visit of the in-person daily practice: the video on top', await yq.locator('.col-main > .card.why:first-child video').count() === 1);
    await y.ctx.close();
  }
  const z2 = await open('/maslul/#/practice/go', { note: LEARNER });
  await z2.page.waitForSelector('.stk-now', { timeout: 5000 }).catch(() => {});
  check('a session with nothing to ask goes back to the streak screen', new URL(z2.page.url()).hash === '#/practice' && await z2.page.locator('.stk-now').count() === 1, z2.page.url());
  await z2.ctx.close();

  const other = { 'se0-r-1': { due: NOW.getTime() - DAY, topic: 'se0', seeded: NOW.getTime() - 2 * DAY } };
  const v = await open('/maslul/#/practice', { store: { 'etz7-state:solo': partway({ extra: other }) } });
  const p = v.page;
  const n = 12;
  check('questions wait: the streak screen says how many, and starts the session', await p.getAttribute('.stk-now', 'data-k') === 'due' && (await text(p, '.stk-now')).includes(n + ' שאלות מחכות') && await href(p, '.stk-now .btn') === '#/practice/go' && /3 ימים ברצף/.test(await text(p, '.stk-c')), await text(p, '.stk-now'));
  await p.click('.stk-now .btn');
  await p.waitForSelector('.q-t', { timeout: 10000 }).catch(() => {});
  check('the session is a focused screen: its close button goes back to the streak, and there is no navigation', new URL(p.url()).hash === '#/practice/go' && await href(p, '.ptop a.iconbtn') === '#/practice' && !(await p.locator('.tabbar, .cbar, #sideNav').count()), p.url());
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
  await p.goto(BASE + '/maslul/#/practice'); await p.waitForSelector('.stk-now', { timeout: 5000 }).catch(() => {});
  check('the streak screen again today: "הושלמה", with five more on request', await p.getAttribute('.stk-now', 'data-k') === 'done' && /החזרה של היום הושלמה/.test(await text(p, '.stk-now')) && await href(p, '.stk-now .btn') === '#/practice/more' && /4 ימים ברצף/.test(await text(p, '.stk-c')), await text(p, '.stk-now'));
  await p.click('.stk-now .btn');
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
  await v.page.click('#sideNav [data-theme-set="light"]');
  const s = await v.page.evaluate(() => [document.documentElement.getAttribute('data-theme'), localStorage.getItem('campus:theme')]);
  check('the day / night choice turns the page to day and keeps it for the whole site', s[0] === 'light' && s[1] === 'light', s.join(' '));
  await v.page.goto(BASE + '/maslul/'); await v.page.waitForTimeout(200);
  check('the choice holds on the next page', await v.page.evaluate(() => document.documentElement.getAttribute('data-theme')) === 'light');
  await v.page.setViewportSize({ width: 1000, height: 800 });
  await v.page.waitForTimeout(150);
  check('a narrow side bar: icons only, with one button for day and night in place of the two', await v.page.locator('#sideNav .seg').isHidden() && await v.page.locator('#themeBtn').isVisible() && await v.page.locator('#sideNav .nav-i span').first().isHidden());
  await v.page.click('#themeBtn');
  check('that button turns it back to night', await v.page.evaluate(() => document.documentElement.getAttribute('data-theme')) === 'dark');
  await v.ctx.close();
}

/* ---------- 8b. the look: colours, sky and font that each learner picks (settings) ---------- */
console.log('8b. the look');
{
  const root = (q) => q.evaluate(() => { const r = document.documentElement, c = getComputedStyle(r); return { look: r.getAttribute('data-look'), font: r.getAttribute('data-font'), pri: c.getPropertyValue('--m-pri').trim(),
    bg: getComputedStyle(document.body).backgroundColor, face: getComputedStyle(document.body).fontFamily.split(',')[0].replace(/"/g, ''), bar: document.querySelector('meta[name="theme-color"]').content, kept: localStorage.getItem('campus:look') }; });
  const { looks: LOOKS, skies: SKIES, worlds: WORLDS } = JSON.parse(await readFile(join(here, 'engine/looks.json'), 'utf8')), green = LOOKS.find((l) => l.id === 'green');
  const v = await open('/maslul/#/settings', { scheme: 'light' }), p = v.page;
  const a = await root(p);
  check('nobody picked: the campus as it is, and nothing is kept', !a.look && !a.font && a.kept === null && a.face === 'Rubik', JSON.stringify(a));
  const tiles = await p.locator('#mylook [data-pick^="c:"]').evaluateAll((b) => b.map((x) => [x.getAttribute('data-pick').slice(2), x.innerText.trim(), x.getAttribute('aria-pressed')]));
  check('the settings offer every look by name, the campus\' own first and marked', tiles.length === LOOKS.length + 1 && tiles[0][0] === 'campus' && tiles[0][2] === 'true' && LOOKS.every((l, i) => tiles[i + 1][0] === l.id && tiles[i + 1][1] === l.n && tiles[i + 1][2] === 'false'), JSON.stringify(tiles));
  check('each sample is in its own colours', new Set(await p.locator('#mylook .lk-s .a').evaluateAll((e) => e.map((x) => getComputedStyle(x).backgroundColor))).size === tiles.length);
  await p.evaluate(() => { window.__h1 = document.querySelector('#main h1'); });
  await p.click('[data-pick="c:green"]');
  const b = await root(p);
  check('a press on a look: the colours change at once, the browser\'s bar with them', b.look === 'green' && b.pri === green.day.pri && b.bar === green.day.bg && b.bg !== a.bg, JSON.stringify(b));
  check('the screen itself is not drawn again', await p.evaluate(() => window.__h1 === document.querySelector('#main h1')));
  check('it is kept as one JSON value, the kind the account sync carries', JSON.parse(b.kept).c === 'green', b.kept);
  check('the mark moves to the look that was picked', await p.locator('[data-pick^="c:"][aria-pressed="true"]').evaluateAll((e) => e.map((x) => x.getAttribute('data-pick')).join()) === 'c:green');
  check('no picture to pick: the picture of a course is fixed', await p.locator('#mylook [data-pick^="p:"]').count() === 0);
  await p.click('[data-pick="f:heebo"]');
  const c = await root(p);
  check('the font changes on the whole site, from the site\'s own files', c.font === 'heebo' && c.face === 'Heebo' && c.look === 'green' && await p.evaluate(() => document.fonts.load('700 20px Heebo', 'א').then((f) => f.length > 0)), JSON.stringify(c));
  await p.click('#sideNav [data-theme-set="dark"]');
  const d = await root(p);
  check('at night: the same look in its night colours', d.look === 'green' && d.pri === green.night.pri && d.bar === green.night.bg, JSON.stringify(d));
  await p.goto(BASE + '/maslul/#/'); await p.reload({ waitUntil: 'commit' });
  await p.waitForFunction(() => document.body);
  check('the next visit opens in the look, before anything is drawn', await p.evaluate(() => [document.documentElement.getAttribute('data-look'), document.documentElement.getAttribute('data-font')].join()) === 'green,heebo');
  /* the picture of a course is its own, on its card and on the "continue" card: nobody picks another (the user, 2026-12-22) */
  const own1 = await p.waitForFunction(() => { const i = document.querySelector('.hero img.hero-art'); return i && i.complete && i.naturalWidth > 0 && i.getAttribute('src'); }, null, { timeout: 5000 }).then((h) => h.jsonValue(), () => '');
  check('the "continue" card shows the photograph of its course, the same one as the course\'s card', /covers\/[\w-]+\.webp(\?|$)/.test(own1) && own1 === await p.locator('#myCourses .cc-art').first().getAttribute('src'), own1);
  check('the logo is the same for everybody, whatever colours were picked', await p.evaluate(() => { const l = document.querySelector('#sideNav .brand .logo-word'), c = l && l.querySelector('circle'); return !!l && l.getAttribute('aria-label') === 'קמפוס חלל' && l.getBoundingClientRect().height > 30 && getComputedStyle(c).fill === 'rgb(255, 178, 26)'; }));
  await p.evaluate(() => { localStorage.setItem('campus:look', JSON.stringify({ c: 'pink' })); location.hash = '#/me'; });
  await p.waitForFunction(() => document.documentElement.getAttribute('data-look') === 'pink', null, { timeout: 3000 }).catch(() => {});
  const e = await root(p);
  check('a look that arrives from another device shows on the next change of screen', e.look === 'pink' && !e.font, JSON.stringify(e));
  await p.evaluate(() => { location.hash = '#/settings'; }); await p.waitForSelector('[data-pick-any]');
  await p.click('[data-pick-any]');
  const f = await root(p);
  const any = JSON.parse(f.kept);
  check('"surprise": other colours and a sky, never the ones that are on, and the font stays', any.c !== 'pink' && SKIES.some((x) => x.id === any.b) && any.f === 'rubik', f.kept);
  await p.waitForFunction((k) => document.documentElement.getAttribute('data-sky') === k, any.b, { timeout: 4000 }).catch(() => {});
  check('and they show', await p.evaluate(() => (document.documentElement.getAttribute('data-look') || 'campus') + ' ' + document.documentElement.getAttribute('data-sky')) === any.c + ' ' + any.b);
  await p.click('[data-pick="w:campus"]');
  await p.waitForFunction(() => !document.documentElement.hasAttribute('data-sky'), null, { timeout: 4000 }).catch(() => {});
  const own = await root(p);
  check('and back to the campus as it was, in one press', own.look === null && own.bg === 'rgb(10, 15, 38)' && !('p' in JSON.parse(own.kept)), JSON.stringify(own));
  /* the worlds: colours and a sky together, with their own day or night */
  const sky = (q) => q.evaluate(() => { const c = getComputedStyle(document.body, '::before'); return { on: document.documentElement.getAttribute('data-sky'), t: document.documentElement.getAttribute('data-theme'), img: (c.backgroundImage.match(/sky\/([\w-]+)\.webp/) || [])[1] || '', box: c.position, blend: c.backgroundBlendMode }; });
  check('the settings offer every world and every sky by name', JSON.stringify(await p.locator('#mylook [data-pick^="w:"] b').allInnerTexts()) === JSON.stringify(WORLDS.map((x) => x.n)) && JSON.stringify(await p.locator('#mylook [data-pick^="b:"] b').allInnerTexts()) === JSON.stringify(['חלק'].concat(SKIES.map((x) => x.n))));
  for (const x of WORLDS.filter((o) => o.t)) {
    await p.click(`[data-pick="w:${x.id}"]`);
    await p.waitForFunction((k) => document.documentElement.getAttribute('data-sky') === k, x.b, { timeout: 4000 }).catch(() => {});
    const s = await sky(p), k = JSON.parse((await root(p)).kept);
    check(`the world "${x.n}": its colours, sky and ${x.t === 'light' ? 'day' : 'night'}, and it is marked`, k.c === x.c && k.b === x.b && s.t === x.t && s.img === x.b + (x.t === 'light' ? '-dw' : '-nw') && s.box === 'fixed' && s.blend === (x.t === 'light' ? 'multiply' : 'screen') &&
      await p.locator('[data-pick][aria-pressed="true"]').evaluateAll((e) => e.map((b) => b.getAttribute('data-pick')).sort().join()) === ['b:' + x.b, 'c:' + x.c, 'f:rubik', 'w:' + x.id].sort().join(), JSON.stringify([k, s]));
  }
  await p.click('[data-pick="b:earth"]');
  await p.waitForFunction(() => document.documentElement.getAttribute('data-sky') === 'earth', null, { timeout: 4000 }).catch(() => {});
  check('a sky alone: the colours stay, and no world is marked', JSON.parse((await root(p)).kept).c === 'navy' && await p.locator('[data-pick^="w:"][aria-pressed="true"]').count() === 0);
  check('no errors, nothing from outside', !v.errors.length && !v.outside.length, v.errors.concat(v.outside).join(' | '));
  await v.ctx.close();
  /* words that stand on the sky itself, with no surface behind them, have the soft edge that keeps them readable (app.css, "the sky") */
  const bare = (q) => q.evaluate(() => { const out = new Set(), t = document.createTreeWalker(document.getElementById('app'), NodeFilter.SHOW_TEXT); let n;
    while ((n = t.nextNode())) { const e = n.parentElement, c = getComputedStyle(e); if (!n.data.trim() || c.visibility === 'hidden' || !e.getClientRects().length || c.textShadow !== 'none') continue;
      let x = e; for (; x && x !== document.body; x = x.parentElement) { const s = getComputedStyle(x), m = s.backgroundColor.match(/[\d.]+/g) || []; if (x.tagName === 'svg' || s.backgroundImage !== 'none' || m.length < 4 || +m[3] > .5) break; }
      if (x === document.body) out.add(e.tagName.toLowerCase() + '.' + e.className + ' "' + n.data.trim().slice(0, 30) + '"'); }
    return [...out]; });
  for (const width of [1280, 390]) {
    const o = await open('/maslul/', { width, scheme: 'dark', store: { 'campus:look': '{"c":"night","b":"stars","f":"rubik","p":"saturn"}', 'etz7-state:solo': partway(), 'campus-acct': JSON.stringify({ n: 'נועה', r: true, c: 1, s: 1, a: 1 }) } }), q = o.page, lost = [];
    check(`${width}: the sky opens with the page, in the shape of the screen`, (await sky(q)).img === (width > 800 ? 'stars-nw' : 'stars-nt'), JSON.stringify(await sky(q)));
    for (const h of ['#/', '#/practice', '#/me', '#/settings', '#/course/apollo', '#/contact', '#/request-course', '#/in-person', '#/manage', '#/sys', '#/sys/me', '#/sys/practice', '#/sys/schedule', '#/sys/staff']) {
      await q.evaluate((x) => { location.hash = x; }, h); await q.waitForTimeout(160);
      for (const b of await bare(q)) lost.push(h + ' ' + b);
    }
    check(`${width}: every word on the sky itself has its edge`, !lost.length, lost.slice(0, 6).join(' | '));
    await q.evaluate((x) => { location.hash = x; }, '#/lesson/' + ch1.id + '/open'); await q.waitForSelector('body.in-player', { timeout: 5000 }).catch(() => {});
    check(`${width}: a lesson stays plain`, (await sky(q)).img === '' && await q.locator('#sideNav').count() === 0, JSON.stringify(await sky(q)));
    await o.ctx.close();
  }
  const w = await open('/maslul/#/sys/settings', { width: 390, scheme: 'dark', store: { 'campus:look': '{"c":"nosuch","f":"google","p":"moon"}' } });
  const g = await root(w.page);
  check('a look that no longer exists: the campus\' own colours, the rest as picked', g.look === null && g.font === 'google', JSON.stringify(g));
  check('on a phone, in the in-person system: the same settings, nothing scrolls sideways', await w.page.locator('#mylook [data-pick]').count() === WORLDS.length + LOOKS.length + 1 + SKIES.length + 1 + 4 && await sideways(w.page) <= 0);
  if (SHOTS) await w.page.screenshot({ path: join(SHOTS, 'look-390.png'), fullPage: true });
  await w.ctx.close();
}

/* ---------- 9. on a phone ---------- */
console.log('9. on a phone');
for (const scheme of ['dark', 'light']) {
  const h = await open('/maslul/', { width: 390, scheme, store: { 'etz7-state:solo': partway() } });
  const hp = h.page;
  const bar = await hp.evaluate(() => { const t = document.querySelector('.tabbar'), r = t.getBoundingClientRect(); return { pos: getComputedStyle(t).position, bottom: Math.round(r.bottom), h: innerHeight, tabs: [...t.querySelectorAll('.tab')].map((x) => x.getAttribute('href')) }; });
  check(scheme + ': the tab bar at the bottom: my courses, the streak, the personal area', bar.pos === 'fixed' && bar.bottom === bar.h && JSON.stringify(bar.tabs) === JSON.stringify(['#/', '#/practice', '#/me']), JSON.stringify(bar));
  check(scheme + ': the user button at the top, with the gear of the settings attached to it', await href(hp, '.cbar .upill .av') === '#/me' && await href(hp, '.cbar .upill a.uset') === '#/settings' && await hp.locator('.cbar .upill a.uset').isVisible());
  check(scheme + ': the practice tab shows what waits', /\d+/.test(await text(hp, '.tabbar .tab[href="#/practice"] .badge')));
  check(scheme + ': the hook is the first thing under the greeting', await hp.evaluate(() => { const k = document.querySelector('.hook'); return !!k && k.getBoundingClientRect().top < 260; }));
  const brand = await hp.evaluate(() => { const l = document.querySelector('.cbrand .logo-word'), r = l && l.getBoundingClientRect(), n = document.querySelector('.cbar .upill').getBoundingClientRect(); return !!r && r.height > 24 && r.width > 70 && r.left > n.right; });
  check(scheme + ': the logo of the campus is in the top bar, clear of the buttons', brand);
  check(scheme + ': the three emblems stand beside the greeting, on one line with it and clear of it', await hp.evaluate(() => { const e = document.querySelector('.hello.home .emblems'), r = e.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(document.querySelector('.hello.home h1')); const t = g.getBoundingClientRect(); return e.querySelectorAll('img[alt]').length === 3 && [...e.querySelectorAll('img')].every((i) => i.complete && i.naturalWidth) && r.right < t.left && r.top < t.bottom && r.bottom > t.top; }));
  if (SHOTS) await hp.screenshot({ path: join(SHOTS, 'home-390-' + scheme + '.png'), fullPage: true });
  await h.ctx.close();
  const v = await open('/maslul/#/course/apollo', { width: 390, scheme, store: { 'etz7-state:solo': partway() } });
  const p = v.page;
  const vs = await p.locator('.wh-list a.wh-i').evaluateAll((a) => a.map((e) => ({ id: e.getAttribute('data-ch'), c: e.className, h: e.getAttribute('href') })));
  check(scheme + ': the wheel of the chapters: every chapter of the course, in order', JSON.stringify(vs.map((x) => x.id)) === JSON.stringify(C.parts.flatMap((P) => P.ids)), JSON.stringify(vs));
  check(scheme + ': the chapter "now" is a link straight to where it goes on, in the window of the wheel', vs[1] && /\bnow\b/.test(vs[1].c) && /\bon\b/.test(vs[1].c) && vs[1].h === lessonHash(ch2, ch2.lessons[2]) && /המיקום שלך/.test(await text(p, '.wh-i.now')) && await p.locator('.wh-i.now').isVisible(), JSON.stringify(vs[1]));
  check(scheme + ': the side bar of the computer is hidden, and leaves no room', !(await p.locator('#sideNav').isVisible()) && await p.evaluate(() => getComputedStyle(document.getElementById('app')).paddingInlineStart) === '0px');
  check(scheme + ': no buttons of parts, no card of the computer', await p.locator('.ptabs, .parts').count() === 0 && !(await p.locator('.wh-det').isVisible()));
  const box = await p.evaluate(() => { const b = document.querySelector('.wh-list'), r = b.getBoundingClientRect(); return { scroller: b.scrollHeight > b.clientHeight + 200, inView: r.bottom <= innerHeight, over: getComputedStyle(b).overscrollBehaviorY, snap: getComputedStyle(b).scrollSnapType }; });
  check(scheme + ': the chapters turn inside their own box (it does not pull the page), with a stop at every chapter', box.scroller && box.over === 'contain' && /y/.test(box.snap) && /mandatory/.test(box.snap), JSON.stringify(box));
  await p.evaluate(async (id) => { const b = document.querySelector('.wh-list'), el = document.querySelector('.wh-i[data-ch="' + id + '"]'); b.dispatchEvent(new Event('touchstart')); b.scrollTop = el.parentNode.offsetTop + el.parentNode.offsetHeight / 2 - b.clientHeight / 2; await new Promise((r) => setTimeout(r, 300)); }, C.parts[1].ids[0]);
  check(scheme + ': turned by the finger: the chapter in the window, its part on top, and it ticks', await p.getAttribute('.wh-i.on', 'data-ch') === C.parts[1].ids[0] && await text(p, '[data-wh-part]') === C.parts[1].n.replace(' · ', ': ') && await p.evaluate(() => window.CampusFx.log.includes('tick')));
  check(scheme + ': the rows of the path fit the screen', await sideways(p) <= 0);
  check(scheme + ': no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'course-390-' + scheme + '.png'), fullPage: true });
  await v.ctx.close();
  const l = await open('/maslul/' + lessonHash(ch2, ch2.lessons[2]), { width: 390, scheme, store: { 'etz7-state:solo': partway() } });
  await l.page.waitForSelector('.chap .blog', { timeout: 10000 }).catch(() => {});
  check(scheme + ': a topic on a phone: the axis of the stages fits, and says where the learner is', await sideways(l.page) <= 0 && /שלב 4 מתוך/.test(await text(l.page, '.stg-now')) && await l.page.locator('.stg-i').count() === ch2.lessons.length + 2);
  check(scheme + ': a topic on a phone: the quiz after the reading, the way on at the foot', await l.page.evaluate(() => document.getElementById('bqh').getBoundingClientRect().top > document.querySelector('.x-read').getBoundingClientRect().top) && await href(l.page, '.chap-nav .btn.pri') === lessonHash(ch2, ch2.lessons[3]));
  if (SHOTS) await l.page.screenshot({ path: join(SHOTS, 'lesson-390-' + scheme + '.png') });
  await l.ctx.close();
}

/* ---------- 9b. on an iPhone: the tab bar of the system ---------- */
console.log('9b. on an iPhone');
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.3 Mobile/15E148 Safari/604.1';
for (const scheme of ['dark', 'light']) {
  const h = await open('/maslul/', { width: 390, scheme, ua: IPHONE, motion: 'no-preference', note: { n: 'נועה', r: 1, a: 1, ib: 2 }, store: { 'etz7-state:solo': partway() } });
  const p = h.page, cdp = await h.ctx.newCDPSession(p);
  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 59, bottom: 34 } }).catch(() => {});
  const shot = async (n) => { if (SHOTS) await p.screenshot({ path: join(SHOTS, 'iphone-' + scheme + '-' + n + '.png') }); };
  const bar = () => p.evaluate(() => { const q = (s) => document.querySelector(s), b = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: r.height }; };
    return { bar: b(q('.tabbar')), lens: q('.tab-lens').hidden ? null : b(q('.tab-lens')), on: q('.tabbar .tab.on') && b(q('.tabbar .tab.on')), tabs: [...document.querySelectorAll('.tabbar .tab')].map((t) => ({ ...b(t), href: t.getAttribute('href'), cut: t.scrollWidth > t.clientWidth + 1 })), fab: q('.rk-fab-b') && b(q('.rk-fab-b')), H: innerHeight, W: innerWidth, hash: location.hash || '#/' }; });
  const under = (x) => x.lens && x.on && Math.abs(x.lens.l - x.on.l) < 1.5 && Math.abs(x.lens.w - x.on.w) < 1.5;
  let x = await bar(); await shot('home');
  check(scheme + ': the bar floats: space at its sides and below it', x.bar.l >= 10 && x.W - x.bar.r >= 10 && x.H - x.bar.b >= 10 && x.H - x.bar.b < 30, JSON.stringify(x.bar));
  check(scheme + ': the lens is under the open tab, every tab is a finger wide and no name is cut', under(x) && x.tabs.length === 4 && x.tabs.every((t) => t.w >= 44 && t.h >= 44 && !t.cut), JSON.stringify(x));
  check(scheme + ': Riki stands above the bar', x.fab && x.fab.b <= x.bar.t - 4);
  const touch = (type, X, Y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: X, y: Y }] });
  const mid = (i) => (x.tabs[i].l + x.tabs[i].r) / 2, y = (x.bar.t + x.bar.b) / 2;
  await touch('touchStart', mid(1), y); await touch('touchEnd'); await p.waitForFunction(() => location.hash === '#/practice', null, { timeout: 3000 }).catch(() => {});
  const early = await bar(); await p.waitForTimeout(900); let z = await bar();
  check(scheme + ': a press opens the tab, and the lens travels to it', z.hash === '#/practice' && under(z) && Math.abs(early.lens.l - z.lens.l) > 2, JSON.stringify([early.lens, z.lens, z.on]));
  await touch('touchStart', mid(1), y); for (let k = 1; k <= 8; k++) { await touch('touchMove', mid(1) + (mid(3) - mid(1)) * k / 8 + 6, y); await p.waitForTimeout(16); }
  await p.waitForTimeout(350); z = await bar(); await shot('drag');
  check(scheme + ': the lens follows a finger that slides along the bar, and nothing opens yet', z.hash === '#/practice' && Math.abs((z.lens.l + z.lens.r) / 2 - mid(3) - 6) < 8, JSON.stringify(z.lens));
  await touch('touchMove', mid(2), y); await touch('touchEnd'); await p.waitForTimeout(1000); z = await bar();
  check(scheme + ': the tab under the finger opens when it lifts', z.hash === '#/me' && under(z), z.hash);
  await touch('touchStart', mid(2), y); await touch('touchMove', mid(1), y); await touch('touchMove', mid(1), y - 200); await touch('touchEnd'); await p.waitForTimeout(1000); z = await bar();
  check(scheme + ': a finger that leaves the bar opens nothing, and the lens goes back', z.hash === '#/me' && under(z) && await p.locator('.tabbar.press, .tabbar[data-hold]').count() === 0, z.hash);
  await touch('touchStart', mid(2), y); await touch('touchEnd'); await p.waitForTimeout(900); z = await bar();
  check(scheme + ': a press on the open tab leaves everything in place', z.hash === '#/me' && under(z) && await p.locator('.tabbar.press, .tabbar[data-hold]').count() === 0);
  await p.evaluate(() => scrollTo(0, 1e6)); await p.waitForTimeout(200); await shot('end');
  check(scheme + ': the end of the page clears the bar', await p.evaluate(() => { const m = document.getElementById('main'); return m.lastElementChild.getBoundingClientRect().bottom <= document.querySelector('.tabbar').getBoundingClientRect().top; }));
  check(scheme + ': nothing scrolls sideways, no errors', await sideways(p) <= 0 && !h.errors.length, h.errors.join(' | '));
  await h.ctx.close();
}
{
  const s = await open('/maslul/#/sys', { width: 320, ua: IPHONE }), a = await open('/maslul/', { width: 390 });
  check('the system on a small iPhone: five tabs, no name is cut, nothing scrolls sideways', await s.page.$$eval('.tabbar .tab', (t) => t.length === 5 && t.every((x) => x.scrollWidth <= x.clientWidth + 1)) && await sideways(s.page) <= 0);
  if (SHOTS) await s.page.screenshot({ path: join(SHOTS, 'iphone-system-320.png') });
  check('another phone keeps the ordinary bar', await a.page.locator('.tab-lens').count() === 0 && await a.page.evaluate(() => Math.round(document.querySelector('.tabbar').getBoundingClientRect().bottom) === innerHeight));
  await s.ctx.close(); await a.ctx.close();
}

/* ---------- 10. the in-person system (#/sys): "a campus of one course" in the same screens ---------- */
console.log('10. the in-person system');
{
  const T = Math.floor((NOW.getTime() + 2 * 36e5) / DAY);          /* the day number of the chapter pages (Israel is UTC+2 in December) */
  const J = JSON.stringify;
  /* the record of the in-person system, as its chapter pages keep it: chapter 1 read, its four topics passed and its exam
     passed; chapter 2: two topics passed, the third half read; a practice day on Thursday and on Sunday (Friday and
     Saturday never break the streak), so the streak is 2 */
  function sysRec({ practiced = false, extra = {} } = {}) {
    const o = {}, r1 = {}, d1 = {}, r2 = {};
    ch1.lessons.forEach((L, i) => { for (let j = 1; j <= L.steps; j++) r1['t' + (i + 1) + '-s' + j] = 1; d1['t' + (i + 1)] = 1; o['campus:apollo-01:quiz:t' + (i + 1)] = '0.875'; });
    o['campus:apollo-01:read'] = J(r1); o['campus:apollo-01:done'] = J(d1);
    o['campus:apollo-01:exam'] = J({ score: 0.85, best: 0.85, passed: true, day: T - 3 });
    ch2.lessons.slice(0, 2).forEach((L, i) => { for (let j = 1; j <= L.steps; j++) r2['t' + (i + 1) + '-s' + j] = 1; });
    r2['t3-s1'] = 1;
    o['campus:apollo-02:read'] = J(r2); o['campus:apollo-02:done'] = J({ t1: 1, t2: 1 });
    o['campus:course:apollo:last'] = J({ chapter: 'apollo-02', t: NOW.getTime() - DAY });
    const days = { [T - 1]: 1, [T - 4]: 1 };
    if (practiced) days[T] = 1;
    o['campus:course:apollo:srs'] = J({ v: 1, atoms: { x1: { lvl: 1, learned: T - 6, due: T - 1, last: T - 3, fails: 0, seen: 2 } }, days, log: [] });
    return Object.assign(o, extra);
  }
  const EV = (min, dur, title, location) => ({ title, location, start: new Date(NOW.getTime() + min * 6e4).toISOString(), end: new Date(NOW.getTime() + (min + dur) * 6e4).toISOString() });
  const CAL = { ok: true, source: 'calendar', events: [EV(-30, 75, 'מסלולי לוויינים (פרק 2)', 'כיתה 3'), EV(60, 60, 'תרגול בקבוצות', 'כיתה 3'), EV(50, 10, 'הפסקה', ''), EV(-20, 30, 'מפגש סגל', '', true)] };
  CAL.events[3].staff = true;
  const OPEN = { enrolled: true, state: 'open', window: { from: '07:30', until: '11:00' }, mark: null };
  const IN = { n: 'נועה', r: 1, c: true, t: true, k: true }, ADMIN = { n: 'יעל', r: 1, a: true, s: true, c: true };
  async function sys(path, o = {}) {
    const v = await open(path, { note: o.note || IN, att: o.att === undefined ? OPEN : o.att, cal: o.cal === undefined ? CAL : o.cal, width: o.width, scheme: o.scheme,
      store: Object.assign({ 'etz7-state:solo': partway() }, o.store || sysRec(o.rec)), session: o.session || {} });
    await v.page.waitForTimeout(300);
    return v;
  }

  /* the way in: the system is #/sys of the site; the address of the previous system (/apollo-system/) stays that version (part 1) */
  const w = await sys('/maslul/#/sys');
  const nav = await w.page.$$eval('#sideNav .nav-g', (g) => g.map((x) => x.getAttribute('aria-label') + ':' + [...x.querySelectorAll('.nav-i')].map((a) => a.getAttribute('href')).join(',')));
  check('the side bar of a trainee: learning (home, the path, the practice, Riki, me) and the course (schedule, attendance); no management', J(nav) === J(['לימוד:#/sys,#/sys/course,#/sys/practice,#/sys/riki,#/sys/me', 'מהלך הקורס:#/sys/schedule,#/sys/checkin']) && await href(w.page, '#sideNav > .nav-i') === '#/', J(nav));
  check('the side bar marks the home of the system, and the practice waits', await href(w.page, '#sideNav .nav-i.on') === '#/sys' && await w.page.locator('#sideNav .nav-i[href="#/sys/practice"] .badge.dot').count() === 1);
  await w.ctx.close();
  for (const [note, want, who] of [[ADMIN, ['#/sys/staff/today', '#/sys/staff/requests', '#/sys/staff/team', '#/sys/staff/users', '#/sys/admin'], 'an admin'],
    [{ n: 'רון', r: 1, s: true, c: true }, ['#/sys/staff/today', '#/sys/admin/course'], 'a commander'],
    [{ n: 'אורי', r: 1, s: true, l: true, c: true }, ['#/sys/staff/today', '#/sys/staff/requests', '#/sys/staff/team', '#/sys/admin/course'], 'a senior commander']]) {
    const a = await sys('/maslul/#/sys/schedule', { note });
    const g = await a.page.$$eval('#sideNav .nav-g[aria-label="ניהול הקורס"] .nav-i', (x) => x.map((e) => e.getAttribute('href')));
    check(who + ': "ניהול הקורס" in the side bar, by what the role may do', J(g) === J(want) && !(await a.page.locator('#sideNav .nav-i[href="#/sys/checkin"]').count()), J(g));
    check(who + ': the schedule is marked', await href(a.page, '#sideNav .nav-i.on') === '#/sys/schedule');
    await a.ctx.close();
  }
  const via = await open('/maslul/#/in-person', { note: IN });
  check('the in-person courses of the campus open the system here', await href(via.page, '.row-cc') === '#/sys');
  await via.ctx.close();

  /* someone outside the course */
  const g = await sys('/maslul/#/sys', { note: LEARNER, att: null });
  check('outside the course: what the system is, and the way to ask to join', /פתוחה לחניכי הקורס ולסגל/.test(await text(g.page, '.empty h1')) && await href(g.page, '.empty .btn') === '../account/index.html');
  check('outside the course: no schedule, attendance or progress of the course is asked or shown', !g.asked.some((x) => /apollo-schedule/.test(x)) && !(await g.page.locator('#tCal, #tAtt, .hero').count()));
  await g.ctx.close();

  /* the home of a trainee */
  const v = await sys('/maslul/#/sys');
  const p = v.page;
  await p.waitForFunction(() => /עכשיו/.test((document.getElementById('tCal') || {}).innerText || ''), null, { timeout: 5000 }).catch(() => {});
  const cal = norm(await text(p, '#tCal'));
  check('what is on now, from the course calendar, with what follows today (not a break, not a staff meeting)', /עכשיו · עד 11:05/.test(cal) && cal.includes('מסלולי לוויינים (פרק 2)') && cal.includes('כיתה 3') && /אחר כך, ב-11:20: תרגול בקבוצות/.test(cal) && !/מפגש סגל|הפסקה/.test(cal), cal);
  check('now is marked, and opens the schedule', (await p.getAttribute('#tCal', 'class')).includes('hot') && await href(p, '#tCal') === '#/sys/schedule');
  check('the calendar is asked with the account, from the site itself', v.asked.includes('/api/apollo-schedule'));
  await p.waitForSelector('#tAtt:not([hidden])', { timeout: 5000 }).catch(() => {});
  const att = norm(await text(p, '#tAtt'));
  check('today\'s attendance: not marked yet, until when, and the way to mark it', /עוד לא סימנת "אני כאן"/.test(att) && /עד 11:00/.test(att) && await href(p, '#tAtt') === '#/sys/checkin', att);
  const hk = norm(await text(p, '.hook'));
  check('the course\'s own daily practice is the hook, with its own streak (Friday and Saturday do not break it)', /התרגול היומי של הקורס/.test(hk) && /2 ימים ברצף/.test(hk) && await href(p, '.hook .btn') === '#/sys/practice', hk);
  check('the streak at the top is the practice streak of the course', norm(await text(p, '.cbar .streak')).startsWith('2'), await text(p, '.cbar .streak'));
  const hero = norm(await text(p, '.hero'));
  check('"continue": chapter 2, topic 3, from the record of the in-person system', /פרק 2, נושא 3 מתוך/.test(hero) && hero.includes(ch2.lessons[2].n) && await href(p, '.hero .btn') === '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[2].id, hero.slice(0, 160));
  check('the course tile: chapters done, from the same record', /1 מתוך 13 פרקים · עכשיו בפרק 2/.test(norm(await text(p, '.tiles a[href="#/sys/course"]'))), await text(p, '.tiles a[href="#/sys/course"]'));
  check('a trainee has no tile of the commanders\' system, and has one of their attendance', !(await p.locator('.tiles a[href="#/sys/staff"]').count()) && /הנוכחות שלי/.test(await text(p, '.tiles:not(.today) a[href="#/sys/checkin"]')));
  check('no digital course and no campus practice on the system\'s home', !(await p.locator('.cc, a[href="#/practice"]').count()));
  check('the campus is one link away', await href(p, '.side-link') === '#/');
  const links = await p.evaluate(() => [...document.querySelectorAll('a[href^="../"]')].map((a) => a.getAttribute('href')));
  const st = await p.evaluate((ls) => Promise.all([...new Set(ls)].map((u) => fetch(new URL(u, location.href)).then((r) => u + ' ' + r.status))), links);
  check('every page of the system it opens exists', st.every((x) => / 200$/.test(x)), st.join(' | '));
  check('the digital record is not touched', await p.evaluate(() => localStorage.getItem('etz7-state:solo')) === partway());
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'system-1440-dark.png') });
  await v.ctx.close();

  /* other days */
  const m = await sys('/maslul/#/sys', { att: { enrolled: true, state: 'open', window: {}, mark: { status: 'present' } }, rec: { practiced: true } });
  await m.page.waitForSelector('#tAtt:not([hidden])', { timeout: 5000 }).catch(() => {});
  check('attendance marked: said, nothing to do', /סומנה/.test(await text(m.page, '#tAtt')) && (await m.page.getAttribute('#tAtt', 'class')).includes('ok'));
  check('practice done today: no hook, the line says so, and the streak counts today', !(await m.page.locator('.hook').count()) && /המפגש של היום הושלם/.test(await text(m.page, '.tile.wide')) && norm(await text(m.page, '.cbar .streak')).startsWith('3'), await text(m.page, '.tile.wide'));
  await m.ctx.close();
  const s1 = await sys('/maslul/#/sys', { cal: { ok: true, source: 'sample', events: [EV(-30, 75, 'דוגמה', '')] }, att: { enrolled: true, state: 'closed', window: {}, mark: null } });
  await s1.page.waitForFunction(() => !/בודקים/.test((document.getElementById('tCal') || {}).innerText || ''), null, { timeout: 5000 }).catch(() => {});
  check('a sample calendar is never shown as if it were real', /יומן הקורס עוד לא חובר/.test(await text(s1.page, '#tCal')) && !/דוגמה/.test(await text(s1.page, '#tCal')));
  check('attendance closed today: no tile', await s1.page.locator('#tAtt[hidden]').count() === 1);
  await s1.ctx.close();
  const s2 = await sys('/maslul/#/sys', { cal: null, store: { 'etz7-state:solo': partway() } });
  await s2.page.waitForFunction(() => !/בודקים/.test((document.getElementById('tCal') || {}).innerText || ''), null, { timeout: 5000 }).catch(() => {});
  check('the calendar did not answer: the tile still opens the schedule', /לוח הזמנים לא נטען כאן/.test(await text(s2.page, '#tCal')));
  check('a trainee who has not started: "מתחילים כאן" at the first lesson, and the practice opens after the first check', /מתחילים כאן/.test(await text(s2.page, '.hero')) && await href(s2.page, '.hero .btn') === '#/sys/lesson/' + ch1.id + '/open' && /נפתח אחרי הבדיקה של השיעור הראשון/.test(await text(s2.page, '.tile.wide')));
  check('a trainee who has not started: no errors', s2.errors.length === 0, s2.errors.join(' | '));
  await s2.ctx.close();
  const ad = await sys('/maslul/#/sys', { note: ADMIN, att: null });
  check('staff and admins: the commanders\' system, and no attendance of their own', await ad.page.locator('.tiles a[href="#/sys/staff"]').count() === 1 && await ad.page.locator('#tAtt[hidden]').count() === 1 && !(await ad.page.locator('.tiles:not(.today) a[href="#/sys/checkin"]').count()));
  await ad.ctx.close();

  /* the course of the system: the same screen, on its record */
  const c = await sys('/maslul/#/sys/course');
  const cp = c.page;
  check('the course screen of the system: the same side bar, with the path marked', await cp.locator('#sideNav a[href="#/sys/schedule"]').count() === 1 && await cp.locator('#sideNav a[href="#/sys/checkin"]').count() === 1 && await cp.locator('#sideNav a[href="#/sys/practice"]').count() === 1 && await href(cp, '#sideNav .brand') === '#/sys' && await href(cp, '#sideNav .nav-i.on') === '#/sys/course');
  const sts = await cp.$$eval('.wh-list a.wh-i', (a) => a.map((x) => x.className + '|' + x.getAttribute('href')));
  check('the chapters a trainee went through on the chapter pages: done, and the current one goes on at its next topic', /done/.test(sts[0]) && /now/.test(sts[1]) && sts[1].endsWith('|#/sys/lesson/' + ch2.id + '/' + ch2.lessons[2].id), sts.slice(0, 3).join(' || '));
  check('the rail: the streak of the course\'s practice', /יום עם מפגש תרגול מלא נספר/.test(await text(cp, '.col-side')));
  check('no errors', c.errors.length === 0, c.errors.join(' | '));
  await c.ctx.close();
  const c1 = await sys('/maslul/#/sys/lesson/' + ch1.id + '/sum');
  await c1.page.waitForSelector('.bq .tp.exam', { timeout: 10000 }).catch(() => {});
  const x1 = norm(await text(c1.page, '.bq .tp.exam'));
  check('a chapter whose exam was passed on the chapter pages: "עברת", with its result', /עברת: תוצאה 85/.test(x1) && await href(c1.page, '.bq .tp.exam') === '#/sys/exam/' + ch1.id, x1);
  await c1.ctx.close();

  /* the practice exam of a part: opens once every chapter of the part is passed, as on the course page of the previous system */
  const pxl = norm(await (async () => { const x = await sys('/maslul/#/sys/course'); await x.page.waitForSelector('.px[data-px="0"]:not([hidden])', { timeout: 5000 }).catch(() => {}); const t = await text(x.page, '.px[data-px="0"]') + '|' + await x.page.locator('.px[data-px="0"] .tp.exam.lock').count() + '|' + await x.page.locator('.px:not([hidden]):not(.px-off)').count(); await x.ctx.close(); return t; })());
  check('the practice exam of the part chosen on the map waits for the exams of its chapters, and says how many passed', /נפתח אחרי מבחני התרגול של 5 הפרקים \(1 עברו\)/.test(pxl) && /\|1\|1$/.test(pxl), pxl);
  const P1 = C.parts[0].ids, allx = {};
  P1.forEach((id) => { allx['campus:apollo-' + id.slice(2) + ':exam'] = J({ score: 0.8, best: 0.8, passed: true, day: T - 2 }); });
  const px = await sys('/maslul/#/sys/course', { rec: { extra: allx } });
  await px.page.evaluate(async () => {                               /* the wheel opens on the current chapter (part 2 now): turn it to part 1 */
    const b = document.querySelector('.wh-list'), el = document.querySelector('.wh-i[data-pi="0"]');
    b.scrollTop = el.parentNode.offsetTop + el.parentNode.offsetHeight / 2 - b.clientHeight / 2; await new Promise((r) => setTimeout(r, 300)); });
  await px.page.waitForSelector('.px[data-px="0"] a.tp', { timeout: 5000 }).catch(() => {});
  check('every chapter of the part passed: the exam of the part opens, 30 questions', await href(px.page, '.px[data-px="0"] a.tp') === '#/sys/exam/part/p1' && /30 שאלות/.test(await text(px.page, '.px[data-px="0"]')), await text(px.page, '.px[data-px="0"]'));
  await px.page.click('.px[data-px="0"] a.tp');
  await px.page.waitForSelector('.stage .idea', { timeout: 10000 }).catch(() => {});
  const po = await text(px.page, '.stage');
  const ppool = [];
  for (const id of P1) (await pack(id)).test.filter((x) => x.type === 'mcq' || x.type === 'num').forEach((x) => ppool.push(x));
  check('the exam of the part: its name, 30 questions from its chapters, from 70', /מבחן תרגול מסכם · חלק א/.test(po) && /30 שאלות/.test(po) && /עוברים מ-70/.test(po), po.slice(0, 200));
  await next(px.page);
  let found = 0;
  for (let k = 0; k < 30; k++) { const a = await answer(px.page, ppool, 'right'); if (a.found) found++; await next(px.page); }
  await px.page.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const pd = await text(px.page, '.done-s');
  const pr1 = await px.page.evaluate(() => [JSON.parse(localStorage.getItem('campus:apollo-p1:exam') || 'null'), JSON.parse(localStorage.getItem('campus:apollo-p1:hist') || 'null')]);
  check('the exam of the part: every question is a question of its chapters\' exams', found === 30, String(found));
  check('the exam of the part passed: said, and kept in the keys of the previous system', /עברת את מבחן התרגול המסכם/.test(pd) && pd.includes('30 מתוך 30') && !!pr1[0] && pr1[0].passed === true && pr1[0].score === 1 && !!pr1[1] && pr1[1].exam.length === 1, J(pr1));
  check('the exam of the part: the words of a practice exam, and that the staff see the result', noGrade(po + pd) && norm(pd).includes(SYS_NOTE));
  check('the exam of the part: no errors', px.errors.length === 0, px.errors.join(' | '));
  await px.ctx.close();

  /* a lesson of the system: kept in the record the commanders see */
  const pk = await pack(ch2.id);
  const L3 = ch2.lessons[2], P3 = pk.lessons.find((l) => l.id === L3.id), form = P3.test.forms[0];
  const pool = [...pk.sections.map((s) => s.check).filter(Boolean), ...form];
  const l = await sys('/maslul/#/sys/lesson/' + ch2.id + '/' + L3.id);
  const lp = l.page;
  await lp.waitForSelector('.chap .blog', { timeout: 10000 }).catch(() => {});
  check('a topic of the system closes back to the system\'s course', await href(lp, '.ptop .iconbtn') === '#/sys/course');
  check('in the system Riki is a working link at the end of a topic, so there is no locked circle', !(await lp.locator('.rk-fab').count()) && /חזרה למערכת/.test(await text(lp, '.ptop .backbtn')));
  check('it opens at its top (the part read on the chapter page counts, the place does not)', norm(await text(lp, '.blog h1')) === L3.n && await lp.evaluate(() => scrollY) < 5);
  const lastNow = await lp.evaluate(() => JSON.parse(localStorage.getItem('campus:course:apollo:last')));
  check('opening it: the system knows where the trainee is', lastNow.chapter === 'apollo-02');
  await lp.evaluate(() => document.getElementById('sec-2').scrollIntoView({ block: 'start' })); await lp.waitForTimeout(700);
  const rd = await lp.evaluate(() => JSON.parse(localStorage.getItem('campus:apollo-02:read')));
  check('reading on: the part before is read, in the record of the chapter pages', rd['t3-s1'] === 1, JSON.stringify(rd));
  await lp.locator('#bqh').scrollIntoViewIfNeeded();
  await quizAll(lp, form, 'right');
  const dn = norm(await text(lp, '#bqR'));
  check('the quiz of a topic of the system: done, and the topic joins the course\'s practice', /הנושא הושלם/.test(dn) && /לתרגול היומי של הקורס/.test(dn) && await href(lp, '#bqR .btn.pri') === '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[3].id, dn.slice(0, 200));
  check('a topic of the system: teach Riki this topic', await href(lp, '.tend a.tend-a') === '#/sys/riki/apollo-02/t3');
  const K = await lp.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^campus:/.test(k)) o[k] = JSON.parse(localStorage.getItem(k)); } return o; });
  check('the record: the topic passed (as on the chapter page)', K['campus:apollo-02:done'].t3 === 1, J(K['campus:apollo-02:done']));
  check('the record: the result of the check as the topic\'s quiz, and its history', K['campus:apollo-02:quiz:t3'] === 1 && K['campus:apollo-02:hist']['quiz:t3'].length === 1 && K['campus:apollo-02:hist']['quiz:t3'][0].d === T, J(K['campus:apollo-02:hist']));
  check('the record: every part of the lesson read', Array.from({ length: L3.steps }, (_, j) => K['campus:apollo-02:read']['t3-s' + (j + 1)]).every((x) => x === 1), J(K['campus:apollo-02:read']));
  check('the record: the place in the chapter for the chapter page, and the chapter for the system', /^t3-s\d$/.test(K['campus:apollo-02:pos'].anchor) && K['campus:course:apollo:last'].chapter === 'apollo-02', J(K['campus:apollo-02:pos']));
  check('the record: what only these screens need is apart', K['campus:course:apollo:maslul'][ch2.id + '/' + L3.id].fin === 1 && K['campus:course:apollo:maslul'][ch2.id + '/' + L3.id].of === form.length);
  check('the digital record and the campus practice are not touched', await lp.evaluate(() => localStorage.getItem('etz7-state:solo')) === partway());
  check('no errors in the lesson', l.errors.length === 0, l.errors.join(' | '));
  await l.ctx.close();

  /* the practice exam of a chapter of the system */
  const xp = await pack(ch1.id), xpool = xp.test.filter((q) => q.type === 'mcq' || q.type === 'num');
  const e = await sys('/maslul/#/sys/exam/' + ch1.id, { store: sysRec({ extra: { 'campus:apollo-01:exam': 'null' } }) });
  const ep = e.page;
  await ep.waitForSelector('.player .idea', { timeout: 10000 }).catch(() => {});
  await next(ep);
  let wrong = 0;
  for (let k = 0; k < xpool.length; k++) { await answer(ep, xpool, k < 3 ? 'wrong' : 'right'); if (k < 3) wrong++; await next(ep); }
  await ep.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const ex = await ep.evaluate(() => ({ x: JSON.parse(localStorage.getItem('campus:apollo-01:exam')), h: JSON.parse(localStorage.getItem('campus:apollo-01:hist')) }));
  const sc = (xpool.length - wrong) / xpool.length;
  check('the exam of the system is kept where the chapter pages keep it', Math.abs(ex.x.score - sc) < 1e-9 && ex.x.passed === (sc >= 0.7) && ex.x.day === T && ex.h.exam.length === 1, J(ex));
  const et = await text(ep, '.done-s');
  check('its result: not an official grade, the staff see it, never "ציון" otherwise', norm(et).includes(SYS_NOTE) && !norm(et).includes('לתרגול בלבד') && noGrade(et), et.slice(0, 200));
  await e.ctx.close();

  /* on a phone */
  const ph = await sys('/maslul/#/sys', { width: 390 });
  const tabs = await ph.page.$$eval('.tabbar .tab', (a) => a.map((x) => x.getAttribute('href')));
  check('on a phone: home, path, schedule, practice and me in the tab bar', J(tabs) === J(['#/sys', '#/sys/course', '#/sys/schedule', '#/sys/practice', '#/sys/me']), J(tabs));
  check('on a phone: the practice waiting is marked on its tab', await ph.page.locator('.tabbar .badge.dot').count() === 1);
  check('on a phone: nothing scrolls sideways', await sideways(ph.page) <= 0);
  if (SHOTS) await ph.page.screenshot({ path: join(SHOTS, 'system-390-dark.png') });
  await ph.ctx.close();
}

const WIDE = { cal: null, att: null, rv: {}, me: {} }; /* a calendar, an attendance, a practice record and a picture of progress for the widths below (set in 10b, 10c, 10d) */
/* ---------- 10b. the schedule and the attendance of the in-person system (#/sys/schedule, #/sys/checkin) ---------- */
console.log('10b. schedule and attendance');
{
  const J = JSON.stringify;
  const IN = { n: 'נועה', r: 1, c: true, t: true, k: true }, ADMIN = { n: 'יעל', r: 1, a: true, s: true, c: true };
  /* a week of the course in Israel time (UTC+2 in December): NOW is Monday 14.12, 10:20 */
  const at = (day, h, m) => new Date(Date.UTC(2026, 11, day, h - 2, m)).toISOString();
  const PLAN = [[8, 0, 15, 'מסדר בוקר', 'רחבת המסדרים'], [8, 15, 90, 'מאפייני מסלול וחוקי קפלר', 'כיתה 3'], [9, 45, 15, 'הפסקה', ''], [10, 0, 90, 'עקבת קרקע וכיסוי', 'כיתה 3'],
    [11, 30, 45, 'ע"ע: תרגול בקבוצות', 'כיתה 3'], [12, 15, 45, 'ארוחת צהריים', ''], [13, 0, 90, 'התנסות: סימולטור מסלולים', 'מעבדה 2'], [14, 30, 45, 'תחקור יומי', 'כיתה 3']];
  function events(staff) {
    const out = [];
    for (const day of [13, 14, 15, 16, 20, 21, 22, 23, 24]) {
      PLAN.forEach(([h, m, d, t, l], i) => {
        const s = Date.UTC(2026, 11, day, h - 2, m);
        out.push({ key: `k${day}-${i}`, title: t, location: l, desc: i === 3 ? 'בחומרי הקורס: פרק 3\nמביאים מחשב נייד.' : '', allDay: false, start: new Date(s).toISOString(), end: new Date(s + d * 6e4).toISOString() });
      });
      if (staff) out.push({ key: `s${day}`, title: 'ישיבת סגל', location: 'חדר המפקד', desc: '', allDay: false, staff: true, start: at(day, 15, 30), end: at(day, 16, 15) });
    }
    out.push({ key: 'trip17', title: 'סיור במרכז הבקרה', location: '', desc: '', allDay: true, start: '2026-12-17', end: '2026-12-18' });
    return out.sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  }
  const body = (o = {}) => ({ ok: true, source: o.source || 'calendar', version: o.version || 'v1', connected: o.connected !== false, course: { start: '2026-12-13', weeks: 5 },
    ...(o.staff ? { staffLayer: 'on' } : {}), events: events(o.staff) });
  /* what this browser saw on its last visit: one session moved, one renamed, one cancelled, one not there yet */
  function seen(staff) {
    const ev = {};
    for (const e of events(staff)) {
      const s = e.allDay ? Date.UTC(2026, 11, 16, 22) : Date.parse(e.start), en = e.allDay ? Date.UTC(2026, 11, 17, 22) : Date.parse(e.end);
      if (en > NOW.getTime()) ev[e.key] = { t: e.title, s, e: en, l: e.location, a: e.allDay ? 1 : 0 };
    }
    ev['k14-6'].s -= 15 * 6e4; ev['k14-6'].e -= 15 * 6e4;
    ev['k15-1'].t = 'נושא ייקבע בהמשך';
    ev.gone = { t: 'הרצאת אורח: חלל ותעשייה', s: Date.parse(at(15, 15, 30)), e: Date.parse(at(15, 16, 30)), l: '' };
    delete ev['k15-4'];
    return J({ at: NOW.getTime() - DAY, events: ev });
  }
  WIDE.cal = body();
  const MINE = (staff) => ({ 'apollo:schedule:owner': '""', ['apollo:schedule:seen:calendar' + (staff ? ':staff' : '')]: seen(staff) });
  async function sc(o = {}) {
    const v = await open(o.path || '/maslul/#/sys/schedule', { note: o.note || IN, att: null, cal: o.cal === undefined ? body() : o.cal, width: o.width,
      store: Object.assign({ 'etz7-state:solo': partway() }, o.store || {}), session: o.session || {} });
    await v.page.waitForFunction(() => !/טוען את הלוח/.test(document.getElementById('scSt')?.innerText || 'x'), null, { timeout: 8000 }).catch(() => {});
    return v;
  }

  const g = await sc({ note: LEARNER });
  check('the schedule outside the course: the way to ask to join, and the calendar is not asked', /פתוחה לחניכי הקורס ולסגל/.test(await text(g.page, '.empty h1')) && !g.asked.some((x) => /apollo-schedule/.test(x)));
  await g.ctx.close();

  /* the schedule of a trainee, on a computer */
  const v = await sc({ store: MINE(false) });
  const p = v.page;
  check('the schedule: from the course calendar, with the account', v.asked.includes('/api/apollo-schedule') && /מחובר ליומן הקורס/.test(await text(p, '#scSt')), await text(p, '#scSt'));
  check('the schedule is the "לוח הזמנים" of the side bar', /לוח הזמנים/.test(await text(p, '#sideNav .nav-i.on')));
  check('where the course is: week 1 of 5, day 2 of 25', /שבוע 1 מתוך 5, יום 2 מתוך 25/.test(await text(p, '.sc-track')), await text(p, '.sc-track'));
  const now = norm(await text(p, '.nn.now'));
  check('now in class: the session, its room, the time left', /עכשיו בכיתה/.test(now) && now.includes('עקבת קרקע וכיסוי') && now.includes('כיתה 3') && /נשארו 1:10 שע׳/.test(now), now);
  check('now: its chapter of the course, one press away', (await href(p, '.nn.now .lnk') || '').startsWith('#/sys/lesson/' + C.chapters[2].id + '/'), await href(p, '.nn.now .lnk'));
  const nx = norm(await text(p, '.nn:not(.now)'));
  check('next: self study in 70 minutes, with the way to the practice', /אחר כך/.test(nx) && /בעוד 70 דקות/.test(nx) && nx.includes('ע"ע: תרגול בקבוצות') && await href(p, '.nn:not(.now) .lnk') === '#/sys/practice', nx);
  const ch = norm(await text(p, '.sc-ch'));
  check('what changed since the last visit: moved, renamed, new and cancelled', /4 שינויים בלוח מאז הביקור הקודם/.test(ch) && /הוזז/.test(ch) && /עודכן/.test(ch) && /היה: נושא ייקבע בהמשך/.test(ch) && /חדש/.test(ch) && /בוטל/.test(ch) && ch.includes('הרצאת אורח: חלל ותעשייה'), ch);
  const cols = await p.$$eval('.sc-wk .sc-col', (a) => a.map((c) => c.className + '|' + c.querySelector('h3').innerText.replace(/\s+/g, ' ').trim()));
  check('on a computer, the week as a calendar: Sunday to Thursday, the date of each day, today marked', cols.length === 5 && /^sc-col gone\|ראשון 13$/.test(cols[0]) && /^sc-col today\|שני 14$/.test(cols[1]) && /חמישי 17$/.test(cols[4]), J(cols));
  const hours = await p.$$eval('.sc-wk .sc-ax-t span:not(.now)', (a) => a.map((x) => x.textContent));
  check('the hours down the side, from the first session to after the last', hours[0] === '08:00' && hours[hours.length - 1] === '16:00', J(hours));
  const blk = await p.$eval('.sc-wk button.ev[data-v="k14-3"]', (b) => { const a = b.parentElement.querySelector('.ev[data-v="k14-1"]'); return { top: b.offsetTop, h: b.offsetHeight, top1: a.offsetTop, h1: a.offsetHeight, bg: getComputedStyle(b).backgroundColor, bg2: getComputedStyle(b.parentElement.querySelector('.ev[data-v="k14-4"]')).backgroundColor }; });
  check('a session is placed by its hours, as tall as it lasts, coloured by its kind', blk.top > blk.top1 + blk.h1 && Math.abs(blk.h - blk.h1) <= 2 && blk.bg !== blk.bg2, J(blk));
  check('a whole day out (the trip) is in its day, in the row of whole days', /סיור במרכז הבקרה/.test(await text(p, '.sc-wk .sc-col:nth-child(6) .sc-ad')) && /כל היום/.test(await text(p, '.sc-wk .sc-ax-ad')));
  check('breaks are bands, not sessions', !/ארוחת צהריים/.test((await p.$$eval('.sc-wk .ag-ev', (a) => a.map((x) => x.innerText))).join(' ')) && await p.locator('.sc-wk .sc-brk').count() === 8);
  check('the now line, on today only, at 10:20', await p.locator('.sc-wk .sc-nowl').count() === 1 && await p.locator('.sc-wk .sc-col.today .sc-nowl').count() === 1 && /10:20/.test(await text(p, '.sc-wk .sc-ax .now')));
  check('the sessions changed are marked in the week', await p.locator('.sc-wk .ag-ev.chg').count() === 3);
  check('a trainee sees no staff layer', !(await p.locator('.sc-stf, .st-tag').count()));
  check('the first week: no earlier week', await p.locator('[data-sc="wk"][data-v="-1"]').isDisabled());
  await p.click('.sc-ch button[data-v="k14-6"]');
  check('a change opens its session in the board', await p.locator('.sc-board button[data-v="k14-6"][aria-expanded="true"]').count() === 1 && await p.evaluate(() => document.activeElement?.getAttribute('data-v')) === 'k14-6');
  check('its details say what moved', /הוזז ביומן. היה:/.test(await text(p, '.sc-board .ag-more')), await text(p, '.sc-board .ag-more'));
  await p.click('.sc-ch [data-sc="ack"]');
  check('"ראיתי": the changes are put away', !(await p.locator('.sc-ch').count()) && !(await p.locator('.ag-ev.chg').count()));
  await p.click('.seg [data-v="day"]');
  check('the day view: today chosen, and kept for the next visit', await p.locator('.sc-days [aria-pressed="true"]').getAttribute('data-v') === TODAY && await p.evaluate(() => localStorage.getItem('apollo:schedule:view')) === '"day"');
  check('the day: one wide column, with the now line at 10:20 across what is on', await p.locator('.sc-dv .sc-col').count() === 1 && /10:20/.test(await text(p, '.sc-dv .sc-ax .now')) && await p.evaluate(() => { const n = document.querySelector('.sc-dv .sc-nowl'), l = document.querySelector('.sc-dv .ev.live'); return !!n && !!l && l.getAttribute('data-v') === 'k14-3' && n.offsetTop > l.offsetTop && n.offsetTop < l.offsetTop + l.offsetHeight; }));
  check('the day: breaks are short lines', /צהריים · 45 דק׳/.test(await text(p, '.sc-board')), await text(p, '.ag-br'));
  await p.click('.sc-board button[data-v="k14-3"]');
  const more = norm(await text(p, '.sc-board .ag-more'));
  check('a session opens its card beside it: its time, room, notes and chapter (the chapter line is not repeated)', more.includes('10:00–11:30') && more.includes('מביאים מחשב נייד.') && !more.includes('בחומרי הקורס') && /פרק 3 במסלול/.test(more) && await p.locator('.sc-pop[role="dialog"] h3').innerText() === 'עקבת קרקע וכיסוי', more);
  await p.keyboard.press('Escape');
  check('Escape puts the card away, and the session keeps the focus', !(await p.locator('.sc-pop').count()) && await p.evaluate(() => document.activeElement?.getAttribute('data-v')) === 'k14-3');
  await p.click('.sc-board button[data-v="k14-4"]');
  await p.click('.sc-legend');
  check('a press outside the card puts it away', !(await p.locator('.sc-pop').count()));
  await p.click('.sc-days [data-v="2026-12-17"]');
  check('another day of the week', /יום חמישי, 17 בדצמבר/.test(await text(p, '.sc-dv .sc-col > h3')) && /סיור במרכז הבקרה/.test(await text(p, '.sc-dv .sc-ad')));
  await p.click('[data-sc="wk"][data-v="1"]');
  check('the next week', /שבוע 2/.test(await text(p, '.sc-bh h2')) && await p.locator('.tr-w.on').getAttribute('data-v') === '2026-12-20');
  await p.click('.sc-days [data-v="2026-12-22"]');
  await p.click('[data-sc="today"]');
  check('"היום" goes back to today', /שבוע 1/.test(await text(p, '.sc-bh h2')) && await p.locator('.sc-days [aria-pressed="true"]').getAttribute('data-v') === TODAY && await p.locator('[data-sc="today"][aria-disabled="true"]').count() === 1);
  await p.click('[data-sc="wk"][data-v="1"]');
  await p.click('.tr-w[data-v="2026-12-13"]');
  check('back to this week from the weeks of the course, on today', /שבוע 1/.test(await text(p, '.sc-bh h2')) && await p.locator('.sc-days [aria-pressed="true"]').getAttribute('data-v') === TODAY);
  if (await p.locator('.sc-board button[data-v="k14-3"]').getAttribute('aria-expanded') !== 'true') await p.click('.sc-board button[data-v="k14-3"]');
  await p.click('.sc-board a.lnk[href*="/lesson/"]');
  await p.waitForTimeout(300);
  check('the chapter of a session opens that chapter', (await p.evaluate(() => location.hash)).startsWith('#/sys/lesson/' + C.chapters[2].id + '/'), await p.evaluate(() => location.hash));
  const kept = await p.evaluate(() => JSON.parse(localStorage.getItem('apollo:schedule:last')));
  check('a copy is kept for a moment without a connection', kept && kept.body && kept.body.events.length === events(false).length);
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) { await p.goto(BASE + '/maslul/#/sys/schedule'); await p.waitForTimeout(400); await p.screenshot({ path: join(SHOTS, 'system-schedule-1440-dark.png') }); }
  await v.ctx.close();

  /* a newer version of the calendar while the screen is open */
  let n = 0;
  const up = await sc({ cal: () => body({ version: ++n > 1 ? 'v2' : 'v1' }) });
  await up.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await up.page.waitForFunction(() => /עודכן/.test(document.getElementById('scNews')?.textContent || ''), null, { timeout: 5000 }).catch(() => {});
  check('the calendar is asked again, and a change is said aloud', n >= 2 && /הלוח עודכן עכשיו ביומן הקורס/.test(await up.page.evaluate(() => document.getElementById('scNews').textContent)), String(n));
  await up.ctx.close();

  /* staff: the staff layer, never kept on the device */
  const s = await sc({ note: ADMIN, cal: body({ staff: true }), store: MINE(true) });
  check('staff: the staff meetings of the week, tagged', await s.page.locator('.sc-wk .st-tag').count() === 4 && /4 שינויים/.test(await text(s.page, '.sc-ch h2')));
  await s.page.click('.sc-stf');
  check('staff: the layer can be hidden (the board as trainees see it), and it is remembered', !(await s.page.locator('.sc-wk .st-tag').count()) && await s.page.evaluate(() => localStorage.getItem('apollo:schedule:nostaff')) === 'true');
  await s.page.click('.sc-stf');
  check('staff: and shown again', await s.page.locator('.sc-wk .st-tag').count() === 4);
  const sk = await s.page.evaluate(() => JSON.parse(localStorage.getItem('apollo:schedule:last')).body);
  check('the copy on the device has no staff layer', !sk.staffLayer && sk.events.every((e) => !e.staff), J(Object.keys(sk)));
  check('staff: no errors', s.errors.length === 0, s.errors.join(' | '));
  await s.ctx.close();
  const o = await sc({ store: { 'apollo:schedule:owner': '"someone.else@example.com"', 'apollo:schedule:seen:calendar': seen(false) } });
  check('another account on this device starts clean: no changes from what someone else saw', !(await o.page.locator('.sc-ch').count()));
  await o.ctx.close();

  /* sample, setup, the account not in the course, no connection */
  const sm = await sc({ cal: body({ source: 'sample', connected: false }) });
  check('a sample calendar says so, above and below', /לוח לדוגמה/.test(await text(sm.page, '.sc-note')) && /יומן הקורס עוד לא חובר/.test(await text(sm.page, '#scSt')) && /זה לוח לדוגמה/.test(await text(sm.page, '.sc-foot')));
  await sm.ctx.close();
  const su = await sc({ cal: { ok: false, error: 'setup_incomplete' } });
  check('the calendar still being set up: said, with a sample to look at', /עוד בהגדרה/.test(await text(su.page, '.empty h2')) && await su.page.locator('[data-sc="sample"]').count() === 1);
  await su.ctx.close();
  const nm = await sc({ cal: (u) => /sample=1/.test(u) ? body({ source: 'sample' }) : { ok: false, need: 'google', reason: 'not_member', _status: 403 }, store: { 'apollo:schedule:last': J({ at: NOW.getTime(), body: body() }) } });
  check('an account not in the course: the way to ask to join', /עוד לא שייך לקורס הפרונטלי/.test(await text(nm.page, '.empty')) && await href(nm.page, '.empty .btn.pri') === '../account/index.html#join');
  check('...and the device keeps no copy of the schedule', await nm.page.evaluate(() => localStorage.getItem('apollo:schedule:last')) === null);
  await nm.page.click('[data-sc="sample"]');
  await nm.page.waitForSelector('.sc-note', { timeout: 5000 }).catch(() => {});
  check('...and a sample to look at meanwhile', /לוח לדוגמה/.test(await text(nm.page, '.sc-note')) && nm.asked.includes('/api/apollo-schedule'));
  await nm.ctx.close();
  const off = await sc({ cal: 'abort', store: { 'apollo:schedule:last': J({ at: NOW.getTime() - 30 * 6e4, body: body() }) } });
  check('no connection: the copy kept, and when it is from', /אין חיבור כרגע. מוצג עותק שמור מ-09:50/.test(await text(off.page, '#scSt')) && /עקבת קרקע וכיסוי/.test(await text(off.page, '.nn.now')), await text(off.page, '#scSt'));
  await off.ctx.close();
  const off2 = await sc({ cal: 'abort' });
  check('no connection and no copy: said, with a way to try again', /אין חיבור ליומן הקורס/.test(await text(off2.page, '.empty h2')) && await off2.page.locator('[data-sc="retry"]').count() === 1);
  check('no connection: no errors', off2.errors.length === 0, off2.errors.join(' | '));
  await off2.ctx.close();

  /* on a phone: the day, always */
  const ph = await sc({ width: 390, store: { 'apollo:schedule:view': '"week"' } });
  check('on a phone: the day, whatever was chosen on a computer', await ph.page.locator('.sc-days').count() === 1 && !(await ph.page.locator('.sc-wk').count()) && !(await ph.page.locator('.sc-bh .seg').isVisible()));
  check('on a phone: the schedule tab is on', await ph.page.locator('.tabbar .tab.on').getAttribute('href') === '#/sys/schedule');
  check('on a phone: nothing scrolls sideways', await sideways(ph.page) <= 0);
  if (SHOTS) await ph.page.screenshot({ path: join(SHOTS, 'system-schedule-390-dark.png'), fullPage: true });
  await ph.page.click('.sc-dv button.ev[data-v="k14-6"]');
  const sheet = await ph.page.$eval('.sc-pop', (el) => { const r = el.getBoundingClientRect(), t = document.querySelector('.tabbar').getBoundingClientRect(); return { l: r.left, r: r.right, b: r.bottom, tab: t.top, pos: getComputedStyle(el).position }; });
  check('on a phone: a session opens as a sheet above the tab bar', sheet.pos === 'fixed' && sheet.l >= 0 && sheet.r <= 390 && sheet.b <= sheet.tab, J(sheet));
  await ph.page.click('.sc-pop [data-sc="close"]');
  check('on a phone: and closes', !(await ph.page.locator('.sc-pop').count()));
  await ph.ctx.close();

  /* attendance */
  const DAYS = [{ day: '2026-12-13', status: 'late' }, { day: '2026-12-11', status: 'present' }, { day: '2026-12-10', status: 'excused' }, { day: '2026-12-09', status: 'absent' }];
  const W = { from: '07:30', until: '11:00', late_until: '12:00' };
  const A0 = { enrolled: true, enrollment_id: 'e1', state: 'open', window: W, area_set: true, consent: true, today: TODAY, cohort: 'מחזור י״ח', days: DAYS, mark: null };
  const att = (x) => Object.assign({}, A0, x);
  WIDE.att = A0;
  const MARKED = att({ mark: { status: 'present', at: NOW.toISOString(), source: 'self' }, days: [{ day: TODAY, status: 'present' }].concat(DAYS) });
  const GEO = { latitude: 31.2468, longitude: 34.7913, accuracy: 12 };
  async function ci(o = {}) {
    const v = await open('/maslul/#/sys/checkin', { note: o.note || IN, att: o.att === undefined ? A0 : o.att, more: o.more || null, geo: o.geo || null, width: o.width, store: { 'etz7-state:solo': partway() } });
    await v.page.waitForFunction(() => !/בודקים את הנוכחות/.test(document.getElementById('ciBody')?.innerText || 'x'), null, { timeout: 8000 }).catch(() => {});
    return v;
  }
  const c = await ci({ geo: GEO, more: { after: MARKED } });
  const cp = c.page;
  check('attendance: today and the cohort', /יום שני, 14 בדצמבר, מחזור י״ח/.test(await text(cp, '#ciDay')), await text(cp, '#ciDay'));
  check('attendance open: "אני כאן", until when', /מסמנים נוכחות/.test(await text(cp, '.ci-now h2')) && /אפשר לסמן עד 11:00, ועם איחור עד 12:00/.test(await text(cp, '.ci-now')) && await cp.locator('[data-ci="here"]').count() === 1);
  check('the last 30 days, in words', norm(await text(cp, '.ci-hist')).includes('איחור') && norm(await text(cp, '.ci-hist')).includes('היעדרות מוצדקת') && norm(await text(cp, '.ci-hist')).includes('חיסור') && await cp.locator('.hd li').count() === 4);
  await cp.click('[data-ci="here"]');
  await cp.waitForFunction(() => /סומנה/.test(document.querySelector('.ci-now h2')?.innerText || ''), null, { timeout: 8000 }).catch(() => {});
  const calls = await cp.evaluate(() => window.__rpc);
  const ck = calls.find((x) => x[0] === 'check_in');
  check('"אני כאן": the location is asked once and sent to the check, with its accuracy', !!ck && ck[1].p_lat === GEO.latitude && ck[1].p_lng === GEO.longitude && ck[1].p_accuracy === GEO.accuracy && calls.filter((x) => x[0] === 'check_in').length === 1, J(calls));
  check('marked: said, with the time and where', /הנוכחות של היום סומנה/.test(await text(cp, '.ci-now h2')) && /סומן ב-10:20, באזור הבסיס/.test(await text(cp, '.ci-now')) && await cp.locator('[data-ci="here"]').count() === 0);
  check('the location is not kept on the device', await cp.evaluate((g) => { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i), x = localStorage.getItem(k); if (x.includes(String(g.latitude)) || x.includes(String(g.longitude))) return false; } return true; }, GEO));
  await cp.click('#sideNav a[href="#/sys"]');
  await cp.waitForSelector('#tAtt:not([hidden])', { timeout: 5000 }).catch(() => {});
  check('back home: today\'s attendance is marked there too', /סומנה/.test(await text(cp, '#tAtt')));
  check('attendance: no errors', c.errors.length === 0, c.errors.join(' | '));
  if (SHOTS) { await cp.goto(BASE + '/maslul/#/sys/checkin'); await cp.waitForTimeout(400); await cp.screenshot({ path: join(SHOTS, 'system-checkin-1440-dark.png') }); }
  await c.ctx.close();

  const out = await ci({ geo: GEO, more: { check: { result: 'outside' } } });
  await out.page.click('[data-ci="here"]');
  await out.page.waitForSelector('.ci-msg', { timeout: 8000 }).catch(() => {});
  check('outside the base: said what to do, nothing marked', /מחוץ לאזור הבסיס/.test(await text(out.page, '.ci-msg')) && await out.page.locator('.ci-msg[role="alert"]').count() === 1 && await out.page.locator('[data-ci="here"]').count() === 1);
  await out.ctx.close();
  const den = await ci();
  await den.page.click('[data-ci="here"]');
  await den.page.waitForSelector('.ci-msg', { timeout: 25000 }).catch(() => {});
  check('no permission for the location: said how to allow it, and the database is not asked', /הדפדפן לא קיבל הרשאה למיקום/.test(await text(den.page, '.ci-msg')) && !(await den.page.evaluate(() => window.__rpc.some((x) => x[0] === 'check_in'))), await text(den.page, '.ci-msg'));
  await den.ctx.close();

  const cs = await ci({ att: att({ consent: false }) });
  check('first time: what is checked, and consent asked before anything', /רגע לפני הסימון הראשון/.test(await text(cs.page, '.ci-now h2')) && /נשמרת רק התשובה/.test(await text(cs.page, '.ci-now')) && !(await cs.page.locator('[data-ci="here"]').count()));
  await cs.page.click('[data-ci="consent"]');
  await cs.page.waitForSelector('[data-ci="here"]', { timeout: 5000 }).catch(() => {});
  const cc = await cs.page.evaluate(() => window.__rpc.find((x) => x[0] === 'set_location_consent'));
  check('consent given: saved for this enrolment, and "אני כאן" is next', cc && cc[1].p_enrollment === 'e1' && cc[1].p_on === true && await cs.page.evaluate(() => document.activeElement?.getAttribute('data-ci')) === 'here', J(cc));
  await cs.page.click('.ci-how summary');
  await cs.page.click('[data-ci="revoke"]');
  check('taking consent back asks first', /בלי ההסכמה אי אפשר לסמן נוכחות לבד/.test(await text(cs.page, '.ci-ask')));
  await cs.page.click('[data-ci="revoke-no"]');
  check('"להשאיר" keeps it', !(await cs.page.locator('.ci-ask').count()) && await cs.page.locator('[data-ci="here"]').count() === 1);
  await cs.page.click('[data-ci="revoke"]');
  await cs.page.click('[data-ci="revoke-yes"]');
  await cs.page.waitForSelector('[data-ci="consent"]', { timeout: 5000 }).catch(() => {});
  const cr = await cs.page.evaluate(() => window.__rpc.filter((x) => x[0] === 'set_location_consent').pop());
  check('consent taken back: saved, and the consent card is back', cr && cr[1].p_on === false && await cs.page.locator('[data-ci="consent"]').count() === 1);
  check('consent: no errors', cs.errors.length === 0, cs.errors.join(' | '));
  await cs.ctx.close();

  for (const [what, a, re] of [
    ['late', att({ state: 'late' }), /מסמנים נוכחות, באיחור[\s\S]*שעת ההתייצבות \(11:00\) עברה[\s\S]*אפשר לסמן עד 12:00/],
    ['before', att({ state: 'before' }), /הסימון נפתח ב-07:30/],
    ['closed', att({ state: 'closed' }), /חלון הסימון נסגר[\s\S]*היה פתוח עד 12:00/],
    ['off', att({ state: 'off' }), /אין סימון נוכחות/],
    ['no course today', att({ state: 'not_course_day' }), /אין קורס היום/],
    ['no base area yet', att({ area_set: false }), /הסימון עוד לא מוכן/],
    ['marked by the staff', att({ mark: { status: 'present', at: NOW.toISOString(), source: 'staff' } }), /סומן על ידי סגל הקורס ב-10:20/],
    ['absent', att({ mark: { status: 'absent', at: NOW.toISOString(), source: 'staff' } }), /נרשם חיסור[\s\S]*פונים לסגל הקורס/],
    ['staff, not a trainee', { enrolled: false }, null],
    ['not in the course', { enrolled: false }, /הנוכחות פתוחה לחניכי הקורס/]
  ]) {
    const note = what === 'staff, not a trainee' ? ADMIN : what === 'not in the course' ? { n: 'רון', r: 1, c: true } : IN;
    const x = await ci({ att: a, note });
    const t = norm(await text(x.page, '#ciBody'));
    if (what === 'staff, not a trainee') check('attendance, staff: the attendance of the trainees is in the commanders\' system', /הנוכחות כאן היא של חניכי הקורס/.test(t) && await href(x.page, '#ciBody .btn') === '#/sys/staff/attendance', t);
    else if (what === 'not in the course') check('attendance, not in the course: the way to ask to join', re.test(t) && await href(x.page, '#ciBody .btn') === '../account/index.html#join', t);
    else check('attendance, ' + what + ': said plainly, and "אני כאן" only while it can be marked', re.test(t) && !(await x.page.locator('[data-ci="here"]').count()) === (what !== 'late'), t.slice(0, 200));
    check('attendance, ' + what + ': no errors', x.errors.length === 0, x.errors.join(' | '));
    await x.ctx.close();
  }
  const fl = await ci({ more: { fail: 'my_attendance' } });
  check('attendance did not load: said why, with a way to try again', /הנוכחות לא נטענה/.test(await text(fl.page, '.ci-now h2')) && /אין חיבור לשרת/.test(await text(fl.page, '.ci-now')) && await fl.page.locator('[data-ci="retry"]').count() === 1);
  await fl.ctx.close();
  const cph = await ci({ width: 390, att: att({ consent: false }) });
  check('attendance on a phone: nothing scrolls sideways', await sideways(cph.page) <= 0);
  if (SHOTS) await cph.page.screenshot({ path: join(SHOTS, 'system-checkin-390-dark.png'), fullPage: true });
  await cph.ctx.close();
}

/* ---------- 10c. the course's own daily practice (#/sys/practice) ---------- */
console.log('10c. the daily practice of the in-person course');
const RIDX = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-review.json'), 'utf8'));
const RPOOL = {}, RBY = {};
for (const c of RIDX.chapters) for (const it of JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-review/' + c.id + '.json'), 'utf8')).items) {
  (RPOOL[norm(it.q)] = RPOOL[norm(it.q)] || []).push(it); RBY[it.id] = it;
}
{
  const J = JSON.stringify, T = Math.floor((NOW.getTime() + 2 * 36e5) / DAY);
  const IN = { n: 'נועה', r: 1, c: true, t: true, k: true };
  const A1 = Object.keys(RIDX.atoms).filter((a) => RIDX.atoms[a][0] === 0);
  const DONE1 = J({ t1: 1, t2: 1, t3: 1, t4: 1 });
  /* chapter 1 passed: 6 ideas wait at their first station (day 3), 4 at the second (day 7), the rest later on; practice on
     Thursday and Sunday (Friday and Saturday never break the streak), so today makes it 3 */
  function rvRec({ days = { [T - 1]: 1, [T - 4]: 1 }, sess = null } = {}) {
    const atoms = {};
    A1.forEach((a, i) => { atoms[a] = i < 6 ? { lvl: 0, learned: T - 3, due: T, last: T - 3, fails: 0, seen: 0 } : i < 10 ? { lvl: 1, learned: T - 7, due: T - 1, last: T - 4, fails: 0, seen: 1 }
      : { lvl: 2, learned: T - 14, due: T + 5, last: T - 4, fails: 0, seen: 2 }; });
    const o = { 'campus:apollo-01:done': DONE1, 'campus:course:apollo:srs': J({ v: 1, atoms, days, log: [{ d: T - 1, n: 12, ok: 10, up: 4 }] }) };
    if (sess) o['campus:course:apollo:sessNow'] = J(sess);
    return o;
  }
  WIDE.rv = rvRec();
  const srsOf = (page) => page.evaluate(() => ({ srs: JSON.parse(localStorage.getItem('campus:course:apollo:srs') || 'null'), now: JSON.parse(localStorage.getItem('campus:course:apollo:sessNow') || 'null'),
    act: JSON.parse(localStorage.getItem('campus:course:apollo:act') || 'null'), streak: JSON.parse(localStorage.getItem('campus:course:apollo:streak') || 'null') }));
  async function pr(path, o = {}) {
    const v = await open(path, { note: IN, width: o.width, scheme: o.scheme, store: Object.assign({ 'etz7-state:solo': partway() }, o.store || rvRec(o.rec)), session: o.session || {} });
    await v.page.waitForSelector('.rv-go, .rvp .q-t, .empty', { timeout: 10000 }).catch(() => {});
    return v;
  }
  /* the question on the screen, found among the review items; answered right (and how sure), wrong, or "אין לי מושג" */
  async function rvAnswer(page, how = 'right', conf = 'knew') {
    await page.waitForSelector('.rvp .q-t', { timeout: 8000 });
    const t = norm(await text(page, '.rvp .q-t')), list = RPOOL[t] || [], label = norm(await text(page, '.ptop .left'));
    const st = await srsOf(page), cur = st.now ? ((st.now.q && st.now.q[0]) || (st.now.again && st.now.again[0])) : null;
    if (!list.length) return { found: false, t, label };
    const gate = await page.locator('#rvRecall').count() > 0, hidden = gate ? !(await page.locator('.rvp .opts').isVisible()) : null;
    if (how === 'idk') { await page.click('#pfoot [data-rv="idk"]'); const fb = norm(await text(page, '#pfoot')); await page.click('#pfoot [data-rv="next"]'); return { found: true, gate, hidden, label, fb, cur }; }
    if (await page.locator('.rvp textarea').count()) {
      await page.fill('.rvp textarea', 'גודל המהירות קבוע אבל הכיוון משתנה, ולכן יש תאוצה.');
      await page.click('#pfoot [data-rv="model"]');
      const model = norm(await text(page, '.rv-model')), sc = await page.locator('.rv-model li').count();
      await page.click('#pfoot [data-out="' + (how === 'right' ? (conf === 'guess' ? 'knew' : conf) : 'miss') + '"]');
      return { found: true, open: true, model, sc, label, it: list[0], cur };
    }
    let it = list[0];
    const num = await page.locator('.rvp .numin input').count() > 0;
    if (num) { await page.fill('.rvp .numin input', how === 'right' ? String(it.n) : '987654'); await page.click('#pfoot [data-rv="check"]'); }
    else {                                                                   // one tap: choosing is checking
      const opts = (await page.locator('.rvp .opt span').allInnerTexts()).map(norm);
      it = list.find((x) => x.o && x.o.every((o) => opts.includes(norm(o[0])))) || it;
      const ok = it.o.findIndex((o) => o[1] === 1);
      await page.click('.rvp .opt[data-opt="' + (how === 'right' ? ok : (ok + 1) % it.o.length) + '"]');
    }
    const fb = norm(await text(page, '#pfoot')), asked = await page.locator('#pfoot [data-out]').count() > 0;
    if (asked) await page.click('#pfoot [data-out="' + conf + '"]'); else await page.click('#pfoot [data-rv="next"]');
    return { found: true, gate, hidden, label, fb, it, num, asked, cur };
  }

  /* the way in, and the links */
  const h = await open('/maslul/#/sys', { note: IN, store: Object.assign({ 'etz7-state:solo': partway() }, rvRec()) });
  check('practice: the hook of the system home opens the course\'s practice here', await href(h.page, '.hook .btn') === '#/sys/practice', await href(h.page, '.hook .btn'));
  await h.ctx.close();
  /* a first visit: nothing learnt yet */
  const z = await pr('/maslul/#/sys/practice', { store: {} });
  check('practice before any lesson: when it starts, and the way to the first lesson', /התרגול מתחיל אחרי השיעור הראשון/.test(await text(z.page, '.rv-go')) && await href(z.page, '.rv-go .btn') === '#/sys/lesson/' + ch1.id + '/' + ch1.lessons[0].id, await text(z.page, '.rv-go'));
  check('practice before any lesson: only what helps to start (the method is open, no empty charts)', await z.page.locator('.rv-stats, .rv-bars, .rv-rows').count() === 0 && await z.page.locator('.rv-how[open]').count() === 1);
  check('practice: the method says the staff see every result, daily practice too', norm(await text(z.page, '.rv-how')).includes(SEEN));
  check('practice before any lesson: the side bar marks it', await z.page.locator('#sideNav .nav-i.on[href="#/sys/practice"]').count() === 1);
  await z.ctx.close();

  /* a topic passed opens its ideas the first time the practice is seen: from today, the first station in 3 days */
  const y = await pr('/maslul/#/sys/practice', { store: { 'campus:apollo-01:done': J({ t1: 1 }) } });
  const ys = await srsOf(y.page), opened = Object.keys(ys.srs.atoms), want = A1.filter((a) => RIDX.atoms[a][1] === 't1');
  check('practice: the ideas of a passed topic open, from today, first station in 3 days', opened.length === want.length && want.every((a) => ys.srs.atoms[a] && ys.srs.atoms[a].learned === T && ys.srs.atoms[a].due === T + 3 && ys.srs.atoms[a].lvl === 0), opened.length + ' / ' + want.length);
  const yt = norm(await text(y.page, '.rv-go'));
  check('practice: nothing due yet, so today\'s session strengthens the weakest ideas', /המשימה של היום/.test(yt) && /חיזוק/.test(yt) && !/חזרות בזמן/.test(yt), yt);
  await y.ctx.close();

  /* the overview of a trainee in the middle of the course */
  const v = await pr('/maslul/#/sys/practice');
  const p = v.page, mt = norm(await text(p, '.rv-go'));
  check('practice: today\'s mission, 12 questions, 10 on time and 2 to strengthen, about 5 minutes', /12 שאלות · כ-5 דקות/.test(mt) && /10 חזרות בזמן/.test(mt) && /2 חיזוק/.test(mt) && await href(p, '.rv-go .btn') === '#/sys/practice/go', mt);
  check('practice: the streak (2 days: Friday and Saturday do not break it), readiness, ideas in review', /2\s*ימים ברצף/.test(norm(await text(p, '.rv-stats'))) && new RegExp(A1.length + ' מתוך ' + Object.keys(RIDX.atoms).length).test(norm(await text(p, '.rv-stats'))), norm(await text(p, '.rv-stats')));
  check('practice: two weeks of the streak, a rest day marked, and what a freeze is', await p.locator('.rv-d.done').count() === 2 && await p.locator('.rv-d.rest').count() >= 2 && /הקפאה/.test(await text(p, '.rv-frz')));
  check('practice: what waits in the next 10 days', await p.locator('.rv-bar').count() === 10 && norm(await text(p, '.rv-bar.now b')) === '10');
  const row = norm(await text(p, '.rv-row'));
  check('practice: memory per chapter: chapter 1 with what waits today, extra practice of it; the others in one line', await p.locator('.rv-row').count() === 1 && /פרק 1/.test(row) && /10 רעיונות מחכים לחזרה היום/.test(row) &&
    await href(p, '.rv-row .btn') === '#/sys/practice/ch/apollo-01' && /עוד 12 פרקים ייכנסו/.test(await text(p, '.rv-later')), row);
  check('practice: the last sessions', /אתמול/.test(await text(p, '.rv-log')) && /10\/12/.test(await text(p, '.rv-log')));
  const gl = await p.getAttribute('#rvG', 'href');
  check('practice: a daily reminder in the calendar, Sunday to Thursday, with a link to today\'s session', /RRULE%3AFREQ%3DDAILY%3BBYDAY%3DSU%2CMO%2CTU%2CWE%2CTH/.test(gl) && decodeURIComponent(gl).includes('/maslul/#/sys/practice/go'), gl);
  await p.fill('#rvAt', '07:45'); await p.dispatchEvent('#rvAt', 'change');
  check('practice: the hour of the reminder is kept', await p.evaluate(() => JSON.parse(localStorage.getItem('campus:course:apollo:remindAt'))) === '07:45' && /T074500/.test(await p.getAttribute('#rvG', 'href')));
  check('practice: no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'system-practice-1440-dark.png'), fullPage: true });

  /* today's session, answered one by one */
  await p.click('.rv-go .btn');
  const plan = ['right', 'right', 'wrong', 'idk', 'right'], confs = ['knew', 'hes', 'knew', 'knew', 'guess'], log = [];
  for (let i = 0; i < 3; i++) log.push(await rvAnswer(p, plan[i], confs[i]));
  check('session: every question is a review item of the chapter pages', log.every((x) => x.found), log.filter((x) => !x.found).map((x) => x.t).join(' | '));
  check('session: one question per screen, counted out of 12', log[0].label === '1 מתוך 12' && log[2].label === '3 מתוך 12', log.map((x) => x.label).join(', '));
  const first = log[0];
  if (first.gate) check('session, stage 1: a word on recalling first, and the options are there at once (no extra button)', first.hidden === false);
  check('session: a wrong answer says so, with the right one', /לא בדיוק/.test(log[2].fb || '') || log[2].open, log[2].fb);
  let mid = await srsOf(p);
  check('session: each answer is kept as it is given (the old page\'s record)', mid.now && mid.now.idx === 3 && mid.now.total === 12 && mid.now.q.length === 9 && mid.now.again.length === 1 && mid.now.res.knew + mid.now.res.hes === 2, J(mid.now && { idx: mid.now.idx, q: mid.now.q.length, again: mid.now.again.length, res: mid.now.res }));
  const a0 = first.cur, s0 = (mid.srs.atoms[a0.a] || {});
  check('session: an idea on time answered "ידעתי" goes up a station', a0.k !== 'due' || s0.lvl === (A1.indexOf(a0.a) < 6 ? 1 : 2), J({ a: a0, s0 }));
  const a2 = log[2].cur, s2 = mid.srs.atoms[a2.a] || {};
  check('session: a missed idea comes back tomorrow', s2.due === T + 1 && s2.fails === 1, J(s2));
  /* leave in the middle: the session waits, also on the old page */
  await p.click('.ptop .iconbtn');
  await p.waitForSelector('.rv-go', { timeout: 8000 }).catch(() => {});
  check('session left in the middle: "נשארו 10 שאלות", and the way back', /מפגש באמצע/.test(await text(p, '.rv-go')) && /נשארו 10 שאלות/.test(norm(await text(p, '.rv-go'))), norm(await text(p, '.rv-go')));
  await p.goto(BASE + '/apollo/practice/', { waitUntil: 'load' });
  await p.waitForSelector('.pr-cta', { timeout: 10000 }).catch(() => {});
  check('session left in the middle: the page of the previous version resumes the same session', /נשארו 10 שאלות/.test(norm(await text(p, '.pr-cta'))), norm(await text(p, '.pr-cta')));
  await p.goto(BASE + '/maslul/#/sys/practice/go', { waitUntil: 'load' });
  for (let i = 3; i < 12 + 3; i++) {
    const x = await rvAnswer(p, plan[i] || 'right', confs[i] || 'knew');
    log.push(x);
    if (!x.found) break;
    if (await p.locator('.done-s').count()) break;
  }
  check('session resumed where it stopped', log[3].label === '4 מתוך 12', log[3].label);
  check('session: "אין לי מושג" shows the answer at once', /זה בדיוק הזמן ללמוד/.test(log[3].fb || ''), log[3].fb);
  const retries = log.filter((x) => /שוב, לסגור את הפער/.test(x.label || ''));
  check('session: what was missed, not known or guessed returns once at the end', retries.length === 3, log.map((x) => x.label).join(', '));
  await p.waitForSelector('.done-s', { timeout: 8000 }).catch(() => {});
  const end = norm(await text(p, '.done-s')), after = await srsOf(p);
  check('session done: the day counts, the streak is 3', /המפגש של היום הושלם/.test(end) && norm(await text(p, '.big-flame b')) === '3' && after.srs.days[T] === 1 && after.streak.n === 3 && after.streak.day === T, end);
  check('session done: 9 of 12 recalled right the first time (knew or hesitated)', /9 מתוך 12/.test(end) && after.srs.log[0].d === T && after.srs.log[0].n === 12 && after.srs.log[0].ok === 9, J(after.srs.log[0]));
  check('session done: the saved session is cleared, the activity counted as on the old page', after.now === null && after.act.days[T] === 3 && after.act.xp === 110, J(after.act));
  const ag = log[4].cur, sg = after.srs.atoms[ag.a] || {};
  check('session: a guess never goes up a station', ag.k !== 'due' || sg.lvl === (A1.indexOf(ag.a) < 6 ? 0 : 1), J({ ag, sg }));
  check('session: no errors', v.errors.length === 0, v.errors.join(' | '));
  await p.goto(BASE + '/maslul/#/sys/practice', { waitUntil: 'load' });
  await p.waitForSelector('.rv-go', { timeout: 8000 }).catch(() => {});
  check('practice done today: said so, with one more round on request', /המפגש של היום מאחורייך/.test(await text(p, '.rv-go')) && await href(p, '.rv-go .btn') === '#/sys/practice/go', norm(await text(p, '.rv-go')));
  await p.goto(BASE + '/maslul/#/sys', { waitUntil: 'load' });
  await p.waitForTimeout(400);
  check('practice done today: no hook on the system home, the streak at the top is 3', !(await p.locator('.hook').count()) && /המפגש של היום הושלם/.test(await text(p, '.tile.wide')) && norm(await text(p, '.cbar .streak')).startsWith('3'), await text(p, '.tile.wide'));

  /* extra practice of one chapter: never moves the schedule, never counts in the streak */
  const before = await srsOf(p);
  await p.goto(BASE + '/maslul/#/sys/practice/ch/apollo-01', { waitUntil: 'load' });
  const xs = [];
  for (let i = 0; i < 14; i++) { const x = await rvAnswer(p, 'right', 'knew'); xs.push(x); if (!x.found || await p.locator('.done-s').count()) break; }
  await p.waitForSelector('.done-s', { timeout: 8000 }).catch(() => {});
  const xa = await srsOf(p), sameSched = Object.keys(before.srs.atoms).every((a) => xa.srs.atoms[a].lvl === before.srs.atoms[a].lvl && xa.srs.atoms[a].due === before.srs.atoms[a].due);
  check('extra practice: about 10 questions of the chapter, marked as extra', xs.length === 10 && /^תרגול נוסף · 1 מתוך 10/.test(xs[0].label) && xs.every((x) => x.found && x.it && x.it.id.startsWith('apollo-01/')), xs.map((x) => x.label).join(', '));
  check('extra practice: done, the schedule did not move, nothing new in the streak', /התרגול הנוסף הושלם/.test(await text(p, '.done-s')) && sameSched && J(xa.srs.days) === J(before.srs.days) && xa.srs.log[0].x === 1 && xa.srs.log[0].n === 10, J(xa.srs.log[0]));
  await v.ctx.close();

  /* the kinds of question, one by one: recall then choose, a number, an explanation in words */
  const I1 = Object.values(RBY).filter((it) => it.id.startsWith('apollo-01/'));
  const pickI = (f) => I1.find(f), G = pickI((i) => i.k === 'm' && i.s === 1), N = pickI((i) => i.k === 'n' && i.tol), O = pickI((i) => i.k === 'o' && i.sc && i.sc.length);
  const sess = (list) => ({ day: T, q: list.map((it) => ({ id: it.id, a: it.a[0], k: 'due' })), again: [], total: list.length, idx: 0, res: { knew: 0, hes: 0, guess: 0, miss: 0 }, up: 0, due: list.length, fill: 0 });
  const k = await pr('/maslul/#/sys/practice/go', { rec: { sess: sess([G, N, O]) } });
  const kp = k.page;
  check('stage 1: a word on recalling first; the options are shown, no extra button and no "בדיקה"', await kp.locator('.rvp .opts').isVisible() && /קודם מנסים להיזכר/.test(await text(kp, '#rvRecall')) && !(await kp.locator('#pfoot [data-rv="show"], #pfoot [data-rv="check"]').count()));
  const gok = G.o.findIndex((o) => o[1] === 1);
  await kp.click('.rvp .opt[data-opt="' + gok + '"]');
  check('a right answer: "נכון", and how sure (ידעתי, התלבטתי, ניחשתי)', /נכון/.test(await text(kp, '#pfoot .fb')) && J(await kp.locator('#pfoot [data-out]').allInnerTexts()) === J(['ידעתי', 'התלבטתי', 'ניחשתי']));
  await kp.click('#pfoot [data-out="hes"]');
  await kp.waitForSelector('.rvp .numin input');
  check('a number: the unit beside the box', !N.u || norm(await text(kp, '.rvp .numin .unit')) === norm(N.u));
  await kp.fill('.rvp .numin input', String(N.n + N.tol * 0.9)); await kp.click('#pfoot [data-rv="check"]');
  check('a number within the tolerance of the chapter pages is right', /נכון/.test(await text(kp, '#pfoot .fb')), String(N.n + N.tol * 0.9));
  await kp.click('#pfoot [data-out="knew"]');
  await kp.waitForSelector('.rvp textarea');
  check('an explanation in words: write, then compare', await kp.locator('#pfoot [data-rv="model"]').count() === 1 && await kp.locator('#pfoot [data-rv="check"]').count() === 0);
  await kp.fill('.rvp textarea', 'מהירות היא וקטור.'); await kp.click('#pfoot [data-rv="model"]');
  check('an explanation in words: the model answer and what it must hold, then "איך יצא?"', norm(await text(kp, '.rv-model p')) === norm(O.m) && await kp.locator('.rv-model li').count() === O.sc.length && J(await kp.locator('#pfoot [data-out]').allInnerTexts()) === J(['ידעתי', 'חלקית', 'לא ידעתי']));
  await kp.click('#pfoot [data-out="hes"]');
  await kp.waitForSelector('.done-s', { timeout: 8000 }).catch(() => {});
  const ks = await srsOf(kp);
  check('"התלבטתי" and "חלקית" count as recalled, and bring the next review closer', /3 מתוך 3/.test(norm(await text(kp, '.done-s'))) && ks.srs.log[0].ok === 3, J(ks.srs.log[0]));
  check('kinds of question: no errors', k.errors.length === 0, k.errors.join(' | '));
  await k.ctx.close();

  /* on a phone */
  const m = await pr('/maslul/#/sys/practice', { width: 390, scheme: 'light' });
  check('practice on a phone: nothing scrolls sideways, the practice tab is on', await sideways(m.page) <= 0 && await m.page.locator('.tabbar .tab.on[href="#/sys/practice"]').count() === 1);
  if (SHOTS) await m.page.screenshot({ path: join(SHOTS, 'system-practice-390-light.png'), fullPage: true });
  await m.page.click('.rv-go .btn');
  await m.page.waitForSelector('.rvp .q-t', { timeout: 8000 }).catch(() => {});
  check('a session on a phone: nothing scrolls sideways', await sideways(m.page) <= 0);
  await m.ctx.close();
}

/* ---------- 10d. the personal area of the in-person system (#/sys/me) ---------- */
console.log('10d. the personal area of the in-person course');
const MED = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-me.json'), 'utf8'));
{
  const J = JSON.stringify, T = Math.floor((NOW.getTime() + 2 * 36e5) / DAY);
  const IN = { n: 'נועה', r: 1, c: true, t: true, k: true };
  const ME_ACCT = { email: 'noa@example.com', profile: { full_name: 'נועה לוי', phone: '050-0000000', registered_at: '2026-12-01', status: 'active', org: { org: 'גוף ישן' } },   /* saved before 2026-12-21: the form asks for a name and a phone only, so it is never shown */
    forms: { profile: [] }, enrollments: [{ status: 'approved', requested_role: 'trainee', cohort: 'מחזור י״ח', cohort_id: 1 }], staff: [] };
  const A = (ci, tk) => MED.ch['ap0' + ci].t[+tk.slice(1) - 1].a.map((x) => x[0]);
  const steps = (c, k) => c.lessons[k - 1].steps;
  const allRead = (c, ks) => Object.fromEntries(ks.flatMap((k) => Array.from({ length: steps(c, k) }, (_, j) => ['t' + k + '-s' + (j + 1), 1])));
  /* chapter 1: all four lessons and its exam passed (85); chapter 2: two lessons passed, the third tried (50) and left in the
     middle; ideas of lesson 1.1 at day 30 (lvl 4), of 1.2 at day 7 (lvl 2), of 1.3 at day 3 (lvl 1); practice on three days */
  function meRec() {
    const atoms = {};
    A(1, 't1').forEach((a) => { atoms[a] = { lvl: 4, learned: T - 60, due: T + 40, last: T - 2, fails: 0, seen: 5 }; });
    A(1, 't2').forEach((a, i) => { atoms[a] = { lvl: 2, learned: T - 20, due: T + 3, last: T - 4, fails: 0, seen: 3 }; });
    A(1, 't3').forEach((a, i) => { atoms[a] = { lvl: 1, learned: T - 10, due: i === 0 ? T - 3 : T + 1, last: i === 0 ? T - 40 : T - 3, fails: i === 0 ? 1 : 0, seen: 1 }; });
    const r2 = allRead(ch2, [1, 2]); r2['t3-s1'] = 1; r2['t3-s2'] = 0.5;
    const days = {}; [0, 1, 2, 3, 4, 5, 6].forEach((d) => { days[T - d] = [600, 1500, 0, 2400, 0, 0, 900][d]; });
    return {
      'campus:course:apollo:srs': J({ v: 1, atoms, days: { [T - 1]: 1, [T - 3]: 1, [T - 4]: 1 }, log: [{ d: T - 1, n: 12, ok: 9, up: 3 }, { d: T - 3, n: 12, ok: 12, up: 4 }] }),
      'campus:apollo-01:done': J({ t1: 1, t2: 1, t3: 1, t4: 1 }), 'campus:apollo-01:read': J(allRead(ch1, [1, 2, 3, 4])),
      'campus:apollo-01:quiz:t1': '1', 'campus:apollo-01:quiz:t2': '0.875', 'campus:apollo-01:quiz:t3': '0.8', 'campus:apollo-01:quiz:t4': '0.9',
      'campus:apollo-01:hist': J({ 'quiz:t2': [{ d: T - 9, s: 0.625 }, { d: T - 8, s: 0.875 }], exam: [{ d: T - 5, s: 0.85, c: {} }] }),
      'campus:apollo-01:exam': J({ score: 0.85, day: T - 5, best: 0.85, passed: true }),
      'campus:apollo-02:done': J({ t1: 1, t2: 1 }), 'campus:apollo-02:read': J(r2),
      'campus:apollo-02:quiz:t1': '0.75', 'campus:apollo-02:quiz:t2': '0.8', 'campus:apollo-02:quiz:t3': '0.5',
      'campus:apollo-02:pos': J({ anchor: 't3-s2', title: ch2.lessons[2].n, t: 1 }), 'campus:course:apollo:last': J({ chapter: 'apollo-02', t: 1 }),
      'campus:course:apollo:time': J({ days, by: { 'apollo-01': 9000, 'apollo-02': 3600 } }),
      'campus:course:apollo:riki': J({ topics: { 'apollo-01/t1': { best: 0.9, n: 2, proven: true }, 'apollo-01/t2': { self: 0.6, n: 1, gaps: [{ kind: 'hole', text: 'ריקי חושבת שבמסלול אין כבידה', anchor: 't2-s3' }] } } })
    };
  }
  WIDE.me = meRec();
  async function me(path, o = {}) {
    const v = await open(path, { note: o.note || IN, width: o.width, scheme: o.scheme, store: Object.assign({ 'etz7-state:solo': partway() }, o.store || meRec()), session: o.session || {}, more: { me: o.acct === undefined ? ME_ACCT : o.acct } });
    await v.page.waitForSelector('.me-hero, .empty', { timeout: 10000 }).catch(() => {});
    await v.page.waitForTimeout(150);
    return v;
  }
  const keys = (page) => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter((k) => /^campus:/.test(k)).sort().map((k) => [k, localStorage.getItem(k)])));

  /* the way in, and the links */
  /* a commander looks at a trainee's progress (the commanders' system opens #/sys/me/view): the same screen, read only */
  const BOSS = { n: 'יעל', r: 1, a: true, s: true, c: true };
  const VW = { name: 'חניכה לדוגמה', state: Object.assign({}, meRec(), { 'campus:apollo-01:done': '{"t1":1,"t2":1}' }), at: new Date(NOW.getTime() - 36e5).toISOString(), back: '#/sys/staff/trainees' };
  const vw = await open('/maslul/#/sys/me/view', { note: BOSS, store: { 'campus:apollo-05:done': '{"t1":1}' }, session: { 'campus-view': JSON.stringify(VW) } });
  await vw.page.waitForSelector('.me-hero', { timeout: 10000 }).catch(() => {});
  const vk = await keys(vw.page);
  check('me view: the trainee\'s name, read only, and the way back to the commanders\' system', /ההתקדמות של חניכה לדוגמה/.test(await text(vw.page, '.hello h1')) && await href(vw.page, '.peek .btn') === '#/sys/staff/trainees', await text(vw.page, '.hello h1'));
  check('me view: the trainee\'s record, not this browser\'s', (await text(vw.page, '.me-hero')).length > 0 && await vw.page.locator('details.me-ch[data-ch="ap01"]').count() === 1 && !(await vw.page.locator('#meAcct, [data-me="save"]').count()), await text(vw.page, '.me-hero'));
  check('me view: nothing is written to this browser', J(vk) === J({ 'campus:apollo-05:done': '{"t1":1}' }), J(vk));
  check('me view: the trainee\'s links do not open for the commander; the side bar marks the commanders\' system', !(await vw.page.locator('#main a[href^="#/sys/"]:not(.peek a)').count()) && await href(vw.page, '#sideNav .nav-i.on') === '#/sys/staff/today');
  check('me view: no errors', vw.errors.length === 0, vw.errors.join(' | '));
  if (SHOTS) await vw.page.screenshot({ path: join(SHOTS, 'system-me-view-1440-dark.png') });
  await vw.ctx.close();
  const vn = await open('/maslul/#/sys/me/view', { note: BOSS });
  await vn.page.waitForURL((u) => u.hash === '#/sys/staff/trainees', { timeout: 8000 }).catch(() => {});
  check('me view with nothing to show: back to the trainees of the commanders\' system', new URL(vn.page.url()).hash === '#/sys/staff/trainees', vn.page.url());
  await vn.ctx.close();
  const hm = await open('/maslul/#/sys', { note: IN, store: Object.assign({ 'etz7-state:solo': partway() }, meRec()) });
  check('me: the tile of the system home and the round button open the personal area here', await hm.page.locator('.tiles a.tile[href="#/sys/me"]').count() === 1 && await href(hm.page, '.cbar .av') === '#/sys/me', await href(hm.page, '.cbar .av'));
  await hm.ctx.close();
  const hc = await open('/maslul/', { note: IN });
  check('me: in the campus the round button opens the personal area of the campus', await href(hc.page, '.cbar .av') === '#/me', await href(hc.page, '.cbar .av'));
  await hc.ctx.close();

  /* a first visit: nothing learnt yet */
  const z = await me('/maslul/#/sys/me', { store: {} });
  const zt = norm(await text(z.page, 'main'));
  check('me before any lesson: what the area will show, and the first lesson as the next step', /כאן רואים הכול/.test(zt) && await href(z.page, '.me-next') === '#/sys/lesson/' + ch1.id + '/' + ch1.lessons[0].id, await href(z.page, '.me-next'));
  check('me before any lesson: no results yet, nothing to strengthen, ideas wait in the lessons', /עוד אין תוצאות/.test(await text(z.page, '#me-res')) && /ברגע שמתחילים/.test(await text(z.page, '#me-gaps')) && /302 רעיונות מחכים/.test(await text(z.page, '#me-mem')), await text(z.page, '#me-mem'));
  check('me before any lesson: every lesson at "עוד לא התחלתי", no chapter open', await z.page.locator('.me-cells i').count() === 69 && await z.page.locator('.me-cells i.lv0').count() === 69 && await z.page.locator('details.me-ch[open]').count() === 0);
  check('me before any lesson: the tab "אני" is on', await z.page.locator('.tabbar .tab.on[href="#/sys/me"]').count() === 1 || await z.page.locator('.tabbar').count() === 0);
  check('me before any lesson: no errors', z.errors.length === 0, z.errors.join(' | '));
  await z.ctx.close();

  /* partway: the picture of the record */
  const v = await me('/maslul/#/sys/me');
  const p = v.page, before = await keys(p);
  check('me: 6 of 69 lessons passed, in the ring', /6/.test(await text(p, '.me-ring b')) && /מתוך 69/.test(await text(p, '.me-ring')), await text(p, '.me-ring'));
  check('me: the next step is today\'s practice, which waits', await href(p, '.me-next') === '#/sys/practice' && /התרגול היומי מחכה/.test(await text(p, '.me-next')), await text(p, '.me-next'));
  const stt = (await p.locator('.me-st').allInnerTexts()).map(norm);
  check('me: the numbers: the streak (3, Friday and Saturday kept it), the week (1:30), the results (7 of 8 passed, average 81)', stt.length === 5 && stt[0].startsWith('3 ימים ברצף') && /1:30 שע׳/.test(stt[1]) && /^81 /.test(stt[3]) && /עברת 7 מתוך 8/.test(stt[3]), J(stt));
  const cells = (id) => p.$$eval('details.me-ch[data-ch="' + id + '"] .me-cells i', (a) => a.map((x) => +x.className.replace(/\D/g, '')));
  check('me: chapter 1, lesson by lesson: at day 30, at day 7, passed, passed', J(await cells('ap01')) === J([5, 4, 3, 3]), J(await cells('ap01')));
  check('me: chapter 2: two passed, one begun, the rest not yet', J((await cells('ap02')).slice(0, 4)) === J([3, 3, 1, 0]), J(await cells('ap02')));
  check('me: the chapter in progress is the one open, with its lessons', await p.locator('details.me-ch[open]').count() === 1 && await p.locator('details.me-ch[data-ch="ap02"][open] .me-l').count() === ch2.lessons.length);
  const l3 = norm(await p.locator('details.me-ch[data-ch="ap02"] .me-l').nth(2).innerText());
  check('me: the lesson tried: its result, the pass mark, the steps', /תוצאה 50/.test(l3) && /עוברים מ-80/.test(l3) && /1 מתוך/.test(l3), l3);
  await p.click('details.me-ch[data-ch="ap01"] > summary');
  check('me: a chapter opens on a press, with a medal for a passed chapter', await p.locator('details.me-ch[data-ch="ap01"][open]').count() === 1 && /ארד/.test(await text(p, 'details.me-ch[data-ch="ap01"] .me-medal')));
  check('me: teaching Riki: its link in the lesson, and the lesson taught', await href(p, 'details.me-ch[data-ch="ap01"] .me-riki') === '#/sys/riki/apollo-01/t1' && /לימדת את ריקי/.test(await text(p, 'details.me-ch[data-ch="ap01"] .me-riki')));
  const res = norm(await text(p, '#me-res'));
  check('me: the results: the chapter exam first, the lesson checks folded, the practice note', /מבחן התרגול של הפרק/.test(await text(p, '#me-res .me-xs .me-x.big')) && /85/.test(await text(p, '#me-res .me-x.big')) && /הבדיקות של השיעורים \(7\)/.test(res) && res.includes(SYS_NOTE), res.slice(0, 160));
  check('me: never "ציון"', noGrade(await text(p, 'main')));
  const gaps = await p.$$eval('#me-gaps .me-g', (a) => a.map((x) => [x.getAttribute('href'), x.innerText.replace(/\s+/g, ' ')]));
  check('me: to strengthen, first: the check of lesson 2.3, not passed yet', gaps.length && gaps[0][0] === '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[2].id && /50/.test(gaps[0][1]), J(gaps[0]));
  check('me: to strengthen: an idea gone weak (to the practice), and what Riki still holds', gaps.some((g) => /רעיון שנחלש/.test(g[1]) && /^#\/sys\/practice/.test(g[0])) && (gaps.some((g) => /ריקי חושבת שבמסלול אין כבידה/.test(g[1])) || /ריקי חושבת/.test(await text(p, '#me-gaps'))), J(gaps.map((g) => g[1].slice(0, 40))));
  const on = Object.keys(JSON.parse(await p.evaluate(() => localStorage.getItem('campus:course:apollo:srs'))).atoms).length;
  const seg = await p.$$eval('#me-mem .me-seg span', (a) => a.map((x) => +x.style.flexGrow || +x.style.flex.split(' ')[0]));
  check('me: memory by station counts every idea in the practice', seg.reduce((a, b) => a + b, 0) === on && /^3 /.test(norm(await text(p, '#me-mem .me-mst div'))), J(seg) + ' / ' + on);
  check('me: the week: seven days, today first marked', await p.locator('#me-week .rv-bar').count() === 7 && await p.locator('#me-week .rv-bar.now').count() === 1);
  const bd = await p.$$eval('#me-ach .me-bdg li', (a) => a.map((x) => [x.querySelector('b').innerText, x.classList.contains('got')]));
  const got = Object.fromEntries(bd);
  check('me: achievements: the first step, a whole chapter, Riki\'s teacher; not yet 90', got['הצעד הראשון'] && got['פרק שלם'] && got['מורה לריקי'] && got['תחנת 30'] && !got['90 ומעלה'] && !got['שבוע ברצף'], J(bd));
  check('me: a patch for each part, none yet', await p.locator('#me-ach .me-patch').count() === MED.parts.length && await p.locator('#me-ach .me-patch.got').count() === 0);
  await p.waitForSelector('#meAcct .me-kv', { timeout: 5000 }).catch(() => {});
  const ac = norm(await text(p, '#meAcct'));
  check('me: my details from the account: name, phone, the course approved, and nothing about an affiliation', /נועה לוי/.test(ac) && /050-0000000/.test(ac) && !/גוף ישן|שיוך/.test(ac) && /אושרה/.test(ac) && await href(p, '#meAcct a.btn') === '../account/index.html', ac.slice(0, 120));
  const dl = p.waitForEvent('download', { timeout: 5000 }).catch(() => null);
  await p.click('[data-me="save"]');
  const file = await dl;
  check('me: a copy of the record downloads', !!file && file.suggestedFilename() === 'apollo-progress.json', file && file.suggestedFilename());
  await p.click('#meAcct [data-me="out"]');
  check('me: "יציאה מהחשבון" signs out', await p.evaluate(() => window.__out === 1));
  const after = await keys(p);
  const changed = Object.keys(Object.assign({}, before, after)).filter((k) => before[k] !== after[k]);
  check('me: nothing in the record is written by looking', changed.length === 0, changed.join(', '));
  check('me: no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'system-me-1440-dark.png'), fullPage: true });
  await v.ctx.close();

  /* details that did not arrive, a signed-out browser, a file that did not arrive */
  const e1 = await me('/maslul/#/sys/me', { acct: null });
  check('me: no account details: how to sign in, the progress still shown', /עוד לא נכנסת לחשבון/.test(await text(e1.page, '#meAcct')) && await e1.page.locator('.me-hero').count() === 1);
  await e1.ctx.close();
  {
    const ctxx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
    await ctxx.addInitScript(() => { if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', '1'); localStorage.setItem('campus-ui', 'new'); });
    await ctxx.addInitScript(standIn, [IN, null, null]);
    const pg = await ctxx.newPage();
    let block = true;
    await pg.route(/apollo-me\.json/, (r) => block ? r.abort() : r.continue());
    await pg.goto(BASE + '/maslul/#/sys/me');
    await pg.waitForSelector('.empty', { timeout: 8000 }).catch(() => {});
    check('me: the data did not arrive: a clear message and a way to try again', /ההתקדמות לא נטענה/.test(await text(pg, '.empty')) && await pg.locator('[data-me="retry"]').count() === 1);
    block = false;
    await pg.click('[data-me="retry"]');
    await pg.waitForSelector('.me-hero', { timeout: 8000 }).catch(() => {});
    check('me: trying again draws the area', await pg.locator('.me-hero').count() === 1);
    await ctxx.close();
  }

  /* on a phone */
  const m = await me('/maslul/#/sys/me', { width: 390, scheme: 'light' });
  const top = (sel) => m.page.evaluate((q) => document.querySelector(q).getBoundingClientRect().top, sel);
  check('me on a phone: nothing scrolls sideways, the tab "אני" is on', await sideways(m.page) <= 0 && await m.page.locator('.tabbar .tab.on[href="#/sys/me"]').count() === 1);
  check('me on a phone: what to strengthen comes right after the numbers', await top('.me-stats') < await top('#me-gaps') && await top('#me-gaps') < await top('#me-und'));
  if (SHOTS) await m.page.screenshot({ path: join(SHOTS, 'system-me-390-light.png'), fullPage: true });
  await m.ctx.close();
}

/* ---------- 10e. Riki in the in-person system (#/sys/riki) ---------- */
console.log('10e. Riki');
const RKD = JSON.parse(await readFile(join(ROOT, 'apollo/riki/data.json'), 'utf8'));
{
  const J = JSON.stringify, T = Math.floor((NOW.getTime() + 2 * 36e5) / DAY);
  const IN = { n: 'נועה', r: 1, c: true, t: true, k: true };
  const RC1 = RKD.chapters[0], TP = RC1.topics[1];                       /* apollo-01 / t2 */
  const ALL = RKD.chapters.reduce((a, c) => a + c.topics.length, 0);
  const SVC = new URL(RKD.backend).origin;
  /* chapter 1 passed; lessons 2.1 and 2.2 passed; Riki taught lesson 1.1 (proven, 90) and checked 1.2 alone (60) */
  const rkStore = (more = {}) => Object.assign({
    'campus:apollo-01:done': J({ t1: 1, t2: 1, t3: 1, t4: 1 }), 'campus:apollo-02:done': J({ t1: 1, t2: 1 }),
    'campus:apollo-01:quiz:t1': '1', 'campus:apollo-01:quiz:t2': '0.875', 'campus:apollo-02:quiz:t1': '0.75', 'campus:apollo-02:quiz:t2': '0.8',
    'campus:course:apollo:riki': J({ v: 1, topics: { 'apollo-01/t1': { best: 0.9, n: 2, proven: '2026-12-10T08:00:00Z', last: { t: '2026-12-10T08:00:00Z', persona: 'new', mode: 'ai', score: 0.9 } }, 'apollo-01/t2': { self: 0.6, n: 1, last: { t: '2026-12-12T08:00:00Z', persona: 'manager', mode: 'self', score: 0.6 } } } })
  }, more);
  /* the service of Riki, answered here: status, turn, judge; every call is kept */
  function service(o = {}) {
    const calls = [];
    let n = 0;
    const handler = async (route) => {
      const q = route.request();
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type, authorization', 'access-control-allow-methods': 'POST, OPTIONS' };
      if (q.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      const b = JSON.parse(q.postData() || '{}');
      calls.push({ b, auth: q.headers().authorization || '' });
      let status = 200, j;
      if (b.action === 'status') j = o.status || { ready: true, model: 'm' };
      else if (b.action === 'turn') { if (o.turnFail) { status = 429; j = { error: o.turnFail }; } else { j = { say: 'רשמתי. ואם אין כוח בכלל? ' + (++n), note: 'הערה ' + n, emotion: 'happy' }; } }
      else if (b.action === 'judge') {
        const ids = TP.personas[b.persona] || [], hs = ids.map((id) => TP.holes.find((h) => h.id === id));
        j = { score: 0.8, pass: true, worked: 'הדוגמה עבדה.', missing: 'חסר הכיוון.', next: 'ללמד שוב.',
          holes: hs.map((h, i) => ({ id: h.id, belief: h.belief, fix: h.fix, anchor: h.anchor, closed: i > 0, quote: i > 0 ? 'ציטוט ' + i : '' })),
          quiz: TP.quiz.map((x, i) => ({ id: x.id, q: x.q, a: x.a, anchor: x.anchor, ok: i > 0, riki: i > 0 ? 'מהמחברת' : '' })) };
      }
      if (j && j.error && !o.turnFail) status = 401;
      await route.fulfill({ status, contentType: 'application/json', headers: cors, body: J(j || { error: 'bad' }) });
    };
    return { calls, handler };
  }
  async function rk(path, o = {}) {
    const svc = o.svc || service(o);
    const v = await open(path, { note: o.note || IN, width: o.width, scheme: o.scheme, store: Object.assign({ 'etz7-state:solo': partway() }, o.store || rkStore()), session: o.session || {}, riki: svc.handler });
    await v.page.waitForSelector('.rk-hero, .rk-choose, .empty', { timeout: 10000 }).catch(() => {});
    await v.page.waitForTimeout(200);
    return Object.assign(v, { svc });
  }
  const riki = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('campus:course:apollo:riki') || 'null'));

  const sh = await open('/maslul/#/sys', { note: IN, store: rkStore() });
  check('Riki: the tile of the system home opens it here', await sh.page.locator('.tile[href="#/sys/riki"]').count() === 1);
  await sh.ctx.close();

  /* the home of Riki */
  const h = await rk('/maslul/#/sys/riki');
  const hp = h.page;
  await hp.waitForSelector('.rk-status.on', { timeout: 5000 }).catch(() => {});
  check('Riki home: connected, after asking the service', /ריקי מחוברת/.test(await text(hp, '.rk-status')) && h.svc.calls.some((c) => c.b.action === 'status'));
  const st0 = h.svc.calls.find((c) => c.b.action === 'status');
  check('Riki home: the call carries the sign-in token, the course and this device', st0 && st0.auth === 'Bearer test' && st0.b.course === 'apollo' && /^[0-9a-f]{24}$/.test(st0.b.device || ''), J(st0));
  check('Riki home: the next one to teach: the last lesson passed and never taught (2.2)', await href(hp, '.rk-next .btn') === '#/sys/riki/apollo-02/t2' && /עברת את השיעור, ועוד לא לימדת/.test(await text(hp, '.rk-next')), await text(hp, '.rk-next'));
  check('Riki home: its chapter is the one open, with all its lessons', await hp.locator('details.rk-ch[open]').count() === 1 && await hp.locator('details.rk-ch[data-ch="apollo-02"][open] .rk-row').count() === RKD.chapters[1].topics.length);
  check('Riki home: what was taught, of all the lessons', norm(await text(hp, '.rk-list .card-h small')) === 'לימדת את ריקי 1 מתוך ' + ALL + ' שיעורים · ממוצע 90%', await text(hp, '.rk-list .card-h small'));
  await hp.click('details.rk-ch[data-ch="apollo-01"] > summary');
  const r1 = hp.locator('details.rk-ch[data-ch="apollo-01"] .rk-row');
  check('Riki home: a lesson proven, and one checked alone', /ok/.test(await r1.nth(0).getAttribute('class')) && /90%/.test(await r1.nth(0).innerText()) && /הוכח/.test(await r1.nth(0).innerText()) && /60%/.test(await r1.nth(1).innerText()) && /הערכה עצמית/.test(await r1.nth(1).innerText()));
  check('Riki home: lessons not passed yet are marked so, and still open', /later/.test(await hp.locator('details.rk-ch[data-ch="apollo-02"] .rk-row').nth(2).getAttribute('class')) && await hp.locator('details.rk-ch[data-ch="apollo-02"] .rk-row').nth(2).getAttribute('href') === '#/sys/riki/apollo-02/t3');
  check('Riki home: what is sent where, said before the first word', (await text(hp, '.rk-foot')).includes('Anthropic') && /אל תכתבו לריקי מידע אישי, מסווג או מבצעי/.test(await text(hp, '.rk-foot')));
  check('Riki home: no errors, nothing outside but the service', h.errors.length === 0 && h.outside.every((x) => x === SVC), h.errors.join(' | ') + ' ' + h.outside.join(' '));
  if (SHOTS) await hp.screenshot({ path: join(SHOTS, 'system-riki-1440-dark.png'), fullPage: true });
  await h.ctx.close();

  /* choose, teach, report */
  const t = await rk('/maslul/#/sys/riki/apollo-01/t2');
  const p = t.page;
  check('Riki choose: the lesson, three personas, a new one since the last talk', (await text(p, '.hello h1')) === TP.title && await p.locator('.rk-per').count() === RKD.personas.length && await p.locator('.rk-per[aria-checked="true"]').getAttribute('data-rk-p') === RKD.personas[0].id);
  check('Riki choose: back to the lesson, at its place', await href(p, '.rk-acts a.btn') === '#/sys/lesson/' + ch1.id + '/' + ch1.lessons[1].id);
  const n2 = (TP.personas[RKD.personas[1].id] || []).length;
  await p.click('.rk-per[data-rk-p="' + RKD.personas[1].id + '"]');
  check('Riki choose: another persona, and how many mistakes she brings', await p.locator('.rk-per[aria-checked="true"]').getAttribute('data-rk-p') === RKD.personas[1].id && (await text(p, '[data-rk-note]')).includes(n2 + ' טעויות'), await text(p, '[data-rk-note]'));
  await p.click('[data-rk="start"]');
  await p.waitForSelector('.rk-bub.n', { timeout: 5000 }).catch(() => {});
  const holes = (TP.personas[RKD.personas[1].id] || []).map((id) => TP.holes.find((x) => x.id === id));
  check('Riki teach: she opens with her first mistake', (await text(p, '.rk-bub.n')).includes(holes[0].belief.replace(/\.$/, '')), await text(p, '.rk-bub.n'));
  check('Riki teach: "סיימתי" waits for three explanations', await p.locator('[data-rk="finish"]').isDisabled() && /עוד 3 הסברים/.test(await text(p, '[data-rk-hint]')));
  for (let k = 1; k <= 3; k++) {
    await p.fill('#rk-in', 'הסבר מספר ' + k);
    if (k === 1) await p.press('#rk-in', 'Enter'); else await p.click('[data-rk-send]');
    await p.waitForFunction((n) => document.querySelectorAll('.rk-bub.n').length > n, k, { timeout: 5000 }).catch(() => {});
  }
  const turns = t.svc.calls.filter((c) => c.b.action === 'turn');
  check('Riki teach: each explanation goes to the service, with the talk and the notebook', turns.length === 3 && turns[2].b.chapter === 'apollo-01' && turns[2].b.topic === 't2' && turns[2].b.persona === RKD.personas[1].id && turns[2].b.message === 'הסבר מספר 3' && turns[2].b.notebook.length === 2 && turns[2].b.history.length === 5, J(turns.map((c) => c.b.message)));
  check('Riki teach: her answers and her notebook', await p.locator('.rk-bub.n').count() === 4 && await p.locator('.rk-bub.me').count() === 3 && await p.locator('[data-rk-nb] li').count() === 3 && /\(3\)/.test(await text(p, '.rk-nb summary')));
  await p.evaluate(() => window.dispatchEvent(new StorageEvent('storage', { key: 'campus:apollo-01:read' })));
  await p.waitForTimeout(150);
  check('Riki teach: a change from another tab does not wipe the talk', await p.locator('.rk-bub').count() === 7);
  check('Riki teach: "סיימתי" now', !(await p.locator('[data-rk="finish"]').isDisabled()));
  await p.click('[data-rk="finish"]');
  await p.waitForSelector('.rk-top', { timeout: 6000 }).catch(() => {});
  const jd = t.svc.calls.find((c) => c.b.action === 'judge');
  check('Riki report: the judge reads the talk and the notebook', jd && jd.b.history.length === 7 && jd.b.notebook.length === 3, J(jd && jd.b).slice(0, 200));
  check('Riki report: the level, proven, what was fixed and the notebook quiz', /80%/.test(await text(p, '.rk-ring')) && /השיעור הוכח/.test(await text(p, '.rk-verdict')) && await p.locator('.rk-its').first().locator('.rk-it').count() === holes.length && await p.locator('.rk-its').nth(1).locator('.rk-it.no').count() === 1);
  const back = await p.$$eval('.rk-back-to a', (a) => a.map((x) => x.getAttribute('href')));
  check('Riki report: where to go back: a step of the lesson', back.length >= 1 && back.every((x) => /^#\/sys\/lesson\/ap01\/L2(\/s\d+)?$/.test(x)), J(back));
  check('Riki report: never "ציון"', noGrade(await text(p, 'main')));
  const R = await riki(p), rr = R.topics['apollo-01/t2'];
  check('Riki record: the best AI result, proven, the self-check kept, the history', rr.best === 0.8 && !!rr.proven && rr.self === 0.6 && rr.n === 2 && rr.hist.length === 1 && rr.hist[0].mode === 'ai' && rr.last.persona === RKD.personas[1].id && rr.gaps.length === 2, J(rr).slice(0, 220));
  const act = await p.evaluate(() => JSON.parse(localStorage.getItem('campus:course:apollo:act') || 'null'));
  check('Riki record: the talk counts for the day', act && act.days && act.days[T] >= 3, J(act));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'system-riki-report-1440-dark.png'), fullPage: true });
  await p.click('[data-rk="again"]');
  check('Riki report: "ללמד שוב" with the next persona', await p.locator('.rk-per[aria-checked="true"]').getAttribute('data-rk-p') === RKD.personas[2 % RKD.personas.length].id);
  check('Riki: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.ctx.close();

  /* the quota is used: the message is kept, and the talk goes on as a self-check */
  const q = await rk('/maslul/#/sys/riki/apollo-02/t1', { turnFail: 'quota_device' });
  await q.page.waitForSelector('.rk-status.on', { timeout: 5000 }).catch(() => {});
  await q.page.click('[data-rk="start"]');
  await q.page.fill('#rk-in', 'הסבר שלא הגיע');
  await q.page.click('[data-rk-send]');
  await q.page.waitForSelector('.rk-bub.err', { timeout: 5000 }).catch(() => {});
  check('Riki quota: a clear message, the text kept to send again', /לתקרה היומית/.test(await text(q.page, '.rk-bub.err')) && await q.page.inputValue('#rk-in') === 'הסבר שלא הגיע' && await q.page.locator('[data-rk="toself"]').count() === 1);
  await q.page.click('[data-rk="toself"]');
  check('Riki quota: on as a self-check', /מצב תרגול עצמי/.test(await text(q.page, 'main .rk-status.off')));
  await q.ctx.close();

  /* no service: a self-check from start to end */
  const s = await rk('/maslul/#/sys/riki/apollo-02/t1', { status: { ready: false, why: 'not_configured' } });
  const sp = s.page;
  await sp.waitForSelector('.rk-status.off', { timeout: 5000 }).catch(() => {});
  check('Riki self: why, in a sentence', /השרת שלה עוד לא הופעל/.test(await text(sp, '.rk-status')));
  await sp.click('[data-rk="start"]');
  for (let k = 1; k <= 3; k++) { await sp.fill('#rk-in', 'תשובה ' + k); await sp.click('[data-rk-send]'); await sp.waitForTimeout(600); }
  check('Riki self: scripted questions, nothing sent anywhere', s.svc.calls.filter((c) => c.b.action !== 'status').length === 0 && await sp.locator('.rk-bub.n').count() === 4 && await sp.locator('[data-rk-nb] li').count() === 3);
  await sp.click('[data-rk="finish"]');
  check('Riki self: "לסיכום" waits until everything is marked', await sp.locator('[data-rk="sum"]').isDisabled());
  for (const b of await sp.$$('[data-rk-show]')) await b.click();
  for (const g of await sp.$$('.rk-mk')) await (await g.$$('button'))[0].click();
  check('Riki self: then it opens', !(await sp.locator('[data-rk="sum"]').isDisabled()));
  await sp.click('[data-rk="sum"]');
  check('Riki self: the summary of a self-check', /100%/.test(await text(sp, '.rk-ring')) && /הערכה עצמית/.test(await text(sp, '.rk-g')) && /נראה טוב/.test(await text(sp, '.rk-verdict')));
  const S2 = (await riki(sp)).topics['apollo-02/t1'];
  check('Riki self: stored apart, never as proven', S2.self === 1 && S2.best == null && !S2.proven && S2.hist[0].mode === 'self', J(S2));
  await s.ctx.close();

  /* an account the service does not take yet */
  const a = await rk('/maslul/#/sys/riki', { status: { error: 'register' } });
  await a.page.waitForSelector('.rk-status.off', { timeout: 5000 }).catch(() => {});
  check('Riki: an account to complete: what to do, and the link', /להיכנס קודם לקמפוס/.test(await text(a.page, '.rk-status')) && await href(a.page, '.rk-status a.btn') === '../account/index.html');
  await a.ctx.close();
  const u = await rk('/maslul/#/sys/riki/apollo-01/t99');
  await u.page.waitForFunction(() => location.hash === '#/sys/riki', null, { timeout: 5000 }).catch(() => {});
  check('Riki: an unknown lesson goes to the list', await u.page.evaluate(() => location.hash) === '#/sys/riki');
  await u.ctx.close();
  {
    const ctxx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
    await ctxx.addInitScript(() => { if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', '1'); localStorage.setItem('campus-ui', 'new'); });
    await ctxx.addInitScript(standIn, [IN, null, null]);
    const pg = await ctxx.newPage();
    let block = true;
    await pg.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
    await pg.route(/apollo\/riki\/data\.json/, (r) => block ? r.abort() : r.continue());
    await pg.goto(BASE + '/maslul/#/sys/riki');
    await pg.waitForSelector('.empty', { timeout: 8000 }).catch(() => {});
    check('Riki: the data did not arrive: a clear message and a way to try again', /ריקי לא נטענה/.test(await text(pg, '.empty')) && await pg.locator('[data-rk="retry"]').count() === 1);
    block = false;
    await pg.click('[data-rk="retry"]');
    await pg.waitForSelector('.rk-hero', { timeout: 8000 }).catch(() => {});
    check('Riki: trying again draws it', await pg.locator('.rk-hero').count() === 1);
    await ctxx.close();
  }

  /* a lesson opens at a step (the links of Riki and the personal area) */
  const ls3 = await open('/maslul/#/sys/lesson/' + ch1.id + '/' + ch1.lessons[1].id + '/s3', { note: IN, store: rkStore() });
  await ls3.page.waitForSelector('.chap .blog', { timeout: 10000 }).catch(() => {});
  check('a link to a place in a topic opens there', await ls3.page.evaluate(() => { const r = document.getElementById('sec-3').getBoundingClientRect(); return r.top < 260 && r.top > -40; }));
  await ls3.ctx.close();

  /* on a phone */
  const m = await rk('/maslul/#/sys/riki/apollo-01/t2', { width: 390, scheme: 'light' });
  await m.page.click('[data-rk="start"]');
  for (let k = 1; k <= 3; k++) { await m.page.fill('#rk-in', 'הסבר ארוך יותר על כוחות ותאוצה, מספר ' + k); await m.page.click('[data-rk-send]'); await m.page.waitForFunction((n) => document.querySelectorAll('.rk-bub.n').length > n, k, { timeout: 5000 }).catch(() => {}); }
  const box = await m.page.locator('#rk-in').boundingBox();
  check('Riki on a phone: nothing sideways, the notebook folded, the text box in view after a long talk', await sideways(m.page) <= 0 && await m.page.locator('details.rk-nb[open]').count() === 0 && box && box.y + box.height <= 844 - 70, J(box));
  if (SHOTS) await m.page.screenshot({ path: join(SHOTS, 'system-riki-390-light.png') });
  await m.ctx.close();
}

/* ---------- 11. widths ---------- */
console.log('11. widths');
const RIKI_SVC = new URL(RKD.backend).origin;                                     /* Riki asks her service whether she is connected */
const PAGES = ['/maslul/', '/maslul/#/course/apollo', '/maslul/#/in-person', '/maslul/#/sys', '/maslul/#/sys/course', '/maslul/#/sys/schedule', '/maslul/#/sys/practice', '/maslul/#/sys/checkin', '/maslul/#/practice', '/maslul/#/sys/practice/go', '/maslul/' + lessonHash(ch2, ch2.lessons[2]), '/maslul/#/exam/' + ch2.id, '/maslul/#/sys/me', '/maslul/#/sys/riki', '/maslul/#/sys/riki/apollo-01/t2'];
for (const width of [320, 360, 375, 390, 414, 480, 600, 700, 760, 761, 820, 900, 1024, 1100, 1180, 1280, 1440, 1920]) {
  const some = [320, 390, 760, 761, 1024, 1440].includes(width) ? PAGES : PAGES.slice(0, 7);
  for (const path of some) {
    const v = await open(path, { width, store: Object.assign({ 'etz7-state:solo': partway() }, /sys\/practice/.test(path) ? WIDE.rv : /sys\/me/.test(path) ? WIDE.me : {}), cal: WIDE.cal, att: WIDE.att });
    if (/schedule/.test(path)) await v.page.waitForSelector('.sc-board', { timeout: 8000 }).catch(() => {});
    if (/checkin/.test(path)) await v.page.waitForSelector('.ci-hist', { timeout: 8000 }).catch(() => {});
    if (/sys\/practice$/.test(path)) await v.page.waitForSelector('.rv-go', { timeout: 8000 }).catch(() => {});
    else if (/sys\/me$/.test(path)) await v.page.waitForSelector('.me-hero', { timeout: 8000 }).catch(() => {});
    else if (/sys\/riki/.test(path)) await v.page.waitForSelector('.rk-hero, .rk-choose', { timeout: 8000 }).catch(() => {});
    else if (/lesson|exam|practice/.test(path)) await v.page.waitForSelector('.stage .q-t, .stage .idea', { timeout: 10000 }).catch(() => {});
    const w = await sideways(v.page);
    check(`${width} ${path}: nothing scrolls sideways`, w <= 0, w + 'px');
    const cut = await v.page.evaluate(() => [...document.querySelectorAll('.btn, .tile, .chr-b, .tp, .tab, .opt, .hook, .nn, .ag-b, .tr-w, .sc-days button, .ci-now, .rv-go, .rv-st, .rv-row, .me-st, .me-next, .me-ch > summary, .me-x, .me-g, .rk-row, .rk-per, .rk-next')].filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 2).map((e) => e.className + ': ' + e.innerText.slice(0, 30)));
    check(`${width} ${path}: no button or card is cut`, cut.length === 0, cut.join(' | '));
    check(`${width} ${path}: no errors`, v.errors.length === 0, v.errors.join(' | '));
    check(`${width} ${path}: every file comes from the site itself`, v.outside.filter((o) => !(/sys\/riki/.test(path) && o === RIKI_SVC)).length === 0, v.outside.join(' '));
    await v.ctx.close();
  }
}

await browser.close();
server.close();
console.log((fail ? 'נכשל' : 'עבר') + ': "המסלול", הקמפוס החדש, ' + pass + ' בדיקות עברו' + (fail ? ', ' + fail + ' נכשלו' : ''));
process.exit(fail ? 1 : 0);
