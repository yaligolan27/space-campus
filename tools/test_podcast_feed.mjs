// בדיקות לפיד הציבורי של פודקאסט הקורס (supabase/functions/podcast-feed/feed.ts), בלי רשת ובלי מפתח.
// הרצה: node tools/test_podcast_feed.mjs   (Node 22.18 ומעלה מריץ TypeScript ישירות)
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import * as F from '../supabase/functions/podcast-feed/feed.ts';

let n = 0;
const ok = async (what, fn) => { await fn(); n++; console.log('ok:', what); };
const BASE = 'https://example.supabase.co/functions/v1/podcast-feed';
const units = [
  { unit_id: 'apollo-01', number: 1, title: 'מכניקה מסלולית: כוחות, כבידה ותנועה במסלול' },
  { unit_id: 'apollo-10', number: 10, title: 'מכ"ם ו-SAR' },
  { unit_id: 'apollo-02', number: 2, title: 'גאומטריית מסלולים & <קפלר>' },
];
const rows = [
  { chapter_id: 'apollo-10', data: { path: 'apollo/apollo-10/podcast-20261222090000.m4a', bytes: 31000000, seconds: 1500, topics: [{ t: 300, n: 'פולסים' }, { t: 0, n: 'פתיחה' }] } },
  { chapter_id: 'apollo-01', data: { path: 'apollo/apollo-01/podcast-20261221104900.m4a', bytes: 28000000, seconds: 1320, topics: [{ t: 0, n: 'פתיחה' }, { t: 95, n: 'כוחות וחוקי ניוטון' }, { t: 'x', n: 'שבור' }, { t: 60, n: '' }] } },
  { chapter_id: 'apollo-02', data: { url: 'https://elsewhere.example/a.mp3' } },                         // a link elsewhere: not ours to publish
  { chapter_id: 'apollo-03', data: { path: 'apollo/apollo-03/podcast-20261221110000.m4a' } },            // no such unit
  { chapter_id: 'apollo-02', data: { path: 'spaceeng/hn01/podcast-20261221110000.m4a' } },              // a path of another course
  { chapter_id: 'apollo-02', data: { path: 'apollo/apollo-02/podcast-20261221110000.exe' } },           // not a sound
];

await ok('כתובות: הפיד, קובץ של פרק, ושום דבר אחר', () => {
  assert.deepEqual(F.route('/podcast-feed/apollo/feed.xml'), { course: 'apollo', kind: 'feed' });
  assert.deepEqual(F.route('/apollo/feed.xml'), { course: 'apollo', kind: 'feed' });
  assert.deepEqual(F.route('/functions/v1/podcast-feed/apollo/apollo-01.m4a'), { course: 'apollo', kind: 'file', chapter: 'apollo-01', ext: 'm4a' });
  for (const bad of ['/podcast-feed/spaceeng/feed.xml', '/podcast-feed/apollo/hn01.m4a', '/podcast-feed/apollo/apollo-01.exe', '/podcast-feed/apollo/../x/feed.xml',
    '/podcast-feed/apollo', '/podcast-feed/apollo/feed.xml/x', '/podcast-feed/Apollo/feed.xml', '/podcast-feed/apollo/apollo-01'])
    assert.equal(F.route(bad), null, bad);
});

await ok('פרקים: רק קבצים מהמאגר של הקורס, לפי סדר הקורס, עם נושאים ממוינים ותאריך ההעלאה', () => {
  const e = F.episodes('apollo', rows, units);
  assert.deepEqual(e.map((x) => x.chapter), ['apollo-01', 'apollo-10']);
  assert.deepEqual(e[0].topics, [{ t: 0, n: 'פתיחה' }, { t: 95, n: 'כוחות וחוקי ניוטון' }]);
  assert.deepEqual(e[1].topics.map((t) => t.t), [0, 300]);
  assert.equal(e[0].date.toISOString(), '2026-12-21T10:49:00.000Z');
  assert.equal(e[0].type, 'audio/mp4');
  assert.equal(F.episodeTitle(e[0]), 'פרק 1 · מכניקה מסלולית: כוחות, כבידה ותנועה במסלול');
  assert.equal(F.uploadedAt('apollo/apollo-01/podcast.m4a', '2026-12-23T08:00:00Z').toISOString(), '2026-12-23T08:00:00.000Z');
});

function wellFormed(xml) {        // the XML parser of Python reads it whole, or throws
  return execFileSync('python3', ['-I', '-c', 'import sys,xml.etree.ElementTree as E; r=E.fromstring(sys.stdin.buffer.read()); print(len(r.findall("channel/item")))'], { input: xml }).toString().trim();
}

await ok('הפיד: XML תקין, פרקים, קישורים לקבצים, ובלי כתובת מייל כשאין סוד', () => {
  const x = F.feedXml('apollo', F.SHOWS.apollo, F.episodes('apollo', rows, units), BASE);
  assert.equal(wellFormed(x), '2');
  assert.match(x, /<enclosure url="https:\/\/example\.supabase\.co\/functions\/v1\/podcast-feed\/apollo\/apollo-01\.m4a" length="28000000" type="audio\/mp4"\/>/);
  assert.match(x, /<atom:link href="https:\/\/example\.supabase\.co\/functions\/v1\/podcast-feed\/apollo\/feed\.xml" rel="self"/);
  assert.match(x, /<title>פרק 10 · מכ&quot;ם ו-SAR<\/title>/);
  assert.match(x, /1:35 כוחות וחוקי ניוטון/);
  assert.match(x, /<itunes:duration>1320<\/itunes:duration>/);
  assert.match(x, /<language>he<\/language>/);
  assert.match(x, /<itunes:image href="https:\/\/space-campus\.vercel\.app\/assets\/img\/podcast-apollo\.jpg"\/>/);
  assert.match(x, /<pubDate>Mon, 21 Dec 2026 10:49:00 GMT<\/pubDate>/);
  assert.doesNotMatch(x, /itunes:owner|itunes:email|@/);
  assert.ok(x.indexOf('apollo-10.m4a') < x.indexOf('apollo-01.m4a'), 'the newest chapter first');
});

await ok('הפיד: כתובת הבעלים רק כשהיא כתובת מייל תקינה', () => {
  const eps = F.episodes('apollo', rows, units);
  assert.match(F.feedXml('apollo', F.SHOWS.apollo, eps, BASE, 'owner@example.com'), /<itunes:owner><itunes:name>קמפוס חלל<\/itunes:name><itunes:email>owner@example\.com<\/itunes:email><\/itunes:owner>/);
  for (const bad of ['', 'nope', 'a@b', 'x"@y.com', '<a@b.co>']) assert.doesNotMatch(F.feedXml('apollo', F.SHOWS.apollo, eps, BASE, bad), /itunes:owner/, bad);
});

await ok('הפיד: טקסט עם ]]> ותווים מיוחדים לא שובר אותו', () => {
  const show = { ...F.SHOWS.apollo, description: 'a ]]> b & <c>' };
  const u = [{ unit_id: 'apollo-01', number: 1, title: 'x ]]> & <y>' }];
  const r = [{ chapter_id: 'apollo-01', data: { path: 'apollo/apollo-01/podcast-20261221104900.m4a', topics: [{ t: 0, n: ']]> & <z>' }] } }];
  assert.equal(wellFormed(F.feedXml('apollo', show, F.episodes('apollo', r, u), BASE)), '1');
});

await ok('הפיד בלי פרקים עדיין תקין (לפני ההעלאה הראשונה)', () => { assert.equal(wellFormed(F.feedXml('apollo', F.SHOWS.apollo, [], BASE)), '0'); });

const deps = (over = {}) => ({ base: BASE, rows: async () => rows, units: async () => units, sign: async (p) => 'https://example.supabase.co/storage/v1/object/sign/course-media/' + p + '?token=t', ...over });
const call = (path, method = 'GET', d = deps()) => F.handle(new Request('https://example.supabase.co' + path, { method }), d);

await ok('שירות: הפיד', async () => {
  const r = await call('/podcast-feed/apollo/feed.xml');
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('content-type'), 'application/rss+xml; charset=utf-8');
  assert.match(await r.text(), /<rss version="2.0"/);
  const h = await call('/podcast-feed/apollo/feed.xml', 'HEAD');
  assert.equal(h.status, 200); assert.equal(await h.text(), '');
});

await ok('שירות: קובץ של פרק מפנה לקישור חתום', async () => {
  const r = await call('/podcast-feed/apollo/apollo-01.m4a');
  assert.equal(r.status, 302);
  assert.equal(r.headers.get('location'), 'https://example.supabase.co/storage/v1/object/sign/course-media/apollo/apollo-01/podcast-20261221104900.m4a?token=t');
  assert.equal((await call('/podcast-feed/apollo/apollo-01.mp3')).status, 404, 'another extension');
  assert.equal((await call('/podcast-feed/apollo/apollo-02.m4a')).status, 404, 'a chapter whose podcast is a link elsewhere');
  assert.equal((await call('/podcast-feed/apollo/apollo-01.m4a', 'GET', deps({ sign: async () => '' }))).status, 404, 'a file missing from the store');
});

await ok('שירות: שיטות וכתובות אחרות', async () => {
  assert.equal((await call('/podcast-feed/apollo/feed.xml', 'POST')).status, 405);
  assert.equal((await call('/podcast-feed/apollo/feed.xml', 'OPTIONS')).status, 204);
  assert.equal((await call('/podcast-feed/spaceeng/feed.xml')).status, 404);
  assert.equal((await call('/podcast-feed/')).status, 404);
});

console.log(`\n${n} בדיקות עברו`);
