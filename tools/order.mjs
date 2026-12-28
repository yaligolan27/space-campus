/* What in a line of words is read backwards? For tools/e2e_order.mjs (every text of the courses), tools/smoke_test.js and tools/e2e_sims.mjs (what the
   drawings write). A Hebrew sentence runs from right to left, and a formula or a name inside it that nobody marked turns round with it: c/(2B) is read
   as (2B)/c, and Sentinel-2A as 2A-Sentinel. How to mark one: docs/lesson.md */

import { readFile } from 'node:fs/promises';

/* runs in a page with drawings, before them: window.said holds every line of words that they write, each kind once (only its numbers change) */
export function ear() {
  const P = CanvasRenderingContext2D.prototype, write = P.fillText, said = window.said = new Map();
  /* way: the direction it is written in. A formula that stands alone turns round too, when it is written from right to left */
  window.hear = (e, way, html) => {
    if (!/[\u05d0-\u05ea]/.test(html) && way !== 'rtl') return;
    const f = e.closest('figure.sim, .gl-entry'), k = way + html.replace(/\d+/g, '0'); if (!said.has(k)) said.set(k, [f ? f.dataset.sim || f.id : '', way, html]);
  };
  /* the lines that a drawing writes beside its canvas: its numbers, the names of its controls and what stands on its buttons */
  window.hearAll = (f) => f.querySelectorAll('.sim-readout, .ctl-name, .ctl-val, .sim-btn').forEach((e) => hear(e, 'rtl', e.matches('.sim-readout') ? '<div class="sim-readout">' + e.innerHTML + '</div>' : e.innerHTML));
  P.fillText = function (s) {
    const c = this.canvas; if (c.isConnected) hear(c, this.direction === 'inherit' ? getComputedStyle(c).direction : this.direction, String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'));
    return write.apply(this, arguments);
  };
}

/* a page that reads: window.backwards(html, way, dots) puts a piece of text on it and says what in it stands backwards, each place with the words around it.
     1. a word without a Hebrew letter in it (L2A, c/(2B), 10⁻¹⁹) is read from left to right
     2. of two values with a sign between them (a = b, 3 × 4) the first stands at the left
   dots: a dot between spaces parts the values of a line from each other (a drawing's numbers), and is no sign */
export async function reader(browser) {
  const p = await browser.newPage({ viewport: { width: 1200, height: 400 } }), css = await readFile(new URL('../engine/campus.css', import.meta.url), 'utf8');
  const own = css.split('\n').filter((l) => /^\.sim-readout.*unicode-bidi/.test(l)).join('');          /* a bold piece in the line of numbers takes its direction from its own first letter */
  await p.setContent('<html lang="he" dir="rtl"><style>*{white-space:nowrap!important}' + own + '</style><body style="margin:0;font:16px sans-serif;width:90000px"><div id="a"></div></body></html>');
  await p.evaluate(eye); return p;
}
function eye() {
  const A = document.getElementById('a'), R = document.createRange();
  const HEB = /[\u0590-\u05ff]/, GAP = /[\s\u00a0]/, NONE = /[\u2060\u200e\u200f\u202a-\u202e\u2066-\u2069\u00ad]/, VAL = /[A-Za-z0-9\u0370-\u03ff⁰¹²³⁴-⁹₀-₉½√]/, SIGN = /[=≈≤≥<>+−×·÷/]/, STOP = /[–—;:!?"״…]/;
  const LINE = 'p,li,td,th,h3,h4,summary,div,dt,dd,blockquote,figcaption,details';
  /* the letters of what stands on the page, each with its place; a null between two lines, and where a formula in MathML stands */
  const letters = () => {
    const w = document.createTreeWalker(A, NodeFilter.SHOW_TEXT), out = []; let n, was = null;
    A.querySelectorAll('details').forEach((d) => { d.open = true; });
    while ((n = w.nextNode())) {
      if (n.parentElement.closest('math,svg,script,style')) { out.push(null); continue; }
      const line = n.parentElement.closest(LINE); if (was && line !== was) out.push(null); was = line;
      for (let i = 0; i < n.data.length; i++) if (!NONE.test(n.data[i])) out.push({ c: n.data[i], n, i });
    }
    return out;
  };
  const left = (t) => { R.setStart(t.n, t.i); R.setEnd(t.n, t.i + 1); const r = R.getClientRects()[0]; return r && r.width ? r.left : null; };
  const is = (t, re) => !!t && re.test(t.c), join = (L) => L.map((q) => q.c).join('');
  window.backwards = (html, way, dots) => {
    A.dir = way || 'rtl'; A.innerHTML = html; const t = letters(), out = [], say = (i) => out.push(t.slice(Math.max(0, i - 26), i + 24).map((q) => (q ? q.c : ' ')).join(''));
    const value = (i, d) => { const L = []; while (is(t[i], VAL)) { L.push(t[i]); i += d; } return join(d < 0 ? L.reverse() : L); };
    for (let i = 0; i < t.length; i++) {
      if (!t[i]) continue;
      if (is(t[i], VAL) && !is(t[i - 1], VAL)) {                                     /* 1. a word of values and signs */
        let e = i; while (t[e + 1] && !is(t[e + 1], GAP) && !is(t[e + 1], HEB) && !is(t[e + 1], STOP)) e++;
        for (let k = i, deep = 0, at = 0; k <= e; k++) { if (t[k].c === '(') { if (!deep++) at = k; } else if (t[k].c === ')') deep--; if (k === e && deep > 0 && at > i) e = at - 1; }      /* log₂(1 + אות): a bracket that goes on in Hebrew belongs to the sentence */
        const word = t.slice(i, e + 1), L = word.filter((q) => is(q, VAL)).map((q) => ({ c: q.c, x: left(q) })).filter((q) => q.x !== null), text = join(word);
        /* 3×3 is the same from both sides */
        if (join([...L].sort((a, b) => a.x - b.x)) !== join(L) && !(/^[\d.,]+[,/]?[\d.,]*$/.test(text) && /\d,\d/.test(text))) { say(i); i = e; continue; }
      }
      if (is(t[i], SIGN)) {                                                          /* 2. a sign between two values */
        let a = i - 1, z = i + 1; while (is(t[a], GAP)) a--; while (is(t[z], GAP)) z++;
        if (!(is(t[a], VAL) || is(t[a], /[)°%]/)) || !(is(t[z], VAL) || is(t[z], /[(−]/)) || dots && t[i].c === '·' && a < i - 1 && z > i + 1) continue;
        const x = left(t[a]), y = left(t[z]); if (x !== null && y !== null && x > y && (!value(a, -1) || value(a, -1) !== value(z, 1))) say(i);
      }
    }
    return out;
  };
}
