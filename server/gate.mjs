/* The door of the learning materials.

   Vercel runs this before it serves any file (vercel.json: proxy -> server/gate-proxy.ts). A visitor who is not signed
   in reaches the sign-in page and nothing else; the campus, the chapters, the exams, the videos, the simulations and the
   course packs open only for a registered, active account. Registration itself is open (Google sign-in and a short form),
   so the rule is "known person", not "approved trainee": the in-person course system keeps its own, stricter checks.

   How a browser proves who it is: campus/auth.js copies the account's access token (the one Supabase issues at sign-in)
   into the cookie `campus_at`, and refreshes it before it expires. The token is checked here exactly like on the schedule
   API (server/supabase-auth.mjs): its signature against the project's public keys, then one question to the database,
   asked with the person's own token. This server holds no secret.

   What stays open, because signing in needs it or because it shows nothing by itself:
     /account/          sign-in and registration
     /welcome/          the landing page: what the campus is, for whoever is not signed in. No course content, and it
                        may load files only from itself and from /assets/ (anything under /hub/ or /apollo/ is closed)
     /assets/           the site's scripts, fonts and pictures of the frame (no course content)
     /campus/assets/    fonts
     /admin/            the dashboard's empty frame (its numbers come from the database, which checks the role)
     /apollo-system/    the in-person system's frame: entrance, schedule, attendance, staff (each asks the database itself)
     /api/              functions that check the caller themselves
   Where a visitor is sent: the campus address itself ("/" or "/index.html", with no query or with ?to=sys) leads to the
   landing page /welcome/, which says what the campus is and has the sign-up and sign-in buttons. Every other closed
   address leads to the sign-in page, which brings the person back to the address after signing in. Somebody who has
   signed in on this browser before is not a visitor even when the door's cookie has run out: the account script keeps a
   second cookie, `campus_known` (it holds only "1", and goes at sign-out), and such a browser goes through the sign-in
   page, which renews the door cookie and comes straight back without a stop.

   Everything else is closed, including any folder added later. A path that tries to climb out of an open folder
   ("..", an encoded slash) is treated as closed.

   A static site cannot hide what is public elsewhere: while the GitHub repository is public, the chapter sources can be
   read there. docs/access.md says what is closed and what is not. */
import { checkAccount } from './supabase-auth.mjs';

export const COOKIE = 'campus_at';
export const SIGN_IN_PAGE = '/account/';
export const LANDING_PAGE = '/welcome/';
export const KNOWN = 'campus_known';
const OPEN_FILES = new Set(['/robots.txt', '/favicon.ico']);
const OPEN_DIRS = ['/account/', '/welcome/', '/assets/', '/campus/assets/', '/admin/', '/apollo-system/', '/api/', '/.well-known/'];

export function isPublic(pathname) {
  let p;
  try { p = decodeURIComponent(String(pathname || '')); } catch { return false; }
  if (!p.startsWith('/') || /[\\\u0000-\u001f]|\/\.{1,2}(\/|$)|\/\//.test(p)) return false;
  if (OPEN_FILES.has(p)) return true;
  return OPEN_DIRS.some(d => p === d.slice(0, -1) || p.startsWith(d));
}

/* The token a request carries: an Authorization header (a server asking on a person's behalf, e.g. Riki reading its
   topic data) or the cookie. A token too long for one cookie arrives in pieces campus_at_0, campus_at_1, ... */
export function tokenFrom(request) {
  const m = /^Bearer\s+(\S+)$/i.exec(String(request.headers.get('authorization') || '').trim());
  if (m) return m[1];
  const jar = new Map();
  for (const part of String(request.headers.get('cookie') || '').split(';')) {
    const i = part.indexOf('=');
    if (i < 1) continue;
    const k = part.slice(0, i).trim();
    if (k === COOKIE || k.startsWith(COOKIE + '_')) jar.set(k, part.slice(i + 1).trim());
  }
  if (jar.get(COOKIE)) return jar.get(COOKIE);
  let out = '';
  for (let i = 0; i < 4 && jar.has(COOKIE + '_' + i); i++) out += jar.get(COOKIE + '_' + i);
  return /^[\w-]+\.[\w-]+\.[\w-]+$/.test(out) ? out : (out ? 'x' : '');
}

/* Is the browser opening a page (send it to sign in), or fetching a piece of one (answer with a status)? */
function opensPage(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  const dest = request.headers.get('sec-fetch-dest');
  if (dest) return dest === 'document';
  const mode = request.headers.get('sec-fetch-mode');
  if (mode) return mode === 'navigate';
  return /text\/html/i.test(request.headers.get('accept') || '');
}

const pass = () => new Response(null, { headers: { 'x-middleware-next': '1' } });   // what next() of @vercel/functions returns
const closedHeaders = reason => ({ 'Cache-Control': 'no-store', 'X-Campus-Gate': reason, 'X-Robots-Tag': 'noindex, nofollow' });

function page(status, title, text, extra = {}) {
  const html = `<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">`
    + `<meta name="robots" content="noindex"><title>${title}</title>`
    + `<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1020;color:#f3f0e7;font:17px/1.6 system-ui,sans-serif">`
    + `<main style="max-width:30em;padding:24px;text-align:center"><h1 style="font-size:26px;margin:0 0 10px">${title}</h1><p style="margin:0 0 20px;color:#b6becc">${text}</p>`
    + `<p><a href="${SIGN_IN_PAGE}" target="_top" style="color:#f4c767">לעמוד הכניסה</a></p></main></body></html>`;
  return new Response(html, { status, headers: Object.assign({ 'Content-Type': 'text/html; charset=utf-8' }, extra) });
}

/* The campus address opened by a visitor goes to the landing page (see the top of this file); null for anything else. */
function landingFor(request, url, reason) {
  if (reason !== 'signin' || !opensPage(request)) return null;
  if (url.pathname !== '/' && url.pathname !== '/index.html') return null;
  if (url.search && url.search !== '?to=sys') return null;
  if (new RegExp('(?:^|;\\s*)' + KNOWN + '=1\\s*(?:;|$)').test(String(request.headers.get('cookie') || ''))) return null;
  return LANDING_PAGE + url.search;
}

function refuse(request, url, reason) {
  const headers = closedHeaders(reason);
  if (opensPage(request)) {
    headers.Location = landingFor(request, url, reason) || SIGN_IN_PAGE + '?next=' + encodeURIComponent(url.pathname + url.search);
    return new Response(null, { status: 302, headers });
  }
  const status = reason === 'register' || reason === 'blocked' ? 403 : 401;
  if (request.headers.get('sec-fetch-dest') === 'iframe') {
    return page(status, 'צריך להיכנס מחדש', 'החלק הזה של העמוד נפתח רק לחשבון רשום ומחובר.', headers);
  }
  headers['Content-Type'] = 'application/json; charset=utf-8';
  return new Response(JSON.stringify({ error: reason === 'signin' || reason === 'expired' || reason === 'bad_token' ? 'sign_in' : reason }), { status, headers });
}

/* Is the door in force for this request?
     env.CAMPUS_GATE = 'off'   never: everything is open again (an emergency switch in the Vercel project settings, then redeploy)
     env.CAMPUS_GATE = 'on'    always
     otherwise                 always, except on a Vercel preview deployment (a build of a branch or of a pull request).
   A preview is not public: Vercel's own login stands in front of it (the project's Deployment Protection, which also
   guards every older deployment). And nobody can sign in to the campus on a preview, because Google returns people only
   to the site's two real addresses, so a door there would simply lock the reviewers of a change out of the pages they
   came to review. To see the door work on a preview, send the cookie campus_gate=on with the request. */
export function inForce(request, env = {}) {
  const mode = String(env.CAMPUS_GATE || '').toLowerCase();
  if (mode === 'off') return false;
  if (mode === 'on' || String(env.VERCEL_ENV || '') !== 'preview') return true;
  return /(?:^|;\s*)campus_gate=on\s*(?:;|$)/.test(String(request.headers.get('cookie') || ''));
}

/* One request in, one answer out: pass() to let Vercel serve the file, or the response that closes the door. */
export async function gate(request, env = {}) {
  if (!inForce(request, env)) return pass();
  const url = new URL(request.url);
  if (isPublic(url.pathname)) return pass();

  const token = tokenFrom(request);
  if (!token) return refuse(request, url, 'signin');
  let who;
  try { who = await checkAccount(token, env); }
  catch {
    const headers = Object.assign(closedHeaders('unavailable'), { 'Retry-After': '20' });
    if (opensPage(request)) return page(503, 'בדיקת הכניסה לא זמינה כרגע', 'לא הצלחנו לבדוק את החשבון מול שירות הכניסה. כדאי לנסות שוב בעוד רגע.', headers);
    headers['Content-Type'] = 'application/json; charset=utf-8';
    return new Response(JSON.stringify({ error: 'unavailable' }), { status: 503, headers });
  }
  return who.ok ? pass() : refuse(request, url, who.reason);
}
