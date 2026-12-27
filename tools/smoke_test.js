#!/usr/bin/env node
/* Smoke test for one built chapter page. Opens site/<course>/<slug>/index.html in headless Chromium and checks that:
   - the page loads with no console errors and makes no network requests
   - every simulation and glossary visual mounts, draws something, and survives its controls at min / max / middle
   - no readout shows NaN, undefined or Infinity, and no formula or name in what the drawings write is read backwards (tools/order.mjs)
   - every inline check, every topic quiz and the exam can be run end to end (skipped with --sims-only)
   Screenshots of every simulation go to <chapter-dir>/qa/shots/ (not committed).
   Usage: node tools/smoke_test.js <slug> [--course apollo] [--sims-only] [--no-shots] */
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const slug = args.find(a => !a.startsWith('--'));
const course = args.includes('--course') ? args[args.indexOf('--course') + 1] : 'apollo';
const simsOnly = args.includes('--sims-only'), noShots = args.includes('--no-shots');
if (!slug) { console.error('usage: node tools/smoke_test.js <slug> [--sims-only] [--no-shots]'); process.exit(2); }
const root = path.resolve(__dirname, '..');
const pagePath = path.join(root, 'site', course, slug, 'index.html');
const shots = path.join(root, 'courses', course, 'chapters', slug, 'qa', 'shots');

/* Runs inside the page, on one simulation figure. */
async function exerciseSim(f) {
  const out = { missing: !!f.querySelector('.sim-missing'), canvases: 0, blank: 0, bad: [], controls: 0 };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const text = () => (f.querySelector('.sim-controls') || f).innerText;
  const check = label => {
    const t = text(); hearAll(f);
    if (/NaN|undefined|Infinity/.test(t)) out.bad.push(label + ': "' + (t.match(/.{0,30}(NaN|undefined|Infinity).{0,20}/) || [''])[0].replace(/\s+/g, ' ') + '"');
  };
  const blankCount = () => {
    let blank = 0;
    f.querySelectorAll('canvas').forEach(c => {
      const g = c.getContext('2d'), w = c.width, h = c.height;
      if (!w || !h) { blank++; return; }
      const d = g.getImageData(0, 0, w, h).data, seen = new Set();
      for (let i = 0; i < d.length; i += 4 * 97) {
        if (d[i + 3] > 8) seen.add((d[i] >> 3) + ',' + (d[i + 1] >> 3) + ',' + (d[i + 2] >> 3));
        if (seen.size > 2) break;
      }
      if (seen.size < 2) blank++;
    });
    return blank;
  };
  out.canvases = f.querySelectorAll('canvas').length;
  await sleep(120); out.blank = blankCount(); check('initial');
  for (const r of f.querySelectorAll('input[type=range]')) {
    out.controls++;
    const min = +r.min, max = +r.max, keep = r.value;
    const ctl = r.closest('.ctl'), nameEl = ctl ? ctl.querySelector('.ctl-name') : null, name = nameEl ? nameEl.textContent : '';
    for (const v of [min, max, (min + max) / 2, keep]) {
      r.value = v; r.dispatchEvent(new Event('input', { bubbles: true }));
      await sleep(40); check('slider "' + name + '" = ' + v);
    }
  }
  for (const b of f.querySelectorAll('.sim-btn')) {
    out.controls++; b.click(); await sleep(60); check('button "' + b.textContent + '"'); b.click(); await sleep(40);
  }
  await sleep(150);
  if (blankCount() && !out.blank) out.blank = 1;
  return out;
}

/* Runs inside the page, on one question card container: commits some answer. */
function answerOne(n) {
  const o = n.querySelector('.q-opt:not(:disabled)'), num = n.querySelector('input[type=number]:not(:disabled)'), ta = n.querySelector('textarea');
  if (o) o.click();
  else if (num) { num.value = '1'; num.dispatchEvent(new Event('input', { bubbles: true })); const b = n.querySelector('.q .btn'); if (b) b.click(); }
  else if (ta) {
    const b = n.querySelector('.q .btn'); if (b && !b.disabled) b.click();
    const g = Array.from(n.querySelectorAll('.sim-btn')).find(x => x.textContent === 'ידעתי'); if (g) g.click();
  }
}

(async () => {
  if (!fs.existsSync(pagePath)) { console.error('not built: ' + pagePath); process.exit(2); }
  if (!noShots) fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [], warns = [];
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('request', r => { if (/^https?:/.test(r.url())) errors.push('network request (must be none): ' + r.url()); });
  const { ear, reader } = await import('./order.mjs'); await page.addInitScript(ear);
  await page.goto('file://' + pagePath);
  await page.waitForTimeout(600);

  // answer every inline check; this also unlocks the predict-gated simulations
  const nChecks = await page.evaluate(`(${answerAll.toString()})(${answerOne.toString()})`);
  const locked = await page.evaluate(() => document.querySelectorAll('figure.sim.locked').length);
  if (locked) errors.push(locked + ' simulation(s) still locked after answering all checks');

  // simulations
  const figs = await page.$$('figure.sim[data-sim]');
  for (const fig of figs) {
    const id = await fig.getAttribute('data-sim');
    await fig.scrollIntoViewIfNeeded(); await page.waitForTimeout(350);
    await page.waitForFunction(n => n.querySelector('canvas, .sim-missing'), fig, { timeout: 8000 }).catch(() => {});
    const res = await fig.evaluate(exerciseSim);
    if (res.missing) errors.push(`sim ${id}: missing or crashed`);
    if (!res.canvases) warns.push(`sim ${id}: no canvas`);
    if (res.blank) errors.push(`sim ${id}: a canvas is blank`);
    res.bad.forEach(b => errors.push(`sim ${id}: bad value on screen after ${b}`));
    if (!res.controls) warns.push(`sim ${id}: no controls (a simulation should be an experiment, not a picture)`);
    if (!noShots) await fig.screenshot({ path: path.join(shots, id + '.png') }).catch(() => {});
  }
  // links in the text that drive a simulation
  const setLinks = await page.evaluate(() => { let n = 0; document.querySelectorAll('a.sim-set').forEach(a => { a.click(); n++; }); return n; });
  // glossary visuals
  await page.evaluate(() => document.body.classList.add('gloss-open'));
  const viz = await page.$$('.gl-viz');
  let vizBad = 0;
  for (const v of viz) {
    await v.scrollIntoViewIfNeeded(); await page.waitForTimeout(150);
    // it is mounted when it comes into view; a machine without a graphics card, busy with a chapter in three dimensions, needs longer
    await page.waitForFunction(n => n.querySelector('canvas, .sim-missing'), v, { timeout: 8000 }).catch(() => {});
    const ok = await v.evaluate(n => !!n.querySelector('canvas') && !n.querySelector('.sim-missing'));
    if (!ok) vizBad++;
  }
  if (vizBad) errors.push(vizBad + ' glossary visual(s) failed to mount');
  // what the drawings wrote, on their canvases and beside them
  const said = await page.evaluate(() => Array.from(window.said.values())), read = await reader(browser);
  errors.push(...await read.evaluate(L => L.flatMap(([id, way, html]) => backwards(html, way, true).map(x => `${id}: read backwards: ${x}`)), said)); await read.close();
  // every marked term must open a glossary card
  const deadTerms = await page.evaluate(() => Array.from(document.querySelectorAll('.term[data-term]')).filter(t => !document.getElementById('gl-' + t.dataset.term)).map(t => t.dataset.term));
  if (deadTerms.length) errors.push('terms without a glossary card: ' + Array.from(new Set(deadTerms)).join(', '));

  let quizRun = 0, examRun = false;
  if (!simsOnly) {
    const quizzes = await page.$$('.quiz[data-quiz]');
    for (const z of quizzes) {
      const zid = await z.getAttribute('data-quiz');
      const start = await z.$('button.btn');
      if (!start) { errors.push('quiz ' + zid + ': not rendered (' + (await z.innerText()).slice(0, 40) + ')'); continue; }
      await start.click();
      for (let i = 0; i < 24; i++) {
        if (await z.evaluate(n => !!n.querySelector('.score'))) break;
        await z.evaluate(answerOne);
        await page.waitForTimeout(40);
        await z.evaluate(n => { const bs = Array.from(n.children).filter(c => c.matches('button.btn')); const b = bs[bs.length - 1]; if (b && !b.disabled) b.click(); });
      }
      if (await z.evaluate(n => !!n.querySelector('.score'))) quizRun++; else errors.push('quiz ' + zid + ': did not reach a score');
    }
    const exam = await page.$('.exam');
    if (exam) {
      const start = await exam.$('button.btn');
      if (start) {
        await start.click(); await page.waitForTimeout(100);
        await exam.evaluate(n => {
          n.querySelectorAll('.q').forEach(q => { const o = q.querySelector('.q-opt'); if (o) o.click(); });
          const bs = Array.from(n.children).filter(c => c.matches('button.btn')); bs[bs.length - 1].click();
        });
        examRun = await exam.evaluate(n => !!n.querySelector('.score'));
      }
      if (!examRun) errors.push('exam: did not reach a score');
    } else warns.push('no exam block on the page');
    /* the topbar "תרגול" button leads to the course's daily practice page (built by the whole-site build) */
    if (!(await page.$('#btn-review'))) errors.push('no practice button in the top bar');
    else if (!fs.existsSync(path.join(root, 'site', course, 'practice', 'index.html'))) warns.push('practice page not built yet (run the whole-site build)');
  }
  if (!noShots) {
    await page.evaluate(() => { document.querySelector('#modal').classList.remove('open'); window.scrollTo(0, 0); });
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(shots, '_top.png') });
  }
  await browser.close();
  const uniq = Array.from(new Set(errors));
  console.log(`smoke ${slug}: ${figs.length} sims, ${viz.length} glossary visuals, ${said.length} lines in them, ${nChecks} checks, ${setLinks} sim links, ${quizRun} quizzes run, exam ${examRun ? 'run' : 'not run'}`);
  warns.forEach(w => console.log('warning', w));
  uniq.forEach(e => console.log('ERROR  ', e));
  console.log(`${uniq.length} errors, ${warns.length} warnings`);
  process.exit(uniq.length ? 1 : 0);
})();

/* Runs inside the page: answers every inline check. Receives answerOne as source because functions do not cross the bridge. */
function answerAll(answerOneFn) {
  let n = 0;
  document.querySelectorAll('.check').forEach(c => { answerOneFn(c); n++; });
  return n;
}
