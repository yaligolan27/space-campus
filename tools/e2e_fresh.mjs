#!/usr/bin/env node
/* A tab that was open before a deploy loads the new version by itself (asked 2026-12-21: the user judged merged changes
   on a tab that still ran the code of before). The app (maslul/app.js, FRESH) compares the build id of its page
   (<meta name="campus-build">, written by tools/build_web.sh) with the site's, and loads the page again on the next
   change of screen that lands on a regular screen, never in the middle of a lesson, an exam or a practice session.
   And a script that comes later (a topic, the management) from a newer build than the page asks for the new page first.

     node tools/e2e_fresh.mjs        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself; the "new version" is the same page with another id, answered to the app's check. */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
const ROOT = resolve(here, 'dist'), TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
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
const BASE = 'http://127.0.0.1:' + server.address().port;
let pass = 0; const fails = [];
function ok(c, name) { if (c) { pass++; console.log('  ✓ ' + name); } else { fails.push(name); console.log('  ✗ ' + name); } }

const page0 = await readFile(join(ROOT, 'maslul/index.html'), 'utf8');
const id = (/<meta name="campus-build" content="([\w.-]+)"/.exec(page0) || [])[1];
ok(id && id !== 'dev', 'the build wrote its id into the app page (' + id + ')');

const browser = await chromium.launch();
async function open(newer) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  await ctx.addInitScript(([key]) => {
    try {
      if (sessionStorage.getItem('e2e-seeded')) return; sessionStorage.setItem('e2e-seeded', '1');
      localStorage.setItem('campus-acct', JSON.stringify({ n: 'רון', r: true })); localStorage.setItem(key, JSON.stringify({ user: { email: 'someone@example.com' } }));
    } catch (e) { /* about:blank */ }
  }, [TOKEN_KEY]);
  await ctx.route('**/admin/vendor/supabase.js', (r) => r.abort());
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  let asked = 0;
  if (newer) await ctx.route(/\/maslul\/\?build=/, (r) => { asked++; r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: page0.replace('content="' + id + '"', 'content="newer1"') }); });
  else await ctx.route(/\/maslul\/\?build=/, (r) => { asked++; r.continue(); });
  const page = await ctx.newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '/maslul/#/', { waitUntil: 'load' });
  await page.waitForSelector('#app:not([aria-busy])', { timeout: 15000 });
  await page.evaluate(() => { window.__samePage = 1; });
  return { ctx, page, errors, asked: () => asked };
}
const same = (page) => page.evaluate(() => window.__samePage === 1);
const front = (page) => page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
const drawn = (page) => page.waitForFunction(() => { const a = document.getElementById('app'); return a && !a.hasAttribute('aria-busy') && !/^\s*$/.test(a.innerText); }, null, { timeout: 10000 });

console.log('1. the same version: nothing loads again');
{
  const T = await open(false);
  await front(T.page); await T.page.waitForTimeout(400);
  ok(T.asked() === 1, 'coming back to the front asks the site for its version once');
  await T.page.evaluate(() => { location.hash = '#/practice'; }); await drawn(T.page); await T.page.waitForTimeout(1200);
  ok(await same(T.page), 'a change of screen stays in the same page');
  ok(T.errors.length === 0, 'no script error ' + T.errors.join(' | '));
  await T.ctx.close();
}

console.log('2. a newer version: loads on the next regular screen, never in the middle of a lesson');
{
  const T = await open(true);
  await front(T.page); await T.page.waitForTimeout(400);
  ok(T.asked() === 1, 'the check found the newer version');
  const lesson = await T.page.evaluate(() => { const a = [...document.querySelectorAll('a[href^="#/lesson/"]')][0]; return a && a.getAttribute('href'); })
    || await T.page.evaluate(async () => { location.hash = '#/course/apollo'; await new Promise((r) => setTimeout(r, 800)); const a = [...document.querySelectorAll('a[href^="#/lesson/"]')][0]; return a && a.getAttribute('href'); });
  ok(!!lesson, 'a lesson to open (' + lesson + ')');
  await T.page.evaluate((h) => { location.hash = h; }, lesson); await drawn(T.page); await T.page.waitForTimeout(1200);
  ok(await same(T.page) && await T.page.evaluate(() => document.body.classList.contains('in-player')), 'opening a lesson does not load the page again');
  const nav = T.page.waitForEvent('load', { timeout: 8000 }).then(() => true, () => false);
  await T.page.evaluate(() => { location.hash = '#/'; });
  ok(await nav, 'leaving the lesson for the campus loads the page again');
  await drawn(T.page);
  ok(!(await same(T.page)) && new URL(T.page.url()).hash === '#/', 'on the screen that was asked for (' + T.page.url() + ')');
  ok(T.errors.length === 0, 'no script error ' + T.errors.join(' | '));
  await T.ctx.close();
}

console.log('3. a page of an older build, and a screen whose script comes from the new one (tools/same_build.js)');
/* the tab opened before the deploy: its page has another id. The page that loads again is the new one, or with "stays" the older one again (a cache on the way) */
async function older(path, stays) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' }); let loads = 0;
  await ctx.addInitScript(([key]) => {
    try {
      localStorage.setItem('campus-acct', JSON.stringify({ n: 'רון', r: true })); localStorage.setItem(key, JSON.stringify({ user: { email: 'someone@example.com' } }));
      new MutationObserver(() => { if (/לא נטען/.test(document.body && document.body.innerText)) sessionStorage.setItem('e2e-said', '1'); }).observe(document, { childList: true, subtree: true });
    } catch (e) { /* about:blank */ }
  }, [TOKEN_KEY]);
  await ctx.route('**/admin/vendor/supabase.js', (r) => r.abort());
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await ctx.route(/\/maslul\/$/, (r) => { r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: loads++ && !stays ? page0 : page0.replace('content="' + id + '"', 'content="older1"') }); });
  const page = await ctx.newPage();
  await page.goto(BASE + '/maslul/' + path, { waitUntil: 'load' });
  return { ctx, page, loads: () => loads, said: () => page.evaluate(() => sessionStorage.getItem('e2e-said')) };
}
const topic = (page) => page.waitForFunction(() => { const e = document.querySelector('.les-page .les-in'); return !!e && e.innerText.trim().length > 10; }, null, { timeout: 10000 }).then(() => true, () => false);
{
  const T = await older('#/'); await drawn(T.page); await T.page.waitForTimeout(1500);
  ok(T.loads() === 1, 'on the home nothing loads again, although a topic was fetched ahead');
  await T.page.evaluate(() => { location.hash = '#/lesson/ap01/L1'; }); await T.page.waitForFunction((n) => document.querySelector('meta[name="campus-build"]').content === n, id, { timeout: 8000 }).catch(() => {});
  ok(T.loads() === 2 && new URL(T.page.url()).hash === '#/lesson/ap01/L1', 'on the way into a topic the new page comes, at the address of the topic (' + T.loads() + ', ' + T.page.url() + ')');
  ok(await topic(T.page), 'and the topic opens'); await T.page.waitForTimeout(600);
  ok(T.loads() === 2 && !(await T.said()), 'once, and nothing says on the way that the chapter did not come'); await T.ctx.close();
}
{
  const T = await older('#/lesson/ap01/L1', true);
  ok(await topic(T.page), 'a page that is still older after that: the topic opens all the same'); await T.page.waitForTimeout(600);
  ok(T.loads() === 2, 'and it was asked for again only once (' + T.loads() + ')'); await T.ctx.close();
}
{
  const T = await older('#/me'); await T.page.waitForFunction((n) => document.querySelector('meta[name="campus-build"]').content === n, id, { timeout: 8000 }).catch(() => {});
  await drawn(T.page); await T.page.waitForTimeout(600);
  ok(T.loads() === 2 && !(await T.said()), 'any other screen with a script of its own does the same (' + T.loads() + ')'); await T.ctx.close();
}

await browser.close(); server.close();
console.log('\n' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log(fails.map((f) => '  - ' + f).join('\n')); process.exit(1); }
