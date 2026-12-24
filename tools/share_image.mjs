/* The picture that WhatsApp, Telegram and the like show under a link to the campus: campus/assets/img/share.jpg.
   Run it again when the logo or the first picture of the entry page changes: node tools/share_image.mjs
   The first picture of the entry page (campus/assets/entry/open.webp), the logo and the sentence of that screen, 1200 x 630.
   What matters stands in the middle, because WhatsApp sometimes shows only the square in the middle of it. It names no course. */
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), AT = 'http://share.test/';
const TYPES = { '.css': 'text/css', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const logo = await readFile(join(ROOT, 'engine/logo-word.svg'), 'utf8');
const html = `<!DOCTYPE html><html lang="he" dir="rtl"><meta charset="utf-8"><link rel="stylesheet" href="${AT}assets/fonts/fonts.css"><style>
*{margin:0}body{width:1200px;height:630px;position:relative;overflow:hidden;background:#02040B;color:#fff;font-family:Rubik,sans-serif;text-align:center;--lg-a:#fff;--lg-b:#FFB21A}
img{position:absolute;left:0;top:-14px;width:1200px;height:675px}
i{position:absolute;inset:0;background:radial-gradient(70% 62% at 50% 50%,rgba(2,4,11,.62),rgba(2,4,11,0))}
.logo{position:absolute;left:310px;top:186px;width:580px;height:auto}
p{position:absolute;inset-inline:0;top:352px;font-size:46px;font-weight:500}
</style><body><img src="${AT}assets/entry/open.webp" alt=""><i></i>${logo}<p>לומדים חלל מכל מקום</p></body></html>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.route(AT + '**', async (r) => {
  const p = new URL(r.request().url()).pathname;
  if (p === '/') return r.fulfill({ contentType: 'text/html', body: html });
  r.fulfill({ contentType: TYPES[extname(p)] || 'application/octet-stream', body: await readFile(join(ROOT, 'campus', p)) });
});
await page.goto(AT, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(ROOT, 'campus/assets/img/share.jpg'), type: 'jpeg', quality: 86 });
await browser.close();
