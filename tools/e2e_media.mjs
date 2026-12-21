#!/usr/bin/env node
/* End-to-end check of the chapter media (podcast, slide deck, notebook link) in a real browser, against a LOCAL database
   and a LOCAL stand-in for the file store (never the cloud):
     - the admin's upload screen /admin/media.html: who gets in, the production sheet, uploading a podcast and marking
       its topics, turning a PDF into slide images, the notebook link, replacing and deleting;
     - the chapter in the campus (the hub): the player with topic markers, the slides viewer, the notice before the
       notebook opens at Google;
     - the same in the new screens "המסלול" (/maslul/): the outputs under the lessons of a chapter, and the podcast, the
       deck and the notebook notice each on its own screen (night and day, desktop and phone);
     - who gets a file: an active account yes, an account that is not active yet and a visitor no.

   Needs, all local (the same rig as tools/e2e_accounts.mjs):
     - a fresh database with the migrations + one admin invite ('yahli@example.com')
     - node tools/dev_backend.mjs --port 8788          (the stand-in for Supabase, including its file store)
     - tools/build_web.sh && node tools/dev_server.mjs dist --port 8787
     - Playwright (not a dependency of this repo; any global install works)
   Run:  node tools/e2e_media.mjs [--shots <dir>]
   The sound file is a sample that is already in the repo; the slide deck is made here. Every name is made up. */
import { createRequire } from 'node:module';
import { mkdirSync, existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const WEB = 'http://127.0.0.1:8787', BE = 'http://127.0.0.1:8788', SB = 'https://nnwacphiiwauzytzhsgw.supabase.co';
const TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const si = process.argv.indexOf('--shots'), SHOTS = si > 0 ? process.argv[si + 1] : '/tmp/e2e-media-shots';
mkdirSync(SHOTS, { recursive: true });
const SOUND = fileURLToPath(new URL('../hub/media/se0/podcast-L1.m4a', import.meta.url));      // 9:19, 4.6MB
const NOTEBOOK = 'https://notebooklm.google.com/notebook/00000000-e2e0-4000-8000-000000000001';

let pass = 0; const fails = [], problems = [];
function ok(cond, label) { if (cond) pass++; else { fails.push(label); console.log('  ✗ ' + label); } }
const post = (path, body, headers = {}) => fetch(BE + path, { method: 'POST', headers, body: JSON.stringify(body) }).then((r) => r.json());
const session = (email, name) => post('/dev/session', { email, name });
const call = (s, fn, args = {}) => post('/rest/v1/rpc/' + fn, args, { authorization: 'Bearer ' + s.access_token, 'content-profile': 'campus' });
const rpc = async (s, fn, args = {}) => { const r = await call(s, fn, args); if (r && r.code && r.message) throw new Error(fn + ': ' + r.message); return r; };
const sign = (s, paths) => fetch(BE + '/storage/v1/object/sign/course-media', { method: 'POST', headers: s ? { authorization: 'Bearer ' + s.access_token, 'content-type': 'application/json' } : { 'content-type': 'application/json' }, body: JSON.stringify({ expiresIn: 600, paths }) })
  .then(async (r) => ({ status: r.status, body: await r.json().catch(() => null) }));

/* Every call to the Supabase address goes to the local stand-in, with the file bodies and the byte ranges kept whole
   (a sound file is asked for in parts). */
async function forward(route, calls) {
  const req = route.request(), u = new URL(req.url()), headers = {};
  calls.push(req.method() + ' ' + u.pathname);
  for (const k of ['authorization', 'apikey', 'content-profile', 'accept-profile', 'prefer', 'content-type', 'x-upsert', 'cache-control', 'range']) { const v = await req.headerValue(k); if (v) headers[k] = v; }
  const r = await fetch(BE + u.pathname + u.search, { method: req.method(), headers, body: ['GET', 'HEAD', 'OPTIONS'].includes(req.method()) ? undefined : req.postDataBuffer() });
  const out = { 'content-type': r.headers.get('content-type') || 'application/json', 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*', 'access-control-expose-headers': '*' };
  for (const k of ['content-range', 'accept-ranges', 'cache-control']) { const v = r.headers.get(k); if (v) out[k] = v; }
  await route.fulfill({ status: r.status, headers: out, body: Buffer.from(await r.arrayBuffer()) });
}
async function open(browser, o = {}) {
  const width = o.width || (o.phone ? 390 : 1280), calls = [];
  const context = await browser.newContext({ viewport: { width, height: o.phone ? 844 : 900 }, deviceScaleFactor: 2, locale: 'he-IL', timezoneId: 'Asia/Jerusalem', isMobile: !!o.phone, hasTouch: !!o.phone });
  await context.route(SB + '/**', (route) => forward(route, calls));
  if (o.session) await context.addInitScript(([k, v]) => { try { if (!localStorage.getItem(k)) localStorage.setItem(k, v); } catch (e) { /* ignore */ } }, [TOKEN_KEY, JSON.stringify(o.session)]);
  if (o.light || o.dark) await context.addInitScript((t) => { try { localStorage.setItem('campus:theme', t); } catch (e) { /* ignore */ } }, o.light ? 'light' : 'dark');
  /* o.ui is no longer used: there is one site (the new screens at /), and the previous campus lives at /old/, with no switch between them */
  const page = await context.newPage();
  page.on('pageerror', (e) => problems.push((o.name || 'page') + ' error: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) problems.push((o.name || 'page') + ' console: ' + m.text().slice(0, 200)); });
  return { context, page, calls };
}
const shot = async (page, name, full = false) => {
  if (full) { await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(350); }
  return page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: full });
};
async function fits(page, label) {
  const d = await page.evaluate(() => ({ w: document.documentElement.scrollWidth, v: window.innerWidth }));
  ok(d.w <= d.v + 1, `${label}: no sideways scrolling (${d.w} > ${d.v})`);
}
/* a three-page slide deck, made by the browser itself */
async function makeDeck(browser) {
  const p = await browser.newPage();
  await p.setContent(`<html lang="he" dir="rtl"><style>@page{size:1280px 720px;margin:0}body{margin:0;font-family:sans-serif}
    section{width:1280px;height:720px;display:grid;place-items:center;font-size:72px;page-break-after:always;color:#fff}
    </style><section style="background:#1b2a4a">שקף בדיקה 1</section><section style="background:#7a4a00">שקף בדיקה 2</section><section style="background:#197442">שקף בדיקה 3</section></html>`);
  const buffer = await p.pdf({ width: '1280px', height: '720px', printBackground: true });
  await p.close();
  return { name: 'apollo-01-slides.pdf', mimeType: 'application/pdf', buffer };
}
/* the previous campus (the hub, at its own address /old/): into the Apollo course and to the sheet of one chapter */
async function chapterSheet(page, pack) {
  await page.goto(WEB + '/old/');
  await page.getByText('לקורסים שלי').first().click();
  await page.getByText('המסלול', { exact: true }).first().click();
  await page.locator(`[data-topic="${pack}"]:visible`).first().click();
  await page.locator(`[data-cm-rows="${pack}"]`).waitFor();
}
const card = (page, kind) => page.locator(`#ed-apollo-01 [data-kind="${kind}"]`);
const toast = (page, re) => page.locator('#toast', { hasText: re }).waitFor();

if (!existsSync(SOUND)) { console.log('missing sample sound file: ' + SOUND); process.exit(1); }
const browser = await chromium.launch();
try {
  console.log('0. seeding (made-up people)');
  const S = {};
  S.admin = await session('yahli@example.com', 'יהלי גולן');
  await rpc(S.admin, 'register', { p_full_name: 'יהלי גולן', p_phone: '0500000001', p_org: {}, p_accept: true });
  S.dana = await session('dana@example.com', 'דנה לוי');
  await rpc(S.dana, 'register', { p_full_name: 'דנה לוי', p_phone: '0500000002', p_org: {}, p_accept: true });
  S.pending = await session('new@example.com', 'אורי נחום');                       // signed in with Google, never registered
  const deck = await makeDeck(browser);
  /* given as bytes, not as a path: only then the test's stand-in for Supabase can see the body of the upload */
  const sound = { name: 'apollo-01-podcast.m4a', mimeType: 'audio/mp4', buffer: readFileSync(SOUND) };

  /* ============ 1. who gets into the upload screen ============ */
  console.log('1. the upload screen: who gets in');
  const V = await open(browser, { name: 'visitor' });
  await V.page.goto(WEB + '/admin/media.html');
  await V.page.getByRole('button', { name: /כניסה עם Google/ }).waitFor();
  ok(await V.page.locator('#app').isHidden(), 'visitor: the screen stays closed, only the sign-in card shows');
  ok(!V.calls.some((c) => /storage|course_media/.test(c)), 'visitor: nothing is asked from the file store or the media list');
  await V.context.close();

  const T0 = await open(browser, { name: 'trainee on admin', session: S.dana });
  await T0.page.goto(WEB + '/admin/media.html');
  await T0.page.getByRole('heading', { name: 'אין הרשאה' }).waitFor();
  ok(await T0.page.locator('#app').isHidden(), 'trainee: "אין הרשאה", the screen stays closed');
  await T0.context.close();
  const refused = await call(S.dana, 'admin_set_course_media', { p_course: 'apollo', p_chapter: 'apollo-01', p_kind: 'notebook', p_data: { url: NOTEBOOK } });
  ok(refused && refused.code === '42501', 'trainee: saving an output is refused by the database itself');

  /* ============ 2. the admin: production sheet, podcast, topics, slides, notebook ============ */
  console.log('2. admin: production sheet and uploads for chapter 1');
  const A = await open(browser, { name: 'admin', session: S.admin }), pa = A.page;
  await pa.goto(WEB + '/admin/media.html');
  await pa.locator('#list .m-ch').first().waitFor();
  ok((await pa.locator('#list .m-ch').count()) === 13, 'admin: all 13 chapters are listed');
  ok((await pa.locator('#list .chip.ok').count()) === 0, 'admin: nothing is marked as uploaded at the start');
  ok(await pa.locator('#notice').isHidden(), 'admin: no "not installed" notice when the backend has the feature');
  await shot(pa, 'admin-01-list');
  await pa.locator('#ch-apollo-01 .m-ch-h button').click();
  await pa.locator('#ed-apollo-01').waitFor();
  ok(pa.url().endsWith('#apollo-01'), 'admin: the open chapter is in the address, so the link can be sent');
  const sheet = pa.locator('#ed-apollo-01 .m-sheet');
  ok(await sheet.evaluate((d) => d.open), 'production sheet: open for a chapter that has nothing yet');
  const sheetText = await sheet.innerText();
  ok(/אפולו-פרק-01-מכניקה-מסלולית\.md/.test(sheetText), 'production sheet: names the source document of this chapter');
  ok(/Deep Dive/.test(sheetText) && /Slide Deck/.test(sheetText) && /Mind Map/.test(sheetText) && /Viewer/.test(sheetText), 'production sheet: the settings of each output and of sharing');
  const prompts = await sheet.locator('textarea').evaluateAll((a) => a.map((t) => t.value));
  const firstTopic = await pa.locator('#ed-apollo-01 .m-sheet textarea').first().evaluate((t) => (/\n1\. (.+)\n/.exec(t.value) || [])[1] || '');
  ok(prompts.length === 2 && firstTopic.length > 3 && prompts[1].includes(firstTopic), 'production sheet: both prompts list the topics of the chapter, in order');
  ok(/חניכים בקורס אפולו/.test(prompts[0]), 'production sheet: the prompt speaks to the audience set for this course');

  // podcast
  await card(pa, 'podcast').locator('input[type=file]').setInputFiles(sound);
  await toast(pa, /הפודקאסט נשמר/);
  ok(/9:19/.test(await card(pa, 'podcast').locator('.m-meta').innerText()), 'podcast: the length of the file is read (9:19)');
  await pa.waitForFunction(() => { const a = document.querySelector('#ed-apollo-01 [data-kind="podcast"] audio'); return a && /token=/.test(a.src); });
  ok((await pa.locator('#ch-apollo-01 .m-chips .chip.warn').count()) === 1, 'podcast: marked as uploaded, still without topics');
  const rows = card(pa, 'podcast').locator('.m-trows li');
  const nTopics = await rows.count();
  ok(nTopics >= 5 && (await rows.nth(0).locator('.t-name').inputValue()) === 'פתיחה' && (await rows.nth(1).locator('.t-name').inputValue()) === firstTopic, 'topics: the list starts from the opening and the topics of the chapter');
  await rows.nth(1).locator('.t-time').fill('1:30');
  await rows.nth(2).locator('.t-time').fill('1:10');
  await card(pa, 'podcast').getByRole('button', { name: 'לשמור את הנושאים' }).click();
  await card(pa, 'podcast').locator('.m-status.bad').waitFor();
  ok((await rows.nth(2).locator('.t-time').getAttribute('aria-invalid')) === 'true', 'topics: a time before the previous topic is refused next to its field');
  await pa.evaluate(() => { document.querySelector('#ed-apollo-01 [data-kind="podcast"] audio').currentTime = 245; });
  await rows.nth(2).getByRole('button', { name: /^לקבוע את/ }).click();
  ok((await rows.nth(2).locator('.t-time').inputValue()) === '4:05', 'topics: "עכשיו" takes the time from the player');
  await shot(pa, 'admin-02-podcast-topics', true);
  await card(pa, 'podcast').getByRole('button', { name: 'לשמור את הנושאים' }).click();
  await toast(pa, /3 נושאים נשמרו/);
  ok((await pa.locator('#ch-apollo-01 .m-chips .chip.ok').count()) === 1, 'topics: after saving, the podcast is marked complete');

  // slides
  await card(pa, 'slides').locator('input[type=file]').setInputFiles(deck);
  await toast(pa, /המצגת נשמרה/);
  await card(pa, 'slides').locator('.m-thumbs img').nth(2).waitFor();
  ok(/3 שקפים/.test(await card(pa, 'slides').locator('.m-meta').innerText()), 'slides: the PDF became 3 slide images');
  ok(await card(pa, 'slides').locator('.m-thumbs img').first().evaluate((i) => i.decode().then(() => i.naturalWidth === 1600, () => false)), 'slides: each image is 1600 pixels wide');
  ok((await card(pa, 'slides').getByRole('link', { name: 'לפתוח את ה-PDF' }).count()) === 1, 'slides: the PDF itself is kept for download');

  // notebook
  await card(pa, 'notebook').locator('input[type=url]').fill('https://example.com/notebook/1');
  await card(pa, 'notebook').getByRole('button', { name: 'לשמור' }).click();
  await card(pa, 'notebook').locator('.m-status.bad').waitFor();
  ok(/Google/.test(await card(pa, 'notebook').locator('.m-status').innerText()), 'notebook: an address that is not Google\'s is refused');
  await card(pa, 'notebook').locator('input[type=url]').fill(NOTEBOOK);
  await card(pa, 'notebook').getByRole('button', { name: 'לשמור' }).click();
  await toast(pa, /הקישור למחברת נשמר/);
  ok((await pa.locator('#ch-apollo-01 .m-chips .chip.ok').count()) === 3, 'admin: chapter 1 shows all three outputs');
  ok(/באחסון: \d/.test(await pa.locator('#usage').innerText()), 'admin: the space in use is shown');
  await fits(pa, 'upload screen, 1280');
  await shot(pa, 'admin-03-chapter-full', true);

  await pa.reload();
  await pa.locator('#ed-apollo-01').waitFor();
  ok((await pa.locator('#ch-apollo-01 .m-chips .chip.ok').count()) === 3 && (await card(pa, 'podcast').locator('.m-trows li').count()) === 3, 'admin: everything is there after a reload');
  ok(!(await sheet.evaluate((d) => d.open)), 'production sheet: closed once the chapter has all three');

  const AP = await open(browser, { name: 'admin phone', session: S.admin, phone: true, light: true });
  await AP.page.goto(WEB + '/admin/media.html#apollo-01');
  await AP.page.locator('#ed-apollo-01 [data-kind="slides"] .m-thumbs img').first().waitFor();
  await fits(AP.page, 'upload screen, 390');
  await shot(AP.page, 'admin-04-phone-light', true);
  await AP.context.close();

  /* ============ 3. the learner: the chapter in the campus ============ */
  console.log('3. learner: player with topics, slides, notebook notice');
  const stored = await rpc(S.dana, 'course_media', { p_course: 'apollo' });
  const byKind = Object.fromEntries(stored.map((r) => [r.kind, r.data]));
  ok(stored.length === 3 && byKind.podcast.topics.length === 3 && byKind.slides.pages.length === 3, 'learner: the list of outputs is readable by an active account');
  const L = await open(browser, { name: 'learner', session: S.dana }), pl = L.page;
  await chapterSheet(pl, 'ap01');
  await pl.locator('[data-cmedia="notebook"]').waitFor();
  ok(!/בקרוב/.test(await pl.locator('[data-cm-rows="ap01"]').innerText()), 'learner: the three rows of chapter 1 are live, none says "בקרוב"');
  await pl.locator('[data-cm-rows="ap01"]').scrollIntoViewIfNeeded();
  await pl.waitForTimeout(500);
  await shot(pl, 'learner-01-chapter-rows');
  await pl.locator('[data-cmedia="podcast"]').click();
  await pl.locator('.pp-topics .pp-topic').nth(2).waitFor();
  ok((await pl.locator('.pp-topics .pp-topic').count()) === 3 && (await pl.locator('.pp-chap').count()) >= 2, 'player: three topics in the list and marks on the track');
  await pl.waitForFunction(() => { const a = document.querySelector('audio'); return a && a.readyState >= 1 && a.duration > 500; }, null, { timeout: 20000 });
  ok(true, 'player: the sound file loads through a signed link');
  await pl.locator('.pp-topics .pp-topic').nth(1).click();
  await pl.waitForFunction(() => { const a = document.querySelector('audio'); return a && a.currentTime >= 90 && a.currentTime < 100; }, null, { timeout: 10000 });
  ok((await pl.locator('.pp-topics .pp-topic').nth(1).getAttribute('aria-current')) === 'true', 'player: a tap on a topic jumps to its time and marks it');
  await pl.evaluate(() => document.querySelector('audio').pause());
  await shot(pl, 'learner-02-player-topics');

  await chapterSheet(pl, 'ap01');
  await pl.locator('[data-cmedia="slides"]').click();
  await pl.waitForFunction(() => Array.from(document.images).some((i) => /course-media/.test(i.src) && i.naturalWidth === 1600), null, { timeout: 15000 });
  ok(true, 'slides: the first slide is shown inside the chapter');
  await pl.waitForTimeout(500);
  await shot(pl, 'learner-03-slides');

  await chapterSheet(pl, 'ap01');
  await pl.locator('[data-cmedia="notebook"]').click();
  const nb = pl.locator('.nbk');
  await nb.waitFor();
  const nbText = await nb.innerText();
  ok(/Google/.test(nbText) && /חשבון Google אישי/.test(nbText) && /נשלח/.test(nbText) && /מסווג/.test(nbText), 'notebook: the notice says it opens at Google, needs a personal account, sends the questions there, nothing classified');
  const link = nb.getByRole('link', { name: /לפתוח את המחברת/ });
  ok((await link.getAttribute('href')) === NOTEBOOK && (await link.getAttribute('target')) === '_blank' && /noopener/.test(await link.getAttribute('rel')), 'notebook: the button opens the saved address in a new tab');
  await pl.waitForTimeout(600);                                  // the screen slides in
  await shot(pl, 'learner-04-notebook-notice');

  await chapterSheet(pl, 'ap02');
  ok(/בקרוב/.test(await pl.locator('[data-cm-rows="ap02"]').innerText()) && (await pl.locator('[data-cmedia="notebook"]').count()) === 0, 'learner: a chapter without outputs still says "בקרוב" and has no notebook row');
  await L.context.close();

  const LP = await open(browser, { name: 'learner phone', session: S.dana, phone: true }), pp = LP.page;
  await chapterSheet(pp, 'ap01');
  await pp.locator('[data-cmedia="podcast"]').click();
  await pp.locator('.pp-topics .pp-topic').nth(2).waitFor();
  await pp.waitForTimeout(600);
  await fits(pp, 'player with topics, 390');
  await shot(pp, 'learner-05-phone-player');
  await chapterSheet(pp, 'ap01');
  await pp.locator('[data-cmedia="notebook"]').click();
  await pp.locator('.nbk').waitFor();
  await pp.waitForTimeout(600);
  await fits(pp, 'notebook notice, 390');
  await shot(pp, 'learner-06-phone-notebook');
  await LP.context.close();

  /* ============ 3c. the new front end "המסלול" (/maslul/): the course screen and the three full screens ============ */
  console.log('3c. learner in the new screens (/maslul/): course, podcast, slides, notebook');
  const mdRows = (page, ch) => page.locator(`[data-md="${ch}"]`);
  const toChapter = async (page, ch) => {
    await page.goto(WEB + '/maslul/#/course/apollo');
    await page.locator(`a[data-ch="${ch}"]:visible`).first().click();      // a press on the map opens the chapter
    if (!/\/open$/.test(new URL(page.url()).hash)) await page.goto(WEB + '/maslul/#/lesson/' + ch + '/open');
    await page.locator('#toc').waitFor({ state: 'attached' });           // the podcast and slides are chosen at the foot of the contents of the course
    if (!(await page.locator('#toc').isVisible())) await page.locator('.ptop [data-toc-toggle]').click();   // a drawer on a phone
    await mdRows(page, ch).waitFor();
  };
  for (const theme of ['night', 'day']) {
    const M = await open(browser, { name: 'maslul ' + theme, session: S.dana, ui: 'new', light: theme === 'day', dark: theme === 'night' }), pm = M.page;
    await toChapter(pm, 'ap01');
    await mdRows(pm, 'ap01').locator('a[data-media="notebook"]').waitFor();   // the rows are drawn again once the uploads are known
    const rows = await mdRows(pm, 'ap01').innerText();
    ok(!/בקרוב/.test(rows) && (await mdRows(pm, 'ap01').locator('a[data-media]').count()) === 3 && /חומרי הפרק/.test(rows), `maslul (${theme}): the opening of chapter 1 has its three outputs, none says "בקרוב"`);
    const tips = (await mdRows(pm, 'ap01').locator('a[data-media]').evaluateAll((as) => as.map((a) => a.title))).join(' | ');
    ok(/9:19/.test(tips) && /3 נושאים/.test(tips) && /3 שקפים/.test(tips), `maslul (${theme}): the small row tells the length, the topics and the slides in the tips (${tips})`);
    await mdRows(pm, 'ap01').scrollIntoViewIfNeeded();
    await pm.waitForTimeout(400);
    await shot(pm, `maslul-${theme}-01-course`);

    await mdRows(pm, 'ap01').locator('a[data-media="podcast"]').click();
    await pm.locator('.md-topic').nth(2).waitFor();
    ok(pm.url().endsWith('#/media/ap01/podcast') && (await pm.locator('.md-topic').count()) === 3 && (await pm.locator('.md-marks i').count()) === 2, `maslul (${theme}): the podcast screen has its own address, three topics and marks on the track`);
    await pm.waitForFunction(() => { const a = document.querySelector('.md-pod audio'); return a && a.readyState >= 1 && a.duration > 500; }, null, { timeout: 20000 });
    await pm.locator('.md-topic').nth(1).click();
    await pm.waitForFunction(() => { const a = document.querySelector('.md-pod audio'); return a && a.currentTime >= 90 && a.currentTime < 110; }, null, { timeout: 10000 });
    await pm.evaluate(() => document.querySelector('.md-pod audio').pause());
    await pm.waitForTimeout(400);                                   // the mark of the topic fades in
    const look = await pm.evaluate(() => {
      const cur = document.querySelector('.md-topic[aria-current="true"]'), other = document.querySelector('.md-topic:not([aria-current="true"])');
      const probe = document.createElement('i'); probe.style.color = 'var(--m-sun)'; cur.appendChild(probe); const sun = getComputedStyle(probe).color; probe.remove();
      return { i: cur && cur.getAttribute('data-i'), border: getComputedStyle(cur).borderTopColor, curBg: getComputedStyle(cur).backgroundColor, otherBg: getComputedStyle(other).backgroundColor, sun, play: document.querySelector('[data-play]').getAttribute('aria-label') };
    });
    ok(look.i === '1' && look.border === look.sun && look.curBg !== look.otherBg, `maslul (${theme}): a tap on a topic jumps to it, and the topic playing now has the sun (${look.border})`);
    ok(look.play === 'להשמיע', `maslul (${theme}): the play button says what it does`);
    await pm.locator('[data-rate="1.5"]').click();
    ok((await pm.evaluate(() => document.querySelector('.md-pod audio').playbackRate)) === 1.5 && (await pm.locator('[data-rate="1.5"]').getAttribute('aria-pressed')) === 'true', `maslul (${theme}): the speed changes`);
    const ms = await pm.evaluate(() => { const S = navigator.mediaSession, m = S && S.metadata; return m ? { title: m.title, artist: m.artist, album: m.album, art: m.artwork.map((a) => a.sizes + ' ' + a.src), state: S.playbackState } : null; });
    ok(ms && ms.title === firstTopic && /^פרק 1 · /.test(ms.artist) && ms.album === 'אפולו · התהליך המבצעי' && ms.art.length === 2 && /campus-icon-512\.png$/.test(ms.art[1]) && ms.state === 'paused',
      `maslul (${theme}): the lock screen and earphones get the topic playing now, the chapter and the course (${ms && ms.title} · ${ms && ms.album} · ${ms && ms.state})`);
    const dl = await pm.locator('.md-pod a[data-dl]').getAttribute('href');
    ok(/\/storage\/v1\/object\/sign\/course-media\/.+token=.+&download=apollo-01-podcast\.m4a$/.test(dl || '') && (await pm.locator('.md-pod a[data-dl]').getAttribute('download')) === 'apollo-01-podcast.m4a', `maslul (${theme}): a link downloads the podcast for listening without a network, under an ASCII name`);
    ok([200, 206].includes(await pm.evaluate(async (h) => (await fetch(h, { headers: { range: 'bytes=0-1' } })).status, dl)), `maslul (${theme}): the download link answers`);
    ok((await pm.locator('.md-pod a[data-spotify]').count()) === 0, `maslul (${theme}): no Spotify link while the course has none`);
    await shot(pm, `maslul-${theme}-02-podcast`, true);
    await pm.locator('.ptop a.iconbtn').click();
    await mdRows(pm, 'ap01').waitFor();
    ok(await pm.evaluate(() => !navigator.mediaSession || (navigator.mediaSession.metadata === null && navigator.mediaSession.playbackState === 'none')), `maslul (${theme}): leaving the podcast hands the lock screen back`);
    ok(pm.url().endsWith('#/lesson/ap01/open') && (await pm.locator('.stg-i.on').count()) === 1, `maslul (${theme}): closing goes back to the opening of the chapter`);
    await mdRows(pm, 'ap01').locator('a[data-media="podcast"]').click();
    await pm.waitForFunction(() => { const a = document.querySelector('.md-pod audio'); return a && a.readyState >= 1 && a.currentTime >= 90; }, null, { timeout: 15000 });
    ok(true, `maslul (${theme}): the podcast goes on from where it stopped`);
    await pm.evaluate(() => document.querySelector('.md-pod audio').pause());

    await toChapter(pm, 'ap01');
    await mdRows(pm, 'ap01').locator('a[data-media="slides"]').click();
    await pm.waitForFunction(() => { const i = document.querySelector('.md-slide img'); return i && /course-media/.test(i.src) && i.naturalWidth === 1600; }, null, { timeout: 15000 });
    const at = () => pm.locator('.md-at').innerText();
    ok((await at()) === '1 / 3' && (await pm.locator('.md-thumbs button').count()) === 3 && (await pm.locator('[data-go="-1"]').isDisabled()), `maslul (${theme}): the deck opens on slide 1 of 3, "back" is off`);
    await pm.locator('[data-go="1"]').click();
    const two = await at();
    await pm.keyboard.press('ArrowRight');                        // right to left: the arrow to the right goes back
    ok(two === '2 / 3' && (await at()) === '1 / 3', `maslul (${theme}): the next button and the arrow keys move between slides`);
    await pm.locator('.md-thumbs button').nth(2).click();
    ok((await at()) === '3 / 3' && (await pm.locator('[data-go="1"]').isDisabled()) && /course-media/.test(await pm.locator('.md-dl a').getAttribute('href')), `maslul (${theme}): a thumbnail opens its slide; the PDF can be downloaded`);
    await pm.waitForTimeout(400);
    await shot(pm, `maslul-${theme}-03-slides`, true);

    await toChapter(pm, 'ap01');
    await mdRows(pm, 'ap01').locator('a[data-media="notebook"]').click();
    const nbm = pm.locator('.nbk');
    await nbm.waitFor();
    const nbmText = await nbm.innerText();
    ok(/Google/.test(nbmText) && /חשבון Google אישי/.test(nbmText) && /נשלחת ל-Google/.test(nbmText) && /מסווג/.test(nbmText), `maslul (${theme}): the notice says it opens at Google, needs a personal account, sends the questions there, nothing classified`);
    const nbmLink = nbm.getByRole('link', { name: /לפתוח את המחברת/ });
    ok((await nbmLink.getAttribute('href')) === NOTEBOOK && (await nbmLink.getAttribute('target')) === '_blank' && /noopener/.test(await nbmLink.getAttribute('rel')), `maslul (${theme}): the button opens the saved address in a new tab`);
    await shot(pm, `maslul-${theme}-04-notebook`, true);

    await toChapter(pm, 'ap02');
    await pm.waitForTimeout(300);
    ok(/בקרוב/.test(await mdRows(pm, 'ap02').innerText()) && (await mdRows(pm, 'ap02').locator('a').count()) === 0 && (await mdRows(pm, 'ap02').locator('[data-media="notebook"]').count()) === 0, `maslul (${theme}): a chapter without outputs says "בקרוב", nothing to press, no notebook row`);
    await pm.goto(WEB + '/maslul/#/media/ap02/podcast');
    await pm.locator('.md-say').waitFor();
    ok(/עוד לא הועלה/.test(await pm.locator('.md-say').innerText()), `maslul (${theme}): the address of a podcast that was not uploaded says so`);
    await M.context.close();

    const MP = await open(browser, { name: 'maslul phone ' + theme, session: S.dana, ui: 'new', light: theme === 'day', dark: theme === 'night', phone: true }), pmp = MP.page;
    await toChapter(pmp, 'ap01');
    await mdRows(pmp, 'ap01').locator('a[data-media="notebook"]').waitFor();
    await mdRows(pmp, 'ap01').scrollIntoViewIfNeeded();
    await pmp.waitForTimeout(400);
    await fits(pmp, `maslul (${theme}): course screen with the outputs, 390`);
    await shot(pmp, `maslul-${theme}-05-phone-course`);
    for (const kind of ['podcast', 'slides', 'notebook']) {
      await pmp.goto(WEB + '/maslul/#/media/ap01/' + kind);
      await pmp.locator({ podcast: '.md-topic >> nth=2', slides: '.md-slide img[src*="course-media"]', notebook: '.nbk' }[kind]).waitFor();
      await pmp.waitForTimeout(500);
      await fits(pmp, `maslul (${theme}): ${kind}, 390`);
      await shot(pmp, `maslul-${theme}-06-phone-${kind}`, true);
    }
    await MP.context.close();
    if (theme === 'day') {      // a course whose podcast is also on Spotify (courses/courses.json "spotify"): the podcast screen links there
      const SPOT = 'https://open.spotify.com/show/0000000000000000000000';
      const MS = await open(browser, { name: 'maslul spotify', session: S.dana, light: true, phone: true }), ps = MS.page;
      await MS.context.route('**/maslul/data/catalog.json*', async (route) => {
        const r = await route.fetch(), j = await r.json();
        j.courses.forEach((c) => { if (c.id === 'apollo') c.spotify = SPOT; });
        await route.fulfill({ response: r, json: j });
      });
      await ps.goto(WEB + '/maslul/#/media/ap01/podcast');
      await ps.locator('.md-pod a[data-spotify]').waitFor();
      const a = ps.locator('.md-pod a[data-spotify]');
      ok((await a.getAttribute('href')) === SPOT && (await a.getAttribute('target')) === '_blank' && (await ps.locator('.md-pod a[data-dl]').count()) === 1, 'maslul: a course whose podcast is on Spotify links there from the podcast screen, next to the download');
      await ps.waitForTimeout(400);
      await fits(ps, 'maslul: the podcast screen with the Spotify link, 390');
      await shot(ps, 'maslul-day-07-phone-spotify', true);
      await MS.context.close();
    }
  }

  /* ============ 4. who gets a file ============ */
  console.log('4. the files: an active account only');
  const paths = [byKind.podcast.path, byKind.slides.pages[0]];
  const good = await sign(S.dana, paths);
  ok(good.status === 200 && good.body.length === 2 && good.body.every((x) => x.signedURL && !x.error), 'files: an active account gets signed links');
  const media = await fetch(BE + '/storage/v1' + good.body[0].signedURL, { headers: { range: 'bytes=0-99' } });
  ok(media.status === 206 && (await media.arrayBuffer()).byteLength === 100, 'files: a signed link serves the file, in parts');
  ok((await fetch(BE + '/storage/v1/object/sign/course-media/' + paths[0] + '?token=forged')).status >= 400, 'files: a made-up link is refused');
  const waiting = await sign(S.pending, paths);
  ok(waiting.status >= 400 || waiting.body.every((x) => x.error && !x.signedURL), 'files: an account that is not active yet gets no link');
  const anon = await sign(null, paths);
  ok(anon.status >= 400 || anon.body.every((x) => x.error && !x.signedURL), 'files: a visitor gets no link');
  const listRefused = await call(S.pending, 'course_media', { p_course: 'apollo' });
  ok(listRefused && listRefused.code === '42501', 'files: the list of outputs is closed to an account that is not active');
  const up = await fetch(BE + '/storage/v1/object/course-media/apollo/apollo-01/hack.webp', { method: 'POST', headers: { authorization: 'Bearer ' + S.dana.access_token, 'content-type': 'image/webp' }, body: Buffer.from('x') });
  ok(up.status === 403, 'files: a trainee cannot upload');
  const W = await open(browser, { name: 'waiting account', session: S.pending });
  await chapterSheet(W.page, 'ap01');
  await W.page.waitForTimeout(800);
  ok(/בקרוב/.test(await W.page.locator('[data-cm-rows="ap01"]').innerText()), 'a waiting account sees "בקרוב", as if nothing was uploaded');
  await W.context.close();
  const V2 = await open(browser, { name: 'visitor in the campus' });
  await V2.page.goto(WEB + '/old/');
  await V2.page.waitForTimeout(1200);
  ok(!V2.calls.some((c) => /course_media|storage/.test(c)), 'a visitor in the campus causes no call for outputs');
  await V2.context.close();

  /* ============ 4b. the site is updated before the database (the state right after a merge) ============ */
  console.log('4b. a backend that does not have the feature yet');
  const notThere = (route) => route.fulfill({ status: 404, headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*' },
    body: JSON.stringify({ code: 'PGRST202', details: null, hint: null, message: 'Could not find the function campus.course_media(p_course) in the schema cache' }) });
  const O = await open(browser, { name: 'admin, old backend', session: S.admin });
  await O.context.route(SB + '/rest/v1/rpc/course_media', notThere);
  await O.page.goto(WEB + '/admin/media.html#apollo-02');
  await O.page.locator('#ed-apollo-02').waitFor();
  ok(/עוד לא הותקן/.test(await O.page.locator('#notice').innerText()), 'old backend: the screen says the store is not installed yet');
  ok(await O.page.locator('#ed-apollo-02 [data-kind="podcast"] input[type=file]').isDisabled() && await O.page.locator('#ed-apollo-02 [data-kind="notebook"] button[type=submit]').isDisabled(), 'old backend: uploading is switched off');
  ok((await O.page.locator('#ed-apollo-02 .m-sheet textarea').count()) === 2 && await O.page.locator('#ed-apollo-02 .m-copy-box button').first().isEnabled(), 'old backend: the production sheet can be read and copied');
  await shot(O.page, 'admin-05-not-installed');
  await O.context.close();
  const O2 = await open(browser, { name: 'learner, old backend', session: S.dana });
  await O2.context.route(SB + '/rest/v1/rpc/course_media', notThere);
  await chapterSheet(O2.page, 'ap01');
  await O2.page.waitForTimeout(800);
  ok(/בקרוב/.test(await O2.page.locator('[data-cm-rows="ap01"]').innerText()), 'old backend: the chapter says "בקרוב" as before, with no error on the page');
  await O2.context.close();

  /* ============ 5. replacing and deleting ============ */
  console.log('5. admin: replace the deck, delete the podcast');
  await card(pa, 'slides').locator('input[type=file]').setInputFiles(deck);
  await toast(pa, /המצגת נשמרה/);
  const after = Object.fromEntries((await rpc(S.dana, 'course_media', { p_course: 'apollo' })).map((r) => [r.kind, r.data]));
  ok(after.slides.pages[0] !== byKind.slides.pages[0], 'replace: the new deck has new file names (no stale copy in a browser)');
  const gone = await sign(S.dana, [byKind.slides.pages[0], after.slides.pages[0]]);
  ok(gone.body[0].error && gone.body[1].signedURL, 'replace: the files of the old deck are removed from the store');
  const del = card(pa, 'podcast').locator('.m-del');
  await del.click();
  ok(/בטוח/.test(await del.innerText()), 'delete: asks once more before deleting');
  await del.click();
  await toast(pa, /הפודקאסט נמחק/);
  ok((await card(pa, 'podcast').locator('audio').count()) === 0 && (await pa.locator('#ch-apollo-01 .m-chips .chip.ok').count()) === 2, 'delete: the podcast is gone from the screen');
  const left = await rpc(S.dana, 'course_media', { p_course: 'apollo' });
  ok(left.length === 2 && (await sign(S.dana, [byKind.podcast.path])).body[0].error, 'delete: gone from the list and from the store');

  /* ============ 6. all the files at once, and one notebook link for every chapter ============ */
  console.log('6. admin: drop every file at once, one notebook link for all chapters');
  const bulkBox = pa.locator('#bulk');
  ok(await bulkBox.isVisible() && /גוררים לכאן את כל הקבצים/.test(await bulkBox.innerText()), 'bulk: the drop area is on the screen');
  ok(await bulkBox.locator('.m-bk-go').isHidden(), 'bulk: no upload button before any file is chosen');
  const as = (name, from, type) => ({ name, mimeType: type || from.mimeType, buffer: from.buffer });
  await bulkBox.locator('input[type=file]').setInputFiles([
    as('apollo-03 פודקאסט.m4a', sound), as('apollo-03 מצגת.pdf', deck), as('apollo-01 מצגת.pdf', deck),
    as('סיכום הקורס.m4a', sound), as('apollo-03 סרטון.mp4', sound, 'video/mp4'), as('פרק 3 - עוד גרסה.m4a', sound)]);
  const bkRows = bulkBox.locator('.m-bk-row');
  await bkRows.nth(5).waitFor();
  const chosen = await bkRows.locator('select').evaluateAll((a) => a.map((x) => x.value));
  ok(chosen.join() === 'apollo-03,apollo-03,apollo-01,,apollo-03,apollo-03', 'bulk: each file goes to the chapter in its name ("apollo-03", "פרק 3"); a name without a number waits for a choice');
  ok(/מצגת/.test(await bkRows.nth(1).locator('.m-bk-file').innerText()) && /פודקאסט/.test(await bkRows.nth(0).locator('.m-bk-file').innerText()), 'bulk: sound is a podcast, a PDF is a deck');
  ok(/יחליף את מה שכבר באתר/.test(await bkRows.nth(2).innerText()) && !(await bkRows.nth(2).locator('input[type=checkbox]').isChecked()), 'bulk: a deck for a chapter that has one asks before replacing it');
  ok(await bkRows.nth(4).locator('select').isDisabled() && /וידאו/.test(await bkRows.nth(4).innerText()), 'bulk: a video file is not uploaded, and the row says why');
  ok(/כבר הולך לפודקאסט של פרק 3/.test(await bkRows.nth(5).innerText()), 'bulk: a second podcast for the same chapter is held back');
  ok(/להעלות הכול \(2\)/.test(await bulkBox.locator('.m-bk-go .btn').first().innerText()), 'bulk: the button counts only the files that are ready');
  await bkRows.nth(3).locator('select').selectOption('apollo-04');
  ok(/להעלות הכול \(3\)/.test(await bulkBox.locator('.m-bk-go .btn').first().innerText()), 'bulk: choosing a chapter makes the file ready');
  /* dropped on the area, and dropped anywhere else on the page: both land in the list, the page never opens the file */
  const dropIt = (where, name, type, b64) => pa.evaluate(({ where, name, type, b64 }) => {
    const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)), dt = new DataTransfer();
    dt.items.add(new File([bytes], name, { type }));
    const el = document.querySelector(where);
    el.dispatchEvent(new DragEvent('dragover', { dataTransfer: dt, bubbles: true, cancelable: true }));
    return el.dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
  }, { where, name, type, b64 });
  await dropIt('#bulk .m-drop', 'apollo-05 מצגת.pdf', 'application/pdf', deck.buffer.toString('base64'));
  await dropIt('.m-head h1', 'הערות.txt', 'text/plain', Buffer.from('x').toString('base64'));
  ok((await bkRows.count()) === 8 && (await bkRows.nth(6).locator('select').inputValue()) === 'apollo-05', 'bulk: a file dropped on the area joins the list with its chapter');
  ok(/לא מוכר/.test(await bkRows.nth(7).innerText()) && pa.url().includes('/admin/media.html'), 'bulk: a file dropped elsewhere joins the list too, and the page stays');
  await shot(pa, 'admin-06-bulk-list', true);
  await bulkBox.locator('.m-bk-go .btn').first().click();
  await bulkBox.locator('.m-status[role=status]').filter({ hasText: /קבצים עלו/ }).waitFor({ timeout: 90000 });
  ok(/4 מתוך 4 קבצים עלו/.test(await bulkBox.locator('.m-status[role=status]').first().innerText()), 'bulk: four files went up, one after another');
  ok((await bulkBox.locator('.m-bk-row.done').count()) === 4 && (await bulkBox.locator('.m-bk-row.done .m-status.ok').allInnerTexts()).every((t) => /עלה/.test(t)), 'bulk: every uploaded row says "עלה"');
  ok(/יחליף את מה שכבר באתר/.test(await bkRows.nth(5).innerText()), 'bulk: the second podcast of chapter 3 now asks before replacing the one just uploaded');
  const bulkRows = Object.fromEntries((await rpc(S.dana, 'course_media', { p_course: 'apollo' })).map((r) => [r.chapter + ':' + r.kind, r.data]));
  ok(bulkRows['apollo-03:podcast'] && /apollo\/apollo-03\/podcast-\d+\.m4a$/.test(bulkRows['apollo-03:podcast'].path) && bulkRows['apollo-03:podcast'].seconds > 0, 'bulk: chapter 3 has its podcast, with its length');
  ok(bulkRows['apollo-03:slides'] && bulkRows['apollo-03:slides'].pages.length === 3 && bulkRows['apollo-05:slides'] && bulkRows['apollo-04:podcast'], 'bulk: the decks of chapters 3 and 5 and the podcast of chapter 4 are saved');
  ok(bulkRows['apollo-01:slides'].pages[0] === after.slides.pages[0], 'bulk: the deck of chapter 1 was not replaced without a yes');
  ok((await pa.locator('#ch-apollo-03 .m-chips .chip.ok, #ch-apollo-03 .m-chips .chip.warn').count()) === 2, 'bulk: the chips of chapter 3 show both outputs at once');
  // one notebook link for every chapter that has none
  const nbAll = bulkBox.locator('.m-bk-nb');
  await nbAll.locator('input[type=url]').fill('https://example.com/notebook/1');
  await nbAll.getByRole('button', { name: 'לשמור בכל הפרקים שאין בהם מחברת' }).click();
  await nbAll.locator('.m-status.bad').waitFor();
  ok(/Google/.test(await nbAll.locator('.m-status').innerText()), 'notebook for all: an address that is not Google\'s is refused');
  await nbAll.locator('input[type=url]').fill(NOTEBOOK);
  await nbAll.getByRole('button', { name: 'לשמור בכל הפרקים שאין בהם מחברת' }).click();
  await nbAll.locator('.m-status.ok').waitFor({ timeout: 30000 });
  ok(/נשמר ב-12 פרקים/.test(await nbAll.locator('.m-status').innerText()), 'notebook for all: saved in the 12 chapters that had none, chapter 1 kept its own');
  const nbRows = (await rpc(S.dana, 'course_media', { p_course: 'apollo' })).filter((r) => r.kind === 'notebook');
  ok(nbRows.length === 13 && nbRows.every((r) => r.data.url === NOTEBOOK), 'notebook for all: every chapter has the link');
  ok((await pa.locator('#list .m-chips .chip.ok').filter({ hasText: 'מחברת' }).count()) === 13, 'notebook for all: every chapter shows the notebook chip');
  await fits(pa, 'upload screen with the list, 1280');
  await shot(pa, 'admin-07-bulk-done', true);
  await A.context.close();
  const AB = await open(browser, { name: 'admin phone, bulk', session: S.admin, phone: true });
  await AB.page.goto(WEB + '/admin/media.html');
  await AB.page.locator('#bulk .m-drop').waitFor();
  await AB.page.locator('#bulk input[type=file]').setInputFiles([as('apollo-06 פודקאסט.m4a', sound), as('בלי מספר.pdf', deck)]);
  await AB.page.locator('#bulk .m-bk-row').nth(1).waitFor();
  await fits(AB.page, 'upload screen with the list, 390');
  await shot(AB.page, 'admin-08-bulk-phone', true);
  await AB.context.close();
} finally {
  await browser.close();
}

if (problems.length) { console.log('\nproblems on the pages:'); for (const p of problems) console.log('  ' + p); }
if (fails.length || problems.length) { console.log(`\n${fails.length} failed, ${problems.length} page problems, ${pass} passed. Screenshots: ${SHOTS}`); process.exit(1); }
console.log(`תוצרי הפרקים: ${pass} בדיקות עברו (מסך ההעלאה, הפרק בקמפוס, המסכים החדשים, הרשאות הקבצים).`);
