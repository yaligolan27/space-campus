#!/usr/bin/env node
/* Tests for the course schedule API (server/schedule-core.mjs, server/schedule-handler.mjs). No network:
   a local HTTP server plays Google Calendar's iCal feed, and a stubbed fetch plays Supabase (sign-in keys + the course_access function).
   Usage: node tools/test_schedule.mjs */
import { createServer } from 'node:http';
import assert from 'node:assert/strict';
import { eventsFromIcs, eventsFromGoogleApi, sampleIcs, wallToUtc, cleanText } from '../server/schedule-core.mjs';
import { handle, accessMode, seesStaffLayer, cleanCalendarAddress, describeCalendarAddress } from '../server/schedule-handler.mjs';
import { _resetAuthCache } from '../server/supabase-auth.mjs';

let failed = 0, passed = 0;
async function test(name, fn) {
  try { await fn(); passed++; console.log('  ok  ' + name); }
  catch (e) { failed++; console.log('  FAIL ' + name + '\n       ' + (e && e.stack || e).toString().split('\n').slice(0, 3).join('\n       ')); }
}
const DAY = 86400000;
const iso = (y, m, d, h, mi) => new Date(wallToUtc(y, m, d, h, mi, 0)).toISOString();

/* A feed shaped like Google's export: VTIMEZONE, a weekly repeating event with one deleted and one moved occurrence,
   a cancelled single event, an all-day event, a floating time, a TZID the feed does not define, HTML in a description,
   and attendee / organizer lines that must never reach the page. */
const FEED = [
  'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Google Inc//Google Calendar 70.9054//EN', 'X-WR-TIMEZONE:Asia/Jerusalem',
  'BEGIN:VTIMEZONE', 'TZID:Asia/Jerusalem', 'BEGIN:STANDARD', 'TZOFFSETFROM:+0300', 'TZOFFSETTO:+0200', 'TZNAME:IST', 'DTSTART:19701025T020000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
  'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0300', 'TZNAME:IDT', 'DTSTART:19700327T020000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYMONTHDAY=23,24,25,26,27,28,29;BYDAY=FR', 'END:DAYLIGHT', 'END:VTIMEZONE',
  'BEGIN:VEVENT', 'DTSTART;TZID=Asia/Jerusalem:20261206T090000', 'DTEND;TZID=Asia/Jerusalem:20261206T100000', 'RRULE:FREQ=WEEKLY;BYDAY=SU,TU;COUNT=6',
  'EXDATE;TZID=Asia/Jerusalem:20261208T090000', 'UID:weekly@google.com', 'SUMMARY:מכניקה מסלולית', 'LOCATION:כיתה 2',
  'ORGANIZER;CN=Commander:mailto:someone@example.com', 'ATTENDEE;CN=Student:mailto:student@example.com', 'CREATED:20261101T080000Z', 'LAST-MODIFIED:20261101T080000Z', 'END:VEVENT',
  'BEGIN:VEVENT', 'DTSTART;TZID=Asia/Jerusalem:20261215T113000', 'DTEND;TZID=Asia/Jerusalem:20261215T123000', 'RECURRENCE-ID;TZID=Asia/Jerusalem:20261215T090000',
  'UID:weekly@google.com', 'SUMMARY:מכניקה מסלולית (הוזז)', 'CREATED:20261101T080000Z', 'LAST-MODIFIED:20261209T100000Z', 'END:VEVENT',
  'BEGIN:VEVENT', 'DTSTART;TZID=Asia/Jerusalem:20261210T130000', 'DTEND;TZID=Asia/Jerusalem:20261210T140000', 'UID:cancelled@google.com', 'STATUS:CANCELLED', 'SUMMARY:בוטל', 'END:VEVENT',
  'BEGIN:VEVENT', 'DTSTART;VALUE=DATE:20261220', 'DTEND;VALUE=DATE:20261225', 'UID:allday@google.com', 'SUMMARY:שבוע פעילות חוץ', 'END:VEVENT',
  'BEGIN:VEVENT', 'DTSTART:20261211T080000', 'DTEND:20261211T090000', 'UID:floating@google.com', 'SUMMARY:זמן צף', 'END:VEVENT',
  'BEGIN:VEVENT', 'DTSTART;TZID=Europe/Paris:20261211T100000', 'DTEND;TZID=Europe/Paris:20261211T110000', 'UID:paris@google.com', 'SUMMARY:אזור זמן לא מוגדר', 'END:VEVENT',
  'BEGIN:VEVENT', 'DTSTART:20261213T070000Z', 'DTEND:20261213T080000Z', 'UID:html@google.com', 'SUMMARY:מבחן', 'DESCRIPTION:<b>חומר:</b> פרקים 1 ו-2<br>להביא &quot;מחשבון&quot;', 'END:VEVENT',
  'END:VCALENDAR', '',
].join('\r\n');

/* The staff calendar: two meetings of the course staff. The second one reuses a UID of the course calendar on purpose
   (an event copied from one calendar to the other keeps its UID). */
const STAFF_FEED = [
  'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Google Inc//Google Calendar 70.9054//EN', 'X-WR-TIMEZONE:Asia/Jerusalem',
  'BEGIN:VEVENT', 'DTSTART:20261213T060000Z', 'DTEND:20261213T064500Z', 'UID:staff-morning@google.com', 'SUMMARY:ישיבת סגל בוקר', 'LOCATION:חדר סגל', 'END:VEVENT',
  'BEGIN:VEVENT', 'DTSTART:20261213T170000Z', 'DTEND:20261213T180000Z', 'UID:html@google.com', 'SUMMARY:סיכום יום של הסגל', 'DESCRIPTION:הערכת חניכים', 'END:VEVENT',
  'END:VCALENDAR', '',
].join('\r\n');

const FROM = Date.UTC(2026, 10, 1), TO = Date.UTC(2027, 1, 1);

console.log('schedule core');
await test('weekly event expands, skips the deleted occurrence, applies the moved one', () => {
  const ev = eventsFromIcs(FEED, FROM, TO).filter(e => e.key.startsWith('weekly@'));
  assert.equal(ev.length, 5);                                            // 6 occurrences minus one EXDATE
  assert.ok(!ev.some(e => e.start === iso(2026, 12, 8, 9, 0)), 'EXDATE occurrence is gone');
  const moved = ev.find(e => e.key === 'weekly@google.com|20261215T070000Z');
  assert.ok(moved, 'moved occurrence keeps its original-start key');
  assert.equal(moved.start, iso(2026, 12, 15, 11, 30));
  assert.equal(moved.title, 'מכניקה מסלולית (הוזז)');
  assert.equal(ev[0].start, '2026-12-06T07:00:00.000Z');                 // 09:00 Israel winter time = 07:00 UTC
  assert.equal(ev[0].location, 'כיתה 2');
});
await test('cancelled events are left out', () => {
  assert.ok(!eventsFromIcs(FEED, FROM, TO).some(e => e.key === 'cancelled@google.com'));
});
await test('all-day events keep dates, end exclusive', () => {
  const e = eventsFromIcs(FEED, FROM, TO).find(x => x.key === 'allday@google.com');
  assert.deepEqual([e.allDay, e.start, e.end], [true, '2026-12-20', '2026-12-25']);
});
await test('floating times are read as Israel time, unknown zones as their own zone', () => {
  const all = eventsFromIcs(FEED, FROM, TO);
  assert.equal(all.find(x => x.key === 'floating@google.com').start, iso(2026, 12, 11, 8, 0));
  assert.equal(all.find(x => x.key === 'paris@google.com').start, '2026-12-11T09:00:00.000Z');
});
await test('only whitelisted fields leave the server; HTML is turned into text', () => {
  const all = eventsFromIcs(FEED, FROM, TO);
  for (const e of all) assert.deepEqual(Object.keys(e).sort(), ['allDay', 'created', 'desc', 'end', 'key', 'location', 'start', 'title', 'updated']);
  assert.ok(!JSON.stringify(all).includes('example.com'), 'no e-mail addresses');
  assert.equal(all.find(x => x.key === 'html@google.com').desc, 'חומר: פרקים 1 ו-2\nלהביא "מחשבון"');
});
await test('events outside the window are dropped', () => {
  const ev = eventsFromIcs(FEED, Date.UTC(2026, 11, 14), Date.UTC(2026, 11, 16));
  assert.deepEqual(ev.map(e => e.key), ['weekly@google.com|20261215T070000Z']);
});
await test('summer time: 09:00 in July is 06:00 UTC', () => {
  const f = FEED.replace(/20261206T090000/g, '20260705T090000').replace(/20261206T100000/g, '20260705T100000');
  const e = eventsFromIcs(f, Date.UTC(2026, 6, 1), Date.UTC(2026, 6, 6))[0];
  assert.equal(e.start, '2026-07-05T06:00:00.000Z');
});
await test('Google API items map to the same shape and keys', () => {
  const ev = eventsFromGoogleApi([
    { id: 'abc_20261215T070000Z', iCalUID: 'weekly@google.com', status: 'confirmed', summary: 'מכניקה', start: { dateTime: '2026-12-15T11:30:00+02:00' }, end: { dateTime: '2026-12-15T12:30:00+02:00' }, recurringEventId: 'abc', originalStartTime: { dateTime: '2026-12-15T09:00:00+02:00' } },
    { id: 'x', status: 'cancelled', start: { dateTime: '2026-12-15T09:00:00+02:00' } },
    { id: 'y', iCalUID: 'y@google.com', summary: 'חוץ', start: { date: '2026-12-20' }, end: { date: '2026-12-25' } },
  ], FROM, TO);
  assert.equal(ev.length, 2);
  assert.equal(ev[0].key, 'weekly@google.com|20261215T070000Z');
  assert.equal(ev[0].start, '2026-12-15T09:30:00.000Z');
  assert.deepEqual([ev[1].allDay, ev[1].start, ev[1].end], [true, '2026-12-20', '2026-12-25']);
});
await test('sample: four weeks, Sunday start, repeating parade with a moved week, nothing from outside the book', () => {
  const now = Date.UTC(2026, 11, 9, 11);
  const ev = eventsFromIcs(sampleIcs(now), now - 60 * DAY, now + 60 * DAY);
  assert.ok(ev.length > 120);
  assert.equal(ev.filter(e => e.title === 'מסדר').length, 3);
  assert.ok(ev.some(e => e.title === 'מסדר' && e.start === iso(2026, 12, 10, 17, 45)));
  assert.ok(ev.some(e => e.allDay && e.start === '2026-12-20' && e.end === '2026-12-25'));
  assert.equal(new Date(ev[0].start).getUTCDay(), 0, 'starts on a Sunday');
  assert.ok(!/\d{3,}/.test(ev.map(e => e.title).join(' ')), 'no unit-like numbers in sample titles');
});
await test('cleanText trims long text', () => {
  assert.equal(cleanText('א'.repeat(700)).length, 600);
});

console.log('schedule API');
let hits = 0;
const feedServer = createServer((req, res) => {
  hits++;
  if (req.url === '/missing.ics') { res.writeHead(404); return res.end(); }
  if (req.url === '/html') { res.writeHead(200, { 'Content-Type': 'text/html' }); return res.end('<html>login</html>'); }
  if (req.url.startsWith('/staff.ics')) { res.writeHead(200, { 'Content-Type': 'text/calendar' }); return res.end(STAFF_FEED); }
  res.writeHead(200, { 'Content-Type': 'text/calendar' });
  res.end(FEED.replace(/2026(\d{4}T)/g, (m, r) => m));          // the feed as is
});
await new Promise(r => feedServer.listen(0, r));
const FEED_URL = `http://127.0.0.1:${feedServer.address().port}/basic.ics`;
const req = (headers = {}, q = '') => new Request('http://site/api/apollo-schedule' + q, { headers });
const call = async (env, headers, q) => { const r = await handle(req(headers, q), env); return { status: r.status, body: await r.json(), cc: r.headers.get('cache-control'), cors: r.headers.get('access-control-allow-origin') }; };

await test('no calendar set: the sample, cacheable, marked as sample', async () => {
  const r = await call({});
  assert.equal(r.status, 200); assert.equal(r.body.source, 'sample'); assert.equal(r.body.connected, false);
  assert.match(r.cc, /public/); assert.equal(r.cors, '*');
});
await test('access mode: google by default, older settings still understood', () => {
  assert.equal(accessMode({}), 'google');
  assert.equal(accessMode({ APOLLO_SCHEDULE_CODE: 'x' }), 'code');
  assert.equal(accessMode({ APOLLO_SCHEDULE_PUBLIC: '1' }), 'public');
  assert.equal(accessMode({ APOLLO_SCHEDULE_ACCESS: ' Google ', APOLLO_SCHEDULE_CODE: 'x' }), 'google');
});
await test('calendar set, nothing else: needs a Google sign-in (fails closed)', async () => {
  const r = await call({ APOLLO_CALENDAR_ICS: FEED_URL });
  assert.equal(r.status, 401); assert.equal(r.body.need, 'google'); assert.equal(r.body.reason, 'signin');
  assert.ok(!r.body.events); assert.match(r.cc, /no-store/);
});
await test('code mode without a code: refuses', async () => {
  const r = await call({ APOLLO_CALENDAR_ICS: FEED_URL, APOLLO_SCHEDULE_ACCESS: 'code' });
  assert.equal(r.status, 503); assert.equal(r.body.error, 'setup_incomplete');
});
await test('calendar + code: no code -> 401 needCode', async () => {
  const r = await call({ APOLLO_CALENDAR_ICS: FEED_URL, APOLLO_SCHEDULE_CODE: 'Apollo-77' });
  assert.equal(r.status, 401); assert.equal(r.body.needCode, true); assert.equal(r.body.wrongCode, false);
});
await test('calendar + code: wrong code -> 401 wrongCode', async () => {
  const r = await call({ APOLLO_CALENDAR_ICS: FEED_URL, APOLLO_SCHEDULE_CODE: 'Apollo-77' }, { 'x-course-code': 'nope' });
  assert.equal(r.status, 401); assert.equal(r.body.wrongCode, true);
});
await test('calendar + right code (any case, spaces) -> the real events, never cached by a CDN', async () => {
  const r = await call({ APOLLO_CALENDAR_ICS: FEED_URL, APOLLO_SCHEDULE_CODE: 'Apollo-77', APOLLO_COURSE_START: '2026-12-06' }, { 'x-course-code': '  apollo-77 ' });
  assert.equal(r.status, 200); assert.equal(r.body.source, 'calendar'); assert.equal(r.body.mode, 'ics');
  assert.match(r.cc, /no-store/);
  assert.deepEqual(r.body.course, { start: '2026-12-06', weeks: 4 });
  assert.ok(r.body.events.some(e => e.key === 'weekly@google.com|20261215T070000Z'));
});
await test('the code still shows the sample when asked (?sample=1)', async () => {
  const r = await call({ APOLLO_CALENDAR_ICS: FEED_URL, APOLLO_SCHEDULE_CODE: 'x' }, {}, '?sample=1');
  assert.equal(r.body.source, 'sample'); assert.equal(r.body.connected, true);
});
await test('public mode needs no code', async () => {
  const r = await call({ APOLLO_CALENDAR_ICS: FEED_URL + '?p', APOLLO_SCHEDULE_PUBLIC: '1' });
  assert.equal(r.status, 200); assert.equal(r.body.source, 'calendar');
});
await test('Google is read at most every 20 seconds', async () => {
  const env = { APOLLO_CALENDAR_ICS: FEED_URL + '?c', APOLLO_SCHEDULE_PUBLIC: '1' };
  const before = hits;
  await Promise.all([call(env), call(env), call(env)]);
  await call(env);
  assert.equal(hits - before, 1);
});
await test('service account: signed token, then events from the Calendar API', async () => {
  const { generateKeyPairSync, createVerify } = await import('node:crypto');
  const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
  const sa = { client_email: 'reader@proj.iam.gserviceaccount.com', private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }) };
  const realFetch = globalThis.fetch;
  const seen = [];
  globalThis.fetch = async (url, opts = {}) => {
    seen.push(String(url));
    if (String(url).startsWith('https://oauth2.googleapis.com/token')) {
      const jwt = new URLSearchParams(String(opts.body)).get('assertion');
      const [h, c, sig] = jwt.split('.');
      assert.ok(createVerify('RSA-SHA256').update(h + '.' + c).verify(publicKey, Buffer.from(sig, 'base64url')), 'JWT signature verifies');
      const claim = JSON.parse(Buffer.from(c, 'base64url').toString());
      assert.equal(claim.iss, sa.client_email); assert.match(claim.scope, /calendar\.readonly/);
      return new Response(JSON.stringify({ access_token: 'tok', expires_in: 3600 }), { status: 200 });
    }
    assert.equal(opts.headers.Authorization, 'Bearer tok');
    assert.match(String(url), /singleEvents=true/);
    return new Response(JSON.stringify({ items: [{ id: 'e1', iCalUID: 'e1@google.com', summary: 'אופטיקה גאומטרית', start: { dateTime: '2026-12-14T09:45:00+02:00' }, end: { dateTime: '2026-12-14T10:45:00+02:00' } }] }), { status: 200 });
  };
  try {
    const r = await call({ APOLLO_CALENDAR_ID: 'course@group.calendar.google.com', GOOGLE_SERVICE_ACCOUNT: JSON.stringify(sa), APOLLO_SCHEDULE_PUBLIC: '1' });
    assert.equal(r.status, 200); assert.equal(r.body.mode, 'google-api');
    assert.deepEqual(r.body.events.map(e => e.title), ['אופטיקה גאומטרית']);
    assert.ok(seen.some(u => u.includes(encodeURIComponent('course@group.calendar.google.com'))));
  } finally { globalThis.fetch = realFetch; }
});
await test('feed problems become clear errors', async () => {
  const miss = await call({ APOLLO_CALENDAR_ICS: FEED_URL.replace('basic.ics', 'missing.ics'), APOLLO_SCHEDULE_PUBLIC: '1' });
  assert.equal(miss.status, 502); assert.equal(miss.body.error, 'calendar_not_found');
  const html = await call({ APOLLO_CALENDAR_ICS: FEED_URL.replace('basic.ics', 'html'), APOLLO_SCHEDULE_PUBLIC: '1' });
  assert.equal(html.body.error, 'calendar_not_ical');
});
await test('the pasted iCal address is cleaned: direction marks, quotes, spaces, a label, webcal', () => {
  const g = 'https://calendar.google.com/calendar/ical/abc%40group.calendar.google.com/private-0123456789abcdef/basic.ics';
  for (const v of ['\u200E' + g, '\u200F' + g + '\u200F', '"' + g + '"', '  ' + g + '\n', '\u202B' + g + '\u202C', '\uFEFF' + g,
    'כתובת סודית בפורמט iCal ' + g, '<' + g + '>', g.replace('https://', 'webcal://'), g + '.']) {
    assert.equal(cleanCalendarAddress(v), g, JSON.stringify(v));
  }
  assert.equal(cleanCalendarAddress('abc@group.calendar.google.com'), '');
  assert.equal(cleanCalendarAddress(''), '');
  assert.equal(cleanCalendarAddress(undefined), '');
});
await test('an unusable address: clear error, gate stays closed, and the log never shows the address', async () => {
  const secret = 'abc@group.calendar.google.com private-SECRET123';
  const logged = [], realErr = console.error;
  console.error = (...a) => logged.push(a.join(' '));
  try {
    const r = await call({ APOLLO_CALENDAR_ICS: secret, APOLLO_SCHEDULE_PUBLIC: '1' });
    assert.equal(r.status, 502); assert.equal(r.body.error, 'calendar_address_invalid');
    const g = await call({ APOLLO_CALENDAR_ICS: secret });
    assert.equal(g.status, 401); assert.equal(g.body.need, 'google');            // still treated as a real calendar
  } finally { console.error = realErr; }
  const text = logged.join('\n');
  assert.match(text, /calendar address is not a web address/);
  assert.match(text, /no scheme/);
  assert.ok(!text.includes('SECRET123') && !text.includes('abc@'), 'the address is not logged');
  assert.match(describeCalendarAddress('\u200Ehttps://calendar.google.com/x/private-1/basic.ics'), /starts with U\+200E.*invisible.*google calendar host.*secret address/);
});
await test('an address with a direction mark is read like a clean one', async () => {
  const r = await call({ APOLLO_CALENDAR_ICS: '\u200E' + FEED_URL + '?rtl ', APOLLO_SCHEDULE_PUBLIC: '1' });
  assert.equal(r.status, 200); assert.equal(r.body.source, 'calendar');
  assert.ok(r.body.events.some(e => e.key === 'weekly@google.com|20261215T070000Z'));
});
await test('preflight and other methods', async () => {
  const o = await handle(new Request('http://site/api/apollo-schedule', { method: 'OPTIONS' }), {});
  assert.equal(o.status, 204); assert.match(o.headers.get('access-control-allow-headers'), /x-course-code/);
  assert.match(o.headers.get('access-control-allow-headers'), /authorization/);
  const p = await handle(new Request('http://site/api/apollo-schedule', { method: 'POST' }), {});
  assert.equal(p.status, 405);
});

console.log('schedule API: Google sign-in');
{
  const { generateKeyPairSync, sign: cSign } = await import('node:crypto');
  const SB = 'https://proj.supabase.co';
  const mk = () => generateKeyPairSync('ec', { namedCurve: 'P-256' });
  const good = mk(), other = mk();
  const jwk = { ...good.publicKey.export({ format: 'jwk' }), kid: 'k1', alg: 'ES256', use: 'sig' };
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = () => Math.floor(Date.now() / 1000);
  function jwt(claims = {}, { key = good.privateKey, kid = 'k1', alg = 'ES256' } = {}) {
    const head = b64({ alg, kid, typ: 'JWT' });
    const body = b64({ iss: SB + '/auth/v1', aud: 'authenticated', role: 'authenticated', sub: 'u-active', email: 'cadet@example.com', exp: now() + 3600, ...claims });
    const sig = alg === 'none' ? '' : cSign('sha256', Buffer.from(head + '.' + body), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url');
    return head + '.' + body + '.' + sig;
  }
  // what campus.course_access() answers for each account: a trainee approved to the course, a commander on its staff,
  // someone registered to the campus who is not in the course, someone who signed in and did not finish registering, a blocked account
  const ACCESS = {
    'u-active': { status: 'active', member: true, role: 'trainee' },
    'u-staff': { status: 'active', member: true, role: 'commander' },
    'u-lead': { status: 'active', member: true, role: 'lead' },
    'u-admin': { status: 'active', member: true, role: 'admin' },
    'u-lecturer': { status: 'active', member: true, role: 'lecturer' },
    'u-campus': { status: 'active', member: false, role: null },
    'u-pending': { status: 'pending', member: false, role: null },
    'u-blocked': { status: 'blocked', member: false, role: null },
  };
  const subOf = h => JSON.parse(Buffer.from(String(h.Authorization).split('.')[1], 'base64url').toString('utf8')).sub;
  let profileHits = 0, hideSchema = false, noFunction = false, lastProfileReq = null;
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, opts = {}) => {
    const u = String(url);
    if (u === SB + '/auth/v1/.well-known/jwks.json') return new Response(JSON.stringify({ keys: [jwk] }), { status: 200 });
    if (u === SB + '/rest/v1/rpc/course_access') {
      profileHits++; lastProfileReq = { url: u, method: opts.method, headers: opts.headers, body: JSON.parse(opts.body) };
      if (hideSchema) return new Response(JSON.stringify({ code: 'PGRST106', message: 'Invalid schema: campus' }), { status: 406 });
      if (noFunction) return new Response(JSON.stringify({ code: 'PGRST202', message: 'Could not find the function campus.course_access' }), { status: 404 });
      return new Response(JSON.stringify(ACCESS[subOf(opts.headers)] || { status: 'none', member: false, role: null }), { status: 200 });
    }
    if (u.startsWith(SB + '/rest/v1/')) throw new Error('unexpected Supabase call: ' + u);
    return realFetch(url, opts);
  };
  const env = { APOLLO_CALENDAR_ICS: FEED_URL + '?g', SUPABASE_URL: SB, SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test' };
  const bearer = t => ({ authorization: 'Bearer ' + t });
  try {
    await test('approved trainee: the real events; the course is asked with the person\'s own token', async () => {
      _resetAuthCache();
      const t = jwt();
      const r = await call(env, bearer(t));
      assert.equal(r.status, 200); assert.equal(r.body.source, 'calendar'); assert.equal(r.body.access, 'google');
      assert.match(r.cc, /no-store/);
      assert.equal(lastProfileReq.headers.Authorization, 'Bearer ' + t);
      assert.equal(lastProfileReq.headers['Content-Profile'], 'campus');
      assert.equal(lastProfileReq.headers.apikey, 'sb_publishable_test');
      assert.equal(lastProfileReq.method, 'POST'); assert.deepEqual(lastProfileReq.body, { p_course: 'apollo' });
    });
    await test('course staff see the schedule too', async () => {
      const r = await call(env, bearer(jwt({ sub: 'u-staff' })));
      assert.equal(r.status, 200); assert.equal(r.body.source, 'calendar');
    });
    await test('registered to the campus but not in the course -> 403 not_member (registration is open to anyone)', async () => {
      const r = await call(env, bearer(jwt({ sub: 'u-campus', email: 'visitor@example.com' })));
      assert.equal(r.status, 403); assert.equal(r.body.need, 'google'); assert.equal(r.body.reason, 'not_member');
      assert.equal(r.body.email, 'visitor@example.com'); assert.ok(!r.body.events);
    });
    await test('the answer is kept for a minute: polling does not hit the sign-in service every time', async () => {
      _resetAuthCache();
      const t = jwt(), before = profileHits;
      await call(env, bearer(t)); await call(env, bearer(t)); await call(env, bearer(t));
      assert.equal(profileHits - before, 1);
    });
    await test('signed in, registration not finished -> 403 not_registered, with the email to show', async () => {
      const r = await call(env, bearer(jwt({ sub: 'u-pending', email: 'stranger@example.com' })));
      assert.equal(r.status, 403); assert.equal(r.body.need, 'google'); assert.equal(r.body.reason, 'not_registered');
      assert.equal(r.body.email, 'stranger@example.com'); assert.ok(!r.body.events);
    });
    await test('no profile at all counts as not registered', async () => {
      const r = await call(env, bearer(jwt({ sub: 'u-nobody' })));
      assert.equal(r.status, 403); assert.equal(r.body.reason, 'not_registered');
    });
    await test('blocked account -> 403 blocked', async () => {
      const r = await call(env, bearer(jwt({ sub: 'u-blocked' })));
      assert.equal(r.status, 403); assert.equal(r.body.reason, 'blocked');
    });
    await test('expired token -> 401 expired', async () => {
      const r = await call(env, bearer(jwt({ exp: now() - 5 })));
      assert.equal(r.status, 401); assert.equal(r.body.reason, 'expired');
    });
    await test('forged tokens are refused: other key, alg none, wrong issuer, wrong audience, junk', async () => {
      const forged = [
        jwt({}, { key: other.privateKey }),
        jwt({}, { alg: 'none' }),
        jwt({}, { alg: 'HS256' }),
        jwt({ iss: 'https://evil.supabase.co/auth/v1' }),
        jwt({ aud: 'something-else' }),
        jwt({ role: 'anon' }),
        jwt({}, { kid: 'unknown' }),
        'not.a.token', 'abc',
      ];
      for (const t of forged) {
        const r = await call(env, bearer(t));
        assert.equal(r.status, 401, t.slice(0, 40)); assert.equal(r.body.reason === 'bad_token' || r.body.reason === 'signin', true);
        assert.ok(!r.body.events);
      }
      const tampered = jwt().split('.'); tampered[1] = b64({ iss: SB + '/auth/v1', aud: 'authenticated', role: 'authenticated', sub: 'u-active', exp: now() + 3600, email: 'x@y' });
      assert.equal((await call(env, bearer(tampered.join('.')))).status, 401);
    });
    await test('a course code does not open google mode', async () => {
      const r = await call({ ...env, APOLLO_SCHEDULE_ACCESS: 'google', APOLLO_SCHEDULE_CODE: 'abc' }, { 'x-course-code': 'abc' });
      assert.equal(r.status, 401); assert.equal(r.body.need, 'google');
    });
    await test('schema not exposed yet -> 503 backend_schema_hidden (a setup step, not a person problem)', async () => {
      _resetAuthCache(); hideSchema = true;
      const r = await call(env, bearer(jwt()));
      hideSchema = false;
      assert.equal(r.status, 503); assert.equal(r.body.error, 'backend_schema_hidden');
    });
    await test('database function not deployed yet -> 503, the schedule stays closed', async () => {
      _resetAuthCache(); noFunction = true;
      const r = await call(env, bearer(jwt()));
      noFunction = false;
      assert.equal(r.status, 503); assert.equal(r.body.error, 'backend_schema_hidden'); assert.ok(!r.body.events);
    });
    /* ---- the staff layer: a second calendar that only the course staff receive ---- */
    const STAFF_URL = FEED_URL.replace('/basic.ics', '/staff.ics');
    const env2 = { ...env, APOLLO_CALENDAR_ICS: FEED_URL + '?layers', APOLLO_CALENDAR_STAFF_ICS: STAFF_URL };
    const staffTitles = ['ישיבת סגל בוקר', 'סיכום יום של הסגל'];
    await test('who gets the staff layer: admin, senior commander, personal commander; nobody else', () => {
      assert.deepEqual(['admin', 'lead', 'commander', 'lecturer', 'trainee', '', null, undefined, 'ADMIN'].map(seesStaffLayer), [true, true, true, false, false, false, false, false, false]);
    });
    await test('a commander gets both calendars in one list, staff events marked and in time order', async () => {
      _resetAuthCache();
      const r = await call(env2, bearer(jwt({ sub: 'u-staff' })));
      assert.equal(r.status, 200); assert.equal(r.body.staffLayer, 'on');
      const st = r.body.events.filter(e => e.staff);
      assert.deepEqual(st.map(e => e.title), staffTitles);
      assert.ok(st.every(e => e.key.startsWith('staff:')));
      assert.ok(r.body.events.filter(e => !e.staff).length >= 8 && r.body.events.every(e => e.staff === true || e.staff === undefined));
      const starts = r.body.events.filter(e => !e.allDay).map(e => Date.parse(e.start));
      assert.deepEqual(starts, starts.slice().sort((a, b) => a - b));
      assert.match(r.cc, /no-store/);
    });
    await test('the same UID in both calendars stays two events', async () => {
      const r = await call(env2, bearer(jwt({ sub: 'u-staff' })));
      const both = r.body.events.filter(e => e.key === 'html@google.com' || e.key === 'staff:html@google.com');
      assert.deepEqual(both.map(e => e.title).sort(), ['מבחן', 'סיכום יום של הסגל'].sort());
    });
    await test('an admin and a senior commander get the staff layer too', async () => {
      for (const sub of ['u-admin', 'u-lead']) {
        const r = await call(env2, bearer(jwt({ sub })));
        assert.equal(r.body.staffLayer, 'on', sub); assert.equal(r.body.events.filter(e => e.staff).length, 2, sub);
      }
    });
    await test('a trainee never receives a staff event, and the answer does not say a staff calendar exists', async () => {
      const r = await call(env2, bearer(jwt({ sub: 'u-active' })));
      assert.equal(r.status, 200);
      const raw = JSON.stringify(r.body);
      for (const t of staffTitles) assert.ok(!raw.includes(t), t);
      assert.ok(!/staff/i.test(raw), 'no staff key, flag or state');
      assert.ok(!raw.includes('חדר סגל') && !raw.includes('הערכת חניכים'));
    });
    await test('a lecturer sees the trainees\' schedule only', async () => {
      const r = await call(env2, bearer(jwt({ sub: 'u-lecturer' })));
      assert.equal(r.status, 200); assert.ok(!/staff/i.test(JSON.stringify(r.body)));
    });
    await test('the two views have different versions, so a shared device never mistakes one for the other', async () => {
      const a = await call(env2, bearer(jwt({ sub: 'u-active' }))), b = await call(env2, bearer(jwt({ sub: 'u-staff' })));
      assert.notEqual(a.body.version, b.body.version);
    });
    await test('staff calendar unreachable: the trainees\' schedule is still served, marked for the staff', async () => {
      const r = await call({ ...env2, APOLLO_CALENDAR_STAFF_ICS: FEED_URL.replace('/basic.ics', '/missing.ics') }, bearer(jwt({ sub: 'u-staff' })));
      assert.equal(r.status, 200); assert.equal(r.body.staffLayer, 'error');
      assert.ok(r.body.events.length >= 8 && !r.body.events.some(e => e.staff));
    });
    await test('no staff calendar yet: staff are told so, trainees are told nothing', async () => {
      const r = await call(env, bearer(jwt({ sub: 'u-staff' })));
      assert.equal(r.body.staffLayer, 'unset');
      assert.ok(!('staffLayer' in (await call(env, bearer(jwt({ sub: 'u-active' })))).body));
    });
    await test('code and public modes identify nobody, so the staff layer is never sent', async () => {
      const c = await call({ ...env2, APOLLO_SCHEDULE_ACCESS: 'code', APOLLO_SCHEDULE_CODE: 'abc' }, { 'x-course-code': 'abc', ...bearer(jwt({ sub: 'u-admin' })) });
      const p = await call({ ...env2, APOLLO_SCHEDULE_ACCESS: 'public' }, bearer(jwt({ sub: 'u-admin' })));
      for (const r of [c, p]) { assert.equal(r.status, 200); assert.ok(!/staff/i.test(JSON.stringify(r.body))); }
    });
    await test('?sample=1 still answers without signing in', async () => {
      const r = await call(env, {}, '?sample=1');
      assert.equal(r.status, 200); assert.equal(r.body.source, 'sample'); assert.equal(r.body.access, 'google');
    });
  } finally { globalThis.fetch = realFetch; }
}

feedServer.close();
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
