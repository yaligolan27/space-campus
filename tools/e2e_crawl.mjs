#!/usr/bin/env node
/* The whole site, the way a person walks it: every screen reachable from the campus home and from the in-person system,
   for every kind of account, on a computer and on a phone. A guard against "the site jumps between screens" (the user,
   2026-12-15): one app, one navigation, no dead ends, no screen that leaves the app for a page of the previous version.

     node tools/e2e_crawl.mjs [--shots DIR] [--quick] [--roles learner,admin] [--look '{"b":"stars"}'] [--list]        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself (no door, no database). Nobody signs in: each account kind is the small note
   campus/auth.js keeps (localStorage "campus-acct"), and the sign-in library is kept from loading. From each start it
   follows every link it can see, the rows of the menu under the user's letter, every course, chapter and big exam that is
   picked by a round window, and the first step of a topic; within the app by changing the address (#/...), as a press does.
   On every screen:
     - no script error, and the screen is drawn (not stuck on "loading", not empty)
     - a screen of the app has the navigation (the places in the bar on a computer, the tabs at the foot of a phone) with
       exactly one row marked, a place or a row of the menu; the very first visit, which asks one question, has only the
       menu; a focused screen (a lesson, an exam, a practice session) has instead a way out (the button that leads back)
     - it does not redraw by itself once drawn (nothing "jumps" under the hand)
     - nothing scrolls sideways
     - no button wears the browser's own grey face
     - on a phone, a field to write in has letters of 16 px at least (an iPhone zooms the page into a smaller one)
     - every word can be read on what it stands on, and a list to pick from has its arrow (tools/faint.mjs)
     - a phone that is turned on its side: no word and no sign stands under its camera, and nothing scrolls sideways
     - every link stays in the site's one version: the app, the account page, the landing page, the chapter media
       screen of the admins; never a page of the previous version (/apollo/…, /apollo-system/…, /admin/, /old/, /hub/)
   And across screens: the navigation is the same list on every screen of the campus, and on every screen of the system.
   --look walks the site in what a learner picked in the settings (campus:look), --list prints every address. */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FAINT, UNDER, SIDES } from './faint.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null;
const QUICK = args.includes('--quick');
const ONLY = args.includes('--roles') ? args[args.indexOf('--roles') + 1].split(',') : null;   /* some of the accounts, to run parts side by side */
const LOOK = args.includes('--look') ? args[args.indexOf('--look') + 1] : null;
const LIST = args.includes('--list');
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
   o owner of a digital course of the campus with cz.o = its courses, cm a manager of people in the campus) */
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
/* a sample of the many alike screens: the screens of chapter 1 of Apollo and of every chapter of the other courses (its opening,
   its first topic with the first step of it, its summary), the first exam, media and Riki talk of a chapter, and of the big exams of
   a course the one of its first part and the one of all of it, stand for the others */
const SAMPLE = /lesson\/ap(0[2-9]|1\d)\/|lesson\/[a-z]+\d\d\/L([2-9]|\d\d)|\/s([2-9]|\d\d)$|riki\/apollo-\d\d\/t([2-9]|\d\d)|exam\/ap(0[2-9]|1\d)|media\/ap(0[2-9]|1\d)|practice\/ch\/apollo-(0[2-9]|1\d)|course\/\w+\/exam\/p[2-9]/;
/* a talk with Riki has an address only once it began: this one is kept in the tab, after three explanations, so its screen is walked too */
const TALK = JSON.stringify({ uid: '', t: { 'apollo-01/t1': { mode: 'ai', pid: 'new', asked: [], step: 4, mood: 'happy', draft: '', at: 1, log: [
  { who: 'riki', text: 'היי, אני ריקי. בחלל אין כוח כבידה, נכון?' }, { who: 'me', text: 'דווקא יש, ובגובה 400 ק"מ הוא כמעט כמו כאן.' },
  { who: 'riki', text: 'אז למה הלוויין לא נופל?', note: 'בגובה התחנה הכוח חלש רק במעט.' }, { who: 'me', text: 'הוא נופל, אבל זז הצידה מהר.' }, { who: 'riki', text: 'רשמתי.', note: 'הוא נופל סביב כדור הארץ.' },
  { who: 'me', text: 'ולכן נראה שהוא מרחף.' }, { who: 'riki', text: 'הבנתי.' }] } } });
/* the learner has begun: a chapter behind, a topic of the next one, three days of practice, and questions that wait today. So the screens that tell of it are
   walked too (the home with its courses, the launcher on its pad, the stars). The other accounts are at the very beginning */
const RECORD = await (async () => {
  const file = async (f) => JSON.parse(await readFile(join(ROOT, 'maslul/data', f), 'utf8')), now = Date.now(), day = 864e5, ago = (d) => new Date(now - d * day).toISOString();
  const [a, b] = (await file('apollo.json')).chapters, cards = (await file('apollo-cards.json')).cards.filter((c) => c.ch === a.id || (c.ch === b.id && /^t1-/.test(c.sec)));      /* the questions of every topic that was finished */
  return JSON.stringify({ v: 1, started: ago(9), course: 'apollo', cur: {}, topic: b.id, evidence: [], sims: [], prefs: {}, saved: ago(0.1),
    topics: { [a.id]: { lessons: Object.fromEntries(a.lessons.map((l) => [l.id, { done: ago(8), test: { pass: true, score: 7, of: 8 } }])), test: { pass: true, score: 17, of: 20 } }, [b.id]: { lessons: { [b.lessons[0].id]: { done: ago(2) } } } },
    cards: Object.fromEntries(cards.map((c, i) => [c.id, i < 12 ? { due: now - 36e5, topic: c.ch, seeded: now - 2 * day } : { S: 9, D: 5, last: now - 3 * day, due: now + 6 * day, reps: 2, lapses: 0, g: 3, topic: c.ch }])),
    days: Object.fromEntries([1, 2, 3].map((k) => [ago(k).slice(0, 10), 5])) });
})();
/* where a link may lead outside the app */
const ALLOWED_OUT = /^\/(account\/(index\.html)?|welcome\/|privacy\/|terms\/|admin\/media\.html|)$/;
const OLD = /^\/(apollo|apollo-system|admin|old|hub)(\/|$)/;

let pass = 0; const fails = [];
function check(name, ok, detail) { if (ok) pass++; else { fails.push(name + (detail ? '   ' + detail : '')); } }

const browser = await chromium.launch();
const navLists = {};                     // role@width@space -> the navigation's list of addresses, as first seen
async function walk(role, note, width) {
  const phone = width <= 760, who = role + '@' + width;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce' });
  await ctx.addInitScript(([n, key, look, talk, rec]) => {
    try {
      if (sessionStorage.getItem('e2e-seeded')) return; sessionStorage.setItem('e2e-seeded', '1');
      localStorage.setItem('campus-acct', JSON.stringify(n)); localStorage.setItem(key, JSON.stringify({ user: { email: 'someone@example.com' } }));
      if (look) localStorage.setItem('campus:look', look);
      if (rec) localStorage.setItem('etz7-state:solo', rec);
      sessionStorage.setItem('apollo:talk', talk);
    } catch (e) { /* about:blank */ }
  }, [note, TOKEN_KEY, LOOK, TALK, role === 'learner' ? RECORD : null]);
  await ctx.route('**/admin/vendor/supabase.js', (r) => r.abort());
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  const page = await ctx.newPage(), device = phone && await ctx.newCDPSession(page);
  let errors = [];
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|net::|ERR_/.test(m.text())) errors.push(m.text()); });
  await page.goto(BASE + '/maslul/#/', { waitUntil: 'load' });
  await page.waitForSelector('#app:not([aria-busy])', { timeout: 15000 });
  await page.evaluate(() => { window.__samePage = 1; });          /* gone if the window ever loads a page again */

  /* all the launchers: the link to them stands in the practice, once there is one to do */
  const seen = new Set(), queue = ['#/', '#/sys', '#/practice/launchers', '#/sys/practice/launchers'];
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
    const s = await page.evaluate((phone) => {
      const vis = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
      const all = (q) => [...document.querySelectorAll(q)], bar = document.getElementById('bar'), sys = /^#\/sys(\/|$)/.test(location.hash);
      const step = /^#\/(?:sys\/)?lesson\/\w+\/L\d+$/.test(location.hash) ? [location.hash + '/s1'] : [], exam = /\/sum$/.test(location.hash) ? [location.hash.replace('/lesson/', '/exam/').replace('/sum', '')] : [];
      return {
        hash: location.hash, path: location.pathname, same: window.__samePage === 1, player: document.body.classList.contains('in-player'),
        close: vis(document.querySelector('.ptop a.back[href], .les-top a.les-back[href]')),
        first: !!bar && !all('#bar .nav-i').length, menu: vis(document.querySelector('#bar [data-who]')) && all('#whoMenu a.menu-i').length > 0,
        nav: phone ? vis(document.querySelector('.tabbar')) : all('#bar .nav-i').some(vis),
        marked: all('#bar [aria-current="page"]').length, tabs: all('.tabbar [aria-current="page"]').length,
        list: all('#bar .nav-i, #whoMenu a.menu-i').map((a) => a.getAttribute('href')).join(' '), sys,
        wide: document.documentElement.scrollWidth - (phone ? screen.width : document.documentElement.clientWidth),
        /* an iPhone zooms the page into a field with smaller letters, and does not zoom back */
        small: phone ? all('input,select,textarea').filter((x) => vis(x) && !/^(checkbox|radio|range|button|submit|file|color)$/.test(x.type) && parseFloat(getComputedStyle(x).fontSize) < 16)
          .map((x) => (x.id || x.name || x.className || x.type) + ' ' + getComputedStyle(x).fontSize) : [],
        /* a button that nobody dressed: the grey face and the raised edge of the browser itself */
        bare: all('button').filter((b) => { if (!vis(b)) return false; const c = getComputedStyle(b);
          return /outset/.test(c.borderTopStyle + c.borderRightStyle + c.borderLeftStyle) || /^rgb\((239, 239, 239|107, 107, 107)\)$/.test(c.backgroundColor); }).map((b) => b.className || b.textContent.trim().slice(0, 30)),
        links: all('a[href]').filter((a) => vis(a) || a.matches('#whoMenu a, .tps a')).map((a) => a.href)
          /* the topics of a chapter are folded on a phone; and what is picked by a round window has no address of its own on the
             screen: a course of the home, a chapter or a big exam of the wheel */
          .concat(all('button[data-course]').map((b) => '#/course/' + b.dataset.course),
            all('.chs button[data-ch]').map((b) => (sys ? '#/sys' : '#') + '/lesson/' + b.dataset.ch + '/open'), sys ? [] : all('.chs button[data-ch]').map((b) => '#/lesson/' + b.dataset.ch + '/fast'), all('.chs button[data-exam]').map((b) => location.hash + '/exam/' + b.dataset.exam), step, exam).map((x) => new URL(x, location.href).href),
      };
    }, phone);
    const at = who + ' ' + h, faint = await page.evaluate(FAINT);
    if (LIST) console.log('    ' + at + (drawn ? '' : '   NOT DRAWN'));
    check(at + ': drawn', drawn);
    check(at + ': no script errors', errors.length === 0, errors.slice(0, 3).join(' | '));
    check(at + ': every button is dressed', !s.bare.length, [...new Set(s.bare)].slice(0, 4).join(' | '));
    check(at + ': stays in the app, in the same page', s.path === '/maslul/' && s.same, s.path + (s.same ? '' : ' (the page was loaded again)'));
    if (s.player) check(at + ': a focused screen has a way out', s.close);
    else {
      check(at + ': has the menu under the letter of the user', s.menu);
      /* the door of the in-person system, for who is not in its course: no places to go to there, only its button and the menu, which leads back to the campus */
      const door = s.sys && !(note.c || note.a);
      if (s.first) check(at + ': only the home on the very first visit, and the door of the in-person system, have no places', (s.hash === '#/' || s.hash === '' || door) && !s.nav);
      if (s.first && door) check(at + ': the door of the system leads back to the campus', / #\/$|^#\/$|(^| )#\/( |$)/.test(s.list), s.list);
      if (s.first) { /* no row to mark */ }
      else {
        check(at + ': has the navigation', s.nav);
        /* a place, or else a row of the menu. The tabs of a phone are the places alone, so a screen of the menu marks none */
        check(at + ': exactly one row of the navigation is marked', s.marked === 1 && s.tabs <= 1, 'marked ' + s.marked + ', tabs ' + s.tabs);
      }
    }
    check(at + ': does not redraw by itself', redraws === 0, redraws + ' redraws');
    check(at + ': nothing scrolls sideways', s.wide <= 1, s.wide + 'px');
    check(at + ': every word can be read on what it stands on, and every list to pick from has its arrow', !faint.length, faint.slice(0, 5).join(' | '));
    check(at + ': a field to write in has letters of 16 px at least on a phone', !s.small.length, s.small.slice(0, 4).join(', '));
    if (!s.player && !s.first) {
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
    const under = await page.evaluate(UNDER);
    check(at + ': words that scroll pass under the bar, not over its words', !under.length, under.slice(0, 3).join(' | '));
    /* the phone is turned on its side, as in the hand of whoever reads: its camera stands at one of its sides now, and it keeps the same room free at both. And then back */
    if (phone) {
      const turned = async (width, height, side, foot) => { await device.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 0, right: side, bottom: foot, left: side } }); await page.setViewportSize({ width, height }); await page.waitForTimeout(150); };      /* the room first: a phone gives both at once, and what is laid out by hand is laid out when the size changes */
      errors = []; await turned(844, 340, 47, 21);
      const sides = await page.evaluate(SIDES, [47, 47]), more = await page.evaluate(() => document.documentElement.scrollWidth - screen.width);
      check(at + ': a phone on its side: no word and no sign under its camera, and nothing scrolls sideways', !sides.length && more <= 1 && !errors.length, sides.slice(0, 4).concat(more > 1 ? more + 'px' : [], errors.slice(0, 2)).join(' | '));
      if (SHOTS && n <= 3) await page.screenshot({ path: join(SHOTS, `${role}-side-${n}.png`) });
      await turned(width, 844, 0, 0);
    }
  }
  check(who + ': walked the site (' + n + ' screens)', n >= (note.c || note.a ? 30 : 5), String(n));
  console.log(`  ${who}: ${n} screens`);
  await ctx.close();
}
/* one kind of account after the other, and its widths side by side */
for (const [role, note] of Object.entries(ROLES)) if (!ONLY || ONLY.includes(role)) await Promise.all(WIDTHS.map((w) => walk(role, note, w)));
await browser.close(); server.close();

/* one line per kind of fault, with where it happened */
const by = new Map();
for (const f of fails) { const [where, ...rest] = f.split(': '); const k = rest.join(': '); by.set(k, (by.get(k) || []).concat(where)); }
for (const [k, w] of by) console.log('  FAIL  ' + k + '\n        at ' + w.slice(0, 6).join(', ') + (w.length > 6 ? ` (+${w.length - 6})` : ''));
if (fails.length) { console.log(`\nנכשל: ${fails.length} בדיקות נכשלו, ${pass} עברו`); process.exit(1); }
console.log(`עבר: כל המסכים של האתר, לכל סוג חשבון ובכל רוחב: ${pass} בדיקות עברו`);
