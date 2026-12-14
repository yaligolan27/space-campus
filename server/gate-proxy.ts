// @ts-nocheck
/* Vercel Routing Middleware (vercel.json: proxy.entrypoint). It runs before any file is served and closes the learning
   materials to whoever is not signed in with a registered account. All the logic, and the reasons, are in gate.mjs.
   This file exists only because Vercel's entrypoint must be a .ts or .js file. */
import { gate } from './gate.mjs';

export default async function proxy(request: Request) {
  try {
    return await gate(request, process.env);
  } catch (e) {
    console.error('gate failed', e);
    return new Response('{"error":"unavailable"}', { status: 503, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Retry-After': '20' } });
  }
}
