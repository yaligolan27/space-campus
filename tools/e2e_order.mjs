/* The order of the signs in every text of the courses, as a browser lays them.
     node tools/e2e_order.mjs [apollo …]        after: bash tools/build_web.sh. About ten seconds for all the courses
   A Hebrew sentence runs from right to left, and a formula or a name inside it that nobody marked turns round with it: c/(2B) is read as (2B)/c,
   and Sentinel-2A as 2A-Sentinel. In a text without tags (a question, an answer, a claim) prose() in maslul/app.js marks them by itself. In a text
   with tags (a chapter, a definition) its writer does: <span class='ltr'>c/(2B)</span> (docs/lesson.md). Here every text is put on a page the way its
   screen puts it, and the browser is asked where each letter stands:
     1. a word without a Hebrew letter in it (L2A, c/(2B), 10⁻¹⁹) is read from left to right
     2. of two values with a sign between them (a = b, 3 × 4) the first stands at the left */
import { createRequire } from 'node:module';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url), { chromium } = require('playwright');
const root = fileURLToPath(new URL('..', import.meta.url)), json = (f) => JSON.parse(readFileSync(root + 'dist/' + f, 'utf8'));
const courses = process.argv.length > 2 ? process.argv.slice(2) : json('maslul/data/catalog.json').courses.map((c) => c.id);

/* the functions of the campus themselves: esc(), prose() and held() stand there one after the other */
const app = readFileSync(root + 'maslul/app.js', 'utf8'), code = app.slice(app.indexOf('  function esc(t)'), app.indexOf('  function ls(k)'));
if (!/function prose\(/.test(code) || !/function held\(/.test(code)) { console.error('esc(), prose() and held() no longer stand together in maslul/app.js: say here where they are'); process.exit(1); }

/* every text once, with the first place it was met in. A text that holds \d is a pattern that a challenge looks for, not words of the screen */
const texts = new Map();
const gather = (o, at) => {
  if (Array.isArray(o)) o.forEach((v, i) => gather(v, at + '/' + i));
  else if (o && typeof o === 'object') { for (const k in o) if (k !== 'basis') gather(o[k], at + '/' + k); }      /* basis: how a pack was made, no screen shows it */
  else if (typeof o === 'string' && /[א-ת]/.test(o) && /[A-Za-z0-9\u0370-\u03ff]/.test(o.replace(/<[^>]*>/g, '')) && !o.includes('\\d')) {
    const as = /\/terms\/\d+\/[ls]\b/.test(at) ? 'raw' : /<[a-z]/i.test(o) ? 'held' : 'prose';      /* the card of a term shows its definition as it is written */
    if (!texts.has(as + o)) texts.set(as + o, [at, as, o]);
  }
};
for (const c of courses) {
  for (const dir of ['maslul/lessons/' + c, 'hub/packs/' + c]) for (const f of readdirSync(root + 'dist/' + dir)) if (/\.json$/.test(f)) gather(json(dir + '/' + f), (dir.startsWith('hub') ? 'pack ' : 'lesson ') + f.replace('.json', ''));
  for (const f of readdirSync(root + 'dist/maslul/data', { recursive: true })) if (f.startsWith(c) && /\.json$/.test(f)) gather(json('maslul/data/' + f), 'data ' + f.replace('.json', ''));
}

/* sentences that once stood backwards, and what prose() has to hold together in them */
const KNOWN = [['הרזולוציה בטווח היא c/(2B), וככל שהרוחב B גדל', 'c/(2B)'], ['היחס R/(R+h) קטן', 'R/(R+h)'], ['הנקודה הקרובה היא a(1−e) מהמרכז', 'a(1−e)'], ['הזמן T/2π שווה', 'T/2π'],
  ['מוצר ברמה L2A כבר מתוקן', 'L2A'], ['הלוויין Sentinel-1C שוגר', 'Sentinel-1C'], ['המהירות היא √(μ/r) (שורש)', '√(μ/r)'], ['ההגבר הוא 10·log₁₀(N) דציבל', '10·log₁₀(N)'], ['המטען (1.6 × 10⁻¹⁹ קולון) קטן', '1.6 × 10⁻¹⁹']];
/* and what does stand backwards, to see that this test still sees it: nobody marked it, or only a part of it is marked */
const WRONG = ['הפסגה ברוחב של כ-1/B בזמן', 'המטען הוא 1.6 × 10⁻¹⁹ קולון', 'הרזולוציה היא c/<span dir="ltr">(2B)</span> בטווח'];

const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 400 } });
await p.setContent('<html lang="he" dir="rtl"><style>*{white-space:nowrap!important}</style><body style="margin:0;font:16px sans-serif;width:90000px"><div id="a"></div></body></html>');
const got = await p.evaluate(([code, list, known, wrong]) => {
  const { prose, held } = new Function(code + '; return { prose: prose, held: held };')(), A = document.getElementById('a'), R = document.createRange();
  const HEB = /[\u0590-\u05ff]/, GAP = /[\s\u00a0]/, NONE = /[\u2060\u200e\u200f\u2066-\u2069\u00ad]/, VAL = /[A-Za-z0-9\u0370-\u03ff⁰¹²³⁴-⁹₀-₉½√]/, SIGN = /[=≈≤≥<>+−×·÷/]/, STOP = /[–—;:!?"״…]/;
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
  const is = (t, re) => !!t && re.test(t.c);
  const faults = (html) => {
    A.innerHTML = html; const t = letters(), out = [], say = (i) => out.push(t.slice(Math.max(0, i - 26), i + 24).map((q) => (q ? q.c : ' ')).join(''));
    for (let i = 0; i < t.length; i++) {
      if (!t[i]) continue;
      if (is(t[i], VAL) && !is(t[i - 1], VAL)) {                                     /* 1. a word of values and signs */
        let e = i; while (t[e + 1] && !is(t[e + 1], GAP) && !is(t[e + 1], HEB) && !is(t[e + 1], STOP)) e++;
        for (let k = i, deep = 0, at = 0; k <= e; k++) { if (t[k].c === '(') { if (!deep++) at = k; } else if (t[k].c === ')') deep--; if (k === e && deep > 0 && at > i) e = at - 1; }      /* log₂(1 + אות): a bracket that goes on in Hebrew belongs to the sentence */
        const word = t.slice(i, e + 1), xs = word.filter((q) => is(q, VAL)).map(left).filter((x) => x !== null), text = word.map((q) => q.c).join('');
        if (xs.some((x, k) => k && x < xs[k - 1]) && !(/^[\d.,]+[,/]?[\d.,]*$/.test(text) && /\d,\d/.test(text))) { say(i); i = e; continue; }
      }
      if (is(t[i], SIGN)) {                                                          /* 2. a sign between two values */
        let a = i - 1, z = i + 1; while (is(t[a], GAP)) a--; while (is(t[z], GAP)) z++;
        if (!(is(t[a], VAL) || is(t[a], /[)°%]/)) || !(is(t[z], VAL) || is(t[z], /[(−]/))) continue;
        const x = left(t[a]), y = left(t[z]); if (x !== null && y !== null && x > y) say(i);
      }
    }
    return out;
  };
  return {
    blind: wrong.filter((h) => !faults(h).length),
    known: known.filter(([s, part]) => { const h = prose(s); return faults(h).length || ![...A.querySelectorAll('[dir="ltr"]')].some((e) => e.textContent.replace(/\u2060/g, '').replace(/\u00a0/g, ' ') === part); }).map(([s]) => s),
    bad: list.flatMap(([at, as, s]) => faults(as === 'raw' ? s : as === 'held' ? held(s) : prose(s)).map((x) => [at, x])),
  };
}, [code, [...texts.values()], KNOWN, WRONG]);
await b.close();

const out = [...got.blind.map((s) => 'the test no longer sees a formula that stands backwards: ' + s), ...got.known.map((s) => 'prose() does not hold the whole of the formula: ' + s), ...got.bad.map(([at, x]) => at + ' | ' + x)];
if (out.length) { console.error(out.slice(0, 40).join('\n') + `\nנכשל: ${out.length} נוסחאות או שמות נקראים הפוך. איך מסמנים: docs/lesson.md, "נקודה, נוסחה או שורה של מספרים"`); process.exit(1); }
console.log(`עבר: ב-${texts.size.toLocaleString('en-US')} טקסטים של ${courses.length} קורסים כל נוסחה וכל שם נקראים משמאל לימין`);
