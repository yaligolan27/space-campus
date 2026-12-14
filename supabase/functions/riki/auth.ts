// ריקי: מי פונה לשירות. בדיקת הכניסה (אסימון הגישה של Supabase אחרי כניסה עם Google), בלי רשת ובלי בסיס נתונים.
// index.ts מביא את המפתחות הציבוריים של הפרויקט (JWKS) ומעביר לכאן. הקובץ נבדק ב-Node: node tools/test_riki_auth.mjs
// כתוב ב-TypeScript שאפשר "למחוק" ממנו את הטיפוסים, ומשתמש רק ב-WebCrypto, כדי שירוץ גם ב-Deno וגם ב-Node.
//
// מה נבדק באסימון: חתימה מול מפתח ציבורי של הפרויקט (ES256 או RS256 בלבד, אף פעם לא "none" ולא סוד משותף),
// מנפיק, קהל, תפקיד "authenticated", מזהה משתמש, ותוקף. אסימון של אורח (anon) או של משתמש אנונימי נדחה.

export type Claims = { sub: string; exp: number; email: string };
export type Jwk = { kid?: string; kty?: string; alg?: string; crv?: string; use?: string; [k: string]: unknown };
export type Keys = Map<string, { alg: 'ES256' | 'RS256'; key: CryptoKey }>;

export class AuthFail extends Error {
  code: 'sign_in' | 'expired';
  constructor(code: 'sign_in' | 'expired', message = '') { super(message || code); this.code = code; }
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ALGS = {
  ES256: { import: { name: 'ECDSA', namedCurve: 'P-256' }, verify: { name: 'ECDSA', hash: 'SHA-256' } },
  RS256: { import: { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, verify: { name: 'RSASSA-PKCS1-v1_5' } },
} as const;

function b64u(s: string): Uint8Array {
  if (!/^[A-Za-z0-9_-]*$/.test(s)) throw new AuthFail('sign_in', 'encoding');
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function json(bytes: Uint8Array): Record<string, unknown> {
  try {
    const v = JSON.parse(new TextDecoder().decode(bytes));
    if (v && typeof v === 'object' && !Array.isArray(v)) return v as Record<string, unknown>;
  } catch { /* fall through */ }
  throw new AuthFail('sign_in', 'json');
}

// האסימון מתוך הכותרת Authorization: Bearer <token>. מחזיר '' כשאין.
export function bearer(header: string | null): string {
  const m = /^Bearer\s+(\S+)$/i.exec(String(header || '').trim());
  return m ? m[1] : '';
}

// המפתחות הציבוריים של הפרויקט, מוכנים לבדיקת חתימה. מפתח שאינו ES256/RS256 או שאי אפשר לקרוא אותו, מדולג.
export async function importKeys(jwks: unknown): Promise<Keys> {
  const out: Keys = new Map();
  const list = (jwks && typeof jwks === 'object' && Array.isArray((jwks as { keys?: unknown }).keys)) ? (jwks as { keys: Jwk[] }).keys : [];
  for (const k of list) {
    if (!k || typeof k.kid !== 'string' || !k.kid) continue;
    const alg = k.alg === 'ES256' || k.alg === 'RS256' ? k.alg
      : k.alg ? null
      : k.kty === 'EC' && k.crv === 'P-256' ? 'ES256' : k.kty === 'RSA' ? 'RS256' : null;
    if (!alg) continue;
    if ((alg === 'ES256') !== (k.kty === 'EC')) continue;      // סוג המפתח חייב להתאים לאלגוריתם
    try {
      // deno-lint-ignore no-explicit-any
      const key = await crypto.subtle.importKey('jwk', { ...k, key_ops: ['verify'], ext: true } as any, ALGS[alg].import, false, ['verify']);
      out.set(k.kid, { alg, key });
    } catch { /* מפתח שהסביבה לא יודעת לקרוא */ }
  }
  return out;
}

// הכותרת של האסימון בלי לבדוק חתימה: רק כדי לדעת איזה מפתח צריך (kid). לא לסמוך על שום דבר אחר ממנה.
export function tokenKid(token: string): string {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) throw new AuthFail('sign_in', 'shape');
  const h = json(b64u(parts[0]));
  return typeof h.kid === 'string' ? h.kid : '';
}

// בדיקה מלאה. מחזיר { sub, exp, email } לאסימון תקין של משתמש מחובר, או זורק AuthFail ('sign_in' / 'expired').
export async function verifyJwt(token: string, keys: Keys, issuer: string, nowSec = Math.floor(Date.now() / 1000)): Promise<Claims> {
  const parts = String(token || '').split('.');
  if (parts.length !== 3 || token.length > 8192) throw new AuthFail('sign_in', 'shape');
  const header = json(b64u(parts[0]));
  const claims = json(b64u(parts[1]));
  const alg = header.alg;
  if ((alg !== 'ES256' && alg !== 'RS256') || typeof header.kid !== 'string' || !header.kid) throw new AuthFail('sign_in', 'alg');
  const k = keys.get(header.kid);
  if (!k || k.alg !== alg) throw new AuthFail('sign_in', 'key');
  const sig = b64u(parts[2]);
  if (alg === 'ES256' && sig.length !== 64) throw new AuthFail('sign_in', 'signature');
  const good = await crypto.subtle.verify(ALGS[alg].verify, k.key, sig, new TextEncoder().encode(parts[0] + '.' + parts[1]));
  if (!good) throw new AuthFail('sign_in', 'signature');

  if (!issuer || claims.iss !== issuer) throw new AuthFail('sign_in', 'issuer');
  const aud = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
  if (!aud.includes('authenticated') || claims.role !== 'authenticated') throw new AuthFail('sign_in', 'role');
  if (claims.is_anonymous === true) throw new AuthFail('sign_in', 'anonymous');
  if (typeof claims.sub !== 'string' || !UUID.test(claims.sub)) throw new AuthFail('sign_in', 'sub');
  if (typeof claims.exp !== 'number' || !Number.isFinite(claims.exp)) throw new AuthFail('sign_in', 'exp');
  if (claims.exp <= nowSec) throw new AuthFail('expired');
  if (typeof claims.nbf === 'number' && claims.nbf > nowSec + 60) throw new AuthFail('sign_in', 'nbf');
  return { sub: claims.sub.toLowerCase(), exp: claims.exp, email: typeof claims.email === 'string' ? claims.email : '' };
}

// ---------------------------------------------------------------- מי מורשה לדבר עם ריקי
// התשובה של campus_private.ai_access(): { status: 'active' | 'pending' | 'blocked' | 'none', member: boolean }.
// mode 'active' (ברירת מחדל): כל חשבון רשום ופעיל. mode 'member': רק חניך מאושר, סגל או מנהל של הקורס.
// מחזיר '' כשמותר, או את הסיבה שהעמוד מציג: 'register' (ההרשמה לא הושלמה), 'blocked', 'not_member'.
export type Access = { status?: string; member?: boolean };
export function accessProblem(a: Access | null | undefined, mode: string): '' | 'register' | 'blocked' | 'not_member' {
  const status = a && typeof a.status === 'string' ? a.status : 'none';
  if (status === 'blocked') return 'blocked';
  if (status !== 'active') return 'register';
  if (mode === 'member' && a!.member !== true) return 'not_member';
  return '';
}
