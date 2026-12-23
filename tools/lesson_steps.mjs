/* How a browser check walks the screen of a lesson (maslul/lesson.js): one passage on the screen, one button at its foot.
   Every check that has to learn something on its way uses these, so a change in the screen is followed in one place. */

export const BTN = '.les-page .les-foot [data-act="0"]';                    /* the button of the passage that is on the screen */
export const norm = (t) => String(t || '').replace(/\s+/g, ' ').trim();
export const at = (page) => page.getAttribute('.les-page', 'data-k');        /* the kind of that passage */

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

/* Turns the passages of this screen until one of a kind is on it (guess, see, ask, take, recall, quiz, exam, can). A question on
   the way is answered with "show me". false: the screen came to its end without one. */
export async function turnTo(page, kind) {
  await page.waitForSelector('.les-page[data-k]', { timeout: 15000 });
  return page.evaluate((want) => {
    const P = document.querySelector('.les-page');
    for (let i = 0; i < 120; i++) {
      const k = P.getAttribute('data-k');
      if (k === want) return true;
      const open = P.querySelector('.les-p:not([hidden]) .ck:not(.ok):not(.no):not(.done)');
      const b = (open && P.querySelector('.les-foot [data-act="1"]')) || P.querySelector('.les-foot [data-act="0"]');
      if (!b || b.disabled || b.hasAttribute('href') || k === 'quiz') return false;
      b.click();
    }
    return false;
  }, kind);
}

/* Answers the question that is on the screen. pool: the questions it may be; how: right, wrong, reveal */
export async function answer(page, pool, how = 'right') {
  const box = page.locator('.les-p:not([hidden]) .ck'), t = norm(await box.locator('.q-t').innerText()), q = pool.find((x) => norm(x.q) === t);
  if (!q) throw new Error('a question that is not in the chapter: ' + t);
  if (how === 'reveal') { await page.click(q.type === 'mcq' ? BTN : '.les-page .les-foot [data-act="1"]'); return q; }
  if (q.type === 'num') { await box.locator('.numin input').fill(how === 'right' ? String(q.answer) : '987654'); await page.click(BTN); }
  else await box.locator('.opt[data-opt="' + (how === 'right' ? q.ok : (q.ok + 1) % q.options.length) + '"]').click();
  return q;
}

/* The short quiz that closes a topic, on the last screen of the topic (#/lesson/<chapter>/<topic>/s99 opens it), or the quiz that is
   already open: from its first question to its result. How many questions it asked. */
export async function takeQuiz(page, pool, how = 'right') {
  if (!(await page.locator('#bqQ').count())) {
    if (!(await turnTo(page, 'quiz'))) throw new Error('no quiz on this screen');
    await page.click(BTN);
  }
  let n = 0;
  for (; n < 40 && await page.locator('#bqQ').count(); n++) {
    const box = page.locator('#bqQ'), t = norm(await box.locator('.q-t').innerText()), q = pool.find((x) => norm(x.q) === t);
    if (!q) throw new Error('a question that is not in the quiz: ' + t);
    if (q.type === 'num') await box.locator('.numin input').fill(how === 'right' ? String(q.answer) : '987654');
    else await box.locator('.opt[data-opt="' + (how === 'right' ? q.ok : (q.ok + 1) % q.options.length) + '"]').click();
    await page.click(BTN);
  }
  return n;
}
