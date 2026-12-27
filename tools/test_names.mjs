#!/usr/bin/env node
/* One name is one thing. Several people work on the screens of the campus side by side, and git joins two functions, or two animations,
   that happen to have the same name without a word: the later one wins, and what the other one did stops working (2026-12-26: a
   dayNow() of the schedule and one of the daily practice, and three animations). So here every name is counted:
     - a function that stands by itself in a script of maslul/ is written once in that script
     - @keyframes has a name of its own in all the style sheets of the campus: they are read into one page
   node tools/test_names.mjs */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)), bad = []; let n = 0;
const files = (ext) => ['maslul/', 'maslul/companions/'].flatMap((d) => readdirSync(root + d).filter((f) => f.endsWith(ext)).map((f) => d + f));
function once(what, list) {                      /* list: [name, where] */
  const by = {}; for (const [name, where] of list) { n++; (by[name] ||= []).push(where); }
  for (const [name, where] of Object.entries(by)) if (where.length > 1) bad.push(what + ' ' + name + ': ' + where.join(', '));
}
/* the names, each with the file and the line it stands in; what is inside a comment does not count */
function names(f, rx) {
  const t = readFileSync(root + f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '));
  return [...t.matchAll(rx)].map((m) => [m[1], f + ':' + (t.slice(0, m.index).split('\n').length)]);
}
for (const f of files('.js')) once('function', names(f, /^(?: {2})?(?:export )?(?:async )?function\*? ([\w$]+)/gm));
once('@keyframes', files('.css').flatMap((f) => names(f, /@keyframes\s+([\w-]+)/g)));
if (bad.length) { console.error(bad.join('\n') + `\nנכשל: ${bad.length} שמות כתובים יותר מפעם אחת`); process.exit(1); }
console.log(`עבר: ${n} שמות של פונקציות ואנימציות, וכל אחד כתוב פעם אחת`);
