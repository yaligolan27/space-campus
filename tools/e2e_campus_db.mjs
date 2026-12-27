#!/usr/bin/env node
/* The campus against a real database (a LOCAL one, never the cloud), in a real browser: what tools/e2e_campus.mjs checks
   with a stand-in is checked here once end to end, so the screens and the functions of the database
   (supabase/migrations/20261220140000_campus_roles_and_inquiries.sql) agree on every name and shape.

     1. a learner writes to the team (#/contact) and asks for a new course (#/request-course)
     2. an admin: the number that waits in the navigation, the inbox (an answer, a planned course opened from a
        request), the accounts that wait for approval, approval ahead by email and its cancelling
     3. an admin on a course: who is responsible for it (also somebody who has not signed in yet), learners invited by
        email (enrolled at once, invited, not an address), open / locked with a request / hidden, with a learner who asks for access and is let in
     4. the course owner: the management row in the navigation, only their course, no people or inbox, inviting and
        removing a learner; what the database refuses
     5. who was invited to a course: approved and enrolled on the first sign-in
     6. the learner again: the answer of the team under the form; the personal details, edited in the settings
     7. the managers of the campus (supabase/migrations/20261220190000_campus_commanders.sql): appointed by email before
        the first sign-in, "האנשים שלי", people added by email (also who has not signed in yet); the progress of a learner
        goes from their device to the account through the real campus-sync.js, the manager and the course page show
        its summary, a second device of the learner gets it back and adds to it, another account on the same browser
        neither sees nor inherits it; what the database refuses; the end of an appointment

     9. a link that invites; 10. a goal and a message from a manager (supabase/migrations/20261224180000_campus_insight.sql):
        the learner sees both, the manager sees that the message was read, and an admin sees the teams and the chapters of a course

   Needs, all local (scripts/site-check.sh browser does it):
     - a fresh database with the migrations and the admin invite of yahli@example.com
     - node tools/dev_backend.mjs --port 8788, and node tools/dev_server.mjs dist --port 8787 (after tools/build_web.sh)
   Run:  node tools/e2e_campus_db.mjs [--shots <dir>]
   Every name, phone and address in this file is made up. */
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const WEB = process.env.E2E_WEB || 'http://127.0.0.1:8787', BE = process.env.E2E_BE || 'http://127.0.0.1:8788', SB = 'https://nnwacphiiwauzytzhsgw.supabase.co';
const TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const si = process.argv.indexOf('--shots'), SHOTS = si > 0 ? process.argv[si + 1] : null;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

let pass = 0; const fails = [], problems = [];
function ok(cond, label, detail) { if (cond) pass++; else { fails.push(label); console.log('  ✗ ' + label + (detail ? '   ' + detail : '')); } }
const post = (path, body, headers = {}) => fetch(BE + path, { method: 'POST', headers, body: JSON.stringify(body) }).then((r) => r.json());
const session = (email, name) => post('/dev/session', { email, name });
const rpc = async (s, fn, args = {}) => { const r = await post('/rest/v1/rpc/' + fn, args, { authorization: 'Bearer ' + s.access_token, 'content-profile': 'campus' }); if (r && r.code && r.message) throw Object.assign(new Error(fn + ': ' + r.message), { code: r.code }); return r; };
const refused = (p) => p.then(() => false, () => true);
async function person(email, name, phone) {                        /* signs in for the first time and fills the registration */
  const s = await session(email, name);
  const me = await rpc(s, 'me');
  if (!me.profile || !me.profile.registered_at) await rpc(s, 'register', { p_full_name: name, p_phone: phone, p_org: {}, p_accept: true });
  return s;
}

async function forward(route) {
  const req = route.request(), u = new URL(req.url()), headers = {};
  for (const k of ['authorization', 'content-profile', 'accept-profile', 'prefer', 'content-type']) { const v = await req.headerValue(k); if (v) headers[k] = v; }
  const r = await fetch(BE + u.pathname + u.search, { method: req.method(), headers, body: ['GET', 'HEAD', 'OPTIONS'].includes(req.method()) ? undefined : req.postData() });
  await route.fulfill({ status: r.status, headers: { 'content-type': r.headers.get('content-type') || 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, body: Buffer.from(await r.arrayBuffer()) });
}
async function open(browser, o = {}) {
  const width = o.width || (o.phone ? 390 : 1280);
  const context = await browser.newContext({ viewport: { width, height: o.phone ? 844 : 900 }, locale: 'he-IL', timezoneId: 'Asia/Jerusalem', isMobile: !!o.phone, hasTouch: !!o.phone, reducedMotion: 'reduce' });
  await context.route(SB + '/**', forward);
  await context.addInitScript(([k, v]) => { try { if (!localStorage.getItem(k)) localStorage.setItem(k, v); } catch (e) { /* about:blank */ } }, [TOKEN_KEY, JSON.stringify(o.session)]);
  const page = await context.newPage();
  page.on('pageerror', (e) => problems.push((o.name || 'page') + ' error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) problems.push((o.name || 'page') + ' console: ' + m.text().slice(0, 200)); });
  return { context, page };
}
const shot = (page, name) => SHOTS ? page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: true }) : null;
const norm = (t) => String(t || '').replace(/\s+/g, ' ').trim();
const text = async (page, sel) => norm(await page.locator(sel).first().innerText().catch(() => ''));
const hash = (page) => page.evaluate(() => location.hash);
async function fits(page, label) {
  const d = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, v: Math.min(innerWidth, screen.width) }));
  ok(d.w <= d.v + 1, `${label}: no sideways scrolling`, d.w + ' > ' + d.v);
}
/* a button that asks first ("להסיר מהקורס?"): the first press asks, the second does it */
async function sure(page, sel) { await page.click(sel); await page.click(sel); }
/* adding to a list stands behind one button when somebody is on the list already */
const unfold = async (p, m) => { const d = p.locator('#mngTeam li[data-member="' + m + '"] > details'); await d.waitFor(); if (!(await d.evaluate((x) => x.open))) await d.locator('summary').first().click(); };
async function adder(page) { if (!(await page.locator('.mng-add').evaluate((d) => d.open))) await page.click('.mng-add > summary'); }
/* fills every field of a form of the inquiries that is still empty: a select takes its first choice */
async function fillRest(page) {
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('#inqForm .in')) {
      if (el.value) continue;
      if (el.tagName === 'SELECT') el.selectedIndex = 1; else el.value = 'פרט לדוגמה';
      el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
}

const M = { learner: 'campus.learner@example.com', owner: 'campus.owner@example.com', fresh: 'campus.new@example.com', wait: 'campus.wait@example.com', ahead: 'campus.ahead@example.com', second: 'campus.second@example.com',
  cmd: 'campus.commander@example.com', tnew: 'campus.team.new@example.com', late: 'campus.late@example.com', open: 'campus.open@example.com', ask: 'campus.ask@example.com', far: 'campus.far@example.com' };

/* the record of the digital campus on a device (maslul/app.js): the working copy, the copy the account keeps, its summary */
const REC = 'etz7-state:solo', COPY = 'campus:dig:solo', SUMK = 'campus:dig:sum';
const COURSE = JSON.parse(readFileSync(new URL('../dist/maslul/data/apollo.json', import.meta.url), 'utf8'));
const LESSONS = COURSE.chapters.reduce((n, c) => n + c.lessons.length, 0), CH1 = COURSE.chapters[0].id;
const [LS1, LS2, LS3, LS4] = COURSE.chapters[0].lessons.map((l) => l.id);
/* runs in the page before its scripts: a record that was kept on this device before the account kept a copy of it
   (no owner written on it), with two lessons done today */
function seedRecord([key, topic, l1, l2]) {
  try {
    if (localStorage.getItem(key) || localStorage.getItem('campus-sync')) return;
    const now = new Date(), t = now.toISOString(), day = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
    localStorage.setItem(key, JSON.stringify({ v: 1, started: day, course: 'apollo', cur: {}, topic, topics: { [topic]: { lessons: { [l1]: { done: t }, [l2]: { done: t } }, lab: { tasks: [] }, sims: {}, test: null, proven: null } },
      cards: {}, evidence: [], days: { [day]: 14 }, sims: [], prefs: {} }));
  } catch (e) { /* about:blank */ }
}
/* what saving a lesson writes on a device: the record with the lesson done, and the same text in the account's copy */
function learnLesson([key, copy, topic, lesson]) {
  const s = JSON.parse(localStorage.getItem(key)), t = new Date().toISOString();
  s.topics[topic].lessons[lesson] = { done: t }; s.saved = t;
  localStorage.setItem(key, JSON.stringify(s)); localStorage.setItem(copy, JSON.stringify(s));
}
const lessonsDone = (page) => page.evaluate(([key, topic]) => { try { const s = JSON.parse(localStorage.getItem(key)); return Object.keys(s.topics[topic].lessons).filter((l) => s.topics[topic].lessons[l].done).sort(); } catch (e) { return null; } }, [REC, CH1]);
const stored = (page, key) => page.evaluate((k) => localStorage.getItem(k), key);
/* one round of campus-sync.js now (twice: a round that was already on its way may have read the storage earlier) */
async function sync(page, down) {
  await page.waitForFunction(() => !!window.CampusSync);
  await page.evaluate(async (d) => { await window.CampusSync.flush(); await (d ? window.CampusSync.pull() : window.CampusSync.flush()); }, !!down);
}
/* the same browser, another account: the saved sign-in is replaced, and the page opens again */
async function signInAs(page, s) {
  await page.evaluate(([k, v]) => localStorage.setItem(k, v), [TOKEN_KEY, JSON.stringify(s)]);
  await page.reload();
}
/* the keys the account of somebody holds (campus.user_state), asked as that account */
const keysOf = (s) => fetch(BE + '/rest/v1/user_state?select=key,updated_at&user_id=eq.' + s.user.id, { headers: { authorization: 'Bearer ' + s.access_token, 'accept-profile': 'campus' } }).then((r) => r.json()).then((a) => a.map((x) => x.key).sort());
const browser = await chromium.launch();
try {
  const S = {};
  S.admin = await person('yahli@example.com', 'יהלי בדיקה', '0500000001');
  ok((await rpc(S.admin, 'me')).is_admin === true, 'setup: the invited admin is an admin');
  ok(Array.isArray((await rpc(S.admin, 'admin_invite', { p_emails: [M.learner] })).results), 'setup: the learner is approved ahead');
  S.learner = await person(M.learner, 'תמר בדיקה', '0500000002');
  const lm = await rpc(S.learner, 'me');
  ok(lm.profile.status === 'active' && lm.campus && Array.isArray(lm.campus.enrolled), 'setup: the learner is active, and the account answer has the campus part', JSON.stringify(lm.campus));

  /* ============ 1. a learner writes to the team ============ */
  console.log('1. a learner: contact, the request for a new course');
  const L = await open(browser, { name: 'learner', session: S.learner }), lp = L.page;
  await lp.goto(WEB + '/maslul/#/contact');
  await lp.waitForSelector('#inqForm');
  ok(await lp.locator('#bar a[href="#/manage"]').count() === 0, 'a learner has no management row');
  await lp.selectOption('#inq-topic', 'תקלה באתר');
  await lp.fill('#inq-text', 'הסימולציה בפרק 3 לא נטענת בטלפון.');
  await lp.click('#inqForm button[type="submit"]');
  await lp.waitForSelector('.inq-ok');
  await lp.waitForSelector('#inqMine li[data-inq]');
  ok(/תקלה באתר/.test(await text(lp, '#inqMine li')) && /התקבלה/.test(await text(lp, '#inqMine li .chip')), 'contact: sent, and listed under the form as received', await text(lp, '#inqMine'));
  await lp.goto(WEB + '/maslul/#/request-course');
  await lp.waitForSelector('#inqForm');
  await lp.fill('#inq-title', 'תקשורת לוויינית לדוגמה');
  await lp.fill('#inq-field', 'תקשורת');
  await lp.fill('#inq-unit', 'יחידה לדוגמה');
  await fillRest(lp);
  await lp.click('#inqForm button[type="submit"]');
  ok(!(await lp.locator('#inqOkErr').isHidden()) && await lp.locator('.inq-ok').count() === 0, 'course request: not sent before the "unclassified" line is ticked');
  await lp.check('#inqForm input[name="_ok"]');
  await lp.click('#inqForm button[type="submit"]');
  await lp.waitForSelector('.inq-ok');
  await lp.waitForSelector('#inqMine li[data-inq]');
  ok(/תקשורת לוויינית לדוגמה/.test(await text(lp, '#inqMine li')), 'course request: sent, and listed under the form', await text(lp, '#inqMine'));
  await shot(lp, 'db-01-request-sent');

  /* an account that waits for approval (the campus in production approves each account) */
  await rpc(S.admin, 'admin_set_setting', { p_key: 'registration_mode', p_value: 'approval' });
  S.wait = await person(M.wait, 'דן ממתין', '0500000003');
  ok((await rpc(S.wait, 'me')).profile.status === 'pending', 'setup: with approval on, a new account waits');

  /* ============ 2. an admin: the inbox, the people ============ */
  console.log('2. an admin: what waits, the inbox, the people');
  const A = await open(browser, { name: 'admin', session: S.admin }), ap = A.page;
  await ap.goto(WEB + '/maslul/#/');
  await ap.waitForSelector('#bar a.nav-i[href="#/manage"] .badge');
  ok(await text(ap, '#bar a.nav-i[href="#/manage"] .badge') === '3', 'the management place counts what waits: two inquiries and one account', await text(ap, '#bar a.nav-i[href="#/manage"]'));
  await ap.click('#bar a.nav-i[href="#/manage"]');
  await ap.waitForSelector('#ovWeek');
  ok(await ap.locator('#ovAsks li').count() === 2 && await ap.locator('#ovCourses li').count() >= 1 && /גיבוי אחרון/.test(await text(ap, '#ovSys')), 'management: opens on the overview, from the real numbers of the database', await text(ap, '#mng'));
  await fits(ap, 'management, overview');
  await ap.click('.mng-tab[href="#/manage/courses"]');
  await ap.waitForSelector('#mng .mng-list a.mng-c');
  ok(await text(ap, '#mng h1') === 'ניהול הקמפוס' && await ap.locator('a.mng-c[data-course="apollo"]').count() === 1, 'management: the courses of the campus, Apollo among them', await text(ap, '#mng .mng-list'));
  ok(/1/.test(await text(ap, '.mng-tab[href="#/manage/people"] .badge')) && /2/.test(await text(ap, '.mng-tab[href="#/manage/inbox"] .badge')), 'management: the tabs say what waits in each');
  await fits(ap, 'management, courses');
  await ap.click('.mng-tab[href="#/manage/inbox"]');
  await ap.waitForSelector('article.mng-inq');
  ok(await ap.locator('article.mng-inq').count() === 2, 'inbox: both inquiries');
  const contact = ap.locator('article.mng-inq', { hasText: 'תקלה באתר' }), ask = ap.locator('article.mng-inq', { hasText: 'תקשורת לוויינית לדוגמה' });
  const ct = norm(await contact.innerText());
  ok(/מאת תמר בדיקה/.test(ct) && ct.includes(M.learner) && /הסימולציה בפרק 3/.test(ct), 'inbox: who wrote, and what', ct.slice(0, 200));
  ok(/מה רצית לכתוב לנו/.test(ct), 'inbox: the answers carry the labels of the form in the database', ct.slice(0, 200));
  await contact.locator('textarea[name="reply"]').fill('תודה, התקלה תוקנה.');
  await contact.locator('button[value="done"]').click();
  await ap.waitForFunction(() => document.querySelectorAll('article.mng-inq').length === 1);
  ok(/טופלו \(1\)/.test(await text(ap, '.mng-f')) && /1/.test(await text(ap, '.mng-tab[href="#/manage/inbox"] .badge')), 'inbox: answered and marked as handled, one still waits', await text(ap, '.mng-f'));
  await ask.locator('[data-act="q-course"]').click();
  await ap.waitForSelector('form[data-form="new-course"]');
  ok(await ap.inputValue('#nc-title') === 'תקשורת לוויינית לדוגמה' && await ap.inputValue('#nc-field') === 'תקשורת' && await ap.inputValue('#nc-unit') === 'יחידה לדוגמה', 'a planned course from a request: the name, the field and the unit come filled');
  await ap.fill('#nc-id', 'satdemo');
  await ap.click('form[data-form="new-course"] button[type="submit"]');
  await ap.waitForFunction(() => location.hash === '#/manage/course/satdemo' && !!document.getElementById('mngLearners'));
  ok(/הקורס נפתח, מוסתר/.test(await text(ap, '.mng-note')) && await text(ap, '.mng-ch h2') === 'תקשורת לוויינית לדוגמה' && /בהקמה/.test(await text(ap, '.mng-ch')), 'the planned course opens on its own page, ready for an owner and for invitations', await text(ap, '.mng-ch'));
  await ap.click('.mng-tab[href="#/manage/inbox"]');
  await ap.waitForSelector('article.mng-inq a.link[href="#/manage/course/satdemo"]');
  ok(/בטיפול/.test(norm(await ask.innerText())), 'the request is linked to the course that was opened, and is in work', norm(await ask.innerText()).slice(0, 160));
  await shot(ap, 'db-02-inbox');
  await ap.click('.mng-tab[href="#/manage/courses"]');
  await ap.waitForSelector('a.mng-c[data-course="satdemo"]');
  ok(/בהקמה/.test(await text(ap, 'a.mng-c[data-course="satdemo"]')) && /מוסתר/.test(await text(ap, 'a.mng-c[data-course="satdemo"]')), 'the planned course is listed, hidden until its content is built', await text(ap, 'a.mng-c[data-course="satdemo"]'));

  await ap.click('.mng-tab[href="#/manage/people"]');
  await ap.waitForSelector('#mngAll li[data-person]');
  ok(/דן ממתין/.test(await text(ap, '#mngWait')), 'people: the account that waits for approval is first', await text(ap, '#mngWait'));
  await ap.click('#mngWait button[data-act="user-status"][data-v="active"]');
  await ap.waitForFunction(() => !document.getElementById('mngWait'));
  ok((await rpc(S.wait, 'me')).profile.status === 'active', 'people: approved in one press');
  const all = await text(ap, '#mngAll');
  ok(/תמר בדיקה/.test(all) && /דן ממתין/.test(all) && /החשבון שלך/.test(all) && /מנהל\/ת מערכת/.test(all), 'people: every account, with its roles', all.slice(0, 200));
  await ap.click('#mngAll li[data-person]:has-text("תמר בדיקה") a.mng-nm');
  await ap.waitForSelector('#prAcc');
  ok(/תמר בדיקה/.test(await text(ap, '.mng-ch')) && (await text(ap, '.mng-ch')).includes(M.learner) && /גישה לקורסים/.test(await text(ap, '#prAcc')) && /פניות לצוות/.test(await text(ap, '#prMore')), 'one account: its details, its access and what it wrote', await text(ap, '#mng'));
  await fits(ap, 'management, one account');
  await ap.click('.mng-tab[href="#/manage/access"]');
  await ap.click('#mngAhead summary');
  await ap.fill('#mngAh', M.ahead + '\nnot-an-address');
  await ap.click('form[data-form="ahead"] button[type="submit"]');
  await ap.waitForSelector('#mngAhead .mng-res');
  ok(/1 יאושרו בכניסה הראשונה/.test(await text(ap, '#mngAhead .mng-res')) && /1 לא תקינות/.test(await text(ap, '#mngAhead .mng-res')), 'approval ahead: one address waits for its first sign-in, one is not an address', await text(ap, '#mngAhead .mng-res'));
  await ap.click('.mng-tab[href="#/manage/people"]'); await ap.waitForSelector('#mngInvited');
  ok((await text(ap, '#mngInvited')).includes(M.ahead), 'approval ahead: listed among who was invited and has not signed in');
  await sure(ap, '#mngInvited button[data-act="cancel-invite"][data-mail="' + M.ahead + '"]');
  await ap.waitForFunction((m) => !(document.getElementById('mngInvited') || { textContent: '' }).textContent.includes(m), M.ahead);
  ok(true, 'approval ahead: cancelled after the second press');
  await fits(ap, 'management, people');
  await shot(ap, 'db-03-people');

  /* ============ 3. an admin on a course ============ */
  console.log('3. an admin on a course: owner, learners, settings');
  await ap.click('.mng-tab[href="#/manage/courses"]');
  await ap.click('a.mng-c[data-course="apollo"]');
  await ap.waitForSelector('#mngLearners');
  ok(await hash(ap) === '#/manage/course/apollo' && await ap.locator('#mngSet').count() === 1, 'the course page, with its settings for an admin');
  await ap.fill('form[data-form="owner"] input[name="email"]', M.owner);
  await ap.click('form[data-form="owner"] button[type="submit"]');
  await ap.waitForFunction((m) => (document.getElementById('mngOwners') || { textContent: '' }).textContent.includes(m), M.owner);
  ok(/עוד לא נכנס/.test(await text(ap, '#mngOwners')), 'an owner may be named before signing in for the first time', await text(ap, '#mngOwners'));
  await adder(ap);
  await ap.fill('#mngInv', M.learner + ', ' + M.fresh + '\nnot-an-address');
  await ap.click('form[data-form="invite"] button[type="submit"]');
  await ap.waitForSelector('#mngLearners .mng-res');
  const res = await text(ap, '#mngLearners .mng-res');
  ok(/1 צורפו לקורס/.test(res) && /1 הוזמנו ויצורפו בכניסה הראשונה/.test(res) && /1 לא תקינות/.test(res), 'invitation: one enrolled at once, one invited, one not an address', res);
  const rows = await ap.locator('#mngLearners .mng-p').evaluateAll((a) => a.map((x) => x.innerText.replace(/\s+/g, ' ')));
  ok(rows.some((r) => /תמר בדיקה/.test(r) && /לומד\/ת/.test(r)) && rows.some((r) => r.includes('campus.new@example.com') && /הוזמן\/ה/.test(r)), 'the learners of the course: who learns and who was invited', rows.join(' | '));
  /* the levels of access, end to end: a locked course, who asks and is let in, and a hidden course nobody hears of */
  await rpc(S.admin, 'admin_invite', { p_emails: [M.ask, M.far] });
  S.ask = await person(M.ask, 'גיל מבקש', '0500000011'); S.far = await person(M.far, 'רון מרחוק', '0500000012');
  const access = async (s) => (await rpc(s, 'course_access')).courses, level = (v) => ap.click('#mngSet [data-act="set-level"][data-v="' + v + '"]');
  const head = (re) => ap.waitForFunction((t) => new RegExp(t).test((document.querySelector('.mng-ch') || { textContent: '' }).textContent), re);
  await level('request'); await head('נעול, עם בקשת גישה');
  let ac = await access(S.ask);
  ok(ac.see.includes('apollo') && !ac.can.includes('apollo'), 'locked: a member sees that the course exists and may not read it', JSON.stringify(ac));
  ok((await access(S.learner)).can.includes('apollo'), 'locked: who is enrolled reads on');
  const Q = await open(browser, { name: 'asks for access', session: S.ask, phone: true }), qp = Q.page;
  await qp.goto(WEB + '/maslul/#/course/apollo');
  await qp.waitForSelector('#askIn');
  await fits(qp, 'a locked course on a phone'); await shot(qp, 'db-04a-locked');
  await qp.click('#askIn');
  await qp.waitForFunction(() => /הבקשה נשלחה/.test((document.querySelector('.ask .st') || { textContent: '' }).textContent));
  ok(!(await access(S.ask)).can.includes('apollo'), 'a request alone opens nothing');
  await ap.reload(); await ap.waitForSelector('#mngAsk');
  ok(/גיל מבקש/.test(await text(ap, '#mngAsk')), 'the request waits for the admin on the page of the course', await text(ap, '#mngAsk'));
  await shot(ap, 'db-04b-asked');
  await ap.click('#mngAsk [data-act="let-in"][data-mail="' + M.ask + '"]');
  await ap.waitForFunction(() => !document.getElementById('mngAsk'));
  ok((await access(S.ask)).can.includes('apollo'), 'approved: the server lets the learner read the course');
  await qp.reload(); await qp.waitForFunction(() => !document.querySelector('.ask') && !!document.querySelector('#main'));
  ok(await qp.locator('#askIn').count() === 0 && /#\/course\/apollo/.test(await hash(qp)), 'approved: the course opens on the learner\'s screen');
  await level('hidden'); await head('מוסתר');
  ac = await access(S.far);
  ok(!ac.see.includes('apollo') && !ac.can.includes('apollo') && !JSON.stringify((await rpc(S.far, 'me')).campus).includes('apollo'), 'hidden: an account without access is told nothing about the course', JSON.stringify(ac));
  ok((await access(S.ask)).can.includes('apollo'), 'hidden: who has access keeps it');
  ok(await refused(rpc(S.far, 'enroll_course', { p_course: 'apollo' })), 'hidden: nobody can ask for it');
  const F = await open(browser, { name: 'hidden course', session: S.far }), fp = F.page;
  await fp.goto(WEB + '/maslul/#/courses'); await fp.waitForSelector('#main');
  /* a browser that has no note of the account yet: here no door stands before the files (tools/e2e_gate.mjs has it), so the screen follows the note when it comes */
  await fp.waitForFunction(() => !document.querySelector('[data-course="apollo"]'), null, { timeout: 8000 }).catch(() => {});
  ok(!/אפולו/.test(await text(fp, '#main')) && await fp.locator('[data-course="apollo"]').count() === 0, 'hidden: it is not among the courses on the screen', await text(fp, '#main'));
  await F.context.close(); await Q.context.close();
  await adder(ap); await ap.fill('#mngInv', M.far); await ap.click('form[data-form="invite"] button[type="submit"]');
  await ap.waitForFunction((m) => (document.querySelector('#mngLearners .mng-pl') || { textContent: '' }).textContent.includes(m), M.far);
  ok((await access(S.far)).can.includes('apollo'), 'hidden: an admin gives one person access');
  await rpc(S.admin, 'course_remove_learner', { p_course: 'apollo', p_email: M.far });
  ok(!(await access(S.far)).see.includes('apollo'), 'hidden: access taken back, and the course is gone again');
  await rpc(S.admin, 'course_remove_learner', { p_course: 'apollo', p_email: M.ask });
  await level('open'); await head('פתוח לכולם');
  ok((await access(S.wait)).can.includes('apollo'), 'open again: every approved account may learn');
  await fits(ap, 'management, a course');
  await shot(ap, 'db-04-course');
  /* a planned course: renamed, then deleted */
  await ap.goto(WEB + '/maslul/#/manage/course/satdemo');
  await ap.waitForSelector('form[data-form="rename"]');
  await ap.fill('#mngT', 'תקשורת לוויינית');
  await ap.click('form[data-form="rename"] button[type="submit"]');
  await ap.waitForFunction(() => (document.querySelector('.mng-ch h2') || { textContent: '' }).textContent.trim() === 'תקשורת לוויינית');
  ok(true, 'a planned course: renamed');
  await sure(ap, '[data-act="del-course"]');
  await ap.waitForFunction(() => location.hash === '#/manage/courses');
  await ap.waitForSelector('a.mng-c[data-course="apollo"]');
  ok(await ap.locator('a.mng-c[data-course="satdemo"]').count() === 0, 'a planned course: deleted after the second press');
  await A.context.close();

  /* ============ 4. the course owner ============ */
  console.log('4. the course owner');
  S.owner = await person(M.owner, 'אורי בדיקה', '0500000004');
  const om = await rpc(S.owner, 'me');
  ok(om.profile.status === 'active' && om.campus.owner_of.includes('apollo') && om.is_admin === false, 'an owner named ahead: approved on the first sign-in, and responsible for the course', JSON.stringify(om.campus));
  const O = await open(browser, { name: 'owner', session: S.owner }), op = O.page;
  await op.goto(WEB + '/maslul/#/');
  await op.waitForSelector('#bar a.nav-i[href="#/manage"]');
  ok(await op.locator('#bar a[href="#/manage"] .badge').count() === 0, 'an owner: the management place, without the count of the admins');
  await op.click('#bar a.nav-i[href="#/manage"]');
  await op.waitForSelector('#mng .mng-list a.mng-c');
  ok(await text(op, '#mng h1') === 'הקורסים שבאחריותי' && await op.locator('a.mng-c').count() === 1 && await op.locator('.mng-tab').count() === 2 && await op.locator('[data-act="add-course"]').count() === 0, 'an owner: only their course, and links to it; no people, no inbox, no new course');
  await op.click('a.mng-c[data-course="apollo"]');
  await op.waitForSelector('#mngLearners');
  ok(await op.locator('#mngSet, form[data-form="owner"], [data-act="rm-owner"]').count() === 0, 'an owner: no settings and no naming of owners');
  ok(/תמר בדיקה/.test(await text(op, '#mngLearners')), 'an owner sees the learners of the course');
  await adder(op);
  await op.fill('#mngInv', M.second);
  await op.click('form[data-form="invite"] button[type="submit"]');
  await op.waitForFunction((m) => (document.getElementById('mngLearners') || { textContent: '' }).textContent.includes(m), M.second);
  ok(/1 הוזמנו/.test(await text(op, '#mngLearners .mng-res')), 'an owner invites a learner by email', await text(op, '#mngLearners .mng-res'));
  await sure(op, '#mngLearners button[data-act="rm-learner"][data-mail="' + M.second + '"]');
  await op.waitForFunction((m) => !(document.querySelector('#mngLearners .mng-pl') || { textContent: '' }).textContent.includes(m), M.second);
  ok(true, 'an owner cancels an invitation after the second press');
  await op.goto(WEB + '/maslul/#/manage/people');
  await op.waitForFunction(() => location.hash === '#/manage');
  ok(await op.locator('#mngAll').count() === 0, 'an owner: the address of the people screen goes back to the courses');
  ok(await refused(rpc(S.owner, 'manage_people')) && await refused(rpc(S.owner, 'admin_inquiries', { p_status: null })) && await refused(rpc(S.owner, 'admin_set_course_owner', { p_course: 'apollo', p_email: M.second, p_on: true })) &&
    await refused(rpc(S.owner, 'admin_save_course', { p_course: 'apollo', p: { status: 'hidden' } })), 'the database refuses an owner what belongs to an admin');
  ok(await refused(rpc(S.learner, 'manage_courses').then((r) => { if (!r.courses.length) throw new Error('none'); })) && await refused(rpc(S.learner, 'course_people', { p_course: 'apollo' })), 'the database gives a learner no course to manage');
  await fits(op, 'owner, a course');
  await shot(op, 'db-05-owner');
  /* on a phone: the management tab, and the course page fits */
  await O.context.close();
  const OP = await open(browser, { name: 'owner phone', session: S.owner, phone: true }), opp = OP.page;
  await opp.goto(WEB + '/maslul/#/manage/course/apollo');
  await opp.waitForSelector('#mngLearners');
  ok(await opp.locator('.tabbar .tab[href="#/manage"]').count() === 1, 'an owner on a phone: the management tab');
  await fits(opp, 'owner, a course, 390');
  await OP.context.close();

  /* ============ 5. invited to a course: approved and enrolled on the first sign-in ============ */
  console.log('5. the first sign-in of an invited learner');
  S.fresh = await person(M.fresh, 'נטע בדיקה', '0500000005');
  const fm = await rpc(S.fresh, 'me');
  ok(fm.profile.status === 'active' && fm.campus.enrolled.includes('apollo'), 'invited to a course: the account is approved and enrolled, with approval on', JSON.stringify(fm.campus));

  /* ============ 6. the learner again ============ */
  console.log('6. the learner: the answer of the team, the personal details');
  await lp.goto(WEB + '/maslul/#/contact');
  await lp.waitForSelector('#inqMine li[data-inq]');
  const mine = await text(lp, '#inqMine');
  ok(/תשובת הצוות: תודה, התקלה תוקנה\./.test(mine) && /טופלה/.test(mine), 'the answer of the team shows under the form', mine);
  const row6 = (n) => lp.locator('main details.fold').filter({ has: lp.locator('summary b', { hasText: n }) }).locator('summary');
  await lp.goto(WEB + '/maslul/#/settings');
  await lp.waitForSelector('.set-g');
  await row6('הפרטים שלי').click();
  await lp.waitForSelector('#myAcct .me-kv');
  ok(/0500000002/.test(await text(lp, '#myAcct')) && (await text(lp, '#myAcct')).includes(M.learner), 'settings: the details of the account', await text(lp, '#myAcct'));
  await lp.click('#myAcct [data-my="edit"]');
  await lp.waitForSelector('#myForm');
  await lp.fill('#my-phone', '0500000099');
  await lp.click('#myForm button[type="submit"]');
  await lp.waitForSelector('#myAcct .f-msg.ok');
  /* saving reads the account again, and that answer draws the screen again: the line that says "saved" has to outlive it */
  await lp.waitForTimeout(700);
  ok((await lp.locator('#myAcct .f-msg.ok').count()) === 1 && /הפרטים עודכנו/.test(await text(lp, '#myAcct')), 'the line that says the details were saved stays on the screen after the account is read again', await text(lp, '#myAcct'));
  ok(/0500000099/.test(await text(lp, '#myAcct')) && (await rpc(S.learner, 'me')).profile.phone === '0500000099', 'the details are edited in the settings, and kept in the account', await text(lp, '#myAcct'));
  /* the settings: what is chosen goes to the account, the other devices are signed out, and asking to delete the account
     reaches the team by the questionnaire that is really in the database */
  await lp.click('[data-set="v:1.5"]');
  await sync(lp);
  ok((await keysOf(S.learner)).includes('campus:set'), 'settings: what is chosen is kept in the account', (await keysOf(S.learner)).join(' '));
  const [others] = await Promise.all([lp.waitForRequest(/\/auth\/v1\/logout/), lp.click('[data-others]')]);
  await lp.waitForSelector('[data-others]', { state: 'detached' });
  ok(/scope=others/.test(others.url()) && /בוצע/.test(await text(lp, '#othSay')), 'settings: the other devices are signed out, and only they', others.url());
  await row6('מחיקת החשבון').click(); await lp.click('[data-del="ask"]'); await lp.click('[data-del="send"]');
  await lp.waitForSelector('#delAsk a[href="#/contact"]');
  await lp.reload();
  await lp.waitForSelector('.set-g');
  ok(await lp.getAttribute('[data-set="v:1.5"]', 'aria-pressed') === 'true', 'settings: still signed in, and the choice stands after a reload');
  await row6('מחיקת החשבון').click(); await lp.waitForSelector('#delAsk .f-msg');
  const dl = ((await rpc(S.learner, 'my_inquiries')) || []).filter((q) => /למחיקת החשבון/.test((q.details || {}).text || ''));
  ok(dl.length === 1 && dl[0].kind === 'contact' && dl[0].details.topic === 'חשבון והרשאות' && dl[0].status === 'new' && await lp.locator('[data-del="ask"]').count() === 0, 'settings: the request to delete the account waits for the team, once', JSON.stringify(dl));
  await lp.goto(WEB + '/maslul/#/manage');
  await lp.waitForSelector('#main .empty, #mng');
  ok(await lp.locator('#mng').count() === 0 && /ניהול/.test(await text(lp, '#main')), 'a learner who types the address of the management gets an explanation, not the screens', await text(lp, '#main'));
  await fits(lp, 'learner, personal area');
  await L.context.close();

  /* ============ 7. the managers of the campus ============ */
  console.log('7. the managers of the campus: the appointment, the people, the progress they are shown');
  const A2 = await open(browser, { name: 'admin', session: S.admin }), a2 = A2.page;
  await a2.goto(WEB + '/maslul/#/manage/access');
  await a2.waitForSelector('#mngCmds');
  ok(/עוד לא מונו מנהלים/.test(await text(a2, '#mngCmds')), 'people: the card of the managers of the campus, empty at first', await text(a2, '#mngCmds'));
  await a2.fill('form[data-form="commander"] input[name="email"]', M.cmd);
  await a2.click('form[data-form="commander"] button[type="submit"]');
  await a2.waitForSelector('#mngCmds li[data-cmd="' + M.cmd + '"]');
  ok(/עוד בלי אנשים/.test(await text(a2, '#mngCmds li[data-cmd]')) && /עוד לא נכנס\/ה לאתר/.test(await text(a2, '#mngCmds li[data-cmd]')), 'a manager may be appointed before signing in for the first time', await text(a2, '#mngCmds li[data-cmd]'));
  await a2.click('.mng-tab[href="#/manage/people"]'); await a2.waitForSelector('#mngInvited');
  ok((await text(a2, '#mngInvited')).includes(M.cmd) && /מנהל\/ת/.test(await text(a2, '#mngInvited')), 'the appointment that waits is listed among who was invited and has not signed in', await text(a2, '#mngInvited'));
  S.cmd = await person(M.cmd, 'גל בדיקה', '0500000006');
  const cm = await rpc(S.cmd, 'me');
  ok(cm.profile.status === 'active' && cm.campus.commander === true && cm.campus.team === 0 && cm.is_admin === false && cm.campus.owner_of.length === 0, 'the first sign-in of the manager: approved (with approval on), a manager, nothing else', JSON.stringify(cm.campus));

  const CM = await open(browser, { name: 'manager', session: S.cmd }), cp = CM.page;
  await cp.goto(WEB + '/maslul/#/');
  await cp.waitForSelector('#bar a.nav-i[href="#/manage"]');
  ok(/האנשים שלי/.test(await text(cp, '#bar a.nav-i[href="#/manage"]')) && await cp.locator('#bar a[href="#/manage"] .badge').count() === 0, 'a manager: the place "האנשים שלי" in the navigation', await text(cp, '#bar a.nav-i[href="#/manage"]'));
  await cp.click('#bar a.nav-i[href="#/manage"]');
  await cp.waitForSelector('#mngTeam');
  ok(await text(cp, '#mng h1') === 'האנשים שלי' && await cp.locator('a.mng-c, #mngAll, #mngCmds').count() === 0 && await cp.locator('.mng-tab').count() === 3 && /עוד לא הוספת אנשים/.test(await text(cp, '#mngTeam')), 'a manager: only the list of their people, the links and the messages; no courses, no accounts, no inbox', await text(cp, '#mng'));
  ok(await cp.locator('.mng-add').evaluate((d) => d.open), 'with nobody on the list the form is open');
  await cp.fill('#mngTm', M.learner + '\n' + M.tnew + ', ' + M.cmd + '\nnot-an-address');
  await cp.click('form[data-form="team"] button[type="submit"]');
  await cp.waitForSelector('#mngTeam .mng-res');
  const tres = await text(cp, '#mngTeam .mng-res');
  ok(/1 צורפו לרשימה/.test(tres) && /1 הוזמנו ויצורפו בכניסה הראשונה/.test(tres) && /1 היא הכתובת של המנהל\/ת/.test(tres) && /1 לא תקינות/.test(tres), 'people by email: one joins at once, one is invited, the own address and what is not an address are told', tres);
  ok(/תמר בדיקה/.test(await text(cp, '#mngTeam li[data-member="' + M.learner + '"]')) && /עוד לא התחיל\/ה ללמוד/.test(await text(cp, '#mngTeam li[data-member="' + M.learner + '"]')) &&
    /הוזמן\/ה, עוד לא נכנס\/ה/.test(await text(cp, '#mngTeam li[data-member="' + M.tnew + '"]')), 'the list: who learns (nothing kept in the account yet) and who was invited', await text(cp, '#mngTeam .mng-pl'));
  ok(!(await text(cp, '#mngTeam li[data-member="' + M.learner + '"]')).includes('0500000099'), 'a manager is not shown a phone number');
  ok((await rpc(S.cmd, 'me')).campus.team === 2, 'the account of the manager counts its people');
  await fits(cp, 'manager, my people');

  /* the learner's first device: a record from before the account kept a copy. The screens give it its owner and its
     copy, and the real campus-sync.js carries the copy and the summary to the account */
  const uidL = S.learner.user.id;
  const D1 = await open(browser, { name: 'learner, first device', session: S.learner }), d1 = D1.page;
  await D1.context.addInitScript(seedRecord, [REC, CH1, LS1, LS2]);
  await d1.goto(WEB + '/maslul/#/me');
  await d1.waitForSelector('#myCmd:not([hidden])');
  ok(/^המנהל\/ת שלך בקמפוס, גל בדיקה, רואה /.test(await text(d1, '#myCmd')) && /התוצאה הטובה ביותר שלך בכל מבחן תרגול\. את התשובות עצמן לא רואים/.test(await text(d1, '#myCmd')), 'the learner is told on "my progress" who their manager is, and what the manager sees', await text(d1, '#myCmd'));
  await sync(d1);
  const rec1 = JSON.parse(await stored(d1, REC) || 'null') || {};
  ok(rec1.acct === uidL && await stored(d1, COPY) === await stored(d1, REC), 'first device: the record gets its owner, and the account\'s copy is the same text', String(rec1.acct));
  const kl = await keysOf(S.learner);
  ok(kl.includes(COPY) && kl.includes(SUMK), 'first device: the copy and the summary reach the account', kl.join(' '));
  const t1 = await rpc(S.cmd, 'my_team');
  const sm = (t1.people.find((x) => x.email === M.learner) || {}).sum || {};
  ok(sm.v === 1 && sm.c && sm.c.apollo && sm.c.apollo.l[0] === 2 && sm.c.apollo.l[1] === LESSONS && Array.isArray(sm.days) && sm.days.length === 1 && !('topics' in sm) && !('evidence' in sm), 'the summary in the account: counts and days only', JSON.stringify(sm));
  ok(t1.people.every((x) => !('phone' in x) && !('org' in x)) && (t1.people.find((x) => x.email === M.tnew) || {}).state === 'invited', 'the list of the database carries no phone and no registration details');

  await cp.reload();
  await unfold(cp, M.learner);
  const row = await text(cp, '#mngTeam li[data-member="' + M.learner + '"]');
  ok(row.includes('2 מתוך ' + LESSONS + ' נושאים') && /למידה אחרונה היום/.test(row) && /יום למידה אחד בשבוע האחרון/.test(row), 'the manager is shown the progress: lessons of the course, the last day of learning, the week', row);
  await fits(cp, 'manager, progress');
  await shot(cp, 'db-07-my-people');

  /* the second device of the same learner: nothing on it, the same account */
  const D2 = await open(browser, { name: 'learner, second device', session: S.learner, phone: true }), d2 = D2.page;
  await d2.goto(WEB + '/maslul/#/me');
  await d2.waitForSelector('.mp h1');
  await sync(d2, true);
  await d2.waitForSelector('.mp-map a[data-ch]');
  ok(await text(d2, '.mp h1') === '2 מתוך ' + LESSONS + ' נושאים' && String(await lessonsDone(d2)) === String([LS1, LS2].sort()) && (JSON.parse(await stored(d2, REC) || 'null') || {}).acct === uidL, 'second device: the progress comes down from the account', String(await lessonsDone(d2)));
  await fits(d2, 'learner, second device');
  await d2.goto(WEB + '/maslul/#/settings');
  await d2.waitForSelector('.set-g');
  ok(await d2.getAttribute('[data-set="v:1.5"]', 'aria-pressed') === 'true', 'second device: the settings came with the account');
  await d2.goto(WEB + '/maslul/#/me');
  await d2.waitForSelector('.mp-map a[data-ch]');
  await d2.evaluate(learnLesson, [REC, COPY, CH1, LS3]);          /* a third lesson is learnt on the second device */
  await d2.reload();
  await d2.waitForSelector('.mp-map a[data-ch]');
  await sync(d2);
  await d1.keyboard.press('Shift'); await sync(d1, true);         /* the first device, still open and in use, asks the account */
  ok(String(await lessonsDone(d1)) === String([LS1, LS2].sort()) && await text(d1, '.mp h1') === '2 מתוך ' + LESSONS + ' נושאים', 'first device: what arrives from the account does not move the screen under the hand');
  await d1.goto(WEB + '/maslul/#/');                               /* the next screen the learner opens reads it */
  await d1.waitForSelector('.crs[data-course="apollo"]');
  ok(String(await lessonsDone(d1)) === String([LS1, LS2, LS3].sort()) && await stored(d1, COPY) === await stored(d1, REC), 'first device: what was learnt on the second one joins its record on the next screen', String(await lessonsDone(d1)));
  await d1.goto(WEB + '/maslul/#/me');
  await d1.waitForSelector('.mp-map a[data-ch]');
  ok(((await rpc(S.cmd, 'my_team')).people.find((x) => x.email === M.learner).sum.c.apollo || {}).l[0] === 3, 'the summary follows: three lessons');
  /* a fourth one there, and the first device is opened again later (it asks the account when two minutes have passed): its screen says so by itself a moment later */
  await d2.evaluate(learnLesson, [REC, COPY, CH1, LS4]);
  await d2.reload(); await d2.waitForSelector('.mp-map a[data-ch]'); await sync(d2);
  await d1.evaluate(() => localStorage.setItem('campus-sync', JSON.stringify({ ...JSON.parse(localStorage.getItem('campus-sync')), pull: 0 })));
  await d1.reload(); await d1.waitForSelector('.mp-map a[data-ch]');
  await d1.waitForFunction((t) => document.querySelector('.mp h1').innerText.replace(/\s+/g, ' ') === t, '4 מתוך ' + LESSONS + ' נושאים', { timeout: 8000 }).catch(() => {});
  ok(await text(d1, '.mp h1') === '4 מתוך ' + LESSONS + ' נושאים', 'first device, opened again: what was learnt on the second one is on the screen by itself', await text(d1, '.mp h1'));
  await D2.context.close();

  /* who is responsible for the course sees the same summary on the course page */
  await a2.goto(WEB + '/maslul/#/manage/course/apollo');
  await a2.waitForSelector('#mngLearners .mng-p');
  const crow = norm(await a2.locator('#mngLearners .mng-p', { hasText: 'תמר בדיקה' }).innerText());
  ok(crow.includes('4 מתוך ' + LESSONS + ' נושאים') && /למידה אחרונה היום/.test(crow), 'the course page: the progress of each learner in this course', crow);
  await shot(a2, 'db-07-course-progress');

  /* another person signs in on the first device's browser */
  await signInAs(d1, S.wait);
  await d1.waitForSelector('.mp h1');
  const first7 = await text(d1, '.mp h1');                         /* drawn before the account answered, by what the browser holds */
  await d1.waitForSelector('.mp-n a.btn[href="#/"]', { timeout: 8000 }).catch(() => {});
  ok(first7 === 'עוד לא התחלת' && await text(d1, '.mp h1') === first7 && await d1.locator('.mp-map li').count() === 0 && await d1.locator('.mp-n a.btn[href="#/"]').count() === 1 && await d1.locator('#myCmd:not([hidden])').count() === 0, 'another account on the same browser: the previous learner\'s progress is not shown, from the first screen', await text(d1, '#main'));
  await sync(d1);
  ok(await stored(d1, COPY) === null && await stored(d1, SUMK) === null && await d1.locator('.mp-map li').count() === 0, 'another account: nothing of the previous learner is kept as theirs on the browser');
  ok(!(await keysOf(S.wait)).some((k) => /^campus:dig:/.test(k)), 'another account: nothing of it reaches their account', (await keysOf(S.wait)).join(' '));
  /* and the learner comes back to that browser */
  await signInAs(d1, S.learner);
  await d1.waitForSelector('.mp h1');
  await sync(d1, true);
  await d1.waitForSelector('.mp-map a[data-ch]');
  ok(String(await lessonsDone(d1)) === String([LS1, LS2, LS3, LS4].sort()), 'the learner signs in again there: the progress is back from the account', String(await lessonsDone(d1)));
  await D1.context.close();

  /* an admin: the managers, the list of one, and a person added for them */
  await a2.goto(WEB + '/maslul/#/manage/access');
  await a2.reload();                                              /* the lists of the management are read when it opens */
  await a2.waitForSelector('#mngCmds li[data-cmd="' + M.cmd + '"]');
  ok(/גל בדיקה/.test(await text(a2, '#mngCmds li[data-cmd]')) && /2 אנשים/.test(await text(a2, '#mngCmds li[data-cmd]')) && !/עוד לא נכנס/.test(await text(a2, '#mngCmds li[data-cmd]')), 'people: the manager by name, with the number of their people', await text(a2, '#mngCmds li[data-cmd]'));
  await a2.click('.mng-tab[href="#/manage/people"]'); await a2.waitForSelector('#mngAll li[data-person]');
  const accts = await a2.locator('#mngAll li[data-person]').evaluateAll((a) => a.map((x) => x.innerText.replace(/\s+/g, ' ')));
  ok(accts.some((r) => /גל בדיקה/.test(r) && /מנהל\/ת, 2 אנשים/.test(r)) && accts.some((r) => /תמר בדיקה/.test(r) && /אצל גל בדיקה/.test(r)), 'people: the accounts say who is a manager, and whose manager they have', accts.join(' | ').slice(0, 400));
  ok((await text(a2, '#mngInvited')).includes(M.tnew) && /אצל גל בדיקה/.test(await text(a2, '#mngInvited')), 'people: who a manager invited waits among the invited', await text(a2, '#mngInvited'));
  await a2.click('.mng-tab[href="#/manage/access"]');
  await a2.click('#mngCmds li[data-cmd="' + M.cmd + '"] a.mng-go');
  await a2.waitForSelector('#mngTeam'); await unfold(a2, M.learner);
  ok(await hash(a2) === '#/manage/team/' + encodeURIComponent(M.cmd) && await text(a2, '.mng-ch h2') === 'האנשים של גל בדיקה' && await a2.locator('a.back[href="#/manage/access"]').count() === 1 &&
    (await text(a2, '#mngTeam li[data-member="' + M.learner + '"]')).includes('4 מתוך ' + LESSONS + ' נושאים'), 'an admin opens the list of a manager, with the same progress', await text(a2, '#mngTeam'));
  await adder(a2);
  await a2.fill('#mngTm', M.wait);
  await a2.click('form[data-form="team"] button[type="submit"]');
  await a2.waitForSelector('#mngTeam li[data-member="' + M.wait + '"]');
  ok(/1 צורפו לרשימה/.test(await text(a2, '#mngTeam .mng-res')) && (await rpc(S.wait, 'me')).campus.commanders.some((c) => c.name === 'גל בדיקה'), 'an admin adds a person to the list of a manager, and that person is told', await text(a2, '#mngTeam .mng-res'));
  await a2.click('a.back[href="#/manage/access"]');
  await a2.waitForSelector('#mngCmds li[data-cmd="' + M.cmd + '"]');
  const three = await text(a2, '#mngCmds li[data-cmd]'); await a2.click('.mng-tab[href="#/manage/people"]'); await a2.waitForSelector('#mngAll li[data-person]');
  ok(/3 אנשים/.test(three) && /אצל גל בדיקה/.test(norm(await a2.locator('#mngAll li[data-person]', { hasText: 'דן ממתין' }).innerText())), 'back among the accounts, the numbers and the tags already count the person that was added', three);
  await a2.click('.mng-tab[href="#/manage/access"]');
  await a2.click('#mngCmds li[data-cmd="' + M.cmd + '"] a.mng-go');
  await a2.waitForSelector('#mngTeam li[data-member="' + M.wait + '"]');
  await unfold(a2, M.wait);
  await sure(a2, '#mngTeam button[data-act="rm-team"][data-mail="' + M.wait + '"]');
  await a2.waitForFunction((m) => !document.querySelector('#mngTeam li[data-member="' + m + '"]'), M.wait);
  ok((await rpc(S.wait, 'me')).campus.commanders.length === 0 && (await rpc(S.wait, 'me')).profile.status === 'active', 'removed from the list after the second press; the account itself is not touched');
  await fits(a2, 'admin, the list of a manager');
  await shot(a2, 'db-07-admin-team');

  /* who was invited by a manager: approved on the first sign-in, and on the list */
  S.tnew = await person(M.tnew, 'שי בדיקה', '0500000007');
  const tm = await rpc(S.tnew, 'me');
  ok(tm.profile.status === 'active' && tm.campus.commanders.length === 1 && tm.campus.commanders[0].name === 'גל בדיקה' && tm.campus.commander === false, 'invited by a manager: the account is approved on the first sign-in, and knows its manager', JSON.stringify(tm.campus));
  ok(Object.keys(tm.campus.commanders[0]).join() === 'name', 'a learner is told the name of the manager, and nothing else about them', JSON.stringify(tm.campus.commanders));

  /* what the database refuses */
  ok(await refused(rpc(S.learner, 'my_team')) && await refused(rpc(S.learner, 'my_team', { p_commander: M.cmd })) && await refused(rpc(S.learner, 'team_add', { p_emails: [M.second] })) &&
    await refused(rpc(S.owner, 'my_team', { p_commander: M.cmd })) && await refused(rpc(S.owner, 'admin_set_commander', { p_email: M.second, p_on: true })), 'the database refuses a learner and a course owner the list of a manager and the appointment');
  ok(await refused(rpc(S.cmd, 'manage_people')) && await refused(rpc(S.cmd, 'course_people', { p_course: 'apollo' })) && await refused(rpc(S.cmd, 'admin_set_commander', { p_email: M.second, p_on: true })) &&
    await refused(rpc(S.cmd, 'my_team', { p_commander: M.owner })) && await refused(rpc(S.cmd, 'admin_inquiries', { p_status: null })), 'the database refuses a manager the accounts, the courses, the inbox and other lists');
  ok(await refused(rpc(S.cmd, 'team_remove', { p_email: M.second })), 'removing who is not on the list is refused');

  /* a manager on a phone; the manager removes one of their people */
  const CP = await open(browser, { name: 'manager phone', session: S.cmd, phone: true }), cpp = CP.page;
  await cpp.goto(WEB + '/maslul/#/manage');
  await cpp.waitForSelector('#mngTeam li[data-member="' + M.tnew + '"]');
  ok(await cpp.locator('.tabbar .tab[href="#/manage"]').count() === 1 && /האנשים שלי/.test(await text(cpp, '.tabbar .tab[href="#/manage"]')) && /שי בדיקה/.test(await text(cpp, '#mngTeam li[data-member="' + M.tnew + '"]')), 'a manager on a phone: the tab "האנשים שלי", and who signed in meanwhile is there by name', await text(cpp, '#mngTeam .mng-pl'));
  await fits(cpp, 'manager, my people, 390');
  await shot(cpp, 'db-07-my-people-phone');
  await unfold(cpp, M.tnew);
  await sure(cpp, '#mngTeam button[data-act="rm-team"][data-mail="' + M.tnew + '"]');
  await cpp.waitForFunction((m) => !document.querySelector('#mngTeam li[data-member="' + m + '"]'), M.tnew);
  ok((await rpc(S.tnew, 'me')).campus.commanders.length === 0, 'a manager removes a person from the list after the second press');
  await CP.context.close();

  /* the end of an appointment: the list goes with it, the account stays, and the screens of the manager close */
  await a2.goto(WEB + '/maslul/#/manage/access');
  await a2.waitForSelector('#mngCmds li[data-cmd="' + M.cmd + '"]');
  await sure(a2, '#mngCmds button[data-act="cmd-off"][data-mail="' + M.cmd + '"]');
  await a2.waitForFunction(() => !document.querySelector('#mngCmds li[data-cmd]'));
  const after = await rpc(S.cmd, 'me');
  ok(after.campus.commander === false && after.profile.status === 'active' && (await rpc(S.learner, 'me')).campus.commanders.length === 0 && await refused(rpc(S.cmd, 'my_team')), 'the appointment is removed after the second press: the list is gone, the accounts stay', JSON.stringify(after.campus));
  /* the browser of who was a manager still remembers the row for a few minutes: the screen behind it asks the database */
  await cp.goto(WEB + '/maslul/#/manage');
  await cp.reload();
  await cp.waitForSelector('#mng .mng-msg');
  ok(await cp.locator('#mngTeam').count() === 0 && /עוד לא מונית/.test(await text(cp, '#mng .mng-msg')), 'who is no longer a manager gets no list, and is told why', await text(cp, '#mng'));
  await cp.goto(WEB + '/maslul/#/');
  await cp.waitForSelector('#main');
  ok(await cp.locator('#bar a[href="#/manage"]').count() === 0, 'and the management place is gone from the navigation');
  await CM.context.close();

  /* ============ 8. the registration is opened to everyone (the user's decision of 2026-12-21) ============ */
  console.log('8. the registration is opened: who registers gets in at once');
  S.late = await person(M.late, 'ליה מאחרת', '0500000009');          /* registers while every account still waits for an admin */
  const waits = await rpc(S.late, 'me');
  ok(waits.profile.status === 'pending' && waits.registration_mode === 'approval', 'setup: registered under approval, the account waits');
  await a2.goto(WEB + '/maslul/#/manage/access');
  await a2.waitForSelector('#mngReg .seg button[data-v="approval"][aria-pressed="true"]');
  ok(/מי שנרשם מחכה/.test(await text(a2, '#mngReg')), 'people: the card says the registration is by approval, as the database holds it', await text(a2, '#mngReg'));
  await a2.click('#mngReg button[data-act="set-reg"][data-v="open"]');
  ok((await rpc(S.late, 'me')).registration_mode === 'approval', 'opening the registration asks first: one press changes nothing');
  await a2.click('#mngReg button[data-act="set-reg"][data-v="open"]');
  await a2.waitForSelector('#mngReg .seg button[data-v="open"][aria-pressed="true"]');
  const said8 = await text(a2, '.mng-note');
  await fits(a2, 'management, permissions, registration open');
  await a2.click('.mng-tab[href="#/manage/people"]'); await a2.waitForSelector('#mngWait');
  ok(/ההרשמה פתוחה: מי שנרשם נכנס מיד/.test(said8) && /ההרשמה פתוחה עכשיו/.test(await text(a2, '#mngWait')), 'the second press opens it, and the card of who waits explains what happens to them', said8);
  await fits(a2, 'management, people, registration open');
  await shot(a2, 'db-08-registration-open');
  const still = await rpc(S.late, 'me');
  ok(still.registration_mode === 'open' && still.profile.status === 'pending', 'who waited from before is not let in behind their back: the account reports the open registration');
  const entered = await rpc(S.late, 'register', { p_full_name: still.profile.full_name, p_phone: still.profile.phone, p_org: still.profile.org, p_accept: false });
  ok(entered.profile.status === 'active', 'the button of the account page (the same details, sent again) lets the account in with no approval');
  S.open = await person(M.open, 'נועם חדש', '0500000010');
  ok((await rpc(S.open, 'me')).profile.status === 'active', 'a new account that registers now is active at once');
  ok(await refused(rpc(S.open, 'admin_set_setting', { p_key: 'registration_mode', p_value: 'invite' })), 'and only an admin changes who gets in');

  /* ============ 9. a link that invites: to a locked course and to the list of a manager ============ */
  console.log('9. a link that invites');
  await rpc(S.admin, 'admin_set_commander', { p_email: M.cmd, p_on: true });
  await rpc(S.admin, 'admin_save_course', { p_course: 'apollo', p: { status: 'active', enroll_mode: 'request' } });
  ok(await refused(rpc(S.cmd, 'link_create', { p_courses: ['apollo'], p_manager: M.cmd, p_label: null, p_days: 7, p_max: null })), 'a manager cannot invite to a locked course that was not given to them');
  await a2.goto(WEB + '/maslul/#/manage/access'); await a2.reload();
  const row9 = '#mngCmds li[data-cmd="' + M.cmd + '"] '; await a2.waitForSelector(row9);
  await a2.click(row9 + '.mng-gv summary'); await a2.check(row9 + '[value="apollo"]'); await a2.click(row9 + '.mng-gv button[type="submit"]');
  await a2.waitForFunction((q) => /יכול\/ה לתת: /.test((document.querySelector(q) || { textContent: '' }).textContent), row9);
  const CL = await open(browser, { name: 'manager, links', session: S.cmd }), cl = CL.page;
  await cl.goto(WEB + '/maslul/#/manage/links'); await cl.waitForSelector('#lkForm');
  await cl.check('#lkForm [value="apollo"]'); await cl.selectOption('#lkX', '1'); await cl.click('#lkForm button[type="submit"]'); await cl.waitForSelector('#lkNew');
  const url9 = await cl.inputValue('#lkNew input'); await fits(cl, 'manager, links');
  ok(/\/account\/\?join=[0-9a-f]{32}$/.test(url9), 'the manager makes a link to the course and to their list', url9);
  const J = await open(browser, { name: 'invited by a link', session: S.open, phone: true }), jp = J.page;
  await jp.goto(url9); await jp.waitForSelector('[data-join]');
  const inv9 = await text(jp, '#join');
  ok(/גל בדיקה/.test(inv9) && /אפולו/.test(inv9) && /התקדמות והתוצאה הטובה ביותר/.test(inv9) && !(await rpc(S.open, 'course_access')).courses.can.includes('apollo'), 'before joining: who invites, to which course and what will be shown; nothing happens before the press', inv9);
  await fits(jp, 'an invitation by a link, 390');
  await jp.click('[data-join]'); await jp.waitForURL(/\/maslul\//);
  ok((await rpc(S.open, 'course_access')).courses.can.includes('apollo') && (await rpc(S.open, 'me')).campus.commanders.some((c) => c.name === 'גל בדיקה') && (await rpc(S.cmd, 'my_team')).people.some((x) => x.email === M.open), 'joined: the course is open, and the person is on the list of the manager');
  const L9 = await open(browser, { name: 'a full link', session: S.late }), p9 = L9.page;
  await p9.goto(url9); await p9.waitForSelector('#join');
  ok(await p9.locator('[data-join]').count() === 0 && !(await rpc(S.late, 'course_access')).courses.can.includes('apollo'), 'a link for one person lets nobody else in', await text(p9, '#join'));
  await L9.context.close();

  /* ============ 10. a goal and a message, from the manager to the learner, and what an admin sees ============ */
  console.log('10. a goal and a message');
  const due = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10), her = '[data-member="' + M.open + '"] ';
  await cl.goto(WEB + '/maslul/#/manage/team'); await cl.reload(); await cl.waitForSelector(her);
  await cl.click(her + 'summary'); await cl.selectOption(her + '[data-form="goal"] select', 'apollo'); await cl.fill(her + '[name="due"]', due); await cl.click(her + '[data-form="goal"] [type="submit"]');
  await cl.waitForSelector(her + '[data-goal]');
  ok((await rpc(S.open, 'me')).campus.goals.some((g) => g.c === 'apollo' && g.due === due), 'the manager sets a goal, and the account of the learner holds it');
  ok(await refused(rpc(S.cmd, 'goals_set', { p_emails: [M.learner], p_course: 'apollo', p_due: due, p_commander: null })) && await refused(rpc(S.open, 'goals_set', { p_emails: [M.open], p_course: 'apollo', p_due: due, p_commander: null })), 'not for people outside the list, and a learner sets none');
  await cl.click(her + '[data-act="write"]'); await cl.waitForSelector('#msgNew');
  await cl.fill('#msgT', 'בהצלחה בקורס'); await cl.click('#msgNew [type="submit"]'); await cl.waitForSelector('[data-msg]');
  await fits(cl, 'manager, messages');
  ok(/קרא|נקרא/.test(await text(cl, '[data-msg]')) && (await rpc(S.cmd, 'messages_sent'))[0].seen === 0, 'the manager writes to one person, and sees that it was not read yet', await text(cl, '[data-msg]'));
  await jp.goto(WEB + '/maslul/#/'); await jp.reload(); await jp.waitForSelector('#main');
  await jp.evaluate(() => { CampusAuth.me(true); });           /* what a visit does by itself once the note of the account is five minutes old */
  await jp.waitForSelector('.lnk.news');
  ok(/הודעה/.test(await text(jp, '.lnk.news')), 'the learner sees on the first screen that a message waits', await text(jp, '.lnk.news'));
  await jp.click('.lnk.news'); await jp.waitForSelector('.msg-l');
  ok(/בהצלחה בקורס/.test(await text(jp, '.msg-l')) && /גל בדיקה/.test(await text(jp, '.msg-l')), 'and reads who wrote and what', await text(jp, '.msg-l'));
  await fits(jp, 'my messages, 390');
  ok((await rpc(S.cmd, 'messages_sent'))[0].seen === 1 && (await rpc(S.open, 'me')).campus.messages.n === 0, 'from then on it counts as read, on both sides');
  await a2.goto(WEB + '/maslul/#/manage'); await a2.reload(); await a2.waitForSelector('#ovNeed');
  ok((await rpc(S.admin, 'manage_pulse')).teams.some((x) => x.email === M.cmd && x.people >= 1), 'an admin sees the teams beside each other');
  await fits(a2, 'management, overview with the real numbers');
  await a2.goto(WEB + '/maslul/#/manage/course/apollo'); await a2.waitForSelector('.mng-ih, #crsIn', { timeout: 15000 });
  await fits(a2, 'a course by its chapters, real');
  await shot(a2, 'db-10-course-chapters');
  await J.context.close(); await CL.context.close();
  await A2.context.close();
} catch (e) {
  fails.push('stopped: ' + (e && e.message || e).split('\n')[0]);
  console.log(e);
} finally {
  await browser.close();
}
if (problems.length) { console.log('\npage problems:'); [...new Set(problems)].forEach((p) => console.log('  ! ' + p)); }
console.log(`\n${pass} checks passed, ${fails.length} failed` + (problems.length ? `, ${new Set(problems).size} page problems` : ''));
if (fails.length) fails.forEach((f) => console.log('  ✗ ' + f));
process.exit(fails.length || problems.length ? 1 : 0);
