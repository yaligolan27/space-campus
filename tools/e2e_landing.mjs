#!/usr/bin/env node
/* End-to-end check of the entry page of the campus (/welcome/: campus/landing.html, landing.css, landing*.js) and of the
   sign-in screen that follows it (/account/ for somebody who is not signed in).

     node tools/e2e_landing.mjs [--shots DIR]        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself and opens the real page in a browser. Nobody signs in: the sign-in library is replaced by a
   small stand-in that records what the page asked of it. No database is needed.
     1. a visitor, on a computer and on a phone, with the moving picture and without it: no errors, no sideways scroll, and
        every file the page loads comes from the folders that stay open to visitors (welcome/, assets/)
     2. one look for everybody: no button, and neither the device nor a choice made inside changes it; the same on the
        sign-in screen
     3. the moving picture: every moment shows its own words and a picture of its own, by the wheel, the dots, the keyboard and
        the link that skips to the courses; without WebGL, or when a picture of the Earth is missing, the parts stand still
     4. the courses of courses/courses.json, each on its photograph; the film, once its file is there
     5. the way in: every button leads to the account page with ?next=, one press goes straight to Google, a failed sign-in
        falls back to the plain link, and a signed-in person just continues to the campus
     6. 16 widths from a small phone to a wide screen: nothing is cut and nothing scrolls sideways */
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
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4' };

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

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });   /* the Earth is drawn with WebGL, also on a machine without a graphics card */
/* The machine of the test has no graphics card, and the page does not draw the moving picture on such a one. Here it is told
   that there is a card, and the picture is drawn small, so that the machine keeps up. */
const withCard = () => {
  const get = WebGL2RenderingContext.prototype.getParameter;
  WebGL2RenderingContext.prototype.getParameter = function (k) { return k === 37446 || k === this.RENDERER ? 'a graphics card' : get.call(this, k); };
  Object.defineProperty(window, 'devicePixelRatio', { get: () => 0.4 });
};
async function open({ width = 1440, height = 900, scheme = 'light', phone = false, moving = false, auth = { mode: 'go', note: null }, kept = null, path = '/welcome/', before = null, card = moving } = {}) {
  const ctx = await browser.newContext({ viewport: { width, height }, colorScheme: scheme, hasTouch: phone, isMobile: phone, reducedMotion: moving ? 'no-preference' : 'reduce' });
  const page = await ctx.newPage();
  const errors = [], paths = [], outside = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== BASE) outside.push(r.url()); else paths.push(u.pathname); });
  if (card) await page.addInitScript(withCard);
  if (auth && path === '/welcome/') await page.addInitScript(standIn, auth);
  if (kept) await page.addInitScript((k) => { for (const x in k) try { localStorage.setItem(x, k[x]); } catch (e) { /* ignore */ } }, kept);
  if (path !== '/welcome/') await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  if (before) await before(page);
  await page.goto(BASE + path, { waitUntil: moving && card ? 'load' : 'networkidle' });
  if (moving) await page.evaluate(() => window.LandingTrip && window.LandingTrip.ok.catch(() => {}));
  return { ctx, page, errors, paths, outside };
}
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
/* the words that can be read right now */
const words = (page) => page.evaluate(() => [...document.querySelectorAll('.say')].filter((e) => +getComputedStyle(e).opacity > 0.9).map((e) => e.querySelector('h1,h2').textContent));
const SAY = ['לומדים חלל מכל מקום', 'בקצב שלך', 'רואים איך זה עובד', 'כמה דקות ביום, וזה נשאר'];

/* ---------- 1. a visitor: a computer and a phone, the moving picture and the still one ---------- */
const OPEN = /^\/(welcome\/|assets\/)/;
for (const [name, width, height, scheme, phone, moving] of [['computer-moving', 1440, 900, 'light', false, true], ['computer-still', 1440, 900, 'dark', false, false], ['phone-moving', 390, 844, 'dark', true, true], ['phone-still', 390, 844, 'light', true, false]]) {
  const v = await open({ width, height, scheme, phone, moving });
  check(name + ': ' + (moving ? 'the picture moves with the scroll' : 'less motion: the parts stand one under the other'), await v.page.evaluate(() => document.documentElement.classList.contains('trip')) === moving);
  check(name + ': no sideways scroll', await sideways(v.page) <= 0);
  check(name + ': one main heading', await v.page.locator('h1').count() === 1);
  const fonts = await v.page.evaluate(() => document.fonts.ready.then(() => document.fonts.check('700 20px Rubik')));
  check(name + ': the Rubik font is loaded from the site', fonts && v.paths.some((p) => /\/assets\/fonts\/Rubik-hebrew/.test(p)));
  await v.page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 60)); } scrollTo({ top: 0, behavior: 'instant' }); });   /* the pictures further down load on the way */
  /* never 'networkidle' on the moving picture: the browser does not call a page quiet as long as it draws without a stop */
  await v.page.waitForFunction(() => Array.from(document.images).every((i) => !i.getClientRects().length || (i.complete && i.naturalWidth)), null, { timeout: 20000 }).catch(() => { /* the next line says which */ });
  const imgs = await v.page.evaluate(() => Array.from(document.images).filter((i) => i.getClientRects().length && (!i.complete || !i.naturalWidth)).map((i) => i.getAttribute('src')));
  check(name + ': every picture loaded', imgs.length === 0, imgs.join(' '));
  if (!moving) check(name + ': all the words are there to read', JSON.stringify(await words(v.page)) === JSON.stringify(SAY), JSON.stringify(await words(v.page)));
  const small = await v.page.evaluate(() => Array.from(document.querySelectorAll('.go,.in,.crs li a,button')).filter((b) => b.getClientRects().length && b.getBoundingClientRect().height < 44).map((b) => b.textContent.trim()));
  check(name + ': every button is at least 44 px tall', small.length === 0, small.join(' | '));
  check(name + ': no errors', v.errors.length === 0, v.errors.join(' | '));
  check(name + ': nothing loads from another site', v.outside.length === 0, v.outside.join(' '));
  const closed = v.paths.filter((p) => !OPEN.test(p));
  check(name + ': every file is in a folder open to visitors', closed.length === 0, closed.join(' '));
  if (SHOTS) await v.page.screenshot({ path: join(SHOTS, name + '.png'), fullPage: !moving });
  await v.ctx.close();
}

/* ---------- 2. one look ---------- */
{
  const kept = { 'campus:theme': 'dark', 'campus:look': '{"c":"purple","b":"milky","f":"heebo"}' };
  const look = (p) => p.evaluate(() => { const r = document.documentElement, b = document.querySelector('.go,.door .btn'), c = (e, k) => getComputedStyle(e)[k]; return [r.getAttribute('data-theme'), r.getAttribute('data-look') || 'campus', c(document.body, 'backgroundColor'), c(document.body, 'fontFamily').split(',')[0].replace(/["']/g, ''), c(b, 'backgroundColor'), c(b, 'color')].join(' '); });
  const PLAIN = 'light campus rgb(2, 4, 11) Rubik rgb(255, 255, 255) rgb(11, 18, 48)';
  for (const [name, path] of [['the entry page', '/welcome/'], ['the sign-in screen', '/account/']]) {
    const v = await open({ scheme: 'dark', kept, path });
    await v.page.waitForSelector('.go,.door .btn', { timeout: 8000 }).catch(() => {});
    check(name + ': one look, whatever the device and the settings inside the campus say', await look(v.page) === PLAIN, await look(v.page));
    check(name + ': no button to change it', await v.page.locator('#l-theme, #theme-toggle, [data-theme-set]').count() === 0);
    check(name + ': the name of the campus and the three emblems at the top', await v.page.evaluate(() => { const h = document.querySelector('header'), l = h.querySelector('.logo-word'); return l.getAttribute('aria-label') === 'קמפוס חלל' && [...h.querySelectorAll('.emblems img')].filter((i) => i.naturalWidth && i.alt && i.getClientRects().length).length === 3; }));
    await v.ctx.close();
  }
  for (const [width, height, phone] of [[1440, 900, false], [820, 1180, false], [390, 844, true], [320, 568, true]]) {
    const s = await open({ path: '/account/', phone, width, height, auth: null });
    await s.page.waitForSelector('.door .signin .btn', { timeout: 8000 }).catch(() => {});
    await s.page.waitForFunction(() => [...document.querySelectorAll('.door-v img')].every((i) => i.complete && i.naturalWidth), null, { timeout: 8000 }).catch(() => {});
    const r = await s.page.evaluate(() => { const b = document.querySelector('.door .signin .btn').getBoundingClientRect(), i = document.querySelector('.door-v img'), p = i.getBoundingClientRect(), h = document.querySelector('header').getBoundingClientRect(), t = document.querySelector('.door h1').getBoundingClientRect(); return { button: b.height >= 44 && b.bottom < innerHeight, picture: !!i.naturalWidth && p.width >= innerWidth && p.height >= innerHeight, clear: t.top >= h.bottom - 1 }; });
    check('the sign-in screen at ' + width + ': one picture over the whole window, the button on it without a scroll, nothing scrolls sideways', r.button && r.picture && r.clear && await sideways(s.page) <= 0, JSON.stringify(r));
    await s.page.click('.door > details summary');
    check('the sign-in screen at ' + width + ': who sees what opens in place', await s.page.locator('.door > details li').first().isVisible() && await sideways(s.page) <= 0);
    if (SHOTS) await s.page.screenshot({ path: join(SHOTS, 'account-' + width + '.png'), fullPage: true });
    await s.ctx.close();
  }
}

/* ---------- 3. the moving picture ---------- */
for (const [name, width, height, phone] of [['computer', 1000, 620, false], ['phone', 390, 760, true]]) {
  const v = await open({ width, height, phone, moving: true }), p = v.page;
  const to = async (at) => { await p.evaluate((q) => scrollTo({ top: Math.ceil(window.LandingTrip.y(q)), behavior: 'instant' }), at); await p.waitForFunction((q) => Math.abs(window.LandingTrip.at() - q) < 0.02, at, { timeout: 15000 }).catch(() => {}); };
  for (let i = 1; i < 4; i++) { await to(i); const w = await words(p); check(name + ': scrolled to part ' + i + ', only its words are there', w.length === 1 && w[0] === SAY[i], JSON.stringify(w)); }
  await to(4.02);
  check(name + ': the campus itself, a real screen', await p.evaluate((ph) => { const e = document.getElementById(ph ? 'phn' : 'scr'), b = e.getBoundingClientRect(); return getComputedStyle(e).visibility === 'visible' && +getComputedStyle(e).opacity > 0.9 && b.left >= 0 && b.right <= innerWidth && b.top >= 60 && b.bottom <= innerHeight; }, phone) && (await words(p)).length === 0);
  await to(5);
  check(name + ': the courses, and the button under them', await p.evaluate(() => { const b = document.querySelector('.end .go').getBoundingClientRect(), l = [...document.querySelectorAll('.crs li')].pop().getBoundingClientRect(); return getComputedStyle(document.getElementById('courses')).visibility === 'visible' && b.bottom <= innerHeight && l.bottom <= b.top; }));
  await p.evaluate(() => scrollTo({ top: 1e6, behavior: 'instant' }));
  const last = await p.waitForFunction(() => { const a = [...document.querySelectorAll('.crs li a')]; return a[a.length - 1].classList.contains('on') && a.filter((e) => e.classList.contains('on')).length === 1; }, null, { timeout: 15000 }).then(() => true, () => false);
  check(name + ': the end of the scroll is the last course', last);
  await to(0); const w0 = await words(p);
  check(name + ': and back to the opening', w0.length === 1 && w0[0] === SAY[0], JSON.stringify(w0));
  /* every moment draws an Earth, and not the same one */
  const seen = await p.evaluate(() => [0, 1, 2, 3].map((q) => {
    window.LandingTrip.hold(q, 3); const c = document.getElementById('gl'), g = c.getContext('webgl2'), W = c.width, H = c.height, d = new Uint8Array(W * H * 4); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, d);
    let lit = 0, n = 0, blue = 0; for (let i = 0; i < d.length; i += 4 * 97) { n++; if (d[i] + d[i + 1] + d[i + 2] > 60) lit++; if (d[i + 2] > d[i] + 12) blue++; } return [Math.round(lit / n * 100), Math.round(blue / n * 100)];
  }));
  check(name + ': the Earth is drawn at every moment, near and far', seen[0][0] > 25 && seen[1][0] < 15 && seen[1][0] > 0 && seen[2][0] > 40 && seen[3][0] > 5, JSON.stringify(seen));
  check(name + ': no errors along the way', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();
}
{
  const v = await open({ width: 1000, height: 620, moving: true }), p = v.page, at = (q) => p.waitForFunction((x) => Math.abs(window.LandingTrip.at() - x) < 0.06, q, { timeout: 20000 }).then(() => true, () => false);
  await p.mouse.move(500, 300); await p.mouse.wheel(0, 620);
  check('the wheel moves the picture, a screen to a part', await at(1), String(await p.evaluate(() => window.LandingTrip.at())));
  await p.click('#dots a:nth-child(4)');
  check('a dot goes to its part and says where we are', await at(3) && await p.evaluate(() => document.querySelector('#dots [aria-current]').getAttribute('aria-label')) === 'כמה דקות ביום');
  await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await at(0);
  await p.focus('.skip'); await p.keyboard.press('Enter');
  check('the skip link stands on the first course, and the course is on the screen', await at(5) && await p.evaluate(() => document.activeElement === document.querySelector('.crs li a') && getComputedStyle(document.getElementById('courses')).visibility === 'visible'));
  await v.ctx.close();

  const none = await open({ moving: true, before: (q) => q.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k) { return /webgl/.test(k) ? null : g.apply(this, arguments); }; }) });
  check('no WebGL: the still page, with all its words', !(await none.page.evaluate(() => document.documentElement.classList.contains('trip'))) && (await words(none.page)).length === 4 && none.errors.length === 0, none.errors.join(' | '));
  await none.ctx.close();
  const soft = await open({ moving: true, card: false });
  check('a computer with no graphics card: the still page, with all its words', !(await soft.page.evaluate(() => document.documentElement.classList.contains('trip'))) && (await words(soft.page)).length === 4 && soft.errors.length === 0, soft.errors.join(' | '));
  await soft.ctx.close();
  const miss = await open({ moving: true, before: (q) => q.route(/globe\/day/, (r) => r.abort()) });
  check('a picture of the Earth that does not come: the still page, with all its words', !(await miss.page.evaluate(() => document.documentElement.classList.contains('trip'))) && (await words(miss.page)).length === 4 && await miss.page.evaluate(() => document.getElementById('courses').getBoundingClientRect().height > 0 && getComputedStyle(document.getElementById('courses')).visibility === 'visible' && [...document.querySelectorAll('.say,#phn,#scr,#iss')].every((e) => !e.style.opacity && !e.style.visibility)));
  await miss.ctx.close();
}

/* many courses: the list rolls with the scroll, and the one that is pointed at can always be read */
for (const [width, height, phone] of [[1280, 720, false], [390, 760, true]]) {
  const v = await open({ width, height, phone, moving: true, before: (q) => q.route('**/welcome/', async (r) => {
    const a = await r.fetch(), s = await a.text(), li = /<li><a class="c on".*?<\/li>/.exec(s)[0], ph = /<div class="ph on">.*?<\/div>/.exec(s)[0], off = (x) => x.replace(' on"', '"');
    await r.fulfill({ response: a, body: s.replace(li, li + off(li).repeat(12)).replace(ph, ph + off(ph).repeat(12)) });
  }) }), p = v.page, n = await p.locator('.crs li').count(), bad = [];
  for (let i = 0; i < n; i++) { await p.evaluate((q) => window.LandingTrip.hold(q, 3), 5 + i); await p.waitForTimeout(30); if (!(await p.evaluate((i) => { const a = document.querySelectorAll('.crs li a')[i], b = a.getBoundingClientRect(), l = document.querySelector('.crs .list').getBoundingClientRect(), e = document.querySelector('.end').getBoundingClientRect(), h = document.querySelector('.lbar .logo-word').getBoundingClientRect(); return a.classList.contains('on') && b.top >= l.top - 1 && b.bottom <= l.bottom + 1 && l.bottom <= e.top && l.top >= h.bottom; }, i))) bad.push(i); }
  const long = await p.evaluate(() => (document.getElementById('main').offsetHeight - innerHeight) / innerHeight);
  check(n + ' courses at ' + width + ': each can be read when the scroll is on it, and the page is no longer than eight screens', n > 12 && bad.length === 0 && long < 8, JSON.stringify({ n, bad, long }));
  await v.ctx.close();
}

/* ---------- 4. the courses and the film ---------- */
{
  const v = await open(), film = await stat(join(ROOT, 'assets/entry/campus-film.mp4')).then(() => true, () => false);
  const live = JSON.parse(await readFile(join(here, 'courses/courses.json'), 'utf8')).courses.filter((c) => c.status === 'live' && c.kind === 'digital');
  const rows = await v.page.evaluate(() => { const ph = [...document.querySelectorAll('.crs .ph img')].map((i) => i.getAttribute('src')); return [...document.querySelectorAll('.crs li a')].map((a, i) => [a.querySelector('b').textContent, ph[i] || '', a.querySelector('span').textContent, a.getAttribute('href')]); });
  check('every open digital course is there: its name, its own photograph, its numbers, and a way straight to it', rows.length === live.length && live.every((c, i) => rows[i][0].startsWith(c.name) && rows[i][1].endsWith('/' + c.cover + '.webp') && /^[1-9]\d* פרקים/.test(rows[i][2]) && rows[i][3] === '../account/?next=%2F%3Fto%3Dcourse%2F' + c.id), JSON.stringify(rows));
  if (live.length > 1) {
    await v.page.locator('.crs li a').nth(1).hover();
    check('pointing at a course brings its photograph', await v.page.evaluate(() => [...document.querySelectorAll('.crs .ph')].map((e) => e.classList.contains('on')).join()) === live.map((_, i) => i === 1).join());
  }
  const f = await v.page.evaluate(() => ({ button: !!document.getElementById('film'), player: !!document.getElementById('theater'), said: /סרטון/.test(document.body.innerText) }));
  check('the film: a button and a player when the file is there, and not a word about it before', film ? f.button && f.player : !f.button && !f.player && !f.said, JSON.stringify(f));
  if (film) {
    await v.page.evaluate(() => scrollTo(0, 0)); await v.page.click('#film');
    check('the film opens over the whole screen, with controls', await v.page.evaluate(() => { const b = document.getElementById('theater').getBoundingClientRect(); return document.getElementById('theater').open && b.width >= innerWidth - 20 && b.height >= innerHeight - 1 && document.querySelector('#theater video').controls; }));
    await v.page.click('#theater button');
    check('and closes, and stops', await v.page.evaluate(() => !document.getElementById('theater').open && document.querySelector('#theater video').paused));
  }
  await v.ctx.close();
}

/* ---------- 5. the way in ---------- */
{
  const WANT = BASE + '/account/?next=%2F', HOME = '.first .go';
  const v = await open();
  const links = await v.page.evaluate(() => Array.from(document.querySelectorAll('[data-signin]:not(.c)')).map((a) => a.href));
  check('way in: three buttons, each a link to the account page that continues to the campus', links.length === 3 && links.every((h) => h === WANT), links.join(' '));
  await v.page.click(HOME);
  await v.page.waitForTimeout(150);
  const asked = await v.page.evaluate(() => window.__asked);
  check('way in: one press starts the sign-in with Google, coming back to the account page', asked.length === 1 && asked[0].redirectTo === WANT, JSON.stringify(asked));
  check('way in: the pressed button shows it is working, and the page stays', await v.page.getAttribute(HOME, 'aria-busy') === 'true' && v.page.url() === PAGE);
  check('way in: no choice of design is written (the site has one design, and /account/?next=%2F leads to it)', await v.page.evaluate(() => localStorage.getItem('campus-ui')) === null);
  await v.ctx.close();

  /* somebody who came for one screen: the buttons continue to it, a course still goes to the course */
  const s = await open({ auth: { mode: 'go', note: null }, before: (q) => q.addInitScript(() => { if (!location.search) history.replaceState(null, '', '?to=course/apollo'); }) });
  const on = await s.page.evaluate(() => [document.querySelector('.in').getAttribute('href'), [...document.querySelectorAll('.crs li a')].pop().getAttribute('href')]);
  check('way in: ?to= travels with the buttons, and not with the courses', /next=%2F%3Fto%3Dcourse%2Fapollo$/.test(on[0]) && !/apollo/.test(on[1]), on.join(' '));
  await s.ctx.close();

  const f = await open({ auth: { mode: 'fail', note: null }, moving: true, width: 1000, height: 620 });
  const asks = [];                                            /* the account page tidies ?next= out of the address, so look at what was asked for */
  f.page.on('request', (r) => { if (r.isNavigationRequest()) asks.push(r.url()); });
  await Promise.all([f.page.waitForURL(/\/account\//, { timeout: 8000 }).catch(() => {}), f.page.click(HOME)]);
  await f.page.waitForLoadState('networkidle');
  check('way in: when the sign-in cannot start, the plain link takes over', asks.includes(WANT), asks.join(' ') || f.page.url());
  const kept = await f.page.evaluate(() => { try { return (JSON.parse(sessionStorage.getItem('campus-next') || 'null') || {}).to; } catch (e) { return null; } });
  check('way in: the account page remembers to continue to the campus', kept === '/', String(kept));
  await f.ctx.close();

  const m = await open({ auth: { mode: 'go', note: { n: 'נועה', r: true, at: Date.now() + 1e9 } } });
  const back = await m.page.evaluate(() => { const a = document.querySelector('.first .go'), c = document.querySelector('.crs li a'); return { label: a.textContent.trim(), href: a.href, course: c.href, left: document.querySelectorAll('[data-signin]').length }; });
  check('way in: a signed-in person goes straight in with the same press, and straight to a course', back.href === BASE + '/' && back.course.startsWith(BASE + '/?to=course/') && back.left === 0 && /כניסה/.test(back.label), JSON.stringify(back));
  await m.ctx.close();

  /* without scripts at all the page still explains itself and the buttons still lead in */
  const bare = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const n = await bare.newPage(); await n.goto(PAGE);
  check('way in: works without scripts', await n.locator('h1').isVisible() && await n.locator('.crs li a').first().isVisible() && (await n.getAttribute(HOME, 'href')) === '../account/?next=%2F');
  await bare.close();
}

/* ---------- 6. every width ---------- */
for (const moving of [false, true]) {
  const v = await open({ moving, height: 800 });
  if (moving) await v.page.evaluate(() => window.LandingTrip.hold(0, 3));
  for (const w of [320, 344, 360, 375, 390, 414, 480, 600, 700, 761, 820, 1000, 1180, 1280, 1440, 1920]) {
    await v.page.setViewportSize({ width: w, height: 800 });
    await v.page.waitForTimeout(60);
    const cut = [];
    for (const q of moving ? [0, 1, 2, 3, 4.6, 5] : [0]) cut.push(...await v.page.evaluate(([q, moving]) => {
      if (moving) window.LandingTrip.hold(q, 3);
      const vw = document.documentElement.clientWidth, out = [], box = (e) => e.getBoundingClientRect(), hits = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      const seen = [...document.querySelectorAll('h1,h2,.go,.in,.film,.emblems,.logo-word,.crs b,.crs span,.end small,.credit,.phn,.scr')].filter((e) => { const s = getComputedStyle(e.closest('.say') || e); return e.getClientRects().length && s.visibility === 'visible' && +s.opacity > 0.1; });
      seen.forEach((e) => { const b = box(e); if (b.left < -0.5 || b.right > vw + 0.5) out.push(q + ' ' + (e.className.baseVal || e.className || e.tagName)); });
      const bar = [...document.querySelectorAll('.lbar .logo-word,.lbar .emblems,.lbar .in')].map(box); if (hits(bar[0], bar[1]) || hits(bar[1], bar[2])) out.push(q + ' the bar');
      const end = box(document.querySelector('.end')), cr = box(document.querySelector('.credit')); if (end.height && hits({ left: Math.min(...[...document.querySelector('.end').children].map((c) => box(c).left)), right: end.right, top: end.top, bottom: end.bottom }, cr)) out.push(q + ' the credit under the button');
      if (document.documentElement.scrollWidth > vw) out.push(q + ' sideways'); return out;
    }, [q, moving]));
    check('width ' + w + (moving ? ', moving' : ', still') + ': no sideways scroll, nothing cut, nothing on top of the other', cut.length === 0, cut.join(' | '));
  }
  await v.ctx.close();
}

await browser.close();
server.close();
console.log((fail ? 'נכשל' : 'עבר') + ': עמוד הכניסה, ' + pass + ' בדיקות עברו' + (fail ? ', ' + fail + ' נכשלו' : ''));
process.exit(fail ? 1 : 0);
