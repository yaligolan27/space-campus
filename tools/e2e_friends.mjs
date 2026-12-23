#!/usr/bin/env node
/* Riki and Gabai on the screens of the campus (maslul/companions/): when they are there, when they are not, and that they
   never stand in the learner's way.

     node tools/e2e_friends.mjs [--shots DIR] [--only desk,phone] [--gabai gabai.glb]        (run tools/build_web.sh first; reads dist/)

   Gabai's figure is locked in the code (server/companion-key.mjs), and the key is not here. So the test locks a figure with a
   key of its own and answers for our server: Riki's figure stands in for his, or his own file with --gabai.

   1. an automatic check that did not ask for them gets the screens without them, and nothing of theirs is loaded
   2. home: both are there, Riki's circle in the corner is not; a press on a link goes to the link; no script errors
   3. a lesson: quiet. A right answer makes them react, and they do not speak on their own
   4. an exam and the settings of the staff: nobody is there
   5. the switch in the settings takes them away and brings the circle back, also after a reload
   6. a phone: they stand above the tab bar; in a lesson they come only for a moment and go again */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes } from 'node:crypto';
import { lock } from './companion_lock.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const here = fileURLToPath(new URL('..', import.meta.url)), args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null;
const ONLY = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
const ROOT = resolve(here, 'dist'), TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary' };
const server = createServer(async (req, res) => {
  try {
    let f = join(ROOT, normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
    if (!f.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    if ((await stat(f)).isDirectory()) f = join(f, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' }).end(await readFile(f));
  } catch (e) { res.writeHead(404).end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;
if (SHOTS) await mkdir(SHOTS, { recursive: true });

let pass = 0; const fails = [];
function check(name, ok, detail) { if (ok) pass++; else fails.push(name + (detail ? '   ' + detail : '')); console.log((ok ? 'ok   ' : 'FAIL ') + name + (ok || !detail ? '' : '   ' + detail)); }

const KEY = randomBytes(32).toString('base64url');
const LOCKED = lock(await readFile(args.includes('--gabai') ? args[args.indexOf('--gabai') + 1] : join(ROOT, 'maslul/companions/riki.glb')), KEY);
const browser = await chromium.launch();
async function open(hash, { phone = false, friends = '1', note = { n: 'רון', r: true }, key = KEY } = {}) {
  const ctx = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1280, height: 800 }, isMobile: phone, hasTouch: phone });
  await ctx.addInitScript(([n, key, f]) => {
    try {
      if (sessionStorage.getItem('e2e-seeded')) return; sessionStorage.setItem('e2e-seeded', '1');
      localStorage.setItem('campus-acct', JSON.stringify(n)); localStorage.setItem(key, JSON.stringify({ user: { email: 'someone@example.com' } }));
      if (f) localStorage.setItem('campus:friends', JSON.stringify(f));
    } catch (e) { /* about:blank */ }
  }, [note, TOKEN_KEY, friends]);
  await ctx.route('**/admin/vendor/supabase.js', (r) => r.abort());
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await ctx.route('**/companions/gabai.bin', (r) => r.fulfill({ body: LOCKED, contentType: 'application/octet-stream' }));
  await ctx.route('**/api/companion-key', (r) => key ? r.fulfill({ json: { key } }) : r.fulfill({ status: 503, json: { error: 'not_configured' } }));
  const page = await ctx.newPage(), errors = [], asked = [];
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|net::|ERR_/.test(m.text())) errors.push(m.text()); });
  page.on('request', (r) => { if (/\/companions\//.test(r.url())) asked.push(r.url()); });
  await page.goto(BASE + '/maslul/' + hash, { waitUntil: 'load' });
  await page.waitForSelector('#app:not([aria-busy])', { timeout: 15000 });
  return { ctx, page, errors, asked };
}
const here2 = (page) => page.waitForSelector('html.friends', { state: 'attached', timeout: 40000 }).then(() => true, () => false);
const go = async (page, h) => { await page.evaluate((x) => { location.hash = x; }, h); await page.waitForSelector('#app:not([aria-busy])'); await page.waitForTimeout(1500); };
/* what stands on the screen now */
const now = (page) => page.evaluate(() => {
  const c = document.querySelector('canvas.lv-canvas'), f = document.querySelector('.rk-fab');
  return { canvas: !!c, seen: !!c && +getComputedStyle(c).opacity > .5, press: c ? getComputedStyle(c).pointerEvents : '',
    fab: !!f && f.getClientRects().length > 0, wide: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    bubbles: [...document.querySelectorAll('.lv-bubble.is-on')].map((b) => b.innerText.trim()) };
});
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, name + '.png') }); };
const part = (n) => !ONLY || ONLY.includes(n);

if (part('off')) {
  const v = await open('#/', { friends: null });
  await v.page.waitForTimeout(2500);
  const s = await now(v.page);
  check('an automatic check gets the screens without them', !s.canvas && s.fab && v.asked.length === 0, JSON.stringify(s) + v.asked.length);
  await v.ctx.close();
}
if (part('off')) {
  const v = await open('#/', { key: null });
  await v.page.waitForTimeout(4000);
  const s = await now(v.page);
  check('without the key of the figure the screens stay as they were', !s.canvas && s.fab && !v.asked.some((u) => /\.(glb|bin|mp3)/.test(u)) && v.errors.length === 0, JSON.stringify(s) + v.errors.join(' | '));
  await v.ctx.close();
}
if (part('desk')) {
  const v = await open('#/'), p = v.page;
  check('home: they arrive', await here2(p), v.errors.join(' | '));
  await p.waitForTimeout(2500);
  let s = await now(p); await shot(p, 'desk-home');
  check('home: seen, and Riki\'s circle is not', s.seen && !s.fab, JSON.stringify(s));
  check('home: nothing scrolls sideways', s.wide <= 0, String(s.wide));
  check('home: the layer catches no press', s.press === 'none', s.press);
  await p.locator('#main a[href^="#/course/"]').first().click(); await p.waitForTimeout(1500);
  check('home: a press on a course opens the course', /^#\/course\//.test(await p.evaluate(() => location.hash)));
  await go(p, '#/lesson/ap01/L1'); await p.waitForTimeout(2500);
  s = await now(p); await shot(p, 'desk-lesson');
  check('a lesson is drawn as a focused screen', await p.evaluate(() => document.body.classList.contains('in-player')));
  const said = []; for (let i = 0; i < 16; i++) { said.push(...(await now(p)).bubbles); await p.waitForTimeout(500); }
  check('a lesson: they do not speak on their own', said.length === 0, said[0]);
  await p.evaluate(() => document.dispatchEvent(new CustomEvent('campus:moment', { detail: 'right' })));
  let re = ''; for (let i = 0; i < 16 && !re; i++) { re = (await now(p)).bubbles.join(' '); await p.waitForTimeout(300); }
  await shot(p, 'desk-right');
  check('a lesson: a right answer makes them react', !!re);
  await go(p, '#/exam/ap01'); s = await now(p); await shot(p, 'desk-exam');
  check('an exam: nobody is there', !s.seen, JSON.stringify(s));
  await go(p, '#/settings'); s = await now(p); await shot(p, 'desk-settings');
  check('settings: they are back', s.seen);
  /* whoever stands in front of a button lets the press through to it */
  const btn = p.locator('#main button').first(), bx = await btn.boundingBox();
  const through = await p.evaluate(async ([x, y]) => {
    const st = window.__friends.director.st, a = st.actors[0]; a.mode = 'pin';
    a.x = x; a.y = y + st.size * .5; await new Promise((ok) => setTimeout(ok, 200)); a.x = x; a.y = y + st.size * .5; a.after(0);
    const top = () => { const e = document.elementFromPoint(x, y); return e && st.layer.contains(e) ? 'them' : e && e.closest('button') ? 'button' : String(e && e.tagName); };
    const before = top(); dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y, pointerType: 'mouse' }));
    return [before, top()];
  }, [bx.x + bx.width / 2, bx.y + bx.height / 2]);
  check('a press on a button goes through them', through[1] === 'button', through.join(' > '));
  await p.evaluate(() => { window.__friends.director.st.actors[0].mode = 'fall'; });
  await p.locator('[data-friends]').click(); await p.waitForTimeout(900); s = await now(p);
  check('the switch takes them away', !s.seen && await p.locator('[data-friends]').getAttribute('aria-pressed') === 'false', JSON.stringify(s));
  await p.reload({ waitUntil: 'load' }); await go(p, '#/'); await p.waitForTimeout(1500); s = await now(p);
  check('and they stay away after a reload, with the circle back', !s.canvas && s.fab, JSON.stringify(s));
  await go(p, '#/settings'); await p.locator('[data-friends]').click();
  check('the switch brings them back', await here2(p));
  check('no script errors', v.errors.length === 0, v.errors.slice(0, 3).join(' | '));
  await v.ctx.close();
}
if (part('phone')) {
  const v = await open('#/', { phone: true }), p = v.page;
  check('phone: they arrive', await here2(p), v.errors.join(' | '));
  await p.waitForTimeout(2500);
  let s = await now(p); await shot(p, 'phone-home');
  check('phone: seen, nothing scrolls sideways', s.seen && s.wide <= 0, JSON.stringify(s));
  await p.locator('.tabbar a[href="#/practice"]').click(); await p.waitForTimeout(1200);
  check('phone: the tab bar works under them', await p.evaluate(() => location.hash) === '#/practice');
  await go(p, '#/lesson/ap01/L1'); await p.waitForTimeout(1500); s = await now(p); await shot(p, 'phone-lesson');
  check('phone: in a lesson they are away', !s.seen, JSON.stringify(s));
  await p.evaluate(() => document.dispatchEvent(new CustomEvent('campus:moment', { detail: 'wrong' }))); await p.waitForTimeout(1500);
  s = await now(p); await shot(p, 'phone-wrong');
  check('phone: they come for a moment', s.seen, JSON.stringify(s));
  await p.waitForTimeout(1500); await shot(p, 'phone-wrong-later');
  const face = await p.evaluate(() => { const st = window.__friends.director.st; return st.actors.filter((a) => a.say && a.box).map((a) => st.actors.some((b) => b.head2.x > a.box[0] + 4 && b.head2.x < a.box[2] - 4 && b.head2.y > a.box[1] + 4 && b.head2.y < a.box[3] - 4)); });
  check('phone: the words do not cover a face', !face.includes(true));
  await p.waitForTimeout(9000); s = await now(p);
  check('phone: and go again', !s.seen, JSON.stringify(s));
  check('phone: no script errors', v.errors.length === 0, v.errors.slice(0, 3).join(' | '));
  await v.ctx.close();
}
await browser.close(); server.close();
console.log('\nfriends: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log(fails.map((f) => '  FAIL ' + f).join('\n')); process.exit(1); }
