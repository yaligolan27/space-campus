#!/usr/bin/env node
/* The record of the digital campus and the account [core] (maslul/app.js: digState, digMeet, digMerge, digBind, digSum).

     node tools/e2e_record.mjs        (run tools/build_web.sh first; reads dist/)

   The record of this device stays in etz7-state:solo. A copy of it is kept in campus:dig:solo, which campus-sync.js
   carries to the account and back like every campus:* key, and a short summary in campus:dig:sum is what the commanders
   of the campus and those responsible for a course are shown. Here nobody signs in and nothing is sent: the script
   writes into the browser's storage what campus-sync.js would have written (whose progress this browser holds, and the
   copy that came down from the account, in the order of keys the database returns), opens the real screens, and reads
   what they did with it. The clock is fixed at Monday 14.12.2026.
     1. a record that was kept on the device before the account kept a copy gets its copy and its owner
     2. two devices of one learner: nothing learnt on either is lost, both settle on the same record, and then rest
     3. the same record in another order of keys is the same record: nothing is written again
     4. another person's record on this browser is never merged, and never shown
     5. progress that comes down in the middle of learning joins the next thing that is saved
     6. the summary others are shown: counts and days only
     7. a record too large for the account stays on the device, and the screens work */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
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
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail !== undefined ? '   ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : '')); } }

const C = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo.json'), 'utf8'));
const LESSONS = C.chapters.reduce((n, c) => n + c.lessons.length, 0);
const [A, B] = [C.chapters[0].id, C.chapters[1].id];
const [L1, L2, L3, L4] = C.chapters[0].lessons.map((l) => l.id);
const M1 = C.chapters[1].lessons[0].id;
const NOW = new Date('2026-12-14T08:20:00Z');
const P = 'etz7-state:solo', M = 'campus:dig:solo', SUM = 'campus:dig:sum', META = 'campus-sync';

/* one text for one content, as the screens compare two copies */
function canon(v) {
  if (Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map((k) => JSON.stringify(k) + ':' + canon(v[k])).join(',') + '}';
  return JSON.stringify(v === undefined ? null : v);
}
/* a value as it comes back from the account: the database keeps the keys of an object by length and then by letter */
function fromAccount(v) {
  if (Array.isArray(v)) return v.map(fromAccount);
  if (v && typeof v === 'object') { const o = {}; Object.keys(v).sort((a, b) => a.length - b.length || (a < b ? -1 : a > b ? 1 : 0)).forEach((k) => { o[k] = fromAccount(v[k]); }); return o; }
  return v;
}
const acct = (v) => JSON.stringify(fromAccount(v));
const meta = (uid) => JSON.stringify({ uid, pull: NOW.getTime(), k: {} });

/* the same learner on two devices. X: the first device, saved on the 12th. Y: the second, saved on the 13th. */
const T1 = '2026-12-12T10:00:00.000Z', T2 = '2026-12-13T18:00:00.000Z';
const EV1 = { t: '2026-12-12T09:30:00.000Z', topic: A, kind: 'check', text: 'בדיקה א', ok: true }, EV2 = { t: '2026-12-13T17:00:00.000Z', topic: A, kind: 'check', text: 'בדיקה ב', ok: true };
const X = { v: 1, started: '2026-12-10', course: 'apollo', cur: {}, topic: A,
  topics: { [A]: { lessons: { [L1]: { done: '2026-12-10T09:00:00.000Z', test: { pass: true, score: 7, of: 8 } }, [L2]: { done: '2026-12-12T09:30:00.000Z' }, [L4]: { mstep: 3, mtries: 1, parts: { pos: { maslul: 0.5 } } } }, lab: { tasks: [] }, sims: {}, test: null, proven: null } },
  cards: { c1: { S: 3, D: 5, last: 100, due: 200, reps: 1 }, c3: { due: 50, topic: A, seeded: 10 } }, evidence: [EV1], days: { '2026-12-10': 12, '2026-12-12': 20 }, sims: ['s1'], prefs: {}, saved: T1, acct: 'u-1' };
const Y = { v: 1, started: '2026-12-11', course: 'apollo', cur: {}, topic: B,
  topics: { [A]: { lessons: { [L2]: { done: '2026-12-11T08:00:00.000Z' }, [L3]: { done: '2026-12-13T17:00:00.000Z' }, [L4]: { mstep: 2, mtries: 3, parts: { pos: { maslul: 0.25 } } } }, lab: { tasks: [] }, sims: {}, test: { pass: true, score: 17, of: 20, at: '2026-12-13T17:30:00.000Z' }, proven: null },
    [B]: { lessons: { [M1]: { done: '2026-12-13T17:50:00.000Z' } }, lab: { tasks: [] }, sims: {}, test: null, proven: null } },
  cards: { c1: { S: 9, D: 5, last: 300, due: 900, reps: 2 }, c2: { due: 70, topic: A, seeded: 20 } }, evidence: [EV2, EV1], days: { '2026-12-12': 5, '2026-12-13': 30 }, sims: ['s2'], prefs: {}, saved: T2, acct: 'u-1' };
/* the big exams of a course (bigExam() in maslul/app.js). The first was passed on X, and tried again on Y, where a third try is open. The second is
   open on both, further on Y. The third was finished on X, while on Y the same try still stood open */
X.exams = { 'apollo/p1': { pass: true, score: 26, of: 30, best: 87, at: '2026-12-12T09:00:00.000Z', miss: ['q1'], n: 1 },
  'apollo/p2': { n: 0, mid: { k: 0, q: ['q1', 'q2', 'q3'], a: [1], t: 100 } },
  'apollo/p3': { pass: false, score: 9, of: 28, best: 32, at: '2026-12-12T09:40:00.000Z', miss: ['q5'], n: 1 } };
Y.exams = { 'apollo/p1': { pass: false, score: 12, of: 30, best: 40, at: '2026-12-13T09:00:00.000Z', miss: ['q2', 'q3'], n: 2, mid: { k: 2, q: ['q7', 'q8'], a: [0], t: 300 } },
  'apollo/p2': { n: 0, mid: { k: 0, q: ['q1', 'q2', 'q3'], a: [1, 0], t: 200 } },
  'apollo/p3': { n: 0, mid: { k: 0, q: ['q5', 'q6'], a: [1], t: 50 } } };
const without = (o, k) => { const c = JSON.parse(JSON.stringify(o)); delete c[k]; return c; };

/* the stand-in for assets/campus-auth.js: an account is "signed in", and nothing is asked of a server. who: the id of
   the saved session (CampusAuth.uid); without it the screens go by whose progress the browser holds, as before a sign-in */
function standIn(who) {
  window.CampusAuth = {
    uid: function () { return who || ''; },
    wanted: function () { return true; }, session: function () { return Promise.resolve({ access_token: 'test' }); },
    hint: function () { return { n: 'דנה לוי', r: 1 }; }, door: function () { return Promise.resolve(true); },
    me: function () { return Promise.resolve({ email: 'dana@example.org', is_admin: false, staff: [], enrollments: [], forms: {}, profile: { full_name: 'דנה לוי', status: 'active', registered_at: '2026-12-01T10:00:00Z', org: {} },
      campus: { owner_of: [], hidden: [], closed: [], enrolled: ['apollo'], inbox: 0, commander: false, team: 0, commanders: [] } }); },
    rpc: function () { return Promise.resolve(null); }, explain: function () { return 'משהו לא עבד.'; }, fieldOf: function () { return ''; }, signOut: function () {}
  };
}

const browser = await chromium.launch();
const bad = [];
async function open(store, hash = '/me', who = '') {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce', locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript((st) => {
    if (!sessionStorage.getItem('e2e-seeded')) { sessionStorage.setItem('e2e-seeded', '1'); for (const k of Object.keys(st)) localStorage.setItem(k, st[k]); }
  }, store);
  await ctx.addInitScript(standIn, who);
  const page = await ctx.newPage();
  await page.clock.setFixedTime(NOW);
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(BASE + '/maslul/#' + hash, { waitUntil: 'load' });
  await drawn(page);
  return { page, done: async (what) => { if (errors.length) bad.push(what + ': ' + JSON.stringify(errors)); await ctx.close(); } };
}
async function drawn(page) {
  await page.waitForFunction(() => { const a = document.getElementById('app'); return a && !a.hasAttribute('aria-busy') && a.children.length && !a.querySelector('.app-load'); }, null, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(150);
}
async function go(page, hash) { await page.evaluate((h) => { location.hash = h; }, hash); await drawn(page); }
const raw = (page, k) => page.evaluate((key) => localStorage.getItem(key), k);
const val = async (page, k) => { const r = await raw(page, k); try { return JSON.parse(r); } catch (e) { return null; } };
const put = (page, pairs) => page.evaluate((o) => { for (const k of Object.keys(o)) localStorage.setItem(k, o[k]); }, pairs);
/* how many topics are done, as "my progress" says it, and what it says to somebody who has not started */
const topicsDone = async (page) => { const t = await page.locator('.mp h1').innerText().catch(() => ''), m = /^(\d+) מתוך/.exec(t); return m ? +m[1] : t ? 0 : -1; };
const asNew = async (page) => await page.locator('.mp h1').innerText().catch(() => '') === 'עוד לא התחלת' && /הנושא הראשון ידליק/.test(await page.locator('.mp-p').innerText()) && await page.locator('.mp-map li:not(.k-none):not(.k-soon)').count() === 0;
const same = (a, b) => canon(a) === canon(b);
const lessonsDone = (rec) => Object.keys(rec.topics || {}).reduce((n, c) => n + Object.values(rec.topics[c].lessons || {}).filter((l) => l.done).length, 0);

/* ---------- 1. the record of the device gets its copy in the account ---------- */
console.log('1. a record from before the account kept a copy');
{
  const legacy = without(X, 'acct');
  const { page, done } = await open({ [P]: JSON.stringify(legacy), [META]: meta('u-1') });
  const p = await val(page, P), m = await val(page, M);
  check('the record of the device is copied to the key the account keeps', !!m && same(m, p) && await raw(page, M) === await raw(page, P), m);
  check('the copy says whose it is (the account this browser syncs with), and nothing else changed', p.acct === 'u-1' && same(without(p, 'acct'), legacy));
  check('the screens show the same progress as before', await topicsDone(page) === 2, await topicsDone(page));
  check('the summary for a commander is written with it', !!(await val(page, SUM)));
  await done('legacy, signed in');
}
{
  /* nobody has synced on this browser yet: the copy is made anyway, with no owner, so the first sync finds it */
  const legacy = without(X, 'acct'), str = JSON.stringify(legacy);
  const { page, done } = await open({ [P]: str });
  check('before the first sync the copy is made as it is, with no owner', await raw(page, M) === str && await raw(page, P) === str);
  /* the first sync: this browser now belongs to an account, and the account already holds a copy from another device.
     campus-sync.js lets the account's value win on a first meeting, and tells the screens */
  await put(page, { [META]: meta('u-1'), [M]: acct(Y) });
  await page.evaluate(() => document.dispatchEvent(new CustomEvent('campus:restored')));
  await drawn(page);
  const p = await val(page, P);
  check('on the first sync the device\'s own record and the account\'s copy are joined', lessonsDone(p) === 4 && p.acct === 'u-1' && await raw(page, M) === await raw(page, P), p && p.topics);
  check('and the screen follows', await topicsDone(page) === 4, await topicsDone(page));
  await done('legacy, first sync');
}
{
  const { page, done } = await open({});
  check('with no record at all nothing is written', await raw(page, M) === null && await raw(page, SUM) === null && await raw(page, P) === null);
  await done('nothing');
}

/* ---------- 2. two devices of one learner ---------- */
console.log('2. two devices of one learner');
let merged1 = null;
{
  /* the first device holds X; the copy that came down from the account is Y, saved later on the second device */
  const { page, done } = await open({ [P]: JSON.stringify(X), [M]: acct(Y), [META]: meta('u-1') });
  const p = await val(page, P), t = p.topics[A], l = t.lessons;
  merged1 = p;
  check('a lesson finished on either device is finished', !!l[L1].done && !!l[L2].done && !!l[L3].done && !!p.topics[B].lessons[M1].done && lessonsDone(p) === 4, l);
  check('a lesson finished on both keeps its first day', l[L2].done === '2026-12-11T08:00:00.000Z');
  check('a lesson in the middle keeps the furthest place and the larger count of tries', l[L4].mstep === 3 && l[L4].mtries === 3 && l[L4].parts.pos.maslul === 0.5 && !l[L4].done, l[L4]);
  check('results stay: the short quiz of the first device, the practice exam of the second', l[L1].test.pass === true && t.test.pass === true && t.test.score === 17);
  check('a big exam: the last try, with the pass and the best result of the other one, and the try that is open now', same(p.exams['apollo/p1'], { ...Y.exams['apollo/p1'], pass: true, best: 87 }), p.exams['apollo/p1']);
  check('a big exam that is open on both goes on from the further place; one that was finished meanwhile is not open any more', same(p.exams['apollo/p2'], Y.exams['apollo/p2']) && same(p.exams['apollo/p3'], X.exams['apollo/p3']), [p.exams['apollo/p2'], p.exams['apollo/p3']]);
  check('review questions: the later answer of each, and the questions only one device had', p.cards.c1.last === 300 && !!p.cards.c2 && !!p.cards.c3, p.cards);
  check('evidence is joined without doubles, the newest first', p.evidence.length === 2 && p.evidence[0].text === 'בדיקה ב' && p.evidence[1].text === 'בדיקה א', p.evidence);
  check('learning days are joined, the longer day kept', same(p.days, { '2026-12-10': 12, '2026-12-12': 20, '2026-12-13': 30 }), p.days);
  check('the place and the time of saving are the later device\'s; the start is the earlier one', p.topic === B && p.saved === T2 && p.started === '2026-12-10' && p.acct === 'u-1' && same(p.sims.slice().sort(), ['s1', 's2']));
  check('both keys hold the joined record, so it goes up to the account', await raw(page, M) === await raw(page, P));
  check('the screen shows it', await topicsDone(page) === 4, await topicsDone(page));
  const before = [await raw(page, P), await raw(page, M), await raw(page, SUM)];
  await page.reload({ waitUntil: 'load' }); await drawn(page);
  await go(page, '/'); await go(page, '/me');
  check('and then it rests: opening the screens again writes nothing', same(before, [await raw(page, P), await raw(page, M), await raw(page, SUM)]));
  await done('two devices, first');
}
{
  /* the second device holds Y, and the copy from the account is X */
  const { page, done } = await open({ [P]: JSON.stringify(Y), [M]: acct(X), [META]: meta('u-1') });
  check('the other device reaches exactly the same record', same(await val(page, P), merged1), await val(page, P));
  await done('two devices, second');
}
{
  /* the joined record came down to a device that already holds it, from the account, in the account's order of keys */
  const { page, done } = await open({ [P]: JSON.stringify(merged1), [M]: acct(merged1), [META]: meta('u-1') });
  check('a copy that equals the record is not sent up again', await raw(page, M) === acct(merged1) && same(await val(page, P), merged1));
  await done('two devices, settled');
}

/* ---------- 3. the same record in another order of keys ---------- */
console.log('3. the same record in another order of keys');
{
  const { page, done } = await open({ [P]: JSON.stringify(X), [M]: acct(X), [META]: meta('u-1') });
  check('the copy from the account is left exactly as it came', await raw(page, M) === acct(X));
  check('and the device\'s record holds the same content', same(await val(page, P), X));
  const sum = await val(page, SUM);
  await done('same content');
  const again = await open({ [P]: JSON.stringify(X), [M]: acct(X), [META]: meta('u-1'), [SUM]: acct(sum) });
  await go(again.page, '/'); await go(again.page, '/me');
  check('the summary from the account, with the same content, is not written again either', await raw(again.page, SUM) === acct(sum));
  await again.done('same summary');
}

/* ---------- 4. another person's record on this browser ---------- */
console.log('4. another person\'s record on this browser');
{
  /* the record on the device belongs to another account, and this account has no copy yet */
  const other = { ...X, acct: 'u-other' }, str = JSON.stringify(other);
  const { page, done } = await open({ [P]: str, [META]: meta('u-1') });
  check('it is not shown: the screens open as for a new learner', await asNew(page));
  check('it is not copied into this account, and no summary of it is written', await raw(page, M) === null && await raw(page, SUM) === null && await raw(page, P) === str);
  await go(page, '/lesson/' + A + '/' + L3);
  await page.waitForFunction((k) => !!localStorage.getItem(k), M, { timeout: 8000 }).catch(() => {});
  const p = await val(page, P);
  check('the first thing this learner does starts their own record, with nothing of the other\'s', !!p && p.acct === 'u-1' && lessonsDone(p) === 0 && p.topic === A && same(await val(page, M), p), p && { acct: p.acct, topics: p.topics });
  await done('another account, no copy');
}
{
  /* the record on the device belongs to another account, and this account's own copy came down */
  const { page, done } = await open({ [P]: JSON.stringify({ ...X, acct: 'u-other' }), [M]: acct(Y), [META]: meta('u-1') });
  const p = await val(page, P);
  check('the account\'s copy is taken as it is: nothing of the other person joins it', same(p, Y) && !p.topics[A].lessons[L1], p.topics[A].lessons);
  check('and it is not sent up again', await raw(page, M) === acct(Y));
  check('the screen shows this account\'s progress', await topicsDone(page) === 3, await topicsDone(page));
  await done('another account, own copy');
}

{
  /* another account has just signed in on this browser, and campus-sync.js has not moved the browser to it yet: the
     record and its copy are still the previous learner's */
  const str = JSON.stringify(X);
  const { page, done } = await open({ [P]: str, [M]: str, [META]: meta('u-1') }, '/me', 'u-2');
  check('from the first screen the newcomer is not shown the previous learner\'s progress', await asNew(page));
  check('and nothing of it is touched', await raw(page, P) === str && await raw(page, M) === str);
  await go(page, '/lesson/' + A + '/' + L3);
  await page.waitForFunction(([k, v]) => localStorage.getItem(k) !== v, [P, str], { timeout: 8000 }).catch(() => {});
  const p = await val(page, P);
  check('what the newcomer does is their own record from the start', !!p && p.acct === 'u-2' && lessonsDone(p) === 0 && same(await val(page, M), p), p && { acct: p.acct, topics: p.topics });
  await done('another account, before the browser moved');
}
{
  /* the same moment, with a record from before records carried an owner: it is the previous learner's, and it says so
     before anything else happens on the page */
  const legacy = JSON.stringify(without(X, 'acct'));
  const { page, done } = await open({ [P]: legacy, [M]: legacy, [META]: meta('u-1') }, '/me', 'u-2');
  const p = await val(page, P);
  check('a record with no owner is marked as the last learner\'s while the page loads', p.acct === 'u-1' && same(without(p, 'acct'), without(X, 'acct')) && await raw(page, M) === await raw(page, P));
  check('so the newcomer is not shown it, and does not inherit it', await asNew(page) && await raw(page, SUM) === null);
  await done('another account, a record with no owner');
}
{
  /* the copy on the browser is still another account's, and this device has no record of its own */
  const { page, done } = await open({ [M]: JSON.stringify(X), [META]: meta('u-1') }, '/me', 'u-2');
  check('another account\'s copy alone is never taken as this learner\'s record', await raw(page, P) === null && await raw(page, M) === JSON.stringify(X) && await asNew(page));
  await done('another account, the copy alone');
}
{
  /* the usual case: the saved session and the progress on the browser are the same account's */
  const { page, done } = await open({ [P]: JSON.stringify(X), [M]: acct(Y), [META]: meta('u-1') }, '/me', 'u-1');
  check('the same account on both sides: the two copies are joined as on any second device', lessonsDone(await val(page, P)) === 4 && await topicsDone(page) === 4);
  await done('same account');
}

/* ---------- 5. progress that comes down in the middle of learning ---------- */
console.log('5. progress that comes down in the middle of learning');
{
  const { page, done } = await open({ [P]: JSON.stringify(X), [M]: JSON.stringify(X), [META]: meta('u-1') }, '/lesson/' + A + '/' + L4);
  await page.waitForSelector('h1', { timeout: 8000 }).catch(() => {});
  /* campus-sync.js brings the copy of the other device while the lesson is open: no event, the screen is not touched */
  const h1 = await page.locator('h1').first().innerText().catch(() => '');
  await put(page, { [M]: acct(Y) });
  await page.waitForTimeout(300);
  check('the open lesson is not drawn again', await page.locator('h1').first().innerText().catch(() => '') === h1 && h1 !== '');
  await go(page, '/me');
  const p = await val(page, P);
  check('the next screen holds both: what this device learnt and what came down', lessonsDone(p) === 4 && !!p.topics[A].lessons[L1].done && !!p.topics[A].lessons[L3].done && await raw(page, M) === await raw(page, P), p.topics[A].lessons);
  const was = await raw(page, P);
  await go(page, '/lesson/' + A + '/' + L4);
  /* a topic writes where the reader is once they have stayed there a moment (rest() in maslul/lesson.js), so it is waited for */
  await page.waitForFunction(([k, v]) => localStorage.getItem(k) !== v, [P, was], { timeout: 8000 }).catch(() => {});
  const q = await val(page, P);
  check('and what is saved next is saved on top of it', lessonsDone(q) === 4 && q.saved === NOW.toISOString() && q.topic === A && await raw(page, M) === await raw(page, P), { saved: q.saved, topic: q.topic });
  await done('in the middle');
}

/* ---------- 6. the summary others are shown ---------- */
console.log('6. the summary others are shown');
{
  const { page, done } = await open({ [P]: JSON.stringify(X), [M]: acct(Y), [META]: meta('u-1') });
  const s = await val(page, SUM), text = await raw(page, SUM);
  check('per course: lessons done out of all, chapters completed out of all, the day of the last one', same(s.c, { apollo: { l: [4, LESSONS], ch: [1, C.chapters.length], at: '2026-12-13' } }), s.c);
  check('the last learning day, the streak that ended on it (the Friday in the middle does not break it), the last learning days', s.day === '2026-12-13' && s.streak === 3 && same(s.days, ['2026-12-10', '2026-12-12', '2026-12-13']), s);
  check('counts and days only: no answers, no results, no minutes, no text', same(Object.keys(s).sort(), ['c', 'day', 'days', 'streak', 'v']) && !/score|pass|evidence|cards|בדיקה|text|mstep/.test(text) && text.length < 400, text);
  await done('summary');
}

/* ---------- 7. a record too large for the account ---------- */
console.log('7. a record too large for the account');
{
  const big = { ...without(X, 'acct'), evidence: Array.from({ length: 240 }, (_, i) => ({ t: '2026-12-12T09:30:00.000Z', topic: A, kind: 'check', text: 'ש'.repeat(1000) + i, ok: true })) };
  const { page, done } = await open({ [P]: JSON.stringify(big), [META]: meta('u-1') });
  check('it stays on the device and is not copied for the account', JSON.stringify(big).length > 230000 && await raw(page, M) === null);
  check('the screens work, and the summary is still written', await topicsDone(page) === 2 && !!(await val(page, SUM)));
  await done('too large');
}

check('no errors on any screen', bad.length === 0, bad.join('\n          '));
await browser.close();
server.close();
console.log((fail ? 'FAILED' : 'passed') + ': ' + pass + ' checks passed' + (fail ? ', ' + fail + ' failed' : ''));
process.exit(fail ? 1 : 0);
