#!/usr/bin/env node
/* End-to-end check of the dashboard (/admin/) in a real browser, against a LOCAL database (never the cloud):
   the shared sign-in, what each role sees (admin, lead, personal commander, trainee, visitor), the links to and from
   the commanders' system, and that a fault on a site page reaches the dashboard's error log. Part 8: the same dashboard inside
   the new screens (maslul/#/sys/admin, the old / new switch on).

   Needs, all local (the same rig as tools/e2e_accounts.mjs):
     - a fresh database with the migrations + one admin invite
         psql -d campus_dev -c "insert into campus.invites (email, role) values ('yahli@example.com','admin')"
     - node tools/dev_backend.mjs --port 8788          (the stand-in for Supabase)
     - tools/build_web.sh && node tools/dev_server.mjs dist --port 8787
     - Playwright (not a dependency of this repo; any global install works)
   Run:  node tools/e2e_dashboard.mjs [--shots <dir>]
   Every name, phone and score in this file is made up. */
import { createRequire } from 'node:module';
import { mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { faintInBothModes } from './faint.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const WEB = process.env.E2E_WEB || 'http://127.0.0.1:8787', BE = process.env.E2E_BE || 'http://127.0.0.1:8788', SB = 'https://nnwacphiiwauzytzhsgw.supabase.co';
const TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const si = process.argv.indexOf('--shots'), SHOTS = si > 0 ? process.argv[si + 1] : '/tmp/e2e-dash-shots';
mkdirSync(SHOTS, { recursive: true });

const MIGRATION_FILES = readdirSync(new URL('../supabase/migrations/', import.meta.url)).filter((f) => /^\d{14}_.*\.sql$/.test(f));
const text = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const ghCalls = [];
let pass = 0; const fails = [], problems = [];
function ok(cond, label) { if (cond) pass++; else { fails.push(label); console.log('  ✗ ' + label); } }
const post = (path, body, headers = {}) => fetch(BE + path, { method: 'POST', headers, body: JSON.stringify(body) }).then((r) => r.json());
const session = (email, name) => post('/dev/session', { email, name });
const call = (s, fn, args = {}) => post('/rest/v1/rpc/' + fn, args, { authorization: 'Bearer ' + s.access_token, 'content-profile': 'campus' });
const rpc = async (s, fn, args = {}) => { const r = await call(s, fn, args); if (r && r.code && r.message) throw new Error(fn + ': ' + r.message); return r; };
const putState = (s, rows) => post('/rest/v1/user_state', rows.map((r) => ({ user_id: s.user.id, key: r[0], value: r[1] })), { authorization: 'Bearer ' + s.access_token });

async function open(browser, o = {}) {
  const width = o.width || (o.phone ? 390 : 1280), calls = [];
  const context = await browser.newContext({ viewport: { width, height: o.phone ? 844 : 900 }, deviceScaleFactor: 2, locale: 'he-IL', timezoneId: 'Asia/Jerusalem', isMobile: !!o.phone, hasTouch: !!o.phone });
  await context.route(SB + '/**', async (route) => {
    const req = route.request(), u = new URL(req.url()), headers = {};
    calls.push(u.pathname);
    for (const k of ['authorization', 'content-profile', 'accept-profile', 'prefer', 'content-type']) { const v = await req.headerValue(k); if (v) headers[k] = v; }
    const r = await fetch(BE + u.pathname + u.search, { method: req.method(), headers, body: ['GET', 'HEAD', 'OPTIONS'].includes(req.method()) ? undefined : req.postData() });
    await route.fulfill({ status: r.status, headers: { 'content-type': r.headers.get('content-type') || 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, body: Buffer.from(await r.arrayBuffer()) });
  });
  // What the build says it holds (admin/repo.json from tools/build_web.sh), plus one structure update not installed yet
  await context.route('**/admin/repo.json', async (route) => {
    const r = await route.fetch(), built = await r.json();
    await route.fulfill({ response: r, body: JSON.stringify(Object.assign(built, { migrations: built.migrations.concat('20991231000000_campus_future_thing') })) });
  });
  // GitHub is never asked for real: a made-up answer (one open change, one merged). githubDown = GitHub not answering
  // (404, as a private repo would answer a visitor).
  await context.route('https://api.github.com/**', async (route) => {
    const u = new URL(route.request().url()); ghCalls.push(u.pathname + u.search);
    const pr = (n, title, merged) => ({ number: n, title, draft: !merged, html_url: 'https://github.com/yaligolan27/space-campus/pull/' + n, updated_at: new Date(Date.now() - 3600e3).toISOString(), merged_at: merged ? new Date(Date.now() - 7200e3).toISOString() : null });
    const body = /state=open/.test(u.search) ? [pr(901, 'שינוי שעוד בבנייה', false)] : [pr(900, 'שינוי שכבר עלה (#900)', true), pr(899, 'נסגר בלי מיזוג', false)];
    await route.fulfill({ status: o.githubDown ? 404 : 200, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' }, body: JSON.stringify(o.githubDown ? { message: 'Not Found' } : body) });
  });
  if (o.store || o.sess) await context.addInitScript(([st, se]) => { try { for (const k in st) localStorage.setItem(k, st[k]); for (const k in se) sessionStorage.setItem(k, se[k]); } catch (e) { /* ignore */ } }, [o.store || {}, o.sess || {}]);
  if (o.session) await context.addInitScript(([k, v]) => { try { if (!localStorage.getItem(k)) localStorage.setItem(k, v); } catch (e) { /* ignore */ } }, [TOKEN_KEY, JSON.stringify(o.session)]);
  if (o.light) await context.addInitScript(() => { try { localStorage.setItem('campus:theme', 'light'); } catch (e) { /* ignore */ } });
  const files = [], another = async () => {
    const page = await context.newPage();
    page.on('request', (r) => files.push(r.url()));
    page.on('pageerror', (e) => { if (!/e2e boom/.test(e.message)) problems.push((o.name || 'page') + ' error: ' + e.message); });
    page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|e2e boom/.test(m.text())) problems.push((o.name || 'page') + ' console: ' + m.text().slice(0, 200)); });
    return page;
  };
  return { context, page: await another(), another, calls, files };
}
const shot = async (page, name, full = true) => {
  if (full) { await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(350); }
  return page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: full });
};
async function fits(page, label) {
  const d = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, v: Math.min(innerWidth, screen.width) }));
  ok(d.w <= d.v + 1, `${label}: no sideways scrolling (${d.w} > ${d.v})`);
  if (!label.startsWith('new ')) return;
  const faint = await faintInBothModes(page);      /* the new screens have a light mode too */
  ok(!faint.length, `${label}: every word can be read, and every list to pick from has its arrow, in the dark mode and in the light one   ${faint.slice(0, 6).join(' | ')}`);
}
const view = (page) => page.locator('#view').innerText();
const tabs = (page) => page.locator('#tabs [data-tab]:visible').allInnerTexts().then((a) => a.map((t) => t.trim().split(/\s/)[0]));
const part1 = (page) => page.locator('.part .val').first().innerText();
async function dash(page, hash = '') { await page.goto(WEB + '/admin/' + hash); await page.locator('#view .page-title').waitFor(); await page.waitForFunction(() => !document.getElementById('view').classList.contains('loading')); }

const browser = await chromium.launch();
try {
  /* ============ seeding: made-up staff and trainees, through the database functions ============ */
  console.log('0. seeding (made-up people)');
  const S = {};
  S.admin = await session('yahli@example.com', 'יהלי גולן');
  await rpc(S.admin, 'register', { p_full_name: 'יהלי גולן', p_phone: '0500000001', p_org: {}, p_accept: true });
  const home = await rpc(S.admin, 'staff_home'), cohort = home.cohorts[0].id, cohortName = home.cohorts[0].name;
  for (const [k, email, name, role] of [['lead', 'lead@example.com', 'יעל שחר', 'lead'], ['cmdA', 'cmd.a@example.com', 'רון אברהם', 'commander'], ['cmdB', 'cmd.b@example.com', 'שירה דהן', 'commander']]) {
    await rpc(S.admin, 'admin_set_staff', { p_cohort: cohort, p_email: email, p_role: role });
    S[k] = await session(email, name);
    await rpc(S[k], 'register', { p_full_name: name, p_phone: '05000000' + (10 + Object.keys(S).length), p_org: {}, p_accept: true });
  }
  /* the day number of the server's today (Israel time), not of UTC: between 00:00 and 02:00 in Israel the two differ */
  const today = home.today, dayN = Math.round(Date.parse(String(today).slice(0, 10) + 'T00:00:00Z') / 86400000);
  /* key, name, commander, part-1 exam, chapter-1 exam, study days {days ago: seconds}, first try on q-t1-c2 */
  const people = [
    ['yoav', 'יואב כהן', 'cmdA', 0.9, 0.85, { 0: 1500, 1: 1200 }, 0], ['noa', 'נועה מזרחי', 'cmdA', 0.8, 0.9, { 0: 900, 2: 600 }, 0],
    ['omer', 'עומר פרץ', 'cmdA', 0.6, 0.7, { 1: 1800 }, 1], ['maya', 'מאיה ביטון', 'cmdA', 0.7, 0.75, { 3: 700 }, null],
    ['itay', 'איתי אזולאי', 'cmdB', 0.5, 0.55, { 0: 2400, 9: 600 }, 0], ['tal', 'טל שפירא', 'cmdB', 0.85, 0.8, { 9: 1200 }, 0],
    ['shir', 'שיר אלון', 'cmdB', null, 0.9, { 10: 300 }, null], ['gil', 'גיל רוזן', null, 0.65, 0.6, { 2: 500 }, null]];
  const sum = (read, last) => ({ v: 1, read, topics: [Math.round(read * 16), 16], ch: { 'apollo-01': { r: Math.min(1, read * 1.6), p: 3, n: 4, q: 0.8 } }, t7: 3000, time: 9000, streak: 2, last, day: last });
  const stateOf = ([, , , p1, c1, days, first]) => {
    const rows = [['campus:course:apollo:sum', sum(0.5, today)], ['campus:course:apollo:time', { days: Object.fromEntries(Object.entries(days).map(([ago, sec]) => [dayN - ago, sec])), by: {} }]];
    if (p1 !== null) rows.push(['campus:apollo-p1:exam', { score: p1, best: p1, passed: p1 >= 0.7, day: dayN - 1 }]);
    if (c1 !== null) rows.push(['campus:apollo-01:exam', { score: c1, best: c1, passed: c1 >= 0.7, day: dayN - 2 }]);
    if (first !== null) rows.push(['campus:apollo-01:first', { 'q-t1-c1': 1, 'q-t1-c2': first }]);
    return rows;
  };
  for (const p of people) {
    const [k, name, cmd] = p;
    S[k] = await session(k + '@example.com', name);
    await rpc(S[k], 'register', { p_full_name: name, p_phone: '05000001' + String(10 + people.indexOf(p)), p_org: {}, p_accept: true });
    await rpc(S[k], 'request_enrollment', { p_cohort: cohort, p_answers: { team: 'אלפא', rank: 'סמל', age: 20 }, p_location_consent: false });
    const req = (await rpc(S.admin, 'staff_requests', { p_cohort: cohort })).find((r) => r.name === name);
    await rpc(S.admin, 'staff_decide', { p_enrollment: req.enrollment_id, p_approve: true, p_commander: cmd ? S[cmd].user.id : null });
    await putState(S[k], stateOf(p));
  }
  /* a learner without a cohort (studies at home), one who registered and never studied, and one who only signed in */
  S.adi = await session('adi@example.com', 'עדי נחום');
  await rpc(S.adi, 'register', { p_full_name: 'עדי נחום', p_phone: '0500000031', p_org: {}, p_accept: true });
  await putState(S.adi, stateOf(['adi', '', null, 0.95, 0.9, { 0: 1200 }, 0]));
  S.ben = await session('ben@example.com', 'בן חורי');
  await rpc(S.ben, 'register', { p_full_name: 'בן חורי', p_phone: '0500000032', p_org: {}, p_accept: true });
  S.guest = await session('guest@example.com', 'אורח');
  await rpc(S.yoav, 'log_client_error', { p_message: 'e2e: made-up fault from the seed', p_source: 'page', p_page: '/apollo/' });

  /* ============ the log of actions: every action that a function of the database writes has its words in the dashboard ============ */
  {
    const src = text('admin/admin.js'), words = src.slice(src.indexOf('var AUDIT = {'), src.indexOf('};', src.indexOf('var AUDIT = {')));
    const acts = new Set();
    for (const f of MIGRATION_FILES) {
      const sql = text('supabase/migrations/' + f);
      for (const m of sql.matchAll(/campus_private\.audit\(\s*(?:case when[^;]{1,80}?then\s*)?'([a-z_]+)'(?:\s*else\s*'([a-z_]+)')?/g)) { acts.add(m[1]); if (m[2]) acts.add(m[2]); }
      for (const m of sql.matchAll(/insert into campus\.audit_log\s*\(actor, action[^)]*\)\s*values\s*\(\s*[^,]+,\s*'([a-z_]+)'/g)) acts.add(m[1]);
    }
    const dumb = [...acts].filter((a) => !new RegExp('\\b' + a + ": '").test(words));
    ok(acts.size > 50 && !dumb.length, 'the log of actions: each of the ' + acts.size + ' actions that the database writes has its words   ' + dumb.join(', '));
  }

  /* ============ 1. a visitor, then the admin through the real sign-in button ============ */
  console.log('1. visitor and sign-in');
  const A = await open(browser, { name: 'admin' }), pa = A.page;
  await pa.goto(WEB + '/admin/');
  await pa.getByRole('button', { name: /כניסה עם Google/ }).waitFor();
  ok(/למנהלים ולסגל הקורס בלבד/.test(await pa.locator('#gate').innerText()), 'visitor: only the sign-in card');
  ok(await pa.locator('#app').isHidden(), 'visitor: nothing of the dashboard is drawn');
  ok(!A.calls.some((c) => /\/rest\//.test(c)), 'visitor: no data call is made before signing in');
  await shot(pa, 'dash-00-signin', false);
  await post('/dev/next-login', { email: 'yahli@example.com', name: 'יהלי גולן' });
  await pa.getByRole('button', { name: /כניסה עם Google/ }).click();
  await pa.locator('#view .page-title').waitFor();
  ok(!/access_token/.test(pa.url()), 'the address is cleaned after returning from Google');

  /* ============ 2. the admin: three screens ============ */
  console.log('2. admin: overview, course, health');
  ok((await tabs(pa)).join() === 'סקירה,קורס,תקינות,מבנה', 'admin: four screens (no separate learners screen)');
  ok((await pa.locator('#to-staff').getAttribute('href')).endsWith('apollo-system/staff/index.html'), 'top bar links to the commanders\' system');
  const kp = (await pa.locator('#view .kpi').allInnerTexts()).map((t) => t.trim().replace(/\s+/g, ' '));
  ok(kp.length === 5, 'overview: one large number and four beside it');
  ok(/^7 למדו השבוע/.test(kp[0]), 'overview: who learned this week counts only days with study time: ' + kp[0]);
  ok(/^למדו היום 4$/.test(kp[1]), 'overview: 4 learned today (staff and admins are not counted): ' + kp[1]);
  ok(/9 לומדים ניסו/.test(kp[3]), 'overview: who took a chapter exam and not yet the exam of the part counts as well: ' + kp[3]);
  ok(/^חניכים 8$/.test(kp[4]), 'overview: the trainees of the course: ' + kp[4]);
  ok((await pa.locator('.chart .mng-bars').count()) === 1, 'overview: one chart');
  ok((await pa.locator('.chart [data-bar]').count()) === 30, 'overview: the chart covers the last 30 days');
  const bars = await pa.locator('.chart [data-bar] i').count();
  ok(bars === 6, 'overview: a bar for each of the 6 days someone studied, got ' + bars);
  await fits(pa, 'overview, 1280');
  await shot(pa, 'dash-01-overview');

  await pa.locator('#tabs [data-tab=course]').click();
  await pa.locator('.part').first().waitFor();
  ok((await pa.locator('.seg.scope button').allInnerTexts()).join('|') === 'כל הלומדים|' + cohortName, 'course: the admin chooses between all learners and a cohort');
  ok(/כל הלומדים המחוברים בקורס.*: 9\./.test(await view(pa)), 'course, all learners: 9 people (8 trainees and 1 who studies without a cohort; someone who never opened the course is not counted)');
  ok((await pa.locator('.part').count()) === 4, 'course: a row for each of the 4 parts');
  ok((await part1(pa)) === '74', 'course, all learners: average of the part-1 exam is 74, got ' + (await part1(pa)));
  ok(/8 ניסו/.test(await pa.locator('.part').first().innerText()), 'course, all learners: 8 took the part-1 exam');
  const q = pa.locator('.q-cell').first();
  ok(/לוויין מקיף את כדור הארץ/.test(await q.innerText()), 'course: a hard question shows its wording, not its id');
  ok(/01-orbital-mechanics\/index\.html#t1-s3$/.test(await q.locator('a').getAttribute('href')), 'course: the question links to its place in the chapter');
  ok(/17%/.test(await q.innerText()), 'course, all learners: 1 of 6 got it on the first try');
  await fits(pa, 'course, 1280');
  await shot(pa, 'dash-02-course-all');

  await pa.locator('.seg.scope button', { hasText: cohortName }).click();
  await pa.getByText('כל חניכי ' + cohortName + ': 8.').waitFor();
  ok((await part1(pa)) === '71', 'course, cohort: average of the part-1 exam is 71, got ' + (await part1(pa)));
  const toStaff = pa.locator('.scope-line a');
  ok(/apollo-system\/staff\/index\.html#trainees$/.test(await toStaff.getAttribute('href')), 'course, cohort: a link to the trainees list in the commanders\' system');
  await toStaff.click();
  await pa.locator('.tabs').waitFor();
  const listed = await pa.getByText('יואב כהן').first().waitFor({ timeout: 8000 }).then(() => true, () => false);
  ok(/#trainees$/.test(pa.url()) && listed, 'the link opens the trainees list, already signed in');
  const back = pa.locator('.tabs a', { hasText: 'לוח בקרה' });
  ok(/admin\/index\.html$/.test(await back.getAttribute('href')), 'commanders\' system: an admin has a tab back to the dashboard');
  await back.click();
  await pa.locator('#view .page-title').waitFor();

  await pa.goto(WEB + '/admin/#health');
  await pa.locator('.chk').first().waitFor();
  ok((await pa.locator('.chk').count()) === 8, 'health: eight checks');
  const chkOf = (title) => pa.locator('.chk', { hasText: title });
  // the local database has a fresh first copy but no nightly job (plain Postgres has no pg_cron), and the dashboard must say so
  ok(/\bwarn\b/.test(await chkOf('גיבוי יומי בבסיס הנתונים').getAttribute('class')) && /המשימה הלילית שלוקחת את הבא לא פעילה/.test(await chkOf('גיבוי יומי בבסיס הנתונים').innerText()),
    'health: a copy exists but the nightly job is not scheduled, and the row warns about it');
  ok(/הגיבוי היומי לא מתוזמן/.test(await pa.locator('.status').innerText()), 'health: and the top of the screen names it');
  ok(/\bna\b/.test(await chkOf('גיבוי מחוץ ל-Supabase').getAttribute('class')) && /עוד לא הוגדר/.test(await chkOf('גיבוי מחוץ ל-Supabase').innerText()),
    'health: the backup outside Supabase is shown as not set up yet, not as fine');
  ok(/התקדמות של 9 לומדים שמורה/.test(await view(pa)), 'health: progress of 9 learners is kept in their accounts');
  ok(/e2e: made-up fault from the seed/.test(await view(pa)), 'health: a fault reported from the site is listed');
  await fits(pa, 'health, 1280');
  await shot(pa, 'dash-03-health');

  /* ============ 3. a fault on a site page reaches the log, through the shared sign-in ============ */
  console.log('3. site faults reach the dashboard');
  const V = await open(browser, { name: 'visitor' });
  await V.page.goto(WEB + '/account/');
  await V.page.getByRole('button', { name: /כניסה עם Google/ }).waitFor();
  ok(!V.files.some((u) => /report-errors\.js/.test(u)), 'a visitor does not download the error reporter');
  await V.context.close();
  const Y = await open(browser, { name: 'trainee', session: S.yoav }), py = Y.page;
  await py.goto(WEB + '/account/');
  await py.getByRole('heading', { name: /שלום, יואב/ }).waitFor();
  await py.waitForFunction(() => !!window.CampusErrors);
  await py.evaluate(() => { setTimeout(() => { throw new Error('e2e boom on the account page'); }, 0); });
  let seen = null;
  for (let i = 0; i < 20 && !seen; i++) { await py.waitForTimeout(250); seen = ((await rpc(S.admin, 'admin_health')).errors.recent || []).find((e) => /e2e boom/.test(e.message)); }
  ok(!!seen, 'a code fault on the account page is written to the error log');
  ok(seen && seen.page === '/account/', 'the log keeps the page, without what follows # (' + (seen && seen.page) + ')');
  /* a drawing of a lesson lives in a frame of its own. Its fault is written too: which drawing, and in which lesson. In its place the learner reads that it did not open.
     The lesson stands in a page that is only its own: when the record of the account comes while it is open it loads once more, at a moment that no one can know */
  const pz = await Y.another();
  await pz.route(/-sims\/\d\d-[^/]+\.js/, async (route) => {
    const r = await route.fetch(); await route.fulfill({ response: r, body: (await r.text()).replace(/Campus\.sim\(\s*['"][\w-]+['"],\s*function \([^)]*\) \{/g, "$& throw new Error('e2e boom in a drawing');") });
  });
  await pz.goto(WEB + '/maslul/#/sys/lesson/ap01/L1', { waitUntil: 'commit' });
  seen = null;
  for (let i = 0; i < 60 && !seen; i++) { await pz.waitForTimeout(250); seen = ((await rpc(S.admin, 'admin_health')).errors.recent || []).find((e) => /boom in a drawing/.test(e.message)); }
  ok(seen && seen.source === 'sim' && /^sim t\d[\w-]+: e2e boom in a drawing$/.test(seen.message) && seen.page === '/maslul/#/sys/lesson/ap01/L1', 'a fault in a drawing of a lesson is written to the log, with its name and the lesson (' + JSON.stringify(seen && [seen.source, seen.message, seen.page]) + ')');
  let words = null;      /* looked for until they stand there: see above */
  for (let i = 0; i < 80 && words === null; i++) {
    const drawn = pz.frames().find((f) => /-sims\//.test(f.url()));
    if (drawn) words = await drawn.evaluate(() => { const n = document.querySelector('.sim-missing'); return n && n.parentNode.textContent.trim(); }).catch(() => null);
    if (words === null) await pz.waitForTimeout(250);
  }
  await pz.close();
  ok(words === 'ההדגמה לא נפתחה. אפשר להמשיך לקרוא בלעדיה.', 'and in its place the learner reads that it did not open, and nothing else (' + words + ')');
  /* a trainee has no dashboard */
  await py.goto(WEB + '/admin/');
  await py.getByRole('heading', { name: 'אין הרשאה' }).waitFor();
  ok(await py.locator('#app').isHidden(), 'trainee: the dashboard is not drawn');
  ok(!Y.calls.some((c) => /staff_course_stats|admin_/.test(c)), 'trainee: no dashboard data is even asked for');
  ok((await call(S.yoav, 'staff_course_stats', { p_cohort: cohort })).code === '42501', 'trainee: the database refuses the statistics');
  ok((await call(S.yoav, 'admin_dashboard')).code === '42501', 'trainee: the database refuses the usage overview');
  await shot(py, 'dash-04-no-permission', false);
  await Y.context.close();
  const G = await open(browser, { name: 'guest', session: S.guest });
  await G.page.goto(WEB + '/admin/');
  await G.page.getByRole('heading', { name: 'אין הרשאה' }).waitFor();
  ok(true, 'a signed-in person who has not registered gets "no permission"');
  await G.context.close();

  /* ============ 4. the lead: the course screen of the cohort ============ */
  console.log('4. lead');
  const L = await open(browser, { name: 'lead', session: S.lead }), pl = L.page;
  await dash(pl);
  ok((await tabs(pl)).join() === 'קורס', 'lead: the course screen only');
  ok(/כל חניכי .*: 8\./.test(await view(pl)), 'lead: the whole cohort, 8 trainees');
  ok((await part1(pl)) === '71', 'lead: average of the part-1 exam is 71, got ' + (await part1(pl)));
  ok((await pl.locator('.seg.scope').count()) === 0, 'lead: nothing to choose with one cohort');
  await pl.goto(WEB + '/admin/#health');
  await pl.waitForTimeout(300);
  ok(/חניכי/.test(await view(pl)) && !/בדיקות/.test(await view(pl)), 'lead: the health address shows the course screen');
  ok(!L.calls.some((c) => /admin_dashboard|admin_health/.test(c)), 'lead: usage and health are not asked for');
  ok((await call(S.lead, 'admin_health')).code === '42501', 'lead: the database refuses the health data');
  await L.context.close();

  /* ============ 5. a personal commander: own trainees only ============ */
  console.log('5. personal commander');
  const C = await open(browser, { name: 'commander', session: S.cmdA }), pc = C.page;
  await pc.goto(WEB + '/apollo-system/staff/');
  await pc.locator('.tabs').waitFor();
  const stat = pc.locator('.tabs a', { hasText: 'סטטיסטיקת הקורס' });
  ok(/admin\/index\.html#course$/.test(await stat.getAttribute('href')), 'commanders\' system: a commander has a tab to the course statistics');
  await stat.click();
  await pc.locator('.part').first().waitFor();
  ok((await tabs(pc)).join() === 'קורס', 'commander: the course screen only');
  ok(/מוצגים רק 4 החניכים שהוצמדו אליך/.test(await view(pc)), 'commander: only the 4 trainees assigned to them');
  ok((await part1(pc)) === '75', 'commander: average of the part-1 exam of own trainees is 75, got ' + (await part1(pc)));
  ok(/4 ניסו/.test(await pc.locator('.part').first().innerText()), 'commander: 4 took the part-1 exam');
  ok(/33%/.test(await pc.locator('.q-cell').first().innerText()), 'commander: the hard question counts own trainees only (1 of 3)');
  const body = await pc.locator('body').innerText();
  ok(!/איתי אזולאי|טל שפירא|גיל רוזן/.test(body), 'commander: no name of another commander\'s trainee on the page');
  const cs = await rpc(S.cmdA, 'staff_course_stats', { p_cohort: cohort });
  ok(cs.people.length === 4 && cs.people.every((p) => ['יואב כהן', 'נועה מזרחי', 'עומר פרץ', 'מאיה ביטון'].includes(p.name)), 'commander: the database returns own trainees only');
  ok((await call(S.cmdA, 'staff_course_stats', {})).code === '42501', 'commander: "all learners" is refused by the database');
  await fits(pc, 'course as commander, 1280');
  await shot(pc, 'dash-05-course-commander');
  await C.context.close();
  const P = await open(browser, { name: 'commander phone', session: S.cmdA, phone: true }), pp = P.page;
  await dash(pp);
  await fits(pp, 'course as commander, 390');
  await shot(pp, 'dash-06-course-commander-phone');
  await P.context.close();

  /* ============ 6. phone, light mode, demo ============ */
  console.log('6. phone, light mode, demo data');
  const M = await open(browser, { name: 'admin phone', session: S.admin, phone: true }), pm = M.page;
  for (const t of ['overview', 'course', 'health']) { await dash(pm, '#' + t); await fits(pm, t + ', 390'); }
  await M.context.close();
  const W = await open(browser, { name: 'admin light', session: S.admin, light: true }), pw = W.page;
  await dash(pw);
  ok((await pw.evaluate(() => document.documentElement.dataset.theme)) === 'light', 'light mode follows the site\'s setting');
  await shot(pw, 'dash-07-overview-light');
  await dash(pw, '#course');
  await shot(pw, 'dash-08-course-light');
  await W.context.close();
  /* ---- the backend structure screen: built from the database itself, live ---- */
  console.log('7. backend structure, live');
  const Bk = await open(browser, { name: 'admin backend', session: S.admin }), pb = Bk.page;
  await dash(pb, '#backend');
  await pb.locator('#view .kpi').first().waitFor();
  ok(/מבנה הבאקאנד/.test(await pb.locator('#view .page-title').innerText()), 'backend: the screen opens for the admin');
  const bk = await pb.locator('#view .kpi').allInnerTexts();
  ok(bk.length === 4 && /טבלאות\s*\d+/.test(bk[0]) && /כולן נעולות/.test(bk[0]), 'backend: tables are counted and all are locked: ' + (bk[0] || '').replace(/\s+/g, ' '));
  ok(new RegExp('עדכוני מבנה שהותקנו\\s*' + MIGRATION_FILES.length).test(bk[2]), 'backend: installed structure updates = the files in the repo: ' + (bk[2] || '').replace(/\s+/g, ' '));
  ok(/בתהליך בנייה\s*2/.test(bk[3]), 'backend: in build = one open change + one update not installed yet: ' + (bk[3] || '').replace(/\s+/g, ' '));
  const bv = await view(pb);
  ok(/חשבונות והרשאות/.test(bv) && /נוכחות/.test(bv) && /user_state/.test(bv) && /geofences/.test(bv), 'backend: tables are grouped by area, read from the database');
  ok((await pb.locator('#view .chip.bad').count()) === 0, 'backend: no unlocked table');
  ok(/campus_future_thing\s*מחכה להתקנה/.test(bv) && /שינוי שעוד בבנייה/.test(bv), 'backend: shows what is still being built');
  ok(/שינוי שכבר עלה/.test(bv) && !/#900/.test(bv) && !/נסגר בלי מיזוג/.test(bv), 'backend: shows what was built lately (merged only)');
  ok(/חי/.test(await pb.locator('.live-pill').innerText()), 'backend: live mode is on');
  await shot(pb, 'dash-09-backend');
  // a new table appears by itself, without a code change
  const { execFileSync } = await import('node:child_process');
  const sql = (q) => execFileSync('psql', [process.env.E2E_DB || 'postgresql://postgres@/dash_e2e?host=/tmp&port=5433', '-qAtc', q]).toString();
  sql('create table campus.e2e_new_thing (id int primary key); alter table campus.e2e_new_thing enable row level security;');
  const before = Bk.calls.filter((c) => /admin_structure/.test(c)).length;
  await pb.waitForFunction(() => /e2e_new_thing/.test(document.getElementById('view').innerText), null, { timeout: 15000 }).catch(() => {});
  ok(/e2e_new_thing/.test(await view(pb)) && /חדש/.test(await view(pb)), 'backend live: a table added to the database appears by itself within seconds');
  ok(Bk.calls.filter((c) => /admin_structure/.test(c)).length > before, 'backend live: the screen asks the server again by itself');
  sql('drop table campus.e2e_new_thing');
  const gBefore = ghCalls.length;
  await pb.locator('#backend-refresh').click();
  await pb.waitForFunction(() => !/e2e_new_thing/.test(document.getElementById('view').innerText), null, { timeout: 8000 }).catch(() => {});
  ok(!/e2e_new_thing/.test(await view(pb)), 'backend: "update now" rebuilds the screen at once');
  ok(ghCalls.length > gBefore, 'backend: "update now" also asks GitHub again');
  await pb.getByRole('button', { name: 'להשהות' }).click();
  ok(/מושהה/.test(await pb.locator('.live-pill').innerText()), 'backend: live mode can be paused');
  const paused = Bk.calls.filter((c) => /admin_structure/.test(c)).length;
  await pb.waitForTimeout(11500);
  ok(Bk.calls.filter((c) => /admin_structure/.test(c)).length === paused, 'backend: paused = no more requests');
  await Bk.context.close();
  const Bp = await open(browser, { name: 'admin backend phone', session: S.admin, phone: true, githubDown: true }), pbp = Bp.page;
  await dash(pbp, '#backend');
  await pbp.locator('#view .kpi').first().waitFor();
  await fits(pbp, 'backend, 390');
  const vp = await view(pbp), kpp = await pbp.locator('#view .kpi').allInnerTexts();
  ok(/חשבונות והרשאות/.test(vp), 'backend: without GitHub the built part still shows');
  ok(/בתהליך בנייה\s*1/.test(kpp[3] || '') && /campus_future_thing\s*מחכה להתקנה/.test(vp), 'backend, GitHub not answering: a structure update not installed yet still counts (from the build): ' + (kpp[3] || '').replace(/\s+/g, ' '));
  ok(/GitHub לא ענה עכשיו/.test(vp) && await pbp.locator('a[href$="/space-campus/pulls"]').count() === 1, 'backend, GitHub not answering: open changes = a link to GitHub');
  ok(/האתר החי נבנה/.test(vp) && !/אין נתונים מ-GitHub/.test(vp), 'backend, GitHub not answering: "built lately" says when the live site was built');
  await shot(pbp, 'dash-10-backend-phone');
  await Bp.context.close();
  const Bl = await open(browser, { name: 'lead backend', session: S.lead }), pbl = Bl.page;
  await dash(pbl, '#backend');
  ok((await tabs(pbl)).join() === 'קורס' && !/מבנה הבאקאנד/.test(await view(pbl)), 'backend: senior staff do not get the screen');
  ok(!Bl.calls.some((c) => /admin_structure/.test(c)), 'backend: and the page does not even ask for it');
  ok((await call(S.lead, 'admin_structure')).code === '42501', 'backend: the server refuses a non-admin');
  await Bl.context.close();
  const D = await open(browser, { name: 'demo' }), pd = D.page;
  for (const [role, want] of [['', 'סקירה,קורס,תקינות,מבנה'], ['=lead', 'קורס'], ['=commander', 'קורס']]) {
    await pd.goto(WEB + '/admin/?demo' + role);
    await pd.locator('#view .page-title').waitFor();
    ok((await tabs(pd)).join() === want, 'demo' + role + ': ' + want);
    ok(await pd.locator('#demo-banner').isVisible(), 'demo' + role + ': marked as made-up data');
  }
  await pd.goto(WEB + '/admin/?demo#health');
  await pd.locator('.chk').first().waitFor();
  const demoChk = (title) => pd.locator('.chk', { hasText: title });
  ok(/\bok\b/.test(await demoChk('גיבוי יומי בבסיס הנתונים').getAttribute('class')) && /העותק האחרון נלקח לפני 7 שעות\. 17 עותקים שמורים/.test(await demoChk('גיבוי יומי בבסיס הנתונים').innerText()),
    'demo health: a fresh nightly copy is shown as fine, with its age and how many copies are kept');
  ok(/\bok\b/.test(await demoChk('גיבוי מחוץ ל-Supabase').getAttribute('class')) && /קובץ מוצפן אחרון נשמר/.test(await demoChk('גיבוי מחוץ ל-Supabase').innerText()),
    'demo health: the backup outside Supabase is shown with the time of the last file');
  await shot(pd, 'dash-11-demo-health');
  ok(!D.calls.length, 'demo: nothing is asked from the backend');
  await D.context.close();
  await A.context.close();

  /* ============ 8. the same dashboard inside the new screens ============ */
  console.log('8. the dashboard in the new screens');
  const NEW = { 'campus-ui': 'new' }, B8 = '#/sys/admin/';
  const ntabs = (page) => page.locator('.adm #tabs [data-tab]:visible').allInnerTexts().then((a) => a.map((t) => t.trim().split(/\s/)[0]));
  const ready = async (page) => { await page.locator('.adm #view .page-title').waitFor(); await page.waitForFunction(() => !document.querySelector('.adm #view').classList.contains('loading')); };
  const Na = await open(browser, { name: 'new admin', store: Object.assign({ 'campus:theme': 'dark' }, NEW), session: S.admin }), pn = Na.page, away = [];
  pn.on('request', (r) => { const u = r.url(); if (!u.startsWith(WEB) && !u.startsWith(SB) && !u.startsWith('https://api.github.com/') && !u.startsWith('data:') && !u.startsWith('blob:')) away.push(u); });
  await pn.goto(WEB + '/maslul/' + B8 + 'course');
  await ready(pn);
  ok(true, 'new: a screen of the dashboard opens at its address in the new screens');
  ok((await pn.locator('#whoMenu .menu-i[aria-current="page"]').textContent()).trim() === 'לוח בקרה' && (await pn.locator('#bar .nav-i[aria-current="page"]').count()) === 0, 'new: the dashboard is a row of the menu under the letter, and it is marked there');
  ok((await ntabs(pn)).join() === 'סקירה,קורס,תקינות,מבנה', 'new: the four screens of an admin');
  const nh = await pn.locator('.adm #tabs a').evaluateAll((l) => l.map((a) => a.getAttribute('href')));
  ok(nh.slice(0, 4).every((x) => x.startsWith(B8)) && nh[4] === '#/sys/staff', 'new: the screens live under #/sys/admin/, and the commanders\' system is a screen of the same app', nh.join(' '));
  ok(/^\d+$/.test(await part1(pn)), 'new, course: the result of each part');
  await pn.locator('.adm .seg.scope button', { hasText: cohortName }).click();
  await pn.waitForFunction((n) => (document.querySelector('.adm .scope-line') || {}).textContent.indexOf(n) >= 0 && !document.querySelector('.adm #view').classList.contains('loading'), cohortName);
  ok((await pn.locator('.adm .scope-line a').getAttribute('href')) === '#/sys/staff/trainees', 'new, course: one cohort, and its trainees are a screen of the commanders\' system here');
  await pn.locator('.adm #tabs a', { hasText: 'סקירה' }).click();
  await pn.locator('.adm .status').waitFor();
  ok((await pn.evaluate(() => location.hash)) === B8 + 'overview', 'new: a screen of the dashboard has an address of its own');
  ok((await pn.locator('.adm .mng-big').count()) === 1 && (await pn.locator('.adm .mng-kpi .kpi').count()) === 4 && (await pn.locator('.adm .chart .mng-bars').count()) === 1, 'new, overview: one large number, four beside it, and the chart');
  /* a contrast theme of Windows takes every ground away: the days of the chart are still seen */
  for (const colorScheme of ['dark', 'light']) {
    await pn.emulateMedia({ forcedColors: 'active', colorScheme });
    const [ground, bars] = await pn.evaluate(() => [getComputedStyle(document.body).backgroundColor, [...document.querySelectorAll('.adm .mng-bars i')].map((e) => getComputedStyle(e).backgroundColor)]);
    ok(bars.length > 1 && bars.every((c) => c !== ground), 'new, overview: the chart is seen in a ' + colorScheme + ' contrast theme', ground + ' ' + [...new Set(bars)].join(' '));
  }
  await pn.emulateMedia({ forcedColors: null, colorScheme: null });
  const insHref = await pn.locator('.adm .ins a').evaluateAll((l) => l.map((a) => a.getAttribute('href')));
  ok(insHref.length > 0 && insHref.every((x) => x.startsWith('#/sys/staff/') || x.startsWith(B8)), 'new, overview: an insight leads to its screen here (the commanders\' system or the dashboard): ' + insHref.join(' '), insHref.join(' '));
  ok((await pn.locator('.adm .status a').getAttribute('href')) === B8 + 'health', 'new, overview: the state of the system leads to the health screen');
  await pn.waitForFunction(() => !document.querySelector('.fx-enter'));   /* the screen has finished coming in (maslul/fx.js) */
  const day = pn.locator('.adm .card', { has: pn.locator('.chart') }).locator('.card-h small'), rest = await day.innerText();
  await pn.locator('.adm .chart [data-bar]').last().hover();
  await pn.waitForFunction((was) => document.querySelector('.adm .card-h small.num').textContent !== was, rest);
  ok(/\d+\.\d+: .*(למד|למדו)/.test(await day.innerText()), 'new, overview: a day of the chart tells its numbers, in the line above it: ' + (await day.innerText()));
  await pn.mouse.move(5, 5);
  /* another tab of the same browser writes progress: the open dashboard is not drawn again */
  await pn.evaluate(() => document.getElementById('adm').setAttribute('data-e2e', '1'));
  const other = await Na.context.newPage();
  await other.goto(WEB + '/maslul/#/sys');
  await other.evaluate(() => localStorage.setItem('campus:course:apollo:last', JSON.stringify({ t: Date.now() })));
  await pn.waitForTimeout(900);
  ok((await pn.locator('#adm[data-e2e="1"]').count()) === 1, 'new: a change from another tab does not redraw the open dashboard');
  await other.close();
  for (const t of ['overview', 'course', 'health', 'backend']) {
    await pn.goto(WEB + '/maslul/' + B8 + t);
    await ready(pn);
    await pn.locator('.adm #view .card').first().waitFor();
    await pn.waitForTimeout(250);
    await fits(pn, 'new ' + t + ', 1280');
    if (t === 'overview') await shot(pn, 'new-01-overview', false);
    if (t !== 'health') continue;
    ok((await pn.locator('.adm .chk').count()) >= 4, 'new, health: the checks of the system');
    /* what was opened stays open, and the keyboard stays where it was, when the numbers are read again */
    const log = pn.locator('.adm details', { hasText: 'יומן הפעולות' });
    await log.locator('summary').click();
    const did = await log.locator('td:first-child').evaluateAll((l) => l.map((x) => x.firstChild.textContent));
    ok(did.length > 0 && did.every((x) => /^[\u05d0-\u05ea]/.test(x)), 'new, health: every action in the log is said in words: ' + [...new Set(did)].join(', '));
    const asks = Na.calls.filter((c) => /admin_health/.test(c)).length;
    await log.locator('summary').focus();
    await pn.evaluate(() => document.getElementById('refresh').click());
    for (let i = 0; i < 40 && Na.calls.filter((c) => /admin_health/.test(c)).length === asks; i++) await pn.waitForTimeout(100);
    await ready(pn);
    ok(await log.evaluate((d) => d.open && d.querySelector('summary') === document.activeElement), 'new, health: a row that was opened stays open, with the keyboard on it, when the numbers are read again');
  }
  await pn.locator('.adm .live-bar').waitFor();
  ok(true, 'new, backend: the live structure of the backend');
  for (const w of [1024, 800]) {        /* the places of an admin are the most there are: they fit in the bar at these widths too */
    await pn.setViewportSize({ width: w, height: 900 });
    await pn.waitForTimeout(200);
    await fits(pn, 'new backend, ' + w);
    ok(await pn.evaluate(() => { const b = document.getElementById('bar'); return !!b && b.scrollWidth <= b.clientWidth + 1; }), 'new: the bar fits at ' + w);
  }
  await pn.setViewportSize({ width: 1280, height: 900 });
  /* leaving the backend screen stops asking the database every 10 seconds */
  await pn.locator('#bar .brand').click();
  await pn.locator('main.home').waitFor();
  const asked = Na.calls.filter((c) => /admin_structure/.test(c)).length;
  await pn.waitForTimeout(10600);
  ok(Na.calls.filter((c) => /admin_structure/.test(c)).length === asked, 'new: away from the backend screen, its live updates stop');
  await pn.locator('#bar [data-who]').click();
  await pn.locator('#whoMenu a[href="#/sys/admin"]').click();
  await ready(pn);
  ok((await ntabs(pn)).length === 4, 'new: from the home of the system to the dashboard and back in again');
  await pn.goto(WEB + '/maslul/#/sys/staff');
  await pn.locator('.stf .tabs .tab').last().waitFor();
  ok((await pn.locator('.stf .tabs .tab').last().getAttribute('href')) === '#/sys/admin', 'new: the commanders\' system leads to the dashboard in the same screens');
  await pn.locator('.stf .tabs .tab').last().click();
  await ready(pn);
  ok(true, 'new: and it opens');
  await pn.setViewportSize({ width: 390, height: 844 });
  for (const t of ['overview', 'course', 'health', 'backend']) {
    await pn.goto(WEB + '/maslul/' + B8 + t);
    await ready(pn);
    await pn.waitForTimeout(300);
    await fits(pn, 'new ' + t + ', 390');
  }
  await pn.locator('#bar [data-who]').click();
  ok((await pn.locator('#whoMenu .menu-i[aria-current="page"]').innerText()).trim() === 'לוח בקרה' && (await pn.locator('.tabbar .tab[href="#/sys/staff/today"]').count()) === 1, 'new, phone: the dashboard is marked under the letter, and the tab bar has the tab of the staff');
  await pn.keyboard.press('Escape');
  ok(away.length === 0, 'new: nothing is loaded from another site', [...new Set(away)].join(' '));
  await Na.context.close();
  /* one look, dark: what an old visit kept ("light") changes nothing */
  const Nl = await open(browser, { name: 'new admin, an old light choice', store: Object.assign({ 'campus:theme': 'light' }, NEW), session: S.admin }), pnl = Nl.page;
  await pnl.goto(WEB + '/maslul/' + B8 + 'course');
  await ready(pnl);
  ok((await pnl.evaluate(() => document.documentElement.getAttribute('data-theme'))) === 'dark', 'new: a browser that kept the old light choice gets the one dark look');
  await shot(pnl, 'new-02-course', false);
  await Nl.context.close();

  /* the lead: the course statistics of the cohort, from the commanders' system */
  const Nd = await open(browser, { name: 'new lead', store: NEW, session: S.lead }), pnd = Nd.page;
  await pnd.goto(WEB + '/maslul/#/sys/staff');
  await pnd.locator('.stf .tabs .tab').last().waitFor();
  ok((await pnd.locator('.stf .tabs .tab').last().getAttribute('href')) === B8 + 'course', 'new, lead: the course statistics are a screen of the same app');
  await pnd.locator('.stf .tabs .tab').last().click();
  await ready(pnd);
  const lt = await pnd.locator('.adm #tabs a:visible').evaluateAll((l) => l.map((a) => [a.getAttribute('href'), a.textContent.trim(), a.getAttribute('aria-current')]));
  ok((await ntabs(pnd)).join() === 'סטטיסטיקת' && lt[lt.length - 1][2] === 'page', 'new, lead: the course screen only, the marked one in the row of the commanders\' system');
  ok(lt.slice(0, -1).length > 2 && lt.slice(0, -1).every((x) => x[0].startsWith('#/sys/staff/') && !x[2]), 'new, lead: and the rest of that row stays where it was: ' + lt.map((x) => x[1]).join(', '));
  ok((await pnd.locator('.adm .adm-head h1').innerText()).trim() === 'מערכת המפקדים', 'new, lead: under the same name');

  ok((await pnd.locator('.adm .scope-line').innerText()).indexOf(cohortName) >= 0, 'new, lead: of the cohort');
  ok((await pnd.locator('#whoMenu .menu-i[aria-current="page"]').textContent()).trim() === 'סטטיסטיקת הקורס', 'new, lead: the menu under the letter marks the course statistics');
  ok((await pnd.locator('#bar a', { hasText: 'לוח בקרה' }).count()) === 0, 'new, lead: no dashboard in the menu');
  await Nd.context.close();

  /* a personal commander on a phone */
  const Nc = await open(browser, { name: 'new commander', phone: true, store: NEW, session: S.cmdA }), pnc = Nc.page;
  await pnc.goto(WEB + '/maslul/' + B8 + 'course');
  await ready(pnc);
  ok(/מוצגים רק 4 החניכים שהוצמדו אליך/.test(await pnc.locator('.adm .scope-line').innerText()), 'new, commander: only the trainees given to them');
  await fits(pnc, 'new commander course, 390');
  await shot(pnc, 'new-04-commander-phone', false);
  await Nc.context.close();

  /* a trainee, a visitor, and the pages that stay old */
  const Nt = await open(browser, { name: 'new trainee', store: NEW, session: S.yoav }), pnt = Nt.page;
  await pnt.goto(WEB + '/maslul/#/sys/admin');
  await pnt.locator('.adm #gate').waitFor();
  ok(/אין הרשאה/.test(await pnt.locator('.adm #gate').innerText()) && await pnt.locator('.adm #adm-app').isHidden(), 'new, trainee: no permission, nothing of the dashboard');
  ok(!Nt.calls.some((c) => /admin_dashboard|staff_course_stats/.test(c)), 'new, trainee: and no data is asked for');
  await Nt.context.close();
  const Nv = await open(browser, { name: 'new visitor', store: NEW }), pnv = Nv.page;
  await pnv.goto(WEB + '/maslul/#/sys/admin');
  await pnv.waitForTimeout(1200);
  ok(!Nv.files.some((u) => /dashboard\.js/.test(u)) && (await pnv.locator('#adm').count()) === 0, 'new, visitor: the dashboard is not even loaded');
  await Nv.context.close();
  const Nh = await open(browser, { name: 'new, old page kept', store: NEW, session: S.admin }), pnh = Nh.page;
  await pnh.goto(WEB + '/admin/#health');
  await pnh.locator('#view .page-title').waitFor();
  ok(/\/admin\/#health$/.test(pnh.url()), 'the page of the previous version stays itself (the site has no switch any more)');
  await Nh.context.close();
  const Nm = await open(browser, { name: 'new, demo', store: NEW }), pnm = Nm.page;
  await pnm.goto(WEB + '/admin/?demo');
  await pnm.locator('#view .page-title').waitFor();
  ok(/\/admin\/\?demo$/.test(pnm.url()), 'the demo data stay on the old page');
  await Nm.context.close();
} catch (e) {
  fails.push('stopped: ' + (e && e.message || e).split('\n')[0]);
  console.log(e);
} finally {
  await browser.close();
}
problems.forEach((p) => console.log('  ! ' + p));
console.log(`\n${pass} passed, ${fails.length} failed, ${problems.length} page problems. Screenshots: ${SHOTS}`);
process.exit(fails.length || problems.length ? 1 : 0);
