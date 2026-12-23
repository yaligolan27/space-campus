#!/usr/bin/env node
/* Checks the live voice of Riki and Gabai (server/voice-handler.mjs) without a network: a made-up sign-in service with
   real signatures and a made-up speech service.      node tools/test_voice.mjs
   What it proves: only a registered account gets a voice; words cannot break out of the request to the speech service;
   one person cannot use up the month; the key and the words never leave in an error; no key = a clear "not configured". */
import assert from 'node:assert/strict';
import { generateKeyPairSync, randomBytes, sign } from 'node:crypto';
import { handle as keyHandle } from '../server/companion-key.mjs';
import { lock } from './companion_lock.mjs';
import { handle, ssml, _reset, MAX_TEXT, PER_MINUTE, PER_DAY } from '../server/voice-handler.mjs';
import { _resetAuthCache } from '../server/supabase-auth.mjs';

let pass = 0, fail = 0;
async function test(name, fn) {
  _reset();
  try { await fn(); pass++; }
  catch (e) { fail++; console.log('  ✗ ' + name + '\n    ' + String(e && e.message).split('\n').join('\n    ')); }
}
const SB = 'https://proj.supabase.co', KEY = 'azure-secret-key';
const env = { SUPABASE_URL: SB, SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_test', AZURE_SPEECH_KEY: KEY, AZURE_SPEECH_REGION: 'westeurope' };
const pair = generateKeyPairSync('ec', { namedCurve: 'P-256' }), wrong = generateKeyPairSync('ec', { namedCurve: 'P-256' });
const jwk = { ...pair.publicKey.export({ format: 'jwk' }), kid: 'k1', alg: 'ES256', use: 'sig' };
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
function jwt(sub, key = pair.privateKey, exp = Math.floor(Date.now() / 1000) + 3600) {
  const t = b64({ alg: 'ES256', kid: 'k1', typ: 'JWT' }) + '.' + b64({ iss: SB + '/auth/v1', aud: 'authenticated', role: 'authenticated', sub, exp });
  return t + '.' + sign('sha256', Buffer.from(t), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url');
}
const STATUS = { active: 'active', other: 'active', pending: 'pending', blocked: 'blocked' };
let calls = [], answer = null;
globalThis.fetch = async (url, o = {}) => {
  const u = String(url);
  if (u.startsWith(SB + '/auth/')) return Response.json({ keys: [jwk] });
  if (u.startsWith(SB + '/rest/')) { const sub = JSON.parse(Buffer.from(o.headers.Authorization.split('.')[1], 'base64url')).sub; return Response.json({ status: STATUS[sub] || 'pending', member: false, role: null }); }
  calls.push({ u, ...o });
  return answer ? answer() : new Response(new Uint8Array(500).fill(7), { status: 200 });
};
const ask = (body, { as = 'active', token, e = env, now, method = 'POST' } = {}) => handle(new Request('https://campus.test/api/riki-voice', {
  method, headers: as || token ? { Authorization: 'Bearer ' + (token || jwt(as)) } : {}, body: method === 'POST' ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined,
}), e, now);
const HI = { who: 'riki', text: 'So it falls and misses?' };

await test('a registered account gets an mp3 in the right voice', async () => {
  calls = []; const r = await ask(HI);
  assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), 'audio/mpeg'); assert.equal((await r.arrayBuffer()).byteLength, 500);
  assert.match(r.headers.get('cache-control'), /private/);
  assert.equal(calls[0].u, 'https://westeurope.tts.speech.microsoft.com/cognitiveservices/v1');
  assert.equal(calls[0].headers['Ocp-Apim-Subscription-Key'], KEY);
  assert.match(calls[0].body, /en-US-AnaNeural/); assert.match(calls[0].body, /rate="\+0%" pitch="\+0Hz"/);
});
await test('Gabai has his own voice', () => { assert.match(ssml('gabai', 'Hm.'), /en-US-GuyNeural"><prosody rate="\+4%" pitch="\+16Hz">Hm\.</); });
await test('a mood never changes the voice', async () => { calls = []; await ask({ ...HI, face: 'sad' }); await ask({ ...HI, face: 'joy' }); assert.equal(calls.length, 1); assert.match(calls[0].body, /rate="\+0%" pitch="\+0Hz"/); });
await test('visitors, forged and old tokens, unregistered and blocked accounts get nothing', async () => {
  calls = [];
  for (const [o, s] of [[{ as: '' }, 401], [{ token: 'x.y.z' }, 401], [{ token: jwt('active', wrong.privateKey) }, 401], [{ token: jwt('active', pair.privateKey, 1000) }, 401], [{ as: 'pending' }, 403], [{ as: 'blocked' }, 403]]) assert.equal((await ask(HI, o)).status, s);
  assert.equal(calls.length, 0);
});
await test('words cannot break out of the request', async () => {
  calls = []; await ask({ who: 'riki', text: '</prosody><audio src="http://x"/> & \u0000"hi"' });
  assert.ok(!calls[0].body.includes('<audio')); assert.match(calls[0].body, /&lt;audio src=&quot;http:\/\/x&quot;\/&gt; &amp; &quot;hi&quot;/);
});
await test('bad requests are refused before the speech service', async () => {
  calls = [];
  for (const [b, s] of [['{', 400], ['null', 400], [{ who: 'nova', text: 'hi' }, 400], [{ who: 'toString', text: 'hi' }, 400], [{ who: 'riki', text: 5 }, 400], [{ who: 'riki', text: ' ... ' }, 400], [{ who: 'riki', text: 'hi \ud800' }, 400], [{ who: 'riki', text: 'a'.repeat(MAX_TEXT + 1) }, 413], ['"' + 'a'.repeat(9000) + '"', 400]]) assert.equal((await ask(b)).status, s, JSON.stringify(b).slice(0, 40));
  assert.equal((await ask(HI, { method: 'GET' })).status, 405); assert.equal(calls.length, 0);
});
await test('no key or a strange region = not configured, and nothing is sent', async () => {
  calls = [];
  for (const e of [{ ...env, AZURE_SPEECH_KEY: '' }, { ...env, AZURE_SPEECH_REGION: '' }, { ...env, AZURE_SPEECH_REGION: 'evil.example/x' }]) { const r = await ask(HI, { e }); assert.equal(r.status, 503); assert.equal((await r.json()).error, 'not_configured'); }
  assert.equal(calls.length, 0);
});
await test('the same sentence again is free', async () => { calls = []; await ask(HI); await ask(HI, { as: 'other' }); assert.equal(calls.length, 1); });
await test('a minute and a day have a limit per account, and others are not affected', async () => {
  const t0 = Date.UTC(2027, 0, 5, 8); let i = 0; const one = (now, as) => ask({ who: 'riki', text: 'number ' + i++ }, { now, as });
  for (let k = 0; k < PER_MINUTE; k++) assert.equal((await one(t0)).status, 200);
  const r = await one(t0 + 15000); assert.equal(r.status, 429); assert.equal(r.headers.get('retry-after'), '45');
  assert.equal((await one(t0, 'other')).status, 200); assert.equal((await one(t0 + 60000)).status, 200);
  let ok = PER_MINUTE + 1; for (let mm = 2; ok < PER_DAY; mm++) for (let k = 0; k < PER_MINUTE && ok < PER_DAY; k++, ok++) assert.equal((await one(t0 + mm * 60000)).status, 200);
  assert.equal((await one(t0 + 3600000)).status, 429); assert.equal((await one(t0 + 86400000)).status, 200);
});
await test('a failing speech service gives a short error without the key or the words', async () => {
  const log = []; const err = console.error; console.error = (...a) => log.push(a.join(' '));
  try {
    for (const [st, want, code] of [[401, 502, 'voice_key_refused'], [429, 429, 'busy'], [500, 502, 'voice_failed']]) {
      answer = () => new Response('details ' + KEY, { status: st }); const r = await ask({ ...HI, text: 'try ' + st }), t = await r.text();
      assert.equal(r.status, want); assert.equal(JSON.parse(t).error, code); assert.ok(!t.includes(KEY));
    }
    answer = () => { throw new Error('offline ' + KEY); }; const r = await ask(HI); assert.equal(r.status, 502); assert.ok(!(await r.text()).includes(KEY));
    answer = () => new Response('', { status: 200 }); assert.equal((await ask(HI)).status, 502);
  } finally { answer = null; console.error = err; }
  assert.ok(!log.join().includes(KEY) && !log.join().includes('falls'));
});
await test('the sign-in service is down: closed', async () => {
  _resetAuthCache(); const f = globalThis.fetch; globalThis.fetch = async () => { throw new Error('down'); };
  try { assert.equal((await ask(HI)).status, 502); } finally { globalThis.fetch = f; _resetAuthCache(); }
});
/* the key of Gabai's figure (server/companion-key.mjs) */
const SECRET = randomBytes(32).toString('base64url'), withKey = { ...env, COMPANION_KEY: SECRET };
const askKey = (as, e = withKey, method = 'GET') => keyHandle(new Request('https://campus.test/api/companion-key', { method, headers: as ? { Authorization: 'Bearer ' + (as.includes('.') ? as : jwt(as)) } : {} }), e);
await test('the key of the figure goes to a registered account only, and is never kept on the way', async () => {
  _resetAuthCache();
  const r = await askKey('active');
  assert.equal(r.status, 200); assert.equal((await r.json()).key, SECRET); assert.equal(r.headers.get('cache-control'), 'private, no-store');
  for (const [who, want] of [['', 401], ['pending', 403], ['blocked', 403], [jwt('active', wrong.privateKey), 401]]) {
    const no = await askKey(who), t = await no.text();
    assert.equal(no.status, want, who + ' ' + no.status); assert.ok(!t.includes(SECRET));
  }
  assert.equal((await askKey('active', withKey, 'POST')).status, 405);
});
await test('no key in the settings, or a broken one: a clear "not configured"', async () => {
  for (const k of [undefined, '', 'short']) assert.equal((await askKey('active', { ...env, COMPANION_KEY: k })).status, 503);
});
await test('the locked figure opens with its key, and only with it', async () => {
  const words = Buffer.from('glTF a figure'), b = lock(words, SECRET);
  const open = async (key) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, await crypto.subtle.importKey('raw', Buffer.from(key, 'base64url'), 'AES-GCM', false, ['decrypt']), b.subarray(12));
  assert.ok(!b.includes(words)); assert.deepEqual(Buffer.from(await open(SECRET)), words);
  await assert.rejects(open(randomBytes(32).toString('base64url')));
});

console.log(`${fail ? '✗' : '✓'} live voice: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
