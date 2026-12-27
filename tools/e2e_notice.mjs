#!/usr/bin/env node
/* The daily notice of the practice (maslul/notice.js), in a real browser against a LOCAL database, never the cloud: from the switch
   in the settings to the words that the device shows.

     1. closed to learners (the setting daily_notice): nobody but an admin sees that it exists
     2. an admin turns it on: this device is kept in the database, and so is what waits in the practice; the hour that is chosen
     3. the round of the database takes this device and says how many questions and which streak, the words are made by the service
        (supabase/functions/notice/logic.ts), and the file of the campus shows them (campus/assets/notice-worker.js)
     4. a press on a notice while the campus is open goes to the practice, also when its screen stands there since yesterday, and
        not out of an exam
     5. the practice is done: at once nothing waits for the database either, and the notice that still stands goes, also when it
        was done on another device
     6. a sample, turning it off, signing out, another account on the same browser
     7. open to all: one offer at the end of a practice, and never again
     8. an iPhone, which gives notices only to a campus on its home screen; a browser that refused; a browser without notices

   The push service itself (Google, Apple) is played here: Chromium under test has no address there. The encryption and the
   signature are checked in tools/test_notice.mjs, and who gets what and when in supabase/tests/daily_notice_test.sql.

   Needs, all local (scripts/site-check.sh browser db does it): a fresh database with the migrations and the admin invite of
   yahli@example.com, node tools/dev_backend.mjs --port 8788, node tools/dev_server.mjs dist --port 8787 (after tools/build_web.sh).
   Run:  node tools/e2e_notice.mjs --db postgresql://postgres:postgres@127.0.0.1:5432/campus_e2e [--shots <dir>]
   Every name and address in this file is made up. */
import { createRequire, stripTypeScriptTypes } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const WEB = arg('web', 'http://127.0.0.1:8787'), BE = arg('api', 'http://127.0.0.1:8788'), DB = arg('db', process.env.E2E_DB || ''), SHOTS = arg('shots', '');
if (!/@(127\.0\.0\.1|localhost)[:/]/.test(DB)) { console.error('--db: a database on this computer'); process.exit(2); }
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const L = await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(read('supabase/functions/notice/logic.ts'), { mode: 'transform' })));

let pass = 0; const fails = [], problems = [];
const ok = (c, what, more) => { if (c) pass++; else { fails.push(what); console.log('  ✗ ' + what + (more == null ? '' : '   ' + (typeof more === 'string' ? more : JSON.stringify(more)))); } };
const sql = (q) => execFileSync('psql', [DB, '-X', '-At', '-q', '-v', 'ON_ERROR_STOP=1', '-c', q], { encoding: 'utf8' }).trim();
const one = (q) => { const t = sql(`select to_jsonb(x) from (${q}) x`); return t ? JSON.parse(t) : null; };
const session = (email, name) => fetch(BE + '/dev/session', { method: 'POST', body: JSON.stringify({ email, name }) }).then((r) => r.json());
const norm = (t) => String(t || '').replace(/\s+/g, ' ').trim();
/* the database works a moment after the browser: asked again until it answers so, for five seconds at most */
async function until(f, want = (x) => x) { let v; for (let i = 0; i < 25; i++) { v = await f(); if (want(v)) return v; await new Promise((r) => setTimeout(r, 200)); } return v; }

/* a learner in the middle of a course: 12 questions wait today, and three days of learning up to yesterday */
const CARDS = JSON.parse(read('dist/maslul/data/apollo-cards.json')).cards, C1 = JSON.parse(read('dist/maslul/data/apollo.json')).chapters[0], MINE = CARDS.filter((c) => c.ch === C1.id).slice(0, 12);
const day = (k) => new Date(Date.now() + k * 864e5).toLocaleDateString('en-CA', { timeZone: 'Asia/Jerusalem' });
const RECORD = JSON.stringify({ v: 1, started: day(-4), course: 'apollo', cur: {}, topic: C1.id, topics: { [C1.id]: { lessons: Object.fromEntries(C1.lessons.map((l) => [l.id, { done: new Date(Date.now() - 2 * 864e5).toISOString() }])) } },
  cards: Object.fromEntries(MINE.map((c) => [c.id, { due: Date.now() - 36e5, topic: C1.id, seeded: Date.now() - 2 * 864e5 }])), evidence: [], days: { [day(-1)]: 3, [day(-2)]: 3, [day(-3)]: 3 }, sims: [], prefs: {}, saved: new Date().toISOString() });
/* the evening of a day on which notices are sent: today, or Sunday when today is a Friday or a Saturday */
const evening = (clock) => { let k = 0; while (/Fri|Sat/.test(new Date(Date.now() + k * 864e5).toLocaleDateString('en-US', { timeZone: 'Asia/Jerusalem', weekday: 'short' }))) k++; return `('${day(k)} ${clock}'::timestamp at time zone 'Asia/Jerusalem')`; };

/* runs in the page before its scripts: an address from the push service, as a browser gives it once the file that shows the notice runs */
function service([p256dh, auth]) {
  const AT = 'e2e-push', kept = () => JSON.parse(localStorage.getItem(AT) || 'null');
  const sub = (o) => ({ endpoint: o.e, expirationTime: null, options: { userVisibleOnly: true, applicationServerKey: Uint8Array.from(o.k).buffer },
    toJSON: () => ({ endpoint: o.e, expirationTime: null, keys: { p256dh, auth } }), unsubscribe: () => { localStorage.removeItem(AT); return Promise.resolve(true); } });
  if (!window.PushManager) return;
  PushManager.prototype.getSubscription = () => Promise.resolve(kept() ? sub(kept()) : null);
  PushManager.prototype.subscribe = (x) => navigator.serviceWorker.getRegistration('/assets/').then((r) => {
    if (!r || !r.active || !x.userVisibleOnly) throw new DOMException('Subscription failed - no active Service Worker', 'AbortError');
    localStorage.setItem(AT, JSON.stringify({ e: 'https://fcm.googleapis.com/fcm/send/e2e-' + Math.random().toString(36).slice(2) + ':APA91b', k: [...new Uint8Array(x.applicationServerKey.buffer)] }));
    return sub(kept());
  });
}
const PHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1';
const browser = await chromium.launch({ channel: 'chromium' });      /* the whole browser: the small one that tests use by default refuses every notice */
async function open(who, o = {}) {
  const context = o.context || await browser.newContext({ viewport: o.phone ? { width: o.phone, height: 780 } : { width: 1280, height: 800 }, locale: 'he-IL', timezoneId: 'Asia/Jerusalem', reducedMotion: 'reduce',
    deviceScaleFactor: SHOTS ? 2 : 1, isMobile: !!o.phone, hasTouch: !!o.phone, ...(o.agent ? { userAgent: o.agent } : {}) });
  if (!o.context) {
    await context.grantPermissions(['notifications'], { origin: WEB });
    await context.route('https://*.supabase.co/**', async (route) => {
      const q = route.request(), u = new URL(q.url()), h = {};
      for (const k of ['authorization', 'content-profile', 'accept-profile', 'prefer', 'content-type']) { const v = await q.headerValue(k); if (v) h[k] = v; }
      const r = await fetch(BE + u.pathname + u.search, { method: q.method(), headers: h, body: ['GET', 'HEAD', 'OPTIONS'].includes(q.method()) ? undefined : q.postData() });
      await route.fulfill({ status: r.status, headers: { 'content-type': r.headers.get('content-type') || 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, body: Buffer.from(await r.arrayBuffer()) }).catch(() => {});
    });
    await context.addInitScript(([s, rec]) => { try { if (localStorage.getItem('e2e-seeded')) return; localStorage.setItem('e2e-seeded', '1'); localStorage.setItem('sb-nnwacphiiwauzytzhsgw-auth-token', s); if (rec) localStorage.setItem('etz7-state:solo', rec); } catch (e) { /* about:blank */ } }, [JSON.stringify(who), o.empty ? '' : RECORD]);
    if (o.none) await context.addInitScript(() => { delete window.PushManager; delete window.Notification; });
    if (o.answer) await context.addInitScript((a) => { let now = a[0]; Object.defineProperty(Notification, 'permission', { get: () => now }); Notification.requestPermission = () => Promise.resolve(now = a[1]); }, o.answer);
    await context.addInitScript(service, [KEYS.phone, KEYS.auth]);
  }
  const page = await context.newPage(); page.setDefaultTimeout(12000);
  page.on('pageerror', (e) => problems.push((o.name || 'page') + ': ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) problems.push((o.name || 'page') + ' console: ' + m.text().slice(0, 200)); });
  await page.goto(WEB + '/maslul/' + (o.at || '#/')); await page.locator('#app:not([aria-busy])').waitFor();
  return { context, page };
}
const go = async (p, h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForFunction((x) => location.hash === x && !document.querySelector('#app[aria-busy]'), h); };
const shot = (p, name, sel) => (SHOTS ? (sel ? p.locator(sel).screenshot({ path: `${SHOTS}/${name}.png` }) : p.screenshot({ path: `${SHOTS}/${name}.png` })) : null);
const FOLD = 'details.fold:has(#rvAt)', ROW = '#rvNt';
async function fold(p) { await go(p, '#/settings'); await p.locator(FOLD).waitFor(); if (!(await p.locator(FOLD).evaluate((d) => d.open))) await p.click(FOLD + ' > summary'); await p.waitForTimeout(700); }
const says = (p) => p.locator(ROW).innerText().then(norm);
const pressed = (p) => p.locator(ROW + ' [data-nt]').getAttribute('aria-pressed');
const fits = (p) => p.evaluate(() => document.documentElement.scrollWidth <= Math.min(innerWidth, screen.width) + 1);
/* the questions of today, all of them: the first answer to each */
async function practise(p, from = '#/practice/go') {
  await go(p, from);
  for (let i = 0; i < 40; i++) {
    await p.locator('.opt[data-opt], .numin input, [data-end]').first().waitFor();
    if (await p.locator('[data-end]').count()) return;
    const at = await p.locator('.q-t').innerText();
    if (await p.locator('.numin input').count()) { await p.fill('.numin input', '1'); await p.click('#pfoot [data-act="check"]'); } else await p.locator('.opt[data-opt]').first().click();
    await p.evaluate(() => document.dispatchEvent(new Event('pointerdown')));      /* it waits for the learner, and not for the timer */
    await p.locator('#pfoot .btn:visible').first().click().catch(() => {});
    await p.waitForFunction((t) => document.querySelector('[data-end]') || (document.querySelector('.q-t') || { innerText: t }).innerText !== t, at);
  }
}
const KEYS = { ...(await L.makeKeys()), phone: 'B' + 'k'.repeat(86), auth: 'a'.repeat(22) };
const NEXT = (mail) => one(`select s.value as v from campus.user_state s join auth.users u on u.id = s.user_id where u.email = '${mail}' and s.key = 'campus:next'`)?.v;
const DEVICE = (mail) => one(`select d.endpoint, d.site, d.p256dh from campus_private.notice_devices d join auth.users u on u.id = d.user_id where u.email = '${mail}'`);
const WAITS = (mail, d = day(0)) => one(`select (campus_private.notice_state(u.id, '${d}')).* from auth.users u where u.email = '${mail}'`);
const BOSS = 'yahli@example.com', LEARNER = 'notice.learner@example.com';
/* the person begins again: nothing in the account, and no device */
const anew = (mail) => sql(`delete from campus_private.notice_devices where user_id in (select id from auth.users where email = '${mail}'); delete from campus.user_state where user_id in (select id from auth.users where email = '${mail}')`);

try {
  sql(`insert into campus_private.notice_keys (public_key, private_key) values ('${KEYS.public}', '${KEYS.private}') on conflict (one) do nothing`);
  KEYS.public = sql('select public_key from campus_private.notice_keys');
  sql(`update campus.settings set value = '"admins"' where key = 'daily_notice'; delete from campus_private.notice_runs`); anew(BOSS); anew(LEARNER);      /* so that it can run again on the same database */

  console.log('1. closed to learners');
  const learner = await session(LEARNER, 'לומדת בדויה');
  sql(`update campus.profiles set status = 'active' where id = (select id from auth.users where email = '${LEARNER}')`);
  const A = await open(learner, { name: 'learner' }), a = A.page;
  await fold(a);
  ok(await a.locator(ROW).isHidden() && await a.locator('#rvG').isVisible() && !/התראה/.test(await a.locator(FOLD).innerText()), 'a learner sees the calendar alone');
  ok(await a.evaluate(() => navigator.serviceWorker.getRegistrations().then((r) => r.length)) === 0 && await a.evaluate(() => localStorage.getItem('campus:next')) === null, 'and nothing was registered or written');
  await A.context.close();

  console.log('2. an admin turns it on');
  const boss = await session(BOSS, 'מנהל בדוי');
  const B = await open(boss, { name: 'admin' }), b = B.page;
  await fold(b); await b.locator(ROW + ' .sw').waitFor();
  ok(/^התראה יומית הודעה אחת במכשיר הזה, בימים א׳ עד ה׳, ורק אם התרגול עוד מחכה$/.test(await says(b)) && await pressed(b) === 'false', 'one row, off', await says(b)); await shot(b, 'off-1280');
  await b.click(ROW + ' [data-nt]'); await b.locator(ROW + ' [data-nt-try]').waitFor();
  ok(await pressed(b) === 'true' && /פועלת במכשיר הזה\./.test(await says(b)), 'one press, and it is on', await says(b)); await shot(b, 'on-1280');
  const d0 = DEVICE(BOSS);
  ok(d0 && d0.p256dh === KEYS.phone && d0.endpoint === await b.evaluate(() => JSON.parse(localStorage.getItem('e2e-push')).e), 'the address of this device is kept', d0);
  ok(await b.evaluate(() => { const k = JSON.parse(localStorage.getItem('e2e-push')).k; return btoa(String.fromCharCode(...k)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }) === KEYS.public, 'made with the key of the campus');
  ok(await b.evaluate(() => navigator.serviceWorker.getRegistration('/assets/').then((r) => new URL(r.scope).pathname)) === '/assets/' && await b.evaluate(() => navigator.serviceWorker.controller) === null, 'the file that shows it stands beside the campus, and not between it and the server');
  let n = await until(() => NEXT(BOSS));
  ok(n && n.w === 12 && n.h === '20:00' && n.t === day(0) && JSON.stringify(n.q) === JSON.stringify([[day(1), 12]]) && JSON.stringify(n.r) === JSON.stringify([3, day(-1)]) && !('s' in n), 'what waits is written to the account at once', n);
  let w = WAITS(BOSS); ok(w.n === 12 && w.run === 3 && !w.sys && w.remind === '20:00:00', 'and the database reads it so', w);
  await b.fill('#rvAt', '18:32'); await b.locator('#rvAt').dispatchEvent('change');
  n = await until(async () => { await b.evaluate(() => window.CampusSync.flush()); return NEXT(BOSS); }, (x) => x && x.h === '18:32');
  ok(n.h === '18:32' && WAITS(BOSS).remind === '18:30:00', 'another hour', n.h);
  await b.reload(); await fold(b); await b.locator(ROW + ' .sw').waitFor();
  ok(await pressed(b) === 'true', 'it stays on after a reload');
  await b.locator('#rvAt').scrollIntoViewIfNeeded(); await b.setViewportSize({ width: 1295, height: 600 }); await shot(b, 'on-1295x600'); ok(await fits(b), 'a low window: no sideways scrolling');
  await b.setViewportSize({ width: 360, height: 640 }); await b.locator(ROW).scrollIntoViewIfNeeded(); await shot(b, 'on-360'); ok(await fits(b), 'a small phone: no sideways scrolling');
  await b.setViewportSize({ width: 1280, height: 800 });

  console.log('3. from the round of the database to the words on the device');
  ok(sql(`select campus_private.notice_tick(${evening('18:25')}) is null`) === 't', 'before the hour nobody is called');
  const run = sql(`select campus_private.notice_tick(${evening('18:30')})`), job = one(`select campus_private.notice_claim('${run}', ${evening('18:30')}) as j`).j;
  ok(job.list.length === 1 && job.list[0].endpoint === d0.endpoint && job.list[0].n === 12 && job.list[0].run === 3 && job.keys.public === KEYS.public, 'the round takes this device', job.list);
  const cdp = await B.context.newCDPSession(b); let reg = null;
  cdp.on('ServiceWorker.workerRegistrationUpdated', (e) => { const x = e.registrations.find((r) => !r.isDeleted && /\/assets\/$/.test(r.scopeURL)); if (x) reg = x.registrationId; });
  await cdp.send('ServiceWorker.enable'); await until(() => reg);
  const push = (it) => cdp.send('ServiceWorker.deliverPushMessage', { origin: WEB, registrationId: reg, data: L.message(it) });
  const shown = () => b.evaluate(() => navigator.serviceWorker.getRegistration('/assets/').then((r) => r.getNotifications()).then((l) => l.map((x) => ({ title: x.title, body: x.body, tag: x.tag, dir: x.dir, to: x.data && x.data.to }))));
  await push(job.list[0]); await b.waitForTimeout(600);
  ok((await shown()).length === 0, 'the campus is in front of the learner: nothing jumps over it', await shown());
  await b.goto(WEB + '/terms/'); await push(job.list[0]);
  let s = await until(shown, (x) => x.length);
  ok(s.length === 1 && s[0].title === 'הרצף של 3 ימים נגמר בחצות' && s[0].body === '12 שאלות שומרות עליו, בערך 6 דקות.' && s[0].dir === 'rtl' && s[0].tag === 'practice' && /\/\?to=practice$/.test(s[0].to), 'the campus is not in front: the notice is shown, with the streak and the number of questions', s);
  sql(`select campus_private.notice_done('${run}', '[]'::jsonb, null)`);
  ok(sql(`select campus_private.notice_tick(${evening('18:40')}) is null`) === 't', 'once a day');

  console.log('4. a press on it while the campus is open');
  const told = async (to) => { const sw = B.context.serviceWorkers().find((x) => /notice-worker/.test(x.url())); await sw.evaluate((t) => self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => l.forEach((c) => c.postMessage({ notice: t }))), to); await b.waitForTimeout(400); return b.evaluate(() => location.hash); };
  await b.goto(WEB + '/maslul/#/me'); await b.locator('#app:not([aria-busy])').waitFor(); await b.waitForTimeout(2900);      /* the file of the notice is loaded once the screen stands */
  ok(await told('practice') === '#/practice', 'the campus goes to the practice');
  await b.evaluate(() => { document.querySelector('#app main').dataset.old = ''; }); ok(await told('practice') === '#/practice' && !(await b.locator('main[data-old]').count()), 'the screen of the practice that stood there is drawn again');
  await go(b, '#/exam/' + C1.id); ok(await told('practice') === '#/exam/' + C1.id, 'and not out of an exam');

  console.log('5. the practice is done');
  await practise(b);
  ok(!(await b.locator('.nt-ask').count()), 'whoever has it on is not offered it');
  n = await until(() => NEXT(BOSS), (x) => x && x.w === 0);
  ok(n.w === 0 && n.r[0] === 4 && n.r[1] === day(0) && WAITS(BOSS).n === 0, 'nothing waits today, also in the account', n);
  ok((await until(shown, (x) => !x.length)).length === 0, 'and the notice that still stood is gone');
  ok(await told('practice') === '#/practice', 'from the end of a practice a press does go to the practice');
  await b.goto(WEB + '/terms/'); await push(job.list[0]); await until(shown, (x) => x.length); await b.goto(WEB + '/maslul/#/me');
  ok((await until(shown, (x) => !x.length)).length === 0, 'a notice of a practice that was done on another device goes when the campus opens');

  console.log('6. a sample, off, signing out, another account');
  await fold(b); await b.click(ROW + ' [data-nt-try]'); await b.waitForFunction(() => /הדוגמה בדרך/.test(document.querySelector('#rvNt').innerText));
  const again = one(`select d.endpoint from campus_private.notice_runs r join campus_private.notice_devices d on d.id = r.device where r.kind = 'try'`);
  ok(again && again.endpoint === d0.endpoint, 'a sample is asked for, for this device alone');
  await push({ ...job.list[0], try: true }); s = await until(shown, (x) => x.length);
  ok(s.length === 1 && s[0].title === 'כך תיראה ההתראה היומית', 'and it is shown also over the campus', s);
  await b.click(ROW + ' [data-nt]'); await b.waitForFunction(() => document.querySelector('#rvNt [data-nt]').getAttribute('aria-pressed') === 'false' && !document.querySelector('#rvNt [data-nt]').disabled);
  const gone = (p) => p.evaluate(() => navigator.serviceWorker.getRegistrations().then((r) => !r.length && !localStorage.getItem('campus-push') && !localStorage.getItem('e2e-push')));
  ok(!DEVICE(BOSS) && await gone(b), 'off: the device is forgotten, here and in the database');
  await b.click(ROW + ' [data-nt]'); await b.locator(ROW + ' [data-nt-try]').waitFor(); ok(!!DEVICE(BOSS), 'on again');
  await b.click('[data-who]'); await Promise.all([b.waitForEvent('load'), b.click('[data-out]')]);
  ok(await b.evaluate(() => !localStorage.getItem('sb-nnwacphiiwauzytzhsgw-auth-token')), 'signed out');
  ok(!DEVICE(BOSS) && await gone(b), 'signing out turns it off');
  await B.context.close();
  sql(`update campus.settings set value = '"all"' where key = 'daily_notice'`);
  const D = await open(boss, { name: 'two accounts', empty: true }), dd = D.page;
  await fold(dd); await dd.click(ROW + ' [data-nt]'); await dd.locator(ROW + ' [data-nt-try]').waitFor();
  await dd.evaluate((t) => localStorage.setItem('sb-nnwacphiiwauzytzhsgw-auth-token', t), JSON.stringify(learner)); await dd.goto(WEB + '/account/'); await dd.goto(WEB + '/maslul/#/me');
  ok(await until(() => gone(dd)), 'another account in the same browser does not get it');
  await D.context.close(); anew(BOSS); anew(LEARNER);

  console.log('7. open to all: the offer at the end of a practice');
  const E = await open(learner, { phone: 390, name: 'offer' }), e = E.page;
  await practise(e); await e.waitForTimeout(400);
  ok(/^התראה אחת ביום, רק כשהתרגול מחכה\. להדליק$/.test(norm(await e.locator('.nt-ask').innerText().catch(() => ''))) && await fits(e), 'one quiet line under the end of the practice', await e.locator('[data-end]').innerText()); await shot(e, 'offer-390');
  await e.click('[data-nt-ask]'); await e.waitForFunction(() => /הודלקה/.test(document.querySelector('.nt-ask').innerText));
  ok(norm(await e.locator('.nt-ask').innerText()) === 'ההתראה הודלקה, ותגיע ב-20:00 בימים שהתרגול מחכה.' && !!DEVICE(LEARNER), 'one press turns it on', await e.locator('.nt-ask').innerText()); await shot(e, 'offer-on-390');
  n = await until(() => NEXT(LEARNER)); ok(n && n.w === 0, 'and what waits is in the account', n);
  await fold(e); await e.locator(ROW + ' .sw').waitFor(); ok(await pressed(e) === 'true', 'the settings say so'); await e.locator(ROW).scrollIntoViewIfNeeded(); await shot(e, 'on-390');
  await E.context.close(); anew(LEARNER);
  const F = await open(learner, { phone: 390, name: 'offered once' }), f = F.page;
  await practise(f); await f.waitForTimeout(400); ok(await f.locator('.nt-ask').count() === 1, 'it was not pressed');
  await practise(f, '#/practice/more'); await f.waitForTimeout(400); ok(await f.locator('[data-end]').count() === 1 && !(await f.locator('.nt-ask').count()), 'and is not offered again');
  await F.context.close(); anew(LEARNER);

  console.log('8. an iPhone, and browsers without notices');
  const G = await open(learner, { phone: 390, agent: PHONE, none: true, name: 'iPhone' }), g = G.page;
  await practise(g); await g.waitForTimeout(400);
  ok(norm(await g.locator('.nt-ask').innerText().catch(() => '')) === 'התראה אחת ביום, רק כשהתרגול מחכה. איך מקבלים באייפון', 'the offer on an iPhone', await g.locator('[data-end]').innerText()); await shot(g, 'offer-iphone');
  await g.click('[data-nt-ask]'); await g.waitForFunction(() => location.hash === '#/settings'); await g.locator(ROW + ' ol').waitFor(); await g.waitForTimeout(500);
  ok(await g.locator(FOLD).evaluate((x) => x.open) && /״שיתוף״, ואז ״הוספה למסך הבית״/.test(await says(g)) && !(await g.locator(ROW + ' .sw').count()) && await fits(g), 'leads to the steps, in the words of the phone, and there is no switch that cannot work', await says(g)); await shot(g, 'iphone-steps');
  await G.context.close(); anew(LEARNER);
  const old = await open(learner, { phone: 390, agent: PHONE.replace('18_7', '15_8').replace('26.0', '15.6'), none: true, empty: true, name: 'an old iPhone' });
  await fold(old.page); ok(/מגרסה 16\.4/.test(await says(old.page)), 'an old iPhone: from which version', await says(old.page)); await old.context.close();
  const no = await open(learner, { answer: ['default', 'denied'], empty: true, name: 'refused' }), np = no.page;
  await fold(np); await np.click(ROW + ' [data-nt]'); await np.locator(ROW + ' .nt-say').waitFor();
  ok(/חסומות במכשיר הזה/.test(await says(np)) && !(await np.locator(ROW + ' .sw').count()) && !DEVICE(LEARNER), 'refused in the browser: how to open it again', await says(np)); await shot(np, 'refused-1280'); await no.context.close();
  const shut = await open(learner, { answer: ['default', 'default'], empty: true, name: 'not answered' }), sp = shut.page;
  await fold(sp); await sp.click(ROW + ' [data-nt]'); await sp.locator(ROW + ' .nt-say').waitFor();
  ok(/בלי אישור של הדפדפן ההתראה לא מגיעה/.test(await says(sp)) && await pressed(sp) === 'false' && !DEVICE(LEARNER), 'the question of the browser was closed: the switch goes back', await says(sp)); await shut.context.close();
  const bare = await open(learner, { none: true, empty: true, name: 'no notices' });
  await fold(bare.page); ok(/הדפדפן הזה לא מציג התראות/.test(await says(bare.page)) && await bare.page.locator('#rvG').isVisible(), 'a browser without notices: the calendar', await says(bare.page)); await bare.context.close();
} catch (e) { fails.push('stopped: ' + String(e && e.message || e).split('\n')[0]); console.log(e); } finally { await browser.close(); }
[...new Set(problems)].forEach((x) => console.log('  ! ' + x));
console.log(`\ndaily notice in the browser: ${pass} checks passed, ${fails.length} failed` + (problems.length ? `, ${problems.length} page errors` : ''));
process.exit(fails.length || problems.length ? 1 : 0);
