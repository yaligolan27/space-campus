/* The sounds and the visual effects of the site (maslul/fx.js, fx.css), in a real browser on the built site.
     node tools/e2e_fx.mjs [--only 9,10]        after: bash tools/build_web.sh
   The script serves dist/ itself; the sign-in library is replaced by a stand-in, as in tools/e2e_maslul.mjs.
   What it checks:
     1. the sound switch: a row of the settings screen, a button at the top of a run of questions (the practice, an exam)
        and a line in the contents of a lesson; off is kept on the device, and nothing sounds while it is off
     2. presses: a row of the navigation and a button tick; nothing sounds before the first press
     3. answers in a topic: a right answer chimes and throws stars, a wrong one sounds low, "show me" stays neutral; a guess
        is no test and only ticks
     4. a topic finished: the phrase of the end and the rain of stars; not passed: calm notes, no rain
     5. the daily practice done: the part of the day comes down into its place, then the sweep and sparks of the streak; a practice exam
        passed: the fanfare
     6. "reduce motion": the same sounds, no stars, no rain, nothing animated
     7. every width: no errors, nothing scrolls sideways, the switch never pushes a bar wider than the screen; a regular
        screen has no sound button of its own, the settings screen has the one switch
     8. the small motions: an entrance only for a move by hand (not on the keyboard, not on load), a round window that opens
        into its photograph, a bar only when it grew, windows and panels that open, close for real and do not open twice, a
        lesson that rolls to the next passage and not with a key, a photograph and a simulation that grow out of their place beside
        the words, or among them, and go back into it, none of it with "reduce motion"
     9. the depth of the photographs (maslul/depth.js): it comes after the photograph and stands exactly on it, the camera goes with
        the mouse and with the scroll, nothing is drawn while nothing moves; none without a graphics card, on a screen with no
        photograph, over a launcher, or with "reduce motion"; a driver that stopped leaves the photograph
    10. the way between two screens: a photograph is behind it at every moment, into a topic and out of it (or the ground of a page that is read); the window or
        the half that was pressed goes on into the next screen; what a screen leaves goes softly: its shade stays over its photograph
        until that is gone, and the sky of "my progress" comes over the photograph and goes under the next one; a chapter that is
        slow says so and one that did not come can be asked for again; on a phone the film stands at the top and the photograph under it
        in the light mode the window sets out at once, and leaves a phone upwards, with its picture in it, on the way to a screen of rows
    11. the sky of the learner on "my progress" (maslul/sky.js): a star whose chapter went on since the last visit grows once, and then
        the sky stands still; nothing moves at another visit, for whoever sees it for the first time, with "reduce motion", or when the
        screen is drawn again by itself; the names and the note stand apart, on no star, also after the window was turned, in the light mode
        too, where the sky is a round window, and for a learner who finished every chapter and has a result at every star
    12. a bar of the scroll that has a width of its own (Windows): nothing moves sideways between a long screen and a short one, and
        a screen that comes in has no such bar for a moment
    13. the way back: a swipe from the edge of a phone, whose browser has shown the screen already, finds it whole on the first frame, and
        a button of the browser brings it in as any press does; a long screen stands where it was left, by that button, by its own link and
        after the page was loaded again, and a step forward begins at its top; a topic or an exam that was closed does not open again, what comes
        after an exam stands in its place, and the step that explains what was missed leads back to it; what was opened with the keyboard does
        not begin to move at the first press after it */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { NOW as READ, answer, at, norm, still, takeQuiz, turnTo } from './lesson_steps.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)), 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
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

const only = process.argv.indexOf('--only'), WANT = only > 0 ? process.argv[only + 1].split(',') : null, want = (n) => !WANT || WANT.includes(String(n));
let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail ? '   ' + detail : '')); } }
const J = JSON.stringify;

const C = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo.json'), 'utf8'));
const CARDS = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-cards.json'), 'utf8')).cards;
const ch1 = C.chapters[0], ch2 = C.chapters[1];
const PK1 = JSON.parse(await readFile(join(ROOT, 'hub/packs/apollo/' + ch1.id + '.json'), 'utf8'));
const PK2 = JSON.parse(await readFile(join(ROOT, 'hub/packs/apollo/' + ch2.id + '.json'), 'utf8'));
const NOW = Date.now(), DAY = 864e5;
const ago = (d) => new Date(NOW - d * DAY).toISOString();
const day = (d) => new Date(NOW - d * DAY).toLocaleDateString('en-CA', { timeZone: 'Asia/Jerusalem' });      /* by the clock of the screens: between midnight and two or three in Israel the date of UTC is still the day before */
/* chapter 1 learnt (its exam not taken), chapter 2: two topics done; four questions of chapter 1 wait in the practice */
function record() {
  const topics = { [ch1.id]: { lessons: {} }, [ch2.id]: { lessons: {} } };
  ch1.lessons.forEach((l, i) => { topics[ch1.id].lessons[l.id] = { done: ago(5 - i * 0.5), test: { pass: true, score: 7, of: 8 } }; });
  ch2.lessons.slice(0, 2).forEach((l, i) => { topics[ch2.id].lessons[l.id] = { done: ago(2 - i) }; });
  const cards = {};
  CARDS.filter((c) => c.ch === ch1.id).slice(0, 4).forEach((c) => { cards[c.id] = { due: NOW - 36e5, topic: ch1.id, seeded: NOW - 2 * DAY }; });
  const days = {}; days[day(1)] = 2;
  return J({ v: 1, started: ago(6), course: 'apollo', cur: {}, topic: ch2.id, topics, cards, evidence: [], days, sims: [], prefs: {}, saved: ago(0.1) });
}
function standIn(note) {
  window.CampusAuth = { wanted: () => true, session: () => Promise.resolve({ access_token: 'test' }), hint: () => note, me: () => Promise.resolve(null),
    signOut() {}, door: () => Promise.resolve(true), rpc: () => Promise.resolve(null) };
}
const browser = await chromium.launch();
async function open(hash, { width = 1440, height = 0, still = false, store = {}, on = browser, force = false, note = { n: 'דנה', r: 1 } } = {}) {
  const phone = width <= 760 || height > 0 && height < 460;      /* one that stands, or one that lies on its side */
  const ctx = await on.newContext({ viewport: { width, height: height || (phone ? 844 : 900) }, isMobile: phone, hasTouch: phone, colorScheme: 'dark',
    reducedMotion: still ? 'reduce' : 'no-preference', locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript((st) => {
    if (sessionStorage.getItem('e2e-seeded')) return;
    sessionStorage.setItem('e2e-seeded', '1');
    for (const k of Object.keys(st)) localStorage.setItem(k, st[k]);
  }, Object.assign({ 'etz7-state:solo': record() }, store));
  if (force) await ctx.addInitScript(() => sessionStorage.setItem('campus:depth', 'force'));
  await ctx.addInitScript(standIn, note);
  await ctx.route('**/assets/campus-auth.js', (r) => r.fulfill({ contentType: 'text/javascript', body: '' }));
  await ctx.route('**/assets/campus-sync.js', (r) => r.fulfill({ contentType: 'text/javascript', body: '' }));
  const page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|net::|ERR_/.test(m.text())) errors.push(m.text()); });
  await page.goto(BASE + '/maslul/' + hash);
  await page.waitForSelector('#main', { timeout: 10000 });
  return { ctx, page, errors };
}
const log = (page) => page.evaluate(() => window.CampusFx.log.slice());
const clear = (page) => page.evaluate(() => { window.CampusFx.log.length = 0; });
const tick = (page, ms = 80) => page.waitForTimeout(ms);
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth - Math.min(innerWidth, screen.width));
const stars = (page) => page.locator('#fx-layer .fx-p').count();
const rain = (page) => page.locator('#fx-layer canvas.fx-rain').count();
const L3 = ch2.lessons[2], P3 = PK2.lessons.find((l) => l.id === L3.id);
const forms = (P3.test && P3.test.forms) || [], allQ = PK2.lessons.flatMap((l) => ((l.test || {}).forms || []).flat()).concat(PK2.sections.map((s) => s.check).filter(Boolean));      /* a quiz brings back a question of an earlier topic too */
/* until a result sounds. When a photograph first goes back into its round window, the sound waits until it is there */
const heard = (page, k) => page.waitForFunction((k) => window.CampusFx.log[window.CampusFx.log.length - 1] === k, k, { timeout: 5000 }).catch(() => {});
/* the photograph of a screen: shut (it is in its window), and whether it is still on its way there */
const lid = (page, host) => page.evaluate((h) => { const e = document.querySelector(h); return { shut: e.getAttribute('data-lid') === 'shut', moving: e.getAnimations().map((a) => a.transitionProperty).sort() }; }, host);
const lesson = '#/lesson/' + ch2.id + '/L3', STEPS = JSON.parse(await readFile(join(ROOT, 'maslul/lessons/apollo/' + ch2.id + '.json'), 'utf8')).topics.L3.parts.length;
/* a step with no picture of its own: beside its words stands the photograph of the chapter */
let bare = '';
for (const c of C.chapters) for (const [k, T] of Object.entries(JSON.parse(await readFile(join(ROOT, 'maslul/lessons/apollo/' + c.id + '.json'), 'utf8')).topics)) { const i = T.parts.findIndex((x) => !x.m.some((m) => m.v || m.on)); if (!bare && i >= 0) bare = '#/lesson/' + c.id + '/' + k + '/s' + (i + 1); }
/* another step of the topic, as a link in the contents opens it */
async function toStep(page, n) { await page.evaluate((h) => { location.hash = h; }, lesson + '/s' + n); await page.waitForSelector(READ, { state: 'attached', timeout: 15000 }); await tick(page, 60); await still(page); }

/* 1 + 2: the switch and the presses, on a wide screen */
if (want(1)) {
  const v = await open('#/'), p = v.page;
  check('motion allowed: the page is marked for effects', await p.evaluate(() => document.documentElement.classList.contains('fx-on')));
  check('nothing sounds before the first press', J(await log(p)) === '[]');
  check('a regular screen has no sound button of its own: the settings are in the menu under the letter of the user', await p.locator('[data-fx-sound]').count() === 0 && await p.locator('#whoMenu a[href="#/settings"]').count() === 1);
  await p.click('#bar a.nav-i[href="#/practice"]'); await tick(p);
  check('a place of the navigation ticks', J(await log(p)) === J(['nav']), J(await log(p)));
  await p.click('[data-who]'); await p.click('#whoMenu a[href="#/settings"]'); await p.waitForSelector('#main .sw[data-fx-sound]'); await tick(p);
  const sw = p.locator('#main .sw[data-fx-sound]');
  check('the settings screen holds the switch, once, and it says that sounds are on', await p.locator('[data-fx-sound]').count() === 1 && await sw.getAttribute('aria-pressed') === 'true' && /צלילים: פועלים/.test(await sw.getAttribute('aria-label')), await sw.getAttribute('aria-label'));
  check('the menu ticks as a button does, and its row as a place does', J(await log(p)) === J(['nav', 'tap', 'nav']), J(await log(p)));
  await clear(p);
  await sw.click(); await tick(p);
  check('off: kept on the device, the switch says so, and the press itself is silent', await p.evaluate(() => localStorage.getItem('maslul:sound')) === '0' && await sw.getAttribute('aria-pressed') === 'false' && /צלילים: כבויים/.test(await sw.getAttribute('aria-label')) && J(await log(p)) === '[]', J(await log(p)));
  await p.click('#bar a.nav-i[href="#/practice"]'); await tick(p);
  check('off: nothing sounds', J(await log(p)) === '[]');
  await p.click('.plc .acts .btn'); await p.waitForSelector('.ptop .fx-snd');
  await p.reload(); await p.waitForSelector('.ptop .fx-snd');
  check('off is remembered after a reload: the button at the top of the practice says so', await p.locator('.ptop .fx-snd').count() === 1 && await p.locator('.ptop .fx-snd').getAttribute('aria-pressed') === 'false' && await p.evaluate(() => window.CampusFx.sound()) === false);
  await p.click('.ptop .fx-snd'); await tick(p);
  check('on again: it answers with its own sound', J(await log(p)) === J(['on']) && await p.evaluate(() => localStorage.getItem('maslul:sound')) === '1', J(await log(p)));
  check('there is still one way back at its top', await p.locator('.ptop a.back').count() === 1);
  check('no errors', !v.errors.length, v.errors.join(' | '));
  await v.ctx.close();
}

/* 3 + 4: answers in a topic (the question that closes a step, the guess that opens one), and the end of the topic (its short quiz) */
if (want(3) && forms.length) {
  const v = await open('#/course/apollo'), p = v.page;
  await p.waitForSelector('.chs .on'); await toStep(p, 1);
  check('a step closes with a question', await turnTo(p, 'ask')); await clear(p);
  await answer(p, allQ, 'right'); await tick(p, 60);
  check('a right answer chimes, and only that (not the tick of the press too)', J(await log(p)) === J(['right']), J(await log(p)));
  check('a right answer throws stars', await stars(p) > 0);
  await p.waitForTimeout(1100);
  check('the stars are gone a moment later', await stars(p) === 0);
  await toStep(p, 2); await turnTo(p, 'ask'); await clear(p);
  await answer(p, allQ, 'wrong'); await tick(p, 60);
  check('a wrong answer sounds low, with no stars', J(await log(p)) === J(['wrong']) && await stars(p) === 0, J(await log(p)));
  await toStep(p, 4); await turnTo(p, 'ask'); await clear(p);
  await answer(p, allQ, 'reveal'); await tick(p, 60);
  check('"show me" stays neutral', J(await log(p)) === J(['reveal']), J(await log(p)));
  /* a guess before a simulation is no test: pressing an answer ticks like any choice, right or wrong, with no stars */
  await toStep(p, 3);
  check('the topic has a guess before a simulation', await turnTo(p, 'guess')); await clear(p);
  await p.locator(READ + ' .ck.guess .opt').first().click(); await tick(p, 60);
  const g = [J(await log(p)), await stars(p)]; await p.waitForSelector('.les-p.k-see[data-now]', { state: 'attached', timeout: 5000 }).catch(() => {}); await still(p);      /* it rolls a moment after the press, and later on a busy computer */
  check('a guess only ticks: no chime, no low sound, no stars, and the page rolls to what answers it', J(g) === J([J(['pick']), 0]) && await at(p) === 'see', J([g, await at(p)]));
  /* a guess is seen whole while the passage above it is still the nearest one: a pick there leads to the answer too */
  await p.evaluate((h) => { location.hash = h; }, '#/lesson/' + ch2.id + '/L1/s1'); await tick(p, 600); await still(p);
  if (check('another topic has a guess', await turnTo(p, 'guess')), await at(p) === 'guess') {
    const near = await p.evaluate(async () => {
      const r = document.querySelector('.les-roll'), g = r.querySelector('.les-p[data-now]'), frames = () => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
      for (let i = 0; i < 60 && g.hasAttribute('data-now'); i++) { r.scrollTop -= 20; await frames(); }
      const b = g.querySelector('.opt').getBoundingClientRect(), seen = !g.hasAttribute('data-now') && b.bottom < innerHeight; g.querySelector('.opt').click(); return seen;
    });
    await tick(p, 500); await still(p);
    check('a guess that is pressed from the passage above it leads to its answer as well', near && await at(p) === 'see', J([near, await at(p)]));
  }
  await toStep(p, STEPS + 1); await clear(p);
  const asked = await takeQuiz(p, allQ, 'wrong');
  await p.waitForSelector('.les-score.no'); await p.waitForTimeout(700);
  const l = await log(p);
  check('the quiz: ' + asked + ' questions, and no answer sounds before the last one is sent', asked === 5 && !l.some((x) => x === 'right' || x === 'wrong'), J(l));
  check('the topic was not passed: calm notes at the end, once, and no rain of stars', l[l.length - 1] === 'again' && l.filter((x) => x === 'again').length === 1 && await rain(p) === 0, J(l));
  await p.click(READ + ' [data-do="again"]'); await still(p);
  check('"other questions" go straight to a new quiz', await at(p) === 'quiz' && !(await p.locator('.les-score').count()), await at(p)); await clear(p);
  await takeQuiz(p, allQ, 'right');
  await p.waitForSelector('.les-score.ok'); await tick(p, 60);
  const go = await lid(p, '.les-bg');
  check('the topic is finished: its photograph closes to a circle and moves into its window, and until it is there nothing sounds', go.shut && J(go.moving) === J(['clip-path', 'transform']) && !(await log(p)).includes('done') && await rain(p) === 0, J([go, await log(p)]));
  await heard(p, 'done');
  const l2 = await log(p);
  check('it is there when the sound comes', J(await lid(p, '.les-bg')) === J({ shut: true, moving: [] }), J(await lid(p, '.les-bg')));
  check('the topic is finished: the phrase of the end, once', l2[l2.length - 1] === 'done' && l2.filter((x) => x === 'done').length === 1, J(l2));
  check('the topic is finished: a rain of stars over the screen, which takes no press', await rain(p) === 1 && await p.evaluate(() => getComputedStyle(document.getElementById('fx-layer')).pointerEvents) === 'none');
  await p.waitForTimeout(1900);
  check('the rain ends by itself', await rain(p) === 0);
  await p.click('.les-list'); await tick(p, 400);
  check('the contents of a lesson hold the sound switch', await p.locator('.toc [data-fx-sound]').count() === 1 && await p.locator('.toc [data-fx-sound]').isVisible());
  check('nothing scrolls sideways, no errors', await sideways(p) <= 0 && !v.errors.length, v.errors.join(' | '));
  await p.keyboard.press('Escape'); await tick(p, 300); await p.click('.les-back'); await p.waitForSelector('.chs .on'); await tick(p, 60);
  check('back on the page of the course: the ring of the chapter shows the part that was added, and only that ring', J(await p.evaluate(() => document.getAnimations().filter((a) => a.effect.target.matches('.pw .p')).map((a) => a.effect.target.closest('[data-ch]').getAttribute('data-ch')))) === J([ch2.id]));
  await v.ctx.close();
}

/* 5: the daily practice (the part of the day) and a practice exam passed (the fanfare) */
if (want(5)) {
  const v = await open('#/practice/go'), p = v.page;
  await p.waitForSelector('#ask .q-t', { timeout: 10000 });
  const n = +await p.getAttribute('.ptop .left', 'aria-valuemax');
  for (let k = 0; k < n; k++) {
    const t = norm(await p.locator('#ask .q-t').innerText()), q = CARDS.find((c) => norm(c.q) === t);
    await p.locator('#ask .opt[data-opt="' + q.ok + '"]').click();
    await p.locator('#pfoot [data-act="next"]').click();
    if (k < n - 1) await p.waitForFunction((x) => document.querySelector('.ptop .left').textContent.indexOf((x + 2) + ' ') === 0, k);
  }
  await p.waitForFunction(() => document.querySelector('#bg .df[data-s="dock"]') || document.querySelector('.done-s[data-end="streak"]'), null, { timeout: 8000 }).catch(() => {});
  check('the part of the day comes down into its place, and the words wait for it', await p.locator('#bg .df[data-s="dock"]').count() === 1 && await p.locator('.player.hush').count() === 1 && !(await log(p)).includes('streak'), J(await log(p)));
  await p.waitForSelector('.done-s[data-end="streak"]', { timeout: 15000 }); await p.waitForTimeout(800);
  const l = await log(p);
  check('the daily practice is done: the streak sounds, after a chime for every right answer', l.includes('streak') && l.filter((x) => x === 'right').length === n, J(l));
  check('the number of practices that are left throws its sparks, without a rain', await rain(p) === 0 && await p.locator('.done-s .df-n b').count() === 1);
  await clear(p);
  await p.goto(BASE + '/maslul/#/'); await p.waitForSelector('#bar');
  await p.goto(BASE + '/maslul/#/practice'); await p.waitForSelector('.plc h1'); await tick(p, 200);
  check('the screen of the practice after it, only opened: silent', !(await log(p)).includes('streak') && await p.innerText('.plc h1') === 'המכלים במקום', J([await log(p), await p.innerText('.plc h1')]));
  await v.ctx.close();

  const pool = PK1.test.filter((q) => q.type === 'mcq' || q.type === 'num');
  const e = await open('#/exam/' + ch1.id), x = e.page;
  await x.waitForSelector('#pfoot [data-act="next"]'); await x.click('#pfoot [data-act="next"]');
  for (let k = 0; k < pool.length; k++) {
    await x.waitForFunction((y) => document.querySelector('.ptop .left').textContent.indexOf((y + 1) + ' ') === 0, k);
    const t = norm(await x.locator('#ask .q-t').innerText()), q = pool.find((c) => norm(c.q) === t);
    if (q.type === 'num') await x.locator('#ask .numin input').fill(String(q.answer)); else await x.locator('#ask .opt[data-opt="' + q.ok + '"]').click();
    await x.click('#pfoot [data-act="check"]');
    await x.click('#pfoot [data-act="next"]');
  }
  await x.waitForSelector('.done-s[data-end="big"]'); await heard(x, 'big');
  const le = await log(x);
  check('a practice exam passed: the fanfare, and stars from both sides', le[le.length - 1] === 'big' && await rain(x) === 1, J(le.slice(-4)));
  await tick(x, 900); const nx = await x.getAttribute('.done-s .acts a.btn', 'href'), n0 = await x.evaluate(() => history.length); await x.evaluate(() => document.querySelector('.done-s .acts a.btn').click());
  await x.waitForSelector('.les', { timeout: 5000 }).catch(() => {}); check('what comes after an exam that ended stands in its place: the way back does not begin the exam again', /^#\/lesson\//.test(nx) && await x.evaluate(() => location.hash + ' ' + history.length) === nx + ' ' + n0, J([nx, n0, await x.evaluate(() => [location.hash, history.length])]));
  check('the exam: no errors', !e.errors.length, e.errors.join(' | '));
  await e.ctx.close();
}

/* 6: "reduce motion" */
if (want(6) && forms.length) {
  const v = await open(lesson + '/s99', { still: true }), p = v.page;
  check('reduce motion: the page is not marked for effects', !(await p.evaluate(() => document.documentElement.classList.contains('fx-on'))));
  await takeQuiz(p, allQ, 'right');
  await p.waitForSelector('.les-score.ok'); await p.waitForTimeout(700);
  const l = await log(p);
  check('reduce motion: the sounds stay', l[l.length - 1] === 'done', J(l));
  check('reduce motion: no stars, no rain, nothing animated', await stars(p) === 0 && await rain(p) === 0 && !(await p.evaluate(() => document.getAnimations().length)));
  check('reduce motion: the photograph is in its window at once', (await lid(p, '.les-bg')).shut);
  await v.ctx.close();
}
/* 6b: whoever works from the keyboard sees where things are, not how they got there */
if (want(6) && forms.length) {
  const v = await open(lesson + '/s99'), p = v.page;
  for (let j = 0; j < 5; j++) { await turnTo(p, 'quiz', '[data-bq="' + j + '"]'); await answer(p, allQ, 'right'); }
  await turnTo(p, 'score'); await p.focus(READ + ' [data-do="send"]'); await p.keyboard.press('Enter'); await p.waitForSelector('.les-score.ok'); await tick(p, 60);
  check('a quiz that was sent from the keyboard: the photograph is in its window at once', J(await lid(p, '.les-bg')) === J({ shut: true, moving: [] }), J(await lid(p, '.les-bg')));
  await v.ctx.close();
}

/* 8: the small motions (fx.css, the top of the file): what moves, which way, and what must stay still */
const moving = (p, sel) => p.evaluate((q) => document.getAnimations().filter((a) => a.effect.target.matches(q)).map((a) => a.animationName || a.transitionProperty || 'waapi'), sel);
if (want(8)) {
  const v = await open('#/'), p = v.page;
  check('a screen that opens with the page itself does not animate', !(await moving(p, '#main > *')).length);
  await p.evaluate(() => { window.e2eSet = []; document.addEventListener('animationstart', (e) => { if (e.target.matches('#main > *')) window.e2eSet.push(e.animationName); }); });      /* a list: on a busy computer the motion can be over before one asks */
  await p.click('#bar a.nav-i[href="#/practice"]'); await p.waitForSelector('#main.plc');      /* the click returns before the new screen is drawn */
  check('a screen the learner moved to rises into place', await p.waitForFunction(() => window.e2eSet.includes('fx-rise'), null, { timeout: 3000 }).then(() => true, () => false));
  await tick(p, 700);
  check('the entrance ends and leaves nothing behind', !(await moving(p, '#main > *')).length && await p.locator('.fx-enter').count() === 0);
  await p.focus('#bar a.nav-i[href="#/"]'); await p.keyboard.press('Enter'); await p.waitForSelector('.home .crs'); await tick(p, 30);
  check('a move made on the keyboard does not animate', !(await moving(p, '#main > *')).length);
  await p.mouse.click(700, 120); await tick(p, 200);                             /* back to the hand */
  await p.click('.crs[aria-pressed="false"][data-course]'); await p.waitForSelector('#bg img.open', { state: 'attached', timeout: 4000 }).catch(() => {});      /* once the picture is here */
  check('a round window that is pressed opens into its photograph', (await moving(p, '#bg img')).includes('fx-open'), J(await moving(p, '#bg img')));
  await tick(p, 900);
  check('and then the photograph simply stands there, alone', !(await moving(p, '#bg img')).length && await p.locator('#bg img').count() === 1, String(await p.locator('#bg img').count()));
  await p.evaluate(() => { location.hash = '#/courses'; }); await p.waitForSelector('#main .meter i', { state: 'attached' }); await tick(p, 700);
  const bar = (w) => p.evaluate((x) => { document.querySelector('#main .meter').innerHTML = '<i style="width:' + x + '%"></i>'; }, w);
  await bar(40); await tick(p, 900); await bar(40); await tick(p, 30);
  check('a bar drawn again with the same value stands still', !(await moving(p, '.meter i')).length);
  await bar(70); await tick(p, 30);
  check('a bar that grew shows the part that was added', (await moving(p, '.meter i')).includes('waapi'));
  await p.evaluate(() => { location.hash = '#/course/apollo'; }); await p.waitForSelector('.cl-l i', { state: 'attached' }); await tick(p, 900);
  const part = (w) => p.evaluate((x) => { document.querySelector('.cl-l i').innerHTML = '<b style="width:' + x + '%"></b>'; }, w);
  await part(40); await tick(p, 900); await part(40); await tick(p, 30);
  check('the line of a course that is drawn again stands still', !(await moving(p, '.cl-l b')).length);
  await part(70); await tick(p, 30);
  check('and the part of a chapter that grew shows what was added', (await moving(p, '.cl-l b')).includes('waapi'));
  await p.click('[data-who]');
  check('a small window opens softly', (await moving(p, '#whoMenu')).includes('opacity'));
  await tick(p, 300); await p.click('[data-who]'); await tick(p, 300);
  check('and is really gone after it closed', await p.evaluate(() => getComputedStyle(document.querySelector('#whoMenu')).display) === 'none');
  await p.focus('[data-who]'); await p.keyboard.press('Enter');
  check('from the keyboard it is simply there', await p.locator('#whoMenu').isVisible() && !(await moving(p, '#whoMenu')).length);
  check('no errors', !v.errors.length, v.errors.join(' | '));
  await v.ctx.close();
}
if (want(8)) {
  const v = await open(lesson + '/s1', { width: 390 }), p = v.page, top = () => p.evaluate(() => Math.round(document.querySelector('.les-roll').scrollTop));
  await p.waitForSelector(READ, { state: 'attached' }); await tick(p, 900);
  const y0 = await top(), seen = await p.evaluate(() => new Promise((ok) => {
    const r = document.querySelector('.les-roll'), a = [], t0 = performance.now(); document.querySelector('.les-down').click();
    (function f() { a.push(Math.round(r.scrollTop)); if (performance.now() - t0 < 1100) requestAnimationFrame(f); else ok([...new Set(a)]); })();
  }));
  check('phone: the arrow rolls the page to the next passage, and the eye can follow', await top() > y0 + 40 && seen.length > 6 && seen.every((x, i) => !i || x >= seen[i - 1]), J([y0, seen.slice(0, 12)]));
  const y1 = await top(); await p.keyboard.press('ArrowRight'); const y2 = await top(); await tick(p, 400);
  check('a passage reached with a key is simply there', y2 < y1 && await top() === y2, J([y1, y2, await top()]));
  await p.click('.les-list');
  check('phone: the contents of the chapter slide in from the side', (await moving(p, '.toc')).includes('transform'));
  await tick(p, 500);
  check('phone: the open panel covers nothing outside the screen', await sideways(p) <= 0);
  await p.keyboard.press('Escape'); await tick(p, 400);
  check('phone: a closed panel is gone', await p.evaluate(() => getComputedStyle(document.querySelector('.toc')).display) === 'none');
  check('no errors', !v.errors.length, v.errors.join(' | '));
  await v.ctx.close();
}
if (want(8)) {
  const v = await open('#/', { still: true }), p = v.page;
  await p.click('.crs[aria-pressed="false"][data-course]'); await tick(p, 40);
  check('reduce motion: another photograph is simply there', !(await moving(p, '#bg img')).length);
  await p.click('#bar a.nav-i[href="#/practice"]');
  check('reduce motion: a screen simply changes', !(await moving(p, '#main, #main *')).length);
  await p.click('[data-who]');
  check('reduce motion: a window simply opens', !(await moving(p, '#whoMenu')).length);
  await v.ctx.close();
}

/* a small photograph beside the words that was pressed: it grows out of its place, and at the first moment and the last it lies exactly
   on the small one. far: how far the edges of what is seen, and of the photograph itself, are from it */
if (want(8)) {
  const small = '.les-scene>.les-open', v = await open(bare), p = v.page;
  const ways = async () => (await moving(p, '.les-zoom, .zm-i')).sort().join(), shown = () => p.locator('.les-zoom').isVisible();
  const press = async (q) => { await p.locator(q).click(); if (q === small) await p.waitForSelector('.les-zoom img', { state: 'attached', timeout: 5000 }); };      /* the browser may read the photograph from its files again, and then it comes a moment after the press */
  const at = (t) => p.evaluate(([q, t]) => {
    const z = document.querySelector('.les-zoom'), i = z.querySelector('img'), s = document.querySelector(q), a = s.getBoundingClientRect(), b = i.getBoundingClientRect(), l = document.getAnimations().filter((x) => x.effect.target.closest('.les-zoom'));
    if (t != null) l.forEach((x) => { x.pause(); x.currentTime = t; });
    const n = getComputedStyle(z).clipPath.split('round')[0].match(/[\d.]+(?=px)/g).map(Number), c = [n[0], n[1] ?? n[0], n[2] ?? n[0], n[3] ?? n[1] ?? n[0]], k = Math.max(a.width / i.naturalWidth, a.height / i.naturalHeight), r = i.getBoundingClientRect();
    const out = { clip: c.map(Math.round), far: Math.round(Math.max(...[a.top, innerWidth - a.right, innerHeight - a.bottom, a.left].map((x, j) => Math.abs(x - c[j])), Math.abs(r.width - i.naturalWidth * k), Math.abs(r.left + r.width / 2 - a.left - a.width / 2), Math.abs(r.top + r.height / 2 - a.top - a.height / 2))) };
    if (t != null) l.forEach((x) => x.play()); return out;
  }, [small, t]);
  await p.waitForSelector(READ, { state: 'attached', timeout: 15000 }); await p.locator(small).waitFor(); await tick(p, 900);
  await press(small); const a = await ways(), b = await at(0);
  check('a photograph beside the words: a press, and it grows out of its place, where it lies exactly on the small one', a === 'clip-path,transform' && b.far <= 2, J([a, b]));
  await tick(p, 900); const c = await at();
  check('and then it fills the screen and stands still', !(await ways()) && c.clip.every((n) => !n), J(c));
  await press('.zm-x'); const d = await ways(), e = await at(319);
  check('closed, it goes back into its place, and then it is gone', d === 'clip-path,transform' && e.far <= 2 && (await tick(p, 600), !(await shown())), J([d, e]));
  /* turned round half way: from where it is, with no jump */
  await press(small); const f = await at(90); await p.evaluate(() => { document.querySelector('.zm-x').click(); }); const g = await at();
  check('closed half way it turns round from where it is', f.clip[1] > 20 && f.clip.every((n, j) => Math.abs(n - g.clip[j]) < 90), J([f, g])); await tick(p, 600);
  await press(small); await tick(p, 80); await p.evaluate(() => { document.querySelector('.zm-x').click(); }); await press(small); await tick(p, 900); const h = await at();
  check('and pressed again on its way back it opens', await shown() && h.clip.every((n) => !n), J(h));
  await p.keyboard.press('Escape'); await tick(p, 40); check('with a key it is simply gone', !(await shown()));
  await p.focus(small); await p.keyboard.press('Enter'); await p.waitForSelector('.les-zoom img', { state: 'attached', timeout: 5000 }); await tick(p, 40); check('and simply there', await shown() && !(await ways()), await ways());
  check('no errors', !v.errors.length, v.errors.join(' | '));
  await v.ctx.close();
  const w = await open(bare, { still: true }), q = w.page; await q.waitForSelector(READ, { state: 'attached', timeout: 15000 }); await q.locator(small).waitFor(); await tick(q, 600);
  await q.locator(small).click(); check('reduce motion: the photograph is simply large', await q.locator('.les-zoom').isVisible() && !(await moving(q, '.les-zoom, .les-zoom *')).length); await w.ctx.close();
}
/* a simulation that is opened on the whole screen, and closed: at the first moment its new picture lies on the one that was there (spot(), lies() and
   grow() in maslul/lesson.js). like: how well, measured here on its own: both on one map of the screen, how much is painted on each dot, 1 = the same.
   In an article it is the frame among the words itself */
const LIKE = 0.95, lying = (p, q, t) => p.evaluate(([q, t]) => {
  const f = window.e2eFrame = window.e2eFrame || document.querySelector(q), l = document.getAnimations().filter((x) => x.effect.target === f); if (t != null) l.forEach((x) => { x.pause(); x.currentTime = t; });
  const o = f.getBoundingClientRect(), k = o.width / f.offsetWidth, e = f.contentDocument.querySelector('figure.on .sim-stage canvas'), c = e.getBoundingClientRect(), was = window.e2eWas;
  const at = { x: o.left + k * c.left, y: o.top + k * c.top, w: k * c.width, h: k * c.height }, out = { ...at, n: l.length, on: document.querySelectorAll('.grows, .unfolds, .shrunk, .flies, .cuts').length };
  const map = (e, r, a) => { const m = document.createElement('canvas'), x = m.getContext('2d', { willReadFrequently: true }), s = 120 / a.w; m.width = 160; m.height = Math.round(a.h * s) + 40; x.drawImage(e, 20 + (r.x - a.x) * s, 20 + (r.y - a.y) * s, r.w * s, r.h * s); return x.getImageData(0, 0, m.width, m.height).data; };
  if (was) { const a = map(was.pic, was.at, was.at), b = map(e, at, was.at); let u = 0, v = 0, w = 0; for (let i = 3; i < a.length; i += 4) { u += a[i] * b[i]; v += a[i] * a[i]; w += b[i] * b[i]; } out.like = +(u / Math.sqrt(v * w || 1)).toFixed(3); }
  const pic = document.createElement('canvas'); pic.width = e.width; pic.height = e.height; pic.getContext('2d').drawImage(e, 0, 0); window.e2eWas = { pic, at };
  if (t != null) l.forEach((x) => x.play()); return out;
}, [q, t]);
if (want(8)) for (const r of ['page', 'article']) {
  const v = await open(lesson + '/s2', { store: { 'campus:look': J({ r }) } }), p = v.page, q = r === 'page' ? '.les-stage' : '.les-fig.on iframe', f = p.frameLocator(q).first(), w = 'a simulation that is opened, ' + r + ': ';
  const at = (t) => lying(p, q, t), same = (a, b) => Math.abs(a.x - b.x) <= 2 && Math.abs(a.y - b.y) <= 2 && Math.abs(a.w - b.w) <= 4 && Math.abs(a.h - b.h) <= 4, now = async (sel) => { await p.waitForFunction((s) => !!document.querySelector(s), sel, { timeout: 5000 }); return at(0); };
  await p.waitForSelector(READ, { state: 'attached', timeout: 15000 }); await f.locator('figure.on .dk-open').first().waitFor({ timeout: 15000 }); await tick(p, 1500);
  const a = await at(); await f.locator('figure.on .dk-open').first().click(); const b = await now('.grows .flies');
  check(w + 'its drawing sets out from the picture that was there', b.n === 1 && b.like > LIKE, J([a, b]));
  await tick(p, 1100); const c = await at(); check(w + 'it grows, and then nothing moves and no sign of the way is left', c.w > a.w * 1.3 && !c.n && !c.on, J([a, c]));
  await p.locator('.les-shut').click(); const d = await now('.shrunk .flies'); check(w + 'closed, it sets out from there', d.n === 1 && d.like > LIKE, J([c, d]));
  await tick(p, 1100); const e = await at(); check(w + 'and stands where it stood', same(a, e) && !e.n && !e.on, J([a, e]));
  await p.keyboard.press('Shift'); await p.mouse.move(5, 5); await p.mouse.down(); await p.mouse.up(); await tick(p, 60); const l = await moving(p, '.les-page, .les-col, .les-front, .les-stage, .les-fig *'); check(w + 'and nothing of it comes again after a key and a press', !l.length, l.join());
  await f.locator('figure.on .dk-open').first().focus(); await p.keyboard.press('Enter'); await p.waitForSelector('.les-page.full');
  let g = await at(), ran = g.n || g.on; for (let i = 0; i < 40 && Math.abs(g.w - c.w) >= 2; i++) { await tick(p, 50); g = await at(); ran = ran || g.n || g.on; }      /* the drawing takes the new width in its own frame, a moment after the page */
  check(w + 'with a key it is simply there', !ran && Math.abs(g.w - c.w) < 2, J([c, g]));
  check(w + 'no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();
}
/* on a phone that lies on its side its place gets much higher and hardly wider: begun as wide as it was, many a drawing would jump by a third before it moves */
if (want(8)) for (const [part, what] of [['L3/s2', 'a globe'], ['L4/s4', 'a drawing that takes the width']]) {
  const v = await open('#/lesson/' + ch2.id + '/' + part, { width: 844, height: 390, store: { 'campus:look': J({ r: 'full' }) } }), p = v.page, q = '.les-stage', f = p.frameLocator(q).first(), w = 'opened on a phone on its side, ' + what + ': ';
  const now = async (sel) => { await p.waitForFunction((s) => !!document.querySelector(s), sel, { timeout: 5000 }); return lying(p, q, 0); };
  await p.waitForSelector(READ, { state: 'attached', timeout: 15000 }); await f.locator('figure.on .dk-open').first().waitFor({ timeout: 15000 }); await tick(p, 1500);
  await lying(p, q); await f.locator('figure.on .dk-open').first().click(); const b = await now('.grows .flies'); check(w + 'it sets out from the picture that was there', b.like > LIKE, J(b));
  await tick(p, 1100); await lying(p, q); await p.locator('.les-shut').click(); const d = await now('.shrunk .flies'); check(w + 'and goes back from the one that is there', d.like > LIKE, J(d));
  /* how far under the soft end of what rolls under the bar (the mask of .les-roll) the top of the drawing is: that is back at once, and the drawing is still larger and higher than its place */
  const under = []; for (const t of [0, 100, 200, 319]) under.push(await p.evaluate((t) => {
    const r = document.querySelector('.les-roll'), f = document.querySelector('.les-stage'), l = document.getAnimations().filter((x) => x.effect.target === r || x.effect.target === f); l.forEach((x) => { x.pause(); x.currentTime = t; });
    const c = f.contentDocument.querySelector('figure.on .sim-stage canvas').getBoundingClientRect(), o = f.getBoundingClientRect(), y = o.top + o.width / f.offsetWidth * c.top, m = /-\s*([\d.]+)px\)?$/.exec(getComputedStyle(r).maskPosition), end = document.querySelector('.les-top').getBoundingClientRect().bottom - (m ? +m[1] : 0);      /* on its way it says calc(0% - 52px) */
    l.forEach((x) => x.play()); return Math.round(y - end);
  }, t));
  check(w + 'and nothing of it is cut on its way', under.every((n) => n >= -1), J(under));
  check(w + 'no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();
}

/* 7: widths. The widths of one screen are looked at side by side */
if (want(7)) for (const hash of ['#/', '#/course/apollo', lesson, '#/practice', '#/practice/go', '#/exam/' + ch1.id, '#/settings']) {
  await Promise.all([320, 360, 390, 760, 900, 1100, 1440].map(async (width) => {
    const v = await open(hash, { width }), p = v.page;
    await tick(p, 250);
    const want = await p.locator('.ptop').count() > 0 || hash === '#/settings' ? 1 : 0;
    const shown = await p.evaluate(() => [...document.querySelectorAll('[data-fx-sound]')].filter((b) => b.offsetWidth > 0).length);
    check(width + ' ' + hash + ': nothing scrolls sideways', await sideways(p) <= 0, String(await sideways(p)));
    /* a run of questions: the button at its top; the settings: the switch; any other screen: none (it is two presses away) */
    check(width + ' ' + hash + ': ' + (want ? 'one sound switch in sight' : 'no sound button in sight'), shown === want, String(shown));
    if (want) check(width + ' ' + hash + ': and it is a finger wide', await p.evaluate(() => { const b = document.querySelector('[data-fx-sound]'); return b.offsetWidth >= 44 && b.offsetHeight >= 30; }));
    check(width + ' ' + hash + ': no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }));
}

/* 9: the depth of the photographs. A robot has no graphics card, so there the campus keeps the plain photograph; a browser of its
   own draws it in software, slowly, and only when the page is told to (campus:depth) */
if (want(9)) {
  const v = await open('#/'), p = v.page;
  await tick(p, 1400);
  check('no graphics card: the photograph stands alone', await p.locator('#bg img.on').count() === 1 && !(await p.locator('canvas.depth').count()));
  await v.ctx.close();
}
if (want(9)) {
  const gl = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const st = (p) => p.evaluate(() => window.CampusDepth.state());
  const drawn = (p) => p.waitForSelector('canvas.depth.on', { state: 'attached', timeout: 20000 }).then(() => true, () => false);
  /* at rest: nothing was drawn for a while, and no frame is on its way (a slow machine may need longer than that while for one frame) */
  const rest = async (p) => { let a = await st(p), n = 0; for (let i = 0; i < 120 && n < 4; i++) { await tick(p, 120); const b = await st(p); n = b.frames === a.frames && !b.go ? n + 1 : 0; a = b; } return n >= 4 ? a : null; };
  const deep = async (hash, o) => { const v = await open(hash, Object.assign({ width: 900, on: gl }, o)); return v; };
  {
    const v = await deep('#/', { force: true }), p = v.page;
    await p.mouse.move(450, 450);      /* in the middle: after a change on the page the browser may report the mouse again from where it stands, and that is the corner until it is moved */
    await p.waitForSelector('#bg img.on', { state: 'attached', timeout: 10000 }).catch(() => {});
    check('depth: it comes after the photograph', await p.evaluate(() => !!document.querySelector('#bg img.on') && !document.querySelector('canvas.depth')));
    const same = await drawn(p) && await p.evaluate(() => { const c = document.querySelector('canvas.depth'), i = c.previousElementSibling, a = c.getBoundingClientRect(), b = i.getBoundingClientRect(); return i.matches('#bg img.on') && [a.x - b.x, a.y - b.y, a.width - b.width, a.height - b.height].every((d) => Math.abs(d) < 1); });
    check('depth: and stands exactly on it', same);
    const a = await rest(p);
    check('depth: the camera came closer, and then nothing is drawn while nothing moves', !!a && a.z === 1 && a.x === 0 && a.y === 0, J(a));
    await p.mouse.move(860, 450); const b = await rest(p);
    check('depth: the camera goes with the mouse, and rests again', !!a && !!b && b.x > 0.8 && b.frames > a.frames, J(b));
    await p.evaluate(() => { location.hash = '#/courses'; }); await p.waitForSelector('main.walls', { timeout: 10000 }); await tick(p, 900);
    check('depth: none on a screen with no photograph', !(await p.locator('#bg img, canvas.depth').count()) && !(await st(p)).on);
    await p.evaluate(() => { location.hash = '#/'; }); await drawn(p);
    await p.evaluate(() => { location.hash = '#/practice/go'; }); await p.waitForSelector('#ask .q-t', { timeout: 10000 }); await p.waitForFunction(() => document.querySelectorAll('#bg img').length === 1, null, { timeout: 5000 }).catch(() => {}); await tick(p, 200);
    check('depth: none over a launcher, whose parts move over their photograph, and nothing goes on behind it', await p.locator('#bg .df').count() === 1 && !(await p.locator('canvas.depth').count()) && !(await st(p)).on, J(await st(p)));
    await p.evaluate(() => { location.hash = '#/'; });
    check('depth: it is there again with the photograph', await drawn(p));
    await p.evaluate(() => document.querySelector('canvas.depth').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()); await tick(p, 300);
    check('depth: a driver that stopped leaves the photograph', !(await p.locator('canvas.depth').count()) && await p.locator('#bg img.on').count() === 1);
    await p.evaluate(() => { location.hash = '#/practice/go'; }); await p.waitForSelector('#ask .q-t', { timeout: 10000 }); await p.evaluate(() => { location.hash = '#/'; });
    check('depth: and the next photograph has its depth again', await drawn(p));
    check('depth: no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  {
    const v = await deep('#/lesson/' + ch1.id + '/open', { force: true, width: 390 }), p = v.page;
    check('depth: in a topic too', await drawn(p));
    const a = await rest(p);
    await p.evaluate(() => { const r = document.querySelector('.les-roll'); r.style.scrollBehavior = 'auto'; r.scrollTop += 0.4 * r.clientHeight; }); await tick(p, 500); const b = await st(p);
    check('depth: the camera goes along with the scroll', !!a && (!b.on || b.y !== a.y || b.x !== a.x), J([a, b]));
    check('depth: no errors in a topic', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  {
    const v = await deep(bare, { force: true, width: 1200 }), p = v.page; await p.locator('.les-scene>.les-open').click();
    check('depth: a small photograph that was opened on the whole screen has it there', await p.waitForSelector('.les-zoom canvas.depth.on', { timeout: 20000 }).then(() => true, () => false));
    await p.locator('.zm-x').click(); await tick(p, 900);
    check('depth: and it goes with it', !(await p.locator('canvas.depth').count()) && !(await st(p)).on && !v.errors.length, J([await st(p), v.errors]));
    await v.ctx.close();
  }
  {
    const v = await deep('#/', { force: true, still: true }), p = v.page;
    await tick(p, 1600);
    check('reduce motion: the photograph has no depth', await p.locator('#bg img.on').count() === 1 && !(await p.locator('canvas.depth').count()));
    await v.ctx.close();
  }
  await gl.close();
}

/* 10: the way between two screens (app.js: photo(), underSky(), "the way into a topic"). light: how much of the screen a
   photograph (or the sky of "my progress", .sk-p) covers, the least of all the frames from a press until the next screen stands: 1 is a photograph at every moment, 0 a dark one.
   A page that is read (a topic, unless the learner picked the whole screen) has a quiet ground and no photograph behind it, so there its ground counts as well: it comes over the photograph (.paper), and only then the photograph goes */
const light = async (p, press, ms = 1500) => {
  await p.evaluate((ms) => {
    const seen = (e) => { let o = 1; for (let x = e; x && x.nodeType === 1; x = x.parentElement) { const s = getComputedStyle(x); if (s.display === 'none' || s.visibility === 'hidden') return 0; o *= +s.opacity; } return o; };
    const t0 = performance.now(); let low = 1, at = 0;
    window.__light = new Promise((ok) => (function f() {
      const l = 1 - [...document.querySelectorAll('#bg img,.les-bg img,.win img,.sk-p,#bg .paper,.les:not(.over)>.les-page.doc')].reduce((a, e) => a * (1 - seen(e)), 1), t = performance.now() - t0;
      if (l < low) { low = l; at = t; }
      if (t < ms) requestAnimationFrame(f); else ok({ low: +low.toFixed(2), at: Math.round(at) });
    })());
  }, ms);
  await press(); return p.evaluate(() => window.__light);
};
const goes = (p) => p.evaluate(() => document.getAnimations().filter((a) => /^fx-(open|wide|widen|fly|rise)$/.test(a.animationName) || /^(transform|clip-path)$/.test(a.transitionProperty)).map((a) => a.animationName || a.transitionProperty));
const inTopic = (p) => p.waitForSelector('.les:not(.over) ' + READ, { state: 'attached', timeout: 15000 });
const main = '.lead .btn';
const skyIn = (p) => p.waitForFunction(() => document.querySelector('.mp.lit') && document.querySelectorAll('.sky-me').length === 1 && +getComputedStyle(document.querySelector('.sky-me')).opacity === 1, null, { timeout: 8000 }).then(() => true, () => false);      /* the sky of "my progress" is all in */
if (want(10)) {
  for (const [width, read] of [[1440, 'page'], [1440, 'full'], [390, 'page'], [390, 'full']]) {
    const v = await open('#/course/apollo', { width, store: { 'campus:look': J({ r: read }) } }), p = v.page, w = width + ', ' + read + ': '; await p.waitForSelector('#bg img.on', { state: 'attached' }); await tick(p, 900);
    const a = await light(p, () => p.click(main)); await inTopic(p);
    check(w + 'into a topic: a photograph is there at every moment, or the ground of the page over it', a.low > 0.9 && await p.locator('.les-page.doc').count() === (read === 'page' ? 1 : 0), J(a));
    check(w + 'the topic is here, and nothing waits any more', await p.evaluate(() => !document.querySelector('#app').hasAttribute('aria-busy') && !document.querySelector('#app.leaving')));
    await tick(p, 700); check(w + 'the photograph of the screen before is gone behind it', await p.locator('#bg img').count() === 0);
    if (width < 760) {
      const box = () => p.evaluate(() => { const r = (q) => { const e = document.querySelector(q); if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; }; return { film: r('.k-film video'), bar: r('.les-top'), pic: r('.les-bg'), h: innerHeight }; });
      await p.evaluate((h) => { location.hash = h; }, '#/lesson/' + ch2.id + '/open'); await p.waitForSelector('[data-k="film"] .k-film video', { state: 'attached', timeout: 15000 }); await tick(p, 900);
      const f = await box();
      check(w + 'the film stands at the top, right under the bar, and the photograph fills the screen under it', !!f.film && Math.abs(f.film[0] - f.bar[1]) <= 24 && f.pic[0] > 100 && f.pic[0] < f.film[1] && f.pic[1] >= f.h - 1, J(f));
      await turnTo(p, ''); await p.keyboard.press('ArrowLeft'); await tick(p, 800);
      const g = await box(); check(w + 'where the reading begins the photograph is at the top again', await at(p) === 'film' || g.pic[0] === 0, J([await at(p), g]));
    }
    const b = await light(p, () => p.click('.les-back')); await p.waitForSelector('.course ' + main);
    check(w + 'out of a topic: a photograph is there at every moment' + (read === 'page' ? ', or comes up over the ground of the page that was read' : ''), b.low > (read === 'page' ? 0.7 : 0.9), J(b));      /* the ground goes as the photograph comes: in the middle of it three quarters are covered */
    check(w + 'no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  for (const width of [1440, 390]) {             /* into "my progress", and out of it to each of its neighbours */
    const v = await open('#/', { width }), p = v.page, w = width + ', '; await p.waitForSelector('#bg img.on', { state: 'attached' }); await tick(p, 900);
    const by = (h) => p.click((width > 760 ? '#bar a.nav-i' : '.tabbar a.tab') + '[href="' + h + '"]');
    const a = await light(p, () => by('#/me'), 2000); check(w + 'into "my progress": the photograph stays until the sky is over it', a.low > 0.9 && await skyIn(p), J(a));
    check(w + 'and then it is gone from behind the sky', await p.waitForFunction(() => !document.getElementById('bg').children.length, null, { timeout: 4000 }).then(() => true, () => false));
    const b = await light(p, () => by('#/practice')); check(w + 'from there to the practice: the sky stays until the next picture is over it', b.low > 0.9, J(b));
    await by('#/me'); await skyIn(p); await tick(p, 1300);
    const c = await light(p, () => p.click('.mp-map a[data-ch="' + ch1.id + '"]')); check(w + 'a star opens the course over the sky, with no dark moment', c.low > 0.9 && await p.evaluate(() => location.hash) === '#/course/apollo', J(c));
    check(w + 'and the wheel stands at its chapter', await p.locator('.chs .on').getAttribute('data-ch') === ch1.id);
    check(w + 'no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  for (const width of [1440, 390]) {             /* the round window of the daily practice, pressed on the home: the launcher on its pad opens out of it */
    const v = await open('#/', { width }), p = v.page, w = width + ', '; await p.waitForSelector('.day .df-p img'); await tick(p, 900);
    const from = p.evaluate(() => new Promise((ok) => {
      const a = document.querySelector('.day .df-p').getBoundingClientRect(), t = performance.now();
      (function f() {
        const m = document.querySelector('#bg img.open'), x = m && m.getAnimations().find((k) => k.animationName === 'fx-open');
        if (!x) { if (performance.now() - t < 5000) requestAnimationFrame(f); else ok(null); return; }
        x.pause(); x.currentTime = 0; const b = m.getBoundingClientRect(); x.play();
        ok([a.x + a.width / 2 - b.x - b.width / 2, a.y + a.height / 2 - b.y - b.height / 2, a.width - Math.min(b.width, b.height)].map(Math.round));
      })();
    }));
    const a = await light(p, () => p.click('.day')), far = await from;
    check(w + 'the window of the daily practice opens into its photograph, from the place where it stood', !!far && far.every((d) => Math.abs(d) <= 2), J(far));
    check(w + 'a photograph is there at every moment', a.low > 0.9 && /streak\/[wm]\//.test(await p.locator('#bg img.on').last().getAttribute('src')), J(a));
    await tick(p, 700); check(w + 'and then it simply stands there, with one layer over it', !(await goes(p)).length && await p.locator('#bg img').count() === 1 && await p.locator('#bg .df').count() === 1, J(await goes(p)));
    check(w + 'no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  for (const width of [1440, 390]) {             /* leaves() and shadeStays() in app.js: what lies in #bg right after a press, and what is left of it when the next screen stands */
    const v = await open('#/course/apollo', { width }), p = v.page, w = width + ', '; await p.waitForSelector('#bg img.on', { state: 'attached' }); await tick(p, 900);
    const to = (h) => p.evaluate(async (h) => {
      location.hash = h; await new Promise((ok) => addEventListener('hashchange', ok, { once: true })); await new Promise(requestAnimationFrame);
      const s = document.querySelector('#bg .shade'), l = s && s.querySelector('.lead'), k = document.querySelector('#bg .sky-was'), on = (e) => !!e && +getComputedStyle(e).opacity > 0.9;
      return { shade: s && on(s) ? s.className : '', words: l ? l.parentNode.className : '', sky: on(k) && !document.querySelector('#app .sky-was'), pic: on(document.querySelector('#bg img')) };
    }, h);
    const left = () => p.evaluate(() => document.querySelectorAll('#bg .shade,#bg .sky-was,#bg img:not(.on)').length + Math.max(0, document.querySelectorAll('#bg img').length - 1));
    let x = await to('#/'); check(w + 'a course leaves its shade over its photograph, with the one of its words', /\bwide\b/.test(x.shade) && x.words === 'course', J(x));
    await tick(p, 1300); check(w + 'and nothing of it is left when the home stands', await left() === 0, String(await left()));
    x = await to('#/me'); check(w + 'the home leaves its photograph under the sky that comes, with the shade of its words', x.pic && x.words === 'home', J(x));
    await skyIn(p); await tick(p, 1300); check(w + 'nothing is left of the home either', await left() === 0 && await p.locator('#bg img').count() === 0, String(await left()));
    x = await to('#/practice'); check(w + 'the sky of "my progress" goes softly, and is not cut to black', x.sky, J(x));
    await tick(p, 1300); check(w + 'and it is gone when the practice stands', await left() === 0, String(await left()));
    await to('#/course/apollo'); await tick(p, 120); await to('#/me'); await tick(p, 60); await to('#/'); await tick(p, 1500);
    check(w + 'three screens in a hurry leave nothing behind', await left() === 0 && await p.locator('#bg img.on').count() === 1, String(await left()));
    check(w + 'no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.route('**/assets/chapters/hn*', (r) => r.abort());                   /* the photograph of the next screen does not come */
    await to('#/me'); await skyIn(p); await tick(p, 1300); await to('#/course/spaceeng'); await tick(p, 1300);
    check(w + 'a photograph that does not come leaves nothing of the sky over the next screen', await left() === 0, String(await left()));
    await to('#/course/apollo'); await tick(p, 1300); await to('#/course/spaceeng'); await tick(p, 1300);
    check(w + 'nor the shade of the course before, whose photograph stays', await left() === 0 && /chapters\/ap/.test(await p.locator('#bg img.on').getAttribute('src').catch(() => '')), String(await left()));
    await v.ctx.close();
  }
  for (const width of [1440, 390]) {             /* the light mode: the window sets out with the screen it stood in (leaves() in app.js, light.css), and the words of the bar are read on the way */
    const v = await open('#/course/apollo', { width, store: { 'campus:look': J({ m: 'light' }) } }), p = v.page, w = width + ', light: '; await p.waitForSelector('#bg img.on', { state: 'attached' }); await tick(p, 900);
    /* where the window is at every frame (on a phone: how low it comes), with the ink of the bar and how much is seen of the picture */
    const way = (h) => p.evaluate(async (h) => {
      const bg = document.getElementById('bg'), at = () => Math.round(parseFloat(getComputedStyle(bg).getPropertyValue(innerWidth > 760 ? '--wx' : '--lb'))), pic = () => Math.max(0, ...[...bg.querySelectorAll('img,.sky-was')].map((e) => +getComputedStyle(e).opacity));
      const was = at(), seen = []; location.hash = h; await new Promise((ok) => addEventListener('hashchange', ok, { once: true }));
      for (const t = performance.now(); performance.now() - t < 1500;) { await new Promise(requestAnimationFrame); seen.push([performance.now() - t, at(), getComputedStyle(document.querySelector('#bar .brand')).color, pic()]); }
      const end = seen[seen.length - 1][1];
      return { was, end, there: Math.round((seen.find((x) => Math.abs(x[1] - end) <= 1) || [9999])[0]), ink: [...new Set(seen.map((x) => x[2]))], grey: seen.filter((x) => Math.abs(x[1] - end) > 60 && x[3] < .98).length };
    }, h);
    let x = await way('#/'); if (width > 760) check(w + 'from a course to the home: the window is in its place when the words are', x.was !== x.end && x.there < 760, J(x));
    if (width < 760) {
      x = await way('#/settings'); check(w + 'to the settings: the window goes up and out with its picture, and the name in the bar is dark at once', x.end === 0 && x.there < 500 && x.ink.join() === 'rgb(10, 17, 36)' && !x.grey, J(x));
      x = await way('#/'); check(w + 'and back: it comes down from there', x.was === 0 && x.end > 200 && x.there < 500 && x.ink.join() === 'rgb(255, 255, 255)', J(x));
      await way('#/me'); x = await way('#/settings'); check(w + 'and so does the sky of "my progress"', x.was > 200 && x.end === 0 && x.there < 500 && !x.grey, J(x));
    }
    check(w + 'no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  for (const width of [1440, 390]) {             /* the first press of a new learner */
    const v = await open('#/', { width, store: { 'etz7-state:solo': '' } }), p = v.page, w = width + ', a first visit: '; await p.waitForSelector('.pick .win .btn'); await tick(p, 600);
    let name = ''; const a = await light(p, async () => { await p.click('.pick .win:nth-of-type(2) .btn'); await p.waitForSelector('#bg img.widen', { state: 'attached', timeout: 3000 }).catch(() => {}); name = J(await goes(p)); });
    check(w + 'the half that was pressed widens to the whole screen', name.includes('fx-widen'), name);
    check(w + 'a photograph is there at every moment', a.low > 0.9, J(a));
    await inTopic(p); check(w + 'and the chapter opens', /^#\/lesson\/\w+\/open/.test(await p.evaluate(() => location.hash)));
    check(w + 'no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  {                                              /* nothing is on its way for whoever works from the keyboard, or asked for less motion */
    const v = await open('#/course/apollo'), p = v.page; await tick(p, 900); await p.focus(main); await p.keyboard.press('Enter'); await inTopic(p);
    check('from the keyboard a topic is simply there', !(await goes(p)).length, J(await goes(p)));
    await p.focus('.les-back'); await p.keyboard.press('Enter'); await p.waitForSelector('.course ' + main); await p.focus('#bar a.nav-i[href="#/me"]'); await p.keyboard.press('Enter'); await skyIn(p); await tick(p, 120);
    check('and nothing of the screen before stays behind it', await p.locator('#bg>*').count() === 0); await v.ctx.close();
    const c = await open('#/course/apollo', { still: true }), q = c.page; await tick(q, 900); await q.click(main); await inTopic(q);
    check('reduce motion: a topic is simply there', !(await q.evaluate(() => document.getAnimations().length))); await c.ctx.close();
  }
  {                                              /* a slow network, and one that fell. Nothing is fetched ahead (saveData), so the press waits for the chapter */
    const v = await open('#/course/apollo'), p = v.page; let how = 'slow';
    await v.ctx.addInitScript(() => Object.defineProperty(navigator, 'connection', { get: () => ({ saveData: true }) }));
    await v.ctx.route('**/lessons/apollo/' + ch2.id + '.json*', async (r) => { if (how === 'down') return r.abort(); if (how === 'slow') await new Promise((ok) => setTimeout(ok, 1800)); return r.continue(); });
    await p.reload(); await p.waitForSelector(main); await tick(p, 900);
    const a = await light(p, async () => { await p.click(main); await p.waitForSelector('.les .app-load', { timeout: 3000 }).catch(() => {}); });
    check('a chapter that is slow: its name and a word that it is loading, on the ground of its page', await p.locator('.les>.les-page.doc .app-load').count() === 1 && a.low > 0.9 && await p.getAttribute('#app', 'aria-busy') === 'true', J(a));
    await inTopic(p); check('and then it is here', await p.locator('.app-load').count() === 0 && await p.getAttribute('#app', 'aria-busy') === null);
    how = 'down'; await p.goto(BASE + '/maslul/#/course/apollo'); await p.reload(); await p.waitForSelector(main); await tick(p, 600); await p.click(main); await p.waitForSelector('[data-retry]', { timeout: 8000 }).catch(() => {});
    check('a chapter that did not come says so, with a way to ask again and a way back', await p.locator('[data-retry]').count() === 1 && await p.locator('.les-back').count() === 1 && await p.getAttribute('#app', 'aria-busy') === null);
    how = ''; await p.click('[data-retry]'); await inTopic(p); check('asked again, it is here', await p.locator('[data-retry]').count() === 0);
    await v.ctx.close();
    /* the photographs of the steps do not come: the one of the chapter stands behind them, never a broken picture on a dark screen */
    const u = await open('#/course/spaceeng'), q = u.page; await u.ctx.route('**/spaceeng/*/img/**', (r) => r.abort());
    await q.evaluate(() => { location.hash = '#/lesson/hn01/L1/s1'; }); await inTopic(q); await tick(q, 1200);
    const seen = await q.evaluate(() => [...document.querySelectorAll('.les-bg img')].map((i) => [i.getAttribute('src').replace(/\?.*/, '').split('/').pop(), i.naturalWidth > 0]));
    check('a photograph that did not come leaves the one of the chapter behind the words', seen.length === 1 && seen[0][0] === 'hn01.webp' && seen[0][1], J(seen));
    await u.ctx.close();
  }
}

/* 11: the sky of the learner. was: how large the stars of the course were when it was last seen on this device */
if (want(11)) {
  const sizes = (p) => p.evaluate(() => [...document.querySelectorAll('.sky-me')].pop() && [...[...document.querySelectorAll('.sky-me')].pop().querySelectorAll('.sk-s')].map((e) => Math.round(e.getBoundingClientRect().width)).join());
  const kept = (p) => p.evaluate(() => (JSON.parse(localStorage.getItem('campus:sky')) || { c: {} }).c.apollo || null);
  /* every name (on a narrow screen: every number) stands beside its own star, on no other one and on no star, and inside the window; so does the
     note, what a star says (on a narrow screen: the name of the constellation, and not so near a number that it reads as the name of its chapter) */
  const apart = (p) => p.evaluate(() => {
    const box = document.querySelector('.sky-me'), st = getComputedStyle(box), wide = st.position === 'fixed', v = (k) => parseFloat(st.getPropertyValue(k)) || 0, rim = wide && v('--wr'), bad = [];
    const at = [...box.querySelectorAll('.sk-s')].map((e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }), rect = (e) => e.getBoundingClientRect(), far = (r, q) => Math.hypot(Math.max(r.left - q[0], 0, q[0] - r.right), Math.max(r.top - q[1], 0, q[1] - r.bottom));
    const say = rect(document.querySelector('.mp-say')), n = [...document.querySelectorAll(wide ? '.mp-map li>*' : '.sky-me .sk-d')].map(rect), key = rect(document.querySelector(wide ? '.sk-n' : '.sk-b')), on = (r, q, x, y) => r.left < q.right - x && q.left < r.right - x && r.top < q.bottom - y && q.top < r.bottom - y;
    const out = (r) => r.left < 0 || r.top < 0 || (wide ? r.right > say.left : r.bottom > say.top) || (rim && Math.max(...[r.left, r.right].flatMap((x) => [r.top, r.bottom].map((y) => Math.hypot(x - v('--wx'), y - v('--wy'))))) > rim);
    n.forEach((r, i) => {
      if (far(r, at[i]) > 30) bad.push(i + 1 + ' far from its star'); at.forEach((q, j) => { if (far(r, q) < (j === i ? 3 : 1)) bad.push(i + 1 + ' on star ' + (j + 1)); });
      n.forEach((q, j) => { if (j > i && on(r, q, 6, 5)) bad.push(i + 1 + ' on ' + (j + 1)); });
      if (out(r)) bad.push(i + 1 + ' outside'); if (on(key, r, wide ? 0 : -14, 0)) bad.push('the note on ' + (i + 1));
    });
    if (!key.width) bad.push('no note'); else { if (out(key)) bad.push('the note outside'); at.forEach((q, i) => { if (far(key, q) < 8) bad.push('the note on star ' + (i + 1)); }); }
    return n.length ? bad : ['none'];
  });
  /* a learner who finished every chapter: a result at every star */
  const finished = () => J({ ...JSON.parse(record()), topics: Object.fromEntries(C.chapters.map((c, i) => [c.id, { lessons: Object.fromEntries(c.lessons.map((l) => [l.id, { done: ago(3) }])), test: { pass: true, score: 14 + i % 7, of: 20, at: ago(2) } }])) });
  const sky = async (width, was, o) => {
    const v = await open('#/me', { width, store: was ? { 'campus:sky': J({ acct: '', c: { apollo: was } }) } : {}, ...o }), p = v.page; await p.waitForSelector('.sky-me.on .sk-s', { state: 'attached', timeout: 8000 });
    const a = await sizes(p); await tick(p, 1900); const b = await sizes(p); await tick(p, 400);
    return Object.assign(v, { a, b, c: await sizes(p), kept: await kept(p) });
  };
  const small = C.chapters.map(() => 30);
  for (const width of [1440, 390]) {
    const w = width + ', the sky: ', v = await sky(width, small), p = v.page, big = (x) => x.split(',').map(Number);
    check(w + 'the stars of the chapters that went on since the last visit grow, and then it stands still', big(v.b)[0] > big(v.a)[0] * 1.5 && big(v.b)[1] > big(v.a)[1] && big(v.b)[2] === big(v.a)[2] && v.b === v.c, J([v.a, v.b, v.c]));
    check(w + 'what was seen is kept, so that they grow once', v.kept && v.kept[0] > v.kept[1] && v.kept[1] > 30 && v.kept[2] === 30, J(v.kept));
    check(w + 'the names stand apart, each beside its star', !(await apart(p)).length, J(await apart(p)));
    await p.evaluate(() => { location.hash = '#/settings'; }); await p.waitForSelector('.sky-me', { state: 'detached' }); await p.evaluate(() => { location.hash = '#/me'; });
    await p.waitForSelector('.sky-me.on .sk-s', { state: 'attached', timeout: 8000 }); const again = await sizes(p); await tick(p, 900);
    check(w + 'at another visit it is simply there', again === v.b && await sizes(p) === v.b, J([again, v.b]));
    /* drawn again by itself (the progress of another device arrived), on a computer that is busy just then, so that the new sky sets out late: every frame shows the same */
    const seen = await p.evaluate(async () => {
      const all = new Set(), at = () => { const m = document.querySelector('.mp'), o = (e) => (e ? +(+getComputedStyle(e).opacity).toFixed(2) : -1), r = m.querySelector('h1').getBoundingClientRect(), l = m.querySelector('.mp-map b').getBoundingClientRect(); return [Math.max(...[...document.querySelectorAll('.sky-me')].map(o)), o(m), o(m.querySelector('.mp-map')), o(m.querySelector('.mp-w')), Math.round(r.top), Math.round(l.left), Math.round(l.top)].join(); };
      new MutationObserver((l, o) => { if (document.querySelectorAll('.sky-me.on').length < 2) return; o.disconnect(); for (const t = performance.now(); performance.now() - t < 350;); }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class'] });
      const was = document.querySelector('.mp'); all.add(at()); window.dispatchEvent(new StorageEvent('storage', { key: 'campus:dig:solo' })); const fresh = was !== document.querySelector('.mp');
      for (const t = performance.now(); performance.now() - t < 1500;) { await new Promise(requestAnimationFrame); all.add(at()); } return { fresh, all: [...all] };
    });
    check(w + 'drawn again by itself, nothing is seen to move', seen.fresh && seen.all.length === 1 && await skyIn(p), J(seen));
    if (width > 760) {                           /* the window is made narrow, and wide again */
      await p.setViewportSize({ width: 820, height: 1100 }); await tick(p, 120); const n = await apart(p), list = await p.evaluate(() => { const l = [...document.querySelectorAll('.mp-map li>*')].map((e) => e.getBoundingClientRect()); return new Set(l.map((r) => Math.round(r.width))).size === 1 && l.every((r, i) => !i || r.top >= l[i - 1].bottom - 1); });
      await p.setViewportSize({ width: 1440, height: 900 }); await tick(p, 120); const m = await apart(p); check(w + 'turned: numbers and a list, and back again names beside the stars', list && !n.length && !m.length, J({ list, n, m }));
    }
    check(w + 'nothing scrolls sideways, no errors', await sideways(p) <= 0 && !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
  /* the narrowest wide screen, a low window, a large one, a very low one (there the results may be left out) and from it a phone; a learner on the way
     and one who finished; dark and light */
  for (const m of ['dark', 'light']) for (const all of [false, true]) {
    const v = await open('#/me', { store: { 'campus:look': J({ m }), ...(all ? { 'etz7-state:solo': finished() } : {}) } }), p = v.page; await skyIn(p);
    for (const [width, height] of [[1000, 740], [1295, 600], [1912, 870], [1100, 520], [390, 844]]) {
      await p.setViewportSize({ width, height }); await tick(p, 200); const bad = await apart(p), w = width + ' x ' + height + ', ' + m + (all ? ', every chapter finished' : '') + ', the sky: ';
      check(w + 'the names and the note stand apart', !bad.length, J(bad)); if (height === 520) continue;
      const results = await p.evaluate(() => [...document.querySelectorAll('.mp-map small')].filter((e) => e.offsetWidth).length), over = width > 760 ? await p.evaluate(() => document.documentElement.scrollHeight - innerHeight) : 0;
      check(w + 'every result is there, and all of it is seen without scrolling', results === (all ? C.chapters.length : 2) && over <= 0, J([results, over]));
    }
    check(m + (all ? ', every chapter finished' : '') + ', the sky: no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();
  }
  /* the same sky in the in-person system (#/sys/me), on its own record: chapter 1 whole and chapter 2 in its middle, and a course that is finished */
  const sysRecord = (all) => { const o = {}; C.chapters.forEach((c, i) => { const k = 'campus:apollo-' + c.id.slice(2) + ':', n = all ? c.lessons.length : [c.lessons.length, 2][i] || 0; if (!n) return;
    o[k + 'done'] = J(Object.fromEntries(c.lessons.slice(0, n).map((l, j) => ['t' + (j + 1), 1]))); if (all || !i) o[k + 'exam'] = J({ score: 0.75 + i % 5 / 20, best: 0.75 + i % 5 / 20, passed: true, day: 20000 }); }); return o; };
  const TRAINEE = { n: 'נועה', r: 1, c: true, t: true, k: true };
  for (const m of ['dark', 'light']) for (const all of [false, true]) {
    const v = await open('#/sys/me', { note: TRAINEE, store: { 'campus:look': J({ m }), 'campus:sky': J({ acct: '', c: { 'sys:apollo': small } }), ...sysRecord(all) } }), p = v.page, on = ', ' + m + (all ? ', every chapter finished' : '') + ', the sky of the system: ';
    await p.waitForSelector('.sky-me.on .sk-s', { state: 'attached', timeout: 8000 }); const a = await sizes(p); await skyIn(p); await tick(p, 1900); const b = await sizes(p), mine = await p.evaluate(() => JSON.parse(localStorage.getItem('campus:sky')).c), big = (x) => x.split(',').map(Number);
    check(m + (all ? ', finished' : '') + ', the sky of the system: its stars grow from what was seen last here, and are kept under a name of their own', big(b)[0] > big(a)[0] * 1.5 && mine['sys:apollo'] && mine['sys:apollo'][0] > 30 && !mine.apollo, J([a, b, mine]));
    for (const [width, height] of [[1000, 740], [1295, 600], [1912, 870], [1100, 520], [820, 1100], [390, 844], [360, 640]]) {
      await p.setViewportSize({ width, height }); await tick(p, 200); const bad = await apart(p); check(width + ' x ' + height + on + 'the names and the note stand apart', !bad.length, J(bad));
      check(width + ' x ' + height + on + 'nothing scrolls sideways', await sideways(p) <= 0); if (height === 520) continue;
      const results = await p.evaluate(() => [...document.querySelectorAll('.mp-map small')].filter((e) => e.offsetWidth).length); check(width + ' x ' + height + on + 'every result is there', results === (all ? C.chapters.length : 2), J(results));
    }
    /* the words are longer than the window: they move, and the sky with its names stays where it is */
    await p.setViewportSize({ width: 1295, height: 600 }); await tick(p, 200); const at = () => p.evaluate(() => [scrollY, ...['.sky-me .sk-s', '.mp-map li>*', '.sk-n'].map((q) => Math.round(document.querySelector(q).getBoundingClientRect().top))]), y0 = await at(); await p.evaluate(() => scrollTo(0, 1e4)); await tick(p, 120); const y1 = await at();
    check('1295 x 600' + on + 'the words scroll beside it, and it stays', y1[0] > 100 && J(y0.slice(1)) === J(y1.slice(1)) && !(await apart(p)).filter((x) => !/outside/.test(x)).length, J([y0, y1, await apart(p)]));
    check(m + (all ? ', finished' : '') + ', the sky of the system: no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();
  }
  const first = await sky(1440); check('the sky, seen for the first time: it is simply there', first.a === first.b && first.kept && first.kept[2] === 30, J([first.a, first.b])); await first.ctx.close();
  const calm = await sky(1440, small, { still: true }); check('the sky with "reduce motion": it is simply there', calm.a === calm.b && calm.b === first.b, J([calm.a, calm.b])); await calm.ctx.close();
}

/* 12: the bar of the scroll as it is on Windows. The other browsers here hide it */
if (want(12)) {
  const win = await chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'] }), v = await open('#/', { on: win }), p = v.page;
  const look = (f) => f.evaluate(() => [innerWidth - document.documentElement.clientWidth, ['#bar .brand', '#bar .av', '#bg'].map((s) => { const r = document.querySelector(s).getBoundingClientRect(); return Math.round(r.left) + '-' + Math.round(r.right); }).join(' ')]);
  /* a press in the menu, and every width the bar has from the moment the new screen is there */
  const go = (f, to, there) => f.evaluate(async ([to, there]) => {
    const seen = []; document.querySelector('#bar a[href="' + to + '"]').click();
    for (const t = performance.now(); performance.now() - t < 1100;) { await new Promise(requestAnimationFrame); if (document.querySelector(there)) seen.push(innerWidth - document.documentElement.clientWidth); }
    return [...new Set(seen)].join();
  }, [to, there]);
  await p.setViewportSize({ width: 1342, height: 620 }); await p.mouse.click(700, 300);
  const outer = await v.ctx.newPage(); await outer.setViewportSize({ width: 1342, height: 620 });
  await outer.setContent('<iframe style="position:fixed;inset:0;width:100%;height:100%;border:0" src="' + BASE + '/maslul/#/"></iframe>');
  const inner = await (await outer.waitForSelector('iframe')).contentFrame(); await inner.waitForSelector('#bar .av'); await outer.mouse.click(700, 300);
  for (const [w, f, on] of [['', p, p], ['inside a frame, where the bar stands on the left: ', inner, outer]]) {
    await on.bringToFront(); await tick(on, 500);
    const home = await look(f); await go(f, '#/settings', '#mylook'); const set = await look(f);
    check(w + 'the home fits the window, and the settings are longer than it', home[0] === 0 && set[0] > 0, J([home, set]));
    check(w + 'and nothing moves sideways between the two', home[1] === set[1], J([home, set]));
    await go(f, '#/me', '.mp'); const me = await look(f); check(w + '"my progress" fits the window too, and stands in the same place', me[0] === 0 && me[1] === home[1], J([home, me]));
    const back = await go(f, '#/', '.crs'); check(w + 'the home comes in with no bar of the scroll for a moment', back === '0', back);
  }
  check('no errors', !v.errors.length, v.errors.join(' | ')); await win.close();
}

/* 13: the way back */
if (want(13)) {
  const hashOf = (p) => p.evaluate(() => location.hash), y = (p) => p.evaluate(() => Math.round(scrollY)), here = (p, h) => p.waitForFunction((h) => location.hash === h, h, { timeout: 5000 }).then(() => true, () => false);
  /* a link of our own stands outside the screens: one that is drawn just then, a moment late on a slow computer, would take it away before it is pressed */
  const link = async (p, to) => { await p.evaluate((h) => { const a = document.createElement('a'); a.href = h; a.style.cssText = 'position:fixed;top:40%;left:40%;width:40px;height:40px;z-index:99'; a.id = 'e2eGo'; a.addEventListener('click', () => setTimeout(() => a.remove())); document.body.append(a); }, to); await p.click('#e2eGo'); return here(p, to); };
  /* every frame from the moment the screen changed, as it is painted (an observer of sizes is asked after everything else that is done for a frame): what is
     seen of its photograph and its words, where it stands, and what moves */
  const film = (p, go) => p.evaluate(async (go) => {
    const seen = [], from = location.hash, frame = () => new Promise((ok) => requestAnimationFrame(() => { const o = new ResizeObserver(() => { o.disconnect(); ok(); }); o.observe(document.documentElement); })), look = () => {
      const g = document.getElementById('bg'), m = document.getElementById('main'), op = (e) => { let o = 1; for (; e && e !== document.documentElement; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o.toFixed(2); }, first = m && (m.querySelector('h1,h2,p') || m);
      return JSON.stringify([Math.round(scrollY), [...g.children].filter((e) => e.tagName === 'IMG').map((e) => e.getAttribute('src').split('/').pop() + ' ' + op(e) + (e.complete && e.naturalWidth ? '' : ' not here')), first && op(first), ['--lb', '--wx', '--wr'].map((n) => getComputedStyle(g).getPropertyValue(n).trim()),
        document.getAnimations().filter((a) => a.playState === 'running' && a.effect.getComputedTiming().endTime !== Infinity).length, m && m.classList.contains('fx-enter')]);
    };
    const says = (v) => Object.defineProperty(PopStateEvent.prototype, 'hasUAVisualTransition', { value: v, configurable: true });      /* what the browser of a phone says after a swipe */
    const came = new Promise((ok) => addEventListener('hashchange', () => ok(), { once: true })); addEventListener('popstate', () => { window.e2eHome = !!document.querySelector('.crss'); }, { once: true });
    says(go === 'swipe'); history.back(); while (location.hash === from) await frame(); says(false);
    if (go !== 'swipe') { await came; await frame(); }      /* a button of the browser: the address changes a moment before the screens hear of it, and the screen that is left may be painted once more. After a swipe it must not be */
    for (const t = performance.now(); performance.now() - t < 1300;) { const s = look(); if (s !== seen[seen.length - 1]) seen.push(s); await frame(); }
    return seen.map((x) => JSON.parse(x));
  }, go);
  for (const m of ['dark', 'light']) {
    const v = await open('#/', { width: 390, store: { 'campus:look': J({ m }) } }), p = v.page, w = m + ', '; await p.waitForSelector('#bg img.on', { state: 'attached' }); await tick(p, 900);
    await p.click('.tabbar a.tab[href="#/me"]'); await skyIn(p); await tick(p, 900);
    const a = await film(p, 'swipe'); check(w + 'a swipe back on a phone: the screen is whole on the first frame, its photograph too, and nothing moves', a.length === 1 && a[0][1].length === 1 && / 1\.00$/.test(a[0][1][0]) && a[0][2] === '1.00' && !a[0][4] && !a[0][5], J(a));
    check(w + 'and it is drawn as soon as the browser went back, so that no frame can come between with the screen that was left', await p.evaluate(() => window.e2eHome));
    await tick(p, 200); await p.click('.tabbar a.tab[href="#/me"]'); await skyIn(p); await tick(p, 900);
    const b = await film(p, 'button'), z = b[b.length - 1]; check(w + 'by the button of the browser it comes in as after any press', b.length > 3 && b.some((x) => x[5] && x[4]) && !z[4] && / 1\.00$/.test(z[1][0]), J([b.length, b[0], z]));
    check(w + 'no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();
  }
  for (const [width, h] of [[390, 0], [1342, 620]]) {
    const v = await open('#/', { width }), p = v.page, w = width + ', '; if (h) await p.setViewportSize({ width, height: h });
    await link(p, '#/settings'); await p.waitForSelector('#mylook, .set-go'); await tick(p, 700); await p.evaluate(() => scrollTo(0, 260)); await tick(p, 120); const at = await y(p);
    await p.evaluate(() => document.querySelector('.set-go').click()); await here(p, '#/settings/look'); await tick(p, 600); check(w + 'a step forward begins at the top', at > 200 && await y(p) === 0, J([at, await y(p)]));
    const a = await film(p, 'button'); check(w + 'the button of the browser: the screen stands where it was left, from the first frame', a.every((x) => x[0] === at), J([at, a.map((x) => x[0])]));
    await tick(p, 300); await p.evaluate(() => document.querySelector('.set-go').click()); await here(p, '#/settings/look'); await tick(p, 500); const n = await p.evaluate(() => history.length);
    await p.click('a.back[href="#/settings"], a.backbtn[href="#/settings"]'); await here(p, '#/settings'); await tick(p, 500); check(w + 'and so does its own link back, which is no new step', await y(p) === at && await p.evaluate(() => history.length) === n, J([at, await y(p)]));
    await p.reload(); await p.waitForSelector('.set-go'); await tick(p, 900); check(w + 'loaded again, it stands there still', await y(p) === at, J([at, await y(p)]));
    await p.goBack(); await here(p, '#/'); await tick(p, 500); await link(p, '#/settings'); await tick(p, 500); check(w + 'and opened anew, at its top', await y(p) === 0, String(await y(p)));
    check(w + 'no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();
  }
  {
    const v = await open('#/', { width: 390 }), p = v.page, shut = async (q) => { await p.locator(q).click(); await p.waitForFunction(() => !document.querySelector('.les, .player'), null, { timeout: 5000 }); };
    await link(p, '#/course/apollo'); await p.click(main); await inTopic(p); await tick(p, 500);
    await p.evaluate((h) => { const a = document.createElement('a'); a.href = h; document.querySelector('.les').append(a); a.click(); }, '#/media/' + ch1.id + '/slides'); await p.waitForSelector('.player.md'); await tick(p, 300); await p.goBack();
    check('the slides of a chapter are a step forward: back from them stands the topic', await p.waitForSelector('.les', { timeout: 5000 }).then(() => true, () => false) && /^#\/lesson\//.test(await hashOf(p)), await hashOf(p)); await inTopic(p); await tick(p, 500);
    await p.evaluate(() => { const x = document.querySelector('.les-back'); x.click(); x.click(); }); await p.waitForFunction(() => !document.querySelector('.les'), null, { timeout: 5000 }).catch(() => {}); await tick(p, 900); check('closing pressed twice is one step', await hashOf(p) === '#/course/apollo', await hashOf(p));
    await p.click(main); await inTopic(p); await tick(p, 500); await turnTo(p, ''); await tick(p, 300);
    await shut('.les-back'); const a = await hashOf(p); await tick(p, 500); await p.goBack(); check('a topic that was closed: behind the course stands what came before it, and not the topic', a === '#/course/apollo' && await here(p, '#/'), J([a, await hashOf(p)]));
    await tick(p, 500); await link(p, lesson); await inTopic(p); await tick(p, 500); await shut('.les-back'); const b = await hashOf(p); await tick(p, 500); await p.goBack();
    check('one that was opened from another screen too: its course comes in its place', b === '#/course/apollo' && await here(p, '#/'), J([b, await hashOf(p)]));
    await tick(p, 500); await link(p, '#/exam/' + ch1.id); await p.waitForSelector('.ptop .back'); await tick(p, 500); await shut('.ptop .back').catch(() => {}); await p.waitForSelector('.les, .course'); const c = await hashOf(p); await tick(p, 500); await p.goBack();
    check('and an exam', c.replace(/\/s\d+$/, '') === '#/lesson/' + ch1.id + '/sum' && await here(p, '#/'), J([c, await hashOf(p)])); check('no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();
  }
  {      /* a photograph that fills the screen has a place of its own: a swipe (of two fingers, on the mouse pad of a Mac) closes it, and the topic is not another screen */
    const v = await open(bare), p = v.page, small = '.les-scene>.les-open'; await p.waitForSelector(READ, { state: 'attached', timeout: 15000 }); await p.locator(small).waitFor(); await tick(p, 900);
    await p.locator(small).click(); await p.waitForSelector('.les-zoom img', { state: 'attached', timeout: 5000 }); await tick(p, 700); const big = await p.locator('.les-zoom').isVisible(), at = await hashOf(p);
    const same = await p.evaluate(async () => {
      const says = (v) => Object.defineProperty(PopStateEvent.prototype, 'hasUAVisualTransition', { value: v, configurable: true }), was = document.querySelector('.les-page'), went = new Promise((ok) => addEventListener('popstate', () => ok(), { once: true }));
      says(true); history.back(); await went; says(false); await new Promise((ok) => setTimeout(ok, 500)); return was === document.querySelector('.les-page');
    });
    check('a photograph that fills the screen: a swipe back closes it, and the topic stands as it was', big && same && !(await p.locator('.les-zoom').isVisible()) && await hashOf(p) === at, J([big, same, at, await hashOf(p)])); check('no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();
  }
  {      /* the big practice exams of a digital course: two whose questions all have their answer already, wrong ones in the first and right ones in the second */
    const rec = JSON.parse(record()), big = (id) => '#/course/apollo/exam/' + id, end = '.done-s .acts a.btn', of = (p) => p.evaluate(() => history.length); rec.exams = {};
    for (const [id, a] of [['p1', 0], ['p2', 1]]) { const D = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-big/' + id + '.json'), 'utf8')); rec.exams['apollo/' + id] = { mid: { k: 0, q: Object.values(D.lists).map((l) => l[0].id), a: Object.keys(D.lists).map(() => a), t: NOW } }; }
    const v = await open('#/', { width: 390, store: { 'etz7-state:solo': J(rec) } }), p = v.page, begins = () => p.waitForSelector('#pfoot [data-act="next"]', { timeout: 5000 }), over = async (k) => { await p.click('#pfoot [data-act="next"]'); await p.waitForSelector('.done-s[data-end="' + k + '"]', { timeout: 5000 }); await tick(p, 900); };
    await link(p, '#/course/apollo'); await link(p, big('p1')); await begins(); await tick(p, 500); await p.click('.ptop .back'); const a = await here(p, '#/course/apollo'); await tick(p, 500); await p.goBack();
    check('a big exam that was closed: behind the course stands what came before it', a && await here(p, '#/'), await hashOf(p));
    await tick(p, 500); await link(p, big('p1')); await begins(); await over('again'); const to = await p.getAttribute(end, 'href'), n = await of(p); await p.click(end); await inTopic(p);
    const f = [await hashOf(p) === to, await of(p) === n + 1]; await tick(p, 500); await p.goBack(); await begins().catch(() => {});
    check('a step that explains what was missed is a step forward: back from it stands the exam, with the list of the others', /^#\/lesson\/.*\/s\d+$/.test(to) && f.every(Boolean) && await hashOf(p) === big('p1') && await p.locator('#ask .fold a.link').count() > 0, J([to, f, await hashOf(p)]));
    await tick(p, 500); await link(p, big('p2')); await begins(); await over('big'); const nx = await p.getAttribute(end, 'href'), m = await of(p); await p.evaluate((q) => document.querySelector(q).click(), end); await inTopic(p);
    check('what comes after one that was passed stands in its place', /^#\/lesson\//.test(nx) && await hashOf(p) === nx && await of(p) === m, J([nx, await hashOf(p), m, await of(p)])); check('no errors', !v.errors.length, v.errors.join(' | ')); await v.ctx.close();
  }
  {
    const v = await open('#/course/apollo'), p = v.page; await p.focus(main); await p.keyboard.press('Enter'); await inTopic(p); await tick(p, 900); await p.mouse.move(5, 5); await p.mouse.down(); await p.mouse.up(); await tick(p, 60);
    const l = await moving(p, '.les, .les *, #bg, #bg *'); check('a topic that was opened with the keyboard: nothing of it begins to move at the first press after that', !l.length, l.join()); await v.ctx.close();
  }
}

await browser.close();
server.close();
if (fail) { console.log(`\nנכשל: ${fail} בדיקות נכשלו, ${pass} עברו`); process.exit(1); }
console.log(`עבר: צלילים ואפקטים, ${pass} בדיקות עברו`);
