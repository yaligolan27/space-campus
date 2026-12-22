#!/usr/bin/env node
/* The square cover of a course podcast (for Spotify and other podcast apps: 3000x3000, JPEG), made from the photograph on
   the course card (campus/assets/covers, "cover" in courses/courses.json) and the course name, in the vendored Rubik font.
   Run:  node tools/podcast_cover.mjs <course> "<name>" "<second line>"
         node tools/podcast_cover.mjs apollo "אפולו" "התהליך המבצעי"
   Writes campus/assets/img/podcast-<course>.jpg (served at /assets/img/, which is open to everyone: the feed points there).
   Needs Playwright (not a dependency of this repo; any global install works). */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [course, name, line] = process.argv.slice(2);
if (!course || !name) { console.error('usage: node tools/podcast_cover.mjs <course> "<name>" "<second line>"'); process.exit(2); }
const root = new URL('..', import.meta.url);
const reg = JSON.parse(readFileSync(new URL('courses/courses.json', root), 'utf8')).courses.find((c) => c.id === course);
if (!reg || !reg.cover) { console.error('courses.json names no "cover" for ' + course); process.exit(2); }
const photo = 'data:image/webp;base64,' + readFileSync(new URL('campus/assets/covers/' + reg.cover + '.webp', root)).toString('base64');
const font = (f) => 'data:font/woff2;base64,' + readFileSync(new URL('campus/assets/fonts/' + f, root)).toString('base64');
const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;');

const html = `<!doctype html><html lang="he" dir="rtl"><head><meta charset="utf-8"><style>
@font-face{font-family:R;font-weight:300 900;src:url(${font('Rubik-hebrew-normal-300_900.woff2')}) format('woff2');unicode-range:U+0590-05FF,U+200C-2010}
@font-face{font-family:R;font-weight:300 900;src:url(${font('Rubik-latin-normal-300_900.woff2')}) format('woff2');unicode-range:U+0000-00FF,U+2000-206F}
html,body{margin:0;background:#0C1B55}
.c{position:relative;width:1000px;height:1000px;overflow:hidden;background:#0C1B55;font-family:R,sans-serif;color:#fff}
.art{position:absolute;inset-inline:0;bottom:0;height:520px}
.art img{width:100%;height:100%;display:block;object-fit:cover}
.t{position:absolute;top:92px;inset-inline:0;text-align:center}
.k{font-size:46px;font-weight:500;color:#7BE6D9;letter-spacing:.04em}
.n{font-size:250px;font-weight:800;line-height:1;margin-top:26px;letter-spacing:-.01em}
.l{font-size:92px;font-weight:600;color:#FFD978;margin-top:22px;line-height:1.05}
.s{position:absolute;top:36px;inset-inline-end:44px;font-size:34px;font-weight:500;color:#CFE0FF;opacity:.85}
</style></head><body><div class="c">
<div class="art"><img src="${photo}" alt=""></div>
<div class="s">קמפוס חלל</div>
<div class="t"><div class="k">הפודקאסט של הקורס</div><div class="n">${esc(name)}</div>${line ? `<div class="l">${esc(line)}</div>` : ''}</div>
</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 3 });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
const out = fileURLToPath(new URL('campus/assets/img/podcast-' + course + '.jpg', root));
writeFileSync(out, await page.locator('.c').screenshot({ type: 'jpeg', quality: 86 }));
await browser.close();
console.log(out);
