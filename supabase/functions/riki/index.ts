// ריקי: שירות ה-AI של "מלמדים את ריקי" (Supabase Edge Function).
// הדפדפן שולח לכאן את השיחה; השירות מחזיק את מפתח Anthropic (סוד בצד שרת בלבד), בודק מי פונה ותקרות שימוש,
// ומחזיר את התגובה של ריקי או את דוח השופט. שום תוכן שיחה לא נשמר: רק מונים (ראו המיגרציה campus_ai_usage).
//
// כל פנייה דורשת כניסה: אסימון הגישה של החשבון (Authorization: Bearer ...), שנבדק כאן מול המפתחות הציבוריים של
// הפרויקט (auth.ts), ואחריו בדיקה בבסיס הנתונים שהחשבון רשום ופעיל (campus_private.ai_access). פנייה בלי כניסה
// נדחית לפני שקוראים את גוף הבקשה, ולא מגיעה לבסיס הנתונים או ל-Anthropic. הפריסה עם verify_jwt=false, כי הבדיקה כאן.
//
// הקוד נפרס במלואו (index.ts, logic.ts, auth.ts). הוא לא נטען בזמן ריצה משום מקום אחר.
//
// סודות (Supabase > Edge Functions > Secrets):
//   ANTHROPIC_API_KEY   חובה. בלי מפתח השירות עונה not_configured והעמוד עובד במצב תרגול עצמי.
//   RIKI_MODEL          לא חובה. ברירת מחדל claude-opus-5-5. זול בהרבה: claude-sonnet-5-5 או claude-haiku-5-5.
//   RIKI_JUDGE_MODEL    לא חובה. ברירת מחדל = RIKI_MODEL.
//   RIKI_TALK_MODEL     לא חובה. הדגם של השיחה הקצרה עם הדמויות שעל המסך (action: talk). ברירת מחדל = RIKI_MODEL.
//   RIKI_ACCESS         לא חובה. ריקי נעולה לכל מי שאינו חניך מאושר, סגל או מנהל של הקורס (בקשת המשתמשת, 2026-12-21, לפני
//                       הפצת הקמפוס). רק הערך everyone פותח אותה לכל חשבון רשום ופעיל; כל ערך אחר, גם active הישן, משאיר אותה נעולה.
//   RIKI_LIMIT_USER / RIKI_LIMIT_IP / RIKI_LIMIT_DAY   יחידות ליום (תור שיחה = 1, שיפוט = 3). ברירות מחדל 60 / 400 / 1500.
//                       (RIKI_LIMIT_DEVICE, השם הישן של התקרה האישית, עדיין נקרא אם RIKI_LIMIT_USER לא הוגדר.)
//   RIKI_MONTH_USD      תקרת הוצאה חודשית בדולרים. ברירת מחדל 30.
//   RIKI_DATA_URL       מאיפה לקרוא את נתוני הנושאים: כתובת אחת או כמה, מופרדות בפסיק. {course} מוחלף במזהה הקורס.
//   RIKI_ORIGINS        כתובות אתר נוספות שמותר להן לפנות (מופרדות בפסיק).
//   RIKI_SALT           לא חובה. מלח לגיבוב מזהי חשבון וכתובות רשת.
// SUPABASE_URL, SUPABASE_DB_URL ו-SUPABASE_SERVICE_ROLE_KEY מוגדרים אוטומטית בכל פרויקט Supabase.

import Anthropic from 'npm:@anthropic-ai/sdk@1.18.0';
import postgres from 'npm:postgres@3.4.5';
import {
  Fail, parseRequest, lookup, originAllowed, corsHeaders, quotaError, parseJSON, costUSD, dataUrls, dataHeaders,
  rikiSystem, turnMessages, cleanTurn, TURN_SCHEMA,
  talkSystem, talkMessages, talkTopic, cleanTalk, TALK_SCHEMA,
  quizPrompt, QUIZ_SCHEMA, holesPrompt, HOLES_SCHEMA, gradePrompt, GRADE_SCHEMA,
  verdict, emptyVerdict, type RikiData, type Ctx, type Req,
} from './logic.ts';
import { AuthFail, bearer, importKeys, tokenKid, verifyJwt, accessProblem, type Keys, type Claims, type Access } from './auth.ts';

const env = (k: string, d = '') => (Deno.env.get(k) ?? '').trim() || d;
const num = (k: string, d: number) => { const v = Number(env(k)); return Number.isFinite(v) && v > 0 ? v : d; };

const KEY = env('ANTHROPIC_API_KEY');
const MODEL = env('RIKI_MODEL', 'claude-opus-5-5');
const JUDGE_MODEL = env('RIKI_JUDGE_MODEL', MODEL);
const TALK_MODEL = env('RIKI_TALK_MODEL', MODEL);
const LIMIT_USER = num('RIKI_LIMIT_USER', num('RIKI_LIMIT_DEVICE', 60));
const LIMIT_IP = num('RIKI_LIMIT_IP', 400);
const LIMIT_DAY = num('RIKI_LIMIT_DAY', 1500);
const MONTH_USD = num('RIKI_MONTH_USD', 30);
// האתר החי (שתי הכתובות של אותה פריסה). לא GitHub Pages ולא הריפו: השירות לא תלוי בכך שהריפו ציבורי.
const DATA_URL = env('RIKI_DATA_URL', 'https://space-campus.vercel.app/{course}/riki/data.json,https://apollo-course-il.vercel.app/{course}/riki/data.json');
const ACCESS_MODE = env('RIKI_ACCESS', 'member') === 'everyone' ? 'active' : 'member';
const SB_URL = env('SUPABASE_URL').replace(/\/+$/, '');
const ISSUER = SB_URL ? SB_URL + '/auth/v1' : '';      // who signs the sign-in tokens of this project
const EXTRA_ORIGINS = env('RIKI_ORIGINS').split(',').map((s) => s.trim()).filter(Boolean);
const SALT = env('RIKI_SALT') || env('SUPABASE_SERVICE_ROLE_KEY').slice(-24) || 'riki';
const FEATURE = 'riki';
const COST = { turn: 1, judge: 3, talk: 1 } as const;

const anthropic = KEY ? new Anthropic({ apiKey: KEY, maxRetries: 1 }) : null;
const DB_URL = env('SUPABASE_DB_URL');
const sql = DB_URL ? postgres(DB_URL, { prepare: false, max: 2, idle_timeout: 20, connect_timeout: 8 }) : null;

// ---------------------------------------------------------------- who is asking (sign-in is required for everything)
const jwks: { keys: Keys; at: number; pending: Promise<Keys> | null } = { keys: new Map(), at: 0, pending: null };
function loadKeys(force: boolean): Promise<Keys> {
  if (!force && jwks.keys.size && Date.now() - jwks.at < 10 * 60 * 1000) return Promise.resolve(jwks.keys);
  if (jwks.pending) return jwks.pending;
  jwks.pending = (async () => {
    try {
      if (!ISSUER) throw new Error('no SUPABASE_URL');
      const r = await fetch(ISSUER + '/.well-known/jwks.json', { signal: AbortSignal.timeout(6000) });
      if (!r.ok) throw new Error('http ' + r.status);
      const keys = await importKeys(await r.json());
      if (!keys.size) throw new Error('no usable keys');
      jwks.keys = keys; jwks.at = Date.now();
      return keys;
    } catch (e) {
      console.error('riki sign-in keys', String(e));
      if (jwks.keys.size) return jwks.keys;            // the keys we already hold stay good while the keys service is away
      throw new Fail('upstream', 502, 'sign-in keys');
    }
  })().finally(() => { jwks.pending = null; });
  return jwks.pending;
}
// The signed-in person behind the request. Throws 401 sign_in / expired. No database, nothing read from the body.
async function signedIn(req: Request): Promise<Claims> {
  const token = bearer(req.headers.get('authorization'));
  if (!token) throw new Fail('sign_in', 401);
  try {
    let keys = await loadKeys(false);
    const kid = tokenKid(token);
    if (kid && !keys.has(kid) && Date.now() - jwks.at > 60_000) keys = await loadKeys(true);   // the project rotated its keys
    return await verifyJwt(token, keys, ISSUER);
  } catch (e) {
    if (e instanceof AuthFail) throw new Fail(e.code, 401);
    throw e;
  }
}
// Is this account allowed to use Riki in this course? '' = yes. Kept for a minute per account (20 seconds for a "no",
// so finishing the registration opens Riki quickly). Blocking an account closes Riki within a minute.
const allowed = new Map<string, { until: number; problem: string }>();
async function accessOf(who: Claims, course: string): Promise<string> {
  const id = who.sub + '|' + course, now = Date.now();
  const hit = allowed.get(id);
  if (hit && hit.until > now) return hit.problem;
  if (!sql) throw new Fail('not_configured', 503, 'no database');
  const [row] = await sql`select campus_private.ai_access(${who.sub}::uuid, ${course}) as a`;
  const problem = accessProblem(row && (row.a as Access), ACCESS_MODE);
  if (allowed.size > 5000) allowed.clear();
  allowed.set(id, { until: now + (problem ? 20_000 : 60_000), problem });
  return problem;
}
async function mustBeAllowed(who: Claims, course: string) {
  const problem = await accessOf(who, course);
  if (problem) throw new Fail(problem, 403);
}

// ---------------------------------------------------------------- topic data (from the published site)
// The site serves the topic data only to a signed-in, registered account (server/gate.mjs), so the read carries the
// sign-in of the person this request is for. It is called only after that person passed the checks above, and the
// answer is kept for ten minutes for everyone who passes them. A redirect is never followed with a sign-in attached.
const cache = new Map<string, { at: number; data: RikiData }>();
async function courseData(course: string, req: Request): Promise<RikiData> {
  const hit = cache.get(course);
  if (hit && Date.now() - hit.at < 10 * 60 * 1000) return hit.data;
  let last = 'no data url';
  for (const url of dataUrls(DATA_URL, course)) {
    try {
      const r = await fetch(url, { headers: dataHeaders(url, bearer(req.headers.get('authorization'))), redirect: 'manual', signal: AbortSignal.timeout(8000) });
      if (!r.ok) throw new Error('http ' + r.status);
      const data = (await r.json()) as RikiData;
      if (!data || !data.course || data.course.id !== course || !Array.isArray(data.chapters) || !Array.isArray(data.personas)) throw new Error('shape');
      cache.set(course, { at: Date.now(), data });
      return data;
    } catch (e) {
      last = String(e);
      console.error('riki data', url, last);
    }
  }
  if (hit) return hit.data;                            // stale is better than nothing
  throw new Fail(last.includes('404') ? 'unknown_topic' : 'upstream', 502, 'topic data');
}

// ---------------------------------------------------------------- quota (per signed-in account, per network, per day, per month)
async function hash(s: string): Promise<string> {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(SALT + ':' + s));
  return Array.from(new Uint8Array(d).slice(0, 10), (b) => b.toString(16).padStart(2, '0')).join('');
}
async function whos(req: Request, who: Claims): Promise<string[]> {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('cf-connecting-ip') || 'unknown';
  return ['u:' + (await hash(who.sub)), 'i:' + (await hash(ip))];
}
async function take(ids: string[], cost: number): Promise<number> {
  if (!sql) throw new Fail('not_configured', 503, 'no database');
  const [row] = await sql`select campus_private.ai_take(${FEATURE}, ${ids}::text[], ${[LIMIT_USER, LIMIT_IP]}::integer[], ${cost}, ${LIMIT_DAY}, ${MONTH_USD}) as left`;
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
async function status(req: Request, r: Req, who: Claims) {
  const model = MODEL;
  if (!anthropic) return { ready: false, why: 'not_configured', model };
  if (!sql) return { ready: false, why: 'not_configured', model };
  const problem = await accessOf(who, r.course);
  if (problem) return { ready: false, why: problem, model };
  const ids = await whos(req, who);
  const [s] = await sql`select * from campus_private.ai_status(${FEATURE}, ${ids[0]})`;
  const left = Math.max(0, LIMIT_USER - Number(s.who_calls));
  if (Number(s.month_usd) >= MONTH_USD) return { ready: false, why: 'quota_month', model, left: 0 };
  if (Number(s.day_calls) >= LIMIT_DAY) return { ready: false, why: 'quota_day', model, left: 0 };
  if (left < COST.turn) return { ready: false, why: 'quota_device', model, left };
  try { await courseData(r.course, req); } catch (e) { return { ready: false, why: e instanceof Fail ? e.code : 'upstream', model, left }; }   // "connected" only if the topics can be read
  return { ready: true, model, left };
}

async function turn(req: Request, r: Req, x: Ctx, who: Claims) {
  const ids = await whos(req, who);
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

// שיחה קצרה עם ריקי או עם גבאי על המסך. אותן תקרות ואותה הרשאה כמו שיחת לימוד; שום תוכן לא נשמר.
async function talk(req: Request, r: Req, data: RikiData, who: Claims) {
  const t = r.talk!;
  const ids = await whos(req, who);
  const left = await take(ids, COST.talk);
  const spent = { input: 0, output: 0, usd: 0 };
  try {
    const out = await ask({
      model: TALK_MODEL, system: talkSystem(t.agent), messages: talkMessages(t, talkTopic(data, r)),
      schema: TALK_SCHEMA, effort: 'low', max: 3000, timeout: 30000,
    }, spent);
    return { ...cleanTalk(out), left };
  } finally { await record(ids, spent); }
}

async function judge(req: Request, r: Req, x: Ctx, who: Claims) {
  if (!r.history.some((h) => h.who === 'me')) return emptyVerdict(x);
  const ids = await whos(req, who);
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
    const who = await signedIn(req);                   // no sign-in, no service: nothing below runs for an anonymous caller
    const len = Number(req.headers.get('content-length') || 0);
    if (len > 120_000) throw new Fail('too_long', 413);
    const text = await req.text();
    if (text.length > 120_000) throw new Fail('too_long', 413);
    let body: unknown;
    try { body = JSON.parse(text); } catch { throw new Fail('bad_request', 400, 'json'); }
    const r = parseRequest(body);
    if (r.action === 'status') return json(await status(req, r, who));
    if (!anthropic) throw new Fail('not_configured', 503);
    await mustBeAllowed(who, r.course);
    const data = await courseData(r.course, req);
    if (r.action === 'talk') return json(await talk(req, r, data, who));
    const x = lookup(data, r);
    return json(r.action === 'turn' ? await turn(req, r, x, who) : await judge(req, r, x, who));
  } catch (e) {
    if (e instanceof Fail) return json({ error: e.code, message: e.message !== e.code ? e.message : undefined }, e.status);
    console.error('riki', e instanceof Error ? e.stack : String(e));
    return json({ error: 'upstream' }, 500);
  }
});
