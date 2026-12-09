/* Course schedule: the pure part (no network, no secrets), shared by the Vercel function (api/apollo-schedule.mjs),
   the local dev server (tools/dev_server.mjs) and the tests (tools/test_schedule.mjs).

   Every source is turned into the same small event list the page reads:
     { key, title, start, end, allDay, location, desc, created, updated }
   - timed events: start/end are UTC ISO strings; all-day events: 'YYYY-MM-DD' dates, end exclusive (as in iCal)
   - key is stable across edits of an event: the iCal UID, plus the original start for one occurrence of a repeating event,
     so the page can tell "moved" from "new"
   - only these fields leave the server: attendees, organizer e-mails, conference links and the like are dropped. */
import ICAL from './vendor/ical.mjs';

export const TZ = 'Asia/Jerusalem';
const MAX_OCCURRENCES = 4000;

/* ---------- time helpers ---------- */

/* Offset of an IANA zone from UTC at a given instant, in minutes. */
function zoneOffsetMin(tz, ms) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(new Date(ms));
  const v = Object.fromEntries(parts.map(p => [p.type, p.value]));
  const asUtc = Date.UTC(+v.year, +v.month - 1, +v.day, +v.hour, +v.minute, +v.second);
  return Math.round((asUtc - ms) / 60000);
}

/* Wall-clock time in a zone -> epoch ms. Two passes handle the DST edges. */
export function wallToUtc(y, mo, d, h, mi, s, tz = TZ) {
  const guess = Date.UTC(y, mo - 1, d, h, mi, s || 0);
  let ms = guess - zoneOffsetMin(tz, guess) * 60000;
  ms = guess - zoneOffsetMin(tz, ms) * 60000;
  return ms;
}

/* Calendar date (in the zone) of an instant: {y, m, d, wd} with wd 0 = Sunday. */
export function zoneDate(ms, tz = TZ) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' }).formatToParts(new Date(ms));
  const v = Object.fromEntries(parts.map(p => [p.type, p.value]));
  return { y: +v.year, m: +v.month, d: +v.day, wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(v.weekday) };
}

const pad = n => String(n).padStart(2, '0');
const isoDate = (y, m, d) => `${y}-${pad(m)}-${pad(d)}`;

function validZone(tz) {
  if (!tz) return false;
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return true; } catch { return false; }
}

/* ICAL.Time -> epoch ms. Floating times, and TZIDs the feed did not define, are read as wall-clock time
   in that TZID when it is a real zone name, otherwise in Israel time (never as UTC). */
function timeToMs(t) {
  if (t.zone === ICAL.Timezone.utcTimezone || (t.zone && t.zone !== ICAL.Timezone.localTimezone && t.zone.tzid !== 'floating')) {
    return t.toUnixTime() * 1000;
  }
  const tz = validZone(t.timezone) ? t.timezone : TZ;
  return wallToUtc(t.year, t.month, t.day, t.hour, t.minute, t.second, tz);
}

/* Compact UTC id of an occurrence, the same for iCal and Google API sources: 20261209T070000Z, or 20261209 for dates. */
function occId(t) {
  if (t.isDate) return `${t.year}${pad(t.month)}${pad(t.day)}`;
  return new Date(timeToMs(t)).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

/* ---------- text ---------- */

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };
export function cleanText(s, max = 600) {
  if (!s) return '';
  let t = String(s)
    .replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|li)>/gi, '\n').replace(/<[^>]+>/g, '')
    .replace(/&(#?\w+);/g, (m, e) => ENT[e] ?? (e[0] === '#' ? String.fromCodePoint(parseInt(e.slice(1), 10) || 32) : m))
    .replace(/\r/g, '').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  if (t.length > max) t = t.slice(0, max - 1).trimEnd() + '…';
  return t;
}

/* ---------- iCal (Google "secret address in iCal format", or a public .ics) ---------- */

export function eventsFromIcs(text, fromMs, toMs) {
  const root = new ICAL.Component(ICAL.parse(text));
  const vevents = root.getAllSubcomponents('vevent');
  const masters = new Map(), exceptions = new Map();
  for (const v of vevents) {
    const uid = v.getFirstPropertyValue('uid') || `nouid-${masters.size + exceptions.size}`;
    if (v.hasProperty('recurrence-id')) {
      if (!exceptions.has(uid)) exceptions.set(uid, []);
      exceptions.get(uid).push(v);
    } else {
      masters.set(uid, v);
    }
  }
  const out = [];
  const push = (comp, uid, startT, endT, recurrenceId) => {
    const status = String(comp.getFirstPropertyValue('status') || '').toUpperCase();
    if (status === 'CANCELLED') return;
    const allDay = !!startT.isDate;
    let start, end;
    if (allDay) {
      start = isoDate(startT.year, startT.month, startT.day);
      const e = endT && endT.compare(startT) > 0 ? endT : startT.clone();
      if (e === startT || e.compare(startT) === 0) e.adjust(1, 0, 0, 0);
      end = isoDate(e.year, e.month, e.day);
      const s0 = Date.UTC(startT.year, startT.month - 1, startT.day), e0 = Date.UTC(e.year, e.month - 1, e.day);
      if (e0 <= fromMs - 86400000 || s0 >= toMs + 86400000) return;
    } else {
      const sMs = timeToMs(startT);
      const eMs = endT ? Math.max(timeToMs(endT), sMs) : sMs;
      if (eMs <= fromMs || sMs >= toMs) return;
      start = new Date(sMs).toISOString();
      end = new Date(eMs).toISOString();
    }
    const created = comp.getFirstPropertyValue('created');
    const updated = comp.getFirstPropertyValue('last-modified');
    out.push({
      key: recurrenceId ? `${uid}|${occId(recurrenceId)}` : uid,
      title: cleanText(comp.getFirstPropertyValue('summary'), 160) || '(ללא כותרת)',
      start, end, allDay,
      location: cleanText(comp.getFirstPropertyValue('location'), 160),
      desc: cleanText(comp.getFirstPropertyValue('description')),
      created: created ? new Date(timeToMs(created)).toISOString() : null,
      updated: updated ? new Date(timeToMs(updated)).toISOString() : null,
    });
  };

  for (const [uid, master] of masters) {
    const ev = new ICAL.Event(master, { exceptions: exceptions.get(uid) || [] });
    if (!ev.isRecurring()) {
      push(master, uid, ev.startDate, ev.endDate, null);
      continue;
    }
    const it = ev.iterator();
    let next, n = 0;
    const span = Math.max(0, (timeToMs(ev.endDate) - timeToMs(ev.startDate)) || 0) + 86400000;
    while ((next = it.next()) && n++ < MAX_OCCURRENCES) {
      const nMs = next.isDate ? Date.UTC(next.year, next.month - 1, next.day) : timeToMs(next);
      if (nMs >= toMs + 2 * 86400000) break;
      if (nMs + span < fromMs - 2 * 86400000) continue;
      const det = ev.getOccurrenceDetails(next);
      push(det.item.component, uid, det.startDate, det.endDate, det.recurrenceId);
    }
  }
  /* Changed single occurrences whose repeating event is not in the feed: show them as they are. */
  for (const [uid, list] of exceptions) {
    if (masters.has(uid)) continue;
    for (const comp of list) {
      const ev = new ICAL.Event(comp);
      push(comp, uid, ev.startDate, ev.endDate, comp.getFirstPropertyValue('recurrence-id'));
    }
  }
  return sortEvents(out);
}

/* ---------- Google Calendar API v3 (events.list with singleEvents=true) ---------- */

export function eventsFromGoogleApi(items, fromMs, toMs) {
  const out = [];
  for (const it of items || []) {
    if (!it || it.status === 'cancelled' || !it.start) continue;
    const allDay = !it.start.dateTime;
    let start, end;
    if (allDay) {
      start = it.start.date;
      end = (it.end && it.end.date) || start;
    } else {
      const sMs = Date.parse(it.start.dateTime), eMs = it.end && it.end.dateTime ? Date.parse(it.end.dateTime) : sMs;
      if (eMs <= fromMs || sMs >= toMs) continue;
      start = new Date(sMs).toISOString();
      end = new Date(Math.max(eMs, sMs)).toISOString();
    }
    const uid = it.iCalUID || it.id;
    let key = uid;
    if (it.recurringEventId && it.originalStartTime) {
      const o = it.originalStartTime;
      key += '|' + (o.dateTime ? new Date(Date.parse(o.dateTime)).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '') : o.date.replace(/-/g, ''));
    }
    out.push({
      key, title: cleanText(it.summary, 160) || '(ללא כותרת)', start, end, allDay,
      location: cleanText(it.location, 160), desc: cleanText(it.description),
      created: it.created || null, updated: it.updated || null,
    });
  }
  return sortEvents(out);
}

/* ---------- shared ---------- */

const startMs = e => (e.allDay ? wallToUtc(+e.start.slice(0, 4), +e.start.slice(5, 7), +e.start.slice(8, 10), 0, 0, 0) : Date.parse(e.start));
export function sortEvents(list) {
  return list.sort((a, b) => startMs(a) - startMs(b) || (a.allDay === b.allDay ? 0 : a.allDay ? -1 : 1) || a.title.localeCompare(b.title, 'he'));
}

/* Short fingerprint of the list, so the page can tell in one comparison whether anything changed. */
export function versionOf(events) {
  let h = 2166136261;
  const s = JSON.stringify(events.map(e => [e.key, e.title, e.start, e.end, e.location, e.desc]));
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36);
}

/* ---------- sample schedule ----------
   Used until the real course calendar is connected. Same rhythm as the real four-week course plan
   (Sunday to Thursday, lunch, short breaks, self-study blocks, weekly debrief), but only unclassified
   book topics; every internal session is just "מפגש פנימי". It starts on the Sunday of last week,
   so "now" always falls in week 2. It is built as an .ics file and goes through the same parser as a real feed. */

const BREAK = 'הפסקה', LUNCH = 'ארוחת צהריים', INNER = 'מפגש פנימי';
const SAMPLE_WEEKS = [
  [ // week 1
    [['10:00', '10:45', 'שיחת פתיחה: מבנה הקורס וסדר היום'], ['10:45', '11:45', INNER], ['11:45', '13:00', LUNCH], ['13:00', '14:00', INNER], ['14:00', '14:45', INNER], ['14:45', '15:05', BREAK], ['15:05', '16:05', 'היכרות עם מערכת הקורס והגרסה הדיגיטלית'], ['16:05', '17:05', INNER], ['17:05', '17:25', BREAK], ['17:25', '18:25', INNER], ['18:25', '19:25', 'איך לומדים בקורס: תרגול יומי וחזרה מרווחת']],
    [['09:00', '10:30', INNER], ['10:30', '10:50', BREAK], ['10:50', '12:20', INNER], ['12:20', '13:35', LUNCH], ['13:35', '14:20', INNER], ['14:20', '15:05', INNER], ['15:05', '15:25', BREAK], ['15:25', '17:10', INNER], ['17:10', '17:30', BREAK], ['17:30', '18:45', INNER]],
    [['09:00', '10:00', 'מכניקה מסלולית: כוחות וכבידה'], ['10:00', '11:00', 'מערכות זמנים ומושגי יסוד בלוויינות'], ['11:00', '11:20', BREAK], ['11:20', '12:20', 'מאפייני מסלול: האלמנטים המסלוליים'], ['12:20', '13:35', LUNCH], ['13:35', '14:35', INNER], ['14:35', '15:35', INNER], ['15:35', '15:55', BREAK], ['15:55', '16:55', INNER], ['16:55', '17:40', INNER], ['17:40', '18:00', BREAK], ['18:00', '18:45', INNER]],
    [['09:00', '10:00', 'חישה מרחוק: מבוא והיסטוריה'], ['10:00', '11:00', 'שידור וקליטה'], ['11:00', '11:20', BREAK], ['11:20', '12:20', 'סביבת החלל, גרר ופעילות השמש'], ['12:20', '13:35', LUNCH], ['13:35', '14:35', 'מבוא לתחנת הקרקע'], ['14:35', '15:35', INNER], ['15:35', '15:55', BREAK], ['15:55', '17:40', 'ע"ע לוויינות בסיסית: מכניקה, זמנים, מאפייני מסלול וסביבת החלל', 'חומר: פרקים 1, 2, 6 ו-7 בגרסה הדיגיטלית, ותרגול יומי.'], ['17:40', '18:00', BREAK], ['18:00', '19:00', 'שיחת מפקד']],
    [['09:00', '09:45', 'מערכות צירים'], ['09:45', '10:45', 'מכניקת מסלולים קפלריאנים'], ['10:45', '11:05', BREAK], ['11:05', '12:05', 'סוגי מסלולים והתאמתם למשימה'], ['12:05', '13:20', LUNCH], ['13:20', '14:05', INNER], ['14:05', '14:50', INNER], ['14:50', '15:10', BREAK], ['15:10', '15:55', INNER], ['16:45', '17:30', 'תחקור שבוע 1']],
  ],
  [ // week 2
    [['10:00', '11:00', 'מכלול האנטנה ושרשרת הקליטה'], ['11:00', '11:45', 'עקיבת אנטנות'], ['11:45', '13:00', LUNCH], ['13:00', '13:45', INNER], ['13:45', '14:45', INNER], ['14:45', '15:05', BREAK], ['15:05', '17:05', INNER], ['17:05', '17:25', BREAK], ['17:25', '18:25', 'ע"ע מערכות צירים ופרמטרי קפלר'], ['18:25', '19:25', 'שיחת מפקד']],
    [['09:00', '09:45', INNER], ['09:45', '10:45', 'אופטיקה גאומטרית'], ['10:45', '11:05', BREAK], ['11:05', '12:20', 'מצלמות בלווייני תצפית'], ['12:20', '13:35', LUNCH], ['13:35', '14:35', INNER], ['14:35', '15:35', INNER], ['15:35', '15:55', BREAK], ['15:55', '17:40', INNER], ['17:40', '18:00', BREAK], ['18:00', '19:00', 'ע"ע: חזרה על השבוע (1/2)']],
    [['09:00', '10:00', 'דופלר ועיבוד אותות'], ['10:00', '10:45', 'עקרונות המכ"ם'], ['10:45', '11:05', BREAK], ['11:05', '11:50', 'צילום SAR'], ['11:50', '12:20', INNER], ['12:20', '13:35', LUNCH], ['13:35', '15:35', INNER], ['15:35', '15:55', BREAK], ['15:55', '17:25', 'ע"ע אופטיקה, מצלמות ו-SAR'], ['17:25', '17:45', BREAK], ['17:45', '18:45', INNER]],
    [['09:00', '11:00', 'תופעות בהדמאות לוויין ודוגמאות'], ['11:00', '11:20', BREAK], ['11:20', '12:20', INNER], ['12:20', '13:35', LUNCH], ['13:35', '14:20', 'עיבוד תמונה ודחיסה'], ['14:20', '15:35', INNER], ['15:35', '15:55', BREAK], ['15:55', '17:10', INNER], ['17:10', '17:55', INNER], ['17:55', '18:15', BREAK], ['18:15', '19:15', 'ע"ע: חזרה על השבוע (2/2)']],
    [['09:00', '10:15', 'הפרעות מסלול'], ['10:15', '11:00', 'מסלול קפוא ומסלול סינכרוני לשמש'], ['11:00', '11:20', BREAK], ['11:20', '12:20', 'שימושי הפרעות מסלול'], ['12:20', '13:35', LUNCH], ['13:35', '15:05', 'ע"ע הפרעות מסלול ושימושיהן'], ['15:05', '15:25', BREAK], ['15:25', '16:25', 'שיחת מפקד'], ['16:45', '17:30', 'תחקור שבוע 2']],
  ],
  [ // week 3
    [['10:00', '12:00', 'ע"ע הכנה למבחן לוויינות', 'חזרה על פרקים 1 עד 10. אפשר להיעזר במבחני החלקים בגרסה הדיגיטלית.'], ['12:00', '13:15', LUNCH], ['13:15', '14:15', 'מבחן לוויינות', 'חומר: כל נושאי הלוויינות שנלמדו בשבועות 1 ו-2. להביא מחשבון.', 'כיתת הקורס'], ['14:15', '15:15', INNER], ['15:15', '15:35', BREAK], ['15:35', '17:20', INNER], ['17:20', '17:40', BREAK], ['17:40', '18:40', 'שיחת מפקד'], ['18:40', '19:25', 'היסטוריית החלל: תוכנית החלל הסובייטית']],
    [['09:00', '10:30', INNER], ['10:30', '10:50', BREAK], ['10:50', '12:20', INNER], ['12:20', '13:35', LUNCH], ['13:35', '15:20', INNER], ['15:20', '15:40', BREAK], ['15:40', '16:40', INNER], ['16:40', '17:40', 'ע"ע הכנה למבחן (1/2)'], ['17:40', '18:00', BREAK], ['18:00', '19:00', INNER]],
    [['09:00', '10:00', 'ע"ע הכנה למבחן (2/2)'], ['10:00', '11:00', 'מבחן אמצע', '', 'כיתת הקורס'], ['11:00', '11:20', BREAK], ['11:20', '11:50', INNER], ['11:50', '13:05', LUNCH], ['13:05', '15:05', INNER], ['15:05', '15:25', BREAK], ['15:25', '17:10', INNER], ['17:10', '17:30', BREAK], ['17:30', '18:15', INNER], ['18:15', '19:00', 'היסטוריית החלל: נאס"א ותוכנית אפולו']],
    [['09:00', '10:00', INNER], ['10:00', '11:00', 'ע"ע: חזרה וסיכום'], ['11:00', '11:20', BREAK], ['11:20', '12:20', INNER], ['12:20', '13:35', LUNCH], ['13:35', '15:05', INNER], ['15:05', '15:25', BREAK], ['15:25', '16:25', 'ע"ע הכנה למבחן מסכם'], ['16:25', '17:25', 'שיחת מפקד'], ['17:25', '17:45', BREAK], ['17:45', '19:15', 'התנסות חניך: מעבירים נושא לכיתה']],
    [['09:00', '10:00', 'ע"ע הכנה למבחן מסכם'], ['10:00', '11:00', 'מבחן מסכם', '', 'כיתת הקורס'], ['11:00', '11:20', BREAK], ['11:20', '12:20', 'שיחת מפקד'], ['12:20', '13:35', LUNCH], ['13:35', '16:10', 'התנסות חניך: מעבירים נושא לכיתה'], ['16:45', '17:30', 'תחקור שבוע 3']],
  ],
];

function icsEscape(s) { return String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, m => '\\' + m); }
function icsLocal(y, m, d, hhmm) {
  const t = new Date(Date.UTC(y, m - 1, d));
  return `${t.getUTCFullYear()}${pad(t.getUTCMonth() + 1)}${pad(t.getUTCDate())}T${hhmm.replace(':', '')}00`;
}
function icsDate(y, m, d) { const t = new Date(Date.UTC(y, m - 1, d)); return `${t.getUTCFullYear()}${pad(t.getUTCMonth() + 1)}${pad(t.getUTCDate())}`; }

const VTIMEZONE = [
  'BEGIN:VTIMEZONE', 'TZID:Asia/Jerusalem', 'X-LIC-LOCATION:Asia/Jerusalem',
  'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0200', 'TZOFFSETTO:+0300', 'TZNAME:IDT', 'DTSTART:19700327T020000',
  'RRULE:FREQ=YEARLY;BYMONTH=3;BYMONTHDAY=23,24,25,26,27,28,29;BYDAY=FR', 'END:DAYLIGHT',
  'BEGIN:STANDARD', 'TZOFFSETFROM:+0300', 'TZOFFSETTO:+0200', 'TZNAME:IST', 'DTSTART:19701025T020000',
  'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD', 'END:VTIMEZONE',
];

/* Course start (a Sunday, Israel date) for the sample: the Sunday of last week. */
export function sampleStart(nowMs) {
  const z = zoneDate(nowMs);
  const t = new Date(Date.UTC(z.y, z.m - 1, z.d - z.wd - 7));
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() };
}

export function sampleIcs(nowMs) {
  const s = sampleStart(nowMs);
  const stamp = new Date(nowMs).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const created = icsLocal(s.y, s.m, s.d - 14, '09:00').replace(/T.*/, 'T070000Z');
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Apollo course system//sample//HE', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:לוח לדוגמה', 'X-WR-TIMEZONE:Asia/Jerusalem', ...VTIMEZONE];
  const ev = (uid, startLine, endLine, title, desc, loc, extra = []) => {
    L.push('BEGIN:VEVENT', `UID:${uid}@sample.apollo`, `DTSTAMP:${stamp}`, `CREATED:${created}`, `LAST-MODIFIED:${created}`, startLine, endLine, `SUMMARY:${icsEscape(title)}`);
    if (desc) L.push(`DESCRIPTION:${icsEscape(desc)}`);
    if (loc) L.push(`LOCATION:${icsEscape(loc)}`);
    L.push(...extra, 'END:VEVENT');
  };
  SAMPLE_WEEKS.forEach((week, w) => week.forEach((day, d) => day.forEach(([a, b, title, desc, loc], i) => {
    const dd = s.d + w * 7 + d;
    ev(`w${w + 1}d${d}s${i}`, `DTSTART;TZID=Asia/Jerusalem:${icsLocal(s.y, s.m, dd, a)}`, `DTEND;TZID=Asia/Jerusalem:${icsLocal(s.y, s.m, dd, b)}`, title, desc, loc);
  })));
  /* The weekly parade repeats every Thursday (one repeating event); in week 2 it was moved by a quarter of an hour. */
  const thu = w => s.d + w * 7 + 4;
  ev('parade', `DTSTART;TZID=Asia/Jerusalem:${icsLocal(s.y, s.m, thu(0), '17:30')}`, `DTEND;TZID=Asia/Jerusalem:${icsLocal(s.y, s.m, thu(0), '19:30')}`, 'מסדר', '', '', ['RRULE:FREQ=WEEKLY;BYDAY=TH;COUNT=3']);
  ev('parade', `DTSTART;TZID=Asia/Jerusalem:${icsLocal(s.y, s.m, thu(1), '17:45')}`, `DTEND;TZID=Asia/Jerusalem:${icsLocal(s.y, s.m, thu(1), '19:30')}`, 'מסדר', '', '', [`RECURRENCE-ID;TZID=Asia/Jerusalem:${icsLocal(s.y, s.m, thu(1), '17:30')}`]);
  /* Week 4: outside activity, one all-day event over five days. */
  ev('w4', `DTSTART;VALUE=DATE:${icsDate(s.y, s.m, s.d + 21)}`, `DTEND;VALUE=DATE:${icsDate(s.y, s.m, s.d + 26)}`, 'שבוע פעילות חוץ', 'פרטים יימסרו בכיתה.', '');
  L.push('END:VCALENDAR');
  return L.join('\r\n') + '\r\n';
}

export function sampleCourse(nowMs) {
  const s = sampleStart(nowMs);
  return { start: isoDate(s.y, s.m, s.d), weeks: 4 };
}
