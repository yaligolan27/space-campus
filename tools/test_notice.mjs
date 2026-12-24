// בדיקות להתראה היומית: ההצפנה והחתימה של השירות (supabase/functions/notice/logic.ts), המילים, והקובץ שמציג אותה (campus/assets/notice-worker.js).
//   node tools/test_notice.mjs        (Node 22.6 ומעלה: הטיפוסים נמחקים בטעינה)
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import vm from 'node:vm';
const read = (f) => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const L = await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(read('supabase/functions/notice/logic.ts'), { mode: 'transform' })));
let n = 0;
const ok = (c, what) => { assert.ok(c, what); n++; };
const same = (a, b, what) => { assert.deepEqual(a, b, what); n++; };
const raw = (s) => Buffer.from(s, 'base64url');

/* ---- 1. the worked example of the standard (RFC 8291, section 5 and appendix A): the same bytes ---- */
const RFC = { text: 'When I grow up, I want to be a watermelon', salt: 'DGv6ra1nlYgDCS1FRnbzlw', auth: 'BTBZMqHH6r4Tts7J_aSIgg',
  ua: 'BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4',
  keys: { public: 'BP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A8', private: 'yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw' },
  out: 'DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN' };
same(L.b64(await L.encrypt(RFC.text, RFC.ua, RFC.auth, { keys: RFC.keys, salt: RFC.salt })), RFC.out, 'the example of RFC 8291');

/* ---- 2. a device of ours opens what was sent to it (written apart from the service, with the functions of Node) ---- */
const phone = crypto.createECDH('prime256v1'); phone.generateKeys();
const secret = crypto.randomBytes(16), p256dh = phone.getPublicKey().toString('base64url'), auth = secret.toString('base64url');
function opened(body, key = phone, auth = secret) {
  body = Buffer.from(body);
  const salt = body.subarray(0, 16), len = body[20], from = body.subarray(21, 21 + len), text = body.subarray(21 + len);
  assert.equal(body.readUInt32BE(16), 4096); assert.equal(len, 65);
  const hkdf = (ikm, s, info, size) => Buffer.from(crypto.hkdfSync('sha256', ikm, s, info, size));
  const ikm = hkdf(key.computeSecret(from), auth, Buffer.concat([Buffer.from('WebPush: info\0'), key.getPublicKey(), from]), 32);
  const d = crypto.createDecipheriv('aes-128-gcm', hkdf(ikm, salt, Buffer.from('Content-Encoding: aes128gcm\0'), 16), hkdf(ikm, salt, Buffer.from('Content-Encoding: nonce\0'), 12));
  d.setAuthTag(text.subarray(-16));
  const out = Buffer.concat([d.update(text.subarray(0, -16)), d.final()]);
  assert.equal(out.at(-1), 2);
  return out.subarray(0, -1).toString('utf8');
}
const item = { id: 'x', endpoint: 'https://web.push.apple.com/abc', p256dh, auth, site: 'https://space-campus.vercel.app', n: 12, run: 6, sys: false };
const a = await L.encrypt(L.message(item), p256dh, auth), b = await L.encrypt(L.message(item), p256dh, auth);
same(opened(a), L.message(item), 'the device reads the message');
ok(!Buffer.from(a).equals(Buffer.from(b)), 'every message has a key and a salt of its own');
const other = crypto.createECDH('prime256v1'); other.generateKeys();
assert.throws(() => opened(a, other)); n++;
ok(a.length < 4096, 'under the 4 KB that Apple takes');

/* ---- 3. who sends: a signature that the push service can check with the public key ---- */
const keys = await L.makeKeys(), now = Date.UTC(2026, 11, 24, 18);
ok(/^[\w-]{87}$/.test(keys.public) && /^[\w-]{43}$/.test(keys.private), 'the keys in the shape the database keeps');
const [, token, k] = /^vapid t=(\S+), k=(\S+)$/.exec(await L.signature(keys, 'https://web.push.apple.com', now)) || [];
const [h, c, s] = token.split('.'), claims = JSON.parse(raw(c)), pub = raw(keys.public);
same(JSON.parse(raw(h)), { typ: 'JWT', alg: 'ES256' }, 'the head of the token');
same(claims, { aud: 'https://web.push.apple.com', exp: now / 1000 + 12 * 3600, sub: 'https://space-campus.vercel.app/' }, 'the claims: no address of a person');
const pubKey = crypto.createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: pub.subarray(1, 33).toString('base64url'), y: pub.subarray(33).toString('base64url') }, format: 'jwk' });
ok(k === keys.public && crypto.verify('sha256', Buffer.from(h + '.' + c), { key: pubKey, dsaEncoding: 'ieee-p1363' }, raw(s)), 'the signature');

/* ---- 4. the words ---- */
const says = (x) => { const w = L.words({ ...item, ...x }); return w.title + ' | ' + w.body; };
same([says({}), says({ run: 2, n: 1 }), says({ run: 1, n: 20 }), says({ run: 0, n: 1 }), says({ sys: true, n: 0, run: 0 }), says({ try: true })], [
  'הרצף של 6 ימים נגמר בחצות | 12 שאלות שומרות עליו, בערך 6 דקות.', 'הרצף של יומיים נגמר בחצות | שאלה אחת שומרת עליו, בערך דקה.',
  'התרגול של היום מחכה | 20 שאלות, בערך 10 דקות.', 'התרגול של היום מחכה | שאלה אחת, בערך דקה.', 'התרגול של היום מחכה | בערך 5 דקות.',
  'כך תיראה ההתראה היומית | היא מגיעה רק כשהתרגול של היום עוד מחכה.'], 'the words of the notice');
const m = JSON.parse(L.message(item)), t = JSON.parse(L.message({ ...item, try: true })), y = JSON.parse(L.message({ ...item, sys: true, site: 'https://apollo-course-il.vercel.app' }));
ok(m.web_push === 8030 && m.notification.app_badge === '1' && m.notification.navigate === 'https://space-campus.vercel.app/?to=practice' && m.notification.tag === 'practice', 'the shape an iPhone reads by itself');
ok(!('app_badge' in t.notification) && t.notification.navigate === m.notification.navigate, 'a sample leaves no red circle behind');
ok(y.notification.navigate === 'https://apollo-course-il.vercel.app/?to=sys/practice', 'the practice of the in-person system');

/* ---- 5. the file that shows it on Android and on a computer ---- */
const CHROME = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36';
function worker(windows = [], ua = CHROME) {
  const on = {}, did = [];
  const self = { location: { href: 'https://space-campus.vercel.app/assets/notice-worker.js', origin: 'https://space-campus.vercel.app' }, addEventListener: (k, f) => { on[k] = f; },
    registration: { showNotification: async (title, o) => { did.push(['show', title, o]); } }, navigator: { userAgent: ua, setAppBadge: async (x) => { did.push(['badge', x]); } },
    clients: { matchAll: async (o) => { did.push(['ask', o.includeUncontrolled]); return windows; }, openWindow: async (u) => { did.push(['open', u]); } } };
  vm.runInNewContext(read('campus/assets/notice-worker.js'), { self, URL, Promise });
  const fire = async (k, e) => { let p; on[k]({ ...e, waitUntil: (x) => { p = x; } }); await p; return did; };
  return { on, fire };
}
const push = (text, w, ua) => worker(w, ua).fire('push', { data: { json: () => JSON.parse(text) } }).then((x) => x.filter((y) => y[0] !== 'ask'));
let d = await push(L.message(item));
ok(d[0][1] === m.notification.title && d[0][2].body === m.notification.body && d[0][2].tag === 'practice' && d[0][2].dir === 'rtl' && d[0][2].renotify && d[0][2].data.to === m.notification.navigate, 'it is shown');
same(d[0][2].badge, 'https://space-campus.vercel.app/assets/img/campus-badge-96.png', 'its small icon');
same(d[1], ['badge', 1], 'the red circle on the icon of the app');
d = await push(L.message({ ...item, try: true })); same(d.length, 1, 'a sample shows no red circle');
const front = (path, how = 'visible') => [{ url: 'https://space-campus.vercel.app' + path, visibilityState: how }];
same(await push(L.message(item), front('/maslul/#/lesson/ap01/L1')), [], 'the campus is in front of the learner: the red circle there is enough');
same((await push(L.message(item), front('/maslul/'), 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148')).length, 2, 'an iPhone takes the address away from a site that does not show what it got: there it is always shown');
same((await push(L.message(item), front('/maslul/', 'hidden'))).length, 2, 'it is open behind other windows');
same((await push(L.message(item), front('/privacy/'))).length, 2, 'a page beside the campus');
same((await push(L.message({ ...item, try: true }), front('/maslul/#/settings'))).length, 1, 'a sample is asked for in the campus, and is shown there');
d = (await worker().fire('push', { data: null })).filter((y) => y[0] !== 'ask'); ok(d.length === 1 && d[0][0] === 'show' && d[0][1], 'a message that is not ours still shows something (a browser takes the permission away otherwise)');
same(Object.keys(worker().on).sort(), ['notificationclick', 'push'], 'nothing stands between a page and the server');
const click = (w, to = m.notification.navigate) => { let shut = 0; return worker(w).fire('notificationclick', { notification: { data: { to }, close: () => shut++ } }).then((x) => { assert.equal(shut, 1); return x; }); };
same((await click([])).at(-1), ['open', m.notification.navigate], 'closed: the campus opens at the practice');
const tab = (path, focus = async () => {}) => { const w = { url: 'https://space-campus.vercel.app' + path, got: [], focus, postMessage: (x) => w.got.push(x) }; return w; };
const lesson = tab('/maslul/#/lesson/ap01/L1'), page = tab('/privacy/');
d = await click([page, lesson]);
ok(!d.some((x) => x[0] === 'open') && lesson.got.length === 1 && lesson.got[0].notice === 'practice' && !page.got.length, 'open already: it comes to the front and is told');
same((await click([tab('/maslul/', async () => { throw new Error('no'); })])).at(-1)[0], 'open', 'a window that does not come to the front');
same((await click([], 'https://evil.example/x')).at(-1), ['open', 'https://space-campus.vercel.app/'], 'only this site is opened');

/* ---- 6. the same address and the same hosts in the database, the service and the files of the site ---- */
const sql = read('supabase/migrations/20261224150000_campus_daily_notice.sql'), ref = /nnw[a-z]+/.exec(sql)[0];
ok(read('admin/config.js').includes(ref), 'the database calls the service of this project');
ok(readFileSync(new URL('../campus/assets/img/campus-badge-96.png', import.meta.url)).length > 500, 'the small icon is there');
console.log(`daily notice: all ${n} checks passed`);
