#!/usr/bin/env node
/* The constellations of "my progress" (maslul/media/sky/figures.json, made by tools/sky_figures.py and drawn by maslul/sky.js), as data:
     - every one has a name in Hebrew, its photograph, and stars that are all joined to one another and stand inside the photograph
     - every course of the campus has one with a star for every chapter, and no two courses share one while another would do. A course with
       more chapters than any constellation has stars fails already in the build: add one to FIG in tools/sky_figures.py
   node tools/test_sky.mjs        after: bash tools/build_web.sh (the courses are read from what was built) */
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)), json = (f) => JSON.parse(readFileSync(root + f, 'utf8')), bad = [];
let n = 0; const check = (name, ok, detail) => { n++; if (!ok) bad.push(name + (detail === undefined ? '' : '   ' + JSON.stringify(detail))); };

const figs = json('maslul/media/sky/figures.json'), ids = Object.keys(figs);
[0, 1, 2].forEach((c) => check(`star-${c}.webp is there`, existsSync(`${root}maslul/media/sky/star-${c}.webp`)));
ids.forEach((k) => {
  const f = figs[k], name = `${f.n} (${k})`, seen = new Set([0]);
  check(name + ': a name in Hebrew', /^[א-ת' ]+$/.test(f.n), f.n);
  check(name + ': its photograph is there', existsSync(`${root}maslul/media/sky/c-${k}.webp`));
  check(name + ': every line joins two of its stars', f.l.every(([a, b]) => a !== b && f.p[a] && f.p[b]), f.l);
  for (let more = true; more;) { more = false; f.l.forEach(([a, b]) => { if (seen.has(a) !== seen.has(b)) { seen.add(a).add(b); more = true; } }); }
  check(name + ': every star is joined to the others', seen.size === f.p.length, f.p.map((p, i) => i).filter((i) => !seen.has(i)));
  check(name + ': its stars stand inside the photograph, each in one of the three colours', f.p.every(([x, y, c]) => [0, 1, 2].includes(c) && Math.abs(x * f.px) < f.size[0] / 2 && Math.abs(y * f.px) < f.size[1] / 2), f.p);
});
check('every name is written once', new Set(ids.map((k) => figs[k].n)).size === ids.length);
/* a new course finds one of its own: from 3 chapters to 14 there is a constellation with exactly that many stars */
for (let i = 3; i <= 14; i++) check(`a constellation of ${i} stars`, ids.some((k) => figs[k].p.length === i));

const courses = json('dist/maslul/data/catalog.json').courses, taken = courses.map((c) => c.sky && c.sky.id);
courses.forEach((c) => {
  const o = json(`dist/maslul/data/${c.id}.json`), chapters = o.chapters.length + o.parts.reduce((a, p) => a + (p.soon || []).length, 0), sky = c.sky || { p: [], u: '-' };      /* also those in preparation */
  check(c.id + ': it has a constellation, and a star for every chapter', !!figs[sky.id] && sky.p.length >= chapters, { sky: sky.id, stars: sky.p.length, chapters });
  check(c.id + ': the photograph of its constellation is on the site', existsSync(`${root}dist/maslul/${sky.u.split('?')[0]}`), sky.u);
  const free = ids.filter((k) => !taken.includes(k) && figs[k].p.length >= chapters);
  check(c.id + ': no other course has the same one while another is free', taken.filter((k) => k === sky.id).length === 1 || !free.length, { sky: sky.id, free });
});

if (bad.length) { console.error(bad.join('\n') + `\nנכשל: ${bad.length} מתוך ${n}`); process.exit(1); }
console.log(`עבר: ${ids.length} קבוצות כוכבים, ולכל אחד מ-${courses.length} הקורסים אחת משלו: ${courses.map((c) => c.sky.n).join(', ')}`);
