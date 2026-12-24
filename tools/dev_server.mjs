#!/usr/bin/env node
/* Local preview of the site with its API, the way Vercel serves it.
     node tools/dev_server.mjs [dir] [--port 8787]        dir defaults to dist/ (run tools/build_web.sh first), site/ also works
   Environment variables are passed to the API as on Vercel, e.g.
     APOLLO_CALENDAR_ICS=https://... APOLLO_SCHEDULE_CODE=test node tools/dev_server.mjs
   Then open http://localhost:8787/apollo-system/schedule/

   --gate   also run the door of the learning materials (server/gate.mjs) in front of the files, as Vercel does
            (vercel.json: proxy). Without it every page opens, which is what the page tests expect. With it, set
            SUPABASE_URL to a sign-in service this machine can reach (tools/e2e_gate.mjs brings its own).
            The renovation lock (server/lock.mjs) is off here; CAMPUS_LOCK=on shows it. */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gate } from '../server/gate.mjs';

const here = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const port = args.includes('--port') ? +args[args.indexOf('--port') + 1] : 8787;
const root = resolve(here, args.find(a => !a.startsWith('--') && !/^\d+$/.test(a)) || 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.ics': 'text/calendar', '.mp3': 'audio/mpeg', '.glb': 'model/gltf-binary' };

/* The paths Vercel sends through the door. The patterns in vercel.json are plain regular expressions, so they are read as such. */
const doors = args.includes('--gate')
  ? [].concat(JSON.parse(await readFile(join(here, 'vercel.json'), 'utf8')).proxy.matcher).map(m => new RegExp('^' + m + '$'))
  : [];

const api = {
  '/api/apollo-schedule': () => import('../api/apollo-schedule.mjs'),
};

createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${port}`);
  if (doors.some(re => re.test(url.pathname))) {
    const headers = new Headers();
    for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
    const r = await gate(new Request(url, { method: req.method, headers }), { CAMPUS_LOCK: 'off', ...process.env });
    if (r.headers.get('x-middleware-next') !== '1') {
      res.writeHead(r.status, Object.fromEntries(r.headers));
      res.end(Buffer.from(await r.arrayBuffer()));
      return;
    }
  }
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
    const headers = { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' };
    /* a part of a file, as Vercel gives it: without it a film cannot be moved to another place */
    const part = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    if (part && +part[1] < body.length) {
      const from = +part[1], to = part[2] ? Math.min(+part[2], body.length - 1) : body.length - 1;
      res.writeHead(206, { ...headers, 'Content-Range': `bytes ${from}-${to}/${body.length}`, 'Content-Length': to - from + 1 });
      res.end(body.subarray(from, to + 1));
      return;
    }
    res.writeHead(200, headers);
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('not found');
  }
}).listen(port, () => console.log(`serving ${root} on http://localhost:${port}`));
