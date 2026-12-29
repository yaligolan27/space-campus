/* What an author chose for the lesson screen (data/80-flow.json, "guide"; docs/lesson.md), tried in the screen itself.
     node tools/e2e_guide.mjs                      every chapter that has a guide      after: bash tools/build_web.sh
     node tools/e2e_guide.mjs hn03 [hn01 …]        only these chapters
     … --shots <dir>                               a picture of every challenge and map
   tools/validate_chapter.py checks the form of these choices. Only a browser can tell whether they work:
     1. a challenge: its simulation comes, its start is not already the solution, every goal can be judged (the control or the
        sentence it names really exists), the two hints open one after the other, and the solution solves every goal
     2. the task of the chapter: the same, up to its start (its solution is the learner's own work on paper)
     3. what to take: three lines, each with a picture of its own
     4. the concept map, on a computer, in a low window and on a phone, upright and on its side: no circle or name lies on another, no word is cut by the side of the
        screen, every arrow is seen, a wrong word says so and stays, the right words complete the map, and then a circle says what to remember and leads to its step
     5. the letters of a formula, each one pressed on its own place in it, on a computer and by day on a phone: the line under the formula says what the letter is, in the
        room that was kept for it, and nothing moves; the simulation stands as the letter sets it, and a second press brings both back; from the keyboard too
     6. a worked example: the simulation beside it, that of its step or another one that its link names, stands in the state that the example gives, and shows at least one
        of its numbers, whichever way the reader came to it. In an article the figure stands in the example, after what is given, or right above it, and does not come
        twice; and after an example beside another simulation the one of the step comes back only for words that lead to it */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdir, readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FAINT } from './faint.mjs';
import { norm, turnTo } from './lesson_steps.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)), 'dist');
const args = process.argv.slice(2), shotAt = args.indexOf('--shots'), SHOTS = shotAt < 0 ? '' : args.splice(shotAt, 2)[1];
if (SHOTS) await mkdir(SHOTS, { recursive: true });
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
const said = (e) => { const s = String(e).replace(/\x1b\[\d+m/g, ''); return s.length > 1200 ? s.slice(0, 300) + ' … ' + s.slice(-900) : s; };      /* the end of a long one says what the press was waiting for */

const all = [];
for (const course of await readdir(join(ROOT, 'maslul/lessons')))
  for (const f of await readdir(join(ROOT, 'maslul/lessons', course))) {
    const d = JSON.parse(await readFile(join(ROOT, 'maslul/lessons', course, f), 'utf8'));
    if ((d.map || d.task || d.formulas || Object.values(d.topics).some((t) => t.task || t.parts.some((x) => x.m.some((m) => m.k === 'work')))) && (!args.length || args.includes(d.id))) all.push(d);
  }
for (const a of args) check(a + ' has a guide', all.some((d) => d.id === a));

const browser = await chromium.launch();
async function open(hash, { day, read, words, safe, ...size }, seen) {      /* read: a way of reading other than the ordinary one; words: every frame keeps what its drawings write; safe: the room at both sides of a phone that lies on its side, where its camera is */
  const ctx = await browser.newContext({ ...size, reducedMotion: 'reduce' }), page = await ctx.newPage(); page.setDefaultTimeout(30000);      /* four pages draw at once and a machine without a graphics card is slow: this waits for an answer, it does not measure one */
  await page.addInitScript(([look, words]) => {
    localStorage.setItem('campus:sound', 'off'); if (look !== '{}') localStorage.setItem('campus:look', look);
    if (!words) return;
    const P = CanvasRenderingContext2D.prototype, write = P.fillText; window.drawn = [];
    P.fillText = function (s) { if (this.canvas.isConnected) window.drawn.push(String(s)); return write.apply(this, arguments); };
  }, [JSON.stringify({ ...(day && { m: 'light' }), ...(read && { r: read }) }), !!words]);
  page.on('pageerror', (e) => seen.push(String(e).slice(0, 160)));
  if (safe) await (await ctx.newCDPSession(page)).send('Emulation.setSafeAreaInsetsOverride', { insets: { left: safe, right: safe } });
  await page.goto(BASE + '/maslul/' + hash);
  await page.waitForSelector(read === 'article' ? '.les-fig' : '.les-page.staged', { timeout: 20000 });
  return { ctx, page };
}
/* what a drawing says about itself, once it says the same twice; first it is put in a state, when one is given. more: with the values of its controls */
const says = async (frame, state, more) => {
  let was, is = null;
  if (state) await frame.evaluate((f, s) => f.contentWindow.postMessage({ campusStage: 1, ...s, ms: 0 }, '*'), state);
  for (let i = 0; i < 30 && (i < 2 || was !== is); i++) {
    await frame.page().waitForTimeout(90); was = is;
    is = await frame.evaluate((f, what) => [...f.contentDocument.querySelectorAll(what)].map((e) => e.textContent).join(' | '), more ? '.sim.on .sim-readout,.sim.on .ctl-val' : '.sim.on .sim-readout');
  }
  return is;
};
const COMPUTER = { viewport: { width: 1280, height: 720 } }, LOW = { viewport: { width: 1295, height: 600 } }, PHONE = { viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true }, SIDE = { ...PHONE, viewport: { width: 844, height: 390 }, safe: 47 };

/* the simulation that is on the stage now, and whether it has a drawing */
const staged = (page, sim) => page.waitForFunction((id) => {
  return [...document.querySelectorAll('iframe.les-stage,.les-fig iframe')].some((f) => {     /* the one place beside the words, or a figure among them (an article) */
    const s = f.contentDocument && f.contentDocument.querySelector('figure.sim.on');
    return !!s && s.getAttribute('data-sim') === id && !!s.querySelector('canvas,svg');
  });
}, sim, { timeout: 30000 }).then(() => true, () => false);      /* the same patience as open(): beside three other pages that draw, the first picture of a simulation once took more than 12 seconds */
/* and when it does not come: what is there instead, for whoever reads the log */
const instead = (page) => page.evaluate(() => {
  const r = document.querySelector('.les-roll'), n = document.querySelector('.les-p[data-now]'), d = document.querySelector('iframe.les-stage').contentDocument, s = d && d.querySelector('figure.sim.on');
  return 'on the stage: ' + (s ? s.getAttribute('data-sim') : 'nothing') + ', read now: ' + (n ? n.className : 'nothing') + ', rolled to ' + Math.round(r.scrollTop) + ' of ' + (r.scrollHeight - r.clientHeight);
}).catch(String);
const goals = (box) => box.evaluate((e) => ({ ok: [...e.querySelectorAll('.les-goals li')].map((l) => l.classList.contains('ok')), says: [...e.querySelectorAll('.les-goals li b')].map((b) => b.textContent), won: e.querySelector('.les-won').innerText.trim() }));

async function challenge(d, key, t) {
  const errors = [], name = d.id + '/' + key, { ctx, page } = await open('#/lesson/' + d.id + '/' + (key === 'sum' ? 'sum/s3' : key), COMPUTER, errors);
  try {
    const box = page.locator('.les-p.k-task').first();
    await box.locator('.les-goals').evaluate((e) => { const r = document.querySelector('.les-roll'); r.scrollTop += e.getBoundingClientRect().top - r.clientHeight / 2; });
    const came = await staged(page, t.sim);
    check(name + ': the simulation of the challenge comes', came, came ? '' : t.sim + ' (' + await instead(page) + ')');
    check(name + ': a number at the edge of a drawing is not cut', await page.evaluate(() => {
      const c = document.querySelector('iframe.les-stage').contentDocument.createElement('canvas'), ink = (x) => {
        c.width = 90; c.height = 24; const g = c.getContext('2d'); g.font = '700 16px Rubik'; g.textBaseline = 'middle'; g.fillText('1,000', x, 12);
        return g.getImageData(0, 0, 90, 24).data.reduce((s, v, i) => s + (i % 4 === 3 ? v : 0), 0);
      };
      return Math.abs(ink(-6) / ink(20) - 1) < 0.03;
    }));
    await page.waitForTimeout(700);
    const start = await goals(box);
    check(name + ': the start is not the solution', start.ok.includes(false) && !start.won, JSON.stringify(start));
    if (key === 'sum') { if (SHOTS) await page.screenshot({ path: join(SHOTS, d.id + '-sum.png') }); return; }
    for (let i = 1; i <= t.hints.length; i++) {
      await box.locator('[data-do="tip"]').click();
      check(name + ': hint ' + i, (await box.locator('.les-tips p').count()) === i);
    }
    await box.locator('[data-do="solve"]').click();
    await page.waitForFunction(() => document.querySelector('.les-p.k-task .les-won').innerText.trim(), null, { timeout: 6000 }).catch(() => {});
    const end = await goals(box);
    check(name + ': the solution solves it', end.ok.every(Boolean) && !!end.won, JSON.stringify(end.ok) + ' ' + t.ok.filter((o, i) => !end.ok[i]).map((o) => o.t).join(' | '));
    if (SHOTS) await page.screenshot({ path: join(SHOTS, d.id + '-' + key + '.png') });
    const take = await page.evaluate(() => document.querySelectorAll('.les-p.k-take').length);
    check(name + ': 25° and 38%, with no space', !end.says.some((x) => /\s[°%]/.test(x)), end.says.join(' | '));
    check(name + ': three things to take', take === 3, String(take));
  } catch (e) { check(name, false, said(e)); }
  check(name + ': no errors', !errors.length, errors.join(' | '));
  await ctx.close();
}

/* on a phone a challenge is solved on the whole screen: its main button opens the simulation there, with what is asked for in sight,
   upright and with the phone on its side, and the way back leads to the same place */
async function whole(d) {
  const errors = [], { ctx, page } = await open('#/lesson/' + d.id + '/' + Object.keys(d.topics)[0], PHONE, errors);
  let solved = false;
  try {
    for (const [key, t] of Object.entries(d.topics).filter((x) => x[1].task).map(([k, x]) => [k, x.task]).concat(d.task ? [['sum', d.task]] : [])) {
      const name = d.id + '/' + key + ', the whole screen of a phone';
      await page.setViewportSize(PHONE.viewport);
      await page.evaluate((h) => { location.hash = h; }, '#/lesson/' + d.id + '/' + (key === 'sum' ? 'sum/s3' : key));
      await page.waitForFunction((g) => { const e = document.querySelector('.les-p.k-task .les-goals'); return e && e.textContent.replace(/\u2060/g, '').replace(/\s+/g, ' ').includes(g); }, t.ok[0].t.replace(/[\u2066\u2069]/g, ''));
      /* rolled to by a hand, so that the button is in sight: what is read then may still be the passage above it, or the page may still be rolling */
      const button = page.locator('.les-p.k-task .les-whole').first(), far = () => button.evaluate((e) => { const r = document.querySelector('.les-roll'), d = e.getBoundingClientRect().top - r.clientHeight * 0.7; r.scrollTop += d; return Math.abs(d); });
      for (let i = 0; i < 8 && (await far()) > 40; i++) await page.waitForTimeout(150);
      await button.tap();
      check(name + ': its simulation comes', await staged(page, t.sim), t.sim);
      for (const [how, size] of [['upright', PHONE.viewport], ['a small one', { width: 360, height: 640 }], ['on its side', { width: 844, height: 390 }]]) {
        await page.setViewportSize(size); await page.waitForTimeout(250);
        const at = await page.evaluate(() => {
          const r = (q) => { const b = document.querySelector(q).getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map(Math.round); }, inside = (b) => b[0] >= 0 && b[1] >= 0 && b[2] <= innerWidth && b[3] <= innerHeight && b[2] > b[0] && b[3] > b[1];
          const li = [...document.querySelectorAll('.les-mini li')], pic = r('.les-stage'), c = document.querySelector('iframe.les-stage').contentDocument.querySelector('figure.sim.on canvas').getBoundingClientRect(), on = (e) => { const b = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)); };
          return { pic, wide: pic[0] <= 0 && pic[2] >= innerWidth, tall: pic[3] - pic[1], canvas: [c.width, c.height].map(Math.round), back: inside(r('.les-shut')), goals: li.length, seen: li.filter((e) => { const b = e.getBoundingClientRect(); return inside([b.left, b.top, b.right, b.bottom]) && on(e); }).length };
        });
        check(name + ', ' + how + ': the simulation, what is asked for, and the way back', at.wide && at.tall >= size.height * 0.5 && at.canvas[1] >= 150 && at.back && at.goals === t.ok.length && at.seen === at.goals, JSON.stringify(at));
        if (SHOTS) await page.screenshot({ path: join(SHOTS, d.id + '-' + key + '-whole-' + size.width + '.png') });
      }
      await page.locator('.les-shut').tap();
      check(name + ': and back', await page.locator('.les-shut').isHidden() && await page.locator('.les-page.full').count() === 0);
      if (key === 'sum' || solved) continue;
      /* once in a chapter: the solution is asked for while the passage after the challenge is already the one that is read */
      solved = true; await page.setViewportSize(PHONE.viewport); await page.waitForTimeout(250);
      for (let i = 0; i < t.hints.length; i++) await page.locator('.les-p.k-task [data-do="tip"]').first().tap();
      const button2 = page.locator('.les-p.k-task [data-do="solve"]').first(), before = () => page.evaluate(() => { const n = document.querySelector('.les-p[data-now]'), k = document.querySelector('.les-p.k-task'); return n === k || !!(n.compareDocumentPosition(k) & 4); });
      await button2.evaluate((e) => { const r = document.querySelector('.les-roll'); r.scrollTop += e.getBoundingClientRect().top - r.clientHeight * 0.75; });
      await page.waitForTimeout(200); for (let i = 0; i < 90 && await before(); i++) { await page.evaluate(() => { document.querySelector('.les-roll').scrollTop += 10; }); await page.waitForTimeout(40); }
      const past = !(await before()); await button2.tap();
      await page.waitForFunction(() => document.querySelector('.les-p.k-task .les-won').textContent.trim(), null, { timeout: 6000 }).catch(() => {});
      const end = await goals(page.locator('.les-p.k-task').first());
      check(d.id + '/' + key + ', the solution, asked for from the passage after it', past && end.ok.every(Boolean), past + ' ' + JSON.stringify(end));
    }
  } catch (e) { check(d.id + ', the whole screen of a phone', false, said(e)); }
  check(d.id + ', the whole screen of a phone: no errors', !errors.length, errors.join(' | '));
  await ctx.close();
}

async function map(d, size, where, near = 2) {      /* near: how many pixels two of them may share. A phone on its side has so little room between its rows that a word of two lines touches the name above it */
  const errors = [], name = d.id + ' map, ' + where, { ctx, page } = await open('#/lesson/' + d.id + '/sum/s2', size, errors);
  try {
    await page.waitForSelector('.k-map .map-n .pw', { timeout: 10000 });
    await page.waitForTimeout(500);
    const bank = page.locator('.map-b [data-word]'), holes = d.map.nodes.filter((n) => n.hole), clue = () => page.evaluate(() => { const n = document.querySelector('.map-n.now'); return n && n.dataset.node; });
    check(name + ': a word for every empty circle', (await bank.count()) === holes.length);
    const first = await clue(), wrong = holes.find((n) => n.id !== first);
    await page.click(`.map-b [data-word="${wrong.id}"]`);
    check(name + ': a wrong word stays', (await bank.count()) === holes.length && (await clue()) === first);
    for (let i = 0; i < holes.length; i++) { const id = await clue(); if (!id) break; await page.click(`.map-b [data-word="${id}"]`); }
    check(name + ': the right words complete it', (await page.locator('.map-n.hole').count()) === 0);
    await page.waitForTimeout(400);
    const hits = await page.evaluate(([near, safe]) => {
      const out = [], box = (e, n) => { const r = e.getBoundingClientRect(); return { n, l: r.left + near, r: r.right - near, t: r.top + near, b: r.bottom - near }; };
      const nodes = [...document.querySelectorAll('.map-n')].flatMap((n) => [box(n.querySelector('.pw'), n.dataset.node), box(n.lastElementChild, n.dataset.node)]);
      const words = [...document.querySelectorAll('.map-l')].map((l, i) => box(l, 'line ' + l.textContent));
      const list = nodes.concat(words), over = (a, b) => a.n !== b.n && a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
      for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) if (over(list[i], list[j])) out.push(list[i].n + ' × ' + list[j].n);
      const wide = document.querySelector('.map').getBoundingClientRect();
      const side = safe && safe - 7;                                                                                                   /* beside a camera its letters count: the ground of a word goes on for 8 pixels at each side */
      for (const b of list) if (b.l < side + near - 1 || b.r > innerWidth - side - near + 1) out.push(b.n + ' leaves the screen');
      const seen = [...document.querySelectorAll('.map-l')].filter((l) => l.offsetWidth).map((l) => l.getBoundingClientRect());          /* and the head of every arrow is seen: no word stands on it */
      document.querySelectorAll('.map svg g').forEach((g, i) => { const h = g.lastElementChild.getBoundingClientRect(), x = h.left + h.width / 2, y = h.top + h.height / 2; if (seen.some((r) => x > r.left && x < r.right && y > r.top && y < r.bottom)) out.push('a word covers the arrow of ' + document.querySelectorAll('.map-l')[i].textContent); });
      for (const q of document.querySelectorAll('.map-n .pw')) {                                                                          /* and a number and its unit stand inside the line of their circle */
        const c = q.querySelector('circle'), o = c.getBoundingClientRect(), x = o.left + o.width / 2, y = o.top + o.height / 2, in_ = o.width / 2 - parseFloat(getComputedStyle(c).strokeWidth) * o.width / (4 * c.r.baseVal.value), g = document.createRange();
        for (const e of q.querySelectorAll('i>*')) {
          g.selectNodeContents(e); const up = parseFloat(getComputedStyle(e).fontSize) * .36;
          for (const r of e.textContent.trim() ? g.getClientRects() : []) { const m = (r.top + r.bottom) / 2, far = Math.max(...[r.left, r.right].flatMap((a) => [m - up, m + up].map((b) => Math.hypot(a - x, b - y)))); if (far > in_) out.push(`${e.textContent} passes its circle by ${(far - in_).toFixed(1)}`); }
        }
      }
      return { hits: [...new Set(out)], w: Math.round(wide.width), h: Math.round(wide.height) };
    }, [near, size.safe || 0]);
    check(name + ': nothing lies on anything', !hits.hits.length, hits.hits.join(', ') + ` (${hits.w}×${hits.h})`);
    await page.locator('.map-n').first().click();
    check(name + ': a circle says what to remember, and leads to its step', norm(await page.locator('.map-s').innerText()).includes(norm(d.map.nodes[0].say).slice(0, 12)) && (await page.locator('.map-s a[href*="/' + d.map.nodes[0].to + '"]').count()) === 1);
    if (SHOTS) await page.screenshot({ path: join(SHOTS, d.id + '-map-' + where.replace(/\W+/g, '') + '.png') });
  } catch (e) { check(name, false, said(e)); }
  check(name + ': no errors', !errors.length, errors.join(' | '));
  await ctx.close();
}

/* the numbers of a text, but for the small ones: a digit alone says nothing */
const numbers = (s) => [...new Set([...s.replace(/<[^>]+>|&[^;]+;/g, ' ').matchAll(/\d[\d,]*(?:\.\d+)?/g)].map((m) => m[0].replace(/,/g, '')).filter((x) => x.length > 1).map(Number))];
/* the worked examples of a topic that stand beside a simulation, in the order of the text: which one, its state, the numbers down to what the reader is asked to do alone,
   and what words before it have set in that simulation and its own state does not name */
const works = (t) => {
  const had = {};
  return t.parts.flatMap((x) => x.m).map((m) => {
    const v = m.on || m.v, s = m.s || null, was = had[v]; if (v && s) had[v] = { ...was, ...s };
    if (m.k !== 'work' || !v) return null;
    const h = m.h.split('class="xb-h">')[1];
    return { v, other: !!m.on, s, left: s ? Object.keys(was || {}).filter((k) => !(k in s)) : [], title: norm(h.split('</p>')[0].replace(/<[^>]+>/g, '')), n: numbers(h) };
  }).filter(Boolean);
};
async function examples(d, key, article) {
  const errors = [], name = d.id + '/' + key + (article ? ', an example in an article' : ', an example beside its simulation'), { ctx, page } = await open('#/lesson/' + d.id + '/' + key, article ? { ...LOW, read: 'article' } : { ...COMPUTER, words: true }, errors);
  try {
    const heads = await page.locator('.les-p').evaluateAll((l) => l.map((p) => (p.querySelector('.xworked>.xb-h') || {}).textContent || ''));
    for (const x of works(d.topics[key])) {
      const at = name + ': ' + x.title, p = page.locator('.les-p').nth(heads.findIndex((h) => norm(h) === x.title)); let frame = page.locator('iframe.les-stage');
      if (!article) check(at + ': its state does not depend on the way to it', !x.left.length, 'words before it in the topic have set ' + x.left.join(', ') + ' in ' + x.v + ', and a state changes only what it names: name them here too');
      if (article) {
        const has = await p.evaluate((p, [caps, v, other]) => {
          const flat = (s) => s.replace(/[\s\u2060-\u2069\u200e\u200f]/g, ''), figs = [...document.querySelectorAll('.les-fig')], box = p.querySelector('.xworked'), is = (f, id) => flat(f.querySelector('figcaption').textContent).startsWith(flat(caps[id])), b = box.getBoundingClientRect();
          const own = figs.find((f) => box.contains(f)), up = figs.filter((f) => is(f, v) && f.getBoundingClientRect().bottom <= b.top + 2).pop(), it = own || up, words = (a, z) => { const r = document.createRange(); r.setStartAfter(a); r.setEndBefore(z); return r.toString().trim().split(/\s+/).length; };
          let next = p.nextElementSibling, back = ''; while (next && !next.matches('.step,.k-task,.k-take') && !next.querySelector('.les-fig')) next = next.nextElementSibling;
          if (other && next && !next.matches('.step,.k-task,.k-take') && !is(next.querySelector('.les-fig'), v) && !next.querySelector('.apx-set,.x-try')) back = next.textContent.trim().slice(0, 40);
          return { at: figs.indexOf(it), right: !!it && is(it, v), given: !own || (own.previousElementSibling.tagName === 'P' && !own.previousElementSibling.matches('.xb-h') && !!own.nextElementSibling), far: own ? 0 : up ? Math.round(b.top - up.getBoundingClientRect().bottom) : -1, apart: own && up ? words(up, own) : 1000, back };
        }, [d.caps, x.v, x.other]);
        check(at + ': its figure stands in it, after what is given, or right above it', has.right && has.given && has.far < 600, JSON.stringify(has));
        check(at + ': the same figure does not stand twice, one close to the other', has.apart >= 50, has.apart + ' words');      /* AGAIN in maslul/lesson.js, which counts them a little differently */
        check(at + ': no figure comes back after it without a word about it', !has.back, has.back);
        if (has.at < 0) continue;
        frame = page.locator('.les-fig').nth(has.at).locator('iframe');
      }
      /* the reader comes to it */
      const roll = () => p.locator('.xworked').evaluate((e) => { const r = document.querySelector('.les-roll'), d = e.getBoundingClientRect().top - innerHeight * 0.3; r.scrollTop += d; return Math.abs(d); });
      for (let i = 0; i < 12 && (await roll()) > 6; i++) await page.waitForTimeout(120);
      await page.waitForTimeout(400);
      check(at + ': its simulation comes', await staged(page, x.v), x.v);
      const has = await says(frame, null, true);
      await says(frame, { show: x.v, state: null, fresh: true });
      if (!article) await frame.evaluate((f) => { f.contentWindow.drawn = []; });
      const want = await says(frame, { show: x.v, state: x.s, fresh: !x.s }, true);
      check(at + ': the simulation stands as the example says', has === want, JSON.stringify([has, want]));
      if (article) continue;
      const seen = numbers(want + ' ' + await frame.evaluate((f) => f.contentWindow.drawn.concat([...f.contentDocument.querySelectorAll('.sim.on button')].map((e) => e.textContent)).join(' ')));
      check(at + ': the simulation shows at least one of its numbers', x.n.some((n) => seen.some((y) => Math.abs(y - n) <= n * 0.03)), x.v + ' ' + JSON.stringify(x.s) + ', the example has ' + x.n.join(', ') + '. A link in its first paragraph (a.sim-set) sets the simulation to them');
    }
  } catch (e) { check(name, false, said(e)); }
  check(name + ': no errors', !errors.length, errors.join(' | '));
  await ctx.close();
}

/* the formulas of a topic whose letters can be pressed, in the order of the text */
const formulas = (t) => t.parts.flatMap((x) => x.m).flatMap((m) => [...(m.h || '').matchAll(/<div class="xeq"[^>]*data-f="([^"]+)"/g)].map((x) => x[1]));
/* does the text ask to do something in the same drawing after this formula, before it says anything new about it */
const asked = (t, id, sim) => { for (const x of t.parts) { const i = x.m.findIndex((m) => (m.h || '').includes('data-f="' + id + '"')); if (i >= 0) for (const m of x.m.slice(i + 1)) { if (m.s || (m.v && m.v !== sim)) break; if (m.k === 'try') return true; } } return false; };
async function letters(d, key, size, where, rows) {      /* rows: how many lines what a letter says may take */
  const errors = [], name = d.id + '/' + key + ', formulas ' + where, seen = new Set(), { ctx, page } = await open('#/lesson/' + d.id + '/' + key, size, errors), stage = page.locator('iframe.les-stage');
  try {
    for (const id of formulas(d.topics[key])) {
      const f = d.formulas[id], at = name + ', ' + id, q = page.locator('.xeq[data-f="' + id + '"]'), wrong = [], hint = await q.evaluate((q) => q.nextSibling.lastChild.firstChild.textContent);
      const roll = () => q.evaluate((q) => { const r = document.querySelector('.les-roll'), d = q.getBoundingClientRect().top - innerHeight * 0.55; r.scrollTop += d; return Math.abs(d); });
      for (let i = 0; i < 12 && (await roll()) > 6; i++) await page.waitForTimeout(120);
      if (f.sim) check(at + ': its simulation comes', await staged(page, f.sim), f.sim + ' (' + await instead(page) + ')');
      const look = () => q.evaluate((q) => {
        const x = q.nextSibling, l = x.lastChild, n = x.nextElementSibling || q.closest('.les-p').nextElementSibling;
        return { on: [...l.children].filter((e) => getComputedStyle(e).visibility === 'visible').map((e) => e.textContent), pressed: [...x.firstChild.children].flatMap((b, i) => (b.getAttribute('aria-pressed') === 'true' ? [i] : [])),
          marked: [...new Set([...q.querySelectorAll('.on')].map((e) => +e.getAttribute('data-l')))], rows: Math.round(l.offsetHeight / parseFloat(getComputedStyle(l).lineHeight)), at: [q, l, n].map((e) => Math.round(e.getBoundingClientRect().top)) };
      });
      const press = async (i) => { const [x, y] = await q.locator('[data-l="' + i + '"]').first().evaluate((e) => { const b = e.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }); await (size.hasTouch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y)); };
      const rest = await look(), want = [], base = f.base && await says(stage, { show: f.sim, state: f.base }); let now = f.sim ? await says(stage) : '';
      for (const l of f.letters) want.push(l.set ? await says(stage, { show: f.sim, state: { ...f.base, ...l.set } }) : null);
      if (base) now = await says(stage, { show: f.sim, state: f.base });
      const is = async (i, say) => {      /* after a press: i, the letter that is lit now (-1: none), and what the drawing should say */
        const a = await look(), l = f.letters[i], line = l ? l.n + ': ' + l.t : hint, has = f.sim ? await says(stage) : '', lit = i < 0 ? [] : [i];
        if (a.on.length !== 1 || norm(a.on[0]) !== norm(line.replace(/<[^>]+>/g, ''))) wrong.push('the line says ' + JSON.stringify(a.on) + ' and not ' + JSON.stringify(line));
        if (String(a.pressed) !== String(lit) || String(a.marked) !== String(lit)) wrong.push('lit are ' + a.pressed + ' and ' + a.marked + ', not ' + lit);
        if (String(a.at) !== String(rest.at)) wrong.push('something moved: ' + rest.at + ' to ' + a.at);
        if (has !== say) wrong.push((l ? l.l : 'no letter') + ': the drawing says ' + JSON.stringify(has) + ' and not ' + JSON.stringify(say));
      };
      check(at + ': room for ' + rows + (rows > 1 ? ' lines' : ' line'), rest.rows <= rows, String(rest.rows));
      let moved = false;
      for (let i = 0; i < f.letters.length; i++) {
        const l = f.letters[i]; await press(i); if (l.set) now = want[i]; else if (moved) now = base; moved = !!l.set; await is(i, now);
        if (!seen.has(l.c)) { seen.add(l.c); wrong.push(...(await page.evaluate(FAINT)).filter((x) => /math|\(m\w+|\(b/.test(x))); }
      }
      await press(f.letters.length - 1); if (moved) now = base; await is(-1, now);
      if (seen.keyboard !== 1) {                                 /* once in a topic: with the keys, where the letter is marked before it is pressed */
        seen.keyboard = 1; await q.evaluate((q) => q.nextSibling.firstChild.firstChild.focus());
        const at0 = await q.locator('.at').count(); await page.keyboard.press('Enter'); if (f.letters[0].set) now = want[0]; await is(0, now); await page.keyboard.press('Enter'); if (f.letters[0].set) now = base; await is(-1, now);
        if (!at0) wrong.push('the letter whose button has the focus is not marked');
      }
      check(at + ': every letter says what it is, and the simulation shows it', !wrong.length, wrong.slice(0, 4).join(' | '));
      const to = f.letters.findIndex((l) => Object.keys(l.set || {}).length);
      if (to >= 0 && asked(d.topics[key], id, f.sim)) {
        await press(to); const left = await says(stage);
        await turnTo(page, 'try');
        const has = await says(stage), a = await look();
        check(at + ': the request after it begins from the state that the text knows', left === want[to] && has === base && !a.pressed.length, JSON.stringify([left, has, a.pressed]));
      }
      if (SHOTS) await page.screenshot({ path: join(SHOTS, d.id + '-' + key + '-' + id + '-' + size.viewport.width + '.png') });
    }
  } catch (e) { check(name, false, said(e)); }
  check(name + ': no errors', !errors.length, errors.join(' | '));
  await ctx.close();
}

/* four at a time: every one is a page of its own */
const jobs = [];
for (const d of all) {
  for (const [key, t] of Object.entries(d.topics)) if (formulas(t).length) { jobs.push(() => letters(d, key, COMPUTER, 'on a computer', 2)); jobs.push(() => letters(d, key, { ...PHONE, day: true }, 'on a phone, by day', 2)); }
  for (const [key, t] of Object.entries(d.topics)) if (works(t).length) { jobs.push(() => examples(d, key)); jobs.push(() => examples(d, key, true)); }
  for (const [key, t] of Object.entries(d.topics)) if (t.task) jobs.push(() => challenge(d, key, t.task));
  if (d.task) jobs.push(() => challenge(d, 'sum', d.task));
  jobs.push(() => whole(d));
  if (d.map) { jobs.push(() => map(d, COMPUTER, 'computer')); jobs.push(() => map(d, LOW, 'low window')); jobs.push(() => map(d, PHONE, 'phone')); jobs.push(() => map(d, SIDE, 'phone on its side', 4)); }
}
await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) await jobs.shift()(); }));
await browser.close();
server.close();
console.log(`guide: ${all.map((d) => d.id).join(', ') || 'no chapter has one'}. ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
