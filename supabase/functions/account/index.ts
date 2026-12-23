// חשבון בשם משתמש וסיסמה (Supabase Edge Function), לצד הכניסה עם Google.
//   { action: 'signup', username, password }   פותח חשבון. הדפדפן נכנס אחר כך בעצמו, מול Supabase.
//   { action: 'reset', user }                  מנהל מערכת מחובר מקבל סיסמה זמנית לחשבון כזה, וכל הכניסות הקודמות שלו נסגרות.
// הפריסה עם verify_jwt=false: מי שנרשם עוד לא מחובר, ומי שמאפס נבדק כאן. הסיסמה לא נרשמת בשום יומן.
// מה ששומר על החשבונות עצמם (התקרות, מייל של אדם אחר, שם שחזר לשימוש) נמצא במיגרציה 20261223083000, לא כאן.
// SUPABASE_URL, SUPABASE_DB_URL ו-SUPABASE_SERVICE_ROLE_KEY מוגדרים אוטומטית בכל פרויקט Supabase.
import postgres from 'npm:postgres@3.4.5';
import { DOMAIN, Fail, corsHeaders, originAllowed, parse, tempPassword } from './logic.ts';

const env = (k: string) => (Deno.env.get(k) ?? '').trim();
const AUTH = env('SUPABASE_URL').replace(/\/+$/, '') + '/auth/v1';
const KEY = env('SUPABASE_SERVICE_ROLE_KEY');
const sql = postgres(env('SUPABASE_DB_URL'), { prepare: false, max: 2, idle_timeout: 20, connect_timeout: 8 });

const auth = (path: string, method: string, bearer: string, body?: unknown) => fetch(AUTH + path, {
  method, headers: { apikey: KEY, authorization: 'Bearer ' + bearer, 'content-type': 'application/json' },
  body: body ? JSON.stringify(body) : undefined, signal: AbortSignal.timeout(10_000),
});
async function network(req: Request): Promise<string> {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(KEY.slice(-24) + ':' + ip));
  return Array.from(new Uint8Array(d).slice(0, 10), (b) => b.toString(16).padStart(2, '0')).join('');
}

async function signup(req: Request, username: string, password: string) {
  const [row] = await sql`select campus_private.username_begin(${username}, ${await network(req)}) as a`;
  if (row.a !== 'ok') throw new Fail('name_' + row.a, row.a === 'busy' ? 429 : row.a === 'taken' ? 409 : 400);
  const r = await auth('/admin/users', 'POST', KEY, { email: username + '@' + DOMAIN, password, email_confirm: true, user_metadata: { name: username } });
  if (r.ok) return { ok: true };
  const e = await r.json().catch(() => ({}));
  console.error('account signup', r.status, e.error_code || e.code || '', String(e.msg || e.message || '').slice(0, 200));
  if (e.error_code === 'email_exists') throw new Fail('name_taken', 409);
  if (e.error_code === 'weak_password') throw new Fail('password_weak');
  throw new Fail('upstream', 502);
}

async function reset(req: Request, user: string) {
  const token = /^Bearer\s+(\S+)$/i.exec(req.headers.get('authorization') || '')?.[1] || '';
  const me = token ? await auth('/user', 'GET', token) : null;
  if (!me || !me.ok) throw new Fail('sign_in', 401);
  const actor = (await me.json()).id;
  let username = '';
  try {
    [{ username }] = await sql`select campus_private.username_reset(${actor}::uuid, ${user}::uuid) as username`;
  } catch (e) {
    const code = (e as { code?: string }).code;
    if (code === '42501') throw new Fail('forbidden', 403);
    if (code === 'P0002') throw new Fail('not_found', 404);
    throw e;
  }
  const password = tempPassword();
  const r = await auth('/admin/users/' + user, 'PUT', KEY, { password });
  if (!r.ok) { console.error('account reset', r.status); throw new Fail('upstream', 502); }
  return { ok: true, username, password };
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin'), headers = corsHeaders(origin);
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...headers, 'content-type': 'application/json; charset=utf-8' } });
  if (req.method === 'OPTIONS') return new Response(null, { status: originAllowed(origin) ? 204 : 403, headers });
  if (req.method !== 'POST') return json({ error: 'bad_request' }, 405);
  if (!originAllowed(origin)) return json({ error: 'origin' }, 403);
  try {
    const text = await req.text();
    if (text.length > 2000) throw new Fail('bad_request', 413);
    let body: unknown;
    try { body = JSON.parse(text); } catch { throw new Fail('bad_request'); }
    const r = parse(body);
    return json(r.action === 'signup' ? await signup(req, r.username, r.password) : await reset(req, r.user));
  } catch (e) {
    if (e instanceof Fail) return json({ error: e.code }, e.status);
    console.error('account', e instanceof Error ? e.message : 'error');
    return json({ error: 'upstream' }, 500);
  }
});
