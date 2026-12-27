#!/usr/bin/env node
/* End-to-end check of the exams the staff open (docs/practice-exams.md, "מבחנים בשליטת הסגל") in the new screens, in a real
   browser, against a LOCAL database (never the cloud). The course checks its chapter and part exams on the server and the
   staff control them (settings.exam_control):

     1. a trainee: the chapter exam is locked (the exam screen, the end of the chapter)
     2. the senior staff (lead) open it for the cohort, in the commanders' system (#/sys/staff/exams)
     3. the trainee takes it (the home and the map say that it is open): questions from the server, the answers kept across a
        reload, sent at the end, one attempt only, and a round of practice on what was missed
     4. the personal commander gives a second chance ("מועד ב"), and sees only their own trainees
     5. the trainee takes the second chance; the lead closes the exam; a trainee who did not take it sees it closed
     6. the screens of the staff fit a phone

   Needs, all local (scripts/site-check.sh browser does all of it):
     - a fresh database with the migrations and the answer keys (scripts/db-deploy.sh), and the admin invitation of fresh_db
     - node tools/dev_backend.mjs --db <db> --port 8788      (the stand-in for Supabase)
     - the site built (bash tools/build_web.sh) and served on 8787 (node tools/dev_server.mjs dist --port 8787)
   Run:  node tools/e2e_exam_control.mjs --db postgresql://postgres:postgres@localhost:5432/campus_e2e [--shots <dir>]
   Every name in this file is made up. */
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const WEB = 'http://127.0.0.1:8787', BE = 'http://127.0.0.1:8788', SB = 'https://nnwacphiiwauzytzhsgw.supabase.co';
const TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const DB = arg('db', process.env.E2E_DB || 'postgresql://postgres:postgres@localhost:5432/campus_e2e');
const SHOTS = arg('shots', '/tmp/e2e-exam-control');
mkdirSync(SHOTS, { recursive: true });

let pass = 0; const fails = [], problems = [];
function ok(cond, label, why) { if (cond) { pass++; console.log('  ✓ ' + label); } else { fails.push(label); console.log('  ✗ ' + label + (why ? ' (' + String(why).slice(0, 300) + ')' : '')); } }
const sql = (q) => execFileSync('psql', [DB, '-X', '-At', '-v', 'ON_ERROR_STOP=1', '-c', q], { encoding: 'utf8' }).trim();
const post = (path, body) => fetch(BE + path, { method: 'POST', body: JSON.stringify(body) }).then((r) => r.json());

async function forward(route) {
  const req = route.request(), u = new URL(req.url()), headers = {};
  for (const k of ['authorization', 'apikey', 'content-profile', 'accept-profile', 'prefer', 'content-type']) { const v = await req.headerValue(k); if (v) headers[k] = v; }
  const r = await fetch(BE + u.pathname + u.search, { method: req.method(), headers, body: ['GET', 'HEAD', 'OPTIONS'].includes(req.method()) ? undefined : req.postData() });
  await route.fulfill({ status: r.status, headers: { 'content-type': r.headers.get('content-type') || 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, body: Buffer.from(await r.arrayBuffer()) });
}

/* ---------- the course, the cohort and the people ---------- */
sql(`update campus.courses set settings = settings || '{"grading": {"topic_quiz": "client", "unit_exam": "server", "part_exam": "server"}, "exam_control": true}' where course_id = 'apollo'`);
const PEOPLE = { lead: ['lea.lead@example.com', 'לאה סגל'], cmd: ['ron.cmd@example.com', 'רון מפקד'], tal: ['tal.exam@example.com', 'טל חניך'], noa: ['noa.exam@example.com', 'נועה חניכה'] };
sql(`insert into campus.invites (email, role) values ${Object.values(PEOPLE).map((p) => `('${p[0]}', 'student')`).join(', ')} on conflict do nothing`);
const S = {};
for (const [k, p] of Object.entries(PEOPLE)) S[k] = await post('/dev/session', { email: p[0], name: p[1] });
S.admin = await post('/dev/session', { email: 'yahli@example.com', name: 'יהלי מנהל' });
const cohort = sql(`select id from campus.cohorts where course_id = 'apollo' order by created_at limit 1`);
for (const [k, p] of Object.entries(PEOPLE)) sql(`update campus.profiles set full_name = '${p[1]}', registered_at = now() where id = '${S[k].user.id}'`);
sql(`insert into campus.course_staff (cohort_id, user_id, role) values ('${cohort}', '${S.lead.user.id}', 'lead'), ('${cohort}', '${S.cmd.user.id}', 'commander') on conflict do nothing`);
sql(`insert into campus.enrollments (user_id, cohort_id, status, commander_id) values ('${S.tal.user.id}', '${cohort}', 'approved', '${S.cmd.user.id}'), ('${S.noa.user.id}', '${cohort}', 'approved', null)`);
const enrTal = sql(`select id from campus.enrollments where user_id = '${S.tal.user.id}' and cohort_id = '${cohort}'`);

const browser = await chromium.launch();
async function open(who, o = {}) {
  const phone = !!o.phone;
  const context = await browser.newContext({ viewport: { width: phone ? 390 : 1280, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await context.route(SB + '/**', forward);
  await context.addInitScript(([k, v]) => { try { if (!localStorage.getItem(k)) localStorage.setItem(k, v); } catch (e) { /* ignore */ } }, [TOKEN_KEY, JSON.stringify(S[who])]);
  const page = await context.newPage();
  page.on('pageerror', (e) => problems.push(who + ': page error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) problems.push(who + ': console: ' + m.text().slice(0, 200)); });
  return { context, page };
}
const text = (page, sel) => page.locator(sel).first().innerText().then((t) => t.replace(/\u2060/g, '').replace(/\u00a0/g, ' '), () => '');      /* without the signs that hold two words on one line */
const until = async (page, fn, a, ms = 10000) => { try { await page.waitForFunction(fn, a, { timeout: ms }); return true; } catch (e) { return false; } };
const shot = (page, name) => page.screenshot({ path: `${SHOTS}/${name}.png` }).catch(() => {});
const h1 = (page, re) => until(page, (s) => new RegExp(s).test((document.querySelector('.stage h1') || {}).innerText || ''), re.source);

/* answers every question of an exam that is open on the screen (the first option, or 1 for a number), from question `from` on */
async function answer(page, n, stopAt = n) {
  for (let k = 0; k < stopAt; k++) {
    await page.waitForSelector('#ask .q-t');
    if (await page.locator('#main .opt').count()) await page.locator('#main .opt').first().click();
    else await page.locator('#main .numin input').fill('1');
    await page.waitForTimeout(60);
    await page.locator('#pfoot .btn').click();
  }
}
/* all of them right, by the key in the database: the way to the end of an exam that was passed */
async function right(page, user) {
  await page.waitForSelector('#ask .q-t');                             // the attempt has begun
  const keys = JSON.parse(sql(`select jsonb_agg(it.forms -> coalesce((i.x ->> 'v')::int, 0) order by i.k) from campus_private.attempt_serve s join campus.assessment_attempts a on a.id = s.attempt_id and a.user_id = '${user}' and a.status = 'started', jsonb_array_elements(s.items) with ordinality i(x, k) join campus_keys.items it on it.item_id = i.x ->> 'id' and it.rev = i.x ->> 'rev'`));
  for (const key of keys) {
    await page.waitForSelector('#ask .q-t');
    if (key.answer == null) await page.locator(`#main .opt[data-opt="${key.correct}"]`).click(); else await page.locator('#main .numin input').fill(String(key.answer));
    await page.waitForTimeout(60);
    await page.locator('#pfoot .btn').click();
  }
}
/* the same screen in a low window of a computer and on two phones: nothing sideways, and a picture of each to look at */
async function sizes(page, name, wait) {                               // wait: a lesson, which is opened again in every size
  const was = page.viewportSize(), wide = [];
  for (const [w, h] of [[1295, 600], [390, 844], [360, 640]]) {
    await page.setViewportSize({ width: w, height: h });
    if (wait) { await page.reload(); await page.waitForSelector(wait, { state: 'attached', timeout: 20000 }).catch(() => {}); }
    await page.waitForTimeout(wait ? 700 : 350);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - Math.min(innerWidth, screen.width));
    if (over > 1) wide.push(`${w}: ${over}`);
    await shot(page, `${name}-${w}`);
  }
  await page.setViewportSize(was);
  ok(!wide.length, name + ': fits a low window and two phones', wide.join(', '));
}

/* the same address again: a person comes back to it from another screen */
async function again(p, h) { await p.goto(WEB + '/maslul/#/sys'); await p.waitForTimeout(300); await p.goto(WEB + '/maslul/' + h); }

/* ---------- 1. locked ---------- */
console.log('1. חניך: המבחן נעול עד שהסגל פותח');
const T = await open('tal'), tp = T.page;
await tp.goto(WEB + '/maslul/#/sys/exam/ap01');
ok(await h1(tp, /המבחן עוד סגור/), 'the chapter exam is locked for a trainee until the staff open it', await text(tp, '#main'));
ok(/הסגל פותח כל מבחן למחזור/.test(await text(tp, '#main')), 'the screen says who opens it');
await sizes(tp, '01-locked');
await tp.goto(WEB + '/maslul/#/sys/lesson/ap01/sum');
await tp.waitForSelector('[data-exc]', { state: 'attached', timeout: 20000 }).catch(() => {});
const end = () => tp.evaluate(() => (document.querySelector('[data-exc]') || {}).textContent || '');
ok(/המבחן עוד סגור.*הסגל פותח כל מבחן למחזור/.test(await end()), 'the end of the chapter says that the exam is closed, and who opens it', await end());
ok(await tp.locator('[data-exc] a[href="#/sys/exam/ap01"]').count() === 0, 'and has no way into it');
await tp.goto(WEB + '/maslul/#/sys/lesson/ap01/sum/s4');           // the last part of the end of this chapter
await sizes(tp, '02-end', '[data-exc]');
await tp.goto(WEB + '/maslul/#/sys');
ok(await until(tp, () => /./.test(document.querySelector('.home .lead h1')?.innerText || '')) && !/פתוח/.test(await text(tp, '.home .lead h1')), 'the home of the course goes on with the learning', await text(tp, '.home .lead'));
const tries0 = sql(`select count(*) from campus.assessment_attempts where user_id = '${S.tal.user.id}'`);
ok(tries0 === '0', 'nothing was started on the server');

/* ---------- 2. the lead opens it ---------- */
console.log('2. סגל בכיר: פותח את המבחן למחזור');
const L = await open('lead'), lp = L.page;
await lp.goto(WEB + '/maslul/#/sys/staff/exams');
await lp.waitForSelector('.stf a.row[href="#/sys/staff/x/apollo-01"]', { timeout: 20000 }).catch(() => {});
ok(await lp.locator('.stf .tabs .tab[aria-current="page"]').innerText().catch(() => '') === 'מבחנים', 'the commanders\' system has a tab "מבחנים", marked');
ok(await lp.locator('.stf a.row[href^="#/sys/staff/x/apollo-"]').count() === 17, '13 chapter exams and 4 part exams, each a link', await lp.locator('.stf a.row').count());
ok(/סגור/.test(await text(lp, '.stf a.row[href="#/sys/staff/x/apollo-01"] .chip')), 'each exam says it is closed');
await shot(lp, '02-staff-list');
await lp.click('.stf a.row[href="#/sys/staff/x/apollo-01"]');
await lp.waitForSelector('.stf .ex-win input[type="datetime-local"]', { timeout: 10000 }).catch(() => {});
ok(await lp.locator('.stf .ex-win input[type="datetime-local"]').count() === 2, 'the lead sets when it opens and when it closes');
ok(await lp.locator('.stf .u-row').count() === 2, 'the lead sees both trainees of the cohort', await lp.locator('.stf .u-row').count());
await lp.locator('.stf button', { hasText: 'לפתוח למחזור' }).click();
ok(await until(lp, () => /פתוח עכשיו/.test(document.querySelector('.stf .pnl .chip')?.innerText || '')), 'after "לפתוח למחזור" the exam is open now', await text(lp, '.stf .pnl'));
ok(sql(`select count(*) from campus.exam_windows where cohort_id = '${cohort}' and assessment_id = 'apollo-01' and opens_at <= now() and closes_at > now() + interval '100 minutes'`) === '1', 'the window is in the database: from now, for two hours');
await shot(lp, '03-staff-opened');

/* ---------- 3. the trainee takes it ---------- */
console.log('3. חניך: נבחן פעם אחת, והתשובות נשמרות גם בטעינה מחדש');
await tp.reload();
ok(await until(tp, () => /מבחן התרגול של פרק 1 פתוח/.test((document.querySelector('.home .lead h1')?.innerText || '').replace(/\u00a0/g, ' '))), 'the home of the course now begins with the exam that is open, and until when', await text(tp, '.home .lead'));
ok(await tp.locator('.home .lead .btn[href="#/sys/exam/ap01"]').count() === 1 && await tp.locator('.home .lead .lnk').count() === 1, 'one button into it, and a way to go on learning');
await sizes(tp, '03-home');
await tp.goto(WEB + '/maslul/#/sys/course');
ok(await until(tp, () => /פתוח עכשיו/.test(document.querySelector('.course .tps')?.textContent || '')), 'the map of the course says that it is open', await text(tp, '.course .tps'));
await shot(tp, '03-map');
await tp.goto(WEB + '/maslul/#/sys/exam/part/p1');
ok(await h1(tp, /המבחן עוד סגור/), 'the exam of a part is still closed', await text(tp, '#main'));
await tp.goto(WEB + '/maslul/#/sys/exam/ap01');
ok(await h1(tp, /מבחן התרגול של פרק 1/), 'the exam opens with what to know before it', await text(tp, '#main'));
ok(/ויש ניסיון אחד/.test(await text(tp, '.done-s')) && /30 דקות/.test(await text(tp, '.done-s')) && /פתוח עד/.test(await text(tp, '.done-s .note')), 'one attempt, 30 minutes, until when', await text(tp, '.done-s'));
await sizes(tp, '03-intro');
await tp.click('[data-go]');
await tp.waitForSelector('#ask .q-t', { timeout: 15000 });
ok(/נשארו (29|30):\d\d/.test(await text(tp, '.ptop .left')), 'the clock of the server counts down in the header', await text(tp, '.ptop .left'));
ok(await tp.locator('#pfoot [data-act="check"], #pfoot [data-act="reveal"]').count() === 0, 'no checking after each question: the result comes at the end');
const first = await text(tp, '#main .q-t');
await answer(tp, 20, 5);
ok(await tp.locator('.ptop .steps i.d').count() === 5 && await tp.locator('.ptop .steps i.c').count() === 1, 'the line on top shows what was answered, and where we are');
await sizes(tp, '04-question');
await tp.locator('#pfoot .lnk').click();
ok(await tp.locator('#main .opt.sel, #main .numin input').count() === 1 && /שאלה 5 מתוך 20/.test(await text(tp, '#ask .kick')), 'the way back to the question before, with its answer');
await tp.waitForTimeout(1600);                                         // the answers are saved on the server
await tp.reload();
ok(await until(tp, () => /להמשיך במבחן/.test(document.querySelector('[data-go]')?.innerText || '')), 'after a reload: the same attempt goes on', await text(tp, '#main'));
await tp.click('[data-go]');
await tp.waitForSelector('#ask .q-t');
ok(await text(tp, '#main .q-t') === first && await tp.locator('#main .opt.sel, #main .numin input').count() === 1, 'the same questions, and the answer given is still marked');
ok(sql(`select count(*) from campus.assessment_attempts where user_id = '${S.tal.user.id}' and assessment_id = 'apollo-01'`) === '1', 'still one attempt in the database');
for (let k = 0; k < 19; k++) await tp.locator('#pfoot .btn').click();        // the answers of the first five are kept, the others are skipped
await tp.locator('#pfoot .btn').click();
ok(await h1(tp, /נשארו 15 שאלות/), 'before sending: which questions have no answer yet', await text(tp, '#main'));
await tp.locator('#pfoot .lnk').click();
ok(/שאלה 6 מתוך 20/.test(await text(tp, '#ask .kick')), 'and a way to the first of them', await text(tp, '#ask .kick'));
await answer(tp, 20, 15);
ok(await h1(tp, /ענית על כל השאלות/), 'all of them were answered', await text(tp, '#main'));
await sizes(tp, '05-before-send');
await tp.locator('#pfoot [data-act="send"]').click();
ok(await until(tp, () => /\d+ מתוך 20 תשובות נכונות/.test(document.querySelector('.done-s')?.innerText || ''), null, 15000), 'the result from the server: right answers out of 20', await text(tp, '#main'));
ok(/אינה ציון רשמי בקורס. הסגל רואה אותה/.test(await text(tp, '.done-s')) && await tp.locator('.ex-rev li').count() === 20, 'the result says it is not an official grade and that the staff see it, and the 20 questions can be gone over with their explanations');
ok(await tp.locator('.done-s .tally li').count() >= 4, 'how every topic went');
await sizes(tp, '06-result');
await tp.locator('.done-s .fold summary').click();
await tp.waitForTimeout(300);
await tp.screenshot({ path: `${SHOTS}/06-review.png`, fullPage: true });
ok(sql(`select count(*) from campus.assessment_attempts where user_id = '${S.tal.user.id}' and assessment_id = 'apollo-01' and graded_by = 'server' and status = 'submitted'`) === '1', 'one attempt, checked by the server');
await again(tp, '#/sys/exam/ap01');
ok(await h1(tp, /נבחנת במבחן הזה|עברת את המבחן/), 'opening it again: taken, with the result, and no second try', await text(tp, '#main'));
ok(await tp.locator('[data-go]').count() === 0, 'no button to start it again');
await sizes(tp, '07-taken');
await tp.locator('.done-s .btn[href="#/sys/exam/ap01/gaps"]').click();
await tp.waitForSelector('#ask .q-t');
ok(/נושא \d, צעד \d/.test(await text(tp, '#ask .kick')) && await tp.locator('#pfoot [data-act="reveal"]').count() === 1, 'what was missed can be practised, with other questions on the same steps', await text(tp, '#main'));
ok(sql(`select count(*) from campus.assessment_attempts where user_id = '${S.tal.user.id}'`) === '1', 'and that is not another attempt');
await tp.goto(WEB + '/maslul/#/sys/lesson/ap01/sum');
await tp.waitForSelector('[data-exc]', { state: 'attached', timeout: 20000 }).catch(() => {});
ok(/התוצאה שלך: \d+/.test(await end()) && await tp.locator('[data-exc] a[href="#/sys/exam/ap01"]').count() === 0, 'the end of the chapter shows the result, with no other try', await end());

/* ---------- 4. the commander gives a second chance ---------- */
console.log('4. מפקד אישי: מועד ב לחניך שלו');
const M = await open('cmd'), mp = M.page;
await mp.goto(WEB + '/maslul/#/sys/staff/x/apollo-01');
await mp.waitForSelector('.stf .u-row', { timeout: 20000 }).catch(() => {});
ok(await mp.locator('.stf .u-row').count() === 1 && /טל חניך/.test(await text(mp, '.stf .u-row')), 'a personal commander sees only their own trainee', await mp.locator('.stf .u-row').count());
ok(await mp.locator('.stf .ex-win').count() === 0, 'a personal commander does not open or close the exam');
await mp.locator(`.stf .u-row[data-k="p-${enrTal}"] button`, { hasText: 'לתת מועד ב' }).click();
await mp.waitForSelector('dialog.dlg[open]');
await mp.locator('dialog.dlg input:not([type])').first().fill('היה בתורנות ביום המבחן');
await mp.locator('dialog.dlg .f-actions .btn').first().click();
ok(await until(mp, () => /מועד ב פתוח/.test(document.querySelector('.stf .u-row .chip')?.innerText || '')), 'after "לתת מועד ב" the trainee has a second chance', await text(mp, '.stf .u-row'));
ok(/היה בתורנות ביום המבחן/.test(await text(mp, '.stf .u-row')) && /רון מפקד/.test(await text(mp, '.stf .u-row')), 'the reason and who gave it are shown');
ok(sql(`select count(*) from campus.exam_retakes where user_id = '${S.tal.user.id}' and reason = 'היה בתורנות ביום המבחן' and granted_by = '${S.cmd.user.id}'`) === '1', 'the second chance is in the database');
await shot(mp, '06-retake');

/* ---------- 5. the second chance, closing, and who missed it ---------- */
console.log('5. חניך: מועד ב, ואחר כך סגירה');
await again(tp, '#/sys/exam/ap01');
ok(await until(tp, () => /מועד ב.*\n*.*פתוח עד/s.test(document.querySelector('.done-s')?.innerText || '')), 'the exam says it is the second chance, and until when', await text(tp, '#main'));
await tp.click('[data-go]');
await right(tp, S.tal.user.id);
await tp.locator('#pfoot [data-act="send"]').click();
ok(await until(tp, () => /עברת את/.test(document.querySelector('.done-s h1')?.innerText || '') && /20 מתוך 20 תשובות נכונות/.test(document.querySelector('.done-s')?.innerText || ''), null, 15000), 'the second chance is checked and saved: all of it right, and passed', await text(tp, '#main'));
ok(await until(tp, () => document.querySelector('#bg')?.getAttribute('data-lid') === 'shut' && !!document.querySelector('.player .rim .now.held')), 'the photograph of the chapter goes back into its window, among the chapters');
await tp.waitForTimeout(1400);
await sizes(tp, '08-passed');
ok(sql(`select count(*) from campus.assessment_attempts where user_id = '${S.tal.user.id}' and assessment_id = 'apollo-01' and status = 'submitted'`) === '2', 'two attempts in all');
await again(tp, '#/sys/exam/ap01');
ok(await h1(tp, /נבחנת במבחן הזה|עברת את המבחן/), 'after the second chance there is no third');

await again(lp, '#/sys/staff/x/apollo-01');
await lp.waitForSelector('.stf .u-row', { timeout: 15000 }).catch(() => {});
await lp.locator('.stf button', { hasText: 'לסגור עכשיו' }).click();
await lp.waitForSelector('dialog.dlg[open]');
await lp.locator('dialog.dlg .f-actions .btn').first().click();
ok(await until(lp, () => /נסגר/.test(document.querySelector('.stf .pnl .chip')?.innerText || '')), 'the lead closes the exam', await text(lp, '.stf .pnl'));
const N = await open('noa'), np = N.page;
await np.goto(WEB + '/maslul/#/sys/exam/ap01');
ok(await h1(tp, /./) && await h1(np, /המבחן נסגר/), 'a trainee who did not take it sees it closed', await text(np, '#main'));
ok(/מועד ב/.test(await text(np, '.done-s')), 'and that a commander can give a second chance');

/* ---------- 6. a phone ---------- */
console.log('6. טלפון');
const P = await open('lead', { phone: true }), pp = P.page;
for (const h of ['#/sys/staff/exams', '#/sys/staff/x/apollo-01']) {
  await pp.goto(WEB + '/maslul/' + h);
  await pp.waitForSelector('.stf .pnl', { timeout: 15000 }).catch(() => {});
  const d = await pp.evaluate(() => ({ w: document.documentElement.scrollWidth, v: Math.min(innerWidth, screen.width) }));
  ok(d.w <= d.v + 1, `phone ${h}: no sideways scrolling (${d.w} > ${d.v})`);
}
await shot(pp, '07-phone');

/* ---------- 7. a course whose exams are not checked on the server, on a database that does not have the functions yet ---------- */
console.log('7. כבוי: המבחנים כמו שהיו, ושום קריאה לפונקציה שלא הותקנה');
sql(`update campus.courses set settings = settings - 'grading' - 'exam_control' where course_id = 'apollo'`);
sql('alter function campus.my_exams(text) rename to my_exams_off'); sql('alter function campus.staff_exams(uuid) rename to staff_exams_off');
const calls = [], O = await open('noa'), op = O.page, F = await open('lead'), fp = F.page;
for (const p of [op, fp]) p.on('request', (r) => { const m = /\/rpc\/(\w+)/.exec(r.url()); if (m) calls.push(m[1]); });
await op.goto(WEB + '/maslul/#/sys/exam/ap01');
ok(await until(op, () => /20 שאלות.*אפשר לנסות שוב/.test((document.querySelector('#main') || {}).innerText || '')), 'the exam of the chapter is open at any time and as many times as one likes, as before', await text(op, '#main'));
await op.goto(WEB + '/maslul/#/sys/lesson/ap01/sum');
ok(await until(op, () => /מבחן התרגול של הפרק/.test(document.body.textContent)) && await op.locator('[data-exc]').count() === 0, 'the end of a chapter does not speak of the staff');
await fp.goto(WEB + '/maslul/#/sys/staff');
await fp.waitForSelector('.stf .tabs .tab', { timeout: 15000 }).catch(() => {});
ok(await until(fp, () => !document.querySelector('.stf .app-load')) && calls.includes('grading_mode'), 'the commanders\' system asked whether the server checks the exams');
await fp.waitForTimeout(300);
ok(!/מבחנים/.test((await fp.locator('.stf .tabs .tab').allInnerTexts()).join()), 'and has no tab "מבחנים"', (await fp.locator('.stf .tabs .tab').allInnerTexts()).join());
ok(!calls.some((c) => /exams|exam_|retake|attempt_/.test(c)), 'nothing of the new functions was called', calls.join(' '));

await browser.close();
ok(problems.length === 0, 'no errors in the pages', problems.join(' | '));
console.log(`\n${pass} עברו, ${fails.length} נכשלו`);
if (fails.length) { console.log(fails.map((f) => '  - ' + f).join('\n')); process.exit(1); }
console.log('ALL EXAM CONTROL E2E PASSED');
