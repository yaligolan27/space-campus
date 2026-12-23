// חשבון בשם משתמש וסיסמה: הבדיקות שאין בהן רשת או בסיס נתונים. נבדק ב-Node: node tools/test_account.mjs
export class Fail extends Error {
  code: string; status: number;
  constructor(code: string, status = 400) { super(code); this.code = code; this.status = status; }
}

export const DOMAIN = 'campus.invalid';        // אותה סיומת ב-campus/auth.js ובמיגרציה 20261223083000
export const NAME = /^[a-z0-9][a-z0-9._-]{1,28}[a-z0-9]$/;
const COMMON = ['password', 'passw0rd', 'qwertyui', 'qwerty123', 'iloveyou', 'abcd1234', 'abc12345', '1q2w3e4r', '11223344', 'israel123', 'aa123456', 'campus123', 'space123'];

const ORIGINS = [
  /^https:\/\/(apollo-course|space-campus)[a-z0-9-]*\.vercel\.app$/,
  /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/,
];
export const originAllowed = (origin: string | null) => !!origin && ORIGINS.some((r) => r.test(origin));
export function corsHeaders(origin: string | null): Record<string, string> {
  const h: Record<string, string> = {
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': 'content-type, authorization, apikey, x-client-info',
    'access-control-max-age': '86400', 'cache-control': 'no-store', vary: 'origin',
  };
  if (origin && originAllowed(origin)) h['access-control-allow-origin'] = origin;
  return h;
}

// סיסמה חלשה: קצרה, תו אחד שחוזר, רצף של ספרות, סיסמה נפוצה, או שם המשתמש עצמו. bcrypt קורא עד 72 בתים.
export function passwordProblem(password: string, username: string): '' | 'short' | 'long' | 'weak' {
  const p = password.toLowerCase();
  if ([...password].length < 8) return 'short';
  if (new TextEncoder().encode(password).length > 72) return 'long';
  if (new Set(p).size < 3 || '01234567890123456789'.includes(p) || '98765432109876543210'.includes(p) || COMMON.includes(p)) return 'weak';
  if (p === username || p.replace(/\d+$/, '') === username) return 'weak';
  return '';
}

export type Req = { action: 'signup'; username: string; password: string } | { action: 'reset'; user: string };
export function parse(body: unknown): Req {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  if (b.action === 'reset') {
    if (typeof b.user !== 'string' || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(b.user)) throw new Fail('bad_request');
    return { action: 'reset', user: b.user.toLowerCase() };
  }
  if (b.action !== 'signup' || typeof b.username !== 'string' || typeof b.password !== 'string') throw new Fail('bad_request');
  const username = b.username.trim().toLowerCase();
  if (!NAME.test(username)) throw new Fail('name_bad');
  const p = passwordProblem(b.password, username);
  if (p) throw new Fail('password_' + p);
  return { action: 'signup', username, password: b.password };
}

// סיסמה זמנית שקל להקריא: בלי אותיות וספרות שמתבלבלות. 12 תווים מתוך 31, בערך 59 סיביות.
export function tempPassword(): string {
  const A = 'abcdefghjkmnpqrstuvwxyz23456789', out: string[] = [];
  while (out.length < 12) for (const x of crypto.getRandomValues(new Uint8Array(16))) if (x < 248 && out.length < 12) out.push(A[x % 31]);
  return [out.slice(0, 4), out.slice(4, 8), out.slice(8)].map((x) => x.join('')).join('-');
}
