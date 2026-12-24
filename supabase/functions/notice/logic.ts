// ההתראה היומית על התרגול: מה כתוב בה, ואיך מצפינים אותה למכשיר. בלי רשת ובלי בסיס נתונים. נבדק ב-Node: node tools/test_notice.mjs
// ההצפנה לפי RFC 8291 (aes128gcm), והחתימה שמזהה את הקמפוס אצל שירותי ההתראות לפי RFC 8292 (VAPID).
type Bytes = Uint8Array<ArrayBuffer>;
export type Keys = { public: string; private: string };
export type Item = { id: string; endpoint: string; p256dh: string; auth: string; site: string; n?: number; run?: number; sys?: boolean; try?: boolean };

const utf8 = (s: string) => new TextEncoder().encode(s) as Bytes;
export const b64 = (b: Uint8Array | ArrayBuffer) => btoa(String.fromCharCode(...new Uint8Array(b as ArrayBuffer))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
export const unb64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)) as Bytes;
function join(...parts: Uint8Array[]): Bytes {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.length; }
  return out;
}
/* the two halves of a public key (65 bytes: 4, x, y), as a browser key is imported with its private part */
const jwk = (k: Keys) => { const p = unb64(k.public); return { kty: 'EC', crv: 'P-256', x: b64(p.slice(1, 33)), y: b64(p.slice(33)), d: k.private }; };

export async function makeKeys(): Promise<Keys> {
  const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  const d = (await crypto.subtle.exportKey('jwk', pair.privateKey)).d as string;
  return { public: b64(await crypto.subtle.exportKey('raw', pair.publicKey)), private: d };
}

// מי שולח: חתימה לכל שירות (aud) לשתים-עשרה שעות. sub הוא הכתובת הציבורית של האתר, ולא כתובת מייל של אדם.
export async function signature(keys: Keys, aud: string, now = Date.now()): Promise<string> {
  const part = (o: unknown) => b64(utf8(JSON.stringify(o)));
  const body = part({ typ: 'JWT', alg: 'ES256' }) + '.' + part({ aud, exp: Math.floor(now / 1000) + 12 * 3600, sub: 'https://space-campus.vercel.app/' });
  const key = await crypto.subtle.importKey('jwk', jwk(keys), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  return 'vapid t=' + body + '.' + b64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, utf8(body))) + ', k=' + keys.public;
}

const derive = async (secret: Bytes, salt: Bytes, info: Bytes, bytes: number) => new Uint8Array(await crypto.subtle.deriveBits(
  { name: 'HKDF', hash: 'SHA-256', salt, info }, await crypto.subtle.importKey('raw', secret, 'HKDF', false, ['deriveBits']), bytes * 8));

// once: רק לבדיקה מול הדוגמה שב-RFC. בכל שליחה אמיתית המפתח והמלח חדשים.
export async function encrypt(text: string, p256dh: string, auth: string, once?: { keys: Keys; salt: string }): Promise<Bytes> {
  const ec = { name: 'ECDH', namedCurve: 'P-256' }, theirs = unb64(p256dh);
  const mine = once ? once.keys : await makeKeys(), pub = unb64(mine.public), salt = once ? unb64(once.salt) : crypto.getRandomValues(new Uint8Array(16));
  const shared = new Uint8Array(await crypto.subtle.deriveBits({ name: 'ECDH', public: await crypto.subtle.importKey('raw', theirs, ec, false, []) },
    await crypto.subtle.importKey('jwk', jwk(mine), ec, false, ['deriveBits']), 256));
  const secret = await derive(shared, unb64(auth), join(utf8('WebPush: info\0'), theirs, pub), 32);
  const key = await crypto.subtle.importKey('raw', await derive(secret, salt, utf8('Content-Encoding: aes128gcm\0'), 16), 'AES-GCM', false, ['encrypt']);
  const iv = await derive(secret, salt, utf8('Content-Encoding: nonce\0'), 12);
  const body = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, join(utf8(text), Uint8Array.of(2))));
  return join(salt, Uint8Array.of(0, 0, 16, 0, pub.length), pub, body);
}

// המילים. הרצף נזכר רק כשהוא באמת נגמר היום (בסיס הנתונים שולח 0 אחרת), וההתראה פותחת ישר את התרגול.
// הצורה (web_push: 8030) היא זו שאייפון מציג בעצמו; בשאר המכשירים מציג אותה campus/assets/notice-worker.js.
const daysWord = (n: number) => n === 2 ? 'יומיים' : n + ' ימים';
const minutes = (n: number) => n <= 1 ? 'דקה' : n + ' דקות';
export function words(x: Item): { title: string; body: string } {
  const n = x.n || 0, about = 'בערך ' + minutes(Math.max(1, Math.round(n * 0.5)));
  if (x.try) return { title: 'כך תיראה ההתראה היומית', body: 'היא מגיעה רק כשהתרגול של היום עוד מחכה.' };
  if (x.sys) return { title: 'התרגול של היום מחכה', body: 'בערך 5 דקות.' };
  if ((x.run || 0) >= 2) return { title: 'הרצף של ' + daysWord(x.run as number) + ' נגמר בחצות', body: (n === 1 ? 'שאלה אחת שומרת עליו' : n + ' שאלות שומרות עליו') + ', ' + about + '.' };
  return { title: 'התרגול של היום מחכה', body: (n === 1 ? 'שאלה אחת' : n + ' שאלות') + ', ' + about + '.' };
}
export function message(x: Item): string {
  return JSON.stringify({ web_push: 8030, notification: {
    ...words(x), lang: 'he', dir: 'rtl', tag: 'practice', navigate: x.site + '/?to=' + (x.sys ? 'sys/' : '') + 'practice', ...(x.try ? {} : { app_badge: '1' }) } });
}
