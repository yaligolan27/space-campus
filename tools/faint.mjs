/* What is on the screen and nobody can see: words whose colour is too near to what they stand on (a white word on a white button), and a
   list to pick from without its arrow. FAINT runs in the page (page.evaluate(FAINT)) and gives a line for each one it finds; the crawl
   (tools/e2e_crawl.mjs) asks it on every screen, and the suites with a database on the screens of the staff, in both modes.
   A word needs 4.3:1, or 3:1 when it is large. Light words that stand on a photograph are left to the eye. */
export const FAINT = () => {
  const day = document.documentElement.dataset.theme === 'light', out = new Set(), memo = {}, at = document.createElement('i');
  const cx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  /* colours as the browser paints them, whatever way they are written: [red, green, blue, how much of it] */
  const rgba = (c) => memo[c] || (cx.clearRect(0, 0, 1, 1), cx.fillStyle = c, cx.fillRect(0, 0, 1, 1), memo[c] = [...cx.getImageData(0, 0, 1, 1).data].map((v, i) => (i < 3 ? v : v / 255)));
  const over = (a, b) => { const k = a[3] + b[3] * (1 - a[3]); return k ? [0, 1, 2].map((i) => (a[i] * a[3] + b[i] * b[3] * (1 - a[3])) / k).concat(k) : a; };
  const lum = (c) => [0.2126, 0.7152, 0.0722].reduce((n, w, i) => n + w * (c[i] <= 10 ? c[i] / 3294.6 : ((c[i] / 255 + 0.055) / 1.055) ** 2.4), 0);
  const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const seen = (x) => x.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const name = (el) => el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().replace(/\s+/g, '.') : '');
  at.style.cssText = 'position:fixed;color:var(--bg)'; document.body.append(at); const page = rgba(getComputedStyle(at).color); at.remove();
  const pics = [...document.querySelectorAll('#bg>*,.les-bg,.win,.sky-me,.reel,img,canvas,video')].map((x) => x.getBoundingClientRect()).filter((r) => r.width > 60);
  const judge = (el, words, color) => {
    const cs = getComputedStyle(el), q = el.getBoundingClientRect(), x = (q.left + q.right) / 2, y = (q.top + q.bottom) / 2; let ground = [0, 0, 0, 0], full = 1, ink = rgba(color);
    if (q.width < 2 || el.closest(':disabled,[aria-disabled="true"]')) return;
    for (let n = el; n && n !== document.body && ground[3] < 0.99; n = n.parentElement) {
      const s = getComputedStyle(n), r = n.getBoundingClientRect(); full *= s.opacity;
      if (r.width < innerWidth || r.height < innerHeight * 0.9) ground = over(ground, rgba(s.backgroundColor));      /* what is as large as the screen is the page itself */
    }
    if (ground[3] < 0.99) { if (day && lum(ink) > 0.4 && pics.some((r) => x > r.left && x < r.right && y > r.top && y < r.bottom)) return; ground = over(ground, page); }
    ink = over([ink[0], ink[1], ink[2], ink[3] * full], ground);
    const [a, b] = [lum(ink), lum(ground)].sort((m, n) => n - m), r = (a + 0.05) / (b + 0.05), size = parseFloat(cs.fontSize);
    if (r < (size >= 24 || (size >= 18.6 && cs.fontWeight >= 700) ? 3 : 4.3)) out.add(`"${words.trim().slice(0, 24)}" ${hex(ink)} on ${hex(ground)} ${r.toFixed(1)}:1 (${name(el)})`);
  };
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let t = walk.nextNode(); t; t = walk.nextNode()) {
    const el = t.parentElement;
    if (t.data.trim() && !/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION)$/.test(el.tagName) && seen(el)) judge(el, t.data, getComputedStyle(el).color);
  }
  for (const f of document.querySelectorAll('input:not([type=checkbox],[type=radio],[type=range],[type=file],[type=hidden]),select,textarea')) {
    if (!seen(f)) continue;
    judge(f, f.value || f.placeholder || '', getComputedStyle(f, f.value ? null : '::placeholder').color);
    if (f.matches('select') && getComputedStyle(f).appearance === 'none' && getComputedStyle(f).backgroundImage === 'none' && !f.parentElement.querySelector('.ic')) out.add(`a list to pick from without its arrow (${name(f)} ${f.getAttribute('aria-label') || f.name || ''})`);
  }
  return [...out];
};

/* Words that are longer than the window pass under the bar at the top, and never over the words of the bar itself, its logo or its round
   buttons. UNDER opens every row of the screen (and the list of topics of a course, which a phone keeps closed), scrolls it in steps, and
   gives a line for each word that is seen on one of these: a bar that stays needs a ground of its own there, or a photograph that stands
   over the words (#bg). The crawl asks it last on every screen, because the rows stay open. A topic scrolls inside itself (.les) and is
   checked elsewhere */
export const UNDER = async () => {
  const bar = document.querySelector('.ptop') || document.getElementById('bar'), main = document.querySelector('#app main'), out = new Set();
  if (!bar || !main || document.querySelector('.les')) return [];
  const frame = () => new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f)));
  const filled = (s) => s.display !== 'none' && s.content !== 'none' && (s.backgroundImage !== 'none' || !/^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor));
  const words = (root, foot) => {
    const l = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), g = document.createRange();
    for (let t = w.nextNode(); t; t = w.nextNode()) {
      if (!t.nodeValue.trim() || !t.parentElement.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      g.selectNodeContents(t);
      for (const r of g.getClientRects()) if (r.width > 3 && r.top < foot && r.bottom > 0) l.push([r, t.nodeValue.trim().slice(0, 24)]);
    }
    return l;
  };
  for (const d of main.querySelectorAll('details:not([open])')) d.open = true;
  const list = main.querySelector('.inf[aria-expanded="false"]'); if (list && list.checkVisibility()) list.click();
  await frame();
  const far = document.documentElement.scrollHeight - innerHeight, bg = document.getElementById('bg');
  for (const y of [30, 70, 120, 200, 320, 480, far]) {
    if (y > far || y < 8) continue;
    window.scrollTo({ top: y, behavior: 'instant' }); await frame();
    const b = bar.getBoundingClientRect(); if (b.bottom < 6 || filled(getComputedStyle(bar)) || filled(getComputedStyle(bar, '::before')) || (bg && +getComputedStyle(bg).zIndex > 0)) continue;
    const B = words(bar, b.bottom);
    for (const x of bar.querySelectorAll('svg,img')) { const q = x.getBoundingClientRect(); if (q.width > 8 && x.checkVisibility({ opacityProperty: true, visibilityProperty: true })) B.push([q, x.getAttribute('aria-label') || x.getAttribute('alt') || 'a sign of the bar']); }
    for (const [r, t] of words(main, b.bottom)) for (const [q, n] of B) {
      if (Math.min(r.right, q.right) - Math.max(r.left, q.left) > 3 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > 3) out.add(`"${t}" on "${n}"`);
    }
  }
  if (list && list.checkVisibility()) list.click();                                /* the campus remembers that it is open, also on the next course */
  return [...out];
};

/* A phone that lies on its side has its camera at one of its sides, and gives the same room at both (maslul/app.css, --side): what is read
   or pressed stands beside that strip and never in it. SIDES gets how wide it is at the left and at the right, and gives a line for each
   word and each sign of the screen that stands there, above and under the window too, first as the screen stands and then at the other
   end of its roll. A row that rolls sideways passes there on its way: it is asked only on the side where it has nothing more to show */
export const SIDES = async ([left, right]) => {
  const out = new Set(), g = document.createRange(), wide = Math.min(innerWidth, screen.width), roll = document.querySelector('.les-roll') || document.scrollingElement;
  const frame = () => new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f)));
  const seen = (e) => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && ![e, e.parentElement].some((q) => q && getComputedStyle(q).clip !== 'auto');      /* clip: words that only a reader of the screen hears */
  const more = (e, side) => {
    for (; e && e !== document.body; e = e.parentElement) {
      const s = getComputedStyle(e), far = e.scrollWidth - e.clientWidth, at = Math.abs(e.scrollLeft); if (far < 2 || !/auto|scroll/.test(s.overflowX)) continue;
      if ((side === 'left') === (s.direction === 'rtl') ? at < far - 1 : at > 1) return true;
    }
    return false;
  };
  const shows = (e, r) => {      /* what is seen of a box: a list that rolls inside the screen, like the wheel of a course, hides the rest */
    let { left: l, right: x, top: t, bottom: b } = r;
    for (; e && e !== roll && e !== document.body; e = e.parentElement) {
      const s = getComputedStyle(e), q = e.getBoundingClientRect(); if (s.display === 'inline') continue;
      if (s.overflowX !== 'visible') { l = Math.max(l, q.left); x = Math.min(x, q.right); } if (s.overflowY !== 'visible') { t = Math.max(t, q.top); b = Math.min(b, q.bottom); }
    }
    return x - l > 3 && b - t > 3 && x > 0 && l < wide && [left - l, x - wide + right];
  };
  const ask = (e, r, say) => {
    if (r.left > left - 1 && r.right < wide - right + 1) return;
    const by = shows(e, r); if (by) ['left', 'right'].forEach((side, k) => { if (by[k] > 1 && !more(e, side)) out.add(`${say} ${Math.round(by[k])} px in the ${side} strip`); });
  };
  const look = () => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let t = w.nextNode(); t; t = w.nextNode()) {
      const e = t.parentElement; if (!t.data.trim() || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|OPTION)$/.test(e.tagName) || !seen(e)) continue;
      g.selectNodeContents(t); for (const r of g.getClientRects()) ask(e, r, `"${t.data.trim().slice(0, 24)}"`);
    }
    for (const x of document.querySelectorAll('button svg,a svg,summary svg')) if (seen(x)) { const b = x.closest('button,a,summary'); ask(x, x.getBoundingClientRect(), `a sign (${b.getAttribute('aria-label') || b.textContent.trim().slice(0, 24) || b.className})`); }
  };
  look();
  const was = roll.scrollTop, end = roll.scrollHeight - roll.clientHeight, to = (top) => { roll.scrollTo({ top, behavior: 'instant' }); return frame(); };
  if (end > 8) { await to(was > end / 2 ? 0 : end); look(); await to(was); }
  return [...out];
};

/* The same in the two modes of the campus, for a screen whose drawing does not depend on the mode (the screens of the staff): the mode is
   one attribute of the root (maslul/light.css), so the screen that stands is asked twice. What is found is asked for again a moment later:
   the screen before may still be on its way out behind the bar */
export async function faintInBothModes(page) {
  let out = [];
  for (let k = 0; k < 3 && (!k || out.length); k++) {
    if (k) await page.waitForTimeout(600);
    const was = await page.evaluate(() => { const s = document.createElement('style'); s.id = 'e2e-still'; s.textContent = '*,*::before,*::after{transition:none!important}'; document.head.append(s); return document.documentElement.dataset.theme; });
    out = [];
    for (const mode of ['dark', 'light']) {
      await page.evaluate((m) => { document.documentElement.dataset.theme = m; }, mode);
      out.push(...(await page.evaluate(FAINT)).map((x) => mode + ': ' + x));
    }
    await page.evaluate((m) => { document.documentElement.dataset.theme = m; void document.body.offsetHeight; document.getElementById('e2e-still').remove(); }, was);      /* offsetHeight: the mode is back before the transitions are, so a picture that is taken next shows it */
  }
  return out;
}
