/* The sounds and the visual effects of the site (maslul/fx.js, fx.css), in a real browser on the built site.
     node tools/e2e_fx.mjs        after: bash tools/build_web.sh
   The script serves dist/ itself; the sign-in library is replaced by a stand-in, as in tools/e2e_maslul.mjs.
   What it checks:
     1. the sound switch: a row of the settings screen (the gear beside the user button) and a button at the top of a
        focused screen (a lesson, a practice session); off is kept on the device, and nothing sounds while it is off
     2. presses: a row of the navigation and a button tick; nothing sounds before the first press
     3. answers in a topic: a right answer chimes and throws stars, a wrong one sounds low, "show me" stays neutral
     4. a topic finished: the phrase of the end and the rain of stars; not passed: calm notes, no rain
     5. the daily practice done: the flame; a practice exam passed: the fanfare
     6. "reduce motion": the same sounds, no stars, no rain, nothing animated
     7. every width: no errors, nothing scrolls sideways, the switch never pushes a bar wider than the screen; a regular
        screen has no sound button of its own, the settings screen has the one switch
     8. the small motions: an entrance only for a move by hand (not on the keyboard, not on load), a bar and a streak only
        when they grew, windows and panels that open, close for real and do not open twice, none of it with "reduce motion" */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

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

let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail ? '   ' + detail : '')); } }
const norm = (t) => String(t || '').replace(/\s+/g, ' ').trim();
const J = JSON.stringify;

const C = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo.json'), 'utf8'));
const CARDS = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-cards.json'), 'utf8')).cards;
const ch1 = C.chapters[0], ch2 = C.chapters[1];
const PK1 = JSON.parse(await readFile(join(ROOT, 'hub/packs/apollo/' + ch1.id + '.json'), 'utf8'));
const PK2 = JSON.parse(await readFile(join(ROOT, 'hub/packs/apollo/' + ch2.id + '.json'), 'utf8'));
const NOW = Date.now(), DAY = 864e5;
const ago = (d) => new Date(NOW - d * DAY).toISOString();
/* chapter 1 learnt (its exam not taken), chapter 2: two topics done; four questions of chapter 1 wait in the practice */
function record() {
  const topics = { [ch1.id]: { lessons: {} }, [ch2.id]: { lessons: {} } };
  ch1.lessons.forEach((l, i) => { topics[ch1.id].lessons[l.id] = { done: ago(5 - i * 0.5), test: { pass: true, score: 7, of: 8 } }; });
  ch2.lessons.slice(0, 2).forEach((l, i) => { topics[ch2.id].lessons[l.id] = { done: ago(2 - i) }; });
  const cards = {};
  CARDS.filter((c) => c.ch === ch1.id).slice(0, 4).forEach((c) => { cards[c.id] = { due: NOW - 36e5, topic: ch1.id, seeded: NOW - 2 * DAY }; });
  const days = {}; days[ago(1).slice(0, 10)] = 2;
  return J({ v: 1, started: ago(6), course: 'apollo', cur: {}, topic: ch2.id, topics, cards, evidence: [], days, sims: [], prefs: {}, saved: ago(0.1) });
}
function standIn(note) {
  window.CampusAuth = { wanted: () => true, session: () => Promise.resolve({ access_token: 'test' }), hint: () => note, me: () => Promise.resolve(null),
    signOut() {}, door: () => Promise.resolve(true), rpc: () => Promise.resolve(null) };
}
const browser = await chromium.launch();
async function open(hash, { width = 1440, still = false, store = {} } = {}) {
  const phone = width <= 760;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, colorScheme: 'dark',
    reducedMotion: still ? 'reduce' : 'no-preference', locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript((st) => {
    if (sessionStorage.getItem('e2e-seeded')) return;
    sessionStorage.setItem('e2e-seeded', '1');
    for (const k of Object.keys(st)) localStorage.setItem(k, st[k]);
  }, Object.assign({ 'etz7-state:solo': record() }, store));
  await ctx.addInitScript(standIn, { n: 'דנה', r: 1 });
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
const sideways = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const stars = (page) => page.locator('#fx-layer .fx-p').count();
const rain = (page) => page.locator('#fx-layer canvas.fx-rain').count();
async function answerIn(box, pool, how) {
  const t = norm(await box.locator('.q-t').innerText()), q = pool.find((x) => norm(x.q) === t);
  if (!q) return null;
  if (how === 'reveal') await box.locator('[data-cka="reveal"]').click();
  else if (q.type === 'num') { await box.locator('.numin input').fill(how === 'right' ? String(q.answer) : '987654'); await box.locator('[data-cka="check"]').click(); }
  else await box.locator('.opt[data-opt="' + (how === 'right' ? q.ok : (q.ok + 1) % q.options.length) + '"]').click();
  return q;
}
const L3 = ch2.lessons[2], P3 = PK2.lessons.find((l) => l.id === L3.id);
const forms = (P3.test && P3.test.forms) || [], allQ = forms.flat().concat(PK2.sections.map((s) => s.check).filter(Boolean));
const lesson = '#/lesson/' + ch2.id + '/L3';
/* the short quiz at the end of a topic, in either of its forms: every question on the screen and checked at once, or one
   question at a time (#bqQ) with all the answers shown together at the end */
async function topicQuiz(page, how) {
  await page.waitForSelector('#bqBody .bq-q', { timeout: 10000 });
  if (await page.locator('#bqQ').count()) {
    for (let k = 0; k < 40 && await page.locator('#bqQ').count(); k++) {
      const box = page.locator('#bqQ'), t = norm(await box.locator('.q-t').innerText()), q = allQ.find((x) => norm(x.q) === t);
      if (q.type === 'num') await box.locator('.numin input').fill(how === 'right' ? String(q.answer) : '987654');
      else await box.locator('.opt[data-opt="' + (how === 'right' ? q.ok : (q.ok + 1) % q.options.length) + '"]').click();
      await page.click('#bqQ [data-bqa="next"]');
    }
    return;
  }
  const n = await page.locator('#bqBody .bq-q').count();
  for (let k = 0; k < n; k++) { await answerIn(page.locator('#bqBody .bq-q').nth(k), allQ, how); await tick(page, 30); }
}

/* 1 + 2: the switch and the presses, on a wide screen */
{
  const v = await open('#/'), p = v.page;
  check('motion allowed: the page is marked for effects', await p.evaluate(() => document.documentElement.classList.contains('fx-on')));
  check('nothing sounds before the first press', J(await log(p)) === '[]');
  check('a regular screen has no sound button of its own: the gear beside the user button opens the settings', await p.locator('#sideNav .fx-snd, .cbar .fx-snd, [data-fx-sound]').count() === 0 && await p.locator('#sideNav a.uset').getAttribute('href') === '#/settings');
  await p.click('#sideNav a.nav-i[href="#/practice"]'); await tick(p);
  check('a row of the navigation ticks', J(await log(p)) === J(['nav']), J(await log(p)));
  await p.click('#sideNav a.uset'); await p.waitForSelector('#main .sw[data-fx-sound]'); await tick(p);
  const sw = p.locator('#main .sw[data-fx-sound]');
  check('the settings screen holds the switch, once, and it says that sounds are on', await p.locator('[data-fx-sound]').count() === 1 && await sw.getAttribute('aria-pressed') === 'true' && /צלילים: פועלים/.test(await sw.getAttribute('aria-label')), await sw.getAttribute('aria-label'));
  check('the gear ticks as a row of the navigation does', J(await log(p)) === J(['nav', 'nav']), J(await log(p)));
  await clear(p);
  await sw.click(); await tick(p);
  check('off: kept on the device, the switch says so, and the press itself is silent', await p.evaluate(() => localStorage.getItem('maslul:sound')) === '0' && await sw.getAttribute('aria-pressed') === 'false' && /צלילים: כבויים/.test(await sw.getAttribute('aria-label')) && J(await log(p)) === '[]', J(await log(p)));
  await p.click('#sideNav a.nav-i[href="#/practice"]'); await tick(p);
  check('off: nothing sounds', J(await log(p)) === '[]');
  await p.click('.stk-now .btn'); await p.waitForSelector('.ptop .fx-snd');
  await p.reload(); await p.waitForSelector('.ptop .fx-snd');
  check('off is remembered after a reload: the button at the top of a practice session says so', await p.locator('.ptop .fx-snd').count() === 1 && await p.locator('.ptop .fx-snd').getAttribute('aria-pressed') === 'false' && await p.evaluate(() => window.CampusFx.sound()) === false);
  await p.click('.ptop .fx-snd'); await tick(p);
  check('on again: it answers with its own sound', J(await log(p)) === J(['on']) && await p.evaluate(() => localStorage.getItem('maslul:sound')) === '1', J(await log(p)));
  check('the close button of a lesson is still the one round button at its top', await p.locator('.ptop .iconbtn').count() === 1);
  check('no errors', !v.errors.length, v.errors.join(' | '));
  await v.ctx.close();
}

/* 3 + 4: answers in a topic (the checks inside the reading), and the end of the topic (its short quiz) */
if (forms.length) {
  const v = await open(lesson), p = v.page;
  await p.waitForSelector('#bqBody .bq-q', { timeout: 10000 });
  const cks = p.locator('.ck[data-ckq]:not(.guess)'), nck = await cks.count(), gss = p.locator('.ck.guess');
  check('the topic has checks inside its reading', nck >= 1, String(nck));
  if (nck >= 1) {
    await cks.nth(0).scrollIntoViewIfNeeded();
    await answerIn(cks.nth(0), allQ, 'right'); await tick(p, 60);
    check('a right answer chimes, and only that (not the tick of the press too)', J(await log(p)) === J(['right']), J(await log(p)));
    check('a right answer throws stars', await stars(p) > 0);
    await p.waitForTimeout(1100);
    check('the stars are gone a moment later', await stars(p) === 0);
  }
  if (nck >= 2) {
    await clear(p);
    await cks.nth(1).scrollIntoViewIfNeeded();
    await answerIn(cks.nth(1), allQ, 'wrong'); await tick(p, 60);
    check('a wrong answer sounds low, with no stars', J(await log(p)) === J(['wrong']) && await stars(p) === 0, J(await log(p)));
  }
  if (nck >= 3) {
    await clear(p);
    await cks.nth(2).scrollIntoViewIfNeeded();
    await answerIn(cks.nth(2), allQ, 'reveal'); await tick(p, 60);
    check('"show me" stays neutral', J(await log(p)) === J(['reveal']), J(await log(p)));
  }
  /* a guess before a simulation is no test: pressing an answer ticks like any choice, right or wrong, with no stars */
  check('the topic has a guess before a simulation', await gss.count() >= 1);
  if (await gss.count()) {
    await clear(p);
    await gss.first().scrollIntoViewIfNeeded();
    await gss.first().locator('.opt').first().click(); await tick(p, 60);
    check('a guess only ticks: no chime, no low sound, no stars', J(await log(p)) === J(['pick']) && await stars(p) === 0 && await gss.first().locator('.gfb').count() === 1, J(await log(p)));
  }
  await clear(p);
  await topicQuiz(p, 'wrong');
  await p.waitForSelector('#bqR.no'); await p.waitForTimeout(700);
  const l = await log(p);
  check('the topic was not passed: calm notes at the end, once, and no rain of stars', l[l.length - 1] === 'again' && l.filter((x) => x === 'again').length === 1 && await rain(p) === 0, J(l));
  await p.locator('#bqR [data-again]').first().click();
  await clear(p);
  await topicQuiz(p, 'right');
  await p.waitForSelector('#bqR.ok'); await p.waitForTimeout(700);
  const l2 = await log(p);
  check('the topic is finished: the phrase of the end, once', l2[l2.length - 1] === 'done' && l2.filter((x) => x === 'done').length === 1, J(l2));
  check('the topic is finished: a rain of stars over the screen, which takes no press', await rain(p) === 1 && await p.evaluate(() => getComputedStyle(document.getElementById('fx-layer')).pointerEvents) === 'none');
  await p.waitForTimeout(1900);
  check('the rain ends by itself', await rain(p) === 0);
  check('nothing scrolls sideways, no errors', await sideways(p) <= 0 && !v.errors.length, v.errors.join(' | '));
  await v.ctx.close();
}

/* 5: the daily practice (the flame) and a practice exam passed (the fanfare) */
{
  const v = await open('#/practice/go'), p = v.page;
  await p.waitForSelector('.quizq', { timeout: 10000 });
  const n = await p.locator('.steps i').count();
  for (let k = 0; k < n; k++) {
    const t = norm(await p.locator('.quizq .q-t').innerText()), q = CARDS.find((c) => norm(c.q) === t);
    await p.locator('.opt[data-opt="' + q.ok + '"]').click();
    await p.locator('#pfoot [data-act="next"]').click();
    if (k < n - 1) await p.waitForFunction((x) => document.querySelector('.ptop .left').textContent.indexOf((x + 2) + ' ') === 0, k);
  }
  await p.waitForSelector('.done-s .big-flame'); await p.waitForTimeout(800);
  const l = await log(p);
  check('the daily practice is done: the flame sounds', l.includes('streak') && l.filter((x) => x === 'right').length === n, J(l));
  check('the flame throws its sparks, without a rain', await rain(p) === 0);
  await clear(p);
  await p.goto(BASE + '/maslul/#/'); await p.waitForSelector('#sideNav');
  await p.goto(BASE + '/maslul/#/practice'); await p.waitForSelector('.stk-now'); await tick(p, 200);
  check('the streak screen with its flame, only opened: silent', !(await log(p)).includes('streak') && await p.locator('.stk-c .big-flame').count() === 1, J(await log(p)));
  await v.ctx.close();

  const pool = PK1.test.filter((q) => q.type === 'mcq' || q.type === 'num');
  const e = await open('#/exam/' + ch1.id), x = e.page;
  await x.waitForSelector('#pfoot [data-act="next"]'); await x.click('#pfoot [data-act="next"]');
  for (let k = 0; k < pool.length; k++) {
    await x.waitForFunction((y) => (document.querySelector('.quizq .kick') || {}).textContent.indexOf('שאלה ' + (y + 1) + ' ') === 0, k);
    const t = norm(await x.locator('.quizq .q-t').innerText()), q = pool.find((c) => norm(c.q) === t);
    if (q.type === 'num') await x.locator('.numin input').fill(String(q.answer)); else await x.locator('.opt[data-opt="' + q.ok + '"]').click();
    await x.click('#pfoot [data-act="check"]');
    await x.click('#pfoot [data-act="next"]');
  }
  await x.waitForSelector('.done-s .done-ic.ok'); await x.waitForTimeout(800);
  const le = await log(x);
  check('a practice exam passed: the fanfare, and stars from both sides', le[le.length - 1] === 'big' && await rain(x) === 1, J(le.slice(-4)));
  check('the exam: no errors', !e.errors.length, e.errors.join(' | '));
  await e.ctx.close();
}

/* 6: "reduce motion" */
if (forms.length) {
  const v = await open(lesson, { still: true }), p = v.page;
  check('reduce motion: the page is not marked for effects', !(await p.evaluate(() => document.documentElement.classList.contains('fx-on'))));
  await topicQuiz(p, 'right');
  await p.waitForSelector('#bqR.ok'); await p.waitForTimeout(700);
  const l = await log(p);
  check('reduce motion: the sounds stay', l[l.length - 1] === 'done', J(l));
  check('reduce motion: no stars, no rain, nothing animated', await stars(p) === 0 && await rain(p) === 0 && await p.evaluate(() => getComputedStyle(document.querySelector('#bqR .done-ic')).animationName) === 'none');
  await v.ctx.close();
}

/* 8: the small motions (fx.css, the top of the file): what moves, which way, and what must stay still */
const moving = (p, sel) => p.evaluate((q) => document.getAnimations().filter((a) => a.effect.target.matches(q)).map((a) => a.animationName || a.transitionProperty || 'waapi'), sel);
{
  const v = await open('#/'), p = v.page;
  check('a screen that opens with the page itself does not animate', !(await moving(p, '#main > *')).length);
  await p.click('#sideNav a.nav-i[href="#/practice"]'); await p.waitForSelector('#main.stk');      /* the click returns before the new screen is drawn */
  check('a screen the learner moved to rises into place', (await moving(p, '#main > *')).includes('fx-rise'));
  await tick(p, 700);
  check('the entrance ends and leaves nothing behind', !(await moving(p, '#main > *')).length && await p.locator('.fx-enter').count() === 0);
  await p.focus('#sideNav a.nav-i[href="#/"]'); await p.keyboard.press('Enter'); await p.waitForSelector('.cc'); await tick(p, 30);
  check('a move made on the keyboard does not animate', !(await moving(p, '#main > *')).length);
  const bar = (w) => p.evaluate((x) => { document.querySelector('.cc .meter').innerHTML = '<i style="width:' + x + '%"></i>'; }, w);
  await bar(40); await tick(p, 900); await bar(40); await tick(p, 30);
  check('a bar drawn again with the same value stands still', !(await moving(p, '.meter i')).length);
  await bar(70); await tick(p, 30);
  check('a bar that grew shows the part that was added', (await moving(p, '.meter i')).includes('waapi'));
  await p.evaluate(() => { const c = document.querySelector('.cbar .streak'), n = c.cloneNode(true); n.innerHTML = n.innerHTML.replace(/(<\/svg>)(\d+)/, (m, a, d) => a + (+d + 1)); c.replaceWith(n); }); await tick(p, 30);
  check('the flame of the streak breathes when a day was added', (await moving(p, '.cbar .streak .ic')).includes('fx-flame'));
  await p.locator('.rk-fab-b').click({ force: true });
  check('a small window opens softly', (await moving(p, '.rk-fab-n')).includes('opacity'));
  await tick(p, 300); await p.locator('.rk-fab-b').click({ force: true }); await tick(p, 300);
  check('and is really gone after it closed', await p.evaluate(() => getComputedStyle(document.querySelector('.rk-fab-n')).display) === 'none');
  check('no errors', !v.errors.length, v.errors.join(' | '));
  await v.ctx.close();
}
{
  const v = await open(lesson, { width: 390 }), p = v.page;
  await p.waitForSelector('#bqQ, #bqBody .bq-q');
  await p.locator('[data-toc-toggle]').first().click();
  check('phone: the contents of the chapter slide in from the side', (await moving(p, '.toc')).includes('transform'));
  await tick(p, 500);
  check('phone: the open panel covers nothing outside the screen', await sideways(p) <= 0);
  await p.evaluate(() => { const t = document.querySelector('.toc'), n = t.cloneNode(true); t.replaceWith(n); }); await tick(p, 30);
  check('a panel that is drawn again while open does not slide in a second time', !(await moving(p, '.toc')).length);
  await p.keyboard.press('Escape'); await tick(p, 400);
  check('phone: a closed panel is gone', await p.evaluate(() => getComputedStyle(document.querySelector('.toc')).display) === 'none');
  if (await p.locator('#bqQ').count()) {
    const box = p.locator('#bqQ');
    if (await box.locator('.opt').count()) await box.locator('.opt').first().click(); else await box.locator('.numin input').fill('5');
    await p.click('#bqQ [data-bqa="next"]');
    check('the next question comes from the side the reading goes to', await box.locator('.q.fx-next').count() === 1);
    await p.click('#bqQ [data-bqa="back"]');
    check('and the one before it from the other side', await box.locator('.q.fx-prev').count() === 1);
  }
  check('no errors', !v.errors.length, v.errors.join(' | '));
  await v.ctx.close();
}
{
  const v = await open('#/', { still: true }), p = v.page;
  await p.click('#sideNav a.nav-i[href="#/practice"]');
  check('reduce motion: a screen simply changes', !(await moving(p, '#main, #main *')).length);
  await p.locator('.rk-fab-b').click({ force: true });
  check('reduce motion: a window simply opens', !(await moving(p, '.rk-fab-n')).length);
  await v.ctx.close();
}

/* 7: widths */
for (const width of [320, 360, 390, 760, 900, 1100, 1440]) {
  for (const hash of ['#/', '#/course/apollo', lesson, '#/practice', '#/practice/go', '#/settings']) {
    const v = await open(hash, { width }), p = v.page;
    await tick(p, 250);
    const inPlayer = await p.locator('.ptop').count() > 0, set = hash === '#/settings';
    const shown = await p.evaluate(() => [...document.querySelectorAll('[data-fx-sound]')].filter((b) => b.offsetWidth > 0).length);
    check(width + ' ' + hash + ': nothing scrolls sideways', await sideways(p) <= 0, String(await sideways(p)));
    /* a focused screen: the button at its top; the settings: the switch; any other screen: none (the gear is one press away) */
    check(width + ' ' + hash + ': ' + (inPlayer || set ? 'one sound switch in sight' : 'no sound button on a regular screen'), shown === (inPlayer || set ? 1 : 0), String(shown));
    if (set) check(width + ' ' + hash + ': the switch is a finger wide, and the gear that opens the screen is in sight', await p.evaluate(() => { const b = document.querySelector('#main .sw'); return !!b && b.offsetWidth >= 44 && b.offsetHeight >= 30; }) &&
      await p.evaluate(() => [...document.querySelectorAll('a.uset')].filter((a) => a.offsetWidth > 0).length) === 1);
    check(width + ' ' + hash + ': no errors', !v.errors.length, v.errors.join(' | '));
    await v.ctx.close();
  }
}

await browser.close();
server.close();
if (fail) { console.log(`\nנכשל: ${fail} בדיקות נכשלו, ${pass} עברו`); process.exit(1); }
console.log(`עבר: צלילים ואפקטים, ${pass} בדיקות עברו`);
