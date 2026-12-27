#!/usr/bin/env node
/* What makes a site feel like a site on a phone, checked in the style sheets themselves (docs: CLAUDE.md, "מגע"):
     - a :hover rule stands inside @media (hover:hover): on a phone it would stay on after the finger has left
     - -webkit-backdrop-filter holds the value itself: older Safari reads no variable there, and the glass would be clear
     - what older Safari knows only by its own name (glass, no selecting of text) is written with that name too
     - text-decoration names only the line; its width, colour and dots have properties of their own: Safari before 26.2 skips
       a line that holds them together, and the terms and the links of a topic would stand there with nothing under them
     - what is said of the knob and the line of a slider for one browser is said for the others too: each knows only its own names,
       and a slider that is dressed for one of them is a bare one in the rest (here the engine of the simulations is read as well)
     - every rule is closed, once: a browser says nothing about a brace too many, it skips the rule that comes after it
   node tools/test_touch.mjs */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const FILES = [...readdirSync(root + 'maslul').filter((f) => f.endsWith('.css')).map((f) => 'maslul/' + f),
  ...readdirSync(root + 'maslul/companions').filter((f) => f.endsWith('.css')).map((f) => 'maslul/companions/' + f)];
let n = 0; const bad = [];
for (const f of FILES) {
  /* comments go, their line breaks stay, so a fault is named by its own line */
  const css = readFileSync(root + f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));
  const at = (i) => f + ':' + ((css.slice(0, i).match(/\n/g) || []).length + 1);
  const open = []; let from = 0;
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === ';') from = i + 1;
    else if (c === '{') {
      const head = css.slice(from, i).trim();
      if (/:hover/.test(head) && !head.startsWith('@')) {
        n++;
        if (!open.some((h) => /@media[^{]*\(\s*hover\s*:\s*hover\s*\)/.test(h))) bad.push(at(i) + '  :hover outside @media (hover:hover)   ' + head.slice(0, 90));
      }
      open.push(head); from = i + 1;
    } else if (c === '}') { if (!open.length) bad.push(at(i) + '  a } that closes nothing: the rule after it is skipped'); open.pop(); from = i + 1; }
  }
  if (open.length) bad.push(f + '  a rule that is never closed   ' + open[0].slice(0, 90));
  for (const m of css.matchAll(/-webkit-backdrop-filter\s*:\s*([^;}]+)/g)) { n++; if (/var\(/.test(m[1])) bad.push(at(m.index) + '  a variable in -webkit-backdrop-filter   ' + m[1]); }
  for (const m of css.matchAll(/(?<![-\w])(backdrop-filter|user-select)\s*:/g)) {
    n++;
    const rule = css.slice(Math.max(css.lastIndexOf('{', m.index), css.lastIndexOf('}', m.index)) + 1).match(/^[^{}]*/)[0];
    if (!rule.includes('-webkit-' + m[1])) bad.push(at(m.index) + '  ' + m[1] + ' without -webkit-' + m[1]);
  }
  for (const m of css.matchAll(/(?<![-\w])text-decoration\s*:\s*([^;}]+)/g)) {
    n++;
    if (/[^\s]/.test(m[1].replace(/\b(none|underline|overline|line-through|inherit)\b|!important/g, ''))) bad.push(at(m.index) + '  a width or a colour inside text-decoration   ' + m[1]);
  }
}
const SLIDER = { '::-webkit-slider-thumb': '::-moz-range-thumb', '::-webkit-slider-runnable-track': '::-moz-range-track' };
for (const f of [...FILES, 'engine/campus.css', 'engine/mobile.css']) {
  const css = readFileSync(root + f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''), rules = [...css.matchAll(/([^{};]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim(), new Set([...m[2].matchAll(/(?:^|;)\s*([\w-]+)\s*:/g)].map((p) => p[1]))]);
  const says = (sel) => new Set(rules.filter((r) => r[0] === sel).flatMap((r) => [...r[1]]));
  for (const [one, two] of Object.entries(SLIDER)) for (const [a, b] of [[one, two], [two, one]])
    for (const sel of new Set(rules.map((r) => r[0]).filter((s) => s.endsWith(a)))) {
      n++; const other = says(sel.replace(a, b)), gone = [...says(sel)].filter((p) => !/appearance|^margin|^box-sizing|^background$|^border$/.test(p) && !other.has(p));
      if (!other.size || gone.length) bad.push(f + '  ' + sel + ': ' + b + ' has no rule of its own' + (other.size ? ' for ' + gone.join(', ') : ''));
    }
}
if (bad.length) { console.error(bad.join('\n') + `\nנכשל: ${bad.length} מתוך ${n}`); process.exit(1); }
console.log(`עבר: ${n} כללים של מגע, זכוכית, קו מתחת לטקסט ומחוונים ב-${FILES.length + 2} גיליונות עיצוב`);
