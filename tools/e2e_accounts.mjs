#!/usr/bin/env node
/* End-to-end check of the account pages in a real browser, against a LOCAL database (never the cloud):
   registration, the request to join the course, the commanders' system (requests, roster, attendance, notes, staff,
   settings, users), the trainee's "אני כאן" with a mocked location, progress sync and the read-only progress view,
   and (part 12) the same commanders' system inside the new screens (maslul/#/sys/staff, the old / new switch on).

   Needs, all local:
     - a fresh database with the migrations + two admin invites (see tools/dev_backend.mjs, and the lines below)
         psql -d campus_dev -c "insert into campus.invites (email, role) values ('yahli@example.com','admin')"
     - node tools/dev_backend.mjs --port 8788          (the stand-in for Supabase)
     - tools/build_web.sh && node tools/dev_server.mjs dist --port 8787
     - Playwright (not a dependency of this repo; any global install works)
   Run:  node tools/e2e_accounts.mjs [--shots <dir>]
   Every name, phone and place in this file is made up. */
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import { faintInBothModes } from './faint.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const WEB = process.env.E2E_WEB || 'http://127.0.0.1:8787', BE = process.env.E2E_BE || 'http://127.0.0.1:8788', SB = 'https://nnwacphiiwauzytzhsgw.supabase.co';
const TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const si = process.argv.indexOf('--shots'), SHOTS = si > 0 ? process.argv[si + 1] : '/tmp/e2e-shots';
mkdirSync(SHOTS, { recursive: true });
const BASE = { latitude: 2.7183, longitude: 3.1416 };            // made up on purpose (e and pi): open ocean, no real place
const AWAY = { latitude: 3.5, longitude: 4.5 };

let pass = 0; const fails = [], problems = [];
function ok(cond, label) { if (cond) pass++; else { fails.push(label); console.log('  ✗ ' + label); } }
const post = (path, body, headers = {}) => fetch(BE + path, { method: 'POST', headers, body: JSON.stringify(body) }).then((r) => r.json());
const session = (email, name) => post('/dev/session', { email, name });
const rpc = async (s, fn, args = {}) => { const r = await post('/rest/v1/rpc/' + fn, args, { authorization: 'Bearer ' + s.access_token, 'content-profile': 'campus' }); if (r && r.code && r.message) throw new Error(fn + ': ' + r.message); return r; };
const getState = (s, key) => fetch(BE + '/rest/v1/user_state?select=key,value&user_id=eq.' + s.user.id, { headers: { authorization: 'Bearer ' + s.access_token, 'accept-profile': 'campus' } })
  .then((r) => r.json()).then((rows) => ((Array.isArray(rows) ? rows : []).find((r) => r.key === key) || {}).value || null);
const putState = (s, rows) => post('/rest/v1/user_state', rows.map((r) => ({ user_id: s.user.id, key: r[0], value: r[1] })), { authorization: 'Bearer ' + s.access_token });

/* the first row of "הקורסים" on the account page: the digital courses of the campus, or, for a trainee of the in-person course, its system */
const myRow = async (p) => { const a = p.locator('section.pnl', { has: p.getByRole('heading', { name: 'הקורסים', exact: true }) }).locator('a.row').first(); return { href: await a.getAttribute('href'), text: await a.innerText() }; };

async function forward(route) {
  const req = route.request(), u = new URL(req.url()), headers = {};
  for (const k of ['authorization', 'content-profile', 'accept-profile', 'prefer', 'content-type']) { const v = await req.headerValue(k); if (v) headers[k] = v; }
  const r = await fetch(BE + u.pathname + u.search, { method: req.method(), headers, body: ['GET', 'HEAD', 'OPTIONS'].includes(req.method()) ? undefined : req.postData() });
  await route.fulfill({ status: r.status, headers: { 'content-type': r.headers.get('content-type') || 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, body: Buffer.from(await r.arrayBuffer()) });
}
async function open(browser, o = {}) {
  const width = o.width || (o.phone ? 390 : 1280);
  const context = await browser.newContext({ viewport: { width, height: o.phone ? 844 : 900 }, deviceScaleFactor: 2, locale: 'he-IL', timezoneId: 'Asia/Jerusalem',
    isMobile: !!o.phone, hasTouch: !!o.phone, geolocation: o.geo, permissions: o.geo ? ['geolocation'] : [] });
  await context.route(SB + '/**', forward);
  if (o.store || o.sess) await context.addInitScript(([st, se]) => { try { for (const k in st) localStorage.setItem(k, st[k]); for (const k in se) sessionStorage.setItem(k, se[k]); } catch (e) { /* ignore */ } }, [o.store || {}, o.sess || {}]);
  if (o.session) await context.addInitScript(([k, v]) => { try { if (!localStorage.getItem(k) && !sessionStorage.getItem('e2e-out')) localStorage.setItem(k, v); } catch (e) { /* ignore */ } }, [TOKEN_KEY, JSON.stringify(o.session)]);
  const page = await context.newPage();
  page.on('pageerror', (e) => problems.push((o.name || 'page') + ' error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) problems.push((o.name || 'page') + ' console: ' + m.text().slice(0, 200)); });
  return { context, page };
}
const shot = async (page, name, full = false) => {
  if (full) { await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(350); }   // a sticky top bar would be drawn where the page was scrolled to
  return page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: full });
};
async function fits(page, label) {
  const d = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, v: Math.min(innerWidth, screen.width) }));
  ok(d.w <= d.v + 1, `${label}: no sideways scrolling (${d.w} > ${d.v})`);
  if (!label.startsWith('new ')) return;
  const faint = await faintInBothModes(page);      /* the new screens have a light mode too */
  ok(!faint.length, `${label}: every word can be read, and every list to pick from has its arrow, in the dark mode and in the light one   ${faint.slice(0, 6).join(' | ')}`);
}
const txt = (page) => page.locator('#app').innerText();
/* what is closed on a screen until it is asked for (a line that opens): open it, unless it is open already */
const unfold = (p, name) => p.locator('details.fold', { has: p.locator('summary', { hasText: name }) }).first().evaluate((d) => { if (!d.open) d.querySelector('summary').click(); });

const browser = await chromium.launch();
try {
  /* ============ 1. the first admin signs in (the real button, through the stand-in for Google) ============ */
  console.log('1. admin: sign-in, details, settings, staff');
  const A = await open(browser, { name: 'admin' }), pa = A.page;
  await pa.goto(WEB + '/apollo-system/staff/');
  await pa.getByRole('button', { name: /כניסה עם Google/ }).waitFor();
  ok(/לסגל הקורס בלבד/.test(await txt(pa)), 'staff page: a visitor sees the sign-in card only');
  await post('/dev/next-login', { email: 'yahli@example.com', name: 'יהלי גולן' });
  await pa.getByRole('button', { name: /כניסה עם Google/ }).click();
  await pa.locator('.tabs').waitFor();
  ok(!/access_token/.test(pa.url()), 'the address is cleaned after returning from Google');
  ok((await pa.locator('.tabs .tab', { hasText: 'משתמשים' }).count()) === 1, 'the invited admin lands in the commanders\' system with full access: the tab of all the users is there');
  ok(/להיכנס פעם אחת לחשבון/.test(await txt(pa)), 'an admin without details is nudged to the account page');

  /* an account that signed in before and never finished: the account page registers it by itself and goes on to the campus */
  await pa.goto(WEB + '/account/');
  await pa.waitForURL(/\/maslul\//);
  await pa.locator('#app:not([aria-busy]) main h1').first().waitFor(); await pa.waitForTimeout(600);        /* the campus is drawn and at rest */
  await pa.goto(WEB + '/account/');
  await pa.getByRole('heading', { name: /שלום, יהלי/ }).waitFor();
  {
    const lines = await pa.locator('details.pnl li').allTextContents();
    const own = lines.find(t => /^אחראי\/ת של קורס דיגיטלי/.test(t)) || '', cmd = lines.find(t => /^מנהל\/ת/.test(t)) || '';
    const cls = lines.find(t => /^אחרי אישור לקורס פרונטלי/.test(t)) || '';
    const appJs = readFileSync(new URL('../maslul/app.js', import.meta.url), 'utf8');
    ok(own && cmd && appJs.includes("'" + own + "'") && appJs.includes("'" + cmd + "'"),
      'account page: "מה נשמר עליי" has the lines on the course owner and the manager, word for word as in the settings');
    /* the wording the user approved (20.12.2026): the staff see every result, the daily practice too, and use them in the evaluation */
    ok(/רואים את כל התוצאות, גם של התרגול היומי, את ההתקדמות ואת הנוכחות, ונעזרים בהן בהערכה\. אף תוצאה אינה ציון רשמי בקורס\./.test(cls) && /לרשום הערות, כמו פטורים ואישורים/.test(cls) && appJs.includes("'" + cls + "'"),
      'account page: the line on a course in a classroom says that the staff see all results and use them, word for word as in the settings');
  }
  ok(/סגל וניהול/.test(await txt(pa)), 'account: an admin sees the way to the commanders\' system');
  { const r = await myRow(pa); ok(/maslul\/#\/$/.test(r.href) && /הקורסים הדיגיטליים/.test(r.text), 'account: an admin keeps the row of the digital courses'); }

  await pa.goto(WEB + '/apollo-system/staff/#settings');
  await pa.getByRole('heading', { name: 'אזור הבסיס' }).waitFor();
  const att = pa.locator('section', { has: pa.getByRole('heading', { name: 'נוכחות', exact: true }) });
  await att.locator('.f-check input').check();
  for (const d of await att.locator('.dayboxes input').all()) await d.check();
  await att.locator('input[type=time]').nth(0).fill('00:00');
  await att.locator('input[type=time]').nth(1).fill('23:58');
  await att.getByRole('button', { name: 'לשמור' }).click();
  await pa.getByText('ההגדרות נשמרו.').waitFor();
  const area = pa.locator('section', { has: pa.getByRole('heading', { name: 'אזור הבסיס' }) });
  await area.locator('summary').click();
  await area.getByPlaceholder('קו רוחב').fill(String(BASE.latitude));
  await area.getByPlaceholder('קו אורך').fill(String(BASE.longitude));
  await area.getByRole('button', { name: 'לקבוע לפי הקואורדינטות' }).click();
  await area.getByText(/הוגדר, ברדיוס 400/).waitFor();
  ok(!(await pa.content()).includes(String(BASE.latitude)), 'the base point is not kept anywhere on the page after it is set');

  await pa.goto(WEB + '/apollo-system/staff/#team');
  const addStaff = pa.locator('section', { has: pa.getByRole('heading', { name: 'הוספת איש/אשת סגל' }) });
  for (const [email, role] of [['cmd.a@example.com', 'commander'], ['cmd.b@example.com', 'commander'], ['lead@example.com', 'lead']]) {
    await addStaff.getByLabel('כתובת Gmail').fill(email);
    await addStaff.getByLabel('תפקיד').selectOption(role);
    await addStaff.getByRole('button', { name: 'להוסיף לסגל' }).click();
    await pa.getByText(email).first().waitFor();
  }
  ok((await pa.locator('.u-row', { hasText: 'עוד לא נכנס/ה' }).count()) === 3, 'team: three staff invitations are waiting for a first sign-in');

  /* ============ 2. a trainee registers and asks to join, on a phone ============ */
  console.log('2. trainee: registration and request, on a phone');
  const T = await open(browser, { name: 'trainee', phone: true, geo: BASE }), pt = T.page;
  await pt.goto(WEB + '/account/');
  await pt.getByRole('button', { name: /כניסה עם Google/ }).waitFor();
  await fits(pt, 'account, signed out, 390');
  await shot(pt, 'phone-01-account-signin');
  await post('/dev/next-login', { email: 'dana@example.com', name: 'דנה לוי' });
  /* the answer to the registration says already which courses are open; on a weak line nothing else is heard on the way in, and
     the campus used to open with "no course is open yet" for five minutes */
  let inNow = false;
  const weak = r => { const u = r.request().url(); if (/\/register(\?|$)/.test(u)) inNow = true; return inNow && /\/me(\?|$)/.test(u) ? r.abort() : r.fallback(); };
  await pt.route(/\/rpc\/(me|register)(\?|$)/, weak);
  await pt.getByRole('button', { name: /כניסה עם Google/ }).click();
  /* no form, no phone and nothing to confirm on the way in (the user, 2026-12-22) */
  await pt.waitForURL(/\/maslul\//);
  await pt.locator('#app:not([aria-busy]) main h1').first().waitFor(); await pt.waitForTimeout(600);        /* the campus is drawn and at rest */
  ok(true, 'first sign-in: straight to the campus, without a form');
  { const h1 = (await pt.locator('main h1').first().innerText()).trim();
    ok(h1 === 'דנה, באיזה קורס מתחילים?' && (await pt.locator('main.pick .win .btn').count()) > 1, 'first sign-in on a weak line: the courses are there at once (' + h1 + ')'); }
  await pt.unroute(/\/rpc\/(me|register)(\?|$)/, weak);
  await pt.goto(WEB + '/account/');
  await pt.getByRole('heading', { name: /שלום, דנה/ }).waitFor();
  const mine = pt.locator('section', { has: pt.getByRole('heading', { name: 'הפרטים שלי' }) });
  ok(/דנה לוי/.test(await mine.innerText()) && !/טלפון/.test(await mine.innerText()), 'my details: the name came from the Google account, and there is no empty phone line');
  await mine.getByRole('button', { name: 'עריכה' }).click();
  await mine.getByRole('button', { name: 'לשמור' }).click();
  await pt.getByText('הפרטים עודכנו.').waitFor();
  ok(true, 'my details: saved without a phone');
  await mine.getByRole('button', { name: 'עריכה' }).click();
  await mine.getByLabel('טלפון נייד').fill('12');
  await mine.getByRole('button', { name: 'לשמור' }).click();
  await mine.locator('.f-err:visible').waitFor();
  await mine.getByLabel('טלפון נייד').fill('050-000 0002');
  await fits(pt, 'my details, 390');
  await mine.getByRole('button', { name: 'לשמור' }).click();
  await mine.getByText('0500000002').waitFor();
  ok(true, 'my details: a wrong phone is marked, a right one is kept');
  ok(!/סגל וניהול/.test(await txt(pt)), 'account: a trainee sees no staff area');
  { const r = await myRow(pt); ok(/maslul\/#\/$/.test(r.href) && /הקורסים הדיגיטליים/.test(r.text), 'account: before a request is approved, "הקורסים" opens the digital courses'); }
  await pt.getByRole('button', { name: 'בקשת הצטרפות לקורס אפולו הפרונטלי' }).click();
  /* the join request asks for the role in the course and nothing else: no team, rank, age or note (the user, 2026-12-21) */
  ok((await pt.locator('#join input:not([type=radio]):not([type=checkbox]), #join select, #join textarea').count()) === 0
    && (await pt.locator('#join input[name="join-role"]').count()) === 4 && !/צוות|דרגה|גיל|ממלאים/.test(await pt.locator('#join').innerText()),
    'request: the form asks for the role in the course only, and says nothing about a team, a rank or an age', (await pt.locator('#join').innerText()).slice(0, 300));
  await pt.locator('#join .f-check input').check();
  await fits(pt, 'join form, 390');
  await shot(pt, 'phone-03-join', true);
  await pt.getByRole('button', { name: 'לשלוח בקשה' }).click();
  await pt.getByText('ממתינה לאישור').waitFor();
  await shot(pt, 'phone-04-waiting');
  await pt.goto(WEB + '/apollo-system/checkin/');
  await pt.getByText('הנוכחות פתוחה לחניכי הקורס').waitFor();
  ok(true, 'attendance page: closed until the request is approved');

  /* ============ 3. more people, straight through the database functions ============ */
  console.log('3. seeding staff and trainees (made-up people)');
  const S = {};
  for (const [k, email, name, phone] of [['cmdA', 'cmd.a@example.com', 'רון אברהם', '0500000011'], ['cmdB', 'cmd.b@example.com', 'שירה דהן', '0500000012'], ['lead', 'lead@example.com', 'יעל שחר', '0500000013']]) {
    S[k] = await session(email, name);
    await rpc(S[k], 'register', { p_full_name: name, p_phone: phone, p_org: {}, p_accept: true });
  }
  const people = [['yoav', 'יואב כהן', 'אלפא', 'רב״ט', 19, true], ['noa', 'נועה מזרחי', 'אלפא', 'סמל', 20, true], ['omer', 'עומר פרץ', 'בטא', 'סמ״ר', 21, true],
    ['maya', 'מאיה ביטון', 'בטא', 'סגן', 23, false], ['itay', 'איתי אזולאי', 'גמא', 'טוראי', 19, true], ['tal', 'טל שפירא', 'גמא', 'סמל', 20, true]];
  const home0 = await rpc(await session('yahli@example.com'), 'staff_home'), cohort = home0.cohorts[0].id;
  for (const [k, name, team, rank, age, consent] of people) {
    S[k] = await session(k + '@example.com', name);
    await rpc(S[k], 'register', { p_full_name: name, p_phone: '05000001' + String(10 + people.findIndex((p) => p[0] === k)), p_org: {}, p_accept: true });
    if (k !== 'tal') await rpc(S[k], 'request_enrollment', { p_cohort: cohort, p_answers: { team, rank, age }, p_location_consent: consent });      /* tal asks below, while a commander looks */
  }
  S.dana = await session('dana@example.com');
  S.admin = await session('yahli@example.com');

  /* ============ 4. the admin decides the requests ============ */
  console.log('4. admin: requests');
  /* two more screens of the trainee stay open while the request waits: the account page and the door of the course system */
  const waits = [];
  for (const path of ['/account/', '/maslul/#/sys']) {
    const w = await open(browser, { name: 'waiting ' + path, phone: true, session: S.dana });
    await w.page.clock.install(); await w.page.goto(WEB + path); waits.push(w);
  }
  /* and a commander already looks at the requests when the last one arrives */
  const early = await open(browser, { name: 'requests, open', session: S.admin });
  await early.page.clock.install(); await early.page.goto(WEB + '/apollo-system/staff/#requests');
  await early.page.locator('.req').first().waitFor();
  const had = await early.page.locator('.req').count();
  await rpc(S.tal, 'request_enrollment', { p_cohort: cohort, p_answers: { team: 'גמא', rank: 'סמל', age: 20 }, p_location_consent: true });
  await early.page.clock.fastForward(31000);
  await early.page.locator('.req', { hasText: 'טל שפירא' }).waitFor({ timeout: 8000 });
  ok((await early.page.locator('.req').count()) === had + 1, 'requests: a new request appears on a screen that is already open');
  await early.context.close();
  await waits[0].page.getByText('ממתינה לאישור').waitFor();
  await waits[1].page.getByRole('heading', { name: 'הבקשה שלך מחכה לאישור' }).waitFor();
  await pa.goto(WEB + '/apollo-system/staff/#requests');
  await pa.locator('.req').first().waitFor();
  ok((await pa.locator('.req').count()) === 7, 'requests: seven requests are waiting');
  ok(/7/.test(await pa.locator('.tab[href="#requests"] .n').innerText()), 'requests: the tab shows how many are waiting');
  await shot(pa, 'desk-01-requests');
  const approve = async (name, cmd) => {
    const card = pa.locator('.req', { hasText: name });
    if (cmd) await card.getByLabel('מפקד/ת אישי/ת').selectOption({ label: cmd });
    await card.getByRole('button', { name: 'לאשר' }).click();
    await pa.locator('.req', { hasText: name }).waitFor({ state: 'detached' });
  };
  await approve('דנה לוי', 'רון אברהם'); await approve('יואב כהן', 'רון אברהם'); await approve('נועה מזרחי', 'רון אברהם');
  await approve('עומר פרץ', 'שירה דהן'); await approve('מאיה ביטון', 'שירה דהן'); await approve('איתי אזולאי');
  for (const w of waits) await w.page.clock.fastForward(25000);
  await waits[1].page.clock.fastForward(5000);
  await waits[0].page.getByText('הבקשה אושרה, ומערכת הקורס פתוחה לך').waitFor({ timeout: 8000 });
  await waits[1].page.locator('#tCal').waitFor({ timeout: 8000 });
  ok(true, 'an approved request opens the course on the screens that waited for it, without loading them again');
  for (const w of waits) await w.context.close();
  const last = pa.locator('.req', { hasText: 'טל שפירא' });
  await last.getByRole('button', { name: 'לדחות' }).click();
  await pa.locator('dialog textarea').fill('המחזור מלא. נשמח לראות אותך במחזור הבא.');
  await pa.locator('dialog').getByRole('button', { name: 'לדחות' }).click();
  await unfold(pa, 'בקשות שטופלו');
  ok(/לא אושרה/.test(await txt(pa)) && /המחזור מלא/.test(await txt(pa)), 'requests: a rejected request stays in the handled list with its reason');
  ok((await pa.locator('.tab[href="#requests"] .n').count()) === 0, 'requests: the counter clears');

  /* ============ 5. trainees: check-in with a mocked location, progress in the account ============ */
  console.log('5. trainees: "אני כאן", progress');
  await pt.reload();
  await pt.getByRole('button', { name: 'אני כאן' }).waitFor();
  await fits(pt, 'check-in, 390');
  await shot(pt, 'phone-05-checkin-ready');
  await pt.getByRole('button', { name: 'אני כאן' }).click();
  await pt.locator('.ci-state.ok').waitFor();
  ok(/נוכח\/ת/.test(await pt.locator('.ci-state').innerText()), 'check-in inside the area marks the trainee present');
  await shot(pt, 'phone-06-checkin-done', true);
  const F = await open(browser, { name: 'far trainee', phone: true, geo: AWAY, session: S.yoav }), pf = F.page;
  await pf.goto(WEB + '/apollo-system/checkin/');
  await pf.getByRole('button', { name: 'אני כאן' }).click();
  await pf.getByRole('alert').filter({ hasText: 'מחוץ לאזור הבסיס' }).waitFor();
  ok((await pf.locator('.ci-state.ok').count()) === 0, 'check-in outside the area does not mark anything');
  await shot(pf, 'phone-07-checkin-outside');
  const N = await open(browser, { name: 'no-consent trainee', phone: true, geo: BASE, session: S.maya }), pn = N.page;
  await pn.goto(WEB + '/apollo-system/checkin/');
  await pn.getByRole('button', { name: /אני מסכים\/ה לבדיקת מיקום/ }).waitFor();
  ok((await pn.getByRole('button', { name: 'אני כאן' }).count()) === 0, 'without consent there is no location check');
  await N.context.close(); await F.context.close();
  await rpc(S.noa, 'check_in', { p_lat: BASE.latitude, p_lng: BASE.longitude, p_accuracy: 12 });

  /* progress: one trainee studies in the browser (sync writes it to the account), others get a summary directly */
  const today = home0.today, dayN = Math.floor(Date.now() / 86400000);
  const sum = (read, pass, t7, last) => ({ v: 1, read, topics: [pass, 16], ch: { 'apollo-01': { r: Math.min(1, read * 1.6), p: Math.min(4, pass), n: 4, q: 0.8 }, 'apollo-02': { r: Math.max(0, read * 1.2 - 0.2), p: Math.max(0, pass - 4), n: 4, q: 0.7 } }, t7, time: t7 * 3, streak: last === today ? 3 : 0, last, day: today });
  await putState(S.noa, [['campus:course:apollo:sum', sum(0.71, 9, 9200, today)], ['campus:apollo-01:exam', { score: 0.9, best: 0.9, passed: true, day: dayN - 2 }], ['campus:apollo-02:exam', { score: 0.82, best: 0.85, passed: true, day: dayN - 1 }]]);
  await putState(S.yoav, [['campus:course:apollo:sum', sum(0.34, 4, 2100, today)], ['campus:apollo-01:exam', { score: 0.55, best: 0.55, passed: false, day: dayN - 1 }]]);
  await putState(S.omer, [['campus:course:apollo:sum', sum(0.52, 6, 0, '2026-11-20')], ['campus:apollo-01:exam', { score: 0.78, best: 0.8, passed: true, day: dayN - 20 }]]);
  await pt.goto(WEB + '/apollo/01-orbital-mechanics/');
  await pt.evaluate(() => {
    localStorage.setItem('campus:apollo-01:exam', JSON.stringify({ score: 0.88, best: 0.92, passed: true, day: Math.floor(Date.now() / 86400000) }));
    localStorage.setItem('campus:course:apollo:time', JSON.stringify({ days: { [Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000)]: 1500 }, by: {} }));
    return window.CampusSync.flush();
  });
  const dana = await rpc(S.admin, 'staff_roster', { p_cohort: cohort }).then((r) => r.trainees.find((t) => t.name === 'דנה לוי'));
  ok(dana && dana.exams.length === 1 && Math.abs(dana.exams[0].best - 0.92) < 0.001, 'sync: an exam score from the browser reaches the commanders\' list');
  ok(dana && dana.summary && dana.summary.time >= 1500, 'sync: the short progress summary is written to the account');
  /* another account signs in on the same browser while the chapter page is still open in another tab: nothing the open
     page keeps in memory (here, the study time it goes on counting) may be saved under the new account */
  const secs = (t) => Object.values((t && t.days) || {}).reduce((a, b) => a + (+b || 0), 0);
  await pt.evaluate(() => window.dispatchEvent(new KeyboardEvent('keydown')));
  /* the total of all days, not today's entry: this runner's clock and the page's (Asia/Jerusalem) may be on different dates */
  await pt.waitForFunction(() => Object.values((JSON.parse(localStorage.getItem('campus:course:apollo:time') || '{}').days) || {}).reduce((a, b) => a + (+b || 0), 0) > 1500, null, { timeout: 15000 });
  const p2 = await T.context.newPage();
  await p2.goto(WEB + '/account/');
  await p2.getByRole('heading', { name: /שלום, דנה/ }).waitFor();
  await p2.evaluate(() => window.CampusAuth.signOut()).catch(() => {});   // as on a shared computer: sign out (the page reloads), then another person signs in
  await p2.getByRole('button', { name: /כניסה עם Google/ }).waitFor();
  await post('/dev/next-login', { email: 'yoav@example.com', name: 'יואב כהן' });
  await p2.getByRole('button', { name: /כניסה עם Google/ }).click();
  await p2.waitForFunction((id) => (JSON.parse(localStorage.getItem('campus-sync') || '{}')).uid === id, S.yoav.user.id, { timeout: 20000 });
  await p2.waitForTimeout(7000);                                       // at least one more tick of the chapter page in the first tab
  await pt.waitForFunction(() => !!window.CampusSync, null, { timeout: 15000 });
  await pt.evaluate(() => window.CampusSync.flush());
  await p2.evaluate(() => window.CampusSync && window.CampusSync.flush());
  const ySec = secs(await getState(S.yoav, 'campus:course:apollo:time')), dSec = secs(await getState(S.dana, 'campus:course:apollo:time'));
  ok(ySec < 300, 'sync: a chapter page left open under the previous account saves none of its study time under the new one (' + ySec + ' s)');
  ok(dSec >= 1500, 'sync: the previous account keeps its own study time');
  await p2.close();
  await T.context.close();

  /* ============ 6. the admin's screens ============ */
  console.log('6. admin: today, trainees, card, attendance, team, settings, users');
  await pa.goto(WEB + '/apollo-system/staff/#today');
  await pa.reload();                                             // the screens reuse what was read in the last 4 seconds, and the trainees above may have taken less than that
  await pa.locator('.tiles').waitFor();
  const t0 = await txt(pa);
  ok(/חניכים במחזור/.test(t0) && /נוכחים היום/.test(t0), 'today: how many came, out of how many');
  ok(/ניסו לסמן נוכחות מחוץ לאזור הבסיס/.test(t0), 'today: an attempt from outside the area is flagged');
  ok(/ניסו מבחן תרגול ועוד לא עברו/.test(t0) && /בלי מפקד\/ת/.test(t0) && /בלי אישור לבדיקת מיקום/.test(t0), 'today: exam, commander and consent are among the reasons that need a look');
  ok(/לפי מפקד\/ת אישי\/ת/.test(t0), 'today: the breakdown by commander is shown to an admin');
  await shot(pa, 'desk-02-today', true);

  await pa.goto(WEB + '/apollo-system/staff/#trainees');
  await pa.locator('.t-row').first().waitFor();
  ok((await pa.locator('.t-row').count()) === 6, 'trainees: six approved trainees');
  await pa.getByLabel('חיפוש חניך').fill('מזרחי');
  ok((await pa.locator('.t-row').count()) === 1, 'trainees: search by name');
  await pa.getByLabel('חיפוש חניך').fill('אלפא');
  ok((await pa.locator('.t-row').count()) === 0 && (await pa.getByLabel('חיפוש חניך').getAttribute('placeholder')) === 'חיפוש לפי שם או טלפון'
    && !/אלפא|בטא|גמא|סמל|סגן|טוראי/.test(await pa.locator('#view').innerText()), 'trainees: no team and no rank in the list or in the search, though the seed sent them');
  await pa.getByLabel('חיפוש חניך').fill('');
  await pa.locator('.tools').getByLabel('מפקד/ת אישי/ת').selectOption({ label: 'רון אברהם' });
  ok((await pa.locator('.t-row').count()) === 3, 'trainees: filter by commander');
  await pa.locator('.tools').getByLabel('מפקד/ת אישי/ת').selectOption('');
  await shot(pa, 'desk-03-trainees', true);

  await pa.locator('.t-row', { hasText: 'נועה מזרחי' }).click();
  await pa.getByRole('heading', { name: 'נועה מזרחי' }).waitFor();
  const card = await txt(pa);
  ok(/סימון עצמי לפי מיקום/.test(card), 'card: today\'s mark says it was a self check-in');
  ok(/מכניקה מסלולית/.test(card) && /90/.test(card), 'card: exam scores with chapter names');
  ok(/קריאה 71%/.test(card), 'card: learning progress');
  await pa.locator('.quick button', { hasText: 'לינה בבית' }).click();
  await pa.locator('dialog textarea').fill('באישור מפקדת הקורס.');
  await pa.locator('dialog').getByRole('button', { name: 'לשמור' }).click();
  await pa.locator('.note', { hasText: 'אישור לינה בבית' }).waitFor();
  await pa.locator('.quick button', { hasText: 'פטור' }).click();
  await pa.locator('dialog input.in').first().fill('');
  await pa.locator('dialog').getByRole('button', { name: 'לשמור' }).click();
  ok(await pa.locator('dialog').isVisible(), 'note dialog: stays open when the title is missing');
  await pa.locator('dialog input.in').first().fill('פטור מריצות');
  await pa.locator('dialog').getByRole('button', { name: 'לשמור' }).click();
  await pa.locator('.note', { hasText: 'פטור מריצות' }).waitFor();
  /* the days of a card begin with the course. While no opening date is set they begin on the day the marking was switched on, here today, and today alone needs no strip */
  ok((await pa.locator('.strip').count()) === 0, 'card: before the course has an opening date it does not list days that were not days of the course');
  const ago9 = new Date(Date.now() - 9 * 864e5).toLocaleDateString('sv-SE', { timeZone: 'Asia/Jerusalem' });
  await rpc(S.admin, 'admin_save_cohort', { p_id: cohort, p: { starts_on: ago9 } });
  await pa.reload(); await pa.locator('.strip button').first().waitFor();
  const weeks = await pa.locator('.strip .wk-g').evaluateAll((g) => g.map((x) => [...x.children].map((b) => ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'].findIndex((d) => b.title.startsWith('יום ' + d)))));
  ok(weeks.flat().length === 10 && weeks.every((w, i) => w.every((d, j) => d >= 0 && (!j || d === w[j - 1] + 1)) && (!i || w[0] === 0)), 'card: from the opening date on every day is listed, each week a group of its own: ' + JSON.stringify(weeks));
  await pa.locator('.strip button').first().click();
  await pa.locator('dialog select').selectOption('late');
  await pa.locator('dialog').getByRole('button', { name: 'לשמור' }).click();
  await pa.getByText('הנוכחות עודכנה.').waitFor();
  const said = await pa.evaluate(() => [...document.querySelectorAll('.strip button')].map((b) => [b.querySelector('.m').textContent, b.getAttribute('aria-label').split(': ')[1]]));
  ok(said.some(([l]) => l === 'א') && said.every(([l, w]) => ({ נ: 'נוכח/ת', א: 'איחור', ח: 'חיסור', מ: 'מוצדק', '·': 'בלי סימון' })[l] === w), 'card: a day says its state in a letter, not only in a colour: ' + said.map((x) => x[0]).join(' '));
  const ago = await pa.evaluate(() => { const day = (ts) => new Date(ts).toLocaleDateString('en-CA', { timeZone: 'Asia/Jerusalem' }), now = Date.now(); let ts = now; while (day(ts) === day(now)) ts -= 6e5; return [App.ago(now), App.ago(ts), App.ago(ts - 864e5)]; });
  ok(ago.join() === 'היום,אתמול,לפני יומיים', 'how long ago is said by the calendar: what was sent last night was sent yesterday, also early in the morning: ' + ago.join());
  await shot(pa, 'desk-04-trainee-card', true);
  await rpc(S.admin, 'admin_save_cohort', { p_id: cohort, p: { starts_on: '' } });
  await pa.getByRole('button', { name: 'לפתוח את עמוד ההתקדמות המלא' }).click();
  await pa.locator('.view-banner').waitFor();
  ok(/נועה מזרחי/.test(await pa.locator('.view-banner').innerText()), 'full progress: opens the trainee\'s progress page, read only');
  ok(await pa.evaluate(() => !Object.keys(localStorage).some((k) => k.indexOf('campus:') === 0)), 'full progress: nothing of the trainee is written into the commander\'s browser');
  await shot(pa, 'desk-05-progress-view');
  await pa.locator('.view-banner a').click();
  await pa.getByRole('heading', { name: 'נועה מזרחי' }).waitFor();

  await pa.goto(WEB + '/apollo-system/staff/#attendance');
  await pa.reload();
  await pa.locator('.a-row').first().waitFor();
  ok((await pa.locator('table.wk thead th').count()) === 4 && (await pa.locator('.days .d').count()) === 2, 'attendance: with no opening date only two days are listed: today, on which the marking was switched on, and the day that was marked');
  const row = pa.locator('.a-row', { hasText: 'מאיה ביטון' });
  await row.getByRole('button', { name: 'מוצדק' }).click();
  await pa.locator('.a-row', { hasText: 'מאיה ביטון' }).locator('button.excused[aria-pressed=true]').waitFor();
  ok(/ניסיון אחד מחוץ לאזור/.test(await pa.locator('.a-row', { hasText: 'יואב כהן' }).innerText()), 'attendance: the outside attempt is shown on the day list');
  ok(/אישור לינה בבית/.test(await pa.locator('.a-row', { hasText: 'נועה מזרחי' }).innerText()), 'attendance: a permit that holds today is shown next to the name');
  await pa.getByRole('button', { name: /^לסמן חיסור ל/ }).click();
  await pa.locator('dialog').getByRole('button', { name: 'לסמן' }).click();
  await pa.getByText('בלי סימון: 0').waitFor();
  ok((await pa.locator('table.wk tbody tr').count()) === 6, 'attendance: the two-week table lists every trainee');
  const [dl] = await Promise.all([pa.waitForEvent('download'), pa.getByRole('button', { name: 'להוריד כקובץ לאקסל' }).click()]);
  ok(/apollo-attendance-.*\.csv/.test(dl.suggestedFilename()), 'attendance: the table downloads as a file');
  await shot(pa, 'desk-06-attendance', true);

  await pa.goto(WEB + '/apollo-system/staff/#team');
  await pa.getByRole('heading', { name: 'סגל המחזור' }).waitFor();
  const ron = await pa.locator('.u-row', { hasText: 'רון אברהם' }).innerText();
  ok(/מפקד\/ת אישי\/ת/.test(ron) && /3 חניכים/.test(ron), 'team: staff who signed in are listed with their trainees', ron.replace(/\s+/g, ' '));
  await shot(pa, 'desk-07-team', true);
  await pa.goto(WEB + '/apollo-system/staff/#settings');
  await pa.getByRole('heading', { name: 'טופס הבקשה לקורס' }).waitFor();
  const fe = pa.locator('section', { has: pa.getByRole('heading', { name: 'טופס הבקשה לקורס' }) });
  await fe.getByRole('button', { name: '+ שדה' }).click();
  await fe.locator('.fe-row').last().getByLabel('שם השדה').fill('מספר אישי של הרכב');
  await fe.getByRole('button', { name: 'לשמור את הטופס' }).click();
  await pa.getByText('הטופס נשמר.').waitFor();
  const feNow = (await rpc(S.dana, 'me')).forms.enroll;
  ok(feNow.length === 1 && feNow[0].label === 'מספר אישי של הרכב', 'settings: a field added to the request form reaches the trainees\' form');
  await fe.locator('.fe-row').last().getByRole('button', { name: /הסרה|להסיר/ }).click();
  await fe.getByRole('button', { name: 'לשמור את הטופס' }).click();
  await pa.getByText('הטופס נשמר.').waitFor();
  let feLeft = 1;
  for (let i = 0; i < 40 && feLeft; i++) { feLeft = (await rpc(S.dana, 'me')).forms.enroll.length; if (feLeft) await pa.waitForTimeout(150); }
  ok(feLeft === 0, 'settings: with the field removed, the request asks only for the role again');
  await shot(pa, 'desk-08-settings', true);
  await pa.goto(WEB + '/apollo-system/staff/#users');
  await pa.locator('.u-row').first().waitFor();
  ok((await pa.locator('.u-row').count()) === 11, 'users: everyone who signed in is listed');
  ok((await pa.locator('.u-row', { hasText: '(אני)' }).locator('.u-acts').count()) === 0, 'users: no actions on yourself');
  { /* what is done rarely waits behind one word at the end of the row */
    const one = pa.locator('.u-row', { hasText: 'מזרחי' }), more = one.getByRole('button', { name: /^עוד פעולות/ }), shut = await one.locator('.u-acts').isVisible();
    await more.click();
    ok(!shut && (await more.getAttribute('aria-expanded')) === 'true' && (await one.locator('.u-acts').getByRole('button', { name: 'לחסום' }).isVisible()), 'users: blocking and full access open under the row');
    await more.click();
    ok(!(await one.locator('.u-acts').isVisible()), 'users: and the same word closes them');
  }
  await shot(pa, 'desk-09-users', true);

  /* ============ 7. a personal commander, on a phone ============ */
  console.log('7. personal commander, on a phone');
  const Cm = await open(browser, { name: 'commander', phone: true, session: S.cmdA }), pc = Cm.page;
  await pc.goto(WEB + '/apollo-system/staff/');
  await pc.locator('.tiles').waitFor();
  ok(/החניכים שלי/.test(await txt(pc)) && !/בקשות ממתינות/.test(await txt(pc)), 'commander: sees "my trainees", not the requests');
  ok((await pc.locator('.tab').allInnerTexts()).join() === 'היום,חניכים,נוכחות,סטטיסטיקת הקורס', 'commander: only today, trainees and attendance, and the way to the course statistics');
  await fits(pc, 'staff today, 390');
  await shot(pc, 'phone-08-cmd-today', true);
  await pc.goto(WEB + '/apollo-system/staff/#trainees');
  await pc.locator('.t-row').first().waitFor();
  ok((await pc.locator('.t-row').count()) === 3, 'commander: the list holds only the three attached trainees');
  await fits(pc, 'staff trainees, 390');
  await pc.locator('.t-row', { hasText: 'יואב כהן' }).click();
  await pc.getByRole('heading', { name: 'יואב כהן' }).waitFor();
  ok(!/הסרה מהקורס/.test(await txt(pc)) && (await pc.locator('.pnl select').count()) === 0, 'commander: cannot reassign or remove');
  ok(/ניסיונות סימון מחוץ לאזור הבסיס/.test(await txt(pc)), 'commander: sees that there was an attempt from outside, with no location');
  await pc.locator('.seg button.present').click();
  await pc.locator('.seg button.present[aria-pressed=true]').waitFor();
  await fits(pc, 'staff trainee card, 390');
  await shot(pc, 'phone-09-cmd-card', true);
  await pc.goto(WEB + '/apollo-system/staff/#attendance');
  await pc.locator('.a-row').first().waitFor();
  ok((await pc.locator('.a-row').count()) === 3, 'commander: attendance shows only own trainees');
  await fits(pc, 'staff attendance, 390');
  await shot(pc, 'phone-10-cmd-attendance', true);
  const omer = await rpc(S.admin, 'staff_roster', { p_cohort: cohort }).then((r) => r.trainees.find((t) => t.name === 'עומר פרץ'));
  await pc.goto(WEB + '/apollo-system/staff/#t/' + omer.enrollment_id);
  await pc.getByText('הכרטיס הזה לא פתוח לך').waitFor();
  ok(!/לנסות שוב/.test(await txt(pc)) && !/עומר פרץ/.test(await txt(pc)) && /#trainees$/.test(await pc.locator('#view a.back').getAttribute('href')), 'commander: a direct link to someone else\'s trainee is refused by the database; the screen says why and leads to the list');
  await pc.goto(WEB + '/apollo-system/staff/#settings');
  await pc.locator('.tiles').waitFor();
  ok(true, 'commander: the settings address falls back to today');
  await pc.setViewportSize({ width: 320, height: 640 });
  for (const hsh of ['#today', '#trainees', '#attendance']) { await pc.goto(WEB + '/apollo-system/staff/' + hsh); await pc.locator('#view > *').first().waitFor(); await pc.waitForTimeout(250); await fits(pc, 'staff ' + hsh + ', 320'); }
  await Cm.context.close();

  /* ============ 8. senior staff on a phone, and the narrow widths of the admin screens ============ */
  console.log('8. senior staff, narrow screens');
  const L = await open(browser, { name: 'lead', phone: true, session: S.lead }), pl = L.page;
  await pl.goto(WEB + '/apollo-system/staff/');
  await pl.locator('.tiles').waitFor();
  ok((await pl.locator('.tab').count()) === 6 && /סטטיסטיקת הקורס/.test(await pl.locator('.tab').last().innerText()), 'senior staff: today, trainees, attendance, requests, team, and the way to the course statistics');
  await pl.goto(WEB + '/apollo-system/staff/#team');
  await pl.getByRole('heading', { name: 'סגל המחזור' }).waitFor();
  ok((await pl.getByRole('heading', { name: 'הוספת איש/אשת סגל' }).count()) === 0, 'senior staff: sees the team but cannot change it');
  await fits(pl, 'staff team, 390');
  await L.context.close();
  const An = await open(browser, { name: 'admin phone', phone: true, session: S.admin }), pn2 = An.page;
  for (const hsh of ['#requests', '#settings', '#users', '#team']) { await pn2.goto(WEB + '/apollo-system/staff/' + hsh); await pn2.locator('#view .pnl, #view .rows').first().waitFor(); await pn2.waitForTimeout(250); await fits(pn2, 'admin ' + hsh + ', 390'); }
  await shot(pn2, 'phone-11-admin-settings', true);
  await pn2.setViewportSize({ width: 320, height: 640 });
  for (const hsh of ['#requests', '#settings', '#users']) { await pn2.goto(WEB + '/apollo-system/staff/' + hsh); await pn2.locator('#view .pnl, #view .rows').first().waitFor(); await pn2.waitForTimeout(250); await fits(pn2, 'admin ' + hsh + ', 320'); }
  for (const p of ['/account/', '/apollo-system/checkin/', '/apollo-system/', '/']) { await pn2.goto(WEB + p); await pn2.waitForTimeout(700); await fits(pn2, p + ', 320'); }
  await An.context.close();

  /* ============ 9. the entries on the two home pages, the schedule gate, sign-out ============ */
  console.log('9. home pages, sign-out');
  const H = await open(browser, { name: 'home', phone: true, session: S.noa }), ph = H.page;
  await ph.goto(WEB + '/account/');
  await ph.getByRole('heading', { name: /שלום, נועה/ }).waitFor();
  ok(/המפקד\/ת האישי\/ת שלך: רון אברהם/.test(await txt(ph)), 'account: an approved trainee sees who the personal commander is');
  /* an approved trainee learns Apollo in the course system only (the user, 2026-12-20) */
  { const r = await myRow(ph);
    ok(/maslul\/#\/sys$/.test(r.href) && /מערכת אפולו/.test(r.text) && /המערכת של הקורס שלך: לוח הזמנים, הנוכחות והתרגול של הקורס/.test(r.text), 'account: for an approved trainee the first row of "הקורסים" is the course system');
    ok((await ph.locator('a[href*="#/course/"]').count()) === 0 && !/הקורסים הדיגיטליים/.test(r.text), 'account: an approved trainee has no link to the digital copy of the course'); }
  await shot(ph, 'phone-12-account-approved', true);
  await ph.goto(WEB + '/apollo-system/');
  await ph.waitForTimeout(3000);            // the first visit on a new device reloads once, after progress arrives from the account
  await ph.waitForFunction(() => /נועה/.test((document.getElementById('gate-account-t') || {}).textContent || ''));
  ok(await ph.locator('#gate-checkin').isVisible(), 'course home: the attendance entry is there');
  ok(await ph.evaluate(() => !!localStorage.getItem('campus:apollo-01:exam')), 'a new device receives the progress that is kept in the account');
  await fits(ph, 'course home, 390');
  await shot(ph, 'phone-13-course-home');
  await ph.goto(WEB + '/');                 // the main address: the new campus, with the account of the person who signed in
  await ph.waitForFunction(() => { const e = document.querySelector('#bar [data-who]'); return location.pathname === '/maslul/' && e && /החשבון של נועה/.test(e.getAttribute('aria-label') || ''); });
  ok(true, 'the main address opens the new campus, signed in');
  await ph.locator('#lead .btn[href="#/sys"]').waitFor();
  ok((await ph.locator('.crs[data-course="apollo"], .crs[data-course="sys"]').count()) === 0 && (await ph.locator('#lead .btn').getAttribute('href')) === '#/sys' && (await ph.locator('#main a[href="#/course/apollo"], #main a[href^="#/lesson/ap"]').count()) === 0,
    'campus home, an approved trainee: its button leads to the course system, and Apollo is no window of the campus');
  await ph.evaluate(() => { location.hash = '#/course/apollo'; });
  await ph.waitForFunction(() => location.hash === '#/sys/course');
  ok(true, 'campus, an approved trainee: the address of the digital course opens the map of the course in its system');
  await ph.evaluate(() => { location.hash = '#/'; });
  await ph.locator('#lead .btn[href="#/sys"]').waitFor();
  await fits(ph, 'campus home, 390');
  await shot(ph, 'phone-14-campus-home');
  await ph.goto(WEB + '/account/');
  await ph.getByRole('heading', { name: /שלום, נועה/ }).waitFor();
  await ph.evaluate(() => sessionStorage.setItem('e2e-out', '1'));
  await ph.getByRole('button', { name: 'יציאה מהחשבון' }).click();
  await ph.getByRole('button', { name: /כניסה עם Google/ }).waitFor();
  ok(await ph.evaluate((k) => !localStorage.getItem(k) && !localStorage.getItem('campus-acct'), TOKEN_KEY), 'sign-out: the browser forgets the sign-in');
  await H.context.close();

  /* ============ 10. a request with a role: a commander, a lecturer, a trainee who picked the wrong role ============ */
  console.log('10. requests with a role');
  for (const [k, email, name, phone] of [['roni', 'roni@example.com', 'רוני גולן', '0500000031'], ['eli', 'eli@example.com', 'אלי נחום', '0500000032'], ['gil', 'gil@example.com', 'גיל רמון', '0500000033']]) {
    S[k] = await session(email, name);
    await rpc(S[k], 'register', { p_full_name: name, p_phone: phone, p_org: {}, p_accept: true });
  }
  const Rq = await open(browser, { name: 'role request', phone: true, session: S.roni }), pr = Rq.page;
  await pr.goto(WEB + '/account/');
  await pr.getByRole('button', { name: 'בקשת הצטרפות לקורס אפולו הפרונטלי' }).click();
  ok(await pr.locator('#join input[name=join-role][value=trainee]').isChecked(), 'request form: trainee is the default role');
  ok(await pr.locator('#join .f-check').isVisible(), 'request form: a trainee is asked about the location check');
  await pr.locator('#join .role-o', { hasText: 'מפקד/ת אישי/ת של חניכים' }).click();
  ok(!(await pr.locator('#join .f-check').isVisible()), 'request as a commander: no location consent');
  ok(await pr.getByText('בקשה להצטרף לסגל מאשרים מנהלי הקורס').isVisible(), 'request as a commander: says who approves it');
  await fits(pr, 'join form with roles, 390');
  await shot(pr, 'phone-15-join-role', true);
  await pr.getByRole('button', { name: 'לשלוח בקשה' }).click();
  await pr.getByText(/בקשה להצטרף לסגל הקורס בתפקיד מפקד\/ת/).waitFor();
  ok(true, 'request as a commander: sent without the trainee fields');
  await rpc(S.eli, 'request_enrollment', { p_cohort: cohort, p_answers: { team: 'אלפא', rank: 'סמל', age: 19 }, p_location_consent: true, p_role: 'commander' });
  await rpc(S.gil, 'request_enrollment', { p_cohort: cohort, p_answers: {}, p_location_consent: false, p_role: 'lecturer' });

  const L2 = await open(browser, { name: 'lead requests', session: S.lead }), pl2 = L2.page;
  await pl2.goto(WEB + '/apollo-system/staff/#requests');
  await pl2.locator('.req', { hasText: 'רוני גולן' }).waitFor();
  ok((await pl2.locator('.req', { hasText: 'רוני גולן' }).getByRole('button', { name: /^לאשר/ }).count()) === 0, 'senior staff: no approve button on a request to join the staff');
  await shot(pl2, 'desk-09-lead-role-requests');
  await pl2.locator('.req', { hasText: 'אלי נחום' }).getByLabel('התפקיד המבוקש').selectOption('trainee');
  await pl2.getByText('התפקיד עודכן').waitFor();
  await pl2.locator('.req', { hasText: 'אלי נחום' }).getByRole('button', { name: 'לאשר', exact: true }).click();
  await pl2.locator('.req', { hasText: 'אלי נחום' }).waitFor({ state: 'detached' });
  ok((await rpc(S.admin, 'staff_roster', { p_cohort: cohort })).trainees.some((t) => t.name === 'אלי נחום'), 'senior staff: fixes a wrong role to trainee and approves');
  await L2.context.close();

  await pa.goto(WEB + '/apollo-system/staff/#requests');
  await pa.locator('.req', { hasText: 'רוני גולן' }).waitFor();
  await shot(pa, 'desk-10-admin-role-requests');
  await pa.locator('.req', { hasText: 'רוני גולן' }).getByRole('button', { name: 'לאשר כמפקד/ת' }).click();
  await pa.locator('dialog').getByRole('button', { name: 'לצרף לסגל' }).click();
  await pa.locator('.req', { hasText: 'רוני גולן' }).waitFor({ state: 'detached' });
  await unfold(pa, 'בקשות שטופלו');
  ok(/צורף\/ה לסגל, מפקד\/ת אישי\/ת/.test(await txt(pa)), 'admin: approves a commander; the handled list says the person joined the staff');
  await pa.locator('.req', { hasText: 'גיל רמון' }).getByRole('button', { name: 'לאשר כמרצה' }).click();
  await pa.locator('dialog').getByRole('button', { name: 'לצרף לסגל' }).click();
  await pa.locator('.req', { hasText: 'גיל רמון' }).waitFor({ state: 'detached' });
  await pa.goto(WEB + '/apollo-system/staff/#team');
  await pa.getByRole('heading', { name: 'סגל המחזור' }).waitFor();
  ok((await pa.locator('.u-row', { hasText: 'גיל רמון' }).locator('select').inputValue()) === 'lecturer', 'team: the lecturer is on the staff list');

  await pr.reload();
  await pr.getByText(/בסגל הקורס בתפקיד מפקד\/ת אישי\/ת/).waitFor();
  ok(/סגל וניהול/.test(await txt(pr)), 'a commander approved from a request gets the staff area in the account');
  await shot(pr, 'phone-16-account-staff', true);
  await Rq.context.close();
  const G = await open(browser, { name: 'lecturer', phone: true, session: S.gil }), pg = G.page;
  await pg.goto(WEB + '/account/');
  await pg.getByText(/בסגל הקורס בתפקיד מרצה/).waitFor();
  ok(!/סגל וניהול/.test(await txt(pg)) && (await pg.getByRole('link', { name: 'לוח הזמנים' }).count()) === 1, 'lecturer: the schedule, and no commanders\' system in the account');
  await fits(pg, 'account of a lecturer, 390');
  await pg.goto(WEB + '/apollo-system/staff/');
  await pg.getByText('בתור מרצה יש לך את לוח הזמנים').waitFor();
  ok((await pg.locator('.tiles').count()) === 0, 'lecturer: the commanders\' system stays closed');
  await G.context.close();

  /* ============ 11. the account button: every page offers the areas of the signed-in account ============ */
  console.log('11. account menu on every page, by role');
  const rowsOf = async (page) => {
    await page.locator('#campus-acct').click();
    await page.locator('#campus-acct-menu.on').waitFor();
    return page.locator('#campus-acct-menu .ca-row').allInnerTexts();
  };
  const has = (rows, list) => list.every((t) => rows.includes(t)), lacks = (rows, list) => list.every((t) => !rows.includes(t));
  /* an admin on a chapter: a page that never asks who is signed in, so the menu is drawn from the note the browser keeps */
  const M1 = await open(browser, { name: 'menu admin', session: S.admin }), pm = M1.page;
  await pm.goto(WEB + '/apollo/01-orbital-mechanics/');
  await pm.waitForTimeout(3500);             // the first visit on a new device reloads once, after progress arrives from the account
  await pm.locator('#campus-acct.ca-staff').waitFor();
  let rows = await rowsOf(pm);
  ok(has(rows, ['מערכת המפקדים', 'בקשות הצטרפות', 'סגל והרשאות', 'משתמשים', 'לוח בקרה', 'חומרי הקורס', 'לוח הזמנים', 'החשבון שלי', 'יציאה מהחשבון']), 'menu, admin on a chapter: every management area, the course and the account');
  ok(/יהלי/.test(await pm.locator('#campus-acct-menu .ca-head').innerText()) && /מנהל/.test(await pm.locator('#campus-acct-menu .ca-role').innerText()), 'menu: says who is signed in and in what role');
  await shot(pm, 'desk-11-menu-admin-chapter');
  await pm.keyboard.press('Escape');
  ok((await pm.locator('#campus-acct-menu.on').count()) === 0 && await pm.evaluate(() => !!document.activeElement && document.activeElement.id === 'campus-acct'), 'menu: Escape closes it and returns to the button');
  await pm.locator('#campus-acct').click();
  await pm.locator('#campus-acct-menu').getByRole('link', { name: 'סגל והרשאות' }).click();
  await pm.getByRole('heading', { name: 'סגל המחזור' }).waitFor();
  ok(/staff\/(index\.html)?#team$/.test(pm.url()), 'menu: an admin goes from a chapter straight to staff and permissions');
  rows = await rowsOf(pm);
  ok(await pm.locator('#campus-acct-menu .ca-row[aria-current=page]').innerText() === 'סגל והרשאות', 'menu: the open screen is marked');
  await pm.keyboard.press('Escape');
  await pm.goto(WEB + '/apollo-system/');
  await pm.locator('#gate-staff').waitFor();
  ok(await pm.locator('#gate-perm').isVisible() && !(await pm.locator('#gate-staff-link').isVisible()) && (await pm.locator('#campus-acct-s.ca-staff').count()) === 1, 'course home, admin: the commanders\' system and permissions come first, and the account button is there');
  await shot(pm, 'desk-12-course-home-admin');
  await M1.context.close();

  const M2 = await open(browser, { name: 'menu commander', phone: true, session: S.cmdA }), pc2 = M2.page;
  await pc2.goto(WEB + '/apollo/');
  await pc2.waitForTimeout(3500);
  await pc2.locator('#campus-acct.ca-staff').waitFor();
  rows = await rowsOf(pc2);
  ok(has(rows, ['מערכת המפקדים', 'סטטיסטיקת הקורס', 'לוח הזמנים']) && lacks(rows, ['בקשות הצטרפות', 'סגל והרשאות', 'סגל המחזור', 'משתמשים', 'לוח בקרה']), 'menu, personal commander: the commanders\' system, and nothing a commander cannot open');
  await fits(pc2, 'course page with the menu open, 390');
  await pc2.waitForTimeout(500);
  await shot(pc2, 'phone-17-menu-commander');
  await M2.context.close();

  const M3 = await open(browser, { name: 'menu lead', session: S.lead }), pl3 = M3.page;
  await pl3.goto(WEB + '/apollo/practice/');
  await pl3.waitForTimeout(3500);
  await pl3.locator('#campus-acct.ca-staff').waitFor();
  rows = await rowsOf(pl3);
  ok(has(rows, ['מערכת המפקדים', 'בקשות הצטרפות', 'סגל המחזור', 'סטטיסטיקת הקורס']) && lacks(rows, ['משתמשים', 'לוח בקרה']), 'menu, senior staff: requests and the cohort staff, without the admin screens');
  await M3.context.close();

  const M4 = await open(browser, { name: 'menu trainee', phone: true, session: S.noa }), pt4 = M4.page;
  await pt4.goto(WEB + '/apollo/me/');
  await pt4.waitForTimeout(3500);
  await pt4.locator('#campus-acct').waitFor();
  rows = await rowsOf(pt4);
  ok(has(rows, ['חומרי הקורס', 'לוח הזמנים', 'נוכחות', 'החשבון שלי']) && lacks(rows, ['מערכת המפקדים', 'סטטיסטיקת הקורס', 'לוח בקרה']) && (await pt4.locator('#campus-acct.ca-staff').count()) === 0, 'menu, trainee: the course, the schedule and the attendance check; no management');
  await pt4.keyboard.press('Escape');
  await pt4.goto(WEB + '/apollo-system/');
  await pt4.waitForFunction(() => /נועה/.test((document.getElementById('gate-account-t') || {}).textContent || ''));
  ok(!(await pt4.locator('#gate-staff').isVisible()) && !(await pt4.locator('#gate-perm').isVisible()), 'course home, trainee: no staff entries');
  await M4.context.close();

  const M5 = await open(browser, { name: 'menu lecturer', session: S.gil }), pg2 = M5.page;
  await pg2.goto(WEB + '/apollo/');
  await pg2.waitForTimeout(3500);
  await pg2.locator('#campus-acct').waitFor();
  rows = await rowsOf(pg2);
  ok(has(rows, ['חומרי הקורס', 'לוח הזמנים']) && lacks(rows, ['מערכת המפקדים', 'סטטיסטיקת הקורס']) && /מרצה/.test(await pg2.locator('#campus-acct-menu .ca-role').innerText()), 'menu, lecturer: the schedule, and no commanders\' system');
  await M5.context.close();

  /* a permission given while the person is studying reaches the menu without a visit to the account page */
  S.zvi = await session('zvi@example.com', 'צבי לוי');
  await rpc(S.zvi, 'register', { p_full_name: 'צבי לוי', p_phone: '0500000041', p_org: {}, p_accept: true });
  const M6 = await open(browser, { name: 'menu refresh', session: S.zvi }), pz = M6.page;
  await pz.goto(WEB + '/apollo/');
  await pz.waitForTimeout(3500);
  await pz.locator('button#campus-acct').waitFor();
  await pz.waitForFunction(() => /צבי/.test(localStorage.getItem('campus-acct') || ''));
  ok((await pz.locator('#campus-acct.ca-staff').count()) === 0 && lacks(await rowsOf(pz), ['מערכת המפקדים', 'לוח הזמנים']), 'menu, registered only: the course material and the account');
  await rpc(S.admin, 'admin_set_staff', { p_cohort: cohort, p_email: 'zvi@example.com', p_role: 'commander' });
  await pz.evaluate(() => { const h = JSON.parse(localStorage.getItem('campus-acct')); h.at = Date.now() - 6 * 60 * 1000; localStorage.setItem('campus-acct', JSON.stringify(h)); });
  await pz.goto(WEB + '/apollo/02-orbital-elements/');
  await pz.locator('#campus-acct.ca-staff').waitFor();
  ok(has(await rowsOf(pz), ['מערכת המפקדים']), 'a permission given meanwhile shows up in the menu on a chapter page');
  await M6.context.close();

  /* a visitor: a plain link to the sign-in, and not one call to the backend for it */
  const V = await open(browser, { name: 'menu visitor' }), pv = V.page;
  let calls = 0;
  pv.on('request', (r) => { if (r.url().startsWith(SB)) calls++; });
  await pv.goto(WEB + '/apollo/01-orbital-mechanics/');
  await pv.locator('a#campus-acct').waitFor();
  await pv.waitForTimeout(1500);
  ok(/account\/index\.html$/.test(await pv.locator('a#campus-acct').getAttribute('href')) && calls === 0, 'a visitor gets a link to the sign-in, and the button costs no call to the backend');
  await V.context.close();

  /* ============ 12. the same system inside the new screens (the switch on) ============ */
  console.log('12. the commanders\' system in the new screens');
  const NEW = { 'campus-ui': 'new' }, B12 = '#/sys/staff/';
  const named = (page, q) => page.locator(q).evaluate((a) => { const c = a.cloneNode(true); c.querySelectorAll('.badge').forEach((b) => b.remove()); return c.textContent.trim(); });      /* the name of a place, without the number of what waits there */
  const redAt = async (page) => +(await page.locator('#bar .nav-i[href="#/sys/staff/today"] .badge').allTextContents()).join() || 0;
  const Nw = await open(browser, { name: 'new admin', store: NEW, session: S.admin }), pw = Nw.page, away = [];
  pw.on('request', (r) => { const u = r.url(); if (!u.startsWith(WEB) && !u.startsWith(SB) && !u.startsWith('data:') && !u.startsWith('blob:')) away.push(u); });
  await pw.goto(WEB + '/maslul/' + B12 + 'trainees');
  await pw.locator('.stf .t-row').first().waitFor();
  ok(true, 'new: a screen of the commanders\' system opens at its address in the new screens');
  ok(await named(pw, '#bar .nav-i[aria-current="page"]') === 'מערכת המפקדים', 'new: the places of the system, with the commanders\' system marked');
  const nT = (await rpc(S.admin, 'staff_roster', { p_cohort: cohort })).trainees.length;
  ok(nT >= 6 && (await pw.locator('.stf .t-row').count()) === nT, 'new: every approved trainee of the cohort, as the database lists them');
  const hrefs = await pw.locator('.stf .tabs .tab').evaluateAll((l) => l.map((a) => a.getAttribute('href')));
  ok(hrefs.slice(0, -1).every((x) => x.startsWith(B12)) && hrefs.length === 8 && hrefs[hrefs.length - 1] === '#/sys/admin', 'new: all seven screens of an admin live under #/sys/staff/, and the dashboard is in the same screens (#/sys/admin)', hrefs.join(' '));
  await pw.getByLabel('חיפוש חניך').fill('ביטון');
  ok((await pw.locator('.stf .t-row').count()) === 1, 'new: the search works here too');
  await pw.getByLabel('חיפוש חניך').fill('');
  await pw.locator('.stf .t-row', { hasText: 'נועה מזרחי' }).click();
  await pw.getByRole('heading', { name: 'נועה מזרחי' }).waitFor();
  ok(/^#\/sys\/staff\/t\/[0-9a-f-]{36}$/.test(await pw.evaluate(() => location.hash)), 'new: a trainee\'s card has an address of its own');
  ok(/קריאה 71%/.test(await pw.locator('#stf').innerText()) && /מכניקה מסלולית/.test(await pw.locator('#stf').innerText()), 'new: the card shows the exams and the learning');
  /* the full progress of the trainee: the personal area of the new screens, read only (it was the page /apollo/me/?view=1) */
  await pw.locator('.stf .btn', { hasText: 'לפתוח את עמוד ההתקדמות המלא' }).click();
  await pw.waitForURL(/#\/sys\/me\/view$/);
  await pw.locator('.mp.sys.lit .mp-more').waitFor();
  ok(/ההתקדמות של נועה מזרחי/.test(await pw.locator('.mp-c').innerText()) && /לצפייה בלבד/.test(await pw.locator('.mp-who').innerText()) && (await pw.locator('.mp-n, [data-me="save"]').count()) === 0, 'new: the full progress of a trainee opens in the new screens, read only');
  ok(/\/maslul\/#\/sys\/staff\/t\/[0-9a-f-]{36}$/.test(await pw.locator('.mp-say > .back').getAttribute('href')), 'new: its way back leads to the trainee\'s card');
  ok(await named(pw, '#bar .nav-i[aria-current="page"]') === 'מערכת המפקדים', 'new: there, the navigation still marks the commanders\' system');
  await pw.goBack();
  await pw.getByRole('heading', { name: 'נועה מזרחי' }).waitFor();
  const noaE = await rpc(S.admin, 'staff_roster', { p_cohort: cohort }).then((r) => r.trainees.find((t) => t.name === 'נועה מזרחי'));
  const before = noaE.today && noaE.today.status;
  await pw.locator('.stf .a-row .seg button.late').click();
  await pw.locator('.stf .a-row .seg button.late[aria-pressed=true]').waitFor();
  await pw.waitForTimeout(600);
  ok((await rpc(S.admin, 'staff_trainee', { p_enrollment: noaE.enrollment_id })).today.status === 'late', 'new: a mark pressed in the new screens is saved in the database');
  await pw.locator('.stf .a-row .seg button.' + (before || 'late')).click();
  await pw.waitForTimeout(800);
  await pw.locator('.stf .quick button', { hasText: 'הערה' }).click();
  await pw.locator('dialog.dlg').waitFor();
  ok(await pw.locator('dialog.dlg').evaluate((d) => getComputedStyle(d).fontFamily.split(',')[0].replace(/["']/g, '').trim() === 'Rubik'), 'new: the dialog is in the type of the new screens');
  await pw.locator('dialog.dlg').getByLabel('כותרת').fill('שיחת אמצע קורס');
  await pw.locator('dialog.dlg').getByRole('button', { name: 'לשמור' }).click();
  await pw.locator('.stf .note', { hasText: 'שיחת אמצע קורס' }).waitFor();
  ok(/נשמר/.test(await pw.locator('#toast').innerText()), 'new: a note is added, and the message says so');
  await pw.goBack();
  await pw.locator('.stf .t-row').first().waitFor();
  ok(/\/trainees$/.test(pw.url()), 'new: back returns to the list');
  /* and the list stands where it was left, with its search, from the first frame: it is not read again first. By the button of the browser, and by the card's own way back */
  await pw.setViewportSize({ width: 1280, height: 420 });
  for (const by of ['the button', 'its own link']) {
    await pw.getByLabel('חיפוש חניך').fill('י'); await pw.evaluate(() => window.scrollTo(0, 260));
    const stood = () => { const q = document.querySelector('.stf input[type="search"], .stf .srch input'), rows = document.querySelectorAll('.stf .t-row').length; return [Math.round(scrollY), q ? q.value : '', rows, document.querySelectorAll('.stf .app-load').length].join(); };
    const left = await pw.evaluate(stood);
    await pw.evaluate(() => document.querySelector('.stf .t-row').click()); await pw.locator('.stf .a-row .seg').first().waitFor();
    const card = await pw.evaluate(() => scrollY), steps = await pw.evaluate(() => history.length);
    const back = await pw.evaluate(async ([stood, by]) => {
      const read = new Function('return (' + stood + ')()'), seen = new Promise((done) => addEventListener('hashchange', () => requestAnimationFrame(() => { const o = new ResizeObserver(() => { o.disconnect(); done(read()); }); o.observe(document.body); }), { once: true }));      /* what is painted first after the step */
      if (by === 'the button') history.back(); else document.querySelector('.stf .back').click();
      return seen;
    }, [stood.toString(), by]);
    ok(+left.split(',')[0] > 100 && card === 0 && back === left && await pw.evaluate(() => history.length) === steps, 'new: back from a card by ' + by + ', the list stands where it was left, with its search, and nothing is loaded first (' + [left, card, back].join(' | ') + ')');
  }
  await pw.getByLabel('חיפוש חניך').fill(''); await pw.setViewportSize({ width: 1280, height: 900 });
  /* another tab of the same browser writes progress: the open system is not drawn again */
  await pw.evaluate(() => document.getElementById('stf').setAttribute('data-e2e', '1'));
  const other = await Nw.context.newPage();
  await other.goto(WEB + '/maslul/#/sys');
  await other.evaluate(() => localStorage.setItem('campus:course:apollo:last', JSON.stringify({ t: Date.now() })));
  await pw.waitForTimeout(900);
  ok((await pw.locator('#stf[data-e2e="1"]').count()) === 1, 'new: a change from another tab does not redraw the open system');
  await other.close();
  const opens = async (days) => { await rpc(S.admin, 'admin_save_cohort', { p_id: cohort, p: { starts_on: days == null ? '' : new Date(Date.now() - days * 864e5).toLocaleDateString('sv-SE', { timeZone: 'Asia/Jerusalem' }) } }); await pw.reload(); };
  await opens(20);
  for (const [hsh, sel] of [['', '.tiles'], ['attendance', '.a-row'], ['requests', '.pnl'], ['team', '.pnl'], ['settings', '.pnl'], ['users', '.u-row']]) {
    await pw.goto(WEB + '/maslul/' + (hsh ? B12 + hsh : '#/sys/staff'));
    await pw.locator('.stf ' + sel).first().waitFor();
    await pw.waitForTimeout(250);
    await fits(pw, 'new ' + (hsh || 'today') + ', 1280');
    if (hsh === 'attendance') {
      const wk = await pw.locator('.stf table.wk').evaluate((t) => [t.offsetWidth, t.parentElement.clientWidth, t.querySelectorAll('thead th').length]);
      ok(wk[0] <= wk[1] && wk[2] === 16, 'new, 1280: two weeks of attendance stand whole beside each other, with the count at their end', JSON.stringify(wk));
    }
  }
  await opens(null);
  await shot(pw, 'new-01-admin-users');   // the view only: a whole long page of the new screens takes too long to draw at twice the pixels
  await pw.locator('#bar .brand').click();
  await pw.locator('main.home').waitFor();
  await pw.locator('#bar a.nav-i[href="#/sys/staff/today"]').click();
  await pw.locator('.stf .tiles').waitFor();
  ok(true, 'new: from the home of the system to the commanders\' system and back in again');
  /* the attendance stayed open since yesterday (the answers call yesterday "today"): in the morning it opens on the new day, and a mark does not go to the day before */
  const Ov = await open(browser, { name: 'new, overnight', session: S.admin }), po = Ov.page, il = (n) => new Date(Date.now() - n * 864e5).toLocaleDateString('sv-SE', { timeZone: 'Asia/Jerusalem' }), dm = (n) => +il(n).slice(8) + '.' + +il(n).slice(5, 7);
  let night = true;
  await Ov.context.route(/\/rpc\/staff_(home|attendance)/, (r) => forward({ request: () => r.request(), fulfill: (a) => r.fulfill({ ...a, body: night ? String(a.body).split(il(0)).join(il(1)) : a.body }) }));
  const turn = (v) => po.evaluate((v) => { Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => v }); Object.defineProperty(document, 'hidden', { configurable: true, get: () => v === 'hidden' }); document.dispatchEvent(new Event('visibilitychange')); }, v);
  const shown = () => po.locator('.stf .days .d[aria-pressed="true"] b').innerText();
  await po.clock.install(); await po.goto(WEB + '/maslul/#/sys/staff/attendance');
  await po.locator('.stf .a-row').first().waitFor();
  const eve = await shown();
  await turn('hidden'); night = false; await po.clock.fastForward(65000); await turn('visible');
  await po.waitForFunction((d) => document.querySelector('.stf .days .d[aria-pressed="true"] b')?.innerText === d, dm(0), { timeout: 8000 }).catch(() => {});
  const morn = await shown(); ok(eve === dm(1) && morn === dm(0), 'new: the attendance that stayed open since yesterday opens in the morning on today (' + [eve, morn].join(', ') + ')');
  await Ov.context.close();
  /* a course that opens in three days, today, and yesterday: the attendance says when, and never fails on two weeks without a day of the course */
  const opened = async (days) => {
    await rpc(S.admin, 'admin_save_cohort', { p_id: cohort, p: { starts_on: days == null ? '' : il(days) } });
    await pw.goto(WEB + '/maslul/' + B12 + 'attendance'); await pw.reload(); await pw.locator('.stf #view > :not(.app-load)').first().waitFor();
    return pw.evaluate(() => { const n = (s) => document.querySelectorAll('.stf ' + s).length, d = document.querySelector('.stf .days .d');
      return { said: document.querySelector('.stf #view').innerText.replace(/\s+/g, ' '), rows: n('.a-row'), pills: n('.days .d'), arrows: n('.days .nav'), table: n('table.wk thead th') - 2, wide: d ? d.offsetWidth : 0 }; });
  };
  const o3 = await opened(-3), o0 = await opened(0);
  const toSet = async () => { await pw.goto(WEB + '/maslul/' + B12 + 'today'); await pw.locator('.stf .tiles').waitFor(); return (await pw.locator('.stf .to-set .row b').allInnerTexts()).join(); };
  const setOpen = await toSet(), o1 = await opened(1); await opened(null);
  const setLeft = await toSet();
  ok(setLeft === 'תאריך הפתיחה' && setOpen === '', 'new: until the course opens an admin sees on "today" what is still to be set, and only that', setLeft + ' | ' + setOpen);
  /* the settings of the cohort: what was typed and not saved yet is said, waits through a look at another tab, and either button saves it all */
  {
    const sec = (t) => pw.locator('.stf section', { has: pw.getByRole('heading', { name: t, exact: true }) }), tab = (t) => pw.locator('.stf .tabs .tab', { hasText: t }).first().click();
    const waits = async () => (await pw.locator('.stf .f-actions [role="status"]').allInnerTexts()).filter(Boolean).length + '/' + (await pw.locator('.stf section .f-actions .btn:not(.ghost)').filter({ hasText: 'לשמור' }).count());
    const rec = async () => { const x = (await rpc(S.admin, 'staff_home')).cohorts.find((y) => y.id === cohort); return [x.ends_on || '', (x.attendance.late_until || '').slice(0, 5)]; };
    const was = await rec(), end = sec('המחזור').locator('input[type=date]').nth(1), late = sec('נוכחות').locator('input[type=time]').nth(2);
    await tab('הגדרות'); await late.waitFor(); const quiet = await waits();
    await end.fill('2027-02-25'); await late.fill('23:59'); const typed = await waits();
    await tab('היום'); await pw.locator('.stf .tiles').waitFor(); const told = await pw.locator('#toast').innerText();
    await tab('הגדרות'); await late.waitFor(); const back = [await end.inputValue(), await late.inputValue(), await waits()].join();
    await sec('נוכחות').getByRole('button', { name: 'לשמור' }).click(); await pw.getByText('ההגדרות נשמרו.').waitFor();
    const now = (await rec()).join(), done = await waits();
    ok(quiet === '0/0' && typed === '2/2' && /עוד לא נשמרו/.test(told) && back === '2027-02-25,23:59,2/2' && now === '2027-02-25,23:59' && done === '0/0',
      'new: the settings say what is not saved yet and keep it, and either button saves it all', [quiet, typed, told, back, now, done].join(' | '));
    await rpc(S.admin, 'admin_save_cohort', { p_id: cohort, p: { ends_on: was[0], late_until: was[1] } });
    /* a phone may give a rough location only, a circle of kilometres: the base is never set by such a point */
    const set = async () => { const a = (await rpc(S.admin, 'staff_home')).cohorts.find((y) => y.id === cohort).attendance; return [a.area_set, a.area_set_at, a.radius_m].join(); }, at = await set();
    await pw.context().grantPermissions(['geolocation']); await pw.context().setGeolocation({ latitude: BASE.latitude, longitude: BASE.longitude, accuracy: 3200 });
    await sec('אזור הבסיס').getByRole('button', { name: 'לקבוע לפי המיקום שלי עכשיו' }).click(); await pw.getByText('המכשיר נתן מיקום משוער בלבד').waitFor();
    ok(/^true/.test(at) && await set() === at, 'new: a rough location does not set the area of the base', at);
  }
  ok(/הקורס נפתח ביום/.test(o3.said) && /תיפתח כאן ביום הראשון של הקורס/.test(o3.said) && !/לא נטענו/.test(o3.said) && !o3.rows, 'new: before the course opens the attendance says when it does', o3.said.slice(0, 160));
  ok(o0.rows >= 6 && o0.table === 1 && !o0.pills && !o0.arrows, 'new: on the first day of the course the list is there, without a strip of one single day', JSON.stringify(o0));
  ok(o1.rows >= 6 && o1.table === 2 && o1.pills === 2 && !o1.arrows && o1.wide <= 96, 'new: on the second day there are two days to choose from, each of its own size', JSON.stringify(o1));
  await pw.setViewportSize({ width: 390, height: 844 });
  for (const hsh of ['', 'trainees', 'attendance', 'requests', 'settings', 'users', 't/' + noaE.enrollment_id]) {
    await pw.goto(WEB + '/maslul/' + (hsh ? B12 + hsh : '#/sys/staff'));
    await pw.locator('#stf #view > *').first().waitFor();
    await pw.waitForTimeout(300);
    await fits(pw, 'new ' + (hsh.split('/')[0] || 'today') + ', 390');
  }
  ok(await named(pw, '.tabbar .tab[aria-current="page"]') === 'מפקדים', 'new, phone: the staff\'s tab bar holds the commanders\' system, and it is marked');
  ok(away.length === 0, 'new: nothing is loaded from another site', [...new Set(away)].join(' '));

  /* the form is still a setting: an answer is shown while its field is on the form, and leaves the screens with the field */
  const formWas = (await rpc(S.admin, 'me')).forms.enroll;
  ok(formWas.length === 0 && Object.keys((await rpc(S.admin, 'staff_trainee', { p_enrollment: noaE.enrollment_id })).answers || {}).length === 0,
    'the join request has no fields, and nothing of what the seed sent (team, rank, age) was stored');
  await rpc(S.admin, 'admin_set_setting', { p_key: 'form:enroll', p_value: [{ key: 'team', label: 'צוות', type: 'text', required: false }] });
  await rpc(S.admin, 'staff_update_answers', { p_enrollment: noaE.enrollment_id, p_answers: { team: 'אלפא' } });
  await pw.setViewportSize({ width: 1280, height: 900 });
  await pw.goto(WEB + '/maslul/' + B12 + 't/' + noaE.enrollment_id);
  await pw.reload();
  await pw.locator('.stf .tc-chips').first().waitFor();
  const cardWith = await pw.locator('.stf #view').innerText();
  ok(/צוות אלפא/.test(cardWith) && /עריכת פרטי הבקשה/.test(cardWith), 'a field added to the join request: its answer shows on the trainee card, and the staff can edit it', cardWith.slice(0, 300));
  await rpc(S.admin, 'admin_set_setting', { p_key: 'form:enroll', p_value: formWas });
  await pw.reload();
  await pw.locator('.stf .tc-chips').first().waitFor();
  const cardNow = await pw.locator('.stf #view').innerText();
  ok(!/אלפא/.test(cardNow) && !/עריכת פרטי הבקשה/.test(cardNow), 'the field is taken off again: the stored answer leaves the trainee card, and there is nothing to edit', cardNow.slice(0, 300));
  await pw.goto(WEB + '/maslul/' + B12 + 'trainees');
  await pw.locator('.stf .t-row').first().waitFor();
  ok(!/אלפא/.test(await pw.locator('.stf #view').innerText()), 'and it leaves the list of trainees');
  await Nw.context.close();

  /* a personal commander on a phone: own trainees only, the same marks */
  const Nc = await open(browser, { name: 'new commander', phone: true, store: NEW, session: S.cmdA }), pnc = Nc.page;
  await pnc.goto(WEB + '/maslul/#/sys/staff/attendance');
  await pnc.locator('.stf .a-row').first().waitFor();
  ok((await pnc.locator('.stf .a-row').count()) === 3, 'new, commander: attendance shows only own trainees');
  ok((await pnc.locator('.stf .tabs .tab').allInnerTexts()).join() === 'היום,חניכים,נוכחות,סטטיסטיקת הקורס', 'new, commander: only today, trainees and attendance, and the course statistics');
  await fits(pnc, 'new commander attendance, 390');
  await shot(pnc, 'new-02-cmd-attendance');
  await Nc.context.close();

  /* a trainee and a lecturer: the system answers as on its page; a visitor does not even load it */
  const Nt = await open(browser, { name: 'new trainee', phone: true, store: NEW, session: S.noa }), pnt = Nt.page;
  await pnt.goto(WEB + '/maslul/#/sys/staff');
  await pnt.getByText('לסגל הקורס בלבד').waitFor();
  ok((await pnt.locator('.tabbar .tab', { hasText: 'מפקדים' }).count()) === 0 && (await pnt.locator('.tabbar .tab', { hasText: 'תרגול' }).count()) === 1, 'new, trainee: refused, and the tab bar keeps the practice');
  await Nt.context.close();
  const Ng = await open(browser, { name: 'new lecturer', store: NEW, session: S.gil }), png = Ng.page;
  await png.goto(WEB + '/maslul/#/sys/staff');
  await png.getByText('המערכת למפקדי הקורס').waitFor();
  ok(true, 'new, lecturer: the commanders\' system says it is for the commanders');
  await Ng.context.close();
  const Nv = await open(browser, { name: 'new visitor', store: NEW }), pnv = Nv.page;
  let cmdJs = 0;
  pnv.on('request', (r) => { if (/commanders\.js/.test(r.url())) cmdJs++; });
  await pnv.goto(WEB + '/maslul/#/sys/staff');
  await pnv.waitForTimeout(1500);
  ok(cmdJs === 0 && (await pnv.locator('#stf').count()) === 0, 'new, visitor: the gate of the system, and the commanders\' code is not even loaded');
  await Nv.context.close();
  const Nh = await open(browser, { name: 'new, old page kept', store: NEW, session: S.admin }), pnh = Nh.page;
  await pnh.goto(WEB + '/apollo-system/staff/#team');
  await pnh.locator('#view .pnl').first().waitFor();
  ok(/\/apollo-system\/staff\/#team$/.test(pnh.url()), 'the page of the previous version stays itself (the site has no switch any more)');
  await Nh.context.close();

  /* ============ 13. a whole class asks to join at once, as on the first morning of a course ============ */
  console.log('13. a whole class asks at once');
  const CLASS = ['אורי ברק', 'גל סלע', 'רותם שטרן', 'עידו הראל'];
  for (const [i, name] of CLASS.entries()) {
    const s = await session('class' + i + '@example.com', name);
    await rpc(s, 'register', { p_full_name: name, p_phone: '050000004' + i, p_org: {}, p_accept: true });
    await rpc(s, 'request_enrollment', { p_cohort: cohort, p_answers: {}, p_location_consent: true });
  }
  const Nr = await open(browser, { name: 'new lead, a class', store: NEW, session: S.lead }), pnr = Nr.page;
  const reqOf = (name) => pnr.locator('.stf .req', { hasText: name }), mineOf = (name) => reqOf(name).getByLabel('מפקד/ת אישי/ת');
  await pnr.goto(WEB + '/maslul/#/sys');
  await pnr.locator('#bar .nav-i[href="#/sys/staff/today"] .badge').waitFor();
  ok(await redAt(pnr) === 4 && await pnr.locator('#stf').count() === 0, 'requests: on the home of the course, how many wait stands beside the commanders\' system');
  await pnr.goto(WEB + '/maslul/' + B12 + 'requests');
  await reqOf(CLASS[0]).waitFor();
  const rowsAt = await pnr.locator('.stf .req').evaluateAll((l) => l.map((e) => Math.round(e.getBoundingClientRect().height)));
  ok(rowsAt.length === 4 && rowsAt.every((x) => x < 120), 'requests: on a computer each one is a single row, so a whole class can be seen at once   ' + rowsAt.join());
  ok(await pnr.evaluate(() => { const c = (q) => getComputedStyle(document.querySelector(q)).color; return c('.stf .req') === c('.stf .rows'); }), 'requests: the words of a request are not in the colour of an error');
  await fits(pnr, 'new requests of a class, 1280');
  await mineOf(CLASS[1]).selectOption({ label: 'שירה דהן' });
  await reqOf(CLASS[0]).getByRole('button', { name: 'לאשר' }).click();
  await reqOf(CLASS[0]).waitFor({ state: 'detached' });
  ok(await redAt(pnr) === 3 && await pnr.locator('.stf .tabs .tab[aria-current="page"] .badge').innerText() === '3', 'requests: one was answered, and the number follows in the menu as on the tab', String(await redAt(pnr)));
  ok((await mineOf(CLASS[1]).evaluate((e) => e.selectedOptions[0].text)) === 'שירה דהן', 'requests: a commander picked for one trainee stays picked after a decision about another');
  await pnr.getByRole('button', { name: 'לאשר את כל 3 החניכים' }).click();
  const askAll = await pnr.locator('dialog').innerText();
  ok(CLASS.slice(1).every((n) => askAll.includes(n)) && !askAll.includes(CLASS[0]), 'requests: before a whole class is approved its names stand in the question', askAll.slice(0, 300));
  await pnr.locator('dialog').getByRole('button', { name: 'לאשר את כולם' }).click();
  await pnr.locator('.stf .req').first().waitFor({ state: 'detached' });
  ok(await redAt(pnr) === 0, 'requests: all of them were answered, and nothing red is left in the menu', String(await redAt(pnr)));
  await pnr.goto(WEB + '/maslul/' + B12 + 'trainees');
  await pnr.locator('.stf .t-row', { hasText: CLASS[3] }).waitFor();
  const inCourse = await pnr.locator('.stf .t-row').allInnerTexts();
  ok(CLASS.every((n) => inCourse.some((t) => t.includes(n))) && /שירה דהן/.test(inCourse.find((t) => t.includes(CLASS[1])) || ''), 'requests: one press approves the rest of the class, each with the commander who was picked', inCourse.join(' | ').slice(0, 300));

  /* those who came in without a commander: one line on "today", and one list where each is given one */
  const attention = async (days) => {
    await rpc(S.admin, 'admin_save_cohort', { p_id: cohort, p: { starts_on: days == null ? '' : il(days) } });
    await pnr.goto(WEB + '/maslul/' + B12 + 'today'); await pnr.reload(); await pnr.locator('.stf .ins summary').first().waitFor();
    return (await pnr.locator('.stf .ins summary').allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim());
  };
  const first = await attention(2), later = await attention(null);
  ok(later.includes('בלי מפקד/ת 5'), 'today: a class without commanders is said in one line, not once for each trainee', later.join(' | '));
  ok(!/עוד לא התחילו/.test(first.join()) && /עוד לא התחילו/.test(later.join()), 'today: in the first week of a course nobody is behind yet', first.join(' | '));
  ok((await pnr.locator('.stf .to-set').count()) === 0, 'today: what is still to be set is shown only to an admin, who can set it');
  const why = pnr.locator('.stf .ins .fold', { hasText: 'בלי מפקד/ת' }).first();
  await why.locator('summary').click();
  ok((await why.locator('.rsn a[href*="#/sys/staff/t/"]').count()) === 5, 'today: under a reason stand the names, and each name leads to its card', await why.innerText());
  await why.getByRole('link', { name: 'לבחור מפקד/ת לכל אחד' }).click();
  await pnr.locator('.stf .as-row').first().waitFor();
  await fits(pnr, 'new trainees without a commander, 1280');
  const alone = await pnr.locator('.stf .as-row').count();
  await pnr.locator('.stf .as-row', { hasText: CLASS[0] }).getByLabel('מפקד/ת אישי/ת').selectOption({ label: 'שירה דהן' });
  await pnr.locator('.stf .as-row', { hasText: CLASS[0] }).waitFor({ state: 'detached' });
  ok(alone === 5 && (await pnr.locator('.stf .as-row').count()) === 4 && (await pnr.evaluate(() => (document.activeElement.dataset || {}).k || '')).startsWith('as:'),
    'trainees: each of those without a commander is given one in the list itself, and the next one is ready', String(alone));
  await pnr.goto(WEB + '/maslul/' + B12 + 'attendance');
  await pnr.locator('.stf .tools select').waitFor();
  ok((await pnr.locator('.stf .tools select').evaluate((e) => e.selectedOptions[0].text)) === 'בלי מפקד/ת' && (await pnr.locator('.stf .a-row').count()) === 4, 'attendance: the same choice of a commander goes along, and says itself');
  await pnr.locator('.stf .tools select').selectOption({ label: 'רוני גולן' });
  await pnr.getByText('אין חניכים אצל המפקד/ת שנבחר/ה.').waitFor();
  ok((await pnr.locator('.stf .a-row, .stf table.wk').count()) === 0, 'attendance: a commander who has no trainees yet gets a sentence, not an empty table');
  await Nr.context.close();
  await A.context.close();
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
