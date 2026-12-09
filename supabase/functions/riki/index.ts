// ריקי: שירות ה-AI של "מלמדים את ריקי" (Supabase Edge Function).
// הדפדפן שולח לכאן את השיחה; השירות מחזיק את מפתח Anthropic (סוד בצד שרת בלבד), בודק תקרות שימוש,
// ומחזיר את התגובה של ריקי או את דוח השופט. שום תוכן שיחה לא נשמר: רק מונים (ראו המיגרציה campus_ai_usage).
//
// סודות (Supabase > Edge Functions > Secrets):
//   ANTHROPIC_API_KEY   חובה. בלי מפתח השירות עונה not_configured והעמוד עובד במצב תרגול עצמי.
//   RIKI_MODEL          לא חובה. ברירת מחדל claude-opus-5-5. זול בהרבה: claude-sonnet-5-5 או claude-haiku-5-5.
//   RIKI_JUDGE_MODEL    לא חובה. ברירת מחדל = RIKI_MODEL.
//   RIKI_LIMIT_DEVICE / RIKI_LIMIT_IP / RIKI_LIMIT_DAY   יחידות ליום (תור שיחה = 1, שיפוט = 3). ברירות מחדל 60 / 400 / 1500.
//   RIKI_MONTH_USD      תקרת הוצאה חודשית בדולרים. ברירת מחדל 30.
//   RIKI_DATA_URL       מאיפה לקרוא את נתוני הנושאים. {course} מוחלף במזהה הקורס.
//   RIKI_ORIGINS        כתובות אתר נוספות שמותר להן לפנות (מופרדות בפסיק).
//   RIKI_SALT           לא חובה. מלח לגיבוב מזהי מכשיר וכתובות רשת.
// SUPABASE_DB_URL ו-SUPABASE_SERVICE_ROLE_KEY מוגדרים אוטומטית בכל פרויקט Supabase.

import Anthropic from 'npm:@anthropic-ai/sdk@1.18.0';
import postgres from 'npm:postgres@3.4.5';
import {
  Fail, parseRequest, lookup, originAllowed, corsHeaders, quotaError, parseJSON, costUSD,
  rikiSystem, turnMessages, cleanTurn, TURN_SCHEMA,
  quizPrompt, QUIZ_SCHEMA, holesPrompt, HOLES_SCHEMA, gradePrompt, GRADE_SCHEMA,
  verdict, emptyVerdict, type RikiData, type Ctx, type Req,
} from './logic.ts';

const env = (k: string, d = '') => (Deno.env.get(k) ?? '').trim() || d;
const num = (k: string, d: number) => { const v = Number(env(k)); return Number.isFinite(v) && v > 0 ? v : d; };

const KEY = env('ANTHROPIC_API_KEY');
const MODEL = env('RIKI_MODEL', 'claude-opus-5-5');
const JUDGE_MODEL = env('RIKI_JUDGE_MODEL', MODEL);
const LIMIT_DEVICE = num('RIKI_LIMIT_DEVICE', 60);
const LIMIT_IP = num('RIKI_LIMIT_IP', 400);
const LIMIT_DAY = num('RIKI_LIMIT_DAY', 1500);
const MONTH_USD = num('RIKI_MONTH_USD', 30);
const DATA_URL = env('RIKI_DATA_URL', 'https://yaligolan27.github.io/space-campus/{course}/riki/data.json');
const EXTRA_ORIGINS = env('RIKI_ORIGINS').split(',').map((s) => s.trim()).filter(Boolean);
const SALT = env('RIKI_SALT') || env('SUPABASE_SERVICE_ROLE_KEY').slice(-24) || 'riki';
const FEATURE = 'riki';
const COST = { turn: 1, judge: 3 } as const;

const anthropic = KEY ? new Anthropic({ apiKey: KEY, maxRetries: 1 }) : null;
const DB_URL = env('SUPABASE_DB_URL');
const sql = DB_URL ? postgres(DB_URL, { prepare: false, max: 2, idle_timeout: 20, connect_timeout: 8 }) : null;

// ---------------------------------------------------------------- topic data (from the published site)
const cache = new Map<string, { at: number; data: RikiData }>();
async function courseData(course: string): Promise<RikiData> {
  const hit = cache.get(course);
  if (hit && Date.now() - hit.at < 10 * 60 * 1000) return hit.data;
  try {
    const r = await fetch(DATA_URL.replace('{course}', course), { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error('http ' + r.status);
    const data = (await r.json()) as RikiData;
    if (!data || !Array.isArray(data.chapters) || !Array.isArray(data.personas)) throw new Error('shape');
    cache.set(course, { at: Date.now(), data });
    return data;
  } catch (e) {
    if (hit) return hit.data;                          // stale is better than nothing
    console.error('riki data', String(e));
    throw new Fail(String(e).includes('404') ? 'unknown_topic' : 'upstream', 502, 'topic data');
  }
}

// ---------------------------------------------------------------- quota
async function hash(s: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(SALT + ':' + s));
  return Array.from(new Uint8Array(d).slice(0, 10), (b) => b.toString(16).padStart(2, '0')).join('');
}
async function whos(req: Request, device: string): Promise<string[]> {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('cf-connecting-ip') || 'unknown';
  return ['d:' + (await hash(device)), 'i:' + (await hash(ip))];
}
async function take(ids: string[], cost: number): Promise<number> {
  if (!sql) throw new Fail('not_configured', 503, 'no database');
  const [row] = await sql`select campus_private.ai_take(${FEATURE}, ${ids}::text[], ${[LIMIT_DEVICE, LIMIT_IP]}::integer[], ${cost}, ${LIMIT_DAY}, ${MONTH_USD}) as left`;
  const left = Number(row.left);
  const q = quotaError(left);
  if (q) throw q;
  return left;
}
async function record(ids: string[], u: { input: number; output: number; usd: number }) {
  if (!sql) return;
  try {
    await sql`select campus_private.ai_record(${FEATURE}, ${ids}::text[], ${u.input}, ${u.output}, ${u.usd})`;
  } catch (e) { console.error('riki record', String(e)); }
}

// ---------------------------------------------------------------- Claude
type Ask = { model: string; system: string; messages: { role: 'user' | 'assistant'; content: string }[]; schema: object; effort: 'low' | 'medium' | 'high'; max: number; timeout: number };
async function ask(a: Ask, spent: { input: number; output: number; usd: number }): Promise<unknown> {
  if (!anthropic) throw new Fail('not_configured', 503);
  // server-side fallback: if a safety classifier declines, the API retries on another model inside the same call (not on Haiku)
  const fallback = !a.model.startsWith('claude-haiku');
  const params: Record<string, unknown> = {
    model: a.model,
    max_tokens: a.max,
    system: a.system,
    messages: a.messages,
    output_config: { effort: a.effort, format: { type: 'json_schema', schema: a.schema } },
    cache_control: { type: 'ephemeral' },
  };
  if (fallback) { params.betas = ['server-side-fallback-2026-07-01']; params.fallbacks = 'default'; }
  let res;
  try {
    // deno-lint-ignore no-explicit-any
    res = await (anthropic.beta.messages.create as any)(params, { timeout: a.timeout });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) { console.error('riki key', e.status); throw new Fail('not_configured', 503, 'api key rejected'); }
    if (e instanceof Anthropic.RateLimitError) throw new Fail('upstream', 503, 'rate limited');
    if (e instanceof Anthropic.APIConnectionTimeoutError) throw new Fail('timeout', 504);
    if (e instanceof Anthropic.APIError) { console.error('riki api', e.status, e.message); throw new Fail('upstream', 502); }
    throw e;
  }
  const u = costUSD(String(res.model || a.model), res.usage || {});
  spent.input += u.input; spent.output += u.output; spent.usd += u.usd;
  if (res.stop_reason === 'refusal') throw new Fail('refused', 422);
  // deno-lint-ignore no-explicit-any
  const text = (res.content || []).filter((b: any) => b.type === 'text').map((b: any) => b.text).join('');
  return parseJSON(text);
}

// ---------------------------------------------------------------- actions
async function status(req: Request, r: Req) {
  const model = MODEL;
  if (!anthropic) return { ready: false, why: 'not_configured', model };
  if (!sql) return { ready: false, why: 'not_configured', model };
  const ids = await whos(req, r.device);
  const [s] = await sql`select * from campus_private.ai_status(${FEATURE}, ${ids[0]})`;
  const left = Math.max(0, LIMIT_DEVICE - Number(s.who_calls));
  if (Number(s.month_usd) >= MONTH_USD) return { ready: false, why: 'quota_month', model, left: 0 };
  if (Number(s.day_calls) >= LIMIT_DAY) return { ready: false, why: 'quota_day', model, left: 0 };
  if (left < COST.turn) return { ready: false, why: 'quota_device', model, left };
  return { ready: true, model, left };
}

async function turn(req: Request, r: Req, x: Ctx) {
  const ids = await whos(req, r.device);
  const left = await take(ids, COST.turn);
  const spent = { input: 0, output: 0, usd: 0 };
  try {
    const out = await ask({
      model: MODEL, system: rikiSystem(x), messages: turnMessages(r.history, r.notebook, r.message),
      schema: TURN_SCHEMA, effort: 'low', max: 3000, timeout: 60000,
    }, spent);
    return { ...cleanTurn(out), left };
  } finally { await record(ids, spent); }
}

async function judge(req: Request, r: Req, x: Ctx) {
  if (!r.history.some((h) => h.who === 'me')) return emptyVerdict(x);
  const ids = await whos(req, r.device);
  await take(ids, COST.judge);
  const spent = { input: 0, output: 0, usd: 0 };
  const user = (text: string) => [{ role: 'user' as const, content: text }];
  try {
    const rikiAnswers = ask({
      model: MODEL, system: 'את ריקי, סטודנטית שעונה על בוחן רק ממה שכתוב במחברת שלה.', messages: user(quizPrompt(x, r.notebook)),
      schema: QUIZ_SCHEMA, effort: 'low', max: 3000, timeout: 70000,
    }, spent);
    const holes = ask({
      model: JUDGE_MODEL, system: 'אתה שופט הוגן וקפדני של הסברים בקורס לימודי. אתה מחזיר רק את מה שהתבקשת.', messages: user(holesPrompt(x, r.history)),
      schema: HOLES_SCHEMA, effort: 'medium', max: 6000, timeout: 110000,
    }, spent);
    holes.catch(() => {});                             // handled below; avoids an unhandled rejection if the quiz call fails first
    const answers = await rikiAnswers;
    const list = Array.isArray((answers as { answers?: unknown[] })?.answers) ? (answers as { answers: unknown[] }).answers.map(String) : [];
    const graded = ask({
      model: JUDGE_MODEL, system: 'אתה בודק בוחן. אתה מחזיר רק את מה שהתבקשת.', messages: user(gradePrompt(x, list)),
      schema: GRADE_SCHEMA, effort: 'low', max: 2000, timeout: 70000,
    }, spent);
    const [j, g] = await Promise.all([holes, graded]);
    return verdict(x, r.history, answers, j, g);
  } finally { await record(ids, spent); }
}

// ---------------------------------------------------------------- HTTP
Deno.serve(async (req) => {
  const origin = req.headers.get('origin');
  const cors = corsHeaders(origin, EXTRA_ORIGINS);
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: { ...cors, 'content-type': 'application/json; charset=utf-8' } });

  if (req.method === 'OPTIONS') return new Response(null, { status: originAllowed(origin, EXTRA_ORIGINS) ? 204 : 403, headers: cors });
  if (req.method !== 'POST') return json({ error: 'bad_request', message: 'POST only' }, 405);
  if (!originAllowed(origin, EXTRA_ORIGINS)) return json({ error: 'origin' }, 403);

  try {
    const len = Number(req.headers.get('content-length') || 0);
    if (len > 120_000) throw new Fail('too_long', 413);
    const text = await req.text();
    if (text.length > 120_000) throw new Fail('too_long', 413);
    let body: unknown;
    try { body = JSON.parse(text); } catch { throw new Fail('bad_request', 400, 'json'); }
    const r = parseRequest(body);
    if (r.action === 'status') return json(await status(req, r));
    if (!anthropic) throw new Fail('not_configured', 503);
    const x = lookup(await courseData(r.course), r);
    return json(r.action === 'turn' ? await turn(req, r, x) : await judge(req, r, x));
  } catch (e) {
    if (e instanceof Fail) return json({ error: e.code, message: e.message !== e.code ? e.message : undefined }, e.status);
    console.error('riki', e instanceof Error ? e.stack : String(e));
    return json({ error: 'upstream' }, 500);
  }
});
