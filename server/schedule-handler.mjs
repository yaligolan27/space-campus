/* GET /api/apollo-schedule : the course schedule for the schedule page (/apollo-system/schedule/).

   Where the schedule comes from (environment variables, set in the Vercel project, never in the repo):
     APOLLO_CALENDAR_ICS        the course calendar's iCal address. Easiest: Google Calendar > settings of the calendar >
                                "Secret address in iCal format" (works for a private calendar, nothing to install).
     APOLLO_CALENDAR_ID +       instead of the iCal address, for changes that show up the same second: the calendar id, and
     GOOGLE_SERVICE_ACCOUNT     the JSON key of a Google service account the calendar is shared with ("See all event details").
     nothing set                a sample schedule (same rhythm as the real course, book topics only), marked as a sample.
   Who may see it:
     APOLLO_SCHEDULE_CODE       course code. The page sends it in the x-course-code header; without it only the sample is served.
     APOLLO_SCHEDULE_PUBLIC=1   no code (only if the calendar holds nothing but unclassified wording).
     A real calendar with neither set is NOT served (fail closed), so connecting a calendar can never publish it by accident.
   Optional: APOLLO_COURSE_START=YYYY-MM-DD (a Sunday) and APOLLO_COURSE_WEEKS (default 4) to number the course weeks.

   Freshness: the page asks every minute while it is open. Google is read at most every 20 seconds per server instance. */
import { createHash, createSign, timingSafeEqual } from 'node:crypto';
import { eventsFromIcs, eventsFromGoogleApi, sampleIcs, sampleCourse, versionOf } from './schedule-core.mjs';

const UPSTREAM_TTL_MS = 20000;
const DAY = 86400000;
const cache = { key: '', at: 0, data: null, pending: null };
const token = { value: '', exp: 0 };

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'x-course-code',
  'Access-Control-Max-Age': '86400',
};

function json(status, body, cacheControl = 'private, no-store') {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cacheControl, 'X-Robots-Tag': 'noindex', ...CORS },
  });
}

const digest = s => createHash('sha256').update(String(s).trim().toLowerCase()).digest();
function codeMatches(given, expected) {
  if (!given || !expected) return false;
  return timingSafeEqual(digest(given), digest(expected));
}

function windowAround(nowMs) { return { from: nowMs - 45 * DAY, to: nowMs + 150 * DAY }; }

async function fetchIcs(url, w) {
  const u = url.replace(/^webcals?:\/\//i, 'https://');
  const r = await fetch(u, { headers: { Accept: 'text/calendar, text/plain;q=0.9' }, redirect: 'follow', signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw Object.assign(new Error(`calendar answered ${r.status}`), { code: r.status === 404 ? 'calendar_not_found' : 'calendar_unreachable' });
  const text = await r.text();
  if (!/BEGIN:VCALENDAR/.test(text)) throw Object.assign(new Error('not an iCal feed'), { code: 'calendar_not_ical' });
  return eventsFromIcs(text, w.from, w.to);
}

async function googleToken(saJson) {
  if (token.value && Date.now() < token.exp - 60000) return token.value;
  const sa = typeof saJson === 'string' ? JSON.parse(saJson) : saJson;
  const now = Math.floor(Date.now() / 1000);
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({
    iss: sa.client_email, scope: 'https://www.googleapis.com/auth/calendar.readonly',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
  });
  const jwt = unsigned + '.' + createSign('RSA-SHA256').update(unsigned).sign(sa.private_key).toString('base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
    signal: AbortSignal.timeout(9000),
  });
  if (!r.ok) throw Object.assign(new Error(`google token ${r.status}`), { code: 'google_auth_failed' });
  const t = await r.json();
  token.value = t.access_token;
  token.exp = Date.now() + (t.expires_in || 3600) * 1000;
  return token.value;
}

async function fetchGoogleApi(calendarId, saJson, w) {
  const access = await googleToken(saJson);
  const items = [];
  let pageToken = '';
  for (let page = 0; page < 10; page++) {
    const q = new URLSearchParams({
      singleEvents: 'true', orderBy: 'startTime', maxResults: '2500', showDeleted: 'false',
      timeMin: new Date(w.from).toISOString(), timeMax: new Date(w.to).toISOString(),
      fields: 'nextPageToken,items(id,iCalUID,status,summary,location,description,start,end,created,updated,recurringEventId,originalStartTime)',
    });
    if (pageToken) q.set('pageToken', pageToken);
    const r = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events?${q}`, {
      headers: { Authorization: `Bearer ${access}` }, signal: AbortSignal.timeout(9000),
    });
    if (!r.ok) throw Object.assign(new Error(`google calendar ${r.status}`), { code: r.status === 404 ? 'calendar_not_found' : 'calendar_unreachable' });
    const body = await r.json();
    items.push(...(body.items || []));
    if (!body.nextPageToken) break;
    pageToken = body.nextPageToken;
  }
  return eventsFromGoogleApi(items, w.from, w.to);
}

function courseFromEnv(env) {
  const start = /^\d{4}-\d{2}-\d{2}$/.test(env.APOLLO_COURSE_START || '') ? env.APOLLO_COURSE_START : null;
  if (!start) return null;
  const weeks = Math.min(Math.max(parseInt(env.APOLLO_COURSE_WEEKS || '4', 10) || 4, 1), 52);
  return { start, weeks };
}

/* Read the configured calendar, at most once per UPSTREAM_TTL_MS; concurrent requests share one read. */
async function readCalendar(env, nowMs) {
  const mode = env.APOLLO_CALENDAR_ID && env.GOOGLE_SERVICE_ACCOUNT ? 'google-api' : 'ics';
  const key = mode + '|' + (mode === 'ics' ? env.APOLLO_CALENDAR_ICS : env.APOLLO_CALENDAR_ID);
  if (cache.key === key && cache.data && nowMs - cache.at < UPSTREAM_TTL_MS) return cache.data;
  if (cache.key === key && cache.pending) return cache.pending;
  const w = windowAround(nowMs);
  cache.key = key;
  cache.pending = (mode === 'ics' ? fetchIcs(env.APOLLO_CALENDAR_ICS, w) : fetchGoogleApi(env.APOLLO_CALENDAR_ID, env.GOOGLE_SERVICE_ACCOUNT, w))
    .then(events => {
      cache.data = { mode, events, fetchedAt: new Date().toISOString(), range: { from: new Date(w.from).toISOString(), to: new Date(w.to).toISOString() } };
      cache.at = Date.now();
      return cache.data;
    })
    .finally(() => { cache.pending = null; });
  return cache.pending;
}

function sampleBody(nowMs, extra = {}) {
  const w = windowAround(nowMs);
  const events = eventsFromIcs(sampleIcs(nowMs), w.from, w.to);
  return {
    ok: true, source: 'sample', mode: 'sample', generatedAt: new Date(nowMs).toISOString(), fetchedAt: new Date(nowMs).toISOString(),
    tz: 'Asia/Jerusalem', course: sampleCourse(nowMs), events, version: versionOf(events), ...extra,
  };
}

export async function handle(request, env = {}) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (request.method !== 'GET' && request.method !== 'HEAD') return json(405, { ok: false, error: 'method_not_allowed' });
  const nowMs = Date.now();
  const hasCalendar = !!(env.APOLLO_CALENDAR_ICS || (env.APOLLO_CALENDAR_ID && env.GOOGLE_SERVICE_ACCOUNT));
  const isPublic = env.APOLLO_SCHEDULE_PUBLIC === '1';
  const code = env.APOLLO_SCHEDULE_CODE || '';

  /* ?sample=1 always answers with the sample (the page's "show the sample" link, and tests). */
  const url = new URL(request.url);
  if (!hasCalendar || url.searchParams.get('sample') === '1') {
    return json(200, sampleBody(nowMs, { connected: hasCalendar }), 'public, max-age=60, s-maxage=300');
  }
  if (!isPublic && !code) return json(503, { ok: false, error: 'setup_incomplete' });
  if (!isPublic) {
    const given = request.headers.get('x-course-code');
    if (!codeMatches(given, code)) {
      if (given) await new Promise(r => setTimeout(r, 600));   // slows down guessing
      return json(401, { ok: false, needCode: true, wrongCode: !!given });
    }
  }
  try {
    const cal = await readCalendar(env, nowMs);
    return json(200, {
      ok: true, source: 'calendar', mode: cal.mode, generatedAt: new Date(nowMs).toISOString(), fetchedAt: cal.fetchedAt,
      tz: 'Asia/Jerusalem', course: courseFromEnv(env), range: cal.range, events: cal.events, version: versionOf(cal.events),
    });
  } catch (err) {
    console.error('[apollo-schedule]', err && err.message);
    return json(502, { ok: false, error: (err && err.code) || 'calendar_unreachable' });
  }
}
