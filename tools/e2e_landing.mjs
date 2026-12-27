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
        the link that skips to the way in; five moments are the campus from inside, each with one real screen of it; without
        WebGL, or when a picture of the Earth is missing, the parts stand still
     4. no course is named, linked or pictured on the page; the film, once its file is there
     5. the way in: every button leads to the account page with ?next=, one press goes straight to Google, a failed sign-in
        falls back to the plain link, and a signed-in person just continues to the campus
     6. 16 widths from a small phone to a wide screen, and low windows: nothing is cut, nothing stands on the other and nothing
        scrolls sideways */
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
   mode: 'go' = the sign-in starts and the browser would leave for Google, 'fail' = it is refused, 'inside' = the page
   is open in the window of another app, where Google refuses to sign in. note = the signed-in person. */
function standIn({ mode, note }) {
  window.__asked = [];
  window.CampusAuth = {
    hint: function () { return note; }, embedded: function () { return mode === 'inside'; },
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
const SAY = ['לומדים חלל מכל מקום', 'למה לוויין לא נופל?', 'איך מצלמים את הארץ מהחלל?', 'ואיך התמונה מגיעה אלינו?', 'התשובה מתחילה בסרטון קצר', 'קודם מנחשים, אחר כך מבינים',
  'רואים איך זה עובד', 'כמה דקות ביום, וזה נשאר', 'כל פרק הוא כוכב', 'אפשר להתחיל עכשיו'];
const IN = 4, OUT = 8, END = 9;      /* the first and the last screen of the campus, and the way in: as in campus/landing-trip.js */

/* ---------- 1. a visitor: a computer and a phone, the moving picture and the still one ---------- */
const OPEN = /^\/(welcome\/|assets\/)/;

/* What WhatsApp and the like show under a link to the campus: a title, a sentence and a picture that really is there. The address of the sign-in page is copied and sent too */
for (const at of ['/welcome/', '/account/']) {
  const head = await (await fetch(BASE + at)).text(), og = (k) => (head.match(new RegExp(`<meta property="og:${k}" content="([^"]+)"`)) || [])[1] || '';
  const pic = await fetch(BASE + new URL(og('image') || PAGE).pathname), kb = (await pic.arrayBuffer()).byteLength / 1024;
  check('the preview of a link to ' + at + ': title, sentence, full address and a picture of up to 300 KB', og('title') === 'קמפוס חלל' && /לומדים חלל/.test(og('description')) && /^https:\/\/.+\.jpg/.test(og('image')) && pic.ok && /jpeg/.test(pic.headers.get('content-type')) && kb > 20 && kb < 300, [og('title'), og('description'), og('image'), pic.status, pic.headers.get('content-type'), Math.round(kb)].join(' | '));
}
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
  const small = await v.page.evaluate(() => Array.from(document.querySelectorAll('.go,.in,button')).filter((b) => b.getClientRects().length && b.getBoundingClientRect().height < 44).map((b) => b.textContent.trim()));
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
  const look = (p) => p.evaluate(() => { const r = document.documentElement, b = document.querySelector('.go,.door .btn'), c = (e, k) => getComputedStyle(e)[k]; return [r.getAttribute('data-theme') || 'dark', r.getAttribute('data-look') || 'campus', c(document.body, 'backgroundColor'), c(document.body, 'fontFamily').split(',')[0].replace(/["']/g, ''), c(b, 'backgroundColor'), c(b, 'color')].join(' '); });
  const PLAIN = 'campus rgb(2, 4, 11) Rubik rgb(255, 255, 255) rgb(11, 18, 48)';
  for (const [name, path, theme] of [['the entry page', '/welcome/', 'light'], ['the sign-in screen', '/account/', 'dark']]) {   /* the attribute only names a set of tokens: both pages are the same dark picture */
    const v = await open({ scheme: 'dark', kept, path });
    await v.page.waitForSelector('.go,.door .btn', { timeout: 8000 }).catch(() => {});
    check(name + ': one look, whatever the device and the settings inside the campus say', await look(v.page) === theme + ' ' + PLAIN, await look(v.page));
    check(name + ': no button to change it', await v.page.locator('#l-theme, #theme-toggle, [data-theme-set]').count() === 0);
    check(name + ': the name of the campus and the emblem of the Space Directorate at the top', await v.page.evaluate(() => { const h = document.querySelector('header'), l = h.querySelector('.logo-word'); return l.getAttribute('aria-label') === 'קמפוס חלל' && [...h.querySelectorAll('.emblems img')].filter((i) => i.naturalWidth && i.alt && i.getClientRects().length).map((i) => i.alt).join() === 'מנהלת החלל'; }));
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
  /* the campus from inside (the user, 2026-12-27: the whole system, and not only the daily practice): one real screen to a moment, under a bar that stays free. On a phone it runs off the foot of the window */
  const pics = [];
  for (let i = IN; i <= OUT; i++) {
    await to(i === IN ? i + 0.02 : i);
    const r = await p.evaluate((ph) => {
      const on = [...document.querySelectorAll('.dev img')].filter((e) => getComputedStyle(e).visibility === 'visible' && +getComputedStyle(e.closest('.dev')).opacity > 0.9), b = on.length && on[0].getBoundingClientRect(), s = [...document.querySelectorAll('.tour .say')].find((e) => +getComputedStyle(e).opacity > 0.9), w = s && s.getBoundingClientRect(), q = s && s.querySelector('p').getBoundingClientRect();
      return { n: on.length, pic: on.length ? on[0].currentSrc.split('/').pop().split('?')[0] : '', here: on.length > 0 && on[0].naturalWidth > 0, fits: !!b && b.left >= 0 && b.right <= innerWidth && b.top >= 60 && (ph ? b.top + b.width < innerHeight : b.bottom <= innerHeight), free: !!b && !!w && (ph ? q.bottom < b.top : w.left > b.right), alt: on.length > 0 && on[0].alt.length > 15 };
    }, phone), w = await words(p);
    pics.push(r.pic);
    check(name + ': the campus from inside, screen ' + (i - IN + 1) + ': one real screen, with its own headline and sentence beside it', w.length === 1 && w[0] === SAY[i] && r.n === 1 && r.here && r.fits && r.free && r.alt && r.pic.startsWith(phone ? 'phone-' : 'screen-'), JSON.stringify([w, r]));
  }
  check(name + ': five different screens', new Set(pics).size === OUT - IN + 1, pics.join(' '));
  await to(END);
  const end = await p.evaluate(() => { const b = document.querySelector('.last .go').getBoundingClientRect(), gone = [...document.querySelectorAll('.dev,.dev img')].every((e) => getComputedStyle(e).visibility === 'hidden'); return { button: b.top > 0 && b.bottom <= innerHeight, gone, credit: +getComputedStyle(document.getElementById('credit')).opacity > 0.9, rest: Math.abs(document.documentElement.scrollHeight - innerHeight - scrollY) < 3 }; }), wEnd = await words(p);
  check(name + ': the end of the scroll is the way in, with the whole Earth: its words, its button, the credit, and the campus screens are gone', end.button && end.gone && end.credit && end.rest && wEnd.length === 1 && wEnd[0] === SAY[END], JSON.stringify([end, wEnd]));
  await to(0); const w0 = await words(p);
  check(name + ': and back to the opening', w0.length === 1 && w0[0] === SAY[0], JSON.stringify(w0));
  /* every moment draws an Earth, and not the same one */
  const seen = await p.evaluate(() => [0, 1, 2, 3, 9].map((q) => {
    window.LandingTrip.hold(q, 3); const c = document.getElementById('gl'), g = c.getContext('webgl2'), W = c.width, H = c.height, d = new Uint8Array(W * H * 4); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, d);
    let lit = 0, n = 0, blue = 0; for (let i = 0; i < d.length; i += 4 * 97) { n++; if (d[i] + d[i + 1] + d[i + 2] > 60) lit++; if (d[i + 2] > d[i] + 12) blue++; } return [Math.round(lit / n * 100), Math.round(blue / n * 100)];
  }));
  check(name + ': the Earth is drawn at every moment, near and far', seen[0][0] > 25 && seen[1][0] < 15 && seen[1][0] > 0 && seen[2][0] > 40 && seen[3][0] > 5 && seen[4][0] > 8, JSON.stringify(seen));
  check(name + ': no errors along the way', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();
}
/* windows of other shapes: no drawn line (an orbit, the beam of the satellite) crosses a letter of a question. On a tablet held upright
   the words of a screen of the campus stand over it, and both together in the middle of the window */
for (const [width, height] of [[1440, 900], [1024, 768], [820, 1180]]) {
  const v = await open({ width, height, moving: true }), p = v.page, off = [];
  for (const q of [1, 3]) off.push(...await p.evaluate((m) => {
    window.LandingTrip.hold(m, 3); const o = document.getElementById('ov'), x = o.getContext('2d'), k = o.width / o.clientWidth, out = [];
    for (const w of document.querySelectorAll('.part[data-at="' + m + '"] h2 .w')) { const r = w.getBoundingClientRect(), d = x.getImageData(r.left * k, (r.top + r.height * 0.2) * k, r.width * k, r.height * 0.6 * k).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) n++; if (n > 3 || !(r.width > 10)) out.push(m + ': ' + w.textContent); } return out;
  }, q));
  check(width + ' by ' + height + ': no line crosses the words of a question', !off.length, off.join(' | '));
  if (height > width) for (let i = IN; i <= OUT; i++) {
    const r = await p.evaluate((q) => { window.LandingTrip.hold(q, 3); const s = [...document.querySelectorAll('.tour .say')].find((e) => +getComputedStyle(e).opacity > 0.9).getBoundingClientRect(), d = document.querySelector('.dev').getBoundingClientRect(); return [s.top, s.bottom, d.top, innerHeight - d.bottom].map(Math.round); }, i);
    check('a tablet held upright, screen ' + (i - IN + 1) + ' of the campus: the words over it, and both in the middle of the window', r[1] < r[2] && r[2] - r[1] < 90 && Math.abs(r[0] - r[3]) < 60, r.join(' '));
  }
  check(width + ' by ' + height + ': no errors', !v.errors.length, v.errors.join(' | '));
  await v.ctx.close();
}
{
  const v = await open({ width: 1000, height: 620, moving: true }), p = v.page, at = (q) => p.waitForFunction((x) => Math.abs(window.LandingTrip.at() - x) < 0.06, q, { timeout: 20000 }).then(() => true, () => false);
  await p.mouse.move(500, 300); await p.mouse.wheel(0, await p.evaluate(() => Math.ceil(window.LandingTrip.y(1))));
  check('the wheel moves the picture, about a screen to a part', await at(1) && await p.evaluate(() => window.LandingTrip.y(1) <= innerHeight), String(await p.evaluate(() => window.LandingTrip.at())));
  await p.click('#dots a:nth-child(8)');
  check('a dot goes to its part and says where we are', await at(7) && await p.evaluate(() => document.querySelector('#dots [aria-current]').getAttribute('aria-label')) === 'תרגול יומי');
  check('a dot to every part', await p.locator('#dots a').count() === SAY.length);
  await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await at(0);
  await p.focus('.skip'); await p.keyboard.press('Enter');
  check('the skip link stands on the way in, and it is on the screen', await at(END) && await p.evaluate(() => { const b = document.querySelector('.last .go'), q = b.getBoundingClientRect(); return document.activeElement === b && q.top > 0 && q.bottom <= innerHeight; }));
  await v.ctx.close();

  const none = await open({ moving: true, before: (q) => q.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k) { return /webgl/.test(k) ? null : g.apply(this, arguments); }; }) });
  check('no WebGL: the still page, with all its words', !(await none.page.evaluate(() => document.documentElement.classList.contains('trip'))) && (await words(none.page)).length === SAY.length && none.errors.length === 0, none.errors.join(' | '));
  await none.ctx.close();
  const soft = await open({ moving: true, card: false });
  check('a computer with no graphics card: the still page, with all its words', !(await soft.page.evaluate(() => document.documentElement.classList.contains('trip'))) && (await words(soft.page)).length === SAY.length && soft.errors.length === 0, soft.errors.join(' | '));
  await soft.ctx.close();
  const miss = await open({ moving: true, before: (q) => q.route(/globe\/day/, (r) => r.abort()) });
  check('a picture of the Earth that does not come: the still page, with all its words', !(await miss.page.evaluate(() => document.documentElement.classList.contains('trip'))) && (await words(miss.page)).length === SAY.length && await miss.page.evaluate(() => document.getElementById('enter').getBoundingClientRect().height > 0 && [...document.querySelectorAll('.say,.dev,.dev img,#iss,#credit')].every((e) => !e.getAttribute('style'))));
  await miss.ctx.close();
}

/* ---------- 4. no course by name, and the film ---------- */
{
  const v = await open(), film = await stat(join(ROOT, 'assets/entry/campus-film.mp4')).then(() => true, () => false);
  /* the page speaks of space and of the campus, and shows no course (the user, 2026-12-23): not in a word, a link or a picture */
  const all = JSON.parse(await readFile(join(here, 'courses/courses.json'), 'utf8')).courses, page = await (await fetch(PAGE)).text(), covers = v.paths.filter((p) => /\/covers\//.test(p));
  const named = all.flatMap((c) => [c.name, c.add].filter((w) => w && page.includes(w)).concat(page.includes('course/' + c.id) || page.includes('course%2F' + c.id) ? [c.id] : []));
  check('no course is named on the page, linked from it or pictured on it', all.length > 1 && named.length === 0 && covers.length === 0, JSON.stringify([named, covers]));
  const f = await v.page.evaluate(() => ({ button: !!document.getElementById('film'), player: !!document.getElementById('theater'), said: /לסרטון/.test(document.body.innerText) }));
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
  const links = await v.page.evaluate(() => Array.from(document.querySelectorAll('[data-signin]')).map((a) => a.href));
  check('way in: three buttons, each a link to the account page that continues to the campus', links.length === 3 && links.every((h) => h === WANT), links.join(' '));
  await v.page.click(HOME);
  await v.page.waitForTimeout(150);
  const asked = await v.page.evaluate(() => window.__asked);
  check('way in: one press starts the sign-in with Google, coming back to the account page', asked.length === 1 && asked[0].redirectTo === WANT, JSON.stringify(asked));
  check('way in: the pressed button shows it is working, and the page stays', await v.page.getAttribute(HOME, 'aria-busy') === 'true' && v.page.url() === PAGE);
  check('way in: no choice of design is written (the site has one design, and /account/?next=%2F leads to it)', await v.page.evaluate(() => localStorage.getItem('campus-ui')) === null);
  await v.ctx.close();

  /* somebody who came for one screen: the buttons continue to it */
  const s = await open({ auth: { mode: 'go', note: null }, before: (q) => q.addInitScript(() => { if (!location.search) history.replaceState(null, '', '?to=course/apollo'); }) });
  const on = await s.page.evaluate(() => [...document.querySelectorAll('[data-signin]')].map((a) => a.getAttribute('href')));
  check('way in: ?to= travels with every button', on.length === 3 && on.every((h) => /next=%2F%3Fto%3Dcourse%2Fapollo$/.test(h)), on.join(' '));
  await s.ctx.close();

  /* whatever brings a button into view (the keyboard, a screen reader, a search in the page) may scroll the page, and never the
     picture inside its own frame: the next press put it back, and the button jumped away from under the finger */
  const g = await open({ moving: true, width: 1000, height: 620 });
  const inside = await g.page.evaluate(() => { const st = document.getElementById('stage'), out = []; for (const q of ['.last .go', '.first .go']) for (const block of ['start', 'end', 'center']) { document.querySelector(q).scrollIntoView({ block, behavior: 'instant' }); out.push(Math.round(st.scrollTop)); } return out; });
  check('way in: nothing scrolls inside the moving picture', inside.every((n) => n === 0), inside.join(' '));
  await g.page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await g.page.waitForFunction(() => window.LandingTrip.at() === 0, null, { timeout: 20000 });
  await g.page.evaluate(() => { document.querySelector('.first .go').scrollIntoView({ block: 'center', behavior: 'instant' }); return new Promise((r) => setTimeout(r, 900)); });
  const at = await g.page.locator(HOME).boundingBox();
  await g.page.mouse.move(at.x + at.width / 2, at.y + at.height / 2); await g.page.mouse.down(); await g.page.waitForTimeout(90); await g.page.mouse.up();
  check('way in: and the press that follows counts', await g.page.evaluate(() => window.__asked.length) === 1);
  await g.ctx.close();

  const f = await open({ auth: { mode: 'fail', note: null }, moving: true, width: 1000, height: 620 });
  /* the account page tidies ?next= out of the address, so look at what was asked for. Wait for the thing itself and not for a quiet network */
  const [went] = await Promise.all([f.page.waitForRequest((r) => r.isNavigationRequest() && /\/account\//.test(r.url()), { timeout: 40000 }).then((r) => r.url(), () => 'no request, ' + f.page.url()), f.page.click(HOME)]);
  check('way in: when the sign-in cannot start, the plain link takes over', went === WANT, went);
  await f.page.waitForURL(/\/account\//, { timeout: 30000 }).catch(() => {});
  const kept = await f.page.waitForFunction(() => { try { return (JSON.parse(sessionStorage.getItem('campus-next') || 'null') || {}).to; } catch (e) { return null; } }, null, { timeout: 20000 }).then((h) => h.jsonValue(), () => null);
  check('way in: the account page remembers to continue to the campus', kept === '/', String(kept));
  await f.ctx.close();

  /* the page was opened inside another app: Google would refuse there, so the button goes to the account page, which says what to do */
  const app = await open({ auth: { mode: 'inside', note: null } });
  const [told] = await Promise.all([app.page.waitForRequest((r) => r.isNavigationRequest() && /\/account\//.test(r.url()), { timeout: 40000 }).then((r) => r.url(), () => 'no request, ' + app.page.url()), app.page.click(HOME)]);
  check('way in: inside another app the button leads to the account page and does not ask Google', told === WANT, told);
  await app.ctx.close();

  const m = await open({ auth: { mode: 'go', note: { n: 'נועה', r: true, at: Date.now() + 1e9 } } });
  const back = await m.page.evaluate(() => { const a = document.querySelector('.first .go'); return { label: a.textContent.trim(), href: a.href, all: [...document.querySelectorAll('.go,.in')].every((x) => x.href === a.href), left: document.querySelectorAll('[data-signin]').length }; });
  check('way in: a signed-in person goes straight in with the same press', back.href === BASE + '/' && back.all && back.left === 0 && /כניסה/.test(back.label), JSON.stringify(back));
  await m.ctx.close();

  /* without scripts at all the page still explains itself and the buttons still lead in */
  const bare = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const n = await bare.newPage(); await n.goto(PAGE);
  check('way in: works without scripts', await n.locator('h1').isVisible() && await n.locator('.last .go').isVisible() && (await n.getAttribute(HOME, 'href')) === '../account/?next=%2F');
  await bare.close();
}

/* ---------- 6. every width ---------- */
for (const moving of [false, true]) {
  const v = await open({ moving, height: 800 });
  if (moving) await v.page.evaluate(() => window.LandingTrip.hold(0, 3));
  /* the last ones: a small phone, phones on their side, and the low window of the app on a computer */
  for (const [w, h] of [320, 344, 360, 375, 390, 414, 480, 600, 700, 761, 820, 1000, 1180, 1280, 1440, 1920].map((n) => [n, 800]).concat([[360, 640], [667, 375], [844, 390], [1295, 600]])) {
    await v.page.setViewportSize({ width: w, height: h });
    await v.page.waitForTimeout(60);
    const cut = [];
    for (const q of moving ? SAY.map((_, i) => i) : [0]) cut.push(...await v.page.evaluate(([q, moving]) => {
      if (moving) window.LandingTrip.hold(q, 3);
      const vw = document.documentElement.clientWidth, out = [], box = (e) => e.getBoundingClientRect(), hits = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      const seen = [...document.querySelectorAll('h1,h2,.say p,.go,.in,.film,.emblems,.logo-word,.credit,.dev')].filter((e) => { const s = getComputedStyle(e.closest('.say') || e); return e.getClientRects().length && s.visibility === 'visible' && +s.opacity > 0.1; });
      seen.forEach((e) => { const b = box(e); if (b.left < -0.5 || b.right > vw + 0.5) out.push(q + ' ' + (e.className.baseVal || e.className || e.tagName)); });
      const bar = [...document.querySelectorAll('.lbar .logo-word,.lbar .emblems,.lbar .in')].map(box); if (hits(bar[0], bar[1]) || hits(bar[1], bar[2])) out.push(q + ' the bar');
      if (!moving || q === 9) { const cr = box(document.querySelector('.credit')); if ([...document.querySelectorAll('.last h2,.last p,.last .row > *')].some((e) => hits(box(e), cr))) out.push(q + ' the credit under the button'); }
      /* the words of a screen of the campus stand beside it or above it, and never on it */
      const dev = seen.filter((e) => e.matches('.dev')), lines = seen.filter((e) => e.closest('.tour') && !e.matches('.dev')); if (dev.some((d) => lines.some((e) => (moving || e.closest('.part') === d.closest('.part')) && hits(box(e), box(d))))) out.push(q + ' words on the screen of the campus');
      /* in the moving picture a part has to fit into the window, between the bar and the foot */
      if (moving) seen.filter((e) => e.closest('.say')).forEach((e) => { const b = box(e); if (b.top < box(document.querySelector('.lbar .logo-word')).bottom - 1 || b.bottom > innerHeight + 0.5) out.push(q + ' out of the window: ' + (e.className || e.tagName)); });
      if (document.documentElement.scrollWidth > vw) out.push(q + ' sideways'); return out;
    }, [q, moving]));
    check(w + ' by ' + h + (moving ? ', moving' : ', still') + ': no sideways scroll, nothing cut, nothing on top of the other', cut.length === 0, cut.join(' | '));
  }
  await v.ctx.close();
}

await browser.close();
server.close();
console.log((fail ? 'נכשל' : 'עבר') + ': עמוד הכניסה, ' + pass + ' בדיקות עברו' + (fail ? ', ' + fail + ' נכשלו' : ''));
process.exit(fail ? 1 : 0);
