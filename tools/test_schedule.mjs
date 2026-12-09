#!/usr/bin/env node
/* Tests for the course schedule API (server/schedule-core.mjs, server/schedule-handler.mjs). No network:
   a local HTTP server plays Google Calendar's iCal feed.   Usage: node tools/test_schedule.mjs */
import { createServer } from 'node:http';
import assert from 'node:assert/strict';
import { eventsFromIcs, eventsFromGoogleApi, sampleIcs, wallToUtc, cleanText } from '../server/schedule-core.mjs';
import { handle } from '../server/schedule-handler.mjs';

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
await test('calendar set but no code and not public: refuses (fails closed)', async () => {
  const r = await call({ APOLLO_CALENDAR_ICS: FEED_URL });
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
await test('preflight and other methods', async () => {
  const o = await handle(new Request('http://site/api/apollo-schedule', { method: 'OPTIONS' }), {});
  assert.equal(o.status, 204); assert.match(o.headers.get('access-control-allow-headers'), /x-course-code/);
  const p = await handle(new Request('http://site/api/apollo-schedule', { method: 'POST' }), {});
  assert.equal(p.status, 405);
});

feedServer.close();
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
