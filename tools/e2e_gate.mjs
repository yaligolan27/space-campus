#!/usr/bin/env node
/* End-to-end check of the door of the learning materials: the real pages, the real door code, signed tokens, a browser.
   Nothing leaves this machine.

     node tools/e2e_gate.mjs [--shots DIR]        (run tools/build_web.sh first; reads dist/)

   One process plays three parts:
     the site      dist/ as static files behind server/gate.mjs, on the paths vercel.json sends through it (what Vercel runs)
     the sign-in   a stand-in for Supabase: public keys (JWKS) and campus.course_access() for the door, and for the browser
                   the Google round trip, token renewal, campus.me() and campus.register()
     the people    made-up accounts: registered, signing in for the first time, blocked, and one the door never accepts
   Then a browser walks the ways a person can arrive: as a visitor, signing in for the first time, already signed in on
   the day the door is switched on, with a sign-in that ran out, signing out. */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, readdir, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateKeyPairSync, randomUUID, sign } from 'node:crypto';
import { gate, COOKIE } from '../server/gate.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null;
const ROOT = resolve(here, 'dist');
const REAL_SB = 'https://nnwacphiiwauzytzhsgw.supabase.co', TOKEN_KEY = 'sb-nnwacphiiwauzytzhsgw-auth-token';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.mp4': 'video/mp4', '.txt': 'text/plain' };
const doors = [].concat(JSON.parse(await readFile(join(here, 'vercel.json'), 'utf8')).proxy.matcher).map((m) => new RegExp('^' + m + '$'));

/* ---------- made-up accounts ---------- */
const PEOPLE = {
  dana: { sub: 'u-dana', email: 'dana@example.com', name: 'דנה לוי', status: 'active', registered: true, member: true },   // in the in-person course (the door's answer)
  adi: { sub: 'u-adi', email: 'adi@example.com', name: 'עדי מור', status: 'active', registered: true, member: true, admin: true },   // a campus admin
  ron: { sub: 'u-ron', email: 'ron@example.com', name: 'רון בר', status: 'active', registered: true },             // registered to the campus only
  noam: { sub: 'u-noam', email: 'noam@example.com', name: '', status: 'pending', registered: false },            // signs in for the first time
  gal: { sub: 'u-gal', email: 'gal@example.com', name: 'גל שחר', status: 'blocked', registered: true },
  tal: { sub: 'u-tal', email: 'tal@example.com', name: 'טל אורן', status: 'pending', registered: true, mode: 'approval' },   // filled the form, waits for an admin to approve (registration mode "approval")
  lea: { sub: 'u-lea', email: 'lea@example.com', name: 'לאה דגן', status: 'active', registered: true, courses: { can: ['spaceeng'], see: ['spaceeng', 'apollo'] } },   // one course is hers, the other is locked
  odd: { sub: 'u-odd', email: 'odd@example.com', name: 'עדי רון', status: 'active', registered: true, door: 'none' },   // the door never accepts this one
};
const bySub = Object.fromEntries(Object.values(PEOPLE).map((p) => [p.sub, p]));
const keys = generateKeyPairSync('ec', { namedCurve: 'P-256' });
const jwk = { ...keys.publicKey.export({ format: 'jwk' }), kid: 'k1', alg: 'ES256', use: 'sig' };
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const claimsOf = (tok) => { try { return JSON.parse(Buffer.from(String(tok).split('.')[1], 'base64url').toString('utf8')); } catch { return {}; } };

let WEB = '', SB = '', env = {};
const counts = { access: 0, renewals: 0 };
function userOf(p) { return { id: p.sub, aud: 'authenticated', role: 'authenticated', email: p.email, app_metadata: { provider: 'google' }, user_metadata: { full_name: p.name } }; }
function sessionOf(p, ttl = 3600) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64({ alg: 'ES256', kid: 'k1', typ: 'JWT' });
  const body = b64({ iss: SB + '/auth/v1', aud: 'authenticated', role: 'authenticated', sub: p.sub, email: p.email, iat: now, exp: now + ttl, jti: randomUUID() });
  const sig = sign('sha256', Buffer.from(head + '.' + body), { key: keys.privateKey, dsaEncoding: 'ieee-p1363' }).toString('base64url');
  return { access_token: head + '.' + body + '.' + sig, refresh_token: 'r-' + p.sub, token_type: 'bearer', expires_in: ttl, expires_at: now + ttl, user: userOf(p) };
}
function meOf(p) {
  return {
    profile: { id: p.sub, email: p.email, display_name: p.name || p.email.split('@')[0], full_name: p.registered ? p.name : null, phone: p.registered ? '0501234567' : null,
      org: {}, avatar_url: null, role: 'student', status: p.status, registered_at: p.registered ? '2026-12-01T08:00:00Z' : null },
    is_admin: false, registration_mode: p.mode || 'open', forms: { profile: [], enroll: [] }, cohorts: [], enrollments: [], staff: [],
  };
}

/* ---------- one server: the site behind the door, and the door's view of the sign-in service ---------- */
const server = createServer(async (req, res) => {
  const url = new URL(req.url, WEB || 'http://127.0.0.1');
  const send = (status, type, body) => { res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' }); res.end(body); };
  try {
    if (url.pathname === '/sb/auth/v1/.well-known/jwks.json') return send(200, 'application/json', JSON.stringify({ keys: [jwk] }));
    if (url.pathname === '/sb/rest/v1/rpc/course_access') {
      counts.access++;
      const p = bySub[claimsOf(String(req.headers.authorization || '').split(' ')[1]).sub];
      return send(200, 'application/json', JSON.stringify({ status: p ? p.door || p.status : 'none', member: !!(p && p.member), role: p && p.member ? (p.admin ? 'admin' : 'trainee') : null, ...(p && p.courses ? { courses: p.courses } : {}) }));
    }
    if (doors.some((re) => re.test(url.pathname))) {
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
      const r = await gate(new Request(url, { method: req.method, headers }), env);
      if (r.headers.get('x-middleware-next') !== '1') {
        res.writeHead(r.status, Object.fromEntries(r.headers));
        return res.end(Buffer.from(await r.arrayBuffer()));
      }
    }
    let p = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
    let file = join(ROOT, p);
    if (!file.startsWith(ROOT)) return send(403, 'text/plain', 'no');
    if ((await stat(file).catch(() => null))?.isDirectory()) file = join(file, 'index.html');
    return send(200, TYPES[extname(file)] || 'application/octet-stream', await readFile(file));
  } catch { send(404, 'text/plain', 'not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
WEB = `http://127.0.0.1:${server.address().port}`; SB = WEB + '/sb';
env = { SUPABASE_URL: SB, SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test', CAMPUS_LOCK: 'off' };

/* ---------- the browser ---------- */
let pass = 0; const fails = [], problems = [];
const ok = (cond, name) => { if (cond) pass++; else { fails.push(name); console.log('  ✗ ' + name); } };
if (SHOTS) await mkdir(SHOTS, { recursive: true });
const browser = await chromium.launch();
let google = null;                       // who "Google" signs in next
let last = null;                         // the browser window that was opened last, for the report when a step times out

/* The campus home a signed-in browser lands on: the campus page ("/", one button in front of the courses), or the new
   screens (/maslul/) for a browser that chose them, as the landing page does. '' when neither came. */
async function home(V) {
  const old = V.page.getByRole('button', { name: 'לקורסים שלי' }).waitFor().then(() => '/');
  const fresh = V.page.waitForURL((u) => u.pathname.startsWith('/maslul/')).then(() => '/maslul/');
  return Promise.any([old, fresh]).catch(() => '');
}

async function open(person, { width = 1280, height = 900, ttl = 3600, cookie = false, known = true } = {}) {
  const phone = width <= 760;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, locale: 'he-IL', timezoneId: 'Asia/Jerusalem', isMobile: phone, hasTouch: phone });
  /* the browser's side of the sign-in service. The real project is never called. */
  await context.route(REAL_SB + '/**', async (route) => {
    const rq = route.request(), u = new URL(rq.url());
    const json = (status, body) => route.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
    if (rq.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } });
    const who = bySub[claimsOf(String(rq.headers().authorization || '').split(' ')[1]).sub];
    if (u.pathname === '/auth/v1/settings') return json(200, { external: { google: true } });
    if (u.pathname === '/auth/v1/authorize') {            // the trip to Google and back, with the tokens in the address as Supabase returns them
      const s = sessionOf(google);
      const back = u.searchParams.get('redirect_to') + `#access_token=${s.access_token}&refresh_token=${s.refresh_token}&expires_in=${s.expires_in}&expires_at=${s.expires_at}&token_type=bearer`;
      return route.fulfill({ status: 302, headers: { location: back } });
    }
    if (u.pathname === '/auth/v1/token') {
      let body = {}; try { body = JSON.parse(rq.postData() || '{}'); } catch { /* none */ }
      const p = bySub[String(body.refresh_token || '').replace(/^r-/, '')];
      if (!p) return json(400, { error: 'invalid_grant', error_description: 'Invalid Refresh Token' });
      counts.renewals++;
      return json(200, sessionOf(p));
    }
    if (u.pathname === '/auth/v1/user') return who ? json(200, userOf(who)) : json(401, { message: 'no' });
    if (u.pathname === '/auth/v1/logout') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*' } });
    if (u.pathname === '/rest/v1/rpc/me') return who ? json(200, meOf(who)) : json(401, { code: '42501', message: 'not signed in' });
    if (u.pathname === '/rest/v1/rpc/register') {
      if (!who) return json(401, { code: '42501', message: 'not signed in' });
      let body = {}; try { body = JSON.parse(rq.postData() || '{}'); } catch { /* none */ }
      who.name = body.p_full_name || who.name; who.registered = true; who.status = 'active';
      return json(200, meOf(who));
    }
    if (u.pathname.startsWith('/rest/v1/rpc/')) return json(200, null);
    return json(200, []);
  });
  if (person) {
    const s = sessionOf(person, ttl);
    await context.addInitScript(([k, v]) => { try { if (!localStorage.getItem(k) && !sessionStorage.getItem('e2e-out')) localStorage.setItem(k, v); } catch (e) { /* ignore */ } }, [TOKEN_KEY, JSON.stringify(s)]);
    if (cookie) await context.addCookies([{ name: COOKIE, value: s.access_token, url: WEB, sameSite: 'Lax' }]);      /* a browser that was here before: the door's cookie is already in place */
    if (known) await context.addCookies([{ name: 'campus_known', value: '1', url: WEB, sameSite: 'Lax' }]);           /* the account script writes it with every sign-in; known:false = a sign-in from before it existed */
  }
  const page = await context.newPage();
  const seen = [], refused = [];
  /* every page that was really loaded into the window (a redirect on the way, or the address bar being tidied, is not one) */
  page.on('response', (r) => { const q = r.request(); if (q.isNavigationRequest() && q.frame() === page.mainFrame() && r.status() < 300) seen.push(new URL(r.url()).pathname); });
  page.on('response', (r) => { if (r.url().startsWith(WEB) && [401, 403, 503].includes(r.status())) refused.push(new URL(r.url()).pathname); });
  page.on('pageerror', (e) => problems.push(`${person ? person.sub : 'visitor'}: ${e.message}`));
  const path = () => new URL(page.url()).pathname;
  const door = async () => (await context.cookies(WEB)).find((c) => c.name === COOKIE);
  const said = [];
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') said.push(m.text().slice(0, 200)); });
  last = { context, page, seen, refused, path, door, said };
  return last;
}
const settle = (page, ms = 400) => page.waitForLoadState('networkidle').then(() => page.waitForTimeout(ms));
const firstVideo = async () => {
  for (const d of await readdir(join(ROOT, 'apollo'))) {
    const dir = join(ROOT, 'apollo', d);
    if (!(await stat(dir)).isDirectory()) continue;
    const walk = async (at, rel) => { for (const f of await readdir(at)) { const p = join(at, f); if ((await stat(p)).isDirectory()) { const r = await walk(p, rel + f + '/'); if (r) return r; } else if (f.endsWith('.mp4')) return rel + f; } return null; };
    const hit = await walk(dir, `/apollo/${d}/`);
    if (hit) return hit;
  }
  return null;
};

try {
  console.log('1. a visitor sees the landing page or the sign-in page, and nothing of the materials');
  {
    const V = await open(null);
    await V.page.goto(WEB + '/'); await settle(V.page);
    ok(V.path() === '/welcome/', 'the campus address leads to the landing page');
    ok((await V.page.locator('[data-signin]').count()) >= 1, 'with its sign-up and sign-in buttons');
    ok(V.refused.length === 0, 'the landing page loads whole: ' + V.refused.join(', '));
    await V.page.goto(WEB + '/index.html'); await settle(V.page);
    ok(V.path() === '/welcome/', 'also from /index.html');
    /* the in-person system of Apollo: an entrance of its own, with the same accounts (the user, 2026-12-24) */
    await V.page.goto(WEB + '/?to=sys'); await settle(V.page);
    ok(V.path() === '/account/' && (await V.page.title()) === 'כניסה למערכת אפולו', 'the address of the system of Apollo leads to its own sign-in (' + V.path() + ', ' + (await V.page.title()) + ')');
    ok(/כניסה למערכת/.test(await V.page.locator('.signin h1').innerText()) && /לחניכים ולסגל/.test(await V.page.locator('.signin').innerText()) && /אותו חשבון/.test(await V.page.locator('.signin').innerText()), 'which says whom it is for, and that the account is the one of the campus');
    ok(/מערכת אפולו/.test(await V.page.locator('.topbar .brand').innerText()) && !(await V.page.locator('.topbar .brand .logo-word').count()), 'with the name of the system at the top, not of the campus');
    ok(/\/dish/.test(await V.page.locator('.door-v img').evaluate((im) => im.currentSrc)), 'and its own photograph');
    ok(V.refused.length === 0, 'it loads whole: ' + V.refused.join(', '));
    if (SHOTS) await V.page.screenshot({ path: join(SHOTS, 'gate-system-door.png') });
    await V.page.goto(WEB + '/hub/'); await settle(V.page);
    ok(V.path() === '/account/', 'any other closed address leads to the sign-in page');
    ok(!/next=/.test(V.page.url()), 'the address is clean after arriving');
    ok(/כדי לפתוח את העמוד צריך להיכנס/.test(await V.page.locator('.signin h1').innerText()), 'the card says why the person is here');
    ok(/בכניסה הראשונה נפתח לך חשבון, בלי טופס הרשמה/.test(await V.page.locator('.signin').innerText()), 'that the first sign-in opens an account, with no form');
    ok(!/מיד|אישור|מאשרים|מאושרים/.test(await V.page.locator('.signin > p').first().innerText()), 'and it promises nothing that depends on whether an admin has to approve the account');
    ok(!/פתוח גם בלי כניסה/.test(await V.page.locator('body').innerText()), 'the old promise of open materials is gone');
    ok(V.refused.length === 0, 'the sign-in page itself loads whole: ' + V.refused.join(', '));
    ok(!(await V.door()) && !(await V.context.cookies(WEB)).some((c) => c.name === 'campus_known'), 'a visitor gets no cookie');
    if (SHOTS) await V.page.screenshot({ path: join(SHOTS, 'gate-visitor.png') });
    await V.page.goto(WEB + '/apollo/04-orbit-types/#x-test'); await settle(V.page);
    ok(V.path() === '/account/' && (await V.page.title()) === 'כניסה למערכת אפולו', 'an old chapter address moves to its screen of the system, and a visitor lands on the entrance of the system');
    ok(((await V.page.evaluate(() => JSON.parse(sessionStorage.getItem('campus-next') || '{}').to)) || '').startsWith('/?to=sys/lesson/ap04/L1'), 'which continues to that screen after the sign-in');
    await V.page.goto(WEB + '/maslul/#/lesson/ap04/L2'); await settle(V.page);
    ok(V.path() === '/welcome/', 'a screen of the site leads a visitor to the landing page');
    ok(/next=%2F%3Fto%3Dlesson%2Fap04%2FL2$/.test(await V.page.locator('[data-signin]').first().getAttribute('href')), 'and the sign-in buttons keep the screen (#/lesson/ap04/L2)');
    await V.page.goto(WEB + '/old/#x-test'); await settle(V.page);
    ok(V.path() === '/account/', 'a closed page leads to the sign-in page');
    ok((await V.page.evaluate(() => JSON.parse(sessionStorage.getItem('campus-next') || '{}').to)) === '/old/#x-test', 'the page that was asked for is remembered, with the place inside it');
    const video = await firstVideo();
    for (const p of ['/hub/packs/apollo/domain.json', '/hub/packs/apollo/ap04.json', '/hub/app.js', '/hub/courses.json', '/apollo/riki/data.json', '/apollo/course-data.js', '/courses/courses.json', video].filter(Boolean)) {
      const r = await V.page.request.get(WEB + p, { maxRedirects: 0 });
      ok(r.status() === 401, `closed to a visitor: ${p} (${r.status()})`);
    }
    for (const p of ['/hub/apollo-sims/04-orbit-types.html', '/demos/review/', '/?x=1', '/old/', '/hub/']) {
      const r = await V.page.request.get(WEB + p, { maxRedirects: 0, headers: { accept: 'text/html' } });
      ok(r.status() === 302 && String(r.headers().location).startsWith('/account/?next='), `a visitor is sent to sign in: ${p} (${r.status()})`);
    }
    for (const p of ['/apollo/', '/apollo/01-orbital-mechanics/', '/apollo/exam-p1/', '/apollo/practice/', '/apollo/me/', '/apollo/riki/', '/apollo-system/', '/admin/']) {
      const r = await V.page.request.get(WEB + p, { maxRedirects: 0, headers: { accept: 'text/html' } });
      ok(r.status() === 302 && String(r.headers().location).startsWith('/maslul/?to=sys'), `a page of the previous version moves to the site: ${p} (${r.headers().location})`);
    }
    for (const [p, to] of [['/maslul/', '/welcome/'], ['/maslul/?to=sys', '/account/?next=%2F%3Fto%3Dsys']]) {
      const r = await V.page.request.get(WEB + p, { maxRedirects: 0, headers: { accept: 'text/html' } });
      ok(r.status() === 302 && String(r.headers().location) === to, `the site's screens send a visitor to the landing page, and the system's to its own sign-in: ${p} (${r.headers().location})`);
    }
    for (const p of ['/maslul/data/apollo.json', '/maslul/data/apollo-cards.json']) {
      const r = await V.page.request.get(WEB + p, { maxRedirects: 0, headers: { cookie: 'campus_known=1' } });
      ok(r.status() === 401, `the site's data stays closed, also to a browser that says it signed in before: ${p} (${r.status()})`);
    }
    for (const p of ['/robots.txt', '/account/', '/assets/campus-auth.js', '/apollo-system/', '/apollo-system/schedule/', '/admin/']) {
      const r = await V.page.request.get(WEB + p, { maxRedirects: 0 });
      ok(r.status() === 200, `stays open: ${p} (${r.status()})`);
    }
    await V.context.close();
  }

  console.log('2. first sign-in: Google, no form, and straight on to the page that was asked for');
  {
    const V = await open(null);
    await V.page.goto(WEB + '/maslul/#/lesson/ap04/L2'); await settle(V.page);
    google = PEOPLE.noam;
    await V.page.locator('[data-signin]').first().click();
    await V.page.waitForURL(WEB + '/maslul/#/lesson/ap04/L2');
    await V.page.locator('#app:not([aria-busy]) .les-page').waitFor();
    ok(V.path() === '/maslul/' && new URL(V.page.url()).hash === '#/lesson/ap04/L2', 'the account is registered by itself: straight to the lesson that was asked for');
    ok(!!(await V.door()), 'the cookie is written at sign-in');
    ok((await V.page.request.get(WEB + '/hub/packs/apollo/domain.json', { maxRedirects: 0 })).status() === 200, 'and the materials are open');
    if (SHOTS) await V.page.screenshot({ path: join(SHOTS, 'gate-after-register.png') });
    await V.context.close();
  }

  console.log('2a. the way in is one picture, from the sign-in to the first screen of the campus');
  const askedBefore = counts.access;       /* section 3 counts what its own walk asked of the database, without the sign-ins made here */
  for (const [width, height] of [[1280, 800], [390, 844]]) {
    const V = await open(null, { width, height }), size = width + ': ';
    await V.context.route(/\/maslul\/app\.js$/, async (r) => { await new Promise((k) => setTimeout(k, 150)); await r.continue().catch(() => {}); });      /* it takes a moment, as on any real line: else the first screen may be here before anything was seen */
    /* in every page, frame by frame until its first screen is here: the picture that stands, where the logo is, and in the light mode where the round window is */
    await V.context.addInitScript(() => {
      window.e2eEye = () => { const c = getComputedStyle(document.getElementById('bg')); return ['--wx', '--wy', '--wr', '--lb', '--lr'].map((n) => Math.round(parseFloat(c.getPropertyValue(n)) || 0)).join(); };
      const w = window.e2eWay = { at: location.pathname, pics: [], logo: '', words: [], eyes: [] };
      const add = (list, x) => { if (x && !list.includes(x)) list.push(x); };
      (function see() {
        const im = document.querySelector('.door-v img, #bg .way img, #bg img[data-first]'), logo = document.querySelector('.topbar .brand svg, #bar .brand svg'), line = document.querySelector('.app-load');
        if (document.querySelector('#main > :not(.app-load), .pick, .signin')) w.end = true;
        if ((document.querySelector('.on-way') || document.body && document.readyState !== 'loading') && !w.end) {      /* from the first moment that something stands on the page: its scripts may still be on their way */
          add(w.pics, im ? im.currentSrc.replace(/.*\//, '') : 'none');
          if (logo) { const r = logo.getBoundingClientRect(); w.logo = [r.right, r.top, r.height].map(Math.round).join(); }
          if (line && +getComputedStyle(line).opacity > 0) add(w.words, line.textContent);
          if (im && im.hasAttribute('data-first')) add(w.eyes, window.e2eEye());
        }
        try { const all = JSON.parse(sessionStorage.getItem('e2e-way') || '[]'); if (!w.i) { all.push(w); w.i = all.length; } else all[w.i - 1] = w; sessionStorage.setItem('e2e-way', JSON.stringify(all)); } catch (e) { /* another site on the way */ }
        if (!w.end) requestAnimationFrame(see);
      })();
    });
    const way = () => V.page.evaluate(() => JSON.parse(sessionStorage.getItem('e2e-way')));
    /* a new walk is written only after the page that is open has written its last frame: a line of it that came later stood first in the new one */
    const anew = async () => { await V.page.waitForFunction(() => window.e2eWay && window.e2eWay.end); await V.page.evaluate(() => sessionStorage.removeItem('e2e-way')); };
    const pic = width > 760 ? 'open.webp' : 'open-m.webp';
    await V.page.goto(WEB + '/account/?next=%2F'); await V.page.locator('.signin button').first().waitFor();
    google = PEOPLE.ron;
    await anew();
    await V.page.locator('.signin button').first().click();
    await V.page.waitForURL((u) => u.pathname === '/maslul/'); await V.page.locator('.pick, #main .lead').first().waitFor();
    const [door, campus, ...more] = await way();
    ok(door.at === '/account/' && campus.at === '/maslul/' && !more.length, size + 'back from Google: the account page, and from it straight into the campus (' + [door, campus, ...more].map((x) => x && x.at).join(' > ') + ')');
    ok(door.pics.join() === pic && campus.pics.join() === pic, size + 'the picture of the sign-in stands all the way (' + door.pics + ' | ' + campus.pics + ')');
    ok(!!door.logo && door.logo === campus.logo, size + 'the logo does not move between the two pages (' + door.logo + ' | ' + campus.logo + ')');
    ok([...door.words, ...campus.words].every((x) => /נכנסים לקמפוס/.test(x)), size + 'and one line at the most is written on it (' + [...door.words, ...campus.words].join(', ') + ')');
    ok(await V.page.waitForFunction(() => !document.querySelector('#bg .way') && !document.querySelector('.app-load'), null, { timeout: 8000 }).then(() => true, () => false), size + 'then it gives its place to the photographs of the campus');
    ok((await V.page.evaluate(() => sessionStorage.getItem('campus-in'))) === null, size + 'and is not kept for the next visit');
    /* the next visit: the photograph of the last one is there before anything else */
    await V.page.goto(WEB + '/maslul/#/course/apollo'); await V.page.waitForFunction(() => { const im = document.querySelector('#bg img.on'); return im && im.complete && localStorage.getItem('campus-bg') && localStorage.getItem('campus-sync'); });      /* what it kept, and whose it is */
    const last = await V.page.evaluate(() => document.querySelector('#bg img.on').currentSrc.replace(/.*\//, ''));
    const again = async () => { await anew(); await V.page.reload(); await V.page.locator('#main .lead').first().waitFor(); return (await way())[0].pics.join(); };
    ok((await again()) === last, size + 'the next visit opens on the photograph of the last one (' + last + ')');
    ok(await V.page.waitForFunction(() => document.querySelectorAll('#bg img').length === 1 && !document.querySelector('#bg [data-first]'), null, { timeout: 8000 }).then(() => true, () => false), size + 'and it is the one that stays');
    await V.page.evaluate(() => { const k = JSON.parse(localStorage.getItem('campus-bg')); k.a = 'someone else'; localStorage.setItem('campus-bg', JSON.stringify(k)); });
    ok((await again()) === 'none', size + 'but never the one of another account');
    /* the light mode: the round window of the photograph stands in its place from the first moment, and the picture of the sign-in closes into it */
    await V.page.evaluate(() => localStorage.setItem('campus:look', JSON.stringify({ c: 'campus', b: 'none', f: 'rubik', m: 'light', r: 'page' })));
    await again(); await V.page.waitForFunction(() => document.documentElement.classList.contains('fx-on') && !document.getAnimations().length);
    await again(); await V.page.waitForFunction(() => document.documentElement.classList.contains('fx-on') && !document.getAnimations().length);
    const eyes = (await way())[0].eyes, eye = await V.page.evaluate(() => window.e2eEye());
    ok(eyes.length === 1 && eyes[0] === eye && /[1-9]/.test(eye), size + 'in the light mode the round window does not move on the next visit (' + eyes.join(' > ') + ' | ' + eye + ')');
    await V.page.evaluate(() => sessionStorage.setItem('campus-in', JSON.stringify({ at: Date.now(), k: 2500, w: 400 }))); await V.page.reload();
    ok(await V.page.locator('#bg .way.shut').waitFor({ state: 'attached', timeout: 8000 }).then(() => true, () => false), size + 'and the picture of the sign-in closes into it');
    ok(await V.page.waitForFunction(() => { const m = document.getElementById('main'); return m && !document.querySelector('#bg .way') && document.querySelector('#bg img.on') && +getComputedStyle(m).opacity === 1; }, null, { timeout: 8000 }).then(() => true, () => false), size + 'then the words and the photograph of the screen are there');
    /* the entrance of the in-person system of Apollo: the same way in, on its own picture, straight into the system */
    await V.page.evaluate(() => { sessionStorage.clear(); localStorage.clear(); }); await V.context.clearCookies();
    await V.page.goto(WEB + '/?to=sys'); await V.page.locator('.signin button').first().waitFor();
    ok((await V.page.locator('.topbar .brand b').isVisible()) && /מערכת אפולו/.test(await V.page.locator('.topbar .brand').innerText()), size + 'the entrance of the system carries its name');
    google = PEOPLE.ron;
    await anew();
    await V.page.locator('.signin button').first().click();
    await V.page.waitForURL((u) => u.pathname === '/maslul/' && u.hash === '#/sys'); await V.page.locator('#main .lead').first().waitFor();
    const [sd, sys, ...rest] = await way();
    ok(sd.at === '/account/' && sys.at === '/maslul/' && !rest.length, size + 'from the entrance of the system straight into the system (' + [sd, sys, ...rest].map((x) => x && x.at).join(' > ') + ')');
    ok(/^dish/.test(sd.pics.join()) && /^dish/.test(sys.pics.join()) && ![...sd.pics, ...sys.pics].some((x) => !/^dish/.test(x)), size + 'its picture stands all the way (' + sd.pics + ' | ' + sys.pics + ')');
    ok([...sd.words, ...sys.words].every((x) => /נכנסים למערכת אפולו/.test(x)), size + 'and the line on it says the system, not the campus (' + [...sd.words, ...sys.words].join(', ') + ')');
    ok((await V.page.title()) === 'מערכת אפולו' && /מערכת אפולו/.test(await V.page.locator('#bar .brand').innerText()), size + 'the system has its own name inside too');
    await V.context.close();
  }
  counts.access = askedBefore;

  console.log('2b. a registered account outside the in-person course reaches the digital courses only');
  {
    const V = await open(PEOPLE.ron);
    await V.page.goto(WEB + '/');
    await V.page.locator('#bar').waitFor();
    ok(V.path() === '/maslul/' && V.refused.length === 0, 'the campus opens, every part of it arrived: ' + [...new Set(V.refused)].join(', '));
    for (const p of ['/hub/packs/apollo/domain.json', '/hub/packs/apollo/ap04.json', '/hub/apollo-sims/04-orbit-types.html'])
      ok((await V.page.request.get(WEB + p, { maxRedirects: 0 })).status() === 200, 'open: ' + p);
    for (const p of ['/hub/app.js', '/hub/courses.json', '/apollo/riki/data.json', '/apollo/course-data.js', '/apollo/exam-p1/']) {
      const r = await V.page.request.get(WEB + p, { maxRedirects: 0 });
      ok(r.status() === 403 && (await r.json()).error === 'not_member', 'closed: ' + p + ' (' + r.status() + ')');
    }
    V.seen.length = 0;
    await V.page.goto(WEB + '/old/'); await V.page.locator('#bar').waitFor();
    ok(V.path() === '/maslul/' && !V.seen.includes('/account/'), 'the previous campus sends it to the campus, not around through sign-in (' + V.seen.join(' > ') + ')');
    await V.context.close();
  }

  console.log('2c. a locked course: its outline only, and a course nobody told the account about: nothing');
  {
    const V = await open(PEOPLE.lea);
    await V.page.goto(WEB + '/'); await V.page.locator('#bar').waitFor();
    ok(V.path() === '/maslul/' && V.refused.length === 0, 'the campus opens, and asks for nothing it may not read: ' + [...new Set(V.refused)].join(', '));
    const at = async (p) => (await V.page.request.get(WEB + p, { maxRedirects: 0 })).status();
    ok((await at('/maslul/data/apollo.json')) === 200, 'the outline of the locked course');
    for (const p of ['/maslul/data/apollo-cards.json', '/maslul/data/apollo-cards/ap04.json', '/maslul/data/apollo-big/p1.json', '/hub/packs/apollo/ap04.json', '/hub/apollo-sims/04-orbit-types.html', '/maslul/data/nosuch.json'])
      ok((await at(p)) === 403, 'closed: ' + p);
    for (const p of ['/maslul/data/spaceeng.json', '/maslul/data/spaceeng-cards.json', '/maslul/data/spaceeng-cards/hn04.json', '/maslul/data/spaceeng-big/p1.json', '/hub/packs/spaceeng/domain.json']) ok((await at(p)) === 200, 'her own course: ' + p);
    await V.context.close();
  }

  console.log('3. already signed in on the day the door is switched on (a sign-in in the browser, no cookie yet)');
  {
    const V = await open(PEOPLE.dana);
    await V.page.goto(WEB + '/');
    await V.page.locator('#bar').waitFor();                                   /* the main address is the new campus (/maslul/) */
    ok(V.path() === '/maslul/', 'the campus opens');
    ok(!V.seen.includes('/account/'), 'straight in: the campus renews the door cookie itself, no trip through the account page (' + V.seen.join(' > ') + ')');
    ok(!!(await V.door()), 'and the door cookie is in place');
    ok(V.refused.length === 0, 'every part of the campus arrived: ' + [...new Set(V.refused)].join(', '));
    V.seen.length = 0;
    await V.page.goto(WEB + '/old/');                                             /* the previous campus, at its own address */
    await V.page.getByRole('button', { name: 'לקורסים שלי' }).click();          /* it greets with one button; the courses are behind it */
    await V.page.locator('.ccard').first().waitFor();
    ok(V.path() === '/old/' && !V.seen.includes('/account/'), 'the previous campus opens at its own address');
    ok(V.refused.length === 0, 'every part of the previous campus arrived: ' + [...new Set(V.refused)].join(', '));
    const packs = await V.page.evaluate(() => performance.getEntriesByType('resource').filter((e) => e.name.includes('/hub/packs/')).length);
    ok(packs >= 13, 'the course packs were loaded (' + packs + ')');
    V.seen.length = 0;
    await V.page.goto(WEB + '/apollo/01-orbital-mechanics/'); await V.page.locator('#app:not([aria-busy])').waitFor(); await settle(V.page);
    ok(V.path() === '/maslul/' && new URL(V.page.url()).hash === '#/sys/lesson/ap01/L1' && !V.seen.includes('/account/'), 'an old chapter address opens its screen of the site (' + V.page.url() + ')');
    V.seen.length = 0;
    await V.page.goto(WEB + '/classic/'); await V.page.waitForURL(/\/apollo\/$/); await V.page.locator('main').first().waitFor(); await settle(V.page);
    ok(V.path() === '/apollo/' && !V.seen.includes('/account/'), 'the entrance /classic/ opens the previous course page (' + V.page.url() + ')');
    ok((await V.context.cookies(WEB)).some((c) => c.name === 'campus_old' && c.value === '1'), 'and keeps the previous pages open with campus_old=1');
    V.seen.length = 0;
    await V.page.goto(WEB + '/apollo/01-orbital-mechanics/'); await V.page.locator('main').first().waitFor(); await settle(V.page);
    ok(V.path() === '/apollo/01-orbital-mechanics/' && !V.seen.includes('/account/'), 'with campus_old=1 the previous page itself opens directly');
    const video = await firstVideo();
    if (video) ok((await V.page.request.get(WEB + video, { maxRedirects: 0, headers: { range: 'bytes=0-99' } })).status() === 200, 'a chapter video is served');
    ok(counts.access <= 4, 'the database was asked a handful of times for all of this (' + counts.access + ')');
    if (SHOTS) await V.page.screenshot({ path: join(SHOTS, 'gate-campus.png') });

    console.log('4. signing out closes the door');
    await V.page.evaluate(() => { sessionStorage.setItem('e2e-out', '1'); localStorage.setItem('apollo:today', '{}'); sessionStorage.setItem('apollo:talk', '{}'); return window.CampusAuth.signOut(); }).catch(() => {});
    await V.page.waitForURL(WEB + '/account/**'); await settle(V.page);
    ok(V.path() === '/account/' && (await V.page.locator('.signin').count()) === 1, 'after signing out on a chapter: the sign-in page');
    ok(!(await V.door()), 'the cookie is gone');
    ok(await V.page.evaluate(() => !localStorage.getItem('apollo:today') && !sessionStorage.getItem('apollo:talk')), 'this browser forgot the day of the in-person system and a talk with Riki that was not finished');
    ok(!(await V.context.cookies(WEB)).some((c) => c.name === 'campus_known'), 'and so is the "signed in here before" one');
    await V.page.goto(WEB + '/'); await settle(V.page);
    ok(V.path() === '/welcome/', 'so the campus address now shows the landing page');
    ok((await V.page.request.get(WEB + '/hub/courses.json', { maxRedirects: 0 })).status() === 401, 'and the materials are closed again');
    await V.context.close();
  }

  console.log('4b. signed in before the "signed in here before" cookie existed: the landing page once, then straight in');
  {
    const V = await open(PEOPLE.dana, { known: false });
    await V.context.addInitScript(() => { try { if (!localStorage.getItem('campus-acct')) localStorage.setItem('campus-acct', JSON.stringify({ n: 'דנה', r: true })); } catch (e) { /* ignore */ } });   /* the note every signed-in visit leaves */
    await V.page.goto(WEB + '/'); await settle(V.page);
    ok(V.path() === '/welcome/', 'the campus address shows the landing page this one time');
    ok((await V.context.cookies(WEB)).some((c) => c.name === 'campus_known' && c.value === '1'), 'the landing page writes the cookie');
    ok(!!(await V.door()), 'and the door cookie with it');
    google = null;                                                   /* a trip to Google would fail the next check */
    V.seen.length = 0;
    await V.page.locator('a.go[data-home]').first().click();
    const where = await home(V);
    ok(where !== '' && !V.seen.includes('/account/'), 'its button goes straight into the campus, without Google (' + V.seen.join(' > ') + ')');
    await V.context.close();
  }
  {
    const V = await open(PEOPLE.dana, { ttl: -120 });                 /* a returning browser: the door cookie ran out long ago */
    await V.page.goto(WEB + '/');
    const where = await home(V);
    ok(where !== '' && !V.seen.includes('/welcome/') && !V.seen.includes('/account/'), 'a returning browser goes from the campus address straight in, through neither the landing page nor the account page (' + V.seen.join(' > ') + ')');
    await V.context.close();
  }

  console.log('5. a sign-in that ran out while away renews itself and returns to the page');
  {
    const V = await open(PEOPLE.dana, { ttl: -120 });
    const was = counts.renewals;
    await V.page.goto(WEB + '/maslul/#/course/apollo');
    await V.page.locator('#app:not([aria-busy]) #main').waitFor(); await V.page.waitForTimeout(600);
    ok(V.path() === '/maslul/' && new URL(V.page.url()).hash === '#/course/apollo' && !V.seen.includes('/account/'), 'the course screen opens after a silent renewal, in place (' + V.seen.join(' > ') + ')');
    ok(counts.renewals > was, 'the token was renewed');
    ok(!V.refused.length, 'and nothing was asked for before the door was open again (' + V.refused.join(', ') + ')');
    /* the page stayed open while the computer slept, and its cookie ran out: the next file of a course is refused once */
    await V.context.clearCookies({ name: COOKIE }); V.refused.length = 0;
    await V.page.evaluate(() => { location.hash = '#/lesson/ap04/L1'; });
    await V.page.locator('.les-p').nth(5).waitFor({ state: 'attached', timeout: 8000 }).catch(() => {});
    ok(V.refused.length > 0 && await V.page.locator('.les-p').count() > 5 && !/לא נטען/.test(await V.page.locator('.les').innerText()), 'a cookie that ran out while the page was open: the topic opens all the same (' + V.refused.length + ' refused, then renewed)');
    ok(!!(await V.door()) && !V.seen.includes('/account/'), 'and the cookie is back, with no trip through the account page');
    /* it ran out again, just as the page of the simulations is asked for: the frame is refused, and a moment later it is asked for again, with a new cookie */
    const frames = [], SIMS5 = /-sims\/05-[^/]+\.html/;                 /* of this chapter only: the page of the topic before it may still be on its way */
    V.page.on('response', (r) => { if (SIMS5.test(r.url()) && r.request().isNavigationRequest() && r.frame() !== V.page.mainFrame()) frames.push(r.status() + ' ' + new URL(r.url()).pathname); });
    let first = true; await V.context.route(SIMS5, async (r) => { if (first) { first = false; await V.context.clearCookies({ name: COOKIE }); } await r.continue(); });
    await V.page.evaluate(() => { document.querySelector('.les-page').setAttribute('data-was', ''); location.hash = '#/lesson/ap05/L1'; });
    const on = await V.page.waitForSelector('.les-page.staged:not([data-was])', { state: 'attached', timeout: 9000 }).then(() => true, () => false);
    ok(on && frames.length > 1 && !/^200/.test(frames[0]) && !V.seen.includes('/account/'), 'and when it runs out just as the simulations are asked for, they come a moment later (' + frames.join(' > ') + ')');
    await V.context.close();
  }
  {
    /* signed out in the meantime (in another tab): the way is through the sign-in page, and back to the same place */
    const V = await open(PEOPLE.dana);
    await V.page.goto(WEB + '/maslul/#/course/apollo'); await V.page.locator('#app:not([aria-busy]) #main').waitFor(); await V.page.waitForTimeout(600);
    await V.page.evaluate((k) => { sessionStorage.setItem('e2e-out', '1'); localStorage.removeItem(k); }, TOKEN_KEY); await V.context.clearCookies({ name: COOKIE });
    await V.page.evaluate(() => { location.hash = '#/lesson/ap04/L1'; });
    await V.page.waitForURL(/\/account\//, { timeout: 8000 }).catch(() => {}); await settle(V.page);
    const next = await V.page.evaluate(() => (JSON.parse(sessionStorage.getItem('campus-next') || 'null') || {}).to);
    ok(V.path() === '/account/' && next === '/maslul/#/lesson/ap04/L1', 'signed out meanwhile: a topic leads to the sign-in page, which remembers it (' + V.path() + ', ' + next + ')');
    await V.context.close();
  }
  {
    const V = await open(PEOPLE.dana, { ttl: 200, cookie: true });
    const was = counts.renewals, now = Math.floor(Date.now() / 1000);
    await V.page.goto(WEB + '/maslul/#/course/apollo'); await V.page.locator('#app:not([aria-busy]) #main').waitFor();
    ok(V.path() === '/maslul/' && !V.seen.includes('/account/'), 'a sign-in with a few minutes left opens the screen directly');
    await V.page.waitForFunction((name) => { const m = new RegExp(name + '=([^;]+)').exec(document.cookie); try { return m && JSON.parse(atob(m[1].split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).exp > Date.now() / 1000 + 3000; } catch (e) { return false; } }, COOKIE, { timeout: 8000 }).catch(() => {});
    const c = await V.door();
    ok(!!c && claimsOf(c.value).exp > now + 3000 && counts.renewals === was + 1, 'and renews itself while the page is open, once');
    ok(!!c && c.sameSite === 'Lax' && c.path === '/', 'the cookie is sent only to this site (SameSite=Lax)');
    await V.context.close();
  }

  {
    /* an address that was opened before: what it reads is asked for while the scripts are still on their way, and every file once (CampusFirst in maslul/index.html) */
    const V = await open(PEOPLE.dana, { cookie: true }), asked = [], own = '/maslul/data/apollo.json', all = '/maslul/data/catalog.json';
    await V.context.route(/\/maslul\/app\.js$/, async (r) => { await new Promise((k) => setTimeout(k, 500)); asked.push('app.js'); await r.continue().catch(() => {}); });
    V.page.on('request', (r) => { const u = new URL(r.url()); if (u.origin === WEB && /\.json$/.test(u.pathname)) asked.push(u.pathname); });
    const visit = async () => { await V.page.goto('about:blank'); asked.length = V.refused.length = 0; /* a late file of the page before is not counted */ await V.page.goto(WEB + '/maslul/#/course/apollo'); await V.page.locator('#app:not([aria-busy]) #main').waitFor(); await V.page.waitForTimeout(500); await V.page.waitForFunction(() => localStorage.getItem('campus-first') && localStorage.getItem('campus-sync')); return asked.slice(0, asked.indexOf('app.js')); };
    const times = (u) => asked.filter((x) => x === u).length;
    const one = await visit();
    ok(one.join() === all, 'the first time at an address: the list of the courses is asked for at once, and nothing else is known yet (' + one.join(', ') + ')');
    const two = await visit();
    ok(two.includes(all) && two.includes(own) && times(all) === 1 && times(own) === 1, 'the next time: all that it read, before the campus itself is here, and each file once (' + two.join(', ') + ')');
    await V.page.goto('about:blank'); await V.context.clearCookies({ name: COOKIE });      /* a page that is still open would write the cookie again */
    const three = await visit();
    ok(!three.length && !V.refused.length && times(all) === 1 && times(own) === 1 && !!(await V.door()), 'after the door has shut: it is opened first, and only then the same files, each once (' + [...three, ...V.refused].join(', ') + ')');
    await V.page.evaluate(() => { const k = JSON.parse(localStorage.getItem('campus-first')); k.a = 'someone else'; localStorage.setItem('campus-first', JSON.stringify(k)); });
    const four = await visit();
    ok(four.join() === all, 'and never what another account read (' + four.join(', ') + ')');
    await V.context.close();
  }

  console.log('6. accounts that stay out');
  {
    const V = await open(PEOPLE.gal);
    await V.page.goto(WEB + '/'); await settle(V.page);
    ok(V.path() === '/account/' && /הגישה נחסמה/.test(await V.page.locator('#app').innerText()), 'a blocked account sees that it is blocked');
    await V.page.waitForTimeout(800);
    ok(V.seen.filter((p) => p === '/').length <= 1, 'and is not sent around in circles');
    await V.context.close();
  }
  {
    /* registration mode "approval": the form is saved, and the account waits until an admin approves it */
    const V = await open(PEOPLE.tal);
    await V.page.goto(WEB + '/apollo/04-orbit-types/'); await settle(V.page);
    ok(V.path() === '/account/' && /ההרשמה התקבלה/.test(await V.page.locator('#app').innerText()) && /מחכה לאישור/.test(await V.page.locator('#app').innerText()),
      'a registered account that was not approved yet sees that it waits for approval');
    const shut = await V.page.request.get(WEB + '/hub/courses.json', { maxRedirects: 0 });
    ok(shut.status() === 403 && (await shut.json()).error === 'register', 'and the materials stay closed to it');
    await V.page.waitForTimeout(800);
    ok(V.seen.filter((p) => p === '/maslul/').length <= 1, 'and it is not sent around in circles (' + V.seen.join(' > ') + ')');
    if (SHOTS) await V.page.screenshot({ path: join(SHOTS, 'gate-waiting-approval.png') });
    /* an admin approves, an hour later: the page that waited goes on by itself, to what was asked for */
    await V.page.evaluate(() => { const n = JSON.parse(sessionStorage.getItem('campus-next')); n.at -= 3600000; sessionStorage.setItem('campus-next', JSON.stringify(n)); });
    PEOPLE.tal.status = 'active';
    await V.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));                       /* looked at again */
    await V.page.waitForURL(/\/maslul\/#\/sys\/lesson\/ap04/); ok(true, 'the moment an admin approves, the page that waited opens what was asked for by itself');
    await V.page.goto(WEB + '/maslul/#/lesson/ap04/L1');
    await V.page.locator('#app:not([aria-busy]) .les-page').waitFor();
    ok(V.path() === '/maslul/', 'and the lessons are open');
    PEOPLE.tal.status = 'pending';
    await V.context.close();
  }
  {
    /* the registration was opened while this account waited: nobody approves it any more, one press lets it in */
    PEOPLE.tal.mode = 'open';
    const V = await open(PEOPLE.tal);
    await V.page.goto(WEB + '/maslul/#/lesson/ap04/L1'); await settle(V.page);
    const txt = await V.page.locator('#app').innerText();
    ok(V.path() === '/account/' && /ההרשמה לקמפוס נפתחה/.test(txt) && !/מחכה לאישור/.test(txt) && await V.page.locator('[data-enter]').count() === 1,
      'a waiting account, after the registration was opened, is told so and gets a button to enter');
    if (SHOTS) await V.page.screenshot({ path: join(SHOTS, 'gate-registration-opened.png') });
    await V.page.click('[data-enter]');
    await V.page.locator('#app:not([aria-busy]) .les-page').waitFor();
    ok(V.path() === '/maslul/' && PEOPLE.tal.status === 'active', 'one press on it, and the lesson that was asked for opens');
    PEOPLE.tal.status = 'pending'; PEOPLE.tal.mode = 'approval';
    await V.context.close();
  }
  {
    const V = await open(PEOPLE.odd);
    await V.page.goto(WEB + '/maslul/#/course/apollo');
    await V.page.getByText('העמוד לא נפתח').waitFor({ timeout: 15000 });
    await V.page.waitForTimeout(1200);
    const tries = V.seen.filter((p) => p === '/account/').length;
    ok(V.path() === '/account/' && tries >= 2 && tries <= 4, 'when the door will not open, the page stops after two tries and explains (' + tries + ' visits to the account page)');
    ok((await V.page.locator('a.btn', { hasText: 'לנסות שוב' }).getAttribute('href')) === '/maslul/#/course/apollo', 'with a way to try again');
    if (SHOTS) await V.page.screenshot({ path: join(SHOTS, 'gate-stuck.png') });
    await V.context.close();
  }

  console.log('7. the return address cannot lead outside the site');
  {
    const V = await open(PEOPLE.dana);
    for (const bad of ['https://evil.example/', '//evil.example/x', '/\\evil.example', '/account/', 'javascript:alert(1)']) {
      await V.page.goto(WEB + '/account/?next=' + encodeURIComponent(bad)); await V.page.locator('.hello').waitFor(); await V.page.waitForTimeout(250);
      ok(V.path() === '/account/' && new URL(V.page.url()).origin === WEB, 'ignored: next=' + bad);
    }
    await V.context.close();
  }

  console.log('8. on a phone');
  {
    const V = await open(null, { width: 390, height: 844 });
    await V.page.goto(WEB + '/old/'); await settle(V.page);
    ok(V.path() === '/account/' && (await V.page.locator('.signin button').isVisible()), 'the sign-in card is shown');
    ok(!(await V.page.evaluate(() => document.documentElement.scrollWidth > Math.min(innerWidth, screen.width) + 1)), 'nothing scrolls sideways');
    if (SHOTS) await V.page.screenshot({ path: join(SHOTS, 'gate-visitor-phone.png') });
    await V.context.close();
  }
  /* ---------- the renovation lock (server/lock.mjs) ---------- */
  console.log('closed for renovations: one page for everybody, and the admins\' way in');
  env.CAMPUS_LOCK = 'on';
  {
    const isLock = async (V) => /האתר עובר שיפוצים רציניים/.test(await V.page.locator('body').innerText());
    for (const [width, height, name] of [[1280, 800, 'desktop'], [390, 844, 'phone']]) {
      const V = await open(null, { width, height });
      for (const p of ['/', '/welcome/', '/account/', '/maslul/#/course/apollo']) { await V.page.goto(WEB + p); ok(await isLock(V), `${name}, a visitor at ${p}: the renovation page`); }
      ok(!(await V.page.evaluate(() => document.documentElement.scrollWidth > Math.min(innerWidth, screen.width) + 1)), name + ': nothing scrolls sideways');
      if (SHOTS) { await V.page.waitForLoadState('networkidle'); await V.page.screenshot({ path: join(SHOTS, `lock-${name}.png`) }); }
      await V.context.close();
    }
    const L = await open(PEOPLE.ron, { cookie: true });
    await L.page.goto(WEB + '/maslul/'); ok(await isLock(L), 'a signed-in learner: the renovation page');
    await L.context.close();

    google = PEOPLE.adi;
    const M = await open(null);
    await M.page.goto(WEB + '/'); await M.page.getByRole('link', { name: 'כניסת מנהלים' }).click();
    await M.page.locator('.signin button').first().click();
    ok((await home(M)) === '/maslul/' && !(await isLock(M)), 'an admin: the button, Google, and the campus opens');
    await M.page.goto(WEB + '/welcome/'); ok(!(await isLock(M)), 'and so does the landing page');
    await M.context.close();

    google = PEOPLE.ron;
    const W = await open(null);
    await W.page.goto(WEB + '/'); await W.page.getByRole('link', { name: 'כניסת מנהלים' }).click();
    await W.page.locator('.signin button').first().click();
    await W.page.waitForFunction(() => document.body.hasAttribute('data-locked'));
    ok(await isLock(W), 'an account that is not an admin\'s ends on the renovation page');
    await W.page.getByRole('link', { name: 'כניסת מנהלים' }).click();
    ok(await W.page.getByRole('button', { name: 'כניסה עם חשבון אחר' }).waitFor().then(() => true, () => false), 'and pressing the button again lets the person change the account');
    await W.context.close();
  }
  env.CAMPUS_LOCK = 'off';

  ok(problems.length === 0, 'no page errors: ' + problems.join(' | '));
} catch (e) {
  /* a step that never happened: say where the browser was, so the failure can be read without running it again */
  if (last) {
    console.log('  stopped at ' + (() => { try { return last.page.url(); } catch { return '?'; } })());
    console.log('  pages on the way: ' + last.seen.join(' > '));
    console.log('  refused: ' + [...new Set(last.refused)].join(', '));
    console.log('  console: ' + last.said.slice(0, 8).join(' | '));
    console.log('  on the screen: ' + (await last.page.locator('body').innerText().catch(() => '')).replace(/\s+/g, ' ').slice(0, 300));
    if (SHOTS) await last.page.screenshot({ path: join(SHOTS, 'gate-stopped.png') }).catch(() => {});
  }
  throw e;
} finally {
  await browser.close();
  server.close();
}
console.log(`\n${pass} passed, ${fails.length} failed`);
process.exit(fails.length ? 1 : 0);
