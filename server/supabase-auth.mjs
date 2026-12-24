/* Who is asking: checks a sign-in with Google (a Supabase access token), and then either that the account belongs to the
   in-person course (checkMember: the schedule) or only that it is a registered, active account (checkAccount: the
   learning materials, see server/gate.mjs).

   1. The token's signature is checked against the Supabase project's public keys (JWKS), together with its issuer,
      audience, role and expiry. Only asymmetric keys are accepted (ES256 / RS256), never "none" or a shared secret.
   2. The database function campus.course_access() is called with the person's OWN token, so this server holds no secret
      at all. It answers { status, member, role }: a member is an approved trainee of the course, someone on its staff,
      or an admin. Registration to the campus is open to anyone with a Google account, so being registered ('active')
      is NOT enough to see the course schedule: 'not_member'. 'pending' = signed in, registration not finished:
      'not_registered'. 'blocked' = access removed by an admin.

   Results are kept for a minute per token (20 seconds for a "no", so an approval opens the page quickly).
   The project address and its publishable key are public by design (the browser uses the same pair). */
import { createHash, createPublicKey, verify as cryptoVerify } from 'node:crypto';

export const DEFAULT_BACKEND = {
  url: 'https://nnwacphiiwauzytzhsgw.supabase.co',
  key: 'sb_publishable_P1YsJIn9BmSV8Zi4d2Zv5w_-0wGLP8R',
};

const KEYS_TTL_MS = 10 * 60000;
const OK_TTL_MS = 60000;
const NOT_INVITED_TTL_MS = 20000;
const jwks = { url: '', keys: new Map(), at: 0, pending: null };
const seen = new Map();   // sha256(token) -> { until, result }

const fail = (code, status) => Object.assign(new Error(code), { code, status });

export function backendFrom(env = {}) {
  const url = String(env.SUPABASE_URL || DEFAULT_BACKEND.url).replace(/\/+$/, '');
  const key = String(env.SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_ANON_KEY || DEFAULT_BACKEND.key);
  return { url, key };
}

async function loadKeys(be, force) {
  if (!force && jwks.url === be.url && jwks.keys.size && Date.now() - jwks.at < KEYS_TTL_MS) return jwks.keys;
  if (jwks.pending) return jwks.pending;
  jwks.pending = (async () => {
    const r = await fetch(`${be.url}/auth/v1/.well-known/jwks.json`, { headers: { apikey: be.key }, signal: AbortSignal.timeout(6000) });
    if (!r.ok) throw fail('auth_backend_unreachable', 502);
    const body = await r.json();
    const keys = new Map();
    for (const k of body.keys || []) {
      if (!k || !k.kid || (k.alg && !['ES256', 'RS256'].includes(k.alg))) continue;
      try { keys.set(k.kid, { alg: k.alg || (k.kty === 'EC' ? 'ES256' : 'RS256'), key: createPublicKey({ key: k, format: 'jwk' }) }); } catch { /* skip a key node cannot read */ }
    }
    jwks.url = be.url; jwks.keys = keys; jwks.at = Date.now();
    return keys;
  })().finally(() => { jwks.pending = null; });
  return jwks.pending;
}

/* Returns { sub, email, exp } for a valid token, or throws { code: 'bad_token' | 'expired' }. */
export async function verifyToken(token, be, nowSec = Math.floor(Date.now() / 1000)) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) throw fail('bad_token', 401);
  let header, claims;
  try {
    header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
    claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
  } catch { throw fail('bad_token', 401); }
  if (!header || !['ES256', 'RS256'].includes(header.alg) || !header.kid) throw fail('bad_token', 401);
  let keys = await loadKeys(be, false);
  if (!keys.has(header.kid) && Date.now() - jwks.at > 60000) keys = await loadKeys(be, true);   // the project rotated its keys
  const k = keys.get(header.kid);
  if (!k || k.alg !== header.alg) throw fail('bad_token', 401);
  const data = Buffer.from(parts[0] + '.' + parts[1]);
  const sig = Buffer.from(parts[2], 'base64url');
  const good = header.alg === 'ES256'
    ? cryptoVerify('sha256', data, { key: k.key, dsaEncoding: 'ieee-p1363' }, sig)
    : cryptoVerify('sha256', data, k.key, sig);
  if (!good) throw fail('bad_token', 401);
  if (claims.iss !== `${be.url}/auth/v1`) throw fail('bad_token', 401);
  if (![].concat(claims.aud || []).includes('authenticated') || claims.role !== 'authenticated' || !claims.sub) throw fail('bad_token', 401);
  if (typeof claims.exp !== 'number' || claims.exp <= nowSec) throw fail('expired', 401);
  return { sub: String(claims.sub), email: String(claims.email || ''), exp: claims.exp };
}

async function accessOf(token, be, course) {
  const r = await fetch(`${be.url}/rest/v1/rpc/course_access`, {
    method: 'POST',
    headers: { apikey: be.key, Authorization: `Bearer ${token}`, 'Content-Profile': 'campus', 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ p_course: course }),
    signal: AbortSignal.timeout(6000),
  });
  if (!r.ok) {
    let body = {};
    try { body = await r.json(); } catch { /* not json */ }
    // schema `campus` not exposed in the Data API yet, or the function is not deployed yet: a setup step, and the schedule stays closed
    if (body && (body.code === 'PGRST106' || body.code === 'PGRST202')) throw fail('backend_schema_hidden', 503);
    if (r.status === 401) throw fail('expired', 401);
    throw fail('auth_backend_unreachable', 502);
  }
  const a = await r.json();
  return a && typeof a === 'object' && !Array.isArray(a) ? a : null;
}

/* The whole check for one request. Never throws for an answer about the person:
   { ok: true, email, role } or { ok: false, status, reason, email? }. Throws only when the sign-in service itself fails. */
export async function checkMember(authorization, env = {}) {
  const m = /^Bearer\s+(\S+)$/i.exec(String(authorization || '').trim());
  if (!m) return { ok: false, status: 401, reason: 'signin' };
  const token = m[1];
  const be = backendFrom(env);
  const id = createHash('sha256').update(be.url + '|' + token).digest('base64url');
  const now = Date.now();
  const hit = seen.get(id);
  if (hit && hit.until > now) return hit.result;

  let who;
  try { who = await verifyToken(token, be); }
  catch (e) {
    if (e.code === 'bad_token' || e.code === 'expired') return { ok: false, status: 401, reason: e.code };
    throw e;
  }
  let access;
  try { access = await accessOf(token, be, String(env.APOLLO_COURSE_ID || 'apollo')); }
  catch (e) {
    if (e.code === 'expired') return { ok: false, status: 401, reason: 'expired' };
    throw e;
  }
  let result, ttl = OK_TTL_MS;
  if (access && access.status === 'active' && access.member === true) result = { ok: true, email: who.email, role: access.role || 'trainee' };
  else if (access && access.status === 'blocked') result = { ok: false, status: 403, reason: 'blocked', email: who.email };
  else {
    result = { ok: false, status: 403, reason: access && access.status === 'active' ? 'not_member' : 'not_registered', email: who.email };
    ttl = NOT_INVITED_TTL_MS;
  }

  if (seen.size > 2000) for (const [k, v] of seen) if (v.until <= now) seen.delete(k);
  if (seen.size > 2000) seen.clear();
  seen.set(id, { until: Math.min(now + ttl, who.exp * 1000), result });
  return result;
}

/* The check for the learning materials (server/gate.mjs): a registered, active account, whether or not it belongs to the
   in-person course. Takes the bare token. Never throws for an answer about the person:
   { ok: true, sub, exp } or { ok: false, reason: 'signin' | 'bad_token' | 'expired' | 'register' | 'blocked' }.
   Throws only when the sign-in service itself fails and nothing is known about this token.

   A "yes" carries the courses this account may read (campus.course_access: `courses`; null before the database has them).

   A "yes" is kept for five minutes, so a page with its pictures and videos costs one question to the database, and a
   blocked account loses access within five minutes. "Not registered yet" is never kept: the moment the registration
   form is saved the materials open. If the database cannot be reached, a "yes" given earlier to the same token still
   counts until that token expires (an hour at most), so a short outage does not close the course on someone reading. */
const ACCOUNT_TTL_MS = 5 * 60000;
const BLOCKED_TTL_MS = 60000;
const accounts = new Map();   // sha256(token) -> { until, result, exp }
const asking = new Map();     // sha256(token) -> the question in flight, so a page's parallel requests ask once

const FRESH_MS = 10000;   // asked again before a course is refused, but not more than once in this time for one token
const ids = v => Array.isArray(v) ? v.map(String) : [];
export async function checkAccount(token, env = {}, fresh = false) {
  token = String(token || '').trim();
  if (!token) return { ok: false, reason: 'signin' };
  const be = backendFrom(env);
  const id = createHash('sha256').update(be.url + '|' + token).digest('base64url');
  const now = Date.now();
  const hit = accounts.get(id);
  if (hit && hit.until > now && !(fresh && now - hit.at > FRESH_MS)) return hit.result;
  if (asking.has(id)) return asking.get(id);

  const job = (async () => {
    let who;
    try { who = await verifyToken(token, be); }
    catch (e) {
      if (e.code === 'bad_token' || e.code === 'expired') return { ok: false, reason: e.code };
      if (hit && hit.result.ok && hit.exp * 1000 > Date.now()) return hit.result;
      throw e;
    }
    let access;
    try { access = await accessOf(token, be, String(env.APOLLO_COURSE_ID || 'apollo')); }
    catch (e) {
      if (e.code === 'expired') return { ok: false, reason: 'expired' };
      if (hit && hit.result.ok && hit.exp * 1000 > Date.now()) return hit.result;
      throw e;
    }
    const status = access && access.status;
    let result, ttl = 0;
    if (status === 'active') { result = { ok: true, sub: who.sub, exp: who.exp, member: access.member === true, role: access.role || '',
      courses: access.courses ? { can: ids(access.courses.can), see: ids(access.courses.see) } : null }; ttl = ACCOUNT_TTL_MS; }
    else if (status === 'blocked') { result = { ok: false, reason: 'blocked' }; ttl = BLOCKED_TTL_MS; }
    else result = { ok: false, reason: 'register' };

    const t = Date.now();
    if (accounts.size > 2000) for (const [k, v] of accounts) if (v.exp * 1000 <= t) accounts.delete(k);
    if (accounts.size > 2000) accounts.clear();
    if (ttl) accounts.set(id, { until: Math.min(t + ttl, who.exp * 1000), result, exp: who.exp, at: t });
    else accounts.delete(id);
    return result;
  })().finally(() => { asking.delete(id); });
  asking.set(id, job);
  return job;
}

/* For tests only. */
export function _resetAuthCache() { seen.clear(); accounts.clear(); asking.clear(); jwks.url = ''; jwks.keys = new Map(); jwks.at = 0; jwks.pending = null; }
