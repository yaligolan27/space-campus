#!/usr/bin/env node
/* End-to-end check of the campus app (maslul/): the digital courses and the in-person system, walked the way a learner
   walks them.

     node tools/e2e_maslul.mjs [--only 5,10b] [--shots DIR]        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself and opens the real pages in a browser. Nobody signs in: the sign-in library is replaced by
   a small stand-in (the real one steps aside when window.CampusAuth is already there). No database is needed. The clock is
   fixed at Monday 14.12.2026, 10:20 in Israel. The answers come from the course content itself (the campus packs).
     1. the way in: one design, one address; what is left of the earlier switch is forgotten, the old pages have their own
     2. the home: the first visit (one question, two presses to the lesson, no zeros), then the topic to go on with, a round
        window per open course and one of the daily practice; three places in the bar and the rest under the user's letter
    2b. the same home for a trainee and for the staff of the in-person course: what leads to the course system
     3. the in-person courses: apart, each with its own system; what a member and someone outside see
     4. the home of a course: its chapters as round windows on a wheel, their topics, a course that is still being built
    4b. a low window (a page opened inside another app): the screens fit in it, and no chapter on the wheel is cut
     5. a topic, one scroll from its film to its quiz: what is kept, where the learner goes on, a quiz not passed; the photograph
        of a topic that was passed goes back into its round window, among the windows of the topics beside it
    5b. every line and question of every step of every chapter is on the learner's way, every topic opens with its film where
        there is one, and every quiz brings back a question of an earlier topic
    5c. a guess, the film of a topic (it plays at once), a phone that is turned in the middle, the opening and the end of a chapter
    5d. the words of a chapter (in the text, in their panel), its contents, the keys, a lesson on a phone
    5e. every screen of every chapter on a phone and in a low window: nothing is wider than its column, no picture is missing
    5f. the three ways to read a topic (a study page, an article, the whole screen), the list beside the words that closes, and
        the light mode: whatever is picked, the reader stays at the same words
    5g. what stands beside the words: the caption of a simulation, and a step that has no picture of its own
    5h. on the whole screen and back: a photograph that was pressed, a simulation on a phone, and the way back of the browser
    5i. the words of a film on a phone: large, under it, in two lines at most, and only when they are its own
     6. the practice exam of a chapter: from 70, the result kept, how every topic went, the round on what was missed,
        "מבחן תרגול" and "תוצאה", never "ציון"
    6b. the big practice exams of a digital course, one for every part and one for all of it: their questions, their rows on the page of the
        course, a try that is left in the middle and gone on with, another try with other questions, what was missed, the last of them all
     7. the daily practice of the campus: before any topic, with questions waiting, done for today, five more on request
    7b. its film: the photograph and the outlines of every day, the light that goes out in the evening, a day that was missed, the
        weekend, the tenth day and what comes after it; the film of a day is played, passed by a press, and seen once
     8. dark for whoever picked nothing, whatever the device asks for and whatever was chosen in the earlier design
    8b. the look each user picks: backgrounds, colours, fonts, the light mode; every word can be read in each of them
     9. on a phone: the tab bar, the course as a list, the lesson
    9b. on an iPhone: the floating glass tab bar, its lens (press, drag, leave), and the ordinary bar on any other phone
    10. the in-person system (#/sys), "a campus of one course" in the same screens: the way in, what someone outside sees, what
        is on now, today's attendance, the course, a lesson and an exam kept in the record its chapter pages keep (so its
        commanders see it)
   10b. its schedule and attendance screens
   10c. its daily practice: ideas open when a topic is passed, today's session (recall then choose, a number, an explanation
        in words, how sure, the missed ones again at the end), left in the middle and resumed (also on the old page), the
        streak, extra practice of one chapter that never moves the schedule
   10d. its progress, the screen of the campus on the record of the system: how far, the numbers, a star for every chapter, what
        to strengthen, topic by topic, the results, memory, time, achievements, a copy of the record; what is learnt shows at once,
        a commander reads the same screen, and nothing is written but the practice's own
   10e. Riki: the next topic to teach, personas, a talk with the service (answered by the test), the judge's report and the
        record, the quota, a self-check, an account to complete, a topic opened at a step, a phone
    11. 18 widths, from 320 to 1920: every screen is there, nothing scrolls sideways, no button is cut, no errors, every file
        from the site itself
    12. a weak line: the photograph of the screen comes before what may be needed next, a topic shows its first picture before the
        page of its simulations is asked for, and the line that says it is loading does not move
    13. a browser of before 2023, which does not mix colours: old.js works every one of them out, and the screen is the same
    14. on paper: a topic, its concept map and the glossary print whole, dark on white, the same text from every way of reading, a week
        of the schedule on one page, and the progress as a list
    15. a contrast theme of Windows: what is said by a ground alone (picked, on, done) is still seen
    16. a tab that stays open: overnight, while the same person learns on another device, and while the staff open the attendance or
        an exam. It says what a page opened right now says, and nothing moves under the hand. A screen that was left is let go */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, readdir, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FAINT, SIDES, UNDER } from './faint.mjs';
import * as LS from './lesson_steps.mjs';                                      /* how a check walks the screen of a lesson */
import { farOf, says, sysTopics } from './far.mjs';                            /* how much is behind and how much is left, counted here by itself */

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null;
const ROOT = resolve(here, 'dist');
const ONLY = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
const on = (part, name) => { const run = !ONLY || ONLY.includes(part); if (run) console.log(part + '. ' + name); return run; };
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt; charset=utf-8' };

const server = createServer(async (req, res) => {
  try {
    const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    let f = join(ROOT, p);
    if (!f.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    if ((await stat(f)).isDirectory()) f = join(f, 'index.html');
    const body = await readFile(f), head = { 'content-type': TYPES[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store', 'accept-ranges': 'bytes' };
    const part = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || ''), from = part ? +part[1] : 0;      /* a part of a film, as the site gives it: without it a film cannot be moved to another place */
    if (part && from < body.length) {
      const to = part[2] ? Math.min(+part[2], body.length - 1) : body.length - 1;
      res.writeHead(206, { ...head, 'content-range': `bytes ${from}-${to}/${body.length}`, 'content-length': to - from + 1 }).end(body.subarray(from, to + 1)); return;
    }
    res.writeHead(200, head).end(body);
  } catch (e) { res.writeHead(404).end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;

let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail ? '   ' + detail : '')); } }
if (SHOTS) await mkdir(SHOTS, { recursive: true });

const C = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo.json'), 'utf8'));
const CARDS = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-cards.json'), 'utf8')).cards;
/* the other questions of each idea, and with them every question that the daily practice can ask, each under the name of its idea */
const LATER = {};
for (const c of C.chapters) LATER[c.id] = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-cards/' + c.id + '.json'), 'utf8'));
const ASKED = CARDS.flatMap((c) => [c, ...(LATER[c.ch][c.id] || []).map((q) => ({ ...c, ...q }))]);
const PACK = {};
async function pack(id) { return PACK[id] || (PACK[id] = JSON.parse(await readFile(join(ROOT, 'hub/packs/apollo/' + id + '.json'), 'utf8'))); }
const NOW = new Date('2026-12-14T08:20:00Z');                                  /* Monday, 10:20 in Israel */
const DAY = 864e5, TODAY = '2026-12-14';
const ago = (days) => new Date(NOW.getTime() - days * DAY).toISOString();
const ch1 = C.chapters[0], ch2 = C.chapters[1];
/* the other courses of the campus that are open to every learner: none of them is named in this test */
const CATALOG = JSON.parse(await readFile(join(ROOT, 'maslul/data/catalog.json'), 'utf8')).courses;
const OTHERS = CATALOG.filter((e) => e.id !== 'apollo' && e.status === 'live');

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
   more: what the attendance calls answer (check: the answer of check_in, after: my_attendance once marked, fail: a call that fails),
   what any other call answers (say: {its name: the answer}, kept in window.__say, where a test can change it)
   and what the account answers (me: the details of the account; signOut leaves window.__out);
   every call is kept in window.__rpc */
function standIn([note, att, more]) {
  more = more || {};
  window.__rpc = []; window.__say = more.say;
  var now = function () { return window.__att !== undefined ? window.__att : att; };
  window.CampusAuth = {
    wanted: function () { return !!note; },
    session: function () { return Promise.resolve(note ? { access_token: 'test' } : null); },
    hint: function () { return note; },
    me: function () { return Promise.resolve(more.me || null); },
    signOut: function () { window.__out = 1; },
    rpc: function (fn, args) {
      window.__rpc.push([fn, args || null]);
      if (window.__say && fn in window.__say) return Promise.resolve(window.__say[fn]);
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
async function open(path, { width = 1440, height = 0, scheme = 'dark', note = /#\/sys(\/|$)/.test(path) ? TRAINEE : SELF, store = {}, ui = null, session = {}, att = null, cal = null, more = null, geo = null, riki = null, ua = null, motion = 'reduce', from = browser, now = NOW, dpr = 1, touch = width <= 760, safe = null } = {}) {
  const phone = width <= 760;
  const ctx = await from.newContext({ viewport: { width, height: height || (phone ? 844 : 900) }, isMobile: touch, hasTouch: touch, colorScheme: scheme, deviceScaleFactor: dpr,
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
  await page.clock.setFixedTime(now);
  const errors = [], outside = [], asked = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== BASE) outside.push(u.origin); else asked.push(u.pathname); });
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  if (riki) await page.route(/\/functions\/v1\/riki$/, riki);                  /* the service of Riki, answered by the test (10e) */
  /* the course calendar: an answer, a function of the address (it may carry ?sample=1), or 'abort' for no connection */
  if (cal) await page.route(/\/api\/apollo-schedule(\?|$)/, (r) => { const b = typeof cal === 'function' ? cal(r.request().url()) : cal;
    return b === 'abort' ? r.abort() : r.fulfill({ status: b._status || 200, contentType: 'application/json', body: JSON.stringify(b) }); });
  if (safe) await camera(page, safe);
  await page.goto(BASE + path, { waitUntil: 'load' });
  if (/^\/(maslul|old)\//.test(path)) await page.waitForSelector('#app:not([aria-busy])', { timeout: 15000, state: /#\/lesson/.test(path) ? 'attached' : 'visible' }).catch(() => {});      /* the older pages have no #app, and a lesson lies over the whole screen: there it has no size of its own */
  await page.waitForTimeout(250);
  return { ctx, page, errors, outside, asked };
}
/* the room that a phone keeps for itself: at the top for its camera when it stands, the same at both sides when it lies, and at the foot. Before a new size of the window:
   a phone gives both at once, and what is laid out by hand is laid out when the size changes */
const camera = async (page, { top = 0, right = 0, bottom = 0, left = 0 }) => (await page.context().newCDPSession(page)).send('Emulation.setSafeAreaInsetsOverride', { insets: { top, right, bottom, left } });
/* against the screen, not the window: on an emulated phone innerWidth grows together with a page that is too wide */
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth - Math.min(innerWidth, screen.width));
/* the round windows of a screen (its courses, or the wheel of a course), as they are read: the name, what is said under it, the percent inside, the ring */
const windowsOf = (page, sel) => page.locator(sel).evaluateAll((a) => a.map((e) => {
  const t = (q) => { const x = e.querySelector(q); return x ? x.textContent.replace(/[\u00a0\u2060]/g, ' ').replace(/ +/g, ' ').trim() : ''; }, p = e.querySelector('.rg .p');
  return { id: e.getAttribute('data-course') || e.getAttribute('data-ch'), on: e.getAttribute('aria-pressed'), b: t('.t b') || t('b:not(.pw b)'), s: t('small'), pc: t('.pw-p'), ring: p ? parseFloat(p.getAttribute('stroke-dasharray')) : 0 };
}));
/* the line of a whole course: what is written over it, and its parts, one for each chapter: how long, how much of it is full (0 to 100), the chosen one */
const lineOf = (page) => page.evaluate(() => {
  const e = document.querySelector('.cl'); if (!e) return null;
  const all = [...e.querySelectorAll('.cl-l i')], w = all.map((i) => i.getBoundingClientRect().width), sum = w.reduce((a, x) => a + x, 0);
  return { n: e.querySelector('.cl-t span').textContent, pc: (e.querySelector('.cl-t b') || { textContent: '' }).textContent, s: e.querySelector('.cl-t small').textContent, label: e.getAttribute('aria-label'),
    parts: all.map((i, k) => ({ id: i.getAttribute('data-of'), w: w[k] / sum, f: i.firstChild ? parseFloat(i.firstChild.style.width) : 0, on: i.classList.contains('on'), done: i.classList.contains('d') })) };
});
/* the line says what the count says: the percent, the time, the length of every part and how full it is */
const lineIs = (l, st, chapters, fast) => { const a = farOf(st, chapters, fast); return !!l && l.pc === a.pc && says(l.s, a.left) && l.parts.length === chapters.length && l.parts.every((p, i) => { const c = farOf(st, [chapters[i]], fast); return p.id === chapters[i].id && Math.abs(p.w - c.all / a.all) < 0.012 && Math.abs(p.f - 100 * c.f) < 0.2 && p.done === (c.f === 1); }); };
const DATA = {};
const chaptersOf = async (id) => DATA[id] || (DATA[id] = JSON.parse(await readFile(join(ROOT, 'maslul/data/' + id + '.json'), 'utf8')).chapters);
/* every row of the screen opened and scrolled, in a low window and on a phone: the words pass under the bar, not over its words */
async function under(page) {
  const was = page.viewportSize(), out = [];
  for (const [width, height] of [[1295, 600], [390, 844]]) { await page.setViewportSize({ width, height }); await page.waitForTimeout(150); out.push(...(await page.evaluate(UNDER)).map((x) => width + ': ' + x)); }
  await page.setViewportSize(was);
  return out;
}
/* how the launcher of the daily practice stands on the screen (PADS in app.js, streak.js): the photograph of the pad (pic: the model, and how many of its parts), the
   part of today that hangs over it (part, or the fuel that rises) with its outline, the outlines of what goes at midnight or went after a missed day (gone), what it
   says (s), the large number (n), and the lines of the way: built, waiting, and those that go at midnight */
const padOf = (page) => page.evaluate(() => {
  const q = (x) => document.querySelector(x), e = [...document.querySelectorAll('#bg .df.on')].pop(), n = q('.df-n b i:last-child'), many = (c) => document.querySelectorAll('.df-t i.' + c).length;
  const name = (l) => (/([\w-]+)\.webp/.exec(l && l.style.backgroundImage || '') || ['', ''])[1], on = (c) => (e ? name(e.querySelector(c)) : '');
  return { pic: e ? (/([\w-]+)\.webp/.exec(e._src) || [])[1] : '', part: on('.dp-u.on .dp-p') || on('.dp-n.fuel'), line: on('.dp-o.on'), gone: e ? [...e.querySelectorAll('.dp-x.on')].map(name).sort().join() : '', s: e ? e.dataset.s : '', n: n ? +n.textContent : null,
    built: many('d'), waits: many('t'), goes: many('x') };
});
const padIs = async (page, want) => { let f = {}; for (let k = 0; k < 40; k++) { f = await padOf(page); if (Object.keys(want).every((x) => f[x] === want[x])) return true; await page.waitForTimeout(100); } console.log('        ' + JSON.stringify(f)); return false; };
/* the window of the daily practice on a home: its photograph, and the ring round it: how many of the five practices are behind, whether one waits, and what goes at midnight */
const dayOf = (page) => page.evaluate(() => {
  const e = document.querySelector('a.day'), lines = (c) => { const x = e.querySelector('.df-p circle.' + c); return x ? x.getAttribute('stroke-dasharray').split(' ').length / 2 : 0; };
  return { pic: (/([\w-]+)\.webp/.exec(e.querySelector('.df-p img').getAttribute('src')) || [])[1], built: lines('d'), waits: lines('t'), goes: lines('x') };
});
const text = (page, sel) => page.locator(sel).first().innerText().then((t) => t.replace(/\u2060/g, '').replace(/\u00a0/g, ' '), () => '');      /* without the signs that hold two words on one line */
const href = (page, sel) => page.locator(sel).first().getAttribute('href').catch(() => null);
const record = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('etz7-state:solo') || 'null'));
const lessonHash = (c, L) => '#/lesson/' + c.id + '/' + L.id;
const norm = LS.norm;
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

/* turns the wheel of chapters through every one of them, and says which two names, of those that can be read, stand on one another */
const touching = (page) => page.evaluate(async () => {
  const box = document.querySelector('.chs'), all = [...box.querySelectorAll('button')], bad = new Set();
  for (const b of all) {
    const li = b.parentNode; box.scrollTop = li.offsetTop + li.offsetHeight / 2 - box.clientHeight / 2; await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const at = all.map((e) => { const g = document.createRange(); g.selectNodeContents(e.querySelector('.t')); const r = g.getBoundingClientRect(); return +getComputedStyle(e).opacity < 0.35 || r.bottom < 60 || r.top > innerHeight - 4 ? null : { n: e.querySelector('b').textContent, r }; });
    at.forEach((a, k) => { const c = at[k + 1]; if (a && c && a.r.bottom - c.r.top > 3 && Math.min(a.r.right, c.r.right) > Math.max(a.r.left, c.r.left)) bad.add(a.n + ' / ' + c.n + ' ' + Math.round(a.r.bottom - c.r.top)); });
  }
  return [...bad];
});

/* an address changes a moment before the screen does: waits for both */
const went = async (page, hash, ms = 5000) => {
  await page.waitForFunction((x) => location.hash === x, hash, { timeout: ms }).catch(() => {});
  await page.evaluate(() => new Promise((r) => { setTimeout(() => requestAnimationFrame(() => setTimeout(r)), 60); })).catch(() => {});
};

/* ---------- 1. the way in ---------- */
if (on('1', 'the way in')) {
  /* one site, one design (the user, 12-14 21:45 IL): the address of the site is the campus; the previous version has its own
     entrance (/old/); no switch, and neither version sends into the other */
  const o = await open('/');
  await o.page.waitForURL((u) => u.pathname === '/maslul/', { timeout: 15000 }).catch(() => {});
  await o.page.waitForSelector('#bar', { timeout: 15000 }).catch(() => {});
  check('the address of the site opens the campus in its one design', new URL(o.page.url()).pathname === '/maslul/' && await o.page.locator('main.pick').count() === 1, o.page.url());
  await o.ctx.close();
  const y = await open('/?to=sys', { note: TRAINEE });
  await went(y.page, '#/sys', 15000);
  await y.page.waitForSelector('#bar', { timeout: 15000 }).catch(() => {});
  check('?to=sys (the address of the course system) opens the in-person system', new URL(y.page.url()).pathname === '/maslul/' && new URL(y.page.url()).hash === '#/sys' && /אפולו/.test(await text(y.page, '#bar .brand')), y.page.url());
  await y.ctx.close();
  const v = await open('/maslul/?ui=old', { ui: 'old', store: { 'campus-ui-switch': '1' } });
  const s = await v.page.evaluate(() => ({ ui: localStorage.getItem('campus-ui'), shown: localStorage.getItem('campus-ui-switch'), path: location.pathname + location.search, sw: !!document.querySelector('.uisw'), app: !!document.querySelector('#bar') }));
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
if (on('2', 'the campus home')) {
  const J = JSON.stringify, ALL = [CATALOG.find((e) => e.id === 'apollo'), ...OTHERS];
  /* the first visit asks one question, and one press is already the first lesson */
  const fresh = await open('/maslul/', { note: LEARNER });
  const p = fresh.page;
  check('the first visit asks one question, by the first name', norm(await text(p, 'main.pick h1')) === 'דנה, באיזה קורס מתחילים?', await text(p, 'main.pick h1'));
  const wins = await p.locator('.pick .win').evaluateAll((a) => a.map((e) => ({ id: e.getAttribute('data-course'), t: e.innerText, h: e.querySelector('a.btn').getAttribute('href'), im: e.querySelector('img').getAttribute('src'), ok: e.querySelector('img').naturalWidth > 0 })));
  const long = {}; for (const e of ALL) long[e.id] = farOf({}, await chaptersOf(e.id)).all;
  check('the first visit: every open course is a window to its own photograph, with its name, what it is about and how long it is', wins.length === ALL.length && ALL.every((e, i) => wins[i].id === e.id && wins[i].t.includes(e.name) && wins[i].t.includes(e.line) && says((wins[i].t.split(e.chapters + ' פרקים, ')[1] || '').split('\n')[0], long[e.id]) && wins[i].ok) && new Set(wins.map((x) => x.im)).size === wins.length, J(wins));
  check('the first visit: a course that is still being built says that more chapters are on the way', ALL.every((e, i) => /ועוד פרקים בדרך/.test(wins[i].t) === !!e.building), J(wins.map((x) => x.t)));
  check('the first visit: the button of a course opens its first chapter at its opening', wins.every((x) => /^#\/lesson\/[a-z]{2,3}01\/open$/.test(x.h)) && wins[0].h === '#/lesson/' + ch1.id + '/open', J(wins.map((x) => x.h)));
  check('the first visit: no other places yet, there is nothing in them; the account is there', !(await p.locator('.nav-i, .tab').count()) && await p.locator('#bar [data-who]').isVisible());
  check('no errors', fresh.errors.length === 0, fresh.errors.join(' | '));
  await p.click('.pick .win >> nth=0 >> a.btn');
  await p.waitForSelector(LS.NOW, { state: 'attached', timeout: 10000 }).catch(() => {});
  check('the first visit: two presses from the home to the lesson', new URL(p.url()).hash === '#/lesson/' + ch1.id + '/open' && /^(film|cover)$/.test(await LS.at(p)), p.url());
  await fresh.ctx.close();
  /* an opening that was read is kept on the browser with the account that read it */
  for (const [who, screen] of [['somebody-else', 'pick'], ['me', 'home']]) {
    const b = await open('/maslul/', { note: LEARNER, store: { 'campus-sync': J({ uid: 'me', pull: 0, k: {} }), 'maslul:open': J({ [ch1.id]: NOW.getTime() - DAY, acct: who }) } });
    check('an opening that ' + (who === 'me' ? 'I read is a beginning' : 'another account read on this browser is not mine: the first visit is a first visit'), await b.page.locator('main.' + screen).count() === 1 && b.errors.length === 0, await b.page.getAttribute('main', 'class'));
    await b.ctx.close();
  }

  const v = await open('/maslul/', { store: { 'etz7-state:solo': partway() } });
  const q = v.page;
  const L3 = ch2.lessons[2], left = Math.max(1, Math.round(L3.min * 0.6)), n = 12;                 /* 12 questions wait (partway) */
  check('partway: the home opens on the topic the learner is in, and how long it still takes', norm(await text(q, '#lead h1')) === L3.n && norm(await text(q, '#lead p')) === 'פרק ' + ch2.num + ', עצרת באמצע הנושא. נשארו ' + left + ' דקות.', await text(q, '#lead'));
  check('partway: one main button on the screen, "להמשיך", into that topic', await q.locator('#main .btn').count() === 1 && norm(await text(q, '#lead .btn')) === 'להמשיך' && await href(q, '#lead .btn') === lessonHash(ch2, L3), await href(q, '#lead .btn'));
  check('partway: beside it the way to all the chapters', await href(q, '#lead a.lnk') === '#/course/apollo', await text(q, '#lead a.lnk'));
  const pic = await q.evaluate(() => { const i = document.querySelector('#bg img, #bg [style*="url"]'); return i ? (i.getAttribute('src') || i.getAttribute('style')) : ''; });
  check('partway: the photograph of the course fills the screen', pic.includes(ALL[0].wall.split('/').pop().split('?')[0]), pic);
  const tiles = await windowsOf(q, '.crss .crs[data-course]'), far = farOf(partway(), C.chapters);
  check('my courses: every open course is a round window, and the one the learner is in is chosen', J(tiles.map((x) => x.id)) === J(ALL.map((e) => e.id)) && J(tiles.map((x) => x.on)) === J(ALL.map((e) => String(e.id === 'apollo'))), J(tiles));
  check('how much of the course is behind: in percent inside its window and on its ring, and under its name the time that is left', tiles[0].pc === far.pc && Math.abs(tiles[0].ring - 100 * far.f) < 0.2 && /^נשאר[וה] /.test(tiles[0].s) && says(tiles[0].s, far.left), J([tiles[0], far]));
  check('a course that was not begun: how long it is, and no zero', (await Promise.all(tiles.slice(1).map(async (x) => !x.pc && !x.ring && /^(\d+ שעות|שעתיים|שעה|\d+ דקות)/.test(x.s) && says(x.s, farOf({}, await chaptersOf(x.id)).all)))).every(Boolean), J(tiles.slice(1)));
  check('the daily practice, a round window at the foot: ' + n + ' questions, 3 days in a row, and straight into them; round it the three parts that stand on the pad and the one that waits', norm(await text(q, 'a.day small')) === n + ' שאלות, רצף של 3 ימים' && await href(q, 'a.day') === '#/practice/go' && J(await dayOf(q)) === J({ pic: '1-3', built: 3, waits: 1, goes: 0 }), await text(q, 'a.day') + J(await dayOf(q)));
  const all = await q.locator('#app').innerText();
  check('no schedule and no attendance in the digital campus, and no in-person course among the courses', !/לוח הזמנים|נוכחות|אני כאן/.test(all) && !(await q.locator('[data-course="sys"], #main [href*="apollo-system"]').count()) && !v.asked.some((u) => /apollo-schedule/.test(u)), v.asked.filter((u) => /api/.test(u)).join(' '));
  check('three places in the menu, and the practice has a red circle while it waits', J(await q.locator('#bar .nav-i').evaluateAll((a) => a.map((e) => [e.getAttribute('href'), e.firstChild.textContent, !!e.querySelector('.badge')]))) === J([['#/', 'הקורסים', false], ['#/practice', 'תרגול יומי', true], ['#/me', 'ההתקדמות שלי', false]]));
  check('the menu marks the place that is open, and only it', await href(q, '#bar .nav-i[aria-current="page"]') === '#/' && await q.locator('#bar [aria-current]').count() === 1);
  await q.click('#bar [data-who]');
  check('everything else waits under the letter of the user: the settings, the in-person courses, the two ways to write to the team, signing out', await q.locator('#whoMenu').isVisible() && norm(await text(q, '#whoMenu .menu-h')) === 'נועה לומד/ת' &&
    J(await q.locator('#whoMenu a.menu-i').evaluateAll((a) => a.map((e) => e.getAttribute('href')))) === J(['#/settings', '#/in-person', '#/contact', '#/request-course']) && await q.locator('#whoMenu [data-out]').isVisible(), norm(await text(q, '#whoMenu')));
  await q.keyboard.press('Escape');
  check('Escape closes it, and the letter has the focus again', await q.locator('#whoMenu').isHidden() && await q.evaluate(() => document.activeElement === document.querySelector('[data-who]')));
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await q.screenshot({ path: join(SHOTS, 'home-1440.png') });
  /* another window: its words and its photograph come to the screen, and the chosen one again goes into it */
  const other = OTHERS[0];
  if (other) {
    await q.click('.crs[data-course="' + other.id + '"]');
    await q.waitForFunction((t) => document.querySelector('#lead h1').textContent === t, other.name, { timeout: 5000 }).catch(() => {});
    check('a press on another course brings its words and its photograph to the screen; nothing else is drawn again', norm(await text(q, '#lead h1')) === other.name && norm(await text(q, '#lead p')) === norm(other.line) && await href(q, '#lead .btn') === '#/lesson/' + other.prefix + '01/open' && new URL(q.url()).hash === '' &&
      await q.locator('.crs[aria-pressed="true"]').getAttribute('data-course') === other.id && await q.evaluate((w) => [...document.querySelectorAll('#bg img, #bg [style*="url"]')].some((i) => (i.getAttribute('src') || i.getAttribute('style')).includes(w)), other.wall.split('/').pop().split('?')[0]), await text(q, '#lead'));
    await q.click('.crs[data-course="apollo"]');
    await q.waitForFunction((t) => document.querySelector('#lead h1').textContent === t, L3.n, { timeout: 5000 }).catch(() => {});
  }
  await q.click('.crs[data-course="apollo"]');
  await q.waitForSelector('.chs', { timeout: 5000 }).catch(() => {});
  check('a press on the chosen course goes into it', new URL(q.url()).hash === '#/course/apollo' && await q.locator('.chs').count() === 1, q.url());
  await q.goBack(); await q.waitForSelector('#lead', { timeout: 5000 }).catch(() => {});
  check('back goes back to the campus home', new URL(q.url()).hash === '' && await q.locator('.crss').count() === 1, q.url());
  /* one count for all of them: whatever screen says how far the course is, it says the same percent and the same time */
  const same = { home: [tiles[0].pc, tiles[0].s] }, at = async (h, sel) => { await q.evaluate((x) => { location.hash = x; }, h); await q.waitForSelector(sel, { timeout: 5000 }).catch(() => {}); };
  await at('#/course/apollo', '.cl'); const cl = await lineOf(q); same.course = [cl.pc, cl.s];
  await at('#/courses', 'main.walls .win');
  const walls = Object.fromEntries(await q.locator('main.walls .win[data-course]').evaluateAll((a) => a.map((e) => { const s = e.querySelector('small'), b = s.querySelector('b'), m = e.querySelector('.meter i'), pc = b ? b.textContent : ''; return [e.getAttribute('data-course'), { pc, s: s.textContent.slice(pc.length).trim(), m: m ? parseFloat(m.style.width) : 0 }]; })));
  same.courses = [walls.apollo.pc, walls.apollo.s];
  const un = await under(q); check('all the courses, a few of them: the words pass under the bar, not over its logo and its words', !un.length, un.slice(0, 3).join(' | '));
  await at('#/me', 'main.mp .mp-p'); same.me = [norm(await text(q, '.mp-c span')), norm(await text(q, '.mp-p')).replace(/^.*\. (?=נשאר)|\.$/g, '')];
  check('the home, the course, the list of all the courses and the progress say the same percent and the same time', J(same.home) === J([far.pc, tiles[0].s]) && Object.values(same).every((x) => J(x) === J(same.home)), J(same));
  check('the list of all the courses: a line as full as the percent, and a course that was not begun says its chapters and how long it is, with no line', walls.apollo.m === parseFloat(far.pc) && ALL.slice(1).every((e) => !walls[e.id].pc && !walls[e.id].m && walls[e.id].s.startsWith(e.chapters + ' פרקים, ') && says(walls[e.id].s, long[e.id])), J(walls));
  await v.ctx.close();

  const d = await open('/maslul/', { store: { 'etz7-state:solo': partway({ cards: 'later', today: true }) } });
  check('practice done for today: the window says so, 4 days in a row, and none of them waits', norm(await text(d.page, 'a.day small')) === 'הושלם להיום, רצף של 4 ימים' && J(await dayOf(d.page)) === J({ pic: '1-4', built: 4, waits: 0, goes: 0 }) && await href(d.page, 'a.day') === '#/practice' && !(await d.page.locator('#bar .badge').count()), await text(d.page, 'a.day'));
  await d.ctx.close();
  const f = await open('/maslul/', { store: { 'etz7-state:solo': partway({ cards: 'later', last: 2 }) } });
  check('nothing waits and today is not counted yet: the window offers five questions, and leads to the practice', norm(await text(f.page, 'a.day small')) === 'חמש שאלות לחיזוק, רצף של 3 ימים' && await href(f.page, 'a.day') === '#/practice', await text(f.page, 'a.day'));
  await f.ctx.close();
  /* the greeting of the morning is gone, and so is every zero: a course that was opened and not finished says so in words */
  const some = { v: 1, topics: { [ch1.id]: { lessons: { L1: { parts: { pos: { maslul: 0.3 } }, mstep: 2 } } } }, cards: {}, days: {}, evidence: [] };
  const h0 = await open('/maslul/', { store: { 'etz7-state:solo': J(some) } }), w0 = (await windowsOf(h0.page, '.crs[data-course="apollo"]'))[0], a0 = farOf(some, C.chapters);
  check('a course whose first topic was only begun: 1% and the time that is left, and the practice waits for the first topic, with no zeros on the screen', a0.f < 0.005 && w0.pc === '1%' && /^נשארו /.test(w0.s) && says(w0.s, a0.left) && /אחרי הנושא הראשון/.test(await text(h0.page, 'a.day')) && !/(^|\D)0(\D|$)/.test(await text(h0.page, '#main')), J([w0, a0]) + await text(h0.page, '#main'));
  await h0.ctx.close();
  /* "הקורסים", the names of the two kinds, the windows with their words, the daily practice: nothing stands on anything, and on
     a computer and on a phone all of it is on the first screen */
  const kinds = { n: 'נועה', r: 1, cz: { o: [], h: [], x: [], e: [], s: ALL.map((e) => e.id), k: ALL.map((e) => e.id), q: [], w: [], n: [], lv: { [OTHERS[0].id]: 'deep' } } };
  /* and so with the longest title there is: the question of a chapter that begins now */
  let ask = null; for (const e of ALL) (await chaptersOf(e.id)).forEach((c, i, l) => { if (!ask || c.why.length > ask.c.why.length) ask = { c, was: l.slice(0, i), course: e.id }; });
  const own = JSON.parse(await readFile(join(ROOT, 'maslul/data/' + ask.course + '-cards.json'), 'utf8')).cards.filter((c) => ask.was.some((x) => x.id === c.ch)).slice(0, 8);      /* questions of the topics that were learnt wait in the practice, as they do for such a learner */
  const asks = J({ v: 1, course: ask.course, topic: ask.c.id, topics: Object.fromEntries(ask.was.map((c) => [c.id, { lessons: Object.fromEntries(c.lessons.map((l) => [l.id, { done: ago(3) }])), test: { pass: true, score: 17, of: 20 } }])), cards: Object.fromEntries(own.map((c) => [c.id, { due: NOW.getTime() - 36e5, topic: c.ch, seeded: NOW.getTime() - 2 * DAY }])), days: {}, evidence: [] });
  for (const [what, note, soon, rec, h1] of [['no deep course yet', LEARNER, 1, partway(), L3.n], ['courses of both kinds', kinds, 0, partway(), L3.n], ['under the longest question of a chapter', LEARNER, 1, asks, ask.c.why]]) for (const m of ['dark', 'light']) {
    const w = await open('/maslul/', { note, store: { 'etz7-state:solo': rec, 'campus:look': J({ m }) } }), seen = [];
    await w.page.waitForSelector('main .crsw');
    if (norm(await text(w.page, '#lead h1')) !== norm(h1)) seen.push(await text(w.page, '#lead h1'));
    for (const [width, height] of [[320, 640], [360, 640], [390, 664], [768, 1024], [800, 600], [1024, 768], [1295, 600], [1342, 700]]) {
      await w.page.setViewportSize({ width, height });
      const r = await w.page.evaluate(() => {
        const words = (e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect(); }, box = (e) => e.getBoundingClientRect(), all = (q) => [...document.querySelectorAll('main ' + q)];
        const set = [...all('.crsw > h2, .crss .kindw, .crs > b, .crs > small, a.day b, a.day small, #lead h1, #lead p, #lead .btn').map((e) => [e.textContent, words(e)]), ...all('.crs .pw, a.day .df-p').map((e) => ['a window', box(e)])].filter((x) => x[1].width);
        const on = []; set.forEach(([t, a], i) => set.slice(i + 1).forEach(([u, b]) => { if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1) on.push(t + ' / ' + u); }));
        const kn = all('.crss .kindw').map(words), tabs = document.querySelector('.tabbar');
        const line = (e) => { const c = e && getComputedStyle(e, '::before'), b = e && box(e); return !e || c.display === 'none' || c.width !== '1px' ? 'none' : [b.top + parseFloat(c.top), b.bottom - parseFloat(c.bottom)].map(Math.round).join('-'); };
        return { on, names: Math.round(kn[0].left - kn[1].right), out: set.filter(([, a]) => a.left < -1 || a.right > innerWidth + 1).map((x) => x[0]), foot: Math.round(Math.max(...set.map((x) => x[1].bottom)) - (tabs && tabs.offsetHeight ? box(tabs).top : innerHeight)), soon: all('.crs.soon').length, lines: [line(all('.knd+.knd')[0]), innerWidth > 760 ? '' : line(all('a.day')[0])] };
      });
      if (r.on.length || r.out.length || r.names < 8 || r.soon !== soon || (width >= 360 && r.foot > 0) || r.lines[0] === 'none' || (r.lines[1] && r.lines[1] !== r.lines[0])) seen.push([width, height, r]);      /* lines: between the two kinds and, on a phone, between them and the practice, of one length */
    }
    check('the row of the courses, ' + what + ', ' + m + ': the heading, the two kinds, the windows and the practice stand clear of each other, on the first screen', !seen.length && !w.errors.length, J(seen) + w.errors.join(' | '));
    await w.ctx.close();
  }
  /* more courses: six windows at most, first the ones of this learner, and beside the heading a link to all the courses, for a hand on a
     mouse too, since a part of the row may stand under its edge. In the light mode on a computer the great window has its half of the
     screen, and four windows still stand whole: three courses, and the grey one of a kind that has none yet */
  for (const [n, m] of [[3, 'light'], [12, 'dark'], [12, 'light']]) {
    const w = await open('/maslul/', { note: LEARNER, store: { 'etz7-state:solo': partway(), 'campus:look': J({ m }) } }), q = w.page, seen = [];
    const like = OTHERS[0], file = await readFile(join(ROOT, 'maslul/data/' + like.id + '.json'), 'utf8');      /* the example courses are copies of a real one */
    await w.ctx.route(/\/maslul\/data\/catalog\.json/, async (r) => { const a = await r.fetch(), c = await a.json(); while (c.courses.length < n) { const i = c.courses.length; c.courses.push({ ...like, id: 'x' + i, prefix: 'x' + i + 'c', name: 'קורס לדוגמה ' + i }); } await r.fulfill({ response: a, json: c }); });
    await w.ctx.route(/\/maslul\/data\/x\d+\.json/, (r) => { const x = /x\d+/.exec(new URL(r.request().url()).pathname)[0]; return r.fulfill({ contentType: 'application/json', body: file.replaceAll('"' + like.id + '"', '"' + x + '"').replaceAll('"' + like.prefix, '"' + x + 'c') }); });
    await q.reload(); await q.waitForSelector('main .crsw', { timeout: 9000 }).catch(() => {});
    for (const [width, height] of [[1342, 640], [1180, 600], [1024, 768], [390, 664], [360, 640]]) {
      await q.setViewportSize({ width, height });
      const r = await q.evaluate(() => {
        const box = (e) => e.getBoundingClientRect(), h = document.querySelector('main .crsw > h2'), a = document.querySelector('main .crsw > .lnk'); if (!a) return null;
        const row = box(document.querySelector('main .crss')), t = document.createRange(); t.selectNodeContents(h);
        return { say: a.textContent + ' ' + a.getAttribute('href'), first: document.querySelector('main .crs').dataset.course, all: document.querySelectorAll('main .crss .crs').length, whole: [...document.querySelectorAll('main .crss .crs')].filter((e) => box(e).left >= row.left - 1).length, line: Math.abs(box(a).bottom - t.getBoundingClientRect().bottom) < 8, gap: Math.round(t.getBoundingClientRect().left - box(a).right), under: Math.round(box(document.querySelector('main .kindw')).top - box(a).bottom), out: document.documentElement.scrollWidth - Math.min(innerWidth, screen.width) };
      });
      if (!r || r.say !== 'כל הקורסים #/courses' || r.first !== 'apollo' || r.all !== Math.min(n + 1, 6) || !r.line || r.gap < 10 || r.under < 0 || r.out > 0 || (n === 3 && width > 980 && r.whole < 4)) seen.push([width, height, r]);
    }
    await q.click('main .crsw > .lnk', { timeout: 3000 }).catch(() => {}); await q.waitForSelector('main.walls .win', { timeout: 5000 }).catch(() => {});
    const to = [new URL(q.url()).hash, await q.locator('main.walls .win[data-course]').count()];
    check(n + ' courses, ' + m + ': a link to all of them stands beside the heading of the row, and it shows them all', !seen.length && J(to) === J(['#/courses', n]) && !w.errors.length, J([seen, to]) + w.errors.join(' | '));
    if (n > 6 && m === 'light') {      /* each course is a round window there: in a narrow window twelve of them lay on one another (28.12) */
      const near = [];
      for (const [width, height] of [[844, 390], [1024, 700], [768, 1024]]) {
        await q.setViewportSize({ width, height }); await q.waitForTimeout(300);
        const r = await q.evaluate(() => {
          const w = [...document.querySelectorAll('main.walls .win>img')].map((e) => e.getBoundingClientRect()); let gap = 1e4;
          w.forEach((a, i) => w.slice(i + 1).forEach((b) => { gap = Math.min(gap, Math.hypot((a.left + a.right - b.left - b.right) / 2, (a.top + a.bottom - b.top - b.bottom) / 2) - (a.width + b.width) / 2); }));
          return [w.length, Math.round(gap)];
        });
        if (r[0] !== n || r[1] < 4) near.push([width, height, r]);
      }
      check(n + ' courses, light: no two of their round windows touch, in a narrow window either', !near.length, J(near));
    }
    const un = await under(q); check(n + ' courses, ' + m + ': on the page of all of them the words pass under the bar, not over its logo and its words', !un.length, un.slice(0, 3).join(' | '));
    await w.ctx.close();
  }
}

/* A trainee of the in-person course learns Apollo in the course system only (the user, 2026-12-20), and the campus and the
   system are apart (the user, 2026-12-24): the system is no window among the courses, and every address of the digital copy
   leads a trainee to it; the staff keep both. tools/e2e_campus.mjs
   checks the other screens of the campus and the record. */
if (on('2b', 'a trainee and the staff on the campus home')) {
  const J = JSON.stringify;
  const t = await open('/maslul/', { note: TRAINEE, store: { 'etz7-state:solo': partway() } }), tp = t.page;
  check('a trainee: the home of the campus says where the course of the class is learnt, with one button into its system', norm(await text(tp, '#lead h1')) === 'מערכת ' + C.name && /הקורס הפרונטלי שלך/.test(await text(tp, '#lead p')) && await href(tp, '#lead .btn') === '#/sys', await text(tp, '#main'));
  check('a trainee: no link of the home opens the digital copy, and neither the course nor its system is a window of the campus', !(await tp.locator('#main a[href="#/course/apollo"], #main a[href^="#/lesson/ap"], .crs[data-course="sys"], .crs[data-course="apollo"]').count()));
  check('a trainee: the other open courses of the campus are its windows', J(await tp.locator('.crss button.crs').evaluateAll((a) => a.map((e) => e.getAttribute('data-course')))) === J(OTHERS.map((e) => e.id)));
  await tp.click('#lead .btn');
  await tp.waitForFunction(() => location.hash === '#/sys' && !!document.querySelector('#bar a.nav-i[href="#/sys/course"]'), null, { timeout: 5000 }).catch(() => {});
  check('a trainee: a press on it opens the home of the course system, with its own name at the top and on the tab', new URL(tp.url()).hash === '#/sys' && await href(tp, '#bar .nav-i[aria-current="page"]') === '#/sys' && /מערכת אפולו/.test(await text(tp, '#bar .brand')) && await tp.title() === 'מערכת אפולו', tp.url() + ' ' + await tp.title());
  await tp.goBack(); await tp.waitForSelector('.crss', { timeout: 5000 }).catch(() => {});
  check('a trainee: and back in the campus the name is the one of the campus, with a (1) only while its own practice waits', await tp.title() === (await tp.locator('#bar .badge').count() ? '(1) ' : '') + 'קמפוס חלל' && !!(await tp.locator('#bar .brand .logo-word').count()), await tp.title());
  await tp.evaluate(() => { location.hash = '#/course/apollo'; });
  await went(tp, '#/sys/course');
  await tp.waitForSelector('.chs', { timeout: 5000 }).catch(() => {});
  check('a trainee: the address of the digital course opens the chapters of the course in its system', new URL(tp.url()).hash === '#/sys/course' && await tp.locator('.chs').count() === 1, tp.url());
  await tp.goBack(); await tp.waitForSelector('.crss', { timeout: 5000 }).catch(() => {});
  check('a trainee: back returns to the campus home, with no bounce', new URL(tp.url()).hash === '' && await tp.locator('.crss').count() === 1, tp.url());
  await tp.evaluate((x) => { location.hash = x; }, lessonHash(ch2, ch2.lessons[2]));
  await went(tp, '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[2].id);
  check('a trainee: the address of a topic of the digital copy opens the same topic in the system', new URL(tp.url()).hash === '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[2].id, tp.url());
  check('a trainee: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.ctx.close();
  const st = await open('/maslul/', { note: { n: 'אבי', r: 1, s: true, c: true }, store: { 'etz7-state:solo': partway() } }), sp = st.page;
  check('the staff of the course keep the digital course in the campus, and its system is reached from the letter, not from a window', await href(sp, '#lead .btn') === lessonHash(ch2, ch2.lessons[2]) && !(await sp.locator('.crs[data-course="sys"]').count()) && await href(sp, '#whoMenu a.menu-i[href="#/sys"]') === '#/sys');
  check('the staff: no errors', st.errors.length === 0, st.errors.join(' | '));
  await st.ctx.close();
}

/* ---------- 3. the in-person courses ---------- */
if (on('3', 'the in-person courses')) {
  const v = await open('/maslul/#/in-person', { note: TRAINEE });
  const p = v.page;
  check('a screen of their own: what such a course has here', norm(await text(p, '#main h1')) === 'קורסים פרונטליים' && /מערכת משלו/.test(await text(p, '#main p')) && /הנוכחות/.test(await text(p, '#main p')), await text(p, '#main'));
  check('a trainee: the Apollo system, in these screens', await href(p, '#main .btn') === '#/sys' && norm(await text(p, '#main .btn')) === 'למערכת ' + C.name, await text(p, '#main .btn'));
  check('a system for another in-person course is asked for in the request for a new course', await href(p, '#main a.lnk') === '#/request-course', await text(p, '#main a.lnk'));
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();
  const h = await open('/maslul/', { note: LEARNER, store: { 'etz7-state:solo': partway() } });
  await h.page.click('#bar [data-who]'); await h.page.click('#whoMenu a[href="#/in-person"]');
  await h.page.waitForFunction(() => location.hash === '#/in-person' && document.querySelector('#main .btn[href="#/sys"]'), null, { timeout: 5000 }).catch(() => {});
  check('who is not in an in-person course reaches it from the letter; the menu under it closes, and its row is marked', new URL(h.page.url()).hash === '#/in-person' && await h.page.locator('#whoMenu').isHidden() && await h.page.getAttribute('#whoMenu a[href="#/in-person"]', 'aria-current') === 'page');
  check('someone outside the course: the button is the way in, and the system says who it is open to', norm(await text(h.page, '#main .btn')) === 'כניסה למערכת ' + C.name);
  await h.page.click('#main .btn'); await went(h.page, '#/sys');
  check('someone outside the course: its trainees and staff, with the way to ask to join', /פתוחה לחניכים ולסגל/.test(await text(h.page, '#main h1')) && await href(h.page, '#main .btn') === '../account/index.html#join', await text(h.page, '#main'));
  await h.ctx.close();
}

/* ---------- 4. the home of a course: the wheel of its chapters ---------- */
if (on('4', 'the home of a course')) {
  const J = JSON.stringify;
  const v = await open('/maslul/#/course/apollo', { store: { 'etz7-state:solo': partway() } });
  const p = v.page;
  const rows = await p.locator('.chs button').evaluateAll((a) => a.map((e) => ({ id: e.getAttribute('data-ch'), on: e.classList.contains('on'), cur: e.getAttribute('aria-current'), b: e.querySelector('b').textContent, s: e.querySelector('small').textContent.replace(/\u00a0/g, ' '), gap: e.parentNode.classList.contains('gap'), ring: (e.querySelector('.p') || { getAttribute: () => '' }).getAttribute('stroke-dasharray'), pc: (e.querySelector('.pw-p') || { textContent: '' }).textContent, full: e.querySelector('.pw').classList.contains('full') }))), st = rows.filter((s) => s.id);
  const allIds = C.parts.flatMap((P) => P.ids), by = (id) => C.chapters.find((c) => c.id === id);
  check('the wheel: every chapter of the course, part after part, in order, each a window with its name', J(st.map((s) => s.id)) === J(allIds) && st.every((s) => norm(s.b) === norm(by(s.id).short)), J(st.map((s) => [s.id, s.b])));
  check('a gap on the wheel where a new part of the course begins', J(st.filter((s) => s.gap).map((s) => s.id)) === J(C.parts.slice(1).map((P) => P.ids[0])));
  check('and the big practice exams between them: each after the last chapter of its part, and the one on the whole course last, after a gap', J(rows.map((s) => s.id || s.b)) === J(C.parts.flatMap((P) => [...P.ids, 'מבחן ' + P.n.split(' · ')[0]]).concat('מבחן על כל הקורס')) && J(rows.filter((s) => !s.id && s.gap).map((s) => s.b)) === J(['מבחן על כל הקורס']), J(rows.map((s) => s.id || s.b)));
  const rec = JSON.parse(partway()), far2 = farOf(rec, [ch2]);
  check('chapter 1 done, its ring closed; chapter 2 on its way: its percent in its window and on its ring, and the time that is left', st[0].s === 'פרק 1, הושלם' && st[0].full && !st[0].pc && /^פרק 2, נשאר[וה] /.test(st[1].s) && says(st[1].s, far2.left) && st[1].pc === far2.pc && Math.abs(parseFloat(st[1].ring) - 100 * far2.f) < 0.2, J([st.slice(0, 2), far2]));
  check('the chapters ahead: how long each one is, and no zeros', st.slice(2).every((s) => /^פרק \d+, \D*\d*\D*$/.test(s.s) && says(s.s.replace(/^פרק \d+, /, ''), farOf({}, [by(s.id)]).all) && !s.ring && !s.pc), J(st.slice(2).map((s) => s.s)));
  const cl = await lineOf(p);
  check('over the chapter, the whole course as one line: its name, how much of it is behind and the time that is left, every chapter a part of it as long as it takes', cl && cl.n === C.name && lineIs(cl, rec, C.chapters) && cl.label === [cl.n, cl.pc, cl.s].join(', '), J(cl));
  check('the part of the chapter on the screen is the one that stands out', J(cl.parts.filter((x) => x.on).map((x) => x.id)) === J([ch2.id]), J(cl.parts.map((x) => x.on)));
  check('the wheel opens on the chapter the learner is in, and only it is marked', st.filter((s) => s.on).length === 1 && st[1].on && st[1].cur === 'true');
  check('beside it: where it is, the question the chapter answers, and one button that goes on from where the learner stopped', norm(await text(p, '#lead .nm')) === 'פרק 2' && norm(await text(p, '#lead h1')) === norm(ch2.why) && await p.locator('#main .btn').count() === 1 && norm(await text(p, '#lead .btn')) === 'להמשיך' && await href(p, '#lead .btn') === lessonHash(ch2, ch2.lessons[2]), await text(p, '#lead'));
  const tps = await p.locator('.tps li').evaluateAll((a) => a.map((e) => ({ h: e.querySelector('a').getAttribute('href'), t: e.querySelector('.t').textContent, s: e.querySelector('small').textContent, ok: !!e.querySelector('.m svg'), here: e.querySelector('a').classList.contains('here') })));
  check('the topics of the chapter, each a link to its topic, the ones done marked, the one that is open lit with the time that is left', tps.length === ch2.lessons.length + 1 && ch2.lessons.every((L, i) => tps[i].h === lessonHash(ch2, L) && norm(tps[i].t) === norm(L.n) && tps[i].ok === (i < 2) && tps[i].here === (i === 2)) && /^נשארו \d+ דקות$/.test(tps[2].s) && /^\d+ דקות$|^דקה$/.test(tps[3].s), J(tps));
  check('and last the summary with the practice exam', tps[tps.length - 1].t === 'סיכום ומבחן תרגול' && tps[tps.length - 1].h === '#/lesson/' + ch2.id + '/sum');
  check('the menu: a course belongs to "הקורסים"; no schedule and no attendance', await href(p, '#bar .nav-i[aria-current="page"]') === '#/' && !/לוח הזמנים|נוכחות/.test(await p.locator('#app').innerText()));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'course-1440.png') });
  const to = C.parts[2].ids[1], T = by(to);
  const turned = await p.evaluate(async (id) => {                      /* the wheel turns inside its box: the page stays, the words follow */
    const b = document.querySelector('.chs'), li = document.querySelector('.chs button[data-ch="' + id + '"]').parentNode, y = scrollY;
    b.dispatchEvent(new WheelEvent('wheel', { bubbles: true })); b.scrollTop = li.offsetTop + li.offsetHeight / 2 - b.clientHeight / 2;
    await new Promise((r) => setTimeout(r, 700));
    return { on: document.querySelector('.chs .on').getAttribute('data-ch'), h: document.querySelector('#lead h1').textContent, nm: document.querySelector('#lead .nm').textContent, part: [...document.querySelectorAll('.cl-l .on')].map((i) => i.getAttribute('data-of')).join(), page: scrollY === y, tick: (window.CampusFx.log || []).includes('tick'), btn: document.querySelector('#lead .btn').textContent + ' ' + document.querySelector('#lead .btn').getAttribute('href') };
  }, to);
  check('the wheel turned to a chapter of part 3: it is the chosen one, the words and its part of the line follow, the page stays, it ticks', turned.on === to && norm(turned.h) === norm(T.why) && turned.nm === 'פרק ' + T.num && turned.part === to && turned.page && turned.tick && turned.btn === 'להתחיל את הפרק #/lesson/' + to + '/open', J(turned));
  check('and the photograph of that chapter fills the screen', await p.waitForFunction((w) => [...document.querySelectorAll('#bg img')].some((i) => i.getAttribute('src').includes(w)), '/chapters/' + to + '.webp', { timeout: 4000 }).then(() => true, () => false));
  await p.click('.chs button[data-ch="' + to + '"]');
  await p.waitForSelector('.les-page[data-k]', { timeout: 10000 }).catch(() => {});
  check('a press on the chosen chapter goes in, at its opening', new URL(p.url()).hash === '#/lesson/' + to + '/open' && /^(film|cover)$/.test(await LS.at(p)), p.url());
  await p.click('.les-back'); await p.waitForSelector('.chs', { timeout: 5000 }).catch(() => {});
  check('and the way back returns to that chapter', new URL(p.url()).hash === '#/course/apollo' && await p.getAttribute('.chs .on', 'data-ch') === to, p.url());
  {                                              /* a topic that was read to its end, and its quiz was not passed */
    const st = JSON.parse(partway()); st.topics[ch2.id].lessons[ch2.lessons[1].id].test = { pass: false, score: 2, of: 5 };
    const g = await open('/maslul/#/course/apollo', { store: { 'etz7-state:solo': J(st) } }), said = 'בוחן: 2 מתוך 5';
    const row = await g.page.locator('.tps li').evaluateAll((a) => a.map((e) => [e.querySelector('small').textContent, !!e.querySelector('.m svg')]));
    check('a quiz that was not passed is told apart from one that was: its result, and an open ring in place of the mark', row[1][0] === said && !row[1][1] && row[0][1] && !/בוחן/.test(row[0][0]), J(row));
    await g.page.goto(BASE + '/maslul/' + lessonHash(ch2, ch2.lessons[2])); await g.page.waitForSelector('.les-page[data-k]', { timeout: 15000 }); await g.page.click('.les-tools [data-toc]');
    check('and in the contents of a topic too', J(await g.page.locator('.toc li.redo small').allTextContents()) === J([said]), J(await g.page.locator('.toc li.redo').allTextContents()));
    await g.ctx.close();
  }
  /* a double click on another window: it opens, although the wheel turns under the pointer before the second half of the click */
  await p.waitForTimeout(300);
  const other = await p.evaluate((id) => { const all = [...document.querySelectorAll('.chs button')], b = all[all.findIndex((x) => x.dataset.ch === id) + 2], r = b.querySelector('.pw').getBoundingClientRect(); return { ch: b.dataset.ch, x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, to);
  await p.mouse.click(other.x, other.y); await p.waitForTimeout(220);
  const under = await p.evaluate(([x, y]) => { const b = document.elementFromPoint(x, y).closest('.chs button'); return b && b.dataset.ch; }, [other.x, other.y]);
  await p.mouse.down({ clickCount: 2 }); await p.mouse.up({ clickCount: 2 });
  await p.waitForSelector('.les-page[data-k]', { timeout: 10000 }).catch(() => {});
  check('a double click on another chapter opens the one it began on, and not the one that came under the pointer', new URL(p.url()).hash === '#/lesson/' + other.ch + '/open', J({ other, under, url: p.url() }));
  await p.click('.les-back'); await p.waitForSelector('.chs', { timeout: 5000 }).catch(() => {});
  /* the screen is drawn and left within one frame: its wheel still gets the frame it asked for, and has nothing to choose any more */
  await p.evaluate(() => { location.hash = '#/practice'; }); await p.waitForSelector('.chs', { state: 'detached', timeout: 5000 }).catch(() => {});
  await p.evaluate(() => new Promise((done) => {
    addEventListener('hashchange', () => { location.hash = '#/sys'; setTimeout(done, 400); }, { once: true });
    location.hash = '#/course/apollo';
  }));
  check('a course that is left before its first frame: the wheel that is gone chooses nothing', v.errors.length === 0, v.errors.join(' | '));
  await p.evaluate(() => { location.hash = '#/course/apollo'; }); await p.waitForSelector('.chs', { timeout: 5000 }).catch(() => {});
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  check('a course that is complete has no chapters in preparation', !(await p.locator('[data-building], .chs .soon').count()));
  for (const e of OTHERS.filter((x) => x.building)) {                           /* open while more chapters are on the way: the wheel says so */
    await p.evaluate((id) => { location.hash = '#/course/' + id; }, e.id);
    await p.waitForFunction((n) => (document.querySelector('.cl-t span') || {}).textContent === n, e.name, { timeout: 5000 }).catch(() => {});
    const soon = await p.locator('.chs button.soon').evaluateAll((a) => a.map((x) => ({ ch: x.getAttribute('data-ch'), t: x.querySelector('small').textContent, n: x.getAttribute('data-i') })));
    check('a course that is still being built: its chapters in preparation are grey windows on the wheel, each saying so', await p.locator('.chs[data-building]').count() === (e.soon ? 1 : 0) && soon.length === (e.soon || 0) && soon.every((x) => !x.ch && /^פרק \d+, בהכנה$/.test(x.t)), J(soon));
    if (!soon.length) continue;
    await p.click('.chs button[data-i="' + soon[0].n + '"]'); await p.waitForTimeout(900);
    check('a chapter in preparation can be looked at: what it will answer, and no button', /הפרק בהכנה/.test(await text(p, '#lead')) && norm(await text(p, '#lead h1')).length > 3 && !(await p.locator('#lead .btn').count()), await text(p, '#lead'));
    await p.click('.chs button[data-i="' + soon[0].n + '"]'); await p.waitForTimeout(200);
    check('and a press on it goes nowhere', new URL(p.url()).hash === '#/course/' + e.id && v.errors.length === 0, p.url() + ' ' + v.errors.join(' | '));
  }
  await v.ctx.close();
}

/* ---------- 4b. a low window. The user looked at the course from inside another app, 1295 on 767, and the round windows of the
   chapters were cut (23.12): a press on a far one moved the whole wheel aside ---------- */
if (on('4b', 'a low window')) {
  const J = JSON.stringify;
  for (const [width, height] of [[1295, 767], [1295, 560], [1024, 620]]) {
    const v = await open('/maslul/', { width, height, store: { 'etz7-state:solo': partway() } }), p = v.page, at = width + ' on ' + height, long = [];
    for (const [h, sel] of [['#/', 'main.home #lead h1'], ['#/course/apollo', '.chs .on'], ['#/practice', 'main.plc h1'], [lessonHash(ch2, ch2.lessons[2]), LS.NOW]]) {
      await p.evaluate((x) => { location.hash = x; }, h); await p.waitForSelector(sel, { state: 'attached', timeout: 15000 }).catch(() => {}); await p.waitForTimeout(250);
      const r = await p.evaluate(() => { const b = document.querySelector('#main .btn'), q = b && b.getBoundingClientRect(); return { tall: document.documentElement.scrollHeight - innerHeight, wide: document.documentElement.scrollWidth - Math.min(innerWidth, screen.width), btn: !q || document.querySelector('.les') ? 0 : Math.round(q.bottom - innerHeight) }; });
      if (r.tall > 1 || r.wide > 0 || r.btn > 0) long.push(h + ' ' + J(r));
    }
    check(at + ': the home, a course, the practice and a lesson fit in the window, with their button in sight', !long.length, long.join(' | '));
    await p.evaluate(() => { location.hash = '#/course/apollo'; }); await p.waitForSelector('.chs .on');
    const cut = [], n = await p.locator('.chs button').count();
    for (const i of [3, 5, 8, n - 1, 0]) {
      await p.evaluate((k) => document.querySelectorAll('.chs button')[k].click(), i); await p.waitForFunction((k) => document.querySelectorAll('.chs button')[k].classList.contains('on'), i, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(150);
      const r = await p.evaluate(() => {
        const w = document.querySelector('.chs'), box = w.getBoundingClientRect(), bar = document.querySelector('#bar').getBoundingClientRect().bottom;
        const round = (b) => b.querySelector('.pw').getBoundingClientRect(), on = round(w.querySelector('.on')), all = [...w.querySelectorAll('button')].map(round).filter((q) => q.bottom > 0 && q.top < innerHeight);
        return { side: w.scrollLeft, on: on.top >= bar && on.bottom <= innerHeight && on.left >= box.left && on.right <= box.right, all: all.length, out: all.filter((q) => q.left < box.left - 1 || q.right > box.right + 1 || q.left < 0 || q.right > innerWidth).length };
      });
      if (r.side || !r.on || r.out || r.all < 2) cut.push(i + ' ' + J(r));
    }
    check(at + ': a press on any chapter brings its round window whole to the middle, and none beside it is cut', !cut.length, cut.join(' | '));
    check(at + ': no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  /* the light mode: the chapters stand on the rim of the round window with their names inside it, and in a low window the names of
     two chapters, each of two lines, stood on one another (27.12) */
  for (const c of CATALOG.filter((e) => e.status === 'live')) for (const height of [600, 520]) {
    const v = await open('/maslul/#/course/' + c.id, { width: 1295, height, store: { 'etz7-state:solo': partway(), 'campus:look': J({ m: 'light' }) } });
    await v.page.waitForSelector('.chs button.on'); await v.page.waitForTimeout(400);
    const on = await touching(v.page);
    check('the light mode, 1295 on ' + height + ', a course of ' + c.chapters + ' chapters: whatever chapter is in the middle, no name on the wheel touches another', !on.length && !v.errors.length, on.concat(v.errors).join(' | '));
    await v.ctx.close();
  }
  /* with a mouse the rows of the topics come closer before their list has to roll: a chapter of eight topics showed seven of them, and nothing said that there are more (28.12) */
  for (const c of CATALOG.filter((e) => e.status === 'live')) {
    const v = await open('/maslul/#/course/' + c.id, { width: 1295, height: 600 }), p = v.page, part = [], over = [];
    await p.waitForSelector('.chs .on');
    for (let i = 0, n = await p.locator('.chs button').count(); i < n; i++) {
      await p.evaluate((k) => { const b = document.querySelectorAll('.chs button')[k]; if (!b.classList.contains('on')) b.click(); }, i);
      await p.waitForFunction((k) => document.querySelectorAll('.chs button')[k].classList.contains('on'), i, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(80);
      const r = await p.evaluate(() => { const l = document.querySelector('.course .tps'); if (!l) return null; const foot = l.getBoundingClientRect().bottom + 1, all = [...l.children].map((e) => e.getBoundingClientRect()); return { of: all.length, seen: all.filter((q) => q.bottom <= foot).length, row: Math.round(Math.min(...all.map((q) => q.height))) }; });
      if (r && r.of < 10 && (r.seen < r.of || r.row < 26)) part.push((i + 1) + ' ' + J(r));
      const on = await p.evaluate(() => { const l = document.querySelector('.course .lead'), a = l.querySelector('.acts'), b = a && a.getBoundingClientRect(); return !b ? [] : [...l.children].filter((e) => { const q = e.getBoundingClientRect(); return e !== a && Math.min(b.right, q.right) - Math.max(b.left, q.left) > 2 && Math.min(b.bottom, q.bottom) - Math.max(b.top, q.top) > 2; }).map((e) => e.textContent.trim().slice(0, 24)); });
      if (on.length) over.push((i + 1) + ' ' + on);
    }
    check('1295 on 600, a course of ' + c.chapters + ' chapters: a chapter of up to eight topics shows all of them, each on a row that is easy to press', !part.length && !v.errors.length, part.concat(v.errors).join(' | '));
    check('1295 on 600, a course of ' + c.chapters + ' chapters: the button of a chapter or of an exam stands after its words, on none of them', !over.length, over.join(' | '));      /* the second sentence of a big exam stood under it (28.12) */
    await v.ctx.close();
  }
  /* a finger needs rows of 38 px, so on a tablet that lies on its side the list of a long chapter has to roll, and nothing said that there are more topics.
     What goes on past an edge goes out slowly there, at its end nothing does, and it opens on the row where the learner is (28.12) */
  for (const c of CATALOG.filter((e) => e.status === 'live')) {
    const all = JSON.parse(await readFile(join(ROOT, 'maslul/data/' + c.id + '.json'), 'utf8')).chapters, long = all.reduce((a, b) => (b.lessons.length > a.lessons.length ? b : a)), last = long.lessons.length - 1;
    const v = await open('/maslul/#/course/' + c.id, { width: 1133, height: 744, touch: true, store: { 'etz7-state:solo': J({ v: 1, started: ago(6), course: c.id, cur: {}, topic: long.id, cards: {}, evidence: [], days: {}, sims: [], prefs: {}, saved: ago(0.1),
      topics: { [long.id]: { lessons: Object.fromEntries(long.lessons.slice(0, last).map((l) => [l.id, { done: ago(2) }])) } } }) } }), p = v.page, part = [];
    await p.waitForSelector('.chs .on'); let rolls = 0, here = 0;
    const look = (end) => p.evaluate(async (end) => {
      const l = document.querySelector('.course .tps'); if (!l) return null; if (end) l.scrollTop = 1e4;
      for (let k = 0; k < 3; k++) await new Promise((f) => requestAnimationFrame(f));
      const b = l.getBoundingClientRect(), s = getComputedStyle(l), px = (n) => parseFloat(s.getPropertyValue(n)) || 0, h = l.querySelector('.here'), q = h && h.getBoundingClientRect(), z = l.lastElementChild.getBoundingClientRect();
      return { above: px('--above'), top: Math.round(l.scrollTop), below: px('--below'), left: Math.round(l.scrollHeight - l.clientHeight - l.scrollTop), here: q ? q.top >= b.top - 1 && q.bottom <= b.bottom - 13 : null, last: z.bottom <= b.bottom - 13 };
    }, end);
    for (let i = 0, n = await p.locator('.chs button').count(); i < n; i++) {
      await p.evaluate((k) => { const b = document.querySelectorAll('.chs button')[k]; if (!b.classList.contains('on')) b.click(); }, i);
      await p.waitForFunction((k) => document.querySelectorAll('.chs button')[k].classList.contains('on'), i, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(80);
      const r = await look(false); if (!r) continue; const e = await look(true);
      if (r.left > 0) rolls++; if (r.here) here++;
      if (r.above > 0 !== r.top > 0 || r.below > 0 !== r.left > 0 || r.here === false || e.below || !e.last) part.push((i + 1) + ' ' + J([r, e]));
    }
    check('a tablet on its side, a course of ' + c.chapters + ' chapters: a list of topics that goes on past its edge says so, and it opens on the row where the learner is', !part.length && here === 1 && (rolls > 0 || last < 6) && !v.errors.length, part.concat(v.errors, 'rolls ' + rolls + ', here ' + here).join(' | '));
    await v.ctx.close();
  }
  /* a phone held sideways: the question of the first visit stood on the names of the courses, and the button of a chapter with many
     topics was under the window, on a page that a finger could not roll (24.12) */
  const v = await open('/maslul/#/', { width: 844, height: 390 }), p = v.page;
  await p.waitForSelector('main.pick .win img');
  const r = await p.evaluate(() => { const top = (e) => e.getBoundingClientRect(); return { under: Math.min(...[...document.querySelectorAll('.pick .kindw h2, .pick .win h3')].map((e) => top(e).top)) - top(document.querySelector('.pick h1')).bottom, btn: Math.max(...[...document.querySelectorAll('.pick .win .btn')].map((e) => top(e).bottom)) - innerHeight }; });
  check('a phone held sideways: the question of the first visit stands above the kind and the names of the courses, with their buttons in sight', r.under >= 0 && r.btn <= 0, J(r));
  /* in the light mode its courses are great round windows with their words inside. A window that is too low for that, as of a phone on its side, keeps their photographs from edge
     to edge: there the round windows were so small that the words in them were cut (28.12) */
  {
    const l = await open('/maslul/#/', { width: 1295, height: 600, store: { 'campus:look': J({ m: 'light' }) } }), q = l.page, out = [];
    await q.waitForSelector('main.pick .win img');
    for (const [width, height, side] of [[1295, 600, 0], [1295, 520, 0], [1024, 700, 0], [844, 340, 47]]) {
      await camera(q, { left: side, right: side }); await q.setViewportSize({ width, height }); await q.waitForTimeout(300);
      const bad = await q.evaluate(() => {
        const box = (e) => e.getBoundingClientRect(), g = document.createRange(), lines = (e) => { g.selectNodeContents(e); return [...g.getClientRects()]; }, bad = [];
        const h = lines(document.querySelector('.pick h1')), foot = Math.max(...h.map((r) => r.bottom)); if (new Set(h.map((r) => Math.round(r.top))).size > 1) bad.push('the question has ' + h.length + ' lines');
        for (const w of document.querySelectorAll('.pick .win')) {
          const b = box(w), R = b.width / 2, x = b.left + R, y = b.top + b.height / 2, round = getComputedStyle(w).borderRadius === '50%', a = box(w.querySelector('.btn')), k = a.height / 2;
          const holds = (u, v, r = 0) => (round ? Math.hypot(u - x, v - y) + r <= R + 2 : u - r >= b.left - 1 && u + r <= b.right + 1);
          for (const e of w.querySelectorAll('h3,p,small')) for (const r of lines(e)) {
            if (![[r.left, r.top], [r.right, r.top], [r.left, r.bottom], [r.right, r.bottom]].every(([u, v]) => holds(u, v))) bad.push(e.textContent.trim().slice(0, 24) + ' is cut');
            if (r.top < foot) bad.push('the question stands on ' + e.textContent.trim().slice(0, 24));
          }
          if (!holds(a.left + k, a.top + k, k) || !holds(a.right - k, a.top + k, k)) bad.push('a button is cut'); if (a.bottom > innerHeight) bad.push('a button ends ' + Math.round(a.bottom - innerHeight) + ' under the window');
        }
        return [...new Set(bad)];
      });
      if (bad.length) out.push(width + ' on ' + height + ': ' + bad.join(', '));
    }
    check('the first visit in the light mode: every word stands whole in the window of its course, under the question, with its button in sight', !out.length && !l.errors.length, out.concat(l.errors).join(' | '));
    /* and the film that opens a chapter. What stands on its photograph has the colours of the night, what stands beside it those of the day, and no word stands on the edge between
       them. On a phone on its side the round window was smaller than the film: the way back was dark on dark there, and the name of the film almost not seen (28.12) */
    const ink = [];
    for (const [width, height, side] of [[1295, 600, 0], [844, 340, 47]]) {
      await camera(q, { left: side, right: side }); await q.setViewportSize({ width, height });
      await q.evaluate((x) => { location.hash = '#/lesson/' + x + '/open'; }, ch1.id); await q.waitForSelector('.les-page[data-k="film"] .les-vw', { timeout: 15000 }); await LS.still(q); await q.waitForTimeout(300);
      ink.push(...(await q.evaluate(() => {
        const m = /circle\(([-\d.]+)px at ([-\d.]+)px ([-\d.]+)px\)/.exec(getComputedStyle(document.querySelector('.les-scene')).clipPath); if (!m) return ['no round window: ' + getComputedStyle(document.querySelector('.les-scene')).clipPath];
        const [R, x, y] = m.slice(1).map(Number), lum = (s) => { const c = s.match(/[\d.]+/g).map(Number); return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255; }, bad = [], g = document.createRange(), all = [];
        const w = document.createTreeWalker(document.querySelector('.les-page'), NodeFilter.SHOW_TEXT); for (let t = w.nextNode(); t; t = w.nextNode()) { const e = t.parentElement; if (!t.data.trim() || !e.closest('.les-top,.les-vw,.les-down') || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || getComputedStyle(e).clip !== 'auto') continue; g.selectNodeContents(t); for (const r of g.getClientRects()) if (r.top < innerHeight && r.bottom > 0) all.push([e, r, t.data.trim().slice(0, 24)]); }
        for (const e of document.querySelectorAll('.les-top :is(a,button) svg')) if (e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) all.push([e, e.getBoundingClientRect(), e.closest('a,button').getAttribute('aria-label') || e.closest('a,button').textContent.trim()]);
        for (const [e, r, say] of all) {
          const deep = [[r.left, r.top], [r.right, r.top], [r.left, r.bottom], [r.right, r.bottom]].map(([u, v]) => R - Math.hypot(u - x, v - y)), l = lum(getComputedStyle(e).color), at = deep.every((d) => d >= 0) ? 'on the photograph' : deep.every((d) => d <= 0) ? 'on the page' : 'on the edge';
          if (at === 'on the edge' || (at === 'on the photograph' ? l < 0.55 : l > 0.45)) bad.push(say + ' ' + at + ', its colour ' + l.toFixed(2));
        }
        return all.length > 3 ? bad : ['only ' + all.length + ' words'];
      })).map((b) => width + ' on ' + height + ': ' + b));
    }
    check('the film that opens a chapter, in the light mode: every word and sign has the colours of what it stands on', !ink.length && !l.errors.length, ink.concat(l.errors).join(' | '));
    await l.ctx.close();
  }
  const low = [];
  for (const c of CATALOG.filter((e) => e.status === 'live')) {
    await p.evaluate((x) => { location.hash = '#/course/' + x; }, c.id); await p.waitForSelector('.chs .on');
    for (let i = 0, n = await p.locator('.chs button').count(); i < n; i++) {
      await p.evaluate((k) => { const b = document.querySelectorAll('.chs button')[k]; if (!b.classList.contains('on')) b.click(); }, i);
      await p.waitForFunction((k) => document.querySelectorAll('.chs button')[k].classList.contains('on'), i, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(80);
      const q = await p.evaluate(() => { const b = document.querySelector('.course .acts'); return b ? Math.round(b.getBoundingClientRect().bottom - innerHeight) : 0; });
      if (q > 0) low.push(c.id + ' ' + (i + 1) + ': ' + q);
    }
  }
  check('a phone held sideways: every chapter of every course has its button in sight', !low.length, low.join(' | '));
  /* the page rolls there beside the wheel, which stays: another chapter begins at its top, and not where the list of the one before it was left (29.12) */
  const press = (k) => p.evaluate((i) => { const b = document.querySelectorAll('.chs button')[i]; if (!b.classList.contains('on')) b.click(); }, k), chosen = (k) => p.waitForFunction((i) => document.querySelectorAll('.chs button')[i].classList.contains('on'), k, { timeout: 5000 }).catch(() => {});
  await press(0); await chosen(0); await p.waitForTimeout(300); const rolled = await p.evaluate(() => { scrollTo(0, 120); return scrollY; });
  await press(1); await chosen(1); await p.waitForFunction(() => !scrollY, null, { timeout: 2000 }).catch(() => {});
  check('a phone held sideways: the page of a course rolls, and another chapter begins at its top', rolled > 40 && await p.evaluate(() => scrollY) === 0, J([rolled, await p.evaluate(() => scrollY)]));
  check('a phone held sideways: no errors', !v.errors.length, v.errors.join(' | '));
  /* the same in the light mode, on a small phone: the name of the campus and the letter of the learner are white on the photograph, and
     its round window ended before it came to them (25.12). So stood the way back and the sound of a question (28.12), and the button of a course was half under the places at the foot */
  {
    const l = await open('/maslul/#/', { width: 667, height: 375, store: { 'etz7-state:solo': partway(), 'campus:look': J({ m: 'light' }) } }), q = l.page, out = [];
    for (const [h, name] of [['#/', 'main.home .lead h1'], ['#/course/apollo', 'main.course .lead h1'], ['#/practice', 'main.plc .lead h1'], ['#/practice/go', '#ask :is(.kick,.q-t)']]) {
      await q.evaluate((x) => { location.hash = x; }, h); await q.waitForSelector(name); await q.waitForTimeout(400);
      const r = await q.evaluate((name) => {
        const c = getComputedStyle(document.getElementById('bg')), n = (x) => parseFloat(c.getPropertyValue(x)), lb = n('--lb'), lr = n('--lr'), b = (s) => document.querySelector(s).getBoundingClientRect();
        const deep = (x, y) => Math.round(lr - Math.hypot(x - innerWidth / 2, y - lb + lr)), asks = !!document.querySelector('.ptop'), a = b(asks ? '.ptop .back span' : '#bar .brand'), e = b(asks ? '.ptop .fx-snd svg' : '#bar .av'), g = document.createRange(); g.selectNodeContents(document.querySelector(name)); const w = g.getBoundingClientRect(), go = document.querySelector('.course .acts .btn');
        return { bar: Math.min(deep(a.right, a.bottom), deep(a.left, a.bottom), asks ? Math.min(deep(e.left, e.bottom), deep(e.right, e.bottom)) : deep(e.left + e.width / 2, e.top + e.height / 2) - e.width / 2), go: go ? Math.round(b('.tabbar').top - go.getBoundingClientRect().bottom) : 0, words: Math.max(deep(w.left, w.top), deep(w.right, w.top), deep(Math.max(w.left, Math.min(w.right, innerWidth / 2)), w.top)) };
      }, name);
      if (!(r.bar >= 0 && r.words <= 0 && r.go >= 0)) out.push(h + ' ' + J(r));
    }
    check('a small phone held sideways, in the light mode: the whole bar stands on the round window of the photograph, and the words under it, with the button of a course in sight', !out.length && !l.errors.length, out.concat(l.errors).join(' | '));
    await l.ctx.close();
  }
  /* An iPhone on its side. The page of a course rolls there as a whole: its button is whole in the first view, also that of an exam, the first and the last row of its list can
     be brought into sight, and at the end of the page the chosen round window stands whole. It had a list 15 pixels high, and a button half under the window (28.12). An iPhone
     with an enlarged display keeps the form of a phone: there the button of a chapter begins in the first view, above the places at the foot, and the page rolls to the rest */
  for (const [width, height, side, bottom, m] of [[844, 340, 47, 21, 'dark'], [844, 340, 47, 21, 'light'], [693, 320, 38, 17, 'dark']]) {
    const l = await open('/maslul/', { width, height, touch: true, safe: { left: side, right: side, bottom }, store: { 'etz7-state:solo': partway(), 'campus:look': J({ m }) } }), q = l.page, out = [], at = 'an iPhone on its side, ' + width + ' on ' + height + ', ' + m;
    for (const c of CATALOG.filter((e) => e.status === 'live')) {
      const ch = await chaptersOf(c.id), most = ch.reduce((a, x) => (x.lessons.length > a.lessons.length ? x : a));
      await q.evaluate((x) => { location.hash = '#/course/' + x; }, c.id); await q.waitForSelector(`.chs .on[data-ch^="${c.prefix}"]`);
      for (const row of [...new Set([ch[0].id, most.id, ch[ch.length - 1].id])].map((x) => `.chs [data-ch="${x}"]`).concat('.chs li:last-child button')) {
        await q.evaluate((x) => { const b = document.querySelector(x); if (!b.classList.contains('on')) b.click(); }, row); await q.waitForSelector(row + '.on', { timeout: 5000 }).catch(() => {}); await q.waitForTimeout(80);
        const bad = await q.evaluate(async () => {
          const $ = (x) => document.querySelector(x), box = (e) => e.getBoundingClientRect(), bar = $('.tabbar'), foot = bar && box(bar).height ? box(bar).top : innerHeight, bad = [];
          const frame = () => new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f))), to = (top) => { scrollTo({ top, behavior: 'instant' }); return frame(); };
          const seen = (e, say) => { const r = box(e), p = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); if (r.top < 0 || r.bottom > foot + 1 || !p || !e.contains(p)) bad.push(say + ' ' + [r.top, r.bottom, foot].map(Math.round)); };
          const btn = $('.course .acts .btn'); await to(0);
          if (innerWidth <= 760) { if ($('.course .tps') && box(btn).top > foot - 24) bad.push('the button begins at ' + Math.round(box(btn).top) + ' of ' + Math.round(foot)); btn.scrollIntoView({ block: 'center', behavior: 'instant' }); await frame(); }
          seen(btn, 'button');
          const inf = $('.course .inf'); if (inf && inf.checkVisibility() && inf.getAttribute('aria-expanded') === 'false') { inf.click(); await frame(); }
          for (const x of ['first', 'last']) { const li = $('.course .tps>li:' + x + '-child'); if (li) { li.scrollIntoView({ block: 'center', behavior: 'instant' }); await frame(); seen(li, x + ' row'); } }
          await to(1e5); seen($('.chs .on .pw'), 'window'); await to(0);
          return bad;
        });
        if (bad.length) out.push(row.slice(5) + ' ' + bad.join(', '));
      }
    }
    check(at + ': the button, the list and the round window of a course are all seen whole', !out.length && !l.errors.length, out.concat(l.errors).join(' | '));
    await l.ctx.close();
  }
  /* the page of a course on a phone that stands: with its list of topics open it is longer than the window, and its words ran over the name of the campus and the letter of the learner (28.12) */
  await p.setViewportSize({ width: 390, height: 664 }); const over = [];
  for (const c of CATALOG.filter((e) => e.status === 'live')) {
    const most = (await chaptersOf(c.id)).reduce((a, x) => (x.lessons.length > a.lessons.length ? x : a)).id;
    await p.evaluate((x) => { location.hash = '#/course/' + x; }, c.id); await p.waitForSelector(`.chs .on[data-ch^="${c.prefix}"]`);
    await p.evaluate((x) => { const b = document.querySelector(`.chs [data-ch="${x}"]`); if (!b.classList.contains('on')) b.click(); }, most); await p.waitForSelector(`.chs [data-ch="${most}"].on`, { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(80);
    over.push(...(await p.evaluate(UNDER)).map((x) => most + ': ' + x));
  }
  check('a phone that stands: with the list of topics open the words of a course never run over the words of the bar', !over.length, over.join(' | '));
  /* the narrowest phone there is (and an iPhone with enlarged display): the week beside the Moon of that time was wider than the screen */
  await p.setViewportSize({ width: 320, height: 568 }); const side = [];
  for (const h of ['#/', '#/practice', '#/me', '#/settings', '#/course/apollo']) {
    await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(400);
    const w = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); if (w > 0) side.push(h + ' ' + w);
  }
  check('the narrowest phone, 320: no screen of the menu is wider than the window', !side.length, side.join(' | '));
  await v.ctx.close();
}

/* ---------- 5. a topic: one scroll, from its film to its quiz ---------- */
const LES = async (id) => JSON.parse(await readFile(join(ROOT, 'maslul/lessons/' + (id.slice(0, 2) === 'ap' ? 'apollo' : OTHERS.find((e) => id.indexOf(e.prefix) === 0).id) + '/' + id + '.json'), 'utf8'));
const LK = LS.NOW;                                                               /* the passage that is read */
const inLesson = (page) => page.waitForSelector(LK, { state: 'attached', timeout: 15000 }).catch(() => {});
/* another place in the chapter that is open: in the same topic the page only rolls there, another topic is written in its place */
const toScreen = (page, hash) => page.evaluate((h) => new Promise((ok) => {
  addEventListener('hashchange', () => setTimeout(ok), { once: true });
  if (location.hash === h) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = h;
}), hash);
const kinds = (page) => page.locator('.les-p').evaluateAll((a) => a.map((e) => /\bk-([a-z]+)/.exec(e.className)[1]));
/* what the quizzes of a chapter may ask: the questions of all its topics, because one of five comes back from an earlier topic */
const quizPool = (pk) => pk.lessons.flatMap((l) => ((l.test || {}).forms || []).flat());
const formOf = (pk, D, id, n) => D.topics[id].quiz.forms[n].map((q) => quizPool(pk).find((x) => x.id === q));
/* The photograph of a screen, once it went back into its round window (lid() in maslul/app.js). shut: it did; fits: what is seen of it
   stands in the middle of the window that holds it and fills it up to its ring */
const lidOf = (page, host) => page.evaluate(async (host) => {
  const h = document.querySelector(host); await Promise.all(h.getAnimations().map((a) => a.finished.catch(() => {})));
  const w = document.querySelector('.rim .held .pw') || document.querySelector('.rim .now .pw'), b = w && w.getBoundingClientRect(), o = h.getBoundingClientRect(), st = getComputedStyle(h);
  const c = /circle\(([\d.]+)px at ([\d.]+)px ([\d.]+)px\)/.exec(st.clipPath), k = st.transform === 'none' ? 1 : new DOMMatrix(st.transform).a, pic = [...h.querySelectorAll('img')].pop();
  const off = c && b ? [o.left + c[2] * k - b.left - b.width / 2, o.top + c[3] * k - b.top - b.height / 2, 2 * c[1] * k - 0.88 * b.width].map((x) => Math.round(10 * x) / 10) : null;
  return { shut: h.getAttribute('data-lid') === 'shut', fits: !!off && off.every((x) => Math.abs(x) <= 1.5), off, src: pic ? pic.getAttribute('src') : '', open: !h.hasAttribute('data-lid') && st.clipPath === 'none' && st.transform === 'none' };
}, host);
/* the windows round it: what each one names, where it leads, and how full its ring is (0 to 100) */
const rimOf = (page) => page.locator('.rim li').evaluateAll((a) => a.map((e) => ({ now: e.classList.contains('now'), u: (e.querySelector('a') || { getAttribute: () => '' }).getAttribute('href'), n: e.querySelector('.t b') ? e.querySelector('.t b').textContent : '',
  s: e.querySelector('.t small') ? e.querySelector('.t small').textContent : '', f: e.querySelector('.rg .p') ? parseFloat(e.querySelector('.rg .p').getAttribute('stroke-dasharray')) : 0, pc: (e.querySelector('.pw-p') || { textContent: '' }).textContent })));
/* The end of a whole course: the windows of all its chapters stand as its constellation (figure() in maslul/app.js). out: windows that
   are cut by the screen; on: windows that stand on words; near: the free place between two of them; eye: how far from the edge of the
   great window of the light mode */
const consOf = (page) => page.evaluate(async () => {
  await Promise.all(document.querySelector('.rim').getAnimations({ subtree: true }).map((a) => a.finished.catch(() => {})));
  const r = (e) => e.getBoundingClientRect(), w = [...document.querySelectorAll('.cons .pw')].map(r), words = [...document.querySelectorAll('.done-s h1, .done-s p, .done-s .btn, .done-s .lnk, .done-s summary, .ptop a, .ptop button')].map(r).filter((b) => b.width);
  const far = (b, x, y) => Math.hypot(b.left + b.width / 2 - x, b.top + b.height / 2 - y), v = (e, k) => parseFloat(getComputedStyle(e).getPropertyValue(k)) || 0, bg = document.getElementById('bg'), R = document.documentElement, R1 = v(R, '--wr') || v(bg, '--lr'), at = v(R, '--wr') ? [v(R, '--wx'), v(R, '--wy')] : [innerWidth / 2, v(bg, '--lb') - R1];
  let near = 99; w.forEach((a, i) => w.slice(i + 1).forEach((b) => { near = Math.min(near, far(a, b.left + b.width / 2, b.top + b.height / 2) - a.width); }));
  return { n: w.length, size: Math.round(w[0].width), out: w.filter((b) => b.left < 0 || b.right > innerWidth || b.top < 0 || b.bottom > innerHeight).length, on: w.filter((b) => words.some((x) => b.left < x.right && b.right > x.left && b.top < x.bottom && b.bottom > x.top)).length, near: Math.round(10 * near) / 10,
    eye: R.getAttribute('data-theme') !== 'light' || getComputedStyle(document.querySelector('body>.beyond')).display === 'none' ? null : Math.round(Math.min(...w.map((b) => R1 - far(b, at[0], at[1]) - b.width / 2))) };
});
/* and in every one of these sizes, dark and light: what is wrong there. all: what was measured, for what a check wants to know beside it */
async function consIn(page, n, sizes) {
  const all = {};
  for (const mode of ['dark', 'light']) {
    await page.evaluate((m) => document.documentElement.setAttribute('data-theme', m), mode);
    for (const [width, height] of sizes) { await page.setViewportSize({ width, height }); await page.waitForTimeout(80); all[mode + ' ' + width + 'x' + height] = await consOf(page); }
  }
  await page.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
  return { all, wrong: Object.entries(all).filter(([, x]) => x.n !== n || x.size < 20 || x.out || x.on || x.near < 0 || (x.eye !== null && x.eye < 0)) };
}
/* The way from there to "my progress" (underSky(), toStars()), from the press until nothing of the windows is left. off: how far from its star
   every window is about to end; shade: the most that was seen of the shades of #bg over the sky behind them, which would go dark for a moment */
const toStarsOf = (page) => page.evaluate(() => new Promise((ok) => {
  const bg = document.getElementById('bg'), t0 = performance.now(), mid = (e) => { const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
  let way = null, shade = 0; document.querySelector('.done-s .btn').click();
  (function look() {
    const f = document.querySelector('body>.cons-was.off'), s = document.querySelectorAll('.sky-me .sk-s'), sky = document.querySelector('body>.beyond');
    if (sky && getComputedStyle(bg).visibility !== 'hidden') for (const k of ['::before', '::after']) { const c = getComputedStyle(bg, k); if (c.display !== 'none' && c.content !== 'none') shade = Math.max(shade, +c.opacity); }
    if (f && !way) way = { sky: !!sky && sky.classList.contains('stars'), stars: s.length, off: [...f.querySelectorAll('li')].map((e, i) => { e.style.transition = 'none'; const a = mid(e), b = s[i] ? mid(s[i]) : [0, 0]; e.style.transition = ''; return Math.round(Math.hypot(a[0] - b[0], a[1] - b[1])); }) };
    if (way ? sky || document.querySelector('body>.cons-was') : performance.now() - t0 < 8000) requestAnimationFrame(look); else ok({ ...way, shade });
  })();
}));
const flew = (w, n) => !!w && w.sky && w.stars === n && w.off.length === n && w.off.every((x) => x <= 2) && w.shade === 0;
const noneLeft = async (page, at, n) => new URL(page.url()).hash === at && !(await page.locator('body>.beyond, body>.cons-was, .rim').count()) && await page.locator('.sky-me.on .sk-s').count() === n && !(await page.evaluate(() => document.getElementById('bg').hasAttribute('data-lid')));
if (on('5', 'a topic, from its film to its quiz')) {
  const J = JSON.stringify;
  const pk = await pack(ch2.id), D = await LES(ch2.id);
  const pool = pk.sections.map((s) => s.check).filter(Boolean);
  const L3 = ch2.lessons[2], P3 = pk.lessons.find((l) => l.id === L3.id), T3 = D.topics.L3, N = T3.parts.length, h3 = lessonHash(ch2, L3);
  const v = await open('/maslul/' + h3, { store: { 'etz7-state:solo': partway() } });
  const p = v.page, step = () => p.getAttribute('.les-prog [aria-current="step"]', 'data-n');
  await inLesson(p);
  check('a topic opens on the step where the learner stopped, and says which one it is', norm(await text(p, LK + ' h2.les-of')) === 'צעד 2 מתוך ' + N + ': ' + T3.parts[1].n && await step() === '2', await text(p, LK));
  check('the top: the way back says where it leads (the progress is kept), how to read, the contents and the words; no other navigation', await href(p, '.les-back') === '#/course/apollo' && norm(await text(p, '.les-back')) === 'לפרק 2' && J(await p.locator('.les-top .les-tools button:visible').evaluateAll((b) => b.map((x) => x.textContent.trim()))) === J(['תצוגה', 'תוכן', 'מילון']) && !(await p.locator('.tabbar, #bar').count()));
  const segs = await p.locator('.les-prog button').evaluateAll((a) => a.map((b) => ({ n: b.getAttribute('data-n'), t: b.getAttribute('aria-label'), w: b.innerText.trim(), c: b.className })));
  check('the top: a thin line for the film, for every step and for the end, with no words; the ones behind are full', J(segs.map((s) => s.n)) === J(Array.from({ length: N + 2 }, (_, i) => String(i))) && T3.parts.every((x, i) => segs[i + 1].t === x.n) && segs.every((s) => !s.w) && J(segs.map((s) => s.c)) === J(['d', 'd', 'c'].concat(Array(N - 1).fill(''))), J(segs));
  const all = await kinds(p), own = P3.video ? 'film' : 'cover';
  check('the whole topic is one page to scroll: its film, its steps, what to take, the quiz, the way to the next one; no button between the passages', all[0] === own && J(all.slice(all.indexOf('take'))) === J(['take', 'take', 'take', 'quiz', 'quiz', 'quiz', 'quiz', 'quiz', 'score', 'next']) && !(await p.locator('.k-say .btn, .k-list .btn, .k-table .btn, .k-note .btn, .k-work .btn, .k-think .btn, .k-more .btn, .k-try .btn, .k-see .btn, .k-take .btn').count()), J(all));
  check('the simulations of the chapter live in one frame, from the campus content', (await p.getAttribute('.les-stage', 'src')).startsWith('../hub/apollo-sims/') && /\?stage$/.test(await p.getAttribute('.les-stage', 'src')) && await p.locator('iframe').count() === 1 + await p.locator('.gl-v iframe').count());
  await p.waitForSelector('.les-page.staged', { timeout: 15000 }).catch(() => {});
  const stage = p.frames().find((f) => /\?stage$/.test(f.url()));
  check('words about a simulation: it stands beside them, drawn, and the photograph is away', !(await p.locator('.les-page.photo').count()) && !!stage && await stage.waitForFunction(() => [...document.querySelectorAll('canvas')].some((c) => c.offsetParent && c.width > 200), null, { timeout: 8000 }).then(() => true, () => false) && await p.evaluate(() => +getComputedStyle(document.querySelector('.les-stage')).opacity) > 0.9);
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'lesson-1440.png') });
  /* the scroll: the words stay on the page and go up with it, as on any page that is read (2026-12-24: words that come and go are hard to read) */
  const light = () => p.evaluate(() => { const a = [...document.querySelectorAll('.les-p')], i = a.findIndex((x) => x.hasAttribute('data-now')), o = (x) => (x ? +getComputedStyle(x.firstElementChild).opacity : 0); return { i, was: o(a[i - 1]), now: o(a[i]), next: o(a[i + 1]) }; });
  const l0 = await light();
  await p.mouse.move(1000, 500);
  const seen = []; for (let k = 0; k < 14; k++) { await p.mouse.wheel(0, 60); await LS.still(p); seen.push(await light()); }
  check('the scroll of the reader moves on, and no word fades: what was read, what is read, what comes', seen[13].i > l0.i && [l0].concat(seen).every((x) => x.was === 1 && x.now === 1 && x.next === 1), J([l0].concat(seen)));
  /* the questions on the way: one press, and why at once */
  const say = [];
  for (const how of ['wrong', 'right', 'reveal']) {
    await toScreen(p, h3 + '/s' + [1, 2, 4][say.length]);
    if (!(await LS.turnTo(p, 'ask'))) break;
    const evidence = (await record(p)).evidence.length;
    if (how === 'wrong') {
      await p.keyboard.press('Enter');
      check('a question waits for an answer or for "show me"; Enter does not answer it by mistake', !(await p.locator(LK + ' .ck.ok, ' + LK + ' .ck.no').count()) && norm(await text(p, LK + ' [data-show]')) === 'לא בטוח, להראות לי');
    }
    const a = await LS.answer(p, pool, how);
    say.push({ q: a.id, at: await LS.at(p), ok: await p.locator(LK + ' .ck.ok').count(), no: await p.locator(LK + ' .ck.no').count(), right: await p.locator(LK + ' .opt.right, ' + LK + ' .numin.right').count(), open: await p.locator(LK + ' .opt:not([disabled]), ' + LK + ' [data-show]').count(), fb: norm(await text(p, LK + ' .fb')), kept: (await record(p)).evidence.length - evidence });
  }
  check('the steps of a topic ask questions on the way', say.length === 3, J(say));
  check('a wrong answer: the right one is marked and why is said, in its place', !!say[0] && say[0].at === 'ask' && say[0].no === 1 && say[0].right === 1 && !say[0].open && /^לא בדיוק/.test(say[0].fb) && say[0].fb.length > 20 && !say[0].kept, J(say[0]));
  check('a right answer says so, and is kept as evidence', !!say[1] && say[1].ok === 1 && /^נכון/.test(say[1].fb) && say[1].kept === 1, J(say[1]));
  check('"show me": the answer and why, and it is not called a mistake', !!say[2] && say[2].at === 'ask' && !/לא בדיוק/.test(say[2].fb) && say[2].fb.length > 20 && !say[2].kept, J(say[2]));
  /* the place is kept once the reader stays */
  const kept = async (n) => { await p.waitForFunction((h) => location.hash === h, h3 + '/s' + n, { timeout: 4000 }).catch(() => {}); return (await record(p)).topics[ch2.id].lessons[L3.id]; };
  await toScreen(p, h3 + '/s2'); await LS.turnTo(p, '', 'h2.les-of:not(:empty)'); await LS.turnTo(p, 'guess');
  let r = await kept(3);
  check('reading on is kept: the step, in the address and in the record, and how far, which never goes back', new URL(p.url()).hash === h3 + '/s3' && await step() === '3' && r.mstep >= 3 && r.parts.pos.maslul >= 0.4 && r.parts.pos.maslul < 1, p.url() + ' ' + J(r));
  const far = r.mstep; await toScreen(p, h3 + '/s1'); r = await kept(1); await p.waitForTimeout(700);
  check('a look back at an earlier step does not move the place', (await record(p)).topics[ch2.id].lessons[L3.id].mstep === far && far === r.mstep, J([far, r.mstep]));
  await p.click('.les-rail button[data-n="4"]');
  check('a press on a name in the list beside the text leads to its step', await step() === '4' && norm(await text(p, LK + ' h2.les-of')) === 'צעד 4 מתוך ' + N + ': ' + T3.parts[3].n, await text(p, LK));

  /* the end of the topic. The quiz (the user, 2026-12-20 and 2026-12-23): five questions, nothing marked or counted until they are sent */
  await toScreen(p, h3 + '/s99');
  const takes = await p.locator('.k-take .les-big').evaluateAll((a) => a.map((e) => e.textContent.trim()));
  check('the end of a topic: what to take from it, one idea at a time in large words, and what to recall', await LS.at(p) === 'take' && takes.length === 3 && takes.every((t) => t.length > 10) && await p.locator('.k-take summary', { hasText: 'לנסות מהזיכרון' }).count() === 1, J(takes));
  const form = formOf(pk, D, 'L3', 0), back = form.filter((q) => !P3.test.forms.flat().some((x) => x.id === q.id));
  await LS.turnTo(p, 'quiz');
  const heads = await p.locator('.k-quiz .les-of').evaluateAll((a) => a.map((e) => e.textContent.replace(/\s+/g, ' ').trim()));
  check('a short quiz: five questions, each says which one it is, and one of them comes back from an earlier topic and says so', heads.length === 5 && form.length === 5 && heads[0] === 'בוחן קצר. שאלה 1 מתוך 5' && heads.every((h, i) => h.includes('שאלה ' + (i + 1) + ' מתוך 5')) && back.length === 1 && heads.filter((h) => /, חזרה על נושא [12]$/.test(h)).length === 1, J(heads));
  const opt = (j, how) => { const q = form.find((x) => norm(x.q) === heads.q[j]); return LK + ' .opt[data-opt="' + (how === 'right' ? q.ok : (q.ok + 1) % q.options.length) + '"]'; };
  heads.q = (await p.locator('.k-quiz .q-t').evaluateAll((a) => a.map((e) => e.innerText))).map(norm);
  check('the questions of the quiz are those of its form, in any order', heads.q.every((t) => form.some((x) => norm(x.q) === t)) && new Set(heads.q).size === 5, J(heads.q));
  await LS.answer(p, form, 'wrong');
  check('the quiz: an answer is only chosen, not marked, and there is no result yet', !(await p.locator('.k-quiz .right, .k-quiz .wrong, .k-quiz .fb, .les-score').count()) && await p.locator('.k-quiz [data-bq="0"] .opt.sel, .k-quiz [data-bq="0"] .numin input').count() === 1);
  await p.waitForSelector(LK + ' [data-bq="1"]', { timeout: 3000 }).catch(() => {});
  check('the quiz: the answer itself leads to the next question', await p.locator(LK + ' [data-bq="1"]').count() === 1, await text(p, LK));
  await p.keyboard.press('ArrowRight');
  const q0 = form.find((x) => norm(x.q) === heads.q[0]);
  check('the quiz: back shows the question with the answer that was chosen', await p.locator(LK + ' [data-bq="0"]').count() === 1 && (q0.type === 'num' ? await p.inputValue(LK + ' input') === '987654' : await p.locator(opt(0, 'wrong') + '.sel').count() === 1), J([q0.type, await p.evaluate(() => document.activeElement.className)]));
  await LS.turnTo(p, 'score');
  check('the quiz: before the end is reached it says how many questions are left, and leads to them', norm(await text(p, LK + ' .les-ask')) === 'נשארו 4 שאלות' && norm(await text(p, LK + ' .btn')) === 'לשאלה שנשארה' && norm(await text(p, LK + ' .lnk')) === 'לתוצאה בכל זאת', await text(p, LK));
  await p.click(LK + ' [data-do="left"]');
  check('"to the question that is left": the first one with no answer', await p.locator(LK + ' [data-bq="1"]').count() === 1);
  check('the quiz: nothing is kept in the record before it is sent', !(await record(p)).topics[ch2.id].lessons[L3.id].done);
  await toScreen(p, h3 + '/s99');
  const asked = await LS.takeQuiz(p, form, 'right');                            /* the first answer, a wrong one, is changed on the way */
  check('the result, and that the topic is done', asked === 5 && norm(await text(p, LK + ' .les-score.ok')) === '5 מתוך 5' && /הנושא הושלם\. שאלות ממנו יחזרו בתרגול היומי/.test(await text(p, LK)), await text(p, LK));
  check('every question now says what is right and why, in its place', await p.locator('.k-quiz .ck.ok .ck-f .fb.ok').count() === 5 && await p.locator('.k-quiz .opt:not([disabled])').count() === 0);
  check('other questions wait for whoever wants another try', norm(await text(p, LK + ' [data-do="again"]')) === 'לנסות שאלות אחרות' && !(await p.locator(LK + ' .btn').count()));
  const lid1 = await lidOf(p, '.les-bg'), rim1 = await rimOf(p);
  const had = JSON.parse(partway()); had.topics[ch2.id].lessons[L3.id] = { done: ago(0) }; const far3 = farOf(had, [ch2]);
  check('the topic is done: its photograph goes back into a round window, and how much of the chapter is behind stands in it and on its ring', lid1.shut && lid1.fits && rim1.filter((x) => x.now).length === 1 && Math.abs(rim1.find((x) => x.now).f - 100 * far3.f) < 0.2 && rim1.find((x) => x.now).pc === far3.pc, J([lid1, rim1, far3]));
  await LS.turnTo(p, 'next');
  check('read on: the photograph fills the screen again', (await lidOf(p, '.les-bg')).open, J(await lidOf(p, '.les-bg')));
  const onward = norm(await text(p, LK + ' .les-of'));
  check('the way on: how much of the chapter is left, the question of the next topic, and a good place to stop; no Riki in the lesson', /^הנושא הבא\. עד סוף הפרק נשאר[וה] /.test(onward) && says(onward, far3.left) && norm(await text(p, LK + ' .les-ask')) === norm(D.topics.L4.q) && norm(await text(p, LK + ' .btn')) === 'לנושא הבא' && await href(p, LK + ' .btn') === lessonHash(ch2, ch2.lessons[3]) && norm(await text(p, LK + ' .lnk')) === 'לעצור כאן' && await href(p, LK + ' .lnk') === '#/course/apollo' && !(await p.locator('.les [href*="riki"]').count()), await text(p, LK));
  check('no "ציון" anywhere', !/ציון/.test(await p.locator('.k-quiz, .k-score, .k-next').evaluateAll((a) => a.map((e) => e.textContent).join(' '))));
  const full = await record(p); r = full.topics[ch2.id].lessons[L3.id];
  check('the record: done, the result of the quiz, the try', !!r.done && r.test.pass === true && r.test.score === 5 && r.test.of === 5 && r.mtries === 1 && r.parts.pos.maslul === 1, J(r));
  const seeded = pk.cards.filter((c) => P3.sections.includes(c.sec)).map((c) => c.id);
  check('the questions of the topic join the daily practice from tomorrow', seeded.length > 0 && seeded.every((id) => full.cards[id] && full.cards[id].due === NOW.getTime() + DAY && full.cards[id].topic === ch2.id), seeded.filter((id) => !full.cards[id]).join(','));
  check('the evidence of the topic is kept', full.evidence.some((e) => e.kind === 'lesson' && e.ok));
  check('the contents mark the topic done', await p.locator('#toc .toc-body > ol > li.on.done').count() === 1);
  check('no errors in the whole topic', v.errors.length === 0, v.errors.join(' | '));
  await p.click('.les-back'); await p.waitForSelector('.chs', { timeout: 5000 }).catch(() => {});
  check('closed: back on the chapter, which goes on at topic 4', new URL(p.url()).hash === '#/course/apollo' && await p.getAttribute('.chs .on', 'data-ch') === ch2.id && await href(p, '#lead .btn') === lessonHash(ch2, ch2.lessons[3]) && says(await text(p, '.chs .on small'), far3.left) && await text(p, '.chs .on .pw-p') === far3.pc, await text(p, '.chs .on') + await text(p, '#lead'));
  await v.ctx.close();

  /* a quiz not passed, then tried again with the other form */
  const L4 = ch2.lessons[3], T4 = D.topics.L4, h4 = lessonHash(ch2, L4), fA = formOf(pk, D, 'L4', 0), fB = formOf(pk, D, 'L4', 1);
  const w = await open('/maslul/' + h4, { note: LEARNER, store: { 'etz7-state:solo': partway() } });
  const q = w.page;
  await inLesson(q);
  check('a new topic opens at its top: which topic it is, and its question', /^(film|cover)$/.test(await LS.at(q)) && norm(await text(q, LK + ' h1')) === norm(T4.q) && norm(await text(q, LK + ' .les-of')) === 'נושא 4 מתוך ' + ch2.lessons.length + ': ' + L4.n, await text(q, LK));
  await LS.takeQuiz(q, fA, 'wrong');
  check('not passed: the photograph stays as it is, and there are no windows', (await lidOf(q, '.les-bg')).open && !(await q.locator('.rim li').count()), J(await lidOf(q, '.les-bg')));
  check('not passed: the result, from ' + T4.quiz.pass + ', and what to do', norm(await text(q, LK + ' .les-score.no')) === '0 מתוך 5' && (await text(q, LK)).includes('עוברים מ-' + T4.quiz.pass + '.'), await text(q, LK));
  /* the steps that explain what was missed: of this topic, and of the topic that the returning question comes from */
  const want = [];
  for (const x of fA) {
    const at = pk.lessons.findIndex((l) => ((l.test || {}).forms || []).flat().some((y) => y.id === x.id)), l = pk.lessons[at], sec = +/-s(\d+)$/.exec(x.sec)[1], n = D.topics[l.id].parts.findIndex((y) => y.sec === sec) + 1;
    want.push(lessonHash(ch2, l) + '/s' + n + ' ' + (l.id === L4.id ? '' : 'נושא ' + (at + 1) + ', ') + 'צעד ' + n + ': ' + D.topics[l.id].parts[n - 1].n);
  }
  const weak = await q.locator(LK + ' .les-can a.les-a').evaluateAll((a) => a.map((e) => e.getAttribute('href') + ' ' + e.textContent));
  check('not passed: the steps that explain what was missed, each a link into its step', J(weak.slice().sort()) === J([...new Set(want)].sort()), J([weak, want]));
  let r4 = (await record(q)).topics[ch2.id].lessons[L4.id];
  check('the record: done, not passed', !!r4.done && r4.test.pass === false && r4.test.score === 0, J(r4));
  await q.click(LK + ' [data-do="over"]');
  check('not passed: the answers one press away, each question with what is right and why', await LS.at(q) === 'quiz' && await q.locator(LK + ' .ck.no .fb').count() === 1 && await q.locator('.k-quiz .ck.no .fb').count() === 5);
  await LS.turnTo(q, 'score');
  check('not passed: the main button is another try', norm(await text(q, LK + ' .btn')) === 'לנסות שאלות אחרות');
  await q.click(LK + ' .btn');
  const fresh = (await q.locator('.k-quiz .q-t').evaluateAll((a) => a.map((e) => e.innerText))).map(norm);
  check('the second try starts at once, at its first question, with the other form of the quiz', await q.locator(LK + ' [data-bq="0"]').count() === 1 && fresh.length === 5 && fresh.every((t) => fB.some((x) => norm(x.q) === t)) && !(await q.locator('.k-quiz .fb, .k-quiz .right, .les-score').count()), J(fresh));
  await LS.takeQuiz(q, fB, 'right');
  r4 = (await record(q)).topics[ch2.id].lessons[L4.id];
  check('passed on the second try', r4.test.pass === true && r4.mtries === 2, J(r4.test));
  check('passed on the second try: now the photograph goes back into its window', (await lidOf(q, '.les-bg')).fits, J(await lidOf(q, '.les-bg')));
  check('no errors', w.errors.length === 0, w.errors.join(' | '));
  await w.ctx.close();

  /* a chapter whose topics each have a photograph of their own: the topic that was passed stands among the windows of the others */
  {
    const face = (D, id) => { for (const x of D.topics[id].parts) for (const m of x.m) if (m.pic) return m.pic; return ''; };
    let X = null;
    for (const e of OTHERS) for (const c of JSON.parse(await readFile(join(ROOT, 'maslul/data/' + e.id + '.json'), 'utf8')).chapters) {
      if (X || c.soon || (c.lessons || []).length < 4) continue;
      const D = await LES(c.id); if (c.lessons.every((L) => face(D, L.id))) X = { e, c, D };
    }
    check('the courses have a chapter with a photograph for every topic', !!X);
    if (X) {
      const { e, c, D } = X, L = c.lessons, pkx = JSON.parse(await readFile(join(ROOT, 'hub/packs', e.id, c.id + '.json'), 'utf8')), done = (n) => Object.fromEntries(L.slice(0, n).map((l) => [l.id, { done: ago(3 - n) }]));
      const seed = (n) => ({ 'etz7-state:solo': J({ v: 1, started: ago(6), course: e.id, cur: {}, topic: c.id, topics: { [c.id]: { lessons: done(n) } }, cards: {}, evidence: [], days: {}, sims: [], prefs: {}, saved: ago(0.1) }) });
      const x = await open('/maslul/' + lessonHash(c, L[1]), { store: seed(1) }), xp = x.page;
      await inLesson(xp); await LS.takeQuiz(xp, formOf(pkx, D, L[1].id, 0), 'right');
      const a = await lidOf(xp, '.les-bg'), rim = await rimOf(xp);
      check('a topic is done: its own photograph goes back into its window', a.shut && a.fits && a.src === face(D, L[1].id), J(a));
      check('beside it the windows of the topics around it, in order: the one before it full, the next one named and one press away', J(rim.map((r) => r.now)) === J([false, true, false, false]) && J(rim.filter((r) => !r.now).map((r) => [r.u, r.n])) === J([L[0], L[2], L[3]].map((l) => [lessonHash(c, l), l.n]))
        && J(rim.map((r) => r.f)) === J([100, 100, 0, 0]) && J(rim.map((r) => r.s)) === J(['', '', 'הנושא הבא', '']), J(rim));
      await LS.turnTo(xp, 'next');
      const b = await lidOf(xp, '.les-bg');
      check('read on: the photograph of the next topic fills the screen', b.open && b.src === face(D, L[2].id), J(b));
      await xp.keyboard.press('ArrowRight'); await LS.still(xp);
      const back = await lidOf(xp, '.les-bg');
      check('and back: the topic stands in its window again', await LS.at(xp) === 'score' && back.shut && back.fits && back.src === a.src, J(back));
      await xp.setViewportSize({ width: 1100, height: 640 }); await xp.waitForTimeout(200);
      const less = await lidOf(xp, '.les-bg');
      check('a window that is made smaller: the photograph stays in its own window', less.shut && less.fits, J(less));
      await xp.locator('.rim a', { hasText: L[2].n }).click(); await xp.waitForFunction((h) => location.hash === h && !!document.querySelector('.les-p[data-now]') && !document.querySelector('.rim li'), lessonHash(c, L[2]), { timeout: 8000 }).catch(() => {});
      check('the window of the next topic opens it', new URL(xp.url()).hash === lessonHash(c, L[2]) && norm(await text(xp, LK + ' h1')) === norm(D.topics[L[2].id].q || L[2].n), xp.url());
      check('no errors at the end of a topic', x.errors.length === 0, x.errors.join(' | '));
      await x.ctx.close();
      /* on a phone the windows stand above the words, and nothing that was read before is seen through them */
      const y = await open('/maslul/' + lessonHash(c, L[1]), { width: 390, store: seed(1) }), yp = y.page;
      await inLesson(yp); await LS.takeQuiz(yp, formOf(pkx, D, L[1].id, 0), 'right');
      const m = await lidOf(yp, '.les-bg'), clash = await yp.evaluate(() => { const r = document.querySelector('.rim .now .pw').getBoundingClientRect(), z = document.querySelector('.les-p[data-now]').firstElementChild.getBoundingClientRect(); return { over: Math.round(r.bottom - z.top), seen: [...document.querySelectorAll('.les-p')].slice(0, [...document.querySelectorAll('.les-p')].findIndex((e) => e.hasAttribute('data-now'))).filter((e) => +getComputedStyle(e.firstElementChild).opacity > 0 && e.getBoundingClientRect().bottom > 0).length }; });
      check('on a phone: the window stands above the words, and what was read before is not seen through it', m.shut && m.fits && clash.over <= 0 && clash.seen === 0 && await sideways(yp) <= 0, J([m, clash]));
      await y.ctx.close();
    }
  }

  const bad = await open('/maslul/#/lesson/ap02/L99');
  await went(bad.page, '#/course/apollo');
  check('a topic that does not exist goes to the home of its course', new URL(bad.page.url()).hash === '#/course/apollo');
  await bad.ctx.close();
  /* the connection fell while a lesson was opened */
  const off = await open('/maslul/'), op = off.page;
  await op.route(/\/maslul\/lessons\//, (x) => x.abort());
  await op.evaluate((h) => { location.hash = h; }, h3);
  await op.waitForSelector('[data-retry]', { timeout: 8000 }).catch(() => {});
  check('a lesson that could not be loaded says so, with one button to try again', /הפרק לא נטען/.test(await text(op, '.les')) && await op.locator('.les .btn').count() === 1, await text(op, '#app'));
  await op.unroute(/\/maslul\/lessons\//); await op.click('[data-retry]'); await inLesson(op);
  check('and the next try opens it', norm(await text(op, LK + ' h1')) === norm(T3.q), await text(op, '#app'));
  /* a link that is pressed at the very moment in which the place of the reader is written into the address: every timer that waits
     is made to end between the press and the screen it asks for (23.12: the reader was brought back to the topic that was open) */
  const other = lessonHash(ch2, ch2.lessons[3]);
  const onto = await op.evaluate(async (h) => {
    const st = window.setTimeout, ct = window.clearTimeout, due = new Map();
    window.setTimeout = (f, ms, ...a) => { const id = st(() => { due.delete(id); f(...a); }, ms); due.set(id, () => f(...a)); return id; };
    window.clearTimeout = (id) => { due.delete(id); ct(id); };
    document.querySelector('.les-prog button:nth-child(3)').click();
    const n = due.size; location.hash = h; [...due].forEach(([id, f]) => { window.clearTimeout(id); f(); });
    await new Promise((ok) => st(ok, 300));
    return { n, hash: location.hash, on: document.querySelector('.toc li.on > a').getAttribute('data-go') };
  }, other);
  check('a link that is pressed while the place is being kept opens what it names', onto.n > 0 && onto.hash === other && onto.on === ch2.lessons[3].id, J(onto));
  await off.ctx.close();
}

/* ---------- 5b. every topic of every chapter of every open course ---------- */
if (on('5b', 'every step of every chapter')) {
  const J = JSON.stringify;
  for (const e of [CATALOG.find((x) => x.id === 'apollo'), ...OTHERS]) {
    const K = JSON.parse(await readFile(join(ROOT, 'maslul/data/' + e.id + '.json'), 'utf8')), bad = { text: [], num: [], turn: [], head: [], film: [], bar: [], guess: [], ask: [], quiz: [], end: [], open: [] };
    const v = await open('/maslul/'), p = v.page;
    await p.route(/-sims\//, (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><title>.</title>' }));      /* the words only: the simulations have checks of their own */
    let steps = 0, screens = 0, marked = 0;
    for (const c of K.chapters) {
      const D = await LES(c.id), pk = JSON.parse(await readFile(join(ROOT, 'hub/packs/' + e.id + '/' + c.id + '.json'), 'utf8')), V = Object.fromEntries((pk.videos || []).map((x) => [x.id, x]));
      await p.evaluate((h) => { location.hash = h; }, '#/lesson/' + c.id + '/open');
      await p.waitForFunction((n) => { const b = document.querySelector('.les-back'); return document.querySelector('.les-p[data-now]') && b && b.textContent.trim() === 'לפרק ' + n; }, c.num, { timeout: 15000 }).catch(() => {});
      const topics = c.lessons.map((L) => { const f = V[((pk.lessons.find((l) => l.id === L.id) || {}).video || {}).id]; return { id: L.id, n: L.n, min: L.min, film: !!(f && f.file), D: D.topics[L.id] }; });
      /* what its writer marked to be read from left to right, in the questions of the text: a point (4, −3), a row of numbers */
      const from = join(here, 'courses', e.id, 'chapters', pk.slug), marks = new Set();
      for (const x of (await readdir(join(from, 'data'))).filter((n) => /^40-/.test(n))) for (const m of (await readFile(join(from, 'data', x), 'utf8')).matchAll(/<span class=(?:'|\\")ltr(?:'|\\")>([^<]*\d[^<\d]+\d[^<]*)<\/span>/g)) marks.add(norm(m[1].replace(/\\"/g, '"').replace(/\\u(200[ef])/g, (x, h) => String.fromCharCode(parseInt(h, 16)))));
      const got = await p.evaluate(async ([cid, topics, D, marks]) => {
        const flat = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d; }, norm = (t) => t.replace(/\u2060/g, '').replace(/\s+/g, ' ').trim(), $$ = (s) => [...document.querySelectorAll('.les-col ' + s)], txt = (s) => $$(s).map((x) => norm(x.textContent));
        let all = '', count = 0, found = 0; const num = [], turn = [];
        const order = () => {                                                    /* the letters of a marked part stand one after the other, from left to right; a unit in Hebrew inside it is a word of its own */
          let s = ''; const at = [];
          for (const w = document.createTreeWalker(document.querySelector('.les-col'), NodeFilter.SHOW_TEXT); w.nextNode();) for (let i = 0, t = w.currentNode.data; i < t.length; i++) if (!/[\u2060\u2066\u2069]/.test(t[i])) { s += t[i] === '\u00a0' ? ' ' : t[i]; at.push([w.currentNode, i]); }
          for (const m of marks) for (let k = s.indexOf(m); k >= 0; k = s.indexOf(m, k + 1)) {
            if (/\d,? $/.test(s.slice(0, k).slice(-3)) || /^,? \d/.test(s.slice(k + m.length, k + m.length + 3))) continue;      /* a piece of a longer row, which was not marked */
            let was = null, ok = true;
            for (let i = k; i < k + m.length; i++) { if (/[\u0590-\u05ff"'\u200e\u200f]/.test(s[i])) continue; const r = document.createRange(); r.setStart(at[i][0], at[i][1]); r.setEnd(at[i][0], at[i][1] + 1); const b = r.getBoundingClientRect(); if (!b.width) continue; if (was && Math.abs(was.top - b.top) < 6 && b.left < was.left + .1) ok = false; was = b; }
            if (was) { found++; if (!ok) turn.push(location.hash.slice(9) + ' ' + m); }
          }
        };
        const show = async (h) => {                                              /* a screen, and what every question on it explains once it was answered with "show me" */
          await new Promise((ok) => { addEventListener('hashchange', () => setTimeout(ok), { once: true }); location.hash = h; });
          $$('[data-show]').forEach((b) => b.click()); all = norm(document.querySelector('.les-col').textContent); count += $$('.les-p').length;
          const words = document.createTreeWalker(document.querySelector('.les-col'), NodeFilter.SHOW_TEXT);
          for (let t = words.nextNode(); t; t = words.nextNode()) {
            /* the number of a name belongs to the name ("Landsat 9 מקיף"): the line may end after it, never before it */
            const own = t.data.replace(/[A-Za-z]{2,}(?:\u00a0|-\u2060)\d+/g, '');
            if (!t.parentElement.closest('.sr') && (/\d [א-ת]/.test(own) || /[A-Z][A-Za-z]{2,} \d{1,4}(?!\d|[.,]\d)|[A-Za-z]{2}-\d/.test(own) || (/\d·\d/.test(own) && !t.parentElement.closest('[dir="ltr"],bdi,math')))) num.push(h.slice(9) + ' ' + (/.{0,20}\d[ ·].{0,16}/.exec(own) || [own.slice(0, 40)])[0]);
          }
          if (marks.length) order();
        };
        const kind = (x) => /\bk-([a-z]+)/.exec(x.className)[1];
        const lost = (ms) => { const out = [];                                    /* the lines of the text that are not on the screen; "what to take" has a heading of the screen */
          for (const m of ms) { if (!m.h || /^\s*<div class="xstop"/.test(m.h)) continue; const d = flat(m.h), leaf = [...d.querySelectorAll('p,li,td,th,h2,h3,h4,figcaption,summary')].filter((x) => !x.querySelector('p,li,td,ul,ol,table') && !(m.k === 'take' && x.matches('.xb-h'))); for (const x of leaf.length ? leaf : [d]) { const t = norm(x.textContent); if (t && !all.includes(t)) out.push(m.k + ' ' + t.slice(0, 70)); } }
          return out; };
        const out = [], empty = [];
        for (const T of topics) {
          await show('#/lesson/' + cid + '/' + T.id);
          const ks = $$('.les-p').map(kind);
          empty.push(...$$('.les-p').filter((x) => !norm(x.textContent) && !x.querySelector('video')).map((x) => T.id + ' ' + kind(x)));
          out.push({ id: T.id, lost: lost(T.D.parts.flatMap((x) => x.m).concat(T.D.end.filter((m) => m.k !== 'next'))), ks, h: txt('h1')[0], of: txt('.les-of')[0], steps: txt('h2.les-of').filter((t) => /^צעד /.test(t)),
            segs: [...document.querySelectorAll('.les-prog button')].map((b) => b.getAttribute('aria-label')), guess: $$('.k-guess, .k-hook').length, asks: $$('.k-ask .ck, .also .ck').length, quiz: txt('.k-quiz .les-of') });
        }
        await show('#/lesson/' + cid + '/sum'); const sum = lost(D.sum.flatMap((x) => x.m)); if (kind($$('.les-p').pop()) !== 'exam') sum.push('no exam');
        await show('#/lesson/' + cid + '/open'); const opening = lost(D.open.m); if (kind($$('.les-p').pop()) !== 'plan') opening.push('no way through the chapter');
        return { out, sum, opening, count, empty, num, turn, found, plan: [...document.querySelectorAll('.les-way a')].map((a) => a.getAttribute('href')), cans: document.querySelectorAll('.k-plan .les-can li').length };
      }, [c.id, topics, { sum: D.sum, open: D.open }, [...marks]]).catch((x) => ({ out: [], sum: [], opening: [String(x.message).slice(0, 200)], count: 0, empty: [], num: [], turn: [], found: 0, plan: [], cans: 0 }));
      screens += got.count; marked += got.found; bad.num.push(...got.num); bad.turn.push(...got.turn); if (marks.size > got.found) bad.turn.push(c.id + ': only ' + got.found + ' of ' + marks.size + ' marked parts are on the screen'); bad.text.push(...got.empty.map((x) => c.id + '/' + x + ' is empty'));
      if (got.sum.length || got.opening.length || got.out.length !== topics.length || J(got.plan) !== J(topics.map((T) => '#/lesson/' + c.id + '/' + T.id)) || got.cans !== (pk.cans || []).length) bad.open.push(c.id + ': ' + got.opening.concat(got.sum).slice(0, 3).join(' / ') + ' ' + got.plan.length + ' ' + got.cans);
      const src = join(from, 'content'), said = (await Promise.all((await readdir(src)).map((x) => readFile(join(src, x), 'utf8')))).join('').match(/class="check guess"/g) || [];
      const guesses = got.out.reduce((a, x) => a + x.guess, 0); if (guesses !== said.length) bad.guess.push(c.id + ' ' + guesses + '/' + said.length);
      const home = {}; pk.lessons.forEach((l, i) => ((l.test || {}).forms || []).flat().forEach((q) => { home[q.id] = i; }));
      got.out.forEach((x, i) => {
        const T = topics[i], id = c.id + '/' + T.id, P = T.D.parts, asks = P.flatMap((y) => y.m).filter((m) => m.k === 'ask').length;
        steps += P.length;
        if (x.lost.length) bad.text.push(id + ' ' + x.lost[0]);
        if (x.h !== norm(T.D.q || T.n) || x.of !== 'נושא ' + (i + 1) + ' מתוך ' + topics.length + ': ' + T.n) bad.head.push(id + ' ' + x.h);
        if (x.ks[0] !== (T.film ? 'film' : 'cover') || x.ks.filter((k) => k === 'film' || k === 'cover').length !== 1) bad.film.push(id + ' ' + x.ks[0]);
        if (J(x.steps) !== J(P.map((y, j) => norm('צעד ' + (j + 1) + ' מתוך ' + P.length + ': ' + y.n))) || J(x.segs) !== J((T.film ? ['הסרטון'] : []).concat(P.map((y) => y.n), [T.D.task ? 'אתגר, סיכום ובוחן' : 'סיכום ובוחן']))) bad.bar.push(id + ' ' + J([x.steps.length, x.segs]));
        if (x.asks !== asks) bad.ask.push(id + ' ' + x.asks + '/' + asks);
        P.forEach((y, j) => { if ((pk.sections.find((s) => s.id === 't' + T.id.slice(1) + '-s' + y.sec) || {}).check && !y.m.some((m) => m.k === 'ask' || m.k === 'guess')) bad.ask.push(id + '/s' + (j + 1) + ' asks nothing'); });
        const forms = (T.D.quiz || {}).forms || [];
        if (forms.length !== 2 || forms.some((f) => f.length !== 5 || new Set(f).size !== 5 || f.some((q) => !(q in home) || home[q] > i) || f.filter((q) => home[q] < i).length !== (i ? 1 : 0)) || x.quiz.length !== 5 || x.quiz.filter((t) => /חזרה על נושא/.test(t)).length !== (i ? 1 : 0)) bad.quiz.push(id + ' ' + J(x.quiz));
        const tail = x.ks.slice(x.ks.indexOf(T.D.task ? 'task' : 'take')).filter((k, j, a) => k !== a[j - 1]);
        if (J(tail) !== J((T.D.task ? ['task'] : []).concat(['take', 'quiz', 'score', 'next']))) bad.end.push(id + ' ' + J(tail));
      });
    }
    check(e.id + ': every line of the text of all ' + steps + ' steps is on the way of the learner (' + screens + ' passages)', steps > 0 && screens > steps && !bad.text.length, bad.text.length + ': ' + bad.text.slice(0, 4).join(' | '));
    check(e.id + ': no line ends between a number and its word or between a name and its number, and a number like 8.6·10⁻¹³ is read from left to right', !bad.num.length, bad.num.length + ': ' + bad.num.slice(0, 6).join(' | '));
    check(e.id + ': a point such as (4, −3) and a row of numbers in a question stand in the order their writer gave, also inside Hebrew (' + marked + ')', !bad.turn.length, bad.turn.length + ': ' + bad.turn.slice(0, 6).join(' | '));
    check(e.id + ': every topic opens with its question, and says where it is in its chapter', !bad.head.length, bad.head.slice(0, 4).join(' | '));
    check(e.id + ': a topic opens with its film exactly when it has one', !bad.film.length, bad.film.slice(0, 4).join(' | '));
    check(e.id + ': every step says its place and its name, in the text and on its line in the bar', !bad.bar.length, bad.bar.slice(0, 4).join(' | '));
    check(e.id + ': every guess that the text asks is asked in the lesson', !bad.guess.length, bad.guess.join(' | '));
    check(e.id + ': every question of the text is asked, and a step with a question asks one', !bad.ask.length, bad.ask.length + ': ' + bad.ask.slice(0, 6).join(' | '));
    check(e.id + ': every topic has a quiz of five questions in two forms, and from its second topic on one of the five comes back from an earlier one', !bad.quiz.length, bad.quiz.length + ': ' + bad.quiz.slice(0, 3).join(' | '));
    check(e.id + ': every topic ends the same way: a challenge where there is one, what to take, the quiz, its result, the next topic', !bad.end.length, bad.end.slice(0, 4).join(' | '));
    check(e.id + ': every chapter opens with its own text and the way through its topics, and closes with its text and its practice exam', !bad.open.length, bad.open.slice(0, 4).join(' | '));
    check(e.id + ': no errors', v.errors.length === 0, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
}

/* ---------- 5c. a guess, the films, the opening and the end of a chapter ---------- */
if (on('5c', 'a guess, the films, the opening and the end of a chapter')) {
  const J = JSON.stringify, plain = (h) => norm(String(h || '').replace(/<[^>]+>/g, ''));
  /* a topic with a guess and one with a film, wherever they are in the courses */
  let G = null, F = null;
  for (const e of [CATALOG.find((x) => x.id === 'apollo'), ...OTHERS]) for (const f of (await readdir(join(ROOT, 'hub/packs', e.id))).filter((x) => x !== 'domain.json' && x.endsWith('.json'))) {
    const pk = JSON.parse(await readFile(join(ROOT, 'hub/packs', e.id, f), 'utf8')), D = await LES(pk.id), V = Object.fromEntries((pk.videos || []).map((x) => [x.id, x]));
    for (const l of pk.lessons) {
      const T = D.topics[l.id], g = l.deep.blocks.filter((b) => b.t === 'guess' && b.q).map((b) => b.q), film = V[(l.video || {}).id];
      const s = T.parts.findIndex((x) => x.m.some((m) => m.k === 'guess' && m.v && !m.x && m.q === 'guess:0'));
      if (!G && s >= 0 && g[0] && g[0].type === 'mcq') G = { cid: pk.id, id: l.id, s: s + 1, q: g[0], v: T.parts[s].m.find((m) => m.k === 'guess' && m.v && !m.x && m.q === 'guess:0').v };
      if (!F && film && film.file) F = { cid: pk.id, id: l.id, T, D, film, pk, l };
    }
  }
  check('the courses have a guess and a film to try here', !!G && !!F);
  if (G) {
    const v = await open('/maslul/#/lesson/' + G.cid + '/' + G.id + '/s' + G.s), p = v.page, photo = () => p.locator('.les-page.photo').count(), right = plain(G.q.options[G.q.ok]);
    await inLesson(p); await LS.turnTo(p, 'guess');
    const beside = () => p.evaluate(() => { const f = document.querySelector('iframe.les-stage'), d = f && f.contentDocument, s = d && d.querySelector('figure.sim.on'); return document.querySelector('.les-page.photo') ? 'photo' : s ? s.dataset.sim : ''; });
    check('a guess has no "show me", and what shows its answer is not there yet: beside it a photograph, or the simulation of the step before', !(await p.locator(LK + ' [data-show]').count()) && !!(await beside()) && await beside() !== G.v, await beside());
    await p.keyboard.press('ArrowLeft');
    check('whoever reads on without a guess meets the answer all the same', await LS.at(p) === 'see' && norm(await text(p, LK + ' .les-of')) === 'התשובה' && (await text(p, LK)).replace(/\s+/g, ' ').includes(right), await text(p, LK));
    await p.keyboard.press('ArrowRight');
    const before = J(((await record(p)) || {}).evidence || []);
    await LS.answer(p, [G.q], 'wrong');
    await p.waitForSelector(LK + '.k-see', { state: 'attached', timeout: 3000 }).catch(() => {});
    const said = norm(await text(p, LK));
    check('a guess: the pick itself leads to what really happens; a wrong one is not marked as a mistake, it says what was guessed and what is right', await LS.at(p) === 'see' && said.includes(right) && /^ניחשתם: /.test(said) && !(await p.locator('.k-guess .ck.no, .k-guess .fb').count()), said.slice(0, 200));
    check('a guess: beside the answer stands the simulation that shows it', !(await photo()));
    check('a guess: nothing of it is kept in the record', J(((await record(p)) || {}).evidence || []) === before);
    await p.keyboard.press('ArrowRight');
    check('a guess: back shows it answered', await LS.at(p) === 'guess' && await p.locator(LK + ' .ck.done').count() === 1 && await p.locator(LK + ' .opt:not([disabled])').count() === 0, await text(p, LK));
    check('a guess: no errors', v.errors.length === 0, v.errors.join(' | '));
    await v.ctx.close();
  }
  if (F) {
    /* the film of a topic plays at once. The browser of this check has no sound of its own and may not know the format, so what the
       screen asks of the film is written down, and a play with sound is refused, as browsers do before the first press */
    const h = '#/lesson/' + F.cid + '/' + F.id, watch = () => {
      window.__film = [];
      HTMLMediaElement.prototype.canPlayType = () => 'probably';
      HTMLMediaElement.prototype.play = function () { window.__film.push((this.muted ? 'muted ' : 'sound ') + (this.getAttribute('src') || '')); return this.muted || window.__pressed ? Promise.resolve() : Promise.reject(new DOMException('no sound before a press', 'NotAllowedError')); };
      HTMLMediaElement.prototype.pause = function () { window.__film.push('pause'); };
      addEventListener('pointerdown', () => { window.__pressed = true; }, true);
    };
    const v = await open('/maslul/'), p = v.page, log = () => p.evaluate(() => window.__film.slice());
    await p.addInitScript(watch); await p.goto(BASE + '/maslul/' + h); await p.reload(); await inLesson(p);
    check('the film of a topic opens at once, whole, at the head of its page: which topic it is, its question, and the list of what comes after it', await LS.at(p) === 'film' && await p.getAttribute(LK + ' video', 'src') === F.film.file && await p.getAttribute(LK + ' video', 'controls') !== null && norm(await text(p, LK + ' h1')) === norm(F.T.q || F.l.n) && J(await p.locator('.les-rail li').evaluateAll((a) => a.map((e) => e.textContent))) === J(['הסרטון'].concat(F.T.parts.map((x) => x.n), F.T.task ? 'אתגר, סיכום ובוחן' : 'סיכום ובוחן')) && await p.evaluate(() => { const r = document.querySelector('.k-film video').getBoundingClientRect(), h = document.querySelector('.k-film h1').getBoundingClientRect(); return r.width >= 0.6 * innerWidth && h.top >= 60 && h.bottom < r.top && r.bottom <= innerHeight - 16; }), await text(p, LK) + ' ' + J(await p.locator('.les-rail li').evaluateAll((a) => a.map((e) => e.textContent))));
    await p.waitForSelector('.les-un:not([hidden])', { timeout: 4000 }).catch(() => {});
    check('it plays by itself; where the browser lets no sound start, without it, and says so', J((await log()).slice(0, 2)) === J(['sound ' + F.film.file, 'muted ' + F.film.file]) && norm(await text(p, '.les-un')) === 'להפעיל קול', J(await log()));
    await p.click('.les-un');
    check('one press brings the sound', (await log()).pop() === 'sound ' + F.film.file && await p.locator('.les-un').isHidden());
    await p.click('.les-rail button[data-n="1"]');
    check('the list leads into the first step, and the film stops', await LS.at(p) !== 'film' && await p.getAttribute('.les-prog [aria-current="step"]', 'data-n') === '1' && (await log()).pop() === 'pause', J(await log()));
    await p.waitForFunction(() => !document.querySelector('.k-film video').getAttribute('src'), null, { timeout: 4000 }).catch(() => {});
    check('out of sight it lets its connection go, and it is back in its place for whoever returns', !(await p.getAttribute('.k-film video', 'src')) && await p.evaluate(() => new Promise((ok) => { document.querySelector('.les-prog button[data-n="0"]').click(); setTimeout(() => ok(document.querySelector('.k-film video').getAttribute('src')), 60); })) === F.film.file);
    await LS.takeQuiz(p, formOf(F.pk, F.D, F.id, 0), 'right');
    check('who watched the film and passed the quiz has finished the topic', !!(await record(p)).topics[F.cid].lessons[F.id].done);
    const file = await p.request.get(new URL(F.film.file, BASE + '/maslul/').href).catch(() => null);
    check('the film is a file of the site', !!file && file.ok() && (await file.body()).length > 1e6, F.film.file);
    check('the film: no errors', v.errors.length === 0, v.errors.join(' | '));
    await v.ctx.close();
    /* a film that does not come */
    const n = await open('/maslul/'), np = n.page, gone = (u) => u.pathname.endsWith(F.film.file.replace(/^\.\./, ''));
    await np.addInitScript(watch); await np.route(gone, (r) => r.fulfill({ status: 404, body: '' })); await np.goto(BASE + '/maslul/' + h); await np.reload(); await inLesson(np);
    await np.waitForSelector('.les-vx', { timeout: 6000 }).catch(() => {});
    check('a film that did not load says so in its place, with one press to try again, and the topic goes on under it', /הסרטון לא נטען/.test(await text(np, '.les-vx')) && norm(await text(np, '.les-vx .btn')) === 'לנסות שוב' && await np.locator('.les-p').count() > 10, await text(np, LK));
    await np.unroute(gone); await np.click('.les-vx .btn');
    check('and the next try brings it', !(await np.locator('.les-vx').count()));
    await np.waitForFunction(() => document.querySelector('.k-film video').readyState > 0, null, { timeout: 6000 }).catch(() => {});
    await np.evaluate(() => { const v = document.querySelector('.k-film video'); v.pause(); v.currentTime = 30; v.dispatchEvent(new Event('error')); });
    await np.click('.les-vx .btn'); await np.waitForFunction(() => { const v = document.querySelector('.k-film video'); return v.currentTime > 1 && !v.seeking; }, null, { timeout: 6000 }).catch(() => {});
    const at = await np.evaluate(() => document.querySelector('.k-film video').currentTime);
    check('a film that broke in the middle goes on from there', at >= 29.5, String(at));
    await np.route(gone, (r) => r.abort('connectionfailed')); await np.evaluate(() => document.querySelector('.k-film video').load());
    const fell = await np.waitForSelector('.les-vx', { timeout: 6000 }).then(() => true, () => false);
    await np.unroute(gone); await n.ctx.setOffline(true); await n.ctx.setOffline(false);
    check('and when the line is back it comes without a press', fell && await np.waitForSelector('.les-vx', { state: 'detached', timeout: 6000 }).then(() => true, () => false));
    await n.ctx.close();
  }

  /* a phone that is turned in the middle of a topic. Nothing is built anew: it is the same film, which goes on, and what was answered
     and where the reader is stay (24.12: the film began again, and the reader was thrown back to the challenge) */
  if (F) {
    const t = await open('/maslul/#/lesson/' + F.cid + '/' + F.id, { width: 390 }), tp = t.page, side = { width: 844, height: 390 }, up = { width: 390, height: 844 };
    const film = () => tp.evaluate(() => { const v = document.querySelector('.k-film video'), r = v.getBoundingClientRect(); return { same: v.__mine === 1, src: v.getAttribute('src'), w: Math.round(r.width), h: Math.round(r.height), room: innerHeight - 64, at: document.querySelector('.les-p[data-now]').className }; });
    await inLesson(tp); await tp.evaluate(() => { document.querySelector('.k-film video').__mine = 1; });
    await tp.setViewportSize(side); await tp.waitForTimeout(250);
    const a = await film();
    check('a phone turned while the film plays: the same film goes on, as high as the screen', a.same && a.src === F.film.file && /k-film/.test(a.at) && a.h >= a.room && a.h <= a.room + 20 && await sideways(tp) <= 0, J(a));
    await tp.setViewportSize(up); await tp.waitForTimeout(250);
    check('and turned back it is still the same film', (await film()).same, J(await film()));
    await LS.turnTo(tp, 'quiz'); await LS.answer(tp, formOf(F.pk, F.D, F.id, 0), 'right');
    await tp.waitForSelector(LK + ' [data-bq="1"]', { timeout: 3000 }).catch(() => {}); await LS.still(tp);
    const kept = () => tp.evaluate((LK) => { const e = document.querySelector(LK), q = e.querySelector('[data-bq]'), z = e.firstElementChild.getBoundingClientRect(), f = document.querySelector('.k-quiz [data-bq="0"]'); return { at: q && q.getAttribute('data-bq'), first: f.querySelectorAll('.opt.sel').length + [...f.querySelectorAll('input')].filter((i) => i.value).length, seen: z.top < innerHeight && z.bottom > 0 }; }, LK);
    const was = await kept(); await tp.setViewportSize(side); await tp.waitForTimeout(250);
    const on = await kept(); await tp.setViewportSize(up); await tp.waitForTimeout(250);
    check('a phone turned in the quiz: the answer that was given and the question that is read stay', J([was, on, await kept()]) === J(Array(3).fill({ at: '1', first: 1, seen: true })), J([was, on, await kept()]));
    check('a turned phone: no errors', t.errors.length === 0, t.errors.join(' | '));
    await t.ctx.close();
  }

  /* the opening of a chapter and its end */
  const ch3 = C.chapters[2], pk3 = await pack(ch3.id), D3 = await LES(ch3.id);
  const o = await open('/maslul/#/lesson/' + ch3.id + '/open', { store: { 'etz7-state:solo': partway() } }), op = o.page;
  await inLesson(op);
  check('the opening: its film at once, the chapter and the question it answers', await LS.at(op) === 'film' && (await op.getAttribute(LK + ' video', 'src')).includes('/opening-') && norm(await text(op, LK + ' .les-of')) === 'פרק ' + ch3.num + ': ' + ch3.short && norm(await text(op, LK + ' h1')) === norm(D3.open.q || ch3.n), await text(op, LK));
  await op.click('.les-down');
  const way = await op.locator(LK + ' .les-way a').evaluateAll((a) => a.map((e) => [e.getAttribute('href'), e.querySelector('b').textContent]));
  check('the opening: then the whole chapter in one look: its topics in order, each a way in, and what you will know', await LS.at(op) === 'plan' && J(way) === J(ch3.lessons.map((L) => [lessonHash(ch3, L), L.n])) && await op.locator(LK + ' .les-can li').count() === (pk3.cans || []).length && norm(await text(op, LK + ' .btn')) === 'לנושא הראשון' && await href(op, LK + ' .btn') === lessonHash(ch3, ch3.lessons[0]), J(way));
  check('the opening: what the film tells can be read, one press away', await op.locator(LK + ' summary', { hasText: 'לקרוא את הפתיחה' }).count() === 1);
  await op.waitForFunction((id) => (localStorage.getItem('maslul:open') || '').includes(id), ch3.id, { timeout: 3000 }).catch(() => {});
  check('an opening that was seen is kept (the chapter then goes on at topic 1)', new RegExp('"' + ch3.id + '":' + NOW.getTime()).test(await op.evaluate(() => localStorage.getItem('maslul:open') || '')), await op.evaluate(() => localStorage.getItem('maslul:open')));
  check('the opening: no errors', o.errors.length === 0, o.errors.join(' | '));
  await o.ctx.close();
  const D2 = await LES(ch2.id), sm = await open('/maslul/#/lesson/' + ch2.id + '/sum', { store: { 'etz7-state:solo': partway() } }), sp = sm.page;
  await inLesson(sp);
  check('the end of a chapter goes back to the question that opened it', /^(film|cover)$/.test(await LS.at(sp)) && norm(await text(sp, LK + ' h1')) === norm(D2.open.q || ch2.n), await text(sp, LK));
  const parts = await sp.locator('.les-prog button').evaluateAll((a) => a.map((b) => b.getAttribute('aria-label')));
  check('the end of a chapter: the summary first and the practice exam last, a line in the bar for each part', parts[0] === 'סיכום' && parts[parts.length - 1] === 'מבחן תרגול' && parts.every((t) => ['סיכום', 'מפת המושגים', 'משימה', 'מבחן תרגול'].includes(t)), J(parts));
  check('the sources stand folded at the end of the summary', !D2.src || await sp.locator('.les-p details.les-more summary', { hasText: 'מקורות להעמקה' }).count() === 1);
  await sp.click('.les-rail li:last-child button');
  const miss = await sp.locator(LK + ' .les-can a').evaluateAll((a) => a.map((e) => e.getAttribute('href')));
  check('the practice exam waits for the quizzes of the topics, with links to the ones left', await LS.at(sp) === 'exam' && norm(await text(sp, LK + ' .les-ask')) === 'נשארו ' + (ch2.lessons.length - 2) + ' נושאים' && /המבחן נפתח אחרי הבוחן של כל נושא/.test(await text(sp, LK)) && J(miss) === J(ch2.lessons.slice(2).map((L) => lessonHash(ch2, L))) && await href(sp, LK + ' .btn') === lessonHash(ch2, ch2.lessons[2]) && norm(await text(sp, LK + ' .btn')) === 'לנושא שנשאר', await text(sp, LK));
  check('the end of a chapter: no errors', sm.errors.length === 0, sm.errors.join(' | '));
  await sm.ctx.close();
  const s1 = await open('/maslul/#/lesson/' + ch1.id + '/sum', { store: { 'etz7-state:solo': partway() } });
  await inLesson(s1.page); await LS.turnTo(s1.page, 'exam');
  check('a chapter that was passed: its result, on to the next chapter, and the exam again', norm(await text(s1.page, LK + ' .les-ask')) === 'עברת: 17 מתוך 20' && norm(await text(s1.page, LK + ' .btn')) === 'לפרק הבא: ' + ch2.short && await href(s1.page, LK + ' .btn') === lessonHash(ch2, ch2.lessons[2]) && await href(s1.page, LK + ' .lnk') === '#/exam/' + ch1.id, await text(s1.page, LK));
  await s1.ctx.close();
}

/* ---------- 5d. the words, the contents, the keys, a phone ---------- */
if (on('5d', 'the words of a chapter, its contents, the keys, a phone')) {
  const J = JSON.stringify, L1 = ch2.lessons[0], gp = await pack(ch2.id);
  const plain = (h) => norm(String(h || '').replace(/<[^>]+>/g, ''));
  const g = await open('/maslul/' + lessonHash(ch2, L1) + '/s1', { store: { 'etz7-state:solo': partway() } }), gpg = g.page;
  await inLesson(gpg);
  /* a marked word: its meaning opens in place, under the words it stands in */
  const see = (sel) => LS.turnTo(gpg, '', sel), own = await see('.xt[data-term]');
  const w0 = gpg.locator(LK + ' .xt[data-term]:visible').first(), id0 = await w0.getAttribute('data-term'), t0 = gp.terms.find((t) => t.id === id0);
  await w0.click();
  const def = norm(await text(gpg, LK + ' .les-def'));
  check('a word: a press opens its meaning under the words it stands in, with its name and its English', own && await gpg.locator('.les-def').count() === 1 && def.includes(t0.t) && (!t0.en || def.includes(t0.en)) && def.includes(plain(t0.d).slice(0, 30)) && await w0.getAttribute('aria-expanded') === 'true', def.slice(0, 160));
  check('a word: it is read on the screen, and nothing covers the lesson', await gpg.evaluate(() => { const d = document.querySelector('.les-def').getBoundingClientRect(); return d.top > 0 && d.bottom <= innerHeight && d.left >= 0 && d.right <= innerWidth; }) && await gpg.locator('#gl').isHidden());
  await w0.click();
  check('a word: a second press closes it', !(await gpg.locator('.les-def').count()) && await w0.getAttribute('aria-expanded') === 'false');
  await w0.focus(); await gpg.keyboard.press('Enter');
  check('a word: opened from the keyboard, too', await gpg.locator('.les-def').count() === 1);
  await gpg.click('.les-def [data-gl]');
  await gpg.waitForSelector('#gl .gl-card.hit', { timeout: 5000 }).catch(() => {});
  const glAll = (n) => gpg.waitForFunction((n) => document.querySelectorAll('#glBody .gl-card').length === n, n, { timeout: 5000 }).catch(() => {});      /* the list comes in parts: what fills the panel, and the rest when it stands */
  await glAll(gp.terms.length); await gpg.waitForTimeout(300);
  const card = norm(await text(gpg, '#gl .gl-card.hit')), all0 = await gpg.$$eval('#glBody .gl-card', (a) => a.map((x) => x.getAttribute('data-gl-id')));
  check('from there to the words of the chapter: the list opens at the card of the word, lit: the full explanation', await gpg.locator('#gl').isVisible() && await gpg.locator('#gl .gl-card.hit').count() === 1 && await gpg.getAttribute('#gl .gl-card.hit', 'data-gl-id') === id0 && card.includes(t0.t) && card.includes(plain(t0.l || t0.d).slice(0, 30)), card.slice(0, 160));
  check('the words: every word of the chapter is a card, in the order of the glossary', J(all0) === J(gp.terms.map((t) => t.id)), all0.length + '/' + gp.terms.length);
  check('the words: the lit card is in sight, the panel stands at the side and nothing is wider than the screen', await gpg.evaluate(() => { const b = document.getElementById('glBody').getBoundingClientRect(), c = document.querySelector('#gl .gl-card.hit').getBoundingClientRect(), p = document.getElementById('gl').getBoundingClientRect(); return c.top >= b.top - 2 && c.top < b.bottom - 40 && p.width <= 520 && p.left >= 0 && p.right <= innerWidth && document.documentElement.scrollWidth <= Math.min(innerWidth, screen.width); }));
  /* the drawings of the glossary stand straight on their cards, in the colours of the lesson (the user, 2026-12-21: not in a box) */
  {
      await gpg.waitForSelector('#glBody .gl-v iframe', { timeout: 8000 }).catch(() => {});
      const simFrame = async (th) => { await gpg.waitForFunction((t) => { const f = document.querySelector('#glBody .gl-v iframe'); return f && f.getAttribute('src').includes('.html?gl=' + t + '#'); }, th, { timeout: 8000 }).catch(() => {});
        /* the src is set first and the frame loads a moment later (the cards are drawn again when they come in sight) */
        let fr = null; const el = gpg.locator('#glBody .gl-v iframe').first();
        await el.scrollIntoViewIfNeeded();                       /* a drawing is made only when its card is in sight, and the list may have opened further down */
        for (let i = 0; i < 40 && !fr; i++) { fr = await (await el.elementHandle()).contentFrame(); if (!fr || !fr.url().includes('?gl=' + th + '#')) { fr = null; await gpg.waitForTimeout(200); } }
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
        const look = () => tp.evaluate(async () => { await new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f)));      /* a drag asks for its picture, and the next frame paints it */
          const c = document.querySelector('#fig canvas'), b = document.querySelector('#fig .tm-pp'), st = document.querySelector('#fig .sim-stage');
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
  }
  check('the words: where the word is explained, a link into that step', await href(gpg, '#gl .gl-card.hit .gl-l a') === lessonHash(ch2, ch2.lessons.find((l, i) => gp.lessons[i].sections.includes(t0.a))) + '/s' + (gp.lessons.find((l) => l.sections.includes(t0.a)).sections.indexOf(t0.a) + 1), await href(gpg, '#gl .gl-card.hit .gl-l a'));
  const rel = (t0.r || [])[0];
  if (rel) {
    await gpg.click('#gl .gl-card.hit .gl-l [data-gl="' + rel + '"]');
    check('the words: a related word lights its own card', await gpg.getAttribute('#gl .gl-card.hit', 'data-gl-id') === rel && await gpg.locator('#gl .gl-card.hit').count() === 1 && norm(await text(gpg, '#gl .gl-card.hit .gl-he')) === gp.terms.find((t) => t.id === rel).t);
  }
  await gpg.fill('#gl [data-gl-q]', 'zzzz');
  check('the words: a search with no match says so', /לא נמצא מונח/.test(await text(gpg, '#glBody')) && !(await gpg.locator('#glBody .gl-card').count()));
  await gpg.fill('#gl [data-gl-q]', '');
  const fo = gp.terms.find((t) => t.k === 'formula');
  if (fo) {
    await gpg.click('#gl [data-gl-f="formula"]'); await glAll(gp.terms.filter((t) => t.k === 'formula').length);
    const rows = await gpg.$$eval('#glBody .gl-card', (a) => a.map((x) => x.getAttribute('data-gl-id')));
    check('the words: "נוסחאות" lists only the formulas, each with its formula and its symbols', J(rows) === J(gp.terms.filter((t) => t.k === 'formula').map((t) => t.id)) && await gpg.getAttribute('#gl [data-gl-f="formula"]', 'aria-pressed') === 'true' && await gpg.locator('#gl .gl-card[data-gl-id="' + fo.id + '"] .gl-f math').count() === 1 && (!fo.s || await gpg.locator('#gl .gl-card[data-gl-id="' + fo.id + '"] .gl-s li').count() === fo.s.length), J(rows));
  }
  await gpg.keyboard.press('Escape');
  check('the words: Escape closes them, and the focus is on their button', await gpg.locator('#gl').isHidden() && await gpg.evaluate(() => document.activeElement === document.querySelector('.les-top [data-gl-toggle]')));
  if (fo && t0.k !== 'formula') {
    if (!(await gpg.locator('.les-def').count())) await w0.click();
    await gpg.click('.les-def [data-gl]'); await glAll(gp.terms.length);
    check('the words: a word opened from the text while the list is narrowed brings the whole list back, at its card', await gpg.getAttribute('#gl .gl-card.hit', 'data-gl-id') === id0 && await gpg.getAttribute('#gl [data-gl-f="all"]', 'aria-pressed') === 'true' && await gpg.locator('#glBody .gl-card').count() === gp.terms.length);
    await gpg.keyboard.press('Escape');
  }
  await gpg.click('[data-gl-toggle]');
  check('the words: one button at the top opens them from every passage, and typing searches at once', await gpg.locator('#gl').isVisible() && await gpg.evaluate(() => document.activeElement === document.querySelector('[data-gl-q]')) && await gpg.getAttribute('[data-gl-toggle]', 'aria-pressed') === 'true');
  await gpg.click('#gl [data-gl-x]');
  if (SHOTS) { await gpg.click('[data-gl-toggle]'); await gpg.waitForTimeout(1200); await gpg.screenshot({ path: join(SHOTS, 'glossary-1440.png') }); await gpg.keyboard.press('Escape'); }

  /* new and professional words are marked, each one once in a topic, where it is met first; a word that everybody knows
     (courses/plain-words.txt, p in the pack) is not marked at all (the user, 2026-12-24: "an explanation on almost every word") */
  const NAMES = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-terms.json'), 'utf8')).terms;
  const easy = gp.terms.filter((t) => t.p).map((t) => t.id).concat(NAMES.map((t, i) => t.p ? 'x' + i : '').filter(Boolean));
  const solo = gp.terms.filter((t) => !t.p && t.t.length > 1 && !['נדיר', 'מזין'].includes(t.t) && !NAMES.some((o) => o.t !== t.t && o.t.includes(t.t)) && !gp.terms.some((o) => o.t !== t.t && o.t.includes(t.t))).map((t) => [t.id, t.t]);
  const missed = [], twice = [], known = [], D2 = await LES(ch2.id); let passages = 0, marks = 0;
  for (const L of ch2.lessons) {
    await toScreen(gpg, lessonHash(ch2, L));
    const got = await gpg.evaluate(({ solo, easy }) => {
      const SK = 'a,button,h1,h2,h3,h4,math,svg,iframe,script,style,code,kbd,summary,label,select,textarea,input,video,audio,.ck,.les-of,.ltr,[dir=ltr]', all = [...document.querySelectorAll('.les-p:not(.k-score)')], at = {}, r = { out: [], twice: [], known: [], n: all.length, marks: 0 };
      all.forEach((root, i) => root.querySelectorAll('.xt').forEach((x) => {
        const k = x.getAttribute('data-term') || 'x' + x.getAttribute('data-xt'); r.marks++;
        if (easy.includes(k)) r.known.push(x.textContent); if (k in at) r.twice.push(x.textContent); else at[k] = i;
      }));
      all.forEach((root, i) => {
        const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), said = [], L = /[A-Za-z0-9\u05D0-\u05EA]/;
        for (let n = w.nextNode(); n; n = w.nextNode()) if (!n.parentElement.closest(SK)) said.push(n.nodeValue);
        const txt = ' ' + said.join('  ') + ' ';
        solo.forEach(([id, name]) => { const j = txt.indexOf(name); if (j >= 0 && !(at[id] <= i) && !L.test(txt[j - 1] || ' ') && !L.test(txt[j + name.length] || ' ')) r.out.push(root.className + ' ' + i + ' ' + name); });
      });
      return r;
    }, { solo, easy });
    passages += got.n; marks += got.marks; for (const [to, of] of [[missed, got.out], [twice, got.twice], [known, got.known]]) to.push(...of.map((x) => L.id + ' ' + x));
  }
  check('the words: a new word of the chapter is marked where the topic says it first, not only where its author marked it (' + passages + ' passages)', solo.length >= 5 && passages > 100 && marks > 20 && missed.length === 0, marks + ' ' + missed.length + ' ' + J(missed.slice(0, 6)));
  check('the words: each is marked once in a topic (' + marks + ' in the chapter)', twice.length === 0, twice.length + ' ' + J(twice.slice(0, 8)));
  check('the words: no line under a word that everybody knows', easy.length > 20 && known.length === 0, easy.length + ' ' + known.length + ' ' + J(known.slice(0, 8)));
  /* a word of another chapter */
  let far = false;
  for (const L of ch2.lessons) { if (far) break; await toScreen(gpg, lessonHash(ch2, L)); far = !!(await gpg.locator('.les-col .xt.xx[data-xt]').count()) && await see('.xt.xx[data-xt]'); }
  const xw = gpg.locator(LK + ' .xt.xx[data-xt]:visible').first();
  check('words of the other chapters are marked too, each a button', far && await xw.getAttribute('role') === 'button' && await xw.getAttribute('tabindex') === '0');
  await xw.click();
  const xh = await href(gpg, LK + ' .les-def a.les-a') || '';
  check('a word of another chapter: what it is, and the way to the chapter that explains it', /מוסבר בפרק \d+/.test(await text(gpg, LK + ' .les-def')) && /^#\/lesson\/[a-z0-9]+\/(open|L\d+)/.test(xh) && xh.indexOf('#/lesson/' + ch2.id + '/') !== 0, xh);
  check('the words: no errors', g.errors.length === 0, g.errors.join(' | '));
  await g.ctx.close();

  /* the contents of the chapter: closed until they are asked for */
  {
    const t = await open('/maslul/' + lessonHash(ch2, L1) + '/s2', { store: { 'etz7-state:solo': partway() } }), tp = t.page, N1 = D2.topics.L1.parts;
    await inLesson(tp);
    check('the contents wait behind their button; nothing but the lesson is on the screen', await tp.locator('#toc').isHidden() && await tp.locator('#gl').isHidden() && await tp.getAttribute('.les-list', 'aria-expanded') === 'false');
    await tp.click('.les-list');
    const rows = await tp.locator('#toc .toc-body > ol > li').evaluateAll((a) => a.map((e) => ({ c: e.className.trim(), h: e.querySelector('a').getAttribute('href'), t: e.querySelector('a span').textContent, m: (e.querySelector('a small') || {}).textContent || '', inner: !!e.querySelector('ol') })));
    const quickly = rows.shift(); check('the contents: first the fast track of the chapter, with its time', quickly.h === '#/lesson/' + ch2.id + '/fast' && /דקות/.test(quickly.m) && !/done/.test(quickly.c), J(quickly));
    check('the contents: the chapter by its name, its opening, its topics with their time, its end; the ones done marked', norm(await text(tp, '#toc h2')).includes(ch2.short) && J(rows.map((r) => r.h)) === J(['#/lesson/' + ch2.id + '/open'].concat(ch2.lessons.map((L) => lessonHash(ch2, L)), ['#/lesson/' + ch2.id + '/sum'])) && ch2.lessons.every((L, i) => rows[i + 1].t === L.n && rows[i + 1].m.length > 2) && /done/.test(rows[1].c) && /done/.test(rows[2].c) && !/done/.test(rows[3].c), J(rows));
    const inner = await tp.locator('#toc .toc-body > ol > li.on > ol > li').evaluateAll((a) => a.map((e) => ({ h: (e.querySelector('a') || { getAttribute: () => '' }).getAttribute('href'), t: e.textContent.trim(), cur: !!e.querySelector('[aria-current="step"]') })));
    const filmed = !!gp.lessons[0].video;
    check('the contents: the topic that is open shows its film, its steps and its quiz, and the step that is read is marked', rows.filter((r) => r.inner).length === 1 && rows[1].inner && J(inner.filter((r) => r.h).map((r) => r.h)) === J((filmed ? [lessonHash(ch2, L1)] : []).concat(N1.map((x, i) => lessonHash(ch2, L1) + '/s' + (i + 1)), [lessonHash(ch2, L1) + '/s' + (N1.length + 1)])) && N1.every((x) => inner.some((r) => r.t === norm(x.n))) && inner.filter((r) => r.cur).length === 1 && inner.find((r) => r.cur).h.endsWith('/s2'), J(inner));
    check('the contents: the focus is on the step that is open; the way to all the chapters and the sound switch at the foot', await tp.evaluate(() => document.activeElement.matches('#toc [aria-current="step"]')) && await href(tp, '#toc .toc-foot a.lnk') === '#/course/apollo' && await tp.locator('#toc .fx-snd').count() === 1);
    check('the contents: the podcast and the slides of the chapter, at the side', await tp.locator('#toc .md-strip [data-media]').count() >= 2 && /פודקאסט/.test(await text(tp, '#toc .md-strip')), await text(tp, '#toc .md-strip'));
    await tp.keyboard.press('Escape');
    check('the contents: Escape closes them, and the focus returns', await tp.locator('#toc').isHidden() && await tp.evaluate(() => document.activeElement === document.querySelector('.les-list')));
    await tp.click('.les-list'); await tp.click('#toc .toc-body > ol > li.on > ol a[data-n="3"]');
    check('the contents: a step is there at once, and they close', await tp.locator('#toc').isHidden() && norm(await text(tp, LK + ' h2.les-of')) === norm('צעד 3 מתוך ' + N1.length + ': ' + N1[2].n), await text(tp, LK));
    await went(tp, lessonHash(ch2, L1) + '/s3');
    check('the contents: and the address follows', new URL(tp.url()).hash === lessonHash(ch2, L1) + '/s3', tp.url());

    /* the keys: they go from passage to passage, right after a step was chosen too; Enter never answers by mistake */
    const idx = () => tp.evaluate(() => [...document.querySelectorAll('.les-p')].findIndex((x) => x.hasAttribute('data-now')));
    const i0 = await idx(), way = []; for (const k of ['ArrowLeft', 'Space', 'PageDown', 'ArrowRight', 'Shift+Space', 'PageUp']) { await tp.keyboard.press(k); way.push(await idx() - i0); }
    check('the keys: an arrow, the space bar and the page key go to the next passage, and the others go back', J(way) === J([1, 2, 3, 2, 1, 0]), J([i0, way]));
    const y0 = await tp.evaluate(() => document.querySelector('.les-roll').scrollTop); await tp.keyboard.press('ArrowDown');
    check('the keys: the down arrow only rolls a little', Math.abs(await tp.evaluate(() => document.querySelector('.les-roll').scrollTop) - y0 - 90) < 2);
    await toScreen(tp, lessonHash(ch2, L1)); const q = await LS.turnTo(tp, 'ask'), at0 = await idx();
    await tp.keyboard.press('Enter'); const at1 = await idx(); await tp.keyboard.press('ArrowLeft'); const at2 = await idx();
    check('the keys: a question is not answered by a key, and holds nobody', q && at1 === at0 && at2 === at0 + 1 && await tp.locator('.k-ask .ck.no, .k-ask .ck.ok').count() === 0, J([q, at0, at1, at2]));
    /* into the simulation beside the words, and back: its frame stands after all of them, so with Tab alone it is the whole topic away */
    await tp.waitForSelector('.les-page.staged', { timeout: 15000 }).catch(() => {});
    const into = tp.locator('.les-to').first(), size = () => into.evaluate((e) => { const r = e.getBoundingClientRect(); return [r.width > 100, r.top >= 0 && r.bottom <= innerHeight]; }), shut = await size(); await into.focus(); await tp.waitForTimeout(300); const wide = await size();
    const hand = () => tp.evaluate(() => { const e = document.activeElement, f = e.tagName === 'IFRAME' && e.contentDocument.activeElement; return [f ? f.closest('.sim.on .sim-controls') ? 'a control' : f.tagName : e.matches('.les-to') ? 'the words' : e.className || e.tagName, Math.round(document.querySelector('.les-roll').scrollTop)]; });
    const h0 = await hand(); await tp.keyboard.press('Enter'); await tp.waitForTimeout(300); const h1 = await hand(); for (let i = 0; i < 12 && (await hand())[0] !== 'the words'; i++) await tp.keyboard.press('Tab');
    const h2 = await hand(); await tp.keyboard.press('Enter'); await tp.waitForTimeout(300); const h3 = await hand(); await tp.keyboard.press('Escape'); await tp.waitForTimeout(300); const h4 = await hand();
    check('the keys: a passage beside a simulation ends with a way into it, seen only when the focus is on it; Tab out of the simulation and Escape lead back to the same words, and nothing rolls', !shut[0] && wide[0] && wide[1] && J([h0, h1, h2, h3, h4]) === J(['the words', 'a control', 'the words', 'a control', 'the words'].map((x) => [x, h0[1]])), J([shut, wide, h0, h1, h2, h3, h4]));
    check('the contents and the keys: no errors', t.errors.length === 0, t.errors.join(' | '));
    await t.ctx.close();
  }

  /* a phone: the picture above, the words under it */
  {
    const t = await open('/maslul/' + lessonHash(ch2, L1) + '/s2', { width: 390, store: { 'etz7-state:solo': partway() } }), tp = t.page;
    await inLesson(tp); await tp.waitForSelector('.les-page.staged', { timeout: 15000 }).catch(() => {});
    await LS.turnTo(tp, '', '.xt[data-term]'); await tp.waitForTimeout(300);
    const look = () => tp.evaluate(() => { const r = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round); }, P = document.querySelector('.les-page'); return { photo: P.classList.contains('photo'), bar: r(document.querySelector('.les-top')), pic: r(document.querySelector('.les-stage')), say: r(document.querySelector('.les-p[data-now] .les-in')), w: innerWidth, h: innerHeight, sw: Math.max(document.documentElement.scrollWidth, document.querySelector('.les-roll').scrollWidth), sh: document.documentElement.scrollHeight }; });
    for (let i = 0; i < 40 && (await look()).photo; i++) await tp.evaluate(() => document.querySelector('.les-roll').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true })));
    const box = await look();
    check('on a phone: the simulation stands above, across the screen, and the words that speak about it under it', !box.photo && box.pic[0] <= 1 && box.pic[2] >= box.w - 1 && box.pic[1] >= 0 && box.say[1] >= box.pic[3] - 2 && box.say[1] < box.h * 0.85 && box.say[0] >= 0 && box.say[2] <= box.w, J(box));
    check('on a phone: nothing scrolls sideways, and only the lesson rolls', box.sw <= box.w && box.sh <= box.h + 1, J(box));
    check('on a phone: no bar of the campus over the lesson', !(await tp.locator('.tabbar').count()));
    if (SHOTS) await tp.screenshot({ path: join(SHOTS, 'lesson-390.png') });
    /* the simulation on the whole screen: the button for it is in the simulation, wherever its picture is narrow */
    for (const [how, width, height] of [['on a phone on its side', 844, 390], ['on a phone', 390, 844]]) {
      await tp.setViewportSize({ width, height }); await tp.waitForTimeout(500);
      const words = () => tp.evaluate(() => { const e = document.querySelector('.les-p[data-now]'); return [e.dataset.k || '', e.textContent.trim().slice(0, 30), Math.round(e.getBoundingClientRect().top)]; }), was = await words(), small = await look();
      await tp.frameLocator('.les-stage').locator('figure.sim.on .dk-open').tap({ timeout: 4000 }).catch(() => {}); await tp.waitForTimeout(300);
      const o = await look(), way = await tp.evaluate(() => { const e = document.querySelector('.les-shut'), b = e.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, at = document.elementFromPoint(x, y); return { t: e.textContent.trim(), in: b.width > 0 && b.left >= 0 && b.right <= innerWidth && b.top >= 0 && !!at && e.contains(at), mid: (document.elementFromPoint(innerWidth / 2, innerHeight / 2) || {}).className }; });
      if (SHOTS) await tp.screenshot({ path: join(SHOTS, 'lesson-whole-' + width + '.png') });
      check(how + ': the simulation opens on the whole screen, with a way back', o.pic[0] <= 1 && o.pic[2] >= o.w - 1 && o.pic[1] <= 60 && o.pic[3] >= o.h - 14 && way.mid === 'les-stage' && way.in && /לחזור לקריאה/.test(way.t), J([o.pic, way]));
      await tp.locator('.les-shut').tap({ timeout: 4000 }).catch(() => {}); await tp.waitForTimeout(300);
      const back = await look(); check(how + ': and goes back to its place, beside the same words', J(back.pic) === J(small.pic) && J(await words()) === J(was) && await tp.locator('.les-shut').isHidden(), J([small.pic, back.pic, was, await words()]));
    }
    if (!(await tp.locator(LK + ' .xt[data-term]:visible').count())) { await toScreen(tp, lessonHash(ch2, L1)); await LS.turnTo(tp, '', '.xt[data-term]'); }
    await tp.locator(LK + ' .xt[data-term]:visible').first().tap(); await tp.waitForTimeout(400);
    check('on a phone: a tap on a word opens its meaning in place, whole and in sight', await tp.evaluate(() => { const d = document.querySelector('.les-def'); if (!d) return false; const r = d.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 1 && r.left >= 0 && r.right <= innerWidth; }) && await tp.locator('#gl').isHidden());
    await tp.locator('.les-def [data-gl]').tap(); await tp.waitForTimeout(500);
    check('on a phone: the words of the chapter open over the lesson, inside the screen, and close by their own button', await tp.locator('#gl').isVisible() && await tp.evaluate(() => { const r = document.getElementById('gl').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && document.documentElement.scrollWidth <= Math.min(innerWidth, screen.width); }));
    await tp.locator('#gl [data-gl-x]').tap();
    await tp.locator('.les-list').tap(); await tp.waitForTimeout(400);
    check('on a phone: the contents open over the lesson, inside the screen', await tp.locator('#gl').isHidden() && await tp.locator('#toc').isVisible() && await tp.evaluate(() => { const r = document.getElementById('toc').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && document.documentElement.scrollWidth <= Math.min(innerWidth, screen.width); }));
    await tp.locator('#toc [data-toc]').tap();
    check('on a phone: and close', await tp.locator('#toc').isHidden() && t.errors.length === 0, t.errors.join(' | '));
    await t.ctx.close();
  }
  /* the contents, opened at the last step of the topic that makes the longest list of all the courses: on a phone they are the whole screen, and the button that closes them had rolled out of it (28.12) */
  {
    let far = { n: 0 };
    for (const e of CATALOG.filter((c) => c.status === 'live')) for (const c of (await chaptersOf(e.id)).filter((x) => (x.lessons || []).length)) {
      const D = await LES(c.id); c.lessons.forEach((L, i) => { const s = D.topics[L.id].parts.length; if (i + s > far.n) far = { n: i + s, at: lessonHash(c, L) + '/s' + s }; });
    }
    for (const [w, h] of [[360, 640], [844, 390]]) {
      const t = await open('/maslul/' + far.at, { width: w, height: h }), tp = t.page; await inLesson(tp); await tp.click('.les-list'); await tp.waitForTimeout(400);
      const seen = await tp.evaluate(() => { const c = document.querySelector('#toc [aria-current="step"]'); return [document.querySelector('#toc button[data-toc]'), document.querySelector('#toc h2'), c, c.parentNode.nextElementSibling.querySelector('a')].map((e) => { const r = e.getBoundingClientRect(), at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return [e.textContent.trim().slice(0, 24), Math.round(r.top), r.top >= 0 && r.bottom <= innerHeight && !!at && e.contains(at)]; }); });
      check(w + ' on ' + h + ', at ' + far.at + ': the contents open with the button that closes them, the step that is read and the next one in sight', seen.every((x) => x[2]) && !t.errors.length, J([seen, t.errors]));
      await t.ctx.close();
    }
  }
}

/* ---------- 5e. every screen of every chapter, where there is less room ---------- */
if (on('5e', 'every screen of every chapter, on a phone and in a low window')) {
  {
    /* the letters of a formula come after the screen was drawn, as on a slow line: the formula is then measured again */
    const v = await open('/maslul/', { width: 360, height: 640 }), p = v.page;
    await v.ctx.route(/\/STIX[^/]*\.woff2/, async (r) => { await new Promise((ok) => setTimeout(ok, 400)); await r.continue().catch(() => {}); });
    await p.evaluate(() => document.fonts.ready); await p.evaluate(() => { location.hash = '#/lesson/ap06/L5'; }); await inLesson(p);
    await p.waitForFunction(() => document.fonts.check('italic 20px "STIX Two Text"', 'x') && document.fonts.check('20px "STIX Two Math"', 'x') && document.fonts.status === 'loaded', null, { timeout: 8000 }).catch(() => {});
    const w = await p.evaluate(() => [...document.querySelectorAll('.les-p .xeq math')].map((m) => [Math.round(m.firstElementChild.getBoundingClientRect().width), m.parentElement.clientWidth]).filter((x) => x[1]));
    check('letters that arrive late: every formula still stays inside its column', w.length > 1 && w.every((x) => x[0] <= x[1]), JSON.stringify(w));
    await v.ctx.close();
  }
  const jobs = [];
  for (const e of [CATALOG.find((x) => x.id === 'apollo'), ...OTHERS]) for (const c of JSON.parse(await readFile(join(ROOT, 'maslul/data/' + e.id + '.json'), 'utf8')).chapters) jobs.push([c.id, ['open'].concat(c.lessons.map((L) => L.id), 'sum')]);
  await Promise.all([[390, 844], [360, 640], [1295, 620]].map(async ([width, height]) => {
    const v = await open('/maslul/', { width, height }), p = v.page, bad = [], gone = []; let n = 0;
    p.on('response', (r) => { if (r.status() >= 400 && !/\/api\//.test(r.url())) gone.push(r.url().slice(-70)); });
    for (const [cid, keys] of jobs) for (const key of keys) {
      const at = cid + '/' + key, r = await p.evaluate(async (h) => {
        location.hash = h; const t0 = performance.now(), here = () => { const o = document.querySelector('.les-p[data-now]'), a = document.querySelector('.toc li.on > a'); return o && a && h.endsWith('/' + a.getAttribute('data-go')) && a.getAttribute('href').startsWith(h.split('/').slice(0, 3).join('/')); };
        while (!here() && performance.now() - t0 < 15000) await new Promise((ok) => setTimeout(ok, 20));
        if (!here()) return ['was not drawn'];
        await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
        await document.fonts.ready; await new Promise((ok) => setTimeout(ok));      /* a letter of a formula may still be on its way, and the lesson fits the formula again when it comes */
        const out = [], roll = document.querySelector('.les-roll');
        document.querySelectorAll('.les-p').forEach((e) => {
          const b = e.firstElementChild, k = e.className.replace('les-p ', ''), f = b.querySelector('.les-v'), at = [b, f || b].map((x) => x.getBoundingClientRect()),
            q = e.matches('.wide') ? { left: 0, right: innerWidth } : { left: Math.min(at[0].left, at[1].left), right: Math.max(at[0].right, at[1].right) };      /* a passage that takes the whole screen has the screen as its column, and the name of a film has the width of the film */
          if (b.innerText.trim().length < 3 && !b.querySelector('button')) out.push(k + ' is empty');
          const wide = [...b.querySelectorAll('*')].find((x) => { const z = x.getBoundingClientRect(); return z.width > 1 && (z.left < q.left - 2 || z.right > q.right + 2) && !x.closest('.x-scroll,svg,.les-v,.map') && !/auto|scroll/.test(getComputedStyle(x.parentElement).overflowX); });
          if (wide) out.push(k + ' ' + wide.tagName + '.' + wide.className + ' is wider than its column');
        });
        document.querySelectorAll('.les-in :is(bdi[dir],.fml)').forEach((e) => { const l = [...e.getClientRects()].map((x) => x.top); if (e.textContent.length < 28 && Math.max(...l) - Math.min(...l) > 4) out.push('"' + e.textContent + '" is split between two lines'); });
        /* a name and its number too: "Sentinel-2", "Landsat 8" */
        for (const w = document.createTreeWalker(document.querySelector('.les-col'), NodeFilter.SHOW_TEXT); w.nextNode();) for (const m of w.currentNode.data.matchAll(/[A-Za-z]{2}-\u2060?(?:\d|[A-Z]\d*\b)[\w-]*|[A-Z][A-Za-z]{2,}[ \u00a0]\d{1,4}(?!\d|[.,]\d)/g)) {
          const r = document.createRange(); r.setStart(w.currentNode, m.index); r.setEnd(w.currentNode, m.index + m[0].length);
          const l = [...r.getClientRects()].map((x) => x.top); if (Math.max(...l) - Math.min(...l) > 4) out.push('"' + m[0] + '" is split between two lines');
        }
        /* Safari puts its own number of a line that begins with <details> far from the words, or loses it: the page writes these numbers itself (lesson.css) */
        document.querySelectorAll('.les-in ol>li>details:first-child>summary').forEach((e) => { if (getComputedStyle(e.closest('ol')).listStyleType !== 'none' || !/counter/.test(getComputedStyle(e, '::before').content)) out.push('"' + e.textContent.slice(0, 20) + '" has a number of the browser'); });
        if (roll.scrollWidth > roll.clientWidth + 1 || document.documentElement.scrollWidth > Math.min(innerWidth, screen.width)) out.push('scrolls sideways');
        document.querySelectorAll('.les img').forEach((m) => { if (m.complete && !m.naturalWidth) out.push('no picture ' + m.getAttribute('src')); });
        return out;
      }, '#/lesson/' + at).catch((x) => [String(x.message).slice(0, 160)]);
      n++; if (r.length) bad.push(at + ': ' + r.slice(0, 3).join(', '));
    }
    check(width + ' on ' + height + ': all ' + n + ' screens are drawn, nothing is wider than its column, no picture is missing', n > 100 && !bad.length && !gone.length, bad.length + ' ' + bad.slice(0, 4).join(' | ') + ' ' + gone.slice(0, 3).join(' '));
    check(width + ' on ' + height + ': no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }));
}

/* ---------- 5f. how a topic is read, and the light mode ---------- */
/* One lesson, and three ways to read it that each learner picks from (2026-12-24): a study page, which is what somebody who chose
   nothing has, an article, and the whole screen. On a study page the list of the parts closes with one small button and the words
   take its room. All of it in the light mode too. Whatever is picked, the reader stays at the words they were reading. */
if (on('5f', 'how a topic is read, and the light mode')) {
  const J = JSON.stringify, h = lessonHash(ch2, ch2.lessons[2]) + '/s2', store = (look) => ({ 'etz7-state:solo': partway(), ...(look ? { 'campus:look': J(look) } : {}) });
  const kept = (p) => p.evaluate(() => JSON.parse(localStorage.getItem('campus:look') || '{}'));
  /* what is seen, and where it stands: the words that are read, the simulation beside them, the names of the parts, the thin line of
     the bar; and the ground under all of it. day: the simulation was told to draw on a light ground */
  const page = (p) => p.evaluate(() => {
    const box = (q) => { const e = document.querySelector(q), r = e && e.getBoundingClientRect(); return r && r.width && e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) ? { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom), w: Math.round(r.width) } : null; };
    return { now: [...document.querySelectorAll('.les-p')].findIndex((e) => e.hasAttribute('data-now')), text: box('.les-p[data-now]>.les-in'), sim: box('.les-stage'), list: box('.les-rail ol span'), line: box('.les-prog button'), own: document.querySelectorAll('.les-col iframe').length,
      light: +getComputedStyle(document.body).backgroundColor.match(/\d+/)[0] > 200, day: document.querySelector('.les-stage').contentDocument.documentElement.classList.contains('day'), over: document.documentElement.scrollWidth - Math.min(innerWidth, screen.width) };
  });
  const there = async (p) => { await inLesson(p); await p.waitForSelector('.les-page.staged', { timeout: 15000 }).catch(() => {}); await LS.still(p); await p.waitForTimeout(400); return page(p); };
  const pick = async (p, what) => { if (await p.locator('#lesViews').isHidden()) await p.click('.les-view'); await p.click('#lesViews [data-pick="' + what + '"]'); await LS.still(p); await p.waitForTimeout(400); return page(p); };
  {
    const v = await open('/maslul/' + h, { store: store() }), p = v.page, pm = p.locator('.les-pm'), a = await there(p);
    check('a study page: the words have most of the room, and beside them stands one small picture that does not touch them, on the same quiet ground', !!a.text && a.text.w >= 560 && !!a.sim && a.sim.w <= 490 && a.sim.r <= a.text.l - 30 && !a.light && !a.day && await p.locator('#bg>*').count() === 0, J(a));
    check('the names of the parts stand on the other side of the words, with one small button that closes them', !!a.list && a.list.l > a.text.r && !a.line && await pm.getAttribute('aria-expanded') === 'true' && await pm.getAttribute('aria-label') === 'להסתיר את סרגל ההתקדמות', J(a));
    await pm.click(); await LS.still(p);
    const b = await page(p);
    check('closed: the words take the room, the picture does not move, and the reader is where they were', !b.list && b.text.w >= a.text.w + 90 && J(b.sim) === J(a.sim) && b.now === a.now && await pm.getAttribute('aria-expanded') === 'false' && (await kept(p)).l === 1, J([a, b]));
    await p.reload(); const c = await there(p);
    check('it is still closed on the next visit', !c.list && c.text.w === b.text.w, J(c));
    await pm.click(); await LS.still(p);
    const d = await page(p);
    check('one press brings it back', !!d.list && d.text.w === a.text.w && !('l' in await kept(p)), J(d));
    const e = await pick(p, 'r:article');
    check('an article: the same words, in one column, and each picture in its own place between them', e.now === a.now && !e.sim && e.own > 0 && e.text.w >= 600 && (await kept(p)).r === 'article', J(e));
    const f = await pick(p, 'r:full'), wall = await p.evaluate(() => { const i = document.querySelector('.les-bg img'), r = i && i.getBoundingClientRect(); return !!i && i.naturalWidth > 0 && r.width >= innerWidth && r.height >= innerHeight; });
    check('the whole screen: the same words again, a large picture, and the photograph of the topic over the whole screen behind them', f.now === a.now && !!f.sim && f.sim.w > 700 && !f.list && !!f.line && !f.own && wall && (await kept(p)).r === 'full', J([f, wall]));
    check('the panel marks what is picked', J(await p.locator('#lesViews [aria-pressed="true"]').evaluateAll((x) => x.map((y) => y.getAttribute('data-pick')))) === J(['r:full', 'm:dark']));
    const g = await pick(p, 'm:light');
    check('the light mode, from the same panel: at once, and the reader is where they were. On the whole screen the simulation stands in the round window, where it is night', g.light && !g.day && g.now === a.now && (await kept(p)).m === 'light', J(g));
    const k = await pick(p, 'r:page');
    check('a study page in the light mode stands exactly as in the dark one, and its simulation is drawn for a light ground', k.light && k.day && J([k.now, k.text, k.sim]) === J([a.now, a.text, a.sim]), J([a, k]));
    await p.keyboard.press('Escape');
    check('Escape closes the panel', await p.locator('#lesViews').isHidden());
    const pale = await faint(p);
    check('and every word of it can be read', !pale.length, pale.join(' | '));
    check('how a topic is read: no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  /* the page rolled by hand until q stands in the middle of the window; and what a figure in an article says now (has), with what it says when
     it is asked itself for the same state (want), and where it stands: up from the foot of the bar, and low over the end of the window */
  const wheelTo = async (p, q) => { for (let i = 0; i < 60; i++) { const d = await q.evaluate((e) => e.getBoundingClientRect().top - innerHeight * 0.55); if (Math.abs(d) < 60) break; await p.mouse.wheel(0, Math.max(-400, Math.min(400, d))); await p.waitForTimeout(40); } await LS.still(p); };
  const says = (f, v, st) => f.evaluate(async (f, [v, st]) => {
    const wait = (ms) => new Promise((ok) => setTimeout(ok, ms)), say = () => { const r = f.contentDocument && f.contentDocument.querySelector('.sim.on .sim-readout'); return r ? r.textContent : ''; }, b = f.getBoundingClientRect();
    for (let i = 0; i < 60 && !say(); i++) await wait(100); await wait(500); const has = say(); f.contentWindow.postMessage({ campusStage: 1, show: v, state: JSON.parse(st), ms: 0 }, '*'); await wait(500);
    return { has, want: say(), up: Math.round(b.top - document.querySelector('.les-top').getBoundingClientRect().bottom), low: Math.round(innerHeight - b.bottom) };
  }, [v, st]);
  /* an article: a word may be pressed far under its figure, as in the sample answer at the end of a chapter. The figure comes to it and lies
     right above the words, as the press has set it and not as the words beside it ask. It rolls together with them, also under a wheel that
     is over it, goes home when the reader goes back up, and the words that are read next have a figure that stands as they say. What it should say is asked of the
     figure itself, with the same state (want) */
  {
    let at = null; for (const e of OTHERS) for (const f of (await readdir(join(ROOT, 'maslul/lessons', e.id))).sort()) { const D = await LES(f.replace('.json', '')); for (const x of D.sum) { const m = x.m.find((y) => y.k === 'more' && /apx-set/.test(y.h)); if (m && new Set(x.m.filter((y) => y.v === m.v && y.s).map((y) => J(y.s))).size > 1) at = [D.id, m.v]; } }
    const v = await open('/maslul/#/lesson/' + (at || ['x'])[0] + '/sum', { width: 1295, height: 600, store: store({ r: 'article' }) }), p = v.page, sel = 'a.apx-set[data-sim="' + (at || [])[1] + '"]', links = p.locator('.les-p details ' + sel), out = []; await inLesson(p); await LS.still(p);
    const near = () => p.evaluateHandle(() => { const top = document.querySelector('.les-top').getBoundingClientRect().bottom, seen = (f) => { const b = f.getBoundingClientRect(); return Math.min(b.bottom, innerHeight) - Math.max(b.top, top); }; return [...document.querySelectorAll('.les-fig iframe')].sort((a, b) => seen(b) - seen(a))[0]; });      /* the figure that is seen best */
    /* the figure that came and the word: how far the word begins under it, whether the word is seen, and how large the empty place at home is */
    const beside = (a) => a.evaluate((e) => { const c = document.querySelector('.came'), b = c && c.getBoundingClientRect(), r = e.getClientRects()[0]; return { gap: b ? Math.round(r.top - b.bottom) : null, seen: r.top > document.querySelector('.les-top').getBoundingClientRect().bottom && r.bottom < innerHeight, at: b && Math.round(b.top), high: b && Math.round(b.height), home: b && parseFloat(c.parentNode.style.paddingTop), y: Math.round(document.querySelector('.les-roll').scrollTop) }; });
    const reads = async (st) => ({ ...await says(await near(), at[1], st), others: await p.evaluate(([sel, st]) => [...document.querySelectorAll('.les-p[data-now] ' + sel)].some((a) => a.dataset.state !== st), [sel, st]) });
    if (at) {
      const d = p.locator('.les-p details:has(' + sel + ') summary').first(); await wheelTo(p, d); await d.click(); await LS.still(p);
      for (let i = 0; i < await links.count(); i++) { const a = links.nth(i), st = await a.getAttribute('data-state'); await wheelTo(p, a); await a.click(); await p.waitForTimeout(700); await LS.still(p); out.push({ ...await reads(st), ...await beside(a) }); }
    }
    check('an article: a figure comes to the word that is pressed far under it, lies right above these words, and stands as the word says, not as the words beside it', out.length > 1 && out.every((x) => x.want && x.has === x.want && x.others && x.gap >= 0 && x.seen && x.up >= 0 && x.high >= 200 && x.home >= x.high) && out[0].want !== out[1].want, J([at, out]));
    if (out.length) {
      const last = links.nth(await links.count() - 1), over = async () => { const b = await p.locator('.came').boundingBox(); await p.mouse.move(b.x + b.width / 2, b.y + 60); }, o = await beside(last), w = [];
      await over(); for (const d of [40, 40, -80, -90]) { await p.mouse.wheel(0, d); await p.waitForTimeout(60); await LS.still(p); await p.waitForTimeout(350); w.push(await beside(last)); }
      check('it rolls together with the words, also with the mouse over it, and goes home when the reader goes back up', w.slice(0, 3).every((x, i) => x.gap === o.gap && x.y === o.y + [40, 80, 0][i]) && w[3].gap === null && await p.locator('.les-fig').evaluateAll((x) => x.every((f) => !f.style.paddingTop)), J([o, w]));
      await last.click(); await p.waitForTimeout(700); const again = await beside(last); await p.keyboard.press('Escape'); await p.waitForTimeout(350);
      check('and with Escape', again.gap >= 0 && (await beside(last)).gap === null, J(again)); await last.click(); await p.waitForTimeout(700); await LS.still(p);
    }
    const next = await p.evaluate((sel) => {
      const now = document.querySelector('.les-p[data-now]'), own = now.querySelector(sel).dataset.state, a = [...document.querySelectorAll('.les-p')], z = a.slice(a.indexOf(now) + 1).find((e) => !e.querySelector('details') && e.querySelector(sel) && e.querySelector(sel).dataset.state !== own); return z ? [a.indexOf(z), z.querySelector(sel).dataset.state] : null;
    }, sel);
    const over = next && await (await near()).asElement().boundingBox(); if (over) await p.mouse.move(over.x + over.width / 2, over.y + 60);
    for (let i = 0; next && i < 40 && !await p.locator('.les-p').nth(next[0]).evaluate((e) => e.hasAttribute('data-now')); i++) { await p.mouse.wheel(0, 40); await LS.still(p); }
    const z = next && await reads(next[1]);
    check('and when the reader goes on, the figure beside the next words stands as they say', !!z && !!z.want && z.has === z.want && z.want !== out[out.length - 1].want, J([next, z]));
    check('a word pressed in an article: no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  /* The closing page of a chapter names simulations of its topics, which have no figure on this page. In an article the one that was pressed
     comes to these words, seen whole and with its own caption: into the figure they have, or into a new one right under them. The next word
     of theirs turns the same figure. Once among the words, and once in a part that was opened */
  for (const fold of [false, true]) {
    let at = null; for (const c of C.chapters) { const D = await LES(c.id), have = new Set(D.sum.flatMap((x) => x.m.map((y) => y.on || y.v))); for (const x of D.sum) for (const y of x.m) { const a = [...new Set([...(y.h || '').matchAll(/<a class="apx-set[^>]*data-sim="([^"]+)"/g)].map((z) => z[1]).filter((z) => !have.has(z)))]; if (!at && a.length > 1 && (y.k === 'more') === fold) at = [c.id, a.slice(0, 2), D.caps]; } }
    const v = await open('/maslul/#/lesson/' + (at || ['x'])[0] + '/sum', { width: 1295, height: 600, store: store({ r: 'article' }) }), p = v.page, out = []; await inLesson(p); await LS.still(p);
    for (const sim of at ? at[1] : []) {
      const word = 'a.apx-set[data-sim="' + sim + '"]', own = p.locator('.les-p:has(' + word + ')').first(), a = own.locator(word).first(), d = own.locator('details:has(' + word + ')>summary');
      if (fold && !await a.isVisible()) { await wheelTo(p, d); await d.click(); await LS.still(p); }
      await wheelTo(p, a); await a.click(); await p.waitForTimeout(700); await LS.still(p);
      const n = await own.locator('.les-fig').count(), f = n ? await own.locator('.les-fig iframe').first().elementHandle({ timeout: 5000 }).catch(() => null) : null;
      out.push({ sim, n, cap: n ? await own.locator('.les-fig figcaption>div').first().evaluate((e, h) => { const i = document.createElement('i'), flat = (x) => x.textContent.replace(/[\s\u2060\u200e\u200f]+/g, ''); i.innerHTML = h; return flat(e) === flat(i); }, at[2][sim]) : null, under: n ? await a.evaluate((e) => !!(e.compareDocumentPosition(e.closest('.les-p').querySelector('.les-fig')) & 4)) : null, seen: await a.evaluate((e) => { const b = e.getBoundingClientRect(); return b.top > 50 && b.bottom < innerHeight; }), ...(f ? await says(f, sim, await a.getAttribute('data-state')) : {}) });
    }
    check('an article: a word about a simulation that has no figure on the page brings it, right under the words' + (fold ? ' of a part that was opened' : ''), out.length === 2 && out.every((x) => x.n === 1 && x.cap && x.under && x.want && x.has === x.want && x.up >= 0 && x.low >= 0) && out[0].want !== out[1].want, J([at && at.slice(0, 2), out]));
    check('and no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  /* A word is pressed further down, before the page has come to its passage. When the page comes there the simulation stays as this word
     says, and the first word of the passage does not take it back. Beside the words (a study page), and among them (an article) */
  {
    let at = null; for (const c of C.chapters) { const D = await LES(c.id); for (const [L, T] of Object.entries(D.topics)) T.parts.forEach((x, n) => x.m.forEach((y, i) => { const a = [...(y.h || '').matchAll(/<a class="apx-set[^>]*data-sim="([^"]+)" data-state="([^"]*)"/g)].map((z) => [z[1], z[2].replace(/&quot;/g, '"')]), b = x.m[i - 1]; if (!at && y.k === 'say' && b && b.v === y.v && b.s && a.length > 1 && a.every((z) => z[0] === y.v) && a[0][1] !== a[a.length - 1][1] && J(b.s) !== J(y.s)) at = [D.id + '/' + L + '/s' + (n + 1), y.v, a[0][1], a[a.length - 1][1]]; })); }
    for (const how of ['page', 'article']) {
      const v = await open('/maslul/#/lesson/' + (at || ['x'])[0], { width: 1295, height: 600, store: store({ r: how }) }), p = v.page, out = []; await inLesson(p); await LS.still(p);
      const nth = at ? await p.evaluate(([sim, ...L]) => [...document.querySelectorAll('.les-p')].findIndex((e) => L.every((st) => [...e.querySelectorAll('a.apx-set')].some((a) => a.dataset.sim === sim && a.dataset.state === st))), at.slice(1)) : -1;
      const own = p.locator('.les-p').nth(nth), word = (st) => own.locator('a.apx-set[data-state=\'' + st + '\']').first(), here = (d = 0) => own.evaluate((e, d) => (d ? e.previousElementSibling : e).hasAttribute('data-now'), d);
      const reads = async () => { await p.waitForTimeout(700); return p.evaluate(() => { for (const f of document.querySelectorAll('.les iframe')) { const b = f.getBoundingClientRect(), r = b.width > 99 && b.bottom > 90 && b.top < innerHeight - 90 && f.contentDocument.querySelector('.sim.on .sim-readout'); if (r && r.textContent) return r.textContent; } return ''; }); };
      if (nth > 0) {
        for (let i = 0; i < 200 && !await here(1); i++) { await p.mouse.wheel(0, 40); await LS.still(p); }
        await word(at[3]).click(); out.push(await reads(), await here());
        for (let i = 0; i < 60 && !await here(); i++) { await p.mouse.wheel(0, 20); await LS.still(p); }
        out.push(await reads(), await here()); await word(at[2]).click(); out.push(await reads());
      }
      check((how === 'page' ? 'a study page' : 'an article') + ': a word that was pressed before the page came to it stays when the page gets there', out.length === 5 && !!out[0] && !out[1] && out[2] === out[0] && out[3] && out[4] !== out[0], J([at, out]));
      check('and no errors', !v.errors.length, v.errors.join(' | '));
      await v.ctx.close();
    }
  }
  /* A topic that opens in its middle, where the reader stopped: the answers above it wait for their guess, each closed to one line, and the
     page is measured so from the start. It is looked at in its first frame, before the browser says that something changed its height: on a
     busy machine that came late, and the page rolled away by itself. A font that comes just then moves the words by a line or two, and the
     page puts that right when it is told; answers that were measured open are 300 px and more */
  {
    let at = ''; for (const e of OTHERS) for (const f of (await readdir(join(ROOT, 'maslul/lessons', e.id))).sort()) { const D = await LES(f.replace('.json', '')); for (const [L, T] of Object.entries(D.topics)) if (!at && T.parts.slice(0, -1).filter((x) => x.m.some((y) => y.k === 'guess')).length > 2) at = '#/lesson/' + D.id + '/' + L + '/s' + T.parts.length; }
    const v = await open('/maslul/' + at, { store: store() }), p = v.page;
    await v.ctx.addInitScript(() => { if (window === top) requestAnimationFrame(function look() {
      const e = document.querySelector('.les-p[data-now]'); if (!e) { requestAnimationFrame(look); return; }
      window.__first = { under: Math.round(e.firstChild.getBoundingClientRect().top - document.querySelector('.les-top').getBoundingClientRect().bottom), fonts: document.fonts.status, closed: document.querySelectorAll('.les-p.wait').length };
    }); });
    await p.reload(); await p.waitForFunction(() => window.__first, null, { timeout: 15000 }).catch(() => {});
    const a = await p.evaluate(() => window.__first);
    check('a topic that opens in its middle: the first words of its step stand at the top of the page from the first moment', !!a && a.closed > 2 && Math.abs(a.under - 30) < 120, J([at, a]));
    await v.ctx.close();
  }
  /* a chapter opens with its film, in the round window of the light mode: the tools of the bar stand clear of that window, and their words
     stand beside them wherever there is room, in a low window too, so they do not go and come back on the way down */
  {
    const v = await open('/maslul/#/lesson/' + C.chapters[2].id + '/open', { store: store({ m: 'light' }) }), p = v.page, out = []; await inLesson(p);
    for (const [width, height, words] of [[1342, 640, 3], [1295, 600, 3], [1024, 500, 3], [1920, 940, 3], [1440, 780, 0], [1342, 700, 0]]) {
      await p.setViewportSize({ width, height }); await LS.still(p); await p.waitForTimeout(500);
      const r = await p.evaluate(() => {
        const [e, m] = [...document.querySelectorAll('.les-scene,.les-scene *')].map((e) => [e, /circle\(([\d.]+)px at ([\d.-]+)px ([\d.-]+)px\)/.exec(getComputedStyle(e).clipPath)]).find((x) => x[1]) || [];
        if (!m) return null;
        const z = e.getBoundingClientRect(), t = [...document.querySelectorAll('.les-tools button')].filter((x) => x.offsetWidth), at = t.map((x) => x.getBoundingClientRect()), up = z.top + +m[3] - Math.max(...at.map((x) => x.bottom));
        return { film: document.querySelector('.les-page').dataset.k === 'film', words: t.filter((x) => x.querySelector('span').offsetWidth > 9).length, gap: Math.round(z.left + +m[2] - (up < +m[1] ? Math.sqrt(m[1] ** 2 - up ** 2) : 0) - Math.max(...at.map((x) => x.right))) };
      });
      if (!r || !r.film || r.words !== words || r.gap < 6) out.push([width, height, r]);
    }
    check('the light mode, the film that opens a chapter: the tools of the bar stand clear of the round window, with their words where there is room', !out.length, J(out));
    await v.ctx.close();
  }
  /* a low window, and a topic with many parts: their list rolls by itself, and the part that is read is always seen in it */
  {
    let most = null; for (const c of C.chapters) for (const L of c.lessons) { const n = (await LES(c.id)).topics[L.id].parts.length; if (!most || n > most[1]) most = [lessonHash(c, L), n]; }
    const v = await open('/maslul/' + most[0], { width: 1342, height: 440, store: store() }), p = v.page, out = []; await inLesson(p); await LS.still(p);
    const seen = () => p.evaluate(() => { const o = document.querySelector('.les-rail ol'), c = o.querySelector('.c'), a = o.getBoundingClientRect(), b = c.getBoundingClientRect(); return { n: +c.firstChild.getAttribute('data-n'), ok: b.top >= a.top - 1 && b.bottom <= a.bottom + 1 && a.bottom <= innerHeight, more: o.scrollHeight - o.clientHeight }; });
    for (let i = 1; i <= most[1] + 2; i++) { await p.evaluate((k) => { const a = document.querySelectorAll('.les-rail li button'); a[Math.min(k, a.length) - 1].click(); }, i); await LS.still(p); await p.waitForTimeout(60); out.push(await seen()); }
    check('a low window: the part that is read is seen in the list of the parts, from the first to the last', out[0].more > 20 && out.every((x) => x.ok) && out[out.length - 1].n > most[1], J([most, out]));
    check('a low window: no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  for (const m of ['dark', 'light']) {
    const v = await open('/maslul/' + h, { width: 390, store: store({ m }) }), p = v.page, a = await there(p), w = 'on a phone, ' + m + ': ';
    check(w + 'the picture stands under the bar and the words under it, with the thin line of the bar and no list beside them', !!a.sim && !!a.text && a.sim.b <= a.text.t && !a.list && !!a.line && a.light === (m === 'light') && a.day === a.light && a.over <= 0, J(a));
    const b = await pick(p, 'r:article'), c = await pick(p, 'r:full');
    check(w + 'an article and the whole screen too, at the same words', !b.sim && b.own > 0 && !!c.sim && !c.own && b.now === a.now && c.now === a.now && b.over <= 0 && c.over <= 0, J([a.now, b, c]));
    /* the narrowest phone, a usual one, and one that is held sideways */
    for (const [width, height, side = 0] of [[320, 568], [390, 664], [667, 375], [640, 360], [693, 320, 38]]) {
      await camera(p, { left: side, right: side }); await p.setViewportSize({ width, height }); await LS.still(p); if (await p.locator('#lesViews').isHidden()) await p.click('.les-view'); await p.waitForTimeout(400);
      const q = await p.evaluate(() => {
        const e = document.querySelector('#lesViews'), b = e.getBoundingClientRect(), away = (x) => { const r = x.getBoundingClientRect(); return r.left < b.left + 4 || r.right > b.right - 4 || r.bottom > b.bottom - 4; };
        return { sides: [b.left, innerWidth - b.right, innerHeight - b.bottom].map(Math.round), more: e.scrollWidth - e.clientWidth, cut: [...e.querySelectorAll('[data-pick]')].filter((x) => [...x.children].some(away)).map((x) => x.innerText.trim()) };
      });
      check(w + 'the panel of the views at ' + width + ' by ' + height + ': every choice stands whole inside it', q.sides.every((x, i) => x >= (i < 2 ? side : 0)) && q.more <= 0 && !q.cut.length, J(q));
    }
    check(w + 'no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  /* a phone, the whole screen. The words of a step go up over the photograph of the next one, so the dark behind them goes with them, also when they had a
     simulation; as long as they pass, the photograph is half dark, and it lights up when they have left. From question to question of a quiz it stays half dark */
  {
    const v = await open('/maslul/' + h, { width: 390, height: 664, store: store({ r: 'full' }) }), p = v.page; await there(p);
    const r = await p.evaluate(async () => {
      const roll = document.querySelector('.les-roll'), page = document.querySelector('.les-page'), H = roll.clientHeight, E = [...document.querySelectorAll('.les-p')], end = (e) => e.firstElementChild.getBoundingClientRect().bottom + roll.scrollTop,
        dark = () => [page.classList.contains('dusk'), +getComputedStyle(document.querySelector('.les-bg'), '::before').opacity], to = async (y) => { roll.scrollTo({ top: y, behavior: 'instant' }); await new Promise((ok) => setTimeout(ok, 150)); return dark(); };
      const i = E.findIndex((e, k) => k && !e.matches('.pho,.wide') && E[k + 1] && E[k + 1].matches('.pho.step') && end(E[k + 1]) - end(e) > H * 0.6), Q = E.filter((e) => e.matches('.k-quiz')), out = { i, asks: Q.length, ground: getComputedStyle(E[i].firstElementChild, '::before').backgroundImage !== 'none', quiz: [], takes: [] };
      out.pass = await to(end(E[i]) - H * 0.3); out.left = await to(end(E[i]) - 20);
      for (let y = end(Q[0]) - H * 0.4; y < end(Q[Q.length - 1]) - H * 0.4; y += 180) out.quiz.push((await to(y))[0]);
      for (const e of E) if (!e.matches('.wide')) {
        const w = document.createTreeWalker(e.firstElementChild, NodeFilter.SHOW_TEXT), g = document.createRange(); let last = null; while (w.nextNode()) { g.selectNodeContents(w.currentNode); const x = [...g.getClientRects()].pop(); if (w.currentNode.data.trim() && x && x.width > 4 && w.currentNode.parentElement.checkVisibility({ visibilityProperty: true, opacityProperty: true })) last = w.currentNode; }
        if (!last) continue; await to(end(e) - H * 0.7); g.selectNodeContents(last); const x = [...g.getClientRects()].pop(), o = document.elementFromPoint(x.left + x.width / 2, x.top + x.height / 2), q = o && o.closest('.les-p'); if (q && q !== e) out.takes.push(last.data.trim().slice(0, 30));
      }
      return out;
    });
    check('on a phone, on the whole screen: the last words of a step with a simulation have a dark ground of their own, the photograph of the next step is half dark while they pass, and lights up when they have left', r.i > 0 && r.ground && r.pass[0] && r.pass[1] > 0.5 && r.pass[1] < 0.8 && !r.left[0] && !r.left[1], J(r));
    check('from question to question of its quiz the photograph does not go on and off', r.asks > 3 && r.quiz.length > 5 && r.quiz.every((x) => x), J(r.quiz));
    check('and the dark behind a passage takes no press from the words above it', !r.takes.length && !v.errors.length, J([r.takes, v.errors]));
    await v.ctx.close();
  }
  /* the opening of a chapter in the light mode of a phone, as it is as long as the chapter has no film: its question may be four lines long, and the round window ends above them all */
  await Promise.all([[390, 664], [360, 640]].map(async ([width, height]) => {
    const v = await open('/maslul/', { width, height, store: store({ m: 'light' }) }), p = v.page, bad = []; let n = 0, of = 0;
    await v.ctx.route(/\/hub\/packs\/[^?]*\.json/, async (r) => { const q = await r.fetch(), d = await q.json(); if (d.stageVideos) delete d.stageVideos.open; await r.fulfill({ response: q, json: d }); });
    for (const e of [CATALOG.find((x) => x.id === 'apollo'), ...OTHERS]) for (const c of JSON.parse(await readFile(join(ROOT, 'maslul/data/' + e.id + '.json'), 'utf8')).chapters) {
      of++; const r = await p.evaluate(async (at) => {
        location.hash = at; const t0 = performance.now(), here = () => { const a = document.querySelector('.toc li.on > a'); return document.querySelector('.les-p[data-now]') && a && a.getAttribute('data-go') === 'open' && at.startsWith(a.getAttribute('href').split('/').slice(0, 3).join('/')); };
        while (!here() && performance.now() - t0 < 15000) await new Promise((ok) => setTimeout(ok, 20)); if (!here()) return null;
        await document.fonts.ready; for (let i = 0; i < 3; i++) await new Promise((ok) => requestAnimationFrame(ok));
        const e = document.querySelector('.les-p[data-now]'), g = document.createRange(), w = document.createTreeWalker(e.firstElementChild, NodeFilter.SHOW_TEXT); while (w.nextNode() && !w.currentNode.data.trim()); g.selectNodeContents(w.currentNode);
        return [e.matches('.k-cover'), Math.round(g.getClientRects()[0].top), parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--lb'))];
      }, '#/lesson/' + c.id + '/open');
      if (!r || !r[0]) bad.push(c.id + ' was not drawn'); else if (n++, !(r[1] > r[2] + 6)) bad.push(c.id + ' begins at ' + r[1] + ', the window ends at ' + r[2]);
    }
    check(width + ' on ' + height + ', light: the words of every opening stand under the round window', n === of && of > 10 && !bad.length && !v.errors.length, J([n, of, bad, v.errors])); await v.ctx.close();
  }));
}

/* the first step that opens with a photograph of its own, and has a simulation after it */
const firstShot = async () => {
  for (const e of OTHERS) for (const f of await readdir(join(ROOT, 'maslul/lessons', e.id))) {
    const D = await LES(f.replace('.json', ''));
    for (const [L, T] of Object.entries(D.topics)) for (const [i, x] of T.parts.entries()) { const m = x.m[0]; if (D.photos[m.pic] && x.m.some((y) => y.v)) return { D, L, m, at: '#/lesson/' + D.id + '/' + L + '/s' + (i + 1) }; }
  }
};

/* ---------- 5g. what stands beside the words ---------- */
/* Under a simulation that stands beside a text there is its caption: what is seen in it, and what each of its colours is. Where the
   simulation has no room for it, in an article on a phone, the caption stands under it in the text. Beside the words of a study page
   on a phone there is none: one press opens the simulation on the whole screen, with everything it has. And a simulation stays only
   as long as its step: a step with no picture of its own has the photograph of its topic, and on a phone the whole screen. */
if (on('5g', 'what stands beside the words')) {
  const J = JSON.stringify, h = lessonHash(ch2, ch2.lessons[2]) + '/s2', store = (r) => ({ 'etz7-state:solo': partway(), 'campus:look': J({ r }) });
  /* how many captions are seen: under the simulation beside the words, and under each figure of an article (in it, and in the text) */
  const caps = (p) => p.evaluate(() => {
    const all = { opacityProperty: true, visibilityProperty: true }, seen = (e) => !!e && e.checkVisibility(all) && e.innerText.trim().length > 20;
    const own = (f) => [...f.contentDocument.querySelectorAll('figure.on .dk-words>.dk-cap')].filter(seen).length, st = document.querySelector('.les-stage');
    return { beside: st && st.checkVisibility(all) ? own(st) : 0, text: [...document.querySelectorAll('.les-fig.on')].map((f) => own(f.querySelector('iframe')) + [...f.querySelectorAll('figcaption>:first-child')].filter(seen).length) };
  });
  for (const [r, width, height, beside] of [['page', 1342, 780, 1], ['page', 1295, 600, 1], ['page', 1920, 940, 1], ['page', 390, 844, 0], ['full', 1342, 780, 0], ['full', 390, 844, 0], ['article', 1342, 780, 0], ['article', 390, 844, 0]]) {
    const v = await open('/maslul/' + h, { width, height, store: store(r) }), p = v.page, w = r + ', ' + width + ' on ' + height + ': ';
    await inLesson(p); await p.waitForSelector(r === 'article' ? '.les-fig.on' : '.les-page.staged', { timeout: 15000 }).catch(() => {}); await LS.still(p); await p.waitForTimeout(500);
    const a = await caps(p);
    /* a photograph or a map inside a simulation has round corners, but at a side of the screen it is cut (check 14 of tools/e2e_sims.mjs). A simulation cannot see where it stands: the page tells it */
    const free = await p.evaluate(() => [...document.querySelectorAll('.les-stage,.les-fig.on iframe')].filter((f) => f.checkVisibility() && f.contentDocument.querySelector('figure.on')).map((f) => f.contentWindow.Campus.free()));
    const off = r === 'article' || width > 620; check(w + (off ? 'every simulation knows that it stands off the sides of the screen' : 'the simulation knows that it goes from side to side'), free.length > 0 && free.every((x) => x === off), J(free));
    if (r !== 'article') check(w + (beside ? 'the caption stands under the simulation' : 'no caption beside the words'), a.beside === beside && !a.text.length, J(a));
    else {
      check(w + 'every simulation has its caption, once', a.text.length > 0 && a.text.every((n) => n === 1) && await p.locator('.les-page.brief').count() === (width < 700 ? 1 : 0), J(a));
      /* a hand on the first one that has a slider */
      const f = p.locator('.les-fig.on').first(), k = f.locator('iframe').contentFrame().locator('figure.on input[type=range]:visible').first(), high = () => f.evaluate((e) => e.offsetHeight);
      await f.scrollIntoViewIfNeeded(); await LS.still(p); const was = await high();
      await k.focus(); await k.press('ArrowRight'); await p.waitForTimeout(200);
      const said = await f.evaluate((e) => { const c = e.querySelector('figcaption'), n = c.checkVisibility() ? c.lastChild : e.querySelector('iframe').contentDocument.querySelector('figure.on .sim-readout'); return !!n && getComputedStyle(n).visibility === 'visible' && n.textContent.trim().length > 3; }), now = await caps(p);
      check(w + 'a hand on it brings its numbers in the place of the caption, and nothing under it goes up', said && now.text[0] === 0 && await high() >= was, J([said, now, was, await high()]));
    }
    /* the top line belongs to the page: its tools end where the page ends, over the figure, also in a window much wider than the page */
    if (r !== 'full' && width >= 1180) {
      const e = await p.evaluate(() => ['.les-tools', '.les-stage', '.les-back'].map((q) => { const b = document.querySelector(q)?.getBoundingClientRect(); return b && [Math.round(b.left), Math.round(innerWidth - b.right)]; }));
      check(w + 'the tools of the top line stand in line with the page', Math.abs(e[0][0] - (r === 'page' ? e[1][0] : e[2][1])) <= 1, J(e));
    }
    if (r === 'page' && width < 700) {
      await p.frameLocator('.les-stage').locator('figure.on .dk-open').click(); await p.waitForSelector('.les-page.full'); await p.waitForTimeout(500);
      const z = await caps(p); check(w + 'and on the whole screen the simulation has it', z.beside === 1, J(z));
    }
    check(w + 'no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
  /* a tablet that stands: the simulation is above the words, with a margin at its sides, and its drawing is laid out for a low and wide place (sheet: engine/campus.js) */
  for (const r of ['page', 'full']) {
    const v = await open('/maslul/' + lessonHash(C.chapters[4], C.chapters[4].lessons[0]) + '/s2', { width: 820, height: 1106, store: store(r) }), p = v.page, w = 'a tablet that stands, ' + r + ': ';
    await inLesson(p); await p.waitForSelector('.les-page.staged', { timeout: 15000 }).catch(() => {}); await LS.still(p); await p.waitForTimeout(500);
    const a = await p.evaluate(() => {
      const f = document.querySelector('.les-stage'), b = f.getBoundingClientRect(), c = f.contentDocument.querySelector('figure.on canvas'), t = document.querySelector('.les-p[data-now]>.les-in').getBoundingClientRect();
      return { margin: [b.left, innerWidth - b.right].map(Math.round), text: [t.left, t.width].map(Math.round), sheet: Math.round(c.sheet), shown: c.clientWidth };
    });
    check(w + 'the simulation keeps away from the edges of the screen, and its drawing is laid out for its place', a.margin.every((x) => x >= 24) && a.sheet >= 520 && a.sheet < 560 && a.shown > a.sheet, J(a));
    check(w + 'no line of the text is longer than one reads with ease', a.text[1] <= 680 && a.text[0] >= 60, J(a));
    check(w + 'no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
  const onward = async (p) => {                    /* to the next passage */
    await p.evaluate(() => { const L = document.querySelector('.les-roll'), a = [...document.querySelectorAll('.les-p')]; L.scrollTop = a[a.findIndex((e) => e.hasAttribute('data-now')) + 1].offsetTop - 80; });
    await LS.still(p); await p.waitForTimeout(700);
  };
  /* the photograph of a chapter: what is seen in it, and who took it (credits.json beside the photographs) */
  const KNOWN = {};
  for (const e of [CATALOG.find((x) => x.id === 'apollo'), ...OTHERS]) for (const c of JSON.parse(await readFile(join(ROOT, 'maslul/data', e.id + '.json'), 'utf8')).chapters) if (/\/chapters\//.test(c.pic)) KNOWN[c.id] = c.cap;
  check('the photograph of every chapter has its line', Object.keys(KNOWN).length > 0 && Object.values(KNOWN).every((c) => c && c.length === 2 && c.every((t) => t.length > 3)), Object.keys(KNOWN).filter((k) => !KNOWN[k]).join(' '));
  /* a step whose words show nothing, after one that has a simulation */
  let bare = null;
  for (const c of C.chapters) for (const [L, T] of Object.entries((await LES(c.id)).topics)) { const own = T.parts.map((x) => x.m.some((m) => m.v || m.on)), i = own.indexOf(false, 1); if (!bare && i > 0 && T.parts[i - 1].m[0].v) bare = ['#/lesson/' + c.id + '/' + L + '/s', i]; }
  for (const width of [1342, 390]) {
    const v = await open('/maslul/' + bare.join(''), { width, height: width < 700 ? 844 : 780, store: store('page') }), p = v.page, w = 'a step with no picture of its own, ' + width + ': ';
    const look = async () => { await LS.still(p); await p.waitForTimeout(700); return p.evaluate(() => {
      const all = { opacityProperty: true, visibilityProperty: true }, i = document.querySelector('.les-scene img'), t = document.querySelector('.les-p[data-now]>.les-in').getBoundingClientRect();
      const c = document.querySelector('.les-cap');
      return { sim: document.querySelector('.les-stage').checkVisibility(all) && !document.querySelector('.les-page.photo'), photo: !!i && i.naturalWidth > 0 && i.checkVisibility(all), cap: c.checkVisibility(all) ? c.innerText : '', under: Math.round(t.top - document.querySelector('.les-top').getBoundingClientRect().bottom) }; }); };
    await inLesson(p); await p.waitForSelector('.les-page.staged', { timeout: 15000 }).catch(() => {}); const a = await look(), next = bare[0] + (bare[1] + 1);
    await p.evaluate((x) => { location.hash = x; }, next); await went(p, next); const b = await look();
    check(w + (width < 700 ? 'its words have the whole screen, from right under the bar' : 'the simulation of the step before is gone, and the photograph of the topic stands there'), a.sim && !b.sim && (width < 700 ? !b.photo && b.under >= 0 && b.under < 60 : b.photo), J([bare, a, b]));
    if (width > 700) check(w + 'the photograph has its line', !a.cap && norm(b.cap).startsWith(norm(C.chapters.find((c) => bare[0].includes('/' + c.id + '/')).cap[0])), J([a.cap, b.cap]));
    check(w + 'no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
  /* what the words ask for (data-ctl) stands in the line under the drawing at that moment, also when the state it starts from has moved
     another control (25.12: "press Run", and a slider stood there). The step is the last one of a course that has both */
  let wish = null;
  for (const e of OTHERS) for (const [i, c] of JSON.parse(await readFile(join(ROOT, 'maslul/data', e.id + '.json'), 'utf8')).chapters.entries()) {
    const dir = join(ROOT, 'hub', e.id + '-sims'), file = (await readdir(dir)).find((f) => f.startsWith(String(i + 1).padStart(2, '0')) && f.endsWith('.html')); if (!file) continue;
    const ctl = JSON.parse(/id="asks">(.*?)<\/script>/.exec(await readFile(join(dir, file), 'utf8'))[1]);
    for (const [L, T] of Object.entries((await LES(c.id)).topics)) T.parts.forEach((x, k) => { const g = x.m.find((m) => m.k === 'guess'), t = x.m.find((m) => m.k === 'try'); if (g && t && g.s && g.v === t.v && ctl[g.v] && ctl[g.v] !== '*') wish = { at: '#/lesson/' + c.id + '/' + L + '/s' + (k + 1), name: ctl[g.v] }; });
  }
  for (const [r, width, height] of [['page', 390, 844], ['full', 390, 844], ['article', 390, 844], ['page', 1342, 780]]) {
    const v = await open('/maslul/' + wish.at, { width, height, store: store(r) }), p = v.page, w = 'what the words ask for, ' + r + ', ' + width + ': ';
    await inLesson(p); await LS.still(p); await p.locator(LK + ' .opt').first().click(); await p.waitForTimeout(1200);
    await p.evaluate(() => { const e = [...document.querySelectorAll('.x-try')].find((x) => x.checkVisibility() && x.getBoundingClientRect().top > document.querySelector('.les-p[data-now]').getBoundingClientRect().top); document.querySelector('.les-roll').scrollBy({ top: e.getBoundingClientRect().top - innerHeight * .55, behavior: 'instant' }); });
    await LS.still(p); await p.waitForTimeout(1500);
    const o = await p.evaluate((name) => {
      const near = [...document.querySelectorAll('.les-stage, .les-fig iframe')].filter((f) => f.checkVisibility()).sort((a, b) => Math.abs(a.getBoundingClientRect().top - innerHeight / 2) - Math.abs(b.getBoundingClientRect().top - innerHeight / 2));
      const f = near.map((x) => x.contentDocument.querySelector('figure.on')).find((x) => x && x.dataset.ctl === name); if (!f) return 'no figure that is asked for ' + name;
      const b = [...f.querySelectorAll('.ctl, .ctl-choice, .sim-btn')].find((x) => (x.matches('.sim-btn') ? x : x.querySelector('.ctl-name') || x).textContent === name), z = (b.closest('.dk-row') || b).getBoundingClientRect();
      return (b.matches('.ctl-choice') ? [...b.querySelectorAll('.sim-btn')] : [b]).some((x) => { const q = x.getBoundingClientRect(); return q.width > 0 && q.left > z.left - 2 && q.right < z.right + 2; }) ? '' : 'it is not in the line';
    }, wish.name);
    check(w + 'it is in sight when they ask for it', !o, J([wish, o])); check(w + 'no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
  /* a photograph: what is seen in it, and who took it, under it. On the whole screen, and in the small picture of a phone, there is none */
  const shot = await firstShot();
  for (const [r, width, height, under] of [['page', 1342, 780, 1], ['page', 1295, 600, 1], ['page', 390, 844, 0], ['full', 1342, 780, 0], ['article', 1342, 780, 2], ['article', 390, 844, 2]]) {
    const v = await open('/maslul/' + shot.at, { width, height, store: store(r) }), p = v.page, w = 'a photograph, ' + r + ', ' + width + ' on ' + height + ': ', line = norm(shot.D.photos[shot.m.pic][0]);
    await inLesson(p); await LS.still(p); await p.waitForTimeout(900);
    const o = await p.evaluate(() => {
      const all = { opacityProperty: true, visibilityProperty: true }, q = (s) => document.querySelector(s), box = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round); };
      const c = q('.les-cap'), im = q('.les-bg img');
      return { cap: c.checkVisibility(all) ? c.innerText : '', at: box(c), pic: box(q('.les-bg')), src: im && im.getAttribute('src'), figs: [...document.querySelectorAll('.les-ph')].map((f) => [f.querySelector('img').getAttribute('src'), (f.querySelector('figcaption') || { innerText: '' }).innerText]) };
    });
    if (under === 1) check(w + 'its line stands under it, inside the window', o.src === shot.m.pic && norm(o.cap).startsWith(line) && /צילום: \S/.test(norm(o.cap)) && o.at[1] >= o.pic[3] + 6 && o.at[3] <= height - 4 && o.at[0] >= o.pic[0] && o.at[2] <= o.pic[2], J(o));
    else if (under === 2) check(w + 'every photograph has its line', o.figs.some((x) => x[0] === shot.m.pic) && o.figs.every(([src, t]) => !shot.D.photos[src] || norm(t).startsWith(norm(shot.D.photos[src][0]))), J(o.figs));
    else check(w + 'no line', !o.cap, J(o));
    if (under === 1) {
      await onward(p); check(w + 'it leaves with its photograph', await p.locator('.les-page.photo').count() === 1 || !(await p.evaluate(() => document.querySelector('.les-cap').checkVisibility({ opacityProperty: true }))));
    }
    check(w + 'no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
  for (const id of [shot.D.id, ch1.id]) {
    const v = await open('/maslul/#/lesson/' + id + '/sum', { store: store('page') }), p = v.page, own = KNOWN[id], all = Object.values((await LES(id)).photos); await inLesson(p);
    if (own && !all.some((c) => c[0] === own[0])) all.unshift(own);
    const l = (await p.locator('.les-pics li p').allTextContents()).map(norm);
    if (all.length > 1) check('the end of a chapter: all its photographs, with their lines and their whole credit, and no word of them is marked', J(l) === J(all.map((c) => norm(c[0]) + ' צילום: ' + norm(c[1]))) && await p.locator('.les-pics .xt').count() === 0, J([l.slice(0, 3), all.slice(0, 3)]));
    else { await LS.still(p); await onward(p); check('the end of a chapter with one photograph: its line stands under it, and there is no list', !l.length && norm(await p.locator('.les-cap').innerText()).startsWith(norm(own[0])), J([l, own])); }
    await v.ctx.close();
  }
  /* the concept map has the whole width, and nothing behind its words: while they pass the place of the picture, or of the list of the parts, that one is gone */
  let mapped = null; for (const e of OTHERS) for (const c of JSON.parse(await readFile(join(ROOT, 'maslul/data', e.id + '.json'), 'utf8')).chapters) if (!mapped && (await LES(c.id).catch(() => ({}))).map) mapped = c.id;
  if (mapped) for (const [r, width, height] of [['page', 1295, 600], ['page', 900, 700], ['article', 1342, 780]]) {
    const v = await open('/maslul/#/lesson/' + mapped + '/sum', { width, height, store: store(r) }), p = v.page, w = 'the concept map, ' + r + ', ' + width + ' on ' + height + ': '; await inLesson(p); await LS.still(p);
    const o = await p.evaluate(async () => {
      const L = document.querySelector('.les-roll'), M = document.querySelector('.k-map>.les-in'), all = { opacityProperty: true, visibilityProperty: true }, q = (s) => [...document.querySelectorAll(s)].filter((e) => e.checkVisibility(all));
      const box = (e) => { const g = document.createRange(); g.selectNodeContents(e); return (e.matches('.map-t>*') ? g : e).getBoundingClientRect(); }, on = [], sides = new Set();
      const a = M.getBoundingClientRect().top - L.getBoundingClientRect().top + L.scrollTop, z = a + M.offsetHeight;
      for (let y = Math.max(0, a - innerHeight - 40); y < z + 40; y += 45) {
        L.scrollTop = y; await new Promise((n) => setTimeout(n, 70));
        const by = q('.les-bg,.les-cap,.les-stage,.les-rh,.les-rail li'), at = Math.round(y - a); by.forEach((e) => sides.add((e.closest('.les-rail') ? 'list' : 'picture') + (at < 0 ? ' before' : ' after')));
        for (const t of q('.map-t>*,.map-n .pw,.map-n>b,.map-l,.map-w')) for (const e of by) { const m = box(t), b = e.getBoundingClientRect(); if (Math.min(m.right, b.right) - Math.max(m.left, b.left) > 1 && Math.min(m.bottom, b.bottom) - Math.max(m.top, b.top) > 1) on.push([at, t.textContent.slice(0, 20), e.className || e.tagName]); }
      }
      return { on: on.slice(0, 4), sides: [...sides].sort().join(', ') };
    });
    check(w + 'its words never stand on what is beside the text, which is there before it and after it', !o.on.length && o.sides === (r === 'article' ? ['list'] : width < 1180 ? ['picture'] : ['list', 'picture']).flatMap((x) => [x + ' after', x + ' before']).join(', '), J(o));
    check(w + 'no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
  /* a remark that opens with its own heading shows it as one, and a list that was cut in two goes on as one list */
  {
    const heads = []; for (const e of [CATALOG.find((x) => x.id === 'apollo'), ...OTHERS]) for (const f of await readdir(join(ROOT, 'maslul/lessons', e.id))) heads.push(...(await readFile(join(ROOT, 'maslul/lessons', e.id, f), 'utf8')).matchAll(/<b class=\\"xa-l\\">([^<]*)<\/b> <b class=\\"xa-h\\">([^<]*)</g));
    check('the heading of a remark: no full stop, and its name is not said twice', heads.length > 20 && heads.every((x) => !/\.$/.test(x[2]) && x[2].indexOf(x[1]) < 0), J([heads.length, heads.filter((x) => /\.$/.test(x[2]) || x[2].indexOf(x[1]) >= 0).slice(0, 3).map((x) => x[2])]));
  }
}

/* ---------- 5h. on the whole screen, and back ---------- */
/* Beside a text a photograph is small. A press opens it over the whole screen, with its whole credit; another press, Escape or the way
   back of the browser returns to the words, and they did not move meanwhile. The same way back closes a simulation that a phone shows
   on the whole screen. Only the next one leaves the topic, and nothing is left behind in the history. */
if (on('5h', 'on the whole screen, and back')) {
  const J = JSON.stringify, shot = await firstShot(), credit = shot.D.photos[shot.m.pic], home = '#/course/' + CATALOG.find((x) => shot.D.id.indexOf(x.prefix || '\0') === 0).id;
  const big = (p) => p.evaluate(() => {
    const z = document.querySelector('.les-zoom'); if (!z) return { hash: location.hash };      /* the topic was left */
    const i = z.querySelector('img'), r = i && i.getBoundingClientRect(), w = z.querySelector('.zm-w'), on = z.checkVisibility();
    return { on, src: on && i ? i.getAttribute('src') : '', all: !!r && r.left <= 0 && r.top <= 0 && r.right >= innerWidth && r.bottom >= innerHeight, goes: [w.scrollLeft, w.scrollWidth - w.clientWidth, w.scrollHeight - w.clientHeight], cap: z.querySelector('.zm-c').textContent, still: document.querySelector('.les-page').inert,
      at: document.querySelector('.les-roll').scrollTop, hash: location.hash, hand: document.activeElement.className };
  });
  const enter = async (hash, o) => { const v = await open('/maslul/' + home, o), p = v.page; await p.evaluate((h) => { location.hash = h; }, hash); await inLesson(p); await LS.still(p); await p.waitForTimeout(900); return v; };
  const back = async (p) => { await p.goBack(); await p.waitForTimeout(350); };
  for (const [r, width, height, m] of [['page', 1342, 780, 'light'], ['page', 390, 844, 'dark'], ['article', 1342, 780, 'dark'], ['article', 360, 640, 'light']]) {
    const v = await enter(shot.at, { width, height, store: { 'etz7-state:solo': partway(), 'campus:look': J({ r, m }) } }), p = v.page, w = 'a photograph, ' + r + ', ' + width + ' on ' + height + ': ', phone = width < 700;
    const small = p.locator(r === 'page' ? '.les-scene>.les-open' : '.les-ph .les-open').first(), sign = () => small.locator('.ic').evaluate((e) => +getComputedStyle(e).opacity);
    await small.scrollIntoViewIfNeeded(); await LS.still(p); await LS.kept(p);
    const a = await big(p), from = r === 'page' ? shot.m.pic : await small.getAttribute('data-zoom');
    check(w + (phone ? 'the sign that it opens is on it' : 'the sign that it opens comes with the mouse'), phone ? await sign() === 1 : await sign() === 0 && (await small.hover(), await p.waitForTimeout(300), await sign() === 1));
    await small.click(); await p.waitForTimeout(300); const b = await big(p);
    check(w + 'a press opens the same photograph over the whole screen, and the words wait under it', !a.on && b.on && b.src === from && b.all && b.still && b.hash === a.hash && b.hand === 'zm-x', J([a, b]));
    if (r === 'page') { const dim = await faint(p); check(w + 'with its line and its whole credit, in the colours of the night', norm(b.cap) === norm(credit[0]) + ' צילום: ' + norm(credit[1]) && !dim.length, J([dim, b.cap, credit])); }
    if (phone) {
      await p.evaluate(() => { document.querySelector('.zm-w').scrollLeft = 1e5; }); const c = await big(p);
      check(w + 'it opens at its middle, and the finger goes along it to its end', Math.abs(b.goes[0] - b.goes[1] / 2) < 2 && b.goes[1] > width && c.goes[0] >= c.goes[1] - 1 && c.all, J([b.goes, c.goes]));
    }
    await p.keyboard.press('Escape'); await p.waitForTimeout(300); const d = await big(p);
    check(w + 'Escape returns to the words, where they were, and to the photograph that was pressed', !d.on && !d.still && d.at === a.at && d.hash === a.hash && d.hand === 'les-open', J([a, d]));
    await small.click(); await p.waitForTimeout(300); await p.locator('.zm-w').click({ position: { x: width / 2, y: height / 2 } }); await p.waitForTimeout(300); const e = await big(p);
    check(w + 'and so does a press on it', !e.on && !e.still && e.at === a.at, J(e));
    await small.click(); await p.waitForTimeout(300); const f = await big(p); await back(p); const g = await big(p);
    check(w + 'the way back of the browser closes it, and the topic stays', f.on && !g.on && !g.still && g.at === a.at && g.hash === a.hash, J([f, g]));
    await small.click(); await p.waitForTimeout(300); await p.reload(); await inLesson(p); await p.waitForTimeout(900); const k = await big(p);
    check(w + 'loaded again while it was open: the topic, without it', !k.on && !k.still && k.hash === a.hash, J(k));
    await back(p); check(w + 'and the next way back leaves the topic: nothing was left behind', await p.evaluate(() => location.hash) === home, await p.evaluate(() => location.hash));
    check(w + 'no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
  /* over the whole screen as a way to read there is nothing to open: the photograph is large already */
  {
    const v = await enter(shot.at, { width: 1342, height: 780, store: { 'etz7-state:solo': partway(), 'campus:look': J({ r: 'full' }) } });
    check('a photograph, full: there is nothing to press on it', await v.page.locator('.les-open:visible').count() === 0);
    await v.ctx.close();
  }
  /* the list at the end of a chapter */
  {
    const v = await enter('#/lesson/' + shot.D.id + '/sum', { width: 1342, height: 780, store: { 'etz7-state:solo': partway(), 'campus:look': J({ r: 'page' }) } }), p = v.page, one = p.locator('.les-pics .les-open').nth(1);
    await p.evaluate(() => { document.querySelector('.les-pics').closest('details').open = true; }); await one.scrollIntoViewIfNeeded(); await LS.still(p); await p.waitForTimeout(500); await one.click(); await p.waitForTimeout(300);
    const a = await big(p); check('the photographs of a chapter: each of them opens', a.on && a.all && a.src === await one.getAttribute('data-zoom') && norm(a.cap) === norm(await p.locator('.les-pics li').nth(1).locator('p').textContent()), J(a));
    await v.ctx.close();
  }
  /* a simulation, which a phone shows on the whole screen when it is touched */
  for (const r of ['page', 'article']) {
    const v = await enter(lessonHash(ch2, ch2.lessons[2]) + '/s2', { width: 390, store: { 'etz7-state:solo': partway(), 'campus:look': J({ r }) } }), p = v.page, w = 'a simulation on a phone, ' + r + ': ';
    const full = () => p.locator('.les-page.full').count(), hash = await p.evaluate(() => location.hash);
    const press = async () => { await p.frameLocator(r === 'page' ? '.les-stage' : '.les-fig.on iframe').first().locator('figure.on .dk-open').first().click(); await p.waitForTimeout(400); return full(); };
    if (r === 'article') await p.waitForSelector('.les-fig.on', { timeout: 15000 });
    const a = await press(); await back(p); const b = await full(), c = await press(); await p.locator('.les-shut').click(); await p.waitForTimeout(400); const d = await full();
    check(w + 'the way back of the browser closes it and the topic stays, and so does its own button', a === 1 && b === 0 && c === 1 && d === 0 && await p.evaluate(() => location.hash) === hash, J([a, b, c, d]));
    await back(p); check(w + 'and the next way back leaves the topic', await p.evaluate(() => location.hash) === home, await p.evaluate(() => location.hash));
    check(w + 'no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
  /* and on a computer, from the keyboard: the picture takes the screen and its controls stand beside it. In an article it is the one among
     the words itself, and no second one is loaded for it */
  for (const r of ['page', 'article']) {
    const v = await enter(lessonHash(ch2, ch2.lessons[2]) + '/s2', { width: 1342, height: 780, store: { 'etz7-state:solo': partway(), 'campus:look': J({ r }) } }), p = v.page, w = 'a simulation on a computer, ' + r + ': ';
    const place = r === 'page' ? '.les-stage' : '.les-fig.on iframe'; if (r === 'article') await p.waitForSelector('.les-fig.on', { timeout: 15000 });
    await p.evaluate((q) => { window.e2eFrame = document.querySelector(q); }, place); const inside = await (await p.evaluateHandle(() => window.e2eFrame)).contentFrame(), pull = inside.locator('figure.on input[type=range]').first(), button = inside.locator('figure.on .dk-open').first();
    const was = await pull.inputValue(); await button.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(400);
    const a = await p.evaluate(() => {
      const o = window.e2eFrame, big = document.querySelector('.les-page.full .big'), fig = o.contentDocument.querySelector('figure.on'), box = (e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; };
      const meet = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3], out = box(document.querySelector('.les-shut')), c = box(fig.querySelector('.sim-stage canvas'));
      return { same: !!big && big.contains(o), all: box(o).map(Math.round).join() === [0, 0, innerWidth, innerHeight].join(), wide: Math.round((c[2] - c[0]) / innerWidth * 100), under: [...fig.querySelectorAll('.sim-stage canvas, .ctl, .sim-btn, .dk-i, .dk-cap')].filter((e) => e.offsetParent && meet(out, box(e))).map((e) => e.className || e.tagName),
        hand: document.activeElement.className, role: big && big.getAttribute('role'), second: r2(o) };
      function r2(o) { const s = document.querySelector('.les-stage'); return s !== o && s.hasAttribute('src'); }
    });
    check(w + 'it takes the screen, and nothing of it lies under the way back', a.same && a.all && a.wide > 45 && !a.under.length && a.hand === 'les-shut' && a.role === 'dialog' && !a.second, J(a));
    const way = []; for (let i = 0; i < 14; i++) { await p.keyboard.press('Tab'); way.push(await p.evaluate(() => { const e = document.activeElement; return e === window.e2eFrame ? 'in it' : e === document.body ? 'out' : e.className; })); }
    check(w + 'the keys go round in it, and to nothing that lies behind', way.includes('in it') && way.includes('les-shut') && way.every((x) => ['in it', 'out', 'les-shut'].includes(x)), J(way));
    await pull.focus(); for (const k of ['ArrowRight', 'ArrowRight', 'ArrowLeft', 'ArrowLeft', 'ArrowLeft']) { await p.keyboard.press(k); if (await pull.inputValue() !== was) break; } const set = await pull.inputValue();
    await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    const b = await p.evaluate(() => ({ left: document.querySelectorAll('.full, .big, .holds, [inert], .les-page [role="dialog"]:not(.les-zoom)').length, hand: document.activeElement === window.e2eFrame && window.e2eFrame.contentDocument.activeElement.className, home: document.querySelector('.les-shut').parentNode.className + ' ' + document.querySelector('.les-mini').parentNode.className }));
    check(w + 'Escape closes it, back to the button that opened it, and what the hand set stays', !b.left && /dk-open/.test(b.hand || '') && b.home === 'les-front les-front' && set !== was && await pull.inputValue() === set, J([b, was, set, await pull.inputValue()]));
    check(w + 'no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
}

/* ---------- 5i. the words of a film, on a phone ----------
   The captions drawn into a film are 8 to 10 pixels high on a phone that is held upright. There it is shown without its foot, where
   nothing but them stands, and its words are under it, large: spoken() in maslul/app.js, their file from tools/film_words.py */
if (on('5i', 'the words of a film, on a phone')) {
  const J = JSON.stringify, films = [], file = (u) => join(ROOT, 'maslul', u), sec = (t) => { const [m, s] = t.split(':'); return m * 60 + +s; };
  for (const e of [CATALOG.find((x) => x.id === 'apollo'), ...OTHERS]) for (const f of (await readdir(join(ROOT, 'hub/packs', e.id))).filter((x) => x !== 'domain.json' && x.endsWith('.json'))) {
    const pk = JSON.parse(await readFile(join(ROOT, 'hub/packs', e.id, f), 'utf8')), of = pk.stageVideos || {};
    for (const [v, at] of [...pk.lessons.map((l) => [(pk.videos || []).find((x) => x.id === (l.video || {}).id), l.id]), [of.open, 'open'], [of.sum, 'sum']]) if (v && v.file) films.push({ v, h: '#/lesson/' + pk.id + '/' + at });
  }
  const read = async (u) => (u ? await readFile(file(u), 'utf8').catch(() => '') : '').split('\n\n').slice(2).map((x) => { const l = x.trim().split('\n'); return { t: sec((l[0] || '0:0').split(' ')[0]), s: l.slice(1).join('\n') }; }).filter((x) => x.s);
  for (const f of films) f.w = await read(f.v.words);
  check('every film of every course has its words beside it', films.length > 0 && films.every((f) => f.w.length > 5 && f.w[0].t < 3), films.filter((f) => !(f.w.length > 5 && f.w[0].t < 3)).map((f) => f.h).join(' '));
  const F = films.find((f) => !/\/(open|sum)$/.test(f.h) && f.w.length > 20), O = films.find((f) => /\/open$/.test(f.h)), ONE = films.find((f) => f.v.foot);      /* ONE: its captions take one line, and its picture goes on to line 650 */
  const see = (p) => p.evaluate(() => {
    const v = document.querySelector('.les-v video,.reel video'), c = document.querySelector('.les-cc'), r = v.getBoundingClientRect(), on = !!c && !!c.offsetParent, w = on && c.getBoundingClientRect(), t = on && getComputedStyle(c);
    return { w: r.width, tall: Math.round(r.height / r.width * 1280), fit: getComputedStyle(v).objectFit, strip: on, gap: on && w.top - r.bottom, wide: on && w.width, size: on && parseFloat(t.fontSize), ink: on && t.color + ' ' + t.backgroundColor, s: on ? c.innerText.trim() : '' };
  });
  const whole = (a) => a.tall === 720 && !a.strip, cut = (a, f) => a.tall === (f && f.v.foot || 612) && a.fit === 'cover' && a.strip && Math.abs(a.gap) < 1 && Math.abs(a.wide - a.w) < 1;
  const goTo = (p, t) => p.evaluate((t) => { const v = document.querySelector('.les-v video,.reel video'); v.pause(); v.currentTime = t; v.dispatchEvent(new Event('timeupdate')); }, t);
  const enter = async (f, o, first) => { const v = await open('/maslul/', o); if (first) await first(v.page); await v.page.evaluate((h) => { location.hash = h; }, f.h); await inLesson(v.page); await v.page.waitForTimeout(500); return v; };
  for (const [f, width, height, look] of [[F, 390, 664, {}], [F, 360, 640, { m: 'light', r: 'article', f: 'hand' }], [O, 320, 568, { m: 'light' }], [F, 430, 932, { r: 'full' }], ...(ONE ? [[ONE, 390, 844, {}]] : [])]) {
    const v = await enter(f, { width, height, store: { 'etz7-state:solo': partway(), 'campus:look': J(look) } }), p = v.page, name = `${width} on ${height}, ${look.r || 'page'}: `, k = Math.floor(f.w.length / 2), line = f.w[k];
    const a = await see(p); await goTo(p, line.t + 0.1); const b = await see(p);
    check(name + 'the film stands without its foot, and under it, as wide, its first words', cut(a, f) && Math.abs(a.w - width) < 1 && norm(a.s) === norm(f.w[0].s), J(a));
    check(name + 'they are read as text is, and in the colours of the film in the light mode too', a.size >= Math.min(width * 0.043, 20) && a.ink === 'rgb(255, 255, 255) rgb(0, 0, 0)', J(a));
    check(name + 'they are the words of the moment', cut(b, f) && norm(b.s) === norm(line.s), J([line, b]));
    if (width === 360) {
      await p.evaluate(() => document.fonts.ready);
      const long = await p.evaluate((all) => {
        const c = document.querySelector('.les-cc'), b = c.firstChild, row = parseFloat(getComputedStyle(c).lineHeight), was = b.innerHTML, bad = [];
        for (const s of all) { b.innerHTML = s.replace('\n', '<br>'); if (b.offsetHeight > 2.2 * row || b.scrollWidth > c.clientWidth) bad.push(s); }
        b.innerHTML = was; return bad;
      }, [...new Set(films.flatMap((x) => x.w.map((y) => y.s)))]);
      check(name + 'no words of any film take more than two lines, in the widest font there is', !long.length, long.length + ': ' + long.slice(0, 3).join(' | '));
    }
    if (width === 430) for (const w of [320, 390, 600]) {      /* a film whose captions take one line (foot in the pack): its picture goes on to line 650, and its words have as much less air */
      await p.setViewportSize({ width: w, height: 932 }); await p.waitForTimeout(400);
      const tall = () => p.evaluate(() => { const e = document.createElement('i'), c = document.querySelector('.les-cc'); e.style.cssText = 'position:absolute;visibility:hidden;height:var(--film)'; document.body.append(e); c.firstChild.innerHTML = 'שורה<br>ועוד שורה'; const r = [c.parentNode.getBoundingClientRect().height, e.getBoundingClientRect().height, c.scrollHeight - c.clientHeight]; e.remove(); return r; });
      const x = await tall(); await p.evaluate(() => document.querySelector('.les-v').style.setProperty('--till', 650)); const y = await tall(), l = await see(p);
      await p.evaluate(() => document.querySelector('.les-v').style.removeProperty('--till'));
      check(name + 'a film with one line of captions shows more of its picture, and nothing on the page moves, ' + w + ' wide', l.tall === 650 && l.strip && Math.abs(l.gap) < 1 && [x, y].every((r) => Math.abs(r[0] - r[1]) < 0.6 && r[2] <= 0), J([x, y, l]));
    }
    if (width === 390) {
      await p.setViewportSize({ width: 844, height: 390 }); await p.waitForTimeout(500); const c = await see(p);
      await goTo(p, f.w[1].t + 0.1); await p.setViewportSize({ width, height }); await p.waitForTimeout(500); const d = await see(p);
      check(name + 'turned on its side the film is whole, with the captions that are drawn into it; upright again, its words are those of the moment', whole(c) && cut(d, f) && norm(d.s) === norm(f.w[1].s), J([c, d]));
      const fit = await p.evaluate(async () => { const v = document.querySelector('.les-v video'); await v.requestFullscreen(); const s = getComputedStyle(v).objectFit; await document.exitFullscreen(); return s; }).catch(String);
      check(name + 'and it is whole on the whole screen', fit === 'contain', fit);
    }
    check(name + 'no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
  /* words that do not come, or belong to another cut of the film (the browser may keep an older one for a week): it is shown whole */
  for (const [name, answer, length] of [['words that do not come', { status: 404, body: '' }, 0], ['the words of another cut', { contentType: 'text/vtt', body: 'WEBVTT\n\nNOTE 10.00\n\n00:00.000 --> 00:10.000\nמילים אחרות\n' }, 99]]) {
    const v = await enter(F, { width: 390, height: 664 }, async (p) => { await p.route(/\.vtt(\?|$)/, (r) => r.fulfill(answer)); if (length) await p.evaluate((n) => { Object.defineProperty(HTMLMediaElement.prototype, 'duration', { get: () => n }); }, length); });
    const a = await see(v.page); check(name + ': the film is whole, as it is on a computer', whole(a), J(a)); await v.ctx.close();
  }
  {
    const v = await enter(F, { width: 1342, height: 780 }), a = await see(v.page); await goTo(v.page, 30); await v.page.waitForTimeout(200);
    check('a computer: the film is whole, and its words are not even asked for', whole(a) && !v.asked.some((u) => /\.vtt$/.test(u)), J(a)); await v.ctx.close();
  }
  /* a film that was made for another course opens with a title that names a chapter and a topic of that course: here it begins after it (from) */
  const T = films.find((f) => f.v.from);
  if (T) {
    const v = await enter(T, { width: 390, height: 664 }), p = v.page, a = await see(p), first = T.w.filter((x) => x.t <= T.v.from + 0.12).pop();
    await p.evaluate(() => { const v = document.querySelector('.les-v video'); v.muted = true; return v.play().catch(() => {}); });
    const at = await p.waitForFunction(() => { const v = document.querySelector('.les-v video'); return v.currentTime > 0 && !v.seeking && v.currentTime; }, null, { timeout: 8000 }).then((h) => h.jsonValue(), String);
    check('a film of another course begins after its title, and the words under it are those that are heard first', at >= T.v.from && at < T.v.from + 5 && first !== T.w[0] && norm(a.s) === norm(first.s), J([T.h, T.v.from, at, first, a.s])); await v.ctx.close();
  }
  /* the film about the daily practice: on a small phone the button under it still stands on the screen */
  const why = await read('media/streak-why.vtt');
  for (const [width, height, m] of [[360, 640, 'dark'], [360, 640, 'light'], [1342, 780, 'dark']]) {
    const v = await open('/maslul/', { width, height, store: { 'etz7-state:solo': partway(), 'campus:look': J({ m }) } }), p = v.page, name = `the film of the daily practice, ${width} on ${height}, ${m}: `;
    await p.evaluate(() => { location.hash = '#/practice/why'; }); await p.waitForSelector('.reel video'); await p.waitForTimeout(700);
    const a = await see(p); await goTo(p, why[5].t + 0.1); const b = await see(p), go = await p.locator('.done-s .btn').boundingBox();
    if (width > 700) check(name + 'whole', whole(b) && !v.asked.some((u) => /\.vtt$/.test(u)), J(b));
    else check(name + 'its words stand under it, and the button is on the screen', cut(a) && cut(b) && norm(a.s) === norm(why[0].s) && norm(b.s) === norm(why[5].s) && b.ink.indexOf('rgb(255, 255, 255)') === 0 && go.y + go.height <= height - 8, J([a, b, go]));
    check(name + 'no errors', !v.errors.length, v.errors.slice(0, 3).join(' | '));
    await v.ctx.close();
  }
}

/* ---------- 5j. the fast track ----------
   A course in its summaries only (the user, 2026-12-27): the same films and takeaways, one page for a chapter, and the way to it on the
   screen of the course. It is built from the chapter alone, so a film that is published later comes in by itself. */
if (on('5j', 'the fast track')) {
  const J = JSON.stringify, all = [], ALL = [CATALOG.find((x) => x.id === 'apollo'), ...OTHERS];
  for (const e of ALL) { const c = JSON.parse(await readFile(join(ROOT, 'maslul/data/' + e.id + '.json'), 'utf8')); for (const ch of c.chapters.filter((x) => !x.soon)) all.push({ ch, c, pk: JSON.parse(await readFile(join(ROOT, 'hub/packs', e.id, ch.id + '.json'), 'utf8')), D: await LES(ch.id) }); }
  check('a chapter takes a fraction of the time there, and so does every topic', all.every(({ ch }) => ch.fast > 0 && ch.fast < 0.5 * ch.lessons.reduce((n, l) => n + l.min, 0) && ch.lessons.every((l) => l.fast > 0 && l.fast < l.min)), J(all.map(({ ch }) => [ch.id, ch.fast])));
  /* every chapter of every course, on a computer and on a phone */
  await Promise.all([[1440, 900, {}], [360, 640, { m: 'light' }]].map(async ([width, height, look]) => {
    const v = await open('/maslul/', { width, height, store: { 'campus:look': J(look) } }), p = v.page, bad = [];
    for (const { ch, pk, D } of all) {
      await p.evaluate((h) => { location.hash = h; }, '#/lesson/' + ch.id + '/fast'); await p.waitForFunction((id) => document.querySelector('.les-p[data-now]') && document.querySelector('.les-p.k-exam a[href^="#/exam/' + id + '"]'), ch.id, { timeout: 8000 }).catch(() => bad.push(ch.id + ' did not open'));
      const x = await p.evaluate(() => { const all = [...document.querySelectorAll('.les-p')], kind = (e) => (/\bk-([a-z]+)/.exec(e.className) || [])[1];
        return { ps: all.map((e) => ({ k: kind(e), film: e.querySelector('video') && (e.querySelector('video').getAttribute('src') || ''), eager: !!e.querySelector('video:not([preload="none"])'), h: [...e.querySelectorAll('h1,h2')].map((y) => y.textContent), a: [...e.querySelectorAll('a.les-a,a.lnk,a.btn')].map((y) => y.getAttribute('href')), steps: [...e.querySelectorAll('.les-short li')].map((y) => [y.querySelector('a').textContent, (y.querySelector('span') || {}).textContent || '']) })),
          segs: document.querySelectorAll('.les-prog button').length, h1: document.querySelectorAll('.les-p h1').length, wide: document.documentElement.scrollWidth - Math.min(innerWidth, screen.width), junk: /undefined|NaN|\[object/.test(document.querySelector('.les-col, .les-roll').textContent) }; });
      const V = Object.fromEntries((pk.videos || []).map((y) => [y.id, y])), films = pk.lessons.map((l) => (V[(l.video || {}).id] || {}).file || ''), heads = x.ps.filter((y) => /^(film|cover)$/.test(y.k)), takes = pk.lessons.map((l) => '#/lesson/' + ch.id + '/' + l.id), sum = ((pk.stageVideos || {}).sum || {}).file;
      if (J(heads.slice(0, films.length).map((y) => y.film || '')) !== J(films)) bad.push(ch.id + ' the films: ' + J(heads.map((y) => y.film)));
      if (sum && !x.ps.some((y) => y.film === sum)) bad.push(ch.id + ' the film that sums it up');
      if (!pk.lessons.every((l, i) => heads[i] && heads[i].h.some((h) => norm(h) === norm(D.topics[l.id].q || l.n)))) bad.push(ch.id + ' the questions: ' + J(heads.map((y) => y.h)));
      if (x.ps.filter((y) => y.film && y.eager).length > (films[0] ? 1 : 0)) bad.push(ch.id + ' more than one film is fetched');
      if (!takes.every((h) => x.ps.some((y) => y.a.includes(h)))) bad.push(ch.id + ' the way to the full topic');
      if (!pk.lessons.every((l) => { const t = D.topics[l.id].parts, y = x.ps.find((z) => z.steps.length && z.a[0] === '#/lesson/' + ch.id + '/' + l.id + '/s1'); return y && y.steps.length === t.length && y.steps.every((z) => norm(z[0]) && norm(z[1])); })) bad.push(ch.id + ' the steps in a line each');
      if (x.ps[x.ps.length - 1].k !== 'exam' || !x.ps[x.ps.length - 1].a.includes('#/exam/' + ch.id)) bad.push(ch.id + ' ends with the exam, open');
      if (x.h1 !== 1 || x.wide > 0 || x.junk || x.segs < films.length + 1) bad.push(ch.id + ' ' + J([x.h1, x.wide, x.junk, x.segs]));
    }
    check(`every chapter, ${width} wide: the film of each topic, or its question; what to take; the steps in a line each; the way to the full topic; and the practice exam, open`, !bad.length, bad.slice(0, 5).join(' | '));
    check(`every chapter, ${width} wide: no errors`, !v.errors.length, v.errors.slice(0, 3).join(' | ')); await v.ctx.close();
  }));
  /* a learner who starts in it */
  const { ch, c, pk } = all.find((x) => x.c.id !== 'apollo') || all[0], nx = c.chapters[c.chapters.indexOf(ch) + 1], course = '#/course/' + c.id, fast = '#/lesson/' + ch.id + '/fast';
  const v = await open('/maslul/' + course), p = v.page, rec = async () => (await record(p)) || { topics: {} }, ways = () => p.locator('[data-way]').evaluateAll((a) => a.map((e) => [e.getAttribute('data-way'), e.getAttribute('aria-pressed'), e.innerText.replace(/\s+/g, ' ').trim()]));
  const w0 = await ways(), long = [farOf({}, [ch]).all, farOf({}, [ch], true).all], l0 = await lineOf(p);
  check('the screen of a course: two ways to learn it, each with its time, its practice exam included, and the full one is on', w0.length === 2 && w0[0][0] === 'full' && w0[0][1] === 'true' && w0[1][1] === 'false' && /^מסלול מלא /.test(w0[0][2]) && says(w0[0][2], long[0]) && /^מסלול מואץ /.test(w0[1][2]) && says(w0[1][2], long[1]) && long[1] < 0.6 * long[0] && /\/open$/.test(await href(p, '#lead .btn')), J([w0, long]));
  /* how much is left, wherever it is written, is counted in the way that was chosen */
  const wheel = (fast, st) => windowsOf(p, '.chs button[data-ch]').then((a) => a.length === c.chapters.length && a.every((x, i) => { const y = farOf(st, [c.chapters[i]], fast); return x.pc === y.pc && Math.abs(x.ring - 100 * y.f) < 0.2 && (y.f === 1 || !y.n || says(x.s.replace(/^פרק \d+, /, ''), y.left)); }));
  check('before it is chosen the line and the windows show the full course', lineIs(l0, {}, c.chapters) && await wheel(false, {}), J(l0));
  await p.click('[data-way="fast"]'); await p.waitForFunction((h) => document.querySelector('#lead .btn').getAttribute('href') === h, fast, { timeout: 4000 }).catch(() => {});
  const list = await p.locator('.tps a').evaluateAll((a) => a.map((e) => e.getAttribute('href')));
  check('a press: the button and every topic lead to the fast track, at their place in it; the press stays on the switch', J((await ways()).map((x) => x[1])) === J(['false', 'true']) && await href(p, '#lead .btn') === fast && J(list) === J(pk.lessons.map((l, i) => fast + '/s' + (i + 1)).concat(fast + '/s99')) && await p.evaluate(() => document.activeElement && document.activeElement.getAttribute('data-way') === 'fast'), J(list));
  check('it is kept with the progress, for this course only', J((await rec()).way) === J({ [c.id]: 'fast' }), J((await rec()).way));
  const l1 = await lineOf(p);
  check('the line of the whole course and the windows of its chapters are counted in it at once: how long the summaries are', lineIs(l1, {}, c.chapters, true) && await wheel(true, {}) && J(l1.parts.map((x) => x.on)) === J(l0.parts.map((x) => x.on)), J(l1));
  await p.click('#lead .btn'); await went(p, fast); await inLesson(p);
  check('it says where the reader is, and how long the whole chapter takes', norm(await text(p, '.les-rail')).includes('המסלול המואץ') && /כל הפרק ב/.test(await text(p, LK)) && await p.title().then((t) => /מסלול מואץ/.test(t)), await text(p, LK));
  await LS.turnTo(p, 'take', 'a[href="#/lesson/' + ch.id + '/' + pk.lessons[0].id + '"]'); await p.waitForFunction((id) => ((JSON.parse(localStorage.getItem('etz7-state:solo') || '{}').topics || {})[id] || {}).fast, ch.id, { timeout: 5000 }).catch(() => {});
  let t = (await rec()).topics[ch.id];
  check('who came to the end of a topic there has gone through it, and it is not marked as learnt', !!t.fast && !!t.fast[pk.lessons[0].id] && !Object.values(t.lessons || {}).some((x) => x.done), J(t));
  for (const l of pk.lessons.slice(1)) { await LS.turnTo(p, 'take', 'a[href="#/lesson/' + ch.id + '/' + l.id + '"]'); await p.waitForFunction(([id, k]) => JSON.parse(localStorage.getItem('etz7-state:solo')).topics[id].fast[k], [ch.id, l.id], { timeout: 3000 }).catch(() => {}); }
  await LS.turnTo(p, 'exam'); await LS.kept(p).catch(() => {});
  check('the end: the practice exam is open without the quizzes of the topics, and says that it closes the chapter', await p.locator(LK + ' a[href="#/exam/' + ch.id + '"]').count() === 1 && /סוגר את הפרק/.test(await text(p, LK)), await text(p, LK));
  t = (await rec()).topics[ch.id]; check('a chapter that was read to its end: every topic of it was gone through', pk.lessons.every((l) => t.fast[l.id]), J(t.fast));
  await p.evaluate((h) => { location.hash = h; }, course); await p.waitForSelector('.tps'); await p.waitForTimeout(200);
  check('back at the course: what was gone through has its mark, and only the exam is left', await p.locator('.tps .m svg').count() === pk.lessons.length && await p.locator('.tps a.here').getAttribute('href') === fast + '/s99', await text(p, '.tps'));
  const r1 = await rec(), far = farOf(r1, c.chapters, true), l2 = await lineOf(p);
  check('how much of the course is behind there, and how much is left', !!far.pc && lineIs(l2, r1, c.chapters, true) && await wheel(true, r1), J([far, l2]));
  await p.evaluate(() => { location.hash = '#/'; }); await p.waitForSelector('.lead .btn');
  check('the home goes on in the fast track, and says what is left', await href(p, '.lead .btn') === fast && /המסלול המואץ .*נשאר מבחן תרגול, /.test(norm(await text(p, '.lead'))) && says(norm(await text(p, '.lead')).split('נשאר מבחן תרגול, ')[1], farOf(r1, [ch], true).left), await text(p, '.lead'));
  const w1 = (await windowsOf(p, '.crs[data-course="' + c.id + '"]'))[0];
  await p.evaluate(() => { location.hash = '#/me'; }); await p.waitForSelector('main.mp .mp-p');
  const m1 = [norm(await text(p, '.mp-c')), norm(await text(p, '.mp h1')), norm(await text(p, '.mp-p'))];
  check('the window of the course on the home and the progress say the same percent and the same time, and count the topics that were gone through', w1.pc === far.pc && w1.s === l2.s && says(w1.s, far.left) && m1[0].endsWith(far.pc) && m1[1].startsWith(pk.lessons.length + ' מתוך ') && /^פרק אחד באמצע\. /.test(m1[2]) && m1[2].includes(w1.s), J([w1, m1, far]));
  const pool = pk.test.filter((x) => x.type === 'mcq' || x.type === 'num');
  await p.evaluate((h) => { location.hash = h; }, '#/exam/' + ch.id); await p.waitForSelector('#pfoot [data-act="next"]', { timeout: 10000 }); await next(p);
  for (let k = 0; k < pool.length; k++) { await answer(p, pool, 'right'); await next(p); }
  await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const r = await rec(), mine = pk.cards.filter((x) => !x.need).map((x) => x.id);
  check('the exam that was passed closes the chapter, brings its questions to the daily practice, and leads into the fast track of the next one', r.topics[ch.id].test.pass === true && mine.length > 0 && mine.every((id) => r.cards[id]) && (!nx || await p.locator('.done-s a[href="#/lesson/' + nx.id + '/fast"]').count() === 1), J([r.topics[ch.id].test, Object.keys(r.cards).length, mine.length]));
  await p.evaluate((h) => { location.hash = h; }, course); await p.waitForSelector('[data-way="full"]'); await p.click('[data-way="full"]'); await p.waitForFunction(() => !/\/fast$/.test(document.querySelector('#lead .btn').getAttribute('href')), null, { timeout: 4000 }).catch(() => {});
  check('and back to the full course: its topics are where they were, and what was gone through quickly is not counted as learnt', (await rec()).way[c.id] === 'full' && !/\/fast/.test(await href(p, '#lead .btn')) && !(await p.locator('.tps a[href*="/fast"]').count()) && lineIs(await lineOf(p), await rec(), c.chapters), await href(p, '#lead .btn'));
  check('the fast track: no errors', !v.errors.length, v.errors.slice(0, 3).join(' | ')); await v.ctx.close();
  /* who learns the course in full and looks a chapter over in its summaries stays in the full one */
  { const v = await open('/maslul/#/lesson/' + ch1.id + '/fast', { store: { 'etz7-state:solo': partway() } }), p = v.page; await inLesson(p); await LS.turnTo(p, 'take'); await p.waitForFunction((id) => JSON.parse(localStorage.getItem('etz7-state:solo')).topics[id].fast, ch1.id, { timeout: 5000 }).catch(() => {}); const r = await record(p);
    check('who learns a course in full can go over a chapter there, and still goes on in the full course', !!(r.topics[ch1.id].fast || {}).L1 && !r.way, J([r.way, r.topics[ch1.id].fast])); await v.ctx.close(); }
  /* a film further down the page is played when the reader stays at it, and only one plays */
  const F = all.find((x) => x.pk.lessons.every((l) => (x.pk.videos || []).some((y) => y.id === (l.video || {}).id && y.file)));
  if (F) {
    const v = await open('/maslul/'), p = v.page, log = () => p.evaluate(() => window.__film.slice()), file = (i) => F.pk.videos.find((y) => y.id === F.pk.lessons[i].video.id).file, h = '#/lesson/' + F.ch.id + '/fast';
    await p.addInitScript(() => { window.__film = []; HTMLMediaElement.prototype.canPlayType = () => 'probably'; HTMLMediaElement.prototype.play = function () { window.__film.push('play ' + (this.getAttribute('src') || '')); return Promise.resolve(); }; HTMLMediaElement.prototype.pause = function () { window.__film.push('pause'); }; });
    await p.goto(BASE + '/maslul/' + h); await p.reload(); await inLesson(p); await p.waitForFunction(() => window.__film.length, null, { timeout: 5000 }).catch(() => {});
    const one = await log();
    await p.click('.les-rail button[data-n="2"]'); await LS.still(p); await p.waitForFunction((f) => window.__film.includes('play ' + f), file(1), { timeout: 5000 }).catch(() => {});
    const two = await log(), left = two.indexOf('pause');
    check('the first film plays at once; the next one plays when the reader comes to it, and the one before it has stopped', one[0] === 'play ' + file(0) && !one.includes('play ' + file(1)) && left > 0 && left < two.indexOf('play ' + file(1)), J([one, two]));
    check('and the address says which topic it is', await went(p, h + '/s2').then(() => p.evaluate(() => location.hash)) === h + '/s2', await p.evaluate(() => location.hash));
    await v.ctx.close();
  }
  /* the in-person course is learnt in full */
  { const v = await open('/maslul/#/sys/course'), p = v.page; await p.waitForSelector('.chs').catch(() => {}); const n = await p.locator('[data-way]').count(); await p.evaluate(() => { location.hash = '#/sys/lesson/ap01/fast'; }); await p.waitForFunction(() => !/fast/.test(location.hash), null, { timeout: 5000 }).catch(() => {});
    check('the in-person system has no fast track: no switch, and its address leads back to the course', !n && !/fast/.test(await p.evaluate(() => location.hash)) && !v.errors.length, J([n, await p.evaluate(() => location.hash), v.errors])); await v.ctx.close(); }
}

/* ---------- 6. the practice exam ---------- */
if (on('6', 'the practice exam')) {
  const J = JSON.stringify, pk = await pack(ch1.id), marks = [], calm = [];
  const pool = pk.test.filter((x) => x.type === 'mcq' || x.type === 'num'), half = Math.ceil(pool.length * 0.5);
  const v = await open('/maslul/#/exam/' + ch1.id, { store: { 'etz7-state:solo': partway() } });
  const p = v.page;
  await p.waitForSelector('#pfoot [data-act="next"]', { timeout: 10000 }).catch(() => {});
  const o = await text(p, '#ask');
  check('the opening: "מבחן התרגול", the questions, from 70, and what an answer shows', norm(await text(p, '#ask h1')) === 'מבחן התרגול של הפרק' && o.includes(pool.length + ' שאלות') && /עוברים מ-70/.test(o) && /אחרי כל תשובה רואים מה נכון ולמה/.test(o), o.slice(0, 200));
  check('a focused screen: the way back to the summary of the chapter, its name, the sound switch, no navigation', await href(p, '.ptop a.back') === '#/lesson/' + ch1.id + '/sum' && /מבחן תרגול, פרק 1/.test(await text(p, '.ptop')) && await p.locator('.ptop .fx-snd').count() === 1 && !(await p.locator('.tabbar, #bar').count()), await text(p, '.ptop'));
  await next(p);
  check('a step for every question, and where one is', await p.locator('.ptop .steps i').count() === pool.length && norm(await text(p, '.ptop .left')) === '1 מתוך ' + pool.length, await text(p, '.ptop .left'));
  for (let k = 0; k < pool.length; k++) { const a = await answer(p, pool, k < half ? 'right' : 'wrong'); if (k === half) check('after an answer: what is right and why', a.found && await p.locator('#ask .fb').count() === 1 && await p.locator('#ask .opt.right, #ask .numin').count() >= 1);
    if (a.q.type === 'mcq') marks.push(...await p.locator('#ask .opt.right, #ask .opt.wrong').evaluateAll((o) => o.map((e) => { const b = e.getBoundingClientRect(), i = e.querySelector('i').getBoundingClientRect(), w = e.querySelector('span').getBoundingClientRect(); return Math.abs(i.top + i.height / 2 - b.top - b.height / 2) < 3 && i.right <= w.left; })));
    if (a.q.type === 'mcq') calm.push(await p.evaluate(() => { const q = document.querySelector('#ask .opts'), all = [...q.querySelectorAll('i')], high = () => [...q.children].map((e) => e.offsetHeight).join(' ');
      q.style.width = '300px'; const after = high(); all.forEach((i) => { i.style.display = 'none'; }); const before = high(); all.forEach((i) => { i.style.display = ''; }); q.style.width = ''; return before === after || before + ' / ' + after; }));
    await next(p); }
  check('the mark of an answer stands beside its words, in the middle of their height', marks.length > pool.length / 2 && marks.every(Boolean), J(marks));
  check('nothing jumps when the mark comes: every answer is as high with it as before it, also on a narrow screen', calm.length > pool.length / 2 && calm.every((x) => x === true), J(calm.filter((x) => x !== true)));
  await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const d = norm(await text(p, '.done-s'));
  check('under 70: the photograph stays as it is, and there are no windows', !(await p.locator('.rim').count()) && (await lidOf(p, '#bg')).open, J(await lidOf(p, '#bg')));
  const gaps = '#/exam/' + ch1.id + '/gaps', lost1 = pool.length - half, tpc = async () => (await record(p)).topics[ch1.id];
  check('under 70: "עוד לא הפעם", the result, how many are needed, and the way to complete what was missed', /עוד לא הפעם/.test(d) && d.includes(half + ' מתוך ' + pool.length + ' תשובות נכונות') && d.includes('עוברים מ-' + Math.ceil(pool.length * 0.695)) && norm(await text(p, '.done-s .btn')) === 'להשלים את מה שהתפספס' && await href(p, '.done-s .btn') === gaps && await href(p, '.done-s a.lnk') === '#/lesson/' + ch1.id + '/sum', d.slice(0, 200));
  const tl = await p.locator('.done-s .tally li').evaluateAll((a) => a.map((e) => ({ n: e.querySelector('span').textContent, all: e.querySelectorAll('.mk i').length, ok: e.querySelectorAll('.mk i.d').length })));
  check('the result topic by topic: a mark for every question, full for a right one', tl.length > 1 && tl.every((x) => ch1.lessons.some((L) => L.n === x.n)) && tl.reduce((n, x) => n + x.all, 0) === pool.length && tl.reduce((n, x) => n + x.ok, 0) === half, J(tl));
  const was0 = p.viewportSize(), seen0 = [];
  for (const [width, height] of [[1295, 600], [360, 640]]) {
    await p.setViewportSize({ width, height }); await p.waitForTimeout(250);
    seen0.push(await p.evaluate(() => { const b = document.querySelector('.done-s .acts .btn').getBoundingClientRect(), t = document.querySelector('.ptop-t'); return [Math.round(innerHeight - b.bottom), t.scrollWidth - t.clientWidth]; }));
  }
  check('in a low window and on a small phone the result is seen whole, with its button, and the name of the exam is not cut', seen0.every(([room, cut]) => room >= 0 && cut <= 0), J(seen0));
  await p.setViewportSize(was0);
  const un0 = await under(p); check('the end of the exam: its words pass under the bar, not over its words', !un0.length, un0.slice(0, 3).join(' | '));
  let t = (await tpc()).test;
  check('a pass before stays a pass; the last result is kept', t.pass === true && t.score === half && t.of === pool.length, JSON.stringify(t));
  const missedQ = (await tpc()).miss, back1 = pk.cards.filter((c) => !c.need && pool.some((q) => missedQ.includes(q.id) && q.sec === c.sec)).map((c) => c.id), rc = await record(p);
  check('what was missed is kept, and its questions come back tomorrow in the daily practice', missedQ.length === lost1 && back1.length > 0 && back1.every((id) => rc.cards[id].due <= NOW.getTime() + DAY) && /יחזור מחר גם בתרגול היומי/.test(d), J([missedQ.length, back1.length]));
  /* the round on what was missed: another question on the same step for each */
  await p.goto(BASE + '/maslul/#/lesson/' + ch1.id + '/sum'); await inLesson(p); await LS.turnTo(p, 'exam');
  check('the end of the chapter remembers it, and leads there', norm(await text(p, LK)).includes(lost1 + ' דברים שהתפספסו מחכים להשלמה') && await href(p, LK + ' a[href$="/gaps"]') === gaps, await text(p, LK));
  await p.click(LK + ' a[href$="/gaps"]'); await p.waitForSelector('#ask .q-t', { timeout: 10000 }).catch(() => {});
  const others = quizPool(pk).concat(pool), same = [];
  check('the round on what was missed: one question for each', norm(await text(p, '.ptop')).includes('מה שהתפספס') && await p.locator('.ptop .steps i').count() === lost1, await text(p, '.ptop'));
  let way = null;
  for (let k = 0; k < lost1; k++) {
    const a = await answer(p, others, k ? 'right' : 'wrong'), was = pool.find((q) => q.id === missedQ[k]);
    same.push(a.found && a.q.sec === was.sec && (a.q.id !== was.id || !others.some((q) => q.sec === was.sec && q.id !== was.id)));
    if (!k) way = await href(p, '#ask .fb-way a');
    if (k === 1) check('one that is answered right is off the list at once', (await tpc()).miss.length === lost1 - 1);
    await next(p);
  }
  check('the round: each is another question on the same step', same.length === lost1 && same.every(Boolean), J(same));
  check('the round: a wrong answer leads to the step that explains it', new RegExp('^#/lesson/' + ch1.id + '/L\\d+/s\\d+$').test(way || ''), String(way));
  await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  check('the round: what is still left, with its step, and another round', /נשאר דבר אחד/.test(await text(p, '.done-s')) && await href(p, '.done-s .tally a') === way && norm(await text(p, '.done-s .btn')) === 'לעוד סיבוב' && J((await tpc()).miss) === J([missedQ[0]]), await text(p, '.done-s'));
  await p.click('.done-s .btn'); await p.waitForSelector('#ask .q-t', { timeout: 10000 }).catch(() => {});
  await answer(p, others, 'right'); await next(p); await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  check('the round: nothing is left, and the chapter stands in its window', (await lidOf(p, '#bg')).fits && await p.locator('.rim .now').count() === 1, J(await lidOf(p, '#bg')));
  check('the round: nothing is left, and the way goes on', /הכול הושלם/.test(await text(p, '.done-s')) && (await tpc()).miss.length === 0 && await href(p, '.done-s .btn') === lessonHash(ch2, ch2.lessons[2]), await text(p, '.done-s'));
  {                                              /* two questions on one step, both still wrong: the step is listed once */
    const by = {}; pool.forEach((q) => { (by[q.sec] = by[q.sec] || []).push(q.id); });
    const two = Object.values(by).find((x) => x.length > 1).slice(0, 2), st = JSON.parse(partway()); st.topics[ch1.id].miss = two;
    const g = await open('/maslul/' + gaps, { store: { 'etz7-state:solo': J(st) } });
    for (let k = 0; k < 2; k++) { await answer(g.page, others, 'wrong'); await next(g.page); }
    await g.page.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
    check('the round: a step that explains two of them is listed once', /נשארו 2 דברים/.test(await text(g.page, '.done-s')) && await g.page.locator('.done-s .tally a').count() === 1, await text(g.page, '.done-s'));
    await g.ctx.close();
  }
  await p.goto(BASE + '/maslul/#/exam/' + ch1.id);
  await p.waitForSelector('#pfoot [data-act="next"]', { timeout: 10000 }).catch(() => {}); await next(p);
  for (let k = 0; k < pool.length; k++) { await answer(p, pool, 'right'); await next(p); }
  await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const d2 = norm(await text(p, '.done-s'));
  check('70 and up: "עברת את מבחן התרגול", the way to the next chapter', /עברת את מבחן התרגול/.test(d2) && norm(await text(p, '.done-s .btn')) === 'לפרק הבא', d2.slice(0, 200));
  const lid2 = await lidOf(p, '#bg'), rim2 = await rimOf(p);
  check('passed: the photograph of the chapter goes back into its window, its ring is full, and the next chapter stands beside it', lid2.shut && lid2.fits && rim2[0].now && rim2[0].f === 100 && rim2.length === 3 && rim2[1].s === 'הפרק הבא' && rim2[1].n === ch2.short && rim2[1].u === lessonHash(ch2, ch2.lessons[2]), J([lid2, rim2]));
  check('the words of a practice exam: "מבחן תרגול", "תוצאה", never "ציון"', noGrade(d + d2 + o) && /התוצאה/.test(d));
  check('its result says it is for practice only', d.includes(NOTE) && d2.includes(NOTE));
  check('"לפרק הבא" opens the next chapter where it goes on', await href(p, '.done-s .btn') === lessonHash(ch2, ch2.lessons[2]) && await href(p, '.done-s a.lnk') === '#/lesson/' + ch1.id + '/sum', await href(p, '.done-s .btn'));
  await p.locator('.rim a', { hasText: ch2.short }).click(); await inLesson(p);
  await p.waitForFunction(() => !document.querySelector('body>.beyond'), null, { timeout: 4000 }).catch(() => {});      /* the course behind the windows goes when the photograph of the chapter fills the screen */
  const left = await p.evaluate(() => [location.hash, document.querySelectorAll('body>.beyond').length, document.querySelectorAll('#app>*>.rim').length, document.getElementById('bg').getAttribute('data-lid')]);
  check('the window of the next chapter opens it, and nothing of the windows is left behind it', left[0].startsWith(lessonHash(ch2, ch2.lessons[2])) && !left[1] && !left[2] && !left[3], J(left));
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();
  const f = await open('/maslul/#/exam/' + ch2.id, { store: { 'etz7-state:solo': partway() } });
  await f.page.waitForSelector('#pfoot [data-act="next"]', { timeout: 10000 }).catch(() => {});
  await next(f.page);
  const pool2 = (await pack(ch2.id)).test;
  for (let k = 0; k < pool2.length; k++) { await answer(f.page, pool2, 'right'); await next(f.page); }
  await f.page.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const r = await record(f.page);
  check('passing an exam closes the chapter: the campus continues in the next one', r.topics[ch2.id].test.pass === true && await href(f.page, '.done-s .btn') === '#/lesson/' + C.chapters[2].id + '/open');
  await f.page.goto(BASE + '/maslul/'); await f.page.waitForSelector('#lead', { timeout: 5000 }).catch(() => {});
  check('the campus home moves on to chapter 3', norm(await text(f.page, '#lead h1')) === norm(C.chapters[2].why) && /^פרק 3, /.test(norm(await text(f.page, '#lead p'))) && await href(f.page, '#lead .btn') === '#/lesson/' + C.chapters[2].id + '/open', await text(f.page, '#lead'));
  await f.ctx.close();
  /* the last exam of a whole course: the windows of all its chapters stand as the constellation of the course (figure() in maslul/app.js),
     before its real sky, and on the way to "my progress" every one of them goes into its star (toStars()) */
  {
    const end = C.chapters[C.chapters.length - 1], me = CATALOG.find((e) => e.id === 'apollo'), st = JSON.parse(partway()), n = C.chapters.length, all = C.chapters.reduce((a, c) => a + c.lessons.length, 0);
    C.chapters.forEach((c) => { st.topics[c.id] = { lessons: Object.fromEntries(c.lessons.map((l) => [l.id, { done: ago(3), test: { pass: true, score: 5, of: 5 } }])), ...(c === end ? {} : { test: { pass: true, score: 18, of: 20 } }) }; });
    st.topic = end.id;
    const w = await open('/maslul/', { store: { 'etz7-state:solo': J(st) }, motion: 'no-preference' }), g = w.page, last = (await pack(end.id)).test, tile = () => text(g, '[data-course="apollo"]');
    const one = (await windowsOf(g, '.crs[data-course="apollo"]'))[0], farE = farOf(st, C.chapters);
    check('all its topics and one exam to go: the course is not called done, in its window, on its ring or under its name', one.s === 'נשאר מבחן תרגול' && one.pc === farE.pc && one.pc === '99%' && one.ring < 100 && Math.abs(one.ring - 100 * farE.f) < 0.2, J([one, farE]));
    const sit = async (g) => {
      await g.goto(BASE + '/maslul/#/exam/' + end.id); await g.waitForSelector('#pfoot [data-act="next"]', { timeout: 10000 }).catch(() => {}); await next(g);
      for (let k = 0; k < last.length; k++) { await answer(g, last, 'right'); await next(g); }
      await g.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
    };
    await sit(g);
    const said = norm(await text(g, '.done-s'));
    check('the last exam: the whole course is done, in its own words: its name, its chapters and topics, its constellation, and the result', norm(await text(g, '.done-s h1')) === 'סיימת את הקורס' && said.includes(me.name + ': ' + n + ' פרקים, ' + all + ' נושאים.') && said.includes(me.sky.n) && said.includes(last.length + ' מתוך ' + last.length) && said.includes(NOTE), said);
    const sky = await rimOf(g), behind = await g.locator('body>.beyond img').getAttribute('src').catch(() => '');
    check('the last exam: a window for every chapter, each with its name and the way into it, all their rings full, before the real sky of the constellation', sky.length === n && sky.every((x, i) => x.f === 100 && x.now === (i === n - 1) && (x.now ? !x.u : norm(x.n) === norm(C.chapters[i].short) && x.u.startsWith('#/lesson/' + C.chapters[i].id + '/'))) && behind.endsWith(me.sky.u.split('/').pop()), J([sky, behind]));
    check('the last exam: the photograph of the chapter that was just done went into its own window', (await lidOf(g, '#bg')).fits, J(await lidOf(g, '#bg')));
    const size = g.viewportSize(), wide = await consIn(g, n, [[1342, 780], [1295, 600], [844, 390], [820, 1106]]);
    check('the last exam: on a computer and a tablet, dark and light, no window is cut, covers another one or stands on words, and in the light mode all of them stand inside the great window', !wide.wrong.length && wide.all['light 1342x780'].eye !== null, J(wide.wrong.length ? wide.wrong : wide.all));
    await g.setViewportSize(size); await consOf(g);
    const bigs = [...C.parts, C].filter((x) => x.exam), too = await g.locator('.done-s .acts .lnk').evaluateAll((a) => a.map((e) => [e.getAttribute('href'), e.textContent]));
    check('the last exam: its button leads to "my progress", and beside it is the way to the big exams, which are still ahead', await href(g, '.done-s .btn') === '#/me' && norm(await text(g, '.done-s .btn')) === 'להתקדמות שלי'
      && bigs.length > 1 && said.includes('מחכים לך גם ' + bigs.length + ' מבחני תרגול מסכמים, על כמה פרקים יחד.') && too.some(([u, t]) => u === '#/course/apollo' && norm(t) === 'למבחנים המסכמים'), J([await href(g, '.done-s .btn'), too, said]));
    const way = await toStarsOf(g);
    check('on the way there: every window goes into the star of its chapter, over the same sky, which nothing darkens', flew(way, n), J(way));
    check('and nothing of them is left behind it', await noneLeft(g, '#/me', n));
    await g.goto(BASE + '/maslul/#/'); await g.waitForSelector('[data-course="apollo"]', { timeout: 5000 }).catch(() => {});
    check('now the course is called done', /הושלם$/.test(norm(await tile())), await tile());
    await sit(g);
    check('the same exam once more: the usual end of an exam', /עברת/.test(await text(g, '.done-s h1')) && !(await g.locator('.cons').count()) && await g.locator('.rim li').count() <= 3, await text(g, '.done-s h1'));
    check('the end of a whole course: no errors', w.errors.length === 0, w.errors.join(' | '));
    await w.ctx.close();
    /* On a phone the windows roll with the words, so there the window has a picture of its own and the photograph behind it is away. The bar of
       its browser goes away under the finger, which is a new size in the middle of it all (27.12: the photograph came back, and stood small and round on the words) */
    const u = await open('/maslul/', { store: { 'etz7-state:solo': J(st) }, motion: 'no-preference', width: 390, height: 664 }), q = u.page, held = {};
    const own = async (name, width, height, y = 0) => { await q.setViewportSize({ width, height }); await q.evaluate((y) => scrollTo(0, y), y); await q.waitForTimeout(120);
      held[name] = await q.evaluate(async () => { const b = document.getElementById('bg'), l = document.querySelector('.rim .now'); await Promise.all(b.getAnimations().map((a) => a.finished.catch(() => {}))); await new Promise((r) => setTimeout(r, 60));
        return { away: getComputedStyle(b).visibility === 'hidden', own: getComputedStyle(l.querySelector('.pw>i')).visibility === 'visible', y: scrollY }; }); };
    await sit(q); await own('on its way', 390, 720); await own('rolled', 390, 540, 140); await own('taller', 390, 616, 90); await own('turned', 844, 390); await own('back', 390, 664);
    check('on a phone: the window of the last chapter has its own picture, and no photograph stands on the words, also when the bar of the browser goes away and when the phone is turned', Object.values(held).every((x) => x.away && x.own) && held.rolled.y > 40, J(held));
    const small = await consIn(q, n, [[390, 664], [360, 640]]);
    check('on a phone, dark and light: no window is cut, covers another one or stands on words, and in the light mode all of them stand inside the great window', !small.wrong.length && small.all['light 390x664'].eye !== null, J(small.wrong.length ? small.wrong : small.all));
    const fly = await toStarsOf(q);
    check('on a phone: every window goes into the star of its chapter, and nothing darkens the sky on the way', flew(fly, n) && await noneLeft(q, '#/me', n), J(fly));
    check('on a phone: no errors', u.errors.length === 0, u.errors.join(' | '));
    await u.ctx.close();
  }
  /* the questions could not be loaded */
  const off = await open('/maslul/', { store: { 'etz7-state:solo': partway() } }), op = off.page;
  await op.route(/\/hub\/packs\//, (x) => x.abort());
  await op.evaluate((h) => { location.hash = h; }, '#/exam/' + ch1.id);
  await op.waitForFunction(() => /לא נטען/.test(document.querySelector('#app').textContent), null, { timeout: 8000 }).catch(() => {});
  const lost = await text(op, '#app');
  await op.unroute(/\/hub\/packs\//); await op.click('#main .btn, .player .btn').catch(() => {});
  await op.waitForSelector('#pfoot [data-act="next"]', { timeout: 10000 }).catch(() => {});
  check('an exam that could not be loaded says so, and the next try opens it', /המבחן לא נטען/.test(lost) && /לנסות שוב/.test(lost) && norm(await text(op, '#ask h1')) === 'מבחן התרגול של הפרק', lost);
  await off.ctx.close();
}

/* ---------- 6b. the big practice exams of a digital course (bigExam() in maslul/app.js). Which questions they ask: tools/big_exams.py ---------- */
if (on('6b', 'the big practice exams of a digital course')) {
  const J = JSON.stringify, all = [], said = [], words = (t) => noGrade(String(t).replace(/חציונ|חציון/g, '')),      /* a median ("חציון") is no grade ("ציון") */
    fileOf = async (f) => JSON.parse(await readFile(join(ROOT, f), 'utf8'));
  for (const e of CATALOG.filter((x) => x.status === 'live')) {
    const O = await fileOf('maslul/data/' + e.id + '.json'), c = { id: e.id, e, O, ch: (id) => O.chapters.find((x) => x.id === id) };
    c.xs = O.parts.map((P) => ({ ...P.exam, P, chs: P.ids })).concat({ ...O.exam, chs: O.chapters.map((x) => x.id) }).filter((x) => x.id);
    for (const x of c.xs) {
      const D = await fileOf('maslul/data/' + e.id + '-big/' + x.id + '.json'), n = x.chs.map((id) => c.ch(id).num), a = n[0], z = n[n.length - 1];
      Object.assign(x, { D, qs: Object.values(D.lists).flat().concat(D.joint), key: e.id + '/' + x.id, u: '#/course/' + e.id + '/exam/' + x.id, part: x.P ? x.P.n.split(' · ')[0] : '', on: !x.P ? 'כל ' + n.length + ' הפרקים' : a === z ? 'פרק ' + a : 'פרקים ' + a + (z - a > 1 ? ' עד ' : ' ו-') + z });
      x.row = 'מבחן ' + (x.part || 'על כל הקורס');
    }
    if (c.xs.length) all.push(c);
  }
  check('there are digital courses with big practice exams', all.length > 0, J(all.map((c) => c.id)));
  for (const c of all) {
    const bad = [], step = ([ch, L, n]) => { const l = ((c.ch(ch) || {}).lessons || []).find((y) => y.id === L); return !!l && n >= 1 && n <= l.steps; };
    for (const x of c.xs) {
      const D = x.D, no = (what) => bad.push(x.id + ': ' + what);
      if (D.id !== x.id || !(D.each > 0) || D.each * x.chs.length + D.join !== x.n || !(x.min >= x.n && x.min <= 2 * x.n)) no('the count of its questions and minutes');
      if (new Set(x.qs.map((q) => q.id)).size !== x.qs.length) no('a question twice');
      if (J(Object.keys(D.lists)) !== J(x.chs)) no('its chapters');
      for (const [ch, l] of Object.entries(D.lists)) if (l.length < 2 * D.each || !l.every((q) => q.at.length === 1 && q.at[0][0] === ch && step(q.at[0]))) no('the questions of ' + ch);
      if (D.joint.length < D.join || !D.joint.every((q) => new Set(q.at.map((s) => s[0])).size > 1 && q.at.every((s) => x.chs.includes(s[0]) && step(s)))) no('the questions that join chapters');
      for (const q of x.qs) if (q.type !== 'mcq' || !(q.options.length > 2) || !q.options[q.ok] || !q.explain || !words(J(q)) || /נושא \d|בפרק הזה|(?<![א-ת])(?:[וכש]{0,2}[בה]ספר|מ?ספר הקורס)(?![א-ת])/.test(J([q.q, q.options, q.why, q.explain]))) no(q.id);
    }
    check('its exams: as many questions as they say, from each of their chapters and joining them, enough for another try, each with its answer, why, and the steps that teach it, in words that need no chapter beside them', !bad.length, c.id + ' ' + bad.slice(0, 6).join(' | '));
    /* a course that is also taught in person, with exams that its staff opens (docs/practice-exams.md) */
    if (await stat(join(ROOT, 'maslul/data', c.id + '-exams')).catch(() => null)) {
      const shown = new Set(c.xs.flatMap((x) => x.D.joint.map((q) => q.id)));
      for (const ch of c.O.chapters) {
        const pk = await fileOf('hub/packs/' + c.id + '/' + ch.id + '.json');
        for (const q of [...pk.test, ...pk.sections.map((s) => s.check || {}), ...pk.lessons.flatMap((l) => ((l.test || {}).forms || []).flat())]) shown.add(q.id);
      }
      const more = [...new Set(c.xs.flatMap((x) => x.qs.map((q) => q.id)).filter((id) => !shown.has(id)))];
      check('they show no question of the exams that its staff opens, except those that the campus asks already', !more.length, c.id + ' ' + more.length + ' ' + more.slice(0, 6).join(' '));
    }
  }
  /* a learner who passed some chapters, and read others without their exam */
  const store = (c, passed, read = [], more = {}) => ({ 'etz7-state:solo': J({ v: 1, started: ago(9), course: c.id, cur: {}, topic: [...passed, ...read].pop(), cards: {}, evidence: [], days: {}, sims: [], prefs: {}, saved: ago(0.1), ...more,
    topics: Object.fromEntries([...passed, ...read].map((id) => [id, { lessons: Object.fromEntries(c.ch(id).lessons.map((l) => [l.id, { done: ago(3), test: { pass: true, score: 5, of: 5 } }])), ...(passed.includes(id) ? { test: { pass: true, score: 17, of: 20 } } : {}) }])) }) });
  const past = (x, m = {}) => ({ [x.key]: { pass: true, score: x.n, of: x.n, best: 90, at: ago(1), miss: [], n: 1, ...m } });
  const see = async (p, sel) => { const t = norm(await text(p, sel)); said.push(t); return t; };
  const rows = async (p) => (await windowsOf(p, '.chs button')).map((w) => ({ ...w, b: norm(w.b), s: norm(w.s) }));
  /* the wheel is turned to the exam, which is then the chosen one: its row, and the words beside it */
  const turnTo = async (p, x) => {
    const k = (await rows(p)).findIndex((w) => w.b === x.row), b = p.locator('.chs button').nth(k);
    if (!/(^| )on( |$)/.test(await b.getAttribute('class') || '')) await b.click();
    await p.waitForFunction(() => /מבחן תרגול מסכם/.test(document.querySelector('#lead').textContent), null, { timeout: 4000 }).catch(() => {}); await p.waitForTimeout(250);
    return { ...(await rows(p))[k], on: await p.locator('.chs .on').evaluate((e) => [...document.querySelectorAll('.chs button')].indexOf(e)) === k, say: await see(p, '#lead'), btn: norm(await text(p, '#lead .btn')), u: await href(p, '#lead .btn') };
  };
  const begins = (p) => p.waitForSelector('#pfoot [data-act="next"]', { timeout: 10000 }).catch(() => {});
  const back = async (p) => { await p.click('.ptop a.back'); await p.waitForSelector('.chs .on', { timeout: 5000 }).catch(() => {}); };
  /* answers from question `from` on, until `stop` of them have an answer (that one is still on the screen); how(q, i): 'right' or 'wrong'; look: after the answer */
  const sit = async (p, qs, how, { from = 0, stop = 0, look } = {}) => {
    const got = [], last = +(/מתוך (\d+)/.exec(await text(p, '.ptop .left')) || [0, 0])[1];
    for (let i = from; i < (stop || last); i++) {
      const t = norm(await text(p, '.q-t')), q = qs.find((y) => norm(y.q) === t), a = await answer(p, qs, q ? how(q, i) : 'wrong');
      if (!a.found) { console.log('        no such question: ' + t); break; }
      got.push(q); if (look) await look(q, i); if (!stop || i < stop - 1) await next(p);
    }
    if (!stop) await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
    return got;
  };
  const hrefOf = (s) => '#/lesson/' + s[0] + '/' + s[1] + '/s' + s[2], stepsOf = (qs, c) => { const n = (s) => c.O.chapters.indexOf(c.ch(s[0])) * 1e4 + c.ch(s[0]).lessons.findIndex((l) => l.id === s[1]) * 100 + s[2], got = {};
    qs.forEach((q) => { got[hrefOf(q.at[0])] = q.at[0]; }); return Object.values(got).sort((a, b) => n(a) - n(b)).map((s) => [hrefOf(s), norm(s[3])]); };

  /* the whole way through one: of a part with a few chapters, and with questions that join them where a course has such */
  const parts = all.flatMap((c) => c.xs.filter((x) => x.P && x.chs.length > 1).map((x) => ({ c, x }))), { c, x } = parts.find((w) => w.x.D.join) || parts[0], c1 = c.ch(x.chs[0]), rest = x.chs.slice(1), D = x.D;
  {
    const mine = [...new Set(x.qs.filter((q) => q.at[0][0] === c1.id).flatMap((q) => q.r))], far = NOW.getTime() + 6 * DAY;      /* half of the review questions of the first chapter are in the practice already, and wait for next week */
    const v = await open('/maslul/#/course/' + c.id, { store: store(c, [c1.id], [], { cards: Object.fromEntries(mine.filter((_, i) => i % 2).map((id) => [id, { S: 9, D: 5, last: NOW.getTime() - 3 * DAY, due: far, reps: 2, lapses: 0, g: 3, topic: c1.id }])) }) }), p = v.page;
    const kept = async () => ((await record(p)).exams || {})[x.key];
    const r0 = await turnTo(p, x);
    check('its row on the page of the course: an empty window and which chapters it is about; beside it how many questions, how long, from 70, and which practice exams are better passed before', r0.on && r0.s === x.on && !r0.ring && r0.say.includes(x.n + ' שאלות על ' + x.on + ' יחד') && says(r0.say, x.min) && /עוברים מ-70/.test(r0.say) && r0.say.includes('עברת 1 מתוך ' + x.chs.length) && r0.btn === 'למבחן' && r0.u === x.u, J(r0));
    if (SHOTS) await p.screenshot({ path: join(SHOTS, 'big-exam-row.png') });
    await p.locator('.chs .on').click(); await went(p, x.u); await begins(p);
    const o = await see(p, '#ask');
    check('a press on its window opens it: "מבחן תרגול מסכם", the questions, the time, from 70, what an answer shows, and that it can be left in the middle', new URL(p.url()).hash === x.u && norm(await text(p, '#ask h1')) === 'מבחן תרגול מסכם' && o.includes(x.n + ' שאלות על ' + x.on) && says(o, x.min) && /עוברים מ-70/.test(o) && /אחרי כל תשובה רואים מה נכון ולמה/.test(o) && /אפשר לצאת באמצע ולהמשיך אחר כך/.test(o), o);
    check('a focused screen, with the way back to its course; nothing of an earlier try', await href(p, '.ptop a.back') === '#/course/' + c.id && (await text(p, '.ptop')).includes('מבחן תרגול, ' + x.part) && !(await p.locator('.tabbar, #bar').count()) && !(await p.locator('#pfoot [data-act="anew"], #ask .fold').count()) && norm(await text(p, '#pfoot .btn')) === 'להתחיל', await text(p, '.ptop'));
    check('its name stands on the tab of the browser', (await p.title()).includes('מבחן תרגול, ' + x.part) && (await p.title()).includes(c.O.name), await p.title());
    await next(p);
    check('a line for every question, and where one is', await p.locator('.ptop .steps i').count() === x.n && norm(await text(p, '.ptop .left')) === '1 מתוך ' + x.n, await text(p, '.ptop .left'));
    /* the first try: the first question wrong, the first one that joins chapters wrong, and of the others every second one */
    let one = null, join2 = null; const bad = new Set(), plan = (q, i) => { const no = i % 2 === 0 || q.at.length > 1 && !join2; if (no) bad.add(q.id); return no ? 'wrong' : 'right'; };
    const look = async (q) => { if (!bad.has(q.id) || (q.at.length > 1 ? join2 : one)) return; const w = { q, t: norm(await text(p, '#ask .fb-way')), l: await p.locator('#ask .fb-way a').evaluateAll((a) => a.map((e) => [e.getAttribute('href'), e.textContent])), y: await p.evaluate(() => Math.round(document.getElementById('pfoot').getBoundingClientRect().top - document.querySelector('#ask .fb-way').getBoundingClientRect().bottom)) }; if (q.at.length > 1) join2 = w; else one = w; };
    const wide = p.viewportSize(); await p.setViewportSize({ width: 1295, height: 600 });      /* a low window: there the words of an answer are longer than the room for them */
    const got = await sit(p, x.qs, plan, { stop: 5, look }), mid = await kept(); await p.setViewportSize(wide);
    check('a wrong answer leads to the step that explains it, and the link stands above the button, in a low window too', one && one.l.length === 1 && one.l[0][0] === hrefOf(one.q.at[0]) && one.t === 'לצעד שמסביר את זה' && one.y >= 0, J(one && [one.t, one.l, one.y]));
    check('every answer is kept at once: which questions this try asks, and how it went so far', mid && !mid.at && mid.mid.k === 0 && mid.mid.q.length === x.n && J(mid.mid.q.slice(0, 5)) === J(got.map((q) => q.id)) && J(mid.mid.a) === J(got.map((q) => +!bad.has(q.id))), J(mid));
    await back(p);
    const r1 = await turnTo(p, x);
    check('left in the middle: the way back leads to its row, its ring is as full as the try, and the button goes on with it', new URL(p.url()).hash === '#/course/' + c.id && r1.on && r1.s === x.on + ', באמצע' && Math.abs(r1.ring - 500 / x.n) < 0.2 && r1.say.includes('ענית על 5 מתוך ' + x.n + ' שאלות') && says(r1.say.split('נשאר')[1], (x.n - 5) * x.min / x.n) && r1.btn === 'להמשיך במבחן' && r1.u === x.u, J(r1));
    await p.reload(); await p.waitForSelector('.chs .on', { timeout: 10000 }).catch(() => {});
    await p.goto(BASE + '/maslul/' + x.u); await begins(p);
    check('opened again: it says how far the try is, and goes on or begins again', (await see(p, '#ask')).includes('ענית על 5 מתוך ' + x.n + ' שאלות') && norm(await text(p, '#pfoot .btn')) === 'להמשיך' && norm(await text(p, '#pfoot [data-act="anew"]')) === 'להתחיל מחדש', await text(p, '#ask'));
    await p.click('#pfoot [data-act="anew"]');
    const other = norm(await text(p, '.q-t'));
    check('"להתחיל מחדש" is another exam, and the try that is open is not lost before the first answer of the new one', norm(await text(p, '.ptop .left')) === '1 מתוך ' + x.n && !x.qs.some((q) => norm(q.q) === other && mid.mid.q.includes(q.id)) && J(await kept()) === J(mid), other);
    await back(p); await turnTo(p, x); await p.click('#lead .btn'); await begins(p); await next(p);
    check('it goes on after the last answer, with the lines of what was answered', norm(await text(p, '.ptop .left')) === '6 מתוך ' + x.n && await p.locator('.ptop .steps i.d').count() === 5, await text(p, '.ptop .left'));
    got.push(...await sit(p, x.qs, plan, { from: 5, look }));
    const missed = got.filter((q) => bad.has(q.id)), right = x.n - missed.length, d = await see(p, '.done-s');
    check('the same questions as before it was left, each once: as many from every chapter, and those that join chapters', J(got.map((q) => q.id)) === J(mid.mid.q) && new Set(mid.mid.q).size === x.n && got.filter((q) => q.at.length > 1).length === D.join && x.chs.every((id) => got.filter((q) => q.at.length < 2 && q.at[0][0] === id).length === D.each), J(mid.mid.q));
    if (D.join) check('a question that joins chapters, answered wrong, leads to each of the steps that explain it, by their names', join2 && J(join2.l.map((l) => l[0])) === J(join2.q.at.map(hrefOf)) && join2.q.at.every((s, i) => norm(join2.l[i][1]) === norm(s[3])) && join2.t.startsWith('הצעדים שמסבירים את זה: '), J(join2 && [join2.t, join2.l]));
    check('under 70: "עוד לא הפעם", the result, how many are needed, and that it is for practice only', norm(await text(p, '.done-s h1')) === 'עוד לא הפעם' && d.includes(right + ' מתוך ' + x.n + ' תשובות נכונות') && d.includes('עוברים מ-' + Math.ceil(x.n * 0.695)) && d.includes(NOTE), d);
    const tl = await p.locator('.done-s .tally li').evaluateAll((a) => a.map((e) => [e.querySelector('span').textContent, e.querySelectorAll('.mk i').length, e.querySelectorAll('.mk i.d').length]));
    const want = x.chs.map((id) => [c.ch(id).short, got.filter((q) => q.at.length < 2 && q.at[0][0] === id)]).concat(D.join ? [['שאלות שמחברות בין פרקים', got.filter((q) => q.at.length > 1)]] : []).map(([n, l]) => [n, l.length, l.filter((q) => !bad.has(q.id)).length]);
    check('the result chapter by chapter, and of the questions that join them: a mark for each, full for a right one', J(tl) === J(want), J([tl, want]));
    const steps = stepsOf(missed, c), list = await p.locator('.done-s .fold[open] .sts a').evaluateAll((a) => a.map((e) => [e.getAttribute('href'), e.textContent]));
    check('what to strengthen: the step of every question that was missed, once, chapter by chapter, and the first of them on the button; or another try', J(list.map(([h, n]) => [h, norm(n)])) === J(steps) && await href(p, '.done-s .btn') === steps[0][0] && norm(await text(p, '.done-s .btn')) === 'לצעד הראשון ברשימה' && await href(p, '.done-s .acts a.lnk') === x.u && norm(await text(p, '.done-s .acts a.lnk')) === 'לנסות שוב', J([list, steps]));
    if (SHOTS) await p.screenshot({ path: join(SHOTS, 'big-exam-end.png') });
    const was = p.viewportSize(), room = [];
    for (const [width, height] of [[1295, 600], [360, 640]]) { await p.setViewportSize({ width, height }); await p.waitForTimeout(250); room.push(await p.evaluate(() => { const b = document.querySelector('.done-s .acts .btn').getBoundingClientRect(), t = document.querySelector('.ptop-t'); return [Math.round(innerHeight - b.bottom), t.scrollWidth - t.clientWidth, document.documentElement.scrollWidth - innerWidth]; })); }
    check('in a low window and on a small phone the result is seen whole, with its button, and nothing is cut', room.every(([y, cut, side]) => y >= 0 && cut <= 0 && side <= 0), J(room));
    await p.setViewportSize(was);
    const rc = await record(p), e1 = rc.exams[x.key], due = missed.filter((q) => q.at[0][0] === c1.id).flatMap((q) => q.r), none = missed.filter((q) => q.at[0][0] !== c1.id).flatMap((q) => q.r);
    check('the record: the result, the best one, what was missed, one try behind and none open', e1.pass === false && e1.score === right && e1.of === x.n && e1.best === Math.round(100 * right / x.n) && J(e1.miss) === J(missed.map((q) => q.id)) && e1.n === 1 && !e1.mid, J(e1));
    check('what was missed comes back tomorrow in the daily practice, also what waited for later, and of a chapter that was not learnt nothing comes', due.length > 1 && due.every((id) => rc.cards[id] && rc.cards[id].due <= NOW.getTime() + DAY) && none.length > 0 && none.every((id) => !rc.cards[id]) && Object.entries(rc.cards).every(([id, k]) => due.includes(id) || k.due === far) && /יחזור מחר גם בתרגול היומי/.test(d), J([due, none]));

    await back(p);
    const r2 = await turnTo(p, x), best = Math.round(100 * right / x.n);
    check('its row after it: the best result, from what one passes, and another try; it is not called passed', r2.s === x.on && !r2.ring && r2.say.includes('התוצאה הטובה שלך: ' + best + '. עוברים מ-70') && !/עברת/.test(r2.say) && r2.btn === 'למבחן שוב', J(r2));
    await p.click('#lead .btn'); await begins(p);
    const f = p.locator('#ask .fold');
    check('before another try: what was missed the last time, closed until one wants it', await f.count() === 1 && !(await f.getAttribute('open')) && norm(await f.locator('summary').textContent()) === 'מה התפספס בפעם הקודמת' + (steps.length === 1 ? 'צעד אחד' : steps.length + ' צעדים') && J(await f.locator('.sts a').evaluateAll((a) => a.map((e) => e.getAttribute('href')))) === J(steps.map((s) => s[0])), norm(await f.first().textContent().catch(() => '')));
    await next(p); const [q2] = await sit(p, x.qs, () => 'right', { stop: 1 }), e2 = await kept();
    check('the second try: its first question was not in the first one, and the result of the first stays until it ends', !mid.mid.q.includes(q2.id) && e2.mid.k === 1 && e2.score === right && e2.n === 1, J([q2.id, e2.mid && e2.mid.k, e2.score]));
    await back(p); await turnTo(p, x); await p.click('#lead .btn'); await begins(p); await p.click('#pfoot [data-act="anew"]');
    const got3 = await sit(p, x.qs, () => 'right'), e3 = await kept(), d3 = await see(p, '.done-s'), nx = c.ch(rest[0]);
    const twice = got3.filter((q) => mid.mid.q.includes(q.id) || e2.mid.q.includes(q.id));
    check('begun again, it is another exam once more: no question of the first two tries, unless all those of its list were asked', got3.length === x.n && twice.every((q) => q.at.length > 1 ? D.joint.length < 3 * D.join : D.lists[q.at[0][0]].length < 3 * D.each), J(twice.map((q) => q.id)));
    check('70 and up: "עברת את מבחן התרגול המסכם", the result, and the way to the first chapter that is still ahead, or to the course', norm(await text(p, '.done-s h1')) === 'עברת את מבחן התרגול המסכם' && d3.includes(x.n + ' מתוך ' + x.n) && d3.includes(NOTE) && norm(await text(p, '.done-s .btn')) === 'לפרק ' + nx.num && await href(p, '.done-s .btn') === '#/lesson/' + nx.id + '/open' && await href(p, '.done-s .acts a.lnk') === '#/course/' + c.id && !(await p.locator('.done-s .fold').count()), d3);
    check('and it is kept: passed, the best result, nothing missed, three tries behind', e3.pass === true && e3.best === 100 && !e3.miss.length && e3.n === 3 && !e3.mid, J(e3));
    await back(p);
    const r3 = await turnTo(p, x);
    check('its row now: a full ring, "עברת", the result', r3.s === x.on + ', עברת' && r3.ring === 100 && r3.say.includes('עברת. התוצאה הטובה שלך: 100.') && r3.btn === 'למבחן שוב', J(r3));
    await p.goto(BASE + '/maslul/#/me'); await p.waitForSelector('.mp-f', { timeout: 8000 }).catch(() => {});
    check('"ההתקדמות שלי": its best result is a part of the average', (await p.locator('.mp-f').first().innerText()).replace(/\s+/g, ' ').includes('ממוצע במבחנים ' + Math.round((85 + 100) / 2)), await text(p, '.mp-f'));
    check('a big exam: no errors', v.errors.length === 0, v.errors.join(' | '));
    await v.ctx.close();
  }
  {                                              /* the last chapter of a part was passed: its exam waits, after the exam of the chapter and after the round on what was missed */
    const end = c.ch(rest[rest.length - 1]), pk = await fileOf('hub/packs/' + c.id + '/' + end.id + '.json'), pool = pk.test.filter((q) => q.type === 'mcq' || q.type === 'num'), before = x.chs.slice(0, -1);
    const tells = async (p) => { const t = await see(p, '.done-s'), l = await p.locator('.done-s a').evaluateAll((a) => a.map((e) => [e.getAttribute('href'), e.textContent])); return t.includes('עברת את כל הפרקים של ' + x.part + '. מחכה לך גם מבחן על כולם יחד.') && l.some(([h, n]) => h === x.u && norm(n) === 'למבחן של ' + x.part) || t + ' ' + J(l); };
    const v = await open('/maslul/#/exam/' + end.id, { store: store(c, before, [end.id]) }), p = v.page;
    await begins(p); await next(p); await sit(p, pool, () => 'right');
    const a = await tells(p); check('the last chapter of its part was passed: the end of the exam of that chapter says so, and leads to the exam of the part', a === true, String(a));
    await v.ctx.close();
    const st = JSON.parse(store(c, x.chs)['etz7-state:solo']); st.topics[end.id].miss = [pool[0].id];
    const g = await open('/maslul/#/exam/' + end.id + '/gaps', { store: { 'etz7-state:solo': J(st) } });
    await g.page.waitForSelector('#ask .q-t', { timeout: 10000 }).catch(() => {}); await sit(g.page, quizPool(pk).concat(pool), () => 'right');
    const b = await tells(g.page); check('and the end of the round on what was missed too', b === true, String(b));
    await g.ctx.close();
    const h = await open('/maslul/#/exam/' + end.id + '/gaps', { store: { 'etz7-state:solo': J({ ...st, exams: past(x) }) } });
    await h.page.waitForSelector('#ask .q-t', { timeout: 10000 }).catch(() => {}); await sit(h.page, quizPool(pk).concat(pool), () => 'right');
    check('once the exam of the part was passed, nothing asks for it', !/מחכה לך גם מבחן/.test(await see(h.page, '.done-s')) && !(await h.page.locator('.done-s a[href="' + x.u + '"]').count()), await text(h.page, '.done-s'));
    await h.ctx.close();
  }
  for (const k of all.filter((k) => !k.e.building && k.e.sky).slice(0, 1)) {       /* a course whose chapters are all behind, with its big exams, one after another, until the last one */
    const ids = k.O.chapters.map((x) => x.id), n = k.xs.length, last = [...k.xs].sort((a, b) => a.n - b.n)[0], first = k.xs[0], but = Object.assign({}, ...k.xs.filter((y) => y !== last).map((y) => past(y)));
    const h = await open('/maslul/', { store: store(k, ids) }), q = h.page, w = await see(q, '#main');
    check('the home of a course whose chapters are all done: how many big exams are left, and the way to them', w.includes('סיימת את הקורס') && w.includes(n === 1 ? 'נשאר מבחן תרגול מסכם אחד' : 'נשארו ' + n + ' מבחני תרגול מסכמים') && await q.locator('#main a[href="#/course/' + k.id + '"]', { hasText: 'למבחנים המסכמים' }).count() === 1, w);
    await q.locator('#main a', { hasText: 'למבחנים המסכמים' }).click(); await q.waitForSelector('.chs .on', { timeout: 5000 }).catch(() => {});
    check('there the wheel stands at the first one that is left', norm(await text(q, '.chs .on b')) === first.row && await href(q, '#lead .btn') === first.u && !/כדאי לעבור קודם/.test(await see(q, '#lead')), await text(q, '#lead'));
    await h.ctx.close();
    /* who closed every chapter by its exam, on the fast track or because it was known before, is at the end too, and is not sent to a topic that was skipped */
    for (const way of [{ way: { [k.id]: 'fast' } }, {}]) {
      const f = store(k, ids, [], way), R = JSON.parse(f['etz7-state:solo']); Object.values(R.topics).forEach((t) => { t.lessons = {}; }); f['etz7-state:solo'] = J(R);
      const z = await open('/maslul/', { store: f }), a = await see(z.page, '#main'), but = await href(z.page, '.lead .btn'); await z.page.evaluate(() => { location.hash = '#/me'; }); await z.page.waitForSelector('main.mp .mp-p', { timeout: 5000 }).catch(() => {}); const b = await see(z.page, 'main.mp .mp-say');
      check('the same for who passed the exams' + (way.way ? ' on the fast track' : ' without the topics') + ': the home and the progress say that the course is done', a.includes('סיימת את הקורס') && but === '#/practice' && !/הנושא הבא/.test(a + b) && /כל הפרקים הושלמו/.test(b) && !b.includes('התחלת את הקורס'), J([but, a.slice(0, 200), b.slice(0, 260)]));
      await z.ctx.close();
    }
    const v = await open('/maslul/' + last.u, { store: store(k, ids, [], { exams: but }) }), p = v.page;
    await begins(p); await next(p); await sit(p, last.qs, () => 'right');
    const d = await see(p, '.done-s'), sky = await rimOf(p);
    check('the last of them: the whole course is done, in its constellation, with the result, and the way to "my progress"', norm(await text(p, '.done-s h1')) === 'עברת את כל מבחני התרגול' && d.includes(last.n + ' מתוך ' + last.n) && d.includes(k.e.sky.n) && d.includes(NOTE) && sky.length === ids.length && sky.every((s) => s.f === 100) && await href(p, '.done-s .btn') === '#/me' && !/מחכ/.test(d), d);
    check('and its photograph went into the window of the last chapter', (await lidOf(p, '#bg')).fits, J(await lidOf(p, '#bg')));
    const size = p.viewportSize(), cons = await consIn(p, ids.length, [[1295, 600], [390, 664], [360, 640]]);
    check('in a low window and on a phone, dark and light, no window is cut, covers another one or stands on words', !cons.wrong.length, J(cons.wrong));
    await p.setViewportSize(size); await p.goto(BASE + '/maslul/#/'); await p.waitForSelector('#main', { timeout: 5000 }).catch(() => {}); await p.waitForTimeout(300);
    check('and the home asks for no exam any more', !/מבחני תרגול מסכמים|מבחן תרגול מסכם/.test(await see(p, '#main')), await text(p, '#main'));
    check('the end of all the exams: no errors', v.errors.length === 0 && h.errors.length === 0, v.errors.concat(h.errors).join(' | '));
    await v.ctx.close();
  }
  {                                              /* the longest one on a small phone: its line of questions, and the first question */
    const { k, y } = all.flatMap((k) => k.xs.map((y) => ({ k, y }))).sort((a, b) => b.y.n - a.y.n)[0], v = await open('/maslul/' + y.u, { store: store(k, [k.O.chapters[0].id]), width: 360, height: 640 }), p = v.page;
    await begins(p); await next(p);
    const line = await p.evaluate(() => { const a = [...document.querySelectorAll('.ptop .steps i')].map((e) => e.getBoundingClientRect()), q = document.querySelector('.q-t').getBoundingClientRect(); return { n: a.length, thin: Math.min(...a.map((b) => b.width)), out: a.filter((b) => b.left < 0 || b.right > innerWidth).length, q: q.left >= 0 && q.right <= innerWidth, cut: [...document.querySelectorAll('.ptop-t, .ptop .left')].filter((e) => e.scrollWidth > e.clientWidth).length }; });
    check('on a small phone the line of the longest exam holds a mark for each question, its name is not cut, and nothing scrolls sideways', line.n === y.n && line.thin >= 3 && !line.out && line.q && !line.cut && await sideways(p) <= 0, J(line));
    await v.ctx.close();
  }
  {                                              /* addresses: an exam that is not there, a trainee of the in-person course, a course that is locked or hidden */
    const to = async (u, more) => { const v = await open('/maslul/' + u, more); await v.page.waitForTimeout(250); const at = new URL(v.page.url()).hash, e = v.errors.join(' | '); await v.ctx.close(); return at + (e ? ' ' + e : ''); };
    const shut = { ...LEARNER, cz: { x: [c.id] } }, away = { ...LEARNER, cz: { x: [c.id], h: [c.id] } }, sys = all.find((k) => k.id === 'apollo'), home = '#/course/' + c.id;
    check('an exam that the course does not have: the page of the course', await to(home + '/exam/p9', { store: store(c, [c1.id]) }) === home);
    check('a course that is locked shows its own page, and one that is hidden is not there', await to(x.u, { note: shut }) === home && await to(x.u, { note: away }) === '#/', J([await to(x.u, { note: shut }), await to(x.u, { note: away })]));
    if (sys) check('a trainee of the in-person course is led to the exam of that part in the system, and from the exam of the whole course to the course there', await to('#/course/apollo/exam/p1', { note: TRAINEE }) === '#/sys/exam/part/p1' && await to('#/course/apollo/exam/all', { note: TRAINEE }) === '#/sys/course', J([await to('#/course/apollo/exam/p1', { note: TRAINEE }), await to('#/course/apollo/exam/all', { note: TRAINEE })]));
  }
  {                                              /* the questions could not be loaded */
    const v = await open('/maslul/', { store: store(c, [c1.id]) }), p = v.page;
    await p.route(/-big\//, (r) => r.abort()); await p.evaluate((h) => { location.hash = h; }, x.u);
    await p.waitForFunction(() => /לא נטען/.test(document.querySelector('#app').textContent), null, { timeout: 8000 }).catch(() => {});
    const t = await see(p, '#app'); await p.unroute(/-big\//); await p.click('.player .btn').catch(() => {}); await begins(p);
    check('a big exam that could not be loaded says so, and the next try opens it', /המבחן לא נטען/.test(t) && /לנסות שוב/.test(t) && norm(await text(p, '#ask h1')) === 'מבחן תרגול מסכם', t);
    await v.ctx.close();
  }
  check('the words of the big exams: "מבחן תרגול", "תוצאה", never "ציון"', said.length > 10 && said.every(words), J(said.filter((t) => !words(t))));
}

/* ---------- 7. the daily practice of the campus ---------- */
if (on('7', 'the daily practice')) {
  /* "תרגול יומי" (#/practice) is a place of the campus: how many practices are left until the launch, what the one of today builds, and one button, beside
     the launcher that the days build (7b). The questions themselves are a focused screen (#/practice/go, #/practice/more);
     tools/e2e_campus.mjs checks the place in full */
  const left = (page) => page.locator('.ptop .left').getAttribute('aria-valuemax');
  const z = await open('/maslul/#/practice', { note: LEARNER });
  check('before any topic: the practice starts after the first one, with the way to it and why it works', /מתחיל אחרי הנושא הראשון/.test(await text(z.page, '#main h1')) && await z.page.locator('#main .btn').count() === 1 && await href(z.page, '#main .btn') === '#/' && await href(z.page, '#main a.lnk') === '#/practice/why', await text(z.page, '#main'));
  await z.page.click('#main a.lnk'); await z.page.waitForSelector('video', { timeout: 5000 }).catch(() => {});
  const src = await z.page.getAttribute('video source', 'src').catch(() => null);
  check('"למה חמש דקות ביום?": the short film, and in words', new URL(z.page.url()).hash === '#/practice/why' && src === 'media/streak-why.mp4' && norm(await text(z.page, '#main h1')) === 'למה חמש דקות ביום?', src);
  const vr = await z.page.request.get(BASE + '/maslul/' + src).catch(() => null), pr = await z.page.request.get(BASE + '/maslul/media/streak-why-poster.jpg').catch(() => null);
  check('the film and its poster are files of the site', !!vr && vr.ok() && (await vr.body()).length > 1e6 && !!pr && pr.ok());
  check('no errors', z.errors.length === 0, z.errors.join(' | '));
  await z.ctx.close();
  const z2 = await open('/maslul/#/practice/go', { note: LEARNER });
  await went(z2.page, '#/practice');
  check('a round with nothing to ask goes back to the place of the practice', new URL(z2.page.url()).hash === '#/practice' && await z2.page.locator('main.plc').count() === 1, z2.page.url());
  await z2.ctx.close();

  const other = { 'se0-r-1': { due: NOW.getTime() - DAY, topic: 'se0', seeded: NOW.getTime() - 2 * DAY } };
  const v = await open('/maslul/#/practice', { store: { 'etz7-state:solo': partway({ extra: other }) } });
  const p = v.page;
  const n = 12;
  const un = await under(p); check('the rows of the practice, opened: the words pass under the bar, not over its words', !un.length, un.slice(0, 3).join(' | '));
  await p.evaluate(() => { document.querySelectorAll('main details').forEach((d) => { d.open = false; }); window.scrollTo(0, 0); });
  check('questions wait: which launcher it is, how many practices are left until it flies, what today builds, how many questions that takes, the days in a row, and one button', norm(await text(p, '.df-h')) === 'דגם 1 מתוך 7: הרקטה של גודארד, 1926' && norm(await text(p, '#main h1')) === 'היום עולה המנוע' && new RegExp('^' + n + ' שאלות, בערך \\d דקות\\.$').test(norm(await text(p, '#main .lead > p:not([class])'))) && /3 ימים ברצף/.test(await text(p, '#main')) && await padIs(p, { pic: '1-3', part: '1-4p', line: '1-4o', gone: '', n: 2, built: 3, waits: 1, goes: 0, s: 'wait' }) && await p.locator('#main .btn').count() === 1 && await href(p, '#main .btn') === '#/practice/go', await text(p, '#main'));
  await p.click('#main .btn');
  await p.waitForSelector('.q-t', { timeout: 10000 }).catch(() => {});
  check('the questions: a focused screen over the same photograph; its way back is the practice, and there is no navigation', new URL(p.url()).hash === '#/practice/go' && await href(p, '.ptop a.back') === '#/practice' && !(await p.locator('.tabbar, #bar').count()) && await padIs(p, { pic: '1-3', part: '1-4p', line: '1-4o', s: 'round' }) && await p.locator('.ptop .fx-snd').count() === 1, p.url());
  const hangs = () => p.evaluate(() => -new DOMMatrix([...document.querySelectorAll('#bg .df')].pop().querySelector('.dp-u').style.transform).m42), f0 = await hangs();
  check('questions wait: ' + n + ' of them, one on the screen', await left(p) === String(n) && norm(await text(p, '.ptop .left')) === '1 מתוך ' + n && await p.locator('.q-t').count() === 1, await text(p, '.ptop .left'));
  check('each question says where it is from', norm(await text(p, '.kick')) === C.name + ', פרק 1, ' + ch1.short, await text(p, '.kick'));
  const a1 = await answer(p, ASKED, 'right');
  check('the question is a review question of the course', a1.found);
  const f1 = await hangs();
  check('every answer brings the part of today closer to its place', f0 > 20 && Math.abs(f1 / f0 - (1 - 0.94 / n)) < 0.01, JSON.stringify([f0, f1]));
  let r = await record(p);
  const c1 = r.cards[a1.q.id];
  check('a right answer: the next time in 2 days (the same schedule as the campus)', c1.reps === 1 && Math.abs(c1.S - 2.3065) < 1e-6 && c1.due === NOW.getTime() + 2 * DAY && c1.last === NOW.getTime() && c1.okDays === 1, JSON.stringify(c1));
  check('a right answer is evidence of the day', r.evidence.some((e) => e.kind === 'retrieval' && e.ok));
  await next(p);
  const a2 = await answer(p, ASKED, 'wrong');
  r = await record(p);
  const c2 = r.cards[a2.q.id];
  check('a wrong answer: back tomorrow, and the right one with why', c2.lapses === 1 && c2.due === NOW.getTime() + DAY && c2.okDays === 0 && await p.locator('#ask .fb').count() === 1, JSON.stringify(c2));
  check('questions of a course not in this campus are not asked or counted', !r.cards['se0-r-1'].last);
  await next(p);
  for (let k = 2; k < n; k++) { await answer(p, ASKED, 'right'); await next(p); }
  await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const d = norm(await text(p, '.done-s'));
  check('the end: what stands now and what is told about it, the result, 4 days in a row, and what tomorrow brings', norm(await text(p, '.done-s h1')) === 'המנוע במקום' && /גודארד שם אותו למעלה/.test(d) && d.includes((n - 1) + ' מתוך ' + n + ' תשובות נכונות') && /4 ימים ברצף/.test(d) && /מחר: שיגור/.test(d) && await padIs(p, { pic: '1-4', part: '', line: '', s: '', n: 1, built: 4, waits: 0 }), d.slice(0, 300));
  check('and at that moment the tab of the browser stops saying that a practice waits', await p.title() === 'תרגול יומי | קמפוס חלל', await p.title());
  check('from the end: back to the topic the learner is in', norm(await text(p, '.done-s .btn')) === 'להמשיך ללמוד' && await href(p, '.done-s .btn') === lessonHash(ch2, ch2.lessons[2]), await href(p, '.done-s .btn'));
  await p.goto(BASE + '/maslul/'); await p.waitForSelector('a.day', { timeout: 5000 }).catch(() => {});
  check('back home: done for today, 4 days in a row, and nothing red in the menu or in the name of the tab', norm(await text(p, 'a.day small')) === 'הושלם להיום, רצף של 4 ימים' && JSON.stringify(await dayOf(p)) === JSON.stringify({ pic: '1-4', built: 4, waits: 0, goes: 0 }) && !(await p.locator('#bar .badge').count()) && await p.title() === 'קמפוס חלל', await text(p, 'a.day'));
  await p.goto(BASE + '/maslul/#/practice'); await p.waitForSelector('main.plc', { timeout: 5000 }).catch(() => {});
  check('the practice again today: done, what tomorrow brings, and five more on request', norm(await text(p, '#main h1')) === 'המנוע במקום' && /מחר: שיגור.*4 ימים ברצף/.test(norm(await text(p, '#main'))) && norm(await text(p, '#main a.lnk')) === 'עוד חמש שאלות' && await href(p, '#main a.lnk') === '#/practice/more', await text(p, '#main'));
  await p.click('#main a.lnk');
  await p.waitForSelector('.q-t', { timeout: 5000 }).catch(() => {});
  check('five more questions', await left(p) === '5', await left(p));
  for (let k = 0; k < 5; k++) { await answer(p, ASKED, 'right'); await next(p); }
  await p.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  check('another round on the same day: said so, the number stays, and five more again on request', norm(await text(p, '.done-s h1')) === 'סיימת סבב נוסף' && (await padOf(p)).n === 1 && /כל 5 התשובות נכונות/.test(await text(p, '.done-s')) && norm(await text(p, '.done-s a.lnk')) === 'עוד חמש שאלות', await text(p, '.done-s'));
  await p.click('.done-s a.lnk');
  await p.waitForSelector('.q-t', { timeout: 5000 }).catch(() => {});
  check('pressing it again starts another round', await left(p) === '5' && norm(await text(p, '.ptop .left')) === '1 מתוך 5', await text(p, '.ptop .left'));
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();

  /* the day, not the hour: what is due this evening waits from the morning. And a chapter that was improved: a question that is
     gone stops waiting, one that is new in a finished topic joins from tomorrow */
  const J = JSON.stringify, mine1 = CARDS.filter((c) => c.ch === ch1.id), rec = JSON.parse(partway({ cards: 'later', last: 1 }));
  mine1.slice(0, 3).forEach((c) => { rec.cards[c.id] = { due: NOW.getTime() + 9 * 36e5, topic: ch1.id, seeded: NOW.getTime() - 15 * 36e5 }; });
  rec.cards[mine1[3].id] = { S: 2.3065, D: 5, last: NOW.getTime() - 14 * 36e5, due: NOW.getTime() + 10 * 36e5, reps: 1, lapses: 0, g: 3, topic: ch1.id };
  rec.cards['ap01-r-gone-1'] = { due: NOW.getTime() - DAY, topic: ch1.id, seeded: NOW.getTime() - 9 * DAY };
  const fresh = mine1[mine1.length - 1].id; delete rec.cards[fresh];
  const y = await open('/maslul/#/practice', { store: { 'etz7-state:solo': JSON.stringify(rec) } });
  const asks = (page) => text(page, '#main .lead > p:not([class])').then(norm);      /* what the practice of today takes */
  for (let k = 0; k < 80 && !/^4 שאלות/.test(await asks(y.page)); k++) await y.page.waitForTimeout(100);
  let yr = await record(y.page);
  check('studied last evening, back in the morning: the questions of today wait already, and one that is gone from the course does not', (await asks(y.page)).startsWith('4 שאלות, בערך 2 דקות.') && yr.cards['ap01-r-gone-1'].topic === '', await asks(y.page));
  check('a question that is new in a finished topic joins from tomorrow', !!yr.cards[fresh] && yr.cards[fresh].due === NOW.getTime() + DAY && yr.cards[fresh].topic === ch1.id, J(yr.cards[fresh]));
  await y.page.click('#main .btn'); await y.page.waitForSelector('.q-t', { timeout: 8000 }).catch(() => {});
  check('the round holds the same four', await left(y.page) === '4', await left(y.page));
  const seenQ = [];
  for (let k = 0; k < 4; k++) { const q = await answer(y.page, ASKED, 'right'); if (q.found) seenQ.push(q.q.id); await next(y.page); }
  yr = await record(y.page);
  check('answered on two days in a row, also when less than 24 hours passed: a whole day of remembering counts', seenQ.includes(mine1[3].id) && yr.cards[mine1[3].id].due >= NOW.getTime() + 5 * DAY, J(yr.cards[mine1[3].id]));
  await y.page.goto(BASE + '/maslul/#/practice'); await y.page.waitForSelector('main.plc', { timeout: 5000 }).catch(() => {});
  check('and then the day is done', norm(await text(y.page, '#main h1')) === 'המנוע במקום' && !/בהמשך היום/.test(await text(y.page, '#main')), await text(y.page, '#main'));
  check('no errors', y.errors.length === 0, y.errors.join(' | '));
  await y.ctx.close();

  /* more questions wait than the learner chose to answer in a day (the settings): one whole practice is the practice of today,
     and what is left waits for the next time, with nothing red */
  const g = await open('/maslul/#/practice/go', { store: { 'etz7-state:solo': partway(), 'campus:set': '{"n":10}' } }), gp = g.page;
  await gp.waitForSelector('.q-t', { timeout: 8000 }).catch(() => {});
  check('12 wait and a practice is 10 long: ten are asked', await left(gp) === '10', await left(gp));
  for (let k = 0; k < 4; k++) { await answer(gp, ASKED, 'right'); await next(gp); }
  await gp.goto(BASE + '/maslul/#/practice'); await gp.waitForSelector('main.plc', { timeout: 5000 }).catch(() => {});
  check('stopped in the middle: the rest of the ten still waits, and says so in the name of the tab', /^6 שאלות,/.test(await asks(gp)) && await gp.title() === '(1) תרגול יומי | קמפוס חלל', await asks(gp) + ' ' + await gp.title());
  await gp.click('#main .btn'); await gp.waitForSelector('.q-t', { timeout: 8000 }).catch(() => {});
  check('and only the rest is asked', await left(gp) === '6', await left(gp));
  for (let k = 0; k < 6; k++) { await answer(gp, ASKED, 'right'); await next(gp); }
  await gp.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  check('ten were answered: today is done, though two more wait, and they are offered', await gp.title() === 'תרגול יומי | קמפוס חלל' && norm(await text(gp, '.done-s a.lnk')) === 'לשאלות שנשארו' && /מחר: שיגור/.test(await text(gp, '.done-s')), await gp.title() + ' ' + await text(gp, '.done-s'));
  await gp.goto(BASE + '/maslul/#/practice'); await gp.waitForSelector('main.plc', { timeout: 5000 }).catch(() => {});
  check('the practice says the same: done, what is left is there for whoever wants it, and nothing red in the menu', norm(await text(gp, '#main h1')) === 'המנוע במקום' && norm(await text(gp, '#main a.lnk')) === 'לשאלות שנשארו' && !(await gp.locator('#bar .badge').count()), await text(gp, '#main'));
  await gp.click('#main a.lnk'); await gp.waitForSelector('.q-t', { timeout: 8000 }).catch(() => {});
  check('and they open', await left(gp) === '2', await left(gp));
  check('no errors', g.errors.length === 0, g.errors.join(' | '));
  await g.ctx.close();

  /* an idea that comes back is asked in other words: after a right answer its next question, after a wrong one the same question
     again, and after the last one the first. The other questions stand in a file of their chapter, read only when one of them is due */
  const ideas = mine1.filter((c) => c.n > 2).slice(0, 5), many = ideas.map((c) => [c, ...LATER[ch1.id][c.id]].map((q) => norm(q.q)));
  check('the ideas of this check have questions of their own, no two alike', ideas.length === 5 && new Set(many.flat()).size === many.flat().length, J(many));
  const turns = [{}, { f: 1 }, { f: 2 }, { f: ideas[3] && ideas[3].n }, { okDays: 1, okDay: '2026-12-11', reps: 1 }], from = [0, 1, 2, 0, 1];      /* never answered, once right, twice, all of them, and a record from before there were turns */
  const back = { ...JSON.parse(partway({ cards: 'later' })), cards: Object.fromEntries(ideas.map((c, k) => [c.id, { S: 3, D: 5, last: NOW.getTime() - 3 * DAY, due: NOW.getTime() - (9 - k) * 36e5, reps: 1, lapses: 0, g: 3, topic: ch1.id, ...turns[k] }])) };
  const words = async (page, n, how) => { const l = []; for (let k = 0; k < n; k++) { const q = await answer(page, ASKED, how(k)); l.push(norm(q.found ? q.q.q : q.t)); await next(page); } return l; };
  const u = await open('/maslul/#/practice', { store: { 'etz7-state:solo': J(back) } });
  await u.page.waitForFunction((f) => performance.getEntriesByType('resource').some((r) => r.name.endsWith(f)), '/apollo-cards/' + ch1.id + '.json', { timeout: 8000 }).catch(() => {});
  check('the questions that this practice will need are asked for while its first screen stands, and of no other chapter', J(u.asked.filter((a) => /-cards\//.test(a))) === J(['/maslul/data/apollo-cards/' + ch1.id + '.json']), J(u.asked.filter((a) => /-cards/.test(a))));
  await u.page.click('#main .btn'); await u.page.waitForSelector('.q-t', { timeout: 8000 }).catch(() => {});
  const said = await words(u.page, 5, (k) => (k === 1 ? 'wrong' : 'right')), turn = (await record(u.page)).cards;
  check('an idea that comes back is asked with its next question, and after the last one with the first', J(said) === J(from.map((t, k) => many[k][t])), J(said.map((q, k) => many[k].indexOf(q))));
  check('a right answer moves the turn, a wrong one keeps it', J(ideas.map((c) => turn[c.id].f)) === J([1, 1, 3, 1, 2]), J(ideas.map((c) => turn[c.id].f)));
  check('no errors', u.errors.length === 0, u.errors.join(' | '));
  await u.ctx.close();
  const again = await open('/maslul/#/practice/go', { store: { 'etz7-state:solo': J({ ...back, cards: { [ideas[1].id]: { ...turn[ideas[1].id], due: NOW.getTime() - 36e5 } } }) } });
  await again.page.waitForSelector('.q-t', { timeout: 8000 }).catch(() => {});
  check('the one that was wrong is asked again in the same words when its day comes', await left(again.page) === '1' && norm(await text(again.page, '.q-t')) === many[1][1], await left(again.page) + ' ' + await text(again.page, '.q-t'));
  await again.ctx.close();
  for (const [name, act] of [['is lost on the way', (x) => x.abort()], ['does not come, on a weak line', () => {}]]) {
    const cut = await open('/maslul/', { store: { 'etz7-state:solo': J(back) } });
    await cut.page.route(/\/apollo-cards\//, act);
    await cut.page.goto(BASE + '/maslul/#/practice/go'); await cut.page.waitForSelector('.q-t', { timeout: 8000 }).catch(() => {});
    const plain = await words(cut.page, 5, () => 'right');
    check('a file that ' + name + ': the practice goes on, with the first question of each idea', J(plain) === J(many.map((l) => l[0])) && await cut.page.locator('.done-s').count() === 1, J(plain));
    check('no errors', cut.errors.length === 0, cut.errors.join(' | '));
    await cut.ctx.close();
  }

  /* Friday and Saturday do not break the days in a row, here as in the in-person system (docs/learning-model.md) */
  const w = JSON.parse(partway({ cards: 'later' })); w.days = { '2026-12-08': 5, '2026-12-09': 5, '2026-12-10': 5 };      /* Tuesday to Thursday */
  const wv = await open('/maslul/#/practice', { store: { 'etz7-state:solo': JSON.stringify(w) } });
  const onDay = async (iso, at, sel) => { await wv.page.clock.setFixedTime(new Date(iso)); await wv.page.goto(BASE + '/maslul/' + at); await wv.page.reload(); await wv.page.waitForSelector(sel, { timeout: 8000 }).catch(() => {}); return norm(await text(wv.page, sel)); };
  const sat = await onDay('2026-12-12T09:00:00Z', '#/practice', 'main.plc'), sun = await onDay('2026-12-13T09:00:00Z', '', 'a.day small'), mon = await onDay('2026-12-14T09:00:00Z', '', 'a.day small'), left1 = await dayOf(wv.page);
  check('Saturday: the practice says that the weekend takes nothing off', /שישי ושבת לא מורידים חלקים/.test(sat), sat);
  check('Sunday: the three days of last week still stand', /רצף של 3 ימים/.test(sun), sun);
  check('Monday, after a Sunday without learning: the run is over, and two of the three parts went', mon.length > 0 && !/רצף/.test(mon) && J(left1) === J({ pic: '1-1', built: 1, waits: 1, goes: 0 }), mon + J(left1));
  await wv.ctx.close();

  const x = await open('/maslul/#/sys/practice');
  await x.page.waitForSelector('main.plc', { timeout: 8000 }).catch(() => {});
  check('the daily practice of the in-person course: the same film, one press away', await x.page.locator('#main a.lnk').evaluateAll((a) => a.some((e) => e.getAttribute('href') === '#/sys/practice/why' || e.getAttribute('href') === '#/practice/why')), await text(x.page, '#main'));
  await x.ctx.close();
}

/* ---------- 7b. the launchers of the daily practice ---------- */
if (on('7b', 'the launchers of the daily practice')) {
  /* The days of practice build launchers, one after the other (PADS and runNow() in app.js, streak.js): four parts and a launch, and the next day the next model.
     What grows is the success: a day that was missed takes two parts off the pad, and what has flown stays */
  const J = JSON.stringify, at = (hm, day = TODAY) => new Date(day + 'T' + hm + ':00+02:00'), back = (from, n) => Array.from({ length: n }, (_, i) => i + from);
  /* somebody who learnt on these days: so many days before that moment. only: how many questions wait */
  const rec = (now, list, cards = 'due', only = 12) => { const r = JSON.parse(partway({ cards })); r.days = Object.fromEntries(list.map((k) => [new Date(now.getTime() + 2 * 36e5 - k * DAY).toISOString().slice(0, 10), 5]));
    if (cards === 'due') Object.keys(r.cards).forEach((id, i) => { if (i >= only) r.cards[id].due = now.getTime() + 6 * DAY; }); return J(r); };
  const go = (path, now, list, cards, only, { store, ...o } = {}) => open('/maslul/' + path, { now, store: { 'etz7-state:solo': rec(now, list, cards, only), 'campus-sync': J({ uid: 'u1' }), ...store }, ...o });

  /* every way it can stand: which launcher, the photograph of its pad, the part of today, the outlines of what goes or went, the number and the lines of the way */
  const EVE = at('20:30'), FRI = at('21:00', '2026-12-18'), none = { part: '', line: '', gone: '' }, WAYS = [
    ['first', 'the first day of all: an empty place, the outline of the first part, and that part over it', NOW, [], 'due', 'היום מקימים את המסגרת', { pic: '1-0', part: '1-1p', line: '1-1o', gone: '', n: 5, built: 0, waits: 1, goes: 0, s: 'wait' }],
    ['learnt', 'a topic was learnt today and its practice still waits: the part is not in its place yet', NOW, back(0, 4), 'due', 'היום עולה המנוע', { pic: '1-3', part: '1-4p', n: 2, built: 3, waits: 1, goes: 0 }],
    ['evening', 'the evening of a day that waits: the two upper parts are the ones that go', EVE, back(1, 3), 'due', 'בחצות יורדים שני חלקים', { pic: '1-3', part: '1-4p', gone: '1-2o,1-3o', n: 2, built: 1, waits: 1, goes: 2, s: 'eve' }],
    ['one', 'the evening of the second day: only one part stands, and only one goes', EVE, back(1, 1), 'due', 'בחצות יורד החלק שבנית', { pic: '1-1', part: '1-2p', gone: '1-1o', n: 4, built: 0, waits: 1, goes: 1, s: 'eve' }],
    ['missed', 'after a day that was missed: two parts went, their outlines are there, and nothing hangs', NOW, back(2, 4), 'due', 'שני חלקים ירדו', { pic: '1-2', part: '', line: '', gone: '1-3o,1-4o', n: 3, built: 2, waits: 1, goes: 0, s: 'lost' }],
    ['days', 'after more days than there are parts: an empty pad, and it says so', NOW, back(8, 3), 'due', '3 חלקים ירדו', { pic: '1-0', part: '', gone: '1-1o,1-2o', n: 5, built: 0, waits: 1, s: 'lost' }],
    ['flown', 'days were missed after a launch: what has flown stays, and the pad of the next one waits', NOW, back(6, 5), 'due', 'היום עולה השלב המרכזי', { pic: '2-0', part: '2-1p', line: '2-1o', gone: '', n: 5, built: 0, waits: 1, s: 'wait' }],
    ['friday', 'the evening of a Friday: nothing goes tonight', FRI, back(1, 3), 'due', 'היום עולה המנוע', { pic: '1-3', part: '1-4p', gone: '', n: 2, built: 3, waits: 1, goes: 0, s: 'wait' }],
    ['free', 'nothing is due: five questions of what was learnt build the day', NOW, back(1, 6), 'later', 'היום מתחברים ארבעת המאיצים', { pic: '2-1', part: '2-2p', n: 4, built: 1, waits: 1 }],
    ['fuel', 'a day of fuel: nothing hangs, and the frost of the full tanks rises along the launcher', NOW, back(1, 8), 'due', 'היום מתדלקים', { pic: '2-3', part: '2-4', line: '2-4o', n: 2, built: 3, waits: 1 }],
    ['launch', 'the day of the launch: the launcher stands whole, and only the launch is left', NOW, back(1, 4), 'due', 'היום משגרים', { ...none, pic: '1-4', n: 1, built: 4, waits: 0, s: 'wait' }],
    ['done', 'a part was built today: it stands in its place, and nothing hangs', NOW, back(0, 3), 'later', 'הצינורות מחוברים', { ...none, pic: '1-3', n: 2, built: 3, waits: 0, s: '' }],
    ['flies', 'the launch was today: the last picture of its film, and no way that is still ahead', NOW, back(0, 5), 'later', '2.5 שניות באוויר', { ...none, pic: '1-5', n: null, built: 0, waits: 0, s: '' }],
    ['again', 'after all seven: the next Starship, and which launch of it this is', NOW, back(1, 36), 'due', 'היום נסגר המאיץ', { pic: '7-1', part: '7-2p', n: 4, built: 1, waits: 1 }]];
  const seen = {};
  for (let k = 0; k < WAYS.length; k += 5) await Promise.all(WAYS.slice(k, k + 5).map(async ([id, name, now, list, cards, h, want]) => {
    const v = await go('#/practice', now, list, cards), p = v.page, ok = await padIs(p, want), says = norm(await text(p, '#main .lead'));
    check(name, ok && norm(await text(p, '#main h1')) === h && await p.locator('#main .btn').count() === 1 && !v.errors.length, J([says, v.errors])); seen[id] = { says, b: [norm(await text(p, '#main .btn')), await href(p, '#main .btn')], more: [norm(await text(p, '#main a.lnk')), await href(p, '#main a.lnk')] };
    if (id === 'evening') {
      check('in the evening it says what goes, what keeps it, and how long is left to the second', /12 שאלות, בערך \d דקות\. זה שומר עליהם, ומוסיף עוד אחד\./.test(says) && norm(await text(p, '.df-c')) === '3:30:00 עד חצות', says);
      await p.clock.setFixedTime(new Date(EVE.getTime() + 61e3)); for (let i = 0; i < 40 && !/3:28:59/.test(await text(p, '.df-c')); i++) await p.waitForTimeout(100);
      check('and the digits run', /3:28:59/.test(await text(p, '.df-c')), await text(p, '.df-c'));
    }
    await v.ctx.close();
  }));
  check('the first day tells what the first launcher was, and in how many practices it flies', /דגם 1 מתוך 7: הרקטה של גודארד, 1926/.test(seen.first.says) && /5 תרגולים לשיגור/.test(seen.first.says) && /הרקטה הראשונה עם דלק נוזלי\. 12 שאלות/.test(seen.first.says), seen.first.says);
  check('a day that was missed: what happened in one sentence, and a button that brings a part back', /יום אחד בלי תרגול\. התרגול של היום מחזיר אחד: 12 שאלות/.test(seen.missed.says) && seen.missed.b[0] === 'להחזיר חלק' && /5 ימים בלי תרגול/.test(seen.days.says), J([seen.missed, seen.days.says]));
  check('a Friday says that the weekend takes nothing off', /שישי ושבת לא מורידים חלקים\./.test(seen.friday.says), seen.friday.says);
  check('nothing is due: the button leads to five questions', J(seen.free.b) === J(['להתחיל', '#/practice/more']), J(seen.free.b));
  check('after a launch: which one it was, what comes tomorrow, and the way to all of them', /^הרקטה של גודארד, 1926/.test(seen.flies.says) && /מחר: המשגר של ספוטניק/.test(seen.flies.says) && J(seen.flies.more) === J(['לכל המשגרים', '#/practice/launchers']), J(seen.flies));
  check('the second flight of Starship is counted', /^סטארשיפ, שיגור מספר 2/.test(seen.again.says), seen.again.says);

  /* what stands open goes on with the hours: the window on the home, and the words of the practice */
  const e = await go('#/', NOW, back(1, 3)), q = e.page, hour = async (d) => { await q.clock.setFixedTime(d); await q.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await q.waitForTimeout(200); };
  await hour(at('15:00')); const day = norm(await text(q, 'a.day small')); await hour(EVE);
  check('the home stood open since the morning: in the evening the window of the practice says how long is left, and its ring shows what goes', day === '12 שאלות, רצף של 3 ימים' && norm(await text(q, 'a.day small')) === 'עוד 3 שעות עד חצות, רצף של 3 ימים' && J(await dayOf(q)) === J({ pic: '1-3', built: 1, waits: 1, goes: 2 }), J([day, await text(q, 'a.day small'), await dayOf(q)]));
  await hour(NOW); await q.evaluate(() => { location.hash = '#/practice'; }); await padIs(q, { pic: '1-3', s: 'wait' }); const h0 = norm(await text(q, '#main h1')); await hour(EVE); await q.waitForFunction(() => document.querySelector('main.plc[data-eve]'), null, { timeout: 5000 }).catch(() => {});
  check('and so does the practice: in the evening its words change by themselves', h0 === 'היום עולה המנוע' && norm(await text(q, '#main h1')) === 'בחצות יורדים שני חלקים' && await padIs(q, { goes: 2, s: 'eve' }), J([h0, await text(q, '#main h1')]));
  check('the hours: no errors', !e.errors.length, e.errors.join(' | ')); await e.ctx.close();

  /* all the launchers: those that flew are lit, the one on the pad as far as it is built, and every one of them can be asked about. With the keys too */
  const lit = (p) => p.evaluate(() => [...document.querySelectorAll('.fl-l')].map((l) => (l.classList.contains('on') ? 1 : 0)).join(''));
  const crossed = (p) => p.evaluate(() => {      /* words that stand on one another */
    const l = [], t = document.createTreeWalker(APP(), NodeFilter.SHOW_TEXT); function APP() { return document.getElementById('app'); }
    while (t.nextNode()) { const e = t.currentNode.parentElement, r = document.createRange(); if (!t.currentNode.data.trim() || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue; r.selectNodeContents(t.currentNode); const b = r.getBoundingClientRect(); if (b.width > 2) l.push([t.currentNode.data, b]); }
    const o = [innerWidth + 'x' + innerHeight + ': ' + l.length].filter(() => l.length < 12 || !l.some((x) => x[0] === 'הדמיה')); l.forEach(([a, A], i) => l.slice(i + 1).forEach(([b, B]) => { if (Math.min(A.right, B.right) - Math.max(A.left, B.left) > 1 && Math.min(A.bottom, B.bottom) - Math.max(A.top, B.top) > 1) o.push(innerWidth + 'x' + innerHeight + ': ' + a + ' / ' + b); })); return o;
  });
  for (const width of [1440, 390]) {
    const v = await go('#/practice', NOW, back(1, 12), 'due', 12, { width }), p = v.page, w = width + ', '; await padIs(p, { pic: '3-2' });
    await p.click('.df-e'); await p.waitForSelector('.fl-i.on', { timeout: 8000 }).catch(() => {});
    const box = await p.evaluate(() => { const W = innerWidth, l = [...document.querySelectorAll('.fl-b')].map((b) => b.getBoundingClientRect()), say = document.querySelector('.fl-w').getBoundingClientRect(); return { n: l.length, in: l.every((b) => b.left >= -1 && b.right <= W + 1 && b.top >= 0 && b.bottom <= innerHeight), under: say.top - Math.max(...l.map((b) => b.bottom)), side: document.documentElement.scrollWidth - W, more: document.documentElement.scrollHeight - innerHeight }; });
    check(w + 'the round window at the end of the way opens all seven, side by side: two are lit, and the third as far as it is built', new URL(p.url()).hash === '#/practice/launchers' && await lit(p) === '1110000' && box.n === 7 && box.in && box.side <= 0 && box.more <= 0 && (width > 760 || box.under >= 0) && await href(p, '.ptop a.back') === '#/practice', J([await lit(p), box]));
    const on = []; for (const [W, H] of width > 760 ? [[1920, 1080], [1440, 810], [1295, 600], [1024, 768], [1440, 900]] : [[390, 660], [360, 640], [390, 844]]) {
      await p.setViewportSize({ width: W, height: H }); await p.waitForTimeout(250);
      on.push(...await crossed(p));
    }
    check(w + 'it says that the pictures are a visualisation, and no word stands on another, in any window', !on.length, J(on));
    check(w + 'its words: how many flew, and what stands on the pad', norm(await text(p, '.fl-w .df-h')) === '2 מתוך 7 כבר טסו' && norm(await text(p, '.fl-w h1')) === 'על הכן: ווסטוק, 1961' && await href(p, '.fl-w .btn') === '#/practice', await text(p, '.fl-w'));
    await p.focus('.fl-b[data-k="7"]'); await p.keyboard.press('Enter');
    check(w + 'one that is still ahead: what it was the first to do, and in how many practices it comes', norm(await text(p, '.fl-w h1')) === 'סטארשיפ' && /הגבוה והחזק ביותר שנבנה\. עולה לכן בעוד 18 תרגולים\./.test(await text(p, '.fl-w')) && await p.getAttribute('.fl-b[data-k="7"]', 'aria-pressed') === 'true' && await p.evaluate(() => document.activeElement.dataset.k) === '7', await text(p, '.fl-w'));
    await p.click('.fl-b[data-k="1"]');
    check(w + 'one that flew: what happened, and its launch once more', norm(await text(p, '.fl-w h1')) === '2.5 שניות באוויר' && norm(await text(p, '.fl-w .btn')) === 'לראות את השיגור', await text(p, '.fl-w'));
    await p.click('[data-fly]'); const film = await p.waitForFunction(() => { const f = document.querySelector('.fl-f.on video.on'); return f && f.currentTime > 0; }, null, { timeout: 8000 }).then(() => true, () => false);
    await p.keyboard.press('Escape'); await p.waitForSelector('.fl-f', { state: 'detached', timeout: 4000 }).catch(() => {});
    check(w + 'the launch fills the screen, a key passes it, and the reader is where they were', film && !(await p.locator('.fl-f').count()) && await p.evaluate(() => document.activeElement.hasAttribute('data-fly')) && !v.errors.length, J([film, v.errors]));
    await v.ctx.close();
  }
  /* A low window, and a phone that lies on its side: the words about each of the seven stand between the bar and the years, beside the tall ones, and the tallest is
     seen whole (it begins at .16 of the picture, and Saturn 5 ends at .605 of it) */
  await Promise.all([[844, 340, 47, 12], [740, 360, 0, 37], [667, 331, 0, 12], [693, 320, 38, 37], [1295, 520, 0, 37]].map(async ([width, height, side, n]) => {
    const v = await go('#/practice/launchers', NOW, back(1, n), 'due', 12, { width, height, ...(side ? { touch: true, safe: { right: side, bottom: 21, left: side } } : {}) }), p = v.page, bad = [];
    await p.waitForSelector('.fl-i.on', { timeout: 8000 }).catch(() => {});
    for (let k = 1; k < 8; k++) {
      await p.evaluate((k) => document.querySelector('.fl-b[data-k="' + k + '"]').click(), k);
      const m = await p.evaluate(() => {
        const r = (e) => e.getBoundingClientRect(), w = r(document.querySelector('.fl-w')), b = r(document.querySelector('.fl-w .btn')), i = r(document.querySelector('.fl-i')), y = [...document.querySelectorAll('.fl-b b')].map(r).filter((x) => x.width);
        return { bar: Math.round(w.top - r(document.querySelector('.ptop')).bottom), years: Math.round(Math.min(...y.filter((x) => x.right > w.left && x.left < w.right).map((x) => x.top)) - Math.max(w.bottom, b.bottom)), beside: Math.round(w.left - i.left - 0.605 * i.width), tall: Math.round(i.left + 0.16 * i.width), n: y.length, from: Math.round(Math.min(...y.map((x) => x.left), w.left)), to: Math.round(innerWidth - Math.max(...y.map((x) => x.right), w.right)) };
      }), on = await crossed(p);
      if (m.bar < 0 || m.years < 0 || m.beside < 0 || m.tall < 0 || m.n !== 7 || Math.min(m.from, m.to) < side || on.length) bad.push(k + ': ' + J([m, on]));
    }
    check(width + 'x' + height + ': the words about each of the seven stand under the bar and over the years, and nothing stands on them', !bad.length && !v.errors.length, J([bad, v.errors])); await v.ctx.close();
  }));
  const nw = await open('/maslul/#/practice/launchers', { note: LEARNER }); await nw.page.waitForSelector('.fl-i.on', { timeout: 8000 }).catch(() => {});
  check('before the first practice: the seven wait in the dark, and it says how it works', await lit(nw.page) === '0000000' && norm(await text(nw.page, '.fl-w h1')) === 'מגודארד ועד סטארשיפ' && /ביום החמישי המשגר טס, והדגם הבא עולה לכן/.test(await text(nw.page, '.fl-w')) && !nw.errors.length, await text(nw.page, '.fl-w')); await nw.ctx.close();

  /* on a phone the photograph goes up and down behind the words, so that the place of the part of today is seen whole: under the bar and over the first word */
  for (const [width, height, scheme] of [[390, 844], [390, 660], [360, 640], [390, 660, 'light']]) await Promise.all([[0, 1], [7, 2], [13, 3], [18, 4], [26, 6], [32, 7]].map(async ([n, m]) => {
    const v = await go('#/practice', NOW, back(1, n), 'due', 12, { width, height, store: scheme ? { 'campus:look': J({ m: 'light' }) } : {} }), p = v.page; await p.waitForSelector('#bg .dp-o.on', { state: 'attached', timeout: 8000 }).catch(() => {}); await p.waitForTimeout(300);
    /* the picture of an outline has a margin of 32 of the 1440 lines of the photograph round it */
    const b = await p.evaluate(() => { const o = document.querySelector('#bg .dp-o.on').getBoundingClientRect(), d = document.querySelector('#bg .dp').getBoundingClientRect().height * 32 / 1440, t = document.querySelector('.lead .df-h').getBoundingClientRect(); return { t: Math.round(o.top + d), b: Math.round(o.bottom - d), say: Math.round(t.top), more: document.documentElement.scrollHeight - innerHeight }; });
    check(width + 'x' + height + (scheme ? ', light' : '') + ', model ' + m + ': the place of the part of today is seen whole, and the screen does not scroll', b.t >= 0 && b.b <= b.say + 3 && b.more <= 0, J(b)); await v.ctx.close();
  }));

  /* a tablet that stands, in the light mode: only a part of the round window is seen there, and the launcher stands in the middle of that part */
  await Promise.all([[820, 1180, 7, 2], [768, 1024, 32, 7], [1024, 768, 18, 4]].map(async ([width, height, n, m]) => {
    const v = await go('#/practice', NOW, back(1, n), 'due', 12, { width, height, store: { 'campus:look': J({ m: 'light' }) } }), p = v.page; await p.waitForSelector('#bg .dp-o.on', { state: 'attached', timeout: 8000 }).catch(() => {}); await p.waitForTimeout(300);
    const b = await p.evaluate(() => { const e = document.querySelector('#bg .dp-o.on'), g = e.closest('#bg>*'), o = e.getBoundingClientRect(), z = g.getBoundingClientRect(), c = /circle\(([\d.]+)px at ([\d.-]+)px ([\d.-]+)px\)/.exec(getComputedStyle(g).clipPath), x = o.left + o.width / 2, y = o.top + o.height / 2; return c && { x: Math.round(x), from: Math.max(0, Math.round(z.left + +c[2] - +c[1])), to: Math.round(z.left + +c[2] + +c[1]), far: +(Math.hypot(x - z.left - c[2], y - z.top - c[3]) / c[1]).toFixed(2) }; });
    check(width + 'x' + height + ', light, model ' + m + ': the launcher stands in the middle of what is seen of the round window', !!b && Math.abs(b.x - (b.from + b.to) / 2) < (b.to - b.from) * 0.22 && b.far < 0.95 && !v.errors.length, J([b, v.errors])); await v.ctx.close();
  }));

  /* and over a question it gives its room to the answers, as much as they need, so that the last one is not cut; 44 is the least of it. The questions after a long
     one begin where it did, and a bar of the browser that goes away while the answer is read moves nothing */
  await Promise.all([[390, 664], [390, 664, 'light'], [360, 640]].map(async ([width, height, scheme]) => {
    const v = await go('#/practice/go', NOW, back(1, 3), 'due', 12, { width, height, store: scheme ? { 'campus:look': J({ m: 'light' }) } : {} }), p = v.page, bad = [], was = { strip: 1e3, at: 1e3 }; let least = 1e3;
    await p.waitForSelector('.q-t', { timeout: 8000 }).catch(() => {});
    for (let k = 1; k <= 12; k++) {
      const m = await p.evaluate(() => { const b = (q) => [...document.querySelectorAll(q)].pop().getBoundingClientRect(); return { over: Math.round(b('.opt,.numin').bottom - b('.pfoot').top), strip: Math.round(b('.trip').height), at: Math.round(b('.kick').top) }; });
      if (m.over > 1 && m.strip > 44) bad.push('question ' + k + ' is cut: ' + J(m)); else if (k > 1 && m.strip < was.strip && m.strip > 44 && m.over < -2) bad.push('question ' + k + ' took more than it needs: ' + J(m)); else if (m.at > was.at) bad.push('question ' + k + ' begins lower: ' + J([was, m]));
      Object.assign(was, m); least = Math.min(least, m.strip);
      await answer(p, ASKED, 'right');
      if (k < 3) { const r = await p.evaluate(() => { const h = () => document.querySelector('.trip').offsetHeight, a = h(); window.dispatchEvent(new Event('resize')); return [a, h()]; }); if (r[0] !== r[1]) bad.push('question ' + k + ', answered, moved with the window: ' + J(r)); }
      await next(p);
    }
    check(width + 'x' + height + (scheme ? ', light' : '') + ': all the answers of a question are seen at once, under what is left of the launcher', !bad.length && least < 120 && !v.errors.length, J([least, bad, v.errors])); await v.ctx.close();
  }));

  /* a round with motion: the part comes down with every answer, docks at the end while the words make place, and the number changes there */
  const MOVES = { motion: 'no-preference' }, played = (p) => p.evaluate(() => { const v = document.querySelector('#bg .df video.on'), P = document.querySelector('.player,.plc'); return v ? { t: v.currentTime, film: v.closest('.df').classList.contains('film'), hush: P.classList.contains('hush'), end: !!document.querySelector('.done-s') } : null; });
  const starts = async (p, ms = 6000) => { for (let k = 0; k < ms / 40; k++) { const x = await played(p); if (x && x.film && x.t > 0) return x; await p.waitForTimeout(40); } return null; };
  const round = async (p, n) => { for (let k = 0; k < n; k++) { const x = await answer(p, ASKED, 'right'); if (!x.found) return false; await next(p); } return true; };
  const f = await go('#/practice/go', NOW, back(1, 3), 'due', 2, MOVES), fp = f.page;
  await padIs(fp, { pic: '1-3', part: '1-4p', s: 'round' }); await round(fp, 2);
  const a = await fp.waitForFunction(() => { const d = document.querySelector('#bg .df[data-s="dock"]'); return d && { hush: !!document.querySelector('.player.hush'), end: !!document.querySelector('.done-s') }; }, null, { timeout: 6000 }).then((h) => h.jsonValue(), () => null);
  check('the last answer: the part goes into its place, and the words are not there meanwhile', !!a && a.hush && !a.end, J(a));
  await fp.waitForSelector('.done-s', { timeout: 8000 }).catch(() => {});
  check('it stands at the photograph of the new day, and there the number goes from 2 to 1', await padIs(fp, { pic: '1-4', part: '', n: 1, built: 4, waits: 0, s: '' }) && norm(await text(fp, '.done-s h1')) === 'המנוע במקום' && await fp.locator('.df-n .was').count() === 1 && !(await fp.locator('.hush,[data-hold]').count()), await text(fp, '.done-s'));
  await fp.goto(BASE + '/maslul/#/practice'); await fp.waitForSelector('main.plc h1'); await fp.waitForTimeout(700);
  check('and it is shown once: the practice stands at the new day, and nothing moves', !(await fp.locator('.hush, .df-n .was, #bg video').count()) && await padIs(fp, { pic: '1-4', n: 1, s: '' }) && !f.errors.length, f.errors.join(' | ')); await f.ctx.close();

  /* the fifth day: the launch. Starship has two films, the launch and the booster that comes back, and a press passes one of them */
  const t = await go('#/practice/go', NOW, back(1, 34), 'due', 1, MOVES), tp = t.page; await padIs(tp, { pic: '7-4', s: 'round' }); for (let k = 0; k < 60 && t.asked.filter((u) => /\.mp4$/.test(u)).length < 2; k++) await tp.waitForTimeout(50);
  const films = t.asked.filter((u) => /\.mp4$/.test(u)).map((u) => u.replace(/^.*\/w\//, '')); await round(tp, 1);
  const one = await starts(tp), src = () => tp.evaluate(() => { const v = document.querySelector('#bg .df video.on'); return v ? v.src : ''; }), s1 = await src(); await tp.mouse.click(600, 300);
  for (let k = 0; k < 100 && (await src()) === s1; k++) await tp.waitForTimeout(40); const two = await played(tp), s2 = await src(); await tp.mouse.click(600, 300); await tp.waitForSelector('.done-s', { timeout: 1500 }).catch(() => {});
  check('the day of the launch: its films are here before the last answer, the words make place, a press passes one of them, and another the next one', J(films) === J(['7.mp4', '7b.mp4']) && !!one && one.hush && !one.end && !!two && two.hush && !two.end && s1 !== s2 && norm(await text(tp, '.done-s h1')) === 'המאיץ חזר הביתה' && await padIs(tp, { pic: '7-5', n: null }) && !t.errors.length, J([films, one, two, await text(tp, '.done-s'), t.errors])); await t.ctx.close();

  /* the part that hangs over the launcher sways: on a sharp screen the photograph under it stays in its place, up to the edge of the window */
  const h2 = await go('#/practice', NOW, back(1, 22), 'due', 12, { ...MOVES, width: 1440, height: 810, dpr: 2 }), hp = h2.page; await padIs(hp, { pic: '5-2', part: '5-3p', s: 'wait' }); await hp.waitForFunction(() => document.getAnimations().some((x) => x.animationName === 'fx-sway' && x.currentTime > 1600), null, { timeout: 8000 }).catch(() => {});
  const rim = await hp.evaluate(async (src) => { const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode(); const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = im.width; c.height = 1; x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, im.width, 1).data; return Array.from({ length: im.width }, (_, i) => d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]); }, (await hp.screenshot({ type: 'png', clip: { x: 0, y: 486, width: 12, height: 2 } })).toString('base64'));
  check('a part that sways does not push the photograph to the side', rim.length === 24 && rim.every((n) => Math.abs(n - rim[23]) < 60) && rim[23] > 300 && await hp.evaluate(() => document.getAnimations().some((x) => x.animationName === 'fx-sway')), J(rim)); await h2.ctx.close();

  /* a part that was built somewhere else goes into its place here once; so does what a missed day took; a film that does not come leaves the day with its photograph */
  await Promise.all([(async () => {
    const v = await go('#/practice', NOW, back(0, 3), 'later', 0, MOVES), p = v.page, x = await p.waitForSelector('#bg .df[data-s="dock"]', { timeout: 6000 }).then(() => true, () => false);
    const now = await padIs(p, { pic: '1-3', n: 2, built: 3, s: '' }); await p.waitForFunction(() => !document.querySelector('.hush'), null, { timeout: 5000 }).catch(() => {}); await p.reload(); await p.waitForSelector('main.plc h1'); await p.waitForTimeout(900);
    check('a day that was built on another device: its part goes into its place here too, once', x && now && !(await p.locator('.hush, .df-n .was, #bg .df[data-s="dock"]').count()) && !v.errors.length, J([x, now, v.errors])); await v.ctx.close();
  })(), (async () => {
    const v = await go('#/practice', NOW, back(2, 4), 'due', 12, { ...MOVES, store: { 'campus-pad': J({ a: 'u1', t: 4 }) } }), p = v.page;
    await p.evaluate(() => { const l = window.__pics = []; (function f() { const e = document.querySelector('#bg .df.on'), x = e && e._src.replace(/^.*\/|\.webp$/g, ''); if (x && x !== l[l.length - 1]) l.push(x); if (document.querySelector('.df-n.up .was')) window.__up = 1; requestAnimationFrame(f); })(); });      /* asked in the page itself: one of them stands there for less than a second */
    const down = await padIs(p, { pic: '1-2', n: 3, built: 2, gone: '1-3o,1-4o', s: 'lost' }), [pics, up] = await p.evaluate(() => [window.__pics, window.__up]);
    check('a day that was missed since the last visit: the parts go one after the other, and the number goes up from 1 to 3', J(pics) === J(['1-4', '1-3', '1-2']) && down && up === 1, J([pics, up]));
    await p.reload(); await p.waitForSelector('main.plc h1'); await p.waitForTimeout(900); check('and it is not shown again', !(await p.locator('.df-n .was').count()) && await padIs(p, { pic: '1-2', s: 'lost' }) && !v.errors.length, J(v.errors)); await v.ctx.close();
  })(), (async () => {
    const v = await go('#/', NOW, back(1, 4), 'due', 1, MOVES), p = v.page; await p.route(/\.mp4$/, (r) => r.abort()); await p.evaluate(() => { location.hash = '#/practice/go'; }); await padIs(p, { pic: '1-4', s: 'round' });
    await round(p, 1); await p.waitForSelector('.done-s', { timeout: 6000 }).catch(() => {});
    check('a film that does not come: the day ends with its photograph and its words', await padIs(p, { pic: '1-5', n: null, s: '' }) && norm(await text(p, '.done-s h1')) === '2.5 שניות באוויר' && !(await p.locator('.hush').count()) && !v.errors.length, J(v.errors)); await v.ctx.close();
  })()]);
}

/* ---------- 8. dark, until the learner picks otherwise ---------- */
if (on('8', 'dark until picked')) {
  /* the campus stands on photographs of space, so it is dark on every device; whoever wants it light says so (5f) */
  for (const [name, o] of [['a device set to light', { scheme: 'light' }], ['a device set to dark', { scheme: 'dark' }], ['a choice of day left from before', { scheme: 'light', store: { 'campus:theme': 'light' } }]]) {
    const v = await open('/maslul/', o);
    const s = await v.page.evaluate(() => [document.documentElement.getAttribute('data-theme'), getComputedStyle(document.body).backgroundColor, getComputedStyle(document.body).fontFamily, getComputedStyle(document.documentElement).colorScheme]);
    check(name + ': the campus is dark, on the ground of the new design', s[0] === 'dark' && s[1] === 'rgb(2, 4, 11)' && s[3] === 'dark', s.join(' '));
    check(name + ': Rubik, from the site', /Rubik/.test(s[2]) && await v.page.evaluate(() => document.fonts.check('700 20px Rubik')), s[2]);
    check(name + ': no switch for day and night', !(await v.page.locator('#themeBtn, [data-theme-set]').count()));
    await v.ctx.close();
  }
}

/* ---------- 8b. the look: colours, sky and font that each learner picks (settings). How a topic is read, and the light mode: 5f ---------- */
/* The words of the screen that is open, against the very pixels behind them: the words are drawn, the screen is photographed
   without them, and each is measured (WCAG: 4.5, large words 3). The ones that are too faint. */
async function faint(page) {
  const words = await page.evaluate(() => {
    const out = [], w = document.createTreeWalker(document.getElementById('app'), NodeFilter.SHOW_TEXT);
    for (let t = w.nextNode(); t; t = w.nextNode()) {
      const e = t.parentElement, c = getComputedStyle(e), size = parseFloat(c.fontSize);
      if (!t.data.trim() || !e.checkVisibility() || !e.getClientRects().length || c.visibility !== 'visible' || e.closest('.sr,.skip,[hidden],svg,[disabled]')) continue;
      let op = 1, own = false; for (let x = e; x; x = x.parentElement) { const y = getComputedStyle(x); op *= +y.opacity; own = own || /^rect\(0/.test(y.clip); }
      if (own || op < 0.02) continue;                                          /* a word for a screen reader alone, or one that is not there: in the light mode the chapters far along the rim of the window fade out */
      const g = document.createRange(); g.selectNodeContents(t);
      for (const r of g.getClientRects()) {
        if (r.width < 5 || r.top < 0 || r.bottom > innerHeight || r.left < 0 || r.right > innerWidth) continue;
        const at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        if (at && (at === e || e.contains(at) || at.contains(e))) out.push({ s: t.data.trim().slice(0, 40), x: r.left, y: r.top, w: r.width, h: r.height, c: c.color, op, need: size >= 24 || (size >= 18.6 && +c.fontWeight >= 700) ? 3 : 4.5 });
      }
    }
    return out;
  });
  const off = await page.addStyleTag({ content: '*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;transition:none!important}' });
  const png = (await page.screenshot({ type: 'png', scale: 'css' })).toString('base64');
  await off.evaluate((x) => x.remove());
  return page.evaluate(async ([src, words]) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode();
    const cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height;
    const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
    const one = document.createElement('canvas').getContext('2d'); one.canvas.width = one.canvas.height = 1;
    const rgb = (c) => { one.clearRect(0, 0, 1, 1); one.fillStyle = c; one.fillRect(0, 0, 1, 1); const d = one.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; };
    const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }, L = (r, a, b) => 0.2126 * lin(r) + 0.7152 * lin(a) + 0.0722 * lin(b), out = [];
    for (const w of words) {
      const d = g.getImageData(Math.floor(w.x), Math.floor(w.y), Math.max(1, Math.ceil(w.w)), Math.max(1, Math.ceil(w.h))).data, k = rgb(w.c), a = k[3] * w.op, cr = [];
      for (let i = 0; i < d.length; i += 12) { const l1 = L(...[0, 1, 2].map((j) => k[j] * a + d[i + j] * (1 - a))), l2 = L(d[i], d[i + 1], d[i + 2]); cr.push((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)); }
      cr.sort((p, q) => p - q);
      const v = cr[Math.floor(cr.length * 0.1)]; if (v < w.need) out.push(v.toFixed(1) + ' "' + w.s + '"');                 /* the tenth of it that is hardest to read */
    }
    return out;
  }, [png, words]);
}
if (on('8b', 'the look')) {
  const J = JSON.stringify;
  const root = (q) => q.evaluate(() => { const r = document.documentElement, c = getComputedStyle(r); return { look: r.getAttribute('data-look'), font: r.getAttribute('data-font'), sky: r.getAttribute('data-sky'), pri: c.getPropertyValue('--m-pri').trim(),
    bg: getComputedStyle(document.body).backgroundColor, face: getComputedStyle(document.body).fontFamily.split(',')[0].replace(/"/g, ''), bar: document.querySelector('meta[name="theme-color"]').content, kept: localStorage.getItem('campus:look') }; });
  const { looks: LOOKS, skies: SKIES } = JSON.parse(await readFile(join(here, 'engine/looks.json'), 'utf8')), green = LOOKS.find((l) => l.id === 'green'), FONTS = { rubik: 'Rubik', book: 'Frank Ruhl Libre', plex: 'IBM Plex Sans Hebrew', fredoka: 'Fredoka', hand: 'Playpen Sans Hebrew' };
  /* the photograph that fills the screen now: its file, once it is alone there */
  const behind = (q) => q.evaluate(() => { const i = [...document.querySelectorAll('#bg>img.on')].pop(), b = document.getElementById('bg'); return i && b.classList.contains('on') ? (i.getAttribute('src').match(/([\w-]+)\.webp/) || [])[1] : ''; });
  const shows = (q, src) => q.waitForFunction((n) => { const i = [...document.querySelectorAll('#bg>img.on')].pop(); return n ? !!i && i.getAttribute('src').includes('/' + n + '.webp') && i.naturalWidth > 0 : !i; }, src, { timeout: 5000 }).then(() => true, () => false);
  const v = await open('/maslul/#/settings', { scheme: 'light' }), p = v.page;
  const a = await root(p);
  check('nobody picked: the campus as it is, and nothing is kept', !a.look && !a.font && !a.sky && a.kept === null && a.face === 'Rubik', J(a));
  check('the settings: everything about the look is behind one row', await p.locator('main a.set-go[href="#/settings/look"]').count() === 1 && await p.locator('main [data-pick]').count() === 0 && /^עיצוב המערכת/.test((await p.locator('main a.set-go').innerText()).trim()));
  await p.click('main a.set-go'); await p.waitForSelector('main.lks');
  const names = (k, w) => p.locator(`main [data-pick^="${k}:"]`).evaluateAll((b, how) => b.map((x) => [x.getAttribute('data-pick').slice(2), how ? x.innerText.trim() : x.getAttribute('aria-label')]), !!w);
  check('there: every set of colours has its name, the campus\' own first and marked', J(await names('c')) === J([['campus', 'כחול קמפוס']].concat(LOOKS.map((l) => [l.id, l.n]))) && await p.locator('[data-pick="c:campus"]').getAttribute('aria-pressed') === 'true', J(await names('c')));
  check('every background by its name, and first the photographs of the courses', J(await names('b', true)) === J([['none', 'צילומי הקורסים']].concat(SKIES.map((x) => [x.id, x.n]))), J(await names('b', true)));
  check('each sample is in its own colours', new Set(await p.locator('main .lk-s .a').evaluateAll((e) => e.map((x) => getComputedStyle(x).backgroundColor))).size === LOOKS.length + 1);
  check('one of each kind is marked, and the picture of a course is not a thing to pick', J(await p.locator('main [data-pick][aria-pressed="true"]').evaluateAll((e) => e.map((x) => x.getAttribute('data-pick')).sort())) === J(['b:none', 'c:campus', 'f:rubik', 'm:dark', 'r:page']) && await p.locator('main [data-pick^="p:"]').count() === 0);
  await p.evaluate(() => { window.__h1 = document.querySelector('#main h1'); });
  await p.click('[data-pick="c:green"]');
  const b = await root(p);
  check('a press on a look: the colours change at once, the browser\'s bar with them', b.look === 'green' && b.pri === green.set.pri && b.bar === green.set.bg && b.bg !== a.bg, J(b));
  check('the screen itself is not drawn again', await p.evaluate(() => window.__h1 === document.querySelector('#main h1')));
  check('it is kept as one JSON value, the kind the account sync carries', JSON.parse(b.kept).c === 'green', b.kept);
  check('the mark moves to the look that was picked, and its name stands beside the heading', await p.locator('[data-pick^="c:"][aria-pressed="true"]').evaluateAll((e) => e.map((x) => x.getAttribute('data-pick')).join()) === 'c:green' && await p.locator('[data-picked="c"]').innerText() === green.n);
  /* the fonts: each one comes from the site's own files, and none looks like another one (what was offered before was four that nobody could tell apart) */
  const wide = new Map();
  for (const [id, face] of Object.entries(FONTS).reverse()) {
    await p.click(`[data-pick="f:${id}"]`);
    const c = await root(p), w = await p.evaluate(async (f) => { const got = await document.fonts.load('400 20px "' + f + '"', 'א'), g = document.createElement('canvas').getContext('2d'); g.font = '400 100px "' + f + '"'; return [got.length, ...['לוחות השמש', 'כמה שטח צריך', 'אבגדה'].map((s) => Math.round(g.measureText(s).width))]; }, face);
    check(`the font "${id}": on the whole site, from the site's own files`, (c.font || 'rubik') === id && c.face === face && c.look === 'green' && w[0] > 0, J([c, w])); wide.set(id, w.slice(1));
  }
  const near = [...wide].flatMap(([x, m], i) => [...wide].slice(i + 1).filter(([, n]) => m.every((q, k) => Math.abs(q - n[k]) < 3)).map(([y]) => x + ' = ' + y));
  check('and each is really different from the others', !near.length, near.join(' | '));
  await p.click('[data-pick="f:book"]');
  await p.goto(BASE + '/maslul/#/'); await p.reload({ waitUntil: 'commit' });
  await p.waitForFunction(() => document.body);
  check('the next visit opens in the look, before anything is drawn', await p.evaluate(() => [document.documentElement.getAttribute('data-look'), document.documentElement.getAttribute('data-font')].join()) === 'green,book');
  await p.waitForSelector('#bar .brand', { timeout: 5000 }).catch(() => {});
  check('the logo is the same for everybody, whatever colours were picked', await p.evaluate(() => { const l = document.querySelector('#bar .brand .logo-word'), c = l && l.querySelector('circle'); return !!l && l.getAttribute('aria-label') === 'קמפוס חלל' && l.getBoundingClientRect().height > 24 && getComputedStyle(c).fill === 'rgb(255, 178, 26)'; }));
  await p.evaluate(() => { localStorage.setItem('campus:look', JSON.stringify({ c: 'pink' })); location.hash = '#/me'; });
  await p.waitForFunction(() => document.documentElement.getAttribute('data-look') === 'pink', null, { timeout: 3000 }).catch(() => {});
  const e = await root(p);
  check('a look that arrives from another device shows on the next change of screen', e.look === 'pink' && !e.font, J(e));
  await p.evaluate(() => { location.hash = '#/settings/look'; }); await p.waitForSelector('[data-pick-any]');
  await p.click('[data-pick-any]');
  const any = JSON.parse((await root(p)).kept), its = SKIES.find((x) => x.id === any.b);
  check('"surprise": another background with its colours, and the font stays', !!its && any.c === its.c && any.f === 'rubik', J(any));
  check('and it shows', its && await shows(p, its.id) && (await root(p)).sky === its.id);
  /* the backgrounds: a press on each fills the screen with its photograph at once, and brings the colours that go with it */
  await p.click('[data-pick="b:none"]'); await shows(p, 'hubble');
  const own = await root(p), plain = await behind(p);
  check('and back to the campus as it was, in one press', own.look === null && own.sky === null && own.bg === 'rgb(2, 4, 11)' && !SKIES.some((x) => x.id === plain), J([own, plain]));
  for (const x of SKIES) {
    await p.click(`[data-pick="b:${x.id}"]`);
    const on1 = await shows(p, x.id), k = JSON.parse((await root(p)).kept);
    check(`the background "${x.n}": its photograph, its colours, and it is marked`, on1 && k.c === x.c && k.b === x.id &&
      J(await p.locator('main [data-pick][aria-pressed="true"]').evaluateAll((l) => l.map((o) => o.getAttribute('data-pick')).sort())) === J(['b:' + x.id, 'c:' + x.c, 'f:rubik', 'm:dark', 'r:page']), J([on1, k]));
  }
  await p.click('[data-pick="b:mars"]'); await shows(p, 'mars'); await p.click('[data-pick="c:navy"]');
  check('colours alone: the background stays', JSON.parse((await root(p)).kept).b === 'mars' && await behind(p) === 'mars' && (await root(p)).look === 'navy');
  await p.click('[data-pick="b:mars"]');
  check('and another press on the background brings its colours back', (await root(p)).look === 'mars');
  /* every place that is not about one course has it; a course, a topic and the daily practice keep pictures of their own */
  const has = [], keeps = [];
  for (const h of ['#/', '#/settings', '#/in-person', '#/contact', '#/courses']) { await p.evaluate((x) => { location.hash = x; }, h); if (!await shows(p, 'mars')) has.push(h + ' ' + await behind(p)); }
  for (const h of ['#/course/apollo', '#/practice']) { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(900); if (await behind(p) === 'mars') keeps.push(h); }
  check('it is seen on the home, in the settings and on every screen that has no picture of its own', !has.length, has.join(' | '));
  check('a course and the daily practice keep their own pictures', !keeps.length, keeps.join(' | '));
  check('no errors, nothing from outside', !v.errors.length && !v.outside.length, v.errors.concat(v.outside).join(' | '));
  await v.ctx.close();
  /* the words stand on photographs, also on those a learner picked: every one of them can be read, whatever is behind it (a photograph full of light, and one full of small stars) */
  for (const width of [1280, 390]) for (const look of [null, { c: 'mint', b: 'jupiter', f: 'book' }, { c: 'sky', b: 'nebula', f: 'hand' }, { m: 'light' }, { m: 'light', c: 'mint', b: 'jupiter' }]) {
    const o = await open('/maslul/', { width, store: { ...(look ? { 'campus:look': J(look) } : {}), 'etz7-state:solo': partway() } }), q = o.page, lost = [], n = width + (look && look.m ? ', in the light mode' : '') + (look && look.b ? ', on "' + SKIES.find((x) => x.id === look.b).n + '"' : '');
    if (look && look.b) check(`${n}: it is there from the first moment, in the shape of the screen`, await shows(q, look.b + (width > 800 ? '' : '-t')), await behind(q));
    for (const h of ['#/', '#/settings', '#/settings/look', '#/in-person', '#/contact'].concat(look && look.b === 'nebula' ? [] : ['#/course/apollo', '#/courses', '#/practice', '#/me'])) {
      await q.evaluate((x) => { location.hash = x; }, h); await q.waitForTimeout(900);
      for (const x of await faint(q)) lost.push(h + ' ' + x);
      if (h === '#/courses' && look && look.m && look.b) check(`${n}: all the courses are round windows, and no other window stands behind them`, !await behind(q), await behind(q));
    }
    check(`${n}: every word can be read against what is behind it`, !lost.length, lost.length + ': ' + lost.slice(0, 6).join(' | '));
    if (look && look.b === 'jupiter') {
      await q.evaluate((x) => { location.hash = x; }, '#/lesson/' + ch1.id + '/open'); await inLesson(q);
      check(`${n}: a lesson has its own photographs`, await q.locator('.les-bg img').count() >= 1 && await q.locator('.les-bg img[src*="media/sky"]').count() === 0);
    }
    await o.ctx.close();
  }
  const w = await open('/maslul/#/sys/settings/look', { width: 390, store: { 'campus:look': '{"c":"nosuch","f":"google","b":"orbits","p":"moon"}' } });
  const g = await root(w.page);
  check('what no longer exists: the campus\' own colours and font, and a background that has another name now is still there', g.look === null && g.font === null && g.sky === 'trails', J(g));
  check('on a phone, in the in-person system: the same screen, nothing scrolls sideways, and what is picked is in view', await w.page.locator('main [data-pick]').count() === LOOKS.length + 1 + SKIES.length + 1 + 5 + 3 + 3 && await sideways(w.page) <= 0 &&
    await w.page.locator('main [data-pick][aria-pressed="true"]').evaluateAll((l) => l.every((x) => { const r = x.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })));
  if (SHOTS) await w.page.screenshot({ path: join(SHOTS, 'look-390.png'), fullPage: true });
  await w.ctx.close();
}

/* ---------- 9. on a phone ---------- */
if (on('9', 'on a phone')) {
  const h = await open('/maslul/', { width: 390, store: { 'etz7-state:solo': partway() } });
  const hp = h.page;
  const bar = await hp.evaluate(() => { const t = document.querySelector('.tabbar'), r = t.getBoundingClientRect(); return { pos: getComputedStyle(t).position, bottom: Math.round(r.bottom), h: innerHeight, tabs: [...t.querySelectorAll('.tab')].map((x) => [x.getAttribute('href'), Math.round(x.getBoundingClientRect().height)]) }; });
  check('the tab bar at the bottom: the courses, the daily practice, the progress; each a finger tall', bar.pos === 'fixed' && bar.bottom === bar.h && JSON.stringify(bar.tabs.map((x) => x[0])) === JSON.stringify(['#/', '#/practice', '#/me']) && bar.tabs.every((x) => x[1] >= 44), JSON.stringify(bar));
  check('the tab of the practice has a red circle while questions wait', await hp.locator('.tabbar .tab[href="#/practice"] .badge').count() === 1 && await hp.locator('.tabbar .badge').count() === 1);
  check('the logo of the campus and the letter of the user share the top, clear of each other', await hp.evaluate(() => { const l = document.querySelector('#bar .logo-word').getBoundingClientRect(), n = document.querySelector('#bar [data-who]').getBoundingClientRect(); return l.height > 22 && l.width > 60 && n.width >= 40 && (l.right <= n.left || n.right <= l.left); }));
  check('one screen: what is next with its one button, and the courses, all in sight without scrolling', await hp.evaluate(() => { const t = document.querySelector('.tabbar').getBoundingClientRect().top, b = document.querySelector('#lead .btn').getBoundingClientRect(), c = document.querySelector('.crss .crs').getBoundingClientRect(), d = document.querySelector('a.day').getBoundingClientRect(); return document.querySelectorAll('#main .btn').length === 1 && b.top > 0 && b.bottom <= t && b.height >= 44 && c.bottom <= t + 1 && d.bottom <= t + 1; }));
  await hp.locator('#bar [data-who]').tap();
  check('the menu under the letter stays inside the screen', await hp.locator('#whoMenu').isVisible() && await hp.evaluate(() => { const r = document.getElementById('whoMenu').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; }));
  await hp.locator('#lead h1').tap({ position: await hp.evaluate(() => { const r = document.querySelector('#lead h1').getBoundingClientRect(); return { x: r.width - 10, y: r.height / 2 }; }) });      /* where the title begins: the menu stands over its end */
  check('and closes with a tap beside it', await hp.locator('#whoMenu').isHidden());
  check('nothing scrolls sideways, no errors', await sideways(hp) <= 0 && h.errors.length === 0, h.errors.join(' | '));
  if (SHOTS) await hp.screenshot({ path: join(SHOTS, 'home-390.png') });
  await h.ctx.close();
  const f = await open('/maslul/', { width: 390, note: LEARNER });
  check('the first visit: the courses one under the other, each with its button, no tab bar', !(await f.page.locator('.tabbar').count()) && await f.page.evaluate(() => { const w = [...document.querySelectorAll('.pick .win')].map((x) => x.getBoundingClientRect()); return w.length > 0 && w.every((r, i) => r.width >= innerWidth - 60 && (!i || r.top >= w[i - 1].bottom - 1)); }) && await sideways(f.page) <= 0);
  await f.ctx.close();
  const v = await open('/maslul/#/course/apollo', { width: 390, store: { 'etz7-state:solo': partway() } });
  const p = v.page;
  const vs = await p.locator('.chs button[data-ch]').evaluateAll((a) => a.map((e) => e.getAttribute('data-ch')));
  check('the wheel of the chapters lies at the foot: every chapter of the course, in order, the one the learner is in in the middle', JSON.stringify(vs) === JSON.stringify(C.parts.flatMap((P) => P.ids)) && await p.evaluate(() => { const b = document.querySelector('.chs').getBoundingClientRect(), o = document.querySelector('.chs .on').getBoundingClientRect(), t = document.querySelector('.tabbar').getBoundingClientRect(); return b.top > innerHeight * 0.45 && b.bottom <= t.top + 1 && Math.abs((o.left + o.right) / 2 - innerWidth / 2) < 6; }) && await p.getAttribute('.chs .on', 'data-ch') === ch2.id);
  check('the question of the chapter and its one button in sight, the topics behind one press', norm(await text(p, '#lead h1')) === norm(ch2.why) && await href(p, '#lead .btn') === lessonHash(ch2, ch2.lessons[2]) && await p.locator('.tps').isHidden() && await p.getAttribute('.inf', 'aria-expanded') === 'false');
  const inf = norm(await text(p, '.inf')), farP = farOf(partway(), [ch2]);
  check('what is left of the chapter, in topics and in time', inf.startsWith('נשארו ' + farP.n + ' נושאים, ') && says(inf, farP.left), JSON.stringify([inf, farP]));
  const clP = await lineOf(p), boxP = await p.evaluate(() => { const r = (q) => document.querySelector(q).getBoundingClientRect(), l = r('.cl'); return { in: l.left >= 0 && l.right <= innerWidth, over: l.bottom <= r('#lead h1').top, clear: l.top >= r('#bar .logo-word').bottom }; });
  check('the line of the whole course over it, inside the screen, clear of the bar and of the words', lineIs(clP, partway(), C.chapters) && boxP.in && boxP.over && boxP.clear, JSON.stringify([clP, boxP]));
  await p.locator('.inf').tap(); await p.waitForTimeout(300);
  check('the topics open in place, each a finger tall', await p.locator('.tps').isVisible() && await p.getAttribute('.inf', 'aria-expanded') === 'true' && await p.locator('.tps li a').evaluateAll((a) => a.length > 3 && a.every((e) => e.getBoundingClientRect().height >= 44)));
  await p.locator('.inf').tap();
  const box = await p.evaluate(() => { const b = document.querySelector('.chs'); return { scroller: b.scrollWidth > b.clientWidth + 200, over: getComputedStyle(b).overscrollBehaviorX, snap: getComputedStyle(b).scrollSnapType }; });
  check('the chapters turn inside their own box (it does not pull the page), with a stop at every chapter', box.scroller && box.over === 'contain' && /x/.test(box.snap) && /mandatory/.test(box.snap), JSON.stringify(box));
  await p.evaluate(async (id) => { const b = document.querySelector('.chs'), el = document.querySelector('.chs [data-ch="' + id + '"]').parentNode; b.dispatchEvent(new Event('touchstart')); b.scrollLeft = el.offsetLeft + el.offsetWidth / 2 - b.clientWidth / 2; await new Promise((r) => setTimeout(r, 700)); }, C.parts[1].ids[0]);
  const P2 = C.chapters.find((c) => c.id === C.parts[1].ids[0]);
  check('turned by the finger: the chapter in the middle is the chosen one, its question on the screen, and it ticks', await p.getAttribute('.chs .on', 'data-ch') === P2.id && norm(await text(p, '#lead h1')) === norm(P2.why) && await p.evaluate(() => window.CampusFx.log.includes('tick')), await text(p, '#lead h1'));
  check('the course fits the screen, no errors', await sideways(p) <= 0 && v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'course-390.png') });
  await v.ctx.close();
  /* a simulation drawn tall for a phone, in the lower window a topic gives it: its words stood on one another, so it is laid out on a
     larger sheet and shown a little smaller, and a finger still takes hold of what it touches (24.12) */
  const t = await open('/hub/apollo-sims/10-radar-and-sar.html?fill#t2-ambig', { width: 390, height: 350 }), q = t.page;
  await q.waitForSelector('#fig .sim-stage canvas'); await q.waitForTimeout(300);
  const g = await q.evaluate(() => { const c = document.querySelector('#fig canvas'), r = c.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height, z: c.width / r.width / c.getContext('2d').getTransform().a }; });
  const at = (km) => g.x + g.w - (16 + (g.w * g.z - 32) * km / 600) / g.z, y = g.y + 40 / g.z;
  await q.mouse.move(at(200), y); await q.mouse.down(); await q.mouse.move(at(300), y, { steps: 3 }); await q.mouse.move(at(400), y, { steps: 3 }); await q.mouse.up();
  const said = await q.textContent('.sim-readout');
  check('a tall simulation in a low window: a larger sheet, shown up to a third smaller, and what is dragged stays under the finger', g.z > 1.1 && g.z <= 1.51 && g.h <= 350 && /ב-400 ק"מ/.test(said) && !t.errors.length, JSON.stringify([g, said, t.errors]));
  await t.ctx.close();
}

/* ---------- 9b. on an iPhone: the tab bar of the system ---------- */
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.3 Mobile/15E148 Safari/604.1';
if (on('9b', 'on an iPhone')) {
  const h = await open('/maslul/', { width: 390, ua: IPHONE, motion: 'no-preference', note: { n: 'נועה', r: 1, a: 1, ib: 2 }, store: { 'etz7-state:solo': partway() } });
  const p = h.page, cdp = await h.ctx.newCDPSession(p);
  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 59, bottom: 34 } }).catch(() => {});
  const shot = async (n) => { if (SHOTS) await p.screenshot({ path: join(SHOTS, 'iphone-' + n + '.png') }); };
  const bar = () => p.evaluate(() => { const q = (s) => document.querySelector(s), b = (e) => { const r = e.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width, h: r.height }; };
    return { bar: b(q('.tabbar')), lens: q('.tab-lens').hidden ? null : b(q('.tab-lens')), on: q('.tabbar .tab.on') && b(q('.tabbar .tab.on')), tabs: [...document.querySelectorAll('.tabbar .tab')].map((t) => ({ ...b(t), href: t.getAttribute('href'), cut: t.scrollWidth > t.clientWidth + 1 })), H: innerHeight, W: innerWidth, hash: location.hash || '#/' }; });
  const under = (x) => x.lens && x.on && Math.abs(x.lens.l - x.on.l) < 1.5 && Math.abs(x.lens.w - x.on.w) < 1.5;
  let x = await bar(); await shot('home');
  check('the bar floats: space at its sides and below it', x.bar.l >= 10 && x.W - x.bar.r >= 10 && x.H - x.bar.b >= 10 && x.H - x.bar.b < 30, JSON.stringify(x.bar));
  check('the lens is under the open tab, every tab is a finger wide and no name is cut', under(x) && x.tabs.length === 4 && x.tabs.every((t) => t.w >= 44 && t.h >= 44 && !t.cut), JSON.stringify(x));
  const fit = await p.evaluate(() => ({ t: document.querySelector('.tabbar').getBoundingClientRect().top, b: ['#lead .btn', '.crss .crs', 'a.day'].map((s) => Math.round(document.querySelector(s).getBoundingClientRect().bottom)), top: Math.round(document.querySelector('#bar .brand').getBoundingClientRect().top), sh: document.documentElement.scrollHeight, H: innerHeight }));
  check('the home fills the screen between the clock and the bar: one screen, everything clear of both', fit.b.every((b) => b <= fit.t + 1) && fit.top >= 59 && fit.sh <= fit.H + 1, JSON.stringify(fit));
  const touch = (type, X, Y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x: X, y: Y }] });
  const mid = (i) => (x.tabs[i].l + x.tabs[i].r) / 2, y = (x.bar.t + x.bar.b) / 2;
  /* where the lens stands in each frame, written down by the page itself: asked from here, a busy machine answers only after it has arrived */
  await p.evaluate(() => { const w = window.__lens = []; (function f() { const e = document.querySelector('.tab-lens'); if (e) w.push(Math.round(e.getBoundingClientRect().left)); if (w.length < 600) requestAnimationFrame(f); })(); });
  await touch('touchStart', mid(1), y); await touch('touchEnd'); await went(p, '#/practice');
  await p.waitForTimeout(900); let z = await bar(); const way = [...new Set(await p.evaluate(() => window.__lens))];
  check('a press opens the tab, and the lens travels to it', z.hash === '#/practice' && under(z) && way.some((l) => Math.abs(l - x.lens.l) > 2 && Math.abs(l - z.lens.l) > 2), JSON.stringify([way.slice(0, 40), z.lens, z.on]));
  await touch('touchStart', mid(1), y); for (let k = 1; k <= 8; k++) { await touch('touchMove', mid(1) + (mid(3) - mid(1)) * k / 8 + 6, y); await p.waitForTimeout(16); }
  await p.waitForTimeout(350); z = await bar(); await shot('drag');
  check('the lens follows a finger that slides along the bar, and nothing opens yet', z.hash === '#/practice' && Math.abs((z.lens.l + z.lens.r) / 2 - mid(3) - 6) < 8, JSON.stringify(z.lens));
  await touch('touchMove', mid(2), y); await touch('touchEnd'); await p.waitForTimeout(1000); z = await bar();
  check('the tab under the finger opens when it lifts', z.hash === '#/me' && under(z), z.hash);
  await touch('touchStart', mid(2), y); await touch('touchMove', mid(1), y); await touch('touchMove', mid(1), y - 200); await touch('touchEnd'); await p.waitForTimeout(1000); z = await bar();
  check('a finger that leaves the bar opens nothing, and the lens goes back', z.hash === '#/me' && under(z) && await p.locator('.tabbar.press, .tabbar[data-hold]').count() === 0, z.hash);
  await touch('touchStart', mid(2), y); await touch('touchEnd'); await p.waitForTimeout(900); z = await bar();
  check('a press on the open tab leaves everything in place', z.hash === '#/me' && under(z) && await p.locator('.tabbar.press, .tabbar[data-hold]').count() === 0);
  await p.evaluate(() => scrollTo(0, 1e6)); await p.waitForTimeout(200); await shot('end');
  check('the end of the page clears the bar', await p.evaluate(() => { const m = document.getElementById('main'); return m.lastElementChild.getBoundingClientRect().bottom <= document.querySelector('.tabbar').getBoundingClientRect().top; }));
  await p.evaluate((x) => { location.hash = x; }, lessonHash(ch2, ch2.lessons[0]) + '/s2'); await inLesson(p); await p.waitForTimeout(500); await shot('lesson');
  const les = await p.evaluate(() => { const r = (s) => document.querySelector(s).getBoundingClientRect(); return { back: Math.round(r('.les-back').top), pic: Math.round(r('.les-stage').top), btn: Math.round(r('.les-down').bottom), sh: document.documentElement.scrollHeight, H: innerHeight }; });
  check('a lesson keeps clear of the clock and of the line at the foot of the screen', les.back >= 59 && les.pic >= 59 + 50 && les.btn <= les.H - 34 && les.sh <= les.H + 1, JSON.stringify(les));
  check('nothing scrolls sideways, no errors', await sideways(p) <= 0 && !h.errors.length, h.errors.join(' | '));
  await h.ctx.close();
  const s = await open('/maslul/#/sys', { width: 320, ua: IPHONE }), a = await open('/maslul/', { width: 390, store: { 'etz7-state:solo': partway() } });
  check('the system on a small iPhone: five tabs, no name is cut, nothing scrolls sideways', await s.page.$$eval('.tabbar .tab', (t) => t.length === 5 && t.every((x) => x.scrollWidth <= x.clientWidth + 1)) && await sideways(s.page) <= 0);
  if (SHOTS) await s.page.screenshot({ path: join(SHOTS, 'iphone-system-320.png') });
  check('another phone keeps the ordinary bar', await a.page.locator('.tab-lens').count() === 0 && await a.page.evaluate(() => Math.round(document.querySelector('.tabbar').getBoundingClientRect().bottom) === innerHeight));
  await s.ctx.close(); await a.ctx.close();
}

/* ---------- 10. the in-person system (#/sys): "a campus of one course" in the same screens ---------- */
const T = Math.floor((NOW.getTime() + 2 * 36e5) / DAY);              /* the day number of the chapter pages (Israel is UTC+2 in December) */
/* the record of the in-person system, as its chapter pages keep it: chapter 1 read, its four topics passed and its exam
   passed; chapter 2: two topics passed, the third half read; a practice day on Thursday and on Sunday (Friday and
   Saturday never break the streak), so the streak is 2 */
function sysRec({ practiced = false, extra = {} } = {}) {
  const J = JSON.stringify, o = {}, r1 = {}, d1 = {}, r2 = {};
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
if (on('10', 'the in-person system')) {
  const J = JSON.stringify;
  const EV = (min, dur, title, location) => ({ title, location, start: new Date(NOW.getTime() + min * 6e4).toISOString(), end: new Date(NOW.getTime() + (min + dur) * 6e4).toISOString() });
  const CAL = { ok: true, source: 'calendar', events: [EV(-30, 75, 'מסלולי לוויינים (פרק 2)', 'כיתה 3'), EV(60, 60, 'תרגול בקבוצות', 'כיתה 3'), EV(50, 10, 'הפסקה', ''), EV(-20, 30, 'מפגש סגל', '', true)] };
  CAL.events[3].staff = true;
  const OPEN = { enrolled: true, state: 'open', window: { from: '07:30', until: '11:00' }, mark: null };
  const IN = { n: 'נועה', r: 1, c: true, t: true, k: true }, ADMIN = { n: 'יעל', r: 1, a: true, s: true, c: true };
  async function sys(path, o = {}) {
    const v = await open(path, { note: o.note || IN, att: o.att === undefined ? OPEN : o.att, cal: o.cal === undefined ? CAL : o.cal, width: o.width, height: o.height, scheme: o.scheme, motion: o.motion, more: o.more || null,
      store: Object.assign({ 'etz7-state:solo': partway() }, o.store || sysRec(o.rec)), session: o.session || {} });
    await v.page.waitForTimeout(300);
    return v;
  }
  const places = (page) => page.$$eval('#bar .nav-i', (a) => a.map((x) => x.getAttribute('href')));
  const more = (page) => page.$$eval('#whoMenu a.menu-i', (a) => a.map((x) => x.getAttribute('href')));

  /* the places: the same bar as the campus, with what this course adds to it */
  const w = await sys('/maslul/#/sys');
  check('the places of a trainee: home, the path, the schedule, the daily practice, the progress', J(await places(w.page)) === J(['#/sys', '#/sys/course', '#/sys/schedule', '#/sys/practice', '#/sys/me']), J(await places(w.page)));
  check('under the letter: attendance, Riki, the settings and the way back to the campus; nothing of the staff', J(await more(w.page)) === J(['#/sys/checkin', '#/sys/riki', '#/sys/settings', '#/']), J(await more(w.page)));
  check('the home of the system is marked, the practice has a red circle, and the brand is the course', await href(w.page, '#bar .nav-i[aria-current="page"]') === '#/sys' && await w.page.locator('#bar .nav-i[href="#/sys/practice"] .badge').count() === 1 && /אפולו/.test(await text(w.page, '#bar .brand')) && await href(w.page, '#bar .brand') === '#/sys');
  check('its own name is on the tab of the browser, with the practice that waits', await w.page.title() === '(1) מערכת אפולו', await w.page.title());
  await w.ctx.close();
  for (const [note, staff, who, role] of [[ADMIN, ['#/sys/staff/requests', '#/sys/staff/team', '#/sys/staff/users', '#/sys/admin'], 'an admin', 'מנהל/ת מערכת'],
    [{ n: 'רון', r: 1, s: true, c: true }, ['#/sys/admin/course'], 'a commander', 'מפקד/ת'],
    [{ n: 'אורי', r: 1, s: true, l: true, c: true }, ['#/sys/staff/requests', '#/sys/staff/team', '#/sys/admin/course'], 'a senior commander', 'סגל בכיר']]) {
    const a = await sys('/maslul/#/sys/schedule', { note }), m = await more(a.page), pl = await places(a.page);
    check(who + ': the commanders\' system is a place in the menu', pl.includes('#/sys/staff/today') && await href(a.page, '#bar .nav-i[aria-current="page"]') === '#/sys/schedule', J(pl));
    check(who + ': under the letter, what the role may do, and its name; no attendance of their own', J(m.filter((x) => /staff|admin/.test(x))) === J(staff) && !m.includes('#/sys/checkin') && (await a.page.locator('#whoMenu .menu-h small').textContent()).trim() === role, J(m));
    await a.ctx.close();
  }
  /* what waits for the staff: a red circle beside their system on every screen of the course, for whoever answers. A course that has ended asks nothing */
  const reds = (page) => page.$$eval('#bar .nav-i, #whoMenu a.menu-i, .tabbar .tab', (a) => a.filter((x) => /staff/.test(x.getAttribute('href')) && x.querySelector('.badge')).map((x) => (x.classList.contains('tab') ? 'tab ' : '') + x.getAttribute('href').slice(12) + ' ' + x.querySelector('.badge').textContent));
  const home = (rq, us) => ({ today: NOW.toISOString().slice(0, 10), pending_users: us, cohorts: [{ id: 'a', name: 'א', requested: rq, ends_on: null }, { id: 'b', name: 'ב', requested: 9, ends_on: '2020-01-01' }] });
  for (const [who, note, us, is] of [['an admin', ADMIN, 2, ['today 5', 'requests 3', 'users 2', 'tab today 5']], ['a senior commander', { n: 'אורי', r: 1, s: true, l: true, c: true }, null, ['today 3', 'requests 3', 'tab today 3']], ['a commander', { n: 'רון', r: 1, s: true, c: true }, null, []]]) {
    const a = await sys('/maslul/#/sys', { note, more: { say: { staff_home: home(3, us) } } }), n = () => a.page.evaluate(() => window.__rpc.filter((x) => x[0] === 'staff_home').length);
    if (is.length) await a.page.waitForSelector('#bar .nav-i[href="#/sys/staff/today"] .badge', { timeout: 6000 }).catch(() => {}); else await a.page.waitForTimeout(1500);
    check(who + (is.length ? ': how many wait stands in a red circle beside the commanders\' system, and it is said in words' : ': answers no requests, so nothing red, and nothing is asked'), J(await reds(a.page)) === J(is) && await n() === (is.length ? 1 : 0) &&
      (!is.length || new RegExp('^' + is[0].slice(-1) + ' פניות מחכות לטיפול$').test(await a.page.getAttribute('#bar .nav-i[href="#/sys/staff/today"] .badge', 'aria-label'))), J([await reds(a.page), await n()]));
    if (is.length) {
      await a.page.evaluate((h) => { window.__say.staff_home = h; location.hash = '#/sys/schedule'; }, home(1, 0)); await a.page.waitForTimeout(900);
      check(who + ': the next screen shows it at once, and does not ask again a moment later', J(await reds(a.page)) === J(is) && await n() === 1, J([await reds(a.page), await n()]));
      await a.page.clock.setFixedTime(new Date(NOW.getTime() + 2 * 6e4)); await a.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
      const one = await a.page.waitForFunction(() => document.querySelector('#bar .nav-i[href="#/sys/staff/today"] .badge').textContent === '1', null, { timeout: 4000 }).then(() => true, () => false);
      check(who + ': back at the tab after a while the number follows, in place', one && J(await reds(a.page)) === J(['today 1', 'requests 1', 'tab today 1']) && await a.page.getAttribute('#bar .nav-i[href="#/sys/staff/today"] .badge', 'aria-label') === 'פנייה אחת מחכה לטיפול', J(await reds(a.page)));
      await a.page.evaluate((h) => { window.__say.staff_home = h; }, home(0, 0)); await a.page.clock.setFixedTime(new Date(NOW.getTime() + 4 * 6e4)); await a.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
      check(who + ': everybody was answered, and the circle is gone', await a.page.waitForFunction(() => !document.querySelector('#bar a[href^="#/sys/staff"] .badge, .tabbar .tab[href^="#/sys/staff"] .badge'), null, { timeout: 4000 }).then(() => true, () => false));
    }
    await a.ctx.close();
  }
  const via = await open('/maslul/#/in-person', { note: IN });
  check('the in-person courses of the campus open the system here', await href(via.page, '#main .btn') === '#/sys');
  await via.ctx.close();

  /* someone outside the course */
  const g = await sys('/maslul/#/sys', { note: LEARNER, att: null });
  check('outside the course: who the system is for, and the way to ask to join', /פתוחה לחניכים ולסגל/.test(await text(g.page, '#main h1')) && await href(g.page, '#main .btn') === '../account/index.html#join');
  check('outside the course: no schedule, attendance or progress of the course is asked or shown', !g.asked.some((x) => /apollo-schedule/.test(x)) && !(await g.page.locator('#tCal, #tAtt, a.day').count()));
  await g.ctx.close();
  const asked = await sys('/maslul/#/sys', { note: { ...LEARNER, q: true }, att: null });
  check('outside the course, asked already: the request waits, and the way to see it', /מחכה לאישור/.test(await text(asked.page, '#main h1')) && await href(asked.page, '#main .btn') === '../account/index.html');
  await asked.ctx.close();

  /* the home of a trainee */
  const v = await sys('/maslul/#/sys');
  const p = v.page, L3s = ch2.lessons[2];
  await p.waitForFunction(() => /עכשיו/.test((document.getElementById('tCal') || {}).innerText || ''), null, { timeout: 5000 }).catch(() => {});
  const cal = norm(await text(p, '#tCal'));
  check('what is on now, from the course calendar (not a break, not a staff meeting)', /עכשיו, עד 11:05/.test(cal) && cal.includes('מסלולי לוויינים (פרק 2)') && !/מפגש סגל|הפסקה/.test(cal), cal);
  check('it opens the schedule', await href(p, '#tCal') === '#/sys/schedule');
  check('the calendar is asked with the account, from the site itself', v.asked.includes('/api/apollo-schedule'));
  await p.waitForSelector('#tAtt:not([hidden])', { timeout: 5000 }).catch(() => {});
  const att = norm(await text(p, '#tAtt'));
  check('today\'s attendance: not marked yet, until when, and the way to mark it', /לסמן "אני כאן"/.test(att) && /עד 11:00/.test(att) && await href(p, '#tAtt') === '#/sys/checkin' && (await p.getAttribute('#tAtt', 'class')).includes('hot'), att);
  const dy = norm(await text(p, 'a.day'));
  check('the course\'s own daily practice, with its own days in a row (Friday and Saturday do not break them)', /רצף של יומיים/.test(dy) && /^#\/sys\/practice/.test(await href(p, 'a.day')), dy);
  const hero = norm(await text(p, '.lead'));
  check('"continue": chapter 2, topic 3, from the record of the in-person system', norm(await text(p, '.lead h1')) === L3s.n && await href(p, '.lead .btn') === '#/sys/lesson/' + ch2.id + '/' + L3s.id && await p.locator('#main .btn').count() === 1, hero.slice(0, 160));
  const sysFar = sysTopics(sysRec(), C.chapters), hl = await lineOf(p);
  check('over it the whole course as one line: how much of it is behind, in percent and in time, by the record of the system', hl && hl.n === 'הקורס כולו' && lineIs(hl, sysFar, C.chapters) && !hl.parts.some((x) => x.on), J(hl));
  check('no digital course and no campus practice on the system\'s home', !(await p.locator('.crs, #main a[href="#/practice"], #main a[href^="#/course/"], #main a[href^="#/lesson/"]').count()));
  const links = await p.evaluate(() => [...document.querySelectorAll('a[href^="../"]')].map((a) => a.getAttribute('href')));
  const st = await p.evaluate((ls) => Promise.all([...new Set(ls)].map((u) => fetch(new URL(u, location.href)).then((r) => u + ' ' + r.status))), links);
  check('every page of the site it opens exists', st.every((x) => / 200$/.test(x)), st.join(' | '));
  check('the digital record is not touched', await p.evaluate(() => localStorage.getItem('etz7-state:solo')) === partway());
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'system-1440.png') });
  await v.ctx.close();

  /* other days */
  const m = await sys('/maslul/#/sys', { att: { enrolled: true, state: 'open', window: {}, mark: { status: 'present' } }, rec: { practiced: true } });
  await m.page.waitForSelector('#tAtt:not([hidden])', { timeout: 5000 }).catch(() => {});
  check('attendance marked: said, nothing to do', /סומנה להיום/.test(await text(m.page, '#tAtt')) && !(await m.page.getAttribute('#tAtt', 'class')).includes('hot'), await text(m.page, '#tAtt'));
  check('practice done today: the window of the practice says so, and the days in a row count today', /הושלם להיום, רצף של 3 ימים/.test(norm(await text(m.page, 'a.day'))) && JSON.stringify(await dayOf(m.page)) === JSON.stringify({ pic: '1-3', built: 3, waits: 0, goes: 0 }) && !(await m.page.locator('#bar .badge').count()), await text(m.page, 'a.day'));
  await m.ctx.close();
  const s1 = await sys('/maslul/#/sys', { cal: { ok: true, source: 'sample', events: [EV(-30, 75, 'דוגמה', '')] }, att: { enrolled: true, state: 'closed', window: {}, mark: null } });
  await s1.page.waitForFunction(() => !/בודקים/.test((document.getElementById('tCal') || {}).innerText || ''), null, { timeout: 5000 }).catch(() => {});
  check('a sample calendar is never shown as if it were real', /יומן הקורס עוד לא חובר/.test(await text(s1.page, '#tCal')) && !/דוגמה/.test(await text(s1.page, '#tCal')));
  check('attendance closed today: nothing of it on the screen', await s1.page.locator('#tAtt[hidden]').count() === 1);
  await s1.ctx.close();
  const s2 = await sys('/maslul/#/sys', { cal: null, store: { 'etz7-state:solo': partway() } });
  await s2.page.waitForFunction(() => !/בודקים/.test((document.getElementById('tCal') || {}).innerText || ''), null, { timeout: 5000 }).catch(() => {});
  check('the calendar did not answer: the schedule can still be opened from here', /לא נטען כאן/.test(await text(s2.page, '#tCal')) && await href(s2.page, '#tCal') === '#/sys/schedule', await text(s2.page, '#tCal'));
  check('a trainee who has not started: chapter 1 by its question, one button to begin, and the practice waits for the first topic', norm(await text(s2.page, '.lead h1')) === norm(ch1.why) && norm(await text(s2.page, '.lead .btn')) === 'להתחיל' && await href(s2.page, '.lead .btn') === '#/sys/lesson/' + ch1.id + '/open' && /אחרי הנושא הראשון/.test(await text(s2.page, 'a.day')), await text(s2.page, '#main'));
  check('a trainee who has not started: no errors', s2.errors.length === 0, s2.errors.join(' | '));
  await s2.ctx.close();
  const ad = await sys('/maslul/#/sys', { note: ADMIN, att: null });
  check('staff and admins: the commanders\' system in the menu, and no attendance of their own', await ad.page.locator('#bar .nav-i[href^="#/sys/staff"]').count() === 1 && await ad.page.locator('#tAtt[hidden]').count() === 1);
  await ad.ctx.close();

  /* the course of the system: the same screen, on its record */
  const c = await sys('/maslul/#/sys/course');
  const cp = c.page;
  check('the course screen of the system: the same menu, with the path marked', await href(cp, '#bar .nav-i[aria-current="page"]') === '#/sys/course' && (await places(cp)).length === 5);
  const sts = await cp.$$eval('.chs button', (a) => a.map((x) => ({ ch: x.getAttribute('data-ch'), s: x.querySelector('small').textContent, on: x.classList.contains('on') })));
  const clS = await lineOf(cp), rowS = await windowsOf(cp, '.chs button[data-ch]');
  check('the line of the whole course, and in every window how much of the chapter is behind, by the record of the system', lineIs(clS, sysTopics(sysRec(), C.chapters), C.chapters) && J(clS.parts.filter((x) => x.on).map((x) => x.id)) === J([ch2.id]) && rowS.every((w, i) => { const a = farOf(sysTopics(sysRec(), C.chapters), [C.chapters[i]]); return w.pc === a.pc && Math.abs(w.ring - 100 * a.f) < 0.2 && (a.f === 1 ? /, הושלם$/.test(w.s) : says(w.s.replace(/^פרק \d+, /, ''), a.left)); }), J([clS, rowS]));
  check('the chapters a trainee went through on the chapter pages: done, and the current one goes on at its next topic', /, הושלם$/.test(sts[0].s) && sts[1].on && await href(cp, '#lead .btn') === '#/sys/lesson/' + ch2.id + '/' + L3s.id, J(sts.slice(0, 3)));
  const nums = (P) => { const n = P.ids.map((id) => C.chapters.find((x) => x.id === id).num), z = n[n.length - 1]; return 'פרקים ' + n[0] + (z - n[0] > 1 ? ' עד ' : ' ו-') + z; };
  check('every part of the course ends with its own practice exam on the wheel, which says of what chapters', sts.length === C.chapters.length + C.parts.length && C.parts.every((P, i) => { const at = sts.findIndex((x) => x.ch === P.ids[P.ids.length - 1]); return sts[at + 1] && !sts[at + 1].ch && sts[at + 1].s === nums(P); }), J(sts.map((x) => x.ch || x.s)));
  check('no errors', c.errors.length === 0, c.errors.join(' | '));
  /* the practice exam of a part opens once every chapter of the part is passed */
  const turn = (page, i) => page.evaluate(async (n) => { const b = document.querySelector('.chs'), el = b.querySelectorAll('button:not([data-ch])')[n].parentNode; b.dispatchEvent(new WheelEvent('wheel', { bubbles: true })); b.scrollTop = el.offsetTop + el.offsetHeight / 2 - b.clientHeight / 2; await new Promise((r) => setTimeout(r, 700)); }, i);
  await turn(cp, 0);
  check('the practice exam of a part waits for the exams of its chapters, says how many were passed, and has no button', new RegExp('נפתח אחרי מבחני התרגול של ' + C.parts[0].ids.length + ' הפרקים בחלק').test(await text(cp, '#lead')) && /אחד מהם|1 מהם/.test(await text(cp, '#lead')) && !(await cp.locator('#lead .btn').count()), await text(cp, '#lead'));
  await c.ctx.close();
  const c1 = await sys('/maslul/#/sys/lesson/' + ch1.id + '/sum');
  await inLesson(c1.page); await LS.turnTo(c1.page, 'exam');
  check('a chapter whose exam was passed on the chapter pages: "עברת", with its result', /עברת/.test(await text(c1.page, LK)) && /85/.test(await text(c1.page, LK)) && await c1.page.locator(LK + ' a[href="#/sys/exam/' + ch1.id + '"]').count() === 1, await text(c1.page, LK));
  await c1.ctx.close();

  const P1 = C.parts[0].ids, allx = {};
  P1.forEach((id) => { allx['campus:apollo-' + id.slice(2) + ':exam'] = J({ score: 0.8, best: 0.8, passed: true, day: T - 2 }); });
  const px = await sys('/maslul/#/sys/course', { rec: { extra: allx } });
  await turn(px.page, 0);
  check('every chapter of the part passed: the exam of the part opens, 30 questions, from 70', await href(px.page, '#lead .btn') === '#/sys/exam/part/p1' && /30 שאלות מכל הפרקים של החלק/.test(await text(px.page, '#lead')) && /עוברים מ-70/.test(await text(px.page, '#lead')), await text(px.page, '#lead'));
  await px.page.click('#lead .btn');
  await px.page.waitForSelector('#pfoot [data-act="next"]', { timeout: 10000 }).catch(() => {});
  const po = await text(px.page, '#ask');
  const ppool = [];
  for (const id of P1) (await pack(id)).test.filter((x) => x.type === 'mcq' || x.type === 'num').forEach((x) => ppool.push(x));
  check('the exam of the part: its name, 30 questions from its chapters, from 70', /מבחן תרגול מסכם/.test(await text(px.page, '#app')) && /30 שאלות/.test(po) && /עוברים מ-70/.test(po) && await href(px.page, '.ptop a.back') === '#/sys/course', po.slice(0, 200));
  await next(px.page);
  let found = 0;
  for (let k = 0; k < 30; k++) { const a = await answer(px.page, ppool, 'right'); if (a.found) found++; await next(px.page); }
  await px.page.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const pd = norm(await text(px.page, '.done-s'));
  const pr1 = await px.page.evaluate(() => [JSON.parse(localStorage.getItem('campus:apollo-p1:exam') || 'null'), JSON.parse(localStorage.getItem('campus:apollo-p1:hist') || 'null')]);
  check('the exam of the part: every question is a question of its chapters\' exams', found === 30, String(found));
  check('the exam of the part passed: said, and kept in the keys of the previous system', /עברת את מבחן התרגול המסכם/.test(pd) && pd.includes('30 מתוך 30') && !!pr1[0] && pr1[0].passed === true && pr1[0].score === 1 && !!pr1[1] && pr1[1].exam.length === 1, J(pr1));
  check('the exam of the part: the words of a practice exam, and that the staff see the result', noGrade(po + pd) && pd.includes(SYS_NOTE), pd);
  await px.page.evaluate(() => { location.hash = '#/sys/course'; }); await px.page.waitForSelector('.chs button.on');
  const pw = await px.page.evaluate(() => [...document.querySelectorAll('.chs button:not([data-ch])')].map((b) => [b.querySelector('small').textContent, b.querySelector('.pw').classList.contains('full')]));
  check('the exam of the part passed: its window on the wheel says so, with a closed ring, and only it', pw[0][0] === nums(C.parts[0]) + ', עברת' && pw[0][1] && pw.slice(1).every((x, i) => x[0] === nums(C.parts[i + 1]) && !x[1]), J(pw));
  check('the exam of the part: no errors', px.errors.length === 0, px.errors.join(' | '));
  await px.ctx.close();

  /* a topic of the system: kept in the record the commanders see */
  const pk = await pack(ch2.id), L3 = ch2.lessons[2], at3 = '#/sys/lesson/' + ch2.id + '/' + L3.id;
  const l = await sys('/maslul/' + at3);
  const lp = l.page;
  await inLesson(lp);
  check('a topic of the system goes back to the system\'s course', await href(lp, '.les-back') === '#/sys/course');
  check('it opens at its beginning (a step read on the chapter page counts, the place does not)', /^(film|cover)$/.test(await LS.at(lp)) && norm(await text(lp, LK + ' .les-of')).endsWith(L3.n), await text(lp, LK));
  const lastNow = await lp.evaluate(() => JSON.parse(localStorage.getItem('campus:course:apollo:last')));
  check('opening it: the system knows where the trainee is', lastNow.chapter === 'apollo-02');
  await toScreen(lp, at3 + '/s2'); await lp.waitForTimeout(900);
  const rd = await lp.evaluate(() => JSON.parse(localStorage.getItem('campus:apollo-02:read')));
  check('reading on: the step before is read, in the record of the chapter pages', rd['t3-s1'] === 1, J(rd));
  await toScreen(lp, at3 + '/s99');
  const asked5 = await LS.takeQuiz(lp, quizPool(pk), 'right');
  check('the quiz of a topic of the system: done, and the topic joins the course\'s practice', /הנושא הושלם/.test(await text(lp, LK)) && /לתרגול היומי של הקורס/.test(await text(lp, LK)) && await href(lp, '.k-next .btn') === '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[3].id, await text(lp, LK));
  const K = await lp.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^campus:/.test(k)) { try { o[k] = JSON.parse(localStorage.getItem(k)); } catch (e) { o[k] = localStorage.getItem(k); } } } return o; });
  check('the record: the topic passed (as on the chapter page)', K['campus:apollo-02:done'].t3 === 1, J(K['campus:apollo-02:done']));
  check('the record: the result of the check as the topic\'s quiz, and its history', K['campus:apollo-02:quiz:t3'] === 1 && K['campus:apollo-02:hist']['quiz:t3'].length === 1 && K['campus:apollo-02:hist']['quiz:t3'][0].d === T, J(K['campus:apollo-02:hist']));
  check('the record: every step of the topic read', Array.from({ length: L3.steps }, (_, j) => K['campus:apollo-02:read']['t3-s' + (j + 1)]).every((x) => x === 1), J(K['campus:apollo-02:read']));
  check('the record: the place in the chapter for the chapter page, and the chapter for the system', /^t3-s\d$/.test(K['campus:apollo-02:pos'].anchor) && K['campus:course:apollo:last'].chapter === 'apollo-02', J(K['campus:apollo-02:pos']));
  check('the record: what only these screens need is apart', K['campus:course:apollo:maslul'][ch2.id + '/' + L3.id].fin === 1 && K['campus:course:apollo:maslul'][ch2.id + '/' + L3.id].of === asked5, J(K['campus:course:apollo:maslul']));
  check('the digital record and the campus practice are not touched', await lp.evaluate(() => localStorage.getItem('etz7-state:solo')) === partway());
  const IDEAS = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-review.json'), 'utf8')).atoms, of3 = Object.keys(IDEAS).filter((a) => IDEAS[a][0] === 1 && IDEAS[a][1] === 't3');
  const in3 = await lp.waitForFunction((ids) => { const s = (JSON.parse(localStorage.getItem('campus:course:apollo:srs')) || {}).atoms || {}; return ids.every((a) => s[a]) && ids.map((a) => [s[a].learned, s[a].due]); }, of3, { timeout: 5000 }).then((h) => h.jsonValue(), () => []);
  check('its ideas are in the daily practice from the day it was finished, also when the practice was not opened', of3.length > 0 && in3.length === of3.length && in3.every(([a, b]) => a === T && b === T + 3), J(in3));
  check('no errors in the topic', l.errors.length === 0, l.errors.join(' | '));
  await l.ctx.close();

  /* how long it was studied: a topic that is left open for half an hour is not half an hour of study, and a tab that goes to the back
     writes what was counted before its record is taken to the account (27.12: it wrote only on the way to another screen, and up to an hour) */
  {
    const t = await sys('/maslul/' + at3), q = t.page, at = (min) => q.clock.setFixedTime(new Date(NOW.getTime() + min * 6e4));
    const sec = () => q.evaluate((d) => ((JSON.parse(localStorage.getItem('campus:course:apollo:time')) || {}).days || {})[d] || 0, T);
    const back = (on) => q.evaluate((h) => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => h }); document.dispatchEvent(new Event('visibilitychange')); }, on);
    await inLesson(q); const was = await sec();
    await at(1.5); await q.mouse.move(300, 300); await q.mouse.move(320, 320);
    await at(31.5); await q.mouse.move(340, 340); await back(true); const one = await sec();
    await at(90); await back(false); await back(true); const two = await sec();
    check('the time of study: a minute and a half that was read, two of the half hour that nothing was done in, and nothing while the tab was at the back', one - was === 210 && two === one, J([was, one, two]));
    await t.ctx.close();
  }

  /* the practice exam of a chapter of the system */
  const xp = await pack(ch1.id), xpool = xp.test.filter((q) => q.type === 'mcq' || q.type === 'num');
  const e = await sys('/maslul/#/sys/exam/' + ch1.id, { store: sysRec({ extra: { 'campus:apollo-01:exam': 'null' } }) });
  const ep = e.page;
  await ep.waitForSelector('#pfoot [data-act="next"]', { timeout: 10000 }).catch(() => {});
  await next(ep);
  let wrong = 0;
  for (let k = 0; k < xpool.length; k++) { await answer(ep, xpool, k < 3 ? 'wrong' : 'right'); if (k < 3) wrong++; await next(ep); }
  await ep.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
  const ex = await ep.evaluate(() => ({ x: JSON.parse(localStorage.getItem('campus:apollo-01:exam')), h: JSON.parse(localStorage.getItem('campus:apollo-01:hist')) }));
  const sc = (xpool.length - wrong) / xpool.length;
  check('the exam of the system is kept where the chapter pages keep it', Math.abs(ex.x.score - sc) < 1e-9 && ex.x.passed === (sc >= 0.7) && ex.x.day === T && ex.h.exam.length === 1, J(ex));
  const et = norm(await text(ep, '.done-s'));
  check('its result: not an official grade, the staff see it, never "ציון" otherwise', et.includes(SYS_NOTE) && !et.includes('לתרגול בלבד') && noGrade(et), et.slice(0, 200));
  const eg = '#/sys/exam/' + ch1.id + '/gaps', em = await ep.evaluate((k) => (JSON.parse(localStorage.getItem('campus:course:apollo:maslul')) || {})[k], ch1.id + '/miss');
  check('what was missed is kept in the record of the system, and its round opens inside the system', em && em.length === 3 && await href(ep, '.done-s .btn') === eg && !/תרגול היומי/.test(et), J([em, et.slice(0, 160)]));
  await ep.click('.done-s .btn'); await ep.waitForSelector('#ask .q-t', { timeout: 10000 }).catch(() => {});
  check('the round of the system: a question for each', new URL(ep.url()).hash === eg && await ep.locator('.ptop .steps i').count() === 3 && await href(ep, '.ptop a.back') === '#/sys/lesson/' + ch1.id + '/sum', ep.url());
  await e.ctx.close();

  /* The end of the course: the windows of its chapters stand as its constellation, as at the end of a course of the campus (section 6). Here it comes
     twice, once each: when the exams of all the chapters were passed, and when those of the parts of the course were too. The second one is marked by
     the server, as on the days that the commanders open it: the same end, and under it the questions with their explanations, which stand nowhere else */
  {
    const n = C.chapters.length, end = C.chapters[n - 1], PN = C.parts.length, PE = C.parts[PN - 1], me = CATALOG.find((x) => x.id === 'apollo'), all = C.chapters.reduce((a, c) => a + c.lessons.length, 0), ok = J({ score: 0.8, best: 0.8, passed: true, day: T - 2 });
    const rec = { 'campus:course:apollo:last': J({ chapter: 'apollo-' + end.id.slice(2), t: NOW.getTime() - DAY }) }, whole = 'קורס ' + C.name + ': ' + n + ' פרקים, ' + all + ' נושאים.';
    for (const c of C.chapters) {
      const k = 'campus:apollo-' + c.id.slice(2), read = {}, done = {};
      c.lessons.forEach((L, i) => { for (let j = 1; j <= L.steps; j++) read['t' + (i + 1) + '-s' + j] = 1; done['t' + (i + 1)] = 1; rec[k + ':quiz:t' + (i + 1)] = '0.9'; });
      Object.assign(rec, { [k + ':read']: J(read), [k + ':done']: J(done) }); if (c !== end) rec[k + ':exam'] = ok;
    }
    for (let i = 1; i < PN; i++) rec['campus:apollo-p' + i + ':exam'] = ok;
    const links = (page) => page.$$eval('.done-s .btn, .done-s .lnk', (a) => a.map((x) => x.getAttribute('href') + ' ' + x.textContent.trim()));
    const rimIs = (r) => r.length === n && r.every((x, i) => x.f === 100 && x.now === (i === n - 1) && (x.now ? !x.u : norm(x.n) === norm(C.chapters[i].short) && x.u.startsWith('#/sys/lesson/' + C.chapters[i].id + '/')));

    const a = await sys('/maslul/#/sys/exam/' + end.id, { store: rec, motion: 'no-preference' }), g = a.page, qs = (await pack(end.id)).test.filter((q) => q.type === 'mcq' || q.type === 'num');
    const sit = async () => {
      await g.waitForSelector('#pfoot [data-act="next"]', { timeout: 10000 }).catch(() => {}); await next(g);
      for (let k = 0; k < qs.length; k++) { await answer(g, qs, k ? 'right' : 'wrong'); await next(g); }
      await g.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
    };
    await sit();
    const said = norm(await text(g, '.done-s')), sky = await rimOf(g);
    check('the last exam of a chapter in the system: every chapter was passed, in words that do not end a course that goes on, with the exam that is still ahead', norm(await text(g, '.done-s h1')) === 'עברת את כל הפרקים' && said.includes(whole) && said.includes('בקבוצת הכוכבים ' + me.sky.n) && said.includes('נשאר מבחן תרגול מסכם אחד, על ' + PE.w + '.') && !/סיימת את הקורס/.test(said), said);
    check('its result, that it is not an official grade and that the staff see it', said.includes((qs.length - 1) + ' מתוך ' + qs.length) && said.includes(SYS_NOTE) && noGrade(said), said);
    check('a window for every chapter, each with its name and the way into it inside the system, before the real sky of the constellation', rimIs(sky) && (await g.locator('body>.beyond img').getAttribute('src').catch(() => '')).endsWith(me.sky.u.split('/').pop()), J(sky));
    check('from there: to the progress of the system, or to what was missed', J(await links(g)) === J(['#/sys/me להתקדמות שלי', '#/sys/exam/' + end.id + '/gaps להשלים את מה שהתפספס']), J(await links(g)));
    const size = g.viewportSize(), wide = await consIn(g, n, [[1342, 780], [1295, 600], [844, 390], [820, 1106]]);
    check('on a computer and a tablet, dark and light: no window is cut, covers another one or stands on words, and in the light mode all of them stand inside the great window', !wide.wrong.length && wide.all['light 1342x780'].eye !== null, J(wide.wrong.length ? wide.wrong : wide.all));
    await g.setViewportSize(size); await consOf(g);
    const way = await toStarsOf(g);
    check('on the way there every window goes into the star of its chapter, and nothing of them is left behind', flew(way, n) && await noneLeft(g, '#/sys/me', n), J(way));
    await g.evaluate(() => { location.hash = '#/sys'; }); await g.waitForSelector('.lead h1', { timeout: 5000 }).catch(() => {});
    check('the home of the system says the same, and leads to the daily practice', norm(await text(g, '.lead h1')) === 'עברת את כל הפרקים' && await href(g, '.lead .btn') === '#/sys/practice', await text(g, '.lead'));
    await g.evaluate((h) => { location.hash = h; }, '#/sys/exam/' + end.id); await sit();
    check('the same exam once more: the usual end of an exam', norm(await text(g, '.done-s h1')) === 'עברת את מבחן התרגול' && !(await g.locator('.cons').count()), await text(g, '.done-s h1'));
    check('the end of the chapters: no errors', a.errors.length === 0, a.errors.join(' | '));
    await a.ctx.close();

    const bank = {};
    for (const id of PE.ids) { const u = 'apollo-' + id.slice(2); bank[u] = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-exams/' + u + '.json'), 'utf8')).items; }
    const items = Object.keys(bank).flatMap((u) => Object.keys(bank[u]).slice(0, 10).map((id) => ({ id, v: 0, unit: u }))), of = items.length, aid = 'apollo-p' + PN, grading = { unit_exam: 'server', part_exam: 'server' }, WHY = 'כך זה עובד.';
    const marks = items.map((x, i) => { const q = bank[x.unit][x.id][0], num = q.t !== 'mcq', right = i > 0; return { id: x.id, correct: right, answer: num ? { value: 7 } : { choice: right ? 0 : 1 }, key: num ? { answer: 7, unit: q.u } : { choice: 0 }, exp: WHY }; });
    const say = { grading_mode: grading, my_exams: { grading, exams: [{ assessment: aid, kind: 'part_exam', title: 'מבחן תרגול מסכם', state: 'free', items: of, minutes: 30, pass_mark: 0.7 }] }, attempt_start: { attempt: 1, items, seconds_left: 1800 }, attempt_save: {},
      attempt_submit: { passed: true, right: of - 1, total: of, score: (of - 1) / of, pass_mark: 0.7, items: marks, breakdown: Object.fromEntries(Object.keys(bank).map((u, i) => [u, [i ? 10 : 9, 10]])) } };
    const b = await sys('/maslul/#/sys/exam/part/p' + PN, { store: { ...rec, ['campus:apollo-' + end.id.slice(2) + ':exam']: ok }, more: { say }, motion: 'no-preference', width: 390, height: 664 }), s = b.page;
    await s.click('[data-go]', { timeout: 10000 }).catch(() => {}); await s.waitForSelector('#ask .q-t', { timeout: 10000 }).catch(() => {});
    const eyeAt = async () => { await s.waitForTimeout(700); return s.evaluate(() => { const b = document.getElementById('bg'); return { behind: b.classList.contains('list'), foot: Math.round(parseFloat(getComputedStyle(b).getPropertyValue('--lb'))), words: Math.round(document.querySelector('#ask .q-t, #ask .done-s h1').getBoundingClientRect().top) }; }).catch(() => ({})); };
    await s.evaluate(() => document.documentElement.setAttribute('data-theme', 'light')); const asks = await eyeAt();
    for (let k = 0; k < of; k++) await s.click('#pfoot .btn', { timeout: 5000 }).catch(() => {});
    const ready = await eyeAt(); await s.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    check('before it is sent the photograph, which stood back behind the questions, is open again: on a phone in the light mode its window comes down to the words', asks.behind === true && asks.foot < 110 && ready.behind === false && ready.foot > 250 && ready.foot < ready.words && ready.words - ready.foot < 40, J([asks, ready]));
    await s.click('#pfoot [data-act="send"]', { timeout: 5000 }).catch(() => {}); await s.waitForSelector('.done-s', { timeout: 5000 }).catch(() => {});
    const told = norm(await text(s, '.done-s')), kept = await s.evaluate((k) => JSON.parse(localStorage.getItem(k) || 'null'), 'campus:' + aid + ':exam');
    check('the last exam of a part, marked by the server: nothing is ahead any more, and the result is kept', norm(await text(s, '.done-s h1')) === 'עברת את כל מבחני התרגול' && told.includes(whole) && !/נשאר/.test(told) && told.includes((of - 1) + ' מתוך ' + of) && told.includes(SYS_NOTE) && noGrade(told) && !!kept && kept.passed === true, J([told, kept]));
    check('the same windows and the same way on, and the home of the system beside it', rimIs(await rimOf(s)) && J(await links(s)) === J(['#/sys/me להתקדמות שלי', '#/sys לבית']), J([await links(s), await rimOf(s)]));
    check('under it every question with its explanation', await s.locator('.done-s details li').filter({ hasText: WHY }).count() === of, String(await s.locator('.done-s details li').count()));
    const small = await consIn(s, n, [[390, 664], [360, 640]]);
    check('on a phone, dark and light: no window is cut, covers another one or stands on words, and in the light mode all of them stand inside the great window', !small.wrong.length && small.all['light 390x664'].eye !== null, J(small.wrong.length ? small.wrong : small.all));
    const fly = await toStarsOf(s);
    check('on a phone: every window goes into the star of its chapter, and nothing of them is left behind', flew(fly, n) && await noneLeft(s, '#/sys/me', n), J(fly));
    check('the end of the parts: no errors', b.errors.length === 0, b.errors.join(' | '));
    await b.ctx.close();
  }

  /* on a phone */
  const ph = await sys('/maslul/#/sys', { width: 390 });
  const tabs = await ph.page.$$eval('.tabbar .tab', (a) => a.map((x) => x.getAttribute('href')));
  check('on a phone: home, path, schedule, practice and progress in the tab bar', J(tabs) === J(['#/sys', '#/sys/course', '#/sys/schedule', '#/sys/practice', '#/sys/me']), J(tabs));
  check('on a phone: the practice waiting is marked on its tab', await ph.page.locator('.tabbar .badge').count() === 1);
  check('on a phone: the next lesson of the calendar and the attendance are in sight, and nothing scrolls sideways', await ph.page.waitForSelector('#tAtt:not([hidden])', { timeout: 5000 }).then(() => ph.page.evaluate(() => { const t = document.querySelector('.tabbar').getBoundingClientRect().top; return ['#tCal', '#tAtt', '.lead .btn'].every((s) => { const r = document.querySelector(s).getBoundingClientRect(); return r.top >= 0 && r.bottom <= t + 1; }); }), () => false) && await sideways(ph.page) <= 0);
  if (SHOTS) await ph.page.screenshot({ path: join(SHOTS, 'system-390.png') });
  await ph.ctx.close();

  /* the rows under the button on a small phone: the attendance that is open now is what waits, so it is the first of them, and marked it is the last.
     In the light mode the round window ends above the first words, also after the rows under them grew with the answers */
  const rows = (page) => page.evaluate(() => [...document.querySelectorAll('.shelf > a')].filter((e) => !e.hidden && e.offsetHeight).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top).map((e) => e.id || e.className));
  for (const [what, a, want] of [['open now', OPEN, ['tAtt', 'day', 'tCal']], ['marked', { enrolled: true, state: 'open', window: {}, mark: { status: 'present' } }, ['day', 'tCal', 'tAtt']]]) {
    const o = await sys('/maslul/#/sys', { width: 360, att: a, store: { ...sysRec(), 'campus:look': J({ m: 'light' }) } });
    await o.page.waitForSelector('#tAtt:not([hidden])', { timeout: 5000 }).catch(() => {}); await o.page.waitForTimeout(300);
    check('on a small phone, the attendance ' + what + ': its place among the rows', J(await rows(o.page)) === J(want), J(await rows(o.page)));
    const foot = await o.page.evaluate(() => { let y = 0; for (let e = document.querySelector('.home > .lead').firstElementChild; e; e = e.offsetParent) y += e.offsetTop; return y - parseFloat(getComputedStyle(document.getElementById('bg')).getPropertyValue('--lb')); });
    check('on a small phone, the attendance ' + what + ', in the light mode: the round window ends 14 above the first words', Math.abs(foot - 14) <= 1, String(foot));
    await o.ctx.close();
  }

  /* the wheel of the course in the light mode, with the exams of the parts between the chapters */
  for (const height of [600, 520]) {
    const o = await open('/maslul/#/sys/course', { width: 1295, height, note: IN, att: OPEN, cal: CAL, store: { ...sysRec(), 'campus:look': J({ m: 'light' }) } });
    await o.page.waitForSelector('.chs button.on'); await o.page.waitForTimeout(400);
    const on = await touching(o.page);
    check('the light mode, 1295 on ' + height + ', the course of the system: no name on the wheel touches another', !on.length && !o.errors.length, on.concat(o.errors).join(' | '));
    await o.ctx.close();
  }

  /* The home opens with what the calendar and the attendance answered last, and the words above them do not move when the answers come.
     It is kept on this device alone, for the account that saw it, without the layer of the staff, and who may not see the schedule keeps nothing */
  {
    const me = { 'campus-sync': J({ uid: 'u1' }) }, k = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('apollo:today') || 'null'));
    const o = await sys('/maslul/#/sys', { store: { ...sysRec(), ...me } }), q = o.page;
    const now = /מסלולי לוויינים/, cal = () => text(q, '#tCal'), slow = {};
    await q.waitForFunction(() => /מסלולי לוויינים/.test(document.getElementById('tCal').innerText) && !document.getElementById('tAtt').hidden, null, { timeout: 5000 }).catch(() => {});
    const kept = await k(q);
    check('the two answers are kept on this device, for this account, without the layer of the staff', kept && kept.acct === 'u1' && kept.att.state === 'open' && kept.cal.events.length === 3 && !kept.cal.events.some((e) => /סגל/.test(e.title)) && !JSON.stringify(kept).includes('staff'), J(kept));
    await q.route(/\/api\/apollo-schedule(\?|$)/, async (r) => { await new Promise((go) => { slow.go = go; }); await r.fulfill({ status: slow.st || 200, contentType: 'application/json', body: J(slow.st ? { ok: false } : CAL) }); });
    const spot = () => q.evaluate(() => { const r = (x) => { const e = document.querySelector(x); return e && !e.hidden ? Math.round(e.getBoundingClientRect().top) : null; }; return ['.lead h1', '.lead .btn', 'a.day', '#tCal', '#tAtt'].map(r); });
    const again = async () => { await q.reload(); await q.waitForSelector('.home .lead h1'); await q.waitForFunction(() => !document.getElementById('tAtt').hidden, null, { timeout: 3000 }).catch(() => {}); };
    await again();
    const early = await cal(), at0 = await spot();
    for (let i = 0; i < 50 && !slow.go; i++) await q.waitForTimeout(50);
    slow.go(); await q.waitForTimeout(500);
    check('the next time the home opens with them, before the calendar answers, and nothing on it moves when it does', now.test(early) && now.test(await cal()) && at0.every((y) => y !== null) && J(await spot()) === J(at0), J([early, at0, await spot()]));
    slow.go = null; await q.evaluate(() => localStorage.setItem('campus-sync', JSON.stringify({ uid: 'u2' }))); await again();
    check('somebody else on this device sees nothing of them', /בודקים מה עכשיו/.test(await cal()), await cal());
    for (let i = 0; i < 50 && !slow.go; i++) await q.waitForTimeout(50);
    slow.st = 403; slow.go(); await q.waitForTimeout(500);
    check('who may not see the schedule: it is not shown, and nothing of it stays on the device', !now.test(await cal()) && !J(await k(q) || {}).includes('מסלולי'), J([await cal(), await k(q)]));
    await o.ctx.close();
  }
}

/* ---------- what the screens of the in-person system read: a calendar, an attendance, a practice record and a picture of progress (10b to 11) ---------- */
const COHORT = { n: 'נועה', r: 1, c: true, t: true, k: true }, BOSS = { n: 'יעל', r: 1, a: true, s: true, c: true };
/* a week of the course in Israel time (UTC+2 in December): NOW is Monday 14.12, 10:20 */
const il = (day, h, m) => new Date(Date.UTC(2026, 11, day, h - 2, m)).toISOString();
const PLAN = [[8, 0, 15, 'מסדר בוקר', 'רחבת המסדרים'], [8, 15, 90, 'מאפייני מסלול וחוקי קפלר', 'כיתה 3'], [9, 45, 15, 'הפסקה', ''], [10, 0, 90, 'עקבת קרקע וכיסוי', 'כיתה 3'],
  [11, 30, 45, 'ע"ע: תרגול בקבוצות', 'כיתה 3'], [12, 15, 45, 'ארוחת צהריים', ''], [13, 0, 90, 'התנסות: סימולטור מסלולים', 'מעבדה 2'], [14, 30, 45, 'תחקור יומי', 'כיתה 3']];
function sessions(staff) {
  const out = [];
  for (const day of [13, 14, 15, 16, 20, 21, 22, 23, 24]) {
    PLAN.forEach(([h, m, d, t, l], i) => {
      const s = Date.UTC(2026, 11, day, h - 2, m);
      out.push({ key: `k${day}-${i}`, title: t, location: l, desc: i === 3 ? 'בחומרי הקורס: פרק 3\nמביאים מחשב נייד.' : '', allDay: false, start: new Date(s).toISOString(), end: new Date(s + d * 6e4).toISOString() });
    });
    if (staff) out.push({ key: `s${day}`, title: 'ישיבת סגל', location: 'חדר המפקד', desc: '', allDay: false, staff: true, start: il(day, 15, 30), end: il(day, 16, 15) });
  }
  out.push({ key: 'trip17', title: 'סיור במרכז הבקרה', location: '', desc: '', allDay: true, start: '2026-12-17', end: '2026-12-18' });
  return out.sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
}
const calendar = (o = {}) => ({ ok: true, source: o.source || 'calendar', version: o.version || 'v1', connected: o.connected !== false, course: { start: '2026-12-13', weeks: 5 },
  ...(o.staff ? { staffLayer: 'on' } : {}), events: sessions(o.staff) });
/* what this browser saw on its last visit: one session moved, one renamed, one cancelled, one not there yet */
function seenBefore(staff) {
  const ev = {};
  for (const e of sessions(staff)) {
    const s = e.allDay ? Date.UTC(2026, 11, 16, 22) : Date.parse(e.start), en = e.allDay ? Date.UTC(2026, 11, 17, 22) : Date.parse(e.end);
    if (en > NOW.getTime()) ev[e.key] = { t: e.title, s, e: en, l: e.location, a: e.allDay ? 1 : 0 };
  }
  ev['k14-6'].s -= 15 * 6e4; ev['k14-6'].e -= 15 * 6e4;
  ev['k15-1'].t = 'נושא ייקבע בהמשך';
  ev.gone = { t: 'הרצאת אורח: חלל ותעשייה', s: Date.parse(il(15, 15, 30)), e: Date.parse(il(15, 16, 30)), l: '' };
  delete ev['k15-4'];
  return JSON.stringify({ at: NOW.getTime() - DAY, events: ev });
}
const visited = (staff) => ({ 'apollo:schedule:owner': '""', ['apollo:schedule:seen:calendar' + (staff ? ':staff' : '')]: seenBefore(staff) });
/* the attendance of a trainee while it can be marked, with four days behind */
const PAST = [{ day: '2026-12-13', status: 'late' }, { day: '2026-12-11', status: 'present' }, { day: '2026-12-10', status: 'excused' }, { day: '2026-12-09', status: 'absent' }];
const HERE = { enrolled: true, enrollment_id: 'e1', state: 'open', window: { from: '07:30', until: '11:00', late_until: '12:00' }, area_set: true, consent: true, today: TODAY, cohort: 'מחזור י״ח', days: PAST, mark: null };
/* the review items of the course's own practice, and a record of it: chapter 1 passed, 6 ideas wait at their first station
   (day 3), 4 at the second (day 7), the rest later on; practice on Thursday and Sunday (Friday and Saturday never break
   the streak), so today makes it 3 */
const RIDX = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-review.json'), 'utf8'));
const RPOOL = {}, RBY = {};
for (const c of RIDX.chapters) for (const it of JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-review/' + c.id + '.json'), 'utf8')).items) {
  (RPOOL[norm(it.q)] = RPOOL[norm(it.q)] || []).push(it); RBY[it.id] = it;
}
const FIRST = Object.keys(RIDX.atoms).filter((a) => RIDX.atoms[a][0] === 0);                /* the ideas of chapter 1 */
function rvRec({ days = { [T - 1]: 1, [T - 4]: 1 }, sess = null } = {}) {
  const atoms = {};
  FIRST.forEach((a, i) => { atoms[a] = i < 6 ? { lvl: 0, learned: T - 3, due: T, last: T - 3, fails: 0, seen: 0 } : i < 10 ? { lvl: 1, learned: T - 7, due: T - 1, last: T - 4, fails: 0, seen: 1 }
    : { lvl: 2, learned: T - 14, due: T + 5, last: T - 4, fails: 0, seen: 2 }; });
  const o = { 'campus:apollo-01:done': JSON.stringify({ t1: 1, t2: 1, t3: 1, t4: 1 }), 'campus:course:apollo:srs': JSON.stringify({ v: 1, atoms, days, log: [{ d: T - 1, n: 12, ok: 10, up: 4 }] }) };
  if (sess) o['campus:course:apollo:sessNow'] = JSON.stringify(sess);
  return o;
}
/* a picture of progress: chapter 1: all four topics and its exam passed (85); chapter 2: two topics passed, the third tried
   (50) and left in the middle; ideas of topic 1.1 at day 30 (lvl 4), of 1.2 at day 7 (lvl 2), of 1.3 at day 3 (lvl 1);
   practice on three days */
const MED = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-me.json'), 'utf8'));
function meRec() {
  const J = JSON.stringify, atoms = {}, days = {};
  const A = (ci, tk) => MED.ch['ap0' + ci].t[+tk.slice(1) - 1].a.map((x) => x[0]);
  const allRead = (c, ks) => Object.fromEntries(ks.flatMap((k) => Array.from({ length: c.lessons[k - 1].steps }, (_, j) => ['t' + k + '-s' + (j + 1), 1])));
  A(1, 't1').forEach((a) => { atoms[a] = { lvl: 4, learned: T - 60, due: T + 40, last: T - 2, fails: 0, seen: 5 }; });
  A(1, 't2').forEach((a) => { atoms[a] = { lvl: 2, learned: T - 20, due: T + 3, last: T - 4, fails: 0, seen: 3 }; });
  A(1, 't3').forEach((a, i) => { atoms[a] = { lvl: 1, learned: T - 10, due: i === 0 ? T - 3 : T + 1, last: i === 0 ? T - 40 : T - 3, fails: i === 0 ? 1 : 0, seen: 1 }; });
  const r2 = allRead(ch2, [1, 2]); r2['t3-s1'] = 1; r2['t3-s2'] = 0.5;
  [0, 1, 2, 3, 4, 5, 6].forEach((d) => { days[T - d] = [600, 1500, 0, 2400, 0, 0, 900][d]; });
  return {
    'campus:course:apollo:srs': J({ v: 1, atoms, days: { [T - 1]: 1, [T - 3]: 1, [T - 4]: 1 }, log: [{ d: T - 1, n: 12, ok: 9, up: 3 }, { d: T - 3, n: 12, ok: 12, up: 4 }] }),
    'campus:apollo-01:done': J({ t1: 1, t2: 1, t3: 1, t4: 1 }), 'campus:apollo-01:read': J(allRead(ch1, [1, 2, 3, 4])),
    'campus:apollo-01:quiz:t1': '1', 'campus:apollo-01:quiz:t2': '0.875', 'campus:apollo-01:quiz:t3': '0.8', 'campus:apollo-01:quiz:t4': '0.9',
    'campus:apollo-01:hist': J({ 'quiz:t2': [{ d: T - 9, s: 0.625 }, { d: T - 8, s: 0.875 }], 'quiz:t4': [{ d: T - 6, s: 0.9 }], exam: [{ d: T - 5, s: 0.85, c: {} }] }),
    'campus:apollo-02:hist': J({ 'quiz:t1': [{ d: T - 1, s: 0.75 }], 'quiz:t2': [{ d: T, s: 0.8 }], 'quiz:t3': [{ d: T, s: 0.5 }] }),
    'campus:apollo-01:exam': J({ score: 0.85, day: T - 5, best: 0.85, passed: true }),
    'campus:apollo-02:done': J({ t1: 1, t2: 1 }), 'campus:apollo-02:read': J(r2),
    'campus:apollo-02:quiz:t1': '0.75', 'campus:apollo-02:quiz:t2': '0.8', 'campus:apollo-02:quiz:t3': '0.5',
    'campus:apollo-02:pos': J({ anchor: 't3-s2', title: ch2.lessons[2].n, t: 1 }), 'campus:course:apollo:last': J({ chapter: 'apollo-02', t: 1 }),
    'campus:course:apollo:time': J({ days, by: { 'apollo-01': 9000, 'apollo-02': 3600 } }),
    'campus:course:apollo:riki': J({ topics: { 'apollo-01/t1': { best: 0.9, n: 2, proven: true }, 'apollo-01/t2': { self: 0.6, n: 1, gaps: [{ kind: 'hole', text: 'ריקי חושבת שבמסלול אין כבידה', anchor: 't2-s3' }] } } })
  };
}
/* saved before 2026-12-21: the form asks for a name and a phone only, so the old unit is never shown */
const ME_ACCT = { email: 'noa@example.com', profile: { full_name: 'נועה לוי', phone: '050-0000000', registered_at: '2026-12-01', status: 'active', org: { org: 'גוף ישן' } },
  forms: { profile: [] }, enrollments: [{ status: 'approved', requested_role: 'trainee', cohort: 'מחזור י״ח', cohort_id: 1 }], staff: [] };
const RKD = JSON.parse(await readFile(join(ROOT, 'apollo/riki/data.json'), 'utf8'));                 /* the topics of Riki, and where her service is */
const RIKI_SVC = new URL(RKD.backend).origin;

/* ---------- 10b. the schedule and the attendance of the in-person system (#/sys/schedule, #/sys/checkin) ---------- */
if (on('10b', 'the schedule and the attendance')) {
  const J = JSON.stringify;
  async function sc(o = {}) {
    const v = await open(o.path || '/maslul/#/sys/schedule', { note: o.note || COHORT, att: null, cal: o.cal === undefined ? calendar() : o.cal, width: o.width,
      store: Object.assign({ 'etz7-state:solo': partway() }, o.store || {}), session: o.session || {} });
    await v.page.waitForFunction(() => !/טוען את הלוח/.test(document.getElementById('scSt')?.innerText || 'x'), null, { timeout: 8000 }).catch(() => {});
    return v;
  }

  const g = await sc({ note: LEARNER });
  check('the schedule outside the course: the way to ask to join, and the calendar is not asked', /פתוחה לחניכים ולסגל/.test(await text(g.page, 'main h1')) && await href(g.page, 'main .btn') === '../account/index.html#join' && !g.asked.some((x) => /apollo-schedule/.test(x)));
  await g.ctx.close();

  /* the schedule of a trainee, on a computer */
  const v = await sc({ store: visited(false) });
  const p = v.page;
  check('the schedule: from the course calendar, with the account', v.asked.includes('/api/apollo-schedule') && /מחובר ליומן הקורס/.test(await text(p, '#scSt')), await text(p, '#scSt'));
  check('the schedule is the "לוח הזמנים" of the bar', norm(await text(p, '#bar .nav a.nav-i[aria-current="page"]')) === 'לוח הזמנים');
  check('where the course is: week 1 of 5, day 2 of 25', /שבוע 1 מתוך 5, יום 2 מתוך 25/.test(await text(p, '.sc-track')), await text(p, '.sc-track'));
  const now = norm(await text(p, '.nn.now'));
  check('now in class: the session, its room, the time left', /עכשיו בכיתה/.test(now) && now.includes('עקבת קרקע וכיסוי') && now.includes('כיתה 3') && /נשארה שעה ו-10 דקות/.test(now), now);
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
  /* a calendar takes the window (.wrap.sched): in a wide one it ends under the letter of the learner, and the names of the sessions stand whole */
  const wide = [];
  for (const width of [1536, 1920]) {
    await p.setViewportSize({ width, height: 900 });
    wide.push(await p.evaluate(() => [Math.round(document.querySelector('.sc-cal').getBoundingClientRect().left - document.querySelector('#bar .who').getBoundingClientRect().left),
      [...document.querySelectorAll('.sc-wk .ev-t')].filter((e) => e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1).map((e) => e.textContent)]));
  }
  await p.setViewportSize({ width: 1440, height: 900 });
  check('in a wide window the week goes from side to side, and no name of a session is cut', wide.every(([end, cut]) => Math.abs(end) <= 1 && !cut.length), J(wide));
  /* and in a small one the name comes first: it takes the lines that the session has room for. Its hour stands under it whole, or goes (it is on the axis): never half of it */
  await p.setViewportSize({ width: 1024, height: 700 });
  const lean = await p.$$eval('.sc-wk button.ev:not(.nar)', (a) => a.map((b) => {
    const t = b.querySelector('.ev-t'), m = b.querySelector('.ev-m > .num'), k = b.getBoundingClientRect(), r = m.getBoundingClientRect(), n = t.getBoundingClientRect();
    return { name: t.textContent, lines: Math.round(n.height / parseFloat(getComputedStyle(t).lineHeight)), cut: t.scrollHeight > t.clientHeight + 1 || n.bottom > k.bottom + 1, hour: r.right <= k.left + 1 ? 'gone' : r.bottom <= k.bottom + 1 && r.left >= k.left ? 'whole' : 'half' };
  }));
  await p.setViewportSize({ width: 1440, height: 900 });
  check('in a small window a long name takes two lines: no name is cut, and no hour is cut in half', lean.length > 5 && lean.some((x) => x.lines > 1) && !lean.some((x) => x.cut || x.hour === 'half'), J(lean));
  check('the first week: no earlier week', await p.locator('[data-sc="wk"][data-v="-1"]').isDisabled());
  await p.click('.sc-ch button[data-v="k14-6"]');
  check('a change opens its session in the board', await p.locator('.sc-board button[data-v="k14-6"][aria-expanded="true"]').count() === 1 && await p.evaluate(() => document.activeElement?.getAttribute('data-v')) === 'k14-6');
  check('its details say what moved', /הוזז ביומן. היה:/.test(await text(p, '.sc-board .ag-more')), await text(p, '.sc-board .ag-more'));
  await p.click('.sc-ch [data-sc="ack"]');
  check('"ראיתי": the changes are put away', !(await p.locator('.sc-ch').count()) && !(await p.locator('.ag-ev.chg').count()));
  await p.click('.seg [data-v="day"]');
  check('the day view: today chosen, and kept for the next visit', await p.locator('.sc-days [aria-pressed="true"]').getAttribute('data-v') === TODAY && await p.evaluate(() => localStorage.getItem('apollo:schedule:view')) === '"day"');
  check('the day: one wide column, with the now line at 10:20 across what is on', await p.locator('.sc-dv .sc-col').count() === 1 && /10:20/.test(await text(p, '.sc-dv .sc-ax .now')) && await p.evaluate(() => { const n = document.querySelector('.sc-dv .sc-nowl'), l = document.querySelector('.sc-dv .ev.live'); return !!n && !!l && l.getAttribute('data-v') === 'k14-3' && n.offsetTop > l.offsetTop && n.offsetTop < l.offsetTop + l.offsetHeight; }));
  check('the day: breaks are short lines', /צהריים, 45 דקות/.test(await text(p, '.sc-board')), await text(p, '.ag-br'));
  await p.click('.sc-board button[data-v="k14-3"]');
  const more = norm(await text(p, '.sc-board .ag-more'));
  check('a session opens its card beside it: its time, room, notes and chapter (the chapter line is not repeated)', more.includes('10:00–11:30') && more.includes('מביאים מחשב נייד.') && !more.includes('בחומרי הקורס') && /לפרק 3, המסלול ביחס לקרקע/.test(more) && await p.locator('.sc-pop[role="dialog"] h3').innerText() === 'עקבת קרקע וכיסוי', more);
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
  check('a copy is kept for a moment without a connection', kept && kept.body && kept.body.events.length === sessions(false).length);
  check('no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) { await p.goto(BASE + '/maslul/#/sys/schedule'); await p.waitForTimeout(400); await p.screenshot({ path: join(SHOTS, 'system-schedule-1440-dark.png') }); }
  await v.ctx.close();

  /* a newer version of the calendar while the screen is open */
  let n = 0;
  const up = await sc({ cal: () => calendar({ version: ++n > 1 ? 'v2' : 'v1' }) });
  await up.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await up.page.waitForFunction(() => /עודכן/.test(document.getElementById('scNews')?.textContent || ''), null, { timeout: 5000 }).catch(() => {});
  check('the calendar is asked again, and a change is said aloud', n >= 2 && /הלוח עודכן עכשיו ביומן הקורס/.test(await up.page.evaluate(() => document.getElementById('scNews').textContent)), String(n));
  await up.ctx.close();

  /* a low window: the card of a session at its foot comes into view, and putting it away moves nothing */
  const lw = await sc();
  await lw.page.setViewportSize({ width: 1280, height: 600 });
  const seenAt = () => lw.page.evaluate(() => { const c = document.querySelector('.sc-pop'); return { y: Math.round(scrollY), low: c ? Math.round(c.getBoundingClientRect().bottom - innerHeight) : null }; });
  await lw.page.evaluate(() => scrollTo(0, document.querySelector('.sc-board button[data-v="k14-3"]').getBoundingClientRect().top + scrollY - innerHeight + 90));
  await lw.page.click('.sc-board button[data-v="k14-3"]', { position: { x: 40, y: 20 } });
  await lw.page.waitForFunction(() => { const c = document.querySelector('.sc-pop'); return c && c.getBoundingClientRect().bottom <= innerHeight; }, null, { timeout: 2500 }).catch(() => {});
  await lw.page.waitForTimeout(300);
  const lwo = await seenAt();
  await lw.page.click('.sc-pop [data-sc="close"]');
  await lw.page.waitForTimeout(200);
  const lwc = await seenAt();
  check('a low window: the card of a session is seen whole, and closing it leaves the page where it is, the focus on the session', lwo.low !== null && lwo.low <= 0 && lwc.low === null && lwc.y === lwo.y && await lw.page.evaluate(() => document.activeElement?.getAttribute('data-v')) === 'k14-3', J([lwo, lwc]));
  await lw.page.clock.setFixedTime(new Date('2026-12-19T10:00:00Z'));
  await lw.page.reload();
  await lw.page.waitForSelector('.sc-track', { timeout: 5000 });
  check('a Saturday: the end of the week that was, not a day of the next one', norm(await text(lw.page, '.sc-track p')) === 'שבוע 1 מתוך 5 הסתיים', await text(lw.page, '.sc-track p'));
  await lw.ctx.close();

  /* a weekend, and the days before the course: the board opens on what comes, and "היום" goes back there. The second week here has no Sunday */
  const we = await sc({ store: { 'apollo:schedule:view': '"day"' }, cal: Object.assign(calendar(), { events: sessions(false).filter((e) => !/^k20-/.test(e.key)) }) });
  const stands = async (iso, ...press) => {
    await we.page.clock.setFixedTime(new Date(iso)); await we.page.reload(); await we.page.waitForSelector('.sc-days', { timeout: 5000 });
    for (const b of press) await we.page.click(b);
    return we.page.evaluate(() => [document.querySelector('.sc-bh h2').firstChild.textContent.trim(), document.querySelector('.sc-days [aria-pressed="true"]')?.getAttribute('data-v'),
      document.querySelector('[data-sc="today"]').getAttribute('aria-disabled') === 'true', document.querySelector('[data-sc="wk"][data-v="-1"]').disabled]);
  };
  const SAT = '2026-12-19T10:00:00Z', BACK = '[data-sc="wk"][data-v="-1"]', sat = [await stands(SAT), await stands(SAT, BACK), await stands(SAT, BACK, '[data-sc="today"]')], coming = ['שבוע 2', '2026-12-21', true, false];
  check('a weekend: the board opens on the week that comes, on its first day with sessions, and "היום" goes back there', J(sat) === J([coming, ['שבוע 1', '2026-12-13', false, true], coming]), J(sat));
  const early = await stands('2026-12-04T10:00:00Z');
  check('before the course: the board opens on its first day, and there is no empty week behind it', J(early) === J(['שבוע 1', '2026-12-13', true, true]), J(early));
  await we.ctx.close();

  /* a course that starts in the middle of a week: its days are counted from the day it starts */
  const mw = await sc({ cal: Object.assign(calendar(), { course: { start: '2026-12-14', weeks: 5 } }) });
  check('a course that starts on a Monday: this is day 1 of 24, and the Sunday before it is not a day of the course', norm(await text(mw.page, '.sc-track p')) === 'שבוע 1 מתוך 5, יום 1 מתוך 24' && await mw.page.locator('.tr-d i.o').count() === 1 && await mw.page.locator('.tr-d i.p').count() === 0, await text(mw.page, '.sc-track p'));
  await mw.ctx.close();

  /* many changes: the first five, the rest one press away, and they stay open when the calendar is read again */
  const was = JSON.parse(seenBefore(false));
  Object.keys(was.events).filter((k) => /^k1[56]-/.test(k)).forEach((k) => { was.events[k].s -= 36e5; was.events[k].e -= 36e5; });
  const mn = await sc({ store: { 'apollo:schedule:owner': '""', 'apollo:schedule:seen:calendar': J(was) } });
  const rows = () => mn.page.evaluate(() => [...document.querySelectorAll('.sc-ch .ch-i')].filter((x) => x.checkVisibility()).length);
  const all = +(await text(mn.page, '.sc-ch h2')).match(/\d+/)[0], five = await rows();
  await mn.page.click('.sc-ch summary');
  const open9 = await rows();
  await mn.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await mn.page.waitForTimeout(500);
  check('many changes: five of them, the rest one press away, and they stay open', all > 6 && five === 5 && norm(await text(mn.page, '.sc-ch summary')) === 'עוד ' + (all - 5) + ' שינויים' && open9 === all && await rows() === all, J([all, five, open9]));
  await mn.ctx.close();

  /* staff: the staff layer, never kept on the device */
  const s = await sc({ note: BOSS, cal: calendar({ staff: true }), store: visited(true) });
  check('staff: the staff meetings of the week, tagged', await s.page.locator('.sc-wk .st-tag').count() === 4 && /4 שינויים/.test(await text(s.page, '.sc-ch h2')));
  await s.page.click('.sc-stf');
  check('staff: the layer can be hidden (the board as trainees see it), and it is remembered', !(await s.page.locator('.sc-wk .st-tag').count()) && await s.page.evaluate(() => localStorage.getItem('apollo:schedule:nostaff')) === 'true');
  await s.page.click('.sc-stf');
  check('staff: and shown again', await s.page.locator('.sc-wk .st-tag').count() === 4);
  const sk = await s.page.evaluate(() => JSON.parse(localStorage.getItem('apollo:schedule:last')).body);
  check('the copy on the device has no staff layer', !sk.staffLayer && sk.events.every((e) => !e.staff), J(Object.keys(sk)));
  check('staff: no errors', s.errors.length === 0, s.errors.join(' | '));
  await s.ctx.close();
  const o = await sc({ store: { 'apollo:schedule:owner': '"someone.else@example.com"', 'apollo:schedule:seen:calendar': seenBefore(false) } });
  check('another account on this device starts clean: no changes from what someone else saw', !(await o.page.locator('.sc-ch').count()));
  await o.ctx.close();

  /* sample, setup, the account not in the course, no connection */
  const sm = await sc({ cal: calendar({ source: 'sample', connected: false }) });
  check('a sample calendar says so, above and below', /לוח לדוגמה, לא היומן של הקורס\. יומן הקורס עוד לא חובר/.test(await text(sm.page, '#scSt')) && /זה לוח לדוגמה/.test(await text(sm.page, '.sc-foot')));
  await sm.ctx.close();
  const su = await sc({ cal: { ok: false, error: 'setup_incomplete' } });
  check('the calendar still being set up: said, with a sample to look at', /עוד בהגדרה/.test(await text(su.page, '.empty h2')) && await su.page.locator('[data-sc="sample"]').count() === 1);
  await su.ctx.close();
  const nm = await sc({ cal: (u) => /sample=1/.test(u) ? calendar({ source: 'sample' }) : { ok: false, need: 'google', reason: 'not_member', _status: 403 }, store: { 'apollo:schedule:last': J({ at: NOW.getTime(), body: calendar() }) } });
  check('an account not in the course: the way to ask to join', /עוד לא שייך לקורס הפרונטלי/.test(await text(nm.page, '.empty')) && await href(nm.page, '.empty .btn.pri') === '../account/index.html#join');
  check('...and the device keeps no copy of the schedule', await nm.page.evaluate(() => localStorage.getItem('apollo:schedule:last')) === null);
  await nm.page.click('[data-sc="sample"]');
  await nm.page.waitForSelector('.sc-board', { timeout: 5000 }).catch(() => {});
  check('...and a sample to look at meanwhile', /לוח לדוגמה/.test(await text(nm.page, '#scSt')) && nm.asked.includes('/api/apollo-schedule'));
  await nm.ctx.close();
  const off = await sc({ cal: 'abort', store: { 'apollo:schedule:last': J({ at: NOW.getTime() - 30 * 6e4, body: calendar() }) } });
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
  const att = (x) => Object.assign({}, HERE, x);
  const MARKED = att({ mark: { status: 'present', at: NOW.toISOString(), source: 'self' }, days: [{ day: TODAY, status: 'present' }].concat(PAST) });
  const GEO = { latitude: 31.2468, longitude: 34.7913, accuracy: 12 };
  async function ci(o = {}) {
    const v = await open('/maslul/#/sys/checkin', { note: o.note || COHORT, att: o.att === undefined ? HERE : o.att, more: o.more || null, geo: o.geo || null, ua: o.ua, width: o.width, store: { 'etz7-state:solo': partway() } });
    await v.page.waitForFunction(() => !/בודקים את הנוכחות/.test(document.getElementById('ciBody')?.innerText || 'x'), null, { timeout: 8000 }).catch(() => {});
    return v;
  }
  const c = await ci({ geo: GEO, more: { after: MARKED } });
  const cp = c.page;
  check('attendance: today and the cohort', /יום שני, 14 בדצמבר, מחזור י״ח/.test(await text(cp, '#ciDay')), await text(cp, '#ciDay'));
  check('attendance open: "אני כאן", until when', /מסמנים נוכחות/.test(await text(cp, '.ci-now h1')) && /אפשר לסמן עד 11:00, ועם איחור עד 12:00/.test(await text(cp, '.ci-now')) && await cp.locator('[data-ci="here"]').count() === 1);
  check('the days of this week: yesterday late, today waits', J(await cp.locator('.ci-now .week i').evaluateAll((els) => els.map((e) => e.className))) === J(['m-late', 't', 'f', 'f', 'f']) && /^השבוע: /.test(await cp.getAttribute('.ci-now .week', 'aria-label') || ''),
    J(await cp.locator('.ci-now .week i').evaluateAll((els) => els.map((e) => e.className))) + ' ' + await cp.getAttribute('.ci-now .week', 'aria-label'));
  check('one main button', await cp.locator('.ci-now .btn').count() === 1);
  check('the whole screen fits in the window', await cp.evaluate(() => document.documentElement.scrollHeight <= innerHeight), await cp.evaluate(() => document.documentElement.scrollHeight + ' of ' + innerHeight));
  check('the last 30 days in one line', /^4 ימים, איחור אחד, חיסור אחד$/.test(norm(await text(cp, '.ci-hist .num'))), norm(await text(cp, '.ci-hist summary')));
  await cp.click('.ci-hist summary');
  const hist = norm(await text(cp, '.ci-hist'));
  check('and day by day, in words', hist.includes('איחור') && hist.includes('היעדרות מוצדקת') && hist.includes('חיסור') && await cp.locator('.hd li').count() === 4, hist);
  await cp.click('[data-ci="here"]');
  await cp.waitForFunction(() => /סומנה/.test(document.querySelector('.ci-now h1')?.innerText || ''), null, { timeout: 8000 }).catch(() => {});
  const calls = await cp.evaluate(() => window.__rpc);
  const ck = calls.find((x) => x[0] === 'check_in');
  check('"אני כאן": the location is asked once and sent to the check, with its accuracy', !!ck && ck[1].p_lat === GEO.latitude && ck[1].p_lng === GEO.longitude && ck[1].p_accuracy === GEO.accuracy && calls.filter((x) => x[0] === 'check_in').length === 1, J(calls));
  check('marked: said, with the time and where', /הנוכחות של היום סומנה/.test(await text(cp, '.ci-now h1')) && /סומן ב-10:20, באזור הבסיס/.test(await text(cp, '.ci-now')) && await cp.locator('[data-ci="here"]').count() === 0);
  check('the location is not kept on the device', await cp.evaluate((g) => { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i), x = localStorage.getItem(k); if (x.includes(String(g.latitude)) || x.includes(String(g.longitude))) return false; } return true; }, GEO));
  await cp.click('#bar .nav a[href="#/sys"]');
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
  check('no permission for the location: said how to allow it, and the database is not asked', /האתר לא קיבל הרשאה למיקום/.test(await text(den.page, '.ci-msg p')) && await den.page.locator('.ci-msg li').count() === 2 && !(await den.page.evaluate(() => window.__rpc.some((x) => x[0] === 'check_in'))), await text(den.page, '.ci-msg'));
  await den.ctx.close();
  /* each device keeps the permission in another place, and some of them give a rough location only: a circle of kilometres */
  const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.1 Mobile/15E148 Safari/604.1', DROID = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Mobile Safari/537.36';
  const told = [];
  for (const [ua, geo] of [[IPHONE, null], [IPHONE, 3200], [DROID, null], [DROID, 3200], [undefined, 3200], [IPHONE, 400]]) {
    const v = await ci({ ua, width: 390, geo: geo && { ...GEO, accuracy: geo }, more: geo && { check: { result: 'low_accuracy' } } });
    await v.page.click('[data-ci="here"]');
    await v.page.waitForSelector('.ci-msg', { timeout: 25000 }).catch(() => {});
    told.push(norm(await text(v.page, '.ci-msg')) + (await v.page.locator('.ci-msg li').count()));
    await v.ctx.close();
  }
  check('and in the words of the device in the hand: an iPhone, a phone of Android, a rough location, a computer, a poor signal',
    [/הגדרות האתר.*Safari.*לסמן ידנית\.4$/, /משוער בלבד.*שירותי מיקום, ואז Safari.*מיקום מדויק.*3$/, /ונכנסים להרשאות.*לסמן ידנית\.3$/, /משוער בלבד.*ולא משוער.*3$/, /מהטלפון ומסמנים ממנו\.0$/, /יוצאים לשטח פתוח.*0$/].every((r, i) => r.test(told[i])), told.join(' | '));

  const first = async () => { const v = await ci({ att: att({ days: [] }) }), t = await text(v.page, '.ci-now'); await v.ctx.close(); return t; };
  const cs = await ci({ att: att({ consent: false }) });
  check('first time: what is checked, and consent asked before anything', /רגע לפני הסימון הראשון/.test(await text(cs.page, '.ci-now h1')) && /נשמרת רק התשובה/.test(await text(cs.page, '.ci-now')) && !(await cs.page.locator('[data-ci="here"]').count()));
  await cs.page.click('[data-ci="consent"]');
  await cs.page.waitForSelector('[data-ci="here"]', { timeout: 5000 }).catch(() => {});
  const cc = await cs.page.evaluate(() => window.__rpc.find((x) => x[0] === 'set_location_consent'));
  check('the first time of all: the question of the browser is told ahead', /הדפדפן שואל אם לתת לאתר את המיקום/.test(await text(cs.page, '.ci-now')) === false && /הדפדפן שואל אם לתת לאתר את המיקום/.test(await first()));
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
    const note = what === 'staff, not a trainee' ? BOSS : what === 'not in the course' ? { n: 'רון', r: 1, c: true } : COHORT;
    const x = await ci({ att: a, note });
    const t = norm(await text(x.page, '#ciBody'));
    if (what === 'staff, not a trainee') check('attendance, staff: the attendance of the trainees is in the commanders\' system', /הנוכחות כאן היא של חניכי הקורס/.test(t) && await href(x.page, '#ciBody .btn') === '#/sys/staff/attendance', t);
    else if (what === 'not in the course') check('attendance, not in the course: the way to ask to join', re.test(t) && await href(x.page, '#ciBody .btn') === '../account/index.html#join', t);
    else check('attendance, ' + what + ': said plainly, and "אני כאן" only while it can be marked', re.test(t) && !(await x.page.locator('[data-ci="here"]').count()) === (what !== 'late'), t.slice(0, 200));
    check('attendance, ' + what + ': no errors', x.errors.length === 0, x.errors.join(' | '));
    await x.ctx.close();
  }
  const fl = await ci({ more: { fail: 'my_attendance' } });
  check('attendance did not load: said why, with a way to try again', /הנוכחות לא נטענה/.test(await text(fl.page, '.ci-now h1')) && /אין חיבור לשרת/.test(await text(fl.page, '.ci-now')) && await fl.page.locator('[data-ci="retry"]').count() === 1);
  await fl.ctx.close();
  const cph = await ci({ width: 390, att: att({ consent: false }) });
  check('attendance on a phone: nothing scrolls sideways', await sideways(cph.page) <= 0);
  if (SHOTS) await cph.page.screenshot({ path: join(SHOTS, 'system-checkin-390-dark.png'), fullPage: true });
  await cph.ctx.close();
}

/* ---------- 10c. the course's own daily practice (#/sys/practice) ---------- */
if (on('10c', 'the daily practice of the in-person course')) {
  const J = JSON.stringify, LEAD = 'main.plc .lead';
  const srsOf = (page) => page.evaluate(() => ({ srs: JSON.parse(localStorage.getItem('campus:course:apollo:srs') || 'null'), now: JSON.parse(localStorage.getItem('campus:course:apollo:sessNow') || 'null'),
    act: JSON.parse(localStorage.getItem('campus:course:apollo:act') || 'null'), streak: JSON.parse(localStorage.getItem('campus:course:apollo:streak') || 'null') }));
  async function pr(path, o = {}) {
    const v = await open(path, { note: COHORT, width: o.width, store: Object.assign({ 'etz7-state:solo': partway() }, o.store || rvRec(o.rec)), session: o.session || {} });
    await v.page.waitForSelector(LEAD + ' h1, #ask .q-t', { timeout: 10000 }).catch(() => {});
    return v;
  }
  /* what is written inside a fold of the place, opened by a press */
  async function inside(page, name) {
    const f = page.locator('.folds details.fold', { has: page.locator('summary b', { hasText: name }) });
    if (!(await f.count())) return '';
    if (!(await f.getAttribute('open').then((x) => x !== null))) await f.locator('summary').click();
    return norm(await f.locator('.fold-in').innerText());
  }
  const asks = (page) => text(page, LEAD + ' > p:not([class])').then(norm);      /* what the practice of today takes */
  const note = async (page, name) => norm(await page.locator('.folds details.fold', { has: page.locator('summary b', { hasText: name }) }).locator('summary .num').innerText());
  /* the question on the screen, found among the review items; answered right (and how sure), wrong, or "show me" */
  async function rvAnswer(page, how = 'right', conf = 'knew') {
    await page.waitForSelector('#ask .q-t', { timeout: 8000 });
    const t = norm(await text(page, '#ask .q-t')), list = RPOOL[t] || [], label = norm(await text(page, '.ptop .left'));
    const st = await srsOf(page), cur = st.now ? ((st.now.q && st.now.q[0]) || (st.now.again && st.now.again[0])) : null;
    const hint = await page.locator('#ask .hint').count();
    if (!list.length) return { found: false, t, label };
    if (how === 'idk') { await page.click('#pfoot [data-rv="idk"]'); const fb = norm(await text(page, '#ask .fb')); await page.click('#pfoot [data-rv="next"]'); return { found: true, hint, label, fb, cur }; }
    if (await page.locator('#ask textarea').count()) {
      await page.fill('#ask textarea', 'גודל המהירות קבוע אבל הכיוון משתנה, ולכן יש תאוצה.');
      await page.click('#pfoot [data-rv="model"]');
      const model = norm(await text(page, '#rvModel')), sc = await page.locator('#rvModel li').count();
      await page.click('#pfoot [data-out="' + (how === 'right' ? (conf === 'guess' ? 'knew' : conf) : 'miss') + '"]');
      return { found: true, open: true, model, sc, label, it: list[0], cur };
    }
    let it = list[0];
    const num = await page.locator('#ask .numin input').count() > 0;
    if (num) { await page.fill('#ask .numin input', how === 'right' ? String(it.n) : '987654'); await page.click('#pfoot [data-rv="check"]'); }
    else {                                                                   // one tap: choosing is checking
      const opts = (await page.locator('#ask .opt').evaluateAll((a) => a.map((b) => (b.querySelector('span:not(.k)') || b).textContent))).map(norm);
      it = list.find((x) => x.o && x.o.every((o) => opts.some((y) => y.includes(norm(o[0]))))) || it;
      const ok = it.o.findIndex((o) => o[1] === 1);
      await page.click('#ask .opt[data-opt="' + (how === 'right' ? ok : (ok + 1) % it.o.length) + '"]');
    }
    const fb = norm(await text(page, '#ask .fb')), asked = await page.locator('#pfoot [data-out]').count() > 0;
    if (asked) await page.click('#pfoot [data-out="' + conf + '"]'); else await page.click('#pfoot [data-rv="next"]');
    return { found: true, hint, label, fb, it, num, asked, cur };
  }

  /* the way in, and the links */
  const h = await open('/maslul/#/sys', { note: COHORT, store: Object.assign({ 'etz7-state:solo': partway() }, rvRec()) });
  check('practice: its window on the system home opens today\'s questions here', await href(h.page, 'a.day') === '#/sys/practice/go' && /^12 שאלות, רצף של יומיים/.test(norm(await text(h.page, 'a.day small'))), await href(h.page, 'a.day') + ' ' + await text(h.page, 'a.day'));
  await h.page.click('a.day'); await h.page.waitForSelector('#ask .q-t', { timeout: 8000 }).catch(() => {});
  check('practice: begun from the home, it closes back to the home', await href(h.page, '.ptop a.back') === '#/sys' && /מתוך 12$/.test(norm(await text(h.page, '.ptop .left'))), await href(h.page, '.ptop a.back') + ' ' + await text(h.page, '.ptop .left'));
  await rvAnswer(h.page); await rvAnswer(h.page); await h.page.click('.ptop a.back'); await h.page.waitForSelector('a.day');
  check('practice left in the middle: the home says how many are left', /^10 שאלות/.test(norm(await text(h.page, 'a.day small'))), await text(h.page, 'a.day small'));
  await h.ctx.close();
  /* how many wait is said on the home before the practice is opened: the same number as there, for a day that is full, a day with a few, and a day with nothing due */
  for (const [what, due] of [['more than twenty ideas are due', 40], ['fourteen are due', 14], ['none is due', 0]]) {
    const atoms = {}; Object.keys(RIDX.atoms).slice(0, 60).forEach((a, i) => { atoms[a] = { lvl: 1, learned: T - 7, due: i < due ? T : T + 3, last: T - 4, fails: 0, seen: 1 }; });
    const done = {}; for (const a of Object.keys(atoms)) { const [c, t] = RIDX.atoms[a]; (done[c] = done[c] || {})[t] = 1; }
    const store = { 'campus:course:apollo:srs': J({ v: 1, atoms, days: { [T - 1]: 1 }, log: [] }) }; Object.keys(done).forEach((c) => { store['campus:' + RIDX.chapters[c].id + ':done'] = J(done[c]); });
    const d = await pr('/maslul/#/sys', { store }); await d.page.waitForSelector('a.day'); const on = parseInt(norm(await text(d.page, 'a.day small')), 10);
    await d.page.evaluate(() => { location.hash = '#/sys/practice'; }); await d.page.waitForSelector(LEAD + ' h1'); const there = parseInt(await asks(d.page), 10);
    check('practice: ' + what + ': the home says ' + on + ', and so does the practice', on > 0 && on === there, J([on, there]));
    await d.ctx.close();
  }
  /* a first visit: nothing learnt yet */
  const z = await pr('/maslul/#/sys/practice', { store: {} });
  check('practice before any topic: when it starts, and the way to begin', /התרגול מתחיל אחרי הנושא הראשון/.test(await text(z.page, LEAD + ' h1')) && await href(z.page, LEAD + ' .btn') === '#/sys/lesson/' + ch1.id + '/open' && norm(await text(z.page, LEAD + ' .btn')) === 'להתחיל ללמוד', await href(z.page, LEAD + ' .btn'));
  check('practice before any topic: only what helps to start, no empty charts and no week', J((await z.page.locator('.folds summary b').allInnerTexts()).map(norm)) === J(['תזכורת יומית', 'איך התרגול עובד']) && !(await z.page.locator('main .week').count()));
  check('practice: the method says the staff see every result, daily practice too', (await inside(z.page, 'איך התרגול עובד')).includes(SEEN));
  check('practice before any topic: the bar marks it', await href(z.page, '#bar .nav a.nav-i[aria-current="page"]') === '#/sys/practice');
  await z.ctx.close();

  /* a topic passed opens its ideas the first time the practice is seen: from today, the first station in 3 days */
  const y = await pr('/maslul/#/sys/practice', { store: { 'campus:apollo-01:done': J({ t1: 1 }) } });
  const ys = await srsOf(y.page), opened = Object.keys(ys.srs.atoms), want = FIRST.filter((a) => RIDX.atoms[a][1] === 't1');
  check('practice: the ideas of a passed topic open, from today, first station in 3 days', opened.length === want.length && want.every((a) => ys.srs.atoms[a] && ys.srs.atoms[a].learned === T && ys.srs.atoms[a].due === T + 3 && ys.srs.atoms[a].lvl === 0), opened.length + ' / ' + want.length);
  check('practice: nothing is due yet, and there is still a practice for today', norm(await text(y.page, LEAD + ' h1')) === 'היום מקימים את המסגרת' && /^הרקטה הראשונה עם דלק נוזלי\. \d+ שאלות,/.test(await asks(y.page)) && await href(y.page, LEAD + ' .btn') === '#/sys/practice/go', await text(y.page, LEAD));
  await y.ctx.close();

  /* the place of a trainee in the middle of the course */
  const v = await pr('/maslul/#/sys/practice');
  const p = v.page;
  check('practice: 12 questions wait, about 5 minutes, and the streak they keep (2 days: Friday and Saturday do not break it)', norm(await text(p, LEAD + ' h1')) === 'היום מחברים את צינורות הדלק' && await asks(p) === '12 שאלות, בערך 5 דקות.' && /יומיים ברצף/.test(await text(p, LEAD)) && await href(p, LEAD + ' .btn') === '#/sys/practice/go', norm(await text(p, LEAD)));
  check('practice: the launcher stands as far as the days built it, and the part of today hangs over it', await padIs(p, { pic: '1-2', part: '1-3p', line: '1-3o', n: 3, built: 2, waits: 1, goes: 0, s: 'wait' }));
  check('practice: the rest waits closed, one line each', J((await p.locator('.folds summary b').allInnerTexts()).map(norm)) === J(['הזיכרון לפי פרק', 'הרצף וההקפאות', 'עשרת הימים הקרובים', 'התרגולים האחרונים', 'תזכורת יומית', 'איך התרגול עובד']) && !(await p.locator('.folds details[open]').count()), J(await p.locator('.folds summary b').allInnerTexts()));
  const mem = await inside(p, 'הזיכרון לפי פרק');
  check('practice: memory per chapter: chapter 1 with what waits today, and extra practice of it; the others in one line', await p.locator('.folds .rows .pc').count() === 1 && /פרק 1/.test(mem) && /10 רעיונות מחכים היום/.test(mem) &&
    await href(p, '.folds .rows a.link') === '#/sys/practice/ch/apollo-01' && /עוד 12 פרקים נכנסים לכאן/.test(mem), mem);
  const run = await inside(p, 'הרצף וההקפאות');
  check('practice: two weeks of the streak with the days that were practised, and what a freeze is', await p.locator('.folds .wk2 .week').count() === 2 && /יום א/.test(await p.locator('.folds .wk2 .week').last().getAttribute('aria-label')) && /יום חול בלי תרגול מנצל הקפאה אחת/.test(run) && /הקפא/.test(await note(p, 'הרצף וההקפאות')), run);
  await inside(p, 'עשרת הימים הקרובים');
  check('practice: what waits in the next 10 days', await p.locator('.rv-bars > div').count() === 10 && norm(await text(p, '.rv-bars .now b')) === '10');
  const logs = await inside(p, 'התרגולים האחרונים');
  check('practice: the last sessions', /אתמול/.test(logs) && /10 מתוך 12/.test(logs), logs);
  await inside(p, 'תזכורת יומית');
  const gl = await p.getAttribute('#rvG', 'href');
  check('practice: a daily reminder in the calendar, Sunday to Thursday, with a link to today\'s session', /RRULE%3AFREQ%3DDAILY%3BBYDAY%3DSU%2CMO%2CTU%2CWE%2CTH/.test(gl) && decodeURIComponent(gl).includes('/maslul/#/sys/practice/go'), gl);
  await p.fill('#rvAt', '07:45'); await p.dispatchEvent('#rvAt', 'change');
  check('practice: the hour of the reminder is kept, and said on its line', await p.evaluate(() => JSON.parse(localStorage.getItem('campus:course:apollo:remindAt'))) === '07:45' && /T074500/.test(await p.getAttribute('#rvG', 'href')) && await note(p, 'תזכורת יומית') === '07:45');
  const friday = await p.evaluate(() => {                /* asked on a Friday: the first one waits for Sunday, as every other one is on a day of the course */
    const Real = Date, at = new Real(2027, 0, 1, 12).getTime();
    window.Date = class extends Real { constructor(...x) { if (x.length) super(...x); else super(at); } static now() { return at; } };
    const i = document.getElementById('rvAt'); i.dispatchEvent(new Event('input')); window.Date = Real;
    return document.getElementById('rvG').href;
  });
  check('practice: a reminder that is set on a Friday starts on Sunday', /dates=20270103T074500/.test(friday), friday);
  check('practice: no errors', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'system-practice-1440.png'), fullPage: true });

  /* what the progress says before today's session, and after it */
  const told = async () => { await p.evaluate(() => { location.hash = '#/sys/me'; }); await p.waitForSelector('main.mp.lit .mp-f', { timeout: 8000 }).catch(() => {});
    return Object.fromEntries(await p.$$eval('main .mp-f>div', (l) => l.map((e) => [e.querySelector('dt').textContent, parseInt(e.querySelector('dd').textContent, 10)]))); };
  const told0 = await told();
  await p.evaluate(() => { location.hash = '#/sys/practice'; }); await p.waitForSelector(LEAD + ' .btn');

  /* today's session, answered one by one */
  await p.click(LEAD + ' .btn');
  const plan = ['right', 'right', 'wrong', 'idk', 'right'], confs = ['knew', 'hes', 'knew', 'knew', 'guess'], log = [];
  for (let i = 0; i < 3; i++) log.push(await rvAnswer(p, plan[i], confs[i]));
  check('session: every question is a review item of the chapter pages', log.every((x) => x.found), log.filter((x) => !x.found).map((x) => x.t).join(' | '));
  check('session: one question per screen, counted out of 12', log[0].label === '1 מתוך 12' && log[2].label === '3 מתוך 12', log.map((x) => x.label).join(', '));
  check('session: a word on recalling first, at most once', log.reduce((n, x) => n + (x.hint || 0), 0) <= 1);
  check('session: a wrong answer says so, with the right one', /לא בדיוק|לא נכון|התשובה הנכונה/.test(log[2].fb || '') || log[2].open, log[2].fb);
  let mid = await srsOf(p);
  check('session: each answer is kept as it is given (the old page\'s record)', mid.now && mid.now.idx === 3 && mid.now.total === 12 && mid.now.q.length === 9 && mid.now.again.length === 1 && mid.now.res.knew + mid.now.res.hes === 2, J(mid.now && { idx: mid.now.idx, q: mid.now.q.length, again: mid.now.again.length, res: mid.now.res }));
  const a0 = log[0].cur, s0 = (mid.srs.atoms[a0.a] || {});
  check('session: an idea on time answered "ידעתי" goes up a station', a0.k !== 'due' || s0.lvl === (FIRST.indexOf(a0.a) < 6 ? 1 : 2), J({ a: a0, s0 }));
  const a2 = log[2].cur, s2 = mid.srs.atoms[a2.a] || {};
  check('session: a missed idea comes back tomorrow', s2.due === T + 1 && s2.fails === 1, J(s2));
  /* leave in the middle: the session waits, also on the old page */
  await p.click('.ptop a.back');
  await p.waitForSelector(LEAD + ' h1', { timeout: 8000 }).catch(() => {});
  check('session left in the middle: "נשארו 10 שאלות", and the way back', /^נשארו 10 שאלות\. התשובות שלך נשמרו\./.test(await asks(p)) && norm(await text(p, LEAD + ' .btn')) === 'להמשיך', norm(await text(p, LEAD)));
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
  check('session: "להראות לי" shows the answer at once', (log[3].fb || '').length > 10, log[3].fb);
  const retries = log.filter((x) => /עוד ניסיון/.test(x.label || ''));
  check('session: what was missed, not known or guessed returns once at the end', retries.length === 3, log.map((x) => x.label).join(', '));
  await p.waitForSelector('.done-s', { timeout: 8000 }).catch(() => {});
  const end = norm(await text(p, '.done-s')), after = await srsOf(p);
  check('session done: what was built, the day counts, the streak is 3', norm(await text(p, '.done-s h1')) === 'הצינורות מחוברים' && await padIs(p, { pic: '1-3', part: '', n: 2, built: 3, waits: 0, s: '' }) && /3 ימים ברצף/.test(end) && after.srs.days[T] === 1 && after.streak.n === 3 && after.streak.day === T, end);
  check('session done: 9 of 12 recalled right the first time (knew or hesitated)', /9 מתוך 12/.test(end) && after.srs.log[0].d === T && after.srs.log[0].n === 12 && after.srs.log[0].ok === 9, J(after.srs.log[0]));
  check('session done: the saved session is cleared, the activity counted as on the old page', after.now === null && after.act.days[T] === 3 && after.act.xp === 110, J(after.act));
  const ag = log[4].cur, sg = after.srs.atoms[ag.a] || {};
  check('session: a guess never goes up a station', ag.k !== 'due' || sg.lvl === (FIRST.indexOf(ag.a) < 6 ? 0 : 1), J({ ag, sg }));
  check('session: no errors', v.errors.length === 0, v.errors.join(' | '));
  await p.goto(BASE + '/maslul/#/sys/practice', { waitUntil: 'load' });
  await p.waitForSelector(LEAD + ' h1', { timeout: 8000 }).catch(() => {});
  check('practice done today: said so, on to the learning, with one more round on request', norm(await text(p, LEAD + ' h1')) === 'הצינורות מחוברים' && (await padOf(p)).n === 2 && /^#\/sys\/lesson\//.test(await href(p, LEAD + ' .btn')) && await href(p, LEAD + ' .lnk') === '#/sys/practice/go', norm(await text(p, LEAD)));
  await p.goto(BASE + '/maslul/#/sys', { waitUntil: 'load' });
  await p.waitForTimeout(400);
  check('practice done today: the home says so, the streak is 3, and the bar has nothing red', /הושלם להיום/.test(await text(p, 'a.day')) && /רצף של 3 ימים/.test(await text(p, 'a.day')) && !(await p.locator('#bar .badge').count()), await text(p, 'a.day'));

  const told1 = await told();
  check('practice done today: the progress says so: a day more in a row, and more of the ideas are remembered', told0['ימים ברצף'] === 2 && told1['ימים ברצף'] === 3 && told1['נשאר בזיכרון'] > told0['נשאר בזיכרון'], J([told0, told1]));

  /* extra practice of one chapter: never moves the schedule, never counts in the streak */
  const before = await srsOf(p);
  await p.goto(BASE + '/maslul/#/sys/practice/ch/apollo-01', { waitUntil: 'load' });
  const xs = [];
  xs.title = norm(await p.waitForSelector('.ptop-t').then((e) => e.innerText()));
  for (let i = 0; i < 14; i++) { const x = await rvAnswer(p, 'right', 'knew'); xs.push(x); if (!x.found || await p.locator('.done-s').count()) break; }
  await p.waitForSelector('.done-s', { timeout: 8000 }).catch(() => {});
  const xa = await srsOf(p), sameSched = Object.keys(before.srs.atoms).every((a) => xa.srs.atoms[a].lvl === before.srs.atoms[a].lvl && xa.srs.atoms[a].due === before.srs.atoms[a].due);
  check('extra practice: about 10 questions of the chapter, named as extra', xs.length === 10 && xs.title === 'תרגול נוסף, פרק 1' && xs[0].label === '1 מתוך 10' && xs.every((x) => x.found && x.it && x.it.id.startsWith('apollo-01/')), xs.title + ' ' + xs.map((x) => x.label).join(', '));
  check('extra practice: done, the schedule did not move, nothing new in the streak', /לא משנה את מועדי החזרות/.test(await text(p, '.done-s')) && sameSched && J(xa.srs.days) === J(before.srs.days) && xa.srs.log[0].x === 1 && xa.srs.log[0].n === 10, J(xa.srs.log[0]));
  await v.ctx.close();

  /* the kinds of question, one by one: recall then choose, a number, an explanation in words */
  const I1 = Object.values(RBY).filter((it) => it.id.startsWith('apollo-01/'));
  const pickI = (f) => I1.find(f), G = pickI((i) => i.k === 'm' && i.s === 1), N = pickI((i) => i.k === 'n' && i.tol), O = pickI((i) => i.k === 'o' && i.sc && i.sc.length);
  const sess = (list) => ({ day: T, q: list.map((it) => ({ id: it.id, a: it.a[0], k: 'due' })), again: [], total: list.length, idx: 0, res: { knew: 0, hes: 0, guess: 0, miss: 0 }, up: 0, due: list.length, fill: 0 });
  const k = await pr('/maslul/#/sys/practice/go', { rec: { sess: sess([G, N, O]) } });
  const kp = k.page;
  check('stage 1: a word on recalling first; the options are shown, no extra button and no "לבדוק"', await kp.locator('#ask .opts').isVisible() && /קודם מנסים להיזכר/.test(await text(kp, '#ask .hint')) && !(await kp.locator('#pfoot [data-rv="check"]').count()));
  const gok = G.o.findIndex((o) => o[1] === 1);
  await kp.click('#ask .opt[data-opt="' + gok + '"]');
  check('a right answer: "נכון", and how sure (ידעתי, התלבטתי, ניחשתי)', /נכון/.test(await text(kp, '#ask .fb')) && J(await kp.locator('#pfoot [data-out]').allInnerTexts()) === J(['ידעתי', 'התלבטתי', 'ניחשתי']));
  await kp.click('#pfoot [data-out="hes"]');
  await kp.waitForSelector('#ask .numin input');
  check('a number: the unit beside the box', !N.u || norm(await text(kp, '#ask .numin')).includes(norm(N.u)), await text(kp, '#ask .numin'));
  await kp.fill('#ask .numin input', String(N.n + N.tol * 0.9)); await kp.click('#pfoot [data-rv="check"]');
  check('a number within the tolerance of the chapter pages is right', /נכון/.test(await text(kp, '#ask .fb')), String(N.n + N.tol * 0.9));
  await kp.click('#pfoot [data-out="knew"]');
  await kp.waitForSelector('#ask textarea');
  check('an explanation in words: write, then compare', await kp.locator('#pfoot [data-rv="model"]').count() === 1 && await kp.locator('#pfoot [data-rv="check"]').count() === 0);
  await kp.fill('#ask textarea', 'מהירות היא וקטור.'); await kp.click('#pfoot [data-rv="model"]');
  check('an explanation in words: the model answer and what it must hold, then "איך יצא?"', norm(await text(kp, '#rvModel p')) === norm(O.m) && await kp.locator('#rvModel li').count() === O.sc.length && J(await kp.locator('#pfoot [data-out]').allInnerTexts()) === J(['ידעתי', 'חלקית', 'לא ידעתי']));
  await kp.click('#pfoot [data-out="hes"]');
  await kp.waitForSelector('.done-s', { timeout: 8000 }).catch(() => {});
  const ks = await srsOf(kp);
  check('"התלבטתי" and "חלקית" count as recalled, and bring the next review closer', /כל 3 התשובות נכונות|3 מתוך 3/.test(norm(await text(kp, '.done-s'))) && ks.srs.log[0].ok === 3, J(ks.srs.log[0]));
  check('kinds of question: no errors', k.errors.length === 0, k.errors.join(' | '));
  await k.ctx.close();

  /* on a phone */
  const m = await pr('/maslul/#/sys/practice', { width: 390 });
  check('practice on a phone: nothing scrolls sideways, the practice tab is on', await sideways(m.page) <= 0 && await m.page.locator('.tabbar .tab.on[href="#/sys/practice"]').count() === 1);
  if (SHOTS) await m.page.screenshot({ path: join(SHOTS, 'system-practice-390.png'), fullPage: true });
  await m.page.click(LEAD + ' .btn');
  await m.page.waitForSelector('#ask .q-t', { timeout: 8000 }).catch(() => {});
  check('a session on a phone: nothing scrolls sideways', await sideways(m.page) <= 0 && await m.page.locator('#ask .q-t').count() === 1);
  await m.ctx.close();
}

/* ---------- 10d. the progress in the in-person system (#/sys/me): the screen of the campus, on the record of the system ---------- */
if (on('10d', 'the progress in the in-person course')) {
  const J = JSON.stringify, all = C.chapters.reduce((n, c) => n + c.lessons.length, 0);
  const lit = (page) => page.waitForFunction(() => document.querySelector('.mp.sys.lit') && document.querySelector('.sky-me.on'), null, { timeout: 10000 }).catch(() => {});
  async function me(path, o = {}) {
    const v = await open(path, { note: o.note || COHORT, width: o.width, store: Object.assign({ 'etz7-state:solo': partway() }, o.store || meRec()), session: o.session || {}, more: { me: o.acct === undefined ? ME_ACCT : o.acct } });
    await lit(v.page);
    return v;
  }
  const keys = (page) => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter((k) => /^campus:/.test(k)).sort().map((k) => [k, localStorage.getItem(k)])));
  const star = (id) => 'main .mp-map [data-ch="' + id + '"]', said = (page, id) => page.locator(star(id)).getAttribute('aria-label');
  /* the numbers of the screen by their names; how large the stars are; and the rows of a chapter: the name, what is said of it, done, "here", its link */
  const facts = async (page) => Object.fromEntries(await page.$$eval('main .mp-f>div', (l) => l.map((e) => [e.querySelector('dt').textContent, e.querySelector('dd').textContent])));
  const sizes = (page) => page.$$eval('.sky-me .sk-s', (l) => l.map((e) => +e.style.getPropertyValue('--k')));
  const rows = (page, id) => page.$$eval('.of-' + id + ' .tps a', (a) => a.map((x) => ({ n: x.querySelector('.t').textContent, say: x.querySelector('small').textContent.trim(), done: !!x.querySelector('.m .ic'), here: x.classList.contains('here'), u: x.getAttribute('href') })));
  const names = (page) => page.$$eval('.mp-more > .fold', (a) => a.map((x) => x.className.replace('fold ', '')));
  const fold = async (page, cls) => { await page.click('.fold' + cls + ' > summary'); await page.waitForTimeout(350); return norm(await text(page, '.fold' + cls)); };

  /* a commander looks at a trainee's progress (the commanders' system opens #/sys/me/view): the same screen, read only */
  const VW = { name: 'חניכה לדוגמה', state: Object.assign({}, meRec(), { 'campus:apollo-01:done': '{"t1":1,"t2":1}' }), at: new Date(NOW.getTime() - 36e5).toISOString(), back: '#/sys/staff/trainees' };
  const vw = await open('/maslul/#/sys/me/view', { note: BOSS, store: { 'campus:apollo-05:done': '{"t1":1}' }, session: { 'campus-view': J(VW) } });
  await lit(vw.page);
  const vk = await keys(vw.page);
  check('progress, a commander: the trainee\'s name, that it is only for reading, and the way back', norm(await text(vw.page, '.mp-c')) === 'ההתקדמות של חניכה לדוגמה ' + farOf(sysTopics(VW.state, C.chapters), C.chapters).pc && /לצפייה בלבד.*היום ב-09:20/.test(norm(await text(vw.page, '.mp-who'))) && await href(vw.page, '.mp-say > .back') === '#/sys/staff/trainees' && norm(await text(vw.page, '.mp-say > .back')) === 'למערכת המפקדים', norm(await text(vw.page, '.mp-say')));
  check('progress, a commander: the trainee\'s record, not this browser\'s', norm(await text(vw.page, 'main h1')) === '4 מתוך ' + all + ' נושאים' && /תוצאה במבחן התרגול 85/.test(await said(vw.page, 'ap01')) && !(await vw.page.locator(star('ap05')).count()) && (await sizes(vw.page))[4] === (await sizes(vw.page))[5], await text(vw.page, 'main h1'));
  check('progress, a commander: nothing is written to this browser', J(vk) === J({ 'campus:apollo-05:done': '{"t1":1}' }), J(vk));
  check('progress, a commander: nothing to continue, no copy, and none of the trainee\'s links open; the bar marks the commanders\' system', !(await vw.page.locator('.mp-n, [data-me="save"], #main a[href]:not(.back)').count()) && await href(vw.page, '#bar .nav a.nav-i[aria-current="page"]') === '#/sys/staff/today');
  await vw.page.click(star('ap01')); await vw.page.waitForTimeout(300);
  const vr = await rows(vw.page, 'ap01'), vb = await vw.page.locator('.of-ap01').boundingBox();
  check('progress, a commander: a star opens what was done in its chapter, in sight', await vw.page.locator('.me-tp[open] .of-ap01[open]').count() === 1 && vb && vb.y >= 0 && vb.y < 700 && vr.length === ch1.lessons.length + 2 && vr[0].done && !vr[2].done && vr.every((r) => !r.u), J([vb, vr.map((r) => r.say)]));
  check('progress, a commander: no errors', vw.errors.length === 0, vw.errors.join(' | '));
  if (SHOTS) await vw.page.screenshot({ path: join(SHOTS, 'system-me-view-1440.png') });
  await vw.ctx.close();
  const vn = await open('/maslul/#/sys/me/view', { note: BOSS });
  await went(vn.page, '#/sys/staff/trainees', 15000);
  check('progress, a commander, with nothing to show: back to the trainees of the commanders\' system', new URL(vn.page.url()).hash === '#/sys/staff/trainees', vn.page.url());
  await vn.ctx.close();

  /* a first visit: nothing learnt yet */
  const z = await me('/maslul/#/sys/me', { store: {} });
  check('progress before any topic: what will show here, and not one number', norm(await text(z.page, 'main h1')) === 'עוד לא התחלת' && /הנושא הראשון ידליק את הכוכב הראשון/.test(await text(z.page, '.mp-p')) && !/\d/.test(await text(z.page, '.mp-say')), norm(await text(z.page, '.mp-say')));
  check('progress before any topic: the first chapter, and one button to begin', norm(await text(z.page, '.mp-n b')) === ch1.short && norm(await text(z.page, 'main .btn')) === 'להתחיל' && await href(z.page, 'main .btn') === '#/sys/lesson/' + ch1.id + '/open', await href(z.page, 'main .btn'));
  check('progress before any topic: the whole sky with its 13 names, nothing to strengthen, and one row that opens: how it is measured', await z.page.locator('main .mp-map li').count() === 13 && await z.page.locator('#me-gaps').count() === 0 && J(await names(z.page)) === J(['me-how']), J(await names(z.page)));
  check('progress before any topic: no errors', z.errors.length === 0, z.errors.join(' | '));

  /* what is learnt shows here at once: the topic and then the exam are done as a trainee does them, and the places of the menu lead from one to the other */
  const zp = z.page, dark = await sizes(zp), here = async () => { await zp.click('#bar .nav a[href="#/sys/me"], .les-back').catch(() => {}); if (!/#\/sys\/me$/.test(zp.url())) await zp.click('#bar .nav a[href="#/sys/me"]'); await lit(zp); await zp.waitForTimeout(200); };
  await zp.evaluate((h) => { location.hash = h; }, '#/sys/lesson/' + ch1.id + '/' + ch1.lessons[0].id + '/s99'); await inLesson(zp);
  await LS.takeQuiz(zp, quizPool(await pack(ch1.id)), 'right');
  await here();
  const z1 = await facts(zp), k1 = await sizes(zp);
  check('a topic was finished just now: 1 of 69, one topic this week, and its star has grown', norm(await text(zp, 'main h1')) === '1 מתוך ' + all + ' נושאים' && z1['נושא השבוע'] === '1' && k1[0] > dark[0] && k1[1] === dark[1] && /נושא אחד מתוך 4/.test(await said(zp, 'ap01')), J([await text(zp, 'main h1'), z1, dark[0], k1[0]]));
  check('and what is next is the topic after it', norm(await text(zp, '.mp-n b')) === norm(ch1.lessons[1].n) && await href(zp, 'main .btn') === '#/sys/lesson/' + ch1.id + '/' + ch1.lessons[1].id, await text(zp, '.mp-n'));
  await zp.evaluate((h) => { location.hash = h; }, '#/sys/exam/' + ch1.id); await zp.waitForSelector('#pfoot [data-act="next"]', { timeout: 10000 }); await next(zp);
  const xpool = (await pack(ch1.id)).test.filter((q) => q.type === 'mcq' || q.type === 'num');
  for (let k = 0; k < xpool.length; k++) { await answer(zp, xpool, 'right'); await next(zp); }
  await zp.waitForSelector('.done-s', { timeout: 5000 }); await zp.evaluate(() => { location.hash = '#/sys/me'; }); await lit(zp); await zp.waitForTimeout(200);
  const z2 = await facts(zp), k2 = await sizes(zp);
  check('its practice exam was passed just now: the result is a number and stands at the star, and the chapter is whole', z2['במבחן התרגול'] === '100' && norm(await text(zp, star('ap01') + ' small')) === 'מבחן 100' && /^פרק אחד הושלם/.test(norm(await text(zp, '.mp-p'))) && k2[0] > k1[0], J([z2, await text(zp, '.mp-p'), k1[0], k2[0]]));
  check('learning and coming back: no errors', z.errors.length === 0, z.errors.join(' | '));
  await z.ctx.close();

  /* partway: the picture of the record */
  const v = await me('/maslul/#/sys/me');
  const p = v.page, before = await keys(p), num = await facts(p), k = await sizes(p);
  check('progress: it opens from the menu, and is a place of the system', await href(p, '#bar .nav a.nav-i[aria-current="page"]') === '#/sys/me' && norm(await text(p, '#bar .nav a[href="#/sys/me"]')) === 'ההתקדמות שלי');
  const farM = farOf(sysTopics(meRec(), C.chapters), C.chapters), far2 = farOf(sysTopics(meRec(), C.chapters), [ch2]);
  check('progress: how far, in percent and in topics, and in one sentence the chapters and the time that is left', norm(await text(p, '.mp-c')) === 'ההתקדמות שלי ' + farM.pc && norm(await text(p, 'main h1')) === '6 מתוך ' + all + ' נושאים' && /^פרק אחד הושלם, ואחד באמצע\. נשארו \d+ שעות\.$/.test(norm(await text(p, '.mp-p'))) && says(await text(p, '.mp-p'), farM.left), norm(await text(p, '.mp-say')));
  check('progress: the numbers, each one once: the practice exam, what is still remembered, the topics since Sunday, the days in a row (Friday and Saturday kept them)', num['במבחן התרגול'] === '85' && /^\d\d%$/.test(num['נשאר בזיכרון']) && num['נושאים השבוע'] === '2' && num['ימים ברצף'] === '3' && Object.keys(num).length === 4, J(num));
  check('progress: what is next, and one button that goes there', /פרק 2, עצרת באמצע הנושא/.test(norm(await text(p, '.mp-n small'))) && norm(await text(p, '.mp-n b')) === norm(ch2.lessons[2].n) && await href(p, 'main .btn') === '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[2].id && await p.locator('main .btn:visible').count() === 1, norm(await text(p, '.mp-n')));
  check('progress: a star for every chapter: the one whose exam was passed is the largest, one in the middle is smaller, the rest are small and alike', k.length >= 13 && k[0] > k[1] && k[1] > k[2] && k.slice(2, 13).every((x) => x === k[2]), J(k));
  check('progress: beside the stars: the result, how much of the chapter and where the learner is, and nothing at a chapter that did not begin', norm(await text(p, star('ap01') + ' small')) === 'מבחן 85' && norm(await text(p, star('ap02') + ' small')) === 'כאן עכשיו, ' + far2.pc && !(await p.locator(star('ap03') + ' small').count()) && /עוד לא התחלת/.test(await said(p, 'ap03')), norm(await text(p, 'main .mp-map')));
  check('progress: the rows that open, each with its number, and all closed', J(await names(p)) === J(['me-tp', 'me-x', 'me-mem', 'me-time', 'me-ach', 'me-how']) && !(await p.locator('main .fold[open]').count()), J(await names(p)));
  const gaps = await p.$$eval('#me-gaps li a', (a) => a.map((x) => [x.getAttribute('href'), x.querySelector('b').textContent, x.querySelector('small').textContent]));
  check('progress: to strengthen, first: the questions of topic 2.3, not passed yet', gaps.length && gaps[0][0] === '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[2].id && /תוצאה 50/.test(gaps[0][2]), J(gaps[0]));
  check('progress: to strengthen: an idea gone weak, to the practice; what Riki did not understand, to the topic', gaps.some((g) => /נחלש/.test(g[2]) && /^#\/sys\/practice/.test(g[0])) && gaps.some((g) => /ריקי עוד לא הבינה/.test(g[2]) && /^#\/sys\//.test(g[0])), J(gaps));
  check('progress: a topic is named once, and no more than three at once', new Set(gaps.map((g) => g[1])).size === gaps.length && await p.locator('#me-gaps > ul > li').count() <= 3 && (gaps.length > 3) === (await p.locator('#me-gaps .fold').count() === 1), J(gaps.map((g) => g[1])));
  await fold(p, '.me-tp'); await fold(p, '.of-ap01'); await fold(p, '.of-ap02');
  const r1 = await rows(p, 'ap01'), r2 = await rows(p, 'ap02');
  check('progress, topic by topic: only the chapters that began', await p.locator('.me-tp .fold').count() === 2 && r1.length === ch1.lessons.length + 2 && r2.length === ch2.lessons.length + 2, J([r1.length, r2.length]));
  check('progress: chapter 1: at day 30, at day 7, done, done; its practice exam and its result, and the topic to teach Riki', J(r1.slice(0, 4).map((r) => r.say.split(',')[0])) === J(['בשליטה', 'בזיכרון', 'הושלם', 'הושלם']) && r1[4].done && r1[4].say === 'תוצאה 85' && r1[5].say === 'נושא אחד מתוך 4' && /^#\/sys\/riki\/apollo-01\/t\d$/.test(r1[5].u), J(r1.map((r) => r.say)));
  check('progress: chapter 2: two done, one tried (its result and the pass mark) where the learner is, the rest say nothing', J(r2.slice(0, 5).map((r) => r.say)) === J(['הושלם, תוצאה 75', 'הושלם, תוצאה 80', 'תוצאה 50, עוברים מ-80', '', '']) && J(r2.map((r) => r.done)) === J([true, true, false, false, false, false, false]) && r2.findIndex((r) => r.here) === 2 && r2.filter((r) => r.here).length === 1, J(r2));
  check('progress: every row opens what it names', r2[0].u === '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[0].id && r2[5].u === '#/sys/exam/' + ch2.id && r2[6].u === '#/sys/riki/apollo-02/t1', J(r2.map((r) => r.u)));
  const ex = await fold(p, '.me-x');
  check('progress: the practice exams, with the note on what a result is', /^מבחני התרגול מבחן אחד/.test(ex) && ex.includes('פרק 1, ' + ch1.short) && await text(p, '.me-x .pc') === '85' && ex.includes(SYS_NOTE), ex);
  const ideas = Object.keys(JSON.parse(await p.evaluate(() => localStorage.getItem('campus:course:apollo:srs'))).atoms).length, mem = await fold(p, '.me-mem');
  const by = await p.$$eval('.me-mem .pc', (a) => a.map((x) => parseInt(x.textContent, 10)));
  check('progress: the memory counts every idea that is in the practice, by the last repeat it passed', by.reduce((a, b) => a + b, 0) === ideas && new RegExp('^הזיכרון לטווח ארוך ' + ideas + ' רעיונות').test(mem) && /אחרי החזרה של יום 30/.test(mem) && /עוד 274 רעיונות ייכנסו/.test(mem), J(by) + ' / ' + ideas + ' ' + mem);
  const tm = await fold(p, '.me-time');
  check('progress: the time, day by day in the last week, today marked', /^זמן הלמידה שעה ו-30 דקות/.test(tm) && /בשבעת הימים האחרונים: שעה ו-30 דקות/.test(tm) && await p.locator('.me-time .rv-bars > div').count() === 7 && norm(await text(p, '.me-time .rv-bars .now span')) === 'היום', tm);
  const am = await fold(p, '.me-ach'), got = Object.fromEntries(await p.$$eval('.me-ach .me-bdg li', (a) => a.map((x) => [x.querySelector('b').firstChild.data, x.classList.contains('got') && /הושג/.test(x.textContent)]))), order = Object.values(got);
  check('progress: achievements: those that were reached first: the first step, a whole chapter, Riki\'s teacher, a month; not yet 90 or a week', order.length === 11 && order.lastIndexOf(true) < order.indexOf(false) && new RegExp('^הישגים ' + order.filter(Boolean).length + ' מתוך 11').test(am) && got['הצעד הראשון'] && got['פרק שלם'] && got['מורה לריקי'] && got['חודש בזיכרון'] && !got['90 ומעלה'] && !got['שבוע ברצף'], J(got));
  const how = await fold(p, '.me-how');
  check('progress: how it is measured, and that the staff see it; never "ציון" of the course', /הסגל רואה את כל התוצאות/.test(how) && noGrade(await text(p, 'main')), how.slice(0, 200));
  const dl = p.waitForEvent('download', { timeout: 5000 }).catch(() => null);
  await p.click('[data-me="save"]');
  const file = await dl;
  check('progress: a copy of the record downloads', !!file && file.suggestedFilename() === 'apollo-progress.json', file && file.suggestedFilename());
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'system-me-1440.png'), fullPage: true });
  const after = await keys(p), changed = Object.keys(Object.assign({}, before, after)).filter((x) => before[x] !== after[x]);
  check('progress: nothing in the record is written by looking', changed.length === 0, changed.join(', '));
  await p.click(star('ap02')); await p.waitForSelector('.chs button.on', { timeout: 8000 }).catch(() => {});
  check('progress: a star opens the course of the system on its chapter', new URL(p.url()).hash === '#/sys/course' && await p.getAttribute('.chs button.on', 'data-ch') === 'ap02', p.url());
  /* the details of the account are in the settings, as in the campus, with what is only of this course */
  await p.evaluate(() => { location.hash = '#/sys/settings'; }); await p.locator('main.set .fold', { hasText: 'הפרטים שלי' }).locator('summary').click(); await p.waitForSelector('#myAcct .me-kv', { timeout: 5000 }).catch(() => {});
  const ac = norm(await text(p, '#myAcct'));
  check('the settings of the system: my details from the account: name, phone, the course approved and its commanders, and nothing about an affiliation', /נועה לוי/.test(ac) && /050-0000000/.test(ac) && !/גוף ישן|שיוך/.test(ac) && /אושרה/.test(ac) && /מפקדי הקורס/.test(ac), ac);
  check('progress: no errors', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();

  /* no details of the account, and a file that did not arrive */
  const e1 = await me('/maslul/#/sys/me', { acct: null });
  check('progress: no account details: the progress is still shown', norm(await text(e1.page, 'main h1')) === '6 מתוך ' + all + ' נושאים' && await e1.page.locator('main .mp-map li').count() === 13);
  await e1.ctx.close();
  {
    const ctxx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
    await ctxx.addInitScript(() => { if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', '1'); localStorage.setItem('campus-ui', 'new'); });
    await ctxx.addInitScript(standIn, [COHORT, null, null]);
    const pg = await ctxx.newPage();
    let block = true;
    await pg.route(/apollo-me\.json/, (r) => block ? r.abort() : r.continue());
    await pg.goto(BASE + '/maslul/#/sys/me');
    await pg.waitForSelector('[data-me="retry"]', { timeout: 8000 }).catch(() => {});
    check('progress: the data did not arrive: a clear message and a way to try again', norm(await text(pg, 'main h1')) === 'ההתקדמות לא נטענה' && await pg.locator('[data-me="retry"]').count() === 1 && !(await pg.locator('main .app-load').count()));
    block = false;
    await pg.click('[data-me="retry"]'); await lit(pg);
    check('progress: trying again draws the screen', await pg.locator('main .mp-map li').count() === 13 && !(await pg.locator('[data-me="retry"]').count()));
    await ctxx.close();
  }

  /* on a phone the sky is the head of the page: numbers at its stars, then the words, and the chapters as a list */
  const m = await me('/maslul/#/sys/me', { width: 390 });
  const ph = await m.page.evaluate(() => { const b = (q) => document.querySelector(q).getBoundingClientRect(), n = [...document.querySelectorAll('.sky-me .sk-d')].map((e) => e.getBoundingClientRect());
    return { nums: n.length, inside: n.every((x) => x.left >= 0 && x.right <= innerWidth && x.bottom < b('.mp-say').top), apart: n.every((x, i) => n.every((y, j) => j <= i || x.right <= y.left || y.right <= x.left || x.bottom <= y.top || y.bottom <= x.top)),
      over: b('.mp-n .btn').bottom < b('.tabbar').top, order: ['.mp-w', '#me-gaps', '.mp-map', '.mp-more'].map((q) => Math.round(b(q).top)), rows: [...document.querySelectorAll('.mp-map a, .me-gs a, .mp-more summary')].filter((e) => e.offsetParent).every((e) => e.getBoundingClientRect().height >= 44) }; });
  check('progress on a phone: nothing scrolls sideways, the tab "ההתקדמות" is on', await sideways(m.page) <= 0 && await m.page.locator('.tabbar .tab.on[href="#/sys/me"]').count() === 1);
  check('progress on a phone: a number at every star, the button over the tabs, then what to strengthen, the chapters as a list and the rows that open, each one easy to press', ph.nums === 13 && ph.inside && ph.apart && ph.over && ph.order.every((y, i, a) => !i || y > a[i - 1]) && ph.rows, J(ph));
  if (SHOTS) await m.page.screenshot({ path: join(SHOTS, 'system-me-390.png'), fullPage: true });
  await m.ctx.close();
}

/* ---------- 10e. Riki in the in-person system (#/sys/riki) ----------
   Three screens: her place (a mistake of hers, and one button), the talk (…/go) and how it ended. */
if (on('10e', 'Riki')) {
  const J = JSON.stringify;
  const RC1 = RKD.chapters[0], TP = RC1.topics[1], PS = RKD.personas;    /* apollo-01 / t2 */
  const ALL = RKD.chapters.reduce((a, c) => a + c.topics.length, 0);
  /* chapter 1 passed; lessons 2.1 and 2.2 passed; Riki taught lesson 1.1 (proven, 90) and checked 1.2 alone (60) */
  const rkStore = (more = {}) => Object.assign({
    'campus:apollo-01:done': J({ t1: 1, t2: 1, t3: 1, t4: 1 }), 'campus:apollo-02:done': J({ t1: 1, t2: 1 }),
    'campus:apollo-01:quiz:t1': '1', 'campus:apollo-01:quiz:t2': '0.875', 'campus:apollo-02:quiz:t1': '0.75', 'campus:apollo-02:quiz:t2': '0.8',
    'campus:course:apollo:riki': J({ v: 1, topics: { 'apollo-01/t1': { best: 0.9, n: 2, proven: '2026-12-10T08:00:00Z', last: { t: '2026-12-10T08:00:00Z', persona: 'new', mode: 'ai', score: 0.9 } }, 'apollo-01/t2': { self: 0.6, n: 1, last: { t: '2026-12-12T08:00:00Z', persona: 'manager', mode: 'self', score: 0.6 } } } })
  }, more);
  /* the service of Riki, answered here: status, turn, judge; every call is kept. o.judgeFail: how many times the judge does not answer first; o.weak: she did not understand */
  function service(o = {}) {
    const calls = [];
    let n = 0, down = o.judgeFail || 0;
    const handler = async (route) => {
      const q = route.request();
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'content-type, authorization', 'access-control-allow-methods': 'POST, OPTIONS' };
      if (q.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      const b = JSON.parse(q.postData() || '{}');
      calls.push({ b, auth: q.headers().authorization || '' });
      let status = 200, j;
      if (b.action === 'status') j = o.status || { ready: true, model: 'm' };
      else if (b.action === 'turn') { if (o.turnFail) { status = 429; j = { error: o.turnFail }; } else { j = { say: 'רשמתי. ואם אין כוח בכלל? ' + (++n), note: 'הערה ' + n, emotion: 'happy' }; } }
      else if (b.action === 'judge' && down-- > 0) { status = 502; j = { error: 'upstream' }; }
      else if (b.action === 'judge') {
        const T0 = RKD.chapters.find((c) => c.id === b.chapter).topics.find((x) => x.id === b.topic), hs = holesOf(T0, b.persona);
        j = { score: o.weak ? 0.4 : 0.8, pass: !o.weak, worked: 'הדוגמה עבדה.', missing: 'חסר הכיוון.', next: 'ללמד שוב.',
          holes: hs.map((h, i) => ({ id: h.id, belief: h.belief, fix: h.fix, anchor: h.anchor, closed: i > 0, quote: i > 0 ? 'ציטוט ' + i : '' })),
          quiz: T0.quiz.map((x, i) => ({ id: x.id, q: x.q, a: x.a, anchor: x.anchor, ok: i > 0, riki: i > 0 ? 'מהמחברת' : '' })) };
      }
      if (j && j.error && status === 200) status = 401;
      await route.fulfill({ status, contentType: 'application/json', headers: cors, body: J(j || { error: 'bad' }) });
    };
    return { calls, handler };
  }
  const holesOf = (tp, pid) => tp.personas[pid].map((id) => tp.holes.find((h) => h.id === id));
  const asks = (h) => norm(h.belief.replace(/\.$/, '') + ', נכון?');       /* a mistake, as she says it */
  async function rk(path, o = {}) {
    const svc = o.svc || service(o);
    const v = await open(path, { note: o.note || COHORT, width: o.width, scheme: o.scheme, motion: o.motion, store: Object.assign({ 'etz7-state:solo': partway() }, o.store || rkStore()), session: o.session || {}, riki: svc.handler });
    await v.page.waitForSelector('.plc.rk .lead h1', { timeout: 10000 }).catch(() => {});
    if (o.asked !== false) for (let i = 0; i < 40 && !svc.calls.some((c) => c.b.action === 'status'); i++) await v.page.waitForTimeout(50);      /* she was asked whether she can answer today */
    await v.page.waitForTimeout(150);
    return Object.assign(v, { svc });
  }
  const riki = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('campus:course:apollo:riki') || 'null'));
  const kept = (page) => page.evaluate(() => JSON.parse(sessionStorage.getItem('apollo:talk') || 'null'));
  const place = (page) => page.waitForSelector('.plc.rk .lead h1', { timeout: 6000 }).catch(() => {});
  const begin = async (page) => { await page.click('.plc.rk [data-rk="go"]'); await page.waitForSelector('.rk-l.her', { timeout: 5000 }).catch(() => {}); };
  const HER = '.rk-l.her:not(.wait,.err)';
  async function tell(page, words, key) {
    const n = await page.locator(HER).count();
    await page.fill('#rk-in', words);
    if (key) await page.press('#rk-in', key); else await page.click('[data-rk-send]');
    await page.waitForFunction(([q, k]) => document.querySelectorAll(q).length > k, [HER, n], { timeout: 5000 }).catch(() => {});
  }
  const ended = (page, h) => page.waitForFunction((t) => { const e = document.querySelector('.done-s h1'); return e && e.textContent.replace(/\u00a0/g, ' ').includes(t); }, h, { timeout: 6000 }).catch(() => {});

  const sh = await open('/maslul/#/sys', { note: COHORT, store: rkStore() });
  await sh.page.click('#bar [data-who]');
  check('Riki: the menu of the letter opens it', await sh.page.locator('#whoMenu a.menu-i[href="#/sys/riki"]').count() === 1);
  await sh.ctx.close();
  check('Riki: no text of hers carries raw code', !/<\/?[a-z]/i.test(J(RKD.chapters)), (J(RKD.chapters).match(/.{0,40}<\/?[a-z].{0,40}/i) || [''])[0]);

  /* her place */
  const h = await rk('/maslul/#/sys/riki'), hp = h.page, T22 = RKD.chapters[1].topics[1];
  check('Riki: she says a mistake of the last topic that was passed and never taught (2.2), and one button answers it', norm(await text(hp, '.plc.rk .lead h1')) === '״' + asks(holesOf(T22, PS[0].id)[0]) + '״'
    && norm(await text(hp, '.plc.rk .lead')).includes(norm(T22.title)) && await href(hp, '.plc.rk .acts .btn') === '#/sys/riki/apollo-02/t2/go' && await hp.locator('.plc.rk .lead .btn').count() === 1, await text(hp, '.plc.rk .lead'));
  const face = await hp.evaluate(() => [...document.querySelectorAll('.plc.rk .trip .rk-av img')].filter((i) => getComputedStyle(i).opacity === '1').map((i) => [i.dataset.m, i.complete && i.naturalWidth > 0]));
  check('Riki: her picture stands there, one of the three', J(face) === J([['curious', true]]), J(face));
  const moods = await hp.evaluate(() => [...document.querySelectorAll('.plc.rk .trip .rk-av img')].map((i) => [i.dataset.m, i.complete && i.naturalWidth === +i.getAttribute('width') && i.naturalHeight === +i.getAttribute('height')]));
  check('Riki: the pictures of her three moods are here before the talk, in one size', J(moods) === J([['curious', true], ['happy', true], ['confused', true]]), J(moods));
  const st0 = h.svc.calls.find((c) => c.b.action === 'status');
  check('Riki: the service is asked, with the sign-in token, the course and this device', st0 && st0.auth === 'Bearer test' && st0.b.course === 'apollo' && /^[0-9a-f]{24}$/.test(st0.b.device || ''), J(st0));
  check('Riki: beside the button, before the first word: where the words go, and what not to write', /Anthropic/.test(await text(hp, '[data-rk-note]')) && /אל תכתבו לריקי מידע אישי, מסווג או מבצעי/.test(await text(hp, '[data-rk-note]')) && await hp.evaluate(() => document.querySelector('[data-rk-note]').getBoundingClientRect().bottom <= innerHeight), await text(hp, '[data-rk-note]'));
  const rows = () => hp.$$eval('.plc.rk > .folds > .fold > summary', (l) => l.map((e) => [e.querySelector('b').textContent, e.querySelector('.num').textContent.replace(/\u00a0/g, ' '), e.parentNode.open]));
  check('Riki: under it three rows that open: who learns today, the topics, how it works', J(await rows()) === J([['ריקי היום', PS[0].n, false], ['כל הנושאים', 'ריקי הבינה 1 מתוך ' + ALL, false], ['איך זה עובד', '', false]]), J(await rows()));
  await hp.click('.me-tp > summary'); await hp.click('.of-ap01 > summary');
  const li = (c, i) => hp.locator('.of-' + c + ' .tps li').nth(i);
  check('Riki: every topic, chapter by chapter', await hp.locator('.me-tp .fold').count() === RKD.chapters.length && await hp.locator('.me-tp .tps a').count() === ALL && /1 מתוך 4/.test(await text(hp, '.of-ap01 summary')), await text(hp, '.of-ap01 summary'));
  check('Riki: a topic that she understood, one that was checked alone, and one that waits', /ריקי הבינה, 90%/.test(norm(await li('ap01', 0).innerText())) && await li('ap01', 0).locator('.m .ic').count() === 1 && /הערכה עצמית, 60%/.test(norm(await li('ap01', 1).innerText())) && await li('ap01', 1).locator('a.redo').count() === 1 && /עוד לא לימדת/.test(norm(await li('ap01', 2).innerText())), norm(await text(hp, '.of-ap01 .tps')));
  check('Riki: a topic that was not passed yet is said to be so, and is open', /עוד לא עברת את הנושא/.test(norm(await hp.locator('.of-ap02 .tps li').nth(2).textContent())) && await hp.locator('.of-ap02 .tps li a').nth(2).getAttribute('href') === '#/sys/riki/apollo-02/t3');
  await hp.evaluate(() => window.dispatchEvent(new StorageEvent('storage', { key: 'campus:apollo-01:read' }))); await hp.waitForTimeout(150);
  check('Riki: a change from another tab leaves the rows open', await hp.locator('.me-tp[open] .of-ap01[open]').count() === 1);
  check('Riki: no errors, nothing outside but the service', h.errors.length === 0 && h.outside.every((x) => x === RIKI_SVC), h.errors.join(' | ') + ' ' + h.outside.join(' '));
  if (SHOTS) await hp.screenshot({ path: join(SHOTS, 'system-riki-1440-dark.png'), fullPage: true });
  await h.ctx.close();

  /* a talk from its first word to its end */
  const t = await rk('/maslul/#/sys/riki/apollo-01/t2'), p = t.page;
  const who = () => p.evaluate(() => [document.querySelector('.rk-day summary .num').textContent, document.querySelector('.rk-day [aria-checked="true"]').getAttribute('data-rk-p')]);
  check('Riki: a topic by its address: somebody new since the last talk, with her mistake', J(await who()) === J([PS[0].n, PS[0].id]) && await p.locator('.rk-day [role="radio"]').count() === PS.length && norm(await text(p, '.plc.rk .lead h1')) === '״' + asks(holesOf(TP, PS[0].id)[0]) + '״', J(await who()));
  check('Riki: the way back to the topic, at its place', await href(p, '.plc.rk .acts .lnk') === '#/sys/lesson/' + ch1.id + '/' + ch1.lessons[1].id);
  await p.click('.rk-day > summary'); await p.click('.rk-day [data-rk-p="' + PS[1].id + '"]');
  const holes = holesOf(TP, PS[1].id);
  await p.waitForFunction((x) => document.querySelector('.plc.rk .lead h1').textContent.replace(/[\u2060-\u2069]/g, '').replace(/\u00a0/g, ' ').includes(x), holes[0].belief.replace(/\.$/, '').slice(0, 12), { timeout: 3000 }).catch(() => {});
  check('Riki: another one learns today, with a mistake of her own, and the row closes', J(await who()) === J([PS[1].n, PS[1].id]) && norm(await text(p, '.plc.rk .lead h1')) === '״' + asks(holes[0]) + '״' && await p.locator('.rk-day[open]').count() === 0, J(await who()) + ' ' + await text(p, '.plc.rk .lead h1'));
  await begin(p);
  check('Riki, the talk: she opens with who she is and her first mistake', norm(await text(p, '.rk-l.her')).includes(asks(holes[0])) && norm(await text(p, '.rk-l.her')).includes('אני ריקי, ' + norm(PS[1].who.replace(/,.*$/, ''))), await text(p, '.rk-l.her'));
  check('Riki, the talk: one screen for one thing: no menu, and the way back says where to', await p.locator('#bar, .tabbar').count() === 0 && /לריקי/.test(await text(p, '.ptop .back')) && await href(p, '.ptop .back') === '#/sys/riki/apollo-01/t2');
  check('Riki, the talk: there is no way to finish before three explanations, and the bar says how many are left', await p.locator('[data-rk="finish"]').count() === 0 && /עוד 3 הסברים/.test(norm(await text(p, '.ptop .left'))), await text(p, '.ptop .left'));
  for (let k = 1; k <= 3; k++) await tell(p, 'הסבר מספר ' + k, k === 1 ? 'Enter' : '');
  const turns = t.svc.calls.filter((c) => c.b.action === 'turn');
  check('Riki, the talk: each explanation goes to the service, with the talk and the notebook', turns.length === 3 && turns[2].b.chapter === 'apollo-01' && turns[2].b.topic === 't2' && turns[2].b.persona === PS[1].id && turns[2].b.message === 'הסבר מספר 3' && turns[2].b.notebook.length === 2 && turns[2].b.history.length === 5, J(turns.map((c) => c.b.message)));
  check('Riki, the talk: her answers, what she wrote down, and her mood', await p.locator(HER).count() === 4 && await p.locator('.rk-l.me').count() === 3 && await p.locator('.rk-nt').count() === 3 && await p.locator('.trip .rk-av').getAttribute('data-emotion') === 'happy' && await p.locator('.rk-l.wait').count() === 0);
  await p.evaluate(() => window.dispatchEvent(new StorageEvent('storage', { key: 'campus:apollo-01:read' }))); await p.waitForTimeout(150);
  check('Riki, the talk: a change from another tab does not wipe it', await p.locator('.rk-l').count() === 7);
  check('Riki, the talk: now it can end', await p.locator('[data-rk="finish"]').count() === 1 && /אפשר לסיים/.test(await text(p, '.ptop .left')));
  /* what was explained is not lost: not when the page is drawn again, and not when one goes back */
  await p.fill('#rk-in', 'ועוד מילה'); await p.reload(); await p.waitForSelector('.rk-l.her', { timeout: 8000 }).catch(() => {});
  check('Riki, the talk: after the page was opened again it goes on, with the words that were not sent', await p.locator('.rk-l').count() === 7 && await p.inputValue('#rk-in') === 'ועוד מילה' && await p.locator('[data-rk="finish"]').count() === 1, String(await p.locator('.rk-l').count()));
  await p.click('.ptop .back'); await place(p);
  check('Riki: a talk that was left in the middle waits at her place, and in the list', /השיחה מחכה לך/.test(await text(p, '.plc.rk .lead h1')) && await p.locator('[data-rk="anew"]').count() === 1 && await p.locator('.rk-day').count() === 0 && /השיחה מחכה לך/.test(await p.locator('.of-ap01 .tps li').nth(1).textContent()), await text(p, '.plc.rk .lead'));
  await p.click('.plc.rk .acts .btn'); await p.waitForSelector('.rk-l.her', { timeout: 5000 }).catch(() => {});
  check('Riki: and goes on from there', await p.locator('.rk-l').count() === 7);
  await p.click('[data-rk="finish"]'); await ended(p, 'ריקי הבינה');
  const jd = t.svc.calls.find((c) => c.b.action === 'judge');
  check('Riki, the end: the judge reads the talk and the notebook', jd && jd.b.history.length === 7 && jd.b.notebook.length === 3, J(jd && jd.b).slice(0, 200));
  check('Riki, the end: one sentence, one number, and the words of the judge', norm(await text(p, '.done-s h1')) === 'ריקי הבינה' && /80%/.test(await text(p, '.done-s')) && await p.locator('.rk-words p').count() === 3 && await p.locator('.trip .rk-av').getAttribute('data-emotion') === 'happy', await text(p, '.done-s'));
  const folds = await p.$$eval('.done-s .fold', (l) => l.map((d) => [d.querySelector('b').textContent, d.querySelector('.num').textContent.replace(/\u00a0/g, ' '), d.open, d.querySelectorAll('li.ok').length, d.querySelectorAll('li.no').length]));
  check('Riki, the end: her mistakes and the quiz from the notebook, in two rows that open', J(folds) === J([['הטעויות של ריקי', (holes.length - 1) + ' מתוך ' + holes.length + ' תוקנו', false, holes.length - 1, 1], ['הבוחן מהמחברת', (TP.quiz.length - 1) + ' מתוך ' + TP.quiz.length, false, TP.quiz.length - 1, 1]]), J(folds));
  const back = await p.$$eval('.done-s .ex-rev a', (a) => a.map((x) => x.getAttribute('href')));
  check('Riki, the end: what is missing leads to a step of the topic', back.length === 2 && back.every((x) => /^#\/sys\/lesson\/ap01\/L2(\/s\d+)?$/.test(x)), J(back));
  check('Riki, the end: never "ציון"', noGrade(await p.locator('main').textContent()));
  const R = await riki(p), rr = R.topics['apollo-01/t2'];
  check('Riki, the record: the best AI result, proven, the self-check kept, the history', rr.best === 0.8 && !!rr.proven && rr.self === 0.6 && rr.n === 2 && rr.hist.length === 1 && rr.hist[0].mode === 'ai' && rr.last.persona === PS[1].id && rr.gaps.length === 2, J(rr).slice(0, 220));
  const act = await p.evaluate(() => JSON.parse(localStorage.getItem('campus:course:apollo:act') || 'null'));
  check('Riki, the record: the talk counts for the day', act && act.days && act.days[T] >= 3, J(act));
  check('Riki, the record: a talk that ended is not kept in the browser', await kept(p) === null, J(await kept(p)));
  if (SHOTS) await p.screenshot({ path: join(SHOTS, 'system-riki-report-1440-dark.png'), fullPage: true });
  const un = await under(p); check('Riki, the end: with the rows open the words pass under the bar, not over its words', !un.length, un.slice(0, 3).join(' | '));
  check('Riki, the end: on to the next topic', await href(p, '.done-s .acts .btn') === '#/sys/riki');
  await p.evaluate(() => { location.hash = '#/sys/riki/apollo-01/t2'; }); await place(p);
  check('Riki: the same topic again, with the next of the three, and the best result until now', J(await who()) === J([PS[2 % PS.length].n, PS[2 % PS.length].id]) && /80%/.test(await text(p, '.plc.rk .lead')), J(await who()));
  await p.evaluate(() => { location.hash = '#/sys/riki/apollo-01/t2/go'; }); await went(p, '#/sys/riki/apollo-01/t2'); await place(p);
  check('Riki: the address of a talk that is over leads to her place, where the words on privacy stand', await p.evaluate(() => location.hash) === '#/sys/riki/apollo-01/t2' && await p.locator('[data-rk-note]').count() === 1);
  check('Riki: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.ctx.close();

  /* the judge does not answer: the talk is kept, and is judged again. Then: she did not understand yet */
  const w = await rk('/maslul/#/sys/riki/apollo-02/t2', { judgeFail: 2, weak: true }), wp = w.page;
  await begin(wp); for (let k = 1; k <= 3; k++) await tell(wp, 'הסבר ' + k);
  await wp.click('[data-rk="finish"]'); await ended(wp, 'הבדיקה לא הצליחה');
  check('Riki, no judge: a clear message, to ask again or to check alone, and nothing is lost', await wp.locator('[data-rk="rejudge"]').count() === 1 && await wp.locator('[data-rk="alone"]').count() === 1 && ((await kept(wp) || {}).t || {})['apollo-02/t2'].log.length === 7 && !(await riki(wp)).topics['apollo-02/t2'], await text(wp, '.done-s'));
  await wp.click('[data-rk="rejudge"]'); await wp.waitForFunction(() => !document.querySelector('.rk-exam'), null, { timeout: 5000 }).catch(() => {}); await wp.waitForTimeout(100); await ended(wp, 'הבדיקה לא הצליחה');
  await wp.click('[data-rk="rejudge"]'); await ended(wp, 'ריקי עוד לא הבינה');
  check('Riki, not yet: the button leads to the first thing that is missing, and beside it to teach again', /40%/.test(await text(wp, '.done-s')) && /^#\/sys\/lesson\/ap02\/L2(\/s\d+)?$/.test(await href(wp, '.done-s .acts .btn')) && await href(wp, '.done-s .acts .lnk') === '#/sys/riki/apollo-02/t2', await text(wp, '.done-s'));
  const W2 = (await riki(wp)).topics['apollo-02/t2'];
  check('Riki, not yet: the record says so', W2.best === 0.4 && !W2.proven && W2.gaps.length === 2 && await kept(wp) === null, J(W2));
  await w.ctx.close();

  /* the quota is used: the message is kept, and the talk goes on as a self-check */
  const q = await rk('/maslul/#/sys/riki/apollo-02/t1', { turnFail: 'quota_device' });
  await begin(q.page);
  await q.page.fill('#rk-in', 'הסבר שלא הגיע'); await q.page.click('[data-rk-send]');
  await q.page.waitForSelector('.rk-l.err', { timeout: 5000 }).catch(() => {});
  check('Riki, the quota: a clear message, the text kept to send again', /מכסת השיחות שלך עם ריקי להיום נגמרה/.test(await text(q.page, '.rk-l.err')) && await q.page.inputValue('#rk-in') === 'הסבר שלא הגיע' && await q.page.locator('.rk-l.me').count() === 0 && await q.page.locator('[data-rk="toself"]').count() === 1, await text(q.page, '.rk-log'));
  await q.page.click('[data-rk="toself"]'); await q.page.waitForFunction((x) => document.querySelectorAll(x).length === 2, HER, { timeout: 3000 }).catch(() => {});
  check('Riki, the quota: the same words go on as a self-check', /תרגול עצמי/.test(await text(q.page, '.rk-tip')) && await q.page.locator('.rk-l.me').count() === 1 && await q.page.locator(HER).count() === 2 && await q.page.locator('.rk-l.err').count() === 0);
  await q.ctx.close();

  /* no service: a self-check from start to end */
  const s = await rk('/maslul/#/sys/riki/apollo-02/t1', { status: { ready: false, why: 'not_configured' } }), sp = s.page, T21 = RKD.chapters[1].topics[0], h21 = holesOf(T21, PS[0].id);
  await sp.waitForFunction(() => /עוד לא הופעל/.test(document.querySelector('[data-rk-note]').textContent), null, { timeout: 5000 }).catch(() => {});
  check('Riki alone: why, and what happens instead, before the first word', /השרת של ריקי עוד לא הופעל/.test(await text(sp, '[data-rk-note]')) && /שאלות קבועות/.test(await text(sp, '[data-rk-note]')), await text(sp, '[data-rk-note]'));
  await begin(sp); for (let k = 1; k <= 3; k++) await tell(sp, 'תשובה ' + k);
  check('Riki alone: questions that were prepared, nothing sent anywhere', s.svc.calls.filter((c) => c.b.action !== 'status').length === 0 && await sp.locator(HER).count() === 4 && norm(await sp.locator(HER).nth(1).innerText()).includes(asks(h21[1])));
  await sp.click('[data-rk="finish"]'); await sp.waitForSelector('#pfoot .rate', { timeout: 5000 }).catch(() => {});
  const one = async () => norm(await text(sp, '#ask'));
  check('Riki alone: one mistake at a time, what was said to it beside the right explanation', (await one()).includes(norm(h21[0].belief.replace(/\.$/, ''))) && (await one()).includes('תשובה 1') && (await one()).includes(norm(h21[0].fix)) && norm(await text(sp, '.ptop .left')) === '1 מתוך ' + (h21.length + T21.quiz.length), await one());
  await sp.click('#pfoot .rate [data-v="0"]'); for (let k = 1; k < h21.length; k++) await sp.click('#pfoot .rate [data-v="1"]');
  check('Riki alone: then the questions of her notebook, answered from memory: the answer comes after a press', (await one()).includes(norm(T21.quiz[0].q)) && !(await one()).includes(norm(T21.quiz[0].a)) && await sp.locator('#pfoot .rate').count() === 0, await one());
  for (let k = 0; k < T21.quiz.length; k++) { await sp.click('[data-rk="show"]'); if (!k) check('Riki alone: and there it is', (await one()).includes(norm(T21.quiz[0].a)), await one()); await sp.click('#pfoot .rate [data-v="1"]'); }
  await ended(sp, 'נראה טוב');
  check('Riki alone: how it ended, said to be a self-check', /נראה טוב/.test(await text(sp, '.done-s h1')) && /הערכה עצמית: 83%/.test(norm(await text(sp, '.done-s'))) && /מה לחזק/.test(await text(sp, '.done-s .fold summary')) && /דבר אחד/.test(await text(sp, '.done-s .fold summary')) && await sp.locator('.done-s .fold li').count() === 1, await text(sp, '.done-s'));
  const S2 = (await riki(sp)).topics['apollo-02/t1'];
  check('Riki alone: stored apart, never as proven', S2.self === 0.83 && S2.best == null && !S2.proven && S2.hist[0].mode === 'self' && S2.gaps.length === 1, J(S2));
  check('Riki alone: no errors', s.errors.length === 0, s.errors.join(' | '));
  await s.ctx.close();

  /* an account the service does not take yet */
  const a = await rk('/maslul/#/sys/riki', { status: { error: 'register' } });
  await a.page.waitForSelector('[data-rk-note] a', { timeout: 5000 }).catch(() => {});
  check('Riki: an account to complete: what to do, and the link', /צריך קודם להיכנס לקמפוס/.test(await text(a.page, '[data-rk-note]')) && await href(a.page, '[data-rk-note] a') === '../account/index.html', await text(a.page, '[data-rk-note]'));
  await a.ctx.close();
  const u = await rk('/maslul/#/sys/riki/apollo-01/t99');
  await went(u.page, '#/sys/riki');
  check('Riki: an unknown topic goes to her place', await u.page.evaluate(() => location.hash) === '#/sys/riki');
  await u.ctx.close();
  /* nothing was learnt yet: no zeros and nothing to choose, only the way to the first topic */
  const z = await rk('/maslul/#/sys/riki', { store: { 'etz7-state:solo': '{}' }, asked: false });
  check('Riki, a first visit: she waits for the first explanation, and the button begins the course', /ריקי מחכה להסבר הראשון שלך/.test(norm(await text(z.page, '.plc.rk .lead h1'))) && await href(z.page, '.plc.rk .acts .btn') === '#/sys/lesson/' + ch1.id + '/open' && await z.page.locator('.rk-day').count() === 0 && norm(await text(z.page, '.me-tp > summary .num')) === ALL + ' נושאים', await text(z.page, '.plc.rk'));
  await z.ctx.close();
  {
    const ctxx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
    await ctxx.addInitScript(() => { if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', '1'); localStorage.setItem('campus-ui', 'new'); });
    await ctxx.addInitScript(standIn, [COHORT, null, null]);
    const pg = await ctxx.newPage();
    let block = true;
    await pg.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
    await pg.route(/apollo\/riki\/data\.json/, (r) => block ? r.abort() : r.continue());
    await pg.goto(BASE + '/maslul/#/sys/riki');
    await pg.waitForFunction(() => /לא נטענה/.test((document.querySelector('.plc.rk h1') || {}).textContent || ''), null, { timeout: 8000 }).catch(() => {});
    check('Riki: the data did not arrive: a clear message and a way to try again', /ריקי לא נטענה/.test(await text(pg, '.plc.rk h1')) && /לנסות שוב/.test(await text(pg, '.plc.rk .acts .btn')), await text(pg, '.plc.rk .lead'));
    block = false;
    await pg.click('.plc.rk .acts .btn');
    await pg.waitForSelector('.plc.rk .me-tp', { timeout: 8000 }).catch(() => {});
    check('Riki: trying again draws it', await pg.locator('.plc.rk .me-tp').count() === 1);
    await ctxx.close();
  }

  /* a lesson opens at a step (the links of Riki and the personal area) */
  const ls3 = await open('/maslul/#/sys/lesson/' + ch1.id + '/' + ch1.lessons[1].id + '/s3', { note: COHORT, store: rkStore() });
  await inLesson(ls3.page);
  check('a link to a place in a topic opens there', /^צעד 3 מתוך/.test(norm(await text(ls3.page, LK + ' h2.les-of'))), await text(ls3.page, LK));
  await ls3.ctx.close();

  /* a new line moves the lines that stand there: they set out from where they are */
  const g = await rk('/maslul/#/sys/riki/apollo-01/t2', { motion: 'no-preference' });
  await begin(g.page); await g.page.waitForTimeout(500); await g.page.fill('#rk-in', 'הסבר ראשון');
  const way = await g.page.evaluate(async () => {
    const top = () => Math.round(document.querySelector('.rk-l').getBoundingClientRect().top), from = top();
    document.querySelector('[data-rk-send]').click(); const first = top();
    await new Promise((r) => setTimeout(r, 450)); return { from, first, to: top() };
  });
  check('Riki, the talk: the lines that stood there go to their new place and do not jump', Math.abs(way.first - way.from) <= 2 && way.from - way.to > 20, J(way));
  await g.ctx.close();

  /* on a phone: from the first explanation on it belongs to the words, and she stands small in the bar */
  for (const look of ['dark', 'light']) {
    const m = await rk('/maslul/#/sys/riki/apollo-01/t2', { width: 390, store: rkStore(look === 'light' ? { 'campus:look': '{"m":"light"}' } : {}) }), mp = m.page;
    const at = () => mp.evaluate(() => { const b = (e) => { const r = e && e.getBoundingClientRect(); return r && r.width ? [Math.round(r.top), Math.round(r.bottom)] : null; }, q = (x) => b(document.querySelector(x)); return { h: innerHeight, big: q('.trip .rk-av'), small: q('.ptop-f'), box: q('.rk-box'), last: b([...document.querySelectorAll('.rk-l')].pop()), fin: q('[data-rk="finish"]'), top: q('.ptop') }; });
    await begin(mp); const a0 = await at();
    check(`Riki on a phone (${look}): her first words under her face, and the line to write in at the foot`, a0.big && !a0.small && a0.last[0] >= a0.big[1] - 4 && a0.box[1] <= a0.h && a0.box[0] > a0.last[1], J(a0));
    for (let k = 1; k <= 3; k++) await tell(mp, 'הסבר ארוך יותר על כוחות ותאוצה, מספר ' + k);
    const a1 = await at();
    check(`Riki on a phone (${look}): nothing sideways; the last words, the way to finish and the line are in view after a long talk`, await sideways(mp) <= 0 && !a1.big && !!a1.small && a1.last[0] >= a1.top[1] - 4 && a1.fin && a1.fin[0] >= a1.last[1] && a1.box[0] >= a1.fin[1] && a1.box[1] <= a1.h, J(a1));
    if (SHOTS) await mp.screenshot({ path: join(SHOTS, 'system-riki-390-' + look + '.png') });
    await m.ctx.close();
  }
}

/* ---------- 11. widths ---------- */
if (on('11', 'widths')) {
  const J = JSON.stringify;
  const PAGES = ['/maslul/', '/maslul/#/course/apollo', '/maslul/#/in-person', '/maslul/#/sys', '/maslul/#/sys/course', '/maslul/#/sys/schedule', '/maslul/#/sys/practice', '/maslul/#/sys/checkin', '/maslul/#/practice', '/maslul/#/me', '/maslul/#/courses', '/maslul/#/settings',
    '/maslul/#/sys/practice/go', '/maslul/' + lessonHash(ch2, ch2.lessons[2]), '/maslul/#/exam/' + ch1.id, '/maslul/#/sys/me', '/maslul/#/sys/riki', '/maslul/#/sys/riki/apollo-01/t2', '/maslul/#/sys/riki/apollo-01/t2/go'];
  /* what a screen shows once it is ready; a screen that never gets there fails here, and not somewhere below */
  const READY = [[/sys\/schedule$/, '.sc-board'], [/checkin$/, '.ci-hist'], [/sys\/me$/, 'main.mp.sys.lit .mp-more'], [/sys\/riki.*\/go$/, '.rk-talk .rk-l'], [/sys\/riki/, 'main.plc.rk .lead h1'], [/lesson\//, '.les-page[data-k]'], [/exam\//, '#ask .done-s'], [/practice\/go$/, '#ask .q-t'],
    [/practice$/, 'main.plc .lead h1'], [/#\/me$/, 'main.mp.lit .mp-map a'], [/courses$/, 'main.walls .win'], [/settings$/, 'main.set .set-go'], [/settings\/look$/, 'main.lks .lk'], [/launchers$/, '.fl-w h1'], [/messages$/, 'main.msgs h1'], [/contact$/, 'main.inq h1'], [/course(\/|$)/, '.chs button'], [/./, 'main.home .lead h1']];
  const CUT = '.btn, .lnk, .link, .nav-i, .tab, .av, .crs, .day, .now, .win, .chs button, .tps a, .mp-c, .mp-map a b, .mp-map a small, .opt, .fold > summary, .lk, .me-gs a, .mp-f dt, .nn, .ch-i, .tr-w, .sc-days button, .sc-bh h2, .ci-now, .hd li, .rk-l, .rk-box, .les-top a, .les-top button, .les-1 button';
  const WIDTHS = [320, 360, 375, 390, 414, 480, 600, 700, 760, 761, 820, 900, 1024, 1100, 1180, 1280, 1440, 1920], ALL = [320, 390, 760, 761, 1024, 1440];
  const jobs = WIDTHS.flatMap((width) => (ALL.includes(width) ? PAGES : PAGES.slice(0, 7)).map((path) => [width, path]));
  /* the bar at the top: is there air between the name, the emblems, the places and the letter of the learner, are the emblems there,
     and how far is the letter from the end of the bar */
  const topOf = (p) => p.evaluate(() => {
    const bar = document.getElementById('bar'); if (!bar) return null;
    const at = ['.brand', '.emblems', '.nav', '.who'].map((q) => bar.querySelector(q)).filter((e) => e && e.offsetWidth), nav = bar.querySelector('.nav');
    const end = bar.querySelector('.who').getBoundingClientRect().left - bar.getBoundingClientRect().left - parseFloat(getComputedStyle(bar).paddingLeft);
    return { end: Math.round(end), emblem: !!bar.querySelector('.emblems').offsetWidth, air: Math.round(Math.min(...at.slice(1).map((e, i) => at[i].getBoundingClientRect().left - e.getBoundingClientRect().right), nav && nav.scrollWidth > nav.clientWidth + 1 ? -1 : 99)), places: +bar.dataset.n };
  });
  /* the address of a talk with Riki draws a talk that is kept in this tab; a long word and a formula are part of it */
  const TALK = { 'apollo:talk': J({ uid: '', t: { 'apollo-01/t2': { mode: 'ai', pid: RKD.personas[0].id, asked: [], step: 3, mood: 'happy', draft: '', at: 1, log: [
    { who: 'riki', text: 'היי, אני ריקי. הלוויין לא נופל כי אין שם כוח כבידה, נכון?' }, { who: 'me', text: 'דווקא יש, g = GM/r², ובגובה 400 ק"מ הוא כמעט כמו כאן.' }, { who: 'riki', text: 'אז למה הוא לא נופל?', note: 'בגובה התחנה הכוח חלש רק במעט.' },
    { who: 'me', text: 'הוא נופל, וזז הצידה מהר: ' + 'ועוד'.repeat(24) }, { who: 'riki', text: 'רשמתי.', note: 'הוא נופל סביב כדור הארץ.' }, { who: 'me', text: 'ובדיוק לכן נראה שהוא מרחף.' }, { who: 'riki', text: 'הבנתי.' }] } } }) };
  async function one([width, path]) {
    const v = await open(path, { width, store: Object.assign({ 'etz7-state:solo': partway() }, /sys\/practice/.test(path) ? rvRec() : /sys\/me/.test(path) ? meRec() : {}), session: /riki.*\/go$/.test(path) ? TALK : {}, cal: calendar(), att: HERE, more: { me: ME_ACCT } });
    const sel = READY.find(([re]) => re.test(path))[1];
    const there = await v.page.waitForSelector(sel, { timeout: 12000 }).then(() => true, () => false);
    check(`${width} ${path}: the screen is there`, there, sel);
    const w = await sideways(v.page);
    check(`${width} ${path}: nothing scrolls sideways`, w <= 0, w + 'px');
    /* the words of a button or a card stand inside it (a soft shade around it may be wider) */
    const cut = await v.page.evaluate((q) => {
      const out = [];
      for (const e of document.querySelectorAll(q)) {
        if (!e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) || getComputedStyle(e).display === 'inline') continue;
        const b = e.getBoundingClientRect(), t = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
        for (let n = t.nextNode(); n; n = t.nextNode()) {
          if (!n.data.trim() || !n.parentElement.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
          let said = false;                                                  // a name that is only read out: a box of one pixel
          for (let p = n.parentElement; p && p !== e.parentElement; p = p.parentElement) said = said || p.getBoundingClientRect().width <= 1.5;
          if (said) continue;
          const r = document.createRange(); r.selectNodeContents(n);
          const over = [...r.getClientRects()].reduce((m, c) => Math.max(m, c.right - b.right, b.left - c.left), 0);
          if (over > 2) { out.push(e.className + ': ' + n.data.trim().slice(0, 30) + ' ' + Math.round(over) + 'px'); break; }
        }
      }
      return out;
    }, CUT);
    check(`${width} ${path}: no button or card is cut`, cut.length === 0, cut.join(' | '));
    const top = await topOf(v.page);
    if (top) check(`${width} ${path}: the emblem stands beside the name, and nothing in the bar touches anything`, top.air >= 8 && top.emblem, J(top));
    if (top) check(`${width} ${path}: the letter of the learner stands at the end of the bar, in line with the screen under it`, Math.abs(top.end) <= 1, J(top));
    check(`${width} ${path}: no errors`, v.errors.length === 0, v.errors.join(' | '));
    check(`${width} ${path}: every file comes from the site itself`, v.outside.filter((o) => !(/sys\/riki/.test(path) && o === RIKI_SVC)).length === 0, v.outside.join(' '));
    await v.ctx.close();
  }
  /* three at a time: each opens a browser window of its own */
  await Promise.all([0, 1, 2].map(async () => { while (jobs.length) await one(jobs.shift()); }));
  /* the bars with the most places: the emblem stands in them too, at every width */
  for (const [path, places] of [['/maslul/', 4], ['/maslul/#/sys', 6]]) {
    const v = await open(path, { note: BOSS, store: { 'etz7-state:solo': partway() } }), seen = [];
    await v.page.waitForSelector('#bar .nav-i');
    for (const width of [768, 820, 980, 981, 1030, 1060, 1061, 1240, 1300]) { await v.page.setViewportSize({ width, height: 900 }); const t = await topOf(v.page); if (t.places !== places || t.air < 8 || !t.emblem) seen.push([width, t]); }
    check(places + ' places in the bar: nothing touches anything, and the emblem is there at every width', !seen.length, J(seen));
    await v.ctx.close();
  }
  /* A phone that lies on its side keeps a strip for its camera, the same at both sides (--side in maslul/app.css). The crawl turns its phone on every screen, at 844 on 340. Here
     is what it does not meet: the form of a phone, which an iPhone with an enlarged display keeps also on its side (693 on 320), a topic in its three views, and what opens
     with a press. And what goes from edge to edge, a shade or a photograph, still does (29.12) */
  await Promise.all(['dark', 'light'].map(async (m) => {
    const STRIP = 38, shape = { width: 693, height: 320, touch: true, safe: { left: STRIP, right: STRIP, bottom: 17 } }, out = [], short = [], at = 'an iPhone on its side, 693 on 320, ' + m + ': ';
    const l = await open('/maslul/', { ...shape, store: { 'etz7-state:solo': partway(), 'campus:look': J({ m }) } }), q = l.page;
    const ask = async (say, p = q) => { for (const x of await p.evaluate(SIDES, [STRIP, STRIP])) out.push(say + ': ' + x); };
    const go = async (h) => { await q.evaluate((x) => { location.hash = x; }, h); const there = await q.waitForSelector(READY.find(([re]) => re.test(h))[1], { timeout: 12000 }).then(() => true, () => false); if (!there) out.push(h + ' is not there'); await q.waitForTimeout(250); return there; };
    for (const h of ['#/', '#/courses', '#/course/' + CATALOG[0].id, '#/practice', '#/practice/go', '#/practice/launchers', '#/me', '#/settings', '#/settings/look', '#/messages', '#/contact', '#/exam/' + ch1.id]) {
      if (!(await go(h))) continue;
      await ask(h);
      const far = await q.evaluate(() => {
        const e = document.querySelector('main.home .lead, main.course .cw, main.plc:not(.fleet) .lead'), c = e && getComputedStyle(e, '::before'), b = e && e.getBoundingClientRect(), w = [...document.querySelectorAll('main.walls .win')].map((x) => x.getBoundingClientRect());
        return e ? (c.content === 'none' ? 'no shade' : [b.left + parseFloat(c.left), innerWidth - b.right + parseFloat(c.right)]) : w.length ? [Math.min(...w.map((r) => r.left)), innerWidth - Math.max(...w.map((r) => r.right))] : null;
      });
      if (m === 'dark' && far && (far === 'no shade' || far.some((x) => x > 0.5))) short.push(h + ' ' + far);
    }
    await go('#/'); await q.click('#bar [data-who]'); await q.waitForSelector('#whoMenu:not([hidden])'); await q.waitForTimeout(300); await ask('the menu of the learner');
    const last = await q.evaluate(async () => { const e = document.querySelector('#whoMenu [data-out]'); e.scrollIntoView({ block: 'nearest', behavior: 'instant' }); await new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f))); const r = e.getBoundingClientRect(), p = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); return r.top >= 0 && r.bottom <= innerHeight && !!p && e.contains(p) || [r.top, r.bottom, innerHeight].join(); });
    check(at + 'the menu of the learner rolls to its last row, and nothing lies over it', last === true, String(last));
    await q.keyboard.press('Escape');
    await q.evaluate((x) => { location.hash = x; }, lessonHash(ch2, ch2.lessons[2])); await q.waitForSelector('.les-page[data-k]', { timeout: 15000 }); await LS.still(q);
    for (const r of ['article', 'full', 'page']) {
      if (await q.locator('#lesViews').isHidden()) await q.click('.les-view'); await q.waitForTimeout(300); await ask('the panel of the views'); await q.click('#lesViews [data-pick="r:' + r + '"]'); await LS.still(q); await q.waitForTimeout(400); await ask('a topic, ' + r);
    }
    await q.click('.les-tools [data-toc]'); await q.waitForSelector('#toc:not([hidden])'); await q.waitForTimeout(400); await ask('the contents'); await q.keyboard.press('Escape');
    await q.click('[data-gl-toggle]'); await q.waitForSelector('#gl .gl-card'); await q.waitForTimeout(400); await ask('the glossary');
    const f = await open('/maslul/', { ...shape, store: { 'campus:look': J({ m }) } }); await f.page.waitForSelector('main.pick .win'); await ask('the first visit', f.page); await f.ctx.close();
    check(at + 'nothing that is read or pressed stands in the strip of its camera, on no screen, in a topic in its three views, and in what opens there', !out.length && !l.errors.length && !f.errors.length, [...new Set(out)].concat(l.errors, f.errors).join(' | '));
    if (m === 'dark') check(at + 'the shades under the words and the photographs of the courses still go from edge to edge', !short.length, short.join(' | '));
    await l.ctx.close();
  }));
}

/* ---------- 12. a weak line ---------- */
if (on('12', 'a weak line')) {
  /* a page of its own, where the test holds back files of its choice until it lets them go */
  async function slow(hash, width, holds) {
    const v = await open('/maslul/#/settings', { width, store: { 'etz7-state:solo': partway() } }), page = await v.ctx.newPage(), asked = [], go = [];
    await page.clock.setFixedTime(NOW);
    page.on('request', (r) => asked.push(new URL(r.url()).pathname));
    for (const re of holds) { const wait = new Promise((ok) => go.push(ok)); await page.route(re, async (r) => { await wait; await r.continue().catch(() => {}); }); }
    await page.goto(BASE + '/maslul/' + hash, { waitUntil: 'commit' });
    const has = (re) => asked.some((u) => re.test(u));
    return { v, page, has, go: (i) => go[i](), comes: async (re) => { for (let k = 0; k < 80 && !has(re); k++) await page.waitForTimeout(50); return has(re); } };
  }
  const J = JSON.stringify, topic = lessonHash(ch2, ch2.lessons[0]), PICTURE = /\.(webp|jpe?g)(\?|$)/, SIMS = /-sims\/[^/]+\.html/, NEXT = /\/(lessons|packs)\//;
  {
    const t = await slow('#/', 390, [/\/assets\/walls\//]);
    await t.page.waitForSelector('.lead a.btn'); await t.page.waitForTimeout(1100);
    const early = t.has(NEXT); t.go(0);
    check('the home: the topic that goes on is asked for ahead only when the photograph of the screen is here', !early && await t.comes(NEXT), 'before it: ' + early);
    await t.v.ctx.close();
  }
  {
    const t = await slow(topic, 390, [PICTURE]);
    await t.page.waitForSelector('.les-page[data-k]'); await t.page.waitForTimeout(700);
    const shown = () => t.page.locator('.les-bg img.on').count(), early = t.has(SIMS), half = await shown(); t.go(0);
    check('a topic: the page of its simulations is asked for after its first picture', !early && await t.comes(SIMS), 'before it: ' + early);
    check('and a photograph that is slow is not seen until all of it is here', half === 0 && await t.page.waitForSelector('.les-bg img.on', { state: 'attached', timeout: 5000 }).then(() => true, () => false), half + ' seen before it came');
    await t.v.ctx.close();
  }
  for (const width of [390, 1440]) {
    const t = await slow(topic, width, [/\/maslul\/app\.js$/, NEXT]);
    const top = async (sel) => { await t.page.waitForSelector(sel, { state: 'attached' }); return Math.round(await t.page.locator(sel).first().evaluate((e) => e.getBoundingClientRect().top)); };
    const first = await top('.on-way'); t.go(0);
    const wait = await top('.les-of:not(.on-way)'), says = await text(t.page, '.les-col'); t.go(1);
    const name = await top(width > 760 ? '.les-page[data-k] h1' : '.les-page[data-k] .les-of');
    check(`${width}: the line that says a topic is loading stands where the name of the topic will be, and does not move`, Math.abs(first - wait) <= 2 && Math.abs(wait - name) <= 2 && says.includes(ch2.short), [first, wait, name, says].join(' | '));
    await t.v.ctx.close();
  }
  /* the line falls: what did not come is asked for again by itself, and at once when the line is back (tryAgain() in maslul/app.js) */
  const fell = async (hash, re, width = 1440, look = {}) => {
    const v = await open('/maslul/#/settings', { width, store: { 'etz7-state:solo': partway(), 'campus:look': J(look) } }), page = await v.ctx.newPage(), lost = [], came = []; let down = true;
    await page.clock.setFixedTime(NOW);
    await page.route(re, (r) => { (down ? lost : came).push(new URL(r.request().url()).pathname); return down ? r.abort('connectionfailed') : r.continue(); });
    await page.goto(BASE + '/maslul/' + hash, { waitUntil: 'commit' });
    return { v, page, lost, came, back: async () => { down = false; await v.ctx.setOffline(true); await v.ctx.setOffline(false); } };
  };
  const comes = (page, sel) => page.waitForSelector(sel, { state: 'attached', timeout: 9000 }).then(() => true, () => false);
  const DRAWN = /-sims\/\d\d-[^/]+\.js/;      /* the largest file of that page: the page is here, and the engine too, with nothing to draw */
  for (const [name, r, on, re] of [['a page', 'page', '.les-page.staged', SIMS], ['an article', 'article', '.les-fig.on', SIMS], ['a page, and only the file of the drawings fell', 'page', '.les-page.staged', DRAWN]]) {
    const t = await fell(topic, re, 1440, { r }), p = t.page, way = () => p.evaluate(() => history.length);
    await p.waitForSelector('.les-page[data-k]');
    await p.evaluate(() => { const l = document.querySelector('.les-roll'), e = l.querySelector('.les-fig') || l.querySelector('.les-p a[data-sim]'); l.scrollTop += e.getBoundingClientRect().top - innerHeight * 0.4; });
    await comes(p, '.les-sx button');
    const said = await p.evaluate(() => { const x = document.querySelector('.les-sx'), box = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.width, b.height].map(Math.round).join(); }; return x ? [x.innerText.replace(/\s+/g, ' ').trim(), box(x), box(x.parentNode.querySelector('iframe'))] : []; }), n = await way();
    await t.back(); const here = await comes(p, on);
    check('a topic that is read as ' + name + ': simulations that did not come say so in their own place, and come by themselves when the line is back, with no new step in the history', said[0] === 'ההדגמה לא נטענה לנסות שוב' && said[1] === said[2] && here && !(await p.locator('.les-sx').count()) && await way() === n, [...said, here, n, await way()].join(' | '));
    await t.v.ctx.close();
  }
  {
    const t = await fell(topic, SIMS), p = t.page, one = '#gl .gl-v[data-v]'; await p.waitForSelector('.les-page[data-k]'); await p.click('[data-gl-toggle]');
    await p.locator(one).first().evaluate((e) => { const b = document.getElementById('glBody'); b.scrollTop += e.getBoundingClientRect().top - innerHeight * 0.4; });
    await comes(p, one + ' .les-vx'); const said = await p.locator(one).first().evaluate((e) => [e.innerText.trim(), getComputedStyle(e.querySelector('iframe')).opacity].join());
    await t.back(); const here = await comes(p, one + '.on');
    check('a drawing of the glossary too: words in its place and not the page of the browser, until it comes', said === 'הציור לא נטען,0' && here && !(await p.locator(one + '.on .les-vx').count()), [said, here].join(' | '));
    await t.v.ctx.close();
  }
  {
    const t = await fell(topic, /\/(day|day-m|cloud)\.webp$/), p = t.page;
    await p.waitForSelector('.les-page[data-k]'); for (let k = 0; k < 100 && !t.lost.length; k++) await p.waitForTimeout(50);
    const n = t.lost.length; await p.waitForTimeout(200); await t.back(); for (let k = 0; k < 60 && !t.came.length; k++) await p.waitForTimeout(50);
    check('and so does a photograph inside a simulation', n > 0 && t.came.some((u) => t.lost.includes(u)), n + ' did not come; then ' + t.came.join(' '));
    await t.v.ctx.close();
  }
  {
    const t = await fell('#/', PICTURE, 390), p = t.page, empty = (seen) => p.evaluate((seen) => [...document.images].filter((i) => i.getAttribute('src') && i.complete && !i.naturalWidth && (!seen || getComputedStyle(i).visibility !== 'hidden')).length, seen);
    await p.waitForSelector('.lead a.btn'); await p.waitForTimeout(500);
    const n = await empty(), signs = await empty(true); await t.back(); const here = await comes(p, '#bg img.on'); for (let k = 0; k < 60 && await empty(); k++) await p.waitForTimeout(50);
    check('photographs that did not come leave no sign of a broken picture, and come when the line is back', n > 0 && !signs && here && !(await empty()), [n, signs, here, await empty()].join(' | '));
    await t.v.ctx.close();
  }
  {
    const t = await fell(topic, NEXT), p = t.page, shut = await comes(p, '[data-retry]'), says = await text(p, '.les'); await t.back();
    check('a topic that could not be opened says so, and opens by itself when the line is back', shut && /לא נטען/.test(says) && await comes(p, '.les-page[data-k]'), says);
    await t.v.ctx.close();
  }
  /* what was painted is gone. In a browser of its own the process of the graphics card falls, as on a computer that wakes up, and every canvas of every page is blank then */
  {
    const own = await chromium.launch(), step = lessonHash(ch2, ch2.lessons[3]) + '/s2', all = [];
    const face = (c) => { const x = document.createElement('canvas'), p = x.getContext('2d'); x.width = 48; x.height = 32; p.fillStyle = '#777'; p.fillRect(0, 0, 48, 32); p.drawImage(c, 0, 0, 48, 32); return [...p.getImageData(0, 0, 48, 32).data]; };      /* the picture of a canvas, small, on grey */
    const blank = (a) => a.every((v, i) => v === (i % 4 < 3 ? 0x77 : 255)), far = (a, b) => a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / a.length;
    const place = async (name, hash, r, sel, on, go) => {
      const v = await open('/maslul/' + hash, { from: own, store: { 'etz7-state:solo': partway(), 'campus:look': J({ r }) } }), p = v.page; if (go) await go(p); await comes(p, on);
      const f = await (await p.waitForSelector(sel, { state: 'attached' })).contentFrame(), see = () => f.locator('canvas:visible').first().evaluate(face); await p.waitForTimeout(900);
      await f.evaluate(() => { window.__was = true; performance.now = () => 1e6; }); all.push({ name, v, p, f, see, on, was: await see() });      /* its page is old: it need not wait before it comes anew */
    };
    const read = (p) => p.evaluate(() => { const l = document.querySelector('.les-roll'); l.scrollTop += l.querySelector('.les-p a[data-sim]').getBoundingClientRect().top - innerHeight * 0.4; });
    await Promise.all([place('a topic', step, 'page', '.les-stage', '.les-page.staged:not(.photo)', read), place('an article', step, 'article', '.les-fig.on iframe', '.les-fig.on'),
      place('the glossary', step, 'page', '#gl .gl-v.on iframe', '#gl .gl-v.on', (p) => p.click('[data-gl-toggle]'))]);
    await (await own.newBrowserCDPSession()).send('Browser.crashGpuProcess');
    await Promise.all(all.map(async (t) => {
      const back = () => t.f.evaluate(() => !window.__was).catch(() => false); let now = null;
      for (let k = 0; k < 50 && !(await back() && await t.p.locator(t.on).count()); k++) await t.p.waitForTimeout(100);
      for (let k = 0; k < 15 && !(now && !blank(now) && far(t.was, now) < 0.5); k++) { await t.p.waitForTimeout(100); now = await t.see().catch(() => null); }
      check('the graphics card let go of every picture (' + t.name + '): it is there again by itself, as it was', !blank(t.was) && !!now && !blank(now) && far(t.was, now) < 0.5, J([blank(t.was), now && blank(now), now && far(t.was, now)]));
    }));
    await own.close();
  }
}

/* ---------- 13. a browser of before 2023 ---------- */
if (on('13', 'a browser that does not mix colours')) {
  /* every colour on the screen, as [who has it, its words, its numbers]. A plain layer over a plain ground is what the two make together */
  const colours = (page) => page.evaluate(() => {
    const out = [], ONE = /(rgba?|color)\((?:srgb )?([-\d.e]+)[ ,]+([-\d.e]+)[ ,]+([-\d.e]+)(?:[ ,/]+([-\d.e]+))?\)/g;
    const read = (t) => [...t.matchAll(ONE)].map((m) => [2, 3, 4].map((i) => m[i] * (m[1] === 'color' ? 255 : 1)).concat(m[5] === undefined ? 1 : +m[5]));
    for (const e of document.querySelectorAll('html,body,body *')) for (const q of ['', '::before', '::after']) {
      const c = getComputedStyle(e, q || null); if (q && /^(none|normal)$/.test(c.content)) continue;
      const own = {}; for (const k of ['color', 'backgroundColor', 'backgroundImage', 'boxShadow', 'textShadow', 'borderTopColor', 'stroke', 'fill']) own[k] = c[k];
      const flat = /^linear-gradient\(((?:rgba?|color)\([^)]*\)), \1\)(, none)?$/.exec(own.backgroundImage);
      if (flat) { const [o] = read(flat[1]), [u] = read(own.backgroundColor); if (u[3] === 1) { own.backgroundImage = 'none'; own.backgroundColor = 'rgb(' + [0, 1, 2].map((i) => o[i] * o[3] + u[i] * (1 - o[3])).join(', ') + ')'; } }
      for (const k in own) out.push([e.tagName + '.' + (e.getAttribute('class') || '') + q + ' ' + k, own[k].replace(ONE, '#'), read(own[k])]);
    }
    return out;
  });
  const differ = (a, b) => (a.length !== b.length ? ['the screen is another one'] : a.filter((x, i) => x[1] !== b[i][1] || x[2].some((n, j) => n.some((v, k) => Math.abs(v - b[i][2][j][k]) > (k < 3 ? 1.1 : 0.006)))).map((x) => x[0]));
  /* the rules that still leave a colour to the browser (the light mode is only for browsers that mix) */
  const left = (page) => page.evaluate(() => {
    const out = [], walk = (rules) => { for (const r of rules) { if (r.cssRules && r.cssRules.length) walk(r.cssRules); else if (r.cssText.includes('color-mix(')) out.push(r.cssText.slice(0, 90)); } };
    for (const s of document.styleSheets) if (!/light\.css$/.test(s.href)) walk(s.cssRules); return out;
  });
  const store = (look) => ({ 'etz7-state:solo': partway(), 'campus:look': JSON.stringify(look || {}) }), step = lessonHash(ch2, ch2.lessons[2]) + '/s2';
  for (const [name, hash, o] of [['the home', '#/', {}], ['the home on a phone, with a background', '#/', { width: 390, look: { b: 'mars', c: 'mars' } }], ['a course', '#/course/apollo', {}], ['the design of the system', '#/settings/look', {}],
    ['a topic', step, {}], ['a topic on the whole screen', step, { look: { r: 'full' } }], ['the schedule of the in-person system', '#/sys/schedule', { note: COHORT, cal: calendar() }]]) {
    const v = await open('/maslul/' + hash, { width: o.width, note: o.note, cal: o.cal, store: store(o.look) }), p = v.page;
    await p.waitForLoadState('networkidle'); await p.waitForTimeout(400);
    const mixed = await left(p), a = await colours(p);
    await p.addScriptTag({ url: 'old.js' });
    const n = differ(a, await colours(p)), rest = await left(p);
    check(name + ': the colours of old.js are those that the browser mixes', mixed.length > 50 && !rest.length && !n.length, n.length + ' are not: ' + n.slice(0, 4).join(' | ') + '; left: ' + rest.slice(0, 3).join(' | '));
    check(name + ': a browser that mixes them does not ask for the file', !v.asked.slice(0, -1).some((u) => /old\.js$/.test(u)), v.asked.filter((u) => /old/.test(u)).join(' '));
    await v.ctx.close();
  }
  {
    const v = await open('/maslul/#/', { store: store() }), p = v.page, seen = async () => { await p.waitForSelector('.lead a.btn'); await p.waitForLoadState('networkidle'); await p.waitForTimeout(400); return colours(p); }, a = await seen();
    await v.ctx.addInitScript(() => { const knows = CSS.supports.bind(CSS); CSS.supports = (...x) => !/color-mix/.test(x.join()) && knows(...x); });
    await p.reload(); const n = differ(a, await seen()), rest = await left(p);
    check('a browser that does not mix them gets the file with the page, and the same colours', v.asked.includes('/maslul/old.js') && !rest.length && !n.length, n.length + ' differ: ' + n.slice(0, 4).join(' | ') + '; left: ' + rest.length);
    await p.evaluate(() => { document.documentElement.setAttribute('data-look', 'mars'); document.documentElement.setAttribute('data-sky', 'mars'); }); await p.waitForTimeout(50);
    const c = await p.evaluate(() => ['--v9', '--hair', '--bg'].map((n) => getComputedStyle(document.documentElement).getPropertyValue(n)).join(' '));
    await p.evaluate(() => document.documentElement.removeAttribute('data-sky')); await p.waitForTimeout(50);
    const d = await p.evaluate(() => ['--v9', '--hair', '--bg'].map((n) => getComputedStyle(document.documentElement).getPropertyValue(n)).join(' '));
    check('other colours are worked out as soon as they are picked', c !== d && !/color-mix/.test(c + d), c + ' | ' + d);
    check('no errors', v.errors.length === 0, v.errors.join(' | '));
    await v.ctx.close();
  }
}

/* ---------- 14. on paper ---------- */
if (on('14', 'on paper')) {
  const J = JSON.stringify, store = (look) => ({ 'etz7-state:solo': partway(), 'campus:look': J(look || {}) }), topic = lessonHash(ch2, ch2.lessons[2]);
  /* as the browser prints: the page is told, and takes the media and the width of a sheet (A4 less its margins). And back to the screen */
  const paper = async (p, width = 658) => { p.was = p.viewportSize(); await p.evaluate(() => dispatchEvent(new Event('beforeprint'))); await p.emulateMedia({ media: 'print' }); await p.setViewportSize({ width, height: 720 }); };
  const screen = async (p) => { await p.emulateMedia({ media: 'screen' }); await p.setViewportSize(p.was); await p.evaluate(() => dispatchEvent(new Event('afterprint'))); await p.waitForTimeout(300); };
  /* the sheets that come out of the printer: which of them stand, and which lie on their side */
  const sheets = async (p) => [...(await p.pdf({ format: 'A4', preferCSSPageSize: true })).toString('latin1').matchAll(/\/MediaBox\s*\[\s*0 0 ([\d.]+) ([\d.]+)/g)].map((m) => (+m[1] > +m[2] ? 'lies' : 'stands'));
  const seen = (p, sel) => p.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => e.checkVisibility() && e.getBoundingClientRect().height > 1).map((e) => e.tagName + '.' + e.className), sel);
  const words = (p) => p.evaluate(() => [...document.querySelectorAll('#main>.les-p')].filter((e) => e.checkVisibility()).map((e) => { const c = e.cloneNode(true); c.querySelectorAll('.les-ph,.les-fig,.x-try,button,svg').forEach((x) => x.remove()); return c.textContent; }).join(' ')).then(norm);
  const said = {};
  for (const [name, look] of [['the study page', {}], ['the study page in the light mode', { m: 'light' }], ['an article', { r: 'article' }], ['the whole screen', { r: 'full' }]]) {
    const v = await open('/maslul/' + topic + '/s2', { height: 780, store: store(look) }), p = v.page;
    await p.waitForSelector('.les-p.k-quiz', { state: 'attached' }); await p.waitForTimeout(600); const place = () => p.evaluate(() => Math.round(document.querySelector('.les-roll').scrollTop)), at = await place(), n = await sheets(p), to = await place();
    check(name + ' on paper: a few sheets, all standing', n.length > 2 && n.length < 12 && !n.includes('lies'), J(n));
    check(name + ': after the printer the reader is where they were', at > 300 && Math.abs(at - to) < 3 && await p.locator('.les-top').isVisible(), at + ' ' + to);
    await paper(p);
    const lost = await p.evaluate(() => [...document.querySelectorAll('#main>.les-p:not(.k-task,.k-score,.k-next,.k-exam)')].filter((e) => { const i = e.firstElementChild; return !i.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || i.getBoundingClientRect().height < 10; }).map((e) => e.className));
    check(name + ' on paper: every passage of the topic is there', !lost.length, J(lost));
    check(name + ' on paper: it is called by its topic, and nothing waits on it', await p.title() === ch2.lessons[2].n + ' | קמפוס חלל', await p.title());
    const extra = await seen(p, '#bg,.bar,.tabbar,.les-scene,.les-top,.les-front,.les-rail,.les-down,.les-1,.x-try,.k-task,.k-next,iframe,video,.les-fig');
    check(name + ' on paper: without what only a screen can do', !extra.length, J(extra));
    const pale = await p.evaluate(FAINT); check(name + ' on paper: every word can be read on white', !pale.length, pale.slice(0, 4).join(' | '));
    const hold = await p.evaluate(() => [...document.querySelectorAll('.les,.les-page,.les-roll,.les-col,.les-in')].filter((e) => { const c = getComputedStyle(e); return c.position !== 'static' || c.overflowY !== 'visible' || c.isolation !== 'auto'; }).map((e) => e.className));
    check(name + ' on paper: nothing that holds the text would be cut at the foot of a sheet', !hold.length, J([...new Set(hold)]));
    const shut = await p.evaluate(() => [...document.querySelectorAll('#main details')].filter((d) => !d.querySelector('.les-pics') && d.checkVisibility() && ![...d.children].slice(1).every((x) => x.getBoundingClientRect().height > 5)).map((d) => d.innerText));
    check(name + ' on paper: what is folded stands open', !shut.length, J(shut));
    check(name + ' on paper: nothing is wider than the sheet', (await sideways(p)) <= 0, String(await sideways(p)));
    said[name] = await words(p);
    await screen(p); check(name + ': and on the tab it says again that a practice waits', await p.title() === '(1) ' + ch2.lessons[2].n + ' | קמפוס חלל', await p.title());
    check(name + ': no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  const all = Object.entries(said); check('every way of reading prints the same text', all[0][1].length > 3000 && all.every((x) => x[1] === all[0][1]), J(all.map((x) => [x[0], x[1].length])));

  /* the concept map: higher than wide, whole, with the words that are missing in it; and the glossary, printed when it is open */
  for (const c of OTHERS) for (const ch of JSON.parse(await readFile(join(ROOT, 'maslul/data/' + c.id + '.json'), 'utf8')).chapters.filter((x) => x.lessons && x.lessons.length).slice(0, 1)) {
    const L = JSON.parse(await readFile(join(ROOT, 'maslul/lessons/' + c.id + '/' + ch.id + '.json'), 'utf8')); if (!L.map) continue;
    const v = await open('/maslul/#/lesson/' + ch.id + '/sum', { height: 780, store: store() }), p = v.page; await p.waitForSelector('.map-n', { state: 'attached' });
    const form = () => p.evaluate(() => { const m = document.querySelector('.map'), r = m.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), out: [...m.querySelectorAll('.map-n,.map-l')].filter((e) => { const q = e.getBoundingClientRect(); return q.width && (q.left < r.left - 2 || q.right > r.right + 2 || q.top < r.top - 2 || q.bottom > r.bottom + 2); }).map((e) => e.textContent), ways: [...m.querySelectorAll('svg path,svg line')].map((e) => e.getAttribute('d') || ['x1', 'y1', 'x2', 'y2'].map((k) => e.getAttribute(k)).join()).join(' ') }; });
    /* the lines are drawn again when the letters have come and when the sheet changes: what is measured is the map that stands still, and after the paper the map has three seconds to be as before */
    const still = async (last) => { for (let k = 0; k < 25; k++) { const x = await form(); if (J(x) === last) return x; last = J(x); await p.waitForTimeout(120); } return form(); };
    const again = async () => { let d = await form(); for (let k = 0; k < 25 && J(d) !== J(a); k++) { await p.waitForTimeout(120); d = await form(); } return [J(a) === J(d), J([[a.w, a.h, a.out], [d.w, d.h, d.out], a.ways === d.ways ? 'the same lines' : 'other lines: ' + a.ways.slice(0, 60) + ' | ' + d.ways.slice(0, 60)])]; };
    await p.evaluate(() => document.fonts.ready.then(() => 1)); const a = await still(); await paper(p); const b = await still(); await screen(p);
    check('the concept map on paper: whole on a sheet, higher than wide', b.w <= 567 && b.h > b.w && b.h < 900 && !b.out.length && b.ways !== a.ways, J([b.w, b.h, b.out]));
    check('the concept map: on the screen it is again as it was', ...await again());
    await paper(p); await still(); await Promise.all([p.emulateMedia({ media: 'screen' }), p.evaluate(() => dispatchEvent(new Event('afterprint')))]); await p.waitForTimeout(400); await p.setViewportSize(p.was);
    check('the concept map: also when the printer is done before the page has its width back', ...await again());
    await p.evaluate(() => document.querySelector('[data-gl-toggle]').click()); await p.waitForSelector('.gl-card'); const g0 = await p.locator('.gl-card').count(); await paper(p);
    const g = await p.evaluate(() => [document.querySelectorAll('.gl-card').length, [...document.querySelectorAll('.gl-card')].filter((e) => !e.checkVisibility()).length, document.querySelector('.les-page').checkVisibility()]);
    check('the glossary, when it is open, is what is printed, whole also a moment after it was opened', g[0] > 10 && g[0] >= g0 && !(await p.waitForFunction((n) => document.querySelectorAll('.gl-card').length !== n, g[0], { timeout: 900 }).catch(() => 0)) && !g[1] && !g[2] && !(await seen(p, '.gl-tools,.gl-v')).length, J(g));
    const pale = await p.evaluate(FAINT); check('the glossary on paper: every word can be read on white', !pale.length, pale.slice(0, 4).join(' | '));
    check('the glossary on paper: no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close(); break;
  }

  /* the schedule of the in-person system: a week on one sheet that lies on its side */
  for (const [name, look, day] of [['a week of the schedule', {}, false], ['a week of the schedule in the light mode', { m: 'light' }, false], ['a day of the schedule', {}, true]]) {
    const v = await open('/maslul/#/sys/schedule', { note: COHORT, cal: calendar(), store: { ...store(look), ...(day ? { 'apollo:schedule:view': '"day"' } : {}) } }), p = v.page;
    await p.waitForSelector('.sc-board'); const n = await sheets(p); await paper(p, day ? 658 : 1040);
    check(name + ' on paper: one sheet' + (day ? '' : ', lying on its side'), J(n) === J([day ? 'stands' : 'lies']) && await p.locator('.sc-dv').count() === +day, J(n));
    const cut = await p.evaluate(() => [...document.querySelectorAll('.sc-board .ev')].filter((e) => { const t = e.querySelector('.ev-t'); return t.scrollHeight > t.clientHeight + 2 || t.getBoundingClientRect().bottom > e.getBoundingClientRect().bottom + 1; }).map((e) => e.innerText));
    check(name + ' on paper: every session with its whole name', !cut.length && await p.locator('.sc-board .ev').count() > (day ? 4 : 20), J(cut));
    const extra = await seen(p, '.bar,.sc-track,.sc-nn,.sc-ch,.sc-arr,.sc-today,.sc-board .seg,.sc-days,.sc-foot,.sc-nowl'); check(name + ' on paper: without the buttons', !extra.length, J(extra));
    check(name + ' on paper: when it was printed', norm(await text(p, '.sc-pr')) === 'נכון ליום שני, 14.12, בשעה 10:20', await text(p, '.sc-pr'));
    const pale = await p.evaluate(FAINT); check(name + ' on paper: every word can be read', !pale.length, pale.slice(0, 4).join(' | '));
    check(name + ': no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }

  /* the progress, of the campus and of the in-person system: the chapters are a list under the numbers, for a printed page has no sky to stand on */
  for (const [name, path, o] of [['the progress', '/maslul/#/me', {}], ['the progress in the system', '/maslul/#/sys/me', { note: COHORT, more: { me: ME_ACCT } }]]) for (const m of ['dark', 'light']) {
    const v = await open(path, { ...o, store: { ...store({ m }), ...(o.note ? meRec() : {}) } }), p = v.page, on_ = name + ' on paper, ' + m + ': ';
    await p.waitForSelector('.mp.lit .mp-map b'); await paper(p, 794);
    const rows = await p.evaluate(() => [...document.querySelectorAll('.mp-map li')].map((li) => { const r = (e) => { const x = document.createRange(); x.selectNodeContents(e); return x.getBoundingClientRect(); }, b = r(li.querySelector('b')), s = li.querySelector('small');
      return [Math.round(b.right), b.height > 5 && (!s || r(s).right < b.left), li.getBoundingClientRect().height < 60]; }));
    check(on_ + 'a row for every chapter, one under the other, its result beside it', rows.length === (o.note ? C.chapters.length : rows.length) && rows.length > 4 && rows.every((x) => x[0] === rows[0][0] && x[1] && x[2]), J(rows));
    const extra = await seen(p, '.sky-me,.sk-n,.mp .btn,.mp .ic:not(.me-bdg .ic,.tps .ic),.mp-c[aria-pressed="false"]'); check(on_ + 'without what only a screen can do', !extra.length, J(extra));
    const pale = await p.evaluate(FAINT); check(on_ + 'every word can be read', !pale.length, pale.slice(0, 4).join(' | '));
    check(on_ + 'nothing is wider than the sheet, and no errors', (await sideways(p)) <= 0 && !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
}

/* ===== 15. a contrast theme of Windows: the system picks the colours, and takes away every ground, shadow and gradient. What is said with
   them is said again in the colours of the system: maslul/contrast.css, and for a drawing engine/campus.css ===== */
if (on('15', 'a contrast theme of Windows')) {
  const J = JSON.stringify, pool = (await pack(ch1.id)).test.filter((x) => x.type === 'mcq' || x.type === 'num');
  const grounds = (where, sel) => where.locator(sel).evaluateAll((all) => all.map((e) => [e.getAttribute('aria-pressed') === 'true' || e.classList.contains('sel'), getComputedStyle(e).backgroundColor]));
  for (const m of ['dark', 'light']) {
    const name = 'a ' + m + ' contrast theme: ', plain = m === 'dark' ? '0,0,0' : '255,255,255';
    /* a colour as it is seen: the system changes a ground and leaves how clear it was, so two that differ only in that look the same */
    const hue = (c) => { const n = c.match(/[\d.]+/g).map(Number); return n.length > 3 && !n[3] ? plain : n.slice(0, 3).join(); };
    /* what is on and what is off stand on different grounds, and there is one of each */
    const apart = (list) => { const on = list.filter((x) => x[0]).map((x) => hue(x[1])), off = list.filter((x) => !x[0]).map((x) => hue(x[1])); return on.length > 0 && off.length > 0 && !on.some((c) => off.includes(c)); };
    const theme = async (path, width = 1342, solo = partway()) => { const v = await open(path, { width, height: 780, store: { 'etz7-state:solo': solo, 'campus:look': J({ m }) } }); await v.page.emulateMedia({ forcedColors: 'active', colorScheme: m }); await v.page.waitForTimeout(200); return v; };

    let v = await theme('/maslul/#/exam/' + ch1.id), p = v.page;
    await p.waitForSelector('#pfoot [data-act="next"]'); await next(p);
    for (let k = 0; k < pool.length && !(await p.locator('.opt').count()); k++) { await answer(p, pool, 'right'); await next(p); }
    const lines = () => p.locator('.opt').evaluateAll((all) => all.map((e) => { const c = getComputedStyle(e); return [parseFloat(c.borderTopWidth), c.borderTopColor !== getComputedStyle(document.body).backgroundColor]; }));
    const l = await lines(); check(name + 'every answer has a line round it', l.length > 2 && l.every((x) => x[0] >= 1 && x[1]), J(l));
    await p.locator('.opt').nth(1).click(); const g = await grounds(p, '.opt'); check(name + 'the answer that was picked stands on another ground', apart(g), J(g));
    await p.click('#pfoot [data-act="check"]'); await p.waitForSelector('.opt.right');
    const right = await p.locator('.opt.right').evaluate((e) => parseFloat(getComputedStyle(e).borderTopWidth)); check(name + 'the right answer has a thick line', right >= 2, String(right));
    check(name + 'an exam: no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();

    v = await theme('/maslul/#/settings'); p = v.page;
    await p.waitForSelector('.sw'); await p.locator('.sw').first().click(); await p.waitForTimeout(300);      /* one of them is off now */
    for (const [sel, what] of [['.seg button', 'the choice that is on'], ['.sw', 'a switch that is on']]) { const x = await grounds(p, sel); check(name + what + ' stands on another ground', apart(x), J(x)); }
    const full = await p.evaluate(() => getComputedStyle(document.getElementById('bar')).backgroundColor); check(name + 'the bar that words pass under has a full ground', hue(full) === plain && !/^rgba|transparent/.test(full), full);
    check(name + 'the settings: no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();

    v = await theme('/maslul/#/settings/look'); p = v.page; await p.waitForSelector('.lks-c .lk-s');
    const hues = await p.locator('.lks-c .lk-s .a').evaluateAll((all) => all.map((e) => getComputedStyle(e).backgroundColor)); check(name + 'the samples of the colours show their colours', new Set(hues).size > 8, J(hues)); await v.ctx.close();

    v = await theme('/maslul/#/course/apollo'); p = v.page; await p.waitForSelector('.cl-l i');
    const parts = await p.locator('.cl-l i').evaluateAll((all) => all.map((e) => [e.className, parseFloat(getComputedStyle(e).borderTopWidth), getComputedStyle(e).backgroundColor, e.firstChild ? getComputedStyle(e.firstChild).backgroundColor : '']));
    check(name + 'how much of a course is behind is seen: a line round every part of it, a finished chapter and one on its way in different colours', parts.length === C.chapters.length && parts.every((x) => x[1] >= 1 && hue(x[2]) === plain && (!x[3] || hue(x[3]) !== plain)) && hue(parts[0][3]) !== hue(parts[1][3]), J(parts.slice(0, 3)));
    const signs = await p.locator('.tps .m svg').evaluateAll((all) => all.map((e) => getComputedStyle(e).color)); check(name + 'the sign of a topic that is behind can be seen', signs.length > 0 && signs.every((c) => hue(c) !== plain), J(signs));
    const inside = await p.locator('.chs .pw-p').evaluateAll((all) => all.map((e) => [e.textContent, getComputedStyle(e).color])); check(name + 'and the percent in the window of a chapter can be read', inside.length === 1 && hue(inside[0][1]) !== plain, J(inside)); await v.ctx.close();

    const run = JSON.parse(partway({ cards: 'due' })); run.days = Object.fromEntries([1, 2].map((k) => [new Date(NOW.getTime() + 2 * 36e5 - k * DAY).toISOString().slice(0, 10), 5]));
    v = await theme('/maslul/#/practice', 1342, J(run)); p = v.page; await p.waitForSelector('.df-t i');
    const steps = await p.locator('.df-t i').evaluateAll((all) => all.map((e) => getComputedStyle(e).backgroundColor)), big = await p.locator('.df-n b').evaluate((e) => [getComputedStyle(e).color, getComputedStyle(e).backgroundColor]);
    check(name + 'the way to the next launch is seen: the parts that stand, the one of today and the one that is ahead, and the large number on its own ground', steps.length === 4 && hue(steps[0]) === hue(steps[1]) && new Set([plain, ...steps.map(hue)]).size === 4 && hue(big[0]) !== plain && hue(big[1]) === plain, J([steps, big]));
    check(name + 'the daily practice: no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();

    v = await theme('/maslul/' + lessonHash(ch1, ch1.lessons[0]) + '/s2', 390); p = v.page; await inLesson(p);
    const way = await p.locator('.les-prog i').evaluateAll((all) => all.map((e) => [getComputedStyle(e).backgroundColor, getComputedStyle(e, '::after').backgroundColor]));
    check(name + 'how far one has come in a topic is seen', way.length > 3 && way.every((x) => hue(x[0]) !== hue(x[1])), J(way)); await v.ctx.close();

    /* the first drawing of the chapter that has a slider and something to press: on the page of the drawings itself, as a topic asks for it */
    v = await theme('/hub/apollo-sims/01-orbital-mechanics.html?stage', 800); p = v.page; let slider, press;
    for (const show of Object.keys(JSON.parse(await readFile(join(ROOT, 'maslul/lessons/apollo/' + ch1.id + '.json'), 'utf8')).caps)) {
      await p.evaluate((d) => window.postMessage({ campusStage: 1, show: d, state: null, fresh: true }, '*'), show); await p.waitForSelector('figure.on[data-sim="' + show + '"] canvas');
      slider = p.locator('figure.on input[type=range]:visible').first(); press = p.locator('figure.on .sim-btn[aria-pressed="false"]:visible').first(); if (await slider.count() && await press.count()) break;
    }
    await press.click(); await p.waitForTimeout(300);
    const pressed = await grounds(p, 'figure.on .sim-btn[aria-pressed]'); check(name + 'what is pressed in a drawing stands on another ground', apart([...pressed, [false, plain]]), J(pressed));
    /* the line of a slider, at both sides of the knob: a column of dots there is not of one colour */
    const box = await slider.boundingBox(), png = (await p.screenshot({ type: 'png', scale: 'css', clip: box })).toString('base64');
    const line = await p.evaluate(async (src) => { const im = new Image(); im.src = 'data:image/png;base64,' + src; await im.decode(); const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = im.width; c.height = im.height; x.drawImage(im, 0, 0);
      return [0.06, 0.94].map((k) => { const d = x.getImageData(Math.round(im.width * k), 0, 1, im.height).data, all = new Set(); for (let i = 0; i < d.length; i += 4) all.add(d[i] + ',' + d[i + 1] + ',' + d[i + 2]); return all.size; }); }, png);
    check(name + 'the line of a slider is seen', line.every((n) => n > 1), J(line));
    check(name + 'a drawing: no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();
  }
}

/* ---------- 16. a tab that stays open ---------- */
if (on('16', 'a tab that stays open')) {
  /* The campus stays open overnight, and while the same person learns on another device. Whoever looks at it again sees what a page
     that is opened right now says. A screen in use does not move under the hand, and the in-person system follows the clock by itself. */
  const J = JSON.stringify, MORN = new Date(NOW.getTime() + 21.8 * 36e5), later = (min) => new Date(NOW.getTime() + min * 6e4);      /* 08:08 the next day */
  /* the clock of the screens looks at the time a moment after every whole minute: here it looks when the test says so */
  const byHand = () => { const real = window.setTimeout; window.setTimeout = (f, ms, ...a) => ms > 6e4 && ms < 64e3 ? (window.__minute = f, 0) : real(f, ms, ...a); };
  const minute = (p) => p.evaluate(() => window.__minute());
  const front = (p) => p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  /* what a screen says, with the name of the tab, and without what is only said aloud */
  const says = async (p) => await p.title() + ' ' + norm(await p.evaluate(() => {
    const live = [...document.querySelectorAll('#app .sr[aria-live]')], kept = live.map((e) => e.textContent);
    live.forEach((e) => { e.textContent = ''; });
    const t = document.getElementById('app').innerText;
    live.forEach((e, i) => { e.textContent = kept[i]; });
    return t;
  }));
  const until = (p, re) => p.waitForFunction(([s, f]) => new RegExp(s, f).test(document.title + ' ' + document.getElementById('app').innerText.replace(/[\u2060\u2068\u2069]/g, '').replace(/\s+/g, ' ')), [re.source, re.flags], { timeout: 6000 }).then(() => true, () => false);

  /* today's practice is behind, and twelve questions wait from tomorrow */
  const due = {}; CARDS.filter((c) => c.ch === ch1.id).forEach((c, i) => { due[c.id] = { S: 3, D: 5, last: NOW.getTime() - 2 * DAY, due: NOW.getTime() + (i < 12 ? 14 : 200) * 36e5, reps: 1, lapses: 0, g: 3, topic: ch1.id }; });
  const night = partway({ cards: 'none', today: true, extra: due });
  const a = await open('/maslul/#/', { store: { 'etz7-state:solo': night } }), p = a.page;
  for (const [h, was, is] of [['#/', /הושלם להיום/, /^\(1\) .*היום משגרים/], ['#/practice', /^תרגול יומי/, /^\(1\) .*\d שאלות, בערך/], ['#/me', /נשאר בזיכרון/, /^\(1\) .*נשאר בזיכרון/]]) {
    await p.clock.setFixedTime(NOW); await p.goto(BASE + '/maslul/' + h); await p.waitForTimeout(1000);
    const before = await says(p);
    await p.clock.setFixedTime(MORN); await front(p);
    const ok = await until(p, is), after = await says(p); let anew = '';
    await p.reload(); await until(p, is);
    for (let k = 0; k < 20 && (anew = await says(p)) !== after; k++) await p.waitForTimeout(150);      /* what comes a moment later: the names of the stars */
    check('left open overnight, ' + h + ': in the morning it says what a page opened now says', was.test(before) && ok && after === anew, J([before, after, anew].map((t) => t.slice(0, 400))));
  }
  /* the hand is there: nothing moves under it, and it changes once the hand is gone */
  await p.addInitScript(byHand);
  await p.clock.setFixedTime(NOW); await p.goto(BASE + '/maslul/#/'); await p.reload(); await p.waitForSelector('#app:not([aria-busy]) .day', { timeout: 15000 });
  await p.focus('#main a.btn'); await p.clock.setFixedTime(MORN); await p.keyboard.press('Shift');
  await minute(p); await p.waitForTimeout(200);
  const held = norm(await text(p, '#main .day')), on1 = await p.evaluate(() => document.activeElement.textContent.trim());
  await p.clock.setFixedTime(new Date(MORN.getTime() + 40e3)); await minute(p);
  check('a new day while the screen is in use: nothing moves under the hand, and once it rests the screen says today', /הושלם להיום/.test(held) && await until(p, /יומי היום משגרים/), held + ' / ' + await text(p, '#main .day'));
  check('what the keyboard stood on stays under it', !!on1 && await p.evaluate(() => document.activeElement.textContent.trim()) === on1, on1);
  check('a tab left open: no errors', a.errors.length === 0, a.errors.join(' | '));
  await a.ctx.close();

  /* two screens of the in-person system read their questions before they are written, and what stands there stays until then: the page
     does not move, a row that is open stays open, the keyboard stays where it was, and no line of loading comes in between */
  for (const [h, row, store, was, is] of [['#/sys/practice', '.fold summary', rvRec({ days: { [T]: 1, [T - 1]: 1 } }), /המכלים במקום/, /היום מחברים את צינורות הדלק/], ['#/sys/me', '.me-time summary', meRec(), /בשבעת הימים האחרונים: שעה ו-30 דקות/, /בשבעת הימים האחרונים: שעה ו-15 דקות/]]) {
    const s = await open('/maslul/' + h, { note: COHORT, cal: calendar(), att: HERE, store, width: 390, height: 640 }), q = s.page;
    const stands = () => q.evaluate(() => [Math.round(scrollY), [...document.querySelectorAll('#main [open]>summary b,#main [aria-expanded="true"] b')].map((e) => e.textContent), document.activeElement.querySelector('b')?.textContent, document.activeElement.matches(':focus-visible')]);
    await q.waitForSelector(row); await q.focus(row); await q.keyboard.press('Enter'); await q.evaluate(() => scrollTo(0, 240));
    const at = J(await stands()), night = await until(q, was);
    await q.evaluate(() => { window.__load = 0; new MutationObserver(() => { window.__load += document.querySelectorAll('.app-load').length; }).observe(document.getElementById('app'), { childList: true }); });
    await q.clock.setFixedTime(MORN); await front(q);
    check('left open overnight, ' + h + ': it says today, and nothing on it moved, closed or lost the keyboard', night && await until(q, is) && J(await stands()) === at && await q.evaluate(() => window.__load === 0) && !s.errors.length, [at, J(await stands()), s.errors.join(' | ')].join(' / '));
    await s.ctx.close();
  }

  /* a topic of the in-person course is learnt on another device while its progress is on the screen here: the number and the star change in
     their place, and a row that is open stays open */
  {
    const s = await open('/maslul/#/sys/me', { note: COHORT, store: Object.assign({ 'etz7-state:solo': partway() }, meRec()) }), q = s.page;
    await q.waitForFunction(() => document.querySelector('.mp.sys.lit') && document.querySelector('.sky-me.on'), null, { timeout: 10000 }).catch(() => {});
    const star2 = () => q.evaluate(() => +document.querySelectorAll('.sky-me .sk-s')[1].style.getPropertyValue('--k')), k0 = await star2();
    await q.click('.me-ach > summary'); await q.evaluate(() => { document.querySelector('main.mp').kept = 1; });
    await q.clock.setFixedTime(later(1));
    await q.evaluate(([d, h]) => { localStorage.setItem('campus:apollo-02:done', d); localStorage.setItem('campus:apollo-02:quiz:t3', '1'); localStorage.setItem('campus:apollo-02:hist', h); document.dispatchEvent(new CustomEvent('campus:synced')); },
      [J({ t1: 1, t2: 1, t3: 1 }), J({ 'quiz:t1': [{ d: T - 1, s: 0.75 }], 'quiz:t2': [{ d: T, s: 0.8 }], 'quiz:t3': [{ d: T, s: 0.5 }, { d: T, s: 1 }] })]);
    check('a topic was learnt on another device: the progress of the in-person system says so in its place, with its star, and the open row stays open',
      await until(q, /7 מתוך 69 נושאים/) && await star2() > k0 && await q.evaluate(() => document.querySelector('main.mp').kept === 1 && document.querySelector('.me-ach').open) && !s.errors.length, J([(await says(q)).slice(0, 160), k0, await star2(), s.errors]));
    await s.ctx.close();
  }

  /* two topics are learnt on another device: they arrive from the account a moment after this one is opened (campus:synced) */
  const more = JSON.parse(partway()), nextUp = ch2.lessons[4];
  for (const l of ch2.lessons.slice(2, 4)) more.topics[ch2.id].lessons[l.id] = { done: ago(0.01) };
  const synced = (q) => q.evaluate((st) => { localStorage.setItem('etz7-state:solo', st); document.dispatchEvent(new CustomEvent('campus:synced')); }, J(more));
  const b = await open('/maslul/#/', { store: { 'etz7-state:solo': partway() } }), bp = b.page;
  await bp.evaluate(() => { document.querySelector('#bg img').kept = 1; });
  await synced(bp);
  check('two topics were learnt on another device: the home goes on from there, over the same photograph', await until(bp, new RegExp(nextUp.n)) && await bp.evaluate(() => document.querySelector('#bg img').kept === 1), await text(bp, '#main h1'));
  await bp.evaluate((st) => localStorage.setItem('etz7-state:solo', st), partway());
  await bp.goto(BASE + '/maslul/' + lessonHash(ch2, ch2.lessons[2]));
  await bp.waitForSelector('.les-page .les-p', { timeout: 15000 });
  await bp.evaluate(() => { document.querySelector('.les-page').kept = 1; });
  await synced(bp); await front(bp); await bp.waitForTimeout(400);
  check('a topic in the middle is left alone', await bp.evaluate(() => !!document.querySelector('.les-page') && document.querySelector('.les-page').kept === 1));
  check('another device: no errors', b.errors.length === 0, b.errors.join(' | '));
  await b.ctx.close();

  /* the in-person system: what is on now moves on by itself, and so does what the staff open */
  const wait = { grading: { unit_exam: 'server' }, exams: [{ assessment: 'apollo-02', kind: 'unit_exam', state: 'scheduled', opens_at: later(40).toISOString(), closes_at: later(140).toISOString(), items: 20, minutes: 30, pass_mark: 0.7 }] };
  const opened = { ...wait, exams: [{ ...wait.exams[0], state: 'open' }] };
  const c = await open('/maslul/#/sys', { note: COHORT, cal: calendar(), att: { ...HERE, state: 'before' }, more: { say: { grading_mode: wait.grading, my_exams: wait } }, store: { 'etz7-state:solo': partway() } }), cp = c.page;
  await cp.addInitScript(byHand); await cp.reload(); await until(cp, /עכשיו, עד 11:30/);
  await cp.evaluate(() => { document.querySelector('#main').kept = 1; });
  await cp.evaluate(([o, at]) => { window.__say.my_exams = o; window.__att = at; }, [opened, HERE]);
  await cp.clock.setFixedTime(later(71)); await minute(cp);
  check('11:31 in the in-person system: the next session is on now, the attendance can be marked and the exam is open, on the same screen',
    await until(cp, /עכשיו, עד (?!11:30)/) && await until(cp, /מבחן התרגול של פרק 2 פתוח/) && await until(cp, /לסמן/) && await cp.evaluate(() => document.querySelector('#main').kept === 1), (await says(cp)).slice(0, 300));
  await cp.clock.setFixedTime(MORN); await front(cp);
  check('and the next morning it is the first session of the new day', await until(cp, /עכשיו, עד 08:15/), (await says(cp)).slice(0, 300));
  check('the in-person system: no errors', c.errors.length === 0, c.errors.join(' | '));
  await c.ctx.close();

  /* its schedule on a phone shows one day: in the morning it is today, and a day that was picked stays as long as it is still today */
  const d = await open('/maslul/#/sys/schedule', { note: COHORT, cal: calendar(), att: HERE, width: 390 }), dp = d.page, picked = () => dp.getAttribute('.sc-days [aria-pressed="true"]', 'data-v');
  await dp.waitForSelector('.sc-days [aria-pressed="true"]', { timeout: 8000 });
  await dp.click('.sc-days [data-v="2026-12-16"]'); await front(dp); await dp.waitForTimeout(400);
  const same = await picked();
  await dp.clock.setFixedTime(MORN); await front(dp);
  await dp.waitForFunction(() => document.querySelector('.sc-days [aria-pressed="true"]')?.getAttribute('data-v') === '2026-12-15', null, { timeout: 5000 }).catch(() => {});
  check('the schedule on a phone: a day that was picked stays, and the next morning it opens on today', same === '2026-12-16' && await picked() === '2026-12-15', J([same, await picked()]));
  await d.ctx.close();

  /* the check-in opens while the trainee looks at it */
  const e = await open('/maslul/#/sys/checkin', { note: COHORT, att: { ...HERE, state: 'before' } }), ep = e.page;
  await ep.addInitScript(byHand); await ep.reload(); await until(ep, /הסימון נפתח ב-07:30/);
  await ep.focus('.ci-hist summary');
  await ep.evaluate((at) => { window.__att = at; }, HERE);
  await minute(ep); await ep.waitForTimeout(200);
  const early = await ep.locator('[data-ci="here"]').count();
  await ep.clock.setFixedTime(later(1.2)); await minute(ep);
  await ep.waitForSelector('[data-ci="here"]', { timeout: 6000 }).catch(() => {});
  check('the check-in opened: "אני כאן" is there by itself, it is said aloud, and the focus stays where it was', !early && await ep.locator('[data-ci="here"]').count() === 1 && /מסמנים נוכחות/.test(await ep.evaluate(() => document.getElementById('ciNews').textContent)) && await ep.evaluate(() => document.activeElement.matches('.ci-hist summary')),
    J([early, await ep.evaluate(() => [document.getElementById('ciNews').textContent, document.activeElement.outerHTML.slice(0, 90)])]));
  await e.ctx.close();

  /* an exam that opens at an hour: whoever waits on its screen sees it open */
  const x = await open('/maslul/#/sys/exam/ap02', { note: COHORT, more: { say: { grading_mode: wait.grading, my_exams: wait } }, store: { 'etz7-state:solo': partway() } }), xp = x.page;
  await xp.addInitScript(byHand); await xp.reload();
  const shut = await until(xp, /ייפתח/) && !(await xp.locator('[data-go]').count());
  await xp.evaluate((o) => { window.__say.my_exams = o; }, opened);
  await xp.clock.setFixedTime(later(41)); await minute(xp);
  check('an exam that opens at an hour: its button comes by itself to whoever waits on its screen', shut && await until(xp, /להתחיל/) && await xp.locator('[data-go]').count() === 1, (await says(xp)).slice(0, 200));
  /* and it says when it opens and when it closes as one would say it: the hour alone when both are on one day. In its row on the map of the course a word is enough. It is Monday, 14.12 */
  const told = [], goes = (h) => xp.evaluate((h) => { location.hash = h; }, h); await xp.clock.setFixedTime(NOW);
  await goes('#/sys/course'); await xp.click('[data-ch="ap02"]'); await xp.waitForSelector('[data-ch="ap02"][aria-current]');      /* the wheel turns to it: only then is it the chapter the map comes back to */
  for (const [state, from, to, words, row] of [['scheduled', 40, 140, /ייפתח היום ב-11:00 וייסגר ב-12:40\. יש בו ניסיון אחד\./, 'המבחן היום ב-11:00'], ['scheduled', 1300, 2860, /ייפתח מחר ב-08:00 וייסגר ביום רביעי, 16\.12, ב-10:00\. יש/, 'המבחן מחר'],
    ['scheduled', 2740, 2860, /ייפתח ביום רביעי, 16\.12, ב-08:00 וייסגר ב-10:00\. יש/, 'המבחן ב-16.12'], ['retake_scheduled', 2740, 2860, /מועד ב ייפתח ביום רביעי, 16\.12, ב-08:00 וייסגר ב-10:00\./, 'המבחן עוד סגור']]) {
    await xp.evaluate((o) => { window.__say.my_exams = o; }, { ...wait, exams: [{ ...wait.exams[0], state, opens_at: later(from).toISOString(), closes_at: later(to).toISOString() }] });
    await goes('#/sys/exam/ap02'); if (!await until(xp, words)) told.push(await says(xp));
    await goes('#/sys/course'); await xp.waitForSelector('[data-ch="ap02"][aria-current]'); const at = norm(await xp.locator('#tps li:last-child').innerText()); if (!at.endsWith(' ' + row)) told.push(at);
  }
  check('an exam that waits says when it opens and when it closes, today, tomorrow and later in the week, and so does its row on the map of the course', !told.length, J(told).slice(0, 500));
  check('the check-in and the exam: no errors', e.errors.length + x.errors.length === 0, e.errors.concat(x.errors).join(' | '));
  await x.ctx.close();

  /* Whoever learns for hours goes through many screens, and each is let go once it was left: a listener on the window that nobody takes away holds
     the screen it was made for, and with a topic all its photographs and its film. Here nothing but a weak word of each screen is kept, so what is
     still there after the browser cleaned up is held by the campus itself */
  const course = CATALOG.find((k) => k.id === 'apollo').id, all = ['campus', 'system'].map(async (who) => {
    const list = who === 'campus' ? ['#/', '#/course/' + course, lessonHash(ch1, ch1.lessons[0]), '#/course/' + course, lessonHash(ch2, ch2.lessons[1]), '#/exam/' + ch1.id] : ['#/sys', '#/sys/course', '#/sys/lesson/ap02/L1', '#/sys/course', '#/sys/lesson/ap03/L2', '#/sys/schedule', '#/sys/exam/ap02'];
    const g = await open('/maslul/' + list[0], { width: 390, height: 844, store: { 'etz7-state:solo': partway() }, ...(who === 'system' ? { note: COHORT, cal: calendar(), att: HERE } : {}) }), q = g.page;
    const drawn = () => q.waitForFunction(() => { const m = document.querySelector('#app main'); return !!m && !m.left && !document.querySelector('#app .app-load,#app[aria-busy="true"]'); }, null, { timeout: 15000 });
    for (const h of [...list.slice(1), '#/settings']) {
      await drawn(); await q.waitForTimeout(250);
      await q.evaluate((h) => { const m = document.querySelector('#app main'); m.left = true; (window.__left = window.__left || []).push([location.hash, new WeakRef(m)]); location.hash = h; }, h);
    }
    await drawn(); await q.waitForTimeout(3400);      /* a topic waits up to three seconds for its photographs */
    const cdp = await g.ctx.newCDPSession(q);
    for (let k = 0; k < 3; k++) { await cdp.send('HeapProfiler.collectGarbage'); await q.waitForTimeout(120); }
    const left = await q.evaluate(() => window.__left.map(([h, r]) => [h, !!r.deref()]));
    check('the screens that were left are let go, the ' + who, left.length === list.length && left.every((v) => !v[1]) && !g.errors.length, J([left, g.errors]));
    await g.ctx.close();
  });
  await Promise.all(all);
}

await browser.close();
server.close();
console.log((fail ? 'נכשל' : 'עבר') + ': "המסלול", הקמפוס החדש, ' + pass + ' בדיקות עברו' + (fail ? ', ' + fail + ' נכשלו' : ''));
process.exit(fail ? 1 : 0);
