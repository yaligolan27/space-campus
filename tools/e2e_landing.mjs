#!/usr/bin/env node
/* End-to-end check of the landing page of the campus (/welcome/: campus/landing.html, landing.css, landing.js).

     node tools/e2e_landing.mjs [--shots DIR]        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself and opens the real page in a browser. Nobody signs in: the sign-in library is replaced by a
   small stand-in that records what the page asked of it. No database is needed.
     1. a visitor, on a computer and on a phone, by day and by night: no errors, no sideways scroll, and every file the page
        loads comes from the folders that stay open to visitors (welcome/, assets/)
     2. day / night: the device's own setting at first, the button flips it and the site's shared choice is kept
     3. the simulation: the numbers are right, the slider, the keyboard and a drag of the satellite all move it
     4. the way in: every button says sign in or sign up and leads to the account page with ?next=/?ui=new (into the system,
        in the new design), one press goes straight to Google, a failed sign-in falls back to the plain link, and a
        signed-in person sees the same buttons and goes in through the account page without a second trip to Google
     5. 16 widths from a small phone to a wide screen: nothing is cut and nothing scrolls sideways */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null;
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
const BASE = 'http://127.0.0.1:' + server.address().port, PAGE = BASE + '/welcome/';

let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail ? '   ' + detail : '')); } }
if (SHOTS) await mkdir(SHOTS, { recursive: true });

/* The stand-in for assets/campus-auth.js (the real file steps aside when window.CampusAuth is already there).
   mode: 'go' = the sign-in starts and the browser would leave for Google, 'fail' = it is refused. note = the signed-in person. */
function standIn({ mode, note }) {
  window.__asked = [];
  window.CampusAuth = {
    hint: function () { return note; },
    signIn: function (o) { window.__asked.push(o || {}); return mode === 'fail' ? Promise.reject(new Error('refused')) : new Promise(function () {}); }
  };
}

const browser = await chromium.launch();
async function open({ width = 1440, height = 900, scheme = 'light', phone = false, auth = { mode: 'go', note: null }, stored = null } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, hasTouch: phone, isMobile: phone, reducedMotion: 'no-preference' });
  const page = await ctx.newPage();
  const errors = [], paths = [], outside = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== BASE) outside.push(r.url()); else paths.push(u.pathname); });
  await page.addInitScript(standIn, auth);
  if (stored) await page.addInitScript((t) => { try { localStorage.setItem('campus:theme', t); } catch (e) { /* ignore */ } }, stored);
  await page.goto(PAGE, { waitUntil: 'networkidle' });
  return { ctx, page, errors, paths, outside };
}
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const text = (page, sel) => page.evaluate((s) => document.querySelector(s).textContent.replace(/[⁦-⁩]/g, '').trim(), sel);

/* ---------- 1. a visitor: a computer and a phone, day and night ---------- */
const OPEN = /^\/(welcome\/|assets\/)/;
for (const [name, width, height, scheme, phone] of [['computer-day', 1440, 900, 'light', false], ['computer-night', 1440, 900, 'dark', false], ['phone-day', 390, 844, 'light', true], ['phone-night', 390, 844, 'dark', true]]) {
  const v = await open({ width, height, scheme, phone });
  check(name + ': no errors', v.errors.length === 0, v.errors.join(' | '));
  check(name + ': nothing loads from another site', v.outside.length === 0, v.outside.join(' '));
  const closed = v.paths.filter((p) => !OPEN.test(p));
  check(name + ': every file is in a folder open to visitors', closed.length === 0, closed.join(' '));
  check(name + ': the theme follows the device', await v.page.evaluate(() => document.documentElement.getAttribute('data-theme')) === scheme);
  check(name + ': no sideways scroll', await sideways(v.page) <= 0);
  check(name + ': one main heading', await v.page.locator('h1').count() === 1);
  const fonts = await v.page.evaluate(() => document.fonts.ready.then(() => document.fonts.check('700 20px Rubik')));
  check(name + ': the Rubik font is loaded from the site', fonts && v.paths.some((p) => /\/assets\/fonts\/Rubik-hebrew/.test(p)));
  const imgs = await v.page.evaluate(() => Array.from(document.images).filter((i) => !i.complete || !i.naturalWidth).map((i) => i.getAttribute('src')));
  check(name + ': every picture loaded', imgs.length === 0, imgs.join(' '));
  const small = await v.page.evaluate(() => Array.from(document.querySelectorAll('a.btn,button,.pill')).filter((b) => b.getClientRects().length && b.getBoundingClientRect().height < 44).map((b) => b.textContent.trim()));
  check(name + ': every button is at least 44 px tall', small.length === 0, small.join(' | '));
  if (SHOTS) await v.page.screenshot({ path: join(SHOTS, name + '.png'), fullPage: true });
  await v.ctx.close();
}

/* ---------- 2. day / night ---------- */
{
  const v = await open({ scheme: 'light' });
  const theme = () => v.page.evaluate(() => [document.documentElement.getAttribute('data-theme'), localStorage.getItem('campus:theme'), getComputedStyle(document.body).backgroundColor]);
  const before = await theme();
  check('theme: day at first, nothing saved yet', before[0] === 'light' && before[1] === null && before[2] === 'rgb(243, 246, 253)', before.join(' '));
  await v.page.click('#l-theme');
  const night = await theme();
  check('theme: the button turns the page to night and keeps the choice', night[0] === 'dark' && night[1] === 'dark' && night[2] === 'rgb(10, 15, 38)', night.join(' '));
  check('theme: the button says what it will do', await v.page.getAttribute('#l-theme', 'aria-label') === 'מעבר למצב בהיר');
  await v.page.click('#l-theme');
  check('theme: and back to day', (await theme())[0] === 'light');
  await v.ctx.close();
  const kept = await open({ scheme: 'light', stored: 'dark' });
  check('theme: a choice made elsewhere on the site wins over the device', await kept.page.evaluate(() => document.documentElement.getAttribute('data-theme')) === 'dark');
  await kept.ctx.close();
}

/* ---------- 3. the simulation ---------- */
{
  const v = await open();
  const p = v.page, read = async () => ({ alt: await text(p, '#ls-val'), period: await text(p, '#ls-period'), verdict: await text(p, '#ls-verdict'), good: await p.evaluate(() => document.getElementById('ls-vbox').classList.contains('good')) });
  const set = (n) => p.evaluate((x) => { const r = document.getElementById('ls-range'); r.value = x; r.dispatchEvent(new Event('input', { bubbles: true })); }, n);
  let s = await read();
  check('sim: starts at the height of the navigation satellites', s.alt === '20,200 ק״מ' && s.period === '11:58:42' && s.verdict === 'מקדים, 2 הקפות' && !s.good, JSON.stringify(s));
  const a1 = await p.getAttribute('#ls-st', 'transform'); await p.waitForTimeout(400); const a2 = await p.getAttribute('#ls-st', 'transform');
  check('sim: the Earth and its station turn', a1 !== a2, a1);
  await set(35700); s = await read();                         /* close enough: it settles on the exact height */
  check('sim: 35,786 km is one sidereal day, and the satellite stays overhead', s.alt === '35,786 ק״מ' && s.period === '23:56:04' && s.verdict === 'נשאר מעל התחנה' && s.good, JSON.stringify(s));
  check('sim: no line of words under the simulation (the user struck it out, 2026-12-14)', await p.locator('#ls-say, .sim-say').count() === 0);
  await set(42000); s = await read();
  check('sim: higher than that it falls behind', s.period === '29:24:57' && s.verdict === 'מפגר ב-67°', JSON.stringify(s));
  await set(30000); s = await read();
  check('sim: lower, it runs ahead', s.period === '19:10:51' && s.verdict === 'מקדים ב-89°', JSON.stringify(s));
  await p.focus('#ls-range'); await p.keyboard.press('ArrowLeft'); s = await read();
  check('sim: an arrow key is a step of 250 km', s.alt === '30,250 ק״מ', s.alt);
  check('sim: the slider says the result to a screen reader', /30,250 ק״מ, מקדים/.test((await p.getAttribute('#ls-range', 'aria-valuetext')).replace(/[⁦-⁩]/g, '')));
  await p.keyboard.press('Home'); s = await read();
  check('sim: Home is the lowest orbit', s.alt === '300 ק״מ' && /^מקדים, 1[56] הקפות$/.test(s.verdict), JSON.stringify(s));
  /* a drag of the satellite itself, with a real mouse */
  await set(20200); await p.waitForTimeout(80);
  const box = await p.evaluate(() => { const r = document.getElementById('ls-hit').getBoundingClientRect(), c = document.getElementById('ls-orbit').getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2, cx: c.x + c.width / 2, cy: c.y + c.height / 2 }; });
  await p.mouse.move(box.x, box.y); await p.mouse.down();
  await p.mouse.move(box.cx + (box.x - box.cx) * 1.3, box.cy + (box.y - box.cy) * 1.3, { steps: 6 });
  await p.mouse.up(); s = await read();
  const dragged = +s.alt.replace(/[^\d]/g, '');
  check('sim: dragging the satellite outwards raises it', dragged > 24000 && dragged < 34000, s.alt);
  check('sim: the hint leaves once the satellite was moved', await p.evaluate(() => getComputedStyle(document.querySelector('.sim-hint')).opacity === '0' || document.getElementById('ls-box').classList.contains('used')));
  check('sim: no errors', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();
  const calm = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const q = await calm.newPage(); await q.goto(PAGE, { waitUntil: 'networkidle' });
  const b1 = await q.getAttribute('#ls-st', 'transform'); await q.waitForTimeout(300);
  check('sim: stands still for a person who asked for less motion', b1 === await q.getAttribute('#ls-st', 'transform'));
  await calm.close();
}

/* ---------- 4. the way in ---------- */
{
  const WANT = BASE + '/account/?next=%2F%3Fui%3Dnew';
  const LABELS = ['כניסה', 'הרשמה', 'הרשמה עם חשבון Google', 'יש לי חשבון, כניסה', 'הרשמה עם חשבון Google', 'כבר נרשמתי, כניסה'];
  const ways = (page) => page.evaluate(() => Array.from(document.querySelectorAll('[data-signin]')).map((a) => ({ href: a.href, label: a.textContent.replace(/^G/, '').trim(), hidden: a.hidden })));
  const v = await open();
  const links = await ways(v.page);
  check('way in: six buttons, each a link to the account page that continues into the new design', links.length === 6 && links.every((l) => l.href === WANT), links.map((l) => l.href).join(' '));
  check('way in: every button says sign in or sign up', JSON.stringify(links.map((l) => l.label)) === JSON.stringify(LABELS), links.map((l) => l.label).join(' | '));
  check('way in: the header says "הקורסים", not "סוגי הקורסים"', (await v.page.locator('.lbar .pill[href="#kinds"]').textContent()).trim() === 'הקורסים' && !(await v.page.content()).includes('סוגי הקורסים'));
  await v.page.click('.lhero .btn.pri');
  await v.page.waitForTimeout(150);
  const asked = await v.page.evaluate(() => window.__asked);
  check('way in: one press starts the sign-in with Google, coming back to the account page', asked.length === 1 && asked[0].redirectTo === WANT, JSON.stringify(asked));
  check('way in: the pressed button shows it is working, and the page stays', await v.page.getAttribute('.lhero .btn.pri', 'aria-busy') === 'true' && v.page.url() === PAGE);
  await v.ctx.close();

  const f = await open({ auth: { mode: 'fail', note: null } });
  const asks = [];                                            /* the account page tidies ?next= out of the address, so look at what was asked for */
  f.page.on('request', (r) => { if (r.isNavigationRequest()) asks.push(r.url()); });
  await Promise.all([f.page.waitForURL(/\/account\//, { timeout: 5000 }).catch(() => {}), f.page.click('.signup .btn.white')]);
  await f.page.waitForLoadState('networkidle');
  check('way in: when the sign-in cannot start, the plain link takes over', asks.includes(WANT), asks.join(' ') || f.page.url());
  const kept = await f.page.evaluate(() => { try { return (JSON.parse(sessionStorage.getItem('campus-next') || 'null') || {}).to; } catch (e) { return null; } });
  check('way in: the account page remembers to continue into the system, in the new design', kept === '/?ui=new', String(kept));
  await f.ctx.close();

  const m = await open({ auth: { mode: 'go', note: { n: 'נועה', r: true, at: Date.now() + 1e9 } } });
  const mine = await ways(m.page);
  check('way in: a signed-in person sees the same sign-in and sign-up buttons, never "to the campus"', JSON.stringify(mine.map((l) => l.label)) === JSON.stringify(LABELS) && mine.every((l) => l.href === WANT && !l.hidden) && !/לקמפוס/.test(await m.page.locator('body').innerText()), JSON.stringify(mine));
  /* the page's own handler runs first; a listener on the document runs after it, sees what it did, and stops the trip */
  const press = await m.page.evaluate(() => new Promise((res) => {
    document.addEventListener('click', (e) => { const was = e.defaultPrevented; e.preventDefault(); res({ was, asked: window.__asked.length }); }, { once: true });
    document.querySelector('.lhero .btn.ghost').click();
  }));
  check('way in: signed in already, a press follows the link to the account page, with no second trip to Google', !press.was && press.asked === 0, JSON.stringify(press));
  await m.ctx.close();

  /* without scripts at all the page still explains itself and the buttons still lead in */
  const bare = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const n = await bare.newPage(); await n.goto(PAGE);
  check('way in: works without scripts', await n.locator('h1').isVisible() && (await n.getAttribute('.lhero .btn.pri', 'href')) === '../account/?next=%2F%3Fui%3Dnew');
  await bare.close();
}

/* ---------- 5. every width ---------- */
{
  const v = await open();
  for (const w of [320, 344, 360, 375, 390, 414, 480, 600, 700, 761, 820, 1000, 1180, 1280, 1440, 1920]) {
    await v.page.setViewportSize({ width: w, height: 800 });
    await v.page.waitForTimeout(60);
    const r = await v.page.evaluate(() => {
      const vw = document.documentElement.clientWidth, cut = [];
      document.querySelectorAll('h1,h2,h3,.btn,.pill,.fact,.sim,.chip,.need-i,.kind,.cc').forEach((e) => {
        if (!e.getClientRects().length) return;
        const b = e.getBoundingClientRect();
        if (b.left < -0.5 || b.right > vw + 0.5) cut.push(e.className || e.tagName);
      });
      return { side: document.documentElement.scrollWidth - vw, cut };
    });
    check('width ' + w + ': no sideways scroll, nothing cut', r.side <= 0 && r.cut.length === 0, JSON.stringify(r));
  }
  await v.ctx.close();
}

await browser.close();
server.close();
console.log((fail ? 'נכשל' : 'עבר') + ': עמוד הנחיתה, ' + pass + ' בדיקות עברו' + (fail ? ', ' + fail + ' נכשלו' : ''));
process.exit(fail ? 1 : 0);
