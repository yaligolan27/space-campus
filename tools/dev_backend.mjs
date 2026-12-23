#!/usr/bin/env node
/* A local stand-in for the campus Supabase project, for trying the account pages without touching the cloud.
   It answers the few endpoints the site uses (sign-in, database functions, the progress table) from a LOCAL Postgres
   that has the repo's migrations applied, by running psql. No npm packages.

     1. a local database with the stub + migrations:
          psql -c "create database campus_dev"
          psql -d campus_dev -f supabase/tests/supabase_stub.sql
          SUPABASE_DB_URL=postgresql://…/campus_dev scripts/db-deploy.sh
     2. node tools/dev_backend.mjs --db postgresql://postgres:postgres@localhost:5432/campus_dev --port 8788
     3. the browser pages call https://<project>.supabase.co; a test forwards those calls here
        (tools/e2e_accounts.mjs does it with Playwright's page.route).

   Dev only: tokens are unsigned, anyone who can reach the port can be anyone. It listens on localhost only. */
import http from 'node:http';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { stripTypeScriptTypes } from 'node:module';

const arg = (name, def) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : def; };
const DB = arg('db', process.env.DEV_DB_URL || 'postgresql://postgres:postgres@localhost:5432/campus_dev');
const PORT = +arg('port', process.env.PORT || 8788);
let userNames = false;                      // the user name and password way in, as the switch in the Supabase dashboard (POST /dev/user-names)
const PASSWORDS = new Map();                // email -> password, only of accounts opened here
let nextLogin = null;                       // the account the next "Google" sign-in returns (POST /dev/next-login)

function psql(text, vars = {}) {
  return new Promise((resolve) => {
    const args = [DB, '-X', '-At', '-v', 'ON_ERROR_STOP=1', '-v', 'VERBOSITY=verbose'];
    for (const [k, v] of Object.entries(vars)) args.push('-v', `${k}=${v}`);
    args.push('-f', '-');
    const p = spawn('psql', args, { stdio: ['pipe', 'pipe', 'pipe'] });
    let out = '', err = '';
    p.stdout.on('data', (d) => { out += d; });
    p.stderr.on('data', (d) => { err += d; });
    p.on('close', (code) => {
      if (code === 0) return resolve({ ok: true, out: out.split('---RESULT---\n').pop().replace(/\n$/, '') });
      const m = /(?:ERROR|FATAL):\s+([0-9A-Z]{5}):\s+([^\n]*)/.exec(err) || [];
      resolve({ ok: false, code: m[1] || 'XX000', message: m[2] || err.trim().slice(0, 300) });
    });
    p.stdin.end(text);
  });
}
const AS_USER = `select set_config('request.jwt.claim.sub', :'sub', false), set_config('role', :'role', false) \\g /dev/null\n\\echo ---RESULT---\n`;

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
function token(u) {
  const now = Math.floor(Date.now() / 1000);
  return `${b64({ alg: 'none', typ: 'JWT' })}.${b64({ sub: u.id, email: u.email, role: 'authenticated', aud: 'authenticated', iat: now, exp: now + 3600 })}.dev`;
}
function claims(req) {
  const m = /^Bearer\s+[^.]+\.([^.]+)\./.exec(req.headers.authorization || '');
  try { const c = JSON.parse(Buffer.from(m[1], 'base64url').toString()); return c && c.sub ? c : null; } catch (e) { return null; }
}
const userJson = (u) => ({ id: u.id, aud: 'authenticated', role: 'authenticated', email: u.email, app_metadata: { provider: 'google' }, user_metadata: { name: u.name || '' }, created_at: new Date().toISOString() });
function sessionJson(u) {
  return { access_token: token(u), token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'r.' + u.id + '.' + Buffer.from(u.email).toString('base64url'), user: userJson(u) };
}
/* "Signing in with Google": the account exists in auth.users from now on (the campus trigger opens its profile) */
async function ensureUser(email, name) {
  const r = await psql(`\\echo ---RESULT---\nwith old as (select id from auth.users where lower(email) = lower(:'email')),
      neu as (insert into auth.users (id, email, raw_user_meta_data) select :'id'::uuid, lower(:'email'), jsonb_build_object('name', :'name')
              where not exists (select 1 from old) returning id)
    select id from old union all select id from neu;`, { email, name: name || '', id: randomUUID() });
  if (!r.ok) throw new Error(r.message);
  return { id: r.out.trim(), email: email.toLowerCase(), name };
}

/* the service supabase/functions/account: its own rules (logic.ts) and the real functions of the database; only the calls to
   Supabase Auth are played here */
let ACCOUNT = null;
async function account(req, body, who) {
  if (!ACCOUNT) ACCOUNT = await import('data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(readFileSync(new URL('../supabase/functions/account/logic.ts', import.meta.url), 'utf8'), { mode: 'transform' })));
  const L = ACCOUNT;
  const r = L.parse(JSON.parse(body || '{}'));
  if (r.action === 'signup') {
    const b = await psql(`\\echo ---RESULT---\nselect campus_private.username_begin(:'u', 'dev');`, { u: r.username });
    if (!b.ok) throw new Error(b.message);
    if (b.out !== 'ok') throw new L.Fail('name_' + b.out, b.out === 'busy' ? 429 : b.out === 'taken' ? 409 : 400);
    const email = r.username + '@' + L.DOMAIN;
    const i = await psql(`insert into auth.users (id, email, raw_user_meta_data, raw_app_meta_data) values (:'id'::uuid, :'e', jsonb_build_object('name', :'u'), '{"provider":"email"}');`, { id: randomUUID(), e: email, u: r.username });
    if (!i.ok) throw new Error(i.message);
    PASSWORDS.set(email, r.password);
    return { ok: true };
  }
  if (!who) throw new L.Fail('sign_in', 401);
  const u = await psql(`\\echo ---RESULT---\nselect campus_private.username_reset(:'a'::uuid, :'u'::uuid);`, { a: who.sub, u: r.user });
  if (!u.ok) throw u.code === '42501' ? new L.Fail('forbidden', 403) : u.code === 'P0002' ? new L.Fail('not_found', 404) : new Error(u.message);
  const password = L.tempPassword();
  PASSWORDS.set(u.out + '@' + L.DOMAIN, password);
  return { ok: true, username: u.out, password };
}

let SIG = null;                              // campus.<fn> -> [{name, type}]
async function signatures() {
  if (SIG) return SIG;
  const r = await psql(`\\echo ---RESULT---\nselect json_agg(json_build_object('fn', p.proname, 'names', coalesce(p.proargnames, '{}'),
      'types', (select coalesce(json_agg(format_type(t, null) order by o), '[]') from unnest(p.proargtypes) with ordinality x(t, o))))
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace where n.nspname = 'campus' and p.prokind = 'f';`);
  if (!r.ok) throw new Error(r.message);
  SIG = {};
  /* an overloaded function (e.g. request_enrollment with and without p_role): keep the longest argument list. The call uses
     named arguments, so Postgres still picks the overload that matches the names the page sent, as PostgREST does. */
  for (const f of JSON.parse(r.out) || []) if (!SIG[f.fn] || f.types.length > SIG[f.fn].length) SIG[f.fn] = f.types.map((type, i) => ({ name: f.names[i], type }));
  return SIG;
}

function send(res, status, body, headers = {}) {
  const text = body == null ? '' : typeof body === 'string' ? body : JSON.stringify(body);
  res.writeHead(status, Object.assign({ 'content-type': typeof body === 'string' ? 'text/html; charset=utf-8' : 'application/json; charset=utf-8',
    'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS', 'cache-control': 'no-store' }, headers));
  res.end(text);
}
const pgError = (res, r) => send(res, r.code === '42501' ? 403 : r.code.startsWith('23') ? 409 : 400, { code: r.code, message: r.message, details: null, hint: null });
function readBody(req) { return new Promise((res) => { let b = ''; req.on('data', (d) => { b += d; }); req.on('end', () => res(b)); }); }
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');

/* ---- the file store (Supabase Storage), the few calls campus/media.js makes ----
   Files are kept in a temporary folder of this machine. Who may add, read or remove a file is decided by the real policies
   on storage.objects in the local database, as the signed-in person, so a test of this stand-in tests the migration's rules.
     POST   /storage/v1/object/<bucket>/<path>         upload (the raw file is the body)
     POST   /storage/v1/object/sign/<bucket>           { expiresIn, paths } -> a signed link per path the person may read
     POST   /storage/v1/object/sign/<bucket>/<path>    { expiresIn }        -> one signed link
     GET    /storage/v1/object/sign/<bucket>/<path>?token=…                 the file, with Range (an audio player seeks)
     DELETE /storage/v1/object/<bucket>                { prefixes: [paths] } */
const STORE = join(tmpdir(), 'campus-dev-storage-' + PORT);
const fileOf = (bucket, name) => join(STORE, Buffer.from(bucket + '/' + name).toString('base64url'));
const readRaw = (req) => new Promise((res) => { const parts = []; req.on('data', (d) => parts.push(d)); req.on('end', () => res(Buffer.concat(parts))); });
const storageError = (res, status, error, message) => send(res, status, { statusCode: String(status), error, message });
const signToken = (bucket, name, seconds) => b64({ b: bucket, p: name, exp: Math.floor(Date.now() / 1000) + (+seconds || 60) });

async function storage(req, res, url) {
  const path = decodeURIComponent(url.pathname.replace('/storage/v1/', ''));
  const who = claims(req), vars = { sub: who ? who.sub : '', role: who ? 'authenticated' : 'anon' };
  let m;

  /* the file itself, by a signed link: no sign-in header, the link is the permission */
  if (req.method === 'GET' && (m = /^object\/sign\/([^/]+)\/(.+)$/.exec(path))) {
    let t = null;
    try { t = JSON.parse(Buffer.from(url.searchParams.get('token') || '', 'base64url').toString()); } catch (e) { /* not a token */ }
    if (!t || t.b !== m[1] || t.p !== m[2] || t.exp < Date.now() / 1000) return storageError(res, 400, 'InvalidJWT', 'signed link is invalid or expired');
    const f = fileOf(m[1], m[2]);
    if (!existsSync(f)) return storageError(res, 404, 'not_found', 'Object not found');
    const type = (await psql(`\\echo ---RESULT---\nselect coalesce(metadata ->> 'mimetype', 'application/octet-stream') from storage.objects where bucket_id = :'b' and name = :'n';`, { b: m[1], n: m[2] })).out || 'application/octet-stream';
    const size = statSync(f).size, range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    const headers = { 'content-type': type, 'accept-ranges': 'bytes', 'access-control-allow-origin': '*', 'cache-control': 'max-age=3600' };
    if (range && (range[1] || range[2])) {
      const start = range[1] ? +range[1] : Math.max(0, size - +range[2]), end = range[1] && range[2] ? Math.min(+range[2], size - 1) : size - 1;
      if (start >= size) { res.writeHead(416, Object.assign(headers, { 'content-range': `bytes */${size}` })); return res.end(); }
      res.writeHead(206, Object.assign(headers, { 'content-range': `bytes ${start}-${end}/${size}`, 'content-length': end - start + 1 }));
      return res.end(readFileSync(f).subarray(start, end + 1));
    }
    res.writeHead(200, Object.assign(headers, { 'content-length': size }));
    return res.end(readFileSync(f));
  }

  const raw = ['POST', 'PUT', 'DELETE'].includes(req.method) ? await readRaw(req) : Buffer.alloc(0);
  const json = () => { try { return JSON.parse(raw.toString() || '{}'); } catch (e) { return {}; } };

  /* signed links */
  if (req.method === 'POST' && (m = /^object\/sign\/([^/]+)(?:\/(.+))?$/.exec(path))) {
    const b = json(), names = m[2] ? [m[2]] : (b.paths || []);
    const r = await psql(`${AS_USER}select coalesce(json_agg(o.name), '[]') from storage.objects o where o.bucket_id = :'b' and o.name in (select jsonb_array_elements_text(:'names'::jsonb));`, Object.assign({ b: m[1], names: JSON.stringify(names) }, vars));
    if (!r.ok) return pgError(res, r);
    const seen = JSON.parse(r.out || '[]');
    const link = (n) => `/object/sign/${m[1]}/${n.split('/').map(encodeURIComponent).join('/')}?token=${signToken(m[1], n, b.expiresIn)}`;
    if (m[2]) return seen.length ? send(res, 200, { signedURL: link(m[2]) }) : storageError(res, 400, 'not_found', 'Object not found');
    return send(res, 200, names.map((n) => (seen.includes(n) ? { error: null, path: n, signedURL: link(n) } : { error: 'Either the object does not exist or you do not have access to it', path: n, signedURL: null })));
  }

  /* upload */
  if (req.method === 'POST' && (m = /^object\/([^/]+)\/(.+)$/.exec(path))) {
    const type = String(req.headers['content-type'] || 'application/octet-stream').split(';')[0].trim();
    const bk = await psql(`\\echo ---RESULT---\nselect json_build_object('limit', file_size_limit, 'types', allowed_mime_types) from storage.buckets where id = :'b';`, { b: m[1] });
    if (!bk.ok || !bk.out) return storageError(res, 400, 'Bucket not found', 'Bucket not found');
    const rules = JSON.parse(bk.out);
    if (rules.limit && raw.length > rules.limit) return storageError(res, 413, 'Payload too large', 'The object exceeded the maximum allowed size');
    if (rules.types && !rules.types.includes(type)) return storageError(res, 415, 'invalid_mime_type', `mime type ${type} is not supported`);
    const r = await psql(`${AS_USER}insert into storage.objects (bucket_id, name, owner, metadata) values (:'b', :'n', nullif(:'sub', '')::uuid, jsonb_build_object('mimetype', :'type', 'size', :'size'::bigint)) returning id;`,
      Object.assign({ b: m[1], n: m[2], type, size: String(raw.length) }, vars));
    if (!r.ok) return r.code === '42501' ? storageError(res, 403, 'Unauthorized', 'new row violates row-level security policy') : r.code === '23505' ? storageError(res, 409, 'Duplicate', 'The resource already exists') : pgError(res, r);
    mkdirSync(STORE, { recursive: true });
    writeFileSync(fileOf(m[1], m[2]), raw);
    return send(res, 200, { Key: m[1] + '/' + m[2], Id: r.out.trim() });
  }

  /* remove */
  if (req.method === 'DELETE' && (m = /^object\/([^/]+)$/.exec(path))) {
    const r = await psql(`${AS_USER}with gone as (delete from storage.objects o where o.bucket_id = :'b' and o.name in (select jsonb_array_elements_text(:'names'::jsonb)) returning o.name)
        select coalesce(json_agg(json_build_object('name', name, 'bucket_id', :'b')), '[]') from gone;`, Object.assign({ b: m[1], names: JSON.stringify(json().prefixes || []) }, vars));
    if (!r.ok) return pgError(res, r);
    for (const o of JSON.parse(r.out || '[]')) rmSync(fileOf(m[1], o.name), { force: true });
    return send(res, 200, r.out, { 'content-type': 'application/json; charset=utf-8' });
  }
  return send(res, 404, { code: 'dev_backend', message: 'not emulated: ' + req.method + ' /storage/v1/' + path });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost'), path = url.pathname;
    if (req.method === 'OPTIONS') return send(res, 204, null);
    if (path.startsWith('/storage/v1/')) return await storage(req, res, url);
    const body = ['POST', 'PUT', 'PATCH'].includes(req.method) ? await readBody(req) : '';
    const who = claims(req), vars = { sub: who ? who.sub : '', role: who ? 'authenticated' : 'anon' };

    /* ---- dev controls ---- */
    if (path === '/dev/next-login') { nextLogin = body ? JSON.parse(body) : null; return send(res, 200, { ok: true }); }
    if (path === '/dev/user-names') { userNames = !!(body && JSON.parse(body).on); return send(res, 200, { ok: true }); }
    if (path === '/dev/session') { const b = JSON.parse(body); return send(res, 200, sessionJson(await ensureUser(b.email, b.name))); }

    /* ---- auth ---- */
    if (path === '/auth/v1/settings') return send(res, 200, { external: { google: true, email: userNames }, disable_signup: false });
    if (path === '/auth/v1/health') return send(res, 200, { name: 'GoTrue', description: 'dev stand-in' });   // the dashboard's "is sign-in up" check
    if (path === '/auth/v1/authorize') {
      const back = url.searchParams.get('redirect_to') || '/';
      const go = (u) => `${back}#access_token=${token(u)}&expires_in=3600&refresh_token=${sessionJson(u).refresh_token}&token_type=bearer&provider_token=dev`;
      if (nextLogin) { const u = await ensureUser(nextLogin.email, nextLogin.name); return send(res, 200, `<!doctype html><meta charset="utf-8"><script>location.replace(${JSON.stringify(go(u))})</script>`); }
      if (url.searchParams.get('dev_email')) { const u = await ensureUser(url.searchParams.get('dev_email'), url.searchParams.get('dev_name') || ''); return send(res, 200, `<!doctype html><meta charset="utf-8"><script>location.replace(${JSON.stringify(go(u))})</script>`); }
      return send(res, 200, `<!doctype html><html lang="he" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>כניסה (סביבת פיתוח)</title>
        <body style="font:18px system-ui;max-width:420px;margin:60px auto;padding:0 16px"><h1 style="font-size:24px">כניסה עם Google · סביבת פיתוח</h1>
        <p>זה לא Google. בוחרים כתובת, והמערכת המקומית מכניסה אותה.</p>
        <form method="get"><input type="hidden" name="redirect_to" value="${esc(back)}">
        <p><input name="dev_email" type="email" required placeholder="name@example.com" style="font:inherit;width:100%;padding:10px" dir="ltr"></p>
        <p><input name="dev_name" placeholder="שם מלא (כמו בחשבון Google)" style="font:inherit;width:100%;padding:10px"></p>
        <button style="font:inherit;padding:10px 24px">כניסה</button></form></body></html>`);
    }
    if (path === '/functions/v1/account') {
      try { return send(res, 200, await account(req, body, who)); } catch (e) { return send(res, e.status || 500, { error: e.code || 'upstream' }); }
    }
    if (path === '/auth/v1/user' && req.method === 'PUT') {
      const p = JSON.parse(body || '{}').password;
      if (!who || !PASSWORDS.has(who.email)) return send(res, 401, { code: 401, msg: 'invalid JWT' });
      if (p) { if (p === PASSWORDS.get(who.email)) return send(res, 422, { code: 422, error_code: 'same_password', msg: 'New password should be different from the old password.' }); PASSWORDS.set(who.email, p); }
      return send(res, 200, userJson({ id: who.sub, email: who.email }));
    }
    if (path === '/auth/v1/user') return who ? send(res, 200, userJson({ id: who.sub, email: who.email })) : send(res, 401, { code: 401, msg: 'invalid JWT' });
    if (path === '/auth/v1/token' && url.searchParams.get('grant_type') === 'password') {
      const b = JSON.parse(body || '{}');
      return userNames && b.password && PASSWORDS.get(b.email) === b.password ? send(res, 200, sessionJson(await ensureUser(b.email)))
        : send(res, 400, { code: 400, error_code: 'invalid_credentials', msg: 'Invalid login credentials' });
    }
    if (path === '/auth/v1/token') {
      const m = /^r\.([0-9a-f-]{36})\.(.+)$/.exec((JSON.parse(body || '{}').refresh_token) || '');
      return m ? send(res, 200, sessionJson({ id: m[1], email: Buffer.from(m[2], 'base64url').toString() })) : send(res, 400, { error: 'invalid_grant', error_description: 'Invalid Refresh Token' });
    }
    if (path === '/auth/v1/logout') return send(res, 204, null);

    /* ---- database functions: POST /rest/v1/rpc/<fn> ---- */
    let m = /^\/rest\/v1\/rpc\/([a-z_]+)$/.exec(path);
    if (m) {
      if ((req.headers['content-profile'] || req.headers['accept-profile']) !== 'campus') return send(res, 406, { code: 'PGRST106', message: 'The schema must be one of the following: campus' });
      const sig = (await signatures())[m[1]], args = body ? JSON.parse(body) : {};
      if (!sig || Object.keys(args).some((k) => !sig.some((a) => a.name === k))) return send(res, 404, { code: 'PGRST202', message: `Could not find the function campus.${m[1]} in the schema cache` });
      /* a list argument (text[]) arrives as a JSON list, as PostgREST takes it */
      const call = sig.filter((a) => a.name in args).map((a) => `${a.name} => ${a.type === 'jsonb' ? `(:'body'::jsonb -> '${a.name}')`
        : /\[\]$/.test(a.type) ? `(case when jsonb_typeof(:'body'::jsonb -> '${a.name}') = 'array' then array(select jsonb_array_elements_text(:'body'::jsonb -> '${a.name}')) end)::${a.type}`
        : `(:'body'::jsonb ->> '${a.name}')::${a.type}`}`).join(', ');
      const r = await psql(`${AS_USER}select coalesce(to_jsonb(campus.${m[1]}(${call}))::text, 'null');`, Object.assign({ body: JSON.stringify(args) }, vars));
      return r.ok ? send(res, 200, r.out || 'null', { 'content-type': 'application/json; charset=utf-8' }) : pgError(res, r);
    }

    /* ---- the progress table: the three calls campus/sync.js makes ---- */
    if (path === '/rest/v1/user_state') {
      if (req.method === 'GET') {
        const uid = (url.searchParams.get('user_id') || '').replace(/^eq\./, ''), inList = /^in\.\((.*)\)$/.exec(url.searchParams.get('key') || '');
        const keys = inList ? (inList[1].match(/"(?:[^"\\]|\\.)*"|[^,]+/g) || []).map((k) => (k[0] === '"' ? JSON.parse(k) : k)) : null;
        const r = await psql(`${AS_USER}select coalesce(json_agg(json_build_object('key', s.key, 'value', s.value, 'updated_at', s.updated_at)), '[]')
            from campus.user_state s where s.user_id = nullif(:'uid', '')::uuid
             and (:'keys' = '' or s.key in (select jsonb_array_elements_text(nullif(:'keys', '')::jsonb)));`, Object.assign({ uid, keys: keys ? JSON.stringify(keys) : '' }, vars));
        return r.ok ? send(res, 200, r.out, { 'content-type': 'application/json; charset=utf-8' }) : pgError(res, r);
      }
      if (req.method === 'POST') {
        const r = await psql(`${AS_USER}with up as (
            insert into campus.user_state (user_id, key, value)
            select (x ->> 'user_id')::uuid, x ->> 'key', x -> 'value' from jsonb_array_elements(:'body'::jsonb) x
            on conflict (user_id, key) do update set value = excluded.value
            returning key, updated_at)
          select coalesce(json_agg(json_build_object('key', key, 'updated_at', updated_at)), '[]') from up;`, Object.assign({ body: body || '[]' }, vars));
        return r.ok ? send(res, 201, r.out, { 'content-type': 'application/json; charset=utf-8' }) : pgError(res, r);
      }
    }
    send(res, 404, { code: 'dev_backend', message: 'not emulated: ' + req.method + ' ' + path });
  } catch (e) {
    send(res, 500, { code: 'dev_backend', message: String(e && e.message || e) });
  }
});
server.listen(PORT, '127.0.0.1', () => console.log(`dev backend on http://127.0.0.1:${PORT} (database: ${DB.replace(/:[^:@/]*@/, ':…@')})`));
