// בדיקה מקצה לקצה של שירות ריקי (supabase/functions/riki), כמו שהוא רץ ב-Supabase: Deno אמיתי, Postgres אמיתי (מקומי),
// ובמקום Google ו-Anthropic שני שרתים מדומים שרצים כאן. שום דבר לא יוצא מהמחשב, ושום כסף לא יוצא.
//
// מה נבדק: בלי כניסה אין שירות (וגם לא נגיעה בבסיס הנתונים), אסימונים מזויפים ופגי תוקף נדחים, חשבון שלא השלים הרשמה
// או שנחסם לא מקבל את ריקי, התקרה היומית נספרת לפי החשבון (החלפת "מזהה מכשיר" לא עוקפת אותה), מצב member,
// שיחה ושיפוט מלאים, ונפילה לכתובת הנתונים השנייה כשהראשונה לא עונה.
//
// הרצה (מול בסיס נתונים מקומי וזמני בלבד, אחרי המיגרציות. אף פעם לא מול בסיס נתונים אמיתי):
//   SUPABASE_DB_URL=postgresql://postgres:postgres@127.0.0.1:5432/campus_ci scripts/db-deploy.sh   # אחרי supabase/tests/supabase_stub.sql
//   node tools/e2e_riki_service.mjs --db postgresql://postgres:postgres@127.0.0.1:5432/campus_ci [--deno /path/to/deno]
import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const arg = (name, d = '') => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : d; };
const DB = arg('db');
const DENO = arg('deno', 'deno');
if (!DB) { console.error('חסר --db'); process.exit(2); }
if (!/@(127\.0\.0\.1|localhost)(:\d+)?\//.test(DB)) { console.error('הבדיקה רצה רק מול בסיס נתונים מקומי.'); process.exit(2); }

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DATA = readFileSync(ROOT + 'site/apollo/riki/data.json', 'utf8');
const FAKE = 8795, SVC = 8796;
const ORIGIN = 'https://space-campus.vercel.app';
const b64u = (x) => Buffer.from(x).toString('base64url');
let n = 0;
const ok = async (what, fn) => { await fn(); n++; console.log('ok:', what); };
const psql = (sql) => execFileSync('psql', [DB, '-v', 'ON_ERROR_STOP=1', '-q', '-At', '-c', sql], { encoding: 'utf8' }).trim();

// ---------------------------------------------------------------- people (made up)
const U = (k) => `e2e00000-0000-4000-8000-00000000000${k}`;
const WHO = { active: U(1), pending: U(2), blocked: U(3), trainee: U(4), other: U(5), ghost: U(9) };
function seed() {
  psql(`
    delete from auth.users where id::text like 'e2e00000-%';
    delete from campus.cohorts where id = 'e2e0c000-0000-4000-8000-000000000001';
    delete from campus_private.ai_usage where feature = 'riki';
    insert into auth.users (id, email, raw_user_meta_data)
      select ('e2e00000-0000-4000-8000-00000000000' || k)::uuid, 'e2e' || k || '@example.com', '{}'::jsonb from generate_series(1, 5) k;
    update campus.profiles set status = 'active' where id in ('${WHO.active}', '${WHO.trainee}', '${WHO.other}');
    update campus.profiles set status = 'blocked' where id = '${WHO.blocked}';
    insert into campus.cohorts (id, name, course_id) values ('e2e0c000-0000-4000-8000-000000000001', 'מחזור בדיקת השירות', 'apollo');
    insert into campus.enrollments (user_id, cohort_id, status) values ('${WHO.trainee}', 'e2e0c000-0000-4000-8000-000000000001', 'approved');`);
}
function unseed() {
  psql(`delete from auth.users where id::text like 'e2e00000-%';
        delete from campus.cohorts where id = 'e2e0c000-0000-4000-8000-000000000001';
        delete from campus_private.ai_usage where feature = 'riki';`);
}
const usageRows = () => Number(psql(`select count(*) from campus_private.ai_usage where feature = 'riki'`));
const usage = (who) => psql(`select coalesce(sum(calls), 0) || '/' || coalesce(round(sum(usd), 4), 0) from campus_private.ai_usage where feature = 'riki' and who ${who}`);

// ---------------------------------------------------------------- the stand-ins for Google sign-in keys, the site and Anthropic
const kp = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const stranger = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const jwk = { ...(await crypto.subtle.exportKey('jwk', kp.publicKey)), alg: 'ES256', kid: 'e2e-key', use: 'sig', key_ops: ['verify'], ext: true };
const ISS = `http://127.0.0.1:${FAKE}/auth/v1`;
async function token(sub, over = {}, key = kp.privateKey) {
  const now = Math.floor(Date.now() / 1000);
  const head = b64u(JSON.stringify({ alg: 'ES256', kid: 'e2e-key', typ: 'JWT' }));
  const body = b64u(JSON.stringify({ iss: ISS, aud: 'authenticated', role: 'authenticated', sub, email: 'x@example.com', exp: now + 600, iat: now, ...over }));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(head + '.' + body));
  return head + '.' + body + '.' + b64u(new Uint8Array(sig));
}

const seen = { claude: 0, data: [], dataAuth: '', lastSystem: '' };
const quizLen = JSON.parse(DATA).chapters[0].topics[0].quiz.length;
const fake = createServer((req, res) => {
  const send = (status, body, type = 'application/json') => { res.writeHead(status, { 'content-type': type }); res.end(typeof body === 'string' ? body : JSON.stringify(body)); };
  if (req.url === '/auth/v1/.well-known/jwks.json') return send(200, { keys: [jwk] });
  if (req.url === '/broken/apollo/riki/data.json') { seen.data.push('broken'); return send(200, '<html>checkpoint</html>', 'text/html'); }
  if (req.url === '/apollo/riki/data.json') {          // like the site's door (server/gate.mjs): the topic data only with a sign-in
    if (!/^Bearer \S+$/.test(req.headers.authorization || '')) { seen.data.push('closed'); return send(401, { error: 'sign_in' }); }
    seen.data.push('good'); seen.dataAuth = req.headers.authorization;
    return send(200, DATA);
  }
  if (req.method === 'POST' && req.url.startsWith('/v1/messages')) {
    let raw = '';
    req.on('data', (c) => { raw += c; });
    req.on('end', () => {
      seen.claude++;
      const p = JSON.parse(raw);
      seen.lastSystem = String(p.system || '');
      const need = (((p.output_config || {}).format || {}).schema || {}).required || [];
      const out = need.includes('en') ? { say: 'הוא נופל כל הזמן, פשוט מפספס.', en: 'It falls all the time. It just misses.', re: 'idea', face: 'smug', act: 'none' }
        : need.includes('say') ? { say: 'אבל למה הוא לא נופל למטה?', note: 'הלומד אמר שלוויין נופל סביב כדור הארץ', emotion: 'curious' }
        : need.includes('answers') ? { answers: Array(quizLen).fill('לא כתוב לי במחברת') }
        : need.includes('holes') ? { holes: [], worked: 'הסברתם בבהירות.', missing: 'חסר הסבר על מהירות.', next: 'כדאי לחזור לסעיף הראשון.' }
        : { ok: Array(quizLen).fill(false) };
      send(200, { id: 'msg_e2e', type: 'message', role: 'assistant', model: p.model, content: [{ type: 'text', text: JSON.stringify(out) }], stop_reason: 'end_turn', stop_sequence: null, usage: { input_tokens: 1000, output_tokens: 100 } });
    });
    return;
  }
  send(404, { error: 'not_found' });
});
await new Promise((r) => fake.listen(FAKE, '127.0.0.1', r));

// ---------------------------------------------------------------- the service itself, in Deno
const passed = (...names) => Object.fromEntries(names.filter((k) => process.env[k]).map((k) => [k, process.env[k]]));
let svc = null, svcLog = '';
async function start(extra = {}) {
  if (svc) { svc.kill('SIGTERM'); await new Promise((r) => svc.once('exit', r)); }
  svcLog = '';
  svc = spawn(DENO, ['run', '--allow-net', '--allow-env', '--allow-read', '--allow-sys', '--quiet', ROOT + 'supabase/functions/riki/index.ts'], {
    env: {
      // רק מה שהשירות צריך כדי לעלות. הגדרות רשת של המחשב הזה (פרוקסי, תעודות) עוברות רק אם הן באמת מוגדרות:
      // ערך ריק ב-DENO_CERT גורם ל-Deno לחפש קובץ תעודות בלי שם ולהיכשל.
      ...passed('PATH', 'HOME', 'DENO_DIR', 'HTTPS_PROXY', 'HTTP_PROXY', 'DENO_CERT', 'DENO_TLS_CA_STORE'),
      NO_COLOR: '1', NO_PROXY: '127.0.0.1,localhost',     // הכתובות המקומיות לא עוברות דרך פרוקסי
      DENO_SERVE_ADDRESS: `tcp:127.0.0.1:${SVC}`,
      SUPABASE_URL: `http://127.0.0.1:${FAKE}`, SUPABASE_DB_URL: DB,
      ANTHROPIC_API_KEY: 'sk-ant-e2e-not-a-real-key', ANTHROPIC_BASE_URL: `http://127.0.0.1:${FAKE}`,
      RIKI_DATA_URL: `http://127.0.0.1:${FAKE}/broken/{course}/riki/data.json,http://127.0.0.1:${FAKE}/{course}/riki/data.json`,
      RIKI_LIMIT_USER: '6', RIKI_LIMIT_IP: '400', RIKI_LIMIT_DAY: '1500', RIKI_MONTH_USD: '30', RIKI_SALT: 'e2e',
      RIKI_ACCESS: 'everyone',                              // most checks below talk as a registered account outside the course
      ...extra,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  svc.stdout.on('data', (d) => { svcLog += d; });
  svc.stderr.on('data', (d) => { svcLog += d; });
  for (let i = 0; i < 240; i++) {
    if (svc.exitCode != null) throw new Error('השירות נסגר בעלייה:\n' + svcLog);
    try { const r = await fetch(`http://127.0.0.1:${SVC}/`, { method: 'OPTIONS', headers: { origin: ORIGIN } }); if (r.status === 204) return; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('השירות לא עלה:\n' + svcLog);
}
async function call(body, { auth, origin = ORIGIN, raw } = {}) {
  const headers = { 'content-type': 'application/json' };
  if (origin) headers.origin = origin;
  if (auth) headers.authorization = auth;
  const r = await fetch(`http://127.0.0.1:${SVC}/`, { method: 'POST', headers, body: raw != null ? raw : JSON.stringify(body) });
  let j = null; try { j = await r.json(); } catch { /* not json */ }
  return { status: r.status, body: j || {}, cors: r.headers.get('access-control-allow-origin') };
}
const dev = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join('');
const TALK = (over = {}) => ({ action: 'talk', course: 'apollo', agent: 'gabai', message: 'למה לוויין לא נופל?', chapter: 'apollo-01', topic: 't1', screen: 'שיעור', ...over });
const STATUS = () => ({ action: 'status', course: 'apollo', device: dev() });
const TURN = (over = {}) => ({ action: 'turn', course: 'apollo', device: dev(), chapter: 'apollo-01', topic: 't1', persona: 'new', history: [], notebook: [], message: 'לוויין נשאר במסלול כי הוא נופל כל הזמן סביב כדור הארץ', ...over });
const JUDGE = () => ({ action: 'judge', course: 'apollo', device: dev(), chapter: 'apollo-01', topic: 't1', persona: 'new', notebook: ['לוויין נופל סביב כדור הארץ'],
  history: [{ who: 'riki', text: 'למה לוויין לא נופל?' }, { who: 'me', text: 'לוויין נשאר במסלול כי הוא נופל כל הזמן סביב כדור הארץ' }] });

let failed = false;
try {
  seed();
  await start();

  // ---------------- no sign-in, no service
  await ok('בלי כניסה: status, שיחה ושיפוט נדחים (401), בלי נגיעה בבסיס הנתונים וב-AI', async () => {
    for (const body of [STATUS(), TURN(), JUDGE(), TALK()]) {
      const r = await call(body);
      assert.equal(r.status, 401); assert.equal(r.body.error, 'sign_in');
    }
    assert.equal((await call(TURN(), { origin: '' })).body.error, 'sign_in', 'גם פנייה שלא מדפדפן (בלי Origin)');
    assert.equal(usageRows(), 0); assert.equal(seen.claude, 0); assert.equal(seen.data.length, 0);
  });
  await ok('בלי כניסה הבקשה נדחית לפני שגוף הבקשה נקרא', async () => {
    const r = await call(null, { raw: '{זה לא JSON' });
    assert.equal(r.status, 401); assert.equal(r.body.error, 'sign_in');
  });
  await ok('אסימונים מזויפים נדחים: מפתח זר, anon, פרויקט אחר, מפתח ה-API במקום אסימון, alg none', async () => {
    const none = b64u('{"alg":"none","kid":"e2e-key"}') + '.' + b64u(JSON.stringify({ iss: ISS, aud: 'authenticated', role: 'authenticated', sub: WHO.active, exp: 9999999999 })) + '.';
    const bad = [
      await token(WHO.active, {}, stranger.privateKey),
      await token(WHO.active, { role: 'anon' }),
      await token(WHO.active, { iss: 'https://other.supabase.co/auth/v1' }),
      await token(WHO.active, { is_anonymous: true }),
      'sb_publishable_P1YsJIn9BmSV8Zi4d2Zv5w_-0wGLP8R', none, 'null', 'undefined',
    ];
    for (const t of bad) {
      const r = await call(TURN(), { auth: 'Bearer ' + t });
      assert.equal(r.status, 401, t.slice(0, 30)); assert.equal(r.body.error, 'sign_in');
    }
    assert.equal((await call(TURN(), { auth: 'Basic ' + (await token(WHO.active)) })).status, 401);
    assert.equal(usageRows(), 0); assert.equal(seen.claude, 0);
  });
  await ok('אסימון שפג תוקפו: expired', async () => {
    const r = await call(STATUS(), { auth: 'Bearer ' + (await token(WHO.active, { exp: Math.floor(Date.now() / 1000) - 30 })) });
    assert.equal(r.status, 401); assert.equal(r.body.error, 'expired');
  });

  // ---------------- signed in, but the account may not use Riki
  await ok('חשבון שלא השלים הרשמה: status מסביר, שיחה נדחית (403 register)', async () => {
    const auth = 'Bearer ' + (await token(WHO.pending));
    assert.deepEqual((({ ready, why }) => ({ ready, why }))((await call(STATUS(), { auth })).body), { ready: false, why: 'register' });
    const r = await call(TURN(), { auth });
    assert.equal(r.status, 403); assert.equal(r.body.error, 'register');
  });
  await ok('אסימון תקין של מזהה שאין לו חשבון: register', async () => {
    const r = await call(TURN(), { auth: 'Bearer ' + (await token(WHO.ghost)) });
    assert.equal(r.status, 403); assert.equal(r.body.error, 'register');
  });
  await ok('חשבון חסום: blocked, גם בשיחה וגם בשיפוט', async () => {
    const auth = 'Bearer ' + (await token(WHO.blocked));
    assert.equal((await call(STATUS(), { auth })).body.why, 'blocked');
    for (const body of [TURN(), JUDGE(), TALK()]) { const r = await call(body, { auth }); assert.equal(r.status, 403); assert.equal(r.body.error, 'blocked'); }
    assert.equal(usageRows(), 0); assert.equal(seen.claude, 0);
  });

  // ---------------- signed in and allowed
  const A = 'Bearer ' + (await token(WHO.active));
  await ok('חשבון פעיל: ריקי מחוברת, והנתונים נקראו מהכתובת השנייה כשהראשונה החזירה דף שאינו JSON', async () => {
    const r = await call(STATUS(), { auth: A });
    assert.equal(r.status, 200); assert.equal(r.body.ready, true); assert.equal(r.body.left, 6);
    assert.equal(r.cors, ORIGIN);
    assert.deepEqual(seen.data, ['broken', 'good']);
    assert.equal(seen.dataAuth, A, 'הנתונים נקראו מהאתר עם אישור הכניסה של מי שפנה');
  });
  await ok('תור שיחה: תשובה של ריקי, יחידה אחת ירדה, העלות נרשמה לחשבון (כגיבוב) ולא למכשיר', async () => {
    const r = await call(TURN(), { auth: A });
    assert.equal(r.status, 200, JSON.stringify(r.body)); assert.equal(r.body.say, 'אבל למה הוא לא נופל למטה?'); assert.equal(r.body.left, 5);
    assert.equal(seen.claude, 1);
    assert.ok(seen.lastSystem.includes('את ריקי'), 'ההנחיה של ריקי נשלחה');
    assert.equal(usage(`like 'u:%'`), '1/0.0060');          // 1000 קלט + 100 פלט במחירון Opus 5.5
    assert.equal(usage(`like 'd:%'`), '0/0');
    assert.ok(!psql(`select string_agg(who, ',') from campus_private.ai_usage`).includes(WHO.active), 'מזהה החשבון לא נשמר גלוי');
  });
  await ok('שיפוט: דוח מלא, שלוש יחידות', async () => {
    const r = await call(JUDGE(), { auth: A });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.equal(r.body.quizTotal, quizLen); assert.equal(r.body.pass, false); assert.equal(r.body.missing, 'חסר הסבר על מהירות.');
    assert.equal((await call(STATUS(), { auth: A })).body.left, 2);
  });
  await ok('התקרה היומית היא של החשבון: מזהה מכשיר חדש בכל פנייה לא עוקף אותה', async () => {
    assert.equal((await call(TURN(), { auth: A })).body.left, 1);
    assert.equal((await call(TURN(), { auth: A })).body.left, 0);
    const before = seen.claude;
    for (let i = 0; i < 3; i++) {
      const r = await call(TURN(), { auth: 'Bearer ' + (await token(WHO.active)) });   // כניסה מחדש ומכשיר חדש
      assert.equal(r.status, 429); assert.equal(r.body.error, 'quota_device');
    }
    assert.equal(seen.claude, before, 'אחרי התקרה לא יוצאת אף קריאה ל-AI');
    const s = (await call(STATUS(), { auth: A })).body;
    assert.equal(s.ready, false); assert.equal(s.why, 'quota_device');
  });
  await ok('חשבון אחר לא מושפע מהתקרה של הראשון', async () => {
    const r = await call(TURN(), { auth: 'Bearer ' + (await token(WHO.other)) });
    assert.equal(r.status, 200); assert.equal(r.body.left, 5);
  });
  await ok('אתר זר נדחה (403) גם עם כניסה תקינה, ובקשה שגויה מקבלת 400', async () => {
    const r = await call(TURN(), { auth: 'Bearer ' + (await token(WHO.other)), origin: 'https://evil.example' });
    assert.equal(r.status, 403); assert.equal(r.body.error, 'origin'); assert.equal(r.cors, null);
    assert.equal((await call({ action: 'drop' }, { auth: 'Bearer ' + (await token(WHO.other)) })).status, 400);
    assert.equal((await call(TURN({ topic: 't99' }), { auth: 'Bearer ' + (await token(WHO.other)) })).body.error, 'unknown_topic');
  });
  await ok('שיחה קצרה עם דמות על המסך: תשובה בעברית ובאנגלית, יחידה אחת, ובלי נושא גם', async () => {
    const auth = 'Bearer ' + (await token(WHO.other)), r = await call(TALK(), { auth });
    assert.equal(r.status, 200, JSON.stringify(r.body));
    assert.deepEqual(r.body, { say: 'הוא נופל כל הזמן, פשוט מפספס.', en: 'It falls all the time. It just misses.', re: 'idea', face: 'smug', act: 'none', left: 4 });
    assert.match(seen.lastSystem, /אתה גבאי/);
    const h = await call(TALK({ agent: 'riki', chapter: '', topic: '', screen: '' }), { auth });
    assert.equal(h.status, 200); assert.match(seen.lastSystem, /את ריקי/);
    assert.equal((await call(TALK({ agent: 'x' }), { auth })).status, 400);
  });
  await ok('חסימה של חשבון סוגרת את ריקי תוך דקה (המטמון קצר)', async () => {
    psql(`update campus.profiles set status = 'blocked' where id = '${WHO.other}'`);
    await start();                                         // שירות חדש = מטמון ריק, כמו אחרי דקה
    const r = await call(TURN(), { auth: 'Bearer ' + (await token(WHO.other)) });
    assert.equal(r.status, 403); assert.equal(r.body.error, 'blocked');
    psql(`update campus.profiles set status = 'active' where id = '${WHO.other}'`);
  });

  // ---------------- locked to the course's people: the default since 2026-12-21; the old value "active" does not open it
  for (const mode of ['member', 'active', 'x']) {
  await start({ RIKI_ACCESS: mode });
  await ok('ריקי נעולה (' + mode + '): רשום שאינו בקורס נדחה (not_member), חניך מאושר מקבל את ריקי', async () => {
    const auth = 'Bearer ' + (await token(WHO.other));
    assert.equal((await call(STATUS(), { auth })).body.why, 'not_member');
    const r = await call(TURN(), { auth });
    assert.equal(r.status, 403); assert.equal(r.body.error, 'not_member');
    assert.equal((await call(TALK(), { auth })).body.error, 'not_member');
    const t = await call(TURN(), { auth: 'Bearer ' + (await token(WHO.trainee)) });
    assert.equal(t.status, 200, JSON.stringify(t.body)); assert.equal(t.body.left, 5);
  });
  psql(`delete from campus_private.ai_usage where feature = 'riki'`);
  }

  // ---------------- no key yet
  await start({ ANTHROPIC_API_KEY: '' });
  await ok('בלי מפתח Anthropic: not_configured למחוברים, ועדיין sign_in למי שלא נכנס', async () => {
    assert.equal((await call(STATUS(), { auth: 'Bearer ' + (await token(WHO.trainee)) })).body.why, 'not_configured');
    assert.equal((await call(STATUS())).body.error, 'sign_in');
  });

  console.log('\nALL ' + n + ' RIKI SERVICE TESTS PASSED');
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
