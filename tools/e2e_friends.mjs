#!/usr/bin/env node
/* Riki and Gabai on the screens of the campus (maslul/companions/): when they are there, when they are not, and that they
   never stand in the learner's way.

     node tools/e2e_friends.mjs [--shots DIR] [--only off,desk,phone,talk,talkphone] [--gabai gabai.glb]        (run tools/build_web.sh first; reads dist/)

   Gabai's figure is locked in the code (server/companion-key.mjs), and the key is not here. So the test locks a figure with a
   key of its own and answers for our server: Riki's figure stands in for his, or his own file with --gabai.

   0. while they are locked (FRIENDS_LIVE in maslul/app.js is false, since 2026-12-24) a person never gets them, also when the
      device remembers them from before: nothing of theirs is loaded, and there is no switch and no button. All the other
      parts below are of the work that waits: only an automatic browser that asks for them sees them
   1. an automatic check that did not ask for them gets the screens without them, and nothing of theirs is loaded
   2. the first visit asks one question, and nobody else is there. Home after it: both are there, a press on a link goes to
      the link, and they do not stay standing on the words of a screen; no script errors
   3. a topic: nobody is there. After an answer they come for a few seconds, only where a corner is free
   4. an exam: nobody is there
   5. the switch in the settings takes them away, also after a reload
   6. a phone: they stand above the tab bar; in a topic they do not come over the words
   7. the talk (companions/talk.js), with stand-ins for the service and for the voice: a button only for who may talk (in a
      topic it is in the bar), a question in writing or by microphone, the answer in writing and aloud, a failure keeps what
      was written */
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
/* a learner who finished one topic: the home has its places */
const SPACE = JSON.parse(await readFile(join(ROOT, 'maslul/data/spaceeng.json'), 'utf8')).chapters.find((c) => c.id === 'hn01');
const BEGUN = JSON.stringify({ v: 1, started: new Date(Date.now() - 2 * 864e5).toISOString(), course: 'spaceeng', cur: {}, topic: 'hn01',
  topics: { hn01: { lessons: { [SPACE.lessons[0].id]: { done: new Date(Date.now() - 864e5).toISOString() } } } }, cards: {}, evidence: [], days: {}, sims: [], prefs: {}, saved: new Date().toISOString() });
async function open(hash, { phone = false, friends = '1', note = { n: 'רון', r: true }, key = KEY, talk = null, store = BEGUN, person = false } = {}) {
  const ctx = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1280, height: 800 }, isMobile: phone, hasTouch: phone });
  await ctx.addInitScript(([n, key, f, store]) => {
    try {
      if (sessionStorage.getItem('e2e-seeded')) return; sessionStorage.setItem('e2e-seeded', '1');
      localStorage.setItem('campus-acct', JSON.stringify(n)); localStorage.setItem(key, JSON.stringify({ user: { email: 'someone@example.com' } }));
      if (f) localStorage.setItem('campus:friends', JSON.stringify(f));
      if (store) localStorage.setItem('etz7-state:solo', store);
    } catch (e) { /* about:blank */ }
  }, [note, TOKEN_KEY, friends, store]);
  if (person) await ctx.addInitScript(() => { Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }); });
  await ctx.route('**/admin/vendor/supabase.js', (r) => r.abort());
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await ctx.route('**/companions/gabai.bin', (r) => r.fulfill({ body: LOCKED, contentType: 'application/octet-stream' }));
  await ctx.route('**/api/companion-key', (r) => key ? r.fulfill({ json: { key } }) : r.fulfill({ status: 503, json: { error: 'not_configured' } }));
  if (talk) await stand(ctx, talk);
  const page = await ctx.newPage(), errors = [], asked = [];
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|net::|ERR_/.test(m.text())) errors.push(m.text()); });
  page.on('request', (r) => { if (/\/companions\//.test(r.url())) asked.push(r.url()); });
  await page.goto(BASE + '/maslul/' + hash, { waitUntil: 'load' });
  await page.waitForSelector('#app:not([aria-busy])', { state: 'attached', timeout: 15000 });
  return { ctx, page, errors, asked };
}
/* the service of Riki and the voice, played by the test. talk: { ready, fail, voice, asked, spoken } */
const PACKS = JSON.parse(await readFile(join(ROOT, 'maslul/companions/voice/b.json'), 'utf8')), LINE = Object.values(PACKS.lines)[0];
const LONG = Object.entries(PACKS.lines).find(([k, c]) => k.startsWith('riki|') && c.d > 3 && c.d < 5)[0].slice(5);
const MP3 = (await readFile(join(ROOT, 'maslul/companions/voice', PACKS.packs[LINE.p]))).subarray(LINE.a, LINE.b);
async function stand(ctx, t) {
  Object.assign(t, { asked: [], spoken: [] });
  await ctx.route('**/functions/v1/riki', async (r) => {
    const h = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
    if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: h });
    const b = r.request().postDataJSON();
    if (b.action === 'status') return r.fulfill({ headers: h, json: t.ready ? { ready: true, left: 9 } : { ready: false, why: 'not_member' } });
    t.asked.push(b);
    if (t.fail) return r.fulfill({ status: 502, headers: h, json: { error: 'upstream' } });
    return r.fulfill({ headers: h, json: { say: 'הוא נופל כל הזמן, פשוט מפספס. ' + t.asked.length, en: 'It falls all the time. It just misses. ' + t.asked.length, re: 'idea', face: 'smug', act: 'none', left: 8 } });
  });
  await ctx.route('**/api/riki-voice', (r) => { t.spoken.push(r.request().postDataJSON()); return t.voice ? r.fulfill({ body: MP3, contentType: 'audio/mpeg' }) : r.fulfill({ status: 503, json: { error: 'not_configured' } }); });
  await ctx.addInitScript(() => {
    let A; Object.defineProperty(window, 'CampusAuth', { configurable: true, get: () => A, set: (v) => { A = v; v.session = () => Promise.resolve({ access_token: 'test' }); } });
    window.SpeechRecognition = class { start() { window.__mic = this; } stop() { this.onend?.(); } };
  });
}
const here2 = (page) => page.waitForSelector('html.friends', { state: 'attached', timeout: 40000 }).then(() => true, () => false);
const go = async (page, h) => { await page.evaluate((x) => { location.hash = x; }, h); await page.waitForSelector('#app:not([aria-busy])', { state: 'attached' }); await page.waitForTimeout(1500); };
/* their time runs without drawing (a computer with no graphics card draws only a few pictures a second): so many seconds, and
   for how long at the end one of them stood on the words or the buttons. Each is counted alone: the one may come as the other
   leaves, and that is not standing there */
const run = (page, sec) => page.evaluate((x) => {
  const st = window.__friends.director.st, draw = st.r.render, on = new Map();
  st.r.render = () => {};
  for (let t = 0; t < x && !st.off; t += 0.05) { st.tick(0.05, 0.05); for (const a of st.actors) on.set(a, a.mode !== 'held' && Math.hypot(a.vx, a.vy) < 60 && st.cost(a.x, a.y) > 0.35 ? (on.get(a) || 0) + 0.05 : 0); }
  st.r.render = draw; return Math.max(0, ...on.values());
}, sec);
/* what stands on the screen now */
const now = (page) => page.evaluate(() => {
  const c = document.querySelector('canvas.lv-canvas');
  return { canvas: !!c, seen: !!c && +getComputedStyle(c).opacity > .5, press: c ? getComputedStyle(c).pointerEvents : '',
    wide: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    bubbles: [...document.querySelectorAll('.lv-bubble.is-on')].map((b) => b.innerText.trim()) };
});
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, name + '.png') }); };
const part = (n) => !ONLY || ONLY.includes(n);

/* a person: the same browser, that does not say it is an automatic one */
const LOCKED_NOW = /var FRIENDS_LIVE = false;/.test(await readFile(join(ROOT, 'maslul/app.js'), 'utf8'));
for (const [who, o] of LOCKED_NOW && part('off') ? [['a person', { friends: null }], ['a person who had them before', { friends: '1' }], ['a person on a phone', { friends: '1', phone: true }]] : []) {
  const v = await open('#/', { ...o, person: true, talk: { ready: true } }), p = v.page, seen = [];
  await p.waitForTimeout(4000);                    /* they used to come 1.2 seconds after the first screen */
  for (const h of ['#/', '#/course/spaceeng', '#/practice', '#/me', '#/settings', '#/lesson/hn03/L1']) {
    await go(p, h);
    await p.evaluate(() => document.dispatchEvent(new CustomEvent('campus:moment', { detail: 'right' }))); await p.waitForTimeout(700);
    const x = await p.evaluate(() => ({ html: document.documentElement.className.match(/friends[\w-]*/g), theirs: document.querySelectorAll('canvas.lv-canvas, [class^="lv-"], [data-friends]').length,
      ask: [...document.querySelectorAll('[data-friends-talk]')].filter((b) => b.getClientRects().length).length, name: /ריקי|גבאי/.test(document.getElementById('app').innerText) }));
    if (x.html || x.theirs || x.ask || x.name) seen.push(h + ' ' + JSON.stringify(x));
  }
  check('locked: ' + who + ' gets no characters, no switch and no talk', !seen.length && v.errors.length === 0, seen.concat(v.errors).join(' | '));
  check('locked: ' + who + ' loads nothing of theirs', v.asked.length === 0, v.asked.join(' '));
  await v.ctx.close();
}
if (part('off')) {
  const v = await open('#/', { friends: null });
  await v.page.waitForTimeout(2500);
  const s = await now(v.page);
  check('an automatic check gets the screens without them', !s.canvas && v.asked.length === 0, JSON.stringify(s) + v.asked.length);
  await v.ctx.close();
}
if (part('off')) {
  const v = await open('#/', { key: null });
  await v.page.waitForTimeout(4000);
  const s = await now(v.page);
  check('without the key of the figure the screens stay as they were', !s.canvas && !v.asked.some((u) => /\.(glb|bin|mp3)/.test(u)) && v.errors.length === 0, JSON.stringify(s) + v.errors.join(' | '));
  await v.ctx.close();
}
if (part('desk')) {
  const v = await open('#/', { store: null }), p = v.page;
  await here2(p); await p.waitForTimeout(1500); let s = await now(p); await shot(p, 'desk-first');
  check('the first visit: one question, and nobody else', await p.locator('main.pick').count() === 1 && !s.seen, JSON.stringify(s));
  await go(p, '#/course/spaceeng'); s = await now(p);
  check('and after it they come', s.seen, JSON.stringify(s));
  await v.ctx.close();
}
if (part('desk')) {
  const v = await open('#/'), p = v.page;
  check('home: they arrive', await here2(p), v.errors.join(' | '));
  await p.waitForTimeout(2500);
  let s = await now(p); await shot(p, 'desk-home');
  check('home: seen', s.seen, JSON.stringify(s));
  check('home: nothing scrolls sideways', s.wide <= 0, String(s.wide));
  check('home: the layer catches no press', s.press === 'none', s.press);
  await p.locator('#main .shelf button[data-course][aria-pressed="false"]').first().click(); await p.waitForTimeout(700);
  check('home: a press on the window of a course chooses it', await p.locator('#main button[data-course][aria-pressed="true"]').count() === 1);
  for (const h of ['#/course/spaceeng', '#/practice', '#/me']) {
    await go(p, h); const over = await run(p, 14); await shot(p, 'desk-' + h.split('/')[1]);
    check(h + ': they do not stay on the words', over < 6, over.toFixed(1) + ' s');
  }
  await go(p, '#/lesson/hn03/L1'); await p.waitForTimeout(1500);
  s = await now(p); await shot(p, 'desk-topic');
  check('a topic is a focused screen, and nobody is there', await p.evaluate(() => document.body.classList.contains('in-player')) && !s.seen, JSON.stringify(s));
  await p.evaluate(() => { const r = document.querySelector('.les-roll'); r.scrollBy(0, 900); }); await p.waitForTimeout(1500);
  await p.evaluate(() => document.dispatchEvent(new CustomEvent('campus:moment', { detail: 'right' })));
  let re = ''; for (let i = 0; i < 16 && !re; i++) { re = (await now(p)).bubbles.join(' '); await p.waitForTimeout(300); }
  s = await now(p); await shot(p, 'desk-right');
  check('a topic: after an answer they come, where a corner is free', !!re && s.seen, JSON.stringify(s));
  await p.waitForTimeout(8500); s = await now(p);
  check('a topic: and go again', !s.seen, JSON.stringify(s));
  await go(p, '#/exam/ap01'); s = await now(p); await shot(p, 'desk-exam');
  check('an exam: nobody is there', !s.seen, JSON.stringify(s));
  await go(p, '#/settings'); s = await now(p); await shot(p, 'desk-settings');
  check('settings: they are back', s.seen, JSON.stringify(s));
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
  check('and they stay away after a reload', !s.canvas, JSON.stringify(s));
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
  await p.evaluate(() => { const D = window.__friends.director; D.endScene(); D.riki.talk('משפט ארוך מאוד '.repeat(5)); D.gabai.talk('משפט ארוך מאוד '.repeat(5)); }); await p.waitForTimeout(1500);
  const face = await p.evaluate(() => { const st = window.__friends.director.st; return st.actors.filter((a) => a.say && a.box).map((a) => st.actors.some((b) => b.head2.x > a.box[0] + 4 && b.head2.x < a.box[2] - 4 && b.head2.y > a.box[1] + 4 && b.head2.y < a.box[3] - 4)); });
  await shot(p, 'phone-words'); check('phone: the words do not cover a face', face.length > 0 && !face.includes(true), face.join());
  for (const h of ['#/course/spaceeng', '#/']) {
    await go(p, h); const over = await run(p, 14); await shot(p, 'phone-' + (h.split('/')[1] || 'home2'));
    check('phone, ' + h + ': they do not stay on the words', over < 6, over.toFixed(1) + ' s');
  }
  await go(p, '#/lesson/hn03/L1'); await p.waitForTimeout(1500); s = await now(p); await shot(p, 'phone-topic');
  check('phone: in a topic they are away', !s.seen, JSON.stringify(s));
  await p.evaluate(() => { const r = document.querySelector('.les-roll'); r.scrollBy(0, 700); }); await p.waitForTimeout(1500);
  await p.evaluate(() => document.dispatchEvent(new CustomEvent('campus:moment', { detail: 'wrong' }))); await p.waitForTimeout(1200);
  s = await now(p); await shot(p, 'phone-topic-answer');
  check('phone: an answer does not bring them over the words', !s.seen, JSON.stringify(s));
  check('phone: no script errors', v.errors.length === 0, v.errors.slice(0, 3).join(' | '));
  await v.ctx.close();
}
const until = async (page, f, ms = 8000) => { const end = Date.now() + ms; for (;;) { const v = await page.evaluate(f); if (v || Date.now() > end) return v; await page.waitForTimeout(150); } };
const sounding = () => window.__friends.director.st.actors.filter((a) => a.say?.h?.state === 'on').map((a) => a.name).join();
if (part('talk')) {
  const no = await open('#/', { talk: { ready: false } });
  await here2(no.page); await no.page.waitForTimeout(2500);
  check('talk: no button for who may not talk with them', !(await no.page.locator('.lv-open').isVisible()));
  await no.ctx.close();
}
if (part('talk')) {
  const t = { ready: true, voice: true }, v = await open('#/', { talk: t }), p = v.page, B = p.locator('.lv-open'), F = p.locator('.lv-talk textarea'), note = p.locator('.lv-note');
  await here2(p); await B.waitFor({ timeout: 10000 }); await shot(p, 'talk-button');
  await B.click(); await p.waitForTimeout(1200); await shot(p, 'talk-open');
  check('talk: the panel opens with the field ready', await F.evaluate((e) => e === document.activeElement));
  /* he is in the middle of a sentence of his own: an answer to the learner does not wait for him */
  await p.evaluate(() => { const D = window.__friends.director; D.endScene(); D.gabai.talk('משפט ארוך מאוד '.repeat(12)); });
  await F.fill('למה לוויין לא נופל?'); await F.press('Enter');
  await p.locator('.lv-line.lv-riki').waitFor({ timeout: 8000 });
  const who = await until(p, () => { const w = window.__friends.director.st.actors.filter((a) => a.say?.h?.state === 'on').map((a) => a.name).join(); return w.includes('riki') && w; }); await shot(p, 'talk-answer');
  check('talk: the answer is said aloud, by Riki', who === 'riki', who);
  check('talk: in English, in our server\'s voice', t.spoken[0]?.who === 'riki' && /^It falls/.test(t.spoken[0]?.text), JSON.stringify(t.spoken));
  check('talk: her bubble shows it in Hebrew', (await now(p)).bubbles.join().includes('פשוט מפספס'));
  check('talk: the learner\'s name is not sent', !JSON.stringify(t.asked).includes('רון') && /^הקורסים/.test(t.asked[0].screen), JSON.stringify(t.asked[0]));
  /* somebody presses Gabai while Riki speaks: she stops, he says his line, and she finishes hers. Never both at once */
  const one = await p.evaluate((text) => new Promise((done) => {
    const D = window.__friends.director, R = D.riki, G = D.gabai, on = (a) => a.say?.h?.state === 'on', t0 = performance.now();
    D.endScene(); G.mind.park(9); G.hush();
    R.mind.do((function* () { yield* D.speak(R, text, true, true); })(), 6, 'test', 'test');
    const seen = { together: 0, gabai: false, finished: false, said: [] }; let line, pressed = false;
    const i = setInterval(() => {
      if (R.say?.text === text) line ||= R.say;
      for (const a of [R, G]) if (a.say && seen.said.at(-1) !== a.name + ': ' + a.say.text) seen.said.push(a.name + ': ' + a.say.text);
      if (!line) return;
      if (on(R) && on(G)) seen.together++;
      if (!pressed && on(R) && line.t > 0.8) { pressed = true; G.mind.cutIn('poke2'); }
      if (pressed && on(G)) seen.gabai = true;
      seen.finished = seen.gabai && line.t >= line.d - 0.1;
      if (seen.finished || performance.now() - t0 > 45000) { clearInterval(i); done(seen); }
    }, 30);
  }), LONG);
  check('talk: one voice at a time, and the sentence that was stopped is finished', !one.together && one.gabai && one.finished, JSON.stringify(one));
  await go(p, '#/lesson/ap01/L2');
  check('talk: the panel stays open on the way to a topic', await F.isVisible());
  check('talk: in a topic the button is in the bar, and the corner is free', await p.locator('.les-chat').isVisible() && !(await B.isVisible()));
  await p.locator('.lv-tab.lv-gabai').click(); await F.fill('ומה עם כבידה?'); await p.locator('.lv-go').click();
  await p.locator('.lv-line.lv-gabai').waitFor({ timeout: 8000 });
  const a = t.asked[1]; await until(p, sounding); await shot(p, 'talk-lesson');
  check('talk: Gabai answers, and the service knows the topic and what was said', a.agent === 'gabai' && a.chapter === 'apollo-01' && a.topic === 't2' && a.history.length === 2 && /^נושא "/.test(a.screen), JSON.stringify(a));
  await p.locator('.lv-mic').click(); await p.evaluate(() => window.__mic.onresult({ results: [[{ transcript: 'שאלה בקול' }]] }));
  await p.waitForTimeout(3500);
  check('talk: what is said to the microphone is sent after a pause', t.asked[2]?.message === 'שאלה בקול', JSON.stringify(t.asked[2]));
  await until(p, () => !document.querySelector('.lv-go').disabled);
  t.fail = true; await F.fill('עוד שאלה'); await F.press('Enter'); await until(p, () => !document.querySelector('.lv-go').disabled && document.querySelector('.lv-note').textContent.includes('לא הגיעה'));
  check('talk: a failure says so and keeps what was written', await F.inputValue() === 'עוד שאלה' && /לא הגיעה/.test(await note.innerText()));
  await shot(p, 'talk-failure');
  await F.press('Escape');
  check('talk: Escape closes, and the button is there again', !(await F.isVisible()) && await p.locator('.les-chat').evaluate((e) => e === document.activeElement && e.getAttribute('aria-expanded') === 'false'));
  await p.locator('.les-chat').click(); check('talk: and opens it again', await F.isVisible()); await go(p, '#/exam/ap01');
  check('talk: not in an exam', !(await F.isVisible()) && !(await B.isVisible()));
  check('talk: no script errors', v.errors.length === 0, v.errors.slice(0, 3).join(' | '));
  await v.ctx.close();
}
if (part('talkphone')) {
  const t = { ready: true, voice: false }, v = await open('#/course/spaceeng', { phone: true, talk: t }), p = v.page, B = p.locator('.les-chat'), F = p.locator('.lv-talk textarea');
  await here2(p); await p.locator('.lv-open').waitFor({ timeout: 10000 }); await p.waitForTimeout(1500); await shot(p, 'talk-phone-button');
  const clash = await p.evaluate(() => { const r = document.querySelector('.lv-open').getBoundingClientRect(); return [...document.querySelectorAll('#main button, #main a, .tabbar a')].filter((e) => { const o = e.getBoundingClientRect(); return o.width && o.left < r.right && o.right > r.left && o.top < r.bottom && o.bottom > r.top; }).map((e) => e.textContent.trim().slice(0, 30)); });
  check('talk, phone: the button covers no other button', !clash.length, clash.join(' | '));
  await go(p, '#/lesson/ap01/L1'); await B.waitFor({ timeout: 10000 });
  await B.tap(); await p.waitForTimeout(1500); let s = await now(p); await shot(p, 'talk-phone-open');
  check('talk, phone: in a topic they come when the panel opens', s.seen && s.wide <= 0, JSON.stringify(s));
  for (const q of ['למה?', 'ואז?']) { await F.fill(q); await p.locator('.lv-go').tap(); await until(p, () => !document.querySelector('.lv-go').disabled && document.querySelector('.lv-line.lv-riki')); await p.waitForTimeout(2500); }
  await shot(p, 'talk-phone-answer');
  check('talk, phone: without a voice the words are there, and the voice is asked for only once', t.spoken.length === 1 && t.asked.length === 2 && await p.locator('.lv-line.lv-riki').isVisible(), t.spoken.length + '/' + t.asked.length);
  const heard = await p.evaluate(() => { const V = window.__friends.director.st.voice; return { used: V.used || [], tracks: (V.used || []).every((k) => V.find(k.split('~')[0], '~' + k.split('~')[1])) }; });
  check('talk, phone: a recorded reaction in her own voice is heard instead, another one each time', heard.used.length === 2 && new Set(heard.used).size === 2 && heard.used.every((k) => /^riki~/.test(k)) && heard.tracks, JSON.stringify(heard));
  const seat = await p.evaluate(async () => { const [a, b] = ['riki', 'gabai'].map((n) => window.__friends.director[n]), x = a.x; await new Promise((ok) => setTimeout(ok, 1200)); return [x | 0, a.x | 0, b.x | 0, innerWidth]; });
  check('talk, phone: she sits still on the panel, and he is on the other side', Math.abs(seat[0] - seat[1]) < 6 && seat[1] < seat[3] / 2 && seat[2] > seat[3] / 2, seat.join(' '));
  await p.locator('.lv-x').tap(); await p.waitForTimeout(1200); s = await now(p);
  check('talk, phone: closing sends them away again', !s.seen, JSON.stringify(s));
  check('talk, phone: no script errors', v.errors.length === 0, v.errors.slice(0, 3).join(' | '));
  await v.ctx.close();
}
await browser.close(); server.close();
console.log('\nfriends: ' + pass + ' passed, ' + fails.length + ' failed');
if (fails.length) { console.log(fails.map((f) => '  FAIL ' + f).join('\n')); process.exit(1); }
