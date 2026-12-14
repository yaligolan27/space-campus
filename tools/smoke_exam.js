#!/usr/bin/env node
/* Smoke test for the part exam pages and for the course page that links to them.
   For every part of the course that has an exam: opens site/<course>/exam-<part id>/index.html at desktop and phone width, and checks that
   - the page loads with no console errors and makes no network requests
   - a part with no built chapters shows the "not open yet" state and no start button
   - a part with built chapters runs end to end twice: once answering every question correctly (score 100, stored as passed),
     once leaving one question open (the warning shows, the second click submits)
   - the sample holds the same number of questions from every ready chapter (within one)
   - the result is stored under campus:<exam id>:exam as { score, best, passed, day }
   - the page does not scroll sideways at 360 px
   Then opens the course page and checks that every part shows its exam station.
   Usage: node tools/smoke_exam.js [--course apollo] [--shots <dir>] */
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');

const args = process.argv.slice(2);
const course = args.includes('--course') ? args[args.indexOf('--course') + 1] : 'apollo';
const shots = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null;
const root = path.resolve(__dirname, '..');
const cj = JSON.parse(fs.readFileSync(path.join(root, 'courses', course, 'course.json'), 'utf8'));

(async () => {
  const errors = [], notes = [];
  const browser = await chromium.launch();
  if (shots) fs.mkdirSync(shots, { recursive: true });
  for (const part of cj.parts.filter(p => p.exam)) {
    const file = path.join(root, 'site', course, 'exam-' + part.id, 'index.html');
    if (!fs.existsSync(file)) { errors.push(part.exam.id + ': page not built'); continue; }
    for (const vp of [{ width: 1280, height: 900 }, { width: 360, height: 740 }]) {
      const tag = part.exam.id + ' @' + vp.width;
      const ctx = await browser.newContext({ viewport: vp }), page = await ctx.newPage();
      page.on('console', m => { if (m.type() === 'error') errors.push(tag + ': console: ' + m.text()); });
      page.on('pageerror', e => errors.push(tag + ': page error: ' + e.message));
      page.on('request', r => { if (!r.url().startsWith('file:') && !r.url().startsWith('data:')) errors.push(tag + ': network request: ' + r.url()); });
      await page.goto('file://' + file); await page.waitForTimeout(150);
      const info = await page.evaluate(() => { const D = JSON.parse(document.getElementById('exam-data').textContent); return { ready: D.chapters.filter(c => c.built && c.pool.length).length, count: D.exam.count, pool: Object.keys(D.questions).length }; });
      const start = await page.$('.part-exam button.btn');
      if (!info.ready) {
        if (start) errors.push(tag + ': a start button shows although no chapter is ready');
        if (shots && vp.width === 1280) await page.screenshot({ path: path.join(shots, part.exam.id + '-closed.png') });
        notes.push(tag + ': not open yet'); await ctx.close(); continue;
      }
      if (!start) { errors.push(tag + ': no start button'); await ctx.close(); continue; }
      if (shots) await page.screenshot({ path: path.join(shots, part.exam.id + '-home-' + vp.width + '.png'), fullPage: true });

      /* run 1: every answer correct */
      await start.click(); await page.waitForTimeout(150);
      const run = await page.evaluate(() => {
        const cards = Array.from(document.querySelectorAll('.part-exam .q')), per = {};
        cards.forEach(c => {
          const q = c._q; per[c._c.n] = (per[c._c.n] || 0) + 1;
          if (q.type === 'numeric') { const i = c.querySelector('input'); i.value = String(q.answer); i.dispatchEvent(new Event('input', { bubbles: true })); }
          else { const norm = h => { const d = document.createElement('div'); d.innerHTML = h; return d.innerHTML; }; const texts = (q.options || []).filter(o => o.correct).map(o => norm(o.text)); const b = Array.from(c.querySelectorAll('.q-opt')).find(x => texts.some(t => x.innerHTML === t)) || null; if (b) b.click(); else c.dataset.nokey = '1'; }
        });
        return { n: cards.length, per, nokey: cards.filter(c => c.dataset.nokey).length, timer: (document.querySelector('.timer') || {}).textContent || '', wide: document.documentElement.scrollWidth - document.documentElement.clientWidth };
      });
      if (run.n !== Math.min(info.count, info.pool)) errors.push(tag + ': ' + run.n + ' questions shown, expected ' + Math.min(info.count, info.pool));
      const per = Object.values(run.per); if (Math.max(...per) - Math.min(...per) > 1) errors.push(tag + ': uneven sample per chapter: ' + JSON.stringify(run.per));
      if (run.nokey) errors.push(tag + ': ' + run.nokey + ' questions with no correct option found');
      if (!/\d+:\d\d/.test(run.timer)) errors.push(tag + ': timer does not show');
      if (run.wide > 1) errors.push(tag + ': page scrolls sideways by ' + run.wide + ' px during the exam');
      if (shots) await page.screenshot({ path: path.join(shots, part.exam.id + '-run-' + vp.width + '.png') });
      await page.waitForTimeout(50);
      const prog = await page.evaluate(() => document.querySelector('.exam-prog').textContent);
      if (!prog.includes(String(run.n))) errors.push(tag + ': progress counter shows "' + prog + '"');
      await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.part-exam > button.btn')); b[b.length - 1].click(); });
      await page.waitForTimeout(100);
      const res1 = await page.evaluate(id => ({ score: (document.querySelector('.score') || {}).textContent || '', stored: JSON.parse(localStorage.getItem('campus:' + id + ':exam') || 'null'), wide: document.documentElement.scrollWidth - document.documentElement.clientWidth }), part.exam.id);
      if (!/100/.test(res1.score)) errors.push(tag + ': all-correct run did not score 100: "' + res1.score + '"');
      if (!res1.stored || res1.stored.score !== 1 || res1.stored.best !== 1 || res1.stored.passed !== true || typeof res1.stored.day !== 'number') errors.push(tag + ': stored result is wrong: ' + JSON.stringify(res1.stored));
      if (res1.wide > 1) errors.push(tag + ': result page scrolls sideways by ' + res1.wide + ' px');

      /* run 2: one wrong, one left open */
      const again = await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.part-exam button.btn')).find(b => b.textContent.includes('מבחן תרגול נוסף')); if (b) b.click(); return !!b; });
      if (!again) { errors.push(tag + ': no retake button on the result page'); await ctx.close(); continue; }
      await page.waitForTimeout(150);
      await page.evaluate(() => {
        const cards = Array.from(document.querySelectorAll('.part-exam .q'));
        cards.forEach((c, i) => {
          if (i === 0) return;                                        /* left open */
          const q = c._q;
          if (q.type === 'numeric') { const inp = c.querySelector('input'); inp.value = String(i === 1 ? q.answer * 3 + 7 : q.answer); inp.dispatchEvent(new Event('input', { bubbles: true })); }
          else { const norm = h => { const d = document.createElement('div'); d.innerHTML = h; return d.innerHTML; }; const texts = (q.options || []).filter(o => o.correct).map(o => norm(o.text)); const all = Array.from(c.querySelectorAll('.q-opt')); (i === 1 ? all.find(x => !texts.includes(x.innerHTML)) : all.find(x => texts.includes(x.innerHTML))).click(); }
        });
        const b = Array.from(document.querySelectorAll('.part-exam > button.btn')); b[b.length - 1].click();
      });
      await page.waitForTimeout(80);
      const warn = await page.evaluate(() => ({ warn: document.querySelector('.exam-warn').textContent, score: !!document.querySelector('.score') }));
      if (warn.score || !warn.warn) errors.push(tag + ': no warning before submitting with an open question');
      await page.evaluate(() => { const b = Array.from(document.querySelectorAll('.part-exam > button.btn')); b[b.length - 1].click(); });
      await page.waitForTimeout(100);
      const res2 = await page.evaluate(id => ({ score: (document.querySelector('.score') || {}).textContent || '', wrong: document.querySelectorAll('.part-exam .q').length, links: Array.from(document.querySelectorAll('.part-exam .q-fb a')).map(a => a.getAttribute('href')), rows: document.querySelectorAll('table.breakdown tr').length, stored: JSON.parse(localStorage.getItem('campus:' + id + ':exam') || 'null') }), part.exam.id);
      const want = Math.round(100 * (run.n - 2) / run.n);
      if (!res2.score.includes(String(want))) errors.push(tag + ': second run scored "' + res2.score + '", expected ' + want);
      if (res2.wrong !== 2) errors.push(tag + ': ' + res2.wrong + ' questions listed for review, expected 2');
      if (res2.rows !== info.ready + 1) errors.push(tag + ': breakdown has ' + (res2.rows - 1) + ' chapters, expected ' + info.ready);
      if (!res2.stored || res2.stored.best !== 1 || res2.stored.passed !== true || Math.abs(res2.stored.score - (run.n - 2) / run.n) > 1e-9) errors.push(tag + ': stored result after second run is wrong: ' + JSON.stringify(res2.stored));
      for (const href of res2.links) { const f = path.resolve(path.dirname(file), href.split('#')[0]); if (!fs.existsSync(f)) errors.push(tag + ': link to a missing page: ' + href); }
      if (shots) await page.screenshot({ path: path.join(shots, part.exam.id + '-result-' + vp.width + '.png'), fullPage: true });
      notes.push(tag + ': ' + run.n + ' questions, per chapter ' + JSON.stringify(run.per));
      await ctx.close();
    }
  }
  /* the course map shows one exam station per part */
  for (const vp of [{ width: 1280, height: 900 }, { width: 360, height: 740 }]) {
    const ctx = await browser.newContext({ viewport: vp }), page = await ctx.newPage();
    page.on('console', m => { if (m.type() === 'error') errors.push('course page @' + vp.width + ': console: ' + m.text()); });
    page.on('pageerror', e => errors.push('course page @' + vp.width + ': page error: ' + e.message));
    await page.goto('file://' + path.join(root, 'site', course, 'index.html')); await page.waitForTimeout(200);
    /* the course page is the course map: every part exam is a station on the line, and opening it shows the way into the exam */
    const st = await page.evaluate(async () => {
      const links = [], stations = Array.from(document.querySelectorAll('.mp-st.xm'));
      for (const b of stations) {
        if (b.getAttribute('aria-expanded') !== 'true') b.click();
        await new Promise(r => setTimeout(r, 60));
        const a = document.querySelector('#mp-detail .md-side a.btn');
        if (a) links.push(a.getAttribute('href'));
      }
      return { n: stations.length, links: links, wide: document.documentElement.scrollWidth - document.documentElement.clientWidth };
    });
    if (st.n !== cj.parts.filter(p => p.exam).length) errors.push('course page @' + vp.width + ': ' + st.n + ' exam stations');
    if (st.wide > 1) errors.push('course page @' + vp.width + ': scrolls sideways by ' + st.wide + ' px');
    for (const href of st.links) if (!fs.existsSync(path.join(root, 'site', course, href))) errors.push('course page: exam link to a missing page: ' + href);
    if (!st.links.length) errors.push('course page @' + vp.width + ': no exam station leads to an exam page');
    if (shots) await page.screenshot({ path: path.join(shots, 'course-' + vp.width + '.png'), fullPage: true });
    await ctx.close();
  }
  await browser.close();
  notes.forEach(n => console.log(n));
  const uniq = Array.from(new Set(errors));
  uniq.forEach(e => console.log('ERROR  ', e));
  console.log(`${uniq.length} errors`);
  process.exit(uniq.length ? 1 : 0);
})();
