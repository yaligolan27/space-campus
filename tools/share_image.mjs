/* The pictures that WhatsApp, Telegram and the like show under a link, 1200 x 630.
   share.jpg: a link to the campus. The first picture of the entry page (campus/assets/entry/open.webp), the logo and the sentence of that
   screen. It names no course. Run it again when the logo or that picture changes: node tools/share_image.mjs share
   share-apollo.jpg: a link to the in-person system of Apollo. The photograph and the name that stand on its entrance (sys-door in
   engine/maslul.css). Run it again when they change: node tools/share_image.mjs share-apollo   and write the new mark of the file in
   SYSTEM_PICTURE of server/gate.mjs (tools/test_gate.mjs says which).
   What matters stands in the middle, because WhatsApp sometimes shows only the square in the middle of a picture. */
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), AT = 'http://share.test/';
const TYPES = { '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const svg = (name) => readFile(join(ROOT, 'engine', name), 'utf8');
const PICTURES = {
  share: { css: `body{text-align:center}
img{position:absolute;left:0;top:-14px;width:1200px;height:675px}
i{position:absolute;inset:0;background:radial-gradient(70% 62% at 50% 50%,rgba(2,4,11,.62),rgba(2,4,11,0))}
.logo{position:absolute;left:310px;top:186px;width:580px;height:auto}
p{position:absolute;inset-inline:0;top:352px;font-size:46px;font-weight:500}`,
  body: `<img src="${AT}assets/entry/open.webp" alt=""><i></i>${await svg('logo-word.svg')}<p>לומדים חלל מכל מקום</p>` },
  'share-apollo': { css: `img{position:absolute;left:0;top:-60px;width:1200px;height:750px}
i{position:absolute;inset:0;background:linear-gradient(rgba(2,4,11,.72),rgba(2,4,11,.35) 38%,rgba(2,4,11,0) 60%)}
p{position:absolute;inset-inline:0;top:60px;display:flex;justify-content:center;align-items:center;gap:24px;font-size:84px;font-weight:600;letter-spacing:-.01em;line-height:1}
svg{width:auto;height:88px}`,
  body: `<img src="${AT}assets/walls/dish.webp" alt=""><i></i><p>${await svg('logo-mark.svg')}מערכת אפולו</p>` }
};
const browser = await chromium.launch();
for (const name of process.argv.length > 2 ? process.argv.slice(2) : Object.keys(PICTURES)) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const html = `<!DOCTYPE html><html lang="he" dir="rtl"><meta charset="utf-8"><link rel="stylesheet" href="${AT}assets/fonts/fonts.css"><style>
*{margin:0}body{width:1200px;height:630px;position:relative;overflow:hidden;background:#02040B;color:#fff;font-family:Rubik,sans-serif;--lg-a:#fff;--lg-b:#FFB21A}
${PICTURES[name].css}
</style><body>${PICTURES[name].body}</body></html>`;
  await page.route(AT + '**', async (r) => {
    const p = new URL(r.request().url()).pathname;
    if (p === '/') return r.fulfill({ contentType: 'text/html', body: html });
    r.fulfill({ contentType: TYPES[extname(p)] || 'application/octet-stream', body: await readFile(join(ROOT, 'campus', p)) });
  });
  await page.goto(AT, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: join(ROOT, 'campus/assets/img', name + '.jpg'), type: 'jpeg', quality: 86 });
  await page.close();
}
await browser.close();
