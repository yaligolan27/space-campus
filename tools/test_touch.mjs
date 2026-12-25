#!/usr/bin/env node
/* What makes a site feel like a site on a phone, checked in the style sheets themselves (docs: CLAUDE.md, "מגע"):
     - a :hover rule stands inside @media (hover:hover): on a phone it would stay on after the finger has left
     - -webkit-backdrop-filter holds the value itself: older Safari reads no variable there, and the glass would be clear
     - what older Safari knows only by its own name (glass, no selecting of text) is written with that name too
     - text-decoration names only the line; its width, colour and dots have properties of their own: Safari before 26.2 skips
       a line that holds them together, and the terms and the links of a topic would stand there with nothing under them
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
    } else if (c === '}') { open.pop(); from = i + 1; }
  }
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
if (bad.length) { console.error(bad.join('\n') + `\nנכשל: ${bad.length} מתוך ${n}`); process.exit(1); }
console.log(`עבר: ${n} כללים של מגע, זכוכית וקו מתחת לטקסט ב-${FILES.length} גיליונות עיצוב`);
