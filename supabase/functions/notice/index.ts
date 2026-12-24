// השירות ששולח את ההתראה היומית על התרגול (Supabase Edge Function). מי, מתי וכמה קובע רק בסיס הנתונים
// (המיגרציה 20261224150000); כאן מצפינים ושולחים.
//
// הפנייה: { run: <מספר סבב> }. את המספר יוצר בסיס הנתונים, לפעם אחת ולעשר דקות, ולכן הפריסה עם verify_jwt=false: מי שאין לו
// מספר כזה לא פותח כאן כלום, והתשובה היא מספרים בלבד. הסבב הראשון (campus_private.notice_start()) יוצר את המפתחות של
// הקמפוס ושומר אותם בבסיס הנתונים. SUPABASE_DB_URL מוגדר אוטומטית בכל פרויקט Supabase. פרטים: docs/notice.md.
import postgres from 'npm:postgres@3.4.5';
import { encrypt, message, makeKeys, signature, type Item, type Keys } from './logic.ts';

const sql = postgres((Deno.env.get('SUPABASE_DB_URL') ?? '').trim(), { prepare: false, max: 2, idle_timeout: 20, connect_timeout: 8 });
const AT_ONCE = 20, LATER = 2000;
const signed = new Map<string, Promise<string>>();      // חתימה אחת לכל שירות, לשעה: Apple מבקשת לא לחדש אותה לעיתים קרובות יותר

async function send(x: Item, keys: Keys): Promise<number> {
  const aud = new URL(x.endpoint).origin, id = [aud, keys.public, Math.floor(Date.now() / 36e5)].join(' ');
  if (!signed.has(id)) signed.set(id, signature(keys, aud));
  const headers = {
    authorization: await signed.get(id) as string, 'content-encoding': 'aes128gcm', 'content-type': 'application/octet-stream',
    ttl: '14400', urgency: 'high', topic: 'practice',      // ארבע שעות: מכשיר כבוי לא מקבל תזכורת של אתמול. topic: חדשה מחליפה ישנה שעוד לא הגיעה
  };
  const body = await encrypt(message(x), x.p256dh, x.auth);
  const once = () => fetch(x.endpoint, { method: 'POST', headers, body, redirect: 'error', signal: AbortSignal.timeout(10_000) })
    .then(async (r) => { await r.body?.cancel(); return r.status; }, () => 0);
  const status = await once();
  if (status !== 0 && status !== 429 && status < 500) return status;
  await new Promise((ok) => setTimeout(ok, LATER));
  return await once();
}

async function run(id: string) {
  const [row] = await sql`select campus_private.notice_claim(${id}::uuid) as a`;
  const claim = row.a as { keys: Keys | null; list: Item[] } | null;
  if (!claim) return null;
  let keys = claim.keys;
  if (!keys) {
    const made = await makeKeys();
    [{ keys }] = await sql`select campus_private.notice_keep(${made.public}, ${made.private}) as keys` as unknown as [{ keys: Keys }];
  }
  const left = [...claim.list], results: { id: string; status: number }[] = [];
  await Promise.all(Array.from({ length: Math.min(AT_ONCE, left.length) }, async () => {
    for (let x = left.shift(); x; x = left.shift()) results.push({ id: x.id, status: await send(x, keys as Keys).catch(() => 0) });
  }));
  const bad = new Map<number, number>();
  for (const r of results) if (r.status < 200 || r.status > 299) bad.set(r.status, (bad.get(r.status) || 0) + 1);
  const note = [...bad].map(([s, n]) => s + '×' + n).join(' ') || null;      // רק קודים ומספרים: בלי כתובות ובלי אנשים
  await sql`select campus_private.notice_done(${id}::uuid, ${JSON.stringify(results)}::text::jsonb, ${note})`;
  if (note) console.warn('notice', note);
  return { ok: true, sent: results.length - [...bad.values()].reduce((a, b) => a + b, 0), of: results.length };
}

Deno.serve(async (req) => {
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
  if (req.method !== 'POST') return json({ error: 'bad_request' }, 405);
  try {
    const text = await req.text(), id = text.length < 200 ? (JSON.parse(text) || {}).run : null;
    if (typeof id !== 'string' || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) return json({ error: 'bad_request' }, 400);
    const r = await run(id);
    return r ? json(r) : json({ error: 'no_run' }, 404);
  } catch (e) {
    if (e instanceof SyntaxError) return json({ error: 'bad_request' }, 400);
    console.error('notice', e instanceof Error ? e.message : 'error');
    return json({ error: 'upstream' }, 500);
  }
});
