#!/usr/bin/env node
/* End-to-end check of the TEMPORARY switch between the current design and the new one, "המסלול"
   (engine/ui.js, engine/maslul.css, engine/maslul-recolor.css, wired in fill() of tools/build.py).

     node tools/e2e_ui_switch.mjs [--shots DIR]        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself and opens the real pages in a browser. Nobody signs in: where an account is needed the
   browser gets the small note campus/auth.js keeps (localStorage "campus-acct"), and the sign-in library is kept from loading.
     1. who sees the switch: a visitor and a trainee never, an admin always, and any browser that once opened ?ui=new or ?ui=old
     2. ?ui= in the address: sets the design, is removed from the address, and the rest of the address stays as it was
     3. the switch itself: the choice is kept from page to page, a press opens the page again in the other design
     4. the current design does not move: with the switch on the page and the current design chosen, every element of every
        page has exactly the styles a plain visitor gets (the rules of the new design are all under <html data-ui="new">:
        tools/maslul_recolor.py --check proves that, this part proves the switch adds nothing either)
     5. the new design is really on: Rubik from the site's own files, the colours of day and of night, the status-bar colour,
        on a computer and on a phone, no errors, nothing loaded from another site, no sideways scroll
     6. a chapter page in the new design still works: the glossary at the side, a simulation that draws, a question that answers */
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
async function open(path, { width = 1440, note = null, store = {}, scheme = 'dark', steady = false } = {}) {
  const phone = width <= 760;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, colorScheme: scheme, reducedMotion: 'reduce' });
  await ctx.addInitScript(([n, key, st]) => {
    if (sessionStorage.getItem('e2e-seeded')) return;                    /* later pages keep what the pages themselves saved */
    sessionStorage.setItem('e2e-seeded', '1');
    if (n) { localStorage.setItem('campus-acct', JSON.stringify(n)); localStorage.setItem(key, JSON.stringify({ user: { email: 'someone@example.com' } })); }
    for (const k of Object.keys(st)) localStorage.setItem(k, st[k]);
  }, [note, TOKEN_KEY, store]);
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
const state = (page) => page.evaluate(() => {
  const sw = document.querySelector('.uisw');
  return { ui: document.documentElement.getAttribute('data-ui'), kept: localStorage.getItem('campus-ui'), sw: !!sw && sw.getClientRects().length > 0,
    on: sw ? [...sw.querySelectorAll('button[aria-pressed="true"]')].map((b) => b.textContent.trim()) : [], url: location.pathname + location.search + location.hash };
});
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/* ---------- 1. who sees the switch ---------- */
console.log('1. who sees the switch');
{
  for (const [who, note, want] of [['a visitor', null, false], ['a trainee', TRAINEE, false], ['an admin', ADMIN, true]]) {
    const v = await open(PAGES.course, { note });
    const s = await state(v.page);
    check(who + ': switch ' + (want ? 'shown' : 'not shown'), s.sw === want, JSON.stringify(s));
    check(who + ': the current design until someone chooses', s.ui === null && s.kept === null, JSON.stringify(s));
    if (want) check(who + ': the switch marks the current design', s.on.join() === 'נוכחי', s.on.join());
    await v.ctx.close();
  }
  /* an account that becomes an admin while the page is open (sign-in just finished) */
  const v = await open(PAGES.course, {});
  await v.page.evaluate((n) => { localStorage.setItem('campus-acct', JSON.stringify(n)); document.dispatchEvent(new CustomEvent('campus:acct', { detail: n })); }, ADMIN);
  check('the switch appears when an admin signs in on the open page', (await state(v.page)).sw);
  await v.ctx.close();
  /* a single simulation shown inside a page (a frame) never carries the switch */
  const f = await open('/welcome/', { store: { 'campus-ui-switch': '1' } });
  await f.page.evaluate((src) => new Promise((done) => { const i = document.createElement('iframe'); i.id = 'e2e-frame'; i.src = src; i.onload = done; document.body.appendChild(i); }), PAGES.practice);
  const inner = f.page.frames().find((fr) => fr.url().endsWith(PAGES.practice));
  check('no switch inside a frame', !!inner && await inner.evaluate(() => !document.querySelector('.uisw')));
  await f.ctx.close();
}

/* ---------- 2. ?ui= in the address ---------- */
console.log('2. the address');
{
  for (const [path, design, clean] of [
    [PAGES.course + '?ui=new', 'new', PAGES.course],
    [PAGES.chapter + '?ui=new#t2', 'new', PAGES.chapter + '#t2'],
    [PAGES.practice + '?from=map&ui=new', 'new', PAGES.practice + '?from=map'],
    [PAGES.practice + '?ui=new&from=map', 'new', PAGES.practice + '?from=map'],
    [PAGES.me + '?ui=old', 'old', PAGES.me],
    [PAGES.me + '?ui=other', null, PAGES.me + '?ui=other'],
    [PAGES.me + '?menu=new', null, PAGES.me + '?menu=new'],
  ]) {
    const v = await open(path);
    const s = await state(v.page);
    check(path + ': design ' + design, s.kept === design && s.ui === (design === 'new' ? 'new' : null), JSON.stringify(s));
    check(path + ': the address is left as ' + clean, s.url === clean, s.url);
    check(path + ': the switch ' + (design ? 'is shown from now on' : 'stays hidden'), s.sw === !!design);
    await v.ctx.close();
  }
}

/* ---------- 3. the switch itself ---------- */
console.log('3. the switch');
for (const width of [1440, 390]) {
  const name = width > 760 ? 'computer' : 'phone';
  const v = await open(PAGES.course + '?ui=new', { width });
  let s = await state(v.page);
  check(name + ': opened in the new design, the switch marks it', s.ui === 'new' && s.on.join() === 'חדש', JSON.stringify(s));
  const box = await v.page.evaluate(() => { const r = document.querySelector('.uisw').getBoundingClientRect(), b = [...document.querySelectorAll('.uisw button')].map((e) => e.getBoundingClientRect().height);
    const bar = document.querySelector('nav.tb-tabs'), q = bar ? bar.getBoundingClientRect() : null, top = q && getComputedStyle(bar).position === 'fixed' && q.top > innerHeight / 2 ? q.top : innerHeight;   /* the bottom bar of a phone; on a computer the same list stands at the side */
    return { inside: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= top + 1, small: Math.min(...b) }; });
  check(name + ': the switch is on the screen, above the bottom bar', box.inside, JSON.stringify(box));
  check(name + ': its buttons are easy to press', box.small >= (width > 760 ? 28 : 36), String(box.small));
  if (SHOTS) await v.page.screenshot({ path: join(SHOTS, 'switch-' + name + '-new.png') });
  await v.page.goto(BASE + PAGES.practice, { waitUntil: 'load' });
  s = await state(v.page);
  check(name + ': the choice is kept on the next page', s.ui === 'new' && s.sw && s.on.join() === 'חדש', JSON.stringify(s));
  await Promise.all([v.page.waitForEvent('load'), v.page.click('.uisw button[data-ui-set="old"]')]);
  await v.page.waitForTimeout(200);
  s = await state(v.page);
  check(name + ': "נוכחי" opens the same page in the current design', s.ui === null && s.kept === 'old' && s.url === PAGES.practice && s.on.join() === 'נוכחי', JSON.stringify(s));
  const before = await v.page.evaluate(() => performance.timeOrigin);
  await v.page.click('.uisw button[data-ui-set="old"]');
  await v.page.waitForTimeout(300);
  check(name + ': a press on the design already shown does nothing', await v.page.evaluate(() => performance.timeOrigin) === before);
  await Promise.all([v.page.waitForEvent('load'), v.page.click('.uisw button[data-ui-set="new"]')]);
  await v.page.waitForTimeout(200);
  s = await state(v.page);
  check(name + ': "חדש" brings the new design back', s.ui === 'new' && s.kept === 'new' && s.on.join() === 'חדש', JSON.stringify(s));
  check(name + ': no errors on the way', v.errors.length === 0, v.errors.join(' | '));
  if (SHOTS) await v.page.screenshot({ path: join(SHOTS, 'switch-' + name + '-practice.png') });
  await v.ctx.close();
}
{
  /* the keyboard: the buttons are real buttons, in the tab order, and Enter presses them */
  const v = await open(PAGES.account + '?ui=old');
  await v.page.focus('.uisw button[data-ui-set="new"]');
  await Promise.all([v.page.waitForEvent('load'), v.page.keyboard.press('Enter')]);
  await v.page.waitForTimeout(200);
  check('keyboard: Enter on "חדש" switches', (await state(v.page)).ui === 'new');
  check('keyboard: the group has a name for screen readers', await v.page.evaluate(() => document.querySelector('.uisw').getAttribute('role') === 'group' && !!document.querySelector('.uisw').getAttribute('aria-label')));
  await v.ctx.close();
}

/* ---------- 4. the current design does not move ---------- */
console.log('4. the current design is untouched');
/* every element of the page with every computed style, and where it sits. The switch's own box is left out, and so are
   - the --tokens: the browser lists them in no fixed order, and a token nothing uses changes nothing;
   - the side margins as styles: for "margin: 0 auto" Chrome answers 0px on one load and the real 12px on the next, with the
     page laid out the same (seen on two plain loads of the course page, no switch at all). Where the element really sits,
     its box, is compared instead, and that also catches any margin that moves it.
   hash: one number per element; at: the styles of one. */
const styles = (page, at) => page.evaluate((at) => {
  const list = [document.documentElement, document.body, ...document.body.querySelectorAll('*')].filter((e) => !e.closest('.uisw') && e.tagName !== 'SCRIPT' && e.tagName !== 'STYLE');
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
      const plain = await open(path, { width, store, steady: true }), withSwitch = await open(path, { width, store: { ...store, 'campus-ui': 'old', 'campus-ui-switch': '1' }, steady: true });
      const a = await settled(plain.page), b = await settled(withSwitch.page);
      const meta = (v) => v.page.evaluate(() => document.querySelector('meta[name="theme-color"]')?.content);
      const diff = a.length === b.length ? a.findIndex((x, i) => x !== b[i]) : -2;
      let detail = '';
      if (diff >= 0) { const x = await styles(plain.page, diff), y = await styles(withSwitch.page, diff); detail = x[0] + ': ' + x.filter((p, i) => p !== y[i]).slice(0, 3).join(' ') + ' -> ' + y.filter((p, i) => p !== x[i]).slice(0, 3).join(' '); }
      if (diff === -2) detail = a.length + ' elements against ' + b.length;
      check(`${name} ${width} ${theme}: ${a.length} elements, all styled exactly as without the switch`, diff === -1, detail);
      check(`${name} ${width} ${theme}: the switch is there, on the current design`, (await state(withSwitch.page)).sw && (await state(withSwitch.page)).ui === null);
      check(`${name} ${width} ${theme}: the status-bar colour is the current one`, await meta(plain) === await meta(withSwitch));
      await plain.ctx.close(); await withSwitch.ctx.close();
    }
  }
}

/* ---------- 5. the new design is really on ---------- */
console.log('5. the new design');
const BG = { dark: 'rgb(10, 15, 38)', light: 'rgb(243, 246, 253)' }, BAR = { dark: '#0A0F26', light: '#F3F6FD' };
for (const theme of ['dark', 'light']) {
  for (const [name, path] of Object.entries(PAGES)) {
    for (const width of [1440, 390]) {
      const id = `${name} ${width} ${theme}`;
      const v = await open(path, { width, store: { 'campus-ui': 'new', ...(theme === 'light' ? { 'campus:theme': 'light' } : {}) } });
      await v.page.evaluate(() => document.fonts.ready);
      const r = await v.page.evaluate(() => {
        const paint = getComputedStyle(document.body, '::before').backgroundColor, cs = getComputedStyle(document.body);
        return { ui: document.documentElement.getAttribute('data-ui'), font: cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(), bg: paint, color: cs.color,
          bar: document.querySelector('meta[name="theme-color"]')?.content, top: !!document.querySelector('.topbar'), rubik: document.fonts.check('700 20px Rubik'), sw: !!document.querySelector('.uisw'),
          h: [...document.querySelectorAll('h1,h2,.page-title')].filter((e) => e.getClientRects().length).map((e) => getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim()) };
      });
      check(id + ': the new design is on, and no switch for someone who never asked for it', r.ui === 'new' && !r.sw, JSON.stringify(r));
      check(id + ': text and headings in Rubik', r.font === 'Rubik' && r.h.every((f) => f === 'Rubik'), r.font + ' / ' + [...new Set(r.h)].join(','));
      check(id + ': Rubik comes from the site itself', r.rubik && v.paths.some((p) => /\/assets\/fonts\/Rubik-/.test(p)), v.paths.filter((p) => /fonts/.test(p)).join(' '));
      check(id + ': the page colour of the new design', r.bg === BG[theme], r.bg);
      check(id + ': the status-bar colour follows', (r.bar || '').toUpperCase() === BAR[r.top ? theme : 'dark'], r.bar);   /* a page with no top bar (the entrance of the system) is a night page in both themes */
      check(id + ': nothing is loaded from another site', v.outside.length === 0, [...new Set(v.outside)].join(' '));
      check(id + ': no errors', v.errors.length === 0, v.errors.join(' | '));
      check(id + ': no sideways scroll', await sideways(v.page) <= 0, String(await sideways(v.page)));
      if (SHOTS && (name === 'course' || name === 'chapter')) await v.page.screenshot({ path: join(SHOTS, `new-${name}-${width}-${theme}.png`) });
      await v.ctx.close();
    }
  }
}
{
  /* the main button is the blue one with an edge under it, and a press is not a hover that stays */
  const v = await open(PAGES.account, { store: { 'campus-ui': 'new' } });
  const b = await v.page.evaluate(() => { const e = [...document.querySelectorAll('.btn')].find((x) => x.getClientRects().length && !x.classList.contains('ghost')); const cs = e ? getComputedStyle(e) : null; return cs ? { bg: cs.backgroundColor, shadow: cs.boxShadow, color: cs.color } : null; });
  check('new design: the main button is blue with an edge', !!b && b.bg === 'rgb(61, 107, 242)' && /0px [34]px 0px 0px/.test(b.shadow), JSON.stringify(b));
  await v.ctx.close();
}

/* ---------- 6. a chapter page still works in the new design ---------- */
console.log('6. a chapter page in the new design');
for (const width of [1440, 390]) {
  const name = width > 760 ? 'computer' : 'phone';
  const v = await open(PAGES.chapter + '?ui=new', { width });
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
  check(name + ': the simulation sits on the night colour of the new design', r.simBg === 'rgb(10, 15, 38)', r.simBg);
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

/* ---------- 7. the campus (/) in the new design ----------
   The campus (hub/) has its own layer of the new design (hub/maslul.css) and the same switch. The landing page's sign-in
   leads to /?ui=new. In the new design the gate ("ברוך הבא") is skipped, and day / night follows the site's choice. */
console.log('7. the campus in the new design');
const hubState = (page) => page.evaluate(() => { const r = document.documentElement, w = document.querySelector('.welcome');
  return { ui: r.getAttribute('data-ui'), theme: r.getAttribute('data-theme'), url: location.pathname + location.search, key: localStorage.getItem('campus-ui'),
    courses: !document.getElementById('v-courses').hidden, gate: !!(w && !w.classList.contains('off')), btn: !document.getElementById('mTheme').hidden,
    sw: !!document.querySelector('.uisw'), bg: getComputedStyle(document.body).backgroundColor, font: getComputedStyle(document.body).fontFamily,
    names: Array.from(document.querySelectorAll('.ccard-n')).map((e) => e.textContent.trim()) }; });
const hubReady = (page) => page.waitForFunction(() => !document.getElementById('v-courses').hidden || !!document.querySelector('#wlEnter'), null, { timeout: 20000 }).catch(() => {});
{
  const o = await open('/', { width: 1440 });
  await hubReady(o.page); await o.page.waitForTimeout(300);
  const s0 = await hubState(o.page);
  check('campus, current design: no new design, no day / night button, no switch, the gate as before', s0.ui === null && s0.theme === null && !s0.btn && !s0.sw && s0.gate && !/Rubik/.test(s0.font), JSON.stringify(s0));
  check('campus, current design: no errors', o.errors.length === 0, o.errors.join(' | '));
  await o.ctx.close();
  for (const [width, theme] of [[1440, 'dark'], [1440, 'light'], [390, 'dark'], [390, 'light']]) {
    const name = `campus ${width} ${theme}`;
    const v = await open('/?ui=new', { width, scheme: theme });
    await hubReady(v.page); await v.page.waitForTimeout(800);
    const s = await hubState(v.page);
    check(name + ': ?ui=new is kept and leaves the address', s.ui === 'new' && s.key === 'new' && s.url === '/', JSON.stringify(s));
    check(name + ': straight to the courses, no gate', s.courses && !s.gate, JSON.stringify(s));
    check(name + ': day or night as the device says, on the colours of the new design', s.theme === theme && s.bg === (theme === 'light' ? 'rgb(243, 246, 253)' : 'rgb(10, 15, 38)'), s.theme + ' ' + s.bg);
    check(name + ': Rubik, from the site', /^"?Rubik/.test(s.font) && await v.page.evaluate(() => document.fonts.check('700 20px Rubik')), s.font);
    check(name + ': the day / night button and the switch are there', s.btn && s.sw, JSON.stringify(s));
    check(name + ': the digital Apollo is "התהליך המבצעי", and "הכשרת חלל" is not shown', (await v.page.locator('#v-courses').innerText()).includes('התהליך המבצעי') && !s.names.some((n) => /הכשרת חלל/.test(n)), s.names.join(' | '));
    check(name + ': no errors', v.errors.length === 0, v.errors.join(' | '));
    check(name + ': no sideways scroll', await sideways(v.page) <= 0);
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, 'campus-' + width + '-' + theme + '.png') });
    await v.ctx.close();
  }
  /* the day / night button keeps the choice for the whole site; the switch goes back to the current design */
  const v = await open('/', { width: 1440, scheme: 'dark', store: { 'campus-ui': 'new', 'campus-ui-switch': '1' } });
  await hubReady(v.page); await v.page.waitForTimeout(500);
  await v.page.click('#mTheme'); await v.page.waitForTimeout(300);      /* the campus keeps a near-zero transition under reduced motion */
  const t = await v.page.evaluate(() => [document.documentElement.getAttribute('data-theme'), localStorage.getItem('campus:theme'), getComputedStyle(document.body).backgroundColor]);
  check('campus: the day / night button turns the campus to day and keeps it for the site', t[0] === 'light' && t[1] === 'light' && t[2] === 'rgb(243, 246, 253)', t.join(' '));
  await Promise.all([v.page.waitForEvent('load'), v.page.click('.uisw button[data-ui-set="old"]')]);
  await hubReady(v.page); await v.page.waitForTimeout(300);
  const back = await hubState(v.page);
  check('campus: the switch goes back to the current design, gate and all', back.ui === null && back.key === 'old' && back.gate && !back.btn && back.sw, JSON.stringify(back));
  await v.ctx.close();
}

/* ---------- 8. the new experience: a lesson "צעד אחר צעד" (maslul-ux in hub/app.js) ----------
   Behind the same switch, the lesson's reading comes one idea per screen: the opening question with a guess, each part
   with its demo and its check, then "מה חייבים לדעת", and the main button goes on to practice. The current design keeps
   its lesson exactly as it was ("לצפות" first, no pages). */
console.log('8. the new experience: a lesson step by step');
const toLesson = async (page, current) => {
  if (current) { await page.click('#wlEnter').catch(() => {}); await page.waitForTimeout(500); }
  await page.locator('[data-go="path"]').first().click(); await page.waitForTimeout(500);
  await page.locator('.trow.cur').first().click(); await page.waitForTimeout(700);
  await page.locator('.sheet .btn:not(.ghost):not([disabled]):visible').last().click(); await page.waitForTimeout(900);
};
const stp = (page) => page.evaluate(() => ({ n: document.querySelector('.stp-n')?.textContent || '', segs: document.querySelectorAll('.stp-bar li').length,
  guess: !!document.getElementById('stpG'), must: document.querySelectorAll('.stp-must li').length, h2: Array.from(document.querySelectorAll('.flow-in h2')).map((h) => h.textContent).join(' | '),
  next: document.querySelector('.flow-f .btn.next')?.textContent.trim() || '', checks: document.querySelectorAll('.stp-body .xcheck').length, eyebrow: document.querySelector('.flow-in .step-h .eyebrow')?.textContent || '' }));
{
  const c = await open('/', { width: 1440 });
  await hubReady(c.page); await toLesson(c.page, true);
  const s = await stp(c.page);
  check('lesson, current design: as before, no pages and "לצפות" first', s.segs === 0 && /לצפות/.test(s.eyebrow), JSON.stringify(s));
  check('lesson, current design: no errors', c.errors.length === 0, c.errors.join(' | '));
  await c.ctx.close();
  for (const [width, theme] of [[1440, 'dark'], [390, 'light']]) {
    const name = `lesson ${width} ${theme}`;
    const v = await open('/', { width, scheme: theme, store: { 'campus-ui': 'new' } });
    await hubReady(v.page); await toLesson(v.page, false);
    const s0 = await stp(v.page), total = s0.segs;
    check(name + ': the lesson opens "צעד אחר צעד", on its first step', /צעד אחר צעד/.test(s0.eyebrow) && s0.n === `צעד 1 מתוך ${total}` && total >= 3, JSON.stringify(s0));
    check(name + ': the opening question has a place to guess, and the button says "להתחיל"', s0.guess && s0.next === 'להתחיל', JSON.stringify(s0));
    await v.page.fill('#stpG', 'ניחוש לבדיקה');
    let checks = 0, ok = true;
    for (let k = 2; k < total; k++) {
      await v.page.click('.flow-f .btn.next'); await v.page.waitForTimeout(450);
      const s = await stp(v.page); checks += s.checks;
      if (s.n !== `צעד ${k} מתוך ${total}` || s.next !== 'המשך') { ok = false; check(name + ': step ' + k, false, JSON.stringify(s)); break; }
    }
    check(name + ': "המשך" turns the pages one by one', ok);
    check(name + ': every part has its check right after it', checks >= total - 3, 'checks ' + checks);
    await v.page.click('.stp-prev'); await v.page.waitForTimeout(350);
    check(name + ': the arrow goes back a step', (await stp(v.page)).n === `צעד ${total - 2} מתוך ${total}`);
    await v.page.click('.flow-f .btn.next'); await v.page.waitForTimeout(350);
    await v.page.click('.flow-f .btn.next'); await v.page.waitForTimeout(450);
    const e = await stp(v.page);
    check(name + ': the last step is "מה חייבים לדעת", one line for each part, with the guess and the way on to practice',
      e.h2.split(' | ').includes('מה חייבים לדעת') && e.must >= 2 && e.next === 'לתרגול' && (await v.page.locator('.stp-was').innerText()).includes('ניחוש לבדיקה'), JSON.stringify(e));
    check(name + ': no sideways scroll', await sideways(v.page) <= 0);
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, 'lesson-' + width + '-' + theme + '.png') });
    await v.page.click('.flow-f .btn.next'); await v.page.waitForTimeout(700);
    check(name + ': then practice, not the same reading again', (await v.page.locator('.flow-in').innerText()).includes('פותרים'));
    check(name + ': no errors', v.errors.length === 0, v.errors.join(' | '));
    await v.ctx.close();
  }
}

/* ---------- 9. the new experience: an address for every screen of the campus (maslul-ux) ----------
   The research found one address for all the campus screens: "back" left the site, a refresh lost the place, and a lesson
   could not be sent as a link. In the new experience: #/courses, #/path, #/me, #/lesson/<chapter>/<lesson>. */
console.log('9. the new experience: addresses');
{
  const where = (page) => page.evaluate(() => ({ url: location.pathname + location.hash, flow: !!document.querySelector('.flow'), step: document.querySelector('.stp-n')?.textContent || '' }));
  const c = await open('/', { width: 1440 });
  await hubReady(c.page); await toLesson(c.page, true);
  check('addresses, current design: one address, as before', (await where(c.page)).url === '/', JSON.stringify(await where(c.page)));
  await c.ctx.close();
  const v = await open('/', { width: 1440, store: { 'campus-ui': 'new' } });
  await hubReady(v.page); await v.page.waitForTimeout(300);
  check('addresses: the courses are #/courses', (await where(v.page)).url === '/#/courses', JSON.stringify(await where(v.page)));
  await toLesson(v.page, false);
  const inL = await where(v.page);
  check('addresses: the path is #/path and a lesson has its own address', /^\/#\/lesson\/ap\d\d\/L\d+$/.test(inL.url) && inL.flow, JSON.stringify(inL));
  await v.page.click('.flow-f .btn.next'); await v.page.waitForTimeout(400);
  await v.page.goBack(); await v.page.waitForTimeout(600);
  const b = await where(v.page);
  check('addresses: "back" in a lesson closes it and stays in the campus', b.url === '/#/path' && !b.flow, JSON.stringify(b));
  await v.page.goForward(); await v.page.waitForTimeout(900);
  const f = await where(v.page);
  check('addresses: "forward" opens the lesson again, at the same step', f.url === inL.url && f.flow && f.step === 'צעד 2 מתוך ' + f.step.split(' ').pop(), JSON.stringify(f));
  await v.page.reload({ waitUntil: 'networkidle' }); await hubReady(v.page); await v.page.waitForTimeout(1200);
  const r = await where(v.page);
  check('addresses: a refresh keeps the place, lesson and step', r.url === inL.url && r.flow && r.step === f.step, JSON.stringify(r));
  await v.page.click('.flow-h .x'); await v.page.waitForTimeout(700);
  check('addresses: closing a lesson opened from its link leaves the campus on the path', (await where(v.page)).url === '/#/path', JSON.stringify(await where(v.page)));
  check('addresses: no errors', v.errors.length === 0, v.errors.join(' | '));
  await v.ctx.close();
}

/* ---------- 10. the new experience: one "continue" and a course card that says what it is (maslul-ux) ----------
   The research found that "הקורסים שלי" did not tell a course you have not started from one in progress, and that the
   next step was not one clear press. In the new experience: one panel above the courses with the next lesson, and each
   course card with its hours, chapters, level and your status. The current design keeps its courses screen as it was. */
console.log('10. the new experience: continue + course card');
{
  const cs = (page) => page.evaluate(() => ({ cont: document.querySelectorAll('#v-courses .m-cont').length, facts: document.querySelectorAll('#v-courses .cs-facts').length,
    text: document.querySelector('#v-courses .m-cont')?.innerText || '', card: (document.querySelector('#v-courses .cs-facts')?.innerText || '') + ' | ' + (document.querySelector('#v-courses .cs-st')?.innerText || '') }));
  const c = await open('/', { width: 1440 });
  await hubReady(c.page); await c.page.click('#wlEnter').catch(() => {}); await c.page.waitForTimeout(500);
  const o = await cs(c.page);
  check('courses, current design: as before, no "continue" panel and no facts line', o.cont === 0 && o.facts === 0, JSON.stringify(o));
  await c.ctx.close();
  for (const [width, theme] of [[1440, 'dark'], [390, 'light']]) {
    const name = `courses ${width} ${theme}`;
    const v = await open('/', { width, scheme: theme, store: { 'campus-ui': 'new' } });
    await hubReady(v.page); await v.page.waitForTimeout(400);
    const s = await cs(v.page);
    check(name + ': one panel with the next lesson, its minutes and one button', s.cont === 1 && /להתחיל כאן/.test(s.text) && /שיעור 1/.test(s.text) && /\d+ דק/.test(s.text), JSON.stringify(s));
    check(name + ': the course card says hours, chapters, level and "עוד לא התחלת"', s.facts >= 1 && /שעות/.test(s.card) && /13 פרקים/.test(s.card) && /בלי רקע קודם/.test(s.card) && /עוד לא התחלת/.test(s.card), JSON.stringify(s));
    check(name + ': no sideways scroll', await sideways(v.page) <= 0);
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, 'courses-' + width + '-' + theme + '.png') });
    await v.page.locator('#v-courses [data-mcont]').first().click(); await v.page.waitForTimeout(900);
    const at = await v.page.evaluate(() => ({ url: location.pathname + location.hash, flow: !!document.querySelector('.flow') }));
    check(name + ': the button opens that lesson', at.flow && /^\/#\/lesson\/ap01\/L\d+$/.test(at.url), JSON.stringify(at));
    await v.page.click('.flow-f .btn.next'); await v.page.waitForTimeout(400);
    await v.page.click('.flow-h .x'); await v.page.waitForTimeout(600);
    await v.page.locator('[data-go="courses"]:visible').first().click(); await v.page.waitForTimeout(600);
    const s2 = await cs(v.page);
    check(name + ': after a first step the panel says "להמשיך מאיפה שעצרת" and the card "בתהליך"', /להמשיך מאיפה שעצרת/.test(s2.text) && /להמשיך/.test(s2.text) && /בתהליך/.test(s2.card), JSON.stringify(s2));
    check(name + ': no errors', v.errors.length === 0, v.errors.join(' | '));
    await v.ctx.close();
  }
}

await browser.close();
server.close();
console.log((fail ? 'נכשל' : 'עבר') + ': המתג הזמני והעיצוב החדש, ' + pass + ' בדיקות עברו' + (fail ? ', ' + fail + ' נכשלו' : ''));
process.exit(fail ? 1 : 0);
