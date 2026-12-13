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

const arg = (name, def) => { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : def; };
const DB = arg('db', process.env.DEV_DB_URL || 'postgresql://postgres:postgres@localhost:5432/campus_dev');
const PORT = +arg('port', process.env.PORT || 8788);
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
    'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'GET,POST,PATCH,DELETE,OPTIONS', 'cache-control': 'no-store' }, headers));
  res.end(text);
}
const pgError = (res, r) => send(res, r.code === '42501' ? 403 : r.code.startsWith('23') ? 409 : 400, { code: r.code, message: r.message, details: null, hint: null });
function readBody(req) { return new Promise((res) => { let b = ''; req.on('data', (d) => { b += d; }); req.on('end', () => res(b)); }); }
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost'), path = url.pathname;
    if (req.method === 'OPTIONS') return send(res, 204, null);
    const body = ['POST', 'PATCH'].includes(req.method) ? await readBody(req) : '';
    const who = claims(req), vars = { sub: who ? who.sub : '', role: who ? 'authenticated' : 'anon' };

    /* ---- dev controls ---- */
    if (path === '/dev/next-login') { nextLogin = body ? JSON.parse(body) : null; return send(res, 200, { ok: true }); }
    if (path === '/dev/session') { const b = JSON.parse(body); return send(res, 200, sessionJson(await ensureUser(b.email, b.name))); }

    /* ---- auth ---- */
    if (path === '/auth/v1/settings') return send(res, 200, { external: { google: true, email: false }, disable_signup: false });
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
    if (path === '/auth/v1/user') return who ? send(res, 200, userJson({ id: who.sub, email: who.email })) : send(res, 401, { code: 401, msg: 'invalid JWT' });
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
      const call = sig.filter((a) => a.name in args).map((a) => `${a.name} => ${a.type === 'jsonb' ? `(:'body'::jsonb -> '${a.name}')` : `(:'body'::jsonb ->> '${a.name}')::${a.type}`}`).join(', ');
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
