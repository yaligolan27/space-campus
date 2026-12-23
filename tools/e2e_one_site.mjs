#!/usr/bin/env node
/* End-to-end check of the site as ONE site (the user, 2026-12-14 21:45 IL): the site's address is the new design, "המסלול"
   (/maslul/: the campus of the digital courses and the in-person Apollo system); the previous version has its own entrance
   (/old/ for the campus, and its pages at their old addresses); no switch between designs, and neither version sends into
   the other. Replaces the check of the temporary switch (engine/ui.js now only clears what the switch left in a browser).

     node tools/e2e_one_site.mjs [--shots DIR]        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself and opens the real pages in a browser. Nobody signs in: where an account is needed the
   browser gets the small note campus/auth.js keeps (localStorage "campus-acct"), and the sign-in library is kept from loading.
     1. the addresses: / opens the new design, ?to=sys its in-person system, /old/ the previous campus
     2. no switch and no crossing: every page of the previous version stays itself (also with what the switch left in a
        browser, and with ?ui= in the address), and shows no switch
     3. the previous version is untouched: with what the switch left in a browser, every element of every page has exactly
        the styles a plain visitor gets
     4. the account page, shared by both, is in the new design, and its links lead to the new screens
     5. the new screens never link to a page of the previous version
     6. a chapter page of the previous version still works: the glossary at the side, a simulation that draws, a question
     7. the previous campus at /old/: its gate, its courses, "הכשרת חלל" still hidden */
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
const ROOT = resolve(here, 'dist'), TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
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
const BASE = 'http://127.0.0.1:' + server.address().port;

const PAGES = { course: '/apollo/', chapter: '/apollo/04-orbit-types/', practice: '/apollo/practice/', me: '/apollo/me/', riki: '/apollo/riki/',
  exam: '/apollo/exam-p1/', schedule: '/apollo-system/schedule/', checkin: '/apollo-system/checkin/', staff: '/apollo-system/staff/',
  system: '/apollo-system/', account: '/account/' };
const ADMIN = { n: 'יהלי', r: true, a: true, s: true, c: true, t: true }, TRAINEE = { n: 'נועה', r: true, t: true };

let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail ? '   ' + detail : '')); } }
if (SHOTS) await mkdir(SHOTS, { recursive: true });

const browser = await chromium.launch();
/* store: what the browser already holds when the page opens (set once, before the first page only) */
async function open(path, { width = 1440, note = null, store = {}, session = {}, scheme = 'dark', steady = false } = {}) {
  const phone = width <= 760;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, colorScheme: scheme, reducedMotion: 'reduce' });
  await ctx.addInitScript(([n, key, st, ss]) => {
    if (sessionStorage.getItem('e2e-seeded')) return;                    /* later pages keep what the pages themselves saved */
    sessionStorage.setItem('e2e-seeded', '1');
    if (n) { localStorage.setItem('campus-acct', JSON.stringify(n)); localStorage.setItem(key, JSON.stringify({ user: { email: 'someone@example.com' } })); }
    for (const k of Object.keys(st)) localStorage.setItem(k, st[k]);
    for (const k of Object.keys(ss)) sessionStorage.setItem(k, ss[k]);
  }, [note, TOKEN_KEY, store, session]);
  const page = await ctx.newPage();
  if (steady) {       /* two loads that must come out the same: the same clock, and the same "random" order of the answers */
    await page.clock.setFixedTime(new Date('2026-12-15T08:30:00Z'));
    await page.addInitScript(() => { let x = 20261214; Math.random = () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x80000000; }; });
  }
  const errors = [], outside = [], paths = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|ERR_FAILED|ERR_ABORTED/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin === BASE) paths.push(u.pathname); else if (!/\.supabase\.co$/.test(u.hostname)) outside.push(u.origin); });   /* the account pages ask the project's own backend; anything else from outside is a fault */
  await page.route('**/admin/vendor/supabase.js', (r) => r.abort());
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(BASE + path, { waitUntil: 'load' });
  await page.waitForTimeout(250);
  return { ctx, page, errors, outside, paths };
}

const LEFT = { 'campus-ui': 'new', 'campus-ui-switch': '1' };           /* what the switch left in a browser that chose the new design */
const state = (page) => page.evaluate(() => ({ ui: document.documentElement.getAttribute('data-ui'), kept: localStorage.getItem('campus-ui'),
  shown: localStorage.getItem('campus-ui-switch'), sw: !!document.querySelector('.uisw'), url: location.pathname + location.search + location.hash }));
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/* ---------- 1. the addresses ---------- */
console.log('1. the addresses');
{
  for (const [path, want, what] of [['/', '/maslul/', 'the site opens the campus in the new design'], ['/?to=sys', '/maslul/#/sys', 'the address of the course system opens the in-person system'],
    ['/#/sys/schedule', '/maslul/#/sys/schedule', 'a screen of the new design keeps its place']]) {
    const v = await open(path, { note: TRAINEE });
    await v.page.waitForURL((u) => u.pathname === '/maslul/', { timeout: 15000 }).catch(() => {});
    await v.page.waitForSelector('#app:not([aria-busy])', { timeout: 15000 }).catch(() => {});
    const s = await state(v.page);
    check(path + ': ' + what, s.url === want && !s.sw, JSON.stringify(s));
    check(path + ': no errors', v.errors.length === 0, v.errors.join(' | '));
    await v.ctx.close();
  }
}

/* ---------- 2. no switch and no crossing ---------- */
console.log('2. no switch, no crossing');
{
  for (const [name, path] of Object.entries(PAGES)) {
    for (const [who, note] of [['an admin', ADMIN], ['a trainee', TRAINEE]]) {
      const v = await open(path, { note, store: LEFT });
      await v.page.waitForTimeout(400);
      const s = await state(v.page);
      check(`${name}, ${who}: stays at ${path}, no switch, ` + (name === 'account' ? 'in the new design' : 'in its own design'), s.url === path && !s.sw && s.ui === (name === 'account' ? 'new' : null), JSON.stringify(s));
      check(`${name}, ${who}: what the switch left is forgotten`, s.kept === null && s.shown === null, JSON.stringify(s));
      await v.ctx.close();
    }
  }
  for (const [path, clean] of [[PAGES.course + '?ui=new', PAGES.course], [PAGES.chapter + '?ui=new#t2', PAGES.chapter + '#t2'], [PAGES.practice + '?from=map&ui=new', PAGES.practice + '?from=map'],
    [PAGES.me + '?ui=old', PAGES.me], [PAGES.me + '?menu=new', PAGES.me + '?menu=new'], ['/maslul/?ui=new#/sys', '/maslul/#/sys']]) {
    const v = await open(path, { note: TRAINEE });
    await v.page.waitForTimeout(300);
    const s = await state(v.page);
    check(path + ': ?ui= is taken off the address and changes nothing', s.url === clean && s.kept === null && !s.sw, JSON.stringify(s));
    await v.ctx.close();
  }
}
/* ---------- 3. the previous version is untouched ---------- */
console.log('3. the previous version is untouched');
/* every element of the page with every computed style, and where it sits. The switch's own box is left out, and so are
   - the --tokens: the browser lists them in no fixed order, and a token nothing uses changes nothing;
   - the side margins as styles: for "margin: 0 auto" Chrome answers 0px on one load and the real 12px on the next, with the
     page laid out the same (seen on two plain loads of the course page, no switch at all). Where the element really sits,
     its box, is compared instead, and that also catches any margin that moves it.
   hash: one number per element; at: the styles of one. */
const styles = (page, at) => page.evaluate((at) => {
  const list = [document.documentElement, document.body, ...document.body.querySelectorAll('*')].filter((e) => e.tagName !== 'SCRIPT' && e.tagName !== 'STYLE');
  const one = (e) => { const cs = getComputedStyle(e), r = e.getBoundingClientRect(), o = [e.tagName + '.' + (typeof e.className === 'string' ? e.className : ''),
      'box:' + [r.left + scrollX, r.top + scrollY, r.width, r.height].map((v) => Math.round(v)).join(',')];
    for (let i = 0; i < cs.length; i++) { const p = cs[i]; if (!/^(--|animation|transition|margin-(left|right|inline-start|inline-end)$)/.test(p)) o.push(p + ':' + cs.getPropertyValue(p)); } return o; };
  if (at !== null) return one(list[at]);
  return list.map((e) => { const t = one(e).join(';'); let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) | 0; return h; });
}, at);
/* a page keeps arranging itself for a moment after it loads (the side bar, the bars of the map): wait until two looks agree */
async function settled(page) { let prev = await styles(page, null); for (let i = 0; i < 10; i++) { await page.waitForTimeout(350); const cur = await styles(page, null); if (cur.length === prev.length && cur.every((h, k) => h === prev[k])) return cur; prev = cur; } return prev; }
for (const theme of ['dark', 'light']) {
  for (const [name, path] of Object.entries(PAGES)) {
    for (const width of name === 'course' || name === 'chapter' ? [1440, 390] : [1440]) {
      const store = theme === 'light' ? { 'campus:theme': 'light' } : {};
      const plain = await open(path, { width, store, steady: true }), withSwitch = await open(path, { width, store: { ...store, ...LEFT }, steady: true });
      const a = await settled(plain.page), b = await settled(withSwitch.page);
      const meta = (v) => v.page.evaluate(() => document.querySelector('meta[name="theme-color"]')?.content);
      const diff = a.length === b.length ? a.findIndex((x, i) => x !== b[i]) : -2;
      let detail = '';
      if (diff >= 0) { const x = await styles(plain.page, diff), y = await styles(withSwitch.page, diff); detail = x[0] + ': ' + x.filter((p, i) => p !== y[i]).slice(0, 3).join(' ') + ' -> ' + y.filter((p, i) => p !== x[i]).slice(0, 3).join(' '); }
      if (diff === -2) detail = a.length + ' elements against ' + b.length;
      check(`${name} ${width} ${theme}: ${a.length} elements, all styled exactly as in a browser that never had the switch`, diff === -1, detail);
      check(`${name} ${width} ${theme}: the status-bar colour is the current one`, await meta(plain) === await meta(withSwitch));
      await plain.ctx.close(); await withSwitch.ctx.close();
    }
  }
}

/* ---------- 4. the account page: shared by both, a screen of the campus ---------- */
console.log('4. the account page');
for (const kept of ['dark', 'light']) {                  /* what a browser may still hold from the pages of the previous version: it changes nothing here */
  for (const width of [1440, 390]) {
    const id = `account ${width}, ${kept} chosen before`;
    const v = await open(PAGES.account, { width, note: ADMIN, store: { 'campus:theme': kept } });
    await v.page.evaluate(() => document.fonts.ready);
    const r = await v.page.evaluate(() => {
      const root = document.documentElement, paint = getComputedStyle(document.body, '::before').backgroundColor, cs = getComputedStyle(document.body);
      return { ui: root.getAttribute('data-ui'), theme: root.getAttribute('data-theme') || 'dark', font: cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(), bg: paint, ink: cs.color, rubik: document.fonts.check('700 20px Rubik') };
    });
    check(id + ': one look, dark, Rubik from the site', r.ui === 'new' && r.theme === 'dark' && r.font === 'Rubik' && r.rubik && r.bg === 'rgb(2, 4, 11)' && r.ink === 'rgb(255, 255, 255)', JSON.stringify(r));
    check(id + ': no button to change it', await v.page.locator('#theme-toggle, [data-theme-set]').count() === 0);
    check(id + ': nothing is loaded from another site', v.outside.length === 0, [...new Set(v.outside)].join(' '));
    check(id + ': no errors', v.errors.length === 0, v.errors.join(' | '));
    check(id + ': no sideways scroll', await sideways(v.page) <= 0, String(await sideways(v.page)));
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `account-${width}-${kept}.png`) });
    await v.ctx.close();
  }
}
{
  const v = await open(PAGES.account, { note: ADMIN });
  await v.page.waitForTimeout(600);
  const links = await v.page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => new URL(a.href, location.href).pathname));
  const old = links.filter((p) => /^\/(apollo|apollo-system|admin|hub|old)\//.test(p));
  check('account: every link leads to the new screens (or the account itself)', old.length === 0 && links.some((p) => /^\/maslul\/(index\.html)?$/.test(p)), old.join(' ') || links.join(' '));
  const menu = await v.page.evaluate(async () => { const b = document.querySelector('.ca-btn, [data-ca-open], #caBtn'); if (b) { b.click(); await new Promise((d) => setTimeout(d, 300)); }
    return [...document.querySelectorAll('.ca-menu a[href], .ca-sheet a[href], .ca-group a[href]')].map((a) => new URL(a.href, location.href).pathname + new URL(a.href, location.href).hash); });
  check('account: the account menu leads to the new screens', menu.length > 0 && menu.every((p) => !/^\/(apollo|apollo-system|admin|hub|old)\//.test(p)), menu.join(' '));
  await v.ctx.close();
}

/* ---------- 5. the new screens never link to the previous version ---------- */
console.log('5. the new screens stay in the new design');
{
  const LEARNER = { n: 'דנה', r: true };
  const ROUTES = ['#/', '#/course/apollo', '#/in-person', '#/sys', '#/sys/course', '#/sys/schedule', '#/sys/checkin', '#/sys/practice', '#/sys/me', '#/sys/riki'];
  for (const [who, note] of [['a learner', LEARNER], ['a trainee', TRAINEE], ['an admin', ADMIN]]) {
    for (const width of [1440, 390]) {
      const v = await open('/maslul/', { note, width });
      const bad = [];
      for (const r of ROUTES) {
        await v.page.evaluate((h) => { location.hash = h; }, r);
        await v.page.waitForTimeout(450);
        const hrefs = await v.page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => new URL(a.href, location.href))
          .filter((u) => u.origin !== 'https://calendar.google.com').map((u) => (u.origin === location.origin ? '' : u.origin) + u.pathname + u.hash));      /* the daily reminder, in the learner's own calendar */
        hrefs.filter((p) => !/^\/(maslul\/|account\/)/.test(p)).forEach((p) => bad.push(r + ' -> ' + p));
      }
      check(`${who} ${width}: every link of every screen stays in the new screens or the account`, bad.length === 0, [...new Set(bad)].slice(0, 6).join(' | '));
      check(`${who} ${width}: no errors`, v.errors.length === 0, v.errors.join(' | '));
      await v.ctx.close();
    }
  }
}

/* ---------- 6. a chapter page of the previous version still works ---------- */
console.log('6. a chapter page of the previous version');
for (const width of [1440, 390]) {
  const name = width > 760 ? 'computer' : 'phone';
  const v = await open(PAGES.chapter, { width, store: LEFT });
  await v.page.waitForTimeout(600);
  const r = await v.page.evaluate(async () => {
    const fig = document.querySelector('figure.sim'); fig.scrollIntoView({ block: 'center' });
    await new Promise((d) => setTimeout(d, 900));
    const c = fig.querySelector('canvas'), g = c.getContext('2d'), d = g.getImageData(0, 0, c.width, c.height).data; const seen = new Set();
    for (let i = 0; i < d.length; i += 4 * 97) seen.add(d[i] + ',' + d[i + 1] + ',' + d[i + 2]);
    const gl = document.querySelector('#gloss');
    return { colours: seen.size, canvasW: c.getBoundingClientRect().width, terms: document.querySelectorAll('.term').length, gl: !!gl && (innerWidth <= 760 || gl.getClientRects().length > 0),
      simBg: getComputedStyle(fig).backgroundColor };
  });
  check(name + ': a simulation draws (many colours on its canvas)', r.colours > 8 && r.canvasW > 200, JSON.stringify(r));
  check(name + ': in its own design', await v.page.evaluate(() => !document.documentElement.getAttribute('data-ui')));
  check(name + ': glossary terms are marked in the text' + (width > 760 ? ', and the glossary is at the side' : ''), r.terms > 5 && r.gl, JSON.stringify(r));
  /* a question: choose an answer, check it, and feedback appears */
  const q = await v.page.evaluate(async () => {
    const opt = document.querySelector('.q-opt'); if (!opt) return { none: true };
    opt.scrollIntoView({ block: 'center' }); await new Promise((d) => setTimeout(d, 300));
    const box = opt.closest('.q, .quiz, .check, section, div');
    opt.click(); await new Promise((d) => setTimeout(d, 200));
    const picked = opt.classList.contains('sel') || opt.getAttribute('aria-checked') === 'true' || opt.getAttribute('aria-pressed') === 'true' || /right|wrong|ok|bad/.test(opt.className);
    return { picked, cls: opt.className, box: box ? box.className : '' };
  });
  check(name + ': a question takes an answer', !q.none && q.picked, JSON.stringify(q));
  check(name + ': no errors', v.errors.length === 0, v.errors.join(' | '));
  check(name + ': no sideways scroll', await sideways(v.page) <= 0);
  if (SHOTS) await v.page.screenshot({ path: join(SHOTS, 'chapter-' + name + '.png') });
  await v.ctx.close();
}

/* ---------- 7. the previous campus, at its own entrance (/old/) ---------- */
console.log('7. the previous campus at /old/');
const hubState = (page) => page.evaluate(() => { const r = document.documentElement, w = document.querySelector('.welcome');
  return { ui: r.getAttribute('data-ui'), url: location.pathname + location.search, courses: !document.getElementById('v-courses').hidden, gate: !!(w && !w.classList.contains('off')),
    sw: !!document.querySelector('.uisw'), font: getComputedStyle(document.body).fontFamily, names: Array.from(document.querySelectorAll('.ccard-n')).map((e) => e.textContent.trim()) }; });
const hubReady = (page) => page.waitForFunction(() => !document.getElementById('v-courses').hidden || !!document.querySelector('#wlEnter'), null, { timeout: 20000 }).catch(() => {});
for (const width of [1440, 390]) {
  const o = await open('/old/', { width, note: TRAINEE, store: LEFT });
  await hubReady(o.page); await o.page.waitForTimeout(300);
  const s0 = await hubState(o.page);
  check(`old campus ${width}: its own design and its gate, no switch, at /old/`, s0.ui === null && !s0.sw && s0.gate && s0.url === '/old/' && !/Rubik/.test(s0.font), JSON.stringify(s0));
  check(`old campus ${width}: its files come from /hub/`, o.paths.includes('/hub/courses.json') && o.paths.includes('/hub/app.js'), o.paths.filter((p) => /hub/.test(p)).slice(0, 5).join(' '));
  await o.page.click('#wlEnter').catch(() => {});
  await o.page.waitForFunction(() => !document.getElementById('v-courses').hidden, null, { timeout: 10000 }).catch(() => {});
  const s1 = await hubState(o.page);
  check(`old campus ${width}: in, the digital Apollo is "התהליך המבצעי", and "הכשרת חלל" stays hidden`, s1.courses && (await o.page.locator('#v-courses').innerText()).includes('התהליך המבצעי') && !s1.names.some((n) => /הכשרת חלל/.test(n)), s1.names.join(' | '));
  check(`old campus ${width}: no errors`, o.errors.length === 0, o.errors.join(' | '));
  check(`old campus ${width}: no sideways scroll`, await sideways(o.page) <= 0);
  if (SHOTS) await o.page.screenshot({ path: join(SHOTS, 'old-campus-' + width + '.png') });
  await o.ctx.close();
}

await browser.close();
server.close();
console.log((fail ? 'נכשל' : 'עבר') + ': אתר אחד, בעיצוב החדש, והגרסה הקודמת בכתובת משלה: ' + pass + ' בדיקות עברו' + (fail ? ', ' + fail + ' נכשלו' : ''));
process.exit(fail ? 1 : 0);
