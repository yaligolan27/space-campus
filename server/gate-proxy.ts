// @ts-nocheck
/* Vercel Routing Middleware (vercel.json: proxy.entrypoint). It runs before any file is served and closes the learning
   materials to whoever is not signed in with a registered account. All the logic, and the reasons, are in gate.mjs.

   This file exists only because Vercel's entrypoint must be a .ts or .js file. Vercel compiles a .ts file here to
   CommonJS, and CommonJS cannot `require` an ES module, so gate.mjs is loaded with import(), once per instance.
   A static `import ... from './gate.mjs'` builds fine and then fails on every request (seen on a preview, 2026-12-14). */
let loading = null;

export default async function proxy(request: Request) {
  try {
    loading = loading || import('./gate.mjs');
    const { gate } = await loading;
    return await gate(request, process.env);
  } catch (e) {
    loading = null;
    console.error('gate failed', e);
    return new Response('{"error":"unavailable"}', { status: 503, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '20' } });
  }
}
