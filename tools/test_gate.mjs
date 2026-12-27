#!/usr/bin/env node
/* Checks the door of the learning materials (server/gate.mjs) without a network: a made-up sign-in service with real
   signatures stands in for Supabase.      node tools/test_gate.mjs
   What it proves: a visitor gets nothing but the sign-in page; a registered account gets in; a path cannot climb out of
   an open folder; a blocked or unregistered account stays out; an outage of the sign-in service closes the door instead
   of opening it; and the pattern in vercel.json sends every closed path through the door. */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash, generateKeyPairSync, sign } from 'node:crypto';
import { courseOf, gate, isPublic, tokenFrom, COOKIE } from '../server/gate.mjs';
import { LOCKED, LOGO, lockOn } from '../server/lock.mjs';
import { _resetAuthCache } from '../server/supabase-auth.mjs';

let pass = 0, fail = 0;
async function test(name, fn) {
  try { await fn(); pass++; }
  catch (e) { fail++; console.log('  ✗ ' + name + '\n    ' + String(e && e.message).split('\n').join('\n    ')); }
}

const SB = 'https://proj.supabase.co';
const env = { SUPABASE_URL: SB, SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test', CAMPUS_LOCK: 'off' };
const mk = () => generateKeyPairSync('ec', { namedCurve: 'P-256' });
const good = mk(), other = mk();
const jwk = { ...good.publicKey.export({ format: 'jwk' }), kid: 'k1', alg: 'ES256', use: 'sig' };
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const now = () => Math.floor(Date.now() / 1000);
function jwt(claims = {}, { key = good.privateKey, kid = 'k1', alg = 'ES256' } = {}) {
  const head = b64({ alg, kid, typ: 'JWT' });
  const body = b64({ iss: SB + '/auth/v1', aud: 'authenticated', role: 'authenticated', sub: 'u-active', email: 'cadet@example.com', exp: now() + 3600, ...claims });
  const sig = alg === 'none' ? '' : sign('sha256', Buffer.from(head + '.' + body), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url');
  return head + '.' + body + '.' + sig;
}
const ACCESS = {
  'u-active': { status: 'active', member: false, role: null },          // registered to the campus, not in the in-person course
  'u-trainee': { status: 'active', member: true, role: 'trainee' },
  'u-lead': { status: 'active', member: true, role: 'lead' },
  'u-admin': { status: 'active', member: true, role: 'admin' },
  'u-pending': { status: 'pending', member: false, role: null },
  'u-blocked': { status: 'blocked', member: false, role: null },
};
let asked = 0, keysAsked = 0, down = false, dbDown = false, lastAsk = null;
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, opts = {}) => {
  const u = String(url);
  if (u === SB + '/auth/v1/.well-known/jwks.json') {
    keysAsked++;
    if (down) throw new TypeError('fetch failed');
    return new Response(JSON.stringify({ keys: [jwk] }), { status: 200 });
  }
  if (u === SB + '/rest/v1/rpc/course_access') {
    asked++; lastAsk = opts;
    if (down || dbDown) throw new TypeError('fetch failed');
    const sub = JSON.parse(Buffer.from(String(opts.headers.Authorization).split('.')[1], 'base64url').toString('utf8')).sub;
    return new Response(JSON.stringify(ACCESS[sub] || { status: 'none', member: false, role: null }), { status: 200 });
  }
  throw new Error('unexpected call: ' + u);
};

const page = { 'sec-fetch-dest': 'document', 'sec-fetch-mode': 'navigate', accept: 'text/html,application/xhtml+xml' };
const piece = { 'sec-fetch-dest': 'empty', 'sec-fetch-mode': 'cors', accept: '*/*' };
const ask = (path, headers = {}, e = env, method = 'GET') => gate(new Request('https://campus.example' + path, { method, headers }), e);
const opened = r => r.status === 200 && r.headers.get('x-middleware-next') === '1';
const cookie = t => ({ cookie: `theme=dark; ${COOKIE}=${t}; other=1` });

console.log('the door: what is open and what is closed');
await test('the sign-in page, the frame files, the system frames and the API are open, and cost no question', async () => {
  _resetAuthCache(); asked = 0; keysAsked = 0;
  for (const p of ['/account/', '/account', '/account/index.html', '/welcome/', '/welcome', '/welcome/landing.css', '/privacy/', '/privacy', '/terms/', '/terms', '/assets/campus-auth.js', '/assets/fonts/x.woff2', '/campus/assets/fonts/fonts.css',
    '/admin/', '/admin/admin.js', '/apollo-system/', '/apollo-system/schedule/', '/apollo-system/staff/index.html', '/api/apollo-schedule', '/robots.txt', '/favicon.ico']) {
    assert.ok(opened(await ask(p, /^\/(admin|apollo-system)\/(index\.html|schedule\/|staff\/index\.html)?$/.test(p) ? piece : page)), p);   /* their pages move (below) */
  }
  assert.equal(asked + keysAsked, 0);
});
await test('everything that teaches is closed to a visitor: the campus, the chapters, exams, videos, packs, simulations', async () => {
  for (const p of ['/', '/index.html', '/hub/app.js', '/hub/courses.json', '/hub/packs/apollo/domain.json', '/hub/packs/apollo/ap04.json', '/hub/media/se0/x.mp4',
    '/hub/apollo-sims/04-orbit-types.html', '/apollo/', '/apollo/index.html', '/apollo/04-orbit-types/', '/apollo/04-orbit-types/v/t1.mp4', '/apollo/exam-p1/',
    '/apollo/practice/', '/apollo/me/', '/apollo/riki/data.json', '/apollo/course-data.js', '/apollo/checks.json', '/apollo/videos/opening.mp4',
    '/courses/courses.json', '/courses/apollo/course.json', '/demos/review/', '/some-new-folder/page.html', '/accounting/', '/assetsx/a.js', '/adminx/',
    '/welcomex/', '/privacyx/', '/privacy/../apollo/', '/terms/..%2Fhub/courses.json', '/welcome/../apollo/', '/welcome/..%2Fhub/courses.json']) {
    assert.equal(isPublic(p), false, p);
    const r = await ask(p, piece);
    assert.equal(r.status, 401, p); assert.equal(r.headers.get('x-middleware-next'), null, p);
  }
});
await test('a path cannot climb out of an open folder', async () => {
  for (const p of ['/assets/../apollo/04-orbit-types/', '/assets/%2e%2e/apollo/', '/assets/..%2Fapollo/', '/assets/..%2fapollo/index.html', '/assets/%2E%2E%2Fhub/packs/apollo/domain.json',
    '/account/..%5Capollo/', '/api/x/../../apollo/', '/assets/x%00.js', '/assets/%', '/account/%ff']) {
    const r = await ask(p, piece);
    assert.notEqual(r.headers.get('x-middleware-next'), '1', p);
    assert.ok(r.status === 401, p + ' -> ' + r.status);
  }
});
await test('a visitor who opens a page is sent to sign in, and comes back to the same page afterwards', async () => {
  const r = await ask('/old/?x=1&y=%D7%90', page);
  assert.equal(r.status, 302);
  assert.equal(r.headers.get('location'), '/account/?next=' + encodeURIComponent('/old/?x=1&y=%D7%90'));
  assert.match(r.headers.get('cache-control'), /no-store/);
  assert.equal(r.headers.get('x-campus-gate'), 'signin');
  const old = await ask('/old/', { accept: 'text/html' });              // a browser that sends no Sec-Fetch headers
  assert.equal(old.status, 302); assert.equal(old.headers.get('x-campus-gate'), 'signin');
});
/* the in-person system of Apollo has an entrance of its own (the user, 2026-12-24): its sign-in, never the campus's landing page */
const systemDoor = (to) => '/account/?next=' + encodeURIComponent('/?to=' + to);
await test('the campus address itself takes a visitor to the landing page, and the system of Apollo to its own sign-in; a browser that signed in before goes through sign-in', async () => {
  for (const [path, to] of [['/', '/welcome/'], ['/index.html', '/welcome/'], ['/?to=practice', '/welcome/?to=practice'], ['/?to=system', '/welcome/?to=system'], ['/?to=sys', systemDoor('sys')], ['/index.html?to=sys', systemDoor('sys')]]) {
    const r = await ask(path, page);
    assert.equal(r.status, 302, path); assert.equal(r.headers.get('location'), to, path);
    assert.equal(r.headers.get('x-campus-gate'), 'signin');
  }
  // any other query, and any other address, still asks to sign in and comes back to it
  assert.equal((await ask('/?x=1', page)).headers.get('location'), '/account/?next=' + encodeURIComponent('/?x=1'));
  assert.equal((await ask('/?to=sys&x=1', page)).headers.get('location'), '/account/?next=' + encodeURIComponent('/?to=sys&x=1'));
  assert.equal((await ask('/hub/', page)).headers.get('location'), '/account/?next=%2Fhub%2F');
  // signed in here before (the account script's campus_known cookie), the door cookie ran out: the site's screens open at
  // once (they hold no material; the app renews the cookie itself before it asks for any), no trip through sign-in
  _resetAuthCache(); asked = 0;
  assert.ok(opened(await ask('/', Object.assign({}, page, { cookie: 'theme=dark; campus_known=1' }))));
  assert.equal((await ask('/', Object.assign({}, page, { cookie: 'campus_known=0' }))).headers.get('location'), '/welcome/');
  assert.equal((await ask('/', Object.assign({}, page, { cookie: 'xcampus_known=1' }))).headers.get('location'), '/welcome/');
  // a piece of a page, or a form post, to the campus address: a status, never the landing page
  assert.equal((await ask('/', piece)).status, 401);
  assert.equal((await ask('/', page, env, 'POST')).status, 401);
  // a signed-in account with an expired token: the screens open, and the app renews the sign-in itself
  assert.ok(opened(await ask('/', Object.assign({}, page, cookie(jwt({ sub: 'u-active', exp: now() - 5 }))))));
  assert.equal(asked, 0);
});
await test('the preview of a link in WhatsApp and the like: the entry page, for every address of the campus, and nothing else opens', async () => {
  for (const ua of ['WhatsApp/2.23.20.0 A', 'facebookexternalhit/1.1', 'TelegramBot (like TwitterBot)', 'Slackbot-LinkExpanding 1.0']) {
    const bot = { accept: '*/*', 'user-agent': ua };
    for (const p of ['/', '/maslul/']) { const r = await ask(p, bot); assert.equal(r.status, 302, ua + p); assert.equal(r.headers.get('location'), '/welcome/'); }
    for (const p of ['/welcome/', '/assets/img/share.jpg']) assert.ok(opened(await ask(p, bot)), p);
    for (const p of ['/hub/packs/apollo/domain.json', '/maslul/data/apollo.json', '/courses/courses.json']) assert.ok(!opened(await ask(p, bot)), p);
  }
  assert.equal((await ask('/', { accept: '*/*' })).status, 401);                /* a script that says nothing about itself: a status, as before */
});
await test('the preview of a link to the in-person system: its own name and photograph; the campus keeps its own, and a browser never sees this answer', async () => {
  const COURSE = 'https://apollo-course-il.vercel.app', bot = { accept: '*/*', 'user-agent': 'WhatsApp/2.24.6 A' };
  const at = (address, headers = bot, method = 'GET') => gate(new Request(address, { method, headers }), env), here = 'https://campus.example';
  for (const a of [COURSE + '/', COURSE + '/?to=sys', COURSE + '/maslul/', COURSE + '/account/', COURSE + '/account/?next=%2F%3Fto%3Dsys', here + '/?to=sys', here + '/maslul/?to=sys%2Fschedule',
    here + systemDoor('sys/schedule'), here + '/account/?next=%2F%3Fto%3Dsys%252Fschedule']) {
    const r = await at(a), text = await r.text();
    assert.equal(r.status, 200, a); assert.equal(r.headers.get('x-middleware-next'), null, a); assert.match(r.headers.get('content-type'), /text\/html/);
    assert.match(text, /property="og:title" content="מערכת אפולו"/, a); assert.ok(!/קמפוס/.test(text), a);
    const u = new URL(/property="og:image" content="([^"]+)"/.exec(text)[1]), file = readFileSync(new URL('../campus' + u.pathname, import.meta.url));
    assert.equal(u.origin, COURSE); assert.equal(u.searchParams.get('v'), createHash('sha256').update(file).digest('hex').slice(0, 8), 'SYSTEM_PICTURE in server/gate.mjs carries the mark of the file');
    assert.ok(file.length < 300e3 && file[0] === 0xFF && file[1] === 0xD8, 'WhatsApp shows a JPEG, and not a heavy one');
  }
  assert.equal(await (await at(COURSE + '/', bot, 'HEAD')).text(), '');
  /* a link to the campus, also one that is sent from the course's address; an invitation to the campus; a page that is not of the two */
  for (const a of [here + '/', here + '/?to=system', here + '/maslul/?to=course/apollo', here + '/account/', here + '/account/?next=%2F', here + '/account/?next=%2F%3Fto%3Dsystem', COURSE + '/?to=course/apollo',
    COURSE + '/account/?join=0123456789abcdef0123456789abcdef', COURSE + '/account/?next=%2Fmaslul%2F%3Fto%3Dcourse%2Fapollo', COURSE + '/welcome/', COURSE + '/privacy/', COURSE + '/assets/img/share-apollo.jpg', COURSE + '/hub/packs/apollo/ap04.json']) {
    assert.ok(!/מערכת אפולו/.test(await (await at(a)).text()), a);
  }
  /* whoever opens the page itself gets the page, whatever the browser calls itself */
  for (const a of [COURSE + '/?to=sys', here + '/?to=sys']) assert.equal((await at(a, Object.assign({}, page, { 'user-agent': 'Mozilla/5.0 (iPhone) WhatsApp/2.24.6' }))).headers.get('location'), systemDoor('sys'));
  assert.ok(opened(await at(COURSE + '/account/?next=%2F%3Fto%3Dsys', Object.assign({}, page, { 'user-agent': 'Mozilla/5.0 (iPhone) WhatsApp/2.24.6' }))));
  assert.equal((await at(COURSE + '/?to=sys', { accept: '*/*', 'user-agent': 'curl/8' })).status, 401);
});
await test('the app\'s screens (/maslul/) are its frame only: a visitor goes to the landing page; campus_known opens no material', async () => {
  for (const [path, to] of [['/maslul/', '/welcome/'], ['/maslul/index.html', '/welcome/'], ['/maslul/?to=lesson/ap04/L1', '/welcome/?to=lesson/ap04/L1'], ['/maslul/?to=sys', systemDoor('sys')], ['/maslul/?to=sys/schedule', systemDoor('sys/schedule')]]) {
    const r = await ask(path, page);
    assert.equal(r.status, 302, path); assert.equal(r.headers.get('location'), to, path);
  }
  // Vercel writes the "/" of the query as %2F: the way in gets the screen all the same
  assert.equal((await ask('/maslul/?to=course%2Fapollo', page)).headers.get('location'), '/welcome/?to=course/apollo');
  assert.equal((await ask('/maslul/?to=sys%2Fcourse', page)).headers.get('location'), systemDoor('sys/course'));
  assert.equal((await ask('/?to=sys%2Fschedule', page)).headers.get('location'), systemDoor('sys/schedule'));
  assert.equal((await ask('/maslul/?to=..%2F%2Fevil', page)).headers.get('location'), '/account/?next=' + encodeURIComponent('/maslul/?to=..%2F%2Fevil'));
  assert.equal((await ask('/maslul/app.js', piece)).status, 401);
  const known = { cookie: 'campus_known=1' };
  for (const p of ['/maslul/', '/maslul/index.html', '/maslul/app.js', '/maslul/app.css', '/maslul/maslul-tokens.css']) assert.ok(opened(await ask(p, Object.assign({}, p.endsWith('/') || p.endsWith('.html') ? page : piece, known))), p);
  // campus_known is only a hint (anyone can write it): every material stays closed with it
  for (const p of ['/maslul/data/apollo.json', '/maslul/data/apollo-cards.json', '/maslul/data/apollo-cards/ap04.json', '/maslul/data/apollo-big/p1.json', '/maslul/data/apollo-review/apollo-04.json', '/hub/packs/apollo/ap04.json', '/hub/apollo-sims/04-orbit-types.html',
    '/apollo/riki/data.json', '/apollo/04-orbit-types/v/t1.mp4', '/apollo/videos/opening.mp4', '/courses/courses.json', '/old/', '/hub/app.js', '/maslul/data/', '/maslul/x/app.js']) {
    const r = await ask(p, Object.assign({}, piece, known));
    assert.equal(r.status, 401, p); assert.equal(r.headers.get('x-middleware-next'), null, p);
  }
});
await test('a page of the previous version opened in the browser moves to the same screen of the site; files, frames and fetches never move', async () => {
  for (const [from, to] of [['/apollo/', 'sys/course'], ['/apollo/index.html', 'sys/course'], ['/apollo/map/', 'sys/course'], ['/apollo/04-orbit-types/', 'sys/lesson/ap04/L1'],
    ['/apollo/13-ground-station-and-mission-chain/index.html', 'sys/lesson/ap13/L1'], ['/apollo/practice/', 'sys/practice'], ['/apollo/me/', 'sys/me'], ['/apollo/riki/', 'sys/riki'],
    ['/apollo/exam-p3/', 'sys/exam/part/p3'], ['/apollo-system/', 'sys'], ['/apollo-system/index.html', 'sys'], ['/apollo-system/schedule/', 'sys/schedule'],
    ['/apollo-system/checkin/', 'sys/checkin'], ['/apollo-system/staff/', 'sys/staff/today'], ['/admin/', 'sys/admin']]) {
    for (const h of [page, Object.assign({}, page, cookie(jwt())), { accept: 'text/html' }]) {
      const r = await ask(from, h);
      assert.equal(r.status, 302, from); assert.equal(r.headers.get('location'), '/maslul/?to=' + to, from); assert.equal(r.headers.get('x-campus-gate'), 'moved');
    }
    assert.notEqual((await ask(from, piece)).headers.get('x-campus-gate'), 'moved', from + ' as a fetch');
    assert.notEqual((await ask(from, { 'sec-fetch-dest': 'iframe', 'sec-fetch-mode': 'navigate', accept: 'text/html' })).headers.get('x-campus-gate'), 'moved', from + ' in a frame');
    assert.notEqual((await ask(from, Object.assign({}, page, { cookie: 'campus_old=1' }))).headers.get('x-campus-gate'), 'moved', from + ' with campus_old=1');
  }
  for (const p of ['/apollo/riki/data.json', '/apollo/videos/', '/apollo/videos/opening.mp4', '/admin/media.html', '/admin/admin.js', '/apollo/04-orbit-types/v/t1.mp4', '/apollo/course-data.js', '/apollo-system/staff/staff.js'])
    assert.notEqual((await ask(p, page)).headers.get('x-campus-gate'), 'moved', p);
  // the move never opens anything: the new screen still goes through the door
  assert.equal((await ask('/maslul/?to=sys/course', page)).headers.get('location'), systemDoor('sys/course'));
});
await test('a piece of a page gets a status, a frame gets a short note, a form post is never redirected', async () => {
  const j = await ask('/hub/packs/apollo/domain.json', piece);
  assert.equal(j.status, 401); assert.deepEqual(await j.json(), { error: 'sign_in' });
  const f = await ask('/hub/apollo-sims/04-orbit-types.html', { 'sec-fetch-dest': 'iframe', 'sec-fetch-mode': 'navigate', accept: 'text/html' });
  assert.equal(f.status, 401); assert.match(f.headers.get('content-type'), /text\/html/); assert.match(await f.text(), /target="_top"/);
  const p = await ask('/apollo/', page, env, 'POST');
  assert.equal(p.status, 401);
});

console.log('the door: who gets in');
await test('a registered account gets in with the cookie, and the database is asked with its own token', async () => {
  _resetAuthCache(); asked = 0;
  const t = jwt();
  assert.ok(opened(await ask('/maslul/data/apollo.json', Object.assign({}, page, cookie(t)))));
  assert.equal(asked, 1);
  assert.equal(lastAsk.headers.Authorization, 'Bearer ' + t);
  assert.equal(lastAsk.headers['Content-Profile'], 'campus'); assert.equal(lastAsk.headers.apikey, 'sb_publishable_test');
});
await test('a registered account reads the digital courses; the previous versions and the in-person course\'s files are for its people and the admins', async () => {
  _resetAuthCache();
  const everyone = ['/maslul/data/apollo.json', '/maslul/data/catalog.json', '/hub/packs/apollo/ap04.json', '/hub/packs/spaceeng/se01.json', '/hub/apollo-sims/04-orbit-types.html',
    '/hub/spaceeng-sims/x.html', '/apollo/04-orbit-types/videos/t1-he.mp4', '/apollo/04-orbit-types/videos/t1-he.vtt', '/apollo/05-perturbations-and-maneuvers/videos/t6-en-poster.jpg', '/spaceeng/03-power/videos/t1-en.mp4',
    '/spaceeng/03-power/videos/opening-en-poster.jpg', '/spaceeng/03-power/img/eclipse.webp', '/courses/courses.json'];
  const members = ['/old/', '/old/index.html', '/hub/', '/hub/app.js', '/hub/courses.json', '/hub/media/se0/x.mp4', '/hub/maslul.css', '/apollo/', '/apollo/index.html', '/apollo/04-orbit-types/',
    '/apollo/04-orbit-types/index.html', '/apollo/exam-p1/', '/apollo/riki/data.json', '/apollo/course-data.js', '/apollo/checks.json', '/apollo/videos/opening.mp4', '/classic/', '/spaceeng/',
    '/spaceeng/01-orbits/', '/spaceeng/03-power/', '/spaceeng/03-power/index.html', '/spaceeng/03-power/videos/../index.html', '/classic/04-orbit-types/videos/t1-he.mp4', '/demos/review/', '/hub/packs/../app.js', '/hub/packs/apollo/..%2F..%2Fapp.js', '/apollo/04-orbit-types/videos/../index.html', '/hub/Packs/apollo/x.json'];
  for (const sub of ['u-active', 'u-trainee']) {
    for (const p of everyone) assert.ok(opened(await ask(p, Object.assign({}, piece, cookie(jwt({ sub }))))), sub + ' ' + p);
  }
  for (const p of members) {
    assert.ok(opened(await ask(p, Object.assign({}, piece, cookie(jwt({ sub: 'u-trainee' }))))) || p.includes('..') || p.includes('%2F'), 'member ' + p);
    const r = await ask(p, Object.assign({}, piece, cookie(jwt({ sub: 'u-active' }))));
    assert.equal(r.status, 403, p); assert.equal(r.headers.get('x-middleware-next'), null, p);
    assert.deepEqual(await r.json(), { error: 'not_member' }, p);
  }
  // opened as a page: back to the campus, never a loop through the sign-in page
  const pg = await ask('/old/', Object.assign({}, page, cookie(jwt({ sub: 'u-active' }))));
  assert.equal(pg.status, 302); assert.equal(pg.headers.get('location'), '/maslul/'); assert.equal(pg.headers.get('x-campus-gate'), 'not_member');
  const old = await ask('/apollo/04-orbit-types/', Object.assign({}, page, cookie(jwt({ sub: 'u-active' })), { cookie: 'campus_old=1; ' + COOKIE + '=' + jwt({ sub: 'u-active' }) }));
  assert.equal(old.headers.get('location'), '/maslul/');
  const fr = await ask('/hub/app.js', Object.assign({ 'sec-fetch-dest': 'iframe', 'sec-fetch-mode': 'navigate', accept: 'text/html' }, cookie(jwt({ sub: 'u-active' }))));
  assert.equal(fr.status, 403); assert.match(await fr.text(), /הקורס הפרונטלי/);
});
await test('a file of a course opens only to who may learn it; the outline of a locked one also to who sees it (the levels of access)', async () => {
  const kinds = { 'u-both': { can: ['apollo', 'spaceeng'], see: [] }, 'u-one': { can: ['spaceeng'], see: ['apollo'] }, 'u-none': { can: ['spaceeng'], see: [] } };
  for (const [sub, courses] of Object.entries(kinds)) ACCESS[sub] = { status: 'active', member: false, role: null, courses };
  ACCESS['u-chief'] = { status: 'active', member: true, role: 'admin', courses: { can: [], see: [] } };
  _resetAuthCache();
  const get = (p, sub, h) => ask(p, Object.assign({}, h || piece, cookie(jwt({ sub }))));
  const files = ['/hub/packs/apollo/ap04.json', '/hub/apollo-sims/04-orbit-types.html', '/maslul/data/apollo-cards.json', '/maslul/data/apollo-cards/ap04.json', '/maslul/data/apollo-big/p1.json', '/maslul/data/apollo-big/all.json', '/maslul/data/apollo-terms.json', '/maslul/data/apollo-review.json',
    '/maslul/data/apollo-review/ap01.json', '/maslul/lessons/apollo/ap01.json', '/courses/apollo/course.json', '/apollo/04-orbit-types/videos/t1-he.mp4'];
  const shared = ['/maslul/', '/maslul/data/catalog.json', '/courses/courses.json', '/maslul/data/spaceeng.json', '/hub/packs/spaceeng/se01.json'];
  for (const sub of ['u-one', 'u-none']) {
    for (const p of files) { const r = await get(p, sub); assert.equal(r.status, 403, sub + ' ' + p); assert.deepEqual(await r.json(), { error: 'no_course' }, p); }
    for (const p of shared) assert.ok(opened(await get(p, sub)), sub + ' ' + p);
  }
  for (const sub of ['u-both', 'u-chief']) for (const p of [...files, ...shared]) assert.ok(opened(await get(p, sub)), sub + ' ' + p);
  assert.ok(opened(await get('/maslul/data/apollo.json', 'u-one')), 'locked: its outline is seen');
  assert.equal((await get('/maslul/data/apollo.json', 'u-none')).status, 403, 'hidden: not even the outline');
  // a course nobody wrote here yet is closed from its first day, and an address that hides its way is closed too
  for (const p of ['/newfield/01-x/videos/t1-he.mp4', '/hub/packs/newfield/nf01.json', '/hub/newfield-sims/a.html', '/maslul/data/newfield.json', '/maslul/data/newfield-cards.json', '/maslul/data/newfield-cards/nf01.json', '/maslul/data/newfield-big/all.json', '/maslul/lessons/newfield/nf01.json', '/courses/newfield/course.json',
    '/hub//packs/apollo/ap04.json', '/hub/packs/%61pollo/ap04.json', '/hub/packs%2Fapollo%2Fap04.json', '/%61pollo/04-orbit-types/videos/t1-he.mp4']) assert.equal((await get(p, 'u-none')).status, 403, p);
  // opened as a page: the campus, not the sign-in
  const pg = await get('/hub/apollo-sims/04-orbit-types.html', 'u-none', page);
  assert.equal(pg.status, 302); assert.equal(pg.headers.get('location'), '/maslul/'); assert.equal(pg.headers.get('x-campus-gate'), 'no_course');
  assert.equal(courseOf('/maslul/data/catalog.json'), null); assert.equal(courseOf('/maslul/app.js'), null); assert.equal(courseOf('/apollo-system/x/y.json'), null); assert.equal(courseOf('/spaceeng/03-power/img/a.webp'), 'spaceeng'); assert.equal(courseOf('/maslul/data/apollo-exams/apollo-01.json'), 'apollo');      /* the questions of the exams that the staff open */
});
await test('an approval works at once: before a course is refused the database is asked again, at most once in ten seconds', async () => {
  _resetAuthCache(); asked = 0;
  const t = jwt({ sub: 'u-wait' }), h = Object.assign({}, piece, cookie(t)), realNow = Date.now, t0 = realNow();
  ACCESS['u-wait'] = { status: 'active', member: false, role: null, courses: { can: [], see: ['apollo'] } };
  const p = '/hub/packs/apollo/ap04.json';
  try {
    assert.equal((await ask(p, h)).status, 403); assert.equal(asked, 1);
    ACCESS['u-wait'].courses = { can: ['apollo'], see: [] };
    Date.now = () => t0 + 4000; assert.equal((await ask(p, h)).status, 403); assert.equal(asked, 1);
    Date.now = () => t0 + 12000; assert.ok(opened(await ask(p, h))); assert.equal(asked, 2);
    Date.now = () => t0 + 30000; assert.ok(opened(await ask(p, h))); assert.equal(asked, 2);
  } finally { Date.now = realNow; }
});
await test('one page with all its pieces costs one question, also when they arrive together', async () => {
  _resetAuthCache(); asked = 0; keysAsked = 0;
  const h = Object.assign({}, piece, cookie(jwt()));
  const rs = await Promise.all(['/hub/apollo-sims/01-orbital-mechanics.html', '/hub/packs/apollo/domain.json', '/hub/packs/apollo/ap01.json', '/hub/packs/apollo/ap02.json', '/maslul/data/catalog.json'].map(p => ask(p, h)));
  assert.ok(rs.every(opened));
  assert.equal(asked, 1); assert.equal(keysAsked, 1);
  assert.ok(opened(await ask('/maslul/data/apollo.json', h)));
  assert.equal(asked, 1);
});
await test('an Authorization header works like the cookie (Riki reads its topic data this way)', async () => {
  _resetAuthCache();
  assert.ok(opened(await ask('/apollo/riki/data.json', { authorization: 'Bearer ' + jwt({ sub: 'u-trainee' }), accept: 'application/json' })));
  assert.equal((await ask('/apollo/riki/data.json', { authorization: 'Basic abc', accept: 'application/json' })).status, 401);
});
await test('a token too long for one cookie arrives in pieces', async () => {
  _resetAuthCache();
  const t = jwt({ user_metadata: { note: 'x'.repeat(6000) } });
  const parts = [t.slice(0, 3600), t.slice(3600, 7200), t.slice(7200)].filter(Boolean);
  assert.ok(parts.length >= 2);
  const c = parts.map((p, i) => `${COOKIE}_${i}=${p}`).join('; ');
  assert.equal(tokenFrom(new Request('https://x/', { headers: { cookie: c } })), t);
  assert.ok(opened(await ask('/maslul/data/apollo.json', Object.assign({}, page, { cookie: c }))));
  assert.equal((await ask('/maslul/data/apollo.json', Object.assign({}, piece, { cookie: `${COOKIE}_0=${parts[0]}` }))).status, 401);    // a missing piece is not a token
});

console.log('the door: who stays out');
await test('a forged, unsigned, foreign or expired token is refused without asking the database', async () => {
  _resetAuthCache(); asked = 0;
  const bad = [jwt({}, { key: other.privateKey }), jwt({}, { alg: 'none' }), jwt({ iss: 'https://evil.example/auth/v1' }), jwt({ role: 'anon' }), jwt({ aud: 'other' }),
    jwt({ exp: now() - 5 }), 'abc', 'a.b.c', jwt().split('.').slice(0, 2).join('.') + '.AAAA'];
  for (const t of bad) {
    const r = await ask('/apollo/', Object.assign({}, piece, cookie(t)));
    assert.equal(r.status, 401, t.slice(0, 30));
  }
  assert.equal(asked, 0);
  const r = await ask('/maslul/data/apollo.json', Object.assign({}, page, cookie(jwt({ exp: now() - 5 }))));
  assert.equal(r.status, 302); assert.equal(r.headers.get('x-campus-gate'), 'expired');
});
await test('signed in but not registered yet: closed, and it opens the moment the registration is saved', async () => {
  _resetAuthCache(); asked = 0;
  const t = jwt({ sub: 'u-pending' }), h = Object.assign({}, piece, cookie(t));
  const r = await ask('/hub/courses.json', h);
  assert.equal(r.status, 403); assert.deepEqual(await r.json(), { error: 'register' });
  const p = await ask('/maslul/data/apollo.json', Object.assign({}, page, cookie(t)));
  assert.equal(p.status, 302); assert.equal(p.headers.get('location'), '/account/?next=%2Fmaslul%2Fdata%2Fapollo.json'); assert.equal(p.headers.get('x-campus-gate'), 'register');
  ACCESS['u-pending'].status = 'active';
  try { assert.ok(opened(await ask('/maslul/data/apollo.json', Object.assign({}, page, cookie(t))))); } finally { ACCESS['u-pending'].status = 'pending'; }
  assert.equal(asked, 3);
});
await test('an account that does not exist, and a blocked account, stay out', async () => {
  _resetAuthCache();
  assert.equal((await ask('/maslul/data/apollo.json', Object.assign({}, piece, cookie(jwt({ sub: 'u-nobody' }))))).status, 403);
  const r = await ask('/maslul/data/apollo.json', Object.assign({}, piece, cookie(jwt({ sub: 'u-blocked' }))));
  assert.equal(r.status, 403); assert.deepEqual(await r.json(), { error: 'blocked' });
});
await test('an account that gets blocked loses access within five minutes', async () => {
  _resetAuthCache();
  const t = jwt({ sub: 'u-trainee' }), h = Object.assign({}, piece, cookie(t));
  const realNow = Date.now;
  try {
    assert.ok(opened(await ask('/maslul/data/apollo.json', h)));
    ACCESS['u-trainee'].status = 'blocked';
    assert.ok(opened(await ask('/maslul/data/apollo.json', h)));                     // the answer of a moment ago still counts
    Date.now = () => realNow() + 5 * 60000 + 1000;
    assert.equal((await ask('/maslul/data/apollo.json', h)).status, 403);
  } finally { Date.now = realNow; ACCESS['u-trainee'].status = 'active'; }
});

console.log('the door: when the sign-in service is down');
await test('nobody new gets in: the door closes, it does not open', async () => {
  _resetAuthCache(); down = true;
  try {
    const r = await ask('/hub/courses.json', Object.assign({}, piece, cookie(jwt())));
    assert.equal(r.status, 503); assert.equal(r.headers.get('retry-after'), '20'); assert.equal(r.headers.get('x-middleware-next'), null);
    const p = await ask('/maslul/data/apollo.json', Object.assign({}, page, cookie(jwt())));
    assert.equal(p.status, 503); assert.match(await p.text(), /לנסות שוב/);
    assert.equal((await ask('/maslul/data/apollo.json', page)).status, 302);          // a visitor is still sent to sign in
    assert.ok(opened(await ask('/account/', page)));
  } finally { down = false; }
});
await test('someone who was let in a moment ago keeps reading until the token itself runs out', async () => {
  _resetAuthCache();
  const t = jwt(), h = Object.assign({}, piece, cookie(t));
  const realNow = Date.now;
  try {
    assert.ok(opened(await ask('/maslul/data/apollo.json', h)));
    dbDown = true;
    Date.now = () => realNow() + 20 * 60000;                  // the kept answer is stale, the token is still valid
    assert.ok(opened(await ask('/maslul/data/apollo.json', h)));
    Date.now = () => realNow() + 61 * 60000;                  // the token ran out
    assert.equal((await ask('/maslul/data/apollo.json', h)).status, 401);
  } finally { Date.now = realNow; dbDown = false; }
});
await test('a thrown error inside the check never opens the door', async () => {
  _resetAuthCache(); dbDown = true;
  try { assert.equal((await ask('/maslul/data/apollo.json', Object.assign({}, piece, cookie(jwt({ sub: 'u-trainee' }))))).status, 503); } finally { dbDown = false; }
});

console.log('the door: settings');
await test('CAMPUS_GATE=off opens everything (the emergency switch), any other value does not', async () => {
  assert.ok(opened(await ask('/apollo/', piece, Object.assign({}, env, { CAMPUS_GATE: 'off' }))));
  assert.ok(opened(await ask('/apollo/', piece, Object.assign({}, env, { CAMPUS_GATE: 'OFF' }))));
  assert.equal((await ask('/apollo/', piece, Object.assign({}, env, { CAMPUS_GATE: 'on' }))).status, 401);
  assert.equal((await ask('/apollo/', piece, Object.assign({}, env, { CAMPUS_GATE: '' }))).status, 401);
});
await test('a Vercel preview (behind Vercel\'s own login) is not closed twice; production and a local run always are', async () => {
  const preview = Object.assign({}, env, { VERCEL_ENV: 'preview' });
  assert.ok(opened(await ask('/apollo/', piece, preview)), 'a preview serves the page to whoever passed Vercel\'s login');
  assert.ok(opened(await ask('/hub/packs/apollo/domain.json', piece, preview)));
  assert.equal((await ask('/apollo/', piece, Object.assign({}, env, { VERCEL_ENV: 'production' }))).status, 401, 'production is closed');
  assert.equal((await ask('/apollo/', piece, Object.assign({}, env, { VERCEL_ENV: 'development' }))).status, 401);
  assert.equal((await ask('/apollo/', piece, Object.assign({}, preview, { CAMPUS_GATE: 'on' }))).status, 401, 'CAMPUS_GATE=on closes a preview too');
  assert.ok(opened(await ask('/apollo/', piece, Object.assign({}, env, { VERCEL_ENV: 'production', CAMPUS_GATE: 'off' }))));
  // a tester asks a preview to behave like the real site, with a cookie
  for (const c of ['campus_gate=on', 'a=b; campus_gate=on', 'campus_gate=on; z=1'])
    assert.equal((await ask('/apollo/', Object.assign({}, piece, { cookie: c }), preview)).status, 401, c);
  for (const c of ['campus_gate=off', 'xcampus_gate=on', 'campus_gate=only', 'campus_gate=']) assert.ok(opened(await ask('/apollo/', Object.assign({}, piece, { cookie: c }), preview)), c);
  // the cookie can only close, never open: in production it changes nothing
  assert.equal((await ask('/apollo/', Object.assign({}, piece, { cookie: 'campus_gate=off' }), Object.assign({}, env, { VERCEL_ENV: 'production' }))).status, 401);
});
await test('vercel.json: every closed path goes through the door; only plain frame files and the API skip it', async () => {
  const cfg = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  assert.equal(cfg.proxy.entrypoint, 'server/gate-proxy.ts');
  assert.ok(readFileSync(new URL('../server/gate-proxy.ts', import.meta.url), 'utf8').includes("from './gate.mjs'"));
  const res = [].concat(cfg.proxy.matcher).map(m => new RegExp('^' + m + '$'));
  const through = p => res.some(re => re.test(p));
  for (const p of ['/', '/index.html', '/apollo/', '/apollo/04-orbit-types/', '/apollo/04-orbit-types/v/t1.mp4', '/hub/app.js', '/hub/packs/apollo/domain.json', '/courses/courses.json',
    '/demos/review/', '/account/', '/admin/', '/apollo-system/', '/robots.txt', '/new/', '/assets/../apollo/', '/assets/..%2Fapollo/', '/assets/%2e%2e/apollo/x.html',
    '/assets/a.b/../../apollo/x.html', '/campus/assets/../../apollo/x.html', '/api/x/../../apollo/', '/api/../apollo/index.html', '/api/a/b', '/assets/', '/assets/x', '/assetsx/a.js']) {
    assert.ok(through(p), 'must reach the door: ' + p);
  }
  for (const p of ['/assets/campus-auth.js', '/assets/campus-sync.js', '/assets/fonts/fonts.css', '/assets/img/earth-512.jpg', '/campus/assets/fonts/fonts.css', '/api/apollo-schedule', '/api/apollo-schedule/']) {
    assert.ok(!through(p), 'may skip the door: ' + p);
    assert.ok(isPublic(p), 'and is open anyway: ' + p);
  }
});

await test('vercel.json: no redirect sends an address back to itself (a browser would go round in circles)', async () => {
  const cfg = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
  for (const r of cfg.redirects || []) {
    const to = new URL(r.destination, 'https://x.test');
    if (/[:(*]/.test(r.source) || to.origin !== 'https://x.test' || to.pathname !== r.source) continue;   /* only a plain path sent to itself can loop */
    /* the same path again: the rule must leave out an address that already carries the destination's query */
    const skips = (r.missing || []).some(m => m.type === 'query' && to.searchParams.has(m.key) && (m.value === undefined || new RegExp('^(?:' + m.value + ')$').test(to.searchParams.get(m.key))));
    assert.ok(skips, `redirect ${r.source} -> ${r.destination} matches its own destination; add "missing": [{ "type": "query", "key": … }]`);
  }
});

console.log('the renovation lock (server/lock.mjs)');
const shut = Object.assign({}, env, { CAMPUS_LOCK: 'on' });
const isLock = async (r, name) => { assert.equal(r.status, 503, name); assert.equal(r.headers.get('x-campus-gate'), 'locked', name); assert.match(r.headers.get('cache-control'), /no-store/); assert.match(await r.text(), /האתר עובר שיפוצים רציניים/, name); };
const PAGES = ['/', '/index.html', '/?to=sys', '/welcome/', '/welcome', '/account/', '/account/?next=%2F', '/account/index%2Ehtml', '/maslul/', '/maslul/?to=sys/course', '/apollo/', '/apollo/04-orbit-types/', '/apollo-system/', '/apollo-system/schedule/', '/admin/', '/admin/media.html', '/old/', '/no-such-page'];
await test('locked: every page is the renovation page, for a visitor, a learner, a trainee and the course staff', async () => {
  _resetAuthCache();
  for (const p of PAGES) {
    await isLock(await ask(p, page, shut), 'visitor ' + p);
    await isLock(await ask(p, Object.assign({}, page, { cookie: 'campus_known=1; campus_old=1' }), shut), 'known ' + p);
    for (const sub of ['u-active', 'u-trainee', 'u-lead', 'u-pending', 'u-blocked']) await isLock(await ask(p, Object.assign({}, page, cookie(jwt({ sub }))), shut), sub + ' ' + p);
    if (!/^\/(apollo|old|no-such)/.test(p) || p.startsWith('/apollo-system')) await isLock(await ask(p, { accept: '*/*' }, shut), 'not a browser ' + p);
  }
});
await test('locked: no material to anybody but an admin; the frame files the sign-in page needs stay open', async () => {
  _resetAuthCache();
  for (const p of ['/maslul/data/apollo.json', '/hub/packs/apollo/ap04.json', '/apollo/04-orbit-types/videos/t1-he.mp4', '/courses/courses.json', '/hub/apollo-sims/04-orbit-types.html']) {
    for (const h of [piece, Object.assign({}, piece, { cookie: 'campus_known=1; campus_manager=1' }), Object.assign({}, piece, cookie(jwt())), Object.assign({}, piece, cookie(jwt({ sub: 'u-lead' })))])
      assert.ok([401, 503].includes((await ask(p, h, shut)).status), p);
    assert.ok(opened(await ask(p, Object.assign({}, piece, cookie(jwt({ sub: 'u-admin' }))), shut)), 'admin ' + p);
  }
  for (const p of ['/assets/campus-auth.js', '/admin/vendor/supabase.js', '/robots.txt', '/api/apollo-schedule/']) assert.ok(opened(await ask(p, piece, shut)), p);
});
await test('locked: the privacy policy and the terms stay open to everybody, and nothing below them', async () => {
  _resetAuthCache();
  for (const p of ['/privacy/', '/privacy', '/terms/', '/terms', '/privacy/?hl=he']) {
    for (const h of [page, { accept: '*/*' }, Object.assign({}, page, cookie(jwt())), Object.assign({}, page, cookie(jwt({ sub: 'u-blocked' })))]) assert.ok(opened(await ask(p, h, shut)), p);
  }
  for (const p of ['/privacy/x', '/terms/apollo/', '/privacyx/']) await isLock(await ask(p, page, shut), p);
});
await test('the privacy policy and the terms say who runs the campus and where to write (campus/legal/operator.json)', () => {
  const who = JSON.parse(readFileSync(new URL('../campus/legal/operator.json', import.meta.url), 'utf8'));
  assert.ok(who.operator.trim(), 'operator is missing'); assert.match(who.contact, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'contact is missing');
});
await test('locked: an admin uses the site by the usual rules, and gets in through "כניסת מנהלים"', async () => {
  _resetAuthCache();
  const admin = Object.assign({}, page, cookie(jwt({ sub: 'u-admin' })));
  for (const p of ['/', '/maslul/', '/welcome/', '/account/', '/old/']) assert.ok(opened(await ask(p, admin, shut)), p);
  assert.equal((await ask('/apollo/', admin, shut)).headers.get('x-campus-gate'), 'moved');
  // the button: a cookie, and the sign-in page, which goes on to the campus
  const go = await ask('/account/?manager=1', page, shut);
  assert.equal(go.status, 302); assert.equal(go.headers.get('location'), '/account/?next=%2Fmaslul%2F'); assert.match(go.headers.get('set-cookie'), /^campus_manager=1; /);
  const m = Object.assign({}, page, { cookie: 'campus_manager=1' });
  assert.ok(opened(await ask('/account/?next=%2Fmaslul%2F', m, shut)));
  assert.ok(opened(await ask('/account/', m, shut)));
  // later, when the hour of the sign-in is over: through the sign-in page and back, not the renovation page
  assert.equal((await ask('/maslul/?to=sys', m, shut)).headers.get('location'), '/account/?next=' + encodeURIComponent('/maslul/?to=sys'));
  // signed in with another account: the account page, where the account can be changed, and never the campus
  const learner = { cookie: `campus_manager=1; ${COOKIE}=${jwt()}` };
  assert.equal((await ask('/account/?manager=1', Object.assign({}, page, learner), shut)).headers.get('location'), '/account/');
  assert.ok(opened(await ask('/account/', Object.assign({}, page, learner), shut)));
  await isLock(await ask('/maslul/', Object.assign({}, page, learner), shut), 'learner with the cookie');
  // a forged token, or a sign-in service that is down: still closed
  await isLock(await ask('/', Object.assign({}, page, cookie(jwt({ sub: 'u-admin' }, { key: other.privateKey }))), shut), 'forged');
  _resetAuthCache(); dbDown = true;
  try { await isLock(await ask('/', admin, shut), 'service down'); } finally { dbDown = false; }
});
await test('the lock follows server/lock.mjs, CAMPUS_LOCK overrides it, and a preview is not locked', async () => {
  assert.equal(lockOn({}), LOCKED); assert.equal(lockOn({ CAMPUS_LOCK: 'off' }), false); assert.equal(lockOn({ CAMPUS_LOCK: 'on' }), true);
  assert.ok(opened(await ask('/', page, Object.assign({}, shut, { VERCEL_ENV: 'preview' }))));
  assert.equal(LOGO, readFileSync(new URL('../engine/logo-word.svg', import.meta.url), 'utf8').trim());
});

globalThis.fetch = realFetch;
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
