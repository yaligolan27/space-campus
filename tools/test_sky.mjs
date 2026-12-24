#!/usr/bin/env node
/* The sky of the learner (maslul/media/sky/mine.json, made by tools/sky_chart.py and drawn by maslul/sky.js), as data:
     - there is a star to light for every topic of the campus. A new course that brings more topics than stars fails here:
       add constellations to ORDER in tools/sky_chart.py
     - every star but the first of its constellation is joined to one that is lit before it, and every line has two ends
     - every constellation has a name, and names that are written on the sky stand apart
   node tools/test_sky.mjs        after: bash tools/build_web.sh (the topics are read from what was built) */
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)), json = (f) => JSON.parse(readFileSync(root + f, 'utf8')), bad = [];
let n = 0; const check = (name, ok, detail) => { n++; if (!ok) bad.push(name + (detail === undefined ? '' : '   ' + JSON.stringify(detail))); };

const sky = json('maslul/media/sky/mine.json'), stars = sky.c.reduce((a, c) => a + c.p.length, 0);
check('media/sky/mine-haze.webp is there', existsSync(root + 'maslul/media/sky/mine-haze.webp'));
check('the stars that are seen by eye', Buffer.from(sky.s, 'base64').length % 4 === 0 && sky.s.length > 6000);
sky.c.forEach((c) => {
  check(c.n + ': a name in Hebrew', /^[א-ת' ]+$/.test(c.n), c.n);
  check(c.n + ': every line joins two of its stars', c.l.every(([a, b]) => a !== b && c.p[a] && c.p[b]), c.l);
  /* the stars of one line figure can be in two parts; each part begins with one star that is joined to nothing before it */
  const alone = c.p.map((p, i) => i).filter((i) => i && !c.l.some((l) => Math.max(...l) === i));
  check(c.n + ': a star is joined to one that is lit already', alone.length <= 1, alone);
});
const named = sky.c.filter((c) => c.t);
check('every name is written once', new Set(named.map((c) => c.n)).size === named.length && named.length >= sky.c.length - 1);
named.forEach((a, i) => named.slice(i + 1).forEach((b) => check(a.n + ', ' + b.n + ': the names stand apart', Math.hypot(a.t[0] - b.t[0], a.t[1] - b.t[1]) > 2.5, [a.t, b.t])));

const courses = json('dist/maslul/data/catalog.json').courses, topics = courses.reduce((a, c) => a + json(`dist/maslul/data/${c.id}.json`).chapters.reduce((b, h) => b + h.lessons.length, 0), 0);
check('a star for every topic of the campus', stars >= topics, { stars, topics });

if (bad.length) { console.error(bad.join('\n') + `\nנכשל: ${bad.length} מתוך ${n}`); process.exit(1); }
console.log(`עבר: ${stars} כוכבים ב-${sky.c.length} קבוצות, ל-${topics} נושאים בקמפוס`);
