#!/usr/bin/env node
/* End-to-end check of the navigation of the Apollo system (engine/nav.js, side_nav in tools/build.py).

     node tools/e2e_nav.mjs [--shots DIR] [--quick]        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself and opens the real pages in a browser as a visitor and as seven kinds of account. Nobody signs
   in: the browser gets the small note campus/auth.js keeps (localStorage "campus-acct"), and the sign-in library is kept from
   loading so the note stays as written. No database is needed.
     1. a computer   the side bar shows exactly the rows of the account, and the open page is the marked one
     2. a phone      the bottom bar shows the right tabs, and "עוד" opens the whole list and closes again
     3. the commanders' system: the row of the open screen (#requests ...) is the marked one
     4. the rows follow the account when it changes (event campus:acct)
     5. every page at 20 widths: no sideways scroll, nothing under the side bar, no cut label   (--quick skips this part) */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null, QUICK = args.includes('--quick');
const ROOT = resolve(here, 'dist'), TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

const server = createServer(async (req, res) => {
  try {
    let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    let f = join(ROOT, p);
    if (!f.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    if ((await stat(f)).isDirectory()) f = join(f, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(await readFile(f));
  } catch (e) { res.writeHead(404).end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;

/* ---------- the accounts: the note auth.js would keep for each, and what each must see ---------- */
const at = Date.now() + 1e9;
const STUDY = ['מפת הקורס', 'תרגול יומי', 'מלמדים את ריקי', 'האזור האישי'];
const WHO = {
  visitor: { note: null, side: [...STUDY, 'לוח הזמנים', 'נוכחות'], tabs: ['קורס', 'תרגול', 'לו״ז', 'נוכחות', 'עוד'], foot: 'כניסה עם Google' },
  registered: { note: { n: 'דנה', r: true, at }, side: STUDY, tabs: ['קורס', 'תרגול', 'אישי', 'עוד'] },
  trainee: { note: { n: 'נועה', r: true, c: true, t: true, k: true, at }, side: [...STUDY, 'לוח הזמנים', 'נוכחות'], tabs: ['קורס', 'תרגול', 'לו״ז', 'נוכחות', 'עוד'] },
  lecturer: { note: { n: 'גיל', r: true, c: true, g: true, at }, side: [...STUDY, 'לוח הזמנים'], tabs: ['קורס', 'תרגול', 'לו״ז', 'אישי', 'עוד'] },
  commander: { note: { n: 'עומר', r: true, s: true, c: true, at }, side: [...STUDY, 'לוח הזמנים', 'מערכת המפקדים', 'סטטיסטיקת הקורס'], tabs: ['קורס', 'תרגול', 'לו״ז', 'מפקדים', 'עוד'] },
  lead: { note: { n: 'מאיה', r: true, s: true, l: true, c: true, at }, side: [...STUDY, 'לוח הזמנים', 'מערכת המפקדים', 'בקשות הצטרפות', 'סגל המחזור', 'סטטיסטיקת הקורס'], tabs: ['קורס', 'תרגול', 'לו״ז', 'מפקדים', 'עוד'] },
  admin: { note: { n: 'יעל', r: true, a: true, s: true, c: true, at }, side: [...STUDY, 'לוח הזמנים', 'מערכת המפקדים', 'בקשות הצטרפות', 'סגל והרשאות', 'משתמשים', 'לוח בקרה'], tabs: ['קורס', 'תרגול', 'לו״ז', 'מפקדים', 'עוד'] },
  /* an admin who is also a trainee with attendance on: every row there is. The pages are measured with this one. */
  everything: { note: { n: 'יהלי', r: true, a: true, s: true, c: true, t: true, k: true, at }, side: [...STUDY, 'לוח הזמנים', 'נוכחות', 'מערכת המפקדים', 'בקשות הצטרפות', 'סגל והרשאות', 'משתמשים', 'לוח בקרה'], tabs: ['קורס', 'תרגול', 'לו״ז', 'נוכחות', 'עוד'] },
};
const PAGES = { map: '/apollo/', practice: '/apollo/practice/', me: '/apollo/me/', riki: '/apollo/riki/', schedule: '/apollo-system/schedule/', checkin: '/apollo-system/checkin/', staff: '/apollo-system/staff/' };

const SETTLE = 900;       /* the list rides a spring (engine/feel.js): give it time to come to rest */
let pass = 0, fail = 0;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail ? '   ' + detail : '')); } }
function eq(name, got, want) { check(name, same(got, want), 'got ' + JSON.stringify(got) + ', expected ' + JSON.stringify(want)); }

const browser = await chromium.launch();
async function open(who, width, path) {
  const phone = width <= 760;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone });
  await ctx.addInitScript(([note, key]) => {
    if (!note) return;
    localStorage.setItem('campus-acct', JSON.stringify(note));
    localStorage.setItem(key, JSON.stringify({ user: { email: 'someone@example.com' } }));
  }, [WHO[who].note, TOKEN_KEY]);
  const page = await ctx.newPage();
  await page.route('**/admin/vendor/supabase.js', (r) => r.abort());
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(BASE + path, { waitUntil: 'load' });
  await page.waitForTimeout(200);
  return { ctx, page };
}
/* the rows a person can see, by the label that shows; the marked one; in the bar or in the sheet */
const rows = (page, inside) => page.evaluate((sel) => {
  const box = document.querySelector(sel), on = (e) => e.getClientRects().length > 0;
  const at = (e) => { const q = e.getBoundingClientRect(); return [Math.round(q.top / 8), -q.right]; };          /* as the eye reads it: top to bottom, right to left */
  const list = [...box.querySelectorAll('.sn-row,.sn-more')].filter(on).sort((a, b) => at(a)[0] - at(b)[0] || at(a)[1] - at(b)[1]);
  const label = (e) => { const s = [...e.querySelectorAll('.tb-lbl span')].find(on); return (s || e.querySelector('.tb-lbl') || e).textContent.trim(); };
  return { all: list.map(label), cur: list.filter((e) => e.getAttribute('aria-current') === 'page' || e.classList.contains('sn-cur')).map(label),
    titles: [...box.querySelectorAll('.sn-t')].filter(on).map((e) => e.textContent.trim()) };
}, inside);
const shot = async (page, name) => { if (SHOTS) { await mkdir(SHOTS, { recursive: true }); await page.screenshot({ path: join(SHOTS, name + '.png') }); } };

/* ---------- 1. a computer: the side bar of every account ---------- */
console.log('1. side bar on a computer');
for (const who of Object.keys(WHO)) {
  const { ctx, page } = await open(who, 1440, PAGES.map);
  const r = await rows(page, '#sidenav');
  eq(who + ': rows of the side bar', r.all, [...WHO[who].side, 'קמפוס חלל']);
  eq(who + ': the open page is the marked row', r.cur, ['מפת הקורס']);
  check(who + ': group title of the staff rows only for staff', r.titles.includes('ניהול הקורס') === !!(WHO[who].note && WHO[who].note.s), JSON.stringify(r.titles));
  check(who + ': no "עוד" button on a computer', !r.all.includes('עוד'));
  await shot(page, 'side-' + who);
  await ctx.close();
}
for (const [id, path] of Object.entries(PAGES)) {
  const { ctx, page } = await open('everything', 1100, path);
  const r = await rows(page, '#sidenav');
  eq('rail, page ' + id + ': one marked row', r.cur.length, 1);
  const href = await page.evaluate(() => document.querySelector('#sidenav .sn-row[aria-current="page"]').getAttribute('href'));
  check('rail, page ' + id + ': the marked row does not reload the page', href.charAt(0) === '#', href);
  if (id === 'schedule') await shot(page, 'rail-schedule');
  await ctx.close();
}

/* ---------- 2. a phone: the bottom bar and the whole list ---------- */
console.log('2. bottom bar and "עוד" on a phone');
for (const who of Object.keys(WHO)) {
  const { ctx, page } = await open(who, 390, PAGES.map);
  const r = await rows(page, '#sidenav');
  eq(who + ': tabs of the bottom bar', r.all, WHO[who].tabs);
  eq(who + ': the course tab is lit', r.cur, ['קורס']);
  await page.click('#sidenav .sn-more');
  await page.waitForTimeout(SETTLE);
  check(who + ': "עוד" opens the list', await page.evaluate(() => document.body.classList.contains('nav-open') && document.querySelector('.sn-more').getAttribute('aria-expanded') === 'true'));
  const s = await rows(page, '#sn-sheet');
  eq(who + ': the list holds every row of the account', s.all, [...WHO[who].side, WHO[who].foot || 'החשבון שלי', 'קמפוס חלל']);
  const fits = await page.evaluate(() => { const q = document.getElementById('sn-sheet').getBoundingClientRect(); return q.bottom <= innerHeight + 1 && q.top >= 40 && q.left >= 0 && q.right <= innerWidth; });
  check(who + ': the list is inside the screen', fits);
  if (who === 'everything' || who === 'trainee') await shot(page, 'phone-more-' + who);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(SETTLE);
  check(who + ': Esc closes the list and returns to the button', await page.evaluate(() => !document.body.classList.contains('nav-open') && document.activeElement.classList.contains('sn-more')));
  await ctx.close();
}
{
  const { ctx, page } = await open('trainee', 390, PAGES.riki);
  const r = await rows(page, '#sidenav');
  eq('a page without a tab of its own lights "עוד"', r.cur, ['עוד']);
  await page.click('#sidenav .sn-more'); await page.waitForTimeout(SETTLE);
  eq('and is the marked row inside the list', (await rows(page, '#sn-sheet')).cur, ['מלמדים את ריקי']);
  await page.mouse.click(195, 60); await page.waitForTimeout(SETTLE);
  check('a tap outside the list closes it', await page.evaluate(() => !document.body.classList.contains('nav-open')));
  await page.click('#sidenav .sn-more'); await page.waitForTimeout(SETTLE);
  await Promise.all([page.waitForURL('**/apollo-system/schedule/**'), page.click('#sn-sheet .sn-row[data-id="schedule"]')]);
  eq('a row of the list opens its page, and its tab is lit there', (await rows(page, '#sidenav')).cur, ['לו״ז']);
  await Promise.all([page.waitForURL('**/apollo-system/checkin/**'), page.click('#sidenav .sn-row[data-id="checkin"]')]);
  eq('the attendance tab opens the check-in page', (await rows(page, '#sidenav')).cur, ['נוכחות']);
  await shot(page, 'phone-checkin');
  await ctx.close();
}

/* ---------- 3. the commanders' system: one page, several screens ---------- */
console.log('3. screens of the commanders\' system');
{
  const { ctx, page } = await open('admin', 1440, PAGES.staff);
  eq('no screen named: the system itself is marked', (await rows(page, '#sidenav')).cur, ['מערכת המפקדים']);
  for (const [hash, label] of [['#requests', 'בקשות הצטרפות'], ['#team', 'סגל והרשאות'], ['#users', 'משתמשים'], ['#today', 'מערכת המפקדים']]) {
    await page.evaluate((h) => { location.hash = h; }, hash); await page.waitForTimeout(120);
    eq('screen ' + hash, (await rows(page, '#sidenav')).cur, [label]);
  }
  await ctx.close();
  const c = await open('commander', 1440, PAGES.staff + '#users');
  eq('a screen the account has no row for marks the system itself', (await rows(c.page, '#sidenav')).cur, ['מערכת המפקדים']);
  await c.ctx.close();
  const l = await open('lead', 1440, PAGES.map);
  await Promise.all([l.page.waitForURL('**/apollo-system/staff/**'), l.page.click('#sidenav .sn-row[data-id="team"]:visible')]);
  await l.page.waitForTimeout(200);
  eq('from another page, a staff row opens its screen', [new URL(l.page.url()).hash, (await rows(l.page, '#sidenav')).cur], ['#team', ['סגל המחזור']]);
  await l.ctx.close();
}

/* ---------- 4. the account changes while the page is open ---------- */
console.log('4. sign-in and sign-out without a reload');
{
  const { ctx, page } = await open('admin', 1440, PAGES.map);
  await page.evaluate(() => document.dispatchEvent(new CustomEvent('campus:acct', { detail: null })));
  eq('after sign-out: the visitor\'s rows', (await rows(page, '#sidenav')).all, [...WHO.visitor.side, 'קמפוס חלל']);
  await page.evaluate((n) => document.dispatchEvent(new CustomEvent('campus:acct', { detail: n })), WHO.lecturer.note);
  eq('after a sign-in: the rows of that account', (await rows(page, '#sidenav')).all, [...WHO.lecturer.side, 'קמפוס חלל']);
  await ctx.close();
}

/* ---------- pages that keep the whole width (a chapter, an exam, a simulation frame of the campus) ---------- */
console.log('5. pages without the navigation');
for (const path of ['/apollo/01-orbital-mechanics/', '/apollo/exam-p1/', '/hub/apollo-sims/01-orbital-mechanics.html', '/apollo-system/', '/account/']) {
  const { ctx, page } = await open('admin', 1440, path);
  const d = await page.evaluate(() => ({ nav: !!document.getElementById('sidenav'), pad: getComputedStyle(document.body).paddingInlineStart, sw: document.documentElement.scrollWidth, vw: Math.min(innerWidth, screen.width) }));
  check(path + ': no side bar and no room kept for one', !d.nav && d.pad === '0px' && d.sw <= d.vw + 1, JSON.stringify(d));
  await ctx.close();
}

/* ---------- 6. every page at many widths ---------- */
if (!QUICK) {
  console.log('6. every page at 20 widths');
  const widths = [320, 360, 390, 430, 600, 760, 761, 800, 880, 900, 1000, 1001, 1010, 1100, 1239, 1240, 1280, 1366, 1440, 1920];
  for (const w of widths) {
    const { ctx, page } = await open('everything', w, PAGES.map);
    for (const [id, path] of Object.entries(PAGES)) {
      if (id !== 'map') { await page.goto(BASE + path, { waitUntil: 'load' }); await page.waitForTimeout(200); }
      const d = await page.evaluate(() => {
        const nav = document.getElementById('sidenav'), r = nav.getBoundingClientRect(), main = document.querySelector('main').getBoundingClientRect();
        const bar = document.querySelector('.topbar').getBoundingClientRect(), on = (e) => e.getClientRects().length > 0;
        const list = [...nav.querySelectorAll('.sn-row,.sn-more')].filter(on);
        return { sw: document.documentElement.scrollWidth, vw: Math.min(innerWidth, screen.width), navLeft: Math.round(r.left), mainRight: Math.round(main.right), bar: [Math.round(bar.left), Math.round(bar.right)],
          acct: !!document.getElementById('campus-acct'), tall: nav.scrollHeight > nav.clientHeight + 1,
          cut: list.filter((e) => { const s = [...e.querySelectorAll('.tb-lbl span')].find(on); return s && s.scrollWidth > s.clientWidth + 1; }).length,
          out: list.filter((e) => { const q = e.getBoundingClientRect(); return q.left < r.left - 1 || q.right > r.right + 1; }).length };
      });
      const bad = [];
      if (d.sw > d.vw + 1) bad.push('sideways scroll');
      if (w > 760 && d.mainRight > d.navLeft + 1) bad.push('content under the side bar');
      if (w > 760 && (d.bar[0] !== 0 || d.bar[1] !== d.vw)) bad.push('top bar not full width');
      if (d.cut) bad.push('a cut label');
      if (d.out) bad.push('a row outside the bar');
      if (!d.acct) bad.push('no account button');
      check(id + ' at ' + w + 'px', !bad.length, bad.join(', ') + ' ' + JSON.stringify(d));
    }
    await ctx.close();
  }
}

await browser.close();
server.close();
console.log('\n' + pass + ' checks passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
