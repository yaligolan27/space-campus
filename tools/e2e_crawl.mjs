#!/usr/bin/env node
/* The whole site, the way a person walks it: every screen reachable from the campus home and from the in-person system,
   for every kind of account, on a computer and on a phone. A guard against "the site jumps between screens" (the user,
   2026-12-15): one app, one navigation, no dead ends, no screen that leaves the app for a page of the previous version.

     node tools/e2e_crawl.mjs [--shots DIR] [--quick] [--roles learner,admin] [--look '{"b":"stars"}']        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself (no door, no database). Nobody signs in: each account kind is the small note
   campus/auth.js keeps (localStorage "campus-acct"), and the sign-in library is kept from loading. From each start it
   follows every link it can see, within the app by changing the address (#/...), as a press on the link does.
   On every screen:
     - no script error, and the screen is drawn (not stuck on "loading", not empty)
     - a screen of the app has the navigation (side bar on a computer, tab bar on a phone) with exactly one row marked;
       a focused screen (a lesson, an exam, a practice session) has instead a way out (the close button)
     - it does not redraw by itself once drawn (nothing "jumps" under the hand)
     - nothing scrolls sideways
     - with --look (what a learner picked in the settings, campus:look) and a sky in it: every word that stands on the sky
       itself, with no surface behind it, has the soft edge that keeps it readable (app.css, "the sky")
     - every link stays in the site's one version: the app, the account page, the landing page, the chapter media
       screen of the admins; never a page of the previous version (/apollo/…, /apollo-system/…, /admin/, /old/, /hub/)
   And across screens: the navigation is the same list on every screen of the campus, and on every screen of the system. */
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
const QUICK = args.includes('--quick');
const ONLY = args.includes('--roles') ? args[args.indexOf('--roles') + 1].split(',') : null;   /* some of the accounts, to run parts side by side */
const LOOK = args.includes('--look') ? args[args.indexOf('--look') + 1] : null;
const ROOT = resolve(here, 'dist'), TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4' };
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
if (SHOTS) await mkdir(SHOTS, { recursive: true });

/* the account kinds (the note's letters: r registered, t trainee, c in the course, k attendance on, s staff, l senior, a admin,
   o owner of a digital course of the campus with cz.o = its courses, cm a commander of the campus) */
const ROLES = {
  newcomer: { n: 'דנה', r: false },
  learner: { n: 'רון', r: true },
  owner: { n: 'מיכל', r: true, o: 1, cz: { o: ['apollo'], h: [], x: [], e: ['apollo'] } },
  campus_commander: { n: 'גל', r: true, cm: true, cz: { o: [], h: [], x: [], e: ['apollo'] } },
  trainee: { n: 'נועה', r: true, t: true, c: true, k: true },
  commander: { n: 'אבי', r: true, s: true, c: true },
  admin: { n: 'יהלי', r: true, a: true, s: true, c: true, t: true, l: true },
};
const WIDTHS = QUICK ? [1280, 390] : [1440, 900, 390];
/* a sample of the many alike screens: the stages of chapter 1 (its opening, first topic and summary), and the first exam,
   media and Riki talk of a chapter, stand for the others */
const SAMPLE = /lesson\/ap(0[2-9]|1\d)\/|lesson\/ap\d\d\/L([2-9]|\d\d)|\/s\d+$|riki\/apollo-\d\d\/t([2-9]|\d\d)|exam\/ap(0[2-9]|1\d)|media\/ap(0[2-9]|1\d)|practice\/ch\/apollo-(0[2-9]|1\d)/;
/* where a link may lead outside the app */
const ALLOWED_OUT = /^\/(account\/(index\.html)?|welcome\/|admin\/media\.html|)$/;
const OLD = /^\/(apollo|apollo-system|admin|old|hub)(\/|$)/;

let pass = 0; const fails = [];
function check(name, ok, detail) { if (ok) pass++; else { fails.push(name + (detail ? '   ' + detail : '')); } }

const browser = await chromium.launch();
const navLists = {};                     // role@width@space -> the navigation's list of addresses, as first seen
for (const [role, note] of Object.entries(ROLES)) for (const width of WIDTHS) {
  if (ONLY && !ONLY.includes(role)) continue;
  const phone = width <= 760, who = role + '@' + width;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce' });
  await ctx.addInitScript(([n, key, look]) => {
    try {
      if (sessionStorage.getItem('e2e-seeded')) return; sessionStorage.setItem('e2e-seeded', '1');
      localStorage.setItem('campus-acct', JSON.stringify(n)); localStorage.setItem(key, JSON.stringify({ user: { email: 'someone@example.com' } }));
      if (look) localStorage.setItem('campus:look', look);
    } catch (e) { /* about:blank */ }
  }, [note, TOKEN_KEY, LOOK]);
  await ctx.route('**/admin/vendor/supabase.js', (r) => r.abort());
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  const page = await ctx.newPage();
  let errors = [];
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|net::|ERR_/.test(m.text())) errors.push(m.text()); });
  await page.goto(BASE + '/maslul/#/', { waitUntil: 'load' });
  await page.waitForSelector('#app:not([aria-busy])', { timeout: 15000 });
  await page.evaluate(() => { window.__samePage = 1; });          /* gone if the window ever loads a page again */

  const seen = new Set(), queue = ['#/', '#/sys'];
  let n = 0;
  while (queue.length) {
    const h = queue.shift(); if (seen.has(h)) continue; seen.add(h); n++;
    errors = [];
    /* as a press on a link of the app does: the address changes in the same page */
    await page.evaluate((x) => { location.hash = x; }, h);
    const drawn = await page.waitForFunction(() => { const a = document.getElementById('app'); return a && !a.hasAttribute('aria-busy') && !/^\s*$/.test(a.innerText) && !a.querySelector('.app-load'); }, null, { timeout: 8000 }).then(() => true, () => false);
    await page.waitForTimeout(250);
    const redraws = await page.evaluate(() => new Promise((ok) => {
      const a = document.getElementById('app'); let k = 0;
      const mo = new MutationObserver((l) => { for (const r of l) if (r.target === a) k++; });
      mo.observe(a, { childList: true }); setTimeout(() => { mo.disconnect(); ok(k); }, 900);
    }));
    const s = await page.evaluate(() => {
      const vis = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
      const side = document.getElementById('sideNav'), tab = document.querySelector('.tabbar');
      const navEl = vis(side) ? side : vis(tab) ? tab : null;
      return {
        hash: location.hash, path: location.pathname, same: window.__samePage === 1, player: document.body.classList.contains('in-player'),
        close: vis(document.querySelector('.ptop a.iconbtn, .ptop a[href^="#"]')),
        nav: !!navEl, marked: navEl ? navEl.querySelectorAll('[aria-current="page"]').length : -1,
        list: side ? [...side.querySelectorAll('a.nav-i')].map((a) => a.getAttribute('href')).join(' ') : '',
        sys: /^#\/sys(\/|$)/.test(location.hash),
        wide: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        links: [...document.querySelectorAll('a[href]')].filter(vis).map((a) => a.href),
      };
    });
    const at = who + ' ' + h;
    check(at + ': drawn', drawn);
    check(at + ': no script errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    check(at + ': stays in the app, in the same page', s.path === '/maslul/' && s.same, s.path + (s.same ? '' : ' (the page was loaded again)'));
    if (s.player) check(at + ': a focused screen has a way out', s.close);
    else {
      check(at + ': has the navigation', s.nav);
      /* the side bar marks the screen's row; a phone's tab bar has five tabs, so a screen without a tab of its own marks none */
      check(at + ': exactly one row of the navigation is marked', phone ? s.marked <= 1 : s.marked === 1, 'marked ' + s.marked);
    }
    check(at + ': does not redraw by itself', redraws === 0, redraws + ' redraws');
    check(at + ': nothing scrolls sideways', s.wide <= 1, s.wide + 'px');
    if (LOOK && s.nav) {
      const lost = await page.evaluate(() => { const out = new Set(), t = document.createTreeWalker(document.getElementById('app'), NodeFilter.SHOW_TEXT); let n;
        if (!document.documentElement.hasAttribute('data-sky')) return [];
        while ((n = t.nextNode())) { const e = n.parentElement, c = getComputedStyle(e); if (!n.data.trim() || c.visibility === 'hidden' || !e.getClientRects().length || c.textShadow !== 'none') continue;
          let x = e; for (; x && x !== document.body; x = x.parentElement) { const k = getComputedStyle(x), m = k.backgroundColor.match(/[\d.]+/g) || []; if (x.tagName === 'svg' || k.backgroundImage !== 'none' || m.length < 4 || +m[3] > .5) break; }
          if (x === document.body) out.add(e.tagName.toLowerCase() + '.' + e.className + ' "' + n.data.trim().slice(0, 30) + '"'); }
        return [...out]; });
      check(at + ': every word on the sky itself has its edge', !lost.length, lost.slice(0, 4).join(' | '));
    }
    if (!s.player && s.list && !phone) {
      const k = who + (s.sys ? ' system' : ' campus');
      if (!navLists[k]) navLists[k] = s.list;
      check(at + ': the same navigation as every other screen of the ' + (s.sys ? 'system' : 'campus'), navLists[k] === s.list);
    }
    for (const l of s.links) {
      const u = new URL(l);
      if (u.origin !== BASE) continue;
      if (u.pathname === '/maslul/' || u.pathname === '/maslul/index.html') {
        check(at + ': links to the app by its own address (/maslul/#/…), not index.html', u.pathname === '/maslul/', l);
        const x = u.hash || '#/';
        if (!SAMPLE.test(x) && !seen.has(x) && !queue.includes(x)) queue.push(x);
      } else if (!/\.(json|mp4|mp3|pdf|png|jpg|vtt)$/.test(u.pathname)) {
        check(at + ': a link outside the app leads only to the account or landing page, never to the previous version', ALLOWED_OUT.test(u.pathname) && !OLD.test(u.pathname.replace(/^\/admin\/media\.html$/, '')), u.pathname + u.hash);
      }
    }
    if (SHOTS && n <= 3) await page.screenshot({ path: join(SHOTS, `${role}-${width}-${n}.png`) });
  }
  check(who + ': walked the site (' + n + ' screens)', n >= (note.c || note.a ? 30 : 5), String(n));
  console.log(`  ${who}: ${n} screens`);
  await ctx.close();
}
await browser.close(); server.close();

/* one line per kind of fault, with where it happened */
const by = new Map();
for (const f of fails) { const [where, ...rest] = f.split(': '); const k = rest.join(': '); by.set(k, (by.get(k) || []).concat(where)); }
for (const [k, w] of by) console.log('  FAIL  ' + k + '\n        at ' + w.slice(0, 6).join(', ') + (w.length > 6 ? ` (+${w.length - 6})` : ''));
if (fails.length) { console.log(`\nנכשל: ${fails.length} בדיקות נכשלו, ${pass} עברו`); process.exit(1); }
console.log(`עבר: כל המסכים של האתר, לכל סוג חשבון ובכל רוחב: ${pass} בדיקות עברו`);
