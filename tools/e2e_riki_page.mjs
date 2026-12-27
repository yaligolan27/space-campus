#!/usr/bin/env node
/* End-to-end check of the Riki page (campus/riki.js) in a real browser: who is allowed to talk to the AI service, and what the
   page says to everybody else.

     node tools/e2e_riki_page.mjs [--root DIR] [--shots DIR]        (DIR defaults to dist/ when it exists, else the committed site/)

   The script serves the built site itself. Nothing real is called: every address outside this computer is cut off, the service
   of Riki is played by the script, and for a "signed-in" browser the sign-in library is replaced by a few lines that hand back
   the session written to localStorage. No database, no key, no cost.
     1. a visitor        is told to sign in, gets a sign-in button, can still practise alone, and the page never calls the service
     2. a signed-in account: every call carries the account's access token, and a conversation works
     3. an account the service turns down (not registered, blocked, not in the course, sign-in expired): a clear line + one next step
     4. the service turns the account down in the middle of a conversation: the message is kept, and practice can go on alone
     5. a phone: the new lines fit the screen */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const ROOT = resolve(opt('--root') || (existsSync(join(here, 'dist', 'apollo', 'riki', 'index.html')) ? join(here, 'dist') : join(here, 'site')));
const SHOTS = opt('--shots');
const TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token', TOKEN = 'e2e.fake.token';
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
const BASE = 'http://127.0.0.1:' + server.address().port, PAGE = BASE + '/apollo/riki/';

/* the sign-in library, for a browser that "signed in": it only hands back what the test wrote to localStorage */
const FAKE_LIB = `window.supabase = { createClient: function () {
  function session() { try { return JSON.parse(localStorage.getItem(${JSON.stringify(TOKEN_KEY)})); } catch (e) { return null; } }
  function rows() { var q = { then: function (ok) { return Promise.resolve({ data: [], error: null }).then(ok); } };
    ['select', 'eq', 'in', 'upsert', 'order', 'limit'].forEach(function (m) { q[m] = function () { return q; }; }); return q; }
  var me = { profile: { full_name: 'נועה בדיקה', registered_at: '2026-12-01T08:00:00Z', status: 'active', role: 'student' }, enrollments: [], staff: [], is_admin: false };
  return {
    auth: { getSession: function () { return Promise.resolve({ data: { session: session() } }); },
      onAuthStateChange: function () { return { data: { subscription: { unsubscribe: function () {} } } }; },
      signInWithOAuth: function () { window.__signInAsked = (window.__signInAsked || 0) + 1; document.documentElement.dataset.signInAsked = '1'; return Promise.resolve({}); },
      signOut: function () { return Promise.resolve({}); } },
    schema: function () { return { rpc: function (fn) { return Promise.resolve({ data: fn === 'me' ? me : null, error: null }); }, from: rows }; }
  };
} };`;

let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) { pass++; console.log('  ok    ' + name); } else { fail++; console.log('  FAIL  ' + name + (detail ? '   ' + detail : '')); } }
const has = (text, part) => String(text || '').replace(/\s+/g, ' ').includes(part);

const browser = await chromium.launch();
/* Opens the page. `signedIn`: the browser holds a session. `service(action, body, headers)`: what the service of Riki answers,
   as { status, json }. Returns the page, the calls the service got, and every address outside this computer the page asked for. */
async function open({ signedIn = false, service = null, width = 1280 } = {}) {
  const phone = width <= 760;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone });
  if (signedIn) await ctx.addInitScript(([key, token]) => {
    localStorage.setItem(key, JSON.stringify({ access_token: token, user: { id: 'e2e00000-0000-4000-8000-000000000001', email: 'someone@example.com' } }));
  }, [TOKEN_KEY, TOKEN]);
  const page = await ctx.newPage();
  const calls = [], outside = [], errors = [];
  page.on('pageerror', (e) => errors.push(String(e && e.message)));
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, async (route) => {
    const req = route.request(), url = req.url();
    outside.push(req.method() + ' ' + url);
    if (!/\/functions\/v1\/riki$/.test(url) || !service) return route.abort();
    let body = {}; try { body = JSON.parse(req.postData() || '{}'); } catch (e) { /* stays empty */ }
    calls.push({ headers: req.headers(), body });
    const a = await service(body.action, body, req.headers());
    return route.fulfill({ status: a.status || 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(a.json) });
  });
  await page.route('**/admin/vendor/supabase.js', (route) => (signedIn ? route.fulfill({ contentType: 'text/javascript', body: FAKE_LIB }) : route.abort()));
  await page.route('**/admin/report-errors.js', (route) => route.fulfill({ contentType: 'text/javascript', body: '' }));
  await page.goto(PAGE, { waitUntil: 'load' });
  return { ctx, page, calls, outside, errors };
}
const statusText = (page) => page.locator('.rk-status').first().innerText();
async function settled(page) { await page.waitForFunction(() => { const s = document.querySelector('.rk-status'); return s && !s.classList.contains('wait'); }, null, { timeout: 15000 }); }
async function shot(page, name) { if (!SHOTS) return; await mkdir(SHOTS, { recursive: true }); await page.mouse.move(2, 2); await page.screenshot({ path: join(SHOTS, name + '.png'), fullPage: true }); }
const fits = (page) => page.evaluate(() => document.documentElement.scrollWidth <= Math.min(innerWidth, screen.width) + 1);
async function firstTopic(page) { await page.mouse.move(2, 2); await page.locator('.rk-trow').first().click(); await page.waitForSelector('.rk-choose'); }
async function startTeaching(page) { await page.getByRole('button', { name: 'להתחיל ללמד' }).click(); await page.waitForSelector('.rk-chat'); }
async function say(page, text) { await page.locator('#rk-in').fill(text); await page.locator('.rk-form button[type=submit]').click(); }
const ready = () => ({ json: { ready: true, model: 'test-model', left: { device: 60 } } });

try {
  /* ============ 1. a visitor ============ */
  console.log('1. a visitor (never signed in)');
  {
    const { ctx, page, calls, outside, errors } = await open();
    await settled(page);
    const t = await statusText(page);
    check('the status line says that talking to Riki needs a sign-in', has(t, 'כדי לדבר עם ריקי צריך להיכנס עם Google.'), t);
    check('and that practising alone is still possible', has(t, 'בינתיים אפשר לתרגל לבד'), t);
    check('a sign-in button is right there', (await page.locator('.rk-status .rk-status-step button', { hasText: 'כניסה עם Google' }).count()) === 1);
    check('the page says where the text goes before anything is typed', has(await page.locator('.rk-foot').innerText(), 'Anthropic'));
    await shot(page, 'visitor-home');
    await firstTopic(page);
    await settled(page);
    const privacy = await page.locator('.rk-privacy').innerText();
    check('choose screen: the privacy line names the outside service', has(privacy, 'Claude של Anthropic') && has(privacy, 'שירות בינה מלאכותית חיצוני'), privacy);
    check('choose screen: and asks not to write personal or classified information', has(privacy, 'אל תכתבו לריקי מידע אישי, מסווג או מבצעי'), privacy);
    check('choose screen: the sign-in line is shown here too', has(await statusText(page), 'צריך להיכנס עם Google'));
    await shot(page, 'visitor-choose');
    await startTeaching(page);
    check('a visitor gets the self-practice mode', has(await page.locator('.rk-status.off').first().innerText(), 'מצב תרגול עצמי'));
    await say(page, 'גם שינוי של כיוון המהירות הוא תאוצה.');
    await page.waitForFunction(() => document.querySelectorAll('.rk-bub.n').length >= 2, null, { timeout: 8000 });
    check('self-practice works: Riki asks her next fixed question', (await page.locator('.rk-bub.n').count()) >= 2);
    check('the page never called the service of Riki', calls.length === 0 && !outside.some((u) => /functions\/v1\/riki/.test(u)), outside.join(' | '));
    check('and never loaded the sign-in library or anything outside the site', outside.length === 0, outside.join(' | '));
    check('no script error on the page', errors.length === 0, errors.join(' | '));
    /* the button: the sign-in library cannot load here, so the page falls back to the account page, where the sign-in lives */
    await page.goto(PAGE, { waitUntil: 'load' }); await settled(page);
    await page.locator('.rk-status .rk-status-step button').click();
    await page.waitForURL(/\/account\/index\.html$/, { timeout: 8000 }).catch(() => {});
    check('the sign-in button leads to the account page when the sign-in library is not reachable', /\/account\/index\.html$/.test(page.url()), page.url());
    await ctx.close();
  }

  /* ============ 2. a signed-in account ============ */
  console.log('2. a signed-in account');
  {
    const { ctx, page, calls, errors } = await open({ signedIn: true, service: (action, body) => {
      if (action === 'status') return ready();
      if (action === 'turn') return { json: { say: 'רגע, אז גם כשהמהירות לא גדלה יש תאוצה?', note: 'שינוי כיוון הוא גם תאוצה', emotion: 'happy' } };
      return { status: 400, json: { error: 'bad_request' } };
    } });
    await settled(page);
    check('the status line says Riki is connected', has(await statusText(page), 'ריקי מחוברת'), await statusText(page));
    check('the status call carries the access token of the account', calls.length >= 1 && calls[0].headers.authorization === 'Bearer ' + TOKEN, JSON.stringify(calls[0] && calls[0].headers.authorization));
    check('and asks about this course', calls[0] && calls[0].body.action === 'status' && calls[0].body.course === 'apollo', JSON.stringify(calls[0] && calls[0].body));
    await firstTopic(page); await startTeaching(page);
    check('no self-practice banner for a connected account', (await page.locator('.rk-status.off').count()) === 0);
    await say(page, 'מהירות היא וקטור, ולכן גם שינוי בכיוון בלבד הוא תאוצה.');
    await page.waitForFunction(() => document.querySelectorAll('.rk-bub.n').length >= 2, null, { timeout: 8000 });
    const turn = calls.filter((c) => c.body.action === 'turn')[0];
    check('the turn carries the access token too', !!turn && turn.headers.authorization === 'Bearer ' + TOKEN);
    check('the turn carries the explanation and the topic', !!turn && has(turn.body.message, 'מהירות היא וקטור') && !!turn.body.chapter && !!turn.body.topic && !!turn.body.persona, JSON.stringify(turn && turn.body).slice(0, 300));
    check('Riki answers from the service', has(await page.locator('.rk-bub.n').last().innerText(), 'גם כשהמהירות לא גדלה'));
    check('and writes in her notebook', has(await page.locator('.rk-nb-list').innerText(), 'שינוי כיוון הוא גם תאוצה'));
    check('no script error on the page', errors.length === 0, errors.join(' | '));
    await shot(page, 'signed-in-chat');
    await ctx.close();
  }

  /* ============ 3. an account the service turns down ============ */
  console.log('3. an account the service turns down');
  const TURNED = [
    { why: 'register', answer: { json: { ready: false, why: 'register' } }, text: 'צריך להיכנס קודם לקמפוס', step: 'a', label: 'להיכנס לקמפוס' },
    { why: 'blocked', answer: { json: { ready: false, why: 'blocked' } }, text: 'הגישה של החשבון הזה נחסמה', step: null },
    { why: 'not_member', answer: { json: { ready: false, why: 'not_member' } }, text: 'ריקי פתוחה כרגע לחניכי הקורס ולסגל בלבד', step: null },
    { why: 'expired', answer: { status: 401, json: { error: 'expired' } }, text: 'פג תוקף הכניסה', step: 'button', label: 'כניסה עם Google' },
    { why: 'sign_in', answer: { status: 401, json: { error: 'sign_in' } }, text: 'צריך להיכנס עם Google', step: 'button', label: 'כניסה עם Google' },
  ];
  for (const c of TURNED) {
    const { ctx, page, errors } = await open({ signedIn: true, service: () => c.answer });
    await settled(page);
    const t = await statusText(page);
    check(c.why + ': the reason is said in plain words', has(t, c.text), t);
    check(c.why + ': practising alone is offered', has(t, 'בינתיים אפשר לתרגל לבד'), t);
    const steps = page.locator('.rk-status .rk-status-step ' + (c.step || '*'));
    if (!c.step) check(c.why + ': no button that would lead nowhere', (await page.locator('.rk-status .rk-status-step').count()) === 0);
    else check(c.why + ': one next step, "' + c.label + '"', (await steps.count()) === 1 && has(await steps.first().innerText(), c.label));
    if (c.why === 'register') check('register: the step leads to the account page', /account\/index\.html$/.test(await steps.first().getAttribute('href')));
    if (c.why === 'expired') {
      await steps.first().click();
      await page.waitForFunction(() => document.documentElement.dataset.signInAsked === '1', null, { timeout: 8000 }).catch(() => {});
      check('expired: the button starts the Google sign-in', (await page.evaluate(() => document.documentElement.dataset.signInAsked)) === '1');
    }
    check(c.why + ': no script error on the page', errors.length === 0, errors.join(' | '));
    await shot(page, 'turned-down-' + c.why);
    await ctx.close();
  }

  /* ============ 4. turned down in the middle of a conversation ============ */
  console.log('4. the sign-in runs out in the middle of a conversation');
  {
    const { ctx, page } = await open({ signedIn: true, service: (action) => (action === 'status' ? ready() : { status: 401, json: { error: 'expired' } }) });
    await settled(page); await firstTopic(page); await startTeaching(page);
    const msg = 'הכבידה בגובה תחנת החלל היא כמעט כמו על הקרקע.';
    await say(page, msg);
    await page.waitForSelector('.rk-bub.err', { timeout: 8000 });
    check('the chat says why Riki did not answer', has(await page.locator('.rk-bub.err').innerText(), 'פג תוקף הכניסה'));
    check('the explanation is back in the box, not lost', (await page.locator('#rk-in').inputValue()) === msg);
    check('a sign-in button is offered in the chat', (await page.locator('.rk-chat button', { hasText: 'כניסה עם Google' }).count()) === 1);
    const alone = page.locator('.rk-chat button', { hasText: 'להמשיך במצב תרגול עצמי' });
    check('and so is going on alone', (await alone.count()) === 1);
    await shot(page, 'expired-in-chat');
    await alone.click();
    await page.waitForSelector('.rk-status.off');
    check('going on alone opens the self-practice mode', has(await page.locator('.rk-status.off').first().innerText(), 'מצב תרגול עצמי'));
    await ctx.close();
  }

  /* ============ 5. a phone ============ */
  console.log('5. a phone (390 px)');
  {
    const { ctx, page } = await open({ width: 390 });
    await settled(page);
    check('home: no sideways scroll with the sign-in line', await fits(page));
    const box = await page.locator('.rk-status .rk-status-step button').boundingBox();
    check('home: the sign-in button is whole on the screen and big enough to tap', !!box && box.x >= 0 && box.x + box.width <= 391 && box.height >= 36, JSON.stringify(box));
    await shot(page, 'phone-visitor-home');
    await page.locator('.rk-trow').first().tap(); await page.waitForSelector('.rk-choose'); await settled(page);
    check('choose screen: no sideways scroll with the privacy line', await fits(page));
    await shot(page, 'phone-visitor-choose');
    await ctx.close();
  }
} catch (e) {
  fail++; console.log('  FAIL  the run stopped: ' + (e && e.stack || e));
} finally {
  await browser.close(); server.close();
}
console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
