/* The door of the learning materials.

   Vercel runs this before it serves any file (vercel.json: proxy -> server/gate-proxy.ts). A visitor who is not signed
   in reaches the sign-in page and nothing else; the campus, the chapters, the exams, the videos, the simulations and the
   course packs open only for a registered, active account. Registration itself is open (a Google sign-in, no form),
   so the rule is "known person", not "approved trainee": the in-person course system keeps its own, stricter checks.

   How a browser proves who it is: campus/auth.js copies the account's access token (the one Supabase issues at sign-in)
   into the cookie `campus_at`, and refreshes it before it expires. The token is checked here exactly like on the schedule
   API (server/supabase-auth.mjs): its signature against the project's public keys, then one question to the database,
   asked with the person's own token. This server holds no secret.

   What stays open, because signing in needs it or because it shows nothing by itself:
     /account/          sign-in and registration
     /welcome/          the landing page: what the campus is, for whoever is not signed in. No course content, and it
                        may load files only from itself and from /assets/ (anything under /hub/ or /apollo/ is closed)
     /privacy/ /terms/  the privacy policy and the terms of use, words only (docs/legal.md). Open also while the site is closed:
                        Google and whoever signs in must be able to read them
     /assets/           the site's scripts, fonts and pictures of the frame (no course content)
     /campus/assets/    fonts
     /admin/            the dashboard's empty frame (its numbers come from the database, which checks the role)
     /apollo-system/    the in-person system's frame: entrance, schedule, attendance, staff (each asks the database itself)
     /api/              functions that check the caller themselves
   Where a visitor is sent: the campus address itself ("/" or "/index.html", with no query or with ?to=<screen>) leads to
   the landing page /welcome/, which says what the campus is and has the sign-up and sign-in buttons. A screen of the
   in-person system of Apollo (?to=sys…) leads to the system's own entrance: the sign-in page with the name and the picture
   of the system, and the same accounts (the user, 2026-12-24). Every other closed address leads to the sign-in page, which brings the person back to the address after signing in. Somebody who has
   signed in on this browser before is not a visitor even when the door's cookie has run out: the account script keeps a
   second cookie, `campus_known` (it holds only "1", and goes at sign-out), and such a browser goes through the sign-in
   page, which renews the door cookie and comes straight back without a stop.

   Open to every registered account: the campus screens (/maslul/, "/") and what they read. That is the digital courses.
   The rest of what a registered account could open before is now for the people of the in-person Apollo course
   (approved trainees, its staff) and the admins only (`membersOnly`, asked by the user on 2026-12-21 before handing the
   campus out: "everything locked except the two digital courses"):
     /old/, /hub/       the previous version of the campus (its app, its media), except the course packs and simulations
                        under /hub/packs/<course>/ and /hub/<course>-sims/ that the campus screens read
     /apollo/, /classic/  the in-person course's previous chapter pages, exams, Riki's data
     /spaceeng/         the previous chapter pages of a digital course (the campus screens never open them)
                        except, in every course, the videos and the photographs of its chapters, which the lessons show:
                        /<course>/NN-…/videos/ and /<course>/NN-…/img/
     /demos/            an old demo
   Such an account opening one of these pages goes to the campus; a file answers 403 not_member.
   A course that is not in the campus list (courses/courses.json) is not published at all (tools/build_web.sh).

   A file of a course opens only to who may learn that course (`courseOf`, asked by the user on 2026-12-24: open, locked with a
   request for access, hidden). The database answers which courses those are, in the same question (campus.course_access,
   `courses`): "can" = learns it, "see" = knows that it exists, and may read its outline (/maslul/data/<course>.json) and
   nothing else. A course that is in neither list answers like the locked one: the file says 403 no_course.

   While the site is closed for renovations (server/lock.mjs) only an admin gets as far as these rules: `locked` below
   answers everybody else first.

   Everything else is closed, including any folder added later. A path that tries to climb out of an open folder
   ("..", an encoded slash) is treated as closed.

   A static site cannot hide what is public elsewhere: while the GitHub repository is public, the chapter sources can be
   read there. docs/access.md says what is closed and what is not. */
import { checkAccount } from './supabase-auth.mjs';
import { lockOn, lockPage, MANAGER, MANAGER_DOOR } from './lock.mjs';

export const COOKIE = 'campus_at';
export const SIGN_IN_PAGE = '/account/';
export const LANDING_PAGE = '/welcome/';
export const KNOWN = 'campus_known';
/* only the in-person Apollo course's people and the admins (see the top of this file) */
const MEMBER_DIRS = ['/old/', '/hub/', '/apollo/', '/classic/', '/spaceeng/', '/demos/'];
const FOR_EVERY_ACCOUNT = [/^\/hub\/packs\/[a-z][a-z0-9]*\//, /^\/hub\/[a-z][a-z0-9]*-sims\//, /^\/(?!classic\/|old\/|hub\/|demos\/)[a-z][a-z0-9]*\/\d\d-[a-z0-9-]+\/(videos|img)\//];
export function membersOnly(pathname) {
  let p;
  try { p = decodeURIComponent(String(pathname || '/')); } catch { return true; }
  if (p.includes('..') || p.includes('\\') || /%2f/i.test(String(pathname))) return true;
  if (!MEMBER_DIRS.some(d => p === d.slice(0, -1) || p.startsWith(d))) return false;
  return !FOR_EVERY_ACCOUNT.some(r => r.test(p));
}
/* Which course a file belongs to, or null when it belongs to none. Every folder at the top of the site that is not one of the
   site's own is a course's folder, so a new course is closed from its first day without a line here. */
const SITE_DIRS = new Set(['account', 'welcome', 'privacy', 'terms', 'assets', 'campus', 'admin', 'apollo-system', 'api', '.well-known', 'maslul', 'hub', 'old', 'classic', 'demos', 'courses']);
const OF_COURSE = [/^\/hub\/packs\/([^/]+)\//, /^\/hub\/([^/]+)-sims(?:\/|$)/, /^\/maslul\/lessons\/([^/]+)\//, /^\/maslul\/data\/(?!catalog\.json$)([a-z0-9]+)/i, /^\/courses\/([^/]+)\//];
export function courseOf(pathname) {
  let p;
  try { p = decodeURIComponent(String(pathname || '/')); } catch { return '?'; }
  if (/\/\/|\\|\/\.{1,2}(\/|$)/.test(p) || /%2f/i.test(String(pathname))) return '?';      /* an address that hides where it leads belongs to a course nobody has */
  for (const r of OF_COURSE) { const m = r.exec(p); if (m) return m[1]; }
  const top = /^\/([^/]+)\//.exec(p);
  return top && !SITE_DIRS.has(top[1]) ? top[1] : null;
}
/* who: the answer of checkAccount. Until the database has the levels of access (`courses` is null) every account reads every course, as before. */
export function mayRead(who, pathname) {
  const id = courseOf(pathname);
  if (!id || !who.courses || who.role === 'admin') return true;
  return who.courses.can.includes(id) || (who.courses.see.includes(id) && pathname === '/maslul/data/' + id + '.json');
}
const OPEN_FILES = new Set(['/robots.txt', '/favicon.ico']);
const OPEN_DIRS = ['/account/', '/welcome/', '/privacy/', '/terms/', '/assets/', '/campus/assets/', '/admin/', '/apollo-system/', '/api/', '/.well-known/'];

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

/* Is the browser opening a page (send it to sign in), or fetching a piece of one (answer with a status)?
   An app that draws the preview of a link somebody sent (WhatsApp, Telegram…) opens pages only, and often asks for "anything"
   and not for a page. It goes where a visitor goes: to the entry page, whose head says what to show (a link to the in-person system:
   systemPreview, below). Nothing opens for it. */
const PREVIEW = /WhatsApp|facebookexternalhit|TelegramBot|Slackbot|Twitterbot|LinkedInBot|Discordbot/i;
function opensPage(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false;
  const dest = request.headers.get('sec-fetch-dest');
  if (dest) return dest === 'document';
  const mode = request.headers.get('sec-fetch-mode');
  if (mode) return mode === 'navigate';
  return /text\/html/i.test(request.headers.get('accept') || '') || PREVIEW.test(request.headers.get('user-agent') || '');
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
  if (!isShell(url.pathname) || !/(?:^|\/|index\.html)$/.test(url.pathname)) return null;   /* "/" or the app's page */
  /* ?to=<screen> travels along. Vercel hands the query over with "/" written as %2F, so it is read, not compared as text */
  const keys = [...url.searchParams.keys()], to = url.searchParams.get('to');
  if (keys.length && !(keys.length === 1 && to && /^[\w\/-]+$/.test(to))) return null;
  if (knownBrowser(request)) return null;
  /* the in-person system has an entrance of its own: its sign-in, not the campus's landing page (the user, 2026-12-24) */
  if (to && /^sys(?:\/|$)/.test(to)) return SIGN_IN_PAGE + '?next=' + encodeURIComponent('/?to=' + to);
  return LANDING_PAGE + (to ? '?to=' + to : '');
}

function refuse(request, url, reason) {
  const headers = closedHeaders(reason);
  if ((reason === 'not_member' || reason === 'no_course') && opensPage(request)) {
    headers.Location = '/maslul/';
    return new Response(null, { status: 302, headers });
  }
  if (opensPage(request)) {
    headers.Location = landingFor(request, url, reason) || SIGN_IN_PAGE + '?next=' + encodeURIComponent(url.pathname + url.search);
    return new Response(null, { status: 302, headers });
  }
  const status = reason === 'register' || reason === 'blocked' || reason === 'not_member' || reason === 'no_course' ? 403 : 401;
  if (request.headers.get('sec-fetch-dest') === 'iframe') {
    if (reason === 'no_course') return page(status, 'הקורס הזה סגור', 'החלק הזה של העמוד פתוח רק למי שקיבל גישה לקורס.', headers);
    if (reason === 'not_member') return page(status, 'החלק הזה סגור', 'החלק הזה של העמוד פתוח רק לאנשי הקורס הפרונטלי.', headers);
    return page(status, 'צריך להיכנס מחדש', 'החלק הזה של העמוד נפתח רק לחשבון רשום ומחובר.', headers);
  }
  headers['Content-Type'] = 'application/json; charset=utf-8';
  return new Response(JSON.stringify({ error: reason === 'signin' || reason === 'expired' || reason === 'bad_token' ? 'sign_in' : reason }), { status, headers });
}

/* The preview of a link to the in-person system carries the system's own name and photograph (it stands apart from the campus: the user,
   2026-12-24). Its entrance is the page of the campus's sign-in, whose head speaks of the campus (engine/share.html), so here the door
   answers by itself, and only to an app that draws a preview: a few words and a picture, nothing of the material.
   The system is what the address opens (?to=sys…, also when it waits behind the sign-in), or the course's own address when nothing else waits. */
const COURSE_AT = 'https://apollo-course-il.vercel.app/', SYSTEM_PICTURE = 'assets/img/share-apollo.jpg?v=9a5fb564';      /* tools/share_image.mjs */
function systemPreview(request, url) {
  if (!/^(?:GET|HEAD)$/.test(request.method) || request.headers.get('sec-fetch-dest') || !PREVIEW.test(request.headers.get('user-agent') || '')) return null;
  const door = /^\/account\/?(?:index\.html)?$/.test(url.pathname);
  if ((!door && !/^\/(?:maslul\/)?(?:index\.html)?$/.test(url.pathname)) || url.searchParams.has('join')) return null;      /* join: an invitation, and it is to the campus */
  const to = door ? (/[?&]to=([^&#]*)/.exec(url.searchParams.get('next') || '') || [])[1] : url.searchParams.get('to');
  if (to ? !/^sys(?:\/|%2F|$)/i.test(to) : url.host !== new URL(COURSE_AT).host) return null;
  const is = { 'og:type': 'website', 'og:locale': 'he_IL', 'og:site_name': 'מערכת אפולו', 'og:title': 'מערכת אפולו',
    'og:description': 'לחניכים ולסגל של הקורס הפרונטלי: לוח הזמנים, חומרי הלימוד והתרגול.', 'og:url': COURSE_AT,
    'og:image': COURSE_AT + SYSTEM_PICTURE, 'og:image:type': 'image/jpeg', 'og:image:width': '1200', 'og:image:height': '630',
    'og:image:alt': 'אנטנה גדולה לתקשורת עם חלליות, בשעת דמדומים, והכיתוב: מערכת אפולו' };
  const html = '<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8"><title>מערכת אפולו</title>'
    + Object.keys(is).map((k) => `<meta property="${k}" content="${is[k]}">`).join('') + '<meta name="twitter:card" content="summary_large_image">'
    + `<p><a href="${SIGN_IN_PAGE}?next=${encodeURIComponent('/?to=sys')}">כניסה למערכת אפולו</a></p></html>`;
  return new Response(request.method === 'HEAD' ? null : html, { headers: Object.assign(closedHeaders('preview'), { 'Content-Type': 'text/html; charset=utf-8' }) });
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

/* The site's screens (the address "/" and the app at /maslul/: its page, scripts and styles) hold no course material:
   everything they show comes from /maslul/data/, the packs and the simulations, which stay closed. So a browser that
   has signed in here before (campus_known) gets them without the account check, also after the door's cookie ran out:
   the app renews the cookie itself (CampusAuth.door) before it asks for any material, instead of a trip through the
   account page and back. campus_known is only a hint (anyone can write it), so whatever passes thanks to it is in
   effect open to all: only these files, never a folder below /maslul/. A plain visitor still goes to the landing page. */
const SHELL = /^\/(?:index\.html)?$|^\/maslul\/(?:index\.html|[\w.-]+\.(?:js|css))?$/;
export function isShell(pathname) { return SHELL.test(String(pathname || '')); }
function knownBrowser(request) { return new RegExp('(?:^|;\\s*)' + KNOWN + '=1\\s*(?:;|$)').test(String(request.headers.get('cookie') || '')); }

/* The previous version's pages of the in-person system (its chapter pages, course map, practice, personal area, Riki,
   part exams, the system's entrance, schedule, attendance, commanders, and the dashboard's page) live on in the build,
   but the site has ONE version: a browser that opens one of them (a bookmark, an old link) lands on the same screen in
   the site's design. Only a page opened by the browser itself (Sec-Fetch-Dest: document), never a frame or a fetch, and
   never a file (Riki's data.json, videos, the dashboard's scripts and /admin/media.html stay as they are). A developer
   who needs an old page sends the cookie campus_old=1. Returns the new address, or null. */
export function newScreenFor(pathname) {
  let p;
  try { p = decodeURIComponent(String(pathname || '')); } catch { return null; }
  p = p.replace(/index\.html$/, '');
  if (!p.endsWith('/')) return null;
  const to = (r) => '/maslul/?to=' + r;
  let m;
  if (p === '/apollo-system/') return to('sys');
  if ((m = /^\/apollo-system\/(schedule|checkin)\/$/.exec(p))) return to('sys/' + m[1]);
  if (p === '/apollo-system/staff/') return to('sys/staff/today');
  if (p === '/admin/') return to('sys/admin');
  if (p === '/apollo/' || p === '/apollo/map/') return to('sys/course');
  if ((m = /^\/apollo\/(practice|me|riki)\/$/.exec(p))) return to('sys/' + m[1]);
  if ((m = /^\/apollo\/exam-(p\d)\/$/.exec(p))) return to('sys/exam/part/' + m[1]);
  if ((m = /^\/apollo\/(\d\d)-[\w-]+\/$/.exec(p))) return to('sys/lesson/ap' + m[1] + '/L1');
  return null;
}
function wantsOld(request) { return /(?:^|;\s*)campus_old=1\s*(?:;|$)/.test(String(request.headers.get('cookie') || '')); }

/* The site is closed for renovations (server/lock.mjs). null = the usual rules decide: the request comes from an admin,
   or it is a file (never a page) that the usual rules open or refuse by themselves, with no material in it for a visitor.
   Anything else gets the renovation page, also when the sign-in service cannot be asked. The one way in is the sign-in
   page, for a browser that pressed "כניסת מנהלים" there. */
const LEGAL = /^\/(?:privacy|terms)\/?$/;
const isManager = request => new RegExp('(?:^|;\\s*)' + MANAGER + '=1\\s*(?:;|$)').test(String(request.headers.get('cookie') || ''));
async function locked(request, url, env) {
  const p = url.pathname, token = tokenFrom(request);
  const file = /\.(?!html?$)[a-z0-9]+$/i.test(p);
  if (LEGAL.test(p)) return null;
  if (isPublic(p) && (file || p.startsWith('/api/'))) return null;             /* scripts, styles, fonts, robots.txt */
  let who = { ok: false, reason: 'signin' };
  if (token) { try { who = await checkAccount(token, env); } catch { return lockPage(); } }
  if (who.ok && who.role === 'admin') return null;
  const signInPage = /^\/account\/?$/.test(p);
  if (signInPage && url.search === MANAGER_DOOR.slice(MANAGER_DOOR.indexOf('?'))) {
    /* already signed in with an account that is not an admin's: the account page itself, where one can change accounts */
    const to = who.ok ? SIGN_IN_PAGE : SIGN_IN_PAGE + '?next=' + encodeURIComponent('/maslul/');
    return new Response(null, { status: 302, headers: { Location: to, 'Set-Cookie': `${MANAGER}=1; Path=/; Max-Age=${30 * 86400}; SameSite=Lax; Secure; HttpOnly`, 'Cache-Control': 'no-store', 'X-Campus-Gate': 'locked' } });
  }
  if (signInPage && isManager(request)) return null;
  if (who.ok || who.reason === 'blocked' || who.reason === 'register') {
    if (opensPage(request) || !file) return lockPage();
    return new Response('{"error":"locked"}', { status: 503, headers: Object.assign(closedHeaders('locked'), { 'Content-Type': 'application/json; charset=utf-8', 'Retry-After': '3600' }) });
  }
  if (opensPage(request)) return isManager(request) ? refuse(request, url, 'expired') : lockPage();   /* an admin whose hour ran out: through the sign-in page and back */
  return file ? null : lockPage();
}

/* One request in, one answer out: pass() to let Vercel serve the file, or the response that closes the door. */
export async function gate(request, env = {}) {
  const url = new URL(request.url);
  if (lockOn(env) && inForce(request, env)) {
    const closed = await locked(request, url, env);
    if (closed) return closed;
  }
  const card = systemPreview(request, url);
  if (card) return card;
  if (opensPage(request) && !wantsOld(request)) {
    const to = newScreenFor(url.pathname);
    if (to) return new Response(null, { status: 302, headers: { Location: to, 'Cache-Control': 'no-store', 'X-Campus-Gate': 'moved' } });
  }
  if (!inForce(request, env)) return pass();
  if (isPublic(url.pathname)) return pass();
  if (isShell(url.pathname)) {
    if (tokenFrom(request) || knownBrowser(request)) return pass();       /* the app checks the sign-in itself before any material */
    return refuse(request, url, 'signin');                                /* a visitor: the landing page */
  }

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
  if (!who.ok) return refuse(request, url, who.reason);
  if (membersOnly(url.pathname) && !who.member) return refuse(request, url, 'not_member');
  if (!mayRead(who, url.pathname)) {
    /* the answer that is kept may be older than an approval: ask again before saying no */
    try { who = await checkAccount(token, env, true); } catch { /* the kept answer stands */ }
    if (!who.ok) return refuse(request, url, who.reason);
    if (!mayRead(who, url.pathname)) return refuse(request, url, 'no_course');
  }
  return pass();
}
