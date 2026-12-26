/* How a browser check walks a lesson (maslul/lesson.js): one long scroll of passages, all of them on the page from the start, and
   one of them read at a time. Every check that has to learn something on its way uses these, so a change in the screen is followed
   in one place. */

export const NOW = '.les-p[data-now]';                                       /* the passage that is read */
export const norm = (t) => String(t || '').replace(/[\u2060\u2066\u2068\u2069]/g, '').replace(/\s+/g, ' ').trim();      /* the words alone: without the signs that hold a word on one line, and an English name in its order */
export const at = (page) => page.evaluate(() => { const e = document.querySelector('.les-p[data-now]'); return e ? (/\bk-([a-z]+)/.exec(e.className) || [])[1] : null; });      /* its kind: film, cover, say, guess, ask, quiz... */

/* From the home of a course into one of its chapters, the way a learner goes: a press turns the wheel to its window, and a press on
   the window in the middle goes in. The second press waits until the wheel stands: a robot that presses on a moving thing looks
   for it again, and turns the wheel by itself. */
export async function intoChapter(page, ch) {
  const win = page.locator(`.chs button[data-ch="${ch}"]`);
  await win.waitFor();
  if (!(await win.evaluate((b) => b.classList.contains('on')))) await win.click();
  await page.waitForFunction((id) => {
    const b = document.querySelector(`.chs button[data-ch="${id}"]`), r = b.getBoundingClientRect(), at = Math.round(r.left) + ',' + Math.round(r.top), w = window;
    if (w.__wheelAt !== at) { w.__wheelAt = at; w.__wheelSince = performance.now(); }
    return b.classList.contains('on') && performance.now() - w.__wheelSince > 150;
  }, ch, { polling: 'raf', timeout: 10000 });
  await win.click();
  await page.waitForSelector('.les-page[data-k]', { timeout: 15000 });
}

/* Until the page stands: where the device allows motion, a press that leads somewhere rolls there. The page answers a scroll in a frame
   of its own, and under the clock of the checks (page.clock) that frame is a timer, which a busy machine runs late. So a moment with
   no change is not enough: the page has also had two frames of its own since the last one, and has answered. */
export const still = (page) => page.waitForFunction(() => {
  const r = document.querySelector('.les-roll'), w = window, at = r && [r.scrollTop, [...r.querySelectorAll('.les-p')].findIndex((p) => p.hasAttribute('data-now')), document.querySelector('.les-page').classList.contains('leap')].join();
  if (w.__rollAt !== at) { w.__rollAt = at; w.__rollSince = performance.now(); w.__rollFrames = 0; }
  const since = w.__rollSince; requestAnimationFrame(() => { if (w.__rollSince === since) w.__rollFrames++; });
  return !!r && w.__rollFrames > 1 && performance.now() - since > 120;
}, null, { polling: 'raf', timeout: 10000 });

/* Until the place of the reader is in the address. The screen writes it a moment after they came to rest (rest() in lesson.js), and on
   a busy machine that moment is longer: a check that compares addresses waits for it, and not for a number of milliseconds. */
export const kept = (page) => page.waitForFunction(() => {
  const part = document.querySelector('.les-prog [aria-current]');
  return ((/\/s(\d+)$/.exec(location.hash) || [])[1] || '0') === (part ? part.dataset.n : '0');
}, null, { polling: 'raf', timeout: 10000 });

/* Reads on, passage by passage, with the arrow key, until one of a kind is read (guess, see, ask, task, take, quiz, score, next, plan,
   map, exam), or one that shows what is looked for (a selector). Nothing is answered on the way: whoever scrolls on is free to.
   false: the screen came to its end without one. */
export async function turnTo(page, kind, holds = '') {
  await page.waitForSelector(NOW, { state: 'attached', timeout: 15000 });
  const got = await page.evaluate(([kind, holds]) => {
    const roll = document.querySelector('.les-roll'), now = () => document.querySelector('.les-p[data-now]');
    for (let i = 0; i < 600; i++) {
      const el = now(), y = roll.scrollTop;
      if ((!kind || el.classList.contains('k-' + kind)) && (!holds || [...el.querySelectorAll(holds)].some((x) => x.checkVisibility()))) return true;
      roll.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }));
      if (now() === el && roll.scrollTop === y) return false;
    }
    return false;
  }, [kind, holds]);
  await still(page);
  return got;
}

/* Answers the question that is read. pool: the questions it may be; how: right, wrong, reveal ("show me") */
export async function answer(page, pool, how = 'right') {
  const box = page.locator(NOW + ' .ck'), t = norm(await box.locator('.q-t').innerText()), q = pool.find((x) => norm(x.q) === t);
  if (!q) throw new Error('a question that is not in the chapter: ' + t);
  if (how === 'reveal') await box.locator('[data-show]').click();
  else if (q.type === 'num') { await box.locator('.numin input').fill(how === 'right' ? String(q.answer) : '987654'); await box.locator('[data-check], [data-do="on"]').click(); }
  else await box.locator('.opt[data-opt="' + (how === 'right' ? q.ok : (q.ok + 1) % q.options.length) + '"]').click();
  return q;
}

/* The short quiz that closes a topic, from its first question to its result, wherever the reader is before it (or in it). pool: the
   questions it may ask, those that come back from an earlier topic among them. How many questions it asked. */
export async function takeQuiz(page, pool, how = 'right') {
  if (!(await turnTo(page, 'quiz'))) throw new Error('no quiz on this screen');
  const n = await page.locator('.les-p.k-quiz').count();
  for (let j = 0; j < n; j++) {
    if (!(await turnTo(page, 'quiz', '[data-bq="' + j + '"]'))) throw new Error('question ' + (j + 1) + ' of the quiz is not on the way');
    await answer(page, pool, how);
  }
  if (!(await turnTo(page, 'score'))) throw new Error('the quiz has no result');
  await page.click(NOW + ' [data-do="send"]');
  await page.waitForSelector(NOW + ' .les-score');
  return n;
}
