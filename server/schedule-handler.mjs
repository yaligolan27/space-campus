/* GET /api/apollo-schedule : the course schedule for the schedule page (/apollo-system/schedule/).

   Where the schedule comes from (environment variables, set in the Vercel project, never in the repo):
     APOLLO_CALENDAR_ICS        the course calendar's iCal address. Easiest: Google Calendar > settings of the calendar >
                                "Secret address in iCal format" (works for a private calendar, nothing to install).
     APOLLO_CALENDAR_ID +       instead of the iCal address, for changes that show up the same second: the calendar id, and
     GOOGLE_SERVICE_ACCOUNT     the JSON key of a Google service account the calendar is shared with ("See all event details").
     nothing set                a sample schedule (same rhythm as the real course, book topics only), marked as a sample.
   A second layer, for the course staff only (optional):
     APOLLO_CALENDAR_STAFF_ICS  the iCal address of the staff calendar (staff meetings the trainees must not see), or
     APOLLO_CALENDAR_STAFF_ID   its calendar id, read with the same GOOGLE_SERVICE_ACCOUNT.
                                Its events are added to the answer ONLY for an admin, a senior commander or a personal commander
                                (the role campus.course_access() reports), each marked staff: true. A trainee or a lecturer never
                                receives them, and their answer does not say whether such a calendar exists. It needs the google
                                gate: in code and public modes nobody is identified, so the layer is never sent.
   Who may see it (APOLLO_SCHEDULE_ACCESS):
     google  (the default)      only people signed in with Google who belong to the course: an approved trainee, its staff,
                                or an admin (campus.course_access()). The page sends the sign-in token as "Authorization: Bearer ...";
                                server/supabase-auth.mjs checks it. Optional SUPABASE_URL / SUPABASE_PUBLISHABLE_KEY
                                (defaults: the campus project, both public values).
     code                       a course code (APOLLO_SCHEDULE_CODE), sent in the x-course-code header.
     public                     anyone (only if the calendar holds nothing but unclassified wording).
     Older settings still work: APOLLO_SCHEDULE_PUBLIC=1 means public, APOLLO_SCHEDULE_CODE alone means code.
     Nothing about a real calendar is served without passing the gate (fails closed); code mode without a code is refused.
   Optional: APOLLO_COURSE_START=YYYY-MM-DD (the first day of the course, any day of the week) and APOLLO_COURSE_WEEKS (default 4) to number the course weeks.

   Freshness: the page asks every minute while it is open. Google is read at most every 20 seconds per server instance. */
import { createHash, createSign, timingSafeEqual } from 'node:crypto';
import { eventsFromIcs, eventsFromGoogleApi, sampleIcs, sampleCourse, sortEvents, versionOf } from './schedule-core.mjs';
import { checkMember } from './supabase-auth.mjs';

const UPSTREAM_TTL_MS = 20000;
const DAY = 86400000;
const caches = { course: { key: '', at: 0, data: null, pending: null }, staff: { key: '', at: 0, data: null, pending: null } };
/* Who gets the staff layer: the roles campus.course_access() can report, minus 'trainee' and 'lecturer'. */
const STAFF_ROLES = new Set(['admin', 'lead', 'commander']);
export const seesStaffLayer = role => STAFF_ROLES.has(String(role || ''));
const token = { value: '', exp: 0 };

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'authorization, x-course-code',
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

export function accessMode(env = {}) {
  const a = String(env.APOLLO_SCHEDULE_ACCESS || '').trim().toLowerCase();
  if (a === 'google' || a === 'code' || a === 'public') return a;
  if (env.APOLLO_SCHEDULE_PUBLIC === '1') return 'public';
  if (env.APOLLO_SCHEDULE_CODE) return 'code';
  return 'google';
}

function windowAround(nowMs) { return { from: nowMs - 45 * DAY, to: nowMs + 150 * DAY }; }

/* The iCal address as pasted into the Vercel settings, made usable. Copying it from Google Calendar in a right-to-left
   language often brings invisible direction marks with it (U+200E, U+200F, U+202A..U+202E, U+2066..U+2069), and people
   sometimes paste it inside quotes or with the label beside it. A URL parser rejects all of that ("Failed to parse URL").
   Keeps only the first http(s) or webcal(s) address found; '' when there is none. */
const INVISIBLE = /[\u00AD\u061C\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u2069\uFEFF]/g;
export function cleanCalendarAddress(raw) {
  const s = String(raw || '').replace(INVISIBLE, '').replace(/\u00A0/g, ' ');
  const m = s.match(/(?:webcals?|https?):\/\/[^\s"'<>`]+/i);
  if (!m) return '';
  const u = m[0].replace(/^webcals?:\/\//i, 'https://').replace(/[.,;)\]]+$/, '');
  try { return new URL(u).href; } catch { return ''; }
}

/* What is wrong with an address that could not be used, without writing any of it to the log: the address is a secret. */
export function describeCalendarAddress(raw) {
  const s = String(raw || ''), first = s.codePointAt(0);
  const flags = [`length ${s.length}`];
  if (first !== undefined && !/[a-z]/i.test(s[0])) flags.push(`starts with U+${first.toString(16).toUpperCase().padStart(4, '0')}`);
  if (new RegExp(INVISIBLE.source).test(s)) flags.push('has invisible characters');
  flags.push(/calendar\.google\.com/i.test(s) ? 'google calendar host' : 'no google calendar host');
  if (/\/public\//i.test(s)) flags.push('public address');
  if (/\/private-/i.test(s)) flags.push('secret address');
  if (!/:\/\//.test(s)) flags.push('no scheme');
  return flags.join(', ');
}

async function fetchIcs(url, w) {
  if (!url) throw Object.assign(new Error('the calendar address is not a web address'), { code: 'calendar_address_invalid' });
  const r = await fetch(url, { headers: { Accept: 'text/calendar, text/plain;q=0.9' }, redirect: 'follow', signal: AbortSignal.timeout(9000) });
  if (!r.ok) {
    const hint = r.status === 404 && /\/public\//i.test(url) ? ' (a public address of a private calendar: use the secret address)' : '';
    throw Object.assign(new Error(`calendar answered ${r.status}${hint}`), { code: r.status === 404 ? 'calendar_not_found' : 'calendar_unreachable' });
  }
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

/* Where a layer is read from: { mode, target } or null when it is not set. */
function sourceOf(env, layer) {
  const ics = layer === 'staff' ? env.APOLLO_CALENDAR_STAFF_ICS : env.APOLLO_CALENDAR_ICS;
  const id = layer === 'staff' ? env.APOLLO_CALENDAR_STAFF_ID : env.APOLLO_CALENDAR_ID;
  if (id && env.GOOGLE_SERVICE_ACCOUNT) return { mode: 'google-api', target: id };
  /* A set but unusable address still counts as set: the gate stays closed and the read fails with calendar_address_invalid. */
  return ics ? { mode: 'ics', target: cleanCalendarAddress(ics), raw: ics } : null;
}

/* Read one layer's calendar, at most once per UPSTREAM_TTL_MS; concurrent requests share one read. Each layer has its own cache. */
async function readCalendar(env, nowMs, layer = 'course') {
  const src = sourceOf(env, layer), cache = caches[layer];
  const key = src.mode + '|' + src.target;
  if (cache.key === key && cache.data && nowMs - cache.at < UPSTREAM_TTL_MS) return cache.data;
  if (cache.key === key && cache.pending) return cache.pending;
  const w = windowAround(nowMs);
  cache.key = key;
  cache.pending = (src.mode === 'ics' ? fetchIcs(src.target, w) : fetchGoogleApi(src.target, env.GOOGLE_SERVICE_ACCOUNT, w))
    .then(events => {
      cache.data = { mode: src.mode, events, fetchedAt: new Date().toISOString(), range: { from: new Date(w.from).toISOString(), to: new Date(w.to).toISOString() } };
      cache.at = Date.now();
      return cache.data;
    })
    .finally(() => { cache.pending = null; });
  return cache.pending;
}

/* The staff layer for one answer: { state, events }. state: 'on', 'unset' (no staff calendar yet) or 'error' (it could not be
   read just now; the trainees' schedule is still served). The keys get a prefix, so an event copied between the two calendars
   stays two events on the page. */
async function staffLayer(env, nowMs) {
  if (!sourceOf(env, 'staff')) return { state: 'unset', events: [] };
  try {
    const cal = await readCalendar(env, nowMs, 'staff');
    return { state: 'on', events: cal.events.map(e => ({ ...e, key: 'staff:' + e.key, staff: true })) };
  } catch (err) {
    const why = err && err.code === 'calendar_address_invalid' ? ` (APOLLO_CALENDAR_STAFF_ICS: ${describeCalendarAddress(env.APOLLO_CALENDAR_STAFF_ICS)})` : '';
    console.error('[apollo-schedule] staff calendar', (err && err.message) + why);
    return { state: 'error', events: [] };
  }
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
  const hasCalendar = !!sourceOf(env, 'course');
  const access = accessMode(env);
  const code = env.APOLLO_SCHEDULE_CODE || '';
  let who = null;   // set only by the google gate: the one mode that knows who is asking

  /* ?sample=1 always answers with the sample (the page's "show the sample" link, and tests). */
  const url = new URL(request.url);
  if (!hasCalendar || url.searchParams.get('sample') === '1') {
    return json(200, sampleBody(nowMs, { connected: hasCalendar, access }), 'public, max-age=60, s-maxage=300');
  }
  if (access === 'code') {
    if (!code) return json(503, { ok: false, error: 'setup_incomplete' });
    const given = request.headers.get('x-course-code');
    if (!codeMatches(given, code)) {
      if (given) await new Promise(r => setTimeout(r, 600));   // slows down guessing
      return json(401, { ok: false, need: 'code', needCode: true, wrongCode: !!given });
    }
  } else if (access === 'google') {
    try { who = await checkMember(request.headers.get('authorization'), env); }
    catch (err) {
      console.error('[apollo-schedule] sign-in check', err && err.message);
      return json(err && err.status === 503 ? 503 : 502, { ok: false, error: (err && err.code) || 'auth_backend_unreachable' });
    }
    if (!who.ok) return json(who.status, { ok: false, need: 'google', reason: who.reason, ...(who.email ? { email: who.email } : {}) });
  }
  try {
    const cal = await readCalendar(env, nowMs);
    const staff = who && seesStaffLayer(who.role) ? await staffLayer(env, nowMs) : null;
    const events = staff && staff.events.length ? sortEvents([...cal.events, ...staff.events]) : cal.events;
    return json(200, {
      ok: true, source: 'calendar', mode: cal.mode, generatedAt: new Date(nowMs).toISOString(), fetchedAt: cal.fetchedAt,
      tz: 'Asia/Jerusalem', course: courseFromEnv(env), range: cal.range, events, version: versionOf(events), access,
      ...(staff ? { staffLayer: staff.state } : {}),
    });
  } catch (err) {
    const why = err && err.code === 'calendar_address_invalid' ? ` (APOLLO_CALENDAR_ICS: ${describeCalendarAddress(env.APOLLO_CALENDAR_ICS)})` : '';
    console.error('[apollo-schedule]', (err && err.message) + why);
    return json(502, { ok: false, error: (err && err.code) || 'calendar_unreachable' });
  }
}
