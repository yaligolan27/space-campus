/* GET /api/companion-key : the key that opens Gabai's figure, for people with an account in the campus.

   The figure is for the people of the campus, and the code of the site is open to everybody. So it is in the code only
   locked (maslul/companions/gabai.bin, AES-256-GCM), and the key is an environment variable of the Vercel project:
     COMPANION_KEY   32 random bytes in base64url. tools/companion_lock.mjs makes the key and the locked file together.
     nothing set     503 not_configured. The screens then stay as they were, with Riki's circle in the corner.

   Who may ask: a registered, active account (the same check as the learning materials, server/supabase-auth.mjs). */
import { checkAccount } from './supabase-auth.mjs';

const KEY = /^[A-Za-z0-9_-]{43}$/;

function json(status, body, extra = {}) {
  return new Response(JSON.stringify(body), {
    status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'private, no-store', ...extra },
  });
}

export async function handle(request, env = {}) {
  if (request.method !== 'GET') return json(405, { error: 'method' }, { Allow: 'GET' });
  const m = /^Bearer\s+(\S+)$/i.exec(String(request.headers.get('authorization') || '').trim());
  let who;
  try { who = await checkAccount(m ? m[1] : '', env); }
  catch { return json(502, { error: 'auth_backend_unreachable' }); }
  if (!who.ok) return json(['register', 'blocked'].includes(who.reason) ? 403 : 401, { error: who.reason });
  const key = String(env.COMPANION_KEY || '').trim();
  return KEY.test(key) ? json(200, { key }) : json(503, { error: 'not_configured' });
}
