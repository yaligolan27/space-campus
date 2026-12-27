#!/usr/bin/env node
/* End-to-end check of the two-layer schedule: the real page, the real API code, two calendars and signed tokens. Nothing leaves this machine.

     node tools/e2e_schedule_layers.mjs [--shots DIR] [--course-ics FILE]        (run tools/build_web.sh first; reads dist/)

   One process plays three parts:
     the site      dist/ as static files, and /api/apollo-schedule answered by server/schedule-handler.mjs (the code Vercel runs)
     the calendars two iCal feeds: the trainees' (the built-in sample, or --course-ics FILE to look at a real plan) and a made-up staff one
     the sign-in   a stand-in for Supabase: public keys (JWKS) and campus.course_access(), answering a role per made-up account
   Then a browser opens the schedule page as a trainee, a lecturer, a personal commander and an admin, and checks what each one
   receives and sees. The trainee's and the lecturer's browsers must never receive a staff event, not even hidden in the answer. */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateKeyPairSync, sign } from 'node:crypto';
import { handle } from '../server/schedule-handler.mjs';
import { sampleIcs, wallToUtc, zoneDate } from '../server/schedule-core.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const opt = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const SHOTS = opt('--shots'), COURSE_FILE = opt('--course-ics');
const ROOT = resolve(here, 'dist');
const REAL_SB = 'https://nnwacphiiwauzytzhsgw.supabase.co', TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

/* ---------- made-up accounts ---------- */
const PEOPLE = {
  trainee: { sub: 'u-trainee', email: 'noa@example.com', access: { status: 'active', member: true, role: 'trainee' } },
  lecturer: { sub: 'u-lecturer', email: 'gil@example.com', access: { status: 'active', member: true, role: 'lecturer' } },
  commander: { sub: 'u-commander', email: 'cmd@example.com', access: { status: 'active', member: true, role: 'commander' } },
  admin: { sub: 'u-admin', email: 'yael@example.com', access: { status: 'active', member: true, role: 'admin' } },
};
const bySub = Object.fromEntries(Object.values(PEOPLE).map((p) => [p.sub, p]));
const keys = generateKeyPairSync('ec', { namedCurve: 'P-256' });
const jwk = { ...keys.publicKey.export({ format: 'jwk' }), kid: 'k1', alg: 'ES256', use: 'sig' };
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');

/* ---------- the staff calendar: made-up meetings (Israel time). A meeting every morning, from the Sunday of this week until four days
   from now: on a Friday the board still shows this week, and there must be enough of them in it, and some that are still to come ---------- */
const pad = (n) => String(n).padStart(2, '0');
function staffIcs(nowMs) {
  const t = zoneDate(nowMs), L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//apollo-course//e2e//HE'];
  const add = (dayOff, h1, m1, h2, m2, uid, title, desc) => {
    const d = new Date(Date.UTC(t.y, t.m - 1, t.d + dayOff));
    const z = (h, m) => new Date(wallToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), h, m, 0)).toISOString().replace(/[-:]|\.\d{3}/g, '');
    L.push('BEGIN:VEVENT', `UID:${uid}@staff`, `DTSTART:${z(h1, m1)}`, `DTEND:${z(h2, m2)}`, 'SUMMARY:' + title, ...(desc ? ['DESCRIPTION:' + desc] : []), 'END:VEVENT');
  };
  for (let i = -t.wd; i < 5; i++) add(i, 8, 15, 8, 45, 'morning' + i, 'ישיבת סגל בוקר', 'מעבר על היום');
  add(0, 23, 0, 23, 30, 'late', 'סיכום יום של הסגל', '');
  add(1, 14, 0, 15, 0, 'eval', 'הערכת חניכים', 'מפקדים אישיים בלבד');
  L.push('END:VCALENDAR', '');
  return L.join('\r\n');
}
const STAFF_TITLES = ['ישיבת סגל בוקר', 'סיכום יום של הסגל', 'הערכת חניכים'];

/* ---------- one server: site, API, calendars, sign-in stand-in ---------- */
let env = {};
const courseIcs = COURSE_FILE ? await readFile(COURSE_FILE, 'utf8') : null;
const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  const send = (status, type, body) => { res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' }); res.end(body); };
  try {
    if (url.pathname === '/cal/course.ics') return send(200, 'text/calendar', courseIcs || sampleIcs(Date.now()));
    if (url.pathname === '/cal/staff.ics') return send(200, 'text/calendar', staffIcs(Date.now()));
    if (url.pathname === '/sb/auth/v1/.well-known/jwks.json') return send(200, 'application/json', JSON.stringify({ keys: [jwk] }));
    if (url.pathname === '/sb/rest/v1/rpc/course_access') {
      const tok = String(req.headers.authorization || '').split(' ')[1] || '';
      let sub = '';
      try { sub = JSON.parse(Buffer.from(tok.split('.')[1], 'base64url').toString('utf8')).sub; } catch { /* no token */ }
      return send(200, 'application/json', JSON.stringify((bySub[sub] || {}).access || { status: 'none', member: false, role: null }));
    }
    if (url.pathname === '/api/apollo-schedule') {
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
      const r = await handle(new Request(url, { method: req.method, headers }), env);
      res.writeHead(r.status, Object.fromEntries(r.headers));
      return res.end(Buffer.from(await r.arrayBuffer()));
    }
    let p = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
    let file = join(ROOT, p);
    if (!file.startsWith(ROOT)) return send(403, 'text/plain', 'no');
    if ((await stat(file).catch(() => null))?.isDirectory()) file = join(file, 'index.html');
    return send(200, TYPES[extname(file)] || 'application/octet-stream', await readFile(file));
  } catch { send(404, 'text/plain', 'not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const WEB = `http://127.0.0.1:${server.address().port}`, SB = WEB + '/sb';
env = { APOLLO_CALENDAR_ICS: WEB + '/cal/course.ics', APOLLO_CALENDAR_STAFF_ICS: WEB + '/cal/staff.ics', SUPABASE_URL: SB, SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test' };

function sessionOf(p) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64({ alg: 'ES256', kid: 'k1', typ: 'JWT' });
  const body = b64({ iss: SB + '/auth/v1', aud: 'authenticated', role: 'authenticated', sub: p.sub, email: p.email, exp: now + 3600 });
  const sig = sign('sha256', Buffer.from(head + '.' + body), { key: keys.privateKey, dsaEncoding: 'ieee-p1363' }).toString('base64url');
  return { access_token: head + '.' + body + '.' + sig, refresh_token: 'r-' + p.sub, token_type: 'bearer', expires_in: 3600, expires_at: now + 3600,
    user: { id: p.sub, aud: 'authenticated', role: 'authenticated', email: p.email, app_metadata: {}, user_metadata: {} } };
}

/* ---------- the browser ---------- */
let pass = 0; const fails = [], problems = [];
const ok = (cond, name) => { if (cond) pass++; else { fails.push(name); console.log('  ✗ ' + name); } };
if (SHOTS) await mkdir(SHOTS, { recursive: true });
const browser = await chromium.launch();

async function visit(role, { width = 1280, height = 900 } = {}) {
  const phone = width <= 760;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, locale: 'he-IL', timezoneId: 'Asia/Jerusalem', isMobile: phone, hasTouch: phone });
  /* the real project is never called: the account button's background check gets "not signed in", the remote copy of the API is off */
  await context.route(REAL_SB + '/**', (route) => route.fulfill({ status: 401, contentType: 'application/json', body: '{"message":"test"}' }));
  await context.route('https://apollo-course-il.vercel.app/**', (route) => route.abort());
  if (PEOPLE[role]) await context.addInitScript(([k, v]) => { try { if (!localStorage.getItem(k)) localStorage.setItem(k, v); } catch (e) { /* ignore */ } }, [TOKEN_KEY, JSON.stringify(sessionOf(PEOPLE[role]))]);
  const page = await context.newPage();
  const answers = [];
  page.on('response', async (r) => { if (r.url().includes('/api/apollo-schedule')) { try { answers.push({ status: r.status(), text: await r.text() }); } catch { /* closed */ } } });
  page.on('pageerror', (e) => problems.push(`${role}: ${e.message}`));
  await page.goto(WEB + '/apollo-system/schedule/');
  return { context, page, answers };
}
const boardReady = (page) => page.locator('#sc-board:not([hidden]) .sc-view').first().waitFor();
const received = (answers) => answers.filter((a) => a.status === 200).map((a) => a.text).join('\n');
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth > Math.min(innerWidth, screen.width) + 1);

try {
  console.log('1. trainee: the course schedule, and nothing of the staff calendar');
  for (const role of ['trainee', 'lecturer']) {
    const V = await visit(role);
    await boardReady(V.page);
    await V.page.waitForTimeout(400);
    const raw = received(V.answers);
    ok(V.answers.some((a) => a.status === 200) && /"source":"calendar"/.test(raw), `${role}: the real schedule opens`);
    ok(STAFF_TITLES.every((t) => !raw.includes(t)) && !/staff/i.test(raw), `${role}: the browser received no staff event and no word of a staff calendar`);
    ok((await V.page.locator('.st-tag').count()) === 0 && (await V.page.locator('#sc-staff').count()) === 0, `${role}: no staff tag and no staff switch on the page`);
    ok(!/יומן הסגל/.test(await V.page.locator('#sc-foot').innerText()), `${role}: the footer says nothing about a staff calendar`);
    const stored = await V.page.evaluate(() => Object.keys(localStorage).filter((k) => k.indexOf('apollo:schedule') === 0).map((k) => k + '=' + localStorage.getItem(k)).join('\n'));
    ok(STAFF_TITLES.every((t) => !stored.includes(t)), `${role}: nothing of the staff calendar is stored on the device`);
    if (SHOTS && role === 'trainee') await V.page.screenshot({ path: join(SHOTS, 'layers-trainee-week.png'), fullPage: true });
    await V.context.close();
  }

  console.log('2. commander: both layers, staff meetings marked');
  {
    const V = await visit('commander');
    await boardReady(V.page);
    await V.page.locator('.ev.st').first().waitFor();
    const raw = received(V.answers);
    ok(/"staffLayer":"on"/.test(raw) && raw.includes('ישיבת סגל בוקר'), 'commander: the answer holds the staff layer');
    const tagged = await V.page.locator('.ev.st').count(), all = await V.page.locator('.ev').count();
    ok(tagged >= 5 && all > tagged, `commander, week: staff meetings are marked among the course sessions (${tagged} of ${all})`);
    ok(await V.page.locator('.ev.st').first().evaluate((b) => /סגל בלבד/.test(b.getAttribute('aria-label'))), 'commander: a staff block says "סגל בלבד" to a screen reader');
    ok(/רק סגל הקורס רואה/.test(await V.page.locator('#sc-foot').innerText()), 'commander: the footer explains the staff tag');
    ok(!(await sideways(V.page)), 'commander, week, 1280: no sideways scroll');
    if (SHOTS) await V.page.screenshot({ path: join(SHOTS, 'layers-commander-week.png'), fullPage: true });
    /* the details of a staff meeting */
    await V.page.locator('.ev.st').first().click();
    await V.page.locator('#sc-dlg[open]').waitFor();
    ok(/חניכים לא רואים/.test(await V.page.locator('#sc-dlg').innerText()) && (await V.page.locator('#sc-dlg .st-tag').count()) === 1, 'commander: the details say the trainees do not see this meeting');
    if (SHOTS) await V.page.screenshot({ path: join(SHOTS, 'layers-commander-dialog.png') });
    await V.page.keyboard.press('Escape');
    /* the switch: the board as the trainees see it */
    await V.page.locator('#sc-staff').click();
    ok((await V.page.locator('.ev.st').count()) === 0 && (await V.page.locator('.ev').count()) === all - tagged && (await V.page.locator('#sc-staff').getAttribute('aria-pressed')) === 'false', 'commander: the switch hides the staff meetings and nothing else');
    await V.page.locator('#sc-staff').click();
    ok((await V.page.locator('.ev.st').count()) === tagged, 'commander: the switch brings them back');
    /* what stays on the device */
    const stored = await V.page.evaluate(() => { const o = {}; Object.keys(localStorage).filter((k) => k.indexOf('apollo:schedule') === 0).forEach((k) => { o[k] = localStorage.getItem(k); }); return o; });
    ok(STAFF_TITLES.every((t) => !(stored['apollo:schedule:last'] || '').includes(t)) && /"source":"calendar"/.test(stored['apollo:schedule:last'] || ''), 'commander: the offline copy is kept without the staff layer');
    ok((stored['apollo:schedule:seen:calendar:staff'] || '').includes('ישיבת סגל בוקר') && !stored['apollo:schedule:seen:calendar'], 'commander: the "what changed" memory of the staff view has its own key');
    await V.context.close();
  }

  console.log('3. the same device, then a trainee signs in');
  {
    const V = await visit('commander');
    await boardReady(V.page);
    await V.page.locator('.ev.st').first().waitFor();
    /* the commander leaves without signing out; a trainee's session replaces theirs in the same browser */
    await V.page.evaluate(([k, v]) => localStorage.setItem(k, v), [TOKEN_KEY, JSON.stringify(sessionOf(PEOPLE.trainee))]);
    await V.page.reload();
    await boardReady(V.page);
    await V.page.waitForTimeout(600);
    ok((await V.page.locator('.st-tag').count()) === 0 && (await V.page.locator('.sc-changes:not([hidden]) li').count()) === 0, 'trainee after a commander: no staff meeting, and none listed as "cancelled"');
    const stored = await V.page.evaluate(() => Object.keys(localStorage).filter((k) => k.indexOf('apollo:schedule') === 0).map((k) => k + '=' + localStorage.getItem(k)).join('\n'));
    ok(STAFF_TITLES.every((t) => !stored.includes(t)), 'trainee after a commander: the device holds nothing of the staff calendar');
    await V.context.close();
  }

  console.log('4. admin on a phone: day view');
  {
    const V = await visit('admin', { width: 390, height: 800 });
    await boardReady(V.page);
    await V.page.locator('.dy-ev.st').first().waitFor();
    ok((await V.page.locator('.dy-ev.st .st-tag').count()) >= 1, 'admin, phone: staff meetings carry the tag in the day list');
    ok(!(await sideways(V.page)), 'admin, phone 390: no sideways scroll');
    if (SHOTS) await V.page.screenshot({ path: join(SHOTS, 'layers-admin-phone.png'), fullPage: true });
    await V.page.setViewportSize({ width: 320, height: 700 });
    await V.page.waitForTimeout(300);
    ok(!(await sideways(V.page)), 'admin, phone 320: no sideways scroll');
    await V.context.close();
  }

  console.log('5. the staff calendar is down, or not set yet');
  {
    env = { ...env, APOLLO_CALENDAR_STAFF_ICS: WEB + '/cal/none.ics' };
    let V = await visit('commander');
    await boardReady(V.page);
    await V.page.waitForTimeout(400);
    ok(/יומן הסגל לא נקרא כרגע/.test(await V.page.locator('#sc-foot').innerText()) && (await V.page.locator('.ev').count()) > 0 && (await V.page.locator('.st-tag').count()) === 0, 'staff calendar down: the course schedule still shows, with a note for the staff');
    await V.context.close();
    const { APOLLO_CALENDAR_STAFF_ICS: _drop, ...rest } = env; env = rest;
    V = await visit('admin');
    await boardReady(V.page);
    await V.page.waitForTimeout(400);
    ok(/יומן הסגל עוד לא חובר/.test(await V.page.locator('#sc-foot').innerText()), 'no staff calendar yet: the staff are told so');
    await V.context.close();
  }
} catch (e) {
  fails.push('stopped: ' + String((e && e.message) || e).split('\n')[0]);
  console.log(e);
} finally {
  await browser.close();
  server.close();
}
if (problems.length) { console.log('\npage problems:'); [...new Set(problems)].forEach((p) => console.log('  ! ' + p)); }
console.log(`\n${pass} checks passed, ${fails.length} failed` + (problems.length ? `, ${new Set(problems).size} page problems` : ''));
process.exit(fails.length || problems.length ? 1 : 0);
