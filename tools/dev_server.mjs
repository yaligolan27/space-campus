#!/usr/bin/env node
/* Local preview of the site with its API, the way Vercel serves it.
     node tools/dev_server.mjs [dir] [--port 8787]        dir defaults to dist/ (run tools/build_web.sh first), site/ also works
   Environment variables are passed to the API as on Vercel, e.g.
     APOLLO_CALENDAR_ICS=https://... APOLLO_SCHEDULE_CODE=test node tools/dev_server.mjs
   Then open http://localhost:8787/apollo-system/schedule/ */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const port = args.includes('--port') ? +args[args.indexOf('--port') + 1] : 8787;
const root = resolve(here, args.find(a => !a.startsWith('--') && !/^\d+$/.test(a)) || 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.ics': 'text/calendar' };

const api = {
  '/api/apollo-schedule': () => import('../api/apollo-schedule.mjs'),
};

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${port}`);
  const route = api[url.pathname.replace(/\/$/, '')];
  if (route) {
    const mod = (await route()).default;
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
    const r = await mod.fetch(new Request(url, { method: req.method, headers }));
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(Buffer.from(await r.arrayBuffer()));
    return;
  }
  let p = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
  let file = join(root, p);
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('not found');
  }
}).listen(port, () => console.log(`serving ${root} on http://localhost:${port}`));
