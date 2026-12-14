// בדיקות לבדיקת הכניסה של שירות ריקי (supabase/functions/riki/auth.ts), בלי רשת.
// הרצה: node tools/test_riki_auth.mjs   (Node 22.18 ומעלה מריץ TypeScript ישירות)
// המפתחות נוצרים כאן, בזמן הבדיקה. שום מפתח אמיתי לא נמצא בקובץ.
import assert from 'node:assert/strict';
import * as A from '../supabase/functions/riki/auth.ts';

let n = 0;
const ok = async (what, fn) => { await fn(); n++; console.log('ok:', what); };
const b64u = (x) => Buffer.from(x).toString('base64url');
const ISS = 'https://project.example/auth/v1';
const NOW = 1_800_000_000;
const SUB = 'B0000000-0000-4000-8000-00000000000a';

async function pair(alg, kid) {
  const params = alg === 'ES256' ? { name: 'ECDSA', namedCurve: 'P-256' }
    : { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' };
  const kp = await crypto.subtle.generateKey(params, true, ['sign', 'verify']);
  const jwk = await crypto.subtle.exportKey('jwk', kp.publicKey);
  // כמו שהפרויקט מפרסם: alg, use, key_ops, kid
  return { priv: kp.privateKey, jwk: { ...jwk, alg, kid, use: 'sig', key_ops: ['verify'], ext: true } };
}
async function sign(priv, header, claims) {
  const head = b64u(JSON.stringify(header)), body = b64u(JSON.stringify(claims));
  const alg = header.alg === 'RS256' ? { name: 'RSASSA-PKCS1-v1_5' } : { name: 'ECDSA', hash: 'SHA-256' };
  const sig = await crypto.subtle.sign(alg, priv, new TextEncoder().encode(head + '.' + body));
  return head + '.' + body + '.' + b64u(new Uint8Array(sig));
}
const good = (over = {}) => ({ iss: ISS, aud: 'authenticated', role: 'authenticated', sub: SUB, email: 'a@example.com', exp: NOW + 600, iat: NOW - 10, ...over });
async function code(p) { try { await p; } catch (e) { assert.ok(e instanceof A.AuthFail, String(e)); return e.code + (e.message !== e.code ? ':' + e.message : ''); } return 'accepted'; }

const ec = await pair('ES256', 'k-ec'), ec2 = await pair('ES256', 'k-ec2'), rsa = await pair('RS256', 'k-rsa');
const keys = await A.importKeys({ keys: [ec.jwk, rsa.jwk, { kid: 'k-oct', kty: 'oct', k: 'c2VjcmV0', alg: 'HS256' }, { kty: 'EC' }, null, { kid: 'k-bad', kty: 'EC', crv: 'P-256', x: 'AA', y: 'AA' }] });

await ok('מפתחות: ES256 ו-RS256 נטענים, סוד משותף ומפתחות פגומים מדולגים', async () => {
  assert.deepEqual([...keys.keys()].sort(), ['k-ec', 'k-rsa']);
  assert.equal((await A.importKeys(null)).size, 0);
  assert.equal((await A.importKeys({ keys: 'x' })).size, 0);
});
await ok('אסימון תקין (ES256): מזהה, תוקף ומייל', async () => {
  const c = await A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec', typ: 'JWT' }, good()), keys, ISS, NOW);
  assert.deepEqual(c, { sub: SUB.toLowerCase(), exp: NOW + 600, email: 'a@example.com' });
});
await ok('אסימון תקין (RS256), וקהל כרשימה', async () => {
  const c = await A.verifyJwt(await sign(rsa.priv, { alg: 'RS256', kid: 'k-rsa' }, good({ aud: ['x', 'authenticated'] })), keys, ISS, NOW);
  assert.equal(c.sub, SUB.toLowerCase());
});
await ok('חתימה של מפתח אחר נדחית', async () => {
  assert.equal(await code(A.verifyJwt(await sign(ec2.priv, { alg: 'ES256', kid: 'k-ec' }, good()), keys, ISS, NOW)), 'sign_in:signature');
});
await ok('תוכן ששונה אחרי החתימה נדחה', async () => {
  const t = (await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good())).split('.');
  t[1] = b64u(JSON.stringify(good({ sub: 'b0000000-0000-4000-8000-0000000000ff' })));
  assert.equal(await code(A.verifyJwt(t.join('.'), keys, ISS, NOW)), 'sign_in:signature');
});
await ok('alg none, HS256 ומפתח לא מוכר נדחים', async () => {
  const body = b64u(JSON.stringify(good()));
  assert.equal(await code(A.verifyJwt(b64u('{"alg":"none","kid":"k-ec"}') + '.' + body + '.', keys, ISS, NOW)), 'sign_in:alg');
  assert.equal(await code(A.verifyJwt(b64u('{"alg":"HS256","kid":"k-oct"}') + '.' + body + '.' + b64u('x'.repeat(32)), keys, ISS, NOW)), 'sign_in:alg');
  assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-nope' }, good()), keys, ISS, NOW)), 'sign_in:key');
  assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256' }, good()), keys, ISS, NOW)), 'sign_in:alg');
});
await ok('אלגוריתם שלא מתאים לסוג המפתח נדחה', async () => {
  assert.equal(await code(A.verifyJwt(await sign(rsa.priv, { alg: 'RS256', kid: 'k-ec' }, good()), keys, ISS, NOW)), 'sign_in:key');
  assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-rsa' }, good()), keys, ISS, NOW)), 'sign_in:key');
});
await ok('אסימון של פרויקט אחר נדחה', async () => {
  assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good({ iss: 'https://other.example/auth/v1' })), keys, ISS, NOW)), 'sign_in:issuer');
  assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good()), keys, '', NOW)), 'sign_in:issuer');
});
await ok('אורח (anon), service_role ומשתמש אנונימי נדחים', async () => {
  for (const over of [{ role: 'anon', aud: 'anon' }, { role: 'anon' }, { role: 'service_role' }, { aud: 'other' }])
    assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good(over)), keys, ISS, NOW)), 'sign_in:role');
  assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good({ is_anonymous: true })), keys, ISS, NOW)), 'sign_in:anonymous');
});
await ok('בלי מזהה משתמש תקין: נדחה', async () => {
  for (const sub of [undefined, '', 'admin', 42, '1 or 1=1'])
    assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good({ sub })), keys, ISS, NOW)), 'sign_in:sub');
});
await ok('אסימון שפג תוקפו: expired. בלי תוקף: נדחה', async () => {
  assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good({ exp: NOW })), keys, ISS, NOW)), 'expired');
  assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good({ exp: NOW - 5 })), keys, ISS, NOW)), 'expired');
  assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good({ exp: undefined })), keys, ISS, NOW)), 'sign_in:exp');
  assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good({ exp: String(NOW + 600) })), keys, ISS, NOW)), 'sign_in:exp');
  assert.equal(await code(A.verifyJwt(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good({ nbf: NOW + 3600 })), keys, ISS, NOW)), 'sign_in:nbf');
});
await ok('זבל במקום אסימון נדחה בלי לקרוס', async () => {
  for (const t of ['', 'abc', 'a.b', 'a.b.c.d', '....', 'sb_publishable_P1YsJIn9BmSV8Zi4d2Zv5w', 'é.é.é', b64u('[]') + '.' + b64u('{}') + '.x', b64u('{"alg":"ES256","kid":"k-ec"}') + '.' + b64u('"x"') + '.x'])
    assert.match(await code(A.verifyJwt(t, keys, ISS, NOW)), /^sign_in/, JSON.stringify(t));
  assert.equal(await code(A.verifyJwt('a.' + 'b'.repeat(9000) + '.c', keys, ISS, NOW)), 'sign_in:shape');
  assert.equal(await code(A.verifyJwt(b64u('{"alg":"ES256","kid":"k-ec"}') + '.' + b64u(JSON.stringify(good())) + '.' + b64u('short'), keys, ISS, NOW)), 'sign_in:signature');
});
await ok('הכותרת Authorization: רק Bearer עם אסימון אחד', async () => {
  assert.equal(A.bearer('Bearer abc.def.ghi'), 'abc.def.ghi');
  assert.equal(A.bearer('  bearer   abc  '), 'abc');
  for (const h of [null, '', 'abc', 'Basic abc', 'Bearer', 'Bearer a b']) assert.equal(A.bearer(h), '', String(h));
});
await ok('kid מתוך הכותרת, בלי לסמוך עליה', async () => {
  assert.equal(A.tokenKid(await sign(ec.priv, { alg: 'ES256', kid: 'k-ec' }, good())), 'k-ec');
  assert.equal(A.tokenKid(b64u('{"alg":"ES256"}') + '.e30.x'), '');
  assert.equal(await code((async () => A.tokenKid('nope'))()), 'sign_in:shape');
});
await ok('מי מורשה: חשבון פעיל כן, ממתין / חסום / לא קיים לא', async () => {
  assert.equal(A.accessProblem({ status: 'active', member: false }, 'active'), '');
  assert.equal(A.accessProblem({ status: 'active', member: true }, 'active'), '');
  assert.equal(A.accessProblem({ status: 'pending', member: false }, 'active'), 'register');
  assert.equal(A.accessProblem({ status: 'none', member: false }, 'active'), 'register');
  assert.equal(A.accessProblem({ status: 'blocked', member: false }, 'active'), 'blocked');
  for (const a of [null, undefined, {}, { status: 7 }, { member: true }]) assert.equal(A.accessProblem(a, 'active'), 'register');
});
await ok('מצב member: רק מי ששייך לקורס', async () => {
  assert.equal(A.accessProblem({ status: 'active', member: true }, 'member'), '');
  assert.equal(A.accessProblem({ status: 'active', member: false }, 'member'), 'not_member');
  assert.equal(A.accessProblem({ status: 'active', member: 'true' }, 'member'), 'not_member');
  assert.equal(A.accessProblem({ status: 'blocked', member: true }, 'member'), 'blocked');
  assert.equal(A.accessProblem({ status: 'pending', member: true }, 'member'), 'register');
});

console.log('\nALL ' + n + ' RIKI AUTH TESTS PASSED');
