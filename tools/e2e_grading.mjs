#!/usr/bin/env node
/* End-to-end check of server grading (docs/practice-exams.md) in a real browser, against a LOCAL database (never the cloud):
   a topic practice quiz, a chapter practice exam (with a reload in the middle, which must continue the same attempt) and a
   part practice exam, on a site built with every kind of test checked by the server.

   Needs, all local (scripts/site-check.sh browser does all of it):
     - a fresh database with the migrations and the answer keys (scripts/db-deploy.sh loads them)
     - node tools/dev_backend.mjs --port 8788          (the stand-in for Supabase)
     - a site built for server grading, served on 8787:
         CAMPUS_GRADING=server python3 tools/build.py && bash tools/build_web.sh && node tools/dev_server.mjs dist --port 8787
       (then python3 tools/build.py again, so site/ goes back to what the repo holds)
     - Playwright
   Run:  node tools/e2e_grading.mjs --db postgresql://postgres:postgres@localhost:5432/campus_e2e [--shots <dir>]
   Every name in this file is made up. */
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const WEB = process.env.E2E_WEB || 'http://127.0.0.1:8787', BE = process.env.E2E_BE || 'http://127.0.0.1:8788', SB = 'https://nnwacphiiwauzytzhsgw.supabase.co';
const TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const DB = arg('db', process.env.E2E_DB || 'postgresql://postgres:postgres@localhost:5432/campus_e2e');
const SHOTS = arg('shots', '/tmp/e2e-grading');
mkdirSync(SHOTS, { recursive: true });

let pass = 0; const fails = [], problems = [];
function ok(cond, label) { if (cond) { pass++; console.log('  ✓ ' + label); } else { fails.push(label); console.log('  ✗ ' + label); } }
const sql = (q) => execFileSync('psql', [DB, '-X', '-At', '-v', 'ON_ERROR_STOP=1', '-c', q], { encoding: 'utf8' }).trim();
const post = (path, body) => fetch(BE + path, { method: 'POST', body: JSON.stringify(body) }).then((r) => r.json());

async function forward(route) {
  const req = route.request(), u = new URL(req.url()), headers = {};
  for (const k of ['authorization', 'content-profile', 'accept-profile', 'prefer', 'content-type']) { const v = await req.headerValue(k); if (v) headers[k] = v; }
  const r = await fetch(BE + u.pathname + u.search, { method: req.method(), headers, body: ['GET', 'HEAD', 'OPTIONS'].includes(req.method()) ? undefined : req.postData() });
  await route.fulfill({ status: r.status, headers: { 'content-type': r.headers.get('content-type') || 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }, body: Buffer.from(await r.arrayBuffer()) });
}

// the database is set to check every kind of test of the course on the server, and a trainee is invited
sql(`update campus.courses set settings = settings || '{"grading": "server"}' where course_id = 'apollo'`);
sql(`insert into campus.invites (email, role) values ('dana.grading@example.com', 'student') on conflict do nothing`);
const S = await post('/dev/session', { email: 'dana.grading@example.com', name: 'דנה בדיקה' });
const uid = S.user.id;

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
await context.route(SB + '/**', forward);
await context.addInitScript(([k, v]) => { try { if (!localStorage.getItem(k)) localStorage.setItem(k, v); } catch (e) { /* ignore */ } }, [TOKEN_KEY, JSON.stringify(S)]);
const page = await context.newPage();
page.on('pageerror', (e) => problems.push('page error: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) problems.push('console: ' + m.text().slice(0, 200)); });
const until = async (fn, arg, ms = 8000) => { try { await page.waitForFunction(fn, arg, { timeout: ms }); return true; } catch (e) { return false; } };

console.log('פרק 1: הדף בלי מפתח תשובות');
await page.goto(WEB + '/apollo/01-orbital-mechanics/index.html');
await page.waitForSelector('.quiz[data-quiz] button.btn');
const leak = await page.evaluate(() => {
  const D = window.Campus && JSON.parse(document.getElementById('chapter-data').textContent), Q = D.questions, bad = [];
  const ids = [].concat(...Object.values(D.quizzes).map((z) => z.questions), D.exam.pool);
  ids.forEach((id) => { const s = JSON.stringify(Q[id]); if (/"correct"|"why"|"explanation"|"answer"|"tolerance"/.test(s)) bad.push(id); });
  const first = {};
  ids.forEach((id) => { if (Q[id].type === 'mcq') first[id] = Q[id].options[0].text; });
  return { n: ids.length, bad: bad.length, grading: D.meta.grading, first };
});
const SRC = JSON.parse(readFileSync(new URL('../courses/apollo/chapters/01-orbital-mechanics/chapter.json', import.meta.url), 'utf8')).questions;
const firstIsRight = Object.entries(leak.first).filter(([id, t]) => ((SRC[id].options || []).find((o) => o.correct) || {}).text === t).length;
ok(firstIsRight < Object.keys(leak.first).length * 0.5,
   `סדר האפשרויות בדף לא מסגיר את הנכונה: היא ראשונה ב-${firstIsRight} מתוך ${Object.keys(leak.first).length} שאלות`);
ok(leak.n > 50 && leak.bad === 0, `אף אחת מ-${leak.n} שאלות המבחנים בדף לא מגלה את התשובה (${leak.bad} מגלות)`);
ok(leak.grading && leak.grading.topic_quiz === 'server' && leak.grading.unit_exam === 'server', 'הדף יודע שהמבחנים שלו נבדקים בשרת');

console.log('מבחן תרגול של נושא');
const quiz = page.locator('.quiz[data-quiz="t1"]');
await quiz.locator('button.btn').first().click();
let answeredQ = 0;
for (let i = 0; i < 12; i++) {
  if (await quiz.locator('.score').count()) break;
  await until((n) => n.querySelector('.q-opt:not([disabled]), .q-row input:not([disabled])') || n.querySelector('.score'), await quiz.elementHandle());
  if (await quiz.locator('.score').count()) break;
  const kind = await quiz.evaluate((n) => (n.querySelector('.q-opt:not([disabled])') ? 'mcq' : 'num'));
  if (kind === 'mcq') await quiz.locator('.q-opt').first().click();
  else { await quiz.locator('.q-row input').fill('1'); await quiz.locator('.q-row button').click(); }
  const got = await until((n) => /נכון\.|לא מדויק\./.test(n.querySelector('.q-fb').textContent), await quiz.elementHandle());
  if (got) answeredQ++;
  if (i === 0) await quiz.screenshot({ path: `${SHOTS}/1-quiz-feedback.png` });
  await quiz.locator(':scope > button.btn').last().click();
}
await until((n) => !!n.querySelector('.score'), await quiz.elementHandle());
ok(answeredQ === 8, `כל 8 השאלות קיבלו משוב מהשרת (${answeredQ})`);
const shown = await quiz.locator('.score').innerText().catch(() => '');
const row = sql(`select score || '|' || graded_by || '|' || status || '|' || total from campus.assessment_attempts where user_id = '${uid}' and assessment_id = 'apollo-01/t1' and status = 'submitted'`);
const [score, by, status, total] = row.split('|');
ok(by === 'server' && status === 'submitted' && total === '8', 'הניסיון נבדק בשרת ונסגר');
ok(shown.includes(Math.round(+score * 100) + '%'), `התוצאה בדף (${shown.trim()}) היא התוצאה שהשרת חישב (${score})`);
ok(+sql(`select count(*) from campus.review_log where user_id = '${uid}' and engine = 'server' and source = 'quiz'`) === 8, 'יומן התשובות: 8 שורות מהשרת');
const local = await page.evaluate(() => JSON.parse(localStorage.getItem('campus:apollo-01:quiz:t1')));
ok(Math.abs(local - +score) < 1e-6, 'המפתח בדפדפן (לדף הקורס ולמערכת המפקדים) נכתב מהתוצאה של השרת');
await quiz.screenshot({ path: `${SHOTS}/2-quiz-result.png` });

console.log('מבחן תרגול מסכם של הפרק, עם טעינה מחדש באמצע');
const exam = page.locator('.exam');
await exam.scrollIntoViewIfNeeded();
await exam.locator('button.btn').first().click();
await until(() => document.querySelectorAll('.exam .q').length >= 20);
ok(await exam.locator('.q').count() === 20, 'מבחן הפרק: 20 שאלות מהשרת');
ok(/זמן שנותר: (29|30):/.test(await exam.locator('.timer').innerText()), 'השעון מתחיל מהזמן שהשרת נתן');
// answers to the first 6 questions, then the autosave would run; here the save is asked for directly, as the timer would
for (let i = 0; i < 6; i++) {
  const q = exam.locator('.q').nth(i);
  if (await q.locator('.q-opt').count()) await q.locator('.q-opt').first().click(); else await q.locator('input').fill('1');
}
const attemptId = sql(`select id from campus.assessment_attempts where user_id = '${uid}' and assessment_id = 'apollo-01' and status = 'started'`);
await page.evaluate(async (a) => {
  const o = {}; document.querySelectorAll('.exam .q').forEach((c) => { if (c._answer) o[c._it.id] = c._answer; });
  await window.CampusAuth.rpc('attempt_save', { p_attempt: +a, p_answers: o });
}, attemptId);
await page.reload();
await page.locator('.exam button.btn').first().click();
await until(() => document.querySelectorAll('.exam .q').length >= 20);
const resumed = await page.evaluate(() => ({ note: /ממשיכים את המבחן/.test(document.querySelector('.exam').textContent), sel: document.querySelectorAll('.exam .q-opt.sel').length + Array.from(document.querySelectorAll('.exam .q-row input')).filter((x) => x.value !== '').length }));
ok(resumed.note && resumed.sel === 6, `אחרי טעינה מחדש: אותו ניסיון, ו-6 התשובות שנשמרו חזרו (${resumed.sel})`);
ok(sql(`select count(*) from campus.assessment_attempts where user_id = '${uid}' and assessment_id = 'apollo-01'`) === '1', 'טעינה מחדש לא פתחה ניסיון חדש');
await exam.screenshot({ path: `${SHOTS}/3-exam-resumed.png` });
await exam.locator(':scope > button.btn').last().click();
await until(() => !!document.querySelector('.exam .score'), null, 10000);
const er = sql(`select score || '|' || right_count || '|' || total from campus.assessment_attempts where id = ${attemptId}`).split('|');
ok(+er[2] === 20 && (await exam.locator('.score').innerText()).includes('תוצאה: ' + Math.round(+er[0] * 100)), `התוצאה בדף היא של השרת (${er[1]} מתוך 20)`);
const rows = await exam.locator('table.breakdown tr').count();
ok(rows >= 4, 'פירוט לפי נושא');
const review = await exam.evaluate((n) => Array.from(n.querySelectorAll('.q .q-fb')).map((f) => f.textContent));
ok(review.length === 20 - +er[1] && review.every((t) => t.trim().length > 20 && !/התשובה:/.test(t)),
   `לכל שאלה שלא נענתה נכון: ההסבר מהשרת, בלי התשובה הנכונה, כמו היום (${review.length})`);
await exam.screenshot({ path: `${SHOTS}/4-exam-result.png` });

console.log('מבחן תרגול מסכם של חלק ב');
await page.goto(WEB + '/apollo/exam-p2/index.html');
await page.locator('#exam button.btn').first().click();
await until(() => document.querySelectorAll('#exam .q').length >= 20);
const units = await page.evaluate(() => Array.from(document.querySelectorAll('#exam .q-kicker')).map((k) => (k.textContent.match(/פרק (\d+)/) || [])[1]));
ok(units.length === 20 && units.filter((u) => u === '6').length === 10 && units.filter((u) => u === '7').length === 10, 'מבחן חלק ב: 10 שאלות מכל פרק, בסדר הפרקים');
await page.evaluate(() => document.querySelectorAll('#exam .q').forEach((q) => { const o = q.querySelector('.q-opt'); if (o) o.click(); else { const i = q.querySelector('input'); i.value = '1'; i.dispatchEvent(new Event('input', { bubbles: true })); } }));
await page.locator('#exam section > button.btn').last().click();
await until(() => !!document.querySelector('#exam .score'), null, 10000);
const pr = sql(`select score || '|' || graded_by from campus.assessment_attempts where user_id = '${uid}' and assessment_id = 'apollo-p2' and status = 'submitted'`).split('|');
ok(pr[1] === 'server' && (await page.locator('#exam .score').innerText()).includes('תוצאה: ' + Math.round(+pr[0] * 100)), 'מבחן החלק נבדק בשרת, והדף מראה את התוצאה שלו');
ok(await page.locator('#exam table.breakdown tr').count() === 3, 'פירוט לפי פרק');
const partWrong = +sql(`select total - right_count from campus.assessment_attempts where user_id = '${uid}' and assessment_id = 'apollo-p2' and status = 'submitted'`);
const partReview = await page.evaluate(() => Array.from(document.querySelectorAll('#exam .q .q-fb')).filter((f) => /התשובה:/.test(f.textContent)).length);
ok(partWrong > 0 && partReview === partWrong, `מבחן חלק: לכל שאלה שלא נענתה נכון גם התשובה הנכונה (${partReview} מתוך ${partWrong})`);
const partKey = await page.evaluate(() => JSON.parse(localStorage.getItem('campus:apollo-p2:exam')));
ok(partKey && Math.abs(partKey.score - +pr[0]) < 1e-6, 'המפתח בדפדפן נכתב מהתוצאה של השרת');
await page.screenshot({ path: `${SHOTS}/5-part-exam-result.png`, fullPage: false });

console.log('מערכת המפקדים: כרטיס החניכה');
const App_pct = (x) => String(Math.round(x * 100));
// dana joins a cohort, and then writes a better result for the chapter exam straight into the synced key
sql(`insert into campus.cohorts (id, name, course_id) values ('e2e0c000-0000-4000-8000-0000000000a1', 'מחזור בדיקת המבחנים', 'apollo') on conflict do nothing`);
const enr = sql(`insert into campus.enrollments (user_id, cohort_id, status) values ('${uid}', 'e2e0c000-0000-4000-8000-0000000000a1', 'approved') returning id`).split('\n')[0];
sql(`update campus.user_state set value = '{"score": 1, "best": 1, "passed": true}' where user_id = '${uid}' and key = 'campus:apollo-01:exam'`);
const A = await post('/dev/session', { email: 'yahli@example.com', name: 'יהלי מנהל' });
const staff = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
await staff.route(SB + '/**', forward);
await staff.addInitScript(([k, v]) => { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }, [TOKEN_KEY, JSON.stringify(A)]);
const sp = await staff.newPage();
sp.on('pageerror', (e) => problems.push('staff: ' + String(e).slice(0, 200)));
await sp.goto(WEB + '/apollo-system/staff/#t/' + enr);
await sp.getByRole('heading', { name: 'דנה בדיקה' }).waitFor({ timeout: 15000 });
const exRows = await sp.locator('table.ex tbody tr').evaluateAll((rs) => rs.map((r) => Array.from(r.cells).map((c) => c.textContent.trim())));
const ch1 = exRows.find((r) => /מכניקה מסלולית/.test(r[0])) || [];
const want = App_pct(+er[0]);
ok(exRows.length === 2 && ch1[1] === want && ch1[2] === want,
   `בכרטיס: התוצאה של מבחן הפרק מהשרת (${want}), לא מה שנכתב בדפדפן (100)`);
ok(/בלי השגחה, והתוצאה מחושבת בשרת/.test(await sp.locator('#view').innerText()), 'בכרטיס כתוב שהתוצאות חושבו בשרת, ושאין השגחה');
await sp.screenshot({ path: `${SHOTS}/6-staff-card.png`, fullPage: false });

ok(problems.length === 0, 'אין שגיאות בדף' + (problems.length ? ': ' + problems.slice(0, 3).join(' | ') : ''));
await browser.close();
sql(`update campus.courses set settings = settings - 'grading' where course_id = 'apollo'`);
console.log(fails.length ? `${fails.length} FAILED, ${pass} passed` : `ALL ${pass} GRADING E2E CHECKS PASSED`);
process.exit(fails.length ? 1 : 0);
