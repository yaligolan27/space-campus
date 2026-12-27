#!/usr/bin/env node
/* The campus around the courses (the user, 2026-12-20; the screens of the combined design, 2026-12-23): the courses, the daily
   practice, the progress of the learner, the settings, writing to the team (a message, the request for a new course), and the
   management screens with their roles (system admin, responsible for a course, manager, learner; docs/campus-roles.md).

     node tools/e2e_campus.mjs [--shots DIR]        (run tools/build_web.sh first; reads dist/)

   The script serves dist/ itself and opens the real screens in a browser. Nobody signs in: the account is a stand-in that
   answers what the database would (the account, its forms, the management lists) and keeps every call in window.__rpc, so
   the checks read what was asked of the database and with which arguments. The clock is fixed at Monday 14.12.2026.
   The managers of the campus (in the database: commanders) and the links that invite are section 11.
     1. the navigation: three places, and the management only for who manages; everything else in the menu under the letter;
        on a phone the places are tabs; no Riki where she cannot be talked to
     2. the courses: the home with the topic that comes next, every course as a round window, the first visit; a course by
        invitation is shown locked, a hidden one only to who runs it; a trainee is led to the system of the course
     3. the daily practice: what waits today, the days in a row; the round runs on its own address and closes back
     4. the progress: how far, the numbers, what is next, a star for every chapter, from one course to another
     5. the settings: the way to the look; the length of the daily practice and its reminder; the speed of the films, whether they
        begin by themselves, the sounds; the details of the account and their editing, the other devices, what is kept, asking to delete the account
     6. writing to the team: the questionnaires come from the database, what is required, the confirmation that the course
        is unclassified, what was sent, the answers of the team; before the database has them, a plain note
     7. management, who sees what: nobody without a role; who is responsible for a course sees that course only
     8. management of a course: inviting by email (many at once), removing, who is responsible, the settings
     9. management of people: approval, blocking, another admin, approval ahead, what waits for an address
    10. the inbox: an answer, done and open again, a planned course opened from a request
    11. the commanders of the campus: "האנשים שלי" (adding by email, the progress of each, removing), the appointment by
        an admin, the list of a commander as an admin sees it, what a learner is told, the progress on a course's screen
    12. nothing is drawn again by itself, no errors, nothing scrolls sideways, at the width of a phone and of a desk */
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { farOf, says } from './far.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null;
const ROOT = resolve(here, 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  try {
    const p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    let f = join(ROOT, p);
    if (!f.startsWith(ROOT)) { res.writeHead(403).end(); return; }
    if ((await stat(f)).isDirectory()) f = join(f, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' }).end(await readFile(f));
  } catch (e) { res.writeHead(404).end('not found'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = 'http://127.0.0.1:' + server.address().port;

let pass = 0, fail = 0;
function check(name, ok, detail) { if (ok) pass++; else { fail++; console.log('  FAIL  ' + name + (detail !== undefined ? '   ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : '')); } }
if (SHOTS) await mkdir(SHOTS, { recursive: true });

const C = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo.json'), 'utf8'));
const CARDS = JSON.parse(await readFile(join(ROOT, 'maslul/data/apollo-cards.json'), 'utf8')).cards;
const NOW = new Date('2026-12-14T08:20:00Z'), DAY = 864e5;
const ago = (d) => new Date(NOW.getTime() - d * DAY).toISOString();
const ch1 = C.chapters[0], ch2 = C.chapters[1];
const LESSONS = C.chapters.reduce((n, c) => n + c.lessons.length, 0);

/* the campus record of a learner partway: chapter 1 done and its practice exam passed, chapter 2 started; three days of
   learning before today; twelve questions wait today (cards: 'due'), or none (cards: 'later') */
function partway({ cards = 'due', today = false } = {}) {
  const topics = { [ch1.id]: { lessons: {}, test: { pass: true, score: 17, of: 20 } }, [ch2.id]: { lessons: {} } };
  ch1.lessons.forEach((l, i) => { topics[ch1.id].lessons[l.id] = { done: ago(5 - i * 0.5), test: { pass: true, score: 7, of: 8 } }; });
  ch2.lessons.slice(0, 2).forEach((l, i) => { topics[ch2.id].lessons[l.id] = { done: ago(2 - i) }; });
  const days = {};
  for (let k = 1; k <= 3; k++) days[new Date(NOW.getTime() - k * DAY + 2 * 36e5).toISOString().slice(0, 10)] = 2;
  if (today) days['2026-12-14'] = 3;
  const cs = {};
  const mine = CARDS.filter((c) => c.ch === ch1.id).concat(CARDS.filter((c) => c.ch === ch2.id && /^t[12]-/.test(c.sec)));      /* the questions of every topic that was finished */
  if (cards === 'due') mine.forEach((c, i) => { cs[c.id] = i < 12 ? { due: NOW.getTime() - (i % 3) * 36e5, topic: c.ch, seeded: NOW.getTime() - 2 * DAY }
    : { S: 9, D: 5, last: NOW.getTime() - 3 * DAY, due: NOW.getTime() + 6 * DAY, reps: 2, lapses: 0, g: 3, topic: c.ch }; });
  if (cards === 'later') mine.forEach((c) => { cs[c.id] = { S: 3, D: 5, last: NOW.getTime() - 2 * DAY, due: NOW.getTime() + 3 * DAY, reps: 1, lapses: 0, g: 3, topic: c.ch }; });
  return { 'etz7-state:solo': JSON.stringify({ v: 1, started: ago(6), course: 'apollo', cur: {}, topic: ch2.id, topics, cards: cs, evidence: [], days, sims: [], prefs: {}, saved: ago(0.1) }) };
}
const DONE1 = ch1.lessons.length + 2;
/* how much of the course is behind, in percent, and the time that is left, as its window on the home says them */
const FAR = farOf(partway()['etz7-state:solo'], C.chapters), FAR2 = farOf(partway()['etz7-state:solo'], [ch2]);
const farIs = (t) => t.startsWith(FAR.pc) && /נשאר[וה] /.test(t) && says(t, FAR.left);

/* ---------- what the database answers ---------- */
const FORMS = {
  profile: [],     /* the registration asks for a name and a phone only (the user, 2026-12-21); EXTRA below stands for a field an admin may add */
  contact: [{ key: 'topic', label: 'נושא הפנייה', type: 'select', required: true, options: ['שאלה על קורס', 'תקלה באתר', 'חשבון והרשאות', 'רעיון לשיפור', 'אחר'] },
    { key: 'text', label: 'מה רצית לכתוב לנו?', type: 'textarea', required: true, max: 2000 }],
  course_request: [{ key: 'title', label: 'שם הקורס', type: 'text', required: true, max: 120 },
    { key: 'field', label: 'תחום', type: 'select', required: true, options: ['חלל ולוויינות', 'מודיעין', 'אחר'] },
    { key: 'unit', label: 'היחידה או הגוף המבקש', type: 'text', required: true, max: 120, help: 'בלי מספרי יחידות מסווגים.' },
    { key: 'learners', label: 'כמה לומדים בשנה, בערך?', type: 'number', min: 1, max: 100000 },
    { key: 'goal', label: 'מה הלומדים צריכים לדעת לעשות בסוף הקורס?', type: 'textarea', required: true, max: 1500 }]
};
const EXTRA = [{ key: 'city', label: 'עיר מגורים', type: 'text', required: true, max: 80 }, { key: 'about', label: 'כמה מילים עליי', type: 'text', max: 80 }];
function meOf(note, { campus = {}, profile = {}, forms = FORMS, admin = false, mode = 'approval', extra = null } = {}) {
  const whole = forms === FORMS;
  if (extra) forms = { ...forms, profile: extra };
  return { email: 'dana@example.org', is_admin: admin, staff: [], enrollments: [], forms, registration_mode: mode,
    /* org: what an account that registered before 2026-12-21 still has saved. A field that is no longer on the form is never shown. */
    profile: { full_name: note.n, phone: '0501234567', status: 'active', registered_at: '2026-12-01T10:00:00Z', org: { org: 'גוף ישן', role: 'תפקיד ישן' }, ...profile },
    campus: whole ? { owner_of: [], hidden: [], closed: [], enrolled: ['apollo'], inbox: 0, ...campus } : undefined };
}
const LEARNER = { n: 'דנה לוי', r: 1 };
const TRAINEE = { n: 'נועה', r: 1, t: 1, c: true };
const STAFF = { n: 'אבי', r: 1, s: true, c: true };            /* a personal commander of the in-person course */
const OWNER = { n: 'יואב כהן', r: 1, o: true, cz: { o: ['apollo'], h: [], x: [], e: ['apollo'] } };
const ADMIN = { n: 'מאיה', r: 1, a: true, ib: 2, cz: { o: [], h: [], x: [], e: ['apollo'] } };
const COMMANDER = { n: 'גל שחר', r: 1, cm: true, cz: { o: [], h: [], x: [], e: ['apollo'] } };
const OWNER_CMD = { n: 'יואב כהן', r: 1, o: true, cm: true, cz: { o: ['apollo'], h: [], x: [], e: ['apollo'] } };
const INQ = [
  { id: 3, kind: 'contact', status: 'done', details: { topic: 'תקלה באתר', text: 'הסרטון בפרק 2 לא נטען בטלפון' }, reply: 'תוקן, תודה על הדיווח.', created_at: '2026-12-10T09:00:00Z' },
  { id: 5, kind: 'course', status: 'in_work', details: { title: 'יסודות תקשורת לוויינית', field: 'חלל ולוויינות' }, reply: null, created_at: '2026-12-12T12:00:00Z' }];
const COURSES = [
  { course_id: 'apollo', title: 'התהליך המבצעי', subtitle: 'אפולו הדיגיטלי', status: 'active', enroll_mode: 'open', settings: {}, position: 1, units: 4, topics: 69,
    owners: [{ email: 'yoav@example.org', name: 'יואב כהן', joined: true }], learners: 3, waiting: 0, invited: 1 },
  { course_id: 'satcom', title: 'יסודות תקשורת לוויינית', subtitle: null, status: 'hidden', enroll_mode: 'staff', settings: { stage: 'planned' }, position: 2, units: 0, topics: 0, owners: [], learners: 0, waiting: 0, invited: 0 }];
const LEARNERS = [
  { user_id: 'u1', email: 'dana@example.org', name: 'דנה לוי', state: 'active', source: 'self', started_at: '2026-12-02T08:00:00Z', last_activity_at: '2026-12-13T08:00:00Z' },
  { user_id: 'u2', email: 'uri@example.org', name: 'אורי בן דוד', state: 'active', source: 'staff', started_at: '2026-12-03T08:00:00Z', last_activity_at: null },
  { user_id: 'u3', email: 'michal@example.org', name: 'מיכל אברהם', state: 'completed', source: 'self', started_at: '2026-12-04T08:00:00Z', last_activity_at: null },
  { user_id: null, email: 'wait@example.org', name: null, state: 'invited', source: 'invite', started_at: null, last_activity_at: null }];
const PEOPLE = { people: [
  { id: 'p1', name: 'מאיה', email: 'maya@example.org', status: 'active', role: 'admin', registered: true, created_at: '2026-12-01T10:00:00Z', me: true, owner_of: [], courses: [{ course_id: 'apollo', status: 'active' }], systems: [] },
  { id: 'p2', name: 'יואב כהן', email: 'yoav@example.org', status: 'active', role: 'student', registered: true, created_at: '2026-12-03T10:00:00Z', me: false, owner_of: ['apollo'], courses: [], systems: [] },
  { id: 'p3', name: 'דנה לוי', email: 'dana@example.org', status: 'active', role: 'student', registered: true, created_at: '2026-12-05T10:00:00Z', me: false, owner_of: [], courses: [{ course_id: 'apollo', status: 'active' }], systems: [{ cohort: 'אפולו י״ח', course_id: 'apollo', role: 'trainee' }] },
  { id: 'p4', name: 'אורי בן דוד', email: 'uri@example.org', status: 'pending', role: 'student', registered: true, created_at: '2026-12-12T10:00:00Z', me: false, owner_of: [], courses: [], systems: [] },
  { id: 'p5', name: 'רון גולן', email: 'ron@example.org', status: 'blocked', role: 'student', registered: true, created_at: '2026-12-08T10:00:00Z', me: false, owner_of: [], courses: [], systems: [] }],
  invited: [{ email: 'noa@example.org', created_at: '2026-12-11T10:00:00Z', role: null, system: false, owner_of: ['satcom'], courses: [] },
    { email: 'wait@example.org', created_at: '2026-12-10T10:00:00Z', role: null, system: false, owner_of: [], courses: ['apollo'] }] };
/* with the commanders of the campus (migration 20261220190000): the list of commanders, and on each account whether it is
   one, how many people it has, and whose list it is on */
const PEOPLE_C = { people: PEOPLE.people.map((p) => ({ ...p, commander: p.id === 'p2', team: p.id === 'p2' ? 2 : 0, commanders: p.id === 'p3' ? ['gal@example.org'] : [] }))
    .concat([{ id: 'p6', name: 'גל שחר', email: 'gal@example.org', status: 'active', role: 'student', registered: true, created_at: '2026-12-06T10:00:00Z', me: false, owner_of: [], commander: true, team: 6, commanders: [], courses: [], systems: [] }]),
  invited: PEOPLE.invited.map((w) => ({ ...w, commander: false, team_of: w.email === 'wait@example.org' ? ['gal@example.org'] : [] }))
    .concat([{ email: 'soon@example.org', created_at: '2026-12-12T10:00:00Z', role: null, system: false, owner_of: [], commander: true, team_of: [], courses: [] }]),
  commanders: [{ email: 'gal@example.org', name: 'גל שחר', joined: true, people: 6, gives: ['spaceeng'], created_at: '2026-12-09T10:00:00Z' },
    { email: 'soon@example.org', name: null, joined: false, people: 0, gives: [], created_at: '2026-12-12T10:00:00Z' },
    { email: 'yoav@example.org', name: 'יואב כהן', joined: true, people: 2, gives: [], created_at: '2026-12-10T10:00:00Z' }] };
/* the people of a commander, each with the summary their own browser keeps in the account. The fourth one is hostile: the
   summary is written by the learner's device, so the screen must not trust a word of it */
const TEAM = [
  { email: 'dana@example.org', name: 'דנה לוי', state: 'active', added_at: '2026-12-10T10:00:00Z', sum_at: '2026-12-14T08:00:00Z',
    sum: { v: 1, c: { apollo: { l: [12, LESSONS], ch: [1, C.chapters.length], at: '2026-12-14' } }, day: '2026-12-14', streak: 4, days: ['2026-12-07', '2026-12-08', '2026-12-11', '2026-12-12', '2026-12-13', '2026-12-14'] } },
  { email: 'uri@example.org', name: 'אורי בן דוד', state: 'active', added_at: '2026-12-10T10:00:00Z', sum_at: '2026-12-05T08:00:00Z',
    sum: { v: 1, c: { apollo: { l: [3, LESSONS], ch: [0, C.chapters.length], at: '2026-12-05' } }, day: '2026-12-05', streak: 2, days: ['2026-12-04', '2026-12-05'] } },
  { email: 'michal@example.org', name: 'מיכל אברהם', state: 'active', added_at: '2026-12-10T10:00:00Z', sum: null, sum_at: null },
  { email: 'trick@example.org', name: 'ניסיון', state: 'active', added_at: '2026-12-10T10:00:00Z', sum_at: '2026-12-14T08:00:00Z',
    sum: { v: 1, c: { apollo: { l: ['<img src=x onerror="window.__x=1">', -5], ch: [999999, 2], at: '<b>x</b>' }, nosuch: { l: [1, 2], ch: [1, 1], at: '2026-12-14' }, '<i>k</i>': { l: [1, 1] } }, day: '2099-01-01', streak: '1e9', days: 'x' } },
  { email: 'ron@example.org', name: 'רון גולן', state: 'pending', added_at: '2026-12-11T10:00:00Z', sum: null, sum_at: null },
  { email: 'wait@example.org', name: null, state: 'invited', added_at: '2026-12-12T10:00:00Z', sum: null, sum_at: null }];
TEAM.forEach((m) => { m.courses = m.email === 'uri@example.org' ? [{ course_id: 'spaceeng', status: 'requested', mine: false }] : []; m.exams = m.email === 'dana@example.org' ? [{ course_id: 'apollo', ch: ch1.id, pct: 85, last_pct: 70, passed: true }, { course_id: 'apollo', ch: ch2.id, pct: 55, last_pct: 55, passed: false }] : []; });
const GIVE = [{ course_id: 'apollo', title: 'התהליך המבצעי', open: true }, { course_id: 'spaceeng', title: 'הנדסת חלל', open: false }];
/* what the overview, one account, the links and the log answer (migration 20261224160000) */
const OVER = { people: { all: 6, today: 2, week: 4, prev_week: 1, never: 1, quiet: 1, new_7d: 3 }, waiting: { accounts: 1, courses: 0, inquiries: 2 },
  daily: Array.from({ length: 30 }, (_, i) => ({ day: new Date(NOW.getTime() - (29 - i) * DAY).toISOString().slice(0, 10), n: i % 5 })),
  courses: [{ course_id: 'apollo', title: 'התהליך המבצעי', status: 'active', enroll_mode: 'open', started: 3, finished: 1, progress: 41.6, exam: 77.2 }, { course_id: 'satcom', title: 'יסודות תקשורת לוויינית', status: 'hidden', enroll_mode: 'staff', started: 0, finished: 0, progress: null, exam: null }],
  hard: [{ course_id: 'apollo', ch: ch2.id, title: 'x', pct: 58, n: 4 }], system: { errors_24h: 0, errors_users: 0, backup_at: '2026-12-14T00:15:00Z', db_bytes: 31457280, registration: 'open' }, roles: { admins: 1, managers: 2, owners: 1, links: 1 } };
const STATS = { p2: { day: '2026-12-13', c: { apollo: [12, LESSONS] } }, p3: { day: '2026-11-20', c: { apollo: [3, LESSONS] } } };
/* what the second layer of the management answers (migration 20261224180000): who needs attention, a course by its chapters, goals, messages */
const PULSE = { today: 2, all: 6, attention: [
    { why: 'late', email: 'dana@example.org', name: 'דנה לוי', id: 'p3', course_id: 'apollo', day: '2026-12-12', done: 12, total: LESSONS, managers: ['gal@example.org'] },
    { why: 'exam', email: 'yoav@example.org', name: 'יואב כהן', id: 'p2', course_id: 'apollo', ch: ch2.id, title: 'x', pct: 55, day: '2026-12-10', managers: [] },
    { why: 'invited', email: 'noa@example.org', name: null, id: null, day: '2026-12-11', managers: [] }],
  week: { minutes: 312, topics: 14, exams: 2 }, path: { all: 6, started: 4, chapter: 2, course: 1 }, goals: { all: 2, done: 0, ok: 1 },
  feed: [{ k: 'exam', day: '2026-12-14', email: 'dana@example.org', name: 'דנה לוי', id: 'p3', course_id: 'apollo', ch: ch1.id, title: 'x', pct: 85, n: 1 }, { k: 'joined', day: '2026-12-13', email: null, name: 'א, ב, ג', n: 3 }, { k: 'topics', day: '2026-12-13', email: 'yoav@example.org', name: 'יואב כהן', id: 'p2', course_id: 'apollo', n: 4 }],
  teams: [{ email: 'gal@example.org', name: 'גל שחר', people: 4, week: 1, progress: 22, exam: 70, late: 1 }] };
const INSIGHT = { started: 5, finished: 1, week: 3, chapters: [{ n: 1, title: 'x', started: 5, done: 3, tried: 3, passed: 3, pct: 84, stopped: 2, topics: [{ n: 1, title: 'נושא ראשון', opened: 5, done: 4, pct: 90, again: 0, stopped: 0 }, { n: 2, title: 'נושא שני', opened: 4, done: 3, pct: 61, again: 2, stopped: 2 }] },
  { n: 2, title: 'y', started: 0, done: 0, tried: 0, passed: 0, pct: null, stopped: 0, topics: [] }] };
const PMORE = { topics: [{ ch: ch1.id, n: 1, done: '2026-12-10', pct: 90, tries: 1, title: 'נושא ראשון' }, { ch: ch1.id, n: 2, done: null, pct: 40, tries: 3, title: 'נושא שני' }], minutes: 95, goals: [{ course_id: 'apollo', due: '2026-12-12', start: '2026-12-01', done: 12, total: LESSONS, state: 'late', by_name: 'גל שחר' }],
  messages: [{ id: 5, body: 'בהצלחה במבחן', at: '2026-12-11T09:00:00Z', seen: null, by: 'גל שחר' }], avg: { apollo: { progress: 35, exam: 72, n: 4 } } };
const SENT = [{ id: 5, body: 'בהצלחה במבחן', at: '2026-12-11T09:00:00Z', mine: true, by: 'מאיה', to: 2, seen: 1, people: [{ name: 'דנה לוי', email: 'dana@example.org', seen: true }, { name: 'יואב כהן', email: 'yoav@example.org', seen: false }] }];
const LINKS = [{ id: 'k1', token: 'a'.repeat(32), label: 'הצוות החדש', courses: ['apollo'], manager: 'gal@example.org', manager_name: 'גל שחר', by: 'מאיה', mine: true, state: 'open', uses: 2, max_uses: 10, expires_at: '2027-01-14T10:00:00Z', created_at: '2026-12-13T10:00:00Z', people: ['דנה לוי', 'אורי בן דוד'] },
  { id: 'k2', token: 'b'.repeat(32), label: '', courses: ['apollo'], manager: null, by: 'מאיה', mine: true, state: 'expired', uses: 0, max_uses: null, expires_at: '2026-12-01T10:00:00Z', created_at: '2026-11-01T10:00:00Z', people: [] }];
const LOG = [{ id: 9, action: 'commander_added', actor: 'מאיה', target: null, details: { email: 'gal@example.org' }, at: '2026-12-14T07:00:00Z' }, { id: 8, action: 'no_such_action', actor: null, target: 'דנה לוי', details: {}, at: '2026-12-13T07:00:00Z' }];
const INBOX = [
  { id: 9, kind: 'course', status: 'new', details: { title: 'מבוא לחישה מרחוק', field: 'חלל ולוויינות', unit: 'בית הספר למודיעין', learners: 60, goal: 'לקרוא תוצרים בסיסיים' }, reply: null, note: null, course_id: null, created_at: '2026-12-13T08:00:00Z',
    from: { id: 'p3', name: 'דנה לוי', email: 'dana@example.org', phone: '0501234567', org: {}, status: 'active' } },
  { id: 8, kind: 'contact', status: 'new', details: { topic: 'חשבון והרשאות', text: 'נרשמתי אתמול ועוד לא אושרתי' }, reply: null, note: null, course_id: null, created_at: '2026-12-12T15:00:00Z',
    from: { id: 'p4', name: 'אורי בן דוד', email: 'uri@example.org', phone: '0521112233', org: {}, status: 'pending' } },
  { id: 4, kind: 'contact', status: 'done', details: { topic: 'רעיון לשיפור', text: 'מצב כהה' }, reply: 'נוסף, תודה.', note: null, course_id: null, created_at: '2026-12-05T15:00:00Z',
    from: { id: 'p2', name: 'יואב כהן', email: 'yoav@example.org', phone: '', org: {}, status: 'active' } }];

/* the stand-in for assets/campus-auth.js. It keeps a small database of its own (db), so a screen that reads again after an
   action sees what the action did; failAll: every call to the database fails with that code (PGRST202: the functions
   are not installed yet); fail: one call that fails; slow: one call that answers only at window.__late(); a test asks for it later with window.__slow */
function standIn(cfg) {
  var db = JSON.parse(JSON.stringify(cfg.db || {})), me = cfg.me ? JSON.parse(JSON.stringify(cfg.me)) : null;
  window.__rpc = []; window.__db = db;
  function err(msg, code, text) { var e = new Error(msg); e.code = code; e.text = text || 'הפעולה לא הצליחה.'; return Promise.reject(e); }
  function counts() { var n = { 'new': 0, in_work: 0, done: 0 }; (db.inbox || []).forEach(function (q) { n[q.status]++; }); return n; }
  window.CampusAuth = {
    wanted: function () { return !!cfg.note; },
    session: function () { return Promise.resolve(cfg.note ? { access_token: 'test' } : null); },
    hint: function () { return cfg.note; },
    me: function () { window.__me = (window.__me || 0) + 1; return cfg.meFails ? Promise.reject(new Error('network')) : Promise.resolve(me ? JSON.parse(JSON.stringify(me)) : null); },
    signOut: function () { window.__out = 1; },
    signOutOthers: function () { window.__others = (window.__others || 0) + 1; return cfg.othersFail && window.__others === 1 ? Promise.reject(new Error('network')) : Promise.resolve(); },
    explain: function (e) { return (e && e.text) || 'משהו לא עבד.'; },
    fieldOf: function () { return ''; },
    door: function () { return Promise.resolve(true); },
    rpc: function (fn, a) {
      a = a || null; window.__rpc.push([fn, a]);
      if (cfg.failAll) return err('Could not find the function campus.' + fn, cfg.failAll, 'הפעולה הזאת עוד לא זמינה.');
      if (cfg.fail === fn) return err('network', '', 'אין חיבור לשרת. כדאי לבדוק את הרשת ולנסות שוב.');
      if (cfg.absent === fn) return err('Could not find the function campus.' + fn, 'PGRST202', 'הפעולה הזאת עוד לא זמינה.');
      var out = null, c, i;
      if (fn === 'enroll_course') { cfg.note.cz.w.push(a.p_course); out = { status: 'requested' }; }
      else
      if (fn === 'my_inquiries') out = db.mine || [];
      else if (fn === 'send_inquiry') { db.mine = [{ id: 20, kind: a.p_kind, status: 'new', details: a.p_answers, reply: null, created_at: '2026-12-14T08:20:00Z' }].concat(db.mine || []); out = { id: 20, status: 'new' }; }
      else if (fn === 'register') { me.profile.full_name = a.p_full_name; me.profile.phone = a.p_phone; me.profile.org = a.p_org; out = JSON.parse(JSON.stringify(me)); delete out.email; }
      else if (fn === 'manage_courses') out = { is_admin: !!cfg.admin, courses: db.courses || [] };
      else if (fn === 'course_people') {
        c = (db.courses || []).filter(function (x) { return x.course_id === a.p_course; })[0];
        if (!c) return err('course not found', 'P0002', 'הקורס לא נמצא.');
        out = { course: c, can_admin: !!cfg.admin, owners: c.owners || [], learners: a.p_course === 'apollo' ? db.learners || [] : [] };
      }
      else if (fn === 'course_invite' && db.learners.some(function (l) { return l.email === a.p_emails[0]; })) { db.learners.forEach(function (l) { if (l.email === a.p_emails[0]) { l.state = 'active'; l.started_at = '2026-12-14T08:20:00Z'; } }); db.courses[0].waiting = 0; out = { results: [{ email: a.p_emails[0], result: 'enrolled' }] }; }
      else if (fn === 'course_invite') {
        out = { course_id: a.p_course, results: a.p_emails.map(function (m) { return { email: m, result: !/^[^@\s]+@[^@\s]+\.[a-z]+$/.test(m) ? 'invalid' : /^known/.test(m) ? 'enrolled' : /^blocked/.test(m) ? 'blocked' : 'invited' }; }) };
        out.results.forEach(function (r) { if (r.result === 'invited') db.learners.push({ user_id: null, email: r.email, name: null, state: 'invited' }); if (r.result === 'enrolled') db.learners.push({ user_id: 'k', email: r.email, name: 'מוכר/ת', state: 'active', started_at: '2026-12-14T08:20:00Z' }); });
      }
      else if (fn === 'course_remove_learner') { db.learners = db.learners.filter(function (l) { return l.email !== a.p_email; }); out = { ok: true }; }
      else if (fn === 'admin_set_course_owner') {
        c = db.courses.filter(function (x) { return x.course_id === a.p_course; })[0];
        c.owners = (c.owners || []).filter(function (o) { return o.email !== a.p_email; });
        if (a.p_on) c.owners.push({ email: a.p_email, name: null, joined: false });
        out = { ok: true, invited: !!a.p_on };
      }
      else if (fn === 'admin_save_course') {
        c = db.courses.filter(function (x) { return x.course_id === a.p_course; })[0];
        if (!c) { c = { course_id: a.p_course, title: '', subtitle: null, status: 'hidden', enroll_mode: 'open', settings: { stage: 'planned' }, units: 0, topics: 0, owners: [], learners: 0, waiting: 0, invited: 0 }; db.courses.push(c); }
        for (i in a.p) if (i === 'settings') Object.assign(c.settings, a.p.settings); else c[i] = a.p[i];
        out = c;
      }
      else if (fn === 'admin_delete_course') { db.courses = db.courses.filter(function (x) { return x.course_id !== a.p_course; }); out = { ok: true }; }
      else if (fn === 'manage_people') out = db.people;
      else if (fn === 'admin_set_user') { db.people.people.forEach(function (p) { if (p.id === a.p_user) { if (a.p_status) p.status = a.p_status; if (a.p_role) p.role = a.p_role; } }); out = { ok: true }; }
      else if (fn === 'admin_set_setting') { if (a.p_key === 'registration_mode') me.registration_mode = a.p_value; out = { ok: true }; }
      else if (fn === 'admin_add_admin') out = { ok: true, invited: true };
      else if (fn === 'admin_invite') out = { results: a.p_emails.map(function (m) { return { email: m, result: /^[^@\s]+@[^@\s]+\.[a-z]+$/.test(m) ? 'invited' : 'invalid' }; }) };
      else if (fn === 'admin_cancel_invite') { db.people.invited = db.people.invited.filter(function (w) { return w.email !== a.p_email; }); out = { ok: true, removed: 1 }; }
      else if (fn === 'my_team') {
        c = a.p_commander || me.email;
        i = ((db.people || {}).commanders || []).filter(function (x) { return x.email === c; })[0];
        if (a.p_commander && !i) return err('not a commander', 'P0002', 'הכתובת הזו לא מונתה למנהל/ת.');
        out = { commander: i ? { email: i.email, name: i.name, joined: i.joined } : { email: c, name: me.profile.full_name, joined: true }, mine: c === me.email, can_admin: !!cfg.admin, give: db.give || [], people: (db.teams || {})[c] || [] };
      }
      else if (fn === 'team_add') {
        c = a.p_commander || me.email; db.teams = db.teams || {}; db.teams[c] = db.teams[c] || [];
        out = { commander: c, results: a.p_emails.map(function (m) { return { email: m, result: !/^[^@\s]+@[^@\s]+\.[a-z]+$/.test(m) ? 'invalid' : m === c ? 'self' : /^known/.test(m) ? 'added' : /^blocked/.test(m) ? 'blocked' : 'invited' }; }) };
        out.results.forEach(function (r) {
          if (r.result === 'invited') db.teams[c].push({ email: r.email, name: null, state: 'invited', added_at: '2026-12-14T08:20:00Z', sum: null, sum_at: null });
          if (r.result === 'added') db.teams[c].unshift({ email: r.email, name: 'מוכר/ת', state: 'active', added_at: '2026-12-14T08:20:00Z', sum: null, sum_at: null });
        });
      }
      else if (fn === 'team_remove') { c = a.p_commander || me.email; db.teams[c] = (db.teams[c] || []).filter(function (x) { return x.email !== a.p_email; }); out = { ok: true }; }
      else if (fn === 'admin_set_commander') {
        c = db.people.people.filter(function (x) { return x.email === a.p_email; })[0];
        db.people.commanders = db.people.commanders.filter(function (x) { return x.email !== a.p_email; });
        if (a.p_on) db.people.commanders.push({ email: a.p_email, name: c ? c.name : null, joined: !!c, people: 0, created_at: '2026-12-14T08:20:00Z' });
        if (c) { c.commander = !!a.p_on; c.team = 0; }
        if (me.email === a.p_email && me.campus) me.campus.commander = !!a.p_on;
        out = { ok: true, invited: !!a.p_on && !c };
      }
      else if (fn === 'team_course') {
        c = a.p_commander || me.email;
        db.teams[c].forEach(function (x) { if (a.p_emails.indexOf(x.email) < 0) return; x.courses = (x.courses || []).filter(function (y) { return y.course_id !== a.p_course; }); if (a.p_on) x.courses.push({ course_id: a.p_course, status: 'active', mine: true }); });
        out = { ok: true };
      }
      else if (fn === 'admin_set_manager_courses') { db.people.commanders.forEach(function (x) { if (x.email === a.p_email) x.gives = a.p_courses; }); out = { ok: true }; }
      else if (fn === 'admin_overview') out = db.over || {};
      else if (fn === 'manage_pulse') out = db.pulse && cfg.admin ? db.pulse : db.pulse ? Object.assign({}, db.pulse, { attention: db.pulse.attention.slice(0, 1).map(function (x) { return Object.assign({}, x, { id: null }); }), teams: null }) : {};
      else if (fn === 'course_insight') out = db.insight || {};
      else if (fn === 'admin_person_more') out = db.pmore && a.p_user === 'p3' ? db.pmore : { topics: [], minutes: 0, goals: [], messages: [], avg: {} };
      else if (fn === 'goals_set') {
        i = { course_id: a.p_course, due: a.p_due, start: '2026-12-14', done: 1, total: 60, state: 'ok', by_name: me.profile.full_name };
        if (db.pmore) db.pmore.goals = a.p_due ? [i] : [];
        Object.keys(db.teams || {}).forEach(function (k) { db.teams[k].forEach(function (x) { if (a.p_emails.indexOf(x.email) >= 0) x.goals = a.p_due ? [i] : []; }); });
        c = a.p_emails.filter(function (m) { return !/^yoav/.test(m); }).length; out = { ok: true, count: c, skipped: a.p_emails.length - c };
      }
      else if (fn === 'messages_sent') out = db.sent || [];
      else if (fn === 'message_send') { db.sent = [{ id: 30, body: a.p_body, at: '2026-12-14T08:20:00Z', mine: true, by: me.profile.full_name, to: a.p_emails.length, seen: 0, people: a.p_emails.map(function (m) { return { name: m, email: m, seen: false }; }) }].concat(db.sent || []); out = { ok: true, id: 30, count: a.p_emails.length, skipped: 0 }; }
      else if (fn === 'message_delete') { db.sent = db.sent.filter(function (x) { return x.id !== +a.p_id; }); out = { ok: true }; }
      else if (fn === 'my_messages') { out = JSON.parse(JSON.stringify(db.got || [])); if (a && a.p_seen) { (db.got || []).forEach(function (x) { x['new'] = false; }); if (cfg.note.ms) cfg.note.ms.n = 0; } }
      else if (fn === 'admin_people_stats') out = db.stats || {};
      else if (fn === 'admin_log') out = db.log || [];
      else if (fn === 'admin_person') {
        c = db.people.people.filter(function (x) { return x.id === a.p_user; })[0];
        if (!c) return err('user not found', 'P0002', 'החשבון לא נמצא.');
        out = Object.assign({}, c, { manager: !!c.commander, managers: (c.commanders || []).map(function (e) { return { email: e, name: ((db.people.commanders || []).filter(function (x) { return x.email === e; })[0] || {}).name }; }) }, db.more && c.id === 'p3' ? db.more : {});
      }
      else if (fn === 'admin_delete_user') { if (a.p_confirm !== (db.people.people.filter(function (x) { return x.id === a.p_user; })[0] || {}).email) return err('confirmation', '22023', 'הכתובת שנכתבה אינה של החשבון הזה.'); db.people.people = db.people.people.filter(function (x) { return x.id !== a.p_user; }); out = { ok: true }; }
      else if (fn === 'links_list') out = { is_admin: !!cfg.admin, manager: me.campus && me.campus.commander ? me.email : null, give: db.give || [], managers: cfg.admin ? (db.people.commanders || []) : [], links: db.links || [] };
      else if (fn === 'link_create') { db.links = [{ id: 'new', token: 'c'.repeat(32), label: a.p_label, courses: a.p_courses, manager: a.p_manager, by: me.profile.full_name, mine: true, state: 'open', uses: 0, max_uses: a.p_max, expires_at: '2027-01-13T08:20:00Z', people: [] }].concat(db.links || []); out = { id: 'new', token: 'c'.repeat(32) }; }
      else if (fn === 'link_end') { db.links.forEach(function (x) { if (x.id === a.p_id) x.state = 'ended'; }); out = { ok: true }; }
      else if (fn === 'admin_inquiries') out = { counts: counts(), inquiries: db.inbox || [] };
      else if (fn === 'admin_set_inquiry') { db.inbox.forEach(function (q) { if (q.id === a.p_id) Object.assign(q, a.p_patch); }); out = { ok: true }; }
      if ((cfg.slow === fn || window.__slow === fn) && !window.__go) return new Promise(function (ok) { window.__late = function () { window.__go = 1; ok(JSON.parse(JSON.stringify(out))); }; });
      return Promise.resolve(out == null ? null : JSON.parse(JSON.stringify(out)));
    }
  };
}

const browser = await chromium.launch();
const bad = [];
async function open(hash, { note = LEARNER, me, db = {}, store = partway(), width = 1440, admin = false, failAll = '', fail = '', absent = '', slow = '', meFails = false, othersFail = false } = {}) {
  const phone = width <= 760;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, isMobile: phone, hasTouch: phone, reducedMotion: 'reduce', locale: 'he-IL', timezoneId: 'Asia/Jerusalem' });
  await ctx.addInitScript((st) => {
    if (!sessionStorage.getItem('e2e-seeded')) { sessionStorage.setItem('e2e-seeded', '1'); for (const k of Object.keys(st)) localStorage.setItem(k, st[k]);  }
    navigator.setAppBadge = async (n) => { window.__icon = n; }; navigator.clearAppBadge = async () => { window.__icon = 0; };      /* the number on the icon of an installed campus */
  }, store);
  await ctx.addInitScript(standIn, { note, me: me === undefined ? (note ? meOf(note, { admin }) : null) : me, db, admin, failAll, fail, absent, slow, meFails, othersFail });
  const page = await ctx.newPage();
  await page.clock.setFixedTime(NOW);
  const errors = [], outside = [], missing = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('uncaught: ' + e.message));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.origin !== BASE) outside.push(u.origin); });
  page.on('response', (r) => { const u = new URL(r.url()); if (u.origin === BASE && r.status() === 404 && !u.pathname.startsWith('/api/')) missing.push(u.pathname); });      /* the calendar of the in-person system is asked from the server, and there is none here */
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(BASE + '/maslul/#' + hash, { waitUntil: 'load' });
  await drawn(page);
  return { ctx, page, done: async (what) => {
    const side = await page.evaluate(() => document.documentElement.scrollWidth - Math.min(innerWidth, screen.width));
    if (errors.length || outside.length || missing.length || side > 1) bad.push(what + ': ' + JSON.stringify({ errors, outside, missing, side }));
    await ctx.close();
  } };
}
async function drawn(page) {
  await page.waitForFunction(() => { const a = document.getElementById('app'); return a && !a.hasAttribute('aria-busy') && a.children.length && !a.querySelector('.app-load'); }, null, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(120);
}
async function go(page, hash) { await page.evaluate((h) => { location.hash = h; }, hash); await drawn(page); }
const text = (page, sel) => page.locator(sel).first().innerText().then((t) => t.replace(/\u2060/g, '').replace(/\u00a0/g, ' '), () => '');      /* without the signs that hold two words on one line */
const count = (page, sel) => page.locator(sel).count();
/* adding to a list stands behind one button when somebody is on the list already */
const adder = async (page) => { const was = await page.locator('.mng-add').evaluate((d) => d.open); if (!was) await page.click('.mng-add > summary'); return was; };
const hrefs = (page, sel) => page.$$eval(sel, (l) => l.map((a) => a.getAttribute('href')));
const rpcs = (page, fn) => page.evaluate((f) => window.__rpc.filter((x) => !f || x[0] === f), fn || '');
const lastRpc = async (page, fn) => { const l = await rpcs(page, fn); return l.length ? l[l.length - 1][1] : undefined; };
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, name + '.png'), fullPage: true }); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* the navigation of the campus (maslul/app.js: places() and menuRows()): the places at the top, on a phone the tabs at its
   foot, and everything else in the menu under the letter of the learner. The menu is closed until the letter is pressed, so
   its words are read with said(), which also reads what is not shown */
const PLACES = '#bar .nav a.nav-i', MENU = '#whoMenu a.menu-i', HERE = '#bar [aria-current="page"]', LETTER = '#bar [data-who]', LEAD = '#lead';
const said = (page, sel) => page.locator(sel).first().textContent().catch(() => '');
const where = (page) => page.evaluate(() => location.hash);
const tile = (id) => 'main .crss button.crs[data-course="' + id + '"]', KIND = (k) => 'main .knd[aria-labelledby="kind-' + k + '"]';      /* the courses of one kind, on the home and in the list of all the courses */
const skyIn = (page) => page.waitForFunction(() => document.querySelector('.mp.lit') && document.querySelectorAll('.sky-me').length === 1 && document.querySelector('.sky-me.on'), null, { timeout: 8000 }).catch(() => {});      /* the sky of the progress is in, and the one before it is gone */
/* the record of somebody who only began one course: its first topic is done */
const begun = (course, ch, L) => ({ 'etz7-state:solo': JSON.stringify({ v: 1, started: ago(2), course, cur: {}, topic: ch, topics: { [ch]: { lessons: { [L]: { done: ago(1) } } } }, cards: {}, evidence: [], days: {}, sims: [], prefs: {}, saved: ago(0.1) }) });

/* ---------- 1. the navigation ---------- */
console.log('1. the navigation');
{
  const { page, done } = await open('/');
  check('three places at the top for a learner: the courses, the daily practice, the progress', same(await hrefs(page, PLACES), ['#/', '#/practice', '#/me']) && /^הקורסים\s*תרגול יומי\s*1\s*ההתקדמות שלי$/.test((await text(page, '#bar .nav')).trim()), await text(page, '#bar .nav'));
  check('no place for Riki, for a single course, or for management', !/ריקי|אפולו|ניהול/.test(await text(page, '#bar .nav')));
  check('"הקורסים" is the marked one on the home screen', same(await hrefs(page, HERE), ['#/']));
  const red = (p, q) => p.evaluate((s) => { const c = getComputedStyle(document.querySelector(s)).backgroundColor.match(/\d+/g).map(Number); return c[0] > 200 && c[1] < 80 && c[2] < 80; }, q);
  check('the daily practice waits: one, in a red circle beside its name, and nowhere else', await text(page, PLACES + '[href="#/practice"] .badge') === '1' && await count(page, '#bar .badge') === 1 && await red(page, PLACES + ' .badge') && await page.getAttribute(PLACES + '[href="#/practice"] .badge', 'aria-label') === 'התרגול של היום מחכה', await text(page, '#bar .nav'));
  check('so do the tab of the browser, in its name and with a red circle on its icon, and the icon of an installed campus', await page.title() === '(1) קמפוס חלל' && await page.evaluate(() => window.__icon) === 1 && await page.waitForFunction(() => /^data:image\/png/.test(document.querySelector('link[rel="icon"]').href), null, { timeout: 3000 }).then(() => true, () => false), await page.title());
  check('the letter of the learner is a button that says whose account it is, and its menu is closed', await page.getAttribute(LETTER, 'aria-label') === 'החשבון של דנה לוי' && (await text(page, LETTER)).trim() === 'ד' && await page.getAttribute(LETTER, 'aria-expanded') === 'false' && await page.locator('#whoMenu').isHidden());
  await page.click(LETTER);
  check('a press on it opens the rest: the settings, the in-person courses, the two ways to write to the team, the way out', await page.locator('#whoMenu').isVisible() && await page.getAttribute(LETTER, 'aria-expanded') === 'true' && same(await hrefs(page, MENU), ['#/settings', '#/in-person', '#/contact', '#/request-course']) && /הגדרות[\s\S]*קורסים פרונטליים[\s\S]*יצירת קשר[\s\S]*בקשה לקורס חדש[\s\S]*התנתקות/.test(await text(page, '#whoMenu')), await text(page, '#whoMenu'));
  check('its head says the name and the role', /דנה לוי[\s\S]*לומד\/ת/.test(await text(page, '#whoMenu .menu-h')));
  await shot(page, 'menu');
  await page.keyboard.press('Escape');
  check('Escape closes it, and the letter has the focus again', await page.locator('#whoMenu').isHidden() && await page.evaluate(() => document.activeElement.hasAttribute('data-who')));
  await page.click(LETTER); await page.click('main h1');
  check('so does a press anywhere else', await page.locator('#whoMenu').isHidden() && await where(page) === '#/');
  await page.click(LETTER); await page.click(MENU + '[href="#/settings"]'); await drawn(page);
  check('a row of the menu opens its screen, and the menu closes', await where(page) === '#/settings' && /הגדרות/.test(await text(page, 'main h1')) && await page.locator('#whoMenu').isHidden());
  check('the tab of the browser still says that a practice waits, on every screen, after its name', await page.title() === '(1) הגדרות | קמפוס חלל', await page.title());
  check('on the settings screen their row is the marked one, and no place is', same(await hrefs(page, HERE), ['#/settings']));
  for (const [h, row] of [['/practice', '#/practice'], ['/me', '#/me'], ['/contact', '#/contact'], ['/request-course', '#/request-course'], ['/in-person', '#/in-person'], ['/course/apollo', '#/'], ['/courses', '#/']]) {
    await go(page, h);
    check('what is marked on #' + h + ' is ' + row, same(await hrefs(page, HERE), [row]), await hrefs(page, HERE));
  }
  await page.click(LETTER); await page.click('#whoMenu [data-out]');
  check('"התנתקות" signs out', await page.evaluate(() => window.__out) === 1);
  await done('navigation, learner');
}
/* Riki shows only where she can be talked to (2026-12-23): the campus has no screen of hers yet, so nothing there waits for
   her. In the in-person system she has a screen, and its row is in the menu */
{
  const { page, done } = await open('/');
  for (const h of ['/', '/practice', '/me', '/settings', '/contact', '/course/apollo']) {
    await go(page, h);
    check('no locked Riki on #' + h, await count(page, '.rk-fab, #rkFab') === 0 && !/ריקי/.test(await said(page, '#bar')));
  }
  await done('Riki, learner');
  const sys = await open('/sys/settings', { note: TRAINEE });
  check('Riki: a row of the menu in the in-person system, where she can be talked to', await count(sys.page, MENU + '[href="#/sys/riki"]') === 1 && await count(sys.page, '.rk-fab') === 0);
  await sys.done('Riki, system');
}
{
  const { page, done } = await open('/', { note: ADMIN, admin: true });
  check('an admin gets one more place, "ניהול הקמפוס", with the number that waits', same(await hrefs(page, PLACES), ['#/', '#/practice', '#/me', '#/manage']) && /ניהול הקמפוס\s*2/.test(await text(page, PLACES + '[href="#/manage"]')), await text(page, '#bar .nav'));
  check('the menu says "מנהל/ת מערכת"', /מנהל\/ת מערכת/.test(await said(page, '#whoMenu .menu-h')));
  await done('navigation, admin');
}
{
  const { page, done } = await open('/', { note: OWNER });
  check('who is responsible for a course gets the management too, with no number', (await hrefs(page, PLACES)).includes('#/manage') && await count(page, PLACES + '[href="#/manage"] .badge') === 0);
  check('the menu says "אחראי/ת קורס"', /אחראי\/ת קורס/.test(await said(page, '#whoMenu .menu-h')));
  await done('navigation, owner');
}
{
  const { page, done } = await open('/', { width: 390 });
  check('on a phone the three places are tabs at its foot', same(await hrefs(page, '.tabbar a.tab'), ['#/', '#/practice', '#/me']) && /הקורסים\s*תרגול יומי\s*1\s*ההתקדמות/.test(await text(page, '.tabbar')) && await page.locator('#bar .nav').isHidden(), await text(page, '.tabbar'));
  check('the letter at the top is large enough for a finger', await page.locator(LETTER).evaluate((n) => { const r = n.getBoundingClientRect(); return r.width >= 40 && r.height >= 40; }));
  await page.tap(LETTER);
  check('its menu opens inside the screen, with rows for a finger', await page.evaluate(() => { const m = document.getElementById('whoMenu').getBoundingClientRect(), r = [].map.call(document.querySelectorAll('#whoMenu .menu-i'), (x) => x.getBoundingClientRect().height); return m.width > 0 && m.left >= 0 && m.right <= innerWidth && m.bottom <= innerHeight && r.length === 6 && r.every((h) => h >= 44); }));
  await shot(page, 'phone-menu');
  await page.tap(MENU + '[href="#/settings"]'); await drawn(page);
  check('and leads to the settings there too', await where(page) === '#/settings');
  await shot(page, 'phone-settings');
  await done('navigation, phone');
}
{
  const { page, done } = await open('/', { note: ADMIN, admin: true, width: 390 });
  check('who manages gets a fourth tab on a phone', same(await hrefs(page, '.tabbar a.tab'), ['#/', '#/practice', '#/me', '#/manage']));
  const out = await page.evaluate(() => {
    const box = document.querySelector('main .crss').getBoundingClientRect(), day = document.querySelector('main a.day').getBoundingClientRect();
    return [].map.call(document.querySelectorAll('main .crss .crs'), (n) => { const r = n.getBoundingClientRect(); return [n.textContent, Math.round(r.left), Math.round(r.right)]; }).concat([['the daily practice', Math.round(day.left), Math.round(day.right)], ['the row', Math.round(box.left), Math.round(box.right)]]);
  });
  const last = out[out.length - 3], day = out[out.length - 2], first = out[0];
  check('and the windows of the digital courses stand whole beside the daily practice, with none for the in-person system', out.length === 5 && last[1] >= day[2] && first[2] <= 390 && day[1] >= 0, out);      /* two courses, and the grey window of the deep ones */
  const over = await page.evaluate(() => [3, 4, 5].map((n) => {
    const box = document.querySelector('main .knd-r'), w = document.querySelector('main .crsw'); while (box.children.length < n) box.append(box.children[0].cloneNode(true));
    box.parentNode.style.setProperty('--n', n); w.dataset.n = n + 1;
    const r = [].map.call(w.querySelectorAll('.crs'), (e) => e.getBoundingClientRect()); return r.every((x, i) => x.width >= 60 && (!i || x.right <= r[i - 1].left + 1));
  }));
  check('and with three, four or five courses no window stands on another', same(over, [true, true, true]), over);
  await done('navigation, admin phone');
}
{
  const { page, done } = await open('/', { note: { ...LEARNER, n: 'יעל שחר' } });
  check('a name that begins with yod has its first two letters in the circle: alone it reads as a mark', (await text(page, LETTER)).trim() === 'יע', await text(page, LETTER));
  await done('navigation, yod');
}

/* ---------- 2. the courses ---------- */
console.log('2. the courses');
{
  const { page, done } = await open('/');
  check('the home opens on the topic the learner stopped before, with one button that goes on', await text(page, LEAD + ' h1') === ch2.lessons[2].n && await page.getAttribute(LEAD + ' .btn', 'href') === '#/lesson/' + ch2.id + '/' + ch2.lessons[2].id && await count(page, LEAD + ' .btn') === 1, await text(page, LEAD));
  check('every course is a round window at its foot, with how far it is, and the one of the learner is the chosen one', await count(page, 'main .crss .crs[data-course]') === 2 && await page.getAttribute(tile('apollo'), 'aria-pressed') === 'true' && farIs(await text(page, tile('apollo'))) && /^\D*\d+ שעות$/.test(await text(page, tile('spaceeng'))), await text(page, 'main .crss'));
  check('"הקורסים" stands over them, and over the windows of each kind its name', await text(page, 'main .crsw > h2') === 'הקורסים' && same(await page.locator('main .crss .kindw').allInnerTexts(), ['קורסי בסיס', 'קורסי העמקה']) &&
    await count(page, KIND('base') + ' .crs[data-course]') === 2 && await page.evaluate(() => { const at = (q) => document.querySelector('main ' + q).getBoundingClientRect(); return at('.crsw > h2').bottom <= at('.kindw').top && at('.kindw').bottom <= at('.crs').top + 1; }), await text(page, 'main .crsw'));
  check('the deep courses have none yet: a grey window says "בהכנה", and it cannot be pressed', await count(page, KIND('deep') + ' .crs.soon') === 1 && /בהכנה/.test(await text(page, KIND('deep'))) && await count(page, KIND('deep') + ' :is(a, button)') === 0, await text(page, KIND('deep')));
  check('the daily practice stands beside them: how many questions wait, the days in a row, and one press into it', await page.getAttribute('main a.day', 'href') === '#/practice/go' && /תרגול יומי[\s\S]*12 שאלות, רצף של 3 ימים/.test(await text(page, 'main a.day')), await text(page, 'main a.day'));
  await shot(page, 'home');
  await page.click(tile('spaceeng'));
  await page.waitForFunction(() => document.querySelector('main [data-course="spaceeng"]').getAttribute('aria-pressed') === 'true');
  check('a press on another course brings its words to the same screen: its name and the way to begin', await page.getAttribute(tile('apollo'), 'aria-pressed') === 'false' && await where(page) === '#/' && await text(page, LEAD + ' h1') === await text(page, tile('spaceeng') + ' b') && /^#\/lesson\/hn01\/open$/.test(await page.getAttribute(LEAD + ' .btn', 'href')), await text(page, LEAD));
  await page.click(tile('spaceeng')); await drawn(page);
  check('and one more press on it opens the course', await where(page) === '#/course/spaceeng' && await count(page, 'main.course .chs') === 1);
  await go(page, '/in-person');
  check('the in-person courses: the way to their system, and to a request for another one', await page.getAttribute('main .lead .btn', 'href') === '#/sys' && await page.getAttribute('main .lead a.lnk', 'href') === '#/request-course' && /קורסים פרונטליים/.test(await text(page, 'main h1')));
  await done('the courses');
}
{
  /* the first visit asks one question, with no other place to wonder about and no zeros */
  const { page, done } = await open('/', { store: {} });
  check('the first visit asks what to begin with: every course a photograph with one button, already its first lesson', /^דנה, באיזה קורס מתחילים\?$/.test(await text(page, 'main.pick h1')) && await count(page, 'main.pick section.win[data-course]') === 2 && await page.getAttribute('main .win[data-course="apollo"] .btn', 'href') === '#/lesson/' + ch1.id + '/open', await text(page, 'main'));
  check('the name of their kind stands over them, and a kind that has no course is not offered', same(await page.locator('main .kindw h2').allInnerTexts(), ['קורסי בסיס']) && !/בהכנה/.test(await text(page, 'main')), await text(page, 'main'));
  check('no other place to wonder about, and no zeros', await count(page, PLACES) === 0 && await count(page, 'main a.day') === 0 && !/(^|\s)0(\s|$)/.test(await text(page, 'main')));
  await shot(page, 'first-visit');
  await done('the first visit');
}
{
  /* the staff of an in-person course keep the digital course. Its system is not a window among the courses: it is reached from the letter (the user, 2026-12-24) */
  const { page, done } = await open('/', { note: STAFF });
  check('the staff of an in-person course keep the digital course: its window and "להמשיך" stay in the campus', farIs(await text(page, tile('apollo'))) && /^#\/lesson\//.test(await page.getAttribute(LEAD + ' .btn', 'href')));
  check('its system is no window among the digital courses, and one row under the letter leads to it', await count(page, tile('sys')) === 0 && await count(page, 'main a[href="#/sys"]') === 0 && await count(page, MENU + '[href="#/sys"]') === 1, await text(page, 'main .crss'));
  await done('the courses, staff');
}
/* A trainee of the in-person course learns its course in the course system only (the user, 2026-12-20: trainees and
   self-learners are two separate audiences, and the staff see only the record of the system). The campus shows such an
   account the other digital courses only, and every address of its copy of that course leads to the system; what the trainee learnt in the campus before stays as it is. */
{
  const before = partway();
  const { page, done } = await open('/', { note: TRAINEE, store: before });
  check('a trainee: the course of the class is no window of the campus, and neither is its system', await count(page, tile('apollo')) === 0 && await count(page, tile('sys')) === 0 && await count(page, 'main .crss .crs[data-course]') >= 1, await text(page, 'main .crss'));
  check('a trainee: the home says where the course is learnt, with one step into its system', await page.getAttribute(LEAD + ' .btn', 'href') === '#/sys' && /הקורס הפרונטלי שלך/.test(await text(page, LEAD)) && /למערכת הקורס/.test(await text(page, LEAD + ' .btn')), await text(page, LEAD));
  check('a trainee: no link of the home opens the digital copy of the course', await count(page, 'main a[href="#/course/apollo"], main a[href^="#/lesson/ap"], main a[href^="#/exam/ap"]') === 0, await hrefs(page, 'main a[href^="#/course/"], main a[href^="#/lesson/"]'));
  check('a trainee: what was learnt in the campus before still comes back in the daily practice', await page.getAttribute('main a.day', 'href') === '#/practice/go');
  await shot(page, 'home-trainee');
  /* every address of the digital copy opens the same screen of the system */
  for (const [from, to] of [['/course/apollo', '#/sys/course'], ['/lesson/' + ch2.id + '/' + ch2.lessons[2].id, '#/sys/lesson/' + ch2.id + '/' + ch2.lessons[2].id],
    ['/lesson/' + ch1.id + '/open', '#/sys/lesson/' + ch1.id + '/open'], ['/exam/' + ch1.id, '#/sys/exam/' + ch1.id], ['/media/' + ch1.id + '/podcast', '#/sys/media/' + ch1.id + '/podcast']]) {
    await page.evaluate((x) => { location.hash = '#' + x; }, from);
    await page.waitForFunction((x) => location.hash === x, to, { timeout: 5000 }).catch(() => {});
    check('a trainee: ' + from + ' opens ' + to, await where(page) === to, await where(page));
  }
  await go(page, '/courses');
  check('a trainee: the list of all the courses holds the digital courses only, without the course of the class', await count(page, 'main a.win[data-course]') >= 1 && await count(page, 'main [data-course="apollo"], main a[href="#/sys"]') === 0, await hrefs(page, 'main a.win'));
  await go(page, '/me');
  check('a trainee: the screen of the progress says that the progress of the course is in its system, and keeps what was learnt in the campus',
    await page.getAttribute('main .mp-n a.btn', 'href') === '#/sys/me' && /ההתקדמות שלך נמצאת במערכת הקורס/.test(await text(page, 'main .mp-n')) && await text(page, 'main h1') === DONE1 + ' מתוך ' + LESSONS + ' נושאים' && /מה שלמדת כאן לפני ההצטרפות למחזור/.test(await text(page, 'main .mp-p')) &&
    await count(page, 'main .mp-map a[data-ch]') === C.chapters.length && same([...new Set(await hrefs(page, 'main .mp-map a'))], ['#/sys']), await text(page, 'main .mp-say'));
  check('a trainee: the record of the campus is not moved and not deleted', await page.evaluate(() => localStorage.getItem('etz7-state:solo')) !== null &&
    same(await page.evaluate(() => { const r = JSON.parse(localStorage.getItem('etz7-state:solo')); return [Object.keys(r.topics).sort(), Object.keys(r.cards).length]; }), (() => { const r = JSON.parse(before['etz7-state:solo']); return [Object.keys(r.topics).sort(), Object.keys(r.cards).length]; })()));
  await done('the courses, trainee');
}
{
  /* a trainee who never learnt in the campus: nothing there asks for a first lesson of the campus */
  const { page, done } = await open('/', { note: TRAINEE, store: {} });
  check('a new trainee: the home is the way to the system, with no practice that waits for a first topic', await page.getAttribute(LEAD + ' .btn', 'href') === '#/sys' && await count(page, 'main.home') === 1 && await count(page, 'main a.day') === 0);
  await go(page, '/practice');
  check('a new trainee: the daily practice says it is in the course system, and leads there', /התרגול שלך נמצא במערכת הקורס/.test(await text(page, 'main .lead')) && await page.getAttribute('main .lead .btn', 'href') === '#/sys/practice' && await count(page, 'main a[href^="#/lesson/"]') === 0, await text(page, 'main .lead'));
  await go(page, '/me');
  check('a new trainee: the screen of the progress is about the campus only', await text(page, 'main h1') === 'עוד לא התחלת' && await count(page, 'main .mp-map li') === 0 && await page.getAttribute('main .mp-n a.btn', 'href') === '#/', await text(page, 'main'));
  await done('the courses, new trainee');
}
{
  /* an admin who is also on the list of trainees, and who is responsible for the digital course, keep both */
  for (const [who, note, admin] of [['an admin', { ...ADMIN, t: 1 }, true], ['who is responsible for the digital course', { n: 'נועה', r: 1, t: 1, c: true, o: true, cz: { o: ['apollo'], h: [], x: [], e: [] } }, false]]) {
    const { page, done } = await open('/', { note, admin });
    check(who + ', also a trainee: the digital course stays', farIs(await text(page, tile('apollo'))) && await page.getAttribute(LEAD + ' a.lnk', 'href') === '#/course/apollo', await text(page, tile('apollo')));
    await go(page, '/course/apollo');
    check(who + ', also a trainee: the course home of the campus opens', await where(page) === '#/course/apollo' && await count(page, 'main.course .chs') === 1);
    await done('the courses, ' + who);
  }
}
{
  const closed = { n: 'דנה לוי', r: 1, cz: { o: [], h: [], x: ['apollo'], e: [] } };
  const { page, done } = await open('/', { note: closed, store: begun('spaceeng', 'hn01', 'L1') });
  check('a course by invitation is shown locked to who was not invited: its window leads to its own screen', await count(page, 'main a.crs.lock[data-course="apollo"]') === 1 && await count(page, tile('apollo')) === 0 && /בהזמנה בלבד/.test(await text(page, 'main .crs.lock')), await text(page, 'main .crss'));
  await go(page, '/courses');
  check('so it is in the list of all the courses', await count(page, 'main a.win.lock[data-course="apollo"]') === 1 && /בהזמנה בלבד/.test(await text(page, 'main .win.lock')));
  await go(page, '/course/apollo');
  check('its screen says who it is open to, and offers no request before the database has them', await where(page) === '#/course/apollo' && /רק למי שהוזמן/.test(await text(page, 'main .st')) && await count(page, '#askIn') === 0 && await count(page, 'main a.btn[href="#/contact"]') === 1);
  await go(page, '/lesson/ap01/L1');
  check('and the address of a topic in it leads to that screen', await where(page) === '#/course/apollo' && await count(page, 'main.ask') === 1);
  await done('a closed course');
  const first = await open('/', { note: closed, store: {} });
  check('the first visit does not offer it: one course is open, and it is the one to begin', await count(first.page, 'main [data-course="apollo"]') === 0 && await count(first.page, 'main.pick section.win') === 1 && /^שלום, דנה/.test(await text(first.page, 'main h1')) && await count(first.page, 'main .kindw a[href="#/courses"]') === 1, await text(first.page, 'main'));
  await first.done('a closed course, first visit');
}
{
  const invited = { n: 'דנה לוי', r: 1, cz: { o: [], h: [], x: ['apollo'], e: ['apollo'] } };
  const { page, done } = await open('/', { note: invited, store: {} });
  check('who was invited to it opens it as usual', await count(page, 'main section.win[data-course="apollo"] a.btn') === 1 && await count(page, 'main .lock') === 0);
  await done('a closed course, invited');
}
{
  const hid = { n: 'דנה לוי', r: 1, cz: { o: [], h: ['apollo'], x: [], e: [] } };
  const { page, done } = await open('/', { note: hid, store: {} });
  const home = await count(page, '[data-course="apollo"]'); await go(page, '/courses');
  check('a hidden course is not on the lists of a learner', home === 0 && await count(page, '[data-course="apollo"]') === 0 && await count(page, 'main .win[data-course]') === 1);
  await done('a hidden course');
  const boss = await open('/', { note: { ...ADMIN, cz: { o: [], h: ['apollo'], x: [], e: [] } }, admin: true, store: {} });
  check('an admin still sees it, marked as hidden', await count(boss.page, tile('apollo')) === 1 && /מוסתר/.test(await text(boss.page, tile('apollo'))), await text(boss.page, 'main'));
  await boss.done('a hidden course, admin');
}

/* the levels of access as the database answers them (campus.me().campus: see, can, by_request, asked, refused, levels) */
console.log('2e. kinds of courses and levels of access');
const lv = (o) => ({ n: 'דנה לוי', r: 1, cz: { o: [], h: [], x: [], e: [], s: ['apollo', 'spaceeng'], k: ['apollo'], q: ['spaceeng'], w: [], n: [], lv: { spaceeng: 'deep' }, ...o } });
for (const width of [1440, 390]) {
  const { page, done } = await open('/', { note: lv({}), width });
  const lock = 'main a.crs.lock[data-course="spaceeng"]';
  check(width + ': the row of the courses says which kind each group is', same(await page.locator('main .crss .kindw').allInnerTexts(), ['קורסי בסיס', 'קורסי העמקה']) && await count(page, KIND('base') + ' .crs') === 1 && await count(page, KIND('deep') + ' a.crs.lock[data-course="spaceeng"]') === 1 && await count(page, 'main .soon') === 0);
  check(width + ': a locked course can be asked for', /אפשר לבקש גישה/.test(await text(page, lock)));
  await shot(page, 'kinds-home-' + width);
  await go(page, '/courses');
  check(width + ': the list of all the courses has a wall for each kind', await count(page, 'main .wall') === 2 && same(await page.locator('main h2.kindw').allInnerTexts(), ['קורסי בסיס', 'קורסי העמקה']) && await count(page, KIND('deep') + ' a.win[data-course="spaceeng"]') === 1 && await count(page, 'main .soon') === 0);
  await shot(page, 'kinds-all-' + width);
  await go(page, '/course/spaceeng');
  check(width + ': the locked course has its own screen, with one main button', await count(page, 'main.ask .btn') === 1 && /לבקש גישה/.test(await text(page, '#askIn')) && /הנדסת חלל/.test(await text(page, 'main h1')));
  await shot(page, 'locked-' + width);
  await page.click('#askIn'); await page.waitForFunction(() => !document.getElementById('askIn')); await drawn(page);
  check(width + ': asking sends the request once, and the screen says that it waits', same(await rpcs(page, 'enroll_course'), [['enroll_course', { p_course: 'spaceeng' }]]) && /הבקשה נשלחה/.test(await text(page, 'main .st')));
  await go(page, '/'); check(width + ': the window says so too', /הבקשה נשלחה/.test(await text(page, lock)));
  /* the manager approved: the account note says so, and the course is a course like the others */
  await page.evaluate(() => { const z = window.CampusAuth.hint().cz; z.w = []; z.k = ['apollo', 'spaceeng']; z.e = ['spaceeng']; document.dispatchEvent(new CustomEvent('campus:acct')); });
  await page.waitForFunction(() => !document.querySelector('main .lock')); await drawn(page);
  check(width + ': after the approval it opens without loading the page again', await count(page, tile('spaceeng')) === 1);
  await go(page, '/course/spaceeng'); check(width + ': and its chapters are there', await count(page, 'main.course .chs button') > 3);
  await done('kinds and levels, ' + width);
}
{
  const { page, done } = await open('/course/spaceeng', { note: lv({ n: ['spaceeng'] }) });
  check('a request that was not approved: said plainly, with a way to write', /לא אושרה/.test(await text(page, 'main .st')) && await count(page, 'main a.btn[href="#/contact"]') === 1 && await count(page, '#askIn') === 0);
  await done('refused');
  const f = await open('/course/spaceeng', { note: lv({}), fail: 'enroll_course' });
  await f.page.click('#askIn'); await drawn(f.page);
  check('a request that did not go out says so, and the button works again', /אין חיבור/.test(await text(f.page, 'main .st')) && await f.page.isEnabled('#askIn'));
  await f.done('a request that failed');
}
{
  const { page, done } = await open('/', { note: lv({ s: ['apollo'], q: [] }) });
  const asked = await page.evaluate(() => performance.getEntriesByType('resource').some((r) => /data\/spaceeng/.test(r.name)));
  check('a hidden course: nowhere, and its files are not even asked for', !asked && await count(page, '[data-course="spaceeng"]') === 0 && await count(page, KIND('deep') + ' .crs') === 1 && await count(page, KIND('deep') + ' .crs.soon') === 1);      /* the grey window that everybody has while no deep course is open to them */
  await go(page, '/courses');
  check('and in the list of all the courses the deep ones are a grey picture that says "בהכנה"', await count(page, 'main .win[data-course]') === 1 && await count(page, KIND('deep') + ' .win.soon') === 1 && await count(page, KIND('deep') + ' :is(a, button)') === 0 && /קורסי העמקה[\s\S]*בהכנה/.test(await text(page, KIND('deep'))), await text(page, 'main'));
  await go(page, '/course/spaceeng'); check('its address leads home', await where(page) === '#/');
  await page.evaluate(() => { const z = window.CampusAuth.hint().cz; z.s = z.k = ['apollo', 'spaceeng']; z.h = z.e = ['spaceeng']; document.dispatchEvent(new CustomEvent('campus:acct')); });
  await page.waitForSelector(tile('spaceeng'));
  check('who was given access sees it as any other course, with no word that it is hidden from others', !/מוסתר/.test(await text(page, 'main')));
  await done('hidden, then given');
}
{
  const first = await open('/', { note: lv({ k: ['apollo', 'spaceeng'] }), store: {} });
  check('the first visit offers the basic courses, and a way to the others', await count(first.page, 'main [data-course="spaceeng"]') === 0 && await count(first.page, 'main .win[data-course="apollo"]') === 1 && await count(first.page, 'main .kindw a[href="#/courses"]') === 1);
  await shot(first.page, 'kinds-first'); await first.done('first visit, kinds');
  const none = await open('/', { note: lv({ s: [], k: [], q: [], lv: {} }), store: {} });
  let ok = /עוד אין קורס פתוח/.test(await text(none.page, 'main h1'));
  for (const h of ['/courses', '/practice', '/me', '/settings', '/in-person', '/contact']) { await go(none.page, h); ok = ok && await count(none.page, 'main') === 1 && !!(await text(none.page, 'main h1')); if (!ok) { console.log('   ' + h); break; } }
  check('an account that sees no course still has every other screen', ok);
  await none.done('no course at all');
  const locked = await open('/', { note: lv({ k: [], q: ['apollo', 'spaceeng'] }), store: {} });
  check('when all of them are locked the home shows them and says what to do', await count(locked.page, 'main a.crs.lock') === 2 && /אפשר לבקש גישה/.test(await text(locked.page, 'main .lead')));
  for (const h of ['/practice', '/me', '/settings']) await go(locked.page, h);
  await locked.done('all locked');
}

/* ---------- 3. the daily practice ---------- */
console.log('3. the daily practice');
{
  const { page, done } = await open('/practice');
  check('the daily practice is a place of the campus, with the navigation around it', await count(page, '#bar .nav') === 1 && await count(page, 'main.plc') === 1 && !(await page.evaluate(() => document.body.classList.contains('in-player'))));
  check('it says what the practice of today builds, how many questions that takes and how long, and the days in a row', await text(page, 'main .lead h1') === 'היום עולה המנוע' && /^12 שאלות, בערך \d+ דקות\.$/.test(await text(page, 'main .lead > p:not([class])')) && await text(page, 'main .lead .df-l') === '3 ימים ברצף', await text(page, 'main .lead'));
  check('which launcher stands on the pad, how many practices are left until it flies, and a line for each of its four parts: three are built, one waits; the window at their end leads to all the launchers', /^דגם 1 מתוך 7/.test(await text(page, 'main .lead .df-h')) && /נשארו 2 תרגולים לשיגור/.test(await text(page, 'main .lead .df-n')) && await count(page, 'main .lead .df-t i') === 4 && await count(page, 'main .lead .df-t i.d') === 3 && await count(page, 'main .lead .df-t i.t') === 1 && await page.getAttribute('main .lead a.df-e', 'aria-label') === 'כל המשגרים' && await page.getAttribute('main .lead a.df-e', 'href') === '#/practice/launchers', await text(page, 'main .lead'));
  check('one button begins, and why it works is one press away', await count(page, 'main .lead .btn') === 1 && await page.getAttribute('main .lead .btn', 'href') === '#/practice/go' && await page.getAttribute('main .lead a.lnk', 'href') === '#/practice/why' && /למה חמש דקות ביום/.test(await text(page, 'main .lead a.lnk')));
  await shot(page, 'practice');
  await go(page, '/practice/why');
  check('why it works: a film, and the same in three sentences', await count(page, '.player video') === 1 && await count(page, '.done-s p') === 3 && /להישכח/.test(await text(page, '.done-s')) && await page.getAttribute('.ptop a.back', 'href') === '#/practice');
  await go(page, '/practice');
  await page.click('main .lead .btn'); await drawn(page);
  check('the questions run on an address of their own, full screen', await where(page) === '#/practice/go' && await page.evaluate(() => document.body.classList.contains('in-player')) && await count(page, '#bar') === 0 && await count(page, '.q-t') === 1);
  check('its close button leads back to the practice', await page.getAttribute('.ptop a.back', 'href') === '#/practice');
  await page.click('.ptop a.back'); await drawn(page);
  check('closing comes back to it', await where(page) === '#/practice' && await count(page, 'main.plc') === 1, await where(page));
  await done('practice, due');
  const h = await open('/');
  await h.page.click('main a.day'); await drawn(h.page);
  check('a round started from the home screen closes back to it', await where(h.page) === '#/practice/go' && await h.page.getAttribute('.ptop a.back', 'href') === '#/');
  await h.done('practice, from home');
}
{
  const { page, done } = await open('/practice', { store: partway({ cards: 'later' }) });
  check('nothing waits today: five questions of what was learnt build the part of the day', await text(page, 'main .lead > p:not([class])') === 'חמש שאלות ממה שלמדת.' && await text(page, 'main .lead h1') === 'היום עולה המנוע' && await page.getAttribute('main .lead .btn', 'href') === '#/practice/more' && await count(page, '#bar .badge') === 0 && await page.title() === 'תרגול יומי | קמפוס חלל' && await page.evaluate(() => window.__icon) === 0, await text(page, 'main .lead'));
  await go(page, '/practice/go');
  check('the address of a round with nothing waiting opens the practice', await where(page) === '#/practice');
  await done('practice, free');
  const t = await open('/practice', { store: partway({ cards: 'later', today: true }) });
  check('a day that already counts asks for nothing more: it is built, what comes tomorrow, and the way on to the lesson', await text(t.page, 'main .lead h1') === 'המנוע במקום' && await text(t.page, 'main .lead .df-m') === 'מחר: שיגור.' && await count(t.page, 'main .lead .df-t i.d') === 4 && await count(t.page, 'main .lead .df-t i.t') === 0 && /^#\/lesson\//.test(await t.page.getAttribute('main .lead .btn', 'href')), await text(t.page, 'main .lead'));
  await t.done('practice, today counted');
}
{
  const { page, done } = await open('/practice', { store: {} });
  check('before the first topic: the practice starts after it, with the way to it', /התרגול מתחיל אחרי הנושא הראשון/.test(await text(page, 'main .lead h1')) && await page.getAttribute('main .lead .btn', 'href') === '#/' && await count(page, 'main .df-n, main .df-w') === 0, await text(page, 'main .lead'));
  await go(page, '/practice/more');
  check('and no round opens yet', await where(page) === '#/practice');
  await done('practice, new');
}

/* ---------- 4. the progress of the learner ---------- */
console.log('4. the progress of the learner');
{
  const { page, done } = await open('/me');
  const star = (id) => 'main .mp-map a[data-ch="' + id + '"]', fact = async (n) => ((await page.$$eval('main .mp-f>div', (l) => l.map((e) => [e.querySelector('dt').textContent, e.querySelector('dd').textContent]))).find((x) => x[0] === n) || [])[1];
  await skyIn(page);
  const how = await text(page, 'main .mp-p');
  check('"ההתקדמות שלי" begins with how far: the percent beside the name of the course, topics out of all, and in one sentence the chapters and the time that is left', (await text(page, 'main .mp-c')).split(/\s+/).join(' ') === C.name + ' ' + FAR.pc && await text(page, 'main h1') === DONE1 + ' מתוך ' + LESSONS + ' נושאים' && /^פרק אחד הושלם, ואחד באמצע\. נשארו \d+ שעות\.$/.test(how) && says(how, FAR.left), await text(page, 'main .mp-say'));
  check('the numbers, each one once: the practice exam, what is still remembered, the topics of this week and the days in a row', await fact('במבחן התרגול') === '85' && /^9\d%$/.test(await fact('נשאר בזיכרון')) && await fact('נושא השבוע') === '1' && await fact('ימים ברצף') === '3' && await count(page, 'main .mp-f>div') === 4 && !/ציון|סטריק/.test(await text(page, 'main')), await text(page, 'main .mp-f'));
  check('what is next, and one button that goes there', /הנושא הבא בפרק 2/.test(await text(page, 'main .mp-n small')) && await text(page, 'main .mp-n b') === ch2.lessons[2].n && await page.getAttribute('main .mp-n a.btn', 'href') === '#/lesson/' + ch2.id + '/' + ch2.lessons[2].id && await count(page, 'main .btn') === 1, await text(page, 'main .mp-n'));
  const sky = await page.evaluate(() => ({ stars: document.querySelectorAll('.sky-me .sk-s').length, k: [...document.querySelectorAll('.sky-me .sk-s')].map((e) => +e.style.getPropertyValue('--k')), lines: document.querySelectorAll('.sky-me .l0').length, lit: document.querySelectorAll('.sky-me .l1').length,
    far: [...document.querySelectorAll('main .mp-map li')].map((e, i) => { const a = document.querySelectorAll('.sky-me .sk-s')[i].getBoundingClientRect(), b = e.firstChild.getBoundingClientRect(), x = a.left + a.width / 2, y = a.top + a.height / 2; return Math.round(Math.hypot(Math.max(b.left - x, 0, x - b.right), Math.max(b.top - y, 0, y - b.bottom))); }) }));
  check('a star for every chapter, with its name beside it: a chapter that was done is the largest, one in the middle is smaller, and the line from it is lit', sky.stars >= C.chapters.length && await count(page, 'main .mp-map li') === C.chapters.length && sky.k[0] > sky.k[1] && sky.k[1] > sky.k[2] && sky.k.slice(2, C.chapters.length).every((k) => k === sky.k[2]) && sky.lit >= 2 && sky.lit < sky.lines && Math.max(...sky.far) < 30, sky);
  check('at the stars: the result of the exam, and where the learner is now', /מבחן 85/.test(await text(page, star(ch1.id))) && /הושלם|תוצאה במבחן התרגול 85/.test(await page.getAttribute(star(ch1.id), 'aria-label')) && (await text(page, star(ch2.id))).endsWith('כאן עכשיו, ' + FAR2.pc) && await count(page, 'main .mp-map .k-here') === 1 && await count(page, 'main .mp-map .k-none') === C.chapters.length - 2, await text(page, 'main .mp-map'));
  check('one course: its name, and nothing to choose', await count(page, 'main p.mp-c') === 1 && await count(page, 'main [data-mine], main [data-mine-open]') === 0);
  check('the details of the account are in the settings, not here; and a learner on nobody\'s list is shown no manager', await count(page, '#myAcct') === 0 && await page.locator('#myCmd').isHidden());
  await shot(page, 'me');
  await page.click(star(ch1.id)); await drawn(page);
  check('a star opens the course on its chapter', await where(page) === '#/course/apollo' && await page.getAttribute('main.course .chs button.on', 'data-ch') === ch1.id, await page.getAttribute('main.course .chs button.on', 'data-ch'));
  await done('progress');
}
{
  /* two courses: one at a time, and the name of the other one shows it in the same place */
  const two = partway(), st = JSON.parse(two['etz7-state:solo']), S = JSON.parse(await readFile(join(ROOT, 'maslul/data/spaceeng.json'), 'utf8')), all = S.chapters.reduce((n, c) => n + c.lessons.length, 0);
  st.topics[S.chapters[0].id] = { lessons: { [S.chapters[0].lessons[0].id]: { done: ago(1) } } }; two['etz7-state:solo'] = JSON.stringify(st);
  const { page, done } = await open('/me', { store: two }), names = () => page.$$eval('main [data-mine]', (l) => l.map((b) => [b.dataset.mine, b.getAttribute('aria-pressed')])), look = () => page.evaluate(() => [...document.querySelectorAll('.sky-me .sk-p')].pop().style.backgroundImage);
  await skyIn(page); const was = await look();
  check('two courses: their names stand side by side with how much of each, and the course the learner is in is shown', same(await names(), [['apollo', 'true'], ['spaceeng', 'false']]) && /\d+%[\s\S]*\d+%/.test(await text(page, 'main .mp-cs')) && await text(page, 'main h1') === DONE1 + ' מתוך ' + LESSONS + ' נושאים', await text(page, 'main .mp-cs'));
  await page.click('main [data-mine="spaceeng"]'); await skyIn(page);
  check('a press on the other one shows it in place: its words, its chapters, and a sky of its own', same(await names(), [['apollo', 'false'], ['spaceeng', 'true']]) && await text(page, 'main h1') === '1 מתוך ' + all + ' נושאים', await text(page, 'main h1'));
  check('and nothing of the first one is left', await count(page, 'main .mp-map li') === S.chapters.length && await count(page, '.sky-me') === 1 && await look() !== was && await where(page) === '#/me' && await page.getAttribute('main .mp-n a.btn', 'href') === '#/lesson/' + S.chapters[0].id + '/' + S.chapters[0].lessons[1].id, [await count(page, '.sky-me'), await page.getAttribute('main .mp-n a.btn', 'href')]);
  await page.evaluate(() => window.dispatchEvent(new StorageEvent('storage', { key: 'campus:dig:solo' }))); await page.waitForTimeout(60);
  check('drawn again by itself, it stays on the course that was chosen, with its sky and its names in place', same(await names(), [['apollo', 'false'], ['spaceeng', 'true']]) && await page.evaluate(() => !!document.querySelector('.mp.lit') && !!document.querySelector('.sky-me.on .sk-s')));
  await done('progress, two courses');
}
{
  /* on a phone the sky is the head of the page: numbers at its stars, then the words, and the chapters as a list */
  const { page, done } = await open('/me', { width: 390 }); await skyIn(page);
  const r = await page.evaluate(() => { const b = (q) => document.querySelector(q).getBoundingClientRect(), n = [...document.querySelectorAll('.sky-me .sk-d')].map((e) => e.getBoundingClientRect()), d = b('.mp-f');
    return { nums: n.length, inside: n.every((x) => x.left >= 0 && x.right <= innerWidth && x.bottom < b('.mp-say').top), apart: n.every((x, i) => n.every((y, j) => j <= i || x.right <= y.left || y.right <= x.left || x.bottom <= y.top || y.bottom <= x.top)), btn: b('.mp-n .btn').bottom < b('.tabbar').top, facts: d.bottom <= b('.tabbar').top, list: b('.mp-map').top > d.bottom, rows: [...document.querySelectorAll('.mp-map a')].every((e) => e.getBoundingClientRect().height >= 44) }; });
  check('on a phone: a number at every star, the button and the numbers over the tabs, and the chapters under them as a list', r.nums === C.chapters.length && r.inside && r.apart && r.btn && r.facts && r.list && r.rows, r);
  await shot(page, 'me-phone');
  await done('progress, phone');
}
{
  const { page, done } = await open('/me', { store: {} });
  check('before any topic: what will show here, and the way to choose a course', await text(page, 'main h1') === 'עוד לא התחלת' && /הנושא הראשון ידליק את הכוכב הראשון/.test(await text(page, 'main .mp-p')) && !/\d/.test(await text(page, 'main .mp-say')) && await count(page, 'main .mp-map li') === 0 && await page.getAttribute('main .mp-n a.btn', 'href') === '#/', await text(page, 'main'));
  await done('progress, new');
  const p2 = await open('/me', { meFails: true });
  check('when the account cannot be reached the progress still shows', await text(p2.page, 'main h1') === DONE1 + ' מתוך ' + LESSONS + ' נושאים');
  await p2.done('progress, no account');
}

/* ---------- 5. the settings ---------- */
console.log('5. the settings');
const foldOf = (page, name) => page.locator('main details.fold').filter({ has: page.locator('summary b', { hasText: name }) });
const kept5 = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('campus:set') || 'null'));
{
  const { page, done } = await open('/settings');
  check('the settings: one row for everything about the look, then the rest', await page.locator('main .set-go[href="#/settings/look"]').isVisible() && await count(page, 'main [data-pick]') === 0 && /עיצוב המערכת[\s\S]*תרגול יומי[\s\S]*סרטונים וצלילים[\s\S]*החשבון שלי[\s\S]*מה נשמר עליי[\s\S]*מחיקת החשבון/.test(await text(page, 'main')), await text(page, 'main'));
  await page.click('main .set-go'); await drawn(page);
  check('it opens the look, all of it on one screen, with a way back to the settings', await where(page) === '#/settings/look' && /עיצוב המערכת/.test(await text(page, 'main h1')) && await page.locator('main .lk[data-pick]').first().isVisible() && await count(page, 'main details.fold') === 0 && same(await hrefs(page, HERE), ['#/settings']) && await count(page, 'main a[href="#/settings"]') === 1);
  await page.click('main a[href="#/settings"]'); await drawn(page);
  /* the sounds of the site (maslul/fx.js) have their one switch here; a regular screen carries no sound button */
  const sw = page.locator('main button.sw[data-fx-sound]');
  check('the sounds: one switch, on at first', await sw.count() === 1 && await page.locator('[data-fx-sound]').count() === 1 && await sw.getAttribute('aria-pressed') === 'true' && /צלילים: פועלים/.test(await sw.getAttribute('aria-label')));
  await sw.click();
  check('the sounds: off is kept on the device, and the switch says so', await sw.getAttribute('aria-pressed') === 'false' && /צלילים: כבויים/.test(await sw.getAttribute('aria-label')) && await page.evaluate(() => localStorage.getItem('maslul:sound')) === '0');
  await sw.click();
  check('the sounds: on again', await sw.getAttribute('aria-pressed') === 'true' && await page.evaluate(() => localStorage.getItem('maslul:sound')) === '1');
  const kept = foldOf(page, 'מה נשמר עליי');
  await kept.locator('summary').click();
  check('what is kept about the learner, where, and who sees it', /מה נשמר עליי, ומי רואה את זה/.test(await kept.locator('summary').innerText()) && /מנהלי הקמפוס[\s\S]*נשמרת בחשבון ועוברת בין מכשירים[\s\S]*מידע מסווג/.test(await kept.innerText()), await kept.innerText());
  await shot(page, 'settings');
  await done('settings');
}
/* the daily practice: how long it is, and the reminder */
{
  const many = partway(), st = JSON.parse(many['etz7-state:solo']);
  CARDS.slice(0, 26).forEach((c) => { st.cards[c.id] = { due: NOW.getTime() - DAY, topic: c.ch, seeded: NOW.getTime() - 3 * DAY }; });
  many['etz7-state:solo'] = JSON.stringify(st);
  const { page, done } = await open('/settings', { store: many });
  const len = (n) => page.locator('main [data-set="n:' + n + '"]');
  check('the length of a practice: 5, 10 or 15 minutes, ten at first, with how many questions that is', await page.locator('main [data-set^="n:"]').count() === 3 && await len(20).getAttribute('aria-pressed') === 'true' && /עד 20 שאלות/.test(await text(page, 'main [data-say="n"]')));
  await go(page, '#/practice'); const was = await text(page, '#lead, .lead');
  await go(page, '#/settings'); await len(10).click();
  check('a shorter one is marked, said and kept in the account', await len(10).getAttribute('aria-pressed') === 'true' && await len(20).getAttribute('aria-pressed') === 'false' && /עד 10 שאלות/.test(await text(page, 'main [data-say="n"]')) && same(await kept5(page), { n: 10 }));
  await go(page, '#/practice'); const now = await text(page, '#lead, .lead');
  check('and the practice of today is that long', /20 שאלות, בערך 10 דקות/.test(was) && /10 שאלות, בערך 5 דקות/.test(now), [was, now]);
  await go(page, '#/practice/go');
  check('also in the round itself', /מתוך 10(?!\d)/.test(await page.evaluate(() => document.getElementById('app').outerHTML)), await page.evaluate(() => (document.getElementById('app').outerHTML.match(/.{0,40}מתוך.{0,12}/g) || []).join(' | ')));
  await go(page, '#/settings');
  const rem = foldOf(page, 'תזכורת יומית'); await rem.locator('summary').click(); await page.fill('#rvAt', '07:30'); await page.locator('#rvAt').blur();
  const g = decodeURIComponent(await page.getAttribute('#rvG', 'href'));
  check('the reminder: the hour that was chosen, in the calendar of the learner, with the way to the practice of the campus', /T073000\//.test(g) && /קמפוס חלל/.test(g) && /maslul\/#\/practice&/.test(g) && /07:30/.test(await rem.locator('summary').innerText()) && (await kept5(page)).r === '07:30', g);
  const [ics] = await Promise.all([page.waitForEvent('download'), rem.locator('[data-rv="ics"]').click()]);
  const file = await readFile(await ics.path(), 'utf8');
  check('or a file for any other calendar', /DTSTART:\d{8}T073000/.test(file) && /SUMMARY:תרגול יומי בקמפוס חלל/.test(file) && /URL:.*#\/practice\r/.test(file) && !/אפולו/.test(file), file);
  await done('settings, practice');
}
/* a value that is not one of the choices is the ordinary one */
{
  const { page, done } = await open('/settings', { store: { ...partway(), 'campus:set': '{"n":"<b>","v":99,"a":"x","r":"25:77"}' } });
  check('strange values are read as the ordinary ones', same(await page.$$eval('main [data-set][aria-pressed="true"]', (l) => l.map((b) => b.dataset.set)), ['n:20', 'v:1']) && await page.getAttribute('main [data-set-a]', 'aria-pressed') === 'true' && await page.inputValue('#rvAt') === '20:00');
  await done('settings, strange');
}
/* the films: their speed, and whether they begin by themselves */
{
  const { page, done } = await open('/settings');
  await page.evaluate(() => { window.__plays = 0; HTMLMediaElement.prototype.play = function () { window.__plays++; return Promise.resolve(); }; });
  const film = async (n) => { await go(page, '#/lesson/ap02/L' + n); await page.waitForSelector('.les-v video', { state: 'attached' }); await page.waitForTimeout(700); return page.evaluate(() => { const v = document.querySelector('.les-v video'); return [v.playbackRate, v.defaultPlaybackRate, window.__plays]; }); };
  const a = await film(3);
  check('at first a film runs at its own speed and begins by itself', a[0] === 1 && a[1] === 1 && a[2] >= 1, a);
  await go(page, '#/settings'); await page.click('main [data-set="v:1.5"]'); await page.click('main [data-set-a]');
  check('the speed and the switch are kept', same(await kept5(page), { v: 1.5, a: 0 }) && await page.getAttribute('main [data-set-a]', 'aria-pressed') === 'false');
  await page.evaluate(() => { window.__plays = 0; });
  const b = await film(4);
  check('the next film runs at the speed that was chosen, and waits for a press', same(b, [1.5, 1.5, 0]), b);
  await go(page, '#/practice/why');
  check('and so does the film of the daily practice', await page.evaluate(() => document.querySelector('.reel video').playbackRate) === 1.5);
  await done('settings, films');
}
/* the account: its details, the other devices, and asking to delete it */
{
  const { page, done } = await open('/settings', { othersFail: true });
  const mine = foldOf(page, 'הפרטים שלי'); await mine.locator('summary').click();
  check('my details open in the settings: name, phone and the address, and no word about an affiliation (also not one saved in the past)', /דנה לוי/.test(await mine.locator('summary').innerText()) && /דנה לוי[\s\S]*dana@example\.org[\s\S]*0501234567/.test(await text(page, '#myAcct')) && !/שיוך|גוף|תפקיד/.test(await text(page, '#myAcct')) && await count(page, '#myAcct [data-my="edit"]') === 1, await text(page, '#myAcct'));
  await page.click('#myAcct [data-my="edit"]');
  check('"עריכת הפרטים" opens the form in place, filled: a full name and a phone, and no other field', await page.inputValue('#myForm [name="full_name"]') === 'דנה לוי' && await page.inputValue('#myForm [name="phone"]') === '0501234567'
    && same(await page.$$eval('#myForm input, #myForm select, #myForm textarea', (l) => l.map((e) => e.name)), ['full_name', 'phone']), await page.$$eval('#myForm input, #myForm select, #myForm textarea', (l) => l.map((e) => e.name)));
  await page.fill('#myForm [name="full_name"]', '');
  await page.click('#myForm button[type="submit"]');
  check('a required field left empty is marked, and nothing is sent', /שדה חובה/.test(await text(page, '#myForm [data-f="full_name"] .f-err')) && (await rpcs(page, 'register')).length === 0);
  await page.fill('#myForm [name="full_name"]', 'דנה לוי כהן');
  await page.click('#myForm button[type="submit"]'); await page.waitForSelector('#myAcct .f-msg.ok');
  check('saving sends the name and the phone alone (campus.register), without accepting the terms again', same(await lastRpc(page, 'register'), { p_full_name: 'דנה לוי כהן', p_phone: '0501234567', p_org: {}, p_accept: false }), await lastRpc(page, 'register'));
  check('and the new details show in their place', /הפרטים עודכנו/.test(await text(page, '#myAcct')) && /דנה לוי כהן/.test(await text(page, '#myAcct')) && await count(page, '#myForm') === 0, await text(page, '#myAcct'));
  await page.click('#myAcct [data-my="edit"]');
  await page.click('#myForm [data-my="cancel"]');
  check('"ביטול" closes the form and sends nothing more', await count(page, '#myForm') === 0 && (await rpcs(page, 'register')).length === 1);
  const oth = page.locator('main [data-others]');
  await oth.click(); await page.waitForTimeout(60);
  check('the other devices: when it did not work it says so, and can be pressed again', await oth.isEnabled() && !/בוצע/.test(await text(page, '#othSay')) && !/נשאר מחובר/.test(await text(page, '#othSay')), await text(page, '#othSay'));
  await oth.click(); await page.waitForTimeout(60);
  check('the other devices are signed out, and this one stays', await oth.isHidden() && /בוצע/.test(await text(page, '#othSay')) && await page.evaluate(() => window.__others === 2 && !window.__out));
  const del = foldOf(page, 'מחיקת החשבון'); await del.locator('summary').click(); await page.click('[data-del="ask"]');
  check('asking to delete the account is asked twice', await count(page, '[data-del="send"]') === 1 && !(await rpcs(page, 'send_inquiry')).length);
  await page.click('[data-del="no"]');
  check('and can be left', await count(page, '[data-del="ask"]') === 1 && !(await rpcs(page, 'send_inquiry')).length);
  await page.click('[data-del="ask"]'); await page.click('[data-del="send"]'); await page.waitForSelector('#delAsk a[href="#/contact"]');
  const sent = await lastRpc(page, 'send_inquiry');
  check('the request reaches the team as a message about the account', sent.p_kind === 'contact' && sent.p_answers.topic === 'חשבון והרשאות' && /למחיקת החשבון/.test(sent.p_answers.text) && /הבקשה נשלחה/.test(await text(page, '#delAsk')), sent);
  await go(page, '#/practice'); await go(page, '#/settings'); await foldOf(page, 'מחיקת החשבון').locator('summary').click(); await page.waitForSelector('#delAsk a[href="#/contact"]');
  check('and is not sent twice', await count(page, '[data-del="ask"]') === 0 && /14/.test(await text(page, '#delAsk')) && (await rpcs(page, 'send_inquiry')).length === 1);
  await foldOf(page, 'הפרטים שלי').locator('summary').click(); await page.click('#myAcct [data-my="out"]');
  check('"יציאה מהחשבון" signs out', await page.evaluate(() => window.__out) === 1);
  await done('settings, account');
}
{
  /* the form is still a setting: a field an admin adds is shown and edited with the rest, and an answer to a field that is gone is not */
  const { page, done } = await open('/settings', { me: meOf(LEARNER, { extra: EXTRA, profile: { org: { city: 'חיפה', about: 'לומדת בערבים', org: 'גוף ישן' } } }) }); await foldOf(page, 'הפרטים שלי').locator('summary').click();
  check('a field added to the registration form is shown in the details, and an old answer to a field that is gone is not', /עיר מגורים[\s\S]*חיפה/.test(await text(page, '#myAcct')) && !/גוף ישן/.test(await text(page, '#myAcct')), await text(page, '#myAcct'));
  await page.click('#myAcct [data-my="edit"]');
  await page.fill('#myForm [name="city"]', 'עכו');
  await page.click('#myForm button[type="submit"]');
  await page.waitForSelector('#myAcct .f-msg.ok');
  check('and it is saved with the name and the phone, without the old answer', same(await lastRpc(page, 'register'), { p_full_name: 'דנה לוי', p_phone: '0501234567', p_org: { city: 'עכו', about: 'לומדת בערבים' }, p_accept: false }), await lastRpc(page, 'register'));
  await done('settings, a form with added fields');
  const p2 = await open('/settings', { meFails: true }); await foldOf(p2.page, 'הפרטים שלי').locator('summary').click();
  check('when the account cannot be reached the details say so, and can be asked again', /הפרטים לא נטענו/.test(await text(p2.page, '#myAcct')) && await count(p2.page, '#myAcct [data-my="again"]') === 1, await text(p2.page, '#myAcct'));
  await p2.done('settings, no account');
  const p3 = await open('/settings', { me: meOf(LEARNER, { profile: { status: 'pending' } }) }); await foldOf(p3.page, 'הפרטים שלי').locator('summary').click();
  check('an account that waits for approval is told so, with no editing', /מחכה לאישור/.test(await text(p3.page, '#myAcct')) && await count(p3.page, '#myAcct [data-my="edit"]') === 0, await text(p3.page, '#myAcct'));
  await p3.done('settings, pending');
}
{
  const { page, done } = await open('/sys/settings', { note: TRAINEE, store: {} });
  check('the in-person system has the same settings, inside its own screens', /הגדרות/.test(await text(page, 'main h1')) && same(await hrefs(page, HERE), ['#/sys/settings']) && await count(page, PLACES + '[href="#/sys/me"]') === 1 && await count(page, PLACES + '[href="#/me"]') === 0);
  check('its practice has a length of its own, and its reminder leads to it', await count(page, 'main [data-set^="n:"]') === 0 && await count(page, 'main [data-set^="v:"]') === 4 && /#\/sys\/practice\/go/.test(decodeURIComponent(await page.getAttribute('#rvG', 'href'))));
  await done('settings, system');
}

/* ---------- 6. writing to the team ---------- */
console.log('6. writing to the team');
{
  const { page, done } = await open('/contact', { db: { mine: INQ } });
  check('"יצירת קשר": the questionnaire of the database, field by field', /יצירת קשר/.test(await text(page, 'main h1')) && await count(page, '#inqForm .f-row') === 2 && await count(page, '#inqForm select[name="topic"] option') === 6 && await count(page, '#inqForm textarea[name="text"]') === 1);
  check('no confirmation box on a message', await count(page, '#inqForm [name="_ok"]') === 0);
  await page.click('#inqForm button[type="submit"]');
  check('what is required is marked, and nothing is sent', await count(page, '#inqForm [aria-invalid="true"]') === 2 && (await rpcs(page, 'send_inquiry')).length === 0);
  await page.selectOption('#inqForm [name="topic"]', 'תקלה באתר');
  await page.fill('#inqForm [name="text"]', 'הכפתור לא עובד');
  await page.click('#inqForm button[type="submit"]');
  await page.waitForSelector('.inq-ok');
  check('the message is sent with its answers (campus.send_inquiry)', same(await lastRpc(page, 'send_inquiry'), { p_kind: 'contact', p_answers: { topic: 'תקלה באתר', text: 'הכפתור לא עובד' }, p_confirm: false }), await lastRpc(page, 'send_inquiry'));
  check('the screen says it was sent, and lists it with the earlier ones', /הפנייה נשלחה/.test(await text(page, '.inq-ok')) && await count(page, '#inqMine [data-inq]') === 2, await text(page, '#inqMine'));
  check('the answer of the team shows under the message it answers', /תשובת הצוות: תוקן, תודה על הדיווח\./.test(await text(page, '#inqMine [data-inq="3"]')) && /טופלה/.test(await text(page, '#inqMine [data-inq="3"]')));
  check('requests for a course are not mixed into the messages', await count(page, '#inqMine [data-inq="5"]') === 0);
  await page.click('#inqMore');
  check('"פנייה נוספת" opens an empty form again', await page.inputValue('#inqForm [name="text"]') === '');
  await shot(page, 'contact');
  await done('contact');
}
{
  const { page, ctx } = await open('/contact', { meFails: true });
  check('no answer from the account: the screen says so', /הטופס לא נטען/.test(await text(page, 'main')), await text(page, 'main'));
  await Promise.all([page.waitForEvent('load', { timeout: 8000 }).catch(() => {}), page.locator('main .me-acts .btn').click()]);
  await page.waitForSelector('#app:not([aria-busy])');
  check('"לנסות שוב" loads the page again and stays on the same screen', new URL(page.url()).hash === '#/contact', page.url());
  await ctx.close();
}
{
  const { page, done } = await open('/request-course', { db: { mine: INQ } });
  check('"בקשה לקורס חדש": a short questionnaire about the course', /בקשה לקורס חדש/.test(await text(page, 'main h1')) && await count(page, '#inqForm .f-row') === FORMS.course_request.length && /בלי מספרי יחידות מסווגים/.test(await text(page, '#inqForm [data-f="unit"]')));
  check('it explains that courses are built with the campus team', /נבנים יחד עם צוות הקמפוס/.test(await text(page, 'main .hello')));
  await page.fill('#inqForm [name="title"]', 'מבוא לחישה מרחוק');
  await page.selectOption('#inqForm [name="field"]', 'חלל ולוויינות');
  await page.fill('#inqForm [name="unit"]', 'בית הספר למודיעין');
  await page.fill('#inqForm [name="learners"]', '0');
  await page.fill('#inqForm [name="goal"]', 'לקרוא תוצרים בסיסיים');
  await page.click('#inqForm button[type="submit"]');
  check('a number out of its range is marked', /מספר שלם/.test(await text(page, '#inqForm [data-f="learners"] .f-err')) && (await rpcs(page, 'send_inquiry')).length === 0);
  await page.fill('#inqForm [name="learners"]', '60');
  await page.click('#inqForm button[type="submit"]');
  check('without confirming that the course is unclassified nothing is sent', /צריך לסמן את האישור/.test(await text(page, '#inqOkErr')) && (await rpcs(page, 'send_inquiry')).length === 0);
  check('the confirmation names the rule: unclassified, no classified details', /בלתי מסווג \(בלמ״ס\)/.test(await text(page, '#inqForm .f-check')));
  await page.check('#inqForm [name="_ok"]');
  await page.click('#inqForm button[type="submit"]');
  await page.waitForSelector('.inq-ok');
  check('the request is sent with its answers and the confirmation', same(await lastRpc(page, 'send_inquiry'), { p_kind: 'course', p_answers: { title: 'מבוא לחישה מרחוק', field: 'חלל ולוויינות', unit: 'בית הספר למודיעין', learners: 60, goal: 'לקרוא תוצרים בסיסיים' }, p_confirm: true }), await lastRpc(page, 'send_inquiry'));
  check('the requests of the learner are listed, with their state', await count(page, '#inqMine [data-inq]') === 2 && /בטיפול/.test(await text(page, '#inqMine [data-inq="5"]')));
  await shot(page, 'request-course');
  await done('request a course');
}
{
  const a = await open('/request-course', { me: meOf(LEARNER, { profile: { status: 'pending' } }) });
  check('an account that is not active yet cannot ask for a course, and is sent to the contact form', /הבקשה נפתחת לחשבון רשום[\s\S]*אחרי שהחשבון פעיל/.test(await text(a.page, '#inq')) && await count(a.page, '#inqForm') === 0 && await count(a.page, '#inq a[href="#/contact"]') === 1);
  await a.done('request, pending');
  const b = await open('/contact', { me: meOf(LEARNER, { forms: { profile: FORMS.profile } }), failAll: 'PGRST202' });
  check('before the database has the questionnaires the screen says so plainly', /הטופס ייפתח בקרוב/.test(await text(b.page, '#inq')) && await count(b.page, '#inqForm') === 0);
  await b.done('contact, not installed');
  const c = await open('/contact', { note: null, me: null });
  check('nobody signed in: a way to sign in, no form', /להיכנס לחשבון/.test(await text(c.page, '#inq')) && await count(c.page, '#inqForm') === 0);
  await c.done('contact, signed out');
  const d = await open('/contact', { fail: 'send_inquiry' });
  await d.page.selectOption('#inqForm [name="topic"]', 'אחר'); await d.page.fill('#inqForm [name="text"]', 'בדיקה');
  await d.page.click('#inqForm button[type="submit"]');
  await d.page.waitForSelector('#inqForm .f-msg.bad');
  check('a message that could not be sent stays in the form, with the reason', /אין חיבור לשרת/.test(await text(d.page, '#inqForm .f-msg')) && await d.page.inputValue('#inqForm [name="text"]') === 'בדיקה' && await d.page.locator('#inqForm button[type="submit"]').isEnabled());
  await d.done('contact, failed');
}

/* ---------- 7. management: who sees what ---------- */
console.log('7. management: who sees what');
const DB = () => ({ courses: COURSES, learners: LEARNERS, people: PEOPLE, inbox: INBOX });
const DBC = () => ({ ...DB(), people: PEOPLE_C, teams: { 'gal@example.org': TEAM }, give: GIVE, over: OVER, stats: STATS, links: LINKS, log: LOG, pulse: PULSE, insight: INSIGHT, pmore: PMORE, sent: SENT });
const DBT = () => ({ ...DBC(), courses: [] });      /* an account that is only a commander is responsible for no course */
{
  const { page, done } = await open('/manage', { db: DB() });
  check('a learner who types the address gets an explanation, and no call to the database', /פתוחים למנהלים ולאחראי קורסים/.test(await text(page, 'main')) && (await rpcs(page)).filter((x) => /manage|admin/.test(x[0])).length === 0 && await count(page, '#mng') === 0);
  await done('manage, learner');
}
{
  const { page, done } = await open('/manage', { note: OWNER, db: { ...DB(), courses: COURSES.slice(0, 1) } });
  check('who is responsible for a course: "הקורסים שבאחריותי", their course only', /הקורסים שבאחריותי/.test(await text(page, '#mng h1')) && same(await hrefs(page, '#mng a.mng-c'), ['#/manage/course/apollo']));
  check('two tabs, the courses and the links; people and the inbox are never asked for', same(await hrefs(page, '.mng-tabs a'), ['#/manage', '#/manage/links']) && (await rpcs(page, 'manage_people')).length === 0 && (await rpcs(page, 'admin_inquiries')).length === 0);
  check('the card of the course: its name, who is responsible, how many learn and were invited', /התהליך המבצעי[\s\S]*יואב כהן/.test(await text(page, 'a.mng-c')) && /3\s*לומדים[\s\S]*1\s*הוזמנו/.test(await text(page, 'a.mng-c .mng-nums')), await text(page, 'a.mng-c'));
  check('no button for a new course', await count(page, '[data-act="add-course"]') === 0);
  await go(page, '/manage/people');
  check('the address of the people screen sends them back to their courses', await page.evaluate(() => location.hash) === '#/manage');
  await page.click('a.mng-c'); await drawn(page);
  check('the course opens: its learners, who is responsible, no settings', await page.evaluate(() => location.hash) === '#/manage/course/apollo' && await count(page, '#mngLearners') === 1 && await count(page, '#mngOwners') === 1 && await count(page, '#mngSet') === 0);
  check('who is responsible cannot name another or remove one', await count(page, '#mngOwners form') === 0 && await count(page, '#mngOwners [data-act="rm-owner"]') === 0 && /מנהל\/ת המערכת/.test(await text(page, '#mngOwners')));
  check('the management row stays marked inside a course', same(await hrefs(page, HERE), ['#/manage']));
  await shot(page, 'manage-owner-course');
  await done('manage, owner');
}
{
  const { page, done } = await open('/manage', { note: ADMIN, admin: true, failAll: 'PGRST202' });
  check('before the database has the roles the screen says the management will open soon', /מסכי הניהול ייפתחו בקרוב/.test(await text(page, '#mng')) && await count(page, '#mng .app-load') === 0);
  await done('manage, not installed');
  const b = await open('/manage', { note: ADMIN, admin: true, fail: 'manage_courses', db: DB() });
  check('a list that could not be read: the reason and "לנסות שוב"', /נתוני הניהול לא נטענו[\s\S]*אין חיבור לשרת/.test(await text(b.page, '#mng')) && await count(b.page, '[data-act="reload"]') === 1);
  await b.done('manage, failed');
}

/* ---------- 8. management of a course ---------- */
console.log('8. management of a course');
const ADM_TABS = ['#/manage', '#/manage/people', '#/manage/courses', '#/manage/access', '#/manage/links', '#/manage/messages', '#/manage/inbox'];
{
  const { page, done } = await open('/manage/courses', { note: ADMIN, admin: true, db: DB() });
  check('an admin: "ניהול הקמפוס" with a tab for each part', /ניהול הקמפוס/.test(await text(page, '#mng h1')) && same(await hrefs(page, '.mng-tabs a'), ADM_TABS));
  check('the tabs carry what waits: one account to approve, two new inquiries', /1/.test(await text(page, '.mng-tabs a[href="#/manage/people"] .badge')) && /2/.test(await text(page, '.mng-tabs a[href="#/manage/inbox"] .badge')));
  check('the place in the navigation shows the same total', /3/.test(await text(page, PLACES + '[href="#/manage"] .badge')));
  check('each course has its round window there, as everywhere, and a course with no photograph a sign', await count(page, 'a.mng-c[data-course="apollo"] .pw img') === 1 && await count(page, 'a.mng-c[data-course="satcom"] .pw img') === 0 && await count(page, 'a.mng-c[data-course="satcom"] .pw .ic') === 1);
  check('every course is listed, with what it is: shown or hidden, open or by invitation, planned', same(await hrefs(page, '#mng a.mng-c'), ['#/manage/course/apollo', '#/manage/course/satcom']) && /פתוח לכולם/.test(await text(page, 'a.mng-c[data-course="apollo"]')) && /בהקמה[\s\S]*מוסתר/.test(await text(page, 'a.mng-c[data-course="satcom"]')), await text(page, '.mng-list'));
  await shot(page, 'manage-courses');
  await page.click('a.mng-c[data-course="apollo"]'); await drawn(page);
  check('the learners of the course, each with a state', await count(page, '#mngLearners .mng-p') === 4 && /לומד\/ת/.test(await text(page, '#mngLearners .mng-p >> nth=0')) && /הוזמן\/ה, עוד לא נכנס\/ה/.test(await text(page, '#mngLearners .mng-p >> nth=3')));
  check('before anyone learnt while signed in, it says when the progress will show', /ההתקדמות מופיעה כאן אחרי שלומדים בקורס כשמחוברים לחשבון/.test(await text(page, '#mngLearners')));
  check('the list comes first: the form of the invitation waits behind one button', await adder(page) === false && await page.isVisible('#mngInv'));
  await page.click('#mngLearners form button[type="submit"]');
  check('an empty invitation asks for an address', /לפחות כתובת מייל או שם משתמש אחד/.test(await text(page, '#mngLearners form .f-msg')) && (await rpcs(page, 'course_invite')).length === 0);
  await page.fill('#mngInv', Array.from({ length: 201 }, (_, i) => 'a' + i + '@example.org').join('\n'));
  await page.click('#mngLearners form button[type="submit"]');
  check('more than 200 addresses at once are refused before sending', /עד 200 כתובות/.test(await text(page, '#mngLearners form .f-msg')) && (await rpcs(page, 'course_invite')).length === 0);
  await page.fill('#mngInv', 'New1@Example.org, known@example.org\nnew1@example.org;  blocked@example.org\nnot!an!address');
  await page.click('#mngLearners form button[type="submit"]'); await drawn(page);
  await page.waitForSelector('.mng-res');
  check('a list of addresses, in any shape, is sent once: lower case, no doubles', same(await lastRpc(page, 'course_invite'), { p_course: 'apollo', p_emails: ['new1@example.org', 'known@example.org', 'blocked@example.org', 'not!an!address'] }), await lastRpc(page, 'course_invite'));
  check('the answer for each address: joined, invited, blocked, not valid', /1 צורפו לקורס, 1 הוזמנו[\s\S]*1 חסומים, 1 לא תקינות/.test(await text(page, '.mng-res')) && /blocked@example\.org, החשבון חסום/.test(await text(page, '.mng-res')) && /not!an!address, כתובת לא תקינה/.test(await text(page, '.mng-res')), await text(page, '.mng-res'));
  check('the list of learners follows', await count(page, '#mngLearners .mng-p') === 6);
  await shot(page, 'manage-course');
  const rm = page.locator('#mngLearners .mng-p', { hasText: 'אורי בן דוד' }).locator('[data-act="rm-learner"]');
  await rm.click();
  check('removing a learner asks first, on the button itself', /להסיר מהקורס\?/.test(await rm.innerText()) && (await rpcs(page, 'course_remove_learner')).length === 0);
  await page.click('#mngLearners .card-h');
  check('a press anywhere else takes the question back', /^הסרה$/.test((await rm.innerText()).trim()) && (await rpcs(page, 'course_remove_learner')).length === 0);
  await rm.click(); await rm.click(); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('the second press removes (campus.course_remove_learner), and says the account is untouched', same(await lastRpc(page, 'course_remove_learner'), { p_course: 'apollo', p_email: 'uri@example.org' }) && /החשבון עצמו לא השתנה/.test(await text(page, '.mng-note')) && await count(page, '#mngLearners .mng-p') === 5);
  await page.fill('#mngOwners form [name="email"]', 'not an address');
  await page.click('#mngOwners form button[type="submit"]');
  check('naming who is responsible needs a full address', /כתובת מייל מלאה/.test(await text(page, '#mngOwners .f-msg')) && (await rpcs(page, 'admin_set_course_owner')).length === 0);
  await page.fill('#mngOwners form [name="email"]', 'Noa@Example.org');
  await page.click('#mngOwners form button[type="submit"]'); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('an admin names who is responsible by email, also before they ever signed in', same(await lastRpc(page, 'admin_set_course_owner'), { p_course: 'apollo', p_email: 'noa@example.org', p_on: true }) && /בכניסה הראשונה/.test(await text(page, '.mng-note')) && /noa@example\.org[\s\S]*עוד לא נכנס\/ה/.test(await text(page, '#mngOwners')));
  const ro = page.locator('#mngOwners .mng-p', { hasText: 'יואב כהן' }).locator('[data-act="rm-owner"]');
  await ro.click(); await ro.click(); await drawn(page);
  check('and removes one, after the same question', same(await lastRpc(page, 'admin_set_course_owner'), { p_course: 'apollo', p_email: 'yoav@example.org', p_on: false }) && !/יואב כהן/.test(await text(page, '#mngOwners')));
  const lvl = (v) => '#mngSet [data-act="set-level"][data-v="' + v + '"]', set = async (v) => { await page.click(lvl(v)); await page.waitForSelector(lvl(v) + '[aria-pressed="true"]'); };
  check('who gets the course is one choice out of three, and it is open', await page.getAttribute(lvl('open'), 'aria-pressed') === 'true' && await count(page, '#mngSet [data-act="set-level"]') === 3 && /כל מי שרשום לקמפוס/.test(await text(page, '#mngSet')));
  await set('request');
  check('"נעול" is saved at once (campus.admin_save_course)', same(await lastRpc(page, 'admin_save_course'), { p_course: 'apollo', p: { status: 'active', enroll_mode: 'request' } }) && /נעול, עם בקשת גישה/.test(await text(page, '.mng-ch')));
  await page.click('#mngSet [data-act="set-kind"][data-v="deep"]'); await page.waitForSelector('#mngSet [data-act="set-kind"][data-v="deep"][aria-pressed="true"]');
  check('its kind the same way', same(await lastRpc(page, 'admin_save_course'), { p_course: 'apollo', p: { settings: { level: 'deep' } } }) && /קורס העמקה/.test(await text(page, '.mng-ch')));
  await set('hidden');
  check('"מוסתר" the same way', same(await lastRpc(page, 'admin_save_course'), { p_course: 'apollo', p: { status: 'hidden' } }));
  const n = (await rpcs(page, 'admin_save_course')).length;
  await page.click(lvl('hidden'));
  check('pressing what is already chosen sends nothing', (await rpcs(page, 'admin_save_course')).length === n);
  check('a built course has no renaming and no deleting here', await count(page, '#mngSet [data-form="rename"]') === 0 && await count(page, '[data-act="del-course"]') === 0);
  check('before the database has the levels it says what hiding does not do', /קובצי התוכן עוד פתוחים לכל חשבון רשום/.test(await text(page, '#mngSet')));
  await page.click('#mng a.back'); await drawn(page);
  check('"לכל הקורסים" goes back to the list', await page.evaluate(() => location.hash) === '#/manage/courses' && await count(page, 'a.mng-c') === 2);
  /* a new planned course */
  await page.click('[data-act="add-course"]');
  check('"קורס חדש בהקמה" opens a short form', await count(page, '[data-form="new-course"]') === 1 && await page.evaluate(() => document.activeElement && document.activeElement.name) === 'id');
  await page.fill('[data-form="new-course"] [name="id"]', 'Sat Com'); await page.fill('[data-form="new-course"] [name="title"]', 'תקשורת');
  await page.click('[data-form="new-course"] button[type="submit"]');
  check('an id with a space is refused', /אות קטנה באנגלית/.test(await text(page, '[data-form="new-course"] .f-msg')) && n === (await rpcs(page, 'admin_save_course')).length);
  await page.fill('[data-form="new-course"] [name="id"]', 'apollo');
  await page.click('[data-form="new-course"] button[type="submit"]');
  check('an id that exists is refused (it would change that course)', /כבר יש קורס עם המזהה הזה/.test(await text(page, '[data-form="new-course"] .f-msg')) && n === (await rpcs(page, 'admin_save_course')).length);
  await page.fill('[data-form="new-course"] [name="id"]', 'remote'); await page.fill('[data-form="new-course"] [name="title"]', 'מבוא לחישה מרחוק'); await page.fill('[data-form="new-course"] [name="unit"]', 'בית הספר למודיעין');
  await page.click('[data-form="new-course"] button[type="submit"]'); await drawn(page);
  await page.waitForSelector('#mngSet');
  check('the planned course is opened hidden, with its field and unit', same(await lastRpc(page, 'admin_save_course'), { p_course: 'remote', p: { title: 'מבוא לחישה מרחוק', subtitle: '', status: 'hidden', settings: { unit: 'בית הספר למודיעין', level: 'base' } } }), await lastRpc(page, 'admin_save_course'));
  check('and its screen opens, saying what to do next', await page.evaluate(() => location.hash) === '#/manage/course/remote' && /הקורס נפתח, מוסתר/.test(await text(page, '.mng-note')) && /בהקמה/.test(await text(page, '.mng-ch')), await text(page, '#mng'));
  check('a planned course can be renamed and deleted', await count(page, '#mngSet [data-form="rename"]') === 1 && await count(page, '[data-act="del-course"]') === 1);
  await page.fill('#mngT', 'חישה מרחוק'); await page.click('#mngSet [data-form="rename"] button[type="submit"]'); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('renaming it', same(await lastRpc(page, 'admin_save_course'), { p_course: 'remote', p: { title: 'חישה מרחוק', subtitle: '' } }) && /חישה מרחוק/.test(await text(page, '.mng-ch h2')));
  await page.click('[data-act="del-course"]'); await page.click('[data-act="del-course"]'); await drawn(page);
  await page.waitForFunction(() => location.hash === '#/manage/courses');
  await drawn(page);
  check('deleting it, after the question, returns to the list without it', same(await lastRpc(page, 'admin_delete_course'), { p_course: 'remote' }) && same((await hrefs(page, '#mng a.mng-c')).sort(), ['#/manage/course/apollo', '#/manage/course/satcom']) && /הקורס נמחק/.test(await text(page, '.mng-note')), await text(page, '#mng'));
  await go(page, '/manage/course/nothere');
  check('a course that does not exist: a plain note and the way back', /הקורס לא נטען/.test(await text(page, '#mng')) && await count(page, '#mng a.back') === 1);
  await done('manage, a course');
}

/* ---------- 9. management of people ---------- */
console.log('8b. levels of access in the management');
{
  const leveled = (note) => ({ ...note, cz: { ...note.cz, s: ['apollo', 'spaceeng'], k: ['apollo', 'spaceeng'], q: [], w: [], n: [], lv: {} } });
  const db = () => { const d = DB(); d.courses = JSON.parse(JSON.stringify(COURSES)); d.courses[0].waiting = 1; d.courses[0].enroll_mode = 'request'; d.courses[1].settings.level = 'deep';
    d.learners = JSON.parse(JSON.stringify(LEARNERS)).concat([{ user_id: 'u7', email: 'tal@example.org', name: 'טל רז', state: 'requested' }, { user_id: 'u8', email: 'nir@example.org', name: 'ניר שגב', state: 'removed' }]); return d; };
  for (const width of [1440, 390]) {
    const { page, done } = await open('/manage/courses', { note: leveled(ADMIN), admin: true, db: db(), width });
    check(width + ': the two kinds stand apart, and the course that somebody asks for says so', same(await page.locator('.mng-k').allInnerTexts(), ['קורסי בסיס', 'קורסי העמקה']) && /בקשת גישה אחת/.test(await text(page, 'a.mng-c[data-course="apollo"]')) && /1/.test(await text(page, '.mng-tabs a[href="#/manage/courses"] .badge')));
    await shot(page, 'levels-manage-' + width);
    await page.click('a.mng-c[data-course="apollo"]'); await drawn(page);
    check(width + ': who asks stands first, apart from the learners', await count(page, '#mngAsk .mng-p') === 1 && await count(page, '#mngLearners > .mng-pl > .mng-p') === 4 && await count(page, '.mng-out .mng-p') === 1);
    check(width + ': it says that who learns already stays', /נשאר\/ת בו גם אחרי נעילה/.test(await text(page, '#mngSet')));
    await shot(page, 'levels-course-' + width);
    await page.click('#mngAsk [data-act="let-in"]'); await page.waitForSelector('.mng-note');
    check(width + ': approving is one press', same(await lastRpc(page, 'course_invite'), { p_course: 'apollo', p_emails: ['tal@example.org'] }) && await count(page, '#mngAsk') === 0 && /הגישה לקורס נפתחה/.test(await text(page, '.mng-note')));
    await done('levels in the management, ' + width);
  }
  const no = await open('/manage/course/apollo', { note: leveled(OWNER), db: db() });
  await no.page.click('#mngAsk [data-act="no-in"]'); await no.page.click('#mngAsk [data-act="no-in"]'); await no.page.waitForSelector('.mng-note');
  check('who is responsible for the course can say no, after a question', same(await lastRpc(no.page, 'course_remove_learner'), { p_course: 'apollo', p_email: 'tal@example.org' }) && /לא אושרה/.test(await text(no.page, '.mng-note')));
  await no.done('a request refused');
  const hd = db(); hd.courses[0].status = 'hidden';
  const hid = await open('/manage/course/apollo', { note: leveled(OWNER), db: hd });
  check('to a hidden course only an admin adds people', /רק מנהלי המערכת/.test(await text(hid.page, '#mngLearners')) && await count(hid.page, '#mngInv') === 0);
  await hid.done('a hidden course, who is responsible');
}

console.log('9. management of people');
const PEOPLE_AT = '.mng-tabs a[href="#/manage/people"] .badge';
const onList = (page) => page.$$eval('#mngAll .mng-p', (l) => l.filter((x) => !x.hidden).map((x) => x.getAttribute('data-person')).join());
{
  const { page, done } = await open('/manage/people', { note: ADMIN, admin: true, db: { ...DB(), stats: STATS } });
  check('accounts that wait for approval come first', await count(page, '#mngWait .mng-p') === 1 && /אורי בן דוד[\s\S]*uri@example\.org/.test(await text(page, '#mngWait')));
  check('every account, with its roles: admin, responsible for a course, a trainee of a system, waiting, blocked', await count(page, '#mngAll .mng-p') === 5 && /מנהל\/ת מערכת/.test(await text(page, '#mngAll [data-person="p1"]')) && /אחראי\/ת: התהליך המבצעי/.test(await text(page, '#mngAll [data-person="p2"]')) &&
    /אפולו י״ח, חניך\/ה/.test(await text(page, '#mngAll [data-person="p3"]')) && /מחכה לאישור/.test(await text(page, '#mngAll [data-person="p4"]')) && /חסום/.test(await text(page, '#mngAll [data-person="p5"]')), await text(page, '#mngAll'));
  check('each with the last learning and how far they are (campus.admin_people_stats)', /למידה אחרונה אתמול, התהליך המבצעי \d+%/.test(await text(page, '#mngAll [data-person="p2"]')) && /עוד לא התחיל\/ה ללמוד/.test(await text(page, '#mngAll [data-person="p1"]')), await text(page, '#mngAll [data-person="p2"]'));
  await shot(page, 'manage-people');
  await page.fill('#mngQ', 'yoav');
  check('the search narrows the list as one types, by name or address', await onList(page) === 'p2');
  await page.fill('#mngQ', 'אין כזה');
  check('and says when nothing fits', await page.locator('#mngAll .mng-none').isVisible());
  await page.fill('#mngQ', '');
  await page.selectOption('#mngF', 'quiet'); const quiet = await onList(page);
  await page.selectOption('#mngF', 'never'); const never = await onList(page);
  await page.selectOption('#mngF', 'blocked'); const shut = await onList(page);
  check('the list can show only who stopped learning, who never began, or who is blocked', quiet === 'p3' && never === 'p1' && shut === 'p5', [quiet, never, shut]);
  await page.selectOption('#mngF', '');
  const [csv] = await Promise.all([page.waitForEvent('download'), page.click('[data-act="csv"]')]);
  const table = await readFile(await csv.path(), 'utf8');
  check('the list goes out as a table that Excel opens in Hebrew', /^campus-people-2026-12-14\.csv$/.test(csv.suggestedFilename()) && table.charCodeAt(0) === 0xfeff && table.split('\r\n').length === 6 && /"יואב כהן","yoav@example\.org"/.test(table), table.slice(0, 300));
  await page.click('#mngWait [data-act="user-status"][data-v="active"]'); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('"לאשר" approves the account in one press (campus.admin_set_user)', same(await lastRpc(page, 'admin_set_user'), { p_user: 'p4', p_status: 'active' }) && /החשבון מאושר/.test(await text(page, '.mng-note')) && await count(page, '#mngWait') === 0);
  check('and the numbers that wait go down, on the tab and in the navigation', await count(page, PEOPLE_AT) === 0 && /2/.test(await text(page, PLACES + '[href="#/manage"] .badge')));
  check('who was invited and has not signed in, with what waits for them', await count(page, '#mngInvited .mng-p') === 2 && /noa@example\.org[\s\S]*אחראי\/ת: יסודות תקשורת לוויינית/.test(await text(page, '#mngInvited')) && /wait@example\.org[\s\S]*לומד\/ת: התהליך המבצעי/.test(await text(page, '#mngInvited')), await text(page, '#mngInvited'));
  const cx = page.locator('#mngInvited .mng-p', { hasText: 'noa@example.org' }).locator('[data-act="cancel-invite"]');
  await cx.click(); await cx.click(); await drawn(page);
  await page.waitForFunction(() => document.querySelectorAll('#mngInvited .mng-p').length === 1);
  check('cancelling what waits for an address, after the question (campus.admin_cancel_invite)', same(await lastRpc(page, 'admin_cancel_invite'), { p_email: 'noa@example.org' }));
  await page.click('[data-act="pick"]');
  check('with every course open several people get a goal or a message, and no course', same(await page.$$eval('#mngDo option', (l) => l.map((o) => o.value)), ['goal', 'message']));
  await done('manage, people');
}
{
  /* one course for several people, on the list of the campus */
  const db = DB(); db.courses = COURSES.concat([{ ...COURSES[0], course_id: 'spaceeng', title: 'הנדסת חלל', enroll_mode: 'request', owners: [] }]);
  const { page, done } = await open('/manage/people', { note: ADMIN, admin: true, db });
  await page.click('[data-act="pick"]');
  check('the choice holds only the courses that are not open to everybody', same(await page.$$eval('#mngBulk [name="course"] option', (l) => l.map((o) => o.value)), ['spaceeng']));
  await page.click('#mngBulk button[type="submit"]');
  check('giving a course to several people needs somebody marked', /לסמן לפחות אדם אחד/.test(await text(page, '#mngBulk .f-msg')) && (await rpcs(page, 'course_invite')).length === 0);
  await page.check('[data-pick="dana@example.org"]'); await page.check('[data-pick="yoav@example.org"]');
  check('it counts who is marked, and a blocked account cannot be', /נבחרו 2 אנשים/.test(await text(page, '#mngN')) && await count(page, '[data-pick="ron@example.org"]') === 0);
  await page.click('#mngBulk button[type="submit"]'); await page.waitForSelector('.mng-note');
  check('and gives it to all of them in one call', same(await lastRpc(page, 'course_invite'), { p_course: 'spaceeng', p_emails: ['dana@example.org', 'yoav@example.org'] }) && /הנדסת חלל: הגישה נפתחה ל-2 אנשים/.test(await text(page, '.mng-note')) && await count(page, '#mngBulk') === 0, await text(page, '.mng-note'));
  await done('manage, one course for several people');
}
{
  /* a campus that was distributed: hundreds of accounts, and still one short screen with everything else of the page under it */
  const MANY = { ...PEOPLE, people: PEOPLE.people.concat(Array.from({ length: 70 }, (_, i) => ({ ...PEOPLE.people[2], id: 'm' + i, name: 'לומדת ' + i, email: 'many' + i + '@example.org' }))) };
  const { page, done } = await open('/manage/people', { note: ADMIN, admin: true, db: { ...DB(), people: MANY } });
  const rows = () => page.$$eval('#mngAll .mng-p', (l) => l.filter((x) => !x.hidden).length);
  const more = '#mngAll [data-act="more-rows"]';
  check('a long list shows its first thirty, and says how many are left', await rows() === 30 && /להציג עוד \(45\)/.test(await text(page, more)), await rows());
  await page.fill('#mngQ', 'many69');
  check('the search looks at everybody, also at who is not shown yet', await rows() === 1 && await count(page, more) === 0);
  await page.fill('#mngQ', '');
  await page.click(more); await page.click(more);
  check('and the rest comes in portions, until there is nothing more to show', await rows() === 75 && await count(page, more) === 0 && await page.evaluate(() => (document.activeElement || document.body).getAttribute('data-person') === 'm55'), await rows());
  /* a row is pressed in the page itself: a click of the test's would first scroll the list to it. The hour stands still here, and with it the frames of the page are a timer of the
     test's own, which comes later than the browser's: the place is read two of them later. That a screen has it from its first frame is held by section 13 of e2e_fx, where time runs */
  const stands = () => page.evaluate(async () => {
    await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));
    return [Math.round(scrollY), document.getElementById('mngQ').value, [...document.querySelectorAll('#mngAll .mng-p')].filter((x) => !x.hidden).length].join();
  });
  const opens = async (id) => { await page.evaluate((id) => document.querySelector('#mngAll [data-person="' + id + '"] a.mng-nm').click(), id); await page.waitForSelector('#prActs'); return page.evaluate(() => scrollY); };
  await page.evaluate(() => scrollTo(0, 2400)); const left = await stands(), top = await opens('m40');
  await page.goBack(); await page.waitForSelector('#mngAll'); const back = await stands();
  await page.fill('#mngQ', 'many6'); const found = await stands(); await opens('m66');
  await page.click('a.back[href="#/manage/people"]'); await page.waitForSelector('#mngAll'); const again = await stands();
  await page.click('.mng-tabs a[href="#/manage/access"]'); await page.waitForSelector('#mngAll', { state: 'detached' }); await page.click('.mng-tabs a[href="#/manage/people"]'); await page.waitForSelector('#mngAll'); const anew = await stands();
  check('back from an account the list stands as it was left: its rows, its place and what was looked for in it. From its tab it opens anew', top === 0 && left === '2400,,75' && back === left && /,many6,11$/.test(found) && again === found && anew === '0,,30', [left, top, back, found, again, anew]);
  /* from outside the management the list is read again. On a slow line it is left before it has come, and its place is still the one of before */
  const out = () => page.waitForFunction(() => location.hash === '#/courses' && !document.getElementById('mng') && !document.querySelector('.app-load'));
  await page.evaluate(() => { scrollTo(0, 700); window.__slow = 'manage_people'; location.hash = '#/courses'; }); await out();
  await page.goBack(); await page.waitForSelector('#mng .app-load'); await page.goForward(); await out(); await page.goBack(); await page.waitForSelector('#mng .app-load');
  await page.evaluate(() => { window.__late(); }); await page.waitForSelector('#mngAll'); const late = await stands();
  check('and also when it was left before it had come', late === '700,,30', late);
  await done('manage, many people');
}
console.log('9b. one account');
{
  const more = { created_at: '2026-12-05T10:00:00Z', phone: '0501234567', sum: TEAM[0].sum, chapters: [{ course_id: 'apollo', ch: ch1.id, title: 'x', done: 5, pct: 85, last_pct: 70, passed: true }, { course_id: 'apollo', ch: ch2.id, title: 'x', done: 1, pct: null }],
    days: { '2026-12-13': 12, '2026-12-14': 30 }, cards: 9, auth: { last_sign_in: '2026-12-14T06:00:00Z' }, evidence: [{ t: '2026-12-13T08:00:00Z', kind: 'exam', text: '<img src=x onerror="window.__x=1">', ok: true }], errors: [], inquiries: [], log: LOG };
  const { page, done } = await open('/manage/people', { note: ADMIN, admin: true, me: { ...meOf(ADMIN, { admin: true }), email: 'maya@example.org' }, db: { ...DBC(), more } });
  await page.click('#mngAll [data-person="p3"] a.mng-nm'); await drawn(page); await page.waitForSelector('#prProg');
  check('a name opens the account, and the tab of the people stays marked', await where(page) === '#/manage/person/p3' && same(await hrefs(page, '.mng-tabs a[aria-current]'), ['#/manage/people']) && same(await lastRpc(page, 'admin_person'), { p_user: 'p3' }));
  const prog = await text(page, '#prProg');
  check('its progress by chapter with the best result of each practice exam, and the last one when it is another', new RegExp('12 מתוך ' + LESSONS + ' נושאים').test(prog) && /85%[\s\S]*בפעם האחרונה 70%/.test(prog) && /עוד לא נבחנ\/ה/.test(prog) && prog.includes(ch1.n), prog);
  check('the days it learned, its phone and its managers', await count(page, '#prDays [data-bar]') === 30 && /0501234567/.test(await text(page, '.mng-ch')) && /גל שחר/.test(await text(page, '#prMgr')));
  check('what the device of the learner wrote is plain text', await page.evaluate(() => window.__x) === undefined && await count(page, '#prMore img') === 0);
  await shot(page, 'manage-person');
  await page.selectOption('#prMgr select', 'yoav@example.org'); await page.click('#prMgr button[type="submit"]'); await page.waitForSelector('.mng-note');
  check('the account is put on the list of another manager (campus.team_add)', same(await lastRpc(page, 'team_add'), { p_emails: ['dana@example.org'], p_commander: 'yoav@example.org' }));
  const act = (a, v) => page.locator('#prActs [data-act="' + a + '"]' + (v ? '[data-v="' + v + '"]' : ''));
  await act('user-status', 'blocked').click();
  check('blocking asks first', /לחסום את החשבון\?/.test(await act('user-status', 'blocked').innerText()) && (await rpcs(page, 'admin_set_user')).length === 0);
  await act('user-status', 'blocked').click(); await page.waitForSelector('.mng-ch .chip.coral');
  check('and then blocks', same(await lastRpc(page, 'admin_set_user'), { p_user: 'p3', p_status: 'blocked' }));
  await act('user-status', 'active').click(); await page.waitForFunction(() => !document.querySelector('.mng-ch .chip.coral'));
  check('a blocked account is released in one press', same(await lastRpc(page, 'admin_set_user'), { p_user: 'p3', p_status: 'active' }));
  await act('user-role', 'admin').click(); await act('user-role', 'admin').click(); await page.waitForSelector('.mng-ch .chip.sun');
  check('making an account an admin asks first, then does (role only)', same(await lastRpc(page, 'admin_set_user'), { p_user: 'p3', p_role: 'admin' }));
  check('the account of an admin cannot be deleted from here', await count(page, '[data-form="del-user"]') === 0);
  await go(page, '/manage/person/p5'); await page.waitForSelector('#prActs');
  await page.click('#prActs summary'); await page.fill('#prDel', 'other@example.org'); await page.click('[data-form="del-user"] button'); await page.waitForSelector('[data-form="del-user"] .f-msg.bad');
  check('deleting needs the address of that account', /אינה של החשבון הזה/.test(await text(page, '[data-form="del-user"] .f-msg')));
  await page.fill('#prDel', 'Ron@example.org'); await page.click('[data-form="del-user"] button'); await page.waitForFunction(() => location.hash === '#/manage/people'); await drawn(page);
  check('and then deletes, and returns to the people (campus.admin_delete_user)', same(await lastRpc(page, 'admin_delete_user'), { p_user: 'p5', p_confirm: 'ron@example.org' }) && await count(page, '#mngAll [data-person="p5"]') === 0 && /החשבון נמחק/.test(await text(page, '.mng-note')));
  await go(page, '/manage/person/p1'); await page.waitForSelector('#prActs');
  check('on the own account the only step is the appointment as a manager', await count(page, '#prActs [data-act]') === 1 && await count(page, '#prActs [data-act="cmd-on"]') === 1);
  await done('manage, one account');
}
console.log('9c. the overview, the permissions, the log');
{
  const { page, done } = await open('/manage', { note: ADMIN, admin: true, db: DBC() });
  await page.waitForSelector('#ovWeek');
  check('the management opens on the overview: what waits, how many learned, the courses, the system', same(await hrefs(page, '#ovAsks a'), ['#/manage/people', '#/manage/inbox']) && /4[\s\S]*למדו השבוע[\s\S]*3 יותר מבשבוע שלפניו/.test(await text(page, '#ovWeek')) &&
    /3 לומדים, התקדמות ממוצעת 42%, 1 סיימו, תוצאה ממוצעת במבחני התרגול 77%/.test(await text(page, '#ovCourses')) && /58%/.test(await text(page, '#ovHard')) && /אין[\s\S]*היום[\s\S]*30/.test(await text(page, '#ovSys')), await text(page, '#mng'));
  await page.hover('#ovDays [data-bar] >> nth=4');
  check('a day of the chart says its number under the pointer', /^19\.11: למדו 4$/.test(await text(page, '#ovRead')) && /19\.11: 4/.test(await page.getAttribute('#ovDays .mng-bars', 'aria-label')), await text(page, '#ovRead'));
  await shot(page, 'manage-overview');
  await page.click('[data-act="go-people"][data-v="week"]'); await drawn(page);
  check('"מי למדו השבוע" opens the people, already narrowed to them', await where(page) === '#/manage/people' && await page.inputValue('#mngF') === 'week' && await onList(page) === 'p2');
  await page.selectOption('#mngF', 'quiet');
  check('and the list can show who has not learned for two weeks', await onList(page) === 'p3');
  await go(page, '/manage/log'); await page.waitForSelector('#mngLog');
  check('the log: what was done, by whom, in words', await count(page, '#mngLog li') === 2 && /מונה\/תה מנהל\/ת[\s\S]*מאיה/.test(await text(page, '#mngLog')) && same(await hrefs(page, '.mng-tabs a[aria-current]'), ['#/manage/access']), await text(page, '#mngLog'));
  await done('manage, overview and log');
  const b = await open('/manage', { note: ADMIN, admin: true, db: DBC(), absent: 'admin_overview' });
  check('before the database has the overview only that screen waits', /המסך הזה ייפתח בקרוב/.test(await text(b.page, '#mng')) && await count(b.page, '.mng-tabs a') === ADM_TABS.length);
  await b.done('manage, overview not installed');
}
{
  const { page, done } = await open('/manage/access', { note: ADMIN, admin: true, db: DB() });
  check('before the database holds the managers there is no card for them', await count(page, '#mngCmds') === 0);
  const lv = (v) => '#acCourses [data-course="apollo"] [data-v="' + v + '"]';
  await page.click(lv('request')); await page.waitForSelector(lv('request') + '[aria-pressed="true"]');
  check('who gets each course is chosen here for all the courses together', same(await lastRpc(page, 'admin_save_course'), { p_course: 'apollo', p: { status: 'active', enroll_mode: 'request' } }) && /התהליך המבצעי: נעול, עם בקשת גישה/.test(await text(page, '.mng-note')));
  await page.click('#mngAhead summary'); await page.fill('#mngAh', 'first@example.org\nsecond@example.org');
  await page.click('#mngAhead button[type="submit"]'); await drawn(page); await page.waitForSelector('#mngAhead .mng-res');
  check('approval ahead for a list of addresses (campus.admin_invite)', same(await lastRpc(page, 'admin_invite'), { p_emails: ['first@example.org', 'second@example.org'] }) && /2 יאושרו בכניסה הראשונה/.test(await text(page, '#mngAhead .mng-res')));
  const adm = '#acAdmins [data-form="admin"]';
  await page.fill(adm + ' [name="email"]', 'boss@example.org'); await page.click(adm + ' button[type="submit"]');
  check('another admin by email asks first', /למנות למנהל\/ת מערכת\?/.test(await text(page, adm + ' button[type="submit"]')) && (await rpcs(page, 'admin_add_admin')).length === 0);
  await page.click(adm + ' button[type="submit"]'); await drawn(page); await page.waitForSelector('.mng-note');
  check('and then names them (campus.admin_add_admin)', same(await lastRpc(page, 'admin_add_admin'), { p_email: 'boss@example.org' }) && /בכניסה הראשונה/.test(await text(page, '.mng-note')));
  await done('manage, permissions');
}
{
  /* who gets into the campus: the setting of the registration, read from the account and changed by an admin */
  const { page, done } = await open('/manage/access', { note: ADMIN, admin: true, db: DB() });
  const pressed = () => page.$$eval('#mngReg .seg button', (l) => l.filter((x) => x.getAttribute('aria-pressed') === 'true').map((x) => x.getAttribute('data-v')).join());
  check('the permissions say who gets into the campus, as the account reports it', await count(page, '#mngReg') === 1 && await pressed() === 'approval' && /מי שנרשם מחכה עד שמנהל\/ת מערכת מאשר\/ת/.test(await text(page, '#mngReg')), await text(page, '#mngReg'));
  check('and that joining an in-person course is a separate request', /לקורס פרונטלי מצטרפים בבקשה נפרדת/.test(await text(page, '#mngReg')));
  check('by approval: approval ahead lets an address in at once', /נכנס מיד, בלי לחכות לאישור/.test(await said(page, '#mngAhH')));
  const mes = await page.evaluate(() => window.__me);
  const openB = page.locator('#mngReg [data-act="set-reg"][data-v="open"]');
  await page.click('#mngReg [data-act="set-reg"][data-v="approval"]');
  check('pressing the mode that is already on sends nothing', (await rpcs(page, 'admin_set_setting')).length === 0);
  await openB.click();
  check('opening the registration asks first', /לפתוח לכולם\?/.test(await openB.innerText()) && (await rpcs(page, 'admin_set_setting')).length === 0);
  await openB.click(); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('and then sets it (campus.admin_set_setting)', same(await lastRpc(page, 'admin_set_setting'), { p_key: 'registration_mode', p_value: 'open' }) && await pressed() === 'open' && /ההרשמה פתוחה: מי שנרשם נכנס מיד/.test(await text(page, '.mng-note')), await text(page, '.mng-note'));
  check('the card now says that who registers gets in at once', /נכנס מיד לקמפוס, בלי אישור/.test(await text(page, '#mngReg')));
  check('the account is read again, so the rest of the app knows the mode', await page.evaluate(() => window.__me) > mes);
  check('open: approval ahead says it is not needed', /אין בזה צורך: כל מי שנרשם נכנס מיד/.test(await said(page, '#mngAhH')));
  const inv = page.locator('#mngReg [data-act="set-reg"][data-v="invite"]');
  await inv.click(); await page.click('#acCourses h2');
  check('a press elsewhere takes the question back', /^בהזמנה$/.test((await inv.innerText()).trim()) && (await rpcs(page, 'admin_set_setting')).length === 1);
  await shot(page, 'manage-access');
  await go(page, '/manage/people');
  check('open: who still waits from before is explained, and can still be approved', /ההרשמה פתוחה עכשיו/.test(await text(page, '#mngWait')) && await count(page, '#mngWait [data-act="user-status"][data-v="active"]') === 1);
  await done('manage, registration');
  const ph = await open('/manage/access', { note: ADMIN, admin: true, db: DB(), width: 390, me: meOf(ADMIN, { admin: true, mode: 'open' }) });
  check('on a phone the choices fit the screen', await ph.page.$$eval('#mng .seg', (l) => l.every((g) => { const r = g.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })));
  await ph.done('manage, registration, phone');
  const no = await open('/manage/access', { note: ADMIN, admin: true, db: DB(), meFails: true });
  check('when the account does not answer there is no setting to press', await count(no.page, '#mngReg') === 0 && await count(no.page, '#acCourses li') === 1);
  await no.done('manage, registration, no account');
}

/* ---------- 10. the inbox ---------- */
console.log('10. the inbox');
{
  const { page, done } = await open('/manage/inbox', { note: ADMIN, admin: true, db: DB() });
  check('the open inquiries first: a request for a course and a message, each with who wrote it', await count(page, '.mng-inq') === 2 && /בקשה לקורס[\s\S]*מבוא לחישה מרחוק[\s\S]*דנה לוי[\s\S]*dana@example\.org/.test(await text(page, '.mng-inq[data-q="9"]')) && /פנייה[\s\S]*חשבון והרשאות/.test(await text(page, '.mng-inq[data-q="8"]')), await text(page, '.mng-list'));
  check('the answers show under the questions of the questionnaire', /היחידה או הגוף המבקש[\s\S]*בית הספר למודיעין[\s\S]*כמה לומדים בשנה, בערך\?[\s\S]*60/.test(await text(page, '.mng-inq[data-q="9"] .mng-kv')), await text(page, '.mng-inq[data-q="9"] .mng-kv'));
  check('a writer whose account still waits is marked', /החשבון מחכה לאישור/.test(await text(page, '.mng-inq[data-q="8"] .mng-from')));
  check('it says there is no email about a new inquiry yet', /עוד אין הודעה במייל/.test(await text(page, '#mng')));
  await shot(page, 'manage-inbox');
  await page.fill('.mng-inq[data-q="8"] [name="reply"]', 'אישרנו את החשבון.');
  await page.fill('.mng-inq[data-q="8"] [name="note"]', 'טופל בטלפון');
  await page.fill('.mng-inq[data-q="9"] [name="reply"]', 'תשובה שעוד לא נשמרה');
  await page.click('.mng-inq[data-q="8"] button[value="done"]'); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('saving one answer keeps what was typed in another', await page.inputValue('.mng-inq[data-q="9"] [name="reply"]') === 'תשובה שעוד לא נשמרה');
  check('an answer is saved with the state (campus.admin_set_inquiry)', same(await lastRpc(page, 'admin_set_inquiry'), { p_id: 8, p_patch: { status: 'done', reply: 'אישרנו את החשבון.', note: 'טופל בטלפון' } }), await lastRpc(page, 'admin_set_inquiry'));
  check('the inquiry leaves the open list, and the numbers follow', await count(page, '.mng-inq') === 1 && /פתוחות \(1\)/.test(await text(page, '.mng-f')) && /טופלו \(2\)/.test(await text(page, '.mng-f')) && /1/.test(await text(page, '.mng-tabs a[href="#/manage/inbox"] .badge')));
  await page.click('.mng-f [data-v="done"]');
  check('"טופלו" lists what was handled, with the answer that was sent', await count(page, '.mng-inq.done') === 2 && /התשובה שנשלחה: אישרנו את החשבון\./.test(await text(page, '.mng-inq[data-q="8"]')));
  await page.click('.mng-inq[data-q="8"] [data-act="q-reopen"]'); await drawn(page);
  await page.waitForSelector('.mng-inq[data-q="8"] form');
  check('"לפתוח מחדש" brings it back to the open ones', same(await lastRpc(page, 'admin_set_inquiry'), { p_id: 8, p_patch: { status: 'in_work' } }) && /בטיפול/.test(await text(page, '.mng-inq[data-q="8"]')) && await page.inputValue('.mng-inq[data-q="8"] [name="reply"]') === 'אישרנו את החשבון.');
  await page.fill('.mng-inq[data-q="9"] [name="reply"]', 'נחזור אליך השבוע.');
  await page.click('.mng-inq[data-q="9"] button[value="in_work"]'); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('"עדיין בטיפול" saves the answer and keeps it open', same(await lastRpc(page, 'admin_set_inquiry'), { p_id: 9, p_patch: { status: 'in_work', reply: 'נחזור אליך השבוע.', note: '' } }) && await count(page, '.mng-inq[data-q="9"] form[data-form="answer"]') === 1);
  await page.click('.mng-inq[data-q="9"] [data-act="q-course"]');
  check('a planned course opens from the request, with its name and unit filled', await page.inputValue('.mng-inq[data-q="9"] [data-form="new-course"] [name="title"]') === 'מבוא לחישה מרחוק' && await page.inputValue('.mng-inq[data-q="9"] [data-form="new-course"] [name="unit"]') === 'בית הספר למודיעין' && await page.inputValue('.mng-inq[data-q="9"] [data-form="new-course"] [name="field"]') === 'חלל ולוויינות');
  await page.fill('.mng-inq[data-q="9"] [data-form="new-course"] [name="id"]', 'remote');
  await page.click('.mng-inq[data-q="9"] [data-form="new-course"] button[type="submit"]');
  await page.waitForFunction(() => location.hash === '#/manage/course/remote');
  await drawn(page); await page.waitForSelector('#mngSet');
  check('the course is created (campus.admin_save_course) and tied to the request', same(await lastRpc(page, 'admin_save_course'), { p_course: 'remote', p: { title: 'מבוא לחישה מרחוק', subtitle: '', status: 'hidden', settings: { field: 'חלל ולוויינות', unit: 'בית הספר למודיעין', level: 'base' } } }) &&
    same(await lastRpc(page, 'admin_set_inquiry'), { p_id: 9, p_patch: { course_id: 'remote', status: 'in_work' } }), [await lastRpc(page, 'admin_save_course'), await lastRpc(page, 'admin_set_inquiry')]);
  await go(page, '/manage/inbox');
  check('the request now links to its course', await page.getAttribute('.mng-inq[data-q="9"] a.link', 'href') === '#/manage/course/remote' && await count(page, '.mng-inq[data-q="9"] [data-act="q-course"]') === 0);
  await done('manage, inbox');
}

/* ---------- 11. the managers of the campus, and the links that invite ---------- */
console.log('11. the managers of the campus');
const CMD_ME = { ...meOf(COMMANDER, { campus: { commander: true, team: 6 } }), email: 'gal@example.org' };
const member = (m) => '#mngTeam [data-member="' + m + '"]';
const shown = (page) => page.$$eval('#mngTeam .tm-p', (l) => l.filter((x) => !x.hidden).map((x) => x.getAttribute('data-member')).join());
const unfold = async (page, m) => { if (!(await page.locator(member(m) + ' > details').evaluate((d) => d.open))) await page.click(member(m) + ' summary'); };
{
  const { page, done } = await open('/', { note: COMMANDER, me: CMD_ME, db: DBT() });
  check('a manager gets the place of the management, named "האנשים שלי", with no number', same(await hrefs(page, PLACES), ['#/', '#/practice', '#/me', '#/manage']) && /האנשים שלי/.test(await text(page, PLACES + '[href="#/manage"]')) &&
    !/ניהול הקמפוס/.test(await text(page, PLACES + '[href="#/manage"]')) && await count(page, PLACES + '[href="#/manage"] .badge') === 0, await text(page, '#bar .nav'));
  check('the menu says "מנהל/ת", and nothing in the campus says "מפקד"', /מנהל\/ת/.test(await said(page, '#whoMenu .menu-h')) && !/מפקד/.test(await page.evaluate(() => document.body.textContent)));
  await go(page, '/settings'); await foldOf(page, 'הפרטים שלי').locator('summary').click(); await page.waitForSelector('#myAcct .me-in');
  check('the details list the role, with the number of people', /קמפוס חלל[\s\S]*מנהל\/ת, 6 אנשים/.test(await text(page, '#myAcct .me-in')), await text(page, '#myAcct'));
  check('"מה נשמר עליי" says what a manager is shown', /מנהל\/ת שצורפת לרשימה שלו\/ה רואה את השם, המייל, ההתקדמות[\s\S]*התוצאה הטובה ביותר בכל מבחן תרגול/.test(await foldOf(page, 'מה נשמר עליי').evaluate((n) => n.textContent)));
  await done('manager, navigation');
  const ph = await open('/', { note: { ...COMMANDER, ib: 1 }, me: CMD_ME, db: DBT(), width: 390 });
  check('on a phone the fourth tab is "האנשים שלי", with how many of them ask for access', same(await hrefs(ph.page, '.tabbar a.tab'), ['#/', '#/practice', '#/me', '#/manage']) && /האנשים שלי/.test(await text(ph.page, '.tabbar a.tab[href="#/manage"]')) && /1/.test(await text(ph.page, '.tabbar a.tab[href="#/manage"] .badge')));
  await ph.done('manager, phone navigation');
}
{
  const { page, done } = await open('/manage', { note: COMMANDER, me: CMD_ME, db: DBT() });
  await page.waitForSelector('#mngTeam .tm-p');
  check('"האנשים שלי" is what the management address shows a manager, with the links beside it', /האנשים שלי/.test(await text(page, '#mng h1')) && same(await hrefs(page, '.mng-tabs a'), ['#/manage', '#/manage/links', '#/manage/messages']) && await where(page) === '#/manage');
  check('the list is asked for the manager itself (campus.my_team), and nothing of an admin is asked', same(await lastRpc(page, 'my_team'), { p_commander: null }) && (await rpcs(page)).every((x) => !/^(manage_people|admin_)/.test(x[0])));
  check('how many learned this week, and how much', /1[\s\S]*למדו השבוע[\s\S]*מתוך 4 אנשים/.test(await text(page, '#tmHero')) && /נושאים השבוע\s*14[\s\S]*שעות למידה השבוע\s*5/.test(await text(page, '#tmHero')) && await count(page, '#mngTeam .tm-p') === 6, await text(page, '#tmHero'));
  const line = await text(page, member('dana@example.org') + ' summary');
  check('a closed line says how much and how well', /למידה אחרונה היום/.test(line) && /12\s*נושאים/.test(line) && /70%\s*במבחנים/.test(line), line);
  for (const m of ['dana', 'uri', 'michal', 'trick', 'ron', 'wait']) await unfold(page, m + '@example.org');
  const dana = await text(page, member('dana@example.org')), uri = await text(page, member('uri@example.org')), trick = await text(page, member('trick@example.org'));
  check('open: the progress in each course with a meter, the streak and the days', new RegExp('12 מתוך ' + LESSONS + ' נושאים, 1 מתוך ' + C.chapters.length + ' פרקים').test(dana) && await count(page, member('dana@example.org') + ' .tm-c .meter') === 1 && /רצף של 4 ימים, 5 ימי למידה בשבוע האחרון/.test(dana), dana);
  check('the best result of each practice exam, by the name of its chapter', dana.includes(ch1.n) && /85%[\s\S]*בפעם האחרונה 70%[\s\S]*55%[\s\S]*עוד לא עבר\/ה/.test(dana), dana);
  check('a streak that ended is not shown, and an old day is a date', /למידה אחרונה ב-5\.12\.2026/.test(uri) && !/רצף|בשבוע האחרון/.test(uri), uri);
  check('no learning yet: the row says so', /עוד לא התחיל\/ה ללמוד/.test(await text(page, member('michal@example.org'))));
  check('a summary is the learner\'s own writing, so nothing in it is trusted: no markup, no unknown course, no day to come', await count(page, member('trick@example.org') + ' img') === 0 && await page.evaluate(() => window.__x) === undefined &&
    !/nosuch|<i>|<b>|2099|רצף|נושאים/.test(trick) && /2 מתוך 2 פרקים/.test(trick) && await count(page, member('trick@example.org') + ' .tm-c') === 1, trick);
  check('an account that waits and an address that has not signed in say so, with no progress', /החשבון מחכה לאישור/.test(await text(page, member('ron@example.org'))) && /הוזמן\/ה, עוד לא נכנס\/ה/.test(await text(page, member('wait@example.org'))) &&
    await count(page, member('ron@example.org') + ' .tm-c') === 0 && await count(page, member('wait@example.org') + ' .tm-c') === 0);
  check('the screen says what is shown, what is not, and that the learner is told', /את התשובות עצמן לא רואים/.test(await text(page, '#mngTeamAbout')) && /כתוב להם ב"ההתקדמות שלי"/.test(await text(page, '#mngTeamAbout')));
  check('the management row is the marked one', same(await hrefs(page, HERE), ['#/manage']));
  await shot(page, 'manage-team');
  /* access: only the courses this manager was allowed to give, and an open course is no question */
  check('who asks for access stands first, and only courses that may be given are offered', await count(page, '#tmAsk li') === 1 && /אורי בן דוד[\s\S]*הנדסת חלל/.test(await text(page, '#tmAsk')) && same(await page.$$eval(member('dana@example.org') + ' [data-act="t-course"]', (l) => l.map((b) => b.getAttribute('data-c'))), ['spaceeng']));
  await page.click('#tmAsk [data-v="1"]'); await page.waitForSelector('.mng-note');
  check('approving is one press (campus.team_course)', same(await lastRpc(page, 'team_course'), { p_emails: ['uri@example.org'], p_course: 'spaceeng', p_on: true, p_commander: null }) && await count(page, '#tmAsk') === 0);
  check('what was open stays open after the list is read again', await page.locator(member('dana@example.org') + ' > details').evaluate((d) => d.open));
  await page.click('[data-act="pick"]'); await page.check('[data-pick="dana@example.org"]'); await page.check('[data-pick="michal@example.org"]');
  await page.click('#mngBulk button[type="submit"]'); await page.waitForSelector('.mng-note');
  check('one course for several of them together', same(await lastRpc(page, 'team_course'), { p_emails: ['dana@example.org', 'michal@example.org'], p_course: 'spaceeng', p_on: true, p_commander: null }));
  await adder(page);
  await page.click('#mngTeam [data-form="team"] button[type="submit"]');
  check('an empty list asks for an address', /לפחות כתובת מייל או שם משתמש אחד/.test(await text(page, '#mngTeam [data-form="team"] .f-msg')) && (await rpcs(page, 'team_add')).length === 0);
  await page.fill('#mngTm', Array.from({ length: 201 }, (_, i) => 'a' + i + '@example.org').join('\n'));
  await page.click('#mngTeam [data-form="team"] button[type="submit"]');
  check('more than 200 addresses at once are refused before sending', /עד 200 כתובות/.test(await text(page, '#mngTeam [data-form="team"] .f-msg')) && (await rpcs(page, 'team_add')).length === 0);
  await page.fill('#mngTm', 'Known1@Example.org, new1@example.org\nnew2@example.org;  gal@example.org\nblocked@example.org\nnot!an!address\nnew3@example.org new1@example.org');
  await page.click('#mngTeam [data-form="team"] button[type="submit"]'); await drawn(page);
  await page.waitForSelector('#mngTeam .mng-res');
  check('a list of addresses, in any shape, is sent once: lower case, no doubles (campus.team_add)', same(await lastRpc(page, 'team_add'), { p_emails: ['known1@example.org', 'new1@example.org', 'new2@example.org', 'gal@example.org', 'blocked@example.org', 'not!an!address', 'new3@example.org'], p_commander: null }), await lastRpc(page, 'team_add'));
  check('the answer for each address: added, invited, the manager\'s own, blocked, not valid', /1 צורפו לרשימה, 3 הוזמנו ויצורפו בכניסה הראשונה, 1 היא הכתובת של המנהל\/ת, ולא צורפה, 1 חסומים, 1 לא תקינות/.test(await text(page, '#mngTeam .mng-res')) &&
    /blocked@example\.org, החשבון חסום/.test(await text(page, '#mngTeam .mng-res')), await text(page, '#mngTeam .mng-res'));
  check('the list follows, and a long list gets a search', await count(page, '#mngTeam .tm-p') === 10 && await count(page, '#mngQ') === 1);
  check('the form stays open for who opened it', await adder(page) === true);
  await page.fill('#mngQ', 'אורי');
  check('the search narrows the list by name or address', await shown(page) === 'uri@example.org', await shown(page));
  await page.fill('#mngQ', 'אין כזה');
  check('and says when nobody fits', await page.locator('#mngTeam .mng-none').isVisible());
  await page.fill('#mngQ', '');
  await unfold(page, 'uri@example.org');
  const rm = page.locator(member('uri@example.org') + ' [data-act="rm-team"]');
  await rm.click();
  check('removing from the list asks first, on the button itself', /להסיר מהרשימה\?/.test(await rm.innerText()) && (await rpcs(page, 'team_remove')).length === 0);
  await rm.click(); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('the second press removes (campus.team_remove), and says the account and its progress are untouched', same(await lastRpc(page, 'team_remove'), { p_email: 'uri@example.org', p_commander: null }) && /החשבון וההתקדמות שלו\/ה לא השתנו/.test(await text(page, '.mng-note')) && await count(page, member('uri@example.org')) === 0);
  for (const h of ['people', 'access', 'log', 'person/p3', 'team/yoav%40example.org']) { await go(page, '/manage/' + h); check('the address ' + h + ' sends a manager back to their people', await where(page) === '#/manage' && await count(page, '#mngTeam') === 1); }
  check('and nothing of it was ever asked for', (await rpcs(page, 'my_team')).every((x) => x[1].p_commander === null) && (await rpcs(page)).every((x) => !/^(manage_people|admin_)/.test(x[0])));
  await done('manager, my people');
  const ph = await open('/manage', { note: COMMANDER, me: CMD_ME, db: DBT(), width: 390 });
  await ph.page.waitForSelector('#mngTeam .tm-p'); await unfold(ph.page, 'dana@example.org');
  check('on a phone every row of progress stays inside the screen', await ph.page.$$eval('#mngTeam .tm-c, #mngTeam .tm-p, #mngTeam .mng-kvl', (l) => l.every((n) => { const r = n.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 1; })));
  await shot(ph.page, 'phone-manage-team');
  await ph.done('manager, my people on a phone');
}
{
  /* the links that invite */
  const { page, done } = await open('/manage/links', { note: COMMANDER, me: CMD_ME, db: { ...DBT(), links: LINKS } });
  await page.evaluate(() => { Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (t) => { window.__copied = t; return Promise.resolve(); } } }); });
  check('the open links with who joined, and the ones that ended apart', await count(page, '#lkList .mng-lk') === 1 && /הצוות החדש[\s\S]*לרשימה שלי[\s\S]*הצטרפו מתוך 10, עד 14\.1\.2027/.test(await text(page, '#lkList')) && /פג תוקף/.test(await page.locator('.mng-lks .folds').textContent()), await text(page, '#lkList'));
  await page.click('[data-link="k1"] [data-act="lk-copy"]');
  check('copying gives the address of the sign-in page with the link', await page.evaluate(() => window.__copied) === BASE + '/account/?join=' + 'a'.repeat(32));
  await page.uncheck('#lkForm [name="mine"]'); await page.click('#lkForm button[type="submit"]');
  check('a link has to lead somewhere: a course or a list', /צריך לבחור קורס/.test(await text(page, '#lkForm .f-msg')) && (await rpcs(page, 'link_create')).length === 0);
  await page.check('#lkForm [value="spaceeng"]'); await page.check('#lkForm [name="mine"]'); await page.selectOption('#lkX', '10'); await page.fill('#lkL', 'מחזור ינואר');
  await page.click('#lkForm button[type="submit"]'); await page.waitForSelector('#lkNew');
  check('a new link: to courses and to the own list, with an end and a limit (campus.link_create)', same(await lastRpc(page, 'link_create'), { p_courses: ['spaceeng'], p_manager: 'gal@example.org', p_label: 'מחזור ינואר', p_days: 30, p_max: 10 }) && await page.inputValue('#lkNew input') === BASE + '/account/?join=' + 'c'.repeat(32), await lastRpc(page, 'link_create'));
  await shot(page, 'manage-links');
  const end = page.locator('[data-link="k1"] [data-act="lk-end"]'); await end.click();
  check('closing a link asks first', /לסגור את הקישור\?/.test(await end.innerText()) && (await rpcs(page, 'link_end')).length === 0);
  await end.click(); await page.waitForSelector('.mng-note');
  check('and then closes it; who joined stays', same(await lastRpc(page, 'link_end'), { p_id: 'k1' }) && /מי שכבר הצטרף נשאר/.test(await text(page, '.mng-note')) && await count(page, '#lkList [data-link="k1"]') === 0);
  await done('manager, links');
  const a = await open('/manage/links', { note: ADMIN, admin: true, db: DBC() });
  await a.page.selectOption('#lkM', 'yoav@example.org'); await a.page.selectOption('#lkD', '7'); await a.page.click('#lkForm button[type="submit"]'); await a.page.waitForSelector('#lkNew');
  check('an admin makes a link to the list of any manager', same(await lastRpc(a.page, 'link_create'), { p_courses: [], p_manager: 'yoav@example.org', p_label: null, p_days: 7, p_max: null }));
  await a.done('admin, links');
}
{
  /* the database does not hold the managers yet, or cannot be reached */
  const a = await open('/manage', { note: COMMANDER, me: CMD_ME, db: DBT(), absent: 'my_team' });
  check('before the database holds the managers the screen says it opens soon', /המסך הזה ייפתח בקרוב/.test(await text(a.page, '#mng')) && await count(a.page, '#mng .app-load') === 0, await text(a.page, '#mng'));
  await a.done('manager, not installed');
  const b = await open('/manage', { note: COMMANDER, me: CMD_ME, db: DBT(), fail: 'my_team' });
  check('a list that could not be read: the reason and "לנסות שוב"', /רשימת האנשים לא נטענה[\s\S]*אין חיבור לשרת/.test(await text(b.page, '#mng')) && await count(b.page, '[data-act="team-again"]') === 1);
  await b.done('manager, failed');
}
{
  const { page, done } = await open('/manage', { note: OWNER_CMD, me: { ...meOf(OWNER_CMD, { campus: { owner_of: ['apollo'], commander: true, team: 2 } }), email: 'yoav@example.org' },
    db: { ...DBC(), courses: COURSES.slice(0, 1), teams: { 'yoav@example.org': TEAM.slice(0, 2) } } });
  check('who is responsible for a course and also a manager: people, courses and links, and the courses open first', same(await hrefs(page, '.mng-tabs a'), ['#/manage/team', '#/manage', '#/manage/links', '#/manage/messages']) && await count(page, 'a.mng-c') === 1 && /הקורסים שבאחריותי/.test(await text(page, '#mng h1')), await hrefs(page, '.mng-tabs a'));
  await page.click('.mng-tabs a[href="#/manage/team"]'); await drawn(page);
  await page.waitForSelector('#mngTeam .tm-p');
  check('the other tab is their own people', await where(page) === '#/manage/team' && await count(page, '#mngTeam .tm-p') === 2 && same(await hrefs(page, '.mng-tabs a[aria-current]'), ['#/manage/team']));
  await done('owner and manager');
}
{
  const { page, done } = await open('/manage/access', { note: ADMIN, admin: true, me: { ...meOf(ADMIN, { admin: true }), email: 'maya@example.org' }, db: { ...DBC(), courses: COURSES.concat([{ ...COURSES[0], course_id: 'spaceeng', title: 'הנדסת חלל', enroll_mode: 'request', owners: [] }]) } });
  const cmd = (m) => '#mngCmds [data-cmd="' + m + '"]';
  const calls = async (on) => (await rpcs(page, 'admin_set_commander')).filter((x) => x[1].p_on === on).length;
  check('the managers have a card: who they are, how many people each has, the way to each list', await count(page, '#mngCmds .mng-p') === 3 && /גל שחר[\s\S]*6 אנשים/.test(await text(page, cmd('gal@example.org'))) &&
    await page.getAttribute(cmd('gal@example.org') + ' a.mng-go', 'href') === '#/manage/team/gal%40example.org' && /עוד בלי אנשים, עוד לא נכנס\/ה לאתר/.test(await text(page, cmd('soon@example.org'))), await text(page, '#mngCmds'));
  await page.click(cmd('yoav@example.org') + ' .mng-gv summary'); await page.check(cmd('yoav@example.org') + ' [value="spaceeng"]'); await page.click(cmd('yoav@example.org') + ' .mng-gv button[type="submit"]'); await page.waitForSelector('.mng-note');
  check('an admin decides which locked courses each manager may give (campus.admin_set_manager_courses)', same(await lastRpc(page, 'admin_set_manager_courses'), { p_email: 'yoav@example.org', p_courses: ['spaceeng'] }) && /יכול\/ה לתת: הנדסת חלל/.test(await text(page, cmd('yoav@example.org'))) && /יכול\/ה לתת: הנדסת חלל/.test(await text(page, cmd('gal@example.org'))));
  await shot(page, 'manage-access-managers');
  await page.fill('#mngCmds [data-form="commander"] [name="email"]', 'not an address');
  await page.click('#mngCmds [data-form="commander"] button[type="submit"]');
  check('appointing a manager needs a full address', /כתובת מייל מלאה/.test(await text(page, '#mngCmds [data-form="commander"] + .f-msg')) && (await rpcs(page, 'admin_set_commander')).length === 0);
  await page.fill('#mngCmds [data-form="commander"] [name="email"]', 'New.Cmd@Example.org');
  await page.click('#mngCmds [data-form="commander"] button[type="submit"]'); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('an admin appoints a manager by email, also before the first sign-in (campus.admin_set_commander)', same(await lastRpc(page, 'admin_set_commander'), { p_email: 'new.cmd@example.org', p_on: true }) && /בכניסה הראשונה/.test(await text(page, '.mng-note')) && await count(page, '#mngCmds .mng-p') === 4);
  const off = page.locator(cmd('gal@example.org') + ' [data-act="cmd-off"]');
  await off.click();
  check('removing a manager says how many people go with the list, and asks first', /להסיר את התפקיד ואת הרשימה \(6\)\?/.test(await off.innerText()) && await calls(false) === 0, await off.innerText());
  await page.click('#mngCmds .card-h');
  check('a press anywhere else takes the question back', /^הסרה$/.test((await off.innerText()).trim()) && await calls(false) === 0);
  await page.click(cmd('gal@example.org') + ' a.mng-go'); await drawn(page);
  await page.waitForSelector('#mngTeam .tm-p');
  check('"לרשימה" opens the people of that manager (campus.my_team with the address)', await where(page) === '#/manage/team/gal%40example.org' && same(await lastRpc(page, 'my_team'), { p_commander: 'gal@example.org' }) && /האנשים של גל שחר/.test(await text(page, '.mng-ch h2')) && await count(page, '#mngTeam .tm-p') === 6);
  check('the way back leads to the permissions, whose tab stays marked', await page.getAttribute('#mng a.back', 'href') === '#/manage/access' && same(await hrefs(page, '.mng-tabs a[aria-current]'), ['#/manage/access']) && same(await hrefs(page, HERE), ['#/manage']));
  await shot(page, 'manage-team-admin');
  await adder(page);
  await page.fill('#mngTm', 'known2@example.org');
  await page.click('#mngTeam [data-form="team"] button[type="submit"]'); await drawn(page);
  await page.waitForSelector('#mngTeam .mng-res');
  check('an admin adds to the list of that manager', same(await lastRpc(page, 'team_add'), { p_emails: ['known2@example.org'], p_commander: 'gal@example.org' }) && await count(page, '#mngTeam .tm-p') === 7);
  await unfold(page, 'uri@example.org');
  const rm = page.locator(member('uri@example.org') + ' [data-act="rm-team"]');
  await rm.click(); await rm.click(); await drawn(page);
  await page.waitForSelector('.mng-note');
  check('and removes from it', same(await lastRpc(page, 'team_remove'), { p_email: 'uri@example.org', p_commander: 'gal@example.org' }) && await count(page, '#mngTeam .tm-p') === 6);
  await go(page, '/manage/team/nobody%40example.org');
  await page.waitForSelector('[data-act="team-again"]');
  check('an address that is not a manager: the reason, and the way back', /רשימת האנשים לא נטענה[\s\S]*לא מונתה למנהל\/ת/.test(await text(page, '#mng')) && await page.getAttribute('#mng a.back', 'href') === '#/manage/access');
  await go(page, '/manage/access');
  await off.click(); await off.click(); await drawn(page);
  await page.waitForFunction(() => document.querySelectorAll('#mngCmds .mng-p').length === 3);
  check('the second press removes the role and the list', same(await lastRpc(page, 'admin_set_commander'), { p_email: 'gal@example.org', p_on: false }) && /התפקיד הוסר, והרשימה נמחקה/.test(await text(page, '.mng-note')) && await count(page, cmd('gal@example.org')) === 0);
  await go(page, '/manage/people');
  check('on the accounts: who is a manager and of how many; what waits for an address includes it', /מנהל\/ת, 2 אנשים/.test(await text(page, '#mngAll [data-person="p2"]')) && /מנהל\/ת/.test(await page.locator('#mngInvited .mng-p', { hasText: 'soon@example.org' }).innerText()));
  const before = await page.evaluate(() => window.__me);
  await go(page, '/manage/person/p1'); await page.waitForSelector('#prActs');
  await page.click('#prActs [data-act="cmd-on"]'); await drawn(page);
  await page.waitForSelector('.mng-tabs a[href="#/manage/team"]');
  check('an admin may be a manager too: the tab "האנשים שלי" appears at once, and the account is read again', await count(page, '.mng-tabs a') === ADM_TABS.length + 1 && await page.evaluate(() => window.__me) > before);
  await page.click('.mng-tabs a[href="#/manage/team"]'); await drawn(page);
  await page.waitForSelector('#mngTeam');
  check('and their own list opens empty, with the way to add', /עוד לא הוספת אנשים/.test(await text(page, '#mngTeam')) && same(await lastRpc(page, 'my_team'), { p_commander: null }) && /ניהול הקמפוס/.test(await text(page, '#mng h1')));
  await done('admin, managers');
}
{
  const a = await open('/me', { me: meOf(LEARNER, { campus: { commanders: [{ name: 'גל שחר' }] } }) });
  await a.page.waitForSelector('#myCmd:not([hidden])');
  check('a learner is told who their manager in the campus is, and what that manager is shown', /המנהל\/ת שלך בקמפוס, גל שחר, רואה את ההתקדמות שלך[\s\S]*התוצאה הטובה ביותר שלך בכל מבחן תרגול\. את התשובות עצמן לא רואים/.test(await text(a.page, '#myCmd')), await text(a.page, '#myCmd'));
  await shot(a.page, 'me-commander');
  await a.done('personal area, one manager');
  const b = await open('/me', { me: meOf(LEARNER, { campus: { commanders: [{ name: 'גל שחר' }, { name: '<b>יואב</b> כהן' }, { name: '' }] } }) });
  await b.page.waitForSelector('#myCmd:not([hidden])');
  check('several managers are listed by name, as plain text', /המנהלים שלך בקמפוס, גל שחר ו<b>יואב<\/b> כהן, רואים את ההתקדמות/.test(await text(b.page, '#myCmd')) && await count(b.page, '#myCmd b') === 0, await text(b.page, '#myCmd'));
  await b.done('personal area, managers');
}
{
  /* who is responsible for a course sees each learner's own summary for that course */
  const L2 = LEARNERS.map((l, i) => (i === 0 ? { ...l, dig: { l: [12, LESSONS], ch: [1, C.chapters.length], at: '2026-12-13' }, dig_at: '2026-12-13T18:00:00Z' } : i === 1 ? { ...l, dig: { l: ['x', '<b>'], at: 5 } } : l));
  const { page, done } = await open('/manage/course/apollo', { note: OWNER, db: { ...DB(), courses: COURSES.slice(0, 1), learners: L2 } });
  await page.waitForSelector('#mngLearners .mng-p');
  const first = await text(page, '#mngLearners .mng-p >> nth=0');
  check('the screen of a course shows the progress of each learner in it', new RegExp('12 מתוך ' + LESSONS + ' נושאים, 1 מתוך ' + C.chapters.length + ' פרקים, למידה אחרונה אתמול').test(first) && !/ההתקדמות מופיעה כאן אחרי/.test(await text(page, '#mngLearners')), first);
  check('a summary that is not in shape shows nothing', !/נושאים|פרקים/.test(await text(page, '#mngLearners .mng-p >> nth=1')));
  await shot(page, 'manage-course-progress');
  await done('course progress');
}

/* ---------- 11b. who needs attention, goals, messages, a course by its chapters ---------- */
console.log('11b. attention, goals, messages, a course by its chapters');
const GOT = [{ id: 7, body: 'שורה אחת\nושורה שנייה', at: '2026-12-14T07:00:00Z', new: true, by: 'גל שחר' }, { id: 5, body: '<img src=x onerror="window.__x=1">', at: '2026-12-11T09:00:00Z', new: false, by: null }];
{
  const more = { sum: TEAM[0].sum, chapters: [{ course_id: 'apollo', ch: ch1.id, title: 'x', done: 1, pct: 85, last_pct: 70, passed: true }], auth: {}, days: {} };
  const { page, done } = await open('/manage', { note: ADMIN, admin: true, db: { ...DBC(), more } });
  await page.waitForSelector('#ovNeed');
  const N = await text(page, '#ovNeed');
  check('who needs attention, by reason and by name, the most urgent open', /3 אנשים/.test(N) && await count(page, '#ovNeed .fold') === 3 && await count(page, '#ovNeed .fold[open]') === 1 && /התאריך של היעד עבר[\s\S]*דנה לוי[\s\S]*12 מתוך \d+ נושאים, היעד היה 12\.12\.2026/.test(N) && same(await hrefs(page, '#ovNeed .fold[open] a'), ['#/manage/person/p3']), N);
  check('what happened lately, the way of the learners, the managers side by side', /דנה לוי[\s\S]*מבחן התרגול של פרק 1 באפולו|דנה לוי[\s\S]*מבחן התרגול של פרק 1/.test(await text(page, '#ovFeed')) && /3 אנשים הצטרפו/.test(await text(page, '#ovFeed')) && /פתחו חשבון\s*6[\s\S]*סיימו קורס שלם\s*1/.test(await text(page, '#ovPath')) && /גל שחר[\s\S]*1 מתוך 4 למדו השבוע, התקדמות ממוצעת 22%/.test(await text(page, '#ovTeams')) && same(await hrefs(page, '#ovTeams a'), ['#/manage/team/gal%40example.org']), await text(page, '#ovTeams'));
  await page.click('#ovNeed .fold[open] [data-act="write"]'); await drawn(page); await page.waitForSelector('#msgNew');
  check('one press opens a message to them, with words that fit the reason', await where(page) === '#/manage/messages' && await page.inputValue('#msgTo') === 'pick' && /התאריך שקבענו/.test(await page.inputValue('#msgT')) && /דנה לוי/.test(await text(page, '#msgNew')) && await text(page, '#msgNew [type="submit"]') === 'לשלוח');
  await page.fill('#msgT', 'מה שלומך?'); await page.click('#msgNew [type="submit"]'); await drawn(page); await page.waitForFunction(() => document.querySelectorAll('[data-msg]').length === 2);
  check('sent (campus.message_send), and the list says who read', same(await lastRpc(page, 'message_send'), { p_emails: ['dana@example.org'], p_body: 'מה שלומך?', p_commander: null }) && /ההודעה נשלחה/.test(await text(page, '.mng-note')) && await page.inputValue('#msgT') === '' && /1 מתוך 2 קראו/.test(await text(page, '[data-msg="5"]')));
  await page.click('#msgNew [type="submit"]');
  check('an empty message is not sent', /צריך לכתוב/.test(await text(page, '#msgNew .f-msg')) && (await rpcs(page, 'message_send')).length === 1);
  check('to whom: everyone active, by course, by manager, by state, and never oneself', same(await page.$$eval('#msgTo option', (l) => l.map((o) => o.value)), ['all', 'never', 'quiet', 'managers', 'm:gal@example.org', 'c:apollo']) && await page.$eval('#msgTo option', (o) => /\(3\)/.test(o.textContent)), await page.$$eval('#msgTo option', (l) => l.map((o) => o.value + ' ' + o.textContent)));
  await page.click('[data-msg="5"] summary'); const mx = page.locator('[data-msg="5"] [data-act="msg-x"]'); await mx.click(); await mx.click(); await page.waitForFunction(() => document.querySelectorAll('[data-msg]').length === 1);
  check('deleting one asks first (campus.message_delete)', same(await lastRpc(page, 'message_delete'), { p_id: '5' }));
  await go(page, '/manage'); await page.waitForSelector('#ovNeed'); await page.click('#ovNeed .fold:last-child summary'); await page.click('#ovNeed .fold:last-child [data-act="write"]'); await drawn(page); await page.waitForSelector('#msgNew');
  check('who has no account yet can be reached only by mail', await count(page, '#msgNew [type="submit"]') === 0 && await count(page, '[data-act="msg-mail"]') === 1 && /אין עוד חשבון/.test(await text(page, '#msgNew')));
  await go(page, '/manage/person/p3'); await page.waitForSelector('#prGoal [data-goal]'); await page.waitForSelector('.mng-tp', { state: 'attached' });
  const P = await page.evaluate(() => document.querySelector('#mng').textContent);
  check('one account: the time, where they are, topic by topic, beside the others', /שעה ו-35 דקות/.test(P) && /פרק 1, נושא 2/.test(P) && /3 ניסיונות בבוחן/.test(P) && /הממוצע של שאר הלומדים: 35%/.test(P) && /התאריך עבר/.test(P) && /בהצלחה במבחן[\s\S]*עוד לא נקראה/.test(P), P.slice(0, 900));
  const gx = page.locator('#prGoal [data-act="goal-x"]'); await gx.click(); await gx.click(); await page.waitForSelector('#prGoal [data-goal]', { state: 'detached' });
  check('a goal is taken off after a question', same(await lastRpc(page, 'goals_set'), { p_emails: ['dana@example.org'], p_course: 'apollo', p_due: null, p_commander: null }));
  await page.fill('#prGoal [name="due"]', '2027-01-20'); await page.click('#prGoal [type="submit"]'); await page.waitForSelector('#prGoal [data-goal]');
  check('and set, with a course and a date (campus.goals_set)', same(await lastRpc(page, 'goals_set'), { p_emails: ['dana@example.org'], p_course: 'apollo', p_due: '2027-01-20', p_commander: null }) && /בזמן/.test(await text(page, '#prGoal')) && /לסיים עד 20\.1\.2027/.test(await text(page, '.mng-note')), await text(page, '.mng-note'));
  await go(page, '/manage/people'); await page.click('[data-act="pick"]'); await page.selectOption('#mngDo', 'goal'); await page.click('[data-act="pick-all"]'); await page.fill('#mngBulk [name="due"]', '2027-01-31'); await page.click('#mngBulk [type="submit"]'); await page.waitForSelector('.mng-note');
  check('a goal for several at once says who was left out', /3 אנשים|2 אנשים|לסיים עד 31\.1\.2027/.test(await text(page, '.mng-note')) && /לאדם אחד אין גישה לקורס/.test(await text(page, '.mng-note')), await text(page, '.mng-note'));
  await go(page, '/manage/course/apollo'); await page.waitForSelector('#mngIn');
  const I = await text(page, '#mngIn');
  check('a course by its chapters: how many started and finished, the hardest quiz, where people stop', /5 התחילו, 1 סיימו, 3 למדו השבוע/.test(I) && /הכי הרבה עצרו כאן[\s\S]*נושא 2: נושא שני/.test(I) && /הבוחן הקשה ביותר[\s\S]*61%/.test(I) && /עוד לא הגיעו: פרק 2/.test(I) && await count(page, '#mngIn .mng-ih') === 1, I);
  await shot(page, 'manage-insight');
  await page.evaluate(() => { window.__csv = ''; const B = window.Blob; window.Blob = function (a, o) { window.__csv = a.join(''); return new B(a, o); }; });
  await page.click('[data-act="csv-course"]');
  check('its learners as a table', /"שם","מייל או שם משתמש","מצב"/.test(await page.evaluate(() => window.__csv)) && /dana@example\.org/.test(await page.evaluate(() => window.__csv)));
  await page.click('#mngIn [data-act="go-people"]'); await drawn(page); await page.waitForSelector('#mngF');
  check('from the course to who learns it: the list of people, only them', await page.inputValue('#mngF') === 'c:apollo' && /^לומדים ב/.test(await page.$eval('#mngF', (f) => f.selectedOptions[0].textContent)), await page.inputValue('#mngF'));
  await done('management, second layer');
}
{
  const { page, done } = await open('/manage', { note: COMMANDER, me: CMD_ME, db: DBT() });
  await page.waitForSelector('#ovNeed');
  check('a manager sees the same about their own people', same(await lastRpc(page, 'manage_pulse'), { p_commander: 'gal@example.org' }) && await count(page, '#ovNeed .fold') === 1 && await count(page, '#ovNeed a') === 0 && await count(page, '#ovTeams') === 0);
  await page.click('[data-member="dana@example.org"] summary'); await page.fill('[data-member="dana@example.org"] [name="due"]', '2027-02-01'); await page.click('[data-member="dana@example.org"] [data-form="goal"] [type="submit"]'); await page.waitForSelector('[data-member="dana@example.org"] [data-goal]');
  check('and sets a goal for one of them', same(await lastRpc(page, 'goals_set'), { p_emails: ['dana@example.org'], p_course: 'apollo', p_due: '2027-02-01', p_commander: null }) && await page.$eval('[data-member="dana@example.org"] details', (d) => d.open));
  await page.click('[data-member="dana@example.org"] [data-act="write"]'); await drawn(page); await page.waitForSelector('#msgNew');
  check('and writes to them, and only to them', same(await page.$$eval('#msgTo option', (l) => l.map((o) => o.value)), ['pick', 'all', 'c:apollo']) && await page.$eval('#msgTo option:nth-child(2)', (o) => /כל האנשים שלי \(4\)/.test(o.textContent)), await page.$$eval('#msgTo option', (l) => l.map((o) => o.value + ' ' + o.textContent)));
  await done('manager, second layer');
}
{
  /* the numbers of the list come after the list itself: whoever writes in the meantime loses nothing */
  const { page, done } = await open('/manage', { note: COMMANDER, me: CMD_ME, db: DBT(), slow: 'manage_pulse' });
  await page.waitForFunction(() => window.__late && document.querySelector('#mngTeam'));
  await page.click('.mng-add summary'); await page.fill('#mngTm', 'new@example.org');
  await page.click('[data-member="dana@example.org"] summary'); await page.fill('[data-member="dana@example.org"] [name="due"]', '2027-02-01'); await page.focus('#mngTm');
  const before = await count(page, '#ovNeed .fold');
  await page.evaluate(() => window.__late()); await page.waitForSelector('#ovNeed .fold');
  check('an answer that came late does not wipe what was being written', before === 0 && await page.inputValue('#mngTm') === 'new@example.org' && await page.inputValue('[data-member="dana@example.org"] [name="due"]') === '2027-02-01' && await page.evaluate(() => document.activeElement.id === 'mngTm'));
  await done('manager, late numbers');
}
{
  const { page, done } = await open('/', { note: { ...LEARNER, ms: { all: 2, n: 1, by: 'גל שחר' }, gl: [{ c: 'apollo', due: '2027-01-14' }] }, db: { got: GOT } });
  check('the learner: a new message says so above the words of the home, and the goal with its pace', await text(page, '.lead .news') === 'הודעה חדשה מאת גל שחר' && /היעד: לסיים עד 14\.1, כ-\d+ נושאים ב(יום|שבוע)/.test(await text(page, '.lead .goal')), await text(page, '.lead'));
  await page.click('[data-who]');
  check('and stands in the menu under the letter, with its number', /הודעות\s*1/.test(await text(page, '#whoMenu a[href="#/messages"]')));
  await go(page, '/messages'); await page.waitForSelector('.msg-l');
  check('the messages: from whom, the new one marked, the words as they were written and nothing of them runs', await count(page, '.msg-l li') === 2 && await count(page, '.msg-l .new') === 1 && /גל שחר, 14\.12\.2026/.test(await text(page, '.msg-l')) && /צוות הקמפוס/.test(await text(page, '.msg-l')) && /<img src=x/.test(await text(page, '.msg-l')) && !(await page.evaluate(() => window.__x)) && same(await lastRpc(page, 'my_messages'), { p_seen: true }));
  await go(page, '/');
  check('once read, the home is quiet again', await count(page, '.lead .news') === 0);
  await go(page, '/me');
  check('the goal stands also in "ההתקדמות שלי"', /היעד: לסיים עד 14\.1/.test(await text(page, '.mp-w')));
  await done('messages and a goal, learner');
  const n = await open('/');
  check('with neither there is no trace of them', await count(n.page, '.news,.goal') === 0 && await count(n.page, '#whoMenu a[href="#/messages"]') === 0);
  await n.done('no messages');
}

/* ---------- 12. nothing moves by itself, at every width ---------- */
console.log('12. nothing moves by itself, at every width');
const SCREENS = ['/', '/practice', '/me', '/settings', '/courses', '/contact', '/request-course', '/in-person', '/manage', '/manage/course/apollo', '/manage/people', '/manage/person/p3', '/manage/courses', '/manage/access', '/manage/links', '/manage/messages', '/manage/log', '/messages', '/manage/inbox', '/manage/team', '/manage/team/gal%40example.org'];
for (const width of [360, 390, 768, 1280]) {
  const { page, done } = await open('/', { note: { ...ADMIN, cm: true }, admin: true, me: { ...meOf(ADMIN, { admin: true, campus: { commander: true, team: 6, commanders: [{ name: 'גל שחר' }] } }), email: 'maya@example.org' },
    db: { ...DBC(), people: { ...PEOPLE_C, people: PEOPLE_C.people.map((p) => (p.me ? { ...p, commander: true, team: 6 } : p)), commanders: PEOPLE_C.commanders.concat([{ email: 'maya@example.org', name: 'מאיה', joined: true, people: 6, created_at: '2026-12-13T10:00:00Z' }]) },
      teams: { 'maya@example.org': TEAM, 'gal@example.org': TEAM }, mine: INQ, got: GOT }, width });
  for (const h of SCREENS) {
    await go(page, h);
    const r = await page.evaluate(() => new Promise((ok) => {
      const app = document.getElementById('app'); let n = 0;
      const mo = new MutationObserver((l) => { n += l.filter((m) => m.type === 'childList').length; });
      mo.observe(app, { childList: true, subtree: true });
      setTimeout(() => { mo.disconnect(); ok({ n, side: document.documentElement.scrollWidth - Math.min(innerWidth, screen.width), h1: (document.querySelector('main h1') || {}).textContent || '', load: !!app.querySelector('.app-load'),
        tab: [...document.querySelectorAll('.mng-tabs .on')].every((t) => { const a = t.getBoundingClientRect(), b = t.parentNode.getBoundingClientRect(); return a.left >= b.left - 1 && a.right <= b.right + 1; }),
        nav: (document.querySelector(window.innerWidth > 760 ? '#bar .nav' : '.tabbar') || { offsetWidth: 0 }).offsetWidth > 0 }); }, 700);
    }));
    check(width + ' #' + h + ': drawn once, with its navigation, the marked tab in sight, nothing sideways', r.n === 0 && r.side <= 1 && r.h1 && !r.load && r.nav && r.tab, r);
    if (SHOTS && (width === 390 || width === 1280)) await page.screenshot({ path: join(SHOTS, 'w' + width + '-' + (h.replace(/\//g, '_').replace(/^_/, '') || 'home') + '.png'), fullPage: true });
  }
  await done('width ' + width);
}
{
  /* the account note arrives again (every few minutes, from any page): a form somebody is filling is not drawn again */
  const { page, done } = await open('/contact');
  await page.fill('#inqForm [name="text"]', 'באמצע כתיבה');
  await page.evaluate(() => document.dispatchEvent(new CustomEvent('campus:acct')));
  await page.waitForTimeout(150);
  check('a questionnaire in the middle is left alone when the account note arrives', await page.inputValue('#inqForm [name="text"]') === 'באמצע כתיבה');
  await go(page, '/settings'); await foldOf(page, 'הפרטים שלי').locator('summary').click(); await page.click('#myAcct [data-my="edit"]'); await page.fill('#myForm [name="phone"]', '0520000000');
  await page.evaluate(() => document.dispatchEvent(new CustomEvent('campus:acct')));
  await page.waitForTimeout(150);
  check('and so is the editing of the details', await page.inputValue('#myForm [name="phone"]') === '0520000000');
  await done('forms held');
  const m = await open('/manage/access', { note: ADMIN, admin: true, db: DB() });
  await m.page.click('#mngAhead summary');
  await m.page.fill('#mngAh', 'typing@example.org');
  await m.page.evaluate(() => { document.dispatchEvent(new CustomEvent('campus:acct')); window.dispatchEvent(new StorageEvent('storage', { key: 'etz7-state:solo' })); });
  await m.page.waitForTimeout(150);
  check('the management screens are left alone too', await m.page.inputValue('#mngAh') === 'typing@example.org');
  await m.done('management held');
}

check('no errors, nothing from outside the site, no missing file, nothing scrolls sideways', bad.length === 0, bad.join('\n          '));
await browser.close();
server.close();
console.log((fail ? 'FAILED' : 'passed') + ': ' + pass + ' checks passed' + (fail ? ', ' + fail + ' failed' : ''));
process.exit(fail ? 1 : 0);
