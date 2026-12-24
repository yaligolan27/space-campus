// בדיקה מקצה לקצה של השירות ששולח את ההתראה היומית (supabase/functions/notice), כמו שהוא רץ ב-Supabase: Deno אמיתי,
// Postgres אמיתי (מקומי), ובמקום Apple ו-Google שרת מדומה שרץ כאן ופותח את ההצפנה כמו מכשיר. שום דבר לא יוצא מהמחשב.
//
// מה נבדק: פנייה בלי מספר סבב לא פותחת כלום, המפתחות של הקמפוס נוצרים פעם אחת, כל מכשיר מקבל הודעה אחת שרק הוא יכול
// לקרוא, סבב נלקח פעם אחת, מכשיר שכבר לא קיים נמחק, שירות שלא ענה מקבל ניסיון אחד נוסף, והפניה לכתובת אחרת לא נענית.
// מי מקבל ומתי בודקת supabase/tests/daily_notice_test.sql; כאן הרשימה קבועה, כדי שהבדיקה תעבור בכל יום ובכל שעה.
//
// הרצה (מול בסיס נתונים מקומי וזמני בלבד, אחרי המיגרציות. אף פעם לא מול בסיס נתונים אמיתי):
//   node tools/e2e_notice_service.mjs --db postgresql://postgres:postgres@127.0.0.1:5432/campus_ci [--deno /path/to/deno]
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { createDecipheriv, createECDH, createPublicKey, hkdfSync, randomBytes, randomUUID, verify } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const arg = (name, d = '') => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : d; };
const DB = arg('db'), DENO = arg('deno', 'deno');
if (!DB) { console.error('חסר --db'); process.exit(2); }
if (!/@(127\.0\.0\.1|localhost)(:\d+)?\//.test(DB)) { console.error('הבדיקה רצה רק מול בסיס נתונים מקומי.'); process.exit(2); }

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const FAKE = 8797, SVC = 8798, PUSH = 'http://127.0.0.1:' + FAKE;
let n = 0;
const ok = async (what, fn) => { await fn(); n++; console.log('ok:', what); };
const psql = (sql) => execFileSync('psql', [DB, '-v', 'ON_ERROR_STOP=1', '-q', '-At', '-c', sql], { encoding: 'utf8' }).trim();

// ---------------------------------------------------------------- the devices: each one has its own keys, and opens what it gets
const DEVICES = ['ok', 'slow', 'gone', 'moved', 'bad'].map((name, i) => {
  const ec = createECDH('prime256v1'); ec.generateKeys();
  return { name, id: `e2e10000-0000-4000-8000-00000000000${i + 1}`, ec, secret: randomBytes(16) };
});
const device = (name) => DEVICES.find((d) => d.name === name);
function open(d, body) {                                    // RFC 8291, כמו שהדפדפן במכשיר עושה
  const hk = (ikm, salt, info, len) => Buffer.from(hkdfSync('sha256', ikm, salt, info, len));
  const salt = body.subarray(0, 16), from = body.subarray(21, 21 + body[20]), text = body.subarray(21 + body[20]);
  const ikm = hk(d.ec.computeSecret(from), d.secret, Buffer.concat([Buffer.from('WebPush: info\0'), d.ec.getPublicKey(), from]), 32);
  const x = createDecipheriv('aes-128-gcm', hk(ikm, salt, 'Content-Encoding: aes128gcm\0', 16), hk(ikm, salt, 'Content-Encoding: nonce\0', 12));
  x.setAuthTag(text.subarray(-16));
  const out = Buffer.concat([x.update(text.subarray(0, -16)), x.final()]);
  assert.equal(out.at(-1), 2, 'הסימן של הרשומה האחרונה');
  return JSON.parse(out.subarray(0, -1).toString());
}

const SITE = 'https://space-campus.vercel.app';
const KEEP = 'e2e1_notice_due';                             // הפונקציה האמיתית נשמרת בצד ומוחזרת בסוף
function seed() {
  psql(`
    delete from auth.users where id::text like 'e2e10000-%';
    delete from campus_private.notice_runs; delete from campus_private.notice_keys;
    insert into auth.users (id, email, raw_user_meta_data)
      select ('e2e10000-0000-4000-8000-00000000000' || k)::uuid, 'notice' || k || '@example.com', '{}'::jsonb from generate_series(1, 5) k;
    alter function campus_private.notice_due(timestamptz) rename to ${KEEP};
    create function campus_private.notice_due(p_now timestamptz) returns table (device uuid, n integer, run integer, sys boolean) language sql stable as
      $$ select d.id, 12, 6, false from campus_private.notice_devices d where d.sent_on is null $$;`);
  devices();
}
const devices = () => psql(`delete from campus_private.notice_devices where user_id::text like 'e2e10000-%';
  insert into campus_private.notice_devices (user_id, endpoint, p256dh, auth, site) values ` + DEVICES.map((d) =>
  `('${d.id}', '${PUSH}/send/${d.name}', '${d.ec.getPublicKey().toString('base64url')}', '${d.secret.toString('base64url')}', '${SITE}')`).join(', '));
function unseed() {
  psql(`delete from auth.users where id::text like 'e2e10000-%'; delete from campus_private.notice_runs; delete from campus_private.notice_keys;`);
  if (psql(`select to_regproc('campus_private.${KEEP}') is not null`) === 't') {
    psql(`drop function campus_private.notice_due(timestamptz); alter function campus_private.${KEEP}(timestamptz) rename to notice_due;`);
  }
}
const round = (kind = 'day') => psql(`insert into campus_private.notice_runs (kind) values ('${kind}') returning id`);
const left = () => psql(`select string_agg(split_part(endpoint, '/', 5) || ':' || fails, ' ' order by endpoint) from campus_private.notice_devices where user_id::text like 'e2e10000-%'`);

// ---------------------------------------------------------------- the stand-in for Apple's and Google's push services
let got = [], slow = 1;
const fake = createServer((req, res) => {
  const parts = [];
  req.on('data', (c) => parts.push(c));
  req.on('end', () => {
    const name = req.url.split('/').pop();
    got.push({ name, method: req.method, headers: req.headers, body: Buffer.concat(parts) });
    if (name === 'moved') { res.writeHead(302, { location: PUSH + '/elsewhere' }); return res.end(); }
    res.writeHead({ gone: 410, bad: 403 }[name] || (name === 'slow' && slow-- > 0 ? 503 : 201)); res.end('x');
  });
});
await new Promise((r) => fake.listen(FAKE, '127.0.0.1', r));

// ---------------------------------------------------------------- the service itself, in Deno
const passed = (...names) => Object.fromEntries(names.filter((k) => process.env[k]).map((k) => [k, process.env[k]]));
let svc = null, svcLog = '';
async function start() {
  svc = spawn(DENO, ['run', '--allow-net', '--allow-env', '--allow-read', '--allow-sys', '--quiet', ROOT + 'supabase/functions/notice/index.ts'], {
    env: { ...passed('PATH', 'HOME', 'DENO_DIR', 'HTTPS_PROXY', 'HTTP_PROXY', 'DENO_CERT', 'DENO_TLS_CA_STORE'), NO_COLOR: '1', NO_PROXY: '127.0.0.1,localhost',
      DENO_SERVE_ADDRESS: `tcp:127.0.0.1:${SVC}`, SUPABASE_DB_URL: DB },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  svc.stdout.on('data', (d) => { svcLog += d; });
  svc.stderr.on('data', (d) => { svcLog += d; });
  for (let i = 0; i < 240; i++) {
    if (svc.exitCode != null) throw new Error('השירות נסגר בעלייה:\n' + svcLog);
    try { if ((await fetch(`http://127.0.0.1:${SVC}/`)).status === 405) return; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('השירות לא עלה:\n' + svcLog);
}
async function call(body) {
  got = [];
  const r = await fetch(`http://127.0.0.1:${SVC}/`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) });
  return { status: r.status, body: await r.json() };
}

let failed = false;
try {
  seed();
  await start();

  await ok('בלי מספר סבב אמיתי לא קורה כלום: לא שליחה ולא מפתחות', async () => {
    assert.deepEqual(await call('{זה לא JSON'), { status: 400, body: { error: 'bad_request' } });
    for (const x of [null, [], {}, { run: 5 }, { run: "x' or 1=1" }, { run: 'a'.repeat(5000) }]) assert.equal((await call(x)).status, 400, JSON.stringify(x));
    assert.deepEqual(await call({ run: randomUUID() }), { status: 404, body: { error: 'no_run' } });
    const old = round(); psql(`update campus_private.notice_runs set at = now() - interval '11 minutes' where id = '${old}'`);
    assert.equal((await call({ run: old })).status, 404, 'סבב ישן');
    assert.equal(got.length, 0); assert.equal(psql('select count(*) from campus_private.notice_keys'), '0');
  });

  let key = '';
  await ok('הסבב הראשון יוצר את המפתחות של הקמפוס, והבא אחריו לא מחליף אותם', async () => {
    assert.deepEqual((await call({ run: psql('select campus_private.notice_start()') })).body, { ok: true, sent: 0, of: 0 });
    key = psql('select public_key from campus_private.notice_keys');
    assert.match(key, /^B[A-Za-z0-9_-]{86}$/);
    assert.equal((await call({ run: psql('select campus_private.notice_start()') })).status, 200);
    assert.equal(psql('select public_key from campus_private.notice_keys'), key);
  });

  const day = round();
  await ok('סבב של חמישה מכשירים: מי שענה, מי שענה בפעם השנייה, מי שכבר לא קיים, הפניה, וסירוב', async () => {
    assert.deepEqual(await call({ run: day }), { status: 200, body: { ok: true, sent: 2, of: 5 } });
    assert.equal(got.map((x) => x.name).sort().join(' '), 'bad gone moved moved ok slow slow', 'הפניה לא נענית (אין פנייה ל-elsewhere)');
    assert.equal(left(), 'bad:1 moved:1 ok:0 slow:0', 'מי שהשירות אמר שכבר לא קיים נמחק');
    assert.equal(psql(`select concat_ws('/', sent, gone, failed) from campus_private.notice_runs where id = '${day}'`), '2/1/2');
    assert.equal(psql(`select string_agg(x, ' ' order by x) from campus_private.notice_runs r, unnest(string_to_array(r.note, ' ')) x where r.id = '${day}'`), '0×1 403×1 410×1');
  });

  const mine = got.find((x) => x.name === 'ok');
  await ok('רק המכשיר עצמו קורא את ההודעה: הרצף, מספר השאלות, והכתובת של התרגול', async () => {
    assert.ok(!mine.body.includes('practice') && !mine.body.includes('web_push'));
    const x = open(device('ok'), mine.body);
    assert.equal(x.web_push, 8030);
    assert.equal(x.notification.title, 'הרצף של 6 ימים נגמר בחצות'); assert.match(x.notification.body, /^12 שאלות/);
    assert.equal(x.notification.navigate, SITE + '/?to=practice'); assert.equal(x.notification.app_badge, '1');
    assert.throws(() => open(device('bad'), mine.body), 'מכשיר אחר לא פותח אותה');
  });
  await ok('כותרות של הודעה קצרה ודחופה, וחתימה אחת של הקמפוס לכל השירות', async () => {
    const h = mine.headers;
    assert.deepEqual([mine.method, h['content-encoding'], h.ttl, h.urgency, h.topic], ['POST', 'aes128gcm', '14400', 'high', 'practice']);
    assert.equal(new Set(got.map((x) => x.headers.authorization)).size, 1);
    const [, jwt, k] = h.authorization.match(/^vapid t=(\S+), k=(\S+)$/), [head, body, sig] = jwt.split('.'), raw = Buffer.from(k, 'base64url');
    assert.equal(k, key);
    const pub = createPublicKey({ format: 'jwk', key: { kty: 'EC', crv: 'P-256', x: raw.subarray(1, 33).toString('base64url'), y: raw.subarray(33).toString('base64url') } });
    assert.ok(verify('sha256', Buffer.from(head + '.' + body), { key: pub, dsaEncoding: 'ieee-p1363' }, Buffer.from(sig, 'base64url')));
    const claims = JSON.parse(Buffer.from(body, 'base64url'));
    assert.equal(claims.aud, PUSH); assert.equal(claims.sub, SITE + '/');
    assert.ok(claims.exp > Date.now() / 1000 && claims.exp < Date.now() / 1000 + 86400);
  });

  await ok('אותו סבב שוב, וסבב נוסף באותו יום: אף אחד לא מקבל הודעה שנייה', async () => {
    assert.equal((await call({ run: day })).status, 404); assert.equal(got.length, 0);
    assert.deepEqual((await call({ run: round() })).body, { ok: true, sent: 0, of: 0 }); assert.equal(got.length, 0);
  });
  await ok('הודעה לדוגמה: רק למכשיר שביקש, ובלי עיגול על האייקון', async () => {
    const run = psql(`insert into campus_private.notice_runs (kind, device, user_id) select 'try', d.id, d.user_id from campus_private.notice_devices d where d.user_id = '${device('ok').id}' returning id`);
    assert.deepEqual((await call({ run })).body, { ok: true, sent: 1, of: 1 });
    const x = open(device('ok'), got[0].body).notification;
    assert.equal(x.title, 'כך תיראה ההתראה היומית'); assert.ok(!('app_badge' in x));
  });
  await ok('ביומן של השירות אין כתובות ואין אנשים, רק קודים ומספרים', async () => {
    assert.ok(!/127\.0\.0\.1|send\/|example\.com|e2e1/.test(svcLog), svcLog);
  });

  console.log('\nALL ' + n + ' NOTICE SERVICE TESTS PASSED');
} catch (e) {
  failed = true;
  console.error('\nFAILED:', e && e.stack ? e.stack : e);
  if (svcLog.trim()) console.error('\n--- יומן השירות ---\n' + svcLog.slice(-3000));
} finally {
  try { unseed(); } catch (e) { console.error('ניקוי נכשל:', String(e)); }
  if (svc) svc.kill('SIGTERM');
  fake.close();
}
process.exit(failed ? 1 : 0);
