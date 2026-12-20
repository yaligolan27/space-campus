#!/usr/bin/env node
/* The campus against a real database (a LOCAL one, never the cloud), in a real browser: what tools/e2e_campus.mjs checks
   with a stand-in is checked here once end to end, so the screens and the functions of the database
   (supabase/migrations/20261220140000_campus_roles_and_inquiries.sql) agree on every name and shape.

     1. a learner writes to the team (#/contact) and asks for a new course (#/request-course)
     2. an admin: the number that waits in the navigation, the inbox (an answer, a planned course opened from a
        request), the accounts that wait for approval, approval ahead by email and its cancelling
     3. an admin on a course: who is responsible for it (also somebody who has not signed in yet), learners invited by
        email (enrolled at once, invited, not an address), shown / hidden and open / by invitation
     4. the course owner: the management row in the navigation, only their course, no people or inbox, inviting and
        removing a learner; what the database refuses
     5. who was invited to a course: approved and enrolled on the first sign-in
     6. the learner again: the answer of the team under the form; the personal details, edited from the personal area

   Needs, all local (scripts/site-check.sh browser does it):
     - a fresh database with the migrations and the admin invite of yahli@example.com
     - node tools/dev_backend.mjs --port 8788, and node tools/dev_server.mjs dist --port 8787 (after tools/build_web.sh)
   Run:  node tools/e2e_campus_db.mjs [--shots <dir>]
   Every name, phone and address in this file is made up. */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const WEB = 'http://127.0.0.1:8787', BE = 'http://127.0.0.1:8788', SB = 'https://nnwacphiiwauzytzhsgw.supabase.co';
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
  if (!me.profile || !me.profile.registered_at) await rpc(s, 'register', { p_full_name: name, p_phone: phone, p_org: { org: 'מנהלת החלל' }, p_accept: true });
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
  const d = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, v: window.innerWidth }));
  ok(d.w <= d.v + 1, `${label}: no sideways scrolling`, d.w + ' > ' + d.v);
}
/* a button that asks first ("להסיר מהקורס?"): the first press asks, the second does it */
async function sure(page, sel) { await page.click(sel); await page.click(sel); }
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

const M = { learner: 'campus.learner@example.com', owner: 'campus.owner@example.com', fresh: 'campus.new@example.com', wait: 'campus.wait@example.com', ahead: 'campus.ahead@example.com', second: 'campus.second@example.com' };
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
  ok(await lp.locator('#sideNav a[href="#/manage"]').count() === 0, 'a learner has no management row');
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
  await ap.waitForSelector('#sideNav a[href="#/manage"] .badge');
  ok(await text(ap, '#sideNav a[href="#/manage"] .badge') === '3', 'the management row counts what waits: two inquiries and one account', await text(ap, '#sideNav a[href="#/manage"]'));
  await ap.click('#sideNav a[href="#/manage"]');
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
  await ap.click('.mng-tab[href="#/manage"]');
  await ap.waitForSelector('a.mng-c[data-course="satdemo"]');
  ok(/בהקמה/.test(await text(ap, 'a.mng-c[data-course="satdemo"]')) && /מוסתר/.test(await text(ap, 'a.mng-c[data-course="satdemo"]')), 'the planned course is listed, hidden until its content is built', await text(ap, 'a.mng-c[data-course="satdemo"]'));

  await ap.click('.mng-tab[href="#/manage/people"]');
  await ap.waitForSelector('#mngAll li[data-person]');
  ok(/דן ממתין/.test(await text(ap, '#mngWait')), 'people: the account that waits for approval is first', await text(ap, '#mngWait'));
  await ap.click('#mngWait button[data-act="user-status"][data-v="active"]');
  await ap.waitForFunction(() => !document.getElementById('mngWait'));
  ok((await rpc(S.wait, 'me')).profile.status === 'active', 'people: approved in one press');
  const all = await text(ap, '#mngAll');
  ok(/תמר בדיקה/.test(all) && /דן ממתין/.test(all) && /זה החשבון שלך/.test(all) && /מנהל\/ת מערכת/.test(all), 'people: every account, with its roles', all.slice(0, 200));
  await ap.fill('#mngAh', M.ahead + '\nnot-an-address');
  await ap.click('form[data-form="ahead"] button[type="submit"]');
  await ap.waitForSelector('#mngAhead .mng-res');
  ok(/1 יאושרו בכניסה הראשונה/.test(await text(ap, '#mngAhead .mng-res')) && /1 לא תקינות/.test(await text(ap, '#mngAhead .mng-res')), 'approval ahead: one address waits for its first sign-in, one is not an address', await text(ap, '#mngAhead .mng-res'));
  ok((await text(ap, '#mngInvited')).includes(M.ahead), 'approval ahead: listed among who was invited and has not signed in');
  await sure(ap, '#mngInvited button[data-act="cancel-invite"][data-mail="' + M.ahead + '"]');
  await ap.waitForFunction((m) => !(document.getElementById('mngInvited') || { textContent: '' }).textContent.includes(m), M.ahead);
  ok(true, 'approval ahead: cancelled after the second press');
  await fits(ap, 'management, people');
  await shot(ap, 'db-03-people');

  /* ============ 3. an admin on a course ============ */
  console.log('3. an admin on a course: owner, learners, settings');
  await ap.click('.mng-tab[href="#/manage"]');
  await ap.click('a.mng-c[data-course="apollo"]');
  await ap.waitForSelector('#mngLearners');
  ok(await hash(ap) === '#/manage/course/apollo' && await ap.locator('#mngSet').count() === 1, 'the course page, with its settings for an admin');
  await ap.fill('form[data-form="owner"] input[name="email"]', M.owner);
  await ap.click('form[data-form="owner"] button[type="submit"]');
  await ap.waitForFunction((m) => (document.getElementById('mngOwners') || { textContent: '' }).textContent.includes(m), M.owner);
  ok(/עוד לא נכנס/.test(await text(ap, '#mngOwners')), 'an owner may be named before signing in for the first time', await text(ap, '#mngOwners'));
  await ap.fill('#mngInv', M.learner + ', ' + M.fresh + '\nnot-an-address');
  await ap.click('form[data-form="invite"] button[type="submit"]');
  await ap.waitForSelector('#mngLearners .mng-res');
  const res = await text(ap, '#mngLearners .mng-res');
  ok(/1 צורפו לקורס/.test(res) && /1 הוזמנו ויצורפו בכניסה הראשונה/.test(res) && /1 לא תקינות/.test(res), 'invitation: one enrolled at once, one invited, one not an address', res);
  const rows = await ap.locator('#mngLearners .mng-p').evaluateAll((a) => a.map((x) => x.innerText.replace(/\s+/g, ' ')));
  ok(rows.some((r) => /תמר בדיקה/.test(r) && /לומד\/ת/.test(r)) && rows.some((r) => r.includes('campus.new@example.com') && /הוזמן\/ה/.test(r)), 'the learners of the course: who learns and who was invited', rows.join(' | '));
  await ap.click('#mngSet [data-act="set-course"][data-k="enroll_mode"][data-v="staff"]');
  await ap.waitForFunction(() => /בהזמנה בלבד/.test((document.querySelector('.mng-ch') || { textContent: '' }).textContent));
  ok((await rpc(S.wait, 'me')).campus.closed.includes('apollo'), 'by invitation: an account that was not invited is told the course is closed');
  ok((await rpc(S.learner, 'me')).campus.enrolled.includes('apollo'), 'by invitation: who was invited is enrolled');
  await ap.click('#mngSet [data-act="set-course"][data-k="enroll_mode"][data-v="open"]');
  await ap.waitForFunction(() => /פתוח לכל הלומדים/.test((document.querySelector('.mng-ch') || { textContent: '' }).textContent));
  ok(!(await rpc(S.wait, 'me')).campus.closed.includes('apollo'), 'open again: every approved account may learn');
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
  await ap.waitForFunction(() => location.hash === '#/manage');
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
  await op.waitForSelector('#sideNav a[href="#/manage"]');
  ok(await op.locator('#sideNav a[href="#/manage"] .badge').count() === 0, 'an owner: the management row, without the count of the admins');
  await op.click('#sideNav a[href="#/manage"]');
  await op.waitForSelector('#mng .mng-list a.mng-c');
  ok(await text(op, '#mng h1') === 'הקורסים שבאחריותי' && await op.locator('a.mng-c').count() === 1 && await op.locator('.mng-tabs').count() === 0 && await op.locator('[data-act="add-course"]').count() === 0, 'an owner: only their course; no people, no inbox, no new course');
  await op.click('a.mng-c[data-course="apollo"]');
  await op.waitForSelector('#mngLearners');
  ok(await op.locator('#mngSet, form[data-form="owner"], [data-act="rm-owner"]').count() === 0, 'an owner: no settings and no naming of owners');
  ok(/תמר בדיקה/.test(await text(op, '#mngLearners')), 'an owner sees the learners of the course');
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
  await lp.goto(WEB + '/maslul/#/me');
  await lp.waitForSelector('#myAcct .me-kv');
  ok(/0500000002/.test(await text(lp, '#myAcct')) && (await text(lp, '#myAcct')).includes(M.learner), 'the personal area: the details of the account', await text(lp, '#myAcct'));
  await lp.click('#myAcct [data-my="edit"]');
  await lp.waitForSelector('#myForm');
  await lp.fill('#my-phone', '0500000099');
  await lp.click('#myForm button[type="submit"]');
  await lp.waitForSelector('#myAcct .f-msg.ok');
  ok(/0500000099/.test(await text(lp, '#myAcct')) && (await rpc(S.learner, 'me')).profile.phone === '0500000099', 'the details are edited from the personal area, and kept in the account', await text(lp, '#myAcct'));
  await lp.goto(WEB + '/maslul/#/manage');
  await lp.waitForSelector('#main .empty, #mng');
  ok(await lp.locator('#mng').count() === 0 && /ניהול/.test(await text(lp, '#main')), 'a learner who types the address of the management gets an explanation, not the screens', await text(lp, '#main'));
  await fits(lp, 'learner, personal area');
  await L.context.close();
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
